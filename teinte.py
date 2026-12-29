# python3 teinte.py nom de-a:vers[:x,y,rx,ry] ...  : version brillante nomb, teintes OKLab de-a tournées vers une autre, ombres gardées (ellipse sur 512 facultative)
import sys
import numpy as np
from PIL import Image

A = np.array([[.4122214708, .5363325363, .0514459929], [.2119034982, .6806995451, .1073969566], [.0883024619, .2817188376, .6299787005]])
B = np.array([[.2104542553, .793617785, -.0040720468], [1.9779984951, -2.428592205, .4505937099], [.0259040371, .7827717662, -.808675766]])
im = np.asarray(Image.open(f'img/{sys.argv[1]}.webp').convert('RGBA')).astype(float)
x = im[..., :3] / 255
lab = np.cbrt(np.where(x > .04045, ((x + .055) / 1.055) ** 2.4, x / 12.92) @ A.T) @ B.T
L, C, H = lab[..., 0], np.hypot(lab[..., 1], lab[..., 2]), np.degrees(np.arctan2(lab[..., 2], lab[..., 1])) % 360
o = lab.copy()
for t in sys.argv[2:]:
    p = t.split(':'); a, b = map(float, p[0].split('-')); v = float(p[1])
    e, l = (H - a) % 360, (b - a) % 360
    m = np.clip(np.minimum(e, l - e) / 8, 0, 1) * np.clip((C - .05) / .05, 0, 1)
    if len(p) > 2:
        cx, cy, rx, ry = map(float, p[2].split(','))
        yy, xx = np.mgrid[:im.shape[0], :im.shape[1]] * 512 / im.shape[0]
        m *= np.clip((1 - np.hypot((xx - cx) / rx, (yy - cy) / ry)) * 25, 0, 1)
    h = np.radians(v + (e - l / 2) * .35)
    n = np.stack([L, C * np.cos(h), C * np.sin(h)], -1)
    o = o * (1 - m[..., None]) + n * m[..., None]
r = (o @ np.linalg.inv(B).T) ** 3 @ np.linalg.inv(A).T
r = np.where(r > .0031308, 1.055 * np.maximum(r, 1e-9) ** (1 / 2.4) - .055, r * 12.92)
im[..., :3] = np.clip(r, 0, 1) * 255
Image.fromarray(im.round().astype('uint8'), 'RGBA').save(f'img/{sys.argv[1]}b.webp', quality=88)
