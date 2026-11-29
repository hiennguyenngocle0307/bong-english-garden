"""Overlay answer controls on exact source-page answer blanks and boxes.
No source pages are modified. Coordinates are fractions of the original PDF page.
"""
import json,re
from pathlib import Path
import fitz,numpy as np
ROOT=Path(__file__).parent/'dist';DATA=json.loads((ROOT/'content.json').read_text())
CACHE={}
def raw_lines(page):
 out=[]
 for b in page.get_text('rawdict')['blocks']:
  for l in b.get('lines',[]):
   chars=[c for s in l['spans'] for c in s['chars']]
   out.append((l,chars,''.join(c['c'] for c in chars)))
 return out
def rect_union(chars):
 r=fitz.Rect(chars[0]['bbox'])
 for c in chars[1:]:r|=fitz.Rect(c['bbox'])
 return r
def blanks(page):
 found=[]
 for l,chars,text in raw_lines(page):
  if tuple(l['dir'])!=(1.0,0.0):continue
  for m in re.finditer(r'(?:[.\u2026_\u2014]\s*){3,}',text):
   used=[c for c in chars[m.start():m.end()] if c['c'].strip()]
   if used:
    r=rect_union(used)
    if r.width>20 and 80<r.y0<780:found.append(dict(rect=r,text=text,start=m.start(),inline=re.findall(r'\(([1-9]|10)\)',text[:m.start()])))
 return sorted(found,key=lambda x:(round(x['rect'].y0/3),x['rect'].x0))
def number_marks(page,maxnum):
 marks=[]
 for x0,y0,x1,y1,w,*_ in page.get_text('words'):
  if re.fullmatch(r'\d{1,2}',w) and 1<=int(w)<=maxnum and 40<x0<145 and 60<y0<780:marks.append((int(w),y0,x0))
 rows=[]
 for mark in sorted(marks,key=lambda v:v[1]):
  same=next((j for j,m in enumerate(rows) if abs(m[1]-mark[1])<4),None)
  if same is None:rows.append(mark)
  elif mark[2]<rows[same][2]:rows[same]=mark
 return [(i,y) for i,y,x in sorted(rows,key=lambda v:v[1])]
def boxes(page):
 # Exact vector squares where available, plus raster square outlines used in V2.
 key=(id(page.parent),page.number)
 if key in CACHE:return CACHE[key]
 arr=[]
 for sh in page.get_drawings():
  if len(sh['items'])==1 and sh['items'][0][0]=='re':
   r=sh['rect']
   if 16<r.width<40 and 16<r.height<40 and abs(r.width-r.height)<3:arr.append(r)
 pix=page.get_pixmap(matrix=fitz.Matrix(1.6,1.6),alpha=False);a=np.frombuffer(pix.samples,dtype=np.uint8).reshape(pix.height,pix.width,pix.n)
 black=a[:,:,:3].mean(2)<180
 for y in range(80,pix.height-30):
  row=black[y];changes=np.flatnonzero(np.diff(np.r_[False,row,False].astype(np.int8)));runs=zip(changes[::2],changes[1::2])
  for x0,x1 in runs:
   w=x1-x0
   if not 26<=w<=66 or x0<130 or x1/1.6>550:continue
   for h in range(max(23,int(w*.72)),min(75,int(w*1.24))+1):
    y1=y+h-1
    if y1>=pix.height:continue
    left=black[y:y1+1,max(0,x0-1):x0+2].max(1).mean();right=black[y:y1+1,x1-2:x1+1].max(1).mean()
    bottom=black[max(0,y1-1):y1+2,x0:x1].max(0).mean()
    if min(left,right,bottom)>.86:
     arr.append(fitz.Rect(x0/1.6,y/1.6,x1/1.6,(y1+1)/1.6));break
 # Collapse inner/outer contours to one source square.
 clean=[]
 for r in sorted(arr,key=lambda r:-r.get_area()):
  if all(abs(r.x0-s.x0)>4 or abs(r.y0-s.y0)>4 for s in clean):clean.append(r)
 CACHE[key]=sorted(clean,key=lambda r:(r.y0,r.x0));return CACHE[key]
def add(out,page,n,key,kind,r,**extra):
 r=fitz.Rect(r)
 # A small white answer surface covers the printed dots, leaving adjacent text intact.
 if kind in ['text','longtext']:
  r=fitz.Rect(r.x0-1,r.y0-3,r.x1+1,r.y1+2)
  if r.height<20:r.y0=r.y1-20
 assert 0<=r.x0<r.x1<=page.rect.width and 0<=r.y0<r.y1<=page.rect.height,(n,key,r)
 item=dict(key=key,kind=kind,x=round(r.x0/page.rect.width,6),y=round(r.y0/page.rect.height,6),w=round(r.width/page.rect.width,6),h=round(r.height/page.rect.height,6),**extra)
 out.setdefault(str(n),[]).append(item)
def fill_blanks(out,page,n,part,total,kind='text'):
 marks=number_marks(page,total)
 for b in blanks(page):
  r=b['rect'];idx=int(b['inline'][-1]) if b['inline'] else None
  if idx is None:
   before=[(i,y) for i,y in marks if y<=r.y0+6 and r.y0-y<90]
   if before:idx=before[-1][0]
  if idx and 1<=idx<=total:add(out,page,n,f'{part}-{idx-1}',kind,r)
def choice_letters(out,page,n,part,total):
 marks=number_marks(page,total)
 for l,chars,text in raw_lines(page):
  label=text.strip()
  if label not in ['A','B','C']:continue
  r=fitz.Rect(l['bbox']);before=[(i,y) for i,y in marks if y<r.y0 and r.y0-y<230]
  if not before:continue
  idx=before[-1][0]
  candidates=[b for b in boxes(page) if b.x0>=r.x1-4 and b.x0<r.x1+50 and abs((b.y0+b.y1)/2-(r.y0+r.y1)/2)<15]
  if candidates:
   b=min(candidates,key=lambda b:abs(b.x0-r.x1));add(out,page,n,f'{part}-{idx-1}','choice',b,value=label)
  else:
   # Letter itself is a precise, source-grounded click target if no box is drawn.
   add(out,page,n,f'{part}-{idx-1}','choice',fitz.Rect(r.x0-3,r.y0-2,r.x1+4,r.y1+2),value=label)
def title_choices(out,page,n,part,total):
 lines=[]
 for l,chars,text in raw_lines(page):
  if 'Tick one box' in text:tick=fitz.Rect(l['bbox']).y1;break
 else:return
 for l,chars,text in raw_lines(page):
  r=fitz.Rect(l['bbox']);t=text.strip()
  if tuple(l['dir'])==(1.0,0.0) and r.y0>tick and r.y1<780 and len(t)>4:lines.append((r,t))
 lines=sorted(lines,key=lambda x:x[0].y0)[:3]
 for r,t in lines:
  candidates=[b for b in boxes(page) if b.x0>r.x1 and b.x0<r.x1+220 and abs((b.y0+b.y1)/2-(r.y0+r.y1)/2)<15]
  if not candidates:raise ValueError(('Missing title box',n,t))
  b=min(candidates,key=lambda b:b.x0);add(out,page,n,f'{part}-{total-1}','choice',b,value=' '.join(t.split()))
output={};report=[]
for paper in ['v1','v2']:
 doc=fitz.open(ROOT/f'assets/cambridge-sample-volume{paper[1]}.pdf');output[paper]={}
 for level,ex in DATA['examSets'][paper].items():
  output[paper][level]={}
  for mode in ['listening','reading']:
   out={};output[paper][level][mode]=out
   for g in ex[mode]:
    part=g['part'];total=len(g['answers']);pages=ex['partPages'][mode][str(part)]
    if mode=='listening' and g['manual']:continue
    if mode=='listening' and part==(3 if level=='starters' else 4):
     for n in pages:choice_letters(out,doc[n-1],n,part,total)
    elif mode=='listening' and part==3:
     # The marking-key order can differ from portrait order. Bind by the actual name.
     n=pages[0];page=doc[n-1]
     key_text=doc[ex['listeningKey']-1].get_text();section=key_text.split('Part 3',1)[1].split('Part 4',1)[0]
     section=re.sub(r'^\s*5\s*marks','',section).strip()
     section=re.sub(r'(?m)^\s*[1-5]\s*','',section)
     entries=re.findall(r"([A-Za-z][A-Za-z ’'–-]+?)\s+([A-H])(?=\s|$)",section)
     def name(s):return re.sub(r'^her\s+','',' '.join(s.lower().split()))
     assert len(entries)==5,(paper,level,entries,section)
     index={name(label):(i,label,value) for i,(label,value) in enumerate(entries)}
     for line,chars,text in raw_lines(page):
      item=index.get(name(text))
      if item is None:continue
      i,label,value=item;r=fitz.Rect(line['bbox'])
      assert value in g['answers'][i],(paper,level,label,value,g['answers'][i])
      candidates=[b for b in boxes(page) if b.x0>400 and abs((b.y0+b.y1)/2-(r.y0+r.y1)/2)<20]
      assert candidates,(paper,level,label)
      box=min(candidates,key=lambda b:abs((b.y0+b.y1)/2-(r.y0+r.y1)/2))
      add(out,page,n,f'{part}-{i}','text',box,maxLength=1,options=list('ABCDEFGH'),sourceName=label)
    elif mode=='reading' and level=='starters' and part==1:
     for n in pages:
      page=doc[n-1];marks=number_marks(page,total)
      for i,y in marks:
       next_y=next((yy for _,yy in marks if yy>y+5),790)
       squares=[b for b in boxes(page) if b.x0>450 and y<b.y0<next_y]
       assert len(squares)==1,(paper,n,i,squares)
       add(out,page,n,f'{part}-{i-1}','boolean',squares[0])
    elif mode=='reading' and level=='starters' and part==3 and paper=='v1':
     # V1 spelling dashes are artwork (not text); source inspected at native resolution.
     page=doc[19]
     for i,(x,y,w) in enumerate([(263,322,65),(254,414,82),(254,506,82),(245,598,100),(236,690,118)]):add(out,page,20,f'3-{i}','text',fitz.Rect(x,y-18,x+w,y+4))
    elif mode=='reading' and level=='movers' and part==2:
     for n in pages:
      page=doc[n-1];marks=number_marks(page,total);option_rows=[]
      for line,chars,text in raw_lines(page):
       match=re.match(r'^\s*([ABC])(?:\s|$)',text)
       if not match:continue
       char=next(c for c in chars if c['c'].strip());r=fitz.Rect(char['bbox'])
       if r.x0<180:continue
       option_rows.append((r,match[1]))
      fallback=1 if n==45 else 2
      for r,label in sorted(option_rows,key=lambda v:v[0].y0):
       before=[(i,y) for i,y in marks if y<r.y0 and r.y0-y<110]
       idx=before[-1][0] if before else (fallback if n==46 else None)
       if idx:add(out,page,n,f'2-{idx-1}','choice',fitz.Rect(r.x0-4,r.y0-2,r.x1+5,r.y1+2),value=label)
       if label=='C' and n==46:fallback+=1
    elif mode=='reading' and level=='flyers' and part==7:
     n=pages[0];page=doc[n-1];runs=blanks(page);r=runs[0]['rect']
     for b in runs[1:]:r|=b['rect']
     add(out,page,n,'7-0','longtext',r,minWords=20)
    else:
     for n in pages:fill_blanks(out,doc[n-1],n,part,total)
     if mode=='reading' and level in ['movers','flyers'] and part==3:title_choices(out,doc[pages[-1]-1],pages[-1],part,total)
   # Use larger text areas for authored sentence answers on the existing source line.
   if mode=='reading' and level=='movers':
    for fields in out.values():
     for f in fields:
      if f['key'] in ['6-4','6-5']:f['kind']='longtext'
   expected={f"{g['part']}-{i}" for g in ex[mode] if mode=='reading' or not g['manual'] for i in range(len(g['answers']))}
   found={f['key'] for fields in out.values() for f in fields}
   missing=sorted(expected-found);extra=sorted(found-expected)
   report.append(dict(paper=paper,level=level,mode=mode,expected=len(expected),mapped=len(found),missing=missing,extra=extra,controls=sum(map(len,out.values()))))
   if missing or extra:print('COVERAGE',report[-1])
(ROOT/'inline-exam-fields.json').write_text(json.dumps(output,ensure_ascii=False,indent=2))
Path('/workspace/scratch/inline-fields/coverage.json').write_text(json.dumps(report,indent=2))
assert all(not r['missing'] and not r['extra'] for r in report), 'Inline answer map must cover every question exactly by key.'
print(json.dumps(report,indent=2))
