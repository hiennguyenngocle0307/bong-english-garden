import json, pathlib, math, wave, struct

ROOT=pathlib.Path(__file__).parent/'dist'

def unit(level,slug,title,english,emoji,words,rule,example,meaning,q,options,answer,explain):
    return dict(id=f'{level}-{slug}',level=level,title=title,english=english,emoji=emoji,
      words=[dict(en=w[0],vi=w[1],emoji=w[2],audio=f'assets/words/{w[0].replace(" ","-")}.mp3') for w in words],
      rule=rule,example=example,meaning=meaning,question=q,options=options,answer=answer,explain=explain,
      exampleAudio=f'assets/words/{level}-{slug}-example.mp3')

units=[
unit('starters','animals','Những người bạn nhỏ','Animal friends','🐻',[('bear','gấu','🐻'),('cat','mèo','🐈'),('dog','chó','🐕'),('frog','ếch','🐸')],
 'Dùng “This is a…” để giới thiệu một con vật ở gần con.','This is a bear.','Đây là một chú gấu.','Chọn câu đúng để giới thiệu một chú mèo.',['This is a cat.','This are a cat.','These is a cat.'],0,'“This is a cat.” nghĩa là “Đây là một chú mèo.” Một con vật dùng “This is a…”.'),
unit('starters','colours','Sắc màu khu vườn','Garden colours','🌈',[('pink','màu hồng','🌸'),('purple','màu tím','🪻'),('yellow','màu vàng','🌻'),('green','màu xanh lá','🍃')],
 'Tính từ chỉ màu đứng trước tên đồ vật: a + màu + đồ vật.','It is a pink flower.','Đó là một bông hoa màu hồng.','“Một bông hoa màu hồng” nói thế nào?',['a flower pink','a pink flower','pink a flower'],1,'Trong tiếng Anh, màu đứng trước danh từ: “a pink flower”.'),
unit('starters','family','Gia đình yêu thương','My lovely family','🏡',[('mother','mẹ','👩'),('father','bố','👨'),('sister','chị hoặc em gái','👧'),('brother','anh hoặc em trai','👦')],
 '“My” có nghĩa là “của con / của tôi”. Đặt “my” trước tên người thân.','This is my mother.','Đây là mẹ của con.','Điền từ còn thiếu: This is ___ mother.',['I','me','my'],2,'“My mother” là “mẹ của con”. “I” là chủ ngữ, còn “my” chỉ sự sở hữu.'),
unit('starters','food','Bữa tiệc trái cây','A little fruit picnic','🍓',[('apple','quả táo','🍎'),('banana','quả chuối','🍌'),('milk','sữa','🥛'),('bread','bánh mì','🍞')],
 'Dùng “I like…” để nói con thích một món. Với các loại quả nói chung, thường dùng số nhiều.','I like apples.','Con thích táo.','Chọn cách nói “Con thích chuối”.',['I likes bananas.','I like bananas.','I liking bananas.'],1,'Chủ ngữ “I” đi với “like”: “I like bananas.”'),
unit('starters','school','Chiếc cặp của Bông','In my school bag','🎒',[('book','quyển sách','📖'),('pencil','bút chì','✏️'),('ruler','thước kẻ','📏'),('teacher','giáo viên','👩‍🏫')],
 '“What is this?” dùng để hỏi “Đây là cái gì?”. Trả lời “It is a…”.','It is a book.','Đó là một quyển sách.','Trả lời câu “What is this?” khi thấy một chiếc bút chì.',['It is a pencil.','They are pencil.','It are a pencil.'],0,'Một chiếc bút chì là “a pencil”. Dùng “It is a pencil.”'),
unit('starters','home','Ngôi nhà nhỏ','Our cosy home','🛋️',[('bed','giường','🛏️'),('chair','ghế','🪑'),('table','bàn','🪵'),('garden','khu vườn','🌷')],
 '“On” nghĩa là “ở trên”, “under” nghĩa là “ở dưới”. Con có thể thử đặt gấu bông lên ghế rồi xuống dưới ghế.','The book is on the table.','Quyển sách ở trên bàn.','Điền từ để nói “Quyển sách ở dưới bàn”: The book is ___ the table.',['on','under','in'],1,'“Under the table” nghĩa là “ở dưới bàn”.'),
unit('movers','weather','Hôm nay trời thế nào?','Wonderful weather','🌤️',[('sunny','có nắng','☀️'),('cloudy','nhiều mây','☁️'),('windy','có gió','🌬️'),('rainbow','cầu vồng','🌈')],
 'Hỏi thời tiết bằng “What is the weather like?”. Trả lời “It is…” và một tính từ.','It is sunny today.','Hôm nay trời có nắng.','Chọn cách nói đúng về thời tiết.',['It is sunny.','It has sunny.','It sunny is.'],0,'“It is sunny.” là câu có đủ chủ ngữ và động từ, nghĩa là “Trời có nắng”.'),
unit('movers','town','Dạo quanh thị trấn','Around our town','🏘️',[('library','thư viện','📚'),('hospital','bệnh viện','🏥'),('cinema','rạp chiếu phim','🎬'),('market','chợ','🧺')],
 '“Opposite” là “đối diện”. “Next to” là “bên cạnh”. Dùng chúng để chỉ vị trí.','The library is opposite the hospital.','Thư viện đối diện bệnh viện.','“Bên cạnh rạp chiếu phim” là gì?',['under the cinema','next to the cinema','opposite the cinema'],1,'“Next to” nghĩa là “bên cạnh”. “Opposite” nghĩa là “đối diện”.'),
unit('movers','health','Chăm sóc bản thân','Feeling well','🩺',[('headache','đau đầu','🤕'),('doctor','bác sĩ','🧑‍⚕️'),('tired','mệt','🥱'),('toothache','đau răng','🦷')],
 '“I have got a…” dùng để nói con đang bị một cơn đau, ví dụ “a headache”.','I have got a headache.','Con bị đau đầu.','“Đau răng” trong tiếng Anh là gì?',['headache','toothache','earache'],1,'“Tooth” là răng, “toothache” là đau răng.'),
unit('movers','weekend','Cuối tuần vui vẻ','A happy weekend','🧺',[('picnic','buổi dã ngoại','🧺'),('lake','hồ','🏞️'),('forest','rừng','🌲'),('waterfall','thác nước','💦')],
 'Khi kể việc đã xảy ra, dùng quá khứ đơn. “Go” đổi thành “went”.','We went to the lake yesterday.','Hôm qua chúng con đã đến hồ.','Điền từ đúng: We ___ to the park yesterday.',['go','going','went'],2,'“Yesterday” là hôm qua. Quá khứ của “go” là “went”.'),
unit('movers','day','Một ngày của Bông','My everyday adventures','⏰',[('morning','buổi sáng','🌅'),('homework','bài tập về nhà','📝'),('always','luôn luôn','🔁'),('sometimes','thỉnh thoảng','🗓️')],
 'Dùng hiện tại đơn để kể thói quen. Với “she/he”, động từ thường thêm -s hoặc -es.','She always reads in the evening.','Bạn ấy luôn đọc sách vào buổi tối.','Chọn từ đúng: She ___ a book every day.',['read','reads','reading'],1,'Chủ ngữ “she” ở hiện tại đơn đi với “reads”.'),
unit('movers','describe','Ai cao hơn nhỉ?','Big, bigger, biggest','🦒',[('tall','cao','🦒'),('strong','khỏe','💪'),('curly','xoăn','🌀'),('straight','thẳng','📏')],
 'So sánh hai người: tính từ ngắn + -er + than. “Taller than” nghĩa là “cao hơn”.','The giraffe is taller than the bear.','Hươu cao cổ cao hơn chú gấu.','Chọn từ đúng: The giraffe is ___ than the bear.',['tallest','taller','tall'],1,'So sánh hai con vật dùng “taller than”. “Tallest” là cao nhất trong một nhóm.'),
unit('flyers','adventure','Chuyến phiêu lưu kỳ diệu','A magical adventure','🏰',[('castle','lâu đài','🏰'),('cave','hang động','🪨'),('bridge','cây cầu','🌉'),('adventure','cuộc phiêu lưu','🧭')],
 'Dùng quá khứ tiếp diễn để nói việc đang diễn ra trong quá khứ: was/were + động từ -ing.','We were walking when it started to rain.','Chúng con đang đi bộ thì trời bắt đầu mưa.','Điền từ đúng: We ___ walking when it started to rain.',['was','were','are'],1,'“We” đi với “were” trong quá khứ tiếp diễn: “We were walking…”.'),
unit('flyers','time','Ngày mai đầy hứa hẹn','Tomorrow and beyond','📅',[('tomorrow','ngày mai','🌄'),('future','tương lai','🔮'),('calendar','lịch','🗓️'),('minute','phút','⏱️')],
 '“Be going to + động từ” nói về kế hoạch. Với “I”, dùng “am going to”.','I am going to visit my grandma tomorrow.','Ngày mai con dự định đến thăm bà.','Chọn câu đúng về một kế hoạch.',['I going to visit grandma.','I am going to visit grandma.','I am go to visit grandma.'],1,'Cần đủ “am going to” và động từ nguyên mẫu “visit”.'),
unit('flyers','kitchen','Tiệm bánh nhỏ','The little bakery','🧁',[('flour','bột mì','🌾'),('honey','mật ong','🍯'),('butter','bơ','🧈'),('sugar','đường','🧂')],
 '“How much” dùng với danh từ không đếm được như flour, sugar. “How many” dùng với danh từ đếm được số nhiều.','How much sugar do we need?','Chúng ta cần bao nhiêu đường?','Điền từ đúng: How ___ flour do we need?',['many','much','any'],1,'“Flour” là danh từ không đếm được nên hỏi bằng “How much flour…?”.'),
unit('flyers','journey','Hành trình khám phá','Ready for a journey','🧳',[('airport','sân bay','🛫'),('suitcase','va li','🧳'),('passenger','hành khách','🧑'),('journey','hành trình','🚆')],
 '“Have/has + quá khứ phân từ” dùng trong hiện tại hoàn thành. Quá khứ phân từ của “visit” là “visited”.','I have visited that castle.','Con đã từng đến lâu đài đó.','Chọn từ đúng: She has ___ that castle.',['visit','visited','visiting'],1,'Sau “has” ở hiện tại hoàn thành dùng quá khứ phân từ: “has visited”.'),
unit('flyers','discover','Những điều con tò mò','A curious little mind','🔬',[('science','khoa học','🔬'),('dictionary','từ điển','📗'),('geography','địa lý','🌍'),('history','lịch sử','🏛️')],
 '“Who” thay cho người; “which” có thể thay cho đồ vật hoặc con vật trong mệnh đề quan hệ.','This is the book which I borrowed.','Đây là quyển sách mà con đã mượn.','Điền từ đúng: This is the teacher ___ helped me.',['which','where','who'],2,'“The teacher” là người, nên dùng “who”.'),
unit('flyers','nature','Yêu hành tinh xanh','Our beautiful planet','🦋',[('butterfly','bướm','🦋'),('environment','môi trường','🌱'),('ocean','đại dương','🌊'),('planet','hành tinh','🌍')],
 '“Should + động từ nguyên mẫu” dùng để đưa ra lời khuyên.','We should look after our planet.','Chúng ta nên chăm sóc hành tinh của mình.','Chọn từ đúng: We should ___ our planet.',['protects','protect','protecting'],1,'Sau “should” dùng động từ nguyên mẫu không “to”: “should protect”.'),
]

def group(part,answers,manual=False,note=''):
 return dict(part=part,answers=[a if isinstance(a,list) else [a] for a in answers],manual=manual,note=note)

exams={
 'starters':dict(name='Starters',cefr='Pre A1',emoji='🌱',readingMinutes=20,
   listeningPages=list(range(4,11)),readingPages=list(range(16,24)),speakingPages=list(range(25,28)),listeningKey=11,readingKey=24,transcriptPages=list(range(12,16)),
   listening=[group(1,['Grace: girl with red racket','Alice: girl on a chair','Bill: boy in grey shorts','Matt: boy holding bread','Kim: girl in pink shirt'],True,'Nối tên với đúng người trên hình. Mẹ đối chiếu các đường nối.'),group(2,['12','duck','shell','20','lorry']),group(3,['B','A','B','A','C']),group(4,['pineapple in box: green','pineapple under lemons: purple','pineapple on computer: orange','pineapple between watermelons: blue','pineapple on board behind woman: red'],True,'Tô màu đúng vật theo lời nghe. Mẹ đối chiếu trên hình.')],
   reading=[group(1,[['no','x','✗','cross'],['yes','✓','tick'],['no','x','✗','cross'],['yes','✓','tick'],['yes','✓','tick']]),group(2,['no','no','yes','yes','yes']),group(3,['paper','ruler',['eraser','rubber'],'pencil','teacher']),group(4,['eyes','tail','people','day','food']),group(5,['table','children / kids / girl and boy','hat','3 / three','singing / whistling'],True,'Mẹ đối chiếu câu trả lời theo trang đáp án gốc, có thể có cách diễn đạt tương đương.')]),
 'movers':dict(name='Movers',cefr='A1',emoji='🦋',readingMinutes=30,
   listeningPages=list(range(28,37)),readingPages=list(range(42,57)),speakingPages=list(range(58,62)),listeningKey=37,readingKey=57,transcriptPages=list(range(38,42)),
   listening=[group(1,['Fred: purple socks, playing guitar','Vicky: laughing, next to bag','Jane: long straight hair, writing','Mark: playing piano','Daisy: hat, dancing'],True,'Nối tên với đúng người trong hình.'),group(2,[['floor','floors'],['4','four'],'dress','friends',['women','ill women','women who were ill']]),group(3,['G','C','A','H','F']),group(4,['A','B','B','B','A']),group(5,['two trees on small island: yellow','sailing boat: green',"boy’s sweater: purple",'HELLO on paper in bird’s beak','shell on rock: brown'],True,'Tô màu và viết chữ đúng vị trí. Mẹ đối chiếu trên hình.')],
   reading=[group(1,['a balcony','a panda','a helmet','stairs','a dolphin']),group(2,['C','C','A','B','C','B']),group(3,['hospital','cook','hungry','vegetables','bowl','Matt has some nice soup']),group(4,['which','at','most','eating','these']),group(5,['take a coat / their coats','hot and sunny','(black) (rain) clouds','the / their / his / a camera','(very) (big) leaves','(back) to their / Tom and Vicky’s home','surprised'],True,'Mẹ kiểm tra các cách diễn đạt được chấp nhận ở đáp án gốc.'),group(6,['a (yellow) scarf / a (purple) bag','riding / on','sitting on the seat / feeding the birds / waving','a boy and a girl / some children','Câu tự viết theo hình','Câu tự viết theo hình'],True,'Câu 1–4: mỗi câu tối đa 1 điểm; câu 5–6: mỗi câu tối đa 3 điểm. Mẹ đánh giá câu viết, không chấm máy.')]),
 'flyers':dict(name='Flyers',cefr='A2',emoji='🌟',readingMinutes=40,
   listeningPages=list(range(62,70)),readingPages=list(range(76,89)),speakingPages=list(range(92,98)),listeningKey=70,readingKey=90,transcriptPages=list(range(71,76)),
   listening=[group(1,['Emma: pink skirt, playing volleyball','William: angry man pointing to ball','Oliver: pushing other boy into sea','Daisy: hat, holding fishing net','Jack: blue shorts, holding shell'],True,'Nối tên với đúng người trong hình.'),group(2,['princes',['library','house where Jane lives','the library'],'downstairs','swing','basement']),group(3,['H','C','A','D','E']),group(4,['C','A','C','C','B']),group(5,['penguin on top of rock waving wings: grey','smaller octopus: pink','QUEEN above “of the Sea” on boat','GOLD in square on treasure box','striped fish: purple'],True,'Tô màu và viết chữ đúng vị trí. Mẹ đối chiếu trên hình.')],
   reading=[group(1,['caves','an ambulance','a dictionary','a waiter','a desert','woods','a dentist','a postcard','a motorway','a tyre']),group(2,['E','A','C','H','F']),group(3,['felt','key','nicer','bridge','sure','A new home for David']),group(4,['means','of','eating','than','has','to','so','where','for','do']),group(5,['breakfast(s)','(big) tiger (below her)','come / climb / go / get down','(very) surprised','(just) outside a / the village','afraid / frightened of','exciting and (really) kind'],True,'Mẹ đối chiếu cả ý nghĩa và các đáp án tương đương trong bản gốc.'),group(6,[['at','in'],['watching','seeing'],'been',['this','next'],['which','that']]),group(7,['Viết câu chuyện dựa trên 3 tranh, từ 20 từ trở lên.'],True,'Phần viết truyện tối đa 5 điểm. Mẹ đọc trang đáp án mẫu và nhận xét cùng Bông.')])
}

from curriculum import expand
units=expand(unit,units)

from exam_content import with_papers
examSets=with_papers(exams,group)

from build_exam_navigation import add_navigation
(ROOT/'content.json').write_text(json.dumps(add_navigation(dict(units=units,exams=exams,examSets=examSets),ROOT),ensure_ascii=False,indent=2))

# A short original chime, stored as real audio for a device sound check.
rate=22050;samples=[]
for freq in [523.25,659.25,783.99]:
 for i in range(int(rate*.28)):
  env=min(1,i/(rate*.015))*max(0,1-i/(rate*.28))
  samples.append(int(12000*env*math.sin(2*math.pi*freq*i/rate)))
 samples.extend([0]*int(rate*.04))
with wave.open(str(ROOT/'assets/audio/sound-check.wav'),'wb') as f:
 f.setnchannels(1);f.setsampwidth(2);f.setframerate(rate);f.writeframes(struct.pack('<'+'h'*len(samples),*samples))
print(f'Created {len(units)} bilingual lessons and {len(exams)} exam configurations.')
