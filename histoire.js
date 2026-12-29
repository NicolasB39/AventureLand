// L’histoire. [décor|à gauche|à droite|effets] légende ; g: et d: = bulles (~ pensée, ! cri, x voix off, 1 2 3 dans un groupe) ;
// * bruit ; % lettre ; --- page ; ? question, > choix, < suite commune ; {14a?oui|non} = selon le choix a du chapitre 14
const RECIT = `
# Un crabe, un bateau, des ennuis
[brume] Tout a commencé par un brouillard. Chaque nuit, il arrivait par la mer.
[plage] Le premier matin, le boulanger avait oublié comment on fait le pain.
[plage|||soir] Le deuxième, le gardien du phare ne savait plus à quoi sert un phare.
---
[plage|moi|pincette] Et ce matin…
g: Le facteur m’a demandé qui il était, LUI. Il faut que quelqu’un trouve d’où vient ce brouillard !
d: Quelqu’un, oui. Moi, je ne fais que passer.
[jaune||pincette|zoom]
d: Quoi ? Tu n’as jamais vu un crabe à casquette ?
[plage|moi]
g: Tu as un bateau ! Et toi, tu n’as rien oublié ?
---
[violet||pincette]
d: Je m’appelle Pincette. Le bateau s’appelle La Coquille. Le reste, ça ne te regarde pas.
[plage] Accrochée au mât, une petite cloche sonne toute seule.
* DING
[cabine|moi] À bord, une lanterne. Huit vitres éteintes.
g: Une épée, un tourbillon, une vague, un arbre, un éclair, une montagne, une flamme et une lune…
g: Ce sont les huit îles du large !
---
[mer|moi|pincette]
d: Huit îles, huit gardiens. Quand ils veillaient, aucun brouillard ne passait.
g: Et maintenant ?
d: Ils ont tout oublié. Qui ils sont, et ce qu’ils gardent.
[jaune|moi]
g: Alors on va leur rendre la mémoire !
[rouge||pincette]
d: « ON » ? Qui a dit « on » ? Je n’ai pas dit « on ».
---
[plage|moi|pincette]
g: Il n’a ni moteur ni voile, ton bateau…
d: Il n’avance que si quelqu’un BOUGE. Courir, danser, sauter, croiser le fer. Moi, je marche de côté : ça ne compte pas.
[jaune|moi]
g: Danser et croiser le fer ? C’est ton jour de chance.
[violet||pincette|zoom]
d~: Un jour de chance. Ça faisait longtemps.
? Qui tient la barre ?
> Moi, évidemment !
[mer|moi|pincette] La Coquille prend le large.
g: Cap sur la première île !
d: C’est à gauche. Non. L’AUTRE gauche.
> Pincette, à toi l’honneur
[mer|moi|pincette] La Coquille prend le large. De travers.
d: Je te préviens, je ne sais aller que sur le côté.
g: Ça fait trois fois qu’on passe devant le phare…
<
[large|||soir brouillard] Derrière eux, la petite cloche tinte. Et le brouillard, tout doucement, se met à les suivre.
* DING

# La plage qui pique
[fleuret] Île Fleuret. Des centaines d’épées plantées dans le sable. Et pas un bruit.
[fleuret|moi]
g: Bonjour ? Il y a quelqu’un ?
[rouge|piquoti1]
g!: NE BOUGE PLUS !
---
[fleuret|moi|piquoti1]
d: Chut ! Quand Il regarde, personne ne bouge. C’est la loi.
g: Qui ça, « Il » ?
d: Sire Rouille, là-haut, dans le fort. Il attaque tout ce qui remue.
[violet||pincette]
d: Interdit de bouger ? Enfin une île qui me comprend.
[fort||rouille|silhouette]
d!: QUI A PARLÉ ?
---
[jaune|piquoti1]
g: Depuis le brouillard, il ne reconnaît plus personne. Alors il se méfie de tout le monde.
[rouge|piquoti1]
g: Lundi, il a provoqué un rideau en duel.
[violet|piquoti1]
g: Mardi, c’était moi. Piquoti. Son propre écuyer.
[fleuret||moi]
d: Et toute l’île fait semblant d’être une statue ?
---
[fleuret|moi|piquoti1]
g: Chez moi, ça s’appelle « un, deux, trois, soleil ». Et je suis TRÈS forte.
d: C’est un jeu ? Ici, personne n’a jamais atteint la porte.
[jaune|moi||zoom] Un… Deux… Trois…
* SOLEIL !
[fleuret||pincette] Personne ne bouge.
d: J’ai une patte en l’air. Les neuf autres commencent à trembler.
? Devant le fort, deux chemins. Lequel ?
> La cour aux cent statues
[fort|moi|pincette] Cent chevaliers de pierre. Cent un, avec Pincette.
g: Ne respire plus…
d: Cette statue vient de me faire un clin d’œil.
[violet|casserolin1]
g: Je ne suis pas une statue. Je suis Casserolin, le cuisinier.
[fort|moi]
g: Ce vieux bouclier… Il y a HUIT emblèmes dessus !
> La cuisine aux mille casseroles
[fort|moi|casserolin1] Il suffit de n’en toucher aucune.
d: Je suis Casserolin, le cuisinier. Je n’ai pas fait un bruit depuis cent ans.
g: Pincette. Surtout. Ne. Bouge. Pas.
[rouge||pincette]
* CLANG !
d: Elle était déjà penchée.
[fort|moi]
g: Dessous, il y avait une recette : « Tarte pour HUIT gardiens » !
<
[fort|moi|casserolin1]
d: Autrefois, les gardiens dînaient ici une fois par an. On riait jusqu’au matin.
g: Et après ?
d: Après le brouillard ? Plus personne ne s’est souvenu des autres.
[violet||pincette|zoom]
d~: Un grand dîner. Des rires. Pourquoi ça me serre la coquille ?
[fort||rouille|silhouette] Au bout du couloir, une porte s’ouvre.
d!: TROIS, SOLEIL ! JE T’AI VUE !

# Sire Rouille a oublié
[fort|moi|rouille]
d: Toi ! Tu as bougé un sourcil. EN GARDE !
g: Bonjour, Sire Rouille. Je viens vous rendre votre mémoire.
d: Ma quoi ?
[jaune||pincette]
d: Ça commence très bien.
[fort|piquoti1]
g: Maître, c’est moi ! Je cire votre armure tous les dimanches !
---
[violet||rouille|zoom]
d: Je ne te connais pas. Je ne connais PERSONNE. C’est très grand, une tête vide. Ça résonne.
[fort|moi]
g~: Il n’est pas méchant. Il a peur.
---
[jaune|moi]
g: Comment s’appelle cette île ?
[violet||rouille]
d: Heu… Jacqueline ?
[jaune|moi]
g: Et ça, au bout de votre bras ?
[violet||rouille]
d: Une fourchette. Pour géant.
---
[fort|casserolin1] Casserolin apporte le goûter. Et il trébuche.
g!: ATTENTION AUX COUTEAUX !
[rouge||rouille|zoom] Douze couteaux à beurre. Douze parades parfaites.
* TCHAC !
[fort|moi|rouille]
g: Comment vous avez fait ça ?!
d: Je… je ne sais pas. C’est mon bras. Il a bougé tout seul.
---
[violet|moi||zoom]
g: J’ai compris ! Le brouillard a pris ce que sa TÊTE savait. Pas ce que ses PIEDS savent !
[fort|moi|pincette]
d: Traduction ?
g: On n’oublie pas comment on nage, ni comment on danse. Le corps se souvient pour nous.
d: Donc, pour lui réveiller la tête…
g: … il faut lui réveiller les pieds !
---
[fort|moi|rouille]
g: Sire Rouille, je vous défie. Trois touches. Si je gagne, vous m’écoutez.
d: Et si c’est MOI qui gagne ?
g: Vous aurez passé un bon moment.
[violet|piquoti1]
g: Elle est folle.
[jaune||casserolin1]
d: Elle est géniale.
? Juste avant le duel, {n}…
> salue, la lame bien droite
[fort|moi|rouille]
g: Sire, à vous l’honneur.
d: Ce salut… Un ami me saluait comme ça, autrefois. Un ami petit. Très petit.
> lui parie un goûter
[fort|moi|rouille]
g: Le perdant prépare le goûter ?
d: Un goûter… J’ai déjà perdu ce pari. Contre un ami petit. Très petit.
<
[violet||pincette]
d: Pourquoi tout le monde me regarde ?
[fort|moi|rouille] Dans le grand silence du fort, deux lames se lèvent.
d!: EN GARDE !

# Décoiffant !
[fort|moi|rouille] « Je suis Sire Rouille, gardien de l’Île Fleuret ! »
d: Merci, {n}. Et pardon à tous les rideaux.
g: Vous vous souvenez du brouillard ?
d: Non. Mais une phrase me revient. Le début d’une promesse : « Si l’un de nous se perd… »
[violet|moi]
g: Et la suite ?
[cabine] Sur La Coquille, une vitre de la lanterne s’allume. Celle de l’épée.
* TING
---
[tourbillon|moi|pincette] Île Tourbillon. Vent : beaucoup trop.
g: Accroche-toi !
d: À QUOI ? Tout ce que j’attrape s’envole !
[jaune|valsouris1]
g: Attention ! La Numéro Quatre arrive par la droite !
[rouge||pincette]
d: Les tornades ont des NUMÉROS ?
---
[tourbillon|valsouris1|moi]
g: Je suis Valsouris. Avant, nos huit tornades dansaient ensemble. Maintenant, elles cassent tout !
d: Elles sont en colère ?
g: Elles sont devenues folles, voilà tout.
[violet|moi]
g~: Folles ? La Numéro Quatre refait toujours le même geste.
[tourbillon] Un tour. Un petit saut. Elle s’arrête. Un tour. Un petit saut. Elle s’arrête.
* FFFFF
? Que fait {n} ?
> Elle danse la même chose, juste en face
[tourbillon|moi] Un tour. Un petit saut. Stop.
g: Elle s’est arrêtée. Elle me… regarde ?
[jaune||pincette]
d: Une tornade n’a pas d’yeux. … Pourquoi elle me regarde AUSSI ?
> Elle s’assoit, et elle compte
[tourbillon|moi] Un tour. Un petit saut. Et un blanc.
g: Il manque un temps. Comme dans une conversation !
[jaune||pincette]
d: Comme quand on pose une question et que personne ne répond ?
<
[tourbillon|moi|valsouris1]
g: Elles ne sont pas folles. Elles demandent : « Et après ? »
d: Après quoi ?
g: Un tour, un saut, et APRÈS ? Elles attendent la suite de la danse. Personne ne la leur donne.
[violet|valsouris1||zoom]
g: Oh non. Et nous, depuis tout ce temps, on leur crie dessus.
---
[tourbillon|moi] Alors {n} invente la suite.
g: Un tour, un saut… et une glissade !
[jaune|valsouris1] La Quatre glisse. Puis la Deux. Puis toutes.
g: Elles te suivent !
[rouge||pincette]
* WOUSH
d!: ELLE M’A PRIS POUR CAVALIÈRE ! AU SECOURS, DEUX, TROIS !
---
[tourbillon|moi|valsouris1|soir] Le soir, les tornades dorment, roulées en boule.
d: C’est notre gardien qui leur donnait la suite. Maestro Bourrasque. Il a disparu.
g: Demain, on le cherche.
[grotte|||soir] Mais cette nuit-là, quelqu’un a volé toute la musique de l’île.

# Qui a volé la musique ?
[tourbillon|moi|valsouris1] Au matin. Pas un son.
d!: Nos partitions ! Nos tambours ! Tout a disparu !
g: Personne ne touche à rien. J’ouvre une enquête.
[jaune||pincette]
d: J’ai droit à un chapeau de détective ?
[violet|moi]
g: Tu as déjà une casquette.
---
[papier]
% LES INDICES
% 1. Une plume grise, plus longue que mon bras.
% 2. Des traces de pieds. Trois doigts.
% 3. Un bruit entendu cette nuit : « POUËT ». Très grave.
[tourbillon|moi]
g: Trois indices. Et trois suspects.
---
[tourbillon|plumeau1] Suspect n° 1 : Plumeau
g: Moi ? J’ai dormi ! Enfin, j’ai éternué. Toute la nuit. A… A… ATCHOUM !
[grotte|valsouris1] Suspect n° 2 : Valsouris
g: Voler MA musique ? Et regardez mes pieds : minuscules !
[cabine||pincette] Suspect n° 3 : Pincette
d: Je ne dormais pas. Je ne dors jamais. Je regardais la mer, c’est tout.
---
[violet|moi||zoom]
g~: Plumeau a des plumes, mais si petites… Valsouris n’en a pas du tout. Et Pincette…
[jaune||pincette]
d: Dix pattes pointues. Zéro doigt. Merci de vérifier.
? Relis bien les indices. Qui a fait le coup ?
> Plumeau
[tourbillon|moi|plumeau1]
g: Plumeau ! Cette plume est à toi !
d: Elle est plus grande que MOI, cette plume ! A… ATCHOUM !
[jaune|moi]
g: Pardon, Plumeau. Je me suis trompée. Un bon détective sait le dire.
> Pincette
[cabine|moi|pincette]
g: Pincette, où étais-tu, cette nuit ?
d: Sur le pont. Je regarde la mer, quand je ne dors pas. Donc toujours.
[violet|moi]
g: Pardon. Je me suis trompée. … Toujours ?
> Quelqu’un d’autre
[tourbillon|moi|valsouris1]
g: Une plume immense, trois doigts, un bruit grave… Aucun des trois !
d: Alors il y a un QUATRIÈME suspect ?
[jaune||pincette]
d: Bravo. J’allais le dire. Dans une heure ou deux.
<
[tourbillon|moi] Il suffit de suivre les traces.
g: Trois doigts, trois doigts, trois doigts…
[grotte||valsouris1] Elles entrent dans la vieille grotte.
d: Personne ne va là. Il y a un monstre.
[grotte|||soir]
* POUËËËT
[violet||pincette]
d: C’est un monstre qui prend des cours de tuba.
---
[grotte|moi|g_bourrasque] Au fond, sur une montagne de partitions…
d: N’approchez pas ! Je cherche… je cherche…
g: Quoi donc ?
d: Un air. Il me manque la fin ! J’ai pris toutes les musiques, et ce n’est jamais la bonne.
[violet|valsouris1||zoom]
g: Maestro Bourrasque ?!
---
[grotte|moi|pincette]
d: Affaire classée. On le gronde et on rentre ?
g: On ne gronde pas quelqu’un qui cherche. On cherche avec lui.
[grotte||g_bourrasque]
d: Vous feriez ça ? Demain, il y avait… un grand bal. Je crois.

# Le grand bal des tornades
[noir]
% CE SOIR
% LE GRAND BAL DES TORNADES
% Spectacle en trois actes
% Prévoir une écharpe
[tourbillon|moi|valsouris1] ACTE 1 : les répétitions.
g: Les tornades sont prêtes. Il ne manque que le chef d’orchestre.
d: Il s’est enfermé dans sa loge. Il a le trac.
---
[grotte||g_bourrasque]
d: Et si j’oublie devant tout le monde ? Et si on voit que j’ai oublié ?
[grotte|moi]
g: Alors on oubliera ensemble. C’est beaucoup moins triste.
---
[tourbillon|plumeau1|pincette] ACTE 2 : la catastrophe.
g: Le rideau s’est envolé ! Et le triangle ! Et le public !
d: LE PUBLIC ?
g: On l’a rattrapé. Presque tout.
[rouge|valsouris1]
g: Les tornades s’énervent ! Il leur faut un chef, VITE !
[violet||pincette] La baguette tombe… dans sa pince.
d: Ah non. Non, non, non.
---
[jaune||pincette]
d: Je ne connais AUCUNE musique !
[tourbillon] Alors sa pince se lève. Toute seule.
* LA LA LAAA
[tourbillon|moi|pincette]
g: Pincette… C’est magnifique. Où as-tu appris ça ?
d: Nulle part. C’est ma pince. Elle a bougé toute seule.
g~: Comme le bras de Sire Rouille…
---
[grotte||g_bourrasque|zoom]
d!: CET AIR ! C’est lui ! C’est l’air qui me manque !
[tourbillon|moi|g_bourrasque] ACTE 3 : l’entrée du Maestro.
d: Mademoiselle, j’ai des fourmis dans les pieds. Des fourmis musiciennes.
g: Alors dansons. Trois danses, Maestro, et la fin reviendra.
? Par quelle danse commencer ?
> Une valse, tout en douceur
[tourbillon|moi|g_bourrasque] Un, deux, trois. Huit tornades s’inclinent.
g: Vous me marchez sur les pieds, Maestro.
d: Je sais ! Je m’en SOUVIENS ! Je marchais toujours sur les pieds !
> Du hip-hop, très fort
[tourbillon|moi|g_bourrasque] Même les palmiers battent la mesure.
g: Et maintenant, la toupie !
d: J’étais le ROI de la toupie ! … Tiens ? Comment je sais ça ?
<
[cabine||pincette|soir zoom] Et dans les coulisses, un crabe regarde sa pince. Longtemps.
d~: D’où est-ce que je connais cet air ?

# La mer est partie
[tourbillon|moi|g_bourrasque] Le lendemain du bal.
d: Tout est revenu ! Et un bout de la promesse, aussi : « … sept lanternes sur la mer. »
g: « Si l’un de nous se perd, sept lanternes sur la mer. » Un perdu et sept qui cherchent… Vous étiez HUIT !
d: Huit ? Non, sept. … Je crois.
[violet|moi||zoom]
g~: Sept gardiens. Mais huit îles.
---
[papier]
% Journal de bord de {n}
% Jour 1. On aperçoit l’Île Lagon. Il manque quelque chose.
% Jour 2. On a trouvé quoi. C’est la mer.
[plage|moi|pincette|sable]
d: Mon bateau. POSÉ sur le sable. Comme une vieille chaussure.
g: On continue à pied !
---
[papier]
% Jour 3. Au fond de la mer, sans la mer, on trouve :
% 14 ancres, 1 piano, 2 chaussures gauches.
% Pincette a dit bonjour à un rocher. Il dit que non.
[plage|plouffon1|moi|sable]
g: Vous cherchez la mer ? Elle est partie. C’est ma grand-mère.
d: Ta grand-mère, c’est… la MER ?
g: Entre vagues, on est tous de la famille.
---
[plage|plouffon1||sable]
g: Un matin, la Comtesse Hippolyte a regardé la mer. Et elle a crié : « QUI ÊTES-VOUS ? »
[jaune|moi]
g: Elles se connaissaient depuis longtemps ?
[violet|plouffon1||zoom]
g: Depuis TOUJOURS. Alors Mamie est partie. Sans faire de vagues.
---
[papier]
% Jour 4. J’ai compris. La mer n’est pas fâchée.
% Elle est triste. Se faire oublier par son amie,
% c’est pire qu’une tempête.
[plage|moi|pincette|soir sable]
d: On s’habitue, tu sais.
g: À quoi ?
d: À être oublié. Partout où j’arrive, personne ne me connaît. Ça repose.
---
[violet|moi||zoom]
g: Moi, je te connais.
[plage||pincette|soir sable]
d: … Il y a beaucoup de sable, ici. J’en ai plein les yeux.
? Comment parler à la mer ?
> Courir jusqu’à elle
[lagon|moi|plouffon1|soir] Loin, très loin, une ligne qui brille.
g: Madame la mer ! Elle ne l’a pas fait exprès !
d: Elle ralentit ! Mamie t’écoute !
> Lui écrire sur le sable
[plage|moi|plouffon1|soir sable] Des lettres grandes comme des maisons.
g: « ELLE NE L’A PAS FAIT EXPRÈS. »
d: Mamie lit lentement. Mais elle lit tout !
<
[papier]
% Jour 5. La mer a répondu.
% Une seule vague, toute petite, avec un mot dedans :
% « Qu’elle vienne me le dire elle-même. »

# Huit bras, huit messages
[plage|moi|poulpito1|sable] Au palais de corail.
g: On apporte un message pour la Comtesse. De la part de la mer.
d: Poulpito, secrétaire ! J’ai huit bras, je vous fais HUIT copies !
[violet||pincette]
d: Que pourrait-il arriver de mal ?
[jaune|poulpito1]
g: Ma main gauche n’écoute jamais ma droite. Surtout la sixième.
---
[papier] Le vrai message
% « Je suis triste. Viens me parler. »
[papier] Copie n° 3
% « Je suis tarte. Viens me manger. »
[papier] Copie n° 6
% « Je suis triste. Viens me PARIER. »
[papier] Copie n° 8
% « Je suis trois huîtres. »
---
[plage|moi|g_hippolyte|sable] La Comtesse a reçu la copie n° 3.
d: « Je suis TARTE » ? Cette grande flaque se moque de moi !
g: Ce n’est pas exactement ce que…
d: Répondez-lui : « Vous êtes trop salée, Madame, et vous parlez trop fort. »
[rouge|poulpito1]
g: Je note ! Je note ! Huit fois !
[violet|moi]
g~: Si la mer reçoit ça, elle ne reviendra jamais.
? Quel message porter à la mer ?
> Le vrai, même s’il est méchant
[plage|moi|plouffon1]
g: Elle a dit : « trop salée, et vous parlez trop fort. »
d: Ouh là.
g: Mais elle a relu votre mot quatre fois. Et elle l’a gardé.
[violet|plouffon1]
g: Mamie dit : « Au moins, c’est bien elle. Toujours aussi aimable. »
[lagon] Et la mer s’est rapprochée. Un tout petit peu.
> Un plus gentil, que j’invente
[plage|moi|plouffon1]
g: Elle a dit : « Vous me manquez. »
d: Mamie est ravie ! Elle arrive tout de suite !
g: Tout… de suite ?
[rouge||g_hippolyte]
* SPLASH
d: Elle me manque, À MOI ? Qui a dit cette sottise ?
[violet|moi]
g: C’est moi. J’ai inventé. Je voulais bien faire, et j’ai tout mélangé.
<
[plage|moi|pincette|sable]
d: Les messages, ça ne marche pas. Il y a toujours quelqu’un au milieu.
g: Alors il ne faut plus personne au milieu. Elles doivent se parler. En vrai.
[rouge||g_hippolyte|zoom]
d: Moi, aller LÀ-BAS ? Au bord ? Hors de question !
---
[plage|poulpito1||soir sable] Le soir, Poulpito chuchote.
g: Elle ne dit pas tout. Chaque nuit, elle regarde la mer, cachée derrière son rideau.
[plage||g_hippolyte|soir zoom sable] C’était vrai.

# La Comtesse se jette à l’eau
[plage|moi|g_hippolyte|sable] La baignoire est vide. La Comtesse est dedans.
g: Vous prenez un bain… sans eau ?
d: C’est beaucoup plus distingué. Et beaucoup moins mouillé.
[violet|moi]
g: Comtesse… Est-ce que vous avez peur ?
[rouge||g_hippolyte]
d: PEUR ? MOI ? … Fermez la porte.
---
[lagon||g_hippolyte|souvenir]
d: Cette nuit-là, le brouillard est arrivé par la mer. J’ai entendu une petite cloche.
[noir|||brouillard]
* DING
[violet||g_hippolyte]
d: Au matin, je ne savais plus mon nom. La mer, je ne sais pas qui c’est. Je sais seulement que c’est venu de là.
---
[cabine|moi]
g~: Une petite cloche… J’en connais une. Bah. Il y en a partout, des cloches.
[plage|moi|g_hippolyte|sable]
g: Moi, avant un assaut d’escrime, j’ai toujours peur.
d: Et que faites-vous ?
g: Je l’emmène avec moi. Je lui dis : « Viens, mais c’est moi qui conduis. »
---
[plage|moi|g_hippolyte] Au bord du sable mouillé.
d: C’est mouillé. C’est froid. Et ça BOUGE.
g: Juste un pied, Comtesse.
d: Je suis un hippocampe. Je n’ai PAS de pied.
[jaune|poulpito1]
g: Je lui tiens la main ! Huit fois !
[violet||pincette]
d: Et moi, je garde les serviettes.
? Comment entrer dans l’eau ?
> Moi d’abord !
[lagon|moi|g_hippolyte]
* PLOUF
g: Elle est bonne ! Bon, elle est glacée. Mais elle est bonne !
d: Cette enfant est folle. … Elle rit beaucoup, remarquez.
> Ensemble, à trois
[lagon|moi|g_hippolyte] Un… Deux…
d: Et si je change d’avis à deux et demi ?
g: On recommencera à compter. Autant de fois qu’il faut.
<
[lagon|plouffon1|g_hippolyte]
g: Comtesse, voici ma grand-mère. Mamie, voici la Comtesse.
d: Madame… Je ne me souviens pas de vous. Et je le regrette.
g: Elle dit que ce n’est pas grave. Elle se souvient pour deux.
[jaune|moi]
g: Trois longueurs, Comtesse ! Vos nageoires, elles, n’ont rien oublié !
---
[lagon] Alors la mer est revenue, d’un seul coup, la prendre dans ses bras.
* SPLAAASH

# La forêt qui tourne en rond
[lagon|moi|g_hippolyte] « Je nage DEBOUT ! Je suis la Comtesse du Lagon ! »
d: Une phrase m’est revenue, sous l’eau : « Si l’un de nous a peur… »
g: Et votre peur à vous, Comtesse ?
d: Toujours là. Mais c’est moi qui conduis.
[cabine|moi] Trois vitres allumées. Plus que cinq.
g: Cap sur l’arbre !
---
[foret|moi|pincette|bolet] Île Racine. Des arbres, un sentier, et un drôle de champignon.
g: Quel silence. On va tout droit ?
d: Je ne SAIS PAS aller tout droit.
---
[foret|moi|pincette|bolet] Île Racine. Des arbres, un sentier, et un drôle de champignon.
g: On n’est pas déjà passés par ici ?
d: Impossible. J’ai compté mes pas. Avec dix pattes, c’est du travail.
---
[foret|moi|pincette|bolet boletd] Île Racine. Des arbres, un sentier, et un drôle de champignon.
g: Attends. Retourne voir la page d’avant.
d: Quelle page ? De quoi tu parles ?
g: Le champignon ! Il a changé de côté !
---
[jaune|mousseron1||zoom]
g: Zut. Repéré.
[foret|moi|mousseron1]
g: C’est TOI qui nous fais tourner en rond ?
d: Non, c’est le sentier. Il suit notre gardien. Et notre gardien est perdu.
g: Perdu… dans sa propre forêt ?
---
[foret|mousseron1]
g: Papi Racine. Le seul arbre qui marche. Depuis le brouillard, il cherche sa place.
[violet||pincette]
d: C’est pourtant simple, un arbre. On le plante, et on n’en parle plus.
[foret|mousseron1||zoom]
g: Et quand il ne sait plus où on l’a planté ?
? Comment sortir de la boucle ?
> Suivre les champignons
[foret|moi|mousseron1] Un pas, un champignon. Un pas, un autre champignon.
g: Tu es PARTOUT ?
d: On est une famille nombreuse. Et on adore les farces.
> Demander son chemin à la forêt
[foret|moi]
g: Excusez-moi, la forêt. On cherche Papi Racine. S’il vous plaît.
[foret||mousseron1] Un sentier s’ouvre.
d: Personne n’avait jamais pensé à demander poliment.
<
[foret|moi|pincette|soir] La nuit tombe. Par terre, une empreinte grande comme un canapé.
g: On y est presque !
d: Je n’aime pas ce silence. Écoute. Il n’y a plus un seul oiseau.
[foret|||soir brouillard] Entre les arbres, quelque chose de gris avance.

# Un câlin, ça pique
[foret|moi|pincette|soir brouillard]
g: Le brouillard ! Il est déjà là !
d!: COURS ! Et ne me lâche pas !
[violet|moi||brouillard] Une racine. Un faux pas. Et la main de {n} lâche la pince.
g!: PINCETTE !
---
[foret|moi||brouillard]
g: Pincette ? … Pincette ?
[foret|||soir brouillard] Rien. Que du gris.
[violet|moi||brouillard]
g: Pas de panique. Je m’appelle {n}, j’ai un bateau, et je cherche…
[noir|moi||brouillard]
g: … je cherche…
---
[noir|moi||zoom brouillard] Dans le brouillard, les mots s’en vont un par un.
g: Je m’appelle… Je m’app… Je…
---
[noir]
x: Eh.
x: Eh, toi. Tu es toute seule ?
[foret||cactounet1|brouillard]
d: Moi aussi. Personne ne s’approche, à cause de mes piquants.
[noir|moi||brouillard]
g: Qui… est-ce que je suis ?
---
[foret|moi|cactounet1|brouillard]
d: Je ne sais pas. Mais tu trembles. Tu veux un câlin ? Je te préviens, ça pique.
? Elle réfléchit. C’est difficile, avec une tête vide.
> Un câlin. Un vrai.
[jaune|moi|cactounet1]
* AÏE !
g!: AÏE ! Aïe aïe aïe ! {n} ! JE M’APPELLE {n} !
d: Pardon ! Je t’ai fait mal ?
g: Non ! Tu m’as RÉVEILLÉE !
> Juste la main, alors
[jaune|moi|cactounet1]
* OUILLE !
g!: Ouille ouille ouille ! {n} ! JE M’APPELLE {n} !
d: Pardon ! Je t’ai fait mal ?
g: Non ! Tu m’as RÉVEILLÉE !
<
[foret|moi|cactounet1] Autour d’eux, le brouillard recule.
g: Il s’en va… parce qu’on est DEUX. Il n’attrape que les gens tout seuls !
d: Alors il a dû m’attraper souvent.
g: C’est fini. Maintenant, tu as une copine.
[violet|cactounet1||zoom]
g: Snif. C’est de la sève. Je ne pleure pas.
---
[foret|moi|pincette] À l’aube.
d!: TE VOILÀ ! J’ai crié toute la nuit ! En crabe, en mouette et en huître !
g: Tu étais tout seul ! Il ne t’a rien pris ?
d: À moi ? Non. Il me tournait autour. Comme un vieux chien.
[violet|moi]
g~: Comme un chien… qui retrouve son maître ?
[foret|mousseron1] Boum. Boum. Boum.
g: Chut. Le sol tremble. C’est LUI.

# Papi Racine prend racine
[foret|moi|g_racine]
d: Pardon. Excusez-moi. Je ne serais pas planté ici, par hasard ?
g: Bonjour, Papi Racine. Vous marchez depuis longtemps ?
d: Depuis l’automne. Mais lequel ?
[jaune|mousseron1]
g: Le centième, Papi.
[violet||pincette]
d: Et moi qui me plains de mes pattes.
---
[lagon||g_racine] Trop mouillé.
d: Non.
[plage||g_racine] Trop salé.
d: Non plus.
[grotte||g_racine] Trop… grotte.
d: Qui a éteint le soleil ?
[foret|moi]
g: Sa tête ne sait plus. Mais ses racines, si !
---
[foret|moi|g_racine]
g: Fermez les yeux, Papi. Et laissez vos pieds choisir.
d: Mes pieds ? Voilà longtemps qu’on ne leur a pas demandé leur avis.
[foret] Il marche. Tout droit. Sans hésiter.
* BOUM BOUM
[jaune|moi]
g: Oh… Regardez !
---
[foret||g_racine|souvenir] Dans une clairière oubliée, huit petits arbres, plantés en rond.
d: C’est moi qui les ai plantés. Un pour chaque ami.
[foret|moi]
g: Une épée gravée, une note de musique, une vague… Et le huitième, c’est qui ?
---
[violet||g_racine|zoom]
d: Je ne sais plus. Il n’y a pas de dessin. Juste deux petites marques dans l’écorce.
[foret|cactounet1]
g: On dirait un coup de ciseaux.
[rouge||pincette]
d: Pourquoi on me regarde ENCORE ? Plein de gens ont des pinces. Les homards. Les coiffeurs.
? Que fait {n} ?
> Elle compare les marques avec la pince
[foret|moi|pincette]
g: Pile la bonne taille.
d: C’est une taille très courante. … Non ?
> Elle fait semblant de rien
[foret|moi|pincette]
g: Tu as raison. C’est sûrement un coiffeur.
d: Sûrement. … Il est beau, cet arbre. Il penche un peu. J’aime bien.
<
[foret|moi|g_racine] Au milieu du rond, il y a une grande place vide.
d: C’est là. Je le SENS. Mais j’ai tant marché que je ne sais plus m’arrêter.
g: Alors on marche ensemble. Trois tours. Et au dernier, vous vous posez.
[jaune|mousseron1]
g: Toute la forêt vient avec toi, Papi.

# L’île qui fait boing
[foret|moi|g_racine] « C’est ICI que je suis planté ! Quelle vue ! »
d: Et la promesse a poussé là, sous mon écorce : « … sept épaules et un cœur. »
g: « Si l’un de nous a peur, sept épaules et un cœur. » C’est beau.
[cabine|moi] Quatre vitres allumées.
g: La moitié ! Cap sur l’éclair !
---
[orage|moi|pincette] Île Ressort. Le sol est une immense toile tendue.
g: Un trampoline grand comme une île ! Je saute ?
d: Surtout pas. On ne sait pas jusqu’où ça mon…
---
[orage] Attention. Ce qui suit dure exactement dix secondes.
* BOIIIING !
---
[orage|moi||vol] Dix.
g!: JE VOLE !
[orage||pincette|vol] Neuf.
d!: MOI AUSSI ET JE N’AI RIEN DEMANDÉ !
[orage|boingrelot1||vol] Huit.
g: Bonjouuur ! Moi, c’est Boingrelot ! Au revoiiir !
[orage|moi||vol] Sept.
g: Regarde l’éclair ! Il ne bouge pas !
---
[orage|moi|boingrelot1|vol] Six.
g: Pourquoi il est coincé ?
d: C’est la Professeure Kangowatt ! Elle a ARRÊTÉ l’oraaage !
[jaune||boingrelot1|vol] Cinq.
d: Elle a trop peur de la suiiite !
? Vite ! Que faire en quatre secondes ?
> Toucher l’éclair
[orage|moi||vol] Quatre.
* BZZZT
g!: Il est tout tiède ! Il vibre ! On dirait qu’il attend !
> Rattraper Pincette
[orage|moi|pincette|vol] Quatre.
g: Je te tiens !
d: Ne me lâche pas. Enfin… si ça ne te dérange pas.
<
[orage|moi|pincette|vol] Trois.
d: Au fait. Comment on atterrit ?
g: Plie les genoux !
[rouge||pincette|vol] Deux.
d!: J’EN AI VINGT, DES GENOUX !
[orage|boingrelot1||vol] Un.
g: Au revoiiir !
---
[jaune] Zéro… et ça recommence.
* BOIIIING !
---
[orage|moi|boingrelot1] Quarante et un rebonds plus tard.
d: Pour s’arrêter, il suffit de tomber sur les fesses. Je vous l’avais dit ?
g: NON.
[violet||pincette]
d: Je déteste cette île. … On peut le refaire ?

# Une idée par seconde
[orage|moi|ampoulot1] Devant le laboratoire.
d: J’ai une idée ! … Perdue. J’ai une idée ! … Perdue aussi.
g: Et si tu les écrivais ?
d: ÇA, c’est une idée ! … Quoi donc ?
[violet||pincette]
d: Elle clignote. C’est fatigant. Tout est fatigant.
---
[papier]
% Carnet de la Professeure Kangowatt
% « J’oublie tout. Alors je note tout. »
% Page 1 : je m’appelle Kangowatt.
% Page 2 : voir page 1.
[orage|ampoulot1]
g: Elle étudie le brouillard depuis cent ans. Tout est là. Tourne la page !
---
[papier] Page 12
% Il n’attrape que les gens tout seuls.
[papier] Page 27
% Il vole ce que sait la tête. Jamais ce que savent les pieds.
[papier] Page 33
% Il est fabriqué avec des… (tache de confiture) …chemars.
[papier] Page 41
% Il ne va pas n’importe où. IL SUIT QUELQU’UN.
---
[orage|moi|ampoulot1]
d: Et voilà le Brouillardomètre ! L’aiguille montre celui que le brouillard suit.
g: Et elle montre qui ?
[violet|moi||zoom] L’aiguille tourne. Ralentit. S’arrête.
[orage||pincette]
d: Quoi ? J’ai de la confiture sur la casquette ?
---
[orage|moi|pincette]
d: Elle est cassée, ta boussole. Elle me montre, MOI.
g: Sûrement. On va la faire réparer.
[cabine|moi]
g~: La cloche. Les marques sur l’arbre. La chanson. Et maintenant, ça.
[noir||pincette|silhouette]
x: Et si c’était lui ?
? Que fait {n} de son secret ?
> Elle en parle tout de suite à Pincette
[orage|moi|pincette|soir]
g: Je crois que le brouillard te suit, toi.
d: … Moi aussi, je le crois. Depuis un moment.
g: On cherchera pourquoi. Ensemble.
d: Ne le dis pas aux autres. Pas encore.
> Elle le garde pour elle
[orage|moi|pincette|soir]
d: Tu ne dis rien, ce soir. D’habitude, tu ne t’arrêtes jamais.
g: Je réfléchis.
d: Ah. … Si c’est à cause de la confiture, je l’ai enlevée.
<
[mer|||soir brouillard] Cette nuit-là, la cloche de La Coquille a sonné. Il n’y avait pas de vent.
* DING

# Les semelles de plomb
[orage|moi|g_kangowatt] Dans le laboratoire, même la poussière est étiquetée.
d: Ne touchez à RIEN ! Rien ne peut mal se passer tant que rien ne se passe !
g: C’est vous qui avez arrêté l’orage ?
d: Oui. Un éclair, ça tombe. Et on ne sait jamais où.
[jaune|ampoulot1]
g: Elle porte des semelles de plomb. Pour ne pas sauter par accident !
[violet||pincette]
d: Une kangourou qui refuse de sauter. Je l’aime bien.
---
[violet||g_kangowatt|zoom]
d: Avant, j’inventais cent choses par jour. Et puis une invention a raté. Je ne sais plus laquelle.
[papier] Page 48
% BOCAL À CAUCHEMARS
% Commande spéciale
% Quantité : beaucoup, beaucoup trop.
% Client : (la page est déchirée)
---
[orage|moi|g_kangowatt]
d: Les bocaux ont cassé, je crois. Et le brouillard est venu. C’est ma faute. J’en suis sûre.
g: Et s’ils n’étaient pas ratés ? S’ils étaient juste… trop pleins ?
d: Trop pleins ? Alors quelqu’un aurait dû me prévenir.
g~: Quelqu’un qui n’a pas osé.
---
[orage|moi|g_kangowatt]
g: Combien d’essais ratés, avant votre premier trampoline ?
d: Deux cent douze. Le numéro 40 a traversé le toit. … C’était MERVEILLEUX.
[jaune|boingrelot1]
g: Le trou est toujours lààà ! Je passe par lààà !
[violet||g_kangowatt]
d~: Rater. Rire. Recommencer. J’avais oublié l’ordre.
? Comment l’aider à sauter ?
> Défaire ses semelles, une par une
[orage|moi|g_kangowatt] Clonk. … Clonk.
g: Voilà. Comment vous sentez-vous ?
d: Légère. C’est affreux. … C’est affreusement agréable.
> Rater un saut exprès, devant elle
[orage|moi|g_kangowatt]
* BADABOUM
g: Raté ! Et regardez : je ris !
d: Fascinant. Refaites-le. Pour la science.
<
[orage|moi|g_kangowatt]
d: Si je saute, l’orage repart. L’éclair va tomber.
g: Oui. Et après, il y aura la pluie. Et après, le soleil. Vous n’avez pas envie de savoir la suite ?
[jaune||g_kangowatt|zoom]
d: La suite… OH, SI. Tenez-moi mon crayon. Et reculez !

# Ça monte, ça monte, ça monte
[orage|moi|g_kangowatt] L’éclair est tombé dans un champ de fleurs. Rien de grave.
d: Je note : « la suite était jolie ». Et j’ai trouvé ceci dans ma poche : « Si l’un de nous s’endort… »
g: Le cinquième morceau de la promesse !
[cabine||pincette] Cinq vitres allumées.
d: S’endormir. Quelle drôle d’idée.
---
[roche|moi|pincette] Île Rocaille. Ça monte. Ça monte. Ça monte.
d: Je t’ai déjà dit que j’avais dix pattes ?
g: Quarante fois.
d: Eh bien, elles ont mal CHACUNE.
[jaune|rocaillou1]
g: Place ! Bolide en approche ! … J’arrive. … Bientôt.
[roche|moi]
g: Bonjour, Rocaillou ! Il est encore loin, le chemin qui descend ?
---
[roche|moi|rocaillou1]
d: Qui « des-cend » ? Connais pas. Depuis que le Baron Granit a perdu le bas, on monte.
g: Il a PERDU LE BAS ?
d: Oui. Et moi qui étais champion de descente…
[violet||pincette]
d: Donc on va monter pour toujours. Parfait. PARFAIT.
---
[nuit|||voielactee] La nuit les surprend sur une corniche grande comme un tapis.
[nuit|moi||voielactee]
g: On dort ici. Regarde toutes ces étoiles !
[nuit||pincette|voielactee]
d: Toi, dors. Moi, je monte la garde.
---
[nuit|moi|pincette|voielactee]
g: Pincette… Je ne t’ai jamais vu dormir.
d: C’est parce que je ne dors pas.
g: JAMAIS ?
d: Quand je ferme les yeux, j’ai l’impression d’oublier une chose très importante. Alors je les rouvre.
[violet||pincette|zoom]
d: Ne me regarde pas comme ça. Je suis un crabe. C’est solide, un crabe.
? Que répond {n} ?
> « Alors je veille avec toi »
[nuit|moi|pincette|voielactee] Ils ont compté les étoiles. Jusqu’à mille deux.
g: Celle-là, on dirait une casquette.
d: C’est la plus belle, alors.
> « Raconte-moi un souvenir »
[nuit|moi|pincette|voielactee] Il a cherché très longtemps.
d: J’en ai un. Une petite lumière, à une fenêtre. Quelqu’un m’attend. C’est tout.
g: C’est un très beau souvenir.
<
[nuit||pincette|voielactee] Et quand {n} s’est endormie…
d: Bonne nuit, petite.
[roche|rocaillou1] À l’aube.
g: Bolide en approche ! … Ah, vous êtes déjà debout ? J’ai fait douze mètres !

# La course du siècle
[roche||pincette] « Mesdames, messieurs, bonjour ! Ici Pincette, en direct du grand virage. »
d!: Aujourd’hui, LA course ! Cent mètres ! Durée prévue : trois jours !
[jaune|rocaillou1] Couloir 1
g: Rocaillou, la tortue la plus rapide de l’univers.
[rouge|foncargot1] Couloir 2
g: Fonçargot, l’escargot TURBO. Regardez, ma bave fume !
---
[roche|moi|pincette]
g: Rappelle-moi pourquoi on fait ça ?
d: Le gagnant nous montre le raccourci du château. Et puis, comme commentateur, je suis TRÈS doué.
[jaune|moi] À vos marques… Prêts…
* PARTEZ !
[violet||pincette] Une heure plus tard.
d: Et ils sont… partis. Presque.
---
[roche||pincette] Premier jour, dix heures.
d!: Rocaillou DÉPASSE un caillou ! Le caillou n’a rien vu venir !
[roche|foncargot1] Midi.
g: Arrêt au stand ! Une feuille, vite, une feuille !
[roche|rocaillou1] Quatre heures.
g: Je vais si vite que je ne vois plus le paysage ! … Ah non. Je dormais.
[roche||pincette|soir] Minuit.
d: Quatorze mètres. Quel rythme INFERNAL. Je n’ai plus de v… oix.
---
[roche|moi|pincette|soir] Deuxième nuit. Pincette n’a pas quitté son micro.
d: Et Fonçargot… accélère… mesdames et… messieurs…
g: Pincette ? Tes yeux se ferment.
[violet||pincettedort|zoom]
d: Je ne dors… pas. Je… Zzz…
[roche|rocaillou1||soir]
g: {n}… Viens voir ton ami. Vite.
---
[roche||pincettedort|soir brouillard zoom] Il ronfle. Et à chaque ronflement, un petit nuage gris sort de sa coquille.
* RRRON
---
[noir|moi||zoom]
g: Le brouillard…
[roche|moi|foncargot1|soir brouillard]
d: C’est LUI qui fait le brouillard ?
g: {14a?On savait que le brouillard le suivait. Pas qu’il sortait de lui.|Je m’en doutais. J’aurais dû lui en parler.}
d: Tu vas le lui dire ?
? C’est la première fois qu’elle le voit dormir.
> Le réveiller, tout doucement
[roche|moi|pincette|soir]
g: Pincette… Réveille-toi.
d: Hein ? Quoi ? QUI EST PREMIER ?
g: … Fonçargot. D’une antenne.
> Le laisser dormir un peu
[roche|moi|rocaillou1|soir brouillard]
d: Mais le brouillard va tout recouvrir !
g: Alors on reste ensemble, bien serrés. Il ne pourra rien nous prendre. Et lui, il aura dormi dix minutes.
<
[roche|rocaillou1|foncargot1] Troisième jour. Photo-finish !
g: Ex æquo ! À une bave près !
d: On la refait ?
[violet|moi||zoom]
g~: Je lui dirai demain. Demain, c’est promis.

# Le Baron a perdu le bas
[roche|moi|g_granit] Au château, tout en haut de tout.
d: Bienvenue en HAUT ! Ici, nous avons le haut, le très haut, et le encore plus haut.
g: Et pour redescendre ?
d: Re-quoi ?
[jaune|rocaillou1]
g: Le FIOUUU, Baron ! Le vent dans la carapace !
[violet||g_granit]
d: Le fiou… Ce mot me fait froid dans le dos. Et chaud au cœur.
---
[roche|moi|g_granit]
d: En haut, tout le monde m’admire. Mais si je bouge, si je tombe… et si on se MOQUE ?
g: Alors vous tomberez. Et on vous aidera à vous relever.
[roche||pincette]
d: On ne se moquera pas. On ricanera. C’est plus discret.
[violet|moi]
g~: Il a peur de descendre. Et moi, j’ai peur de parler.
---
[violet||g_granit|zoom]
d: Vous, petite, vous gardez quelque chose de lourd. Là, dans la tête.
[roche|moi|g_granit]
g: Je dois dire une chose à un ami. J’ai peur de lui faire de la peine.
d: Ah. Le plus dur, ce n’est jamais de grimper. C’est… l’autre mot. Celui qu’on n’ose pas dire.
---
[roche|moi|pincette|soir] Alors, derrière le château, {n} l’a dit.
g: Pincette… Quand tu dors, le brouillard sort de ta coquille.
[noir||pincette|zoom] Un long silence.
[violet||pincette]
d: Sire Rouille. La Comtesse. Papi. C’est MOI qui leur ai fait ça ?
? Que fait {n} ?
> Elle lui prend la pince
[roche|moi|pincette|soir]
g: Tu ne l’as pas fait exprès.
d: Ça ne change rien pour eux.
g: Ça change tout pour moi.
> Elle lui rappelle ce qu’ils ont réparé
[roche|moi|pincette|soir]
g: Cinq gardiens ont retrouvé la mémoire. Grâce à toi aussi.
d: On n’applaudit pas celui qui éteint son propre incendie.
g: Moi, si.
<
[roche|moi|g_granit] Le lendemain.
d: Alors ? Vous l’avez dit ?
g: Oui. C’était horrible. Et maintenant, je respire mieux.
d: … Passez-moi ce casque. Nous allons DES-CEN-DRE.
[jaune|foncargot1]
g: Attention au départ ! Attenti… Atten…
[roche||pincette]
d: Je tiens les freins. Si quelqu’un veut encore de moi.

# Le volcan a le hoquet
[roche|moi|g_granit] Le Baron est descendu. Il est tombé deux fois. Il a ri trois fois.
* FIOUUUU
d: Et tout en bas, j’ai retrouvé ceci : « … sept amis veillent dehors. »
g: « Si l’un de nous s’endort, sept amis veillent dehors. »
[cabine||pincette] Six vitres allumées.
d: Très jolie. Merci beaucoup.
[violet|moi]
g~: « Merci beaucoup » ? Pincette ne dit JAMAIS merci beaucoup.
---
[mer|moi|pincette] Depuis trois jours, Pincette est poli. C’est terrible.
d: Après toi, je t’en prie.
g: Tu ne veux pas râler un peu ? Même sur la météo ?
d: La météo est charmante.
---
[volcan|moi|pincette|gel] Île Braise.
* HIC !
g: Le volcan vient de cracher un GLAÇON ?
d: Quelle délicate attention.
[jaune|braisette1]
g: Au secours ! Mes tartines gèlent ! Ma queue s’éteint !
[volcan|moi||gel]
g: Un volcan gelé… Où est votre gardienne ?
---
[volcan|braisette1|moi|gel]
g: Cheffe Flambine ? À la cuisine. Depuis cent ans, sa soupe sort froide.
d: Et le hoquet ?
g: Le volcan a avalé la soupe de travers.
? Comment faire passer le hoquet d’un volcan ?
> En lui faisant très peur
[volcan|moi|braisette1|gel]
* BOUH !
g: Il a sursauté !
d: Oui ! SUR NOUS ! COUREZ !
> En retenant son souffle, tous ensemble
[volcan|moi|braisette1|gel] Toute l’île gonfle les joues.
g: Mmmmh… Ça marche ! Il est guér…
d: … Hic ! Oh non. Maintenant, c’est MOI !
<
[volcan|||gel] Un glaçon tombe sur un toit.
* TOC
[volcan|pimentin1||gel] Le toit glisse sur une marmite.
g!: MA SAUCE !
[volcan|braisette1||gel] La marmite file comme une luge.
g!: MES TARTINES !
[volcan||pincette|gel] Et s’arrête pile devant Pincette.
d: Ce n’est rien. Tout est ma faute, de toute façon.
---
[volcan|moi|pincette|soir gel]
g: Un volcan qui a le hoquet, ce n’est PAS ta faute.
d: Si. C’est le brouillard. Et le brouillard, c’est moi.
g: Demain, on réveille Flambine, et on trouve une solution.
d: Bien sûr. Demain. Bonne nuit, {n}. Tu es une très bonne capitaine.
[violet|moi||zoom]
g~: Capitaine. Pourquoi ça ressemble à un au revoir ?

# La place vide
[papier]
% Chère {n},
% Le brouillard me suit. Si je pars loin, il partira avec moi.
% Tu réveilleras la septième gardienne sans moi.
% Je te laisse La Coquille. Elle tire à gauche.
% P.-S. : ne pleure pas sur le pont. Ça rouille.
[noir|moi||zoom] Au matin.
g: Non. Non, non, non.
---
[volcan|moi||gel]
g: Il a laissé le bateau. Donc il est encore sur l’île !
[volcan|||gel] Dans la cendre, des traces. Dix pattes. De côté.
---
[volcan|moi|pimentin1|gel]
g: Tu as vu passer un crabe ?
d: Un crabe triste ? Il m’a pris une bouteille de sauce. Snif. Je pleure, mais c’est la sauce.
g: Par où est-il parti ?
d: Vers la pointe. Là où il n’y a jamais personne.
[rouge|moi]
g!: PERSONNE ? C’est justement là qu’il ne faut PAS aller !
---
[volcan|moi||gel] Elle court.
[volcan|moi||soir gel] Elle saute.
[grotte|moi] Elle glisse.
* ZIIIP
[volcan|moi||brouillard gel] Elle s’arrête.
---
[volcan|moi|pincette|brouillard gel] Au bout de la pointe.
d: Va-t’en. Il va te prendre tes souvenirs.
g: Il n’attrape que les gens tout seuls.
d: Justement. Je SUIS tout seul. C’est mieux pour tout le monde.
[violet||pincette|zoom]
d: Partout où je passe, on m’oublie. Eh bien, c’est mérité.
? Que fait {n} ?
> Elle s’assoit près de lui, sans rien dire
[volcan|moi|pincette|brouillard gel] Cinq minutes. Dix minutes.
d: Tu ne dis rien ?
g: Non. Je suis là, c’est tout.
d: … C’est agaçant. Reste.
> Elle se fâche
[volcan|moi|pincette|brouillard gel]
g!: Tu n’as pas le droit de décider TOUT SEUL que je serais mieux sans toi !
d: … Tu cries drôlement fort, pour une petite chose à deux pattes.
g: J’ai appris avec le meilleur râleur du monde.
<
[volcan|moi|pincette|gel] Et autour d’eux, sans un bruit, le brouillard s’écarte.
g: Tu vois ? À deux, il ne peut rien.
d: Et si on n’y arrive pas ?
g: Alors on n’y arrivera pas ENSEMBLE.
[jaune||pincette|zoom]
d: C’est le pire encouragement que j’aie jamais entendu. … Allons-y.
---
[volcan|moi|pincette|gel] Sur le chemin du retour.
g: Au fait, pourquoi la sauce piquante ?
d: Pour avoir une bonne raison de pleurer.
[jaune|pimentin1]
g: Snif. Je le comprends TELLEMENT.

# Flamme, reviens !
[volcan|moi|g_flambine|gel] Dans la cuisine gelée.
d: Entrez ! Attention, le banc glisse. La soupe est froide. Comme toujours.
g: Vous attendez du monde, Cheffe ?
d: Non. Pourquoi ?
[jaune|moi]
g: Il y a huit assiettes sur la table.
[violet||g_flambine]
d: Ah, ça. Chaque soir, mes mains en mettent huit. Et chaque soir, personne ne vient.
---
[volcan|moi|g_flambine|gel]
g: {2b?J’ai trouvé une recette, au fort de Sire Rouille : « Tarte pour huit gardiens ».|Au fort de Sire Rouille, il y avait un vieux bouclier. Huit emblèmes. Et une flamme.}
d: {2b?Mais… c’est MON écriture ! Et cette tache, c’est MA confiture !|Une flamme ? C’était la MIENNE !}
[volcan||pincette|gel] Devant la huitième assiette, un tabouret. Minuscule.
d: Tiens. Il est… à ma taille.
[violet|moi]
g~: Huit îles. Huit arbres. Huit assiettes. Et si le huitième gardien, c’était…
---
[volcan|g_flambine|pincette|gel]
g: Vous, là, le petit. On se connaît ?
d: Non. Et ça vaut mieux. C’est moi qui ai éteint votre flamme.
g: … Vous avez dîné ?
d: Pardon ?
[jaune|g_flambine]
g: On se dispute mieux autour d’une table. ASSIS !
---
[violet|g_flambine]
g: On m’a pris ma flamme. Je suis en colère. C’est vrai.
[volcan|g_flambine||gel]
g: Mais vous êtes venu me le dire en face. Et ça, ça réchauffe.
[noir] Une étincelle.
* PFFT
[jaune||pincette]
d: Heu… Vous avez une narine qui fume.
? Comment rallumer une dragonne ?
> Une course autour du cratère
[volcan|moi|g_flambine|gel]
g: Autrefois, qu’est-ce qui vous donnait chaud ?
d: Courir ! Courir après les étincelles, en riant comme une bouilloire !
> Une bataille de boules de neige
[volcan|moi|g_flambine|gel]
* PAF
g: Touchée !
d: On ne lance pas de neige sur une DRAGONNE ! … Oh. J’ai chaud aux oreilles.
<
[volcan|moi|g_flambine|gel]
d: Trois courses ! Et après, un vrai dîner. CHAUD. Pour huit !
g: Avec le petit tabouret ?
d: SURTOUT avec le petit tabouret.
[jaune|braisette1]
g: À vos marques… Prêts… TOASTEZ !
[violet||pincette]
d~: Mon nom n’était nulle part. Mais il y avait ma chaise.

# Minuit, encore minuit
[volcan|moi|g_flambine] Ce soir-là, la soupe était brûlante.
d: La promesse ! Elle était collée au fond de la marmite : « Et si l’un ne dort pas… »
g: Sept morceaux. Sept vitres. Il ne manque que la lune.
[violet||pincette|zoom]
d~: « Et si l’un ne dort pas… »
---
[nuit] Île Dodo. Il y fait toujours nuit. Et pourtant, à chaque fenêtre, une lampe est allumée.
---
[nuit|moi|pincette]
g: Pourquoi personne ne dort ?
d: Quelle drôle d’île. J’ai l’impression de… Non. Rien.
[jaune|dodolune1]
g: Je ne dors pas. Je m’entraîne. … Oh ! OH ! C’est… C’est LUI !
[nuit|chouettoile1]
g!: RÉVEILLEZ TOUT LE MONDE ! … Ah, non. C’est vrai. Personne ne dort.
---
[nuit|dodolune1|pincette]
g: Vous êtes revenu ! Cent ans qu’on vous attend !
d: Vous devez confondre. Personne ne me connaît. C’est… mon truc.
g: Pincette. Casquette blanche, dix pattes, mauvais caractère.
[violet||pincette|zoom]
d: … Vous connaissez mon NOM ?
---
[nuit|moi|chouettoile1]
g: Toutes les îles l’ont oublié. Pourquoi pas vous ?
d: Le brouillard est né ici. Mais il est parti avec lui, la première nuit. Il n’a pas eu le temps de nous toucher.
[nuit|dodolune1]
g: Alors on s’est souvenus pour tout le monde. Et chaque soir, on a laissé une lampe à la fenêtre.
[violet||pincette]
d: {16b?La petite lumière, à la fenêtre… C’était ÇA, mon souvenir.|Des lampes ? Toutes ces lampes ? Pour… moi ?}
? {n} regarde son ami.
> « Pincette… Le huitième gardien, c’est toi »
[nuit|moi|pincette]
d: Moi ? Je suis bien trop petit.
g: Le tabouret aussi était petit. Et on le sortait tous les soirs.
> Elle attend qu’il le dise lui-même
[nuit|moi|pincette] Il a regardé les lampes. Une par une.
d: La chanson. L’arbre. Le tabouret. … {n}, je crois que je suis chez moi.
g: Moi aussi, je crois.
<
[nuit|chouettoile1|pincette]
g: Venez. Votre maison est comme vous l’avez laissée. Personne n’a touché au désordre.
d: … J’espère bien.

# Le trône minuscule
[nuit|moi|pincette] Une toute petite maison. Un trône minuscule. Et par terre…
g: Des bocaux. Des centaines de bocaux cassés !
d: Je me souviens… Donne-moi la main. Je vais te montrer.
---
[nuit||pincette|souvenir] « Il y a cent ans, chaque nuit, je faisais le tour des huit îles avec un filet. »
[brume|||souvenir] « J’attrapais les cauchemars. Et je les enfermais dans des bocaux. »
[nuit||dodolune1|souvenir] « Et tout le monde dormait bien. »
d: Zzz…
---
[fort||rouille|souvenir] « Le cauchemar de Sire Rouille : une épée en gelée. »
[lagon||g_hippolyte|souvenir] « Celui de la Comtesse : la pluie, un jour de coiffeur. »
[tourbillon||g_bourrasque|souvenir] « Celui du Maestro : cent flûtes à bec. »
[nuit||pincette|souvenir] « Et les miens ? Personne ne les attrapait. Et je ne l’ai dit à personne. »
---
[volcan|g_flambine|pincette|souvenir]
g: Tu as l’air fatigué, Pincette. Tu dors, au moins ?
d: Moi ? Comme un bébé ! Ha ha. Ha.
[violet||pincette|zoom]
d~: Si je dis que je n’y arrive plus, ils ne compteront plus sur moi.
---
[nuit|||souvenir] « Une nuit, il y a eu un cauchemar de trop. »
* CRAC
[noir|||brouillard] « Tous les bocaux, d’un seul coup. Le brouillard, c’est ça : cent mille cauchemars mélangés. »
[mer||pincette|brouillard] « Il fallait l’éloigner de mes amis. J’ai sonné ma cloche. Et il m’a suivi. »
---
[papier]
% Cher moi,
% Le brouillard va tout te faire oublier.
% Retiens seulement ceci : garde-le loin d’eux.
% Et ne dors jamais. Il sortirait.
% Signé : toi
[nuit|moi|pincette]
g: Tu n’as pas abandonné tes amis. Tu les as protégés. Pendant cent ans !
d: Et ça n’a servi à rien. Il les a touchés quand même.
g: Parce que tu étais tout seul.
? Que dire à Pincette ?
> « Tu aurais dû le dire »
[nuit|moi|pincette]
d: Je sais. Mais on me croyait solide. Et quand on est solide, on ne se plaint pas.
g: Tu râles du matin au soir !
d: Oui. Sur tout, sauf sur ça. C’était un indice.
> « Moi non plus, je n’ose pas toujours »
[nuit|moi|pincette]
d: Toi ? Tu te bats contre des chevaliers !
g: Les chevaliers, c’est facile. Dire « ça ne va pas », c’est bien plus dur.
d: … Oui. C’est exactement ça.
<
[nuit|chouettoile1||brouillard]
g!: LE BROUILLARD ! TOUT le brouillard ! Il rentre à la maison !
[nuit|||soir brouillard] Et cette fois, il est grand comme le ciel.

# Bonne nuit, Pincette
[nuit|moi|pincette|brouillard]
d: Prends La Coquille et sauve-toi. Je vais l’emmener loin. Encore une fois.
g: Non.
d: {n}…
g: J’ai dit non. Regarde la mer.
---
[mer|rouille+g_bourrasque+g_hippolyte+g_racine+g_kangowatt+g_granit+g_flambine||soir lanternes] Sept lanternes sur la mer.
---
[violet||pincette|zoom]
d: Vous êtes venus ? Mais… c’est à cause de moi que vous avez tout oublié !
[nuit|rouille+g_flambine]
1: Tu nous as protégés cent ans. Et moi, pendant ce temps, j’attaquais un rideau.
2: Ta soupe refroidit.
---
[nuit||g_hippolyte]
d: Je suis furieuse. Vous auriez pu ÉCRIRE.
[nuit|g_racine]
g: Ton arbre a bien poussé, petit. Il penche. Il te ressemble.
[nuit||g_kangowatt]
d: Donc, mes bocaux n’étaient PAS ratés ! Je le note !
[nuit|g_bourrasque]
g: C’est toi qui m’avais appris la chanson. Pas l’inverse.
---
[nuit|moi|pincette|brouillard] Le brouillard gronde. Il est tout près.
g: Il manque la fin de la promesse. La huitième ligne. C’est la tienne.
d: Je l’ai oubliée.
g: Non. Tu n’as jamais osé la dire.
[noir||pincette|zoom]
d: « Et si l’un ne dort pas… il le dit. » … Je n’y arrive plus. J’ai besoin de vous.
---
[nuit|rouille+g_bourrasque+g_hippolyte+g_racine+g_kangowatt+g_granit+g_flambine]
x!: « ET ON EST LÀ ! »
---
[nuit|moi|g_kangowatt|brouillard]
d: Un cauchemar, ça se met en bocal. Cent mille, ça se PARTAGE !
g: Chacun en prend un petit bout !
[violet|rouille]
g: Une épée en GELÉE ? C’est tout ? C’était ÇA ? Ha !
[jaune||g_granit]
d: Le mien descend tout seul. FIOUUU !
---
[nuit] Partagé entre amis, le plus grand cauchemar du monde n’était plus qu’une petite brume du matin.
[nuit|moi|pincette]
d: Et maintenant ?
g: Maintenant, tu dors.
d: Je ne suis pas fati… AAAAH… gué. J’ai cent ans d’entraînement. Vous ne m’aurez pas comme ça.
? Juste avant la berceuse, {n}…
> lui fait un câlin
[nuit|moi|pincette] Dix pattes d’un coup.
g: Bonne nuit, vieux grognon.
d: Lâche-moi. … Pas tout de suite.
> lui raconte une histoire
[nuit|moi|pincette] « Il était une fois un crabe… »
g: … qui avait un bateau, et aucune envie de ramer.
d: Je la connais. À la fin, il trouve une capitaine.
<
[nuit|g_bourrasque]
g: Berceuse en crabe mineur. Tout le monde en place. Et un, et deux…

# Le lendemain matin
[nuit||pincettedort] Pincette a dormi trois jours et trois nuits.
* RRRON
[nuit|moi|dodolune1]
g: Il ronfle toujours aussi fort.
d: Oui. Mais regarde : plus un seul nuage.
---
[plage|moi|pincette] À la maison, le boulanger fait du pain. Le phare éclaire la mer.
d: Le facteur m’a dit bonjour. Par mon NOM. C’est très gênant.
g: Il va falloir t’habituer.
[cabine] Et dans la lanterne, la huitième vitre s’est allumée : la lune.
* TING
---
[papier] La promesse des huit gardiens
% Si l’un de nous se perd, sept lanternes sur la mer.
% Si l’un de nous a peur, sept épaules et un cœur.
% Si l’un de nous s’endort, sept amis veillent dehors.
% Et si l’un ne dort pas… il le dit. Et on est là.
---
[mer|moi|pincette]
g: Huit îles, huit gardiens… Il faut bien que quelqu’un leur rende visite.
d: La Coquille n’avance que si quelqu’un bouge, je te rappelle.
g: Je sais. {1b?Tu prends la barre ?|Cap à gauche !}
d: {1b?ENFIN. Attention, on va un peu tourner en rond.|L’AUTRE gauche, capitaine.}
---
[large] Fin. (Enfin, jusqu’à la prochaine aventure.)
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
