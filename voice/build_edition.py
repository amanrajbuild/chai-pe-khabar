"""Make the day's audio for the news page.

  python voice/build_edition.py                 # today's edition (data/stories.js), engine from config.json
  python voice/build_edition.py --engine kokoro --only top5

Writes audio/<date>/<story>-NN.mp3 and data/audio/<date>.js, which the page loads.
Chunks already made (same text and settings) come from the cache, so re-runs are quick.
Audio older than --keep-days is deleted so the repo stays small."""
import argparse, hashlib, json, os, re, shutil, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import engines as E
import gemini_talk as GT
import script as SC


def load_edition(path):
    """Reads the JS data file with node (already used by the repo's scripts)."""
    js = ("const fs=require('fs'),vm=require('vm');const c={window:{}};c.window=c;vm.createContext(c);"
          "vm.runInContext(fs.readFileSync(process.argv[1],'utf8')+';this.__o={EDITION:typeof EDITION!=\"undefined\"?EDITION:null,"
          "STORIES:typeof STORIES!=\"undefined\"?STORIES:null,DIGEST:typeof DIGEST!=\"undefined\"?DIGEST:null};',c);"
          "let o=c.__o;if(!o.STORIES&&c.EDITIONS){const k=Object.keys(c.EDITIONS)[0];o=c.EDITIONS[k];}"
          "process.stdout.write(JSON.stringify(o));")
    out = subprocess.run(['node', '-e', js, path], capture_output=True, text=True, encoding='utf-8', check=True).stdout
    return json.loads(out)


def config():
    p = os.path.join(HERE, 'config.json')
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}


def prune(keep_days):
    base = os.path.join(ROOT, 'audio')
    if not os.path.isdir(base):
        return
    days = sorted(d for d in os.listdir(base) if re.match(r'\d{4}-\d{2}-\d{2}$', d))
    for d in days[:-keep_days] if keep_days > 0 else []:
        shutil.rmtree(os.path.join(base, d), ignore_errors=True)
        js = os.path.join(ROOT, 'data', 'audio', d + '.js')
        if os.path.exists(js):
            os.remove(js)


def bar(done, total, width=24):
    n = int(width * done / total) if total else width
    return '[' + '#' * n + '-' * (width - n) + ']'


def nice_time(sec):
    sec = int(round(sec))
    m, s = divmod(sec, 60)
    return f'{m} min {s:02d} s' if m else f'{s} s'


def set_title(text):
    """Shows progress in the window's title bar too (Windows only)."""
    if os.name == 'nt':
        try:
            import ctypes
            ctypes.windll.kernel32.SetConsoleTitleW(text)
        except Exception:
            pass


def versioned(rel):
    """URL with a content hash, so browsers never replay an older file that had the same name."""
    h = hashlib.md5(open(os.path.join(ROOT, rel), 'rb').read()).hexdigest()[:8]
    return f'{rel}?v={h}'


def say(msg):
    print(msg, flush=True)


def main():
    cfg = config()
    ap = argparse.ArgumentParser()
    ap.add_argument('--file', default=os.path.join(ROOT, 'data', 'stories.js'))
    ap.add_argument('--engine', default=cfg.get('engine', 'kokoro'))
    ap.add_argument('--intensity', type=float, default=cfg.get('intensity', 0.6))
    ap.add_argument('--speed', type=float, default=cfg.get('speed', 1.0))
    ap.add_argument('--only', choices=['all', 'top5'], default=cfg.get('only', 'all'))
    ap.add_argument('--ollama-model', default=cfg.get('ollama_model', 'qwen2.5:7b'))
    ap.add_argument('--no-ollama', action='store_true')
    ap.add_argument('--no-gemini', action='store_true', help='make every story with the local voice')
    ap.add_argument('--keep-days', type=int, default=14)
    a = ap.parse_args()

    ed = load_edition(a.file)
    date = ed['EDITION']['date']
    stories = ed['STORIES']
    if a.only == 'top5':
        top = [d[0] for d in ed['DIGEST']]
        stories = [s for s in stories if s['id'] in top]

    say(f'Chai Pe Khabar voice: edition {date}, {len(stories)} stories')
    say('Step 1 of 3: preparing the spoken scripts...')
    use_ollama = False if a.no_ollama else None
    plan = []
    for s in stories:
        text, tone, src = SC.script_for(s, use_ollama=use_ollama, model=a.ollama_model, add_spice=cfg.get('spice', True))
        plan.append((s, text, tone, src, SC.chunks(text)))
    gem_ok, gem_why = (False, 'turned off') if a.no_gemini else GT.available()
    talks = [p for p in plan if p[0].get('talk')]
    if talks and not gem_ok:
        say(f'  Two-voice stories will use the local voice instead: {gem_why}')
    use_gem = {p[0]['id'] for p in talks} if gem_ok else set()
    total = sum(1 if p[0]['id'] in use_gem else len(p[4]) for p in plan)
    say(f'  {total} audio pieces to make for {len(plan)} stories'
        + (f' ({len(use_gem)} as Gemini two-voice conversations)' if use_gem else ''))

    say(f'Step 2 of 3: loading the {E.NAMES[a.engine]} voice model (this can take a minute or two)...')
    set_title(f'Chai voice - loading {E.NAMES[a.engine]}...')
    eng = E.Engine(a.engine)
    opts = cfg.get('opts') if a.engine == cfg.get('engine') else None   # e.g. the Kokoro voice and expressive mode
    say(f"  loaded on {eng.info['device']} in {eng.info['load_sec']}s")

    say('Step 3 of 3: making the audio')
    out_dir = os.path.join(ROOT, 'audio', date)
    shutil.rmtree(out_dir, ignore_errors=True)
    manifest = {'date': date, 'engine': a.engine, 'engine_name': E.NAMES[a.engine], 'voice': 'Chai',
                'made': time.strftime('%Y-%m-%d %H:%M'), 'stories': {}}
    t0 = time.time()
    done, made, made_sec = 0, 0, 0.0
    for k, (s, text, tone, src, pieces) in enumerate(plan, 1):
        tone_int = min(a.intensity, 0.3) if tone == 'serious' else a.intensity
        files = []
        if s['id'] in use_gem:
            t = time.time()
            try:
                mp3, model = GT.synth(s['talk'], E.to_mp3)
                rel = f'audio/{date}/{s["id"]}-00.mp3'
                E.copy_to(mp3, os.path.join(ROOT, rel))
                done += 1
                if model != 'cache':
                    made += 1
                    made_sec += time.time() - t
                manifest['stories'][s['id']] = {'chunks': [versioned(rel)], 'tone': tone, 'script': 'talk', 'text': text,
                                                'voice': 'gemini', 'model': model}
                pct = round(100 * done / total) if total else 100
                say(f'  {bar(done, total)} {pct:3d}%  {done}/{total} pieces | story {k}/{len(plan)}: {s["id"]} | Gemini two-voice ({model})')
                set_title(f'Chai voice {pct}% ({done}/{total})')
                continue
            except Exception as e:
                say(f'  Gemini failed for {s["id"]}, using the local voice: {str(e)[:300]}')
                total += len(pieces) - 1
        pieces_mp3 = []
        for i, ch in enumerate(pieces):
            t = time.time()
            mp3, st = eng.synth(ch, tone, tone_int, a.speed, opts=opts)
            pieces_mp3.append(mp3)
            done += 1
            if not st.get('cached'):
                made += 1
                made_sec += time.time() - t
            left = total - done
            pct = round(100 * done / total) if total else 100
            if not left:
                eta = 'finishing up'
            elif made:
                rest = made_sec / made * left
                eta = 'a few seconds left' if rest < 5 else f'about {nice_time(rest)} left'
            else:
                eta = 'working out the time left'
            say(f'  {bar(done, total)} {pct:3d}%  {done}/{total} pieces | story {k}/{len(plan)}: {s["id"]} | {eta}')
            set_title(f'Chai voice {pct}% ({done}/{total}) - {eta}')
        rel = f'audio/{date}/{s["id"]}.mp3'
        E.join_mp3(pieces_mp3, os.path.join(ROOT, rel))      # one smooth file per story
        files.append(versioned(rel))
        manifest['stories'][s['id']] = {'chunks': files, 'tone': tone, 'script': src, 'text': text}
    eng.close()
    os.makedirs(os.path.join(ROOT, 'data', 'audio'), exist_ok=True)
    with open(os.path.join(ROOT, 'data', 'audio', date + '.js'), 'w', encoding='utf-8') as f:
        f.write('window.AUDIO = window.AUDIO || {};\nwindow.AUDIO[' + json.dumps(date) + '] = ' +
                json.dumps(manifest, ensure_ascii=False, indent=1) + ';\n')
    prune(a.keep_days)
    say(f'Done! {len(plan)} stories, {total} pieces in {nice_time(time.time() - t0)} -> data/audio/{date}.js')
    set_title('Chai voice - done')


if __name__ == '__main__':
    main()
