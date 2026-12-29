/* ---------- Les défis vivants : le décor réagit, le boss se bat ---------- */
// Ce que fait chaque geste : attaquer, esquiver ou sauter ; les autres font avancer
const FAIT = { fente: 'att', touche: 'att', drapeau: 'att', baisse: 'esq', penche: 'esq', virage: 'esq', saut: 'saut', pierres: 'saut', bonds: 'saut', etoile: 'saut', enjambe: 'saut', crepe: 'saut' };
// Par île : ce qui vole dans l'air, couleurs, vitesse de chute, et le projectile du boss
const AIR_ILE = {
  acier: ['feuille', ['#D9662E', '#F2A33A', '#B8452E'], 60, '#D9E0E8'], air: ['feuille', ['#E9D5FF', '#C9A8FF', '#FFFFFF'], 30, '#D8C4F5'], eau: ['rond', ['#BFF1F4', '#FFFFFF'], -60, '#58C4D8'], plante: ['feuille', ['#9CC46A', '#5E9A4A', '#FFE27A'], 50, '#7FB24E'],
  feu: ['etincelle', ['#FFC04A', '#FF7B3B'], -150, '#F2743A'], foudre: ['etincelle', ['#FFF3A8', '#FFDE5A'], -40, '#FFD84A'], roche: ['rond', ['#D8C7B0', '#B8A48C'], -14, '#A98F78'], lune: ['etoile', ['#FFF0B0', '#D9CCFF'], 22, '#B7A4F0']
};
DESSINE.feuille = (g, p, a) => { g.globalAlpha = Math.min(1, a * 3); g.translate(p.x + 14 * Math.sin(p.t * 3 + p.r), p.y); g.rotate(p.r + p.t * 2); g.fillStyle = p.c; g.beginPath(); g.ellipse(0, 0, p.s * 1.5, p.s * .7, 0, 0, 7); g.fill(); };
DESSINE.etoile = (g, p, a) => { g.globalAlpha = Math.min(1, a * 2); g.translate(p.x, p.y); g.rotate(p.r + p.t); g.fillStyle = p.c; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? p.s * .45 : p.s, b = i * Math.PI / 5; g.lineTo(r * Math.sin(b), -r * Math.cos(b)); } g.fill(); };
DESSINE.boule = (g, p) => {
  for (let i = 3; i >= 0; i--) { g.globalAlpha = i ? .3 - i * .07 : 1; g.fillStyle = p.c; g.beginPath(); g.arc(p.x - p.vx * .035 * i, p.y - p.vy * .035 * i, p.s * (1 - i * .16), 0, 7); g.fill(); }
  g.strokeStyle = '#3B2436'; g.lineWidth = 4; g.beginPath(); g.arc(p.x, p.y, p.s, 0, 7); g.stroke(); g.fillStyle = '#FFFFFF90'; g.beginPath(); g.arc(p.x - p.s * .3, p.y - p.s * .35, p.s * .25, 0, 7); g.fill();
};
Object.assign(MOUVS, {
  touche: (p, d) => { const k = cloche(p, d); return { dx: .16 * k, a: .3 * k, ey: 1 - .06 * k }; },
  lance: (p, d) => { const k = cloche(p, d); return { dx: -.14 * k, a: -.24 * k, ey: 1 + .1 * k }; },
  nargue: p => ({ saut: Math.abs(Math.sin(p * 5)) * .07, a: .09 * Math.sin(p * 5) }),
  souffle: p => ({ ey: 1 + .07 * Math.sin(p * 7), a: -.05 }),
  vacille: p => ({ a: .13 * Math.sin(p * 2.4), b: .05, ey: .97 })
});
const HEROS = 590, SOL = 700, BOSS_X = 1030, BOSS_Y = 530;
const plusTard = (s, fin) => seme('rond', 0, 0, { s: 0, d: s, fin });
const PIQUE = {
  debut: ['Deux minutes trente ? Je peux tenir deux ans.', 'Je t’attendais. J’ai même mis mon plus beau bouclier.', 'Commence. Je te regarde. De haut.'],
  att: ['Raté ! … Non. Pas raté.', 'Hé, doucement !', 'Mon bouclier est neuf !', 'Ça, c’était un coup de chance.', 'Aïe. Je veux dire : pfff.'],
  esq: ['Attrape !', 'Et celle-là ?', 'Baisse-toi, ça vole !', 'Quoi ? Encore raté ?'],
  saut: ['Et hop, dans les pieds !', 'Saute, si tu peux.', 'Attention, ça roule !', 'Comment tu fais ça ?'],
  autre: ['Tu fais quoi, là ? Ça a l’air bien.', 'Je me repose. C’est une ruse.', 'Continue, je n’ai pas peur. Pas trop.', 'Tu ne t’arrêtes jamais ?'],
  fatigue: ['Une seconde… je refais mon lacet.', 'Je n’ai pas soif. C’est mon bouclier qui a soif.', 'On avait dit… combien de temps ?', 'Tu n’es même pas décoiffée. C’est vexant.'],
  fin: ['Mon bouclier fait « crac ». Il ne faisait pas « crac ».', 'Bon. On dit match nul ?', 'Je vois des étoiles. Elles t’applaudissent.']
};
const COURAGE = { moitie: ['La moitié ! On ne s’arrête pas là.', 'Déjà un tour ! J’ai à peine transpiré.', 'Mi-chemin. Je garde ta place.'], fin: ['Dernière ligne droite !', 'Encore un peu ! Je te suis.', 'On y est presque. Presque presque.'] };
// Une bulle à la fois, au-dessus de celui qui parle
function bavarde(qui, t) {
  const e = $('#bavarde');
  if (!e || e.dataset.t > performance.now()) return;
  e.dataset.t = performance.now() + 2600; e.dataset.de = qui === 'boss' ? '#boss img' : '#hero img';
  e.style.cssText = qui === 'boss' ? 'right:20px;bottom:436px;width:236px' : 'left:750px;bottom:430px;width:216px';
  e.textContent = t; queues();
  if (!calme) e.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], 220);
  clearTimeout(bavarde.t); bavarde.t = setTimeout(() => { if (e.isConnected) e.style.display = 'none'; }, 3000);
}
const bougeBoss = (m, per = 1) => { const b = X.b; if (b?.g && !calme) { Object.assign(b, { mouv: m, per, ph: 0 }); b.fin = performance.now() + per * 1000; } };
function secoue(n = 5) {
  if (!calme) $('#fond')?.animate([{ transform: 'none' }, { transform: `translate(${n}px,${-n}px) scale(1.02)` }, { transform: `translate(${-n}px,${n / 2}px) scale(1.02)` }, { transform: 'none' }], 260);
}
// Le boss encaisse : étincelles, recul, et le bouclier se fend petit à petit
function encaisse() {
  bougeBoss('touche', .8); secoue(6);
  gerbe('etincelle', BOSS_X - 70, BOSS_Y, 26, 420, { d: .6, g: 500, f: 1.5, s: 5 }, ['#FFF6DE', '#FFDE6B', '#FFFFFF']);
  seme('onde', BOSS_X - 70, BOSS_Y, { s: 70, d: .3, c: '#FFF6DE' }); note(180, 0, .16, .14, 90);
}
// À chaque répétition : le décor suit le geste, et le boss aussi
function reagit(geste, dernier) {
  if (X.test >= 0 || calme) return;
  const f = FAIT[geste], b = X.b, [, coul, , balle] = AIR_ILE[X.d.type];
  if (f === 'att') {
    plusTard(.55, () => {
      for (let i = 0; i < 9; i++) seme('etincelle', HEROS + 150, 505 + (Math.random() - .5) * 34, { vx: 700 + Math.random() * 500, vy: (Math.random() - .5) * 120, d: b ? .3 : .45, f: 1, s: 4, c: hasard(['#FFF6DE', '#FFDE6B', '#BFE9FF']) });
      note(1400, 0, .09, .05, 2400);
    });
    if (b) plusTard(.75, encaisse);
  }
  if (f === 'esq' && b) {
    bougeBoss('lance', .7);
    plusTard(.3, () => { seme('boule', BOSS_X - 90, 420, { vx: -900, vy: -40, d: 1.4, s: 24, c: balle }); note(500, 0, .35, .07, 160); });
  }
  if (f === 'saut') {
    if (b) { bougeBoss('lance', .6); seme('boule', BOSS_X - 60, SOL - 22, { vx: -(BOSS_X - 60 - HEROS) / .5, d: 1.3, s: 20, c: balle }); }
    plusTard(.85, () => {
      secoue(3);
      for (let i = 0; i < 14; i++) seme('rond', HEROS + (Math.random() - .5) * 130, SOL, { vx: (Math.random() - .5) * 340, vy: -40 - Math.random() * 90, f: 2, d: .7, s: 9, gros: 1, c: '#F3E0B8' });
      gerbe('feuille', HEROS, SOL - 10, 10, 380, { g: 260, f: 1.4, d: 1.5, s: 7 }, coul);
    });
  }
  if (!f) plusTard(.5, () => gerbe('etoile', HEROS, 400, 7, 260, { g: 60, f: 1.2, d: 1.1, s: 8 }, ['#FFDE6B', '#FFF6DE']));
  if (b && (dernier || Math.random() < .3)) plusTard(1, () => bavarde('boss', hasard(PIQUE[f || 'autre'])));
}
// À chaque instant : l'air de l'île, la poussière des pas, la fatigue du boss, la fin qui approche
function vitDefi(dt) {
  if (X.test >= 0) return;
  const reste = X.total - X.fait, u = X.fait / X.total, b = X.b, [k, coul, chute] = AIR_ILE[X.d.type], [type, , , , mouv] = X.et[X.e] || [], actif = X.t > 0 && !X.gel, m = performance.now();
  if (amb) amb.vite = reste < 10 ? .74 : 1;
  $('#djt')?.classList.toggle('presse', reste < 10);
  if (!calme && !X.gel) {
    if (Math.random() < dt * (actif ? 7 : 3)) seme(k, Math.random() * 1300 - 60, chute > 0 ? 60 + Math.random() * 200 : 520 + Math.random() * 200, { vx: -30 - Math.random() * 40, vy: chute * (.6 + Math.random() * .8), d: 4, s: k === 'etincelle' ? 3.5 : 5 + Math.random() * 4, c: hasard(coul) });
    if (actif && type === 'd' && /court|marche|danse/.test(mouv) && (X.pas = (X.pas || 0) - dt) < 0) { X.pas = mouv === 'court' ? .29 : .6; for (let i = 0; i < 4; i++) seme('rond', HEROS + (Math.random() - .5) * 110, SOL, { vx: (Math.random() - .5) * 160, vy: -20 - Math.random() * 40, f: 2, d: .55, s: 7, gros: 1, c: '#F3E0B8' }); }
  }
  for (const [i, s] of [[.5, 'moitie'], [.84, 'fin']]) if (u > i && !(X.dit_ ||= {})[s] && X.t > -4) { X.dit_[s] = 1; bavarde('ami', hasard(COURAGE[s])); if (X.p && !calme) criAmi(X.h); }
  if (!X.boss) return;
  const n = Math.min(4, Math.floor(u * 5));
  if (n !== X.fente) { X.fente = n; const e = $('#defi-ecus svg:not(.casse):has(+ .casse), #defi-ecus svg:not(.casse):last-child'); if (e) fissure(e, n); if (n) note(900, 0, .08, .08, 300); }
  if (!b) return;
  if (m > (b.fin || 0)) b.mouv = calme ? 'repos' : u > .8 ? 'vacille' : u > .5 ? 'souffle' : actif && type === 'd' ? 'nargue' : 'repos';
  if (u > .5 && !calme && Math.random() < dt * 3) seme('rond', BOSS_X + (Math.random() - .5) * 120, BOSS_Y - 70, { vx: (Math.random() - .5) * 90, vy: -90, g: 420, d: .7, s: 5, c: '#9FE3F2' });
  if ((X.parle_ = (X.parle_ ?? 3) - dt) < 0) { X.parle_ = 9 + Math.random() * 5; bavarde('boss', hasard(PIQUE[X.fait < 12 ? 'debut' : u > .8 ? 'fin' : u > .5 ? 'fatigue' : 'autre'])); }
}
const FENTES = ['M21 4l-4 10 6 6', 'M23 20l-7 8 4 5', 'M16 28l-8-3M23 20l10-4', 'M20 33l3 9M17 14l-10-3'];
const fissure = (e, n) => { e.querySelector('.fend')?.remove(); if (n) e.insertAdjacentHTML('beforeend', `<path class="fend" d="${FENTES.slice(0, n).join('')}" fill="none" stroke="#3B2436" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round"/>`); };
