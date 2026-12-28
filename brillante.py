# python3 brillante.py 170 nom1 nom2...  : version brillante, couleurs décalées de 170 degrés, peau inchangée
# python3 brillante.py or nom1 nom2...   : pareil, mais les bleus et les gris deviennent dorés
# python3 brillante.py f22 nom1 nom2...  : seuls les bleus et les violets changent, vers la teinte 22
# python3 brillante.py 60-170:265 nom1...  : seules les teintes vives de 60 à 170 changent, vers la teinte 265
import sys
import numpy as np
from PIL import Image

dore = sys.argv[1] == 'or'
seul = sys.argv[1][0] == 'f'
plage = ':' in sys.argv[1]
if plage: a1, a2 = map(int, sys.argv[1].split(':')[0].split('-'))
dec = 170 if dore else int(sys.argv[1].split(':')[-1].strip('f'))
for n in sys.argv[2:]:
    im = Image.open(f'img/{n}.webp').convert('RGBA')
    h, s, v = [np.asarray(c).astype(float) for c in im.convert('RGB').convert('HSV').split()]
    d = h * 360 / 255
    froid = (d > 170) & (d < 330)
    h2, s2, v2 = (d + dec) % 360, np.where(froid, np.minimum(s * 1.5 + 25, 235), s), np.where(froid, np.minimum(v * 1.18 + 8, 255), v)
    if dore:
        f = (d > 165) & (d < 325) | (s < 40)
        h2 = np.where(f, 30 + v * .07, h2); s2 = np.where(f, np.clip(215 - v * .35, 90, 215), s2); v2 = np.where(f, np.minimum(v * 1.4 + 6, 255), v2)
    peau = np.clip(np.minimum((d - 8) / 8, (62 - d) / 8), 0, 1) * (1 - .7 * (dore & (s < 40)))
    if seul: h2, s2, v2, peau = (dec + (d - 225) * .25) % 360, np.minimum(s * 1.05, 225), np.minimum(v * 1.1 + 6, 255), 1 - np.clip(np.minimum((d - 160) / 12, (335 - d) / 25), 0, 1)
    if plage:
        e = (d - a1) % 360; l = (a2 - a1) % 360; feu = a1 > a2 and a2 > 60
        jaune = np.clip((d - 22) / 30, 0, 1) * (d < 90) * feu
        h2 = (dec - 22 * jaune if feu else dec + (e - l / 2) * .25) % 360
        s2, v2 = np.minimum(s * 1.02, 225) * (1 - .72 * jaune), np.minimum(v * 1.12 + 8, 255)
        vert = (d > 58) & (d < 185)
        peau = 1 - np.clip(np.minimum(e / 6, (l - e) / 6), 0, 1) * np.clip((s - np.where(vert, 35, 105)) / 45, 0, 1) * np.clip((v - (105 if feu else 15)) / 40, 0, 1)
    o = np.asarray(Image.merge('HSV', [Image.fromarray(x.astype('uint8')) for x in (h2 * 255 / 360, s2, v2)]).convert('RGB')).astype(float)
    a = np.asarray(im).astype(float)
    a[..., :3] = a[..., :3] * peau[..., None] + o * (1 - peau[..., None])
    Image.fromarray(a.round().astype('uint8'), 'RGBA').save(f'img/{n}b.webp', quality=88)
