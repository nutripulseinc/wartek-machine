// WARTEK MACHINE : fonctionne hors ligne. La page est toujours reprise du réseau si possible,
// pour que chaque mise à jour publiée arrive tout de suite.
// Images / polices des thèmes : fichiers à part (nommés par leur contenu), gardés dans un cache durable
// qui ne se vide pas à chaque version → téléchargés une seule fois, la page reste légère.
const CACHE = 'wartek-v221';
const ASSETS_CACHE = 'wartek-assets';
const SHELL = ['logo-orb.webp', 'y90-bg.jpg', './', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
const ASSETS = [
  'assets/02be97d13cfc.woff', 'assets/03758c697c99.webp', 'assets/03d329b6312f.webp', 'assets/0695f1df7b99.webp', 'assets/0957a885f548.webp', 'assets/0a060e37ecff.webp', 'assets/0a97df7088ea.webp', 'assets/0c709ce21fd6.webp', 'assets/0ec446b00763.webp', 'assets/11d03dbeedb9.webp', 'assets/13cf5bc1c4da.webp', 'assets/1402d051b439.webp', 'assets/1583d8c1bd0e.webp', 'assets/15c71fbaf3c4.webp', 'assets/16f447e8baa8.webp', 'assets/186c9220857e.webp', 'assets/191ff62297bc.webp', 'assets/1d05ac3bead1.jpg', 'assets/21c552d0181b.webp', 'assets/28f90525d192.webp', 'assets/2d3bfb215192.webp', 'assets/31b4f5a652ad.webp', 'assets/348ae0cd894c.webp', 'assets/371500d9e7d5.png', 'assets/38c8cdc7c5ca.webp', 'assets/396bd4ea3284.png', 'assets/3ea5116fe023.webp', 'assets/40889648c3bf.webp', 'assets/4218588e3514.webp', 'assets/4247404605fd.webp', 'assets/43f5b2b50be1.woff', 'assets/4797dae90f84.webp', 'assets/47afdadf96c6.webp', 'assets/4820efa0e3c3.webp', 'assets/49db2344cfd5.webp', 'assets/49e3c1707f5d.webp', 'assets/4b47a5f0f0b2.webp', 'assets/4bd6b75f0e1e.webp', 'assets/4defce23f40e.webp', 'assets/4f4dc3b1bc9a.webp', 'assets/5029b643bc69.webp', 'assets/51d65801b829.webp', 'assets/52af9230601d.webp', 'assets/53e8943d31d1.webp', 'assets/56c6f5b37715.webp', 'assets/5c8f72db9418.webp', 'assets/620e0f140a15.webp', 'assets/632aae4f7044.webp', 'assets/6438ec003dfe.webp', 'assets/661e8e6bdb32.webp', 'assets/6b350e1c68b3.woff', 'assets/6d717277c88a.webp', 'assets/6f1fb6a59b86.webp', 'assets/718c496ed3dc.webp', 'assets/71ff6c3467a7.webp', 'assets/73d9b4688116.webp', 'assets/74e706b501fd.webp', 'assets/758c364f33c8.webp', 'assets/77212e69549d.webp', 'assets/7eb3959a1b90.webp', 'assets/7ec512351285.webp', 'assets/7f467704015a.webp', 'assets/7f7bfb580fe0.webp', 'assets/806da6838300.woff', 'assets/841751ac1209.webp', 'assets/849422fdc795.webp', 'assets/85a3ff5d62f1.webp', 'assets/86446b208d73.webp', 'assets/88ce99be2603.png', 'assets/8a2a48f22c4c.webp', 'assets/8eedf710e7e1.webp', 'assets/8f42edc66059.webp', 'assets/91447172d771.webp', 'assets/91dfe42eab63.webp', 'assets/94176ef0b143.png', 'assets/9631d5a8aec7.webp', 'assets/9df3aea75b58.webp', 'assets/9fadb263dc66.webp', 'assets/a0b62c7f3417.webp', 'assets/a225329eea81.webp', 'assets/a297ff488eb1.webp', 'assets/a41d659beff2.webp', 'assets/a67c192f5d92.webp', 'assets/a7410a8ae925.webp', 'assets/a8512ce8f31b.png', 'assets/a88564d4262d.webp', 'assets/aa2d0f6e1def.webp', 'assets/b05ae765eb8f.webp', 'assets/b2d71d17bf93.webp', 'assets/b56d16d5ab19.webp', 'assets/b7a15962fc0d.woff', 'assets/b906b1f00e5b.webp', 'assets/bc0035f95c8b.webp', 'assets/bd1610d97745.webp', 'assets/bd997be8e586.webp', 'assets/bde06dfde86d.webp', 'assets/be85ddb8ac1e.webp', 'assets/c1523c6e6247.webp', 'assets/c1d7c362591e.webp', 'assets/c25db49da111.webp', 'assets/c289d77e41d8.webp', 'assets/c29a14310362.webp', 'assets/c649f9c23473.webp', 'assets/c76af2d65676.jpg', 'assets/d037e0434b36.webp', 'assets/d0e830842ff9.webp', 'assets/d16781b28cd4.webp', 'assets/d66777585e98.jpg', 'assets/d9f6e95b4c49.woff', 'assets/da2f51cdbda3.webp', 'assets/de459dcf51a1.webp', 'assets/df781ed9e104.woff', 'assets/e2051b78896c.webp', 'assets/e5292de43366.webp', 'assets/eaa22d73d7f4.png', 'assets/f34167c104b0.jpg', 'assets/f74fdb3f88ce.webp', 'assets/f863ea5bac3f.webp', 'assets/fb4b5410ffc4.webp'];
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
