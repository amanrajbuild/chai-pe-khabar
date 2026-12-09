"""Hugging Face login for the Indian voice (Indic Parler-TTS). Run by "1 Hugging Face login (for Indian voice).cmd".

The token is saved by huggingface_hub in your user folder on this PC. It is never printed or written anywhere else.
The result (OK or not, and why) goes to ..\\..\\login-check.txt so it can be checked without seeing the token.
"""
import os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
CHECK = os.path.normpath(os.path.join(HERE, '..', '..', 'login-check.txt'))
MODEL = 'ai4bharat/indic-parler-tts'


def note(msg):
    print('\n  ' + msg + '\n')
    with open(CHECK, 'w', encoding='utf-8') as f:
        f.write(msg + '\n')


def main():
    from huggingface_hub import login, whoami, hf_hub_download
    for attempt in range(3):
        tok = input('  Paste your token here (right-click to paste), then press Enter:\n  > ').strip().strip('"').strip("'")
        if not tok.startswith('hf_') or len(tok) < 20:
            print('\n  That does not look like a token. It should be one long code starting with hf_. Try again.\n')
            continue
        try:
            login(token=tok, add_to_git_credential=False)
            name = whoami()['name']
        except Exception as e:
            print(f'\n  Hugging Face did not accept that token ({type(e).__name__}). Copy it again and retry.\n')
            continue
        try:
            hf_hub_download(MODEL, 'config.json')
        except Exception as e:
            note(f'HALF OK: logged in as {name}, but the Indian voice is still locked for this account. '
                 f'Open https://huggingface.co/{MODEL} while signed in as {name} and click "Agree and access". ({type(e).__name__})')
            return 1
        note(f'OK: logged in as {name}, and the Indian voice is unlocked.')
        return 0
    note('NOT OK: no working token was pasted after 3 tries.')
    return 1


if __name__ == '__main__':
    sys.exit(main())
