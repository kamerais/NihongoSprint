// Nihongo Sprint — offline cache. Zmień VERSION przy każdym wydaniu, żeby testerzy dostali nową wersję.
const VERSION = 'ns-v10';
const CORE = ['./', './index.html', './kvg.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon.svg', './warunki-uslugi.html', './warunki-korzystania.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Strona: najpierw sieć (świeża wersja), offline z pamięci.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', './kvg.js', copy)); return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // Pliki aplikacji i czcionki Google: najpierw pamięć, w tle odświeżanie.
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'))) {
    e.respondWith(caches.match(req).then(hit => {
      const net = fetch(req).then(r => {
        if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return r;
      }).catch(() => hit);
      return hit || net;
    }));
  }
});
