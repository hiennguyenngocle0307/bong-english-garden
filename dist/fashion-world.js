import {studio} from "./culture-match.js";
import { fashionCountries, fashionBasics, fashionItemById } from "./fashion-world-data.js?v=cultures-195-20261205-r3";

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
  let mapFeatures = [];
  const cultureCache = new Map();
  const cultureLoading = new Set();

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
    const paths = mapFeatures.map((feature) => {
      const entry = fashionCountries.find((item) => item.code === feature.properties?.code);
      if (!entry) return "";
      const project = (ring) => ring.map(([lon, lat], index) => `${index ? "L" : "M"}${((lon + 180) / 360 * 1000).toFixed(1)} ${(90 - lat) / 180 * 500}`).join("") + "Z";
      const rings = feature.geometry?.type === "Polygon" ? feature.geometry.coordinates : feature.geometry?.coordinates?.flat() || [];
      const d = rings.map(project).join("");
      return `<path class="fashion-land-shape ${entry.id === countryId ? "selected" : ""}" d="${d}" data-action="fashion-country" data-country="${entry.id}" tabindex="0" role="button" aria-label="Khám phá ${e(entry.name)}"/>`;
    }).join("");
    const mappedCodes = new Set(mapFeatures.map((feature) => feature.properties?.code));
    const fallbackPins = fashionCountries.filter((entry) => !mappedCodes.has(entry.code)).map((entry) => {
      const x = ((entry.mapCoordinates.lon + 180) / 360 * 100).toFixed(2);
      const y = ((90 - entry.mapCoordinates.lat) / 180 * 100).toFixed(2);
      return `<button class="fashion-map-pin map-fallback-pin ${entry.id === countryId ? "selected" : ""}" style="--map-x:${x}%;--map-y:${y}%" data-action="fashion-country" data-country="${entry.id}" title="${e(entry.name)}" aria-label="Khám phá ${e(entry.name)}"><span>${entry.flag}</span><b>${e(entry.name)}</b></button>`;
    }).join("");
    const continents = [...new Set(fashionCountries.map((item) => item.continent))].sort();
    const opts = continents.map((continent) => `<option value="${e(continent)}">${e(continent)}</option>`).join("");
    const countryList = fashionCountries.map((entry) => `<button data-action="fashion-country" data-country="${entry.id}" class="${entry.id === countryId ? "selected" : ""}" data-search="${e(`${entry.name} ${entry.englishName} ${entry.continent}`.toLowerCase())}" title="${e(entry.officialName || entry.englishName)}"><span>${entry.flag}</span>${e(entry.name)}</button>`).join("");
    return `<div class="fashion-map-shell"><div class="fashion-map-title"><span>🗺️ BẢN ĐỒ KHÁM PHÁ THẾ GIỚI</span><b>Chọn bất kỳ đất nước nào</b><small>195 quốc gia · chạm vào bản đồ hoặc tìm tên nơi con muốn khám phá</small></div><div class="fashion-map" role="group" aria-label="Bản đồ thế giới tương tác"><svg viewBox="0 0 1000 500" class="fashion-continent-art" aria-label="Bản đồ các quốc gia"><defs><linearGradient id="fashion-ocean" x2="0" y2="1"><stop stop-color="#bcecff"/><stop offset="1" stop-color="#d9f5ff"/></linearGradient><linearGradient id="fashion-land" x2="1" y2="1"><stop stop-color="#a8e1aa"/><stop offset="1" stop-color="#6fc6a2"/></linearGradient></defs><rect width="1000" height="500" rx="30" fill="url(#fashion-ocean)"/><g class="fashion-map-shapes">${paths}</g></svg>${fallbackPins}<div class="fashion-map-active">${country().flag} <b>${e(country().name)}</b><span>${e(country().continent)}</span></div></div><div class="fashion-map-legend"><span>✨ Chạm vùng đất để khám phá</span><span>📚 Ẩm thực · trang phục · ngôn ngữ</span><span>🌍 Cả châu Phi và các đảo đều có</span></div><div class="fashion-country-filters"><input type="search" data-fashion-search placeholder="🔎 Tìm quốc gia bằng tên…" aria-label="Tìm quốc gia"><select data-fashion-continent aria-label="Lọc theo châu lục"><option value="">Tất cả các châu lục</option>${opts}</select><span data-fashion-count>${fashionCountries.length} quốc gia</span></div><div class="fashion-country-list" aria-label="Danh sách 195 quốc gia">${countryList}</div></div>`;
  }

  function countryHTML() {
    const entry = country();
    const tasks = entry.tasks.map((task) => {
      const done = progress.completedTasks.includes(`${entry.id}:${task.id}`);
      const answered = task.quizIds.filter((id) => progress.answeredQuestions.includes(`${entry.id}:${id}`)).length;
      return `<article class="fashion-task ${done ? "done" : ""}"><span>${done ? "✅" : "✨"}</span><div><small>${e(task.level)} · ${answered}/${task.quizIds.length} câu</small><b>${e(task.title)}</b><p>${e(task.description)}</p><em>🎁 ${e(fashionItemById[task.rewardItem]?.vietnameseName || "Món đồ mới")}</em></div><button data-action="fashion-task" data-task="${task.id}" ${done ? "disabled" : ""}>${done ? "Đã xong" : "Bắt đầu"}</button></article>`;
    }).join("");
    const facts = `<div class="fashion-country-facts"><article><span>📍</span><b>Thủ đô</b><small>${e(entry.capital || entry.city || "Chưa có dữ liệu")}</small></article><article><span>🗣️</span><b>Ngôn ngữ được ghi nhận</b><small>${e((entry.languages || []).join(", ") || "Xem nguồn tham khảo")}</small></article><article><span>🧭</span><b>Khu vực</b><small>${e(entry.subregion || entry.continent)}</small></article><article><span>🏳️</span><b>Tên chính thức</b><small>${e(entry.officialName || entry.englishName)}</small></article></div>`;
    const remote = cultureCache.get(entry.id);
    const travelStory = `<article class="fashion-culture-story"><b>📖 Cánh cửa kỳ diệu tới ${e(entry.name)}</b><p>Hôm nay Bông và mẹ cùng ghé ${e(entry.capital || entry.city)} ở ${e(entry.continent)}. Mình sẽ nhìn ảnh món ăn và trang phục, nghe một từ mới, rồi kể xem con tò mò điều gì.</p><small>🧭 Thủ đô · 🍲 món ăn · 👘 trang phục · 🗣️ ngôn ngữ</small><nav class="fashion-topic-links" aria-label="Đọc thêm về văn hóa"><a href="https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(`${entry.englishName} cuisine`)}" target="_blank" rel="noopener">🍲 Món ăn</a><a href="https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(`${entry.englishName} traditional clothing`)}" target="_blank" rel="noopener">👘 Trang phục</a><a href="https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(`${entry.englishName} festivals`)}" target="_blank" rel="noopener">🎉 Lễ hội</a></nav></article>`;
    const remoteHTML = remote ? `<section class="fashion-culture-sources"><h3>🧳 Chuyện kể và ảnh từ ${e(entry.name)}</h3>${remote.summary ? `<article class="fashion-country-summary"><p>${e(remote.summary)}</p><a href="${e(remote.source)}" target="_blank" rel="noopener">Đọc nguồn tham khảo ↗</a></article>` : `<article class="fashion-country-summary">Mẹ và bé có thể mở album ảnh có nguồn để cùng tìm hiểu phong cảnh và đời sống địa phương.</article>`}<div class="fashion-culture-photos">${remote.photos.map((photo) => `<a href="${e(photo.page)}" target="_blank" rel="noopener" class="fashion-culture-photo"><img src="${e(photo.thumb)}" alt="${e(photo.title)}" loading="lazy"><b>${e(photo.topic)}</b><small>${e(photo.title)}${photo.credit ? ` · ${e(photo.credit)}` : ""}${photo.license ? ` · ${e(photo.license)}` : ""} · Wikimedia Commons</small></a>`).join("")}</div><small class="fashion-source-note">Ảnh và nội dung có nguồn dẫn để gia đình tìm hiểu thêm. Trang phục, món ăn và trải nghiệm khác nhau giữa các vùng và từng gia đình.</small></section>` : `<section class="fashion-culture-sources" data-culture-loading><h3>🧳 Mở hành trang khám phá ${e(entry.name)}</h3><p>Đang tìm ảnh và bài đọc có nguồn tham khảo…</p></section>`;
    return `<section class="fashion-country-card" style="--fashion-accent:${entry.palette}"><div class="fashion-country-heading"><span class="fashion-flag">${entry.flag}</span><div><small>${e(entry.continent.toUpperCase())} · ${e(entry.city)}</small><h2>${e(entry.name)} <span>${e(entry.englishName)}</span></h2><p>${e(entry.greeting)}</p></div><button class="fashion-say" data-action="fashion-speak" data-text="${e(entry.englishName)}">🔊 Nghe</button></div>${facts}${travelStory}<div class="fashion-country-body"><section class="fashion-quests"><h3>🎯 Nhiệm vụ ở đây</h3>${tasks}</section><section class="fashion-culture"><h3>📚 Thẻ khám phá văn hóa</h3>${entry.cultureCards.map((fact) => `<article><b>${e(fact.title)}</b><p>${e(fact.text)}</p><small lang="en">${e(fact.en)}</small><button data-action="fashion-speak" data-text="${e(fact.en)}" aria-label="Nghe câu tiếng Anh">🔊</button></article>`).join("")}</section></div>${remoteHTML}</section>`;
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

  const drawMatch=studio();
  function render() {
    const target = $("#main");
    if (!target) return;
    document.body.classList.add("fashion-active");
    target.innerHTML = `<main class="fashion-world" style="--fashion-background:url('assets/life-town-scenes/world-culture-pavilion.webp')"><header class="fashion-top"><a href="#play" class="fashion-back">← Trở về trò chơi</a><div><span>🌍 BÔNG'S WORLD FASHION & FACE PAINT STUDIO</span><h1>Hành trình thời trang thế giới</h1><p>Khám phá trang phục và văn hóa · học từ tiếng Anh · tự do sáng tạo</p></div><div class="fashion-stars" aria-label="Số sao đã nhận">⭐ <b>${progress.stars}</b></div></header><section id="cm-game"></section><div class="fashion-layout">${mapHTML()}${countryHTML()}</div>${wardrobeHTML()}<footer class="fashion-footer">🌸 Bản đồ: <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a>. Hồ sơ: <a href="https://github.com/mledoze/countries" target="_blank" rel="noopener">Mledoze Countries</a>. Bài đọc: Wikipedia. Ảnh ghi nguồn: Wikimedia Commons. Mỗi nền văn hóa có nhiều vùng miền và cách sống đa dạng.</footer>${quizHTML()}</main>`;
    drawMatch();loadMapShapes();
    loadCountryCulture(country());
    const search = $("[data-fashion-search]", target), continent = $("[data-fashion-continent]", target);
    const filterCountries = () => {
      const term = (search?.value || "").trim().toLocaleLowerCase();
      const region = continent?.value || "";
      let count = 0;
      for (const button of target.querySelectorAll(".fashion-country-list button")) {
        const entry = fashionCountries.find((item) => item.id === button.dataset.country);
        const visible = (!term || button.dataset.search.includes(term)) && (!region || entry?.continent === region);
        button.hidden = !visible;
        if (visible) count++;
      }
      const counter = $("[data-fashion-count]", target);
      if (counter) counter.textContent = `${count} quốc gia`;
    };
    search?.addEventListener("input", filterCountries);
    continent?.addEventListener("change", filterCountries);
  }

  async function loadMapShapes() {
    if (mapFeatures.length) return;
    try {
      const response = await fetch(new URL("./assets/world-culture-map.json", import.meta.url));
      if (!response.ok) return;
      const data = await response.json();
      mapFeatures = data.features || [];
      if (document.body.classList.contains("fashion-active")) render();
    } catch { /* Keep the country search and list available when offline. */ }
  }

  async function loadCountryCulture(entry) {
    if (!entry || cultureCache.has(entry.id) || cultureLoading.has(entry.id)) return;
    cultureLoading.add(entry.id);
    const fetchSummary = async () => {
      try {
        const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(entry.englishName)}`);
        if (!res.ok) return null;
        const data = await res.json();
        return { summary: data.extract || "", source: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(entry.englishName)}` };
      } catch { return null; }
    };
    const fetchPhotos = async () => {
      const topics = ["traditional clothing", "traditional food", "people culture"];
      const results = await Promise.all(topics.map(async (topic) => {
        try {
          const query = new URLSearchParams({ action: "query", generator: "search", gsrsearch: `${entry.englishName} ${topic}`, gsrnamespace: "6", gsrlimit: "1", prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: "520", format: "json", origin: "*" });
          const res = await fetch(`https://commons.wikimedia.org/w/api.php?${query}`);
          if (!res.ok) return null;
          const data = await res.json();
          const page = Object.values(data.query?.pages || {})[0];
          const info = page?.imageinfo?.[0];
          if (!info) return null;
          return { topic: ({ "traditional clothing": "Trang phục", "traditional food": "Món ăn", "people culture": "Con người & văn hóa" })[topic], title: (page.title || "").replace(/^File:/, "").replaceAll("_", " "), credit: String(info.extmetadata?.Artist?.value || "").replace(/<[^>]*>/g, "").trim(), license: info.extmetadata?.LicenseShortName?.value || "", thumb: info.thumburl || info.url, page: `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title || "")}` };
        } catch { return null; }
      }));
      return results.filter(Boolean);
    };
    const [summary, photos] = await Promise.all([fetchSummary(), fetchPhotos()]);
    cultureLoading.delete(entry.id);
    cultureCache.set(entry.id, { ...(summary || {}), photos: photos || [] });
    if (countryId === entry.id && document.body.classList.contains("fashion-active")) render();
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
