"""Index exact Part headings, excluding blank/title pages from the exam player."""
import json,re
from pathlib import Path
import fitz
def add_navigation(content,root):
 for paper,levels in content['examSets'].items():
  pdf_path=root/f'assets/cambridge-sample-volume{paper[1]}.pdf'
  if not pdf_path.exists():continue
  pdf=fitz.open(pdf_path)
  for level,ex in levels.items():
   out={}
   for mode in ['listening','reading']:
    maps={};part=None
    for p in ex[mode+'Pages']:
     text=pdf[p-1].get_text();match=re.search(r'^Part\s+([1-7])\s*$',text,re.M)
     if match:part=int(match[1])
     if part and 'Blank page' not in text:maps.setdefault(str(part),[]).append(p)
    out[mode]=maps
   ex['partPages']=out
   if paper=='v2':content['exams'][level]['partPages']=out
 return content
if __name__=='__main__':
 root=Path(__file__).parent/'dist';p=root/'content.json';p.write_text(json.dumps(add_navigation(json.loads(p.read_text()),root),ensure_ascii=False,indent=2))
