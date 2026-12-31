import {forestNightAreas, forestNightQuestions} from './world-night-camp-data.js';
import {forestNightTotal, sanitizeForestCamp, answerForestNight, currentForestNight} from './world-night-camp-state.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

export function createWorldNightCamp(ctx) {
  const progress = () => sanitizeForestCamp(ctx.progress?.()), $ = selector => document.querySelector(selector);
  let notice = null, visitArea = null;

  function art(area, night) {
    const lights = Array.from({length:Math.min(9,4+Math.floor(night/15))},(_,i)=>
      `<i style="--fly-x:${13+(i*31)%76}%;--fly-y:${15+(i*17)%66}%;--fly-delay:${i*-.57}s"></i>`).join('');
    return `<figure class="cozy-art-frame" aria-label="${esc(area.name[1])}">
      <img class="cozy-camp-art" src="assets/kingdom-tour/forest-${area.id}.webp" width="392" height="392" alt="${esc(area.name[1])}">
      <span class="cozy-fireflies" aria-hidden="true">${lights}</span>
    </figure>`;
  }

  function render() {
    const root = $('#world-panel'); if (!root) return;
    const camp = progress(), count = camp.completedNights, q = currentForestNight(camp), done = count >= forestNightTotal;
    const areaIndex = done ? forestNightAreas.length - 1 : Math.floor(count / 11), activeAreaIndex = Math.min(areaIndex, Math.max(0, visitArea ?? areaIndex)), area = forestNightAreas[activeAreaIndex];
    const completedAreas = Math.floor(count / 11);
    const route = forestNightAreas.map((region, i) => {
      const regionDone = count >= region.lastNight, unlocked = i <= areaIndex;
      const pips = Array.from({length: 11}, (_, step) => `<i class="${count >= region.firstNight + step ? 'lit' : ''}" aria-hidden="true"></i>`).join('');
      const body = `<span class="cozy-route-icon">${regionDone ? '✦' : unlocked ? region.icon : '🔒'}</span><div><b>${i + 1}. ${esc(region.name[1])}</b><small>${regionDone ? `✓ Sticker: ${esc(region.badge[1])}` : unlocked ? `${Math.max(0, count - region.firstNight + 1)}/11 đêm` : `Mở ở đêm ${region.firstNight}`}</small><div class="cozy-pips" aria-label="${Math.max(0, Math.min(11, count - region.firstNight + 1))} / 11 nights">${pips}</div></div>`;
      const classes = `cozy-route-stop ${i === activeAreaIndex ? 'current' : ''} ${regionDone ? 'complete' : ''} ${unlocked ? 'unlocked' : 'locked'}`;
      return unlocked ? `<button class="${classes}" data-action="world-night-visit" data-area="${i}" aria-pressed="${i === activeAreaIndex}">${body}</button>` : `<article class="${classes}">${body}</article>`;
    }).join('');
    const question = activeAreaIndex < areaIndex ? `<div class="cozy-question cozy-revisit"><span class="cozy-stop-badge">${area.icon} ${esc(area.name[1])} · ĐÃ MỞ</span><h3>Bông và đội đang khám phá lại vùng này</h3><p lang="en">${esc(area.story[0])}</p><aside><b>🌿 Cùng nhớ lại</b><span lang="en">${esc(area.fact[0])}</span><span lang="vi">${esc(area.fact[1])}</span></aside><button class="primary" data-action="world-night-return">✨ Trở lại đêm ${count + 1}</button></div>` : q ? `<div class="cozy-question"><div class="cozy-question-title"><span>ĐÊM ${q.night} / 99 · ${esc(area.name[1])}</span><button class="secondary" data-action="world-night-listen">♫ Nghe câu hỏi</button></div><h3 lang="en">${esc(q.question[0])}</h3><p lang="vi">${esc(q.question[1])}</p><button class="cozy-say" data-action="world-night-say">♫ Nghe câu mẫu · ${esc(q.say[0])}</button><div class="cozy-answer-options" role="group" aria-label="Chọn câu trả lời">${q.options.map((option, index) => `<button data-action="world-night-answer" data-index="${index}"><b>${esc(option[0])}</b><small lang="vi">${esc(option[1])}</small></button>`).join('')}</div>${notice ? `<p class="cozy-feedback ${notice.correct ? 'is-good' : 'is-try'}" role="status">${notice.correct ? '🌟 ' : '💡 '}${esc(notice.text)}${notice.badge ? `<b>🏅 ${esc(notice.badge[1])}</b>` : ''}</p>` : '<p class="cozy-soft-note">Không có đồng hồ đếm ngược. Trả lời sai thì con xem gợi ý rồi thử lại.</p>'}</div>` : `<div class="cozy-finished"><span>🌌 ✨ 🌌</span><h3>Đêm thứ 99 — đội mình đã về nhà!</h3><p lang="en">Bông and her forest friends made a bright, gentle home together.</p><p>Cả 9 khu rừng đã sáng đèn. Chín sticker được lưu trong hành trình của Bông. Con có thể kể lại chuyến đi với gia đình bất cứ lúc nào.</p><button class="primary" data-action="world-close">Về bản đồ</button></div>`;
    const pips = Math.max(0, Math.min(11, count - area.firstNight + 1));
    root.innerHTML = `<section class="world-room-panel cozy-night-panel" role="dialog" aria-modal="true" aria-labelledby="cozy-night-title"><header><div><span>BÔNG'S LITTLE ENGLISH WORLD · RỪNG ĐOM ĐÓM</span><h2 id="cozy-night-title">99 đêm dưới Rừng Sao</h2></div><button class="secondary" data-action="world-close">Về bản đồ</button></header><p class="cozy-night-intro">Ban ngày mình chuẩn bị cùng đội; mỗi đêm trả lời một câu tiếng Anh để thắp đèn đường. Chạm vùng rừng đã mở để khám phá lại; trả lời đúng để mở chặng mới.</p><div class="cozy-night-progress"><div><b>${count} / 99 đêm</b><span>${completedAreas} / 9 vùng rừng đã mở</span></div><progress max="99" value="${count}" aria-label="Tiến độ 99 đêm"></progress><span>✦ ${count} đốm sáng đã góp cho khu trại</span></div><div class="cozy-night-main"><div class="cozy-camp-scene">${art(area,count)}<span class="cozy-camp-label">🌙 ${esc(area.name[1])} · ${pips}/11</span><span class="cozy-explorer-location">🧒🏻 Bông & tiểu đội · ${esc(area.name[1])}</span><div class="cozy-camp-story"><b>${esc(area.name[0])}</b><p lang="en">${esc(area.story[0])}</p><p lang="vi">${esc(area.story[1])}</p></div><div class="cozy-camp-fact"><b>🌿 Cùng khám phá</b><span lang="en">${esc(area.fact[0])}</span><span lang="vi">${esc(area.fact[1])}</span></div></div>${question}</div><section class="cozy-night-route"><div><span>ĐƯỜNG RỪNG 99 ĐÊM</span><h3>Chạm vùng đã mở để dạo lại cùng tiểu đội</h3></div><div class="cozy-route-grid">${route}</div></section><footer class="cozy-night-footer"><span>🌟 Mỗi chặng tặng Bông một sticker rừng mới.</span><button class="secondary" data-action="world-close">Để lát chơi tiếp</button></footer></section>`;
  }

  function speak(text) {
    if (!text || !window.speechSynthesis || !window.SpeechSynthesisUtterance) { ctx.toast?.('Con vẫn có thể đọc câu trên màn hình nhé.'); return; }
    ctx.music?.hold?.('Nhạc tạm nghỉ để Bông nghe câu tiếng Anh.');
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB'; utterance.rate = .8;
    const voice = window.speechSynthesis.getVoices?.().find(item => item.lang?.startsWith('en'));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  }

  function action(name, button = {}) {
    if (name === 'world-night-visit') { const target = Number(button.dataset?.area), camp = progress(), last = camp.completedNights >= forestNightTotal ? forestNightAreas.length - 1 : Math.floor(camp.completedNights / 11); if (Number.isInteger(target) && target >= 0 && target <= last) { visitArea = target; notice = null; render(); } return; }
    if (name === 'world-night-return') { visitArea = null; notice = null; render(); return; }
    if (name === 'world-night-listen' || name === 'world-night-say') {
      const q = currentForestNight(progress()); if (q) speak(name === 'world-night-listen' ? q.question[0] : q.say[0]);
      return;
    }
    if (name !== 'world-night-answer') return;
    const result = answerForestNight(progress(), Number(button.dataset?.index));
    if (!result.correct) {
      notice = {correct: false, text: result.question?.hint?.[1] || 'Con chọn một câu khác rồi thử lại nhé.'}; render(); return;
    }
    ctx.save?.(result.camp); visitArea = null;
    const nextArea = result.checkpoint && !result.finished ? forestNightAreas[result.question.area + 1] : null;
    notice = {correct: true, badge: result.badge, text: result.finished ? 'Tuyệt vời! Bông đã cùng các bạn hoàn thành cả 99 đêm.' : result.checkpoint ? `Đội mình đã giúp khu ${forestNightAreas[result.question.area].name[1]} sáng đèn. Cổng ${nextArea.name[1]} vừa mở!` : `Đúng rồi! Cả đội qua đêm ${result.completedNights} thật êm đềm.`};
    render();
  }

  function leave() { window.speechSynthesis?.cancel(); notice = null; visitArea = null; }
  return {render, action, leave};
}
