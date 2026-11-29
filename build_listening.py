"""Extract the supplied Cambridge scripts and make clearly labelled practice tasks."""
import json,re
from pathlib import Path
import fitz
root=Path(__file__).parent/'dist'
content=json.loads((root/'content.json').read_text())
stop=set('about again also always another because before being could doing going great hello house know like look much name nice only other really right shall some sorry that them then there these they think this those very want well were what when where which will with would your thank thanks please today'.split())
def extract(pdf,config):
    parts={};part=1;speaker='R';lines=[];started=False
    def flush():
        nonlocal lines
        value=' '.join(lines).replace('\x07','').strip()
        if value:parts.setdefault(str(part),[]).append(dict(speaker=speaker,text=value))
        lines=[]
    for number in config['transcriptPages']:
        for raw in pdf[number-1].get_text().splitlines():
            value=raw.replace('\x07','').strip()
            if value=='Tapescript':started=True;continue
            if not started:continue
            if not value or value.isdigit() or value in ['Blank page','Cambridge Assessment English'] or re.match(r'^(Pre A1 Starters|A1 Movers|A2 Flyers)(  | Listening|$)',value):continue
            if re.match(r'^(R|F|M|Fch|Mch)\s*=',value):continue
            if value.startswith('PAUSE') or value.startswith('[') or value.endswith('PAUSES]') or value.endswith('DIALOGUE]') or value.endswith('QUESTION BUT') or value.startswith('THE SAME') or value.startswith('QUESTION;') or value.startswith('DIALOGUE'):flush();continue
            marker=re.fullmatch(r'(?:Look at )?Part (\d+)\.?',value,re.I)
            if marker:flush();part=int(marker.group(1));speaker='R';continue
            if value in ['R','F','M','Fch','Mch']:flush();speaker=value;continue
            lines.append(value)
    flush()
    return parts
def tasks(messages,config,part):
    # Choose words directly from the displayed source. A visible bank makes the expected word unambiguous.
    candidates=[];seen=set()
    for i,m in enumerate(messages):
        if m['speaker']=='R':continue
        matches=[x for x in re.finditer(r'\b[A-Za-z]{4,}\b',m['text']) if x.group().lower() not in stop]
        if len(m['text'])<22 or not matches:continue
        match=next((x for x in reversed(matches) if x.group().lower() not in seen),None)
        if not match:continue
        seen.add(match.group().lower());candidates.append(dict(before=m['text'][:match.start()],after=m['text'][match.end():],answer=match.group(),message=i))
    count=min(5,len(candidates));indices=[int(i*(len(candidates)-1)/max(1,count-1)) for i in range(count)]
    gaps=[dict(id=str(i),**candidates[j]) for i,j in enumerate(indices)]
    if part==1:
        pairs=[]
        for i,a in enumerate(config['listening'][0]['answers']):
            label,description=a[0].split(':',1);pairs.append(dict(id=str(i),left=label.strip(),right=description.strip()))
    else:pairs=[dict(id=g['id'],left=g['answer'],right=g['before']+'_____ '+g['after']) for g in gaps]
    return dict(gaps=gaps,pairs=pairs)
output={}
for paper in ['v1','v2']:
    pdf=fitz.open(root/f'assets/cambridge-sample-volume{paper[1]}.pdf');output[paper]={}
    for level,config in content['examSets'][paper].items():
        parsed=extract(pdf,config);expected=4 if level=='starters' else 5
        assert set(parsed)=={str(n) for n in range(1,expected+1)},(paper,level,parsed.keys())
        output[paper][level]={'parts':{n:dict(messages=messages,**tasks(messages,config,int(n))) for n,messages in parsed.items()}}
        print(paper,level,[(n,len(m)) for n,m in parsed.items()])
(root/'listening-content.json').write_text(json.dumps(output,ensure_ascii=False,indent=2))
