const TYPES = {
  acier: 'Acier', air: 'Air', eau: 'Eau', plante: 'Plante',
  feu: 'Feu', foudre: 'Foudre', roche: 'Roche', lune: 'Lune'
};

const ACTIVITES = [
  { nom: 'Escrime', type: 'acier', mot: 'Touché ! Non, pas moi. Range ça tout de suite.' },
  { nom: 'Danse', type: 'air', mot: 'Moi, j’ai le tournis rien qu’à marcher de côté.' },
  { nom: 'Piscine', type: 'eau', mot: 'Enfin quelqu’un qui sent plus le chlore que moi la vase.' },
  { nom: 'Marche', type: 'plante', mot: 'Tout droit ? Quelle drôle d’idée. Essaie sur le côté.' },
  { nom: 'Course, jeux', type: 'feu', mot: 'Tu courais après quoi ? Ça avait l’air urgent.' },
  { nom: 'Trampoline', type: 'foudre', mot: 'Tu montes, tu descends, tu remontes. Décide-toi !' },
  { nom: 'Vélo, roller', type: 'roche', mot: 'Des roues ? Tricheuse. J’ai dix pattes et zéro roue.' },
  { nom: 'Étirements', type: 'lune', mot: 'Toucher ses pieds, facile. Moi, il faut que j’en touche dix.' }
];

// besoin : énergie du type nécessaire pour attirer la créature
const CREATURES = [
  { id: 'piquoti', type: 'acier', besoin: 0, noms: ['Piquoti', 'Piquanto', 'Piquissime'], txt: 'Salue toujours avant de piquer. Question de politesse.' },
  { id: 'valsouris', type: 'air', besoin: 0, noms: ['Valsouris', 'Tangouris', 'Balletouris'], txt: 'Danse sur les nuages, surtout ceux qui voudraient dormir.' },
  { id: 'plouffon', type: 'eau', besoin: 0, noms: ['Plouffon', 'Vaguelon', 'Tsunamou'], txt: 'Éclabousse d’abord, s’excuse ensuite. Parfois.' },
  { id: 'mousseron', type: 'plante', besoin: 0, noms: ['Mousseron', 'Boletor', 'Champignarque'], txt: 'Pas fâché. C’est juste sa tête.' },
  { id: 'braisette', type: 'feu', besoin: 0, noms: ['Braisette', 'Flambette', 'Volcanette'], txt: 'Fait griller ses tartines avec sa queue.' },
  { id: 'boingrelot', type: 'foudre', besoin: 0, noms: ['Boingrelot', 'Rebondor', 'Trampolor'], txt: 'Rebondit même en dormant. Surtout en dormant.' },
  { id: 'rocaillou', type: 'roche', besoin: 0, noms: ['Rocaillou', 'Rocaillard', 'Rocamont'], txt: 'Adore la vitesse. Personne n’ose lui dire la vérité.' },
  { id: 'dodolune', type: 'lune', besoin: 0, noms: ['Dodolune', 'Ronflune', 'Pleinelune'], txt: 'S’étire, bâille, recommence. Un vrai programme.' },
  { id: 'casserolin', type: 'acier', besoin: 150, noms: ['Casserolin', 'Marmitor', 'Chaudronix'], txt: 'Bout de colère au moindre courant d’air. Puis refroidit.' },
  { id: 'plumeau', type: 'air', besoin: 150, noms: ['Plumeau', 'Plumage', 'Plumajesté'], txt: 'Se croit très élégant. Éternue à chaque pirouette.' },
  { id: 'poulpito', type: 'eau', besoin: 150, noms: ['Poulpito', 'Poulpeto', 'Poulpissimo'], txt: 'Fait des câlins à huit bras. Prévois du temps.' },
  { id: 'cactounet', type: 'plante', besoin: 150, noms: ['Cactounet', 'Cactouffe', 'Cactempereur'], txt: 'Voudrait un câlin. Personne ne se propose.' },
  { id: 'pimentin', type: 'feu', oeuf: 1, noms: ['Pimentin', 'Pimentor', 'Pimentissime'], txt: 'Jure qu’il ne pique pas. Tout le monde pleure.' },
  { id: 'ampoulot', type: 'foudre', oeuf: 1, noms: ['Ampoulot', 'Lampistor', 'Eurêkator'], txt: 'A une idée géniale par seconde. Souvent la même.' },
  { id: 'foncargot', type: 'roche', oeuf: 1, noms: ['Fonçargot', 'Turbogot', 'Supersonigot'], txt: 'L’escargot le plus rapide du monde. D’après lui.' },
  { id: 'chouettoile', type: 'lune', oeuf: 1, noms: ['Chouettoile', 'Chouettastre', 'Chouettissime'], txt: 'Connaît toutes les étoiles par leur prénom. Surtout Gérard.' }
];

// Énergie pour faire éclore un œuf
const OEUF = 100;

// Garde-robe : h = tête, v = visage, d = dos (préfixe des images)
const OBJETS = {
  h_pirate: 'Chapeau de pirate', h_sorciere: 'Chapeau de sorcière', h_bonnet: 'Bonnet à pompon', h_fleurs: 'Couronne de fleurs', h_viking: 'Casque viking', h_chef: 'Toque de chef', h_fete: 'Chapeau de fête',
  v_soleil: 'Lunettes de star', v_coeurs: 'Lunettes cœurs', v_heros: 'Masque de héros', v_monocle: 'Monocle chic', v_moustache: 'Moustache', v_clown: 'Nez de clown', v_plongee: 'Masque et tuba',
  d_cape: 'Cape rouge', d_nuit: 'Cape de nuit', d_fee: 'Ailes de fée', d_dragon: 'Ailes de dragon', d_ballons: 'Ballons', d_fusee: 'Sac fusée'
};

// Où poser les objets : tête, yeux, dos (x, y, taille)
const POSE = {
  piquoti: [120, 92, 1, 120, 140, 1, 120, 140, 1], valsouris: [120, 80, .8, 120, 112, .9, 120, 140, .95], plouffon: [120, 78, .8, 120, 136, 1, 120, 140, 1], mousseron: [120, 50, .85, 120, 156, .82, 120, 150, .95],
  braisette: [108, 74, .85, 108, 122, .96, 108, 140, 1], boingrelot: [120, 54, .9, 120, 72, 1.6, 120, 140, 1.1], rocaillou: [188, 130, .62, 188, 152, .64, 112, 130, 1.15], dodolune: [165, 102, .8, 165, 144, .79, 165, 150, .85],
  casserolin: [120, 74, .85, 122, 138, .96, 120, 140, 1], plumeau: [120, 84, .85, 120, 126, .93, 120, 140, 1], poulpito: [120, 56, .9, 120, 116, 1, 120, 120, 1], cactounet: [120, 60, .8, 120, 116, .82, 120, 140, .9],
  pimentin: [120, 72, .95, 122, 126, .96, 120, 130, 1], ampoulot: [120, 48, .9, 120, 110, 1.03, 120, 120, 1], foncargot: [188, 112, .62, 188, 140, .57, 110, 130, 1.15], chouettoile: [120, 74, .95, 120, 118, 1, 120, 140, 1.05]
};

const AMI = {
  salut: ['Ah, te voilà !', 'Je t’attendais. J’ai même compté jusqu’à douze.', 'On part à l’aventure ? Ou on mange d’abord ?', 'Pincette a encore râlé. C’était très beau.', 'J’ai rangé la cabine. Enfin, j’ai regardé la cabine.'],
  poke: ['Hé !', 'Bouh ! Raté, c’est toi qui m’as fait peur.', 'Oui ? C’est pour quoi ?', 'Encore !', 'Tu as les mains froides.', 'Tape m’en cinq !', 'Je suis en réunion. Non, je blague.'],
  chatouille: ['Hihihi ! Arrête ! Non, continue !', 'Pas sous les bras ! D’ailleurs, j’ai des bras ?', 'Ha ha ha ! Je vais… hihi… me fâcher !', 'Au secours ! Hihihi !'],
  danse: ['Regarde ce pas ! Je viens de l’inventer.', 'Et tourne, et tourne… oups, le mur.', 'Cette danse s’appelle « le pied qui gratte ».', 'Pincette dit que je danse mal. Il est jaloux.'],
  boude: ['Hmpf. Là, je boude.', 'Je ne te parle plus. Pendant au moins trois secondes.', 'Trop de chatouilles. Je boude.'],
  pardon: ['Bon. Je te pardonne. Parce que c’est toi.', 'J’ai fini de bouder. C’est fatigant.', 'Ça va mieux. On fait quoi ?'],
  habit: ['Trop la classe.', 'Miroir, mon beau miroir… waouh.', 'Je ne l’enlèverai plus jamais.', 'Pincette va être vert. Lui qui est rouge.', 'C’est fait pour moi !'],
  blague: [
    ['Que fait une fraise sur un cheval ?', 'Tagada, tagada !'], ['Quel est le comble pour un électricien ?', 'Ne pas être au courant !'], ['Que dit un citron qui braque une banque ?', '« Pas un zeste ! »'],
    ['Pourquoi les poissons détestent l’ordinateur ?', 'À cause du net !'], ['Comment appelle-t-on un chat tombé dans la peinture à Noël ?', 'Un chat-peint de Noël !'], ['Que dit une imprimante dans l’eau ?', '« J’ai papier ! »'],
    ['Pourquoi les plongeurs plongent en arrière ?', 'Parce qu’en avant, ils tomberaient dans le bateau !'], ['Quel est le sport préféré des insectes ?', 'Le cricket !'], ['Qu’est-ce qui est jaune et qui attend ?', 'Jonathan !'],
    ['Qu’est-ce qu’un canif ?', 'Un petit fien !'], ['Que dit un escargot sur le dos d’une tortue ?', '« Youhouuu ! »'], ['Que fait un squelette dans un placard ?', 'Il a gagné à cache-cache !'],
    ['Que dit le zéro au huit ?', '« Jolie, ta ceinture ! »'], ['Quel fruit les poissons n’aiment pas ?', 'La pêche !'], ['Quel animal se branche sur un ordinateur ?', 'Le porc USB !']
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
  'Cet œuf me regarde bizarrement. Je n’aime pas qu’on me fixe.',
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
