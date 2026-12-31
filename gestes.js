/* ---------- Les gestes : un petit modèle montre chaque position ---------- */
// Pose : buste, puis angles « bras, avant-bras » devant et derrière, « cuisse, jambe » devant et derrière
// 0 = vers le bas, 90 = vers l'avant (ou la droite), 180 = vers le haut
// h : saut, x : déplacement, m : miroir, k : dos courbé, p et q : pied devant et derrière sur la pointe, e : épée, s : revient au début d'un coup, sans glisser
const posture = (l, a, c, o) => ({ l, a: a.split(' ').map(Number), c: c.split(' ').map(Number), h: 0, x: 0, m: 1, k: 0, p: 0, q: 0, ...o });
const GARDE = posture(0, '35 100 -70 -165', '42 -2 -42 2'), FENTE = posture(4, '90 90 -62 -62', '78 0 -54 -54', { x: 30 });
const DEBOUT = posture(0, '8 14 -6 4', '3 0 -3 0'), FACE = posture(0, '14 8 -14 -8', '5 1 -5 -1'), ACCROUPIE = posture(28, '70 80 60 70', '105 -35 95 -40'), PRET = posture(18, '-30 -20 -40 -30', '48 -30 44 -34');
const foulee = (g, d, o) => [posture(g, d, '34 4 -26 -40', o), posture(g, d.split(' ').slice(2).concat(d.split(' ').slice(0, 2)).join(' '), '-26 -40 34 4', o)];
// Geste : v : de face, e : épée ou drapeau, d : objet au sol, r : elle avance et le sol défile, b : rebond en rythme, f : effet pendant le défi (attaquer, esquiver, sauter), signe : celui du jeton, sol : elle ne reste pas debout
// vif : geste tonique, plus rapide à partir du deuxième tour. Jamais sur l’équilibre, le contrôle, les étirements, la respiration ou ce qui tourne la tête
const G = {
  avance: { vif: 1, e: 1, p: [GARDE, { ...GARDE, c: [66, 14, -50, -11], x: 10 }, { ...GARDE, x: 26 }, { ...GARDE, x: 26 }, { ...GARDE, c: [50, 11, -66, -14], x: 16 }, GARDE], t: .5, dit: 'Plie les genoux, épée devant. Fais des petits pas en avant, puis en arrière.' },
  avanceV: { vif: 1, e: 1, p: [GARDE, { ...GARDE, c: [56, 10, -46, -2], x: 5 }, { ...GARDE, x: 16 }, { ...GARDE, c: [46, 2, -56, -10], x: 11 }], t: .28, dit: 'Plie les genoux, épée devant. Des petits pas rapides en avant, puis en arrière.' },
  garde: { e: 1, p: [GARDE, { ...GARDE, c: [46, -6, -46, 6] }], t: 1, dit: 'Un pied devant, un pied derrière. Plie les genoux, dos droit, épée devant toi.' },
  petitspas: { vif: 1, e: 1, p: [{ ...GARDE, c: [58, -14, -42, 2] }, { ...GARDE, c: [42, -2, -58, 14] }], t: .3, dit: 'Plie les genoux, épée devant. Soulève un pied, puis l’autre, sans bouger de place.' },
  fente: { max: 10, vif: 1, f: 'att', e: 1, p: [GARDE, posture(-6, '6 122 -74 -168', '52 -16 -48 -2', { x: -8 }), posture(2, '90 90 -72 -165', '46 -8 -44 2', { x: -3 }), FENTE, FENTE], t: .6, dit: 'Tends le bras et fais un grand pas en avant. Puis reviens.' },
  salut: { e: 1, p: [{ ...DEBOUT, a: [8, 20, -6, -4], e: 60 }, { ...DEBOUT, a: [30, 165, -6, -4], e: 180 }, { ...DEBOUT, a: [30, 165, -6, -4], e: 180 }, { ...DEBOUT, a: [40, 45, -6, -4], e: 50 }], t: .8, dit: 'Debout, bien droite. Lève ton épée devant ton visage, puis abaisse-la.' },
  touche: { vif: 1, f: 'att', e: 1, p: [GARDE, { ...GARDE, a: [90, 90, -70, -165] }, { ...GARDE, a: [90, 90, -70, -165] }], t: .55, dit: 'Plie les genoux. Tends ton bras droit devant toi, puis replie-le.' },
  baisse: { vif: 1, f: 'esq', signe: 'bas', p: [DEBOUT, ACCROUPIE, ACCROUPIE], t: .6, dit: 'Plie les genoux, comme pour t’asseoir. Puis remonte.' },
  reverence: { p: [DEBOUT, posture(70, '20 10 -80 -95', '8 0 -8 -4'), posture(70, '20 10 -80 -95', '8 0 -8 -4'), posture(0, '150 165 -30 -20', '3 0 -3 0')], t: .8, dit: 'Penche-toi en avant, puis redresse-toi, un bras en l’air.' },
  danse: { vif: 1, b: 1, v: 'f', p: [posture(8, '130 165 -60 -120', '18 4 -10 -4'), posture(-8, '60 120 -130 -165', '10 4 -18 -4'), posture(5, '100 80 -100 -80', '24 -20 -6 0'), posture(-5, '100 130 -100 -130', '6 0 -24 20')], t: .45, dit: 'Bouge comme tu veux : les bras, les hanches, les pieds. Il n’y a pas de mauvais pas.' },
  statues: { v: 'f', p: [posture(8, '130 165 -60 -120', '18 4 -10 -4'), posture(-8, '60 120 -130 -165', '10 4 -18 -4'), posture(5, '100 80 -100 -80', '24 -20 -6 0'), posture(5, '100 80 -100 -80', '24 -20 -6 0'), posture(5, '100 80 -100 -80', '24 -20 -6 0'), posture(5, '100 80 -100 -80', '24 -20 -6 0')], t: .5, dit: 'Danse comme tu veux. Quand la voix dit « Statue ! », arrête-toi net et ne bouge plus, jusqu’à ce que la danse reprenne.' },
  court: { vif: 1, p: [posture(6, '50 130 -60 0', '80 -22 0 -14', { h: 3, q: 1 }), posture(6, '-60 0 50 130', '0 -14 80 -22', { h: 3, p: 1 })], t: .24, dit: 'Cours sans avancer. Lève bien les genoux.' },
  volant: { vif: 1, p: [posture(6, '65 95 60 90', '80 -22 0 -14', { h: 3, q: 1 }), posture(6, '65 95 60 90', '0 -14 80 -22', { h: 3, p: 1 })], t: .24, dit: 'Cours sans avancer, les deux mains sur ton volant.' },
  fil: { r: 1, p: [posture(0, '88 92 -88 -92', '18 6 -14 -22'), posture(3, '80 84 -96 -100', '-4 -4 40 -10'), posture(0, '88 92 -88 -92', '-14 -22 18 6'), posture(-3, '96 100 -80 -84', '40 -10 -4 -4')], t: .6, dit: 'Imagine une ligne par terre. Marche dessus, bras écartés. Au bout, fais demi-tour.' },
  saut: { max: 10, vif: 1, f: 'saut', p: [DEBOUT, PRET, posture(0, '150 160 140 150', '12 0 6 -6', { h: 26, p: 1, q: 1 }), PRET], t: .42, dit: 'Pieds joints, plie les genoux, puis saute. Retombe en douceur.' },
  bonds: { vif: 1, f: 'saut', p: [posture(3, '20 90 10 80', '20 -12 16 -14'), posture(0, '20 90 10 80', '4 0 0 -4', { h: 10, p: 1, q: 1 })], t: .25, dit: 'Pieds joints, fais de tout petits sauts, légers.' },
  pied: { v: 'f', p: [posture(1, '92 96 -92 -96', '4 0 -48 28'), posture(-1, '96 100 -88 -92', '4 0 -48 28')], t: .9, dit: 'Lève un pied, écarte les bras et regarde un point devant toi. Change de pied quand tu veux.' },
  piedE: { e: 1, v: 'f', p: [posture(1, '130 165 -92 -96', '4 0 -48 28', { e: 180 }), posture(-1, '134 168 -88 -92', '4 0 -48 28', { e: 180 })], t: .9, dit: 'Lève un pied et ton sabre, regarde un point devant toi. Change de pied quand tu veux.' },
  sioux: { r: 1, e: 1, p: [posture(12, '35 100 -30 40', '66 10 -10 -58'), posture(12, '35 100 -30 40', '-10 -58 66 10')], t: 1, dit: 'Genoux pliés, avance tout doucement. Le but : ne faire aucun bruit.' },
  secoue: { vif: 1, v: 'f', p: [posture(3, '50 20 -60 -100', '14 -6 -6 0'), posture(-3, '60 100 -50 -20', '6 0 -14 6'), posture(2, '40 90 -40 -90', '22 -20 -6 0'), posture(-2, '70 40 -70 -40', '6 0 -22 20')], t: .14, dit: 'Secoue les jambes, les mains, les épaules. Comme un chien mouillé.' },
  tour: { max: 3, v: 'f', p: [posture(0, '120 200 -120 -200', '5 -2 -5 2', { m: 1, p: 1, q: 1 }), posture(0, '120 200 -120 -200', '5 -2 -5 2', { m: -1, p: 1, q: 1 })], t: 1, dit: 'Bras arrondis au-dessus de la tête, tourne à petits pas. Change de sens à chaque tour.' },
  pointe: { v: 'f', p: [posture(0, '120 200 -120 -200', '3 0 -3 0'), posture(0, '120 200 -120 -200', '3 0 -3 0', { p: 1, q: 1 }), posture(0, '120 200 -120 -200', '3 0 -3 0', { p: 1, q: 1 }), posture(0, '120 200 -120 -200', '3 0 -3 0', { p: 1, q: 1 })], t: .8, dit: 'Monte sur la pointe des pieds, bras arrondis au-dessus de la tête. Repose-toi quand tu veux.' },
  nage: { vif: 1, p: [posture(22, '90 90 -60 -80', '16 -6 -10 -16'), posture(22, '160 165 -150 -140', '16 -6 -10 -16'), posture(22, '-60 -80 90 90', '16 -6 -10 -16'), posture(22, '-150 -140 160 165', '16 -6 -10 -16')], t: .4, dit: 'Fais tourner tes bras l’un après l’autre, comme à la piscine.' },
  poulpe: { vif: 1, b: 1, v: 'f', p: [posture(5, '60 120 -110 -60', '18 -4 -18 4'), posture(0, '110 60 -60 -120', '18 -4 -18 4'), posture(-5, '140 90 -80 -140', '18 -4 -18 4'), posture(0, '80 140 -140 -90', '18 -4 -18 4')], t: .35, dit: 'Fais des vagues avec tes deux bras. Tout est mou.' },
  crabe: { vif: 1, b: 1, v: 'f', p: [posture(0, '70 150 -70 -150', '46 -16 -46 16', { x: -18 }), posture(0, '70 150 -70 -150', '60 6 -40 10', { x: -6 }), posture(0, '70 150 -70 -150', '46 -16 -46 16', { x: 18 }), posture(0, '70 150 -70 -150', '40 -10 -60 -6', { x: 6 })], t: .4, dit: 'Genoux pliés, marche sur le côté : deux pas à droite, deux pas à gauche.' },
  genoux: { vif: 1, r: 1, p: [posture(0, '40 110 -40 20', '92 0 -2 -2'), posture(0, '-40 20 40 110', '-2 -2 92 0')], t: .45, dit: 'Marche en levant les genoux aussi haut que ton ventre.' },
  enjambe: { f: 'saut', d: 'racine', p: [posture(0, '30 60 -30 -10', '3 0 -3 0', { x: -36 }), posture(-3, '70 80 -50 -40', '96 10 -4 -4', { x: -32 }), posture(6, '50 60 -50 -30', '44 4 -36 -50', { x: 7 }), posture(3, '40 60 -40 -10', '0 0 80 -40', { x: 32 }), posture(0, '30 60 -30 -10', '3 0 -3 0', { x: 33, s: 1 })], t: .42, dit: 'Lève haut un genou et passe la jambe par-dessus. Puis l’autre.' },
  attrape: { v: 'f', p: [FACE, posture(5, '172 176 -30 -15', '4 0 -4 0', { p: 1, q: 1 }), posture(5, '172 176 -30 -15', '4 0 -4 0', { p: 1, q: 1 }), FACE, posture(-5, '30 15 -172 -176', '4 0 -4 0', { p: 1, q: 1 }), posture(-5, '30 15 -172 -176', '4 0 -4 0', { p: 1, q: 1 })], t: .45, dit: 'Monte sur la pointe des pieds et tends un bras, le plus haut possible. Puis l’autre.' },
  ours: { r: 1, sol: 1, p: [posture(104, '32 22 -26 -34', '34 10 -6 -40'), posture(104, '-26 -34 32 22', '-6 -40 34 10')], t: .6, dit: 'Les mains et les pieds par terre, les fesses en l’air. Avance doucement.' },
  penche: { f: 'esq', v: 'f', p: [posture(24, '165 172 -165 -172', '14 6 -14 -6'), posture(0, '172 178 -172 -178', '14 6 -14 -6'), posture(-24, '165 172 -165 -172', '14 6 -14 -6'), posture(0, '172 178 -172 -178', '14 6 -14 -6')], t: .6, dit: 'Bras levés, penche-toi d’un côté, puis de l’autre.' },
  graine: { p: [posture(38, '60 90 50 80', '118 -48 110 -52', { k: 6 }), posture(38, '60 90 50 80', '118 -48 110 -52', { k: 6 }), DEBOUT, posture(-3, '170 176 165 170', '3 0 -3 0', { p: 1, q: 1 }), posture(-3, '170 176 165 170', '3 0 -3 0', { p: 1, q: 1 })], t: .75, dit: 'Accroupis-toi, toute petite. Puis remonte lentement, bras vers le ciel.' },
  pierres: { vif: 1, f: 'saut', v: 'f', p: [posture(6, '80 90 -80 -90', '10 -4 -30 40', { x: 22 }), posture(0, '110 120 -110 -120', '24 10 -24 -10', { h: 18, p: 1, q: 1 }), posture(-6, '80 90 -80 -90', '30 -40 -10 4', { x: -22 }), posture(0, '110 120 -110 -120', '24 10 -24 -10', { h: 18, p: 1, q: 1 })], t: .36, dit: 'Saute sur le côté : tu pars d’un pied, tu arrives sur l’autre.' },
  marmite: { vif: 1, d: 'marmite', p: [posture(16, '50 70 40 60', '30 -10 -14 -22'), posture(20, '70 60 60 50', '34 -10 -10 -20'), posture(12, '65 95 55 85', '26 -8 -18 -24'), posture(8, '35 85 25 75', '22 -8 -20 -24')], t: .3, dit: 'Tiens une cuillère géante à deux mains, et fais de grands ronds.' },
  crepe: { vif: 1, f: 'saut', p: [{ ...PRET, a: [45, 80, -30, -10] }, posture(0, '80 130 -30 -10', '10 0 4 -6', { h: 22, p: 1, q: 1 }), PRET], t: .42, dit: 'Tiens ta poêle. Lève-la d’un coup, et saute en même temps.' },
  etoile: { vif: 1, f: 'saut', v: 'f', p: [posture(0, '30 -10 -30 10', '66 -42 -66 42'), posture(0, '30 -10 -30 10', '66 -42 -66 42'), posture(0, '125 128 -125 -128', '34 34 -34 -34', { h: 28, p: 1, q: 1 }), posture(0, '40 20 -40 -20', '40 -24 -40 24')], t: .42, dit: 'Plie les genoux, puis saute en ouvrant les bras et les jambes.' },
  virage: { f: 'esq', v: 'f', p: [posture(18, '50 170 -20 -185', '26 -6 -26 6'), posture(-18, '20 185 -50 -170', '26 -6 -26 6')], t: .8, dit: 'Les mains sur le volant, penche-toi à droite, puis à gauche.' },
  grimpe: { vif: 1, b: 1, v: 'f', p: [posture(3, '165 178 -60 -150', '6 0 -60 10'), posture(-3, '60 150 -165 -178', '60 -10 -6 0')], t: .45, dit: 'Comme sur une échelle : une main et un genou montent, puis les autres.' },
  drapeau: { f: 'att', e: 2, p: [posture(16, '40 60 30 50', '48 -30 44 -34', { e: 170 }), posture(-3, '160 172 155 165', '3 0 -3 0', { p: 1, q: 1, e: 180 }), posture(-3, '160 172 155 165', '3 0 -3 0', { p: 1, q: 1, e: 180 })], t: .7, dit: 'Plie les genoux, puis relève-toi en levant ton drapeau très haut.' },
  chat: { sol: 1, p: [posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: 17 }), posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: 17 }), posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: -11 }), posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: -11 })], t: 1, dit: 'À quatre pattes : fais le dos rond, puis le dos creux.' },
  respire: { v: 'f', p: [FACE, posture(0, '165 172 -165 -172', '5 1 -5 -1'), posture(0, '165 172 -165 -172', '5 1 -5 -1'), FACE], t: 1.8, dit: 'Lève les bras en inspirant. Baisse-les en soufflant.' },
  lune: { r: 1, p: foulee(4, '55 80 -40 -10', {}).flatMap((p, i) => [p, posture(0, '30 50 -20 0', i ? '62 -30 -2 -2' : '-2 -2 62 -30')]), t: 1.1, dit: 'Marche très, très lentement. Tes bras flottent.' },
};
G.ordres = { vif: 1, e: 1, p: [...G.avance.p, ...G.touche.p, ...G.saut.p.map(p => ({ ...p, e: 95 }))], t: .6, dit: 'Avance, recule, touche, saute, ne bouge plus : fais ce que dit la voix. Le dessin te montre à chaque fois.' };
G.echange = { vif: 1, e: 1, p: [G.touche, G.baisse, G.touche, G.saut].flatMap(g => g.p.map(p => g.e ? p : { ...p, e: 95 })), t: .6, dit: 'Rouge, tu attaques. Bleu, tu esquives : flèche en bas, baisse-toi ; flèche en haut, saute.' };
// La même fente, l'autre jambe devant
G.fente2 = { ...G.fente, p: G.fente.p.map(p => ({ ...p, c: [...p.c.slice(2), ...p.c.slice(0, 2)] })) };
const explique = (g, tour = 0) => g !== 'fente' ? G[g].dit : (tour ? 'L’autre jambe devant, cette fois ! ' : '') + G.fente.dit + (tour ? '' : nbTours() > 1 && !(X.test >= 0) ? ' Change de jambe à chaque tour.' : ' Change de jambe quand tu veux.');
// La même chose en très court, pour la voix
const BREF = {
  avance: 'Genoux pliés, petits pas.', avanceV: 'Genoux pliés, tout petits pas.', garde: 'Genoux pliés, dos droit.', petitspas: 'Un pied, puis l’autre.', fente: 'Grand pas, bras tendu.', salut: 'Épée devant ton visage.', touche: 'Tends le bras, replie-le.', baisse: 'Plie les genoux, remonte.',
  reverence: 'Penche-toi, redresse-toi.', danse: 'Bouge comme tu veux.', statues: 'Danse, puis arrête-toi net.', court: 'Lève bien les genoux.', volant: 'Les deux mains devant.', fil: 'Bras écartés, sur une ligne.', saut: 'Pieds joints, en douceur.', bonds: 'Tout petits, pieds joints.', pied: 'Regarde un point devant toi.', piedE: 'Regarde un point devant toi.', sioux: 'Genoux pliés, tout doucement.',
  secoue: 'Les jambes, les mains, tout.', tour: 'À petits pas, bras en l’air.', pointe: 'Bras au-dessus de la tête.', nage: 'Un bras, puis l’autre.', poulpe: 'Des vagues avec les bras.', crabe: 'Deux pas à droite, deux à gauche.', genoux: 'Aussi haut que ton ventre.', enjambe: 'Lève le genou, passe la jambe.', attrape: 'Un bras, puis l’autre.', ours: 'Mains et pieds par terre.', penche: 'D’un côté, puis de l’autre.',
  graine: 'Toute petite, puis très grande.', pierres: 'D’un pied sur l’autre.', marmite: 'De grands ronds.', crepe: 'La poêle monte, toi aussi.', etoile: 'Ouvre les bras et les jambes.', virage: 'À droite, puis à gauche.', grimpe: 'Une main, un genou.', drapeau: 'Plie, puis lève les bras.', chat: 'Dos rond, puis dos creux.', respire: 'Lève les bras, baisse-les.', lune: 'Très, très lentement.'
};
const dureeVoix = t => .3 + t.length / 15;
const DECO = {
  racine: '<path d="M96 188q10-28 24 0z" fill="#8A5A32" stroke="#3B2436" stroke-width="3" stroke-linejoin="round"/>',
  marmite: '<path d="M142 146h54l-6 34q-21 10-42 0z" fill="#5B5563" stroke="#3B2436" stroke-width="3" stroke-linejoin="round"/>'
};
const geste = (k, l) => `<svg class="geste" data-g="${k}" viewBox="-12 -50 256 256" width="${l}" height="${l}" aria-hidden="true">${dessinGeste(k, 0)}</svg>`;
let MIME;
function mimer() {
  cancelAnimationFrame(MIME);
  let tour = 0;
  const f = s => {
    const l = document.querySelectorAll('.geste');
    if (!l.length) return;
    MIME = requestAnimationFrame(f);
    // Chaque carte à son tour : sur un iPad lent, on en dessine moins par image au lieu de tout saccader
    const fin = performance.now() + 9;
    for (let n = l.length; n && performance.now() < fin; n--) {
      const e = l[++tour % l.length];
      if (s - (e.vu || 0) < (calme ? 400 : 30)) continue;
      e.vu = s; e.innerHTML = dessinGeste(e.dataset.g, s / 1000);
    }
  };
  MIME = requestAnimationFrame(f);
}
const reveil = e => e[0] === 'c' || e[0] === 'v' ? `${e[2]} fois` : e[0] === 'o' ? `${e[2]} ${e[5] === 'ordres' ? 'ordres' : 'coups'}` : `${e[2]} secondes`;
const redire = e => { parle(''); parle(`${accorde(e[1])}. ${explique(e[5])}`); };
// La règle du jeu ; les couleurs, seulement s'il y en a
const statues = d => d.et[0][0] === 's';
const loiDuJeu = d => [statues(d) ? 'Quand le jeton arrive dans le cercle, ne bouge plus.' : 'Fais le geste quand le jeton arrive dans le cercle.', ...(d.et.some(e => e[0] === 'o' || couleur(e[5])) ? ['Rouge, tu attaques.', 'Bleu, tu esquives.'] : [])];
const jeton = (c, s) => `<span class="jet ${c}">${s ? signe(s) : '<b>1</b>'}</span>`;
// Avant le défi : tous les gestes, pour les essayer tranquillement
function gestes() {
  const d = X.d, n = d.et.length, tours = nbTours(), et = toursDefi(d), fois = ['une', 'deux', 'trois', 'quatre'][tours - 1], vite = tours > 1 && d.et.some(e => G[e[5]].vif), [r1, rouge, bleu] = loiDuJeu(d);
  ambiance('');
  montrer(`<div class="col" style="height:100%;background:var(--fond);padding:24px 28px;gap:14px"><div class="row" style="gap:18px;color:#FFF6DE">${retour(X.boss ? 'arene()' : 'defi(0,X.d)')}<div style="flex:1"><h1 style="font-size:36px">${d.nom}</h1><b style="font-size:17px">${n > 1 ? 'Trois gestes' : 'Un seul geste'}${d.et.some(e => G[e[5]].sol) ? '' : ', debout'}, à faire ${fois} fois${vite ? tours > 2 ? ' et plus vite dès la deuxième' : ', la deuxième plus vite' : ''}.<br>Pose l’iPad en vue, fais de la place. Pieds nus ou baskets, jamais en chaussettes.</b></div><button class="btn" onclick="defiVa()">Je suis prête !</button></div>
  <div style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(${n},minmax(0,${n < 3 ? 400 : 380}px));gap:14px;justify-content:center">${et.slice(0, n).map((e, i) => `<button class="carte col" style="padding:12px 12px 14px;gap:8px;align-items:center;justify-content:flex-start;text-align:center;overflow:hidden" onclick="redire(X.d.et[${i}])"><span class="row" style="gap:8px"><i class="rang f la">${i + 1}</i><b style="color:#8A5A32;font-size:17px">${reveil(e)}</b></span><span class="f" style="font-size:26px;line-height:1.15">${nomme(accorde(e[1]))}</span><span class="socle">${geste(e[5], 240)}</span><span style="font:600 23px/1.35 Mali">${nomme(explique(e[5]))}</span></button>`).join('')}</div>
  <div class="regle"><i class="visee">${statues(d) ? jeton('fige', 'pause') : jeton('')}</i><span>${r1}</span>${rouge ? `${jeton('att', 'epee')}<span>${rouge}</span>${jeton('esq', 'bas')}<span>${bleu}</span>` : ''}</div>
  <div class="row" style="color:#FFF6DE;justify-content:space-between;font:700 17px Mali;margin:-4px 4px -8px"><span>Touche une carte pour l’écouter.</span><span>${X.boss ? 'Et pour finir : dix secondes de petites touches rapides. Son bouclier n’aime pas ça.' : d.elan ? 'Et pour finir : dix secondes de final, à fond.' : 'Et pour finir : deux grandes respirations. C’est tout.'}</span></div></div>`);
  mimer(); eveil(app.firstElementChild);
}
// Pendant un record : le modèle et l'explication restent à côté
const montreGeste = k => { $('#modele').innerHTML = `<span class="socle">${geste(k, 250)}</span><span style="font:600 17px/1.32 Mali">${nomme(explique(k))}</span>`; };
