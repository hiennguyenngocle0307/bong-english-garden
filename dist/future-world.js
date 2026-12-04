import { futureTopics, futureWorldLevels } from "./future-world-data.js?v=future-speaking-20261204-r1";

const levelFor = (id) => futureWorldLevels.find((level) => level.id === id);
const allScenes = futureWorldLevels.flatMap((level) => level.topics.map((topic) => ({
  ...topic,
  sceneId: `${level.id}-${topic.id}`,
  levelId: level.id,
  levelLabel: level.short,
  character: topic.character,
})));

export function createFutureWorld(ctx) {
  let progress = { completed: [], stars: 0 };
  let selectedLevel = "starters";
  let selectedTopic = "home";
  let player = { x: 51, y: 53 };
  let exchange = 0;
  let conversation = false;
  let feedback = "";
  let recognition = null;
  let recorder = null;
  let stream = null;
  let audio = null;
  let chunks = [];
  let moved = false;
  let moveTimer = null;
  let destroyed = true;
  let topicMessage = "Chạm vào một địa điểm hoặc dùng phím mũi tên để đi dạo.";
  const $ = (selector, root = document) => root.querySelector(selector);
  const e = ctx.escapeHTML;
  const activeLevel = () => levelFor(selectedLevel) || futureWorldLevels[0];
  const topic = () => activeLevel().topics.find((item) => item.id === selectedTopic) || activeLevel().topics[0];
  const scene = () => ({ ...topic(), sceneId: `${activeLevel().id}-${topic().id}`, levelId: activeLevel().id });
  const unlocked = (level) => progress.completed.length >= level.minDialogs;
  const sanitize = (raw = {}) => {
    const completed = Array.isArray(raw.completed)
      ? [...new Set(raw.completed.filter((id) => allScenes.some((item) => item.sceneId === id)))]
      : [];
    return { completed, stars: completed.length, level: levelFor(raw.level)?.id || "starters" };
  };
  const persist = () => ctx.save({ ...progress, level: selectedLevel });
  const characterAsset = (item) => e(item.character.portrait);

  function stopVoice() {
    recognition?.abort?.();
    recognition = null;
    try { audio?.pause(); audio.currentTime = 0; } catch {}
    audio = null;
    if (recorder?.state === "recording") recorder.stop();
    if (stream) stream.getTracks().forEach((track) => track.stop());
    stream = null;
    if (moveTimer) clearInterval(moveTimer);
    moveTimer = null;
    window.speechSynthesis?.cancel();
  }

  function bestEnglishVoice() {
    const voices = window.speechSynthesis?.getVoices?.() || [];
    const english = voices.filter((voice) => /^en([_-]|$)/i.test(voice.lang || ""));
    const natural = english.filter((voice) => !/espeak|zarvox|bad news|boing|deranged|hysterical|pipe|whisper/i.test(voice.name));
    const match = (pattern) => natural.find((voice) => pattern.test(voice.name));
    return match(/google us english/i)
      || match(/microsoft aria/i)
      || match(/microsoft jenny.*natural|jenny.*natural/i)
      || match(/microsoft jenny/i)
      || match(/^samantha/i)
      || match(/^karen/i)
      || match(/natural|neural|enhanced|premium|wavenet/i)
      || match(/female/i)
      || natural.find((voice) => /^en[-_]US$/i.test(voice.lang))
      || natural[0]
      || english[0]
      || null;
  }

  function speak(text, rate = 0.89, lineIndex = null) {
    window.speechSynthesis?.cancel();
    try { audio?.pause(); } catch {}
    audio = null;
    if (lineIndex !== null) {
      const path = `assets/audio/future-world/${scene().sceneId}-turn-${lineIndex + 1}.mp3`;
      const clip = new Audio(path);
      audio = clip;
      clip.preload = "auto";
      clip.onended = () => { if (audio === clip) audio = null; };
      clip.onerror = () => {
        if (audio !== clip) return;
        audio = null;
        speakNative(text, rate);
      };
      clip.play().catch(() => { if (audio === clip) { audio = null; speakNative(text, rate); } });
      return;
    }
    speakNative(text, rate);
  }

  function speakNative(text, rate = 0.89) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      setFeedback("Con có thể đọc theo phụ đề nhé. Thiết bị chưa bật giọng đọc tự động.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = Math.max(0.85, Math.min(0.92, rate));
    utterance.pitch = 1.03;
    const voice = bestEnglishVoice();
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  }

  function successTing() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      successTing.context ||= new AudioContext();
      const audioContext = successTing.context;
      audioContext.resume?.();
      [740, 988].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const start = audioContext.currentTime + index * 0.085;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0.035, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
        oscillator.connect(gain); gain.connect(audioContext.destination);
        oscillator.start(start); oscillator.stop(start + 0.23);
      });
    } catch {}
  }

  function praiseSparkles() {
    const panel = $("#future-conversation");
    if (!panel) return;
    panel.classList.remove("future-praise-pop");
    void panel.offsetWidth;
    panel.classList.add("future-praise-pop");
    setTimeout(() => panel.classList.remove("future-praise-pop"), 750);
  }

  function setFeedback(message, className = "") {
    feedback = message;
    const status = $("#future-feedback");
    if (status) {
      status.className = "future-feedback " + className;
      status.textContent = message;
    }
  }

  function move(dx, dy) {
    if (destroyed) return;
    player.x = Math.max(4, Math.min(96, player.x + dx));
    player.y = Math.max(8, Math.min(88, player.y + dy));
    moved = true;
    const avatar = $("#future-player");
    if (avatar) {
      avatar.style.left = player.x + "%";
      avatar.style.top = player.y + "%";
      avatar.classList.add("walking");
      clearTimeout(avatar.walkTimer);
      avatar.walkTimer = setTimeout(() => avatar.classList.remove("walking"), 240);
    }
    const near = nearestTopic();
    if (near && near.distance < 13) {
      topicMessage = `Con đang ở gần ${near.item.title}. Nhấn E hoặc chạm nhân vật để chào bạn nhé!`;
      const help = $("#future-nearby");
      if (help) help.textContent = topicMessage;
    }
  }

  function nearestTopic() {
    let best = null;
    for (const item of futureTopics) {
      const distance = Math.hypot(player.x - item.at[0], player.y - item.at[1]);
      if (!best || distance < best.distance) best = { item, distance };
    }
    return best;
  }

  function visitTopic(id, moveTo = true) {
    selectedTopic = futureTopics.some((item) => item.id === id) ? id : "home";
    const item = topic();
    if (moveTo) {
      player.x = Math.max(7, Math.min(92, item.at[0] - 8));
      player.y = item.at[1] + 10;
      const avatar = $("#future-player");
      if (avatar) {
        avatar.style.left = player.x + "%";
        avatar.style.top = player.y + "%";
      }
    }
    topicMessage = `${item.character.name} đang chờ gặp Bông tại ${item.title}.`;
    renderPanel();
  }

  function openNearby() {
    const near = nearestTopic();
    if (!near || near.distance > 20) {
      topicMessage = "Mình đi gần một bạn hơn nhé, hoặc chạm vào một nhân vật trên bản đồ.";
      const help = $("#future-nearby");
      if (help) help.textContent = topicMessage;
      return;
    }
    visitTopic(near.item.id, false);
  }

  function chooseLevel(id) {
    const next = levelFor(id);
    if (!next) return;
    if (!unlocked(next)) {
      ctx.toast(`Mình cùng hoàn thành ${next.minDialogs - progress.completed.length} cuộc trò chuyện nữa để mở ${next.short} nhé!`);
      return;
    }
    selectedLevel = next.id;
    progress.level = next.id;
    persist();
    selectedTopic = "home";
    conversation = false;
    exchange = 0;
    topicMessage = `Chào mừng con đến ${next.label}!`;
    render();
  }

  function beginConversation() {
    conversation = true;
    exchange = 0;
    feedback = "Nghe bạn nói nhé. Sau đó Bông thử nói câu mẫu của mình.";
    renderPanel();
    window.setTimeout(() => { if (conversation && !destroyed) speak(topic().character.dialogue[0].en, 0.89, 0); }, 380);
  }

  function normalizedWords(value) {
    return String(value).toLocaleLowerCase().replace(/[^a-z' ]/g, " ")
      .replace(/\b(i|a|an|the|am|is|are|was|were|to|of|and|or|my|your|we|you|it|do|can|could|would|will|please|let|s|t)\b/g, " ")
      .split(/\s+/).filter((word) => word.length > 1);
  }

  function acceptedAnswer(text) {
    const expected = topic().character.dialogue[exchange * 2 + 1]?.en || "";
    const wanted = normalizedWords(expected);
    const said = new Set(normalizedWords(text));
    const overlap = wanted.filter((word) => said.has(word)).length;
    return said.size > 0 && overlap >= Math.max(1, Math.ceil(wanted.length * 0.28));
  }

  function answerReceived(text) {
    const clean = String(text || "").trim();
    if (!clean) {
      setFeedback("Mình chưa nghe rõ. Con thử lại nhé, Bông làm được mà!", "encourage");
      return;
    }
    if (!acceptedAnswer(clean)) {
      setFeedback(`Mẹ nghe được “${clean}”. Con nghe câu mẫu rồi thử nói lại nhé.`, "encourage");
      return;
    }
    setFeedback(`⭐ Tuyệt lắm, Bông! Mẹ nghe con nói: “${clean}”`, "success");
    successTing();
    praiseSparkles();
    const nextExchange = exchange + 1;
    if (nextExchange >= 4) {
      const id = scene().sceneId;
      if (!progress.completed.includes(id)) {
        progress.completed.push(id);
        progress.stars = progress.completed.length;
        persist();
      }
      window.setTimeout(() => {
        if (destroyed) return;
        conversation = false;
        render();
        visitTopic(selectedTopic, false);
        setFeedback("🌟 Hoàn thành cuộc trò chuyện! Con đã nhận một ngôi sao.", "success");
      }, 1000);
      return;
    }
    window.setTimeout(() => {
      if (destroyed || !conversation) return;
      exchange = nextExchange;
      feedback = "Nghe bạn nói nhé. Sau đó đến lượt Bông!";
      renderPanel();
      speak(topic().character.dialogue[exchange * 2].en, 0.89, exchange * 2);
    }, 430);
  }

  function startRecognition() {
    if (destroyed || !conversation) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const voice = new SpeechRecognition();
        recognition = voice;
        voice.lang = "en-US";
        voice.interimResults = false;
        voice.continuous = false;
        voice.maxAlternatives = 1;
        setFeedback("🎙 Đang nghe Bông nói…", "recording");
        voice.onresult = (event) => answerReceived(event.results?.[0]?.[0]?.transcript || "");
        voice.onerror = (event) => {
          if (event.error === "not-allowed" || event.error === "service-not-allowed")
            setFeedback("Micro chưa được cho phép. Mẹ bật quyền micro trong trình duyệt nhé.", "encourage");
          else if (event.error !== "aborted")
            setFeedback("Mình chưa nghe thấy lời nói. Con thử chạm micro và nói chậm nhé.", "encourage");
        };
        voice.onend = () => {
          if (recognition === voice) recognition = null;
          const button = $("[data-action='future-mic']");
          if (button) { button.disabled = false; button.innerHTML = "🎙 <span>Bông nói</span>"; }
        };
        const button = $("[data-action='future-mic']");
        if (button) { button.disabled = true; button.innerHTML = "🎙 <span>Đang nghe…</span>"; }
        voice.start();
        return;
      } catch (error) {
        console.warn("Speech recognition unavailable", error);
      }
    }
    startRecorderFallback();
  }

  async function startRecorderFallback() {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setFeedback("Thiết bị chưa hỗ trợ nhận giọng nói. Con có thể mở phần “Gõ giúp Bông” bên dưới.", "encourage");
      $("#future-type-details")?.setAttribute("open", "");
      return;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (destroyed || !conversation) {
        stream.getTracks().forEach((track) => track.stop());
        stream = null;
        return;
      }
      chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
      recorder.onstop = async () => {
        stream?.getTracks().forEach((track) => track.stop());
        stream = null;
        if (destroyed || !conversation) return;
        const blob = new Blob(chunks, { type: recorder?.mimeType || "audio/webm" });
        if (!blob.size || !ctx.transcribe) {
          setFeedback("Mẹ có thể mở “Gõ giúp Bông” để nhập câu trả lời nhé.", "encourage");
          return;
        }
        setFeedback("Đang nghe lại giọng nói của Bông…", "recording");
        try { answerReceived(await ctx.transcribe(blob, new AbortController().signal)); }
        catch { setFeedback("Chưa chuyển được giọng nói thành chữ. Mình thử micro lại hoặc gõ câu nhé.", "encourage"); $("#future-type-details")?.setAttribute("open", ""); }
      };
      recorder.start();
      const button = $("[data-action='future-mic']");
      if (button) { button.innerHTML = "⏹ <span>Dừng ghi âm</span>"; button.dataset.action = "future-stop-recording"; }
      setFeedback("🔴 Đang ghi âm… Nói câu tiếng Anh rồi chạm Dừng nhé.", "recording");
    } catch {
      setFeedback("Micro chưa được cho phép. Mẹ bật quyền micro hoặc gõ giúp Bông nhé.", "encourage");
      $("#future-type-details")?.setAttribute("open", "");
    }
  }

  function renderPanel() {
    const panel = $("#future-conversation");
    if (!panel) return;
    const item = topic();
    const char = item.character;
    const dialog = char.dialogue;
    const completed = progress.completed.includes(scene().sceneId);
    const count = progress.completed.length;
    if (conversation && exchange < 4) {
      const npcLine = dialog[exchange * 2];
      const childLine = dialog[exchange * 2 + 1];
      panel.innerHTML = `<div class="future-card-head"><img class="future-avatar" src="${characterAsset(item)}" alt=""><div><span>${e(char.role)} · ${e(item.en)}</span><h2>${e(char.name)} đang nói</h2></div><button class="future-close" data-action="future-close" aria-label="Đóng cuộc trò chuyện">✕</button></div>
        <div class="future-turn-progress"><span>Lượt ${exchange + 1} / 4 · ${activeLevel().short}</span><div>${dialog.filter((_, i) => i % 2 === 0).map((_, i) => `<i class="${i <= exchange ? "current" : ""}"></i>`).join("")}</div></div>
        <section class="future-speech-bubble npc"><small>${e(char.name)} nói</small><p lang="en">${e(npcLine.en)}</p><button class="future-audio" data-action="future-say-npc">🔊 Nghe lại</button></section>
        <section class="future-speech-bubble child"><small>ĐẾN LƯỢT BÔNG</small><p lang="en">${e(childLine.en)}</p><div class="future-turn-tools"><button class="future-audio" data-action="future-say-child">🔊 Nghe câu mẫu</button><button class="future-mic" data-action="future-mic">🎙 <span>Bông nói</span></button></div></section>
        <p class="future-feedback ${feedback.includes("Tuyệt") ? "success" : ""}" id="future-feedback" role="status">${e(feedback || "Nghe bạn nói nhé, rồi thử đọc câu mẫu của con." )}</p>
        <details class="future-type-details" id="future-type-details"><summary>⌨ Mẹ gõ giúp Bông</summary><form data-future-form><label for="future-typed">Bông nói</label><input id="future-typed" autocomplete="off" placeholder="Gõ câu tiếng Anh con vừa nói"><button type="submit">Gửi câu trả lời</button></form></details>`;
      return;
    }
    const nextLevel = futureWorldLevels.find((level) => !unlocked(level));
    const done = futureLevelsDone(activeLevel());
    if (conversation && exchange >= 4) conversation = false;
    panel.innerHTML = `<div class="future-card-head"><img class="future-avatar" src="${characterAsset(item)}" alt=""><div><span>${e(char.role)} · ${e(item.en)}</span><h2>${e(char.name)}</h2></div><button class="future-close" data-action="future-close" aria-label="Đóng bảng trò chuyện">✕</button></div>
      <p class="future-setting">${e(item.setting)}</p>
      ${completed ? `<div class="future-completed">🌟 Con đã trò chuyện với bạn này rồi! Một ngôi sao sáng trong sổ của Bông.</div><button class="future-start" data-action="future-start">💬 Luyện nói lại với ${e(char.name)}</button>` : `<p class="future-cue">${e(activeLevel().note)}</p><button class="future-start" data-action="future-start">💬 Bắt chuyện với ${e(char.name)}</button>`}
      ${feedback ? `<p class="future-feedback success" id="future-feedback" role="status">${e(feedback)}</p>` : ""}
      <div class="future-panel-footer"><span>⭐ ${progress.stars} sao · ${count}/20 cuộc trò chuyện</span><span>${done}/5 ở cấp này</span></div>
      ${nextLevel ? `<small class="future-unlock-hint">Còn ${Math.max(0, nextLevel.minDialogs - count)} cuộc trò chuyện để mở ${e(nextLevel.short)}.</small>` : `<small class="future-unlock-hint">Con đã mở tất cả cấp độ. Giỏi lắm!</small>`}`;
  }

  function futureLevelsDone(level) {
    return level.topics.filter((item) => progress.completed.includes(`${level.id}-${item.id}`)).length;
  }

  function render() {
    endMove();
    window.removeEventListener("pointerup", endMove);
    window.removeEventListener("pointercancel", endMove);
    document.removeEventListener("keydown", onKeyDown);
    progress = sanitize(ctx.progress() || {});
    destroyed = false;
    if (!unlocked(activeLevel())) selectedLevel = "starters";
    document.body.classList.add("future-active");
    const levelTabs = futureWorldLevels.map((level) => `<button type="button" class="future-level ${selectedLevel === level.id ? "active" : ""}" data-action="future-level" data-future-level="${level.id}" ${unlocked(level) ? "" : "aria-disabled='true'"}><span>${e(level.label)}</span><small>${unlocked(level) ? `${futureLevelsDone(level)}/5 cuộc trò chuyện` : `🔒 Hoàn thành ${level.minDialogs} cuộc trò chuyện`}</small></button>`).join("");
    const mapPoints = futureTopics.map((point) => {
      const current = topicFor(point.id);
      const isSelected = selectedTopic === point.id;
      const completed = progress.completed.includes(`${selectedLevel}-${point.id}`);
      return `<button type="button" class="future-marker ${isSelected ? "selected" : ""} ${completed ? "done" : ""}" data-action="future-topic" data-future-topic="${point.id}" style="--point-x:${point.at[0]}%;--point-y:${point.at[1]}%" aria-label="${e(point.title)} · Gặp ${e(current.character.name)}"><span>${point.icon}</span><img src="${e(current.character.portrait)}" alt=""><b>${e(current.character.name)}</b><small>${e(point.title)} ${completed ? "✓" : "· Gặp bạn"}</small></button>`;
    }).join("");
    $("#main").innerHTML = `<main class="future-app" aria-label="Thế Giới Tương Lai của Bông">
      <header class="future-header"><a href="#home" class="future-back">← Khu vườn</a><div class="future-brand"><span>🌟 BÔNG’S SPEAKING CITY</span><b>Thế Giới Tương Lai</b></div><div class="future-stars">⭐ <b>${progress.stars}</b><small>sao hội thoại</small></div><a href="#story-world" class="future-story-link">✦ Cổ tích</a></header>
      <div class="future-level-bar" aria-label="Lộ trình hội thoại">${levelTabs}</div>
      <section class="future-city" aria-label="Bản đồ thành phố tương lai"><img class="future-city-bg" src="assets/future-world/future-city.webp" alt="Thành phố tương lai với nhà thông minh, xe bay, trường học và công viên công nghệ">
        <div class="future-city-title"><span>LEVEL ${futureWorldLevels.indexOf(activeLevel()) + 1} · ${e(activeLevel().short.toUpperCase())}</span><h1>Thành phố tương lai</h1><p>${progress.completed.length}/20 cuộc trò chuyện · Chọn bạn để trò chuyện bằng tiếng Anh</p></div>
        <div class="future-map-points">${mapPoints}</div>
        <div id="future-player" class="future-player" style="left:${player.x}%;top:${player.y}%"><img src="assets/story-companions/bong-explorer.webp" alt="Bông đang khám phá thành phố"><b>Bông</b></div>
        <div class="future-walk-help" id="future-nearby" aria-live="polite">${e(topicMessage)}</div>
        <div class="future-dpad" aria-label="Nút di chuyển"><button data-future-dir="0,-1" aria-label="Đi lên">▲</button><button data-future-dir="-1,0" aria-label="Đi trái">◀</button><button data-future-dir="0,1" aria-label="Đi xuống">▼</button><button data-future-dir="1,0" aria-label="Đi phải">▶</button></div>
        <button class="future-nearby-action" data-action="future-nearby">E · Chào bạn gần đây</button>
        <aside id="future-conversation" class="future-conversation" aria-live="polite"></aside>
        <div class="future-city-hint">Đi dạo bằng phím mũi tên / W A S D · Chạm một nhân vật để gặp · Không có bài kiểm tra dài</div>
      </section>
    </main>`;
    const city = $(".future-city");
    city?.addEventListener("pointerup", (event) => {
      if (event.target.closest("button,.future-conversation,.future-city-title,.future-walk-help,.future-dpad,.future-nearby-action")) return;
      const rect = city.getBoundingClientRect();
      player.x = Math.max(4, Math.min(96, (event.clientX - rect.left) / rect.width * 100));
      player.y = Math.max(8, Math.min(88, (event.clientY - rect.top) / rect.height * 100));
      const avatar = $("#future-player");
      if (avatar) { avatar.style.left = player.x + "%"; avatar.style.top = player.y + "%"; }
      topicMessage = "Bông đang khám phá thành phố. Chạm bạn nào con muốn gặp nhé!";
      const help = $("#future-nearby"); if (help) help.textContent = topicMessage;
    });
    city?.addEventListener("pointerdown", (event) => { if (event.target.closest("[data-future-dir]")) { event.preventDefault(); beginMove(event.target.closest("[data-future-dir]")); } });
    window.addEventListener("pointerup", endMove);
    window.addEventListener("pointercancel", endMove);
    document.addEventListener("keydown", onKeyDown);
    renderPanel();
    if (selectedLevel === "starters" && !progress.completed.length) topicMessage = "Chào Bông! Chọn một nơi trong thành phố rồi chào bạn mới nhé.";
  }

  function topicFor(id) { return activeLevel().topics.find((point) => point.id === id) || activeLevel().topics[0]; }

  function beginMove(button) {
    endMove();
    const [dx, dy] = button.dataset.futureDir.split(",").map(Number);
    move(dx * 2.4, dy * 2.4);
    moveTimer = setInterval(() => move(dx * 2.4, dy * 2.4), 130);
  }
  function endMove() { if (moveTimer) clearInterval(moveTimer); moveTimer = null; }

  function onKeyDown(event) {
    if (destroyed || !document.body.classList.contains("future-active")) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) return;
    const keys = { ArrowUp: [0, -1], w: [0, -1], W: [0, -1], ArrowDown: [0, 1], s: [0, 1], S: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0], ArrowRight: [1, 0], d: [1, 0], D: [1, 0] };
    if (keys[event.key]) { event.preventDefault(); move(keys[event.key][0] * 2.2, keys[event.key][1] * 2.2); }
    if (event.key.toLowerCase() === "e") { event.preventDefault(); openNearby(); }
    if (event.key === "Escape" && conversation) { conversation = false; renderPanel(); }
  }

  function action(name, button) {
    if (name === "future-level") { chooseLevel(button.dataset.futureLevel); return; }
    if (name === "future-topic") { visitTopic(button.dataset.futureTopic); return; }
    if (name === "future-start") { beginConversation(); return; }
    if (name === "future-close") { stopVoice(); conversation = false; renderPanel(); return; }
    if (name === "future-nearby") { openNearby(); return; }
    if (name === "future-say-npc") { speak(topic().character.dialogue[exchange * 2]?.en || "", 0.89, exchange * 2); return; }
    if (name === "future-say-child") { speak(topic().character.dialogue[exchange * 2 + 1]?.en || "", 0.89, exchange * 2 + 1); return; }
    if (name === "future-mic") { startRecognition(); return; }
    if (name === "future-stop-recording") { if (recorder?.state === "recording") recorder.stop(); button.dataset.action = "future-mic"; button.innerHTML = "🎙 <span>Bông nói</span>"; return; }
    if (name === "future-submit-text") {
      const value = $("#future-typed")?.value || "";
      answerReceived(value);
      if (acceptedAnswer(value)) $("#future-typed").value = "";
    }
  }

  function onSubmit(event) {
    if (!event.target.matches("[data-future-form]")) return;
    event.preventDefault();
    action("future-submit-text", event.target);
  }

  document.addEventListener("submit", onSubmit);

  function leave() {
    destroyed = true;
    stopVoice();
    document.body.classList.remove("future-active");
    window.removeEventListener("pointerup", endMove);
    window.removeEventListener("pointercancel", endMove);
    document.removeEventListener("keydown", onKeyDown);
  }

  return {
    render(arg) {
      progress = sanitize(ctx.progress() || {});
      selectedLevel = levelFor(arg)?.id || levelFor(progress.level)?.id || "starters";
      if (!unlocked(levelFor(selectedLevel))) selectedLevel = "starters";
      selectedTopic = "home";
      render();
    },
    action,
    leave,
  };
}
