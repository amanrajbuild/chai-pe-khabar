"""Mood test: the same sample lines in a few expressive styles, so you can pick by ear.

  py -3.11 voice/kokoro_moods.py                  # Kokoro styles
  py -3.11 voice/kokoro_moods.py --engine svara   # Svara (real emotion tags)

Writes voice/samples/moods/<variant>/<sample>.mp3 and a "moods" section in voice/report.json.
The voice studio shows them under "Kokoro moods", each with a button to use it for the news."""
import json, os, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import engines as E
import script as SC

SAMPLES = json.load(open(os.path.join(HERE, 'samples.json'), encoding='utf-8'))
# Two extra test lines for the mood test only (not news): a breezy movie-style line, and one story that
# changes mood line by line with [mood] tags, the way the daily script can.
SAMPLES += [
    {'id': 'light', 'label': 'Movie chat, light', 'tone': 'light',
     'text': 'अरे सुनो, ये तो बस एक test line है! मान लो weekend पे एक नई comedy film आई है. लोग कह रहे हैं कि पहला half तो मज़ेदार है... लेकिन second half थोड़ा लंबा है. तो popcorn ले जाना, और phone silent पे!'},
    {'id': 'mixed', 'label': 'Mood changes line by line', 'tone': 'gossip',
     'text': '[gossip] अच्छा सुनो, आज Parliament में बड़ा दिन था! [secret] अंदर की बात ये है कि कुछ राज्य अभी भी खुश नहीं हैं. '
             '[explain] देखो, सीधी बात ये है कि लोकसभा की सीटें 543 से 850 तक जा सकती हैं. '
             '[excited] और खेल में, India ने match जीत लिया! क्या बात है! '
             '[serious] लेकिन Odisha से एक दुखद ख़बर भी है. वहाँ ज़हरीली शराब से कई लोगों की जान चली गई.'},
]
VARIANTS_SVARA = [
    ('svara-f',  'Svara, female voice',               0.6, {'speaker': 'Hindi (Female)'}, False),
    ('svara-f+', 'Svara, female voice, more lively',  0.95, {'speaker': 'Hindi (Female)'}, False),
    ('svara-m',  'Svara, male voice',                 0.6, {'speaker': 'Hindi (Male)'}, False),
]
VARIANTS = [
    ('flat',   'As it is now (flat)',             0.6,  {'voice': 'hf_alpha', 'expressive': False}, False),
    ('alpha',  'Expressive, Alpha voice',         0.6,  {'voice': 'hf_alpha', 'expressive': True}, True),
    ('alpha+', 'Extra expressive, Alpha voice',   0.95, {'voice': 'hf_alpha', 'expressive': True}, True),
    ('beta',   'Expressive, Beta voice',          0.6,  {'voice': 'hf_beta', 'expressive': True}, True),
    ('mix',    'Expressive, Alpha + Beta mixed',  0.6,  {'voice': 'hf_alpha,hf_beta', 'expressive': True}, True),
]


def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument('--engine', default='kokoro', choices=['kokoro', 'svara'])
    engine = ap.parse_args().engine
    variants = VARIANTS_SVARA if engine == 'svara' else VARIANTS
    path = os.path.join(HERE, 'report.json')
    report = json.load(open(path, encoding='utf-8')) if os.path.exists(path) else {'engines': {}}
    report['moods'] = {k: v for k, v in report.get('moods', {}).items() if v.get('engine', 'kokoro') != engine}
    report['mood_samples'] = [{k: x[k] for k in ('id', 'label', 'tone', 'text')} for x in SAMPLES]
    eng = E.Engine(engine)
    for vid, label, inten, opts, spiced in variants:
        print('==', label)
        row = {'label': label, 'engine': engine, 'intensity': inten, 'opts': opts, 'samples': {}}
        try:
            for s in SAMPLES:
                text = SC.spice(s['text'], s['tone']) if spiced else s['text']
                t = time.time()
                mp3, st = eng.synth(text, s['tone'], inten, 1.0, force=True, opts=opts)
                folder = vid.replace('+', '-plus')
                E.copy_to(mp3, os.path.join(HERE, 'samples', 'moods', folder, s['id'] + '.mp3'))
                sec = round(time.time() - t, 1)
                row['samples'][s['id']] = {'file': f'samples/moods/{folder}/{s["id"]}.mp3', 'audio_sec': st.get('audio_sec'),
                                           'gen_sec': sec}
                print(f"  {s['id']}: {sec}s for {st.get('audio_sec')}s of audio")
        except Exception as e:
            row['error'] = str(e)[:300]
            print('  failed:', row['error'])
        report['moods'][vid] = row
        json.dump(report, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    eng.close()
    print('report ->', path)


if __name__ == '__main__':
    main()
