"""Create original vector illustrations for Bông's Secret Garden story."""
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "dist/assets/secret-garden"
OUT.mkdir(parents=True, exist_ok=True)

SKIES = [
    ("#ffcfb4", "#8b62b7", "#ffe995"),
    ("#b8ecff", "#f5dbff", "#fff2a4"),
    ("#9ce4f4", "#83c7dd", "#fff0ad"),
    ("#ffd8bb", "#b086cc", "#ffe88d"),
    ("#314777", "#8065aa", "#d5d3ff"),
    ("#ffd49e", "#ff9d83", "#fff5be"),
]


def flower(x, y, colour, scale=1):
    petals = "".join(
        f'<ellipse cx="{x + dx*scale}" cy="{y + dy*scale}" rx="{6*scale}" ry="{10*scale}" fill="{colour}"/>'
        for dx, dy in [(0, -9), (9, 0), (0, 9), (-9, 0), (6, -6), (-6, -6), (6, 6), (-6, 6)]
    )
    return f'<g>{petals}<circle cx="{x}" cy="{y}" r="{5*scale}" fill="#ffd761" stroke="#fff3c1" stroke-width="2"/></g>'


def character(x, y, scale, fairy=False, pose=0):
    transform = f"translate({x} {y}) scale({scale})"
    if fairy:
        return f'''<g transform="{transform}" filter="url(#softShadow)">
          <path d="M43 80q-44-40-36-2 8 25 37 16M81 80q44-40 36-2-8 25-37 16" fill="#e6f9ff" opacity=".8" stroke="#fff" stroke-width="4"/>
          <path d="M40 82q20-14 41 0l24 78q-41 20-88 0Z" fill="url(#fairyDress)" stroke="#fff0ff" stroke-width="4"/>
          <path d="M39 89 20 126m61-37 20 37" stroke="#e8b8a8" stroke-width="10" stroke-linecap="round"/>
          <circle cx="60" cy="47" r="31" fill="#f5d0b4"/>
          <path d="M28 50q-5-40 33-40 37 5 33 41l-10-19q-26 8-47-3Z" fill="#dce6f1" stroke="#fff" stroke-width="4"/>
          <path d="M36 31q-10 31 3 46m46-47q12 26 1 47" fill="none" stroke="#b7c9dc" stroke-width="10" stroke-linecap="round"/>
          <circle cx="50" cy="49" r="3.4" fill="#483b69"/><circle cx="71" cy="49" r="3.4" fill="#483b69"/>
          <path d="M52 63q9 8 18 0" fill="none" stroke="#a75e77" stroke-width="3" stroke-linecap="round"/>
          <path d="M22 125h80" stroke="#dfc6ed" stroke-width="7" stroke-linecap="round"/>
          <path d="M92 78 119 34" stroke="#9a6c40" stroke-width="5" stroke-linecap="round"/><path d="m119 26 5 10-10 0Z" fill="#fff5a8" stroke="#fff" stroke-width="3"/>
          <path d="M43 159v20m35-20v20" stroke="#efd0b9" stroke-width="9" stroke-linecap="round"/><path d="M35 180h18m17 0h19" stroke="#6b548e" stroke-width="8" stroke-linecap="round"/>
          <circle cx="31" cy="60" r="3" fill="#d985af"/><circle cx="88" cy="60" r="3" fill="#d985af"/>
        </g>'''
    hand = "M25 109q-24-4-23-23" if pose % 2 == 0 else "M25 109q-21 12-27 1"
    return f'''<g transform="{transform}" filter="url(#softShadow)">
      <path d="M31 72q-16-29-9-48 29-10 51 4 24 16 7 50Z" fill="#4d2f41"/>
      <circle cx="53" cy="43" r="30" fill="#f3c8a7"/>
      <path d="M24 45q-7-39 31-43 37 3 30 45L72 28 45 25Z" fill="#55374a"/>
      <circle cx="43" cy="45" r="3.5" fill="#3f3855"/><circle cx="64" cy="45" r="3.5" fill="#3f3855"/>
      <path d="M47 58q8 7 16 0" fill="none" stroke="#a95e70" stroke-width="3" stroke-linecap="round"/>
      <path d="M37 75q17-10 34 0l20 59q-37 17-75 0Z" fill="url(#bongDress)" stroke="#fff4da" stroke-width="4"/>
      <path d="M33 82 24 109m48-27 11 28" stroke="#f1c4a4" stroke-width="9" stroke-linecap="round"/>
      <path d="M24 109q-17 2-18-12m77 13q18-12 17-26" fill="none" stroke="#f1c4a4" stroke-width="8" stroke-linecap="round"/>
      <path d="M43 135v38m26-38v38" stroke="#f1c7aa" stroke-width="9" stroke-linecap="round"/><path d="M35 176h18m11 0h18" stroke="#785b9b" stroke-width="8" stroke-linecap="round"/>
      <path d="M36 77q17 11 36 0" fill="none" stroke="#ffe493" stroke-width="4"/>
      <path d="M44 12q9-8 18 0" fill="none" stroke="#fff0a8" stroke-width="5" stroke-linecap="round"/>
    </g>'''


def illustration(number):
    sky1, sky2, sun = SKIES[number - 1]
    starfield = "" if number not in (5, 6) else ''.join(
        f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff9cf" opacity=".85"/>'
        for x, y, r in [(76, 91, 3), (180, 136, 2), (804, 90, 3), (875, 178, 2), (716, 121, 2), (533, 74, 2)]
    )
    sunshape = (
        '<path d="M748 94a50 50 0 1 0 66 70 40 40 0 0 1-66-70Z" fill="#f9edba" opacity=".96"/>'
        if number == 5 else
        '<circle cx="777" cy="135" r="49" fill="#fff3a1" opacity=".95"/><circle cx="777" cy="135" r="66" fill="#ffeaa0" opacity=".23"/>'
    )
    gate = '''<g filter="url(#softShadow)">
      <path d="M248 438V300q0-108 115-108t115 108v138Z" fill="#ad7db5" stroke="#fff0d5" stroke-width="12"/>
      <path d="M281 438V305q0-77 82-77t82 77v133Z" fill="#54618b" stroke="#e8c9e8" stroke-width="7"/>
      <path d="M292 438V311q0-63 71-63t71 63v127Z" fill="#423a67"/>
      <path d="M318 438V315q0-42 45-42t45 42v123" fill="none" stroke="#f7c99d" stroke-width="8"/>
      <path d="M245 302q45-72 90-5m55-1q35-72 84-4M253 352q-35-12-46-44m256 52q36-19 45-49" fill="none" stroke="#387a64" stroke-width="15" stroke-linecap="round"/>
      <g fill="#65b77d"><ellipse cx="230" cy="290" rx="18" ry="9" transform="rotate(-25 230 290)"/><ellipse cx="276" cy="270" rx="17" ry="8" transform="rotate(30 276 270)"/><ellipse cx="447" cy="269" rx="19" ry="9" transform="rotate(-35 447 269)"/><ellipse cx="492" cy="310" rx="18" ry="8" transform="rotate(35 492 310)"/></g>
    </g>'''
    path = '<path d="M480 820C470 730 373 695 404 615c30-76 160-77 99-158-32-43-79-41-92-83" fill="none" stroke="#ffe3a0" stroke-width="95" stroke-linecap="round"/><path d="M480 820C470 730 373 695 404 615c30-76 160-77 99-158-32-43-79-41-92-83" fill="none" stroke="#fff3c7" stroke-width="5" stroke-dasharray="2 20" opacity=".7"/>'
    water = ''
    if number in (5, 6):
        water = '''<g filter="url(#softShadow)"><ellipse cx="704" cy="585" rx="132" ry="42" fill="#6ac6df" stroke="#e4fbf4" stroke-width="9"/><ellipse cx="704" cy="578" rx="82" ry="22" fill="#b6edf3"/><path d="M704 570v-90m0 25q-34-34-29-57 31 8 29 41m3 17q36-35 31-62-34 10-31 46" fill="none" stroke="#72d9e5" stroke-width="10" stroke-linecap="round"/><circle cx="704" cy="475" r="12" fill="#eaffff"/></g>'''
    bee = ''
    if number in (3, 4, 6):
        bee = '''<g transform="translate(660 320) rotate(-15)" filter="url(#softShadow)"><ellipse cx="-12" cy="-12" rx="20" ry="15" fill="#eaffff" opacity=".86"/><ellipse cx="13" cy="-13" rx="19" ry="14" fill="#eaffff" opacity=".86"/><ellipse rx="29" ry="19" fill="#ffc847" stroke="#fff2b4" stroke-width="4"/><path d="M-9-17v34m17-33v32" stroke="#503b55" stroke-width="8"/><circle cx="22" cy="-3" r="3" fill="#3a3752"/><path d="M27 6q8 5 11-2" fill="none" stroke="#664258" stroke-width="3"/></g>'''
    blue_flowers = ''.join(flower(x, y, c, s) for x, y, c, s in [
        (125, 688, '#fb7b9c', 1.2), (210, 758, '#ffd16a', 1.15), (760, 714, '#9c83e4', 1.2),
        (836, 645, '#ff85a7', 1.0), (555, 758, '#9fd96f', 1.0), (98, 560, '#9ccfff', .9),
        (857, 522, '#ffe078', 1.0), (340, 760, '#fe93ae', 1.0)])
    blue_bloom = flower(699, 404, '#75c8f2', 2) if number in (3, 4, 6) else ''
    lantern = '''<g transform="translate(170 456)" filter="url(#softShadow)"><path d="M0 0v96" stroke="#805a53" stroke-width="8"/><path d="M-28 0h56l-7 61h-42Z" fill="#ffdc86" stroke="#fff1c2" stroke-width="5"/><path d="M-19 10h38v40h-38Z" fill="#fff5b6" opacity=".9"/><path d="M-15-8h30" stroke="#8b6673" stroke-width="7"/></g>''' if number in (2, 3, 4) else ''
    key = '''<g transform="translate(578 405) rotate(-25)" filter="url(#goldGlowFilter)"><circle cx="0" cy="0" r="22" fill="none" stroke="#ffd866" stroke-width="12"/><path d="M20 0h74m-20 0v17m15-17v11" stroke="#ffd866" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="0" r="8" fill="#fff9cb"/></g>''' if number == 1 else ''
    scene_cue = {
        1: '<text x="480" y="120" text-anchor="middle" class="title">The Secret Garden</text>',
        2: '<text x="480" y="120" text-anchor="middle" class="title">A Kind Welcome</text>',
        3: '<text x="480" y="120" text-anchor="middle" class="title">Follow the Flower Path</text>',
        4: '<text x="480" y="120" text-anchor="middle" class="title">Pip the Garden Bee</text>',
        5: '<text x="480" y="120" text-anchor="middle" class="title">The Moonlit Fountain</text>',
        6: '<text x="480" y="120" text-anchor="middle" class="title">A Garden Full of Bloom</text>',
    }[number]
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 820" role="img">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="{sky1}"/><stop offset="1" stop-color="{sky2}"/></linearGradient>
      <linearGradient id="bongDress" x2="0" y2="1"><stop stop-color="#f09cb4"/><stop offset="1" stop-color="#bb6bb0"/></linearGradient>
      <linearGradient id="fairyDress" x2="0" y2="1"><stop stop-color="#cbb9f1"/><stop offset="1" stop-color="#8067b0"/></linearGradient>
      <linearGradient id="hill" x2="0" y2="1"><stop stop-color="#8fd68e"/><stop offset="1" stop-color="#3d9a79"/></linearGradient>
      <radialGradient id="goldGlow"><stop stop-color="#fff5bb"/><stop offset="1" stop-color="#ffcf56" stop-opacity=".8"/></radialGradient>
      <filter id="softShadow" x="-40%" y="-30%" width="180%" height="180%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#2f4167" flood-opacity=".25"/></filter>
      <filter id="goldGlowFilter"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="960" height="820" fill="url(#sky)"/>{starfield}{sunshape}
    <path d="M0 350 142 224l104 112 155-197 160 184 147-150 252 174v188H0Z" fill="#94a9c8" opacity=".58"/>
    <path d="M0 414q173-126 340-14 190-146 350-15 154-110 270-14v214H0Z" fill="#a6d6b8" opacity=".75"/>
    <g transform="translate(685 232)" opacity=".85"><path d="M0 98V12h70v86Z" fill="#fff1d4"/><path d="m-10 15 45-46 47 46Z" fill="#b36391"/><path d="M27 58h16v40H27Z" fill="#835c80"/><path d="M10 39h12v18H10Zm37 0h12v18H47Z" fill="#b6e7eb"/></g>
    <path d="M0 445q180-64 334 6 168-81 326-5 157-61 300 6v368H0Z" fill="url(#hill)"/>
    <path d="M0 551q170-92 339-18 182-80 338 8 147-80 283-13v292H0Z" fill="#68bd80"/>
    {path}{gate}{water}{blue_bloom}{blue_flowers}{lantern}{bee}{key}
    {character(322, 435, 1.02, False, number)}{character(487, 418, 1.0, True, number)}
    <g opacity=".9" fill="#fff9d5"><path d="m590 510 7 19 19 7-19 7-7 19-7-19-19-7 19-7Z"/><path d="m375 295 5 14 14 5-14 5-5 14-5-14-14-5 14-5Z"/><path d="m812 435 5 13 13 5-13 5-5 13-5-13-13-5 13-5Z"/></g>
    <rect x="24" y="24" width="912" height="772" rx="36" fill="none" stroke="#fff6dc" stroke-width="5" opacity=".8"/>
    <style>.title{{font:800 32px system-ui,sans-serif;fill:#fff9e7;stroke:#675080;stroke-width:1.5px;paint-order:stroke;letter-spacing:.5px}}</style>
    </svg>'''


for number in range(1, 7):
    (OUT / f"page-{number}.svg").write_text(illustration(number), encoding="utf-8")
print(f"Created 6 original Secret Garden vector illustrations in {OUT}")
