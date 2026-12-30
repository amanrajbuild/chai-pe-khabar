"""News conversations with Google's Gemini TTS (free tier).

A story's `talk` field is a list of [speaker, style, text]:
  speaker  "A" = Didi (the anchor), "B" = Guddu, or a family member: "Papa", "Chachi", "Pihu"
  style    how to say the whole line ("excited", "calm"), or ""
  text     the words, with sound tags like <gasp> <laugh> <sigh> <short pause> <whispers>

One story = one request for up to two speakers. Google allows two voices per request, so a bigger
family chat is cut where a third person joins and the pieces are joined again (3 to 4 requests).
The free tier allows about 10 requests a day per model, so the PC run only sends the top stories here; everything else uses the local voice.
The API key lives only on this PC: voice/gemini_key.txt (git ignores it) or GEMINI_API_KEY.

  py -3.11 voice/gemini_talk.py --check     # is the key and library OK? (uses no speech quota)
"""
import hashlib, io, json, os, re, subprocess, sys, time, wave

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, 'cache')
# From Google's voice library, both listed as Indian and "Speaks Hinglish" (Aman, 22 Dec: the old pair sounded foreign,
# and it was: Fola and Rami are American voices). A = woman, 31. B = man, 23, "peer-to-peer and curious".
VOICES = {'A': 'en-in-assistant-8', 'B': 'en-in-assistant-9',
          # The family (Aman picked these by ear, 23 Dec). There is no Mummy: he wants the family kept small.
          'Papa': 'en-in-tutor-8',          # man, 55, deep and unhurried
          'Chachi': 'hi-in-csagent-8',      # Pammi Chachi: woman, 52, Haryana, enthusiastic
          'Pihu': 'hi-in-commercial-5'}     # Guddu's little sister: bright, high voice
# Only if Google refuses the Indian voices, so the day is never silent.
OLD_VOICES = {'A': 'Fola', 'B': 'Rami', 'Papa': 'Charon', 'Chachi': 'Gacrux', 'Pihu': 'Leda'}
MODELS = ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts']   # each has its own free daily quota
GAP_SEC = 7          # stay under the ~10 requests a minute limit
_last = [0.0]
_spent = set()       # (key number, model) pairs whose daily quota ran out during this run


def api_keys():
    """Every key we were given: GEMINI_API_KEY, then GEMINI_API_KEY_2 ... _9 (Aman, 20 Dec: several keys)."""
    keys = []
    for name in ['GEMINI_API_KEY'] + ['GEMINI_API_KEY_%d' % i for i in range(2, 10)]:
        k = os.environ.get(name, '').strip()
        if k and k not in keys:
            keys.append(k)
    p = os.path.join(HERE, 'gemini_key.txt')
    if not keys and os.path.exists(p):
        keys.append(open(p, encoding='utf-8-sig').read().strip())
    return keys


def api_key():
    keys = api_keys()
    return keys[0] if keys else ''


def available():
    """(ok, reason)"""
    if not api_key():
        return False, 'no Gemini key yet (run "9 Save Gemini key.cmd")'
    try:
        from google.genai import types
        types.SpeechMetadata
    except Exception as e:
        return False, f'google-genai library missing or too old ({type(e).__name__})'
    return True, ''


_CLIENT = {}


def _client(ki=0):
    """One client per key, kept for the whole run: newer google-genai closes a client as soon as nothing holds it."""
    if ki not in _CLIENT:
        from google import genai
        from google.genai import types
        _CLIENT[ki] = genai.Client(api_key=api_keys()[ki], http_options=types.HttpOptions(api_version='v1beta'))
    return _CLIENT[ki]


def _meta(types, speaker, style):
    kw = {}
    if speaker:
        kw['speaker'] = speaker
    if style:
        kw['style'] = style
    try:
        return types.SpeechMetadata(**kw)
    except Exception:                       # older library without `style`
        kw.pop('style', None)
        return types.SpeechMetadata(**kw) if kw else None


def _request(model, talk, ki=0, voices=None):
    voices = voices or VOICES
    from google.genai import types
    who = list(dict.fromkeys(line[0] for line in talk))
    names = {k: 'Speaker %d' % (i + 1) for i, k in enumerate(who)}
    two = len(who) > 1
    parts = []
    for sp, style, text in talk:
        m = _meta(types, names[sp] if two else None, style)
        parts.append(types.Part(text=text, speech_metadata=m) if m else types.Part(text=text))
    if two:
        cfgs = [types.SpeakerVoiceConfig(speaker=names[k], voice_config=types.VoiceConfig(
                    prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=voices[k]))) for k in who]
        try:   # AI Studio sends mode=VERBATIM; older google-genai releases don't have the field
            multi = types.MultiSpeakerVoiceConfig(mode='VERBATIM', speaker_voice_configs=cfgs)
        except Exception:
            multi = types.MultiSpeakerVoiceConfig(speaker_voice_configs=cfgs)
        speech = types.SpeechConfig(multi_speaker_voice_config=multi)
    else:
        speech = types.SpeechConfig(voice_config=types.VoiceConfig(
            prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=voices[who[0]])))
    cfg = types.GenerateContentConfig(temperature=1, response_modalities=['audio'], speech_config=speech)
    wait = GAP_SEC - (time.time() - _last[0])
    if wait > 0:
        time.sleep(wait)
    _last[0] = time.time()
    client = _client(ki)
    r = client.models.generate_content(model=model, contents=[types.Content(role='user', parts=parts)], config=cfg)
    pcm, mime = bytearray(), ''
    for c in (r.candidates or []):
        for p in ((c.content and c.content.parts) or []):
            if p.inline_data and p.inline_data.data:
                pcm.extend(p.inline_data.data)
                mime = p.inline_data.mime_type or mime
    if not pcm:
        raise RuntimeError('Gemini returned no audio')
    return bytes(pcm), mime


def _to_wav(data, mime):
    if data[:4] == b'RIFF':
        return data
    rate = int((re.search(r'rate=(\d+)', mime or '') or [0, 24000])[1])
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(data)
    return buf.getvalue()


_flagged = set()     # key numbers Google refused outright (suspended, disabled or invalid): not a quota limit


def _suspended(e):
    s = str(e)
    return ('PERMISSION_DENIED' in s or '403' in s or 'suspended' in s.lower() or 'API_KEY_INVALID' in s
            or 'API key not valid' in s or 'CONSUMER_SUSPENDED' in s or 'has been disabled' in s.lower())


def flagged():
    """Key numbers (1 = GEMINI_API_KEY, 2 = GEMINI_API_KEY_2, ...) that Google refused in this run."""
    return sorted(k + 1 for k in _flagged)


def _quota(e):
    s = str(e)
    return '429' in s or 'RESOURCE_EXHAUSTED' in s or 'quota' in s.lower()


def scenes(talk):
    """Cut a chat into runs of at most two speakers."""
    out = []
    for line in talk:
        if out and len({l[0] for l in out[-1]} | {line[0]}) <= 2:
            out[-1].append(line)
        else:
            out.append([line])
    return out


def _scene(talk):
    """(wav path, model) for one request, trying every key and model."""
    key = hashlib.sha256(json.dumps([VOICES, talk], ensure_ascii=False).encode('utf-8')).hexdigest()[:24]
    wav = os.path.join(CACHE, 'gemini-' + key + '.wav')
    if os.path.exists(wav):
        return wav, 'cache'
    errors = []
    for ki, model in [(k, m) for k in range(len(api_keys())) for m in MODELS]:
        if (ki, model) in _spent:
            continue
        old = ''
        try:
            try:
                data, mime = _request(model, talk, ki)
            except Exception as e:
                s = str(e)
                if _suspended(e) or _quota(e) or not ('400' in s or '404' in s or 'INVALID_ARGUMENT' in s):
                    raise
                print('::warning::Indian voices refused, using the old pair:', s[:200])
                data, mime = _request(model, talk, ki, OLD_VOICES)
                old = ' (old voices)'
        except Exception as e:
            if _suspended(e):
                _flagged.add(ki)
                _spent.update((ki, m) for m in MODELS)
            elif _quota(e):
                _spent.add((ki, model))
            errors.append(f'key {ki + 1} {model}: {str(e)[:200]}')
            continue
        open(wav, 'wb').write(_to_wav(data, mime))
        return wav, model + old + ('' if ki == 0 else ' (key %d)' % (ki + 1))
    raise RuntimeError(' | '.join(errors) or 'daily free limit reached')


def _join(wavs, out):
    """Same loudness for every piece, silence at the edges trimmed, a short breath between them."""
    trim = 'silenceremove=start_periods=1:start_threshold=-45dB'
    fx = ''.join(f'[{i}:a]aresample=24000,{trim},areverse,{trim},areverse,loudnorm=I=-18:TP=-2:LRA=11,aresample=24000,apad=pad_dur=0.3[a{i}];'
                 for i in range(len(wavs)))
    fx += ''.join(f'[a{i}]' for i in range(len(wavs))) + f'concat=n={len(wavs)}:v=0:a=1[o]'
    args = ['ffmpeg', '-nostdin', '-v', 'error', '-y']
    for w in wavs:
        args += ['-i', w]
    subprocess.run(args + ['-filter_complex', fx, '-map', '[o]', out], check=True)


def synth(talk, to_mp3):
    """Returns (mp3_path, model). Cached by script, so a re-run spends no quota.
    to_mp3(wav, mp3, speed) is engines.to_mp3. Raises if every model fails."""
    os.makedirs(CACHE, exist_ok=True)
    key = hashlib.sha256(json.dumps([VOICES, talk], ensure_ascii=False).encode('utf-8')).hexdigest()[:24]
    mp3 = os.path.join(CACHE, 'gemini-' + key + '.mp3')
    if os.path.exists(mp3):
        return mp3, 'cache'
    got = [_scene(sc) for sc in scenes(talk)]
    wav = got[0][0]
    if len(got) > 1:
        wav = mp3[:-4] + '-joined.wav'
        _join([g[0] for g in got], wav)
    to_mp3(wav, mp3, 1.0)
    for w in {wav} | {g[0] for g in got}:   # the MP3 is the cache from here on
        if os.path.exists(w):
            os.remove(w)
    return mp3, ' + '.join(dict.fromkeys(g[1] for g in got))


def all_spent():
    """True once every key and model has run out of free quota in this run."""
    return len(_spent) >= len(api_keys()) * len(MODELS)


def check():
    ok, why = available()
    if not ok:
        print('  NOT OK:', why)
        return 1
    try:
        client = _client()
        m = client.models.get(model=MODELS[0])
        print(f'  OK: the Gemini key works and {getattr(m, "name", MODELS[0])} is available.')
        return 0
    except Exception as e:
        print('  NOT OK: the key did not work:', str(e)[:300])
        return 1


if __name__ == '__main__':
    if '--check' in sys.argv:
        sys.exit(check())
    print(__doc__)
