// Original associations, grouped into ten sets. No third-party book text.
export const pictures=[
 '🥚egg|🕯candle|🦢swan|🦋butterfly|⛵boat|🪝hook|🐌snail|🌂umbrella|⛄snowman|🎈balloon',
 '🐱cat|🐶dog|🐰rabbit|🐻bear|🐼panda|🦊fox|🐯tiger|🦁lion|🐵monkey|🐸frog',
 '🍎apple|🍌banana|🍊orange|🍋lemon|🍉watermelon|🍇grapes|🍓strawberry|🍒cherries|🍍pineapple|🥭mango',
 '🚗car|🚌bus|🚂train|🚀rocket|✈plane|🚲bike|🚁helicopter|🚜tractor|🚑ambulance|🚒fire engine',
 '🐟fish|🐙octopus|🐬dolphin|🐳whale|🐢turtle|🦀crab|🦈shark|🐚shell|🦞lobster|🐧penguin',
 '⚽football|🏀basketball|🎸guitar|🎹piano|🎻violin|🎺trumpet|🥁drum|🪁kite|🧸teddy bear|🎲die',
 '🌹rose|🌻sunflower|🍃leaf|🌵cactus|🌴palm tree|🌈rainbow|🌙moon|⭐star|☀sun|❄snowflake',
 '✏pencil|📖book|🎒backpack|📏ruler|✂scissors|🖌paintbrush|🧲magnet|🔬microscope|🔭telescope|💡light bulb',
 '🍞bread|🥛milk|🍪cookie|🍰cake|🍕pizza|🍔burger|🍦ice cream|🥕carrot|🌽corn|🍄mushroom',
 '🏠house|🏰castle|🎡Ferris wheel|⏰clock|🔑key|👑crown|👟shoe|🧢cap|🎁gift|💎diamond'
].flatMap(row=>row.split('|').map(pair=>[Array.from(pair)[0],Array.from(pair).slice(1).join('')]));
export const two=n=>String(n).padStart(2,'0');
export const asset=i=>'cards/'+pictures[i][0].codePointAt(0).toString(16).toUpperCase().padStart(4,'0')+'.svg';
const cues=['Trứng tròn như số 0','Nến đứng thẳng như số 1','Cổ thiên nga cong như số 2','Hai cánh bên phải như số 3','Cánh buồm tam giác gợi số 4','Móc cong như bụng số 5','Vỏ ốc cuộn thành số 6','Ô gập nghiêng thành số 7','Hai viên tuyết chồng thành số 8','Bóng tròn có dây như số 9'];
const groups=['Hình dáng','Thú cưng và bạn rừng','Trái cây','Xe cộ','Đại dương','Đồ chơi và nhạc cụ','Thiên nhiên','Khám phá','Đồ ăn','Kho báu'];
const names=[
 'quả trứng|cây nến|thiên nga|bướm|thuyền buồm|cái móc|ốc sên|ô gập|người tuyết|bóng bay',
 'mèo|chó|thỏ|gấu|gấu trúc|cáo|hổ|sư tử|khỉ|ếch',
 'táo|chuối|cam|chanh vàng|dưa hấu|nho|dâu tây|anh đào|dứa|xoài',
 'ô tô|xe buýt|tàu hỏa|tên lửa|máy bay|xe đạp|trực thăng|máy kéo|xe cứu thương|xe cứu hỏa',
 'cá|bạch tuộc|cá heo|cá voi|rùa|cua|cá mập|vỏ sò|tôm hùm|chim cánh cụt',
 'bóng đá|bóng rổ|đàn ghi ta|đàn piano|đàn vĩ cầm|kèn đồng|trống|diều|gấu bông|xúc xắc',
 'hoa hồng|hoa hướng dương|lá cây|xương rồng|cây cọ|cầu vồng|Mặt Trăng|ngôi sao|Mặt Trời|bông tuyết',
 'bút chì|sách|ba lô|thước kẻ|kéo|cọ vẽ|nam châm|kính hiển vi|kính thiên văn|bóng đèn',
 'bánh mì|sữa|bánh quy|bánh kem|pizza|bánh kẹp|kem|cà rốt|ngô|nấm',
 'ngôi nhà|lâu đài|vòng đu quay|đồng hồ|chìa khóa|vương miện|giày|mũ lưỡi trai|quà tặng|kim cương'
].flatMap(s=>s.split('|'));
// The tens digit sets the scene. The units digit adds a shape the child knows.
const places=['trên đảo trứng','trong lễ hội nến','trên hồ thiên nga','ở vườn bướm','trên thuyền buồm','ở bến móc câu','trong vườn ốc sên','ở phố ô màu','trong xứ người tuyết','ở hội bóng bay'];
const events=['lăn trên vỏ trứng khổng lồ','thổi tắt một ngọn nến','cưỡi thiên nga','mọc cánh bướm','lướt trên thuyền buồm','đu trên móc câu','đội vỏ ốc sên','bung ô bay','nặn người tuyết','bay cùng chùm bóng'];
export function association(n,id){
 if(n===id&&n<10)return cues[n]+'.';
 const t=Math.floor(n/10),u=n%10;
 return `Hãy tưởng tượng ${names[id]} đang ${events[u]} ${places[t]}. ${cues[t]} và ${cues[u].toLowerCase()}.`;
}
export function numberLab({show,button,say,panel,shuffle,save,progress}){
 const deck=progress.deck;
 let set=0;
 const art=n=>`<img src="${asset(deck[n])}" alt="${pictures[deck[n]][1]}">`;
 const word=n=>pictures[deck[n]][1];
 const numbers=()=>Array.from({length:10},(_,i)=>10*set+i);
 const click=(key,fn)=>panel.querySelector('[data-a="'+key+'"]').onclick=fn;
 function album(){
   show('100 ảnh · 00–99',`<p>Bộ liên tưởng riêng của Bông · ${progress.known.length}/100 cặp đã nhớ</p>
   <div class="decades">${groups.map((g,i)=>button('set'+i,two(i*10)+'–'+two(i*10+9),i===set)).join('')}</div>
   <p><b>${groups[set]}</b> · Chạm thẻ để nghe và xem cách nhớ.</p>
   <div class="numbercards">${numbers().map(n=>button('card'+n,`<b>${two(n)}${progress.known.includes(n)?' ✓':''}</b>${art(n)}<small>${word(n)}</small>`)).join('')}</div>
   <div class="labrow">${button('match','Số → ảnh')+button('reverse','Ảnh → số')+button('chain','Nhớ chuỗi')+button('retry','Ôn cặp nhầm · '+progress.missed.length)}</div>
   <small>Tranh <a href="https://openmoji.org/" target="_blank" rel="noopener">OpenMoji</a> · <a href="cards/credits.txt">CC BY-SA 4.0</a></small>`);
   groups.forEach((_,i)=>click('set'+i,()=>{set=i;album()}));
   numbers().forEach(n=>click('card'+n,()=>detail(n)));
   click('match',()=>quiz(shuffle(numbers()),false));
   click('reverse',()=>quiz(shuffle(numbers()),true));
   click('chain',()=>sequence(3));
   click('retry',()=>quiz(shuffle(progress.missed),false));
   panel.querySelector('[data-a=retry]').disabled=!progress.missed.length;
 }
 function detail(n){
   say(word(n));
   const cue=association(n,deck[n]);
   show('Thẻ '+two(n),`<div class="bigpic">${art(n)}</div><h3>${word(n)} · ${names[deck[n]]}</h3><p>${cue}</p>
   ${button('hear','🔊 Nghe lại')} ${button('cards','Về bộ thẻ')}<details><summary>Đổi ảnh với số khác</summary>
   <select id="swap">${deck.map((_,i)=>`<option value="${i}" ${i===n?'selected':''}>${two(i)} · ${word(i)}</option>`).join('')}</select> ${button('swap','Đổi hai ảnh')}</details>`);
   click('hear',()=>say(word(n)));click('cards',album);
   click('swap',()=>{
     const m=Number(panel.querySelector('#swap').value);if(m!==n){
       [deck[m],deck[n]]=[deck[n],deck[m]];
       for(const k of ['known','missed'])progress[k]=progress[k].filter(v=>v!==n&&v!==m);
       save();
     }
     album();
   });
 }
 function mark(n,ok){
   for(const k of ['known','missed'])progress[k]=progress[k].filter(v=>v!==n);
   progress[ok?'known':'missed'].push(n);save();
 }
 function quiz(queue,reverse){
   let score=0,j=0;
   const ask=()=>{
     const n=queue[j];let correct=true;
     if(j===queue.length){
       show('Đúng ngay lần đầu · '+score+'/'+j,button('cards','Xem bộ thẻ'));click('cards',album);return;
     }
     const choices=shuffle([n,...shuffle(deck.filter(v=>v!==n)).slice(0,3)]);
     show('Cặp '+(j+1)+' / '+queue.length,`<div class="bigpic">${reverse?art(n):two(n)}</div><div class="numbercards pick">${choices.map(i=>button('p'+i,reverse?two(i):art(i))).join('')}</div><p role="status">Chọn ${reverse?'số':'ảnh'} tương ứng.</p>${button('cards','Về bộ thẻ')}`);
     click('cards',album);
     choices.forEach(v=>click('p'+v,e=>{
       if(v!==n){e.currentTarget.disabled=true;correct=false;mark(n,false);panel.querySelector('[role=status]').textContent='Gợi ý · '+word(n)+' ↔ '+two(n);return}
       mark(n,correct);say(word(n));if(correct)score++;j++;ask();
     }));
   };ask();
 }
 function sequence(size){
   const answer=shuffle(numbers()).slice(0,size);
   function learn(){
     show('Nhớ '+size+' hình',`<p>Kể một chuyện nối các hình từ trái sang phải.</p><div class="numbercards pick">${answer.map(v=>button('s'+v,art(v)+two(v))).join('')}</div>${button('recall','Con nhớ rồi')}`);
     answer.forEach(v=>click('s'+v,()=>say(word(v))));
     click('recall',recall);
   }
   function recall(){
     let j=0;
     show('Chọn các số theo thứ tự',`<div class="decades">${shuffle(numbers()).map(v=>button('p'+v,two(v))).join('')}</div><p role="status">0 / ${size}</p>${button('again','Xem lại hình')}`);
     click('again',learn);
     numbers().forEach(v=>click('p'+v,e=>{
       const note=panel.querySelector('[role=status]');
       if(v!==answer[j]){note.textContent='Thử lại từ vị trí '+(j+1)+' hoặc xem lại hình nhé.';return}
       e.currentTarget.disabled=true;note.textContent=(++j)+' / '+size;
       if(j===size){show('Con đã nhớ cả chuỗi!',button('next',size<6?'Thử thêm một hình':'Chơi lại')+button('cards','Bộ thẻ'));click('next',()=>sequence(size<6?size+1:3));click('cards',album)}
     }));
   }
   learn();
 }
 album();
}
