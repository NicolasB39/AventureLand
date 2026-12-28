/* ---------- Sons ---------- */
let sortie, amb = null, ambVoulue = null;
function audio() {
  if (!son) {
    son = new (window.AudioContext || window.webkitAudioContext)();
    sortie = son.createGain(); sortie.connect(son.destination);
  }
  sortie.gain.value = S.muet ? 0 : 1;
  if (!document.hidden) son.resume();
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
  const [type, fort] = ambVoulue, [tempo, onde, mesure, mel, basse] = AIRS[type], g = son.createGain();
  g.gain.value = 0; g.gain.setTargetAtTime(1, son.currentTime, fort ? .05 : .8); g.connect(sortie);
  amb = { cle, g };
  if (!fort) amb.bruit = vagues(g, type);
  const joue = (f, t, d, v, o = onde) => {
    const os = son.createOscillator(), e = son.createGain();
    os.type = o; os.frequency.value = f;
    e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(v, t + .012); e.gain.exponentialRampToValueAtTime(.0001, t + d);
    os.connect(e).connect(g); os.start(t); os.stop(t + d + .02);
    return os;
  };
  const vol = fort ? .11 : .04, pas = fort ? Math.min(tempo, .19) : tempo;
  let i = 0, t = son.currentTime + (fort ? .1 : 1.5);
  amb.timer = setInterval(() => {
    if (son.state !== 'running' || amb.pause || t < son.currentTime) t = Math.max(t, son.currentTime + .1);
    if (son.state !== 'running' || amb.pause) return;
    while (t < son.currentTime + .5) {
      const k = i % mel.length;
      if (mel[k]) { joue(midi(mel[k]), t, .55, vol); joue(midi(mel[k] + 12), t, .3, vol * .25, 'sine'); }
      if (k % mesure === 0) joue(midi(basse[k / mesure]), t, pas * mesure * .9, vol * 1.1, 'triangle');
      if (fort && k % 4 === 0) joue(120, t, .16, .22, 'sine').frequency.exponentialRampToValueAtTime(45, t + .15);
      if (fort && k % 4 === 2) joue(2600, t, .04, .02, 'square');
      t += pas; i++;
      if (!fort && i % (mel.length * 2) === 0) t += 12 + Math.random() * 10;
    }
  }, 120);
}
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
function parle(t) {
  try {
    speechSynthesis.cancel();
    if (S.muet || !t) return;
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'fr-FR'; u.pitch = 1.3; u.rate = 1.05;
    speechSynthesis.speak(u);
  } catch {}
}
addEventListener('click', () => { try { audio(); lanceAmb(); } catch {} }, true);
document.addEventListener('visibilitychange', () => { if (document.hidden) { son?.suspend(); parle(''); } else son?.resume(); });
const boutonSon = st => `<button class="abs rond" id="son" style="${st}" onclick="S.muet=!S.muet;sauver();audio();parle('');this.outerHTML=boutonSon('${st}')" aria-label="${S.muet ? 'Remettre le son' : 'Couper le son'}"><svg width="24" height="22" viewBox="0 0 24 22" fill="none" stroke="#3B2436" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h4l6-5v16l-6-5H2Z" fill="#3B2436"/>${S.muet ? '<path d="M16 8l6 6M22 8l-6 6"/>' : '<path d="M16 7q3 4 0 8M19 4q5.500 7 0 14"/>'}</svg></button>`;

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
// Où marchent les créatures de chaque île : x, sol, distance
const SOLS = { acier: [175, 462, 52], air: [411, 303, 46], eau: [566, 468, 30], plante: [390, 634, 60], foudre: [714, 664, 52], roche: [985, 580, 46], feu: [818, 343, 46], lune: [1062, 246, 34] };
function habitants(xp) {
  const dodo = auLit();
  return Object.keys(xp).filter(id => id !== S.ami).map(id => {
    const c = creature(id), [x, y, d] = SOLS[c.type], k = CREATURES.filter(o => o.type === c.type).indexOf(c), st = stade(xp[id]), w = 54 + 6 * st;
    const px = x + (k ? 1 : -1) * d * (dodo || c.type === 'foudre' ? 1 : .35);
    return `<button class="abs hab ${dodo ? 'dodo' : c.type === 'foudre' ? 'ressort' : 'marche'}" style="left:${px - w / 2}px;top:${y - w - k * 7}px;width:${w}px;height:${w}px;--d:${d * .65}px;animation-delay:-${k * 4 + x % 5}s" onclick="salue(this,'${id}',${st})" aria-label="${c.noms[st - 1]}"><span class="perso"><img src="${src(im(id, st))}" width="${w}" height="${w}" alt="">${dodo ? masque(id, st) : ''}</span>${dodo ? ZZZ : ''}</button>`;
  }).join('');
}
function salue(el, id, st) {
  const c = creature(id), b = $('.bulle[role=status]');
  cri(id, st);
  if (!calme) el.firstChild.animate([{ transform: 'none' }, { transform: 'translateY(-26px) scale(.95,1.08)' }, { transform: 'scale(1.1,.88)' }, { transform: 'none' }], 480);
  lance(el.offsetLeft + el.offsetWidth / 2, el.offsetTop, 3, 'coeur');
  if (b) { b.textContent = el.matches('.dodo') ? `Chut ! ${c.noms[st - 1]} dort.` : `${c.noms[st - 1]} ! ${c.txt}`; queues(); }
}
const MER = [[60, 360], [310, 330], [300, 400], [560, 330], [650, 262], [705, 372], [900, 440], [860, 520], [40, 640], [235, 600], [530, 560], [590, 700], [860, 690], [930, 720], [1130, 470], [1150, 690], [330, 730], [640, 215], [250, 250], [80, 250]];
function vieCarte() {
  const c = $('#vie'), g = c.getContext('2d'), nuit = moment() === 'nuit';
  let W, H, ox, oy;
  const al = n => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); };
  const halo = (x, y, r, coul, a) => { const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, coul); d.addColorStop(1, coul.slice(0, 7) + '00'); g.globalAlpha = a; g.fillStyle = d; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const rond = (x, y, r, coul, a) => { g.globalAlpha = a; g.fillStyle = coul; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); g.fill(); };
  const peint = t => {
    if (W !== app.offsetWidth || H !== app.offsetHeight) {
      W = app.offsetWidth; H = app.offsetHeight; ox = (W - 1180) / 2; oy = (H - 820) / 2;
      Object.assign(c, { width: W, height: H }); Object.assign(c.style, { left: -ox + 'px', top: -oy + 'px' });
    }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, ox, oy);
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
    if (!nuit) {
      for (let k = 0; k < 4; k++) {
        const v = 26 + 9 * k, x = (t * v + k * 420) % (W + 200) - ox - 100, y = [205, 385, 150, 545][k] + 16 * Math.sin(t * .5 + k * 2), e = 9 + k % 2 * 3, b = Math.sin(t * 5 + k * 2) * (Math.sin(t * .7 + k) > -.3 ? 1 : .15);
        for (const [l, s] of [[4.5, '#3B2436'], [2.6, '#FFFFFF']]) { g.globalAlpha = l > 4 ? .45 : 1; g.strokeStyle = s; g.lineWidth = l; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - e, y - e * .55 * b); g.quadraticCurveTo(x - e * .45, y - e * .5, x, y); g.quadraticCurveTo(x + e * .45, y - e * .5, x + e, y - e * .55 * b); g.stroke(); }
      }
      [[110, 440, '#FF9BC4'], [330, 600, '#FFE27A'], [470, 262, '#C9A8FF']].forEach(([x, y, coul], k) => { const px = x + 34 * Math.sin(t * .5 + k * 2), py = y + 13 * Math.sin(t * 1.1 + k), b = 1 + 3.6 * Math.abs(Math.sin(t * 9 + k)); g.globalAlpha = 1; g.fillStyle = coul; g.beginPath(); g.ellipse(px - b, py, b, 3.8, .3, 0, 7); g.ellipse(px + b, py, b, 3.8, -.3, 0, 7); g.fill(); });
    }
  };
  if (calme) return peint(3);
  let vu = 0;
  requestAnimationFrame(function f(t) {
    if (!c.isConnected) return;
    if (t - vu > 30) { vu = t; peint(t / 1000); }
    requestAnimationFrame(f);
  });
}

/* ---------- Le compagnon vit sa vie ---------- */
const VIE = {
  reveil: ['Hmm… ? Encore cinq minutes.', 'Je ne dormais pas. Je surveillais l’intérieur de mes paupières.', 'C’est déjà demain ?', 'Chut… je rêvais que je volais.'],
  matin: ['Bonjour ! J’ai rêvé qu’on avait un trésor grand comme un canapé.', 'Déjà debout ? Attends, je mets mes pattes dans le bon ordre.', 'Le soleil et moi, on vient de se lever. Lui, il est moins décoiffé.'],
  soir: ['Regarde par le hublot. Le ciel a mis ses plus belles couleurs.', 'Bientôt l’heure des étoiles. Je connais presque leurs noms.'],
  etire: ['Iiiiiih… ça fait du bien.', 'Je m’étire. Je grandis de trois millimètres. Je rétrécis. Zut.', 'Étirement du matin, du midi et de quand j’ai envie.'],
  mange: ['Miam. C’est l’heure du goûter. C’est toujours l’heure du goûter.', 'J’en ai gardé un bout pour toi. Ah non, il est tombé dans ma bouche.', 'Pincette voulait goûter. J’ai mangé plus vite.'],
  balle: ['Pincette ! À toi ! Et on ne pince pas la balle !', 'Il a déjà crevé trois balles cette semaine.', 'Pincette triche. Il a dix pattes.'],
  regarde: ['Tu as entendu ? Moi non plus.', 'J’ai vu passer une baleine. Ou un gros nuage.', 'Quand je regarde par là, c’est que je réfléchis.', 'La, la, la… Ah, tu écoutais ?'],
  apres: { acier: 'J’ai encore envie de crier « Touché ! ».', air: 'Depuis, je tourne même en dormant.', eau: 'J’ai encore de l’eau dans les oreilles.', plante: 'J’ai ramené un caillou. Il s’appelle Bernard.', feu: 'Mes pattes courent encore toutes seules.', foudre: 'Boing. Pardon, ça m’a échappé.', roche: 'J’ai encore du vent dans la figure.', lune: 'Je suis souple comme une nouille.' }
};
const LONGS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
function souvenirs() {
  const l = [], tot = S.log.reduce((s, e) => s + e.m, 0), eu = eues(), pref = prefLa().filter(k => eu.has(k.id));
  for (const e of S.log.filter(e => e.j >= jour(-6) && e.j <= jour()).slice(-4)) l.push(`${e.j === jour() ? 'Aujourd’hui' : e.j === jour(-1) ? 'Hier' : LONGS[date(e.j).getDay()]}, ${e.ami === S.ami ? 'on a' : 'tu as'} fait ${ACTIVITES[e.a].de} pendant ${duree(e.m)}. ${VIE.apres[ACTIVITES[e.a].type]}`);
  if (tot >= 60) l.push(`Ça fait déjà ${duree(tot)} d’aventures. Je compte sur mes pattes, et sur celles de Pincette.`);
  if (eu.size > 5) l.push(`Il y a ${eu.size} cartes dans ton album. J’ai compté deux fois. J’avais perdu le fil.`);
  if (pref.length) l.push(`J’ai regardé ta carte « ${hasard(pref).nom} ». Elle est presque aussi belle que moi.`);
  if (S.defis.length) l.push(`On a déjà réussi ${S.defis.length} défi${s_(S.defis.length)}. On forme une sacrée équipe.`);
  if (suite(calcul()) >= 0) l.push('Un nouveau chapitre nous attend. Je n’ai pas lu la fin. Juste la première page. Bon, trois.');
  return l;
}
function bonjour() {
  const s = souvenirs(), m = moment();
  return s.length && Math.random() < .55 ? hasard(s) : hasard(VIE[m === 'nuit' ? 'soir' : m] || AMI.salut);
}
// De temps en temps, il fait quelque chose tout seul
function vivre() {
  const moi = H.moi = {}, tour = H.tour;
  setTimeout(() => {
    if (H.moi !== moi || !$('#corps')) return;
    if (H.tour === tour && !H.boude) H.dort || (H.leve && auLit()) ? couche() : oisif();
    vivre();
  }, 6500 + Math.random() * 3500);
}
function couche() {
  if (H.dort && $('#corps .zzz')) return;
  H.dort = 1; H.leve = 0;
  $('#corps').className = 'dodo'; $('#corps .perso').insertAdjacentHTML('beforeend', masque(S.ami, stade(calcul().xp[S.ami]))); $('#corps').insertAdjacentHTML('beforeend', ZZZ);
  dire('Zzz… crevette… zzz…');
}
function reveille() {
  H.dort = 0; H.leve = 1; H.tour++;
  $('#corps .zzz')?.remove(); $('#corps .masque')?.remove();
  dire(hasard(VIE.reveil)); bouge('etire', 1600); cri(S.ami, 2);
}
function oisif(quoi) {
  const h = new Date().getHours(), gouter = h >= 12 && h < 14 || h >= 16 && h < 18, s = souvenirs();
  quoi ||= hasard(['regarde', 'regarde', 'balle', 'mange', 'etire', ...(gouter ? ['mange', 'mange'] : []), ...(h < 11 ? ['etire', 'etire'] : []), ...(s.length ? ['parle', 'parle', 'parle'] : [])].filter(x => x !== H.fait));
  H.fait = quoi;
  dire(quoi === 'parle' ? hasard(s) : hasard(VIE[quoi]));
  if (quoi === 'etire') bouge('etire', 1600);
  if (quoi === 'regarde') bouge('regarde', 2400);
  if (quoi === 'parle') { bouge('saute', 700); cri(S.ami, stade(calcul().xp[S.ami])); }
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
const DEFI = 5, DEFIS_JOUR = 3;
// Étapes : c = compter (nombre, secondes chacune), d = durée, v = vagues, s = statues ; puis le mouvement du compagnon
const DEFIS = [
  { type: 'acier', nom: 'Vingt fentes d’or', mot: 'Avec une épée imaginaire. Une vraie, c’est trop facile.', et: [['d', 'En garde ! Avance et recule', 20, 0, 'marche'], ['c', 'Fente, jambe droite devant', 10, 2.6, 'fente'], ['c', 'Fente, jambe gauche devant', 10, 2.6, 'fente'], ['d', 'Salue ton public', 8, 0, 'esquive']] },
  { type: 'acier', nom: 'Le duel invisible', mot: 'Ton adversaire est là. Il est juste très discret.', et: [['c', 'Parade à droite, parade à gauche', 12, 1.8, 'penche'], ['c', 'Baisse-toi, il attaque !', 8, 2.8, 'esquive'], ['c', 'Bras tendu, touche !', 10, 2.4, 'fente'], ['d', 'Danse de la victoire', 15, 0, 'danse']] },
  { type: 'air', nom: 'La danse des statues', mot: 'Danse ! Et quand la musique s’arrête, plus un poil ne bouge.', et: [['s', 'Danse !', 95, 0, 'danse']] },
  { type: 'air', nom: 'Le grand ballet', mot: 'Le public retient son souffle. Surtout Pincette, il dort.', et: [['c', 'Un tour sur toi-même, tout doux', 6, 4, 'tourne'], ['d', 'Sur la pointe des pieds, bras en couronne', 20, 0, 'grandit'], ['c', 'Grand saut de biche', 8, 2.8, 'bond'], ['d', 'Invente ton plus beau pas', 25, 0, 'danse']] },
  { type: 'eau', nom: 'Saute les vagues', mot: 'La mer arrive. Saute quand la vague est à tes pieds !', et: [['v', 'Saute !', 12, 3, 'bond'], ['d', 'Nage avec les bras', 18, 0, 'nage'], ['v', 'Elles accélèrent !', 14, 2.3, 'bond']] },
  { type: 'eau', nom: 'Le poulpe pressé', mot: 'Imagine huit bras. Voilà. Maintenant, range-les.', et: [['d', 'Remue les bras comme un poulpe', 20, 0, 'vague'], ['c', 'Plonge sous le bateau : accroupis-toi', 8, 3, 'esquive'], ['d', 'Marche en crabe, à droite et à gauche', 25, 0, 'marche'], ['v', 'Saute les vagues !', 10, 2.8, 'bond']] },
  { type: 'plante', nom: 'La grande jungle', mot: 'Attention aux racines. Et aux lianes. Et à la table basse.', et: [['d', 'Marche, genoux très hauts', 25, 0, 'marche'], ['c', 'Enjambe une grosse racine', 10, 2.4, 'bond'], ['c', 'Attrape un fruit, tout là-haut', 12, 2, 'grandit'], ['d', 'Marche comme un ours, à quatre pattes', 20, 0, 'marche']] },
  { type: 'plante', nom: 'L’arbre et le vent', mot: 'Un arbre, ça ne tombe pas. En principe.', et: [['d', 'En équilibre sur un pied', 20, 0, 'tangue'], ['d', 'Sur l’autre pied', 20, 0, 'tangue'], ['c', 'Le vent souffle : penche-toi', 12, 2.4, 'penche'], ['c', 'Une graine pousse : accroupie, puis grandis', 6, 4, 'grandit']] },
  { type: 'feu', nom: 'Le sol est en lave', mot: 'Ne touche plus le sol ! Enfin… le moins possible.', et: [['d', 'Cours sur place, vite !', 15, 0, 'court'], ['c', 'Saute de pierre en pierre', 12, 2, 'bond'], ['d', 'Souffle sur les flammes, doucement', 12, 0, 'repos'], ['d', 'Cours encore !', 15, 0, 'court'], ['c', 'Tape dans tes mains, tout en haut', 12, 1.8, 'grandit']] },
  { type: 'feu', nom: 'La cuisine du dragon', mot: 'Recette du jour : une soupe d’étoiles. Mets ton tablier.', et: [['d', 'Remue la marmite géante, à deux bras', 20, 0, 'vague'], ['c', 'Lance la crêpe, et saute !', 10, 2.6, 'bond'], ['c', 'Ramasse les patates par terre', 8, 3, 'esquive'], ['d', 'Danse pour que ça cuise', 20, 0, 'danse']] },
  { type: 'foudre', nom: 'Tout en ressorts', mot: 'Boing. C’est tout ce qu’il faut savoir.', et: [['c', 'Petits bonds', 16, 1.2, 'bond'], ['c', 'Accroupis-toi, puis saute en étoile', 8, 3.4, 'bond'], ['d', 'Secoue tout : mains, jambes, tête', 15, 0, 'charge2'], ['c', 'Saute à cloche-pied', 12, 1.6, 'bond']] },
  { type: 'foudre', nom: 'Les éclairs', mot: 'Plus rapide que la foudre ? On va voir ça.', et: [['d', 'Cours sur place', 15, 0, 'court'], ['c', 'Touche le sol, puis le ciel', 10, 2.8, 'grandit'], ['d', 'Cours, encore plus vite', 15, 0, 'court'], ['c', 'Saute par-dessus l’éclair', 12, 2, 'bond']] },
  { type: 'roche', nom: 'La course de bolides', mot: 'Attache ta ceinture. Tu n’en as pas ? Fais semblant.', et: [['d', 'Cours en tenant le volant', 18, 0, 'court'], ['c', 'Virage ! Penche à droite, puis à gauche', 12, 2, 'penche'], ['c', 'Saute la bosse', 8, 2.4, 'bond'], ['d', 'Dernière ligne droite : à fond !', 15, 0, 'court']] },
  { type: 'roche', nom: 'Le sommet', mot: 'La vue est magnifique, là-haut. Il paraît.', et: [['d', 'Grimpe : lève les bras et les genoux', 25, 0, 'marche'], ['c', 'Enjambe un rocher', 10, 2.6, 'bond'], ['d', 'Assise contre un mur, sans chaise', 15, 0, 'charge2'], ['c', 'Plante ton drapeau, tout en haut !', 8, 2.6, 'grandit']] },
  { type: 'lune', nom: 'Le réveil du chat', mot: 'Tout doux. Les étoiles dorment encore.', et: [['c', 'À quatre pattes : dos rond, puis dos creux', 6, 5, 'esquive'], ['c', 'Attrape une étoile, bien haut', 8, 3.4, 'grandit'], ['d', 'Touche tes pieds, sans forcer', 18, 0, 'esquive2'], ['c', 'Respire très lentement', 4, 6, 'grandit']] },
  { type: 'lune', nom: 'La marche des étoiles', mot: 'Sur la Lune, on marche au ralenti. C’est la règle.', et: [['d', 'Marche au ralenti, comme une astronaute', 25, 0, 'marche2'], ['c', 'Grand pas de géante', 8, 3.4, 'fente'], ['d', 'En équilibre, comme la Lune', 18, 0, 'tangue'], ['d', 'Sur l’autre pied', 18, 0, 'tangue'], ['c', 'Respire très lentement', 3, 6, 'grandit']] }
];
const cloche = (p, d) => Math.sin(Math.PI * Math.min(1, p % (d.per || 2.4) / Math.min(1.5, (d.per || 2.4) * .7)));
Object.assign(MOUVS, {
  fente: (p, d) => { const k = cloche(p, d); return { dx: .22 * k, a: .13 * k, ey: 1 - .1 * k }; },
  esquive: (p, d) => ({ ey: 1 - .3 * cloche(p, d) }),
  esquive2: p => ({ ey: .78 + .03 * Math.sin(p * 2) }),
  bond: (p, d) => { const q = p % (d.per || 2.4) / Math.min(.9, (d.per || 2.4) * .75); return q > 1 ? { ey: 1 + .02 * Math.sin(p * 6) } : { saut: 1.3 * q * (1 - q), ey: 1 + .14 * Math.sin(q * 6.28 - .6) }; },
  penche: (p, d) => ({ a: .2 * Math.sin(Math.PI * p / (d.per || 2)) }),
  grandit: (p, d) => ({ ey: 1 + .17 * cloche(p, d) }),
  tangue: p => ({ a: .07 * Math.sin(p * 1.6) + .03 * Math.sin(p * 4.1), ey: 1.04 }),
  marche: p => ({ saut: Math.abs(Math.sin(p * 5)) * .06, a: .07 * Math.sin(p * 5), dx: .1 * Math.sin(p * .8) }),
  marche2: p => ({ saut: Math.abs(Math.sin(p * 1.4)) * .14, a: .08 * Math.sin(p * 1.4) }),
  nage: p => ({ a: .1 * Math.sin(p * 4), saut: .05 + .03 * Math.sin(p * 2), b: .06 }),
  charge2: () => ({ dx: (Math.random() - .5) * .03, a: (Math.random() - .5) * .04 }),
  statue: () => ({})
});
let X;
const defisJour = () => S.defis.filter(d => d.j === jour()).length;
const hote = () => { const xp = calcul().xp; return S.ami in xp ? { id: S.ami, st: stade(xp[S.ami]), nom: creature(S.ami).noms[stade(xp[S.ami]) - 1] } : { nom: 'Pincette' }; };
const dessinHote = (h, w) => h.id ? perso(h.id, h.st, w) : img('pincette', w);
function defi(autre) {
  const h = hote(), type = h.id && creature(h.id).type, reste = DEFIS_JOUR - defisJour();
  const l = DEFIS.filter(d => d !== X?.d && (autre || !type || d.type === type || Math.random() < .25));
  X = { d: hasard(l), h };
  ambiance('');
  rayons('#2F6F84', '#3D8296', titre(`Le défi ${/^[AEIOUYÉ]/.test(h.nom) ? 'd’' : 'de '}${h.nom}`, reste > 0 ? `2 minutes pour bouger avec ${h.nom}, et ${DEFI} points d’énergie à gagner.` : 'Tes points du jour sont déjà gagnés. Celui-là, c’est pour le plaisir !'),
    `<div class="row pop" style="gap:34px"><div>${dessinHote(h, 280)}</div><div class="carte col" style="width:470px;padding:26px 30px;gap:12px;text-align:left;color:var(--k)"><h2 class="row" style="gap:10px;font-size:29px">${img('t_' + X.d.type, 44)}${X.d.nom}</h2><p style="font-size:19px">${X.d.mot}</p><p style="font-size:17px"><b>Avant de commencer :</b> pose l’iPad bien en vue et fais de la place autour de toi.</p></div></div>`,
    `<button class="btn sec" onclick="carte()">Pas maintenant</button><button class="btn sec" onclick="defi(1)">Un autre</button><button class="btn" onclick="defiVa()">C’est parti !</button>`);
  if (h.id) cri(h.id, h.st);
}
const FONDS = { acier: 'fleuret', air: 'tourbillon', eau: 'plage', plante: 'foret', feu: 'volcan', foudre: 'orage', roche: 'roche', lune: 'nuit' };
function defiVa() {
  const { d, h } = X;
  Object.assign(X, { e: -1, t: 0, n: 0, fait: 0, pause: 0, total: d.et.reduce((s, e) => s + 3.4 + (e[3] ? e[2] * e[3] : e[2]), 0) });
  montrer(`<img class="abs" src="${decor(FONDS[d.type])}" alt="" style="width:100%;height:100%;object-fit:cover"><div class="abs" style="inset:0;background:linear-gradient(#2B2140B0,#2B214000 45% 70%,#2B2140A0)"></div>
  <div class="scene"><span id="hero" class="perso" style="left:400px;top:330px;width:380px;height:380px">${dessinHote(h, 380)}</span></div>
  <div class="abs col" style="left:40px;right:40px;top:34px;align-items:center;gap:8px;text-align:center;z-index:5"><span id="consigne" class="f titre" role="status" style="font-size:46px"></span><span id="chiffre" class="f titre" style="font-size:112px;--o:6px"></span></div>
  <div class="abs row" style="left:32px;right:32px;bottom:26px;gap:20px;z-index:5"><button class="btn sec" style="height:64px" onclick="X.stop=1;parle('');carte('Une pause ? Bonne idée. Le défi t’attendra bien au chaud.')">J’arrête</button><div class="jauge" style="flex:1;height:26px"><i id="dj" style="width:0;transition:none"></i></div><button class="btn sec" id="dp" style="height:64px;width:150px;padding:0" onclick="defiPause()">Pause</button></div>`);
  const t = scene(), moi = X;
  let av = performance.now();
  vivant($('#hero'), 'repos').then(v => { moi.p = v; });
  ambiance(d.type, 1);
  try { navigator.wakeLock?.request('screen').then(w => { moi.ecran = w; }).catch(() => {}); } catch {}
  etape();
  t.boucle = (_, s, g, ox, oy) => {
    const m = performance.now(), dt = Math.min(.5, (m - av) / 1000);
    av = m;
    if (X !== moi || moi.stop) return moi.ecran?.release?.();
    if (moi.pause || document.hidden) return;
    avance(dt, g, ox, oy);
  };
}
function defiPause(p = !X.pause) {
  X.pause = p; $('#dp').textContent = p ? 'Reprendre' : 'Pause';
  if (amb) amb.pause = p || X.gel;
  if (X.p) { X.p.garde = p ? X.p.mouv : X.p.garde; X.p.mouv = p ? 'repos' : X.p.garde; }
  parle(p ? 'Pause !' : 'On reprend !');
}
const bougeHote = (m, per) => { if (X.p) Object.assign(X.p, { mouv: calme ? 'repos' : m, per, ph: 0 }); };
// Étape suivante : 3 secondes pour lire, puis on y va
function etape() {
  X.e++; X.t = -3.4; X.n = 0; X.gel = 0; X.va = 0;
  const e = X.d.et[X.e];
  if (!e) return defiFin();
  $('#consigne').textContent = e[1]; $('#chiffre').textContent = '';
  bougeHote('repos'); parle(e[1]); note(523, 0, .2, .12); note(784, .12, .3, .12);
}
function avance(dt, g, ox, oy) {
  const [k, txt, n, per, mouv] = X.d.et[X.e], c = $('#chiffre'), ecrit = v => { if (c.textContent !== String(v)) { c.textContent = v; if (!calme) c.animate([{ transform: 'scale(1.35)' }, { transform: 'none' }], 220); return 1; } };
  X.t += dt; X.fait += dt;
  $('#dj').style.width = Math.min(100, 100 * X.fait / X.total) + '%';
  if (X.t < 0) { if (X.t > -2.1 && ecrit(Math.min(3, Math.ceil(-X.t / .7)))) note(440, 0, .12, .12); return; }
  if (!X.va) { X.va = 1; note(880, 0, .35, .16); bougeHote(mouv, per); if (k === 's') { X.prochain = 9; X.gel = 0; } if (k === 'c') X.n = 0; }
  if (k === 'd') { const r = Math.ceil(n - X.t); if (r <= 0) return etape(); if (ecrit(r) && r <= 3) note(660, 0, .1, .1); return; }
  if (k === 's') {
    if (X.t >= n) { if (amb) amb.pause = 0; return etape(); }
    if (X.t > X.prochain) {
      X.gel = !X.gel; X.prochain = X.t + (X.gel ? 4 : 7 + Math.random() * 6);
      if (amb) { amb.pause = X.gel; amb.g.gain.setTargetAtTime(X.gel ? 0 : 1, son.currentTime, .02); }
      bougeHote(X.gel ? 'statue' : hasard(['danse', 'tourne', 'saut', 'vague']));
      $('#consigne').textContent = X.gel ? 'Statue !' : hasard(['Danse !', 'Comme un robot !', 'Comme un spaghetti !', 'Au ralenti !', 'Comme une star !', 'Avec les bras !']);
      parle($('#consigne').textContent);
    }
    ecrit(X.gel ? Math.ceil(X.prochain - X.t) : Math.ceil(n - X.t)); return;
  }
  // Compter, ou sauter les vagues : une vague arrive à chaque fin de période
  const i = Math.floor(X.t / per) + 1;
  if (k === 'v') {
    const u = X.t % per / per, y = 706;
    for (const q of [u, u + 1]) {
      const wx = 590 + 720 * (1 - q), h = 78;
      g.save(); g.setTransform(1, 0, 0, 1, ox, oy); g.globalAlpha = q > 1 ? Math.max(0, 1 - (q - 1) * 1.6) : Math.min(1, q * 5); const eau = g.createLinearGradient(0, y - h - 10, 0, y); eau.addColorStop(0, '#8FE3E4'); eau.addColorStop(.6, '#2F9FB5'); eau.addColorStop(1, '#2F9FB500'); g.fillStyle = eau;
      g.beginPath(); g.moveTo(wx + 130, y); g.quadraticCurveTo(wx + 60, y - 8, wx + 34, y - h); g.quadraticCurveTo(wx - 40, y - h - 14, wx - 46, y - 26); g.quadraticCurveTo(wx - 20, y - 48, wx - 6, y - 30); g.quadraticCurveTo(wx - 24, y, wx - 60, y); g.closePath(); g.fill();
      g.strokeStyle = '#F4FBEF'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(wx + 26, y - h + 8); g.quadraticCurveTo(wx - 34, y - h - 8, wx - 42, y - 30); g.stroke();
      for (let i = 0; i < 6; i++) { g.fillStyle = '#F4FBEF'; g.beginPath(); g.arc(wx - 44 + 9 * Math.sin(X.t * 7 + i * 2), y - 24 + i * 5 + 5 * Math.cos(X.t * 9 + i), 6 - i * .5, 0, 7); g.fill(); }
      g.restore();
    }
    const saute = Math.floor((X.t + .32) / per);
    if (saute > X.n) { X.n = saute; if (saute <= n) { bougeHote('bond', 99); note(330, 0, .25, .16, 880); ecrit(saute); if (saute < n) parle(saute % 5 ? 'Hop !' : `${saute} !`); } }
    if (X.t > n * per + .8) etape();
    return;
  }
  if (i > n) return etape();
  if (i !== X.n) { X.n = i; ecrit(i); note(i === n ? 1047 : 587, 0, .14, .14); if (X.p) X.p.ph = mouv === 'penche' ? X.p.ph : 0; if (per >= 1.5) parle(i === n ? `${i}, dernier !` : String(i)); }
}
function defiFin() {
  const gagne = defisJour() < DEFIS_JOUR, av = calcul(), h = X.h;
  X.stop = 1; X.ecran?.release?.();
  if (gagne) { S.defis.push({ j: jour(), id: h.id || '' }); sauver(); }
  const ap = calcul(), ev = suites(av, ap), n = DEFIS_JOUR - defisJour();
  ambiance('');
  parle('Bravo, défi réussi !');
  rayons('#54406F', '#6B5688', titre('Défi réussi !', gagne ? `+${DEFI} points d’énergie. ${h.nom} réclame un grand verre d’eau. Toi aussi, non ?` : `Pour le plaisir, et avec panache. ${h.nom} applaudit !`),
    `<div class="pop"><span class="saute3" style="display:block">${dessinHote(h, 360)}</span></div>`,
    `${ev.length ? '' : '<button class="btn sec" onclick="defi(1)">Encore un !</button>'}<button class="btn" onclick="surprises(EV,${gagne ? DEFI : 'null'})">Continuer</button>`);
  EV = ev;
  bip([523, 659, 784, 1047, 784, 1047, 1319]); lance(590, 420, 70); lance(590, 400, 12, 'etoile');
  if (h.id) setTimeout(() => cri(h.id, h.st), 900);
}

/* ---------- Le coffre des doublons ---------- */
const PRIX = 5;
function doublons() {
  const vus = new Set();
  let n = 0;
  for (const b of S.boosters) { n += b.d ?? b.c.filter(k => vus.has(k)).length; b.c.forEach(k => vus.add(k)); }
  return n - PRIX * S.troc.length;
}
// Huit cartes qui manquent, les mêmes jusqu'au prochain échange
function etalage() {
  const eu = eues(), h = k => [...k + S.troc.length].reduce((s, c) => Math.imul(s ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const l = CARTES.filter(k => !eu.has(k.id) && !k.ultra && (!k.pref || PREF[k.id])).sort((a, b) => h(a.id) - h(b.id)), pref = l.filter(k => k.pref).slice(0, 4);
  return [...pref, ...l.filter(k => !k.pref).slice(0, 8 - pref.length)];
}
let choixTroc = '';
function coffre(id = '') {
  const n = doublons(), l = etalage(), ok = n >= PRIX;
  choixTroc = l.some(k => k.id === id) ? id : '';
  rayons('#2F4468', '#3D587E', titre('Le coffre des doublons', !l.length ? 'Tu as toutes les cartes que Pincette pouvait te proposer !' : ok ? `Tu as ${n} doublons. Pour ${PRIX}, Pincette te laisse choisir une carte.` : `Tu as ${n} doublon${s_(n)}. Encore ${PRIX - n}, et tu pourras choisir une de ces cartes.`),
    `<div class="col" style="gap:18px">${[l.slice(0, 4), l.slice(4)].map(r => `<div class="etal">${r.map(k => `<button class="${choixTroc === k.id ? 'pris' : ''}" aria-pressed="${choixTroc === k.id}" aria-label="${k.nom}" onclick="coffre('${k.id}');bip([659])">${carteDe(k.id, large(k.id) ? 112 : 152)}</button>`).join('')}</div>`).join('')}</div>`,
    `<button class="btn sec" onclick="album()">Retour à l’album</button>${ok && l.length ? `<button class="btn" ${choixTroc ? '' : 'disabled'} onclick="troque(choixTroc)">${choixTroc ? 'Je prends celle-là !' : 'Touche une carte'}</button>` : choixTroc ? `<button class="btn sec" onclick="zoom(choixTroc)">Voir en grand</button>` : ''}`);
}
function troque(id) {
  if (doublons() < PRIX || eues().has(id)) return coffre();
  const av = calcul();
  S.troc.push({ t: Date.now(), c: id });
  EV = arrivees(av, calcul()); PTS = null;
  sauver();
  rayons('#9A6430', '#B27C3E', titre('Marché conclu !', `« ${CARTE[id].nom} » rejoint ton album. Pincette garde tes ${PRIX} doublons pour caler son lit.`),
    `<div class="pop">${carteDe(id, 330)}</div>`, `<button class="btn" onclick="EV.length?surprise():album('${id}')">${EV.length ? 'Et ce n’est pas tout !' : 'Voir mon album'}</button>`);
  bip([523, 659, 784, 1047, 1319]); lance(590, 420, 60);
  if (CARTE[id].crea) setTimeout(() => cri(CARTE[id].crea, CARTE[id].st), 700);
}
