import {credit,progressLink} from './day-pass.js?v=brush1';
import {campus} from './family-campus.js?v=sovui1';
import { addCurriculum } from './mom-curriculum.js?v=1';
import { createReview, reviewGroups } from './mom-review.js?v=term1';
import { populate, suggest, companion } from './mom-path.js?v=full-units-1';
// "Học cùng Mẹ" — bài học từng bước (5 chặng) cho Bông.
// Chỉ chứa giao diện + logic chạy bài. Nội dung bài nằm ở mom-lessons-data.js.
// Routes: #mom[/programId]  ·  #mom-lesson/<unitId>
import { MOM_PROGRAMS, MOM_STEPS } from './mom-lessons-data.js?v=mom-20261207-r1';
import { characterSVG } from './story-rounds-art.js?v=rounds-character-stickers-20261205-r2';
import { speakAs, stopVoice } from './family-voice.js?v=family-voice-20261205-r1';

// Mom's lines are pre-recorded with a woman's voice (tools/make_mom_voice.py). momKey() must match
// tools/mom_voice_collect.mjs. A line without a file falls back to the device voice (family-voice.js).
const MOM_VOICE = 'assets/mom-voice/';
const momKey = text => String(text || '')
  .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '')
  .replace(/[“”"]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase();
let momClips = null;
const loadMomClips = () => (momClips ||= fetch(`${MOM_VOICE}manifest.json?v=mom-voice-20261205-r1`).then(r => (r.ok ? r.json() : {})).catch(() => ({})));

const MOM_ART = { kind: 'woman', hair: '#3b2a20', hairStyle: 'long', outfit: '#f28cb1', acc: 'flower' };
const PRAISE = ['Giỏi lắm con yêu!', 'Đúng rồi, Bông giỏi quá!', 'Tuyệt vời, con nghe rất kỹ!', 'Mẹ tự hào về con!', 'Chính xác luôn, con yêu!'];
const pickOne = a => a[Math.floor(Math.random() * a.length)];
const joinParts = parts => parts.join(' ').replace(/\s+([.?!,])/g, '$1').replace(/\s+/g, ' ').trim();

const TABLE_SVG = '<svg class="mom-table" viewBox="0 0 120 80" width="1.6em" height="1.05em"><rect x="4" y="8" width="112" height="12" rx="4" fill="#b7793f"/><rect x="14" y="20" width="9" height="56" rx="3" fill="#94592b"/><rect x="97" y="20" width="9" height="56" rx="3" fill="#94592b"/></svg>';
const SCENE_FLAT = new Set(['🛏️', '📕', '🚂', '💻', '🪑', 'table']), SCENE_CONT = new Set(['📦', '👜', '🥣']);
// Tranh vị trí: a (con vật/đồ vật) đặt in/on/under/next to/in front of/behind b.
export function sceneHTML(sc, e = x => x) {
  if (!sc) return '';
  const slug = String(sc.prep || 'next to').replace(/\s+/g, '-');
  const b = sc.b === 'table' ? TABLE_SVG : sc.b;
  const kind = SCENE_FLAT.has(sc.b) ? 'flat' : SCENE_CONT.has(sc.b) ? 'cont' : sc.b === '🌳' ? 'tree' : '';
  const front = slug === 'in' && kind === 'cont' ? `<span class="b front" aria-hidden="true">${b}</span>` : '';
  return `<div class="mom-prep p-${slug} ${kind}" role="img" aria-label="${e(sc.label || sc.prep)}"><span class="b" aria-hidden="true">${b}</span><span class="a" aria-hidden="true">${sc.a}</span>${front}</div>`;
}
export const unitLabel = u => `${u.series ? u.series+" · " : ""}${u.origin?.startsWith("starters-") ? "Chủ đề" : "Unit"} ${u.unit}${u.lesson ? ` · Lesson ${u.lesson}` : ''}`;

export function findMomUnit(id) {
  for (const p of MOM_PROGRAMS) for (const u of p.units) if (u.id === id) return { program: p, unit: u };
  return null;
}

export function createMomLessons({ state, save, toast, escapeHTML: e, familyPhotos, root = () => document.querySelector('#main'), onComplete = () => {} }) {
  let audio = null, L = null, viVoice;
  const store = () => (state.momLessons && typeof state.momLessons === 'object' ? state.momLessons : (state.momLessons = {}));
  const rec = id => store()[id] || {};

  // ------------------------------------------------------------ sound
  let playSeq = 0;
  function stop() { playSeq++; try { audio?.pause(); } catch {} audio = null; stopVoice(); }
  // Mom always speaks with a woman's voice: English with an English voice (never a Vietnamese
  // one), Vietnamese only with a woman's Vietnamese voice (see family-voice.js).
  function tts(text, lang = 'en-US') {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return false;
    const vi = /^vi/i.test(lang);
    speakAs(text, { role: 'mom', lang: vi ? 'vi' : 'en' }).then((ok) => {
      if (!ok) toast(vi ? 'Máy này chưa có giọng nữ tiếng Việt. Mẹ mở trang bằng Microsoft Edge (có giọng Hoài My) hoặc đọc lời nhắn cho con nhé!' : 'Máy chưa đọc được tiếng Anh. Mẹ đọc mẫu giúp con nhé!');
    });
    return true;
  }
  // Mom's recorded clip first, then the lesson's own file, then the device voice.
  async function say(text, lang, src) {
    stop();
    const seq = playSeq;
    const clips = await loadMomClips();
    if (seq !== playSeq) return;
    const clip = clips[lang]?.[momKey(text)];
    const files = [clip && MOM_VOICE + clip, src].filter(Boolean);
    const next = () => {
      if (seq !== playSeq) return;
      const url = files.shift();
      if (!url) { if (!tts(text, lang === 'vi' ? 'vi-VN' : 'en-US')) toast('Máy chưa đọc được tiếng Anh. Mẹ đọc mẫu giúp con nhé!'); return; }
      const a = new Audio(url); audio = a;
      a.onerror = () => { if (audio === a) next(); };
      a.play().catch(() => { if (audio === a) next(); });
    };
    next();
  }
  function sayEn(text, src) { say(text, 'en', src); }
  function hasViVoice() { return typeof Audio !== 'undefined' || !!(window.speechSynthesis && window.SpeechSynthesisUtterance); }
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
  function celebrateFamily() {
    document.querySelectorAll('.mom-active .family-sticker').forEach(el => { el.classList.remove('family-bounce'); void el.offsetWidth; el.classList.add('family-bounce'); setTimeout(() => el.classList.remove('family-bounce'), 900); });
    const host = document.body, symbols = ['✨', '⭐', '💖', '🌸', '🎉'];
    for (let i = 0; i < 22; i++) { const bit = document.createElement('span'); bit.className = 'mom-photo-confetti'; bit.textContent = pickOne(symbols); bit.style.left = Math.random() * 100 + 'vw'; bit.style.setProperty('--fall-x', (Math.random() * 100 - 50) + 'px'); bit.style.animationDelay = Math.random() * .35 + 's'; host.appendChild(bit); setTimeout(() => bit.remove(), 1700); }
  }
  function starRain() {
    for (let i = 0; i < 36; i++) {
      const s = document.createElement('span'); s.className = 'mom-star-rain'; s.textContent = pickOne(['⭐', '🌟', '🏆', '🌸', '💖']);
      s.style.left = Math.random() * 100 + 'vw'; s.style.animationDelay = Math.random() * 0.9 + 's'; s.style.fontSize = 18 + Math.random() * 22 + 'px';
      document.body.appendChild(s); setTimeout(() => s.remove(), 3200);
    }
  }

  // ------------------------------------------------------------ pieces
  const familyDuo = (className = '') => familyPhotos ? `<div class="mom-family-duo ${className}" aria-label="Bông và Sữa cổ vũ">${familyPhotos.sticker('bong', 'mom-child-sticker', 'Bông')}<span>💞</span>${familyPhotos.sticker('sua', 'mom-child-sticker', 'Sữa')}</div>` : '';
  let allMomUnits;
  function configure(topics, lessons, book=[], decks=[]) {
    if (allMomUnits) return;
    // Keep previously earned sticker sets even as the catalogue grows.
    const earned=MOM_PROGRAMS.filter(p=>p.units.every(u=>rec(u.id).done));
    if(earned.length && !state.momLevelAwards){
      state.momLevelAwards=earned.map(p=>p.id);
      save();
    }
    populate(MOM_PROGRAMS, topics, lessons);
    const complete=MOM_PROGRAMS.filter(p=>p.units.every(u=>rec(u.id).done));
    for(const p of complete)if(!state.momLevelAwards?.includes(p.id)){
      (state.momLevelAwards ||= []).push(p.id);
      save();
    }
    addCurriculum(MOM_PROGRAMS,topics,book,companion);
    for(const p of MOM_PROGRAMS)for(const u of p.units){
      const deck=decks.find(d=>(u.deckId && d.id===u.deckId) || (u.ppt && d.level===p.id && d.unit===u.unit && String(d.lesson).split(/\s*[+&]\s*/).includes(String(u.lesson))));
      if(deck)u.deckId=deck.id;
    }
    allMomUnits = MOM_PROGRAMS.flatMap(program => program.units.map(unit => ({ program, unit })));
  }
  function companionLink(id) {
    const u = allMomUnits.find(x => x.unit.origin === id)?.unit;
    return u ? `<a class="mom-companion" href="#mom-lesson/${u.id}">🌷 ${rec(u.id).done?'Ôn lại':rec(u.id).at?'Học tiếp':'Học 5 bước'} cùng Mẹ →</a>` : '';
  }
  function tools(){
    return `<div class="mr-tools" role="group" aria-label="Cỡ chữ và hình"><b>Cỡ chữ và hình</b>${[['auto','Tự động'],['large','Lớn'],['xl','Rất lớn']].map(([id,label])=>`<button data-action="mom-size" data-mode="${id}" aria-pressed="${(state.momReading||'auto')===id}">${label}</button>`).join('')}</div>`;
  }
  const review=createReview({state,save,e,root,stop,sayEn,chime,tools,sticker:()=>stickerArt('mom','mom-story-sticker')});
  const family=campus({state,save,e,root,stop,sayEn,programs:MOM_PROGRAMS,sticker:person=>stickerArt(person,'cp-sticker'),toast,tools,next:()=>suggest(allMomUnits.map(item=>item.unit),rec)});
  function recommendation(level) {
    const program = MOM_PROGRAMS.find(p=>p.id===level);
    const units = program?.units || allMomUnits.map(x=>x.unit);
    const u = suggest(units,rec), r = rec(u.id);
    const step = r.done ? 0 : r.cursor ?? r.reached ?? 0;
    const detail = step===1 ? `Từ ${(r.wi||0)+1}/${u.words.length}` : step===2 ? `Mẫu câu ${(r.pi||0)+1}/${u.patterns.length}` : step===3 ? `Câu ${(r.qi||0)+1}/${u.practice.length}` : MOM_STEPS[step]?.label;
    const label = r.done ? 'Ôn lại cùng Mẹ' : r.at || r.reached ? 'Học tiếp cùng Mẹ' : 'Bài tiếp theo cùng Mẹ';
    const recent=units.filter(x=>rec(x.id).at || rec(x.id).done || review.pending(x))
      .sort((a,b)=>Number(!!review.pending(b))-Number(!!review.pending(a)) || (rec(b.id).at||0)-(rec(a.id).at||0))[0] || u;
    return `<a class="mom-suggest" href="#mom-lesson/${u.id}"><span>${u.emoji}</span><div><small>${label} · ${e(findMomUnit(u.id).program.name)} · ${unitLabel(u)}</small><strong>${e(u.title_vi)}</strong><span>${e(u.title_en)} · Bước ${step+1}/5 · ${detail}</span></div><b>Vào bài →</b></a><div class="mr-recent">${review.directoryLink(findMomUnit(u.id).program)} ${review.link(recent)} <b>${e(recent.title_vi)}</b></div>`;
  }
  function parentGuide() {
    const u=L.unit, example=u.patterns[L.pi].examples[0];
    const tip=[
      `Mẹ mời con đoán chủ đề “${u.title_vi}” qua tranh. Hỏi con đã biết từ nào, rồi cùng chọn một từ muốn nhớ.`,
      `Mẹ đọc “${u.words[L.wi].en}”, rồi mời con diễn tả hoặc vẽ “${u.words[L.wi].vi}”. Sau một lượt khác, che chữ và mời con tự nhớ.`,
      `Mẹ nói “${example.vi}” để con thử nói tiếng Anh. Chờ con nghĩ. Nếu con nói đúng ý, mẹ đáp lại bằng câu “${example.en}” rồi đổi vai.`,
      `Để con tự thử trước. Nếu con cần, Mẹ gợi ý nhẹ nhàng. ${u.practice[L.qi].hint || 'Mình nghe lại một lần nhé.'}`,
      `Mẹ hỏi con thích từ nào nhất trong bài “${u.title_vi}”. Để con dạy lại cho Sữa rồi hẹn ngày mai cùng ôn một câu.`
    ][L.step];
    return `<details class="mom-coach" ${L.guide?'open':''}><summary>💛 Gợi ý cho Mẹ · ${MOM_STEPS[L.step].label}</summary><p>${e(tip)}</p></details>`;
  }
  const stickerPeople = ['bong', 'sua', 'mom'];
  const personNames = { dad:'Ba Thắng', bong: 'Bông', sua: 'Sữa', mom: 'Mẹ Hiền' };
  const personEmojis = { dad:'👨', bong: '🌸', sua: '🧸', mom: '💛' };
  function stickerMember(unit) {
    const saved = rec(unit.id).familySticker;
    if (stickerPeople.includes(saved)) return saved;
    const index = allMomUnits.findIndex(item => item.unit.id === unit.id);
    return stickerPeople[(Math.max(index, 0)) % stickerPeople.length];
  }
  function stickerArt(person, className = '') {
    return familyPhotos ? familyPhotos.sticker(person, className, personNames[person]) : `<span class="mom-collectible-fallback ${className}" aria-label="${personNames[person]}">${personEmojis[person]}</span>`;
  }
  function levelHint(program) {
    return ({
      starters: 'Starters · Nhìn tranh, nghe Mẹ đọc rồi thử một từ hoặc câu ngắn. Nếu khó, mở gợi ý và làm chậm từng bước.',
      movers: 'Movers · Tìm từ khóa trong câu. Mẹ đọc mẫu, con ghép từng phần rồi đọc lại cả câu.',
      flyers: 'Flyers · Chia câu dài thành cụm nhỏ, tìm chủ ngữ và động từ. Con có thể xin Mẹ gợi ý trước khi thử lại.',
      everybody: 'Everybody Up · Ôn từ quen thuộc rồi dùng câu mẫu trong tình huống mới. Bông thử nói cả câu nhé.',
    })[program.id] || 'Mình làm từng bước. Mẹ sẽ gợi ý thêm nếu con cần.';
  }
  function levelCard(program) {
    const done = program.units.filter(unit => rec(unit.id).done).length;
    const total = program.units.length;
    const percent = total ? Math.round(done / total * 100) : 0;
    const isComplete = done === total;
    return `<article class="mom-level-card ${isComplete ? 'complete' : ''}" style="--pc:${program.colour}"><div class="mom-level-emblem">${isComplete ? '🏆' : program.emoji}</div><div class="mom-level-copy"><span>${e(program.name)} · ${e(program.note)}</span><b>${isComplete ? 'Cấp độ đã hoàn thành!' : `Sticker ${done}/${total}`}</b><small>${e(isComplete ? 'Bông đã mở huy hiệu cấp độ và bộ 3 sticker gia đình.' : `Còn ${total - done} bài để mở huy hiệu ${program.name} cùng bộ sticker thưởng. ${levelHint(program)}`)}</small><div class="mom-level-track"><i style="width:${percent}%"></i></div></div><a href="#mom/${program.id}" aria-label="Mở cấp độ ${e(program.name)}">${isComplete ? 'Xem lại' : 'Khám phá'} →</a></article>`;
  }
  function stickerAlbum() {
    const lessons = allMomUnits.filter(({ unit }) => rec(unit.id).done).map(({ program, unit }) => ({ kind: 'lesson', program, unit, person: stickerMember(unit) }));
    const completedLevels = MOM_PROGRAMS.filter(program => state.momLevelAwards?.includes(program.id) || program.units.every(unit => rec(unit.id).done));
    const levelRewards = completedLevels.flatMap(program => stickerPeople.map(person => ({ kind: 'level', program, person })));
    const earned = [...lessons, ...levelRewards];
    const counts = Object.fromEntries(stickerPeople.map(person => [person, earned.filter(sticker => sticker.person === person).length]));
    return `<section class="mom-sticker-album" aria-label="Bộ sưu tập sticker gia đình"><header><div><span>💌 NHẬT KÝ NHỎ CỦA GIA ĐÌNH</span><h2>Bộ sưu tập sticker</h2><p>Mỗi bài hoàn thành tặng 1 sticker; hoàn tất cả cấp độ nhận thêm bộ 3 sticker gia đình.</p><div class="mom-sticker-family-counts"><span>🌸 Bông <b>${counts.bong}</b></span><span>🧸 Sữa <b>${counts.sua}</b></span><span>💛 Mẹ <b>${counts.mom}</b></span></div></div><b class="mom-sticker-count">${earned.length} <small>sticker</small> ✨</b></header>${earned.length ? `<div class="mom-sticker-grid">${earned.map(({ kind, program, unit, person }) => `<article class="mom-earned-sticker ${kind === 'level' ? 'level-reward' : ''}">${stickerArt(person, 'mom-collectible-sticker')}<b>${e(personNames[person])}</b><small>${e(program.name)} · ${kind === 'level' ? 'Thưởng hoàn tất cấp độ' : unitLabel(unit)}</small><span>${kind === 'level' ? `Cùng Mẹ chinh phục ${e(program.name)}!` : e(unit.title_vi)}</span></article>`).join('')}</div>` : `<div class="mom-sticker-empty">${stickerArt('bong', 'mom-empty-sticker')}<p>Sticker đầu tiên đang chờ Bông! Hoàn thành một bài rồi cùng Mẹ mở món quà nhé 🌟</p></div>`}</section>`;
  }
  function familyStoryCard() {
    return `<div class="mom-family-story"><div class="mom-story-stickers">${stickerArt('mom', 'mom-story-sticker')}${stickerArt('bong', 'mom-story-sticker')}${stickerArt('sua', 'mom-story-sticker')}</div><div><span>CHUYỆN NHÀ MÌNH</span><b>Mẹ, Bông và Sữa cùng khám phá</b><small>Nhìn sticker gia đình, nghe câu chuyện của bài học rồi chọn một việc con muốn thử.</small></div><span class="mom-story-sparkle" aria-hidden="true">✨</span></div>`;
  }
  function familyTalkEntry(level = 'starters') {
    const talkLevel = ['starters', 'movers', 'flyers'].includes(level) ? level : 'starters';
    return `<section class="mom-talk-entry"><div class="mom-talk-entry-family">${familyPhotos ? `${familyPhotos.sticker('dad', 'mom-talk-entry-sticker', 'Ba Thắng')}${familyPhotos.sticker('bong', 'mom-talk-entry-sticker', 'Bông')}${familyPhotos.sticker('sua', 'mom-talk-entry-sticker', 'Sữa')}` : '👨🏻‍👧🏻‍👦🏻'}</div><div><span class="eyebrow">NGHE · NÓI · ĐỔI TÌNH HUỐNG NGẪU NHIÊN</span><h2>Ba Thắng cùng Bông và Sữa luyện nói</h2><p>Mở tủ lạnh, chơi game, học bài, giúp Ba khi đau bụng, cùng giải quyết bất đồng và ôm nhau trước giờ ngủ. Mỗi câu đều có giọng đọc mẫu và phụ đề song ngữ.</p></div><a href="#mom-talk/${talkLevel}" class="mom-talk-entry-button">🎙️ Bắt đầu trò chuyện</a></section>`;
  }
  function levelPrompt() {
    return `<aside class="mom-level-prompt"><span>${L.program.emoji}</span><div><b>Gợi ý của Mẹ · ${e(L.program.name)}</b><small>${e(levelHint(L.program))}</small></div>${stickerArt('mom', 'mom-prompt-sticker')}</aside>`;
  }
  const momFigure = (mood = '') => `<div class="mom-figure ${mood}" aria-hidden="true">${familyPhotos ? familyPhotos.sticker('mom', 'mom-figure-photo', 'Mẹ Hiền') : characterSVG(MOM_ART, 'Mẹ', { mood: mood === 'happy' ? 'happy' : '' })}<span class="mom-name">Mẹ Hiền</span></div>`;
  const bubble = (html, { mood = '', voice = '' } = {}) => `<div class="mom-talk">${momFigure(mood)}<div class="mom-bubble" role="status"><div class="mom-bubble-text">${html}</div>${familyDuo('mom-bubble-family')}${voice && hasViVoice() ? `<button class="mom-voice" data-action="mom-voice" data-text="${e(voice)}" aria-label="Nghe Mẹ nói">🔈 Nghe Mẹ nói</button>` : ''}</div></div>`;
  const nextBtn = (label, { ready, action = 'mom-next', lock = '' } = {}) =>
    `<div class="mom-next-row"><button class="mom-next ${ready ? 'ready' : ''}" data-action="${action}" ${ready ? '' : 'disabled'} aria-label="${e(label)}">${e(label)}</button>${!ready && lock ? `<div class="mom-lock">🔒 ${e(lock)}</div>` : ''}</div>`;
  function progressBar() {
    const reached = Math.max(rec(L.unit.id).reached || 0, L.step);
    return `<nav class="mom-progress" aria-label="Các bước của bài học"><div class="mom-progress-head"><div class="mom-progress-text">Bước ${L.step + 1}/5 – ${MOM_STEPS[L.step].label}</div>${familyDuo("mom-progress-duo")}</div><ol>${MOM_STEPS.map((s, i) => `<li class="${i < L.step ? 'done' : i === L.step ? 'now' : ''}"><button data-action="mom-goto" data-step="${i}" ${i <= reached && i !== L.step ? '' : 'disabled'} aria-label="Bước ${i + 1}: ${s.label}"><span class="mom-dot">${i < L.step ? '✓' : s.icon}</span><span class="mom-step-label">${s.label}</span></button></li>`).join('')}</ol><div class="mom-bar"><i style="width:${(L.step / 4) * 100}%"></i></div></nav>${levelPrompt()}`;
  }

  // ------------------------------------------------------------ hub
  function programCards(active) {
    return `<div class="mom-programs" role="tablist">${MOM_PROGRAMS.map(p => `<a role="tab" aria-selected="${p.id === active}" class="mom-program ${p.id === active ? 'active' : ''}" style="--pc:${p.colour}" href="#mom/${p.id}"><span class="mom-program-emoji">${p.emoji}</span><b>${e(p.name)}</b><small>${e(p.note)}</small></a>`).join('')}</div>`;
  }
  function unitStatus(u) {
    const r = rec(u.id);
    if (r.done) return `<span class="mom-badge done">✅ Đã hoàn thành ${'⭐'.repeat(r.stars || 3)}</span>`;
    if (r.reached || r.at) return `<span class="mom-badge go">Đang học: Bước ${(r.cursor ?? r.reached ?? 0) + 1}/5</span>`;
    return `<span class="mom-badge new">Bài mới</span>`;
  }
  function suggestedLevel() {
    return findMomUnit(suggest(allMomUnits.map(x=>x.unit),rec).id).program.id;
  }
  function lessonDirectory(p){
    const next=suggest(p.units,rec);
    return `<div class="mom-units">${reviewGroups(p).map(g=>{
      const done=g.lessons.filter(u=>rec(u.id).done).length;
      const first=g.lessons[0];
      const book=first.ppt?'Bài giảng cùng Mẹ':first.series||'Tự luyện';
      return `<details class="mom-folder" ${g.lessons.includes(next)?'open':''}><summary><span>${first.emoji} ${e(book)} · ${e(g.label)} · ${e(g.title)}</span><small>${done}/${g.lessons.length} bài</small></summary>
        <a class="mr-link" href="#mom-review/${g.id}">Dò trọn ${e(g.label)} →</a>
        ${g.lessons.map(u=>`<article class="mom-unit" style="--pc:${p.colour}"><div class="mom-unit-emoji">${u.emoji}</div><div class="mom-unit-body"><div class="mom-unit-kicker">${e(p.name)} · ${unitLabel(u)}</div><h2>${e(u.title_en)}</h2><p>${e(u.title_vi)} · ${u.words.length} từ · ${u.patterns.length} mẫu câu · ${u.practice.length} bài tập</p>${u.deckId?`<a class="mr-link" href="#ppt-view/${u.deckId}">Mở PowerPoint</a>`:''}${unitStatus(u)} ${review.link(u)} <a class="mr-link" href="#together/guide~${u.id}">8 bước nhập vai</a>${rec(u.id).done ? `<div class="mom-unit-sticker">Đã sưu tập: ${e(personNames[stickerMember(u)])} ${personEmojis[stickerMember(u)]}</div>` : ''}</div><a class="mom-start" href="#mom-lesson/${u.id}">${rec(u.id).done ? 'Học lại cùng Mẹ 🔁' : rec(u.id).reached ? 'Học tiếp cùng Mẹ 👉' : 'Bắt đầu cùng Mẹ 👉'}</a></article>`).join('')}</details>`;
    }).join('')}</div>`;
  }
  function hub(arg=suggestedLevel()) {
    const p = MOM_PROGRAMS.find(x => x.id === arg) || MOM_PROGRAMS[0];
    return `<section class="mom-hub">
      <div class="mom-hub-head"><div><span class="eyebrow">HỌC TỪNG BƯỚC · 5 CHẶNG MỖI BÀI</span><h1>Mẹ dạy Bông và Sữa học</h1></div><button class="mom-photo-setup hub-photo-setup" data-action="family-photo-open" aria-label="Thêm hoặc đổi ảnh gia đình">📷 Ảnh gia đình</button></div>
      ${bubble(`Bông ơi, mình học từng chút một thôi con nhé: <b>Mẹ mở bài → học từng từ → mẫu câu → bài tập ứng dụng → tổng kết</b>. Con làm xong bước nào thì nút phát sáng mới mở cho bước sau.`, { voice: 'Bông ơi, mình học từng chút một thôi con nhé.' })}
      ${family.banner()}${recommendation(p.id)}
      ${programCards(p.id)}${lessonDirectory(p)}
      ${familyTalkEntry(p.id)}
      <section class="mom-level-path"><header><div><span>🌱 TỪNG BƯỚC LÊN CẤP</span><h2>Hành trình học và nhận quà</h2><p>Con tự chọn cấp độ. Hoàn thành bài để sưu tập sticker; xong tất cả bài trong một cấp sẽ nhận huy hiệu của cấp đó.</p></div>${stickerArt('bong', 'mom-path-sticker')}</header><div class="mom-level-grid">${MOM_PROGRAMS.map(levelCard).join('')}</div></section>
      ${stickerAlbum()}
      </section>`;
  }
  function cardHTML(compact = false, level = '') {
    const nextLevel = level || suggestedLevel();
    const collectedLessons = allMomUnits.filter(({ unit }) => rec(unit.id).done).length;
    const collectedLevelSets = MOM_PROGRAMS.filter(program => state.momLevelAwards?.includes(program.id) || program.units.every(unit => rec(unit.id).done)).length * stickerPeople.length;
    const collected = collectedLessons + collectedLevelSets;
    return `<section class="mom-entry ${compact ? 'compact' : ''}"><div class="mom-entry-art">${familyPhotos ? `<div class="mom-entry-family">${familyPhotos.sticker('mom', 'mom-entry-sticker', 'Mẹ Hiền')}${familyPhotos.sticker('bong', 'mom-entry-sticker', 'Bông')}${familyPhotos.sticker('sua', 'mom-entry-sticker', 'Sữa')}</div>` : characterSVG(MOM_ART, 'Mẹ')}</div><div class="mom-entry-copy"><div class="mom-entry-title"><span class="eyebrow">HỌC TỪNG BƯỚC CÙNG MẸ</span><button class="mom-photo-setup" data-action="family-photo-open" aria-label="Thêm hoặc đổi ảnh gia đình" title="Thêm ảnh gia đình">📷</button></div><h2>Mẹ dạy Bông và Sữa học</h2>${recommendation(level)}<p>Bông đã sưu tập ${collected} sticker. Mỗi bài hoàn thành mang về 3 sao và 1 sticker.</p><div class="actions"><a class="secondary" href="#mom/${nextLevel}">Chọn bài</a><a class="secondary" href="#mom-talk/${['starters', 'movers', 'flyers'].includes(level) ? level : 'starters'}">🎙️ Luyện nói cùng Ba</a></div></div></section>`;
  }

  // ------------------------------------------------------------ lesson
  function startLesson(id) {
    const f = findMomUnit(id); if (!f) return false;
    L = { ...f, step: 0, wi: 0, heard: new Set(), pi: 0, pat: {}, qi: 0, solved: false, tries: 0, sel: null, built: [], mood: '' };
    const r=rec(id);
    if (!r.done) {
      const clamp=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max?n:0;
      L.step=clamp(r.cursor??r.reached,4);
      L.wi=clamp(r.wi,L.unit.words.length-1);
      L.pi=clamp(r.pi,L.unit.patterns.length-1);
      L.qi=clamp(r.qi,L.unit.practice.length-1);
      if(L.step===3) autoPlay();
    }
    return true;
  }
  function render(arg) {
    if (!L || L.unit.id !== arg) { if (!startLesson(arg)) { location.hash = 'mom'; return; } }
    const host = root(); if (!host) return;
    document.body.classList.add('mom-active');
    const r=rec(arg);
    if(!r.done && (r.cursor!==L.step || r.wi!==L.wi || r.pi!==L.pi || r.qi!==L.qi)) {
      store()[arg]={...r, reached:Math.max(r.reached||0,L.step),cursor:L.step,wi:L.wi,pi:L.pi,qi:L.qi,at:Date.now()};
      save();
    }
    host.innerHTML = `<section class="mom-lesson" data-size="${state.momReading||'auto'}" style="--pc:${L.program.colour}"><div class="mom-lesson-top"><a class="mom-back" href="#mom/${L.program.id}">← Học cùng Mẹ</a><div class="mom-lesson-title"><span>${L.unit.emoji}</span><div><small>${e(L.program.name)} · ${unitLabel(L.unit)}</small><b>${e(L.unit.title_en)}</b></div></div></div>${tools()}<div class="mr-recent">${review.directoryLink(L.program)}${review.link(L.unit)}<span>Con thử nhớ trước khi xem đáp án nhé!</span></div>${L.unit.deckId?`<a class="mr-link" href="#ppt-view/${L.unit.deckId}">Mở PowerPoint của bài</a>`:''}${family.entry(L.unit.id)}${progressBar()}${parentGuide()}<div class="mom-stage">${[warmup, words, patterns, practice, summary][L.step]()}</div></section>`;
    const coach=host.querySelector('.mom-coach'), active=L;
    coach?.addEventListener('toggle',()=>{active.guide=coach.open;});
    host.querySelector('.mom-stage')?.classList.add('mom-enter');
  }
  function goStep(s) { stop(); celebrateFamily(); L.step = s; L.mood = ''; if (s === 1) L.wi = 0; if (s === 2) L.pi = 0; if (s === 3) { const r = rec(L.unit.id); L.qi = !r.done && r.qi > 0 && r.qi < L.unit.practice.length ? r.qi : 0; resetQ(); } render(L.unit.id); window.scrollTo({ top: 0, behavior: 'smooth' }); if (s === 3) autoPlay(); }

  // Step 1 — warm-up
  function warmup() {
    const w = L.unit.warmup;
    return `${bubble(w.mom.map(t => `<p>${e(t)}</p>`).join(''), { voice: w.mom.join(' ') })}
      <div class="mom-card mom-warm">${familyStoryCard()}<div class="mom-scene">${w.scene.map((s, i) => `<span style="animation-delay:${i * 0.15}s">${s}</span>`).join('')}</div><h3>Hôm nay Bông sẽ học:</h3><ul>${w.goals.map(g => `<li>${e(g)}</li>`).join('')}</ul><small class="mom-source">Nguồn bài: ${e(L.unit.source)}</small></div>
      ${nextBtn('Bắt đầu cùng Mẹ 👉', { ready: true })}`;
  }

  // Step 2 — one word at a time
  function words() {
    const ws = L.unit.words, w = ws[L.wi], heard = L.heard.has(L.wi), last = L.wi === ws.length - 1;
    return `${bubble(heard ? `<p>Giỏi lắm con yêu! Bây giờ con <b>đọc to theo Mẹ 3 lần</b>: “${e(w.en)}”. ${last ? 'Rồi con bấm nút sáng để sang phần mẫu câu nhé!' : 'Xong rồi thì con bấm “Từ tiếp theo” nhé!'}</p>` : `<p>${e(w.tip)}</p><p><b>Bông bấm vào cái loa 🔊 để nghe Mẹ đọc mẫu nhé!</b></p>`, { mood: heard ? 'happy' : '', voice: heard ? 'Giỏi lắm con yêu! Con đọc to theo mẹ ba lần nhé.' : w.tip })}
      <div class="mom-card mom-word-card"><div class="mom-word-count">Từ ${L.wi + 1}/${ws.length}<span>${ws.map((_, i) => `<i class="${i < L.wi || L.heard.has(i) ? 'ok' : i === L.wi ? 'now' : ''}"></i>`).join('')}</span></div>
        ${w.scene ? `<div class="mom-word-pic scene">${sceneHTML(w.scene, e)}</div>` : `<div class="mom-word-pic" aria-hidden="true">${w.emoji}</div>`}
        <div class="mom-word-en">${e(w.en)}</div><div class="mom-word-ipa">${e(w.ipa)}</div><div class="mom-word-vi">🇻🇳 ${e(w.vi)}</div>
        <button class="mom-speaker ${heard ? '' : 'glow'}" data-action="mom-say-word" aria-label="Nghe và đọc theo: ${e(w.en)}">🔊<span>${heard ? 'Nghe lại' : 'Nghe & Đọc theo'}</span></button>
      </div>
      ${nextBtn(last ? 'Xong từ vựng – sang Mẫu câu ➡️' : 'Từ tiếp theo ➡️', { ready: heard, lock: 'Bấm loa 🔊 nghe Mẹ đọc để mở khóa' })}`;
  }

  // Step 3 — sentence patterns
  function patState() { return (L.pat[L.pi] ||= { heard: false, fill: {}, wrong: null }); }
  function slotOf(row) { return row.parts.find(p => typeof p === 'object'); }
  function slotFill(ps, s, ri) { return s && s.same !== undefined ? ps.fill[s.same] : ps.fill[ri]; }
  function patternSentence(row, ps, ri) { const s = slotOf(row); return joinParts(row.parts.map(p => (typeof p === 'object' ? (slotFill(ps, s, ri) || '___') : p))); }
  function patternReady() {
    const pt = L.unit.patterns[L.pi], ps = patState();
    return ps.heard && pt.rows.every((row, ri) => { const s = slotOf(row); if (!s || s.same !== undefined) return true; const c = s.slot.find(x => x.w === ps.fill[ri]); return c && c.ok !== false; });
  }
  function patterns() {
    const pt = L.unit.patterns[L.pi], ps = patState(), ready = patternReady(), last = L.pi === L.unit.patterns.length - 1;
    const rowsHTML = pt.rows.map((row, ri) => {
      const s = slotOf(row);
      const line = row.parts.map(p => typeof p === 'object'
        ? `<span class="mom-slot ${slotFill(ps, s, ri) ? 'filled' : ''} ${s.same !== undefined ? 'same' : ''} ${ps.wrong && ps.wrong.ri === ri ? 'wrong' : ''}">${e(slotFill(ps, s, ri) || '…')}</span>`
        : /^[.?!,]+$/.test(p) ? `<span class="mom-punct">${e(p)}</span>` : `<span class="mom-fixed">${e(p)}</span>`).join(' ');
      const chips = s && s.same === undefined ? `<div class="mom-chips" aria-label="Chọn từ để ghép vào ô màu cam">${s.slot.map(c => `<button class="mom-chip ${ps.fill[ri] === c.w ? 'on' : ''}" data-action="mom-fill" data-row="${ri}" data-w="${e(c.w)}">${e(c.w)}${c.vi ? `<small>${e(c.vi)}</small>` : ''}</button>`).join('')}</div>` : '';
      return `<div class="mom-row ${row.role}"><span class="mom-role">${row.role === 'ask' ? '❓ Hỏi' : row.role === 'answer' ? '💬 Đáp' : '🗣️ Nói'}</span><div class="mom-line">${line}</div>${chips}</div>`;
    }).join('');
    const filledAll = pt.rows.every((row, ri) => !slotOf(row) || slotFill(ps, slotOf(row), ri));
    const curVi = (() => { const ri = pt.rows.findIndex(r => slotOf(r)); if (ri < 0) return pt.vi(''); const c = slotOf(pt.rows[ri]).slot.find(x => x.w === ps.fill[ri]); return c ? pt.vi(c.vi || c.w, ps.fill) : ''; })();
    let momText = `<p>${e(pt.mom)}</p>`;
    if (ps.wrong) momText = `<p>Gần đúng rồi con ơi! ${e(ps.wrong.why || 'Con thử chọn từ khác nhé.')}</p>`;
    else if (ready) momText = `<p>${pickOne(PRAISE)} Con đọc to cả câu theo Mẹ nhé: <b>“${e(pt.rows.map((r, ri) => patternSentence(r, ps, ri)).join(' — '))}”</b></p>`;
    else if (!ps.heard) momText += `<p><b>Bông bấm “🔊 Mẹ đọc mẫu” để nghe trước nhé!</b></p>`;
    else if (!filledAll) momText += `<p><b>Giờ con chạm một thẻ từ để ghép vào ô màu cam nào!</b></p>`;
    return `${bubble(momText, { mood: ready ? 'happy' : '', voice: ps.wrong ? (ps.wrong.why || '') : pt.mom })}
      <div class="mom-card mom-pattern"><div class="mom-word-count">Mẫu câu ${L.pi + 1}/${L.unit.patterns.length} · ${e(pt.title)}</div>
        ${pt.rows.some(slotOf) ? `<div class="mom-legend"><span><i class="f"></i> Khung cố định</span><span><i class="s"></i> Từ thay thế</span></div>` : ''}
        ${rowsHTML}
        ${filledAll && curVi ? `<div class="mom-vi">🇻🇳 ${e(curVi)}</div>` : ''}
        <div class="mom-pattern-actions"><button class="mom-speaker small ${ps.heard ? '' : 'glow'}" data-action="mom-say-model">🔊<span>Mẹ đọc mẫu</span></button>${filledAll ? `<button class="mom-speaker small alt" data-action="mom-say-mine">🗣️<span>Nghe lại câu</span></button>` : ''}</div>
        <div class="mom-examples"><b>Ví dụ trong bài:</b>${pt.examples.map((x, k) => `<button class="mom-example" data-action="mom-say-example" data-k="${k}">🔊 <span>${e(x.en)}</span><small>${e(x.vi)}</small></button>`).join('')}</div>
      </div>
      ${nextBtn(last ? 'Tiếp tục – Luyện tập ➡️' : 'Tiếp tục – Mẫu câu sau ➡️', { ready, lock: !ps.heard ? 'Nghe Mẹ đọc mẫu trước nhé' : 'Ghép đúng từ vào ô màu cam để mở khóa' })}`;
  }

  // Step 4 — practice until right
  function resetQ() { L.solved = false; L.tries = 0; L.sel = null; L.built = []; L.mood = ''; L.shuffled = null; }
  function practice() {
    const P = L.unit.practice, q = P[L.qi], last = L.qi === P.length - 1;
    const word = en => L.unit.words.find(w => w.en === en);
    const grp = q.group || '', gi = P.map((x, i) => i).filter(i => (P[i].group || '') === grp), gpos = gi.indexOf(L.qi);
    let body = '', momText;
    const ask = q.mom || q.q || (q.type === 'order' ? 'Bông chạm các thẻ theo đúng thứ tự để xếp thành câu nhé!' : q.type === 'spell' ? 'Bông chạm các chữ cái để viết từ nhé!' : 'Con chọn đáp án đúng nhé!');
    if (L.solved) momText = `<p><b>${e(L.praise || pickOne(PRAISE))}</b> ${q.explain ? e(q.explain) : ''}</p><p>Con bấm <b>“${last ? 'Xem tổng kết' : 'Câu tiếp theo'}”</b> nhé!</p>`;
    else if (L.tries) momText = `<p>Con muốn thử lại hay nghe mẹ gợi ý?</p><p>${e(q.hint)}</p>`;
    else momText = `${gpos === 0 && q.intro ? `<p>${e(q.intro)}</p>` : ''}<p>${e(ask)}</p>`;
    const help = !L.solved && L.tries >= 2; // after two tries Mẹ softly highlights the answer
    const pic = q.scene ? `<div class="mom-q-pic scene">${sceneHTML(q.scene, e)}</div>` : q.pic ? `<div class="mom-q-pic ${(q.pic.match(/\p{Extended_Pictographic}/gu) || []).length > 1 ? 'many' : ''}" aria-hidden="true">${q.pic}</div>` : '';
    const speaker = q.say ? `<button class="mom-speaker small glow-soft" data-action="mom-say-q">🔊<span>${q.type === 'pick' ? 'Nghe lại từ' : 'Nghe Mẹ đọc'}</span></button>` : '';
    if (q.type === 'pick') {
      body = `${speaker}<div class="mom-pick">${q.options.map(o => { const w = word(o) || { emoji: '❓', en: o }; const ok = L.solved && o === q.answer, bad = L.sel === o && !L.solved; return `<button class="mom-pic ${ok ? 'ok' : ''} ${bad ? 'bad' : ''} ${help && o === q.answer ? 'help' : ''}" data-action="mom-answer" data-v="${e(o)}" ${L.solved ? 'disabled' : ''} aria-label="${e(w.en)}">${w.scene ? sceneHTML(w.scene, e) : `<span>${w.emoji}</span>`}<small>${e(w.en)}</small></button>`; }).join('')}</div>`;
    } else if (q.type === 'listen' || q.type === 'choose') {
      const shown = q.type === 'choose' ? (q.show ?? q.q) : q.show;
      body = `${pic}${shown ? `<div class="mom-q">${e(L.solved && q.solvedShow ? q.solvedShow : shown)}</div>` : ''}${speaker}<div class="mom-options ${q.options.every(o => String(o).length <= 6) ? 'short' : ''}">${q.options.map((o, i) => `<button class="mom-option ${L.solved && i === q.answer ? 'ok' : ''} ${L.sel === i && !L.solved ? 'bad' : ''} ${help && i === q.answer ? 'help' : ''}" data-action="mom-answer" data-v="${i}" ${L.solved ? 'disabled' : ''}><b>${String.fromCharCode(65 + i)}</b>${e(o)}</button>`).join('')}</div>`;
    } else if (q.type === 'order' || q.type === 'spell') {
      const spell = q.type === 'spell', target = spell ? [...q.word] : q.words;
      L.shuffled ||= spell ? shuffleNot([...target, ...(q.extra || [])]) : shuffleNot(q.words);
      const used = new Set(L.built);
      const nextNeed = target[L.built.length];
      body = `${pic}<div class="mom-q">${spell ? e(q.show || '') : '🇻🇳 ' + e(q.vi)}</div>${speaker}<div class="mom-build ${spell ? 'spell' : ''} ${L.solved ? 'ok' : ''} ${L.tries && !L.solved && L.built.length === target.length ? 'bad' : ''}">${L.built.length ? L.built.map((k, pos) => `<button class="mom-tile" data-action="mom-unbuild" data-pos="${pos}" ${L.solved ? 'disabled' : ''}>${e(L.shuffled[k])}</button>`).join('') : `<span class="mom-ph">${spell ? 'Chạm chữ cái bên dưới…' : 'Chạm thẻ từ bên dưới…'}</span>`}</div><div class="mom-tiles ${spell ? 'spell' : ''}">${L.shuffled.map((w, k) => `<button class="mom-tile ${used.has(k) ? 'used' : ''} ${help && w === nextNeed && !used.has(k) && L.shuffled.findIndex((x, j) => x === nextNeed && !used.has(j)) === k ? 'help' : ''}" data-action="mom-build" data-k="${k}" ${L.solved || used.has(k) || L.built.length >= target.length ? 'disabled' : ''}>${e(w)}</button>`).join('')}</div>${L.solved ? '' : `<div class="mom-order-actions"><button class="mom-mini" data-action="mom-clear">↺ ${spell ? 'Viết lại' : 'Xếp lại'}</button></div>`}`;
    }
    const groupHead = grp ? `<div class="mom-group"><span>✏️ ${e(grp)}</span><small>Bài tập ${L.qi + 1}/${P.length}</small></div>` : '';
    return `${bubble(momText, { mood: L.solved ? 'happy' : '', voice: L.solved ? (L.praise || 'Giỏi lắm con yêu!') : L.tries ? q.hint : ask })}
      <div class="mom-card mom-practice ${L.flash || ''}">${groupHead}<div class="mom-word-count">Câu ${gpos + 1}/${gi.length}<span>${gi.map((i, k) => `<i class="${i < L.qi || (i === L.qi && L.solved) ? 'ok' : i === L.qi ? 'now' : ''}"></i>`).join('')}</span></div>${body}${familyDuo('mom-practice-duo')}</div>
      ${L.solved ? nextBtn(last ? 'Xem tổng kết 🏆' : (P[L.qi + 1].group || '') !== grp ? `Sang ${P[L.qi + 1].group.split('·')[0].trim()} ➡️` : 'Câu tiếp theo ➡️', { ready: true }) : ''}`;
  }
  function shuffleNot(words) { let s; let guard = 0; do { s = [...words].sort(() => Math.random() - 0.5); } while (s.join(' ') === words.join(' ') && guard++ < 20); return s; }
  function judge(ok, el) {
    const q = L.unit.practice[L.qi];
    if (ok) {
      family.practiceResult(L.unit,q,L.tries);
      L.solved = true; L.praise = L.tries?'Con đã thử cách khác và tìm ra rồi!':({order:'Con đã xếp các từ thành câu rồi!',spell:'Con đã ghép đúng các chữ cái!',listen:'Con nghe ra đúng manh mối rồi!'})[q.type]||'Con vừa tìm ra đáp án rồi!'; chime(true);
      if (q.type === 'pick') { const w = L.unit.words.find(x => x.en === q.answer); L.praise += ` “${q.answer}” là ${w ? w.vi : ''} đó!`; }
      if (q.type === 'order') sayEn(q.words.join(' '), null);
      if (q.type === 'spell') sayEn(q.after || q.word, null);
      else if (q.after) sayEn(q.after, null);
      render(L.unit.id); setTimeout(() => { stars(document.querySelector('.mom-practice')); celebrateFamily(); }, 30);
    } else {
      L.tries++; render(L.unit.id);
      if (q.type === 'order' || q.type === 'spell') { const at = L.qi, unit = L.unit.id; const n = L.built.length; setTimeout(() => { if (L && L.unit.id === unit && L.qi === at && !L.solved && L.built.length === n) { L.built = []; render(unit); } }, 1100); }

    }
  }

  // Step 5 — summary
  function summary() {
    const u = L.unit, r = rec(u.id);
    return `${bubble(`<p>${e(u.summary.mom)}</p>`, { mood: 'happy', voice: u.summary.mom })}
      <div class="mom-card mom-summary">${familyStoryCard()}<div class="mom-medal"><span>🏅</span><b>${e(u.summary.badge)}</b><small>${'⭐'.repeat(3)}</small></div>
        <h3>Từ vựng vừa học</h3><div class="mom-sum-words">${u.words.map((w, i) => `<button class="mom-sum-word" data-action="mom-sum-word" data-i="${i}"><span>${w.emoji}</span><b>${e(w.en)}</b><small>${w.ipa ? e(w.ipa) + ' · ' : ''}${e(w.vi)}</small></button>`).join('')}</div>
        <h3>Mẫu câu vừa học</h3><div class="mom-sum-pats">${u.patterns.map((p, pi) => `<div class="mom-sum-pat"><div class="mom-sum-pat-t">${e(p.title)}</div>${p.rows.map(row => `<div class="mom-line small">${row.parts.map(x => typeof x === 'object' ? `<span class="mom-slot filled">${e(x.same !== undefined ? '(như trên)' : x.slot.filter(c => c.ok !== false).map(c => c.w).join(' / '))}</span>` : /^[.?!,]+$/.test(x) ? `<span class="mom-punct">${e(x)}</span>` : `<span class="mom-fixed">${e(x)}</span>`).join(' ')}</div>`).join('')}${p.examples.map((x, k) => `<button class="mom-example" data-action="mom-sum-example" data-p="${pi}" data-k="${k}">🔊 <span>${e(x.en)}</span><small>${e(x.vi)}</small></button>`).join('')}</div>`).join('')}</div>
        ${r.done ? `<div class="mom-sticker-reward collected">${stickerArt(stickerMember(u), 'mom-reward-preview')}<div><b>Sticker đã thuộc về Bông!</b><small>Sticker ${e(personNames[stickerMember(u)])} đã được cất vào album gia đình.</small></div><span>✅</span></div>` : `<div class="mom-sticker-reward">${stickerArt(stickerMember(u), 'mom-reward-preview')}<div><b>Quà đang chờ Bông</b><small>Hoàn thành bài để nhận sticker ${e(personNames[stickerMember(u)])} và 3 ngôi sao.</small></div><span>🎁</span></div>`}
      </div>
      ${progressLink()}<div class="cp-links"><a href="#together/guide~${u.id}">Con dạy lại cho Sữa</a><a href="#together/worlds~${u.id}">Đi chơi với bài vừa học</a></div>${review.link(u)}${nextBtn('Hoàn thành bài học 🏆', { ready: true, action: 'mom-finish' })}`;
  }

  // ------------------------------------------------------------ actions
  function action(a, b) {
    if(a==='mom-size'){
      state.momReading=b.dataset.mode;
      const page=root().querySelector('.mom-lesson');
      page.dataset.size=state.momReading;
      page.querySelectorAll('.mr-tools button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));
      save();
      return;
    }
    if(a.startsWith('mom-recall-')){review.act(a.slice('mom-recall-'.length));return;}
    if (a === 'mom-voice') { say(b.dataset.text || '', 'vi'); return; }
    if (!L) return;
    const u = L.unit;
    switch (a) {
      case 'mom-goto': goStep(Number(b.dataset.step)); break;
      case 'mom-next':
        if (L.step === 0) goStep(1);
        else if (L.step === 1) { if (!L.heard.has(L.wi)) return; if (L.wi < u.words.length - 1) { L.wi++; stop(); render(u.id); } else goStep(2); }
        else if (L.step === 2) { if (!patternReady()) return; if (L.pi < u.patterns.length - 1) { L.pi++; stop(); render(u.id); } else goStep(3); }
        else if (L.step === 3) { if (!L.solved) return; if (L.qi < u.practice.length - 1) { L.qi++; resetQ(); render(u.id); window.scrollTo({ top: 0, behavior: 'smooth' }); autoPlay(); } else {try{credit(u.id,'guided')}catch(error){toast(error.message)}goStep(4);} }
        break;
      case 'mom-say-word': { const w = u.words[L.wi]; sayEn(w.say || w.en, w.audio); if (!L.heard.has(L.wi)) { L.heard.add(L.wi); render(u.id); stars(document.querySelector('.mom-speaker'), 8); } break; }
      case 'mom-say-model': { const pt = u.patterns[L.pi], x = pt.examples[0]; sayEn(pt.dialogue?pt.examples.map(line=>line.en).join(' '):x.en, x.audio); const ps = patState(); if (!ps.heard) { ps.heard = true; render(u.id); } break; }
      case 'mom-say-example': { const x = u.patterns[L.pi].examples[Number(b.dataset.k)]; sayEn(x.en, x.audio); const ps = patState(); if (!ps.heard) { ps.heard = true; render(u.id); } break; }
      case 'mom-say-mine': { const pt = u.patterns[L.pi], ps = patState(); const text = pt.rows.map((r, ri) => patternSentence(r, ps, ri)).join(' '); const ex = pt.examples.find(x => x.en === text); sayEn(text, ex?.audio); break; }
      case 'mom-fill': {
        const pt = u.patterns[L.pi], ps = patState(), ri = Number(b.dataset.row), row = pt.rows[ri], c = slotOf(row).slot.find(x => x.w === b.dataset.w);
        ps.fill[ri] = c.w;
        if (c.ok === false) { ps.wrong = { ri, why: c.why }; chime(false); render(u.id); return; }
        ps.wrong = null;
        const text = pt.rows.map((r, k) => patternSentence(r, ps, k)).join(' ');
        if (pt.rows.some((r, k) => { const z = slotOf(r); return z && z.same === undefined && !ps.fill[k]; })) { render(u.id); return; }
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
      case 'mom-build': {
        const q = u.practice[L.qi]; if (L.solved) return;
        const target = q.type === 'spell' ? [...q.word] : q.words, sep = q.type === 'spell' ? '' : ' ';
        if (L.built.length >= target.length) return; // đợi Mẹ xoá câu sai rồi làm lại
        L.built.push(Number(b.dataset.k));
        if (L.built.length === target.length) judge(L.built.map(k => L.shuffled[k]).join(sep) === target.join(sep)); else render(u.id);
        break;
      }
      case 'mom-unbuild': L.built.splice(Number(b.dataset.pos), 1); render(u.id); break;
      case 'mom-clear': L.built = []; render(u.id); break;
      case 'mom-sum-word': { const w = u.words[Number(b.dataset.i)]; sayEn(w.say || w.en, w.audio); break; }
      case 'mom-sum-example': { const x = u.patterns[Number(b.dataset.p)].examples[Number(b.dataset.k)]; sayEn(x.en, x.audio); break; }
      case 'mom-finish': {
        const first = !rec(u.id).done;
        const sticker = stickerMember(u);
        store()[u.id] = { ...rec(u.id), reached: 4, done: true, stars: 3, familySticker: rec(u.id).familySticker || sticker, at: Date.now() };
        const levelComplete = first && L.program.units.every(unit => unit.id === u.id || rec(unit.id).done);
        save();
        starRain(); chime(true); celebrateFamily();
        toast(first ? `🏆 Bông nhận ${u.summary.badge}, 3 ngôi sao và sticker ${personNames[sticker]}!${levelComplete ? ` Con đã hoàn thành cấp ${L.program.name}, mở huy hiệu và bộ 3 sticker gia đình!` : ''}` : '🏆 Ôn bài xong rồi! Giỏi lắm con yêu!');
        try { onComplete({ id: u.id, title: `${L.program.name} ${unitLabel(u)} · ${u.title_en}`, first, sticker: first ? sticker : null, levelComplete }); } catch {}
        const pid = levelComplete ? suggestedLevel() : L.program.id;
        const currentHash=location.hash;
        L = null; setTimeout(() => { if(location.hash===currentHash && !L) location.hash = 'mom/' + pid; }, 1200);
        break;
      }
    }
  }
  function autoPlay() { const q = L?.unit.practice[L.qi]; if (q && q.say && (q.type === 'pick' || q.type === 'listen' || q.auto)) setTimeout(() => { if(L?.step===3 && L.unit.practice[L.qi]===q && !L.solved) sayEn(q.say, q.audio); }, 350); }

  function leave() { family.leave(); L=null; stop(); document.body.classList.remove('mom-active'); }
  return { family, configure, studied:id=>allMomUnits.some(x=>x.unit.origin===id&&rec(x.unit.id).done), openReview:id=>review.openRoute(id,MOM_PROGRAMS,findMomUnit), suggestedLevel, companionLink, recommendation, hub, render, action, leave, cardHTML, homeCardHTML: () => cardHTML(true) };
}
