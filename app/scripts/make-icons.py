#!/usr/bin/env python3
"""Zukko belgisidan Android va iOS ikonka hamda splash rasmlarini yaratadi.
Ishlatish (repo ildizidan):  python3 app/scripts/make-icons.py
Kerak: rsvg-convert, Pillow. Manba: assets/zukko-school-app-icon.svg."""
import glob, os, subprocess, tempfile
from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
SVG = os.path.join(ROOT, 'assets', 'zukko-school-app-icon.svg')
RES = os.path.join(ROOT, 'app', 'android', 'app', 'src', 'main', 'res')
IOS = os.path.join(ROOT, 'app', 'ios', 'App', 'App', 'Assets.xcassets')
BG = (3, 8, 10, 255)

def render(size):
    with tempfile.NamedTemporaryFile(suffix='.png', delete=False) as f:
        p = f.name
    subprocess.check_call(['rsvg-convert', '-w', str(size), '-h', str(size), SVG, '-o', p])
    im = Image.open(p).convert('RGBA'); os.unlink(p); return im

big = render(1024)
big.convert('RGB').save(os.path.join(IOS, 'AppIcon.appiconset', 'AppIcon-512@2x.png'))

legacy = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}
adaptive = {'mdpi': 108, 'hdpi': 162, 'xhdpi': 216, 'xxhdpi': 324, 'xxxhdpi': 432}
for d, s in legacy.items():
    sq = big.resize((s, s), Image.LANCZOS)
    sq.save(os.path.join(RES, f'mipmap-{d}', 'ic_launcher.png'))
    m = Image.new('L', (s, s), 0); ImageDraw.Draw(m).ellipse((0, 0, s - 1, s - 1), fill=255)
    r = Image.new('RGBA', (s, s), (0, 0, 0, 0)); r.paste(sq, (0, 0), m)
    r.save(os.path.join(RES, f'mipmap-{d}', 'ic_launcher_round.png'))
for d, s in adaptive.items():
    inner = int(s * 0.62)
    fg = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    fg.paste(big.resize((inner, inner), Image.LANCZOS), ((s - inner) // 2, (s - inner) // 2))
    fg.save(os.path.join(RES, f'mipmap-{d}', 'ic_launcher_foreground.png'))

def splash(path, logo_ratio=0.28):
    w, h = Image.open(path).size
    im = Image.new('RGBA', (w, h), BG); L = int(min(w, h) * logo_ratio)
    im.paste(big.resize((L, L), Image.LANCZOS), ((w - L) // 2, (h - L) // 2))
    im.convert('RGB').save(path)
for p in glob.glob(os.path.join(RES, '**', 'splash.png'), recursive=True) + glob.glob(os.path.join(IOS, 'Splash.imageset', '*.png')):
    splash(p)
print('ikonka va splash yangilandi')
