import {unlocked,today,guard} from './day-pass.js';
// Each word targets the centre of an object in one quadrant of the illustrated sheet.
const rooms=[
 ['Đài nhạc',19,47,'balloon',[[12,32,'radio','chiếc đài'],[44,84,'mixing desk','bàn trộn âm thanh'],[69,46,'microphone','chiếc micro']]],
 ['Thư viện',50,39,'teddy',[[27,70,'cat','chú mèo đang ngủ'],[80,67,'cup','chiếc cốc'],[48,63,'book','cuốn sách màu xanh']]],
 ['Xưởng vẽ',21,82,'puzzle',[[10,72,'flowers','những bông hoa'],[72,56,'lamp','đèn bàn'],[90,76,'camera','máy ảnh']]],
 ['Nhà hát',82,46,'ball',[[9,34,'curtain','rèm sân khấu'],[58,7,'spotlight','đèn sân khấu'],[86,58,'guitar','đàn ghi-ta']]],
 ['Tiệm bánh',76,82,'gift',[[16,81,'vase','lọ hoa'],[79,49,'cake','bánh dâu'],[39,74,'bell','chuông trên quầy']]],
 ['Bến tàu',35,95,'toy-car',[[68,59,'life ring','phao cứu sinh'],[92,14,'lighthouse','ngọn hải đăng'],[69,44,'ferry','chiếc phà']]],
 ['Hội chợ',91,19,'yoyo',[[42,27,'balloon','bóng bay dâu tây'],[78,27,'Ferris wheel','vòng đu quay lớn'],[15,63,'carousel','vòng ngựa gỗ']]],
 ['Chợ nhỏ',7,56,'plant',[[6,27,'bananas','nải chuối'],[90,70,'cash register','máy tính tiền'],[26,73,'dragon fruit','quả thanh long']]]
];
// Each item has a small action to act out together after listening.
const actions=[
 ['Turn on the radio.','Move the slider.','Sing into the microphone.'],
 ['Stroke the cat.','Drink from the cup.','Turn the page.'],
 ['Smell the flowers.','Switch on the lamp.','Take a photo.'],
 ['Open the curtain.','Turn on the spotlight.','Play the guitar.'],
 ['Put flowers in the vase.','Cut the cake.','Ring the bell.'],
 ['Throw the life ring.','Look at the lighthouse.','Wave to the ferry.'],
 ['Hold the balloon.','Ride the Ferris wheel.','Ride the carousel.'],
 ['Peel a banana.','Open the cash register.','Slice the dragon fruit.']
];
const prizes={balloon:['balloon','bóng bay'],teddy:['teddy bear','gấu bông'],puzzle:['puzzle','miếng ghép'],ball:['ball','quả bóng'],gift:['gift','hộp quà'],'toy-car':['toy car','ô tô đồ chơi'],yoyo:['yo-yo','con quay yo-yo'],plant:['plant','chậu cây']};
const key='bong-bay-stickers-1';
const image=i=>'assets/life-town-stickers/'+rooms[i][3]+'.webp';
function read(){
 try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
}
function listen(en){
 if(!window.speechSynthesis)return;
 speechSynthesis.cancel();
 const line=new SpeechSynthesisUtterance(en);line.lang='en-US';line.rate=.82;speechSynthesis.speak(line);
}
export function bayLink(){
 const data=read(),n=rooms.filter((_,i)=>data[i]?.won).length;
 return `<a class="bb-link" href="#bay"><span><small>${unlocked()?'VÉ CỦA BÔNG · '+n+'/8 QUÀ':'SAU BUỔI HỌC'}</small><b>Vịnh Bí Mật</b> Tìm đồ vật cùng Sữa →</span></a>`;
}
function zoom(i,index){
 const [x,y]=rooms[i][4][index];
 return `<div class="bb-zoom"><div style="${background(i)};left:${50-x*3}%;top:${50-y*2}%"></div></div>`;
}
function background(i){
 return `background-image:url(assets/bong-bay/${i<4?'studios':'shops'}.png);background-position:${i%2*100}% ${i%4>1?100:0}%`;
}
function album(root,data){
 const cards=rooms.flatMap((room,r)=>room[4].map((word,j)=>({r,j,word})).filter(x=>data[r]?.found&(1<<x.j)));
 function shuffled(array){
  const copy=array.slice();
  for(let n=copy.length-1;n>0;n--){
   const j=Math.floor(Math.random()*(n+1));
   [copy[n],copy[j]]=[copy[j],copy[n]];
  }
  return copy;
 }
 const round=shuffled(cards).slice(0,3);
 let turn=0;
 function show(){
  const target=round[turn];
  const choices=shuffled([target,...shuffled(cards.filter(c=>c!==target)).slice(0,2)]);
  root.innerHTML=`<div class="bb-shell"><header><a href="#bay">‹ Bản đồ</a><h2>Túi ảnh của Bông</h2><b>${cards.length}/24</b></header>
    <div class="bb-task"><img src="assets/family-stickers/mom.webp" alt="Mẹ"><div><small>CÙNG MẸ · ${turn+1}/${round.length}</small><strong id="bb-result" role="status">Con tìm “${target.word[2]}” nhé.</strong></div><button id="bb-sound">▶ Nghe</button></div>
    <div class="bb-album">${choices.map(({r,j},idx)=>`<button data-guess="${idx}" aria-label="Hình ${idx+1}">${zoom(r,j)}<span>?</span></button>`).join('')}</div>
    <details class="bb-collection"><summary>Xem tất cả ${cards.length} hình</summary>
    <div class="bb-album">${cards.map(({r,j,word},idx)=>`<button data-replay="${idx}">${zoom(r,j)}<span>${word[2]}</span></button>`).join('')}</div></details></div>`;
  root.querySelectorAll('[data-replay]').forEach(btn=>btn.onclick=()=>listen(cards[btn.dataset.replay].word[2]));
  root.querySelector('#bb-sound').onclick=()=>listen(target.word[2]);
  const result=root.querySelector('#bb-result');
  root.querySelectorAll('[data-guess]').forEach(btn=>btn.onclick=()=>{
   const c=choices[btn.dataset.guess];
   btn.querySelector('span').textContent=c.word[2];
   listen(c.word[2]);
   if(c!==target){result.textContent='Đây là '+c.word[3]+'. Tìm “'+target.word[2]+'” tiếp nhé.';return}
   result.textContent='Đúng rồi! '+c.word[2]+' · '+c.word[3];
   btn.style.background='#baf2d7';
   root.querySelectorAll('[data-guess]').forEach(b=>b.disabled=true);
   const sound=root.querySelector('#bb-sound');
   sound.textContent=turn+1===round.length?'Xong ✓':'Tiếp →';
   sound.onclick=()=>{if(++turn===round.length)location.hash='bay';else show()};
   result.scrollIntoView({block:'nearest'});
  });
 }
 show();
}
export function openBay(arg,toast){
 const root=document.getElementById('main');
 const i=rooms.findIndex((_,n)=>String(n)===arg);
 const data=read();
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(data))}catch{toast('Máy chưa lưu được quà. Mẹ kiểm tra dung lượng nhé!')}};
 const total=()=>rooms.filter((_,k)=>data[k]?.won).length;
 const badge=()=>`<b>★ ${total()} / 8</b>`;
 window.scrollTo(0,0);
 const collected=rooms.some((_,idx)=>data[idx]?.found);
 if(arg==='album'&&collected)return album(root,data);
 if(i<0){
  root.innerHTML=`<div class="bb-shell"><header><a href="#home">‹ Về nhà</a><h2>Vịnh Bí Mật</h2>${badge()}</header>
   <div class="bb-sea"><div class="bb-map">
   <img src="assets/bong-bay/harbour.png" alt="Vịnh của Bông" draggable="false">
   ${rooms.map(([name,x,y],k)=>`<a href="#bay/${k}" style="left:${x}%;top:${y}%">${data[k]?.won?'★ ':''}${name}</a>`).join('')}
   </div></div><div class="bb-foot"><button aria-label="Sang trái">‹</button><b>${total()===8?'Đủ 8 quà rồi! Chạm lại để nghe từ.':'Chạm một nơi để tìm quà cho Sữa.'}</b><button aria-label="Sang phải">›</button></div>
   ${collected?'<a class="bb-photos" href="#bay/album">Túi ảnh · Ôn cùng Mẹ</a>':''}<a href="#play" class="bb-other">Xem các thế giới khác →</a></div>`;
  const sea=root.querySelector('.bb-sea');
  sea.scrollLeft=(sea.scrollWidth-sea.clientWidth)*.5;
  root.querySelectorAll('.bb-foot button').forEach((b,k)=>{
   b.onclick=()=>sea.scrollBy({left:(k?1:-1)*sea.clientWidth*.72,behavior:'smooth'});
   b.hidden=sea.scrollWidth<=sea.clientWidth;
  });
  return;
 }
 const [name,,,gift,words]=rooms[i],partial=data[i]??={found:0};
 const [en,vi]=prizes[gift];
 const bg=background(i);
 let active=-1,hint=false,moving=false;
 const count=()=>words.filter((_,j)=>partial.found&(1<<j)).length;
 function render(){
  const k=words.findIndex((_,j)=>!(partial.found&(1<<j)));
  const ready=k<0;
  const prompt=ready?(partial.won?'Con đã tặng Sữa '+vi+'!':'Kéo '+vi+' đến Sữa, hoặc chạm vào quà.'):'Tìm '+words[k][3]+' trong tranh nhé!';
  const selected=active<0?null:words[active];
  root.innerHTML=`<div class="bb-shell"><header><a href="#bay">‹ Bản đồ</a><h2>${name}</h2>${badge()}</header>
   <div class="bb-task"><img alt="Sữa" src="assets/family-stickers/sua.webp"><div><small>${count()} / 3 ĐỒ VẬT</small><strong>${prompt}</strong></div>
   ${ready?'':'<button id="bb-hint">Chỉ con</button>'}</div>
   <div class="bb-scene" style="${bg}">
    ${words.map(([x,y,,label],j)=>`<button type="button" class="bb-hit ${hint&&k===j?'bb-glow':''}" style="left:${x}%;top:${y}%" aria-label="${label}" data-find="${j}">${partial.found&(1<<j)?'<span>✓</span>':''}</button>`).join('')}
    ${ready&&!partial.won?`<button class="bb-gift" aria-label="Tặng Sữa"><img src="${image(i)}" alt="${vi}" draggable="false"></button><img class="bb-sua" src="assets/family-stickers/sua.webp" alt="Sữa đợi nhận quà">`:''}
   </div>
   <div role="status" class="bb-word">
    ${selected?`${zoom(i,active)}<div><strong lang="en">${selected[2]}</strong><small>${selected[3]}</small></div>`:ready?`<img src="${image(i)}" alt=""><div><strong>${en}</strong><small>${vi}</small></div>`:'<b>Chạm vào đồ vật để nghe tên.</b>'}
    ${selected||ready?'<button id="bb-listen">▶ Nghe</button>':''}
   </div>
   ${selected?`<button id="bb-act" lang="en">▶ ${actions[i][active]}</button>`:''}
   ${partial.won?`<a class="bm-main" href="${total()===8?'#bay':'#bay/'+rooms.findIndex((_,idx)=>!data[idx]?.won)}">${total()===8?'Đủ 8 quà · Về bản đồ':'Đi tìm quà tiếp'} →</a>`:''}</div>`;
  const act=root.querySelector('#bb-act');
  if(act)act.onclick=()=>{
   listen(actions[i][active]);
   const hit=root.querySelector('[data-find="'+active+'"]');
   if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const spark=document.createElement('span');
    spark.className='bb-spark';
    spark.textContent=['♫','♥','✦','♪','🔔','🌊','★','🍃'][i];
    hit.appendChild(spark);
    setTimeout(()=>spark.remove(),960);
    hit.animate([{scale:1},{scale:1.28,filter:'drop-shadow(0 0 10px gold)'},{scale:1}],{duration:650});
   }
  };
  const hintButton=root.querySelector('#bb-hint');
  if(hintButton)hintButton.onclick=()=>{hint=true;render()};
  const sound=root.querySelector('#bb-listen');
  if(sound)sound.onclick=()=>listen(selected?selected[2]:en);
  const scene=root.querySelector('.bb-scene');
  scene.onclick=ev=>{
   if(!unlocked())return guard();
   const btn=ev.target.closest('[data-find]');
   if(!btn){
    if(!ready&&ev.target===scene){hint=true;render()}
    return;
   }
   active=+btn.dataset.find;hint=false;
   partial.found|=1<<active;save();listen(words[active][2]);render();
  };
  const item=scene.querySelector('.bb-gift');
  if(!item)return;
  function give(){
   if(!unlocked())return guard();
   if(partial.won)return;
   partial.won=true;partial.date=today();active=-1;save();render();
   listen('Thank you for the '+en+'!');
  }
  let origin=null;
  item.onpointerdown=ev=>{
   if(origin)return;
   item.setPointerCapture(ev.pointerId);
   moving=false;origin=ev;
  };
  item.onpointermove=ev=>{
   if(origin?.pointerId!==ev.pointerId)return;
   const dx=ev.clientX-origin.clientX,dy=ev.clientY-origin.clientY;
   if(Math.hypot(dx,dy)>6)moving=true;
   item.style.transform=`translate(${dx}px,${dy}px)`;
  };
  item.onpointerup=ev=>{
   if(origin?.pointerId!==ev.pointerId)return;
   const rect=scene.querySelector('.bb-sua').getBoundingClientRect();
   if(moving&&ev.clientX>=rect.left-18&&ev.clientX<=rect.right+18&&ev.clientY>=rect.top-18&&ev.clientY<=rect.bottom+18)give();
   origin=null;item.style.transform='';
  };
  item.onpointercancel=()=>{origin=null;item.style.transform=''};
  item.onclick=ev=>{ev.stopPropagation();if(!moving||!ev.detail)give()};
 }
 render();
}
