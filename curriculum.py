"""Original bilingual practice, organised by level and everyday topic."""
def expand(unit,units):
    def add(level,slug,title,english,emoji,words,lines,rule,question,options,answer):
        pairs=[s.split('|') for s in lines.split('~')]
        u=unit(level,slug,title,english,emoji,[w.split('|') for w in words.split(';')],rule,*pairs[0],question,options,answer,rule)
        u['shadowLines']=[dict(en=a,vi=b) for a,b in pairs]
        units.append(u)

    add('starters','hello','Xin chào, bạn nhỏ!','Hello, little friend','👋','hello|xin chào|👋;name|tên|🏷️;please|làm ơn|🌷;thanks|cảm ơn|💝',
        'Hello! My name is Bong.|Xin chào! Tên con là Bông.~What is your name?|Bạn tên là gì?~Thank you, Mum.|Con cảm ơn mẹ.',
        '“My name is…” dùng để giới thiệu tên của mình. “Your name” là tên của bạn.','Điền từ: My name ___ Bong.',['is','are','am'],0)
    add('starters','numbers','Cùng đếm nhé','Count with me','🔢','one|một|1️⃣;two|hai|2️⃣;three|ba|3️⃣;four|bốn|4️⃣',
        'I can see three birds.|Con nhìn thấy ba con chim.~There are two cats.|Có hai con mèo.~How many dogs can you see?|Bạn nhìn thấy bao nhiêu con chó?',
        '“How many” hỏi số lượng. Sau số lớn hơn một, danh từ thường ở số nhiều.','Chọn cụm đúng: three ___.',['bird','birds','a bird'],1)
    add('starters','body','Từ đầu đến chân','Head to toe','🖐️','head|đầu|🙂;hand|bàn tay|🖐️;foot|bàn chân|🦶;eye|mắt|👁️',
        'This is my hand.|Đây là bàn tay của con.~I have got two eyes.|Con có hai mắt.~Touch your head, please.|Hãy chạm vào đầu của bạn nhé.',
        'Một bàn chân là “a foot”; nhiều bàn chân là “feet”.','Điền từ: I have got two ___.',['foot','feet','a foot'],1)
    add('starters','clothes','Tủ áo nhiều màu','My colourful clothes','👗','dress|váy liền|👗;skirt|chân váy|👚;hat|mũ|👒;sock|tất|🧦',
        'I am wearing a yellow dress.|Con đang mặc một chiếc váy màu vàng.~My hat is pink.|Mũ của con màu hồng.~These are my socks.|Đây là những chiếc tất của con.',
        '“I am wearing…” dùng để nói quần áo con đang mặc.','Điền từ: I ___ wearing a hat.',['is','are','am'],2)
    add('starters','toys','Những món đồ chơi','My toy box','🧸','doll|búp bê|🪆;robot|rô bốt|🤖;kite|diều|🪁;ball|quả bóng|⚽',
        'I have got a teddy bear.|Con có một chú gấu bông.~The robot is in the box.|Rô bốt ở trong hộp.~This is my favourite toy.|Đây là món đồ chơi yêu thích của con.',
        '“I have got…” có nghĩa là “Con có…”.','Điền từ: I ___ got a robot.',['has','have','having'],1)
    add('starters','sports','Ra sân chơi thôi','Let us play','⚽','football|bóng đá|⚽;tennis|quần vợt|🎾;swim|bơi|🏊;run|chạy|🏃',
        'I can swim.|Con biết bơi.~Can you play tennis?|Bạn biết chơi quần vợt không?~Let us play football.|Chúng mình cùng chơi bóng đá nhé.',
        'Sau “can” dùng động từ nguyên mẫu: can swim, can run.','Điền từ: I can ___.',['swims','swimming','swim'],2)
    add('starters','transport','Cùng lên đường','Off we go','🚂','bus|xe buýt|🚌;car|ô tô|🚗;train|tàu hỏa|🚂;bike|xe đạp|🚲',
        'This is a blue bus.|Đây là một chiếc xe buýt màu xanh.~I go to school by bus.|Con đến trường bằng xe buýt.~My bike is red.|Xe đạp của con màu đỏ.',
        '“By bus” nghĩa là “bằng xe buýt”. Không thêm “a” giữa “by” và “bus”.','Điền từ: I go to school ___ bus.',['by','on a by','at'],0)
    add('starters','farm','Một ngày ở nông trại','At the farm','🐮','cow|bò|🐮;duck|vịt|🦆;horse|ngựa|🐴;goat|dê|🐐',
        'There is a cow.|Có một con bò.~There are two ducks.|Có hai con vịt.~The horse is brown.|Con ngựa màu nâu.',
        'Một vật dùng “There is”; nhiều vật dùng “There are”.','Điền từ: There ___ two ducks.',['is','am','are'],2)
    add('starters','park','Chơi trong công viên','A day in the park','🌳','park|công viên|🏞️;playground|sân chơi|🛝;tree|cây|🌳;flower|bông hoa|🌼',
        'The children are in the park.|Các bạn nhỏ ở trong công viên.~I can see a big tree.|Con nhìn thấy một cái cây lớn.~The flowers are yellow.|Những bông hoa màu vàng.',
        '“The children” là nhiều bạn nhỏ nên đi với “are”.','Điền từ: The children ___ in the park.',['is','are','am'],1)
    add('starters','actions','Bông đang làm gì?','What are you doing','🎨','draw|vẽ|🎨;read|đọc|📖;sing|hát|🎤;jump|nhảy|🤸',
        'I am drawing a cat.|Con đang vẽ một con mèo.~She is reading a book.|Bạn ấy đang đọc sách.~We are singing.|Chúng con đang hát.',
        'Việc đang diễn ra dùng am/is/are + động từ thêm -ing.','Điền từ: She is ___ a book.',['read','reads','reading'],2)
    add('starters','feelings','Cảm xúc của con','How do you feel','😊','happy|vui|😊;sad|buồn|😢;angry|giận|😠;funny|buồn cười|🤭',
        'I am happy today.|Hôm nay con vui.~The baby is sad.|Em bé đang buồn.~My friend is funny.|Bạn của con thật vui tính.',
        'Dùng “I am…” để nói cảm xúc: I am happy, I am sad.','Điền từ: I ___ happy.',['are','am','is'],1)
    add('starters','places','Những nơi thân quen','Places I know','🏫','school|trường học|🏫;shop|cửa hàng|🏪;zoo|vườn thú|🦁;beach|bãi biển|🏖️',
        'Where is the school?|Trường học ở đâu?~The shop is next to the school.|Cửa hàng ở bên cạnh trường học.~I like the beach.|Con thích bãi biển.',
        '“Where” dùng để hỏi ở đâu. “What” dùng để hỏi cái gì.','Chọn từ hỏi: ___ is the school?',['What','Who','Where'],2)
    add('starters','positions','Gấu bông ở đâu?','Where is Teddy','🧸','in|ở trong|📦;on|ở trên|⬆️;under|ở dưới|⬇️;behind|ở phía sau|🌳',
        'The bear is under the chair.|Chú gấu ở dưới ghế.~The ball is in the box.|Quả bóng ở trong hộp.~The cat is behind the tree.|Con mèo ở phía sau cái cây.',
        '“In” là ở trong; “on” là ở trên; “under” là ở dưới; “behind” là ở phía sau.','“Ở phía sau cái cây” là gì?',['behind the tree','on the tree','in the tree'],0)
    add('starters','meals','Một ngày ngon lành','Breakfast to dinner','🍽️','breakfast|bữa sáng|🥣;lunch|bữa trưa|🍚;dinner|bữa tối|🍽️;water|nước|💧',
        'I eat breakfast in the morning.|Con ăn sáng vào buổi sáng.~I drink water.|Con uống nước.~Would you like some milk?|Bạn có muốn uống một ít sữa không?',
        '“Would you like…?” dùng để mời ai đó một cách lịch sự.','Chọn lời mời lịch sự.',['Would you like some milk?','You milk like?','Milk would you?'],0)

    add('movers','rooms','Khám phá ngôi nhà','Upstairs and downstairs','🏠','upstairs|ở tầng trên|⬆️;downstairs|ở tầng dưới|⬇️;balcony|ban công|🏡;basement|tầng hầm|🏠',
        'My bedroom is upstairs.|Phòng ngủ của con ở tầng trên.~There is a balcony.|Có một ban công.~We are going downstairs.|Chúng con đang đi xuống tầng dưới.',
        '“Upstairs” và “downstairs” có thể đứng sau “is” mà không cần “in”.','Chọn câu đúng.',['My room is upstairs.','My room is in upstairs.','My room are upstairs.'],0)
    add('movers','relatives','Đại gia đình của Bông','Our big family','👪','aunt|cô, dì, thím hoặc mợ|👩;uncle|chú, bác hoặc cậu|👨;daughter|con gái|👧;son|con trai|👦',
        'My aunt has got a daughter.|Dì của con có một người con gái.~This is my uncle.|Đây là chú của con.~We visited our grandparents.|Chúng con đã đến thăm ông bà.',
        'Với “he”, “she” hoặc một người, dùng “has got”.','Điền từ: My aunt ___ got a son.',['have','has','having'],1)
    add('movers','food','Bữa trưa bên hồ','Lunch by the lake','🥪','sandwich|bánh mì kẹp|🥪;soup|súp|🥣;cheese|phô mai|🧀;bowl|bát|🥣',
        'I would like a sandwich.|Con muốn một chiếc bánh mì kẹp.~There is some soup in the bowl.|Có một ít súp trong bát.~Are you hungry?|Bạn có đói không?',
        '“Some soup” nói một ít súp; không dùng “a soup” để đếm súp trong bài này.','Điền từ: There is ___ soup in the bowl.',['some','many','an'],0)
    add('movers','sport','Những trò chơi mới','Try a new sport','⛸️','skate|trượt patin hoặc trượt băng|⛸️;sail|đi thuyền buồm|⛵;hop|nhảy lò cò|🦘;skip|nhảy dây|🤸',
        'I like skating.|Con thích trượt băng.~We went sailing yesterday.|Hôm qua chúng con đã đi thuyền buồm.~She can skip very well.|Bạn ấy nhảy dây rất giỏi.',
        'Sau “like” có thể dùng động từ thêm -ing để nói sở thích.','Điền từ: I like ___.',['skates','skating','skated'],1)
    add('movers','jobs','Những người giúp đỡ','People who help','👩‍⚕️','nurse|y tá|🧑‍⚕️;farmer|nông dân|🧑‍🌾;driver|người lái xe|🧑‍✈️;cook|đầu bếp|🧑‍🍳',
        'A nurse works in a hospital.|Y tá làm việc ở bệnh viện.~My uncle is a farmer.|Chú của con là nông dân.~The cook is making soup.|Đầu bếp đang nấu súp.',
        'Nói nghề của một người thường dùng “a” hoặc “an”: She is a nurse.','Điền từ: She is ___ nurse.',['a','an','some'],0)
    add('movers','trip','Chuyến đi bằng xe buýt','A little bus trip','🎫','ticket|vé|🎫;station|nhà ga hoặc bến|🚉;tractor|máy kéo|🚜;trip|chuyến đi|🧳',
        'We bought two tickets.|Chúng con đã mua hai vé.~The bus is at the station.|Xe buýt đang ở bến.~We enjoyed our trip.|Chúng con đã rất thích chuyến đi.',
        'Quá khứ của “buy” là “bought”.','Điền từ: We ___ two tickets yesterday.',['buy','buying','bought'],2)
    add('movers','birthday','Bữa tiệc sinh nhật','A birthday party','🎂','party|bữa tiệc|🎉;present|quà tặng|🎁;invite|mời|💌;clown|chú hề|🤡',
        'I invited my friends.|Con đã mời các bạn của con.~There were ten children at the party.|Có mười bạn nhỏ ở bữa tiệc.~We had a lovely day.|Chúng con đã có một ngày thật vui.',
        'Trong quá khứ, nhiều người hoặc vật dùng “there were”.','Điền từ: There ___ ten children at the party.',['was','were','is'],1)
    add('movers','shopping','Đi chợ cùng mẹ','Shopping with Mum','🛒','supermarket|siêu thị|🛒;bottle|chai|🍶;vegetable|rau củ|🥕;milkshake|sữa lắc|🥤',
        'How much is this milkshake?|Cốc sữa lắc này giá bao nhiêu?~We need a bottle of water.|Chúng ta cần một chai nước.~Mum bought some vegetables.|Mẹ đã mua một ít rau củ.',
        '“How much is…?” dùng để hỏi giá của một món đồ.','Điền từ: How ___ is this milkshake?',['many','much','often'],1)
    add('movers','wildlife','Bạn ở dưới đại dương','Under the sea','🐬','dolphin|cá heo|🐬;whale|cá voi|🐳;shark|cá mập|🦈;penguin|chim cánh cụt|🐧',
        'The whale is bigger than the dolphin.|Cá voi lớn hơn cá heo.~The penguin is swimming.|Chim cánh cụt đang bơi.~We saw a shark.|Chúng con đã nhìn thấy một con cá mập.',
        '“Big” đổi thành “bigger” khi so sánh hơn; viết gấp đôi chữ g.','Điền từ: The whale is ___ than the dolphin.',['big','biggest','bigger'],2)
    add('movers','country','Dạo chơi miền quê','In the countryside','🏞️','field|cánh đồng|🌾;mountain|núi|⛰️;river|sông|🏞️;village|làng|🏘️',
        'There is a river near the village.|Có một con sông gần ngôi làng.~We walked across the field.|Chúng con đã đi qua cánh đồng.~The mountains are beautiful.|Những ngọn núi thật đẹp.',
        '“Near” có nghĩa là “gần”. Với “a river”, dùng “there is”.','Điền từ: There ___ a river near the village.',['are','is','am'],1)
    add('movers','school','Một ngày đến lớp','A day at school','📝','homework|bài tập về nhà|📝;mistake|lỗi sai|🧩;break|giờ nghỉ|🛝;website|trang web|💻',
        'I did my homework after school.|Con đã làm bài tập sau giờ học.~We can learn from our mistakes.|Chúng ta có thể học từ lỗi sai.~Let us have a break.|Chúng mình nghỉ một chút nhé.',
        'Quá khứ của “do” là “did”. Sai một chút giúp con biết điều cần học thêm.','Điền từ: I ___ my homework yesterday.',['did','do','doing'],0)
    add('movers','clock','Ngày và giờ','Days and times','🕰️','Monday|thứ Hai|🗓️;Friday|thứ Sáu|📅;weekend|cuối tuần|🌻;yesterday|hôm qua|🕰️',
        'I play tennis on Monday.|Con chơi quần vợt vào thứ Hai.~School starts at eight o’clock.|Trường bắt đầu lúc tám giờ.~Yesterday was Friday.|Hôm qua là thứ Sáu.',
        'Dùng “on” với ngày trong tuần; dùng “at” với giờ.','Điền từ: I play tennis ___ Monday.',['in','at','on'],2)
    add('movers','past','Ngày hôm qua của con','What happened yesterday','📸','bring|mang đến|🎁;buy|mua|🛍️;find|tìm thấy|🔎;lose|làm mất|🧩',
        'I found my favourite book.|Con đã tìm thấy quyển sách yêu thích.~She brought a present.|Bạn ấy đã mang đến một món quà.~We bought some fruit.|Chúng con đã mua một ít trái cây.',
        'Các dạng quá khứ cần nhớ: find–found, bring–brought, buy–bought, lose–lost.','Quá khứ của “find” là gì?',['finded','found','finding'],1)
    add('movers','stories','Kể một câu chuyện nhỏ','Tell me a story','📚','first|đầu tiên|1️⃣;then|sau đó|2️⃣;because|bởi vì|💬;surprised|ngạc nhiên|😮',
        'First, we went to the park.|Đầu tiên, chúng con đến công viên.~Then, we found a small kitten.|Sau đó, chúng con tìm thấy một chú mèo con.~We were happy because the kitten was safe.|Chúng con vui vì chú mèo đã an toàn.',
        '“Because” nối một việc với lý do của việc đó.','Điền từ: We were happy ___ the kitten was safe.',['because','than','but not'],0)

    add('flyers','materials','Đồ vật làm từ gì?','What is it made of','🪵','wood|gỗ|🪵;metal|kim loại|🔩;plastic|nhựa|🧴;wool|len|🧶',
        'This chair is made of wood.|Chiếc ghế này được làm từ gỗ.~My scarf is made of wool.|Khăn của con được làm từ len.~The box is lighter than the chair.|Chiếc hộp nhẹ hơn chiếc ghế.',
        '“Made of” dùng để nói chất liệu của một đồ vật.','Điền từ: This chair is made ___ wood.',['of','at','on'],0)
    add('flyers','jobs','Khi lớn lên, con muốn…','When I grow up','🚀','astronaut|phi hành gia|🧑‍🚀;engineer|kỹ sư|🧑‍🔧;journalist|nhà báo|📰;artist|họa sĩ hoặc nghệ sĩ|🧑‍🎨',
        'I would like to be an astronaut.|Con muốn trở thành phi hành gia.~An engineer designs useful things.|Kỹ sư thiết kế những thứ hữu ích.~What would you like to do?|Bạn muốn làm công việc gì?',
        '“Would like to + động từ” nói điều con muốn làm.','Điền từ: I would like ___ an artist.',['be','to be','being'],1)
    add('flyers','directions','Tấm bản đồ của Bông','Follow the map','🗺️','left|bên trái|👈;right|bên phải|👉;corner|góc|📐;museum|bảo tàng|🏛️',
        'Turn left at the corner.|Rẽ trái ở góc đường.~The museum is opposite the bank.|Bảo tàng ở đối diện ngân hàng.~Go straight on, then turn right.|Đi thẳng, rồi rẽ phải.',
        'Chỉ đường bắt đầu bằng động từ nguyên mẫu: Turn left. Go straight on.','Chọn câu chỉ đường đúng.',['Turning left at the corner.','Turns left at the corner.','Turn left at the corner.'],2)
    add('flyers','seasons','Bốn mùa trong năm','Seasons of the year','🍂','spring|mùa xuân|🌷;summer|mùa hè|☀️;autumn|mùa thu|🍁;winter|mùa đông|❄️',
        'Flowers grow in spring.|Hoa mọc vào mùa xuân.~We went camping last summer.|Chúng con đã cắm trại vào mùa hè năm ngoái.~I am going to visit my aunt in winter.|Con dự định đến thăm dì vào mùa đông.',
        'Dùng “in” với mùa: in spring, in summer, in autumn, in winter.','Điền từ: Flowers grow ___ spring.',['in','on','at'],0)
    add('flyers','emotions','Lắng nghe cảm xúc','Listen to your feelings','💗','worried|lo lắng|😟;excited|háo hức|🤩;bored|chán|🥱;pleased|vui lòng, hài lòng|😊',
        'I feel excited about the trip.|Con thấy háo hức về chuyến đi.~She was worried because her cat was missing.|Bạn ấy đã lo vì con mèo bị lạc.~It is all right to ask for help.|Nhờ giúp đỡ là điều bình thường.',
        '“Feel” đi với tính từ chỉ cảm xúc: feel excited, feel worried.','Điền từ: I feel ___ about the trip.',['excite','excited','excitingly'],1)
    add('flyers','hobbies','Câu lạc bộ nhỏ','Join the club','🎻','collect|sưu tầm|🪙;chess|cờ vua|♟️;violin|đàn vi ô lông|🎻;concert|buổi hòa nhạc|🎼',
        'I have collected ten postcards.|Con đã sưu tầm được mười tấm bưu thiếp.~She enjoys playing the violin.|Bạn ấy thích chơi đàn vi ô lông.~We are going to a concert.|Chúng con sắp đi xem hòa nhạc.',
        'Sau “enjoy” dùng động từ thêm -ing.','Điền từ: She enjoys ___ the violin.',['plays','play','playing'],2)
    add('flyers','inventions','Những ý tưởng tí hon','A bright idea','💡','invent|phát minh|💡;design|thiết kế|✏️;machine|máy móc|⚙️;screen|màn hình|🖥️',
        'The machine helps us carry heavy things.|Chiếc máy giúp chúng ta mang những vật nặng.~I have designed a little robot.|Con đã thiết kế một rô bốt nhỏ.~What will your robot do?|Rô bốt của bạn sẽ làm gì?',
        'Sau “will” dùng động từ nguyên mẫu để nói việc trong tương lai.','Điền từ: My robot will ___ me.',['helps','help','helping'],1)
    add('flyers','team','Chơi đẹp cùng đồng đội','A good team','🏅','team|đội|👫;competition|cuộc thi|🏅;prize|giải thưởng|🎁;winner|người chiến thắng|🏆',
        'Our team entered a competition.|Đội của chúng con đã tham gia một cuộc thi.~Everyone tried their best.|Mọi người đều cố gắng hết sức.~Winning is not the only important thing.|Chiến thắng không phải điều quan trọng duy nhất.',
        '“Everyone” chỉ mọi người nhưng đi với động từ số ít ở hiện tại.','Điền từ: Everyone ___ their best.',['try','tries','trying'],1)
    add('flyers','care','Chăm sóc và giúp đỡ','Take good care','🩹','bandage|băng vết thương|🩹;medicine|thuốc|💊;ambulance|xe cứu thương|🚑;look after|chăm sóc|💗',
        'Mum looked after me when I was ill.|Mẹ đã chăm sóc con khi con bị ốm.~You should tell a grown-up if you feel unwell.|Con nên báo người lớn nếu thấy không khỏe.~The nurse put a bandage on my arm.|Y tá đã băng cánh tay của con.',
        '“If” có nghĩa là “nếu”, dùng để nêu một điều kiện.','Điền từ: Tell a grown-up ___ you feel unwell.',['if','than','during'],0)
    add('flyers','festivals','Ngày hội rực rỡ','A lovely festival','🏮','festival|lễ hội|🏮;costume|trang phục hóa trang|🦸;invitation|lời mời|💌;celebrate|ăn mừng|🎉',
        'We wore colourful costumes.|Chúng con đã mặc trang phục nhiều màu.~The festival was more exciting than I expected.|Lễ hội thú vị hơn con mong đợi.~I sent an invitation to my friend.|Con đã gửi lời mời cho bạn.',
        'Tính từ dài dùng “more + tính từ + than” để so sánh hơn.','Điền từ: The festival was ___ exciting than I expected.',['most','more','mucher'],1)
    add('flyers','stories','Goldilocks kể chuyện','Once upon a time','📜','suddenly|bỗng nhiên|✨;appear|xuất hiện|🪄;disappear|biến mất|💨;creature|sinh vật|🦄',
        'Goldilocks was reading when she heard a sound.|Goldilocks đang đọc sách thì nghe một âm thanh.~Suddenly, a tiny creature appeared.|Bỗng nhiên, một sinh vật bé xíu xuất hiện.~It was looking for its family.|Nó đang tìm gia đình của mình.',
        '“Was/were + -ing” tả việc đang diễn ra khi một sự việc khác xảy đến.','Điền từ: She was reading when she ___ a sound.',['hears','hearing','heard'],2)
    add('flyers','rules','An toàn và tử tế','Safe and kind','🚦','careful|cẩn thận|👀;dangerous|nguy hiểm|⚠️;safe|an toàn|🛟;should|nên|💬',
        'We must stop at the red light.|Chúng ta phải dừng khi đèn đỏ.~You should be kind to others.|Con nên tử tế với mọi người.~We must not run across the road.|Chúng ta không được chạy băng qua đường.',
        '“Must not + động từ” nói điều không được làm.','Điền từ: We must not ___ across the road.',['runs','run','running'],1)
    add('flyers','space','Bông bay vào vũ trụ','Beyond the stars','🪐','rocket|tên lửa|🚀;space|vũ trụ|🌌;Earth|Trái Đất|🌍;spaceship|tàu vũ trụ|🛸',
        'The spaceship travelled past the moon.|Tàu vũ trụ đã bay qua mặt trăng.~Earth is our home.|Trái Đất là ngôi nhà của chúng ta.~If I saw an alien, I would say hello.|Nếu nhìn thấy người ngoài hành tinh, con sẽ chào.',
        'Sau “would” dùng động từ nguyên mẫu: would say, would go.','Điền từ: I would ___ hello.',['said','say','saying'],1)
    add('flyers','messages','Lá thư gửi người thương','A letter with love','💌','letter|lá thư|💌;envelope|phong bì|✉️;stamp|tem|📮;postcard|bưu thiếp|🌄',
        'Dear Mum, thank you for helping me.|Mẹ thân yêu, con cảm ơn mẹ đã giúp con.~I have written a letter to my grandma.|Con đã viết một lá thư cho bà.~I wish you a lovely day.|Con chúc mẹ một ngày thật vui.',
        'Quá khứ phân từ của “write” là “written”: have written.','Điền từ: I have ___ a letter.',['wrote','write','written'],2)

    extras={
    'starters-animals':[('The cat is small.','Con mèo nhỏ.'),('I can see a frog.','Con nhìn thấy một con ếch.')],
    'starters-colours':[('The tree is green.','Cái cây màu xanh lá.'),('My book is purple.','Sách của con màu tím.')],
    'starters-family':[('I love my family.','Con yêu gia đình của con.'),('This is my father.','Đây là bố của con.')],
    'starters-food':[('Would you like a banana?','Bạn có muốn một quả chuối không?'),('I drink milk in the morning.','Con uống sữa vào buổi sáng.')],
    'starters-school':[('My pencil is in my bag.','Bút chì của con ở trong cặp.'),('I like my school.','Con thích trường của con.')],
    'starters-home':[('The chair is next to the bed.','Chiếc ghế ở bên cạnh giường.'),('I like our garden.','Con thích khu vườn của chúng ta.')],
    'movers-weather':[('There are clouds in the sky.','Có những đám mây trên trời.'),('Look at that beautiful rainbow.','Hãy nhìn cầu vồng đẹp kia.')],
    'movers-town':[('We went to the cinema yesterday.','Hôm qua chúng con đã đến rạp chiếu phim.'),('Where is the market?','Chợ ở đâu?')],
    'movers-health':[('I am feeling tired.','Con đang thấy mệt.'),('Mum took me to the doctor.','Mẹ đã đưa con đi bác sĩ.')],
    'movers-weekend':[('We had a picnic by the lake.','Chúng con đã dã ngoại bên hồ.'),('The waterfall was beautiful.','Thác nước thật đẹp.')],
    'movers-day':[('I always do my homework after school.','Con luôn làm bài tập sau giờ học.'),('Sometimes we play in the garden.','Thỉnh thoảng chúng con chơi trong vườn.')],
    'movers-describe':[('My sister has got curly hair.','Chị của con có mái tóc xoăn.'),('This tree is the tallest.','Cái cây này cao nhất.')],
    'flyers-adventure':[('We crossed a bridge near the castle.','Chúng con đã đi qua cây cầu gần lâu đài.'),('It was an amazing adventure.','Đó là một cuộc phiêu lưu kỳ diệu.')],
    'flyers-time':[('I have put the date on my calendar.','Con đã ghi ngày đó vào lịch.'),('We will leave in ten minutes.','Chúng ta sẽ rời đi sau mười phút.')],
    'flyers-kitchen':[('First, put some flour in the bowl.','Đầu tiên, cho một ít bột mì vào bát.'),('The cake smells delicious.','Chiếc bánh có mùi thơm ngon.')],
    'flyers-journey':[('We packed our suitcases before we left.','Chúng con đã xếp va li trước khi rời đi.'),('The passengers were waiting at the airport.','Các hành khách đang chờ ở sân bay.')],
    'flyers-discover':[('I used a dictionary to find the word.','Con đã dùng từ điển để tra từ.'),('Science helps us understand the world.','Khoa học giúp chúng ta hiểu thế giới.')],
    'flyers-nature':[('A butterfly landed on the flower.','Một chú bướm đã đậu lên bông hoa.'),('We can help keep the ocean clean.','Chúng ta có thể giúp giữ đại dương sạch.')],
    }
    for u in units:
        u.setdefault('shadowLines',[dict(en=u['example'],vi=u['meaning'])]+[dict(en=a,vi=b) for a,b in extras.get(u['id'],[])])
        for i,line in enumerate(u['shadowLines']):line['audio']=u['exampleAudio'] if i==0 else f"assets/words/{u['id']}-shadow-{i+1}.mp3"
    return units
