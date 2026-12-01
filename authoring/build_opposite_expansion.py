"""Build 100 additional original bilingual antonym cards with simple sample lines."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'dist/story-opposites-extra.js'

# English terms, concise Vietnamese glosses, category, a picture-friendly noun,
# noun gloss, and original emoji illustrations.
adjectives = [
('warm','ấm','cool','mát','weather','soup','bát súp','🥣','🧊'),
('sunny','có nắng','cloudy','nhiều mây','weather','day','ngày','🌞','☁️'),
('windy','nhiều gió','still','lặng gió','weather','afternoon','buổi chiều','🍃','🌤️'),
('foggy','có sương mù','clear','quang đãng','weather','morning','buổi sáng','🌫️','🌤️'),
('frozen','đông đá','melted','đã tan','weather','puddle','vũng nước','🧊','💧'),
('raw','còn sống','cooked','đã nấu chín','food','egg','quả trứng','🥚','🍳'),
('fresh','tươi','stale','đã cũ','food','bread','ổ bánh mì','🥬','🍞'),
('sweet','ngọt','sour','chua','food','lemon','quả chanh','🍰','🍋'),
('ripe','chín','unripe','chưa chín','food','banana','quả chuối','🍌','🍏'),
('spicy','cay','mild','không cay','food','soup','bát súp','🌶️','🥣'),
('delicious','ngon','tasteless','nhạt vị','food','meal','bữa ăn','😋','😐'),
('bright','sáng','dim','mờ; tối','home','lamp','chiếc đèn','💡','🕯️'),
('expensive','đắt','cheap','rẻ','games','toy','món đồ chơi','💎','🪀'),
('polite','lịch sự','impolite','bất lịch sự','friendship','greeting','lời chào','🙂','🙄'),
('honest','thật thà','dishonest','không thật thà','friendship','friend','người bạn','🤝','🤥'),
('fair','công bằng','unfair','không công bằng','games','rule','luật chơi','⚖️','⚠️'),
('careful','cẩn thận','careless','bất cẩn','safety','child','bạn nhỏ','🧐','😵'),
('helpful','hay giúp đỡ','unhelpful','không giúp đỡ','friendship','friend','người bạn','🫶','🙅'),
('friendly','thân thiện','unfriendly','không thân thiện','feelings','dog','chú chó','🐶','🐕‍🦺'),
('patient','kiên nhẫn','impatient','thiếu kiên nhẫn','feelings','child','bạn nhỏ','🧘','⏱️'),
('lucky','may mắn','unlucky','kém may mắn','feelings','day','ngày','🍀','🌧️'),
('possible','có thể','impossible','không thể','learning','task','nhiệm vụ','✅','🚫'),
('useful','có ích','useless','không có ích','learning','tool','dụng cụ','🧰','🗑️'),
('important','quan trọng','unimportant','không quan trọng','learning','clue','manh mối','🔑','🪶'),
('comfortable','thoải mái','uncomfortable','không thoải mái','home','chair','chiếc ghế','🛋️','🪑'),
('interesting','thú vị','boring','nhàm chán','learning','book','quyển sách','📚','🥱'),
('funny','buồn cười','serious','nghiêm túc','story-life','story','câu chuyện','😂','📖'),
('generous','hào phóng','selfish','ích kỷ','friendship','child','bạn nhỏ','🎁','🙈'),
('energetic','tràn đầy năng lượng','tired','mệt','feelings','puppy','chú chó con','🐕','😴'),
('sleepy','buồn ngủ','awake','tỉnh táo','feelings','child','bạn nhỏ','😴','🌞'),
('bored','chán','interested','hứng thú','feelings','reader','bạn đọc sách','🥱','🤓'),
('certain','chắc chắn','uncertain','không chắc chắn','feelings','answer','câu trả lời','✅','❔'),
('correct','đúng','incorrect','không đúng','learning','answer','câu trả lời','✔️','✖️'),
('equal','bằng nhau','unequal','không bằng nhau','learning','share','phần chia','🟰','⚖️'),
('beautiful','đẹp','plain','đơn giản','story-life','dress','chiếc váy','👗','👚'),
('steep','dốc đứng','gentle','thoai thoải','movement','hill','ngọn đồi','⛰️','🌄'),
('flat','phẳng','curved','cong','shapes','road','con đường','➖','〰️'),
('loose','lỏng','tight','chặt','clothes','shoelace','dây giày','🪢','👟'),
('crowded','đông đúc','spacious','rộng rãi','town','room','căn phòng','👥','🏠'),
('rare','hiếm','common','phổ biến','nature','bird','loài chim','🦜','🐦'),
('visible','nhìn thấy được','invisible','không nhìn thấy được','science','star','ngôi sao','⭐','✨'),
('natural','tự nhiên','artificial','nhân tạo','nature','flower','bông hoa','🌻','🌼'),
('modern','hiện đại','ancient','cổ xưa','town','bridge','cây cầu','🌉','🏛️'),
('public','công cộng','private','riêng tư','town','garden','khu vườn','🏞️','🌷'),
('indoor','trong nhà','outdoor','ngoài trời','games','game','trò chơi','🎲','⚽'),
('online','trực tuyến','offline','ngoại tuyến','technology','game','trò chơi','🌐','📴'),
('digital','kỹ thuật số','analogue','analog','technology','clock','đồng hồ','⌚','🕰️'),
('active','đang hoạt động','inactive','không hoạt động','science','volcano','núi lửa','🌋','🪨'),
('flexible','dẻo; linh hoạt','rigid','cứng; khó uốn','texture','ruler','thước kẻ','〰️','📏'),
('stretchy','co giãn','stiff','cứng; khó uốn','texture','fabric','tấm vải','🧶','🪵'),
('fragile','dễ vỡ','sturdy','chắc chắn','strength','cup','chiếc cốc','🥚','🥤'),
('sticky','dính','slippery','trơn','texture','floor','sàn nhà','🍯','🧼'),
('smooth','nhẵn','rough','nhám','texture','stone','hòn đá','🪨','🪵'),
('sharp','sắc','blunt','cùn','daily-life','pencil','bút chì','✏️','🖍️'),
('pointed','nhọn','rounded','tròn đầu','shapes','pencil tip','đầu bút chì','📍','⚪'),
('dull','xỉn màu','shiny','sáng bóng','colours','coin','đồng xu','🪙','✨'),
('available','có sẵn','unavailable','không có sẵn','daily-life','seat','chỗ ngồi','🪑','🚫'),
('single','đơn','double','đôi','home','sock','chiếc tất','🧦','🧦'),
('complete','hoàn chỉnh','incomplete','chưa hoàn chỉnh','learning','puzzle','bức tranh ghép','🧩','🧩'),
('familiar','quen thuộc','unfamiliar','lạ lẫm','feelings','song','bài hát','🎵','❔'),
('famous','nổi tiếng','unknown','chưa được biết đến','story-life','inventor','nhà phát minh','🌟','🔎'),
('pleasant','dễ chịu','unpleasant','khó chịu','weather','smell','mùi hương','🌸','🤧'),
('cheerful','vui vẻ','gloomy','u ám','feelings','face','khuôn mặt','😁','🌧️'),
('confident','tự tin','shy','rụt rè','feelings','speaker','người nói','🎤','🙈'),
('calm','bình tĩnh','worried','lo lắng','feelings','child','bạn nhỏ','🧘','😟'),
('hopeful','đầy hy vọng','hopeless','không còn hy vọng','feelings','plan','kế hoạch','🌈','🌧️'),
('likely','có khả năng','unlikely','ít có khả năng','learning','guess','dự đoán','🔮','❔'),
('successful','thành công','unsuccessful','chưa thành công','learning','project','dự án','🏆','🛠️'),
('ordinary','bình thường','special','đặc biệt','feelings','day','ngày','📅','🎉'),
('curly','xoăn','straight','thẳng','appearance','hair','mái tóc','👩‍🦱','💇'),
]

verbs = [
('add','thêm','remove','bỏ đi','actions','the blue block','the blue block','khối hình màu xanh','khối hình màu xanh','➕','➖'),
('borrow','mượn','lend','cho mượn','daily-life','a book from a friend','a book to a friend','quyển sách từ bạn','quyển sách cho bạn','📚','🤝'),
('catch','bắt lấy','throw','ném','games','the ball','the ball','quả bóng','quả bóng','👐','⚾'),
('build','xây','destroy','phá hủy','games','the sandcastle','the sandcastle','lâu đài cát','lâu đài cát','🏰','🧱'),
('carry','mang','drop','làm rơi','daily-life','the basket','the basket','chiếc giỏ','chiếc giỏ','🧺','🧺'),
('climb','leo lên','descend','đi xuống','movement','the hill','the hill','ngọn đồi','ngọn đồi','🧗','⬇️'),
('connect','nối','disconnect','ngắt kết nối','technology','the two wires','the two wires','hai sợi dây điện','hai sợi dây điện','🔌','✂️'),
('create','tạo ra','delete','xóa','technology','a drawing','a drawing','bức tranh','bức tranh','🎨','🗑️'),
('fold','gấp','unfold','mở ra','daily-life','the map','the map','tấm bản đồ','tấm bản đồ','🗺️','🗺️'),
('gather','gom lại','scatter','rải ra','actions','the paper stars','the paper stars','những ngôi sao giấy','những ngôi sao giấy','⭐','✨'),
('join','ghép lại','separate','tách ra','learning','the two shapes','the two shapes','hai hình','hai hình','🧩','🔹'),
('learn','học','forget','quên','learning','a new word','a new word','từ mới','từ mới','📖','💭'),
('pack','đóng gói','unpack','mở đồ ra','daily-life','your suitcase','your suitcase','va li của con','va li của con','🧳','🧳'),
('plant','trồng','harvest','thu hoạch','nature','the carrots','the carrots','những củ cà rốt','những củ cà rốt','🌱','🥕'),
('tie','buộc','untie','tháo nút','actions','the ribbon','the ribbon','dải ruy băng','dải ruy băng','🎀','🎀'),
('turn on','bật','turn off','tắt','home','the lamp','the lamp','chiếc đèn','chiếc đèn','💡','🌑'),
('hide','giấu','show','cho xem','story-life','the treasure map','the treasure map','bản đồ kho báu','bản đồ kho báu','🗺️','🗺️'),
('save','tiết kiệm','spend','tiêu','daily-life','your coins','your coins','những đồng xu của con','những đồng xu của con','🐷','🪙'),
('cover','đậy lại','uncover','mở nắp','home','the lunch bowl','the lunch bowl','bát ăn trưa','bát ăn trưa','🥣','🥣'),
('lock','khóa','unlock','mở khóa','actions','the garden gate','the garden gate','cổng khu vườn','cổng khu vườn','🔒','🔓'),
]

locations = [
('east','phía đông','west','phía tây','direction','The library is','thư viện','of the park','of the park','ở phía đông của','🏫','🏫'),
('up','lên trên','down','xuống dưới','movement','The balloon moves','quả bóng bay','the hill','the hill','lên / xuống ngọn đồi','🎈','🎈'),
('forward','về phía trước','backward','về phía sau','movement','The robot takes a step','chú rô-bốt bước','now','now','về phía trước / phía sau','🤖','🤖'),
('uphill','lên dốc','downhill','xuống dốc','movement','The friends walk','các bạn đi bộ','along the path','along the path','lên dốc / xuống dốc theo lối mòn','🥾','🥾'),
('clockwise','theo chiều kim đồng hồ','anticlockwise','ngược chiều kim đồng hồ','direction','The wheel turns','chiếc bánh xe quay','slowly','slowly','theo chiều kim đồng hồ / ngược chiều kim đồng hồ','🔄','🔃'),
('towards','về phía','away','ra xa','direction','The bird flies','con chim bay','the tall tree','from the tall tree','về phía / ra xa cây cao','🐦','🐦'),
('along','dọc theo','across','băng qua','position','The child walks','bạn nhỏ đi bộ','the path','the bridge','dọc theo / băng qua','🚶','🌉'),
('vertical','thẳng đứng','horizontal','nằm ngang','position','The line is','đường kẻ','on the page','on the page','thẳng đứng / nằm ngang trên trang','📏','📐'),
('here','ở đây','there','ở đằng kia','position','The star is','ngôi sao ở','beside me','beside the moon','ở đây / ở đằng kia','⭐','🌙'),
('inwards','vào trong','outwards','ra ngoài','direction','The door opens','cánh cửa mở','towards the room','towards the garden','vào trong / ra ngoài','🚪','🚪'),
]

def adjective_examples(word, vi, noun, noun_vi):
    return [
      [f'The {noun} is {word}.', f'{noun_vi.capitalize()} này {vi}.'],
      [f'Look at this {word} {noun}.', f'Nhìn {noun_vi} {vi} này.'],
      [f'Is the {noun} {word}?', f'{noun_vi.capitalize()} có {vi} không?'],
      [f'I think this {noun} looks {word}.', f'Tớ nghĩ {noun_vi} này trông {vi}.'],
    ]
def verb_examples(word, vi, context, context_vi):
    return [
      [f'I can {word} {context}.', f'Mình có thể {vi} {context_vi}.'],
      [f'Can you {word} {context}?', f'Con có thể {vi} {context_vi} không?'],
      [f'Let us {word} {context}.', f'Mình cùng {vi} {context_vi} nhé.'],
      [f'We can {word} {context} together.', f'Cả đội có thể cùng {vi} {context_vi}.'],
    ]
def location_examples(word, vi, lead, subject_vi, tail, tail_vi):
    examples = {
      'east': [['The library is east of the park.','Thư viện nằm ở phía đông công viên.'],['Walk east to reach the river.','Đi về phía đông để tới con sông.'],['Turn east at the corner.','Rẽ về phía đông ở góc đường.'],['Which way is east?','Hướng đông là hướng nào?']],
      'west': [['The library is west of the park.','Thư viện nằm ở phía tây công viên.'],['Walk west to reach the river.','Đi về phía tây để tới con sông.'],['Turn west at the corner.','Rẽ về phía tây ở góc đường.'],['Which way is west?','Hướng tây là hướng nào?']],
      'up': [['The balloon floats up.','Quả bóng bay nổi lên.'],['Look up at the stars.','Hãy nhìn lên các ngôi sao.'],['Move the arrow up.','Di chuyển mũi tên lên trên.'],['Shall we go up the hill?','Mình lên đồi nhé?']],
      'down': [['The balloon floats down.','Quả bóng bay hạ xuống.'],['Look down at the path.','Hãy nhìn xuống lối đi.'],['Move the arrow down.','Di chuyển mũi tên xuống dưới.'],['Shall we go down the hill?','Mình xuống đồi nhé?']],
      'forward': [['The robot takes one step forward.','Chú rô-bốt bước một bước về phía trước.'],['Please move forward.','Con hãy tiến lên phía trước.'],['The team walks forward together.','Cả đội cùng đi về phía trước.'],['Can you point forward?','Con có thể chỉ về phía trước không?']],
      'backward': [['The robot takes one step backward.','Chú rô-bốt bước một bước về phía sau.'],['Please move backward.','Con hãy lùi về phía sau.'],['The team walks backward together.','Cả đội cùng đi về phía sau.'],['Can you point backward?','Con có thể chỉ về phía sau không?']],
      'uphill': [['We walk uphill on the path.','Chúng mình đi lên dốc theo lối mòn.'],['The little cart rolls uphill.','Chiếc xe nhỏ lăn lên dốc.'],['Can you walk uphill?','Con đi lên dốc được không?'],['Let us climb uphill together.','Cùng leo lên dốc nhé.']],
      'downhill': [['We walk downhill on the path.','Chúng mình đi xuống dốc theo lối mòn.'],['The little cart rolls downhill.','Chiếc xe nhỏ lăn xuống dốc.'],['Can you walk downhill?','Con đi xuống dốc được không?'],['Let us go downhill together.','Cùng đi xuống dốc nhé.']],
      'clockwise': [['The wheel turns clockwise.','Bánh xe quay theo chiều kim đồng hồ.'],['Draw a clockwise circle.','Vẽ một vòng tròn theo chiều kim đồng hồ.'],['Turn the knob clockwise.','Vặn núm theo chiều kim đồng hồ.'],['Does the arrow move clockwise?','Mũi tên có di chuyển theo chiều kim đồng hồ không?']],
      'anticlockwise': [['The wheel turns anticlockwise.','Bánh xe quay ngược chiều kim đồng hồ.'],['Draw an anticlockwise circle.','Vẽ một vòng tròn ngược chiều kim đồng hồ.'],['Turn the knob anticlockwise.','Vặn núm ngược chiều kim đồng hồ.'],['Does the arrow move anticlockwise?','Mũi tên có di chuyển ngược chiều kim đồng hồ không?']],
      'towards': [['The bird flies towards the tree.','Con chim bay về phía cái cây.'],['Walk towards the garden gate.','Đi về phía cổng vườn.'],['The puppy runs towards Bông.','Chú chó con chạy về phía Bông.'],['Can you move towards the star?','Con có thể đi về phía ngôi sao không?']],
      'away': [['The bird flies away from the tree.','Con chim bay ra xa cái cây.'],['Walk away from the garden gate.','Đi ra xa cổng vườn.'],['The puppy runs away from the pond.','Chú chó con chạy ra xa cái ao.'],['Can you move away from the star?','Con có thể đi ra xa ngôi sao không?']],
      'along': [['The child walks along the path.','Bạn nhỏ đi dọc theo lối mòn.'],['We ride bikes along the river.','Chúng mình đạp xe dọc theo con sông.'],['Walk along the garden wall.','Đi dọc theo bức tường vườn.'],['Can you follow the path along the hill?','Con đi theo lối dọc sườn đồi được không?']],
      'across': [['The child walks across the bridge.','Bạn nhỏ đi qua cây cầu.'],['We ride bikes across the park.','Chúng mình đạp xe băng qua công viên.'],['Walk across the garden.','Đi băng qua khu vườn.'],['Can you swim across the pool?','Con bơi qua hồ được không?']],
      'vertical': [['Draw a vertical line.','Vẽ một đường thẳng đứng.'],['The flagpole is vertical.','Cột cờ dựng thẳng đứng.'],['Stand the card vertically.','Dựng tấm thẻ theo chiều thẳng đứng.'],['Can you find a vertical line?','Con tìm được một đường thẳng đứng không?']],
      'horizontal': [['Draw a horizontal line.','Vẽ một đường nằm ngang.'],['The shelf is horizontal.','Cái kệ nằm ngang.'],['Place the card horizontally.','Đặt tấm thẻ theo chiều nằm ngang.'],['Can you find a horizontal line?','Con tìm được một đường nằm ngang không?']],
      'here': [['Put the star here.','Đặt ngôi sao ở đây.'],['Come here, please.','Mời con lại đây.'],['The book is here on the table.','Quyển sách ở đây trên bàn.'],['Can you stand here?','Con đứng ở đây được không?']],
      'there': [['Put the star there.','Đặt ngôi sao ở đằng kia.'],['Look over there, please.','Mời con nhìn sang đằng kia.'],['The book is there on the table.','Quyển sách ở đằng kia trên bàn.'],['Can you stand there?','Con đứng ở đằng kia được không?']],
      'inwards': [['The door opens inwards.','Cánh cửa mở vào trong.'],['Push the door inwards.','Đẩy cánh cửa vào trong.'],['The gate swings inwards.','Cánh cổng mở vào trong.'],['Does the door move inwards?','Cánh cửa có mở vào trong không?']],
      'outwards': [['The door opens outwards.','Cánh cửa mở ra ngoài.'],['Push the door outwards.','Đẩy cánh cửa ra ngoài.'],['The gate swings outwards.','Cánh cổng mở ra ngoài.'],['Does the door move outwards?','Cánh cửa có mở ra ngoài không?']],
    }
    return examples[word]

extra=[]
for a,av,b,bv,group,noun,noun_vi,emoji_a,emoji_b in adjectives:
    extra.append({
      'a':a,'av':av,'b':b,'bv':bv,'group':group,'kind':'adjective',
      'emojiA':emoji_a,'emojiB':emoji_b,
      'examplesA':adjective_examples(a,av,noun,noun_vi),
      'examplesB':adjective_examples(b,bv,noun,noun_vi),
    })
for a,av,b,bv,group,object_a,object_b,object_vi_a,object_vi_b,emoji_a,emoji_b in verbs:
    extra.append({
      'a':a,'av':av,'b':b,'bv':bv,'group':group,'kind':'verb',
      'emojiA':emoji_a,'emojiB':emoji_b,
      'examplesA':verb_examples(a,av,object_a,object_vi_a),
      'examplesB':verb_examples(b,bv,object_b,object_vi_b),
    })
for a,av,b,bv,group,lead,subject_vi,tail_a,tail_b,tail_vi,emoji_a,emoji_b in locations:
    extra.append({
      'a':a,'av':av,'b':b,'bv':bv,'group':group,'kind':'direction',
      'emojiA':emoji_a,'emojiB':emoji_b,
      'examplesA':location_examples(a,av,lead,subject_vi,tail_a,tail_vi),
      'examplesB':location_examples(b,bv,lead,subject_vi,tail_b,tail_vi),
    })
if len(adjectives)!=70 or len(verbs)!=20 or len(locations)!=10 or len(extra)!=100:
    raise ValueError(f'Expected 70+20+10 new pairs; got {len(adjectives)}+{len(verbs)}+{len(locations)}={len(extra)}')
for i,pair in enumerate(extra,50):
    pair['id']=f'opposite-{i}'
    pair['artA']=pair['emojiA']
    pair['artB']=pair['emojiB']
for pair in extra:
    for side in ('A','B'):
        term=pair['a' if side=='A' else 'b']
        if len(pair['examples'+side])!=4 or not all(term.lower() in line[0].lower() for line in pair['examples'+side]):
            raise ValueError(f"Sample sentences need to include {term}")
glossary={}
for pair in extra:
    glossary[pair['a'].lower()]=pair['av']
    glossary[pair['b'].lower()]=pair['bv']
OUT.write_text('export const extendedOppositePairs = '+json.dumps(extra,ensure_ascii=False,indent=1)+';\nexport const extendedOppositeGlossary = '+json.dumps(glossary,ensure_ascii=False,indent=1)+';\n',encoding='utf-8')
print(f'Created {len(extra)} new pairs; {len(extra)*8} new bilingual sample lines.')
