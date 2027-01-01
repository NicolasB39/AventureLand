/* ---------- Compter le temps : le chrono, un cours, ou de mémoire ---------- */
const OUBLI = 120, MEMOIRE_MAX = 120, MINUTES = [5, 10, 15, 20, 30, 45, 60];
// L'activité en cours : a, m, r, j = jour, o = compté par, k = activité du cours, c = ligne corrigée
let D;

const CHRONO = (l, tourne) => `<svg width="${l}" height="${l * 1.08}" viewBox="0 0 100 108" style="flex:none;display:block" aria-hidden="true" stroke="#3B2436" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M50 14V6M40 6h20M82 24l6-6" fill="none" stroke-width="8"/><circle cx="50" cy="58" r="41" fill="#E9A84E"/><circle cx="50" cy="58" r="30" fill="#FFF8E6" stroke-width="4"/><path class="${tourne ? 'aiguille' : ''}" d="M50 58V37" stroke="#C9503F" stroke-width="7"/><circle cx="50" cy="58" r="3" fill="#3B2436"/></svg>`;
const AGENDA = l => `<svg width="${l}" height="${l}" viewBox="0 0 40 40" style="flex:none" aria-hidden="true" stroke="#3B2436" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><rect x="4" y="8" width="32" height="28" rx="5" fill="#FFF8E6"/><path d="M4 17V13q0-5 5-5h22q5 0 5 5v4Z" fill="#58A4A0"/><path d="M13 4v7M27 4v7M13 26l5 5 9-10" fill="none"/></svg>`;
const PENSEE = l => `<svg width="${l}" height="${l}" viewBox="0 0 40 40" style="flex:none" aria-hidden="true" stroke="#3B2436" stroke-width="3" stroke-linejoin="round"><path d="M11 26a8 8 0 0 1-1-15 9 9 0 0 1 16-3 8 8 0 0 1 6 15 7 7 0 0 1-9 4 8 8 0 0 1-12-1Z" fill="#E4D8F7"/><circle cx="12" cy="33" r="3" fill="#E4D8F7"/><circle cx="6" cy="37" r="1.500" fill="#E4D8F7" stroke-width="2"/></svg>`;
const GESTE = l => `<svg width="${l}" height="${l}" viewBox="0 0 40 40" style="flex:none" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 16v10M20 17L8 9M20 17l12-8M20 26l-8 10M20 26l8 10" stroke="#3B2436" stroke-width="8"/><path d="M20 16v10M20 17L8 9M20 17l12-8M20 26l-8 10M20 26l8 10" stroke="#9CC46A" stroke-width="3.500"/><circle cx="20" cy="7" r="5" fill="#9CC46A" stroke="#3B2436" stroke-width="2.500"/></svg>`;
const COURONNE = '<svg viewBox="0 0 66 48" width="66" height="48" aria-hidden="true"><path d="M6 42L3 14l15 12L33 5l15 21 15-12-3 28Z" fill="#FFD23E" stroke="#3B2436" stroke-width="4" stroke-linejoin="round"/><circle cx="33" cy="31" r="4.500" fill="#C9503F" stroke="#3B2436" stroke-width="2"/></svg>';
const horloge = (h, m) => { const l = (a, r) => `${30 + r * Math.sin(a * Math.PI / 180)} ${30 - r * Math.cos(a * Math.PI / 180)}`; return `<svg width="66" height="66" viewBox="0 0 60 60" aria-hidden="true" stroke="#3B2436" stroke-linecap="round"><circle cx="30" cy="30" r="26" fill="#FFF8E6" stroke-width="4"/>${[0, 90, 180, 270].map(a => `<path d="M${l(a, 21)}L${l(a, 22)}" stroke-width="3"/>`).join('')}<path d="M30 30L${l(h % 12 * 30 + m / 2, 12)}" stroke-width="5"/><path d="M30 30L${l(m * 6, 19)}" stroke="#C9503F" stroke-width="3.500"/></svg>`; };
const PLUME = l => `<svg width="${l}" height="${l}" viewBox="0 0 40 40" style="flex:none" aria-hidden="true" stroke="#3B2436" stroke-width="3" stroke-linejoin="round"><path d="M6 34l3-11L27 5l8 8-18 18Z" fill="#E9A84E"/><path d="M9 23l8 8M22 10l8 8" fill="none"/></svg>`;
const MEDAILLE = '<svg width="78" height="92" viewBox="0 0 60 70" aria-hidden="true" stroke="#3B2436" stroke-width="3.500" stroke-linejoin="round"><path d="M17 38L9 66l11-5 7 8 5-28ZM43 38l8 28-11-5-7 8-5-28Z" fill="#C9503F"/><circle cx="30" cy="27" r="23" fill="#FFD23E"/><path d="M30 12l4.500 10 11 1-8.500 7 3 11-10-6-10 6 3-11-8.500-7 11-1Z" fill="#FFF6DE"/></svg>';
const COCHE = '<svg width="44" height="44" viewBox="0 0 40 40" style="flex:none" aria-hidden="true" stroke="#3B2436" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="18" fill="#9CC46A" stroke-width="3"/><path d="M11 21l6 6 12-13" fill="none" stroke-width="5"/></svg>';
// Qui a compté le temps d'une ligne du journal ; rien pour les anciennes lignes
const MARQUES = { chrono: [CHRONO(22), 'Chronomètre'], cours: [AGENDA(24), 'Cours'], memoire: [PENSEE(24), 'De mémoire'], exos: [GESTE(24), 'Exercices'], parent: [PLUME(24), 'Ajouté par toi'] };
// De quoi se représenter la durée
const comme = m => m < 8 ? 'deux chansons' : m < 14 ? 'trois ou quatre chansons' : m < 21 ? 'une bonne récré' : m < 36 ? 'un épisode de série' : m < 51 ? 'une mi-temps de foot' : m < 76 ? 'un cours de danse entier' : 'un petit film';
/* ---------- La ligne en cours, sa correction ---------- */
const ligne = (id = D.c || Date.now()) => ({ id, j: D.j, a: D.a, m: D.m, r: D.r, x: S.max, ami: D.ami ?? S.ami, o: D.o, ...(D.k >= 0 && { k: D.k }), ...(D.dit && { q: D.dit }) });
const autres = () => S.log.filter(e => e.id !== D.c);
// La dernière activité notée aujourd'hui peut se corriger : rien ne change avant « C'est corrigé ! »
const derniere = () => S.oups?.j === jour() ? S.log.find(e => e.id === S.oups.id) : undefined;
// Seul ce qui est noté de mémoire garde une durée à choisir
function corrige(dit, sur) { (D.o === 'memoire' && D.m <= MEMOIRE_MAX ? deja : choix)(dit, sur); }
function oups() {
  const e = derniere();
  if (!e) return carte();
  D = { ...e, c: e.id };
  corrige('Corrige, et on n’en parle plus. Je me trompe aussi. Jamais, en fait.');
}
function retire() {
  if (!D.c) return;
  S.log = autres();
  if (!(S.ami in calcul().xp)) S.ami = S.oups.ami;
  D.c = S.oups = null;
}
function efface() { retire(); sauver(); carte('Effacé. Je n’ai rien vu. J’ai les yeux trop hauts.'); }
const supprimer = sur => D.c ? `<button class="btn sec" style="height:54px;padding:0 16px;font-size:17px" onclick="${sur ? 'efface()' : `corrige('Tout effacer ? Touche encore une fois, et je n’ai rien vu.',1)`}">${sur ? 'Oui, tout effacer' : 'Supprimer'}</button>` : '';

/* ---------- Les trois entrées ---------- */
const bouton = () => S.chrono ? ['fini()', 'J’ai fini !'] : ['entrees()', 'J’ai bougé !'];
// Le compagnon court de long en large ; le premier jour, c'est elle
function coureur(l, d) {
  const h = hote();
  return `<div class="marche" style="position:relative;--d:${d}px"><i class="ombre2"></i>${h.id ? dessinHote(h, l) : `<span class="perso">${img('garde' + S.av, l)}</span>`}</div>`;
}
// Les cours d'aujourd'hui, sauf en vacances ; s : dimanche jusqu'auquel un cours est sauté
const pause = c => c.s >= jour(), coursPrevus = () => S.vacances ? [] : S.cours.map((c, i) => ({ ...c, i })).filter(c => c.d === new Date().getDay() && !pause(c));
// Ceux pas encore comptés
function coursDuJour() {
  const faits = S.log.filter(e => e.o === 'cours' && e.j === jour()).map(e => e.k);
  return coursPrevus().filter(c => (!faits.includes(c.a) || !faits.splice(faits.indexOf(c.a), 1)));
}
function entrees() {
  D = { a: -1, m: 0, r: -1, j: jour() };
  const l = coursDuJour(), petit = l.length > 2, e = derniere();
  montrer(nomme(`<div class="col ecran"><div class="row tete" style="height:58px">${retour()}<h1 style="flex:1">Alors, on compte comment ?</h1>${e ? `<button class="btn sec" style="height:54px;padding:0 16px;font-size:17px" onclick="oups()">Corriger : ${ACTIVITES[e.a].nom}</button>` : ''}</div>
  <div class="entrees">
    <button class="carte or col" id="direct" onclick="choix()"><span class="vitre" style="background-image:url(${src('bg_plage')}),${flou(src('bg_plage'))}"><span class="abs" style="left:50%;bottom:4px;margin-left:-105px">${coureur(210, 110)}</span><span class="abs" style="right:16px;top:14px">${CHRONO(92, 1)}</span></span>
      <span class="f">Je commence maintenant</span><span>Le chrono compte à ta place. Toi, tu files. Et tu gagnes ${100 * BONUS_CHRONO} % de points en plus.</span><span class="btn f">Lancer le chrono</span></button>
    <div class="carte col" id="cours"><div class="row" style="gap:18px">${AGENDA(68)}<div><h2 class="f">Mon cours</h2><p>${l.length ? 'Un seul toucher, et c’est compté.' : coursPrevus().length ? 'C’est compté pour aujourd’hui. L’agenda peut refermer l’œil.' : `Pas de cours aujourd’hui. Même les épées font la grasse matinée.${S.cours.length ? '' : ' Un parent peut ajouter les tiens dans son espace.'}`}</p></div></div>
      ${l.length ? `<div class="row seances">${l.map(({ a, m, i }) => { const { nom, type } = ACTIVITES[a], long = nom.length > 9; return `<button class="tuile row seance ${long ? 'long' : ''}" style="${petit ? 'height:64px' : ''}" onclick="seance(${i})">${img('t_' + type, long ? 36 : petit ? 40 : 48)}<span><b>${nom}</b>${duree(m)}</span><em>+${gagne(a, m)}</em></button>`; }).join('')}</div>` : ''}</div>
    <button class="carte row" id="dejaB" onclick="deja()">${PENSEE(124)}<span class="col" style="gap:6px"><span class="f">C’est déjà fait</span><span>Pas de chrono cette fois ? Raconte de mémoire. À peu près, ça suffit.</span></span></button>
  </div>
  <div class="row pied">${img('pincette', 128)}<div class="bulle" data-de=".pied img">Je te conseille le chrono. Il fait tout le travail, et moi je fais semblant de l’aider.</div></div></div>`));
}

/* ---------- Morceaux communs ---------- */
// À gauche : ce qu'on gagne, et Pincette
const panneau = (dos, gros, sous, mot, plus = '') => `<div class="col" style="position:relative;overflow:hidden;width:370px;flex:none;padding:28px;background:linear-gradient(#2B2140C0 30%, #2B214000 46%),url(${src('bg_plage')}) 42% 0/auto 100%,${flou(src('bg_plage'))} 42% 0/auto 100%;border-right:4px solid var(--k);gap:14px;color:#FFF6DE"><img class="abs" src="${src('garde' + S.av)}" alt="" style="left:-10px;top:300px;width:390px">
    <div class="row" style="gap:12px;color:var(--k)">${retour(dos)}${plus}</div>
    <div><div class="f titre" style="font-size:84px;line-height:1">+${gros}</div><div class="f titre" style="font-size:24px;--o:2.5px">points d’énergie</div></div>
    <div class="col" style="position:relative;gap:8px;text-shadow:0 2px 4px #2B2140,0 0 6px #2B2140">${sous}</div>
    <div style="position:relative;margin:auto -14px -46px;color:var(--k)"><div class="bulle" data-de="img[src*=pincette]" style="font-size:16px;width:fit-content;max-width:310px" role="status">${mot}</div>${img('pincette', 180)}</div></div>`;
// Les points de la ligne en cours, et la jauge du prochain booster
function gain() {
  const av = calcul(autres()), plein = D.a >= 0 && D.m, ap = plein ? calcul([...autres(), ligne()]) : av, pts = ap.total - av.total, nb = boostersPrets(ap), nm = minisPrets(ap);
  return [pts, `${barreBooster(partBooster(ap), { h: 26, gros: 18, c: 'rouge' })}<b>${nb + nm ? `${aOuvrir(nm, nb)} à ouvrir !` : avantPaquet(ap.total)}</b>${ap.bloque && !nb ? `<b>${barre()}</b>` : ''}${plein && gagne(D.a, D.m, D.o) > pts ? '<b>Tu as fait le plein pour cette journée !</b>' : ''}`];
}
const motDe = () => D.r === 2 ? 'Fatiguée ? Repose-toi bien. Même les crabes font la sieste. Surtout les crabes.' : ACTIVITES[D.a].mot;
// Les activités ; à côté, les deux qui se comptent toutes seules
function grille(f, cible) {
  const g = f === 'choix', seuls = !debute() && !D.c;
  return `<div style="display:grid;grid-template-columns:${seuls ? '3fr 1fr' : '1fr'};gap:34px"><div class="${cible ? 'cible' : ''}" style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px">${A_LA_MAIN.map(i => { const x = ACTIVITES[i], long = x.nom.length > 14; return `<button class="tuile" style="height:${g ? 192 : 132}px;font-size:${g ? 20 : 18}px" aria-pressed="${D.a === i}" onclick="D.a=${i};${f}()"><span class="col" style="align-items:center;line-height:1.12;gap:${long ? 5 : 8}px">${img('t_' + x.type, (g ? 70 : 50) - (g ? 18 : 12) * long)}${x.nom}${eclairs(x.effort)}</span></button>`; }).join('')}</div>
  ${seuls ? `<div class="col" style="gap:14px">${Object.entries(COINS).map(([c, { dessin: k, verbe: n }]) => `<button class="tuile col vert seul" style="height:${g ? 192 : 132}px" onclick="exos('${c}','tous','${f}()')">${dessinExo(k, g ? 94 : 62, g ? 94 : 62)}<span class="f">${n}</span><span>${g ? 'Ici, le temps se compte tout seul' : 'Compté tout seul'}</span></button>`).join('')}</div>` : ''}</div>`;
}
const visages = (f, cl = '') => VISAGES.map((v, i) => `<button class="tuile ${cl}" style="${cl ? '' : 'width:112px;height:104px'}" aria-pressed="${D.r === i}" onclick="D.r=${i};${f}()"><span class="col" style="align-items:center;gap:5px">${visage(i, cl ? 76 : 50)}${v[0]}</span></button>`).join('');

/* ---------- C'est déjà fait : de mémoire, autant de fois qu'elle veut ---------- */
// La dernière ligne d’aujourd’hui notée sur l’iPad
const recente = () => S.log.filter(e => e.j === jour() && e.o !== 'parent').sort((a, b) => b.id - a.id)[0];
const ajuste = d => { D.m = borne(D.m + d, 1, MEMOIRE_MAX); deja(); };
// Les durées toutes faites, ou le réglage à la minute
function durees() {
  const autre = D.m > 0 && !MINUTES.includes(D.m), b = d => boutonPas('ajuste', d, 84, 68, 28);
  if (D.reg) return `${b(-5)}${b(-1)}<span class="f" role="status" style="flex:1;text-align:center;font-size:38px;white-space:nowrap">${duree(D.m)}</span>${b(1)}${b(5)}<button class="btn sec" style="height:68px;padding:0 6px;font-size:15px" onclick="D.reg=0;deja()">Durées<br>toutes faites</button>`;
  return MINUTES.map(m => `<button class="tuile" style="flex:1;height:68px;font-size:20px" aria-pressed="${D.m === m}" onclick="D.m=${m};deja()">${duree(m)}</button>`).join('') + `<button class="tuile" style="flex:1;height:68px;font-size:${autre ? 17 : 20}px;white-space:nowrap" aria-pressed="${autre}" onclick="D.reg=1;D.m||=10;deja()">Autre${autre ? '<br>' + duree(D.m) : ''}</button>`;
}
function deja(dit, sur) {
  D.o = 'memoire';
  const x = D.j === jour() && !D.c && recente(), depuis = x && Date.now() - x.id;
  const manque = D.a < 0 ? 0 : !D.m ? 1 : D.r < 0 ? 2 : -1, cible = i => i === manque ? 'cible' : '', apres = i => debute() && manque >= 0 && manque < i ? 'apres' : '', [pts, jauge] = gain();
  const mot = dit || (D.a < 0 ? 'Raconte, je note tout. Enfin, ce qu’on peut noter avec des pinces.' : motDe());
  montrer(nomme(`<div class="row" style="height:100%;align-items:stretch">${panneau(D.c ? 'carte()' : 'entrees()', pts, jauge, mot, supprimer(sur))}
  <div class="col" style="flex:1;padding:34px 44px 44px;justify-content:space-between">
    <div class="row" style="justify-content:space-between"><h1 style="font-size:28px;white-space:nowrap">Qu’est-ce que tu as fait ?</h1><div class="seg">${['Aujourd’hui', 'Hier'].map((x, i) => `<button aria-pressed="${D.j === jour(-i)}" onclick="D.j=jour(${-i});deja()">${x}</button>`).join('')}</div></div>
    ${grille('deja', manque === 0)}
    <div class="col ${cible(1)} ${apres(1)}" style="gap:12px"><div class="row" style="justify-content:space-between;gap:16px"><h2 style="flex:none">Pendant combien de temps ?</h2>${x ? `<span style="text-align:right;line-height:1.25">Dernière activité : <b style="white-space:nowrap">${ACTIVITES[x.a].nom}, ${depuis < 6e4 ? 'à l’instant' : 'il y a ' + duree(Math.floor(depuis / 6e4))}</b></span>` : '<span>À peu près, ça suffit</span>'}</div><div class="row" style="gap:10px">${durees()}</div></div>
    <div class="row" style="justify-content:space-between;align-items:flex-end"><div class="col ${cible(2)} ${apres(2)}" style="gap:12px"><h2>Et tu te sens…</h2><div class="row" style="gap:12px">${visages('deja')}</div></div>
    <button class="btn" style="width:290px;height:82px;padding:0;font-size:${manque < 0 ? 32 : 24}px" ${manque < 0 ? '' : 'disabled'} onclick="${D.c ? 'valider()' : 'cestFait()'}">${manque < 0 ? D.c ? 'C’est corrigé !' : 'C’est fait !' : ['Choisis une activité', 'Choisis une durée', 'Et tu te sens ?'][manque]}</button></div>
  </div></div>`));
}

// Plus de minutes à noter qu'il n'y a eu de temps libre aujourd’hui, ou que depuis ce que l’iPad vient de compter : Pincette demande, sans rien bloquer
let OUBLIE; // la ligne d'un chrono oublié : de mémoire, mais c'est le chrono qui l'a notée
function cestFait() {
  const t = Date.now(), l = S.log.filter(e => e.j === jour() && e.o !== 'parent').sort((a, b) => a.id - b.id), x = l.at(-1);
  if (D.j !== jour() || !x) return valider();
  const depuis = Math.max(0, t - x.id) / 6e4, // l’horloge a pu reculer
     c = x.a === D.a && (sure(x) || x.id === OUBLIE) && D.m > Math.ceil(depuis) && x, w = tempsLibre(l.filter(e => e.o !== 'cours'), t), f = w.libre;
  // Deux saisies de mémoire à moins de 90 s : rien à demander
  if (c || D.m > Math.ceil(f) && (t - x.id >= 9e4 || x.o !== 'memoire' || x.id === OUBLIE)) return question(Math.floor(f), Math.floor(c ? Math.min(depuis, f) : f), c, w);
  valider();
}
// Ce qui est déjà noté depuis le début de la fenêtre w, les f minutes libres, et ce qui dépasse « Maintenant »
function friseQ(f, { de, pris }) {
  // Une longue série se tasse à gauche : le temps libre et ce qu'elle note gardent la même échelle
  const X0 = 110, L = 880, tot = somme(pris), lp = Math.min(L * tot / (tot + D.m), L * .45, tot * 60), k = Math.min((L - lp) / D.m, 60), xl = X0 + lp, xm = xl + f * k, xf = xl + D.m * k, xt = Math.max((xm + xf) / 2 + 8, xm + 94);
  const type = a => ACTIVITES[a].type, T = TEINTES[type(D.a)], large = f * k > 190, libre = f ? `${duree(f)} libre${s_(f < 60 ? f : f / 60)}` : 'moins d’1 min libre';
  const dessin = (a, x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF6DE"/><image href="${src('t_' + type(a))}" x="${x - r + 2}" y="${y - r + 2}" width="${2 * r - 4}" height="${2 * r - 4}"/>`;
  let x = X0;
  const blocs = pris.map(({ a, m }) => {
    const l = m * lp / tot, c = x + l / 2, dit = l > 74;
    x += l;
    return `<rect x="${x - l}" y="138" width="${l}" height="78" fill="${TEINTES[type(a)]}" stroke="#3B2436" stroke-width="3"/>${l > 24 ? dessin(a, c, dit ? 166 : 177, Math.min(l / 2 - 3, 22)) : ''}${dit ? `<text x="${c}" y="207" text-anchor="middle" font-size="18" stroke="#3B2436" stroke-width="4" paint-order="stroke">${duree(Math.round(m))}</text>` : ''}`;
  }).join('');
  return `<svg class="abs f" style="left:0;top:0;pointer-events:none" width="1180" height="296" viewBox="0 0 1180 296" fill="#FFF6DE" role="img" aria-label="Depuis ${heure(de)} : ${tot ? duree(Math.round(tot)) + ' déjà notées, ' : ''}${libre}. Tu notes ${duree(D.m)}, dont ${duree(D.m - f)} dans le futur.">
  <defs><pattern id="fq3" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14"/><rect width="6" height="14" fill="${T}"/></pattern><clipPath id="fq1"><rect x="${X0}" y="138" width="${xm - X0}" height="78" rx="9"/></clipPath><clipPath id="fq2"><rect x="${xl}" y="58" width="${xf - xl}" height="70" rx="9"/></clipPath></defs>
  <g clip-path="url(#fq1)"><rect x="${X0}" y="138" width="${xm - X0}" height="78"/>${blocs}</g><g clip-path="url(#fq2)"><rect x="${xl}" y="58" width="${f * k}" height="70" fill="${T}"/><rect x="${xm}" y="58" width="${xf - xm}" height="70" fill="url(#fq3)"/></g>
  <g fill="none" stroke="#3B2436" stroke-width="5"><rect x="${X0}" y="138" width="${xm - X0}" height="78" rx="9"/><rect x="${xl}" y="58" width="${xf - xl}" height="70" rx="9"/></g>${dessin(D.a, (f * k > 84 ? xl : xm) + 42, 93, 28)}
  <path d="M${xm} 52V228" stroke="#3B2436" stroke-width="13" stroke-linecap="round"/><path d="M${xm} 52V228" stroke="#FFDE8E" stroke-width="7" stroke-linecap="round"/>
  <text x="${xl}" y="43" font-size="30">${nomCourt(ACTIVITES[D.a])}, ${duree(D.m)}</text>${lp > 200 ? `<text x="${X0}" y="124" font-size="21">Déjà noté : ${duree(Math.round(tot))}</text>` : ''}${xm - X0 > 190 ? `<text x="${X0}" y="244" font-size="21">${heure(de)}</text>` : ''}
  <g text-anchor="middle"><text x="${xm}" y="256" font-size="26" fill="#FFDE8E">Maintenant</text>${large ? `<text x="${(xl + xm) / 2}" y="187" font-size="29" fill="#3B2436">${libre}</text>` : `<text x="${xm}" y="282" font-size="21">${libre}</text>`}<text x="${xt}" y="168" font-size="27">${duree(D.m - f)}</text><text x="${xt}" y="199" font-size="24">dans le futur</text></g></svg>`;
}
// f : temps libre ; p : la durée proposée ; c : la ligne déjà comptée ; w : la fenêtre
function question(f, p, c, w) {
  const sec = (clic, dit) => `<button class="btn sec" style="height:70px;font-size:22px" onclick="${clic}">${dit}</button>`;
  fondPari(`<div class="abs" style="left:28px;top:28px">${retour('deja()')}</div>${f >= D.m || c && !f ? '' : friseQ(f, w)}<div class="abs" style="left:56px;bottom:34px">${img('pincette', 290)}</div>
  <div class="abs bulle" data-de="img[src*=pincette]" style="left:240px;bottom:306px;width:370px;font-size:21px;line-height:1.35;color:var(--k);padding:16px 22px" role="status">${c ? `${ACTIVITES[c.a].nom}, ${duree(c.m)} : le chrono l’a déjà noté. Tu en as fait encore ?` : 'Attends. Ça ne rentre pas. Soit tu voyages dans le temps, soit c’était avant.'}</div>
  <div class="abs col" style="right:90px;top:300px;width:420px;gap:22px;color:var(--k)"><button class="btn" style="height:104px;font-size:36px" onclick="D.dit='${c ? 'encore' : 'avant'}';valider()">${c ? 'Oui, encore' : 'C’était avant'}</button>${p ? sec(`D.m=${p};valider()`, 'Plutôt ' + duree(p)) : c ? '' : sec('D.m=D.reg=0;deja()', 'Je change la durée')}${c ? sec(`carte('Parfait. Moins d’écriture, plus de sieste.')`, 'Ah non, c’est bon') : `<button class="discret" style="height:56px;align-self:center" onclick="carte('Rien entendu. J’ai du sable dans les oreilles.')">Oublie, je n’ai rien dit</button>`}</div>`);
}

/* ---------- Le chrono ---------- */
// Aussi pour corriger l'activité d'une ligne : sa durée, elle, ne bouge pas
function choix(dit, sur) {
  const libre = D.a < 0, [dos, gros, sous, mot, haut, aide, clic, va] = D.c
    ? ['carte()', ...gain(), dit || motDe(), 'C’était plutôt quoi ?', `${duree(D.m)}, c’est déjà compté.<br>Change juste l’activité.`, 'valider()', 'C’est corrigé !']
    : ['entrees()', ' ?', '<b>Surprise. Tu le sauras en revenant.</b>', dit || (libre ? 'Choisis. Je tiens le chrono. J’ai deux pinces, il fallait bien que ça serve.' : 'Prête ? Moi non plus. Vas-y.'), 'Tu pars faire quoi ?', 'Au top, pose l’iPad.<br>Il peut s’éteindre : le chrono continue sans lui.', 'lancer()', libre ? 'Choisis une activité' : 'Je commence'];
  montrer(nomme(`<div class="row" style="height:100%;align-items:stretch">${panneau(dos, gros, sous, mot, supprimer(sur))}
  <div class="col" style="flex:1;padding:34px 44px 44px;justify-content:space-between">
    <div class="col" style="gap:8px"><h1 style="font-size:34px">${haut}</h1><p style="font-size:18px">Plus d’éclairs, plus de points à la minute.</p></div>
    ${grille('choix', libre)}
    <div class="row" style="justify-content:space-between;gap:26px"><div class="row" style="gap:16px;flex:1">${CHRONO(78)}<p style="font-size:18px;line-height:1.35">${aide}</p></div>
    <button class="btn" style="width:310px;height:92px;padding:0;font-size:${libre ? 24 : 34}px" ${libre ? 'disabled' : ''} onclick="${clic}">${va}</button></div>
  </div></div>`));
}
function lancer() { S.chrono = { a: D.a, t: Date.now() }; sauver(); bip([523, 659, 784]); route(); }
function route(sur) {
  if (S.chrono.f) return fini();
  const x = ACTIVITES[S.chrono.a];
  montrer(nomme(`<img class="abs" src="${decor(ileDe(x.type).fond)}" alt="" style="inset:0;width:100%;height:100%;object-fit:cover"><div class="abs" style="inset:0;background:linear-gradient(#2B2140D0, #2B214070 30%, #2B214000 46% 70%, #2B214090)"></div><div class="scene">
  <div class="abs" style="left:28px;top:28px">${retour()}</div><button class="abs discret" style="right:28px;top:28px" onclick="${sur ? 'annuler()' : 'route(1)'}">${sur ? 'Oui, j’annule' : 'Annuler'}</button>
  <div class="abs row badge" style="left:50%;top:30px;transform:translateX(-50%)">${CHRONO(34, 1)}${x.nom}, c’est parti</div>
  <div class="abs col" style="left:0;right:0;top:110px;align-items:center;gap:16px;text-align:center;color:#FFF6DE"><h1 class="titre" style="font-size:72px">Pose l’iPad et file !</h1><p style="font-size:23px;text-shadow:0 2px 4px #2B2140">L’écran peut s’éteindre, le chrono continue. Si tu joues ailleurs, il fait une pause.</p></div>
  <div class="abs" style="left:425px;bottom:136px">${coureur(330, 210)}</div>
  <div class="abs" id="pincR" style="left:22px;bottom:14px">${img('pincette', 170)}</div><div class="abs bulle" data-de="#pincR img" style="left:196px;bottom:92px;width:216px;font-size:17px" role="status">${sur ? 'Annuler ? Touche encore une fois, et ce chrono n’a jamais existé.' : 'Le temps ? C’est une surprise. J’adore ne rien dire.'}</div>
  <button class="abs btn" style="left:425px;top:694px;width:350px;height:104px;padding:0;font-size:42px" onclick="fini()">J’ai fini !</button></div>`));
}
function annuler() { S.chrono = null; sauver(); carte('Annulé. Je n’ai rien vu. J’ai les yeux trop hauts.'); }
// Le chrono n'avance que sur son écran (#pincR) ou écran caché : ailleurs dans le jeu, chaque battement décale son départ. Plus de 3 s entre deux : l'iPad dormait
let BATTU = Date.now(), DECALE;
function battre() {
  const m = Date.now(), d = m - BATTU;
  BATTU = m;
  if (S.chrono && !S.chrono.f && !document.hidden && !$('#pincR') && d > 0 && d <= 3000) { S.chrono.t = Math.min(m, S.chrono.t + d); DECALE = true; }
}
addEventListener('load', () => setInterval(battre, 1000));
document.addEventListener('visibilitychange', () => { BATTU = Date.now(); if (document.hidden && DECALE) { DECALE = false; sauver(); } });
// f : l'heure d'arrivée, gardée tant que rien n'est noté (oubli, moins d'une minute)
function fini() {
  const c = S.chrono;
  c.f ??= Date.now(); sauver(); bip([784, 659]);
  const m = Math.floor((c.f - c.t) / 6e4);
  D = { a: c.a, m, r: -1, j: iso(new Date(Math.min(c.t, c.f))), o: 'chrono' };
  if (m < 0 || m > OUBLI) return oubli();
  if (!m) return tropCourt();
  S.chrono = null; noteTout(); points();
}
function tropCourt() {
  const s = Math.floor((S.chrono.f - S.chrono.t) / 1000);
  fondPari(`<div class="abs col" style="left:40px;right:40px;top:90px;gap:12px;align-items:center;text-align:center"><h1 class="titre" style="font-size:104px">${s} seconde${s_(s)}</h1><p style="font-size:26px">Les points démarrent à une minute.</p></div>
  <div class="abs" style="left:56px;bottom:34px">${img('pincette', 290)}</div><div class="abs bulle" data-de="img[src*=pincette]" style="left:240px;bottom:306px;width:330px;font-size:21px;line-height:1.35;color:var(--k);padding:16px 22px" role="status">Déjà ? Je n’ai même pas eu le temps de bâiller.</div>
  <div class="abs col" style="right:90px;top:400px;width:420px;gap:22px;color:var(--k)"><button class="btn" style="height:104px;font-size:40px" onclick="jeContinue()">Je continue</button><button class="btn sec" style="height:70px;font-size:22px" onclick="S.chrono=null;sauver();carte()">J’arrête là</button></div>`);
}
// Le temps arrêté ne compte pas
function jeContinue() { const c = S.chrono; c.t += Date.now() - c.f; delete c.f; sauver(); route(); }

/* ---------- Le pari de Pincette, puis le vrai temps ---------- */
const PARIS = [[240, '4 h', 'Quatre heures. Au moins. J’ai eu le temps de vieillir.'], [1, '1 min', 'Une minute. J’ai cligné d’un œil, tu étais revenue.'], [17.5, '17 min 30', 'Dix-sept minutes et demie. J’ai compté les mouettes. Surtout une.'], [2880, '2 jours', 'Deux jours. Ma barbe a poussé. Je n’ai pas de barbe.'], [45, '45 min', 'Trois quarts d’heure. J’ai demandé à une huître. Elle n’a pas dit non.']];
const fondPari = h => montrer(nomme(`<div class="rayons" style="--a:#2F6F84;--b:#3B8096;--o:50% 50%;height:100%"></div><div class="scene" style="color:#FFF6DE">${h}</div>`));
const diPari = () => parle(D.q[2], voix('pincette'));
function pari() {
  D.q = hasard(PARIS);
  fondPari(`<div class="abs col" style="left:40px;right:40px;top:44px;gap:12px;align-items:center;text-align:center"><h1 style="font-size:44px">Petit jeu : devine ton temps !</h1><p style="font-size:21px">Ton temps est déjà noté. Le pari ne change rien aux points.</p></div>
  <div class="abs bulle" data-de="img[src*=pincette]" style="left:44px;bottom:306px;width:330px;font-size:21px;line-height:1.35;color:var(--k);padding:16px 22px" role="status"><b style="color:#A8432F">Le pari de Pincette</b><br>${D.q[2]}</div>
  <div class="abs" style="left:56px;bottom:34px">${img('pincette', 290)}</div><button class="abs rond" style="left:352px;bottom:60px" onclick="diPari()" aria-label="Réécouter Pincette">${HP}</button>
  <div class="abs col" style="left:440px;right:48px;top:196px;gap:20px;color:var(--k)"><h2 style="font-size:30px;color:#FFF6DE">Et toi, tu paries…</h2><div class="choix8">${[5, 10, 15, 20, 30, 45, 60, 90].map(m => `<button class="tuile" onclick="D.p=${m};revelation()">${duree(m)}</button>`).join('')}</div>
  <div class="row carte" style="margin-top:18px;padding:16px 24px;gap:18px;font-size:18px">${COURONNE}<span>Le plus proche gagne une couronne.<br>Elle est en carton. Pincette la veut quand même.</span></div></div>
  <button class="abs discret" style="right:48px;bottom:30px" onclick="revelation()">Passer</button>`);
  diPari();
}
function revelation() {
  // Sans pari (elle a passé), p est absent : ni repère pour elle, ni couronne
  const v = D.m, p = D.p, a = p > 0, [q, dq] = D.q, ep = Math.abs(p - v), eq = Math.abs(q - v), pres = ep <= Math.max(3, v * .2), toi = a && ep <= eq, lui = a && eq <= ep;
  const [pts] = gain(), f = EFFORT[ACTIVITES[D.a].effort], vieux = battus(autres(), ligne()).seance;
  const calcule = pts === gagne(D.a, v, D.o) ? `${duree(v)} × ${String(f).replace('.', ',')} point${s_(f)} par minute, + ${100 * BONUS_CHRONO} % grâce au chrono = <span style="white-space:nowrap">+${pts}</span>` : pts ? `+${pts} point${s_(pts)} : tu as fait le plein pour cette journée !` : 'Tu avais déjà fait le plein pour cette journée. Quelle forme !';
  const max = [30, 60, 90, 120].find(m => m >= Math.max(p || 0, v)), pas = { 30: 5, 60: 10, 90: 15, 120: 30 }[max], X = m => 840 * m / max, hors = q > max, cache = calme ? '' : 'apres';
  const mot = vieux ? 'Un record battu ! Je le grave sur un coquillage. Il n’avait rien demandé.' : !a ? 'Tu passes ? Moi, je parie quand même. J’adore avoir raison tout seul.' : pres ? 'Tu as avalé une horloge ? Penche-toi, j’écoute. Oui, ça fait tic-tac.' : p > v ? 'Le temps s’étire quand on saute. C’est scientifique.' : 'Le temps a filé pendant que tu t’amusais. Il me fait ça à chaque sieste.';
  const prix = !a ? '' : toi && lui ? 'Égalité. On coupe la couronne en deux.' : toi ? 'La couronne est pour toi. Elle est en carton, ne la mouille pas.' : 'La couronne est pour moi. Enfin un peu de justice.';
  const croix = y => `<span class="couronne fin ${cache}" style="top:${y}px">${COURONNE}</span>`, vague = 'M4 20h20l8-14 12 28 12-28 12 28 8-14h66';
  parle('');
  fondPari(`<div class="abs col" style="left:0;right:0;top:26px;align-items:center;gap:6px;text-align:center"><h1 style="font-size:34px" class="fin ${cache}">${p === v ? 'Pile !' : pres ? 'Presque pile !' : 'Surprise !'}</h1><div class="f titre" id="vrai" style="font-size:88px" aria-label="${duree(v)}">${duree(calme ? v : 0)}</div><p style="font-size:21px" class="fin ${cache}">Ton vrai temps. À peu près ${comme(v)}.</p></div>
  <div class="abs ligneT"><i id="or" style="width:${calme ? X(v) : 0}px"></i></div>
  <div class="abs" style="left:114px;top:396px;width:832px;height:40px">${Array.from({ length: max / pas + 1 }, (_, i) => `<b class="grad" style="left:${100 * i * pas / max}%">${i ? duree(i * pas) : '0'}</b>`).join('')}</div>
  ${hors ? `<svg class="abs" style="left:946px;top:396px" width="150" height="40" viewBox="0 0 150 40" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${vague}" stroke="#3B2436" stroke-width="13"/><path d="${vague}" stroke="#FFF3D6" stroke-width="6"/></svg>` : ''}
  ${a ? `<div class="abs repere pop" id="rtoi" style="left:${110 + X(p)}px;top:210px"><span class="tige" style="top:100px;height:88px"></span><span class="tetex" style="top:30px;background-image:url(${src('av' + S.av)})"></span><span class="eti" style="top:116px">Toi : ${duree(p)}</span>${toi ? croix(-6) : ''}</div>` : ''}
  <div class="abs repere pop" id="rlui" style="left:${hors ? 1070 : 110 + X(q)}px;top:${hors ? 386 : 444}px"><span class="tige" style="height:${hors ? 50 : 104}px;top:${hors ? 46 : -8}px"></span><span class="tetex" style="top:86px;background:#8FC4CF url(${src('pincette')}) 50% 40%/108%"></span><span class="eti" style="top:176px">Pincette : ${dq}</span>${lui ? croix(46) : ''}</div>
  <div class="abs repere fin ${cache}" id="rvrai" style="left:${110 + X(v)}px;top:364px"><span style="top:0;margin-left:-32px">${CHRONO(64)}</span><span class="eti" style="top:92px;background:#FBD98A">Vrai temps</span></div>
  <div class="abs" style="left:26px;bottom:14px">${img('pincette', 136)}</div><div class="abs bulle fin ${cache}" data-de="img[src*=pincette]" style="left:184px;bottom:24px;width:560px;font-size:18px;color:var(--k)" role="status">${mot} ${prix}</div>
  <div class="abs col" style="right:28px;bottom:24px;width:380px;gap:10px;align-items:center;text-align:center"><b id="calc" class="f fin ${cache}" style="font-size:22px;line-height:1.3;text-wrap:balance">${calcule}</b><button class="btn" style="width:320px;height:82px" onclick="valider()">Continuer</button></div>
  <div class="abs row carte fin ${cache}" style="left:22px;top:24px;width:280px;padding:8px 10px;gap:10px;color:var(--k);font:700 18px/1.25 Mali">${COCHE}<span>${ACTIVITES[D.a].nom}, ${duree(v)} : c’est noté. Tu n’as rien à ajouter.</span></div>
  ${vieux ? `<div class="abs ruban fin ${cache}" role="status"><div>${MEDAILLE}<b class="f">Nouveau record !</b><span>${duree(v - vieux)} de mieux que ton ancien record ${deRecord(D.a)}</span></div></div>` : ''}`);
  const fanfare = () => { if (!vieux || !$('.ruban')) return; bip([784, 1047, 1319, 1047, 1568]); lance(1000, 130, 70); };
  if (calme) return fanfare();
  // Le vrai temps avance sur la ligne, puis tout le reste apparaît
  const e = $('#vrai'), t0 = performance.now() + 700;
  requestAnimationFrame(function avance_(n) {
    if (!e.isConnected) return;
    const u = Math.max(0, Math.min(1, (n - t0) / 1700)), k = 1 - (1 - u) ** 2;
    $('#or').style.width = X(v) * k + 'px'; e.textContent = duree(Math.max(1, Math.round(v * k)));
    if (u < 1) return requestAnimationFrame(avance_);
    app.querySelectorAll('.fin').forEach(x => { x.classList.remove('apres'); if (x.matches('.couronne, .ruban')) x.classList.add('tombe'); });
    queues(); bip([523, 659, 784, 1047]); setTimeout(fanfare, 600);
  });
}

/* ---------- Le chrono oublié ---------- */
const heure = t => { const d = new Date(t), m = d.getMinutes(); return `${d.getHours()} h${m ? ' ' + String(m).padStart(2, 0) : ''}`; };
function oubli() {
  const { t, f } = S.chrono, h = Math.floor((f - t) / 36e5), j = iso(new Date(t)), quart = Math.round(t / 9e5) * 9e5;
  const jourDit = j === jour() ? '' : quand(j).toLowerCase() + ' ';
  const fins = [15, 30, 60, 90, 120, 180].map(m => quart + m * 6e4).filter(x => x <= f), ok = m => `D.m=${m};D.o='memoire';points()`;
  fondPari(`<div class="abs col" style="left:40px;right:40px;top:44px;gap:12px;align-items:center;text-align:center"><h1 style="font-size:46px">Tu as fini vers quelle heure ?</h1><p style="font-size:21px">${f < t ? 'L’horloge de l’iPad a bougé en route. Elle aussi, elle fait du sport.' : `Tu es partie ${jourDit}à ${heure(t)}. Il est ${heure(Date.now())}. Le chrono, lui, court toujours.`}</p></div>
  <div class="abs bulle" data-de="img[src*=pincette]" style="left:44px;bottom:306px;width:320px;font-size:20px;color:var(--k);padding:16px 22px" role="status">${f < t ? 'Moi, je n’ai rien touché. J’ai des pinces, pas des doigts.' : `${h > 23 ? 'Une éternité' : `${h} heures`} que je tiens ce chrono. J’ai une crampe à la pince. La belle.`}</div><div class="abs" style="left:56px;bottom:34px">${img('pincette', 290)}</div>
  <div class="abs col" style="left:430px;right:48px;top:${fins.length ? 190 : 340}px;gap:18px;color:var(--k)">${fins.length ? `<div class="heures">${fins.map(x => `<button class="tuile col" onclick="${ok(Math.min(180, Math.floor((x - t) / 6e4)))}">${horloge(new Date(x).getHours(), new Date(x).getMinutes())}${heure(x)}</button>`).join('')}</div>` : ''}
  <button class="btn sec" style="height:88px;font-size:25px" onclick="${ok(30)}">Je ne sais plus<span style="display:block;font:600 17px/1.3 Mali">On compte 30 minutes, et on n’en parle plus.</span></button>
  <p style="text-align:center;font-size:18px;color:#FFF6DE">À peu près, ça suffit très bien.</p></div>`);
}

/* ---------- Un cours, puis les points ---------- */
// Noté tout de suite, avant de valider : fermer l'appli ne perd rien
function noteTout() {
  const e = ligne();
  S.log.push(e); S.oups = { id: e.id, j: jour(), ami: S.ami }; sauver();
  D.c = e.id;
}
// Noté dès le premier toucher ; la flèche retour l'enlève
function seance(i) {
  const { a, m, d } = S.cours[i];
  if (d !== new Date().getDay()) return entrees(); // l'écran est resté ouvert la nuit
  D = { a, m, r: -1, j: jour(), o: 'cours', k: a };
  noteTout(); bip([523, 784]); points();
}
function points() {
  // Au chrono, la durée reste cachée : la question vient juste après
  const x = ACTIVITES[D.a], cours = D.o === 'cours', chrono = D.o === 'chrono', pret = D.r >= 0 || cours || chrono, f = EFFORT[x.effort], [pts, jauge] = gain();
  montrer(nomme(`<div class="row" style="height:100%;align-items:stretch">${panneau(cours ? 'retire();sauver();entrees()' : chrono ? 'valider()' : 'oubli()', pts, jauge, motDe())}
  <div class="col" style="flex:1;padding:34px 44px 44px;justify-content:space-between">
    <div class="col" style="gap:6px;min-height:54px"><h1 style="font-size:36px">${chrono ? 'Le chrono a tout noté !' : 'C’est noté !'}</h1>${cours || chrono ? `<p style="font-size:18px">${cours ? 'Tu peux t’arrêter là, ou dire' : 'Si tu veux, dis'} comment tu te sens.</p>` : ''}</div>
    <div class="carte row recap">${img('t_' + x.type, 112)}<div class="col" style="gap:8px;flex:1"><span class="f" style="font-size:${x.nom.length > 14 ? 28 : 36}px">${x.nom}</span>${chrono ? '<p style="font-size:21px">Et le temps ? Chut. D’abord, tu devines.</p></div>' : `<div class="row fois2"><b>${duree(D.m)}</b><span>×</span>${eclairs(x.effort)}<span>${String(f).replace('.', ',')} point${s_(f)} par minute</span></div></div><span class="f" style="font-size:54px;color:#A8432F">+${gagne(D.a, D.m, D.o)}</span>`}</div>
    <div class="col ${pret ? '' : 'cible'}" style="gap:18px"><h2 style="font-size:28px">Et tu te sens…</h2><div class="row" style="gap:20px">${visages('points', 'visage')}</div></div>
    <button class="btn" style="width:320px;height:92px;padding:0;align-self:flex-end;font-size:${pret ? 34 : 26}px" ${pret ? '' : 'disabled'} onclick="${chrono ? 'pari()' : cours ? 'valider()' : 'valider();OUBLIE=S.oups.id'}">${chrono ? 'Continuer' : pret ? 'C’est fait !' : 'Et tu te sens ?'}</button>
  </div></div>`));
}

/* ---------- Le temps des exercices : une ligne par jour et par activité ---------- */
let GAIN = { ev: [], pts: 0 }; // surprises et points gagnés, fêtés à la sortie des exercices
function noteExo(a, s, j, rattrape) {
  const av = calcul(), avant = S.log, v = avant.find(e => e.o === 'exos' && e.a === a && e.j === j) || { j, a, m: 0, r: -1, x: S.max, ami: S.ami, o: 'exos', s: 0, d: Date.now() };
  s = Math.round(s);
  const t = 60 * v.m + v.s % 60 + s, e = { ...v, id: Date.now(), m: Math.floor(t / 60), s: t % 60 };
  const plus = gagne(a, e.m) - gagne(a, v.m), reste = Math.max(0, S.max - (av.parJour[j] || 0));
  // Jauge pleine : les points de la ligne sont fixés, pour ne rien prendre aux autres créatures
  if (v.p >= 0 || plus >= reste) e.p = (v.p ?? gagne(a, v.m)) + Math.min(plus, reste);
  S.log = v.id ? avant.map(x => x === v ? e : x) : [...avant, e];
  const ap = calcul(), pts = ap.total - av.total;
  if (!GAIN.pts) PAS_VU = av.pos;
  GAIN.ev = [...GAIN.ev.filter(x => !x.cad), ...blasonsGagnes(avant, S.log), ...suites(av, ap), ...pts && !rattrape ? trouve() : []];
  GAIN.pts += pts;
  sauver();
  return { e, pts, plein: pts < plus };
}
function recolte() {
  const { ev, pts } = GAIN;
  GAIN = { ev: [], pts: 0 };
  if (!ev.length && !pts) { carte('Tes secondes sont au chaud. Je dors dessus.'); return [...app.children].forEach(patiente); }
  surprises(ev, pts ? `+${pts} point${s_(pts)}. Tout seuls. Moi aussi, je veux qu’on me compte.` : '');
}

/* ---------- Espace parent : ses cours, et une activité à ajouter ---------- */
const bonsCours = l => l.filter(c => A_LA_MAIN.includes(c?.a) && DUREES_COURS.includes(c.m) && [0, 1, 2, 3, 4, 5, 6].includes(c.d)).slice(0, COURS_MAX).map(({ a, m, d, s }) => ({ a, m, d, ...(jourVrai(s, 0, 6) && { s }) }));
const dimanche = () => jour((7 - new Date().getDay()) % 7);
const menuP = (nom, l, v, plus, st = '') => `<select aria-label="${nom}" style="${st}" ${plus}>${l.map(([k, t]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
function sesCours() {
  const chg = (i, k) => `onchange="S.cours[${i}].${k}=+this.value;sauver();parent('Enregistré')"`;
  return `<div class="col nouv" style="flex:none"><h2>Ses cours</h2><span>Le bon jour, un toucher suffit pour les compter, avec cette durée.</span>
    ${S.cours.map((c, i) => `<div class="cours1">${img('t_' + ACTIVITES[c.a].type, 34)}${menuP('Activité', A_LA_MAIN.map(k => [k, ACTIVITES[k].nom]), c.a, chg(i, 'a'), 'grid-column:2/4')}<button class="b" aria-label="Enlever ce cours" onclick="S.cours.splice(${i},1);sauver();parent('Cours enlevé')">✕</button><i></i>${menuP('Jour', [1, 2, 3, 4, 5, 6, 0].map(d => [d, LONGS[d]]), c.d, chg(i, 'd'))}${menuP('Durée', DUREES_COURS.map(m => [m, duree(m)]), c.m, chg(i, 'm'))}<i></i><i></i><button class="b ${pause(c) ? 'n' : ''}" style="grid-column:2/4;width:auto;font-size:15px" onclick="S.cours[${i}].s=${pause(c) ? `''` : 'dimanche()'};sauver();parent('Enregistré')">${pause(c) ? 'Remettre cette semaine' : 'Pas cette semaine'}</button></div>`).join('') || '<b>Aucun cours pour l’instant.</b>'}
    ${S.cours.length < COURS_MAX ? `<button class="b n" onclick="S.cours.push({a:0,m:60,d:new Date().getDay()});sauver();parent('Cours ajouté')">Ajouter un cours</button>` : `<span>${COURS_MAX} cours au plus.</span>`}
    ${S.cours.length || S.vacances ? `<button class="b ${S.vacances ? 'n' : ''}" onclick="S.vacances=!S.vacances;sauver();parent('Enregistré')">${S.vacances ? 'Vacances : reprendre les cours' : 'Vacances : tout mettre en pause'}</button>` : ''}</div>`;
}
function ajoute() {
  const js = [0, 1, 2, 3, 4, 5, 6].map(i => { const j = jour(-i), d = date(j); return [j, i ? `${LONGS[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}` : 'Aujourd’hui']; });
  boite(`<h2>Ajouter une activité</h2><span>Une longue sortie sans chronomètre, par exemple.</span><label>Activité${menuP('Activité', ACTIVITES.map((x, i) => [i, x.nom]), 3, 'id="aja"')}</label>
  <div class="row" style="gap:12px"><label style="flex:1">Jour${menuP('Jour', js, js[0][0], 'id="ajj"')}</label><label style="flex:1">Durée${menuP('Durée', DUREES_P.map(m => [m, duree(m)]), 60, 'id="ajm"')}</label></div>
  <div class="row" style="gap:10px"><button class="b n" style="flex:1" onclick="D={j:$('#ajj').value,a:+$('#aja').value,m:+$('#ajm').value,r:-1,o:'parent'};S.log.push(ligne());sauver();parent('Activité ajoutée')">Ajouter</button><button class="b" onclick="parent()">Annuler</button></div>`);
}
const DUREES_P = [5, 10, 15, 20, 30, 45, 60, 75, 90, 105, 120, 150, 180];
