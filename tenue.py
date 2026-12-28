# python3 tenue.py dossier nom:largeur,centre,bas ...  : pose une tenue détourée dans son cadre de 220 (300 pour le dos)
import sys
from PIL import Image

for t in sys.argv[2:]:
    n, v = t.split(':')
    l, c, b = map(float, v.split(','))
    k = 512 / (300 if n[0] == 'd' else 220)
    im = Image.open(f'{sys.argv[1]}/{n}.webp').convert('RGBA')
    im = im.crop(im.getchannel('A').point(lambda x: 255 * (x > 20)).getbbox())
    im = im.resize((round(l * k), round(l * k * im.height / im.width)), Image.LANCZOS)
    o = Image.new('RGBA', (512, 512))
    o.paste(im, (round((c - l / 2) * k), round(b * k) - im.height))
    o.save(f'img/{n}.webp', quality=88)
