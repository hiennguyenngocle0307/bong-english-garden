import {pairs,two,attempt} from './lessons.js';
import {hints} from './hints.js';
import {drawing,restore,ready,setPDF} from './art.js';
import {speakAs,stopVoice} from '../family-voice.js';

const $=q=>document.querySelector(q), stage=$('#stage'), colors=['#313251','#ef5277','#ee931c','#14a082','#237fdb','#9050dc'];
const ids=pairs.map((_,i)=>i);
const key='bong-hands-v1', bookKey='bong-number-book-v1';
let db, data={last:0,marks:{},history:[]}, color=colors[0], width=7, erase=false, mode='right', guide=true;
const drafts=new Map();
const warn=()=>$('#warning').textContent='Máy chưa lưu được. Con vẫn có thể vẽ rồi tải tranh về nhé.';
try {Object.assign(data,JSON.parse(localStorage.getItem(key))||{})}catch{warn()}
const requested=new URLSearchParams(location.search).get('n');
let n=/^\d\d?$/.test(requested)?Number(requested):data.last, turn=0;
const both=i=>data.marks[i]?.hands===3;
const shuffle=arr=>{
 const a=arr.slice();
 for(let i=a.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
};
function save(){
 data.last=n;
 try{localStorage.setItem(key,JSON.stringify(data))}catch{warn()}
 const count=ids.filter(both).length;
 $('#marks').textContent=count+'/100 đã vẽ hai tay';
 $('#meter').value=count;
 $('#review').disabled=!count;
}
async function openDB(){
 return new Promise((ok,fail)=>{
  const req=indexedDB.open('bong-hand-pages',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('pages');
  req.onsuccess=()=>ok(req.result);req.onerror=fail;
 });
}
function strokes(i){return drafts.get(i)}
async function read(i){
 if(drafts.has(i))return;
 let page;
 try{
  if(db)page=await new Promise((ok,fail)=>{
   const r=db.transaction('pages').objectStore('pages').get(i);
   r.onsuccess=()=>ok(r.result);r.onerror=fail;
  });
 }catch{warn()}
 drafts.set(i,page||{left:[],right:[]});
}
function store(){
 const page=strokes(n);
 const mark=data.marks[n]??={};
 mark.hands=Number(drawn(page.left))+2*Number(drawn(page.right));
 save();
 if(db)try{
  const tx=db.transaction('pages','readwrite');
  tx.onabort=warn;
  tx.objectStore('pages').put(page,n);
 }catch{warn()}
}
function drawn(lines){
 if(!lines.some(l=>!l.erase&&l.points.some(([x,y])=>Math.hypot(x-l.points[0][0],y-l.points[0][1])>18)))return false;
 if(!lines.some(l=>l.erase))return true;
 const paper=document.createElement('canvas');paper.width=900;paper.height=450;paint(paper,lines);
 return paper.getContext('2d').getImageData(0,0,900,450).data.some((v,i)=>i%4===3&&v>70);
}
function ink(ctx,stroke){
 ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=stroke.width;
 ctx.globalCompositeOperation=stroke.erase?'destination-out':'source-over';
 ctx.strokeStyle=stroke.color;ctx.beginPath();
 const [x,y]=stroke.points[0];ctx.moveTo(x-.1,y);
 for(const [a,b] of stroke.points)ctx.lineTo(a,b);
 ctx.stroke();ctx.globalCompositeOperation='source-over';
}
function paint(canvas,list){
 const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);
 list.forEach(l=>ink(ctx,l));
}
const handName={left:'Tay trái',right:'Tay phải',both:'Hai tay'};
const btn=(id,label,cls='')=>`<button id="${id}" class="${cls}">${label}</button>`;
function board(hand){
 return `<section class="board ${hand}">
 <div><b>${handName[hand]}</b><span class="tick"></span>
 <button data-undo="${hand}" aria-label="Lùi nét ${handName[hand]}">↶ Lùi</button>
 <button data-clear="${hand}">Xóa</button></div>
 <div class="paper"><div class="ghost" aria-hidden="true">${drawing(n)}</div>
 <canvas width="900" height="450" data-hand="${hand}" aria-label="Giấy vẽ ${handName[hand]}"></canvas></div></section>`;
}
function checkHands(){
 const page=strokes(n);
 for(const canvas of document.querySelectorAll('canvas[data-hand]')){
  const name=canvas.dataset.hand;
  const tick=canvas.closest('.board').querySelector('.tick');
  tick.textContent=drawn(page[name])?'✓':'';
 }
 const left=drawn(page.left),right=drawn(page.right);
 $('#test').disabled=!(left&&right);
 $('#swap').hidden=mode==='both';
 $('#swap').textContent=mode==='left'?'Đổi sang tay phải →':'← Đổi sang tay trái';
 $('#prompt').textContent=left&&right?'Con đã vẽ cả hai tay. Mình thử nhớ mà không nhìn mẫu nhé!':
  left?'Giờ con thử vẽ bằng tay phải nhé.':right?'Giờ con thử vẽ bằng tay trái nhé.':
  mode==='both'?'Mỗi tay vẽ một ô. Con có thể vẽ cùng lúc hoặc lần lượt.':'Con đồ theo nét màu trước, rồi thêm các nét còn lại nhé.';
}
function connect(canvas){
 const hand=canvas.dataset.hand, list=strokes(n)[hand];
 let active=null,stroke;
 function point(e){
  const r=canvas.getBoundingClientRect();
  return [Math.round((e.clientX-r.left)*900/r.width),Math.round((e.clientY-r.top)*450/r.height)];
 }
 paint(canvas,list);
 canvas.onpointerdown=e=>{
  if(active!==null||e.button!==0)return;
  e.preventDefault();active=e.pointerId;canvas.setPointerCapture(active);
  stroke={color,width:erase?width*4:width,erase,points:[point(e)]};
  list.push(stroke);ink(canvas.getContext('2d'),stroke);
 };
 canvas.onpointermove=e=>{
  if(e.pointerId!==active)return;
  const end=point(e),prev=stroke.points.at(-1);
  if(prev[0]===end[0]&&prev[1]===end[1])return;
  ink(canvas.getContext('2d'),{...stroke,points:[prev,end]});stroke.points.push(end);
 };
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{
  if(active!==e.pointerId)return;
  active=null;store();checkHands();
 };
 $('[data-undo="'+hand+'"]').onclick=()=>{list.pop();paint(canvas,list);store();checkHands()};
 $('[data-clear="'+hand+'"]').onclick=()=>{
  if(list.length&&confirm('Xóa hình vừa vẽ bằng '+handName[hand].toLowerCase()+'?')){
   list.length=0;paint(canvas,list);store();checkHands();
  }
 };
}
function showBoards(){
 $('#boards').className=mode==='both'?'dual':'';
 $('#boards').innerHTML=mode==='both'?board('left')+board('right'):board(mode);
 document.querySelectorAll('[data-hand]').forEach(connect);
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
 $('#boards').classList.toggle('blind',!guide);
 $('#guide').textContent=guide?'Ẩn mẫu':'Hiện mẫu';
 $('.ref').hidden=!guide;
 checkHands();
}
function exportPage(){
 const c=document.createElement('canvas');c.width=940;c.height=1110;
 const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);
 ctx.fillStyle='#4f3a96';ctx.font='bold 38px sans-serif';
 ctx.fillText('Bông   ·   '+two(n)+'   ·   '+pairs[n][2]+'   /   '+pairs[n][1],24,58);
 ['left','right'].forEach((hand,j)=>{
  const off=j*510;
  ctx.fillStyle='#e8ddff';ctx.fillRect(20,80+off,900,48);
  ctx.fillStyle='#41316e';ctx.font='bold 26px sans-serif';ctx.fillText(handName[hand],34,113+off);
  const panel=document.createElement('canvas');panel.width=900;panel.height=450;
  paint(panel,strokes(n)[hand]);ctx.drawImage(panel,20,130+off);
 });
 const a=document.createElement('a');a.download='Bong-'+two(n)+'.png';a.href=c.toDataURL();a.click();
}
async function draw(i=n){
 const token=++turn;stopVoice();await read(i);if(token!==turn)return;
 n=i;guide=true;erase=false;
 const mask=data.marks[n]?.hands;
 if(mode!=='both'&&(mask===1||mask===2))mode=mask===1?'right':'left';
 history.replaceState(null,'','?n='+two(n));
 stage.innerHTML=`<article class="work">
 <div class="intro">
 <div class="pager">${btn('prev','‹')}<b>${two(n)}</b>${btn('next','›')}</div>
 <div class="word"><strong>${pairs[n][2]}</strong><span lang="en">${pairs[n][1]}</span></div>
 ${btn('listen','▷ Nghe')}</div>
 <div class="ref"><div class="thumb">${drawing(n)}</div><p>${hints[n]}</p></div>
 <div class="modes">${Object.entries(handName).map(([k,v])=>`<button data-mode="${k}">${v}</button>`).join('')}</div>
 <div class="tools"><div class="palette">${colors.map((v,j)=>`<button data-color="${v}" style="--ink:${v}" aria-label="${['Mực tím','Hồng','Cam','Xanh lá','Xanh dương','Tím'][j]}"></button>`).join('')}</div>
 <input id="size" aria-label="Độ dày nét vẽ" type="range" min="3" max="24" value="${width}">${btn('eraser','Tẩy')}${btn('guide','Ẩn mẫu')}</div>
 <div id="boards"></div>
 <div class="coach"><img src="../assets/family-stickers/mom.webp" alt="Mẹ"><p id="prompt"></p></div>
 <div class="actions">${btn('swap','Đổi tay') }${btn('test','Dò trí nhớ →','go')}</div>
 </article>
 <div class="more">${btn('download','Lưu tranh PNG')}<a href="./">Ôn Sổ số</a></div>
 <details ${ready()?'':'open'}><summary>${ready()?'✓ 100 tranh gốc trong sách':'Dùng 100 tranh gốc của mẹ'}</summary>
 <p>Chọn Bong-100-hinh.zip hoặc PDF Sổ vui học bộ số một lần trên máy này. Không cần giải nén. Tranh và nét vẽ được lưu trên thiết bị.</p>
 <input type="file" id="source" aria-label="Chọn gói hình"></details>`;
 $('#prev').onclick=()=>draw((n+99)%100);$('#next').onclick=()=>draw((n+1)%100);
 $('#prev').setAttribute('aria-label','Số trước');$('#next').setAttribute('aria-label','Số tiếp');
 $('#listen').onclick=async()=>{
  if(!await speakAs(two(n).split('').join(', ')+'. '+pairs[n][2]+'. '+hints[n],{lang:'vi',role:'mom'}))
   $('#prompt').textContent='Mẹ đọc gợi ý bên trên cùng con nhé.';
 };
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;showBoards()});
 $('#swap').onclick=()=>{mode=mode==='left'?'right':'left';guide=false;showBoards()};
 function palette(){
  document.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',String(!erase&&b.dataset.color===color)));
  $('#eraser').setAttribute('aria-pressed',String(erase));
 }
 document.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{color=b.dataset.color;erase=false;palette()});
 $('#eraser').onclick=()=>{erase=!erase;palette()};palette();
 $('#size').oninput=e=>width=Number(e.target.value);
 $('#guide').onclick=()=>{guide=!guide;$('.ref').hidden=!guide;$('#boards').classList.toggle('blind',!guide);$('#guide').textContent=guide?'Ẩn mẫu':'Hiện mẫu'};
 $('#test').onclick=()=>quiz([n]);
 $('#download').onclick=exportPage;
 $('#source').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{await setPDF(file);$('#warning').textContent='';if(turn===token)draw(n)}
  catch(err){$('#warning').textContent=err.message;window.scrollTo(0,0)}
 };
 showBoards();save();window.scrollTo(0,0);
}

function quiz(cards){
 ++turn;stopVoice();window.scrollTo(0,0);
 const q=shuffle(cards).map(i=>[i,'number']).concat(shuffle(cards).map(i=>[i,'picture']));
 const total=q.length, missed=new Set(), firstWrong=new Set();
 let attempts=0;
 const quit=()=>draw();
 function question(){
  if(!q.length)return finish();
  const [id,kind,retry]=q[0];
  stage.innerHTML=`<article class="quiz">
   <div class="row">${btn('quit','‹ Về vẽ')}<b>${retry?'Cùng nhớ lại':'Câu '+(attempts+1)+' / '+total}</b></div>
   <div id="question"></div><div id="reply" role="status"></div></article>`;
  $('#quit').onclick=quit;
  let done=false;
  function check(answer){
   if(done)return;done=true;
   const ok=answer===id;q.shift();
   if(!retry)attempts++;
   if(!ok){missed.add(id);firstWrong.add(id+kind);q.push([id,kind,true])}
   $('#question').innerHTML=`<h2>${ok?'Con nhớ đúng rồi!':'Mình nhìn lại nét màu nhé'}</h2>
    <div class="sample">${drawing(id)}</div><strong class="num">${two(id)}</strong>
    <h3>${pairs[id][2]} · ${pairs[id][1]}</h3>
    <p>${ok?'Con thử kể lại hình này cho mẹ nghe.':hints[id]}</p>`;
   $('#reply').innerHTML=btn('more',q.length?'Tiếp tục →':'Xem kết quả','go');
   $('#more').onclick=question;
   window.scrollTo(0,0);
  }
  if(kind==='number'){
   let digits='';
   $('#question').innerHTML=`<h2>Hình này gợi con nhớ số nào?</h2><div class="sample">${drawing(id)}</div>
   <output id="digits">_ _</output>
   <div class="pad">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(v=>`<button data-digit="${v}">${v}</button>`).join('')}</div>
   <p>Nhập hai chữ số, kể cả số 0 ở đầu.</p>`;
   document.querySelectorAll('[data-digit]').forEach(b=>b.onclick=()=>{
    const v=b.dataset.digit;
    if(v==='✓'){if(digits.length===2)check(Number(digits));return}
    if(v==='⌫')digits=digits.slice(0,-1);
    else if(digits.length<2)digits+=v;
    $('#digits').textContent=digits.padEnd(2,'_').split('').join(' ');
   });
  }else{
   const choices=shuffle([id,...shuffle(ids.filter(i=>i!==id)).slice(0,3)]);
   $('#question').innerHTML=`<h2>Hình nào ứng với số này?</h2><strong class="num">${two(id)}</strong>
   <div class="choices">${choices.map(m=>`<button data-choice="${m}">${drawing(m)}</button>`).join('')}</div>`;
   document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>check(Number(b.dataset.choice)));
  }
 }
 function finish(){
  const now=Date.now(), right=total-firstWrong.size;
  let book;
  try{book=JSON.parse(localStorage.getItem(bookKey))||{progress:{},last:'1-0'}}catch{warn()}
  for(const i of cards){
   const good=!missed.has(i);
   const mark=data.marks[i];
   mark.stats=attempt(mark.stats,good,now);
   if(book){book.stats??={};book.stats[i]=attempt(book.stats[i],good,now)}
  }
  if(book)try{localStorage.setItem(bookKey,JSON.stringify(book))}catch{warn()}
  data.history=[{now,cards,right,total,missed:[...missed]},...data.history].slice(0,30);
  save();
  stage.innerHTML=`<article class="quiz">
   <span class="prize">★</span><h2>${missed.size?'Con đã thử lại đến khi nhớ!':'Bông nhớ cả hai chiều!'}</h2>
   <strong class="num">${right}/${total}</strong><p>Câu đúng ngay lần đầu</p>
   <p>${missed.size?'Mẹ cùng con ôn thêm '+[...missed].map(two).join(', ')+' nhé.':'Con nhớ được cả số và hình. Mẹ có thể dò lại trong Sổ số.'}</p>
   <div class="actions">${btn('replay',missed.size?'Ôn chỗ nhầm':'Dò lần nữa') }${btn('continue','Vẽ số tiếp →','go')}</div>
   <p><a href="./">Sổ số và lịch ôn</a></p></article>`;
  $('#replay').onclick=()=>quiz(missed.size?[...missed]:cards);
  $('#continue').onclick=()=>draw((n+1)%100);
 }
 question();
}
function deck(){
 const dialog=$('#deck');
 $('#numbers').innerHTML=ids.map(i=>{
  const mark=data.marks[i],s=mark?.stats;
  const tag=s&&!s.streak?'↻':s?'★':both(i)?'✓':mark?.hands?'½':'';
  return `<button data-number="${i}" class="${tag==='↻'?'miss':tag==='★'?'known':''}">${two(i)}<small>${tag}</small></button>`;
 }).join('');
 dialog.querySelectorAll('[data-number]').forEach(b=>b.onclick=()=>{dialog.close();draw(Number(b.dataset.number))});
 dialog.showModal();
}
function review(){
 const pool=ids.filter(both);
 if(!pool.length)return;
 ++turn;stopVoice();
 const due=shuffle(pool).sort((a,b)=>(data.marks[a].stats?.due||0)-(data.marks[b].stats?.due||0)).slice(0,5);
 stage.innerHTML=`<article class="quiz"><h2>Mẹ dò lại cùng Bông</h2>
 <p>Ưu tiên hình con vừa vẽ, hình con còn nhầm và hình đến ngày ôn. Mỗi hình có hai câu.</p>
 <div class="actions">${btn('back','‹ Về vẽ') }${btn('start','Dò '+due.length+' hình','go')}</div>
 <h3>Những lần gần đây</h3>
 ${data.history.slice(0,6).map(x=>`<p>${new Date(x.now).toLocaleDateString('vi-VN')} · Đúng ngay ${x.right}/${x.total} · ${x.missed.length?'Ôn '+x.missed.map(two).join(', '):'★ '+x.cards.map(two).join(', ')}</p>`).join('')}</article>`;
 $('#back').onclick=()=>draw();$('#start').onclick=()=>quiz(due);
}
await Promise.all([restore(),openDB().then(result=>db=result).catch(warn)]);
$('#review').onclick=review;$('#album').onclick=deck;
window.addEventListener('pagehide',stopVoice);
draw();
