"""Draw every Life Town tap area on top of its scene picture, so a person (or an AI) can SEE
whether the fridge hotspot is on the painted fridge, the bed zone on the painted bed, and so on.

    python life_town_scene_grid.py            # all places  -> life_town_grid/<place>.png
    python life_town_scene_grid.py home bakery

Run it after changing a scene picture or any x/y/w/h in dist/life-town-data.js or
dist/life-town-play-data.js, then open the PNGs. Colours:
  red = hotspot (tap / container)   blue = machine ("prop"; dashed = drawn in code, solid = painted)
  green = zone (bed, table, sky…)   purple = secret   orange = hide-and-seek spot   black dot = job customer
The layout data is read through node, so the PNGs always show the real data.
"""
import json
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"
OUT = ROOT / "life_town_grid"

DUMP = r"""
import { townLocations } from './dist/life-town-data.js';
import { hideSpots, townJobs } from './dist/life-town-play-data.js';
import { sceneSVG } from './dist/life-town-art.js';
const out = townLocations.map((l) => ({
  id: l.id,
  image: (sceneSVG(l.id).match(/href="([^"]+)"/) || [])[1] || null,
  hotspots: l.hotspots, props: l.props || [], secrets: l.secrets || [],
  zones: Object.entries(l.zones).map(([id, z]) => ({ id, ...z })),
  hide: hideSpots[l.id] || [], spot: townJobs.find((j) => j.loc === l.id)?.spot || null,
  seed: l.seed,
}));
console.log(JSON.stringify(out));
"""


def font(size):
    for name in ("arial.ttf", "DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def scene(image_path):
    im = Image.open(image_path).convert("RGB")
    # the game shows the picture with preserveAspectRatio="xMidYMid slice" in a 16:9 box
    s = max(1600 / im.width, 900 / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)))
    left, top = (im.width - 1600) // 2, (im.height - 900) // 2
    return im.crop((left, top, left + 1600, top + 900))


def box(draw, r, colour, label, dashed=False, f=None):
    x0, y0 = r["x"] * 16, r["y"] * 9
    x1, y1 = x0 + r["w"] * 16, y0 + r["h"] * 9
    if dashed:
        for i in range(int(x0), int(x1), 14):
            draw.line([(i, y0), (min(i + 7, x1), y0)], fill=colour, width=4)
            draw.line([(i, y1), (min(i + 7, x1), y1)], fill=colour, width=4)
        for i in range(int(y0), int(y1), 14):
            draw.line([(x0, i), (x0, min(i + 7, y1))], fill=colour, width=4)
            draw.line([(x1, i), (x1, min(i + 7, y1))], fill=colour, width=4)
    else:
        draw.rectangle([x0, y0, x1, y1], outline=colour, width=4)
    tw = draw.textlength(label, font=f)
    draw.rectangle([x0, y0, x0 + tw + 8, y0 + 26], fill=colour)
    draw.text((x0 + 4, y0 + 2), label, fill="white", font=f)


def main(only):
    data = json.loads(subprocess.run(["node", "--input-type=module", "-e", DUMP], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", check=True).stdout)
    OUT.mkdir(exist_ok=True)
    f, small = font(20), font(16)
    for loc in data:
        if only and loc["id"] not in only:
            continue
        if not loc["image"]:
            print(f"{loc['id']}: no picture (drawn scene), skipped")
            continue
        im = scene(DIST / loc["image"])
        d = ImageDraw.Draw(im, "RGBA")
        for i in range(0, 101, 10):
            d.line([(i * 16, 0), (i * 16, 900)], fill=(255, 255, 255, 90), width=1)
            d.line([(0, i * 9), (1600, i * 9)], fill=(255, 255, 255, 90), width=1)
            d.text((i * 16 + 2, 2), str(i), fill="white", font=small)
            d.text((2, i * 9 + 2), str(i), fill="white", font=small)
        for z in loc["zones"]:
            box(d, z, (30, 160, 60), f"zone {z['id']}", f=f)
        for h in loc["hide"]:
            box(d, h, (240, 140, 0), f"hide {h['id']}", dashed=True, f=small)
        for s in loc["secrets"]:
            box(d, s, (140, 60, 200), f"secret {s['id']}", f=small)
        for h in loc["hotspots"]:
            box(d, h, (220, 40, 40), f"{h['id']} · {h['vi']}", f=f)
        for p in loc["props"]:
            box(d, p, (30, 90, 220), f"{p['id']} ({'painted' if p.get('painted') else 'drawn'})", dashed=not p.get("painted"), f=f)
        if loc["spot"]:
            x, y = loc["spot"]["x"] * 16, loc["spot"]["y"] * 9
            d.ellipse([x - 9, y - 9, x + 9, y + 9], fill="black")
            d.text((x + 12, y - 22), "job customer", fill="black", font=f)
        for s in loc["seed"]:
            x, y = s["x"] * 16, s["y"] * 9
            d.ellipse([x - 5, y - 5, x + 5, y + 5], fill=(255, 255, 255))
            d.text((x + 7, y - 9), s.get("char") or s.get("ref"), fill="white", font=small)
        out = OUT / f"{loc['id']}.png"
        im.save(out)
        print(out)


if __name__ == "__main__":
    main(set(sys.argv[1:]))
