const TYPES = {
  acier: 'Acier', air: 'Air', eau: 'Eau', plante: 'Plante',
  feu: 'Feu', foudre: 'Foudre', roche: 'Roche', lune: 'Lune'
};

// Points gagnés par minute selon l'effort de l'activité (1, 2 ou 3 éclairs)
const EFFORT = [0, .7, 1, 1.3];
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
  { id: 'casserolin', type: 'acier', besoin: 150, noms: ['Casserolin', 'Marmitor', 'Chaudronix'], coup: 'Coup de poêle', txt: 'Bout de colère au moindre courant d’air. Puis refroidit.' },
  { id: 'plumeau', type: 'air', besoin: 150, noms: ['Plumeau', 'Plumage', 'Plumajesté'], coup: 'Atchoum de gala', txt: 'Se croit très élégant. Éternue à chaque pirouette.' },
  { id: 'poulpito', type: 'eau', besoin: 150, noms: ['Poulpito', 'Poulpeto', 'Poulpissimo'], coup: 'Étreinte des abysses', txt: 'Fait des câlins à huit bras. Prévois du temps.' },
  { id: 'cactounet', type: 'plante', besoin: 150, noms: ['Cactounet', 'Cactouffe', 'Cactempereur'], coup: 'Crochet piquant', txt: 'Voudrait un câlin. Personne ne se propose.' },
  { id: 'pimentin', type: 'feu', booster: 1, noms: ['Pimentin', 'Pimentor', 'Pimentissime'], coup: 'Haleine volcanique', txt: 'Jure qu’il ne pique pas. Tout le monde pleure.' },
  { id: 'ampoulot', type: 'foudre', booster: 1, noms: ['Ampoulot', 'Lampistor', 'Eurêkator'], coup: 'Idée lumineuse', txt: 'A une idée géniale par seconde. Souvent la même.' },
  { id: 'foncargot', type: 'roche', booster: 1, noms: ['Fonçargot', 'Turbogot', 'Supersonigot'], coup: 'Turbo-bave', txt: 'L’escargot le plus rapide du monde. D’après lui.' },
  { id: 'chouettoile', type: 'lune', booster: 1, noms: ['Chouettoile', 'Chouettastre', 'Chouettissime'], coup: 'Pluie d’étoiles', txt: 'Connaît toutes les étoiles par leur prénom. Surtout Gérard.' }
];

// Points d'énergie pour gagner un booster
const BOOSTER = 120;

// Garde-robe : h = tête, v = visage, d = dos (préfixe des images)
const OBJETS = {
  h_pirate: 'Chapeau de pirate', h_sorciere: 'Chapeau de sorcière', h_bonnet: 'Bonnet à pompon', h_fleurs: 'Couronne de fleurs', h_viking: 'Casque viking', h_chef: 'Toque de chef', h_fete: 'Chapeau de fête',
  v_soleil: 'Lunettes de star', v_coeurs: 'Lunettes cœurs', v_heros: 'Masque de héros', v_monocle: 'Monocle chic', v_moustache: 'Moustache', v_clown: 'Nez de clown', v_plongee: 'Masque et tuba',
  d_cape: 'Cape rouge', d_nuit: 'Cape de nuit', d_fee: 'Ailes de fée', d_dragon: 'Ailes de dragon', d_ballons: 'Ballons', d_fusee: 'Sac fusée'
};

// Où poser les objets, pour chaque stade : tête, yeux, dos (x, y, taille)
const POSE = {
  piquoti: [[120, 79, .91, 120, 112.9, .76, 120, 180.2, .72], [120, 79.4, .79, 120, 108.6, .66, 120, 175.6, .82], [120, 82.6, .62, 120, 105.7, .52, 120, 170.1, .88]],
  valsouris: [[120, 79, .74, 120, 111, .64, 120, 173.3, .7], [120, 69.7, .67, 120, 98.5, .58, 120, 162.9, .82], [120, 63.7, .58, 120, 88.7, .5, 120, 153.8, .95]],
  plouffon: [[118, 110.4, .62, 120, 151.7, .61, 120, 158, .74], [118, 94, .72, 120, 142, .71, 120, 148, .86], [118, 84.2, .75, 120, 134.1, .74, 120, 140, .9]],
  mousseron: [[120, 60.9, .82, 120, 125.5, .53, 120, 180.8, .72], [120, 49.1, .77, 120, 117.2, .49, 120, 174.8, .8], [120, 40.1, .71, 120, 107.3, .45, 120, 167.6, .9]],
  braisette: [[120, 83, .8, 120, 116, .68, 120, 178.8, .72], [120, 77.7, .72, 120, 107.4, .61, 120, 172.4, .84], [120, 69.7, .62, 120, 95.5, .53, 120, 162.8, .95]],
  boingrelot: [[120, 113.2, .69, 120, 111.4, .79, 120, 176, .78], [120, 94, .78, 120, 92, .89, 120, 164, .9], [120, 83.6, .81, 120, 81.5, .93, 120, 156, .95]],
  rocaillou: [[189, 120.8, .44, 194.8, 141.8, .39, 76.4, 146, .67], [201.3, 83.8, .49, 207.9, 107.5, .44, 74, 112.3, .76], [199.4, 86.5, .48, 205.9, 109.8, .43, 74.8, 114.4, .74]],
  dodolune: [[110, 130, .68, 110, 161, .61, 140, 176, .72], [120, 80.4, .67, 120, 110.1, .64, 120, 172.4, .82], [120, 74.8, .59, 120, 101.2, .57, 120, 165.2, .92]],
  casserolin: [[112, 101.2, .74, 112, 163.2, .61, 112, 162, .8], [108, 84.6, .83, 108, 153.8, .69, 108, 152, .88], [106, 76, .86, 106, 148, .71, 106, 146, .92]],
  plumeau: [[120, 56.6, .61, 120, 76.4, .58, 120, 140, .72], [120, 49.7, .67, 120, 71.3, .63, 120, 140, .8], [120, 48, .68, 120, 70, .64, 120, 140, .9]],
  poulpito: [[120, 98.4, .77, 120, 143.1, .64, 120, 142, .78], [120, 82.4, .86, 120, 132.3, .72, 120, 132, .9], [120, 74, .9, 120, 126, .75, 120, 126, .95]],
  cactounet: [[120, 89.5, .6, 120, 129.1, .55, 120, 152, .72], [120, 70.7, .67, 120, 114.9, .62, 120, 140, .84], [120, 63.4, .69, 120, 108.4, .63, 120, 134, .9]],
  pimentin: [[120, 95.6, .74, 120, 135.1, .61, 120, 144, .74], [120, 79.2, .81, 120, 122.5, .67, 120, 132, .84], [120, 78.3, .79, 120, 120.6, .66, 120, 130, .86]],
  ampoulot: [[120, 52.5, .79, 120, 101.4, .6, 120, 178.5, .74], [120, 46.6, .77, 120, 94.5, .59, 120, 173.3, .84], [120, 47.3, .71, 120, 91, .54, 120, 168.1, .9]],
  foncargot: [[180.2, 118.5, .48, 180.7, 142.6, .32, 96.8, 142.6, .64], [188.4, 103.9, .53, 188.8, 130.2, .35, 97.2, 130.2, .7], [191.8, 101.8, .49, 192.2, 126.5, .33, 106.4, 126.5, .65]],
  chouettoile: [[120, 104, .81, 120, 137.4, .66, 120, 154, .76], [120, 90, .88, 120, 126.5, .72, 120, 144, .86], [120, 86, .88, 120, 122.5, .72, 120, 140, .92]]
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

const EVOLUTIONS = [0, 120, 300];

const GRADES = [[0, 'Moussaillonne'], [150, 'Exploratrice'], [300, 'Navigatrice'], [450, 'Capitaine'], [900, 'Gardienne'], [1800, 'Grande Gardienne'], [2700, 'Légende des îles']];

// n : nuages quand l’île est verrouillée, b : place du bateau
const ILES = [
  { nom: 'Île Fleuret', b: [92, 292], type: 'acier', x: 190, y: 494, n: [[130, 400], [245, 460]], gardien: 'Sire Rouille', img: 'rouille' },
  { nom: 'Île Tourbillon', b: [566, 352], type: 'air', x: 430, y: 366, n: [[360, 270], [500, 325]] },
  { nom: 'Île Lagon', b: [556, 566], type: 'eau', x: 660, y: 506, n: [[610, 400], [730, 470]] },
  { nom: 'Île Racine', b: [520, 700], type: 'plante', x: 420, y: 630, n: [[370, 520], [480, 600]] },
  { nom: 'Île Ressort', b: [842, 672], type: 'foudre', x: 700, y: 716, n: [[650, 620], [760, 680]] },
  { nom: 'Île Rocaille', b: [1022, 430], type: 'roche', x: 950, y: 598, n: [[890, 510], [1010, 570]] },
  { nom: 'Île Braise', b: [986, 262], type: 'feu', x: 890, y: 372, n: [[830, 270], [960, 330]] },
  { nom: 'Île Dodo', b: [950, 170], type: 'lune', x: 1070, y: 214, n: [[1030, 150], [1120, 190]] }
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

const DUEL = {
  debut: 'Halte ! Nul ne passe… Aïe, mon genou grince.',
  touche: ['Aïe ! Ça pique ! C’est de la triche !', 'Encore ?! Mon armure n’a plus un boulon !'],
  rate: ['Ha ! Raté. J’ai même eu le temps de bâiller.', 'À côté ! Vise le gardien, pas le rideau.', 'Presque ! J’ai senti un petit courant d’air.'],
  fin: 'Je me souviens de TOUT ! Je suis le gardien ! Et j’ai laissé le four allumé !'
};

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
const ONGLETS = { ...Object.fromEntries(Object.keys(TYPES).map(t => [t, [ILES.find(i => i.type === t).nom, 't_' + t]])), ultra: ['Les ultra rares', 'couronne'], heros: ['Les héros', 'av1'], objets: ['La garde-robe', 'h_pirate'] };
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
