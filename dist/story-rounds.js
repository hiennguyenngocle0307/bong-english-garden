// #rounds: picture-word story rounds. Words first, then pages where pictures sit
// inside the sentences (like a first picture book), character pop-ups, then 5
// questions. 3+ right answers open the next round. Saved in localStorage
// 'bong-rounds-v1' (separate from the garden progress).
import { storyRounds, roundWorlds, levelNames } from './story-rounds-data.js?v=world-tour1';
import { characterSVG } from './story-rounds-art.js?v=rounds-character-stickers-20261205-r2';
import { sceneSVG, pictureHTML, iconSVG } from './story-scenes.js?v=world-tour1';
import { fairy, sparkleBurst, portalGo, magicSound, callKid } from './magic-guide.js?v=magic-20261205-r1';
import { canUse3D } from './world-3d.js?v=lantern1';

const KEY = 'bong-rounds-v1';
const illustratedRounds = new Set(['three-pigs','goldilocks','red-hood','gingerbread','lion-mouse','tortoise-hare','beanstalk','ugly-duckling','cinderella','elves-shoemaker','snow-white','princess-pea']);
const pigSticker = { pig: 'pig-straw', pig1: 'pig-straw', pig2: 'pig-straw', pig3: 'pig-glasses', wolf: 'wolf', straw: 'house-straw', sticks: 'house-sticks', bricks: 'house-brick', house: 'brick-house' };
const pigStickerHTML = key => pigSticker[key] ? `<img class="rc-picture-sticker" src="assets/life-town-stickers/${pigSticker[key]}.webp" alt="" aria-hidden="true">` : '';
const escAttr = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const storyArt = (r, pageIndex) => illustratedRounds.has(r.id)
  ? `<img class="rc-story-art" src="assets/story-island/${r.id === 'goldilocks' && pageIndex === 0 ? 'goldilocks-cover-flat' : `${r.id}-page-${pageIndex + 1}`}.webp" alt="${escAttr(r.title[1])} · Cảnh ${pageIndex + 1}" ${pageIndex ? 'loading="lazy"' : 'fetchpriority="high"'}>`
  : pictureHTML(r, pageIndex);
const storyCover = r => r.id === 'three-pigs'
  ? `<img class="rc-story-cover" src="assets/story-island/three-pigs-cover.webp" alt="Ba chú heo con trước những ngôi nhà rơm, gỗ và gạch" loading="lazy">`
  : illustratedRounds.has(r.id)
  ? `<img class="rc-story-cover" src="assets/story-island/${r.id === 'three-pigs' ? 'three-pigs-cover' : r.id === 'goldilocks' ? 'goldilocks-cover-flat' : `${r.id}-page-1`}.webp" alt="Minh họa truyện ${escAttr(r.title[1])}" loading="lazy">`
  : sceneSVG(r, 0);
const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); return { done: s.done && typeof s.done === 'object' ? s.done : {}, vi: s.vi !== false }; } catch { return { done: {}, vi: true }; } };
const persist = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };

export function roundsSummary() {
  const s = load(), done = storyRounds.filter(r => s.done[r.id]?.correct >= 3).length;
  const next = storyRounds.find(r => !(s.done[r.id]?.correct >= 3)) || storyRounds[storyRounds.length - 1];
  return { done, total: storyRounds.length, next };
}

export function createStoryRounds({ escapeHTML: e, toast }) {
  let state = load(), story = null, step = 0, quiz = null, root = null, speaking = 0, popTimer = 0, island = null, islandGen = 0, turn = '';
  const spoken = new Set();
  const $ = s => document.querySelector(s);
  const unlocked = i => i === 0 || state.done[storyRounds[i - 1].id]?.correct >= 3;
  const plain = (t, words) => t.replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g, (_, k, alt) => alt || (words.find(w => w.key === k)?.en ?? k));
  const rebus = (t, words) => e(t).replace(/\[([^\]|]+)(?:\|([^\]]+))?\]/g, (_, k, alt) => { const w = words.find(w => w.key === k); return w ? `<span class="rb"><i aria-hidden="true">${story?.id === 'three-pigs' ? pigStickerHTML(k) || iconSVG(w) : iconSVG(w)}</i><b>${e(alt || w.en)}</b></span>` : e(alt || k); });
  const pageWords = (p, words) => { const keys = new Set(); p.lines.forEach(([en]) => en.replace(/\[([^\]|]+)/g, (_, k) => keys.add(k))); return words.filter(w => keys.has(w.key)); };
  const optIcon = (o, words) => {
    if (!o.e) return '';
    if (story?.id === 'three-pigs') {
      const key = /wolf/i.test(o.t) ? 'wolf' : /pig/i.test(o.t) ? 'pig' : /straw/i.test(o.t) ? 'straw' : /stick/i.test(o.t) ? 'sticks' : /brick/i.test(o.t) ? 'bricks' : '';
      if (key) return `<i aria-hidden="true">${pigStickerHTML(key)}</i>`;
    }
    const w = words.find(w => w.emoji === o.e); if (w) return `<i aria-hidden="true">${iconSVG(w)}</i>`;
    const parts = Intl.Segmenter ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(o.e)].map(x => x.segment) : Array.from(o.e);
    const one = parts.length > 1 && parts.every(x => x === parts[0]) ? words.find(w => w.emoji === parts[0]) : null;
    if (one) return `<i class="rc-many" aria-hidden="true">${parts.map(() => iconSVG(one)).join('')}</i>`;
    return `<i class="rc-emo-opt" aria-hidden="true">${o.e}</i>`;
  };

  // ---------- sound ----------
  function voice() { const vs = speechSynthesis.getVoices(); return vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)); }
  function say(text, rate = 0.85) {
    return new Promise(res => {
      if (!('speechSynthesis' in window)) return res();
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = rate; const v = voice(); if (v) u.voice = v;
      u.onend = u.onerror = () => res(); speechSynthesis.speak(u); setTimeout(res, 2500 + text.length * 120);
    });
  }
  function chime(ok) {
    try { const A = window.AudioContext || window.webkitAudioContext; const c = chime.c || (chime.c = new A()); const now = c.currentTime;
      (ok ? [660, 880, 1175] : [300, 220]).forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(0.0001, now + i * 0.1); g.gain.exponentialRampToValueAtTime(0.18, now + i * 0.1 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.1 + 0.3); o.connect(g).connect(c.destination); o.start(now + i * 0.1); o.stop(now + i * 0.1 + 0.35); });
    } catch {}
  }
  function stopSound() { speaking++; try { speechSynthesis.cancel(); } catch {} }

  // ---------- shared bits ----------
  const worldsBar = (here = 'rounds') => `<nav class="rc-worlds" aria-label="Các thế giới">
    <span>🌍 Các thế giới của con:</span>
    <a href="city/" data-portal="🏙️ Thành phố Tiếng Anh">🏙️ Thành phố</a><a href="#princess-world" data-portal="👑 Vương quốc công chúa">👑 Vương quốc</a><a href="#rounds" class="${here === 'hub' ? 'here' : ''}" ${here === 'hub' ? 'aria-current="page"' : ''}>📚 Đảo truyện</a>
    <a href="#story-world">✦ Cổ tích & Doraemon</a><a href="#home">🏡 Khu vườn</a></nav>`;
  const portrait = (r, id, cls = '') => { const c = r.cast[id]; const sticker = r.id === 'three-pigs' ? pigStickerHTML(id) : ''; return `<button class="rc-cast ${cls}" data-r="pop" data-who="${id}" aria-label="${e(c.name)}">${sticker || characterSVG(c.art, c.name)}<span>${e(c.name)}</span></button>`; };
  const stars = n => '★'.repeat(n) + '☆'.repeat(3 - n);
  const starsFor = correct => correct >= 5 ? 3 : correct >= 4 ? 2 : correct >= 3 ? 1 : 0;

  // ---------- hub ----------
  function hub() {
    const done = storyRounds.filter(r => state.done[r.id]?.correct >= 3).length, nextWorld = storyRounds.find((r, i) => unlocked(i) && !(state.done[r.id]?.correct >= 3))?.world;
    let html = `<section class="rc rc-hub"><header class="rc-top"><a class="rc-back" href="#home">← Khu vườn</a><div><small>STORY ISLAND · PICTURE STORY ROUNDS</small><h1>Đảo truyện tranh</h1></div><div class="rc-score">📚 ${done}/${storyRounds.length} vòng</div></header>
      <a class="sky-lantern-entry" href="#lantern-story">🏮 Truyện chơi mới · Chiếc đèn bên suối →</a>
      <div class="rc-how"><b>Cách chơi:</b> 1) Xem <i>Từ mới có hình</i> · 2) Đọc truyện: chạm câu để nghe, chạm nhân vật để nói chuyện · 3) Trả lời <b>5 câu hỏi</b>. Đúng từ 3 câu là qua vòng mới!</div>
      <div class="rc-island" id="rc-island"><div class="rc-island-hint">🏝️ Chạm vào một vùng đất để chọn truyện · kéo để xoay đảo · cửa phép bên bờ dẫn sang Thành phố và Vương quốc</div><div class="rc-island-legend">${Object.entries(roundWorlds).map(([id, w]) => `<button data-r="world" data-world="${id}" class="${id === nextWorld ? 'next' : ''}">${id === nextWorld ? '✨ ' : ''}${w.emoji} ${e(w.name)}</button>`).join('')}</div></div>
      ${worldsBar('hub')}`;
    for (const lv of ['starters', 'movers', 'flyers']) {
      html += `<h2 class="rc-level rc-${lv}">${levelNames[lv]}</h2><ol class="rc-path">`;
      storyRounds.forEach((r, i) => {
        if (r.level !== lv) return;
        const d = state.done[r.id], open = unlocked(i), w = roundWorlds[r.world];
        html += `<li data-world="${r.world}"><button class="rc-round ${open ? '' : 'locked'} ${d?.correct >= 3 ? 'won' : ''}" data-r="open" data-id="${r.id}" ${open ? '' : 'aria-disabled="true"'}>
          <span class="rc-num">Vòng ${i + 1}</span>
          <span class="rc-cover rc-w-${r.world}">${storyCover(r)}${open ? '' : '<span class="rc-lock" aria-hidden="true">🔒</span>'}</span>
          <b lang="en">${e(r.title[0])}</b><small>${e(r.title[1])}</small>
          <span class="rc-meta">${w.emoji} ${e(w.name)} · ${open ? (d ? `<span class="rc-stars">${stars(d.stars)}</span> ${d.correct}/5` : '✨ Mới') : '🔒 Qua vòng trước'}</span></button></li>`;
      });
      html += '</ol>';
    }
    html += `</section>`;
    return html;
  }

  // ---------- story steps ----------
  // step 0 = words, 1..n = pages, n+1 = quiz, n+2 = result
  function storyHTML() {
    const r = story, n = r.pages.length, w = roundWorlds[r.world];
    const dots = [`<span class="${step === 0 ? 'on' : step > 0 ? 'ok' : ''}">Từ mới</span>`].concat(r.pages.map((_, i) => `<span class="${step === i + 1 ? 'on' : step > i + 1 ? 'ok' : ''}">${i + 1}</span>`), [`<span class="${step === n + 1 ? 'on' : step > n + 1 ? 'ok' : ''}">5 câu hỏi</span>`]).join('');
    let body = '';
    if (step === 0) {
      body = `<div class="rc-book rc-w-${r.world}"><div class="rc-words-head"><h2>Từ mới trong truyện</h2><p>Chạm vào hình để nghe. Trong truyện, các hình này sẽ xuất hiện giữa câu.</p><button class="rc-btn ghost" data-r="say-words">🔊 Nghe tất cả</button></div>
        <div class="rc-words">${r.words.map(x => `<button class="rc-word" data-r="say" data-text="${e(x.en)}"><i aria-hidden="true">${iconSVG(x)}</i><b lang="en">${e(x.en)}</b><small>${e(x.vi)}</small></button>`).join('')}</div>
        <div class="rc-cast-row"><span>Nhân vật:</span>${Object.keys(r.cast).map(id => portrait(r, id, 'small')).join('')}</div></div>
        <div class="rc-nav"><a class="rc-btn ghost" href="#rounds">← Chọn vòng khác</a><button class="rc-btn" data-r="next">Đọc truyện →</button></div>`;
    } else if (step <= n) {
      const p = r.pages[step - 1];
      const pw = pageWords(p, r.words);
      body = `<div class="rc-book rc-spread rc-w-${r.world}"><div class="rc-leftpage"><div class="rc-illus">${storyArt(r, step - 1)}<span class="rc-illus-hint">🖼 Cảnh ${step}/${n}</span><div class="rc-illus-cast">${p.cast.map(id => portrait(r, id, 'mini')).join('')}</div></div>
        ${pw.length ? `<div class="rc-gloss"><b>Picture words</b>${pw.map(x => `<button class="rc-gw" data-r="say" data-text="${e(x.en)}"><i aria-hidden="true">${iconSVG(x)}</i><span lang="en">${e(x.en)}</span></button>`).join('')}</div>` : ''}</div>
        <div class="rc-rightpage"><div class="rc-page"><p class="rc-pageno">Trang ${step}/${n}</p>${p.lines.map(([en, vi], i) => `<button class="rc-line" data-r="line" data-i="${i}"><span lang="en">${rebus(en, r.words)}</span>${state.vi ? `<small>${e(vi)}</small>` : ''}</button>`).join('')}</div>
        <div class="rc-tools"><button class="rc-btn ghost" data-r="read-page">🔊 Nghe cả trang</button><button class="rc-btn ghost" data-r="vi">${state.vi ? 'Ẩn' : 'Hiện'} tiếng Việt</button>${p.pop ? `<button class="rc-btn ghost" data-r="pop" data-who="${p.pop[0]}">💬 ${e(r.cast[p.pop[0]].name)} nói gì?</button>` : ''}</div></div></div>
        <div class="rc-nav"><button class="rc-btn ghost" data-r="prev">← Trang trước</button><button class="rc-btn" data-r="next">${step === n ? 'Trả lời 5 câu hỏi →' : 'Trang sau →'}</button></div>`;
    } else if (step === n + 1) {
      const q = r.questions[quiz.i], picked = quiz.picked;
      body = `<div class="rc-book rc-quiz rc-w-${r.world}"><div class="rc-qhead"><span>Câu ${quiz.i + 1}/5</span><span class="rc-qdots">${r.questions.map((_, i) => `<i class="${i < quiz.i ? (quiz.right[i] ? 'ok' : 'no') : i === quiz.i ? 'on' : ''}"></i>`).join('')}</span><span>✅ ${quiz.right.filter(Boolean).length}</span></div>
        <h2 lang="en"><button class="rc-say" data-r="say" data-text="${e(q.q)}" aria-label="Nghe câu hỏi">🔊</button> ${e(q.q)}</h2>${state.vi ? `<p class="rc-qvi">${e(q.vi)}</p>` : ''}
        <div class="rc-options">${q.options.map((o, i) => `<button class="rc-opt ${picked == null ? '' : i === q.answer ? 'right' : i === picked ? 'wrong' : 'dim'}" data-r="pick" data-i="${i}" ${picked == null ? '' : 'disabled'}>${optIcon(o, r.words)}<b lang="en">${e(o.t)}</b></button>`).join('')}</div>
        ${picked == null ? '<p class="rc-hint">Chưa chắc? Bấm “Xem lại truyện” rồi quay lại nhé.</p>' : `<div class="rc-why ${picked === q.answer ? 'ok' : 'no'}"><b>${picked === q.answer ? 'Đúng rồi! 🎉' : 'Chưa đúng, mình xem lại nhé:'}</b> ${e(q.why)}</div>`}</div>
        <div class="rc-nav"><button class="rc-btn ghost" data-r="review">📖 Xem lại truyện</button>${picked == null ? '' : `<button class="rc-btn" data-r="qnext">${quiz.i === 4 ? 'Xem kết quả →' : 'Câu tiếp →'}</button>`}</div>`;
    } else {
      const correct = quiz.right.filter(Boolean).length, st = starsFor(correct), idx = r.idx, next = storyRounds[idx + 1], pass = correct >= 3;
      const hero = Object.keys(r.cast)[0];
      body = `<div class="rc-book rc-result rc-w-${r.world}"><div class="rc-result-cast">${portrait(r, hero)}</div><h2>${pass ? 'Hoàn thành vòng ' + (idx + 1) + '!' : 'Gần được rồi!'}</h2>
        <p class="rc-big-stars">${stars(st)}</p><p>Con trả lời đúng <b>${correct}/5</b> câu.${pass ? ' Giỏi quá!' : ' Cần đúng 3 câu để qua vòng. Đọc lại truyện một lần nữa nhé.'}</p>
        <p class="rc-world-link">${w.emoji} Truyện này ở <b>${e(w.name)}</b>. <a href="${w.link}" data-portal="${e(w.linkLabel)}">Ghé ${e(w.linkLabel)} →</a></p>
        ${pass ? `<button class="rc-portal" data-r="portal" data-id="${next ? next.id : ''}"><span class="rc-portal-pic">${next ? sceneSVG(next, 0) : ''}</span><span class="rc-portal-text"><b>✨ Cánh cổng phép thuật đã mở!</b><small>${next ? `Chạm để bay sang Vòng ${idx + 2}: <span lang="en">${e(next.title[0])}</span> · ${roundWorlds[next.world].emoji} ${e(roundWorlds[next.world].name)}` : 'Con đã đi hết các vòng! Chạm để về Đảo truyện.'}</small></span></button>` : ''}</div>
        <div class="rc-nav"><button class="rc-btn ghost" data-r="restart">📖 Đọc lại</button><button class="rc-btn ghost" data-r="requiz">🔁 Làm lại câu hỏi</button>${pass ? '' : `<a class="rc-btn" href="#rounds">Về bản đồ vòng</a>`}</div>`;
    }
    return `<section class="rc rc-story"><header class="rc-top"><a class="rc-back" href="#rounds">← Các vòng</a><div><small>${levelNames[r.level].toUpperCase()} · VÒNG ${r.idx + 1}</small><h1 lang="en">${e(r.title[0])}</h1><p>${e(r.title[1])}</p></div><div class="rc-steps">${dots}</div></header>${body}${worldsBar('story')}<div class="rc-pop" id="rc-pop" hidden></div></section>`;
  }

  function draw() {
    if (!root) return;
    disposeIsland();
    root.innerHTML = story ? storyHTML() : hub();
    if (!story) mountIsland();
    if (turn) { root.querySelector('.rc-book')?.classList.add('rc-turn-' + turn); magicSound('flip'); turn = ''; }
    root.scrollIntoView?.({ block: 'start' });
    guide();
    // Keep the open-book spread clear. Character dialogue stays available from its tap button.
  }

  // ---------- Bà Tiên: what to do now, and a hint when the child is stuck ----------
  const btn = sel => root?.querySelector(sel);
  function guide() {
    if (!root) return;
    const f = fairy().show('br'), k = callKid();
    requestAnimationFrame(() => f.avoidBottom());
    const once = key => { if (spoken.has(key)) return false; spoken.add(key); return true; };
    if (!story) {
      const i = storyRounds.findIndex((r, i) => unlocked(i) && !(state.done[r.id]?.correct >= 3)), nx = storyRounds[i] || storyRounds[0], w = roundWorlds[nx.world];
      f.say(`${k}! Cột sáng trên đảo chỉ truyện tiếp theo ở ${w.name}. Chạm vào ô truyện có mũi tên vàng nhé!`, { target: btn(`.rc-round[data-id="${nx.id}"]`), voice: once('hub'), hold: 12000 });
      f.idle(16000, () => f.say('Kéo xuống rồi chạm vào ô truyện đang phát sáng nhé!', { target: btn(`.rc-round[data-id="${nx.id}"]`) }));
      return;
    }
    const n = story.pages.length, nextBtn = () => btn('[data-r="next"]');
    if (step === 0) {
      f.say(`${k}, chạm vào từng hình để nghe từ mới nhé!`, { target: btn('.rc-word'), voice: once('words') });
      f.idle(12000, () => f.say('Nghe xong rồi thì bấm “Đọc truyện” để mở sách nhé!', { target: nextBtn() }));
    } else if (step <= n) {
      const p = story.pages[step - 1], hot = btn('.sc-hot') || btn('.sc-who');
      const first = step === 1 ? 'Chạm vào câu để nghe đọc. ' : '';
      f.say(`${first}Chạm vào đồ vật và nhân vật trong tranh nhé!`, { target: hot, voice: !p.pop && once('page'), hold: 7000 });
      f.idle(14000, () => f.say(step === n ? 'Đọc xong rồi! Bấm nút này để trả lời 5 câu hỏi nhé!' : 'Đọc xong trang này rồi thì bấm “Trang sau” để lật trang nhé!', { target: nextBtn() }));
    } else if (step === n + 1) {
      if (quiz.picked == null) {
        f.say(quiz.i === 0 ? 'Bấm loa để nghe câu hỏi, rồi chạm vào đáp án đúng nhé!' : 'Câu tiếp theo! Con nghe rồi chọn nhé.', { target: btn('.rc-say'), voice: once('quiz'), hold: 6000 });
        f.idle(15000, () => f.say('Chưa chắc thì bấm “Xem lại truyện” nhé, không sao đâu!', { target: btn('[data-r="review"]') }));
      } else {
        const ok = quiz.picked === story.questions[quiz.i].answer;
        f.say(ok ? 'Giỏi quá! Bấm nút sáng để sang câu tiếp nhé.' : 'Không sao! Con đọc lời giải thích rồi bấm nút sáng nhé.', { target: btn('[data-r="qnext"]'), voice: false, hold: 6000 });
        f.idle(0, null);
      }
    } else {
      const pass = quiz.right.filter(Boolean).length >= 3;
      f.say(pass ? `Tuyệt vời! Cổng ánh sáng đã mở. Chạm vào cổng để sang truyện mới nhé!` : `${k}, mình đọc lại truyện rồi thử lại nhé. Bà tin con!`, { target: btn(pass ? '.rc-portal' : '[data-r="restart"]'), voice: true, hold: 12000 });
      f.idle(0, null);
    }
  }

  // tapping inside the page picture
  function tapPicture(ev, el) {
    sparkleBurst(ev.clientX, ev.clientY); magicSound('sparkle'); fairy().clear();
    el.classList.remove('sc-tap'); void el.getBoundingClientRect(); el.classList.add('sc-tap'); setTimeout(() => el.classList.remove('sc-tap'), 800);
    if (el.classList.contains('sc-who')) { pop(el.dataset.who); return; }
    const w = story.words.find(x => x.key === el.dataset.word); if (!w) return;
    stopSound(); say(w.en);
    const chip = [...root.querySelectorAll('.rc-gw')].find(b => b.dataset.text === w.en);
    if (chip) { chip.classList.remove('rc-glow'); void chip.offsetWidth; chip.classList.add('rc-glow'); }
  }
  function parallax(ev) {
    const st = ev.target.closest?.('.rc-illus')?.querySelector('.sc-stack'); if (!st) return;
    const r = st.getBoundingClientRect(); st.style.setProperty('--px', ((ev.clientX - r.left) / r.width * 2 - 1).toFixed(3)); st.style.setProperty('--py', ((ev.clientY - r.top) / r.height * 2 - 1).toFixed(3));
  }

  function pop(who, en, vi) {
    const r = story, c = r.cast[who]; if (!c) return;
    if (!en) { const own = r.pages.flatMap(p => p.pop && p.pop[0] === who ? [p.pop] : []); const pick = own[0]; en = pick ? pick[1] : `Hello! I am ${c.name}.`; vi = pick ? pick[2] : `Xin chào! Mình là ${c.vi}.`; }
    const box = $('#rc-pop'); if (!box) return;
    box.innerHTML = `<div class="rc-pop-card" role="dialog" aria-label="${e(c.name)}"><div class="rc-pop-art">${characterSVG(c.art, c.name)}</div><div class="rc-bubble"><small>${e(c.name)} · ${e(c.vi)}</small><p lang="en">${e(en)}</p>${state.vi ? `<span>${e(vi)}</span>` : ''}<div><button class="rc-btn ghost" data-r="say" data-text="${e(en)}">🔊 Nghe lại</button><button class="rc-btn" data-r="unpop">OK</button></div></div></div>`;
    box.hidden = false; requestAnimationFrame(() => box.classList.add('show'));
    say(en, 0.9);
  }
  function unpop() { const box = $('#rc-pop'); if (box) { box.classList.remove('show'); box.hidden = true; } }

  async function readPage() {
    const my = ++speaking, p = story.pages[step - 1];
    for (let i = 0; i < p.lines.length; i++) {
      if (my !== speaking) return;
      highlight(i); await say(plain(p.lines[i][0], story.words));
    }
    highlight(-1);
  }
  function highlight(i) { document.querySelectorAll('.rc-line').forEach((b, k) => b.classList.toggle('reading', k === i)); }

  function open(id) {
    const i = storyRounds.findIndex(r => r.id === id); if (i < 0) return hubGo();
    if (!unlocked(i)) { toast?.('Con hoàn thành vòng trước (đúng 3/5 câu) để mở vòng này nhé.'); return; }
    story = { ...storyRounds[i], seen: new Set(), idx: i }; step = 0; quiz = null; draw();
  }
  function hubGo() { story = null; draw(); }

  function onClick(ev) {
    const hot = story && ev.target.closest?.('.sc-hot, .sc-who');
    if (hot) { tapPicture(ev, hot); return; }
    const pl = ev.target.closest('a[data-portal]');
    if (pl) { ev.preventDefault(); stopSound(); portalGo(pl.getAttribute('href'), { x: ev.clientX, y: ev.clientY, label: '✨ ' + pl.dataset.portal }); return; }
    const b = ev.target.closest('[data-r]');
    if (!b) { if (ev.target.id === 'rc-pop') unpop(); return; }
    const a = b.dataset.r;
    if (a === 'world') { showWorld(b.dataset.world); return; }
    if (a === 'open') { ev.preventDefault(); if (story?.id !== b.dataset.id) location.hash = 'rounds/' + b.dataset.id; else { story = null; open(b.dataset.id); } return; }
    if (!story && a !== 'say') return;
    if (a === 'say') { stopSound(); say(b.dataset.text); return; }
    if (a === 'say-words') { stopSound(); const my = speaking; (async () => { for (const w of story.words) { if (my !== speaking) return; await say(w.en, 0.8); } })(); return; }
    if (a === 'pop') { pop(b.dataset.who); return; }
    if (a === 'unpop') { unpop(); return; }
    if (a === 'line') { stopSound(); const i = +b.dataset.i; highlight(i); say(plain(story.pages[step - 1].lines[i][0], story.words)).then(() => highlight(-1)); return; }
    if (a === 'read-page') { stopSound(); readPage(); return; }
    if (a === 'vi') { state.vi = !state.vi; persist(state); draw(); return; }
    if (a === 'portal') { stopSound(); const id = b.dataset.id, nx = storyRounds.find(r => r.id === id); portalGo(() => { location.hash = id ? 'rounds/' + id : 'rounds'; }, { x: ev.clientX, y: ev.clientY, label: nx ? `✨ ${nx.title[1]}` : '✨ Đảo truyện tranh' }); return; }
    if (a === 'next') { stopSound(); if (step >= 1 && step < story.pages.length) turn = 'next'; step++; if (step === story.pages.length + 1 && !quiz) quiz = { i: 0, picked: null, right: [] }; draw(); return; }
    if (a === 'prev') { stopSound(); if (step > 1) turn = 'prev'; step = Math.max(0, step - 1); draw(); return; }
    if (a === 'review') { stopSound(); quiz.back = true; step = 1; draw(); return; }
    if (a === 'pick') {
      const q = story.questions[quiz.i], i = +b.dataset.i; quiz.picked = i; quiz.right[quiz.i] = i === q.answer; chime(i === q.answer);
      draw(); if (i === q.answer) { const hero = Object.keys(story.cast)[quiz.i % Object.keys(story.cast).length]; setTimeout(() => pop(hero, ['Well done!', 'Great job!', 'Super!', 'You are right!', 'Fantastic!'][quiz.i], 'Giỏi lắm!'), 250); }
      return;
    }
    if (a === 'qnext') {
      unpop(); if (quiz.i < 4) { quiz.i++; quiz.picked = null; draw(); return; }
      const correct = quiz.right.filter(Boolean).length, before = state.done[story.id];
      if (!before || correct >= before.correct) state.done[story.id] = { correct, stars: starsFor(correct), at: Date.now() };
      persist(state); step = story.pages.length + 2; draw();
      if (correct >= 3) chime(true);
      return;
    }
    if (a === 'restart') { step = 0; quiz = null; story.seen = new Set(); draw(); return; }
    if (a === 'requiz') { quiz = { i: 0, picked: null, right: [] }; step = story.pages.length + 1; draw(); return; }
  }

  function disposeIsland() { islandGen++; try { island?.dispose(); } catch {} island = null; }
  function mountIsland() {
    const host = root?.querySelector('#rc-island'); if (!host) return;
    if (!canUse3D()) { host.classList.add('flat'); return; }
    const gen = islandGen, worlds = {};
    for (const [id, w] of Object.entries(roundWorlds)) { const list = storyRounds.filter(r => r.world === id); worlds[id] = { ...w, total: list.length, done: list.filter(r => state.done[r.id]?.correct >= 3).length }; }
    let look = { gender: 'girl' };
    try { const city = JSON.parse(localStorage.getItem('bong-city-v1') || '{}').look || {}, prof = JSON.parse(localStorage.getItem('bong-garden-profile') || '{}'); const n = (v, m, d) => Number.isInteger(v) && v >= 0 && v <= m ? v : d; look = { skin: n(city.skin, 5, 0), hair: n(city.hair, 7, 0), shirt: n(city.shirt, 7, prof.gender === 'boy' ? 1 : 0), hat: typeof city.hat === 'string' ? city.hat : 'none', pet: 'none', gender: prof.gender === 'boy' ? 'boy' : 'girl' }; } catch {}
    host.classList.add('loading');
    const nx = storyRounds.find((r, i) => unlocked(i) && !(state.done[r.id]?.correct >= 3));
    import('./story-island-3d.js?v=lantern1').then(m => m.createIsland(host, { worlds, look, highlight: nx?.world }, pickIsland)).then(v => {
      if (gen !== islandGen || !host.isConnected) { v.dispose(); return; }
      island = v; host.classList.remove('loading'); host.classList.add('ready'); window.__island = v;
    }).catch(err => { console.warn('Story island 3D unavailable', err); host.classList.remove('loading'); host.classList.add('flat'); });
  }
  function pickIsland(p) {
    if (p.kind === 'link') { portalGo(p.href, { x: p.x, y: p.y, label: p.href.startsWith('city') ? '✨ Thành phố Tiếng Anh' : '✨ Vương quốc công chúa' }); return; }
    if (p.kind === 'world') showWorld(p.id);
  }
  function showWorld(id) {
    const w = roundWorlds[id]; if (!w || !root) return;
    const cards = [...root.querySelectorAll(`li[data-world="${id}"]`)];
    root.querySelectorAll('.rc-path li').forEach(li => li.classList.toggle('rc-dim', li.dataset.world !== id));
    root.querySelectorAll('.rc-island-legend button').forEach(b => b.classList.toggle('on', b.dataset.world === id));
    toast?.(`${w.emoji} ${w.name}: ${cards.length} truyện. Chọn một truyện bên dưới nhé!`);
    cards[0]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    cards.forEach(li => { li.classList.remove('rc-flash'); void li.offsetWidth; li.classList.add('rc-flash'); });
  }
  function render(arg) {
    leave(); state = load();
    $('#main').innerHTML = '<div id="rc-root"></div>'; root = $('#rc-root'); root.addEventListener('click', onClick); root.addEventListener('pointermove', parallax);
    document.body.classList.add('rounds-active');
    if (arg) open(decodeURIComponent(arg)); else { story = null; draw(); }
  }
  function leave() { disposeIsland(); stopSound(); clearTimeout(popTimer); if (root) { root.removeEventListener('click', onClick); root.removeEventListener('pointermove', parallax); } try { fairy().hide(); } catch {} root = null; story = null; document.body.classList.remove('rounds-active'); }
  return { render, leave };
}
