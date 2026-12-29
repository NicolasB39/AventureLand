const TYPES = {
  acier: 'Acier', air: 'Air', eau: 'Eau', plante: 'Plante',
  feu: 'Feu', foudre: 'Foudre', roche: 'Roche', lune: 'Lune'
};

// Points gagnés par minute selon l'effort de l'activité (1, 2 ou 3 éclairs)
const EFFORT = [0, 1, 1.5, 2];
const ACTIVITES = [
  { nom: 'Escrime', effort: 3, de: 'de l’escrime', type: 'acier', mot: 'Touché ! Non, pas moi. Range ça tout de suite.' },
  { nom: 'Danse', effort: 2, de: 'de la danse', type: 'air', mot: 'Moi, j’ai le tournis rien qu’à marcher de côté.' },
  { nom: 'Piscine', effort: 2, de: 'de la piscine', type: 'eau', mot: 'Enfin quelqu’un qui sent plus le chlore que moi la vase.' },
  { nom: 'Marche', effort: 1, de: 'de la marche', type: 'plante', mot: 'Tout droit ? Quelle drôle d’idée. Essaie sur le côté.' },
  { nom: 'Course, jeux', effort: 3, de: 'de la course', type: 'feu', mot: 'Tu courais après quoi ? Ça avait l’air urgent.' },
  { nom: 'Trampoline', effort: 2, de: 'du trampoline', type: 'foudre', mot: 'Tu montes, tu descends, tu remontes. Décide-toi !' },
  { nom: 'Vélo, roller', effort: 2, de: 'du vélo ou du roller', type: 'roche', mot: 'Des roues ? Tricheuse. J’ai dix pattes et zéro roue.' },
  { nom: 'Étirements', effort: 1, de: 'des étirements', type: 'lune', mot: 'Toucher ses pieds, facile. Moi, il faut que j’en touche dix.' }
];

// besoin : énergie du type nécessaire pour attirer la créature
const CREATURES = [
  { id: 'piquoti', type: 'acier', besoin: 0, noms: ['Piquoti', 'Piquanto', 'Piquissime'], coup: 'Mille lames polies', txt: 'Salue toujours avant de piquer. Question de politesse.' },
  { id: 'valsouris', type: 'air', besoin: 0, noms: ['Valsouris', 'Tangouris', 'Balletouris'], coup: 'Pirouette cyclone', txt: 'Danse sur les nuages, surtout ceux qui voudraient dormir.' },
  { id: 'plouffon', type: 'eau', besoin: 0, noms: ['Plouffon', 'Vaguelon', 'Tsunamou'], coup: 'Éclabousse royale', txt: 'Éclabousse d’abord, s’excuse ensuite. Parfois.' },
  { id: 'mousseron', type: 'plante', besoin: 0, noms: ['Mousseron', 'Boletor', 'Champignarque'], coup: 'Regard qui tue', txt: 'Pas fâché. C’est juste sa tête.' },
  { id: 'braisette', type: 'feu', besoin: 0, noms: ['Braisette', 'Flambette', 'Volcanette'], coup: 'Tartine ardente', txt: 'Fait griller ses tartines avec sa queue.' },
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
const BOUCHES = { garde1: [.61, .22], garde2: [.59, .295], garde3: [.565, .25], garde4: [.575, .225], pincette: [.585, .61], rouille: [.51, .36],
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
  apres: { acier: 'J’ai encore envie de crier « Touché ! ».', air: 'Depuis, je tourne même en dormant.', eau: 'J’ai encore de l’eau dans les oreilles.', plante: 'J’ai ramené un caillou. Il s’appelle Bernard.', feu: 'Mes pattes courent encore toutes seules.', foudre: 'Boing. Pardon, ça m’a échappé.', roche: 'J’ai encore du vent dans la figure.', lune: 'Je suis souple comme une nouille.' }
};

// Défis : points gagnés, et combien par jour en donnent
const DEFI = 10, DEFIS_JOUR = 3;
// Blasons : heures à passer dans une activité ; les deux derniers sont secrets
const NIVEAUX = [
  { nom: 'bois', h: 1, c: ['#C08A52', '#8A5A32', '#E0B27C'] },
  { nom: 'bronze', h: 5, c: ['#D08A4E', '#8E4F22', '#F3C08E'] },
  { nom: 'argent', h: 10, c: ['#C9D3DC', '#7E8C99', '#F7FBFF'] },
  { nom: 'or', h: 20, c: ['#F2BF3F', '#B57A12', '#FFF0AE'] },
  { nom: 'rubis', h: 40, c: ['#D8486A', '#8E1F3F', '#FFB3C4'] },
  { nom: 'diamant', h: 80, c: ['#8FDDF0', '#4A8FC4', '#F2FCFF'] }
];
const ESCALES = [[1, 'La toute première heure !'], [5, 'Une matinée entière d’aventures !'], [10, 'Aussi long qu’une journée de crabe au soleil !'], [24, 'Une journée entière d’aventures, nuit comprise !'], [48, 'Deux jours et deux nuits. Sans dormir !'], [72, 'Trois jours pleins. Le tour de l’archipel !'], [100, 'Cent heures. Pincette n’a pas assez de pattes pour compter !'], [168, 'Une semaine entière, jours et nuits !'], [250, 'Bien plus loin que la carte !'], [400, 'Le tour du monde, ou presque !']];
const ANCRES = ['Semaine à l’ancre. Même le bateau a fait la sieste.', 'Semaine à l’ancre. Les mouettes ont gardé le bateau.', 'Semaine à l’ancre. La mer était toute plate.'];
const TESTS = [
  { type: 'acier', nom: 'Fentes', titre: 'Mes fentes en 30 secondes', unite: 'fentes', s: 30, mouv: 'fente', geste: 'fente', consigne: 'Fentes ! Compte-les bien', but: 'Combien de belles fentes en 30 secondes ?', aide: 'Fente, retour en garde, et on recommence. Compte dans ta tête. À la fin, tu mets ton nombre.', place: 'pose l’iPad bien en vue et fais de la place devant toi.' },
  { type: 'lune', nom: 'Équilibre', titre: 'Mon équilibre sur un pied', unite: 'secondes', chrono: 1, s: 180, mouv: 'tangue', geste: 'pied', consigne: 'Sur un pied !', but: 'Combien de temps tiens-tu sur un pied ?', aide: 'Lève un pied quand ça commence. Dès qu’il touche le sol, appuie sur le gros bouton. Prends toujours le même pied !', place: 'garde l’iPad à portée de main, et pas de meuble pointu à côté.' },
  { type: 'foudre', nom: 'Petits bonds', titre: 'Mes petits bonds en 30 secondes', unite: 'bonds', s: 30, mouv: 'bond', geste: 'bonds', consigne: 'Bondis ! Compte bien', but: 'Combien de petits bonds en 30 secondes ?', aide: 'Des petits bonds, pieds joints, légers comme une grenouille. Compte dans ta tête. À la fin, tu mets ton nombre.', place: 'pose l’iPad bien en vue, et pense aux voisins du dessous !' }
];
const ORDRES = [['Avance !', 'marche', 'avance'], ['Recule !', 'marche', 'avance'], ['Fente !', 'fente', 'fente'], ['Parade !', 'penche', 'parades'], ['Baisse-toi !', 'esquive', 'baisse'], ['Saute !', 'bond', 'saut'], ['Ne bouge plus !', 'statue', 'garde']];
// Étapes : c = compter (nombre, secondes chacune), d = durée, v = vagues, s = statues, o = ordres au hasard ; puis le mouvement du compagnon et le geste montré (gestes.js)
const DEFIS = [
  { type: 'acier', nom: 'Vingt fentes d’or', mot: 'Avec une épée imaginaire. Une vraie, c’est trop facile.', et: [['d', 'En garde ! Avance et recule', 20, 0, 'marche', 'avance'], ['c', 'Fente, jambe droite devant', 10, 2.6, 'fente', 'fenteD'], ['c', 'Fente, jambe gauche devant', 10, 2.6, 'fente', 'fenteG'], ['d', 'Salue ton public', 8, 0, 'esquive', 'salut']] },
  { type: 'acier', nom: 'Le duel invisible', mot: 'Ton adversaire est là. Il est juste très discret.', et: [['c', 'Parade à droite, parade à gauche', 12, 1.8, 'penche', 'parades'], ['c', 'Baisse-toi, il attaque !', 8, 2.8, 'esquive', 'baisse'], ['c', 'Bras tendu, touche !', 10, 2.4, 'fente', 'touche'], ['d', 'Danse de la victoire', 15, 0, 'danse', 'danse']] },
  { type: 'acier', nom: 'La leçon du maître', mot: 'Écoute bien les ordres. Le maître d’armes voit tout. Même les orteils.', et: [['d', 'En garde ! Petits pas sur place', 10, 0, 'marche', 'petitspas'], ['o', 'Écoute les ordres !', 16, 3.6, 'repos', 'ordres'], ['c', 'Fente, puis retour en garde', 8, 2.8, 'fente', 'fente'], ['d', 'Salue ton maître', 8, 0, 'esquive', 'salut']] },
  { type: 'acier', nom: 'Parade, riposte !', mot: 'Il attaque, tu pares, tu touches. Il n’avait qu’à rester au lit.', et: [['c', 'Parade, puis touche', 12, 3, 'fente', 'riposte'], ['d', 'Avance, petits pas rapides', 15, 0, 'marche', 'avanceV'], ['c', 'Recule d’un pas, et parade', 10, 2.6, 'penche', 'reculep'], ['c', 'Fente, et reviens vite en garde', 8, 2.8, 'fente', 'fente']] },
  { type: 'acier', nom: 'Les trois mousquetaires', mot: 'Un pour tous, tous pour un. Et ils sont quatre. Personne n’a su compter.', et: [['c', 'Athos : grand salut, puis redresse-toi', 5, 4, 'grandit', 'reverence'], ['c', 'Porthos : une fente de géant', 8, 3.2, 'fente', 'fente'], ['c', 'Aramis : baisse-toi, il esquive tout', 10, 2.4, 'esquive', 'baisse'], ['d', 'D’Artagnan : au galop, sur place !', 20, 0, 'court', 'court']] },
  { type: 'acier', nom: 'La planche du pirate', mot: 'Une planche, un sabre, et des requins en dessous. Tout va bien.', et: [['d', 'Sur la planche : un pied devant l’autre', 20, 0, 'tangue', 'fil'], ['c', 'Touche à droite, touche à gauche', 14, 1.8, 'penche', 'touches2'], ['c', 'Saute par-dessus son sabre', 10, 2.4, 'bond', 'saut'], ['d', 'Sur un pied, sabre levé', 12, 0, 'tangue', 'piedE'], ['d', 'Sur l’autre pied', 12, 0, 'tangue', 'piedE']] },
  { type: 'acier', nom: 'Le fantôme du château', mot: 'Il est transparent. Ton épée aussi. C’est équitable.', et: [['d', 'Avance sans bruit, genoux pliés', 20, 0, 'marche2', 'sioux'], ['c', 'Il attaque ! Recule, et parade', 10, 2.6, 'penche', 'reculep'], ['c', 'Demi-tour, il est derrière toi !', 8, 3, 'tourne', 'demi'], ['c', 'Fente, touché !', 10, 2.6, 'fente', 'fente']] },
  { type: 'acier', nom: 'Les jambes d’acier', mot: 'L’escrime, c’est d’abord deux bonnes jambes. Pincette en a dix. Il se vante.', et: [['d', 'En garde, genoux pliés, ne bouge plus', 15, 0, 'charge2', 'garde'], ['c', 'Petit saut en avant, petit saut en arrière', 12, 2, 'bond', 'sauts2'], ['d', 'Avance et recule, de plus en plus vite', 15, 0, 'marche', 'avanceV'], ['c', 'Grande fente, jambe arrière bien tendue', 10, 2.8, 'fente', 'fente'], ['d', 'Secoue tes jambes, bravo !', 8, 0, 'charge2', 'secoue']] },
  { type: 'acier', nom: 'Le grand tournoi', mot: 'Trois adversaires, une coupe. Elle est déjà un peu à toi.', et: [['c', 'Premier adversaire : fente, touché !', 8, 2.4, 'fente', 'fente'], ['c', 'Le deuxième vise haut : baisse-toi', 8, 2.6, 'esquive', 'baisse'], ['o', 'Le dernier est rusé : écoute bien !', 10, 3.4, 'repos', 'ordres'], ['d', 'Tu as gagné ! Lève la coupe et danse', 12, 0, 'danse', 'danse']] },
  { type: 'air', nom: 'La danse des statues', mot: 'Danse ! Et quand la musique s’arrête, plus un poil ne bouge.', et: [['s', 'Danse !', 95, 0, 'danse', 'statues']] },
  { type: 'air', nom: 'Le grand ballet', mot: 'Le public retient son souffle. Surtout Pincette, il dort.', et: [['c', 'Un tour sur toi-même, tout doux', 6, 4, 'tourne', 'tour'], ['d', 'Sur la pointe des pieds, bras en couronne', 20, 0, 'grandit', 'pointe'], ['c', 'Grand saut de biche', 8, 2.8, 'bond', 'biche'], ['d', 'Invente ton plus beau pas', 25, 0, 'danse', 'danse']] },
  { type: 'eau', nom: 'Saute les vagues', mot: 'La mer arrive. Saute quand la vague est à tes pieds !', et: [['v', 'Saute !', 12, 3, 'bond', 'saut'], ['d', 'Nage avec les bras', 18, 0, 'nage', 'nage'], ['v', 'Elles accélèrent !', 14, 2.3, 'bond', 'saut']] },
  { type: 'eau', nom: 'Le poulpe pressé', mot: 'Imagine huit bras. Voilà. Maintenant, range-les.', et: [['d', 'Remue les bras comme un poulpe', 20, 0, 'vague', 'poulpe'], ['c', 'Plonge sous le bateau : accroupis-toi', 8, 3, 'esquive', 'baisse'], ['d', 'Marche en crabe, à droite et à gauche', 25, 0, 'marche', 'crabe'], ['v', 'Saute les vagues !', 10, 2.8, 'bond', 'saut']] },
  { type: 'plante', nom: 'La grande jungle', mot: 'Attention aux racines. Et aux lianes. Et à la table basse.', et: [['d', 'Marche, genoux très hauts', 25, 0, 'marche', 'genoux'], ['c', 'Enjambe une grosse racine', 10, 2.4, 'bond', 'enjambe'], ['c', 'Attrape un fruit, tout là-haut', 12, 2, 'grandit', 'attrape'], ['d', 'Marche comme un ours, à quatre pattes', 20, 0, 'marche', 'ours']] },
  { type: 'plante', nom: 'L’arbre et le vent', mot: 'Un arbre, ça ne tombe pas. En principe.', et: [['d', 'En équilibre sur un pied', 20, 0, 'tangue', 'pied'], ['d', 'Sur l’autre pied', 20, 0, 'tangue', 'pied'], ['c', 'Le vent souffle : penche-toi', 12, 2.4, 'penche', 'penche'], ['c', 'Une graine pousse : accroupie, puis grandis', 6, 4, 'grandit', 'graine']] },
  { type: 'feu', nom: 'Le sol est en lave', mot: 'Ne touche plus le sol ! Enfin… le moins possible.', et: [['d', 'Cours sur place, vite !', 15, 0, 'court', 'court'], ['c', 'Saute de pierre en pierre', 12, 2, 'bond', 'pierres'], ['d', 'Souffle sur les flammes, doucement', 12, 0, 'repos', 'souffle'], ['d', 'Cours encore !', 15, 0, 'court', 'court'], ['c', 'Tape dans tes mains, tout en haut', 12, 1.8, 'grandit', 'tape']] },
  { type: 'feu', nom: 'La cuisine du dragon', mot: 'Recette du jour : une soupe d’étoiles. Mets ton tablier.', et: [['d', 'Remue la marmite géante, à deux bras', 20, 0, 'vague', 'marmite'], ['c', 'Lance la crêpe, et saute !', 10, 2.6, 'bond', 'crepe'], ['c', 'Ramasse les patates par terre', 8, 3, 'esquive', 'ramasse'], ['d', 'Danse pour que ça cuise', 20, 0, 'danse', 'danse']] },
  { type: 'foudre', nom: 'Tout en ressorts', mot: 'Boing. C’est tout ce qu’il faut savoir.', et: [['c', 'Petits bonds', 16, 1.2, 'bond', 'bonds'], ['c', 'Accroupis-toi, puis saute en étoile', 8, 3.4, 'bond', 'etoile'], ['d', 'Secoue tout : mains, jambes, tête', 15, 0, 'charge2', 'secoue'], ['c', 'Saute à cloche-pied', 12, 1.6, 'bond', 'cloche']] },
  { type: 'foudre', nom: 'Les éclairs', mot: 'Plus rapide que la foudre ? On va voir ça.', et: [['d', 'Cours sur place', 15, 0, 'court', 'court'], ['c', 'Touche le sol, puis le ciel', 10, 2.8, 'grandit', 'solciel'], ['d', 'Cours, encore plus vite', 15, 0, 'court', 'court'], ['c', 'Saute par-dessus l’éclair', 12, 2, 'bond', 'saut']] },
  { type: 'roche', nom: 'La course de bolides', mot: 'Attache ta ceinture. Tu n’en as pas ? Fais semblant.', et: [['d', 'Cours en tenant le volant', 18, 0, 'court', 'volant'], ['c', 'Virage ! Penche à droite, puis à gauche', 12, 2, 'penche', 'virage'], ['c', 'Saute la bosse', 8, 2.4, 'bond', 'saut'], ['d', 'Dernière ligne droite : à fond !', 15, 0, 'court', 'volant']] },
  { type: 'roche', nom: 'Le sommet', mot: 'La vue est magnifique, là-haut. Il paraît.', et: [['d', 'Grimpe : lève les bras et les genoux', 25, 0, 'marche', 'grimpe'], ['c', 'Enjambe un rocher', 10, 2.6, 'bond', 'enjambe'], ['d', 'Assise contre un mur, sans chaise', 15, 0, 'charge2', 'mur'], ['c', 'Plante ton drapeau, tout en haut !', 8, 2.6, 'grandit', 'drapeau']] },
  { type: 'lune', nom: 'Le réveil du chat', mot: 'Tout doux. Les étoiles dorment encore.', et: [['c', 'À quatre pattes : dos rond, puis dos creux', 6, 5, 'esquive', 'chat'], ['c', 'Attrape une étoile, bien haut', 8, 3.4, 'grandit', 'attrape'], ['d', 'Touche tes pieds, sans forcer', 18, 0, 'esquive2', 'pieds'], ['c', 'Respire très lentement', 4, 6, 'grandit', 'respire']] },
  { type: 'lune', nom: 'La marche des étoiles', mot: 'Sur la Lune, on marche au ralenti. C’est la règle.', et: [['d', 'Marche au ralenti, comme une astronaute', 25, 0, 'marche2', 'lune'], ['c', 'Grand pas de géante', 8, 3.4, 'fente', 'geante'], ['d', 'En équilibre, comme la Lune', 18, 0, 'tangue', 'pied'], ['d', 'Sur l’autre pied', 18, 0, 'tangue', 'pied'], ['c', 'Respire très lentement', 3, 6, 'grandit', 'respire']] }
];
// Doublons contre une carte au choix
const PRIX = 5;

const EVOLUTIONS = [0, 180, 450];

// Grades : [nombre de chapitres ouverts, nom]
const GRADES = [[1, 'Moussaillonne'], [2, 'Exploratrice'], [3, 'Navigatrice'], [4, 'Capitaine'], [7, 'Gardienne'], [13, 'Grande Gardienne'], [19, 'Légende des îles']];

// n : nuages quand l’île est verrouillée, b : place du bateau
// sol : où marchent ses créatures (x, sol, distance) ; fond : décor des défis
const ILES = [
  { nom: 'Île Fleuret', b: [64, 566], type: 'acier', sol: [175, 462, 52], fond: 'fleuret', x: 174, y: 472, gardien: 'Sire Rouille', img: 'rouille' },
  { nom: 'Île Tourbillon', b: [610, 300], type: 'air', sol: [411, 303, 46], fond: 'tourbillon', x: 423, y: 313, gardien: 'Maestro Bourrasque', img: 'g_bourrasque' },
  { nom: 'Île Lagon', b: [800, 466], type: 'eau', sol: [566, 468, 30], fond: 'lagon', x: 629, y: 477, gardien: 'Comtesse Hippolyte', img: 'g_hippolyte' },
  { nom: 'Île Racine', b: [196, 640], type: 'plante', sol: [390, 634, 60], fond: 'foret', x: 395, y: 645, gardien: 'Papi Racine', img: 'g_racine' },
  { nom: 'Île Ressort', b: [520, 654], type: 'foudre', sol: [714, 640, 52], fond: 'orage', x: 708, y: 648, gardien: 'Professeure Kangowatt', img: 'g_kangowatt' },
  { nom: 'Île Rocaille', b: [796, 492], type: 'roche', sol: [985, 580, 46], fond: 'roche', x: 999, y: 589, gardien: 'Baron Granit', img: 'g_granit' },
  { nom: 'Île Braise', b: [672, 306], type: 'feu', sol: [818, 343, 46], fond: 'volcan', x: 820, y: 353, gardien: 'Cheffe Flambine', img: 'g_flambine' },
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

// Cases : bg = décor, cap = cartouche, g / d = personnage à gauche / à droite, b = bulles [côté, texte]
const CHAPITRES = [
  {
    titre: 'Un crabe, un bateau, des ennuis',
    pages: [[
      { bg: 'plage', cap: 'Ce matin-là, sur la plage.', g: 'moi', d: 'pincette', b: [['g', 'Oh, un crabe ! Qu’il est mignon.'], ['d', 'Mignon ? Je suis REDOUTABLE. Et je m’appelle Pincette.']] },
      { bg: 'jaune', d: 'pincette', b: [['d', 'Tu tombes bien. J’ai un bateau et aucune envie de ramer.']] },
      { bg: 'plage', cap: 'La Coquille, bateau de course.', g: 'moi', b: [['g', 'Il n’a ni moteur, ni voile, ni rames…']] }
    ], [
      { bg: 'mer', g: 'moi', d: 'pincette', b: [['d', 'Il avance à l’énergie des gens qui bougent. Moi, je marche de côté : ça ne compte pas.'], ['g', 'Donc quand je bouge, on avance ?']] },
      { bg: 'violet', d: 'pincette', b: [['d', 'Voilà. J’en serais presque ému.']] },
      { bg: 'brume', cap: 'Au large, 8 îles dans le brouillard.', d: 'pincette', b: [['d', 'Leurs gardiens ont perdu la mémoire. À toi de la leur rendre.']] }
    ]],
    question: 'Qui tient la barre ?',
    choix: [
      { t: 'Moi, évidemment !', fin: { bg: 'mer', cap: 'La Coquille prend le large.', g: 'moi', d: 'pincette', b: [['g', 'Cap sur l’Île Fleuret !'], ['d', 'C’est à gauche. Non. L’AUTRE gauche.']] } },
      { t: 'Pincette, à toi l’honneur', fin: { bg: 'mer', cap: 'La Coquille prend le large. Enfin, presque.', g: 'moi', d: 'pincette', b: [['d', 'Enfin ! Attention, je ne sais aller que sur le côté.'], ['g', 'On a déjà fait trois tours sur nous-mêmes…']] } }
    ]
  },
  {
    titre: 'La plage qui pique',
    pages: [[
      { bg: 'fleuret', cap: 'Île Fleuret. Ici, même le sable a du caractère.', g: 'moi', d: 'pincette', b: [['g', 'Des épées plantées partout ! C’est magnifique.'], ['d', 'C’est surtout très mauvais pour mes pattes. J’en ai dix.']] },
      { bg: 'rouge', g: 'piquoti1', b: [['g', 'En garde ! Pardon. D’abord bonjour. PUIS en garde.']] },
      { bg: 'fleuret', d: 'moi', b: [['d', 'Bonjour ! Moi aussi, je sais me mettre en garde.']] }
    ], [
      { bg: 'fleuret', g: 'piquoti1', d: 'pincette', b: [['g', 'Je suis Piquoti, écuyer de Sire Rouille. Il a tout oublié. Même moi.'], ['d', 'J’aimerais bien t’oublier aussi : tu viens de me piquer la pince.']] },
      { bg: 'fort', cap: 'Tout en haut, le fort.', g: 'piquoti1', b: [['g', 'Il attaque tout ce qui bouge. Hier, un rideau.']] },
      { bg: 'jaune', d: 'moi', b: [['d', 'Alors on va lui rafraîchir la mémoire !']] }
    ]],
    question: 'Comment entrer dans le fort ?',
    choix: [
      { t: 'Par la grande porte, avec un beau salut', fin: { bg: 'fort', cap: 'La grande porte s’ouvre toute seule.', g: 'moi', d: 'piquoti1', b: [['g', 'Salut réglementaire, lame vers le ciel…'], ['d', 'Bravo ! Cette porte adore la politesse.']] } },
      { t: 'Par la fenêtre, sur la pointe des pieds', fin: { bg: 'fort', cap: 'CLANG. BONG. Cling, cling, cling.', g: 'moi', d: 'pincette', b: [['d', 'Discrets comme des ombres…'], ['g', 'Pincette, tu viens de renverser douze casseroles.']] } }
    ]
  },
  {
    titre: 'Sire Rouille a oublié',
    duel: true,
    pages: [[
      { bg: 'fort', cap: 'Dans la salle du trône.', g: 'moi', d: 'rouille', b: [['d', 'QUI VA LÀ ? Et d’ailleurs… qui suis-je, MOI ?'], ['g', 'Sire Rouille, le gardien de l’Île Fleuret !']] },
      { bg: 'violet', d: 'pincette', b: [['d', 'Et moi, la reine des crevettes. On peut rentrer ?']] },
      { bg: 'rouge', d: 'rouille', b: [['d', 'Une vraie gardienne saurait me toucher trois fois !']] }
    ], [
      { bg: 'fort', g: 'piquoti1', d: 'rouille', b: [['g', 'Maître, c’est moi ! Je cire votre armure depuis sept ans !'], ['d', 'Vraiment ? Regarde-moi toute cette rouille.']] },
      { bg: 'fleuret', g: 'piquoti1', b: [['g', 'Bon. J’ai peut-être oublié un côté.']] },
      { bg: 'jaune', d: 'moi', b: [['d', 'Trois touches, et la mémoire vous revient. Marché conclu ?']] }
    ]],
    question: 'Juste avant le duel, {n}…',
    choix: [
      { t: 'salue Sire Rouille', fin: { bg: 'fort', cap: 'Le silence tombe sur la salle.', g: 'moi', d: 'rouille', b: [['g', 'Sire, à vous l’honneur.'], ['d', 'Quel salut ! Ça me rappelle… quelque chose. EN GARDE !']] } },
      { t: 'refait ses lacets', fin: { bg: 'fort', cap: 'Le silence tombe. Un lacet aussi.', g: 'moi', d: 'rouille', b: [['g', 'Double nœud. On ne plaisante pas avec ça.'], ['d', 'Prends ton temps. Mon genou aussi en a besoin.']] } }
    ]
  },
  {
    titre: 'Décoiffant !',
    pages: [[
      { bg: 'tourbillon', cap: 'Île Tourbillon. Vent : beaucoup trop.', g: 'moi', d: 'pincette', b: [['g', 'On dirait que l’île s’est levée du mauvais pied.'], ['d', 'Elle, au moins, elle s’est coiffée.']] },
      { bg: 'tourbillon', g: 'valsouris1', b: [['g', 'Attention, la numéro 4 arrive par la droite !']] },
      { bg: 'violet', d: 'pincette', b: [['d', 'Elles ont des NUMÉROS ?']] }
    ], [
      { bg: 'tourbillon', g: 'valsouris1', d: 'moi', b: [['g', 'Je suis Valsouris. Avant, nos tornades dansaient ensemble tous les soirs.'], ['d', 'Et maintenant ?']] },
      { bg: 'grotte', g: 'valsouris1', b: [['g', 'Elles se marchent sur les pieds. Enfin, sur les pointes.']] },
      { bg: 'jaune', d: 'moi', b: [['d', 'Je danse aussi ! Montre-moi leurs pas.']] }
    ]],
    question: 'Quelle danse essayer ?',
    choix: [
      { t: 'Une valse, tout en douceur', fin: { bg: 'tourbillon', cap: 'La numéro 4 s’incline poliment.', g: 'moi', d: 'pincette', b: [['g', 'Un, deux, trois… Elle me suit !'], ['d', 'Elle m’a surtout emporté. Au secours, deux, trois.']] } },
      { t: 'Du hip-hop, avec plein d’énergie', fin: { bg: 'tourbillon', cap: 'La numéro 4 se déchaîne.', g: 'valsouris1', d: 'pincette', b: [['g', 'Elle adore ! Elle fait même la toupie !'], ['d', 'C’est une tornade. Elle ne sait faire QUE la toupie.']] } }
    ]
  },
  {
    titre: 'Le vent qui boude',
    pages: [[
      { bg: 'tourbillon', cap: 'Le lendemain matin.', g: 'moi', d: 'valsouris1', b: [['g', 'Les tornades ont l’air bizarre aujourd’hui.'], ['d', 'Elles boudent. Quelqu’un a volé notre musique cette nuit !']] },
      { bg: 'rouge', d: 'pincette', b: [['d', 'Des tornades sans rythme. Ma journée est parfaite.']] },
      { bg: 'grotte', g: 'valsouris1', b: [['g', 'Écoute… Ça vient de la grotte !']] }
    ], [
      { bg: 'grotte', cap: 'Au fond de la grotte.', g: 'moi', d: 'pincette', b: [['g', 'Chut ! Quelqu’un joue du tuba.'], ['d', 'Quelqu’un ESSAIE de jouer du tuba. Nuance.']] },
      { bg: 'violet', g: 'valsouris1', b: [['g', 'Maestro Bourrasque ! À chaque note, il s’envole.']] },
      { bg: 'jaune', d: 'moi', b: [['d', 'Un gardien qui joue faux ET qui vole ? J’ai un plan.']] }
    ]],
    question: 'Quel est le plan de {n} ?',
    choix: [
      { t: 'Lui apprendre le rythme en dansant', fin: { bg: 'grotte', cap: 'Dans l’ombre, le tuba s’arrête net. À suivre…', g: 'moi', d: 'pincette', b: [['g', 'Suivez mes pieds, Maestro ! Et un, et deux…'], ['d', 'Il nous regarde. J’ai mal choisi ma semaine.']] } },
      { t: 'Échanger son tuba contre un triangle', fin: { bg: 'grotte', cap: 'Dans l’ombre, le tuba s’arrête net. À suivre…', g: 'moi', d: 'pincette', b: [['g', 'C’est petit, c’est léger, et on ne s’envole pas.'], ['d', 'Et surtout, ça fait « ting ». Juste « ting ».']] } }
    ]
  }
];

// Chapitres 6 à 24, en plus court. Case : décor, légende, à gauche, à droite, puis les bulles « g: » ou « d: »
const vig = (bg, cap, g, d, ...b) => ({ bg, ...(cap && { cap }), ...(g && { g }), ...(d && { d }), b: b.map(t => [t[0], t.slice(2)]) });
const chap = (titre, duel, p1, p2, question, t1, fin1, t2, fin2) => CHAPITRES.push({ titre, ...(duel && { duel }), pages: [p1, p2], question, choix: [{ t: t1, fin: fin1 }, { t: t2, fin: fin2 }] });

// Île Tourbillon
chap('Le grand bal des tornades', true, [
  vig('grotte', 'Au fond de la grotte, une ombre et un tuba.', 'moi', 'g_bourrasque', 'g:Maestro Bourrasque ! Le gardien de l’île !', 'd:Qui ça ? Moi, je répète. Depuis… depuis quand, déjà ?'),
  vig('rouge', '', '', 'pincette', 'd:Depuis bien trop longtemps pour mes oreilles.'),
  vig('tourbillon', '', 'valsouris1', '', 'g:Maître, vous dirigiez nos tornades ! À la baguette !')
], [
  vig('grotte', '', 'plumeau1', 'g_bourrasque', 'g:Et moi, j’étais votre premier danseur. A… A… ATCHOUM !', 'd:Cet éternuement en si bémol… Je le connais !'),
  vig('violet', '', '', 'pincette', 'd:Formidable. Sa mémoire marche au rhume.'),
  vig('jaune', '', '', 'moi', 'd:Un duel de danse, et tout va lui revenir !')
], 'Quel morceau pour le duel ?',
'Une valse à mille temps', vig('tourbillon', 'Huit tornades se mettent en ligne.', 'moi', 'g_bourrasque', 'g:Trois temps suffiront, Maestro.', 'd:Quelle prétention ! J’adore. EN PISTE !'),
'Du rock, très fort', vig('tourbillon', 'Même les palmiers battent la mesure.', 'moi', 'pincette', 'g:Un, deux, un deux trois QUATRE !', 'd:Je n’entends plus rien. Enfin une bonne nouvelle.'));

// Île Lagon
chap('La mer est partie', false, [
  vig('plage', 'Île Lagon. Il manque juste un détail.', 'moi', 'pincette', 'g:Où est passée la mer ?!', 'd:Enfin une île bien rangée. On repart ?'),
  vig('jaune', '', 'plouffon1', '', 'g:Elle boude au large. Je la connais, c’est ma grand-mère.'),
  vig('lagon', '', '', 'moi', 'd:Une mer, ça ne part pas comme ça. Qui la garde ?')
], [
  vig('lagon', '', 'plouffon1', 'moi', 'g:La Comtesse Hippolyte. Un hippocampe très, très distingué.', 'd:Et elle est où ?'),
  vig('violet', '', 'plouffon1', '', 'g:Dans sa baignoire. Vide. Avec une bouée.'),
  vig('rouge', '', '', 'pincette', 'd:Un hippocampe qui a peur de l’eau. J’aurai tout vu.')
], 'Comment rejoindre le palais ?',
'En courant sur le sable mouillé', vig('plage', 'SPLOTCH. SPLOTCH. SPLOTCH.', 'moi', 'pincette', 'g:Le dernier arrivé nettoie le bateau !', 'd:Je connais un raccourci. Ne me demande pas comment.'),
'En glissant sur les algues', vig('plage', 'Ziiiiiip.', 'moi', 'plouffon1', 'g:Attention devaaaaant !', 'd:Chez nous, on ne freine pas. On éclabousse.'));

chap('Huit bras, zéro réponse', false, [
  vig('lagon', 'Devant le palais de corail.', 'moi', 'poulpito1', 'g:Bonjour ! On cherche la Comtesse.', 'd:Câlin d’abord. Question après. C’est le règlement.'),
  vig('violet', '', '', 'pincette', 'd:Il a huit bras. On en a pour la journée.'),
  vig('jaune', '', 'poulpito1', '', 'g:Je tiens ses huit agendas. Tous vides depuis le brouillard.')
], [
  vig('lagon', '', 'poulpito1', 'moi', 'g:Il est arrivé une nuit, par la mer. Il faisait « RRRON… PSHHH… ».', 'd:Un brouillard qui ronfle ?'),
  vig('rouge', '', '', 'pincette', 'd:Ridicule. Personne ne ronfle, ici. Surtout pas moi.'),
  vig('lagon', '', 'plouffon1', '', 'g:Au matin, la Comtesse ne savait plus nager.')
], 'Comment lui redonner envie de nager ?',
'Avec une toute petite flaque', vig('lagon', 'Une flaque. Très petite. Très polie.', 'moi', 'g_hippolyte', 'g:Juste le bout de la queue, Comtesse ?', 'd:C’est mouillé ! Quelle horreur ! … Encore.'),
'Avec un concours de plongeons', vig('lagon', 'PLOUF. PLOUF. Plif.', 'poulpito1', 'pincette', 'g:Dix sur dix ! J’ai assez de bras pour noter.', 'd:J’ai eu deux. DEUX. Je demande à voir le juge.'));

chap('La Comtesse se jette à l’eau', true, [
  vig('lagon', 'Au palais, dans une baignoire vide.', 'moi', 'g_hippolyte', 'g:Comtesse, la mer vous attend !', 'd:La mer ? Cette chose qui fait des vagues SANS PRÉVENIR ?'),
  vig('violet', '', '', 'pincette', 'd:Sur ce point, je suis assez d’accord avec elle.'),
  vig('jaune', '', 'plouffon1', '', 'g:Mamie revient si la Comtesse plonge. Elle l’a juré !')
], [
  vig('lagon', '', 'poulpito1', 'g_hippolyte', 'g:Vous nagiez debout ! Personne ne nage debout avec autant de chic !', 'd:Du chic, dites-vous ? Continuez, jeune homme.'),
  vig('plage', '', '', 'moi', 'd:Trois longueurs contre nous, Comtesse. Chiche ?'),
  vig('rouge', '', 'g_hippolyte', '', 'g:CHICHE ?! Qu’on m’apporte mon bonnet de bain !')
], 'Qui donne le signal du départ ?',
'Moi, avec un sifflet', vig('lagon', 'Au loin, une vague dresse l’oreille.', 'moi', 'g_hippolyte', 'g:À vos marques… Prêts…', 'd:Une Comtesse ne part pas. Elle S’ÉLANCE.'),
'Pincette, sans faire exprès', vig('lagon', 'PLOUF.', 'moi', 'pincette', 'g:Il a plongé ! C’est parti !', 'd:Je n’ai pas plongé. J’ai GLISSÉ.'));

// Île Racine
chap('La forêt qui tourne en rond', false, [
  vig('foret', 'Île Racine. Arbres : 4 012. Panneaux : zéro.', 'moi', 'pincette', 'g:On est déjà passés devant ce champignon, non ?', 'd:Trois fois. Et il a l’air de plus en plus fâché.'),
  vig('jaune', '', 'mousseron1', '', 'g:Je ne suis pas fâché. C’est ma tête.'),
  vig('violet', '', '', 'pincette', 'd:Enfin quelqu’un qui me comprend.')
], [
  vig('foret', '', 'mousseron1', 'moi', 'g:Les sentiers bougent. Ils suivent notre gardien, qui s’est perdu.', 'd:Perdu ? Dans sa propre forêt ?'),
  vig('foret', '', 'mousseron1', '', 'g:Papi Racine. Le seul arbre qui marche. Il cherche ses racines.'),
  vig('rouge', '', '', 'pincette', 'd:Elles sont au bout de ses pieds. Voilà. Affaire classée.')
], 'Comment ne plus se perdre ?',
'Semer des petits cailloux', vig('foret', 'Un caillou, deux cailloux, trois…', 'moi', 'pincette', 'g:Comme ça, on retrouvera le chemin !', 'd:Ton dernier caillou vient de partir. C’était un escargot.'),
'Suivre Pincette, de côté', vig('foret', 'Pas chassé, pas chassé, pas chassé.', 'moi', 'mousseron1', 'g:Ça marche ! On avance !', 'd:Comment connaît-il ce sentier ? Même moi, je ne le connais pas.'));

chap('Un câlin, ça pique', false, [
  vig('foret', 'Au milieu de la clairière.', 'cactounet1', 'moi', 'g:Personne ne passe sans me faire un câlin.', 'd:Heu… Un tout petit, alors ?'),
  vig('rouge', '', '', 'pincette', 'd:Ma carapace se dévoue. Vite, avant que je réfléchisse.'),
  vig('jaune', '', 'cactounet1', '', 'g:Snif. C’est le plus beau jour de ma vie.')
], [
  vig('foret', '', 'cactounet1', 'moi', 'g:Papi Racine est passé hier. Et avant-hier. Et tout à l’heure.', 'd:Il tourne en rond ! Il faut marcher avec lui.'),
  vig('violet', '', 'cactounet1', '', 'g:Il demande à tout le monde où il est planté.'),
  vig('foret', '', 'mousseron1', '', 'g:Chut. Le sol tremble. Boum… Boum… Le voilà.')
], 'Comment arrêter un arbre qui marche ?',
'Marcher avec lui en discutant', vig('foret', 'Petits pas, grands pas. Boum. Boum.', 'moi', 'g_racine', 'g:Belle journée pour une promenade, Papi !', 'd:Une promenade ? Je croyais que j’étais en retard. Mais à quoi ?'),
'Lui faire un croche-racine', vig('foret', 'BADABOUM.', 'moi', 'pincette', 'g:Oups. Pardon, Papi !', 'd:Bravo. Trois cents ans qu’il tenait debout.'));

chap('Papi Racine prend racine', true, [
  vig('foret', 'Devant le plus vieil arbre creux.', 'moi', 'g_racine', 'g:Papi Racine, c’est vous, le gardien de cette île !', 'd:Moi ? Je ne retrouve déjà pas mes feuilles.'),
  vig('violet', '', 'mousseron1', '', 'g:Vous m’avez appris à bouder, quand j’étais petit.'),
  vig('jaune', '', 'cactounet1', '', 'g:Et moi, à dire bonjour AVANT de piquer.')
], [
  vig('foret', '', 'g_racine', 'moi', 'g:Cette nuit-là, le brouillard ronflait. Il sentait… le crabe.', 'd:Le crabe ?'),
  vig('rouge', '', '', 'pincette', 'd:Quoi ? Pourquoi vous me regardez TOUS ?'),
  vig('jaune', '', '', 'moi', 'd:On verra ça plus tard. D’abord, trois tours de forêt, Papi !')
], 'Comment on marche, pour le premier tour ?',
'Sans écraser une seule fleur', vig('foret', 'Sur la pointe des racines.', 'moi', 'g_racine', 'g:Tout en douceur…', 'd:Pardon, pâquerette. Pardon, violette. À NOUS, petite !'),
'À reculons', vig('foret', 'Boum. Boum. Aïe. Boum.', 'moi', 'pincette', 'g:Attention derrière, Papi !', 'd:Et de côté, personne n’y pense ? C’est pourtant très chic.'));

// Île Ressort
chap('L’île qui fait boing', false, [
  vig('orage', 'Île Ressort. Le sol fait BOING.', 'moi', 'pincette', 'g:Regarde, je rebondis !', 'd:Et moi, je refuse. BOING. J’ai dit que je ref… BOING.'),
  vig('jaune', '', 'boingrelot1', '', 'g:Bonjoooour ! Au revoiiiir ! Rebonjoooour !'),
  vig('violet', '', '', 'moi', 'd:Il ne s’arrête donc jamais ?')
], [
  vig('orage', '', 'boingrelot1', 'moi', 'g:L’orage est coincé. Toujours le même éclair, depuis des années !', 'd:Et votre gardienne ne fait rien ?'),
  vig('orage', '', 'boingrelot1', '', 'g:La Professeure Kangowatt ? Elle porte des semelles de plomb.'),
  vig('rouge', '', '', 'pincette', 'd:Une kangourou qui ne saute plus. Quelle personne raisonnable.')
], 'Comment traverser l’île ?',
'De trampoline en trampoline', vig('orage', 'BOING. BOING. BOING.', 'moi', 'pincette', 'g:Plie les genoux, Pincette !', 'd:J’ai dix pattes. LEQUEL de mes genoux ?'),
'Accrochée à Boingrelot', vig('orage', 'Direction : en haut. Puis en bas.', 'moi', 'boingrelot1', 'g:Et pour freiner, on fait comment ?', 'd:Freiner ? Connais pas ce mot.'));

chap('Une idée par seconde', false, [
  vig('orage', 'Devant le laboratoire.', 'ampoulot1', 'moi', 'g:J’ai une idée ! … Perdue. J’ai une idée ! … Perdue aussi.', 'd:Une seule suffirait, tu sais.'),
  vig('violet', '', '', 'pincette', 'd:Elle clignote. C’est fatigant. Tout est fatigant.'),
  vig('jaune', '', 'ampoulot1', '', 'g:J’ai une idée ! Pour sauter, il faut… SAUTER !')
], [
  vig('orage', '', 'ampoulot1', 'moi', 'g:La Professeure a tout noté sur le brouillard. Lis !', 'd:« Il ronfle. Il revient la nuit. Il suit… UN BATEAU. »'),
  vig('rouge', '', '', 'pincette', 'd:Un bateau ? Lequel ? Il y en a plein. Enfin, un.'),
  vig('orage', '', '', 'moi', 'd:Cette nuit, on monte la garde.')
], 'Qui guette le brouillard cette nuit ?',
'Moi, avec une lampe', vig('brume', 'Minuit.', 'moi', 'pincette', 'g:Je ne vois rien, mais j’entends… RRRON. PSHHH. C’est tout près !', 'd:Zzz… Pas fatigué… Zzz…'),
'Ampoulot, il éclaire tout seul', vig('brume', 'Minuit. Clic, clac, clic.', 'ampoulot1', 'pincette', 'g:J’ai vu d’où il vient ! C’est… Ah. Perdue.', 'd:Zzz… Pas moi… Zzz…'));

chap('Les semelles de plomb', true, [
  vig('orage', 'Au laboratoire, les pieds bien au sol.', 'moi', 'g_kangowatt', 'g:Professeure, l’île a besoin que vous sautiez !', 'd:Et si je ne redescends pas ? Avez-vous fait le calcul ?'),
  vig('jaune', '', 'boingrelot1', '', 'g:On redescend toujoooours ! C’est la meilleure partie !'),
  vig('violet', '', 'ampoulot1', '', 'g:J’ai une idée ! Enlevez vos chaussures !')
], [
  vig('orage', '', 'g_kangowatt', 'moi', 'g:Enlever mes… Personne n’y avait pensé en deux cents ans.', 'd:On saute ensemble. Trois fois. Vous me suivez ?'),
  vig('rouge', '', '', 'pincette', 'd:Moi, je compte. D’ici. Assis.'),
  vig('orage', '', 'g_kangowatt', '', 'g:Oh ! J’ai des fourmis dans les ressorts !')
], 'Quel premier saut ?',
'Un grand écart dans les airs', vig('orage', 'Clonk. Les semelles tombent.', 'moi', 'g_kangowatt', 'g:Regardez, sans les mains !', 'd:Personne ne saute avec les mains. À MOI !'),
'Un salto, tout en boule', vig('orage', 'Clonk. Les semelles tombent.', 'moi', 'pincette', 'g:Et hop, la boule !', 'd:Sur MA patte. La sixième. Ma préférée.'));

// Île Rocaille
chap('Ça monte, ça monte, ça monte', false, [
  vig('roche', 'Île Rocaille. Que des montées.', 'moi', 'pincette', 'g:On roule depuis une heure et ça monte toujours !', 'd:Toi, tu roules. Moi, je suis dans le panier. Plus vite.'),
  vig('jaune', '', 'rocaillou1', '', 'g:Place ! Bolide en approche ! … J’arrive. … Bientôt.'),
  vig('violet', '', '', 'pincette', 'd:À ce rythme-là, il arrivera l’hiver prochain.')
], [
  vig('roche', '', 'rocaillou1', 'moi', 'g:Avant, il y avait des descentes. Fiouuuu ! Le Baron les a perdues.', 'd:Perdre des descentes ? Mais comment ?'),
  vig('roche', '', 'rocaillou1', '', 'g:Il a oublié le mot « bas ». Il ne connaît que « haut ».'),
  vig('rouge', '', '', 'pincette', 'd:Le château est à gauche du rocher. Enfin… j’imagine.')
], 'Comment grimper plus vite ?',
'À vélo, debout sur les pédales', vig('roche', 'Pfff. Pfff. Pfff.', 'moi', 'rocaillou1', 'g:Allez, encore un virage !', 'd:Attends-moi ! Je suis juste derrière ! … Depuis ce matin.'),
'En roller, en zigzag', vig('roche', 'Zig. Zag. Zig. BONG.', 'moi', 'pincette', 'g:C’était quoi, ce bong ?', 'd:Le panneau « Attention au panneau ».'));

chap('La course du siècle', false, [
  vig('roche', 'Au dernier virage.', 'foncargot1', 'rocaillou1', 'g:Je suis l’escargot le plus rapide du monde !', 'd:Et moi, la tortue la plus rapide de l’univers !'),
  vig('jaune', '', '', 'moi', 'd:Alors faites la course ! Le premier au château a gagné.'),
  vig('violet', '', '', 'pincette', 'd:Prévenez-moi dans un siècle.')
], [
  vig('roche', 'Trois heures et deux mètres plus tard.', 'foncargot1', 'moi', 'g:Tu as vu ce départ ? Ma coquille fume !', 'd:C’est de la buée. Mais c’est très impressionnant.'),
  vig('nuit', 'Cette nuit-là.', 'rocaillou1', '', 'g:RRRON… Le brouillard ! Il sort de… votre bateau !'),
  vig('rouge', 'Au matin.', '', 'pincette', 'd:J’ai très mal dormi. Quelqu’un ronflait.')
], 'Qui gagne la course ?',
'Rocaillou, d’une carapace', vig('roche', 'Photo-finish !', 'rocaillou1', 'foncargot1', 'g:Victoire ! Je n’ai presque pas vu le paysage !', 'd:Ma bave a calé. Je demande une revanche !'),
'Fonçargot, d’une antenne', vig('roche', 'Photo-finish !', 'foncargot1', 'pincette', 'g:TURBO-BAVE ! Merci, merci, pas d’autographe !', 'd:Ils ont fait douze mètres. DOUZE. J’ai vieilli.'));

chap('Le Baron a perdu le bas', true, [
  vig('roche', 'Au château, tout en haut de tout.', 'moi', 'g_granit', 'g:Baron Granit, il faut nous rendre les descentes !', 'd:Des-cen-tes ? Ça ne me dit rien. C’est joli, remarquez.'),
  vig('jaune', '', 'rocaillou1', '', 'g:Le vent dans la carapace, Baron ! Les virages ! Le FIOUUU !'),
  vig('violet', '', 'g_granit', '', 'g:Le fiou… J’ai eu un vélo, autrefois. Un rouge.')
], [
  vig('roche', '', 'g_granit', 'moi', 'g:Et si, une fois en bas, je n’arrivais plus à remonter ?', 'd:On remontera ensemble. Ça, on sait faire !'),
  vig('rouge', '', '', 'pincette', 'd:Parle pour toi. Je reste dans le panier.'),
  vig('jaune', '', 'foncargot1', '', 'g:Je donne le départ ! Attention… Attenti… Atten…')
], 'Quel engin pour le Baron ?',
'Un vélo rouge tout neuf', vig('roche', 'Dring, dring !', 'moi', 'g_granit', 'g:Et il a une sonnette, Baron.', 'd:UNE SONNETTE ?! Il fallait commencer par là !'),
'Une luge à roulettes', vig('roche', 'Ça grince. C’est sûrement normal.', 'moi', 'pincette', 'g:J’ai serré toutes les vis. Enfin, presque.', 'd:Il en reste quatre dans ta main. QUATRE.'));

// Île Braise
chap('Le volcan a le hoquet', false, [
  vig('volcan', 'Île Braise. HIC !', 'moi', 'pincette', 'g:C’est le volcan qui vient de faire « hic » ?', 'd:Il m’a craché dessus. Un GLAÇON.'),
  vig('jaune', '', 'braisette1', '', 'g:Vite, vite ! Mes tartines sont froides ! Au secours !'),
  vig('violet', '', '', 'moi', 'd:Un volcan qui crache des glaçons ?')
], [
  vig('volcan', '', 'braisette1', 'moi', 'g:Notre gardienne, Cheffe Flambine, est une dragonne. Avant, elle crachait du feu.', 'd:Et maintenant ?'),
  vig('violet', '', 'braisette1', '', 'g:Elle souffle du givre. On patine dans sa cuisine.'),
  vig('rouge', '', '', 'pincette', 'd:Il fait frais, c’est calme… J’achète une maison ici.')
], 'Comment faire passer un hoquet de volcan ?',
'Courir trois fois autour', vig('volcan', 'Et d’un ! Et de deux ! Et de…', 'moi', 'braisette1', 'g:Allez, on garde le rythme !', 'd:Je cours si vite que ma queue se rallume !'),
'Lui faire très peur', vig('volcan', '« BOUH ! »', 'moi', 'pincette', 'g:Il a sursauté !', 'd:MOI aussi. Préviens, la prochaine fois.'));

chap('Promis, ça ne pique pas', false, [
  vig('volcan', 'Devant la cuisine gelée.', 'pimentin1', 'moi', 'g:Goûte ma sauce ! Promis, elle ne pique pas.', 'd:Pourquoi tu pleures, alors ?'),
  vig('jaune', '', 'pimentin1', '', 'g:C’est l’émotion. Et un peu la sauce.'),
  vig('rouge', '', '', 'pincette', 'd:Donne. Un crabe ne craint ri… HAAAAA !')
], [
  vig('volcan', 'Pincette court. Vite. Et TOUT DROIT.', 'moi', 'pimentin1', 'g:Pincette ! Tu marches tout droit !', 'd:Ma sauce fait des miracles.'),
  vig('violet', '', '', 'pincette', 'd:Tout droit… Je faisais ça, avant. Avant quoi, déjà ?'),
  vig('volcan', '', '', 'moi', 'd:Pincette… Toi aussi, tu as oublié quelque chose ?')
], 'Que faire de cette sauce ?',
'La porter à Cheffe Flambine', vig('volcan', 'Une cuillère. Une toute petite.', 'moi', 'g_flambine', 'g:Goûtez, Cheffe. Juste pour avoir votre avis.', 'd:Il manque du sel. Et… tiens ? J’ai chaud aux narines.'),
'La verser dans le volcan', vig('volcan', 'Glou, glou, glou… BLOP.', 'pimentin1', 'pincette', 'g:Le hoquet est parti ! Il est monté, en fait.', 'd:Le volcan me regarde. Avec appétit.'));

chap('Flamme, reviens !', true, [
  vig('volcan', 'Le volcan gronde. La Cheffe grelotte.', 'moi', 'g_flambine', 'g:Cheffe, il faut rallumer votre flamme !', 'd:Ma flamme ? Perdue, un soir de brouillard. Avec mes recettes.'),
  vig('jaune', '', 'braisette1', '', 'g:Vous m’avez appris à griller mes tartines !'),
  vig('violet', '', 'pimentin1', '', 'g:Et moi, à ne plus pleurer. Bon, ça a raté.')
], [
  vig('volcan', '', 'g_flambine', 'moi', 'g:Pour chauffer mes narines, il fallait… courir. Ça me revient !', 'd:Alors trois sprints ! On est prêts !'),
  vig('rouge', '', '', 'pincette', 'd:J’ai couru hier. Je suis tranquille pour dix ans.'),
  vig('volcan', '', 'braisette1', '', 'g:À vos marques… Prêts… TOASTEZ !')
], 'On court où ?',
'Autour du cratère', vig('volcan', 'Le sol est chaud. Très bon pour le rythme.', 'moi', 'g_flambine', 'g:Le dernier arrivé fait la vaisselle !', 'd:La vaisselle de DEUX CENTS ans ? ON FONCE !'),
'Jusqu’à la plage et retour', vig('plage', 'Trois traces de pieds. Une de pinces.', 'moi', 'pincette', 'g:Tu cours avec nous, finalement ?', 'd:Je tiens le chrono. De très près. C’est tout.'));

// Île Dodo
chap('Minuit, encore minuit', false, [
  vig('nuit', 'Île Dodo. Il est minuit. Depuis longtemps.', 'moi', 'pincette', 'g:Tout le monde est debout. Personne n’arrive à dormir !', 'd:Quelle drôle d’île. Elle me rappelle… Non. Rien.'),
  vig('jaune', '', 'dodolune1', '', 'g:Huit siècles que je bâille. AAAAH… Toujours rien.'),
  vig('violet', '', '', 'moi', 'd:Et votre gardien, où est-il ?')
], [
  vig('nuit', '', 'dodolune1', 'moi', 'g:Un soir, il a pris son bateau. Depuis, plus de sommeil.', 'd:Son bateau ? Il était comment ?'),
  vig('nuit', '', 'dodolune1', '', 'g:Petit. En bois. Il s’appelait « La Coquille ».'),
  vig('rouge', '', '', 'pincette', 'd:Un nom très courant. Très, TRÈS courant.')
], 'Que faire pour aider les habitants ?',
'Des étirements, tous ensemble', vig('nuit', 'On tire les bras. On tire les pattes.', 'moi', 'pincette', 'g:Et on souffle, tout doucement…', 'd:Et de neuf, et de dix. Voilà. J’ai tout étiré.'),
'Compter les moutons', vig('nuit', 'Trois mille six, trois mille sept…', 'dodolune1', 'pincette', 'g:C’est long, un troupeau.', 'd:Il y en a un qui triche. Il est déjà passé.'));

chap('Le trône minuscule', false, [
  vig('nuit', 'Sur le toit du village.', 'chouettoile1', 'moi', 'g:Cette étoile, là-haut, c’est Gérard. Gérard a tout vu.', 'd:Et il a vu quoi, Gérard ?'),
  vig('jaune', '', 'chouettoile1', '', 'g:Un gardien si fatigué qu’il ronflait du brouillard.'),
  vig('violet', '', '', 'moi', 'd:Un brouillard qui fait tout oublier… Même à lui !')
], [
  vig('nuit', 'Dans le palais, un trône. Minuscule.', 'moi', 'chouettoile1', 'g:Un coussin rond, et de la place pour dix pattes…', 'd:Et une lettre brodée. Un P.'),
  vig('rouge', '', '', 'pincette', 'd:P comme Patate. P comme Porte. P comme PAS MOI.'),
  vig('jaune', '', '', 'moi', 'd:P comme Pincette ! C’est TOI, le huitième gardien !')
], 'Que dire à Pincette ?',
'« Personne ne t’en veut »', vig('nuit', 'Un long silence. Dix pattes qui gigotent.', 'moi', 'pincette', 'g:Tu ne savais pas. Et tu nous as tous aidés.', 'd:J’ai une poussière dans l’œil. Dans les deux. Ne regarde pas.'),
'« Assieds-toi, pour voir »', vig('nuit', 'Pile à sa taille.', 'moi', 'pincette', 'g:Alors, il est confortable ?', 'd:C’est… exactement la forme de mes fesses. Oh non.'));

chap('Bonne nuit, Pincette', true, [
  vig('nuit', 'Sur le petit trône.', 'moi', 'pincette', 'g:Il te faut une vraie nuit. Sans brouillard.', 'd:Dormir ? JAMAIS. Je ne suis PAS fati… AAAAH… gué.'),
  vig('nuit', '', 'rouille', '', 'g:Nous sommes tous venus ! J’ai même éteint le four.'),
  vig('jaune', '', 'g_flambine', '', 'g:J’ai apporté du lait chaud. Et un extincteur.')
], [
  vig('nuit', '', 'g_bourrasque', 'moi', 'g:Berceuse en crabe mineur ! Et un, et deux…', 'd:Prêt, Pincette ? Trois berceuses, et au lit.'),
  vig('rouge', '', '', 'pincette', 'd:Essayez donc ! J’ai huit siècles d’entraînement !'),
  vig('violet', '', '', 'moi', 'd:Et demain, tu te souviendras de tout.')
], 'Juste avant la berceuse, {n}…',
'lui fait un câlin', vig('nuit', 'Dix pattes d’un coup.', 'moi', 'pincette', 'g:Pour te porter chance, vieux grognon.', 'd:Lâche-moi. … Pas tout de suite.'),
'lui raconte une histoire', vig('nuit', '« Il était une fois un crabe… »', 'moi', 'pincette', 'g:… qui avait un bateau et aucune envie de ramer.', 'd:Je la connais. Le crabe est très beau, dedans.'));

// Le gardien de chaque île, boss de son dernier chapitre
const DUELS = [
  {
    fond: 'fort',
    debut: 'Halte ! Nul ne passe… Aïe, mon genou grince.',
    touche: ['Aïe ! Ça pique ! C’est de la triche !', 'Encore ?! Mon armure n’a plus un boulon !'],
    fin: 'Je me souviens de TOUT ! Je suis le gardien ! Et j’ai laissé le four allumé !'
  }, {
    fond: 'tourbillon',
    debut: 'Musique ! Heu… Quelle musique, déjà ?',
    touche: ['Ce pas chassé… Je l’ai inventé un mardi !', 'Mes pieds s’en souviennent ! Et ma tête arrive !'],
    fin: 'Ma baguette ! Mes tornades ! Et ce brouillard qui ronflait, la nuit où j’ai tout oublié !'
  }, {
    fond: 'lagon',
    debut: 'Pas de vague, je vous prie. Je sors du coiffeur.',
    touche: ['C’est froid ! C’est humide ! C’est… délicieux ?', 'Regardez ! Je flotte avec élégance !'],
    fin: 'Je nage ! Je suis la Comtesse du Lagon ! Mer, ma chérie, tu peux rentrer !'
  }, {
    fond: 'foret',
    debut: 'Un tour, deux tours… J’en suis à combien, moi ?',
    touche: ['Ah, cette souche ! Ma cousine Germaine !', 'Encore un pas… Ça sent la maison !'],
    fin: 'C’est ICI que je suis planté ! Quelle vue ! Bon. Je vais enfin m’asseoir.'
  }, {
    fond: 'orage',
    debut: 'D’après mes calculs, ceci est une très mauvaise idée.',
    touche: ['Je décolle ! C’est contraire à tous mes calculs !', 'Plus haut ! PLUS HAUT ! Où est mon crayon ?'],
    fin: 'EURÊKA ! Je suis la gardienne de l’orage ! Note : le brouillard vient d’un BATEAU !'
  }, {
    fond: 'roche',
    debut: 'Haut. Très haut. Je ne connais que haut.',
    touche: ['Oh ! Le sol penche… dans le BON sens !', 'Fiou ! J’ai dit « fiou » ! Tout seul !'],
    fin: 'EN BAS ! Voilà le mot ! Je suis le Baron des descentes ! FIOUUUU !'
  }, {
    fond: 'volcan',
    debut: 'Atch… Pardon. Un glaçon.',
    touche: ['Ça fume ! Mes narines fument !', 'Une étincelle ! Reculez les rideaux !'],
    fin: 'FWOOOSH ! Je suis la gardienne du feu ! Et tout le monde reprend une tartine !'
  }, {
    fond: 'nuit',
    debut: 'Je vous préviens : je dors très mal. C’est mon seul talent.',
    touche: ['Je ferme juste UN œil. Pour vérifier.', 'Les deux yeux. Mais c’est pour… AAAAH… réfléchir.'],
    fin: 'Je me souviens de tout. Je suis le gardien de l’Île Dodo. Merci, {n}. Bonne nu… Zzz.'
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

// Cartes ultra rares : [nom, coup, texte]
const ULTRAS = {
  u_acier: ['Fer et Fleuret', 'Estoc à la marmite', 'L’un pique, l’autre assomme. Ils s’excusent ensemble.'], u_air: ['Le Grand Ballet', 'Tempête de plumes', 'L’une danse, l’autre éternue. Le public est debout.'],
  u_eau: ['Fureur des Mers', 'Câlin tsunami', 'Huit bras et une vague. Personne ne repart sec.'], u_plante: ['Épines et Sagesse', 'Crochet du vieux chêne', 'Un sage et un boxeur. Devine qui a le dernier mot.'],
  u_feu: ['Double Brasier', 'Barbecue cosmique', 'Ils ont grillé le dîner. Et la cuisine.'], u_foudre: ['Haute Tension', 'Court-circuit sauteur', 'Une idée de génie, un saut de grenouille. Boum.'],
  u_roche: ['La Course du Siècle', 'Photo-finish', 'Tortue contre escargot. Elle dure depuis un siècle.'], u_lune: ['Nuit Blanche', 'Berceuse ultime', 'L’une compte les étoiles. L’autre dort déjà.'],
  u_pincette: ['Pincette en or', 'Grognement royal', 'Fait semblant de s’en moquer. A commandé douze cadres.'], u_rouille: ['Sire Tout-Neuf', 'Éclat aveuglant', 'Il brille tellement qu’il ne se reconnaît plus.'],
  u_gardiennes: ['Les Gardiennes', 'Serment des quatre', 'Quatre héroïnes, un bateau, zéro frein.'], u_iles: ['Les 8 îles réunies', 'Grand rassemblement', 'Elles se reparlent enfin. Huit siècles de potins à rattraper.']
};
// Chance d'en trouver une dans un booster, et nombre de boosters au bout duquel elle est garantie
const CHANCE_ULTRA = .15, BOOSTERS_ULTRA = 8;

// Pages de l'album : [titre, icône]
const ONGLETS = { pref: ['Mes préférés', 'coeur'], ...Object.fromEntries(Object.keys(TYPES).map(t => [t, [ILES.find(i => i.type === t).nom, 't_' + t]])), ultra: ['Les ultra rares', 'couronne'], heros: ['Les héros', 'av1'], objets: ['La garde-robe', 'h_pirate'] };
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
  lune: [['chouettoile', 1, 'Chut. Gérard dort. C’est une étoile.'], ['dodolune', 2, 'Je garde le chemin. Zzz. Je garde, j’ai dit.'], ['chouettoile', 2, 'J’en étais à mille étoiles. Ou à douze. Zut.'], ['dodolune', 3, 'On me réveille pour ça ? Alors, ça va bouger.'], ['chouettoile', 3, 'La nuit, c’est moi qui décide. Et je décide : défi !']]
};
const AIE = ['Aïe ! Enfin, non. Même pas mal.', 'Hé ! Qui t’a appris ça ?', 'Un bouclier en moins. J’en avais trop, de toute façon.', 'Ouille. C’était très élégant.', 'Attends, je n’étais pas prêt !', 'Oh ! Tu peux refaire ? Au ralenti ?', 'Mon bouclier ! Il était tout neuf.', 'Bon. Celui-là, il compte à moitié.'];
const BRAVO = ['D’accord, d’accord ! Passe. Et prends ce booster, il me gênait.', 'Tu es trop forte. Je vais m’asseoir. Longtemps.', 'Bravo ! Je raconterai que vous étiez douze.', 'J’abandonne. Mais avec beaucoup de classe.', 'Passe, championne. Je n’ai rien vu.', 'Trois défis ! Moi, j’ai mal rien qu’en regardant.'];

// Le chemin : départ, puis 14 points jusqu'au bout ; loin : hauteur où tout paraît petit ; route : bord, sol, reflet
const CHEMIN = [[70, 782], [220, 776], [395, 752], [570, 768], [745, 748], [885, 690], [735, 652], [550, 670], [360, 662], [215, 612], [360, 574], [505, 594], [630, 572], [725, 540], [835, 520]];
const ROUTES = {
  acier: { route: ['#8A5A32', '#D9AE72', '#F0D09A'], loin: 268, pts: [[70, 778], [215, 772], [385, 752], [560, 764], [735, 745], [872, 676], [722, 640], [540, 652], [350, 655], [215, 598], [375, 566], [520, 536], [607, 462], [735, 372], [905, 272]] },
  air: { route: ['#7A4A86', '#D9A9D0', '#F2D2E6'] },
  eau: { route: ['#A9713A', '#F2CE8E', '#FFE9BC'], loin: 340, pts: [[70, 782], [220, 776], [395, 752], [570, 768], [745, 748], [885, 690], [735, 654], [550, 672], [360, 664], [225, 612], [385, 578], [555, 572], [690, 502], [790, 426], [915, 345]] },
  plante: { route: ['#5E5A2C', '#C9B87A', '#E8DCA2'] }, foudre: { route: ['#5B4A3E', '#C2A070', '#E2C894'] }, roche: { route: ['#7A4E42', '#D3A17C', '#EFC9A2'] }, feu: { route: ['#5E2A26', '#C07A4E', '#E8A66E'] }, lune: { route: ['#3E3566', '#9C8CC4', '#C6BAE4'] }
};
