const themes=[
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
 '🐯tiger 🐘elephant 🦁lion 🦒giraffe 🐵monkey'
];
function shuffle(items){
 const a=[...items];
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
export function checkpoint(host,level,word,say,chime,pass,back){
 const deck=themes[level].split(' ').map(item=>item.match(/^(.+?)([a-z]+)$/u).slice(1));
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
   host.innerHTML=`<div class="memory"><b>VÒNG `+(level+1)+` · THỬ THÁCH `+(stage+1)+`/3</b><h2>`+title+`</h2>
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
     host.innerHTML=`<h2>Giỏi quá, Bông ơi!</h2><p>Đã vượt cả 3 thử thách. Khi thấy lời nhắc, con có thể bấm Nhảy sớm một lần. Bông sẽ tự bật tiếp trên tường cao.</p><button id="go-race">Bắt đầu đua →</button>`;
     btn('go-race').onclick=pass;
   });
 }
 prepare();
}
