// Petites aides communes au jeu et à la page parents
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const s_ = n => n > 1 ? 's' : '';
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const jour = (dec = 0) => { const d = new Date(); d.setDate(d.getDate() + dec); return iso(d); };
const date = j => { const [a, m, d] = j.split('-').map(Number); return new Date(a, m - 1, d); };
const duree = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2, '0') : '');

const TYPES = {
  acier: 'Acier', air: 'Air', eau: 'Eau', plante: 'Plante',
  feu: 'Feu', foudre: 'Foudre', roche: 'Roche', lune: 'Lune'
};

const TEINTES = { acier: '#C9503F', air: '#9A6FD0', eau: '#2F9FB5', plante: '#5E9A4A', foudre: '#E9A52E', roche: '#8A6A54', feu: '#E2622B', lune: '#5A5FB0' };

// Points gagnés par minute selon l'effort de l'activité (1, 2 ou 3 éclairs)
const EFFORT = [0, 1, 1.5, 2];
const ACTIVITES = [
  { nom: 'Escrime', effort: 3, de: 'de l’escrime', type: 'acier', mot: 'Touché ! Non, pas moi. Range ça tout de suite.' },
  { nom: 'Danse', effort: 2, de: 'de la danse', type: 'air', mot: 'Moi, j’ai le tournis rien qu’à marcher de côté.' },
  { nom: 'Piscine', effort: 2, de: 'de la piscine', type: 'eau', mot: 'Enfin quelqu’un qui sent plus le chlore que moi la vase.' },
  { nom: 'Marche', effort: 1, de: 'de la marche', type: 'plante', mot: 'Tout droit ? Quelle drôle d’idée. Essaie sur le côté.' },
  { nom: 'Course, jeux physiques', court: 'Course, jeux', effort: 3, de: 'de la course', type: 'feu', mot: 'Tu courais après quoi ? Ça avait l’air urgent.' },
  { nom: 'Musculation', effort: 2, de: 'de la musculation', type: 'foudre', mot: 'Tu as soulevé quoi ? Moi, je porte ma carapace toute la journée.' },
  { nom: 'Courir/jouer avec Bucky', court: 'Avec Bucky', effort: 2, de: 'des jeux avec Bucky', type: 'roche', mot: 'Qui a gagné, Bucky ou toi ? Il dit que c’est lui.' },
  { nom: 'Étirements', effort: 1, de: 'des étirements', type: 'lune', mot: 'Toucher ses pieds, facile. Moi, il faut que j’en touche dix.' }
];

// Celles que le chrono, un cours ou un parent comptent ; les deux autres se comptent toutes seules (exos.js)
const A_LA_MAIN = [...ACTIVITES.keys()].filter(i => !['foudre', 'lune'].includes(ACTIVITES[i].type));
// Limites communes au jeu et à la page parents
const DUREES_COURS = [30, 45, 60, 75, 90, 105, 120], COURS_MAX = 8, SORTIE_MAX = 180, LONG_MOT = 220, LONG_NOM = 24;
// Une ligne par jour et par activité. Le journal arrive du plus récent au plus ancien : les groupes et leurs lignes aussi
const groupes = l => Object.values(l.reduce((m, e) => ((m[e.j + e.a] ||= []).push(e), m), {}));
const somme = l => l.reduce((s, e) => s + e.m, 0);
const nomCourt = a => a.court || a.nom;
// Comptée par l’iPad lui-même : son heure est sûre
const sure = e => e.o === 'chrono' || e.o === 'exos';
// Temps libre à l’instant t, en minutes : depuis chaque ligne, le temps passé moins ce qui est noté ensuite (une réponse ne prend pas de place). Rend la meilleure fenêtre : de, son début, et pris, ce qui la remplit
const tempsLibre = (l, t) => l.reduce((r, x, i) => {
  // Le chrono et les exercices ont pu commencer avant la fenêtre : seul ce qui tient dedans compte
  const pris = l.slice(i + 1).filter(e => !e.q).map(e => ({ a: e.a, m: Math.min(e.m + (e.s || 0) / 60, sure(e) ? (e.id - x.id) / 6e4 : Infinity) })), libre = Math.max(0, (t - x.id) / 6e4 - somme(pris));
  // À égalité, la plus courte : un chrono à cheval sur le début n'y paraît pas raccourci
  return i && libre < r.libre - 1e-6 ? r : { libre, de: x.id, pris };
}, { libre: Infinity, de: 0, pris: [] });
// id : instant où la ligne a été notée ; d : celui du premier exercice du jour
const datee = id => id > 16e11 && id < 1e13;
const debut = (d, id) => Number.isSafeInteger(d) && datee(d) && d <= id && { d };
// Les heures du premier et du dernier instant de saisie : aucune si tout n'a pas été noté le jour même, une seule si elles sont égales
const plage = l => { const t = l.flatMap(e => [e.d || e.id, e.id]); return t.every(x => datee(x) && iso(new Date(x)) === l[0].j) ? [...new Set([Math.min(...t), Math.max(...t)].map(heure))] : []; };

const VISAGES = [['Super', '#FFC93C', 'M17 20v2M33 20v2', 'M14 29Q25 42 36 29'], ['Bien', '#9BE0A8', 'M17 20v2M33 20v2', 'M16 32Q25 37 34 32'], ['Fatiguée', '#C8B6F5', 'M14 22h7M29 22h7', 'M18 34Q25 31 32 34']];
const visage = (i, l) => { const v = VISAGES[i]; return `<svg width="${l}" height="${l}" viewBox="0 0 50 50" stroke="#3B2436" stroke-width="3.5" stroke-linecap="round" aria-hidden="true"><circle cx="25" cy="25" r="22" fill="${v[1]}"/><path d="${v[2]}" stroke-width="4.5"/><path d="${v[3]}" fill="none"/></svg>`; };
// Dates : le lundi d'une semaine, un jour décalé, un jour en court
const semaineDe = j => { const d = new Date(j + 'T12:00'); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return iso(d); };
const plusJours = (j, n) => { const d = date(j); d.setDate(d.getDate() + n); return iso(d); };
const MOIS = ['janv.', 'févr.', 'mars', 'avril', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const court = j => { const d = date(j); return `${d.getDate() === 1 ? '1er' : d.getDate()} ${MOIS[d.getMonth()]}`; };

// besoin : énergie du type nécessaire pour attirer la créature
const CREATURES = [
  { id: 'piquoti', type: 'acier', besoin: 0, noms: ['Piquoti', 'Piquanto', 'Piquissime'], coup: 'Mille lames polies', txt: 'Salue toujours avant de piquer. Question de politesse.' },
  { id: 'valsouris', type: 'air', besoin: 0, noms: ['Valsouris', 'Tangouris', 'Balletouris'], coup: 'Pirouette cyclone', txt: 'Danse sur les nuages, surtout ceux qui voudraient dormir.' },
  { id: 'plouffon', type: 'eau', besoin: 0, noms: ['Plouffon', 'Vaguelon', 'Tsunamou'], coup: 'Éclabousse royale', txt: 'Éclabousse d’abord, s’excuse ensuite. Parfois.' },
  { id: 'mousseron', type: 'plante', besoin: 0, noms: ['Mousseron', 'Boletor', 'Champignarque'], coup: 'Regard qui tue', txt: 'Pas fâché. C’est juste sa tête.' },
  { id: 'braisette', elle: 1, type: 'feu', besoin: 0, noms: ['Braisette', 'Flambette', 'Volcanette'], coup: 'Tartine ardente', txt: 'Fait griller ses tartines avec sa queue.' },
  { id: 'boingrelot', type: 'foudre', besoin: 0, noms: ['Boingrelot', 'Rebondor', 'Trampolor'], coup: 'Rebond survolté', txt: 'Rebondit même en dormant. Surtout en dormant.' },
  { id: 'rocaillou', type: 'roche', besoin: 0, noms: ['Rocaillou', 'Rocaillard', 'Rocamont'], coup: 'Dérapage sismique', txt: 'Adore la vitesse. Personne n’ose lui dire la vérité.' },
  { id: 'dodolune', type: 'lune', besoin: 0, noms: ['Dodolune', 'Ronflune', 'Pleinelune'], coup: 'Sieste foudroyante', txt: 'S’étire, bâille, recommence. Un vrai programme.' },
  { id: 'casserolin', type: 'acier', besoin: 225, noms: ['Casserolin', 'Marmitor', 'Chaudronix'], coup: 'Coup de poêle', txt: 'Bout de colère au moindre courant d’air. Puis refroidit.' },
  { id: 'plumeau', type: 'air', besoin: 225, noms: ['Plumeau', 'Plumage', 'Plumajesté'], coup: 'Atchoum de gala', txt: 'Se croit très élégant. Éternue à chaque pirouette.' },
  { id: 'poulpito', type: 'eau', besoin: 225, noms: ['Poulpito', 'Poulpeto', 'Poulpissimo'], coup: 'Étreinte des abysses', txt: 'Fait des câlins à huit bras. Prévois du temps.' },
  { id: 'cactounet', type: 'plante', besoin: 225, noms: ['Cactounet', 'Cactouffe', 'Cactempereur'], coup: 'Crochet piquant', txt: 'Voudrait un câlin. Personne ne se propose.' },
  { id: 'pimentin', type: 'feu', booster: 1, noms: ['Pimentin', 'Pimentor', 'Pimentissime'], coup: 'Haleine volcanique', txt: 'Jure qu’il ne pique pas. Tout le monde pleure.' },
  { id: 'ampoulot', type: 'foudre', booster: 1, noms: ['Ampoulot', 'Lampistor', 'Eurêkator'], coup: 'Idée lumineuse', txt: 'A une idée géniale par seconde. Souvent la même.' },
  { id: 'foncargot', type: 'roche', booster: 1, noms: ['Fonçargot', 'Turbogot', 'Supersonigot'], coup: 'Turbo-bave', txt: 'L’escargot le plus rapide du monde. D’après lui.' },
  { id: 'chouettoile', type: 'lune', booster: 1, noms: ['Chouettoile', 'Chouettastre', 'Chouettissime'], coup: 'Pluie d’étoiles', txt: 'Connaît toutes les étoiles par leur prénom. Surtout Gérard.' }
];

// Points d'énergie pour gagner un booster : 1 h d'escrime
const BOOSTER = 120;
// Points d'énergie pour une semaine d'histoire : 7 h d'escrime
const SEMAINE = 840;

// Garde-robe : h = tête, v = visage, d = dos (préfixe des images)
const OBJETS = {
  h_pirate: 'Chapeau de pirate', h_sorciere: 'Chapeau de sorcière', h_bonnet: 'Bonnet à pompon', h_fleurs: 'Couronne de fleurs', h_viking: 'Casque viking', h_chef: 'Toque de chef', h_fete: 'Chapeau de fête',
  v_soleil: 'Lunettes de star', v_coeurs: 'Lunettes cœurs', v_heros: 'Masque de héros', v_monocle: 'Monocle chic', v_moustache: 'Moustache', v_clown: 'Nez de clown', v_plongee: 'Masque et tuba',
  d_cape: 'Cape rouge', d_nuit: 'Cape de nuit', d_fee: 'Ailes de fée', d_dragon: 'Ailes de dragon', d_ballons: 'Ballons', d_fusee: 'Sac fusée'
};

// Où poser les objets, pour chaque stade : tête, yeux, dos (x, y, taille)
// Bouche des autres personnages, en part de l'image ; celle des créatures se déduit de leurs yeux
const BOUCHES = { garde1: [.61, .22], garde2: [.59, .295], garde3: [.565, .25], garde4: [.575, .225], pincette: [.585, .61], pincettedort: [.585, .61], rouille: [.51, .36],
  g_bourrasque: [.66, .18], g_hippolyte: [.62, .27], g_racine: [.63, .38], g_kangowatt: [.65, .28], g_granit: [.58, .24], g_flambine: [.59, .27] };
const POSE = {
  piquoti: [[122, 93, .62, 121, 115, .5, 120, 190, .72], [115, 72, .6, 118, 103, .5, 110, 165, .85], [115, 73, .5, 120, 94, .42, 115, 160, .9]],
  valsouris: [[124, 94, .55, 129, 122, .5, 124, 158, .62], [122, 84, .58, 131, 103, .52, 120, 149, .8], [133, 64, .5, 138, 82, .46, 139, 130, .9]],
  plouffon: [[118, 142, .5, 118, 163, .5, 120, 182, .55], [113, 118, .68, 114, 143, .62, 115, 173, .9], [120, 103, .65, 116, 137, .65, 118, 163, .95]],
  mousseron: [[120, 83, .8, 119, 131, .56, 120, 168, .7], [120, 71, .85, 120, 118, .5, 120, 163, .85], [124, 63, .85, 124, 109, .48, 120, 158, .95]],
  braisette: [[97, 84, .75, 113, 116, .58, 111, 176, .7], [111, 80, .72, 127, 107, .54, 127, 162, .85], [116, 74, .68, 129, 94, .55, 127, 158, .95]],
  boingrelot: [[118, 106, .6, 118, 122, .62, 118, 165, .8], [120, 76, .7, 120, 97, .7, 120, 155, .9], [125, 66, .68, 125, 88, .68, 125, 152, .9]],
  rocaillou: [[173, 148, .36, 177, 163, .34, 99, 180, .6], [188, 122, .48, 199, 139, .38, 105, 155, .75], [199, 122, .48, 206, 140, .38, 112, 155, .78]],
  dodolune: [[106, 142, .52, 103, 173, .5, 142, 184, .66], [122, 63, .7, 122, 81, .52, 122, 150, .85], [121, 52, .68, 121, 77, .52, 121, 150, .95]],
  casserolin: [[112, 134, .55, 116, 169, .5, 115, 185, .7], [91, 103, .65, 111, 149, .6, 110, 165, .85], [96, 86, .7, 125, 137, .65, 120, 160, .9]],
  plumeau: [[132, 70, .5, 139, 86, .5, 125, 154, .65], [118, 60, .55, 122, 77, .5, 115, 154, .85], [136, 57, .55, 144, 74, .5, 139, 144, .95]],
  poulpito: [[121, 110, .7, 122, 142, .56, 121, 173, .75], [122, 89, .7, 121, 118, .56, 121, 158, .9], [120, 91, .65, 120, 117, .58, 120, 158, .95]],
  cactounet: [[120, 108, .6, 121, 138, .56, 120, 163, .75], [120, 89, .68, 120, 117, .6, 120, 158, .85], [123, 85, .7, 123, 110, .62, 123, 158, .95]],
  pimentin: [[117, 87, .75, 115, 121, .62, 115, 160, .75], [106, 82, .8, 114, 112, .6, 106, 158, .85], [115, 83, .75, 126, 114, .58, 116, 156, .95]],
  ampoulot: [[123, 61, .6, 124, 106, .56, 124, 172, .65], [120, 55, .62, 120, 94, .6, 120, 165, .8], [122, 56, .62, 122, 95, .6, 122, 165, .85]],
  foncargot: [[183, 141, .38, 186, 159, .35, 114, 172, .6], [190, 129, .4, 192, 147, .37, 122, 162, .7], [200, 124, .48, 204, 150, .38, 123, 162, .75]],
  chouettoile: [[124, 53, .6, 122, 88, .6, 105, 130, .75], [122, 69, .7, 125, 99, .65, 118, 160, .9], [122, 91, .48, 122, 126, .5, 118, 160, .95]]
};

const AMI = {
  salut: ['Ah, te voilà !', 'Je t’attendais. J’ai même compté jusqu’à douze.', 'On part à l’aventure ? Ou on mange d’abord ?', 'Pincette a encore râlé. C’était très beau.', 'J’ai rangé la cabine. Enfin, j’ai regardé la cabine.'],
  poke: ['Hé !', 'Bouh ! Raté, c’est toi qui m’as fait peur.', 'Oui ? C’est pour quoi ?', 'Encore !', 'Tu as les mains froides.', 'Tape m’en cinq !', 'Je suis en réunion. Non, je blague.'],
  chatouille: ['Hihihi ! Arrête ! Non, continue !', 'Pas sous les bras ! D’ailleurs, j’ai des bras ?', 'Ha ha ha ! Je vais… hihi… me fâcher !', 'Au secours ! Hihihi !'],
  danse: ['Regarde ce pas ! Je viens de l’inventer.', 'Et tourne, et tourne… oups, le mur.', 'Cette danse s’appelle « le pied qui gratte ».', 'Pincette dit que je danse mal. Il est jaloux.'],
  boude: ['Hmpf. Là, je boude.', 'Je ne te parle plus. Pendant au moins trois secondes.', 'Trop de chatouilles. Je boude.'],
  pardon: ['Bon. Je te pardonne. Parce que c’est toi.', 'J’ai fini de bouder. C’est fatigant.', 'Ça va mieux. On fait quoi ?'],
  habit: ['Trop la classe.', 'Miroir, mon beau miroir… waouh.', 'Je ne l’enlèverai plus jamais.', 'Pincette va être vert. Lui qui est rouge.', 'C’est fait pour moi !'],
  blague: [
    ['Que fait une fraise sur un cheval ?', 'Tagada, tagada !'], ['Quel est le comble pour un électricien ?', 'Ne pas être au courant !'], ['Que dit un citron qui braque une banque ?', '« Pas un zeste ! »'],
    ['Pourquoi les poissons détestent l’ordinateur ?', 'À cause du net !'], ['Comment appelle-t-on un chat tombé dans la peinture à Noël ?', 'Un chat-peint de Noël !'], ['Que dit une imprimante dans l’eau ?', '« J’ai papier ! »'],
    ['Pourquoi les plongeurs plongent en arrière ?', 'Parce qu’en avant, ils tomberaient dans le bateau !'], ['Quel est le sport préféré des insectes ?', 'Le cricket !'], ['Qu’est-ce qui est jaune et qui attend ?', 'Jonathan !'],
    ['Qu’est-ce qu’un canif ?', 'Un petit fien !'], ['Que dit un escargot sur le dos d’une tortue ?', '« Youhouuu ! »'], ['Que fait un squelette dans un placard ?', 'Il a gagné à cache-cache !'],
    ['Que dit le zéro au huit ?', '« Jolie, ta ceinture ! »'], ['Quel fruit les poissons n’aiment pas ?', 'La pêche !'], ['Quel animal se branche sur un ordinateur ?', 'Le porc USB !']
  ]
};

// Ce que le compagnon fait et raconte dans sa cabine
const VIE = {
  reveil: ['Hmm… ? Encore cinq minutes.', 'Je ne dormais pas. Je surveillais l’intérieur de mes paupières.', 'C’est déjà demain ?', 'Chut… je rêvais que je volais.'],
  matin: ['Bonjour ! J’ai rêvé qu’on avait un trésor grand comme un canapé.', 'Déjà debout ? Attends, je mets mes pattes dans le bon ordre.', 'Le soleil et moi, on vient de se lever. Lui, il est moins décoiffé.'],
  soir: ['Regarde par le hublot. Le ciel a mis ses plus belles couleurs.', 'Bientôt l’heure des étoiles. Je connais presque leurs noms.'],
  etire: ['Iiiiiih… ça fait du bien.', 'Je m’étire. Je grandis de trois millimètres. Je rétrécis. Zut.', 'Étirement du matin, du midi et de quand j’ai envie.'],
  mange: ['Miam. C’est l’heure du goûter. C’est toujours l’heure du goûter.', 'J’en ai gardé un bout pour toi. Ah non, il est tombé dans ma bouche.', 'Pincette voulait goûter. J’ai mangé plus vite.'],
  balle: ['Pincette ! À toi ! Et on ne pince pas la balle !', 'Il a déjà crevé trois balles cette semaine.', 'Pincette triche. Il a dix pattes.'],
  regarde: ['Tu as entendu ? Moi non plus.', 'J’ai vu passer une baleine. Ou un gros nuage.', 'Quand je regarde par là, c’est que je réfléchis.', 'La, la, la… Ah, tu écoutais ?'],
  apres: { acier: 'J’ai encore envie de crier « Touché ! ».', air: 'Depuis, je tourne même en dormant.', eau: 'J’ai encore de l’eau dans les oreilles.', plante: 'J’ai ramené un caillou. Il s’appelle Bernard.', feu: 'Mes pattes courent encore toutes seules.', foudre: 'J’ai porté mon petit déjeuner d’une seule patte.', roche: 'J’ai encore du vent dans la figure.', lune: 'Je suis souple comme une nouille.' }
};

// Les points d’une durée ; au chronomètre, un petit bonus
const BONUS_CHRONO = .1;
const gagne = (a, m, o) => Math.round(m * EFFORT[ACTIVITES[a].effort] * (o === 'chrono' ? 1 + BONUS_CHRONO : 1));
// Ceux d’une ligne du journal, sachant ceux déjà gagnés ce jour-là
const ptsLigne = (e, deja, max) => e.p ?? Math.max(0, Math.min(gagne(e.a, e.m, e.o), (e.x || max) - deja));
// Défis : points gagnés, et combien par jour en donnent
const DEFI = 15, DEFIS_JOUR = 3;
// Durée d’un défi, réglée par le parent (en secondes)
const DUREES = [60, 90, 120, 150, 180, 240, 300];
const txtDuree = (s = S.duree) => `${Math.floor(s / 60)}\u00a0min${s % 60 ? `\u00a0${s % 60}` : ''}`;
// Blasons : heures à passer dans une activité, et ce que gagne son île ; les deux derniers sont secrets
const NIVEAUX = [
  { nom: 'bois', h: 1, ile: 'un drapeau', c: ['#C08A52', '#8A5A32', '#E0B27C'] },
  { nom: 'bronze', h: 5, ile: 'des lanternes', c: ['#D08A4E', '#8E4F22', '#F3C08E'] },
  { nom: 'argent', h: 10, ile: 'une barque', c: ['#C9D3DC', '#7E8C99', '#F7FBFF'] },
  { nom: 'or', h: 20, ile: 'sa statue', c: ['#F2BF3F', '#B57A12', '#FFF0AE'] },
  { nom: 'rubis', h: 40, ile: 'un feu d’artifice, chaque soir', c: ['#D8486A', '#8E1F3F', '#FFB3C4'] },
  { nom: 'diamant', h: 80, ile: 'une pluie d’or', c: ['#8FDDF0', '#4A8FC4', '#F2FCFF'] }
];
const ECU = 'M50 4Q70 16 95 13V58Q92 94 50 112 8 94 5 58V13Q30 16 50 4Z';
const deN = n => (/^[ao]/.test(NIVEAUX[n].nom) ? 'd’' : 'de ') + NIVEAUX[n].nom;
const ESCALES = [[1, 'La toute première heure !'], [5, 'Une matinée entière d’aventures !'], [10, 'Aussi long qu’une journée de crabe au soleil !'], [24, 'Une journée entière d’aventures, nuit comprise !'], [48, 'Deux jours et deux nuits. Sans dormir !'], [72, 'Trois jours pleins. Le tour de l’archipel !'], [100, 'Cent heures. Pincette n’a pas assez de pattes pour compter !'], [168, 'Une semaine entière, jours et nuits !'], [250, 'Bien plus loin que la carte !'], [400, 'Le tour du monde, ou presque !']];
const ANCRES = ['Semaine à l’ancre. Même le bateau a fait la sieste.', 'Semaine à l’ancre. Les mouettes ont gardé le bateau.', 'Semaine à l’ancre. La mer était toute plate.'];
const TESTS = [
  { type: 'acier', nom: 'Fentes', titre: 'Mes fentes en 30 secondes', unite: 'fentes', s: 30, max: 40, mouv: 'fente', geste: 'fente', consigne: 'Fentes ! Compte-les bien', but: 'Combien de belles fentes en 30 secondes ?', aide: 'Fente, retour en garde, et on recommence. Compte dans ta tête. À la fin, tu mets ton nombre.', place: 'pose l’iPad bien en vue et fais de la place devant toi.' },
  { type: 'lune', nom: 'Équilibre', titre: 'Mon équilibre sur un pied', unite: 'secondes', chrono: 1, s: 180, mouv: 'tangue', geste: 'pied', consigne: 'Sur un pied !', but: 'Combien de temps tiens-tu sur un pied ?', aide: 'Lève un pied quand ça commence. Dès qu’il touche le sol, appuie sur le gros bouton. Prends toujours le même pied !', place: 'garde l’iPad à portée de main, et pas de meuble pointu à côté.' },
  { type: 'foudre', nom: 'Petits bonds', titre: 'Mes petits bonds en 30 secondes', unite: 'bonds', s: 30, max: 75, mouv: 'bond', geste: 'bonds', consigne: 'Bondis ! Compte bien', but: 'Combien de petits bonds en 30 secondes ?', aide: 'Des petits bonds, pieds joints, légers comme une grenouille. Compte dans ta tête. À la fin, tu mets ton nombre.', place: 'pose l’iPad bien en vue, et pense aux voisins du dessous !' }
];
const compte = (n, T) => T.chrono ? `${n} s` : `${n} ${n > 1 ? T.unite : T.unite.slice(0, -1)}`;
// Le final d’un défi : consigne, blague du compagnon, son mouvement, le geste montré ; « doux » pour les défis d’élan 0, « boss » pendant un combat. Ces deux-là ont leurs secondes, leur période et leur vitesse : le boss prend une touche par seconde
const FINALS = {
  acier: ['Petits pas, à fond !', 'Le château tremble. Enfin, un peu.', 'court', 'petitspas'],
  air: ['Danse, n’importe comment !', 'Plus personne ne juge. Sauf le vent.', 'danse', 'danse'],
  eau: ['Nage, nage, nage !', 'Un requin ! Ah non. C’est Pincette. Nage quand même.', 'nage', 'nage'],
  plante: ['Genoux hauts, sors de là !', 'Les racines se réveillent. De mauvaise humeur.', 'marche', 'genoux'],
  feu: ['Cours, la lave arrive !', 'Elle est pressée. Nous aussi, du coup.', 'court', 'court'],
  foudre: ['Secoue absolument tout !', 'Court-circuit général. C’était prévu.', 'charge2', 'secoue'],
  roche: ['Grimpe, plus haut !', 'Un éboulement, juste derrière. Comme par hasard.', 'marche', 'grimpe'],
  boss: ['Touche ! Touche !', 'Son bouclier craque. Continue !', 'fente', 'touche', 10, 1, 1.65],
  doux: ['Deux grandes respirations', 'Chut. Le décor va se coucher.', 'respire', 'respire', 12, 0, 1]
};
const ELANS = ['Tout doux', 'Ça bouge', 'À fond'];
// Un ordre : texte, mouvement du compagnon, geste, signe du jeton, et où elle va (1 devant, 0 elle revient, rien : sur place)
const ORDRES = [['Avance !', 'marche', 'avance', 'droite', 1], ['Recule !', 'marche', 'avance', 'gauche', 0], ['Touche !', 'fente', 'touche'], ['Fente !', 'fente', 'fente'], ['Baisse-toi !', 'esquive', 'baisse'], ['Saute !', 'bond', 'saut'], ['Ne bouge plus !', 'statue', 'garde', 'pause']];
// Trois gestes simples au plus par défi, à faire en un ou plusieurs tours. Étapes : c = compter (nombre, secondes chacune), d = durée, v = vagues, s = statues, o = ordres au hasard ; puis le mouvement du compagnon et le geste montré (gestes.js)
// elan : 0 tout doux (fin en douceur), 1 ça bouge, 2 à fond ; montre : le geste dessiné sur la carte, sinon le plus long
const DEFIS = [
  { type: 'acier', nom: 'Les fentes d’or', elan: 1, mot: 'Avec une épée imaginaire. Une vraie, c’est trop facile.', et: [['d', 'Avance et recule', 24, 0, 'marche', 'avance'], ['c', 'Fente !', 9, 3, 'fente', 'fente'], ['d', 'Salue ton public', 10, 0, 'esquive', 'salut']] },
  { type: 'acier', nom: 'Le duel invisible', elan: 1, mot: 'Ton adversaire est là. Il est juste très discret.', et: [['d', 'Avance et recule', 20, 0, 'marche', 'avance'], ['c', 'Bras tendu, touche !', 9, 2.5, 'fente', 'touche'], ['c', 'Il attaque, baisse-toi !', 6, 3, 'esquive', 'baisse']] },
  { type: 'acier', nom: 'La leçon du maître', elan: 1, ordres: ['avance', 'touche', 'saut', 'garde'], mot: 'Écoute bien les ordres. Le maître d’armes voit tout. Même les orteils.', et: [['d', 'Petits pas sur place', 15, 0, 'marche', 'petitspas'], ['o', 'Écoute les ordres !', 9, 4, 'repos', 'ordres'], ['d', 'Salue ton maître', 10, 0, 'esquive', 'salut']] },
  { type: 'acier', nom: 'À l’attaque !', elan: 2, mot: 'Il attaque, tu attaques plus fort. Il n’avait qu’à rester au lit.', et: [['d', 'Avance vite, recule vite', 19, 0, 'marche', 'avanceV'], ['c', 'Bras tendu, touche !', 9, 2.5, 'fente', 'touche'], ['d', 'Danse de la victoire', 19, 0, 'danse', 'danse']] },
  { type: 'acier', nom: 'Les trois mousquetaires', elan: 1, mot: 'Un pour tous, tous pour un. Et ils sont quatre. Le dernier est en retard.', et: [['c', 'Athos salue la reine', 4, 4, 'grandit', 'reverence'], ['c', 'Porthos fait une fente de géant', 8, 3, 'fente', 'fente'], ['d', 'Aramis galope sur place', 20, 0, 'court', 'court']] },
  { type: 'acier', nom: 'La planche du pirate', elan: 1, mot: 'Une planche, un sabre, et des requins en dessous. Tout va bien.', et: [['d', 'Un pied devant l’autre', 24, 0, 'tangue', 'fil'], ['c', 'Saute par-dessus son sabre', 8, 2.6, 'bond', 'saut'], ['d', 'Sur un pied, sabre levé', 16, 0, 'tangue', 'piedE']] },
  { type: 'acier', nom: 'Le fantôme du château', elan: 1, mot: 'Il est transparent. Ton épée aussi. C’est équitable.', et: [['d', 'Avance sans bruit', 21, 0, 'marche2', 'sioux'], ['c', 'Il attaque, baisse-toi !', 6, 3, 'esquive', 'baisse'], ['c', 'Fente, touché !', 7, 3, 'fente', 'fente']] },
  { type: 'acier', nom: 'Les jambes d’acier', elan: 2, mot: 'L’escrime, c’est d’abord deux bonnes jambes. Pincette en a dix. Il se vante.', et: [['d', 'En garde, ne bouge plus', 17, 0, 'charge2', 'garde'], ['d', 'Avance vite, recule vite', 26, 0, 'marche', 'avanceV'], ['d', 'Secoue tes jambes', 17, 0, 'charge2', 'secoue']] },
  { type: 'acier', nom: 'Le grand tournoi', elan: 2, mot: 'Deux adversaires, une coupe. Elle est déjà un peu à toi.', et: [['c', 'Le premier : touche !', 9, 2.5, 'fente', 'touche'], ['c', 'Le deuxième : baisse-toi !', 6, 3, 'esquive', 'baisse'], ['d', 'Gagné ! Danse avec ta coupe', 20, 0, 'danse', 'danse']] },
  { type: 'air', nom: 'La danse des statues', elan: 1, mot: 'Danse ! Et quand la musique s’arrête, plus un poil ne bouge.', et: [['s', 'Danse !', 70, 0, 'danse', 'statues']] },
  { type: 'air', nom: 'Le grand ballet', elan: 1, mot: 'Le public retient son souffle. Surtout Pincette, il dort.', et: [['c', 'Un tour sur toi-même', 3, 4.5, 'tourne', 'tour'], ['d', 'Sur la pointe des pieds', 15, 0, 'grandit', 'pointe'], ['d', 'Invente ton plus beau pas', 22, 0, 'danse', 'danse']] },
  { type: 'eau', nom: 'Saute les vagues', elan: 2, mot: 'La mer arrive. Saute quand la vague est à tes pieds !', et: [['v', 'Saute !', 8, 3, 'bond', 'saut'], ['d', 'Nage avec les bras', 15, 0, 'nage', 'nage'], ['v', 'Encore des vagues !', 7, 3, 'bond', 'saut']] },
  { type: 'eau', nom: 'Le poulpe pressé', elan: 1, montre: 'poulpe', mot: 'Imagine huit bras. Voilà. Maintenant, range-les.', et: [['d', 'Remue les bras comme un poulpe', 19, 0, 'vague', 'poulpe'], ['d', 'Marche en crabe', 23, 0, 'marche', 'crabe'], ['v', 'Saute les vagues !', 6, 3, 'bond', 'saut']] },
  { type: 'plante', nom: 'La grande jungle', elan: 1, mot: 'Attention aux racines. Et aux lianes. Et à la table basse.', et: [['d', 'Marche, genoux très hauts', 24, 0, 'marche', 'genoux'], ['c', 'Attrape un fruit, tout là-haut', 8, 2.6, 'grandit', 'attrape'], ['d', 'Marche comme un ours', 16, 0, 'marche', 'ours']] },
  { type: 'plante', nom: 'L’arbre et le vent', elan: 0, mot: 'Un arbre, ça ne tombe pas. En principe.', et: [['d', 'Tiens sur un pied', 18, 0, 'tangue', 'pied'], ['c', 'Le vent souffle, penche-toi', 8, 2.8, 'penche', 'penche'], ['c', 'Grandis comme une graine', 5, 4, 'grandit', 'graine']] },
  { type: 'feu', nom: 'Le sol est en lave', elan: 2, mot: 'Ne touche plus le sol ! Enfin… le moins possible.', et: [['d', 'Cours sur place', 21, 0, 'court', 'court'], ['c', 'Saute de pierre en pierre', 10, 2.2, 'bond', 'pierres'], ['d', 'Cours encore !', 17, 0, 'court', 'court']] },
  { type: 'feu', nom: 'La cuisine du dragon', elan: 1, mot: 'Recette du jour : une soupe d’étoiles. Mets ton tablier.', et: [['d', 'Remue la marmite géante', 19, 0, 'vague', 'marmite'], ['c', 'Lance la crêpe, et saute !', 8, 2.8, 'bond', 'crepe'], ['d', 'Danse pour que ça cuise', 19, 0, 'danse', 'danse']] },
  { type: 'foudre', nom: 'Tout en ressorts', elan: 2, montre: 'etoile', mot: 'Boing. C’est tout ce qu’il faut savoir.', et: [['c', 'Petits bonds', 13, 1.4, 'bond', 'bonds'], ['c', 'Saute en étoile', 6, 3.4, 'bond', 'etoile'], ['d', 'Secoue tout !', 21, 0, 'charge2', 'secoue']] },
  { type: 'foudre', nom: 'Les éclairs', elan: 2, mot: 'Plus rapide que la foudre ? On va voir ça.', et: [['d', 'Cours sur place', 22, 0, 'court', 'court'], ['c', 'Saute par-dessus l’éclair', 8, 2.6, 'bond', 'saut'], ['d', 'Cours, encore plus vite', 17, 0, 'court', 'court']] },
  { type: 'roche', nom: 'La course de bolides', elan: 2, mot: 'Attache ta ceinture. Tu n’en as pas ? Fais semblant.', et: [['d', 'Cours en tenant le volant', 21, 0, 'court', 'volant'], ['c', 'Penche-toi dans le virage', 8, 2.8, 'penche', 'virage'], ['d', 'À fond !', 17, 0, 'court', 'volant']] },
  { type: 'roche', nom: 'Le sommet', elan: 1, mot: 'La vue est magnifique, là-haut. Il paraît.', et: [['d', 'Grimpe !', 24, 0, 'marche', 'grimpe'], ['c', 'Enjambe un rocher', 7, 3, 'bond', 'enjambe'], ['c', 'Plante ton drapeau, tout en haut !', 5, 3, 'grandit', 'drapeau']] },
  { type: 'lune', nom: 'Le réveil du chat', elan: 0, montre: 'chat', mot: 'Tout doux. Les étoiles dorment encore.', et: [['c', 'Étire ton dos comme un chat', 4, 5, 'esquive', 'chat'], ['c', 'Attrape une étoile, bien haut', 6, 3.4, 'grandit', 'attrape'], ['c', 'Respire lentement', 3, 6, 'grandit', 'respire']] },
  { type: 'lune', nom: 'La marche des étoiles', elan: 0, mot: 'Sur la Lune, on marche au ralenti. C’est la règle.', et: [['d', 'Marche au ralenti', 23, 0, 'marche2', 'lune'], ['d', 'Tiens sur un pied', 19, 0, 'tangue', 'pied'], ['c', 'Respire lentement', 3, 6, 'grandit', 'respire']] },
  // Les duels contre un boss, quatre par assaut (boss : 1, 2 ou 3), et pour les autres jours ; ordres : ce que la voix peut demander
  { type: 'acier', nom: 'La parade et la riposte', boss: 1, elan: 1, mot: 'Il attaque, tu disparais. Il cherche, tu touches. Il va bouder.', et: [['d', 'En garde, ne bouge plus', 13, 0, 'charge2', 'garde'], ['c', 'Il attaque, baisse-toi !', 7, 3, 'esquive', 'baisse'], ['c', 'À toi, touche !', 10, 2.5, 'fente', 'touche']] },
  { type: 'acier', nom: 'Les présentations', boss: 1, elan: 1, mot: 'On se salue, puis on se bat. La politesse d’abord.', et: [['d', 'Salue ton adversaire', 10, 0, 'esquive', 'salut'], ['c', 'Bras tendu, touche !', 9, 2.5, 'fente', 'touche'], ['c', 'Il n’a pas salué, baisse-toi !', 7, 3, 'esquive', 'baisse']] },
  { type: 'acier', nom: 'Un pas de trop', boss: 1, elan: 1, mot: 'Il s’approche. C’est son premier problème.', et: [['d', 'Avance et recule', 16, 0, 'marche', 'avance'], ['c', 'Grande fente !', 6, 3, 'fente', 'fente'], ['c', 'Il attaque, baisse-toi !', 7, 3, 'esquive', 'baisse']] },
  { type: 'acier', nom: 'Chacun son tour', boss: 1, elan: 1, ordres: ['baisse', 'touche'], mot: 'Une esquive, une touche, une esquive, une touche. Il va finir par remarquer.', et: [['d', 'Petits pas sur place', 14, 0, 'marche', 'petitspas'], ['o', 'Esquive, puis touche !', 8, 3.6, 'repos', 'echange'], ['c', 'À toi, touche !', 7, 2.5, 'fente', 'touche']] },
  { type: 'acier', nom: 'Gare aux lacets', boss: 2, elan: 2, mot: 'Il vise tes lacets. Quelle drôle d’idée.', et: [['d', 'Petits pas sur place', 15, 0, 'marche', 'petitspas'], ['c', 'Saute, il vise tes pieds !', 6, 2.6, 'bond', 'saut'], ['c', 'À toi, touche !', 10, 2.5, 'fente', 'touche']] },
  { type: 'acier', nom: 'Le duel au sommet', boss: 2, elan: 2, mot: 'Il avance, tu avances. Quelqu’un va devoir reculer. Pas toi.', et: [['d', 'Avance vite, recule vite', 17, 0, 'marche', 'avanceV'], ['c', 'Il attaque, baisse-toi !', 7, 3, 'esquive', 'baisse'], ['c', 'Bras tendu, touche !', 9, 2.5, 'fente', 'touche']] },
  { type: 'acier', nom: 'Entre les gouttes', boss: 2, elan: 2, ordres: ['touche', 'baisse', 'saut'], mot: 'Il te lance tout ce qu’il trouve. Tu ne ramasses rien.', et: [['d', 'Avance vite, recule vite', 14, 0, 'marche', 'avanceV'], ['o', 'Esquive ou touche !', 10, 3.2, 'repos', 'echange'], ['c', 'Encore une, baisse-toi !', 5, 3, 'esquive', 'baisse']] },
  { type: 'acier', nom: 'L’arroseur arrosé', boss: 2, elan: 2, ordres: ['fente', 'baisse'], mot: 'Il voulait t’avoir par surprise. Surprise.', et: [['c', 'Il attaque, baisse-toi !', 6, 3, 'esquive', 'baisse'], ['o', 'Fente, puis esquive !', 8, 3.4, 'repos', 'echange'], ['c', 'À toi, touche !', 8, 2.5, 'fente', 'touche']] },
  { type: 'acier', nom: 'Le grand assaut', boss: 3, elan: 2, mot: 'Touche, esquive, touche encore. Il n’a même pas le temps de se plaindre.', et: [['c', 'Bras tendu, touche !', 9, 2.5, 'fente', 'touche'], ['c', 'Il riposte, baisse-toi !', 6, 3, 'esquive', 'baisse'], ['c', 'Grande fente !', 6, 3, 'fente', 'fente']] },
  { type: 'acier', nom: 'Le dernier mot', boss: 3, elan: 2, ordres: ['touche', 'baisse', 'saut'], mot: 'Il veut avoir le dernier mot. Toi, tu as une épée.', et: [['o', 'Rouge, touche ! Bleu, esquive !', 12, 2.8, 'repos', 'echange'], ['c', 'Grande fente !', 5, 3, 'fente', 'fente'], ['c', 'Il s’énerve, baisse-toi !', 6, 2.8, 'esquive', 'baisse']] },
  { type: 'acier', nom: 'Pas de quartier', boss: 3, elan: 2, ordres: ['fente', 'saut'], mot: 'Pas de quartier, pas de pause. Un verre d’eau après, d’accord.', et: [['c', 'Bras tendu, touche !', 10, 2.3, 'fente', 'touche'], ['o', 'Fente, puis saute !', 10, 2.8, 'repos', 'echange'], ['c', 'Il attaque, baisse-toi !', 6, 2.8, 'esquive', 'baisse']] },
  { type: 'acier', nom: 'Le tourbillon', boss: 3, elan: 2, ordres: ['touche', 'baisse'], mot: 'Rouge, bleu, rouge, bleu. Il a déjà le tournis. Toi, non.', et: [['c', 'Saute, il vise tes pieds !', 5, 2.6, 'bond', 'saut'], ['o', 'Touche, puis baisse-toi !', 12, 2.8, 'repos', 'echange'], ['c', 'À toi, touche !', 8, 2.3, 'fente', 'touche']] }
];
// Doublons contre une carte au choix
const PRIX = 5;

const EVOLUTIONS = [0, 180, 450];

// Grades : [nombre de chapitres ouverts, nom]
const GRADES = [[1, 'Moussaillonne'], [2, 'Exploratrice'], [3, 'Navigatrice'], [4, 'Capitaine'], [7, 'Gardienne'], [13, 'Grande Gardienne'], [19, 'Légende des îles']];

// b : place du bateau
// sol : où marchent ses créatures (x, sol, distance) ; fond : décor des défis
const ILES = [
  { nom: 'Île Fleuret', b: [64, 566], type: 'acier', sol: [175, 462, 52], fond: 'fleuret', x: 174, y: 472, gardien: 'Sire Rouille', img: 'rouille' },
  { nom: 'Île Tourbillon', b: [610, 300], type: 'air', sol: [411, 303, 46], fond: 'tourbillon', x: 423, y: 313, gardien: 'Maestro Bourrasque', img: 'g_bourrasque' },
  { nom: 'Île Lagon', b: [800, 466], type: 'eau', sol: [566, 468, 30], fond: 'lagon', x: 629, y: 477, gardien: 'Comtesse Hippolyte', elle: 1, img: 'g_hippolyte' },
  { nom: 'Île Racine', b: [196, 640], type: 'plante', sol: [390, 634, 60], fond: 'foret', x: 395, y: 645, gardien: 'Papi Racine', img: 'g_racine' },
  { nom: 'Île Ressort', b: [520, 654], type: 'foudre', sol: [714, 640, 52], fond: 'orage', x: 708, y: 648, gardien: 'Professeure Kangowatt', elle: 1, img: 'g_kangowatt' },
  { nom: 'Île Rocaille', b: [796, 492], type: 'roche', sol: [985, 580, 46], fond: 'roche', x: 999, y: 589, gardien: 'Baron Granit', img: 'g_granit' },
  { nom: 'Île Braise', b: [672, 306], type: 'feu', sol: [818, 343, 46], fond: 'volcan', x: 820, y: 353, gardien: 'Cheffe Flambine', elle: 1, img: 'g_flambine' },
  { nom: 'Île Dodo', b: [1000, 330], type: 'lune', sol: [1062, 246, 34], fond: 'nuit', x: 1065, y: 252, gardien: 'Pincette', img: 'pincette' }
];

const PINCETTE = [
  'Je ne râle pas. J’exprime mon talent.',
  'Il paraît que je suis grognon. Qui ose dire ça ? Son nom, son adresse.',
  'J’ai dix pattes et aucune ne veut ranger ma chambre.',
  'Tu m’as manqué. Je plaisante. Un peu. Non. Si.',
  'Aujourd’hui, j’ai compté les vagues. Il en manque une.',
  'Je préparais une surprise pour toi. Je l’ai mangée.',
  'Qui a mordu dans le booster ? Pas moi. J’ai juste goûté le coin.',
  'Ton compagnon m’a chatouillé. MOI. Un crabe REDOUTABLE.',
  'Une moustache irait très bien à ton compagnon. À moi aussi, d’ailleurs.',
  'Ne le dis à personne, mais j’aime bien voyager avec toi.',
  'J’ai voulu applaudir. Avec des pinces, c’est surtout bruyant.',
  'Un jour, j’ai marché tout droit. Quelle horreur.',
  'Le bateau brille. Ce n’est pas moi, je n’ai rien touché.'
];

// Le gardien de chaque île, boss de son dernier chapitre
const DUELS = [
  {
    fond: 'fort',
    debut: 'Trois touches. Mon bras contre le vôtre. Ma tête, elle, n’a pas voix au chapitre.',
    touche: ['Joli. Je connais cette attaque. Pourquoi je la connais ?', 'Celle-ci, c’est moi qui l’ai apprise à… à Piquoti !'],
    fin: 'Piquoti. La petite épée, le plateau devant la porte… Je me souviens. Pardonnez-moi, tous.'
  }, {
    fond: 'tourbillon',
    debut: 'Ma baguette contre votre épée. Attention, je tremble. Faites comme si c’était du style.',
    touche: ['Cette parade, je l’ai inventée un soir de trac. Elle n’avait pas marché non plus.', 'Ils applaudissent. Ils m’ont vu me tromper, et ils applaudissent !'],
    fin: 'Trois touches, et je me souviens de la fin ! Vous savez quoi ? Elle n’est pas parfaite. Je la garde.'
  }, {
    fond: 'lagon',
    debut: 'Mon miroir contre votre épée. Et si je crie, ce sera par élégance. Pas par peur.',
    touche: ['Touchée, et trempée. J’avais oublié à quel point c’est désagréable. Continuons.', 'Tout un assaut, et j’ai oublié d’avoir peur ! {n}, vous avez vu ça ?'],
    fin: 'Je m’incline. Et je me souviens… Deux tasses, à sept heures. Ma vieille amie, c’était donc toi.'
  }, {
    fond: 'foret',
    debut: 'Ma canne contre votre épée. Si je recule, dites-le-moi. Je ne m’en rends plus compte.',
    touche: ['Touché, et toujours là. D’habitude, je serais déjà parti.', 'Je défends un rond d’herbe comme un château. C’est que j’y tiens, alors ?'],
    fin: 'Vous avez gagné, et je n’ai pas bougé. C’est ma place. Je n’ai plus envie de la chercher.'
  }, {
    fond: 'orage',
    debut: 'Il y a dix-sept façons de perdre un duel. J’ai la liste. En garde quand même !',
    touche: ['Ampoulot, notez : « Touchée. » Et soulignez : « Tout va bien. »', 'Touchée en plein saut ! Ce n’est pas dans la liste. J’en commence une autre !'],
    fin: 'J’ai perdu, l’éclair est tombé, et rien n’a cassé ! Je me rappelle pourquoi j’aime mon métier.'
  }, {
    fond: 'roche',
    debut: 'Bien. Je vais me battre en descendant. Que personne ne regarde. Ou plutôt si, regardez.',
    touche: ['Touché, et tombé. Voilà, c’est fait. C’était donc ça, le pire ?', 'Encore tombé ! Et ils applaudissent ! Vite, on n’est pas tout à fait en bas !'],
    fin: 'Battu, et tout en bas. On voit moins loin, mais il y a plus de monde. Je me souviens de vous tous.'
  }, {
    fond: 'volcan',
    debut: 'Ma louche contre ton épée. Et recule un peu : je n’ai pas fait de feu depuis cent ans.',
    touche: ['Touchée ! Et ça chatouille, là, derrière les côtes. Je connais cette sensation.', 'Une flamme ! Toute petite, mais c’est la mienne !'],
    fin: 'Battue, et rallumée ! À table, tout le monde. Et personne ne mange seul, ce soir.'
  }, {
    fond: 'nuit',
    imgFin: 'pincettedort', debut: 'Mes deux pinces contre ton épée. C’est presque équitable. Et je ne bâille pas : je rugis.',
    touche: ['Touché. J’avais fermé un œil. C’était pour viser.', 'Encore un ! Et après, un verre d’eau. Et une histoire. Et… ouaaah.'],
    fin: 'Battu… C’est merveilleux. Merci, {n}. Réveille-moi si… Non. Ne me réveille pas.',
    appel: 'Pincette réclame son duel !',
    bilan: 'Pincette dort enfin, et l’île a retrouvé ses couleurs.'
  }
];

// Cartes à collectionner qui ne sont pas des créatures : [nom ou type, coup, texte]
const TXT_ILES = {
  acier: ['Marée d’épées', 'Même le sable a du caractère. Prévois des chaussures.'], air: ['Courant d’air géant', 'Les tornades y ont un numéro. Et un sale caractère.'],
  eau: ['Vague de calme', 'L’eau est bonne. Les crabes, eux, sont délicieux. Pardon, Pincette.'], plante: ['Croche-racine', 'Les arbres chuchotent. Surtout des potins.'],
  feu: ['Éruption surprise', 'On y grille des tartines sans grille-pain.'], foudre: ['Saut périlleux', 'Personne n’y a jamais marché. On rebondit.'],
  roche: ['Descente infernale', 'Ça monte, ça descend, ça recommence.'], lune: ['Grand bâillement', 'Chut. Ici, même les vagues dorment.']
};
const PERSOS = {
  gard1: ['L’Intrépide', 'eau', 'Plongeon héroïque', 'Fonce d’abord. Réfléchit pendant la descente.'], gard2: ['La Maligne', 'plante', 'Plan génial', 'A toujours un plan. Et un plan pour quand il rate.'],
  gard3: ['La Rêveuse', 'air', 'Tête dans les nuages', 'Regarde les nuages. Les nuages la regardent aussi.'], gard4: ['La Casse-cou', 'foudre', 'Cascade improvisée', 'A déjà fait la roue sur un mât. Par erreur.'],
  pincette: ['Pincette', 'eau', 'Marche de côté', 'Râle en douze langues. Dont le crabe.'], rouille: ['Sire Rouille', 'acier', 'Grincement fatal', 'A oublié où il a mis sa mémoire.']
};
const TXT_OBJETS = {
  h_pirate: ['À l’abordage !', 'Donne envie de parler fort et de chercher des trésors.'], h_sorciere: ['Abracadabra', 'Fait léviter les miettes. C’est un début.'], h_bonnet: ['Chaleur maximale', 'Le pompon a ses propres opinions.'], h_fleurs: ['Printemps éclair', 'Attention : les abeilles l’adorent.'],
  h_viking: ['Cri du drakkar', 'Difficile de passer les portes. Très beau quand même.'], h_chef: ['Sauce secrète', 'La recette ? Trois algues et un mystère.'], h_fete: ['Confettis surprise', 'C’est toujours l’anniversaire de quelqu’un.'],
  v_soleil: ['Pluie de photos', 'Pas d’autographe, merci. Bon, un seul.'], v_coeurs: ['Regard fondant', 'On voit la vie en rose. Et les murs aussi.'], v_heros: ['Identité secrète', 'Personne ne l’a reconnu. Sauf tout le monde.'], v_monocle: ['Très cher ami', 'Rend toutes les phrases plus chic.'],
  v_moustache: ['Frisottis royal', 'Elle bouge toute seule quand tu ris.'], v_clown: ['Pouët infini', 'Appuie dessus. Tu ne le regretteras pas.'], v_plongee: ['Bulles à volonté', 'Pratique pour lire dans le bain.'],
  d_cape: ['Entrée fracassante', 'Flotte au vent. Même sans vent.'], d_nuit: ['Pas de velours', 'Cousue avec un vrai bout de ciel.'], d_fee: ['Battement scintillant', 'Dépose des paillettes partout. Partout.'], d_dragon: ['Rafale géante', 'Le dragon les a prêtées. Il voudrait les récupérer.'],
  d_ballons: ['Décollage en douceur', 'Éviter les cactus. Désolé, Cactounet.'], d_fusee: ['Trois, deux, un…', 'Le frein est en option.']
};

// Cartes super rares : [nom, coup, texte]
const ULTRAS = {
  u_acier: ['Fer et Fleuret', 'Estoc à la marmite', 'L’un pique, l’autre assomme. Ils s’excusent ensemble.'], u_air: ['Le Grand Ballet', 'Tempête de plumes', 'L’une danse, l’autre éternue. Le public est debout.'],
  u_eau: ['Fureur des Mers', 'Câlin tsunami', 'Huit bras et une vague. Personne ne repart sec.'], u_plante: ['Épines et Sagesse', 'Crochet du vieux chêne', 'Un sage et un boxeur. Devine qui a le dernier mot.'],
  u_feu: ['Double Brasier', 'Barbecue cosmique', 'Ils ont grillé le dîner. Et la cuisine.'], u_foudre: ['Haute Tension', 'Court-circuit sauteur', 'Une idée de génie, un saut de grenouille. Boum.'],
  u_roche: ['La Course du Siècle', 'Photo-finish', 'Tortue contre escargot. Elle dure depuis un siècle.'], u_lune: ['Nuit Blanche', 'Berceuse ultime', 'L’une compte les étoiles. L’autre dort déjà.'],
  u_pincette: ['Pincette en or', 'Grognement royal', 'Fait semblant de s’en moquer. A commandé douze cadres.'], u_rouille: ['Sire Tout-Neuf', 'Éclat aveuglant', 'Il brille tellement qu’il ne se reconnaît plus.'],
  u_gardiennes: ['Les Gardiennes', 'Serment des quatre', 'Quatre héroïnes, un bateau, zéro frein.'], u_iles: ['Les 8 îles réunies', 'Grand rassemblement', 'Elles se reparlent enfin. Cent ans de potins à rattraper.']
};
// Chance d'en trouver une dans un booster, et nombre de boosters au bout duquel elle est garantie
const CHANCE_ULTRA = .15, BOOSTERS_ULTRA = 8;

// Pages de l'album : [titre, icône]
const ONGLETS = { pref: ['Mes préférés', 'coeur'], ...Object.fromEntries(Object.keys(TYPES).map(t => [t, [ILES.find(i => i.type === t).nom, 't_' + t]])), ultra: ['Les super rares', 'couronne'], heros: ['Les héros', 'av1'], objets: ['La garde-robe', 'h_pirate'] };
const CARTES = [
  ...Object.keys(TYPES).flatMap(type => [
    ...CREATURES.filter(c => c.type === type).flatMap(c => ['', 'b'].flatMap(b => [1, 2, 3].map(st => ({ id: c.id + st + b, page: type, type, fond: type, crea: c.id, st, b: !!b, rare: !!b || st === 3, nom: c.noms[st - 1], coup: c.coup, txt: c.txt })))),
    { id: 'ile_' + type, page: type, type, fond: 'eau', rare: false, nom: ONGLETS[type][0], coup: TXT_ILES[type][0], txt: TXT_ILES[type][1] }
  ]),
  ...Object.entries(PERSOS).map(([id, [nom, fond, coup, txt]]) => ({ id, page: 'heros', fond, rare: true, nom, coup, txt })),
  ...Object.entries(TXT_OBJETS).map(([id, [coup, txt]]) => ({ id, page: 'objets', fond: { h: 'air', v: 'foudre', d: 'lune' }[id[0]], rare: false, nom: OBJETS[id], coup, txt })),
  ...Object.entries(ULTRAS).map(([id, [nom, coup, txt]]) => ({ id, page: 'ultra', fond: 'lune', rare: true, ultra: true, nom, coup, txt }))
];
const CARTE = Object.fromEntries(CARTES.map(c => [c.id, c]));

// Les autres boss, dans l'ordre : [créature, stade, ce qu'il dit]
const BOSS = {
  acier: [['casserolin', 1, 'Je suis petit, mais je suis en fonte.'], ['piquoti', 2, 'Salut réglementaire d’abord. Bagarre ensuite.'], ['casserolin', 2, 'Qui a soulevé mon couvercle ? QUI ?'], ['piquoti', 3, 'J’ai ciré tout le chemin. Attention, ça glisse.'], ['casserolin', 3, 'On ne passe pas ! Mon couvercle a dit non.']],
  air: [['plumeau', 1, 'Atch… Halte ! Atchoum. Halte.'], ['valsouris', 2, 'On ne marche pas, ici. On valse.'], ['plumeau', 2, 'Pas un pas de plus, tu vas me décoiffer.'], ['valsouris', 3, 'Tu danses ? Moi, je vole. Presque.'], ['plumeau', 3, 'On n’entre pas sans faire la révérence.']],
  eau: [['poulpito', 1, 'Câlin d’abord, péage ensuite.'], ['plouffon', 2, 'Je monte. Je descends. Mais je ne pars pas.'], ['poulpito', 2, 'J’ai huit bras. Choisis celui qui dit non.'], ['plouffon', 3, 'Plouf. C’est un avertissement.'], ['poulpito', 3, 'Personne n’échappe à mes câlins. PERSONNE.']],
  plante: [['cactounet', 1, 'Un câlin contre le passage ? Non ? Dommage.'], ['mousseron', 2, 'Je ne suis pas fâché. C’est toujours ma tête.'], ['cactounet', 2, 'Attention, je pique. Au sens propre.'], ['mousseron', 3, 'Cent ans que je garde ce sentier. J’ai des fourmis.'], ['cactounet', 3, 'Salue l’empereur ! Enfin… pas de trop près.']],
  foudre: [['ampoulot', 1, 'J’ai une idée ! On dirait que la route est fermée.'], ['boingrelot', 2, 'Boing. Halte. Boing.'], ['ampoulot', 2, 'Eurêka ! Un péage !'], ['boingrelot', 3, 'Essaie de passer dessous. Je plaisante : BOING !'], ['ampoulot', 3, 'Ma centième idée du jour : te barrer la route.']],
  roche: [['foncargot', 1, 'Stop ! Contrôle de vitesse. Moi, j’en ai trop.'], ['rocaillou', 2, 'Je ne bloque pas la route. Je SUIS la route.'], ['foncargot', 2, 'Tu me vois ? Non ? C’est que je vais très vite.'], ['rocaillou', 3, 'Une montagne, ça ne se pousse pas. Ça se mérite.'], ['foncargot', 3, 'Le mur du son ? C’est moi qui l’ai garé là.']],
  feu: [['pimentin', 1, 'Je ne pique pas. Demande à tout le monde.'], ['braisette', 2, 'Tu veux passer ? Tu as du beurre, pour les tartines ?'], ['pimentin', 2, 'Recule, je vais parler. Voilà. C’était chaud ?'], ['braisette', 3, 'Ma queue est allumée. La route, elle, est barrée.'], ['pimentin', 3, 'Un pas de plus, et j’éternue des flammes.']],
  lune: [['chouettoile', 1, 'Chut. Gérard dort. C’est une étoile.'], ['dodolune', 2, 'Je garde le chemin. Zzz. Je garde, j’ai dit.'], ['chouettoile', 2, 'J’en étais à mille étoiles. Ou à douze. Zut.'], ['dodolune', 3, 'On me réveille pour ça ? Alors, ça va bouger.'], ['chouettoile', 3, 'La nuit, c’est moi qui décide. Et je décide : duel !']]
};
const AIE = ['Aïe ! Enfin, non. Même pas mal.', 'Hé ! Qui t’a appris ça ?', 'Un bouclier en moins. J’en avais trop, de toute façon.', 'Ouille. C’était très élégant.', 'Attends, je n’étais pas prêt !', 'Oh ! Tu peux refaire ? Au ralenti ?', 'Mon bouclier ! Il était tout neuf.', 'Bon. Celui-là, il était déjà fêlé.'];
const BRAVO = ['D’accord, d’accord ! Passe. Et prends ce booster, il me gênait.', 'Tu es trop forte. Je vais m’asseoir. Longtemps.', 'Bravo ! Je raconterai que vous étiez douze.', 'J’abandonne. Mais avec beaucoup de classe.', 'Passe, championne. Je n’ai rien vu.', 'Trois assauts ! Moi, j’ai mal rien qu’en regardant.'];

// Le chemin : départ, puis 14 points jusqu'au bout ; loin : hauteur où tout paraît petit ; route : bord, sol, reflet
const CHEMIN = [[70, 782], [220, 776], [395, 752], [570, 768], [745, 748], [885, 690], [735, 652], [550, 670], [360, 662], [215, 612], [360, 574], [505, 594], [630, 572], [725, 540], [835, 520]];
const ROUTES = {
  acier: { route: ['#8A5A32', '#D9AE72', '#F0D09A'], loin: 268, pts: [[70, 778], [215, 772], [385, 752], [560, 764], [735, 745], [872, 676], [722, 640], [540, 652], [350, 655], [215, 598], [375, 566], [520, 536], [607, 462], [735, 372], [905, 272]] },
  air: { route: ['#7A4A86', '#D9A9D0', '#F2D2E6'] },
  eau: { route: ['#A9713A', '#F2CE8E', '#FFE9BC'], loin: 340, pts: [[70, 782], [220, 776], [395, 752], [570, 768], [745, 748], [885, 690], [735, 654], [550, 672], [360, 664], [225, 612], [385, 578], [555, 572], [690, 502], [790, 426], [915, 345]] },
  plante: { route: ['#5E5A2C', '#C9B87A', '#E8DCA2'] }, foudre: { route: ['#5B4A3E', '#C2A070', '#E2C894'] }, roche: { route: ['#7A4E42', '#D3A17C', '#EFC9A2'] }, feu: { route: ['#5E2A26', '#C07A4E', '#E8A66E'] }, lune: { route: ['#3E3566', '#9C8CC4', '#C6BAE4'] }
};
