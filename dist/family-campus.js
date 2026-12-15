import {workshops} from './play-workshops.js';
import {reviewCards,reviewGroups} from './mom-review.js?v=orchard1';
import {dayOf,planned,observe,marks,skills,milestones,equivalent,keyFor} from './mastery.js';
import {places,why,jobs} from './learning-worlds.js';
import {memoryAlbum} from './family-album.js';

const shuffle=list=>{
 const out=[...list];
 for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
 return out;
};
const modes=Object.keys(skills);
const moods=[
 ['😴 Nghỉ một chút','Con có thể chỉ tay.',['identify']],
 ['🙂 Sẵn sàng','Nghe, tự nhớ rồi nói một câu.',['listen','recall','say']],
 ['🚀 Thử thách','Nhớ, ghép câu, sửa lời mẹ rồi ứng biến.',['hide','order','mistake','quick','outside']],
 ['💗 Cần có mẹ','Mẹ đọc trước, con chọn cách kể lại.',['identify','teach']],
 ['🏃 Vận động','Dùng điệu bộ, tìm vật thật rồi đổi vai.',['hide','outside','role']],
 ['🎨 Sáng tạo','Vẽ một cảnh, kể tiếp và dạy lại cho Sữa.',['story','teach']]
];
const prompts={
 identify:'Chọn thẻ tiếng Anh đúng với nghĩa này.',
 listen:'Nghe tiếng Anh và chọn ý con nghe được.',
 recall:'Con nói từ này bằng tiếng Anh thế nào?',
 spell:'Con đánh vần từ này rồi gõ lại nhé.',
 write:'Nghe và viết lại bằng tiếng Anh.',
 order:'Chạm lần lượt để ghép câu. Chạm từ đã ghép để trả lại.',
 say:'Con thử nói ý này thành câu. Con có thể dùng cách nói của mình.',
 hide:'Nhìn thẻ rồi che đi. Con nhớ lại từ và làm một động tác để mẹ đoán.',
 teach:'Sữa chưa biết ý này. Con làm cô giáo, giải thích và cho em một ví dụ nhé.',
 mistake:'Mẹ định nói ý trong thẻ nhưng đã đọc nhầm. Con giúp mẹ sửa lại nhé.',
 story:'Vẽ một cảnh có Bông và Sữa. Kể điều xảy ra trước, sau đó dùng ý này để kể tiếp.',
 outside:'Cất màn hình. Tìm đồ vật, vẽ hoặc diễn một cảnh thật có thể dùng ý này. Nói với người trong nhà.',
 role:'Mời ba làm khách, con làm người hướng dẫn. Dùng ý này trong đoạn hội thoại rồi đổi vai.',
 quick:'Tưởng tượng mẹ vừa hỏi bất ngờ về điều này. Con trả lời theo cách tự nhiên và hỏi lại mẹ một câu.'
};
export function campus({state,save,e,root,stop,sayEn,programs,sticker,toast,next,tools}){
 let units,groups,decks,selection,active,mood=1,session,cleanup;
 const q=s=>root().querySelector(s);
 const b=(id,label,cl='')=>`<button type="button" class="${cl}" data-cp="${id}">${label}</button>`;
 const a=(id,label,cl='')=>`<a class="${cl}" href="#together/${id}">${label}</a>`;
 const row=x=>`<div class="cp-row">${x}</div>`;
 const on=(id,f)=>{const el=q('[data-cp="'+id+'"]');if(el)el.onclick=f};
 const talk=(person,text)=>`<div class="cp-talk">${sticker(person)}<div>${text}</div></div>`;
 const english=(line,id='audio')=>row(`<strong lang="en">${e(line)}</strong>`+b(id,'▶ Nghe','mini'));
 const speak=(line,id='audio',url)=>on(id,()=>sayEn(line,url));
 const title=u=>e(u.title_en);
 const image=src=>`<img src="assets/${src}.webp" alt="">`;
 const menu=cards=>'<div class="cp-grid">'+cards.map(([src,name,note,to])=>a(to,image(src)+'<strong>'+name+'</strong><small>'+note+'</small>')).join('')+'</div>';
 function init(){
  if(units)return;
  units=new Map();groups=new Map();decks=new Map();
  for(const p of programs){
   for(const u of p.units){
    const deck=reviewCards(u).map(c=>({...c,id:u.id}));
    units.set(u.id,{u,p,deck});
    for(const c of deck)decks.set(keyFor(u.id,c),c);
   }
   for(const group of reviewGroups(p))groups.set(group.id,{...group,p});
  }
 }
 function use(id){
  init();
  let ids=(id||state.cpCurrent||'').split(',').filter(v=>units.has(v)||groups.has(v));
  if(!ids.length)ids=[next().id];
  selection=ids.join(',');
  active=[...new Set(ids.flatMap(v=>groups.get(v)?.lessons.map(u=>u.id)||[v]))].map(v=>units.get(v));
  if(state.cpCurrent!==selection){state.cpCurrent=selection;save()}
 }
 const label=()=>active.length>1?active.length+' bài · '+title(active[0].u)+'…':title(active[0].u);
 function leave(){
  cleanup?.();cleanup=null;
  document.getElementById('cp-back')?.remove();
 }
 function show(kicker,name,body){
  stop();leave();
  root().innerHTML=`<section class="cp mom-lesson" data-size="${state.momReading||'auto'}">
  <nav>${a('home','✿ Học cùng nhà mình')}${a('worlds','8 thế giới')}${a('report','Sổ của mẹ')}${a('album','Kỷ niệm')}<a href="#mom/${active[0].p.id}">Các bài học</a></nav>
  <div class="cp-sheet"><div class="cp-over">${kicker}</div><h1>${name}</h1>${body}</div>${tools()}</section>`;
  window.scrollTo(0,0);
 }
 function dues(){init();return planned(state).filter(r=>decks.has(r.key))}
 function practiceResult(u,question,tries){
  init();
  const skill=({pick:'listen',listen:'listen',order:'order',spell:'spell'})[question.type];
  const match=question.type==='spell'?question.word:question.type==='order'?question.words.join(' '):question.type==='pick'?question.answer:question.say;
  const c=units.get(u.id).deck.find(x=>equivalent(x.en,match||''));
  if(!skill||!c)return;
  observe(state,u.id,c,skill,tries?1:2,'lesson','game');
  save();
 }
 function entry(id){
  const n=dues().length;
  return `<div class="cp-links">${a('plan'+(id?'~'+id:''),'🌱 Học theo sức con')}${a('worlds'+(id?'~'+id:''),'🗺️ 8 thế giới')}${a(n?'due':'report',n?'Ôn '+n+' mục đến hẹn':'Sổ của mẹ')}</div>`;
 }
 function banner(){
  const n=dues().length;
  return `<section class="cp-banner"><div><b>HÔM NAY MÌNH CHƠI GÌ?</b><h2>${n?'Có '+n+' mục đến hẹn ôn':'Cùng Sữa tìm mèo Muffin'}</h2><p>${n?'Mình ôn từng nhóm nhỏ, bắt đầu từ phần con cần mẹ giúp.':'Tự nói, đổi vai rồi mang câu vừa học đi khám phá.'}</p>
  <div class="cp-links">${a(n?'due':'muffin',n?'Ôn cùng mẹ →':'Tìm Muffin →')}${state.cpSession?.tasks?.length?a('resume','Tiếp tục lượt dò'):''}${a('home','Chọn hành trình') }<a href="so-vui/">Sổ vui học bộ số</a>${a('report','Sổ của mẹ')}</div></div>
  <div class="cp-portraits">${sticker('bong')}${sticker('sua')}</div></section>`;
 }
 const sessionLink=()=>state.cpSession?.tasks?.length?row(a('resume','↻ Tiếp tục lượt đang dở · '+state.cpSession.tasks.length+' mục','accent')):'';
 function home(){
  const n=dues().length,u=next();
  show('Học cùng gia đình','Bông muốn bắt đầu từ đâu?',`
   <div class="cp-feature">${image('life-town-stickers/home-room')}<div><h2>${n?'Đến hẹn ôn · '+n+' mục':'Bài gợi ý · '+title(u)}</h2>
   <p>${n?'Ôn tối đa sáu lượt mỗi lần. Con có thể dừng bất cứ lúc nào.':'Chọn nhịp học vừa sức. Khi con tự dùng được câu vừa học, mình đổi bối cảnh nhé.'}</p>
   ${row(a(n?'due':'plan~'+u.id,n?'Ôn từng chút':'Bắt đầu','main')+a('mix','Chọn Unit')+a('plan','Bài đang chọn'))}</div></div>
   ${sessionLink()}<div class="cp-links"><a href="so-vui/">🦋 Siêu trí nhớ · Sổ vui học bộ số · 15 bài</a></div>${menu([
    ['story-companions/cat','Muffin trốn ở đâu?','Starters · Unit 1','muffin'],
    ['life-town-scenes/school','Cô giáo Bông','8 bước cùng mẹ · '+label(),'guide'],
    ['life-town-scenes/park','Luyện theo kỹ năng','14 cách thử sức','plan'],
    ['life-town-scenes/bakery','Một bài, tám chuyến đi','Nhiệm vụ và trò chơi','worlds'],
    ['future-world/future-city','Hộp câu hỏi vì sao','Khoa học và khám phá','why'],
    ['fashion-world/atelier','Một ngày làm người lớn','7 nghề để thử','jobs'],
    ['story-island/three-pigs-page-1','Phòng triển lãm','Thư nhà, thu âm, vẽ và viết','album'],
    ['life-town-scenes/farm','Khu vườn của mẹ','Lịch ôn, quan sát và tiến bộ','report']
   ])}`);
 }
 function mix(){
  show('Chọn một hoặc nhiều Unit','Hôm nay mình học gì?',`<p>Chọn nhiều bài để trộn các lượt dò.</p>
  <div class="cp-pick">${b('apply','Áp dụng','main') }${b('clear','Bỏ chọn')}<span role="status"></span></div><input id="cp-search" type="search" placeholder="Tìm Unit, tên tiếng Anh hoặc tiếng Việt…" aria-label="Tìm bài học">
  ${programs.map(p=>`<details ${active[0].p===p?'open':''}><summary>${e(p.name)}</summary>${Array.from(groups.values()).filter(g=>g.p===p).map(g=>`<div class="cp-unit"><b>${e([g.series,g.label,g.title].filter(Boolean).join(' · '))}</b>
   ${g.lessons.map(u=>`<label><input value="${u.id}" type="checkbox" ${active.some(r=>r.u.id===u.id)?'checked':''}>${e(u.title_vi)} · ${title(u)}</label>`).join('')}</div>`).join('')}</details>`).join('')}`);
  const inputs=Array.from(root().querySelectorAll('.cp-unit input'));
  const list=()=>inputs.filter(v=>v.checked).map(v=>v.value);
  const update=()=>{const n=list().length;q('.cp-pick span').textContent=n+' bài';q('[data-cp=apply]').disabled=!n};
  inputs.forEach(x=>x.onchange=update);update();
  on('clear',()=>{inputs.forEach(x=>x.checked=false);update()});
  on('apply',()=>{use(list().join(','));location.hash='together/plan'});
  q('#cp-search').oninput=ev=>{
   const norm=x=>x.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
   const term=norm(ev.target.value.trim());
   for(const item of root().querySelectorAll('.cp-unit')){
    item.hidden=!norm(item.textContent).includes(term);if(term&&!item.hidden)item.parentNode.open=true;
   }
  };
 }
 function plan(){
  const u=active[0].u;
  show('Lộ trình của con',label(),row(a('mix','Đổi hoặc trộn Unit')+a('guide','8 bước cùng mẹ','main')+`<a href="#mom-lesson/${u.id}">Bài gốc</a>`)+sessionLink()+
   talk('mom','“Bông muốn chơi thế nào hôm nay? Mình có thể nghỉ bất cứ lúc nào. Nếu con chưa muốn nói, mẹ sẽ chơi mẫu trước.”')+
   '<div class="cp-moods">'+moods.map(([name],i)=>b('m'+i,name,i===mood?'selected':'')).join('')+'</div>'+
   '<p>'+moods[mood][1]+' Thời gian ước tính.</p>'+row([1,3,6].map((n,i)=>b('time'+i,['3 phút','7 phút','12 phút'][i]+' · '+n+' lượt',i===1?'main':'')).join(''))+
   '<h2>Con muốn tự chọn kỹ năng?</h2><div class="cp-moods">'+modes.map(k=>b(k,skills[k][0])).join('')+'</div>'+
   row(a('worlds','Dùng bài này trong 8 thế giới')+a('report','Xem tiến bộ')));
  moods.forEach((_,i)=>on('m'+i,()=>{mood=i;plan()}));
  [1,3,6].forEach((n,i)=>on('time'+i,()=>launch(moods[mood][2],n)));
  modes.forEach(k=>on(k,()=>launch([k],5)));
 }
 function level(p,u){
  const n=p.id==='flyers'?2:p.id==='movers'?1:p.id==='everybody'?Math.min(2,Math.floor((Number(u.series?.match(/\d+/)?.[0])||0)/2)):0;
  return ['Con chỉ, diễn hoặc vẽ rồi nói một câu ngắn cho mẹ hiểu.','Con nói hai lượt với mẹ, đổi một chi tiết rồi hỏi lại mẹ.','Con nêu ý kiến, giải thích bằng because rồi thử một cách giải quyết khác.'][n];
 }
 function guide(index=0,wi,si){
  const {u,p,deck}=active[index],words=deck.filter(c=>c.kind==='word'),lines=deck.filter(c=>c.kind==='sentence');
  const saved=state.cpGuide?.[u.id], resume=wi==null&&si==null;
  const firstWeak=list=>Math.max(0,list.findIndex(c=>state.momRecall?.[c.id]?.[c.key]?.missed));
  wi=wi??(words[saved?.wi]?saved.wi:firstWeak(words));
  si=si??(lines[saved?.si]?saved.si:firstWeak(lines));
  const word=words[wi],line=lines[si];
  const choose=(label,id,items,chosen)=>`<label>${label} <select id="cp-${id}">${items.map((item,i)=>`<option value="${i}" ${i===chosen?'selected':''}>${e(item)}</option>`).join('')}</select></label>`;
  const settings=`<details><summary>Chọn bài, từ và câu cho lượt này</summary><div class="cp-row">
   ${choose('Bài','lesson',active.map(x=>x.u.title_vi),index)}
   ${choose('Từ','word',words.map(c=>c.en),wi)}
   ${choose('Câu','line',lines.map(c=>c.en),si)}</div></details>`;
  const steps=[
   ['Gợi tò mò','sua','“Chị Bông ơi, em có một bí mật. Chị thử đoán qua hình nhé!”',deck.filter(x=>x.emoji).slice(0,4).map(x=>x.emoji).join('  ')||u.emoji,'Mời con tự đặt câu hỏi. Chờ khoảng 5 giây nếu con thoải mái.'],
   ['Khám phá','mom','“Con làm động tác hoặc vẽ để mẹ đoán nhé.”',word.vi,'Nếu con chưa muốn nói, mẹ diễn trước rồi mời con chỉ vào hình.'],
   ['Mẹ làm mẫu','mom','Mẹ đọc chậm một lần và minh họa. Con nghe xem mẹ đang muốn nói điều gì nhé.',line.en,line.vi],
   ['Nói cùng mẹ','mom','“Mẹ sẽ dừng để con nói nốt phần con nhớ.”',line.en.split(' ').slice(0,Math.ceil(line.en.split(' ').length/2)).join(' ')+' …','Chỉ gợi mở phần đầu. Nếu con cần, đọc cả câu một lần.'],
   ['Tự thử','bong','Mẹ quay đi để cần con hướng dẫn thật. Con có thể nói theo cách của mình.',line.vi,'Chấp nhận câu ngắn đúng ý. Mẹ thêm một chi tiết rồi trò chuyện tiếp.'],
   ['Bắt lỗi vui','dad','Ba cố tình dùng sai từ. Con sửa lại từ đúng nghĩa cho ba nhé.',word.vi+' → '+(words.find(x=>x.en!==word.en&&x.vi!==word.vi)?.en||'…')+'?','Cảm ơn con đã giúp ba dùng đúng từ “'+word.en+'”.'],
   ['Làm cô giáo','sua','“Chị dạy em với! Chị làm mẫu rồi chờ em thử nhé.”',word.vi,'Mẹ đóng vai học trò và hỏi con một ví dụ khác.'],
   ['Ra ngoài đời','mom',level(p,u),line.vi,'Hôm sau, đổi nhân vật hoặc đồ vật và xem con còn tự dùng được câu này không.']
  ];
  let i=resume&&steps[saved?.step]?saved.step:0;
  function draw(){
   (state.cpGuide ||= {})[u.id]={wi,si,step:i};save();
   const [name,person,instruction,example,tip]=steps[i];
   show('Cùng mẹ · '+(i+1)+'/8 · '+title(u),name,'<progress max="8" value="'+(i+1)+'"></progress>'+talk(person,instruction)+
    '<div class="cp-clue">'+e(example)+'</div>'+
    (i>0?row(b('hear',i===2?'▶ Mẹ đọc mẫu':'Nghe gợi ý')):'')+
    '<details><summary>Một cách dẫn dắt cho mẹ</summary>'+e(tip)+'</details>'+
    row((i?b('back','← Quay lại'):'')+(i<7?b('next','Tiếp tục →','main'):a('worlds','Lên đường →','main')+b('more','Từ tiếp theo'))+a('plan','Tự thử sức'))+settings);
   q('#cp-lesson').onchange=ev=>guide(Number(ev.target.value));
   q('#cp-word').onchange=ev=>guide(index,Number(ev.target.value),si);
   q('#cp-line').onchange=ev=>guide(index,wi,Number(ev.target.value));
   on('more',()=>guide(index,(wi+1)%words.length,(si+1)%lines.length));
   const clip=[1,5,6].includes(i)?word:line;
   speak(clip.say||clip.en,'hear',clip.audio);
   on('next',()=>{i++;draw()});on('back',()=>{i--;draw()});
  }
  draw();
 }
 function launch(sequence,count){
  const tasks=[],pool=shuffle(active),seen=new Set();
  for(let i=0;i<count;i++){
   const skill=sequence[i%sequence.length];
   const kind=['order','say','story','role','quick','write'].includes(skill)?'sentence':'word';
   const deck=pool[i%pool.length].deck;
   const priority=c=>{
    const r=state.mastery?.[keyFor(c.id,c)]?.track[skill];
    if(r)return r.due<=dayOf()?r.mark-10:r.due-dayOf();
    return state.momRecall?.[c.id]?.[c.key]?.missed?-5:0;
   };
   const list=shuffle(deck.filter(c=>c.kind===kind));
   const sorted=(list.length?list:deck.slice()).sort((a,b)=>priority(a)-priority(b));
   const c=sorted.find(c=>!seen.has(c))||sorted[0];
   if(c){seen.add(c);tasks.push({key:keyFor(c.id,c),skill})}
  }
  begin(tasks);
 }
 function begin(tasks){
  if(!tasks.length)return report();
  session={tasks,total:tasks.length,counts:[0,0,0,0,0],selection};
  turn();
 }
 const rating=(help=0,transfer=true)=>row(marks.map((m,i)=>i===3&&!transfer||help>=3&&i>0||help&&i>1?'':b('rate'+i,m,i>=2?'main':'')).join(''));
 function turn(){
  if(!session.tasks.length){
   delete state.cpSession;save();
   const [model,hint,independent,transfer,skip]=session.counts;
   return show('Kết thúc một lượt','Mình nghỉ một chút nhé!',talk('mom',independent+transfer?'“Có phần con đã tự làm được. Con muốn kể cho mẹ nghe con đã nghĩ cách nào không?”':'“Cảm ơn con đã chơi với mẹ. Lần tới con chọn cách chơi nhé.”')+
   `<p>Tự làm · ${independent+transfer}　Có gợi ý · ${hint}　Cùng làm · ${model}　Để sau · ${skip}</p>`+row(a('worlds','Khám phá','main')+a('report','Sổ của mẹ')+a('plan','Đổi cách học')));
  }
  state.cpSession=session;save();
  const task=session.tasks[0],{key,skill:k}=task,c=decks.get(key),{u,p,deck}=units.get(c.id);
  const pick=['identify','listen'].includes(k), typing=['spell','write'].includes(k),order=k==='order', audio=['write','listen'].includes(k);
  const other=shuffle(deck.filter(d=>d.kind===c.kind&&d.en!==c.en&&d.vi!==c.vi));
  const options=shuffle([c,...other.slice(0,2)]), parts=c.en.split(/\s+/), tiles=shuffle(parts.map((_,i)=>i)),built=[];
  if(tiles.every((v,i)=>v===i))tiles.push(tiles.shift());
  const question=k==='mistake'&&other.length?e(c.vi)+'<br>“'+e(other[0].en)+'” ?':e(c.vi);
  let help=task.help||0,finished=false;
  const content=audio?row(b('hear','▶ Nghe tiếng Anh','main')+b('read','Mẹ đọc thay'))+'<div id="cp-read"></div>':
   `<div id="cp-viz" class="cp-clue">${c.emoji||''} ${question}</div>`+(k==='hide'?b('mask','Che thẻ'):'');
  const controls=pick&&options.length>1?row(options.map((opt,i)=>b('o'+i,e(k==='identify'?opt.en:opt.vi))).join('')):
   typing?`<form class="cp-form"><input aria-label="Tiếng Anh" maxlength="320" spellcheck="false" autocomplete="off" placeholder="Gõ tiếng Anh…" lang="en"><button class="main">Kiểm tra</button></form>`:
   order?'<div id="cp-sort"></div>'+b('check','Kiểm tra','main'):row(b('reveal','Con đã thử · Mẹ xem','main'));
  show(title(u)+' · '+(session.total-session.tasks.length+1)+'/'+session.total,skills[k][0],
   '<progress max="'+session.total+'" value="'+(session.total-session.tasks.length+1)+'"></progress>'+
   talk(k==='teach'?'sua':'mom',prompts[k])+
   (['story','outside','role','quick'].includes(k)?'<p>'+level(p,u)+'</p>':'')+content+
   '<div id="cp-try">'+controls+row(b('hint','Gợi ý nhỏ','accent')+b('model','Cùng mẹ làm mẫu'))+'</div><div id="cp-reply" role="status"></div>'+
   row(b('skip','Để hôm khác')+a('home','Nghỉ và lưu lượt')));
  speak(c.say||c.en,'hear',c.audio);
  on('read',()=>{q('#cp-read').textContent='Mẹ đọc cho con nghe · '+c.en});
  on('mask',()=>{q('#cp-viz').textContent='?';q('[data-cp=mask]').disabled=true});
  const feedback=q('#cp-reply');
  function done(n,source='mom'){
   if(finished)return;
   finished=true;stop();
   if(n<4)observe(state,c.id,c,k,n,'practice',source);
   session.counts[n]++;session.tasks.shift();
   if(!session.tasks.length)delete state.cpSession;
   save();turn();
  }
  function assist(n){help=task.help=Math.max(help,n);save()}
  function hint(){
   assist(Math.min(3,help+1));
   feedback.innerHTML=talk('mom',help===1?(audio?'Mẹ đọc chậm lại, con nghe từ đầu tiên nhé.':'Mẹ làm một động tác gợi ý. Con thử nhớ lại trước khi xem chữ nhé.'):help===2?'Mở đầu bằng “'+e(parts.length>1?parts[0]:c.en[0])+'…”':'Mình nói cùng mẹ nhé.');
   if(help===3)reveal();
  }
  function reveal(correct=false){
   q('#cp-try').hidden=true;
   if(!correct){task.help=Math.max(1,help);save()}
   feedback.innerHTML=`<div class="cp-confirm"><b>${correct?help?'Con đã dùng manh mối để tìm ra rồi!':'Con đã tự tìm được câu trả lời!':'Một cách nói · Mẹ nghe con trước khi so với mẫu'}</b>${english(c.en,'answer')}<p>${e(c.vi)}</p>
   ${correct?row(b('auto','Ghi kết quả và tiếp tục','main')):'<small>Câu khác mẫu mà đúng ý vẫn được. Chọn theo mức con vừa cần hỗ trợ.</small>'+rating(help,!pick&&!order&&!typing)}</div>`;
   speak(c.say||c.en,'answer',c.audio);
   on('auto',()=>done(help?1:2,'game'));marks.forEach((_,n)=>on('rate'+n,()=>done(n)));
   feedback.scrollIntoView?.({block:'nearest'});
  }
  function wrong(){
   assist(1);feedback.innerHTML=talk('mom','“Mình thử một cách khác nhé. Con muốn nghe gợi ý hay để dành cho hôm sau?”');
  }
  on('hint',hint);on('model',()=>{assist(3);reveal()});on('skip',()=>done(4));on('reveal',()=>reveal());
  options.forEach((opt,i)=>on('o'+i,ev=>{if(opt===c)reveal(true);else{ev.currentTarget.disabled=true;wrong()}}));
  if(typing)q('form.cp-form').onsubmit=ev=>{
   ev.preventDefault();const text=q('.cp-form input').value.trim();
   if(!text)return;
   if(equivalent(text,c.en))reveal(true);
   else{
    feedback.innerHTML='<p>Khác câu mẫu. Mẹ xem câu của con có đúng ý không nhé.</p>'+row(b('judge','Mẹ xem cách viết khác')+b('try','Mình viết lại'));
    on('judge',()=>reveal());on('try',()=>{assist(1);q('.cp-form input').focus()});
   }
  };
  function sort(){
   const chips=(values,id)=>row(values.map(i=>b(id+i,e(parts[i]),id==='used'?'accent':'')).join(''));
   q('#cp-sort').innerHTML='<div class="cp-box">'+(built.length?chips(built,'used'):'Câu của con…')+'</div>'+chips(tiles,'token');
   const move=(arr,to,id)=>arr.forEach(i=>on(id+i,()=>{to.push(arr.splice(arr.indexOf(i),1)[0]);sort()}));
   move(tiles,built,'token');move(built,tiles,'used');
  }
  if(order){sort();on('check',()=>equivalent(built.map(i=>parts[i]).join(' '),c.en)?reveal(true):wrong())}
 }
 function worldMap(){
  const stamp=state.cpTrips?.[selection]||[];
  show('Một bài · Tám chuyến đi',label(),talk('dad','“Ba với con đem bài vừa học đi chơi nhé. Giải một thử thách, dùng lời của con rồi ghé thăm thế giới ấy.”')+
   row(a('mix','Đổi bài')+a('plan','Ôn trước khi đi'))+menu(places.map(([route,name,quest,src],i)=>[src,(stamp.includes(i)?'✓ ':'')+quest,name+(state.cpGames?.[i]?' · ★ '+state.cpGames[i]:''),'place~'+i])));
 }
 function place(i){
  if(!places[i])return worldMap();
  const [route,name,quest,src,person,line,en,opts,right,hint,sample,role,question,answer]=places[i];
  const {u,deck,p}=active[i%active.length];
  const cards=deck.filter(c=>c.kind==='sentence');
  const c=cards[i%cards.length]||deck[0];
  const play=()=>workshops({show,b,on,q,row,english,speak,image,a,save,state},i,name,correct);
  const extra=b('extra',['Tính tiền và trả lại','Mua đồ trang trí','Thử phối phụ kiện','Xếp nhà từ trí nhớ','Đường hoa trí nhớ','Lái xe năng lượng','Thử thách hộ chiếu','Đọc và kể lại'][i],'accent');
  const correct=()=>{
    show(name+' · Thực hành',quest,english(sample)+talk(person,role)+
     '<details><summary>Thử thách suy luận · '+question+'</summary>'+answer+'</details>'+
     '<div class="cp-box"><b>Thẻ mang theo · '+title(u)+'</b><p>'+e(c.vi)+'</p><p>'+transferPrompt(i)+' '+level(p,u)+'</p></div>'+
     row(b('reveal','Con đã thử','main')+b('help','Cần nghe mẫu'))+'<div id="cp-review"></div>'+
     row(extra+a('worlds','Đổi nơi')+`<a href="#${route}">Vào trò chơi</a>`));
    speak(sample);on('extra',play);
    function reveal(help){
     q('#cp-review').innerHTML=english(c.en,'model')+'<small>Mẹ đánh giá riêng phần dùng thẻ mang theo. Cách nói của con có thể khác mẫu.</small>'+rating(help);
     speak(c.say||c.en,'model',c.audio);
     marks.forEach((_,n)=>on('rate'+n,()=>{
      observe(state,c.id,c,'role',n,route);
      const stamps=(state.cpTrips ||= {})[selection] ||= [];
      if(!stamps.includes(i))stamps.push(i);save();
      show(name,'Đã nhận dấu hành trình · '+stamps.length+'/8',talk('mom',n>1?'“Con đã dùng lời của mình ngay trong chuyến đi. Lần sau con làm hướng dẫn viên nhé!”':'“Cảm ơn con đã cùng mẹ thử. Hôm khác mẹ sẽ để con dẫn đường.”')+
       row(`<a class="main" href="#${route}">Chơi tại ${name} →</a>`+a('place~'+((i+1)%8),'Chuyến kế tiếp')+a('worlds','Bản đồ')));
     }));
     q('#cp-review').scrollIntoView?.({block:'nearest'});
    }
    on('help',()=>{q('[data-cp=reveal]').disabled=true;reveal(1)});on('reveal',()=>reveal(0));
  };
  show(name+' · '+(i+1)+'/8',quest,'<div class="cp-feature">'+image(src)+'<div>'+talk(person,line)+(i===4?row(b('audio','▶ Nghe thứ tự')+b('read','Mẹ đọc thay'))+'<div id="colors"></div>':english(en))+'</div></div>'+
   row(opts.map((v,k)=>b('pick'+k,v)).join(''))+'<p role="status"></p>'+row(extra+a('worlds','← Bản đồ')+`<a href="#${route}">Vào trò chơi</a>`));
  on('extra',play);speak(en);on('read',()=>q('#colors').textContent=en);
  opts.forEach((_,k)=>on('pick'+k,ev=>{if(k===right)correct();else{q('[role=status]').textContent=hint;ev.currentTarget.disabled=true}}));
 }
 function transferPrompt(i){return [
 'Con rút được một câu bí mật. Mời khách ở tiệm bánh diễn cảnh thích hợp để con nói câu này.',
 'Trong lễ hội có một sân khấu. Con diễn cảnh dùng câu này để công chúa đoán nhân vật.',
 'Khách đang chờ đến lượt. Bông kể một mẩu chuyện có ý này để khách nghe.',
 'Cho một chú heo nói ý này. Chuyện gì vừa xảy ra trước đó?',
 'Con và ba chuyền lời nhắn này, rồi kiểm tra xem ý nào còn thiếu.',
 'Robot hiểu tiếng Anh. Con chuyển lời nhắn này cho robot, sau đó đổi vai.',
 'Một bạn ở nước khác gửi thiệp. Hãy biến ý này thành một câu trong lá thư hồi âm.',
 'Con thêm một trang vào sách. Ai sẽ nói ý này? Diễn lại cho Sữa xem.'
 ][i]}
 function muffin(step=0,target=Math.random()<.5?'under':'on'){
  const id='mom-starters-u1-l3',c=units.get(id).deck.find(x=>x.en===target);
  const animal=step===3?'the ball':'Muffin';
  const line=(step===3?'The ball':'Muffin')+' is '+target+' the table.';
  const ask='Where is '+animal+'?';
  const spot=t=>b('cat'+t,'<span class="cp-table"></span>'+image(step===3?'life-town-stickers/ball':'story-companions/cat'),'cp-cat '+t);
  const listen=step===1, free=step>=2;
  show('Starters · Unit 1 · '+(step+1)+'/4',['Muffin trốn ở đâu?','Đôi tai thám tử','Chỉ đường cho Sữa','Bóng lăn đi đâu rồi?'][step],
   talk(free?'sua':'mom',['“Mèo nhảy lên bàn hay chui xuống dưới? Mẹ làm mặt bàn bằng tay, con làm mèo nhé.”','“Nghe rồi chọn bức tranh đúng nhé.”','“Em quay lưng lại rồi. Chị nói cho em biết chỗ tìm mèo nhé!”','“Lần này là quả bóng. Chị nhắc em tìm ở đâu với!”'][step])+
   '<div class="cp-stage">'+(listen?shuffle(['on','under']).map(spot).join(''):spot(target))+'</div>'+
   (listen?row(b('audio','▶ Nghe','main')+b('read','Mẹ đọc thay'))+'<p id="read"></p>':english(free?ask:line))+
   (free?row(b('mask','Che tranh')+b('help','Gợi ý')+b('reveal','Con đã nói','main')):listen?'':row(b('switch','Mèo đổi chỗ')+b('next','Thử nghe →','main')))+
   '<div id="cp-review" role="status"></div>'+row(a('plan~'+id,'Cùng mẹ học tiếp')+a('report','Nghỉ và xem sổ')));
  const other=target==='on'?'under':'on',host=q('#cp-review');
  speak(free?ask:line);on('switch',()=>muffin(0,other));on('next',()=>muffin(1));
  on('read',()=>q('#read').textContent=line);
  on('mask',()=>{q('.cp-stage').hidden=!q('.cp-stage').hidden;q('[data-cp=mask]').textContent=q('.cp-stage').hidden?'Mở tranh':'Che tranh'});
  let helped=false;
  if(listen){
   on('cat'+other,ev=>{helped=true;ev.currentTarget.disabled=true;host.textContent='Làm động tác tay, rồi nghe lại một lần nhé.'});
   on('cat'+target,()=>{
    observe(state,id,c,'listen',helped?1:2,'Muffin','game');save();
    q('.cp-stage').hidden=true;host.innerHTML=talk('sua','“Đúng chỗ rồi! Bây giờ chị hướng dẫn em nhé.”')+b('next','Tự nói →','main');
    on('next',()=>muffin(2));
   });
  }else q('.cp-cat').disabled=true;
  on('help',()=>{helped=true;host.textContent='Mẹ làm mặt bàn bằng tay, con nói tiếp “It’s … the table.”'});
  on('reveal',()=>{
   q('[data-cp=help]').disabled=true;
   host.innerHTML=english(line,'answer')+'<p>“Under the table” hay “On the table” đã chỉ đúng chỗ. Mẹ nói lại thành câu đầy đủ rồi chơi tiếp.</p>'+rating(helped,step===3);
   speak(line,'answer');
   marks.forEach((_,n)=>on('rate'+n,()=>{
    observe(state,id,c,'say',n,step===3?'ball':'Muffin');save();
    if(step===2)return muffin(3,other);
    show('Đến lượt con làm thám tử','Bây giờ con hỏi, mẹ tìm',talk('mom','“Mẹ sẽ giấu đồ chơi. Con muốn biết điều gì trước khi tìm?”')+english('Where is my toy?')+row(a('worlds~'+id,'Chơi ở tám thế giới','main')+a('report','Sổ của mẹ')));
   }));
  });
 }
 function report(){
  const today=dayOf(),due=dues(),logs=(state.masteryLog||[]).filter(l=>units.has(l.id));
  const items=Object.entries(state.mastery||{}).filter(([key])=>decks.has(key));
  const nextDue=due[0],focus=nextDue&&decks.get(nextDue.key);
  const totals=modes.map(k=>[k,logs.filter(l=>l.skill===k)]).filter(([,r])=>r.length);
  const detail=items.map(([key,item])=>{
   const c=decks.get(key);
   return `<details><summary>${e(c.en)} · ${milestones[item.best-1]}</summary><small>${title(units.get(c.id).u)} · Đỉnh đã đạt, từng kỹ năng vẫn được ôn riêng</small>
   ${Object.entries(item.track).map(([k,r])=>`<p>${skills[k][0]} · ${marks[r.mark]} · ${r.due<=today?'Đến hẹn':'Sau '+(r.due-today)+' ngày'} · ${r.source==='game'?'Trò chơi':'Mẹ xác nhận'}</p>`).join('')}
   ${a('plan~'+c.id,'Về bài này')}</details>`;
  });
  const recommended=next();
  const pending=logs.find(r=>state.mastery?.[r.id+'|'+r.key]?.track[r.skill]?.mark<2);
  const follow=pending&&decks.get(pending.id+'|'+pending.key);
  const reminder=follow?`<div class="cp-box"><b>Gợi ý lần tới · ${e(follow.en)}</b><p>${skills[pending.skill][0]} · ${pending.skill==='spell'||pending.skill==='write'?'Mẹ đọc, con thử tách tiếng rồi che chữ để viết. Chỉ mở lại phần con quên.':pending.skill==='listen'?'Đổi thứ tự tranh. Mẹ đọc một lần, đợi con chỉ rồi mới đọc chậm lại.':'Mẹ đổi vai với Sữa, chờ con thử trước. Nếu cần, chỉ nhắc âm hoặc từ đầu tiên.'}</p>${a('guide~'+follow.id,'Mở hướng dẫn của bài')}</div>`:'';
  show('Tiến bộ được quan sát · '+items.length+' thẻ','Sổ của mẹ',
   talk('mom',focus?`Lần tới mình thử “${e(focus.en)}” · ${skills[nextDue.skill][0].toLowerCase()}. ${nextDue.mark<2?'Chờ con thử trước rồi bớt một gợi ý.':'Đổi người hỏi và xem con còn nhớ không nhé.'}`:`Hôm nay chưa có mục đến hẹn. Mẹ thử cùng con học “${title(recommended)}” hoặc nghỉ tại đây nhé.`)+
   row((due.length?a('due','Ôn '+due.length+' mục đến hẹn','main'):'')+a('plan~'+recommended.id,'Bài gợi ý')+a('mix','Chọn nhiều Unit')+a('album','Lời nhắn và bài của con'))+
   reminder+`<h2>Những lượt gần đây</h2><p>Tối đa 240 lượt. Tự làm / số lượt quan sát. Lượt bỏ qua không tính.</p><div class="cp-totals">${totals.map(([k,rows])=>`<div><b>${skills[k][0]}</b><strong>${rows.filter(r=>r.mark>=2).length}/${rows.length}</strong></div>`).join('')}</div>
   ${logs.slice(0,8).map(l=>`<p class="cp-log">${new Date(l.day*86400000).toLocaleDateString('vi-VN',{timeZone:'UTC'})} · ${l.source==='game'?'Trò chơi':'Mẹ'} · ${skills[l.skill][0]} · <b>${e(l.en)}</b> · ${marks[l.mark]}</p>`).join('')}
   <details><summary>8 mốc quan sát và lịch ôn</summary>${milestones.map((m,i)=>`<p>${i+1}. ${m} · ${items.filter(([,r])=>r.best===i+1).length} thẻ</p>`).join('')}
   Lịch gợi ý sau 1, 3, 7, 14, 30, 60 ngày theo mỗi kỹ năng. Tự làm nhiều lần trong ngày chỉ tăng một nấc. Sau hỗ trợ, thử lại ngày mai. Mốc cuối cần có phản xạ và tự dùng ở bối cảnh khác vào ngày khác. Đây là quan sát trong trò chơi, chưa phải kết luận trình độ.</details>
   <h2>Theo từng thẻ</h2><p>Các lượt dò cũ được giữ ở Dò theo Unit. Sổ này tính từ khi con dùng cách dò mới.</p>
   <input type="search" id="cp-filter" aria-label="Lọc theo từ hoặc bài" placeholder="Tìm từ hoặc bài…"><div id="cp-items">${detail.reverse().join('')}</div>`);
  q('#cp-filter').oninput=ev=>{for(const el of root().querySelectorAll('#cp-items details'))el.hidden=!el.textContent.toLowerCase().includes(ev.target.value.toLowerCase().trim())};
 }
 function discover(job,i){
  const items=job?jobs:why;
  if(!items[i])i=dayOf()%items.length;
  const [name,en,body,tryIt,sample]=items[i];
  show(job?'Một ngày làm người lớn':'Hộp câu hỏi vì sao',name,
   '<div class="cp-feature">'+image(job?'life-town-scenes/clinic':'future-world/future-city')+'<div>'+english(en)+
   (job?body:`<details><summary>Con đoán trước, rồi mở bí mật</summary>${body}${english(sample,'sample')}</details>`)+'</div></div>'+
   talk('dad',tryIt||'“Con làm việc trong vai này, ba sẽ là người đến nhờ con giúp nhé.”')+row(a('album','Vẽ và kể lại','main')+a(job?'why':'jobs',job?'Hộp vì sao':'Thử một nghề'))+
   '<h2>Chọn điều con tò mò</h2>'+row(items.map(([s],j)=>a((job?'jobs':'why')+'~'+j,s,j===i?'selected':'')).join('')));
  speak(en);if(sample)speak(sample,'sample');
 }
 function render(arg=''){
  document.body.classList.add('mom-active');
  const [page,id]=arg.split('~');
  use(['plan','worlds','guide','mix'].includes(page)?id:null);
  if(page==='plan')return plan();
  if(page==='guide')return guide();
  if(page==='mix')return mix();
  if(page==='report')return report();
  if(page==='muffin')return muffin();
  if(page==='due')return begin(dues().slice(0,6));
  if(page==='resume'&&state.cpSession?.tasks.length){
   session=state.cpSession;use(session.selection);
   session.tasks=session.tasks.filter(t=>decks.has(t.key)&&modes.includes(t.skill));
   return turn();
  }
  if(page==='worlds')return worldMap();
  if(page==='place')return place(Number(id));
  if(page==='why'||page==='jobs')return discover(page==='jobs',Number(id));
  if(page==='album'){
   cleanup=memoryAlbum({q,on,root,b,row,show,toast,stop,sticker,e});return;
  }
  home();
 }
 function bridge(base){
  const i=places.findIndex(([path])=>path===base);
  if(i<0)return;
  const el=document.createElement('a');el.href='#together/place~'+i;el.id='cp-back';el.textContent='✿ Nhiệm vụ cùng mẹ';document.body.appendChild(el);
 }
 return {entry,banner,render,leave,bridge,practiceResult};
}
