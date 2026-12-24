// Offline support. The shell is precached on install; everything else (the content-hashed
// .wasm files, fonts) is cached the first time it is fetched. The page and its loader script are
// fetched network-first so an update arrives as soon as the device is online. Network-first means
// revalidating with the server (cache: 'no-cache'): the browser's HTTP cache would otherwise answer
// with the previous page and loader for up to ten minutes after a publication.
const CACHE = 'plopi-v18';
const SHELL = ['./', 'index.html', 'plopi.js', 'version.json', 'manifest.webmanifest', 'icons/favicon.svg', 'icons/apple-touch-icon.png', 'icons/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const path = new URL(req.url).pathname;
  // A game's preview page (p/<game>/, written by scripts/og.py) only forwards to the app with the
  // fragment. Never cached; offline, the same forwarding from here, since the app itself is cached
  // (the fallback below would serve index.html at the wrong level and break its relative paths).
  if (req.mode === 'navigate' && /\/p\/[^/]+\/?(index\.html)?$/.test(path)) {
    e.respondWith(fetch(req).catch(() => new Response(
      "<!doctype html><meta charset=\"utf-8\"><script>location.replace(location.pathname.replace(/p\\/[^\\/]+\\/?(index\\.html)?$/, '') + location.search + location.hash)</script>",
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
    return;
  }
  const networkFirst = req.mode === 'navigate' || path.endsWith('/') || path.endsWith('index.html') || path.endsWith('plopi.js') || path.endsWith('plopi-js.js') || path.endsWith('version.json')
    // The JS build's Skia files keep the same name from one version to the next.
    || path.endsWith('.mjs') || path.endsWith('skiko.wasm');
  if (networkFirst) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
  }
});
