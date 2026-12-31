"""Mum's fairy picture: the family's painted portrait, untouched in the face, with a lilac dress, wings and a crown painted round it.
Run from the repo root: python tools/sky-art/mom_fairy.py"""
import base64, io, math, random
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
from playwright.sync_api import sync_playwright

K = 5
im = Image.open('dist/assets/family-stickers/mom.webp').convert('RGB')
W, H = im.size
a = np.asarray(im).astype(float)
# cut out: whatever is white and reachable from the border goes
white = a.min(2) > 205
lab, _ = nd.label(white)
edge = set(lab[0]) | set(lab[-1]) | set(lab[:, -1]) | set(lab[:, 0])
keep = ~np.isin(lab, [i for i in edge if i])
lab, n = nd.label(keep)
keep = nd.binary_fill_holes(lab == 1 + np.argmax(nd.sum(keep, lab, range(1, n + 1))))
r, g, b = a[..., 0], a[..., 1], a[..., 2]
yy, xx = np.mgrid[:H, :W]
cloud = (r > 215) & (g > 165) & (b < 185) & (r - b > 70) & (yy > 212)
lab, n = nd.label(nd.binary_closing(cloud, iterations=2))
cloud = nd.binary_fill_holes(lab == 1 + np.argmax(nd.sum(cloud, lab, range(1, n + 1))))
cloud = nd.binary_dilation(cloud, iterations=2)
keep |= cloud
# blue T-shirt -> lilac silk
t = np.clip((b - r - 25) / 45, 0, 1) * (yy > 165)
lum = np.clip((.3 * r + .59 * g + .11 * b) / 150, 0, 1)[..., None]
silk = np.array([112, 72, 176.]) * (1 - lum) + np.array([226, 200, 255.]) * lum
a = a * (1 - t[..., None]) + silk * t[..., None]

def png(rgb, mask, soft=.55):
    c = Image.fromarray(np.clip(rgb, 0, 255).astype('uint8')).resize((W * K, H * K), 1).filter(ImageFilter.UnsharpMask(5, 70, 2))
    m = Image.fromarray((mask * 255).astype('uint8')).resize((W * K, H * K), 3).filter(ImageFilter.GaussianBlur(K * soft))
    m = m.point(lambda v: max(0, min(255, int((v - 118) * 5))))
    c.putalpha(m); q = io.BytesIO(); c.save(q, 'PNG'); return 'data:image/png;base64,' + base64.b64encode(q.getvalue()).decode()

body, label = png(a, keep), png(a, cloud)
rnd = random.Random(7)
def spark(x, y, s, o=1): return f'<path transform="translate({x:.1f} {y:.1f}) scale({s})" opacity="{o}" fill="#fff" d="M0-6Q.7-.7 6 0Q.7.7 0 6Q-.7.7-6 0Q-.7-.7 0-6Z"/>'
def star(x, y, s, rot=0):
    p = ' '.join(f'{math.sin(i*math.pi/5)*(1 if i%2==0 else .5):.3f},{-math.cos(i*math.pi/5)*(1 if i%2==0 else .5):.3f}' for i in range(10))
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({s})"><polygon points="{p}" fill="url(#gold)" stroke="#a8640f" stroke-width=".16" stroke-linejoin="round"/><polygon points="{p}" transform="translate(-.08 -.12) scale(.6)" fill="#fff3b8" opacity=".75"/></g>'
UP = 'M6 6C-6-34-4-92 40-116C78-136 124-124 128-88C131-60 112-46 104-32C92-8 50 10 6 6Z'
LO = 'M6 2C40-4 92 2 104 30C113 54 96 84 70 82C40 80 14 40 6 2Z'
veins = 'M8 2C16-40 34-84 66-104M8 2C30-34 66-72 112-88M8 4C40-16 76-34 106-40'
curls = 'M60-96c14-10 34-6 34 8c0 10-14 12-17 4M100-58c10-8 20-16 16-26c-4-8-14-4-12 4M40-60c10-14 24-16 28-8c3 7-6 11-10 6'
def wing(): 
    s = ''.join(spark(rnd.uniform(24, 108), rnd.uniform(-104, -30), rnd.uniform(.25, .8), .95) for _ in range(13)) + ''.join(spark(rnd.uniform(34, 92), rnd.uniform(16, 62), rnd.uniform(.25, .65), .95) for _ in range(8))
    return f'''<g><path d="{LO}" fill="url(#w2)"/><path d="{LO}" fill="url(#sheen)"/><path d="M10 6C40 18 66 40 76 74M10 6C46 10 78 24 98 48" class="v"/><path d="M58 54c8 10 24 8 24-2c0-8-12-9-13-2" class="v"/><path d="{LO}" class="rim"/>
    <path d="{UP}" fill="url(#w1)"/><path d="{UP}" fill="url(#sheen)"/><path d="{veins}" class="v"/><path d="{curls}" class="v"/><path d="{UP}" class="rim"/>{s}</g>'''
DRESS = 'M14 178C2 182-7 198-9 220C-11 238-6 250 6 254L166 254C172 236 174 214 168 200C164 190 150 184 140 184L90 176Z'
def frill(n, rad, w, h, fill, lo, hi):  # silk petals fanned behind the shoulders and under the name cloud
    q = ''
    for i in sorted(range(n), key=lambda i: -abs(i - (n - 1) / 2)):
        t = lo + (hi - lo) * i / (n - 1)
        P = f'M0 0C{-w*.7} {h*.3} {-w*1.5} {h*.86} {-w*.45} {h*.95}Q{-w*.15} {h*.96} 0 {h}Q{w*.15} {h*.96} {w*.45} {h*.95}C{w*1.5} {h*.86} {w*.7} {h*.3} 0 0Z'
        q += f'<g transform="translate(89 200) rotate({-t}) translate(0 {rad}) scale(1 1)"><path d="{P}" fill="url(#{fill})"/><path d="M0 8V{h*.8}M{-w*.3} {h*.25}Q{-w*.42} {h*.55} {-w*.2} {h*.78}M{w*.3} {h*.25}Q{w*.42} {h*.55} {w*.2} {h*.78}" stroke="#fff" stroke-width="1.6" opacity=".45" fill="none" filter="url(#b1)"/><path d="{P}" fill="none" stroke="url(#gold)" stroke-width="1.7"/>{spark(0, h*.72, .38)}</g>'
    return q
petal = lambda c, n=5: ''.join(f'<ellipse cx="0" cy="-3.6" rx="2.7" ry="3.8" fill="{c}" stroke="#b56a9b" stroke-width=".25" transform="rotate({i*360/n})"/>' for i in range(n)) + '<circle r="1.9" fill="url(#gold)"/>'
fl = lambda x, y, s, c: f'<g transform="translate({x} {y}) scale({s})">{petal(c)}</g>'
band = 'M31 60C42 40 60 31 80 31C99 31 114 38 123 52'
lock = '<path d="M20 74C4 100-6 140-9 168C-9 180-2 187 6 187L20 160L30 90Z" fill="url(#hair)"/><path d="M20 74C4 100-6 140-9 168C-9 180-2 187 6 187" fill="none" stroke="#1d110c" stroke-width="1.4"/><path d="M8 104C1 126-3 150-3 172M14 100C6 124 2 150 3 180" stroke="#a9744e" stroke-width="1.3" fill="none" opacity=".55"/>'
crown = f'''<g filter="url(#drop)"><path d="M36 53Q43 40 47 31Q53 34 57 38Q62 24 67 17Q74 25 79 30M121 48Q114 38 111 29Q106 32 102 36Q98 23 93 16Q86 24 79 30" class="wire"/>
<path d="M61 37q6-9 6-14q5 7 6 12M99 35q-5-8-6-13q-5 6-7 12" class="wire thin"/>
<path d="{band}" stroke="#a8640f" stroke-width="5.2" fill="none" stroke-linecap="round"/><path d="{band}" stroke="url(#gold)" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="{band}" stroke="#fff6c4" stroke-width="1" fill="none" transform="translate(0 -1.1)" opacity=".85"/>
{star(80,14,11,-3)}<circle cx="80" cy="14.4" r="2.9" fill="url(#gem)" stroke="#8b2f6e" stroke-width=".4"/>{star(47,30,4.6,-24)}{star(111,28,4.6,22)}
<circle cx="67" cy="16" r="2.5" fill="url(#pearl)"/><circle cx="93" cy="15" r="2.5" fill="url(#pearl)"/><path d="M80 25.500l3.600 5-3.600 5-3.600-5z" fill="url(#gem2)" stroke="#4a4aa5" stroke-width=".4"/>
{''.join(f'<circle cx="{x}" cy="{y}" r="1.35" fill="url(#pearl)"/>' for x,y in [(41,47),(50,39.5),(60,34.5),(70,32),(90,31.8),(100,34),(109,38.5),(117,45)])}</g>'''
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-66 -26 316 356" width="948" height="1068"><defs>
<linearGradient id="gold" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#fff0a3"/><stop offset=".45" stop-color="#ffc93e"/><stop offset="1" stop-color="#d98a16"/></linearGradient>
<linearGradient id="silk" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#f3e6ff"/><stop offset=".5" stop-color="#cfaef7"/><stop offset="1" stop-color="#9a72db"/></linearGradient>
<linearGradient id="w1" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#d9c4ff"/><stop offset=".35" stop-color="#9fd0ff"/><stop offset=".65" stop-color="#a5f0ee"/><stop offset="1" stop-color="#8fb4ff"/></linearGradient>
<linearGradient id="w2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset=".55" stop-color="#cdb5ff"/><stop offset="1" stop-color="#ffc4ec"/></linearGradient>
<radialGradient id="sheen" cx=".6" cy=".35" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="pearl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fdeef6"/><stop offset="1" stop-color="#d9b6d3"/></radialGradient>
<radialGradient id="gem" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe3f4"/><stop offset=".5" stop-color="#ff7fc0"/><stop offset="1" stop-color="#c93a8b"/></radialGradient>
<linearGradient id="gem2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f4ff"/><stop offset=".5" stop-color="#8fb6ff"/><stop offset="1" stop-color="#6a5fe0"/></linearGradient>
<linearGradient id="silk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f6be0"/><stop offset="1" stop-color="#a9b4ff"/></linearGradient><linearGradient id="hair" gradientUnits="userSpaceOnUse" x1="-9" y1="0" x2="20" y2="0"><stop offset="0" stop-color="#4a2c1d"/><stop offset=".4" stop-color="#7a4e34"/><stop offset=".55" stop-color="#6b432c"/><stop offset="1" stop-color="#6b432c" stop-opacity="0"/></linearGradient>
<filter id="b1"><feGaussianBlur stdDeviation="1"/></filter><filter id="drop" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.3" flood-color="#2d160c" flood-opacity=".5"/></filter>
<filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#fff" flood-opacity=".8"/></filter>
</defs><style>.v{{fill:none;stroke:#fff;stroke-width:1.5;stroke-linecap:round;opacity:.85}}.rim{{fill:none;stroke:url(#gold);stroke-width:2.6;stroke-linejoin:round}}.wire{{fill:none;stroke:#dd9a22;stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}}.thin{{stroke-width:1.2;stroke:#f3bd4a}}</style>
<g filter="url(#glow)"><g transform="translate(118 158)">{wing()}</g><g transform="translate(62 158) scale(-1 1)">{wing()}</g></g>
<g filter="url(#drop)">{frill(9, 26, 25, 96, 'silk2', -88, 88)}</g><g filter="url(#drop)">{frill(8, 22, 22, 84, 'silk', -80, 80)}</g><path d="{DRESS}" fill="#a883e0" stroke="#5e3d9c" stroke-width="1"/>
<image href="{body}" width="{W}" height="{H}"/>
{lock}<image href="{label}" width="{W}" height="{H}"/>
{crown}{fl(136,66,1.5,'#ffb3d9')}{fl(145,79,1.15,'#fff')}{fl(129,56,.95,'#d9c2ff')}
{spark(4,34,1.1)}{spark(158,22,1.3)}{spark(28,14,.7)}</svg>'''
with sync_playwright() as p:
    br = p.chromium.launch(channel='msedge'); pg = br.new_page(viewport={'width': 948, 'height': 1068})
    pg.set_content('<style>body{margin:0}</style>' + svg); pg.wait_for_timeout(500)
    raw = pg.screenshot(omit_background=True)
    br.close()
out = Image.open(io.BytesIO(raw)).convert('RGBA'); out = out.crop(out.getbbox()); out.thumbnail((760, 900), 1)
out.save('dist/assets/sky/mom_fairy.webp', quality=90, method=6); print(out.size)
