"""Make the day's audio for the news page.

  python voice/build_edition.py                 # today's edition (data/stories.js), engine from config.json
  python voice/build_edition.py --engine kokoro --only top5

Writes audio/<date>/<story>-NN.mp3 and data/audio/<date>.js, which the page loads.
Chunks already made (same text and settings) come from the cache, so re-runs are quick.
Audio older than --keep-days is deleted so the repo stays small."""
import argparse, json, os, re, shutil, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import engines as E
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
    ap.add_argument('--keep-days', type=int, default=14)
    a = ap.parse_args()

    ed = load_edition(a.file)
    date = ed['EDITION']['date']
    stories = ed['STORIES']
    if a.only == 'top5':
        top = [d[0] for d in ed['DIGEST']]
        stories = [s for s in stories if s['id'] in top]

    eng = E.Engine(a.engine)
    opts = cfg.get('opts') if a.engine == cfg.get('engine') else None   # e.g. the Kokoro voice and expressive mode
    print(f"{E.NAMES[a.engine]} on {eng.info['device']} (loaded in {eng.info['load_sec']}s); {len(stories)} stories for {date}")
    out_dir = os.path.join(ROOT, 'audio', date)
    shutil.rmtree(out_dir, ignore_errors=True)
    manifest = {'date': date, 'engine': a.engine, 'engine_name': E.NAMES[a.engine], 'voice': 'Chai',
                'made': time.strftime('%Y-%m-%d %H:%M'), 'stories': {}}
    t0 = time.time()
    use_ollama = False if a.no_ollama else None
    for s in stories:
        text, tone, src = SC.script_for(s, use_ollama=use_ollama, model=a.ollama_model, add_spice=cfg.get('spice', True))
        tone_int = min(a.intensity, 0.3) if tone == 'serious' else a.intensity
        files, secs = [], 0.0
        for i, ch in enumerate(SC.chunks(text)):
            mp3, st = eng.synth(ch, tone, tone_int, a.speed, opts=opts)
            rel = f'audio/{date}/{s["id"]}-{i:02d}.mp3'
            E.copy_to(mp3, os.path.join(ROOT, rel))
            files.append(rel)
            secs += st.get('audio_sec') or 0
        manifest['stories'][s['id']] = {'chunks': files, 'tone': tone, 'script': src, 'text': text}
        print(f'  {s["id"]}: {len(files)} chunk(s), tone={tone}, script={src}')
    eng.close()
    os.makedirs(os.path.join(ROOT, 'data', 'audio'), exist_ok=True)
    with open(os.path.join(ROOT, 'data', 'audio', date + '.js'), 'w', encoding='utf-8') as f:
        f.write('window.AUDIO = window.AUDIO || {};\nwindow.AUDIO[' + json.dumps(date) + '] = ' +
                json.dumps(manifest, ensure_ascii=False, indent=1) + ';\n')
    prune(a.keep_days)
    print(f'done in {round(time.time() - t0)}s -> data/audio/{date}.js')


if __name__ == '__main__':
    main()
