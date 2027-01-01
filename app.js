const app = $('#app');
// Image peinte (dossier img/) si elle existe, sinon l'ancien dessin (dossier bd/)
const src = n => n.startsWith('p_') ? PREF[n] || 'img/c_dos.webp' : (n = n.replace(/^gard(?=\d)/, 'garde'), PEINTS.includes(n) ? `img/${n}.webp` : `bd/${n}.svg`);
const img = (n, w, alt = '') => `<img src="${src(n)}" width="${w}" height="${w}" alt="${alt}">`;
const hasard = (t, r = Math.random()) => t[Math.floor(r * t.length)];
const estJour = j => /^\d{4}-\d\d-\d\d$/.test(j);

/* ---------- Sauvegarde ---------- */
const CLE = 'gardiens8iles';
const VIDE = { nom: '', av: 1, code: '', log: [], lus: [], duels: [], remis: [], ami: '', boosters: [], minis: [], mots: [], trouv: [], brille: [], objets: [], tenue: {}, defis: [], tests: [], troc: [], vues: null, oups: null, rdv: '', scenes: [], muet: false, max: 450, v: 7, mb: 0, pas: 2 * SEMAINE, avance: 0, boss: 0, combat: null, cadeau: 'Un vrai booster', duree: 150, chrono: null, cours: [], vacances: false, ordres: [], maj: 0, exo: null };
const neuf = () => structuredClone(VIDE);
let S = neuf(), GH = { depot: '', cle: '', etat: '' };
try {
  const o = JSON.parse(localStorage[CLE] || '{}');
  S = { ...neuf(), ...o, ...(o.log && { v: +o.v || 1 }) };
  GH = { ...GH, ...JSON.parse(localStorage[CLE + '-gh'] || '{}') };
} catch {}
if (!DUREES.includes(S.duree)) S.duree = VIDE.duree;
function sauver() {
  S.maj = Date.now();
  try { localStorage[CLE] = JSON.stringify(S); } catch {}
  if (GH.cle) GH.du = true, ghGarder(), clearTimeout(sauver.t), sauver.t = setTimeout(ghAuto, 3000);
}

// Les lignes d'au moins une minute : un tout petit exercice attend d'en faire une
const faites = () => S.log.filter(e => e.m);

/* ---------- Calculs : tout se déduit du journal ---------- */
function calcul(log = S.log) {
  const parJour = {}, parType = {}, xp = {};
  // On ne garde que les dates plus anciennes que les précédentes : les autres ne changent rien, ni l'ordre des créatures
  const vu = {}, nees = recues().map(e => [CARTE[e.c].crea, e.t]).filter(([id, t]) => creature(id)?.booster && !(vu[id] <= t) && (vu[id] = t, true));
  let total = 0;
  for (const e of log) {
    if (!e.m) continue;
    for (const [id, t] of nees) if (t < (e.o === 'exos' && e.d || e.id)) xp[id] ??= 0;
    const type = ACTIVITES[e.a].type;
    const pts = ptsLigne(e, parJour[e.j] || 0, S.max);
    parJour[e.j] = (parJour[e.j] || 0) + pts;
    parType[type] = (parType[type] || 0) + pts;
    total += pts;
    for (const c of CREATURES) {
      if (c.id in xp) xp[c.id] += c.type === type ? pts : c.id === e.ami ? Math.ceil(pts / 2) : 0;
      else if (!c.booster && c.type === type && parType[type] >= c.besoin) xp[c.id] = 0;
    }
  }
  for (const [id] of nees) xp[id] ??= 0;
  for (const b of paquets()) for (const id in b.x) if (id in xp) xp[id] += b.x[id];
  // Défis réussis : des points en plus, hors du maximum du jour
  for (const d of S.defis) { total += DEFI; if (d.id in xp) xp[d.id] += DEFI; }
  const voyage = Math.max(0, total + S.avance);
  // pos : étape atteinte, arrêtée par le boss ; part : avancée dans le chapitre
  const n = etapes(), c = Math.floor(S.boss / 2), m = mur(), bloque = voyage / BOOSTER >= m, pos = Math.max(c * n, Math.min(voyage / BOOSTER, m));
  return { parJour, total, xp, voyage, ouverts: 1 + c, pos, bloque, retenus: bloque ? Math.floor(voyage / BOOSTER) - m + 1 : 0, part: Math.min(1, pos / n - c) };
}
// Change la durée d'un chapitre : elle garde sa place entre les boss, et ses points en réserve
function rythme(pas) {
  if (S.boss >= NB_BOSS) { S.pas = pas; return; }
  const C = calcul(), n0 = etapes(), n = pas / BOOSTER, c = Math.floor(S.boss / 2), fait = Math.floor(C.pos) - c * n0, reserve = Math.floor(C.voyage / BOOSTER) - Math.floor(C.pos), m = milieu(n), vers = Math.round(fait * n / n0);
  const e = C.bloque ? S.boss % 2 ? n : m : S.boss % 2 ? Math.max(m, Math.min(n - 1, vers)) : Math.min(m - 1, vers);
  S.pas = pas;
  S.avance = (c * n + e + reserve) * BOOSTER + C.voyage % BOOSTER - C.total;
}
// Partie d'avant les chemins : les chapitres déjà ouverts le restent, leurs boss sont battus
function tracer() {
  const C = calcul(), faits = Math.min(CHAPITRES.length, Math.max(1 + Math.floor(C.voyage / S.pas), S.lus.length) - 1), part = C.voyage % S.pas / S.pas;
  S.pas = S.v < 3 ? VIDE.pas : [1, 2, 3, 4].map(k => k * SEMAINE).find(p => p >= S.pas) || VIDE.pas;
  S.avance = Math.ceil(Math.round((faits + part) * S.pas - C.total) / BOOSTER) * BOOSTER;
  const n = etapes(), e = Math.floor((C.total + S.avance) / BOOSTER);
  S.boss = Math.min(NB_BOSS, 2 * Math.floor(e / n) + (e % n >= milieu(n)));
  S.duels = [...ILES.keys()].filter(i => S.duels.includes(i) || S.boss >= 6 * (i + 1));
}
const PLAFONDS = [120, 240, 360, 450];
// Ancien barème (.75, 1 et 4/3 par minute) : tout passe à ×1,5, et les points déjà gagnés sont figés dans p
function convertir() {
  const vieux = [0, .75, 1, 4 / 3], jours = {};
  for (const e of S.log) {
    const p = Math.max(0, Math.min(Math.round(e.m * vieux[ACTIVITES[e.a].effort]), (e.x || S.max) - (jours[e.j] || 0)));
    jours[e.j] = (jours[e.j] || 0) + p;
    e.p = Math.ceil(p * 1.5); e.x = (e.x || S.max) * 1.5;
  }
  for (const b of S.boosters) for (const id in b.x) b.x[id] *= 1.5;
  S.max *= 1.5; S.pas *= 1.5; S.avance = Math.ceil(S.avance * 1.5);
}
function reprendre() {
  const vus = new Set();
  for (const b of S.boosters) { b.d ??= b.c.filter(k => vus.has(k)).length; b.c.forEach(k => vus.add(k)); }
  S.vues ??= [...eues()];
  if (S.v >= 7) return;
  if (S.v < 6) {
  if (S.v < 5) convertir();
  if (S.cadeau === 'Un paquet de cartes Pokémon') S.cadeau = VIDE.cadeau;
  if (S.v < 2) S.max = 450;
  S.max = PLAFONDS.find(m => m >= S.max) || 450;
  tracer();
  }
  // Pas de mini booster pour les barres déjà finies ; les quarts de la barre en cours comptent
  S.mb = 3 * Math.floor(calcul().total / BOOSTER);
  S.v = 7;
}
const stade = x => EVOLUTIONS.filter(e => x >= e).length;
const creature = id => CREATURES.find(c => c.id === id);
const im = (id, st) => id + st + (S.brille.includes(id) ? 'b' : '');
// Cartes sorties des boosters ou du coffre des doublons
const paquets = (s = S) => [...s.boosters, ...s.minis];
const recues = (s = S) => [...paquets(s).flatMap(b => b.c.map(c => ({ c, t: b.t }))), ...s.troc];
// Toutes les cartes gagnées : boosters, cadeaux, créatures arrivées et leurs évolutions
const eues = (xp = calcul().xp) => new Set([...recues().map(e => e.c), ...S.objets, ...Object.entries(xp).flatMap(([id, x]) => [1, 2, 3].slice(0, stade(x)).map(k => id + k))]);
// Les boosters de la barre ; g : glissé dans une bouteille, en plus
const gagnes = () => S.boosters.filter(b => !b.g).length;
// Ceux qui sont derrière un boss attendent qu'il soit battu
const boostersPrets = C => Math.max(0, 1 + Math.floor(C.total / BOOSTER) - gagnes() - C.retenus);
// Mini boosters de la barre : au quart, à la moitié et aux trois quarts. S.mb : ceux des barres d’avant la règle
const QUART = BOOSTER / 4;
const minisDonnes = () => S.mb + S.minis.filter(m => m.b).length;
const minisPrets = C => { const q = Math.floor(C.total / QUART); return Math.max(0, q - Math.floor(q / 4) - minisDonnes()); };
// Points qui manquent avant le prochain booster, et avant le prochain mini
const resteBooster = total => Math.max(0, gagnes() * BOOSTER - total);
const resteMini = total => { const k = minisDonnes() + 1; return (k + Math.floor((k - 1) / 3)) * QUART - total; };
function avantPaquet(total) {
  const b = resteBooster(total), m = resteMini(total), [n, quoi] = b && b <= m ? [b, 'booster'] : [m, 'mini booster'];
  return `Encore ${n} point${s_(n)} avant le ${quoi}`;
}
const aOuvrir = (nm, nb) => [nm && `${nm} mini booster${s_(nm)}`, nb && `${nb} booster${s_(nb)}`].filter(Boolean).join(' et ');
// Quand un boss retient les boosters, la barre continue pour les minis
const partBooster = C => C.bloque && !boostersPrets(C) && !resteBooster(C.total) ? C.total % BOOSTER / BOOSTER : Math.max(0, 1 - resteBooster(C.total) / BOOSTER);
// La barre coupée en quatre ; gros : largeur des petits paquets posés à chaque quart
const barreBooster = (p, { h = 20, gros = 0, id = '', c = '' } = {}) => `<div class="quarts ${gros ? 'gros' : ''}"><div class="jauge" style="height:${h}px"><i ${id && `id="${id}"`} class="${c}" style="width:${100 * p}%"></i></div>${[1, 2, 3, 4].map(k => `${k < 4 ? `<u style="left:${25 * k}%"></u>` : ''}${gros ? `<span class="${p >= k / 4 ? 'ok' : ''}" style="left:${25 * k}%">${k < 4 ? paquet(gros, 1) : paquet(gros * 1.5)}</span>` : ''}`).join('')}</div>`;
// Super rares encore à trouver, celles du jeu et les préférées
const ultrasRestantes = eu => CARTES.filter(k => k.ultra && !eu.has(k.id) && (!k.pref || PREF[k.id]));
// Nombre de boosters, au plus, avant une super rare. u : le booster en contenait une au moment du tirage
const avantUltra = () => BOOSTERS_ULTRA - S.boosters.slice(1 + S.boosters.findLastIndex(b => b.u || b.c.some(k => k in ULTRAS))).length;
// Les types des activités depuis le dernier booster, au prorata du temps
function typesRecents() {
  const t0 = S.boosters.findLast(b => !b.g)?.t || 0, recent = faites().filter(e => e.id > t0);
  return (recent.length ? recent : faites().slice(-5)).flatMap(e => Array(Math.ceil(e.m / 10)).fill(ACTIVITES[e.a].type));
}
function tirage(eu = eues()) {
  const types = typesRecents(), pref = prefTirage(eu), c = [...pref.c], jeu = CARTES.filter(k => !k.ultra && !k.pref);
  const pioche = f => {
    const libres = jeu.filter(k => !c.includes(k.id)), bonnes = libres.filter(f);
    c.push(hasard((bonnes.length ? bonnes : libres).flatMap(k => Array(eu.has(k.id) ? 2 : 1).fill(k.id))));
  };
  while (c.length < 2) { const t = hasard(types); pioche(k => !k.rare && (!t || k.type === t)); }
  while (c.length < 5) { const r = Math.random() < .35; pioche(k => k.rare === r); }
  const ultras = ultrasRestantes(eu);
  if (ultras.length && (avantUltra() <= 1 || Math.random() < CHANCE_ULTRA)) c.push(hasard(ultras).id); else if (pref.fin) c.push(pref.fin); else pioche(k => k.rare);
  // Au moins 2 nouvelles cartes
  for (let i = 2; i < 5 && c.filter(k => !eu.has(k)).length < 2; i++) {
    const reste = jeu.filter(k => !eu.has(k.id) && !c.includes(k.id));
    if (eu.has(c[i]) && reste.length) c[i] = hasard(reste).id;
  }
  return c;
}
// Mini booster d'un défi : une carte de l'île du défi, ou une préférée. Jamais de super rare
function tirageMini(eu, type) {
  const rare = Math.random() < .25, l = CARTES.filter(k => !k.ultra), pref = l.filter(k => k.pref && PREF[k.id]), base = pref.length && Math.random() < .5 ? pref : l.filter(k => !k.pref && k.type === type), bonnes = base.filter(k => !!k.rare === rare);
  return hasard((bonnes.length ? bonnes : base).flatMap(k => Array(eu.has(k.id) ? 1 : 3).fill(k.id)));
}
const resteObjets = (eu = eues()) => Object.keys(OBJETS).filter(o => !eu.has(o));
const cadeaux = C => Math.min(resteObjets().length, Object.values(C.parJour).filter(p => p > 0).length - S.objets.length);
const cadeauPret = C => cadeaux(C) > 0;
const grade = t => GRADES.filter(g => t >= g[0]).pop()[1];
// Un vrai cadeau tous les 2 chapitres lus
const finis = () => S.lus.length;
const dus = () => Array.from({ length: Math.floor(finis() / 2) }, (_, k) => k).filter(k => !S.remis.includes(k));
const suite = C => S.lus.length < Math.min(C.ouverts, CHAPITRES.length) ? S.lus.length : -1;

/* ---------- Affichage ---------- */
const ecran = document.documentElement, installee = navigator.standalone || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
// Repère caché : hauteur 100vh, et marge de la barre du haut (heure, batterie)
const repere = document.createElement('i');
repere.style.cssText = 'position:fixed;visibility:hidden;height:100vh;box-sizing:border-box;padding-top:env(safe-area-inset-top)';
document.body.append(repere);
// Appli installée : iPadOS oublie parfois la barre du haut dans la hauteur de la page
function hauteurReelle() {
  const s = [screen.width, screen.height].sort((a, b) => a - b);
  if (!installee || Math.abs(innerWidth - s[1]) > 1) return 0;
  const h = parseFloat(getComputedStyle(repere).paddingTop) > 0 ? s[0] : Math.min(repere.offsetHeight, s[0]);
  return h >= innerHeight && h - innerHeight < 80 ? h : 0;
}
function taille() {
  // L'iPad se trompe parfois : on garde la plus petite des hauteurs (sauf quand le clavier est ouvert)
  const v = window.visualViewport, clavier = /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName);
  if (!clavier && (scrollX || scrollY)) scrollTo(0, 0);
  const reelle = hauteurReelle();
  ecran.classList.toggle('grand', !!reelle); ecran.style.setProperty('--h', reelle + 'px');
  const r = document.body.getBoundingClientRect(), w = Math.min(innerWidth, r.width), h = reelle || Math.min(innerHeight, r.height, v && !clavier && v.scale < 1.01 ? v.height : 1e4), k = Math.min(w / 1180, h / 820);
  // La scène fait au moins 1180 x 820 et remplit tout l'écran
  Object.assign(app.style, { width: w / k + 'px', height: h / k + 'px', transform: `scale(${k})` });
  app.style.setProperty('--large', w / k + 'px');
  cadrer(); queues();
}
const mesurer = () => [0, 100, 400, 1000].forEach(t => setTimeout(taille, t));
['resize', 'pageshow', 'focusout'].forEach(e => addEventListener(e, mesurer));
screen.orientation?.addEventListener('change', mesurer);
document.addEventListener('visibilitychange', mesurer);
window.visualViewport?.addEventListener('resize', mesurer);
// Pas de zoom à deux doigts : l'iPad ignore le réglage de la page, il faut bloquer le geste
const pasZoom = e => { if (e.cancelable && (e.type !== 'touchmove' || e.touches.length > 1) && (e.type !== 'wheel' || e.ctrlKey)) e.preventDefault(); };
['gesturestart', 'gesturechange', 'touchmove', 'wheel', 'dblclick'].forEach(t => document.addEventListener(t, pasZoom, { passive: false }));
const plein = ecran.requestFullscreen || ecran.webkitRequestFullscreen;
const pleinPossible = () => plein && !installee && (document.fullscreenEnabled || document.webkitFullscreenEnabled) && !(document.fullscreenElement || document.webkitFullscreenElement);
// Grandes images : un aperçu flou tout de suite, en attendant la vraie
const flou = u => `url(${FLOUS[u.slice(4, -5)] || ''})`;
const montrer = h => {
  tais(); app.innerHTML = h; queues();
  for (const i of app.querySelectorAll('img[src^="img/bg_"],img[src^="img/carte"]')) { i.decoding = 'sync'; i.style.background = `${flou(i.getAttribute('src'))} center/cover`; }
};

// Un double appui ne saute pas ce qui vient d'apparaître
const patiente = e => { e.inert = true; setTimeout(() => e.inert = false, 350); };

// Queue des bulles : de la bulle vers la bouche de celui qui parle (data-de)
const lieuBouche = nom => {
  const n = nom.replace(/^gard(?=\d)/, 'garde'), [, id, st] = n.match(/^([a-z]+)(\d)b?$/) || [], p = POSE[id]?.[st - 1];
  return p ? [p[3] / 240, (p[4] + 32 * p[5]) / 240] : BOUCHES[n];
};
// Les gardiens placés à droite sont retournés vers l'héroïne (même règle dans style.css)
const MIROIR = '.p.d[src*="/g_"], #gardien img[src*="/g_"]';
function bouche(im) {
  const l = lieuBouche(im.src.match(/(\w+)\.\w+$/)[1]), r = im.getBoundingClientRect();
  return l && [r.left + r.width * (im.matches(MIROIR) ? 1 - l[0] : l[0]), r.bottom - r.width * (1 - l[1])];
}
function queues() {
  for (const b of document.querySelectorAll('.bulle[data-de]')) {
    b.querySelector('.queue')?.remove();
    const m = [...(b.closest('.case') || app).querySelectorAll(b.dataset.de)].map(bouche).find(Boolean), r = b.getBoundingClientRect(), k = r.width / b.offsetWidth;
    if (!m) continue;
    const w = b.clientWidth, h = b.clientHeight, x = (m[0] - r.left) / k - 3, y = (m[1] - r.top) / k - 3;
    const bas = y - h > Math.max(-x, x - w) * .6;
    // La queue passe à gauche de la bulle suivante
    const suiv = b.matches('.bg1') && b.nextElementSibling, lim = suiv ? (suiv.getBoundingClientRect().left - r.left) / k - 12 : 1e4;
    const px = bas ? Math.min(lim - 16, borne(x, 34, w - 34)) : x < 0 ? 1 : w - 1, py = bas ? h - 1 : borne(y, h / 2, h - 24);
    const d = Math.hypot(x - px, y - py), l = Math.min(d - 24, 100) / d;
    if (l < .1) continue;
    const tx = Math.min(lim, px + (x - px) * l), ty = py + (y - py) * l, e = 11, [ax, ay, bx, by] = bas ? [px - e, py, px + e, py] : [px, py - e, px, py + e];
    const cx = (px + tx) / 2 + (bas ? 5 : 0), cy = (py + ty) / 2 + (bas ? 0 : 5), t = `M${ax} ${ay}Q${cx - (bas ? 5 : 0)} ${cy - (bas ? 0 : 5)} ${tx} ${ty}Q${cx + (bas ? 5 : 0)} ${cy + (bas ? 0 : 5)} ${bx} ${by}`;
    b.insertAdjacentHTML('beforeend', `<svg class="queue" aria-hidden="true"><path d="${t}Z" fill="#FFF8E6" stroke="#FFF8E6" stroke-width="2"/><path d="${t}" fill="none" stroke="#3B2436" stroke-width="3" stroke-linejoin="round"/></svg>`);
  }
}
mesurer();
document.fonts.ready.then(queues);
const retour = (f = 'carte()') => `<button class="rond" onclick="${f}" aria-label="Retour"><svg width="20" height="20" viewBox="0 0 18 18"><path d="M11 3L5 9l6 6" fill="none" stroke="#3B2436" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
const CADENAS = `<svg width="16" height="18" viewBox="0 0 15 17" aria-label="verrouillé"><path d="M4 8V5a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="#3B2436" stroke-width="2.2"/><rect x="1" y="7.5" width="13" height="9" rx="2.5" fill="#3B2436"/></svg>`;

// Une créature, avec sa tenue si c'est le compagnon
function perso(id, st, w, tenue = id === S.ami ? S.tenue : {}, dort) {
  const p = POSE[id][st - 1], pose = (k, n, x, y, s, t, ox, oy) => tenue[k] ? `<img src="${src(tenue[k])}" alt="" style="position:absolute;left:${(x - ox * s) / 2.4}%;top:${(y - oy * s) / 2.4}%;width:${t * s / 2.4}%">` : '';
  return `<span class="perso" style="width:${w}px;height:${w}px">${pose('d', 2, p[6], p[7], p[8], 300, 150, 150)}<img src="${src(im(id, st))}" width="${w}" height="${w}" alt="" style="position:relative">${pose('v', 1, p[3], p[4], p[5], 220, 110, 110)}${pose('h', 0, p[0], p[1], p[2], 220, 110, 170)}${dort ? masque(id, st) : ''}</span>${dort ? ZZZ : ''}`;
}
// Deux formats de cartes préférées : en hauteur (5:7) ou en largeur (3:2)
const prefR = id => PL.find(p => p.id === id)?.r || 5 / 7;
const large = id => CARTE[id].pref && prefR(id) > 1.1;
const prefForme = id => large(id) ? 1.5 : 5 / 7;
// L'image d'une carte : illustration du dossier cartes/ si elle existe, sinon le dessin du jeu
function dessin(k, w, mys) {
  if (k.pref) return mys ? `<img src="${src('coeur')}" alt="" style="width:50%">` : `<img class="illu ${Math.abs(prefR(k.id) / prefForme(k.id) - 1) < .08 ? 'fixe' : 'entiere'}" src="${src(k.id)}" alt="">`;
  const normale = k.b ? k.id.slice(0, -1) : k.id, il = ILLUS.includes(k.id) ? k.id : ILLUS.includes(normale) ? normale : '';
  return il && !mys ? `<img class="illu ${k.b && il === normale ? 'teinte' : ''}" src="cartes/${il}.webp" alt="">` : k.ultra && !mys ? `<img class="illu" src="${src(k.id)}" alt="">` : `<img class="${mys && !k.ultra ? 'mys' : ''}" src="${src(k.ultra ? 'couronne' : k.id)}" alt="" style="width:${w}">`;
}
// Reflets : or pour les rares, arc-en-ciel pour les brillantes, étoiles en plus pour les super rares
const eclat = k => k.ultra ? 'ultra' : k.b ? 'arc' : k.rare ? 'dore' : '';
const FOIL = '<i class="ref foil"></i><i class="ref etoiles e1"></i><i class="ref etoiles e2"></i>', LUEUR = '<i class="ref lueur"></i><i class="ref point"></i>';
// Pastille de rareté. Une brillante sort parmi les rares (tirage) : R
const rarete = k => k.ultra ? ['SR', 'super rare'] : k.rare ? ['R', 'rare'] : ['C', 'commune'];
const pastilleRare = k => `<span class="rar ${rarete(k)[0]}">${rarete(k)[0]}</span>`;
// Une carte de l'album en petit
const vignette = (k, eue, sel, clic, fois = 0) => `<button class="mini ${eue ? eclat(k) && (eclat(k) === 'dore' ? 'm-or' : 'm-arc') : 'dos'} ${k.page in TYPES && !k.crea ? 'ile' : ''} ${large(k.id) ? 'large' : ''} ${k.ultra ? 'u' : ''}" aria-pressed="${sel}" aria-label="${eue ? k.nom + (k.b ? ' brillante' : '') + `, ${rarete(k)[1]}` + (fois > 1 ? `, ${fois} fois` : '') : 'Carte mystère'}" ${k.pref ? `style="aspect-ratio:${prefForme(k.id)}"` : !eue ? '' : `style="background-image:url(${src('c_' + k.fond)})"`} onclick="${clic}">${eue ? `${dessin(k, '')}<b>${k.nom}</b>${fois > 1 ? `<span class="fois f">×${fois}</span>` : ''}${pastilleRare(k)}` : ''}</button>`;
// Cartes gagnées mais pas encore regardées dans l'album
const nouvelles = (eu = eues()) => [...eu].filter(k => CARTE[k] && !S.vues?.includes(k));
// Une carte de collection (l = largeur) ; mys = pas encore découverte
function carteDe(id, l, mys = '') {
  const ec = mys ? '' : eclat(CARTE[id]), foil = ec && FOIL, lueur = ec && LUEUR;
  const k = CARTE[id], nom = mys ? '???' : k.nom, et = k.st || (k.rare ? 3 : 1);
  if (k.pref && !mys) {
    const r = prefForme(id), L = !large(id) ? l : l > 320 ? Math.min(l * 2.1, 760) : l > 200 ? 336 : l * 2.1;
    return `<div class="ct pref t-heros ${ec && `br ${ec}`}" style="--l:${L}px;height:${19.1 / r + .9}em"><div class="ct-a">${dessin(k)}${foil}</div>${pastilleRare(k)}${lueur}</div>`;
  }
  return `<div class="ct t-${k.type || k.page} ${ec && `br ${ec}`}" style="--l:${l}px"><div class="ct-h"><b class="f" style="${nom.length > 16 ? 'font-size:1.2em' : nom.length > 11 ? 'font-size:1.45em' : ''}">${nom}</b>${img(ONGLETS[k.page][1], Math.round(l * .115))}</div>
  <div class="ct-a" style="background-image:url(${src('c_' + k.fond)})">${dessin(k, '92%', mys)}${foil}</div>
  <div class="ct-e"><span>${[1, 2, 3].map(n => `<i class="${n > et || mys ? 'non' : ''}">★</i>`).join('')}${k.b ? ' Brillante' : k.ultra ? ' Super rare' : ''}</span>n° ${CARTES.indexOf(k) + 1} / ${CARTES.length}</div>
  <div class="ct-t"><b>${mys ? 'Carte mystère' : k.coup}</b>${mys || k.txt}</div>${mys ? '' : pastilleRare(k)}${lueur}</div>`;
}
// Reflets de la carte en grand : dessinés une seule fois, puis seulement déplacés, pour que ça reste fluide
function nappes(face, W, H) {
  const ec = ['ultra', 'arc', 'dore'].find(c => face.classList.contains(c)), pref = face.classList.contains('pref'), sx = .927, sy = .375;
  // Une toile qui couvre la zone x0..x1, y0..y1 (en pixels de la carte)
  const toile = (x0, y0, x1, y1, dessin) => {
    const c = document.createElement('canvas'), g = c.getContext('2d'), e = .25;
    c.width = Math.ceil((x1 - x0) * e); c.height = Math.ceil((y1 - y0) * e);
    c.style.cssText = `left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px`;
    g.setTransform(e, 0, 0, e, -x0 * e, -y0 * e);
    dessin(g, () => g.fillRect(x0, y0, x1 - x0, y1 - y0));
    return c;
  };
  // Dégradé penché de a à b (0 à 1 = toute la boîte l × h, centrée en cx, cy)
  const biais = (g, cx, cy, l, h, a, b, stops) => {
    const L = l * sx + h * sy, p = t => [cx + sx * L * (t - .5), cy + sy * L * (t - .5)], d = g.createLinearGradient(...p(a), ...p(b));
    stops.forEach(([t, c]) => d.addColorStop((t - a) / (b - a), c)); g.fillStyle = d;
  };
  const rond = stops => toile(-1.25 * W, -1.25 * H, 1.25 * W, 1.25 * H, (g, plein) => { const d = g.createRadialGradient(0, 0, 0, 0, 0, .75 * Math.hypot(W, H)); stops.forEach(s => d.addColorStop(...s)); g.fillStyle = d; plein(); });
  const barre = () => toile(0, 0, 3.2 * W, H, (g, plein) => { biais(g, 1.6 * W, H / 2, 3.2 * W, H, 0, 1, pref ? [[.3, '#FFD36A00'], [.43, '#FFD36A'], [.5, '#FFFFFF'], [.57, '#FFD36A'], [.7, '#FFD36A00']] : [[.32, '#8A5A1C00'], [.41, '#8A5A1C'], [.47, '#F3CF7A'], [.5, '#FFF3C8'], [.53, '#F3CF7A'], [.59, '#8A5A1C'], [.68, '#8A5A1C00']]); plein(); });
  const arc = () => toile(-.4 * W, -.4 * H, 3.4 * W, 3.4 * H, (g, plein) => {
    const tons = ['#B8325A', '#B88A2A', '#4E9A3A', '#2C93A8', '#4A4FB8', '#A03CA0'];
    biais(g, 1.5 * W, 1.5 * H, 3 * W, 3 * H, -.72, 1.8, Array.from({ length: 43 }, (_, i) => [-.72 + i * .06, tons[i % 6]])); plein();
    g.globalCompositeOperation = 'destination-in';
    biais(g, 1.5 * W, 1.34 * H, 3 * W, H, 0, 1, ec === 'ultra' ? [[0, '#0006'], [.5, '#000'], [1, '#0006']] : [[.2, '#0002'], [.45, '#000'], [.55, '#000'], [.8, '#0002']]); plein();
  });
  const suit = (x, y) => [x * W / 100, y * H / 100], raie = ec === 'dore';
  const quoi = {
    foil: [raie ? barre : arc, raie ? x => [-2.2 * W * x / 100, 0] : (x, y) => [-2 * W * x / 100, -2 * H * y / 100], pref ? 0 : ec === 'dore' ? .7 : 1],
    e1: [() => rond([[0, '#FFFFFF'], [.22, '#FFE9A8'], [.42, '#FF9BC480'], [.62, '#FF9BC400']]), suit, 1],
    e2: [() => rond([[0, '#FFFFFF'], [.25, '#9FE8F2'], [.45, '#C9A8FF80'], [.65, '#C9A8FF00']]), (x, y) => suit(100 - x, y), 1],
    lueur: [() => rond([[0, '#FFFFFFF0'], [.28, '#FFFFFF50'], [.5, '#FFFFFF00'], [.5, '#00000000'], [1, '#0000008C']]), suit, pref ? .6 : 1],
    point: [() => rond([[0, '#FFFFFF66'], [.18, '#FFFFFF14'], [.34, '#FFFFFF00']]), suit, 1]
  };
  return [...face.querySelectorAll('.ref')].flatMap(r => {
    const [fais, va, force] = quoi[Object.keys(quoi).find(q => r.classList.contains(q))];
    if (getComputedStyle(r).display === 'none') return [];
    const c = fais(); r.prepend(c);
    return [(x, y, f) => { const [a, b] = va(x, y); c.style.transform = `translate3d(${a.toFixed(1)}px,${b.toFixed(1)}px,0)`; r.style.opacity = force ? (f * force).toFixed(2) : 1; }];
  });
}
// La carte en grand : elle tourne avec le doigt, et la lumière suit
function zoom(id) {
  const v = document.createElement('div'), L = large(id);
  v.className = 'voile grand3';
  v.innerHTML = `<div class="c3" style="--ra:${L ? 45 : 28}px" role="img" aria-label="${CARTE[id].nom}, ${rarete(CARTE[id])[1]}">${[-2, -1, 0, 1, 2].map(z => `<div class="tr" style="transform:translateZ(${z}px)"></div>`).join('')}<div class="avant">${carteDe(id, 470).replace('class="ct ', 'class="ct plate ')}</div><div class="dos3 br dore"><div class="${L ? 'couche' : ''}"></div><i class="ref foil"></i>${LUEUR}</div></div>
  <button class="rond abs" style="right:28px;top:28px" aria-label="Fermer la carte"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#3B2436" stroke-width="3.6" stroke-linecap="round"><path d="M4 4l14 14M18 4L4 18"/></svg></button>
  <button class="btn sec abs" style="right:28px;bottom:28px;height:60px">Retourner</button><p class="abs f" style="left:28px;bottom:32px;width:190px;font-size:20px;color:#FFF6DE">Fais-la tourner avec ton doigt\u00a0!</p>`;
  const c = v.firstChild, [ferme, tourne] = v.querySelectorAll('button');
  let rx = 0, ry = calme ? 0 : -60, vx = 0, vy = 0, but = 0, prise = null, tap = 0, av = performance.now(), repos = av + 900;
  const demi = () => { but = Math.round(ry / 180) * 180 + 180; vy = 0; repos = performance.now() + 1500; bip([523, 659]); if (calme) ry = but; };
  ferme.onclick = () => v.remove();
  tourne.onclick = demi;
  v.onpointerdown = e => {
    if (e.target.closest('button')) return;
    if (prise) return; // un seul doigt à la fois
    prise = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, carte: e.target.closest('.c3') };
    vx = vy = 0; v.setPointerCapture(e.pointerId);
  };
  v.onpointermove = e => {
    if (prise?.id !== e.pointerId) return;
    const dx = e.clientX - prise.x, dy = e.clientY - prise.y;
    prise.x = e.clientX; prise.y = e.clientY;
    vy = .6 * vy + .22 * dx; vx = .6 * vx - .16 * dy;
    ry += dx * .55; rx = Math.max(-55, Math.min(55, rx - dy * .4));
  };
  v.onpointerup = v.onpointercancel = e => {
    if (prise?.id !== e.pointerId) return;
    const t = performance.now(), bouge = Math.hypot(e.clientX - prise.x0, e.clientY - prise.y0) > 8, dessus = prise.carte;
    prise = null; repos = t + 1200;
    // Elle se pose sur la face la plus proche de là où l'élan la porte
    but = Math.round((ry + vy * 14) / 180) * 180;
    if (bouge || e.type === 'pointercancel') return;
    if (!dessus) return v.remove();
    if (t - tap < 350) { tap = 0; demi(); } else tap = t;
  };
  const pas = t => {
    if (!v.isConnected) return $('.grand3') || app.classList.remove('seule');
    const k = Math.max(0, Math.min(3, (t - av) / 16.7)); av = t;
    if (!prise) {
      const libre = t > repos && !calme, cy = but + (libre ? 13 * Math.sin((t - repos) / 1100) : 0), cx = libre ? 7 * Math.sin((t - repos) / 1500) : 0;
      vy = (vy + (cy - ry) * .012 * k) * .9 ** k; ry += vy * k;
      vx = (vx + (cx - rx) * .02 * k) * .84 ** k; rx += vx * k;
    }
    const a = ((ry + 90) % 180 + 180) % 180 - 90, borne = n => Math.max(-20, Math.min(120, n));
    c.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    const x = borne(50 - a * 1.7), y = borne(42 + rx * 1.8), f = Math.min(1, .68 + (Math.abs(a) + Math.abs(rx)) / 40);
    for (const bouge of N) bouge(x, y, f);
    requestAnimationFrame(pas);
  };
  app.append(v); app.classList.add('seule');
  const N = [...c.querySelectorAll('.br')].flatMap(e => nappes(e, c.offsetWidth, c.offsetHeight));
  pas(av);
  ferme.focus({ preventScroll: true }); bip([659, 988]);
}
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COULEURS = ['#C9503F', '#FFD778', '#58A4A0', '#9A83BE', '#9CC46A', '#FFF6DE'];
const trait = 'stroke="#3B2436" stroke-width="2.5" stroke-linejoin="round"';
const SYMB = {
  coeur: `<svg width="34" height="32" viewBox="0 0 34 32"><path d="M17 29C-6 13 5-4 17 8 29-4 40 13 17 29Z" fill="#FF6FA5" ${trait}/></svg>`,
  note: `<svg width="30" height="36" viewBox="0 0 30 36"><path d="M12 26V4q12 2 12 12" fill="none" stroke="#3B2436" stroke-width="5" stroke-linecap="round"/><ellipse cx="8" cy="27" rx="6.500" ry="5" fill="#FFC93C" ${trait}/></svg>`,
  etoile: `<svg width="34" height="34" viewBox="0 0 34 34"><path d="M17 2l4.500 10 11 1-8.500 7 3 11-10-6-10 6 3-11-8.500-7 11-1Z" fill="#FFE27A" ${trait}/></svg>`
};
function lance(x, y, n, quoi) {
  if (calme) return;
  x += (app.offsetWidth - 1180) / 2; y += (app.offsetHeight - 820) / 2;
  const b = document.createElement('div');
  b.className = 'nuee';
  b.innerHTML = Array.from({ length: n }, () => {
    const a = Math.random() * 6.28, d = 120 + Math.random() * (quoi ? 130 : 420);
    const st = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - (quoi ? 90 : 160)}px;--r:${Math.random() * 900 - 450}deg;animation-delay:${Math.random() * (quoi ? .8 : .15)}s`;
    return quoi ? `<i class="symb" style="${st}">${SYMB[quoi]}</i>` : `<i style="${st};background:${hasard(COULEURS)}"></i>`;
  }).join('');
  app.append(b);
  setTimeout(() => b.remove(), 3200);
}

let son;
function bip(notes) {
  try { audio(); if (!S.muet) notes.forEach((f, i) => ton(f, son.currentTime + i * .11, .25, .18)); } catch {}
}

/* ---------- Premier lancement ---------- */
function accueil() {
  montrer(`<img class="abs" src="${src('bg_plage')}" alt="" style="width:100%;height:100%;object-fit:cover"><div class="scene">
  <img class="abs" src="${src('garde' + S.av)}" alt="" style="left:-30px;top:262px;width:560px">
  <h1 class="abs titre" style="left:48px;top:34px;width:560px">Les Gardiens des 8 îles</h1>
  <form class="abs carte col" style="right:36px;top:130px;width:500px;height:560px;padding:38px 40px 40px;justify-content:space-between" onsubmit="event.preventDefault();nommer()">
    <div class="col" style="gap:18px"><h2 style="font-size:28px">Choisis ta gardienne</h2>
    <div class="row" style="gap:12px">${[1, 2, 3, 4].map(i => `<button type="button" class="tuile" style="flex:1;height:104px;overflow:hidden;display:grid;place-items:end center" aria-label="Gardienne ${i}" aria-pressed="${S.av === i}" onclick="S.av=${i};nomEnCours();accueil()">${img('av' + i, 88)}</button>`).join('')}</div></div>
    <div class="col" style="gap:12px"><label for="nom" class="f" style="font-size:24px">Ton nom de gardienne</label>
    <input id="nom" class="champ" style="height:64px;font:400 26px 'Chelsea Market',cursive;border-width:3px" maxlength="12" autocomplete="off" value="${esc(S.nom)}"></div>
    <button class="btn">En route !</button>
  </form></div>`);
}
const nomEnCours = () => S.nom = $('#nom').value.trim();
function nommer() {
  nomEnCours();
  if (!S.nom) { const l = $('label[for=nom]'); l.textContent = 'Écris d’abord ton nom ici'; l.style.color = '#A8432F'; return $('#nom').focus(); }
  sauver();
  navigator.storage?.persist?.();
  chapitre(0);
}
// Tant qu'elle n'a rien déclaré, on ne montre que l'essentiel
const debute = () => !faites().length;
function regle() {
  const etape = (n, dessin, t) => `<div class="carte col regle"><span class="rang f la">${n}</span><div>${dessin}</div><b>${t}</b></div>`;
  montrer(`<img class="abs" src="${src('bg_mer')}" alt="" style="width:100%;height:100%;object-fit:cover"><div class="abs" style="inset:0;background:#2B214066"></div><div class="col" style="position:relative;height:100%;padding:52px 56px 48px;align-items:center;justify-content:space-between;text-align:center"><h1 class="titre" style="font-size:46px">Le bateau avance quand tu bouges</h1>
  <div class="row" style="gap:26px;align-self:stretch">${etape(1, img('garde' + S.av, 230), 'Tu bouges, dans la vraie vie')}${etape(2, '<span class="btn" style="display:grid;place-items:center;font-size:32px;height:92px;padding:0 26px">J’ai bougé !</span>', 'Tu le dis à Pincette')}${etape(3, paquet(150), 'Tu avances : des cartes à chaque quart de barre')}</div>
  <button class="btn" onclick="${gagnes() ? 'chemin()' : 'surprises([{boo:1}],0)'}">Compris !</button></div>`);
}
const depart = () => !S.lus.length ? chapitre(0) : !gagnes() ? regle() : chemin();

/* ---------- Carte ---------- */
const LIVRE = `<svg width="84" height="67" viewBox="0 0 100 80" stroke="#3B2436" stroke-width="4" stroke-linejoin="round"><path d="M50 20Q30 4 6 12v54q24-8 44 6 20-14 44-6V12Q70 4 50 20Z" fill="#A8432F"/><path d="M50 18Q32 6 12 12v46q20-5 38 7 18-12 38-7V12Q68 6 50 18Z" fill="#FFF3D6"/><path d="M50 18v47M20 24q12-3 22 3M20 36q12-3 22 3M58 27q10-6 22-3M58 39q10-6 22-3" fill="none" stroke-width="3"/></svg>`;
const EVENTAIL = `<span class="eventail">${['c_feu', 'c_eau', 'c_dos'].map(n => `<img src="${src(n)}" alt="">`).join('')}</span>`;
// La mer et ses îles remplissent l'écran, un peu réduites pour tout voir
function cadrer() {
  const m = $('#monde'), l = $('#lieu');
  if (l) l.style.transform = `scale(${Math.max(1, app.offsetWidth / 1200, app.offsetHeight / 915)})`;
  if (!m) return;
  const W = app.offsetWidth, H = app.offsetHeight, k = Math.max(.9, H / 940, W / 1690);
  m.style.transform = `translate(${W / 2 - 590 * k}px,${64 * k - .8 * (949 * k - H)}px) scale(${k})`;
}
// Une phrase dite au toucher s'efface après lecture, ou dès qu'on touche la bulle
function murmure(t) {
  const b = $('.bulle[role=status]');
  b.style.visibility = ''; dire(t, b);
  clearTimeout(murmure.t); murmure.t = setTimeout(masquer, 3000 + 65 * t.length, b);
}
const masquer = b => { b.style.visibility = 'hidden'; };
function carte(bulle) {
  const C = calcul(), n = suite(C), fini = S.boss >= NB_BOSS, b = C.bloque && boss(), chapitres = Math.min(CHAPITRES.length - 1, C.ouverts - 1);
  // Des activités notées sans passer par la fête (parent, sauvegarde) : le compagnon arrive quand même
  if (!debute()) S.ami ||= Object.keys(C.xp)[0] || '';
  PAS_VU ??= C.pos;
  const ici = Math.floor(chapitres / 3), quai = ILES[ici].b;
  const pret = n >= 0 ? `Le chapitre ${n + 1} est prêt à lire !` : b ? barre(b) : '';
  const aller = n >= 0 ? `chapitre(${n})` : 'chemin()', nv = nouvelles(eues(C.xp)).length;
  const reste = Math.ceil(C.ouverts * S.pas - C.voyage), pas = Math.ceil(reste / BOOSTER), chap = 2 - finis() % 2;
  const txt = pret || (fini ? 'Les 8 îles sont libres !' : `Encore ${pas > 1 ? `${pas} étapes` : `${reste} point${s_(reste)}`} avant le chapitre ${C.ouverts + 1}`);
  const tresor = dus().length ? 'gagné ! À réclamer' : finis() === CHAPITRES.length ? 'tous gagnés, bravo !' : `dans ${chap} chapitre${s_(chap)}`;
  const iles = ILES.map((o, i) => {
    const pos = `left:${o.x}px;top:${o.y}px`, lu = fini ? 3 : chapitres - i * 3;
    if (i === ici) return `<button class="abs nom ici" style="${pos}" onclick="${aller}" aria-label="${o.nom}, ${lu} chapitre${s_(lu)} lu${s_(lu)} sur 3">${img('t_' + o.type, 44)}<span><span class="f" style="font-size:21px;display:block">${o.nom}</span><span class="pas">${[0, 1, 2].map(k => `<i class="${k < lu ? 'lu' : ''}"></i>`).join('')}</span></span></button>`;
    if (i < ici) return `<div class="abs nom ok" style="${pos}">${img('t_' + o.type, 30)}${o.nom}</div>`;
    return `<button class="abs jeton" style="${pos}" onclick="murmure('${o.nom} ? Elle s’ouvre au chapitre ${i * 3 + 1}. Je n’ai rien dit.')" aria-label="${o.nom}, pas encore ouverte">${img('t_' + o.type, 38)}<span>${CADENAS}</span></button>`;
  }).join('');
  const ami = S.ami in C.xp ? S.ami : '', g = GRADES.findLastIndex(x => C.ouverts >= x[0]), [g0, g1] = [GRADES[g][0], GRADES[g + 1]?.[0]];
  const nb = boostersPrets(C), nm = minisPrets(C), prets = nb + nm, debut = debute();
  const phrase = b && !resteBooster(C.total) ? `${avantPaquet(C.total)}. Les vrais attendent derrière ${b.nom}.` : resteBooster(C.total) && resteBooster(C.total) <= resteMini(C.total) ? `Encore ${resteBooster(C.total)} point${s_(resteBooster(C.total))} et je te donne un booster. Je n’ai pas regardé dedans. Presque pas.` : `Encore ${resteMini(C.total)} point${s_(resteMini(C.total))} et je te donne un mini booster. Une seule carte, ne rêve pas.`;
  const outil = (dessin, nom, clic, label, plus = '') => `<button class="outil" onclick="${clic}" aria-label="${label}">${dessin}<span class="f">${nom}</span>${plus}</button>`;
  montrer(`<div id="monde" class="abs"><img class="abs" src="${src(CIEL[moment()])}" alt="Carte des 8 îles" style="left:-267px;top:-64px;width:1713px;height:949px"><canvas id="vie" class="abs" aria-hidden="true"></canvas>${decorsIles(C.xp)}${meteo() === 'neige' ? BONHOMME : ''}${iles}${habitants(C.xp)}${visite(C.xp)}${bouteille()}<div class="abs flotte" style="pointer-events:none;left:${quai[0] - 52}px;top:${quai[1] - 60}px"><div class="roulis">${img('bateau', 110)}</div></div>
  ${cadeauPret(C) ? `<button class="abs roulis" style="left:1072px;top:304px" onclick="surprises([{cad:1}])" aria-label="Ouvrir le cadeau">${img('cadeau', 90)}</button>` : ''}</div>
  <button class="abs row" style="left:22px;top:18px;gap:12px;text-align:left" onclick="carnet()" aria-label="Mes progrès"><span class="anneau" style="--p:${g1 ? 100 * (C.ouverts - g0 + C.part) / (g1 - g0) : 100}%">${img('av' + S.av, 74)}</span><span class="ombre"><span class="f" id="monnom" style="font-size:${S.nom.length > 9 ? 21 : 28}px">${esc(S.nom)}</span><b>${grade(C.ouverts)}</b><span class="mp f">Mes progrès</span></span></button>
  <button class="abs carte row ${pret ? 'or appel' : ''}" id="but" onclick="${aller}"><span class="col"><b style="font-size:18px">${txt}</b><span class="jauge"><i style="width:${pret || fini ? 100 : 100 * C.part}%"></i></span><span class="petit">${esc(S.cadeau)} : <b>${tresor}</b></span></span>${img('coffre', 76)}</button>
  ${debut && !prets ? '' : `<button class="abs ${prets ? 'secoue' : ''}" style="right:96px;top:18px" onclick="${prets ? 'ouvrirPaquets()' : `murmure('${phrase}')`}" aria-label="Booster${prets ? `, ${prets} à ouvrir` : ''}">${nm && !nb ? paquet(52, 1) : paquet(58)}${prets ? `<span class="pastille f">${prets}</span>` : `<span style="display:block;width:66px;margin:5px 0 0 -4px">${barreBooster(partBooster(C), { h: 14 })}</span>`}</button>`}
  <button class="abs rond" style="right:22px;top:18px" onclick="$('#menu').hidden=!$('#menu').hidden" aria-label="Menu"><svg width="24" height="24" viewBox="0 0 26 26" fill="none" stroke="#3B2436" stroke-width="3.4" stroke-linecap="round"><path d="M4 6h18M4 13h18M4 20h18"/></svg></button>
  <div class="abs carte col" id="menu" hidden>${boutonSon()}${pleinPossible() ? `<button class="ligne" onclick="plein.call(ecran).then?.(() => carte())" aria-label="Plein écran"><svg width="24" height="22" viewBox="0 0 22 22"><path d="M2 8V2h6M14 2h6v6M20 14v6h-6M8 20H2v-6" fill="none" stroke="#3B2436" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>Plein écran</button>` : ''}<button class="ligne" onclick="codeParent()" aria-label="Espace parent"><span style="width:24px;display:grid;place-items:center">${CADENAS}</span>Espace parent</button></div>
  <button class="abs" style="left:14px;bottom:122px" onclick="murmure(hasard(PINCETTE))" aria-label="Pincette">${img('pincette', 126)}</button>
  <div class="abs bulle" data-de="img[src*=pincette]" style="left:138px;bottom:150px;width:176px;padding:9px 12px;font-size:16px" role="status" onclick="masquer(this)">${bulle || (S.chrono ? 'Chrono en pause. Il fait semblant de ne pas te regarder jouer.' : debut ? S.lus.length ? 'Voilà les 8 îles. On commence par celle du château : touche-la !' : 'Je t’attends. On n’a pas toute la vie.' : ami && !S.defis.some(d => d.id) && faites().length < 4 ? `${hote().nom} t’attend en bas à droite. L’éclair, c’est son défi de ${txtDuree()}.` : motNeuf() ? 'Il y a une bouteille qui flotte, là-bas. Ce n’est pas la mienne.' : hasard(!debut && Math.random() < .4 && METEO_PINCETTE[meteo()] || PINCETTE))}</div>
  <div class="abs carte ${debut ? 'debut' : ''}" id="barre">
    ${outil(EVENTAIL, `Album <small>${eues(C.xp).size}/${CARTES.length}</small>`, 'album()', 'Album', nv ? `<span class="pastille f">${nv}</span>` : '')}
    ${outil(LIVRE, 'Histoire', 'histoire()', 'Histoire', pret ? '<span class="pastille f">!</span>' : '')}
    ${S.chrono ? `<button class="abs row badge appel" onclick="route()">${CHRONO(34)}Chrono en pause</button>` : ''}<button class="btn" onclick="${bouton()[0]}">${bouton()[1]}</button>
    ${debut ? '' : outil(img('t_foudre', 72), 'Activité', 'defi()', 'Activité')}
    ${debut ? '' : ami ? outil(`<span class="bob" style="position:relative;margin-bottom:-8px">${perso(ami, stade(C.xp[ami]), 112, S.tenue, auLit())}</span>`, hote().nom, 'cabine()', 'Voir ton compagnon') : outil(img('coeur', 60), 'Compagnon', `murmure('Ton compagnon arrivera après ta première activité. Il fait sa valise.')`, 'Compagnon')}
  </div>`);
  cadrer();
  vieCarte();
  ambiance(ILES[ici].type);
  lireOrdres();
}

// Depuis la carte : les minis de la barre d’abord, puis le booster
function ouvrirPaquets() {
  const C = calcul();
  surprises([...Array.from({ length: minisPrets(C) }, () => ({ quart: 1 })), ...boostersPrets(C) ? [{ boo: 1 }] : []]);
}

/* ---------- Une activité notée (les écrans sont dans chrono.js) ---------- */
const eclairs = n => `<span class="ecl" role="img" aria-label="Effort ${n} sur 3">${[1, 2, 3].map(k => `<svg width="19" height="22" viewBox="0 0 18 22"><path d="M11.500 1L2 12.500h5L5 21 16 8.500h-5.500Z" fill="${k > n ? '#fff' : '#FFC93C'}" stroke="#3B2436" stroke-width="1.3" stroke-linejoin="round" opacity="${k > n ? .3 : 1}"/></svg>`).join('')}</span>`;
// Créatures arrivées ou qui évoluent entre deux calculs
function arrivees(av, ap) {
  const ev = [];
  if (debute()) return ev; // le premier compagnon arrive avec la première activité
  for (const id in ap.xp) {
    if (!(id in av.xp)) { ev.push({ id, st: 1, neuf: 1 }); S.ami ||= id; }
    else if (stade(ap.xp[id]) > stade(av.xp[id])) ev.push({ id, st: stade(ap.xp[id]) });
  }
  const [id] = Object.keys(ap.xp);
  if (!S.ami && id) { S.ami = id; ev.push({ id, st: stade(ap.xp[id]), neuf: 1 }); }
  return ev;
}
// Tout ce qui se débloque entre deux calculs
function suites(av, ap, premier = debute()) {
  const ev = arrivees(av, ap);
  // Le tout premier jour, seulement le compagnon : le cadeau et le mini booster attendent sur la carte
  if (!premier) for (let i = minisPrets(ap) - minisPrets(av); i > 0; i--) ev.push({ quart: 1 });
  if (!premier) for (let i = cadeaux(ap); i > 0; i--) ev.push({ cad: 1 });
  if (grade(ap.ouverts) !== grade(av.ouverts)) ev.push({ grade: grade(ap.ouverts) });
  if (ap.ouverts > av.ouverts && ap.ouverts <= CHAPITRES.length) ev.push({ chap: ap.ouverts });
  return ev;
}
function valider() {
  // Une ligne corrigée garde son numéro : l'heure où elle a été notée
  const id = D.c || Date.now();
  retire();
  const av = calcul(), e = ligne(id), bravo = exploits(faites(), e);
  S.oups = { id: e.id, j: jour(), ami: S.ami };
  S.log.push(e);
  S.chrono = null;
  PAS_VU = av.pos;
  const ap = calcul(), pts = ap.total - av.total, premier = faites().length === 1, ev = [...premier ? [] : blasonsGagnes(S.log.slice(0, -1), S.log), ...suites(av, ap, premier), ...premier ? [] : trouve()];
  sauver();
  const f = { av, ap, pts, ev, bravo, a: e.a };
  if (!pts) return surprises(ev, 0);
  ambiance('');
  if (calme) energie(f); else fete(f);
}

/* ---------- Surprises ---------- */
let EV, PTS;
const rayons = (a, b, haut, milieu, bas) => {
  montrer(`<div class="rayons col" style="--a:${a};--b:${b};height:100%;align-items:center;justify-content:space-between;padding:52px 60px 48px;color:#FFF6DE;text-align:center;--o:50% 52%"><div class="col" style="gap:10px">${haut}</div>${milieu}<div class="row" style="gap:18px;color:var(--k);height:86px">${bas}</div></div>`);
  patiente(app.firstElementChild);
};
const titre = (t, s) => `<h1 style="font-size:52px">${t}</h1><p style="font-size:22px">${s}</p>`;
const lot = e => e.boo || e.quart || e.cad;
const tard = () => { EV = EV.filter(e => !lot(e)); surprise(); };
const encore = () => `${EV.filter(lot).length > 1 ? '<button class="btn sec" onclick="tard()">Garder le reste pour plus tard</button>' : ''}<button class="btn" onclick="surprise()">${EV.length ? 'Et ce n’est pas tout !' : 'Continuer'}</button>`;
/* ---------- Boosters ---------- */
const paquet = (l, n = 6) => `<span class="pack" style="--l:${l}px"><span class="pack-h"></span><span class="pack-c"><b>Les 8 îles</b><i>${n} carte${s_(n)}</i></span></span>`;
let B, DE_BARRE, DON; // DE_BARRE : le paquet à l’écran est un mini de la barre ; DON : il vient de ce mot
function booster(mini, quart, don) {
  if (!mini) B = null;
  DE_BARRE = quart; DON = don;
  rayons('#2F4468', '#3D587E', quart ? titre(['Un quart de barre !', 'La moitié de la barre !', 'Les trois quarts !'][minisDonnes() % 3], 'Un mini booster : une carte dedans. Déchire le haut avec ton doigt.') : mini ? titre('Un mini booster !', 'Une carte t’attend dedans. Déchire le haut avec ton doigt.') : don ? titre('Un booster dans la bouteille !', 'Un cadeau, en plus des autres. Déchire le haut avec ton doigt.') : gagnes() ? titre('Un booster !', 'Déchire le haut du paquet avec ton doigt.') : titre('Cadeau de bienvenue !', 'Ton premier booster, offert par Pincette. Déchire le haut avec ton doigt.'),
    `<button id="paquet" class="secoue" aria-label="Ouvrir le booster" onclick="dechirer()">${mini || quart ? paquet(250, 1) : paquet(325)}</button>`, '');
  const p = $('#paquet');
  let x0 = null;
  p.onpointerdown = e => { x0 = e.clientX; p.className = ''; p.setPointerCapture(e.pointerId); };
  p.onpointermove = e => {
    if (x0 === null || B?.ouvert) return;
    const d = Math.abs(e.clientX - x0) / p.getBoundingClientRect().width;
    p.style.setProperty('--d', Math.min(1, d * 1.5));
    if (d > .6) dechirer();
  };
}
// Tire les cartes et les garde tout de suite dans l'album ; mini : île du défi réussi, ou type d'un mini de la barre
function tirer(mini, barre, don) {
  const av = calcul(), eu = eues(av.xp), c = mini ? [tirageMini(eu, mini)] : tirage(eu), x = {};
  B = { c, n: 0, qui: c.map(id => {
    if (!eu.has(id)) return null;
    const k = CARTE[id].crea, q = k in av.xp && stade(av.xp[k]) < 3 ? k : S.ami in av.xp ? S.ami : '';
    if (q) x[q] = (x[q] || 0) + 10;
    return q && creature(q).noms[stade(av.xp[q]) - 1];
  }) };
  (mini ? S.minis : S.boosters).push({ t: Date.now(), c, x, d: c.filter(k => eu.has(k)).length, ...(barre && { b: 1 }), ...(don && { g: don }), ...(c.some(k => CARTE[k].ultra) && { u: 1 }) });
  sauver();
  return arrivees(av, calcul());
}
function dechirer() {
  if (B?.ouvert) return;
  if (!B) EV.unshift(...DE_BARRE ? tirer(hasard(typesRecents()) || hasard(Object.keys(TYPES)), 1) : tirer(0, 0, DON));
  B.ouvert = 1;
  sauver();
  B.c.forEach(id => { new Image().src = src(id); });
  $('#paquet').className = 'ouvert';
  bip([180, 240, 320, 523, 784]); lance(590, 300, 40);
  setTimeout(retourne, calme ? 0 : 800);
}
function retourne() {
  const n = B.n, u = CARTE[B.c[n]].ultra, nb = B.c.length;
  B.vue = 0;
  if (u) bip([110, 104, 110, 104, 110, 104]);
  rayons(...(u ? ['#35204F', '#5B3A80'] : n === 5 || nb === 1 ? ['#9A6430', '#B27C3E'] : ['#2F4468', '#3D587E']), u ? titre('Attends… elle tremble ?!', 'Même Pincette a reculé de dix pattes.') : nb === 1 ? titre('Ta carte', 'Touche-la pour la retourner.') : titre(`Carte ${n + 1} sur 6`, n === 5 ? 'La dernière est toujours rare…' : 'Touche-la pour la retourner.'),
    `<button id="tiree" class="${u ? 'tremble' : n === 5 ? 'secoue' : 'pop'}" aria-label="Retourner la carte" onclick="montre()"><span class="dos-ct ${u ? 'or' : ''}" style="--l:330px"></span></button>`, u || n > nb - 2 || S.boosters.length < 2 ? '' : '<button class="btn sec" onclick="toutes()">Tout retourner</button>');
}
// Tout retourner d'un coup, sauf une super rare : celle-là se savoure
function toutes() {
  const u = B.c.findIndex((id, i) => i > B.n && CARTE[id].ultra);
  if (u > 0) { B.n = u; return retourne(); }
  bilan();
  bip([523, 659, 784, 1047]); lance(590, 420, 60);
}
async function montre() {
  if (B.vue === 1) return;
  const seule = B.c.length === 1;
  if (B.vue) return seule ? surprise() : ++B.n < 6 ? retourne() : bilan();
  B.vue = 1;
  const t = $('#tiree'), id = B.c[B.n], k = CARTE[id], q = B.qui[B.n];
  t.className = '';
  if (!calme) await t.animate([{ transform: 'none' }, { transform: 'scaleX(0)' }], 160).finished;
  if (!t.isConnected) return;
  t.innerHTML = carteDe(id, 330);
  t.setAttribute('aria-label', `${k.nom}, ${rarete(k)[1]}`);
  if (!calme) t.animate([{ transform: 'scaleX(0)' }, { transform: 'scale(1.08)' }, { transform: 'none' }], 320);
  t.parentNode.firstChild.innerHTML = titre(k.ultra ? 'SUPER RARE !' : q === null ? k.b ? 'Une brillante !' : 'Nouvelle carte !' : 'Encore elle !', q === null ? k.pref ? `Dans ton album : « ${k.nom} »` : `${k.nom} rejoint ton album.` : q ? `Doublon : +10 points d’énergie pour ${q}.` : 'Tu l’as déjà.');
  t.parentNode.lastChild.innerHTML = seule ? (EV.length || DE_BARRE ? '' : '<button class="btn sec" onclick="defi(1)">Encore un défi !</button>') + encore() : `<button class="btn" onclick="B.vue=2;montre()">${B.n < 5 ? 'Carte suivante' : 'Voir mes 6 cartes'}</button>`;
  bip(k.ultra ? [523, 659, 784, 1047, 784, 1047, 1319, 1568, 2093] : k.b ? [659, 784, 988, 1319, 1568, 1976] : k.rare ? [523, 659, 784, 1047] : [659, 880]);
  patiente(t.parentNode.lastChild);
  if (k.rare) lance(590, 420, 60); if (k.b || k.ultra) lance(590, 420, k.ultra ? 34 : 14, 'etoile'); if (k.ultra) lance(590, 420, 120);
  // La carte se regarde avant le toucher suivant
  const b = B, n = B.n; setTimeout(() => { if (b.n === n) b.vue = 2; }, 600);
}
function bilan() {
  const n = B.qui.filter(q => q === null).length, l = Math.min(160, 980 / B.c.reduce((s, id) => s + (large(id) ? 2.1 : 1), 0));
  rayons('#54406F', '#6B5688', titre('Ton booster', `${n} nouvelle${s_(n)} carte${s_(n)} dans ton album : ${eues().size} sur ${CARTES.length}. Touche une carte pour la voir en grand.`),
    `<div class="row pop" style="gap:14px">${B.c.map((id, i) => `<div class="col" style="gap:12px;align-items:center"><button aria-label="${CARTE[id].nom}, ${rarete(CARTE[id])[1]}" onclick="zoom('${id}')">${carteDe(id, l)}</button><span class="f etiq ${B.qui[i] === null ? 'neuve' : ''}">${B.qui[i] === null ? 'Nouvelle !' : B.qui[i] ? '+10 énergie' : 'Doublon'}</span></div>`).join('')}</div>`, encore());
}
function cadeau(o, mis) {
  if (!o) return rayons('#9A3F3C', '#B5574B', titre('Un cadeau !', 'Il y en a un chaque jour où tu bouges.'), `<button class="toc secoue" onclick="cadeau(hasard(resteObjets()))" aria-label="Ouvrir le cadeau">${img('cadeau', 380)}</button>`, '');
  if (!mis) { S.objets.push(o); sauver(); }
  const xp = calcul().xp, ami = S.ami in xp && S.ami, nom = ami && creature(ami).noms[stade(xp[ami]) - 1];
  rayons('#9A3F3C', '#B5574B', titre(OBJETS[o], mis ? hasard(AMI.habit) : 'Pour ta garde-robe.'), `<div class="pop">${mis ? perso(ami, stade(xp[ami]), 340) : img(o, 380)}</div>`,
    ami && !mis ? `<button class="btn sec" onclick="surprise()">Garder</button><button class="btn" onclick="S.tenue['${o[0]}']='${o}';sauver();cadeau('${o}',1)">Mettre à ${nom}</button>` : encore());
  bip(mis ? [784, 988, 1175] : [523, 784, 1047]);
  if (!mis) lance(590, 420, 70); else lance(590, 420, 10, 'etoile');
}
function surprises(ev, pts = null) { EV = ev; PTS = pts; surprise(); }
function surprise() {
  const e = EV.shift();
  if (!e) {
    (PTS === null ? carte : chemin)(typeof PTS === 'string' ? PTS : PTS === null ? '' : PTS ? `+${PTS} points. Pas mal. Mais je ne l’ai pas dit.` : debute() ? '' : 'La jauge du jour est pleine ! Demain, on repart.');
    return [...app.children].forEach(patiente);
  }
  // Déjà ouvert depuis la carte entre-temps
  if (e.quart && !minisPrets(calcul())) return surprise();
  if (e.boo || e.mini || e.quart) return booster(e.mini, e.quart);
  if (e.don) return booster(0, 0, e.don);
  if (e.cad) return resteObjets().length ? cadeau() : surprise();
  if (e.obj) return trouvaille(e.obj);
  if (e.tresor) lance(590, 420, 60);
  const c = e.id && creature(e.id), pas = EV.length ? 'Et ce n’est pas tout !' : 'Continuer';
  bip(e.id || e.bla >= 0 ? [523, 659, 784, 1047] : [392, 523, 659]);
  const [t, s, ph] = c ? e.neuf ? [`${c.noms[0]} te rejoint !`, S.ami === c.id ? 'C’est ton compagnon. Il grandit quand tu bouges.' : 'Une carte de plus dans ton album.'] : [`${c.noms[e.st - 2]} évolue !`, `Voici ${c.noms[e.st - 1]}.`]
    : e.bla >= 0 ? [`Blason ${deN(e.n)} !`, `${ACTIVITES[e.bla].nom} : déjà ${duree(NIVEAUX[e.n].h * 60)} ! ${e.n > 3 ? 'Le voilà, le blason secret !' : 'Il est à toi, et pour toujours.'} ${ileDe(ACTIVITES[e.bla].type).nom} gagne ${NIVEAUX[e.n].ile}.`] : e.tresor ? ['Un vrai trésor !', `Tu gagnes : ${esc(S.cadeau)}. Montre cet écran à un parent !`, 'coffre'] : e.grade ? [`Te voilà ${e.grade} !`, 'Pincette fait semblant de ne pas être impressionné.', 'pincette'] : [`Chapitre ${e.chap} ouvert !`, `« ${CHAPITRES[e.chap - 1].titre} »`, 'gard' + S.av];
  montrer(`<div class="rayons col" style="--a:#54406F;--b:#6B5688;height:100%;align-items:center;justify-content:space-between;padding:52px 60px 48px;color:#FFF6DE;text-align:center;--o:50% 52%">
  <div class="col" style="gap:10px"><h1 style="font-size:52px">${t}</h1><p style="font-size:22px">${s}</p></div>
  <div class="pop">${c ? carteDe(c.id + e.st, 330) : e.bla >= 0 ? blason(ACTIVITES[e.bla].type, e.n, 330) : img(ph, 380)}</div>
  <div class="row" style="gap:18px;color:var(--k)">${e.chap && suite(calcul()) >= 0 ? `<button class="btn sec" onclick="surprise()">Plus tard</button><button class="btn" onclick="chapitre(suite(calcul()))">Lire l’histoire</button>` : `<button class="btn" onclick="surprise()">${pas}</button>`}</div></div>`);
  patiente(app.firstElementChild);
  lance(590, 420, 60);
}

/* ---------- Histoire ---------- */
function histoire() {
  const C = calcul(), n = suite(C);
  const ligne = (t, im, etat, or, clic, ferme) => `<button class="carte row ${or ? 'or' : ''}" ${ferme ? 'disabled' : ''} style="flex:none;gap:22px;padding:0 28px 0 18px;height:88px;text-align:left" onclick="${clic}">${img(im, 58)}<span class="f" style="font-size:23px;flex:1">${t}</span><span style="font:700 18px Mali">${etat}</span></button>`;
  const li = CHAPITRES.slice(0, S.lus.length + 3).map((c, i) => {
    const lu = i < S.lus.length, pret = i === n, k = Math.floor(i / 3);
    const etat = lu ? 'Relire' : pret ? 'À lire !' : i === C.ouverts ? 'Au bout du chemin' : 'Plus tard';
    return ligne(`${i + 1}. ${lu || pret ? c.titre : '???'}`, 't_' + ILES[k].type, etat, pret, `chapitre(${i})`, !lu && !pret);
  });
  montrer(`<div class="col" style="height:100%;background:var(--fond);padding:28px 120px 0 32px;gap:18px"><div class="row" style="gap:18px;color:#FFF6DE">${retour()}<h1>Mon histoire</h1></div>
  <div id="liste" class="col" style="gap:12px;margin-left:58px;padding:4px 12px 24px;flex:1;min-height:0;overflow-y:auto">${li.join('')}${S.boss >= NB_BOSS ? ligne('Épilogue. ' + EPILOGUE.titre, 't_lune', 'Lire', 1, `chapitre(${CHAPITRES.length})`) : ''}<p style="color:#fff;font-size:20px;padding:4px 0 0 8px">${finis() === CHAPITRES.length ? 'Fin ! Les 8 îles te disent merci.' : `${CHAPITRES.length} chapitres en tout. Pincette a promis de ne rien raconter.`}</p></div></div>`);
  const vu = $('#liste .or') || $('#liste button:disabled');
  if (vu) $('#liste').scrollTop = vu.offsetTop - $('#liste').offsetTop - 200;
}
const UNIS = { jaune: ['#E9A84E', '#F2BD6A'], rouge: ['#C9503F', '#D9705A'], violet: ['#6B5688', '#80699E'] };
const nomme = t => t.replaceAll('{n}', esc(S.nom)).replace(/ (?=[?!:;»])|(?<=«) /g, '\u00a0');
const decor = b => src('bg_' + b);
// {14a?oui|non} : selon ce qu'elle a choisi au chapitre 14
const recit = t => nomme(t.replace(/\{(\d+)([a-z])\?(.*?)\|(.*?)\}/g, (_, c, l, oui, non) => String(S.lus[c - 1] ?? '').includes(l) ? oui : non));
// Forme de la page : [grille, taille de chaque case]
function forme(page, n) {
  const duo = page.map(p => p.g && p.d), t = page.length;
  if (t === 1) return ['1fr/1fr', ['gd']];
  if (t === 2) return duo[0] && duo[1] ? ['1fr 1fr/1fr', ['lg', 'lg']] : [`1fr/${duo.map(d => d ? '7fr' : '5fr').join(' ')}`, ['gd', 'gd']];
  if (t === 4) return ['1fr 1fr/1fr 1fr', ['pt', 'pt', 'pt', 'pt']];
  const i = duo[2] && !duo[0] ? 2 : 0, bande = n % 2 || duo.filter(Boolean).length > 1;
  return bande ? ['1fr 1fr/1fr 1fr', i ? ['pt', 'pt', 'lg'] : ['lg', 'pt', 'pt'], { [i]: 'grid-column:1/3' }]
    : i ? ['1fr 1fr/5fr 7fr', ['pt', 'pt', 'gd'], ['', 'grid-area:2/1', 'grid-area:1/2/3/3']] : ['1fr 1fr/7fr 5fr', ['gd', 'pt', 'pt'], ['grid-row:1/3']];
}
function planche(page, n) {
  const [grille, tailles, places = []] = forme(page, n);
  return `<div class="bd" style="grid-template:${grille}">${page.map((p, i) => caseBD(p, tailles[i], places[i])).join('')}</div>`;
}
const LARGE = { gd: 350, lg: 260, pt: 260 };
function caseBD(p, taille, place = '') {
  const u = UNIS[p.bg], fx = p.effets.split(' '), gros = fx.includes('zoom'), foule = p.g?.includes('+');
  // Beaucoup de texte : les personnages se font plus petits
  const long = p.b.reduce((n, [, t]) => n + recit(t).length + 25, 0) > (place ? 190 : 270), base = taille === 'gd' && p.g && p.d && long ? 300 : LARGE[taille];
  const nom = q => q === 'moi' ? 'garde' + S.av : q;
  const qui = k => {
    if (!p[k]) return '';
    const vole = fx.includes('vol'), l = base * (gros ? 1.5 : vole && taille !== 'gd' ? .74 : vole ? .85 : 1), bouche = l * (1 - lieuBouche(nom(p[k]))[1]);
    // Dans les petites cases et les gros plans, on cadre sur la bouche
    const bas = vole ? (taille === 'gd' ? 90 : 10) : taille === 'gd' ? gros ? Math.min(0, 230 - bouche) : 6 : Math.max(-.3 * l, Math.min(6, (gros ? 104 : 66) - bouche));
    return `<img class="p ${k}" src="${src(nom(p[k]))}" alt="" style="width:${l}px;bottom:${bas}px">`;
  };
  const gens = foule ? `<div class="foule">${p.g.split('+').map((q, i) => `<img class="p p${i + 1}" src="${src(nom(q))}" alt="">`).join('')}</div>` : qui('g') + qui('d');
  const voix = k => k === 'x' ? '' : foule ? p.g.split('+')[k - 1] : p[k];
  return `<div class="case ${taille} ${p.cap ? 'cc' : ''} ${u ? 'rayons' : ''} ${p.effets}" style="${place};${u ? `--a:${u[0]};--b:${u[1]}` : p.bg === 'noir' || p.bg === 'papier' ? '' : `background-image:url(${decor(p.bg)}),${flou(decor(p.bg))}`}" data-bg="${p.bg}">${gens}${p.bruit ? `<b class="bruit ${p.g && p.d || p.b.length > 1 ? 'mi' : p.g ? 'dr' : p.d ? 'ga' : ''}">${nomme(p.bruit)}</b>` : ''}
  ${p.lettre ? `<div class="lettre">${p.lettre.map(l => `<p>${recit(l)}</p>`).join('')}</div>` : ''}<div class="bs">${p.b.map(([k, t, e]) => `<div class="bulle b${{ g: 'g', d: 'd', x: 'x' }[k] || (k > 1 ? 'd' : 'g')}1 ${{ '~': 'pense', '!': 'cri' }[e] || ''}" ${k === 'x' ? '' : `data-de=".p.${foule ? 'p' + k : k}"`} data-v="${voix(k) || ''}">${recit(t)}</div>`).join('')}</div>${p.cap ? `<div class="cap">${recit(p.cap)}</div>` : ''}</div>`;
}
// Pages lues avec ces choix ('ac' = a puis c), et la question qui vient ensuite
function deroule(c, choix) {
  const pages = [];
  let k = 0;
  for (const x of c.suite) {
    if (Array.isArray(x)) pages.push(x);
    else if (k < choix.length) pages.push(...x.choix[choix.charCodeAt(k++) - 97].suite);
    else return { pages, q: x };
  }
  return { pages };
}
function chapitre(i, page = 0, choix = '') {
  const c = CHAPITRES[i] || EPILOGUE, ecoute = LIT, ile = ILES[Math.floor(i / 3)] || ILES[7];
  while (choix && deroule(c, choix.slice(0, -1)).pages.length > page) choix = choix.slice(0, -1);
  const { pages, q } = deroule(c, choix), bout = page === pages.length - 1;
  ambiance(ile.type);
  const bas = bout && q ? `<h2 style="margin-bottom:8px">${nomme(q.question)}</h2><div class="row" style="gap:14px">${q.choix.map((o, k) => `<button class="btn sec" style="flex:1;height:64px;padding:0 10px;font-size:19px" onclick="chapitre(${i},${page + 1},'${choix + String.fromCharCode(97 + k)}')">${nomme(o.t)}</button>`).join('')}</div>`
    : `<div class="row" style="justify-content:space-between"><b style="color:#8A5A32;font-size:18px">Page ${page + 1}</b><button class="btn" onclick="${bout ? `finir(${i},'${choix}')` : `chapitre(${i},${page + 1},'${choix}')`}">${!bout ? 'Tourner la page' : CHAPITRES[i] && i === S.lus.length ? 'En route !' : 'Fin du chapitre'}</button></div>`;
  montrer(`<div class="col" style="height:100%;padding:18px 32px 22px;gap:14px"><div class="row" style="gap:18px;flex:none">${retour(page ? `chapitre(${i},${page - 1},'${choix}')` : 'carte()')}<h1 style="font-size:31px">${c.titre}</h1>${'speechSynthesis' in window ? `<button class="btn sec" id="lire" aria-pressed="false" onclick="LIT&&!LIT.fini?tais():lire()">${HP}<span>Écouter</span></button>` : ''}<span class="carte row" style="flex:none;gap:8px;height:48px;padding:0 16px 0 8px;font-weight:700">${img('t_' + ile.type, 32)}${CHAPITRES[i] ? `Chapitre ${i + 1}` : 'Épilogue'}</span></div>
  ${planche(pages[page], page)}<div id="dessous" style="flex:1;display:flex;flex-direction:column;justify-content:center">${bas}</div></div>`);
  patiente($('#dessous'));
  animeBD();
  if (ecoute) lire();
}
function finir(i, choix) {
  const neuf = i === S.lus.length && i < CHAPITRES.length;
  if (neuf) { S.lus.push(choix); sauver(); bip([523, 659, 784]); }
  if (neuf && i === 0) return debute() ? regle() : chemin();
  if (neuf && finis() % 2 === 0) return surprises([{ tresor: 1 }], TRESOR);
  if (neuf) chemin(); else histoire();
}
const TRESOR = 'Un vrai trésor ! Et moi, on me félicite quand ?';

/* ---------- Album ---------- */
let VU;
const actDe = type => { const n = ACTIVITES.find(a => a.type === type).nom; return n[0].toLowerCase() + n.slice(1); };
// Les cartes d'une page ; les préférées sont rangées par collection, celles sans collection à la fin
const pageDe = p => CARTES.filter(c => c.page === p).sort((a, b) => p === 'pref' ? !a.coll - !b.coll || a.coll.localeCompare(b.coll, 'fr') : 0);
const sauter = i => { const A = $('.a-pref'); A.scrollTo({ top: A.children[i].offsetTop, behavior: calme ? 'auto' : 'smooth' }); };
function album(id) {
  const C = calcul(), eu = eues(C.xp), ami = S.ami in C.xp && im(S.ami, stade(C.xp[S.ami]));
  VU = CARTE[id] ? id : (pageDe('pref').find(c => eu.has(c.id))?.id) || (eu.has(ami) ? ami : [...eu][0] || CARTES[0].id);
  if (eu.has(VU) && !S.vues?.includes(VU)) { (S.vues ||= []).push(VU); sauver(); }
  const nv = new Set(nouvelles(eu));
  const k = CARTE[VU], pg = k.page, liste = pageDe(pg), eue = eu.has(VU);
  const nb = p => { const l = CARTES.filter(c => c.page === p); return [l.filter(c => eu.has(c.id)).length, l.length]; };
  const [n, tot] = nb(pg), ur = ultrasRestantes(eu).length, ile = pg in TYPES, ouvre = p => { const l = pageDe(p); return (l.find(c => nv.has(c.id)) || l.find(c => eu.has(c.id)) || l[0]).id; };
  const groupes = pg === 'pref' ? [...new Set(liste.map(c => c.coll))].map(nom => ({ nom: nom || 'Autres', l: liste.filter(c => c.coll === nom) })) : [];
  const compte = l => { const n = l.filter(c => eu.has(c.id)).length; return n === l.length ? 'Complète !' : `${n}/${l.length}`; };
  const pastilles = () => {
    document.querySelectorAll('.sauts button').forEach((b, i) => b.classList.toggle('nv', groupes[i].l.some(c => nv.has(c.id))));
    document.querySelectorAll('.mini').forEach((m, i) => m.classList.toggle('nv', nv.has(liste[i].id)));
    document.querySelectorAll('.onglets button').forEach(b => b.classList.toggle('nv', CARTES.some(c => c.page === b.dataset.p && nv.has(c.id))));
  };
  const fois = {};
  for (const { c } of recues()) fois[c] = (fois[c] || 0) + 1;
  const cases = l => l.map(c => vignette(c, eu.has(c.id), c.id === VU, `album('${c.id}')`, fois[c.id])).join('');
  const cel = pg !== 'pref' ? cases(liste) : groupes.map(g => `<section>${groupes[1] ? `<h2><span>${g.nom}</span><small>${compte(g.l)}</small></h2>` : ''}<div>${cases(g.l)}</div></section>`).join('');
  const sauts = groupes[1] ? `<div class="sauts">${groupes.map((g, i) => `<button onclick="sauter(${i})"><span>${g.nom}</span><small>${compte(g.l)}</small></button>`).join('')}</div>` : '';
  const vue = `${eue && k.pref ? `<h2 style="text-align:center">${k.nom}${k.coll && `<small class="coll">${k.coll}</small>`}</h2>` : ''}${eue ? `<button aria-label="Voir la carte en grand, ${rarete(k)[1]}" onclick="zoom('${VU}')">${carteDe(VU, k.pref ? 300 : 322)}</button>` : carteDe(VU, 322, indice(k))}${fiche(k, C, eue, fois[VU])}`;
  // Même page : on change la carte de droite sans toucher à la liste
  const etat = esc([pg, eu.size, recues().length, liste.length, ur, ...liste.map(c => c.coll)].join()), db = doublons(), A = $('.alb');
  if (A && esc(A.dataset.etat) === etat) {
    $('#vue').innerHTML = vue;
    A.querySelectorAll('.mini').forEach((m, i) => m.setAttribute('aria-pressed', liste[i].id === VU));
    return pastilles();
  }
  const haut = $('.a-pref')?.scrollTop;
  montrer(`<div class="row" style="height:100%;background:var(--fond);align-items:stretch"><div class="col" style="flex:1;padding:24px 28px 20px 32px;gap:14px">
  <div class="row" style="gap:18px;color:#FFF6DE">${retour()}<h1 style="font-size:36px">Mon album</h1>${db > 0 ? `<button class="btn sec ${db >= PRIX ? 'or appel' : ''}" style="height:52px;padding:0 20px;font-size:18px;color:var(--k)" onclick="coffre()">Coffre des doublons : ${db}</button>` : ''}<span class="f" style="margin-left:auto;font-size:28px">${eu.size} / ${CARTES.length}</span></div>
  <div class="onglets">${Object.entries(ONGLETS).filter(([p]) => p !== 'pref' || prefLa().length).map(([p, [t, i]]) => { const [a, b] = nb(p); return `<button aria-pressed="${p === pg}" aria-label="${t} : ${a} sur ${b}" data-p="${p}" onclick="album('${ouvre(p)}')">${img(i, 40)}<span>${a}/${b}</span></button>`; }).join('')}</div>
  ${sauts}<div class="alb a-${ile ? 'ile' : pg}" data-etat="${etat}">${cel}${ile ? `<div class="page f">${n === tot ? 'Page complète !' : `<span>${n}/${tot}</span>`}</div>` : ''}</div>
  <p style="color:#fff">${ile ? `${ONGLETS[pg][0]}. Plus tu fais ${ACTIVITES.find(a => a.type === pg).de}, plus tes boosters contiennent de cartes ${TYPES[pg]}.` : pg === 'ultra' ? !ur ? 'Toutes les super rares ! Même Pincette applaudit.' : `${n === tot ? `Page complète ! Il en reste ${ur} parmi tes préférées.` : prefLa().some(k => k.ultra) ? 'Cachées dans les boosters. D’autres sont parmi tes préférées.' : 'Cachées dans les boosters.'} Tu en trouveras une dans ${avantUltra() > 1 ? `les ${avantUltra()} prochains, au plus tard` : 'le prochain, c’est sûr'} !` : pg === 'pref' ? n === tot ? 'Toutes tes cartes préférées sont là !' : 'Tes préférées ! Il y en a dans tous les boosters. Quelques-unes sont super rares…' : pg === 'objets' ? 'La garde-robe : dans les boosters et dans les cadeaux du jour.' : 'Les héros sont rares. On les trouve seulement dans les boosters.'}</p></div>
  <div class="carte col" id="vue" style="width:376px;flex:none;margin:24px 24px 24px 0;padding:22px 18px 22px;justify-content:space-between;align-items:center">${vue}</div></div>`);
  pastilles();
  if (haut === undefined) $('.a-pref [aria-pressed=true]')?.scrollIntoView({ block: 'nearest' });
  else if (pg === 'pref') $('.a-pref').scrollTop = haut;
}
const indice = k => k.ultra ? 'Super rare ! Bouge pour gagner des boosters, elle finira par sortir.' : k.crea && !k.b && k.st > 1 ? 'Fais évoluer sa créature en bougeant, ou trouve-la dans un booster.' : k.crea && !k.b && !creature(k.crea).booster ? `Elle adore : ${actDe(k.type)}. Ou cherche dans les boosters !` : k.page === 'objets' ? 'Dans un booster ou un cadeau du jour.' : 'Cachée dans un booster. Bouge pour en gagner !';
// Sous la carte : énergie de la créature et choix du compagnon
function fiche(k, C, eue, fois) {
  if (!k.crea) return eue && k.page === 'objets' && S.ami in C.xp ? '<button class="btn sec large" onclick="cabine()">Aller à la garde-robe</button>' : `<p style="font-size:18px;text-align:center">${eue ? fois > 1 ? `Tu l’as ${fois} fois !` : 'Touche la carte pour la faire tourner.' : 'Pincette sait ce que c’est. Il ne dira rien.'}</p>`;
  const c = creature(k.crea);
  if (!(c.id in C.xp)) return `<p style="font-size:18px;text-align:center">${c.booster ? 'Cette créature se cache dans les boosters.' : c.besoin ? `Très timide : elle viendra après ${c.besoin} points d’énergie ${TYPES[c.type]}.` : `Elle te rejoindra dès que tu feras ${ACTIVITES.find(a => a.type === c.type).de}.`}</p>`;
  const x = C.xp[c.id], st = stade(x), but = EVOLUTIONS[st], ici = S.ami === c.id && S.brille.includes(c.id) === k.b;
  return `<div class="col" style="gap:7px;align-self:stretch"><b style="font-size:18px">${c.noms[st - 1]}, dans ton équipage</b><div class="jauge"><i style="width:${but ? 100 * (x - EVOLUTIONS[st - 1]) / (but - EVOLUTIONS[st - 1]) : 100}%"></i></div><span style="font-size:16px">${but ? `Encore ${but - x} points pour évoluer.` : 'Évolution maximale !'}</span></div>
  ${ici ? '<button class="btn sec large vert" onclick="cabine()">Voir mon compagnon</button>' : eue ? `<button class="btn sec large" onclick="compagnon('${c.id}',${k.b})">${k.b ? 'Compagnon brillant' : 'Choisir comme compagnon'}</button>` : ''}`;
}
function compagnon(id, b) {
  S.ami = id;
  S.brille = S.brille.filter(x => x !== id).concat(b ? id : []);
  sauver(); album(VU);
}

/* ---------- Cabine du compagnon ---------- */
let H = { n: 0, boude: 0, tour: 0 };
function cabine(eq) {
  const { nom } = hote(), dort = auLit();
  H = { n: 0, boude: 0, tour: H.tour + 1, dort };
  const agir = (k, t) => `<button class="btn sec" style="flex:1;height:64px;padding:0;font-size:20px" onclick="agir('${k}')">${t}</button>`;
  montrer(`<div class="row" style="height:100%;align-items:stretch;background:#7A4E34"><div style="position:relative;flex:1;border-right:4px solid var(--k);background:url(${src('bg_cabine')}) center/auto 100% no-repeat,${flou(src('bg_cabine'))} center/auto 100% no-repeat">
  ${moment() === 'nuit' ? '<div class="abs" style="inset:0;background:#1D1642;opacity:.42"></div><div class="abs hublot"></div>' : ''}<div class="abs row" style="left:28px;top:28px;gap:16px">${retour()}<h1 class="pan" style="font-size:32px">${nom}</h1></div>${boutonSon('abs rond')}<button class="abs btn sec" id="etag" onclick="etagere()">Trouvailles <small>${S.trouv.length}/${Object.keys(TROUVES).length}</small></button>
  <div class="abs bulle" id="dit" data-de="#corps img" role="status" style="bottom:calc(16.3% + 398px);text-align:center;font-size:19px;width:fit-content;max-width:600px;left:50%;transform:translateX(-50%)">${dort ? RONFLE : bonjour()}</div>
  <button class="abs" id="ami" style="left:calc(50% - 160px);bottom:16.3%;width:320px;height:320px" onclick="agir('poke')" aria-label="Toucher ${nom}"><span id="corps" class="${dort ? 'dodo' : 'respire'}" style="display:block">${corps()}</span></button>
  <div class="abs row" style="left:28px;right:28px;bottom:28px;gap:12px"><button class="btn sec or" style="flex:1;height:64px;padding:0;font-size:20px" onclick="defi()">Un défi !</button>${agir('danse', 'Danse !')}${agir('blague', 'Blague !')}${agir('chatouille', 'Chatouilles')}</div></div>
  <div class="col" style="width:460px;flex:none;padding:26px 24px 24px;background:var(--papier);gap:14px" id="cote"></div></div>`);
  cote(eq);
  if (!dort) criAmi();
  ambiance('lune');
  vivre();
}
// À droite : la garde-robe, ou l'équipage pour changer de compagnon
function cote(eq) {
  const xp = calcul().xp, n = Object.keys(xp).length, tot = Object.keys(OBJETS).length;
  $('#cote').innerHTML = `<div class="row" style="justify-content:space-between"><h2 style="font-size:30px">${eq ? 'Mon équipage' : 'Garde-robe'}</h2><b style="font-size:20px">${eq ? `${n} / ${CREATURES.length}` : `${tot - resteObjets().length} / ${tot}`}</b></div>
  <div id="habits" class="${eq ? 'eq' : ''}">${eq ? CREATURES.map(c => c.id in xp ? `<button class="tuile" aria-pressed="${S.ami === c.id}" aria-label="${c.noms[stade(xp[c.id]) - 1]}" onclick="inviter('${c.id}')">${img(im(c.id, stade(xp[c.id])), 92)}</button>` : '<div class="trou">?</div>').join('') : habits()}</div>
  <p style="font-size:17px">${eq ? 'Touche une créature pour l’inviter dans la cabine.' : 'Des tenues se cachent aussi dans les boosters.'}</p>
  <button class="btn sec" style="height:58px;font-size:20px" onclick="cote(${eq ? 0 : 1})">${eq ? 'Voir la garde-robe' : 'Changer de compagnon'}</button>`;
}
function inviter(id) {
  if (S.ami === id) return H.dort ? reveille() : agir('poke');
  S.ami = id; sauver(); cabine(1);
}
const habits = (eu = eues()) => Object.keys(OBJETS).map(o => eu.has(o) ? `<button class="tuile" style="display:grid;place-items:center" aria-pressed="${S.tenue[o[0]] === o}" aria-label="${OBJETS[o]}" onclick="habiller('${o}')"><span class="vue ${o}">${img(o, 88)}</span></button>` : '<div class="trou">?</div>').join('');
function habiller(o) {
  const met = S.tenue[o[0]] !== o;
  if (H.dort) reveille();
  if (met) S.tenue[o[0]] = o; else delete S.tenue[o[0]];
  sauver();
  $('#habits').innerHTML = habits();
  $('#corps').innerHTML = corps();
  if (met && !H.boude) { dire(hasard(AMI.habit)); bouge('saute', 700); lance(360, 500, 7, 'etoile'); bip([784, 988, 1175]); } else bip([523]);
}
const dire = (t, b = $('#dit')) => { b.textContent = t; queues(); };
function bouge(cl, ms) {
  const c = $('#corps'), moi = c.jeton = {};
  c.className = ''; void c.offsetWidth; c.className = cl;
  setTimeout(() => { if (c.jeton === moi) c.className = 'respire'; }, ms);
}
function agir(k) {
  if (H.boude) return bip([180]);
  if (H.dort) return reveille();
  const tour = ++H.tour, plus = (f, ms) => setTimeout(() => { if (H.tour === tour && $('#dit')) f(); }, ms);
  if (k === 'chatouille' && ++H.n > 4) {
    H.n = 0; H.boude = 1;
    dire(hasard(AMI.boude)); bouge('boude', 3800); bip([260, 220, 180]);
    return plus(() => { H.boude = 0; dire(hasard(AMI.pardon)); bouge('saute', 700); lance(360, 480, 8, 'coeur'); bip([523, 659]); }, 3800);
  }
  if (k === 'blague') {
    const [q, r] = hasard(AMI.blague.filter(b => b !== H.bl)); H.bl = AMI.blague.find(b => b[0] === q);
    dire(q); bouge('saute', 700); bip([523, 587]);
    return plus(() => { dire(r); bouge('rigole', 1200); bip([659, 784, 659, 784, 1047]); lance(360, 480, 8, 'etoile'); }, 2800);
  }
  dire(hasard(AMI[k]));
  if (k === 'danse') { bouge('danse', 3600); lance(360, 470, 12, 'note'); bip([523, 523, 784, 659, 523, 523, 784, 659, 587, 659, 698, 784, 1047]); }
  else if (k === 'chatouille') { bouge('rigole', 1200); lance(360, 480, 5, 'coeur'); bip([880, 988, 880, 988]); }
  else { bouge(hasard(['saute', 'tourne', 'rigole']), 800); criAmi(); if (Math.random() < .4) lance(360, 480, 5, 'coeur'); }
}

/* ---------- Espace parent ---------- */
let K, SEM = 0;
function codeParent() { K = { s: '', un: '', msg: S.code ? 'Entre ton code' : 'Choisis un code à 4 chiffres', n: 0 }; clavier(); }
function clavier() {
  montrer(`<div class="col" style="height:100%;background:var(--clair);align-items:center;justify-content:center;gap:26px"><div class="abs" style="left:28px;top:28px">${retour()}</div>
  <h1 onclick="if(++K.n>9){S.code='';sauver();codeParent()}">Espace parent</h1><p role="status" style="font-size:20px">${K.msg}</p>
  <div class="row" style="gap:16px">${[0, 1, 2, 3].map(i => `<i style="width:24px;height:24px;border-radius:50%;border:3px solid var(--k);background:${i < K.s.length ? 'var(--k)' : '#fff'}"></i>`).join('')}</div>
  <div class="touches">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '←'].map(x => x === '' ? '<span></span>' : `<button onclick="chiffre('${x}')" ${x === '←' ? 'aria-label="Effacer"' : ''}>${x}</button>`).join('')}</div></div>`);
}
function chiffre(x) {
  K.s = x === '←' ? K.s.slice(0, -1) : (K.s + x).slice(0, 4);
  if (K.s.length === 4) {
    if (S.code) { if (K.s === S.code) { SEM = 0; return parent(); } K.msg = 'Ce n’est pas le bon code'; }
    else if (!K.un) { K.un = K.s; K.msg = 'Encore une fois pour confirmer'; }
    else if (K.un === K.s) { S.code = K.s; sauver(); return parent(); }
    else { K.un = ''; K.msg = 'Les deux codes sont différents. Recommence.'; }
    K.s = '';
  }
  clavier();
}
const JOURS = LONGS.map(j => j.slice(0, 3));
// Le journal : une ligne par jour et par activité, à ouvrir
let GR = 0;
const notee = l => plage(l).join('–');
function lignesP(g) {
  const k = g[0].j + g[0].a, d = date(g[0].j), ouvert = GR === k, seul = g.length < 2;
  const l = (nom, m, note, par, vis, clic, mot, cl = '') => `<tr class="${cl}"><th>${nom}</th><td>${nom && `${JOURS[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}`}</td><td>${m} min</td><td>${note}</td><td>${par}</td><td>${vis}</td><td><button class="lien" onclick="${clic}">${mot}</button></td></tr>`;
  const une = e => { const n = new Date(e.id); return l(seul ? ACTIVITES[e.a].nom : '', e.m, notee([e]) || (datee(e.id) ? `${n.getDate()}/${n.getMonth() + 1}, ${heure(n)}` : ''), MARQUES[e.o] ? `<span class="marque">${MARQUES[e.o].join('')}</span>` : '', VISAGES[e.r]?.[0] || 'Non dit', `corriger(${e.id})`, 'Corriger', seul ? '' : 'sous'); };
  return (seul ? '' : l(ACTIVITES[g[0].a].nom, somme(g), notee(g), g.length + ' fois', '', `GR=${ouvert ? 0 : `'${k}'`};parent()`, ouvert ? 'Fermer' : 'Détail')) + (seul || ouvert ? g.map(une).join('') : '');
}
// Environ 200 lignes, coupées entre deux jours
const lignesJournal = () => { const l = faites().sort((a, b) => b.j.localeCompare(a.j) || b.id - a.id), j = l[199]?.j || ''; return l.filter(e => e.j >= j); };
function parent(msg = '') {
  ambiance('');
  const lundi = new Date(); lundi.setDate(lundi.getDate() - (lundi.getDay() + 6) % 7 + SEM * 7);
  const js = [0, 1, 2, 3, 4, 5, 6].map(i => { const d = new Date(lundi); d.setDate(d.getDate() + i); return iso(d); });
  const sem = S.log.filter(e => js.includes(e.j));
  const mins = js.map(j => somme(sem.filter(e => e.j === j))), haut = Math.max(90, ...mins);
  const acts = ACTIVITES.map((a, i) => [a, somme(sem.filter(e => e.a === i))]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  const dfs = S.defis.filter(d => js.includes(d.j)).length, defil = $('#journal')?.scrollTop || 0, droite = $('#droite')?.scrollTop || 0;
  montrer(`<div class="par col"><div class="row" style="height:76px;flex:none;padding:0 32px;background:var(--t);color:#FFF6DE;gap:18px"><h1 style="font-size:26px">Espace parent</h1><span role="status">${msg}</span><button class="b" style="margin-left:auto;color:var(--k)" onclick="carte()">Verrouiller et revenir au jeu</button></div>
  <div style="flex:1;min-height:0;display:grid;grid-template-columns:1.6fr 1fr">
  <div class="col" style="padding:22px 32px;gap:18px;min-height:0">
    <div class="row" style="justify-content:space-between"><h2>${somme(sem)} minutes ${SEM ? `la semaine du ${lundi.getDate()}/${lundi.getMonth() + 1}` : 'cette semaine'}${dfs ? `, et ${dfs} défi${s_(dfs)}` : ''}</h2><div class="row" style="gap:8px"><button class="b" onclick="SEM--;parent()">Semaine précédente</button><button class="b" ${SEM ? '' : 'disabled style="opacity:.4"'} onclick="SEM++;parent()">Suivante</button></div></div>
    <div class="row" style="gap:32px;height:218px;flex:none;align-items:stretch"><div class="row" style="flex:1.1;gap:10px;align-items:flex-end">${mins.map((m, i) => `<div class="col" style="flex:1;align-items:center;gap:4px"><b>${m || '–'}</b><div style="width:100%;height:${3 + 155 * m / haut}px;border-radius:8px 8px 0 0;background:${js[i] === jour() ? '#E08A2E' : 'var(--mer)'}"></div>${JOURS[(i + 1) % 7]}</div>`).join('')}</div>
    <div class="col" style="flex:1;gap:5px;justify-content:${acts.length > 5 ? 'space-between' : 'flex-start'}">${acts.map(([a, m]) => `<div class="row" style="gap:8px;font-size:15px;line-height:1.2">${img('t_' + a.type, acts.length > 5 ? 22 : 30)}<span style="width:100px;white-space:nowrap">${nomCourt(a)}</span><div style="flex:1"><div style="width:${100 * m / acts[0][1]}%;height:12px;border-radius:6px;background:var(--mer)"></div></div><span style="white-space:nowrap">${m} min</span></div>`).join('') || 'Aucune activité déclarée cette semaine.'}</div></div>
    <div class="row" style="justify-content:space-between"><h2>Journal</h2><button class="b" onclick="ajoute()">Ajouter une activité</button></div>
    <div id="journal" style="overflow-y:auto;flex:1;min-height:0">${faites().length ? `<table><thead><tr><th>Activité</th><th>Jour</th><th>Durée</th><th>Noté à</th><th>Compté par</th><th>Ressenti</th><th></th></tr></thead><tbody>${groupes(lignesJournal()).map(lignesP).join('')}</tbody></table>` : 'Les activités déclarées apparaîtront ici.'}</div>
  </div>
  <div id="droite" class="col" style="padding:22px 32px;background:var(--clair);gap:18px;overflow-y:auto">
    ${dus().map(i => `<div class="col" style="gap:12px;padding:18px 20px;background:var(--j);border-radius:22px"><h2>Une récompense à remettre</h2><b>${esc(S.cadeau)}, pour les chapitres ${2 * i + 1} et ${2 * i + 2}.</b><button class="b n" onclick="S.remis.push(${i});sauver();parent('Récompense remise')">Marquer comme remise</button></div>`).join('')}
    ${sesCours()}
    ${sesRecords()}
    <div class="col" style="gap:10px"><h2>Réglages</h2><label for="cad">Récompense tous les 2 chapitres</label><input id="cad" maxlength="40" value="${esc(S.cadeau)}" onchange="S.cadeau=this.value.trim()||VIDE.cadeau;sauver();parent('Enregistré')">
    <div class="row" style="gap:12px"><label style="flex:1">Points max par jour${menuP('Points max par jour', PLAFONDS.map(v => [v, v]), S.max, `onchange="S.max=+this.value;sauver();parent('Enregistré')"`)}</label>
    <label style="flex:1">Durée d’un chapitre${menuP('Durée d’un chapitre', [1, 2, 3, 4].map(n => [n * SEMAINE, `${n} semaine${s_(n)}`]), S.pas, `onchange="rythme(+this.value);sauver();parent('Enregistré')"`)}</label></div><span>1 semaine = 7 h d’escrime. 1 h d’escrime = 1 booster et 3 mini boosters.</span>
    <label>Durée d’un défi${menuP('Durée d’un défi', DUREES.map(v => [v, txtDuree(v)]), S.duree, `onchange="S.duree=+this.value;sauver();parent('Enregistré')"`)}</label><span>Un boss = 3 défis, soit ${txtDuree(3 * S.duree)}.</span></div>
    ${formulaireMot()}
    <div class="col" style="gap:10px"><h2>Sauvegarde</h2><span>Tout reste sur cet iPad. Exporte un fichier de temps en temps.</span>
    <div class="row" style="gap:10px"><button class="b n" style="flex:1" onclick="exporter()">Exporter</button><button class="b" style="flex:1" onclick="$('#fic').click()">Restaurer</button><input id="fic" type="file" accept=".json,application/json" hidden onchange="importer(this.files[0])"></div>
    <button class="b ${GH.ko ? 'n' : ''}" onclick="github()">${GH.cle ? 'Changer la clé ou le dépôt' : 'Relier un dépôt GitHub'}</button>${GH.cle ? `<span ${GH.ko ? 'style="color:#A83224;font-weight:700"' : ''}>${esc(GH.etat)}</span><h2>Cartes préférées</h2><span>${prefEtat || `${PL.length} sur cet iPad`}</span><button class="b" onclick="this.textContent='Recherche…';prefSync().then(()=>$('.par.col')&&!$('.boite')&&parent())">Chercher de nouvelles cartes</button>` : '<span>Pour la copie de la partie et les cartes préférées.</span>'}</div>
    <button class="b" style="align-self:flex-start;margin-top:auto;flex:none" onclick="aZero()">Recommencer le jeu à zéro</button>
    <small id="ver" style="flex:none;font-size:12px;opacity:.7">Écran ${screen.width}×${screen.height}, page ${innerWidth}×${innerHeight}, jeu ${Math.round(app.getBoundingClientRect().height)}, haut ${parseFloat(getComputedStyle(repere).paddingTop)}, vh ${repere.offsetHeight}${installee ? ', appli' : ''}</small>
  </div></div></div>`);
  $('#droite').scrollTop = droite;
  $('#journal').scrollTop = defil;
}
function sesRecords() {
  const l = TESTS.map((_, t) => record(t)).filter(Boolean);
  return l.length ? `<div class="col" style="gap:10px;flex:none"><h2>Ses records</h2>${l.map(e => `<div class="row" style="gap:12px"><span style="flex:1"><b>${TESTS[e.t].nom}</b><br>${compte(e.n, TESTS[e.t])}, le ${court(e.j)}</span><button class="b" onclick="effaceRecord(this,${e.t},'${e.j}')">Effacer</button></div>`).join('')}</div>` : '';
}
function effaceRecord(b, t, j) {
  if (b.textContent === 'Effacer') return b.textContent = 'Oui, effacer';
  oteEssai(t, j); parent('Record effacé');
}
const boite = h => app.insertAdjacentHTML('beforeend', `<div class="voile par"><div class="boite">${h}</div></div>`);
function corriger(id) {
  const e = S.log.find(e => e.id === id);
  boite(`<h2>${ACTIVITES[e.a].nom}</h2><label>Durée${menuP('Durée', [...new Set([...DUREES_P, e.m])].sort((a, b) => a - b).map(m => [m, m + ' min']), e.m, 'id="dur"')}</label>
  <div class="row" style="gap:10px"><button class="b n" style="flex:1" onclick="changeDuree(${id},+$('#dur').value);sauver();parent('Corrigé')">Enregistrer</button><button class="b" onclick="S.log=S.log.filter(e=>e.id!==${id});sauver();parent('Supprimé')">Supprimer</button><button class="b" onclick="parent()">Annuler</button></div>`);
}
function changeDuree(id, m) {
  const e = S.log.find(e => e.id === id);
  if (!e || e.m === m) return;
  e.m = m; delete e.p; delete e.q; if (e.s) e.s = 0;
}
async function exporter() {
  const nom = `gardiens-${jour()}.json`, f = new File([JSON.stringify({ ...S, code: '' }, null, 1)], nom, { type: 'application/json' });
  try {
    if (navigator.canShare?.({ files: [f] })) return await navigator.share({ files: [f] });
  } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(f); a.download = nom; a.click();
}
function charger(t) {
  const o = JSON.parse(t);
  if (typeof o.nom !== 'string' || ![o.log, o.lus, o.duels, o.remis].every(Array.isArray)) throw 0;
  const log = o.log.map(e => ({ id: +e.id, j: String(e.j), a: +e.a, m: +e.m, r: +e.r, x: +e.x || 90, ami: creature(e.ami) ? e.ami : '', ...(e.p >= 0 && { p: +e.p }), ...(Object.hasOwn(MARQUES, e.o) && { o: e.o }), ...(e.o === 'cours' && ACTIVITES[e.k] && { k: +e.k }), ...(e.o === 'exos' && { s: +e.s % 60 || 0 }), ...(['avant', 'encore'].includes(e.q) && { q: e.q }), ...debut(e.d, +e.id) }));
  if (!log.every(e => e.id && estJour(e.j) && ACTIVITES[e.a] && (e.m > 0 || e.o === 'exos' && e.m === 0) && (VISAGES[e.r] || e.r === -1))) throw 0;
  const l = t => Array.isArray(t) ? t : [], lots = t => l(t).map(b => ({ t: +b.t || 1, c: l(b.c).filter(connue), x: Object.fromEntries(Object.entries(b.x || {}).filter(([id, x]) => creature(id) && x > 0).map(([id, x]) => [id, +x])), ...(b.d >= 0 && { d: +b.d }), ...(b.u && { u: 1 }), ...(b.b && { b: 1 }), ...(b.g > 0 && { g: +b.g }) })), connue = k => Object.hasOwn(CARTE, k) || prefConnue(k), objets = l(o.objets).filter(x => Object.hasOwn(OBJETS, x));
  const boosters = lots(o.boosters), minis = lots(o.minis);
  const defis = l(o.defis).filter(d => estJour(d?.j)).map(d => ({ j: d.j, id: creature(d.id) ? d.id : '', ...(d.b && { b: 1 }), ...(DEFIS.some(x => x.nom === d.d) && { d: d.d }) })), troc = l(o.troc).filter(e => connue(e?.c)).map(e => ({ t: +e.t || 1, c: e.c }));
  const eu = new Set([...objets, ...recues({ boosters, minis, troc }).map(e => e.c)]), tenue = Object.fromEntries(['h', 'v', 'd'].map(k => [k, o.tenue?.[k]]).filter(([k, x]) => eu.has(x) && x[0] === k));
  COMBAT = null;
  S = { ...neuf(), boosters, minis, combat: o.combat ? { j: +o.combat.j, n: +o.combat.n || 0, d: l(o.combat.d).slice(0, 3).map(String), js: l(o.combat.js).slice(0, 2).map(j => estJour(j) ? j : '') } : null, trouv: l(o.trouv).filter(e => estJour(e?.j) && Object.hasOwn(TROUVES, e.k)).map(e => ({ j: e.j, k: e.k })), mots: l(o.mots).filter(m => typeof m?.m === 'string' && m.m).map(m => ({ t: +m.t || 1, m: m.m.slice(0, LONG_MOT), de: String(m.de || '').slice(0, LONG_NOM), ...(m.b && { b: 1 }), ...(m.lu && { lu: String(m.lu).slice(0, 10) }) })), objets, tenue, defis, tests: l(o.tests).filter(e => estJour(e?.j) && TESTS[e.t] && e.n >= 0).map(e => ({ j: e.j, t: +e.t, n: +e.n })), troc, rdv: String(o.rdv || '').slice(0, 11), scenes: l(o.scenes).filter(i => Number.isInteger(i) && SCENES[i]), vues: Array.isArray(o.vues) ? o.vues.filter(k => typeof k === 'string') : null, muet: S.muet, chrono: S.chrono, brille: l(o.brille).filter(creature), nom: o.nom.slice(0, 12), av: [1, 2, 3, 4].includes(o.av) ? o.av : 1, code: S.code, log, lus: o.lus.map(c => String(c).replace(/[^a-z]/g, '')), duels: o.duels.map(Number), remis: o.remis.map(Number), ami: creature(o.ami) ? o.ami : '', max: +o.max || 300, pas: +o.pas || 150, avance: +o.avance || 0, boss: Math.min(NB_BOSS, Math.max(0, Math.floor(+o.boss) || 0)), v: +o.v || 1, mb: Math.max(0, Math.floor(+o.mb) || 0), cadeau: String(o.cadeau || VIDE.cadeau), duree: DUREES.includes(+o.duree) ? +o.duree : S.duree,
    cours: Array.isArray(o.cours) ? bonsCours(o.cours) : S.cours, vacances: 'vacances' in o ? o.vacances === true : S.vacances, ordres: l(o.ordres).filter(Number.isSafeInteger).slice(-500) };
  reprendre();
  sauver();
}
async function importer(f) {
  try { charger(await f.text()); parent('Sauvegarde restaurée'); } catch { parent('Ce fichier n’est pas une sauvegarde du jeu'); }
}

/* ---------- Copie GitHub ---------- */
const ghApi = (o = {}, f = 'gardiens.json', brut) => fetch(`https://api.github.com/repos/${GH.depot}/contents/${f}`, { ...o, cache: 'no-store', signal: AbortSignal.timeout?.(3e4), headers: { Authorization: 'Bearer ' + GH.cle, Accept: `application/vnd.github${brut ? '.raw' : ''}+json` } });
const ghGarder = () => { try { localStorage[CLE + '-gh'] = JSON.stringify(GH); } catch {} };
function aZero() {
  boite(`<h2>Recommencer à zéro ?</h2><span><b>Effacés :</b> le nom, les activités, l’album et l’histoire.</span>
  <span><b>Gardés :</b> ton code, tes réglages, ses cours${GH.cle ? ', la clé GitHub' : ''}${PL.length ? ` et les ${PL.length} cartes préférées, prêtes à être gagnées` : ''}.</span>
  <div class="row" style="gap:10px"><button class="b n" style="flex:1" onclick="S={...neuf(),code:S.code,muet:S.muet,cadeau:S.cadeau,max:S.max,pas:S.pas,duree:S.duree,cours:S.cours,vacances:S.vacances,ordres:S.ordres};sauver();location.reload()">Effacer la partie</button><button class="b" style="flex:1" onclick="parent()">Annuler</button></div>`);
}
const ghErreur = e => ({
  401: 'Clé refusée : elle est mal copiée, supprimée ou expirée.',
  403: 'Cette clé n’a pas le bon droit : mets « Contents » sur « Read and write ».',
  404: 'Dépôt introuvable : vérifie son nom, et que la clé est bien faite pour ce dépôt.',
  vieux: 'La copie GitHub est plus récente que cet iPad : touche « Changer la clé ou le dépôt », puis « Récupérer une partie ».',
  json: 'Le fichier cartes.json est mal écrit : les cartes ne changent pas en attendant.'
})[e] || (typeof e === 'number' ? `GitHub ne répond pas bien (erreur ${e}). Réessaie.` : 'Pas de réseau. Réessaie.');
function github() {
  ghRelier.sur = ''; ghReprendre.sur = false;
  boite(`<h2>Mon dépôt GitHub</h2><span>Un seul dépôt privé garde la partie et les cartes préférées. La clé reste sur cet iPad.</span>
  <label>Dépôt<input id="ghd" placeholder="moncompte/mon-depot" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" value="${esc(GH.depot)}"></label>
  ${GH.cle ? `<b style="color:#3F6B2E">Clé enregistrée sur cet iPad (elle finit par ${esc(GH.cle.slice(-4))})</b>` : ''}
  <label>${GH.cle ? 'Changer de clé (laisse vide pour garder la même)' : 'Clé d’accès'}<div class="row" style="gap:8px"><input id="ghk" type="password" style="flex:1;min-width:0" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="github_pat_…"><button class="b" onclick="const k=$('#ghk'),v=k.type==='password';k.type=v?'text':'password';this.textContent=v?'Cacher':'Voir'">Voir</button></div></label>
  <b id="ghm" role="alert" style="color:#A83224"></b>
  <div class="row" style="gap:10px"><button class="b n" style="flex:1" onclick="ghActiver(ghRelier)">${GH.cle ? 'Enregistrer' : 'Relier cet iPad'}</button><button class="b" style="flex:1" onclick="ghActiver(ghReprendre)">Récupérer une partie</button></div>
  <div class="row" style="gap:10px">${GH.cle ? `<button class="b" style="flex:1" onclick="GH={depot:'',cle:'',etat:''};ghGarder();parent('Dépôt GitHub oublié')">Oublier la clé</button>` : ''}<button class="b" style="flex:1" onclick="parent()">Fermer</button></div>`);
}
// La nouvelle clé n'est gardée que si elle marche
async function ghActiver(f) {
  const dit = t => { if ($('#ghm')) $('#ghm').textContent = t; }, avant = GH;
  const depot = $('#ghd').value.trim().replace(/^https?:\/\/github\.com\//, '').replace(/(\.git)?\/*$/, ''), cle = $('#ghk').value.replace(/\s/g, '') || GH.cle;
  if (!/^[\w.-]+\/[\w.-]+$/.test(depot)) return dit('Écris le dépôt comme ceci : moncompte/mon-depot');
  if (!/^[\w-]{3,}$/.test(cle)) return dit(cle ? 'Cette clé contient un caractère en trop. Copie-la de nouveau.' : 'Colle ta clé.');
  clearTimeout(sauver.t);
  dit('Vérification…');
  document.querySelectorAll('.boite button').forEach(b => b.disabled = true);
  GH = { depot, cle, etat: '' };
  const ko = await f(avant);
  if (ko) {
    // Une réponse perdue a pu quand même arriver : l'envoi reste connu
    if (depot === avant.depot) avant.vu = GH.vu ?? avant.vu;
    GH = avant; ghGarder(); dit(ko);
    document.querySelectorAll('.boite button').forEach(b => b.disabled = false);
    return;
  }
  dit('C’est bon ! Je cherche les cartes…');
  await prefSync();
  if ($('.par.col')) parent('Dépôt relié');
}
// Ne pas écraser sans demander une partie que cet iPad ne connaît pas
async function ghRelier(avant) {
  const meme = avant.cle && avant.depot === GH.depot, sur = ghRelier.sur === GH.depot;
  ghRelier.sur = '';
  if (meme) GH.vu = avant.vu;
  if (!sur) try {
    const r = await ghApi({}, undefined, true), o = r.ok && JSON.parse(await r.text());
    if (o && (meme ? o.maj > GH.vu : o.maj !== S.maj) && (o.log?.length || o.boosters?.length)) {
      ghRelier.sur = GH.depot;
      return `Ce dépôt contient ${meme ? 'une copie plus récente' : 'déjà la partie'} de ${o.nom || 'quelqu’un'}. Touche « Récupérer une partie » pour la reprendre, ou encore « ${avant.cle ? 'Enregistrer' : 'Relier cet iPad'} » pour la remplacer.`;
    }
  } catch (e) { if (!(e instanceof SyntaxError)) return ghErreur(e); }
  return ghEnvoyer(0, sur);
}
// Ne pas effacer sans demander ce qui n'est pas encore dans la copie
function ghReprendre(avant) {
  if (S.log.length && (avant.du || !avant.cle) && !ghReprendre.sur) {
    ghReprendre.sur = true;
    return 'Cet iPad a des activités qui ne sont pas dans la copie. Touche encore « Récupérer une partie » pour les remplacer.';
  }
  ghReprendre.sur = false;
  return ghLire();
}
// Copie automatique : après chaque action, et dès que possible si elle n'a pas pu partir
let ghCours = null;
function ghAuto() {
  // Une partie toute neuve ne remplace pas la sauvegarde
  if (!GH.cle || !GH.du || ghCours || !S.log.length && !S.boosters.length) return;
  ghCours = ghEnvoyer().then(ko => { ghCours = null; if (GH.du && !ko) sauver.t = setTimeout(ghAuto, 3000); });
}
addEventListener('online', ghAuto);
document.addEventListener('visibilitychange', ghAuto);
async function ghEnvoyer(essai, force) {
  let ko = '';
  const copie = plus => JSON.stringify({ ...S, code: '', ...plus }), partie = copie(), envoi = copie({ bilan: pourParents() });
  try {
    const v = await ghApi();
    if (!v.ok && v.status !== 404) throw v.status;
    let { sha, content } = v.ok ? await v.json() : {};
    if (content) content = atob(content);
    // Au-delà de 1 Mo, l'API ne donne plus le contenu
    else if (sha && !force) {
      const b = await ghApi({}, undefined, true);
      if (!b.ok) throw b.status;
      content = await b.text();
    }
    // Un iPad revenu en arrière ne remplace pas une copie plus récente que la dernière qu'il a envoyée
    if (!force && +content?.match(/"maj": ?(\d+)/)?.[1] > GH.vu) throw 'vieux';
    GH.vu = Math.max(GH.vu || 0, S.maj); ghGarder();
    const r = await ghApi({ method: 'PUT', body: JSON.stringify({ message: 'Sauvegarde', sha, content: btoa(Array.from(new TextEncoder().encode(envoi), o => String.fromCharCode(o)).join('')) }) });
    if (r.status === 409 && !essai) { await new Promise(o => setTimeout(o, 1500)); return ghEnvoyer(1, force); }
    if (!r.ok) throw r.status;
    GH.du = partie !== copie();
    GH.b = BILAN;
    GH.etat = `Dernière copie GitHub : ${new Date().toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}`;
  } catch (e) { GH.etat = ko = ghErreur(e); }
  GH.ko = !!ko;
  ghGarder();
  return ko;
}
async function ghLire() {
  let ko = '';
  try {
    const r = await ghApi({}, undefined, true);
    if (!r.ok) throw r.status;
    const t = await r.text();
    charger(t);
    GH.etat = 'Partie récupérée depuis GitHub';
    GH.vu = Math.max(S.maj, JSON.parse(t).maj || 0);
  } catch (e) { ko = e === 404 ? 'Aucune partie trouvée : vérifie le dépôt et la clé.' : e === 0 || e instanceof SyntaxError ? 'La sauvegarde est illisible.' : ghErreur(e); }
  GH.ko = false;
  if (!ko) ghGarder();
  return ko;
}

/* ---------- Démarrage ---------- */
recues().forEach(e => prefConnue(e.c));
reprendre();
// Un exercice que l'iPad a fermé en route : noté une seule fois, sans fête
if (S.exo) {
  const [a, s, j] = Array.isArray(S.exo) ? S.exo : [];
  S.exo = null;
  if (Number.isInteger(a) && ACTIVITES[a] && !A_LA_MAIN.includes(a) && Number.isFinite(s) && s >= 1 && s <= 3600 && jourVrai(j, -60, 0)) noteExo(a, s, j, 1), GAIN = { ev: [], pts: 0 };
  else sauver();
}
S.nom ? S.chrono && !S.chrono.f ? route() : debute() && !S.chrono ? depart() : carte() : accueil();
// Images préparées d'avance, trois à la fois, après l'écran de départ : les plus utiles d'abord
const PRE = [], AVANT = [...new Set([CIEL[moment()], ...['bg_' + ILES[Math.min(7, Math.floor(S.boss / 6))].fond, 'garde' + S.av, ...ILES.filter(o => o.type === creature(rendezVous(calcul().xp)?.b)?.type).map(o => 'bg_' + o.fond), 'bg_plage', 'bg_brume', 'bg_mer', 'bg_cabine', 'pincette', 'booster', 'c_dos', 'bateau', 'cadeau', 'coffre', 'rouille', 'balise', 'bg_large', 'bg_grotte', 'bg_fort'], ...ILES.map(o => 'bg_' + o.fond), ...Object.keys(TYPES).map(t => 'c_' + t), ...CREATURES.flatMap(c => [1, 2, 3].map(k => c.id + k)), ...Object.keys(OBJETS)])];
async function preparer() {
  while (AVANT.length) await new Promise(f => { const i = new Image(); i.onload = i.onerror = f; i.src = src(AVANT.shift()); PRE.push(i); });
}
navigator.storage?.persist?.().catch(() => {});
addEventListener('load', async () => {
  const sw = () => navigator.serviceWorker?.register('sw.js').catch(() => {});
  if (navigator.serviceWorker?.controller) sw();
  await Promise.all([preparer(), preparer(), preparer()]);
  if (!navigator.serviceWorker?.controller) sw();
});
const revoir = () => { if ($('.a-pref') && !$('.voile')) album(VU); };
prefOuvrir().then(() => { revoir(); return prefSync(); }).then(revoir);
if (GH.b !== BILAN) GH.du = true;
ghAuto();
