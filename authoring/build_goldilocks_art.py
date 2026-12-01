"""Draw six original, colourful storybook scenes for Bông's fairy trail."""
from pathlib import Path
OUT=Path(__file__).resolve().parents[1]/'dist/assets/goldilocks-garden'
OUT.mkdir(parents=True,exist_ok=True)

# Illustrations are original vector scenes, not scans or traced book artwork.
def girl(x,y,scale=1,hair='#f4c84f',dress='#ef8b78',small=False):
    return f'''<g transform="translate({x} {y}) scale({scale})" stroke="#5e4770" stroke-width="4" stroke-linejoin="round">
      <path d="M-37 2q-14-43 4-66 31-32 63 0 21 28 7 71l-8 16h-64z" fill="{hair}"/>
      <circle cy="-31" r="27" fill="#ffd7b5"/><circle cx="-11" cy="-32" r="3" fill="#42385b" stroke="none"/><circle cx="10" cy="-32" r="3" fill="#42385b" stroke="none"/>
      <path d="M-8-19q8 8 17 0" fill="none" stroke="#bc6874" stroke-width="3"/>
      <path d="M-27 1h54l21 56q-47 19-96 0z" fill="{dress}"/><path d="M-13 57l-7 31m33-31 8 31" fill="none" stroke="#805c91" stroke-width="9" stroke-linecap="round"/>
      <path d="M-22 10-42 39m62-29 22 27" fill="none" stroke="#ffd7b5" stroke-width="9" stroke-linecap="round"/>
      {('<circle cx="-43" cy="-56" r="18" fill="'+hair+'"/><circle cx="43" cy="-56" r="18" fill="'+hair+'"/>' if small else '')}
      <path d="M-5 12q5 14 10 0" fill="#fff7c9" stroke="none"/>
    </g>'''

def bear(x,y,scale=1,fur='#9b6b50',kind='adult',apron=False):
    baby=kind=='baby'; head=25 if baby else 32; bodyw=42 if baby else 52
    acc='<path d="M-31 5h62v40q-31 14-62 0z" fill="#9bd7de"/><path d="m-14 10 13 13 13-13" fill="#f3c966"/>' if apron else ''
    return f'''<g transform="translate({x} {y}) scale({scale})" stroke="#5d465a" stroke-width="4" stroke-linejoin="round">
      <ellipse cy="23" rx="{bodyw}" ry="53" fill="{fur}"/><circle cy="-31" r="{head}" fill="{fur}"/><circle cx="{-head+3}" cy="-52" r="11" fill="{fur}"/><circle cx="{head-3}" cy="-52" r="11" fill="{fur}"/>
      <ellipse cy="-18" rx="20" ry="14" fill="#f2d2ad"/><circle cx="-9" cy="-34" r="3" fill="#342a45" stroke="none"/><circle cx="9" cy="-34" r="3" fill="#342a45" stroke="none"/><ellipse cy="-21" rx="5" ry="4" fill="#473546" stroke="none"/>
      <path d="M-11-10q11 9 22 0" fill="none" stroke="#613e48" stroke-width="3"/>{acc}
      <path d="M-20 62v20m40-20v20" stroke="{fur}" stroke-width="12" stroke-linecap="round"/>
      {('<path d="M-20-59q20-20 40 0" fill="#63a7d0" stroke="#fff0bd" stroke-width="4"/>' if baby else '')}
    </g>'''

def flower(x,y,c='#ff91b7',r=14):
    return f'''<g transform="translate({x} {y})"><path d="M0 9v46m0-27q-20-17-25-2 15 15 25 8m0 4q21-18 25-2-14 13-25 8" fill="none" stroke="#398957" stroke-width="6"/><circle r="{r}" fill="{c}"/><circle r="5" fill="#ffe177"/></g>'''

scenes=[
  ('#504f8f','#f7b06e','Story Door','<path d="M116 500q54-167 171 0v180H116z" fill="#d288ad" stroke="#fff0cb" stroke-width="9"/><path d="M145 500q38-112 113 0v180H145z" fill="#624a90"/><path d="M171 580q0-56 31-56t31 56" fill="#ffdc77"/>',
   f'{girl(360,494,1.1)}{girl(477,505,.92,"#f1c44c","#65b9d8",True)}'),
  ('#78c9ef','#e7f6ff','Through the Woods','<path d="M0 434q210-125 420 0t540-10v396H0z" fill="#75c985"/><path d="M320 820q-63-127 37-197 89-62 34-151" fill="none" stroke="#f8d89d" stroke-width="85" stroke-linecap="round"/><path d="m680 482 66-72 69 72v122H680z" fill="#efd49c" stroke="#946a55" stroke-width="9"/><path d="m660 484 86-86 91 86" fill="#bd786a" stroke="#84556b" stroke-width="11"/>',
   f'<g fill="#397d59"><path d="m61 450 57-190 60 190zm145 8 64-210 65 210zm480-4 60-194 62 194z"/></g>{girl(389,520,.92)}{girl(480,534,.77,"#f1c44c","#65b9d8",True)}'),
  ('#8bd7ef','#fef3cf','Three Bowls','<path d="M0 530q230-96 490 0t470-12v302H0z" fill="#6ec97b"/><path d="M250 560h450l-43 45H293z" fill="#a56753" stroke="#6e4b52" stroke-width="8"/><path d="M286 605v80m382-80v80" stroke="#805953" stroke-width="14"/><g fill="#e2f8fa" stroke="#6f7093" stroke-width="7"><path d="M308 548q70 0 70 48t-70 0z"/><path d="M430 548q70 0 70 48t-70 0z"/><path d="M550 548q70 0 70 48t-70 0z"/></g><g fill="#f0c56c"><ellipse cx="343" cy="570" rx="28" ry="10"/><ellipse cx="465" cy="570" rx="28" ry="10"/><ellipse cx="585" cy="570" rx="28" ry="10"/></g>',
   f'{bear(239,487,.9)}{bear(720,486,.95,"#7c563f","adult",True)}{girl(411,478,.76)}'),
  ('#8bcef4','#ffe7b8','Wait and Share','<path d="M0 550q280-90 510 0t450 0v270H0z" fill="#73cb83"/><rect x="340" y="520" width="310" height="108" rx="32" fill="#e6c48c" stroke="#956c68" stroke-width="9"/><path d="M367 615v52m255-52v52" stroke="#8d675c" stroke-width="14"/><path d="M370 551q46-6 73 0v38q-39 18-73 0zm96 0q45-6 73 0v38q-40 18-73 0" fill="#f5eee1" stroke="#797ca5" stroke-width="5"/>',
   f'{bear(273,492,.8,"#9b6b50","baby")}{girl(448,470,.9)}{girl(559,484,.74,"#f1c44c","#65b9d8",True)}'),
  ('#93d7fb','#fff2c5','Plant Together','<path d="M0 530q200-80 420 10t540-8v288H0z" fill="#65bc76"/><path d="M230 617q250-75 520 0" fill="none" stroke="#dcb383" stroke-width="77" stroke-linecap="round"/><g fill="#805d4b"><path d="M408 528h28v97h-28z"/><path d="M529 545h26v80h-26z"/></g><path d="M421 551q-28-45 2-71 33 28 5 72m115 10q-21-42 5-61 26 28 1 61" fill="#48a96c"/><g fill="#9a684d"><path d="M386 631h68l-9 35h-50z"/><path d="M510 631h61l-7 34h-47z"/></g>',
   f'{bear(244,493,.92)}{bear(701,495,.88,"#795643","adult",True)}{bear(600,536,.67,"#9b6b50","baby")}{girl(415,483,.77)}'),
  ('#565b9e','#ffc66b','A Garden of Stories','<path d="M0 530q230-95 480 0t480-8v298H0z" fill="#70c77e"/><path d="M170 826q-24-160 116-218 124-50 192-145 86 100 197 145 146 62 112 218z" fill="#f2d494"/><path d="M350 647q132-92 260 0" fill="none" stroke="#fff3c5" stroke-width="12" stroke-dasharray="2 23"/>',
   f'{bear(277,482,.79)}{bear(672,483,.79,"#795643","adult",True)}{bear(481,526,.58,"#9b6b50","baby")}{girl(402,464,.77)}{girl(532,469,.72,"#f1c44c","#65b9d8",True)}'),
]
for i,(top,bottom,title,props,people) in enumerate(scenes,1):
    trees=''.join(f'<g fill="{c}" opacity=".92"><path d="M{x} 420l48-166 49 166z"/><path d="M{x+10} 378h76v16h-76z" fill="#825c51"/></g>' for x,c in [(35,'#5e9b76'),(170,'#77ac71'),(780,'#609c79'),(875,'#76ad71')])
    blooms=''.join(flower(x,yy,c,11) for x,yy,c in [(100,680,'#ff83ac'),(180,710,'#ffd86c'),(754,690,'#9b8bea'),(847,736,'#ff91bb'),(660,720,'#ffdf7a')])
    art=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 820" role="img"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="{top}"/><stop offset="1" stop-color="{bottom}"/></linearGradient><filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#263254" flood-opacity=".25"/></filter></defs><rect width="960" height="820" fill="url(#sky)"/><circle cx="810" cy="117" r="53" fill="#fff0a5"/><path d="M0 405q220-120 440 0t520-5v420H0z" fill="#abdcae"/>{trees}<g filter="url(#shadow)">{props}{people}</g>{blooms}<g fill="#fff7d0"><path d="m195 210 8 21 22 8-22 8-8 22-8-22-22-8 22-8z"/><path d="m719 290 6 16 17 6-17 6-6 17-6-17-17-6 17-6z"/></g><rect x="23" y="23" width="914" height="774" rx="38" fill="none" stroke="#fff8df" stroke-width="5" opacity=".85"/><g filter="url(#shadow)"><rect x="270" y="45" width="420" height="60" rx="30" fill="#fff8e4" opacity=".95"/><text x="480" y="84" text-anchor="middle" fill="#5e4770" font-family="system-ui,sans-serif" font-size="27" font-weight="800">{title}</text></g></svg>'''
    art = "\n".join(line.rstrip() for line in art.strip().splitlines()) + "\n"
    (OUT/f'page-{i}.svg').write_text(art,encoding='utf-8')
print(f'Created {len(scenes)} original illustrated story pages in {OUT}')
