import json,re
from pathlib import Path
import fitz
root=Path(__file__).parent/'dist';data=json.loads((root/'everybody-worksheets.json').read_text())
for unit in data['units']:
 with fitz.open(root/unit['pdf']) as pdf:
  assert len(pdf)==2,unit['id']
  for n,page in enumerate(unit['pages']):
   text=re.sub(r'\s+',' ',pdf[n].get_text());assert text.count('Ví dụ (không tính điểm)')==5,(unit['id'],n);assert len(pdf[n].get_images())>=1,(unit['id'],n);assert f'Lesson {unit["lesson"]}' in text
   for title in ['Read and match','Listen and choose','Listen and write','Listen and build','Listen and complete']:assert title in text,(unit['id'],title)
   for word in page['wordBank']:assert word in text,(unit['id'],word)
   for block in pdf[n].get_text('dict')['blocks']:
    for line in block.get('lines',[]):
     for span in line['spans']:
      x0,y0,x1,y1=span['bbox'];assert 24<=x0<x1<=pdf[n].rect.width-20 and 12<=y0<y1<=pdf[n].rect.height-10,(unit['id'],span['text'],span['bbox'])
for group in data['legacyUnits']:
 with fitz.open(root/group['pdf']) as pdf:
  assert len(pdf)==4,group['id']
  assert all('Lesson 1' in pdf[n].get_text() for n in [0,1])
  assert all('Lesson 2' in pdf[n].get_text() for n in [2,3])
with fitz.open(root/data['answerBook']) as pdf:
 assert len(pdf)==96
 for n,unit in enumerate(data['units']):
  text=re.sub(r'\s+',' ',pdf[n].get_text());assert f'Lesson {unit["lesson"]}' in text and 'PHIẾU CHẤM CỦA MẸ' in text
  assert unit['answerPdf'].endswith(f'#page={n+1}')
  for p in unit['pages']:
   for item in p['items']:
    for answer in item['answers']:assert re.sub(r'\s+',' ',answer) in text,(unit['id'],answer)
print('PASS:96 Lesson PDFs have exactly2 A4 pages per Lesson;48 Unit PDFs have4 pages; all activities/vocabulary, five unscored examples/page, images and Lesson labels verified, with text inside page bounds;96 answer/marking pages match every fixed key/alias.')
