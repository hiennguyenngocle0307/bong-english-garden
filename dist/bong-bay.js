import {coast,party,episode,clues} from './bay-arc.js?v=brush1';
import {unlocked,today,guard} from './day-pass.js?v=brush1';
import {vocabulary,speak as listen,scenes} from './bay-english.js';
import {globe,arrived} from './bay-globe.js?v=world-tour1';
import {wordCard,playErrands} from './bay-study.js?v=brush1';
const rooms=[
 ['Đài nhạc',19,47,'balloon'],
 ['Thư viện',50,39,'teddy'],
 ['Xưởng vẽ',21,82,'puzzle'],
 ['Nhà hát',82,46,'ball'],
 ['Tiệm bánh',76,82,'gift'],
 ['Bến tàu',35,95,'toy-car'],
 ['Hội chợ',91,19,'yoyo'],
 ['Chợ nhỏ',7,56,'plant'],
 ['Thủy cung',15,45,'ball'],
 ['Mặt Trăng',42,45,'puzzle'],
 ['Nông trại',64,45,'plant'],
 ['Thú y',84,45,'teddy']
].map((row,i)=>[...row,vocabulary[i]]);
const prizes={balloon:['balloon','bóng bay'],teddy:['teddy bear','gấu bông'],puzzle:['puzzle','miếng ghép'],ball:['ball','quả bóng'],gift:['gift','hộp quà'],'toy-car':['toy car','ô tô đồ chơi'],yoyo:['yo-yo','con quay yo-yo'],plant:['plant','chậu cây']};
const key='bong-bay-stickers-1';
const image=i=>'assets/life-town-stickers/'+rooms[i][3]+'.webp';
function read(){
 try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
}
export function bayLink(){
 const data=read(),n=rooms.filter((_,i)=>data[i]?.won).length;
 return `<a class="bb-link" href="#bay"><span><small>${unlocked()?'VÉ CỦA BÔNG · '+n+'/12 QUÀ':'SAU BUỔI HỌC'}</small><b>Vịnh Bí Mật</b> 4 khu phố · 12 tập cùng Sữa →</span></a>`;
}
function zoom(i,index){
 const [x,y]=rooms[i][4][index];
 return `<div class="bb-zoom"><div style="${background(i)};left:${50-x*3}%;top:${50-y*2}%"></div></div>`;
}
function background(i){
 return `background-image:url(assets/bong-bay/${i>=8?'field.webp':i<4?'studios.png':'shops.png'});background-position:${i%2*100}% ${i%4>1?100:0}%`;
}
function album(root,data,save){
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
  root.innerHTML=`<div class="bb-shell"><header><a href="#bay">‹ Bản đồ</a><h2>Túi ảnh của Bông</h2><b>${cards.length}/${vocabulary.flat().length}</b></header>
    <div class="bb-task"><img src="assets/family-stickers/mom.webp" alt="Mẹ"><div><small>CÙNG MẸ · ${turn+1}/${round.length}</small><strong id="bb-result" role="status">Con tìm “${target.word[2]}” nhé.</strong></div><button id="bb-sound">▶ Nghe</button></div>
    <div class="bb-album">${choices.map(({r,j},idx)=>`<button data-guess="${idx}" aria-label="Hình ${idx+1}">${zoom(r,j)}<span>?</span></button>`).join('')}</div>
    <details class="bb-collection"><summary>Xem tất cả ${cards.length} hình</summary>
    <div class="bb-album">${cards.map(({r,j,word},idx)=>`<button data-replay="${idx}">${zoom(r,j)}<span>${word[2]}</span></button>`).join('')}</div></details></div>`;
  root.querySelectorAll('[data-replay]').forEach(btn=>btn.onclick=()=>{const {r,j}=cards[btn.dataset.replay];wordCard(root.querySelector(".bb-shell"),r,j,zoom,()=>{data[r].spoken=(data[r].spoken||0)|(1<<j);save()})});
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
export function openBay(arg,toast,study=false){
 const root=document.getElementById('main');
 const i=rooms.findIndex((_,n)=>String(n)===arg);
 const data=read();
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(data))}catch{toast('Máy chưa lưu được quà. Mẹ kiểm tra dung lượng nhé!')}};
 const total=()=>rooms.filter((_,k)=>data[k]?.won).length;
 const badge=()=>`<b>★ ${total()} / 12</b>`;
 window.scrollTo(0,0);
 const collected=rooms.some((_,idx)=>data[idx]?.found);
 if(arg==='album'&&collected)return album(root,data,save);
 if(arg==='house')return party(root,rooms,data);
 if(i<0&&arg!=='map'&&arg!=='globe')return coast(root,rooms,data,collected,total());
 if(i<0&&arg==='globe')return globe(root,rooms,data,collected,total());
 if(i<0){
  root.innerHTML=`<div class="bb-shell"><header><a href="#bay">‹ Về phố</a><h2>Vịnh Bí Mật</h2>${badge()}</header>
   <div class="bb-sea"><div class="bb-map">
   <img src="assets/bong-bay/harbour.png" alt="Vịnh của Bông" draggable="false">
   ${rooms.slice(0,8).map(([name,x,y],k)=>`<a href="#bay/${k}" style="left:${x}%;top:${y}%">${data[k]?.won?'★ ':''}${name}</a>`).join('')}
   </div></div><div class="o-actions">${rooms.slice(8).map(([name],n)=>`<a href="#bay/${n+8}">${name}</a>`).join('')}</div><div class="bb-foot"><button aria-label="Sang trái">‹</button><b>${total()===12?'Đủ 12 quà rồi! Chạm lại để nghe từ.':'Chạm một nơi để tìm quà cho Sữa.'}</b><button aria-label="Sang phải">›</button></div>
   ${collected?'<a class="bb-photos" href="#bay/album">Túi ảnh · Ôn cùng Mẹ</a>':''}<a href="#play" class="bb-other">Xem các thế giới khác →</a></div>`;
  const sea=root.querySelector('.bb-sea');
  sea.scrollLeft=(sea.scrollWidth-sea.clientWidth)*.5;
  root.querySelectorAll('.bb-foot button').forEach((b,k)=>{
   b.onclick=()=>sea.scrollBy({left:(k?1:-1)*sea.clientWidth*.72,behavior:'smooth'});
   b.hidden=sea.scrollWidth<=sea.clientWidth;
  });
  return;
 }
 if(!study){
  arrived(i);
  try{localStorage.setItem('bong-bay-district',String(Math.floor(i/3)))}catch{}
 }
 const [name,,,gift,words]=rooms[i],partial=data[i]??={found:0};
 // A child who earned a gift before the episode update can still collect it.
 if(!study&&partial.episode===undefined){
  partial.episode=words.filter((_,j)=>partial.found&(1<<j)).length>=3?'earned':'clues';
  save();
 }
 const [en,vi]=prizes[gift];
 const bg=background(i);
 let active=-1,hint=false,moving=false,big=false;
 const count=()=>words.filter((_,j)=>partial.found&(1<<j)).length;
 function render(){
  const missing=partial.episode==='earned'?[]:clues[i].filter(j=>!(partial.found&(1<<j)));
  const k=!study&&!partial.won&&missing.length?missing[0]:words.findIndex((_,j)=>!(partial.found&(1<<j)));
  const old=root.querySelector('.bb-pan');
  const center=old?(old.scrollLeft+old.clientWidth/2)/old.scrollWidth:.5;
  const giftTime=!study&&missing.length===0&&!partial.won;
  const prompt=giftTime?'Kéo '+vi+' đến Sữa hoặc chạm vào quà.':k<0?'Đủ 7 hình rồi! Mình thử nói nhé.':'Tìm '+words[k][3]+' trong tranh nhé!';
  root.innerHTML=`<div class="bb-shell"><header><a href="${study?'#island-study/explore':'#bay'}">‹ ${study?'Đổi tranh':'Về phố'}</a><h2>${name}</h2><b>${count()}/7 hình</b></header>
   <div class="bb-task"><img alt="Sữa" src="assets/family-stickers/sua.webp"><div><small>${study?'CHẠM ĐỂ NGHE VÀ GHÉP CÂU':partial.won?'★ ĐÃ TẶNG SỮA':giftTime?'QUÀ CỦA SỮA':'MANH MỐI · '+(3-missing.length)+'/3'}</small><strong role="status">${prompt}</strong></div>
   ${k<0||giftTime?'':'<button id="bb-hint">Chỉ con</button>'}</div>
   ${study?'':episode(i,partial.won)}
   <div class="bb-pan"><div class="bb-scene ${big?'bb-big':''}" style="${bg}">
    ${words.map(([x,y,,label],j)=>`<button type="button" class="bb-hit ${hint&&k===j?'bb-glow':''}" style="left:${x}%;top:${y}%" aria-label="${label}" data-find="${j}">${partial.found&(1<<j)?'<span>'+((partial.spoken||0)&(1<<j)?'★':'✓')+'</span>':'<i>'+(j<3?'+':'?')+'</i>'}</button>`).join('')}
   </div></div>
   ${giftTime?`<div class="bb-tray"><button class="bb-gift" aria-label="Tặng Sữa"><img src="${image(i)}" alt="${vi}" draggable="false"></button>→ <img class="bb-sua" src="assets/family-stickers/sua.webp" alt="Sữa đợi nhận quà"></div>`:''}
   <div class="bb-foot"><button aria-label="Sang trái">‹</button><button id="bb-errand">Nghe và đặt hình${partial.errands===3?" ✓":""}</button><button id="bb-size">${big?'Thu nhỏ −':'Phóng to +'}</button><button aria-label="Sang phải">›</button></div>
   <a class="bm-main" href="#island-study/${study?'talk':'room'}${i}">${scenes[i][0]} · 3 câu →</a>
   ${!study&&count()?'<a href="#bay/album" class="bb-other">Túi ảnh của Bông →</a>':''}</div>`;
  const pan=root.querySelector('.bb-pan');
  const target=!old&&k>=0&&!giftTime?words[k][0]/100:center;
  pan.scrollLeft=target*pan.scrollWidth-pan.clientWidth/2;
  root.querySelector('#bb-errand').onclick=()=>playErrands(root.querySelector('.bb-shell'),i,zoom,partial,save);
  root.querySelectorAll('.bb-foot button:not(#bb-errand)').forEach((b,n)=>{
   if(n===1){b.onclick=()=>{big=!big;render()};return}
   b.hidden=pan.scrollWidth<=pan.clientWidth;
   b.onclick=()=>pan.scrollBy({left:(n-1)*pan.clientWidth*.65,behavior:'smooth'});
  });
  const hintButton=root.querySelector('#bb-hint');
  if(hintButton)hintButton.onclick=()=>{
   hint=true;render();
   root.querySelector('.bb-glow').scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});
  };
  const scene=root.querySelector('.bb-scene');
  scene.onclick=ev=>{
   if(!study&&!guard())return;
   const btn=ev.target.closest('[data-find]');
   if(!btn){hintButton?.click();return}
   active=+btn.dataset.find;hint=false;
   partial.found|=1<<active;save();render();
   wordCard(root.querySelector('.bb-shell'),i,active,zoom,()=>{
    partial.spoken=(partial.spoken||0)|(1<<active);save();
    const star=root.querySelector('[data-find="'+active+'"] span');
    star.textContent='★';
    star.classList.add('bb-earned');
   });
  };
  const item=root.querySelector('.bb-gift');
  if(!item)return;
  function give(){
   if(!guard())return;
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
   const rect=root.querySelector('.bb-sua').getBoundingClientRect();
   if(moving&&ev.clientX>=rect.left-18&&ev.clientX<=rect.right+18&&ev.clientY>=rect.top-18&&ev.clientY<=rect.bottom+18)give();
   origin=null;item.style.transform='';
  };
  item.onpointercancel=()=>{origin=null;item.style.transform=''};
  item.onclick=ev=>{ev.stopPropagation();if(!moving||!ev.detail)give()};
 }
 render();
}
