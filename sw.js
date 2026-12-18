// WARTEK MACHINE : fonctionne hors ligne. La page est toujours reprise du réseau si possible,
// pour que chaque mise à jour publiée arrive tout de suite.
// Images / polices des thèmes : fichiers à part (nommés par leur contenu), gardés dans un cache durable
// qui ne se vide pas à chaque version → téléchargés une seule fois, la page reste légère.
const CACHE = 'wartek-v193';
const ASSETS_CACHE = 'wartek-assets';
const SHELL = ['logo-orb.webp', 'y90-bg.jpg', './', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
const ASSETS = [
  'assets/a8512ce8f31b.png', 'assets/90157ac1f07f.jpg', 'assets/0b28279ee42e.jpg', 'assets/62b4ec393b8e.jpg', 'assets/45b0d1cf61cd.jpg', 'assets/d59286854125.jpg', 'assets/6532492ad596.jpg', 'assets/e96c5edc4b5d.jpg', 'assets/2cfcfc0187a6.jpg', 'assets/cf7679d79cc4.webp', 'assets/f34167c104b0.jpg', 'assets/b86131fa8f83.jpg', 'assets/6aa074c174bd.jpg', 'assets/521a4c1a9b3d.jpg', 'assets/7a42a6d081b4.jpg', 'assets/d66777585e98.jpg', 'assets/371500d9e7d5.png', 'assets/b7a15962fc0d.woff', 'assets/02be97d13cfc.woff', 'assets/806da6838300.woff', 'assets/43f5b2b50be1.woff', 'assets/85ba67817c84.jpg', 'assets/a0b62c7f3417.webp', 'assets/c76af2d65676.jpg', 'assets/6b350e1c68b3.woff', 'assets/d9f6e95b4c49.woff', 'assets/396bd4ea3284.png', 'assets/df781ed9e104.woff', 'assets/b8490917bd43.jpg', 'assets/f8287225a52b.png', 'assets/bbbeafd476de.png', 'assets/88ce99be2603.png', 'assets/94176ef0b143.png', 'assets/eaa22d73d7f4.png', 'assets/b906b1f00e5b.webp', 'assets/1b7740a04feb.jpg', 'assets/352daafb340e.jpg', 'assets/ed4c82d39114.png', 'assets/05b0400f1af1.png', 'assets/75016e914d29.png', 'assets/a761d6f2b700.jpg', 'assets/632aae4f7044.webp', 'assets/1d05ac3bead1.jpg', 'assets/25d1b16067f5.jpg', 'assets/2b3a5397425f.jpg', 'assets/fada3281457c.jpg', 'assets/71f38881cff1.jpg', 'assets/9740669e358d.jpg', 'assets/a237a82ec325.jpg', 'assets/05214a8443ac.jpg', 'assets/50c86034de56.jpg', 'assets/ec9eda9c9cbb.jpg', 'assets/9d4d9d7df6f8.jpg', 'assets/586abef03aa8.jpg', 'assets/d0382b674827.jpg'];
self.addEventListener('install', e => { e.waitUntil(Promise.all([
  caches.open(CACHE).then(c => c.addAll(SHELL)),
  caches.open(ASSETS_CACHE).then(async c => { for (const a of ASSETS){ try { if (!(await c.match(a))) await c.add(a); } catch(err){} } })
]).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== ASSETS_CACHE).map(k => caches.delete(k))))
  .then(() => caches.open(ASSETS_CACHE)).then(c => c.keys().then(rs => Promise.all(rs.filter(r => !ASSETS.some(a => r.url.endsWith('/' + a))).map(r => c.delete(r)))))
  .then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.url.includes('/assets/')){   // fichiers de thème : nom = contenu → jamais périmés
    e.respondWith(caches.open(ASSETS_CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  if (req.mode === 'navigate' || req.url.endsWith('index.html') || req.url.includes('manifest.webmanifest')){   // page et manifeste : toujours la version en ligne
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req.url.includes('manifest') ? 'manifest.webmanifest' : 'index.html', copy)); return r; }).catch(() => caches.match(req.url.includes('manifest') ? 'manifest.webmanifest' : 'index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok && (req.url.startsWith(self.location.origin) || req.url.includes('fonts.g'))){ const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
