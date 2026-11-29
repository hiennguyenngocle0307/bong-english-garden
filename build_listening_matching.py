"""Audited fixed-line Listening Part 1 geometry for both Cambridge sample papers.
Original full-page JPG coordinates are normalized to [0,1]. Name rectangles come
from PDF text boxes. Person regions/anchors were visually checked against the
scene and the official marking-key descriptions. Existing canonical answers are
copied without modification; the examples and distractor names are excluded.
"""
import json
from pathlib import Path
import fitz
from PIL import Image
ROOT=Path(__file__).parent
DATA=json.loads((ROOT/'dist/content.json').read_text())
PAGES={'starters':5,'movers':29,'flyers':63}
KEYS={'starters':11,'movers':37,'flyers':70}
# In canonical answer/key order: visible person rectangle in original 953x1348
# JPG pixels, an anchor on that person's face/upper body, and an accessible label.
PEOPLE={
('v1','starters'):[
((633,539,708,643),(665,565),'Bạn gái đứng sau thân cây'),
((492,666,615,950),(541,711),'Bạn gái đang cho vịt ăn'),
((318,561,462,749),(389,647),'Bạn trai áo đỏ đang chơi diều'),
((218,447,297,595),(251,481),'Bạn gái đang ngồi đọc sách'),
((407,409,480,548),(443,439),'Bạn trai đang đi xe đạp'),
],
('v1','movers'):[
((128,770,282,1110),(188,832),'Bạn trai áo đỏ đang cầm bánh sinh nhật'),
((509,949,710,1169),(590,1018),'Bạn trai ngồi trên thảm chơi xe tải đồ chơi'),
((731,558,849,852),(780,635),'Người đàn ông đang bê khay bánh mì kẹp'),
((551,627,713,846),(615,691),'Người phụ nữ đang lau bàn'),
((197,349,339,559),(255,411),'Người phụ nữ trèo cây để treo đèn'),
],
('v1','flyers'):[
((249,707,380,974),(283,750),'Bạn trai áo sọc đang cầm chai nước'),
((672,814,834,1108),(742,891),'Bạn gái đang đạp xe và cười'),
((724,340,785,508),(758,378),'Bạn trai thắt lưng đỏ chơi trực thăng đồ chơi'),
((151,437,279,579),(207,478),'Bạn gái ở cạnh cún con, phía sau người cho thiên nga ăn'),
((419,618,553,880),(493,674),'Bạn trai đang vung tay, trông tức giận'),
],
('v2','starters'):[
((373,811,523,1022),(477,850),'Bạn gái đang cầm vợt đỏ'),
((421,478,512,614),(475,504),'Bạn gái áo vàng đang ngồi trên ghế'),
((598,509,692,675),(649,541),'Bạn trai quần đùi xám đứng cạnh xe đạp'),
((650,832,782,1022),(715,871),'Bạn trai đang cầm bánh mì'),
((243,457,308,553),(272,484),'Bạn gái đang mặc áo hồng'),
],
('v2','movers'):[
((493,460,588,747),(532,505),'Bạn trai tất tím đang chơi đàn ghi-ta'),
((603,701,725,1072),(668,758),'Người phụ nữ đang cười, đứng cạnh túi xách'),
((405,881,550,1131),(462,933),'Bạn gái tóc dài thẳng đang viết'),
((182,446,267,575),(227,486),'Bạn trai đang chơi đàn piano'),
((597,424,694,644),(643,460),'Bạn gái đội mũ đang nhảy múa'),
],
('v2','flyers'):[
((493,586,626,832),(550,638),'Bạn gái váy hồng đang chơi bóng chuyền'),
((291,667,487,902),(340,713),'Người đàn ông tức giận đang chỉ vào quả bóng'),
((279,407,361,515),(307,440),'Bạn trai đang đẩy bạn khác xuống biển'),
((770,750,849,1018),(806,814),'Bạn gái đội mũ đang cầm vợt bắt cá'),
((657,749,759,1037),(706,811),'Bạn trai quần đùi xanh đang cầm vỏ sò'),
],
}
def rect_norm(box,w,h):
    x0,y0,x1,y1=box
    return dict(x=round(x0/w,6),y=round(y0/h,6),w=round((x1-x0)/w,6),h=round((y1-y0)/h,6))
def point_norm(point,w,h):return dict(x=round(point[0]/w,6),y=round(point[1]/h,6))
def overlaps(a,b):
    return min(a['x']+a['w'],b['x']+b['w'])>max(a['x'],b['x']) and min(a['y']+a['h'],b['y']+b['h'])>max(a['y'],b['y'])
output={}
for paper in ['v1','v2']:
    output[paper]={}
    pdf=fitz.open(ROOT/f'dist/assets/cambridge-sample-volume{paper[1]}.pdf')
    for level,p in PAGES.items():
        folder='assets/exam-v1' if paper=='v1' else 'assets/exam'
        imagePath=f'{folder}/page-{p}.jpg'
        iw,ih=Image.open(ROOT/'dist'/imagePath).size
        assert (iw,ih)==(953,1348)
        page=pdf[p-1];pw,ph=page.rect.width,page.rect.height
        canonical=DATA['examSets'][paper][level]['listening'][0]['answers']
        names=[];people=[];expected=[]
        assert len(canonical)==5
        keytext=pdf[KEYS[level]-1].get_text()
        for i,(answers,(pixels,anchor,label)) in enumerate(zip(canonical,PEOPLE[(paper,level)])):
            value=answers[0];name=value.split(':',1)[0]
            assert name in keytext,(paper,level,name,'not in official key')
            hits=page.search_for(name)
            assert len(hits)==1,(paper,level,name,hits)
            r=hits[0];pad=4
            box=(r.x0-pad,r.y0-pad,r.x1+pad,r.y1+pad)
            # Connect from the edge nearest the picture, leaving the name readable.
            edgeY=r.y1+3 if r.y0/ph<.5 else r.y0-3
            nid=f'name-{i}';pid=f'person-{i}';key=f'1-{i}'
            names.append(dict(id=nid,name=name,key=key,**rect_norm(box,pw,ph),anchor=point_norm(((r.x0+r.x1)/2,edgeY),pw,ph)))
            people.append(dict(id=pid,value=value,label_vi=label,target=rect_norm(pixels,iw,ih),anchor=point_norm(anchor,iw,ih)))
            expected.append(dict(key=key,nameId=nid,personId=pid,value=value))
        for person in people:
            r=person['target'];a=person['anchor']
            assert 0<=r['x']<r['x']+r['w']<=1 and 0<=r['y']<r['y']+r['h']<=1
            assert r['x']<=a['x']<=r['x']+r['w'] and r['y']<=a['y']<=r['y']+r['h']
        for i,a in enumerate(people):
            for b in people[i+1:]:assert not overlaps(a['target'],b['target']),(paper,level,a['id'],b['id'])
        allnames=[w[4] for w in page.get_text('words') if w[4] in ['Sue','Ann','Lucy','Nick','Pat','Jill','Dan','Ben','Sally','Kim','Jane','Paul','Mary','Harry','William','David','Sarah','Richard','Alice','Tom','Matt','Grace','Bill','Mark','Clare','Peter','Fred','Daisy','Vicky','Sophia','Emma','Jack','Oliver']]
        excluded=[n for n in allnames if n not in {v['name'] for v in names}]
        output[paper][level]=dict(page=p,image=imagePath,imageWidth=iw,imageHeight=ih,names=names,people=people,expected=expected,
            sourceKeyPage=KEYS[level],excludedNames=excluded,coordinateSystem='normalized-original-page',
            note_vi='Chọn tên rồi chọn người để nối một đường thẳng. Đường ví dụ in sẵn không được chấm lại. Không dùng bút vẽ tự do cho phần này.')
(ROOT/'dist/listening-matching.json').write_text(json.dumps(output,ensure_ascii=False,indent=2))
print('Built all6 Part1 scenes:30 graded names,30 non-overlapping person regions; canonical answers preserved; PDF name geometry exact.')
