export const themes=[
 '🐰rabbit 🐻bear 🐱cat 🐶dog 🦊fox',
 '🚗car 🚲bike 🚂train 🚢ship 🚌bus',
 '🍎apple 🍋lemon 🍇grapes 🍐pear 🍊orange',
 '🦉owl 🐦bird 🦆duck 🐧penguin 🦇bat',
 '🎹piano 🎺trumpet 🎻violin 🥁drum 🎸guitar',
 '🧢cap 🧦socks 👗dress 👟shoes 👕shirt',
 '🧱brick 🏰castle 🏠house 🌉bridge 🚪door',
 '🦀crab 🐟fish 🐬dolphin 🐢turtle 🐙octopus',
 '🌹rose 🌳tree 🍃leaf 🌻sunflower 🌵cactus',
 '🌙moon ⭐star ☀️sun 🌍earth 🚀rocket',
 '🌈rainbow ☁️cloud 🌧️rain ❄️snow 🌬️wind',
 '🐯tiger 🐘elephant 🦁lion 🦒giraffe 🐵monkey',
 '🍞bread 🥛milk 🍰cake 🥚egg 🧀cheese',
 '🐼panda 🐍snake 🐸frog 🐨koala 🐒monkey',
 '⏰clock 💡light 🛏️bed 🪑chair 🪞mirror',
 '⛵boat 🏖️beach 🐚shell 🐋whale 🦈shark',
 '🎈balloon 🎁gift 🪁kite 🎂cake 🧸bear',
 '🧤gloves 🧣scarf 🧥coat 🥾boot ❄️snow',
 '🗝️key 🏮lantern 🐉dragon 👑crown 🪭fan',
 '🌴palm 🌵cactus 🐪camel ☀️sun 🦂scorpion',
 '🪐planet ☄️comet 🌙moon ⭐star 🚀rocket',
 '🏅medal 🏆cup 🏁flag 💎gem 🛡️shield',
 '🪁kite 🍃leaf 🌬️wind ☁️cloud 🕊️dove',
 '✨glow 🐛bug 🌙moon 🔦torch 🌱plant',
 '🌸bloom 🌳tree 🌹rose 🐝bee 🦋butterfly',
 '📄paper 🏮lantern ✏️pencil ✂️scissors 🖍️crayon',
 '🏞️river 🐲dragon 🛶canoe 🐟fish 🪷lotus',
 '💎crystal 🧊ice ❄️snow 🧣scarf 🐻bear',
 '☄️comet 🔭telescope ⭐star 🪐planet 🌍earth',
 '🌲forest 🍄mushroom 🦌deer 🦔hedgehog 🐿️squirrel',
 '🔬science 🧪tube 🧲magnet 🧬dna 💡light',
 '🤝together 💌letter 🎂cake 🎵music 🎈balloon',
 '💡lamp 🏮lantern 🌉bridge 🌙moon 🪨stone',
 '🐢turtle 🦉owl 🍵tea 🏞️river 🧺basket'
];
function shuffle(items){
 const a=[...items];
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
export function checkpoint(host,level,word,say,chime,pass,back,theme,courseIndex=level,playerName='Bông'){
 const deck=(theme||themes[level]).split(' ').map(item=>item.match(/^(.+?)([a-z]+)$/u).slice(1));
 let missingIndex,stage=0,goal,pool,chosen=[],showing=true,feedback='';
 function prepare(){
   chosen=[];feedback='';showing=true;
   const count=Math.min(5,3+Math.floor(level/5));
   goal=stage===2?[...word].map(l=>[l,'']):shuffle(deck).slice(0,count);
   missingIndex=Math.floor(Math.random()*count);pool=stage===0?deck:stage===1?goal:goal.slice();
   do{pool=shuffle(pool)}while(pool.every((v,i)=>v[0]===goal[i]?.[0]));
   render();
 }
 function render(){
   const title=['Nhớ đúng thứ tự','Hình nào biến mất?','Đánh vần'][stage];
   const missing=stage===1?goal[missingIndex]:null;
   const symbol=([pic,name])=>`<strong>`+pic+`</strong><small lang="en">`+name+`</small>`;
   const view=showing?goal:stage===1?goal.filter(v=>v!==missing):chosen.map(i=>pool[i]);
   host.innerHTML=`<div class="memory"><b>VÒNG `+(courseIndex+1)+` · THỬ THÁCH `+(stage+1)+`/3</b><h2>`+title+`</h2>
     <p>`+(showing?['Nhớ các bạn từ trái sang phải. Chạm hình để nghe.','Nhớ đủ các hình trước khi một hình trốn đi.','Nhớ các chữ cái rồi ghép lại từ này.'][stage]:['Chạm lại theo đúng thứ tự vừa xem.','Chọn hình còn thiếu ở hàng dưới.','Chạm từng chữ theo thứ tự.'][stage])+`</p>
     <div class="mem-row sample">`+view.map((v,i)=>`<button data-hear="`+i+`">`+symbol(v)+`</button>`).join('')+(showing?'':stage===1?' <b>?</b>':' · '.repeat(goal.length-chosen.length))+`</div>
     <div role="status">`+feedback+`</div>`+
     (showing?`<button id="memorized">Con nhớ rồi →</button>`:`<div class="mem-row">`+pool.map((v,i)=>`<button data-pick="`+i+`" `+(chosen.includes(i)?'disabled':'')+`>`+symbol(v)+`</button>`).join('')+`</div><button id="repeat-memory">Xem lại</button>`)+
     `<button id="cancel-memory">Chọn vòng</button></div>`;
   const btn=id=>host.querySelector('#'+id);
   btn('cancel-memory').onclick=back;
   if(showing)btn('memorized').onclick=()=>{showing=false;render()};
   else btn('repeat-memory').onclick=()=>{showing=true;chosen=[];feedback='';render()};
   host.querySelectorAll('[data-hear]').forEach(b=>b.onclick=()=>say(stage===2?word.toLowerCase():view[b.dataset.hear][1]));
   host.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
     const i=+b.dataset.pick;
     if(pool[i][0] !== (missing||goal[chosen.length])[0]){
       feedback='Chưa khớp, con xem lại rồi thử nhé.';chosen=[];showing=true;render();return;
     }
     chosen.push(i);chime();
     if(stage!==1&&chosen.length<goal.length){render();return}
     if(++stage<3){prepare();return}
     host.innerHTML=`<h2>Giỏi quá!</h2><p>Đã vượt cả 3 thử thách. Khi thấy lời nhắc, con có thể bấm Nhảy sớm một lần. ${theme||level>=12?'Tường nhiều bậc cần một lần nhảy mỗi bậc.':'Con sẽ tự bật tiếp trên tường cao.'}</p><p>📱 Giữ máy thẳng trước mặt rồi bật Nghiêng để đổi làn. 🪽 Hai lượt trợ lực giúp con vượt vật cản. Mỗi cổng cần trả lời đúng để đi tiếp.</p><button id="go-race">Bắt đầu đua →</button>`;
     host.querySelector('h2').textContent='Giỏi quá, '+playerName+' ơi!';
     btn('go-race').onclick=pass;
   });
 }
 prepare();
}

// A locked arch always needs a correct English answer, even with climbing aids.
export function quizGate(card,level,number,say,unlock,theme){
 const deck=shuffle((theme||themes[level]).split(' ').map(s=>s.match(/^(.+?)([a-z]+)$/u).slice(1)));
 const answers=deck.slice(0,level>=18?3:level>=12?2:1);
 let step=0;
 function show(){
   card.innerHTML=`<h2>🔐 Cổng ${number} · Nhớ từ tiếng Anh</h2><p>Nhớ các hình từ trái sang phải. Chạm để nghe tên từng hình.</p><div class="mem-row">${answers.map(([pic,word])=>`<button data-listen="${word}"><strong>${pic}</strong><small>${word}</small></button>`).join('')}</div><button id="recall">Con nhớ rồi →</button>`;
   card.querySelectorAll('[data-listen]').forEach(b=>b.onclick=()=>say(b.dataset.listen));
   card.querySelector('#recall').onclick=ask;
 }
 function ask(){
   const [pic,word]=answers[step];
   card.innerHTML=`<h2>🔑 Hình thứ ${step+1} / ${answers.length} là gì?</h2><div class="mem-row">${shuffle(deck).map(([,v])=>`<button data-answer="${v}">${v}</button>`).join('')}</div><p role="status">Con chọn từ tiếng Anh nhé.</p><button id="hint">💡 Gợi ý</button> <button id="review-gate">Xem lại</button>`;
   const msg=card.querySelector('[role=status]');
   card.querySelector('#hint').onclick=()=>{msg.textContent=pic+' · '+word[0]+'…';say(word)};
   card.querySelector('#review-gate').onclick=show;
   card.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
     if(b.dataset.answer!==word){b.disabled=true;msg.textContent='Thử lại nhé! Con có thể nghe gợi ý.';return}
     say(word);
     if(++step===answers.length)unlock();else ask();
   });
 }
 show();
}
