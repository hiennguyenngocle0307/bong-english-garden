import {doll,closet} from './bay-closet.js';
import {speak,scenes} from './bay-english.js';
import {guard} from './day-pass.js?v=brush1';

const districts=['Phố Giai Điệu','Bến Bánh Ngọt','Vịnh Cầu Vồng','Đồi Sao Băng'];
const souvenir=['balloon','gift','teddy','puzzle'];
const stories=[
 ['Bài hát mất tích','Sữa muốn hát mừng ngày hội, nhưng phòng thu im ắng. Con tìm chiếc đài để nghe manh mối đầu tiên nhé!','Một tiếng mèo kêu vang lên. Hình như nó ở trong thư viện!',1],
 ['Mèo con giữ nhịp','Mèo Mơ ngủ trên quyển sách nhạc. Con tìm Mơ rồi mang chăn cho bạn trong trò nghe và đặt hình nhé.','Trong sách có tấm thiệp còn trắng. Mình mang đến xưởng vẽ nào!',1],
 ['Tấm thiệp chưa tô màu','Sắp tới đêm diễn rồi! Bông tìm hoa, máy ảnh và giá vẽ để làm thiệp mời cả nhà.','Trên thiệp có hình ngôi sao. Sân khấu đang đợi con!',0],
 ['Kéo rèm nào!','Bạn nhỏ run quá. Con tìm đàn và micro để cùng bạn tập hát.','Khán giả vỗ tay vang dội. Có mùi dâu thơm từ tiệm bánh!',2],
 ['Bữa tiệc bên cửa sổ','Mẹ muốn tặng các bạn một bữa tiệc. Con tìm bánh dâu, rồi đưa bánh đến cửa sổ trong trò nghe và đặt hình.','Trong hộp bánh là hai tấm vé phà. Mình ra bến nào!',2],
 ['Tấm vé có hình sóng','Ba đang đợi bên bến. Trước khi lên phà, con tìm phao cứu sinh và ngọn hải đăng nhé.','Qua màn sương có một vòng đu quay rực sáng!',3],
 ['Gấu bông đi lạc','Sữa vừa làm rơi chú gấu ở hội chợ. Con tìm gấu rồi giúp cất vào túi.','Trên túi thêu hình quả thanh long. Ghé chợ tìm thêm manh mối nào!',1],
 ['Túi quả của Ba','Ba cần chuối và thanh long cho buổi dã ngoại. Con tìm trái cây và quầy tính tiền nhé.','Cô bán hàng tặng một vỏ sò. Áp vào tai nghe tiếng sóng nào!',3],
 ['Chiếc rương san hô','Một chú rùa đang bơi cạnh rương. Con chỉ ngắm rùa từ xa và giúp đưa vỏ sò về rương.','Trong rương có bản đồ các vì sao. Chuẩn bị lên tên lửa!',0],
 ['Tín hiệu từ Mặt Trăng','Rô-bốt nhỏ đang tìm đường về. Con tìm kính thiên văn và lá cờ để giúp bạn.','Qua kính, con thấy một cối xay gió đang quay trên Trái Đất!',3],
 ['Cối xay gửi lời chào','Chú bò muốn về nhà trước khi trời tối. Con tìm bò, giỏ và cối xay gió.','Mình nghe tiếng cún sủa ngoài cổng. Đưa cún đi khám nhé!',2],
 ['Một người bạn mới','Cún con bỏ bữa. Tìm bác sĩ qua chiếc ống nghe và cùng cân cún nào.','Cún đã được bác sĩ chăm sóc. Cả nhà cùng về mở tiệc và hát với Sữa nhé!',1]
];
// One coherent group of three clues per episode, indexed into the room vocabulary.
export const clues=[[0,2,5],[0,2,6],[0,2,3],[2,4,0],[1,3,4],[0,1,2],[3,5,0],[0,2,1],[1,2,5],[3,1,6],[0,5,6],[1,5,6]];
const cover=k=>'background-position:'+(k%2*100)+'% '+(k>1?100:0)+'%';
const gift=k=>'assets/life-town-stickers/'+souvenir[k]+'.webp';
function load(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function put(key,data){try{localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}}
const last='bong-bay-district',treasure='bong-bay-sky',house='bong-bay-house';
export function episode(i,won){
 const [name,intro,ending,who]=stories[i];
 return `<div class="bc-story">${doll(who)}<div><small>TẬP ${i+1} · ${name}</small>${won?ending:intro}
 ${won?`<a href="#bay/${i===11?'house':i+1}">${i===11?'Trang trí nhà':'Tập '+(i+2)} →</a>`:''}</div></div>`;
}
export function party(root,rooms,progress){
 const items=rooms.flatMap((r,i)=>progress[i]?.won?[['assets/life-town-stickers/'+r[3]+'.webp','Quà '+r[0]]]:[]);
 for(let k=0;k<4;k++)if(load(treasure,0)&(1<<k))items.push([gift(k),'Báu vật '+districts[k]]);
 const state=load(house,{wall:0,locations:{}});
 const toys=[...Array.from({length:4},(_,j)=>[doll(j),['Bông','Sữa','Mẹ','Ba'][j],'p'+j]),
  ...items.map(([src,n])=>[`<img src="${src}" alt="" draggable="false">`,n,src+'-'+n])];
 let selected=0,placing=false;
 root.innerHTML=`<section class="bc"><header><a href="#bay">‹ Về phố</a><b>Nhà ngày hội</b><button id="wall">Đổi đèn</button></header>
 <p class="bc-hint"></p>
 <div class="bc-house"><div class="bc-finds" hidden></div>
 ${toys.map(([html,label],j)=>`<button data-toy="${j}" aria-label="${label}">${html}</button>`).join('')}</div>
 <dialog class="bc-pop" aria-label="Bí mật trong nhà"></dialog><button id="bc-discover">Tìm hình</button><p class="bc-note" role="status"></p><div class="bc-rail">${toys.map(([html,label],j)=>`<button data-pick="${j}" aria-label="Chọn ${label}">${html}</button>`).join('')}</div>
 <a href="#bay">Tìm thêm quà trong các tập →</a></section>`;
 const area=root.querySelector('.bc-house'),buttons=[...area.querySelectorAll('button')],picks=[...root.querySelectorAll('[data-pick]')];
 function select(j){
  selected=j;
  picks.forEach((b,k)=>b.setAttribute('aria-pressed',k===j));
  buttons.forEach((b,k)=>b.classList.toggle('chosen',k===j));
  root.querySelector('.bc-note').textContent='Đang chọn · '+toys[j][1];
 }
 function paint(b,j){
  const coords=state.locations[toys[j][2]]||(j<4?[21+j*19,66]:null);
  b.hidden=!coords;
  if(coords){b.style.left=coords[0]+'%';b.style.top=coords[1]+'%'}
 }
 function save(){
  if(!put(house,state))root.querySelector('.bc-note').textContent='Máy chưa lưu được thay đổi.';
 }
 const walls=['transparent','#414ec850','#ff8d4054','#ac48cd4a'];
 const wall=()=>area.style.setProperty('--wall',walls[state.wall]);
 root.querySelector('#wall').onclick=()=>{state.wall=(state.wall+1)%walls.length;wall();save()};
 function place(x,y){
  state.locations[toys[selected][2]]=[Math.max(9,Math.min(91,x)),Math.max(20,Math.min(81,y))];
  paint(buttons[selected],selected);
 }
 picks.forEach((b,j)=>b.onclick=()=>{select(j);placing=true});
 buttons.forEach((b,j)=>{paint(b,j);b.onclick=()=>select(j)});
 let drag;
 area.onpointerdown=e=>{
  if(drag||!layers.hidden)return;
  const b=e.target.closest('[data-toy]');
  if(b&&!placing)select(+b.dataset.toy);
  placing=false;
  drag=e.pointerId;area.setPointerCapture(drag);
 };
 area.onpointermove=e=>{
  if(e.pointerId!==drag)return;
  const r=area.getBoundingClientRect();
  place(100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height);
 };
 area.onpointerup=e=>{if(e.pointerId===drag){area.onpointermove(e);drag=null;save()}};
 area.onpointercancel=()=>{drag=null};
 area.onkeydown=e=>{
  if(!layers.hidden)return;
  const d={ArrowUp:[0,-3],ArrowDown:[0,3],ArrowLeft:[-3,0],ArrowRight:[3,0]}[e.key];
  if(!d)return;
  e.preventDefault();const [x,y]=state.locations[toys[selected][2]]||[50,60];place(x+d[0],y+d[1]);save();
 };
 const discover=root.querySelector('#bc-discover'),hint=root.querySelector('.bc-hint');
 const finds=[
  [11,34,'shell','a pink shell','There is a pink shell on the shelf.','Có một vỏ sò màu hồng trên kệ.'],
  [27,35,'bow','a beautiful bow','I can tie a bow.','Con biết thắt nơ.'],
  [50,10,'lamp','a hanging lamp','Can you turn on the lamp?','Bạn bật đèn giúp mình nhé?'],
  [54,45,'boat','a little boat','I can see a boat through the window.','Con thấy một chiếc thuyền qua cửa sổ.'],
  [88,46,'pot','a pink pot','Let’s make soup in this pot.','Mình nấu súp trong nồi này nhé.'],
  [95,18,'balloon','a heart balloon','This balloon looks like a heart.','Quả bóng bay trông giống trái tim.']
 ];
 const pop=root.querySelector('dialog');
 pop.onclose=()=>window.speechSynthesis?.cancel();
 const layers=root.querySelector('.bc-finds');
 layers.innerHTML=finds.map(([x,y,n],i)=>`<button data-hunt="${i}" aria-label="${n}" style="left:${x}%;top:${y}%">${state.found&(1<<i)?'★':'?'}</button>`).join('');
 const explain=()=>{
  const hunting=!layers.hidden;
  discover.setAttribute('aria-pressed',hunting);
  hint.textContent=hunting?'Tìm 6 bí mật trong phòng. Chạm dấu hỏi để nghe câu chuyện của từng món đồ.':'Chọn người hoặc quà rồi chạm vào phòng để đặt. Con cũng có thể kéo nhé!';
  discover.textContent=hunting?'Trang trí':'Tìm hình';
  root.querySelector('.bc-rail').hidden=hunting;
  root.querySelector('.bc-note').hidden=hunting;
  area.classList.toggle('bc-hunting',hunting);
  area.tabIndex=hunting?-1:0;
  buttons.forEach(b=>b.disabled=hunting);
 };
 discover.onclick=()=>{layers.hidden=!layers.hidden;explain()};
 layers.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{
  const [,,name,phrase,line,vi]=finds[j];
  state.found=(state.found||0)|(1<<j);save();b.textContent='★';
  pop.innerHTML=`<button class="bc-x" aria-label="Đóng">×</button><small>NHÀ NGÀY HỘI · ${finds.filter((_,i)=>state.found&(1<<i)).length}/6</small>
   <h2>${name}</h2><p><button>▶ ${phrase}</button></p><button class="bc-full">▶ ${line}</button><p>${vi}</p><button class="bm-main">Tìm tiếp →</button>`;
  pop.querySelector('p button').onclick=()=>speak(phrase);
  pop.querySelector('.bc-full').onclick=()=>speak(line);
  pop.querySelector('.bc-x').onclick=pop.querySelector('.bm-main').onclick=()=>pop.close();
  pop.showModal();speak(name);
 });
 explain();
 wall();select(0);
}
export function coast(root,rooms,data,collected,total){
 let k=Number(load(last,0));
 if(!Number.isInteger(k)||!districts[k])k=0;
 const sky=()=>load(treasure,0)&(1<<k);
 function render(dir=1){
  root.innerHTML=`<section class="bc"><header><a href="#home">‹ Về nhà</a><strong>Vịnh Bí Mật</strong><button id="bc-dress">Tủ đồ</button></header>
   <div class="bc-strip"><button id="bc-left" aria-label="Phố trước">‹</button><div aria-live="polite"><small>KHU ${k+1} / 4 · ${total} / 12 QUÀ</small><h2>${districts[k]}</h2></div><button id="bc-right" aria-label="Phố tiếp">›</button></div>
   <div class="bc-town" style="${cover(k)};--dx:${dir*32}px">
    ${rooms.slice(3*k,3*k+3).map(([n],j)=>{
     const i=3*k+j;
     return `<button data-door="${i}" aria-label="Tập ${i+1} · ${n}" style="left:${[19,50,81][j]}%;top:${[17,7,17][j]}%;--delay:${j*.1}s"><i>${data[i]?.won?'★':i+1}</i><span>${n}</span></button>`;
    }).join('')}
    <button class="bc-secret" aria-label="Tìm quà trên đảo mây" style="left:${k%2?9:90}%">${sky()?'✓':'✦'}</button>
    <div class="bc-cast">${doll(0)}${doll(k%3+1)}</div>
   </div>
   <div class="bc-dots">${districts.map((n,i)=>`<button aria-pressed="${k===i}" aria-label="${n}" data-district="${i}" style="${cover(i)}"></button>`).join('')}</div>
   <p>Vuốt để đổi phố. Chạm ngôi nhà để mở truyện hoặc tìm ✦ trên mây.</p>
   <nav><a href="#bay/house">Nhà ngày hội</a>${collected?'<a href="#bay/album">Túi ảnh</a>':''}<a href="#bay/globe">Quả cầu</a><a href="#bay/map">Bến cảng</a><a href="#play">Các thế giới</a></nav>
   <dialog class="bc-pop" aria-label="Chuyện bên vịnh"></dialog></section>`;
  const get=s=>root.querySelector(s),dlg=get('dialog'),town=get('.bc-town');
  function turn(n){const d=n-k;k=(n+4)%4;put(last,k);render(Math.sign(d))}
  get('#bc-left').onclick=()=>turn(k-1);get('#bc-right').onclick=()=>turn(k+1);
  root.querySelectorAll('[data-district]').forEach(b=>b.onclick=()=>turn(+b.dataset.district));
  get('#bc-dress').onclick=()=>closet(dlg,render);
  let start=null;
  town.onpointerdown=e=>{start=e};
  town.onpointercancel=()=>{start=null};
  town.onpointerup=e=>{
   if(start?.pointerId!==e.pointerId)return;
   const dx=e.clientX-start.clientX;
   if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(e.clientY-start.clientY))turn(k+(dx>0?-1:1));
   start=null;
  };
  function show(html){
   dlg.innerHTML='<button class="bc-x" aria-label="Đóng">×</button>'+html;
   dlg.querySelector('.bc-x').onclick=()=>dlg.close();
   dlg.showModal();
  }
  get('.bc-secret').onclick=()=>{
   if(!guard())return;
   const saved=put(treasure,load(treasure,0)|(1<<k));
   show(`<img class="bc-prize" src="${gift(k)}" alt="Quà"><h2>Quà từ đảo mây</h2><p>${saved?'Con có thể đặt món quà này trong Nhà ngày hội.':'Máy chưa lưu được quà.'}</p><a class="bm-main" href="#bay/house">Trang trí ngay →</a>`);
   if(saved)get('.bc-secret').textContent='✓';
  };
  root.querySelectorAll('[data-door]').forEach(b=>b.onclick=()=>{
   if(!guard())return;
   const i=+b.dataset.door,won=data[i]?.won;
   show(`<div class="bc-peek" style="background-image:url(assets/bong-bay/${i>=8?'field.webp':i<4?'studios.png':'shops.png'});background-position:${i%2*100}% ${i%4>1?100:0}%"></div>
   ${episode(i,won)}<button id="bc-say">▶ ${scenes[i][1]}</button>
   <a class="bm-main" href="#bay/${i}">${won?'Chơi lại':'Vào'} · ${rooms[i][0]} →</a>`);
   get('#bc-say').onclick=()=>speak(scenes[i][1]);
  });
  dlg.onclose=()=>window.speechSynthesis?.cancel();
 }
 render();
}
