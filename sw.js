// WARTEK MACHINE : fonctionne hors ligne. La page est toujours reprise du réseau si possible,
// pour que chaque mise à jour publiée arrive tout de suite.
const CACHE = 'wartek-v166';
const SHELL = ['logo-orb.webp', 'y90-bg.jpg', './', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate' || req.url.endsWith('index.html') || req.url.includes('manifest.webmanifest')){   // page et manifeste : toujours la version en ligne
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req.url.includes('manifest') ? 'manifest.webmanifest' : 'index.html', copy)); return r; }).catch(() => caches.match(req.url.includes('manifest') ? 'manifest.webmanifest' : 'index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok && (req.url.startsWith(self.location.origin) || req.url.includes('fonts.g'))){ const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
