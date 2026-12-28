# python3 brillante.py nom1 nom2...  : version brillante (bleu -> or, rouge -> turquoise, peau inchangée)
import sys
import numpy as np
from PIL import Image

for n in sys.argv[1:]:
    im = Image.open(f'img/{n}.webp').convert('RGBA')
    h, s, v = [np.asarray(c).astype(float) for c in im.convert('RGB').convert('HSV').split()]
    d = h * 360 / 255
    peau = np.clip(np.minimum((d - 8) / 8, (62 - d) / 8), 0, 1)
    froid = (d > 170) & (d < 330)
    s2 = np.where(froid, np.minimum(s * 1.5 + 25, 235), s)
    v2 = np.where(froid, np.minimum(v * 1.18 + 8, 255), v)
    o = np.asarray(Image.merge('HSV', [Image.fromarray(x.astype('uint8')) for x in ((h + 170 * 255 / 360) % 255, s2, v2)]).convert('RGB')).astype(float)
    a = np.asarray(im).astype(float)
    a[..., :3] = a[..., :3] * peau[..., None] + o * (1 - peau[..., None])
    Image.fromarray(a.round().astype('uint8'), 'RGBA').save(f'img/{n}b.webp', quality=88)
