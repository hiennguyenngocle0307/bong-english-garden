// Guided view of the existing 60 units. The passport opens games for the whole day; short breaks are in day-pass.js.
import {day,ready,unlocked,credit,update} from './day-pass.js?v=brush1';

const extraDue=()=>!day().term;
const reviewKey='bong-revisit-v1';
function reviews(){
 try {return JSON.parse(localStorage.getItem(reviewKey))||[]} catch {return []}
}
function mark(id,index,missed){
 const list=reviews().filter(x=>x.id!==id||x.index!==index);
 if(missed)list.push({id,index});
 try{localStorage.setItem(reviewKey,JSON.stringify(list))}catch{}
}
export function chooseUnit(units,d,studied,next){
 return units.find(u=>u.id===(d.unit||d.current||d.mini?.id))||
   (!studied(next.id)?next:units.find(u=>!studied(u.id)))||next;
}
const memory='so-vui/daily.html#numbers';
const bay='#bay';
const wordArt=new Set(['bear','cat','dog','frog']);
function vocabularyArt(item,e){
 const image=wordArt.has(item.en)
  ? `<img width="208" height="208" src="assets/study-world/${item.en}.webp" alt="">`
  : `<span>${e(item.emoji)}</span>`;
 return `<div class="bm-art" aria-hidden="true">${image}</div>`;
}

export function tenMinutes({units,state,mom,nextTopic,escapeHTML:e,completeUnit,play,stopAudio,toast}){
 const main=()=>document.getElementById('main');
 const studied=id=>state.completed.includes(id)||mom.studied(id);
 function unit(){return chooseUnit(units(),day(),studied,nextTopic())}
 const left=(d,u)=>[0,1,2,3,4].filter(i=>!((d.words[u.id]||0)&(1<<i)));
 const row=(label,detail,n,step)=>`<li class="${n===step?'now':n<step?'done':''}"${n===step?' aria-current="step"':''}><i>${n<step?'✓':n}</i><div><b>${label}</b><small>${detail}</small></div></li>`;
 function plan(){
  const d=day(),u=unit(),step=unlocked()?4:ready(d)?3:d.unit?2:1;
  const k=left(d,u)[0]??4;
  const title=step>=3?units().find(a=>a.id===d.unit)?.title||'Bài đã học cùng Mẹ':u.title;
  const msg=step===1?(k===4?'Nghe câu mẫu':'Học từ “'+u.words[k].en+'”'):step===2?'Làm câu '+((d.mini?.q||0)+1)+'/5':step===3&&extraDue()?'Ôn 3 câu học kỳ I':step===3?'Nhớ dãy '+(d.round+1)+'/10':'Đến Vịnh Bí Mật';
  const due=step===1&&!d.mini?.recalled&&!d.words[u.id]&&reviews().some(r=>r.id!==u.id&&units().some(v=>v.id===r.id));
  const to=step===4?bay:step===3?(extraDue()?'term.html#daily':memory):'#today';
  return `<section class="bm-plan study-plan">
   <div class="study-plan-scene" aria-hidden="true"></div>
   <div class="bm-hello"><img class="bm-fairy" src="assets/sky/mom_fairy.webp?v=brush1" alt="Mẹ tiên"><div><small>${step===4?'ĐÃ NHẬN VÉ':'HÔM NAY · KHOẢNG 12 PHÚT'}</small>
   <h2>${step===4?'Con làm được rồi!':e(title)}</h2><p>${step===4?'Bông giúp Sữa tìm 12 món quà nhé.':'Mỗi lần một việc thôi. Con nghỉ lúc nào cũng được.'}</p></div></div>
   <ol>${row('Nghe và đọc cùng Mẹ',step>1?e(title):e(u.words.map(w=>w.en).join(' · '))+' và 1 câu mẫu · 3 phút',1,step)}
   ${row('Ôn lại 5 câu',step>2?'Đã làm xong':'Chọn nghĩa và câu đúng · 3 phút',2,step)}
   ${row(step===3&&extraDue()?'Ôn 3 câu rồi nhớ số':'Tìm hình theo số',d.round+'/10 dãy'+(step===4?'':' · khoảng 4 phút'),3,step)}</ol>
   <a class="bm-main" href="${to}">${due?'Ôn 1 câu hôm trước':msg} →</a></section>`;
 }
 function remind(){
  if(unlocked()||typeof sessionStorage==='undefined'||document.querySelector('dialog[open]'))return;
  const key='bong-plan-shown';
  try{if(sessionStorage.getItem(key)===day().date)return}catch{return}
  const pop=document.getElementById('bm-reminder');
  if(!pop?.showModal)return;
  pop.innerHTML=plan()+'<form method="dialog"><button class="bm-later">Để lát nữa</button></form>';
  pop.querySelector('a').onclick=()=>pop.close();
  pop.showModal();
  try{sessionStorage.setItem(key,day().date)}catch{}
 }
 function paint(){
  stopAudio();
  const d=day(),u=unit(),flags=d.words[u.id]||0;
  if(ready(d)){
   main().innerHTML=`<div class="bm-focus study-focus"><a href="#home">‹ Trang chủ</a>${plan()}</div>`;
   return;
  }
  const mini=d.mini?.id===u.id?d.mini:{id:u.id,q:0,errors:[],recalled:false};
  const save=()=>update(v=>{v.mini=mini;v.current=u.id});
  const past=reviews().find(x=>x.id!==u.id&&units().some(v=>v.id===x.id));
  const recap=past&&!mini.recalled&&!d.unit&&!flags;
  const source=recap?units().find(v=>v.id===past.id):u;
  const step=left(d,u)[0],test=recap||d.unit===u.id;
  const i=recap?past.index:test?mini.q:step;
  const item=i===4?{en:source.example,vi:source.meaning,emoji:source.emoji,audio:source.exampleAudio}:source.words[i];
  const value=test?5+mini.q:5-left(d,u).length;
  const heading=recap?'Ôn 1 câu hôm trước':test?'Ôn tập · Câu '+(i+1)+'/5':i===4?'Câu mẫu · 5/5':'Từ mới · '+(i+1)+'/4';
  const prompt=test?(i===4?source.question:'“'+item.en+'” nghĩa là gì?'):'Chạm để nghe rồi đọc theo Mẹ nhé.';
  const answers=i===4?source.options:source.words.map(w=>w.vi);
  const correct=i===4?source.answer:i;
  const offset=(units().indexOf(source)+i*2+1)%answers.length;
  const order=answers.map((_,j)=>(j+offset)%answers.length);
  main().innerHTML=`<article class="bm-focus study-focus">
   <header><a href="#home">‹ Nghỉ một lát</a><b>${e(source.title)}</b></header>
   <progress max="10" value="${value}" aria-label="Tiến độ bài hôm nay"></progress>
   <section class="bm-card" aria-live="polite"><small>${heading}</small>
   <h2>${e(prompt)}</h2>
   ${!test?`${vocabularyArt(item,e)}<strong lang="en">${e(item.en)}</strong><p>${e(item.vi)}</p>`:''}
   ${test&&i===4?'':'<button id="bm-say" class="bm-listen">▶ Nghe mẫu</button>'}
   ${test?`<div class="bm-answers">${order.map(j=>`<button data-pick="${j}">${e(answers[j])}</button>`).join('')}</div>`:''}
   <p id="bm-hint" role="status"></p>
   <button id="bm-next" class="bm-main" hidden></button>
   </section></article>`;
  window.scrollTo(0,0);
  const get=id=>main().querySelector('#bm-'+id);
  const hint=get('hint'),next=get('next');
  const advance=(text,fn)=>{next.hidden=false;next.textContent=text+' →';next.onclick=()=>{
   if(day().date!==d.date||(day().mini?.q||0)!==(d.mini?.q||0)||ready(day()))return paint();
   try{fn()}catch(err){toast(err.message)}
  }};
  if(get('say'))get('say').onclick=()=>{
   play(item.audio);
   get('say').textContent='↻ Nghe lại';
   if(!test){
    hint.textContent=i===4?'Con thử nói cả câu một lần nhé.':'Con đọc to “'+item.en+'” nhé!';
    advance(left(d,u).length>1?'Con đã đọc xong':d.quizzes[u.id]?'Sang phần nhớ hình':'Bắt đầu ôn tập',()=>{
     save();credit(u.id,i);paint();
    });
   }
  };
  if(!test)return;
  main().querySelectorAll('[data-pick]').forEach(button=>button.onclick=()=>{
   if(day().date!==d.date)return paint();
   if(+button.dataset.pick!==correct){
    button.disabled=true;button.classList.add('bm-retry');
    hint.textContent=i===4?source.explain:'Nhìn hình '+item.emoji+' nhé. “'+item.en+'” là '+item.vi+'. Con chọn lại nào!';
    mark(source.id,i,true);
    if(!recap&&!mini.errors.includes(i)){mini.errors.push(i);try{save()}catch(err){toast(err.message)}}
    return;
   }
   main().querySelectorAll('[data-pick]').forEach(el=>el.disabled=true);
   button.classList.add('bm-ok');
   hint.textContent=i===4?source.explain:item.emoji+'  '+item.en+' · '+item.vi+'. Đúng rồi!';
   advance(recap?'Vào bài hôm nay':i===4?'Xem kết quả':'Câu tiếp theo',()=>{
    if(recap){mark(source.id,i,false);mini.recalled=true;save();paint();return}
    if(i<4){mini.q++;save();paint();return}
    if(ready(day()))return paint();
    credit(u.id,'quiz');completeUnit(u.id,5-mini.errors.length,5);
    main().innerHTML=`<div class="bm-focus study-focus"><section class="bm-card"><div class="study-complete-art" aria-hidden="true"></div><small>ĐÃ XONG · ${e(u.title)}</small><h2>Bông đã hoàn thành 5 câu!</h2>
     <p>${mini.errors.length?'Lần sau mình ôn lại những câu từng nhầm nhé.':'Con nhớ đúng ngay lần đầu!'}</p>
     ${extraDue()?'<p>Con ôn Toán, Tiếng Việt và Tiếng Anh trước khi nhớ số nhé!</p><a class="bm-main" href="term.html#daily">Ôn 3 câu học kỳ I →</a>':'<p>Nhìn số rồi chọn hình theo thứ tự nhé!</p>'}
     ${extraDue()?'<a class="bm-later" href="term.html">Hoặc chọn một đề đầy đủ</a>':`<a class="bm-main" href="${memory}">Nhớ hình cùng Mẹ →</a>`}<a class="bm-later" href="#home">Nghỉ một lát</a></section></div>`;
   });
  });
 }
 return {plan,remind,paint};
}
