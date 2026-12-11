"""One voice engine, kept loaded, answering JSON-line requests on stdin.

Each engine lives in its own Python environment (their dependencies clash),
so the orchestrator starts:   <env python> voice/worker.py --engine kokoro
and then sends lines like:
  {"id": 1, "text": "...", "tone": "gossip", "intensity": 0.6, "speed": 1.0, "out": "x.wav"}
and reads back:
  {"id": 1, "ok": true, "sec": 2.1, "audio_sec": 6.4, "peak_ram_mb": 900, "peak_vram_mb": 0}
"""
import argparse, json, math, os, re, struct, sys, time, wave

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
    """Kokoro-82M (Apache-2.0): tiny and fast. It has no emotion control of its own, so "expressive" mode
    performs the text sentence by sentence: each sentence gets its own pitch, pace and pause from the
    story's mood and its punctuation (! ? ...), like a person telling a story instead of reading it."""
    sr = 24000
    # mood: (pace, pitch in semitones, pause after a sentence in seconds, loudness)
    MOODS = {'gossip':  (1.05, 0.8, 0.26, 1.0),   # politics, world: curious, "suno na..."
             'explain': (1.00, 0.2, 0.24, 1.0),   # money, tech: clear and friendly
             'excited': (1.12, 1.8, 0.18, 1.0),   # sports wins, big good news: quick and bright
             'light':   (1.08, 1.2, 0.22, 1.0),   # movies, fun stuff: breezy
             'serious': (0.88, -1.4, 0.48, 0.9),  # deaths, accidents: slow, lower, calm
             'secret':  (0.94, -0.6, 0.30, 0.75)} # "andar ki baat": softer, a little slower
    TAG = re.compile(r'^\s*\[(\w+)\]\s*')
    HOOKS = ('अरे', 'अच्छा', 'सुनो', 'वाह', 'सोचो', 'देखो', 'हाँ', 'यार', 'उफ़', 'arre', 'accha', 'suno', 'wah', 'socho', 'dekho')

    def __init__(self, device, cfg):
        from kokoro import KPipeline
        self.p = KPipeline(lang_code=cfg['lang_code'], device=device if device in ('cuda', 'cpu') else None)
        self.cfg = cfg

    def _say(self, text, voice, speed):
        import numpy as np
        parts = [a.detach().cpu().numpy() if hasattr(a, 'detach') else np.asarray(a)
                 for _, _, a in self.p(text, voice=voice, speed=speed)]
        return np.concatenate(parts) if parts else np.zeros(0, dtype='float32')

    @staticmethod
    def _shift(audio, semis):
        """Raise or lower pitch by resampling. Duration is kept by generating at a matching pace first."""
        import numpy as np
        if abs(semis) < 0.05 or not len(audio):
            return audio
        f = 2 ** (semis / 12)
        n = max(1, int(len(audio) / f))
        return np.interp(np.linspace(0, len(audio) - 1, n), np.arange(len(audio)), audio).astype('float32')

    def synth(self, text, tone, intensity, speed, out, opts=None):
        import numpy as np, re
        o = dict(self.cfg)
        o.update(opts or {})
        voice = o.get('voice', 'hf_alpha')
        if not o.get('expressive', True):
            return write_wav(out, self._say(text, voice, speed), self.sr)
        k = 0.4 + 1.2 * max(0.0, min(1.0, intensity))        # how strongly the mood shows
        sents = [x.strip() for x in re.findall(r'[^.!?।…]+(?:[.!?।…]+|$)', text) if x.strip()]
        sil = lambda sec: np.zeros(int(self.sr * sec), dtype='float32')
        out_parts = [sil(0.06)]
        mood = tone if tone in self.MOODS else 'explain'
        for i, sent in enumerate(sents):
            m = self.TAG.match(sent)                           # "[excited] Aur phir..." switches mood from this line on
            if m:
                if m.group(1).lower() in self.MOODS:
                    mood = m.group(1).lower()
                sent = sent[m.end():]
            if not sent.strip(' .!?।…'):
                continue
            pace, pitch, pause, vol = self.MOODS[mood]
            sp = speed * (1 + (pace - 1) * k)
            semi = pitch * k
            end = sent.rstrip()[-1:]
            if end == '!':
                sp *= 1.05; semi += 1.2 * k
            elif end == '?':
                sp *= 1.02; semi += 0.8 * k
            elif sent.rstrip().endswith(('…', '...')):
                sp *= 0.95
            first = sent.split()[0].strip(',!?.').lower() if sent.split() else ''
            if first in self.HOOKS:
                semi += 0.6 * k                                    # "अरे सुनो" lifts the voice
            if mood != 'serious':
                semi += (0.35 if i % 2 == 0 else -0.25) * k        # gentle rise and fall across sentences
            f = 2 ** (semi / 12)
            a = self._shift(self._say(sent, voice, sp / f), semi)
            pk = float(np.max(np.abs(a))) if len(a) else 0
            out_parts.append(a * (0.89 * vol / pk) if pk > 0 else a)   # each line at its mood's loudness
            if i < len(sents) - 1:
                gap = pause * (1.5 if end == '?' or sent.endswith(('…', '...')) else 1.0)
                out_parts.append(sil(gap))
        return write_wav(out, np.concatenate(out_parts), self.sr)


class Svara:
    """svara-TTS v1 (Apache-2.0, Orpheus-style, 19 Indian languages incl. Hindi) with real emotion tags
    (<happy>, <sad>). A small 3-bit GGUF copy runs in llama.cpp so it fits a 4 GB card; the SNAC codec
    turns the model's sound codes into audio. Each line is spoken with its own mood and tag."""
    sr = 24000
    EMO = {'excited': '<happy>', 'light': '<happy>', 'serious': '<sad>', 'gossip': '', 'explain': '', 'secret': ''}
    BOS, SOH, AUDIO, EOH, EOT, SOA, SOS = 128000, 128259, 156939, 128260, 128009, 128261, 128257
    STOP = {128258, 128262, 128009, 128001}
    CODE0 = 128266

    def __init__(self, device, cfg):
        from huggingface_hub import hf_hub_download
        from llama_cpp import Llama
        from tokenizers import Tokenizer
        from snac import SNAC
        self.cfg = cfg
        self.tok = Tokenizer.from_file(hf_hub_download(cfg['model'], 'tokenizer.json'))
        gguf = hf_hub_download(cfg['gguf_repo'], cfg['gguf_file'])
        self.llm = Llama(model_path=gguf, n_gpu_layers=-1 if device == 'cuda' else 0, n_ctx=4096, verbose=False)
        self.dev = 'cuda' if device == 'cuda' else 'cpu'
        self.snac = SNAC.from_pretrained('hubertsiuzdak/snac_24khz').eval().to(self.dev)

    def _line(self, text, speaker, emo, temp):
        import numpy as np, torch
        ids = self.tok.encode(f'{speaker}: {text}{(" " + emo) if emo else ""}', add_special_tokens=False).ids
        prompt = [self.BOS, self.SOH, self.AUDIO] + ids + [self.EOH, self.EOT, self.SOA, self.SOS]
        limit = min(2400, int((len(text) / 10 + 3) * 90))
        codes, n = [], 0
        for t in self.llm.generate(prompt, temp=temp, top_p=0.9, repeat_penalty=1.1, reset=True):
            if t in self.STOP or n >= limit:
                break
            n += 1
            c = t - self.CODE0 - (len(codes) % 7) * 4096
            if 0 < c <= 4096:
                codes.append(c)
        f = len(codes) // 7
        if f < 2:
            return np.zeros(0, dtype='float32')
        x = torch.tensor(codes[:f * 7], dtype=torch.int32, device=self.dev).view(f, 7).clamp(0, 4095)
        streams = [x[:, 0].reshape(1, -1), x[:, [1, 4]].reshape(1, -1), x[:, [2, 3, 5, 6]].reshape(1, -1)]
        with torch.inference_mode():
            audio = self.snac.decode(streams)
        return self._trim(audio.squeeze().float().cpu().numpy())

    def _trim(self, a, keep=0.03):
        """Cut the quiet the model leaves before and after a line, so lines flow into each other."""
        import numpy as np
        if len(a) < self.sr // 10:
            return a
        hop = int(self.sr * 0.01)
        n = len(a) // hop
        rms = np.sqrt((a[:n * hop].reshape(n, hop) ** 2).mean(axis=1))
        loud = np.where(rms > max(rms.max() * 0.06, 1e-4))[0]
        if not len(loud):
            return a
        pad = int(self.sr * keep)
        return a[max(0, loud[0] * hop - pad): min(len(a), (loud[-1] + 1) * hop + pad)]

    def synth(self, text, tone, intensity, speed, out, opts=None):
        import numpy as np
        o = dict(self.cfg)
        o.update(opts or {})
        speaker = o.get('speaker', 'Hindi (Female)')
        temp = 0.6 + 0.3 * max(0.0, min(1.0, intensity))     # a little more life at higher emotion
        sil = lambda sec: np.zeros(int(self.sr * sec), dtype='float32')
        parts, mood = [sil(0.03)], tone if tone in Kokoro.MOODS else 'explain'
        sents = [x.strip() for x in re.findall(r'[^.!?।…]+(?:[.!?।…]+|$)', text) if x.strip()]
        for i, sent in enumerate(sents):
            m = Kokoro.TAG.match(sent)
            if m:
                if m.group(1).lower() in Kokoro.MOODS:
                    mood = m.group(1).lower()
                sent = sent[m.end():]
            if not sent.strip(' .!?।…'):
                continue
            a = self._line(sent, speaker, self.EMO.get(mood, ''), temp)
            pk = float(np.max(np.abs(a))) if len(a) else 0
            parts.append(a * (0.89 * Kokoro.MOODS[mood][3] / pk) if pk > 0 else a)
            if i < len(sents) - 1:
                # a breath between lines, not a stop: about half of Kokoro's pause, a bit longer after ? or ...
                parts.append(sil(Kokoro.MOODS[mood][2] * 0.5 * (1.4 if sent.endswith(('?', '…', '...')) else 1.0)))
        return write_wav(out, np.concatenate(parts), self.sr)


ENGINES = {'dummy': Dummy, 'voxcpm': VoxCPM, 'parler': Parler, 'chatterbox': Chatterbox, 'kokoro': Kokoro, 'svara': Svara}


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
            kw = {'opts': r['opts']} if r.get('opts') else {}
            audio = eng.synth(r['text'], r.get('tone', 'explain'), float(r.get('intensity', 0.6)), float(r.get('speed', 1.0)), r['out'], **kw)
            send({'id': r.get('id'), 'ok': True, 'sec': round(time.time() - t, 2), 'audio_sec': round(audio, 2),
                  'peak_ram_mb': peak_ram_mb(), 'peak_vram_mb': peak_vram_mb()})
        except Exception as e:
            send({'id': r.get('id'), 'ok': False, 'error': repr(e)[:400]})


if __name__ == '__main__':
    main()
