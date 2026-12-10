"""Voice studio: a small local web page to listen, tweak and pick the final voice.

  python voice/server.py        then open http://localhost:8765

Runs only on this computer (127.0.0.1). No internet service is called."""
import json, os, sys, threading, uuid, webbrowser
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import engines as E
import script as SC
import hw

MGR, JOBS = E.Manager(), {}
PORT = int(os.environ.get('VOICE_PORT', '8765'))
TYPES = {'.html': 'text/html; charset=utf-8', '.mp3': 'audio/mpeg', '.json': 'application/json', '.js': 'text/javascript', '.wav': 'audio/wav'}


def jload(name, default):
    p = os.path.join(HERE, name)
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else default


def jsave(name, data):
    json.dump(data, open(os.path.join(HERE, name), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


def run_job(jid, body):
    job = JOBS[jid]
    try:
        eng = MGR.get(body['engine'])
        job['device'] = eng.info.get('device')
        parts = SC.chunks(body['text'])
        job['total'] = len(parts)
        for ch in parts:
            mp3, st = eng.synth(ch, body.get('tone', 'gossip'), float(body.get('intensity', 0.6)), float(body.get('speed', 1.0)),
                                opts=body.get('opts') or None)
            job['chunks'].append('/cache/' + os.path.basename(mp3))
            job['stats'].append(st)
    except Exception as e:
        job['error'] = str(e)[:400]
    job['done'] = True


class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send(self, code, body, ctype='application/json'):
        if isinstance(body, (dict, list)):
            body = json.dumps(body, ensure_ascii=False).encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(body)

    def body(self):
        n = int(self.headers.get('Content-Length') or 0)
        return json.loads(self.rfile.read(n).decode('utf-8') or '{}')

    def do_GET(self):
        path = urlparse(self.path).path
        if path == '/':
            path = '/preview/index.html'
        if path == '/api/state':
            return self.send(200, {
                'hw': jload('hw.json', None) or hw.detect(), 'installed': E.installed(), 'names': E.NAMES,
                'licenses': E.LICENSES, 'report': jload('report.json', {'engines': {}}), 'config': jload('config.json', {}),
                'tones': list(jload('profile.json', {})['tones'].keys()), 'samples': jload('samples.json', []),
                'ratings': jload('ratings.json', {})})
        if path.startswith('/api/job/'):
            j = JOBS.get(path.rsplit('/', 1)[-1])
            return self.send(200 if j else 404, j or {'error': 'no such job'})
        # static files under voice/
        full = os.path.normpath(os.path.join(HERE, path.lstrip('/')))
        if not full.startswith(HERE) or not os.path.isfile(full):
            return self.send(404, {'error': 'not found'})
        self.send(200, open(full, 'rb').read(), TYPES.get(os.path.splitext(full)[1], 'application/octet-stream'))

    def do_POST(self):
        path, b = urlparse(self.path).path, self.body()
        if path == '/api/synth':
            if not E.installed().get(b.get('engine')):
                return self.send(400, {'error': 'That engine is not installed yet.'})
            jid = uuid.uuid4().hex[:10]
            JOBS[jid] = {'chunks': [], 'stats': [], 'done': False, 'total': None}
            threading.Thread(target=run_job, args=(jid, b), daemon=True).start()
            return self.send(200, {'job': jid})
        if path == '/api/select':
            cfg = jload('config.json', {})
            cfg.update({k: b[k] for k in ('engine', 'intensity', 'speed', 'only', 'opts') if k in b})
            jsave('config.json', cfg)
            return self.send(200, cfg)
        if path == '/api/ratings':
            jsave('ratings.json', b)
            return self.send(200, {'ok': True})
        self.send(404, {'error': 'not found'})


if __name__ == '__main__':
    srv = ThreadingHTTPServer(('127.0.0.1', PORT), H)
    url = f'http://localhost:{PORT}'
    print('Voice studio running at', url, '(Ctrl+C to stop)')
    if '--no-open' not in sys.argv:
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
