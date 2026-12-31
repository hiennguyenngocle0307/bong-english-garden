import {placeDialogues} from './world-dialogues.js?v=world-expansion-20261201-r1';
const stops = ['🌷','🦋','🌳','🍓','⛲','🐇','🍄','🏡'];
const names = ['Cổng hoa','Đồi bướm','Cây cổ thụ','Vườn dâu','Đài phun nước','Nhà thỏ','Rừng nấm','Nhà của Bông'];
const prizes = ['🌻','🦄','🌈','👑'];
const trailPoints = [[13,72],[30,58],[49,69],[68,55],[85,39],[68,24],[46,31],[25,23]];
const count = x => Number.isSafeInteger(x) && x >= 0 ? x : 0;
export function readTrail(raw={}) {
  return {steps:count(raw?.steps), retries:count(raw?.retries), first:count(raw?.first), missed:raw?.missed===true, arrived:raw?.arrived===true};
}
export function gardenTrail({state,save,questions,escapeHTML:e,modal,toast}) {
  let hint=false, feedback='', showHelp=false;
  const game=()=>state.trail=readTrail(state.trail);
  function question(g) {
    const pool=Object.values(placeDialogues).flatMap(place=>place.turns.map(q=>({prompt_en:place.npc+': '+q.q,prompt_vi:q.v,options:q.options.map(o=>o[0]),ok:q.ok,explanation_vi:q.h})));
    return pool[g.steps%pool.length];
  }
  function board() {
    const g=game(), pos=g.steps%8, lap=Math.floor(g.steps/8), q=question(g);
    const [playerX,playerY]=trailPoints[pos];
    return '<section class="trail"><div class="trail-head"><div><a href="#planets">Sân chơi của Bông</a><h1>Đường mòn nhiệm vụ</h1><p>Đi qua khu vườn, gặp bạn mới và dùng tiếng Anh để mở lối đi tiếp.</p></div><button class="secondary" data-action="trail-help">? Hỏi đáp nhanh</button></div><div class="trail-layout"><div class="trail-map" aria-label="Bản đồ vườn khám phá gồm tám địa điểm"><div class="trail-map-sun">☀️</div><span class="trail-map-sign trail-sign-top">THE STORY GARDEN <small>KHU VƯỜN CÂU CHUYỆN</small></span><svg class="trail-path-art" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true"><path class="trail-path-shadow" d="M130 504 C185 470 210 420 300 406 S408 481 490 483 S604 420 680 385 S825 322 850 273 S744 207 680 168 S525 171 460 217 S310 193 250 161 S136 244 126 343 S80 453 130 504"/><path class="trail-path-line" d="M130 504 C185 470 210 420 300 406 S408 481 490 483 S604 420 680 385 S825 322 850 273 S744 207 680 168 S525 171 460 217 S310 193 250 161 S136 244 126 343 S80 453 130 504"/></svg><div class="trail-meadow-flowers" aria-hidden="true">✿　❀　✿　　　❀　　 ✿　❀</div><div class="trail-center"><span>'+(lap?prizes[(lap-1)%4]:'🌼')+'</span><b>Vòng '+(lap+1)+'</b><small>⭐ '+g.steps+' sao đã gom</small></div>'+stops.map((s,i)=>{
      const [x,y]=trailPoints[i];
      return '<div class="trail-stop '+(i===pos?'current':'')+' '+(i<pos||lap?'visited':'')+'" style="left:'+x+'%;top:'+y+'%" aria-label="'+names[i]+(pos===i?', Bông đang ở đây':'')+'"><span>'+s+'</span><small>'+(i+1)+'</small><b>'+names[i]+'</b></div>'
    }).join('')+'<div class="trail-token" style="left:'+playerX+'%;top:'+playerY+'%" aria-label="Bông và đội đang ở '+names[pos]+'">👧🏻<span>✦</span></div></div><section class="trail-card"><div class="trail-card-top"><span>CHẶNG '+String(pos+1).padStart(2,'0')+' / 08</span><b>⭐ '+g.steps+'</b></div><h2>'+names[pos]+'</h2>'+(g.arrived?'<p role="status">'+(pos===0?'Con đã đi hết một vòng và nhận huy hiệu '+prizes[(lap-1)%4]+'!':'Con đã tới '+names[pos]+' và nhận 1 sao!')+'</p><button class="primary" data-action="trail-start">Mở thử thách ở đây</button>':'<div class="trail-quest"><span class="trail-quest-icon">💬</span><div><small>QUICK TALK · TRÒ CHUYỆN NHANH</small><p lang="en"><b>'+e(q.prompt_en)+'</b></p><p>'+e(q.prompt_vi)+'</p></div></div><div class="trail-options">'+q.options.map((s,i)=>'<button class="secondary" data-action="trail-answer" data-index="'+i+'"><span>'+(i+1)+'</span>'+e(s)+'</button>').join('')+'</div><p role="status">'+(feedback||(g.missed?'Mình thử lại nhé!':''))+'</p>'+(g.missed?'<button class="secondary" data-action="trail-hint">💡 Hướng dẫn</button>':'')+(hint?'<p class="banner">'+e(q.explanation_vi)+' Con đọc lại rồi chọn nhé.</p>':''))+(showHelp?'<details open><summary>Cách chơi</summary><p>Chọn câu trả lời phù hợp để cả đội đi tiếp một địa điểm. Đi hết tám nơi sẽ nhận huy hiệu và mở vòng khám phá mới.</p></details>':'')+'<div class="trail-map-legend"><span>🧭 Đi đúng để mở đường</span><span>🎁 Đủ 8 trạm nhận huy hiệu</span></div></section></div></section>';
  }
  function draw(){document.querySelector('#main').innerHTML=board()}
  function action(name,b){
    const g=game();
    if(name==='trail-help')showHelp=!showHelp;
    if(name==='trail-hint')hint=true;
    if(name==='trail-start'){g.arrived=false;feedback='';hint=false;save()}
    if(name==='trail-answer'&&!g.arrived){
      if(question(g).ok.includes(Number(b.dataset.index))){g.first+=Number(!g.missed);g.steps++;g.arrived=true;g.missed=false;hint=false;feedback=''}
      else {g.missed=true;g.retries++;feedback='Chưa đúng rồi, Bông ơi. Con thử lần nữa hoặc xem hướng dẫn nhé.'}
      save();
    }
    draw();
  }
  function report(){
    const g=game(), lessons=state.completed.length, exams=state.history.filter(h=>h.kind==='exam').length;
    const note=g.steps||g.retries?(g.retries?'Bông đã thử lại '+g.retries+' lần. Mẹ cùng con giải thích một đáp án khó nhé.':'Bông đã chọn đúng ngay lần đầu ở cả '+g.first+' trạm. Mẹ cùng con nói lại một cuộc hội thoại vừa chơi nhé.'):'Mẹ cùng Bông chơi trạm đầu tiên để có nhận xét nhé.';
    return 'Khu vườn tiếng Anh của Bông · '+new Date().toLocaleDateString('vi-VN')+'\nTiến độ tích lũy trên thiết bị này: '+lessons+' chủ đề, '+exams+' lượt luyện thi và '+state.shadowCompleted.length+' chủ đề luyện nhại.\nKhám phá: '+(state.world?.journey?.completed?.length||0)+' công trình, '+(state.world?.journey?.friends?.length||0)+' bạn đồng hành.\nĐường đua: '+Math.floor(g.steps/8)+' vòng hoàn thành, '+g.steps+' sao, '+g.first+' trạm đúng ngay lần đầu.\n'+note;
  }
  const validTime=t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t);
  function family(){return '<section class="family-report"><h3>Báo tiến độ cho phụ huynh</h3><p class="report-text">'+e(report())+'</p><div class="actions"><button class="primary" data-action="family-share">Chia sẻ qua Zalo</button><button class="secondary" data-action="family-copy">Sao chép báo cáo</button></div><p role="status" id="family-status"></p><h3>Nhắc Bông học mỗi ngày</h3><label>Giờ học <input type="time" id="family-time" value="'+(validTime(state.studyTime)?state.studyTime:'19:00')+'"></label><div class="actions"><button class="secondary" data-action="family-time">Lưu giờ nhắc</button><button class="secondary" data-action="family-calendar">Thêm vào lịch điện thoại</button><button class="secondary" data-action="family-off">Tắt nhắc trên trang</button></div><p id="family-clock" role="status">'+(validTime(state.studyTime)?'Đã bật nhắc lúc '+state.studyTime+'. ':'')+'Trang nhắc khi đang mở. Nhập lịch vào điện thoại để nhận nhắc khi đóng trang.</p></section>'}
  async function familyAction(a){
    const status=document.querySelector('#family-status'),clock=document.querySelector('#family-clock');
    if(a==='family-copy'||a==='family-share'){
      if(a==='family-share'&&navigator.share){try{await navigator.share({text:report()});return}catch(err){if(err.name==='AbortError')return}}
      try{await navigator.clipboard.writeText(report());status.textContent='Đã sao chép. Mẹ mở Zalo, chọn phụ huynh và dán báo cáo nhé.'}catch{status.textContent='Mẹ chọn và sao chép phần báo cáo bên trên nhé.'}
      if(a==='family-share'){const link=document.createElement('a');link.href='https://chat.zalo.me/';link.target='_blank';link.rel='noopener';link.textContent=' Mở Zalo';status.append(link)}return;
    }
    if(a==='family-off'){state.studyTime='';save();clock.textContent='Đã tắt nhắc trên trang.';return}
    const t=document.querySelector('#family-time').value;if(!validTime(t)){clock.textContent='Mẹ chọn giờ và phút trước nhé.';return}
    if(a==='family-time'){state.studyTime=t;save();clock.textContent='Sẽ nhắc mỗi ngày lúc '+t+' khi trang đang mở.';return}
    const d=new Date(),[h,m]=t.split(':').map(Number),start=new Date(d);start.setHours(h,m,0,0);if(start<=d)start.setDate(start.getDate()+1);
    const pad=x=>String(x).padStart(2,'0'), date=start.getFullYear()+pad(start.getMonth()+1)+pad(start.getDate());
    const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Bong Garden//VI','BEGIN:VEVENT','UID:bong-garden-daily@bong-english-garden','DTSTAMP:'+d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,''),'DTSTART:'+date+'T'+t.replace(':','')+'00','DURATION:PT15M','RRULE:FREQ=DAILY','SUMMARY:Đến giờ học tiếng Anh cùng Bông','URL:'+location.origin+'/#trail','BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0M','DESCRIPTION:Bông ơi đến giờ vào vườn rồi!','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
    const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));link.download='gio-hoc-cua-bong.ics';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);clock.textContent='Mở tệp lịch vừa tải và xác nhận thêm lịch học hằng ngày.';
  }
  function check(){const d=new Date(),day=d.toLocaleDateString('vi-VN'),time=d.toTimeString().slice(0,5);if(!document.hidden&&time===state.studyTime&&state.reminded!==day){state.reminded=day;save();toast('🌷 Bông ơi, đến giờ học tiếng Anh rồi!')}}
  setInterval(check,15000);document.addEventListener('visibilitychange',check);
  return {board,action,family,familyAction};
}
