const normalize = s => s.normalize('NFC').toLowerCase().replace(/[’‘]/g,"'")
  .replace(/[.,!?;:“”"]/g,' ').trim().replace(/\s+/g,' ');

export function reviewCards(unit) {
  const cards = new Map();
  for (const [kind,items] of [['word',unit.words],['sentence',unit.patterns.flatMap(p=>p.examples)]]) {
    for (const item of items) {
      const key=kind+'-'+normalize(item.en);
      if(item.vi && !cards.has(key)) cards.set(key,{...item,key,kind});
    }
  }
  return [...cards.values()];
}

export function createReview({state, save, e, root, stop, sayEn, chime, tools, sticker}) {
  let unit, program, cards, progress, round;
  const button=(action,label,style='')=>`<button type="button" data-action="mom-recall-${action}" class="${style}">${label}</button>`;
  const pending=u=>Object.values(state.momRecall?.[u.id]||{}).filter(x=>x.missed).length;
  function link(u) {
    const n=pending(u);
    return `<a class="mr-link" href="#mom-review/${u.id}">Mẹ dò bài${n?' · Ôn lại '+n+' mục':''} →</a>`;
  }
  function open(found) {
    stop();
    if(!found){location.hash='mom';return;}
    ({unit,program}=found);
    cards=reviewCards(unit);
    progress=state.momRecall?.[unit.id]||{};
    round=null;
    document.body.classList.add('mom-active');
    draw();
  }
  function begin(mode) {
    const list=cards.filter(c=>mode==='retry'?progress[c.key]?.missed:
      mode==='words'?c.kind==='word':mode==='sentences'?c.kind==='sentence':true);
    // Least recently practised first within each group, random order for unseen cards.
    for(let i=list.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [list[i],list[j]]=[list[j],list[i]];
    }
    const priority=c=>progress[c.key]?.missed?-1:progress[c.key]?.at||0;
    list.sort((a,b)=>priority(a)-priority(b));
    if(mode==='quick'||mode==='listen') list.splice(6);
    if(!list.length)return;
    round={list,mode,index:0,missed:[],turn:{}};
  }
  function menu(){
    const n=pending(unit);
    return `<p>Mẹ hỏi, Bông trả lời thành tiếng hoặc gõ tiếng Anh. Mẹ chờ con nghĩ rồi mới mở đáp án nhé!</p>
      <div class="mr-actions">${n?button('retry',`Ôn ${n} mục chưa nhớ`,'mr-main'):''}
      ${button('quick',`Dò nhanh · ${Math.min(6,cards.length)} thẻ`,n?'':'mr-main')}
      ${button('words','Từ vựng') }${button('sentences','Mẫu câu') }${button('listen','Nghe và viết') }${button('all',`Dò cả bài · ${cards.length} thẻ`)}</div>
      <small>Ưu tiên những thẻ con chưa nhớ, sau đó đến thẻ lâu chưa ôn.</small>`;
  }
  function question(c){
    const {index,list,mode,turn:t}=round;
    const listening=mode==='listen';
    const sample=c.en.trim().split(/\s+/);
    const hint=sample.length>1?sample[0]+' …':sample[0][0]+' …';
    return `<div class="mr-count">Thẻ ${index+1}/${list.length} · ${c.kind==='word'?'Từ vựng':'Mẫu câu'}</div>
      <progress value="${index+1}" max="${list.length}"></progress>
      <p>${listening?'Con nghe rồi viết lại bằng tiếng Anh nhé!':c.kind==='word'?'Bông nói từ này bằng tiếng Anh thế nào?':'Con thử nói cả câu bằng tiếng Anh nhé!'}</p>
      ${listening?button('play','🔊 Nghe tiếng Anh','mr-main'):`<strong class="mr-prompt">${c.emoji?`<span>${c.emoji}</span>`:''}${e(c.vi)}</strong>`}
      ${t.revealed?`<div class="mr-answer"><small>${t.correct?'Đúng rồi, Bông ơi!':'Đáp án mẫu'}</small>
        <strong lang="en">${e(c.en)}</strong>${listening?e(c.vi):''}
        ${t.value && !t.correct?`<p>Con đã viết “${e(t.value)}”</p>`:''}
        ${button('play','🔊 Nghe mẫu')}</div>
        <p>Mẹ chọn theo câu con vừa nói hoặc viết. Câu khác mẫu mà đúng nghĩa vẫn được nhé.</p>
        <div class="mr-actions">${button('again','Cần ôn thêm')}${button('known','Con nhớ rồi ✓','mr-main')}</div>`:
        `<form class="mr-form"><input aria-label="Câu trả lời tiếng Anh" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="250" placeholder="Gõ nếu con muốn…" value="${e(t.value||'')}">
          <button type="submit" class="mr-main">Kiểm tra</button></form>
        <div role="status">${t.message?e(t.message):''}${t.help?`<p>Gợi ý · ${e(hint)}</p>`:''}</div>
        <div class="mr-actions">${button('hint','Gợi ý')}${button('show','Con đã nói · Xem đáp án')}</div>`}`;
  }
  function result(){
    const n=round.missed.length;
    return `<h2>Con đã nhớ ${round.list.length-n}/${round.list.length} thẻ</h2>
      ${n?`<p>Mình cùng đọc lại những thẻ này nhé.</p>${round.missed.map(c=>`<p><b>${e(c.en)}</b> · ${e(c.vi)}</p>`).join('')}`:'<p>Giỏi lắm Bông! Con chọn một câu dạy lại cho Sữa nhé.</p>'}
      <div class="mr-actions">${pending(unit)?button('retry','Dò lại phần chưa nhớ','mr-main'):''}${button('menu','Chọn lượt khác')}</div>`;
  }
  function draw(){
    const c=round?.list[round.index];
    root().innerHTML=`<section class="mom-lesson mr-page" data-size="${state.momReading||'auto'}">
      <a class="mom-back" href="#mom/${program.id}">← Học cùng Mẹ</a>${tools()}
      <section class="mom-card mr-card"><header>${sticker()}<div><h1>Mẹ dò bài</h1><b>${e(unit.title_vi)}</b></div></header>
      ${!round?menu():c?question(c):result()}
      </section><div class="mr-actions">${c?button('menu','Đổi lượt'):''}<a class="mr-link" href="#mom-lesson/${unit.id}">Về bài học →</a></div></section>`;
    root().querySelector('.mr-form')?.addEventListener('submit',event=>{event.preventDefault();act('check');});
  }
  function act(action){
    const c=round?.list[round.index], t=round?.turn;
    if(action==='play' && c){sayEn(c.say||c.en,c.audio);return;}
    stop();
    if(action==='menu')round=null;
    else if(['retry','quick','words','sentences','listen','all'].includes(action))begin(action);
    else if(c){
      if(!t.revealed)t.value=root().querySelector('.mr-form input')?.value.trim()||'';
      if(action==='hint')t.help=true;
      if(action==='show')t.revealed=true;
      if(action==='check'){
        t.correct=!!t.value && normalize(t.value)===normalize(c.en);
        if(t.correct)t.revealed=true;
        else {
          t.message=t.value?'Chưa trùng câu mẫu. Con thử lại hoặc nhờ Mẹ xem giúp nhé!':'Con gõ câu trả lời hoặc chọn “Xem đáp án” sau khi nói nhé.';
          if(t.value)t.help=true;
        }
      }
      if(t.revealed && (action==='known'||action==='again')){
        const missed=action==='again';
        if(missed)round.missed.push(c);
        else chime(true);
        progress[c.key]={missed,at:Date.now()};
        (state.momRecall ||= {})[unit.id]=progress;
        save();
        round.index++;
        round.turn={};
      }
    }
    draw();
    if(action==='check'&&!t?.revealed)root().querySelector('.mr-form input')?.focus();
    else if(!['show','hint','check'].includes(action))window.scrollTo(0,0);
  }
  return {link,open,act,pending};
}
