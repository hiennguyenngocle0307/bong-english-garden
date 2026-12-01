"""Create original, accessible storybook artwork for the open Khalai story edition."""
from pathlib import Path
OUT=Path(__file__).resolve().parents[1]/'dist/assets/khalai-plants'
OUT.mkdir(parents=True,exist_ok=True)

def girl(x,y,scale=1,uniform=False):
    dress='#f39b57' if not uniform else '#68a9ca'
    backpack='<path d="M-24-7h18v50h-20z" fill="#efc64f" stroke="#714b53" stroke-width="3"/>' if uniform else ''
    return f'''<g transform="translate({x} {y}) scale({scale})" stroke="#654b55" stroke-width="4" stroke-linejoin="round">
      <path d="M-34-30q-11-53 28-67 45 3 45 53l-8 49h-65z" fill="#392f3c"/><circle cy="-47" r="30" fill="#754c3d"/><path d="M-31-53q-6-43 26-49 31 7 35 44-22-3-36-22-8 18-25 27" fill="#352c37"/>
      <circle cx="-10" cy="-48" r="3.5" fill="#251f2f" stroke="none"/><circle cx="11" cy="-48" r="3.5" fill="#251f2f" stroke="none"/><path d="M-9-34q10 9 20 0" fill="none" stroke="#b96960" stroke-width="3"/>
      <path d="M-27-14h54l19 66q-45 17-92 0z" fill="{dress}"/>{backpack}<path d="M-19 52l-6 39m43-39 8 39" stroke="#805a51" stroke-width="10" stroke-linecap="round"/>
      <path d="M-24-4-49 24m72-28 28 28" fill="none" stroke="#754c3d" stroke-width="10" stroke-linecap="round"/><path d="M-4 1q5 12 10 0" fill="#fff2cb" stroke="none"/>
    </g>'''

def leaf(x,y,angle=0):
    return f'<ellipse cx="{x}" cy="{y}" rx="25" ry="12" transform="rotate({angle} {x} {y})" fill="#55a85f" stroke="#31824c" stroke-width="3"/>'
def flower(x,y,c='#f39ac0'):
    return f'<g transform="translate({x} {y})"><path d="M0 8v39m0-25q-18-17-26-4 14 15 26 9m0 7q17-17 25-4-13 15-25 9" fill="none" stroke="#3b965c" stroke-width="5"/><circle r="12" fill="{c}"/><circle r="4" fill="#ffd969"/></g>'
def orange_tree(green=True,large=True):
    fruit='#78be4d' if green else '#f5a33b'
    return f'''<g stroke="#795349" stroke-linejoin="round"><path d="M650 445q36-98 10-207l78-14q-13 124 34 221Z" fill="#a26d4d" stroke-width="7"/><g fill="#4f9b5e" stroke="#32804f" stroke-width="5"><circle cx="643" cy="236" r="77"/><circle cx="720" cy="186" r="88"/><circle cx="791" cy="251" r="82"/><circle cx="704" cy="286" r="90"/></g>{''.join(f'<circle cx="{x}" cy="{y}" r="13" fill="{fruit}" stroke="#c77b36" stroke-width="3"/>' for x,y in [(654,195),(710,137),(776,205),(685,252),(751,281),(605,242),(741,170)])}</g>'''

scenes=[
 ('Hello, Khalai','#8bd4ef','#fff3cf','<path d="M0 535q240-94 470 4t490-1v282H0z" fill="#76c87d"/>',f'{girl(356,504,.95)}{orange_tree(True)}'),
 ('Good Morning, Orange Tree','#95d8ef','#fff0c2','<path d="M0 550q220-80 430 0t530-8v278H0z" fill="#77c77a"/>',f'{orange_tree(True)}{girl(425,510,.96)}'),
 ('A Greener Walk to School','#9bdafa','#e9f6cc','<path d="M0 528q160-73 320-10 160 73 330 0 170-72 310-1v303H0z" fill="#70c87e"/><path d="M0 720q200-165 425-35t535-50" fill="none" stroke="#efd39a" stroke-width="72"/>',f'{girl(404,510,1.02,True)}{''.join(flower(x,yy,c) for x,yy,c in [(150,607,"#f69ab6"),(229,672,"#ffda69"),(735,641,"#a58ce5"),(827,574,"#ff8ba7")])}'),
 ('Wild Flowers Along the Way','#92d8ee','#fff3cc','<path d="M0 560q190-90 400 0t560 0v260H0z" fill="#79c878"/>',f'{girl(420,506,1.0,True)}{''.join(flower(x,yy,c) for x,yy,c in [(150,600,"#fa8cac"),(230,659,"#ffdc67"),(720,591,"#b59aea"),(800,674,"#f38eb4"),(880,610,"#ffce6f"),(106,704,"#eea0c4")])}'),
 ('A Shady School Tree','#8bd3f0','#fff0c8','<path d="M0 535q210-75 430 0t530 0v285H0z" fill="#72c47e"/><path d="M145 470h670v178H145z" fill="#f3d48f" stroke="#ad815d" stroke-width="10"/><path d="M300 468v180m370-180v180" stroke="#8da6af" stroke-width="13"/><path d="M220 529h83m369 0h84" stroke="#fff9dc" stroke-width="9"/>',f'<g><path d="M682 453q34-103 4-220h76q-15 120 34 219Z" fill="#98694f" stroke="#684a50" stroke-width="7"/><g fill="#4f9a5d" stroke="#35814f" stroke-width="5"><circle cx="649" cy="236" r="78"/><circle cx="718" cy="190" r="91"/><circle cx="798" cy="244" r="78"/><circle cx="716" cy="291" r="86"/></g></g>{girl(340,521,.88,True)}<g transform="translate(515 583)"><path d="M-32 10h64l-7 52h-50Z" fill="#f7e7b7" stroke="#8d7590" stroke-width="4"/><path d="M-23 8q23-29 46 0" fill="#4e7aa2"/><path d="M-17 27h34" stroke="#fff" stroke-width="4"/></g>'),
 ('A Green School Gate','#8ed4ee','#fff0cf','<path d="M0 548q240-100 490 0t470 0v272H0z" fill="#72c27b"/><path d="M265 820V407q215-205 430 0v413" fill="#ecd09c" stroke="#a2765c" stroke-width="12"/><path d="M333 820V442q145-135 292 0v378" fill="#a8d8e9" stroke="#fff1ce" stroke-width="10"/><path d="M475 820V494q76-74 152 0v326" fill="#d89b6e"/>',f'{girl(690,510,.98,True)}<g fill="#4e9c5c"><circle cx="117" cy="548" r="55"/><circle cx="170" cy="535" r="64"/><circle cx="221" cy="555" r="52"/></g>'),
 ('Back Home Again','#9ad8ed','#ffefbd','<path d="M0 545q230-82 440 0t520 0v275H0z" fill="#79c87e"/>',f'{orange_tree(True)}{girl(430,513,.98)}'),
 ('See You Tomorrow','#7779ae','#ffd69a','<path d="M0 552q190-82 420 0t540-2v270H0z" fill="#6daf78"/><path d="M96 0q-44 190 23 277" fill="none" stroke="#fff5db" stroke-width="7" opacity=".6"/>',f'{orange_tree(True)}{girl(433,520,.99)}'),
]
for i,(title,top,bottom,land,objects) in enumerate(scenes,1):
    star='<g fill="#fff8d8"><circle cx="103" cy="95" r="4"/><circle cx="213" cy="147" r="3"/><circle cx="825" cy="98" r="4"/><circle cx="732" cy="151" r="3"/></g>' if i==8 else ''
    path=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 820" role="img"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="{top}"/><stop offset="1" stop-color="{bottom}"/></linearGradient><filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#30475a" flood-opacity=".23"/></filter></defs><rect width="960" height="820" fill="url(#sky)"/><circle cx="827" cy="112" r="55" fill="#fff0aa" opacity=".92"/>{star}<path d="M0 427q182-94 354 0t336-4 270 0v220H0z" fill="#c9e6b6"/>{land}<g filter="url(#shadow)">{objects}</g>{''.join(flower(x,yy,c) for x,yy,c in [(103,722,"#f58eae"),(200,686,"#ffdc68"),(752,738,"#b09de8"),(861,690,"#f78eaa"),(630,758,"#ffcf72")])}<g filter="url(#shadow)"><rect x="230" y="40" width="500" height="66" rx="33" fill="#fff9e8" opacity=".96"/><text x="480" y="83" text-anchor="middle" fill="#425d73" font-family="system-ui,sans-serif" font-size="27" font-weight="800">{title}</text></g><rect x="22" y="22" width="916" height="776" rx="38" fill="none" stroke="#fff8df" stroke-width="5" opacity=".85"/></svg>'''
    path = "\n".join(line.rstrip() for line in path.strip().splitlines()) + "\n"
    (OUT/f'page-{i}.svg').write_text(path,encoding='utf-8')
print(f'Created {len(scenes)} new Khalai story illustrations in {OUT}')
