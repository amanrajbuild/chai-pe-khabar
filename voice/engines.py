"""Starts engine workers (each in its own Python env), caches every generated chunk,
and converts to small MP3s. Only one engine is kept loaded at a time to save GPU memory."""
import hashlib, json, os, shutil, subprocess, sys, threading

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CACHE = os.path.join(HERE, 'cache')
PROFILE = json.load(open(os.path.join(HERE, 'profile.json'), encoding='utf-8'))
NAMES = {'voxcpm': 'VoxCPM2', 'parler': 'Indic Parler-TTS', 'chatterbox': 'Chatterbox Multilingual',
         'kokoro': 'Kokoro-82M', 'svara': 'Svara (with emotions)', 'dummy': 'Test tone (no model)'}
LICENSES = {'voxcpm': 'Apache-2.0, commercial use allowed', 'parler': 'Apache-2.0 (accept terms on Hugging Face)',
            'chatterbox': 'MIT; adds an inaudible Perth watermark', 'kokoro': 'Apache-2.0', 'svara': 'Apache-2.0', 'dummy': '-'}


def env_python(engine):
    if engine == 'dummy':
        return sys.executable
    base = os.path.join(HERE, 'envs', engine)
    exe = os.path.join(base, 'Scripts', 'python.exe') if os.name == 'nt' else os.path.join(base, 'bin', 'python')
    return exe if os.path.exists(exe) else None


def small_gpu():
    try:
        import hw
        g = hw.gpus()
        return not g or (g[0].get('vram_gb') or 0) < 7
    except Exception:
        return True


def installed():
    return {e: bool(env_python(e)) for e in NAMES}


def cache_key(engine, text, tone, intensity, speed, opts=None):
    ident = {'e': engine, 'cfg': PROFILE['engines'][engine], 'design': PROFILE['design'],
             'ref': PROFILE['reference'], 't': text, 'tone': tone, 'i': round(intensity, 2), 's': round(speed, 2)}
    if opts:
        ident['o'] = opts
    return hashlib.sha256(json.dumps(ident, sort_keys=True, ensure_ascii=False).encode('utf-8')).hexdigest()[:24]


def to_mp3(wav, mp3, speed):
    filters = ['apad=pad_dur=0.12']
    if abs(speed - 1.0) > 0.01:
        filters.append('atempo=%.3f' % max(0.5, min(2.0, speed)))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', ','.join(filters),
                    '-ac', '1', '-b:a', '64k', mp3], check=True)


def join_mp3(parts, dest):
    """One file per story: the player no longer pauses while it loads the next piece."""
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if len(parts) == 1:
        shutil.copyfile(parts[0], dest)
        return
    cmd = ['ffmpeg', '-y', '-loglevel', 'error']
    for p in parts:
        cmd += ['-i', p]
    cmd += ['-filter_complex', ''.join(f'[{i}:a]' for i in range(len(parts))) + f'concat=n={len(parts)}:v=0:a=1',
            '-ac', '1', '-b:a', '64k', dest]
    subprocess.run(cmd, check=True)


class Engine:
    def __init__(self, name, device='auto'):
        py = env_python(name)
        if not py:
            raise RuntimeError(f'{NAMES[name]} is not installed. Run setup.ps1 -Engines {name}')
        self.name, self.lock, self.n = name, threading.Lock(), 0
        env = dict(os.environ)
        env['PYTHONUTF8'] = '1'
        env['PYTHONIOENCODING'] = 'utf-8'
        if name == 'voxcpm' and small_gpu():
            env['CUDA_VISIBLE_DEVICES'] = ''   # VoxCPM2 needs ~8 GB of GPU memory; on smaller cards run it on the CPU
            device = 'cpu'
        self.p = subprocess.Popen([py, os.path.join(HERE, 'worker.py'), '--engine', name, '--device', device],
                                  stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True, encoding='utf-8', cwd=ROOT, env=env)
        self.info = self._reply()
        if self.info is None:
            raise RuntimeError(f'{NAMES[name]} failed to start (see the console for the error)')

    def _reply(self):
        """Next JSON reply from the worker. Any stray non-JSON line is shown and skipped."""
        while True:
            line = self.p.stdout.readline()
            if not line:
                return None
            line = line.strip()
            if line.startswith('{'):
                try:
                    return json.loads(line)
                except ValueError:
                    pass
            if line:
                print(f'  [{self.name}] {line}', file=sys.stderr)

    def synth(self, text, tone='explain', intensity=0.6, speed=1.0, force=False, opts=None):
        """Returns (mp3_path, stats). Cached: the same text and settings are never generated twice."""
        os.makedirs(CACHE, exist_ok=True)
        key = cache_key(self.name, text, tone, intensity, speed, opts)
        mp3 = os.path.join(CACHE, key + '.mp3')
        if os.path.exists(mp3) and not force:
            return mp3, {'cached': True}
        wav = os.path.join(CACHE, key + '.wav')
        # Engines with their own speed control get it; others are time-stretched by ffmpeg.
        native_speed = self.name == 'kokoro'
        with self.lock:
            self.n += 1
            req = {'id': self.n, 'text': text, 'tone': tone, 'intensity': intensity,
                   'speed': speed if native_speed else 1.0, 'out': wav}
            if opts:
                req['opts'] = opts
            self.p.stdin.write(json.dumps(req, ensure_ascii=False) + '\n')
            self.p.stdin.flush()
            r = self._reply()
        if r is None:
            raise RuntimeError(f'{NAMES[self.name]} stopped (see the console for the error)')
        if not r.get('ok'):
            raise RuntimeError(r.get('error', 'generation failed'))
        to_mp3(wav, mp3, 1.0 if native_speed else speed)
        os.remove(wav)
        r['cached'] = False
        return mp3, r

    def close(self):
        try:
            self.p.stdin.close(); self.p.wait(timeout=10)
        except Exception:
            self.p.kill()


class Manager:
    """Keeps one engine loaded; switching engines unloads the previous one."""
    def __init__(self):
        self.cur, self.lock = None, threading.Lock()

    def get(self, name):
        with self.lock:
            if self.cur and self.cur.name == name:
                return self.cur
            if self.cur:
                self.cur.close()
            self.cur = None
            self.cur = Engine(name)
            return self.cur


def copy_to(mp3, dest):
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    shutil.copyfile(mp3, dest)
