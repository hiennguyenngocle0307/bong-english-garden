"""Source-exact question crops; no answer keys enter the display data."""
import json,fitz
from pathlib import Path
root=Path(__file__).resolve().parents[1]
c=json.loads((root/'dist/content.json').read_text()); fields=json.loads((root/'dist/inline-exam-fields.json').read_text())
out={};banks={}
for paper in ['v1','v2']:
 pdf=fitz.open(root/f'dist/assets/cambridge-sample-volume{paper[1:]}.pdf')
 for level in ['starters','movers','flyers']:
  for mode,parts in [('listening',[2]),('reading',[2,4,5])]:
   for part in parts:
    for page in c['examSets'][paper][level]['partPages'][mode][str(part)]:
     pp=pdf[page-1];w,h=pp.rect.width,pp.rect.height
     blocks=[b for b in pp.get_text('blocks') if b[0]/w>.07 and b[1]/h<.935]
     if mode=='reading' and level=='starters' and part==4:
      words=[x[4] for x in pp.get_text('words') if x[1]/h>.68 and x[3]/h<.935 and x[4].lower()!='example']
      banks[f'{paper}/{level}/{mode}/{part}']=list(dict.fromkeys(words))
     ff=fields[paper][level][mode].get(str(page),[])
     for key in dict.fromkeys(f['key'] for f in ff):
      group=[f for f in ff if f['key']==key];f=group[0]
      y=f['y']+f['h']/2
      hits=[b for b in blocks if b[1]/h-.012<=y<=b[3]/h+.012]
      if hits:
       hit=min(hits,key=lambda b:abs((b[1]+b[3])/h/2-y));top=hit[1]/h-.012;bottom=max(hit[3]/h+.016,max(q['y']+q['h'] for q in group)+.012)
       if f['kind']=='choice':
        above=[b for b in blocks if b[3]/h<=top+.02 and top-b[3]/h<.085]
        if above: top=min(top,max(above,key=lambda b:b[3])[1]/h-.012)
      else: top=y-.04;bottom=y+.045
      out[f'{paper}/{level}/{mode}/{key}']={'page':page,'rect':[.085,round(max(.02,top),5),.85,round(min(.94,bottom)-max(.02,top),5)]}
(root/'dist/exam-spread-data.js').write_text('// Question crops measured from the unchanged supplied source PDFs. No answer keys.\nexport const examSpreadCrops='+json.dumps(out,separators=(',',':'))+';\nexport const examWordBanks='+json.dumps(banks,separators=(',',':'))+';\n')
print('Source question crops:',len(out))
