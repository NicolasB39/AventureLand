/* ---------- Sons ---------- */
let sortie, amb = null, ambVoulue = null;
function audio() {
  if (!son) {
    son = new AudioContext();
    sortie = son.createGain(); sortie.connect(son.destination);
  }
  if (S.muet) { coupe(); son.suspend(); } else if (!document.hidden) son.resume();
}
// Une note : hauteur, début, durée, volume, puis forme, glissade, sortie et attaque
function ton(f, t, dur, vol, onde = 'triangle', vers = 0, vs = sortie, att = 0) {
  const o = son.createOscillator(), g = son.createGain();
  o.type = onde; o.frequency.setValueAtTime(f, t);
  if (vers) o.frequency.exponentialRampToValueAtTime(vers, t + dur);
  g.gain.setValueAtTime(att ? .0001 : vol, t);
  if (att) g.gain.exponentialRampToValueAtTime(vol, t + att);
  g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(vs); o.start(t); o.stop(t + dur + .02);
  return o;
}
const midi = n => 440 * 2 ** ((n - 69) / 12);
// Un air par île : tempo, forme du son, pas par mesure, mélodie, basse
const AIRS = {
  acier: [.23, 'triangle', 4, [62, 0, 66, 69, 74, 0, 69, 0, 71, 0, 67, 71, 69, 0, 0, 0, 62, 0, 66, 69, 74, 0, 76, 74, 73, 0, 69, 73, 74, 0, 0, 0], [50, 50, 55, 50, 50, 50, 57, 50]],
  air: [.2, 'sine', 6, [79, 0, 76, 0, 72, 0, 74, 0, 0, 76, 0, 0, 77, 0, 74, 0, 71, 0, 72, 0, 0, 0, 0, 0, 76, 0, 79, 0, 84, 0, 83, 0, 0, 79, 0, 0, 81, 0, 77, 0, 74, 0, 72, 0, 0, 0, 0, 0], [48, 55, 55, 48, 48, 55, 53, 48]],
  eau: [.2, 'triangle', 8, [65, 0, 0, 69, 0, 0, 72, 0, 70, 0, 69, 0, 67, 0, 0, 0, 67, 0, 0, 70, 0, 0, 74, 0, 72, 0, 70, 0, 69, 0, 0, 0], [53, 48, 55, 53]],
  plante: [.26, 'sine', 8, [67, 0, 71, 0, 74, 0, 0, 71, 69, 0, 0, 0, 67, 0, 0, 0, 64, 0, 67, 0, 71, 0, 0, 69, 67, 0, 0, 0, 0, 0, 0, 0], [43, 50, 52, 43]],
  foudre: [.17, 'triangle', 8, [60, 67, 0, 67, 64, 67, 0, 0, 62, 69, 0, 69, 65, 69, 0, 0, 64, 71, 0, 71, 67, 72, 0, 71, 67, 0, 60, 0, 0, 0, 0, 0], [48, 50, 52, 48]],
  roche: [.19, 'triangle', 8, [57, 0, 60, 62, 0, 64, 0, 0, 62, 0, 60, 0, 57, 0, 0, 0, 57, 0, 60, 62, 0, 64, 67, 0, 64, 0, 62, 0, 64, 0, 0, 0], [45, 50, 45, 52]],
  feu: [.2, 'triangle', 8, [64, 65, 68, 0, 69, 0, 68, 65, 64, 0, 0, 0, 62, 0, 64, 0, 64, 65, 68, 0, 71, 0, 69, 68, 65, 0, 68, 0, 64, 0, 0, 0], [40, 40, 40, 41]],
  lune: [.27, 'sine', 6, [76, 0, 0, 79, 0, 0, 74, 0, 0, 0, 0, 0, 72, 0, 0, 76, 0, 0, 71, 0, 0, 0, 0, 0, 69, 0, 0, 72, 0, 0, 67, 0, 0, 76, 0, 0, 74, 0, 0, 71, 0, 0, 72, 0, 0, 0, 0, 0], [48, 43, 45, 52, 41, 48, 43, 48]]
};
// type = air à jouer ; fort = musique de défi, sans pause et avec un tambour ; '' = silence
function ambiance(type, fort = 0) {
  ambVoulue = type && [type, fort];
  if (son) lanceAmb();
}
// La note i d'un air et sa basse, chacune à sa place
function noteAir(type, i, t, pas, d, vol, joue) {
  const [, onde, mesure, mel, basse] = AIRS[type], k = i % mel.length;
  if (mel[k]) joue(midi(mel[k]), t, d, vol, onde);
  if (k % mesure === 0) joue(midi(basse[k / mesure]), t, pas * mesure * .9, vol * 1.1, 'triangle');
}
function lanceAmb() {
  const cle = ambVoulue ? ambVoulue.join() : '';
  if (cle === (amb?.cle || '')) return;
  if (amb) {
    const a = amb, t = son.currentTime;
    clearInterval(a.timer);
    a.g.gain.setTargetAtTime(0, t, .25);
    setTimeout(() => { a.bruit?.stop(); a.g.disconnect(); }, 1500);
    amb = null;
  }
  if (!cle) return;
  const [type, fort] = ambVoulue, [tempo, , , mel] = AIRS[type], g = son.createGain();
  g.gain.value = 0; g.gain.setTargetAtTime(1, son.currentTime, fort ? .05 : .8); g.connect(sortie);
  amb = { cle, g };
  if (fort === 2) return; // pendant un défi, la piste joue l'air elle-même
  if (!fort) amb.bruit = vagues(g, type);
  const joue = (f, t, d, v, o, vers = 0) => ton(f, t, d, v, o, vers, g, .012);
  const vol = fort ? .11 : .04, pas = fort ? Math.min(tempo, .19) : tempo;
  let i = 0, t = son.currentTime + (fort ? .1 : 1.5);
  amb.timer = setInterval(() => {
    if (son.state !== 'running' || amb.pause) return;
    t = Math.max(t, son.currentTime + .1);
    while (t < son.currentTime + .5) {
      const k = i % mel.length;
      noteAir(type, i, t, pas, .55, vol, joue);
      if (mel[k]) joue(midi(mel[k] + 12), t, .3, vol * .25, 'sine');
      if (fort && k % 4 === 0) joue(120, t, .16, .22, 'sine', 45);
      if (fort && k % 4 === 2) joue(2600, t, .04, .02, 'square');
      t += pas; i++;
      if (!fort && i % (mel.length * 2) === 0) t += 12 + Math.random() * 10;
    }
  }, 120);
}
const sourdine = p => { if (amb && !!amb.pause !== p) { amb.pause = p; amb.g.gain.setTargetAtTime(p ? 0 : 1, son.currentTime, .02); } };
// Le bruit de la mer, ou du vent sur l'Île Tourbillon
let bruitBlanc;
function vagues(g, type) {
  if (!bruitBlanc) {
    bruitBlanc = son.createBuffer(1, son.sampleRate * 4, son.sampleRate);
    const d = bruitBlanc.getChannelData(0);
    for (let i = 0, b = 0; i < d.length; i++) { b = .97 * b + .03 * (Math.random() * 2 - 1); d[i] = b * 4 * Math.min(1, i / 4000, (d.length - i) / 4000); }
  }
  const s = son.createBufferSource(), f = son.createBiquadFilter(), v = son.createGain(), lfo = son.createOscillator(), p = son.createGain();
  s.buffer = bruitBlanc; s.loop = true;
  f.type = type === 'air' ? 'bandpass' : 'lowpass'; f.frequency.value = type === 'air' ? 700 : 900;
  v.gain.value = .07; lfo.frequency.value = .11; p.gain.value = .045;
  lfo.connect(p).connect(v.gain); s.connect(f).connect(v).connect(g);
  s.start(); lfo.start(); s.onended = () => lfo.stop();
  return s;
}
// Chaque créature a son cri, plus grave quand elle évolue
const CRIS = { acier: [900, 'square', .04], air: [1250, 'sine', .14], eau: [480, 'sine', .18], plante: [300, 'triangle', .18], feu: [620, 'sawtooth', .05], foudre: [980, 'square', .04], roche: [180, 'triangle', .26], lune: [420, 'sine', .18] };
function cri(id, st = 1) {
  const c = creature(id);
  if (!c) return;
  const [f, o, v] = CRIS[c.type], h = [...id].reduce((s, x) => s * 7 + x.charCodeAt(0) & 1023, 5), n = 2 + h % 3;
  for (let k = 0; k < n; k++) {
    const a = f / (1 + .25 * (st - 1)) * (.85 + (h >> k & 3) * .12);
    note(a, k * .12, .13, v, a * (h >> k + 2 & 1 ? 1.5 : .68), o);
  }
}
function parle(t, ton_ = 1.3) {
  try {
    if (!t || speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
    if (S.muet || !t) return;
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'fr-FR'; u.pitch = ton_; u.rate = 1.05;
    speechSynthesis.speak(u);
  } catch {}
}
// Lire la page à voix haute, bulle après bulle, avec une voix par personnage
let LIT = 0;
const HP = '<svg width="24" height="22" viewBox="0 0 24 22" fill="none" stroke="#3B2436" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h4l6-5v16l-6-5H2Z" fill="#3B2436"/><path d="M16 7q3 4 0 8M19 4q5.500 7 0 14"/></svg>';
const voix = v => ({ moi: 1.25, pincette: .7, pincettedort: .7 })[v] || (ILES.some(o => o.img === v) ? .4 : v ? 1.7 : 1);
function tais() {
  if (!LIT) return;
  LIT = 0; parle('');
  $('.dite')?.classList.remove('dite'); $('#lire')?.setAttribute('aria-pressed', false);
}
function lire() {
  const moi = LIT = { l: [...document.querySelectorAll('.case')].flatMap(c => [...c.querySelectorAll('.cap'), ...c.querySelectorAll('.lettre'), ...c.querySelectorAll('.bulle')]).concat(...document.querySelectorAll('#dessous h2, #dessous .sec')) };
  $('#lire').setAttribute('aria-pressed', true);
  const suite = () => {
    if (LIT !== moi) return;
    $('.dite')?.classList.remove('dite');
    const b = moi.l.shift();
    if (!b) { moi.fini = 1; return $('#lire')?.setAttribute('aria-pressed', false); }
    b.classList.add('dite');
    const u = moi.u = new SpeechSynthesisUtterance(b.textContent);
    u.lang = 'fr-FR'; u.rate = .95; u.pitch = voix(b.dataset.v); u.onend = u.onerror = suite;
    speechSynthesis.speak(u);
  };
  parle(''); suite();
}
addEventListener('click', () => { try { audio(); lanceAmb(); } catch {} }, true);
document.addEventListener('visibilitychange', () => { if (document.hidden) { if ($('#piste') && (!X.pause || X.rep)) fige(3); coupe(); son?.suspend(); tais(); parle(''); if (X?.test >= 0 && $('#haut')) test(X.test); } else if (son) audio(); });
const boutonSon = (cl = 'ligne') => `<button class="${cl}" id="son" onclick="S.muet=!S.muet;sauver();audio();parle('');this.outerHTML=boutonSon('${cl}')" aria-label="${S.muet ? 'Remettre le son' : 'Couper le son'}"><svg width="24" height="22" viewBox="0 0 24 22" fill="none" stroke="#3B2436" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h4l6-5v16l-6-5H2Z" fill="#3B2436"/>${S.muet ? '<path d="M16 8l6 6M22 8l-6 6"/>' : '<path d="M16 7q3 4 0 8M19 4q5.500 7 0 14"/>'}</svg>${cl === 'ligne' ? S.muet ? 'Son coupé' : 'Son' : ''}</button>`;

/* ---------- L'heure qu'il est ---------- */
// Lever et coucher du soleil en France, selon la saison
function moment(d = new Date()) {
  const n = (d - new Date(d.getFullYear(), 0, 1)) / 864e5, midi = 11.85 - d.getTimezoneOffset() / 60, demi = 6.1 + 2 * Math.sin(2 * Math.PI * (n - 80) / 365);
  const h = d.getHours() + d.getMinutes() / 60, lever = midi - demi, coucher = midi + demi;
  return h < lever - .5 || h > coucher + 1 ? 'nuit' : h < lever + 1.5 ? 'matin' : h > coucher - 1.2 ? 'soir' : 'jour';
}
const CIEL = { matin: 'carte', jour: 'carte-jour', soir: 'carte', nuit: 'carte-nuit' };
const auLit = (h = new Date().getHours()) => h >= 21 || h < 7;
// Un masque de nuit, posé là où vont les lunettes
function masque(id, st) {
  const p = POSE[id][st - 1], w = 150 * p[5];
  return `<svg class="masque" viewBox="0 0 150 80" style="position:absolute;left:${(p[3] - w / 2) / 2.4}%;top:${(p[4] - w * .27) / 2.4}%;width:${w / 2.4}%"><path d="M8 30Q75-8 142 30Q148 72 108 70Q86 68 75 52Q64 68 42 70Q2 72 8 30Z" fill="#5B4A9A" stroke="#3B2436" stroke-width="6" stroke-linejoin="round"/><path d="M26 42q16 16 32 0M92 42q16 16 32 0" fill="none" stroke="#FFDE8E" stroke-width="6" stroke-linecap="round"/></svg>`;
}
const ZZZ = '<span class="zzz" aria-hidden="true"><i>z</i><i>z</i><i>Z</i></span>';

/* ---------- La carte vivante ---------- */
const ileDe = t => ILES.find(o => o.type === t);
function habitants(xp) {
  const dodo = auLit(), r = rendezVous(xp), pluie = meteo() === 'pluie' && !dodo;
  return Object.keys(xp).filter(id => id !== S.ami && id !== r?.a && id !== r?.b).map(id => {
    const c = creature(id), [x, y, d] = ileDe(c.type).sol, k = CREATURES.filter(o => o.type === c.type).indexOf(c), st = stade(xp[id]), w = 54 + 6 * st;
    const px = x + (k ? 1 : -1) * d * (dodo || c.type === 'foudre' ? 1 : .35);
    return `<button class="abs hab ${dodo ? 'dodo' : c.type === 'foudre' ? 'ressort' : 'marche'}" style="left:${px - w / 2}px;top:${y - w - k * 7}px;width:${w}px;height:${w}px;--d:${d * .65}px;animation-delay:-${k * 4 + x % 5}s" onclick="salue(this,'${id}',${st})" aria-label="${c.noms[st - 1]}">${perso(id, st, w, {}, dodo)}${pluie && c.type !== 'eau' ? PARAPLUIE : ''}</button>`;
  }).join('');
}
function salue(el, id, st) {
  const c = creature(id), r = el.getBoundingClientRect(), a = app.getBoundingClientRect(), z = a.width / app.offsetWidth;
  cri(id, st);
  if (!calme) el.firstChild.animate([{ transform: 'none' }, { transform: 'translateY(-26px) scale(.95,1.08)' }, { transform: 'scale(1.1,.88)' }, { transform: 'none' }], 480);
  lance((r.left + r.width / 2 - a.left) / z - (app.offsetWidth - 1180) / 2, (r.top - a.top) / z - (app.offsetHeight - 820) / 2, 3, 'coeur');
  murmure(el.matches('.dodo') ? `Chut ! ${c.noms[st - 1]} dort.` : METEO_ILES[meteo()] && Math.random() < .6 ? `${c.noms[st - 1]} : ${METEO_ILES[meteo()][c.type]}` : `${c.noms[st - 1]} ! ${c.txt}`);
}
// Hasard toujours pareil pour un même nombre
const al = n => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); };
// Dessine environ 30 fois par seconde, tant que l'élément est à l'écran
function boucle(e, peint) {
  let vu = 0;
  requestAnimationFrame(function f(t) {
    if (!e.isConnected) return;
    if (t - vu > 30) { vu = t; peint(t / 1000); }
    requestAnimationFrame(f);
  });
}
const MER = [[60, 360], [310, 330], [300, 400], [560, 330], [650, 262], [705, 372], [900, 440], [860, 520], [40, 640], [235, 600], [530, 560], [590, 700], [860, 690], [930, 720], [1130, 470], [1150, 690], [330, 730], [640, 215], [250, 250], [80, 250]];
function vieCarte() {
  const c = $('#vie'), g = c.getContext('2d'), nuit = moment() === 'nuit', ciel = meteo(), tailles = Object.fromEntries(ILES.map(o => [o.type, taille_(o.type)]));
  // Mêmes dimensions que l'image de la carte, dessiné aux trois quarts pour rester fluide
  const W = 1713, H = 949, ox = 267, oy = 64, q = .75;
  c.width = W * q; c.height = H * q;
  const halo = (x, y, r, coul, a) => { const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, coul); d.addColorStop(1, coul + '00'); g.globalAlpha = a; g.fillStyle = d; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const rond = (x, y, r, coul, a) => { g.globalAlpha = a; g.fillStyle = coul; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const peint = t => {
    g.setTransform(q, 0, 0, q, ox * q, oy * q); g.clearRect(-ox, -oy, W, H);
    // Volcan
    for (let k = 0; k < 7; k++) { const u = (t * .07 + k / 7) % 1; rond(822 + 26 * u + 9 * Math.sin(t * .6 + k * 2), 150 - 105 * u, 13 + 26 * u, nuit ? '#4B4468' : '#7E6C7C', .42 * Math.sin(Math.PI * u)); }
    g.globalCompositeOperation = 'lighter';
    halo(818, 212, 58, '#FF8A2B', .3 + .14 * Math.sin(t * 2.3) + .06 * Math.sin(t * 7.1));
    for (let k = 0; k < 5; k++) { const u = (t * .55 + al(k)) % 1, n = Math.floor(t * .55 + al(k)), a = (al(n + k * 9) - .5) * 70; rond(818 + a * u, 208 - 75 * u + 95 * u * u, 2.4 * (1 - u) + .8, '#FFC04A', 1 - u); }
    // Orage
    const o = t % 4.7, on = Math.floor(t / 4.7);
    if (o < .32) halo(al(on) < .5 ? 690 : 754, 585, 120, '#FFF3A8', .75 * Math.abs(Math.cos(o * 22)) * (1 - o / .32));
    // Reflets
    MER.forEach(([x, y], k) => { const u = Math.max(0, Math.sin(t * .9 + k * 2.4)) ** 6; if (u > .02) { g.globalAlpha = u * .85; g.fillStyle = nuit ? '#BFD4FF' : '#FFF6D8'; g.fillRect(x - 9 * u, y - .8, 18 * u, 1.6); g.fillRect(x - .8, y - 5 * u, 1.6, 10 * u); } });
    // Cascade
    for (let k = 0; k < 9; k++) { const u = (t * .8 + k / 9) % 1; rond(470 + 9 * al(k) + (u > .5 ? 2 : 0), 546 + 88 * u, 1.7, '#F2FCFF', .75); }
    if (nuit) {
      for (let k = 0; k < 46; k++) { const y = -oy + al(k + 50) * (100 + oy); rond(-ox + al(k) * W, y, 1 + al(k + 9), '#FFF8DC', .35 + .6 * Math.abs(Math.sin(t * (.4 + al(k + 3)) + k))); }
      [[178, 420, 90, 40], [395, 590, 110, 45], [1062, 212, 75, 34]].forEach(([x, y, rx, ry], j) => { for (let k = 0; k < 7; k++) halo(x + rx * Math.sin(t * .23 + k * 1.9 + j), y + ry * Math.sin(t * .31 + k * 2.7), 7, '#E9FF8A', .5 + .5 * Math.sin(t * 1.7 + k * 3)); });
      const f = t % 9; if (f < .9) { const x = 380 + 330 * al(Math.floor(t / 9)) + 260 * f, y = 150 + 60 * f; g.globalAlpha = 1 - f / .9; g.strokeStyle = '#FFF8DC'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 60, y - 14); g.stroke(); }
    }
    fetesIles(g, t, rond, tailles);
    g.globalCompositeOperation = 'source-over';
    // Feuilles dans la tornade
    for (let k = 0; k < 11; k++) {
      const h = k / 11, a = t * (3.4 - h) + k * 2.1, x = 429 + Math.cos(a) * (12 + 62 * h), y = 238 - 104 * h + Math.sin(a) * (4 + 11 * h);
      if (Math.sin(a) > -.2) { g.save(); g.translate(x, y); g.rotate(a * 2); g.globalAlpha = .95; g.fillStyle = ['#F2A33A', '#E9D5FF', '#D9662E'][k % 3]; g.beginPath(); g.ellipse(0, 0, 4.6, 2.2, 0, 0, 7); g.fill(); g.restore(); }
    }
    // Un poisson saute
    const p = t % 6.5, pn = Math.floor(t / 6.5), [fx, fy] = [[330, 362], [700, 405], [905, 470], [560, 590], [250, 640]][Math.floor(al(pn) * 5)];
    if (p < 1.1) {
      const u = p / 1.1, x = fx - 34 + 68 * u, y = fy - 150 * u * (1 - u);
      g.save(); g.translate(x, y); g.rotate(Math.atan2(-150 * (1 - 2 * u), 68)); g.globalAlpha = 1; g.fillStyle = nuit ? '#7D90D8' : '#F08A4B'; g.strokeStyle = '#3B2436'; g.lineWidth = 1.5;
      g.beginPath(); g.ellipse(0, 0, 10, 5, 0, 0, 7); g.moveTo(-8, 0); g.lineTo(-16, -5); g.lineTo(-16, 5); g.closePath(); g.fill(); g.stroke(); g.restore();
    }
    [[0, fx - 34], [1.1, fx + 34]].forEach(([d, x]) => { const u = (p - d) / .8; if (u > 0 && u < 1) { g.globalAlpha = 1 - u; g.strokeStyle = '#F4FBEF'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, fy, 4 + 16 * u, 2 + 5 * u, 0, 0, 7); g.stroke(); } });
    // Mouettes et papillons
    if (!nuit && ciel !== 'pluie' && ciel !== 'neige') {
      for (let k = 0; k < 4; k++) {
        const v = 26 + 9 * k, x = (t * v + k * 420) % (W + 200) - ox - 100, y = [205, 385, 150, 545][k] + 16 * Math.sin(t * .5 + k * 2), e = 9 + k % 2 * 3, b = Math.sin(t * 5 + k * 2) * (Math.sin(t * .7 + k) > -.3 ? 1 : .15);
        for (const [l, s] of [[4.5, '#3B2436'], [2.6, '#FFFFFF']]) { g.globalAlpha = l > 4 ? .45 : 1; g.strokeStyle = s; g.lineWidth = l; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - e, y - e * .55 * b); g.quadraticCurveTo(x - e * .45, y - e * .5, x, y); g.quadraticCurveTo(x + e * .45, y - e * .5, x + e, y - e * .55 * b); g.stroke(); }
      }
      [[110, 440, '#FF9BC4'], [330, 600, '#FFE27A'], [470, 262, '#C9A8FF']].forEach(([x, y, coul], k) => { const px = x + 34 * Math.sin(t * .5 + k * 2), py = y + 13 * Math.sin(t * 1.1 + k), b = 1 + 3.6 * Math.abs(Math.sin(t * 9 + k)); g.globalAlpha = 1; g.fillStyle = coul; g.beginPath(); g.ellipse(px - b, py, b, 3.8, .3, 0, 7); g.ellipse(px + b, py, b, 3.8, -.3, 0, 7); g.fill(); });
    }
    if (ciel !== 'soleil') peintMeteo(g, t, nuit, ciel);
    g.globalAlpha = 1;
  };
  if (calme) peint(3); else boucle(c, peint);
}

/* ---------- Le compagnon vit sa vie ---------- */
const LONGS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const quand = j => j === jour() ? 'Aujourd’hui' : j === jour(-1) ? 'Hier' : LONGS[date(j).getDay()];
function souvenirs() {
  const C = calcul(), auj = jour(), debut = jour(-6), l = [], tot = S.log.reduce((s, e) => s + e.m, 0), eu = eues(C.xp), pref = prefLa().filter(k => eu.has(k.id));
  for (const e of faites().filter(e => e.j >= debut && e.j <= auj).slice(-4)) l.push(`${quand(e.j)}, ${e.ami === S.ami ? 'on a' : 'tu as'} fait ${ACTIVITES[e.a].de} pendant ${duree(e.m)}. ${VIE.apres[ACTIVITES[e.a].type]}`);
  if (tot >= 60) l.push(`Ça fait déjà ${duree(tot)} d’aventures. Je compte sur mes pattes, et sur celles de Pincette.`);
  if (eu.size > 5) l.push(`Il y a ${eu.size} cartes dans ton album. J’ai compté deux fois. J’avais perdu le fil.`);
  if (pref.length) l.push(`J’ai regardé ta carte « ${hasard(pref).nom} ». Elle est presque aussi belle que moi.`);
  if (S.defis.length) l.push(`On a déjà réussi ${S.defis.length} défi${s_(S.defis.length)}. On forme une sacrée équipe.`);
  if (suite(C) >= 0) l.push('Un nouveau chapitre nous attend. Je n’ai pas lu la fin. Juste la première page. Bon, trois.');
  return l;
}
function bonjour() {
  const s = souvenirs(), m = moment();
  return s.length && Math.random() < .55 ? hasard(s) : hasard(VIE[m === 'nuit' ? 'soir' : m] || AMI.salut);
}
// De temps en temps, il fait quelque chose tout seul
function vivre() {
  const moi = H, tour = H.tour;
  setTimeout(() => {
    if (H !== moi || !$('#corps')) return;
    if (H.tour === tour && !H.boude && !H.dort) auLit() ? couche() : oisif();
    vivre();
  }, 6500 + Math.random() * 3500);
}
const RONFLE = 'Zzz… crevette… zzz…';
const corps = () => { const h = hote(); return perso(h.id, h.st, 320, S.tenue, H.dort); };
function couche() {
  H.dort = true;
  $('#corps').className = 'dodo'; $('#corps').innerHTML = corps();
  dire(RONFLE);
}
function reveille() {
  H.dort = false; H.tour++;
  $('#corps').innerHTML = corps();
  dire(hasard(VIE.reveil)); bouge('etire', 1600); criAmi();
}
function oisif(quoi) {
  const h = new Date().getHours(), gouter = h >= 12 && h < 14 || h >= 16 && h < 18, s = souvenirs();
  quoi ||= hasard(['regarde', 'regarde', 'balle', 'mange', 'etire', ...(gouter ? ['mange', 'mange'] : []), ...(h < 11 ? ['etire', 'etire'] : []), ...(s.length ? ['parle', 'parle', 'parle'] : [])].filter(x => x !== H.fait));
  H.fait = quoi;
  dire(quoi === 'parle' ? hasard(s) : hasard(VIE[quoi]));
  if (quoi === 'etire') bouge('etire', 1600);
  if (quoi === 'regarde') bouge('regarde', 2400);
  if (quoi === 'parle') { bouge('saute', 700); criAmi(); }
  if (quoi === 'mange') gouter_();
  if (quoi === 'balle') balle();
}
const GOUTERS = [
  '<path d="M10 24q0-14 20-14t20 14l-3 24H13Z" fill="#E8B06A"/><path d="M14 24q0-10 16-10t16 10-6 8-8 6-10-4-8-10Z" fill="#C9503F" stroke-width="2"/>',
  '<path d="M30 18C14 8 6 22 10 36s14 20 20 15c6 5 16-1 20-15S46 8 30 18Z" fill="#E5574A"/><path d="M30 18q0-9 7-13" fill="none"/><path d="M33 10q8-6 13 0-7 6-13 0Z" fill="#9CC46A"/>',
  '<path d="M8 40Q12 12 44 10q10 6 4 14Q30 28 22 46 12 50 8 40Z" fill="#FFD95A"/><path d="M14 40Q20 22 44 17" fill="none" stroke-width="2"/>'
];
function gouter_() {
  const e = document.createElement('span');
  e.className = 'abs'; e.style.cssText = 'left:200px;top:150px;width:84px;height:84px;pointer-events:none';
  e.innerHTML = `<svg width="84" height="84" viewBox="0 0 60 60" stroke="#3B2436" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${hasard(GOUTERS)}</svg>`;
  $('#ami').append(e);
  bouge('croque', 2100);
  e.animate([{ transform: 'translate(70px,60px)', opacity: 0 }, { transform: 'none', opacity: 1, offset: .2 }, { transform: 'scale(.72)', offset: .45 }, { transform: 'scale(.45)', offset: .7 }, { transform: 'scale(0)' }], 2100).onfinish = () => e.remove();
  [420, 940, 1460].forEach(ms => setTimeout(() => e.isConnected && note(190, 0, .07, .12, 90), ms));
}
function balle() {
  const z = $('#ami').parentNode, w = z.offsetWidth, e = document.createElement('div');
  e.className = 'abs'; e.style.cssText = 'left:0;right:0;bottom:16.3%;height:0;pointer-events:none';
  e.innerHTML = `<span class="abs" style="right:6px;bottom:-14px">${img('pincette', 170)}</span><svg class="abs" style="left:0;bottom:0" width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="20" fill="#FFDE8E" stroke="#3B2436" stroke-width="3"/><path d="M5 16q18 12 36 0M5 32q18-12 36 0" fill="none" stroke="#C9503F" stroke-width="5"/></svg>`;
  z.append(e);
  const [p, b] = e.children, a = w / 2 + 90, d = w - 160;
  if (calme) return setTimeout(() => e.remove(), 3500);
  p.animate([{ transform: 'translateX(240px)' }, { transform: 'none', offset: .12 }, { transform: 'none', offset: .88 }, { transform: 'translateX(240px)' }], 5200).onfinish = () => e.remove();
  const k = [];
  for (let i = 0; i <= 4; i++) { k.push({ transform: `translate(${i % 2 ? a : d}px,-60px) rotate(${i * 400}deg)`, easing: 'ease-out' }); if (i < 4) k.push({ transform: `translate(${(a + d) / 2}px,-190px) rotate(${i * 400 + 200}deg)`, easing: 'ease-in' }); }
  b.animate(k, { duration: 3600, delay: 700, fill: 'both' });
  [1600, 3400].forEach(ms => setTimeout(() => { if (e.isConnected && !H.boude) { bouge('saute', 700); note(330, 0, .1, .12, 520); } }, ms));
  [2500, 4300].forEach(ms => setTimeout(() => e.isConnected && note(440, 0, .1, .1, 300), ms));
}

/* ---------- Le défi du compagnon ---------- */
// Ce que dure un aller-retour, et un bond, selon la période
const tempsCloche = per => Math.min(1.5, per * .7), tempsBond = per => Math.min(.9, per * .75);
const cloche = (p, d) => Math.sin(Math.PI * Math.min(1, p % (d.per || 2.4) / tempsCloche(d.per || 2.4)));
Object.assign(MOUVS, {
  fente: (p, d) => { const k = cloche(p, d); return { dx: .22 * k, a: .13 * k, ey: 1 - .1 * k }; },
  esquive: (p, d) => ({ ey: 1 - .3 * cloche(p, d) }),
  bond: (p, d) => { const q = p % (d.per || 2.4) / tempsBond(d.per || 2.4); return q > 1 ? { ey: 1 + .02 * Math.sin(p * 6) } : { saut: 1.3 * q * (1 - q), ey: 1 + .14 * Math.sin(q * 6.28 - .6) }; },
  penche: (p, d) => ({ a: .2 * Math.sin(Math.PI * p / (d.per || 2)) }),
  grandit: (p, d) => ({ ey: 1 + .17 * cloche(p, d) }),
  tangue: p => ({ a: .07 * Math.sin(p * 1.6) + .03 * Math.sin(p * 4.1), ey: 1.04 }),
  marche: p => ({ saut: Math.abs(Math.sin(p * FREQ.marche)) * .06, a: .07 * Math.sin(p * FREQ.marche), dx: .1 * Math.sin(p * .8) }),
  marche2: p => ({ saut: Math.abs(Math.sin(p * 1.4)) * .14, a: .08 * Math.sin(p * 1.4) }),
  respire: p => ({ ey: 1.05 - .05 * Math.cos(p * Math.PI / 3) }),
  nage: p => ({ a: .1 * Math.sin(p * FREQ.nage), saut: .05 + .03 * Math.sin(p * 2), b: .06 }),
  charge2: () => ({ dx: (Math.random() - .5) * .03, a: (Math.random() - .5) * .04 }),
  statue: () => ({})
});
let X;
const defisJour = () => S.defis.filter(d => d.j === jour() && !d.b).length;
const hote = (id = S.ami, xp = calcul().xp) => { const st = stade(xp[id]); return st ? { id, st, nom: creature(id).noms[st - 1] } : { nom: 'Pincette' }; };
const criAmi = (h = hote()) => h.id && cri(h.id, h.st);
const dessinHote = (h, w) => h.id ? perso(h.id, h.st, w) : img('pincette', w);
// Le tirage : un défi pas réussi parmi les 8 derniers et pas montré juste avant ; sinon, le plus ancien
let TRIO = [], MONTRES = [], BIS = []; // TRIO : reste le même jusqu'à un défi réussi, « D'autres défis » ou un nouveau compagnon ; BIS : réussis pour le plaisir, sans ligne dans la sauvegarde
function tireDefi(bon, sauf = [], mieux = () => 1) {
  const faits = [...S.defis.map(d => d.d), ...BIS].filter(Boolean).slice(-8);
  const age = d => (faits.lastIndexOf(d.nom) + 1) * 100 + (mieux(d) ? 0 : 50) + MONTRES.lastIndexOf(d.nom) + 1;
  let l = DEFIS.filter(d => bon(d) && !sauf.includes(d));
  if (!l.length) l = DEFIS.filter(bon);
  const min = Math.min(...l.map(age)), d = hasard(l.filter(d => age(d) === min));
  MONTRES = [...MONTRES, d.nom].slice(-9);
  return d;
}
const leDefiDe = h => `Le défi ${/^[AEIOUYÉ]/.test(h.nom) ? 'd’' : 'de '}${h.nom}`;
const dureeDefi = h => defisJour() < DEFIS_JOUR ? `${txtDuree()} pour bouger avec ${h.nom} : ${DEFI} points et un mini booster à gagner.` : 'Tes points du jour sont déjà gagnés. Celui-là, c’est pour le plaisir !';
const AVIS = ['Mon préféré est juste en dessous. Je dis ça, je ne dis rien.', 'Choisis. Moi, c’est fait. Regarde sous moi.', 'Trois défis. Un seul bon choix : le mien. Mais tu fais comme tu veux.'], SANS_AVIS = ['Trois défis. Aucun piège. Enfin, je crois.', 'Choisis. Moi, je tiens les serviettes.'];
function defi(autre, d) {
  const h = hote(), type = h.id && creature(h.id).type;
  X = { h };
  ambiance('');
  if (!autre) criAmi(h);
  if (autre || !TRIO.length || TRIO.de !== h.id || d && !TRIO.includes(d)) {
    const sauf = autre ? TRIO : [], a = d || tireDefi(x => !type || x.type === type, sauf), b = tireDefi(x => x.type !== a.type, sauf);
    TRIO = [a, b, tireDefi(x => x.type !== a.type && x.type !== b.type, sauf, x => a.elan !== b.elan || x.elan !== a.elan)];
    TRIO.de = h.id;
  }
  debute() ? seulDefi(d || TRIO[0]) : troisDefis();
}
// Le tout premier jour : un seul défi, rien à choisir
function seulDefi(d) {
  X.d = d;
  rayons('#2F6F84', '#3D8296', titre(leDefiDe(X.h), dureeDefi(X.h)),
    `<div class="row pop" style="gap:34px"><div>${dessinHote(X.h, 280)}</div><div class="carte col" style="width:470px;padding:26px 30px;gap:12px;text-align:left;color:var(--k)"><h2 class="row" style="gap:10px;font-size:29px">${img('t_' + d.type, 44)}${d.nom}</h2><p style="font-size:19px">${d.mot}</p><p style="font-size:17px"><b>Avant de commencer :</b> pose l’iPad bien en vue et fais de la place autour de toi.</p></div></div>`,
    `<button class="btn sec" onclick="chemin()">Pas maintenant</button><button class="btn sec" onclick="defi(1)">Un autre</button><button class="btn" onclick="gestes()">C’est parti !</button>`);
}
const elanDe = d => `<span class="elan e${d.elan}"><i></i><i></i><i></i>${ELANS[d.elan]}</span>`;
const vedette = d => d.montre || d.et.reduce((a, e) => dure(e) > dure(a) ? e : a)[5];
function troisDefis() {
  const h = X.h = hote(), prefere = h.id && TRIO[0].type === creature(h.id).type;
  montrer(`<div class="rayons" style="--a:#2F6F84;--b:#3D8296;--o:50% 30%;height:100%"></div><div class="scene" id="trio">
  <div class="abs col" id="quel"><h1>${leDefiDe(h)}</h1><p>${dureeDefi(h)}</p><div class="bulle" data-de="#hero img" role="status">${nomme(hasard(prefere ? AVIS : SANS_AVIS))}</div></div>
  ${TRIO.map((d, i) => `<button class="carte col pop defi3" style="left:${30 + i * 380}px;animation-delay:${i * .07}s" onclick="bip([523, 784]);X.d=TRIO[${i}];gestes()"><span class="row nomd">${img('t_' + d.type, 48)}<b class="f">${nomme(d.nom)}</b></span><span class="socle">${geste(vedette(d), 246)}</span><span class="motd">${nomme(d.mot)}</span><span class="row basd">${elanDe(d)}<i class="rang f la"><svg width="18" height="18" viewBox="0 0 18 18"><path d="M7 3l6 6-6 6" fill="none" stroke="#3B2436" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></i></span></button>`).join('')}
  ${prefere ? `<span class="abs fav f"><svg width="20" height="18" viewBox="0 0 20 18"><path d="M10 16Q1 10 2 5 4 0 10 5 16 0 18 5 19 10 10 16Z" fill="#C9503F" stroke="#3B2436" stroke-width="2.4" stroke-linejoin="round"/></svg>Son préféré</span>` : ''}
  <span id="hero" class="perso">${dessinHote(h, 204)}</span>
  <div class="abs row" id="autres"><button class="btn sec" onclick="carte()">Pas maintenant</button>${entreeExos()}<button class="btn sec" onclick="defi(1)">D’autres défis</button></div></div>`);
  mimer();
  const t = scene();
  // Le compagnon attend, et gigote de temps en temps
  let p, fin = 1.6;
  vivant($('#hero'), 'repos').then(v => { p = v; });
  t.boucle = dt => { if (p && !calme && (fin -= dt) < 0) { p.ph = 0; [p.mouv, fin] = p.mouv === 'repos' ? [hasard(['danse', 'saut', 'marche', 'tangue']), 1.36] : ['repos', 2 + Math.random() * 3]; } };
}
const dure = e => e[3] ? e[2] * e[3] + (e[0] === 'v' ? .8 : 0) : e[2];
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
// Une jauge qui se vide, avec le temps qu'il reste
const chrono = (id, nom, traits = '') => `<span class="tps"><b>${nom}</b><span class="jauge"><i id="${id}"></i>${traits}</span><b id="${id}t" class="f"></b></span>`;
function reste(id, s, total) {
  const e = $('#' + id + 't'), v = Math.min(total, Math.max(0, s)), t = mmss(Math.ceil(v));
  if (!e) return;
  $('#' + id).style.transform = `scaleX(${(v / total).toFixed(3)})`;
  if (e.textContent !== t) e.textContent = t;
}
// Une étape : type, texte, nombre ou secondes, période, mouvement, geste, puis secondes pour lire et vitesse du modèle (rien : 5 s, vitesse 1)
const LIRE = 5, LIRE_VITE = 4, PLUS_VITE = 1.25, FINAL = 10;
const lecture = e => e[6] ?? LIRE, prend = e => lecture(e) + dure(e), vitesse = e => e[7] || 1;
const nbTours = () => Math.round(S.duree / 75);
// Les 10 dernières secondes, à fond ; pour un défi tout doux, deux respirations au rythme habituel
const quelFinal = d => FINALS[X?.boss ? 'boss' : d.elan ? d.type : 'doux'], finDouce = () => quelFinal(X.d) === FINALS.doux;
const finalDe = d => { const [texte, , mouv, g, s = FINAL, per = 0, v = PLUS_VITE] = quelFinal(d); return ['f', texte, s, per, mouv, g, LIRE_VITE, v]; };
// L'île où se joue le défi : celle du boss pendant un combat
const lieuDefi = () => X.boss ? COMBAT.B.ile : ileDe(X.d.type), typeDefi = () => lieuDefi().type;
// La durée réglée donne le nombre de tours. Dès le deuxième, on lit moins longtemps et les gestes vifs s'enchaînent plus vite : le temps gagné va aux répétitions
function toursDefi(d) {
  const tours = nbTours(), n = d.et.length, fin = finalDe(d), base = d.et.reduce((s, e) => s + dure(e), 0), et = [];
  // Après un geste au sol, elle a le temps de se relever
  const releve = j => G[d.et[(j + n - 1) % n][5]].sol ? LIRE : LIRE_VITE, apres = d.et.reduce((s, _, j) => s + releve(j), 0);
  fin[6] = releve(0);
  const un = (S.duree - prend(fin)) / tours;
  let du = 0; // ce que l'arrondi laisse passe au geste suivant, et le dernier reste au final
  for (let i = 0; i < tours * n; i++) {
    const [k, texte, nb, per, mouv, g] = d.et[i % n], lit = i < n ? LIRE : releve(i % n), v = i >= n && G[g].vif ? PLUS_VITE : 1, p = per && per / v;
    du += (un - (i < n ? LIRE * n : apres)) * dure(d.et[i % n]) / base;
    const x = (du - (k === 'v' ? .8 : 0)) / (p || 1), e = [k, texte, borne(i < tours * n - 1 ? Math.round(x) : Math.floor(x + .5 / (p || 1)), 1, G[g].max || 999), p, mouv, g, lit, v];
    du -= dure(e); et.push(e);
  }
  fin[6] += du;
  return [...et, fin];
}
function defiVa() {
  const { d, h } = X;
  const essai = X.test >= 0, et = essai ? d.et : toursDefi(d), [x, l] = essai ? [HEROS, 380] : X.boss ? [96, 150] : [950, 280];
  Object.assign(X, { et, e: -1, fait: 0, pause: 0, total: et.reduce((s, e) => s + prend(e), 0) });
  let fin = 0;
  const traits = et.slice(0, -1).map((e, i) => `<u class="${(i + 1) % d.et.length ? '' : 'tour'}" style="left:${100 - 100 * (fin += prend(e)) / X.total}%"></u>`).join('') + (essai ? '' : `<u class="fin${finDouce() ? ' doux' : ''}" style="width:${100 - 100 * fin / X.total}%"></u>`);
  montrer(`<img class="abs" id="fond" src="${decor(X.boss ? COMBAT.B.fond : lieuDefi().fond)}" alt="" style="width:100%;height:100%;object-fit:cover"><div class="abs" style="inset:0;background:linear-gradient(#2B2140B0,#2B214000 45% 70%,#2B2140A0)"></div><div id="elan" class="abs"><i></i></div>
  <div class="scene${essai ? '' : ' joue'}">${essai ? '<div id="modele" class="abs carte col" style="left:20px;top:176px;width:300px;padding:12px 14px 14px;gap:8px;align-items:center"></div>' : pisteHTML()}<span id="hero" class="perso" style="left:${x - l / 2}px;top:${(essai ? 710 : TAPIS + 6) - l}px;width:${l}px;height:${l}px">${dessinHote(h, l)}</span>${X.boss ? `<span id="boss" class="perso" style="position:absolute;left:${BOSS_X - 125}px;top:${BOSS_Y - 125}px;width:250px;height:250px">${img(COMBAT.B.img, 250)}</span><div class="abs" id="defi-ecus">${ecus()}</div>` : ''}<div class="abs bulle" id="bavarde" style="display:none"></div>
  <div class="abs col" id="haut"><span id="tour" class="f titre"></span><span id="consigne" class="f titre" role="status"></span><span id="chiffre" class="f titre"></span></div></div>
  <div class="abs row" style="left:32px;right:32px;bottom:26px;gap:20px;z-index:5"><button class="btn sec" style="height:64px" onclick="parle('');${X.boss ? 'arene()' : essai ? `ambiance('');records()` : `carte('Une pause ? Bonne idée. Le défi t’attendra bien au chaud.')`}">J’arrête</button>${essai && TESTS[X.test].chrono ? '<span style="flex:1"></span>' : `<div class="carte col" style="flex:1;padding:10px 18px;gap:7px">${essai ? '' : chrono('gj', 'Ce geste')}${chrono('dj', essai ? 'Temps restant' : 'Tout le défi', traits)}</div>`}${essai ? TESTS[X.test].chrono ? '<button class="btn" id="pied" style="height:110px" onclick="if(X.t>0)testFin()">Pied posé !</button>' : '' : '<button class="btn sec" id="dp" style="height:64px;width:150px;padding:0" onclick="defiPause()">Pause</button>'}</div>`);
  const t = scene(), moi = X;
  let av = performance.now();
  vivant($('#hero'), 'repos').then(v => { moi.p = v; });
  if (X.boss) vivant($('#boss'), 'repos').then(v => { moi.b = v; });
  ambiance(typeDefi(), essai ? 1 : 2);
  eveil($('#hero'));
  t.fin = () => { moi.p = null; coupe(); };
  // Les trois premiers défis, la voix donne la règle avant le départ
  X.regle = !essai && !S.muet && S.defis.length + BIS.length + (X.boss ? COMBAT.n : 0) < 3 ? loiDuJeu(d).join(' ') : '';
  etape(); if (essai) mimer();
  if (X.regle) { avance(0); fige(dureeVoix(X.regle) + .5); $('#aide').textContent = X.regle; $('#piste').classList.add('lis'); parle(X.regle); }
  t.boucle = (_, s, g, ox, oy) => {
    const m = performance.now();
    if (m - av > 1500 && $('#piste') && (!moi.pause || moi.rep)) { fige(3); av = m; } // l'iPad s'est endormi
    const dt = Math.min(.5, (m - av) / 1000);
    av = m;
    if (dt === .5) coupe();
    sourdine(!!(moi.pause || moi.gel));
    if (moi.p) moi.p.mouv = moi.pause ? 'repos' : moi.mouv;
    if (moi.rep && !document.hidden) repart(dt);
    if (!moi.pause) { avance(dt); if ($('#hero')) vitDefi(dt); }
    if (!essai && $('#hero')) surPiste(g, ox, oy);
  };
}
function defiPause() {
  const va = X.pause && !X.rep;
  fige(va ? 3 : 0); parle(va ? 'On reprend !' : 'Pause !');
}
// Tout s'arrête ; rep : secondes avant de repartir, 0 pour attendre qu'elle le demande
function fige(rep) {
  const haut = $('#haut'), tour = $('#tour'), chiffre = $('#chiffre');
  if (!X.pause) X.ecrit = [haut.className, tour.textContent, chiffre.className, chiffre.textContent];
  else { X.regle = ''; $('#aide').textContent = X.aide; }
  X.pause = 1; X.rep = rep;
  $('#dp').textContent = rep ? 'Pause' : 'Reprendre'; $('#elan').classList.add('fige'); coupe();
  if (!X.regle) { haut.classList.toggle('cri', !!rep); tour.textContent = rep ? 'On reprend dans…' : 'Pause'; }
}
function repart(dt) {
  X.rep = Math.max(0, X.rep - dt);
  if (X.rep) { if (!X.regle && ecrit(Math.ceil(X.rep))) note(440, 0, .13, .13); return; }
  X.pause = 0; X.regle = '';
  const haut = $('#haut'), tour = $('#tour'), chiffre = $('#chiffre');
  [haut.className, tour.textContent, chiffre.className, chiffre.textContent] = X.ecrit;
  $('#aide').textContent = X.aide; $('#elan').classList.remove('fige');
  if (X.t <= -lecture(X.et[X.e])) parle(X.dire);
}
const bougeHote = (m, per) => { X.mouv = calme ? 'repos' : m; if (X.p) Object.assign(X.p, { per, ph: 0 }); };
// Étape suivante : quelques secondes pour lire, puis on y va
function etape() {
  const e = X.et[++X.e];
  if (!e) return defiFin();
  const k = X.d.et.length, fin = e[0] === 'f', doux = fin && finDouce(), tours = X.test >= 0 ? 1 : nbTours(), tour = Math.floor(X.e / k) + 1;
  X.t = -lecture(e); X.gel = 0;
  // « Plus vite » s'annonce au premier geste vif du tour, jamais sur un geste d'équilibre
  const plus = tour === 2 && vitesse(e) > 1, vite = plus && !X.et.slice(k * (tour - 1), X.e).some(e => vitesse(e) > 1), nom = tour === tours && tours > 2 ? 'Dernier' : ['Deuxième', 'Troisième'][tour - 2];
  const cri = doux ? 'Pour finir, tout doux' : fin ? 'Le final !' : tour > 1 && X.e % k === 0 ? `${nom} tour${vite ? ', plus vite' : ''} !` : vite ? 'Et là, plus vite !' : '';
  $('#consigne').textContent = accorde(e[1]); $('#chiffre').textContent = '';
  X.tour = fin ? cri : tours > 1 ? `Tour ${tour} sur ${tours}${plus ? ' · plus vite' : ''}` : '';
  $('#tour').textContent = cri || X.tour; $('#haut').className = 'abs col' + (cri ? ' cri' : '') + (doux ? ' doux' : fin ? ' fin' : '');
  bougeHote('repos'); if (X.test >= 0) montreGeste(e[5]); else installe(e);
  X.dire = [cri, accorde(e[1]), fin ? quelFinal(X.d)[1] : X.q?.bref].filter(Boolean).join(' ');
  if (!X.regle) parle(X.dire);
  // Deux coups de cloche : ce geste-là est fini, même sans regarder l'écran
  if (fin) leFinal(); else if (X.e) for (const i of [0, 1]) { note(1047, i * .22, .7, .3); note(2093, i * .22, .4, .1); }
  else { note(523, 0, .2, .12); note(784, .12, .3, .12); }
}
function avance(dt) {
  const [k, , n, per, mouv] = X.et[X.e], avant = X.t;
  X.t += dt; X.fait += dt;
  reste('dj', X.total - X.fait, X.total);
  reste('gj', dure(X.et[X.e]) - Math.max(0, X.t), dure(X.et[X.e]));
  if (!(X.test >= 0)) return piste();
  // Un record : le temps qui reste, ou celui qui passe pour l'équilibre
  if (X.t < 0) { if (X.t > -2.1 && ecrit(Math.min(3, Math.ceil(-X.t / .7)))) note(440, 0, .12, .12); return; }
  if (avant < 0) { note(880, 0, .35, .16); bougeHote(mouv, per); }
  if (X.t >= n) return testFin();
  if (k === 'q') { const s = Math.floor(X.t); if (ecrit(s) && s && s % 10 === 0) note(880, 0, .2, .12); return; }
  const r = Math.ceil(n - X.t);
  if (ecrit(r)) { if (r <= 3) note(660, 0, .1, .1); if (r === 10) note(880, 0, .2, .12); }
}
function defiFin() {
  if (X.boss) return touche();
  const gagne = defisJour() < DEFIS_JOUR, av = calcul(), h = X.h;
  if (gagne) { S.defis.push({ j: jour(), id: h.id || '', d: X.d.nom }); sauver(); } else BIS.push(X.d.nom);
  TRIO = [];
  EV = suites(av, calcul());
  if (gagne) EV = [{ mini: 1 }, ...EV, ...tirer(X.d.type)];
  ambiance('');
  parle('Bravo, défi réussi !');
  rayons('#54406F', '#6B5688', titre('Défi réussi !', gagne ? `+${DEFI} points d’énergie. ${h.nom} réclame un grand verre d’eau. Toi aussi, non ?` : `Pour le plaisir, et avec panache. ${h.nom} applaudit !`),
    `<div class="pop"><span class="saute3" style="display:block">${dessinHote(h, 360)}</span></div>`,
    `${EV.length ? '' : '<button class="btn sec" onclick="defi(1)">Encore un !</button>'}<button class="btn" onclick="surprises(EV,${gagne ? DEFI : 'null'})">${gagne ? 'Ouvrir mon mini booster' : 'Continuer'}</button>`);
  bip([523, 659, 784, 1047, 784, 1047, 1319]); lance(590, 420, 70); lance(590, 400, 12, 'etoile');
  setTimeout(() => criAmi(h), 900);
}

/* ---------- Le coffre des doublons ---------- */
const doublons = () => paquets().reduce((n, b) => n + b.d, 0) - PRIX * S.troc.length;
// Huit cartes qui manquent, les mêmes jusqu'au prochain échange
function etalage() {
  const eu = eues(), h = k => graine(k + S.troc.length);
  const l = CARTES.filter(k => !eu.has(k.id) && !k.ultra && (!k.pref || PREF[k.id])).sort((a, b) => h(a.id) - h(b.id)), pref = l.filter(k => k.pref).slice(0, 4);
  return [...pref, ...l.filter(k => !k.pref).slice(0, 8 - pref.length)];
}
function coffre(id = '') {
  const n = doublons(), l = etalage(), ok = n >= PRIX;
  const pris = l.some(k => k.id === id) ? id : '';
  rayons('#2F4468', '#3D587E', titre('Le coffre des doublons', !l.length ? 'Tu as toutes les cartes que Pincette pouvait te proposer !' : ok ? `Tu as ${n} doublons. Pour ${PRIX}, Pincette te laisse choisir une carte.` : `Tu as ${n} doublon${s_(n)}. Encore ${PRIX - n}, et tu pourras choisir une de ces cartes.`),
    `<div class="row" style="gap:44px"><div class="etal">${l.map(k => vignette(k, 1, pris === k.id, `coffre('${k.id}');bip([659])`)).join('')}</div><div id="pris">${pris ? `<button aria-label="Voir la carte en grand, ${rarete(CARTE[pris])[1]}" onclick="zoom('${pris}')">${carteDe(pris, large(pris) ? 170 : 330)}</button>` : l.length ? `${img('pincette', 230)}<p class="f">Touche une carte pour la voir en grand.</p>` : img('pincette', 300)}</div></div>`,
    `<button class="btn sec" onclick="album()">Retour à l’album</button>${ok && l.length ? `<button class="btn" ${pris ? '' : 'disabled'} onclick="troque('${pris}')">${pris ? 'Je prends celle-là !' : 'Touche une carte'}</button>` : ''}`);
}
function troque(id) {
  if (doublons() < PRIX || eues().has(id) || !CARTE[id] || CARTE[id].ultra) return coffre();
  const av = calcul();
  S.troc.push({ t: Date.now(), c: id });
  EV = arrivees(av, calcul()); PTS = null;
  sauver();
  rayons('#9A6430', '#B27C3E', titre('Marché conclu !', `« ${CARTE[id].nom} » rejoint ton album. Pincette garde tes ${PRIX} doublons pour caler son lit.`),
    `<div class="pop">${carteDe(id, 330)}</div>`, `<button class="btn" onclick="EV.length?surprise():album('${id}')">${EV.length ? 'Et ce n’est pas tout !' : 'Voir mon album'}</button>`);
  bip([523, 659, 784, 1047, 1319]); lance(590, 420, 60);
  if (CARTE[id].crea) setTimeout(() => cri(CARTE[id].crea, CARTE[id].st), 700);
}
