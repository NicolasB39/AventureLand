# Ajoute des illustrations : python3 cartes.py dossier
# Fichiers : planche-feu.png (découpée toute seule), booster.png, ou une image seule comme piquoti1.png
import base64, glob, hashlib, io, json, os, re, sys
from PIL import Image, ImageOps, ImageStat

PLANCHES = {
    'acier': 'piquoti1 piquoti2 piquoti3 casserolin1 casserolin2 casserolin3',
    'air': 'valsouris1 valsouris2 valsouris3 plumeau1 plumeau2 plumeau3',
    'eau': 'plouffon1 plouffon2 plouffon3 poulpito1 poulpito2 poulpito3',
    'plante': 'mousseron1 mousseron2 mousseron3 cactounet1 cactounet2 cactounet3',
    'feu': 'braisette1 braisette2 braisette3 pimentin1 pimentin2 pimentin3',
    'foudre': 'boingrelot1 boingrelot2 boingrelot3 ampoulot1 ampoulot2 ampoulot3',
    'roche': 'rocaillou1 rocaillou2 rocaillou3 foncargot1 foncargot2 foncargot3',
    'lune': 'dodolune1 dodolune2 dodolune3 chouettoile1 chouettoile2 chouettoile3',
    'heros': 'gard1 gard2 gard3 gard4 pincette rouille',
    'iles1': 'ile_acier ile_air ile_eau ile_plante',
    'iles2': 'ile_feu ile_foudre ile_roche ile_lune',
    'tenues1': 'h_pirate h_sorciere h_bonnet h_fleurs h_viking h_chef',
    'tenues2': 'd_cape d_nuit d_fee d_dragon d_ballons d_fusee',
    'tenues3': 'h_fete v_soleil v_coeurs v_heros',
    'tenues4': 'v_monocle v_moustache v_clown v_plongee',
    'ultra1': 'u_acier u_air u_eau u_plante',
    'ultra2': 'u_feu u_foudre u_roche u_lune',
    'ultra3': 'u_pincette u_rouille u_gardiennes u_iles',
}


def rogner(im):
    # Enlève les bandes blanches qui restent autour d'une case (15 % au plus par côté)
    g = im.convert('L')
    w, h = g.size
    ligne = lambda box: ImageStat.Stat(g.crop(box))
    blanc = lambda s: s.mean[0] > 236 and s.stddev[0] < 22
    x0, y0, x1, y1 = 0, 0, w, h
    while x0 < w * .15 and any(blanc(ligne((x, 0, x + 1, h))) for x in range(x0, x0 + 6)): x0 += 1
    while x1 > w * .85 and any(blanc(ligne((x - 1, 0, x, h))) for x in range(x1 - 5, x1 + 1)): x1 -= 1
    while y0 < h * .15 and any(blanc(ligne((0, y, w, y + 1))) for y in range(y0, y0 + 6)): y0 += 1
    while y1 > h * .85 and any(blanc(ligne((0, y - 1, w, y))) for y in range(y1 - 5, y1 + 1)): y1 -= 1
    m = round(w * .008)
    return im.crop((x0 + m, y0 + m, x1 - m, y1 - m))


def garder(im, nom, taille):
    ImageOps.fit(im, taille).save(f'cartes/{nom}.webp', quality=84)


os.makedirs('cartes', exist_ok=True)
for f in glob.glob(sys.argv[1] + '/*') if len(sys.argv) > 1 else []:
    nom = os.path.splitext(os.path.basename(f))[0]
    if nom.startswith('planche-') and nom[8:] in PLANCHES:
        im, ids = Image.open(f).convert('RGB'), PLANCHES[nom[8:]].split()
        cols = len(ids) // 2
        w, h = im.width / cols, im.height / 2
        for i, k in enumerate(ids):
            x, y = i % cols * w, i // cols * h
            garder(rogner(im.crop((round(x), round(y), round(x + w), round(y + h)))), k, (640, 860) if k[:2] == 'u_' else (640, 640))
        continue
    if not (nom == 'booster' or os.path.exists(f'bd/{nom}.svg')):
        print('nom inconnu :', nom)
        continue
    taille = (560, 780) if nom == 'booster' else (640, 860) if nom[:2] == 'u_' else (640, 640)
    garder(Image.open(f).convert('RGB'), nom, taille)

noms = sorted(os.path.basename(f)[:-5] for f in glob.glob('cartes/*.webp'))
peints = sorted(os.path.basename(f)[:-5] for f in glob.glob('img/*.webp'))
def flou(n):
    o = io.BytesIO(); Image.open(f'img/{n}.webp').convert('RGB').resize((28, 20)).save(o, 'WEBP', quality=45)
    return 'data:image/webp;base64,' + base64.b64encode(o.getvalue()).decode()


flous = {n: flou(n) for n in peints if n.startswith(('bg_', 'carte'))}
open('cartes/liste.js', 'w').write(f'const ILLUS = {json.dumps(noms)};\nconst PEINTS = {json.dumps(peints)};\nconst FLOUS = {json.dumps(flous)};\n')

scripts = re.findall(r'<script src="([^"]+)"', open('index.html').read())
fixes = ['./', 'index.html', 'style.css', *scripts, 'manifest.webmanifest']
images = sorted(glob.glob('fonts/*.woff2') + [f for f in glob.glob('bd/*') if os.path.basename(f)[:-4] not in peints] + glob.glob('img/*') + glob.glob('cartes/*.webp'))
sw = open('sw.js').read()
sw = re.sub(r"iles-(\d+)", lambda m: f'iles-{int(m[1]) + 1}', sw, count=1)
images = [f for f in images if f not in ('bd/icon-192.png', 'bd/icon-512.png') and not (f.endswith('.svg') and os.path.basename(f)[:-4] in noms)]
marque = {f: hashlib.md5(open(f, 'rb').read()).hexdigest()[:8] for f in images}
sw = re.sub(r'FILES = \[.*?\];', lambda m: 'FILES = ' + json.dumps(fixes) + ';', sw, flags=re.S)
sw = re.sub(r'IMAGES = \{.*?\};', lambda m: 'IMAGES = ' + json.dumps(marque, indent=1) + ';', sw, flags=re.S)
open('sw.js', 'w').write(sw)
# La page des parents : ses fichiers portent leur empreinte, pour que le téléphone prenne la dernière version
empreinte = lambda f: hashlib.md5(open(os.path.join('parents', f), 'rb').read()).hexdigest()[:8]
page = open('parents/index.html').read()
page = re.sub(r'(href|src)="((?:\.\./data\.js|parents\.(?:css|js)))(?:\?v=\w+)?"', lambda m: f'{m[1]}="{m[2]}?v={empreinte(m[2])}"', page)
open('parents/index.html', 'w').write(page)
print(len(noms), 'illustrations')
