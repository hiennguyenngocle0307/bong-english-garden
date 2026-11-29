"""Render upright speaking pages and source-cited, question-sized interactive exercises."""
import json,re
from pathlib import Path
import fitz
ROOT=Path(__file__).parent/'dist'
content=json.loads((ROOT/'content.json').read_text())
rotations={'v1':{26,59,60,61,93,94,95,96,97},'v2':{27,59,60,61,93,94,95,96,97}}
output={}
def image(page,clip,path,rotation=0):
    path.parent.mkdir(parents=True,exist_ok=True)
    pix=page.get_pixmap(matrix=fitz.Matrix(1.8,1.8).prerotate(rotation),clip=clip,alpha=False)
    pix.pil_save(str(path),format='WEBP' if path.suffix=='.webp' else 'JPEG',quality=88)
def question_blocks(page,maximum):
    found={}
    for b in page.get_text('blocks'):
        if b[1]<60 or b[3]>790:continue
        match=re.search(r'(?:^|\n)\s*(\d{1,2})\s+(\S[\s\S]*)',b[4])
        if match and 1<=int(match[1])<=maximum:
            text=re.sub(r'[.…]{2,}','',match[2]);text=' '.join(text.split())
            found[int(match[1])]=(b,text)
    return found
for paper in ['v1','v2']:
    pdf=fitz.open(ROOT/f'assets/cambridge-sample-volume{paper[1]}.pdf');output[paper]={}
    for p in rotations[paper]:image(pdf[p-1],fitz.Rect(36,50,555,785),ROOT/f'assets/speaking-{paper}/page-{p}.jpg',90)
    for level,ex in content['examSets'][paper].items():
        listening=[];part=3 if level=='starters' else 4
        numbers=[8,9] if level=='starters' else [33,34] if level=='movers' else [67,68]
        for p in numbers:
            page=pdf[p-1];blocks=question_blocks(page,5);rows=sorted((n,b,text) for n,(b,text) in blocks.items())
            for at,(n,b,text) in enumerate(rows):
                # A complete original question and its three pictures, without the answer key.
                bottom=rows[at+1][1][1]-10 if at+1<len(rows) else min(787,b[1]+210)
                rel=f'assets/interactive/{paper}-{level}-listening-{n}.webp'
                image(page,fitz.Rect(55,b[1]-7,548,bottom),ROOT/rel)
                listening.append(dict(id=str(n),kind='choice',prompt=text,image=rel,options=['A','B','C'],answers=ex['listening'][part-1]['answers'][n-1],sourcePage=p))
        assert sorted(int(q['id']) for q in listening)==[1,2,3,4,5],(paper,level,listening)
        reading=[]
        if level=='starters':
            for p in [17,18]:
                page=pdf[p-1]
                # Question number and statement can be in different PDF text blocks.
                marks=[]
                for word in page.get_text('words'):
                    if word[4] in ['1','2','3','4','5'] and 50<word[0]<125 and 60<word[1]<780:marks.append((int(word[4]),word[1]))
                marks=sorted(set(marks))
                for at,(n,top) in enumerate(marks):
                    bottom=marks[at+1][1]-8 if at+1<len(marks) else min(785,top+180)
                    rel=f'assets/interactive/{paper}-{level}-reading-{n}.webp';image(page,fitz.Rect(52,top-6,548,bottom),ROOT/rel)
                    clip=page.get_text('text',clip=fitz.Rect(300,top,545,bottom));prompt=' '.join(clip.split())
                    reading.append(dict(id=str(n),kind='choice',prompt=prompt,image=rel,options=['yes','no'],optionLabels=['✓ Đúng với tranh','✗ Không đúng với tranh'],answers=ex['reading'][0]['answers'][n-1],sourcePage=p))
        else:
            p=44 if level=='movers' else 78;maximum=5 if level=='movers' else 10
            for n,(b,text) in sorted(question_blocks(pdf[p-1],maximum).items()):
                reading.append(dict(id=str(n),kind='bank',prompt=text,answers=ex['reading'][0]['answers'][n-1],sourcePage=p))
        assert len(reading)==(10 if level=='flyers' else 5),(paper,level,'reading',reading)
        bank=sorted(set(q['answers'][0] for q in reading)) if level!='starters' else []
        # This is a subset practice word bank, not the original full bank with distractors.
        output[paper][level]={'listening':{'part':part,'title':'Nghe và chọn tranh','instructions':'Nghe audio gốc ở đầu trang. Đọc câu hỏi và chọn A, B hoặc C ứng với tranh. Có ví dụ trong file nghe, sau đó là 5 câu hỏi.','questions':sorted(listening,key=lambda q:int(q['id']))},'reading':{'part':1,'title':'Đọc và hiểu','instructions':'Đọc câu và nhìn tranh để chọn đúng hoặc sai.' if level=='starters' else 'Đọc lời mô tả rồi chọn từ phù hợp trong giỏ từ. Giỏ tự luyện này chỉ dùng các từ trả lời, đã lược từ gây nhiễu của bản đề gốc. Con cũng có thể tự gõ.','bank':bank,'questions':reading}}
(ROOT/'interactive-practice.json').write_text(json.dumps(output,ensure_ascii=False,indent=2))
print('Rendered 18 upright pages and 70 source-grounded interactive questions.')
