"""Keep MP3s out of the site files: store them as GitHub Release files of this repo (free, no card).

Each edition day gets one release, tagged audio-YYYY-MM-DD. A track is uploaded as
<id>-00-<hash>.mp3 (the hash is of the file, so a name is never reused for other audio) and
data/audio/DATE.js then lists its full https://github.com/.../releases/download/... link.
The page plays a full link or an old repo path the same way.

Needs GITHUB_TOKEN (or GH_TOKEN) with contents: write, and GITHUB_REPOSITORY; both exist in Actions.

  python scripts/audio_store.py migrate   # move every MP3 the manifests still point at in git
"""
import hashlib, json, os, re, sys, time, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = os.environ.get('GITHUB_REPOSITORY', 'amanrajbuild/chai-pe-khabar')
API = 'https://api.github.com/repos/' + REPO
PREFIX = 'window.AUDIO = window.AUDIO || {};\n'
_releases = {}


def enabled():
    return bool(os.environ.get('GITHUB_TOKEN') or os.environ.get('GH_TOKEN'))


def is_remote(chunk):
    return str(chunk).startswith('https://')


def _call(method, url, data=None, ctype='application/json'):
    token = os.environ.get('GITHUB_TOKEN') or os.environ['GH_TOKEN']
    if isinstance(data, (dict, list)):
        data = json.dumps(data).encode()
    req = urllib.request.Request(url, data=data, method=method, headers={
        'Authorization': 'Bearer ' + token, 'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': ctype, 'User-Agent': 'chai-pe-khabar-audio'})
    with urllib.request.urlopen(req, timeout=120) as r:
        body = r.read()
        return json.loads(body) if body else None


def release(day):
    """The release that holds one day's audio, created on first use."""
    assert re.fullmatch(r'\d{4}-\d{2}-\d{2}', day)
    if day in _releases:
        return _releases[day]
    tag = 'audio-' + day
    try:
        rel = _call('GET', API + '/releases/tags/' + tag)
    except urllib.error.HTTPError as e:
        if e.code != 404:
            raise
        rel = _call('POST', API + '/releases', {
            'tag_name': tag, 'target_commitish': 'main', 'name': 'Audio ' + day, 'make_latest': 'false',
            'body': 'Narration MP3s for the ' + day + ' edition. The site links to these files; please keep them.'})
    _releases[day] = rel
    return rel


def fetch(url, tries=6):
    """Download a public file (bytes), retrying while GitHub settles. Raises on failure."""
    err = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'chai-pe-khabar-audio-check'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            err = e
            time.sleep(3 * (i + 1))
    raise RuntimeError('Could not fetch %s: %s' % (url, err))


def upload(path, day):
    """Upload one MP3 for edition `day`, check the public copy matches byte for byte, return its link."""
    path = Path(path)
    data = path.read_bytes()
    name = '%s-%s%s' % (path.stem, hashlib.sha256(data).hexdigest()[:10], path.suffix)
    assert re.fullmatch(r'[a-z0-9][a-z0-9.-]*\.mp3', name), name
    rel = release(day)
    url = 'https://github.com/%s/releases/download/%s/%s' % (REPO, rel['tag_name'], name)
    have = {a['name'] for a in rel.get('assets', [])}
    if name not in have:
        try:
            up = rel['upload_url'].split('{')[0] + '?name=' + name
            asset = _call('POST', up, data, 'audio/mpeg')
            rel.setdefault('assets', []).append(asset)
        except urllib.error.HTTPError as e:
            if e.code != 422:  # 422 = same name already there (same hash, so same audio)
                raise
    if fetch(url) != data:
        raise RuntimeError('Public copy differs from upload: ' + url)
    return url


def read_manifest(index):
    js = Path(index).read_text(encoding='utf-8')
    head = 'window.AUDIO["%s"] = ' % Path(index).stem
    if head not in js:
        raise SystemExit('Unexpected manifest format: %s' % index)
    return json.loads(js.split(head, 1)[1].strip().removesuffix(';'))


def write_manifest(index, doc):
    Path(index).write_text(PREFIX + 'window.AUDIO["%s"] = ' % doc['date']
                           + json.dumps(doc, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')


def migrate():
    """Move every MP3 the manifests still point at in git, then delete MP3s no manifest uses."""
    if not enabled():
        raise SystemExit('GITHUB_TOKEN missing')
    moved = 0
    indexes = sorted((ROOT / 'data' / 'audio').glob('*.js'))
    for index in indexes:
        doc = read_manifest(index)
        changed = False
        for sid, st in doc.get('stories', {}).items():
            new = []
            for ch in st.get('chunks', []):
                if is_remote(ch):
                    new.append(ch)
                    continue
                local = ROOT / ch.split('?')[0]
                if not local.is_file():
                    raise SystemExit('Missing file for %s %s: %s' % (doc['date'], sid, ch))
                new.append(upload(local, doc['date']))
                moved += 1
                changed = True
            st['chunks'] = new
        if changed:
            write_manifest(index, doc)
            print('Moved', doc['date'], flush=True)
    left = [ch for index in indexes for st in read_manifest(index).get('stories', {}).values()
            for ch in st.get('chunks', []) if not is_remote(ch)]
    assert not left, left
    # Every manifest now links to a release file, so no MP3 left in the repo is used by the site.
    gone = 0
    for mp3 in (ROOT / 'audio').rglob('*.mp3'):
        mp3.unlink()
        gone += 1
    print('Uploaded %d tracks, removed %d MP3s from the repo' % (moved, gone))


if __name__ == '__main__':
    if sys.argv[1:] == ['migrate']:
        migrate()
    else:
        raise SystemExit(__doc__)
