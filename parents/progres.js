/* ---------- Le résumé calculé par l'iPad : vérifié avant d'être gardé ---------- */
const entre = (n, a, z) => Number.isInteger(n) && n >= a && n <= z;
const lisMots = l => liste(l).filter(m => typeof m?.m === 'string' && m.m).map(m => ({ t: +m.t || 0, m: m.m.slice(0, LONG_MOT), b: !!m.b, lu: bonJour(m.lu) ? m.lu : '' }));
function lisBilan(b) {
  if (!b || typeof b !== 'object') return null;
  const { chap, part, but, fini, reste, boss, mur, lire } = b;
  const bon = entre(chap, 1, 99) && part >= 0 && part <= 1 && entre(but, 2, 99) && entre(reste, 0, 1e6) && entre(boss, 0, 99) && entre(lire, 0, 99);
  return {
    voyage: bon ? { chap, part: +part, but, fini: fini === true, reste, boss, mur: typeof mur === 'string' ? mur.slice(0, 40) : '', lire, pts: Object.fromEntries(Object.entries(b.pts || {}).filter(([j, p]) => bonJour(j) && p > 0 && p < 1e5).slice(0, 20)) } : null,
    fetes: liste(b.fetes).filter(f => Object.hasOwn(FETES, f?.k) && bonJour(f.j) && FETES[f.k].ok(f)).slice(0, 40).map(({ k, j, a, m, av, n, t, de, nb }) => ({ k, j, a, m, av, n, t, de, nb }))
  };
}
const depuis = n => { const j = jour(-n); return e => e.j > j && e.j <= jour(); };
const lundiDe = (j, n = 0) => { const d = date(j); d.setDate(d.getDate() - (d.getDay() + 6) % 7 + 7 * n); return iso(d); };
const minuscule = t => t[0].toLowerCase() + t.slice(1);
const dur = m => duree(m).replaceAll(' ', '\u00a0');
const carteP = (titre, corps) => `<section class="col carte prog"><h2>${titre}</h2>${corps}</section>`;

/* ---------- Son prochain booster ---------- */
// Jours avant le booster, au rythme de ses 14 derniers jours ; 0 : trop tôt, ou trop calme, pour le dire
function estime({ reste, pts }) {
  const js = Object.keys(pts).filter(j => j > jour(-14) && j <= jour()), debut = sauvegarde().log.reduce((d, e) => e.j < d ? e.j : d, jour());
  if (js.length < 3 || !js.some(j => j > jour(-7))) return 0;
  const n = Math.min(14, 1 + Math.round((date(jour()) - date(debut)) / 864e5)), jours = Math.ceil(reste * n / js.reduce((t, j) => t + pts[j], 0));
  return jours > 365 ? 0 : jours;
}
// Le temps que ça représente, avec les points qu'elle gagne d'habitude par minute
function heures({ reste, pts }) {
  const m = somme(sauvegarde().log.filter(e => pts[e.j])), h = Math.round(reste / (m ? borne(Object.values(pts).reduce((t, p) => t + p, 0) / m, 1, 2) : 1.5) / 60);
  return h ? `à peu près ${h} h à bouger` : 'moins d’une heure à bouger';
}
const ETAPES = [[1, 'au bout du chemin'], [.75, 'presque au bout'], [.4, 'à mi-chemin'], [.1, 'bien lancé'], [0, 'tout juste commencé']];
function prochain(aDonner) {
  if (!P.S) return '';
  const { cadeau, bilan } = sauvegarde(), v = bilan?.voyage, nom = v?.fini ? 'Les boosters' : aDonner ? 'Et le suivant' : !cadeau || /booster/i.test(cadeau) ? 'Prochain booster' : 'Prochain cadeau';
  const boite = (t, s, plus = '') => `<section class="col carte prochain"><div class="row"><img class="pack p" src="../img/booster.webp" alt=""><div class="plein"><p>${nom}</p><h2>${t}</h2></div></div>${plus}<p class="gris">${s}</p></section>`;
  if (!v) return boite('Date à venir', 'Elle arrivera ici quand le jeu aura été rouvert sur l’iPad.');
  if (v.fini) return boite('Ils sont tous gagnés', 'Toute l’histoire est lue. Maintenant, elle bouge pour la gloire.');
  const combat = `${v.boss} boss à battre`, jours = estime(v), d = date(jour(jours));
  const t = !v.reste ? v.boss ? `Plus qu${v.boss > 1 ? 'e ' : '’un'}${v.boss > 1 ? v.boss : ''} boss à battre` : `Plus qu${v.lire > 1 ? `e ${v.lire} chapitres` : '’un chapitre'} à lire`
    : !jours ? 'À son rythme' : jours > 60 ? `Plutôt en ${d.toLocaleDateString('fr-FR', { month: 'long' })}` : `Vers le ${leJour(d)}`;
  const s = [`Il arrive avec le chapitre ${v.but}.`, v.reste && `D’ici là : ${heures(v)}${v.boss ? ` et ${combat}` : ''}.`, v.mur && `En ce moment, ${esc(v.mur)} lui barre la route.`, v.reste && jours && 'C’est une estimation, pas un rendez-vous.'].filter(Boolean).join(' ');
  return boite(t, s, `<div class="col avance"><p class="row"><b>Chapitre ${v.chap}</b><span>${ETAPES.find(e => v.part >= e[0])[1]}</span></p><div class="jaugeP"><i style="width:${Math.max(4, 100 * v.part)}%"></i></div></div>`);
}

/* ---------- À fêter ---------- */
// ok : la ligne est saine ; mot : ce qu'on lui écrit, à retoucher
const MOTS_TESTS = {
  acier: n => `${n} fente${s_(n)} en 30 secondes. J’ai essayé aussi. N’en parlons plus jamais.`,
  lune: n => `${n} seconde${s_(n)} sur un pied. Moi, je tombe en mettant mes chaussettes. Respect.`,
  foudre: n => `${n} petit${s_(n)} bond${s_(n)} en 30 secondes. Les grenouilles demandent des cours. J’ai dit que tu étais débordée.`
};
const dessin = (n, l = 42) => `<img src="../img/${n}.webp" alt="" width="${l}" height="${l}">`;
const FETES = {
  semaine: { ok: f => entre(f.m, 1, 10080), im: () => dessin('coffre'), t: f => `${dur(f.m)} en une semaine`, s: () => 'Sa plus belle semaine', mot: f => `${dur(f.m)} à bouger en une semaine : ta plus belle. J’avais préparé un discours. Tu l’échappes de peu. Bravo.` },
  jour: { ok: f => entre(f.m, 1, 1440), im: () => dessin('bateau'), t: f => `${dur(f.m)} en un jour`, s: () => 'Sa plus belle journée', mot: f => `${dur(f.m)} à bouger en une seule journée. Le canapé a lancé un avis de recherche. Moi, je frime un peu en ton nom.` },
  blason: { ok: f => bonne(f.a) && entre(f.n, 0, NIVEAUX.length - 1), im: f => ecu(f), t: f => `Blason ${deN(f.n)}`, s: f => `${nomCourt(ACTIVITES[f.a])} : ${dur(NIVEAUX[f.n].h * 60)}`, mot: f => `${nomCourt(ACTIVITES[f.a])} : blason ${deN(f.n)}. C’est officiel. Je voudrais un autographe, avant que ça devienne trop cher.` },
  seance: { ok: f => bonne(f.a) && entre(f.m, 1, 1440) && entre(f.av, 0, 1440), im: f => icone(f.a, 42), t: f => `${nomCourt(ACTIVITES[f.a])} : ${dur(f.m)}`, s: f => f.av ? `Record de séance (avant : ${dur(f.av)})` : 'Sa plus longue séance au chrono', mot: f => `${nomCourt(ACTIVITES[f.a])} : ${dur(f.m)} d’une traite. ${f.av ? 'L’ancien record boude dans son coin. Toi, tu as le droit de frimer.' : 'J’ai regardé l’horloge deux fois. C’est elle qui était fatiguée.'}` },
  test: { ok: f => !!TESTS[f.t] && Number.isInteger(f.t) && entre(f.n, 1, 999) && entre(f.de, 0, 999) && entre(f.nb, 1, 9999), im: f => dessin('t_' + TESTS[f.t].type), t: f => compte(f.n, TESTS[f.t]) + (TESTS[f.t].chrono ? ' sur un pied' : ''), s: f => f.n > f.de ? `${compte(f.n - f.de, TESTS[f.t])} de plus qu’au début` : f.nb > 1 ? 'Son meilleur essai' : 'Son premier essai', mot: f => MOTS_TESTS[TESTS[f.t].type](f.n) }
};
const ecu = ({ a, n }) => `<span class="ecu"><svg width="42" height="49" viewBox="0 0 100 116" aria-hidden="true"><path d="M50 4Q70 16 95 13V58Q92 94 50 112 8 94 5 58V13Q30 16 50 4Z" fill="${NIVEAUX[n].c[0]}" stroke="#3B2436" stroke-width="6" stroke-linejoin="round"/></svg>${icone(a, 25)}</span>`;
let TOUTES = false, PROPOSE = '', PRET = '';
// Les plus récents d'abord
const lesFetes = () => [...sauvegarde().bilan?.fetes || []].sort((a, b) => b.j.localeCompare(a.j));
function aFeter() {
  const l = lesFetes(), vues = TOUTES ? l : l.slice(0, 4);
  if (!sauvegarde().bilan) return P.S ? carteP('À fêter', '<p>Ses records et ses blasons arriveront ici quand le jeu aura été rouvert sur l’iPad.</p>') : '';
  return carteP('À fêter', (vues.map((f, i) => { const F = FETES[f.k]; return `<div class="row fete">${F.im(f)}<div class="plein"><b>${F.t(f)}</b><p class="gris">${F.s(f)}</p><p class="gris">${quand(f.j)}</p></div><div class="col">${f.j > jour(-14) ? '<span class="neuf">Nouveau</span>' : ''}<button class="clair" onclick="feliciter(${i})">La féliciter</button></div></div>`; }).join('') || '<p>Rien à encadrer pour l’instant. Les premiers records arrivent souvent sans prévenir.</p>')
    + (l.length > 4 ? `<button class="lien" onclick="TOUTES=!TOUTES;peindre()">${TOUTES ? 'Voir moins' : `Voir les ${l.length - 4} autres`}</button>` : ''));
}
// Un mot déjà commencé n'est remplacé que si on le demande
function feliciter(i) {
  const f = lesFetes()[i], t = typo(FETES[f.k].mot(f)), libre = !P.mot.trim() || P.mot === PRET;
  va('mot');
  if (libre) prendre(t); else { PROPOSE = t; peindre(); }
}
function prendre(t) { P.mot = PRET = t; PROPOSE = ''; garder(); peindre(); }
const proposition = () => PROPOSE ? `<section class="col carte"><b>Tu avais déjà commencé un mot. Le remplacer par celui-ci ?</b><p>${esc(PROPOSE)}</p><div class="row" style="gap:10px"><button class="clair plein" onclick="PROPOSE='';peindre()">Garder le mien</button><button class="clair plein" onclick="prendre(PROPOSE)">Remplacer</button></div></section>` : '';

/* ---------- Comment elle se sent, sur 4 semaines ---------- */
const visage = (i, l) => { const v = VISAGES[i]; return `<svg width="${l}" height="${l}" viewBox="0 0 50 50" stroke="#3B2436" stroke-width="3.500" stroke-linecap="round" aria-hidden="true"><circle cx="25" cy="25" r="22" fill="${v[1]}"/><path d="${v[2]}" stroke-width="4.500"/><path d="${v[3]}" fill="none"/></svg>`; };
const bande = l => `<div class="bande" aria-hidden="true">${l.filter(x => x[0]).map(([n, c]) => `<i style="flex:${n};background:${c}"></i>`).join('')}</div>`;
const combien = l => VISAGES.map((_, r) => l.filter(e => e.r === r).length);
function ressentis() {
  const avis = sauvegarde().log.filter(e => entre(e.r, 0, 2)).filter(depuis(28)), n = combien(avis), sem = combien(avis.filter(e => e.j >= lundiDe(jour())));
  if (!avis.length) return carteP('Comment elle se sent', '<p>Rien pour l’instant. Après chaque activité, le jeu le lui demande. Elle répond si elle veut.</p>');
  const mieux = ACTIVITES.map((_, a) => { const l = avis.filter(e => e.a === a), s = combien(l)[0]; return { a, s, t: l.length }; }).filter(x => x.t > 2 && x.s).sort((x, y) => y.s / y.t - x.s / x.t || y.t - x.t)[0];
  return carteP('Comment elle se sent', `${bande(n.map((x, i) => [x, VISAGES[i][1]]))}<div class="row visages">${VISAGES.map((v, i) => `<div class="col">${visage(i, 40)}<b>${v[0]}</b><span class="gris">${n[i]} fois</span></div>`).join('')}</div>
    ${mieux ? `<div class="row aime">${icone(mieux.a, 42)}<div class="plein"><p class="gris">Ce qui lui plaît le plus</p><b>${nomCourt(ACTIVITES[mieux.a])}</b><p class="gris">« Super » ${mieux.s} fois sur ${mieux.t}</p></div></div>` : ''}
    ${sem[2] > 1 && sem[2] > sem[0] && sem[2] > sem[1] ? '<p>Une semaine fatigante. Un peu de repos fait partie du jeu.</p>' : ''}<p class="gris">Sur les 4 dernières semaines.</p>`);
}

/* ---------- Ses jours actifs, sur 8 semaines ---------- */
function regularite() {
  const js = new Set(encore(journal()).map(e => e.j)), debut = [...js].sort()[0], ici = lundiDe(jour());
  if (!debut) return carteP('Ses jours actifs', '<p>Sa première case se remplira avec sa première activité.</p>');
  const sem = [0, 1, 2, 3, 4, 5, 6, 7].map(n => lundiDe(ici, -n)).filter(l => l >= lundiDe(debut)).map(l => ({ l, d: SEMAINE_.map((_, i) => { const d = date(l); d.setDate(d.getDate() + i); return iso(d); }) }));
  const actifs = s => s.d.filter(j => js.has(j)).length, n = sem.reduce((t, s) => t + actifs(s), 0), nom = l => l === ici ? 'En cours' : date(l).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  return carteP('Ses jours actifs', `<p><b>${n} jour${s_(n)}</b> ${sem.length > 1 ? `en ${sem.length} semaines` : 'pour sa première semaine'}</p>
    <div class="grille" role="img" aria-label="${sem.map(s => `${s.l === ici ? 'Cette semaine' : `Semaine du ${leJour(date(s.l))}`} : ${actifs(s)} jour${s_(actifs(s))}`).join(', ')}"><div><span></span>${SEMAINE_.map(d => `<small>${LONGS[d][0]}</small>`).join('')}<b></b></div>
    ${sem.map(s => `<div class="${s.l === ici ? 'ici' : ''}"><span>${nom(s.l)}</span>${s.d.map(j => `<i class="${js.has(j) ? 'oui' : j < debut || j > jour() ? 'hors' : ''}"></i>`).join('')}<b>${actifs(s)}</b></div>`).join('')}</div>
    ${sem.some(s => s.d.some(j => !js.has(j) && j >= debut && j <= jour())) ? '<p class="gris">Les cases claires sont des jours de repos. Ils comptent aussi.</p>' : ''}`);
}

/* ---------- Comment le temps est compté ---------- */
const COMPTES = [['Mesuré par le jeu', '#2A6074', 'Chrono, cours et exercices'], ['Noté de mémoire', '#E0A02E', 'Par elle, après coup'], ['Ajouté par toi', '#9A7BC8', 'Depuis cette page'], ['Avant le chrono', '#BFA878', 'Pas précisé à l’époque']];
const compteur = o => ({ chrono: 0, cours: 0, exos: 0, memoire: 1, parent: 2 })[o] ?? 3;
function comptage() {
  const l = encore(journal()).filter(depuis(28)), t = COMPTES.map((_, i) => somme(l.filter(e => compteur(e.o) === i)));
  if (!l.length) return '';
  return carteP('Comment son temps est noté', `${bande(t.map((m, i) => [m, COMPTES[i][1]]))}${COMPTES.map(([n, c, s], i) => t[i] ? `<div class="row compte"><i style="background:${c}"></i><div class="plein"><b>${n}</b><p class="gris">${s}</p></div><span class="f">${dur(t[i])}</span></div>` : '').join('')}<p class="gris">Sur les 4 dernières semaines. Au chrono ou de mémoire, bouger, c’est bouger.</p>`);
}

function progres() {
  return `${tete('Ses progrès', 'Elle ne se mesure qu’à elle-même.')}<main class="col">${P.S ? aFeter() + ressentis() + regularite() + comptage() : '<section class="col carte prog"><h2>Bientôt ici</h2><p>Ses progrès s’afficheront dès que l’iPad aura envoyé sa première copie.</p></section>'}</main>`;
}

/* ---------- Les derniers mots, et où ils en sont ---------- */
function bouteilles() {
  const route = attente().filter(o => o.t === 'mot').map(o => ({ t: o.id, m: o.m, b: o.b === true, route: 1 })), la = sauvegarde().mots;
  const l = [...route, ...la].sort((a, b) => b.t - a.t || 0), vus = l.filter((m, i) => i < 5 || m.route);
  const etat = m => m.route ? EN_ROUTE : `<span class="gris">${m.lu ? 'Lu ' + minuscule(quand(m.lu)) : 'Dans la bouteille'}${m.b ? ', avec un booster' : ''}</span>`;
  return vus.length ? `<section class="col enmer flacons"><h2>Tes bouteilles</h2>${vus.map(m => `<div class="row"><div class="plein"><q>${esc(m.m)}</q>${etat(m)}</div>${m.route ? `<button class="clair" onclick="repeche(${m.t})">Reprendre</button>` : ''}</div>`).join('')}</section>` : '';
}
