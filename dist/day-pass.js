// One local school day, shared by the garden, the workbook and the 3D city.
const KEY='bong-school-day-v1',RETURN='bong-game-return';
export const today=()=>new Date().toLocaleDateString('sv-SE');
export function day(){
 let saved;
 try{saved=JSON.parse(localStorage.getItem(KEY))}catch{}
 return saved?.date===today()?saved:{date:today(),level:saved?.level||1,coins:saved?.coins||0,words:{},quizzes:{},round:0};
}
export const ready=d=>!!(d.unit&&d.quizzes[d.unit]);
export const unlocked=()=>{const d=day();return ready(d)&&d.round===10&&d.term===true};
export function update(change){
 const d=day();
 const earned=()=>Number(!!d.unit)*3+Number(ready(d))*5+d.round*2+Number(!!d.art)*2;
 const before=earned();
 change(d);
 d.coins+=earned()-before;
 try{localStorage.setItem(KEY,JSON.stringify(d))}
 catch{throw new Error('Máy không lưu được tiến độ. Mẹ kiểm tra dung lượng trình duyệt nhé.')}
 return d;
}
export function credit(id,task){
 return update(d=>{
  if(Number.isInteger(task))d.words[id]=(d.words[id]||0)|(1<<task);
  if(ready(d))return;
  if(task==='quiz'||task==='guided')d.quizzes[id]=true;
  if(task==='guided'||d.words[id]===31){
   if(!d.unit||d.quizzes[id])d.unit=id;
  }
  d.current=d.unit||id;
 });
}
export function rememberGame(){
 try{sessionStorage.setItem(RETURN,location.href)}catch{}
}
export function destination(){
 const site=new URL('./',import.meta.url);
 try{
  const saved=sessionStorage.getItem(RETURN);
  if(saved){
   sessionStorage.removeItem(RETURN);
   const url=new URL(saved);
   if(url.origin===site.origin&&(url.pathname===site.pathname+'city/'||url.pathname===site.pathname+'city/index.html'||([site.pathname,site.pathname+'index.html'].includes(url.pathname)&&url.hash)))return url.href;
  }
 }catch{}
 return new URL('#bay',site).href;
}
export function guard(){
 if(unlocked())return true;
 rememberGame();
 location.replace(new URL('so-vui/daily.html',import.meta.url).href);
 return false;
}
export function progressLink(){
 const d=day();
 return `<div class="cp-links"><a href="so-vui/daily.html">★ ${unlocked()?'Đã mở thế giới hôm nay':!d.unit?'Học trước, chơi sau · Vào Unit':!ready(d)?'Làm bài để mở trò chơi':!d.term?'Ôn học kỳ I · 3 câu':'Siêu trí nhớ · '+d.round+'/10 dãy'} →</a><a href="so-vui/hands.html">✍ Vẽ hai tay 00–99</a><a href="so-vui/art.html">🎨 Xưởng vẽ & chữ</a></div>`;
}
export function studyNote(u){
 const flags=day().words[u.id]||0;
 return `<div class="lesson-panel" id="day-unit"><b>Học trước, chơi sau · <span id="day-count">${flags.toString(2).split('1').length-1}/5</span></b><p>Con nghe và đọc theo 4 từ cùng 1 câu mẫu bên dưới. Sau đó bấm “Chơi và thử sức” để làm bài của Unit này.</p>${progressLink()}</div>`;
}
