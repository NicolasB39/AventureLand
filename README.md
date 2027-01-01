# Les Gardiens des 8 îles

Jeu web installable sur iPad : ouvrir l'adresse dans Safari, puis Partager > Sur l'écran d'accueil.

Tous les 30 points, un mini booster (1 carte) ; tous les 120, un booster (6 cartes). Chaque défi réussi donne aussi son mini booster.

- `data.js` : activités, créatures, garde-robe, îles, chapitres et répliques
- `app.js` : le jeu
- `vie.js` : sons, carte vivante, compagnon, défis, coffre des doublons ; `fete.js` : la fête après une activité ; `prefere.js` : cartes préférées ; `progres.js` : carnet, blasons et records ; `gestes.js` : le modèle animé qui montre les gestes des défis ; `exos.js` : les coins étirements et musculation ; `chrono.js` : le chronomètre, les cours et le temps noté de mémoire ; `veille.js` : l’écran reste allumé pendant les activités ; `chemin.js` : le chemin de chaque chapitre et ses boss ; `ordres.js` : applique les demandes de la page parents
- `parents/` : la page des parents, pour téléphone (`…/parents/`, puis Partager > Sur l'écran d'accueil). Elle demande le dépôt privé où l'iPad copie sa partie et une clé GitHub « Contents : Read and write » sur ce seul dépôt, gardés dans le téléphone. Elle lit `gardiens.json` (écrit par l'iPad seul) et écrit ses demandes dans `parents.json` (écrit par elle seule) ; l'iPad les applique une seule fois, quand la carte des îles est affichée. `parents/sw.js` et `parents/installe.js` en font une app (icône, hors ligne). `parents/progres.js` montre le prochain booster, ses progrès et les mots lus, d'après le résumé `bilan` que l'iPad joint à sa copie (`ordres.js`)
- `bd/` : les dessins du jeu
- `cartes/` : illustrations des cartes ; pour en ajouter, `python3 cartes.py dossier` (planches `planche-feu.png` découpées toutes seules, ou images seules `piquoti1.png`)
- `sw.js` : hors ligne ; après tout changement (image, script ou style), `python3 cartes.py` met à jour la liste, le numéro de version et les empreintes `?v=` de la page parents

Essai en local : `python3 -m http.server`

Test de la sauvegarde, des demandes des parents et du hors ligne : `node tests/sauvegarde.js` (Playwright)

Test des surprises, des records, des exercices et des mises à jour : `node tests/surprises.js`

