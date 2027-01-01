/* ---------- Deux coins pour bouger sans se presser : étirements et musculation ---------- */
// En plus des gestes : i = tête penchée, u et w = angle du pied devant et derrière, assis = épaisseur sous le bassin,
// croise = bras devant le buste, tire = segments du halo, vb = cadre du dessin, bras et jambe = longueur, temps = phases sous le dessin, nu = sans sacoche, pend = écharpe qui pend
const murExo = x => `<path d="M${x} -34h34v221h-34z" fill="#E9D3AE" stroke="#3B2436" stroke-width="3" stroke-linejoin="round"/><path d="M${x + 2} 20h31M${x + 2} 74h31M${x + 2} 128h31M${x + 17} -33v52M${x + 9} 21v52M${x + 23} 75v52M${x + 13} 129v56" stroke="#B9935F" stroke-width="2"/>`;
Object.assign(DECO, { mur1: murExo(152), mur2: murExo(183) });
const pliExo = (...p) => [p[0], p[1], p[2] || p[1], p[1]];
const ETIRE = {
  cou: { v: 'f', zen: 1, p: pliExo(posture(0, '14 8 -14 -8', '5 1 -5 -1', { i: 0 }), posture(0, '14 8 -22 -14', '5 1 -5 -1', { i: 27 }), posture(0, '14 8 -24 -16', '5 1 -5 -1', { i: 31 })), t: 1.5, tire: (S, os) => [[S.e[0] - 11, S.e[1] - 1], [S.e[0] - 9, S.e[1] - 9], 9] },
  echarpe: { v: 'f', croise: 1, p: pliExo(posture(0, '-8 -50 -24 95', '5 1 -5 -1'), posture(0, '-66 -84 -22 146', '5 1 -5 -1'), posture(0, '-70 -87 -20 150', '5 1 -5 -1')), t: 1.5, tire: S => [S.A[0], [S.A[1][0] + 8, S.A[1][1] - 3], 10] },
  lune: { v: 'f', bras: 1.2, p: pliExo(posture(0, '48 -48 -14 -8', '15 4 -15 -4'), posture(25, '40 -62 -170 -218', '15 4 -15 -4'), posture(29, '38 -64 -172 -224', '15 4 -15 -4')), t: 1.5, tire: (S, os) => [[S.h[0] - 9, S.h[1] - 8], [S.B[0][0] + 1, S.B[0][1] + 10], 10] },
  dos: { vb: '54 22 176 176', cx: 28, p: [posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: 17 }), posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: 17 }), posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: -11 }), posture(74, '6 -2 0 -6', '4 -90 -4 -90', { k: -11 })], t: 1.6, ombre: 62, tire: (S, os) => [os([S.h[0] * .7 + S.e[0] * .3 - S.P.k * .3, S.h[1] * .7 + S.e[1] * .3 - S.P.k * .55 - 4], 0, 0), [S.h[0] * .25 + S.e[0] * .75 - S.P.k * .2, S.h[1] * .25 + S.e[1] * .75 - S.P.k * .45 - 4], 10] },
  flamant: { bras: 1.1, vb: '20 -14 206 206', d: 'mur1', p: pliExo(posture(0, '-10 -4 82 94', '2 -40 0 0', { x: -8, u: -130 }), posture(1, '-46 -26 82 94', '-8 -134 0 0', { x: -8, u: -166 }), posture(1, '-47 -26 82 94', '-12 -137 0 0', { x: -8, u: -168 })), t: 1.5, tire: (S, os) => [os(os(S.C[0], S.P.c[0], 8), S.P.c[0] + 90, 4), os(os(S.C[0], S.P.c[0], 27), S.P.c[0] + 90, 4), 9] },
  pli: { jambe: 1.3, vb: '20 26 176 176', cx: 50, assis: 9, fixe: 1, p: pliExo(posture(-3, '34 60 30 56', '96 89 101 85', { u: 172, w: 172, x: -36 }), posture(38, '22 62 18 58', '96 89 101 85', { u: 172, w: 172, x: -36 }), posture(44, '24 66 20 62', '96 89 101 85', { u: 172, w: 172, x: -36 })), t: 1.5, ombre: 74, tire: S => [[S.C[0][0] + 12, S.C[0][1] + 5], [S.C[1][0] - 1, S.C[1][1] + 5], 8] },
  mollet: { vb: '26 6 196 196', d: 'mur2', p: pliExo(posture(20, '88 92 86 90', '34 18 -27 -27', { x: 4 }), posture(12, '70 108 66 104', '53 -14 -38 -38', { x: 14 }), posture(14, '68 110 64 106', '55 -16 -38 -38', { x: 15 })), t: 1.5, ombre: 62, fixe: 1, tire: (S, os) => [os(os(S.D[1], S.P.c[3], 5), S.P.c[3] - 90, 4), os(os(S.D[1], S.P.c[3], 21), S.P.c[3] - 90, 4), 9] },
  papillon: { vb: '29 30 166 166', v: 'f', zen: 1, assis: 13, fixe: 1, p: pliExo(posture(0, '14 -20 -14 20', '104 -52 -104 52', { u: -32, w: 32, i: 0 }), posture(0, '16 -20 -16 20', '84 -72 -84 72', { u: -32, w: 32, i: 0 }), posture(0, '17 -20 -17 20', '80 -76 -80 76', { u: -32, w: 32, i: 0 })), t: 1.6, ombre: 58, tire: (S, os) => [os(S.C[0], S.P.c[0], 10), os(S.C[0], S.P.c[0], 25), 8, os(S.D[0], S.P.c[2], 10), os(S.D[0], S.P.c[2], 25)] },
  fente: { vb: '16 26 176 176', p: pliExo(posture(0, '30 70 26 66', '88 0 0 -90', { x: -8 }), posture(-3, '32 62 28 58', '99 -13 -29 -90', { x: -2 }), posture(-5, '32 62 28 58', '101 -15 -32 -90', { x: 0 })), t: 1.5, ombre: 60, tire: (S, os) => [os(os(S.D[0], S.P.c[2], 2), S.P.c[2] + 90, 5), os(os(S.D[0], S.P.c[2], 20), S.P.c[2] + 90, 5), 9] },
  coquille: { bras: 1.25, vb: '16 30 176 176', cx: 40, zen: 1, fixe: 1, p: pliExo(posture(12, '34 50 30 46', '60 -90 58 -90', { x: -44, i: 0 }), posture(90, '60 90 58 90', '60 -90 58 -90', { x: -44, k: 18, i: 12 }), posture(92, '61 90 59 90', '60 -90 58 -90', { x: -44, k: 19, i: 12 })), t: 1.7, ombre: 74, tire: S => [[S.h[0] + 12, S.h[1] - 12], [S.e[0] - 10, S.e[1] - 13], 9] }
};
// Musculation : bassin (x, y), buste, puis mains et chevilles posées à un endroit précis ; n = direction du cou, i = tête
const cale = (x, y, l, a, c, o) => ({ ...posture(l, a, c), x: x - 100, y, n: 180 - l * .6, i: l * .35, ...o });
const deux = (a, b) => [a, b, b, a];
const cuisse = (S, os) => [os(S.C[0], S.P.c[0], 7), os(S.C[0], S.P.c[0], 25), 11], brasFort = S => [S.A[0], S.A[1], 10];
const MUSCLE = {
  squat: { t: 1, p: deux(cale(108, 119, 2, '111 122 105 122', '110 180 102 180'), cale(82, 151, 36, '156 110 154 110', '110 180 102 180')), mots: ['Descends', 'Remonte'], tire: cuisse },
  siege: { t: 1.6, d: 'mur3', pend: 1, p: deux(cale(91, 126, 0, '88 129 82 129', '121 180 113 180', { n: 172 }), cale(91, 149, 0, '88 152 82 152', '121 180 113 180', { n: 172 })), tire: cuisse },
  botte: { t: 1, ombre: 62, p: deux(cale(108, 126, 0, '116 118 112 118', '138 180 70 171', { w: 30 }), cale(110, 148, 0, '118 140 114 140', '138 180 70 171', { w: 30 })), mots: ['Descends', 'Remonte'], tire: cuisse },
  pointes: { vb: '9 -7 214 214', t: .9, d: 'mur1', p: deux(cale(99, 119, 1, '146 92 92 118', '103 180 95 180'), cale(105, 109.5, 1, '146 88 98 108', '108.8 170.3 100.8 170.3', { p: 1, q: 1 })), mots: ['Monte', 'Redescends'], tire: (S, os) => [os(os(S.C[1], S.P.c[1], 4), S.P.c[1] - 90, 3), os(os(S.C[1], S.P.c[1], 16), S.P.c[1] - 90, 3), 9] },
  mur: { t: 1, d: 'mur1', p: deux(cale(82, 120.7, 17, '145 93 144 96', '66 180 60 180'), cale(94, 126.3, 30, '145 93 144 96', '66 180 60 180')), mots: ['Approche', 'Repousse'], tire: brasFort },
  pompe: { t: 1, ombre: 74, p: deux(cale(91, 158, 48, '136 178 132 178', '38 180 34 180', { u: -90, w: -90, i: 30 }), cale(98, 171, 72, '136 178 132 178', '38 180 34 180', { u: -90, w: -90, i: 30 })), mots: ['Descends', 'Repousse'], tire: brasFort },
  crabe: { t: 1, ombre: 66, p: deux(cale(104, 172, -26, '78 178 74 178', '142 180 138 180', { n: 190, i: -8 }), cale(126, 138, -80, '78 178 74 178', '156 180 152 180', { n: 205, i: -30 })), mots: ['Monte', 'Redescends'], tire: brasFort },
  planche: { t: 1.4, ombre: 76, p: deux(cale(88, 148, 86, '162 179 158 179', '56 170 52 170', { u: 20, w: 20, i: 40 }), cale(88, 159.5, 80, '162 179 158 179', '27 170 23 170', { u: 20, w: 20, i: 40 })), tire: S => [[S.h[0] + 8, S.h[1] + 3], [S.e[0] - 10, S.e[1] + 6], 11] },
  pont: { t: 1, nu: 1, ombre: 74, cx: -12, p: deux(cale(140, 174, -90, '145 180 141 180', '171 180 165 180', { n: 251, i: -65 }), cale(136, 154, -115, '145 180 141 180', '171 180 165 180', { n: 251, i: -65 })), mots: ['Monte', 'Redescends'], tire: (S, os) => [[S.h[0] - 5, S.h[1] + 2], os(S.C[0], S.P.c[0], 14), 11] },
  boussole: { t: 1.1, ombre: 70, p: deux(cale(88, 148, 70, '134 178 130 178', '57 180 53 180', { u: -90, w: -90 }), cale(88, 146, 80, '187 143 130 178', '57 180 28 140', { u: -90, w: -90, n: 144, i: 12 })), mots: ['Allonge', 'Ramène'], tire: S => [[S.h[0] * .8 + S.e[0] * .2, S.h[1] * .8 + S.e[1] * .2 - 5], [S.h[0] * .25 + S.e[0] * .75, S.h[1] * .25 + S.e[1] * .75 - 5], 10] }
};
DECO.mur3 = murExo(44);
// e-… : le mouvement complet ; t-… : la pose tenue, qui respire
for (const [k, g] of Object.entries(ETIRE)) { G['e-' + k] = g; G['t-' + k] = k === 'dos' ? g : { ...g, p: [g.p[1], g.p[2]], t: 2.4 }; }
for (const [k, g] of Object.entries(MUSCLE)) { g.cale = 1; g.vb ||= '14 4 202 202'; G['e-' + k] = { ...g, temps: 1 }; G['t-' + k] = { ...g, p: [g.p[1], { ...g.p[1], y: g.p[1].y + 1.2 }], t: 1.8 }; }

/* ---------- Les fiches ---------- */
// nom, où, secondes (ou nombre de fois si le geste a des « mots »), des deux côtés, consignes, remarque de Pincette
const FICHES = {
  cou: ['L’oreille curieuse', 'Le côté du cou', 20, 1, ['Debout, relâche les épaules.', 'Penche une oreille vers l’épaule, sans lever l’épaule.', 'Reste là. Les mains ne tirent pas sur la tête.'], 'Comme si tu écoutais à une porte. Ce que tu ne fais jamais, bien sûr.'],
  echarpe: ['Le bras en écharpe', 'L’arrière de l’épaule', 20, 1, ['Debout, passe un bras devant toi, à hauteur d’épaule.', 'Avec l’autre bras, serre-le doucement contre toi.', 'Garde les deux épaules basses.'], 'Le bras qui tient l’épée va adorer. L’autre aussi, il est jaloux.'],
  lune: ['Le croissant de lune', 'Tout le côté du buste', 20, 1, ['Debout, pieds écartés, une main sur la hanche.', 'Lève l’autre bras et penche-toi du côté de la hanche.', 'Reste bien de face, sans te tordre.'], 'La lune fait ça toutes les nuits. Et elle n’en parle à personne.'],
  dos: ['Le chat mal réveillé', 'Tout le dos', 30, 0, ['À quatre pattes, les mains sous les épaules.', 'Souffle : arrondis le dos, regarde tes genoux.', 'Inspire : creuse un peu le dos, regarde devant toi.'], 'Miauler est facultatif.'],
  flamant: ['Le flamant rose', 'Le devant de la cuisse', 20, 1, ['Debout, une main sur un mur.', 'Attrape un pied derrière toi, talon vers les fesses.', 'Genoux côte à côte, dos droit.'], 'Les flamants dorment comme ça. Personne n’a osé demander pourquoi.'],
  pli: ['Les pieds lointains', 'L’arrière des cuisses', 25, 0, ['Assise, jambes devant toi, genoux un peu souples.', 'Penche-toi en avant, le dos long, mains sur les jambes.', 'Dès que ça tire, arrête-toi là. C’est le bon endroit.'], 'Toucher ses pieds n’est pas le but. Ils sont très bien où ils sont.'],
  mollet: ['Pousse le mur', 'Le mollet de derrière', 20, 1, ['Debout, les mains sur un mur, un pied loin derrière.', 'Plie le genou de devant. Derrière, la jambe reste tendue.', 'Garde le talon de derrière collé au sol.'], 'Si le mur bouge, arrête tout et préviens quelqu’un.'],
  papillon: ['Le papillon', 'L’intérieur des cuisses', 30, 0, ['Assise, colle tes plantes de pieds l’une à l’autre.', 'Tiens tes pieds et grandis-toi.', 'Laisse descendre tes genoux, sans appuyer dessus.'], 'Un papillon ne force jamais. Il a trop de classe.'],
  fente: ['La fente au ralenti', 'Le devant de la hanche', 20, 1, ['Un genou sur un tapis, l’autre pied devant.', 'Mains sur le genou de devant, dos droit.', 'Avance doucement les hanches.'], 'Ta fente d’escrime, mais jouée par un escargot.'],
  coquille: ['La coquille', 'Le bas du dos et les épaules', 30, 0, ['À genoux, assise sur tes talons.', 'Penche-toi jusqu’à poser le front au sol.', 'Allonge les bras devant toi, et respire.'], 'Fermée pour cause de repos. Repasse plus tard.'],
  squat: ['La chaise fantôme', 'Les cuisses et les fesses', 8, 0, ['Debout, pieds écartés comme tes épaules.', 'Fesses en arrière, comme pour t’asseoir.', 'Talons au sol, dos droit. Puis remonte.'], 'Il n’y a pas de chaise. Il n’y en a jamais eu.'],
  siege: ['Le trône invisible', 'Le devant des cuisses', 15, 0, ['Debout, le dos collé à un mur, les pieds un pas devant.', 'Glisse vers le bas, comme assise sur une chaise.', 'Laisse pendre tes bras, et respire.'], 'Une reine sans mobilier reste une reine.'],
  botte: ['La botte secrète', 'Les cuisses et l’équilibre', 6, 1, ['Un grand pas devant, les mains sur les hanches.', 'Descends tout droit, un genou vers le sol.', 'Remonte en poussant sur le pied de devant.'], 'Secrète, à condition de ne pas crier « touché » à chaque fois.'],
  pointes: ['La vue sur la mer', 'Les mollets', 10, 0, ['Debout, une main sur un mur.', 'Monte sur la pointe des pieds, très haut.', 'Redescends lentement, sans te laisser tomber.'], 'Tu vois mieux d’en haut ? Raconte. Moi, je vois tes chaussettes.'],
  mur: ['Le mur têtu', 'Les bras et les épaules', 8, 0, ['Debout, les mains sur un mur, les pieds loin derrière.', 'Plie les coudes : ton nez s’approche du mur.', 'Repousse, le corps droit comme une planche.'], 'Il n’a pas bougé. Il ne perd rien pour attendre.'],
  pompe: ['La pompe du mousse', 'Les bras et les épaules', 6, 0, ['À genoux, les mains au sol, loin devant.', 'Plie les coudes et descends, le dos droit.', 'Repousse le sol. La moitié du chemin compte aussi.'], 'Sur un bateau, la pompe sert à vider l’eau. Ici, c’est plus sec.'],
  crabe: ['Le crabe à l’envers', 'Les bras et les fesses', 8, 0, ['Assise, les mains derrière toi, les pieds à plat.', 'Pousse sur tes mains et tes pieds, et décolle.', 'Fais une table bien plate, puis redescends.'], 'Enfin une position normale.'],
  planche: ['La planche sans requins', 'Les abdos et le dos', 15, 0, ['Les avant-bras au sol, coudes sous les épaules.', 'Recule les pieds et décolle les genoux.', 'Le dos plat. S’il s’écroule, repose les genoux.'], 'Les requins étaient en option. J’ai dit non pour toi.'],
  pont: ['Le pont-levis', 'Les fesses et le bas du dos', 8, 0, ['Sur le dos, genoux pliés, pieds à plat.', 'Pousse sur tes pieds et lève le bassin.', 'Redescends sans claquer. Un pont, ça se respecte.'], 'Laisse passer les bateaux. Ils disent merci, eux.'],
  boussole: ['La boussole', 'Tout le dos et l’équilibre', 6, 1, ['À quatre pattes, le dos plat.', 'Allonge un bras devant, et la jambe opposée derrière.', 'Tiens sans pencher, puis ramène tout.'], 'Le nord est devant. Le sud a perdu une chaussure.']
};
const POSITION = {
  cou: 'Debout', echarpe: 'Debout', lune: 'Debout', dos: 'À quatre pattes', flamant: 'Debout', pli: 'Assise par terre', mollet: 'Debout', papillon: 'Assise par terre', fente: 'Un genou au sol', coquille: 'À genoux',
  squat: 'Debout', siege: 'Debout', botte: 'Debout', pointes: 'Debout', mur: 'Debout', pompe: 'À genoux', crabe: 'Assise par terre', planche: 'Sur les avant-bras', pont: 'Sur le dos', boussole: 'À quatre pattes'
};
const position = k => `<b class="posi${POSITION[k] === 'Debout' ? ' debout' : ''}">${POSITION[k]}</b>`;
const COINS = {
  etire: { type: 'lune', verbe: 'T’étirer', dessin: 'papillon', de: 'd’étirements', nom: 'Les étirements', ou: 'Ça tire où ?', intro: 'Après avoir bougé, ou marché deux minutes sur place. Doucement, sans à-coups, en respirant. Ça tire un peu, ça ne fait jamais mal.',
    stop: 'Ça tire trop ? Reviens un peu en arrière.', aide: ['Respire lentement. Souffle plus longtemps que tu n’inspires.', 'Ça tire un peu. Pas plus.'],
    fini: 'Tout en douceur. Relève-toi sans te presser.',
    l: { tous: ['Tous', Object.keys(ETIRE)], escrime: ['Après l’escrime', ['flamant', 'mollet', 'echarpe']], danse: ['Après la danse', ['fente', 'papillon', 'pli']], reveil: ['Au réveil', ['cou', 'lune', 'dos']], dodo: ['Avant de dormir', ['papillon', 'dos', 'coquille']] } },
  muscle: { type: 'foudre', verbe: 'Te muscler', dessin: 'squat', de: 'de musculation', nom: 'La musculation', ou: 'Ça travaille où ?', intro: 'Marche ou danse deux minutes d’abord. Bouge lentement, dos droit, sans bloquer ta respiration. Et un jour de repos entre deux fois.',
    stop: 'Ça fait mal, ou tout s’écroule ? Arrête-toi là.', aide: ['Respire. Souffle quand c’est difficile.', 'Lentement. La vitesse, garde-la pour l’épée.'],
    fini: 'Bois un peu d’eau. Demain, repos : c’est là que les muscles deviennent solides.',
    l: { tous: ['Tous', Object.keys(MUSCLE)], jambes: ['Jambes', ['squat', 'botte', 'pointes']], bras: ['Bras', ['mur', 'pompe', 'crabe']], centre: ['Dos et centre', ['planche', 'pont', 'boussole']], escrime: ['Pour l’escrime', ['botte', 'siege', 'boussole']] } }
};

/* ---------- Le menu ---------- */
let COIN = 'etire', FILTRE = 'tous', EXO = null, DUREE = 0, VIENT; // VIENT : l'écran d'avant. DUREE : 0 = conseillée, -1 = libre, sinon des secondes
const mots = k => G['e-' + k].mots, tour = k => G['e-' + k].t * G['e-' + k].p.length;
const dessinExo = (k, l, h, vif = '') => `<svg class="${vif}" data-g="e-${k}" viewBox="${G['e-' + k].vb || '6 -14 206 206'}" width="${l}" height="${h}" aria-hidden="true">${dessinGeste('t-' + k, .3)}</svg>`; // fixe dans la pose parlante ; « geste » : animé par mimer()
const combien = k => `${FICHES[k][3] ? '2 × ' : ''}${FICHES[k][2]} ${mots(k) ? 'fois' : 's'}`;
const entreeExos = () => `<div class="autre row"><span class="f">Ou plutôt</span>${Object.entries(COINS).map(([c, { dessin: k, verbe: n }]) => `<button class="carte row" onclick="exos('${c}','tous','troisDefis()')"><span class="socle">${dessinExo(k, 72, 72)}</span><span class="f">${n}</span></button>`).join('')}</div>`;
// Prête, on y va, l'autre côté ; et un repos entre deux exercices de musculation
const plan = (l, d = 0, encore) => l.flatMap((k, i) => {
  const [, , n, deux] = FICHES[k], rep = !d && !!mots(k), va = c => ({ k, c, q: 'va', rep, libre: d < 0, s: d < 0 ? 1e9 : d || (rep ? n * tour(k) : n) });
  return [...(i && COIN === 'muscle' ? [{ k, c: 0, q: 'repos', s: 12 }] : []), { k, c: 0, q: 'pret', s: rep && !encore ? 15 : 6 }, va(0), ...(deux && d >= 0 ? [{ k, c: 1, q: 'change', s: 6 }, va(1)] : [])];
});
function exos(c = COIN, f = c === COIN ? FILTRE : 'tous', vient = VIENT) {
  exoStop(); COIN = c; FILTRE = f; VIENT = vient; DUREE = 0;
  const o = COINS[c], l = o.l[f][1], tous = f === 'tous', s = plan(l).reduce((s, e) => s + e.s, 0);
  montrer(`<div class="col ecran"><div class="row tete">${retour(VIENT)}<div style="flex:1"><h1>${o.nom}</h1><b>${o.intro}</b></div>${tous ? '' : `<button class="btn" onclick="exoVa(COINS[COIN].l[FILTRE][1])">Enchaîner les trois<small>${Math.round(s / 60)} minutes environ</small></button>`}</div>
  <div class="seg" role="group" aria-label="Lesquels ?">${Object.entries(o.l).map(([k, [n]]) => `<button aria-pressed="${k === f}" onclick="exos(COIN,'${k}')">${n}</button>`).join('')}</div>
  <div class="${tous ? 'dix' : 'trois'}">${l.map((k, i) => `<button class="carte col" onclick="exo('${k}')">${tous ? '' : `<i class="rang f la">${i + 1}</i>`}<span class="socle">${tous ? dessinExo(k, 184, 180) : dessinExo(k, 316, 310, 'geste')}${position(k)}</span><span class="f nomx">${FICHES[k][0]}</span><span class="ou">${FICHES[k][1]}</span>${tous ? '' : `<span class="fais">${nomme(FICHES[k][4][1])}</span><b class="dur">${combien(k)}</b>`}</button>`).join('')}</div></div>`);
  if (!tous) mimer();
}

/* ---------- La fiche ---------- */
const pinceExo = t => `${img('pincette', 118)}<div class="abs bulle" id="pince" data-de="img[src*=pincette]" role="status"><span>${nomme(t)}</span></div>`;
const TEMPS = [[10, '10 s'], [20, '20 s'], [30, '30 s'], [45, '45 s'], [60, '1 min'], [-1, 'Libre']];
function coteExo(k) {
  const [, ou, n, deux, cs] = FICHES[k], o = COINS[COIN], d = DUREE, b = (v, h) => `<button aria-pressed="${d === v}" onclick="DUREE=${v};bip([523]);$('#fexo').innerHTML=coteExo('${k}')">${h}</button>`;
  return nomme(`<div class="row" style="gap:14px"><i class="feu"></i><span class="col"><b style="color:#8A5A32">${o.ou}</b><span class="f" style="font-size:25px">${ou}</span></span></div>
    <ol>${cs.map((c, i) => `<li><i class="rang f la">${i + 1}</i><span>${c}</span></li>`).join('')}</ol>
    <div class="col" style="gap:10px"><div class="seg temps" role="group" aria-label="Combien de temps ?">${b(0, `${n} ${mots(k) ? 'fois' : 's'}<small>conseillé</small>`)}${TEMPS.map(([v, t]) => b(v, t)).join('')}</div>
    <p><b>${d < 0 ? `Le chronomètre tourne jusqu’à ton Stop.` : `${d === 60 ? '1 minute' : d ? `${d} secondes` : mots(k) ? `${n} fois, lentement` : `${n} secondes`}${deux ? ', de chaque côté' : ''}.`}</b> ${o.stop}</p></div>
    <button class="btn" onclick="exoVa(['${k}'],DUREE)">C’est parti !</button>`);
}
function exo(k, dit) {
  exoStop();
  montrer(`<div class="ecran"></div><div class="scene fexo"><div class="row tete">${retour('exos()')}<h1>${FICHES[k][0]}</h1></div>
  <span class="socle abs" id="grand">${dessinExo(k, 546, 514, 'geste')}${position(k)}</span>${pinceExo(dit || FICHES[k][5])}<div class="abs carte col" id="fexo">${coteExo(k)}</div></div>`);
  mimer(); eveil(app.firstElementChild);
}

/* ---------- L'exercice : décompte, répétitions ou chronomètre libre ---------- */
const LIBRE_MAX = 300;
function exoVa(l, d = 0, encore) {
  bip([523]);
  const moi = EXO = { l, d, et: plan(l, d, encore), i: -1, tenu: [0, 0], s: 0, j: jour() }; // s : secondes passées, sans les pauses
  montrer(`<div class="ecran"></div><div class="scene fexo"><div class="row tete">${retour('exoArret()')}<h1 id="nomx" style="flex:1"></h1><span class="row" id="pasx" style="gap:10px"></span>${boutonSon('rond')}</div>
  <span class="socle abs" id="grand"></span>${pinceExo('')}
  <div class="abs carte col" id="fexo" style="align-items:center;text-align:center"><span class="f" id="quoi"></span>
    <span id="cadran"><svg width="270" height="270" viewBox="0 0 270 270"><circle cx="135" cy="135" r="118" fill="#FFF8E6" stroke="#E3C99A" stroke-width="22"/><circle id="arc" cx="135" cy="135" r="118" fill="none" stroke="#5A6BC0" stroke-width="22" stroke-linecap="round" stroke-dasharray="741.4" transform="rotate(-90 135 135)"/><circle cx="135" cy="135" r="129" fill="none" stroke="#3B2436" stroke-width="3"/><circle cx="135" cy="135" r="107" fill="none" stroke="#3B2436" stroke-width="3"/></svg><span class="f" id="chiffrex"></span></span>
    <b id="lequel"></b><span id="aidex" role="status"></span>
    <div class="row" style="gap:12px"><button class="btn sec" id="pausex" onclick="exoPause()">Pause</button>${d < 0 && FICHES[l[0]][3] ? '<button class="btn sec" id="autre" onclick="exoAutre()">L’autre côté</button>' : ''}<button class="btn sec" onclick="exoArret()">Stop</button></div></div></div>`);
  exoSuite(); eveil($('#fexo'));
  let av = performance.now();
  boucle($('#grand'), () => {
    const m = performance.now(), dt = Math.min(.5, (m - av) / 1000);
    av = m;
    if (EXO === moi && !moi.pause) { moi.s += dt; exoAvance(dt); }
  });
}
function exoSuite() {
  const e = EXO.et[++EXO.i], av = EXO.et[EXO.i - 1];
  if (!e) return exoFin();
  Object.assign(EXO, { t: 0, dit: -1, n: null });
  const f = FICHES[e.k], j = EXO.l.indexOf(e.k), va = e.q === 'va';
  if (av?.k !== e.k) {
    $('#nomx').textContent = f[0]; $('#pince span').innerHTML = nomme(f[5]); $('#grand').innerHTML = dessinExo(e.k, 546, 514) + position(e.k); queues();
    $('#pasx').innerHTML = EXO.l.length > 1 ? EXO.l.map((_, i) => `<i class="rang f ${i < j ? 'fait' : i === j ? 'la' : ''}">${i < j ? '✓' : i + 1}</i>`).join('') : '';
  }
  $('#grand svg').classList.toggle('miroir', !!e.c);
  $('#quoi').textContent = e.q === 'repos' ? 'Repos' : e.q === 'pret' ? POSITION[e.k] : e.q === 'change' ? 'Change de côté' : e.k === 'dos' ? 'Rond, puis creux' : 'Tiens la pose';
  $('#lequel').textContent = e.q === 'pret' ? 'Installe-toi' : f[3] ? e.c ? 'Deuxième côté' : 'Premier côté' : '';
  $('#arc').setAttribute('stroke', va ? '#5A6BC0' : '#E9A030');
  $('#chiffrex').style.fontSize = e.libre ? '76px' : '';
  if ($('#autre')) $('#autre').disabled = !va;
  if (av) bip(va ? [659, 784] : [784, 659]);
}
function exoAvance(dt) {
  const e = EXO.et[EXO.i], f = FICHES[e.k], o = COINS[COIN], g = G['e-' + e.k], va = e.q === 'va';
  const t = EXO.t += dt;
  if (e.libre) { EXO.tenu[e.c] += dt; if (EXO.tenu[0] + EXO.tenu[1] >= LIBRE_MAX) return exoFin(); }
  if (t >= e.s) { exoSuite(); return EXO && exoAvance(0); }
  // Le dessin suit la même horloge que le décompte
  $('#grand svg').innerHTML = dessinGeste((va && !g.mots ? 't-' : 'e-') + e.k, t);
  const reste = Math.ceil(e.s - t), h = EXO.tenu[e.c], r = Math.floor(t / tour(e.k)), n = e.libre ? mmss(Math.floor(h)) : e.rep ? f[2] - r : reste;
  $('#arc').setAttribute('stroke-dashoffset', (741.4 * (1 - (e.libre ? h % 60 / 60 : (calme ? reste : e.s - t) / e.s))).toFixed(1));
  if (n !== EXO.n) {
    EXO.n = n; $('#chiffrex').textContent = n;
    if (e.rep) { note(494, 0, .12, .06); parle(n > 1 ? String(n) : 'Dernière !'); }
    else if (va && !e.libre && n < 4) note(660, 0, .1, .06);
  }
  if (va && g.mots) { const p = [g.mots[0], 'Tiens', g.mots[1], 'Respire'][Math.floor(t / g.t) % 4]; if (p !== EXO.p) $('#quoi').textContent = EXO.p = p; } else EXO.p = '';
  // Les consignes passent une par une, et la voix les lit (sauf quand elle compte)
  const l = e.q === 'repos' ? [`Secoue les bras et les jambes. Ensuite : ${f[0]}.`] : e.q === 'pret' ? f[4].slice(0, e.s > 9 ? 3 : 1) : e.q === 'change' ? ['Relâche tout, puis recommence de l’autre côté.'] : [f[4][1], f[4][2], ...o.aide];
  const i = Math.min(l.length - 1, Math.floor(t / (e.libre ? 8 : Math.max(5, e.s / l.length))));
  if (i !== EXO.dit) {
    EXO.dit = i; $('#aidex').innerHTML = nomme(l[i]);
    if (!e.rep) parle((i ? '' : e.q === 'pret' ? `${f[0]}. ${POSITION[e.k]}. ` : va && g.mots ? 'C’est parti. ' : $('#quoi').textContent + '. ') + l[i]);
  }
}
function exoPause(muet) {
  const p = EXO.pause = !EXO.pause;
  $('#pausex').textContent = p ? 'Reprendre' : 'Pause';
  $('#pince span').innerHTML = nomme(p ? 'Pause accordée. Avec les honneurs.' : FICHES[EXO.et[EXO.i].k][5]); queues();
  if (!muet) parle(p ? 'Pause !' : 'On reprend !');
}
function exoAutre() {
  const { k, c, s } = EXO.et[EXO.i];
  EXO.et.push({ k, c: 1 - c, q: 'change', s: 6 }, { k, c: 1 - c, q: 'va', libre: 1, s });
  if (EXO.pause) exoPause(1);
  exoSuite();
}
function exoArret() {
  const { l, s } = EXO;
  if (s >= 1) return exoFin(1);
  if (GAIN.pts || GAIN.ev.length) return recolte();
  if (l.length > 1) exos(); else exo(l[0], COIN === 'etire' ? 'On s’arrête là. Les muscles ont bonne mémoire.' : 'On s’arrête là. Savoir s’arrêter, c’est du métier.');
}
// Tout s'arrête : voix, minuteur, écran allumé
function exoStop() { if (EXO) { parle(''); eveil(); if (S.exo) S.exo = null, sauver(); } EXO = null; }
document.addEventListener('visibilitychange', () => {
  if (!document.hidden || !EXO) return;
  if (!EXO.pause) exoPause(1);
  // L'iPad peut fermer l'appli sans prévenir : ce qui est fait attend dans la sauvegarde
  if (EXO.s >= 1) S.exo = [ACTIVITES.findIndex(x => x.type === COINS[COIN].type), EXO.s, EXO.j], sauver();
});
function exoFin(arret) {
  const { l, d, s, j, tenu: [a, b] } = EXO, o = COINS[COIN], m = s => mmss(Math.floor(s)), k = l.at(-1), i = ACTIVITES.findIndex(x => x.type === o.type), f = EFFORT[ACTIVITES[i].effort], libre = d < 0 && a >= 1;
  exoStop();
  const { e, pts, plein } = noteExo(i, s, j), n = Math.floor(s / 60) || Math.round(s);
  bip([523, 659, 784]); parle(arret ? 'C’est noté !' : 'C’est fait !');
  if (l.length > 1) { $('#nomx').textContent = o.l[FILTRE][0]; if (!arret) $('#pasx').innerHTML = l.map(() => '<i class="rang f fait">✓</i>').join(''); }
  $('.tete .rond').outerHTML = retour('recolte()');
  $('#pince span').innerHTML = nomme('J’ai noté le temps pour toi. Enfin, l’iPad l’a noté. Moi, j’ai supervisé.'); queues();
  $('#grand').innerHTML = dessinExo(k, 546, 514, 'geste'); mimer();
  $('#fexo').innerHTML = nomme(`<span class="f" style="font-size:42px">${arret ? 'C’est noté !' : 'C’est fait !'}</span>
    <div><div class="f" style="font-size:88px;line-height:1;color:#A8432F">+ ${n} ${s < 60 ? 's' : 'min'}</div><b style="font-size:22px">${o.de}, déjà notée${s_(n)}</b></div>
    <div class="row jourx"><div class="col">${img('t_' + o.type, 54)}<span><b>${j === jour() ? 'Aujourd’hui' : 'Hier'}</b><span class="f">${e.m ? duree(e.m) : e.s + ' s'}</span>${o.de}</span></div><div class="col"><span class="bx">${eclairs(ACTIVITES[i].effort)}</span><span><b>Gagné</b><span class="f">+${pts} point${s_(pts)}</span>${plein ? 'le plein du jour est fait !' : `${String(f).replace('.', ',')} par minute`}</span></div></div>
    ${libre ? `<span class="f" id="tenu">${m(a)}<small>${b < 1 ? 'sans lâcher' : 'premier côté'}</small>${b < 1 ? '' : `${m(b)}<small>deuxième côté</small>`}</span>` : ''}${libre && e.m ? '' : `<p>${e.m ? o.fini : `Encore ${60 - e.s} seconde${s_(60 - e.s)} aujourd’hui, et ça fera une minute. Les petits exercices s’additionnent.`}</p>`}
    <div class="row" style="gap:14px;align-self:stretch"><button class="btn sec" style="flex:1;padding:0" onclick="exoVa(${JSON.stringify(l).replace(/"/g, "'")},${d},1)">Encore une fois</button><button class="btn" style="flex:1.2;padding:0" onclick="recolte()">Continuer</button></div>`);
  [$('.tete'), $('#fexo')].forEach(patiente);
}
