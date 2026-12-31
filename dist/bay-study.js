import {day,ready,unlocked,today} from './day-pass.js?v=brush1';
import {scenes,speak,vocabulary} from './bay-english.js';
import {levels,maths,readings} from './grade-two.js';
const key='bong-study-island-1';
function get(){
 try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
}
export const extraDue=()=>get().date!==today()&&ready(day())&&!unlocked()&&day().round===0;
const memory='so-vui/daily.html#numbers';
function choices(a,n){
 const r=n%a.length;return a.slice(r).concat(a.slice(0,r));
}
export function studyIsland(arg,toast){
 const main=document.getElementById('main'),s=get();
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{toast('Máy chưa lưu được bài. Con vẫn có thể tiếp tục.') }};
 const daily=arg==='daily',trip=/^(room|talk)(?:[0-9]|1[01])$/.test(arg);
 const stamp=Math.floor(Date.parse(today())/86400000);
 let place=trip?Number(arg.slice(4)):stamp%12;
 let turn=0;
 const back=daily?'#today':trip?(arg.startsWith('talk')?'#island-study/look':'#bay/')+place:'#island-study';
 const one=sel=>main.querySelector(sel);
 const shell=(title,html)=>{
  window.speechSynthesis?.cancel();
  main.innerHTML=`<article class="is-study"><header><a href="${arg?back:'#home'}">‹ ${arg?'Quay lại':'Về nhà'}</a><b>${title}</b>
    ${daily?`<a href="${memory}">Nhớ số →</a>`:`<small>★ ${s.stars||0}</small>`}</header>${html}</article>`;
  window.scrollTo(0,0);
 };
 const image=()=>`<div class="is-picture" style="background-image:url(assets/bong-bay/${place>=8?'field.webp':place<4?'studios.png':'shops.png'});background-position:${place%2*100}% ${place%4>1?100:0}%"></div>`;
 const launch=()=>{
  place=(stamp+(s.runs||0))%12;
  shell('Mẹ dò cùng Bông',`<section class="is-card">
   <a class="is-discover" href="#island-study/explore">${image()}<b>Dò tiếng Anh qua tranh →</b></a><h2>Mình thử gì hôm nay?</h2>
   <a class="bm-main" href="term.html#weeks">Tiếng Anh EMG · 15 tuần →</a><a class="bm-jump" href="term.html">Ôn học kỳ I · 34 đề →</a><br><div class="is-grid"><a href="#island-study/chat">Nói theo tình huống</a><a href="#island-study/read">Đọc hiểu lớp 2</a>
   ${levels.map((l,i)=>`<a href="#island-study/m${i}">${l}<small>Toán · Việt / Anh</small></a>`).join('')}</div>
   <p>Chạm đáp án. Mẹ sẽ gợi ý nếu con cần.</p>
   ${s.best?`<p>Kỷ lục siêu nhanh · ${s.best.toFixed(1)} giây</p>`:''}
   <details><summary>Các lượt gần đây</summary>${(s.log||[]).slice(0,8).map(x=>`<p>${x[0]} · ${x[1]} · ${x[2]?'Đã dùng gợi ý':'Đúng lần đầu'}</p>`).join('')||'<p>Chưa có lượt nào.</p>'}</details>
  </section>`);
 };
 if(!arg)return launch();
 if(arg==='explore'){
  shell('Chọn một bức tranh',`<section class="is-card"><div class="is-grid is-places">${scenes.map(([title],i)=>{
   place=i;return `<a href="#island-study/look${i}">${image()}${title}</a>`;
  }).join('')}</div></section>`);
  return;
 }
 if(daily&&!ready(day())){location.replace('#today');return}
 if(daily&&s.date===today()){location.replace(memory);return}
 if(daily&&s.pending?.date===today())turn=s.pending.turn;
 function show(){
  const seed=(daily?Math.floor(stamp/4):stamp)+(s.runs||0)*17+place*8;
  const type=daily||trip?['chat','math','read'][turn]:arg==='read'?'read':arg==='chat'?'chat':'math';
  const n=Number(arg.slice(-1));
  const mode=trip?3:daily?stamp%4:levels[n]?n:0;
  let heading,content,prompt,correct,opts,tip,why,voice,lang='en-US';
  if(type==='chat'){
   const [topic,line,vi,yes,no,reason]=scenes[place];
   heading=topic;prompt=vi;correct=yes;opts=choices([yes,no],seed+Math.floor(stamp/3));
   content=image()+`<p class="is-quote" lang="en">${line}</p>`;
   tip=reason;why=reason;voice=line;
  }else if(type==='math'){
   const m=maths(mode,seed,place);
   heading=levels[mode];prompt=m.q;correct=m.key;opts=m.options;
   tip=m.hint;why=m.solution;voice=m.en;
   content=`<p lang="en" class="is-quote">${m.en}</p>${mode===2?'<small>Thử nhanh hơn lần trước, không giới hạn thời gian.</small>':''}`;
  }else{
   const index=place>=8?place+8:place+8*(daily?Math.floor(stamp/8)%2:Math.floor((s.books?.[place]||0)/2)%2);
   const [title,passage,qs]=readings[index];
   const [ask,yes,no,other,explain]=qs[daily?Math.floor(stamp/16)%2:(s.books?.[place]||0)%2];
   heading='Đọc hiểu lớp 2';prompt=ask;correct=yes;opts=choices([yes,no,other],seed);tip=why=explain;
   voice=passage;lang='vi-VN';
   content=`<h2>${title}</h2><p class="is-passage">${passage}</p>`;
  }
  const timed=mode===2&&type==='math';
  shell(daily||trip?`${turn+1}/3 · ${heading}`:heading,`<section class="is-card">
    ${content}
    <button id="is-voice">▶ ${type==='math'?'Nghe tiếng Anh':'Nghe mẫu'}</button>
    <h2>${prompt}</h2>
    <div class="is-opts ${typeof correct==='number'?'numeric':''}">${opts.map((o,j)=>`<button data-choice="${j}">${o}</button>`).join('')}</div>
    <button id="is-tip">Mẹ gợi ý</button>
    <div class="is-result" role="status"></div><button class="bm-main" hidden id="is-next"></button>
   </section>`);
  const start=performance.now(),result=one('.is-result'),next=one('#is-next');
  let helped=false;
  const hint=()=>{helped=true;result.textContent=tip;result.scrollIntoView({block:'nearest'})};
  one('#is-tip').onclick=hint;
  one('#is-voice').onclick=()=>speak(voice,lang);
  main.querySelectorAll('[data-choice]').forEach((b,j)=>b.onclick=()=>{
   if(opts[j]!==correct){b.disabled=true;hint();return}
   const elapsed=(performance.now()-start)/1000;
   main.querySelectorAll('[data-choice]').forEach(btn=>btn.disabled=true);
   b.classList.add('ok');one('#is-tip').hidden=true;
   if(type==='chat')speak(correct);
   else window.speechSynthesis?.cancel();
   if(type==='read'){s.books??={};s.books[place]=(s.books[place]||0)+1}
   const record=timed&&!helped&&(!s.best||elapsed<s.best);
   if(record)s.best=elapsed;
   s.stars=(s.stars||0)+1;s.runs=(s.runs||0)+1;
   s.log=[[today(),heading,helped],...(s.log||[])].slice(0,60);
   result.textContent=(record?'Kỷ lục mới!':'Con làm đúng rồi!')+(timed?' · '+elapsed.toFixed(1)+' giây':'')+'\n'+why;
   if(daily){
    if(turn===2){s.date=today();delete s.pending}
    else s.pending={date:today(),turn:turn+1};
   }
   save();
   next.hidden=false;
   next.textContent=daily||trip?['Thử làm toán →','Đọc cùng Mẹ →',daily?'Đến phần nhớ số →':'Về phòng →'][turn]:'Thử câu khác →';
   next.onclick=()=>{
    if(daily||trip){if(++turn===3){location.replace(daily?memory:back);return}}
    else if(type==='chat'||type==='read')place=(place+1)%12;
    show();
   };
   next.scrollIntoView({block:'nearest'});
  });
 }
 if(!daily&&!trip)place=(stamp+(s.runs||0))%12;
 show();
}

export function wordCard(stage,i,j,zoom,complete){
 const [,,noun,vi,phrase,translation,chunks,meaning]=vocabulary[i][j],parts=chunks.split('|');
 const dlg=document.createElement('dialog');
 dlg.className='is-pop';dlg.setAttribute('aria-label',noun);
 stage.appendChild(dlg);
 dlg.innerHTML=`<button class="is-x" aria-label="Đóng">×</button>
  <div class="is-top">${zoom(i,j)}<div><small>CON VỪA TÌM THẤY</small><h2>${noun}</h2>${vi}</div></div>
  <div class="is-lines">
  <button data-say="0">▶ <b>${noun}</b></button>
  <button data-say="1">▶ <b>${phrase}</b><small>${translation}</small></button>
  <button data-say="2">▶ <b>${parts.join(' ')}</b><small>${meaning}</small></button>
  </div>
  <div class="is-build"><p>Chạm từng cụm để ghép câu.</p><div class="is-chips"></div>
  <p role="status" id="is-feedback"></p></div>
  <button class="bm-main" id="is-close">Khám phá tiếp →</button>`;
 const get=s=>dlg.querySelector(s);
 dlg.onclose=()=>{window.speechSynthesis?.cancel();dlg.remove();quickRecall(stage,i,j)};

 get('.is-x').onclick=get('#is-close').onclick=()=>dlg.close();
 dlg.querySelectorAll('[data-say]').forEach((b,k)=>b.onclick=()=>speak([noun,phrase,chunks][k]));
 const order=choices(parts,1+(i+j)%2);
 get('.is-chips').innerHTML=order.map((p,k)=>`<button data-part="${k}">${p}</button>`).join('');
 let pos=0;
 dlg.querySelectorAll('[data-part]').forEach((b,k)=>b.onclick=()=>{
  const note=get('#is-feedback');
  if(order[k]!==parts[pos]){note.textContent='Tìm cụm “'+parts[pos]+'” nhé!';speak(parts[pos]);return}
  b.disabled=true;pos++;note.textContent=parts.slice(0,pos).join(' ');
  if(pos===3){speak(chunks);note.textContent='★ '+note.textContent;complete()}
  else speak(order[k]);
 });
 dlg.showModal();speak(noun);
}

// Pair real objects from each picture. Touch and drag share the same answer check.
export const errands=[
 [[5,4,'Put the headphones next to the laptop.','Đặt tai nghe cạnh máy tính.'],[2,1,'Take the microphone to the mixing desk.','Mang micro đến bàn trộn âm thanh.']],
 [[2,3,'Put the book back on the bookshelf.','Đặt sách lại lên kệ.'],[6,0,'Give the blanket to the cat.','Mang chăn cho mèo nhé.']],
 [[5,4,'Put the pencils next to the notebook.','Đặt bút chì cạnh quyển sổ.'],[0,3,'Take the flowers to the easel.','Mang hoa đến chỗ giá vẽ.']],
 [[4,2,'Put the microphone next to the guitar.','Đặt micro cạnh đàn ghi-ta.'],[3,0,'Move the plant closer to the curtain.','Đưa chậu cây đến gần rèm hơn.']],
 [[1,3,'Take the cake to the window.','Mang bánh dâu đến bên cửa sổ.'],[4,6,'Put the cookies on the tablecloth.','Đặt bánh quy lên khăn trải bàn.']],
 [[0,2,'Take the life ring to the ferry.','Mang phao cứu sinh đến phà.'],[5,4,'Leave the hat on the bench.','Để mũ trên ghế băng.']],
 [[3,5,'Put the bear in the bag.','Cho gấu vào túi.'],[0,2,'Bring the balloon to the carousel.','Mang bóng bay tới vòng ngựa gỗ.']],
 [[2,1,'Take the dragon fruit to the cash register.','Mang thanh long đến quầy tính tiền.'],[3,4,'Put the pineapple next to the mangoes.','Đặt quả dứa cạnh những quả xoài.']]
];
export function playErrands(stage,i,zoom,partial,save){
 const dlg=document.createElement('dialog');
 dlg.className='is-pop is-errand';dlg.setAttribute('aria-label','Nghe và đặt hình');
 stage.appendChild(dlg);
 dlg.onclose=()=>{
  window.speechSynthesis?.cancel();dlg.remove();
  if(partial.errands===3)stage.querySelector('#bb-errand').textContent='Nghe và đặt hình ✓';
 };
 const get=s=>dlg.querySelector(s);
 const draw=n=>{
  const [source,target,line,meaning]=errands[i][n],words=vocabulary[i];
  const other=words.map((_,j)=>j).filter(j=>j!==target&&j!==source);
  const tiles=choices([target,other[0],other[3]],Math.floor(Math.random()*3));
  dlg.innerHTML=`<button class="is-x" aria-label="Đóng">×</button>
   <small>NGHE VÀ ĐẶT HÌNH · ${n+1}/2</small>
   <h2>${line}</h2>
   <button id="is-again">▶ Nghe lại</button>
   <div class="is-move">${zoom(i,source)}${words[source][2]}</div>
   <p role="status">Kéo hình trên hoặc chạm vào nơi cần đặt.</p>
   <div class="is-to">${tiles.map(j=>`<button data-to="${j}">${zoom(i,j)}${words[j][2]}</button>`).join('')}</div>
   <button id="is-done" class="bm-main" hidden>${n?'Về tranh →':'Câu tiếp →'}</button>`;
  get('.is-x').onclick=()=>dlg.close();
  get('#is-again').onclick=()=>speak(line);
  const done=get('#is-done'),sourceTile=get('.is-move');
  done.onclick=()=>n?dlg.close():draw(1);
  function drop(tile){
   if(!done.hidden||!tile)return;
   if(+tile.dataset.to!==target){
    get('p').textContent='Thử lại nhé! '+meaning;
    speak(line);return;
   }
   partial.errands=(partial.errands||0)|(1<<n);save();
   get('p').textContent='★ '+meaning;
   tile.classList.add('placed');tile.appendChild(sourceTile.firstElementChild);
   sourceTile.hidden=true;done.hidden=false;speak(line);
   done.scrollIntoView({block:'nearest'});
  }
  dlg.querySelectorAll('[data-to]').forEach(tile=>tile.onclick=()=>drop(tile));
  let drag;
  sourceTile.onpointerdown=e=>{
   if(drag)return;
   drag=e;sourceTile.setPointerCapture(e.pointerId);
  };
  sourceTile.onpointermove=e=>{
   if(drag?.pointerId!==e.pointerId)return;
   sourceTile.style.transform=`translate(${e.clientX-drag.clientX}px,${e.clientY-drag.clientY}px)`;
  };
  sourceTile.onpointerup=sourceTile.onpointercancel=e=>{
   if(drag?.pointerId!==e.pointerId)return;
   drag=null;sourceTile.style.transform='';
   if(e.type==='pointerup')drop(document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-to]'));
  };
  speak(line);
 };
 draw(partial.errands===1?1:0);dlg.showModal();
}
errands.push(
 [[5,2,'Put the shell in the chest.','Đặt vỏ sò vào rương.'],[6,1,'Guide the submarine near the turtle.','Lái tàu ngầm lại gần rùa.']],
 [[6,2,'Put the flag by the rocket.','Đặt cờ cạnh tên lửa.'],[3,1,'Take the robot to the telescope.','Đưa rô-bốt tới kính thiên văn.']],
 [[5,4,'Take the basket to the barn.','Mang giỏ vào kho.'],[0,6,'Guide the cow to the windmill.','Dắt bò tới cối xay gió.']],
 [[0,3,'Put the cat in the carrier.','Đặt mèo vào lồng.'],[1,6,'Place the puppy on the scale.','Đặt cún lên cân.']]
);

// Only offer a short question between discoveries, never during a drag or speech task.
function quickRecall(stage,i,j){
 let count=0;
 try{
  count=Number(sessionStorage.getItem('bay-quick')||0)+1;
  sessionStorage.setItem('bay-quick',String(count));
 }catch{return}
 if(count%4||!stage.isConnected||stage.querySelector('dialog[open]'))return;
 const row=vocabulary[i][j],toEnglish=count%8===4;
 const choices=[j,(j+2)%7,(j+4)%7],offset=Math.floor(count/4)%3;
 const dlg=document.createElement('dialog');
 dlg.className='is-pop';dlg.setAttribute('aria-label','Đố nhanh');
 dlg.innerHTML=`<small>ĐỐ NHANH · ${toEnglish?'VIỆT → ANH':'ANH → VIỆT'}</small>
  <h2>${row[toEnglish?5:4]}</h2><p>Con tìm cụm từ cùng nghĩa nhé!</p>
  <div class="is-lines">${choices.slice(offset).concat(choices.slice(0,offset)).map(k=>`<button data-recall="${k}">${vocabulary[i][k][toEnglish?4:5]}</button>`).join('')}</div>
  <p role="status"></p><button class="bm-main">Khám phá tiếp →</button>`;
 dlg.querySelectorAll('[data-recall]').forEach(b=>b.onclick=()=>{
  const k=+b.dataset.recall;
  dlg.querySelector('[role=status]').textContent=(k===j?'★ Đúng rồi! ':'Thử lại nhé. ')+vocabulary[i][k].slice(4,6).join(' · ');
  speak(vocabulary[i][k][4]);b.disabled=true;
  if(k===j)dlg.querySelectorAll('[data-recall]').forEach(t=>t.disabled=true);
 });
 dlg.querySelector('.bm-main').onclick=()=>dlg.close();
 dlg.onclose=()=>dlg.remove();stage.appendChild(dlg);dlg.showModal();
}
