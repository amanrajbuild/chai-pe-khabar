// Chai Pe Khabar service worker: lets the page install as an app and open offline.
// Today's page and data: network first (always fresh when online), cache as fallback.
// Archived editions never change, so they are served from cache once seen.
const CACHE = 'cpk-v4';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'data/stories.js', 'data/archive/index.js', 'icons/icon-192.png', 'drive.html', 'drive.webmanifest', 'audio/drive/jingle.mp3'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function put(req, res) {
  if (res && (res.status === 200 || res.type === 'opaque') && !req.headers.has('range')) {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy));
  }
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;

  if (same && /\/data\/archive\/\d{4}-\d{2}-\d{2}\.js$/.test(url.pathname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => put(req, r))));
    return;
  }
  if (same) {
    e.respondWith(
      fetch(req).then((r) => put(req, r)).catch(() =>
        caches.match(req, { ignoreSearch: req.mode === 'navigate' || /\/(data\/audio|audio)\//.test(url.pathname) })
          .then((hit) => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined))
      )
    );
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then((hit) => {
      const net = fetch(req).then((r) => put(req, r)).catch(() => hit);
      return hit || net;
    }));
  }
});
