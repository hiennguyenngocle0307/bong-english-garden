import {lessons,runs,columns,titles,pairs,two,attempt} from './lessons.js';
import {hints} from './hints.js';
import {drawing as icon,picture,setPDF,restore,ready} from './art.js';
import {speakAs,stopVoice} from '../family-voice.js';

const root=document.getElementById('book'),alertBox=document.getElementById('alert');
const key='bong-number-book-v1';
let data={progress:{},stats:{},last:'1-0'}, storageWarning=false;
try{Object.assign(data,JSON.parse(localStorage.getItem(key)))}catch{storageWarning=true}
function save(){
 try{localStorage.setItem(key,JSON.stringify(data))}catch{storageWarning=true}
 if(storageWarning)alertBox.textContent='Trình duyệt chưa lưu được. Con vẫn có thể chơi trong lượt này.';
}
const all=lessons.flatMap(l=>l.parts).concat(runs);
const get=k=>all.find(p=>p.key===k);
const state=p=>data.progress[p.key]||{at:0,retry:[],right:0};
const done=p=>state(p).at===p.items.length&&!state(p).retry.length;
const nextPart=()=>all.find(p=>!done(p));
const replay=p=>({...p,key:'again-'+p.key,original:p.key});
const resume=()=>{
 const p=get(data.last);
 return p&&(!done(p)||data.progress[replay(p).key]&&!done(replay(p)))?p:nextPart();
};
const ids=pairs.map((_,i)=>i);
const due=()=>ids.filter(i=>data.stats[i]?.due<=Date.now()).sort((a,b)=>data.stats[a].due-data.stats[b].due);
const b=(go,text,style='')=>`<button type="button" class="${style}" data-go="${go}">${text}</button>`;
const face=(who='mom')=>`<img class="face" src="../assets/family-stickers/${who}.webp" alt="">`;
const note=(text,who)=>`<div class="note">${face(who)}<div>${text}</div></div>`;
const meter=(n,total)=>`<progress max="${total}" value="${n}" aria-label="${n} trên ${total}"></progress>`;
const back=(to='home',label='Sổ số')=>b(to,'‹ '+label,'back');
const deck=(n)=>`<div class="collect">${icon(n)}<strong>${two(n)}</strong><span>${pairs[n][2]}</span></div>`;
const series=['Làm quen','Nhớ hai chiều','Ghép nhóm lớn'];
const partTitle=p=>p.kind==='run'?'Luyện dãy · Trang '+(p.p-1):'Bài '+Number(p.key.split('-')[0])+' · '+titles[p.kind];
const reviewPart=()=>data.review&&{kind:'review',key:'review',items:data.review};
let part, challenge, timer, chain;
function show(html,section='home',reset=true){
 stopVoice();
 if(!storageWarning)alertBox.textContent='';
 document.querySelectorAll('nav button').forEach(el=>el.classList.toggle('active',el.dataset.go===section));
 root.innerHTML=html;
 if(reset)window.scrollTo(0,0);
}
function notice(text){
 clearTimeout(timer);alertBox.textContent=text;
 timer=setTimeout(()=>{if(!storageWarning)alertBox.textContent=''},5500);
}
function home(){
 part=null;
 const p=resume(),count=lessons.filter(l=>l.parts.every(done)).length;
 const banner=`<div class="hero"><div><span class="pill">✦ SIÊU TRÍ NHỚ CỦA BÔNG</span>
 <h1>Sổ vui học bộ số</h1><p>Biến 100 cặp số thành tranh. Mỗi lần, mình khám phá 5 thẻ và kể một chuyện nhỏ.</p>
 ${p?b('play:'+p.key,(data.progress[p.key]?'Tiếp tục':'Bắt đầu')+' · '+partTitle(p)+' →','primary'):b('mom','Cùng mẹ ôn lại →','primary')}
 </div><aside aria-hidden="true">${deck(5)}${deck(2)}${deck(13)}</aside></div>`;
 show(banner+`<div class="row heading"><h2>Hành trình 15 bài</h2><b>${count}/15 bài đã xong</b></div>
 ${due().length?b('due','Ôn cùng mẹ · '+due().length+' cặp đến hẹn →','gold'):''}
 ${series.map((label,j)=>`<section><h3>${j+1}. ${label}</h3><div class="tiles">${lessons.slice(j*5,j*5+5).map(l=>{
  const n=l.parts.filter(done).length,star=n===l.parts.length;
  return b('lesson:'+l.id,`<small>BÀI ${l.id} ${star?'★':''}</small>${icon([2,34,50,65,98,13,26,42,60,86,17,99,22,68,93][l.id-1])}<strong>${l.span}</strong>${meter(n,l.parts.length)}<small>${n}/${l.parts.length} chặng</small>`,'tile color'+(l.id%5)+(l.parts.includes(p)?' current':''));
 }).join('')}</div></section>`).join('')}
 <div class="row tail">${b('practice','Luyện 9 trang dãy số →','primary') }${b('mom','Góc mẹ · Tranh sách & dò bài','plain')}</div>`);
}
function link(p){
 if(done(p)&&data.progress[replay(p).key]&&!done(replay(p)))p=replay(p);
 const s=state(p),text=done(p)?'Ôn lại':s.at||s.retry.length?'Tiếp tục':'Bắt đầu';
 return b('play:'+(p.original||p.key),`<span><strong>${titles[p.kind]}</strong><small>${p.p?'Trang '+(p.p-1)+' · ':''}${s.at}/${p.items.length} thẻ${s.retry.length?' · ôn '+s.retry.length+' thẻ':''}</small>${meter(s.at,p.items.length)}</span><b>${text} ›</b>`,'part'+(done(p)?' finished':''));
}
function lesson(id){
 const l=lessons[id-1];part=null;
 const guide=id<=5?'Con dùng ngón tay vẽ theo số, tìm hình rồi che số lại. Mẹ sẽ đợi con tự nhớ.':id<=10?'Bông thử gọi tên hình trước khi lật thẻ. Đến lượt mẹ, con đố mẹ nhé!':id===15?'Cả nhà bốc thăm xem ai nhớ được hai chiều. Nghỉ sau mỗi nhóm năm thẻ nhé.':'Con nhớ theo cụm nhỏ rồi thử ghép các cụm với nhau. Con có thể chỉ vào hình để kể.';
 show(`<section class="sheet">${back()}<h1>Bài ${id} · ${l.span}</h1>${note(guide)}
 <div class="parts">${l.parts.map(link).join('')}</div>
 ${l.parts.at(-1).kind==='extra'?'<p>Giữ nguyên dãy trong sách. Mình luyện thêm số '+two(l.parts.at(-1).items[0])+' vì dãy tìm hình thiếu số này.</p>':''}
 <div class="row">${b('test:'+id,'Mẹ dò 5 cặp','gold') }${id<15?b('lesson:'+(id+1),'Bài tiếp theo →'):b('practice','Luyện dãy →')}</div></section>`);
}
function practice(){
 part=null;
 show(`<section class="sheet">${back()}<h1>Thử tài nhớ dãy</h1>
 ${note('Một dòng trong sách có 20 cặp số. Mình chơi từng nhóm 5 cặp từ trái sang phải. Đọc số, tìm hình, rồi kể một chuyện thật ngộ nhé!','sua')}
 <div class="parts">${runs.map(link).join('')}</div></section>`,'practice');
}
function mom(){
 part=null;
 const d=due(),tried=Object.keys(data.stats).length;
 const remembered=ids.filter(i=>data.stats[i]?.streak>0).length;
 show(`<section class="sheet">${back()}<h1>Góc mẹ</h1>
 ${note('Mẹ cho Bông 5 giây tự nghĩ, rồi hỏi “Con thấy nét nào giống hình này?”. Nếu con quên, mẹ làm mẫu và quay lại sau vài thẻ.')}
 <div class="row"><b>${tried}/100 đã thử</b><b>${remembered} cặp vừa tự nhớ</b><b>${d.length} cần ôn</b></div>
 <p>Chỉ tính lượt trả lời, không tính lật thẻ. Câu nhầm được hỏi lại. Khi con tự nhớ, lịch ôn giãn dần sau 1, 3, 7, 14 rồi 30 ngày.</p>
 <div class="row">${d.length?b('due','Ôn '+Math.min(d.length,5)+' cặp đến hẹn','gold'):''}${data.review&&!done(reviewPart())?b('play:review','Tiếp tục dò bài','primary'):''}
 <select aria-label="Phạm vi mẹ dò" id="scope">${[1,2,3,4,5,11,12,15].map(i=>`<option value="${i}">${lessons[i-1].span}</option>`).join('')}</select>${b('sample','Dò 5 cặp','primary')}</div>
 <h2>Tranh trong sách</h2>
 <p>${ready()?'Đã có 100 tranh để xem khi lật thẻ.':'Chọn gói Bong-100-hinh.zip hoặc bản “2. SỔ VUI HỌC BỘ SỐ.pdf” 75 trang để hiện 100 tranh gốc khi học và xem đáp án.'} Chỉ lưu tranh trên trình duyệt này. File không gửi lên mạng. Số trang theo số in trong sách.</p>
 ${ready()?b('remove','Bỏ bản tranh đã lưu trên máy'):`<label class="file">Chọn PDF hoặc ZIP của mẹ<input type="file" accept="application/pdf,.pdf,application/zip,.zip" id="pdf"></label>`}
 <h2>Tra 100 cặp số</h2><p>Chạm vào thẻ để xem gợi ý và kết quả. Màu vàng là cặp đến hẹn ôn.</p>
 <div class="atlas">${ids.map(n=>b('card:'+n,deck(n),d.includes(n)?'due':data.stats[n]?'finished':'')).join('')}</div></section>`,'mom');
 const input=document.getElementById('pdf');
 if(input)input.onchange=()=>{if(input.files[0])updateArt(input.files[0])};
}
async function updateArt(file){
 try{
  await setPDF(file);
  if(!part)mom();
  notice(file?'Đã mở 100 tranh từ sách của mẹ.':'Đã bỏ bản tranh lưu trên trình duyệt.');
 }catch(error){notice(error.message||'Chưa lưu được tranh. Mẹ kiểm tra dung lượng trên máy nhé.')}
}
function card(n){
 const s=data.stats[n];
 show(`<section class="sheet">${back('mom','Góc mẹ')}${reveal(n)}
 <p>${s?'Tự nhớ '+s.correct+' lần · Cần giúp '+s.missed+' lần · Ôn '+new Date(s.due).toLocaleDateString('vi-VN'):'Chưa dò cặp này.'}</p>
 <div class="row">${b('card:'+((n+99)%100),'← Trước') }${b('card:'+((n+1)%100),'Thẻ sau →','primary')}</div></section>`,'mom');
}
function reveal(n){
 return `<div class="pair"><strong>${two(n)}</strong>${picture(n)}<div>${pairs[n][2]}<small lang="en">${pairs[n][1]}</small></div></div>
 ${note(hints[n])}<a class="draw-this" href="hands.html?n=${two(n)}">Vẽ ${two(n)} bằng hai tay →</a><div class="sounds">${b('vi:'+n,'▷ Nghe mẹ') }${b('en:'+n,'▷ Tiếng Anh')}</div>`;
}
function shuffle(list){
 const copy=[...list];
 for(let i=copy.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [copy[i],copy[j]]=[copy[j],copy[i]];
 }
 return copy;
}
function sample(pool){
 data.review=shuffle(pool).slice(0,5);
 delete data.progress.review;
 play('review');
}
function play(k){
 part=k==='review'?reviewPart():get(k);
 if(!part)return home();
 if(k!=='review')data.last=k;
 if(done(part)){
  part=replay(part);
  if(done(part))delete data.progress[part.key];
 }
 save(); ask();
}
function info(){
 const s=state(part),k=part.original||part.key;
 const lessonId=Number(k.split('-')[0]);
 const parent=k==='review'?['mom','Góc mẹ']:lessonId?['lesson:'+lessonId,'Bài '+lessonId]:['practice','Luyện dãy'];
 const section=k==='review'?'mom':lessonId?'home':'practice';
 const caption=k==='review'?'Mẹ dò bài':partTitle({...part,key:k});
 const row=part.kind==='run'?' · Dòng '+(Math.floor(Math.max(0,s.at-(s.retry.length?1:0))/20)+1):'';
 return {s,k,lessonId,parent,section,caption,row};
}
function frame(content){
 const {s,parent,section,caption,row}=info();
 const progress=s.retry.length&&s.at===part.items.length?'Ôn lại':s.at+'/'+part.items.length;
 show(`<section class="sheet game"><div class="row">${back(...parent)}<b>${caption}</b><span>${progress}</span></div>
 ${meter(s.at,part.items.length)}
 <small>${part.p?'Trang '+(part.p-1)+row+' · ':''}${s.retry.length?'Còn '+s.retry.length+' thẻ cần thử lại':'Mỗi lượt tối đa 5 thẻ'}</small>
 ${content}</section>`,section);
}
function ask(){
 const {s,lessonId}=info();
 const retry=s.retry.length>0&&(s.at===part.items.length||s.at%5===0);
 const i=retry?s.retry[0]:s.at,n=part.items[i];
 const kind=part.kind;
 challenge={i,n,retry,answer:'',locked:false};
 let body='';
 if(kind==='study'){
  const first=lessonId<=5;
  body=`<h2>${first?'Con thấy số này giống hình gì?':'Con còn nhớ hình này không?'}</h2>
  ${b('flip',`<span class="number">${two(n)}</span><b>Chạm để lật thẻ ↻</b>`,'flip')}`;
 }else if(kind==='grid'){
  body=`<h2>${pairs[n][2]} ứng với số nào?</h2>
  <div class="clue">${icon(n)}</div><div class="row grid">${columns(part.p,i).map(m=>b('pick:'+m,two(m))).join('')}</div>`;
 }else if(kind==='write'){
  body=`<h2>Con viết hai chữ số nhé!</h2>
   <div class="row write"><div>${icon(n)}<b>${pairs[n][2]}</b></div>
   <div><output id="answer" aria-label="Số con viết">_ _</output>
   <div class="pad">${[1,2,3,4,5,6,7,8,9].map(v=>b('digit:'+v,v)).join('')}${b('erase','⌫') }${b('digit:0',0) }${b('check','✓','primary')}</div></div></div>
   <p>Nhớ cả số 0 ở đầu. Bấm ✓ để kiểm tra.</p>`;
 }else if(kind==='review'){
  const pictureFirst=i%2===1;
  body=`<h2>${pictureFirst?'Hình này mang số nào?':'Con kể cho mẹ hình nào nhé?'}</h2>
  <div class="clue">${pictureFirst?icon(n):'<span class="number">'+two(n)+'</span>'}</div>
  ${b('flip','Con nói xong rồi · Mở đáp án','primary')}`;
 }else{
  const pool=lessonId?lessons[lessonId-1].cards:part.items.slice(i-i%5,i-i%5+5);
  const others=shuffle([...new Set([...shuffle(pool),...shuffle(ids)])].filter(m=>m!==n).slice(0,3));
  const options=shuffle([n,...others]);
  body=`<h2>Số này gợi con nhớ đến hình nào?</h2>
   ${kind==='run'?`<div class="strip">${pool.map((v,j)=>`<span class="${i%5===j?'now':''}">${two(v)}</span>`).join('')}</div>`:`<span class="number">${two(n)}</span>`}
   <div class="options">${options.map(m=>b('pick:'+m,icon(m)+'<b>'+pairs[m][2]+'</b>')).join('')}</div>`;
 }
 if(!['study','review'].includes(kind))body+=b('help','Con cần mẹ gợi ý','subtle');
 frame(body);
}
function flip(){
 const {n}=challenge;
 frame(reveal(n)+(part.kind==='study'?b('learn','Con nhớ rồi →','primary'):`<p>Mẹ đánh dấu câu Bông vừa trả lời nhé.</p><div class="row">${b('help','Cần mẹ giúp') }${b('pick:'+n,'Con tự nhớ','primary')}</div>`));
}
function answer(value){
 if(challenge.locked)return;
 challenge.locked=true;
 const {s}=info(),{n,i,retry}=challenge;
 const learn=part.kind==='study',ok=value===n;
 if(retry)s.retry.shift();else s.at++;
 if(!ok)s.retry.push(i);
 if(!learn){
  if(ok&&!retry)s.right++;
  data.stats[n]=attempt(data.stats[n],ok,Date.now());
 }
 data.progress[part.key]=s;save();
 if(learn)return advance();
 const said=value==null?'':`<p>Con chọn ${two(value)} · ${pairs[value][2]}. Mình xem lại cặp cần tìm nhé.</p>`;
 frame(`<h2>${ok?retry?'Con vừa tự nhớ lại rồi!':'Đúng rồi, Bông ơi!':'Cùng mẹ nhìn lại nhé'}</h2>${ok?'':said}
 ${reveal(n)}${b('advance',ok?'Tiếp tục →':'Thử lại sau →','primary')}`);
}
function advance(){
 const {s,section,lessonId,k,caption,parent}=info();
 if((s.at%5!==0&&s.at<part.items.length)||s.retry.length)return ask();
 const complete=done(part);
 const group=part.items.slice(Math.floor((s.at-1)/5)*5,s.at);
 const next=complete&&k!=='review'?all[all.indexOf(get(k))+1]:null;
 const doneText=complete?'Xong chặng rồi!':'Mình đã đi thêm '+group.length+' thẻ!';
 chain={group};
 const mission=group.length===5?`<div class="story">${group.map(deck).join('')}</div>
 ${note('Bông thử tưởng tượng “'+pairs[group[0]][2]+' gặp '+pairs[group[1]][2]+'…” Rồi chuyện gì xảy ra với ba hình còn lại? Con kể cho Sữa nghe nhé.','sua')}
 <div id="curtain">${b('hide','Che tranh để kể lại','plain') } ${b('chain','Thử nhớ thứ tự','gold')}</div><div id="sequence" aria-live="polite"></div>`:'';
 show(`<section class="sheet game">${back(...parent)}<h1>${doneText}</h1><b>${caption} · ${s.at}/${part.items.length}</b>
 ${part.kind!=='study'?'<p>Con tự nhớ ngay '+s.right+'/'+s.at+' cặp trong chặng này.</p>':''}
 ${mission}<div class="row">${b(parent[0],'Nghỉ ở đây') }
 ${!complete?b('continue','Tiếp 5 thẻ →','primary'):next?b('play:'+next.key,partTitle(next)+' →','primary'):b('mom','Xem cùng mẹ →','primary')}</div>
 ${complete&&lessonId?b('test:'+lessonId,'Dò lại với mẹ','subtle'):''}</section>`,section);
}
function recall(choice){
 const {group}=chain;
 const game=document.getElementById('sequence');
 if(choice===undefined){
  chain.at=0;
  chain.order=shuffle(group);
  if(chain.order.every((n,i)=>n===group[i]))chain.order.push(chain.order.shift());
  root.querySelector('.story').hidden=true;
  root.querySelector('.story + .note').hidden=true;
  root.querySelector('#curtain').hidden=true;
  chain.used=[];
 }
 const wrong=choice!==undefined&&chain.order[choice]!==group[chain.at];
 if(choice!==undefined&&!wrong){chain.at++;chain.used.push(choice)}
 if(chain.at===group.length){
  game.innerHTML='<h2>Con đã ghép lại cả dãy!</h2>'+b('chain','Chơi lại','gold');
  root.querySelector('.story').classList.remove('covered');
  root.querySelector('.story').hidden=false;
  return;
 }
 game.innerHTML=`<h2>Nhớ lại thứ tự 5 hình</h2>
  <p>${wrong?'Thử nhớ lại câu chuyện nhé. ':''}Hình thứ ${chain.at+1} là gì?</p>
  <div class="story">${chain.order.map((m,j)=>chain.used.includes(j)?'<span class="collect">✓</span>':b('tile:'+j,icon(m)+'<small>'+pairs[m][2]+'</small>','collect')).join('')}</div>
  ${b('peek','Xem lại dãy','subtle')}`;
}
function digit(id){
 if(part?.kind!=='write'||!document.getElementById('answer'))return;
 if(id==='check'){
  if(challenge.answer.length<2)return notice('Con điền đủ hai chữ số nhé.');
  return answer(Number(challenge.answer));
 }
 challenge.answer=id==='erase'?challenge.answer.slice(0,-1):(challenge.answer+id).slice(0,2);
 document.getElementById('answer').textContent=challenge.answer.padEnd(2,'_').split('').join(' ');
}
document.addEventListener('keydown',e=>{
 if(!document.getElementById('answer')||e.altKey||e.ctrlKey||e.metaKey)return;
 if(/^\d$/.test(e.key))digit(e.key);
 else if(e.key==='Backspace')digit('erase');
 else if(e.key==='Enter'){e.preventDefault();digit('check')}
});
document.addEventListener('click',async e=>{
 const action=e.target.closest('[data-go]')?.dataset.go;
 if(!action)return;
 const [cmd,arg]=action.split(':'),n=Number(arg);
 switch(cmd){
  case 'home':return home();
  case 'mom':return mom();
  case 'practice':return practice();
  case 'lesson':return lesson(n);
  case 'card':return card(n);
  case 'play':return play(arg);
  case 'continue':return ask();
  case 'flip':return flip();
  case 'learn':return answer(challenge.n);
  case 'pick':return answer(n);
  case 'help':return answer(null);
  case 'advance':return advance();
  case 'digit':return digit(arg);
  case 'erase':case 'check':return digit(cmd);
  case 'due':return sample(due().slice(0,5));
  case 'sample':return sample(lessons[document.getElementById('scope').value-1].cards);
  case 'test':return sample(lessons[n-1].cards);
  case 'remove':return updateArt(null);
  case 'chain':return recall();
  case 'tile':return recall(n);
  case 'peek':return advance();
  case 'hide':{
   const hidden=root.querySelector('.story').classList.toggle('covered');
   root.querySelector('#curtain').innerHTML=b('hide',hidden?'Xem lại tranh':'Che tranh để kể lại','plain');
   return;
  }
  case 'vi':case 'en':{
   const text=cmd==='vi'?(n<10?'Không, '+n:String(n))+'. '+pairs[n][2]+'. '+hints[n]:pairs[n][1];
   if(!await speakAs(text,{lang:cmd,role:'mom'}))notice(cmd==='vi'?'Máy chưa có giọng nữ tiếng Việt. Mẹ đọc câu dưới tranh cho Bông nhé.':'Máy chưa có giọng tiếng Anh.');
  }
 }
});
window.addEventListener('pagehide',stopVoice);
await restore();
home();
