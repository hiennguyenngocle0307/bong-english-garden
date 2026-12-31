import {mountOrbit} from './world-orbit-3d.js?v=land1';
import {spaceStops,spaceQuestions} from './world-space-data.js';
import {spaceLessonTotal,sanitizeSpaceTrip,answerSpaceQuestion,currentSpaceQuestion} from './world-space-state.js';

const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

export function createWorldSpace(ctx){
  const $=selector=>document.querySelector(selector),progress=()=>sanitizeSpaceTrip(ctx.progress?.());let message=null,visitIndex=null;
  let view = null, revision = 0, viewIndex = -1;
  function closeOrbit() {
    revision++;view?.dispose();view=null;viewIndex=-1;
  }
  function solarMap(active, index, count) {
    const planets = spaceStops.map((stop,i)=>{
      const name=esc(stop.name[1]), open=i<=index, status=i===active?' current':count>=stop.lastLesson?' complete':'';
      const art=`<i style="--orb:${stop.colour}" aria-hidden="true">${stop.icon}</i><small>${name}</small>`;
      return open ? `<button class="orbit-stop${status}" data-action="world-space-visit" data-stop="${i}" aria-pressed="${i===active}">${art}</button>`
        : `<div class="orbit-stop locked" aria-label="${name} · Chưa mở">${art}</div>`;
    }).join('');
    return `<div class="space-orbit-stage" data-planet="${active}">
      <div class="space-orbit-fallback" aria-hidden="true" style="--orb:${spaceStops[active].colour}"></div>
      <div class="space-orbit-model" aria-label="Mô hình ${esc(spaceStops[active].name[1])}"></div>
      <div class="space-orbit-controls" hidden><button class="secondary" data-action="world-space-left" aria-label="Xoay trái">‹</button><button class="secondary" data-action="world-space-right" aria-label="Xoay phải">›</button></div>
    </div><div class="space-orbit-stops" aria-label="Chọn điểm đến">${planets}</div>`;
  }
  function render(){
    const root=$('#world-panel');if(!root)return;
    const trip=progress(),count=trip.completedLessons,q=currentSpaceQuestion(trip),done=count>=spaceLessonTotal,index=done?spaceStops.length-1:Math.floor(count/4),activeIndex=Math.min(index,Math.max(0,visitIndex??index)),stop=spaceStops[activeIndex],finishedPlaces=Math.floor(count/4);
    const route=spaceStops.map((area,i)=>{const complete=count>=area.lastLesson,unlocked=i<=index,pips=Array.from({length:4},(_,k)=>`<i class="${count>=area.firstLesson+k?'lit':''}"></i>`).join(''),label=`${Math.max(0,Math.min(4,count-area.firstLesson+1))}/4 lessons`;const body=`<span>${complete?'✦':unlocked?area.icon:'🔒'}</span><div><b>${i+1}. ${esc(area.name[1])}</b><small>${complete?`Huy hiệu: ${esc(area.badge[1])}`:unlocked?label:`Mở ở bài ${area.firstLesson}`}</small><div class="space-pips" aria-label="${label}">${pips}</div></div>`;return unlocked?`<button class="space-stop ${i===activeIndex?'current':''} ${complete?'complete':''} unlocked" data-action="world-space-visit" data-stop="${i}" aria-pressed="${i===activeIndex}">${body}</button>`:`<article class="space-stop locked">${body}</article>`}).join('');
    const task=activeIndex<index?`<section class="space-question space-revisit"><span class="space-stop-badge">${stop.icon} ${esc(stop.name[1])} · ĐÃ MỞ</span><h3>Bông đang thăm lại ${esc(stop.name[1])}</h3><p lang="en">${esc(stop.story[0])}</p><aside><b>🔭 Điều Bông đã khám phá</b><span lang="en">${esc(stop.fact[0])}</span><span lang="vi">${esc(stop.fact[1])}</span></aside><button class="primary" data-action="world-space-return">🚀 Đi tiếp đến ${esc(spaceStops[index].name[1])}</button></section>`:q?`<section class="space-question"><div class="space-question-top"><span>BÀI ${q.lesson} / ${spaceLessonTotal} · ${esc(stop.name[1])}</span><button class="secondary" data-action="world-space-listen">♫ Nghe câu hỏi</button></div><h3 lang="en">${esc(q.question[0])}</h3><p lang="vi">${esc(q.question[1])}</p><button class="space-model" data-action="world-space-say">♫ Nghe mẫu & tập nói · ${esc(q.say[0])}</button><div class="space-options" role="group" aria-label="Choose an answer">${q.options.map((option,i)=>`<button data-action="world-space-answer" data-index="${i}"><b>${esc(option[0])}</b><small lang="vi">${esc(option[1])}</small></button>`).join('')}</div>${message?`<p class="space-feedback ${message.ok?'good':'try'}" role="status">${message.ok?'🌟 ':'💡 '}${esc(message.text)}${message.badge?`<b>🏅 ${esc(message.badge[1])}</b>`:''}</p>`:'<p class="space-note">Bông có thể nghe lại và thử bao nhiêu lần cũng được.</p>'}</section>`:`<section class="space-finished"><span>🌠 🪐 ✨</span><h3>Tiểu đội đã khám phá vũ trụ!</h3><p lang="en">Bông explored the Solar System and learned about stars together with her crew.</p><p>Cả 9 điểm đến đã mở sáng. Bông nhận đủ 9 huy hiệu và có thể kể lại điều mình nhớ nhất.</p><button class="primary" data-action="world-close">Về bản đồ</button></section>`;
    // Keep the renderer alive while answering questions at the same stop.
    const previousModel = activeIndex === viewIndex && view ? root.querySelector('.space-orbit-model') : null;
    if(!previousModel)closeOrbit();
    root.innerHTML=`<section class="world-room-panel space-adventure" role="dialog" aria-modal="true" aria-labelledby="space-title"><header><div><span>TIỂU ĐỘI THIÊN VĂN CỦA BÔNG · 9 ĐIỂM ĐẾN</span><h2 id="space-title">🚀 Chuyến du hành qua vũ trụ</h2></div><button class="secondary" data-action="world-close">Về bản đồ</button></header><nav class="world-adventure-tabs"><button class="secondary" data-action="world-team">👑 Tiểu đội của Bông</button><button class="secondary" data-action="world-wardrobe">🎒 Mua đồ cho đội</button><button class="secondary" data-action="world-night-camp">🌙 Rừng Đom Đóm · ${ctx.journey?.()?.forestCamp?.completedNights||0}/99</button></nav><p class="space-intro">Cùng Bông và các bạn bay từ Mặt Trời đến Dải Ngân Hà. Chạm vào điểm đến đã mở để khám phá lại; trả lời đúng để mở hành tinh kế tiếp.</p><div class="space-progress"><b>${count} / ${spaceLessonTotal} câu hỏi</b><span>${finishedPlaces} / 9 điểm đến đã hoàn thành</span><progress max="${spaceLessonTotal}" value="${count}" aria-label="Space trip progress"></progress></div><div class="space-map-wrap">${solarMap(activeIndex,index,count)}<span class="space-explorer-location">🚀 Bông và tiểu đội · ${esc(stop.name[1])}</span></div><div class="space-learning-grid"><section class="space-story-card"><span class="space-stop-badge">${stop.icon} ${esc(stop.name[0])} · ${esc(stop.name[1])}</span><h3>${esc(stop.name[1])}</h3><p lang="en">${esc(stop.story[0])}</p><p lang="vi">${esc(stop.story[1])}</p><aside><b>🔭 Điều Bông khám phá</b><span lang="en">${esc(stop.fact[0])}</span><span lang="vi">${esc(stop.fact[1])}</span></aside></section>${task}</div><section class="space-route"><div><span>BẢN ĐỒ HÀNH TRÌNH</span><h3>Chạm vào hành tinh đã mở để quay lại</h3></div><div class="space-route-grid">${route}</div></section><footer class="space-footer"><span>✦ Huy hiệu hành tinh được lưu trong tiến độ của Bông.</span><button class="secondary" data-action="world-close">Để lát khám phá tiếp</button></footer></section>`;
    const host=root.querySelector('.space-orbit-model');
    const controls=root.querySelector('.space-orbit-controls');
    if(previousModel && host){
      host.replaceWith(previousModel);
      controls.hidden=false;
    } else if(host && typeof window !== 'undefined' && window.WebGLRenderingContext){
      const ticket=revision;
      mountOrbit(host,activeIndex).then(next=>{
        if(ticket!==revision || !host.isConnected){next?.dispose();return;}
        if(next){view=next;viewIndex=activeIndex;controls.hidden=false;}
      }).catch(()=>{});
    }
  }
  function speak(text){if(!text||!window.speechSynthesis||!window.SpeechSynthesisUtterance){ctx.toast?.('Con vẫn có thể đọc câu tiếng Anh trên màn hình nhé.');return}ctx.music?.hold?.('Nhạc tạm dừng để nghe tiếng Anh.');window.speechSynthesis.cancel();const u=new window.SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=.82;const voice=window.speechSynthesis.getVoices?.().find(v=>v.lang?.startsWith('en'));if(voice)u.voice=voice;window.speechSynthesis.speak(u)}
  function action(name,button={}){
    if(name==='world-space-left'||name==='world-space-right'){view?.turn(name.endsWith('left')?-.38:.38);return;}
    if(name==='world-space-visit'){const stop=Number(button.dataset?.stop),trip=progress(),index=trip.completedLessons>=spaceLessonTotal?spaceStops.length-1:Math.floor(trip.completedLessons/4);if(Number.isInteger(stop)&&stop>=0&&stop<=index){visitIndex=stop;message=null;render()}return}
    if(name==='world-space-return'){visitIndex=null;message=null;render();return}
    if(name==='world-space-listen'||name==='world-space-say'){const q=currentSpaceQuestion(progress());if(q)speak(name==='world-space-listen'?q.question[0]:q.say[0]);return}
    if(name!=='world-space-answer')return;
    const result=answerSpaceQuestion(progress(),Number(button.dataset?.index));
    if(!result.correct){message={ok:false,text:result.hint?.[1]||'Con thử lại nhé.'};render();return}
    ctx.save?.(result.trip);visitIndex=null;const next=result.checkpoint&&!result.finished?spaceStops[result.question.stop+1]:null;
    message={ok:true,badge:result.badge,text:result.finished?'Tuyệt vời! Tiểu đội đã cùng nhau khám phá hết vũ trụ.':result.checkpoint?`Cả đội hoàn thành ${spaceStops[result.question.stop].name[1]}! Cổng ${next.name[1]} đã mở.`:`Chính xác! Bông và tiểu đội hoàn thành bài ${result.completedLessons}.`};render();
  }
  function leave(){closeOrbit();window.speechSynthesis?.cancel();message=null;visitIndex=null}
  return {render,action,leave};
}
