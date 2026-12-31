/* ---------- Les demandes de la page parents : parents.json, lu et jamais écrit ---------- */
const jourVrai = (j, a, b) => typeof j === 'string' && estJour(j) && iso(date(j)) === j && j >= jour(a) && j <= jour(b);
const minutes = m => Number.isInteger(m) && m > 0 && m <= SORTIE_MAX;
const texte = (t, n) => typeof t === 'string' ? t.trim().slice(0, n) : '';
// La ligne des exercices change de numéro à chaque ajout, pas de début
const actuelle = (l, d) => S.log.find(e => e.id === l || d && e.o === 'exos' && e.d === d)?.id;
const FAIRE = {
  sortie({ id, j, a, m }) {
    if (Number.isInteger(a) && ACTIVITES[a] && minutes(m) && jourVrai(j, -60, 1) && !S.log.some(e => e.id === id)) S.log.push({ id, j, a, m, r: -1, x: S.max, ami: S.ami, o: 'parent' });
  },
  duree({ l, m, d }) { if (minutes(m)) changeDuree(actuelle(l, d), m); },
  retrait({ l, d }) { const id = actuelle(l, d); S.log = S.log.filter(e => e.id !== id); },
  mot({ id, m, de, b }) { if (texte(m, LONG_MOT)) S.mots.push({ t: id, m: texte(m, LONG_MOT), de: texte(de, LONG_NOM), ...(b === true && { b: 1 }) }); },
  remis({ i }) { if (dus().includes(i)) S.remis.push(i); },
  cours({ l }) { if (Array.isArray(l) && bonsCours(l).length === l.length) S.cours = bonsCours(l); },
  vacances({ v }) { if (typeof v === 'boolean') S.vacances = v; },
  saut({ a, d, s }) { if (s === '' || jourVrai(s, 0, 6)) S.cours.filter(c => c.a === a && c.d === d).forEach(c => { c.s = s; }); }
};
const surCarte = () => $('#monde') && !$('.voile') && $('#menu').hidden;
let LU = 0;
// Seulement sur la carte des îles ; sinon, ce sera au retour sur la carte
async function lireOrdres(vite) {
  if (vite) LU = 0;
  if (!GH.cle || document.hidden || Date.now() - LU < 6e4 || !surCarte()) return;
  LU = Date.now();
  const g = GH;
  let l;
  try {
    const r = await ghApi({}, 'parents.json', true);
    l = r.ok && JSON.parse(await r.text()).ordres;
  } catch {}
  if (!Array.isArray(l) || g !== GH) return;
  if (!surCarte()) { LU = 0; return; }
  const av = calcul().total, la = new Set(l.map(o => o?.id)), n = S.ordres.length;
  for (const o of l) {
    if (!Number.isSafeInteger(o?.id) || S.ordres.includes(o.id)) continue;
    S.ordres.push(o.id);
    if (o.id > 16e11 && o.id < Date.now() + 1728e5 && Object.hasOwn(FAIRE, o.t)) FAIRE[o.t](o);
  }
  if (S.ordres.length === n) return;
  S.ordres = S.ordres.filter((id, i, t) => la.has(id) || i >= t.length - 200);
  sauver();
  const pts = calcul().total - av;
  carte(pts > 0 ? `+${pts} point${s_(pts)}. Un parent l’a noté. J’ai vérifié avec les deux pinces.` : '');
}

/* ---------- Le résumé pour la page parents, ajouté à la copie envoyée ---------- */
const BILAN = 1; // à augmenter quand le résumé change : l'iPad le renverra tout seul
function resumeParents() {
  const C = calcul(), lus = S.lus.length, but = 2 * Math.floor(lus / 2) + 2, l = faites().sort((a, b) => a.j.localeCompare(b.j) || a.id - b.id), pts = {}, fetes = [];
  for (const [j, p] of [...Object.entries(C.parJour), ...S.defis.map(d => [d.j, DEFI])]) if (j >= jour(-13)) pts[j] = (pts[j] || 0) + p;
  const jours = range(l, e => e.j), semaines = range(l, e => semaineDe(e.j));
  if (Object.keys(semaines).length > 1) { const [, m, x] = plusGros(semaines); fetes.push({ k: 'semaine', m, j: x.at(-1).j }); }
  if (Object.keys(jours).length > 2) { const [j, m] = plusGros(jours); fetes.push({ k: 'jour', m, j }); }
  ACTIVITES.forEach((_, a) => {
    const n = niveau(temps(a));
    let t = 0;
    if (n >= 0) fetes.push({ k: 'blason', a, n, j: l.find(e => e.a === a && (t += e.m) >= NIVEAUX[n].h * 60).j });
  });
  for (const e of Object.values(longues(S.log))) {
    const av = longues(S.log.filter(x => x.id < e.id))[e.a]?.m || 0;
    if (av || e.m >= 10) fetes.push({ k: 'seance', a: e.a, m: e.m, av, j: e.j });
  }
  TESTS.forEach((_, t) => {
    const x = essais(t), n = Math.max(...x.map(e => e.n));
    if (x.length) fetes.push({ k: 'test', t, n, de: x[0].n, nb: x.length, j: x.find(e => e.n === n).j });
  });
  // but : le chapitre qui donne la prochaine vraie récompense ; reste, boss, lire : ce qui l'en sépare
  return { chap: Math.min(C.ouverts, CHAPITRES.length), part: +C.part.toFixed(2), but, fini: but > CHAPITRES.length, reste: Math.max(0, Math.ceil((but - 1) * S.pas - C.voyage)), boss: Math.max(0, 2 * (but - 1) - S.boss), mur: C.bloque ? boss().nom : '', lire: Math.max(0, Math.min(but, C.ouverts) - lus), pts, fetes };
}
// La copie part même si le résumé échoue
function pourParents() { try { return resumeParents(); } catch {} }

document.addEventListener('DOMContentLoaded', () => lireOrdres(1));
document.addEventListener('visibilitychange', () => lireOrdres(1));
addEventListener('online', () => lireOrdres(1));
setInterval(lireOrdres, 3e5, 1);
