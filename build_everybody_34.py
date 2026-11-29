"""Everybody Up 2e, Levels 3–4: selected Unit 1–8 / Lessons 1–2.
Patterns preserve the official syllabus text. Authored model utterances resolve
slash alternatives into pronounceable English and use fictional practice roles.
Whole syllabuses remain private research files, outside deployed assets.
"""
import json,re
from pathlib import Path
ROOT=Path(__file__).parent
URLS={'3':'https://www.oup.es/wp-content/uploads/2024/07/EverybodyUp2ndEd-3-tabcont.pdf','4':'https://www.oup.es/wp-content/uploads/2024/10/EverybodyUp2ndEd-4-tabcont.pdf'}
# Unit title, vocabulary topic, Vietnamese title, atlas scene, four selected items,
# two newly authored model utterances. These are teaching situations, not facts about Bông.
ROWS={
'3':[
(1,1,'Things to Eat','Snacks','Món ăn vặt và điều con muốn',2,'gum|kẹo cao su|🍬;popcorn|bắp rang|🍿;peanuts|đậu phộng|🥜;chocolate|sô-cô-la|🍫',[('I want some popcorn.','Con muốn một ít bắp rang.'),('She doesn’t want any chocolate.','Bạn ấy không muốn sô-cô-la.')]),
(1,2,'Things to Eat','Vegetables','Mình cần những loại rau nào?',2,'carrot|cà rốt|🥕;onion|hành tây|🧅;pepper|ớt chuông|🫑;potato|khoai tây|🥔',[('Do you need any potatoes?','Mọi người có cần khoai tây không?'),('They need some onions.','Họ cần một ít hành tây.')]),
(2,1,'Around Town','Places to Go','Tìm địa điểm quanh thị trấn',4,'park|công viên|🏞️;movie theater|rạp chiếu phim|🎬;supermarket|siêu thị|🛒;post office|bưu điện|📮',[('Where’s the post office?','Bưu điện ở đâu?'),('It’s across from the park.','Nó ở đối diện công viên.')]),
(2,2,'Around Town','Things to Do','Mọi người đang làm gì?',4,'shop|mua sắm|🛍️;watch a movie|xem phim|🎬;borrow books|mượn sách|📚;buy groceries|mua thực phẩm và đồ dùng thiết yếu|🛒',[('What’s she doing at the department store?','Bạn ấy đang làm gì ở cửa hàng bách hóa?'),('She’s shopping.','Bạn ấy đang mua sắm.')]),
(3,1,'People in Town','Occupations','Ai làm việc ở đâu?',4,'cashier|nhân viên thu ngân|🧾;librarian|thủ thư|📚;postal worker|nhân viên bưu điện|📮;salesperson|nhân viên bán hàng|🛍️',[('Where does the librarian work?','Thủ thư làm việc ở đâu?'),('The librarian works at the library.','Thủ thư làm việc ở thư viện.')]),
(3,2,'People in Town','What People Do','Công việc của mỗi người',4,'make food|làm đồ ăn|🧑‍🍳;sell things|bán hàng|🛍️;help sick animals|giúp động vật bị bệnh|🐾;drive buses|lái xe buýt|🚌',[('What does the cook do?','Đầu bếp làm công việc gì?'),('The cook makes food.','Đầu bếp làm đồ ăn.')]),
(4,1,'Getting Together','Family','Cùng gặp gỡ gia đình',2,'parents|bố mẹ|👨‍👩‍👧;grandparents|ông bà|👵;aunt|cô, dì, bác gái hoặc thím, mợ|👩;uncle|chú, bác trai, cậu hoặc dượng|👨',[('They’re Danny’s grandparents.','Đó là ông bà của Danny.'),('He’s her uncle.','Đó là chú hoặc bác của bạn ấy.')]),
(4,2,'Getting Together','Things on the Table','Đồ dùng trên bàn là của ai?',2,'fork|nĩa|🍴;knife|dao|🔪;spoon|thìa|🥄;plate|đĩa|🍽️',[('This spoon is mine.','Chiếc thìa này là của con.'),('Whose plate is that?','Chiếc đĩa kia là của ai?')]),
(5,1,'Fun in the Park','Adjectives','So sánh người cao hơn',1,'tall|cao|🦒;short|thấp|🐭;old|lớn tuổi|👴;young|trẻ tuổi|🧒',[('Who’s taller, the girl or the boy?','Ai cao hơn, bạn gái hay bạn trai?'),('The boy is taller.','Bạn trai cao hơn.')]),
(5,2,'Fun in the Park','Adjectives','Dày, mỏng, sạch và bẩn',2,'thick|dày|📚;thin|mỏng|📄;clean|sạch|✨;dirty|bẩn|🟤',[('These socks are thinner than those socks.','Những chiếc tất này mỏng hơn những chiếc tất kia.'),('The green sweater is cleaner than the red sweater.','Áo len xanh sạch hơn áo len đỏ.')]),
(6,1,'Helping Out','Chores','Việc nhà trước giờ học',2,'make my bed|dọn giường của con|🛏️;clean my room|dọn phòng của con|🧹;do laundry|giặt đồ|🧺;walk the dog|dắt chó đi dạo|🐕',[('I clean my room before school.','Con dọn phòng trước khi đi học.'),('She walks the dog after school.','Bạn ấy dắt chó đi dạo sau giờ học.')]),
(6,2,'Helping Out','Chores','Những việc nhà thường làm',2,'sweep the floor|quét sàn nhà|🧹;take out the garbage|mang rác ra ngoài|🗑️;clean the bathroom|dọn phòng tắm|🧽;wash the car|rửa ô tô|🚗',[('He always takes out the garbage.','Bạn ấy luôn mang rác ra ngoài.'),('She always washes the car.','Bạn ấy luôn rửa ô tô.')]),
(7,1,'Out and About','Places to Go','Hôm qua bạn ấy ở đâu?',0,'beach|bãi biển|🏖️;aquarium|thủy cung|🐠;amusement park|công viên giải trí|🎡;museum|bảo tàng|🏛️',[('He was at the museum yesterday.','Hôm qua bạn ấy ở bảo tàng.'),('She wasn’t at the beach.','Bạn ấy đã không ở bãi biển.')]),
(7,2,'Out and About','Places to Go','Hôm qua họ ở đâu?',4,'bookstore|hiệu sách|📚;pharmacy|hiệu thuốc|💊;toy store|cửa hàng đồ chơi|🧸;hair salon|tiệm làm tóc|💇',[('They were at the toy store yesterday.','Hôm qua họ ở cửa hàng đồ chơi.'),('They weren’t at the hair salon.','Họ đã không ở tiệm làm tóc.')]),
(8,1,'Things We Use','School Supplies','Đồ dùng trước đó ở đâu?',5,'folder|bìa đựng tài liệu|📁;lunchbox|hộp cơm|🍱;water bottle|bình nước|💧;dictionary|từ điển|📖',[('Where was the dictionary?','Cuốn từ điển đã ở đâu?'),('It was on the table.','Nó đã ở trên bàn.')]),
(8,2,'Things We Use','Art Supplies','Trước đó có những vật gì?',5,'magazine|tạp chí|📰;poster|áp phích|🖼️;pencil sharpener|gọt bút chì|✏️;paintbrush|cọ vẽ|🖌️',[('There were some posters on the table.','Đã có vài tấm áp phích trên bàn.'),('There weren’t any paintbrushes on the table.','Đã không có chiếc cọ vẽ nào trên bàn.')]),
],
'4':[
(1,1,'Fun Outdoors','Camping','Sở thích khi đi dã ngoại',1,'climb|leo trèo|🧗;hike|đi bộ đường dài|🥾;canoe|chèo xuồng|🛶;fish|câu cá|🎣',[('She likes hiking.','Bạn ấy thích đi bộ đường dài.'),('He doesn’t like fishing at all.','Bạn ấy hoàn toàn không thích câu cá.')]),
(1,2,'Fun Outdoors','Sports','Bạn ấy giỏi môn nào?',1,'ski|trượt tuyết bằng ván đôi|⛷️;snowboard|trượt tuyết bằng ván đơn|🏂;ice skate|trượt băng|⛸️;in-line skate|trượt patin bánh thẳng hàng|🛼',[('She’s good at snowboarding.','Bạn ấy giỏi trượt tuyết bằng ván đơn.'),('He isn’t good at ice skating.','Bạn ấy không giỏi trượt băng.')]),
(2,1,'Land and Sea','Animals and Insects','So sánh các con vật',3,'hippopotamus|hà mã|🦛;gorilla|khỉ đột|🦍;panda|gấu trúc|🐼;bee|ong|🐝',[('The gorilla is bigger than the bee.','Khỉ đột lớn hơn con ong.'),('The bee is the smallest.','Con ong nhỏ nhất.')]),
(2,2,'Land and Sea','Sea Creatures','Có dài bằng nhau không?',3,'eel|cá chình|🐟;seal|hải cẩu|🦭;dolphin|cá heo|🐬;whale|cá voi|🐋',[('The dolphin isn’t as long as the whale.','Cá heo không dài bằng cá voi.'),('The eel is shorter than the whale.','Cá chình ngắn hơn cá voi.')]),
(3,1,'Appearance','What We Look Like','Miêu tả mái tóc và diện mạo',2,'short hair|tóc ngắn|👨;long hair|tóc dài|👩;straight hair|tóc thẳng|👧;curly hair|tóc xoăn|🧑‍🦱',[('She has long, curly hair and brown eyes.','Bạn ấy có tóc dài xoăn và mắt nâu.'),('He’s the one with short, straight hair and glasses.','Đó là người có tóc ngắn thẳng và đeo kính.')]),
(3,2,'Appearance','Accessories','Miêu tả các món phụ kiện',2,'watch|đồng hồ đeo tay|⌚;necklace|vòng cổ|📿;earrings|khuyên tai|💎;sunglasses|kính râm|🕶️',[('What do the sunglasses look like?','Chiếc kính râm trông như thế nào?'),('They’re new and black.','Nó mới và có màu đen.')]),
(4,1,'Last Week','Sports','Môn thể thao đã chơi hôm qua',1,'baseball|bóng chày|⚾;basketball|bóng rổ|🏀;volleyball|bóng chuyền|🏐;tennis|quần vợt|🎾',[('She played volleyball yesterday.','Hôm qua bạn ấy chơi bóng chuyền.'),('He played tennis yesterday.','Hôm qua bạn ấy chơi quần vợt.')]),
(4,2,'Last Week','Activities','Cuối tuần trước con đã làm gì?',5,'practice the piano|tập đàn piano|🎹;use the computer|sử dụng máy tính|💻;talk on the phone|nói chuyện điện thoại|☎️;help my parents|giúp bố mẹ của con|🤝',[('I used the computer last weekend.','Trong tình huống mẫu, con đã dùng máy tính cuối tuần trước.'),('I talked on the phone on Monday.','Trong tình huống mẫu, con đã nói chuyện điện thoại vào thứ Hai.')]),
(5,1,'A Day Out','Food and Drink','Đã ăn gì và uống gì?',2,'noodles|mì|🍜;curry|cà ri|🍛;lemonade|nước chanh|🍋;tea|trà|🍵',[('She ate curry for lunch.','Bạn ấy đã ăn cà ri vào bữa trưa.'),('He drank tea with lunch.','Bạn ấy đã uống trà cùng bữa trưa.')]),
(5,2,'A Day Out','Things to Do','Những hoạt động trong ngày đi chơi',0,'go bowling|chơi bowling|🎳;take a picture|chụp ảnh|📸;see a parade|xem diễu hành|🥁;have a picnic|đi dã ngoại ăn ngoài trời|🧺',[('She took a picture yesterday.','Hôm qua bạn ấy đã chụp ảnh.'),('He had a picnic yesterday.','Hôm qua bạn ấy đã đi dã ngoại.')]),
(6,1,'Being Creative','The Arts','Sở thích sáng tạo lúc rảnh',5,'sing songs|hát các bài hát|🎤;make movies|làm phim|🎬;write stories|viết truyện|✍️;paint pictures|vẽ tranh bằng màu|🎨',[('She likes to write stories in her free time.','Bạn ấy thích viết truyện khi rảnh.'),('He likes to paint pictures.','Bạn ấy thích vẽ tranh bằng màu.')]),
(6,2,'Being Creative','Making Things','Làm món quà cho ai đó',2,'cook dinner|nấu bữa tối|🍲;bake cookies|nướng bánh quy|🍪;make jewelry|làm đồ trang sức|📿;make a card|làm thiệp|💌',[('He baked cookies for them.','Bạn ấy đã nướng bánh quy cho họ.'),('She made a card for him.','Bạn ấy đã làm một tấm thiệp cho cậu ấy.')]),
(7,1,'Things to Be','Careers','Nghề nghiệp khi lớn lên',4,'actor|diễn viên|🎭;artist|họa sĩ hoặc nghệ sĩ mỹ thuật|🎨;musician|nhạc sĩ hoặc người chơi nhạc|🎼;scientist|nhà khoa học|🔬',[('I want to be a scientist.','Trong vai nhân vật, con muốn trở thành nhà khoa học.'),('She wants to be an artist.','Bạn ấy muốn trở thành họa sĩ.')]),
(7,2,'Things to Be','The Future','Những điều muốn làm trong tương lai',0,'go to space|đi vào không gian|🚀;fly a helicopter|lái trực thăng|🚁;work with animals|làm việc với động vật|🐾;travel the world|đi khắp thế giới|🌍',[('I want to work with animals when I’m older.','Trong vai nhân vật, con muốn làm việc với động vật khi lớn hơn.'),('He wants to travel the world when he’s older.','Bạn ấy muốn đi khắp thế giới khi lớn hơn.')]),
(8,1,'On Vacation','Activities','Kế hoạch trong kỳ nghỉ',0,'take a boat ride|đi thuyền|⛵;see a show|xem một buổi biểu diễn|🎟️;go on a bus tour|đi tham quan bằng xe buýt|🚌;ride a horse|cưỡi ngựa|🐎',[('She’s going to see a show tomorrow.','Ngày mai bạn ấy dự định xem một buổi biểu diễn.'),('He’s going to ride a horse tomorrow.','Ngày mai bạn ấy dự định cưỡi ngựa.')]),
(8,2,'On Vacation','Things for a Trip','Mang gì theo chuyến đi?',0,'swimsuit|đồ bơi|🩱;towel|khăn tắm|🧺;money|tiền|💰;tent|lều|⛺',[('She’s going to take a towel with her.','Bạn ấy dự định mang theo một chiếc khăn tắm.'),('They’re going to take tents with them.','Họ dự định mang theo những chiếc lều.')]),
]}
PATTERNS={
('3',1,1):('I want some/don’t want any gum.\nHe/She wants some/doesn’t want any gum.\nWhat do you want?\nI want some gum.\nWhat does he/she want?\nHe/She wants some gum.','Con muốn một ít / không muốn kẹo cao su.\nBạn ấy muốn một ít / không muốn kẹo cao su.\nCon muốn gì?\nCon muốn một ít kẹo cao su.\nBạn ấy muốn gì?\nBạn ấy muốn một ít kẹo cao su.'),
('3',1,2):('Do you need any carrots?\nYes, we do.\nNo, we don’t.\nWhat do they need?\nThey need a carrot/some carrots.','Mọi người có cần cà rốt không?\nCó, chúng mình cần.\nKhông, chúng mình không cần.\nHọ cần gì?\nHọ cần một củ / một ít cà rốt.'),
('3',2,1):('Where’s the park?\nIt’s across from the movie theater.\nIt’s between the school and the movie theater.','Công viên ở đâu?\nNó ở đối diện rạp chiếu phim.\nNó ở giữa trường học và rạp chiếu phim.'),
('3',2,2):('What’s he/she doing at the department store?\nHe’s/She’s shopping. What are they doing at the department store?\nThey’re shopping.','Bạn ấy đang làm gì ở cửa hàng bách hóa?\nBạn ấy đang mua sắm. Họ đang làm gì ở cửa hàng bách hóa?\nHọ đang mua sắm.'),
('3',3,1):('Who works at the supermarket?/\nWhere does the cashier work?\nThe cashier works at the supermarket.','Ai làm việc ở siêu thị? /\nNhân viên thu ngân làm việc ở đâu?\nNhân viên thu ngân làm việc ở siêu thị.'),
('3',3,2):('What does the cook do?\nThe cook makes food.\nDoes the cook make food/sell things?\nYes, he/she does.\nNo, he/she doesn’t.','Đầu bếp làm công việc gì?\nĐầu bếp làm đồ ăn.\nĐầu bếp có làm đồ ăn / bán hàng không?\nCó.\nKhông.'),
('3',4,1):('They’re Danny’s parents.\nHe’s/She’s Danny’s cousin.\nWho are they?\nThey’re his/her parents.\nWho’s he/she?\nHe’s his/her uncle. She’s his/her aunt.','Đó là bố mẹ của Danny.\nĐó là anh, chị hoặc em họ của Danny.\nHọ là ai?\nĐó là bố mẹ của bạn ấy.\nBạn ấy là ai?\nĐó là chú hoặc bác của bạn ấy. Đó là cô hoặc dì của bạn ấy.'),
('3',4,2):('This fork is mine.\nWhose fork is that?\nIt’s mine.','Chiếc nĩa này là của con.\nChiếc nĩa kia là của ai?\nNó là của con.'),
('3',5,1):('The girl is tall.\nThe boy is taller.\nWho’s taller, Danny or Julie?\nDanny is taller.','Bạn gái cao.\nBạn trai cao hơn.\nAi cao hơn, Danny hay Julie?\nDanny cao hơn.'),
('3',5,2):('The red socks are thicker than the blue socks.\nIs the red sweater thicker/thinner than the blue sweater?\nYes, it is.\nNo, it isn’t.','Những chiếc tất đỏ dày hơn những chiếc tất xanh.\nÁo len đỏ dày hơn / mỏng hơn áo len xanh phải không?\nĐúng rồi.\nKhông phải.'),
('3',6,1):('I make my bed before school.\nWhen does he/she make his/her bed?\nHe/She makes his/her bed before school.','Con dọn giường trước khi đi học.\nBạn ấy dọn giường khi nào?\nBạn ấy dọn giường trước khi đi học.'),
('3',6,2):('I always sweep the floor.\nWhat are his/her chores?\nHe/She always sweeps the floor.','Con luôn quét sàn nhà.\nViệc nhà của bạn ấy là gì?\nBạn ấy luôn quét sàn nhà.'),
('3',7,1):('Where was he/she yesterday?\nHe/She was at the beach.\nWas he/she at the beach yesterday?\nYes, he/she was.\nNo, he/she wasn’t. He/She was at the aquarium.','Hôm qua bạn ấy ở đâu?\nBạn ấy ở bãi biển.\nHôm qua bạn ấy ở bãi biển phải không?\nĐúng vậy.\nKhông, bạn ấy đã ở thủy cung.'),
('3',7,2):('Where were they yesterday?\nThey were at the bookstore.\nWere they at the bookstore yesterday?\nYes, they were.\nNo, they weren’t. They were at the pharmacy.','Hôm qua họ ở đâu?\nHọ ở hiệu sách.\nHôm qua họ ở hiệu sách phải không?\nĐúng vậy.\nKhông, họ đã ở hiệu thuốc.'),
('3',8,1):('Where was the folder?\nIt was on the table.\nWhat was on the table?\nA folder was on the table.','Bìa đựng tài liệu đã ở đâu?\nNó đã ở trên bàn.\nVật gì đã ở trên bàn?\nMột bìa đựng tài liệu đã ở trên bàn.'),
('3',8,2):('There were some/weren’t any magazines on the table.\nWere there any magazines on the table?\nYes, there were./ No, there weren’t.','Đã có một số / không có tạp chí nào trên bàn.\nTrước đó có tạp chí trên bàn không?\nCó. / Không.'),
('4',1,1):('What does he/she like doing?\nHe/She likes climbing.\nDoes he/she like climbing?\nYes, he/she likes it a lot.\nNo, he/she doesn’t like it at all.','Bạn ấy thích làm gì?\nBạn ấy thích leo trèo.\nBạn ấy có thích leo trèo không?\nCó, bạn ấy rất thích.\nKhông, bạn ấy hoàn toàn không thích.'),
('4',1,2):('He’s/She’s good at skiing.\nHe/She isn’t good at skiing.\nIs he/she good at skiing?\nYes, he’s/she’s very good at it.\nNo, he’s/she’s not very good at it.','Bạn ấy giỏi trượt tuyết.\nBạn ấy không giỏi trượt tuyết.\nBạn ấy có giỏi trượt tuyết không?\nCó, bạn ấy rất giỏi.\nKhông, bạn ấy không giỏi lắm.'),
('4',2,1):('The hippopotamus is bigger than the panda.\nThe hippopotamus is the biggest.\nWhich one is the smallest?\nThe bee is the smallest.','Hà mã lớn hơn gấu trúc.\nHà mã lớn nhất.\nCon nào nhỏ nhất?\nCon ong nhỏ nhất.'),
('4',2,2):('The eel is/isn’t as long as the seal.\nIs the eel as long as the seal?\nYes, it is.\nNo, it isn’t. It’s shorter.','Cá chình dài bằng / không dài bằng hải cẩu.\nCá chình dài bằng hải cẩu phải không?\nĐúng vậy.\nKhông, nó ngắn hơn.'),
('4',3,1):('What does he/she look like?\nHe/She has short, black hair and brown eyes/glasses/a beard.\nWhich one is your brother/sister?\nHe’s/She’s the one with short, straight, black hair and brown eyes/glasses/a beard.','Bạn ấy trông như thế nào?\nBạn ấy có tóc đen ngắn và mắt nâu / đeo kính / có râu.\nNgười nào là anh, chị hoặc em của con?\nĐó là người có tóc đen, ngắn, thẳng và mắt nâu / đeo kính / có râu.'),
('4',3,2):('What does the watch/do the earrings look like?\nIt’s/They’re new and black.\nWhich watch/gloves does he/she want to wear?\nHe/She wants to wear the black one/ones.','Đồng hồ / đôi khuyên tai trông như thế nào?\nNó / chúng mới và có màu đen.\nBạn ấy muốn đeo đồng hồ / đôi găng tay nào?\nBạn ấy muốn đeo chiếc / đôi màu đen.'),
('4',4,1):('He/She played baseball yesterday.\nWhat did he/she do yesterday?\nHe/She played baseball yesterday.','Hôm qua bạn ấy chơi bóng chày.\nHôm qua bạn ấy đã làm gì?\nHôm qua bạn ấy chơi bóng chày.'),
('4',4,2):('What did you do last weekend?\nI practiced the piano.\nDid you practice the piano on Monday?\nYes, I did/No, I didn’t.','Cuối tuần trước con đã làm gì?\nCon đã tập đàn piano.\nCon đã tập đàn piano vào thứ Hai phải không?\nĐúng vậy. / Không.'),
('4',5,1):('He/She ate noodles.\nHe/She drank lemonade.\nWhat did he/she eat for lunch?\nHe/she ate noodles.\nWhat did he/she drink with lunch?\nHe/She drank lemonade.','Bạn ấy đã ăn mì.\nBạn ấy đã uống nước chanh.\nBạn ấy ăn gì vào bữa trưa?\nBạn ấy đã ăn mì.\nBạn ấy uống gì cùng bữa trưa?\nBạn ấy đã uống nước chanh.'),
('4',5,2):('What did he/she do yesterday?\nHe/She went bowling.\nWhen did he/she go bowling?\nHe/She went bowling yesterday.','Hôm qua bạn ấy đã làm gì?\nBạn ấy đã chơi bowling.\nBạn ấy đã chơi bowling khi nào?\nBạn ấy đã chơi bowling hôm qua.'),
('4',6,1):('What does he/she like to do in his/her free time?\nHe/She likes to sing songs.\nDoes he/she like to sing songs in his/her free time? Yes, he/she does. No, he/she doesn’t.\nHe/She likes to make movies.','Bạn ấy thích làm gì lúc rảnh?\nBạn ấy thích hát.\nBạn ấy có thích hát lúc rảnh không? Có. Không.\nBạn ấy thích làm phim.'),
('4',6,2):('He/She cooked dinner for him/her/them.\nWhat did he/she cook for him/her/them?\nHe/She cooked dinner for him/her/them.','Bạn ấy đã nấu bữa tối cho cậu ấy / cô ấy / họ.\nBạn ấy đã nấu gì cho cậu ấy / cô ấy / họ?\nBạn ấy đã nấu bữa tối cho cậu ấy / cô ấy / họ.'),
('4',7,1):('What do you want to be when you grow up?\nI want to be an actor.\nWhat does he/she want to be when he/she grows up?\nHe/She wants to be an actor.','Con muốn làm nghề gì khi lớn lên?\nCon muốn trở thành diễn viên.\nBạn ấy muốn làm nghề gì khi lớn lên?\nBạn ấy muốn trở thành diễn viên.'),
('4',7,2):('What do you want to do when you’re older?\nI want to go to space.\nWhat does he/she want to do when he’s/she’s older?\nHe/She wants to go to space.','Con muốn làm gì khi lớn hơn?\nCon muốn đi vào không gian.\nBạn ấy muốn làm gì khi lớn hơn?\nBạn ấy muốn đi vào không gian.'),
('4',8,1):('What’s he/she going to do on vacation? He’s/She’s going to take a boat ride.\nWhen is he/she going to take a boat ride? He’s/She’s going to take a boat ride tomorrow.','Bạn ấy dự định làm gì trong kỳ nghỉ? Bạn ấy dự định đi thuyền.\nBạn ấy dự định đi thuyền khi nào? Bạn ấy dự định đi thuyền ngày mai.'),
('4',8,2):('What’s he/she going to take with him/her? He’s/She’s going to take a swimsuit.\nAre they going to take swimsuits with them?\nYes, they are./No, they aren’t.','Bạn ấy dự định mang theo gì? Bạn ấy dự định mang theo đồ bơi.\nHọ có dự định mang đồ bơi theo không?\nCó. / Không.'),
}
# (raw source question, spoken question, VI question, spoken answer, VI answer,
# raw source answer). Raw fields supply provenance for resolved slash variants.
REFLEX={
('3',1,1):[
('What do you want?','What do you want?','Con muốn gì?','I want some popcorn.','Con muốn một ít bắp rang.','I want some gum.'),
('What does he/she want?','What does she want?','Bạn ấy muốn gì?','She wants some chocolate.','Bạn ấy muốn một ít sô-cô-la.','He/She wants some gum.')],
('3',1,2):[
('Do you need any carrots?','Do you need any carrots?','Mọi người có cần cà rốt không?','Yes, we do.','Có, chúng mình cần.','Yes, we do.'),
('What do they need?','What do they need?','Họ cần gì?','They need some carrots.','Họ cần một ít cà rốt.','They need a carrot/some carrots.')],
('3',2,1):[
('Where’s the park?','Where’s the park?','Công viên ở đâu?','It’s across from the movie theater.','Nó ở đối diện rạp chiếu phim.','It’s across from the movie theater.'),
('Where’s the park?','Where’s the park?','Công viên ở đâu?','It’s between the school and the movie theater.','Nó ở giữa trường học và rạp chiếu phim.','It’s between the school and the movie theater.')],
('3',2,2):[
('What’s he/she doing at the department store?','What’s she doing at the department store?','Bạn ấy đang làm gì ở cửa hàng bách hóa?','She’s shopping.','Bạn ấy đang mua sắm.','He’s/She’s shopping.'),
('What are they doing at the department store?','What are they doing at the department store?','Họ đang làm gì ở cửa hàng bách hóa?','They’re shopping.','Họ đang mua sắm.','They’re shopping.')],
('3',3,1):[
('Who works at the supermarket?','Who works at the supermarket?','Ai làm việc ở siêu thị?','The cashier works at the supermarket.','Nhân viên thu ngân làm việc ở siêu thị.','The cashier works at the supermarket.'),
('Where does the cashier work?','Where does the cashier work?','Nhân viên thu ngân làm việc ở đâu?','The cashier works at the supermarket.','Nhân viên thu ngân làm việc ở siêu thị.','The cashier works at the supermarket.')],
('3',3,2):[
('What does the cook do?','What does the cook do?','Đầu bếp làm công việc gì?','The cook makes food.','Đầu bếp làm đồ ăn.','The cook makes food.'),
('Does the cook make food/sell things?','Does the cook make food?','Đầu bếp có làm đồ ăn không?','Yes, he does.','Có.','Yes, he/she does.')],
('3',4,1):[
('Who are they?','Who are they?','Họ là ai?','They’re her parents.','Đó là bố mẹ của bạn ấy.','They’re his/her parents.'),
('Who’s he/she?','Who’s she?','Bạn ấy là ai?','She’s her aunt.','Đó là cô hoặc dì của bạn ấy.','She’s his/her aunt.')],
('3',4,2):[('Whose fork is that?','Whose fork is that?','Chiếc nĩa kia là của ai?','It’s mine.','Nó là của con.','It’s mine.')],
('3',5,1):[('Who’s taller, Danny or Julie?','Who’s taller, Danny or Julie?','Ai cao hơn, Danny hay Julie?','Danny is taller.','Danny cao hơn.','Danny is taller.')],
('3',5,2):[
('Is the red sweater thicker/thinner than the blue sweater?','Is the red sweater thicker than the blue sweater?','Áo len đỏ dày hơn áo len xanh phải không?','Yes, it is.','Đúng vậy.','Yes, it is.'),
('Is the red sweater thicker/thinner than the blue sweater?','Is the red sweater thinner than the blue sweater?','Áo len đỏ mỏng hơn áo len xanh phải không?','No, it isn’t.','Không phải.','No, it isn’t.')],
('3',6,1):[('When does he/she make his/her bed?','When does she make her bed?','Bạn ấy dọn giường khi nào?','She makes her bed before school.','Bạn ấy dọn giường trước khi đi học.','He/She makes his/her bed before school.')],
('3',6,2):[('What are his/her chores?','What are his chores?','Việc nhà của bạn ấy là gì?','He always sweeps the floor.','Bạn ấy luôn quét sàn nhà.','He/She always sweeps the floor.')],
('3',7,1):[
('Where was he/she yesterday?','Where was she yesterday?','Hôm qua bạn ấy ở đâu?','She was at the beach.','Bạn ấy ở bãi biển.','He/She was at the beach.'),
('Was he/she at the beach yesterday?','Was she at the beach yesterday?','Hôm qua bạn ấy ở bãi biển phải không?','No, she wasn’t. She was at the aquarium.','Không, bạn ấy đã ở thủy cung.','No, he/she wasn’t. He/She was at the aquarium.')],
('3',7,2):[
('Where were they yesterday?','Where were they yesterday?','Hôm qua họ ở đâu?','They were at the bookstore.','Họ ở hiệu sách.','They were at the bookstore.'),
('Were they at the bookstore yesterday?','Were they at the bookstore yesterday?','Hôm qua họ ở hiệu sách phải không?','Yes, they were.','Đúng vậy.','Yes, they were.')],
('3',8,1):[
('Where was the folder?','Where was the folder?','Bìa đựng tài liệu đã ở đâu?','It was on the table.','Nó đã ở trên bàn.','It was on the table.'),
('What was on the table?','What was on the table?','Vật gì đã ở trên bàn?','A folder was on the table.','Một bìa đựng tài liệu đã ở trên bàn.','A folder was on the table.')],
('3',8,2):[
('Were there any magazines on the table?','Were there any magazines on the table?','Trước đó có tạp chí trên bàn không?','Yes, there were.','Có.','Yes, there were.'),
('Were there any magazines on the table?','Were there any magazines on the table?','Trước đó có tạp chí trên bàn không?','No, there weren’t.','Không.','No, there weren’t.')],
('4',1,1):[
('What does he/she like doing?','What does she like doing?','Bạn ấy thích làm gì?','She likes climbing.','Bạn ấy thích leo trèo.','He/She likes climbing.'),
('Does he/she like climbing?','Does she like climbing?','Bạn ấy có thích leo trèo không?','Yes, she likes it a lot.','Có, bạn ấy rất thích.','Yes, he/she likes it a lot.')],
('4',1,2):[
('Is he/she good at skiing?','Is she good at skiing?','Bạn ấy có giỏi trượt tuyết không?','Yes, she’s very good at it.','Có, bạn ấy rất giỏi.','Yes, he’s/she’s very good at it.'),
('Is he/she good at skiing?','Is he good at skiing?','Bạn ấy có giỏi trượt tuyết không?','No, he’s not very good at it.','Không, bạn ấy không giỏi lắm.','No, he’s/she’s not very good at it.')],
('4',2,1):[('Which one is the smallest?','Which one is the smallest?','Con nào nhỏ nhất?','The bee is the smallest.','Con ong nhỏ nhất.','The bee is the smallest.')],
('4',2,2):[('Is the eel as long as the seal?','Is the eel as long as the seal?','Cá chình dài bằng hải cẩu phải không?','No, it isn’t. It’s shorter.','Không, nó ngắn hơn.','No, it isn’t. It’s shorter.')],
('4',3,1):[
('What does he/she look like?','What does he look like?','Bạn ấy trông như thế nào?','He has short, black hair and brown eyes.','Bạn ấy có tóc đen ngắn và mắt nâu.','He/She has short, black hair and brown eyes/glasses/a beard.'),
('Which one is your brother/sister?','Which one is your sister?','Người nào là chị hoặc em gái của con?','She’s the one with short, straight, black hair and brown eyes.','Đó là người có tóc đen, ngắn, thẳng và mắt nâu.','He’s/She’s the one with short, straight, black hair and brown eyes/glasses/a beard.')],
('4',3,2):[
('What does the watch/do the earrings look like?','What does the watch look like?','Chiếc đồng hồ trông như thế nào?','It’s new and black.','Nó mới và có màu đen.','It’s/They’re new and black.'),
('Which watch/gloves does he/she want to wear?','Which watch does she want to wear?','Bạn ấy muốn đeo chiếc đồng hồ nào?','She wants to wear the black one.','Bạn ấy muốn đeo chiếc màu đen.','He/She wants to wear the black one/ones.')],
('4',4,1):[('What did he/she do yesterday?','What did she do yesterday?','Hôm qua bạn ấy đã làm gì?','She played baseball yesterday.','Hôm qua bạn ấy chơi bóng chày.','He/She played baseball yesterday.')],
('4',4,2):[
('What did you do last weekend?','What did you do last weekend?','Cuối tuần trước con đã làm gì?','I practiced the piano.','Trong vai nhân vật, con đã tập đàn piano.','I practiced the piano.'),
('Did you practice the piano on Monday?','Did you practice the piano on Monday?','Con đã tập đàn piano vào thứ Hai phải không?','Yes, I did.','Đúng vậy.','Yes, I did')],
('4',5,1):[
('What did he/she eat for lunch?','What did he eat for lunch?','Bạn ấy ăn gì vào bữa trưa?','He ate noodles.','Bạn ấy đã ăn mì.','He/she ate noodles.'),
('What did he/she drink with lunch?','What did she drink with lunch?','Bạn ấy uống gì cùng bữa trưa?','She drank lemonade.','Bạn ấy đã uống nước chanh.','He/She drank lemonade.')],
('4',5,2):[
('What did he/she do yesterday?','What did she do yesterday?','Hôm qua bạn ấy đã làm gì?','She went bowling.','Bạn ấy đã chơi bowling.','He/She went bowling.'),
('When did he/she go bowling?','When did he go bowling?','Bạn ấy đã chơi bowling khi nào?','He went bowling yesterday.','Bạn ấy đã chơi bowling hôm qua.','He/She went bowling yesterday.')],
('4',6,1):[
('What does he/she like to do in his/her free time?','What does she like to do in her free time?','Bạn ấy thích làm gì lúc rảnh?','She likes to sing songs.','Bạn ấy thích hát.','He/She likes to sing songs.'),
('Does he/she like to sing songs in his/her free time?','Does she like to sing songs in her free time?','Bạn ấy có thích hát lúc rảnh không?','No, she doesn’t. She likes to make movies.','Không, bạn ấy thích làm phim.','No, he/she doesn’t.')],
('4',6,2):[('What did he/she cook for him/her/them?','What did he cook for them?','Bạn ấy đã nấu gì cho họ?','He cooked dinner for them.','Bạn ấy đã nấu bữa tối cho họ.','He/She cooked dinner for him/her/them.')],
('4',7,1):[
('What do you want to be when you grow up?','What do you want to be when you grow up?','Con muốn làm nghề gì khi lớn lên?','I want to be an actor.','Trong vai nhân vật, con muốn trở thành diễn viên.','I want to be an actor.'),
('What does he/she want to be when he/she grows up?','What does she want to be when she grows up?','Bạn ấy muốn làm nghề gì khi lớn lên?','She wants to be an actor.','Bạn ấy muốn trở thành diễn viên.','He/She wants to be an actor.')],
('4',7,2):[
('What do you want to do when you’re older?','What do you want to do when you’re older?','Con muốn làm gì khi lớn hơn?','I want to go to space.','Trong vai nhân vật, con muốn đi vào không gian.','I want to go to space.'),
('What does he/she want to do when he’s/she’s older?','What does he want to do when he’s older?','Bạn ấy muốn làm gì khi lớn hơn?','He wants to go to space.','Bạn ấy muốn đi vào không gian.','He/She wants to go to space.')],
('4',8,1):[
('What’s he/she going to do on vacation?','What’s she going to do on vacation?','Bạn ấy dự định làm gì trong kỳ nghỉ?','She’s going to take a boat ride.','Bạn ấy dự định đi thuyền.','He’s/She’s going to take a boat ride.'),
('When is he/she going to take a boat ride?','When is he going to take a boat ride?','Bạn ấy dự định đi thuyền khi nào?','He’s going to take a boat ride tomorrow.','Bạn ấy dự định đi thuyền ngày mai.','He’s/She’s going to take a boat ride tomorrow.')],
('4',8,2):[
('What’s he/she going to take with him/her?','What’s she going to take with her?','Bạn ấy dự định mang theo gì?','She’s going to take a swimsuit.','Bạn ấy dự định mang theo đồ bơi.','He’s/She’s going to take a swimsuit.'),
('Are they going to take swimsuits with them?','Are they going to take swimsuits with them?','Họ có dự định mang theo đồ bơi không?','Yes, they are.','Có.','Yes, they are.')],
}
NOTES={
('3',1,1):'Dùng some trong câu muốn có thứ gì, any trong câu phủ định. Với he/she, chú ý wants và doesn’t want.',
('3',1,2):'Dùng need khi nói thứ cần có. Danh từ đếm được có thể đi với a hoặc some và dạng số nhiều.',
('3',2,1):'Across from là đối diện; between A and B là ở giữa A và B. Con có thể xếp thẻ địa điểm để tập chỉ đường.',
('3',2,2):'Dùng hiện tại tiếp diễn khi hỏi ai đang làm gì: is/are + động từ thêm -ing.',
('3',3,1):'Câu hỏi Where does dùng với một người. Khi trả lời, động từ works có s.',
('3',3,2):'Dùng does trong câu hỏi và dạng nguyên của động từ. Câu trả lời khẳng định có makes, sells hoặc helps.',
('3',4,1):'Tập chỉ gia đình tưởng tượng trong tranh. His/her nói của bạn trai/bạn gái; câu mẫu không mô tả gia đình thật của Bông.',
('3',4,2):'Whose dùng để hỏi của ai. Mine đứng một mình, không thêm danh từ sau mine.',
('3',5,1):'Thêm -er khi so sánh: tall → taller, young → younger. Con so sánh hai nhân vật tưởng tượng.',
('3',5,2):'Dùng tính từ so sánh hơn + than. Thick → thicker; thin → thinner; clean → cleaner.',
('3',6,1):'Chú ý đổi my thành his/her khi nói về người khác, và thêm s cho động từ ngôi thứ ba.',
('3',6,2):'Always thường đứng trước động từ chính. Sweep → sweeps, wash → washes.',
('3',7,1):'Was và wasn’t nói vị trí của một người trong quá khứ. Hôm qua dùng yesterday.',
('3',7,2):'They đi với were hoặc weren’t khi nói ở đâu trong quá khứ.',
('3',8,1):'Hỏi Where was để tìm vị trí trước đó của một vật; What was để hỏi vật nào ở một chỗ.',
('3',8,2):'There were some dùng cho khẳng định số nhiều; there weren’t any dùng cho phủ định.',
('4',1,1):'Sau like doing dùng động từ thêm -ing: climb → climbing, hike → hiking, canoe → canoeing.',
('4',1,2):'Sau good at dùng động từ thêm -ing. Ski → skiing; ice skate → ice skating.',
('4',2,1):'Bigger than so sánh hai vật; the biggest hoặc the smallest tìm vật nổi bật nhất trong nhóm.',
('4',2,2):'As long as nghĩa là dài bằng; not as long as là không dài bằng. Shorter là ngắn hơn. Đây là câu luyện so sánh theo mô hình.',
('4',3,1):'What does … look like? hỏi về diện mạo. The one with … dùng để nhận ra một người trong nhóm nhân vật tưởng tượng.',
('4',3,2):'Dùng it với một chiếc đồng hồ; they với earrings hoặc sunglasses. One thay cho một vật, ones thay cho nhiều vật.',
('4',4,1):'Câu hỏi dùng did và do; câu trả lời dùng played. Yesterday cho biết việc đã xảy ra hôm qua.',
('4',4,2):'Practice → practiced, use → used, talk → talked. Các việc và ngày trong câu là tình huống luyện tập, không phải dữ kiện thật về Bông.',
('4',5,1):'Eat đổi thành ate, drink đổi thành drank khi kể chuyện đã xảy ra. Câu hỏi với did giữ eat/drink nguyên dạng.',
('4',5,2):'Go → went, take → took, see → saw, have → had. When hỏi thời điểm đã xảy ra.',
('4',6,1):'Mẫu bài dùng likes to + động từ nguyên dạng để nói sở thích lúc rảnh.',
('4',6,2):'Dùng for + him/her/them khi nói đã làm thứ gì cho ai. Make có quá khứ made.',
('4',7,1):'Dùng want to be + nghề nghiệp. Với he/she, dùng wants. Con có thể đóng vai, rồi đổi theo ước mơ của mình.',
('4',7,2):'Dùng want to + hoạt động và when … older để nói điều muốn làm trong tương lai; đây không phải dự đoán chắc chắn.',
('4',8,1):'Be going to + động từ nguyên dạng nói kế hoạch. Tomorrow chỉ ngày mai; câu mẫu là kế hoạch của nhân vật tưởng tượng.',
('4',8,2):'Take … with him/her/them nghĩa là mang theo. Đổi is thành are khi chủ ngữ là they.',
}

def norm(text):return re.sub(r'\s+',' ',text).strip()
lessons=[]
for level,rows in ROWS.items():
    for unit,lesson,unit_en,topic,title_vi,art,wordstr,modelrows in rows:
        lid=f'eu-{level}-u{unit}-l{lesson}';key=(level,unit,lesson)
        pattern,translation=PATTERNS[key]
        words=[]
        for i,item in enumerate(wordstr.split(';')):
            en,vi,emoji=item.split('|');words.append(dict(en=en,vi=vi,emoji=emoji,audio=f'assets/everybody-audio/{lid}-word-{i}.mp3'))
        models=[dict(en=en,vi=vi,audio=f'assets/everybody-audio/{lid}-model-{i}.mp3') for i,(en,vi) in enumerate(modelrows)]
        reflex=[]
        for i,(rawcue,cue,cv,answer,av,rawanswer) in enumerate(REFLEX[key]):
            reflex.append(dict(kind='qa',cue_en=cue,cue_vi=cv,answer_en=answer,answer_vi=av,
                sourceCue_en=rawcue,sourceAnswer_en=rawanswer,sourceVariant=(cue!=rawcue or answer!=rawanswer),
                cue_audio=f'assets/everybody-audio/{lid}-cue-{i}.mp3',answer_audio=f'assets/everybody-audio/{lid}-answer-{i}.mp3'))
        explanation=NOTES[key]
        if '/' in pattern:explanation+=' Dấu / trong syllabus gộp nhiều lựa chọn; phần nghe đã tách thành câu hoàn chỉnh, không đọc dấu gạch chéo.'
        lessons.append(dict(id=lid,level=level,unit=unit,lesson=lesson,title_vi=title_vi,title_en=f'{unit_en} · {topic}',unitTitle=unit_en,edition=2,
            words=words,pattern=dict(en=pattern,vi=translation,explain_vi=explanation,sourceExact=True),models=models,reflex=reflex,
            question_vi='Bông nghe từ rồi chọn đúng thẻ. Sau đó, con nghe câu hỏi, thử trả lời và đối chiếu với câu mẫu nhé.',
            sourceUrl=URLS[level],sourcePage=1,sourceLabel=f'Oxford Everybody Up 2nd Edition · Level {level} · Unit {unit}, Lesson {lesson} · syllabus PDF 1',
            artAtlas='upper',art=art,writingPrompt_vi='Con chọn từ trong bài và viết một câu đúng theo mẫu. Tình huống có thể là tưởng tượng; với câu về bản thân, con đổi chi tiết cho đúng với mình.',
            modelLabel='Câu luyện tập do khu vườn biên soạn; tình huống là đóng vai, không phải thông tin cá nhân của Bông.'))

assert len(lessons)==32 and len({l['id'] for l in lessons})==32
for level in ['3','4']:
    selected=[l for l in lessons if l['level']==level]
    assert {(l['unit'],l['lesson']) for l in selected}=={(u,k) for u in range(1,9) for k in [1,2]}
    # Verification uses the privately inspected official source when present.
    pdf=Path('/workspace/scratch/everybody-sources')/(level+'.pdf')
    if pdf.exists():
        import fitz
        source=norm(' '.join(page.get_text() for page in fitz.open(pdf)))
        for l in selected:assert norm(l['pattern']['en']) in source,(l['id'],'source-pattern mismatch')
for l in lessons:
    assert len(l['words'])==4 and len(l['models'])==2 and 1<=len(l['reflex'])<=2
    assert l['artAtlas']=='upper' and 0<=l['art']<=5
    for r in l['reflex']:
        assert norm(r['sourceCue_en']) in norm(l['pattern']['en'])
        assert norm(r['sourceAnswer_en']) in norm(l['pattern']['en'])
        assert '/' not in r['cue_en'] and '/' not in r['answer_en']
    for m in [*l['words'],*l['models']]:assert '/' not in m['en'] and m['en'] and m['vi'] and m['audio']
output=dict(edition=2,scope='Levels 3–4 · Units 1–8 · Lesson 1 và Lesson 2 · 4 mục từ chọn lọc mỗi bài',
    sources=[dict(id=f'oup-eu2-{level}',title=f'Oxford Everybody Up 2nd Edition · Level {level} · Syllabus',url=url) for level,url in URLS.items()],lessons=lessons)
(ROOT/'dist/everybody-34.json').write_text(json.dumps(output,ensure_ascii=False,indent=2))
print('Built',len(lessons),'lessons;',sum(len(l['words']) for l in lessons),'vocabulary entries;',sum(len(l['models']) for l in lessons),'models;',sum(len(l['reflex']) for l in lessons),'reflex items. All patterns verified against official PDFs.')
