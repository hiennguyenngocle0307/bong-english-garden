"""Selected Level 5/6 vocabulary and verbatim syllabus patterns, with authored practice.
Official PDFs remain private in scratch. Fictional role-play models are not Bông's facts.
"""
import json,re
from pathlib import Path
import fitz
ROOT=Path(__file__).parent
SOURCE=Path('/workspace/scratch/everybody-upper56')
URLS={str(l):f'https://www.oup.es/wp-content/uploads/2024/10/EverybodyUp2ndEd-{l}-tabcont.pdf' for l in [5,6]}
rows=[]
def add(level,unit,lesson,unit_title,topic,title_vi,art,words,pattern,vi,note,models,reflex):
 rows.append((str(level),unit,lesson,unit_title,topic,title_vi,art,words,pattern,vi,note,models,reflex))
# Reflex tuples: kind, cue, VI cue, answer, VI answer, optional printed source cue with alternatives.
add(5,1,1,'Vacation','Activities','Kể việc đã làm trong kỳ nghỉ',0,
 'act in a play|diễn trong một vở kịch|🎭;learn how to dive|học cách lặn|🤿;ride a roller coaster|đi tàu lượn siêu tốc|🎢;read a lot of books|đọc nhiều sách|📚',
 'He acted in a play when he was on vacation.\nWhat did she do when she was on vacation? She acted in a play.',
 'Bạn ấy đã diễn kịch khi đi nghỉ.\nBạn nữ đã làm gì khi đi nghỉ? Bạn ấy đã diễn kịch.',
 'Hỏi chuyện đã qua bằng did + động từ nguyên mẫu; câu trả lời dùng quá khứ. Các câu bên dưới là tình huống đóng vai.',
 [('She learned how to dive when she was on vacation.','Bạn ấy đã học lặn khi đi nghỉ.'),('He read a lot of books when he was on vacation.','Bạn ấy đã đọc nhiều sách khi đi nghỉ.')],
 [('qa','What did she do when she was on vacation?','Bạn nữ đã làm gì khi đi nghỉ?','She acted in a play.','Bạn ấy đã diễn trong một vở kịch.')])
add(5,1,2,'Vacation','Feelings','Nói về cảm xúc trong quá khứ',0,
 'relaxed|thư giãn|😌;nervous|hồi hộp hoặc lo lắng|😟;confident|tự tin|😊;shy|ngượng ngùng hoặc nhút nhát|🙈',
 'I felt relaxed, but he felt nervous.\nHow did you feel when you rode a roller coaster? I felt relaxed, but she felt nervous.',
 'Tôi thấy thư giãn nhưng bạn nam thấy hồi hộp.\nBạn cảm thấy thế nào khi đi tàu lượn? Tôi thấy thư giãn nhưng bạn nữ thấy hồi hộp.',
 'Feel đổi thành felt khi kể cảm xúc đã qua. Dùng but để đối chiếu hai cảm xúc; đây là ví dụ đóng vai, con có thể nói cảm xúc thật.',
 [('I felt confident, but she felt shy.','Tôi thấy tự tin nhưng bạn ấy thấy ngượng.'),('He felt nervous, but I felt relaxed.','Bạn ấy thấy hồi hộp nhưng tôi thấy thư giãn.')],
 [('qa','How did you feel when you rode a roller coaster?','Bạn cảm thấy thế nào khi đi tàu lượn?','I felt relaxed, but she felt nervous.','Tôi thấy thư giãn nhưng bạn ấy thấy hồi hộp.')])
add(5,2,1,'Camping','In the Woods','Việc đang làm trong rừng',1,
 'study insects|tìm hiểu côn trùng|🐞;identify trees|nhận biết các loại cây|🌳;pick wild strawberries|hái dâu tây dại|🍓;find animal tracks|tìm dấu chân động vật|🐾',
 'What was she doing in the morning/afternoon? She was studying insects.\nWas he studying insects in the morning/afternoon? Yes, he was./No, he wasn’t. He was identifying trees.',
 'Bạn nữ đang làm gì vào buổi sáng/chiều hôm ấy? Bạn ấy đang tìm hiểu côn trùng.\nBạn nam có đang tìm hiểu côn trùng không? Có./Không, bạn ấy đang nhận biết các loại cây.',
 'Was/were + động từ -ing diễn tả việc đang diễn ra trong quá khứ. Dấu gạch chéo là lựa chọn trong mẫu sách; lượt nghe chọn một thời điểm.',
 [('She was picking wild strawberries in the morning.','Bạn ấy đang hái dâu dại vào buổi sáng hôm ấy.'),('He was finding animal tracks in the afternoon.','Bạn ấy đang tìm dấu chân động vật vào buổi chiều hôm ấy.')],
 [('qa','What was she doing in the morning?','Bạn nữ đang làm gì vào buổi sáng hôm ấy?','She was studying insects.','Bạn ấy đang tìm hiểu côn trùng.','What was she doing in the morning/afternoon?'),('qa','Was he studying insects in the afternoon?','Bạn nam có đang tìm hiểu côn trùng vào buổi chiều hôm ấy không?','No, he wasn’t. He was identifying trees.','Không, bạn ấy đang nhận biết các loại cây.','Was he studying insects in the morning/afternoon?')])
add(5,2,2,'Camping','Making Camp','Khi con đến nơi cắm trại',1,
 'set up the tent|dựng lều|⛺;build a campfire|nhóm lửa trại|🔥;roast fish|nướng cá|🐟;tell stories|kể chuyện|📖',
 'She was setting up the tent when I arrived at the campsite.\nWhen I arrived at the campsite, she was setting up the tent.\nWhat were you doing when you saw the deer? I was setting up the tent.',
 'Bạn ấy đang dựng lều khi tôi đến khu cắm trại.\nKhi tôi đến khu cắm trại, bạn ấy đang dựng lều.\nBạn đang làm gì khi thấy con hươu? Tôi đang dựng lều.',
 'Dùng quá khứ tiếp diễn cho việc đang diễn ra, quá khứ đơn sau when cho sự việc xảy đến. Chỉ luyện câu; việc dùng lửa cần người lớn.',
 [('He was telling stories when I arrived at the campsite.','Bạn ấy đang kể chuyện khi tôi đến khu cắm trại.'),('I was roasting fish when I saw the deer.','Tôi đang nướng cá khi nhìn thấy con hươu.')],
 [('qa','What were you doing when you saw the deer?','Bạn đang làm gì khi thấy con hươu?','I was setting up the tent.','Tôi đang dựng lều.')])
add(5,3,1,'Class Party','Planning a Party','Lên kế hoạch cho buổi tiệc',2,
 'order pizzas|đặt bánh pizza|🍕;bake cupcakes|nướng bánh cốc nhỏ|🧁;bring fruit juice|mang nước trái cây|🧃;choose the music|chọn nhạc|🎵',
 'I’ll/We’ll order pizzas for the party.\nWhat will he do? He’ll order pizzas.',
 'Tôi/Chúng tôi sẽ đặt pizza cho buổi tiệc.\nBạn nam sẽ làm gì? Bạn ấy sẽ đặt pizza.',
 'Will đi với động từ nguyên mẫu để nói việc sẽ làm. I’ll, we’ll và he’ll là cách viết gọn; trong lượt nghe con chọn một người nói.',
 [('We’ll bake cupcakes for the party.','Chúng tôi sẽ nướng bánh cốc nhỏ cho buổi tiệc.'),('He’ll bring fruit juice.','Bạn ấy sẽ mang nước trái cây.')],
 [('qa','What will he do?','Bạn nam sẽ làm gì?','He’ll order pizzas.','Bạn ấy sẽ đặt pizza.')])
add(5,3,2,'Class Party','Starting a Party','Ai sẽ chuẩn bị đồ cho tiệc?',2,
 'pour the juice|rót nước trái cây|🧃;serve the pizzas|dọn pizza ra mời|🍕;set up the music|chuẩn bị nhạc|🎵;blow up the balloons|thổi bóng bay|🎈',
 'Will she pour the juice? Yes, she will./No, she won’t.\nWho will pour the juice? He will.',
 'Bạn nữ sẽ rót nước trái cây chứ? Có./Không.\nAi sẽ rót nước trái cây? Bạn nam sẽ rót.',
 'Câu hỏi với will có thể đáp ngắn will/won’t. Who hỏi người làm việc; he will/she will là câu trả lời rút gọn.',
 [('Will he serve the pizzas? Yes, he will.','Bạn nam sẽ dọn pizza ra chứ? Có.'),('Who will blow up the balloons? She will.','Ai sẽ thổi bóng bay? Bạn nữ sẽ thổi.')],
 [('qa','Will she pour the juice?','Bạn nữ sẽ rót nước trái cây chứ?','Yes, she will.','Có.'),('qa','Who will pour the juice?','Ai sẽ rót nước trái cây?','He will.','Bạn nam sẽ rót.')])
add(5,4,1,'The Amazon Rain Forest','Comparisons','So sánh các con vật',3,
 'colorful macaw|vẹt macaw sặc sỡ|🦜;plain egret|cò có màu đơn giản|🐦;dangerous jaguar|báo đốm nguy hiểm|🐆;friendly river dolphin|cá heo sông thân thiện|🐬',
 'The macaw is more colorful than the egret.\nIs the macaw more colorful/plainer than the egret? Yes, it is./No, it isn’t.',
 'Vẹt macaw sặc sỡ hơn cò.\nVẹt macaw sặc sỡ hơn/ít sặc sỡ hơn cò phải không? Có./Không.',
 'Tính từ dài thường dùng more + tính từ + than; plain có dạng plainer. Đây là mẫu mô tả trong sách, không yêu cầu con lại gần động vật.',
 [('The river dolphin is friendlier than the jaguar.','Cá heo sông thân thiện hơn báo đốm.'),('The jaguar is more dangerous than the egret.','Báo đốm nguy hiểm hơn cò.')],
 [('qa','Is the macaw more colorful than the egret?','Vẹt macaw sặc sỡ hơn cò phải không?','Yes, it is.','Đúng vậy.','Is the macaw more colorful/plainer than the egret?')])
add(5,4,2,'The Amazon Rain Forest','Comparisons','Chọn thứ dễ nhất, thoải mái nhất',4,
 'easy puzzle|câu đố dễ|🧩;difficult puzzle|câu đố khó|🧩;comfortable sandals|đôi dép thoải mái|🩴;uncomfortable sandals|đôi dép không thoải mái|🩴',
 'This puzzle is the easiest one here.\nThese sandals are the most comfortable ones here.\nWhich puzzle is the easiest? This puzzle. Which sandals are the most comfortable? These sandals.',
 'Câu đố này dễ nhất ở đây.\nĐôi dép này thoải mái nhất ở đây.\nCâu đố nào dễ nhất? Câu đố này. Đôi dép nào thoải mái nhất? Đôi dép này.',
 'So sánh nhất: easy thành the easiest; comfortable dùng the most comfortable. This đi với danh từ số ít, these đi với danh từ số nhiều.',
 [('This puzzle is the most difficult one here.','Câu đố này khó nhất ở đây.'),('These sandals are the most uncomfortable ones here.','Đôi dép này kém thoải mái nhất ở đây.')],
 [('qa','Which puzzle is the easiest?','Câu đố nào dễ nhất?','This puzzle.','Câu đố này.'),('qa','Which sandals are the most comfortable?','Đôi dép nào thoải mái nhất?','These sandals.','Đôi dép này.')])
add(5,5,1,'Busy Students','Activities','Thói quen trước giờ ngủ',2,
 'wash my hair|gội đầu|🧴;take a shower|tắm vòi sen|🚿;floss my teeth|làm sạch kẽ răng bằng chỉ nha khoa|🦷;check my calendar|xem lịch của tôi|📅',
 'I always wash my hair before I go to bed.\nDo you wash your hair before you go to bed? Yes, I always/No, I rarely do.',
 'Tôi luôn gội đầu trước khi đi ngủ.\nBạn có gội đầu trước khi đi ngủ không? Có, tôi luôn làm vậy./Không, tôi hiếm khi làm vậy.',
 'Before nối hai việc theo thứ tự. Always/rarely nói tần suất; mẫu là vai diễn ngôn ngữ, không phải lời khuyên phải gội đầu mỗi tối.',
 [('I always check my calendar before I go to bed.','Trong vai diễn, tôi luôn xem lịch trước khi đi ngủ.'),('I rarely take a shower before I go to bed.','Trong vai diễn, tôi hiếm khi tắm vòi sen trước khi đi ngủ.')],
 [('qa','Do you wash your hair before you go to bed?','Bạn có gội đầu trước khi đi ngủ không?','No, I rarely do.','Không, tôi hiếm khi làm vậy.')])
add(5,5,2,'Busy Students','Adverbs','Việc được làm như thế nào?',1,
 'slowly|một cách chậm rãi|🐢;quickly|một cách nhanh chóng|⚡;carefully|một cách cẩn thận|🔎;carelessly|một cách bất cẩn|💨',
 'How is she walking? She’s walking slowly.\nIs he walking slowly or quickly? He’s walking slowly.',
 'Bạn nữ đang đi thế nào? Bạn ấy đang đi chậm.\nBạn nam đang đi chậm hay nhanh? Bạn ấy đang đi chậm.',
 'Trạng từ như slowly, quickly, carefully mô tả cách làm. Câu hỏi có or đưa hai lựa chọn; con chọn đúng theo tình huống đóng vai.',
 [('She’s walking carefully.','Bạn ấy đang đi cẩn thận.'),('He’s running quickly.','Bạn ấy đang chạy nhanh.')],
 [('qa','How is she walking?','Bạn nữ đang đi thế nào?','She’s walking slowly.','Bạn ấy đang đi chậm.'),('qa','Is he walking slowly or quickly?','Bạn nam đang đi chậm hay nhanh?','He’s walking slowly.','Bạn ấy đang đi chậm.')])
add(5,6,1,'Making Things','Quantities','Hỏi lượng nguyên liệu',2,
 'a cup of flour|một cốc bột mì|🥣;a half cup of water|nửa cốc nước|💧;a quarter cup of salt|một phần tư cốc muối|🧂;a tablespoon of cooking oil|một thìa canh dầu ăn|🥄',
 'How much flour does he need? He needs a cup of flour.\nDoes she have enough flour? Yes, she does./No, she doesn’t.',
 'Bạn nam cần bao nhiêu bột mì? Bạn ấy cần một cốc bột mì.\nBạn nữ có đủ bột mì không? Có./Không.',
 'How much hỏi lượng chất không đếm được như flour hoặc water. Enough nghĩa là đủ. Đây là mẫu ngôn ngữ, không phải công thức nấu ăn.',
 [('He needs a half cup of water.','Bạn ấy cần nửa cốc nước.'),('She needs a tablespoon of cooking oil.','Bạn ấy cần một thìa canh dầu ăn.')],
 [('qa','How much flour does he need?','Bạn nam cần bao nhiêu bột mì?','He needs a cup of flour.','Bạn ấy cần một cốc bột mì.'),('qa','Does she have enough flour?','Bạn nữ có đủ bột mì không?','Yes, she does.','Có.')])
add(5,6,2,'Making Things','Supplies','Đếm đồ dùng và đo vật liệu',5,
 'aprons|những chiếc tạp dề|👩‍🍳;toothpicks|những chiếc tăm|🪵;paper clips|những chiếc kẹp giấy|📎;cardboard|bìa các tông|📦',
 'How many aprons do we/they have? We/They have three/a few/a lot of aprons.\nHow much cardboard do we/they have? We/They have six sheets of/a little/a lot of cardboard.',
 'Chúng ta/Họ có bao nhiêu tạp dề? Có ba/một vài/nhiều chiếc.\nChúng ta/Họ có bao nhiêu bìa các tông? Có sáu tấm/một ít/nhiều bìa.',
 'How many đi với danh từ đếm được số nhiều; how much đi với vật liệu không đếm được. A few dùng với số nhiều, a little dùng với chất liệu.',
 [('They have a few paper clips.','Họ có một vài chiếc kẹp giấy.'),('We have a little cardboard.','Chúng ta có một ít bìa các tông.')],
 [('qa','How many aprons do we have?','Chúng ta có bao nhiêu tạp dề?','We have three aprons.','Chúng ta có ba chiếc tạp dề.','How many aprons do we/they have?'),('qa','How much cardboard do they have?','Họ có bao nhiêu bìa các tông?','They have six sheets of cardboard.','Họ có sáu tấm bìa các tông.','How much cardboard do we/they have?')])
add(5,7,1,'World Travel','Countries','Những nơi đã từng đến',0,
 'India|Ấn Độ|🇮🇳;Italy|Ý|🇮🇹;Kenya|Kenya|🇰🇪;New Zealand|New Zealand|🇳🇿',
 'I’ve been to India. I’ve never been to Italy.\nHave you ever been to India? Yes, I have./No, I haven’t. Has she ever been to India? Yes, she has./No, she hasn’t.',
 'Tôi từng đến Ấn Độ. Tôi chưa từng đến Ý.\nBạn đã từng đến Ấn Độ chưa? Rồi./Chưa. Bạn nữ đã từng đến đó chưa? Rồi./Chưa.',
 'Have/has + been to nói trải nghiệm đã từng đến một nơi. Ever dùng trong câu hỏi; never nghĩa là chưa từng. Ví dụ là đóng vai, không phải hành trình của Bông.',
 [('I’ve been to Kenya.','Trong vai diễn, tôi từng đến Kenya.'),('She’s never been to New Zealand.','Trong vai diễn, bạn ấy chưa từng đến New Zealand.')],
 [('qa','Have you ever been to India?','Bạn đã từng đến Ấn Độ chưa?','No, I haven’t.','Chưa.'),('qa','Has she ever been to India?','Bạn nữ đã từng đến Ấn Độ chưa?','Yes, she has.','Rồi.')])
add(5,7,2,'World Travel','Experiences','Kể trải nghiệm đã có',0,
 'go rafting|đi bè vượt thác|🚣;ride a camel|cưỡi lạc đà|🐪;climb a mountain|leo núi|⛰️;hike in a rain forest|đi bộ đường dài trong rừng mưa|🌳',
 'He has gone rafting, but he hasn’t ridden a camel.\nHas she gone rafting before?\nYes, she has./No, she hasn’t.',
 'Bạn nam đã từng đi bè nhưng chưa từng cưỡi lạc đà.\nBạn nữ đã từng đi bè trước đây chưa?\nRồi./Chưa.',
 'Hiện tại hoàn thành dùng have/has + phân từ: go → gone, ride → ridden. Con chỉ kể trải nghiệm thật khi nói về mình; các câu mẫu là vai diễn.',
 [('She has climbed a mountain, but she hasn’t ridden a camel.','Trong vai diễn, bạn ấy đã leo núi nhưng chưa cưỡi lạc đà.'),('He has hiked in a rain forest.','Trong vai diễn, bạn ấy đã đi bộ đường dài trong rừng mưa.')],
 [('qa','Has she gone rafting before?','Bạn nữ đã từng đi bè trước đây chưa?','No, she hasn’t.','Chưa.')])
add(5,8,1,'Computers','Using Computers','Việc vừa làm và việc chưa làm',5,
 'turn on the computer|bật máy tính|💻;turn off the computer|tắt máy tính|🖥️;turn up the volume|tăng âm lượng|🔊;turn down the volume|giảm âm lượng|🔉',
 'I’ve just turned on the computer.\nI haven’t turned on the computer yet.\nHas he turned on the computer yet?\nYes, he has./No, he hasn’t.',
 'Tôi vừa bật máy tính.\nTôi vẫn chưa bật máy tính.\nBạn nam đã bật máy tính chưa?\nRồi./Chưa.',
 'Just nói việc vừa mới làm; yet thường đứng cuối câu hỏi hoặc câu phủ định. Turned là phân từ của turn trong mẫu này.',
 [('I’ve just turned down the volume.','Tôi vừa giảm âm lượng.'),('I haven’t turned off the computer yet.','Tôi vẫn chưa tắt máy tính.')],
 [('qa','Has he turned on the computer yet?','Bạn nam đã bật máy tính chưa?','Yes, he has.','Rồi.')])
add(5,8,2,'Computers','Using Computers','Việc đã xong và việc còn chờ',5,
 'upload the photos|tải ảnh lên|📤;print the photos|in ảnh|🖨️;download the music|tải nhạc về|📥;play the music|phát nhạc|🎵',
 'She’s/He’s already uploaded the photos/written the email, but she/he hasn’t printed them/sent it yet.\nHas she uploaded the photos yet?\nYes, she’s uploaded them./No, she hasn’t uploaded them.',
 'Bạn ấy đã tải ảnh lên/viết email rồi nhưng vẫn chưa in chúng/gửi email.\nBạn nữ đã tải ảnh lên chưa?\nRồi, bạn ấy đã tải chúng lên./Chưa.',
 'Already nói việc đã làm xong; yet nói việc còn chưa xong. Dùng them cho photos số nhiều, it cho email số ít. Lượt nghe chọn một cách nói từ mẫu sách.',
 [('He’s already downloaded the music, but he hasn’t played it yet.','Bạn ấy đã tải nhạc về nhưng vẫn chưa phát nhạc.'),('She’s already uploaded the photos, but she hasn’t printed them yet.','Bạn ấy đã tải ảnh lên nhưng vẫn chưa in chúng.')],
 [('qa','Has she uploaded the photos yet?','Bạn nữ đã tải ảnh lên chưa?','No, she hasn’t uploaded them.','Chưa, bạn ấy chưa tải chúng lên.')])
# Level 6
add(6,1,1,'Getting Around','Directions','Chỉ đường từng bước',0,
 'up the street|đi dọc lên con phố|🛣️;over the bridge|qua cầu|🌉;under the train tracks|bên dưới đường ray|🚆;around the fountain|vòng quanh đài phun nước|⛲',
 'Walk up the street and turn right/turn left/go straight.\nHow do I get to the hotel?\nFirst, walk up the street and turn right.\nThen, walk over the bridge and turn left.',
 'Đi dọc lên phố rồi rẽ phải/rẽ trái/đi thẳng.\nTôi đến khách sạn bằng cách nào?\nĐầu tiên đi lên phố rồi rẽ phải.\nSau đó qua cầu rồi rẽ trái.',
 'Dùng động từ nguyên mẫu để chỉ đường. First và then giúp người nghe theo đúng thứ tự; đây là bản đồ tưởng tượng trong trò đóng vai.',
 [('First, walk around the fountain and turn left.','Đầu tiên đi vòng quanh đài phun nước rồi rẽ trái.'),('Then, walk under the train tracks and go straight.','Sau đó đi dưới đường ray rồi đi thẳng.')],
 [('qa','How do I get to the hotel?','Tôi đến khách sạn bằng cách nào?','First, walk up the street and turn right. Then, walk over the bridge and turn left.','Đầu tiên đi lên phố rồi rẽ phải. Sau đó qua cầu rồi rẽ trái.')])
add(6,1,2,'Getting Around','Transportation','Kể cách đã đi đến một nơi',0,
 'catch a taxi|bắt taxi|🚕;ride the ferry|đi phà|⛴️;take the subway|đi tàu điện ngầm|🚇;ride the bus|đi xe buýt|🚌',
 'What did they do this morning?\nThey caught a taxi to the zoo.\nHow did you get to the museum?\nWe caught a taxi.',
 'Sáng nay họ đã làm gì?\nHọ đã bắt taxi đến sở thú.\nBạn đến bảo tàng bằng cách nào?\nChúng tôi đã bắt taxi.',
 'Did đi với động từ nguyên mẫu trong câu hỏi. Quá khứ bất quy tắc: catch → caught, ride → rode, take → took.',
 [('They rode the ferry this morning.','Họ đã đi phà sáng nay.'),('We took the subway to the museum.','Trong vai diễn, chúng tôi đã đi tàu điện ngầm đến bảo tàng.')],
 [('qa','What did they do this morning?','Sáng nay họ đã làm gì?','They caught a taxi to the zoo.','Họ đã bắt taxi đến sở thú.'),('qa','How did you get to the museum?','Bạn đến bảo tàng bằng cách nào?','We caught a taxi.','Chúng tôi đã bắt taxi.')])
add(6,2,1,'Family Life','Responsibilities','Những việc mỗi người phải làm',2,
 'read textbooks|đọc sách giáo khoa|📚;pay bills|thanh toán hóa đơn|🧾;go to bed early|đi ngủ sớm|🛏️;repair the house|sửa nhà|🏠',
 'I have to read textbooks, but my parents have to pay bills/and my parents do, too.\nI don’t have to read textbooks, but my son/daughter does. I don’t have to pay bills, but my parents do.',
 'Tôi phải đọc sách giáo khoa nhưng bố mẹ phải trả hóa đơn./Tôi phải đọc sách giáo khoa và bố mẹ cũng vậy.\nTôi không phải đọc sách giáo khoa nhưng con trai/con gái tôi phải đọc. Tôi không phải trả hóa đơn nhưng bố mẹ phải trả.',
 'Have to diễn tả việc cần hoặc phải làm; don’t have to nghĩa là không bắt buộc. Mẫu có nhiều vai gia đình, không mô tả gia đình thật của Bông.',
 [('I have to go to bed early, and my parents do, too.','Trong vai diễn, tôi phải đi ngủ sớm và bố mẹ cũng vậy.'),('I don’t have to repair the house, but my parents do.','Trong vai diễn, tôi không phải sửa nhà nhưng bố mẹ phải sửa.')],
 [('repeat','I don’t have to pay bills, but my parents do.','Tôi không phải trả hóa đơn nhưng bố mẹ phải trả.','I don’t have to pay bills, but my parents do.','Tôi không phải trả hóa đơn nhưng bố mẹ phải trả.')])
add(6,2,2,'Family Life','Privileges','Điều được làm vào những thời điểm khác nhau',2,
 'call friends|gọi điện cho bạn|📞;stay up late|thức khuya|🌙;invite a friend over|mời bạn đến chơi|🏡;watch a scary movie|xem phim đáng sợ|🎬',
 'I can call friends on weekends, but I can’t call friends on weekdays.\nMy dad/mom could call friends when he/she was my age, but my mom/dad couldn’t.',
 'Tôi có thể gọi điện cho bạn cuối tuần nhưng không thể gọi trong các ngày thường.\nKhi bằng tuổi tôi, bố/mẹ có thể gọi cho bạn nhưng mẹ/bố thì không.',
 'Can nói điều được làm ở hiện tại; could nói khả năng hoặc điều được làm trong quá khứ. Đây là vai diễn, con dùng quy định thật của gia đình khi tự trả lời.',
 [('I can invite a friend over on weekends, but I can’t invite a friend over on weekdays.','Trong vai diễn, tôi có thể mời bạn đến chơi cuối tuần nhưng không thể mời vào ngày thường.'),('My mom could call friends when she was my age, but my dad couldn’t.','Trong vai diễn, mẹ có thể gọi điện cho bạn khi bằng tuổi tôi nhưng bố thì không.')],
 [('repeat','I can call friends on weekends, but I can’t call friends on weekdays.','Tôi có thể gọi điện cho bạn cuối tuần nhưng không thể gọi vào ngày thường.','I can call friends on weekends, but I can’t call friends on weekdays.','Tôi có thể gọi điện cho bạn cuối tuần nhưng không thể gọi vào ngày thường.')])
add(6,3,1,'Student Life','Experiences','Một việc bắt đầu từ khi nào?',5,
 'own a laptop|sở hữu máy tính xách tay|💻;like mystery novels|thích tiểu thuyết bí ẩn|📚;belong to the judo club|là thành viên câu lạc bộ judo|🥋;know your best friend|quen người bạn thân nhất|👫',
 'He’s owned a laptop since September/for two years.\nHow long have you owned a laptop?\nI’ve owned a laptop since May/for six months.',
 'Bạn ấy đã có máy tính xách tay từ tháng Chín/được hai năm.\nBạn đã có máy tính xách tay bao lâu rồi?\nTôi đã có máy tính từ tháng Năm/được sáu tháng.',
 'Since đi với mốc bắt đầu; for đi với khoảng thời gian. Mẫu dùng hiện tại hoàn thành với trạng thái còn tiếp diễn, không phải thông tin thật của Bông.',
 [('She’s belonged to the judo club for two years.','Trong vai diễn, bạn ấy đã là thành viên câu lạc bộ judo được hai năm.'),('I’ve known my best friend since May.','Trong vai diễn, tôi đã quen bạn thân từ tháng Năm.')],
 [('qa','How long have you owned a laptop?','Bạn đã có máy tính xách tay bao lâu rồi?','I’ve owned a laptop for six months.','Trong vai diễn, tôi đã có máy tính được sáu tháng.')])
add(6,3,2,'Student Life','Experiences','Việc đã diễn ra suốt một khoảng thời gian',5,
 'live in Paris|sống ở Paris|🏙️;play the saxophone|chơi kèn saxophone|🎷;build websites|xây dựng trang web|💻;volunteer at a soup kitchen|tình nguyện ở bếp ăn hỗ trợ cộng đồng|🥣',
 'We’ve/They’ve been living in Paris since we/they were ten/for a long time.\nHow long have you been living in Paris? Since I was ten./For five years.',
 'Chúng tôi/Họ đã sống ở Paris từ khi mười tuổi/được một thời gian dài.\nBạn đã sống ở Paris bao lâu rồi? Từ khi tôi mười tuổi./Được năm năm.',
 'Have/has been + động từ -ing nhấn mạnh việc diễn ra trong một khoảng thời gian. Lượt nghe chọn một câu rõ ràng từ các lựa chọn của sách; tuổi và nơi ở là ví dụ đóng vai.',
 [('I’ve been playing the saxophone for five years.','Trong vai diễn, tôi đã chơi saxophone được năm năm.'),('They’ve been building websites for a long time.','Trong vai diễn, họ đã xây dựng trang web được một thời gian dài.')],
 [('qa','How long have you been living in Paris?','Bạn đã sống ở Paris bao lâu rồi?','For five years.','Trong vai diễn, được năm năm.')])
add(6,4,1,'Wants and Needs','Healthy Habits','Giải thích vì sao đi mua đồ',4,
 'soap|xà phòng|🧼;perfume|nước hoa|🌸;toothpaste|kem đánh răng|🦷;hair gel|keo tạo kiểu tóc|💇',
 'I went to the store because I needed a bar of soap/wanted a bottle of perfume.\nWhy is she going to the store?\nBecause she needs a bar of soap/wants a bottle of perfume.',
 'Tôi đã đi cửa hàng vì cần một bánh xà phòng/muốn một chai nước hoa.\nVì sao bạn nữ đang đi cửa hàng?\nVì bạn ấy cần một bánh xà phòng/muốn một chai nước hoa.',
 'Why hỏi lý do; because mở đầu câu trả lời. Chú ý needed/wanted khi kể chuyện đã qua, needs/wants khi nói hiện tại.',
 [('I went to the store because I needed toothpaste.','Trong vai diễn, tôi đã đi cửa hàng vì cần kem đánh răng.'),('She’s going to the store because she wants hair gel.','Trong vai diễn, bạn ấy đang đi cửa hàng vì muốn mua keo tạo kiểu tóc.')],
 [('qa','Why is she going to the store?','Vì sao bạn nữ đang đi cửa hàng?','Because she needs a bar of soap.','Vì bạn ấy cần một bánh xà phòng.')])
add(6,4,2,'Wants and Needs','Healthy Habits','Nối các việc với before và after',2,
 'conditioner|dầu xả|🧴;deodorant|sản phẩm khử mùi cơ thể|🧴;mouthwash|nước súc miệng|🦷;sunscreen|kem chống nắng|☀️',
 'You should use conditioner after you wash your hair/deodorant before you go to school.\nHe ran out of conditioner while he was at camp, so he bought some more.',
 'Bạn nên dùng dầu xả sau khi gội đầu/sản phẩm khử mùi trước khi đi học.\nBạn nam hết dầu xả khi ở trại nên đã mua thêm.',
 'After/before chỉ thứ tự các việc; while chỉ lúc một việc đang diễn ra, so nối kết quả. Đây là mẫu ngôn ngữ về đồ dùng, con hỏi mẹ trước khi chọn sản phẩm cho mình.',
 [('She ran out of sunscreen while she was at camp, so she bought some more.','Trong vai diễn, bạn ấy hết kem chống nắng khi ở trại nên đã mua thêm.'),('He ran out of mouthwash, so he bought some more.','Trong vai diễn, bạn ấy hết nước súc miệng nên đã mua thêm.')],
 [('repeat','He ran out of conditioner while he was at camp, so he bought some more.','Bạn ấy hết dầu xả khi ở trại nên đã mua thêm.','He ran out of conditioner while he was at camp, so he bought some more.','Bạn ấy hết dầu xả khi ở trại nên đã mua thêm.')])
add(6,5,1,'Around Town','Places to Go','Dùng who để nhận ra một người',4,
 'deli|cửa hàng thức ăn chế biến sẵn|🥪;pet shop|cửa hàng thú cưng|🐾;convenience store|cửa hàng tiện lợi|🏪;jewelry store|cửa hàng trang sức|💍',
 'The boy/girl who is going to the deli is my younger/older brother/sister.\nWhich one is your younger/older brother/sister?\nHe’s/She’s the one who is going to the deli.',
 'Bạn nam/nữ đang đi đến cửa hàng thức ăn là em/anh/chị của tôi.\nAi là em/anh/chị của bạn?\nBạn ấy là người đang đi đến cửa hàng thức ăn.',
 'Who nối thêm thông tin để nhận ra người. Mẫu sách có nhiều lựa chọn nam/nữ, lớn/nhỏ; khi nghe con chọn một vai nhất quán, không phải gia đình thật của Bông.',
 [('The girl who is going to the pet shop is my older sister.','Trong vai diễn, bạn nữ đang đến cửa hàng thú cưng là chị tôi.'),('He’s the one who is going to the convenience store.','Trong vai diễn, bạn ấy là người đang đến cửa hàng tiện lợi.')],
 [('qa','Which one is your younger brother?','Ai là em trai của bạn?','He’s the one who is going to the deli.','Bạn ấy là người đang đến cửa hàng thức ăn chế biến sẵn.','Which one is your younger/older brother/sister?')])
add(6,5,2,'Around Town','Places to Go','Kể lại điều một người đã nói',4,
 'mall|trung tâm thương mại|🛍️;skate park|công viên trượt ván|🛹;sports stadium|sân vận động thể thao|🏟️;science museum|bảo tàng khoa học|🔬',
 'What did he say? He said that he was going to the mall.\nDid she say that she was going to the mall? Yes, she did./No, she didn’t.',
 'Bạn nam đã nói gì? Bạn ấy nói rằng bạn ấy đang đi trung tâm thương mại.\nBạn nữ có nói rằng bạn ấy đang đi trung tâm thương mại không? Có./Không.',
 'He said that… dùng để kể lại lời nói. Trong mẫu này is going đổi thành was going khi tường thuật lại trong quá khứ.',
 [('He said that he was going to the skate park.','Bạn ấy nói rằng bạn ấy đang đi công viên trượt ván.'),('She said that she was going to the science museum.','Bạn ấy nói rằng bạn ấy đang đi bảo tàng khoa học.')],
 [('qa','What did he say?','Bạn nam đã nói gì?','He said that he was going to the mall.','Bạn ấy nói rằng bạn ấy đang đi trung tâm thương mại.'),('qa','Did she say that she was going to the mall?','Bạn nữ có nói rằng bạn ấy đang đi trung tâm thương mại không?','No, she didn’t.','Không.')])
add(6,6,1,'Our Planet','Conservation','Một cách giúp môi trường',3,
 'reuse paper|tái sử dụng giấy|📄;turn off the lights|tắt đèn|💡;start a compost pile|bắt đầu một đống ủ phân hữu cơ|🍂;recycle bottles and cans|tái chế chai và lon|♻️',
 'If you want to help the environment, reuse paper.\nIf you want to help the environment, what can you do?\nI can reuse paper.',
 'Nếu muốn giúp môi trường, hãy tái sử dụng giấy.\nNếu muốn giúp môi trường, bạn có thể làm gì?\nTôi có thể tái sử dụng giấy.',
 'If mở đầu điều kiện; phần sau nói cách làm phù hợp. Khi tự nói, con chọn việc đơn giản mà mình có thể làm cùng người lớn.',
 [('If you want to help the environment, recycle bottles and cans.','Nếu muốn giúp môi trường, hãy tái chế chai và lon.'),('I can turn off the lights.','Tôi có thể tắt đèn.')],
 [('qa','If you want to help the environment, what can you do?','Nếu muốn giúp môi trường, bạn có thể làm gì?','I can reuse paper.','Tôi có thể tái sử dụng giấy.')])
add(6,6,2,'Our Planet','Conservation','Điều kiện và kết quả trong tương lai',3,
 'take public transportation|đi phương tiện giao thông công cộng|🚌;take reusable shopping bags|mang túi mua sắm dùng lại được|🛍️;use energy-saving light bulbs|dùng bóng đèn tiết kiệm điện|💡;keep the air conditioner on low|để điều hòa ở mức thấp|❄️',
 'If we take public transportation, we’ll conserve energy.\nHe’ll conserve energy if he takes public transportation.',
 'Nếu đi phương tiện công cộng, chúng ta sẽ tiết kiệm năng lượng.\nBạn ấy sẽ tiết kiệm năng lượng nếu đi phương tiện công cộng.',
 'Điều kiện loại một: if + hiện tại đơn, will + động từ nguyên mẫu. Có thể đổi thứ tự hai vế như mẫu sách.',
 [('If we use energy-saving light bulbs, we’ll conserve energy.','Nếu dùng bóng đèn tiết kiệm điện, chúng ta sẽ tiết kiệm năng lượng.'),('She’ll conserve energy if she takes public transportation.','Bạn ấy sẽ tiết kiệm năng lượng nếu đi phương tiện công cộng.')],
 [('repeat','If we take public transportation, we’ll conserve energy.','Nếu đi phương tiện công cộng, chúng ta sẽ tiết kiệm năng lượng.','If we take public transportation, we’ll conserve energy.','Nếu đi phương tiện công cộng, chúng ta sẽ tiết kiệm năng lượng.')])
add(6,7,1,'Achievements','The Arts','Nói về tác phẩm được biểu diễn',5,
 'Verdi’s operas|những vở opera của Verdi|🎼;Picasso’s paintings|những bức tranh của Picasso|🖼️;Shakespeare’s plays|những vở kịch của Shakespeare|🎭;Beethoven’s symphonies|những bản giao hưởng của Beethoven|🎻',
 'Verdi’s operas are performed here.\nWhose paintings are displayed here?\nPicasso’s paintings are displayed here.',
 'Những vở opera của Verdi được biểu diễn ở đây.\nTranh của ai được trưng bày ở đây?\nTranh của Picasso được trưng bày ở đây.',
 'Bị động hiện tại dùng is/are + phân từ khi nói tác phẩm được biểu diễn hoặc trưng bày. Whose hỏi của ai. Hãy đóng vai người giới thiệu một phòng triển lãm.',
 [('Shakespeare’s plays are performed here.','Trong vai diễn, những vở kịch của Shakespeare được biểu diễn ở đây.'),('Beethoven’s symphonies are performed here.','Trong vai diễn, những bản giao hưởng của Beethoven được biểu diễn ở đây.')],
 [('qa','Whose paintings are displayed here?','Tranh của ai được trưng bày ở đây?','Picasso’s paintings are displayed here.','Tranh của Picasso được trưng bày ở đây.')])
add(6,7,2,'Achievements','Engineering Projects','Công trình được xây dựng khi nào?',0,
 'Erie Canal|kênh đào Erie|🚢;Trans-Siberian Railway|đường sắt xuyên Siberia|🚆;Hoover Dam|đập Hoover|🏞️;Seikan Tunnel|đường hầm Seikan|🚇',
 'The Erie Canal was completed in 1825.\nWhen was the Erie Canal constructed?\nIt was started in 1817, and it was finished in 1825.',
 'Kênh đào Erie được hoàn thành năm 1825.\nKênh đào Erie được xây dựng khi nào?\nNó được khởi công năm 1817 và hoàn thành năm 1825.',
 'Bị động quá khứ dùng was/were + phân từ. Các mốc 1817 và 1825 ở đây được giữ theo mẫu sách; con không cần đoán ngày của các công trình còn lại.',
 [('The Erie Canal was started in 1817.','Kênh đào Erie được khởi công năm 1817.'),('The Erie Canal was finished in 1825.','Kênh đào Erie được hoàn thành năm 1825.')],
 [('qa','When was the Erie Canal constructed?','Kênh đào Erie được xây dựng khi nào?','It was started in 1817, and it was finished in 1825.','Nó được khởi công năm 1817 và hoàn thành năm 1825.')])
add(6,8,1,'Graduation Day','Adjectives','Phân biệt cảm giác và điều gây cảm giác',5,
 'boring speech|bài phát biểu gây chán|🎤;bored audience|khán giả cảm thấy chán|😐;exciting award ceremony|lễ trao giải hào hứng|🏆;excited award recipients|những người nhận giải hào hứng|😊',
 'This year the speech is boring, but last year it was even more boring.\nThis year the audience is bored, but last year they were even more bored.\nThe speech is boring this year, and it will be just as boring next year.\nThe audience is bored this year, and they will be just as bored next year.',
 'Năm nay bài phát biểu gây chán nhưng năm ngoái còn chán hơn.\nNăm nay khán giả thấy chán nhưng năm ngoái họ còn chán hơn.\nBài phát biểu gây chán năm nay và năm sau sẽ vẫn chán như thế.\nKhán giả thấy chán năm nay và năm sau vẫn sẽ thấy chán như thế.',
 'Tính từ -ing mô tả điều tạo cảm giác; -ed mô tả người có cảm giác. Mẫu là nhận xét trong vai diễn, không phải nhận xét về Bông hoặc buổi lễ thật.',
 [('This year the award ceremony is exciting, but last year it was even more exciting.','Trong vai diễn, lễ trao giải năm nay hào hứng nhưng năm ngoái còn hào hứng hơn.'),('The award recipients are excited this year, and they will be just as excited next year.','Trong vai diễn, người nhận giải hào hứng năm nay và năm sau cũng sẽ hào hứng như thế.')],
 [('repeat','This year the speech is boring, but last year it was even more boring.','Năm nay bài phát biểu gây chán nhưng năm ngoái còn chán hơn.','This year the speech is boring, but last year it was even more boring.','Năm nay bài phát biểu gây chán nhưng năm ngoái còn chán hơn.')])
add(6,8,2,'Graduation Day','Things to Do','Việc đang làm và việc làm cả buổi',5,
 'open presents|mở quà|🎁;write thank-you cards|viết thiệp cảm ơn|💌;send text messages|gửi tin nhắn|📱;hang out with friends|đi chơi cùng bạn bè|👫',
 'I’m opening presents now.\nI’ve been opening presents all afternoon.\nWhat are you doing now?\nI’m opening presents.\nWhat have you been doing all day?\nI’ve been opening presents.',
 'Tôi đang mở quà lúc này.\nTôi đã mở quà suốt buổi chiều.\nBạn đang làm gì lúc này?\nTôi đang mở quà.\nBạn đã làm gì suốt cả ngày?\nTôi đã mở quà.',
 'Hiện tại tiếp diễn tả việc lúc này; hiện tại hoàn thành tiếp diễn nhấn mạnh khoảng thời gian tới hiện tại. Các câu mở quà là tình huống đóng vai.',
 [('I’m writing thank-you cards now.','Trong vai diễn, tôi đang viết thiệp cảm ơn.'),('I’ve been hanging out with friends all afternoon.','Trong vai diễn, tôi đã đi chơi cùng bạn bè suốt buổi chiều.')],
 [('qa','What are you doing now?','Bạn đang làm gì lúc này?','I’m opening presents.','Tôi đang mở quà.'),('qa','What have you been doing all day?','Bạn đã làm gì suốt cả ngày?','I’ve been opening presents.','Tôi đã mở quà suốt cả ngày.')])

def norm(text):
 text=re.sub(r'\s+',' ',text).strip()
 return re.sub(r'\s*/\s*','/',text)
def expand_cue(text):
 # Each slash joins local alternatives (we/they, morning/afternoon, etc.).
 parts=text.split(' ');variants=['']
 for token in parts:
  body,punctuation=re.match(r'^(.*?)([?.!,]*)$',token).groups()
  options=[o+punctuation for o in body.split('/')]
  variants=[(v+' '+o).strip() for v in variants for o in options]
 return variants
texts={level:' '.join(p.get_text() for p in fitz.open(SOURCE/f'level{level}.pdf')) for level in URLS}
lessons=[]
for level,unit,lesson,unit_title,topic,title_vi,art,words,pattern,vi,note,models,reflex in rows:
 assert norm(pattern) in norm(texts[level]),(level,unit,lesson,'pattern not found')
 lid=f'eu-{level}-u{unit}-l{lesson}'
 vocab=[]
 for i,item in enumerate(words.split(';')):
  en,meaning,emoji=item.split('|');assert norm(en) in norm(texts[level]),(lid,en)
  vocab.append(dict(en=en,vi=meaning,emoji=emoji,audio=f'assets/everybody-audio/{lid}-word-{i}.mp3'))
 model=[dict(en=en,vi=meaning,audio=f'assets/everybody-audio/{lid}-model-{i}.mp3') for i,(en,meaning) in enumerate(models)]
 exercises=[]
 for i,r in enumerate(reflex):
  kind,cue,cuevi,answer,answervi,*source=r
  template=source[0] if source else cue
  assert norm(template) in norm(pattern),(lid,template)
  if source:assert cue in expand_cue(template),(lid,cue,template)
  assert '/' not in cue and '/' not in answer
  assert kind!='repeat' or cue==answer
  exercise=dict(kind=kind,cue_en=cue,cue_vi=cuevi,answer_en=answer,answer_vi=answervi,cue_audio=f'assets/everybody-audio/{lid}-cue-{i}.mp3',answer_audio=f'assets/everybody-audio/{lid}-answer-{i}.mp3',sourceCuePattern=template,sourceCueVariant=bool(source))
  exercises.append(exercise)
 lessons.append(dict(id=lid,level=level,unit=unit,lesson=lesson,title_vi=title_vi,title_en=f'{unit_title} · {topic}',unitTitle=unit_title,edition=2,words=vocab,pattern=dict(en=pattern,vi=vi,explain_vi=note,sourceExact=True),models=model,question_vi='Nghe từ, giữ đúng mẫu câu và thử trả lời theo tình huống đóng vai.',sourceUrl=URLS[level],sourcePage=1,sourceLabel=f'Oxford Everybody Up 2nd Edition · Level {level} · Unit {unit}, Lesson {lesson} · syllabus PDF 1',artAtlas='upper',art=art,writingPrompt_vi='Con chọn từ của bài và viết hai câu theo mẫu. Nếu kể về bản thân, con dùng thông tin thật; các ví dụ trong bài là trò đóng vai.',reflex=exercises,modelLabel='Câu luyện tập do khu vườn biên soạn theo cấu trúc của sách; tình huống là đóng vai, không phải thông tin cá nhân của Bông.'))
assert len(lessons)==32 and len({l['id'] for l in lessons})==32
for level in ['5','6']:
 group=[l for l in lessons if l['level']==level];assert len(group)==16
 assert {(l['unit'],l['lesson']) for l in group}=={(u,l) for u in range(1,9) for l in [1,2]}
for l in lessons:assert len(l['words'])==4 and len(l['models'])==2 and 1<=len(l['reflex'])<=2
output=dict(sources=[dict(id='oup-eu2-'+level,title=f'Oxford Everybody Up 2nd Edition · Level {level} · Syllabus',url=url) for level,url in URLS.items()],lessons=lessons)
(ROOT/'dist/everybody-56.json').write_text(json.dumps(output,ensure_ascii=False,indent=2))
print('Built',len(lessons),'Level5/6 lessons,',sum(len(l['reflex']) for l in lessons),'reflex items; all patterns and cue variants source-checked.')
