"""One voice engine, kept loaded, answering JSON-line requests on stdin.

Each engine lives in its own Python environment (their dependencies clash),
so the orchestrator starts:   <env python> voice/worker.py --engine kokoro
and then sends lines like:
  {"id": 1, "text": "...", "tone": "gossip", "intensity": 0.6, "speed": 1.0, "out": "x.wav"}
and reads back:
  {"id": 1, "ok": true, "sec": 2.1, "audio_sec": 6.4, "peak_ram_mb": 900, "peak_vram_mb": 0}
"""
import argparse, json, math, os, struct, sys, time, wave

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PROFILE = json.load(open(os.path.join(HERE, 'profile.json'), encoding='utf-8'))


def log(*a):
    print(*a, file=sys.stderr, flush=True)


def pick_device(want):
    if want and want != 'auto':
        return want
    try:
        import torch
        if torch.cuda.is_available():
            return 'cuda'
        if getattr(torch.backends, 'mps', None) and torch.backends.mps.is_available():
            return 'mps'
    except Exception:
        pass
    return 'cpu'


def peak_ram_mb():
    try:
        import psutil
        return round(psutil.Process().memory_info().rss / 1e6)
    except Exception:
        return None


def peak_vram_mb():
    try:
        import torch
        if torch.cuda.is_available():
            return round(torch.cuda.max_memory_allocated() / 1e6)
    except Exception:
        pass
    return 0


def write_wav(path, samples, sr):
    """samples: 1-D float array or list in -1..1"""
    try:
        import numpy as np, soundfile as sf
        sf.write(path, np.asarray(samples, dtype='float32').reshape(-1), sr)
        return len(samples) / sr
    except ImportError:
        with wave.open(path, 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
            w.writeframes(b''.join(struct.pack('<h', int(max(-1, min(1, s)) * 32767)) for s in samples))
        return len(samples) / sr


def style_words(tone, intensity):
    t = PROFILE['tones'].get(tone, PROFILE['tones']['explain'])
    lvl = 'slightly ' if intensity < 0.4 else ('very ' if intensity > 0.75 else '')
    return t['style'], lvl + 'expressive'


# ---------------------------------------------------------------- engines
class Dummy:
    """Test engine: a soft tone whose length follows the text. Lets the pipeline run anywhere."""
    sr = 22050

    def __init__(self, device, cfg):
        pass

    def synth(self, text, tone, intensity, speed, out):
        dur = max(0.6, len(text) / 15.0 / max(speed, 0.3))
        n = int(dur * self.sr)
        f = 220 + 60 * intensity
        s = [0.15 * math.sin(2 * math.pi * f * i / self.sr) * min(1, i / 800, (n - i) / 800) for i in range(n)]
        return write_wav(out, s, self.sr)


class VoxCPM:
    """VoxCPM2: designs an original voice from a description once, then clones that
    reference for every story so the identity stays the same."""

    def __init__(self, device, cfg):
        from voxcpm import VoxCPM as M
        self.m = M.from_pretrained(cfg['model'], load_denoiser=False)
        self.cfg = cfg
        self.sr = self.m.tts_model.sample_rate
        self.ref = os.path.join(ROOT, PROFILE['reference']['wav'])
        if not os.path.exists(self.ref):
            self.make_reference()

    def make_reference(self):
        os.makedirs(os.path.dirname(self.ref), exist_ok=True)
        r = PROFILE['reference']
        wav = self.m.generate(text='(' + PROFILE['design'] + ')' + r['text'],
                              cfg_value=self.cfg['cfg_value'], inference_timesteps=self.cfg['inference_timesteps'], seed=r['seed'])
        write_wav(self.ref, wav, self.sr)
        log('voxcpm: designed reference voice saved to', self.ref)

    def synth(self, text, tone, intensity, speed, out):
        style, expr = style_words(tone, intensity)
        wav = self.m.generate(
            text='(' + style + ', ' + expr + ')' + text,
            prompt_wav_path=self.ref, prompt_text=PROFILE['reference']['text'],
            cfg_value=self.cfg['cfg_value'] + (intensity - 0.5) * 0.6,
            inference_timesteps=self.cfg['inference_timesteps'], seed=PROFILE['reference']['seed'])
        return write_wav(out, wav, self.sr)


class Parler:
    """AI4Bharat Indic Parler-TTS: best Hindi pronunciation; voice and mood set by a text description."""

    def __init__(self, device, cfg):
        import torch
        from parler_tts import ParlerTTSForConditionalGeneration
        from transformers import AutoTokenizer
        self.torch, self.device, self.cfg = torch, device, cfg
        dtype = torch.float16 if device == 'cuda' else torch.float32   # fp16 halves GPU memory (fits 4 GB cards)
        self.m = ParlerTTSForConditionalGeneration.from_pretrained(cfg['model'], torch_dtype=dtype).to(device)
        self.tok = AutoTokenizer.from_pretrained(cfg['model'])
        self.dtok = AutoTokenizer.from_pretrained(self.m.config.text_encoder._name_or_path)
        self.sr = self.m.config.sampling_rate
        # No designed reference yet (VoxCPM2 too big for this PC)? Make one with Parler from the
        # profile's description, so Chatterbox can clone the same Chai voice every day.
        self.ref = os.path.join(ROOT, PROFILE['reference']['wav'])
        if not os.path.exists(self.ref):
            os.makedirs(os.path.dirname(self.ref), exist_ok=True)
            self.synth(PROFILE['reference']['text'], 'explain', 0.55, 1.0, self.ref)
            log('parler: reference voice saved to', self.ref)

    def synth(self, text, tone, intensity, speed, out):
        style, expr = style_words(tone, intensity)
        pace = 'slightly slow' if speed < 0.95 else ('slightly fast' if speed > 1.08 else 'moderate')
        desc = (f"{self.cfg['speaker']} speaks with a warm, youthful, soft and slightly airy voice and a medium-high pitch, "
                f"{style}, {expr}, at a {pace} pace with natural pauses. The recording is very clear and close, with no background noise.")
        self.torch.manual_seed(PROFILE['reference']['seed'])
        d = self.dtok(desc, return_tensors='pt').to(self.device)
        p = self.tok(text, return_tensors='pt').to(self.device)
        with self.torch.no_grad():
            g = self.m.generate(input_ids=d.input_ids, attention_mask=d.attention_mask,
                                prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask)
        return write_wav(out, g.cpu().numpy().squeeze(), self.sr)


class Chatterbox:
    """Chatterbox Multilingual (MIT). Clones the same designed reference voice; has an emotion
    'exaggeration' dial. Note: every clip carries Resemble AI's inaudible Perth watermark."""

    def __init__(self, device, cfg):
        from chatterbox.mtl_tts import ChatterboxMultilingualTTS
        try:
            self.m = ChatterboxMultilingualTTS.from_pretrained(device=device, t3_model='v3')
        except TypeError:
            self.m = ChatterboxMultilingualTTS.from_pretrained(device=device)
        self.cfg, self.sr = cfg, self.m.sr
        ref = os.path.join(ROOT, PROFILE['reference']['wav'])
        self.ref = ref if os.path.exists(ref) else None

    def synth(self, text, tone, intensity, speed, out):
        kw = dict(language_id=self.cfg['language_id'], exaggeration=0.25 + intensity * 0.6,
                  cfg_weight=self.cfg['cfg_weight'] - (intensity - 0.5) * 0.2)
        if self.ref:
            kw['audio_prompt_path'] = self.ref
        wav = self.m.generate(text, **kw)
        return write_wav(out, wav.squeeze().cpu().numpy(), self.sr)


class Kokoro:
    """Kokoro-82M (Apache-2.0): tiny and fast, runs fine on CPU. Fewer emotions; good fallback."""
    sr = 24000

    def __init__(self, device, cfg):
        from kokoro import KPipeline
        self.p = KPipeline(lang_code=cfg['lang_code'], device=device if device in ('cuda', 'cpu') else None)
        self.cfg = cfg

    def synth(self, text, tone, intensity, speed, out):
        import numpy as np
        parts = [a for _, _, a in self.p(text, voice=self.cfg['voice'], speed=speed)]
        return write_wav(out, np.concatenate(parts), self.sr)


ENGINES = {'dummy': Dummy, 'voxcpm': VoxCPM, 'parler': Parler, 'chatterbox': Chatterbox, 'kokoro': Kokoro}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--engine', required=True, choices=ENGINES)
    ap.add_argument('--device', default='auto')
    a = ap.parse_args()
    # Keep a private copy of stdout for our JSON replies, then point stdout at stderr, so download
    # messages and prints from the voice libraries can never get mixed into the replies.
    sys.stdin.reconfigure(encoding='utf-8')   # Windows would otherwise read the Hindi text in the old console code page
    proto = os.fdopen(os.dup(1), 'w', encoding='utf-8', buffering=1)
    os.dup2(2, 1)
    sys.stdout = sys.stderr

    def send(obj):
        proto.write(json.dumps(obj, ensure_ascii=False) + '\n')
        proto.flush()

    device = pick_device(a.device) if a.engine != 'dummy' else 'cpu'
    t0 = time.time()
    eng = ENGINES[a.engine](device, PROFILE['engines'][a.engine])
    send({'ready': True, 'engine': a.engine, 'device': device, 'load_sec': round(time.time() - t0, 1)})
    for line in sys.stdin:
        if not line.strip():
            continue
        r = json.loads(line)
        t = time.time()
        try:
            audio = eng.synth(r['text'], r.get('tone', 'explain'), float(r.get('intensity', 0.6)), float(r.get('speed', 1.0)), r['out'])
            send({'id': r.get('id'), 'ok': True, 'sec': round(time.time() - t, 2), 'audio_sec': round(audio, 2),
                  'peak_ram_mb': peak_ram_mb(), 'peak_vram_mb': peak_vram_mb()})
        except Exception as e:
            send({'id': r.get('id'), 'ok': False, 'error': repr(e)[:400]})


if __name__ == '__main__':
    main()
