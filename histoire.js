// L’histoire. [décor|à gauche|à droite|effets] légende ; g: et d: = bulles (~ pensée, ! cri, x voix off, 1 2 3 dans un groupe) ;
// * bruit ; % lettre ; --- page ; ? question, > choix, < suite commune ; {14a?oui|non} = selon le choix a du chapitre 14
const RECIT = `
# Une semaine de brouillard
[brume] La première nuit, le boulanger a oublié sa recette de pain.
[plage|||soir] La quatrième, le facteur a oublié où habitaient les gens.
[large|||soir brouillard] La septième, Anselme a oublié d’allumer le phare.
---
[plage|moi] Anselme m’apprend l’escrime depuis que j’ai six ans.
g: D’après lui, ma garde est trop haute. Il me le répète à chaque leçon.
[noir|moi||zoom] Ce matin, il m’a demandé comment je m’appelais.
---
[plage|moi|pincette] Alors je suis allée voir le seul bateau que personne ne connaît.
g: Vous êtes arrivé il y a une semaine. Le brouillard aussi.
d: Les moules du quai aussi. Tu les as interrogées ?
[violet|moi]
g: Elles, elles n’ont pas l’air de cacher quelque chose.
[plage||pincette]
d: Pincette. Capitaine. Je ne cache rien, je n’ai rien. C’est différent.
---
[cabine|moi|pincette] Il ne m’a pas invitée à bord. Je suis montée quand même.
g: Huit vitres, huit dessins. D’où vient cette lanterne ?
d: Aucune idée. Je me suis réveillé un matin sur ce bateau, avec elle. Avant, il n’y a rien.
[violet|moi]
g: Rien ? Vous avez oublié, vous aussi ?
[cabine||pincette]
d: Oh, moi, c’est vieux. On s’habitue.
---
[cabine|moi|pincette]
g: Épée, tornade, vague, arbre, éclair, montagne, flamme, lune. Anselme m’a raconté ça cent fois.
g: Huit îles, un gardien sur chacune. Tant qu’ils veillent, le brouillard ne passe pas.
d: Charmant. Et il est passé.
[noir|moi||zoom]
g: Oui. Donc il leur est arrivé quelque chose.
---
[plage|moi|pincette]
g: Emmenez-moi là-bas.
d: Non. Et ce bateau n’avance que si quelqu’un bouge à bord. Moi, je ne bouge pas.
g: Je fais de l’escrime, de la danse, et je déteste attendre.
[violet||pincette]
d~: Huit gardiens. L’un d’eux sait peut-être qui j’étais.
[plage||pincette]
d: Bon. Mais je te préviens, je suis de très mauvaise compagnie.
? Qui tient la barre ?
> {n}
[mer|moi|pincette] Je danse, une main sur la barre. La Coquille avance.
g: Pour quelqu’un qui n’a aucun souvenir, vous savez drôlement bien où aller.
d: … C’est vrai. Ne me demande pas comment.
> Pincette
[mer|moi|pincette] Je danse, il barre. La Coquille avance. De côté.
g: Pincette, l’île est devant nous.
d: Je suis un crabe. Tu as lu les conditions avant de monter ?
<
[large|||soir brouillard] Derrière nous, la cloche du bateau a sonné. Il n’y avait pas de vent. J’aurais dû me poser la question.
* DING

# La plage qui pique
[fleuret] Île Fleuret. Mille épées, et personne pour les tenir.
[fleuret|moi]
g: Charmant accueil.
[rouge|piquoti1]
g!: Ne bouge plus ! Pas un cil !
---
[fleuret|moi|piquoti1]
d: Il est à la fenêtre du fort. S’il te voit bouger, il descend.
g: Qui ça ?
d: Sire Rouille. Le plus grand escrimeur des huit îles. Mon maître.
[jaune|moi]
g: Et tu te caches de ton maître ?
[fleuret||piquoti1]
d: Depuis le brouillard, il ne sait plus qui je suis. Il croit que je viens le voler.
---
[fleuret|piquoti1|moi]
g: Je lui montais son petit déjeuner tous les matins. Un jour, il a pointé son épée sur moi.
d: Et tu continues ?
g: Je pose le plateau devant la porte, et je cours.
[violet|moi]
g~: Un plateau tous les matins. Moi, Anselme m’oublie une fois, et je prends la mer.
---
[fleuret|piquoti1|pincette]
g: Pour monter, il faut avancer quand il se retourne, et se figer quand il regarde.
d: Magnifique. Une île entière gouvernée par « un, deux, trois, soleil ».
[fort||rouille|silhouette] Dans le fort, quelqu’un a entendu.
d: Qui va là ?
[jaune||pincette]
* SOLEIL !
d~: J’ai une patte en l’air. Je déteste cette île.
? Pour entrer dans le fort, il y a deux chemins.
> Par la cour des statues
[fort|moi|pincette] Il y a cent chevaliers de pierre. On fait comme eux.
g~: Le bouclier, là. Il porte huit emblèmes. Les mêmes que la lanterne.
d~: Moi, je regarde surtout la statue qui transpire.
[violet|casserolin1]
g: Ne le dites à personne. Je suis cuisinier, je me cache ici depuis des années.
> Par la cuisine
[fort|moi|casserolin1]
g: Vous faites la cuisine dans le noir ?
d: Il n’aime pas la lumière. Ni le bruit. Ni les gens. Avant, il aimait tout ça.
[violet|moi]
g: Cette recette, au mur… « Tarte pour huit gardiens ». Il y a mille ans de farine dessus !
[rouge||pincette]
* CLANG !
d: … Elle était très mal rangée, cette casserole.
<
[fort|casserolin1|moi]
g: Avant, les gardiens dînaient ici chaque été. Ils riaient jusqu’au matin.
d: Et puis ?
g: Et puis, un été, personne n’est venu. Et personne ne s’en est étonné.
[noir||pincette|zoom]
d: Le pire, ce n’est pas d’oublier. C’est de ne pas s’en rendre compte.
[fort||rouille|silhouette] La porte de la grande salle était déjà ouverte.
d: Continuez. Vous parliez de moi, je crois.

# Sire Rouille n’a confiance en personne
[fort|moi|rouille]
d: Une gamine, un crabe et une casserole. On m’envoie de drôles d’assassins.
g: On ne vous veut aucun mal.
d: C’est exactement ce que dirait un assassin.
[fort|piquoti1]
g: Maître, c’est moi. Piquoti. Vous m’avez offert ma première épée.
[violet||rouille]
d: Alors décris-la.
---
[fort|piquoti1|rouille]
g: Elle est petite. Vous disiez : « On ne choisit pas une épée pour avoir l’air grand. »
d: … C’est une jolie phrase. Quelqu’un a pu te la répéter.
[noir||rouille|zoom]
d: Vous comprenez ? Tout ce que vous direz, je pourrai en douter. Il ne me reste que ça.
---
[violet|moi]
g~: Il n’est pas méchant. Il est tout seul dans sa tête, et il a fermé à clé.
[fort|casserolin1] Casserolin a trébuché.
g!: Attention ! Les couteaux !
[rouge||rouille|zoom] Douze couteaux, douze parades. Il n’a même pas regardé.
* TCHAC !
---
[fort|moi|rouille]
g: Qui vous a appris ça ?
d: Personne. Je ne sais pas. Mon bras est parti sans moi.
[jaune|moi]
g: Mon maître d’armes dit : « La tête apprend, le corps retient. »
[fort||pincette]
d: Donc le brouillard aurait vidé le grenier, mais pas la cave.
---
[fort|moi|rouille]
g: Trois touches contre moi. Vos souvenirs mentent peut-être. Votre bras, non.
d: Et si je gagne ?
g: On s’en va, et vous pourrez douter tranquille.
[violet|piquoti1|moi]
g: Il n’a jamais perdu un assaut. Tu le sais ?
d: Je ne suis pas venue gagner. Je suis venue le réveiller.
? Avant de commencer…
> Je le salue, l’épée haute
[fort|moi|rouille]
d: Votre garde est trop haute.
g: On me l’a déjà dit. Quelqu’un que j’aime bien.
d: Je le disais aussi à un ami. Un tout petit, qui trichait au goûter.
> Je propose un pari
[fort|moi|rouille]
g: Le perdant sert le goûter à l’autre.
d: J’ai déjà fait ce pari. Souvent. Avec quelqu’un de très petit, qui trichait.
g: Et vous le laissiez tricher ?
d: … Oui. Je crois que je l’aimais bien.
<
[violet||pincette] À côté de moi, Pincette s’est arrêté de râler.
d~: Pourquoi j’ai mal au cœur, moi ?
[fort|moi|rouille]
d: Trois touches, mademoiselle. Ne me ménagez pas.
g: Je n’en avais pas l’intention.

# Les tornades du mardi
[fort|piquoti1|rouille] Sire Rouille a posé son épée. Puis il a regardé Piquoti, très longtemps.
d: Le plateau, devant la porte. C’était toi, tous les matins ?
g: Vous ne mangiez jamais la confiture.
d: Elle est à la prune. Je déteste la prune. Tu le sais très bien.
[jaune|piquoti1]
g: Oui. C’était pour vérifier.
---
[fort|moi|rouille]
g: Le brouillard, vous savez d’où il vient ?
d: Non. Mais les gardiens avaient une promesse, en huit morceaux. Un chacun.
d: Le mien : « Si l’un de nous se perd… » La suite est chez les autres.
[cabine] Cette nuit-là, la première vitre s’est allumée toute seule.
* TING
---
[tourbillon|moi|pincette] Île Tourbillon.
g: Pourquoi il n’y a pas un seul toit, ici ?
d: Je crois que je viens de les voir passer.
[jaune|valsouris1]
g!: Couchez-vous ! C’est Mireille !
[rouge||pincette]
d: Vous donnez des prénoms aux tornades ?
---
[tourbillon|valsouris1|moi]
g: Avant, c’étaient nos danseuses. On sortait les chaises, et on les regardait jusqu’à minuit.
d: Et maintenant ?
g: Maintenant, on n’a plus de chaises.
[violet|moi] Tout le monde leur criait dessus. Moi, je les ai regardées.
g~: Un tour. Un saut. Et là, elle hésite. Toujours au même endroit.
---
[tourbillon|moi|valsouris1]
g: Votre Mireille n’est pas en colère. Elle a un trou de mémoire.
d: Une tornade ?
g: Quand j’oublie la suite d’une danse, moi aussi, je recommence depuis le début. De plus en plus fort.
? Il faut lui souffler la fin.
> J’entre dans la tornade
[tourbillon|moi|pincette]
d: Tu ne vas pas entrer là-dedans ?
g: En scène, on ne crie pas au danseur qu’il s’est trompé. On se met à côté de lui, et on continue.
> Je danse devant elle, de loin
[tourbillon|moi|pincette]
g: Un tour, un saut… Regarde-moi, Mireille.
d: Tu parles à du vent.
g: Et il m’écoute. Contrairement à certains.
<
[tourbillon|moi] Un tour. Un saut. Et une longue glissade, bras ouverts.
[tourbillon] Le vent est tombé d’un seul coup. On a entendu une chaise atterrir.
* POC
[jaune|valsouris1]
g: Cent ans qu’on leur hurle dessus. Personne n’avait pensé à danser.
---
[tourbillon|valsouris1|moi|soir]
g: Le problème, c’est que ça tiendra jusqu’à demain. Il leur faut de la musique, et un chef.
d: Votre gardien ?
g: Maestro Bourrasque. Un matin, il est parti en disant : « Je reviens. »
[grotte|||soir] Au réveil, il n’y avait plus une seule partition sur l’île.

# Qui a volé la musique ?
[tourbillon|valsouris1|moi]
g: Les partitions, les tambours, le piano ! Qui vole un piano ?
d: Quelqu’un de costaud. Ou de désespéré.
[jaune||pincette]
d: Ne me regardez pas. J’ai déjà du mal à porter ma casquette.
[violet|moi] J’ai sorti mon carnet. J’ai toujours rêvé de faire ça.
---
[papier]
% Ce qu’on a trouvé
% Une plume grise, plus longue que mon bras.
% Des empreintes à trois doigts, très espacées.
% Une voisine : « Vers minuit, j’ai entendu pleurer un éléphant. »
[papier]
% Ce qu’on n’a pas trouvé
% Une seule vitre cassée.
% Donc le voleur avait la clé, ou alors il est chez lui.
---
[tourbillon|plumeau1] Plumeau
g: Où j’étais ? Au lit, avec un rhume. Et je trouve votre question très vexante. ATCHOUM.
[grotte|valsouris1] Valsouris
g: Je dormais. Et on m’a pris mon triangle. Je n’en dors plus.
[cabine||pincette] Pincette
d: Sur le pont. Seul. Toute la nuit. Oui, je sais de quoi ça a l’air.
---
[violet|moi||zoom]
g~: Trois suspects, zéro alibi. La réponse est dans le carnet, pas dans leurs têtes.
? Relis les indices. Qui a pris la musique ?
> Plumeau
[tourbillon|moi|plumeau1]
g: Tu es le seul à avoir des plumes.
d: Violettes ! Et longues comme ton petit doigt ! Tu accuses toujours les gens au hasard ?
g: … Non. D’habitude, je réfléchis avant. Pardon.
> Pincette
[cabine|moi|pincette]
g: Toute la nuit dehors, sans dormir. Avouez que c’est louche.
d: J’avoue que je suis fatigué. C’est tout ce que j’ai à avouer.
[violet|moi]
g~: Il ne plaisantait pas. J’ai rangé ma question, et j’ai eu un peu honte.
> Aucun des trois
[tourbillon|moi|valsouris1]
g: Grande plume grise, trois doigts, et une clé. Il ressemble à quoi, votre Maestro ?
d: C’est un héron. Un grand héron gris qui… Oh.
g: Oui. Oh.
<
[grotte|||soir] Les empreintes menaient à une grotte. L’éléphant y pleurait encore.
* POUËËËT
[tourbillon||pincette|soir]
d: Ce n’est pas un éléphant. C’est un tuba. Et ce n’est pas un voleur, c’est quelqu’un qui cherche.
---
[grotte|moi|g_bourrasque] Au milieu de dix mille feuilles.
d: Pas dans celle-ci. Ni dans celle-là. Elle est forcément quelque part !
g: Qu’est-ce que vous cherchez ?
d: Une chanson. La seule que j’aie jamais réussie.
[violet|valsouris1]
g: Maestro… On vous a attendu cent ans. Vous étiez à dix minutes ?
---
[grotte||g_bourrasque|zoom]
d: Et je serais revenu vous dire quoi ? Que j’ai oublié ? Un chef d’orchestre qui ne sait plus sa musique ?
[grotte|valsouris1]
g: Vous auriez pu dire ça, oui. On aurait préféré.

# Le grand bal des tornades
[noir]
% CE SOIR
% Le Grand Bal des Tornades
% Orchestre : à confirmer
% Chef d’orchestre : à confirmer
[grotte|moi|g_bourrasque]
g: C’est affiché partout. Vous ne pouvez plus reculer.
d: J’ai passé cent ans à reculer, mademoiselle. J’ai de l’entraînement.
---
[grotte|valsouris1|moi|soir] Dix minutes avant le bal.
g: Il s’est enfermé dans sa loge.
d: On a une loge ?
g: C’est un placard. Il insiste pour dire « loge ».
[grotte|moi]
g: Maestro ? Vous avez le trac ?
[noir]
x: J’ai peur qu’ils voient que je n’ai jamais eu de talent.
---
[tourbillon|plumeau1|pincette] Dehors, les tornades s’impatientaient.
g: Il faut que quelqu’un dirige, sinon elles emportent le buffet !
d: Je n’y connais rien en musique.
g: Vous avez des pinces. De loin, ça fait deux baguettes.
[rouge|valsouris1]
g!: Maintenant !
[violet||pincette|zoom]
d~: Je lève une pince, et ils verront que je suis ridicule. Tant pis.
---
[tourbillon] Et une musique est venue. Lente, un peu triste. Personne ne la connaissait.
* LA LA LA
[tourbillon|moi|pincette]
g: Et vous disiez que vous n’y connaissiez rien ?
d: Rien ! Demande à ma pince.
[grotte|moi]
g~: Le bras de Rouille. La pince de Pincette. Qui lui a appris cet air, à lui ?
---
[grotte||g_bourrasque|zoom] La porte du placard s’est ouverte.
d: C’est elle. C’est ma chanson.
[tourbillon|moi|g_bourrasque]
g: Alors venez la finir.
d: Et si je me trompe devant tout le monde ?
g: En escrime, une erreur, ça s’appelle une feinte. Prenez votre baguette. Trois assauts.
? Sur quelle musique ?
> Une valse
[tourbillon|moi|g_bourrasque]
g: Aïe. C’était mon pied.
d: Pardon. Je me trompe toujours au même… Au même endroit ! Je m’en souviens !
g: C’est la première fois qu’on me marche dessus avec autant de joie.
> Du hip-hop
[tourbillon|moi|g_bourrasque]
d: C’est une garde, ça ? On dirait que vous combattez une guêpe.
g: Essayez, avant de critiquer.
d: … Oh. Oh ! Mais c’est qu’elle est féroce, cette guêpe !
<
[tourbillon||g_bourrasque]
d: Musique ! En garde ! Et si quelqu’un voit que j’ai peur, qu’il ait la gentillesse d’applaudir !

# La mer est partie
[tourbillon|moi|g_bourrasque] À l’aube, il ne restait que nous deux, et des confettis.
d: Vous vouliez mon morceau de la promesse ? « … sept lanternes sur la mer. »
g: « Si l’un de nous se perd, sept lanternes sur la mer. » Donc les sept autres partent le chercher.
[violet||g_bourrasque]
d: C’est curieux. Sept qui cherchent, un de perdu. Ça fait huit. Je n’en connais que six autres.
[cabine] Deuxième vitre.
* TING
---
[papier]
% Journal de bord de {n}, Île Lagon
% Jour 1. Terre en vue ! Jour 2. Terre en vue, encore. Trop de terre.
% La mer n’est plus là. Il y a du sable, des algues, et un silence énorme.
[plage|moi|pincette|sable]
d: Mon bateau est couché sur le flanc. Il n’a jamais été aussi humilié.
g: Une mer, ça ne disparaît pas. Ça va forcément quelque part.
---
[papier]
% Jour 3. On marche au fond de l’océan.
% J’ai trouvé quatorze ancres et un piano (encore un).
% Et quelqu’un qui pleurait dans une flaque.
[plage|plouffon1|moi|sable]
g: C’est ma grand-mère que vous cherchez. Elle est partie sans se retourner.
d: Ta grand-mère, c’est la mer ?
g: Oui. Ça fait des Noëls assez humides.
---
[plage|plouffon1||sable]
g: Elle était très amie avec la Comtesse Hippolyte. Deux vieilles pies, à rire tous les soirs.
g: Un matin, la Comtesse l’a regardée, et elle a dit : « On se connaît ? »
[noir|moi||zoom]
g~: Je connais cette phrase. Je l’ai entendue il y a dix-neuf jours.
---
[plage|moi|pincette|soir sable] Le soir, autour du feu.
d: Tu n’as rien mangé. Et tu n’as rien dit d’insolent depuis midi.
g: Anselme aussi m’a dit « On se connaît ? ». Le gardien du phare. C’est pour lui que je suis là.
d: … Tu aurais pu en parler avant.
[violet|moi]
g: Et vous ? Vous dites tout, peut-être ?
[plage||pincette|soir sable]
d: Tu peux me dire « tu ». Si on commence à se dire des choses.
? Il faut expliquer à la mer.
> Courir jusqu’à elle
[lagon|moi|plouffon1|soir] Trois heures de sable. Et enfin, une ligne d’argent.
g: Madame ! Elle ne vous a pas rejetée ! On lui a volé tous ses souvenirs !
d: Elle s’est arrêtée. D’habitude, Mamie ne s’arrête pour personne.
> Lui écrire sur le sable
[plage|moi|plouffon1|soir] Des lettres de dix mètres, au cas où la mer lirait de loin.
g: « Elle n’a pas choisi de vous oublier. »
d: Mamie est en train de lire. Elle lit lentement, quand ça compte.
<
[papier]
% Jour 5. Une vague a déposé un coquillage à mes pieds.
% Dedans, il y avait un mot :
% « Si c’est vrai, qu’elle vienne me le dire. »

# Huit bras, huit messages
[plage|moi|poulpito1|sable] Devant le palais de la Comtesse.
g: Un message de la mer. C’est urgent, et c’est fragile.
d: Aucun souci ! Je suis le secrétaire. Je recopie tout en huit exemplaires, d’un seul coup.
[violet||pincette]
d: Et ils disent tous la même chose, tes huit exemplaires ?
[jaune|poulpito1]
g: Dans l’ensemble.
---
[papier] L’original
% « Si c’est vrai, qu’elle vienne me le dire. »
[papier] Copie n° 3
% « Si c’est vrai, qu’elle vienne se dédire. »
[papier] Copie n° 5
% « C’est vrai, elle n’a rien à me dire. »
[papier] Copie n° 8
% « Je n’ai vraiment rien à lui dire. »
---
[plage|moi|g_hippolyte|sable] Évidemment, elle a reçu la n° 8.
d: « Rien à lui dire » ! Eh bien, moi non plus, figurez-vous !
g: Ce n’est pas ce qu’elle a écrit. Il y a eu une erreur.
d: On dit toujours ça, quand on a été blessant.
[rouge||g_hippolyte]
d: Poulpito, notez : « Madame, vous ne me manquez pas. »
---
[plage|poulpito1|moi|sable]
g: C’est la première phrase qu’elle me dicte en pleurant.
d: Tu lui as fait remarquer ?
g: Je tiens à mes bras.
[violet|moi]
g~: Si ce message part, c’est fini. Et si je ne le donne pas, je mens.
? Qu’est-ce que je dis à la mer ?
> La vérité, toute la vérité
[plage|moi|plouffon1|sable]
g: Elle a écrit : « Vous ne me manquez pas. » Et elle pleurait en l’écrivant.
d: … Mamie demande lequel des deux il faut croire.
g: Moi, je croirais les larmes.
> Un mensonge qui arrange tout
[plage|moi|plouffon1]
g: Elle a dit : « Revenez, je vous attends. »
d: C’est vrai ? Mamie est déjà en route !
[rouge||g_hippolyte]
* SPLASH
d: Je n’ai JAMAIS dit ça ! De quel droit parlez-vous à ma place ?
[violet|moi] La mer est repartie.
g: Je voulais aller vite. Ce n’était pas à moi de le dire.
<
[plage|moi|pincette|sable]
d: Résumons. Deux amies qui s’adorent, huit copies fausses, et toi au milieu.
g: Il faut qu’elles se parlent en face.
d: Bonne chance. Moi, ça fait trois semaines que j’évite une conversation.
g: Laquelle ?
d: Tu vois ? J’évite.
---
[plage|poulpito1||soir sable]
g: Elle fait la fière. Mais la nuit, elle ouvre sa fenêtre, et elle écoute s’il y a des vagues.
[plage||g_hippolyte|soir sable zoom] Cette nuit-là, il n’y en avait pas.

# La Comtesse se jette à l’eau
[plage|moi|g_hippolyte|sable] Une baignoire en or. Vide.
g: Vous prenez votre bain sans eau ?
d: L’eau, c’est vulgaire.
g: Vous êtes un hippocampe.
[violet||g_hippolyte|zoom]
d: … Fermez la porte.
---
[lagon||g_hippolyte|souvenir]
d: La nuit du brouillard, je nageais au large. J’ai entendu une cloche. Une petite cloche de bateau.
[noir|||brouillard]
* DING
[violet||g_hippolyte]
d: Et j’ai oublié comment on nage. Au milieu de la mer. Vous imaginez ?
---
[cabine|moi|pincette] Il y a une petite cloche, sur La Coquille.
g~: Je n’ai rien dit. Lui non plus. Mais il a regardé la cloche.
[plage|moi|g_hippolyte|sable]
g: Pourquoi vous ne l’avez dit à personne ?
d: Une gardienne de la mer qui a peur de l’eau ? On aurait ri.
---
[plage|moi|g_hippolyte|sable]
g: Avant chaque assaut, j’ai les mains qui tremblent. J’ai cru que ça passerait en grandissant.
d: Et c’est passé ?
g: Non. Mais j’ai appris à tenir une épée avec les mains qui tremblent.
[violet||g_hippolyte]
d: C’est la chose la moins rassurante qu’on m’ait dite. Merci.
---
[plage|poulpito1|g_hippolyte] Au bord de l’eau.
g: J’ai huit bras, Comtesse. Je vous en prête six.
d: Et les deux autres ?
g: C’est pour moi. J’ai peur aussi.
? Comment on y va ?
> J’y vais d’abord
[lagon|moi|g_hippolyte]
* PLOUF
g: Elle est glacée ! C’est affreux ! Venez !
d: Vous vendez très mal les choses. … J’arrive.
> On y va ensemble
[lagon|moi|g_hippolyte] Un, deux…
d: Attendez.
g: On attend. Vous direz « deux » quand vous voudrez.
d: … Personne ne m’avait jamais attendue.
<
[lagon||g_hippolyte|zoom] Alors elle a parlé à la mer, tout bas. J’ai entendu quand même.
d: Je ne me souviens pas de vous. Mais chaque soir, à sept heures, je mets deux tasses. Est-ce que c’est vous ?
[lagon] La mer n’a pas répondu avec des mots.
* SPLAAASH
[jaune|moi]
g: On tremble avant l’assaut, Comtesse. Pendant, on n’a plus le temps. Trois touches. En garde !

# La forêt qui tourne en rond
[lagon|moi|g_hippolyte]
d: Elle raconte toujours les mêmes histoires. C’est merveilleux, je ne m’en souviens d’aucune.
d: Et voici la mienne : « Si l’un de nous a peur… »
g: Il manque la fin.
d: Il manque toujours la fin, ma petite. C’est pour ça qu’on a des amis.
[cabine] Troisième vitre.
* TING
---
[foret|moi|pincette|bolet] Île Racine. Des arbres. Un sentier. Un champignon.
g: Un sentier, ça mène forcément quelque part.
d: Voilà une phrase qu’on regrette toujours.
---
[foret|moi|pincette|bolet] Île Racine. Des arbres. Un sentier. Un champignon.
g: C’est moi, ou on est déjà passés ici ?
d: Un arbre, c’est un arbre. Avance.
---
[foret|moi|pincette|bolet boletd] Île Racine. Des arbres. Un sentier. Un champignon.
g: Il était à gauche.
d: Qui ça ?
g: Le champignon. Il était à gauche.
[jaune|mousseron1]
g: Ah ! Enfin ! Quarante ans que je change de côté, et personne ne dit rien !
---
[foret|mousseron1|moi]
g: Mousseron. J’essayais de vous prévenir discrètement : vous tournez en rond.
d: Tu aurais pu le dire.
g: J’ai dit « discrètement ».
[foret||mousseron1]
d: C’est le sentier. Il suit Papi Racine, notre gardien. Et Papi Racine cherche sa place.
---
[foret|mousseron1|pincette]
g: C’est un arbre qui marche. Un matin, il n’a plus su où il était planté.
d: Et il cherche encore ?
g: Toutes les nuits. On entend ses racines.
[violet||pincette]
d: Chercher un endroit où on ne sait même pas si on nous attend… Quelle idée.
? Comment le rattraper ?
> Écouter
[foret|moi|mousseron1|soir]
g: Tout le monde regarde le sentier. Et si on se taisait ?
d: Là. Vous entendez ? Il traîne la patte gauche. Il est fatigué.
> Quitter le sentier
[foret|moi|mousseron1]
g: S’il nous fait tourner, on coupe tout droit.
d: Il y a des ronces.
g: Tant mieux. Au moins, on saura qu’on n’est pas déjà passés.
<
[foret|moi|pincette|soir] Et puis, d’un coup, la forêt s’est tue.
d: {n}. Les oiseaux.
g: Quoi, les oiseaux ?
d: Il n’y en a plus.
[foret|||soir brouillard] Entre les troncs, quelque chose de blanc avançait.

# Seule
[foret|moi|pincette|soir brouillard]
d!: Ta main !
g!: Je l’ai !
[violet|moi||brouillard] J’ai trébuché.
g!: Pincette !
[noir] Une seconde. Il n’en faut pas plus.
---
[foret|moi||brouillard]
g: Du calme. Je m’appelle {n}. Je fais de l’escrime. Je cherche un arbre.
[foret|moi||soir brouillard]
g: Je m’appelle {n}. Je fais de… Je cherche quelqu’un.
[violet|moi||brouillard]
g: Je m’appelle…
---
[noir|moi||zoom brouillard]
g: Il y avait un phare. Et quelqu’un, dans ce phare, qui me disait que ma…
g: Que ma quoi ?
---
[noir] C’est très calme, d’oublier. C’est ça, le plus effrayant.
---
[noir]
x: Tu marches sur mes racines.
[foret||cactounet1|brouillard]
d: Je suis Cactounet. D’habitude, les gens crient avant de s’enfuir. Toi, tu ne cries pas.
[noir|moi||brouillard]
g: Je ne sais plus de quoi il faut avoir peur.
---
[foret|moi|cactounet1|brouillard]
d: Moi, il vient me voir souvent, ce brouillard. J’ai oublié mon anniversaire. Personne n’a pu me dire la date.
g: Tu vis tout seul ?
d: J’ai des piquants. Ça simplifie les relations.
[violet||cactounet1]
d: Tu trembles. On peut essayer un truc. Mais ça va faire mal.
? Il tend les bras.
> Je le serre contre moi
[jaune|moi|cactounet1]
* AÏE !
g!: {n} ! Je m’appelle {n} ! Et ma garde est trop haute !
d: Quoi ?
g: Rien. Ne me lâche surtout pas.
> Je lui prends la main
[jaune|moi|cactounet1]
* AÏE !
g!: {n} ! Je m’appelle {n} ! Et ma garde est trop haute !
d: Ça veut dire quoi ?
g: Que quelqu’un s’est donné du mal pour moi. Ne lâche pas.
<
[foret|moi|cactounet1] Autour de nous, le brouillard s’est écarté. Comme vexé.
g: Il recule. Il n’a pas peur de tes piquants, il a peur qu’on soit deux.
d: Alors, tous ces gens qui ont oublié…
g: Ils étaient seuls quand il est passé. Anselme vit seul, dans son phare.
[violet|cactounet1]
g: C’est idiot. Il suffisait de demander à quelqu’un de rester.
---
[foret|moi|pincette] À l’aube.
d: Neuf heures. Je t’ai cherchée pendant neuf heures. Ne refais jamais ça.
g: Tu étais tout seul dedans ? Et tu te souviens de tout ?
d: Il me tourne autour, mais il ne me touche pas. J’imagine que je n’ai plus rien à voler.
[noir|moi||zoom]
g~: J’ai voulu le croire.

# La place de Papi Racine
[foret|moi|g_racine]
d: Pardon, mademoiselle. Je ne serais pas à vous, par hasard ?
g: … Non. Désolée.
d: Tant pis. Je demande à tout le monde. On ne sait jamais.
[violet||pincette]
d: Bon. Celui-là, on l’aide, et tout de suite.
---
[plage||g_racine]
d: Trop de sel.
[grotte||g_racine]
d: Trop d’écho.
[roche||g_racine|soir]
d: Trop de vue. On ne s’entend plus penser.
[foret|mousseron1]
g: Il a essayé tous les endroits de l’île. Il y a une liste. Elle est très triste.
---
[foret|moi|g_racine]
g: À quoi ça ressemblait, votre place ?
d: Je n’ai pas d’image. Juste une impression : j’étais au milieu, et je n’avais pas froid.
[jaune|moi]
g: Alors arrêtez de chercher avec la tête. Fermez les yeux, et marchez.
[foret||g_racine]
d: Et si mes racines ne savent pas non plus ?
g: On fera la liste des endroits où on se sera perdus à deux.
---
[foret] Elles ont hésité. Et puis elles sont parties tout droit.
* BOUM
[foret||g_racine|souvenir] Au bout, il y avait huit petits arbres, plantés en cercle. Et rien au milieu.
d: … Il n’y a pas de vent, ici. Voilà pourquoi je n’avais pas froid.
---
[foret|moi|g_racine]
g: Il y a un signe gravé sur chaque tronc. Une épée, une vague, une flamme…
d: J’en ai planté un pour chacun de mes amis. Pour les avoir autour de moi, l’hiver.
[violet|cactounet1]
g: Et celui-là ? Il n’a pas de signe. Juste deux petites marques, comme un pincement.
---
[noir||pincette|zoom] Tout le monde a regardé ses pinces.
[foret||pincette]
d: Des crabes, il y en a des milliers.
[foret|moi|g_racine]
g: Vous vous souvenez de lui ? Du huitième ?
d: Non. Mais regardez la terre autour. Je l’ai arrosé tous les jours, sans savoir pourquoi.
? Pincette n’a pas bougé.
> « Pose ta pince dessus. Juste pour voir. »
[foret|moi|pincette] Les deux marques. La pince. Exactement la même taille.
d: Coïncidence.
g: Tu trembles.
d: C’est une coïncidence qui fait froid.
> Je ne dis rien
[foret|moi|pincette] Je me suis juste mise à côté de lui.
d: Tu ne fais aucun commentaire ?
g: J’en ai douze. Je les garde pour plus tard.
d: … Merci.
<
[foret|moi|g_racine] Il restait la place du milieu.
d: J’ai marché si longtemps que je ne sais plus m’arrêter. C’est bête, non ?
g: Non. Mais une place, ça se défend. En garde ! Trois assauts, et interdiction de reculer.
[jaune|mousseron1]
g: Un duel ! Enfin quelque chose, sur cette île, qui ne tourne pas en rond !

# L’éclair en pause
[foret|moi|g_racine] Papi Racine s’est endormi debout, au milieu de ses arbres. Il a parlé en dormant.
d: « … sept épaules et un cœur. »
g~: « Si l’un de nous a peur, sept épaules et un cœur. »
[cabine|moi|pincette] Quatrième vitre.
d: On en est à la moitié. Et si le huitième gardien n’existait plus ?
g: Quelqu’un a bien arrosé son arbre.
---
[orage|moi|pincette] Île Ressort. Le sol était bizarrement mou.
d: Je n’aime pas ça. Surtout, ne…
g: Ne quoi ?
---
[orage]
* BOIIIING !
---
[orage||pincette|vol] Dix.
d!: … NE SAUTE PAS !
[orage|moi||vol] Neuf.
g!: Finis tes phrases plus vite !
[orage|boingrelot1||vol] Huit.
g: Bonjour ! Boingrelot. Vous êtes là pour l’éclair ?
[orage|moi||vol] Sept.
g: Quel éclair ?
---
[orage|moi|boingrelot1|vol] Six.
d: Celui-là. Il est arrêté depuis cent ans.
g: On ne peut pas arrêter un éclair.
[jaune||boingrelot1|vol] Cinq.
d: C’est ce que tout le monde disait à la Professeure Kangowatt. Elle déteste qu’on lui dise ça.
? Il reste quatre secondes.
> Je tends la main vers l’éclair
[orage|moi||vol] Quatre.
* BZZZT
g~: Il tremble. Comme quelqu’un qui retient sa respiration.
> Je rattrape Pincette
[orage|moi|pincette|vol] Quatre.
d: Tu me tiens ?
g: Je te tiens.
d: Si on s’écrase, je veux que tu saches que c’était ton idée.
<
[orage|moi|pincette|vol] Trois.
g: Plie les genoux !
d: J’en ai vingt !
[orage|boingrelot1||vol] Deux.
g: Il fallait demander avant de sauter : on ne s’arrête pas tout de suite.
[noir] Un.
---
[jaune] Quarante-trois rebonds.
* BOIIIING !
[violet||pincette]
d: Ne me parle pas. Je compte mes pattes.
[orage|boingrelot1|moi]
g: Le laboratoire est là. Un conseil : n’y faites pas de bruit, pas de geste, et pas de projet.

# Page 41
[orage|ampoulot1|moi] Devant le laboratoire.
g: Ampoulot, assistant. J’ai mille idées par jour, et je les oublie toutes. Bonjour !
d: Bonjour.
g: Ampoulot, assistant. On s’est déjà… ? C’est agaçant, hein ? Imaginez de l’intérieur.
[violet||pincette]
d: Et vous arrivez à travailler comme ça ?
[orage|ampoulot1]
g: La Professeure a trouvé une solution. Elle écrit tout.
---
[papier]
% Carnet de la Professeure Kangowatt
% Si tu lis ceci, c’est que tu as encore tout oublié. Respire.
% Tu es la gardienne de l’orage, et tu étudies le brouillard.
% Ne te décourage pas. Tu te décourages toujours page 3.
[orage|moi|ampoulot1]
g: Elle relit tout ça chaque matin ?
d: Depuis cent ans. Elle avance d’une demi-page par an. C’est la personne la plus têtue du monde.
---
[papier] Page 12
% Il n’attaque que les gens seuls.
[papier] Page 27
% Il prend les souvenirs. Il ne sait pas prendre les gestes.
[papier] Page 33
% Il est fait de cauch (tache de confiture)
[papier] Page 41
% Il ne se promène pas au hasard. Il suit quelqu’un.
---
[orage|moi|ampoulot1]
g: Il suit qui ?
d: Elle a construit un appareil pour le savoir. L’aiguille montre la personne. Vous voulez essayer ?
[violet|moi]
g~: L’aiguille a tourné. Elle m’a dépassée. Elle a ralenti.
[noir||pincette|zoom]
d: … Pourquoi elle me regarde, moi ?
---
[orage|ampoulot1|pincette]
g: Oh, elle est vieille, cette aiguille. Il lui arrive de se tromper.
d: Souvent ?
g: Jamais. Mais j’essayais d’être gentil.
[cabine|moi||soir] La cloche. L’arbre pincé. Notre port.
g~: J’avais tout sous les yeux depuis le début.
? Pincette n’est pas là. J’ai deux solutions.
> Aller lui parler
[orage|moi|pincette|soir]
g: L’aiguille ne se trompe pas. Il te suit, hein ?
d: Partout où je m’arrête, il finit par arriver. Alors je ne m’arrête jamais longtemps.
g: Tu le savais, et tu ne m’as rien dit ?
d: Tu serais descendue du bateau. Je m’étais habitué au bruit.
> Me taire
[orage|moi|pincette|soir]
d: Tu ne dis rien, ce soir.
g: Je suis fatiguée.
d: Ah. … D’habitude, quand tu es fatiguée, tu parles deux fois plus.
g~: Il attendait que je pose la question. Je ne l’ai pas posée.
<
[mer|||soir brouillard] Cette nuit-là, la cloche a sonné. Aucun de nous n’a demandé à l’autre s’il l’avait entendue.
* DING

# Les semelles de plomb
[orage|moi|g_kangowatt] Dans le laboratoire, tout est attaché avec de la ficelle. Même les chaises.
d: N’avancez plus. Si rien ne bouge, rien ne tombe. Si rien ne tombe, rien ne casse.
g: Et si rien ne bouge, il ne se passe rien.
d: Exactement ! Vous avez compris le principe.
[violet|ampoulot1]
g: Avant, elle sautait du toit pour réfléchir. Regardez ses pieds. C’est du plomb.
---
[orage|moi|g_kangowatt]
g: L’éclair, c’est vous qui l’avez arrêté ?
d: Il allait tomber. Quelque chose qui tombe, ça fait des dégâts. J’en ai assez fait.
[violet||g_kangowatt|zoom]
d: Lisez la page 48. Moi, je n’arrive plus à la relire.
---
[papier] Page 48
% Commande spéciale : bocaux à cauchemars.
% Le client en veut dix, puis cent, puis mille. Il dit que tout va bien.
% Ils ont tous éclaté la même nuit. Le brouillard est sorti.
% C’est ma faute.
% Nom du client : (l’encre a coulé)
[noir||pincette|zoom] Pincette a relu la page deux fois. Il n’a pas fait de blague.
---
[orage|moi|g_kangowatt]
g: Mille bocaux ! Et vous n’avez pas trouvé ça bizarre ?
d: Je lui ai demandé si ça allait. Il a répondu : « Très bien, merci. » Je n’ai pas insisté.
[violet||g_kangowatt]
d: J’y pense tous les jours. Enfin, je le relis tous les jours.
---
[orage|boingrelot1|moi]
g: Le trou dans le toit, c’est elle. Essai n° 40 du trampoline.
d: Et le bon, c’était lequel ?
g: Le deux cent douzième. Le soir du quarantième, elle riait tellement qu’elle n’arrivait plus à écrire.
[orage||g_kangowatt]
d: Ce n’est pas dans le carnet, ça.
g: Non. Je crois que tu ne notes que ce que tu rates.
? Elle regarde ses semelles.
> Je défais les lacets
[orage|moi|g_kangowatt]
g: Je n’enlève que la gauche. Si c’est terrible, je la remets.
d: C’est… léger. J’avais oublié que j’étais légère.
g: Je fais la droite ?
d: Attendez. Laissez-moi en profiter.
> Je saute et je me rate
[orage|moi|g_kangowatt]
* BADABOUM
d!: Vous êtes blessée ?
g: Vexée. C’est très différent.
d: Vous avez sauté sur les talons. Personne ne saute sur les… Oh, poussez-vous, je vais vous montrer.
<
[orage|moi|g_kangowatt]
d: Et l’éclair ? Si je bouge, il va repartir.
g: On a vérifié, il n’y a qu’un champ dessous. Et il attend depuis cent ans.
[jaune||g_kangowatt|zoom]
d: Alors, autant bouger pour de bon. Un duel, trois assauts ! Ampoulot, notez tout. Même ce qui est réussi.

# Dormir à la belle étoile
[orage|moi|g_kangowatt] L’éclair est tombé dans le champ. Il y a un joli trou. Elle l’a mesuré en riant.
d: J’ai retrouvé un papier dans ma blouse. De mon écriture : « Si l’un de nous s’endort… »
g: C’est votre morceau. Merci.
[violet||g_kangowatt]
d: Dites-moi. Votre ami, le crabe. Il va bien ?
[orage|moi]
g: Il dit que oui.
---
[roche|moi|pincette] Île Rocaille. Ça monte.
d: Ça monte encore.
g: Une montagne, ça finit par redescendre.
d: Tu as aussi une phrase comme ça pour les sentiers, et regarde où ça nous a menés.
[jaune|rocaillou1]
g: Chaud devant ! Je double !
[roche|moi]
g: Bonjour. Ne vous pressez pas.
---
[roche|rocaillou1|moi]
g: Rocaillou, champion de descente. Enfin, ancien. Il n’y a plus de descentes.
d: Comment ça, « plus de descentes » ?
g: Le Baron Granit a oublié qu’on pouvait redescendre. Et la montagne fait tout ce qu’il dit.
[violet||pincette]
d: Donc plus on avance, plus on est loin du bateau. Formidable. J’adore les îles.
---
[nuit|||voielactee] La nuit nous a surpris sur le chemin. On n’a pas allumé de feu. Ce n’était pas la peine.
[nuit|moi|pincette|voielactee]
g: Tu ne t’allonges pas ?
d: Je monte la garde.
g: Tu montes la garde tous les soirs. Contre quoi ?
---
[nuit||pincette|voielactee zoom]
d: Je ne dors pas, {n}. Jamais.
d: Voilà. C’est la conversation que j’évitais.
[nuit|moi||voielactee]
g: Tout le monde dort.
[violet||pincette]
d: Dès que je ferme les yeux, j’ai l’impression d’avoir fait quelque chose de grave.
? Les étoiles ne font aucun bruit.
> « Alors, ce soir, on est deux à ne pas dormir. »
[nuit|moi|pincette|voielactee] On a inventé des constellations.
g: Celle-là, c’est le Crabe grognon.
d: Et celle-ci, la Pipelette. Elle fait la moitié du ciel.
g~: Il a ri. Je crois que c’était la première fois.
> « Qu’est-ce qu’il te reste, d’avant ? »
[nuit|moi|pincette|voielactee] Il a mis longtemps à répondre.
d: Une lampe, à une fenêtre. C’est tout.
g: Une lampe pour quoi ?
d: Pour quelqu’un qui rentre tard, j’imagine. J’aimerais bien que ce soit moi.
<
[nuit||pincette|voielactee] J’ai fini par m’endormir. Il paraît que j’ai parlé.
d~: « Ta garde est trop haute. » Même en dormant, elle s’entraîne, cette petite.
[roche|rocaillou1] Au matin, Rocaillou nous avait presque rattrapés.

# La course du siècle
[roche||pincette] Rocaillou contre Fonçargot. Cent mètres. Durée prévue : trois jours.
d: Mesdames, messieurs, bonjour. Ici Pincette, en direct d’une très mauvaise idée.
[jaune|rocaillou1]
g: Ma stratégie est simple : je pars lentement, et je ralentis.
[rouge|foncargot1]
g: Fonçargot. J’ai des roulettes et aucun regret.
---
[roche|moi|pincette]
g: Pourquoi on ne les laisse pas là ?
d: Le gagnant connaît un raccourci pour le château. Et avoue que tu veux savoir qui gagne.
g: … J’avoue.
[jaune|moi]
* PARTEZ !
[violet||pincette] Une heure plus tard.
d: Rocaillou mène de deux mètres. Je répète : deux mètres. La foule est en délire. La foule, c’est toi.
---
[roche|foncargot1] Premier jour, midi.
g: Pause technique. J’ai une roulette qui pense à autre chose.
[roche|rocaillou1] Premier jour, treize heures.
g: Il s’arrête ? Je ne voudrais pas gagner malhonnêtement. Je m’arrête aussi.
[roche||pincette|soir] Première nuit.
d: Les deux champions dorment. Votre commentateur, lui, ne dort pas. C’est sa spécialité.
---
[roche|moi|pincette|soir] Deuxième nuit.
g: Assieds-toi cinq minutes. Je commente à ta place.
d: Cinq minutes. Pas six.
[violet||pincettedort|zoom]
d: … et Rocaillou est… toujours… tou…
[noir] J’étais contente pour lui. Pendant une minute.
---
[roche||pincettedort|soir brouillard zoom] À chaque respiration, du brouillard sortait de sa coquille.
* RRRON
---
[noir|moi||zoom] Ce n’est pas qu’il le suit. C’est qu’il vient de lui.
g: Anselme. C’est lui qui a fait ça à Anselme.
---
[roche|foncargot1|moi|soir brouillard]
g: Tu le savais ?
d: {14a?Il m’avait dit que le brouillard le suivait. Pas qu’il venait de lui.|Je m’en doutais, et je n’ai pas osé lui demander.}
g: Et lui, il le sait ?
d: Il ne dort jamais. Il ne peut pas l’avoir vu.
? J’étais en colère. Et il dormait enfin.
> Je le réveille
[roche|moi|pincette|soir]
d: Hein ? J’ai dormi ? Combien de temps ?
g: Six minutes.
d: Il s’est passé quelque chose ?
g: … Non. Rien.
> Je le laisse dormir, et je reste
[roche|rocaillou1|moi|soir brouillard]
g: Tu ne le réveilles pas ?
d: On est trois, le brouillard ne peut rien nous faire. Et il n’a pas dormi depuis cent ans.
g: Tu as l’air fâchée.
d: Je le suis. L’un n’empêche pas l’autre.
<
[roche|rocaillou1|foncargot1] Troisième jour. Ils ont passé la ligne ensemble. Exprès, je crois.
g: Égalité. Tu roules bien.
d: Toi aussi, tu… tu avances. Venez, le raccourci est par là.
[violet||pincette]
d: Quelle course ! Tu n’as rien commenté, sur la fin. Ça va ?
[violet|moi]
g: Très bien, merci.

# Le Baron ne veut plus descendre
[roche|moi|g_granit] Au sommet. Il y avait beaucoup de médailles, et une seule chaise.
d: Bienvenue ! Personne n’est jamais monté aussi haut que moi !
g: Et vous redescendez quand ?
d: Je ne connais pas ce mot.
[jaune|rocaillou1]
g: Mais si, Baron ! La descente ! Vous aviez un casque avec des flammes dessus !
---
[violet||g_granit]
d: … Il existe encore, ce casque ?
[roche|g_granit|moi]
g: En bas, ils disent que je suis le plus grand. Si je descends et que je tombe, que diront-ils ?
d: Que vous êtes tombé.
g: Vous êtes brutale, mademoiselle.
d: Pardon. Ce n’est pas après vous que j’en ai.
---
[roche|moi|g_granit] Il a poussé sa chaise vers moi, et il s’est assis par terre.
d: Après qui, alors ?
g: Un ami a fait quelque chose de très grave. Il ne le sait pas. Et moi, je lui réponds que tout va bien.
[violet||g_granit]
d: Donc vous aussi, vous êtes coincée en haut.
---
[roche|moi|pincette|soir] Je suis allée le voir. J’avais préparé une phrase. J’en ai dit une autre.
g: C’est toi, le brouillard.
[noir||pincette|zoom]
d: … Répète ?
[roche|moi||soir]
g: Quand tu dors, il sort de toi. Je l’ai vu. Anselme, Rouille, la Comtesse. C’est toi.
---
[roche|moi|pincette|soir]
d: Tu l’as vu quand ?
g: Il y a deux jours.
d: Deux jours. Et hier, je t’ai demandé si ça allait.
[violet|moi]
g: Et moi, j’ai répondu « très bien, merci ». Je sais.
? Il ne se défend même pas.
> « Je t’en veux. »
[roche|moi|pincette|soir]
g: Je t’en veux. Je sais que tu ne l’as pas fait exprès, et je t’en veux quand même.
d: Tu as le droit.
g: Mais je suis encore là. Ça aussi, il faut que tu l’entendes.
> « On va réparer ça. »
[roche|moi|pincette|soir]
g: On a réveillé cinq gardiens. On réveillera les autres, et on trouvera comment l’arrêter.
d: Tu dis « on ».
g: Oui. Je suis furieuse, mais je dis « on ».
<
[roche|g_granit|moi] Le lendemain matin.
g: Alors ? C’était haut ?
d: Très. Et je suis mal tombée.
g: Et pourtant, vous voilà. … Bon. En garde ! Cette fois, je recule. Rocaillou, mon casque à flammes !
[jaune|foncargot1]
g: Un duel en descente, Baron ! Trois assauts ! En cas de chute, on applaudit !
[roche||pincette]
d: Je vais tenir les manteaux. Au moins, ça, ça ne fait de mal à personne.

# Le volcan a le hoquet
[roche|moi|g_granit]
d: Je suis tombé deux fois ! Ils ont applaudi ! Pourquoi personne ne m’avait dit que c’était si drôle ?
d: Tenez, mon morceau : « … sept amis veillent dehors. »
g: « Si l’un de nous s’endort, sept amis veillent dehors. »
[cabine||pincette] Sixième vitre.
d: Veiller sur quelqu’un qui dort. C’était une bonne idée. Avant.
---
[mer|moi|pincette] Trois jours de mer. Il ne râlait plus.
g: La soupe est trop salée.
d: Elle est très bien.
g: J’ai rayé la coque.
d: Ce n’est rien.
[violet|moi]
g~: J’aurais préféré qu’il crie.
---
[volcan|moi|pincette|gel] Île Braise. En théorie, il y fait chaud.
* HIC !
g: Le volcan vient de cracher un glaçon.
d: Il devrait cracher du feu. Je suis passé par là, manifestement.
[jaune|braisette1]
g: Bougez, si vous ne voulez pas geler ! Tartine ? Elle est surgelée.
---
[volcan|moi|braisette1|gel]
g: Il a le hoquet depuis longtemps ?
d: Depuis que Cheffe Flambine s’est éteinte. Une dragonne sans flamme, un volcan sans feu : tout se tient.
[violet|braisette1]
g: Elle dit que ça va. Elle cuisine pour huit tous les soirs, et elle mange toute seule.
? Comment on arrête le hoquet d’un volcan ?
> On lui fait peur
[volcan|moi|braisette1|gel]
g!: BOUH !
d: Tu as vraiment crié « bouh » à une montagne ?
g: Et ça a marché. … Pourquoi ça tremble ?
d: Parce que tu l’as vexé. Cours !
> On retient notre souffle avec lui
[volcan|moi|braisette1|gel]
g: … … … Voilà. Il s’est calmé.
d: C’est gentil, d’avoir fait semblant que ça servait. … Hic.
g: Oh non.
<
[volcan|||gel] Le dernier glaçon est tombé sur un toit.
* TOC
[volcan|pimentin1||gel] La neige du toit est tombée sur une marmite.
g!: MA SAUCE !
[volcan|braisette1||gel] La marmite est partie dans la pente.
g!: MES TARTINES !
[volcan||pincette|gel] Et elle s’est arrêtée devant Pincette.
d: Évidemment.
---
[volcan|moi|pincette|soir gel]
g: C’est une marmite. Tu ne vas pas t’excuser pour une marmite.
d: Pour la marmite, non.
g: Demain, on va voir Flambine. Et après, on cherche. Tous les deux.
d: Oui. … {n} ? Pour quelqu’un d’aussi bruyant, tu as été une bonne compagnie.
[noir|moi||zoom] J’étais fatiguée. Je n’ai pas remarqué qu’il parlait au passé.

# La place vide
[papier]
% {n},
% Tu avais raison pour Anselme. J’ai relu la liste, elle est longue.
% Si je suis loin de tout le monde, personne n’oubliera plus rien. C’est mathématique.
% La Coquille est à toi. Elle tire un peu à gauche.
% P.
[noir|moi||zoom] Il avait plié sa couverture. Une couverture dont il ne s’est jamais servi.
---
[volcan|moi||gel]
g: C’est moi. Je lui ai dit « c’est toi, le brouillard », et il m’a crue.
[volcan|pimentin1|moi|gel]
g: Un crabe ? Oui. Il m’a demandé où trouver un endroit où il ne vient jamais personne.
d: Et tu lui as répondu ?
g: J’ai cru qu’il cherchait du calme ! Il avait l’air si poli !
---
[volcan|moi||gel] J’ai couru.
[grotte|moi]
* ZIIIP
[volcan|moi||soir gel] J’ai couru encore.
[volcan|moi||brouillard gel] Et puis le brouillard est devenu épais, et j’ai su que c’était là.
---
[volcan|moi|pincette|brouillard gel]
d: Va-t’en. Tu vas oublier jusqu’à ton nom.
g: On est deux. Il ne peut rien faire quand on est deux.
d: Et quand je dormirai ? Et quand tu en auras assez ?
[violet||pincette|zoom]
d: À chaque île, tu te faisais un ami. Moi, je découvrais quelqu’un que j’avais abîmé.
? Je n’ai pas de réponse toute faite.
> Je m’assois
[volcan|moi|pincette|brouillard gel] Je n’ai rien dit. Il y a des moments où parler, c’est pour soi.
d: Tu vas prendre froid.
g: Oui.
d: … Tu es insupportable.
g: Oui.
> Je me fâche
[volcan|moi|pincette|brouillard gel]
g!: Tu m’as laissé un BATEAU ! Je t’ai demandé un bateau ?
d: Je croyais que tu serais soulagée.
g: J’étais en colère contre toi. Ça ne veut pas dire que je voulais que tu disparaisses !
<
[volcan|moi|pincette|gel]
g: Kangowatt a écrit que le client disait toujours que tout allait bien. Tu t’en souviens ?
d: Oui.
g: Alors arrête de lui ressembler. Ça ne va pas. Dis-le.
[noir||pincette|zoom]
d: … Ça ne va pas.
---
[volcan|||gel] Le brouillard a reculé d’un pas. Un seul. Mais on l’a vu tous les deux.
[volcan|moi|pincette|gel]
g: Tu vois ?
d: Un pas. À ce rythme-là, on en a pour mille ans.
g: Alors on demandera de l’aide.
d: De l’aide. … Je n’y avais jamais pensé.
---
[volcan|pimentin1|pincette|gel]
g: Vous l’avez retrouvé ! Je pleure. Ce n’est pas la sauce, cette fois.
d: Elle m’a rendu ma lettre. Avec des remarques dans la marge.
[volcan|moi||gel]
g: « Mathématique », ce n’est pas un argument. Et la couverture, tu t’en sers, maintenant.

# Huit assiettes
[volcan|g_flambine|moi|gel] Chez Cheffe Flambine.
g: Asseyez-vous, c’est prêt ! C’est froid, mais c’est prêt.
d: Vous attendiez du monde ?
g: Non. Pourquoi ?
[jaune|moi]
g: Il y a huit assiettes.
[violet||g_flambine]
d: Il y en a toujours eu huit. J’ai essayé d’en mettre une seule. Je n’ai pas pu manger.
---
[volcan|moi|g_flambine|gel]
g: {2b?À l’Île Fleuret, il y a une recette au mur. « Tarte pour huit gardiens. »|À l’Île Fleuret, il y a un bouclier avec huit emblèmes. L’un d’eux est une flamme.}
d: {2b?Avec trop de cannelle ? … C’est la mienne. Elle est de moi, cette recette.|Une flamme… Alors j’avais des amis. Je ne suis pas juste une vieille folle qui met trop d’assiettes.}
[volcan||pincette|gel] La huitième chaise était un tabouret. Avec un coussin.
d: Il est à ma taille.
[violet|moi]
g~: Il l’a dit tout bas. Je n’ai fait aucun commentaire. Ça m’a coûté.
---
[volcan|g_flambine|pincette|gel]
g: Eh bien, assieds-toi, petit.
d: Avant, il faut que je vous dise quelque chose. Votre flamme, c’est moi qui l’ai éteinte.
[violet|g_flambine|pincette]
g: … Toi ?
d: Le brouillard sort de moi quand je dors. Je l’ai appris il y a une semaine. Je préfère que vous le sachiez avant la soupe.
---
[noir||g_flambine|zoom] Elle n’a rien dit pendant longtemps. Elle regardait ses cernes.
[volcan|g_flambine|pincette|gel]
g: Quand tu dors. Et tu dors quand ?
d: Jamais.
g: Depuis combien de temps ?
d: … Cent ans, à peu près.
---
[rouge|g_flambine|pincette]
g: Et personne ne t’a dit d’aller te coucher ?!
d: Je n’ai rien demandé à personne.
g!: Cent ans ! Un petit bonhomme pareil ! Mais ça me met dans une COLÈRE…
[noir]
* PFFT
[jaune|moi]
g: Cheffe ? Votre nez. Il vient de faire une étincelle.
? Il faut la réchauffer, vite.
> Une course autour du volcan
[volcan|g_flambine|moi|gel]
g: Je n’ai pas couru depuis cent ans !
d: Moi, je n’ai pas eu un vrai repas depuis trois semaines.
g: Ah ! Le dernier arrivé fait la vaisselle !
> Une bataille de boules de neige
[volcan|moi|g_flambine|gel]
* PAF
g: Oups. Pardon, Cheffe.
d: Tu viens d’attaquer une dragonne, ma petite.
g: Et ça vous réchauffe ?
d: Énormément. Cours.
<
[volcan|braisette1|moi|gel]
g: Et maintenant, un duel ! En trois manches ! Les tartines au vainqueur !
d: Pincette, tu viens ?
[violet||pincette]
d: J’arrive. Je mets la table. … Pour neuf.

# Cent ans de lampes
[volcan|g_flambine|moi] Ce soir-là, la soupe était brûlante. Pincette en a repris trois fois.
g: Mon morceau à moi : « Et si l’un ne dort pas… » Je n’ai pas la suite.
d: La suite est chez le huitième.
[noir||pincette|zoom] Tout le monde a évité de le regarder.
d: Quoi ? J’ai de la soupe sur la casquette ?
---
[nuit] Île Dodo. Il y fait toujours nuit. Et à chaque fenêtre, il y avait une lampe.
---
[nuit||pincette|zoom] Il s’est arrêté au milieu du ponton.
d: {16b?La lampe. À la fenêtre. C’est ici.|Je connais cet endroit.}
[nuit|moi]
g: Tu veux qu’on y aille ensemble ?
[nuit||pincette]
d: Oui. S’il te plaît.
---
[nuit|dodolune1]
g: Je fais semblant de dormir, mais je vois une casquette. Est-ce que quelqu’un d’autre voit une casquette ?
[nuit|chouettoile1]
g!: C’est lui ! Réveillez tout le monde ! Enfin, non. Personne ne dort !
[violet||pincette]
d: Vous savez qui je suis ?
---
[nuit|dodolune1|pincette]
g: Pincette. Tu ronfles, tu râles, tu triches aux cartes. Ta maison est au bout, elle a un volet cassé.
d: … Vous n’avez rien oublié ?
g: Une nuit, tu as pris ton bateau, et tout le brouillard est parti avec toi. Il n’est jamais revenu.
---
[nuit|chouettoile1|moi]
g: On a écrit aux autres îles. Elles répondaient toutes : « Quel Pincette ? »
d: Alors vous avez allumé les lampes.
g: Tous les soirs, depuis cent ans. On ne savait pas quoi faire d’autre.
[noir||pincettedort|zoom] Il a baissé sa casquette sur ses yeux. Longtemps.
? Je crois qu’il a compris. Mais il n’ose pas le dire.
> Je le dis pour lui
[nuit|moi|pincette]
g: Le huitième gardien, c’est toi.
d: Un gardien, ça protège les gens. Tu as vu ce que j’ai fait ?
g: J’ai vu la fin de l’histoire. Il nous manque le début. Viens.
> Je lui laisse le temps
[nuit|moi|pincette]
d: L’arbre pincé. Le tabouret. La chanson. … Tu le sais depuis quand ?
g: Depuis le tabouret.
d: Et tu n’as rien dit ? Toi ?
g: Il fallait que ça vienne de toi.
<
[nuit|moi|chouettoile1] Avant d’entrer chez lui, j’ai pris Chouettoile à part.
g: Tu sais voler loin ? J’ai sept lettres. C’est la même, sept fois. Et surtout, pas de copie !
d: Qu’est-ce qu’elle dit ?
g: Toute la vérité. Et à la fin, « venez ».

# Mille bocaux
[nuit|moi|pincette] Un lit fait au carré. Un tout petit trône. Et du verre brisé partout.
g: Les bocaux de Kangowatt.
d: Dix, puis cent, puis mille. Le client, c’était moi. Ça revient. Tout revient.
---
[nuit||pincette|souvenir] « Chaque nuit, je faisais le tour des îles, avec un filet. »
[brume|||souvenir] « J’attrapais les cauchemars avant qu’ils n’entrent chez les gens. »
[nuit||dodolune1|souvenir] « Au matin, tout le monde disait : j’ai bien dormi. Personne ne savait pourquoi. »
---
[fort||rouille|souvenir] « Rouille rêvait qu’on le trahissait. »
[lagon||g_hippolyte|souvenir] « Hippolyte, qu’elle se noyait. »
[tourbillon||g_bourrasque|souvenir] « Bourrasque, qu’on découvrait qu’il n’avait aucun talent. »
[foret||g_racine|souvenir] « Racine, que plus personne ne l’attendait. »
---
[noir|moi||zoom] Leurs peurs. Celles dans lesquelles on les a trouvés enfermés.
[nuit|moi|pincette]
g: Et les tiens, de cauchemars ? Qui les attrapait ?
d: Personne. C’était toujours le même, d’ailleurs. Je rêvais que je n’y arrivais plus.
---
[volcan|g_flambine|pincette|souvenir]
g: Tu as une petite mine, Pincette. Tu es sûr que ça va ?
d: Très bien, merci !
[violet||pincette|zoom]
d: Ils me l’ont tous demandé, tu sais. Tous. J’ai répondu « très bien, merci » pendant des années.
---
[nuit|||souvenir] « Et une nuit, je me suis endormi debout. »
* CRAC
[noir|||brouillard] « Mille bocaux. Tous les cauchemars des huit îles, d’un seul coup. »
[mer||pincette|brouillard] « J’en ai enfermé le plus possible dans ma coquille. Et je suis parti, le plus loin possible. »
---
[papier] Sous l’oreiller, il y avait une lettre. C’était son écriture.
% À moi-même,
% Tu vas tout oublier. C’est le prix. Reste loin d’eux.
% Et ne t’endors jamais : quand tu dors, il sort.
% N’essaie pas de te rappeler pourquoi. Tu serais tenté de rentrer.
---
[nuit||pincette|zoom]
d: J’ai emporté ce que je pouvais. Mais ça avait déjà commencé à les toucher. Tout ça pour rien.
? Cent ans. Tout seul. Pour ne déranger personne.
> « Ils auraient préféré que tu les déranges. »
[nuit|moi|pincette]
d: Je ne voulais pas les inquiéter.
g: Flambine met huit assiettes. Racine arrose ton arbre. Ils ne savaient même plus pourquoi ils étaient inquiets.
d: … Vu comme ça, c’est un échec total.
g: Vu comme ça, ils t’aiment, idiot.
> « Je suis pareille. »
[nuit|moi|pincette]
g: Quand Anselme m’a oubliée, je ne l’ai dit à personne. J’ai dit que j’allais me promener.
d: Et tu as pris un bateau avec un inconnu.
g: Je n’ai jamais prétendu que c’était une bonne méthode.
<
[nuit|chouettoile1||brouillard]
g!: Dehors ! Venez voir ! Il arrive !
[nuit|||soir brouillard] Cent ans de cauchemars. Ils rentraient à la maison, eux aussi.

# Très bien, merci
[nuit|moi|pincette|brouillard]
d: Prends le bateau. Je vais l’emmener au large, comme la dernière fois.
g: La dernière fois, ça t’a pris cent ans, et ça n’a pas marché.
d: Tu as mieux ?
[jaune|moi]
g: J’ai écrit une lettre. En sept exemplaires. Retourne-toi.
---
[mer|rouille+g_bourrasque+g_hippolyte+g_racine+g_kangowatt+g_granit+g_flambine||soir lanternes] Si l’un de nous se perd, sept lanternes sur la mer.
---
[violet||pincette|zoom]
d: Ils sont venus. Mais… ils savent ce que j’ai fait ?
[nuit|rouille|pincette]
g: Tu trichais, au goûter. Voilà ce que tu as fait.
d: Rouille, écoute, c’est moi qui…
g: On sait. Elle nous l’a écrit. On est venus quand même. C’est fait pour ça, une promesse.
---
[nuit|g_racine]
g: Ton arbre a pris deux mètres. Il est de travers. Il te ressemble.
[nuit||g_hippolyte]
d: Cent ans sans un mot. Même moi, je n’ai jamais boudé aussi longtemps.
[nuit|g_kangowatt]
g: Je t’avais demandé si ça allait. J’aurais dû demander deux fois.
[nuit||g_bourrasque]
d: La chanson, elle était de nous deux. Je l’avais oublié aussi. Pardon, mon vieux.
---
[nuit|moi|pincette|brouillard] Le brouillard était sur le ponton.
g: Il manque la fin de la promesse. C’est toi qui l’as.
d: « Et si l’un ne dort pas… »
[noir||pincette|zoom]
d: « … qu’il le dise. »
[noir||pincettedort]
d: Je suis fatigué. Ça fait très longtemps que je suis fatigué. Je n’y arrive plus tout seul.
---
[nuit|rouille+g_bourrasque+g_hippolyte+g_racine+g_kangowatt+g_granit+g_flambine]
x: On est là.
---
[nuit|g_flambine|moi|brouillard]
g: Bon ! Il y en a combien, de ces cauchemars ?
d: Cent ans. Pour huit îles.
g: Divisé par nous tous, ça fait une soirée. On se tient la main, et on avance !
[violet|rouille]
g: C’est ça, ma grande peur ? De près, elle a surtout l’air d’un vieux rideau.
[jaune||g_granit]
d: La mienne me ressemble ! En moins bien coiffé !
---
[nuit] À la fin, il ne restait qu’un peu de rosée.
[nuit|moi|pincette]
g: C’est fini. Tu peux dormir.
d: Et si je ne sais plus comment on fait ?
g: La tête oublie, le corps retient. On va lui donner un coup de main.
? Avant qu’il ferme les yeux…
> Je le prends dans mes bras
[nuit|moi|pincette]
d: Attention, je pince.
g: J’ai survécu à un cactus. Je m’en remettrai.
d: … Tu seras là quand je me réveillerai ?
g: Où veux-tu que j’aille ? C’est toi qui sais conduire.
> « Pincette ? Ça va ? »
[nuit|moi|pincette]
d: Très bien, m… Non. Attends. Je recommence.
d: Pas encore. Mais ça vient.
g: Voilà. Tu vois que tu progresses.
<
[nuit|g_bourrasque|pincette] Les sept se sont installés autour de lui. Alors il a commencé à négocier.
g: Une berceuse, et au lit. Il a un siècle de retard.
d: Pardon ? Vous avez tous eu votre duel contre elle. J’exige le mien.
g: Trois assauts, pour rire. Pas un de plus. Et après, tu dors.

# Le lendemain matin
[nuit||pincettedort] Il a dormi trois jours et trois nuits.
* RRRON
[nuit|dodolune1|moi]
g: Plus de brouillard. Mais les vitres tremblent.
d: On a tous veillé. Même le Baron.
[cabine] Et la huitième vitre s’est allumée : la lune.
* TING
---
[papier] La promesse des huit
% Si l’un de nous se perd, sept lanternes sur la mer.
% Si l’un de nous a peur, sept épaules et un cœur.
% Si l’un de nous s’endort, sept amis veillent dehors.
% Et si l’un ne dort pas, qu’il le dise. On est là.
---
[plage|moi|pincette] Puis je suis rentrée. Sur le port, je n’ai pas osé avancer.
g: Et si ça n’avait pas marché, pour lui ?
d: Tu veux qu’on y aille ensemble ?
[large|||soir] Le phare était allumé.
---
[plage|moi] Il était sur la plage, avec les épées. Je l’ai salué. Il m’a regardée, longtemps.
[noir]
x: Ta garde est trop haute, {n}.
[jaune|moi]
g~: Je n’ai jamais été aussi contente de me faire gronder.
---
[mer|moi|pincette]
d: Flambine nous attend pour dîner. Neuf assiettes. Et elle a invité ton Anselme, ça fait dix.
g: {1b?Tu tiens la barre ? Comme la première fois ?|Je tiens la barre ? Comme la première fois ?}
d: {1b?Évidemment. On arrivera de côté, mais on arrivera.|Si tu veux. Mais tu danses aussi. Et je me réserve le droit de râler.}
---
[large] Fin. Enfin, jusqu’au prochain ennui.
`;
const CHAPITRES = RECIT.split(/^# /m).slice(1).map(t => {
  const [titre, ...lignes] = t.trim().split('\n'), suite = [];
  let ici = suite, page, v, q;
  for (const l of lignes) {
    const [, tete, reste] = l.match(/^(\[.*?\]|---|\?|>|<|\*|%|[gdx\d][!~]?:)? ?(.*)$/);
    if (!l) continue;
    if (tete[0] === '[') {
      const [bg, g, d, effets = ''] = tete.slice(1, -1).split('|');
      if (!page) ici.push(page = []);
      page.push(v = { bg, g, d, effets, cap: reste, b: [] });
    } else if (tete === '*') v.bruit = reste;
    else if (tete === '%') (v.lettre ||= []).push(reste);
    else if (':'.includes(tete.at(-1))) v.b.push([tete[0], reste, tete.length > 2 ? tete[1] : '']);
    else {
      page = 0;
      if (tete === '?') suite.push(q = { question: reste, choix: [] });
      if (tete === '>') q.choix.push({ t: reste, suite: ici = [] });
      if (tete === '<') ici = suite;
    }
  }
  return { titre, suite };
});
const EPILOGUE = CHAPITRES.pop();
