// "Học cùng Mẹ" — bài học từng bước (5 chặng) cho Bông.
// Chỉ chứa giao diện + logic chạy bài. Nội dung bài nằm ở mom-lessons-data.js.
// Routes: #mom[/programId]  ·  #mom-lesson/<unitId>
import { MOM_PROGRAMS, MOM_STEPS } from './mom-lessons-data.js?v=mom-20261206-r1';
import { characterSVG } from './story-rounds-art.js?v=rounds-20261205-r1';

const MOM_ART = { kind: 'woman', hair: '#3b2a20', hairStyle: 'long', outfit: '#f28cb1', acc: 'flower' };
const PRAISE = ['Giỏi lắm con yêu!', 'Đúng rồi, Bông giỏi quá!', 'Tuyệt vời, con nghe rất kỹ!', 'Mẹ tự hào về con!', 'Chính xác luôn, con yêu!'];
const pickOne = a => a[Math.floor(Math.random() * a.length)];
const joinParts = parts => parts.join(' ').replace(/\s+([.?!,])/g, '$1').replace(/\s+/g, ' ').trim();

export function findMomUnit(id) {
  for (const p of MOM_PROGRAMS) for (const u of p.units) if (u.id === id) return { program: p, unit: u };
  return null;
}

export function createMomLessons({ state, save, toast, escapeHTML: e, root = () => document.querySelector('#main'), onComplete = () => {} }) {
  let audio = null, L = null, viVoice;
  const store = () => (state.momLessons && typeof state.momLessons === 'object' ? state.momLessons : (state.momLessons = {}));
  const rec = id => store()[id] || {};

  // ------------------------------------------------------------ sound
  function stop() { try { audio?.pause(); } catch {} audio = null; try { speechSynthesis.cancel(); } catch {} }
  function tts(text, lang = 'en-US', rate = 0.85) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = rate;
      const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()) && (lang !== 'en-US' || /en[-_](US|GB)/i.test(v.lang)));
      if (v) u.voice = v;
      speechSynthesis.speak(u); return true;
    } catch { return false; }
  }
  function sayEn(text, src) {
    stop();
    if (!src) { if (!tts(text)) toast('Máy chưa đọc được tiếng Anh. Mẹ đọc mẫu giúp con nhé!'); return; }
    const a = new Audio(src); audio = a;
    a.onerror = () => { if (audio === a) tts(text); };
    a.play().catch(() => { if (audio === a) tts(text); });
  }
  function hasViVoice() {
    if (viVoice === undefined) { try { const vs = speechSynthesis.getVoices(); if (vs.length) viVoice = vs.some(v => /^vi/i.test(v.lang)); } catch { viVoice = false; } }
    return !!viVoice;
  }
  function chime(ok) {
    try {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return; chime.ctx ||= new C(); const ctx = chime.ctx;
      (ok ? [660, 880, 1175] : [392, 330]).forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = f; const t = ctx.currentTime + i * 0.11; g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.28); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.3); });
    } catch {}
  }
  function stars(el, n = 12) {
    const host = document.body, r = (el || root()).getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span'); s.className = 'mom-star-burst'; s.textContent = pickOne(['⭐', '🌟', '✨', '💖']);
      const ang = (Math.PI * 2 * i) / n, d = 70 + Math.random() * 70;
      s.style.left = cx + 'px'; s.style.top = cy + 'px'; s.style.setProperty('--dx', Math.cos(ang) * d + 'px'); s.style.setProperty('--dy', Math.sin(ang) * d + 'px');
      host.appendChild(s); setTimeout(() => s.remove(), 1000);
    }
  }
  function starRain() {
    for (let i = 0; i < 36; i++) {
      const s = document.createElement('span'); s.className = 'mom-star-rain'; s.textContent = pickOne(['⭐', '🌟', '🏆', '🌸', '💖']);
      s.style.left = Math.random() * 100 + 'vw'; s.style.animationDelay = Math.random() * 0.9 + 's'; s.style.fontSize = 18 + Math.random() * 22 + 'px';
      document.body.appendChild(s); setTimeout(() => s.remove(), 3200);
    }
  }

  // ------------------------------------------------------------ pieces
  const momFigure = (mood = '') => `<div class="mom-figure ${mood}" aria-hidden="true">${characterSVG(MOM_ART, 'Mẹ', { mood: mood === 'happy' ? 'happy' : '' })}<span class="mom-name">Mẹ</span></div>`;
  const bubble = (html, { mood = '', voice = '' } = {}) => `<div class="mom-talk">${momFigure(mood)}<div class="mom-bubble" role="status"><div class="mom-bubble-text">${html}</div>${voice && hasViVoice() ? `<button class="mom-voice" data-action="mom-voice" data-text="${e(voice)}" aria-label="Nghe Mẹ nói">🔈 Nghe Mẹ nói</button>` : ''}</div></div>`;
  const nextBtn = (label, { ready, action = 'mom-next', lock = '' } = {}) =>
    `<div class="mom-next-row"><button class="mom-next ${ready ? 'ready' : ''}" data-action="${action}" ${ready ? '' : 'disabled'} aria-label="${e(label)}">${e(label)}</button>${!ready && lock ? `<div class="mom-lock">🔒 ${e(lock)}</div>` : ''}</div>`;
  function progressBar() {
    const reached = Math.max(rec(L.unit.id).reached || 0, L.step);
    return `<nav class="mom-progress" aria-label="Các bước của bài học"><div class="mom-progress-text">Bước ${L.step + 1}/5 – ${MOM_STEPS[L.step].label}</div><ol>${MOM_STEPS.map((s, i) => `<li class="${i < L.step ? 'done' : i === L.step ? 'now' : ''}"><button data-action="mom-goto" data-step="${i}" ${i <= reached && i !== L.step ? '' : 'disabled'} aria-label="Bước ${i + 1}: ${s.label}"><span class="mom-dot">${i < L.step ? '✓' : s.icon}</span><span class="mom-step-label">${s.label}</span></button></li>`).join('')}</ol><div class="mom-bar"><i style="width:${(L.step / 4) * 100}%"></i></div></nav>`;
  }

  // ------------------------------------------------------------ hub
  function programCards(active) {
    return `<div class="mom-programs" role="tablist">${MOM_PROGRAMS.map(p => `<a role="tab" aria-selected="${p.id === active}" class="mom-program ${p.id === active ? 'active' : ''}" style="--pc:${p.colour}" href="#mom/${p.id}"><span class="mom-program-emoji">${p.emoji}</span><b>${e(p.name)}</b><small>${e(p.note)}</small></a>`).join('')}</div>`;
  }
  function unitStatus(u) {
    const r = rec(u.id);
    if (r.done) return `<span class="mom-badge done">✅ Đã hoàn thành ${'⭐'.repeat(r.stars || 3)}</span>`;
    if (r.reached) return `<span class="mom-badge go">Đang học: Bước ${r.reached + 1}/5</span>`;
    return `<span class="mom-badge new">Bài mới</span>`;
  }
  function hub(arg) {
    const p = MOM_PROGRAMS.find(x => x.id === arg) || MOM_PROGRAMS[0];
    return `<section class="mom-hub">
      <div class="mom-hub-head"><div><span class="eyebrow">HỌC TỪNG BƯỚC · 5 CHẶNG MỖI BÀI</span><h1>Học cùng Mẹ 👩‍👧</h1></div></div>
      ${bubble(`Bông ơi, mình học từng chút một thôi con nhé: <b>Mẹ mở bài → học từng từ → mẫu câu → luyện tập → tổng kết</b>. Con làm xong bước nào thì nút phát sáng mới mở cho bước sau.`, { voice: 'Bông ơi, mình học từng chút một thôi con nhé.' })}
      ${programCards(p.id)}
      <div class="mom-units">${p.units.map(u => `<article class="mom-unit" style="--pc:${p.colour}"><div class="mom-unit-emoji">${u.emoji}</div><div class="mom-unit-body"><div class="mom-unit-kicker">${e(p.name)} · Unit ${u.unit}</div><h2>${e(u.title_en)}</h2><p>${e(u.title_vi)} · ${u.words.length} từ · ${u.patterns.length} mẫu câu · ${u.practice.length} câu luyện</p>${unitStatus(u)}</div><a class="mom-start" href="#mom-lesson/${u.id}">${rec(u.id).done ? 'Học lại cùng Mẹ 🔁' : rec(u.id).reached ? 'Học tiếp cùng Mẹ 👉' : 'Bắt đầu cùng Mẹ 👉'}</a></article>`).join('')}
        <article class="mom-unit soon" style="--pc:${p.colour}"><div class="mom-unit-emoji">📚</div><div class="mom-unit-body"><div class="mom-unit-kicker">${e(p.name)} · Unit ${p.units.length + 1} trở đi</div><h2>Mẹ đang soạn tiếp</h2><p>Các Unit sau sẽ được thêm theo đúng cấu trúc 5 bước này.</p></div></article>
      </div></section>`;
  }
  function cardHTML(compact = false) {
    const all = MOM_PROGRAMS.flatMap(p => p.units.map(u => ({ p, u }))), next = all.find(x => !rec(x.u.id).done) || all[0];
    return `<section class="mom-entry ${compact ? 'compact' : ''}"><div class="mom-entry-art">${characterSVG(MOM_ART, 'Mẹ')}</div><div><span class="eyebrow">MỚI · HỌC TỪNG BƯỚC CÙNG MẸ</span><h2>Học cùng Mẹ 👩‍👧</h2><p>Starters · Movers · Flyers · Everybody Up — mỗi bài 5 chặng: Mẹ mở bài, học từng từ, mẫu câu, luyện tập, nhận huy hiệu.</p><div class="actions"><a class="primary" href="#mom-lesson/${next.u.id}">${rec(next.u.id).reached ? 'Học tiếp' : 'Bắt đầu'}: ${e(next.p.name)} Unit ${next.u.unit} 👉</a><a class="secondary" href="#mom">Chọn bài</a></div></div></section>`;
  }

  // ------------------------------------------------------------ lesson
  function startLesson(id) {
    const f = findMomUnit(id); if (!f) return false;
    L = { ...f, step: 0, wi: 0, heard: new Set(), pi: 0, pat: {}, qi: 0, solved: false, tries: 0, sel: null, built: [], mood: '' };
    return true;
  }
  function render(arg) {
    if (!L || L.unit.id !== arg) { if (!startLesson(arg)) { location.hash = 'mom'; return; } }
    const host = root(); if (!host) return;
    document.body.classList.add('mom-active');
    host.innerHTML = `<section class="mom-lesson" style="--pc:${L.program.colour}"><div class="mom-lesson-top"><a class="mom-back" href="#mom/${L.program.id}">← Học cùng Mẹ</a><div class="mom-lesson-title"><span>${L.unit.emoji}</span><div><small>${e(L.program.name)} · Unit ${L.unit.unit}</small><b>${e(L.unit.title_en)}</b></div></div></div>${progressBar()}<div class="mom-stage">${[warmup, words, patterns, practice, summary][L.step]()}</div></section>`;
    host.querySelector('.mom-stage')?.classList.add('mom-enter');
  }
  function markReached(step) { const r = store()[L.unit.id] = { ...rec(L.unit.id) }; r.reached = Math.max(r.reached || 0, step); r.at = Date.now(); save(); }
  function goStep(s) { stop(); L.step = s; L.mood = ''; if (s === 1) L.wi = 0; if (s === 2) L.pi = 0; if (s === 3) { L.qi = 0; resetQ(); } markReached(s); render(L.unit.id); window.scrollTo({ top: 0, behavior: 'smooth' }); if (s === 3) autoPlay(); }

  // Step 1 — warm-up
  function warmup() {
    const w = L.unit.warmup;
    return `${bubble(w.mom.map(t => `<p>${e(t)}</p>`).join(''), { voice: w.mom.join(' ') })}
      <div class="mom-card mom-warm"><div class="mom-scene">${w.scene.map((s, i) => `<span style="animation-delay:${i * 0.15}s">${s}</span>`).join('')}</div><h3>Hôm nay Bông sẽ học:</h3><ul>${w.goals.map(g => `<li>${e(g)}</li>`).join('')}</ul><small class="mom-source">Nguồn bài: ${e(L.unit.source)}</small></div>
      ${nextBtn('Bắt đầu cùng Mẹ 👉', { ready: true })}`;
  }

  // Step 2 — one word at a time
  function words() {
    const ws = L.unit.words, w = ws[L.wi], heard = L.heard.has(L.wi), last = L.wi === ws.length - 1;
    return `${bubble(heard ? `<p>Giỏi lắm con yêu! Bây giờ con <b>đọc to theo Mẹ 3 lần</b>: “${e(w.en)}”. ${last ? 'Rồi con bấm nút sáng để sang phần mẫu câu nhé!' : 'Xong rồi thì con bấm “Từ tiếp theo” nhé!'}</p>` : `<p>${e(w.tip)}</p><p><b>Bông bấm vào cái loa 🔊 để nghe Mẹ đọc mẫu nhé!</b></p>`, { mood: heard ? 'happy' : '', voice: heard ? 'Giỏi lắm con yêu! Con đọc to theo mẹ ba lần nhé.' : w.tip })}
      <div class="mom-card mom-word-card"><div class="mom-word-count">Từ ${L.wi + 1}/${ws.length}<span>${ws.map((_, i) => `<i class="${i < L.wi || L.heard.has(i) ? 'ok' : i === L.wi ? 'now' : ''}"></i>`).join('')}</span></div>
        <div class="mom-word-pic" aria-hidden="true">${w.emoji}</div>
        <div class="mom-word-en">${e(w.en)}</div><div class="mom-word-ipa">${e(w.ipa)}</div><div class="mom-word-vi">🇻🇳 ${e(w.vi)}</div>
        <button class="mom-speaker ${heard ? '' : 'glow'}" data-action="mom-say-word" aria-label="Nghe và đọc theo: ${e(w.en)}">🔊<span>${heard ? 'Nghe lại' : 'Nghe & Đọc theo'}</span></button>
      </div>
      ${nextBtn(last ? 'Xong từ vựng – sang Mẫu câu ➡️' : 'Từ tiếp theo ➡️', { ready: heard, lock: 'Bấm loa 🔊 nghe Mẹ đọc để mở khóa' })}`;
  }

  // Step 3 — sentence patterns
  function patState() { return (L.pat[L.pi] ||= { heard: false, fill: {}, wrong: null }); }
  function slotOf(row) { return row.parts.find(p => typeof p === 'object'); }
  function patternSentence(row, ps, ri) { const s = slotOf(row); return joinParts(row.parts.map(p => (typeof p === 'object' ? (ps.fill[ri] || '___') : p))); }
  function patternReady() {
    const pt = L.unit.patterns[L.pi], ps = patState();
    return ps.heard && pt.rows.every((row, ri) => { const s = slotOf(row); if (!s) return true; const c = s.slot.find(x => x.w === ps.fill[ri]); return c && c.ok !== false; });
  }
  function patterns() {
    const pt = L.unit.patterns[L.pi], ps = patState(), ready = patternReady(), last = L.pi === L.unit.patterns.length - 1;
    const rowsHTML = pt.rows.map((row, ri) => {
      const s = slotOf(row);
      const line = row.parts.map(p => typeof p === 'object'
        ? `<span class="mom-slot ${ps.fill[ri] ? 'filled' : ''} ${ps.wrong && ps.wrong.ri === ri ? 'wrong' : ''}">${e(ps.fill[ri] || '…')}</span>`
        : /^[.?!,]+$/.test(p) ? `<span class="mom-punct">${e(p)}</span>` : `<span class="mom-fixed">${e(p)}</span>`).join(' ');
      const chips = s ? `<div class="mom-chips" aria-label="Chọn từ để ghép vào ô màu cam">${s.slot.map(c => `<button class="mom-chip ${ps.fill[ri] === c.w ? 'on' : ''}" data-action="mom-fill" data-row="${ri}" data-w="${e(c.w)}">${e(c.w)}${c.vi ? `<small>${e(c.vi)}</small>` : ''}</button>`).join('')}</div>` : '';
      return `<div class="mom-row ${row.role}"><span class="mom-role">${row.role === 'ask' ? '❓ Hỏi' : row.role === 'answer' ? '💬 Đáp' : '🗣️ Nói'}</span><div class="mom-line">${line}</div>${chips}</div>`;
    }).join('');
    const filledAll = pt.rows.every((row, ri) => !slotOf(row) || ps.fill[ri]);
    const curVi = (() => { const ri = pt.rows.findIndex(r => slotOf(r)); if (ri < 0) return pt.vi(''); const c = slotOf(pt.rows[ri]).slot.find(x => x.w === ps.fill[ri]); return c ? pt.vi(c.vi || c.w) : ''; })();
    let momText = `<p>${e(pt.mom)}</p>`;
    if (ps.wrong) momText = `<p>Gần đúng rồi con ơi! ${e(ps.wrong.why || 'Con thử chọn từ khác nhé.')}</p>`;
    else if (ready) momText = `<p>${pickOne(PRAISE)} Con đọc to cả câu theo Mẹ nhé: <b>“${e(pt.rows.map((r, ri) => patternSentence(r, ps, ri)).join(' — '))}”</b></p>`;
    else if (!ps.heard) momText += `<p><b>Bông bấm “🔊 Mẹ đọc mẫu” để nghe trước nhé!</b></p>`;
    else if (!filledAll) momText += `<p><b>Giờ con chạm một thẻ từ để ghép vào ô màu cam nào!</b></p>`;
    return `${bubble(momText, { mood: ready ? 'happy' : '', voice: ps.wrong ? (ps.wrong.why || '') : pt.mom })}
      <div class="mom-card mom-pattern"><div class="mom-word-count">Mẫu câu ${L.pi + 1}/${L.unit.patterns.length} · ${e(pt.title)}</div>
        <div class="mom-legend"><span><i class="f"></i> Khung cố định</span><span><i class="s"></i> Từ thay thế</span></div>
        ${rowsHTML}
        ${filledAll && curVi ? `<div class="mom-vi">🇻🇳 ${e(curVi)}</div>` : ''}
        <div class="mom-pattern-actions"><button class="mom-speaker small ${ps.heard ? '' : 'glow'}" data-action="mom-say-model">🔊<span>Mẹ đọc mẫu</span></button>${filledAll ? `<button class="mom-speaker small alt" data-action="mom-say-mine">🗣️<span>Nghe câu con ghép</span></button>` : ''}</div>
        <div class="mom-examples"><b>Ví dụ trong bài:</b>${pt.examples.map((x, k) => `<button class="mom-example" data-action="mom-say-example" data-k="${k}">🔊 <span>${e(x.en)}</span><small>${e(x.vi)}</small></button>`).join('')}</div>
      </div>
      ${nextBtn(last ? 'Tiếp tục – Luyện tập ➡️' : 'Tiếp tục – Mẫu câu sau ➡️', { ready, lock: !ps.heard ? 'Nghe Mẹ đọc mẫu trước nhé' : 'Ghép đúng từ vào ô màu cam để mở khóa' })}`;
  }

  // Step 4 — practice until right
  function resetQ() { L.solved = false; L.tries = 0; L.sel = null; L.built = []; L.mood = ''; L.shuffled = null; }
  function practice() {
    const q = L.unit.practice[L.qi], last = L.qi === L.unit.practice.length - 1;
    const word = en => L.unit.words.find(w => w.en === en);
    let body = '', momText;
    if (L.solved) momText = `<p><b>${e(L.praise || pickOne(PRAISE))}</b> ${q.explain ? e(q.explain) : ''}</p><p>Con bấm <b>“${last ? 'Xem tổng kết' : 'Câu tiếp theo'}”</b> nhé!</p>`;
    else if (L.tries) momText = `<p>Không sao đâu con yêu, mình thử lại nhé! 💕</p><p>${e(q.hint)}</p>`;
    else momText = `<p>${e(q.q || (q.type === 'order' ? 'Bông chạm các thẻ theo đúng thứ tự để xếp thành câu nhé!' : 'Con chọn đáp án đúng nhé!'))}</p>`;
    const help = !L.solved && L.tries >= 2; // after two tries Mẹ softly highlights the answer
    if (q.type === 'pick') {
      body = `<button class="mom-speaker small glow-soft" data-action="mom-say-q">🔊<span>Nghe lại từ</span></button><div class="mom-pick">${q.options.map(o => { const w = word(o) || { emoji: '❓', en: o }; const ok = L.solved && o === q.answer, bad = L.sel === o && !L.solved; return `<button class="mom-pic ${ok ? 'ok' : ''} ${bad ? 'bad' : ''} ${help && o === q.answer ? 'help' : ''}" data-action="mom-answer" data-v="${e(o)}" ${L.solved ? 'disabled' : ''} aria-label="${e(w.en)}"><span>${w.emoji}</span><small>${e(w.en)}</small></button>`; }).join('')}</div>`;
    } else if (q.type === 'listen' || q.type === 'choose') {
      body = `${q.type === 'listen' ? `<button class="mom-speaker small glow-soft" data-action="mom-say-q">🔊<span>Nghe lại câu</span></button>` : `<div class="mom-q">${e(q.q)}</div>`}<div class="mom-options">${q.options.map((o, i) => `<button class="mom-option ${L.solved && i === q.answer ? 'ok' : ''} ${L.sel === i && !L.solved ? 'bad' : ''} ${help && i === q.answer ? 'help' : ''}" data-action="mom-answer" data-v="${i}" ${L.solved ? 'disabled' : ''}><b>${String.fromCharCode(65 + i)}</b>${e(o)}</button>`).join('')}</div>`;
    } else if (q.type === 'order') {
      L.shuffled ||= shuffleNot(q.words);
      const used = new Set(L.built);
      body = `<div class="mom-q">🇻🇳 ${e(q.vi)}</div><div class="mom-build ${L.solved ? 'ok' : ''} ${L.tries && !L.solved && L.built.length === q.words.length ? 'bad' : ''}">${L.built.length ? L.built.map((k, pos) => `<button class="mom-tile" data-action="mom-unbuild" data-pos="${pos}" ${L.solved ? 'disabled' : ''}>${e(L.shuffled[k])}</button>`).join('') : '<span class="mom-ph">Chạm thẻ từ bên dưới…</span>'}</div><div class="mom-tiles">${L.shuffled.map((w, k) => `<button class="mom-tile ${used.has(k) ? 'used' : ''} ${help && w === q.words[L.built.length] && !used.has(k) ? 'help' : ''}" data-action="mom-build" data-k="${k}" ${L.solved || used.has(k) ? 'disabled' : ''}>${e(w)}</button>`).join('')}</div>${L.solved ? '' : `<div class="mom-order-actions"><button class="mom-mini" data-action="mom-clear">↺ Xếp lại</button></div>`}`;
    }
    return `${bubble(momText, { mood: L.solved ? 'happy' : '', voice: L.solved ? (L.praise || 'Giỏi lắm con yêu!') : L.tries ? q.hint : (q.q || '') })}
      <div class="mom-card mom-practice ${L.flash || ''}"><div class="mom-word-count">Câu ${L.qi + 1}/${L.unit.practice.length}<span>${L.unit.practice.map((_, i) => `<i class="${i < L.qi || (i === L.qi && L.solved) ? 'ok' : i === L.qi ? 'now' : ''}"></i>`).join('')}</span></div>${body}</div>
      ${L.solved ? nextBtn(last ? 'Xem tổng kết 🏆' : 'Câu tiếp theo ➡️', { ready: true }) : ''}`;
  }
  function shuffleNot(words) { let s; let guard = 0; do { s = [...words].sort(() => Math.random() - 0.5); } while (s.join(' ') === words.join(' ') && guard++ < 20); return s; }
  function judge(ok, el) {
    const q = L.unit.practice[L.qi];
    if (ok) {
      L.solved = true; L.praise = pickOne(PRAISE); chime(true);
      if (q.type === 'pick') { const w = L.unit.words.find(x => x.en === q.answer); L.praise += ` “${q.answer}” là ${w ? w.vi : ''} đó!`; }
      if (q.type === 'order') sayEn(q.words.join(' '), null);
      render(L.unit.id); setTimeout(() => stars(document.querySelector('.mom-practice')), 30);
    } else {
      L.tries++; chime(false); L.flash = 'shake'; render(L.unit.id); L.flash = '';
      try { navigator.vibrate?.(60); } catch {}
    }
  }

  // Step 5 — summary
  function summary() {
    const u = L.unit, r = rec(u.id);
    return `${bubble(`<p>${e(u.summary.mom)}</p>`, { mood: 'happy', voice: u.summary.mom })}
      <div class="mom-card mom-summary"><div class="mom-medal"><span>🏅</span><b>${e(u.summary.badge)}</b><small>${'⭐'.repeat(3)}</small></div>
        <h3>Từ vựng vừa học</h3><div class="mom-sum-words">${u.words.map((w, i) => `<button class="mom-sum-word" data-action="mom-sum-word" data-i="${i}"><span>${w.emoji}</span><b>${e(w.en)}</b><small>${e(w.ipa)} · ${e(w.vi)}</small></button>`).join('')}</div>
        <h3>Mẫu câu vừa học</h3><div class="mom-sum-pats">${u.patterns.map((p, pi) => `<div class="mom-sum-pat"><div class="mom-sum-pat-t">${e(p.title)}</div>${p.rows.map(row => `<div class="mom-line small">${row.parts.map(x => typeof x === 'object' ? `<span class="mom-slot filled">${e(x.slot.filter(c => c.ok !== false).map(c => c.w).join(' / '))}</span>` : /^[.?!,]+$/.test(x) ? `<span class="mom-punct">${e(x)}</span>` : `<span class="mom-fixed">${e(x)}</span>`).join(' ')}</div>`).join('')}${p.examples.map((x, k) => `<button class="mom-example" data-action="mom-sum-example" data-p="${pi}" data-k="${k}">🔊 <span>${e(x.en)}</span><small>${e(x.vi)}</small></button>`).join('')}</div>`).join('')}</div>
        ${r.done ? '<div class="mom-done-note">✅ Bông đã hoàn thành bài này rồi — học lại để nhớ lâu hơn nhé!</div>' : ''}
      </div>
      ${nextBtn('Hoàn thành bài học 🏆', { ready: true, action: 'mom-finish' })}`;
  }

  // ------------------------------------------------------------ actions
  function action(a, b) {
    if (a === 'mom-voice') { tts(b.dataset.text || '', 'vi-VN', 0.95); return; }
    if (!L) return;
    const u = L.unit;
    switch (a) {
      case 'mom-goto': goStep(Number(b.dataset.step)); break;
      case 'mom-next':
        if (L.step === 0) goStep(1);
        else if (L.step === 1) { if (!L.heard.has(L.wi)) return; if (L.wi < u.words.length - 1) { L.wi++; stop(); render(u.id); } else goStep(2); }
        else if (L.step === 2) { if (!patternReady()) return; if (L.pi < u.patterns.length - 1) { L.pi++; stop(); render(u.id); } else goStep(3); }
        else if (L.step === 3) { if (!L.solved) return; if (L.qi < u.practice.length - 1) { L.qi++; resetQ(); render(u.id); autoPlay(); } else goStep(4); }
        break;
      case 'mom-say-word': { const w = u.words[L.wi]; sayEn(w.en, w.audio); if (!L.heard.has(L.wi)) { L.heard.add(L.wi); render(u.id); stars(document.querySelector('.mom-speaker'), 8); } break; }
      case 'mom-say-model': { const pt = u.patterns[L.pi], x = pt.examples[0]; sayEn(x.en, x.audio); const ps = patState(); if (!ps.heard) { ps.heard = true; render(u.id); } break; }
      case 'mom-say-example': { const x = u.patterns[L.pi].examples[Number(b.dataset.k)]; sayEn(x.en, x.audio); const ps = patState(); if (!ps.heard) { ps.heard = true; render(u.id); } break; }
      case 'mom-say-mine': { const pt = u.patterns[L.pi], ps = patState(); const text = pt.rows.map((r, ri) => patternSentence(r, ps, ri)).join(' '); const ex = pt.examples.find(x => x.en === text); sayEn(text, ex?.audio); break; }
      case 'mom-fill': {
        const pt = u.patterns[L.pi], ps = patState(), ri = Number(b.dataset.row), row = pt.rows[ri], c = slotOf(row).slot.find(x => x.w === b.dataset.w);
        ps.fill[ri] = c.w;
        if (c.ok === false) { ps.wrong = { ri, why: c.why }; chime(false); render(u.id); return; }
        ps.wrong = null;
        const text = pt.rows.map((r, k) => patternSentence(r, ps, k)).join(' ');
        const ex = pt.examples.find(x => x.en === text); if (!text.includes('___')) sayEn(text, ex?.audio);
        const wasReady = ps.heard; render(u.id); if (wasReady) { chime(true); stars(document.querySelector('.mom-pattern .mom-slot.filled'), 8); }
        break;
      }
      case 'mom-say-q': { const q = u.practice[L.qi]; sayEn(q.say, q.audio); break; }
      case 'mom-answer': {
        const q = u.practice[L.qi]; if (L.solved) return;
        if (q.type === 'pick') { L.sel = b.dataset.v; judge(L.sel === q.answer, b); }
        else { L.sel = Number(b.dataset.v); judge(L.sel === q.answer, b); }
        break;
      }
      case 'mom-build': { const q = u.practice[L.qi]; L.built.push(Number(b.dataset.k)); if (L.built.length === q.words.length) judge(L.built.map(k => L.shuffled[k]).join(' ') === q.words.join(' ')); else render(u.id); break; }
      case 'mom-unbuild': L.built.splice(Number(b.dataset.pos), 1); render(u.id); break;
      case 'mom-clear': L.built = []; render(u.id); break;
      case 'mom-sum-word': { const w = u.words[Number(b.dataset.i)]; sayEn(w.en, w.audio); break; }
      case 'mom-sum-example': { const x = u.patterns[Number(b.dataset.p)].examples[Number(b.dataset.k)]; sayEn(x.en, x.audio); break; }
      case 'mom-finish': {
        const first = !rec(u.id).done;
        store()[u.id] = { ...rec(u.id), reached: 4, done: true, stars: 3, at: Date.now() }; save();
        starRain(); chime(true);
        toast(first ? `🏆 Bông nhận ${u.summary.badge}! Mẹ yêu con!` : '🏆 Ôn bài xong rồi! Giỏi lắm con yêu!');
        try { onComplete({ id: u.id, title: `${L.program.name} Unit ${u.unit} · ${u.title_en}`, first }); } catch {}
        const pid = L.program.id; L = null; setTimeout(() => { location.hash = 'mom/' + pid; }, 1200);
        break;
      }
    }
  }
  function autoPlay() { const q = L?.unit.practice[L.qi]; if (q && (q.type === 'pick' || q.type === 'listen')) setTimeout(() => sayEn(q.say, q.audio), 350); }

  function leave() { stop(); document.body.classList.remove('mom-active'); }
  return { hub, render, action, leave, cardHTML, homeCardHTML: () => cardHTML(true) };
}
