"""Turn a story into a spoken script for the Chai voice.

Order of preference:
  1. story['say']  - written by the daily refresh (Devanagari for Hindi words, English words in Latin)
  2. a local LLM through Ollama (free, runs on this PC) - rewrites the story as a spoken narrative
  3. a plain cleanup of the page text (works anywhere, least natural)
Facts are never changed; the LLM prompt forbids adding anything the story does not say.
"""
import json, re, urllib.request

TONE_BY_CAT = {'india': 'gossip', 'rajneeti': 'explain', 'duniya': 'gossip', 'paisa': 'explain', 'tech': 'explain', 'khel': 'excited'}
TONES = ('gossip', 'explain', 'excited', 'light', 'serious', 'secret')


def tone_for(story):
    """The story's voice mood: its own `tone` if the daily refresh set one, else sad news is serious,
    else by section (politics gossip, money and tech explain, sports excited)."""
    if story.get('tone') in TONES:
        return story['tone']
    if story.get('mood') == 'serious':
        return 'serious'
    return TONE_BY_CAT.get(story.get('cat'), 'explain')


def plain(s):
    s = re.sub(r'\*\*', '', s or '')
    s = re.sub(r'\([^)]*\)', '', s)                 # brackets read badly aloud
    s = re.sub(r'~\s*', 'lagbhag ', s)
    s = re.sub(r'(\d),(\d)', r'\1\2', s)
    s = re.sub(r'\s+', ' ', s)
    return s.strip()


def fallback_script(story):
    paras = [p for p in story.get('parts', []) if isinstance(p, str)]
    txt = [story['h'] + '.'] + paras
    if story.get('gist'):
        txt.append('Seedhi baat: ' + story['gist'])
    return plain(' '.join(txt))


OLLAMA_RULES = """You write spoken scripts for "Chai Pe Khabar", a news app read aloud by a warm, friendly young woman.
Rewrite the story below as something she would SAY to a friend, in natural Hinglish.
Rules:
- Write Hindi words in Devanagari and keep English words people use (Sensex, IPO, AI, match) in English letters.
- Everyday words only. No formal or "shudh" Hindi (say economy, not arthvyavastha; invest, not nivesh).
- Keep every fact, number and name exactly as given. Add nothing the story does not say. If something is pending or unconfirmed, say so.
- Tone: {tone_text}
- Politics: storytelling, a little gossipy, but strictly neutral. Do not take sides or judge anyone.
- Money or tech: explain with one simple everyday example.
- Short sentences. Round long numbers the way people speak ("करीब 105 पॉइंट"). No brackets, no source names, no URLs.
- 60 to 120 words. Output only the script."""

TONE_TEXT = {
    'gossip': 'curious and conversational, like telling a friend what happened ("अरे सुनो...").',
    'explain': 'friendly and clear, like explaining to a friend.',
    'excited': 'bright and excited, like sharing good sports news.',
    'serious': 'calm, gentle and respectful. This is sad news: no jokes, no excitement.',
    'light': 'breezy and fun, like chatting about a movie.',
    'secret': 'soft and a little conspiratorial, like sharing inside news.',
}


def ollama_script(story, model='qwen2.5:7b', host='http://localhost:11434', timeout=180):
    tone = tone_for(story)
    body = json.dumps({
        'model': model, 'stream': False, 'options': {'temperature': 0.6},
        'messages': [
            {'role': 'system', 'content': OLLAMA_RULES.format(tone_text=TONE_TEXT[tone])},
            {'role': 'user', 'content': fallback_script(story)},
        ]}).encode('utf-8')
    req = urllib.request.Request(host + '/api/chat', data=body, headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        out = json.loads(r.read().decode('utf-8'))
    return out['message']['content'].strip()


def ollama_ok(host='http://localhost:11434'):
    try:
        urllib.request.urlopen(host + '/api/tags', timeout=2)
        return True
    except Exception:
        return False


OPENERS = {'gossip': 'अच्छा सुनो, ', 'explain': 'देखो, ', 'excited': 'अरे वाह! ', 'light': 'अरे सुनो, ', 'serious': '', 'secret': ''}
HOOKS = ('अरे', 'अच्छा', 'सुनो', 'वाह', 'सोचो', 'देखो', 'हाँ', 'यार', 'arre', 'accha', 'suno', 'wah', 'socho', 'dekho')


def spice(text, tone):
    """Light, fact-free touches that make a script sound told, not read: a friendly opener and a small
    pause before a twist ("लेकिन ...", "but ..."). Never on serious news."""
    t = text.strip()
    if tone == 'serious' or not t or t.startswith('['):
        return t                                   # serious news, or the script already sets its own moods
    first = t.split()[0].strip(',!?.…').lower()
    if first not in HOOKS and OPENERS.get(tone):
        t = OPENERS[tone] + t
    t = re.sub(r'([^.!?।…])\s+(लेकिन|पर|मगर|but|lekin)\s', lambda m: m.group(1) + '… ' + m.group(2) + ' ', t, count=1)
    return t


def script_for(story, use_ollama=None, model='qwen2.5:7b', add_spice=True):
    """Returns (text, tone, source). Digits become spoken Hindi words (numbers.speakable)."""
    tone = tone_for(story)
    from numbers_hi import speakable
    base = spice if add_spice else (lambda t, _tone: t.strip())
    sp = lambda t, _tone: speakable(base(t, _tone))
    if story.get('say'):
        return sp(story['say'], tone), tone, 'story'
    if use_ollama is None:
        use_ollama = ollama_ok()
    if use_ollama:
        try:
            return sp(ollama_script(story, model), tone), tone, 'ollama:' + model
        except Exception:
            pass
    return sp(fallback_script(story), tone), tone, 'plain'


def chunks(text, limit=220):
    """Split at sentence ends so each audio file is short and playback can start fast."""
    parts = re.findall(r'[^.!?।]+[.!?।]*', text) or [text]
    out, buf = [], ''
    for p in parts:
        if len(buf) + len(p) > limit and buf.strip():
            out.append(buf.strip()); buf = ''
        buf += p
    if buf.strip():
        out.append(buf.strip())
    return out
