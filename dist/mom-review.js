import { observe, equivalent } from './mastery.js';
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

// Keep the Starters slide lessons separate from the numbered garden topics.
export function reviewGroups(program) {
  const groups=new Map();
  for(const u of program.units){
    const topic=program.id==='starters' && !!u.origin;
    const series=u.series?.toLowerCase().replaceAll(' ','-') || (topic?'topic':'');
    const id=['unit',program.id,series,String(u.unit)].filter(Boolean).join('-');
    if(!groups.has(id)) groups.set(id,{
      id, series:u.series||'', label:(topic?'Chủ đề ':'Unit ')+u.unit,
      title:u.title_en.split(' – ')[0], lessons:[]
    });
    groups.get(id).lessons.push(u);
  }
  return [...groups.values()];
}

export function groupCards(group){
  const unique=new Map();
  group.lessons.forEach((lesson,index)=>{
    for(const card of reviewCards(lesson)){
      const id=card.key+'|'+normalize(card.vi);
      if(!unique.has(id)) unique.set(id,{...card,owners:[],lessonNo:lesson.lesson||index+1});
      unique.get(id).owners.push(lesson.id);
    }
  });
  return [...unique.values()];
}

export function createReview({state, save, e, root, stop, sayEn, chime, tools, sticker}) {
  let unit, program, cards, round, group;
  const records=c=>c.owners.map(id=>state.momRecall?.[id]?.[c.key]).filter(Boolean);
  const missedCard=c=>records(c).some(r=>r.missed);
  const remaining=()=>cards.filter(missedCard).length;
  const directoryLink=p=>`<a class="mr-link mr-directory" href="#mom-review/units-${p.id}">📚 Dò theo Unit</a>`;
  function directory(p,programs){
    stop();
    document.body.classList.add('mom-active');
    const groups=reviewGroups(p);
    const series=[...new Set(groups.map(g=>g.series))];
    root().innerHTML=`<section class="mom-lesson mr-page" data-size="${state.momReading||'auto'}">
      <a class="mom-back" href="#mom/${p.id}">← Học cùng Mẹ</a>${tools()}
      <div class="mom-card mr-card"><header>${sticker()}<h1>Mẹ dò từng Unit</h1></header>
      <nav class="mr-actions">${programs.map(x=>`<a class="mr-link" aria-current="${p===x?'page':'false'}" href="#mom-review/units-${x.id}">${e(x.name)}</a>`).join('')}</nav>
      <a class="mr-link" href="term.html">Ôn học kỳ I →</a><a class="mr-link" href="#island-study">Dò qua tranh · Toán và đọc hiểu lớp 2 →</a><p>Chọn một Unit để dò cả bài, hoặc chọn riêng từng Lesson.</p>
      ${series.map((level,i)=>`<details class="mr-book" ${i===0?'open':''}><summary>${e(p.name)} ${e(level)}</summary>
        ${groups.filter(g=>g.series===level).map(g=>{
          const deck=groupCards(g), n=deck.filter(missedCard).length, done=deck.filter(c=>records(c).length&&!missedCard(c)).length;
          return `<a class="mr-unit" href="#mom-review/${g.id}"><b>${g.label} · ${e(g.title)} →</b>
            <small>${g.lessons.length>1?g.lessons.length+' Lesson · ':''}Đã dò đạt ${done}/${deck.length} thẻ${n?' · Cần ôn '+n:''}</small></a>`;
        }).join('')}</details>`).join('')}</div></section>`;
  }
  function openRoute(id,programs,find){
    for(const p of programs){
      if(id==='units-'+p.id)return directory(p,programs);
      const match=reviewGroups(p).find(g=>g.id===id);
      if(match)return open({unit:match.lessons[0],program:p},match);
    }
    open(find(id));
  }
  const button=(action,label,style='')=>`<button type="button" data-action="mom-recall-${action}" class="${style}">${label}</button>`;
  const pending=u=>Object.values(state.momRecall?.[u.id]||{}).filter(x=>x.missed).length;
  function link(u) {
    const n=pending(u);
    return `<a class="mr-link" href="#mom-review/${u.id}">Mẹ dò bài${n?' · Ôn lại '+n+' mục':''} →</a>`;
  }
  function open(found,selected) {
    stop();
    if(!found){location.hash='mom';return;}
    ({unit,program}=found);
    group=selected;
    cards=groupCards(group||{lessons:[unit]});
    round=null;
    document.body.classList.add('mom-active');
    draw();
  }
  function begin(mode) {
    const list=cards.filter(c=>mode==='retry'?missedCard(c):mode==='fresh'?!records(c).length:
      mode==='words'?c.kind==='word':mode==='sentences'?c.kind==='sentence':true);
    // Least recently practised first within each group, random order for unseen cards.
    for(let i=list.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [list[i],list[j]]=[list[j],list[i]];
    }
    const priority=c=>missedCard(c)?-1:Math.max(0,...records(c).map(r=>r.at||0));
    const ordered=group && (mode==='all'||mode==='fresh');
    list.sort((a,b)=>(ordered?a.lessonNo-b.lessonNo:0)||priority(a)-priority(b));
    if(mode==='quick'||mode==='listen') list.splice(6);
    if(!list.length)return;
    round={list,mode,index:0,missed:[],skipped:0,turn:{}};
  }
  function menu(){
    const n=remaining();
    const lessons=group?.lessons||[];
    const fresh=cards.filter(c=>!records(c).length).length;
    const parent=group ? null : reviewGroups(program).find(g=>g.lessons.includes(unit));
    return `<div class="cp-links"><a href="#together/plan~${group?.id||unit.id}">🪄 Học theo sức con</a><a href="#together/mix~${group?.id||unit.id}">🔀 Dò nhiều Unit</a><a href="#together/report">Sổ thành thạo</a></div>${parent?.lessons.length>1?`<a class="mr-link" href="#mom-review/${parent.id}">Dò trọn ${parent.label} · ${parent.lessons.length} Lesson →</a>`:''}
      ${group?`<div class="mr-actions">${button('all',`Dò trọn ${group.label} · ${cards.length} thẻ`,'mr-main')}</div>`:''}
      ${lessons.length>1?`<div class="mr-actions">${lessons.map((u,i)=>`<a class="mr-link" href="#mom-review/${u.id}">Lesson ${u.lesson||i+1} · ${e(u.title_vi)}</a>`).join('')}</div>`:''}
      ${group&&fresh>0&&fresh<cards.length?button('fresh',`Dò tiếp ${fresh} thẻ chưa hỏi`,'mr-main'):''}
      <p>Mẹ hỏi, Bông trả lời thành tiếng hoặc gõ tiếng Anh. Mẹ chờ con nghĩ rồi mới mở đáp án nhé!</p>
      <div class="mr-actions">${n?button('retry',`Ôn ${n} mục chưa nhớ`,'mr-main'):''}
      ${button('quick',`Dò nhanh · ${Math.min(6,cards.length)} thẻ`,n?'':'mr-main')}
      ${button('words','Từ vựng') }${button('sentences','Mẫu câu') }${button('listen','Nghe và viết') }${group?'':button('all',`Dò cả bài · ${cards.length} thẻ`)}</div>
      <small>Ưu tiên những thẻ con chưa nhớ, sau đó đến thẻ lâu chưa ôn.</small>`;
  }
  function question(c){
    const {index,list,mode,turn:t}=round;
    const listening=mode==='listen';
    const sample=c.en.trim().split(/\s+/);
    const hint=sample.length>1?sample[0]+' …':sample[0][0]+' …';
    return `<div class="mr-count">${group?.lessons.length>1?'Lesson '+c.lessonNo+' · ':''}Thẻ ${index+1}/${list.length} · ${c.kind==='word'?'Từ vựng':'Mẫu câu'}</div>
      <progress value="${index+1}" max="${list.length}"></progress>
      <p>${listening?'Con nghe rồi viết lại bằng tiếng Anh nhé!':c.kind==='word'?'Bông nói từ này bằng tiếng Anh thế nào?':'Con thử nói cả câu bằng tiếng Anh nhé!'}</p>
      ${listening?button('play','🔊 Nghe tiếng Anh','mr-main'):`<strong class="mr-prompt">${c.emoji?`<span>${c.emoji}</span>`:''}${e(c.vi)}</strong>`}
      ${t.revealed?`<div class="mr-answer"><small>${t.correct?'Đúng rồi, Bông ơi!':'Đáp án mẫu'}</small>
        <strong lang="en">${e(c.en)}</strong>${listening?e(c.vi):''}
        ${t.value && !t.correct?`<p>Con đã viết “${e(t.value)}”</p>`:''}
        ${button('play','🔊 Nghe mẫu')}</div>
        <p>Mẹ chọn theo câu con vừa nói hoặc viết. Câu khác mẫu mà đúng nghĩa vẫn được nhé.</p>
        <div class="mr-actions">${button('again','Cùng mẹ làm mẫu')}${button('helped','Có gợi ý')}${t.help?'':button('known','Tự làm được ✓','mr-main')}${button('skip','Để hôm khác')}</div>`:
        `<form class="mr-form"><input aria-label="Câu trả lời tiếng Anh" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="250" placeholder="Gõ nếu con muốn…" value="${e(t.value||'')}">
          <button type="submit" class="mr-main">Kiểm tra</button></form>
        <div role="status">${t.message?e(t.message):''}${t.help?`<p>Gợi ý · ${e(hint)}</p>`:''}</div>
        <div class="mr-actions">${button('hint','Gợi ý')}${button('show','Con đã nói · Xem đáp án')}${button('skip','Để hôm khác')}</div>`}`;
  }
  function result(){
    const n=round.missed.length, attempted=round.list.length-round.skipped;
    if(!attempted)return '<h2>Hẹn con lần sau nhé!</h2><p>Chưa ghi điểm cho lượt này.</p>'+button('menu','Chọn lượt khác');
    return `<h2>Con tự làm được ${attempted-n}/${attempted} thẻ</h2>${round.skipped?`<p>Để hôm khác · ${round.skipped} thẻ</p>`:""}
      ${n?`<p>Mình cùng đọc lại những thẻ này nhé.</p>${round.missed.map(c=>`<p><b>${e(c.en)}</b> · ${e(c.vi)}</p>`).join('')}`:'<p>Giỏi lắm Bông! Con chọn một câu dạy lại cho Sữa nhé.</p>'}
      <div class="mr-actions">${remaining()?button('retry','Dò lại phần chưa nhớ','mr-main'):''}${button('menu','Chọn lượt khác')}</div>`;
  }
  function draw(){
    const c=round?.list[round.index];
    root().innerHTML=`<section class="mom-lesson mr-page" data-size="${state.momReading||'auto'}">
      <a class="mom-back" href="#mom/${program.id}">← Học cùng Mẹ</a>${tools()}
      <section class="mom-card mr-card"><header>${sticker()}<div><h1>Mẹ dò bài</h1><b>${group?e([program.name,group.series,group.label,group.title].filter(Boolean).join(' · ')):e(unit.title_vi)}</b></div></header>
      ${!round?'<a class="mr-link" href="term.html">Ôn học kỳ I →</a><a class="mr-link" href="#island-study">Dò qua tranh · Toán và đọc hiểu lớp 2 →</a>':''}
      ${!round?menu():c?question(c):result()}
      </section><div class="mr-actions">${c?button('menu','Đổi lượt'):''}${directoryLink(program)}${group?.lessons.length>1?'':`<a class="mr-link" href="#mom-lesson/${unit.id}">Về bài học →</a>`}</div></section>`;
    root().querySelector('.mr-form')?.addEventListener('submit',event=>{event.preventDefault();act('check');});
  }
  function act(action){
    const c=round?.list[round.index], t=round?.turn;
    if(action==='play' && c){sayEn(c.say||c.en,c.audio);return;}
    stop();
    if(action==='menu')round=null;
    else if(['retry','quick','words','sentences','listen','all','fresh'].includes(action))begin(action);
    else if(c){
      if(!t.revealed)t.value=root().querySelector('.mr-form input')?.value.trim()||'';
      if(action==='hint')t.help=true;
      if(action==='show')t.revealed=true;
      if(action==='check'){
        t.correct=!!t.value && equivalent(t.value,c.en);
        if(t.correct)t.revealed=true;
        else {
          t.message=t.value?'Chưa trùng câu mẫu. Con thử lại hoặc nhờ Mẹ xem giúp nhé!':'Con gõ câu trả lời hoặc chọn “Xem đáp án” sau khi nói nhé.';
        }
      }
      if(action==='skip'){
        round.skipped++;round.index++;round.turn={};
      }else if(t.revealed && ['known','again','helped'].includes(action)){
        const missed=action!=='known'||!!t.help;
        const skill=round.mode==='listen'?'write':t.value?'spell':c.kind==='word'?'recall':'say';
        observe(state,c.owners[0],c,skill,action==='again'?0:missed?1:2,'review');
        if(missed)round.missed.push(c);
        else chime(true);
        const store=state.momRecall ||= {};
        for(const id of c.owners) (store[id] ||= {})[c.key]={missed,at:Date.now()};
        save();
        round.index++;
        round.turn={};
      }
    }
    draw();
    if(action==='check'&&!t?.revealed)root().querySelector('.mr-form input')?.focus();
    else if(!['show','hint','check'].includes(action))window.scrollTo(0,0);
  }
  return {link,openRoute,directoryLink,act,pending};
}
