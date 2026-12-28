# python3 decoupe.py planche.png colonnes rangées sortie nom1 nom2...  (cases séparées par des bandes blanches)
import sys
import numpy as np
from PIL import Image

f, c, r, sortie, noms = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5:]
im = Image.open(f).convert('RGB')
a = np.asarray(im).astype(int).min(-1)

def bords(blanc, n):
    # Limites des cases : bande blanche la plus proche de chaque séparation attendue, et marges blanches
    t, b = len(blanc), blanc > .85
    pos = [0, *[round(t * i / n) for i in range(1, n)], t]
    out = []
    for i, p in enumerate(pos):
        q = [x for x in range(max(p - t // 14, 0), min(p + t // 14, t)) if b[x]]
        out.append((min(q), max(q) + 1) if q else (p, p))
    return [(out[i][1] + 7 * (out[i][1] > 0), out[i + 1][0] - 3 * (out[i + 1][0] < t)) for i in range(n)]

ys = bords((a > 236).mean(1), r)
for i, nom in enumerate(noms):
    y0, y1 = ys[i // c]
    x0, x1 = bords((a[y0:y1] > 236).mean(0), c)[i % c]
    x = im.crop((x0, y0, x1, y1)); x.save(f'{sortie}/{nom}.webp', quality=86); print(nom, x.size)
