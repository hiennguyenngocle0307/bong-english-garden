// Mum as a fairy: she praises, she reminds, and she always lets Bông choose. A game underneath is never closed or reloaded.
import {day,ready,playing,takeBreak,rememberGame,BREAK_MINUTES} from './day-pass.js?v=brush1';
export const fairyArt=new URL('./assets/sky/mom_fairy.webp?v=brush1',import.meta.url).href;
export function nextTask(d=day()){
 return !ready(d)?(d.unit?'ôn 5 câu':'nghe 4 từ và đọc 1 câu'):!d.term?'ôn 3 câu học kỳ':'nhớ '+(10-d.round)+' dãy số';
}
const lines=['Mẹ thấy Bông chơi vui rồi. Giờ mình học một chút nhé!','Học một chút mỗi ngày, Bông sẽ giỏi hơn chính mình hôm qua.','Bông thử tự ngồi vào học nhé. Mẹ tin con làm được!'];
let box;
export function remind(){
 if(playing()||box?.open)return;
 if(!box){
  box=document.createElement('dialog');box.className='mom-fairy-box';box.setAttribute('aria-label','Mẹ tiên nhắc Bông');
  const style=document.createElement('link');style.rel='stylesheet';style.href=new URL('./mom-fairy.css?v=brush1',import.meta.url).href;
  document.head.append(style);document.body.append(box);
  // Escape means "a little more", never a lost game.
  box.addEventListener('cancel',event=>{event.preventDefault();more()});
  box.addEventListener('keydown',event=>event.stopPropagation());
 }
 const d=day(),n=d.breaks||0;
 box.innerHTML=`<img src="${fairyArt}" alt="Mẹ tiên"><div><h2>Bông ơi, mình học nhé!</h2><p>${lines[Math.max(0,n-1)%lines.length]}</p><p><b>Việc tiếp theo · ${nextTask(d)}.</b> Học xong, con được chơi cả ngày.</p>
 <button data-fairy="study">Học cùng Mẹ →</button><button data-fairy="more">Chơi thêm ${BREAK_MINUTES} phút</button><small role="status">${n?'Hôm nay con đã nghỉ chơi '+n+' lần.':''}</small></div>`;
 box.querySelector('[data-fairy=study]').onclick=()=>{rememberGame();location.assign(new URL('so-vui/daily.html',import.meta.url).href)};
 box.querySelector('[data-fairy=more]').onclick=more;
 if(box.showModal)box.showModal();
}
function more(){
 try{takeBreak();box.close()}catch(error){box.querySelector('small').textContent=error.message}
}
