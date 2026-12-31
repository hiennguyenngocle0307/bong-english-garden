// Thành phố Tiếng Anh — lessons inside each house + spaced review with Ollie and the citizens.
import { STEPS, markWord, dueWords, today } from './city-data.js?v=land1';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

// ---------- sound ----------
let audio = null, actx = null;
export function stopSound() { if (audio) { audio.pause(); audio = null; } try { speechSynthesis.cancel(); } catch {} }
export function playFile(src) {
  stopSound(); return new Promise(res => { const a = new Audio(src); audio = a; a.onended = () => res(true); a.onerror = () => res(false); a.play().catch(() => res(false)); });
}
export function sayEn(text, rate = 0.85) {
  stopSound(); return new Promise(res => {
    try {
      const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = rate;
      const v = speechSynthesis.getVoices().find(x => /^en(-|_)(GB|US)/i.test(x.lang)); if (v) u.voice = v;
      u.onend = () => res(true); u.onerror = () => res(false); speechSynthesis.speak(u);
    } catch { res(false); }
  });
}
export function chime(ok, on = true) {
  if (!on) return;
  try {
    actx ??= new (window.AudioContext || window.webkitAudioContext)();
    const notes = ok ? [660, 880, 1175] : [300, 220];
    notes.forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = ok ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, actx.currentTime + i * 0.09); g.gain.exponentialRampToValueAtTime(0.18, actx.currentTime + i * 0.09 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + i * 0.09 + 0.25); o.connect(g).connect(actx.destination); o.start(actx.currentTime + i * 0.09); o.stop(actx.currentTime + i * 0.09 + 0.3); });
  } catch {}
}

// ---------- speech recognition (optional) ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = !!SR;
function listenOnce() {
  return new Promise(res => {
    if (!SR) return res(null);
    const r = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 3;
    let done = false; const finish = v => { if (!done) { done = true; res(v); } };
    r.onresult = e => finish([...e.results[0]].map(x => x.transcript)); r.onerror = e => finish(e.error === 'no-speech' ? [] : null); r.onend = () => finish([]);
    try { r.start(); setTimeout(() => { try { r.stop(); } catch {} }, 9000); } catch { finish(null); }
  });
}
export function matchScore(target, heard) {
  const t = norm(target).split(' ').filter(Boolean), h = new Set(norm(heard).split(' '));
  return t.length ? t.filter(w => h.has(w)).length / t.length : 0;
}

export function createLessons(ctx) {
  const { panel, toast } = ctx;
  let cur = null; // {unit, step, ...}

  function open(html, cls = '') { panel.className = 'panel ' + cls; panel.innerHTML = `<button class="panel-close" data-act="close" aria-label="Đóng">✕</button>${html}`; panel.hidden = false; ctx.world.frozen = true; panel.scrollTop = 0; }
  function close() { stopSound(); panel.hidden = true; panel.innerHTML = ''; cur = null; ctx.world.frozen = false; ctx.refresh(); }

  // ---------- word helpers ----------
  const levelWords = () => ctx.data.byLevel[ctx.level().id].flatMap(u => u.words);
  const allWords = () => ctx.data.units.flatMap(u => u.words);
  function distractors(word, n, pool = levelWords()) {
    const seen = new Set([word.en, word.emoji]); const out = [];
    for (const w of shuffle(pool)) { if (!seen.has(w.en) && !seen.has(w.emoji)) { out.push(w); seen.add(w.en); seen.add(w.emoji); } if (out.length === n) break; }
    return out;
  }
  function introduce(en) { if (!ctx.state.words[en]) { const d = new Date(Date.now() + 864e5); ctx.state.words[en] = { box: 1, right: 0, wrong: 0, due: d.toISOString().slice(0, 10) }; } }
  function coin(n, why) { ctx.state.coins += n; if (why) toast(`+${n} 🪙 ${why}`); ctx.save(); ctx.hud(); }

  // ---------- house ----------
  function openHouse(unit) {
    const st = ctx.state.stars[unit.id] || {}, first = STEPS.find(s => !st[s.id])?.id || 'learn';
    cur = { unit, step: first };
    renderHouse();
  }
  function houseHead(unit) {
    const st = ctx.state.stars[unit.id] || {}, n = STEPS.filter(s => st[s.id]).length;
    const lv = ctx.level(), idx = ctx.data.byLevel[lv.id].indexOf(unit) + 1;
    const greet = n === 4 ? [`Thank you, ${ctx.profile.name}! My house is beautiful again!`, `Cảm ơn ${ctx.profile.name}! Nhà mình đẹp trở lại rồi!`]
      : [`Hi ${ctx.profile.name}! I'm ${unit.resident}. Help me bring my colours back!`, `Chào ${ctx.profile.name}! Mình là ${unit.resident}. Giúp mình lấy lại màu cho ngôi nhà nhé!`];
    return `<div class="house-head"><span class="house-emoji">${unit.emoji}</span><div><small>${lv.emoji} ${lv.name} · Nhà số ${idx}</small><h2>${esc(unit.english)}</h2><p>${esc(unit.title)}</p></div><div class="house-stars" aria-label="${n} trên 4 sao">${'★'.repeat(n)}${'☆'.repeat(4 - n)}</div></div>
      <div class="bubble"><b>${esc(unit.resident)}:</b> “${esc(greet[0])}” <button class="mini-btn" data-act="say" data-text="${esc(greet[0])}" aria-label="Nghe">🔊</button><br><span>${esc(greet[1])}</span></div>
      <nav class="step-tabs">${STEPS.map((s, i) => `<button class="step-tab ${cur.step === s.id ? 'on' : ''} ${st[s.id] ? 'done' : ''}" data-act="step" data-step="${s.id}"><b>${st[s.id] ? '⭐' : s.icon}</b><span>${i + 1}. ${s.vi}</span></button>`).join('')}</nav>`;
  }
  function renderHouse() {
    const { unit, step } = cur;
    cur.q = null;
    open(houseHead(unit) + `<section id="step-body" class="step-body"></section>`, 'house-panel');
    ({ learn: stepLearn, listen: stepListen, read: stepRead, speak: stepSpeak })[step]();
  }
  const body = () => panel.querySelector('#step-body');
  function giveStar(stepId) {
    const id = cur.unit.id, st = (ctx.state.stars[id] ||= {});
    if (st[stepId]) return false;
    st[stepId] = Date.now();
    ctx.onStar(cur.unit, stepId);
    return true;
  }
  function stepDone(stepId, line) {
    const fresh = giveStar(stepId), st = ctx.state.stars[cur.unit.id], all = STEPS.every(s => st[s.id]);
    const next = STEPS.find(s => !st[s.id]);
    chime(true, ctx.state.sound);
    body().innerHTML = `<div class="win"><div class="win-star">⭐</div><h3>${fresh ? 'Con nhận được 1 ngôi sao!' : 'Con làm lại rất tốt!'}</h3><p>${line}</p>
      ${all ? `<p class="win-house">🏠 Ngôi nhà đã có lại màu sắc! ${esc(ctx.level().reward)}</p>` : ''}
      <div class="row">${next ? `<button class="big-btn" data-act="step" data-step="${next.id}">Tiếp: ${next.icon} ${next.vi} →</button>` : `<button class="big-btn" data-act="next-house">🏡 Đến nhà tiếp theo</button>`}<button class="soft-btn" data-act="close">Ra ngoài chơi</button></div></div>`;
    const tabs = panel.querySelector('.step-tabs'); if (tabs) tabs.outerHTML = houseHead(cur.unit).match(/<nav class="step-tabs">[\s\S]*<\/nav>/)[0];
    const hs = panel.querySelector('.house-stars'), n = STEPS.filter(s => st[s.id]).length; if (hs) hs.textContent = '★'.repeat(n) + '☆'.repeat(4 - n);
  }

  // 1) Learn — hear every word
  function stepLearn() {
    const u = cur.unit; cur.heard = new Set();
    body().innerHTML = `<h3 class="step-title">👀 Bấm vào từng thẻ để nghe và học từ mới</h3>
      <div class="word-cards">${u.words.map((w, i) => `<button class="word-card" data-act="learn-word" data-i="${i}"><span class="we">${w.emoji}</span><b>${esc(w.en)}</b><small>${esc(w.vi)}</small><i>🔊</i></button>`).join('')}</div>
      <div class="tip"><b>💡 Mẹo nhỏ:</b> ${esc(u.rule)}<div class="example"><button class="mini-btn" data-act="play" data-src="${esc(u.exampleAudio)}">🔊</button> <b>${esc(u.example)}</b> <span>${esc(u.meaning)}</span></div></div>
      <div class="row"><button class="big-btn" id="learn-done" data-act="learn-done" disabled>Con thuộc rồi! ⭐</button><span class="hint" id="learn-hint">Nghe đủ 4 từ nhé (0/4)</span></div>`;
  }
  async function learnWord(i) {
    const w = cur.unit.words[i], card = panel.querySelectorAll('.word-card')[i];
    cur.heard.add(i); card.classList.add('heard');
    const ex = w.examples[0];
    if (ex && !card.querySelector('.ex')) card.insertAdjacentHTML('beforeend', `<em class="ex">${esc(ex[0])}<br><span>${esc(ex[1])}</span></em>`);
    panel.querySelector('#learn-hint').textContent = cur.heard.size < 4 ? `Nghe đủ 4 từ nhé (${cur.heard.size}/4)` : 'Giỏi quá! Bấm “Con thuộc rồi”.';
    panel.querySelector('#learn-done').disabled = cur.heard.size < 4;
    await playFile(w.audio);
    if (ex) await sayEn(ex[0]);
  }

  // 2) Listen — hear a word, tap the picture; then one sentence
  function stepListen() {
    const u = cur.unit, lw = levelWords();
    const qs = shuffle(u.words).map(w => ({ kind: 'word', w, opts: shuffle([w, ...distractors(w, 3, lw)]) }));
    const others = ctx.data.byLevel[ctx.level().id].filter(x => x !== u).flatMap(x => x.shadowLines);
    qs.push({ kind: 'sentence', line: { en: u.example, vi: u.meaning, audio: u.exampleAudio }, opts: shuffle([{ en: u.example }, ...shuffle(others).slice(0, 2)]) });
    cur.q = { list: qs, i: 0, first: 0, tried: false };
    showListen();
  }
  function showListen() {
    const q = cur.q, it = q.list[q.i];
    body().innerHTML = `<div class="progress-dots">${q.list.map((_, k) => `<i class="${k < q.i ? 'ok' : k === q.i ? 'now' : ''}"></i>`).join('')}</div>
      <h3 class="step-title">🎧 ${it.kind === 'word' ? 'Nghe và chọn đúng bức tranh' : 'Nghe câu và chọn câu đúng'}</h3>
      <div class="row center"><button class="listen-btn" data-act="listen-again">🔊 Nghe lại</button></div>
      <div class="${it.kind === 'word' ? 'pic-grid' : 'text-opts'}">${it.opts.map((o, k) => `<button class="${it.kind === 'word' ? 'pic-opt' : 'text-opt'}" data-act="listen-pick" data-k="${k}">${it.kind === 'word' ? `<span>${o.emoji}</span>` : esc(o.en)}</button>`).join('')}</div>
      <p class="feedback" id="fb"></p>`;
    q.tried = false; setTimeout(() => listenPlay(), 250);
  }
  function listenPlay() { const it = cur.q.list[cur.q.i]; return it.kind === 'word' ? playFile(it.w.audio) : playFile(it.line.audio); }
  function listenPick(k) {
    const q = cur.q, it = q.list[q.i], o = it.opts[k], btn = panel.querySelectorAll('[data-act="listen-pick"]')[k];
    const ok = it.kind === 'word' ? o.en === it.w.en : o.en === it.line.en;
    if (it.kind === 'word' && !q.tried) markWord(ctx.state, it.w.en, ok);
    if (ok) {
      if (!q.tried) { q.first++; coin(2); }
      btn.classList.add('right'); chime(true, ctx.state.sound);
      panel.querySelector('#fb').innerHTML = it.kind === 'word' ? `✅ <b>${esc(it.w.en)}</b> = ${esc(it.w.vi)}` : `✅ ${esc(it.line.vi)}`;
      panel.querySelectorAll('[data-act="listen-pick"]').forEach(b => b.disabled = true);
      setTimeout(() => { q.i++; if (q.i < q.list.length) showListen(); else stepDone('listen', `Con nghe đúng ngay lần đầu ${q.first}/${q.list.length} câu.`); }, 1100);
    } else {
      q.tried = true; btn.classList.add('wrong'); btn.disabled = true; chime(false, ctx.state.sound);
      panel.querySelector('#fb').textContent = 'Chưa đúng rồi. Con nghe lại và thử lần nữa nhé! 💪';
      listenPlay();
    }
  }

  // 3) Read & write — yes/no, spelling, grammar, sentence order
  function stepRead() {
    const u = cur.unit, ws = shuffle(u.words), lw = levelWords();
    const wrong = distractors(ws[1], 1, lw)[0];
    const items = [
      { kind: 'yn', emoji: ws[0].emoji, word: ws[0].en, yes: true, w: ws[0] },
      { kind: 'yn', emoji: ws[1].emoji, word: wrong.en, yes: false, w: ws[1] },
      { kind: 'spell', w: ws[2] }, { kind: 'spell', w: ws[3] },
      { kind: 'mcq' }, { kind: 'order', sentence: u.example },
    ];
    cur.q = { list: items, i: 0, first: 0, tried: false };
    showRead();
  }
  function showRead() {
    const q = cur.q, it = q.list[q.i], u = cur.unit; q.tried = false;
    let html = `<div class="progress-dots">${q.list.map((_, k) => `<i class="${k < q.i ? 'ok' : k === q.i ? 'now' : ''}"></i>`).join('')}</div>`;
    if (it.kind === 'yn') html += `<h3 class="step-title">📖 Nhìn tranh và đọc từ. Đúng (Yes) hay sai (No)?</h3><div class="yn-card"><span>${it.emoji}</span><b>${esc(it.word)}</b></div>
      <div class="row center"><button class="yn-btn yes" data-act="yn" data-v="1">✔ Yes</button><button class="yn-btn no" data-act="yn" data-v="0">✘ No</button></div>`;
    if (it.kind === 'spell') { it.letters = shuffle(it.w.en.replace(/\s/g, '').split('').map((c, k) => ({ c: c.toLowerCase(), k }))); it.typed = []; html += `<h3 class="step-title">✏️ Xếp chữ cái thành từ đúng</h3><div class="spell-card"><span>${it.w.emoji}</span><small>${esc(it.w.vi)}</small><button class="mini-btn" data-act="play" data-src="${esc(it.w.audio)}">🔊</button></div><div class="slots" id="slots"></div><div class="letters" id="letters"></div><div class="row center"><button class="soft-btn" data-act="spell-back">⌫ Xóa</button></div>`; }
    if (it.kind === 'mcq') html += `<h3 class="step-title">🧩 ${esc(u.question)}</h3><div class="text-opts">${u.options.map((o, k) => `<button class="text-opt" data-act="mcq" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
    if (it.kind === 'order') { it.words = shuffle(it.sentence.replace(/[.!?]$/, '').split(' ').map((t, k) => ({ t, k }))); it.picked = []; html += `<h3 class="step-title">🧱 Bấm các từ theo đúng thứ tự để viết câu</h3><p class="hint">${esc(u.meaning)}</p><div class="sentence-line" id="sline"></div><div class="chips" id="chips"></div><div class="row center"><button class="soft-btn" data-act="order-back">⌫ Bỏ từ cuối</button></div>`; }
    html += `<p class="feedback" id="fb"></p>`;
    body().innerHTML = html;
    if (it.kind === 'spell') drawSpell(); if (it.kind === 'order') drawOrder();
  }
  function readResult(ok, msg, wordEn) {
    const q = cur.q;
    if (wordEn && !q.tried) markWord(ctx.state, wordEn, ok);
    if (ok) {
      if (!q.tried) { q.first++; coin(2); }
      chime(true, ctx.state.sound); panel.querySelector('#fb').innerHTML = '✅ ' + msg;
      panel.querySelectorAll('#step-body button').forEach(b => b.disabled = true);
      setTimeout(() => { q.i++; if (q.i < q.list.length) showRead(); else stepDone('read', `Con làm đúng ngay lần đầu ${q.first}/${q.list.length} câu.`); }, 1500);
    } else { q.tried = true; chime(false, ctx.state.sound); panel.querySelector('#fb').innerHTML = '💡 ' + msg; }
  }
  function drawSpell() {
    const it = cur.q.list[cur.q.i], n = it.letters.length;
    panel.querySelector('#slots').innerHTML = Array.from({ length: n }, (_, k) => `<i>${it.typed[k] ? esc(it.typed[k].c) : ''}</i>`).join('');
    panel.querySelector('#letters').innerHTML = it.letters.map((l, k) => `<button class="letter" data-act="spell-tap" data-k="${k}" ${it.typed.includes(l) ? 'disabled' : ''}>${esc(l.c)}</button>`).join('');
  }
  function spellTap(k) {
    const it = cur.q.list[cur.q.i]; it.typed.push(it.letters[k]); drawSpell();
    if (it.typed.length === it.letters.length) {
      const word = it.typed.map(l => l.c).join(''), ok = word === it.w.en.replace(/\s/g, '').toLowerCase();
      if (ok) { playFile(it.w.audio); readResult(true, `<b>${esc(it.w.en)}</b> — ${esc(it.w.vi)}`, it.w.en); }
      else { readResult(false, `Gần đúng rồi! Chữ cái đầu là “${esc(it.w.en[0])}”. Con xếp lại nhé.`, it.w.en); it.typed = []; setTimeout(drawSpell, 700); }
    }
  }
  function drawOrder() {
    const it = cur.q.list[cur.q.i];
    panel.querySelector('#sline').innerHTML = it.picked.length ? it.picked.map(p => `<span>${esc(p.t)}</span>`).join('') : '<em>Bấm từ bên dưới…</em>';
    panel.querySelector('#chips').innerHTML = it.words.map((w, k) => `<button class="chip" data-act="order-tap" data-k="${k}" ${it.picked.includes(w) ? 'disabled' : ''}>${esc(w.t)}</button>`).join('');
  }
  function orderTap(k) {
    const it = cur.q.list[cur.q.i]; it.picked.push(it.words[k]); drawOrder();
    if (it.picked.length === it.words.length) {
      const said = it.picked.map(p => p.t).join(' '), target = it.sentence.replace(/[.!?]$/, '');
      if (said === target) { playFile(cur.unit.exampleAudio); readResult(true, `<b>${esc(it.sentence)}</b> ${esc(cur.unit.meaning)}`); }
      else { readResult(false, `Chưa đúng thứ tự. Câu bắt đầu bằng “${esc(target.split(' ')[0])}”. Con thử lại nhé!`); it.picked = []; setTimeout(drawOrder, 900); }
    }
  }

  // 4) Speak — listen and repeat three sentences
  function stepSpeak() {
    cur.q = { list: cur.unit.shadowLines, i: 0, fails: 0, listened: false, ok: 0 };
    showSpeak();
  }
  function showSpeak() {
    const q = cur.q, l = q.list[q.i]; q.fails = 0; q.listened = false;
    body().innerHTML = `<div class="progress-dots">${q.list.map((_, k) => `<i class="${k < q.i ? 'ok' : k === q.i ? 'now' : ''}"></i>`).join('')}</div>
      <h3 class="step-title">🎤 Nghe mẫu, rồi nói to theo nhé</h3>
      <div class="say-card"><b>${esc(l.en)}</b><span>${esc(l.vi)}</span></div>
      <div class="row center"><button class="listen-btn" data-act="speak-listen">🔊 1. Nghe mẫu</button><button class="mic-btn" data-act="speak-mic" ${canListen ? '' : 'hidden'}>🎤 2. Con nói</button></div>
      <p class="feedback" id="fb">${canListen ? 'Bấm 🔊 để nghe, rồi bấm 🎤 và nói to cả câu.' : 'Thiết bị này chưa nghe được giọng con. Con nghe mẫu, nói to 2 lần, rồi bấm “Con đã nói xong”.'}</p>
      <div class="row center"><button class="soft-btn" id="self-ok" data-act="speak-self" ${canListen ? 'hidden' : 'disabled'}>✋ Con đã nói xong</button></div>`;
  }
  async function speakListen() {
    const q = cur.q; await playFile(q.list[q.i].audio); q.listened = true;
    const s = panel.querySelector('#self-ok'); if (s && !canListen) s.disabled = false;
  }
  async function speakMic() {
    const q = cur.q, l = q.list[q.i], fb = panel.querySelector('#fb'), mic = panel.querySelector('[data-act="speak-mic"]');
    stopSound(); mic.disabled = true; mic.classList.add('rec'); fb.textContent = '👂 Đang nghe… con nói to cả câu nhé!';
    const res = await listenOnce(); mic.disabled = false; mic.classList.remove('rec');
    if (res === null) { fb.textContent = 'Micro chưa bật được. Con cho phép micro, hoặc nói to rồi bấm “Con đã nói xong”.'; panel.querySelector('#self-ok').hidden = false; panel.querySelector('#self-ok').disabled = false; return; }
    const best = res.reduce((b, t) => Math.max(b, matchScore(l.en, t)), 0), heard = res[0] || '';
    if (best >= 0.6) { q.ok++; coin(3); chime(true, ctx.state.sound); fb.innerHTML = `✅ Tuyệt vời! Máy nghe được: “${esc(heard)}”`; setTimeout(nextSpeak, 1400); }
    else {
      q.fails++; chime(false, ctx.state.sound);
      fb.innerHTML = heard ? `Máy nghe được: “${esc(heard)}”. Con nghe mẫu và nói chậm, rõ hơn nhé!` : 'Máy chưa nghe thấy. Con nói to hơn một chút nhé!';
      if (q.fails >= 2) { const s = panel.querySelector('#self-ok'); s.hidden = false; s.disabled = false; }
    }
  }
  function nextSpeak() { const q = cur.q; q.i++; if (q.i < q.list.length) showSpeak(); else stepDone('speak', canListen ? `Máy nghe rõ ${q.ok}/${q.list.length} câu của con.` : 'Con đã luyện nói đủ 3 câu.'); }

  // ---------- review with Ollie / citizens ----------
  function reviewPool(n) {
    const learned = allWords().filter(w => ctx.state.words[w.en]);
    const due = dueWords(ctx.state, learned);
    const extra = shuffle(learned.filter(w => !due.includes(w)));
    return { list: [...due, ...extra].slice(0, n), due: due.length, learned: learned.length };
  }
  function makeQ(w) {
    const kind = ['listen', 'look', 'spell'][Math.floor(Math.random() * 3)], pool = allWords().filter(x => x.level === w.level);
    return { kind, w, opts: shuffle([w, ...distractors(w, kind === 'listen' ? 3 : 2, pool)]) };
  }
  function openReview(who) {
    const isOwl = who.kind === 'owl', pool = reviewPool(isOwl ? 6 : 1);
    const name = isOwl ? 'Ollie' : who.c.name;
    if (!pool.learned) {
      open(`<div class="bubble big"><b>${isOwl ? '🦉 Ollie' : '🙂 ' + esc(name)}:</b> “Hi ${esc(ctx.profile.name)}! Visit house number 1 first.”<br><span>Con vào ngôi nhà có ngôi sao vàng để học từ mới trước nhé. Học xong, ${esc(name)} sẽ đố con!</span></div><div class="row center"><button class="big-btn" data-act="go-target">⭐ Dẫn con đến đó</button></div>`, 'small-panel');
      return;
    }
    const key = `${name}:${today()}`;
    cur = { review: true, who: name, isOwl, q: { list: pool.list.map(makeQ), i: 0, first: 0, tried: false }, paid: !!ctx.state.seen[key], key };
    open(`<div class="bubble"><b>${isOwl ? '🦉 Ollie' : '🙂 ' + esc(name)}:</b> “${isOwl ? 'Let\'s practise the words you know!' : 'Hi! Can you help me with a word?'}”<br><span>${isOwl ? `Ôn ${pool.list.length} từ${pool.due ? ` · ${pool.due} từ đến hạn ôn hôm nay` : ''}. Ôn đúng lúc giúp con nhớ lâu!` : 'Trả lời đúng để kết bạn nhé!'}</span></div><section id="step-body" class="step-body"></section>`, 'review-panel');
    showReview();
  }
  function showReview() {
    const q = cur.q, it = q.list[q.i]; q.tried = false;
    let html = `<div class="progress-dots">${q.list.map((_, k) => `<i class="${k < q.i ? 'ok' : k === q.i ? 'now' : ''}"></i>`).join('')}</div>`;
    if (it.kind === 'listen') html += `<h3 class="step-title">🎧 Nghe và chọn tranh</h3><div class="row center"><button class="listen-btn" data-act="rv-play">🔊 Nghe lại</button></div><div class="pic-grid">${it.opts.map((o, k) => `<button class="pic-opt" data-act="rv-pick" data-k="${k}"><span>${o.emoji}</span></button>`).join('')}</div>`;
    if (it.kind === 'look') html += `<h3 class="step-title">👀 Đây là gì?</h3><div class="yn-card"><span>${it.w.emoji}</span></div><div class="text-opts">${it.opts.map((o, k) => `<button class="text-opt" data-act="rv-pick" data-k="${k}">${esc(o.en)}</button>`).join('')}</div>`;
    if (it.kind === 'spell') html += `<h3 class="step-title">✏️ Gõ từ tiếng Anh</h3><div class="spell-card"><span>${it.w.emoji}</span><small>${esc(it.w.vi)}</small></div><div class="row center"><input id="rv-type" class="type-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="gõ ở đây…" aria-label="Gõ từ tiếng Anh"><button class="big-btn" data-act="rv-type">Kiểm tra</button></div><p class="hint">Gợi ý: ${it.w.en.length} chữ cái, bắt đầu bằng “${esc(it.w.en[0])}”.</p>`;
    html += `<p class="feedback" id="fb"></p>`;
    body().innerHTML = html;
    if (it.kind === 'listen') setTimeout(() => playFile(it.w.audio), 250);
    if (it.kind === 'spell') setTimeout(() => panel.querySelector('#rv-type')?.focus(), 50);
  }
  function reviewAnswer(ok) {
    const q = cur.q, it = q.list[q.i];
    if (!q.tried) markWord(ctx.state, it.w.en, ok);
    if (ok) {
      if (!q.tried) { q.first++; if (!cur.paid) coin(cur.isOwl ? 3 : 5); }
      chime(true, ctx.state.sound); playFile(it.w.audio);
      panel.querySelector('#fb').innerHTML = `✅ <b>${esc(it.w.en)}</b> = ${esc(it.w.vi)}`;
      panel.querySelectorAll('#step-body button, #step-body input').forEach(b => b.disabled = true);
      setTimeout(() => { q.i++; if (q.i < q.list.length) showReview(); else reviewDone(); }, 1200);
    } else { q.tried = true; chime(false, ctx.state.sound); panel.querySelector('#fb').innerHTML = `Chưa đúng. ${it.kind === 'spell' ? `Từ đúng là <b>${esc(it.w.en)}</b> — con gõ lại nhé.` : 'Con thử lại nhé!'}`; }
    ctx.save();
  }
  function reviewDone() {
    const q = cur.q;
    if (!cur.isOwl && q.first === q.list.length && !ctx.state.friends[cur.who]) { ctx.state.friends[cur.who] = today(); toast(`🤝 ${cur.who} đã thành bạn của con!`); }
    if (!cur.isOwl) ctx.state.seen[cur.key] = 1;
    ctx.save(); ctx.hud();
    body().innerHTML = `<div class="win"><div class="win-star">${cur.isOwl ? '🦉' : '🤝'}</div><h3>${cur.isOwl ? 'Ôn bài xong rồi!' : ctx.state.friends[cur.who] ? `${esc(cur.who)} là bạn của con!` : 'Cảm ơn con!'}</h3><p>Đúng ngay lần đầu ${q.first}/${q.list.length}. ${q.first < q.list.length ? 'Những từ sai sẽ quay lại sớm để con ôn tiếp.' : 'Trí nhớ siêu đỉnh!'}</p><div class="row"><button class="big-btn" data-act="close">Tiếp tục khám phá</button></div></div>`;
  }

  async function action(act, el) {
    switch (act) {
      case 'close': close(); break;
      case 'step': cur.step = el.dataset.step; renderHouse(); break;
      case 'say': sayEn(el.dataset.text); break;
      case 'play': playFile(el.dataset.src); break;
      case 'learn-word': learnWord(+el.dataset.i); break;
      case 'learn-done': cur.unit.words.forEach(w => introduce(w.en)); ctx.save(); stepDone('learn', 'Con đã biết 4 từ mới. Ollie sẽ nhắc con ôn lại vào ngày mai!'); break;
      case 'listen-again': listenPlay(); break;
      case 'listen-pick': listenPick(+el.dataset.k); break;
      case 'yn': { const it = cur.q.list[cur.q.i], ok = (el.dataset.v === '1') === it.yes; if (ok) playFile(it.w.audio); readResult(ok, ok ? (it.yes ? `Đúng! Đây là <b>${esc(it.w.en)}</b> (${esc(it.w.vi)}).` : `Đúng! Đây là <b>${esc(it.w.en)}</b>, không phải ${esc(it.word)}.`) : 'Con nhìn kỹ tranh và đọc lại từ nhé.', it.w.en); break; }
      case 'spell-tap': spellTap(+el.dataset.k); break;
      case 'spell-back': { const it = cur.q.list[cur.q.i]; it.typed.pop(); drawSpell(); break; }
      case 'mcq': { const u = cur.unit, ok = +el.dataset.k === u.answer; el.classList.add(ok ? 'right' : 'wrong'); if (!ok) el.disabled = true; readResult(ok, ok ? esc(u.explain) : `${esc(u.explain)}`); break; }
      case 'order-tap': orderTap(+el.dataset.k); break;
      case 'order-back': { const it = cur.q.list[cur.q.i]; it.picked.pop(); drawOrder(); break; }
      case 'speak-listen': speakListen(); break;
      case 'speak-mic': speakMic(); break;
      case 'speak-self': nextSpeak(); break;
      case 'next-house': { const n = ctx.nextUnit(); close(); if (n) { ctx.world.teleportTo(n.id); setTimeout(() => openHouse(n), 450); } break; }
      case 'rv-play': playFile(cur.q.list[cur.q.i].w.audio); break;
      case 'rv-pick': { const it = cur.q.list[cur.q.i], ok = it.opts[+el.dataset.k].en === it.w.en; el.classList.add(ok ? 'right' : 'wrong'); if (!ok) el.disabled = true; reviewAnswer(ok); break; }
      case 'rv-type': { const it = cur.q.list[cur.q.i], v = norm(panel.querySelector('#rv-type').value); if (!v) break; reviewAnswer(v === norm(it.w.en)); break; }
      default: return false;
    }
    return true;
  }
  panel.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'rv-type') action('rv-type'); });
  return { openHouse, openReview, open, close, action, get busy() { return !panel.hidden; }, get current() { return cur; } };
}
