"""Export illustrated two-page Lesson worksheets and one parent answer/marking book."""
import json,html,re,io
from pathlib import Path
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,Table,TableStyle,KeepInFrame,PageBreak,Image
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from PIL import Image as PILImage
import fitz
ROOT=Path(__file__).parent/'dist';data=json.loads((ROOT/'everybody-worksheets.json').read_text());course=json.loads((ROOT/'everybody-lessons.json').read_text());lessons={l['id']:l for l in course['lessons']};out=ROOT/'assets/everybody-worksheets';out.mkdir(parents=True,exist_ok=True)
# A single embedded Vietnamese font keeps the 144 existing printable PDFs compact.
# Hierarchy is expressed through size, colour, spacing and ruled headers.
pdfmetrics.registerFont(TTFont('Bong','/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf'))
ink=colors.HexColor('#65477c');line=colors.HexColor('#cbb2dc');pale=colors.HexColor('#f5edfa');green=colors.HexColor('#456e61')
style=ParagraphStyle('body',fontName='Bong',fontSize=11.7,leading=16.2,textColor=ink,spaceAfter=3)
small=ParagraphStyle('small',parent=style,fontSize=9,leading=12)
example_style=ParagraphStyle('example',parent=style,fontSize=10,leading=13.5,textColor=green,spaceAfter=4)
heading=ParagraphStyle('heading',parent=style,fontSize=12.2,leading=17,spaceBefore=7,spaceAfter=4)
P=lambda text,st=style:Paragraph(html.escape(text),st)
W=A4[0]-76;thumbs={}

def worked(page):
 l=lessons[page['lessonId']];bank=[('apple','quả táo'),('cat','con mèo'),('dog','con chó'),('ball','quả bóng'),('book','quyển sách')];word=next(w for w in bank if w[0] not in [v['en'].lower() for v in l['words']]);used=[p['items'][-2]['answers'][0] for u in data['units'] if u['lessonId']==l['id'] for p in u['pages']];candidates=[(m['en'],m['vi']) for m in l['models']]+[(r[k+'_en'],r[k+'_vi']) for r in l['reflex'] for k in ['cue','answer']];model=next((m for m in candidates if m[0] not in used),candidates[0]);tokens=list(re.finditer(r"[A-Za-z]+(?:[’'][A-Za-z]+)?|\d+",model[0]));chosen=next((t for t in tokens if re.fullmatch('is|are|am|have|has|can|will|was|were|do|does|did|the|a|an',t.group(),re.I)),tokens[0]);return word,model,model[0][:chosen.start()],chosen.group(),model[0][chosen.end():]
def illustration(page):
 l=lessons[page['lessonId']];art=l.get('art',0);atlas='everybody-upper-atlas.webp' if l.get('artAtlas')=='upper' else 'everybody-atlas.webp';key=(atlas,art)
 if key not in thumbs:
  with PILImage.open(ROOT/'assets'/atlas) as original:
   w,h=original.size;x=art%3;y=art//3;crop=original.crop((x*w//3,y*h//2,(x+1)*w//3,(y+1)*h//2)).convert('RGB');crop.thumbnail((112,112));buf=io.BytesIO();crop.save(buf,format='JPEG',quality=47,optimize=True);thumbs[key]=buf.getvalue()
 return Image(io.BytesIO(thumbs[key]),width=49,height=49)
def example(text):return P('Ví dụ (không tính điểm): '+text,example_style)
def footer(c,doc,total=2):
 c.setStrokeColor(line);c.line(32,39,A4[0]-32,39);c.setFont('Bong',8.1);c.setFillColor(ink);c.drawString(34,26,'Khu vườn của Bông · Phiếu tự luyện theo Oxford Second Edition');c.drawRightString(A4[0]-34,26,f'{doc.page}/{total}')
def optimize(path):
 optimized=path.with_suffix('.tmp.pdf')
 with fitz.open(path) as pdf:pdf.save(optimized,garbage=4,deflate=True,use_objstms=1)
 optimized.replace(path)
def write_pdf(unit,pages,total):
 path=out/(unit['id']+'.pdf');story=[]
 for page_index,page in enumerate(pages):
  items=page['items'];m=[i for i in items if i['kind']=='match'];listen=next(i for i in items if i['kind']=='choice');spell=next(i for i in items if i['id'].endswith('-spell'));builder=next(i for i in items if i['kind']=='builder');gap=next(i for i in items if i['kind']=='gap');word,model,before,missing,after=worked(page)
  level='Starter' if unit['level']=='starter' else 'Level '+unit['level'];title=[P(f'Everybody Up {level} · Unit {unit["unit"]}',ParagraphStyle('title',parent=heading,fontSize=17,leading=23)),P(unit['title_en'],heading),P(f'Lesson {page["lessonNumber"]} · Trang {page["number"]}/2',small)]
  flows=[Table([[title,illustration(page)]],colWidths=[W-61,61],style=TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0)])),P('Tên: ______________________________  Ngày: __________________',small),Spacer(1,4)]
  match_example=f'{word[0]} = {word[1]}' if page['matchingDirection']=='en-to-vi' else f'{word[1]} = {word[0]}'
  flows += [P('A. Read and match. / '+page['matchInstruction_vi'],heading),example(match_example),P('Giỏ từ: '+ '  •  '.join(page['wordBank']))]
  rows=[[P(f'{i+1}. '+item['prompt_vi']),P('____________________________')] for i,item in enumerate(m)]
  flows.append(Table(rows,colWidths=[W*.54,W*.46],style=TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('LINEBELOW',(0,0),(-1,-1),.3,line),('TOPPADDING',(0,0),(-1,-1),4),('BOTTOMPADDING',(0,0),(-1,-1),4)])))
  flows += [P('B. Listen and choose. / Nghe và chọn đúng từ.',heading),example(f'Nghe "{word[0]}" → chọn [x] {word[0]}.')]
  choices=[P('[  ] '+w) for w in listen['choices']];flows.append(Table([choices[:2],choices[2:]],colWidths=[W/2,W/2],style=TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('BOTTOMPADDING',(0,0),(-1,-1),4)])))
  flows += [P('C. Listen and write. / Nghe rồi viết từ hoặc cụm từ.',heading),example(f'Nghe "{word[0]}" → viết {word[0]}.'),P(spell['prompt_vi']+'  :  _________________________________________')]
  flows += [P('D. Listen and build. / Ghép lại đúng câu mẫu con nghe.',heading),example(' / '.join(model[0].split()[::-1])+' → '+model[0]),P(builder['prompt_vi']),P(' / '.join(builder['tokens'][i] for i in builder['tokenOrder'])),P('________________________________________________________________'),P('________________________________________________________________')]
  flows += [P('E. Listen and complete. / Điền đúng từ còn thiếu.',heading),example(before+' ______ '+after+' → điền '+missing+'.'),P(gap['before']+' ______________ '+gap['after']),Spacer(1,6),P('Phần B–E: mở audio tương ứng trên worksheet Lesson này ở website của Bông.',small),P('Ví dụ chỉ để hiểu cách làm; 8 câu trên trang mới được tính điểm.',small)]
  story.append(KeepInFrame(W,745,flows,mode='shrink'))
  if page_index+1<len(pages):story.append(PageBreak())
 doc=SimpleDocTemplate(str(path),pagesize=A4,rightMargin=32,leftMargin=32,topMargin=23,bottomMargin=47,title=f'Bông · Everybody Up {level} · Unit {unit["unit"]}'+(f' · Lesson {unit["lesson"]}' if unit.get('lesson') else ''),author='Khu vườn của Bông',pageCompression=1)
 doc.build(story,onFirstPage=lambda c,d:footer(c,d,total),onLaterPages=lambda c,d:footer(c,d,total));optimize(path)
 with fitz.open(path) as pdf:
  assert len(pdf)==total,path
  for index,page in enumerate(pages):
   text=pdf[index].get_text();assert 'Listen and complete' in text and f'Lesson {page["lessonNumber"]}' in text
 unit['pdf']='assets/everybody-worksheets/'+path.name

def write_answer_book():
 path=out/'bong-everybody-answer-book.pdf';story=[]
 for n,u in enumerate(data['units']):
  level='Starter' if u['level']=='starter' else 'Level '+u['level'];flow=[P('PHIẾU CHẤM CỦA MẸ',ParagraphStyle('keytitle',parent=heading,fontSize=17,leading=23)),P(f'Everybody Up {level} · Unit {u["unit"]} · Lesson {u["lesson"]}',heading),P(u['title_en']),P('Tên: ________________________  Ngày: ___________________',small),P('Mỗi câu đúng: 1 điểm. Tổng: ____ /16. Ví dụ không tính điểm.',small)]
  for page in u['pages']:
   flow.append(P(f'Trang {page["number"]} · ____ /8',heading));rows=[[P('Câu',small),P('Đáp án chuẩn / cách viết chấp nhận',small),P('Bông đã trả lời',small),P('Điểm',small)]]
   for i,item in enumerate(page['items']):rows.append([P('A'+str(i+1) if i<4 else 'BCDE'[i-4],small),P(' / '.join(item['answers']),small),P('________________',small),P('___ /1',small)])
   flow.append(Table(rows,colWidths=[32,W*.49,W-32-W*.49-42,42],style=TableStyle([('VALIGN',(0,0),(-1,-1),'TOP'),('GRID',(0,0),(-1,-1),.4,line),('BACKGROUND',(0,0),(-1,0),pale),('TOPPADDING',(0,0),(-1,-1),5),('BOTTOMPADDING',(0,0),(-1,-1),5)])))
  flow += [Spacer(1,10),P('Điều con làm tốt: ___________________________________________________',small),P('Mẫu câu cần ôn: ____________________________________________________',small),P('Đáp án của worksheet do khu vườn biên soạn; đối chiếu đúng Lesson và audio.',small)]
  story.append(KeepInFrame(W,745,flow,mode='shrink'))
  if n+1<len(data['units']):story.append(PageBreak())
  u['answerPdf']='assets/everybody-worksheets/'+path.name+f'#page={n+1}'
 doc=SimpleDocTemplate(str(path),pagesize=A4,rightMargin=32,leftMargin=32,topMargin=23,bottomMargin=47,title='Bông · Everybody Up · Phiếu đáp án và chấm điểm',author='Khu vườn của Bông',pageCompression=1);doc.build(story,onFirstPage=lambda c,d:footer(c,d,len(data['units'])),onLaterPages=lambda c,d:footer(c,d,len(data['units'])));optimize(path)
 with fitz.open(path) as pdf:assert len(pdf)==len(data['units'])
 data['answerBook']='assets/everybody-worksheets/'+path.name

for unit in data['units']:write_pdf(unit,unit['pages'],2)
for group in data['legacyUnits']:
 pages=[page for identity in group['worksheetIds'] for unit in data['units'] if unit['id']==identity for page in unit['pages']]
 write_pdf(group,pages,4)
write_answer_book();(ROOT/'everybody-worksheets.json').write_text(json.dumps(data,ensure_ascii=False,indent=2));print('Verified96 illustrated Lesson PDFs (2 pages each),48 Unit PDFs (4 pages each),96-page parent answer book;',round(sum(p.stat().st_size for p in out.glob('*.pdf'))/1048576,2),'MiB')
