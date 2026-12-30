// L'app des parents s'ouvre aussi sans réseau : le réseau d'abord, sinon la dernière copie
const CACHE = 'parents-1';
const FIXES = ['manifest.webmanifest', 'icone-180.png', ...['bg_large', 'booster', 'coffre', 'bateau', 't_acier', 't_air', 't_eau', 't_feu', 't_foudre', 't_lune', 't_plante', 't_roche'].map(n => `../img/${n}.webp`), ...['chelsea', 'mali500', 'mali600', 'mali700'].map(n => `../fonts/${n}.woff2`)];

async function installer() {
  const c = await caches.open(CACHE), r = await fetch('./', { cache: 'no-cache' }), page = await r.clone().text();
  await c.addAll([...FIXES, ...[...page.matchAll(/="([^"]+\?v=\w+)"/g)].map(m => m[1])]);
  await c.put('./', r);
}
async function ranger() {
  for (const k of await caches.keys()) if (k.startsWith('parents-') && k !== CACHE) await caches.delete(k);
  await clients.claim();
}
async function garder(q, r) {
  const c = await caches.open(CACHE), nu = u => u.split('?')[0];
  if (q.url.includes('?v=')) for (const v of await c.keys()) if (v.url !== q.url && nu(v.url) === nu(q.url)) await c.delete(v);
  await c.put(q, r);
}
async function repondre(e) {
  try {
    const r = await fetch(e.request);
    if (r.ok) e.waitUntil(garder(e.request, r.clone()));
    return r;
  } catch {
    const c = await caches.open(CACHE);
    return await c.match(e.request) || await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }) || Response.error();
  }
}

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(installer()); });
self.addEventListener('activate', e => e.waitUntil(ranger()));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && e.request.url.startsWith(location.origin)) e.respondWith(repondre(e)); });
