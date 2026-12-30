/* ---------- Les demandes de la page parents : parents.json, lu et jamais écrit ---------- */
const jourVrai = (j, a, b) => typeof j === 'string' && estJour(j) && iso(date(j)) === j && j >= jour(a) && j <= jour(b);
const minutes = m => Number.isInteger(m) && m > 0 && m <= SORTIE_MAX;
const texte = (t, n) => typeof t === 'string' ? t.trim().slice(0, n) : '';
const FAIRE = {
  sortie({ id, j, a, m }) {
    if (Number.isInteger(a) && ACTIVITES[a] && minutes(m) && jourVrai(j, -60, 1) && !S.log.some(e => e.id === id)) S.log.push({ id, j, a, m, r: -1, x: S.max, ami: S.ami, o: 'parent' });
  },
  duree({ l, m }) { if (minutes(m)) changeDuree(l, m); },
  retrait({ l }) { S.log = S.log.filter(e => e.id !== l); },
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
document.addEventListener('DOMContentLoaded', () => lireOrdres(1));
document.addEventListener('visibilitychange', () => lireOrdres(1));
addEventListener('online', () => lireOrdres(1));
setInterval(lireOrdres, 3e5, 1);
