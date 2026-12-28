const CACHE = 'iles-2';
const FILES = [
  "./",
  "index.html",
  "style.css",
  "data.js",
  "app.js",
  "manifest.webmanifest",
  "fonts/grandstander.woff2",
  "fonts/nunito.woff2",
  "img/av1.svg",
  "img/av2.svg",
  "img/av3.svg",
  "img/av4.svg",
  "img/bateau.svg",
  "img/bg_brume.svg",
  "img/bg_fleuret.svg",
  "img/bg_fort.svg",
  "img/bg_grotte.svg",
  "img/bg_mer.svg",
  "img/bg_plage.svg",
  "img/bg_tourbillon.svg",
  "img/boingrelot1.svg",
  "img/boingrelot2.svg",
  "img/boingrelot3.svg",
  "img/braisette1.svg",
  "img/braisette2.svg",
  "img/braisette3.svg",
  "img/cactounet1.svg",
  "img/cactounet2.svg",
  "img/cactounet3.svg",
  "img/carte.svg",
  "img/casserolin1.svg",
  "img/casserolin2.svg",
  "img/casserolin3.svg",
  "img/dodolune1.svg",
  "img/dodolune2.svg",
  "img/dodolune3.svg",
  "img/icon-180.png",
  "img/icon-192.png",
  "img/icon-512.png",
  "img/mousseron1.svg",
  "img/mousseron2.svg",
  "img/mousseron3.svg",
  "img/nuage.svg",
  "img/pincette.svg",
  "img/piquoti1.svg",
  "img/piquoti2.svg",
  "img/piquoti3.svg",
  "img/plouffon1.svg",
  "img/plouffon2.svg",
  "img/plouffon3.svg",
  "img/plumeau1.svg",
  "img/plumeau2.svg",
  "img/plumeau3.svg",
  "img/poulpito1.svg",
  "img/poulpito2.svg",
  "img/poulpito3.svg",
  "img/rocaillou1.svg",
  "img/rocaillou2.svg",
  "img/rocaillou3.svg",
  "img/rouille.svg",
  "img/t_acier.svg",
  "img/t_air.svg",
  "img/t_eau.svg",
  "img/t_feu.svg",
  "img/t_foudre.svg",
  "img/t_lune.svg",
  "img/t_plante.svg",
  "img/t_roche.svg",
  "img/valsouris1.svg",
  "img/valsouris2.svg",
  "img/valsouris3.svg"
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('iles-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const fixe = /\/(img|fonts)\//.test(e.request.url) ? caches.match(e.request) : Promise.resolve();
  e.respondWith(fixe.then(f => f || fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }))));
});
