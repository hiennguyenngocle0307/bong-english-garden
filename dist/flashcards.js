import {flashcardIllustration} from './flashcard-art.js?v=details-spelling-20261129';
const LEVELS={starters:'Starters',movers:'Movers',flyers:'Flyers'};
const normalize=s=>String(s??'').toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();
const fallbackExamples=`
bear|The bear is big.|Chú gấu rất to.
cat|This is a cat.|Đây là một chú mèo.
dog|I can see a dog.|Con nhìn thấy một chú chó.
frog|The frog is green.|Chú ếch màu xanh lá.
pink|My bag is pink.|Chiếc cặp của con màu hồng.
purple|The kite is purple.|Chiếc diều màu tím.
yellow|The sun is yellow.|Mặt trời màu vàng.
green|The tree is green.|Cái cây màu xanh lá.
mother|This is my mother.|Đây là mẹ của con.
father|This is my father.|Đây là bố của con.
sister|My sister is happy.|Chị gái của con rất vui.
brother|My brother has a ball.|Anh trai của con có một quả bóng.
apple|I like this apple.|Con thích quả táo này.
banana|I have a banana.|Con có một quả chuối.
milk|I drink milk.|Con uống sữa.
bread|I like bread.|Con thích bánh mì.
book|This is my book.|Đây là quyển sách của con.
pencil|I have a pencil.|Con có một cây bút chì.
ruler|The ruler is long.|Cái thước kẻ dài.
teacher|My teacher is kind.|Cô giáo của con rất tốt bụng.
bed|The cat is on the bed.|Con mèo ở trên giường.
chair|This is a chair.|Đây là một chiếc ghế.
table|The book is on the table.|Quyển sách ở trên bàn.
garden|I can see a garden.|Con nhìn thấy một khu vườn.
hello|Hello, how are you?|Xin chào, bạn có khỏe không?
name|My name is Bông.|Tên con là Bông.
please|Can I have some water, please?|Cho con xin một ít nước được không ạ?
thanks|Thanks for your help.|Cảm ơn bạn đã giúp đỡ.
one|I have one book.|Con có một quyển sách.
two|I have two pencils.|Con có hai cây bút chì.
three|I can see three cats.|Con nhìn thấy ba con mèo.
four|There are four chairs.|Có bốn chiếc ghế.
head|Touch your head.|Chạm vào đầu của con.
hand|Put up your hand.|Giơ tay của con lên.
foot|This is my foot.|Đây là bàn chân của con.
eye|The eye is blue.|Con mắt màu xanh dương.
dress|The dress is pink.|Chiếc váy liền màu hồng.
skirt|My skirt is purple.|Chiếc chân váy của con màu tím.
hat|I have a yellow hat.|Con có một chiếc mũ màu vàng.
sock|This is a red sock.|Đây là một chiếc tất màu đỏ.
doll|The doll is small.|Búp bê nhỏ.
robot|My robot is blue.|Rô-bốt của con màu xanh dương.
kite|This is my kite.|Đây là chiếc diều của con.
ball|I have a ball.|Con có một quả bóng.
football|I like football.|Con thích bóng đá.
tennis|I play tennis.|Con chơi quần vợt.
swim|I can swim.|Con biết bơi.
run|I can run.|Con có thể chạy.
bus|The bus is yellow.|Chiếc xe buýt màu vàng.
car|This is a red car.|Đây là một chiếc ô tô màu đỏ.
train|The train is long.|Đoàn tàu rất dài.
bike|I have a bike.|Con có một chiếc xe đạp.
cow|The cow is on the farm.|Con bò ở nông trại.
duck|I can see a duck.|Con nhìn thấy một con vịt.
horse|The horse is brown.|Con ngựa màu nâu.
goat|The goat is small.|Con dê nhỏ.
park|We play in the park.|Chúng con chơi trong công viên.
playground|I am at the playground.|Con đang ở sân chơi.
tree|This is a big tree.|Đây là một cái cây to.
flower|The flower is pink.|Bông hoa màu hồng.
draw|I like to draw.|Con thích vẽ.
read|I can read this book.|Con có thể đọc quyển sách này.
sing|I like to sing.|Con thích hát.
jump|I can jump.|Con có thể nhảy.
happy|I am happy.|Con rất vui.
sad|The boy is sad.|Bạn nam buồn.
angry|The man is angry.|Người đàn ông đang giận.
funny|The clown is funny.|Chú hề rất hài hước.
school|I go to school.|Con đi học.
shop|The shop is small.|Cửa hàng nhỏ.
zoo|We are at the zoo.|Chúng con đang ở sở thú.
beach|I like the beach.|Con thích bãi biển.
in|The cat is in the box.|Con mèo ở trong hộp.
on|The book is on the table.|Quyển sách ở trên bàn.
under|The ball is under the table.|Quả bóng ở dưới bàn.
behind|The ball is behind the box.|Quả bóng ở phía sau hộp.
breakfast|I eat breakfast in the morning.|Con ăn sáng vào buổi sáng.
lunch|I have rice for lunch.|Con ăn cơm vào bữa trưa.
dinner|We have dinner together.|Chúng con ăn tối cùng nhau.
water|I drink water.|Con uống nước.
sunny|It is sunny today.|Hôm nay trời có nắng.
cloudy|It is cloudy today.|Hôm nay trời nhiều mây.
windy|It is windy today.|Hôm nay trời có gió.
rainbow|I can see a rainbow.|Con nhìn thấy cầu vồng.
library|We read books in the library.|Chúng con đọc sách trong thư viện.
hospital|The doctor works in a hospital.|Bác sĩ làm việc trong bệnh viện.
cinema|We watch films at the cinema.|Chúng con xem phim ở rạp chiếu phim.
market|We buy fruit at the market.|Chúng con mua trái cây ở chợ.
headache|I have a headache.|Con bị đau đầu.
doctor|The doctor helps people.|Bác sĩ giúp đỡ mọi người.
tired|I am tired after the game.|Con mệt sau trò chơi.
toothache|The boy has a toothache.|Bạn nam bị đau răng.
picnic|We are having a picnic.|Chúng con đang đi dã ngoại.
lake|There is a boat on the lake.|Có một chiếc thuyền trên hồ.
forest|There are many trees in the forest.|Có nhiều cây trong khu rừng.
waterfall|The waterfall is beautiful.|Thác nước rất đẹp.
morning|I get up in the morning.|Con thức dậy vào buổi sáng.
homework|I do my homework after school.|Con làm bài tập về nhà sau giờ học.
always|I always brush my teeth in the morning.|Con luôn đánh răng vào buổi sáng.
sometimes|I sometimes play in the garden.|Thỉnh thoảng con chơi trong vườn.
tall|The tree is tall.|Cái cây cao.
strong|The man is strong.|Người đàn ông khỏe mạnh.
curly|She has curly hair.|Bạn nữ có mái tóc xoăn.
straight|She has straight hair.|Bạn nữ có mái tóc thẳng.
upstairs|My bedroom is upstairs.|Phòng ngủ của con ở tầng trên.
downstairs|The kitchen is downstairs.|Nhà bếp ở tầng dưới.
balcony|There are flowers on the balcony.|Có hoa trên ban công.
basement|The box is in the basement.|Chiếc hộp ở trong tầng hầm.
aunt|This is my aunt.|Đây là cô hoặc dì của con.
uncle|This is my uncle.|Đây là chú hoặc cậu của con.
daughter|She is their daughter.|Bạn nữ là con gái của họ.
son|He is their son.|Bạn nam là con trai của họ.
sandwich|I would like a cheese sandwich.|Con muốn một chiếc bánh mì kẹp phô mai.
soup|The soup is hot.|Súp đang nóng.
cheese|I like cheese.|Con thích phô mai.
bowl|There is soup in the bowl.|Có súp trong cái bát.
skate|I can skate on the ice.|Con có thể trượt băng.
sail|We sail on the lake.|Chúng con đi thuyền buồm trên hồ.
hop|I can hop on one foot.|Con có thể nhảy bằng một chân.
skip|I like to skip with a rope.|Con thích nhảy dây.
nurse|The nurse works in a hospital.|Y tá làm việc trong bệnh viện.
farmer|The farmer grows vegetables.|Bác nông dân trồng rau.
driver|The driver is in the bus.|Bác tài xế ở trên xe buýt.
cook|The cook makes soup.|Đầu bếp nấu súp.
ticket|I have a train ticket.|Con có một vé tàu.
station|We are at the train station.|Chúng con đang ở ga tàu.
tractor|The farmer drives a tractor.|Bác nông dân lái máy kéo.
trip|We are going on a trip.|Chúng con sắp đi một chuyến chơi.
party|It is my birthday party.|Đây là bữa tiệc sinh nhật của con.
present|This present is for you.|Món quà này dành cho bạn.
invite|I want to invite my friends.|Con muốn mời các bạn của con.
clown|The clown has a red nose.|Chú hề có chiếc mũi đỏ.
supermarket|We buy food at the supermarket.|Chúng con mua thức ăn ở siêu thị.
bottle|This is a bottle of water.|Đây là một chai nước.
vegetable|A carrot is a vegetable.|Cà rốt là một loại rau củ.
milkshake|I would like a milkshake.|Con muốn một ly sữa lắc.
dolphin|The dolphin is swimming.|Cá heo đang bơi.
whale|The whale is very big.|Cá voi rất to.
shark|The shark lives in the sea.|Cá mập sống ở biển.
penguin|The penguin is black and white.|Chim cánh cụt có màu đen và trắng.
field|The cows are in the field.|Những con bò ở trên cánh đồng.
mountain|The mountain is high.|Ngọn núi cao.
river|The river is long.|Con sông dài.
village|My grandparents live in a village.|Ông bà của con sống trong một ngôi làng.
mistake|I can learn from a mistake.|Con có thể học từ một lỗi sai.
break|We play during the school break.|Chúng con chơi trong giờ nghỉ ở trường.
website|This website has English games.|Trang web này có trò chơi tiếng Anh.
monday|I go to school on Monday.|Con đi học vào thứ Hai.
friday|We have art on Friday.|Chúng con có giờ mỹ thuật vào thứ Sáu.
weekend|I visit my grandma at the weekend.|Con thăm bà vào cuối tuần.
yesterday|I played in the park yesterday.|Hôm qua con đã chơi trong công viên.
bring|Please bring your book.|Con hãy mang theo sách.
buy|We buy apples at the market.|Chúng con mua táo ở chợ.
find|Can you find the ball?|Con có tìm thấy quả bóng không?
lose|Be careful not to lose your ticket.|Cẩn thận đừng làm mất vé của con.
first|First, open your book.|Trước tiên, mở sách của con ra.
then|Then, read the story.|Sau đó, đọc câu chuyện.
because|I am happy because it is sunny.|Con vui vì trời có nắng.
surprised|She was surprised by the present.|Bạn nữ ngạc nhiên vì món quà.
castle|The castle is on the hill.|Lâu đài ở trên đồi.
cave|The bear is in the cave.|Con gấu ở trong hang động.
bridge|We walk across the bridge.|Chúng con đi bộ qua cây cầu.
adventure|The children had an exciting adventure.|Các bạn nhỏ đã có một cuộc phiêu lưu thú vị.
tomorrow|We will go to the park tomorrow.|Ngày mai chúng con sẽ đi công viên.
future|I want to be an artist in the future.|Con muốn trở thành họa sĩ trong tương lai.
calendar|The calendar is on the wall.|Cuốn lịch ở trên tường.
minute|Please wait one minute.|Bạn chờ một phút nhé.
flour|We need flour to make bread.|Chúng con cần bột mì để làm bánh mì.
honey|The bees make honey.|Những con ong tạo ra mật ong.
butter|I put some butter on my bread.|Con phết một ít bơ lên bánh mì.
sugar|There is some sugar in the bowl.|Có một ít đường trong bát.
airport|We are waiting at the airport.|Chúng con đang chờ ở sân bay.
suitcase|I put my clothes in my suitcase.|Con cho quần áo vào va li.
passenger|The passenger is on the train.|Hành khách ở trên tàu.
journey|Our journey starts at the station.|Chuyến đi của chúng con bắt đầu ở nhà ga.
science|I like learning science.|Con thích học khoa học.
dictionary|I use a dictionary to find a word.|Con dùng từ điển để tìm một từ.
geography|We learn about countries in geography.|Chúng con học về các quốc gia trong môn địa lý.
history|We learn about the past in history.|Chúng con học về quá khứ trong môn lịch sử.
butterfly|The butterfly is on the flower.|Con bướm ở trên bông hoa.
environment|We should look after the environment.|Chúng con nên bảo vệ môi trường.
ocean|The ocean is very large.|Đại dương rất rộng lớn.
planet|Earth is our planet.|Trái Đất là hành tinh của chúng ta.
wood|This table is made of wood.|Chiếc bàn này được làm bằng gỗ.
metal|The machine is made of metal.|Chiếc máy được làm bằng kim loại.
plastic|This bottle is made of plastic.|Chiếc chai này được làm bằng nhựa.
wool|My scarf is made of wool.|Chiếc khăn của con được làm bằng len.
astronaut|The astronaut travels into space.|Phi hành gia bay vào vũ trụ.
engineer|The engineer designs a bridge.|Kỹ sư thiết kế một cây cầu.
journalist|The journalist writes for a newspaper.|Nhà báo viết bài cho một tờ báo.
artist|The artist paints a picture.|Họa sĩ vẽ một bức tranh.
left|Turn left at the shop.|Rẽ trái ở cửa hàng.
right|Turn right at the school.|Rẽ phải ở trường học.
corner|The shop is on the corner.|Cửa hàng ở góc đường.
museum|We visit a museum to see old things.|Chúng con đến bảo tàng để xem những đồ vật xưa.
spring|Flowers grow in spring.|Hoa mọc vào mùa xuân.
summer|It is hot in summer.|Trời nóng vào mùa hè.
autumn|The leaves fall in autumn.|Lá rụng vào mùa thu.
winter|It is cold in winter.|Trời lạnh vào mùa đông.
worried|She is worried about her lost bag.|Bạn nữ lo lắng vì chiếc cặp bị mất.
excited|I am excited about the trip.|Con háo hức về chuyến đi.
bored|The boy is bored with the game.|Bạn nam thấy chán trò chơi.
pleased|I am pleased with my picture.|Con hài lòng với bức tranh của mình.
collect|I collect stamps.|Con sưu tầm tem.
chess|I play chess with my friend.|Con chơi cờ vua với bạn.
violin|She plays the violin.|Bạn nữ chơi đàn vi-ô-lông.
concert|We are listening to music at a concert.|Chúng con đang nghe nhạc tại một buổi hòa nhạc.
invent|People invent new machines.|Mọi người phát minh ra những chiếc máy mới.
design|I want to design a robot.|Con muốn thiết kế một rô-bốt.
machine|This machine makes toys.|Chiếc máy này làm đồ chơi.
screen|The picture is on the screen.|Bức tranh ở trên màn hình.
team|Our team plays together.|Đội của chúng con chơi cùng nhau.
competition|She is in a swimming competition.|Bạn nữ đang tham gia một cuộc thi bơi.
prize|He won a prize.|Bạn nam đã giành được một giải thưởng.
winner|The winner gets a gold cup.|Người chiến thắng nhận một chiếc cúp vàng.
bandage|There is a bandage on his arm.|Có băng trên cánh tay của bạn nam.
medicine|The doctor gives the child medicine.|Bác sĩ cho bạn nhỏ thuốc.
ambulance|The ambulance is going to the hospital.|Xe cứu thương đang đến bệnh viện.
look after|I look after my cat.|Con chăm sóc con mèo của con.
festival|There are lanterns at the festival.|Có những chiếc đèn lồng tại lễ hội.
costume|She is wearing a superhero costume.|Bạn nữ đang mặc trang phục siêu anh hùng.
invitation|I sent an invitation to my friend.|Con đã gửi một lời mời cho bạn.
celebrate|We celebrate my birthday together.|Chúng con cùng nhau mừng sinh nhật của con.
suddenly|Suddenly, the lights went out.|Đột nhiên, đèn tắt.
appear|Stars appear in the sky at night.|Những ngôi sao xuất hiện trên bầu trời vào ban đêm.
disappear|The rabbit can disappear in the magic show.|Con thỏ có thể biến mất trong buổi biểu diễn ảo thuật.
creature|The story has a funny creature.|Câu chuyện có một sinh vật ngộ nghĩnh.
careful|Be careful with the glass.|Hãy cẩn thận với chiếc cốc thủy tinh.
dangerous|Playing on the road is dangerous.|Chơi trên đường rất nguy hiểm.
safe|This is a safe place to play.|Đây là nơi an toàn để chơi.
should|We should be kind to our friends.|Chúng con nên đối xử tốt với bạn bè.
rocket|The rocket is flying into space.|Tên lửa đang bay vào vũ trụ.
space|There are many stars in space.|Có nhiều ngôi sao trong vũ trụ.
earth|We live on Earth.|Chúng ta sống trên Trái Đất.
spaceship|The spaceship is near the planet.|Tàu vũ trụ ở gần hành tinh.
letter|I write a letter to my friend.|Con viết một lá thư cho bạn.
envelope|The letter is in the envelope.|Lá thư ở trong phong bì.
stamp|I put a stamp on the envelope.|Con dán một con tem lên phong bì.
postcard|I sent a postcard from the beach.|Con đã gửi một bưu thiếp từ bãi biển.
`.trim();
const examples=new Map(fallbackExamples.split('\n').map(row=>{const [word,en,vi]=row.split('|');return [word,{en,vi}]}));
export function flashcardDeck(content,additions={}){return (content?.units||[]).filter(u=>LEVELS[u.level]).flatMap(unit=>(unit.words||[]).map((word,index)=>{const source=unit.shadowLines?.find(line=>(' '+normalize(line.en)+' ').includes(' '+normalize(word.en)+' '));const example=source?{en:source.en,vi:source.vi}:examples.get(word.en.toLowerCase());if(!example)throw Error('Missing flashcard example: '+word.en);return {id:unit.id+':'+index,unitId:unit.id,topic:unit.title,level:unit.level,en:word.en,vi:word.vi,audio:word.audio,example,examples:[example,...(additions[unit.id+':'+index]||[]).map(([en,vi])=>({en,vi}))]}}))}
export function sanitizeFlashcardProgress(raw,deck){const ids=new Set(deck.map(c=>c.id));return {marks:Object.fromEntries(Object.entries(raw?.marks||{}).filter(([id,v])=>ids.has(id)&&['learned','again'].includes(v))),quiz:Object.fromEntries(Object.entries(raw?.quiz||{}).filter(([id,v])=>ids.has(id)&&v&&typeof v.correct==='boolean').map(([id,v])=>[id,{correct:v.correct}])),last:raw?.last&&LEVELS[raw.last.level]?{level:raw.last.level,topic:String(raw.last.topic||'all'),index:Math.max(0,Math.min(79,Number.isInteger(raw.last.index)?raw.last.index:0))}:null}}
export function createFlashcards(ctx){
 const e=ctx.escapeHTML,$=s=>document.querySelector(s);let deck=[],cards=[],progress={},level='starters',topic='all',filter='all',index=0,flipped=false,quizMode=false,quizChoice=null,choices=[],player=null;
 const current=()=>cards[index];
 function persist(){progress.last={level,topic,index};ctx.save?.(structuredClone(progress))}
 function selectCards(){cards=deck.filter(c=>c.level===level&&(topic==='all'||c.unitId===topic)&&(filter==='all'||progress.marks[c.id]===filter));index=Math.max(0,Math.min(index,cards.length-1))}
 function render(arg='starters'){leave();deck=flashcardDeck(ctx.content(),ctx.examples?.()||{});progress=sanitizeFlashcardProgress(ctx.progress?.()||{},deck);const [rawLevel,rawTopic]=String(arg||'').split('~');level=LEVELS[rawLevel]?rawLevel:'starters';topic=deck.some(c=>c.level===level&&c.unitId===rawTopic)?rawTopic:'all';filter='all';index=progress.last?.level===level&&progress.last?.topic===topic?progress.last.index:0;quizMode=false;selectCards();document.body.classList.add('flash-active');show()}
 function picture(card){return flashcardIllustration(card.en,card.vi)}
 function orderChoices(card){const peers=deck.filter(c=>c.unitId===card.unitId);const shift=[...card.id].reduce((s,c)=>s+c.charCodeAt(0),0)%peers.length;return [...peers.slice(shift),...peers.slice(0,shift)]}
 function printHTML(){return `<section class="flash-print-only flash-print-cards"><h1>Thẻ từ ${LEVELS[level]} · Khu vườn của Bông</h1><p>Hình minh họa do khu vườn biên soạn · cắt theo đường viền. ${cards.length} thẻ đang chọn.</p><div class="flash-print-grid">${cards.map(c=>`<article>${picture(c)}<h2>${e(c.en)}</h2><p>${e(c.vi)}</p><small>${e(c.topic)}</small></article>`).join('')}</div></section><section class="flash-print-only flash-print-key"><h1>Bảng từ & phiếu ôn tập · ${LEVELS[level]}</h1><p>Tên: __________________ Ngày: ________________</p><table><thead><tr><th>Từ tiếng Anh</th><th>Nghĩa & câu mẫu</th><th>Đã nhớ</th><th>Ôn thêm</th></tr></thead><tbody>${cards.map(c=>`<tr><td><b>${e(c.en)}</b></td><td>${e(c.vi)}<br>${c.examples.map(x=>`<span lang="en">${e(x.en)}</span><br><small>${e(x.vi)}</small>`).join('<br>')}</td><td>□</td><td>□</td></tr>`).join('')}</tbody></table><p>Thư viện hiện tại có 60 chủ đề và 240 thẻ, không phải toàn bộ danh sách từ chính thức của Cambridge.</p></section>`}
 function show(){stopAudio();flipped=false;quizChoice=null;const card=current(),units=ctx.content().units.filter(u=>u.level===level),known=deck.filter(c=>c.level===level&&progress.marks[c.id]==='learned').length,quizItems=cards.map(c=>progress.quiz[c.id]).filter(Boolean);choices=card?orderChoices(card):[];$('#main').innerHTML=`<section class="flash-room" aria-label="Flashcard từ vựng của Bông"><header class="flash-header"><a href="#learn/${level}" class="flash-back">Về bài học</a><div><span class="flash-eyebrow">MỖI NGÀY MỘT TỪ, THÊM MỘT ĐIỀU VUI</span><h1>Hộp thẻ từ của Bông</h1></div><b class="flash-learned">${known}/80 thẻ đã nhớ</b></header><div class="flash-toolbar"><nav class="flash-levels" aria-label="Cấp độ flashcard">${Object.entries(LEVELS).map(([id,name])=>`<a href="#flashcards/${id}" class="${id===level?'active':''}" ${id===level?'aria-current="page"':''}>${name}</a>`).join('')}</nav><label>Chủ đề<select id="flash-topic" aria-label="Chọn chủ đề"><option value="all">Tất cả 20 chủ đề</option>${units.map(u=>`<option value="${e(u.id)}" ${topic===u.id?'selected':''}>${e(u.title)}</option>`).join('')}</select></label><label>Ôn lại<select id="flash-filter" aria-label="Lọc trạng thái"><option value="all">Tất cả thẻ</option><option value="again" ${filter==='again'?'selected':''}>Cần ôn thêm</option><option value="learned" ${filter==='learned'?'selected':''}>Đã nhớ</option></select></label><button data-action="flash-quiz" class="flash-button ${quizMode?'active':''}" aria-pressed="${quizMode}">${quizMode?'Về ôn thẻ':'Nghe & chọn từ'}</button></div>${card?`<div class="flash-study"><div class="flash-card-area"><div class="flash-counter"><span>${e(card.topic)}</span><b>Thẻ ${index+1}/${cards.length}</b></div><button class="flash-card" data-action="flash-flip" aria-label="${quizMode?'Hình gợi ý cho từ đang nghe':'Lật thẻ để xem nghĩa và câu mẫu'}" ${quizMode?'disabled':''}><div class="flash-front">${picture(card)}<h2 ${quizMode?'hidden':''} lang="en">${e(card.en)}</h2><p>${quizMode?'Bông nghe rồi chọn từ ở bên cạnh nhé.':'Bấm thẻ để xem nghĩa. Bốn cách dùng ở ngay bên cạnh.'}</p></div><div class="flash-back-face" hidden><b lang="en">${e(card.en)}</b><h2>${e(card.vi)}</h2><div class="flash-example"><span>CÂU MẪU</span><p lang="en">${e(card.example.en)}</p><p>${e(card.example.vi)}</p></div><small>Ví dụ để học cách nói; con đổi chi tiết cho đúng với mình.</small></div></button><div class="flash-page-nav"><button data-action="flash-previous" ${index===0?'disabled':''}>Thẻ trước</button><button data-action="flash-shuffle">Trộn thẻ</button><button data-action="flash-next" ${index===cards.length-1?'disabled':''}>Thẻ tiếp</button></div></div><aside class="flash-side"><div class="flash-side-title"><span aria-hidden="true">🌷</span><h2>${quizMode?'Tai tinh của Bông':'Một từ, bốn cách dùng'}</h2></div><p>${quizMode?'Bấm phát âm thanh, rồi chọn đúng từ tiếng Anh.':'Con chọn một tình huống, nghe câu rồi thay chi tiết cho đúng với mình.'}</p><audio id="flash-audio" controls preload="auto" src="${e(card.audio)}" aria-label="Nghe từ tiếng Anh trên thẻ"></audio><button class="flash-button primary" data-action="flash-listen">Nghe lại từ này</button><p id="flash-audio-status" role="status">Bông bấm phát khi sẵn sàng nhé.</p>${quizMode?`<div class="flash-quiz-choices" aria-label="Chọn từ vừa nghe">${choices.map((c,i)=>`<button data-action="flash-choice" data-index="${i}" lang="en">${e(c.en)}</button>`).join('')}</div><p id="flash-quiz-feedback" role="status"></p><p class="flash-quiz-score">${quizItems.filter(r=>r.correct).length}/${quizItems.length} câu đúng trong nhóm thẻ đang chọn.</p>`:`<div class="flash-life-examples">${card.examples.map((x,i)=>`<article><div><span>${['✿','✧','☀','♡'][i]}</span><button data-action="flash-example" data-index="${i}" aria-label="Nghe câu ví dụ ${i+1}">♬ Nghe câu</button></div><p lang="en">${e(x.en)}</p><small>${e(x.vi)}</small></article>`).join('')}</div><div class="flash-mark-buttons"><button data-action="flash-mark" data-mark="learned" aria-pressed="${progress.marks[card.id]==='learned'}"><span>🌸</span>Con đã nhớ</button><button data-action="flash-mark" data-mark="again" aria-pressed="${progress.marks[card.id]==='again'}"><span>🌱</span>Con ôn thêm</button></div><p id="flash-mark-status" role="status">${progress.marks[card.id]==='learned'?'Đã cất vào nhóm con nhớ rồi.':progress.marks[card.id]==='again'?'Đã cất vào nhóm cần ôn thêm.':'Mình học theo nhịp của con nhé.'}</p>`}<details class="flash-print-tools"><summary>In thẻ & phiếu ôn cho mẹ</summary><button data-action="flash-print" data-kind="cards">In thẻ hình đang chọn</button><button data-action="flash-print" data-kind="key">In bảng từ & phiếu ôn</button><p>Chọn một chủ đề để in 4 thẻ gọn trên một trang.</p></details></aside></div>`:`<div class="flash-empty"><h2>Nhóm này chưa có thẻ</h2><p>Mẹ chọn “Tất cả thẻ” để Bông bắt đầu nhé.</p><button data-action="flash-reset-filter">Xem tất cả thẻ</button></div>`}<footer class="flash-footer"><p>60 chủ đề · 240 thẻ trong thư viện hiện tại, gồm 80 thẻ mỗi cấp. Chưa phải toàn bộ danh sách từ Cambridge.</p><p>Tranh vector do khu vườn biên soạn; hình về quan hệ gia đình hoặc ý trừu tượng là gợi cảnh. Con xem nghĩa và câu mẫu để hiểu chính xác.</p></footer></section>${printHTML()}`;
  if($('#flash-topic'))$('#flash-topic').onchange=event=>{topic=event.target.value;index=0;selectCards();persist();show()};if($('#flash-filter'))$('#flash-filter').onchange=event=>{filter=event.target.value;index=0;selectCards();persist();show()};player=$('#flash-audio');if(player){player.onplaying=()=>$('#flash-audio-status').textContent='♬ Đang nghe từ trên thẻ.';player.onerror=()=>$('#flash-audio-status').textContent='Chưa tải được tiếng. Mẹ kiểm tra mạng rồi bấm nghe lại nhé.';player.onplay=()=>document.querySelectorAll('#main audio').forEach(a=>{if(a!==player)a.pause()})}persist();
 }
 function flip(){if(!current()||quizMode)return;flipped=!flipped;$('.flash-front').hidden=flipped;$('.flash-back-face').hidden=!flipped;$('.flash-card').classList.toggle('is-flipped',flipped);$('.flash-card').setAttribute('aria-label',flipped?'Lật lại mặt hình':'Lật thẻ để xem nghĩa và câu mẫu')}
 function listen(){if(!player)return;player.currentTime=0;player.play().catch(()=>ctx.toast('Bông bấm nút phát trên thanh nghe nhé.'))}
 function stopAudio(){window.speechSynthesis?.cancel();if(player){for(const name of ['onplay','onplaying','onerror'])player[name]=null;player.pause()}player=null}
 function action(name,b){switch(name){case 'flash-example':{const sample=current()?.examples[Number(b.dataset.index)];if(!sample)break;if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){ctx.toast('Thiết bị chưa đọc được câu. Mẹ và Bông đọc câu tiếng Anh trên thẻ nhé.');break}ctx.pauseMusic?.();player?.pause();window.speechSynthesis.cancel();const speech=new window.SpeechSynthesisUtterance(sample.en);speech.lang='en-GB';speech.rate=.85;const voice=window.speechSynthesis.getVoices().find(v=>v.lang==='en-GB')||window.speechSynthesis.getVoices().find(v=>v.lang.startsWith('en'));if(voice)speech.voice=voice;window.speechSynthesis.speak(speech);break}case 'flash-flip':flip();break;case 'flash-listen':listen();break;case 'flash-previous':case 'flash-next':{const n=index+(name==='flash-next'?1:-1);if(n>=0&&n<cards.length){index=n;show()}break}case 'flash-shuffle':{for(let i=cards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]]}index=0;show();break}case 'flash-mark':{if(!current()||!['learned','again'].includes(b.dataset.mark))return;progress.marks[current().id]=b.dataset.mark;persist();if(filter!=='all'){selectCards();show()}else{for(const button of document.querySelectorAll('[data-action="flash-mark"]'))button.setAttribute('aria-pressed',String(button.dataset.mark===b.dataset.mark));$('#flash-mark-status').textContent=b.dataset.mark==='learned'?'🌸 Đã lưu: con đã nhớ từ này.':'🌱 Đã lưu: mình sẽ ôn thêm từ này.';$('.flash-learned').textContent=deck.filter(c=>c.level===level&&progress.marks[c.id]==='learned').length+'/80 thẻ đã nhớ'}break}case 'flash-quiz':quizMode=!quizMode;show();break;case 'flash-choice':{const i=Number(b.dataset.index);if(!quizMode||quizChoice!==null||!Number.isInteger(i)||!choices[i])return;quizChoice=i;const correct=choices[i].id===current().id;progress.quiz[current().id]={correct};persist();for(const button of document.querySelectorAll('[data-action="flash-choice"]')){button.disabled=true;const chosen=Number(button.dataset.index);button.classList.toggle('correct',choices[chosen].id===current().id);button.classList.toggle('retry',chosen===i&&!correct)}$('#flash-quiz-feedback').textContent=correct?'✓ Đúng rồi! '+current().en+' nghĩa là '+current().vi+'.':'Mình học thêm một chút nhé: '+current().en+' nghĩa là '+current().vi+'.';const results=cards.map(c=>progress.quiz[c.id]).filter(Boolean);$('.flash-quiz-score').textContent=results.filter(r=>r.correct).length+'/'+results.length+' câu đúng trong nhóm thẻ đang chọn.';break}case 'flash-reset-filter':filter='all';selectCards();show();break;case 'flash-print':document.body.dataset.flashPrint=b.dataset.kind==='key'?'key':'cards';window.print();break}}
 function leave(){stopAudio();document.body.classList.remove('flash-active');delete document.body.dataset.flashPrint}
 return {render,action,leave};
}
