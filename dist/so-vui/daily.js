import {day,update,ready,unlocked,destination} from '../day-pass.js';
import {two,pairs} from './lessons.js';
import {hints} from './hints.js';
import {drawing as icon,picture,restore} from './art.js';
const book=document.querySelector('#book');
const units=await fetch('../content.json').then(r=>r.json()).then(data=>data.units).catch(()=>[]);
if(!units.length)book.innerHTML='<section class="sheet"><h2>Chưa tải được bài học</h2><a href="daily.html">Tải lại bài</a></section>';
let completed=[];
try{completed=JSON.parse(localStorage.getItem('bong-garden-v1'))?.completed||[]}catch{}
const suggested=d=>units.find(u=>u.id===d.current)||units.find(u=>!completed.includes(u.id))||units[0];
const step=(n,title,detail,coins,ok,link)=>`<div class="step ${ok?'finished':''}"><span>${ok?'✓':n}</span><div><b>${title}</b><small>${detail}</small></div><strong>+${coins} xu</strong>${ok?'':link}</div>`;
const btn=(id,t)=>`<button id="${id}" class="primary">${t}</button>`;
const on=(id,fn)=>{const el=document.getElementById(id);if(el)el.onclick=fn};
const guides=[
 'Tách số thành từng cặp. Đọc 02 là “không hai”. Nét cong số 2 giống cổ vịt.',
 'Đổi mỗi cặp thành một hình. Với 05, con tưởng tượng một quả táo đỏ, giòn và thơm.',
 'Nối các hình bằng hành động. Với 02 05, con vịt lăn quả táo to bằng cả căn nhà!',
 'Đặt từng hình ở một nơi quen thuộc. Con đi từ cửa nhà đến bàn ăn, rồi đến giường của Sữa.',
 'Che dãy và tự kể lại. Con nhớ hình nào trước? Đổi từng hình về số để kiểm tra.',
 'Dùng lại cách này với bài học. Hãy thử nhớ danh sách đi chợ, rồi đọc lại cho mẹ nghe.'
];
function home(){
 const d=day(),u=suggested(d),open=unlocked(),count=(d.words[u.id]||0).toString(2).split('1').length-1;
 book.innerHTML=`<section class="sheet">
 <div class="note"><img class="face" src="../assets/family-stickers/mom.webp" alt="Mẹ"><div><small>HẸN BÔNG MỖI NGÀY</small>
 <h1>${open?'Thế giới đã mở!':'Học trước, chơi sau'}</h1>
 ${open?'Mình đã hoàn thành cả ba nhiệm vụ. Con được chơi đến hết hôm nay.':'Bông ơi, con học một Unit, làm xong bài của Unit đó rồi giải 10 dãy số để mở thế giới nhé!'}</div></div>
 ${step(1,'Học một Unit',d.unit?'Đã học từ và câu mẫu':u.title+' · '+count+'/5',3,!!d.unit,`<a href="../#lesson/${u.id}">Học ngay →</a>`)}
 ${step(2,'Hoàn thành bài tập',ready(d)?'Đã hoàn thành':d.unit?u.title+' · Trả lời đủ các câu':'Sau phần học từ và câu',5,ready(d),d.unit?`<a href="../#quiz/${u.id}">Làm bài →</a>`:'')}
 ${step(3,'Tìm hình từ dãy số',d.round+'/10 dãy · Cấp '+d.level+'/100',20,open,ready(d)?btn('begin','Luyện ngay'):'')}
 <progress max="12" value="${Number(!!d.unit)+Number(ready(d))+d.round}"></progress>
 ${open?btn('enter','Vào thế giới chơi →'):''}
 <p>Con nhận 2 xu mỗi dãy đúng. Xu sẽ có trong ví ở Đảo của con khi mở Thành phố 3D.</p>
 <a href="hands.html">✍ Vẽ hai tay và dò trí nhớ · 00–99</a><details><summary>Cùng mẹ học cách ghi nhớ</summary><ol>${guides.map(t=>'<li>'+t+'</li>').join('')}</ol><a href="art.html">Thử với tên mình và vẽ một câu chuyện →</a></details>
 </section>`;
 on('begin',start);on('enter',()=>{if(unlocked())location.href=destination();else home()});
}
function shuffle(a){
 const copy=[...a];
 for(let i=copy.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy;
}
function start(){
 const d=day();
 if(!ready(d)||d.round===10)return home();
 // Keep the same prompt across refreshes. Increase the bank as well as the span.
 const bank=Array.from({length:Math.min(100,10+d.level*2)},(_,n)=>n);
 const seq=d.seq||shuffle(bank).slice(0,Math.min(10,1+Math.floor(Math.sqrt(d.level-1))));
 if(!d.seq)update(state=>{state.seq=seq});
 const goal=d.round;
 const cards=shuffle([...seq,...shuffle(bank.filter(n=>!seq.includes(n))).slice(0,Math.min(5,2+Math.floor(d.level/20)))]);
 const frame=html=>{
  book.innerHTML=`<section class="sheet game"><div class="row"><button class="back" id="rest">‹ Nghỉ</button><b>Dãy ${goal+1}/10</b><b>Cấp ${d.level}/100</b></div><progress max="10" value="${goal}"></progress>${html}</section>`;
  on('rest',home);window.scrollTo(0,0);
 };
 const str=seq.map(two).join(' ');
 function learn(){
  frame(`<h2>Nhìn số, tưởng tượng hình</h2><div class="code">${str}</div>
   <div class="note"><img class="face" src="../assets/family-stickers/mom.webp" alt="">${guides[goal%guides.length]}</div>
   <p>Con tự gọi tên từng hình, rồi kể một chuyện theo đúng thứ tự.</p>
   <div class="actions"><button id="show">Xem cách đổi</button>${btn('recall','Con nhớ rồi →')}</div><div id="tips"></div>`);
  on('show',()=>{document.getElementById('tips').innerHTML=seq.map(n=>`<div class="tip"><b>${two(n)}</b>${picture(n)}<div><b>${pairs[n][2]}</b><small>${hints[n]}</small></div></div>`).join('')});
  on('recall',recall);
 }
 function recall(){
  let i=0;
  frame(`<h2>Chọn hình theo thứ tự con nhớ</h2><div id="slots" class="code"></div><div id="say" role="status"></div>
   <div class="tray">${cards.map(n=>`<button data-card="${n}">${icon(n)}<small>${pairs[n][2]}</small></button>`).join('')}</div>
   <button id="again">Xem lại dãy</button>`);
  const slots=()=>document.getElementById('slots').textContent=seq.map((n,j)=>j<i?two(n):'••').join(' ');
  slots();on('again',learn);
  book.querySelectorAll('[data-card]').forEach(button=>button.onclick=()=>{
   const now=day();
   if(!ready(now)||now.date!==d.date||now.round!==goal)return home();
   if(Number(button.dataset.card)!==seq[i]){
    document.getElementById('say').textContent='Con thử nhớ lại hình thứ '+(i+1)+' nhé. Có thể xem lại dãy bất cứ lúc nào.';
    return;
   }
   document.getElementById('say').textContent='';
   button.disabled=true;i++;slots();
   if(i!==seq.length)return;
   update(s=>{s.round++;s.level=Math.min(100,s.level+1);delete s.seq});
   frame(`<h1>+2 xu đảo!</h1><p>Con đã nhớ đúng thứ tự ${seq.length} hình.</p>
    <div class="code">${str}</div><div class="tray">${seq.map(n=>`<div>${icon(n)}<b>${two(n)}</b></div>`).join('')}</div>
    ${btn('next',goal===9?'Nhận vé vào thế giới →':'Dãy tiếp theo →')}`);
   on('next',goal===9?home:start);
  });
 }
 learn();
}
await restore();if(units.length)home();
window.addEventListener('pageshow',e=>{if(e.persisted&&units.length)home()});
window.addEventListener('storage',e=>{if(units.length&&e.key==='bong-school-day-v1')home()});
