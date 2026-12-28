# Ajoute des illustrations : python3 cartes.py dossier   (fichiers nommés piquoti1.png, ile_feu.jpg, booster.webp…)
import glob, json, os, re, sys
from PIL import Image, ImageOps

os.makedirs('cartes', exist_ok=True)
for f in glob.glob(sys.argv[1] + '/*') if len(sys.argv) > 1 else []:
    nom = os.path.splitext(os.path.basename(f))[0]
    if not (nom == 'booster' or os.path.exists(f'bd/{nom}.svg')):
        print('nom inconnu :', nom)
        continue
    taille = (560, 780) if nom == 'booster' else (720, 720)
    ImageOps.fit(Image.open(f).convert('RGB'), taille).save(f'cartes/{nom}.webp', quality=82)

noms = sorted(os.path.basename(f)[:-5] for f in glob.glob('cartes/*.webp'))
open('cartes/liste.js', 'w').write(f'const ILLUS = {json.dumps(noms)};\n')

fixes = ['./', 'index.html', 'style.css', 'data.js', 'app.js', 'manifest.webmanifest', 'cartes/liste.js']
fichiers = fixes + sorted(glob.glob('fonts/*.woff2') + glob.glob('bd/*') + glob.glob('cartes/*.webp'))
sw = open('sw.js').read()
sw = re.sub(r"iles-(\d+)", lambda m: f'iles-{int(m[1]) + 1}', sw, count=1)
sw = re.sub(r'FILES = \[.*?\];', lambda m: 'FILES = ' + json.dumps(fichiers, indent=2) + ';', sw, flags=re.S)
open('sw.js', 'w').write(sw)
print(len(noms), 'illustrations')
