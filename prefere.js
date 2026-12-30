/* ---------- Cartes préférées : images du dossier preferes/ du dépôt privé, gardées sur l'iPad ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const PREF = {}, CLE_P = 'gardiens8iles-pref', BOITE_P = 'preferes';
let PL = [];
try { PL = JSON.parse(localStorage[CLE_P] || '[]').filter(p => /^p_[\w-]{1,60}$/.test(p.id)); } catch {}
const prefGarder = () => { try { localStorage[CLE_P] = JSON.stringify(PL); } catch {} };
const prefId = f => 'p_' + f.replace(/\.\w+$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w-]+/g, '-').slice(0, 60);
const prefNom = id => { const n = id.slice(2).replace(/^[a-z]+-(?=\D)/i, '').replace(/[-_]+/g, ' ').trim(); return n[0]?.toUpperCase() + n.slice(1); };
// Inscrit une carte dans la collection
function prefCarte({ id, nom, rare, ultra, coll }) {
  const neuve = { id, page: 'pref', fond: 'lune', pref: true, rare: !!(rare || ultra), ultra: !!ultra, nom: esc(nom || prefNom(id)), coll: esc(coll || ''), coup: 'Ma préférée', txt: 'Une carte rien qu’à toi.' };
  if (CARTE[id]) return Object.assign(CARTE[id], neuve);
  CARTES.push(CARTE[id] = neuve);
}
const prefLa = () => CARTES.filter(k => k.pref);
const prefConnue = k => /^p_[\w-]{1,60}$/.test(k) && (CARTE[k] || prefCarte({ id: k }), true);
PL.forEach(prefCarte);

// Images déjà sur l'iPad
async function prefOuvrir() {
  try {
    const c = await caches.open(BOITE_P);
    await Promise.all(PL.map(async p => {
      const r = await c.match('pref/' + p.id);
      if (r) PREF[p.id] ||= URL.createObjectURL(await r.blob()); else p.sha = '';
    }));
  } catch {}
}
// Une photo trop grande est réduite
async function prefTaille(blob) {
  const i = await createImageBitmap(blob), k = Math.min(1, 900 / i.height), r = i.width / i.height;
  if (k === 1) return [blob, r];
  const c = document.createElement('canvas');
  c.width = Math.round(i.width * k); c.height = Math.round(i.height * k);
  c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
  return [await new Promise(o => c.toBlob(o, 'image/' + (blob.type === 'image/jpeg' ? 'jpeg' : 'png'), .88)), r];
}
let prefEtat = '', prefCours;
const prefSync = () => prefCours ||= prefLire().finally(() => { prefCours = null; });
// Noms et raretés ; en cas d'erreur on arrête là, et chaque carte garde les siens
async function prefInfos() {
  const r = await ghApi({}, 'preferes/cartes.json', true);
  if (!r.ok) throw r.status;
  const t = await r.text();
  try { return Object.assign({}, JSON.parse(t)); } catch { throw 'json'; }
}
async function prefLire() {
  if (!GH.cle) return;
  try {
    const r = await ghApi({}, 'preferes');
    if (r.status === 404) { prefEtat = 'Aucun dossier « preferes » dans ce dépôt'; return; }
    if (!r.ok) throw r.status;
    const l = (await r.json()).filter(f => f.type === 'file'), infos = l.find(f => f.name === 'cartes.json');
    const noms = infos ? await prefInfos() : {};
    const c = await caches.open(BOITE_P), vus = new Set(), aFaire = [];
    let rates = 0;
    for (const f of l.filter(f => /\.(webp|png|jpe?g)$/i.test(f.name))) {
      const id = prefId(f.name), base = f.name.replace(/\.\w+$/, '');
      if (vus.has(id)) continue;
      vus.add(id); aFaire.push([f, id, Object.hasOwn(noms, base) ? noms[base] : {}, prefColl(noms, base)]);
    }
    await Promise.all([0, 1, 2, 3].map(async () => {
      for (let t; t = aFaire.shift();) {
        const [f, id, n, coll] = t, p = PL.find(p => p.id === id) || { id };
        try {
          if (p.sha !== f.sha || !PREF[id]) {
            const q = await ghApi({}, 'preferes/' + encodeURIComponent(f.name), true);
            if (!q.ok) throw q.status;
            const [b, r] = await prefTaille(new Blob([await q.arrayBuffer()], { type: { png: 'image/png', webp: 'image/webp' }[f.name.split('.').pop().toLowerCase()] || 'image/jpeg' }));
            await c.put('pref/' + id, new Response(b));
            if (PREF[id]) URL.revokeObjectURL(PREF[id]);
            PREF[id] = URL.createObjectURL(b);
            Object.assign(p, { sha: f.sha, r });
          }
          Object.assign(p, { nom: typeof n?.nom === 'string' ? n.nom.slice(0, 40) : '', rare: !!n?.rare, ultra: !!n?.ultra, coll });
          if (!PL.includes(p)) PL.push(p);
          prefCarte(p);
        } catch { rates++; }
      }
    }));
    // Retirée du dépôt : on ne la garde que si elle est déjà gagnée
    const eu = eues();
    for (const p of PL.filter(p => !vus.has(p.id) && !eu.has(p.id))) {
      PL.splice(PL.indexOf(p), 1); c.delete('pref/' + p.id);
      CARTES.splice(CARTES.indexOf(CARTE[p.id]), 1); delete CARTE[p.id]; delete PREF[p.id];
    }
    prefGarder();
    const n = PL.length;
    prefEtat = `${n} carte${s_(n)} préférée${s_(n)} dans les boosters` + (rates ? `, ${rates} image${s_(rates)} illisible${s_(rates)}` : '');
  } catch (e) { prefEtat = `${PL.length} sur cet iPad. ${ghErreur(e)}`; }
}
// Le nom de la collection vient du début du nom de fichier, avant le premier tiret
const prefColl = (noms, base) => {
  const c = noms.collections || {}, k = base.split('-')[0], n = Object.hasOwn(c, k) && c[k];
  return typeof n === 'string' ? n.slice(0, 40) : '';
};
// Un booster : 4 préférées, puis une préférée rare à la fin. Doublons permis, mais les nouvelles ont 3 fois plus de chances
function prefTirage(eu) {
  const pris = [], tire = f => {
    const l = prefLa().filter(k => PREF[k.id] && !k.ultra && !pris.includes(k.id) && f(k)).flatMap(k => Array(eu.has(k.id) ? 1 : 3).fill(k.id));
    if (l.length) pris.push(hasard(l));
    return l.length ? pris.at(-1) : '';
  };
  const fin = tire(k => k.rare);
  for (let i = 0; i < 4; i++) tire(k => !k.rare) || tire(() => true);
  return { c: pris.filter(k => k !== fin), fin };
}
