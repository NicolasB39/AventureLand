const typo = t => t.replace(/ (?=[?!:;»])|(?<=«) /g, '\u00a0');
const LONGS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], SEMAINE_ = [1, 2, 3, 4, 5, 6, 0];
const leJour = d => `${d.getDate() === 1 ? '1er' : d.getDate()} ${d.toLocaleDateString('fr-FR', { month: 'long' })}`;
const quand = j => j === jour() ? 'Aujourd’hui' : j === jour(-1) ? 'Hier' : j > jour(-7) ? LONGS[date(j).getDay()] : 'Le ' + leJour(date(j));
const liste = t => Array.isArray(t) ? t : [];
const icone = (a, l) => `<img src="../img/t_${ACTIVITES[a].type}.webp" alt="" width="${l}" height="${l}">`;

/* ---------- Ce que le téléphone garde ---------- */
// S : dernière sauvegarde de l'iPad ; ordres : demandes en attente ; mot, de, b : bouteille pas encore partie ; cours : réglages pas encore envoyés
const CLE = 'gardiens8iles-parents', RIEN = { depot: '', cle: '', S: null, ordres: [], id: 0, mot: '', de: '', b: false, cours: null, vu: [] };
let P = { ...RIEN };
try { P = { ...P, ...JSON.parse(localStorage[CLE] || '{}') }; } catch {}
const garder = () => { try { localStorage[CLE] = JSON.stringify(P); } catch {} };
const VIERGE = { maj: 0, max: 1e9, cadeau: '', lus: 0, remis: [], vacances: false, cours: [], ordres: [], log: [], mots: [], bilan: null, defis: [] };
const sauvegarde = () => ({ ...VIERGE, ...P.S });
const bonJour = j => typeof j === 'string' && /^\d{4}-\d\d-\d\d$/.test(j), bonne = a => Number.isInteger(a) && !!ACTIVITES[a];
const bonCours = c => bonne(c?.a) && Number.isInteger(c.d) && !!LONGS[c.d] && Number.isInteger(c.m) && c.m > 0;
// Sa réponse à la question de Pincette
const DIT = { avant: 'c’était avant', encore: 'j’en ai fait encore' };
const propre = o => ({
  maj: +o.maj || 0, max: +o.max || 1e9, cadeau: String(o.cadeau || ''), lus: liste(o.lus).length, remis: liste(o.remis), vacances: o.vacances === true, ordres: liste(o.ordres), mots: lisMots(o.mots), bilan: lisBilan(o.bilan),
  cours: liste(o.cours).filter(bonCours).map(({ a, m, d, s }) => ({ a, m, d, s: String(s || '') })),
  log: liste(o.log).filter(e => Number.isSafeInteger(e?.id) && bonne(e.a) && Number.isInteger(e.m) && e.m > 0 && bonJour(e.j)).map(({ id, j, a, m, r, o, p, x, d, q, s }) => ({ id, j, a, m, r, o, ...(p >= 0 && { p: +p }), ...(Object.keys(DIT).includes(q) && { q }), x: +x || 0, ...(s > 0 && { s: +s }), ...debut(d, id) })),
  defis: liste(o.defis).filter(d => bonJour(d?.j)).map(({ j, b, d }) => ({ j, ...(b && { b: 1 }), ...(typeof d === 'string' && d && { d: d.slice(0, 60) }) }))
});

/* ---------- GitHub : gardiens.json se lit, parents.json se lit et s'écrit ---------- */
const api = (f, o, brut) => fetch(`https://api.github.com/repos/${P.depot}/contents/${f}`, { ...o, cache: 'no-store', signal: AbortSignal.timeout?.(2e4), headers: { Authorization: 'Bearer ' + P.cle, Accept: `application/vnd.github${brut ? '.raw' : ''}+json` } });
let BRUT = [], SHA; // le contenu de parents.json, et sa version
async function lireFile() {
  const r = await api('parents.json');
  if (!r.ok && r.status !== 404) throw r.status;
  BRUT = []; SHA = undefined;
  if (!r.ok) return false;
  const f = await r.json();
  SHA = f.sha;
  try { BRUT = liste(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(f.content), c => c.charCodeAt(0)))).ordres); } catch {}
  return true;
}
async function lire() {
  const r = await api('gardiens.json', {}, true);
  if (!r.ok && r.status !== 404) throw r.status;
  const t = r.ok && await r.text(), la = await lireFile();
  if (!t && !la) throw 404;
  P.S = t ? propre(JSON.parse(t)) : null;
  P.ordres = attente(BRUT);
  garder();
}
// Les demandes que l'iPad n'a pas encore appliquées
const attente = (l = P.ordres) => l.filter(o => Number.isSafeInteger(o?.id) && !sauvegarde().ordres.includes(o.id));
async function poser(l) {
  const r = await api('parents.json', { method: 'PUT', body: JSON.stringify({ message: 'Demandes des parents', sha: SHA, content: btoa(Array.from(new TextEncoder().encode(JSON.stringify({ ordres: l }, null, 1)), o => String.fromCharCode(o)).join('')) }) });
  if (r.ok) BRUT = l;
  return r;
}
// Lectures et écritures passent l'une après l'autre
let FILE = Promise.resolve();
const enFile = f => { const p = FILE.then(f); FILE = p.catch(() => {}); return p; };
// f reçoit les demandes en attente et rend la nouvelle liste ; en cas de conflit, on relit et on recommence
const envoyer = f => enFile(async () => {
  await lire();
  for (let i = 0; ; i++) {
    const l = f(attente(BRUT));
    if (JSON.stringify(l) === JSON.stringify(BRUT)) return;
    const r = await poser(l);
    if (r.ok) { P.ordres = l; return garder(); }
    if (![409, 422].includes(r.status) || i > 4) throw r.status;
    await new Promise(o => setTimeout(o, 300 * 2 ** i * (1 + Math.random())));
    await lireFile();
  }
});
const erreur = e => ({
  401: 'Clé refusée : elle est mal copiée, supprimée ou expirée.',
  403: 'Cette clé ne peut pas écrire : mets « Contents » sur « Read and write ».',
  404: 'Dépôt introuvable : vérifie son nom, et que la clé est bien faite pour ce dépôt.',
  409: 'L’iPad écrit en même temps. Réessaie dans un instant.'
})[e] || (typeof e === 'number' ? `GitHub ne répond pas bien (erreur ${e}). Réessaie.` : e instanceof SyntaxError ? 'La sauvegarde de l’iPad est illisible pour l’instant.' : 'Pas de réseau. Rien n’est perdu, réessaie quand il revient.');
const dis = (t, ms) => { $('#info').textContent = typo(t); clearTimeout(dis.t); if (ms) dis.t = setTimeout(dis, ms, ''); };

let OCCUPE = false, LUE = false;
async function fais(f, fin) {
  if (OCCUPE) return;
  OCCUPE = true; dis('Envoi…'); peindre();
  try { await envoyer(f); dis(''); fin?.(); garder(); } catch (e) { dis(erreur(e)); }
  OCCUPE = false; peindre();
}
async function actualiser(clic) {
  if (!P.cle || document.hidden) return;
  if (clic) dis('Je regarde…');
  if (P.cours) return envoieCours();
  try { await enFile(lire); LUE = true; dis(clic ? 'C’est à jour.' : '', 2500); } catch (e) { dis(erreur(e)); }
  // Pas pendant qu'on écrit
  if (!/INPUT|TEXTAREA/.test(document.activeElement.tagName)) peindre();
}
const nouvelId = () => P.id = Math.max(Date.now(), P.id + 1);

/* ---------- Les demandes ---------- */
// Une ligne ajoutée d'ici porte le numéro de sa demande : on peut la corriger ou la retirer sans savoir si elle est arrivée
const debutDe = l => sauvegarde().log.find(e => e.id === l)?.d;
const corrige = (l, m, d = debutDe(l)) => fais(t => [...t.filter(o => o.t !== 'duree' || o.l !== l), { id: nouvelId(), t: 'duree', l, m, d }], () => { OUVERT = 0; });
const retire = (l, fin = () => { OUVERT = 0; }, d = debutDe(l)) => fais(t => [...t.filter(o => o.id !== l && o.l !== l), { id: nouvelId(), t: 'retrait', l, d }], fin);
const annule = (id, fin) => fais(t => t.filter(o => o.id !== id), fin);
const remettre = i => fais(t => t.some(o => o.t === 'remis' && o.i === i) ? t : [...t, { id: nouvelId(), t: 'remis', i }]);
// Le journal de l'iPad, avec les demandes en attente
function journal() {
  const log = sauvegarde().log.map(e => ({ ...e }));
  for (const o of attente()) {
    const e = log.find(e => e.id === o.l || o.d && e.o === 'exos' && e.d === o.d);
    if (o.t === 'sortie' && bonne(o.a) && Number.isInteger(o.m) && o.m > 0 && bonJour(o.j)) log.push({ id: o.id, j: o.j, a: o.a, m: o.m, o: 'parent', att: 'sortie' });
    if (o.t === 'duree' && e && Number.isInteger(o.m) && o.m > 0) { e.m = o.m; e.att ||= 'duree'; e.ordre = o.id; delete e.p; delete e.q; delete e.s; }
    if (o.t === 'retrait' && e) { e.att = 'retrait'; e.ordre = o.id; }
  }
  return log.sort((a, b) => b.j.localeCompare(a.j) || b.id - a.id);
}
const encore = l => l.filter(e => e.att !== 'retrait');
// Comme dans le jeu : le maximum du jour s'applique
function pointsDe(a, m, j) {
  const { max } = sauvegarde();
  let t = 0;
  for (const e of encore(journal()).filter(e => e.j === j).reverse()) t += ptsLigne(e, t, max);
  return ptsLigne({ a, m }, t, max);
}

/* ---------- Affichage ---------- */
let ONGLET = 'semaine', SEM = 0, JOUR = -1, OUVERT = 0, GROUPE = 0, MIN = 0, REGLE = false;
let AJ = { a: 3, j: 0, m: 60 }, NOTE = null, PARTIE = null, CHOIX = false;
const TRAIT = 'fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
const ONGLETS_P = { semaine: ['Semaine', 'M4 20V11M10 20V4M16 20v-6M22 20H2'], progres: ['Progrès', 'M12 3l2.700 5.800 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.800z'], ajouter: ['Ajouter', 'M12 7.500v9M7.500 12h9M21.500 12a9.500 9.500 0 1 1-19 0a9.500 9.500 0 1 1 19 0'], mot: ['Un mot', 'M3 5.500h18v13H3zM3 6l9 7 9-7'], cours: ['Ses cours', 'M3 5h18v16H3zM3 10h18M8 2.500V7M16 2.500V7'] };
const EN_ROUTE = '<span class="route">En route vers l’iPad</span>';
const enRoute = l => l.every(e => e.att === 'retrait') ? EN_ROUTE.replace('En', 'Retrait en') : l.some(e => e.att) ? EN_ROUTE : '';
const tete = (t, s) => `<header class="tete"><h1>${t}</h1><p>${s}</p></header>`;
const choix = (on, clic, h, plus = '') => `<button class="choix" aria-pressed="${!!on}" onclick="${clic}" ${plus}>${h}</button>`;
const plusMoins = (n, clic, temps, cl = '') => `<button class="rond ${cl}" onclick="${clic(-n)}" aria-label="${n} minutes de moins">−</button>${temps}<button class="rond ${cl}" onclick="${clic(n)}" aria-label="${n} minutes de plus">+</button>`;
const ORDRE = [3, 2, 4, 6, 0, 1, 5, 7];
const borne = (m, a, z) => Math.max(a, Math.min(z, m));

function peindre() {
  const la = document.activeElement?.getAttribute('onclick'), haut = $('main')?.scrollTop, meme = $('#page').dataset.o === ONGLET;
  const h = !P.cle || REGLE ? liaison() : ({ semaine, progres, ajouter, mot, cours })[ONGLET]();
  $('#page').innerHTML = typo(h); $('#page').dataset.o = ONGLET;
  $('#nav').innerHTML = !P.cle || REGLE ? '' : Object.entries(ONGLETS_P).map(([k, [n, d]]) => `<button ${k === ONGLET ? 'aria-current="page"' : ''} onclick="va('${k}')"><svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.200" ${TRAIT}><path d="${d}"/></svg>${n}</button>`).join('');
  if ($('#mot')) { $('#mot').value = P.mot; $('#de').value = P.de; }
  if (OCCUPE) $('#page').querySelectorAll('button').forEach(b => { b.disabled = true; });
  if (meme && haut) $('main').scrollTop = haut;
  if (la) [...document.querySelectorAll('[onclick]')].find(b => b.getAttribute('onclick') === la)?.focus({ preventScroll: true });
}
function va(o) { ONGLET = o; OUVERT = 0; NOTE = PARTIE = null; PROPOSE = null; CHOIX = false; $('#page').dataset.o = ''; if (!P.cours) dis(''); peindre(); }

/* ---------- Sa semaine ---------- */
const PAR = { chrono: 'Chronomètre', cours: 'Cours', memoire: 'De mémoire', exos: 'Exercices du jeu', parent: 'Ajouté par toi' };
const REGULIER = n => !n ? 'le bateau<br>est à l’ancre' : `en ${n} jour${s_(n)},<br>${n > 3 ? 'et c’est régulier' : n > 1 ? 'que du bon' : 'et ça compte'}`;
// Trois assauts font un boss ; un combat étalé sur plusieurs jours montre les siens chaque jour
function comptes(l) {
  const b = l.filter(d => d.b).length, n = l.length - b, a = b % 3;
  return [n && `${n} défi${s_(n)}`, b > 2 && `${Math.floor(b / 3)} boss`, a && `${a} assaut${s_(a)}`].filter(Boolean);
}
const ETOILE = `<svg width="42" height="42" viewBox="0 0 24 24" fill="#FFDE8E" stroke="#3B2436" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="${ONGLETS_P.progres[1]}"/></svg>`;
function ligneDefis(l, plus) {
  const noms = [...new Set(l.map(d => d.d).filter(Boolean))];
  return `<div class="ligne row defis">${ETOILE}<span class="plein"><b style="display:block">Défis</b>${noms.map(n => `<span class="gris">${esc(n)}</span>`).join('')}</span><span class="f">${plus ? '+ ' : ''}${comptes(l).join('<br>')}</span></div>`;
}
const heure = t => { const d = new Date(t); return `${d.getHours()}\u00a0h\u00a0${String(d.getMinutes()).padStart(2, '0')}`; };
function recu() {
  const m = sauvegarde().maj;
  if (!m) return '';
  const d = new Date(m);
  return `Reçu de l’iPad ${quand(iso(d)).toLowerCase()} à ${heure(d)}`;
}
// Bien plus de minutes notées que de temps écoulé (au moins 4 lignes après la première, 30 minutes de trop) : la plus grosse fenêtre du jour. Rien ne part du téléphone
function aVerifier(l, j) {
  const t = encore(l).filter(e => e.j === j && e.o !== 'cours' && e.o !== 'parent' && iso(new Date(e.id)) === j).sort((a, b) => a.id - b.id), vu = Math.max(0, ...P.vu.filter(v => v.j === j).map(v => v.id));
  let w;
  for (let i = 0; i < t.length; i++) for (let k = i + 1, n = 0; k < t.length; k++) {
    n += t[k].m;
    const e = (t[k].id - t[i].id) / 6e4;
    if (k - i >= 4 && n - e >= 30 && t[k].id > vu && !(w && n - e <= w.n - w.e)) w = { j, a: t[i].id, z: t[k].id, n, e };
  }
  return w;
}
const carteVerif = w => `<section class="col carte"><h2 style="font-size:21px">À vérifier</h2><p>${court(w.j)}, de ${heure(w.a)} à ${heure(w.z)} : ${w.n} min notées en ${Math.round(w.e)} min. Elle a pu noter après coup. Parles-en avec elle, ou corrige une ligne dans la liste.</p><button class="clair" onclick="cestBon('${w.j}',${w.z})">C’est bon</button></section>`;
function cestBon(j, id) { P.vu = [...P.vu, { j, id }].slice(-30); garder(); peindre(); }
const septJours = l => SEMAINE_.map((_, i) => plusJours(l, i));
function semaine() {
  const js = septJours(plusJours(semaineDe(jour()), 7 * SEM));
  const tout = journal(), log = tout.filter(e => js.includes(e.j)), som = l => somme(encore(l));
  const mins = js.map(j => som(log.filter(e => e.j === j))), haut = Math.max(90, ...mins), vues = JOUR < 0 ? log : log.filter(e => e.j === js[JOUR]);
  const s = sauvegarde(), defis = s.defis.filter(d => js.includes(d.j)), total = comptes(defis), faits = js.map(j => comptes(defis.filter(d => d.j === j))), remis = attente().filter(o => o.t === 'remis'), dus = Array.from({ length: Math.floor(s.lus / 2) }, (_, k) => k).filter(k => !s.remis.includes(k));
  const fleche = (n, ok, t, d) => `<button class="fleche" ${ok ? '' : 'disabled'} onclick="SEM+=${n};JOUR=-1;OUVERT=0;peindre()" aria-label="${t}"><svg width="22" height="22" viewBox="0 0 24 24" stroke="#FFF6DE" stroke-width="3" ${TRAIT}><path d="${d}"/></svg></button>`;
  return `<main><header class="une ${total.length ? 'avec' : ''}"><img src="../img/bg_large.webp" alt="">
    <div class="row" style="justify-content:space-between">${fleche(-1, [...tout, ...s.defis].some(e => e.j < js[0]), 'Semaine précédente', 'M15 5l-7 7 7 7')}<span class="quand">Semaine du ${leJour(date(js[0]))}</span>${fleche(1, SEM < 0, 'Semaine suivante', 'M9 5l7 7-7 7')}</div>
    <div class="row total">${total.length && !som(log) ? `<h1 class="seuls">${total.join('<br>')}</h1>` : `<div><h1>${duree(som(log))}</h1>${total.length ? `<b>+ ${total.join(', ')}</b>` : ''}</div>`}<p>${REGULIER(js.filter((_, i) => mins[i] || faits[i].length).length)}</p></div>
    <div class="barres">${js.map((j, i) => `<button class="${j === jour() ? 'auj' : ''}" aria-pressed="${JOUR === i}" aria-label="${LONGS[SEMAINE_[i]]}, ${[mins[i] && duree(mins[i]), ...faits[i]].filter(Boolean).join(', ') || 'rien de noté'}" onclick="JOUR=JOUR===${i}?-1:${i};OUVERT=0;peindre()"><small>${mins[i] ? duree(mins[i]) : j > jour() || faits[i].length ? '' : '–'}</small><i style="height:${mins[i] ? 8 + 78 * mins[i] / haut : 4}px"></i>${LONGS[SEMAINE_[i]].slice(0, 3)}${total.length ? `<small class="nbd">${faits[i].length && mins[i] && !/assauts/.test(faits[i][0]) ? '+\u202f' : ''}${faits[i].map(t => t.replace(' ', '\u00a0')).join('<br>')}</small>` : ''}</button>`).join('')}</div></header>
  <div class="col dessous">
    ${P.S ? '' : LUE ? '<section class="col carte"><h2 style="font-size:21px">C’est relié !</h2><p>L’iPad n’a encore rien envoyé. Sur l’iPad : Espace parent, puis « Relier un dépôt GitHub », avec ce même dépôt.</p></section>' : ''}
    ${dus.map(i => { const o = remis.find(o => o.i === i); return `<section class="row cadeau"><img class="pack" src="../img/booster.webp" alt=""><div class="plein"><h2>${esc(s.cadeau || 'Un booster')}</h2><p style="margin-top:3px">${o ? 'C’est noté' : 'À lui donner'}</p>${o ? EN_ROUTE : ''}</div><button class="clair" onclick="${o ? `annule(${o.id})` : `remettre(${i})`}">${o ? 'Annuler' : 'C’est fait'}</button></section>`; }).join('')}
    ${js.map(j => aVerifier(log, j)).filter(Boolean).reverse().map(carteVerif).join('')}
    ${SEM ? '' : prochain(dus.length)}
    <div class="row" style="justify-content:space-between;min-height:44px"><h2 style="font-size:23px">Ce qu’elle a fait</h2>${JOUR < 0 ? '' : '<button class="lien" onclick="JOUR=-1;peindre()">Toute la semaine</button>'}</div>
    ${JOUR < 0 ? '' : frise(encore(vues), js[JOUR])}
    <div class="col" style="gap:8px">${js.map((j, i) => { const l = vues.filter(e => e.j === j), df = JOUR < 0 || JOUR === i ? defis.filter(d => d.j === j) : []; return l.length || df.length ? `<div class="row jourT"><h3>${[jour(), jour(-1)].includes(j) ? quand(j) : `${LONGS[date(j).getDay()]} ${date(j).getDate()}`}</h3>${l.length ? `<b class="f">${duree(mins[i])}</b>` : ''}</div>${groupes(l).map(g => g.length > 1 ? groupe(g) : ligne(g[0])).join('')}${df.length ? ligneDefis(df, l.length) : ''}` : ''; }).reverse().join('') || `<p class="gris">${JOUR < 0 && !SEM ? 'La semaine commence. Ses activités arriveront ici.' : 'Rien de noté. Les jours de repos comptent aussi.'}</p>`}</div>
    <div class="col" style="align-items:center;gap:8px;text-align:center"><p class="gris">${recu()}</p><div class="row" style="gap:10px;flex-wrap:wrap;justify-content:center"><button class="clair" onclick="actualiser(1)">Mettre à jour</button><button class="clair" onclick="REGLE=true;dis('');peindre()">Dépôt et clé</button></div></div>
    ${place()}
  </div></main>`;
}
const horaire = l => { const [a, z] = plage(l); return z ? `De ${a} à ${z}` : a ? `Noté à ${a}` : ''; };
const note = e => horaire([e]) || (datee(e.id) ? `Noté ${quand(iso(new Date(e.id))).toLowerCase()} à ${heure(e.id)}` : '');
// Fermé : le total ; ouvert : chaque ligne
// Les lignes en cours de retrait ne comptent plus, sauf si elles le sont toutes : le groupe s'estompe alors
function groupe(g) {
  const k = g[0].j + g[0].a, ouvert = GROUPE === k, reste = encore(g), l = reste.length ? reste : g;
  return `<div class="ligne groupe"><button class="row ${reste.length ? '' : 'ote'}" aria-expanded="${ouvert}" onclick="GROUPE=${ouvert ? 0 : `'${k}'`};OUVERT=0;peindre()">${icone(g[0].a, 42)}<span class="plein"><b style="display:block">${ACTIVITES[g[0].a].nom}</b><span class="gris">${l.length} fois</span><span class="gris">${horaire(l)}</span>${enRoute(g)}</span><span class="f">${duree(somme(l))}</span><svg class="chev" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" ${TRAIT}><path d="M5 9l7 7 7-7"/></svg></button>${ouvert ? g.map(e => ligne(e, 1)).join('') : ''}</div>`;
}
function ligne(e, sous) {
  const ouvert = OUVERT === e.id, m = ouvert ? MIN : e.m;
  const outils = e.att && e.att !== 'sortie' ? `<button class="clair plein" onclick="annule(${e.ordre},()=>{OUVERT=0})">${e.att === 'duree' ? 'Annuler la correction' : 'Ne plus la retirer'}</button>`
    : `${plusMoins(5, n => `MIN=borne(MIN+${n},1,SORTIE_MAX);peindre()`, '', 'p')}<button class="clair" onclick="retire(${e.id})">Retirer</button><button class="bleu" onclick="${m === e.m ? 'OUVERT=0;peindre()' : `corrige(${e.id},${m})`}">${m === e.m ? 'Fermer' : 'Corriger'}</button>`;
  return `<div class="ligne"><button class="row ${e.att === 'retrait' ? 'ote' : ''}" aria-expanded="${ouvert}" onclick="OUVERT=${ouvert ? 0 : e.id};MIN=${e.m};peindre()">${sous ? '' : icone(e.a, 42)}<span class="plein">${sous ? '' : `<b style="display:block">${ACTIVITES[e.a].nom}</b>`}${[Object.hasOwn(PAR, e.o) && PAR[e.o], note(e), e.q && `Elle a dit : ${DIT[e.q]}`].filter(Boolean).map(t => `<span class="gris">${t}</span>`).join('')}${enRoute([e])}</span><span class="f">${duree(m)}</span></button>${ouvert ? `<div class="row outils">${outils}</div>` : ''}</div>`;
}

/* ---------- La frise d'un jour ---------- */
// Minutes depuis minuit ; un chrono peut finir le lendemain
const minutesDe = (t, j) => { const d = new Date(t); return (iso(d) > j ? 1440 : 0) + d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60; };
// seg : où tombe chaque ligne, sûre ou, de mémoire, dans les trous juste avant l'heure où elle l'a notée ; trop : ce qui n'a pas trouvé de place, comme dans le jeu
function placer(l, j) {
  const t = l.filter(e => e.o !== 'cours' && e.o !== 'parent' && datee(e.id) && iso(new Date(e.o === 'chrono' ? e.id - e.m * 6e4 : e.id)) === j).sort((a, b) => a.id - b.id);
  const r = t.map((e, i) => {
    const z = minutesDe(e.id, j), x = { e, z, seg: [], garde: 0, trop: 0 };
    // Exercices repris plus tard : leur total n'a pas d'heure, seules la première et la dernière fois en ont une
    if (sure(e)) x.seg = e.d < e.id - (e.m + 1) * 6e4 ? [minutesDe(e.d, j), z].map(v => [v - 1, v]) : [[z - e.m, z]];
    else if (!e.q) { const { libre, de } = tempsLibre(t.slice(0, i), e.id), reste = Math.ceil(libre); Object.assign(x, { de, reste, garde: Math.min(e.m, libre), trop: e.m - reste }); }
    return x;
  }), murs = r.flatMap(x => x.seg);
  let c = Infinity;
  for (const x of [...r].reverse()) {
    if (x.garde) c = Math.min(c, x.z);
    while (x.garde > .01) {
      const dans = murs.find(w => w[0] < c - .01 && w[1] > c - .01);
      if (dans) { c = dans[0]; continue; }
      const bas = Math.max(c - x.garde, ...murs.map(w => w[1]).filter(v => v <= c - .01));
      x.seg.unshift([bas, c]); x.garde -= c - bas; c = bas;
    }
  }
  return r;
}
const MOTIFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries({ ...TEINTES, leg: '#6A5058' }).map(([k, c]) => `<pattern id="h_${k}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#FFF8E6"/><rect width="3.2" height="7" fill="${c}"/></pattern>`).join('')}</defs></svg>`;
const dessinF = (a, l, x, y) => `<image href="../img/t_${ACTIVITES[a].type}.webp" x="${x - l / 2}" y="${y}" width="${l}" height="${l}"/>`;
const apart = ({ e }, l, titre, dit) => `<div class="partF"><div class="row"><svg width="${l}" height="34" aria-hidden="true"><rect x="1.5" y="3.5" width="${l - 3}" height="27" rx="6" fill="#FFF8E6" stroke="#3B2436" stroke-width="2.5" stroke-dasharray="5 4"/>${dessinF(e.a, 22, l / 2, 6)}</svg><b>${titre}</b></div><p>${dit}</p></div>`;
function frise(l, j) {
  const t = placer(l, j), nom = e => nomCourt(ACTIVITES[e.a]), dur = m => duree(m).replaceAll(' ', '\u00a0'), total = l => groupes(l).map(g => `${nom(g[0])} ${dur(somme(g))}`).join(' ; '), blocs = t.flatMap(x => sure(x.e) ? x.seg.map(s => ({ ...x, seg: [s] })) : x.seg[0] ? [x] : []), tous = blocs.flatMap(x => x.seg);
  if (!tous.length) return '';
  const G = 40, L = borne($('#page').clientWidth - 64, 200, 556), K = (L - G - 2) / 60, B = 26, trait = 'stroke="#3B2436" stroke-width', fin = Math.max(...tous.map(s => s[1]));
  let h = '', vide = 0;
  for (let H = Math.floor((Math.min(...tous.map(s => s[0])) + .25) / 60); H * 60 < fin; H++) {
    const X = m => G + (m - H * 60) * K, hh = (H + 24) % 24, ici = blocs.map(x => ({ x, s: x.seg.map(([a, z]) => [Math.max(a, H * 60), Math.min(z, H * 60 + 60)]).filter(s => s[1] - s[0] > .25) })).filter(o => o.s.length);
    if (!ici.length) { vide++; continue; }
    if (vide) h += `<div class="videF"><b>${(H - vide + 24) % 24} h</b><span>rien de noté${vide > 1 ? ` jusqu’à ${hh} h` : ''}</span></div>`;
    vide = 0;
    // Le dessin va une seule fois, sur le plus grand morceau : dedans s'il y tient, sinon au-dessus
    const large = l => l.reduce((m, s) => s[1] - s[0] > m[1] - m[0] ? s : m), dessins = ici.filter(({ x }) => { const g = large(x.seg); return Math.floor((g[0] + g[1]) / 120) === H; }).map(({ x, s }) => { const [a, z] = large(s); return { a: x.e.a, c: (X(a) + X(z)) / 2, haut: (z - a) * K < 25 }; });
    const haut = dessins.filter(o => o.haut).sort((a, b) => a.c - b.c), P = Math.min(24, 60 * K / haut.length), tas = [];
    // Trop serrés, les dessins se poussent et restent centrés sur leurs blocs
    haut.forEach((o, i) => { let g = [o.c - i * P, 1]; while (tas.length && tas.at(-1)[0] * g[1] > g[0] * tas.at(-1)[1]) { const v = tas.pop(); g = [g[0] + v[0], g[1] + v[1]]; } tas.push(g); });
    tas.flatMap(([s, n]) => Array(n).fill(s / n)).forEach((p, i) => { haut[i].p = borne(p, G + P / 2, L - P / 2 - (haut.length - 1) * P) + i * P; });
    const tige = borne(Math.max(...haut.map(o => Math.abs(o.p - o.c))) / 4, 6, 18), y = haut.length ? 25 + tige : 3, doutes = ici.filter(({ x, s }) => x.trop >= 3 && s.at(-1)[1] === x.seg.at(-1)[1]).map(o => X(o.s.at(-1)[1])).filter((c, i, l) => !i || c - l[i - 1] > 18);
    h += `<svg viewBox="0 0 ${L} ${y + B + 2}"><text y="${y + 19}">${hh} h</text><rect x="${G}" y="${y}" width="${60 * K}" height="${B}" rx="5" fill="#EFE0BC"/>${[15, 30, 45].map(q => `<path d="M${G + q * K} ${y}v${B}" stroke="#C9AE78" stroke-width="1.5"/>`).join('')}
      ${haut.map(o => `<path d="M${o.p} ${y - tige + 1}L${o.c} ${y + 1}" ${trait}="2" stroke-linecap="round"/>`).join('')}${ici.flatMap(({ x, s }) => s.map(([a, z]) => { const w = (z - a) * K, k = ACTIVITES[x.e.a].type; return `<rect x="${X(a) + .7}" y="${y + 1}" width="${Math.max(3, w - 1.4)}" height="${B - 2}" rx="${w > 12 ? 4 : 1.5}" fill="${sure(x.e) ? TEINTES[k] : `url(#h_${k})`}" ${trait}="1.6"/>`; })).join('')}
      ${dessins.map(o => o.haut ? dessinF(o.a, P - 1, o.p, y - tige - P + 2) : `<circle cx="${o.c}" cy="${y + B / 2}" r="11.5" fill="#FFF8E6"/>${dessinF(o.a, 20, o.c, y + B / 2 - 10)}`).join('')}${doutes.map(c => `<circle cx="${c}" cy="${y}" r="9" fill="#FFDE8E" ${trait}="2"/><text x="${c}" y="${y + 5}" text-anchor="middle" style="font-size:14px">?</text>`).join('')}</svg>`;
  }
  const repris = t.filter(x => sure(x.e) && x.seg[1]).map(x => x.e), hors = l.filter(e => !t.some(x => x.e === e)), leg = (f, dit) => `<span><svg width="30" height="18" aria-hidden="true"><rect x="1" y="1" width="28" height="16" rx="4" fill="${f}" ${trait}="2"/></svg>${dit}</span>`;
  return `<section class="friseF">${MOTIFS}<h2>Quand elle a bougé</h2><div role="img" aria-label="Frise des heures : ${[[blocs.filter(x => sure(x.e)).length, 'par l’iPad'], [blocs.filter(x => !sure(x.e)).length, 'de mémoire']].filter(([n]) => n).map(([n, q]) => `${n} bloc${s_(n)} noté${s_(n)} ${q}`).join(', ')}. Les heures sont dans la liste plus bas."><div class="regleF">${[0, 15, 30, ...K > 3.4 ? [45] : []].map(q => `<i style="left:${100 * (G + q * K) / L}%">${q}</i>`).join('')}60 min</div>${h}</div>
    <div class="legF">${leg('#6A5058', 'Compté par l’iPad, à l’heure exacte')}${leg('url(#h_leg)', 'Noté de mémoire, heure à peu près')}</div>
    ${t.map(x => x.e.q ? apart(x, 44, `${nom(x.e)}, ${dur(x.e.m)}`, `Elle a dit : ${DIT[x.e.q]}.`) : x.trop >= 3 ? apart(x, borne(x.trop * K, 44, L / 3), `${dur(x.trop)} sans place <i>?</i>`, `${nom(x.e)}, ${dur(x.e.m)}, noté à ${heure(x.e.id)}. Temps libre depuis ${heure(x.de)} : à peu près ${dur(x.reste)}. C’était peut-être plus tôt.`) : '').join('')}
    ${repris.length ? `<p class="gris">En plusieurs fois : ${total(repris)}. Les traits fins montrent la première et la dernière.</p>` : ''}${hors.length ? `<p class="gris">Sans heure connue, hors de la frise : ${total(hors)}.</p>` : ''}</section>`;
}

/* ---------- Ajouter une sortie ---------- */
function ajouter() {
  const jours = [0, 1, 2, 3].map(i => i < 2 ? quand(jour(-i)) : LONGS[date(jour(-i)).getDay()]), pts = pointsDe(AJ.a, AJ.m, jour(-AJ.j)), t = tete('Ajouter une sortie', 'Pour les moments passés loin de l’iPad.');
  if (NOTE) return `${t}<main class="col fini"><img src="../img/t_${ACTIVITES[NOTE.a].type}.webp" alt="" width="104" height="104"><h2 style="font-size:34px">C’est noté !</h2><p style="font-size:19px"><b>${ACTIVITES[NOTE.a].nom}, ${quand(NOTE.j).toLowerCase()}, ${duree(NOTE.m)}</b></p><p style="font-size:17px;max-width:300px">${NOTE.pts ? `Ses ${NOTE.pts} points l’attendent. Elle les recevra en ouvrant le jeu.` : 'Elle la trouvera en ouvrant le jeu.'}</p>${EN_ROUTE}
    <div class="col" style="align-self:stretch;margin-top:18px;gap:10px"><button class="bleu" onclick="NOTE=null;peindre()">En ajouter une autre</button><button class="clair" style="min-height:52px" onclick="retire(NOTE.id,()=>{NOTE=null})">Annuler cet ajout</button></div></main>`;
  return `${t}<main class="col etale"><div class="acts">${ORDRE.map(i => choix(AJ.a === i, `AJ.a=${i};peindre()`, `${icone(i, 36)}<span>${ACTIVITES[i].nom}</span>`)).join('')}</div>
    <div class="col" style="gap:8px"><h2 style="font-size:20px">Quel jour ?</h2><div class="puces">${jours.map((n, i) => choix(AJ.j === i, `AJ.j=${i};peindre()`, n)).join('')}</div></div>
    <div class="col" style="gap:10px"><h2 style="font-size:20px">Combien de temps, à peu près ?</h2><div class="row temps">${plusMoins(15, n => `AJ.m=borne(AJ.m+${n},15,SORTIE_MAX);peindre()`, `<b class="f" aria-live="polite">${duree(AJ.m)}</b>`)}</div><div class="puces">${[30, 60, 90, 120, 180].map(m => choix(AJ.m === m, `AJ.m=${m};peindre()`, duree(m))).join('')}</div></div>
    <div class="col" style="gap:8px"><p style="text-align:center">${pts ? `Pour elle : <b>${pts} point${s_(pts)} d’énergie</b>` : 'Le plein de points est fait pour ce jour-là. Son temps comptera quand même.'}</p><button class="bleu" onclick="ajoute()">Ajouter</button></div></main>`;
}
function ajoute() {
  const o = { id: AJ.id ||= nouvelId(), t: 'sortie', j: jour(-AJ.j), a: AJ.a, m: AJ.m }, pts = pointsDe(o.a, o.m, o.j);
  fais(t => [...t.filter(x => x.id !== o.id), o], () => { NOTE = { ...o, pts }; AJ.id = 0; });
}

/* ---------- Un mot dans une bouteille ---------- */
const IDEES = ['Ce soir, c’est toi qui choisis le film.', 'Montre-moi ta meilleure botte.', 'J’ai pensé à toi à midi. C’est tout.'];
const FLACON = '<svg width="170" height="210" viewBox="0 0 170 210" role="img" aria-label="Une bouteille avec un mot dedans" stroke="#3B2436" stroke-width="5" stroke-linejoin="round"><g transform="rotate(16 85 105)"><path d="M68 44V20h34v24c0 16 26 20 26 44v84a16 16 0 0 1-16 16H58a16 16 0 0 1-16-16V88c0-24 26-28 26-44Z" fill="#BFE3DC"/><path d="M60 92h50v72H60z" fill="#FFF3D6"/><path d="M70 108h30M70 123h30M70 138h18" fill="none" stroke-width="4"/><path d="M71 6h28v20H71z" fill="#B98552"/></g></svg>';
function mot() {
  const t = `<img class="fond" src="../img/bg_large.webp" alt="">${tete('Une bouteille à la mer', 'Elle la trouvera sur la carte des îles.')}`;
  if (PARTIE) return `${t}<main class="col partie">${FLACON}<div class="col papier"><h2 style="font-size:26px">La bouteille est partie</h2><p style="font-size:17px">Elle trouvera ton mot${PARTIE.b ? ' et son booster' : ''} en ouvrant le jeu.</p></div><button class="bleu nuit" onclick="repeche(PARTIE.id)">Reprendre la bouteille</button><button class="clair" style="align-self:stretch;min-height:52px" onclick="PARTIE=null;peindre()">Écrire un autre mot</button></main>`;
  return `${t}<main class="col etale">${proposition()}
    <div class="col papier"><label for="mot"><b>Ton mot</b></label><textarea id="mot" maxlength="${LONG_MOT}" rows="4" placeholder="Quelques lignes, rien que pour elle." oninput="ecris()"></textarea><div class="row"><label for="de">Signé</label><input id="de" maxlength="${LONG_NOM}" placeholder="ton petit nom" autocomplete="off" oninput="ecris()"><span id="reste" class="gris">${P.mot.length}/${LONG_MOT}</span></div></div>
    <div class="col idees"><b>En panne d’idée ?</b>${IDEES.map((x, i) => `<button onclick="propose({mot:IDEES[${i}]})">${x}</button>`).join('')}</div>
    <button class="row glisse" aria-pressed="${P.b}" onclick="P.b=!P.b;garder();peindre()"><img class="pack p" src="../img/booster.webp" alt=""><span class="plein"><b>Y glisser un booster</b>${P.b ? 'Il sera dans la bouteille.' : 'Grande occasion'}</span><span class="case"><svg width="22" height="22" viewBox="0 0 24 24" stroke="#A8432F" stroke-width="4" ${TRAIT}><path d="M4 13l5 5L20 6"/></svg></span></button>
    <button class="bleu nuit" onclick="envoieMot()">Mettre à la mer</button>${bouteilles()}</main>`;
}
function ecris() { P.mot = $('#mot').value; P.de = $('#de').value; garder(); $('#reste').textContent = `${P.mot.length}/${LONG_MOT}`; }
function envoieMot() {
  if (!P.mot.trim()) { dis('Écris d’abord quelques mots.'); return $('#mot').focus(); }
  const o = { id: P.brouillon ||= nouvelId(), t: 'mot', m: P.mot.trim(), de: P.de.trim(), b: P.b };
  fais(t => [...t.filter(x => x.id !== o.id), o], () => { PARTIE = o; PROPOSE = null; Object.assign(P, { mot: '', b: false, brouillon: 0 }); });
}
function repeche(id) {
  const o = attente().find(o => o.id === id);
  annule(id, () => {
    PARTIE = null;
    if (sauvegarde().ordres.includes(id)) return dis('La bouteille est déjà sur l’iPad.');
    if (o) propose({ mot: o.m, de: o.de, b: o.b === true });
  });
}

/* ---------- Ses cours ---------- */
const DE_COURS = ['cours', 'vacances', 'saut'], saute = c => c.s >= jour();
const dimanche = () => jour((7 - new Date().getDay()) % 7);
function reglages() {
  if (P.cours) return P.cours;
  const c = { l: structuredClone(sauvegarde().cours), v: sauvegarde().vacances };
  for (const o of attente()) {
    if (o.t === 'cours') c.l = structuredClone(liste(o.l).filter(bonCours));
    if (o.t === 'vacances') c.v = o.v === true;
    if (o.t === 'saut') c.l.filter(x => x.a === o.a && x.d === o.d).forEach(x => { x.s = o.s; });
  }
  return c;
}
// Chaque réglage part tout seul, une seconde après le dernier toucher
function change(f) {
  P.cours = structuredClone(reglages()); f(P.cours); garder(); dis(''); peindre();
  clearTimeout(change.t); change.t = setTimeout(envoieCours, 1000);
}
async function envoieCours() {
  const c = P.cours;
  if (!c) return;
  try {
    await envoyer(t => {
      // Une demande d'avant est peut-être déjà sur l'iPad : alors on renvoie tout
      const s = sauvegarde(), deja = t.some(o => DE_COURS.includes(o.t)), nu = l => JSON.stringify(l.map(({ a, d, m }) => [a, d, m])), r = t.filter(o => !DE_COURS.includes(o.t));
      if (deja || c.v !== s.vacances) r.push({ id: nouvelId(), t: 'vacances', v: c.v });
      if (deja || nu(c.l) !== nu(s.cours)) r.push({ id: nouvelId(), t: 'cours', l: c.l.map(x => ({ a: x.a, m: x.m, d: x.d, ...(saute(x) && { s: x.s }) })) });
      else c.l.forEach((x, i) => { if (saute(x) !== saute(s.cours[i])) r.push({ id: nouvelId(), t: 'saut', a: x.a, d: x.d, s: saute(x) ? x.s : '' }); });
      return r;
    });
    if (P.cours === c) P.cours = null;
    LUE = true; garder(); dis('');
  } catch (e) { dis(erreur(e)); }
  if (!/INPUT|TEXTAREA/.test(document.activeElement.tagName)) peindre();
}
function cours() {
  const { l, v } = reglages(), route = !P.cours && attente().some(o => DE_COURS.includes(o.t)), t = tete(`Ses cours ${P.cours ? '<span class="route">Pas encore envoyé</span>' : route ? EN_ROUTE : ''}`, 'Elle les compte d’un seul toucher.');
  if (CHOIX) return `${t}<main class="col"><h2 style="font-size:20px">Quel cours ?</h2><div class="acts">${ORDRE.filter(i => A_LA_MAIN.includes(i)).map(i => `<button class="choix" onclick="CHOIX=false;change(c=>c.l.push({a:${i},m:60,d:new Date().getDay()}))">${icone(i, 36)}<span>${ACTIVITES[i].nom}</span></button>`).join('')}</div><button class="clair" onclick="CHOIX=false;peindre()">Annuler</button></main>`;
  return `${t}<main class="col ${v ? 'repos' : ''}" style="gap:12px"><button class="row vac" aria-pressed="${v}" onclick="change(c=>{c.v=!c.v})"><span class="plein"><span class="f">Vacances</span>${v ? 'Tous les cours sont en pause.' : 'Tout mettre en pause.'}</span><span class="rail"><i></i></span></button>
    ${l.map((c, i) => { const nom = ACTIVITES[c.a].nom, q = saute(c); return `<section class="col cours"><div class="row" style="gap:12px">${icone(c.a, 46)}<div class="plein"><h2 style="font-size:22px">${nom}</h2><p style="margin-top:3px">${v ? 'En pause' : q ? 'Pas de cours cette semaine' : 'Le ' + LONGS[c.d].toLowerCase()}</p></div><button class="croix" aria-label="Enlever le cours : ${nom}" onclick="change(c=>c.l.splice(${i},1))"><svg width="20" height="20" viewBox="0 0 24 24" stroke="#8E3323" stroke-width="3.500" ${TRAIT}><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>
      <div class="jours">${SEMAINE_.map(d => choix(c.d === d, `change(c=>{c.l[${i}].d=${d}})`, LONGS[d][0], `aria-label="${nom}, le ${LONGS[d].toLowerCase()}"`)).join('')}</div>
      <div class="row" style="gap:10px">${plusMoins(15, n => `change(c=>{c.l[${i}].m=borne(c.l[${i}].m+${n},30,120)})`, `<span class="f" style="flex:none;width:74px;text-align:center;font-size:21px;white-space:nowrap">${duree(c.m)}</span>`, 'p')}<button class="clair plein choix" style="border-color:var(--k);font-size:15px;padding:4px 8px" aria-pressed="${q}" onclick="change(c=>{c.l[${i}].s=${q ? `''` : 'dimanche()'}})">${q ? 'Remettre cette semaine' : 'Pas cette semaine'}</button></div></section>`; }).join('')}
    ${l.length < COURS_MAX ? '<button class="bleu" onclick="CHOIX=true;peindre()">Ajouter un cours</button>' : `<p style="text-align:center">${COURS_MAX} cours au plus.</p>`}
    ${P.cours ? '<button class="lien" onclick="envoieCours()">Envoyer maintenant</button>' : route ? '<button class="lien" onclick="fais(t=>t.filter(o=>!DE_COURS.includes(o.t)))">Annuler les changements en route</button>' : ''}<p class="gris" style="text-align:center">Un cours manqué ne lui est jamais signalé.</p></main>`;
}

/* ---------- Relier le dépôt ---------- */
function liaison() {
  return `<img class="fond" src="../img/bg_large.webp" alt=""><main class="col lier"><h1>${P.cle ? 'Dépôt et clé' : 'La page des parents'}</h1><p>${P.cle ? 'Tout reste dans ce téléphone.' : 'Sa semaine, ses cours, et de quoi lui écrire un mot. Il suffit de relier le dépôt privé de l’iPad.'}</p>
  ${P.cle ? '' : place()}<form class="col carte" onsubmit="event.preventDefault();relier()"><label>Dépôt<input id="depot" placeholder="moncompte/mon-depot" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" value="${esc(P.depot)}"></label>
  ${P.cle ? `<b style="color:#3F6B2E">Clé enregistrée (elle finit par ${esc(P.cle.slice(-4))})</b>` : ''}
  <label>${P.cle ? 'Changer de clé (vide : garder la même)' : 'Clé d’accès'}<span class="row" style="gap:8px"><input id="cle" type="password" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="github_pat_…"><button type="button" class="clair" style="min-height:50px" onclick="voir(this)">Voir</button></span></label>
  <p class="gris">La clé doit avoir le droit « Contents : Read and write », sur ce seul dépôt. Elle reste dans ce téléphone et ne part que vers GitHub. <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer">Créer une clé</a></p>
  <p id="ko" role="alert"></p><button class="bleu">${P.cle ? 'Enregistrer' : 'Relier'}</button>
  ${P.cle ? `<div class="row" style="gap:10px"><button type="button" class="clair plein" onclick="oublier()">Oublier la clé</button><button type="button" class="clair plein" onclick="REGLE=false;peindre()">Fermer</button></div>` : ''}</form></main>`;
}
function voir(b) { const c = $('#cle'), v = c.type === 'password'; c.type = v ? 'text' : 'password'; b.textContent = v ? 'Cacher' : 'Voir'; }
function oublier() { clearTimeout(change.t); P = { ...RIEN }; localStorage.removeItem(CLE); REGLE = LUE = false; ONGLET = 'semaine'; dis(''); peindre(); }
// La clé n'est gardée que si elle sait lire et écrire
async function relier() {
  const ko = t => { $('#ko').textContent = typo(t); }, boutons = v => document.querySelectorAll('form button').forEach(b => { b.disabled = v; });
  const depot = $('#depot').value.trim().replace(/^https?:\/\/github\.com\//, '').replace(/(\.git)?\/*$/, ''), cle = $('#cle').value.replace(/\s/g, '') || P.cle;
  if (!/^[\w.-]+\/[\w.-]+$/.test(depot)) return ko('Écris le dépôt comme ceci : moncompte/mon-depot');
  if (!/^[\w-]{3,}$/.test(cle)) return ko(cle ? 'Cette clé contient un caractère en trop. Copie-la de nouveau.' : 'Colle ta clé.');
  ko('Vérification…'); boutons(true);
  const e = await enFile(async () => {
    const avant = P;
    P = { ...P, depot, cle, ...(depot !== P.depot && { S: null, ordres: [], cours: null, vu: [] }) };
    try {
      await lireFile();
      let r = await poser(BRUT);
      if (r.status === 409) { await lireFile(); r = await poser(BRUT); }
      if (!r.ok) throw r.status;
      await lire();
    } catch (e) { P = avant; return erreur(e); }
  });
  if (e) { ko(e); return boutons(false); }
  REGLE = false; LUE = true; dis(''); peindre();
  navigator.storage?.persist?.().catch(() => {});
}

/* ---------- Toujours la dernière version ---------- */
const versions = t => (t.match(/\?v=\w+/g) || []).join();
let ICI;
// La page se recharge une seule fois par nouvelle version, après les envois, et jamais pendant qu'on écrit
async function version() {
  if (document.hidden) return;
  try {
    const r = await fetch('index.html', { cache: 'no-store' }), v = r.ok && versions(await r.text());
    await enFile(() => {
      if (!v || v === ICI || sessionStorage.vu === v || OCCUPE || P.cours || $('#cle')?.value || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
      sessionStorage.vu = v;
      location.reload();
    });
  } catch {}
}

// Une fois toute la page lue, progres.js compris
document.addEventListener('DOMContentLoaded', () => { ICI = versions(document.documentElement.outerHTML); peindre(); actualiser(); version(); });
['visibilitychange', 'online'].forEach(e => (e === 'online' ? window : document).addEventListener(e, () => { actualiser(); version(); }));
