import { fashionCountries, fashionBasics, fashionItemById } from "./fashion-world-data.js?v=fashion-map-20261204-r2";

const normalize = (value = {}) => {
  const outfit = { top: "basic-top", bottom: "basic-skirt", shoes: "basic-shoes" };
  if (value.outfit && typeof value.outfit === "object") for (const [oldSlot, id] of Object.entries(value.outfit)) {
    const thing = fashionItemById[id];
    if (thing) outfit[thing.slot || (oldSlot === "outfit" ? "top" : oldSlot)] = id;
  }
  return {
    selectedCountry: fashionCountries.some((country) => country.id === value.selectedCountry && !country.comingSoon) ? value.selectedCountry : "vietnam",
    completedTasks: Array.isArray(value.completedTasks) ? [...new Set(value.completedTasks)] : [],
    answeredQuestions: Array.isArray(value.answeredQuestions) ? [...new Set(value.answeredQuestions)] : [],
    unlockedItems: [...new Set([...(value.unlockedItems || []), ...fashionBasics.map((item) => item.id)])].filter((id) => fashionItemById[id]),
    outfit,
    savedLooks: Array.isArray(value.savedLooks) ? value.savedLooks.slice(0, 12) : [],
    stars: Math.max(0, Number(value.stars) || 0),
  };
};

export function createFashionWorld(ctx) {
  let progress = normalize(ctx.progress?.());
  let countryId = progress.selectedCountry;
  let activeTaskId = null;
  let selectedCategory = "all";
  let notice = "";
  let noticeType = "";
  let voice = null;
  const $ = (selector, root = document) => root.querySelector(selector);
  const e = ctx.escapeHTML;
  const country = () => fashionCountries.find((entry) => entry.id === countryId) || fashionCountries[0];
  const owned = (id) => progress.unlockedItems.includes(id);

  function save() {
    progress.selectedCountry = countryId;
    ctx.save(normalize(progress));
  }

  function speak(text, audioPath = "") {
    voice?.pause?.(); voice = null;
    window.speechSynthesis?.cancel();
    if (audioPath) {
      const sound = new Audio(audioPath);
      voice = sound;
      let usedFallback = false;
      const fallback = () => { if (usedFallback) return; usedFallback = true; if (voice === sound) voice = null; speakNative(text); };
      sound.onended = () => { if (voice === sound) voice = null; };
      sound.onerror = fallback;
      sound.play().catch(fallback);
    } else speakNative(text);
  }

  function speakNative(text) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-GB";
    utterance.rate = 0.9;
    utterance.pitch = 1.04;
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((item) => /google.*english|microsoft.*natural|samantha|karen/i.test(item.name) && /^en/i.test(item.lang)) || voices.find((item) => /^en[-_]GB/i.test(item.lang)) || voices.find((item) => /^en/i.test(item.lang));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  function projection(point) {
    return { x: 50 + (point.lon / 180) * 46, y: 50 - (point.lat / 90) * 42 };
  }

  function mapHTML() {
    const pins = fashionCountries.map((entry) => {
      const p = projection(entry.mapCoordinates);
      const selected = entry.id === countryId;
      return `<button class="fashion-map-pin ${selected ? "selected" : ""} ${entry.comingSoon ? "coming" : "ready"}" style="--map-x:${p.x}%;--map-y:${p.y}%" data-action="fashion-country" data-country="${entry.id}" aria-label="${entry.name}${entry.comingSoon ? ", sắp mở" : ""}" ${entry.comingSoon ? "disabled" : ""}><span>${entry.comingSoon ? "🔒" : entry.flag}</span><b>${e(entry.name)}</b></button>`;
    }).join("");
    const countryList = fashionCountries.map((entry) => `<button data-action="fashion-country" data-country="${entry.id}" ${entry.comingSoon ? "disabled" : ""} class="${entry.id === countryId ? "selected" : ""}" title="${e(entry.name)}${entry.comingSoon ? " · sắp mở" : ""}"><span>${entry.comingSoon ? "🔒" : entry.flag}</span>${e(entry.name)}</button>`).join("");
    return `<div class="fashion-map-shell"><div class="fashion-map-title"><span>🗺️ BẢN ĐỒ THẾ GIỚI</span><b>Chọn một điểm đến</b><small>Ba xưởng đầu tiên đã mở · những miền khác sẽ đến sau</small></div><div class="fashion-map" role="group" aria-label="Bản đồ thời trang thế giới"><svg viewBox="0 0 1000 500" aria-hidden="true" class="fashion-continent-art"><defs><linearGradient id="fashion-ocean" x2="0" y2="1"><stop stop-color="#dff6ff"/><stop offset="1" stop-color="#c4e9f5"/></linearGradient><linearGradient id="fashion-land" x2="1" y2="1"><stop stop-color="#98d9bb"/><stop offset="1" stop-color="#6fbaa9"/></linearGradient></defs><rect width="1000" height="500" rx="30" fill="url(#fashion-ocean)"/><path d="M96 104 131 71l66-10 29 18 54 2 20 33-13 24-46 11-14 34-40 11-22 47-37 10-8-30-31-9-11-40-27-17-7-27zM270 247l36 12 27 42-9 47-29 52-18 61-27-9-11-56-24-30 13-49zM443 95l44-21 60 8 36 26 48-5 43 28-15 28-41 5-15 27-51 9-22 39-38 1-17-38-30-15-18-44-31-14zM496 217l49-16 58 25 23 55-19 62-41 37-16 62-39 14-29-27-10-56-28-38 9-56zM624 98l60-20 74 12 73 30 32 29-22 32-54 1-32 23-50-8-24 24-28-17-5-43-31-20zM846 290l32-5 22 23-9 34-28 7-24-26z" fill="url(#fashion-land)" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M467 185q35-16 66 2t39 45q-23 28-55 15t-44-62" fill="#55bcd0" opacity=".8"/><path d="M573 303q22-11 38 3t10 33q-17 17-35 3t-13-39" fill="#55bcd0" opacity=".8"/></svg>${pins}<div class="fashion-map-route" aria-hidden="true"></div><div class="fashion-map-active">${country().flag} <b>${e(country().name)}</b><span>${e(country().continent)}</span></div></div><div class="fashion-map-legend"><span>📍 Xưởng đã mở</span><span>🔒 Điểm đến sắp mở</span><span>🌍 Asia · Africa · Europe · Americas</span></div><div class="fashion-country-list" aria-label="Danh sách 10 điểm đến">${countryList}</div></div>`;
  }

  function countryHTML() {
    const entry = country();
    const tasks = entry.tasks.map((task) => {
      const done = progress.completedTasks.includes(`${entry.id}:${task.id}`);
      const answered = task.quizIds.filter((id) => progress.answeredQuestions.includes(`${entry.id}:${id}`)).length;
      return `<article class="fashion-task ${done ? "done" : ""}"><span>${done ? "✅" : "✨"}</span><div><small>${e(task.level)} · ${answered}/${task.quizIds.length} câu</small><b>${e(task.title)}</b><p>${e(task.description)}</p><em>🎁 ${e(fashionItemById[task.rewardItem]?.vietnameseName || "Món đồ mới")}</em></div><button data-action="fashion-task" data-task="${task.id}" ${done ? "disabled" : ""}>${done ? "Đã xong" : "Bắt đầu"}</button></article>`;
    }).join("");
    return `<section class="fashion-country-card" style="--fashion-accent:${entry.palette}"><div class="fashion-country-heading"><span class="fashion-flag">${entry.flag}</span><div><small>${e(entry.continent.toUpperCase())} · ${e(entry.city)}</small><h2>${e(entry.name)} <span>${e(entry.englishName)}</span></h2><p>${e(entry.greeting)}</p></div><button class="fashion-say" data-action="fashion-speak" data-text="${e(entry.englishName)}">🔊 Nghe</button></div><div class="fashion-country-body"><section class="fashion-quests"><h3>🎯 Nhiệm vụ ở đây</h3>${tasks}</section><section class="fashion-culture"><h3>📚 Thẻ khám phá văn hóa</h3>${entry.cultureCards.map((fact) => `<article><b>${e(fact.title)}</b><p>${e(fact.text)}</p><small lang="en">${e(fact.en)}</small><button data-action="fashion-speak" data-text="${e(fact.en)}" aria-label="Nghe câu tiếng Anh">🔊</button></article>`).join("")}</section></div></section>`;
  }

  function avatarHTML() {
    const outfit = progress.outfit;
    const itemBySlot = Object.fromEntries(Object.entries(outfit).map(([slot, id]) => [slot, fashionItemById[id]]).filter(([, thing]) => thing));
    return `<div class="fashion-avatar-stage"><span class="fashion-avatar-sparkle sparkle-a">✦</span><span class="fashion-avatar-sparkle sparkle-b">✧</span><div class="fashion-avatar" aria-label="Búp bê thời trang của Bông"><div class="avatar-shadow"></div><div class="avatar-hair">${itemBySlot.hair?.emoji || "🎀"}</div><div class="avatar-face">😊</div><div class="avatar-body">${itemBySlot.dress?.emoji || itemBySlot.top?.emoji || "👚"}</div><div class="avatar-legs">${itemBySlot.dress ? "" : itemBySlot.bottom?.emoji || "👖"}</div><div class="avatar-shoes">${itemBySlot.shoes?.emoji || "👟"}</div><div class="avatar-makeup">${itemBySlot.makeup?.emoji || ""}</div><div class="avatar-accessory">${itemBySlot.accessory?.emoji || ""}</div></div><b>Góc phối đồ của Bông</b><small>Tự do thử những món con đã mở khóa.</small></div>`;
  }

  function wardrobeHTML() {
    const entry = country();
    const inventory = [...fashionBasics, ...(entry.wardrobeItems || [])];
    const categories = { all: "Tất cả", outfit: "Áo quần", hair: "Tóc", shoes: "Giày", accessory: "Phụ kiện", makeup: "Trang điểm" };
    const visibleItems = inventory.filter((thing) => selectedCategory === "all" || thing.category === selectedCategory);
    return `<section class="fashion-wardrobe"><div class="fashion-wardrobe-heading"><div><span>👗 MIX & MATCH</span><h2>Phòng thử đồ</h2><p>${e(entry.flag)} Đồ tại ${e(entry.name)} · ${inventory.filter((thing) => owned(thing.id)).length}/${inventory.length} món đã mở</p></div><button class="fashion-save-look" data-action="fashion-save">💖 Lưu bộ đồ</button></div><div class="fashion-studio-grid">${avatarHTML()}<div class="fashion-closet"><div class="fashion-category-tabs">${Object.entries(categories).map(([id, label]) => `<button data-action="fashion-category" data-category="${id}" class="${selectedCategory === id ? "selected" : ""}">${label}</button>`).join("")}</div><div class="fashion-item-grid">${visibleItems.map((thing) => `<button class="fashion-item ${owned(thing.id) ? "owned" : "locked"} ${Object.values(progress.outfit).includes(thing.id) ? "equipped" : ""}" data-action="fashion-item" data-item="${thing.id}" title="${thing.englishName} · ${thing.ipa}${owned(thing.id) ? "" : " · Hoàn thành nhiệm vụ để mở khóa"}"><span>${owned(thing.id) ? thing.emoji : "🔒"}</span><b>${e(thing.englishName)}</b><small>${e(thing.vietnameseName)} · ${e(thing.ipa)}</small><i>${categories[thing.category] || "Đồ đẹp"}</i></button>`).join("")}</div><p class="fashion-item-hint">Chạm món đồ để nghe tên tiếng Anh và thử phối lên búp bê. Bộ đồ của con không bị chấm đúng sai.</p></div></div><div class="fashion-album"><h3>📸 Album thời trang <small>${progress.savedLooks.length}/12</small></h3>${progress.savedLooks.length ? `<div class="fashion-album-row">${progress.savedLooks.map((look, index) => `<button data-action="fashion-look" data-index="${index}" title="Mở bộ đồ đã lưu">${look.flag || "✨"} <span>${(look.items || []).map((id) => fashionItemById[id]?.emoji || "").join(" ")}</span><small>${e(look.name || "Bộ đồ của Bông")}</small></button>`).join("")}</div>` : "<p>Album đang chờ bộ phối đồ đầu tiên của Bông.</p>"}</div></section>`;
  }

  function quizHTML() {
    const entry = country();
    const task = entry.tasks.find((item) => item.id === activeTaskId);
    if (!task) return "";
    const current = task.quizIds.find((id) => !progress.answeredQuestions.includes(`${entry.id}:${id}`));
    const question = entry.quizQuestions.find((item) => item.id === current);
    const done = !question;
    return `<div class="fashion-quiz-scrim"><section class="fashion-quiz" role="dialog" aria-modal="true" aria-labelledby="fashion-quiz-title"><header><div><small>${e(entry.flag)} ${e(task.level)} · ${e(task.title)}</small><h2 id="fashion-quiz-title">${done ? "Nhiệm vụ hoàn thành!" : "Một câu hỏi nhỏ"}</h2></div><button data-action="fashion-task-close" aria-label="Đóng nhiệm vụ">✕</button></header>${done ? `<div class="fashion-quiz-finish"><span>🎉</span><h3>Con đã mở được món đồ mới!</h3><p>${e(fashionItemById[task.rewardItem]?.englishName || "A new outfit")}</p><button class="fashion-main-button" data-action="fashion-task-close">Thử đồ ngay</button></div>` : `<div class="fashion-quiz-count">${task.quizIds.map((id, index) => `<i class="${progress.answeredQuestions.includes(`${entry.id}:${id}`) ? "done" : id === current ? "active" : ""}"></i>`).join("")}<span>Câu hỏi ${task.quizIds.findIndex((id) => id === current) + 1}/${task.quizIds.length}</span></div><div class="fashion-question"><p lang="en">${e(question.prompt)}</p><small>${e(question.vi)}</small><button data-action="fashion-speak" data-text="${e(question.prompt)}">🔊 Nghe câu hỏi</button></div><div class="fashion-answer-list">${question.answers.map((answer, index) => `<button data-action="fashion-answer" data-index="${index}"><span>${String.fromCharCode(65 + index)}</span>${e(answer)}</button>`).join("")}</div><p class="fashion-feedback ${noticeType}" aria-live="polite">${e(notice || "Con chọn câu trả lời mình nghĩ là phù hợp nhé.")}</p>${noticeType === "success" ? `<button class="fashion-main-button" data-action="fashion-quiz-next">Câu tiếp theo ✨</button>` : ""}</>`}</section></div>`;
  }

  function render() {
    const target = $("#main");
    if (!target) return;
    document.body.classList.add("fashion-active");
    target.innerHTML = `<main class="fashion-world" style="--fashion-background:url('assets/fashion-world/atelier.webp')"><header class="fashion-top"><a href="#play" class="fashion-back">← Trở về trò chơi</a><div><span>🌍 BÔNG'S WORLD FASHION & MAKEUP STUDIO</span><h1>Hành trình thời trang thế giới</h1><p>Khám phá trang phục và văn hóa · học từ tiếng Anh · tự do sáng tạo</p></div><div class="fashion-stars" aria-label="Số sao đã nhận">⭐ <b>${progress.stars}</b></div></header><div class="fashion-layout">${mapHTML()}${countryHTML()}</div>${wardrobeHTML()}<footer class="fashion-footer">🌸 Con học về văn hóa với sự tò mò và tôn trọng. Mỗi đất nước có nhiều vùng miền và nhiều cách ăn mặc khác nhau.</footer>${quizHTML()}</main>`;
  }

  function openTask(id) {
    const entry = country();
    if (!entry.tasks.some((task) => task.id === id) || progress.completedTasks.includes(`${entry.id}:${id}`)) return;
    activeTaskId = id;
    notice = ""; noticeType = "";
    render();
  }

  function answer(index) {
    const entry = country();
    const task = entry.tasks.find((item) => item.id === activeTaskId);
    if (!task) return;
    const questionId = task.quizIds.find((id) => !progress.answeredQuestions.includes(`${entry.id}:${id}`));
    const question = entry.quizQuestions.find((item) => item.id === questionId);
    if (!question) return;
    if (Number(index) !== question.correct) {
      notice = `Gần được rồi! ${question.hint}`; noticeType = "try"; render(); return;
    }
    const key = `${entry.id}:${question.id}`;
    if (!progress.answeredQuestions.includes(key)) {
      progress.answeredQuestions.push(key);
      progress.stars++;
      if (question.reward && fashionItemById[question.reward] && !owned(question.reward)) progress.unlockedItems.push(question.reward);
    }
    const completedNow = task.quizIds.every((id) => progress.answeredQuestions.includes(`${entry.id}:${id}`));
    if (completedNow) {
      const taskKey = `${entry.id}:${task.id}`;
      if (!progress.completedTasks.includes(taskKey)) {
        progress.completedTasks.push(taskKey);
        if (task.rewardItem && !owned(task.rewardItem)) progress.unlockedItems.push(task.rewardItem);
        progress.stars += 2;
      }
    }
    save();
    notice = completedNow ? `⭐ Tuyệt vời! Hoàn thành nhiệm vụ và nhận ${fashionItemById[task.rewardItem]?.englishName || "món đồ mới"}.` : "⭐ Chính xác! Bông đã mở một món đồ mới.";
    noticeType = "success";
    render();
  }

  function equip(id) {
    const thing = fashionItemById[id];
    if (!thing) return;
    speak(thing.englishName, thing.audio);
    if (!owned(id)) { ctx.toast(`“${thing.englishName}” sẽ mở khi Bông hoàn thành nhiệm vụ nhé.`); return; }
    progress.outfit[thing.slot || thing.category] = id;
    save(); render();
  }

  function saveLook() {
    const items = Object.values(progress.outfit);
    if (!items.length) { ctx.toast("Bông thử chọn một món đồ trước nhé."); return; }
    progress.savedLooks.unshift({ name: `Bộ đồ ${progress.savedLooks.length + 1}`, items, country: countryId, flag: country().flag, at: Date.now() });
    progress.savedLooks = progress.savedLooks.slice(0, 12);
    save(); ctx.toast("Đã cất bộ đồ vào album thời trang của Bông!"); render();
  }

  function action(name, button) {
    if (name === "fashion-country") {
      const selected = fashionCountries.find((entry) => entry.id === button?.dataset.country);
      if (selected && !selected.comingSoon) { countryId = selected.id; progress.selectedCountry = countryId; activeTaskId = null; notice = ""; save(); render(); }
    } else if (name === "fashion-task") openTask(button?.dataset.task);
    else if (name === "fashion-answer") answer(button?.dataset.index);
    else if (name === "fashion-quiz-next") { notice = ""; noticeType = ""; render(); }
    else if (name === "fashion-task-close") { activeTaskId = null; notice = ""; noticeType = ""; render(); }
    else if (name === "fashion-item") equip(button?.dataset.item);
    else if (name === "fashion-category") { selectedCategory = button?.dataset.category || "all"; render(); }
    else if (name === "fashion-save") saveLook();
    else if (name === "fashion-speak") speak(button?.dataset.text || "");
    else if (name === "fashion-look") {
      const look = progress.savedLooks[Number(button?.dataset.index)];
      if (!look) return;
      progress.outfit = Object.fromEntries(look.items.map((id) => [fashionItemById[id]?.slot || fashionItemById[id]?.category, id]).filter(([slot]) => slot));
      if (fashionCountries.some((entry) => entry.id === look.country)) countryId = look.country;
      save(); render();
    }
  }

  function leave() {
    document.body.classList.remove("fashion-active");
    voice?.pause?.(); voice = null;
    window.speechSynthesis?.cancel();
  }

  return { render, action, leave };
}
