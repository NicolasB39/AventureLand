/* ---------- Les îles grandissent : un ajout par niveau de blason ---------- */
const GRANDIT = ['un drapeau', 'des lanternes', 'une barque', 'sa statue', 'un feu d’artifice, chaque soir', 'une pluie d’or'];
// Sur la carte : drapeau, guirlande (deux bouts), barque, statue, puis l'échelle ; f = hauteur du feu d'artifice
const PLACES = {
  acier: { d: [40, 440], l: [92, 452, 262, 452], b: [-4, 506], s: [303, 440], k: 1, f: 170 }, air: { d: [312, 292], l: [352, 300, 480, 300], b: [586, 330], s: [528, 296], k: .8, f: 90 },
  eau: { d: [498, 432], l: [560, 472, 690, 472], b: [806, 482], s: [745, 448], k: .85, f: 300 }, plante: { d: [258, 606], l: [300, 628, 450, 628], b: [226, 664], s: [540, 612], k: 1, f: 370 },
  foudre: { d: [574, 682], l: [640, 722, 780, 722], b: [900, 742], s: [846, 690], k: 1, f: 440 }, roche: { d: [856, 545], l: [930, 584, 1064, 584], b: [1122, 640], s: [1136, 560], k: .95, f: 320 },
  feu: { d: [702, 328], l: [752, 350, 884, 350], b: [980, 372], s: [936, 322], k: .85, f: 40 }, lune: { d: [978, 222], l: [1012, 246, 1112, 246], b: [962, 282], s: [1148, 222], k: .7, f: 50 }
};
const TEINTES = { acier: '#C9503F', air: '#9A6FD0', eau: '#2F9FB5', plante: '#5E9A4A', foudre: '#E9A52E', roche: '#8A6A54', feu: '#E2622B', lune: '#5A5FB0' };
const taille_ = type => niveau(temps(ACTIVITES.findIndex(a => a.type === type)));
function decorsIles() {
  const nuit = moment() !== 'jour', xp = calcul().xp;
  return ILES.map(({ type, nom }) => {
    const n = taille_(type), { d, l, b, s, k } = PLACES[type];
    if (n < 0) return '';
    const [x1, y1, x2, y2] = l, long = x2 - x1, bas = 12, haut = 34 * k, courbe = u => 4 * bas * u * (1 - u), id = CREATURES.find(c => c.type === type).id;
    const poteau = x => `<path d="M${x} ${y1}V${y1 - haut}" stroke="#3B2436" stroke-width="5"/><path d="M${x} ${y1}V${y1 - haut}" stroke="#A8703E" stroke-width="2.500"/>`;
    const lampions = [1, 2, 3, 4, 5].map(i => { const u = i / 6, x = x1 + long * u, y = y1 - haut + courbe(u) + 6; return `${nuit ? `<circle class="lueur" cx="${x}" cy="${y}" r="15" fill="#FFD76A" opacity=".35"/>` : ''}<circle cx="${x}" cy="${y}" r="${5.5 * k + 1}" fill="${nuit ? '#FFE89A' : ['#F2BF3F', '#D9604A', '#7FC4B8'][i % 3]}" stroke="#3B2436" stroke-width="1.500"/>`; }).join('');
    return `${n > 0 ? `<svg class="abs" style="left:0;top:0;width:1180px;height:820px;overflow:visible;pointer-events:none">${poteau(x1)}${poteau(x2)}<path d="M${[0, .2, .4, .6, .8, 1].map(u => `${x1 + long * u} ${y1 - haut + courbe(u)}`).join('L')}" fill="none" stroke="#3B2436" stroke-width="1.800"/>${lampions}</svg>` : ''}
    ${n > 1 ? `<div class="abs" style="left:${b[0] - 32 * k}px;top:${b[1] - 34 * k}px;width:${64 * k}px;pointer-events:none"><svg class="roulis" viewBox="0 0 64 44" style="display:block"><ellipse cx="32" cy="37" rx="30" ry="5" fill="#F4FBEF" opacity=".55"/><path d="M4 22Q10 38 22 38H44Q56 37 61 20Q34 28 4 22Z" fill="${TEINTES[type]}" stroke="#3B2436" stroke-width="3" stroke-linejoin="round"/><path d="M8 28Q32 34 57 27" fill="none" stroke="#FFF6DE" stroke-width="2.500"/><path d="M16 14L46 34" stroke="#3B2436" stroke-width="5" stroke-linecap="round"/><path d="M16 14L46 34" stroke="#D8A66A" stroke-width="2.500" stroke-linecap="round"/></svg></div>` : ''}
    ${n > 2 ? `<div class="abs statue" style="left:${s[0] - 24 * k}px;top:${s[1] - 58 * k}px;width:${48 * k}px"><img src="${src(id + Math.max(1, stade(xp[id] || 0)))}" alt="" width="${48 * k}" height="${48 * k}"><svg viewBox="0 0 48 16"><path d="M8 2H40L44 14H4Z" fill="#B9B3AC" stroke="#3B2436" stroke-width="2.500" stroke-linejoin="round"/></svg></div>` : ''}
    <button class="abs drapeau" style="left:${d[0] - 8}px;top:${d[1] - 58 * k}px;width:${48 * k}px;height:${60 * k}px" onclick="grandit('${type}')" aria-label="${nom}, niveau ${n + 1}"><svg viewBox="0 0 48 60" width="100%" height="100%" style="overflow:visible"><path d="M8 58V6" stroke="#3B2436" stroke-width="6" stroke-linecap="round"/><path d="M8 58V6" stroke="#D8A66A" stroke-width="2.500" stroke-linecap="round"/><g class="flotte_"><path d="M10 7Q22 1 32 8T46 10L38 19 45 29Q34 32 26 27T10 28Z" fill="${TEINTES[type]}" stroke="#3B2436" stroke-width="2.500" stroke-linejoin="round"/>${[...Array(Math.min(n + 1, 3)).keys()].map(i => `<circle cx="${17 + i * 8}" cy="18" r="2.600" fill="#FFF6DE"/>`).join('')}</g></svg></button>`;
  }).join('');
}
function grandit(type) {
  const i = ACTIVITES.findIndex(a => a.type === type), n = taille_(type), nx = NIVEAUX[n + 1];
  bip([523, 784]);
  murmure(`${ileDe(type).nom}. ${ACTIVITES[i].nom} : ${duree(temps(i))}. ${nx && n < 4 ? `À ${nx.h} h, ${GRANDIT[n + 1]} !` : 'On la voit de l’autre bout de la mer.'}`);
}
// Feux d'artifice et pluie d'or, dessinés avec la carte
function fetesIles(g, t, al, rond) {
  ILES.forEach(({ type }, i) => {
    const n = FETES[type], { d, s, f } = PLACES[type], cx = (d[0] + s[0]) / 2;
    if (n > 4) for (let k = 0; k < 9; k++) { const u = (t * .16 + al(k + i * 11)) % 1; rond(d[0] + al(k * 3 + i) * (s[0] - d[0]), f + 40 + u * (s[1] - f - 40), 2.2, '#FFE27A', Math.sin(Math.PI * u) * (.5 + .5 * Math.sin(t * 6 + k))); }
    if (n < 4 || moment() === 'jour' || moment() === 'matin') return;
    const c = (t + i * 2.7) % 8, m = Math.floor((t + i * 2.7) / 8), x = cx + (al(m + i) - .5) * 80, y = f + al(m * 3 + i) * 30, coul = ['#FFDE6B', '#FF8E7B', '#8FE8F0', '#D0A8FF'][Math.floor(al(m * 7 + i) * 4)];
    if (c < .8) rond(x, s[1] - (s[1] - y) * c / .8, 2.5, '#FFF6DE', .9);
    else if (c < 2.4) { const u = (c - .8) / 1.6, r = 62 * (1 - (1 - u) ** 3); for (let k = 0; k < 26; k++) { const a = k * .2417, q = k % 2 ? 1 : .6; rond(x + Math.cos(a) * r * q, y + Math.sin(a) * r * q + 26 * u * u, 2.6 * (1 - u) + .7, k % 3 ? coul : '#FFF6DE', 1 - u); } }
  });
}
let FETES = {};

/* ---------- La météo : elle change matin et après-midi ---------- */
const graine = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261) / 4294967296;
// Hasard qui suit la date : le même toute la demi-journée
function meteo(d = new Date()) {
  const m = d.getMonth(), r = graine(`${iso(d)}${d.getHours() < 13 ? 'matin' : 'soir'}meteo`), hiver = m === 11 || m < 2;
  const temps = hiver ? [['neige', .3], ['pluie', .1], ['brume', .12], ['vent', .1]] : [['pluie', .13], ['arc', .14], ['brume', .08], ['vent', .13]];
  let s = 0;
  return temps.find(([, p]) => r < (s += p))?.[0] || 'soleil';
}
const METEO_PINCETTE = {
  pluie: ['Il pleut. Moi, je vis dans l’eau. Je ne vois pas la différence.', 'Rentre la voile. Non, l’autre. Il n’y en a qu’une.', 'La pluie, c’est la mer qui revient par le haut.'],
  arc: ['Un arc-en-ciel. J’ai cherché le trésor au pied. Il y avait un caillou.', 'Sept couleurs. J’en aurais mis six.'],
  brume: ['On n’y voit rien. C’est le moment de dire que je connais la route.', 'La brume, ça ne me rassure jamais. Tu sais pourquoi.'],
  vent: ['Le vent se lève. Accroche tes cheveux.', 'Ça souffle ! J’ai perdu mon chapeau. Je n’avais pas de chapeau.'],
  neige: ['Il neige. Mes pinces font des bonshommes. Ils sont tous de profil.', 'De la neige sur la mer. Personne ne lui a dit que ça ne tiendrait pas.']
};
const METEO_ILES = {
  pluie: { acier: 'La pluie ? Ça rouille. Je proteste officiellement.', air: 'Mes plumes ! Ma mise en plis !', eau: 'Enfin un temps normal !', plante: 'Encore. ENCORE. J’ai soif depuis mardi.', feu: 'Pschhh. Ne ris pas. Pschhh.', foudre: 'De l’eau et de l’électricité. Recule un peu.', roche: 'Je brille ! Regarde comme je brille !', lune: 'Le bruit de la pluie… parfait… zzz.' },
  neige: { acier: 'J’ai froid au métal.', air: 'Une valse avec un flocon. Il ne mène pas très bien.', eau: 'Je deviens un glaçon. Avec beaucoup de dignité.', plante: 'Mes racines grelottent. Tu entends ?', feu: 'Je fais fondre le quartier. Service gratuit.', foudre: 'Boule de neige électrique. J’invente, là.', roche: 'J’ai un chapeau blanc. Très chic.', lune: 'Tout est blanc et silencieux. Mon chef-d’œuvre.' },
  vent: { acier: 'Ça siffle dans mon armure. C’est presque un air.', air: 'Mon jour préféré !', eau: 'Des vagues ! Des vraies !', plante: 'Je plie, mais je râle.', feu: 'Qui a ouvert la fenêtre ?', foudre: 'Je rebondis de travers.', roche: 'Du vent ? Quel vent ?', lune: 'Ma couverture ! Elle s’envole !' }
};
function peintMeteo(g, t, al, nuit, q) {
  const m = q || meteo(), W = 1713, H = 949, X = x => ((x % W) + W) % W - 267, Y = y => ((y % H) + H) % H - 64;
  if (m === 'pluie' || m === 'brume') { g.globalAlpha = 1; g.fillStyle = m === 'pluie' ? '#23305A40' : '#DDE4EE24'; g.fillRect(-267, -64, W, H); }
  if (m === 'pluie' || m === 'arc') {
    const n = m === 'pluie' ? 110 : 34;
    g.strokeStyle = '#E4F3FF'; g.lineWidth = 2; g.globalAlpha = .62; g.beginPath();
    for (let k = 0; k < n; k++) { const x = X(al(k) * W - t * 120), y = Y(al(k + 200) * H + t * (620 + 200 * al(k + 9))); g.moveTo(x, y); g.lineTo(x - 5, y + 24); }
    g.stroke();
    if (m === 'pluie') MER.forEach(([x, y], k) => { const u = (t * 1.1 + al(k)) % 1; g.globalAlpha = .7 * (1 - u); g.lineWidth = 1.6; g.beginPath(); g.ellipse(x + 40 * al(Math.floor(t * 1.1 + al(k)) + k), y, 3 + 13 * u, 1 + 4 * u, 0, 0, 7); g.stroke(); });
  }
  if (m === 'arc' && !nuit) ['#E9604E', '#F2A33A', '#F7DE6B', '#7FC46A', '#58B4D0', '#5A6FC0', '#9A6FD0'].forEach((c, i) => { g.globalAlpha = .3 + .05 * Math.sin(t * .4); g.strokeStyle = c; g.lineWidth = 9.5; g.beginPath(); g.arc(640, 330, 470 - i * 9, 3.32, 6.1); g.stroke(); });
  if (m === 'brume') for (let k = 0; k < 9; k++) {
    const x = X(al(k) * W + t * (7 + 6 * al(k + 5))), y = 120 + al(k + 30) * 640, r = 170 + 120 * al(k + 60), f = g.createRadialGradient(0, 0, 0, 0, 0, r);
    f.addColorStop(0, '#EEF2F8'); f.addColorStop(1, '#EEF2F800'); g.save(); g.translate(x, y); g.scale(1.7, .42); g.globalAlpha = .42; g.fillStyle = f; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore();
  }
  if (m === 'vent') for (let k = 0; k < 9; k++) {
    const u = (t * (.22 + .1 * al(k)) + al(k + 40)) % 1, x = -330 + u * 1840, y = 60 + al(k + 70 + Math.floor(t * .2)) * 700;
    g.globalAlpha = .55 * Math.sin(Math.PI * u); g.strokeStyle = '#FFFFFF'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 130, y + 7); g.bezierCurveTo(x - 60, y - 12, x - 20, y + 12, x + 30, y); g.bezierCurveTo(x + 62, y - 9, x + 58, y - 36, x + 38, y - 30); g.stroke();
    g.save(); g.globalAlpha = Math.sin(Math.PI * u); g.translate(x + 60, y + 20 * Math.sin(t * 3 + k)); g.rotate(t * 4 + k); g.fillStyle = ['#D9662E', '#9CC46A', '#F2BD3A'][k % 3]; g.beginPath(); g.ellipse(0, 0, 6, 2.8, 0, 0, 7); g.fill(); g.restore();
  }
  if (m === 'neige') { g.fillStyle = '#FFFFFF'; for (let k = 0; k < 130; k++) { g.globalAlpha = .55 + .4 * al(k + 80); g.beginPath(); g.arc(X(al(k) * W + 24 * Math.sin(t * .7 + k) - t * 14), Y(al(k + 300) * H + t * (34 + 40 * al(k + 7))), 2 + 2.8 * al(k + 11), 0, 7); g.fill(); } }
}
const PARAPLUIE = `<svg class="parapluie" viewBox="0 0 60 50" aria-hidden="true"><path d="M30 8V44Q30 49 35 47" fill="none" stroke="#3B2436" stroke-width="3" stroke-linecap="round"/><path d="M4 26Q8 5 30 4T56 26Q50 20 43 26 37 20 30 26 23 20 17 26 10 20 4 26Z" fill="#D9604A" stroke="#3B2436" stroke-width="2.500" stroke-linejoin="round"/></svg>`;
const BONHOMME = `<svg class="abs" style="left:1078px;top:196px;pointer-events:none" width="34" height="46" viewBox="0 0 40 54" aria-hidden="true"><circle cx="20" cy="38" r="14" fill="#FFF" stroke="#3B2436" stroke-width="2.500"/><circle cx="20" cy="17" r="10" fill="#FFF" stroke="#3B2436" stroke-width="2.500"/><path d="M20 18l12 3-12 1Z" fill="#E9803A"/><circle cx="17" cy="14" r="1.600" fill="#3B2436"/><circle cx="23" cy="14" r="1.600" fill="#3B2436"/><path d="M11 25Q20 31 29 25" fill="none" stroke="#C9503F" stroke-width="4"/></svg>`;

/* ---------- Les rencontres : deux créatures se rendent visite ---------- */
// [qui parle en premier, chez qui, répliques à tour de rôle] ; '' = n'importe qui
const SCENES = [
  ['cactounet', 'poulpito', 'Personne ne veut de mes câlins.', 'J’ai huit bras et aucun instinct de survie. Viens là.', '…', 'Aïe. Aïe. Aïe. Ça vaut le coup. Aïe.'],
  ['braisette', 'plouffon', 'Si tu m’éclabousses, je m’éteins.', 'Si tu me chauffes, je m’évapore.', 'On reste amis, mais de loin.', 'Trois mètres ?', 'Quatre.'],
  ['piquoti', 'casserolin', 'En garde !', 'Je suis une marmite.', 'Et alors ?', 'Et alors, rien. Je préviens les voisins : ça va faire du bruit.'],
  ['foncargot', 'rocaillou', 'Je suis l’escargot le plus rapide du monde.', 'Tu es parti de chez toi quand ?', 'Mardi.', 'Tu habites à deux mètres.', 'Et je les ai faits d’une traite.'],
  ['chouettoile', 'dodolune', 'Tu vois celle-là, tout là-haut ? C’est Gérard.', 'Hmm.', 'Il a quatre milliards d’années.', 'Et il brille encore à cette heure-ci ? Il devrait dormir.'],
  ['valsouris', 'plumeau', 'Un, deux, trois. Un, deux…', 'ATCHOUM !', 'Il n’y a pas de quatre, dans une valse.', 'Maintenant, si.'],
  ['pimentin', 'braisette', 'Je ne pique pas du tout.', 'Alors pourquoi je pleure ?', 'L’émotion.'],
  ['ampoulot', 'boingrelot', 'J’ai une idée !', 'Boing ?', 'C’était exactement mon idée.'],
  ['cactounet', 'mousseron', 'Tu es fâché ?', 'Non.', 'Et là ?', 'C’est ma tête.', 'Et maintenant ?', 'Maintenant, oui.'],
  ['casserolin', 'braisette', 'JE BOUS ! Personne ne comprend ma colère !', 'Tu es assis sur ma queue.', '… Ah.', 'Reste. L’eau est presque prête pour le thé.'],
  ['rocaillou', 'dodolune', 'Tu fais quoi ?', 'Rien.', 'C’est difficile ?', 'Au début. Ensuite, on se perfectionne.'],
  ['poulpito', 'plouffon', 'J’ai perdu une chaussette.', 'Tu en as huit.', 'Sept.', 'Le compte est bon. Moi, je n’ai même pas de pieds.'],
  ['valsouris', 'piquoti', 'Tu danses ?', 'Je combats.', 'Un pas en avant, un pas en arrière, une main levée ?', 'Exactement.', 'Donc, tu danses.'],
  ['chouettoile', 'ampoulot', 'Tu peux t’éteindre ? Je compte les étoiles.', 'Mais je t’éclaire !', 'Justement.', '… J’ai une idée ! Je m’éteins !'],
  ['', '', 'J’ai oublié ce que je venais te dire.', 'C’était important ?', 'Sûrement. J’ai traversé la mer.'],
  ['', '', 'Tu crois que {n} nous voit ?', 'Là ? Maintenant ?', 'Fais comme si de rien n’était.', '… Et je fais quoi de mes bras ?'],
  ['', '', 'Pincette dit que c’est lui qui a construit les îles.', 'Toutes ?', 'Sauf celle qui a un défaut.', 'Et c’est laquelle ?', 'La nôtre.'],
  ['', '', 'On fait la course ?', 'Jusqu’où ?', 'Jusqu’à ce que l’un de nous regrette.', 'J’ai gagné.'],
  ['', '', 'Il y a quoi, de l’autre côté de la mer ?', 'De la mer.', 'Et après ?', 'Un grand cadre noir, il paraît. Et une main.', '…', 'Je plaisante. Je crois.'],
  ['', '', 'Je t’ai apporté un cadeau.', 'C’est un caillou.', 'C’est l’intention qui pèse.'],
  ['', '', 'Il nous faut un nom d’équipe.', '« {b} et les autres » ?', 'On est deux.', 'Justement. Ça fait plus grand.'],
  ['', '', 'Tu me trouves comment, aujourd’hui ?', 'Comme hier.', 'Et hier, j’étais comment ?', 'Formidable. Mais ne t’y habitue pas.']
];
// La même rencontre pendant six heures ; les scènes écrites pour deux créatures précises passent d'abord
function rendezVous(xp) {
  const ids = Object.keys(xp).filter(id => id !== S.ami).sort();
  if (ids.length < 2 || auLit()) return;
  const d = new Date(), g = `${iso(d)}${Math.floor(d.getHours() / 6)}`, l = SCENES.filter(s => !s[0] || ids.includes(s[0]) && ids.includes(s[1])), poids = l.flatMap(s => s[0] ? [s, s, s] : [s]), s = poids[Math.floor(graine(g + 'scene') * poids.length)];
  const a = s[0] || ids[Math.floor(graine(g + 'a') * ids.length)], reste = ids.filter(x => x !== a), b = s[1] || reste[Math.floor(graine(g + 'b') * reste.length)];
  return { a, b, l: s.slice(2) };
}
function visite(xp) {
  const r = rendezVous(xp);
  if (!r) return '';
  const [x, y] = ileDe(creature(r.b).type).sol, st = id => stade(xp[id]), w = id => 50 + 6 * st(id), la = w(r.a) + w(r.b) - 6;
  return `<button class="abs rdv" style="left:${x - la / 2}px;top:${y - w(r.b)}px;width:${la}px;height:${w(r.b)}px" onclick="rencontre()" aria-label="${creature(r.a).noms[st(r.a) - 1]} rend visite à ${creature(r.b).noms[st(r.b) - 1]}"><span class="papote" aria-hidden="true"><i></i><i></i><i></i></span><span class="abs" style="left:0;bottom:0">${perso(r.a, st(r.a), w(r.a), {})}</span><span class="abs" style="right:0;bottom:0;transform:scaleX(-1)">${perso(r.b, st(r.b), w(r.b), {})}</span></button>`;
}
function rencontre(n = 0) {
  const xp = calcul().xp, r = RDV || rendezVous(xp);
  if (!r) return carte();
  RDV = r;
  const nom = id => creature(id).noms[stade(xp[id]) - 1], qui = n % 2 ? 'b' : 'a', fin = n === r.l.length - 1, dit = nomme(r.l[n].replace('{a}', nom(r.a)).replace('{b}', nom(r.b)));
  if (!n) {
    montrer(`<img class="abs" src="${decor(ileDe(creature(r.b).type).fond)}" alt="" style="width:100%;height:100%;object-fit:cover"><div class="abs" style="inset:0;background:linear-gradient(#2B2140A0,#2B214000 40% 70%,#2B2140A0)"></div>
    <div class="abs row" style="left:28px;top:24px;gap:16px;color:#FFF6DE">${retour('RDV=null;carte()')}<h1 class="f titre" style="font-size:34px;--o:3px">${nom(r.a)} rend visite à ${nom(r.b)}</h1></div>
    <div class="scene" style="pointer-events:none"><div class="abs" id="ra" style="left:170px;bottom:96px">${perso(r.a, stade(xp[r.a]), 330, {})}</div><div class="abs" id="rb" style="right:170px;bottom:96px">${perso(r.b, stade(xp[r.b]), 330, {})}</div><div class="abs bulle" id="cause" role="status" style="width:max-content;max-width:430px;font-size:21px"></div></div>
    <div class="abs row" style="left:0;right:0;bottom:26px;justify-content:center"><button class="btn" id="suivre"></button></div>`);
    ambiance(creature(r.b).type);
  }
  const c = $('#cause'), e = $('#r' + qui);
  c.dataset.de = `#r${qui} img[src*=${creature(r[qui]).id}]`; c.style.cssText += `;left:${qui === 'a' ? '330px' : 'auto'};right:${qui === 'a' ? 'auto' : '330px'};bottom:${96 + 330 * (1 - POSE[r[qui]][stade(xp[r[qui]]) - 1][1] / 240) + 44}px`;
  c.textContent = dit; queues();
  if (!calme) { c.animate([{ transform: 'scale(.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], 200); e.animate([{ transform: 'none' }, { transform: 'translateY(-22px)' }, { transform: 'none' }], 320); }
  cri(r[qui], stade(xp[r[qui]]));
  Object.assign($('#suivre'), { textContent: fin ? 'Les laisser tranquilles' : 'Et ensuite ?', onclick: () => fin ? (RDV = null, carte()) : rencontre(n + 1) });
}
let RDV;

/* ---------- La bouteille à la mer : un mot écrit dans l'espace parent ---------- */
const motNeuf = () => S.mots.find(m => !m.lu);
const BOUTEILLE = `<svg viewBox="0 0 70 60" width="74" height="64" aria-hidden="true"><ellipse cx="35" cy="50" rx="31" ry="6" fill="#F4FBEF" opacity=".6"/><g transform="rotate(-24 35 32)"><path d="M12 20H42Q48 20 51 25H60V37H51Q48 42 42 42H12Q5 42 5 31T12 20Z" fill="#A9E2D2CC" stroke="#3B2436" stroke-width="3" stroke-linejoin="round"/><path d="M60 26h7v10h-7Z" fill="#B9814E" stroke="#3B2436" stroke-width="2.500" stroke-linejoin="round"/><path d="M14 25H37V37H14Z" fill="#FFF3D2" stroke="#8A5A32" stroke-width="2"/><path d="M18 29H33M18 33H28" stroke="#8A5A32" stroke-width="1.600"/><path d="M11 25Q9 29 10 33" fill="none" stroke="#FFFFFF" stroke-width="2.500" stroke-linecap="round"/></g></svg>`;
const bouteille = () => motNeuf() ? `<button class="abs bouteille roulis" style="left:436px;top:352px" onclick="ouvreMot()" aria-label="Une bouteille à la mer">${BOUTEILLE}</button>` : '';
const papierMot = (m, l = 620) => `<div class="mot" style="width:${l}px"><p>${esc(m.m)}</p>${m.de ? `<b>${esc(m.de)}</b>` : ''}</div>`;
function ouvreMot() {
  const m = motNeuf();
  if (!m) return carte();
  m.lu = jour(); sauver();
  bip([784, 659, 784, 1047]);
  rayons('#2F6F84', '#3D8296', titre('Une bouteille à la mer !', 'Il y a un mot dedans. Il est pour toi.'), `<div class="pop">${papierMot(m)}</div>`, `<button class="btn" onclick="${motNeuf() ? 'ouvreMot()' : `carte('Je n’ai pas lu ton mot. Enfin, juste le début. Et la fin.')`}">Je le garde</button>`);
  lance(590, 420, 14, 'etoile');
}
function envoieMot() {
  const m = $('#mot').value.trim().slice(0, 220), de = $('#motde').value.trim().slice(0, 24);
  if (!m) return $('#mot').focus();
  S.mots.push({ t: Date.now(), m, de }); sauver(); parent('La bouteille est à la mer');
}
const retireMot = t => { S.mots = S.mots.filter(m => m.t !== t); sauver(); parent('Mot retiré'); };
function formulaireMot() {
  const att = S.mots.filter(m => !m.lu), lus = S.mots.length - att.length;
  return `<div class="col" style="gap:10px"><h2>Une bouteille à la mer</h2><label for="mot">Un mot pour elle. Elle le trouvera sur la carte.</label><textarea id="mot" maxlength="220" rows="3"></textarea><div class="row" style="gap:10px"><input id="motde" maxlength="24" placeholder="Signature" aria-label="Signature" value="${esc(S.mots.at(-1)?.de || '')}" style="flex:1;min-width:0"><button class="b n" onclick="envoieMot()">Envoyer</button></div>
  ${att.map(m => `<div class="row" style="gap:10px"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">En mer : ${esc(m.m)}</span><button class="lien" onclick="retireMot(${m.t})">Retirer</button></div>`).join('')}${lus ? `<span>${lus} mot${s_(lus)} déjà lu${s_(lus)}.</span>` : ''}</div>`;
}
