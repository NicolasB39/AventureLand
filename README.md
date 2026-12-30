# Les Gardiens des 8 îles

Jeu web installable sur iPad : ouvrir l'adresse dans Safari, puis Partager > Sur l'écran d'accueil.

Tous les 30 points, un mini booster (1 carte) ; tous les 120, un booster (6 cartes). Chaque défi réussi donne aussi son mini booster.

- `data.js` : activités, créatures, garde-robe, îles, chapitres et répliques
- `app.js` : le jeu
- `vie.js` : sons, carte vivante, compagnon, défis, coffre des doublons ; `fete.js` : la fête après une activité ; `prefere.js` : cartes préférées ; `progres.js` : carnet, blasons et records ; `gestes.js` : le modèle animé qui montre les gestes des défis ; `exos.js` : les coins étirements et musculation ; `chrono.js` : le chronomètre, les cours et le temps noté de mémoire ; `veille.js` : l’écran reste allumé pendant les activités ; `chemin.js` : le chemin de chaque chapitre et ses boss
- `bd/` : les dessins du jeu
- `cartes/` : illustrations des cartes ; pour en ajouter, `python3 cartes.py dossier` (planches `planche-feu.png` découpées toutes seules, ou images seules `piquoti1.png`)
- `sw.js` : hors ligne ; après un changement d'image, `python3 cartes.py` met à jour la liste et le numéro de version

Essai en local : `python3 -m http.server`

