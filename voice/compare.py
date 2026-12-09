"""Generate the same sample lines with every installed engine and measure them.

  python voice/compare.py                       # all installed engines
  python voice/compare.py --engines voxcpm,parler

Writes voice/samples/<engine>/<sample>.mp3 and voice/report.json (speed, memory, license).
Open the preview page (python voice/server.py) to listen and rate them."""
import argparse, json, os, shutil, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import engines as E
import hw

SAMPLES = json.load(open(os.path.join(HERE, 'samples.json'), encoding='utf-8'))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--engines', default='')
    ap.add_argument('--intensity', type=float, default=0.6)
    a = ap.parse_args()
    names = [e for e in (a.engines.split(',') if a.engines else E.installed()) if e and E.installed().get(e)]
    if not a.engines:
        names = [e for e in names if e != 'dummy'] or ['dummy']
    path = os.path.join(HERE, 'report.json')
    report = json.load(open(path, encoding='utf-8')) if os.path.exists(path) else {'engines': {}}
    report['hw'] = hw.detect()
    report['samples'] = [{k: s[k] for k in ('id', 'label', 'tone', 'text')} for s in SAMPLES]
    for name in names:
        print('==', E.NAMES[name])
        row = {'name': E.NAMES[name], 'license': E.LICENSES[name], 'samples': {}}
        try:
            t = time.time()
            eng = E.Engine(name)
            row['device'], row['load_sec'] = eng.info['device'], round(time.time() - t, 1)
            for s in SAMPLES:
                mp3, st = eng.synth(s['text'], s['tone'], a.intensity, 1.0, force=True)
                dest = os.path.join(HERE, 'samples', name, s['id'] + '.mp3')
                E.copy_to(mp3, dest)
                rtf = round(st['sec'] / st['audio_sec'], 2) if st.get('audio_sec') else None
                row['samples'][s['id']] = {'file': f'samples/{name}/{s["id"]}.mp3', 'gen_sec': st['sec'],
                                           'audio_sec': st['audio_sec'], 'rtf': rtf,
                                           'peak_ram_mb': st.get('peak_ram_mb'), 'peak_vram_mb': st.get('peak_vram_mb')}
                print(f"  {s['id']}: {st['sec']}s for {st['audio_sec']}s of audio (RTF {rtf})")
            eng.close()
        except Exception as e:
            row['error'] = str(e)[:300]
            print('  failed:', row['error'])
        report['engines'][name] = row
        json.dump(report, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('report ->', path)


if __name__ == '__main__':
    main()
