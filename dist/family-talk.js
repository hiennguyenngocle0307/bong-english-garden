import { FAMILY_TALK_LEVELS, FAMILY_TALK_SCENARIOS } from './mom-family-talk-data.js?v=family-talk-funny-dad-20261205-r1';
import { speakAs, stopVoice } from './family-voice.js?v=family-voice-20261205-r1';

// Each line is pre-recorded in the speaker's own voice (tools/make_family_voice.py); familyKey()
// must match tools/family_voice_collect.mjs. A line without a file uses the device voice.
const CLIP_DIR = 'assets/family-voice/';
const familyKey = text => String(text || '')
  .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '')
  .replace(/[“”"]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase();
let familyClips = null;
const loadFamilyClips = () => (familyClips ||= fetch(`${CLIP_DIR}manifest.json?v=family-clips-20261205-r1`).then(r => (r.ok ? r.json() : {})).catch(() => ({})));

const PEOPLE = { dad: 'Ba Thắng', mom: 'Mẹ Hiền', bong: 'Bông', sua: 'Sữa', thinh: 'Thịnh' };
const PERSON_EMOJI = { dad: '👨🏻', mom: '👩🏻', bong: '🌸', sua: '🧸', thinh: '🧒' };

export function createFamilyTalk({ state, save, toast, escapeHTML, familyPhotos }) {
  const e = escapeHTML;
  let level = 'starters', scene = null, lineIndex = 0, feedback = '', recognition = null, dead = true;
  const root = () => document.querySelector('#main');
  const progress = () => {
    if (!state.familyTalk || typeof state.familyTalk !== 'object') state.familyTalk = { completed: [] };
    if (!Array.isArray(state.familyTalk.completed)) state.familyTalk.completed = [];
    return state.familyTalk;
  };
  const levelIndex = (id) => Math.max(0, FAMILY_TALK_LEVELS.findIndex((item) => item.id === id));
  const scenarios = () => FAMILY_TALK_SCENARIOS.filter((item) => levelIndex(item.level) <= levelIndex(level));
  const personName = (id) => PEOPLE[id] || 'Bạn trong gia đình';

  let clip = null, playSeq = 0;
  function stop() {
    recognition?.abort?.();
    recognition = null;
    playSeq++;
    try { clip?.pause(); } catch {}
    clip = null;
    stopVoice();
  }

  // Each person speaks with their own voice: Ba = man, Mẹ = woman, Bông/Sữa = child.
  // When it is Bông's turn, Ba reads the model sentence.
  const ROLE = { dad: 'dad', mom: 'mom', bong: 'bong', sua: 'sua', thinh: 'sua' };
  function deviceVoice(text, role) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      toast('Thiết bị chưa bật giọng đọc. Bông có thể đọc theo câu trên màn hình nhé.');
      return;
    }
    speakAs(text, { role, lang: 'en' }).then((ok) => {
      if (!ok) toast('Máy chưa phát được giọng đọc. Mẹ kiểm tra âm lượng hoặc bật giọng đọc tiếng Anh trong cài đặt nhé.');
    });
  }
  async function voice(text, speaker = 'dad') {
    const role = ROLE[speaker] || 'mom';
    try { clip?.pause(); } catch {}
    clip = null;
    stopVoice();
    const seq = ++playSeq;
    const clips = await loadFamilyClips();
    if (seq !== playSeq) return;
    const file = clips[role]?.[familyKey(text)];
    if (!file) { deviceVoice(text, role); return; }
    const a = new Audio(CLIP_DIR + file); clip = a;
    const fallback = () => { if (clip === a && seq === playSeq) { clip = null; deviceVoice(text, role); } };
    a.onerror = fallback;
    a.play().catch(fallback);
  }

  function avatar(person) {
    if (familyPhotos && ['dad', 'mom', 'bong', 'sua'].includes(person))
      return familyPhotos.sticker(person, 'ft-avatar-sticker', personName(person));
    return `<span class="ft-avatar-fallback ft-${e(person)}" aria-hidden="true">${PERSON_EMOJI[person] || '👋'}</span>`;
  }

  function selectRandom() {
    stop();
    const options = scenarios();
    if (!options.length) return;
    const different = options.filter((item) => item.id !== scene?.id);
    scene = (different.length ? different : options)[Math.floor(Math.random() * (different.length || options.length))];
    lineIndex = 0;
    feedback = '';
    dead = false;
    render();
    sayLine();
  }
  // The new line is read aloud straight away (the tap that got here allows sound).
  function sayLine() {
    const ln = scene?.lines[lineIndex];
    if (ln && !dead) voice(ln.en, ln.speaker === 'bong' ? 'dad' : ln.speaker);
  }

  function complete() {
    const p = progress();
    const first = !p.completed.includes(scene.id);
    if (first) {
      p.completed.push(scene.id);
      save();
    }
    feedback = first ? '🌟 Hoàn thành cuộc trò chuyện! Bông nhận một sticker ngôi sao.' : '🌟 Bông đã luyện lại tình huống này thật tự tin!';
    render();
    toast(first ? `Giỏi lắm! Bông đã hoàn thành “${scene.title}” và nhận 1 sao!` : 'Bông nói thật rõ ràng, giỏi quá!');
  }

  function advance() {
    if (!scene || dead) return;
    stop();
    if (lineIndex >= scene.lines.length - 1) { complete(); return; }
    lineIndex += 1;
    feedback = '';
    render();
    sayLine();
  }

  function normalized(text) {
    return String(text || '').toLowerCase().replace(/[^a-z' ]/g, ' ')
      .replace(/\b(i|a|an|the|is|are|am|was|were|to|of|and|or|my|your|we|you|it|do|can|could|would|will|please|let|s|t)\b/g, ' ')
      .split(/\s+/).filter((word) => word.length > 1);
  }

  function receive(text) {
    const expected = scene?.lines[lineIndex]?.en || '';
    const words = normalized(expected);
    const said = new Set(normalized(text));
    const matched = words.filter((word) => said.has(word)).length;
    if (!said.size || matched < Math.max(1, Math.ceil(words.length * 0.28))) {
      feedback = text ? `Mẹ nghe được “${text}”. Con nghe mẫu rồi thử lại nhé, không cần vội.` : 'Mình chưa nghe rõ. Bông thử nói chậm thêm một lần nhé!';
      render();
      return;
    }
    feedback = `✨ Hay lắm! Mẹ nghe Bông nói: “${text}”`;
    render();
    window.setTimeout(advance, 850);
  }

  function record() {
    if (dead || scene?.lines[lineIndex]?.speaker !== 'bong') return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      feedback = 'Thiết bị chưa hỗ trợ nhận lời nói. Bông có thể đọc câu mẫu rồi chạm “Con nói xong”.';
      render();
      return;
    }
    try {
      const listener = new SpeechRecognition();
      recognition = listener;
      listener.lang = 'en-US';
      listener.interimResults = false;
      listener.continuous = false;
      listener.maxAlternatives = 1;
      feedback = '🎙 Ba đang lắng nghe Bông nói…';
      render();
      listener.onresult = (event) => receive(event.results?.[0]?.[0]?.transcript || '');
      listener.onerror = (event) => {
        if (event.error !== 'aborted') {
          feedback = event.error === 'not-allowed' ? 'Micro chưa được bật. Mẹ hoặc Ba có thể cho phép dùng micro nhé.' : 'Mình chưa nghe rõ. Bông thử chạm micro và nói chậm nhé.';
          render();
        }
      };
      listener.onend = () => { if (recognition === listener) recognition = null; };
      listener.start();
    } catch {
      feedback = 'Micro chưa sẵn sàng. Bông đọc câu mẫu rồi chạm “Con nói xong” nhé.';
      render();
    }
  }

  function render(levelArg = level) {
    if (levelArg && FAMILY_TALK_LEVELS.some((item) => item.id === levelArg) && level !== levelArg) {
      level = levelArg;
      scene = null;
    }
    const options = scenarios();
    if (!scene || !options.some((item) => item.id === scene.id)) {
      const different = options.filter((item) => item.id !== scene?.id);
      scene = (different.length ? different : options)[Math.floor(Math.random() * Math.max(1, different.length || options.length))];
      lineIndex = 0;
      feedback = '';
    }
    if (!scene) return;
    dead = false;
    document.body.classList.add('family-talk-active');
    const line = scene.lines[lineIndex];
    const isBong = line.speaker === 'bong';
    const p = progress();
    const totalStars = p.completed.length;
    const levelButtons = FAMILY_TALK_LEVELS.map((item) => `<a class="ft-level ${level === item.id ? 'active' : ''}" href="#mom-talk/${item.id}" aria-current="${level === item.id ? 'page' : 'false'}">${e(item.label)}</a>`).join('');
    const priorLines = scene.lines.slice(0, lineIndex).map((item) => `<div class="ft-transcript ${item.speaker === 'bong' ? 'bong' : ''}"><b>${e(personName(item.speaker))}:</b> <span lang="en">${e(item.en)}</span></div>`).join('');
    const linesSoFar = priorLines ? `<details class="ft-story-so-far"><summary>📖 Xem lại câu chuyện (${lineIndex} câu)</summary><div>${priorLines}</div></details>` : '';
    const speakingTools = isBong
      ? `<div class="ft-speaking-tools"><button class="ft-model-button" data-action="family-talk-hear">🔊 Nghe Ba đọc mẫu</button><button class="ft-mic" data-action="family-talk-mic">🎙️ <span>Bông nói</span></button><button class="ft-spoken" data-action="family-talk-spoken">Con nói xong ✓</button></div><small class="ft-helper">Bông nói câu tiếng Anh ở trên. Ba sẽ lắng nghe và động viên con.</small>`
      : `<div class="ft-speaking-tools"><button class="ft-model-button" data-action="family-talk-hear">🔊 Nghe ${e(personName(line.speaker))} đọc</button><button class="ft-next" data-action="family-talk-next">Tiếp theo →</button></div>`;
    const isComplete = feedback.startsWith('🌟 Hoàn thành') || feedback.startsWith('🌟 Bông đã luyện lại');
    const stepbar = scene.lines.map((_, i) => `<i class="${i < lineIndex ? 'done' : i === lineIndex ? 'current' : ''}"></i>`).join('');
    const host = root();
    if (!host) return;
    host.innerHTML = `<main class="family-talk-page">
      <header class="ft-header"><a class="ft-back" href="#mom/starters">← Học cùng Mẹ</a><div class="ft-title"><span>🎙️ LUYỆN NÓI CÙNG GIA ĐÌNH</span><h1>Ba Thắng dạy Bông nói tiếng Anh</h1><p>Bông và Sữa cùng trò chuyện mỗi ngày · Starters đến Flyers</p></div><div class="ft-family">${avatar('dad')}${avatar('bong')}${avatar('sua')}</div></header>
      <nav class="ft-levels" aria-label="Cấp độ hội thoại">${levelButtons}</nav>
      <nav class="ft-scene-list" aria-label="Chọn tình huống">${options.map((item) => `<button class="ft-scene-chip ${item.id === scene.id ? 'active' : ''} ${p.completed.includes(item.id) ? 'done' : ''}" data-action="family-talk-pick" data-id="${e(item.id)}"><span>${item.icon}</span>${e(item.title)}${p.completed.includes(item.id) ? ' ⭐' : ''}</button>`).join('')}</nav>
      <section class="ft-scene-card"><div class="ft-scene-banner"><span class="ft-scene-icon">${scene.icon}</span><div><small>${e(scene.topic)} · ${e(FAMILY_TALK_LEVELS[levelIndex(scene.level)].label)} · ${e(scene.place)}</small><h2>${e(scene.title)}</h2></div><button class="ft-random" data-action="family-talk-random" title="Chọn tình huống ngẫu nhiên khác">🎲 Tình huống khác</button></div>
        <div class="ft-coach-tip"><div>${avatar('dad')}</div><p><b>Ba Thắng gợi ý:</b> ${e(scene.tip)}<br><small>${e(FAMILY_TALK_LEVELS[levelIndex(level)].hint)}</small></p></div>
        <div class="ft-talk-progress"><span>Câu ${Math.min(lineIndex + 1, scene.lines.length)}/${scene.lines.length} · ${Math.ceil(scene.lines.length / 2)} lượt qua lại</span><div>${stepbar}</div></div>
        ${linesSoFar}
        ${isComplete ? `<section class="ft-finished"><div class="ft-finished-family">${avatar('dad')}${avatar('bong')}${avatar('sua')}</div><h2>Hoàn thành rồi, Bông ơi! 🌟</h2><p>Ba, Mẹ và Sữa tự hào vì con đã luyện nói. Con đã sưu tập ${totalStars} sao.</p><button class="ft-random ft-random-large" data-action="family-talk-random">🎲 Chọn tình huống mới</button><a class="ft-back-link" href="#mom/starters">Về bài học cùng Mẹ</a></section>` : `<section class="ft-current-turn ${isBong ? 'child-turn' : ''}"><div class="ft-speaker-avatar">${avatar(line.speaker)}</div><div class="ft-turn-copy"><small>${isBong ? 'ĐẾN LƯỢT BÔNG NÓI' : `${e(personName(line.speaker))} nói`}</small><p lang="en" class="ft-english">${e(line.en)}</p><p class="ft-vietnamese">${e(line.vi)}</p>${speakingTools}</div></section>`}
        ${feedback && !isComplete ? `<p class="ft-feedback ${feedback.startsWith('✨') ? 'success' : ''}" role="status">${e(feedback)}</p>` : ''}
      </section>
      <footer class="ft-footer"><div class="ft-footer-family">${avatar('mom')}<span>Mẹ Hiền đồng hành</span></div><p>Không cần nói thật nhanh. Nghe câu mẫu, thử nói một lần, rồi mình cùng luyện tiếp nhé!</p><span>⭐ ${totalStars} sao</span></footer>
    </main>`;
  }

  function action(name, button) {
    if (name === 'family-talk-random') { selectRandom(); return; }
    if (name === 'family-talk-pick') {
      const next = scenarios().find((item) => item.id === button?.dataset?.id);
      if (!next) return;
      stop(); scene = next; lineIndex = 0; feedback = ''; dead = false; render(); sayLine(); return;
    }
    if (name === 'family-talk-hear') { const line = scene?.lines[lineIndex]; if (line) voice(line.en, line.speaker === 'bong' ? 'dad' : line.speaker); return; }
    if (name === 'family-talk-mic') { record(); return; }
    if (name === 'family-talk-spoken' || name === 'family-talk-next') { advance(); return; }
  }

  function leave() {
    dead = true;
    stop();
    document.body.classList.remove('family-talk-active');
  }

  return { render, action, leave };
}
