// Original bilingual activities based on the topics of the family decks and the
// vocabulary/grammar index in Get Ready for Flyers (2nd ed., pp. 14–15).
// Number | topic | family activity | words | four connected lines.
const starters = [
"0|Hello!|Chào bạn mới|Mẹ và con dùng hai con rối làm quen, rồi đổi tên và tuổi cho chúng.|👋hello:xin chào;🏷️name:tên;🎂age:tuổi;7️⃣seven:bảy;8️⃣eight:tám;🤝friend:bạn|Hello, my name is Bong.:Xin chào, mình tên là Bông.;What is your name?:Bạn tên là gì?;How old are you?:Bạn bao nhiêu tuổi?;I am seven years old.:Mình bảy tuổi.",
"2|Home|Nhà của Bông|Mẹ giấu một món đồ gần ghế. Con dùng on hoặc under để chỉ chỗ tìm.|🛋️sofa:ghế dài;💡lamp:đèn;🚪door:cửa ra vào;🪟window:cửa sổ;🖼️picture:bức tranh;🪑chair:ghế tựa|This is our sofa.:Đây là ghế dài nhà mình.;The lamp is by the window.:Đèn ở cạnh cửa sổ.;Where is my picture?:Bức tranh của con ở đâu?;It is on the chair.:Nó ở trên ghế tựa.",
"3|Family and friends|Gia đình và bạn bè|Mẹ mở ảnh gia đình. Bông chỉ từng người, dùng he hoặc she để giới thiệu.|👩mother:mẹ;👨father:ba;👧sister:chị hoặc em gái;👦brother:anh hoặc em trai;👵grandmother:bà;👴grandfather:ông|This is my mother.:Đây là mẹ mình.;My father is in the garden.:Ba mình đang ở trong vườn.;Who is that boy?:Cậu bé kia là ai?;He is my little brother.:Đó là em trai mình.",
"4|Food|Giỏ trái cây|Mẹ làm người bán trái cây. Con chọn một quả, dùng a hoặc an và nói lời cảm ơn.|🍌banana:quả chuối;🍊orange:quả cam;🍐pear:quả lê;🍎apple:quả táo;🥭mango:quả xoài;🍇grapes:nho|I like grapes.:Con thích nho.;Here is a mango.:Đây là một quả xoài.;Can I have an orange, please?:Cho con xin một quả cam được không ạ?;Thank you for the apple.:Con cảm ơn vì quả táo.",
"5|Clothes|Chọn đồ đi chơi|Mẹ nhặt một chiếc áo rồi một đôi giày. Bông đổi từ is sang are khi nói về cả đôi.|👕shirt:áo sơ mi;👟shoes:giày;👗dress:váy liền;🧥jacket:áo khoác;🧦socks:tất;👖trousers:quần dài|My jacket is blue.:Áo khoác của con màu xanh dương.;These socks are red.:Đôi tất này màu đỏ.;Where are my shoes?:Giày của con đâu rồi?;They are under the dress.:Chúng ở dưới chiếc váy.",
"6|Look at us|Cơ thể của con|Mẹ làm quản trò và ra lệnh bằng tiếng Anh. Con làm theo rồi đổi vai.|👄mouth:miệng;🦶foot:bàn chân;👂ear:tai;💪arm:cánh tay;👁️eye:mắt;✋hand:bàn tay|Open your mouth.:Con há miệng nào.;Touch your ear.:Chạm vào tai con.;What can you do with your hands?:Con có thể làm gì với đôi tay?;I can clap my hands.:Con có thể vỗ tay.",
"7|We love school|Chiếc cặp đi học|Mẹ lấy từng đồ vật khỏi cặp. Con nói I have got rồi thêm tên đồ vật.|📕book:sách;📏ruler:thước kẻ;🖊️pen:bút mực;💻computer:máy tính;⌨️keyboard:bàn phím;🎒bag:cặp sách|I have got a ruler.:Con có một chiếc thước.;My pen is in my bag.:Bút mực ở trong cặp con.;Have you got a book?:Con có sách không?;Yes, I have.:Có ạ.",
"8|Sport|Cả nhà chơi thể thao|Mẹ diễn tả một môn thể thao. Con đoán rồi hỏi Sữa có chơi được không bằng can.|🏀basketball:bóng rổ;🎾tennis:quần vợt;🏑hockey:khúc côn cầu;⚽football:bóng đá;🏸badminton:cầu lông;🏓table tennis:bóng bàn|I can play football.:Con biết chơi bóng đá.;My sister likes tennis.:Chị con thích quần vợt.;Can you play badminton?:Bạn biết chơi cầu lông không?;We can play together.:Mình có thể chơi cùng nhau.",
"9|My hobbies|Sở thích của Bông|Mẹ vẽ nhanh một sở thích để con đoán. Con thử dùng like và động từ thêm ing.|🎨painting:vẽ màu;✏️drawing:vẽ bằng bút;🎹piano:đàn piano;🎸guitar:đàn ghi ta;🪁kite:diều;🎤singing:ca hát|I like drawing.:Con thích vẽ bằng bút.;Dad plays the guitar.:Ba chơi đàn ghi ta.;What do you like doing?:Con thích làm gì?;I like flying my kite.:Con thích thả diều.",
"10|Your day|Một ngày của con|Mẹ vẽ mặt trời và mặt trăng. Con xếp việc buổi sáng và buổi tối theo thứ tự.|🌅morning:buổi sáng;🏫school:trường học;🌳park:công viên;📻radio:đài phát thanh;📺television:ti vi;🛏️bed:giường|I walk to school.:Con đi bộ đến trường.;I play in the park.:Con chơi ở công viên.;What do you do in the evening?:Buổi tối con làm gì?;I read before bed.:Con đọc sách trước khi ngủ.",
"11|In the street|Trên phố|Mẹ cùng con đếm xe qua cửa sổ. Khi có nhiều xe, con thử dùng there are.|🚌bus:xe buýt;🚁helicopter:trực thăng;✈️plane:máy bay;🚗car:ô tô;🚕taxi:xe tắc xi;🚲bike:xe đạp|There is a bus.:Có một chiếc xe buýt.;There are two cars.:Có hai chiếc ô tô.;Can you see the helicopter?:Con thấy trực thăng không?;My bike is next to the taxi.:Xe đạp của con ở cạnh xe tắc xi.",
"12|Seeing your grandparents|Về thăm ông bà|Mẹ vẽ đường về nhà ông bà. Con đặt đồ chơi lên tranh và nói in, on hoặc next to.|🏠house:ngôi nhà;🏢flat:căn hộ;🐴horse:con ngựa;🐑sheep:con cừu;⛵boat:thuyền;↔️next to:bên cạnh|We go to Grandma’s house.:Chúng con đến nhà bà.;There is a horse next to the house.:Có một con ngựa cạnh nhà.;How many sheep can you see?:Con nhìn thấy mấy con cừu?;I can see three sheep.:Con thấy ba con cừu.",
"13|Going to the zoo|Đi sở thú|Mẹ bắt chước một con vật. Bông hỏi về màu sắc hoặc bộ phận cơ thể để đoán.|🐊crocodile:cá sấu;🐅tiger:hổ;🐍snake:rắn;🐒monkey:khỉ;🦒giraffe:hươu cao cổ;🐘elephant:voi|The tiger is orange.:Con hổ màu cam.;The monkey can climb.:Con khỉ biết leo trèo.;Has it got a long neck?:Nó có cổ dài không?;It is a giraffe.:Đó là hươu cao cổ.",
"14|Happy birthday!|Tiệc sinh nhật|Mẹ làm khách, con làm chủ tiệc. Con mời mẹ dùng bánh và nước bằng Would you like.|🎈balloon:bóng bay;🎁present:quà tặng;🎂cake:bánh sinh nhật;🕯️candle:nến;🧃juice:nước ép;🎉party:bữa tiệc|It is my birthday.:Hôm nay là sinh nhật con.;There are seven candles.:Có bảy cây nến.;Would you like some juice?:Mẹ muốn uống nước ép không?;Yes, please.:Có, cho mẹ xin nhé.",
"15|At the beach|Một ngày ở biển|Mẹ và con giả vờ đang ở biển. Mẹ tạo dáng, con tả hành động đang diễn ra bằng is hoặc are và động từ thêm ing.|🏖️sand:cát;🌊sea:biển;💧water:nước;📷camera:máy ảnh;🏝️beach:bãi biển;🏰sandcastle:lâu đài cát|We are at the beach.:Cả nhà đang ở bãi biển.;I am building a sandcastle.:Con đang xây lâu đài cát.;What is Dad doing?:Ba đang làm gì?;He is taking a photo.:Ba đang chụp ảnh."
];
const flyers = [
"0|Hello!|Sơ đồ gia đình|Mẹ vẽ sơ đồ gia đình. Con dùng who và whose để hỏi về quan hệ giữa mọi người.|👵grandma:bà;👴grandpa:ông;👨uncle:chú hoặc bác trai;👩aunt:cô hoặc dì;🧒cousin:anh chị em họ;👯twins:cặp song sinh|This is our family tree.:Đây là sơ đồ gia đình mình.;My aunt has got twins.:Dì con có hai bé sinh đôi.;Whose hat is this?:Chiếc mũ này của ai?;It belongs to my cousin.:Nó là của em họ con.",
"1|Our home|Tìm đồ thất lạc|Mẹ giấu chìa khóa. Bông hỏi vị trí rồi mô tả nơi tìm thấy bằng giới từ.|🎒rucksack:ba lô;🗝️key:chìa khóa;🧼soap:xà phòng;✉️envelope:phong bì;🎻violin:đàn vi ô lông;🥁drums:bộ trống|Someone left a rucksack here.:Ai đó đã để ba lô ở đây.;There is an envelope inside.:Có một phong bì bên trong.;Did you see my key anywhere?:Con có thấy chìa khóa của mẹ ở đâu không?;I found it behind the violin.:Con tìm thấy nó sau cây đàn vi ô lông.",
"2|Going to town|Chỉ đường trong phố|Mẹ vẽ hai con phố. Con chỉ đường qua cầu và dùng could để nhờ người khác giúp.|🛫airport:sân bay;🏨hotel:khách sạn;🌉bridge:cầu;🏰castle:lâu đài;🏛️museum:bảo tàng;🏣post office:bưu điện|We could visit the museum.:Mình có thể ghé bảo tàng.;Walk across the bridge.:Hãy đi bộ qua cầu.;Could you show me the post office?:Bạn chỉ giúp mình bưu điện được không?;It is opposite the hotel.:Nó ở đối diện khách sạn.",
"3|Eating out|Gọi món ở nhà hàng|Mẹ làm phục vụ. Con gọi món rồi tả mùi vị bằng smells hoặc tastes.|🧂salt:muối;🍴fork:dĩa;🥄spoon:thìa;🥢chopsticks:đũa;🍯honey:mật ong;🧈butter:bơ sữa|The soup smells lovely.:Món súp thơm quá.;I will get you a spoon.:Con sẽ lấy thìa cho mẹ.;Could I have some honey?:Cho con xin ít mật ong được không ạ?;It tastes sweeter now.:Bây giờ nó có vị ngọt hơn.",
"4|At school|Thời khóa biểu|Mẹ kể hồi nhỏ mẹ làm được gì. Con dùng could để kể một việc mình từng làm được.|🗺️geography:địa lí;📜history:lịch sử;🔬science:khoa học;🎵music:âm nhạc;🎨art:mĩ thuật;🕛midday:giữa trưa|Science starts at midday.:Giờ khoa học bắt đầu lúc giữa trưa.;I enjoyed history yesterday.:Hôm qua con thích giờ lịch sử.;Could you read a map at six?:Lúc sáu tuổi mẹ biết đọc bản đồ chưa?;I could only find my town.:Mẹ chỉ tìm được thị trấn của mình.",
"5|A day out|Lên kế hoạch đi chơi|Mẹ cho con chọn hai điểm đến. Con rủ mẹ bằng Shall we rồi nói kế hoạch với going to.|🎬cinema:rạp phim;🎭theatre:nhà hát;🎪circus:rạp xiếc;🦕dinosaur:khủng long;🎟️ticket:vé;💺seat:chỗ ngồi|Shall we go to the cinema?:Mình đi xem phim nhé?;They are showing a film about dinosaurs.:Họ đang chiếu phim về khủng long.;Where are we going to sit?:Mình sẽ ngồi ở đâu?;I will save you a seat.:Con sẽ giữ chỗ cho mẹ.",
"6|Dream jobs|Nghề con mơ ước|Mẹ làm phóng viên. Con dùng I would like và because để giải thích ước mơ.|🎨artist:họa sĩ;📸photographer:nhiếp ảnh gia;🦷dentist:nha sĩ;✈️pilot:phi công;🔧mechanic:thợ máy;🎤singer:ca sĩ|I would like to be a pilot.:Con muốn trở thành phi công.;I love travelling because I meet new people.:Con thích đi đây đó vì được gặp người mới.;Where does a mechanic work?:Thợ máy làm ở đâu?;A mechanic could work in a garage.:Thợ máy có thể làm ở xưởng sửa xe.",
"7|At the castle|Bí mật lâu đài|Mẹ vẽ cổng lâu đài. Con kể hôm qua đã thấy gì rồi dự đoán ngày mai sẽ thấy gì.|👑crown:vương miện;🚩flag:lá cờ;💍ring:nhẫn;🚪gate:cổng;🦢swan:thiên nga;🏞️river:sông|We walked through the gate.:Chúng con đi bộ qua cổng.;A swan was on the river.:Có một con thiên nga trên sông.;What will we see tomorrow?:Ngày mai mình sẽ thấy gì?;We will see the royal crown.:Mình sẽ thấy vương miện hoàng gia.",
"8|Sports day!|Ngày hội thể thao|Mẹ nói một điều con biết. Con thêm câu hỏi đuôi để xác nhận rồi đổi vai.|🏐volleyball:bóng chuyền;🥇winner:người thắng;🏁race:cuộc đua;🏆prize:giải thưởng;🥅goal:bàn thắng;🏟️match:trận đấu|The match starts soon.:Trận đấu sắp bắt đầu.;You like volleyball, don’t you?:Con thích bóng chuyền phải không?;Has the race started yet?:Cuộc đua đã bắt đầu chưa?;The winner has already got her prize.:Bạn nữ thắng cuộc đã nhận giải rồi.",
"9|Our camping adventure|Đêm cắm trại|Mẹ tạo tiếng động bất ngờ. Con dùng was hoặc were và động từ thêm ing để kể lúc đó cả nhà đang làm gì.|⛺tent:lều;🔦torch:đèn pin;🦇bat:con dơi;🌙moon:mặt trăng;🪨rock:tảng đá;☂️umbrella:ô che mưa|We put up our tent.:Cả nhà dựng lều.;I was reading when I heard a noise.:Con đang đọc thì nghe thấy tiếng động.;What flew past the moon?:Con gì đã bay ngang qua mặt trăng?;A bat flew past the moon.:Một con dơi bay ngang qua mặt trăng.",
"10|A good year!|Bốn mùa trong năm|Mẹ đưa ra một điều kiện về thời tiết. Con nối câu với if để chọn hoạt động phù hợp.|🌱spring:mùa xuân;☀️summer:mùa hè;🍂autumn:mùa thu;❄️winter:mùa đông;🌫️foggy:có sương mù;⛈️storm:cơn bão|I enjoy collecting leaves in autumn.:Con thích nhặt lá vào mùa thu.;We fly kites in spring.:Chúng con thả diều vào mùa xuân.;What will we do if it rains?:Nếu trời mưa mình sẽ làm gì?;If it rains, we will paint indoors.:Nếu trời mưa mình sẽ vẽ trong nhà.",
"11|Our summer holidays|Soạn vali đi nghỉ|Mẹ đưa ra điểm đến. Con dùng should để khuyên mẹ mang đồ và might để dự đoán thời tiết.|🧤gloves:găng tay;🕶️sunglasses:kính râm;🧳suitcase:vali;🎿skiing:trượt tuyết;👕striped:có sọc;🔵spotted:có chấm|Have you packed your suitcase?:Con đã xếp vali chưa?;I have packed my striped shirt.:Con đã xếp áo sọc vào rồi.;What should I take if it is sunny?:Nếu trời nắng con nên mang gì?;You should take your sunglasses.:Con nên mang kính râm.",
"12|Past and future|Chuyến đi xuyên thời gian|Mẹ và con vẽ hai mốc thời gian. Con kể một nơi đã đến và một nơi có thể đến trong tương lai.|🚀rocket:tên lửa;🪐planet:hành tinh;🏜️desert:sa mạc;🌴jungle:rừng rậm;🌌space:vũ trụ;💦waterfall:thác nước|We visited a waterfall last year.:Năm ngoái mình đã đến một thác nước.;I have never seen a desert.:Con chưa từng thấy sa mạc.;Will people live on another planet?:Con người sẽ sống trên hành tinh khác chứ?;We might travel there by rocket.:Có thể mình sẽ đến đó bằng tên lửa."
];
const comparison="1|Comparisons|Thi tài so sánh|Mẹ đặt ba món đồ cạnh nhau. Con dùng than để so sánh hai món và the để chọn món nổi bật nhất.|🐘big:to;🐭small:nhỏ;🦒tall:cao;🐇fast:nhanh;🐢slow:chậm;🐜tiny:tí hon|The mouse is smaller than the rabbit.:Con chuột nhỏ hơn con thỏ.;The rabbit is faster than the turtle.:Con thỏ nhanh hơn con rùa.;Which animal is the tallest?:Con vật nào cao nhất?;The giraffe is the tallest.:Hươu cao cổ cao nhất.";

function read(row){
  const [number,title,vi,activity,vocab,dialogue]=row.split('|');
  const words=vocab.split(';').map(token=>{
    const [emoji,en,vi]=token.match(/^(\S+?)([a-z].*?):(.+)$/u).slice(1);
    return {emoji,en,vi};
  });
  const lines=dialogue.split(';').map(token=>{
    const [en,vi]=token.split(':');
    return {en,vi};
  });
  return {unit:Number(number),title,vi,activity,words,lines};
}

const skills=['Nghe và chỉ','Đọc và viết','Kể chuyện','Đóng vai'];
function buildLesson(data,level,lesson,companion,audio){
  const {unit,title,vi,activity,words,lines}=data;
  const i=lesson-1;
  const examples=lesson===4?lines.slice(2):[lines[i],lines[i+1]];
  const selected=[[0,1,2,3,4,5],[2,3,4,5],[0,2,4],[1,3,5]][i].map(k=>({...words[k],audio:audio.get(words[k].en)}));
  const model=examples[0];
  const rule=[
    'Mẹ đọc từ, con chỉ hình. Sau đó Mẹ che chữ để con tự nói lại.',
    'Con đọc câu, tìm chữ đầu và dấu câu cuối. Mẹ che một từ để con viết lại.',
    'Con kể lại bằng hai câu của mình. Mẹ hỏi xem ai, ở đâu và chuyện gì xảy ra.',
    'Mẹ đọc câu hỏi, Bông trả lời rồi đổi vai. Con thay một chi tiết để tạo câu mới.'
  ][i];
  const intro=[
    `Bông ơi, hôm nay mình học “${vi}”. Con tìm hình “${words[0].vi}” trước nhé!`,
    `Mẹ viết “${model.en}”. Con đọc cho Mẹ nghe rồi thử viết lại từ “${selected[0].en}” nhé.`,
    `Bông nghe câu chuyện nhỏ này nhé. ${lines.map(x=>x.vi).join(' ')}`,
    `Mẹ và Bông sẽ cùng đóng vai trong bài “${vi}”. Con thử hỏi “${lines[2].en}” nhé.`
  ][i];
  const u=companion({
    id:level+'-ppt-u'+unit+'-l'+lesson,lesson,title:vi+' · '+skills[i],
    english:title+' – '+skills[i], words:selected,shadowLines:examples,rule,
    sourceLabel:`Bài đồng hành do Mẹ và Bông cùng luyện · ${level==='flyers'?'Get Ready for Flyers · chủ đề theo sách giáo viên':level==='starters'?'Chủ đề theo PowerPoint Starters':'So sánh hơn và so sánh nhất · Movers'} · Unit ${unit} · Hoạt động biên soạn thêm`,
    question:`Câu nào có nghĩa là “${model.vi}”?`,
    options:lines.map(x=>x.en),answer:lines.indexOf(model),explain:model.en+' — '+model.vi
  },unit,false);
  u.series=level==='starters'?'':'PPT';
  u.ppt={level,unit,lesson:String(lesson)};
  u.warmup.mom=[intro,activity,rule];
  u.warmup.goals.push(activity);
  u.patterns[0].mom=rule+' '+model.vi;
  u.patterns[0].examples=lesson===3?[lines[2],lines[3],lines[0],lines[1]]:examples;
  if(lesson===4){
    u.patterns[0].dialogue=true;
    u.patterns[0].rows=[{role:'ask',parts:[lines[2].en]},{role:'answer',parts:[lines[3].en]}];
    u.patterns[0].vi=()=>lines[2].vi+' '+lines[3].vi;
  }
  if(lesson===2){
    for(const w of selected.filter(w=>/^[a-z]{3,10}$/.test(w.en)).slice(0,2))
      u.practice.unshift({type:'spell',word:w.en,pic:w.emoji,show:w.vi,say:w.en,audio:w.audio,hint:`Từ này bắt đầu bằng chữ ${w.en[0]} và có ${w.en.length} chữ cái.`});
  }
  if(lesson===3)u.practice.push({type:'order',words:lines.map(x=>x.en),vi:lines.map(x=>x.vi).join(' '),
    mom:'Xếp bốn câu theo thứ tự câu chuyện vừa nghe.',hint:`Câu đầu là “${lines[0].en}”`});
  if(lesson===4)u.practice.push({type:'choose',q:lines[2].en,options:[lines[2].en,lines[3].en],answer:1,
    mom:'Bông chọn lời đáp cho câu hỏi của Mẹ nhé.',hint:lines[3].vi,after:lines[3].en});
  u.summary.mom=`Bông vừa hoàn thành phần ${skills[i]}! ${activity} Khi xong, con thử dạy lại cho Sữa câu “${model.en}” nhé.`;
  return u;
}

export function addCurriculum(programs,topics,book,companion){
  const audio=new Map(topics.flatMap(u=>u.words).filter(w=>w.audio).map(w=>[w.en,w.audio]));
  for(const p of programs){
    if(p.id==='everybody'||p.units.some(u=>u.id.includes('-ppt-u')))continue;
    const rows=p.id==='starters'?starters:p.id==='flyers'?flyers:[comparison];
    const decks=rows.flatMap(row=>{
      const data=read(row);
      const count=data.unit===0?(p.id==='starters'?3:2):4;
      return Array.from({length:count},(_,i)=>buildLesson(data,p.id,i+1,companion,audio));
    });
    const original=p.units.filter(u=>u.ppt);
    const garden=p.units.filter(u=>!u.ppt);
    const extra=p.id==='movers'?book.map((item,i)=>{
      const u=companion({...item,words:item.words.map(w=>({...w,emoji:'📘'}))},i+1,false);
      u.series='Cambridge';
      u.deckId='bong-ppt-'+item.id;
      return u;
    }):[];
    p.units=[...original,...decks].sort((a,b)=>a.unit-b.unit||a.lesson-b.lesson).concat(extra,garden);
  }
}
