/* ---------- La fête après une activité ---------- */
const duree = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2, 0) : '');

// Les records se lisent dans le journal : rien n'est rangé. La plus longue séance au chrono de chaque activité
const longues = l => l.reduce((o, e) => (e.o === 'chrono' && !(o[e.a]?.m >= e.m) && (o[e.a] = e), o), {});
const deRecord = a => { const n = ACTIVITES[a].de.replace(/^(de l’|de la |des )/, ''); return (/^[aeéiou]/i.test(n) ? 'd’' : 'de ') + n; };
// Ce que la ligne e bat, par rapport au journal d'avant : sa séance (l'ancien record), sa semaine (le nouveau total)
function battus(avant, e) {
  const r = longues(avant)[e.a], lundi = semaineDe(e.j), s = range(avant, x => semaineDe(x.j)), ici = somme(s[lundi] || []), top = Math.max(0, ...Object.keys(s).filter(k => k < lundi).map(k => somme(s[k])));
  return { seance: e.o === 'chrono' && r && e.m > r.m ? r.m : 0, semaine: top && ici <= top && ici + e.m > top ? ici + e.m : 0 };
}

// Les grands moments : les records, 3 jours dans la semaine, 2 h d'un coup. Trois au plus
function exploits(avant, e) {
  const mins = l => l.reduce((o, e) => (o[e.j] = (o[e.j] || 0) + e.m, o), {}), a = mins(avant), b = mins([...avant, e]);
  const jours = o => Object.keys(o).reduce((s, j) => (s[semaineDe(j)] = (s[semaineDe(j)] || 0) + 1, s), {}), ja = jours(a), jb = jours(b);
  const max = Math.max(...Object.values(b)), l = [], r = battus(avant, e);
  if (r.seance) l.push(['Nouveau record !', `Ton record ${deRecord(e.a)} : ${duree(e.m)}`, `Record ${deRecord(e.a)} : ${duree(e.m)}`]);
  if (Object.keys(a).length >= 3 && max > Math.max(...Object.values(a))) l.push(['Nouveau record !', `${duree(max)} dans la même journée`, `Record en un jour : ${duree(max)}`]);
  if (r.semaine) l.push(['Ta plus belle semaine !', `Ta plus belle semaine : ${duree(r.semaine)}`]);
  if (Object.keys(jb).some(s => jb[s] >= 3 && (ja[s] || 0) < 3)) l.push(['3 jours dans la semaine !', '3 jours dans la semaine']);
  if (e.m >= 120) l.push(['2 heures d’un coup !', '2 heures d’un coup']);
  return l.slice(0, 3);
}

/* Particules */
let T;
const PIECE = document.createElement('canvas');
{
  PIECE.width = PIECE.height = 64;
  const g = PIECE.getContext('2d');
  for (const [r, c] of [[30, '#3B2436'], [26, '#E39A2D'], [21, '#FFD76A']]) { g.fillStyle = c; g.beginPath(); g.arc(32, 32, r, 0, 7); g.fill(); }
  g.fillStyle = '#E39A2D'; g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 14, a = i * Math.PI / 5 - 1.57; g.lineTo(32 + r * Math.cos(a), 32 + r * Math.sin(a)); }
  g.fill();
}
const DESSINE = {
  etincelle(g, p, a) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.strokeStyle = p.c; g.lineWidth = p.s; g.lineCap = 'round'; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * .07, p.y - p.vy * .07); g.stroke(); },
  confetti(g, p, a) { g.globalAlpha = Math.min(1, a * 3); g.translate(p.x, p.y); g.rotate(p.r); g.scale(1, Math.cos(p.t * 9 + p.r)); g.fillStyle = p.c; g.fillRect(-p.s, -p.s * .7, p.s * 2, p.s * 1.4); },
  piece(g, p, a) { g.globalAlpha = Math.min(1, a * 5); g.translate(p.x, p.y); g.scale(Math.cos(p.r) || .01, 1); g.drawImage(PIECE, -p.s, -p.s, p.s * 2, p.s * 2); },
  onde(g, p, a) { g.globalAlpha = a; g.strokeStyle = p.c; g.lineWidth = 26 * a + 2; g.beginPath(); g.arc(p.x, p.y, p.s * (1 - a * a), 0, 7); g.stroke(); },
  rond(g, p, a) { g.globalAlpha = a * .85; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.s * (p.gros ? 2 - a : 1), 0, 7); g.fill(); }
};
const seme = (k, x, y, o) => T?.p.push({ k, x, y, vx: 0, vy: 0, g: 0, f: 0, d: 1, t: 0, c: '#fff', s: 5, r: Math.random() * 7, vr: 0, ...o });
function gerbe(k, x, y, n, v, o = {}, couleurs = COULEURS) {
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, w = v * (.35 + Math.random() * .65); seme(k, x, y, { vx: Math.cos(a) * w, vy: Math.sin(a) * w, c: hasard(couleurs), ...o, d: (o.d || 1) * (.7 + Math.random() * .5) }); }
}
function fusee(x, y, t = 0) {
  const c = hasard([['#FFDE6B', '#FFF6DE'], ['#FF7B6B', '#FFC46B'], ['#7DE8F0', '#FFFFFF'], ['#C79BFF', '#FF9BD0'], ['#A8F08A', '#FFF6A0']]);
  seme('etincelle', x, 780, { vy: (y - 780) / .8, d: .8, t: -t, c: c[0], s: 6, fin: () => { gerbe('etincelle', x, y, 110, 620, { d: 1.7, g: 190, f: 1.7, s: 6.5 }, c); seme('onde', x, y, { s: 130, d: .4, c: c[0] }); note(110 + Math.random() * 40, 0, .3, .16, 45); } });
}

/* Un personnage souple : l'image est redessinée par tranches penchées, qui se suivent sans marche d'escalier ; d'un seul bloc quand il ne plie pas */
async function vivant(el, mouv) {
  const d = { el, mouv, ph: 0, amp: 1, sens: 1 }, ims = [...el.querySelectorAll('img')], L = el.offsetWidth;
  T.troupe.push(d);
  await Promise.all(ims.map(i => i.decode().catch(() => {})));
  if (!el.isConnected) return d;
  const R = 1.5, n = Math.round(L * 1.7 * R), y = ims.map(i => L * .6 + i.offsetTop), haut = Math.max(0, Math.floor(R * Math.min(...y))), bas = Math.min(n, Math.ceil(R * Math.max(...ims.map((i, k) => y[k] + i.offsetHeight)))), a = document.createElement('canvas'), c = document.createElement('canvas');
  a.width = a.height = c.width = c.height = n;
  const g = a.getContext('2d');
  g.scale(R, R);
  for (const i of ims) { if (i.naturalWidth) g.drawImage(i, L * .35 + i.offsetLeft, L * .6 + i.offsetTop, i.offsetWidth, i.offsetHeight); i.style.visibility = 'hidden'; }
  c.style.cssText = `position:absolute;left:${-L * .35}px;top:${-L * .6}px;width:${L * 1.7}px;height:${L * 1.7}px;pointer-events:none`;
  el.append(c);
  return Object.assign(d, { a, c, haut, bas, L: L * R, g: c.getContext('2d') });
}
// Balancements du compagnon, en radians par seconde ; la piste s'en sert pour les caler sur ses temps
const FREQ = { court: 11, marche: 5, danse: 4.6, vague: 4.6, nage: 4 };
const MOUVS = {
  repos: (p, d) => ({ ey: 1 + .025 * Math.sin(p * 3) }),
  court: (p, d) => ({ saut: Math.abs(Math.sin(p * FREQ.court)) * .1, ey: 1 + .07 * Math.sin(p * FREQ.court * 2), a: .1 * d.sens }),
  danse: p => ({ saut: Math.abs(Math.sin(p * FREQ.danse)) * .06, ey: 1 + .07 * Math.cos(p * FREQ.danse * 2), a: .1 * Math.sin(p * FREQ.danse), b: .05 }),
  vague: p => ({ ey: 1 + .04 * Math.cos(p * FREQ.vague * 2), b: .12 }),
  saut(p) { const q = p * 1.47 % 1; return q < .25 ? { ey: 1 - .2 * Math.sin(q * 12.57) } : { saut: (q - .25) * (1 - q) * 7.1 * .36, ey: 1 + .13 * Math.sin((q - .25) * 8.38) }; },
  tourne(p) { const q = p * .735 % 1; return { ex: q < .5 ? Math.cos(q * 12.57) : 1, saut: q < .5 ? Math.sin(q * 6.28) * .16 : 0, a: q < .5 ? 0 : .08 * Math.sin(q * 25), ey: 1 + .05 * Math.cos(p * 9.2) }; },
  charge: (p, d) => ({ ey: 1 - .13 * T.c, a: (Math.random() - .5) * .035 * T.c, dx: (Math.random() - .5) * .03 * T.c })
};
function anime(d) {
  if (!d.g) return;
  const { saut = 0, ey = 1, ex = 1, a = 0, b = 0, dx = 0 } = MOUVS[d.mouv](d.ph, d), { L, g, c, haut, bas } = d, n = c.width, pied = L * 1.56, h = a || b ? Math.ceil(L / 14) : bas - haut, k = d.amp;
  const vu = [saut, ey, ex, a, b && d.ph, dx, k].join();
  if (vu === d.vu) return;
  d.vu = vu;
  const plie = y => { const u = Math.max(0, (pied - y) / L); return L * k * (dx + a * u * u + b * Math.sin(d.ph * 4.6 - 3 * u) * u); };
  const sy = 1 + (ey - 1) * k, sx = (Math.abs(ex) < .1 ? .1 : ex) / Math.sqrt(sy);
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, n, n);
  for (let y = haut; y < bas; y += h) {
    const x = plie(y), pente = (plie(y + h) - x) / h / sy, v = pied - saut * k * L - (pied - y) * sy, m = Math.min(h + 1, n - y);
    g.setTransform(sx, 0, pente, 1, n / 2 + x - pente * v, 0);
    g.drawImage(d.a, 0, y, n, m, -n / 2, v, n, m * sy);
  }
}

// Une seule boucle anime tout, jusqu'au prochain écran ; les personnages, 30 fois par seconde, ou un peu moins si l'iPad peine
const PAS = 24;
function scene() {
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.className = 'toile'; c.width = app.offsetWidth; c.height = app.offsetHeight; app.append(c);
  const moi = T = { p: [], troupe: [], c: 0, boucle: null, sons: [], pas: PAS }, ox = (c.width - 1180) / 2, oy = (c.height - 820) / 2;
  let t0 = performance.now(), n = 0, somme = 0, lent = 0, juge = 0;
  // Si l'iPad peine pendant 2 secondes, on dessine un peu moins souvent ; si ça ne change rien, on revient. Le temps et le son, eux, ne bougent jamais
  const allege = ms => {
    somme += Math.min(ms, 100);
    if (++n < 60) return;
    const m = somme / n;
    n = somme = 0;
    if (lent && !juge) { juge = 1; if (m > lent * .9) moi.pas = PAS; }
    if (!lent && m > 28) { lent = m; moi.pas = borne(1.5 * m, 45, 70); }
  };
  requestAnimationFrame(function f(t) {
    if (!c.isConnected) { moi.sons.forEach(o => { try { o.stop(); } catch {} }); moi.fin?.(); if (T === moi) T = null; return; }
    const ms = Math.max(0, t - t0), dt = Math.min(.04, ms / 1000);
    t0 = t; allege(ms);
    if (moi.sale) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); }
    moi.sale = moi.occupe = 0;
    moi.boucle?.(dt, t / 1000, g, ox, oy);
    for (const p of moi.p.splice(0)) {
      p.t += dt;
      if (p.t >= p.d) { p.fin?.(); continue; }
      moi.p.push(p);
      if (p.t < 0) continue;
      p.vy += p.g * dt; p.vx *= 1 - p.f * dt; p.vy *= 1 - p.f * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      if (p.sol && p.y > p.sol && p.vy > 0) { p.y = p.sol; p.vy *= -.42; p.vx *= .6; }
      moi.sale = 1; g.save(); g.setTransform(1, 0, 0, 1, ox, oy); DESSINE[p.k](g, p, 1 - p.t / p.d); g.restore();
    }
    for (const d of moi.troupe) {
      d.ph += dt;
      // Quand tout va bien, jamais sur la même image que le modèle de la piste
      if (t - (d.t || 0) < moi.pas || moi.occupe && ms < 20) continue;
      d.t = t; anime(d);
    }
    requestAnimationFrame(f);
  });
  return T;
}

/* Sons */
function note(f, quand = 0, dur = .25, vol = .12, vers = 0, onde) {
  try {
    audio();
    if (S.muet) return;
    const o = ton(f, son.currentTime + quand, dur, vol, onde, vers);
    T?.sons.push(o);
  } catch {}
}
const AIR = [587, 0, 740, 587, 880, 0, 740, 587, 659, 0, 784, 659, 988, 0, 784, 659, 587, 740, 880, 1175, 988, 880, 784, 740, 659, 740, 784, 659, 587, 0, 587, 0];
function musique() {
  for (let k = 0; k < 2; k++) AIR.forEach((f, i) => {
    const t = .35 + (k * AIR.length + i) * .17;
    if (f) note(f, t, .2, .09);
    if (i % 2 === 0) note(i % 4 ? 220 : [147, 165, 147, 110][i >> 3], t, .16, .1);
  });
}

/* 1. La charge : garder le doigt appuyé */
const FORCES = [['Étincelle', '#8FE3FF'], ['Éclair', '#C6A2FF'], ['Tempête', '#FFA25C'], ['Tonnerre de crabe !', '#FFE27A']];
let F;
function fete(f) {
  F = f;
  const n = F.force = f.pts >= 240 ? 4 : f.pts >= 120 ? 3 : f.pts >= 60 ? 2 : 1, im = new Image();
  im.src = src('t_' + ACTIVITES[f.a].type);
  montrer(`<div id="pont" class="abs" style="background-image:url(${src('bg_mer')}),${flou(src('bg_mer'))}"></div><div id="nuit" class="abs"></div><div id="sc" class="scene">
  <span id="aura" class="abs"></span><span id="halo" class="abs"></span>
  <span id="hero" class="abs perso" style="left:400px;top:318px;width:380px;height:380px">${img('garde' + S.av, 380)}</span>
  <div id="tit" class="abs col"><span class="f titre">Garde le doigt appuyé !</span></div>
  <div id="bas" class="abs"><div id="force" class="f titre" style="font-size:36px;--o:3px">Fais monter l’énergie</div><div class="jauge" style="height:30px"><i id="jch" style="width:0"></i></div></div>
  </div><button id="charge" class="abs" aria-label="Garde le doigt appuyé pour charger l’énergie"></button>`);
  const t = scene(), b = $('#charge'), sc = $('#sc'), dur = 1.5 + n * .5;
  let tient = false, niv = 0, son1 = 0;
  vivant($('#hero'), 'charge').then(d => t.hero = d);
  b.onpointerdown = () => { tient = true; t.c += .16; }; // en tapotant, ça monte aussi
  b.onpointerup = b.onpointercancel = b.onpointerleave = b.onblur = () => { tient = false; };
  b.oncontextmenu = e => e.preventDefault();
  b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tient = true; } };
  b.onkeyup = () => { tient = false; };
  b.onclick = e => { if (!e.detail) t.c += .34; };
  t.boucle = (dt, s, g, ox, oy) => {
    t.c = Math.max(0, t.c + (tient ? dt / dur : -dt * .1));
    const c = t.c, [nom, coul] = FORCES[Math.min(n - 1, Math.floor(c * n))];
    sc.style.setProperty('--c', c); sc.style.setProperty('--coul', coul); $('#nuit').style.opacity = .3 + c * .5;
    for (const v of ['--sx', '--sy']) sc.style.setProperty(v, (tient ? (Math.random() - .5) * 16 * c * c : 0) + 'px');
    $('#jch').style.width = Math.min(100, c * 100) + '%';
    if (tient) {
      for (let i = 0; i < 1 + c * n; i++) { const a = Math.random() * 6.28, r = 330 + Math.random() * 180; seme('etincelle', 590 + Math.cos(a) * r, 500 + Math.sin(a) * r, { vx: -Math.cos(a) * r * 2, vy: -Math.sin(a) * r * 2, d: .45, c: coul, s: 3 + 3 * c }); }
      if (s - son1 > .11) { son1 = s; note(150 + 620 * c, 0, .14, .08); }
    }
    const a = s * (1.6 + 5 * c), r = 270 - 190 * c, w = 84 - 34 * c;
    t.sale = 1;
    if (im.complete) g.drawImage(im, ox + 590 + Math.cos(a) * r - w / 2, oy + 500 + Math.sin(a) * r * .75 - w / 2, w, w);
    const v = Math.floor(c * n);
    if (c > 0 && $('#force').textContent !== nom) $('#force').textContent = nom;
    if (v > niv && v < n) { niv = v; seme('onde', 590, 500, { s: 330, d: .5, c: coul }); note(392 * 2 ** (v / 4), 0, .4, .16); }
    if (c >= 1) boum();
  };
}

/* 2. L'explosion, puis l'équipage en fête */
function boum() {
  const t = T, n = F.force, bravo = F.bravo, h = t.hero, xp = F.av.xp;
  if (!$('#charge')) return;
  t.boucle = null; t.c = 1;
  $('#charge').remove(); $('#bas').remove(); $('#aura').remove(); $('#halo').remove();
  $('#nuit').style.cssText = `transition:opacity .8s;opacity:${bravo.length ? .85 : 0}`;
  for (const v of ['--sx', '--sy']) $('#sc').style.setProperty(v, '0px');
  app.insertAdjacentHTML('beforeend', '<div id="eclair" class="abs"></div>');
  $('#eclair').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 650, easing: 'ease-out' }).onfinish = () => $('#eclair')?.remove();
  $('#sc').animate(Array.from({ length: 9 }, (_, i) => ({ transform: i === 8 ? 'none' : `translate(${(i % 2 ? 1 : -1) * (14 - i)}px,${(i % 3 - 1) * 10}px)` })), 480);
  note(170, 0, .7, .3, 38); note(523, .05, .4, .1, 1046);
  for (let i = 0; i < n; i++) seme('onde', 590, 500, { s: 360 + 170 * i, d: .6 + .15 * i, t: -.1 * i, c: FORCES[i][1] });
  gerbe('etincelle', 590, 500, 50 * n, 900, { d: 1, g: 300, f: 1.5, s: 5 }, FORCES.slice(0, n).map(x => x[1]));
  gerbe('confetti', 590, 430, 45 * n, 1000, { d: 3.2, g: 420, f: 1.8, s: 8, vr: 5 });
  if (h) h.mouv = 'saut', h.ph = 0;
  // L'équipage : le compagnon d'abord, puis les créatures les plus entraînées
  const amis = Object.keys(xp).sort((a, b) => (b === S.ami) - (a === S.ami) || xp[b] - xp[a]).slice(0, 4);
  $('#tit').innerHTML = `<span class="f titre pop">${bravo.length ? bravo[0][0] : amis.length ? 'L’équipage fait la fête !' : 'Quelle énergie !'}</span><div class="row pop bravos">${bravo.map((b, i) => i || b[1] !== b[0].replace(' !', '') ? `<span class="pan f">${b[1]}</span>` : '').join('')}</div>`;
  const place = (html, cx, sol, w, avant) => { const e = document.createElement('span'); e.className = 'abs perso danseur'; e.style.cssText = `left:${cx - w / 2}px;top:${sol - w}px;width:${w}px;height:${w}px`; e.innerHTML = html; $('#hero')[avant ? 'after' : 'before'](e); return e; };
  const venus = [...(S.duels.includes(0) ? [[place(img('rouille', 330), 130, 640, 330), 0]] : []),
    ...amis.map((id, i) => { const [x, y, w, av] = [[250, 716, 235, 1], [880, 716, 235, 1], [400, 612, 190], [765, 600, 190]][i]; return [place(perso(id, stade(xp[id]), w), x, y, w, av), i + 1]; }), [place(img('pincette', 190), 1080, 730, 190, 1), 6]];
  const vu = () => t === T && $('#sc'), DANSES = ['danse', 'saut', 'vague', 'tourne', 'danse', 'saut'];
  venus.forEach(async ([e, i]) => {
    const gauche = e.offsetLeft < 500, pince = i === 6, dt = 350 + i * 130;
    const a = e.animate([{ transform: `translateX(${gauche ? -760 : 760}px)` }, { transform: 'none' }], { duration: 900, delay: dt, easing: 'cubic-bezier(.3,.6,.5,1)', fill: 'backwards' });
    const d = await vivant(e, 'court'); d.sens = gauche ? 1 : -1; d.base = i;
    await a.finished.catch(() => {});
    if (!vu()) return;
    d.mouv = pince ? 'repos' : 'saut'; d.ph = 0;
    for (let k = 0; k < 8; k++) seme('rond', e.offsetLeft + e.offsetWidth * (.2 + Math.random() * .6), e.offsetTop + e.offsetHeight - 8, { vx: (Math.random() - .5) * 160, vy: -30, d: .5, c: '#F3DDB4', s: 9, gros: 1 });
    note(220 + 60 * i, 0, .12, .1, 120);
    if (pince) dit('Moi, danser ? Jamais. J’ai ma fierté.');
    e.onclick = () => { d.mouv = 'saut'; d.ph = 0; gerbe('etincelle', e.offsetLeft + e.offsetWidth / 2, e.offsetTop + e.offsetHeight / 2, 24, 420, { d: .7, g: 200, s: 5 }, ['#FFE27A', '#FFF6DE']); bip([659, 988]); if (pince) dit('Touche pas la carapace !'); };
  });
  const dit = m => { $('#mot')?.remove(); $('#sc').insertAdjacentHTML('beforeend', `<div id="mot" class="abs bulle pop" data-de="img[src*=pincette]" style="right:14px;top:438px;width:214px;font-size:16px">${m}</div>`); queues(); setTimeout(queues, 520); };
  let pas = 0;
  const tempo = () => {
    if (!vu()) return;
    pas++;
    for (const d of t.troupe) if (d.mouv !== 'court' && d.base !== 6) d.mouv = DANSES[(pas + (d.base ?? 3)) % 6];
    setTimeout(tempo, 1360);
  };
  setTimeout(tempo, 2100);
  setTimeout(() => { if (!vu()) return; const d = t.troupe.find(d => d.base === 6); if (d) d.mouv = 'danse', d.amp = .75; dit('Je ne danse pas. J’ai une crampe. En rythme.'); }, 4600);
  if (bravo.length) for (let i = 0; i < 7 + 3 * bravo.length; i++) fusee(130 + Math.random() * 920, 110 + Math.random() * 230, .5 + i * .55);
  musique();
  setTimeout(() => vu() && $('#sc').insertAdjacentHTML('beforeend', `<button class="btn abs pop" style="left:480px;bottom:22px;width:220px" onclick="energie(F)">Continuer</button>`), 1500);
}

/* 3. La cagnotte : compteur, pluie de pièces, voyage du bateau, boosters qui tombent du ciel */
function energie({ av, ap, pts, ev, bravo }) {
  const fini = S.boss >= NB_BOSS, o0 = partBooster(av), o1 = partBooster(ap);
  const c0 = av.part, c1 = ap.part, nb = Math.min(7, boostersPrets(ap)), nm = Math.max(0, minisPrets(ap) - minisPrets(av));
  const p0 = fini ? o0 : c0, p1 = fini ? o1 : c1, x = p => 50 + 610 * p;
  const ami = S.ami in ap.xp ? perso(S.ami, stade(ap.xp[S.ami]), 116) : img('pincette', 116);
  const jauge = (t, a, id, c) => `<div class="col" style="flex:1;gap:8px"><b style="font-size:20px">${t}</b><div class="jauge" style="height:28px"><i id="${id}" class="${c}" style="width:${100 * a}%;transition:width 1.6s ease-in-out"></i></div></div>`;
  const roule = [...String(pts)].map((c, i) => `<span class="rl"><i style="--n:${calme ? 0 : 10 + 10 * i + +c};transition-delay:${i * .15}s">${calme ? c : Array.from({ length: 11 + 10 * i + +c }, (_, k) => `<b>${k % 10}</b>`).join('')}</i></span>`).join('');
  montrer(`<img class="abs" src="${src('bg_large')}" alt="" style="width:100%;height:100%;object-fit:cover"><div class="scene">
  <div class="abs" style="right:30px;top:${fini ? 300 : 250}px">${fini ? paquet(180) : `<div class="flotte">${img('balise', 300)}</div>`}</div>
  <div id="bat" class="abs" style="left:0;top:270px;transform:translateX(${x(p0)}px);transition:transform 1.7s ease-in-out"><div class="flotte"><div class="roulis" style="position:relative;width:300px;height:300px">${img('bateau', 300)}<span class="abs" style="left:22px;top:92px">${ami}</span></div></div></div>
  <div class="abs f gros" style="left:0;right:0;top:34px;text-align:center"><span class="vh">+${pts}</span><span id="cpt" class="row" aria-hidden="true">+${roule}</span><div style="font-size:30px">points d’énergie</div></div>
  <div id="tombe"></div>
  ${calme && bravo.length ? `<div class="abs row bravos" style="left:0;right:0;top:190px">${bravo.map(b => `<span class="pan f">${b[2] || b[0]}</span>`).join('')}</div>` : ''}
  </div><div id="tirelire" class="abs carte row" style="left:28px;right:28px;bottom:28px;padding:20px 26px 24px;gap:34px">${fini ? '' : jauge(ap.bloque ? barre() : `Vers le chapitre ${ap.ouverts + 1}`, c0, 'jc', 'rouge')}<div class="col" style="flex:1;gap:8px"><b style="font-size:20px">${nm ? `${aOuvrir(nm, boostersPrets(ap))} gagné${s_(nm + nb)} !` : nb > 1 ? `${nb} boosters gagnés !` : nb ? 'Booster gagné !' : avantPaquet(ap.total)}</b>${barreBooster(o0, { h: 28, gros: 22, id: 'jo' })}</div><button class="btn" style="flex:none" onclick="surprises(EV,${pts})">Continuer</button></div>${derniere() ? '<button class="btn sec abs" style="left:28px;top:28px;height:58px;font-size:18px" onclick="oups()">Oups, je me suis trompée</button>' : ''}`);
  EV = ev;
  const bat = $('#bat'), vu = () => bat.isConnected;
  const arrive = () => {
    bat.style.transform = `translateX(${x(p1)}px)`;
    if ($('#jc')) $('#jc').style.width = 100 * c1 + '%';
    if ($('#jo')) {
      $('#jo').style.width = 100 * o1 + '%';
      $('#jo').closest('.quarts').querySelectorAll(':scope > span').forEach((s, i) => { s.style.transitionDelay = calme ? '0s' : `${.4 * i}s`; s.classList.toggle('ok', o1 >= (i + 1) / 4); });
    }
  };
  if (calme) return arrive();
  scene();
  const sol = $('#tirelire').offsetTop - (app.offsetHeight - 820) / 2 - 12, n = Math.min(130, 20 + Math.round(pts / 2));
  for (let i = 0; i < n; i++) seme('piece', 60 + Math.random() * 1060, -40, { vx: (Math.random() - .5) * 90, vy: 200 + Math.random() * 200, g: 900, d: 2.6, t: -Math.random() * 1.7, s: 13 + Math.random() * 9, vr: 5 + Math.random() * 6, sol });
  for (let i = 0; i < 16; i++) note(hasard([1319, 1568, 1760, 2093]), .5 + i * .11, .12, .05);
  requestAnimationFrame(() => requestAnimationFrame(() => $('#cpt')?.classList.add('va')));
  bip([392, 440, 494, 523, 587, 659, 698, 784, 880, 988]);
  setTimeout(() => {
    if (!vu()) return;
    arrive();
    const t1 = performance.now(), r = () => { const m = new DOMMatrix(getComputedStyle(bat).transform).m41; for (let i = 0; i < 2; i++) seme('rond', m + 40 + Math.random() * 60, 545, { vx: -120 - Math.random() * 120, vy: -60 - Math.random() * 150, g: 420, d: .7, c: hasard(['#F4FBEF', '#BFE6E0']), s: 4 + Math.random() * 6 }); };
    T.boucle = () => { if (performance.now() - t1 < 1500 && p1 > p0) r(); };
  }, 1000);
  setTimeout(() => {
    if (!vu()) return;
    gerbe('confetti', x(p1) + 160, 380, 70, 800, { d: 2.4, g: 420, f: 1.8, s: 7, vr: 5 });
    if (p1 >= 1) bip([523, 659, 784, 1047]);
  }, 2700);
  for (let i = 0; i < nb; i++) setTimeout(() => {
    if (!vu()) return;
    const cx = 590 + (i - (nb - 1) / 2) * 120, e = document.createElement('span');
    e.className = 'abs flottant'; e.style.cssText = `left:${cx - 50}px;top:${sol - 168 + i % 2 * 14}px;--i:${i}`; e.innerHTML = `<span>${paquet(100)}</span>`;
    $('#tombe').append(e);
    e.animate([{ transform: `translateY(-760px) rotate(${i % 2 ? 40 : -40}deg)`, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'translateY(26px) scale(1.12,.86)', offset: .55, easing: 'ease-out' }, { transform: 'translateY(-34px) scale(.95,1.06)', offset: .78, easing: 'ease-in' }, { transform: 'none' }], 900);
    setTimeout(() => { if (vu()) { gerbe('rond', cx, sol - 30, 22, 380, { d: .7, g: 700, s: 6 }, ['#F4FBEF', '#BFE6E0', '#7FC7CE']); note(130, 0, .25, .2, 60); note(784 * 2 ** (i / 7), .05, .25, .1); } }, 490);
  }, 2400 + i * 260);
}
