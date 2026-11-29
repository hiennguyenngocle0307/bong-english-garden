"""Faithful Starters object-card crops plus authored pointing/placement practice.
Targets use normalized TOP-LEFT rectangles on the exact upright cropped scene assets.
The parent UI should grade the dropped card centre, not its top-left corner.
"""
from pathlib import Path
import json
import fitz
from PIL import Image,ImageDraw
ROOT=Path(__file__).parent/'dist'
CARD_ROWS={
 'v1':[
  ('robot','robot','rô-bốt'),('crocodile','crocodile','cá sấu'),
  ('carrot','carrot','cà rốt'),('tshirt','T-shirt','áo phông'),
  ('juice','orange juice','nước cam'),('frog','frog','ếch'),
  ('pen','pen','bút mực'),('cap','cap','mũ lưỡi trai')],
 'v2':[
  ('apple','apple','quả táo'),('pencil','pencil','bút chì'),
  ('kite','kite','diều'),('spider','spider','nhện'),
  ('chocolate','chocolate','sô-cô-la'),('milk','milk','sữa'),
  ('ruler','ruler','thước kẻ'),('cupboard','cupboard','tủ đựng đồ')]
}
def target(x,y,w,h):return dict(x=x,y=y,w=w,h=h)
COMMANDS={
 'v1':[
  ('point-door','point','Where is the door?','Cửa ra vào ở đâu?',None,target(.600,.035,.225,.550),'door'),
  ('place-robot-chair','place','Put the robot on the red chair.','Đặt rô-bốt lên chiếc ghế màu đỏ.','robot',target(.635,.705,.145,.105),'red chair seat'),
  ('point-clock','point','Point to the clock.','Chỉ vào chiếc đồng hồ.',None,target(.496,.035,.086,.126),'clock'),
  ('place-carrot-table','place','Put the carrot on the table.','Đặt củ cà rốt lên bàn.','carrot',target(.300,.555,.315,.180),'table surface'),
  ('place-frog-under-table','place','Put the frog under the table.','Đặt con ếch ở dưới bàn.','frog',target(.365,.785,.185,.155),'floor below table'),
  ('point-bananas','point','Where are the bananas?','Những quả chuối ở đâu?',None,target(.476,.625,.092,.100),'bananas on plate'),
  ('place-crocodile-under-chair','place','Put the crocodile under the red chair.','Đặt con cá sấu ở dưới chiếc ghế màu đỏ.','crocodile',target(.656,.821,.100,.120),'floor below red chair'),
  ('place-juice-milk','place','Put the orange juice on the table, next to the milk.','Đặt nước cam lên bàn, bên cạnh chai sữa.','juice',target(.320,.558,.095,.150),'table to left of milk bottle'),
  ('point-window','point','Point to the window.','Chỉ vào cửa sổ.',None,target(.884,.035,.110,.450),'window at right'),
  ('place-cap-toybox','place','Put the cap next to the toy box.','Đặt chiếc mũ lưỡi trai bên cạnh hộp đồ chơi.','cap',target(.800,.785,.090,.120),'floor to left of toy box'),
  ('place-pen-clock','place','Put the pen below the clock.','Đặt bút mực ở phía dưới đồng hồ.','pen',target(.500,.180,.085,.135),'wall below clock'),
  ('place-tshirt-window','place','Put the T-shirt next to the window.','Đặt áo phông ở bên cạnh cửa sổ.','tshirt',target(.823,.310,.060,.175),'wall to left of window')
 ],
 'v2':[
  ('point-sun','point','Where is the sun?','Mặt trời ở đâu?',None,target(.800,.061,.060,.062),'sun'),
  ('place-apple-birds','place','Put the apple in front of the birds.','Đặt quả táo ở phía trước những con chim.','apple',target(.850,.615,.132,.108),'water in front of bird rock'),
  ('point-birds','point','Point to the two birds.','Chỉ vào hai con chim.',None,target(.880,.460,.105,.115),'two birds on rock'),
  ('place-pencil-boat','place','Put the pencil on the boat.','Đặt bút chì lên thuyền.','pencil',target(.120,.430,.550,.215),'boat deck, windows and hull'),
  ('place-kite-above-boat','place','Put the kite above the boat.','Đặt chiếc diều ở phía trên thuyền.','kite',target(.160,.120,.115,.110),'clear sky above left side of boat'),
  ('point-trees','point','Where are the trees?','Những cái cây ở đâu?',None,target(.292,.075,.235,.300),'two palm trees'),
  ('place-spider-car','place','Put the spider under the car.','Đặt con nhện ở dưới ô tô.','spider',target(.840,.360,.122,.073),'sand just below car'),
  ('place-chocolate-girl','place','Put the chocolate next to the girl in the water.','Đặt sô-cô-la bên cạnh bạn gái ở dưới nước.','chocolate',target(.171,.700,.080,.120),'water to right of waving girl'),
  ('point-car','point','Point to the car.','Chỉ vào ô tô.',None,target(.807,.225,.165,.150),'car at right'),
  ('place-milk-below-boat','place','Put the milk below the boat.','Đặt sữa ở phía dưới thuyền.','milk',target(.435,.748,.130,.080),'water immediately below boat'),
  ('place-ruler-trees','place','Put the ruler between the trees.','Đặt thước kẻ ở giữa hai cái cây.','ruler',target(.372,.220,.070,.130),'space between palm tree trunks'),
  ('place-cupboard-hat','place','Put the cupboard next to the hat.','Đặt chiếc tủ bên cạnh chiếc mũ.','cupboard',target(.450,.835,.090,.100),'water to left of floating hat')
 ]
}
# PDF point rectangles, not screen coordinates. All crops preserve their original backgrounds.
V2_RECTS=[
 (90.0,48.0,268.8,226.5),(313.5,48.0,492.4,226.5),
 (90.0,232.8,268.8,411.5),(313.5,232.8,492.4,411.5),
 (90.0,417.5,268.8,596.2),(313.5,417.5,492.4,596.2),
 (90.0,602.1,268.8,780.9),(313.5,602.1,492.4,780.9)
]
output={}
for paper,rows in CARD_ROWS.items():
 vol=int(paper[1]);scene_page=26 if vol==1 else 27;cards_page=27 if vol==1 else 26
 pdf=fitz.open(ROOT/f'assets/cambridge-sample-volume{vol}.pdf');page=pdf[cards_page-1]
 if paper=='v1':
  # These are the eight original embedded card rectangles, sorted in reading order.
  rects=[page.get_image_rects(image[0])[0] for image in page.get_images()]
  rects=sorted(rects,key=lambda r:(round(r.y0/10),r.x0))
  assert len(rects)==8
 else:rects=[fitz.Rect(*r) for r in V2_RECTS]
 cards=[]
 for i,((id,en,vi),rect) in enumerate(zip(rows,rects)):
  relative=f'assets/speaking-cards-{paper}/{id}.webp';file=ROOT/relative;file.parent.mkdir(parents=True,exist_ok=True)
  pix=page.get_pixmap(matrix=fitz.Matrix(2,2),clip=rect,alpha=False)
  pix.pil_save(str(file),format='WEBP',quality=92)
  cards.append(dict(id=id,en=en,vi=vi,image=relative,sourcePage=cards_page,sourceCardNumber=i+1,sourceClip=[round(v,3) for v in rect]))
 image=f'assets/speaking-{paper}/page-{scene_page}.jpg';size=Image.open(ROOT/image).size
 assert size==(1323,935),('Scene changed: re-audit normalized target coordinates',paper,size)
 commands=[]
 for id,kind,en,vi,card_id,box,region in COMMANDS[paper]:
  assert kind in ['point','place']
  assert 0<=box['x']<=1 and 0<=box['y']<=1 and 0<box['w']<=1 and 0<box['h']<=1
  assert box['x']+box['w']<=1 and box['y']+box['h']<=1
  command=dict(id=id,kind=kind,en=en,vi=vi,audio=f'assets/speaking-scene-audio/{paper}-{id}.mp3',target=box,targetLabel=region)
  if card_id:assert card_id in [c['id'] for c in cards];command['cardId']=card_id
  commands.append(command)
 assert len(commands)==12 and sum(c['kind']=='point' for c in commands)==4
 assert {c['cardId'] for c in commands if c['kind']=='place'}=={c['id'] for c in cards}
 output[paper]=dict(image=image,sourcePage=scene_page,cardsPage=cards_page,sceneSize=dict(width=size[0],height=size[1]),coordinateSystem='normalized-top-left-rectangle-on-scene-image',dropAnchor='card-center',sourceRender=dict(pdfClip=[36,50,555,785],rotation=90,scale=1.8),cards=cards,commands=commands,sourcePdf=f'assets/cambridge-sample-volume{vol}.pdf',sourceLabel=f'Cambridge Sample Papers Volume {vol} (2018) · Starters Speaking · PDF {scene_page} (scene), {cards_page} (cards)',notice_vi='Tranh và thẻ được trích từ sách mẫu của mẹ. Các lượt chỉ và đặt thẻ này do khu vườn biên soạn để luyện thêm, không phải đáp án hay điểm thi Cambridge.')
(ROOT/'speaking-scene.json').write_text(json.dumps(output,ensure_ascii=False,indent=2))
print('Built 16 original object-card crops and 24 visually grounded authored speaking commands.')
