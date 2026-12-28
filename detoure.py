# python3 detoure.py planche.png colonnes rangées sortie nom1 nom2...  (fond magenta ou vert)
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from pymatting import estimate_alpha_cf, estimate_foreground_ml

f, c, r, sortie, noms = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5:]
a = np.asarray(Image.open(f).convert('RGB')).astype(float)
cle = np.median(np.concatenate([a[:8].reshape(-1, 3), a[-8:].reshape(-1, 3)]), axis=0)
vert = cle[1] > cle[0]

def teinte(x): return x[..., 1] - np.maximum(x[..., 0], x[..., 2]) if vert else np.minimum(x[..., 0], x[..., 2]) - x[..., 1]
def sat(x): return np.clip(teinte(x) / np.maximum(x.max(-1), 60), 0, 1)

def decoupe(a, fond):
    m, q = teinte(a) / teinte(cle), sat(a)
    loin = lambda n: ~nd.binary_dilation(fond, iterations=n)
    sur = loin(2) & (q < .12) | loin(4) & (m < .45)
    tri = np.full(m.shape, .5); tri[fond] = 0; tri[sur] = 1
    al = np.clip((estimate_alpha_cf(a / 255, tri, laplacian_kwargs={'epsilon': 1e-5}) - .05) / .88, 0, 1)
    x = estimate_foreground_ml(a / 255, al) * 255
    # Retire le reflet du fond par rapport à la couleur sûre voisine
    p = nd.gaussian_filter(sur.astype(float), 8) + 1e-6
    F = np.stack([nd.gaussian_filter(a[..., i] * sur, 8) for i in range(3)], -1) / p[..., None]
    trop = np.clip(teinte(x) - np.maximum(teinte(F), 0), 0, None) * ~sur
    if vert:  # Vert pur du fond vu à travers la dentelle ; l'émeraude et le turquoise restent
        ex = np.maximum(teinte(x), 0)
        t = (x[..., 2] - x[..., 0]) / (x.max(-1) - x.min(-1) + 1)
        w = np.clip(np.minimum((t + .8) / .22, (.58 - t) / .16), 0, 1) * np.clip(ex / 12, 0, 1)
        trop = np.maximum(trop, w * np.maximum(x[..., 1] - .5 * (x[..., 0] + x[..., 2]), 0))
    x = np.clip(x - trop[..., None] * ([0, 1, 0] if vert else [1, 0, 1]), 0, 255)
    return np.concatenate([x, al[..., None] * 255], 2).round().astype('uint8')

m = teinte(a) / teinte(cle)
fond = (m > .85) | ((sat(a) > .72) & (m > .5))
# Chaque morceau va dans la case où se trouve son centre, même s'il dépasse
lab, n = nd.label(~fond, np.ones((3, 3)))
t = nd.sum(~fond, lab, range(1, n + 1)); ctr = nd.center_of_mass(~fond, lab, range(1, n + 1))
H, W = fond.shape
case = np.array([-1] + [min(int(y / H * r), r - 1) * c + min(int(x / W * c), c - 1) if s > 25 else -1 for s, (y, x) in zip(t, ctr)])[lab]
os.makedirs(sortie, exist_ok=True)
for i, nom in enumerate(noms):
    ys, xs = np.where(case == i)
    y0, y1, x0, x1 = max(ys.min() - 8, 0), min(ys.max() + 9, H), max(xs.min() - 8, 0), min(xs.max() + 9, W)
    b, fb = a[y0:y1, x0:x1].copy(), fond[y0:y1, x0:x1].copy()
    autre = (case[y0:y1, x0:x1] != i) & ~fb; b[autre] = cle; fb |= autre
    im = Image.fromarray(decoupe(b, fb), 'RGBA')
    cote = max(im.width, im.height, round(W / c))
    o = Image.new('RGBA', (cote, cote)); o.paste(im, ((cote - im.width) // 2, cote - im.height)); o.save(f'{sortie}/{nom}.webp', quality=88)
    print(nom, im.size, cote)
