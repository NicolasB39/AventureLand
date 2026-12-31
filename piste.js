/* ---------- La piste : les jetons glissent, le geste tombe quand un jeton touche la cible ---------- */
// Gestes toniques comptés en secondes : secondes par temps, puis leurs jetons
const CADENCE = { court: [.4, 'pas'], volant: [.4, 'pas'], petitspas: [.5, 'pas'], genoux: [.6, 'pas'], grimpe: [.6, 'pas'], avance: [1.5, 'va'], avanceV: [.75, 'va'], crabe: [.5, 'crabe'], danse: [.6], nage: [.8], poulpe: [.5], marmite: [.6], secoue: [.6] };
// Le moment fort de chaque geste : le numéro de sa pose dans gestes.js, le nombre de poses par temps, et sa place au temps suivant si elle change
const CALE = { fente: [2.56, 5], touche: [.55, 3], baisse: [.68, 3], saut: [2, 4], crepe: [1, 3], etoile: [2, 4], bonds: [1, 2], pierres: [1, 2], avance: [1.56, 3, 1.38], avanceV: [2, 2], nage: [1, 2], marmite: [0, 2], secoue: [0, 4], attrape: [1.6, 3], penche: [0, 2], tour: [0, 2], reverence: [.6, 4], graine: [2.6, 5], chat: [1.6, 4], respire: [0, 4], enjambe: [1.6, 5], drapeau: [1.6, 3] };
const TAPIS = 574, NB_JETS = 24, AVANCE_SON = .25, GEL = 4, VOL = .8; // VOL : ce que met le projectile du boss à arriver
const cibleX = () => X.boss ? 350 : 290;
// Pendant un duel : rouge pour attaquer, bleu pour esquiver ; doré partout ailleurs
const couleur = g => X.d.type !== 'acier' || !G[g].f ? '' : G[g].f === 'att' ? 'att' : 'esq';
const signeDe = g => G[g].signe || (G[g].f === 'saut' ? 'haut' : couleur(g) === 'att' ? 'epee' : '');
const SIGNES = {
  haut: '<path d="M12 2L22 13H16V22H8V13H2Z"/>', bas: '<path d="M12 22L2 11H8V2H16V11H22Z"/>', droite: '<path d="M22 12L11 22V16H2V8H11V2Z"/>', gauche: '<path d="M2 12L13 2V8H22V16H13V22Z"/>',
  pause: '<path d="M4 3H10V21H4ZM14 3H20V21H14Z"/>', epee: '<path d="M22 2L21 8 11 18 6 13 16 3ZM3 12L12 21 10 23 7.500 20.500 4 24 0 20 3.500 16.500 1 14Z"/>',
  fin: '<path d="M12 1L15 9 23 9 17 14 19 22 12 17 5 22 7 14 1 9 9 9Z"/>', gauchep: '<path d="M6 2C10 0 14 3 14 8 14 12 12 13 13 17 14 21 11 24 8 23 5 22 6 18 5 14 4 10 1 5 6 2Z"/>', droitep: '<path d="M18 2C14 0 10 3 10 8 10 12 12 13 11 17 10 21 13 24 16 23 19 22 18 18 19 14 20 10 23 5 18 2Z"/>'
};
const signe = s => s ? `<svg viewBox="0 0 24 24">${SIGNES[s]}</svg>` : '';

const pisteHTML = () => {
  const k = Math.min(2, devicePixelRatio * app.getBoundingClientRect().width / app.offsetWidth);
  return `<div id="piste" class="${X.boss ? 'duel' : ''}" style="--cx:${cibleX()}px"><div id="lueur"></div><div id="tapis"></div><i class="visee"><b></b></i><i class="visee"><b></b></i>
  <div id="modele"><canvas width="${Math.round(590 * k)}" height="${Math.round(482 * k)}" aria-hidden="true"></canvas></div><div id="jets">${'<div class="jet"></div>'.repeat(NB_JETS)}</div><p id="aide"></p></div>`;
};

const tourFait = () => Math.floor(X.e / X.d.et.length); // le nombre de tours déjà faits
/* Tout ce qui arrive pendant une étape, à l'heure de X.t : les jetons, les coups (à l'image) et les sons */
function partition(e) {
  const [k, , n, per, , g] = e, v = vitesse(e), lire = lecture(e), fin = k === 'f', doux = fin && finDouce(), vif = G[g].vif, fois = per > 0, cad = !fois && CADENCE[g], pied = cad && cad[1] === 'pas', total = dure(e);
  const jets = [], coups = [], sons = [], q = { jets, coups, sons, ordres: [], gels: [], c: 0, s: 0 };
  const coup = (t, f) => coups.push({ t, f }), bruit = (t, f) => sons.push({ t, f });
  let P = 1, T0 = 0, vit = 56;
  if (fois) {
    P = per / (per * v < 2 ? 2 : per * v > 3.5 ? 4 : 3);
    T0 = k === 'v' ? per : k === 'o' ? per / 2 : 0;
    vit = (fin ? 80 : 118) / P;
    let la = 0;
    for (let i = 0; i < n; i++) {
      const t = T0 + i * per, der = i === n - 1;
      let h = g, s;
      if (k === 'o') {
        // À deux ordres, ils alternent en partant du premier. Elle n'avance pas deux fois, et ne recule que si elle a avancé
        const l = X.d.ordres, o = l.length < 3 && !i ? ORDRES.find(o => o[2] === l[0]) : hasard(ORDRES.filter(o => l.includes(o[2]) && o !== q.ordres[i - 1]?.o && o[4] !== la)), [f, m, f2] = CALE.avance;
        [, , h, s] = o;
        // Reculer, c'est la deuxième moitié du geste ; sur place, elle reste là où elle a avancé
        q.ordres.push({ o, debut: o[4] === 0 ? m + f2 - f : 0, dx: la && o[4] === undefined ? 26 : 0 }); la = o[4] ?? la;
        coup(t - per / 2, () => { $('#consigne').textContent = o[0]; parle(o[0]); });
      } else if (!fin && (per >= 2.4 || der || per >= 1.2 && i % 2)) coup(t + .15, () => parle(der ? `${n}, dernier !` : String(i + 1)));
      const f = G[h].f, tir = X.boss && f !== 'att' && f;
      jets.push({ t, h, n: fin ? '' : i + 1, s: s || signeDe(h), c: couleur(h) + (fin ? ' serre' : ''), P: vif && !fin && P, tir, vague: k === 'v' });
      if (tir) { coup(t - VOL, () => bougeBoss('lance', .7)); bruit(t - VOL, w => joue(500, w, .35, .07, 'sine', 160)); }
      coup(t, () => { if (!fin) ecrit(i + 1); reagit(h, der); });
      if (vif) bruit(t - P, w => poum(w));
      bruit(t, w => tac(w, h, der && !fin, vif));
    }
  } else if (cad) {
    P = fin ? 1 / Math.ceil(v / cad[0]) : cad[0] / v;
    vit = (pied ? 86 : cad[0] > 1 ? 224 : 104) / P;
    for (let i = 0, t; (t = i * P) < total - .1; i++) {
      const b = i % 2;
      jets.push({ t, y: pied ? b : 0, c: pied ? 'pied ' + (b ? 'd' : 'g') : cad[0] > 1 ? 'grand' : 'moyen', s: pied ? b ? 'droitep' : 'gauchep' : cad[1] === 'va' ? b ? 'gauche' : 'droite' : cad[1] === 'crabe' ? i % 4 < 2 ? 'droite' : 'gauche' : '' });
      if (pied || cad[0] > 1) coup(t, poudre);
      if (cad[0] > 1 && i) bruit(t - P / 2, w => poum(w, .6));
      bruit(t, w => cadence(w, b));
    }
  } else if (k === 's') {
    vit = 110;
    for (let t = 9; t < n - GEL - 1; t += GEL + 7 + Math.random() * 6) {
      q.gels.push(t); jets.push({ t, d: GEL, s: 'pause', c: 'long fige' });
      coup(t, () => { X.gel = 1; X.mouv = 'statue'; $('#consigne').textContent = 'Statue !'; parle('Statue !'); });
      for (let r = 0; r < GEL; r++) coup(t + r, () => ecrit(GEL - r));
      coup(t + GEL, () => { X.gel = 0; ecrit(''); X.mouv = calme ? 'repos' : hasard(['danse', 'tourne', 'saut', 'vague']); $('#consigne').textContent = hasard(['Danse !', 'Comme un robot !', 'Comme un spaghetti !', 'Au ralenti !', 'Comme une star !', 'Avec les bras !']); parle($('#consigne').textContent); });
    }
  } else if (doux) for (let i = 0; i < 4; i++) {
    const mot = i % 2 ? 'Souffle' : 'Inspire';
    jets.push({ t: 3 * i, d: 3, s: i % 2 ? 'bas' : 'haut', c: 'long' + (i % 2 ? ' expire' : '') });
    coup(3 * i, () => { ecrit(mot + '…'); parle(mot); }); bruit(3 * i, w => joue(i % 2 ? 294 : 392, w, 2.6, .08, 'sine', 0, 1.2));
  } else jets.push({ t: 0, d: total, c: 'long' });
  jets.push({ t: total, s: 'fin', c: (pied ? 'pied' : cad && cad[0] < 1 ? 'moyen' : '') + ' fini' });
  if (fin && !doux) for (let r = n; r > 0; r--) {
    coup(n - r, () => seconde(r)); bruit(n - r, w => { joue(110, w, .3, .2, 'sine', 45); joue(r > 3 ? 659 : 988, w, .14, .1); });
    if (r < 6) coup(n - r + .15, () => parle(String(r)));
  }
  // Un geste en secondes garde le temps en petit : ce n'est pas lui qui donne le rythme
  if (k === 'd') for (let r = n; r > 0; r--) coup(Math.max(0, n - r), () => ecrit(Math.ceil(r) + ' s', 0));
  // 3, 2, 1, à la vitesse du geste
  const but = k === 'v' ? T0 : 0, Q = Math.min(cad ? P < .7 ? 2 * P : P > 1 ? P / 2 : P : P, (lire + but - .1) / 3);
  for (const r of [3, 2, 1]) { coup(but - r * Q, () => ecrit(r)); bruit(but - r * Q, w => joue(440, w, .13, .13)); }
  // Au premier tour, la voix dit aussi comment faire : avant le 3, 2, 1 si elle a le temps, sinon une fois partie
  const premier = !tourFait() && !fin, court = premier && BREF[g], enLisant = court && dureeVoix(`${e[1]} ${court}`) <= lire + but - 3 * Q;
  if (court && !enLisant) {
    const un = coups.find(c => c.t === .15), f = () => parle(court);
    if (un) un.f = f; else coup(fois ? .15 : .5, f);
  }
  if (k === 's') coup(0, () => { ecrit(''); X.mouv = calme ? 'repos' : 'danse'; });
  if (!fois && !cad) bruit(0, w => joue(784, w, .5, .1));
  // L'air de l'île, calé sur la pulsation
  const pas = fois && vif || cad ? P / Math.round(P * v / .25) : AIRS[typeDefi()][0] * 1.3, m0 = Math.ceil(-lire / pas), a0 = X.air || 0;
  for (let i = m0; i * pas < total - .05; i++) bruit(i * pas, w => air(a0 + i - m0, w, pas, vif ? .06 : .04));
  X.air = a0 + Math.ceil(total / pas) - m0;
  for (const l of [coups, sons]) l.sort((a, b) => a.t - b.t);
  const dit = but - 3 * Q - .15;
  return Object.assign(q, { bref: enLisant && court, P, T0, per: fois ? per : cad ? P : 0, vit, cad, pied, vif, lit: premier ? 4.5 : dit + lire > .9 ? dit : -99, demo: fois && k !== 'o' && !fin ? but - 4 * Q : 0, saut: k === 's' ? .5 : P });
}

/* ---------- Les sons : préparés un quart de seconde d'avance, à l'heure de la carte son ---------- */
let ENVOL = [], bois;
function joue(f, w, d, vol, onde, vers, att, vs) { const o = ton(f, w, d, vol, onde, vers, vs, att); ENVOL.push({ o, z: w + d }); }
function claque(w, vol, f) {
  if (!bois) { bois = son.createBuffer(1, son.sampleRate * .05, son.sampleRate); const d = bois.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-7 * i / d.length); }
  const o = son.createBufferSource(), b = son.createBiquadFilter(), g = son.createGain();
  o.buffer = bois; b.type = 'bandpass'; b.frequency.value = f; g.gain.value = vol; o.connect(b).connect(g).connect(sortie); o.start(w); ENVOL.push({ o, z: w + .05 });
}
function poum(w, v = 1) { joue(170, w, .2, .34 * v, 'sine', 62); joue(340, w, .06, .08 * v, 'triangle', 170); }
// Une attaque claque, se baisser descend, sauter monte
function tac(w, g, der, vif) {
  if (!vif) return joue(der ? 784 : 587, w, .5, .12, 'sine');
  const [f, vers] = der ? [1047] : G[g].f === 'saut' ? [440, 880] : G[g].f === 'esq' ? [784, 392] : [784];
  joue(f, w, .2, .24, 'triangle', vers); claque(w, .9, 2300);
  if (X.boss && G[g].f === 'att') joue(180, w, .16, .14, 'sine', 90);
}
function cadence(w, b) { joue(b ? 294 : 196, w, .1, .22, 'triangle', b ? 230 : 150); claque(w, .4, b ? 1700 : 900); }
const air = (i, w, pas, vol) => amb && noteAir(typeDefi(), i, w, pas, .45, vol, (f, w, d, vol, onde) => joue(f, w, d, vol, onde, 0, .012, amb.g));
function planifie() {
  const q = X.q, ok = son?.state === 'running' && !S.muet, m = ok && son.currentTime - (son.outputLatency || 0);
  for (let s; (s = q.sons[q.s]) && s.t < X.t + AVANCE_SON; q.s++) if (ok && s.t > X.t - .03) s.f(Math.max(son.currentTime, m + s.t - X.t));
  if (ok) ENVOL = ENVOL.filter(x => x.z > son.currentTime);
}
// Pause, arrêt, arrière-plan : rien ne sonne en retard, et la suite repart au bon endroit
function coupe() {
  for (const { o } of ENVOL) { try { o.stop(); o.disconnect(); } catch {} }
  ENVOL = [];
  if (X?.q) X.q.s = X.q.sons.filter(s => s.t <= X.t).length;
}

/* ---------- L'image ---------- */
function ecrit(v, pop = 1) {
  const c = $('#chiffre');
  if (c.textContent === String(v)) return;
  c.textContent = v; c.classList.toggle('petit', !pop);
  if (!calme && pop) c.animate([{ transform: 'scale(1.35)' }, { transform: 'none' }], 220);
  return 1;
}
function poudre() {
  if (calme) return;
  const x = X.boss ? 96 : 950;
  for (let i = 0; i < 3; i++) seme('rond', x + (Math.random() - .5) * 80, TAPIS, { vx: (Math.random() - .5) * 160, vy: -20 - Math.random() * 40, f: 2, d: .5, s: 6, gros: 1, c: '#F3E0B8' });
}
function seconde(r) {
  ecrit(r);
  if (calme) return;
  const [forme, coul] = AIR_ILE[typeDefi()];
  secoue(r > 3 ? 4 : 8); gerbe(forme, cibleX(), TAPIS, 12, 520, { g: 200, f: 1.2, d: 1.1, s: 7 }, coul);
}
// Le geste et la pose à cet instant : [geste, numéro de pose, décalage]
function pose() {
  const [k, , n, per, , g] = X.et[X.e], q = X.q, t = X.t;
  if (k === 's') return ['danse', (t - q.gels.reduce((s, x) => s + borne(t - x, 0, GEL), 0)) / .5 + 40, 0];
  if (!q.per) return [g, g === 'respire' ? Math.max(0, t) / 1.5 : t / G[g].t + 99 * G[g].p.length, 0];
  const nb = q.cad ? 1e9 : n, de = i => { const h = q.ordres[i]?.o[2] || g, [f, m, f2 = f] = CALE[h] || [0, 1], v = Math.max(vitesse(X.et[X.e]), m * G[h].t / q.per); return { h, m, f: i % 2 && k !== 'o' ? f2 : f, v }; };
  const i0 = Math.floor((t - q.T0) / q.per), a = de(0);
  // Un geste calme ou une course coule d'un temps à l'autre ; les autres partent, frappent et reviennent
  if (!q.vif || q.per < 1 && q.cad) return [g, a.f + (t - q.T0) * a.m / q.per + 100 * G[g].p.length, 0];
  let i = q.cad ? i0 : Math.max(0, i0), s = t - q.T0 - i * q.per;
  if (i + 1 < nb) { const b = de(i + 1), s1 = s - q.per; if (s1 > -b.f * G[b.h].t / b.v) { i++; s = s1; } }
  if (q.demo && i === 0 && s < -a.f * G[g].t / a.v) s = t - q.demo;
  i = Math.min(i, nb - 1);
  const { h, m, f, v } = de(i), l = G[h].p.length, { debut = i * m, dx = 0 } = q.ordres[i] || {}, x = h === 'garde' ? Math.max(0, s) / G[h].t : borne(f + s * v / G[h].t, 0, m - .001);
  return [h, ((debut + x) % l + l) % l, dx];
}
function montrePose() {
  const e = $('#modele canvas'), m = performance.now();
  if (m - X.vu < (calme ? 90 : T.pas)) return;
  X.vu = m;
  const [g, u, dx] = pose();
  if (e.dataset.g !== g) { e.dataset.g = g; $('#modele').style.left = cibleX() - (G[g].e && G[g].v !== 'f' ? 176 : 236) + 'px'; }
  e.style.transform = dx ? `translateX(${dx * 2.03}px)` : '';
  const dessin = dessinGeste(X.et[X.e][5] === 'fente' && tourFait() % 2 ? 'fente2' : g, (calme ? Math.round(u) + .001 : u) * G[g].t, X.t + 20);
  if (e.dessin === dessin) return;
  const c = e.getContext('2d'), k = e.width / 590;
  e.dessin = dessin; T.occupe = 1;
  c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, 590, 482);
  c.transform(65 / 32, 0, 0, 65 / 32, 37.375, 75.5625);
  peintGeste(c, dessin);
}
function montreJets() {
  const { jets, vit, saut, T0, large, boites, visees } = X.q, x0 = cibleX(), t = calme ? T0 + Math.floor((X.t - T0) / saut + .02) * saut : X.t, coup = [9, 9];
  jets.forEach((j, i) => {
    const a = t - j.t, x = x0 + Math.max(0, -a) * vit, vu = a < (j.d || .4) && x < large, e = boites[i % NB_JETS];
    if (a >= 0 && !j.d) coup[j.y || 0] = Math.min(coup[j.y || 0], X.t - j.t);
    if (!vu) { if (e.i === i) { e.i = -1; e.style.visibility = 'hidden'; } return; }
    if (e.i !== i) { e.i = i; e.className = 'jet ' + j.c + (j.s ? '' : ' nu'); e.innerHTML = (j.P ? `<i style="left:${46 - j.P * vit}px"></i>` : '') + (j.n ? `<b>${j.n}</b>` : '') + signe(j.s); e.style.cssText = 'visibility:visible' + (j.d ? `;width:${j.d * vit}px` : ''); }
    if (j.P) e.firstChild.style.opacity = a > -j.P ? 0 : 1;
    if (j.d) e.classList.toggle('mange', a > 0);
    const u = j.d ? 0 : borne(a / .4, 0, 1);
    e.style.opacity = 1 - u * u;
    e.style.transform = j.d && a > 0 ? `translateX(${x0}px) scaleX(${(1 - a / j.d).toFixed(4)})` : `translateX(${x.toFixed(1)}px) scale(${calme ? 1 : (1 + .4 * u).toFixed(3)})`;
  });
  visees.forEach((e, i) => { const u = borne(1 - coup[i] / .35, 0, 1); e.firstChild.style.opacity = u.toFixed(2); if (!calme) e.style.transform = `scale(${(1 + .1 * u).toFixed(3)})`; });
}
// Une vague par jeton : elle arrive avec lui
function vague(g, a) {
  const y = TAPIS + 6, h = 78, x = cibleX() - a * X.q.vit * 1.2;
  g.globalAlpha = a > 0 ? 1 - a * 2 : Math.min(1, (a + 3) * 2);
  const eau = g.createLinearGradient(0, y - h - 10, 0, y); eau.addColorStop(0, '#8FE3E4'); eau.addColorStop(.6, '#2F9FB5'); eau.addColorStop(1, '#2F9FB500'); g.fillStyle = eau;
  g.beginPath(); g.moveTo(x + 130, y); g.quadraticCurveTo(x + 60, y - 8, x + 34, y - h); g.quadraticCurveTo(x - 40, y - h - 14, x - 46, y - 26); g.quadraticCurveTo(x - 20, y - 48, x - 6, y - 30); g.quadraticCurveTo(x - 24, y, x - 60, y); g.closePath(); g.fill();
  g.strokeStyle = '#F4FBEF'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 26, y - h + 8); g.quadraticCurveTo(x - 34, y - h - 8, x - 42, y - 30); g.stroke();
}
// Le compagnon bouge sur le même temps
function calePerso() {
  const p = X.p, [k, , n, per, mouv] = X.et[X.e], q = X.q;
  if (!p || calme || k === 's' && X.t > 0) return;
  let m = mouv, ph = X.t + 20, i = 0; // sans temps à suivre, il vit sa vie
  if (q.ordres.length) { i = borne(Math.floor(X.t / per), 0, n - 1); m = q.ordres[i].o[1]; }
  if (per) {
    const h = m === 'penche' ? per / 2 : m === 'bond' ? tempsBond(per) / 2 : m === 'marche' ? .6 : tempsCloche(per) / 2;
    ph = X.t - q.T0 - (k === 'o' ? i * per : 0) + h;
    if (ph < 0 || k === 'o' && ph > 2 * h) m = m === 'statue' ? m : 'repos';
  } else if (X.t < 0) m = 'repos';
  else if (FREQ[m] && q.per) ph = X.t / Math.min(q.per, 1.5 * q.P) * (Math.PI / FREQ[m]);
  Object.assign(p, { per, ph: m === 'repos' ? X.t + 20 : ph, amp: k === 'f' && !finDouce() ? 1.5 : 1 }); X.mouv = m;
}
function installe(e) {
  coupe();
  const q = X.q = partition(e), p = $('#piste');
  Object.assign(q, { large: (app.offsetWidth + 1180) / 2 + 70, boites: $('#jets').children, visees: p.querySelectorAll('.visee') });
  p.className = (X.boss ? 'duel ' : '') + (q.pied ? 'deux' : '') + (vitesse(e) > 1 ? ' vite' : '');
  $('#aide').textContent = X.aide = nomme(explique(e[5], tourFait())); X.vu = 0;
  for (const j of q.boites) { j.i = -1; j.style.visibility = 'hidden'; }
  montrePose();
}
function piste() {
  const e = X.et[X.e], q = X.q;
  if (X.t >= dure(e)) return etape();
  $('#piste').classList.toggle('lis', X.t < q.lit);
  if (X.t > 0 && e[0] !== 'f' && $('#haut').classList.contains('cri')) { $('#tour').textContent = X.tour; $('#haut').classList.remove('cri'); }
  for (let c; (c = q.coups[q.c]) && c.t <= X.t; q.c++) c.f();
  planifie(); calePerso(); montrePose(); montreJets();
}
// Les vagues et les projectiles arrivent avec leur jeton
function surPiste(g, ox, oy) {
  g.save(); g.setTransform(1, 0, 0, 1, ox, oy);
  for (const j of X.q.jets) {
    const a = X.t - j.t;
    if (j.vague && a >= -3 && a <= .5) vague(g, a);
    else if (j.tir && !calme && a > -VOL && a < .5) projectile(g, j.tir, a);
    else continue;
    T.sale = 1;
  }
  g.restore();
}
