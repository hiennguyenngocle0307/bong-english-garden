import {day,update,ready,unlocked,destination,takeBreak,BREAK_MINUTES} from '../day-pass.js?v=brush1';
import {two,pairs} from './lessons.js';
import {hints} from './hints.js';
import {drawing as icon,picture,restore} from './art.js';
const book=document.querySelector('#book');
const btn=(id,t)=>`<button id="${id}" class="primary">${t}</button>`;
const on=(id,fn)=>{const el=document.getElementById(id);if(el)el.onclick=fn};
function guide(seq){
 const first=pairs[seq[0]][2];
 if(seq.length===1)return `${two(seq[0])} là ${first}. Con đọc số, nhắm mắt và tưởng tượng ${first} nhé!`;
 if(seq.length===2)return `Tưởng tượng ${first} nhảy qua ${pairs[seq[1]][2]}. Con kể lại theo đúng thứ tự nhé!`;
 return `Con bắt đầu với hình ${first}. Cứ hai hình, con ghép thành một chuyện vui, rồi kể từ đầu nhé!`;
}
function home(){
 const d=day(),open=unlocked();
 book.innerHTML=`<section class="sheet">
 <div class="note"><img class="face fairy" src="../assets/sky/mom_fairy.webp?v=brush1" alt="Mẹ tiên"><div><small>HÔM NAY · KHOẢNG 10 PHÚT</small>
 <h1>${open?'Con đã có vé!':ready(d)&&!d.term?'Ôn học kỳ I cùng Mẹ':ready(d)?'Chỉ còn phần nhớ hình':'Bông ơi, học trước chơi sau nhé!'}</h1>
 ${open?'Bông muốn đến đâu nào?':ready(d)&&!d.term?'Con sửa xong một phiếu hoặc trả lời 3 câu Toán, Tiếng Việt và Tiếng Anh nhé.':ready(d)?'Con đã học xong. Mình nhìn số rồi tìm hình theo thứ tự nhé!':'Trước khi chơi, mình nghe 4 từ, đọc 1 câu và ôn 5 câu hỏi. Sau đó con ôn 3 câu học kỳ và nhớ 10 dãy số nhé.'}</div></div>
 <progress max="13" value="${Number(!!d.term)+Number(!!d.unit)+Number(ready(d))+d.round}"></progress>
 ${open?btn('enter','Vào thế giới chơi →'):ready(d)&&!d.term?btn('term','Ôn nhanh 3 câu →'):ready(d)?btn('begin','Nhớ dãy '+(d.round+1)+'/10 →'):btn('lesson',d.unit?'Ôn 5 câu →':'Vào bài hôm nay →')}
 <p>${open?'Mẹ tự hào về con! Hôm nay con được chơi thoải mái.':'Học xong, con được chơi cả ngày. Bài đã học vẫn còn trong vườn.'}</p>
 ${open?'':`<button id="rest-first" class="rest-first">Con hơi mệt, cho con chơi ${BREAK_MINUTES} phút</button><p id="rest-note" role="status"></p>`}
 </section>`;
 on('lesson',()=>location.replace('../#today'));
 on('term',()=>location.replace('../term.html#daily'));
 on('rest-first',()=>{try{takeBreak();location.replace(destination())}catch(error){document.getElementById('rest-note').textContent=error.message}});
 on('begin',start);on('enter',()=>{if(unlocked())location.replace(destination());else home()});
}
function shuffle(a){
 const copy=[...a];
 for(let i=copy.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy;
}
function start(){
 const d=day();
 if(!ready(d)||!d.term||d.round===10)return home();
 // Keep the same prompt across refreshes. Increase the bank as well as the span.
 const bank=Array.from({length:Math.min(100,10+d.level*2)},(_,n)=>n);
 const seq=d.seq||shuffle(bank).slice(0,Math.min(10,1+Math.floor(Math.sqrt(d.level-1))));
 if(!d.seq)update(state=>{state.seq=seq});
 const goal=d.round;
 const cards=shuffle([...seq,...shuffle(bank.filter(n=>!seq.includes(n))).slice(0,Math.min(5,2+Math.floor(d.level/20)))]);
 const frame=html=>{
  book.innerHTML=`<section class="sheet game"><div class="row"><button class="back" id="rest">‹ Nghỉ</button><b>Dãy ${goal+1}/10</b><b>Cấp ${d.level}/100</b></div><progress max="10" value="${goal}"></progress>${html}</section>`;
  on('rest',()=>location.replace('../#home'));window.scrollTo(0,0);
 };
 const str=seq.map(two).join(' ');
 function learn(){
  frame(`<h2>Nhìn số, tưởng tượng hình</h2><div class="code">${str}</div>
   <div class="note"><img class="face" src="../assets/family-stickers/mom.webp" alt="">${guide(seq)}</div>
   <p>Đọc từ trái sang phải. Con nhớ hình nào hiện ra trước nhé!</p>
   <div class="actions"><button id="show">Xem cách đổi</button>${btn('recall','Con nhớ rồi →')}</div><div id="tips"></div>`);
  on('show',()=>{document.getElementById('tips').innerHTML=seq.map(n=>`<div class="tip"><b>${two(n)}</b>${picture(n)}<div><b>${pairs[n][2]}</b><small>${hints[n]}</small></div></div>`).join('')});
  if(d.level<=3){
   document.getElementById('show').click();
   document.getElementById('show').hidden=true;
  }
  on('recall',recall);
 }
 function recall(){
  let i=day().seqIndex||0;
  frame(`<h2>Chọn hình theo thứ tự con nhớ</h2><div id="slots" class="code"></div><div id="say" role="status"></div>
   <div class="tray">${cards.map(n=>`<button data-card="${n}">${icon(n)}<small>${pairs[n][2]}</small></button>`).join('')}</div>
   <button id="again">Xem lại dãy</button>`);
  const slots=()=>document.getElementById('slots').textContent=seq.map((n,j)=>j<i?two(n):'••').join(' ');
  slots();
  book.querySelectorAll('[data-card]').forEach(b=>b.disabled=seq.slice(0,i).includes(+b.dataset.card));
  on('again',()=>{update(s=>{s.seqIndex=0});learn()});
  book.querySelectorAll('[data-card]').forEach(button=>button.onclick=()=>{
   const now=day();
   if(!ready(now)||now.date!==d.date||now.round!==goal||(now.seqIndex||0)!==i)return home();
   if(Number(button.dataset.card)!==seq[i]){
    document.getElementById('say').textContent='Hình thứ '+(i+1)+' là '+pairs[seq[i]][2]+'. Con thử lại nhé!';
    return;
   }
   document.getElementById('say').textContent='';
   button.disabled=true;i++;slots();
   if(i!==seq.length){update(s=>{s.seqIndex=i});return}
   update(s=>{s.round++;s.level=Math.min(100,s.level+1);delete s.seq;delete s.seqIndex});
   frame(`<h1>+2 xu đảo!</h1><p>Con đã nhớ đúng thứ tự ${seq.length} hình.</p>
    <div class="code">${str}</div><div class="tray">${seq.map(n=>`<div>${icon(n)}<b>${two(n)}</b></div>`).join('')}</div>
    ${btn('next',goal===9?'Mở cửa vào thế giới →':'Dãy tiếp theo →')}`);
   on('next',goal===9?()=>location.replace(destination()):start);
  });
 }
 if(d.seqIndex)recall();else learn();
}
await restore();
if(location.hash==='#numbers'&&ready(day())&&day().term&&!unlocked())start();else home()
window.addEventListener('pageshow',e=>{if(e.persisted)home()});
window.addEventListener('storage',e=>{if(e.key==='bong-school-day-v1')home()});
