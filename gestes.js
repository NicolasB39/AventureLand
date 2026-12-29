/* ---------- Les gestes : un petit modèle montre chaque position ---------- */
// Pose : buste, puis angles « bras, avant-bras » devant et derrière, « cuisse, jambe » devant et derrière
// 0 = vers le bas, 90 = vers l'avant (ou la droite), 180 = vers le haut
// h : saut, x : déplacement, m : miroir, k : dos courbé, p et q : pied devant et derrière sur la pointe, e : épée, s : revient au début d'un coup, sans glisser
const posture = (l, a, c, o) => ({ l, a: a.split(' ').map(Number), c: c.split(' ').map(Number), h: 0, x: 0, m: 1, k: 0, p: 0, q: 0, ...o });
const GARDE = posture(0, '35 100 -70 -165', '42 -2 -42 2'), FENTE = posture(4, '90 90 -62 -62', '78 0 -54 -54', { x: 30 });
const DEBOUT = posture(0, '8 14 -6 4', '3 0 -3 0'), FACE = posture(0, '14 8 -14 -8', '5 1 -5 -1'), ACCROUPIE = posture(28, '70 80 60 70', '105 -35 95 -40'), PRET = posture(18, '-30 -20 -40 -30', '48 -30 44 -34');
const foulee = (g, d, o) => [posture(g, d, '34 4 -26 -40', o), posture(g, d.split(' ').slice(2).concat(d.split(' ').slice(0, 2)).join(' '), '-26 -40 34 4', o)];
const G = {
  avance: { e: 1, p: [GARDE, { ...GARDE, c: [56, 10, -46, -2], x: 5, p: 0 }, { ...GARDE, x: 16 }, { ...GARDE, x: 16 }, { ...GARDE, c: [46, 2, -56, -10], x: 11 }, GARDE], t: .5, dit: 'Plie les genoux, épée devant. Fais des petits pas en avant, puis en arrière.' },
  avanceV: { e: 1, p: [GARDE, { ...GARDE, c: [56, 10, -46, -2], x: 5 }, { ...GARDE, x: 16 }, { ...GARDE, c: [46, 2, -56, -10], x: 11 }], t: .28, dit: 'Plie les genoux, épée devant. Des petits pas rapides en avant, puis en arrière.' },
  garde: { e: 1, p: [GARDE, { ...GARDE, c: [46, -6, -46, 6] }], t: 1, dit: 'Un pied devant, un pied derrière. Plie les genoux, dos droit, épée devant toi.' },
  petitspas: { e: 1, p: [{ ...GARDE, c: [58, -14, -42, 2] }, { ...GARDE, c: [42, -2, -58, 14] }], t: .3, dit: 'Plie les genoux, épée devant. Soulève un pied, puis l’autre, sans bouger de place.' },
  fente: { e: 1, p: [GARDE, { ...GARDE, a: [90, 90, -70, -165] }, FENTE, FENTE], t: .6, dit: 'Tends le bras et fais un grand pas en avant. Puis reviens. Change de jambe quand tu veux.' },
  salut: { e: 1, p: [{ ...DEBOUT, a: [8, 20, -6, -4], e: 60 }, { ...DEBOUT, a: [30, 165, -6, -4], e: 180 }, { ...DEBOUT, a: [30, 165, -6, -4], e: 180 }, { ...DEBOUT, a: [40, 45, -6, -4], e: 50 }], t: .8, dit: 'Debout, bien droite. Lève ton épée devant ton visage, puis abaisse-la.' },
  touche: { e: 1, p: [GARDE, { ...GARDE, a: [90, 90, -70, -165] }, { ...GARDE, a: [90, 90, -70, -165] }], t: .55, dit: 'Plie les genoux. Tends ton bras droit devant toi, puis replie-le.' },
  baisse: { p: [DEBOUT, ACCROUPIE, ACCROUPIE], t: .6, dit: 'Plie les genoux, comme pour t’asseoir. Puis remonte.' },
  reverence: { p: [DEBOUT, posture(70, '20 10 -80 -95', '8 0 -8 -4'), posture(70, '20 10 -80 -95', '8 0 -8 -4'), posture(0, '150 165 -30 -20', '3 0 -3 0')], t: .8, dit: 'Penche-toi en avant, puis redresse-toi, un bras en l’air.' },
  danse: { v: 'f', p: [posture(8, '130 165 -60 -120', '18 4 -10 -4'), posture(-8, '60 120 -130 -165', '10 4 -18 -4'), posture(5, '100 80 -100 -80', '24 -20 -6 0'), posture(-5, '100 130 -100 -130', '6 0 -24 20')], t: .45, dit: 'Bouge comme tu veux : les bras, les hanches, les pieds. Il n’y a pas de mauvais pas.' },
  statues: { v: 'f', p: [posture(8, '130 165 -60 -120', '18 4 -10 -4'), posture(-8, '60 120 -130 -165', '10 4 -18 -4'), posture(5, '100 80 -100 -80', '24 -20 -6 0'), posture(5, '100 80 -100 -80', '24 -20 -6 0'), posture(5, '100 80 -100 -80', '24 -20 -6 0'), posture(5, '100 80 -100 -80', '24 -20 -6 0')], t: .5, dit: 'Danse comme tu veux. Quand la voix dit « Statue ! », arrête-toi net et ne bouge plus, jusqu’à ce que la danse reprenne.' },
  court: { p: [posture(6, '50 130 -60 0', '80 -22 0 -14', { h: 3, q: 1 }), posture(6, '-60 0 50 130', '0 -14 80 -22', { h: 3, p: 1 })], t: .24, dit: 'Cours sans avancer. Lève bien les genoux.' },
  volant: { p: [posture(6, '65 95 60 90', '80 -22 0 -14', { h: 3, q: 1 }), posture(6, '65 95 60 90', '0 -14 80 -22', { h: 3, p: 1 })], t: .24, dit: 'Cours sans avancer, les deux mains sur ton volant.' },
  fil: { p: [posture(0, '88 92 -88 -92', '18 6 -14 -22'), posture(3, '80 84 -96 -100', '40 -10 -4 -4'), posture(0, '88 92 -88 -92', '-14 -22 18 6'), posture(-3, '96 100 -80 -84', '-4 -4 40 -10')], t: .6, dit: 'Imagine une ligne par terre. Marche dessus, bras écartés. Au bout, fais demi-tour.' },
  saut: { p: [DEBOUT, PRET, posture(0, '150 160 140 150', '12 0 6 -6', { h: 26, p: 1, q: 1 }), PRET], t: .42, dit: 'Pieds joints, plie les genoux, puis saute. Retombe en douceur.' },
  bonds: { p: [posture(3, '20 90 10 80', '20 -12 16 -14'), posture(0, '20 90 10 80', '4 0 0 -4', { h: 10, p: 1, q: 1 })], t: .25, dit: 'Pieds joints, fais de tout petits sauts, légers.' },
  pied: { v: 'f', p: [posture(1, '92 96 -92 -96', '4 0 -48 28'), posture(-1, '96 100 -88 -92', '4 0 -48 28')], t: .9, dit: 'Lève un pied, écarte les bras et regarde un point devant toi. Change de pied quand tu veux.' },
  piedE: { e: 1, v: 'f', p: [posture(1, '130 165 -92 -96', '4 0 -48 28', { e: 180 }), posture(-1, '134 168 -88 -92', '4 0 -48 28', { e: 180 })], t: .9, dit: 'Lève un pied et ton sabre, regarde un point devant toi. Change de pied quand tu veux.' },
  sioux: { e: 1, p: [posture(12, '35 100 -30 40', '66 10 -10 -58'), posture(12, '35 100 -30 40', '-10 -58 66 10')], t: 1, dit: 'Genoux pliés, avance tout doucement. Le but : ne faire aucun bruit.' },
  secoue: { v: 'f', p: [posture(3, '50 20 -60 -100', '14 -6 -6 0'), posture(-3, '60 100 -50 -20', '6 0 -14 6'), posture(2, '40 90 -40 -90', '22 -20 -6 0'), posture(-2, '70 40 -70 -40', '6 0 -22 20')], t: .14, dit: 'Secoue les jambes, les mains, les épaules. Comme un chien mouillé.' },
  tour: { v: 'f', p: [posture(0, '120 200 -120 -200', '5 -2 -5 2', { m: 1, p: 1, q: 1 }), posture(0, '120 200 -120 -200', '5 -2 -5 2', { m: -1, p: 1, q: 1 })], t: 1, dit: 'Bras arrondis au-dessus de la tête, tourne à petits pas. Tout doux.' },
  pointe: { v: 'f', p: [posture(0, '120 200 -120 -200', '3 0 -3 0'), posture(0, '120 200 -120 -200', '3 0 -3 0', { p: 1, q: 1 }), posture(0, '120 200 -120 -200', '3 0 -3 0', { p: 1, q: 1 }), posture(0, '120 200 -120 -200', '3 0 -3 0', { p: 1, q: 1 })], t: .8, dit: 'Monte sur la pointe des pieds, bras arrondis au-dessus de la tête. Repose-toi quand tu veux.' },
  nage: { p: [posture(22, '90 90 -60 -80', '16 -6 -10 -16'), posture(22, '160 165 -150 -140', '16 -6 -10 -16'), posture(22, '-60 -80 90 90', '16 -6 -10 -16'), posture(22, '-150 -140 160 165', '16 -6 -10 -16')], t: .4, dit: 'Fais tourner tes bras l’un après l’autre, comme à la piscine.' },
  poulpe: { v: 'f', p: [posture(5, '60 120 -110 -60', '18 -4 -18 4'), posture(0, '110 60 -60 -120', '18 -4 -18 4'), posture(-5, '140 90 -80 -140', '18 -4 -18 4'), posture(0, '80 140 -140 -90', '18 -4 -18 4')], t: .35, dit: 'Fais des vagues avec tes deux bras. Tout est mou.' },
  crabe: { v: 'f', p: [posture(0, '70 150 -70 -150', '46 -16 -46 16', { x: -18 }), posture(0, '70 150 -70 -150', '60 6 -40 10', { x: -6 }), posture(0, '70 150 -70 -150', '46 -16 -46 16', { x: 18 }), posture(0, '70 150 -70 -150', '40 -10 -60 -6', { x: 6 })], t: .4, dit: 'Genoux pliés, marche sur le côté : trois pas à droite, trois pas à gauche.' },
  genoux: { p: [posture(0, '40 110 -40 20', '92 0 -2 -2'), posture(0, '-40 20 40 110', '-2 -2 92 0')], t: .45, dit: 'Marche en levant les genoux aussi haut que ton ventre.' },
  enjambe: { d: 'racine', p: [posture(0, '30 60 -30 -10', '3 0 -3 0', { x: -34 }), posture(-3, '70 80 -50 -40', '96 10 -4 -4', { x: -30 }), posture(6, '50 60 -50 -30', '44 4 -36 -50', { x: 2 }), posture(3, '40 60 -40 -10', '0 0 80 -40', { x: 26 }), posture(0, '30 60 -30 -10', '3 0 -3 0', { x: 34, s: 1 })], t: .42, dit: 'Lève haut un genou et passe la jambe par-dessus. Puis l’autre.' },
  attrape: { v: 'f', p: [FACE, posture(5, '172 176 -30 -15', '4 0 -4 0', { p: 1, q: 1 }), posture(5, '172 176 -30 -15', '4 0 -4 0', { p: 1, q: 1 }), FACE, posture(-5, '30 15 -172 -176', '4 0 -4 0', { p: 1, q: 1 }), posture(-5, '30 15 -172 -176', '4 0 -4 0', { p: 1, q: 1 })], t: .45, dit: 'Monte sur la pointe des pieds et tends un bras, le plus haut possible. Puis l’autre.' },
  ours: { p: [posture(104, '20 4 -14 -20', '34 10 -6 -40'), posture(104, '-14 -20 20 4', '-6 -40 34 10')], t: .6, dit: 'Les mains et les pieds par terre, les fesses en l’air. Avance doucement.' },
  penche: { v: 'f', p: [posture(24, '165 172 -165 -172', '14 6 -14 -6'), posture(0, '172 178 -172 -178', '14 6 -14 -6'), posture(-24, '165 172 -165 -172', '14 6 -14 -6'), posture(0, '172 178 -172 -178', '14 6 -14 -6')], b: 1, t: .6, dit: 'Bras levés, penche-toi d’un côté, puis de l’autre.' },
  graine: { p: [posture(38, '60 90 50 80', '118 -48 110 -52', { k: 6 }), posture(38, '60 90 50 80', '118 -48 110 -52', { k: 6 }), DEBOUT, posture(-3, '170 176 165 170', '3 0 -3 0', { p: 1, q: 1 }), posture(-3, '170 176 165 170', '3 0 -3 0', { p: 1, q: 1 })], t: .75, dit: 'Accroupis-toi, toute petite. Puis remonte lentement, bras vers le ciel.' },
  pierres: { v: 'f', p: [posture(6, '80 90 -80 -90', '10 -4 -30 40', { x: 22 }), posture(0, '110 120 -110 -120', '24 10 -24 -10', { h: 18, p: 1, q: 1 }), posture(-6, '80 90 -80 -90', '30 -40 -10 4', { x: -22 }), posture(0, '110 120 -110 -120', '24 10 -24 -10', { h: 18, p: 1, q: 1 })], t: .36, dit: 'Saute sur le côté : tu pars d’un pied, tu arrives sur l’autre.' },
  marmite: { d: 'marmite', p: [posture(16, '50 70 40 60', '30 -10 -14 -22'), posture(20, '70 60 60 50', '34 -10 -10 -20'), posture(12, '65 95 55 85', '26 -8 -18 -24'), posture(8, '35 85 25 75', '22 -8 -20 -24')], t: .3, dit: 'Tiens une cuillère géante à deux mains, et fais de grands ronds.' },
  crepe: { p: [{ ...PRET, a: [45, 80, -30, -10] }, posture(0, '80 130 -30 -10', '10 0 4 -6', { h: 22, p: 1, q: 1 }), PRET], t: .42, dit: 'Tiens ta poêle. Lève-la d’un coup, et saute en même temps.' },
  etoile: { v: 'f', p: [posture(0, '30 -10 -30 10', '66 -42 -66 42'), posture(0, '30 -10 -30 10', '66 -42 -66 42'), posture(0, '125 128 -125 -128', '34 34 -34 -34', { h: 28, p: 1, q: 1 }), posture(0, '40 20 -40 -20', '40 -24 -40 24')], t: .42, dit: 'Plie les genoux, puis saute en ouvrant les bras et les jambes.' },
  virage: { v: 'f', p: [posture(18, '50 170 -20 -185', '26 -6 -26 6'), posture(-18, '20 185 -50 -170', '26 -6 -26 6')], t: .8, dit: 'Les mains sur le volant, penche-toi à droite, puis à gauche.' },
  grimpe: { v: 'f', p: [posture(3, '165 178 -60 -150', '6 0 -60 10'), posture(-3, '60 150 -165 -178', '60 -10 -6 0')], t: .45, dit: 'Comme sur une échelle : une main et un genou montent, puis les autres.' },
  drapeau: { e: 2, p: [posture(16, '40 60 30 50', '48 -30 44 -34', { e: 170 }), posture(-3, '160 172 155 165', '3 0 -3 0', { p: 1, q: 1, e: 180 }), posture(-3, '160 172 155 165', '3 0 -3 0', { p: 1, q: 1, e: 180 })], t: .7, dit: 'Plie les genoux, puis relève-toi en levant ton drapeau très haut.' },
  chat: { p: [posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: 17 }), posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: 17 }), posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: -11 }), posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: -11 })], t: 1, dit: 'À quatre pattes : fais le dos rond, puis le dos creux.' },
  respire: { v: 'f', p: [FACE, posture(0, '165 172 -165 -172', '5 1 -5 -1'), posture(0, '165 172 -165 -172', '5 1 -5 -1'), FACE], t: 1.8, dit: 'Lève les bras en inspirant. Baisse-les en soufflant.' },
  lune: { p: foulee(4, '55 80 -40 -10', {}).flatMap((p, i) => [p, posture(0, '30 50 -20 0', i ? '-2 -2 62 -30' : '62 -30 -2 -2')]), t: 1.1, dit: 'Marche très, très lentement. Tes bras flottent.' },
};
G.ordres = { e: 1, p: [...G.avance.p, ...G.touche.p, ...G.saut.p], t: .6, dit: 'Avance, recule, touche, saute, ne bouge plus : fais ce que dit la voix. Le dessin te montre à chaque fois.' };
const DECO = {
  racine: '<path d="M96 186q14-30 34 0z" fill="#8A5A32" stroke="#3B2436" stroke-width="3" stroke-linejoin="round"/>',
  marmite: '<path d="M142 146h54l-6 34q-21 10-42 0z" fill="#5B5563" stroke="#3B2436" stroke-width="3" stroke-linejoin="round"/>'
};
// Le modèle prend l'allure de l'héroïne choisie : peau, cheveux, écharpe
const LOOKS = [['#F2C9A0', '#A8532E', '#D9542E'], ['#A96B43', '#3A2328', '#E9A52E'], ['#F7D3A8', '#E0A63A', '#8E55B8'], ['#EFC096', '#3D2B38', '#3F9FA8']];
function coiffure(i, f, S) {
  const c = LOOKS[i][1], fil = (d, l, c1 = c) => `<path d="${d}" stroke="#3B2436" stroke-width="${l + 5}"/><path d="${d}" stroke="${c1}" stroke-width="${l}"/>`, boule = (x, y, r = 9.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#3B2436" stroke-width="2.500"/>`;
  const derriere = [
    f ? fil('M7-13Q24-16 21 8', 8) : fil(`M${-11 * S}-6Q${-29 * S}-10 ${-25 * S} 16`, 9),
    f ? boule(-15, -11) + boule(15, -11) : boule(-3 * S, -17) + boule(-15 * S, -8),
    f ? [[15, 6, 6.5], [16, 16, 6], [14, 26, 5]].map(([x, y, r]) => boule(-x, y, r) + boule(x, y, r)).join('') : boule(-12 * S, 6, 7) + boule(-14 * S, 16, 6.5) + boule(-12 * S, 26, 5.5),
    f ? fil('M-12 0Q-18 16-14 34M12 0Q18 16 14 34', 11) : fil(`M${-8 * S} 0Q${-19 * S} 14 ${-13 * S} 36`, 15)
  ][i];
  return derriere + (f ? fil('M-8 18Q-18 20-22 30', 6, LOOKS[i][2]) + fil('M-8 17Q0 22 8 17', 7, LOOKS[i][2]) : fil(`M${-6 * S} 18Q${-18 * S} 14 ${-25 * S} 23`, 6, LOOKS[i][2]) + fil(`M${-5 * S} 17Q${1 * S} 21 ${7 * S} 17`, 7, LOOKS[i][2]));
}
function dessinGeste(g, P) {
  const av = (S.av || 1) - 1, [peau, poil] = LOOKS[av];
  return figure(g, P, av, peau, poil);
}
function figure(g, P, look, peau, poil) {
  const f = g.v === 'f', S = P.m, W = f ? 12 : 3, H = f ? 7 : 2, r = Math.PI / 180;
  const os = (o, a, l) => [o[0] + l * Math.sin(a * r), o[1] + l * Math.cos(a * r)];
  const h = [0, 0], e = os(h, 180 - P.l, 50), n = os(e, 180 - P.l * (f ? 1 : .85) + P.k * -2.2, 21), bout = (a, o, b, l) => { const u = os(o, a, l); return [o, u, os(u, b, l)]; };
  const A = bout(P.a[0], [e[0] + W, e[1] + 3], P.a[1], 25), B = bout(P.a[2], [e[0] - W, e[1] + 3], P.a[3], 25), C = bout(P.c[0], [h[0] + H, h[1]], P.c[1], 31), D = bout(P.c[2], [h[0] - H, h[1]], P.c[3], 31);
  // Le pied : à plat, ou sur la pointe ; la jambe couchée garde son pied dans l'axe
  const pied = (l, b, k, c) => { const v = l[2], plat = Math.abs(b) < 72 ? f ? c * 38 : 90 : b, a = plat + (Math.abs(b) < 72 ? (f ? -c * 30 : -62) * k : 0); return [v, os(v, a, 11)]; };
  const pc = pied(C, P.c[1], P.p, 1), pd = pied(D, P.c[3], P.q, -1);
  const bas = Math.max(...[C[1], C[2], D[1], D[2], pc[1], pd[1], A[2], B[2]].map(q => q[1])), ox = (g.e ? 80 : 100) + P.x, oy = 180 - bas - P.h, xy = q => `${(ox + q[0] * S).toFixed(1)} ${(oy + q[1]).toFixed(1)}`;
  const trace = (l, c, w = 11) => { const d = 'M' + l.map(xy).join('L'); return `<path d="${d}" stroke="#3B2436" stroke-width="${w + 6}"/><path d="${d}" stroke="${c}" stroke-width="${w}"/>`; };
  const jambe = (l, p, c, s) => trace(p, s, 9) + trace(l, c, 12), bras = (l, c) => trace([l[1], l[2]], peau, 8) + trace([l[0], l[1]], c, 10);
  const mil = [(h[0] + e[0]) / 2 - P.k * Math.cos(P.l * r), (h[1] + e[1]) / 2 - P.k * Math.sin(P.l * r)], dos = [0, 1, 2, 3, 4, 5, 6].map(i => i / 6).map(t => [0, 1].map(j => (1 - t) ** 2 * h[j] + 2 * t * (1 - t) * mil[j] + t * t * e[j])), w = f ? 27 : 21; // en segments : Safari efface une courbe toute droite
  let lame = '';
  if (g.e) { const m = A[2], a = P.e ?? P.a[1], z = os(m, a, g.e === 2 ? 34 : 50); lame = g.e === 2 ? `<path d="M${xy(os(m, a + 180, 18))}L${xy(z)}" stroke="#8A5A32" stroke-width="5"/><path d="M${xy(z)}l26 8l-26 9z" fill="#E9A84E" stroke="#3B2436" stroke-width="2.500" stroke-linejoin="round"/>` : `<path d="M${xy(m)}L${xy(z)}" stroke="#3B2436" stroke-width="6"/><path d="M${xy(m)}L${xy(z)}" stroke="#E8EEF4" stroke-width="2.600"/><path d="M${xy(os(os(m, a, 5), a - 90, 7))}L${xy(os(os(m, a, 5), a + 90, 7))}" stroke="#E9A84E" stroke-width="5"/>`; }
  const t = xy(n).split(' ').map(Number), av = f ? 0 : S, inc = (P.l * (f ? 1 : .8) + P.k * 2) * (S < 0 ? -1 : 1);
  const tete = `<g transform="translate(${t}) rotate(${inc.toFixed(1)})">${coiffure(look, f, S)}<circle r="15" fill="${f && S < 0 ? poil : peau}" stroke="#3B2436" stroke-width="3"/><path d="M-15 1A15 15 0 0 1 15 1Q${6 * S} -9 0 -7T-15 1Z" fill="${poil}" stroke="#3B2436" stroke-width="2.500" stroke-linejoin="round"/>${look === 3 ? `<circle cx="${f ? 9 * S : 1}" cy="-12" r="4" fill="#8FD8EE" stroke="#3B2436" stroke-width="2"/>` : ''}${f && S < 0 ? '' : f ? '<circle cx="-5" cy="3" r="1.900" fill="#3B2436"/><circle cx="5" cy="3" r="1.900" fill="#3B2436"/><path d="M-4 8q4 3.500 8 0" stroke="#3B2436" stroke-width="2"/>' : `<circle cx="${7 * av}" cy="2" r="1.900" fill="#3B2436"/><path d="M${5 * av} 8q${3 * av} 2 ${6 * av} 0" stroke="#3B2436" stroke-width="2"/>`}</g>`;
  const ombre = `<ellipse cx="${ox.toFixed(1)}" cy="186" rx="${(46 - P.h * .5).toFixed(1)}" ry="6" fill="#3B2436" opacity=".16"/>`;
  return `${ombre}<g fill="none" stroke-linecap="round" stroke-linejoin="round">${DECO[g.d] || ''}${bras(B, '#414E86')}${jambe(D, pd, '#6B4A36', '#4F3222')}${jambe(C, pc, '#93694A', '#6B4327')}${trace(dos, '#6274B5', w)}${tete}${lame}${bras(A, '#6274B5')}</g>`;
}
// Position au temps t : on glisse d'une pose à la suivante
function poseA(g, t) {
  const l = g.p, u = t / g.t % l.length, i = Math.floor(u), a = l[i], b = l[(i + 1) % l.length], v = calme || a.s ? 0 : Math.min(1, (u - i) / .75), k = v * v * (3 - 2 * v), m = (x, y) => x + (y - x) * k;
  const o = { a: a.a.map((x, j) => m(x, b.a[j])), c: a.c.map((x, j) => m(x, b.c[j])) };
  for (const q of ['l', 'h', 'x', 'm', 'k', 'p', 'q']) o[q] = m(a[q], b[q]);
  if (a.e !== undefined || b.e !== undefined) o.e = m(a.e ?? a.a[1], b.e ?? b.a[1]);
  return o;
}
const geste = (k, l) => `<svg class="geste" data-g="${k}" viewBox="-14 -38 236 232" width="${l}" height="${l * .983}" aria-hidden="true">${dessinGeste(G[k], G[k].p[0])}</svg>`;
let MIME;
function mimer() {
  cancelAnimationFrame(MIME);
  let vu = 0;
  const f = s => {
    const l = document.querySelectorAll('.geste');
    if (!l.length) return;
    MIME = requestAnimationFrame(f);
    if (s - vu < (calme ? 400 : 30)) return;
    vu = s;
    for (const e of l) { const g = G[e.dataset.g]; e.innerHTML = dessinGeste(g, poseA(g, s / 1000)); }
  };
  MIME = requestAnimationFrame(f);
}
const reveil = e => e[0] === 'c' || e[0] === 'v' ? `${e[2]} fois` : e[0] === 'o' ? `${e[2]} ordres` : `${e[2]} secondes`;
const redire = e => { parle(''); parle(`${e[1]}. ${G[e[5]].dit}`); };
// Avant le défi : tous les gestes, pour les essayer tranquillement
function gestes() {
  const d = X.d, n = d.et.length;
  ambiance('');
  montrer(`<div class="col" style="height:100%;background:var(--fond);padding:24px 28px;gap:16px"><div class="row" style="gap:18px;color:#FFF6DE">${retour(X.boss ? 'arene()' : 'carte()')}<div style="flex:1"><h1 style="font-size:36px">${d.nom}</h1><b style="font-size:18px">${n > 1 ? 'Trois gestes' : 'Un seul geste'}, à faire deux fois. Touche une carte pour l’écouter.</b></div><button class="btn" onclick="defiVa()">Je suis prête !</button></div>
  <div style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(${n},minmax(0,${n < 3 ? 400 : 380}px));gap:14px;justify-content:center">${d.et.map((e, i) => `<button class="carte col" style="padding:12px 12px 14px;gap:8px;align-items:center;justify-content:flex-start;text-align:center;overflow:hidden" onclick="redire(X.d.et[${i}])"><span class="row" style="gap:8px"><i class="rang f la">${i + 1}</i><b style="color:#8A5A32;font-size:17px">${reveil(e)}</b></span><span class="f" style="font-size:26px;line-height:1.15">${nomme(e[1])}</span><span class="socle">${geste(e[5], 320)}</span><span style="font:600 23px/1.35 Mali">${nomme(G[e[5]].dit)}</span></button>`).join('')}</div></div>`);
  mimer();
}
// Pendant le défi : le modèle et l'explication restent à côté
function montreGeste(k) {
  const e = $('#modele');
  if (e && e.dataset.k !== k) { e.dataset.k = k; e.innerHTML = `<span class="socle">${geste(k, 250)}</span><span style="font:600 17px/1.32 Mali">${nomme(G[k].dit)}</span>`; }
}
