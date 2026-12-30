/* ---------- Le chemin : une étape = un booster, un boss au milieu et un à la fin ---------- */
const etapes = () => S.pas / BOOSTER, milieu = n => Math.ceil(n / 2), NB_BOSS = 2 * CHAPITRES.length;
// Étape où attend le prochain boss, comptée depuis le tout début
const mur = () => S.boss >= NB_BOSS ? Infinity : Math.floor(S.boss / 2) * etapes() + (S.boss % 2 ? etapes() : milieu(etapes()));
// Six boss par île : cinq créatures, puis le gardien
function boss(j = S.boss) {
  const i = Math.floor(j / 6), o = ILES[i], m = j % 6;
  if (m === 5) return { nom: o.gardien, img: o.img, ile: o, gardien: i, ...DUELS[i] };
  const [id, st, debut] = BOSS[o.type][m];
  return { nom: creature(id).noms[st - 1], img: id + st, ile: o, fond: o.fond, debut, touche: [...AIE].sort(() => Math.random() - .5), fin: hasard(BRAVO) };
}
const barre = (b = boss()) => nomme(b.appel || `${b.nom} te barre la route !`);

let PAS_VU; // là où elle a vu son personnage la dernière fois
let CH;
function courbe(t) {
  const P = CH.pts, u0 = t * 14 / CH.n, i = Math.max(0, Math.min(13, Math.floor(u0))), u = u0 - i, p = k => P[Math.max(0, Math.min(14, k))], [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
  return [0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3));
}
const recul = y => .46 + .54 * Math.max(0, (y - CH.loin) / (780 - CH.loin));
const troncon = (de, a) => Array.from({ length: Math.max(2, Math.ceil((a - de) * 14) + 1) }, (_, i, n = Math.max(1, Math.ceil((a - de) * 14))) => courbe(de + (a - de) * i / n).map(v => v.toFixed(1)).join(' ')).join('L');
function ruban(l, dy = 0) {
  const g = [], d = [], pas = CH.n / 14, bord = k => 1.9 * Math.sin(k * 1.3 + l) + 1.6 * Math.sin(k * 2.9 + dy); // bords irréguliers
  for (let t = -.7 * pas; t <= CH.n + .001; t += .05 * pas) {
    const [x, y] = courbe(t), [x1, y1] = courbe(t - .02), [x2, y2] = courbe(Math.min(CH.n, t + .02)), h = Math.hypot(x2 - x1, y2 - y1) || 1, w = l * recul(y), i = g.length, u = (y1 - y2) / h, v = (x2 - x1) / h * .55, [a, b] = [w + bord(i), w + bord(i + 40)];
    g.push(`${(x + u * a).toFixed(1)} ${(y + v * a + dy).toFixed(1)}`); d.unshift(`${(x - u * b).toFixed(1)} ${(y - v * b + dy).toFixed(1)}`);
  }
  return `M${g.join('L')}L${d.join('L')}Z`;
}
function pierre(i, boss, ouvert) {
  const [x, y] = courbe(i), k = recul(y) * CH.k * (boss ? 1.45 : 1), [b, h] = boss ? ['#7E2B22', '#D8644F'] : ouvert ? ['#A06F1C', '#FFD97A'] : ['#6E6672', '#D8D0C4'];
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)})"><ellipse cy="11" rx="40" ry="19" fill="#2B2140" opacity=".3"/><path d="M-35 0v7a35 16 0 0 0 70 0V0z" fill="${b}" stroke="#3B2436" stroke-width="3"/><ellipse rx="35" ry="16" fill="${h}" stroke="#3B2436" stroke-width="3"/><ellipse rx="26" ry="10.5" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>${ouvert && !boss ? '<path d="M0-9l3.5 6 9 .8-6.5 4.2 2 6.500L0 5l-8 3.500 2-6.500-6.500-4.200 9-.8z" fill="#fff" stroke="#A06F1C" stroke-width="1.5"/>' : ''}</g>`;
}
function chemin(mot) {
  const C = calcul(), n = etapes(), c = Math.min(CHAPITRES.length - 1, Math.floor(S.boss / 2)), i = Math.floor(c / 3), o = ILES[i];
  if (suite(C) >= 0 || !S.lus.length) { PAS_VU = C.pos; return carte(mot); }
  const t = Math.min(n, C.pos - c * n), t0 = Math.max(0, Math.min(t, (PAS_VU ?? C.pos) - c * n)), fini = S.boss >= NB_BOSS, b = C.bloque && boss();
  CH = { pts: CHEMIN, loin: 420, ...ROUTES[o.type], n, k: Math.min(1, 16 / n) };
  // Les boosters pas encore ouverts attendent sur les dernières pierres atteintes
  const nb = boostersPrets(C), la = Math.floor(t + 1e-6) - (C.bloque ? 1 : 0), boo = k => k > la - nb, reste = Math.ceil((Math.floor(C.pos) + 1) * BOOSTER - C.voyage);
  const fond = decor(o.fond), haut = /\/c_/.test(fond), h = hote(), milieux = [milieu(n), n], debut = debute();
  const txt = b ? barre(b) : fini ? 'Les 8 îles sont libres !' : `Encore ${reste} point${s_(reste)} avant le booster`;
  const gard = !fini && S.boss % 6 === 4 && t < 1 && (o.gardien === 'Pincette' ? 'Je t’attends au bout du chemin. Oui, moi. Ne ris pas.' : `${o.gardien} s’échauffe au bout du chemin. Avec ses vieux os, on a le temps.`);
  const dit = [mot, nb && la > 0 ? nb > 1 ? `${nb} boosters à ouvrir ! Touche les paquets.` : 'Un booster à ouvrir ! Touche le paquet.' : ''].filter(Boolean).join(' ');
  const lui = c === CHAPITRES.length - 1; // au dernier chapitre, Pincette attend au bout du chemin
  const derriere = C.bloque ? Math.floor(C.voyage - C.pos * BOOSTER) : 0;
  const choses = Array.from({ length: debut ? 1 : n }, (_, k) => k + 1).map(k => {
    const [x, y] = courbe(k), e = recul(y) * CH.k, g = milieux.indexOf(k), z = Math.round(y), ici = k <= la, pack = boo(k) ? `<button class="chose" style="left:${x}px;top:${y + 4}px;z-index:${z}" data-b="${k}" onclick="${ici ? `surprises([{boo:1}],'')` : `murmure('Celui-là, c’est l’étape ${k}. Encore ${Math.max(1, Math.ceil((c * n + k) * BOOSTER - C.voyage))} points. Il ne s’envolera pas.')`}" aria-label="Booster de l’étape ${k}"><span class="pk ${ici ? 'pret' : ''}"><span class="halo"></span>${paquet(Math.round((g < 0 ? 46 : 58) * e))}</span></button>` : '';
    if (g < 0) return pack;
    const j = 2 * c + g, B = boss(j), battu = S.boss > j, w = Math.round(158 * (g ? Math.max(.84, e) : e)), la2 = b && S.boss === j;
    return `<button class="chose garde ${battu ? 'vaincu' : la2 ? 'defie' : ''}" style="left:${x + (battu ? 74 * e : 0)}px;top:${y + 8}px;z-index:${z}" onclick="${la2 ? 'combat()' : `murmure('${battu ? `${B.nom} fait semblant de ne pas te voir.` : `${B.nom} t’attend à l’étape ${k}. Ses boucliers sont déjà enfilés.`}')`}" aria-label="${B.nom}">${img(B.img, w)}<span class="plaque">${battu ? 'Duel gagné !' : B.nom}</span></button>${battu ? pack : ''}`;
  }).join('');
  montrer(`<div id="lieu"><img src="${fond}" alt="" style="left:-30px;top:${haut ? -455 : -102}px;width:1239px">
    <svg viewBox="0 0 1180 820"><path d="${ruban(31, 5)}" fill="${CH.route[0]}" opacity=".6"/><path d="${ruban(27)}" fill="${CH.route[1]}"/><path d="${ruban(15, -2)}" fill="${CH.route[2]}" opacity=".55"/></svg>
    <svg viewBox="0 0 1180 820"><path d="M${troncon(0, n)}" fill="none" stroke="${CH.route[0]}" stroke-width="4" stroke-dasharray="1 15" stroke-linecap="round" opacity=".75"/><path id="fait" fill="none" stroke="#C9503F" stroke-width="6" stroke-dasharray="1 15" stroke-linecap="round"/>${Array.from({ length: n }, (_, k) => pierre(k + 1, !debut && milieux.includes(k + 1), k + 1 <= la)).join('')}</svg>
    ${choses}<div class="chose" id="moi">${img('garde' + S.av, 100)}</div>${h.id ? `<div class="chose" id="ami">${perso(h.id, h.st, 78)}</div>` : ''}</div>
  <div class="abs row" style="left:22px;top:18px;gap:14px">${retour()}<div class="carte row" style="padding:10px 16px;gap:14px"><span class="col" style="gap:5px;width:330px"><b style="font-size:15px">${o.nom} · Chapitre ${c + 1}</b><span class="f" style="font-size:20px">${CHAPITRES[c].titre}</span><span class="jauge" style="height:18px"><i style="width:${b || fini ? 100 : 100 * (C.voyage / BOOSTER % 1)}%"></i></span><b style="font-size:16px" id="but2">${txt}</b></span><span class="col" style="align-items:center;gap:0${debut ? ';display:none' : ''}"><span class="f" style="font-size:34px;line-height:1">${Math.floor(t + 1e-6)}<span style="font-size:20px">/${n}</span></span><b style="font-size:14px">étapes</b></span></div></div>
  <button class="abs carte col" style="right:22px;top:18px;padding:8px 18px 6px;gap:2px;align-items:center;font-size:19px" onclick="histoire()" aria-label="Histoire">${LIVRE}<span class="f">Histoire</span></button>
  ${lui ? '' : `<button class="abs" id="pin" style="right:16px;bottom:120px" onclick="murmure(hasard(PINCETTE))" aria-label="Pincette">${img('pincette', 104)}</button>`}
  <div class="abs bulle" role="status" data-de="${lui ? '.garde[aria-label=Pincette]' : '#pin'} img" style="right:22px;bottom:238px;width:222px;padding:9px 14px;font-size:16px" onclick="masquer(this)">${dit || (debut ? 'Une heure d’escrime, et ce paquet est à toi. Tu as déjà bougé aujourd’hui ? Raconte.' : b?.appel ? 'Oui, le dernier boss, c’est moi. Trois assauts. Et je n’ai PAS sommeil.' : b ? derriere > 0 ? `${derriere} points t’attendent juste derrière. Trois assauts, et on passe !` : 'Trois assauts, et on passe. Moi, je tiens ton écharpe.' : gard || hasard(PINCETTE))}</div>
  ${b ? `<button class="btn sec abs" style="left:92px;top:176px;height:58px;font-size:20px" onclick="${bouton()[0]}">${bouton()[1]}</button>` : ''}
  ${debut && !S.chrono ? `<button class="btn sec abs" style="right:300px;bottom:22px;height:88px;padding:0 24px;font-size:20px" onclick="defi()">Pas encore ?<br>Bouge ${txtDuree()}</button>` : ''}
  <button class="btn abs ${b || debut ? 'appel' : ''}" style="right:24px;bottom:22px;height:88px;padding:0 34px;font-size:30px" onclick="${b ? 'combat()' : bouton()[0]}">${b ? 'Au combat !' : bouton()[1]}</button>`);
  cadrer(); queues(); ambiance(o.type);
  PAS_VU = C.pos;
  marcher(t0, t, b);
}
function poser(t, sens, arret) {
  const met = (e, t, w, dx, d = 0) => { const [x, y] = courbe(t), k = Math.max(.62, recul(y)) * Math.max(.8, CH.k); e.style.cssText = `left:${x - dx * k}px;top:${y + 8 * k + d}px;z-index:${Math.round(y) + 1};transform:translate(-50%,-100%) scale(${sens * k * w},${k * w})`; };
  met($('#moi'), t, 1.3, arret);
  if ($('#ami')) met($('#ami'), Math.max(0, t - .34 * CH.n / 14), 1, arret, 3);
  $('#fait').setAttribute('d', t > .05 ? 'M' + troncon(0, t) : '');
}
function marcher(de, a, b) {
  const arret = Math.abs(a - Math.round(a)) < .01 && a > .5 ? b ? a === CH.n ? 190 : 104 : 58 : 0, l = $('#lieu');
  if (calme || a - de < .01) return poser(a, 1, arret);
  const duree = Math.min(6000, Math.max(700, (a - de) * 1300 * 14 / CH.n)), t0 = performance.now();
  let pied = -1;
  l.classList.add('va');
  const pas = m => {
    if (!l.isConnected) return;
    const u = Math.min(1, Math.max(0, m - t0) / duree), t = de + (a - de) * u, s = courbe(Math.min(CH.n, t + .03))[0] < courbe(t)[0] ? -1 : 1;
    poser(t, u < 1 ? s : 1, arret * Math.max(0, u * 5 - 4));
    const q = Math.floor(m / 300); if (q !== pied && u < 1) { pied = q; note(q % 2 ? 220 : 196, 0, .06, .05); }
    if (u < 1) return requestAnimationFrame(pas);
    l.classList.remove('va');
    if (l.querySelector('.pret')) bip([784, 988]); else if (b) bip([220, 175, 147]);
  };
  poser(de, 1, 0); requestAnimationFrame(pas);
}

/* ---------- Le boss : trois duels de suite, du plus léger au plus combatif ---------- */
let COMBAT;
const MANCHES = ['Premier assaut : on s’échauffe', 'Deuxième assaut : ça se corse', 'Dernier assaut : à toi de jouer !'];
const tireDuel = (n, pris) => tireDefi(d => d.boss === n + 1, pris);
// Certains boss sont des dames
const accorde = (t, b = X?.boss && COMBAT.B) => b && /^(Comtesse|Professeure|Cheffe)|ette$/.test(b.nom) ? t.replace(/\bIl\b/g, 'Elle').replace(/\bil\b/g, 'elle') : t;
// Le combat en cours reste dans la sauvegarde jusqu'à la victoire ; js : le jour de chaque assaut gagné
const garderCombat = () => { S.combat = { j: COMBAT.j, n: COMBAT.n, d: COMBAT.pris.map(d => d.nom), js: COMBAT.js }; sauver(); };
function combat() {
  if (COMBAT?.j !== S.boss) {
    const B = boss(), c = S.combat?.j === S.boss ? S.combat : {}, n = borne(Math.floor(c.n) || 0, 0, 2);
    const pris = [0, 1, 2].map(i => DEFIS.find(d => d.boss === i + 1 && d.nom === c.d?.[i]) || tireDuel(i));
    COMBAT = { j: S.boss, n, B, pris, js: Array.from({ length: n }, (_, i) => estJour(c.js?.[i]) && c.js[i] <= jour() ? c.js[i] : jour()), dit: n ? 'Où en étions-nous ? Ah oui. Je perdais.' : B.debut };
    garderCombat();
  }
  arene();
}
const ecus = () => `<span class="ecus">${[0, 1, 2].map(i => `<svg class="${i < 3 - COMBAT.n ? '' : 'casse'}" width="44" height="50" viewBox="0 0 42 48"><path d="M21 3L39 9v14c0 12-8 19-18 22C11 42 3 35 3 23V9Z" fill="#D9E0E8" stroke="#3B2436" stroke-width="4" stroke-linejoin="round"/><path d="M21 9v30C13 35 8 30 8 22v-9Z" fill="#fff" opacity=".6"/></svg>`).join('')}</span>`;
function arene(choc) {
  const { B, n } = COMBAT, d = COMBAT.pris[n], fini = n === 3, fin = S.boss % 2 === 0;
  ambiance(fini ? '' : B.ile.type);
  montrer(`<img class="abs" src="${decor(B.fond)}" alt="" style="width:100%;height:100%;object-fit:cover"><div class="abs" style="inset:0;background:linear-gradient(#2B2140C0,#2B214050 45%,#2B2140A0)"></div>
  <div class="abs row" style="left:28px;right:28px;top:24px;justify-content:space-between;color:#FFF6DE">${fini ? '<span style="width:144px"></span>' : `<button class="btn sec" style="height:54px;font-size:18px" onclick="chemin('On reviendra. Rien ne presse.')">Revenir plus tard</button>`}<h1 class="titre" style="font-size:42px">${B.nom}</h1>${ecus()}</div>
  <div class="scene" style="pointer-events:none"><div class="abs" style="left:44px;bottom:40px">${img('garde' + S.av, 300)}</div><div class="abs ${choc ? 'choc' : fini ? '' : 'bob'}" id="gardien" style="right:36px;bottom:40px">${img(fini && B.img === 'pincette' ? 'pincettedort' : B.img, 330)}</div>
  <div class="abs bulle" data-de="#gardien img" role="status" style="right:36px;bottom:392px;width:276px;font-size:18px">${nomme(COMBAT.dit)}</div></div>
  <div class="abs carte col pop" style="left:50%;top:142px;width:430px;margin-left:-215px;padding:22px 24px;gap:12px;align-items:center;text-align:center"><div class="row" style="gap:10px">${[0, 1, 2].map(i => `<i class="rang f ${i < n ? 'fait' : i === n ? 'la' : ''}">${i < n ? '✓' : i + 1}</i>`).join('')}</div>
  ${fini ? `<h1 style="font-size:36px">${B.gardien >= 0 ? `${B.ile.nom} libérée !` : fin ? 'Chapitre terminé !' : 'Victoire !'}</h1><b>${B.gardien >= 0 ? B.bilan || `${B.nom} a retrouvé la mémoire, et l’île ses couleurs.` : fin ? 'La suite de l’histoire s’ouvre.' : 'Le chemin est libre, et son booster est à toi.'} +${3 * DEFI} points d’énergie !</b><button class="btn" onclick="surprises(EV,'${fin ? '' : 'Le chemin est libre !'}')">Continuer</button>`
    : `<h2 class="row" style="font-size:27px;gap:10px">${img('t_' + d.type, 40)}${d.nom}</h2><b>${accorde(d.mot, B)}</b><b style="color:#8A5A32">${MANCHES[n]}<br>${txtDuree()}</b><button class="btn" onclick="X={d:COMBAT.pris[COMBAT.n],h:hote(),boss:1};gestes()">${n ? 'Je suis prête !' : 'C’est parti !'}</button>${n ? '<span style="font-size:15px">Souffle un peu, bois de l’eau. On t’attend.</span>' : '<span style="font-size:15px">Pose l’iPad bien en vue et fais de la place.</span>'}<button class="btn sec" style="height:54px;font-size:17px" onclick="autreDefi()">Un autre duel</button>`}</div>`);
  if (!fini) eveil(app.firstElementChild);
}
function autreDefi() {
  COMBAT.pris[COMBAT.n] = tireDuel(COMBAT.n, COMBAT.pris); garderCombat(); arene();
}
// Un défi réussi casse un bouclier ; au troisième, le boss laisse passer
function touche() {
  COMBAT.js[COMBAT.n++] = jour(); ambiance('');
  if (COMBAT.n < 3) { garderCombat(); COMBAT.dit = COMBAT.B.touche[COMBAT.n - 1]; arene(1); parle('Touché !'); return bip([880, 1175, 220]); }
  const av = calcul(), g = COMBAT.B.gardien, id = hote().id || '';
  S.boss++; S.combat = null;
  COMBAT.pris.forEach((d, i) => S.defis.push({ j: COMBAT.js[i], id, b: 1, d: d.nom }));
  if (g >= 0 && !S.duels.includes(g)) S.duels.push(g);
  sauver();
  const ap = calcul();
  EV = suites(av, ap);
  // Fin de chapitre : ses derniers boosters s'ouvrent avant de changer de chemin
  if (S.boss % 2 === 0) EV.unshift(...Array.from({ length: boostersPrets(ap) }, () => ({ boo: 1 })));
  else PAS_VU = av.pos;
  COMBAT.dit = COMBAT.B.fin; arene(1); parle('Victoire !');
  bip([523, 659, 784, 1047, 784, 1047, 1319]); lance(590, 420, 80); lance(590, 400, 14, 'etoile');
}
