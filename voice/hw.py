"""Detect CPU, RAM and GPU, and say which voice engines this machine can run well."""
import json, os, platform, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))


def ram_gb():
    try:
        import psutil
        return round(psutil.virtual_memory().total / 1e9, 1)
    except Exception:
        pass
    try:  # Linux
        with open('/proc/meminfo') as f:
            return round(int(f.readline().split()[1]) / 1e6, 1)
    except Exception:
        pass
    if sys.platform == 'win32':
        try:
            out = subprocess.run(['powershell', '-NoProfile', '-Command',
                                  '(Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory'],
                                 capture_output=True, text=True, timeout=20).stdout.strip()
            return round(int(out) / 1e9, 1)
        except Exception:
            pass
    return None


def gpus():
    found = []
    smi = shutil.which('nvidia-smi')
    if smi:
        try:
            out = subprocess.run([smi, '--query-gpu=name,memory.total', '--format=csv,noheader,nounits'],
                                 capture_output=True, text=True, timeout=20).stdout
            for line in out.strip().splitlines():
                name, mem = [x.strip() for x in line.split(',')]
                found.append({'kind': 'cuda', 'name': name, 'vram_gb': round(int(mem) / 1024, 1)})
        except Exception:
            pass
    if sys.platform == 'darwin' and platform.machine() == 'arm64':
        found.append({'kind': 'mps', 'name': 'Apple Silicon (Metal)', 'vram_gb': None})
    return found


def recommend(info):
    g = info['gpus'][0] if info['gpus'] else None
    vram = (g or {}).get('vram_gb') or 0
    rec = {}
    if g and g['kind'] == 'cuda' and vram >= 8:
        rec = {'voxcpm': 'good (GPU)', 'chatterbox': 'good (GPU)', 'parler': 'good (GPU)', 'kokoro': 'good'}
        info['best'] = 'voxcpm'
    elif g and g['kind'] == 'cuda' and vram >= 4:
        rec = {'voxcpm': 'runs on the CPU here (needs ~8 GB GPU): use it once to design the voice', 'chatterbox': 'good (GPU), clones the designed voice', 'parler': 'good (GPU, half precision)', 'kokoro': 'good'}
        info['best'] = 'parler'
    elif g and g['kind'] == 'mps':
        rec = {'voxcpm': 'ok (about real time on newer M chips)', 'chatterbox': 'ok', 'parler': 'slow', 'kokoro': 'good'}
        info['best'] = 'voxcpm'
    else:
        rec = {'voxcpm': 'very slow on CPU', 'chatterbox': 'slow on CPU', 'parler': 'slow on CPU', 'kokoro': 'good (made for CPU)'}
        info['best'] = 'kokoro'
    info['engines'] = rec
    return info


def detect():
    info = {
        'os': platform.system() + ' ' + platform.release(),
        'cpu': platform.processor() or platform.machine(),
        'cores': os.cpu_count(),
        'ram_gb': ram_gb(),
        'gpus': gpus(),
        'ffmpeg': bool(shutil.which('ffmpeg')),
    }
    return recommend(info)


if __name__ == '__main__':
    info = detect()
    json.dump(info, open(os.path.join(HERE, 'hw.json'), 'w'), indent=2)
    print(json.dumps(info, indent=2))
