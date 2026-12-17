import {subjects,papers} from './term-bank.js';
import {day,today,update,unlocked,destination} from './day-pass.js';
const offline=false;
const el=document.getElementById('sheet'),$=q=>el.querySelector(q);
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const linkHome=offline?'#': './#home';
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('bong-hk1-'+k))??f}catch{return f}};
function store(k,value){
 try{localStorage.setItem('bong-hk1-'+k,JSON.stringify(value));return true}
 catch{document.getElementById('warning').hidden=false;return false}
}
const extra=read('custom',[]);
const all=()=>papers.concat(extra);
function quickReview(date,stamp){
 return {s:'d',id:'day'+date,title:'Vé khám phá · 3 câu',questions:['m','v','e'].map((s,i)=>{
 const bank=papers.filter(p=>p.s===s).flatMap(p=>p.questions.filter(x=>!x.write&&!x.dict&&(s!=='v'?!(p.text&&x.opts):x.prompt.startsWith('Từ nào'))));
 // Keep only standalone prompts in the three-question review.
 const cards=bank.filter(x=>s!=='v'||x.opts.includes(x.key));
 return cards[(stamp*7+i)%cards.length];
})};
}
function speak(text,lang){
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){alert('Máy chưa có giọng đọc. Con nhờ Mẹ đọc nhé.');return}
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=.81;speechSynthesis.speak(u);
}
function header(back,title,tag){
 return `<header><a href="${back}">‹ ${back===linkHome?'Trang chủ':'Chọn đề'}</a><strong>${esc(title)}</strong><span>${esc(tag)}</span></header>`;
}
function go(hash){if(location.hash===hash)render();else location.hash=hash}
function menu(s){
 if(!Object.hasOwn(subjects,s))s=read('subject','m');
 const list=all().filter(x=>x.s===s);
 const rows=list.map((p,j)=>{
  const st=read(p.id,{}),n=p.questions.length;
  const count=Object.keys(st.ok||{}).length;
  return `<a class="paper" href="#${p.id}"><i>${String(j+1).padStart(2,'0')}</i><div><b>${esc(p.title)}</b><small>${st.finished?'Đã ôn ✓':st.mode?'Tiếp tục · '+Object.keys(st.a||{}).length+'/'+n+' đã điền':n+' câu'}${p.id.startsWith('x')?' · Mẹ thêm':''}</small><progress max="${n}" value="${count}"></progress></div>›</a>`
 }).join('');
 const done=day().term===true;
 el.innerHTML=`${header(linkHome,'Phiếu ôn học kỳ I','Lớp 2')}
 <section class="hero"><div><small>CHÂN TRỜI SÁNG TẠO · LỚP 2</small><h1>Hôm nay Bông ôn gì?</h1><p>${done?'Con đã ôn đủ hôm nay. Mình có thể luyện thêm.':'Hoàn thành 3 câu hoặc sửa xong một phiếu để ghi nhận lượt ôn hôm nay.'}</p>
 <a class="go" href="${done&&!offline?'./#today':'#daily'}">${done&&!offline?'Xem vé hôm nay':'Ôn nhanh 3 môn'} →</a></div><div class="art"></div></section>
 <nav>${Object.entries(subjects).map(([k,v])=>`<a class="${k===s?'active':''}" href="#list-${k}">${v}</a>`).join('')}</nav>
 <section class="list">${rows}</section>
 <details><summary>Mẹ thêm phiếu hoặc tải đề mẫu</summary><p>Chọn một tệp JSON theo mẫu. Mỗi lần thêm tạo một phiếu mới trên máy này, không ghi đè bài cũ.</p><button id="sample">Tải mẫu</button> <label>Thêm đề <input type="file" accept=".json,application/json" id="file"></label><p id="note" role="status"></p></details>
 <details><summary>Nguồn và cách chấm</summary><p>34 phiếu phỏng theo bảng ôn HKI gia đình tổng hợp từ Lời Giải Hay, VietJack, VnDoc và Đề Thi Hay. Các đoạn đọc là lời kể lại theo tóm tắt. Đã chọn lọc, bổ sung dữ kiện và thay câu thiếu hình. Giọng máy dùng để luyện nghe. Phần tự viết dành cho Mẹ đọc, không tính điểm tự động.</p><a href="https://dethihay.net/16-de-thi-va-dap-an-tieng-viet-lop-2-cuoi-ki-1-sach-chan-troi-sang-tao-1320/" target="_blank" rel="noopener">Tài liệu Tiếng Việt tham khảo</a></details>`;
 $('#sample').onclick=()=>{
  const a=document.createElement('a');a.download='mau-de-lop-2.json';
  a.href=URL.createObjectURL(new Blob([JSON.stringify({s:'m',title:'Bài Mẹ soạn',text:'',questions:papers[0].questions.slice(0,2)},null,2)],{type:'application/json'}));
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 };
 $('#file').onchange=async ev=>{
  const f=ev.target.files[0];if(!f)return;
  try{
   if(f.size>120000)throw Error();
   const p=JSON.parse(await f.text());
   const str=x=>typeof x==='string'&&x.trim().length>0;
   if(!Object.hasOwn(subjects,p.s)||!str(p.title)||!Array.isArray(p.questions)||!p.questions.length||p.questions.length>60)throw Error();
   const questions=p.questions.map(({prompt,key,hint,step,opts})=>{
    if(![prompt,key,hint,step].every(str)||opts&&(!Array.isArray(opts)||opts.length<2||!opts.every(str)||!opts.includes(key)||new Set(opts).size!==opts.length))throw Error();
    return {prompt,key,hint,step,opts};
   });
   const added={s:p.s,id:'x'+Date.now(),title:p.title,questions,text:str(p.text)?p.text:''};
   if(store('custom',[...extra,added])){extra.push(added);go('#'+added.id)}
  }catch{$('#note').textContent='Con nhờ Mẹ kiểm tra lại tệp theo mẫu. Mỗi câu cần đề bài, đáp án và hai bước gợi ý.'}
 };
}
function normalize(x,item){
 let t=String(x).normalize('NFC').trim().replace(/\s+/g,' ');
 if(item.dict)return t;
 if(item.opts)return t.toLowerCase();
 t=t.toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?]+$/,'').replace(/[,;\s]+/g,' ').trim();
 if(item.unit&&t.endsWith(item.unit.toLowerCase()))t=t.slice(0,-item.unit.length).trim();
 return t.replace(/t-shirt/g,'t shirt').replace(/ice-cream/g,'ice cream').replace(/\bbicycle\b/g,'bike');
}
function correct(v,item){
 return [item.key,...item.also||[]].some(k=>normalize(k,item)===normalize(v,item));
}
function worksheet(p,stamp){
 const id=p.id,d=p.s==="d",n=p.questions.length;
 const fresh=()=>({mode:d?'learn':'',pos:0,a:{},ok:{},miss:{},hints:{},marked:false});
 let st=read(id,fresh());
 const save=()=>store(id,st);
 const back='#list-'+(d?'m':p.s);
 const begin=mode=>{st.mode=mode;save();paint()};
 const setPos=i=>{st.pos=i;save();paint()};
 const remaining=()=>p.questions.findIndex((_,i)=>!st.ok[i]);
 function finish(){
  if(!st.finished){
   st.finished=true;st.date=today();save();
   if((!d||id==="day"+st.date)&&!offline){
    try{update(o=>{o.term=true})}catch{document.getElementById('warning').hidden=false}
   }
  }
  const total=p.questions.filter(x=>!x.write).length,missed=Object.keys(st.miss);
  el.innerHTML=`${header(back,p.title,'✓')}<section class="card"><small>${st.date} · KẾT QUẢ</small><h1>Con đã ôn xong!</h1>
  <h2>${total-missed.length}/${total} câu đúng lần đầu</h2>
  <p>${missed.length?'Con đã sửa được '+missed.length+' câu. Mở từng câu để kể cho Mẹ nghe cách làm nhé.':'Con hãy nói cho Mẹ nghe một điều con vừa nhớ nhé.'}</p>
  ${p.questions.map((x,i)=>x.write?`<h3>Bài viết để Mẹ đọc</h3><p class="writing">${esc(st.a[i])}</p><p>Mẹ cùng con kiểm tra đủ ý, chữ hoa và dấu cuối câu nhé.</p>`:`<details><summary>${i+1}. ${st.miss[i]?'Đã sửa · ':''}${esc(x.prompt)}</summary>${st.miss[i]?`<p>Lần đầu con chọn “${esc(st.miss[i])}”. Con đã sửa thành “${esc(st.a[i])}”.</p>`:''}<p>${esc(x.hint)}</p><p>${esc(x.step)}</p><b>${esc(x.solution||x.key)}</b></details>`).join('')}
  <div class="end"><button class="go" id="continue">${offline?'Về kho phiếu':unlocked()?'Vào thế giới chơi →':day().term?'Xem bước tiếp theo →':'Ôn hôm nay →'}</button><button id="redo">Làm lại</button></div></section>`;
  $('#continue').onclick=()=>{if(offline)go(back);else if(unlocked())location.href=destination();else location.href=day().term?'./#today':'#daily'};
  $('#redo').onclick=()=>{
   const history=read('history-'+id,[]);
   if(!store('history-'+id,[st,...history].slice(0,10)))return;
   st=fresh();save();paint();
  };
 }
 function paint(){
  window.speechSynthesis?.cancel();window.scrollTo(0,0);
  if(st.finished)return finish();
  if(!st.mode){
   el.innerHTML=`${header(back,p.title,n+' câu')}<section class="card"><small>${subjects[p.s]} · Học kỳ I</small><h1>Con chọn cách làm nhé!</h1><button id="learn" class="go">Luyện cùng Mẹ</button><p>Kiểm tra từng câu, xem cách nghĩ rồi tự sửa.</p><button id="exam">Thi thử · Nộp cả bài</button><p>Tự điền, xem lại các câu rồi nộp. Sau đó Mẹ sẽ gợi ý những câu cần sửa.</p></section>`;
   $('#learn').onclick=()=>begin('learn');$('#exam').onclick=()=>begin('exam');return;
  }
  const i=st.pos,x=p.questions[i],v=st.a[i]||'',locked=st.ok[i],exam=st.mode==='exam'&&!st.marked;
  const lang=p.s==='v'||x.dict?'vi-VN':'en-US';
  const offset=(i+stamp+id.length)%(x.opts?.length||1);
  const options=x.opts?x.opts.slice(offset).concat(x.opts.slice(0,offset)):[];
  const hints=st.hints[i]||0;
  const steps=[x.hint,x.step,x.write?'Đọc to đoạn văn và nhờ Mẹ góp ý.':'Cách làm · '+(x.solution||x.key)+'. Con thử tự nhập lại nhé!'];
  el.innerHTML=`${header(back,p.title,(i+1)+' / '+n)}
   <section class="card"><progress max="${n}" value="${Object.keys(exam?st.a:st.ok).length}"></progress>
    <div class="num">${p.questions.map((_,j)=>`<button data-j="${j}" class="${i===j?'here':st.ok[j]?'right':st.miss[j]?'wrong':st.a[j]?'filled':''}">${j+1}</button>`).join('')}</div>
    <small>${exam?'THI THỬ':st.marked?'CHỮA BÀI':'LUYỆN CÙNG MẸ'} · CÂU ${i+1}</small>
    ${p.text&&!x.write&&!x.dict?`<div class="reading">${esc(p.text)} <button id="read">▶ Nghe</button></div>`:''}
    <h2>${esc(x.prompt)}</h2>
    ${x.audio?'<button id="listen">▶ Nghe lại</button>':''}
    ${x.dict?'<details><summary>Mẹ đọc mẫu</summary>'+esc(x.key)+'</details>':''}
    <form>${x.opts?`<div class="opts">${options.map((a,k)=>`<button type="button" data-k="${k}" aria-pressed="${v===a}" ${locked?'disabled':''}>${esc(a)}</button>`).join('')}</div>`:
    x.write?`<textarea rows="6" placeholder="Con viết ở đây…" aria-label="Bài viết" ${locked?'readonly':''}>${esc(v)}</textarea>`:
    `<label class="answer"><input aria-label="Đáp án" maxlength="240" autocomplete="off" spellcheck="false" placeholder="Con điền ở đây…" ${/^\d+$/.test(x.key)?'inputmode="numeric"':''} value="${esc(v)}" ${locked?'readonly':''}> ${esc(x.unit)}</label>`}
    <div id="feedback" role="status">${locked?`<p class="good">${x.write?'Đã lưu đoạn viết. Nhờ Mẹ cùng đọc nhé!':'Đúng rồi! '+esc(x.solution||x.key)}</p>`:!exam&&hints?`<div class="tip">${st.miss[i]?'<b>Chưa đúng. Mình thử lại nhé!</b>':''}${steps.slice(0,hints).map((a,k)=>`<p>${k+1}. ${esc(a)}</p>`).join('')}</div>`:''}</div>
    <div class="buttons">${!locked&&!exam&&hints<3?'<button id="hint" type="button">'+(hints?'Bước tiếp':'Gợi ý')+'</button>':''}
    <button class="go" type="submit">${exam?(i===n-1?'Nộp bài':'Lưu và tiếp →'):locked?(remaining()<0?'Xem kết quả':'Câu tiếp →'):x.write?'Lưu bài viết':'Kiểm tra'}</button></div>
    </form></section>`;
  if($('#listen'))$('#listen').onclick=()=>speak(x.audio,lang);
  if($('#read'))$('#read').onclick=()=>speak(p.text,lang);
  const input=$('form input,textarea');
  if(input)input.oninput=()=>{st.a[i]=input.value;save()};
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{
   st.a[i]=options[+b.dataset.k];save();
   el.querySelectorAll('[data-k]').forEach(e=>e.setAttribute('aria-pressed',String(e===b)));
  });
  el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>setPos(+b.dataset.j));
  const hint=()=>{st.hints[i]=Math.min(3,hints+1);save();paint();$('#feedback').scrollIntoView({block:'nearest'})};
  if($('#hint'))$('#hint').onclick=hint;
  const error=t=>{$('#feedback').textContent=t;$('#feedback').scrollIntoView({block:'nearest'})};
  $('form').onsubmit=e=>{
   e.preventDefault();
   if(locked){
    const r=remaining();if(r<0)return finish();
    return setPos(i+1<n&&!st.ok[i+1]?i+1:r);
   }
   const value=st.a[i]?.trim();
   if(!value)return error('Con điền hoặc chọn một đáp án trước nhé.');
   if(x.write&&value.split(/[.!?]+/).filter(a=>a.trim().split(/\s+/).length>=2).length<3)return error('Con viết ít nhất 3 câu, nhớ đặt dấu chấm để tách từng câu nhé.');
   if(exam){
    if(i<n-1)return setPos(i+1);
    const empty=p.questions.findIndex((item,k)=>!st.a[k]?.trim()||item.write&&st.a[k].split(/[.!?]+/).filter(a=>a.trim().split(/\s+/).length>=2).length<3);
    if(empty!==-1){setPos(empty);return $('#feedback').textContent='Con hoàn thành câu này trước khi nộp nhé.'}
    p.questions.forEach((a,k)=>{if(a.write||correct(st.a[k],a))st.ok[k]=true;else{st.miss[k]=st.a[k];st.hints[k]=1}});
    st.marked=true;save();
    return remaining()<0?finish():setPos(remaining());
   }
   if(!x.write&&!correct(value,x)){st.miss[i]??=value;return hint()}
   st.ok[i]=true;save();paint();$('#feedback').scrollIntoView({block:'nearest'});
  };
 }
 paint();
}
function render(){
 window.speechSynthesis?.cancel();window.scrollTo(0,0);
 const id=location.hash.slice(1);
 const date=today(),stamp=Math.floor(Date.parse(date)/86400000);
 const p=id==='daily'?quickReview(date,stamp):all().find(x=>x.id===id);
 if(p){if(p.s!=='d')store('subject',p.s);worksheet(p,stamp)}
 else menu(id.replace('list-',''));
}
window.addEventListener('hashchange',render);
render();
