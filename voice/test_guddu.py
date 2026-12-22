import os, json, urllib.request, urllib.parse
def get(**q):
    r = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/voices?' + urllib.parse.urlencode(q), headers={'x-goog-api-key': os.environ['GEMINI_API_KEY']})
    try: return json.load(urllib.request.urlopen(r, timeout=30))
    except urllib.error.HTTPError as e: return {'error': e.code, 'body': e.read().decode()[:400]}
print('keys', [k for k in os.environ if k.startswith('GEMINI') and os.environ[k]])
for q in (dict(search='Fola'), dict(search='Rami'), dict(language_code='hi-IN', page_size=200), dict(region_code='IN', page_size=300)):
    d = get(**q); print('==', q, {k: v for k, v in d.items() if k != 'voices'}, len(d.get('voices', [])))
    for v in d.get('voices', []): print(json.dumps(v, ensure_ascii=False)[:420])
