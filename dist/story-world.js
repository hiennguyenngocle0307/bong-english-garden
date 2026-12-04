import {storyLevel,levelControl,missionForLevel,missionAudio,missionNarration} from './story-levels.js?v=bong-world-20261204-r1';
import {questLevelContent} from './story-level-content.js?v=city-family-snowwhite-20261205-r2';
import {readerProgress} from './story-reader-state.js?v=kids-levels-20261130-r1';
import {createLiveSpeech,speechNotice} from './live-speech.js';
import {speechFeedbackHTML} from './speech-feedback.js';
import {readProfile,writeProfile} from './kid-profile.js?v=bong-world-20261204-r1';
import {bongLocationArt} from './bong-world-settings.js?v=bong-world-20261204-r1';
import {
  createStoryReader,
  readerWords,
  readingSentences,
  readerEditions,
} from "./story-reader.js?v=city-family-snowwhite-20261205-r2";
import { createPictureActivities } from "./story-picture-activities.js?v=opposites-150-20261201-r1";
import {
  blockStoryAvatar,
  storyLifePortrait,
  storyHomeArt,
} from "./story-block-art.js?v=bong-world-20261204-r1";
import {
  storyBooks,
  storyBook,
  storyMission,
  missionBook,
  storyGoods,
  storyCompanions,
  storyFriends,
  companionName,
  sanitizeStoryState,
  storyTotals,
  storyStatus,
  storyWork,
  storyMinimumSeconds,
  claimStoryMission,
  purchaseStoryGood,
  storyRealms,
  realmFriends,
  allStoryCompanions,
  createStoryCompanion,
  buddyKinds,
  buddyColours,
} from "./story-state.js?v=city-family-snowwhite-20261205-r2";
import {
  storyAvatar,
  storyCompanionArt,
  storyMapArt,
  storyPoints,
} from "./story-art.js?v=crew80-20261204-r1";
import {
  sceneSpec,
  storyCastleArt,
} from "./story-scenic-art.js?v=city-family-snowwhite-20261205-r2";
import {
  renderLifeLesson,
  renderSpelling,
  storyAudioPanel,
  portraitCredit,
} from "./story-learning-ui.js?v=layout-reading-20261201-r2";
import {
  readingScore,
  spellingScenes,
  checkSpelling,
  normalizeSpelling,
} from "./story-learning.js?v=opposites-150-20261201-r1";
import { storyAudio } from "./story-audio.js?v=kids-levels-20261130-r1";
import { wordContexts } from "./story-word-contexts.js?v=kids-levels-20261130-r1";
import {
  storyZoomLevels,
  storyCameraTransform,
} from "./story-camera.js?v=kids-levels-20261130-r1";
import { createRecordingStore } from "./speaking-recordings.js";

export function createStoryWorld(ctx) {
  const e = ctx.escapeHTML,
    $ = (s) => document.querySelector(s),
    store = ctx.recordings || createRecordingStore();
  let state = null,
    book = null,
    mission = null,
    phase = "read",
    screen = "map",
    active = false,
    view = 0,
    clipURL = null,
    urls = [],
    pending = false,
    recorder = null,
    stream = null,
    clock = null,
    limit = null,
    started = 0,
    audioContext = null,
    analyser = null,
    voicePeak = 0,
    voiceChecked = false,
    travel = null,
    aiRequest = null,
    aiBusy = false,
    transcript = "",
    feedback = null,
    motherRecorder = null,
    motherStream = null,
    motherChunks = [],
    motherClipURL = null,
    motherClipKey = "",
    position = { x: 49, y: 88 },
    notice = "",
    dialogueReply = null,
    autoUse = false,
    nearbyId = null,
    lifeTab = "story",
    readingQuestion = 0,
    lifeLineIndex = -1,
    spellChoice = null,
    mapSave = null;
  let liveDraft='',liveSpeechStatus='';
  const captions=createLiveSpeech({onText:text=>{liveDraft=text;const node=$("#story-live-transcript");if(node&&recorder?.state==='recording')node.value=text},onStatus:text=>{liveSpeechStatus=text;const node=$("#story-speech-status");if(node)node.textContent=text}});
  const persist = () => {
    if (state) {
      state.teams[state.realm] = [...state.team];
      ctx.save(structuredClone(state));
    }
  };
  const work = () => storyWork(state, mission.id),
    answer = () => work().turns[work().turn];
  const activeStoryLevel = () => book?.realm === "fairy" ? "a1" : storyLevel(state.learning);
  const decisionsComplete = (m = mission) => !m?.branches?.length || (work().branchAnswers || []).filter(Number.isInteger).length >= m.branches.length;
  const art = (b, cls = "") => {
    const a = sceneSpec(b);
    return `<div class="story-atlas ${cls}" role="img" aria-label="${e(b.title[1])}"><svg viewBox="${a.x} ${a.y} ${a.w} ${a.h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="${a.src}" width="${a.iw}" height="${a.ih}"/></svg></div>`;
  };
  const bookCover = (b, cls = "") => {
    const image = readerEditions[b.id]?.pages?.[0]?.image;
    return image
      ? '<img class="' + cls + '" src="' + e(image) + '" alt="' + e(b.title[1]) + '" loading="lazy">'
      : art(b, cls);
  };
  const playerAvatar = () =>
    '<img class="story-player-photo" src="assets/story-companions/' +
    (state.profile.gender === "boy" ? "thinh-explorer" : "bong-explorer") +
    '.webp" alt="" fetchpriority="high">';
  const pair = (value, tag = "p", cls = "") =>
    `<${tag} class="story-en ${cls}" lang="en">${readerWords(value[0], { translation: value[1] })}</${tag}><${tag} class="story-vi ${cls}" lang="vi">${e(value[1])}</${tag}>`;
  const reader = createStoryReader({
    escapeHTML: e,
    state: () => state,
    save: persist,
    music: ctx.music,
    store,
    toast: ctx.toast,
    report: ctx.report,
    layer,
    closeLayer: () => closePanel(),
    illustration: (b) => art(b),
    character: storyCompanionArt,
    photo: storyLifePortrait,
    npcId,
    levelChanged:()=>{for(const b of document.querySelectorAll('[data-action="story-level"]'))b.setAttribute("aria-pressed",String(b.dataset.level===storyLevel(state.learning)))},
    missionAnswer: (m, answers) => {
      const w = storyWork(state, m.id);
      w.read = true;
      if (m.reading) {
        state.learning.reading[m.id] = {
          answers: [...answers],
          submitted: [0, 1, 2].every((i) => Number.isInteger(answers[i])),
          tab: "test",
          question: 0,
        };
        if (readingScore(state, m) === 3) w.quiz = m.quiz.correct;
      } else if (Number.isInteger(answers[0])) w.quiz = answers[0];
      persist();
    },
    stopOtherAudio: () =>
      document.querySelectorAll("#story-layer audio").forEach((a) => a.pause()),
  });
  const pictures = createPictureActivities({
    escapeHTML: e,
    state: () => state,
    save: persist,
    layer,
    say: (text) => voice(text),
    openReading: (custom) => {
      pictures.leave();
      reader.open({
        book: book || storyBooks.find((b) => b.id === "bong-town"),
        custom,
        onClose: () => pictures.resume(),
      });
    },
  });
  function openBookReader(id, missionId = null) {
    const previous = mission?.id,
      b = storyBook(id) || book || storyBooks[0],
      custom =
        readerEditions[id] && !storyBook(id)
          ? { ...readerEditions[id], id }
          : null;
    closePanel();
    if (!custom) {
      book = b;
      state.book = b.id;
      state.realm = b.realm;
      state.team = [...state.teams[b.realm]];
      screen = "map";
      paint();
      persist();
    }
    reader.open({
      book: b,
      mission: missionId ? storyMission(missionId) : null,
      custom,
      onClose: () => {
        if (previous) openMission(previous);
        else if (window.history?.replaceState && book)
          window.history.replaceState(null, "", "#story-world/" + book.id);
      },
    });
  }
  function readingLibrary() {
    closePanel();
    layer(
      "Thư viện sách tranh của Bông",
      `<section class="reader-library"><header><h2>Mở một truyện, gặp một người bạn</h2><p>Nghe mẫu, chạm từ, đọc to và kể lại. Có truyện cổ tích, chuyến khám phá và truyện mở có ghi nguồn.</p></header><div>${Object.entries(
        readerEditions,
      )
        .map(([id, d]) => {
          const b = storyBook(id) || storyBooks[0],
            pg = d.pages[0],
            p = readerProgress(state.learning,id,storyLevel(state.learning));
          return `<button data-action="story-open-book" data-book="${id}" style="--reader-colour:${d.colour}"><div class="reader-library-art">${pg.image ? `<img src="${pg.image}" alt="${e(pg.imageAlt?.[1] || d.title[1])}" loading="lazy">` : art(b)}<span>${pg.image ? "" : storyCompanionArt(pg.character || "luna")}</span></div><h3>${e(d.title[0])}</h3><p>${e(d.title[1])}</p><small>${d.pages.length} trang · ${p?.seen.length || 0} trang đã mở${d.credits ? " · Truyện mở" : ""}</small></button>`;
        })
        .join(
          "",
        )}</div><div class="reader-source-shelf"><b>Tài liệu học miễn phí và nguồn mở</b><p>Hai truyện mở có ghi tác giả, họa sĩ và giấy phép ngay trong sách. Bài tập mới được biên soạn cho Bông.</p><a href="https://www.cambridgeenglish.org/Images/351850-a1-movers-wordlist-picture-book.pdf" target="_blank" rel="noopener noreferrer">Sách tranh từ vựng Movers · Cambridge (đọc miễn phí)</a><a href="https://storybookscanada.ca/stories/en/" target="_blank" rel="noopener noreferrer">Storybooks Canada · truyện có giấy phép mở</a></div></section>`,
      "story-reading-library",
    );
  }
  function header() {
    const t = storyTotals(state);
    return `<header class="story-header"><a href="#play" class="story-back">Về khu vườn</a><button data-action="story-hub" class="story-logo"><span>✦ BÔNG’S STORYVERSE</span><b>Cánh cửa diệu kỳ</b></button><div class="story-currency"><span>Cấp ${t.level}</span><b>✦ ${t.coins} xu</b></div><button data-action="story-read-library">📖 Sách tranh</button><button data-action="story-picture">✦ Học qua tranh</button><button data-action="story-team">Đội của con</button><button data-action="story-wardrobe">Tủ đồ</button><button data-action="story-journal">Nhật ký</button>${ctx.music.controlsHTML()}</header>`;
  }
  function render(id) {
    leave();
    active = true;
    state = sanitizeStoryState(ctx.progress());
    try { if (localStorage.getItem('bong-garden-profile')) { const child = readProfile(), oldGender = state.profile.gender; if (oldGender !== child.gender && ((child.gender === 'boy' && state.profile.equipped.outfit === 'rose-gown') || (child.gender === 'girl' && state.profile.equipped.outfit === 'royal-suit'))) state.profile.equipped.outfit = child.gender === 'boy' ? 'royal-suit' : 'rose-gown'; state.profile.gender = child.gender; if (state.profile.name === 'Bông' || state.profile.name === 'Thịnh') state.profile.name = child.name; } } catch {}
    const [bookId, missionId] = String(id || "").split("~");
    book = storyBook(bookId);
    const chosen = storyRealms.find((r) => r.id === id);
    state.realm = book?.realm || chosen?.id || state.realm;
    state.team = [...state.teams[state.realm]];
    if (book) state.book = book.id;
    position = book
      ? { ...(state.ui.positions[book.id] || { x: 49, y: 88 }) }
      : { x: 49, y: 88 };
    persist();
    screen = book ? "map" : chosen ? "realm" : "hub";
    document.body.classList.add("story-active");
    paint();
    window.addEventListener("keydown", keyboard);
    if (book && missionId === "read") openBookReader(book.id);
    else if (book && missionId === "pictures") pictures.open();
    else if (book && missionId?.startsWith("picture-"))
      pictures.open(missionId.slice(8));
    else if (book && missionId?.startsWith("opposites"))
      pictures.open(missionId);
    else if (book && missionBook(missionId)?.id === book.id)
      openMission(missionId);
  }
  function paint() {
    if (!active) return;
    $("#main").innerHTML =
      `<section class="story-app realm-${state.realm}">${header()}<main class="story-main">${screen === "map" ? map() : hub()}</main><div id="story-layer" hidden></div></section>`;
    ctx.music.bind();
    if (screen === "map") bindMap();
  }
  function hub() {
    const realm = storyRealms.find((r) => r.id === state.realm),
      missionTotal = storyBooks.reduce((total, b) => total + b.missions.length, 0),
      catalogue = storyBooks.filter((b) => b.realm === state.realm).sort((a, b) => {
        if (state.realm !== "fairy") return 0;
        return fairyJourney.indexOf(a.id) - fairyJourney.indexOf(b.id);
      });
    return `<section class="story-hub"><div class="story-hub-heading"><div><span class="story-eyebrow">ĐI DẠO · GẶP NHÂN VẬT · TRÒ CHUYỆN · XÂY THẾ GIỚI</span><h1>${screen === "hub" ? "Con muốn đi đâu<br>hôm nay?" : e(realm.vi)}</h1><p>${screen === "hub" ? "Four worlds, endless curiosity." : e(realm.en)}<span lang="vi">${screen === "hub" ? "Cổ tích, Doraemon, tiểu sử và thế giới Bông có cánh cửa riêng. Con chọn chuyến đi của mình nhé." : e(realm.copy)}</span></p>${screen !== "hub" ? '<button data-action="story-hub">Chọn một thế giới khác</button>' : ""}</div><div class="story-hero-avatar">${playerAvatar()}<span>${e(state.profile.name)} & đội khám phá</span></div></div>${resumeCard()}<div class="story-learning-launchers"><button data-action="story-read-library"><b>📖 Sách mở của Bông</b><span>${Object.keys(readerEditions).length} truyện · chạm từ · nghe & kể</span></button><button data-action="story-picture"><b>✦ Học qua tranh</b><span>Tìm đồ · dán nhãn · gõ từ</span></button><button data-action="story-opposites"><b>↔ 150 cặp từ trái nghĩa</b><span>300 thẻ · ghép cặp · nghe · dùng trong câu</span></button></div>${
      screen === "hub"
        ? `<div class="story-realm-grid">${storyRealms
            .map((r) => {
              const b = storyBook(r.book);
              return `<button class="story-realm-gate" data-action="story-realm" data-realm="${r.id}">${art(b)}<div><span>ENTER YOUR WORLD</span><h2 lang="en">${r.en}</h2><h3>${r.vi}</h3><p>${r.copy}</p><b>Mở cánh cửa</b></div></button>`;
            })
            .join("")}</div>`
        : `${state.realm === "fairy" ? fairyTrailHTML() : `<div class="story-book-grid">${catalogue
            .map((b) => {
              const done = b.missions.filter((m) =>
                state.completed.includes(m.id),
              ).length;
              const chapter = fairyJourney.indexOf(b.id);
              const previous = chapter > 0 ? storyBook(fairyJourney[chapter - 1]) : null;
              const unlocked = state.realm !== "fairy" || !previous || previous.missions.every((m) => state.completed.includes(m.id));
              return `<div class="story-book-entry"><button class="story-book" data-action="story-book" data-book="${b.id}" style="--book-colour:${b.colour}" ${unlocked ? "" : "disabled"}>${bookCover(b, "story-card-cover")}<div class="story-book-portrait">${storyCompanionArt(npcId(b.missions[0].npc))}</div><div><span>${e(realm.en.toUpperCase())}</span><h2 lang="en">${e(b.title[0])}</h2><p>${e(b.title[1])}</p><div class="story-book-progress"><progress value="${done}" max="${b.missions.length}" aria-label="${e(b.title[1])} đã khám phá"></progress><b>${done}/${b.missions.length}</b></div><small>${!unlocked ? "🔒 Hoàn thành truyện trước để mở" : done === b.missions.length ? "✓ Đã hoàn thành · mở nhật ký" : done ? "Tiếp tục hành trình" : "Vào bản đồ & gặp bạn"}</small></div></button><button class="story-open-book-button" data-action="story-open-book" data-book="${b.id}">📖 Mở sách · nghe & kể lại</button></div>`;
            })
            .join("")}</div>`}`
    }${screen !== "hub" ? castStrip() : ""}<p class="story-hub-note">${missionTotal} nhiệm vụ · ${missionTotal * 3} lượt luyện nói · 48 từ luyện gõ · Xây nhà, kết bạn và giữ lại giọng kể của con.</p></section>`;
  }
  function nextMission(b) {
    const last = storyMission(state.ui.activeMission);
    return last &&
      missionBook(last.id)?.id === b.id &&
      storyStatus(state, last.id) === "available"
      ? last
      : b.missions.find((m) => storyStatus(state, m.id) === "available");
  }
  function resumeCard() {
    const b = storyBook(state.book);
    if (!b || (screen !== "hub" && b.realm !== state.realm)) return "";
    const m = nextMission(b);
    if (!m) return "";
    const w = state.work[m.id],
      stage = !w?.read
        ? "Đọc / nghe truyện"
        : w.quiz !== m.quiz.correct
          ? "Giải câu đố"
          : "Luyện nói · " +
            w.turns.filter((t) => t.confirmed).length +
            "/3 bản thu";
    return `<section class="story-resume-card"><div><span>CHUYẾN ĐI CỦA CON ĐANG CHỜ</span><h2>${e(m.title[1])}</h2><p>${e(b.title[0])} · ${e(stage)}</p></div><button class="story-primary" data-action="story-resume" data-book="${b.id}" data-mission="${m.id}">Tiếp tục nhiệm vụ</button></section>`;
  }
  const fairyJourney = [
    "rose-castle", "secret-garden", "goldilocks-garden", "cinderella",
    "snow-white", "rapunzel", "sleeping-beauty", "elsa-palace",
    "pocahontas-river", "princess-home", "bong-castle",
  ];
  function nextFairyBook(current) {
    if (current?.realm !== "fairy") return null;
    const index = fairyJourney.indexOf(current.id);
    return index >= 0 ? storyBooks.find((candidate) => candidate.id === fairyJourney[index + 1]) || null : null;
  }
  function fairyTrailHTML() {
    const order = fairyJourney.map((id, i) => {
      const stop = storyBook(id);
      if (!stop) return "";
      const done = stop.missions.filter((m) => state.completed.includes(m.id)).length;
      const previous = i ? storyBook(fairyJourney[i - 1]) : null;
      const unlocked = !previous || previous.missions.every((m) => state.completed.includes(m.id));
      return { stop, i, done, unlocked };
    }).filter(Boolean);
    const rows = [order.slice(0, 4), order.slice(4, 8).reverse(), order.slice(8)];
    const nodes = rows.map((row, rowIndex) => `<div class="fairy-map-row row-${rowIndex + 1}">${row.map(({ stop, i, done, unlocked }) => {
      const npc = npcId(stop.missions[0]?.npc || "belle");
      const stateClass = done === stop.missions.length ? "complete" : done ? "started" : "";
      return `<button data-action="story-book" data-book="${stop.id}" class="fairy-world-stop ${stateClass} ${unlocked ? "unlocked" : "locked"}" ${unlocked ? "" : "disabled"} aria-label="Chặng ${i + 1}: ${e(stop.title[1])}, ${unlocked ? `${done} trên ${stop.missions.length} nhiệm vụ` : "hoàn thành chặng trước để mở"}"><span class="fairy-stop-art">${bookCover(stop, "fairy-stop-landscape")}<span class="fairy-stop-avatar">${storyCompanionArt(npc)}</span><i>${String(i + 1).padStart(2, "0")}</i></span><b lang="en">${e(stop.title[0])}</b><strong>${e(stop.title[1])}</strong><small>${!unlocked ? "🔒 Mẹ sẽ mở sau chặng trước" : done === stop.missions.length ? "✓ Đã khám phá" : done ? `${done}/${stop.missions.length} nhiệm vụ` : "✨ Chạm để bắt đầu"}</small></button>`;
    }).join("")}</div>`).join("");
    return `<section class="fairy-kingdom-map"><header><div><span class="story-eyebrow">BÔNG’S FAIRY TALE WORLD</span><h2>Vương quốc cổ tích của Bông</h2><p>Đi theo con đường sáng qua lâu đài, khu rừng và những miền truyện. Mỗi chặng mở ra sau khi Bông khám phá chặng trước.</p></div><div class="fairy-map-guide"><div class="story-family-art">${motherMapFamily()}</div><span><b>Mẹ Hiền & các con</b><small>Mẹ đi cùng Bông và Sữa</small></span><button class="story-family-photo-button" data-action="family-photo-open" aria-label="Thêm hoặc đổi ảnh gia đình">📷</button></div></header><div class="fairy-map-route" aria-label="Bản đồ các truyện cổ tích">${nodes}</div><footer><span>🧭 Chạm vào địa điểm đang sáng để vào truyện</span><span>🔒 Những miền tiếp theo sẽ mở dần</span></footer></section>`;
  }
  function motherMapFamily() {
    if (ctx.familyPhotos && ["mom", "bong", "sua"].some((id) => ctx.familyPhotos.get(id))) return `<div class="story-family-stickers">${ctx.familyPhotos.sticker("mom", "story-mother-sticker", "Mẹ Hiền")}${ctx.familyPhotos.sticker("bong", "story-child-sticker", "Bông")}${ctx.familyPhotos.sticker("sua", "story-child-sticker", "Sữa")}</div>`;
    return motherGuideArt();
  }
  function motherGuideArt() {
    if (ctx.familyPhotos?.get("mom")) return ctx.familyPhotos.sticker("mom", "story-mother-sticker", "Mẹ Hiền");
    return `<svg viewBox="0 0 100 112" role="img" aria-label="Hình minh họa Mẹ Hiền"><defs><linearGradient id="momDress" x2="0" y2="1"><stop stop-color="#f8d9a9"/><stop offset="1" stop-color="#c88a82"/></linearGradient><linearGradient id="momHair" x2="0" y2="1"><stop stop-color="#78504a"/><stop offset="1" stop-color="#503b46"/></linearGradient></defs><ellipse cx="50" cy="105" rx="31" ry="5" fill="#5b47742b"/><path d="M17 51q-4-40 32-43 39-2 37 48l-10 29H22Z" fill="url(#momHair)"/><ellipse cx="50" cy="48" rx="25" ry="30" fill="#f7d6bf"/><path d="M25 41q8-34 33-29 22 5 25 28-18-8-30-21-8 16-28 22" fill="url(#momHair)"/><path d="M17 107q2-35 14-41l19-5 20 5q13 8 14 41Z" fill="url(#momDress)" stroke="#bd7f7a" stroke-width="2"/><path d="m43 63 7 12 8-12" fill="#fff9ef"/><circle cx="40" cy="52" r="2.3" fill="#513b45"/><circle cx="60" cy="52" r="2.3" fill="#513b45"/><path d="M43 63q7 7 14 0" fill="none" stroke="#b45d68" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="58" r="4" fill="#f2a49d" opacity=".65"/><circle cx="68" cy="58" r="4" fill="#f2a49d" opacity=".65"/><path d="m26 34-7 27q-5 13 8 17l5-24m40-21 8 26q4 13-9 18l-5-25" fill="url(#momHair)"/></svg>`;
  }
  document.addEventListener("familyphotoschange", () => {
    document.querySelectorAll(".story-family-art").forEach((node) => { node.innerHTML = motherMapFamily(); });
    document.querySelectorAll(".mother-guide-portrait").forEach((node) => { node.innerHTML = motherGuideArt(); });
  });
  function motherGuideHTML() {
    if (book?.realm !== "fairy") return "";
    const notes = {
      read: "Mẹ đọc cùng con nhé. Nhìn hình trước, rồi nghe một câu ngắn. Con có thể chạm từ mới để nghe lại.",
      quiz: "Mẹ cùng con tìm đáp án trong tranh và câu chuyện. Mình chọn một câu thôi; nếu chưa đúng, mẹ sẽ cùng con thử lại.",
      decision: "Mẹ hỏi con nghĩ gì. Không cần trả lời nhanh; mình cùng xem lựa chọn nào tử tế và an toàn.",
      unlocked: "Con đã mở được chặng mới! Mẹ sẽ đọc yêu cầu trước, rồi mình cùng làm từng bước.",
      speak: "Mẹ đọc mẫu trước nhé. Con có thể nói một từ hoặc một câu ngắn; mình tập từng lượt, không cần vội.",
    };
    const voiceScripts = {
      read: `${e(state.profile.name)} ơi, mình cùng nhìn tranh nhé. Con tìm một hình con thích, rồi mẹ đọc truyện cho con nghe.`,
      quiz: `Mình cùng tìm câu trả lời trong tranh nhé. Mẹ đọc từng lựa chọn. Con chọn điều con nhìn thấy. Nếu chưa đúng, mình thử lại cùng nhau.`,
      decision: `Con nghĩ xem bạn nào cần giúp nhé. Mình chọn cách tử tế và an toàn. Con có thể nói lý do của con.`,
      unlocked: `Con vừa mở một chặng mới! Mình nhìn bản đồ, tìm nơi đang sáng rồi cùng khám phá nhé.`,
      speak: `Mẹ đọc mẫu trước nhé. Con nói theo một từ hoặc một câu ngắn cũng được. Mình tập từng lượt, không cần vội.`,
    };
    const key = motherGuideKey();
    const recording = motherRecorder?.state === "recording";
    return `<aside class="mother-guide-card"><div class="mother-guide-portrait">${motherGuideArt()}</div><div class="mother-guide-copy"><span class="story-eyebrow">MẸ HIỀN · MẸ CỦA BÔNG</span><b>${phase === "read" ? "Mẹ cùng con đọc truyện" : phase === "quiz" ? "Mẹ gợi ý từng bước" : phase === "speak" ? "Mẹ cùng con luyện nói" : "Mẹ đi cùng con"}</b><p>${notes[phase] || notes.read}</p><details class="mother-guide-script"><summary>Lời mẹ có thể thu</summary><p>${voiceScripts[phase] || voiceScripts.read}</p></details><small id="mother-guide-status" role="status">${recording ? "Đang ghi giọng mẹ…" : "Giọng mẹ được lưu riêng trên thiết bị này."}</small><div class="mother-guide-actions"><button class="story-primary" data-action="story-mother-record" ${recording ? "disabled" : ""}>🎙 ${recording ? "Đang thu giọng mẹ" : "Mẹ thu lời nhắc"}</button><button class="story-secondary" data-action="story-mother-stop" ${recording ? "" : "disabled"}>■ Dừng & lưu</button><audio id="mother-guide-audio" controls aria-label="Nghe lời hướng dẫn của Mẹ Hiền" hidden></audio><button class="story-secondary" data-action="story-mother-play" ${motherClipKey === key ? "" : "disabled"}>▶ Nghe giọng mẹ</button></div></div></aside>`;
  }
  function motherGuideKey() {
    return mission ? `parent-guide/fairy/${phase}/audio` : "";
  }
  async function loadMotherGuideAudio() {
    const audio = $("#mother-guide-audio");
    const blob = await store.get(motherGuideKey());
    if (!audio || !blob?.size) return;
    if (motherClipURL) URL.revokeObjectURL(motherClipURL);
    motherClipURL = URL.createObjectURL(blob);
    motherClipKey = motherGuideKey();
    audio.src = motherClipURL;
    audio.hidden = false;
    $('[data-action="story-mother-play"]')?.removeAttribute("disabled");
  }
  async function recordMotherGuide() {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      ctx.toast("Trình duyệt này chưa hỗ trợ ghi âm. Mẹ thử Chrome hoặc Safari nhé.");
      return;
    }
    try {
      motherStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      motherChunks = [];
      motherRecorder = new MediaRecorder(motherStream);
      motherRecorder.ondataavailable = (event) => { if (event.data?.size) motherChunks.push(event.data); };
      motherRecorder.onerror = () => { ctx.toast("Chưa ghi được âm thanh. Mẹ kiểm tra quyền dùng micro nhé."); };
      motherRecorder.onstop = async () => {
        const type = motherRecorder?.mimeType || motherChunks[0]?.type || "audio/webm";
        const blob = new Blob(motherChunks, { type });
        const key = motherGuideKey();
        const saved = await store.put(key, blob);
        motherStream?.getTracks().forEach((track) => track.stop());
        motherStream = null;
        motherRecorder = null;
        motherChunks = [];
        ctx.toast(saved ? "Đã lưu lời hướng dẫn bằng giọng Mẹ Hiền trên thiết bị này." : "Đã thu xong, nhưng trình duyệt không lưu được. Mẹ có thể thử lại.");
        showMission();
      };
      motherRecorder.start();
      showMission();
      ctx.toast("Mẹ bắt đầu nói lời nhắn cho bước này nhé.");
    } catch (error) {
      motherStream?.getTracks().forEach((track) => track.stop());
      motherStream = null;
      motherRecorder = null;
      ctx.toast(error?.name === "NotAllowedError" ? "Mẹ cho phép dùng micro để ghi giọng nhé." : "Không mở được micro. Mẹ thử lại khi thiết bị sẵn sàng nhé.");
    }
  }
  function map() {
    const count = book.missions.filter((m) =>
        state.completed.includes(m.id),
      ).length,
      next = nextMission(book),
      nextBook = count === book.missions.length ? nextFairyBook(book) : null,
      points = storyPoints(book);
    return `<section class="story-map-layout ${state.ui.expanded ? "expanded" : ""}"><div class="story-scene"><div class="story-scene-title"><button data-action="story-realm-menu">Chọn hành trình</button><div><b lang="en">${e(book.title[0])}</b><span>${e(book.title[1])} · ${count}/${book.missions.length} công trình</span></div><button class="story-map-read" data-action="story-open-book" data-book="${book.id}">📖 Đọc truyện</button><button class="story-map-expand" data-action="story-map-expand" aria-pressed="${state.ui.expanded}">${state.ui.expanded ? "Thu gọn bản đồ" : "Mở rộng bản đồ"}</button></div>${castStrip()}<div id="story-map" class="story-map" tabindex="0" role="region" aria-label="Bản đồ khám phá. Bấm mặt đất hoặc dùng phím mũi tên để đi. Bấm công trình để đến gặp nhân vật."><div class="story-map-board">${storyMapArt(book, state.completed, state.home)}<div class="story-hotspots">${book.missions
      .map((m, i) => {
        const status = storyStatus(state, m.id),
          p = points[i];
        return `<button class="story-place ${status}" data-action="story-place" data-mission="${m.id}" style="left:${p[0]}%;top:${p[1]}%" aria-label="${e(m.title[1])}: ${status === "locked" ? "Hoàn thành chặng trước" : status === "complete" ? "Đã xây, vào thăm" : "Nhiệm vụ mới"}"><span>${m.locationIcon ? `<i class="story-place-icon" aria-hidden="true">${e(m.locationIcon)}</i>` : ""}${book.freeOrder ? storyLifePortrait(m) : status === "available" ? storyCompanionArt(npcId(m.npc)) : status === "complete" ? "✦" : "◇"}</span><b lang="en">${e(m.build[0])}</b><small>${status === "complete" ? "Đã xây · vào thăm" : status === "available" ? (state.work[m.id]?.quiz === m.quiz.correct ? "Đã mở · luyện nói" : "🗝 Trả lời để mở") : "Chặng " + (i + 1)}</small></button>`;
      })
      .join(
        "",
      )}<div class="story-actors ${position.x<35?'companions-right':''}" id="story-actors" style="left:${position.x}%;top:${position.y}%"><div class="story-followers">${state.team.map((id) => `<div title="${e(companionName(state, id))}">${storyCompanionArt(id, state.customCompanions)}<small>${e(companionName(state, id))}</small></div>`).join("")}</div><div class="story-player">${playerAvatar()}<b>${e(state.profile.name)}</b></div></div></div></div></div><div class="story-touch-pad" aria-label="Nút di chuyển"><button data-action="story-walk" data-x="0" data-y="-5" aria-label="Đi lên">▲</button><button data-action="story-walk" data-x="-5" data-y="0" aria-label="Đi trái">◀</button><button data-action="story-walk" data-x="0" data-y="5" aria-label="Đi xuống">▼</button><button data-action="story-walk" data-x="5" data-y="0" aria-label="Đi phải">▶</button></div><button id="story-interact" class="story-interact" data-action="story-interact">E · Gặp nhân vật</button><div class="story-map-hint"><span>Bấm đường để đi · Mũi tên / W A S D · Chọn ngôi nhà để gặp bạn</span><div class="story-map-tools"><button data-action="story-map-zoom">Phóng to · ${state.ui.zoom}×</button><button data-action="story-map-overview">Toàn cảnh</button></div><button data-action="story-team">${state.team.length} bạn chạy cùng</button></div></div><aside class="story-mission-card">${book.id === "bong-castle" ? `<div class="story-castle-mini"><b>LÂU ĐÀI CỦA CON · ${count}/6 PHẦN</b>${storyCastleArt(state.completed, state.home)}</div>` : bookCover(book, "story-mission-cover")}<span class="story-eyebrow">${next ? "NHIỆM VỤ TIẾP THEO" : "MỘT CÂU CHUYỆN ĐÃ HOÀN THÀNH"}</span><h2>${e(next?.title[1] || "Thế giới của con đã bừng sáng!")}</h2><p lang="en">${e(next?.title[0] || "Your story world is complete.")}</p><p>${e(next?.npc || book.cast)}</p><div class="story-mission-steps"><span><b>1</b> Nghe truyện EN / VI</span><span><b>2</b> Trả lời đúng để mở nhiệm vụ</span><span><b>3</b> Thu 3 câu trả lời</span><span><b>✦</b> Xây công trình & nhận xu</span></div><button class="story-primary" data-action="${next ? "story-place" : "story-journal"}" ${next ? `data-mission="${next.id}"` : ""}>${next ? "Đến gặp " + e(next.npc) : "Mở nhật ký của con"}</button>${nextBook ? `<button class="fairy-next-portal" data-action="story-journey-next" data-book="${nextBook.id}">✨ Qua cổng truyện · ${e(nextBook.title[1])}</button>` : ""}<button class="story-secondary" data-action="story-wardrobe">Trang trí nhân vật</button>${book.realm === "bong" ? '<button class="story-primary" data-action="story-spelling">⌨ Gõ từ & nhớ lâu</button>' : ""}${["princess-home", "bong-castle"].includes(book.id) ? '<button data-action="story-house">Xây & phối màu nhà / lâu đài</button>' : ""}${book.freeOrder ? `<label class="story-person-picker">Con muốn gặp ai?<select id="story-person-choice">${book.missions.map((m) => `<option value="${m.id}">${e(m.npc)}</option>`).join("")}</select><button data-action="story-person-go">Đến phỏng vấn</button></label>` : ""}<p class="story-small">Mỗi công trình có câu hỏi riêng. Nhiệm vụ đã xong được lưu để xem lại truyện và nghe giọng con.</p></aside></section>`;
  }
  function castStrip() {
    const ids =
      state.realm === "doraemon"
        ? ["doraemon", "nobita", "shizuka", "gian", "suneo"]
        : state.realm === "lives"
          ? ["atlas"]
          : state.realm === "bong"
            ? [...new Set(book?.missions.flatMap((m) => m.cast || [npcId(m.npc)]) || ["thinh"])]
            : book
              ? [...new Set(book.missions.map((m) => npcId(m.npc)))]
              : [
                  "belle",
                  "beast",
                  "cinderella",
                  "rapunzel",
                  "elsa",
                  "anna",
                  "ariel",
                  "jasmine",
                  "mulan",
                  "tiana",
                  "snow-white",
                  "pocahontas",
                  "merida",
                  "moana",
                  "olaf",
                  "mrs-potts",
                  "cogsworth",
                ];
    return `<nav class="story-cast-strip" aria-label="Các bạn trong thế giới"><span>MEET YOUR FRIENDS<br>Gặp và trò chuyện</span>${ids
      .map((id) => {
        const c = storyCompanions.find((x) => x.id === id);
        return c
          ? `<button data-action="story-meet-cast" data-buddy="${id}" aria-label="${e(c.name)}">${storyCompanionArt(id)}<b>${e(c.name.split(" · ")[0])}</b></button>`
          : "";
      })
      .join(
        "",
      )}${state.realm === "bong" ? '<button class="story-spelling-entrance" data-action="story-spelling"><strong>⌨</strong><b>Gõ từ & nhớ lâu</b></button>' : ""}</nav>`;
  }
  function castGreeting(c) {
    if(storyLevel(state.learning)==='a1'){
      const name=c.name.split('·')[0].trim(),things={doraemon:['Let us see a dinosaur!','Mình cùng xem khủng long nhé!'],nobita:['Can you help me?','Bạn giúp mình nhé?'],shizuka:['Let us read a book.','Mình cùng đọc sách nhé.'],gian:['We can help our friends.','Mình có thể giúp các bạn.'],suneo:['Look at my picture!','Nhìn bức tranh của mình này!'],belle:['I like books. Do you?','Mình thích sách. Bạn cũng thích chứ?'],elsa:['Look at the snow!','Nhìn tuyết này!']};
      const line=things[c.id]||['Let us read and play.','Mình cùng đọc và chơi nhé.'];
      return [`Hi! I am ${name}. ${line[0]}`,`Chào bạn! Mình là ${name}. ${line[1]}`];
    }
    const lines = {
      doraemon: [
        "Our team is ready! Shall we investigate a dinosaur clue, visit the ocean or explore space?",
        "Đội sẵn sàng rồi! Mình tìm dấu khủng long, thăm biển hay khám phá vũ trụ nhé?",
      ],
      nobita: [
        "I have a question about our adventure. Could we look for clues together instead of guessing?",
        "Mình có câu hỏi về chuyến đi. Mình cùng tìm dấu hiệu thay vì đoán nhé?",
      ],
      shizuka: [
        "Let us notice a small detail and explain it clearly. What would you like to discover today?",
        "Mình để ý chi tiết nhỏ rồi giải thích rõ nhé. Hôm nay bạn muốn khám phá gì?",
      ],
      gian: [
        "I can help carry our pretend supplies. Which job would you like to choose for our team?",
        "Mình giúp mang đồ thám hiểm giả được. Bạn muốn chọn việc nào cho đội?",
      ],
      suneo: [
        "I want to make an adventure display. Could you tell our friends one thing we learned?",
        "Mình muốn làm góc trưng bày chuyến đi. Bạn kể các bạn một điều đã học nhé?",
      ],
      bunny: [
        "Choose a place in our town. We can listen, type a word and make a little story of our own.",
        "Chọn một nơi trong thị trấn nhé. Mình nghe, gõ từ rồi tự tạo truyện nhỏ.",
      ],
      atlas: [
        "A life story is a place to ask questions. Read in English and Vietnamese, then check what you understood.",
        "Tiểu sử là nơi đặt câu hỏi. Con đọc Anh–Việt rồi kiểm tra điều mình hiểu nhé.",
      ],
    };
    return (
      lines[c.id] || [
        "Welcome to our story, " +
          state.profile.name +
          "! Bring your own idea and help our team build a welcoming place.",
        "Chào " +
          state.profile.name +
          " đến truyện! Con mang ý riêng và giúp đội xây nơi thân thiện nhé.",
      ]
    );
  }
  function meetCast(id) {
    const c = storyCompanions.find((c) => c.id === id);
    if (!c || c.realm !== state.realm) return;
    closePanel();
    const target =
      book || storyBook(storyRealms.find((r) => r.id === state.realm)?.book);
    layer(
      "Trò chuyện cùng " + c.name,
      `<div class="story-cast-meet"><div>${storyCompanionArt(id)}</div><section><span class="story-eyebrow">LỜI CHÀO THEO KỊCH BẢN · ENGLISH / TIẾNG VIỆT</span><h3>${e(c.name)}</h3>${pair(castGreeting(c))}<button data-action="story-cast-voice" data-buddy="${id}">♫ Nghe lời chào English</button>${state.realm === "bong" ? '<button class="story-primary" data-action="story-spelling">Cùng gõ từ ở thị trấn</button>' : `<button class="story-primary" data-action="story-book" data-book="${target.id}">Khám phá nhiệm vụ của thế giới</button>`}<button data-action="story-team">Mời bạn chạy cùng & đặt tên</button></section></div>`,
      "story-cast-panel",
    );
  }
  async function playNarration(id, lang = "en") {
    const level=activeStoryLevel(),mission=missionForLevel(storyMission(id),level),language=lang === "vi" ? "vi" : "en",
      a = missionAudio(mission,language),
      audio = $("#story-narration");
    if(!a){window.speechSynthesis?.cancel();voice(missionNarration(mission,language),language);return}
    if (!audio) return;
    ctx.music.hold("Nhạc tạm nghỉ để Bông nghe truyện MP3.");
    window.speechSynthesis?.cancel();
    audio.pause();
    audio.src = a.src;
    audio.setAttribute(
      "aria-label",
      lang === "vi" ? "Truyện tiếng Việt" : "Story in English",
    );
    try {
      await audio.play();
    } catch {
      ctx.toast("Con bấm nút phát trên thanh MP3 để nghe nhé.");
    }
  }
  function openSpelling(sceneId) {
    closePanel();
    const scene =
      spellingScenes.find((s) => s.id === sceneId) ||
      spellingScenes.find((s) =>
        s.words.some((w) => !state.learning.spelling[w.id]?.mastered),
      ) ||
      spellingScenes[0];
    const index = Math.max(
      0,
      scene.words.findIndex((w) => !state.learning.spelling[w.id]?.mastered),
    );
    spellChoice = {
      scene: scene.id,
      index,
      typed: state.learning.spelling[scene.words[index].id]?.answerDraft || "",
      hint: false,
      result: null,
    };
    showSpelling();
  }
  function showSpelling() {
    layer(
      "Bông’s Spelling Town · Gõ từ & nhớ lâu",
      renderSpelling(state, spellChoice),
      "story-spelling-panel",
    );
    if ($("#story-spelling-form"))
      $("#story-spelling-form").onsubmit = (event) => {
        event.preventDefault();
        action("story-spelling-check", { dataset: {} });
      };
    if ($("#story-spelling-answer"))
      $("#story-spelling-answer").oninput = (event) => {
        const scene = spellingScenes.find((s) => s.id === spellChoice.scene),
          item = scene.words[spellChoice.index];
        const r = (state.learning.spelling[item.id] ??= {
          attempts: 0,
          mastered: false,
          draft: "",
        });
        r.answerDraft = event.target.value.slice(0, 40);
        persist();
      };
    if ($("#story-spelling-sentence"))
      $("#story-spelling-sentence").oninput = (event) => {
        const scene = spellingScenes.find((s) => s.id === spellChoice.scene),
          item = scene.words[spellChoice.index];
        const r = (state.learning.spelling[item.id] ??= {
          attempts: 0,
          mastered: false,
          draft: "",
        });
        r.draft = event.target.value.slice(0, 350);
        persist();
      };
  }
  async function spellingAction(name, b) {
    const scene = spellingScenes.find((s) => s.id === spellChoice.scene),
      item = scene.words[spellChoice.index];
    if (name === "story-spelling-scene") {
      if (spellingScenes.some((s) => s.id === b.dataset.scene))
        openSpelling(b.dataset.scene);
      return;
    }
    if (name === "story-spelling-check") {
      if (spellChoice.result?.correct) return;
      const typed = $("#story-spelling-answer").value.slice(0, 40),
        result = checkSpelling(item, typed);
      if (!typed.trim()) {
        spellChoice.empty = true;
        showSpelling();
        $("#story-spelling-answer").focus();
        return;
      }
      spellChoice.empty = false;
      spellChoice.typed = typed;
      spellChoice.result = { ...result, typed: normalizeSpelling(typed) };
      const r = (state.learning.spelling[item.id] ??= {
        attempts: 0,
        mastered: false,
        draft: "",
      });
      r.attempts = Math.min(999, r.attempts + 1);
      r.answerDraft = result.correct ? "" : typed;
      if (result.correct) r.mastered = true;
      persist();
      showSpelling();
      if (!result.correct) $("#story-spelling-answer").focus();
      return;
    }
    if (name === "story-spelling-hint") {
      spellChoice.typed = $("#story-spelling-answer").value;
      spellChoice.hint = true;
      showSpelling();
      return;
    }
    if (name === "story-spelling-next" && spellChoice.result?.correct) {
      let next = -1;
      for (let n = 1; n <= 8; n++) {
        const i = (spellChoice.index + n) % 8;
        if (!state.learning.spelling[scene.words[i].id]?.mastered) {
          next = i;
          break;
        }
      }
      if (next < 0) {
        ctx.report?.({
          type: "vocabulary",
          title: scene.vi + " · Đã gõ đúng 8 từ",
          score: 8,
          total: 8,
          key: "story-spelling-" + scene.id,
        });
        ctx.toast(
          "Con đã gõ đúng cả 8 từ ở đây! Con chọn nơi mới hoặc ôn lại nhé.",
        );
        next = (spellChoice.index + 1) % 8;
      }
      spellChoice = {
        ...spellChoice,
        index: next,
        typed: "",
        hint: false,
        result: null,
      };
      showSpelling();
      $("#story-spelling-answer").focus();
      return;
    }
    if (
      name === "story-spelling-context-listen" &&
      spellChoice.result?.correct
    ) {
      const example =
        wordContexts[item.word]?.examples[Number(b.dataset.index)];
      if (example) voice(example[0]);
      return;
    }
    if (name === "story-spelling-read-own" && spellChoice.result?.correct) {
      const text = state.learning.spelling[item.id]?.draft?.trim();
      if (text && text.split(/\s+/).length >= 3) voice(text);
      else ctx.toast("Con viết một câu ít nhất ba từ rồi bấm nghe nhé.");
      return;
    }
    if (name === "story-spelling-listen") {
      const a = storyAudio["spelling-" + item.id + "-en"],
        audio = $("#spelling-audio");
      ctx.music.hold("Nhạc tạm nghỉ để con nghe từ.");
      if (a) {
        audio.src = a.src;
        try {
          await audio.play();
        } catch {
          voice(item.word);
        }
      } else voice(item.word);
    }
  }
  function bindMap() {
    const target = $("#story-map");
    target.onpointerdown = (event) => {
      if (event.target.closest("button") || mission) return;
      const r = target.querySelector(".story-hotspots").getBoundingClientRect();
      move(
        ((event.clientX - r.left) / r.width) * 100,
        ((event.clientY - r.top) / r.height) * 100,
      );
    };
    updateNearby();
    updateCamera();
  }
  function updateCamera() {
    const board = $(".story-map-board");
    if (!board) return;
    const c = storyCameraTransform(position, state.ui.zoom);
    board.style.transform = `translate(${c.x}%,${c.y}%) scale(${c.zoom})`;
    const zoom = $('[data-action="story-map-zoom"]');
    if (zoom) {
      zoom.textContent = "Phóng to · " + String(c.zoom).replace(".", ",") + "×";
      zoom.setAttribute("aria-label", "Phóng bản đồ, hiện " + c.zoom + " lần");
    }
  }
  function move(x, y) {
    position = {
      x: Math.max(7, Math.min(93, x)),
      y: Math.max(16, Math.min(93, y)),
    };
    if (book) {
      state.ui.positions[book.id] = { ...position };
      clearTimeout(mapSave);
      mapSave = setTimeout(persist, 180);
    }
    const actor = $("#story-actors");
    if (!actor) return;
    actor.classList.add("walking");
    actor.classList.toggle("companions-right",position.x<35);
    actor.style.left = position.x + "%";
    actor.style.top = position.y + "%";
    $("#story-map")?.focus();
    clearTimeout(travel);
    travel = setTimeout(() => actor?.classList.remove("walking"), 1000);
    updateNearby();
    updateCamera();
  }
  function updateNearby() {
    if (!book) return;
    const points = storyPoints(book),
      candidate = book.missions
        .map((m, i) => ({
          m,
          d: Math.hypot(
            position.x - points[i][0],
            position.y - points[i][1] - 7,
          ),
        }))
        .filter((x) => storyStatus(state, x.m.id) !== "locked")
        .sort((a, b) => a.d - b.d)[0];
    nearbyId = candidate && candidate.d < 14 ? candidate.m.id : null;
    const button = $("#story-interact");
    if (button) {
      button.disabled = !nearbyId;
      button.textContent = nearbyId
        ? "E · Gặp " + candidate.m.npc
        : "Đi đến nhân vật để trò chuyện";
    }
  }
  function keyboard(event) {
    if (!active || document.querySelector("#modal")?.open) return;
    if (event.key === "Escape") {
      if (reader.active()) reader.close();
      else closePanel();
      return;
    }
    if (
      mission ||
      !$("#story-layer")?.hidden ||
      /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(event.target?.tagName)
    )
      return;
    if (["e", "E"].includes(event.key) && nearbyId) {
      event.preventDefault();
      openMission(nearbyId);
      return;
    }
    const delta = {
      ArrowUp: [0, -5],
      w: [0, -5],
      W: [0, -5],
      ArrowDown: [0, 5],
      s: [0, 5],
      S: [0, 5],
      ArrowLeft: [-5, 0],
      a: [-5, 0],
      A: [-5, 0],
      ArrowRight: [5, 0],
      d: [5, 0],
      D: [5, 0],
    }[event.key];
    if (delta) {
      event.preventDefault();
      move(position.x + delta[0], position.y + delta[1]);
    }
  }
  function layer(title, html, cls = "") {
    const root = $("#story-layer");
    root.hidden = false;
    root.classList.toggle("is-dialogue", cls.includes("story-task-panel"));
    root.innerHTML = `<section class="story-panel ${cls}" role="dialog" aria-modal="true" aria-label="${e(title)}" tabindex="-1"><header class="story-panel-header"><div><span>BÔNG’S STORYVERSE</span><h2>${e(title)}</h2></div><button data-action="story-close" aria-label="Đóng cửa sổ">Đóng ✕</button></header>${html}</section>`;
    root.querySelector(".story-panel").focus();
    root.querySelector(".story-panel").onkeydown = (event) => {
      if (event.key !== "Tab") return;
      const nodes = [
        ...root.querySelectorAll(
          'button,a[href],input,textarea,select,[tabindex="0"]',
        ),
      ].filter(
        (n) =>
          !n.disabled &&
          !n.hidden &&
          (!n.closest("details") ||
            n.closest("details").open ||
            n.tagName === "SUMMARY"),
      );
      const first = nodes[0],
        last = nodes.at(-1);
      if (event.shiftKey && event.target === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && event.target === last) {
        event.preventDefault();
        first?.focus();
      }
    };
  }
  function revoke() {
    document.querySelectorAll("#story-layer audio").forEach((a) => a.pause());
    if (clipURL) {
      URL.revokeObjectURL(clipURL);
      clipURL = null;
    }
    for (const url of urls) URL.revokeObjectURL(url);
    urls = [];
  }
  function cancelMedia() {
    view++;
    captions.cancel();
    autoUse = false;
    pending = false;
    clearInterval(clock);
    clearTimeout(limit);
    if (recorder?.state === "recording") recorder.stop();
    stream?.getTracks().forEach((t) => t.stop());
    stream = null;
    recorder = null;
    audioContext?.close?.().catch?.(() => {});
    audioContext = null;
    analyser = null;
    aiRequest?.abort();
    aiRequest = null;
    aiBusy = false;
    window.speechSynthesis?.cancel();
    revoke();
  }
  function closePanel() {
    if (!active) return;
    clearTimeout(travel);$("#story-actors")?.classList.remove("walking");
    reader.leave();
    pictures.leave();
    cancelMedia();
    mission = null;
    spellChoice = null;
    dialogueReply = null;
    autoUse = false;
    notice = "";
    transcript = "";
    feedback = null;
    const root = $("#story-layer");
    root?.querySelectorAll("audio").forEach((a) => a.pause());
    if (root) {
      root.hidden = true;
      root.innerHTML = "";
    }
    $("#story-map")?.focus();
  }
  function openMission(id) {
    const m = storyMission(id);
    if (!m || missionBook(id)?.id !== book?.id) return;
    if (storyStatus(state, id) === "locked") {
      ctx.toast("Con xây công trình trước để mở chặng này nhé.");
      return;
    }
    if (storyStatus(state, id) === "complete") {
      visit(m);
      return;
    }
    cancelMedia();
    mission = missionForLevel(m,activeStoryLevel());
    lifeLineIndex = -1;
    state.ui.activeMission = m.id;
    lifeTab = state.learning.reading[id]?.tab || "story";
    readingQuestion = state.learning.reading[id]?.question || 0;
    const w = storyWork(state, id);
    const first = w.turns.findIndex((t) => !t.confirmed);
    if (first >= 0) w.turn = first;
    dialogueReply = null;
    autoUse = false;
    phase =
      !w.read || (m.reading && readingScore(state, m) !== 3)
        ? "read"
        : w.quiz !== m.quiz.correct
          ? "quiz"
          : !decisionsComplete(m)
            ? "decision"
            : "speak";
    notice = "";
    transcript = "";
    feedback = null;
    persist();
    showMission();
  }
  function voice(text, lang = "en") {
    const synth = window.speechSynthesis;
    if (!synth || !window.SpeechSynthesisUtterance) {
      ctx.toast("Thiết bị chưa có giọng đọc. Con vẫn xem được lời tiếng Anh và tiếng Việt nhé.");
      return;
    }
    ctx.music.hold("Nhạc tạm nghỉ để Bông nghe truyện rõ hơn.");
    synth.cancel();
    const u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = lang === "vi" ? "vi-VN" : "en-GB";
    u.rate = lang === "vi" ? 0.9 : 0.78;
    const chooseVoice = () => synth.getVoices?.().find((v) => v.lang.toLowerCase().startsWith(lang)) || null;
    u.voice = chooseVoice();
    u.onerror = () => ctx.toast("Âm thanh chưa phát được. Chạm nút nghe thêm lần nữa nhé.");
    u.onend = () => { if (synth.paused) synth.resume(); };
    synth.speak(u);
    if (synth.paused) synth.resume();
    // Some mobile browsers expose their voices only after the first request.
    if (!u.voice && !synth.getVoices?.().length) {
      setTimeout(() => {
        if (synth.speaking || synth.pending) return;
        const retry = new window.SpeechSynthesisUtterance(String(text));
        retry.lang = u.lang; retry.rate = u.rate; retry.voice = chooseVoice();
        retry.onerror = u.onerror; synth.speak(retry); synth.resume?.();
      }, 180);
    }
  }
  function showMission() {
    if (!mission) return;
    revoke();
    if (motherClipURL) URL.revokeObjectURL(motherClipURL);
    motherClipURL = null;
    motherClipKey = "";
    const w = work(),
      index = w.turn,
      t = mission.turns[index],
      r = answer(),
      recording = pending || recorder?.state === "recording",
      ready = w.turns.every((x) => x.confirmed),
      position = book.missions.findIndex((m) => m.id === mission.id) + 1;
    let task = "";
    if (phase === "read")
      task = mission.person
        ? renderLifeLesson(mission, state, lifeTab, readingQuestion, lifeLineIndex) +
          sourceLinks(mission)
        : `<div class="story-task-copy"><button class="story-open-canonical" data-action="story-open-book" data-book="${book.id}">📖 Câu chuyện của ${e(mission.npc)} · mở sách tranh</button><span class="story-eyebrow">TRANG TRUYỆN ${position} · ${e(mission.npc)}</span>${pair(mission.story, "p", "story-narrative")}${mission.openingDialogue ? `<section class="story-opening-dialogue" aria-label="Hội thoại mở đầu">${mission.openingDialogue.map(line => `<p><b>${e(line.speaker === "PLAYER" ? state.profile.name : line.speaker)}</b>${pair(line.line)}</p>`).join("")}</section>` : ""}${storyAudioPanel(mission)}<div class="story-knowledge"><b>MỘT ĐIỀU CON KHÁM PHÁ</b>${pair(mission.fact)}</div>${sourceLinks(mission)}<button class="story-primary" data-action="story-read">Con đã hiểu · Nhận nhiệm vụ</button></div>`;
    else if (phase === "quiz")
      task = `<div class="story-task-copy"><span class="story-eyebrow">GIẢI MÃ ĐỂ BẮT ĐẦU XÂY</span>${pair(mission.quiz.q, "h3")}<div class="story-quiz">${mission.quiz.options.map((o, i) => `<button data-action="story-quiz" data-index="${i}" class="${w.quiz === i ? "chosen" : ""}"><span>${String.fromCharCode(65 + i)}</span><div><b lang="en">${e(o[0])}</b><small>${e(o[1])}</small></div></button>`).join("")}</div><p class="story-status" role="status">${e(notice)}</p><details><summary>Gợi ý từ trang truyện</summary>${pair(mission.fact)}</details><button class="story-secondary" data-action="story-step" data-step="read">Đọc lại truyện</button></div>`;
    else if (phase === "decision")
      task = `<div class="story-task-copy story-decision-copy"><span class="story-eyebrow">CÙNG SUY NGHĨ · CHỌN CÁCH ỨNG XỬ</span><h3>Con sẽ chọn cách nào?</h3><p>Không sao nếu con đổi ý. Đọc tình huống, chọn câu trả lời và xem điều gì có thể xảy ra.</p>${mission.branches.map((branch, j) => { const picked = w.branchAnswers?.[j]; return `<section class="story-decision"><h4>${e(branch[0])}</h4><p>${e(branch[1])}</p><div class="story-quiz">${branch[2].map((o, i) => `<button data-action="story-branch" data-branch="${j}" data-index="${i}" class="${picked === i ? "chosen" : ""}"><span>${String.fromCharCode(65 + i)}</span><div><b>${e(o[0])}</b><small>${e(o[1])}</small></div></button>`).join("")}</div>${Number.isInteger(picked) ? `<p class="story-decision-feedback" role="status">${picked === branch[3] ? "🌟 Lựa chọn này giúp cả nhóm an toàn và công bằng." : "💡 Thử nghĩ xem lựa chọn nào tôn trọng và giúp ích cho mọi người."}</p>` : ""}</section>`; }).join("")}<p class="story-status" role="status">${e(notice)}</p>${decisionsComplete(mission) ? '<button class="story-primary" data-action="story-decision-continue">Tiếp tục trò chuyện & xây</button>' : '<p class="story-small">Chọn một cách cho mỗi tình huống để tiếp tục.</p>'}</div>`;
    else if (phase === "unlocked")
      task = `<div class="story-quest-unlocked"><span class="story-unlock-key">🗝</span><span class="story-eyebrow">QUESTION SOLVED · CÂU TRẢ LỜI ĐÚNG</span>${pair(["A new building quest is unlocked!", "Con đã mở nhiệm vụ xây dựng mới!"], "h2")}${pair(mission.build, "h3")}<p>Giờ con trò chuyện 3 lượt cùng ${e(mission.npc)}. Xong nhiệm vụ, công trình mới xuất hiện và con nhận 60 xu.</p><button class="story-primary" data-action="story-accept-quest">Nhận nhiệm vụ · Bắt đầu nói</button></div>`;
    else
      task = `<div class="story-speaking"><nav class="story-turns" aria-label="Ba lượt luyện nói">${mission.turns.map((_, i) => `<button data-action="story-turn" data-index="${i}" aria-pressed="${index === i}" ${recording || (i > 0 && !w.turns.slice(0, i).every((t) => t.confirmed)) ? "disabled" : ""}>${w.turns[i].confirmed ? "✓ " : ""}Lượt ${i + 1}</button>`).join("")}</nav><div class="story-speaking-prompt">${pair(t.prompt, "h3")}<button data-action="story-listen" data-kind="prompt" data-lang="en" ${recording ? "disabled" : ""}>♫ Nghe câu hỏi</button></div><details open class="story-model"><summary>Gợi ý câu nói · English / Tiếng Việt</summary><span>MẪU THAM KHẢO · CON CÓ THỂ THAY Ý RIÊNG</span>${pair(t.model)}<button data-action="story-listen" data-kind="model" data-lang="en" ${recording ? "disabled" : ""}>♫ Nghe mẫu để tập nói</button></details><details class="story-own-script"><summary>Con muốn sửa mẫu thành lời riêng?</summary><label class="story-script-label" for="story-script">Con tập nói theo mẫu, hoặc sửa thành lời của mình</label><textarea id="story-script" rows="2" maxlength="2800" ${recording ? "disabled" : ""}>${e(turnScript(r,index))}</textarea></details><div class="story-record-controls"><button class="story-primary" data-action="story-record" ${recording ? "disabled" : ""}>${r.clip ? "🎙 Thu lại câu này" : "🎙 Bắt đầu ghi âm"}</button><button class="story-stop" data-action="story-stop" ${recorder?.state === "recording" ? "" : "disabled"}>■ Dừng thu</button><span id="story-record-clock">${recorder?.state === "recording" ? "Đang thu" : mission.level==='a1'?"Một câu ngắn · tối đa 2 phút":"3–120 giây / lượt"}</span></div><p class="story-status ${recording ? "is-recording" : ""}" id="story-status" role="status">${e(notice || "Nghe mẫu, ghi âm, rồi nghe hết bản thu để chốt lượt nói.")}</p><div id="story-clip"></div><div class="story-speaking-footer"><span>${w.turns.filter((a) => a.confirmed).length}/3 bản thu đã chốt</span>${ready ? '<button class="story-primary" data-action="story-claim">✦ Xây công trình & nhận 60 xu</button>' : '<button class="story-secondary" id="story-confirm" data-action="story-use-clip" ' + (r.clip && !recording ? "" : "disabled") + ">" + (r.heard ? "Dùng bản thu này" : "▶ Nghe & dùng bản thu") + "</button>"}</div>${freeSpeechHTML(r,recording)}<details class="story-ai"><summary>Góp ý AI nâng cao · tùy chọn API của mẹ</summary><p>Con có thể hoàn thành nhiệm vụ bằng bản thu trên thiết bị. Chỉ bấm gửi AI khi mẹ muốn dùng API có phí riêng.</p><button data-action="story-transcribe" ${r.clip && !recording && !aiBusy ? "" : "disabled"}>${aiBusy ? "Đang xử lý…" : "Chuyển bản thu thành chữ"}</button>${transcript ? `<label>Bông và mẹ kiểm tra đúng lời con nói<textarea id="story-transcript" maxlength="4000" rows="3">${e(transcript)}</textarea></label><label><input type="checkbox" id="story-transcript-confirmed"> Bản chữ đúng với lời con nói</label><button data-action="story-assess" ${aiBusy ? "disabled" : ""}>Góp ý từ bản chữ đã kiểm tra</button>` : ""}${feedback ? `<div class="story-feedback"><p>${e(feedback.summary_vi)}</p><p lang="en">${e(feedback.corrected_english)}</p><p>${e(feedback.next_step_vi)}</p><small>Góp ý nội dung bản chữ; không phải điểm phát âm.</small></div>` : ""}</details></div>`;
    if (dialogueReply)
      task =
        `<div class="story-npc-reply reader-compact-reply"><div class="story-reaction-sparkles" aria-hidden="true">✦ ♡ ✧</div><span>${e(mission.npc)} · LƯỢT ${dialogueReply.turn + 1}/3 · CÙNG ĐỘI TRÒ CHUYỆN</span>${pair(dialogueReply.text)}<button data-action="story-listen-reply">♫ Nghe lời đáp</button></div>` +
        task;
    layer(
      mission.title[1],
      `<div class="story-task-layout"><aside class="story-task-scene">${mission.customWorld ? bongLocationArt(mission) : art(book)}<div class="story-npc">${mission.person ? storyLifePortrait(mission) : storyCompanionArt(npcId(mission.npc))}<span>${e(mission.npc)}</span>${mission.person ? `<small class="story-life-born">Born / Sinh: ${mission.person === "newton" ? "1642/1643" : mission.born}</small>${portraitCredit(mission)}` : ""}</div><div class="story-build-tag"><small>CÔNG TRÌNH CON SẼ XÂY</small>${pair(mission.build, "h3")}<span>3 lượt nói mới · +60 xu</span></div></aside><section class="story-task-work">${book.realm === "fairy" ? '<div class="fairy-easy-level">🌱 Mức dễ · Mẹ đọc cùng con</div>' : levelControl("story-level",storyLevel(state.learning),recording)}<nav class="story-phase-nav"><button data-action="story-task-step" data-phase="read" aria-pressed="${phase === "read" && lifeTab !== "test"}">📖 Đọc truyện</button><button data-action="story-task-step" data-phase="quiz" aria-pressed="${phase === "quiz" || (phase === "read" && lifeTab === "test")}">✦ Hỏi đáp</button><button data-action="story-task-step" data-phase="speak" aria-pressed="${phase === "speak"}" ${!w.read || w.quiz !== mission.quiz.correct || !decisionsComplete(mission) || (mission.reading && readingScore(state, mission) !== 3) ? "disabled" : ""}>🎙 Nói & xây</button><button data-action="story-open-mission-reader">Sách lật · chạm từ</button></nav>${motherGuideHTML()}${task}</section></div>`,
      "story-task-panel" +
        (mission.person && phase === "read" ? " life-reading-panel" : ""),
    );
    if (book.realm === "fairy") void loadMotherGuideAudio();
    $("#story-script")?.addEventListener("input", (event) => {
      answer().text = event.target.value;
      answer().confirmed = false;
      persist();
    });
    const freeText=$("#story-live-transcript");
    if(freeText)freeText.oninput=()=>{if(recording)return;answer().transcript=freeText.value.slice(0,4000);persist();$("#story-basic-feedback").innerHTML=speechFeedbackHTML(answer().transcript)};
    if (phase === "speak" && r.clip && !recording) loadClip();
  }
  function turnScript(r,index){
    const base=storyMission(mission.id),models=[base.turns[index].model[0],...['a1','b1'].map(l=>questLevelContent[l]?.[mission.id]?.turns[index]?.model[0])];
    return !r.text||models.includes(r.text)?mission.turns[index].model[0]:r.text;
  }
  function freeSpeechHTML(r,recording){
    const text=recording?liveDraft:r.transcript||'';
    return `<p class="speech-capture-info">${e(speechNotice)}</p><section class="speech-transcript"><label for="story-live-transcript">Lời Bông vừa nói · máy tự nghe</label><textarea id="story-live-transcript" rows="3" maxlength="4000" ${recording?'readonly':''} placeholder="Chữ hiện khi con ghi âm. Nếu cần, con dùng micro tiếng Anh trên bàn phím.">${e(text)}</textarea><p id="story-speech-status" role="status">${e(recording?liveSpeechStatus:'Con được sửa chữ nếu máy nghe nhầm.')}</p><div id="story-basic-feedback">${!recording&&r.clip?speechFeedbackHTML(text):''}</div></section>`;
  }
  function npcId(name) {
    const n = name.toLowerCase();
    const exact = storyCompanions.find(
      (c) => c.name.toLowerCase() === n || c.id === n || n.includes(c.id),
    );
    if (exact) return exact.id;
    return n.includes("elsa")
      ? "elsa"
      : n.includes("anna")
        ? "anna"
        : n.includes("pocahontas")
          ? "pocahontas"
          : n.includes("doraemon")
            ? "doraemon"
            : n.includes("beast")
              ? "beast"
              : n.includes("belle")
                ? "belle"
                : n.includes("nobita")
                  ? "nobita"
                  : n.includes("shizuka")
                    ? "shizuka"
                    : n.includes("gian")
                      ? "gian"
                      : n.includes("suneo")
                        ? "suneo"
                        : n.includes("potts") || n.includes("chip")
                          ? "chip"
                          : n.includes("lumi")
                            ? "lumiere"
                            : n.includes("cinder")
                              ? "cinderella"
                              : n.includes("snow")
                                ? "snow-white"
                                : n.includes("aurora")
                                  ? "aurora"
                                  : n.includes("pascal")
                                    ? "pascal"
                                    : "luna";
  }
  async function loadClip() {
    const epoch = view,
      id = mission?.id,
      i = work().turn,
      key = answer().clip,
      blob = await store.get(key);
    if (epoch !== view || mission?.id !== id || work().turn !== i) return;
    const root = $("#story-clip");
    if (!root) return;
    if (!blob?.size) {
      root.innerHTML =
        '<p class="story-small">Bản thu không còn trên thiết bị này. Con thu lại để chốt nhiệm vụ nhé.</p>';
      answer().confirmed = false;
      answer().heard = false;
      persist();
      $("#story-confirm")?.setAttribute("disabled", "");
      return;
    }
    clipURL = URL.createObjectURL(blob);
    root.innerHTML = `<label>Nghe lại giọng con · ${Math.round(answer().seconds)} giây<audio controls preload="metadata" src="${clipURL}" id="story-playback"></audio></label><a href="${clipURL}" download="Bong-${id}-luot-${i + 1}.${blob.type.includes("mp4") ? "m4a" : blob.type.includes("ogg") ? "ogg" : "webm"}">Lưu bản thu về máy</a><small>${answer().local ? "Đã lưu bản thu ở thiết bị." : "Bản thu đang giữ trong phiên; con tải về để giữ khi đóng trang."}</small>`;
    $("#story-playback").onended = () => {
      if (mission?.id !== id || work().turn !== i) return;
      answer().heard = true;
      persist();
      $("#story-confirm")?.removeAttribute("disabled");
      $("#story-status").textContent =
        "Con đã nghe hết bản thu. Con có thể dùng bản thu hoặc thu lại.";
      const use = $('[data-action="story-use-clip"]');
      if (use) use.textContent = "Dùng bản thu này";
      autoUse = false;
      confirmTurn();
    };
  }
  async function startRecording() {
    if (pending || recorder?.state === "recording" || !mission) return;
    if (storyStatus(state, mission.id) === "complete") return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      notice =
        "Trình duyệt này chưa ghi âm được. Mẹ mở bằng Chrome qua HTTPS và cấp quyền micro. Nhiệm vụ cần bản thu, con vẫn có thể nghe truyện trước.";
      showMission();
      return;
    }
    const epoch = view,
      id = mission.id,
      i = work().turn;
    liveDraft = liveSpeechStatus = '';
    pending = true;
    notice = "Đang xin quyền dùng micro…";
    ctx.music.hold("Nhạc tạm nghỉ để thu đúng giọng con.");
    window.speechSynthesis?.cancel();
    showMission();
    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (epoch !== view || mission?.id !== id) {
        media.getTracks().forEach((t) => t.stop());
        return;
      }
      stream = media;
      voicePeak = 0;
      voiceChecked = false;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      try {
        if (AudioCtx) {
          audioContext = new AudioCtx();
          await audioContext.resume();
          analyser = audioContext.createAnalyser();
          analyser.fftSize = 512;
          audioContext.createMediaStreamSource(media).connect(analyser);
          voiceChecked = true;
        }
      } catch {
        analyser = null;
        voiceChecked = false;
      }
      if (epoch !== view || mission?.id !== id) {
        media.getTracks().forEach((t) => t.stop());
        audioContext?.close?.();
        return;
      }
      let captureError = false;
      const recordContext = audioContext,
        chunks = [],
        current = new window.MediaRecorder(media);
      recorder = current;
      pending = false;
      current.ondataavailable = (event) => {
        if (event.data?.size) chunks.push(event.data);
      };
      current.onstop = async () => {
        if(epoch!==view||mission?.id!==id){media.getTracks().forEach(t=>t.stop());return}
        const capturedSeconds=Math.min(120,(Date.now()-started)/1000);
        pending=true;
        clearInterval(clock);clearTimeout(limit);
        const finishing=captions.finish();
        media.getTracks().forEach((t) => t.stop());
        const recognized=await finishing;
        recordContext?.close?.().catch?.(() => {});
        if (epoch !== view || mission?.id !== id) return;
        clearInterval(clock);
        clearTimeout(limit);
        audioContext = null;
        analyser = null;
        recorder = null;
        stream = null;
        pending = true;
        const seconds = capturedSeconds,
          blob = new Blob(chunks, {
            type: current.mimeType || chunks[0]?.type || "audio/webm",
          });
        if (
          captureError ||
          seconds < storyMinimumSeconds({level:mission.level}) ||
          blob.size < 800 ||
          blob.size > 12 * 1024 * 1024 ||
          (voiceChecked && voicePeak < 0.012)
        ) {
          pending = false;
          notice =
            seconds < storyMinimumSeconds({level:mission.level})
              ? (mission.level==='a1'?"Con thử nói một câu ngắn trọn ý nhé.":"Bản thu hơi ngắn. Con thử nói đủ ý trong ít nhất 3 giây nhé.")
              : "Chưa nhận được tiếng rõ trong bản thu. Mẹ kiểm tra micro rồi con thử lại nhé.";
          showMission();
          return;
        }
        const key = `story-${id}-${i}-${Date.now()}/audio`,
          local = await store.put(key, blob);
        if (epoch !== view || mission?.id !== id) return;
        pending = false;
        const previous = work().turns[i].clip;
        work().turns[i] = {
          ...work().turns[i],
          clip: key,
          level:mission.level,
          transcript: recognized.text,
          speechError: recognized.error,
          seconds,
          bytes: blob.size,
          heard: false,
          confirmed: false,
          local,
          voice: voiceChecked,
          at: Date.now(),
        };
        persist();
        if (previous) store.removeAttempt(previous.split("/")[0]);
        ctx.report?.({
          type: "recording",
          title: mission.title[1] + " · Lượt " + (i + 1),
          seconds,
          key: "recording-" + key,
        });
        notice = "Thu xong! "+(recognized.text?"Đã có bản chữ và góp ý bên dưới. ":"Chưa hiện được chữ; con có thể dùng micro trên bàn phím. ")+"Nghe & dùng bản thu để sang câu tiếp theo.";
        showMission();
      };
      current.onerror = () => {
        captureError = true;
        notice =
          "Micro bị gián đoạn. Con thu lại sau khi kiểm tra quyền micro nhé.";
        if (current.state === "recording") current.stop();
      };
      current.start();
      started = Date.now();
      liveDraft=liveSpeechStatus="";captions.start();
      notice = "● Đang thu. Con có thể nói nhiều câu, tối đa 2 phút.";
      showMission();
      clock = setInterval(() => {
        const target = $("#story-record-clock");
        if (target)
          target.textContent =
            Math.min(120, Math.floor((Date.now() - started) / 1000)) +
            " / 120 giây";
        if (analyser) {
          const data = new Uint8Array(analyser.fftSize);
          analyser.getByteTimeDomainData(data);
          const rms = Math.sqrt(
            data.reduce((n, v) => n + ((v - 128) / 128) ** 2, 0) / data.length,
          );
          voicePeak = Math.max(voicePeak, rms);
        }
      }, 100);
      limit = setTimeout(() => {
        if (current.state === "recording") current.stop();
      }, 120000);
    } catch {
      if (epoch !== view) return;
      pending = false;
      stream?.getTracks().forEach((t) => t.stop());
      stream = null;
      recorder = null;
      audioContext?.close?.().catch?.(() => {});
      audioContext = null;
      notice =
        "Chưa mở được micro. Mẹ cho phép microphone trong Chrome rồi bấm ghi âm lại. Game không tự bỏ qua phần nói.";
      showMission();
    }
  }
  async function claim() {
    if (!mission) return;
    const id = mission.id,
      epoch = view,
      proof = [];
    for (const r of work().turns) {
      const blob = await store.get(r.clip);
      if (epoch !== view || mission?.id !== id) return;
      if (blob?.size === r.bytes) proof.push(r.clip);
    }
    const result = claimStoryMission(state, id, proof);
    if (!result.claimed) {
      notice =
        "Con cần trả lời đúng câu đố và chốt đủ 3 bản thu đã nghe lại. Nếu đổi thiết bị, con cần thu lại các lượt đang làm.";
      showMission();
      return;
    }
    state = result.state;
    const completedVirtue = storyMission(id)?.virtue;
    if (completedVirtue) {
      state.virtueJournal.unshift({ mission: id, name: completedVirtue.name[1], meaning: completedVirtue.meaning[1], at: Date.now() });
      state.virtueJournal = state.virtueJournal.slice(0, 100);
    }
    persist();
    ctx.report?.({
      type: "quest",
      title: mission.title[1],
      unscored: 3,
      coins: 60 + (result.finished ? 100 : 0),
      key: "story-quest-" + id,
    });
    for (const c of result.friends)
      ctx.report?.({
        type: "friend",
        title: "Đồng hành mới: " + c.name,
        key: "story-friend-" + c.id,
      });
    const built = mission;
    mission = null;
    cancelMedia();
    paint();
    layer(
      "Con đã làm thế giới lớn lên!",
      `<div class="story-reward"><div class="story-reward-sparkles">✦ ✧ ✦</div><h3>${e(built.build[1])}</h3><p lang="en">${e(built.build[0])} is ready!</p><div class="story-reward-avatar">${storyAvatar(state)}</div><b>+${result.finished ? 160 : 60} xu · +100 XP</b><p>Con đã hoàn thành 3 bản thu và câu đố của chặng này.</p>${built.virtue ? `<section class="story-virtue-badge"><div aria-hidden="true">🏅</div><span class="story-eyebrow">HUY HIỆU ĐỨC TÍNH ĐÃ NHẬN</span><h4>${e(built.virtue.name[1])}</h4><p>${e(built.virtue.meaning[1])}</p><small>Đã lưu vào Sổ Tay Đức Tính của ${e(state.profile.name)}.</small></section>` : ""}${result.friends.map((c) => `<div class="story-new-friend">${storyCompanionArt(c.id)}<span><b>${e(c.name)} muốn đồng hành!</b><small>Con có thể đặt tên riêng trong Đội của con.</small></span></div>`).join("")}<div class="story-reward-actions"><button class="story-primary" data-action="story-next">${result.finished ? "Chọn một thế giới mới" : "Khám phá chặng tiếp theo"}</button><button class="story-secondary" data-action="story-journal">Mở Sổ Tay Đức Tính</button><button class="story-secondary" data-action="story-team">Gặp & đặt tên cho bạn</button></div><small>Bản thu được ghi nhận là luyện nói; game không tự suy ra điểm phát âm.</small></div>`,
      "story-reward-panel",
    );
  }
  function wardrobe() {
    closePanel();
    const t = storyTotals(state);
    layer(
      "Nhân vật & tủ đồ của con",
      `<div class="story-wardrobe"><aside><div class="story-dress-preview">${storyAvatar(state)}</div><label>Tên nhân vật<input id="story-player-name" maxlength="24" value="${e(state.profile.name)}"></label><button data-action="story-name-player">Lưu tên</button><div class="story-gender"><button data-action="story-gender" data-gender="girl" aria-pressed="${state.profile.gender === "girl"}">Nhân vật gái</button><button data-action="story-gender" data-gender="boy" aria-pressed="${state.profile.gender === "boy"}">Nhân vật trai</button></div><div class="story-avatar-creator"><label>Màu da<select id="story-avatar-skin">${["#ffe1c9", "#e6b594", "#c58f63", "#8b573d"].map((c, i) => `<option value="${c}" ${state.profile.skin === c ? "selected" : ""}>${["Hồng sáng", "Nâu sáng", "Nâu mật ong", "Nâu đậm"][i]}</option>`).join("")}</select></label><label>Màu mắt<select id="story-avatar-eyes">${["#76577d", "#348994", "#4b6742", "#79513d"].map((c, i) => `<option value="${c}" ${state.profile.eyes === c ? "selected" : ""}>${["Tím", "Xanh biển", "Xanh lá", "Nâu"][i]}</option>`).join("")}</select></label><label>Kiểu tóc<select id="story-avatar-hair">${["waves", "braid", "bob", "twintails"].map((c, i) => `<option value="${c}" ${state.profile.hairstyle === c ? "selected" : ""}>${["Tóc gợn sóng", "Tóc tết", "Tóc ngắn", "Hai chùm"][i]}</option>`).join("")}</select></label><button class="story-primary" data-action="story-avatar-save">Lưu tạo hình của con</button><button data-action="story-avatar-reset">Tạo lại diện mạo ban đầu</button><small>Chỉ đổi diện mạo; giữ xu, đồ đã mua và công trình.</small></div><b>✦ ${t.coins} xu trong túi</b><p>Con phối trang phục theo ý thích. Làm nhiệm vụ mới để nhận thêm xu.</p></aside><div class="story-wardrobe-items">${[
        ["outfit", "Trang phục", "Outfits"],
        ["hat", "Mũ & vương miện", "Hats & crowns"],
        ["shoes", "Giày & bốt", "Shoes & boots"],
        ["hair", "Màu tóc", "Hair"],
        ["charm", "Đồ cầm tay & ba lô", "Accessories"],
      ]
        .map(
          ([slot, vi, en]) =>
            `<section><h3>${vi} <small lang="en">${en}</small></h3><div class="story-goods-grid">${storyGoods
              .filter((g) => g.slot === slot)
              .map((g) => {
                const owned = !g.cost || state.purchases.includes(g.id),
                  equipped = state.profile.equipped[slot] === g.id;
                return `<button data-action="story-buy" data-good="${g.id}" class="${equipped ? "equipped" : ""}" ${!owned && g.cost > t.coins ? "disabled" : ""}><span class="story-good-art slot-${slot}">${storyAvatar(state, { item: g })}</span><b>${e(g.vi)}</b><small lang="en">${e(g.en)}</small><em>${equipped ? "✓ Đang dùng" : owned ? "Đã có · Chọn" : g.cost + " xu"}</em></button>`;
              })
              .join("")}</div></section>`,
        )
        .join("")}</div></div>`,
      "story-wardrobe-panel",
    );
  }
  function team() {
    closePanel();
    const friends = realmFriends(state),
      catalogue = allStoryCompanions(state).filter(
        (c) => c.realm === state.realm || c.realm === "all",
      );
    const groupInfo = {
      people: ["Bạn nhỏ", "🧒"],
      animals: ["Thú bạn", "🐾"],
      babies: ["Em bé", "🍼"],
      sea: ["Đại dương", "🌊"],
      fantasy: ["Kỳ ảo vui nhộn", "✨"],
      robots: ["Rô-bốt sáng tạo", "🤖"],
      other: ["Bạn thế giới", "🌟"],
    };
    const groupOf = (c) => {
      if (c.category && groupInfo[c.category]) return c.category;
      if (["girl", "boy", "human"].includes(c.kind)) return "people";
      if (["cat", "fox", "lizard", "mammoth", "beast"].includes(c.kind)) return "animals";
      if (["robot"].includes(c.kind)) return "robots";
      if (["fairy"].includes(c.kind)) return "fantasy";
      return "other";
    };
    const crewCount = catalogue.filter((c) => c.id.startsWith("crew-")).length;
    const squad = state.team
      .map((id) => allStoryCompanions(state).find((c) => c.id === id))
      .filter(Boolean);
    const filters = [["all", "Tất cả", catalogue.length], ...Object.keys(groupInfo)
      .filter((id) => catalogue.some((c) => groupOf(c) === id))
      .map((id) => [id, groupInfo[id][0], catalogue.filter((c) => groupOf(c) === id).length])];
    const squadMarkup = squad.length
      ? squad.map((c, i) =>
          '<article class="story-squad-member"><span class="story-squad-slot">BẠN ' + (i + 1) + '</span><div class="story-squad-avatar">' +
          storyCompanionArt(c.id, state.customCompanions) + '</div><b>' + e(companionName(state, c.id)) +
          '</b><button data-action="story-follow" data-buddy="' + e(c.id) + '" aria-label="Cho ' + e(companionName(state, c.id)) + ' nghỉ">Cho nghỉ</button></article>',
        ).join("")
      : '<p class="story-squad-empty">Chọn một bạn bên dưới để bắt đầu chuyến đi nhé.</p>';
    const cards = catalogue.map((c) => {
      const unlocked = friends.some((f) => f.id === c.id),
        group = groupOf(c),
        search = [c.name, c.en, c.vi, groupInfo[group][0]].join(" ").toLocaleLowerCase();
      return '<article class="story-companion-card ' + (unlocked ? "available" : "locked") +
        '" data-category="' + e(group) + '" data-search="' + e(search) + '">' +
        '<div class="story-companion-art">' + storyCompanionArt(c.id, state.customCompanions) +
        '<span class="story-companion-category">' + groupInfo[group][1] + ' ' + e(groupInfo[group][0]) + '</span>' +
        (state.team.includes(c.id) ? '<span class="story-companion-picked">ĐANG ĐI CÙNG</span>' : '') + '</div>' +
        '<h3>' + e(companionName(state, c.id)) + '</h3><small class="story-companion-role">' +
        e(c.vi || c.en || "Bạn mới") + '</small>' +
        (c.role ? '<p class="story-companion-ability">✦ ' + e(c.role) + '</p>' : '<p class="story-companion-ability">✦ ' + e(c.en) + '</p>') +
        (unlocked
          ? '<button class="story-roster-action ' + (state.team.includes(c.id) ? "picked" : "") + '" data-action="story-follow" data-buddy="' + e(c.id) + '" aria-pressed="' + state.team.includes(c.id) + '">' +
            (state.team.includes(c.id) ? "✓ Đang trong đội · Cho nghỉ" : "＋ Mời vào đội") + '</button>' +
            '<details class="story-buddy-rename"><summary>Đặt biệt danh</summary><label>Tên con đặt<input data-story-name="' + e(c.id) + '" value="' + e(companionName(state, c.id)) + '" maxlength="24"></label><button data-action="story-rename" data-buddy="' + e(c.id) + '">Lưu tên</button></details>'
          : '<p class="story-small story-locked-note">Mở khóa khi con khám phá thêm chặng nhé.</p>') +
        '</article>';
    }).join("");
    const html =
      '<div class="story-team-intro"><div><p>Chọn bạn cho chuyến phiêu lưu. Tìm kiếm, lọc nhóm rồi mời tối đa ba bạn chạy cùng.</p><small>80 nhân vật mới · người, thú, em bé, rô-bốt và bạn kỳ ảo</small></div><span>' +
      state.team.length + '/3 trong đội</span></div>' +
      '<section class="story-squad-banner"><div class="story-squad-heading"><div><span>ĐỘI ĐANG ĐI CÙNG</span><h3>Tiểu đội của con</h3></div><b>' +
      squad.length + ' / 3 vị trí</b></div><div class="story-squad-list">' + squadMarkup + '</div></section>' +
      '<form id="story-buddy-creator" class="story-buddy-creator"><div class="story-buddy-heading"><h3>Tạo bạn riêng</h3><small>' +
      state.customCompanions.length + '/12 bạn tự tạo</small></div><label>Tên bạn<input id="story-new-buddy-name" maxlength="24" placeholder="Con đặt tên nhé" required></label>' +
      '<label>Hình dáng<select id="story-new-buddy-kind">' + buddyKinds.map((kind, i) => '<option value="' + kind + '">' +
      ["Bạn tiên", "Rô-bốt", "Mèo", "Cáo", "Tắc kè", "Ma mút"][i] + '</option>').join("") + '</select></label>' +
      '<label>Màu<select id="story-new-buddy-colour">' + buddyColours.map((colour, i) => '<option value="' + colour + '">' +
      ["Tím", "Hồng", "Xanh biển", "Vàng", "Xanh lá", "Xanh trời"][i] + '</option>').join("") + '</select></label>' +
      '<button type="button" class="story-primary" data-action="story-create-buddy" ' +
      (state.customCompanions.length >= 12 ? "disabled" : "") + '>✨ Tạo bạn</button></form>' +
      '<div class="story-roster-toolbar"><div><b>80 bạn đang chờ con</b><span id="story-roster-count">' + crewCount + ' nhân vật trong bộ sưu tập</span></div>' +
      '<label class="story-buddy-search">🔎<input id="story-buddy-search" type="search" placeholder="Tìm tên hoặc vai trò" aria-label="Tìm bạn đồng hành"></label></div>' +
      '<nav class="story-roster-filters" aria-label="Lọc bạn đồng hành">' +
      filters.map(([id, title, count], i) => '<button type="button" data-crew-filter="' + e(id) + '" aria-pressed="' + (i === 0) + '">' +
        (groupInfo[id]?.[1] || "🌈") + ' ' + e(title) + ' <small>' + count + '</small></button>').join("") +
      '</nav><div class="story-companion-grid" id="story-companion-grid">' + cards + '</div>';
    layer("Đội thám hiểm · chọn bạn đồng hành", html, "story-team-panel");
    $("#story-buddy-creator").onsubmit = (event) => {
      event.preventDefault();
      action("story-create-buddy", { dataset: {} });
    };
    const searchBox = $("#story-buddy-search"),
      roster = $("#story-companion-grid"),
      countText = $("#story-roster-count");
    let selectedGroup = "all";
    const updateRoster = () => {
      const query = searchBox.value.trim().toLocaleLowerCase();
      let visible = 0;
      for (const card of roster.querySelectorAll(".story-companion-card")) {
        const show = (selectedGroup === "all" || card.dataset.category === selectedGroup) &&
          (!query || card.dataset.search.includes(query));
        card.hidden = !show;
        if (show) visible++;
      }
      countText.textContent = visible + " bạn phù hợp · " + visible + " nhân vật";
    };
    searchBox.addEventListener("input", updateRoster);
    for (const button of document.querySelectorAll("[data-crew-filter]"))
      button.addEventListener("click", () => {
        selectedGroup = button.dataset.crewFilter;
        document.querySelectorAll("[data-crew-filter]").forEach((item) =>
          item.setAttribute("aria-pressed", String(item === button)),
        );
        updateRoster();
      });
  }
  function sourceLinks(m) {
    const sources = [...(m.sources || []), ...(book?.sources || [])];
    return sources.length
      ? `<details class="story-sources"><summary>Nguồn kiến thức cho mẹ</summary>${m.person ? portraitCredit(m) : ""}<p>Trò chuyện mô phỏng được biên soạn từ tiểu sử, không phải lời trích thật.</p>${sources
          .filter((x) => /^https:\/\//.test(x.url))
          .map(
            (x) =>
              `<a href="${e(x.url)}" target="_blank" rel="noopener noreferrer">${e(x.label)}</a>`,
          )
          .join("")}</details>`
      : "";
  }
  function house() {
    closePanel();
    layer(
      "Nhà & lâu đài do con thiết kế",
      `<div class="story-home-designer"><div>${book?.id === "bong-castle" ? storyCastleArt(state.completed, state.home) : storyHomeArt(state.completed, state.home)}</div><section><h3>Con chọn màu công trình</h3><p>Mỗi phòng xuất hiện khi con hoàn thành nhiệm vụ tương ứng. Con đổi màu theo ý thích.</p><h4>Tường nhà</h4>${[
        ["rose", "Hồng hoa"],
        ["sky", "Xanh trời"],
        ["mint", "Xanh bạc hà"],
      ]
        .map(
          ([id, label]) =>
            `<button data-action="story-house-colour" data-slot="wall" data-colour="${id}" aria-pressed="${state.home.wall === id}">${label}</button>`,
        )
        .join("")}<h4>Mái nhà</h4>${[
        ["violet", "Tím"],
        ["blue", "Xanh"],
        ["gold", "Vàng"],
      ]
        .map(
          ([id, label]) =>
            `<button data-action="story-house-colour" data-slot="roof" data-colour="${id}" aria-pressed="${state.home.roof === id}">${label}</button>`,
        )
        .join("")}</section></div>`,
      "story-home-panel",
    );
  }
  function confirmTurn() {
    if (!mission) return;
    const w = work(),
      i = w.turn,
      r = answer();
    if (!r.heard) return;
    r.confirmed = true;
    persist();
    transcript = "";
    feedback = null;
    notice = "Con đã hoàn thành câu này.";
    const reply = mission.turns[i].reply;
    if (reply) {
      dialogueReply = { text: reply, turn: i };
      if (i < 2) w.turn = i + 1;
      persist();
      showMission();
    } else {
      if (i < 2) w.turn++;
      persist();
      showMission();
    }
  }
  async function visit(m) {
    closePanel();
    m=missionForLevel(m,activeStoryLevel());
    const epoch = view;
    layer(
      m.title[1],
      `<div class="story-visit">${art(book)}<div><span class="story-eyebrow">CÔNG TRÌNH ĐÃ XÂY · KHÔNG LẶP NHIỆM VỤ</span>${pair(m.story)}${m.virtue ? `<h3>${e(m.virtue.name[1])}</h3>${pair(m.virtue.meaning)}${pair(m.virtue.example)}` : ""}${pair(m.fact)}${storyAudioPanel(m)}${sourceLinks(m)}${m.reading ? `<button data-action="story-review-reading" data-mission="${m.id}">Ôn lại bài đọc hiểu</button>` : ""}<button data-action="story-visit-listen" data-mission="${m.id}" data-lang="en">♫ Nghe lại truyện English</button><button data-action="story-visit-listen" data-mission="${m.id}" data-lang="vi">♫ Nghe lại truyện tiếng Việt</button><h3>Giọng con trong nhật ký</h3><div id="story-visit-clips"></div><button class="story-primary" data-action="story-close">Tiếp tục đi dạo</button></div></div>`,
      "story-visit-panel",
    );
    const target = $("#story-visit-clips");
    for (const [i, r] of (state.work[m.id]?.turns || []).entries()) {
      const blob = await store.get(r.clip);
      if (epoch !== view || !target?.isConnected) return;
      if (blob?.size) {
        const url = URL.createObjectURL(blob);
        urls.push(url);
        const label = document.createElement("label");
        label.textContent =
          "Bản thu " + (i + 1) + " · " + Math.round(r.seconds) + " giây";
        const audio = document.createElement("audio");
        audio.controls = true;
        audio.src = url;
        label.append(audio);
        target.append(label);
      }
    }
    if (!target.children.length)
      target.textContent =
        "Tiến độ công trình đã lưu. Bản thu chỉ nghe được ở thiết bị đã ghi hoặc từ file con tải về.";
  }
  function journal() {
    closePanel();
    layer(
      "Nhật ký những thế giới con đã xây",
      `<div class="story-journal"><section class="story-virtue-journal"><h3>🏅 Sổ Tay Đức Tính của ${e(state.profile.name)}</h3><p>Mỗi huy hiệu nhắc con một điều có thể thực hành trong cuộc sống.</p>${state.virtueJournal?.length ? state.virtueJournal.map(v => `<article><b>✦ ${e(v.name)}</b><p>${e(v.meaning)}</p><small>${e(storyMission(v.mission)?.title[1] || "Hành trình của con")}</small></article>`).join("") : '<p>Hoàn thành một nhiệm vụ để lưu huy hiệu đầu tiên nhé.</p>'}</section><p>Những chặng đã xong mở truyện và bản thu của con. Câu hỏi đã dùng không quay lại thành nhiệm vụ nhận xu.</p>${storyBooks
        .filter((b) => b.realm === state.realm)
        .map(
          (b) =>
            `<section><h3>${e(b.title[1])}</h3><div>${b.missions.map((m) => `<button data-action="story-journal-place" data-mission="${m.id}" ${state.completed.includes(m.id) ? "" : "disabled"}>${state.completed.includes(m.id) ? "✦" : "◇"} ${e(m.build[1])}</button>`).join("")}</div></section>`,
        )
        .join("")}</div>`,
      "story-journal-panel",
    );
  }
  async function ai(kind) {
    if (!mission || aiBusy || !answer().clip) return;
    const epoch = view;
    aiRequest = new AbortController();
    aiBusy = true;
    try {
      if (kind === "transcribe") {
        const blob = await store.get(answer().clip);
        if (!blob?.size)
          throw Error("Bản thu không còn trên máy này; con thu lại trước nhé.");
        notice = "Đang gửi bản thu để chuyển thành chữ…";
        showMission();
        const value = await ctx.transcribe(blob, aiRequest.signal);
        if (epoch !== view) return;
        transcript = value;
        notice = "Mẹ và Bông kiểm tra bản chữ trước khi nhận góp ý.";
      } else {
        const input = $("#story-transcript");
        if (!$("#story-transcript-confirmed")?.checked) {
          ctx.toast("Mẹ và Bông kiểm tra bản chữ rồi tích xác nhận nhé.");
          return;
        }
        transcript = input?.value?.trim() || "";
        notice = "AI đang góp ý nội dung lời con nói…";
        showMission();
        const value = await ctx.assess(
          {
            mode: "speaking",
            confirmed: true,
            text: transcript,
            level: mission.level?.toUpperCase()||"A1",
            audience: "children aged 8–10",
            task: mission.turns[work().turn].prompt[0],
            pattern: mission.turns[work().turn].model[0],
            title: mission.title[0],
          },
          aiRequest.signal,
        );
        if (epoch !== view) return;
        feedback = value;
        notice = "Con xem gợi ý rồi có thể sửa lời và thu lại.";
      }
    } catch (error) {
      if (epoch === view && error.name !== "AbortError")
        notice =
          error.message ||
          "Chưa nhận được góp ý. Bản thu của con vẫn được giữ.";
    } finally {
      if (epoch === view) {
        aiBusy = false;
        showMission();
      }
    }
  }
  async function action(name, b) {
    if (!active) return;
    if (motherRecorder?.state === "recording" && name === "story-close") {
      ctx.toast("Mẹ dừng và lưu lời nhắc trước khi đóng nhé.");
      return;
    }
    if (name === "story-mother-stop" && motherRecorder?.state === "recording") {
      motherRecorder.stop();
      return;
    }
    if (
      (pending || recorder?.state === "recording" || motherRecorder?.state === "recording" || aiBusy) &&
      !["story-stop", "story-close", "story-mother-stop"].includes(name)
    ) {
      ctx.toast("Con dừng thu trước khi đổi hoạt động nhé.");
      return;
    }
    if (name === "story-mother-record" && book?.realm === "fairy") {
      await recordMotherGuide();
      return;
    }
    if (name === "story-mother-play") {
      try { await $("#mother-guide-audio")?.play(); }
      catch { ctx.toast("Chạm nút phát trên thanh âm thanh để nghe lại nhé."); }
      return;
    }
    if (name === "story-close" && reader.active()) {
      reader.close();
      return;
    }
    if (name.startsWith("reader-")) {
      await reader.action(name, b);
      return;
    }
    if (name.startsWith("picture-")) {
      await pictures.action(name, b);
      return;
    }
    if (reader.busy() && name !== "story-close") {
      ctx.toast("Con dừng ghi âm trước khi đổi hoạt động nhé.");
      return;
    }
    if (name === "story-read-library") {
      readingLibrary();
      return;
    }
    if (name === "story-picture" || name === "story-opposites") {
      closePanel();
      pictures.open(name === "story-opposites" ? "opposites" : "bathroom");
      return;
    }
    if (name === "story-open-book") {
      openBookReader(b.dataset.book || book?.id);
      return;
    }
    if (name === "story-open-mission-reader" && mission) {
      openBookReader(book.id, mission.id);
      return;
    }
    if (name === "story-task-step" && mission) {
      if (pending || recorder?.state === "recording") {
        ctx.toast("Con dừng thu trước nhé.");
        return;
      }
      cancelMedia();
      dialogueReply = null;
      if (b.dataset.phase === "read") {
        phase = "read";
        lifeTab = "story";
      } else if (b.dataset.phase === "quiz") {
        if (mission.person) {
          phase = "read";
          lifeTab = "test";
        } else if (work().read) phase = "quiz";
        else {
          ctx.toast("Con đọc truyện ngắn trước rồi mình trả lời nhé.");
          return;
        }
      } else if (
        b.dataset.phase === "speak" &&
        work().read &&
        work().quiz === mission.quiz.correct && decisionsComplete(mission)
      )
        phase = "speak";
      showMission();
      return;
    }
    if (
      (pending || recorder?.state === "recording" || aiBusy) &&
      !["story-stop", "story-close"].includes(name)
    ) {
      ctx.toast("Con dừng thu trước khi đổi hoạt động nhé.");
      return;
    }
    if(name==='story-level'&&['a1','a2','b1'].includes(b.dataset.level)){
      cancelMedia();state.learning.storyLevel=b.dataset.level;
      if(mission)mission=missionForLevel(storyMission(mission.id),b.dataset.level);
      dialogueReply=null;persist();paint();if(mission)showMission();return;
    }
    if (name === "story-stop") {
      if (recorder?.state === "recording") recorder.stop();
      return;
    }
    if (name === "story-close") {
      closePanel();
      return;
    }
    if (name === "story-map-zoom" || name === "story-map-overview") {
      state.ui.zoom =
        name === "story-map-overview"
          ? 1
          : storyZoomLevels[
              (storyZoomLevels.indexOf(state.ui.zoom) + 1) %
                storyZoomLevels.length
            ];
      persist();
      updateCamera();
      return;
    }
    if (name === "story-map-expand") {
      state.ui.expanded = !state.ui.expanded;
      persist();
      const layout = $(".story-map-layout");
      layout?.classList.toggle("expanded", state.ui.expanded);
      const button = $('[data-action="story-map-expand"]');
      if (button) {
        button.textContent = state.ui.expanded
          ? "Thu gọn bản đồ"
          : "Mở rộng bản đồ";
        button.setAttribute("aria-pressed", String(state.ui.expanded));
      }
      return;
    }
    if (name === "story-resume") {
      const b2 = storyBook(b.dataset.book),
        m = storyMission(b.dataset.mission);
      if (
        b2 &&
        m &&
        missionBook(m.id)?.id === b2.id &&
        storyStatus(state, m.id) === "available"
      )
        location.hash = "story-world/" + b2.id + "~" + m.id;
      return;
    }
    if (name === "story-hub") {
      closePanel();
      location.hash = "story-world";
      if (screen === "hub") paint();
      return;
    }
    if (name === "story-book") {
      if (book?.id === b.dataset.book) {
        closePanel();
        const next = book.missions.find((m) => !state.completed.includes(m.id));
        if (next) openMission(next.id);
        return;
      }
      if (storyBook(b.dataset.book))
        location.hash = "story-world/" + b.dataset.book;
      return;
    }
    if (name === "story-realm") {
      if (storyRealms.some((r) => r.id === b.dataset.realm))
        location.hash = "story-world/" + b.dataset.realm;
      return;
    }
    if (name === "story-realm-menu") {
      closePanel();
      location.hash = "story-world/" + state.realm;
      return;
    }
    if (name === "story-walk") {
      const dx = Number(b.dataset.x),
        dy = Number(b.dataset.y);
      if (
        screen === "map" &&
        [0, -5, 5].includes(dx) &&
        [0, -5, 5].includes(dy) &&
        Math.abs(dx) + Math.abs(dy) === 5
      )
        move(position.x + dx, position.y + dy);
      return;
    }
    if (name === "story-interact") {
      if (nearbyId) openMission(nearbyId);
      return;
    }
    if (name === "story-person-go") {
      const id = $("#story-person-choice")?.value;
      if (book?.freeOrder && book.missions.some((m) => m.id === id))
        openMission(id);
      return;
    }
    if (name === "story-house") {
      house();
      return;
    }
    if (name === "story-house-colour") {
      if (["wall", "roof"].includes(b.dataset.slot)) {
        state.home[b.dataset.slot] = b.dataset.colour;
        state = sanitizeStoryState(state);
        persist();
        paint();
        house();
      }
      return;
    }
    if (name === "story-create-buddy") {
      const result = createStoryCompanion(state, {
        name: $("#story-new-buddy-name")?.value,
        kind: $("#story-new-buddy-kind")?.value,
        colour: $("#story-new-buddy-colour")?.value,
      });
      if (result.created) {
        state = result.state;
        persist();
        paint();
        team();
        ctx.toast("Người bạn mới của con đã xuất hiện!");
      }
      return;
    }
    if (name === "story-wardrobe") {
      wardrobe();
      return;
    }
    if (name === "story-team") {
      team();
      return;
    }
    if (name === "story-journal") {
      journal();
      return;
    }
    if (name === "story-place") {
      const m = storyMission(b.dataset.mission);
      if (!m || missionBook(m.id)?.id !== book?.id) return;
      const i = book.missions.indexOf(m),
        p = storyPoints(book)[i];
      if (storyStatus(state, m.id) === "locked") {
        ctx.toast("Con hoàn thành chặng trước để mở chỗ này nhé.");
        return;
      }
      move(p[0], Math.min(90, p[1] + 8));
      clearTimeout(travel);
      travel = setTimeout(() => {
        $("#story-actors")?.classList.remove("walking");
        openMission(m.id);
      }, 850);
      return;
    }
    if (name === "story-journal-place") {
      const m = storyMission(b.dataset.mission);
      if (m && state.completed.includes(m.id)) {
        book = missionBook(m.id);
        state.book = book.id;
        screen = "map";
        window.history?.replaceState?.(null, "", "#story-world/" + book.id);
        persist();
        paint();
        visit(m);
      }
      return;
    }
    if (name === "story-journey-next") {
      const target = storyBook(b.dataset.book);
      if (!target || !book || !book.missions.every((m) => state.completed.includes(m.id)) || nextFairyBook(book)?.id !== target.id) {
        ctx.toast("Con hoàn thành khu vườn hiện tại trước khi qua cổng nhé.");
        return;
      }
      book = target; state.book = target.id; state.realm = target.realm;
      state.team = [...state.teams[target.realm]]; screen = "map";
      window.history?.replaceState?.(null, "", "#story-world/" + target.id);
      persist(); paint();
      ctx.toast("Cổng truyện đã mở. Bông và tiểu đội đang đến vùng mới!");
      return;
    }
    if (name === "story-next") {
      closePanel();
      const next = book?.missions.find((m) => !state.completed.includes(m.id));
      if (next) openMission(next.id);
      else location.hash = "story-world/" + state.realm;
      return;
    }
    if (name === "story-gender") {
      if (["boy", "girl"].includes(b.dataset.gender)) {
        const previousGender = state.profile.gender;
        if (previousGender !== b.dataset.gender && ((previousGender === "girl" && state.profile.name === "Bông") || (previousGender === "boy" && state.profile.name === "Thịnh"))) state.profile.name = b.dataset.gender === "boy" ? "Thịnh" : "Bông";
        state.profile.gender = b.dataset.gender;
        writeProfile({ name: state.profile.name, gender: state.profile.gender });
        if (["rose-gown", "royal-suit"].includes(state.profile.equipped.outfit))
          state.profile.equipped.outfit =
            b.dataset.gender === "boy" ? "royal-suit" : "rose-gown";
        persist();
        paint();
        wardrobe();
      }
      return;
    }
    if (name === "story-avatar-save" || name === "story-avatar-reset") {
      state.profile.skin =
        name === "story-avatar-reset"
          ? "#ffe1c9"
          : $("#story-avatar-skin").value;
      state.profile.eyes =
        name === "story-avatar-reset"
          ? "#76577d"
          : $("#story-avatar-eyes").value;
      state.profile.hairstyle =
        name === "story-avatar-reset" ? "waves" : $("#story-avatar-hair").value;
      state = sanitizeStoryState(state);
      persist();
      paint();
      wardrobe();
      return;
    }
    if (name === "story-name-player") {
      state.profile.name = $("#story-player-name").value;
      writeProfile({ name: state.profile.name, gender: state.profile.gender });
      state = sanitizeStoryState(state);
      persist();
      paint();
      wardrobe();
      return;
    }
    if (name === "story-buy") {
      const result = purchaseStoryGood(state, b.dataset.good);
      if (result.bought) {
        state = result.state;
        persist();
        paint();
        wardrobe();
      } else ctx.toast("Con cần thêm xu từ nhiệm vụ mới nhé.");
      return;
    }
    if (name === "story-rename") {
      const id = b.dataset.buddy;
      if (!realmFriends(state).some((c) => c.id === id)) return;
      const input = [...document.querySelectorAll("[data-story-name]")].find(
        (n) => n.dataset.storyName === id,
      );
      state.names[id] = input?.value;
      state = sanitizeStoryState(state);
      persist();
      paint();
      team();
      return;
    }
    if (name === "story-follow") {
      const id = b.dataset.buddy;
      if (!realmFriends(state).some((c) => c.id === id)) return;
      if (state.team.includes(id))
        state.team = state.team.filter((x) => x !== id);
      else if (state.team.length < 3) state.team.push(id);
      else {
        ctx.toast(
          "Đội có tối đa 3 bạn. Con cho một bạn nghỉ rồi mời bạn mới nhé.",
        );
        return;
      }
      persist();
      paint();
      team();
      return;
    }
    if (name === "story-visit-listen") {
      const m = missionForLevel(storyMission(b.dataset.mission),activeStoryLevel());
      if (m && state.completed.includes(m.id))
        voice(m.story[b.dataset.lang === "vi" ? 1 : 0], b.dataset.lang);
      return;
    }
    if (name === "story-audio") {
      await playNarration(b.dataset.mission, b.dataset.lang);
      return;
    }
    if (name === "story-spelling") {
      openSpelling();
      return;
    }
    if (name === "story-meet-cast") {
      meetCast(b.dataset.buddy);
      return;
    }
    if (name === "story-cast-voice") {
      const c = storyCompanions.find((x) => x.id === b.dataset.buddy);
      if (c) voice(castGreeting(c)[0]);
      return;
    }
    if (name.startsWith("story-spelling-") && spellChoice) {
      await spellingAction(name, b);
      return;
    }
    if (name === "story-review-reading") {
      const m = storyMission(b.dataset.mission);
      if (m?.reading) {
        cancelMedia();
        mission = missionForLevel(m,activeStoryLevel());
        lifeTab = "test";
        readingQuestion = 0;
        phase = "read";
        showMission();
      }
      return;
    }
    if (!mission) return;
    if (name === "story-life-line" && mission.person) {
      const lines = mission.story[0].split("\n\n").flatMap(readingSentences);
      const i = Number(b.dataset.index);
      if (Number.isInteger(i) && lines[i]) {
        lifeLineIndex = i;
        showMission();
        voice(lines[i]);
      }
      return;
    }
    if (name === "story-life-word" && mission.person) {
      voice(b.dataset.word || "", "en");
      return;
    }
    if (name === "story-life-tab") {
      if (["story", "virtue", "test"].includes(b.dataset.tab)) {
        lifeTab = b.dataset.tab;
        const r = (state.learning.reading[mission.id] ??= {
          answers: [],
          submitted: false,
        });
        r.tab = lifeTab;
        r.question = readingQuestion;
        persist();
        showMission();
      }
      return;
    }
    if (name === "story-reading-question") {
      const i = Number(b.dataset.index);
      if (mission.reading?.[i]) {
        readingQuestion = i;
        const r = (state.learning.reading[mission.id] ??= {
          answers: [],
          submitted: false,
        });
        r.question = i;
        r.tab = lifeTab;
        persist();
        showMission();
      }
      return;
    }
    if (name === "story-reading-answer") {
      const q = Number(b.dataset.question),
        i = Number(b.dataset.index);
      if (mission.reading?.[q]?.options[i]) {
        const r = (state.learning.reading[mission.id] ??= {
          answers: [],
          submitted: false,
        });
        r.answers[q] = i;
        r.submitted = false;
        persist();
        showMission();
      }
      return;
    }
    if (name === "story-reading-submit") {
      const r = state.learning.reading[mission.id];
      if (
        mission.reading &&
        r &&
        [0, 1, 2].every((i) => Number.isInteger(r.answers[i]))
      ) {
        r.submitted = true;
        persist();
        ctx.report?.({
          type: "worksheet",
          title: mission.npc + " · Đọc hiểu",
          score: readingScore(state, mission),
          total: 3,
          key: "story-reading-" + mission.id + "-" + r.answers.join("-"),
        });
        showMission();
      }
      return;
    }
    if (name === "story-listen-reply" && dialogueReply) {
      voice(dialogueReply.text[0]);
      return;
    }
    if (name === "story-next-reply" && dialogueReply) {
      const i = dialogueReply.turn;
      dialogueReply = null;
      if (i < 2) work().turn = i + 1;
      persist();
      showMission();
      return;
    }
    if (name === "story-use-clip") {
      const r = answer();
      if (r.heard) {
        await action("story-confirm", b);
        return;
      }
      const audio = $("#story-playback");
      if (audio) {
        autoUse = true;
        ctx.music.hold("Nhạc tạm nghỉ để con nghe giọng mình.");
        try {
          await audio.play();
        } catch {
          autoUse = false;
          ctx.toast("Con bấm nút phát trên bản thu rồi nghe hết nhé.");
        }
      }
      return;
    }
    const w = work();
    if (name === "story-read") {
      if (storyStatus(state, mission.id) === "complete") {
        visit(mission);
        return;
      }
      if (mission.reading && readingScore(state, mission) !== 3) {
        lifeTab = "test";
        showMission();
        return;
      }
      if (mission.reading) w.quiz = mission.quiz.correct;
      w.read = true;
      phase = w.quiz !== mission.quiz.correct ? "quiz" : decisionsComplete(mission) ? "speak" : "decision";
      persist();
      showMission();
    } else if (name === "story-step" && b.dataset.step === "read") {
      phase = "read";
      showMission();
    } else if (name === "story-quiz") {
      const i = Number(b.dataset.index);
      if (!w.read || !Number.isInteger(i) || !mission.quiz.options[i]) return;
      w.quiz = i;
      if (i === mission.quiz.correct) {
        phase = decisionsComplete(mission) ? "speak" : "decision";
        notice =
          decisionsComplete(mission) ? "Đúng rồi! Giờ con nghe mẫu và ghi âm ba lượt để xây công trình." : "Đúng rồi! Giờ cùng chọn cách xử lý hai tình huống nhé.";
      } else
        notice =
          "Chưa đúng. Con đọc lại điều vừa khám phá rồi thử một lựa chọn khác nhé.";
      persist();
      showMission();
    } else if (name === "story-branch") {
      const j = Number(b.dataset.branch), i = Number(b.dataset.index), branch = mission?.branches?.[j];
      if (!branch || !Number.isInteger(i) || !branch[2][i]) return;
      w.branchAnswers ||= [];
      w.branchAnswers[j] = i;
      notice = i === branch[3] ? "Con đã chọn một cách giúp ích cho mọi người." : "Mình có thể xem lại lựa chọn này rồi đổi ý bất cứ lúc nào.";
      persist(); showMission();
    } else if (name === "story-decision-continue") {
      if (!decisionsComplete(mission)) return;
      phase = "speak"; notice = "Tốt lắm! Con đã suy nghĩ về các lựa chọn. Giờ mình cùng trò chuyện."; showMission();
    } else if (name === "story-accept-quest") {
      if (
        w.read &&
        w.quiz === mission.quiz.correct &&
        (!mission.reading || readingScore(state, mission) === 3)
      ) {
        phase = "speak";
        notice = "Nhiệm vụ đã nhận! Con ghi âm đủ 3 lượt rồi xây nhé.";
        showMission();
      }
    } else if (name === "story-turn") {
      const i = Number(b.dataset.index);
      if (
        Number.isInteger(i) &&
        i >= 0 &&
        i < 3 &&
        (i === 0 || w.turns.slice(0, i).every((t) => t.confirmed))
      ) {
        cancelMedia();
        w.turn = i;
        transcript = "";
        feedback = null;
        notice = "";
        persist();
        showMission();
      }
    } else if (name === "story-listen") {
      const kind = b.dataset.kind,
        text =
          kind === "story"
            ? mission.story
            : kind === "prompt"
              ? mission.turns[w.turn].prompt
              : mission.turns[w.turn].model;
      voice(text[b.dataset.lang === "vi" ? 1 : 0], b.dataset.lang);
    } else if (name === "story-record") {
      if (w.read && w.quiz === mission.quiz.correct && decisionsComplete(mission)) await startRecording();
    } else if (name === "story-confirm") {
      const r = answer(),
        blob = await store.get(r.clip);
      if (!r.heard || r.seconds < storyMinimumSeconds(r) || !blob?.size) {
        notice = "Con nói đủ ý, nghe hết bản thu rồi chốt nhé. ";
        showMission();
        return;
      }
      confirmTurn();
    } else if (name === "story-claim") await claim();
    else if (name === "story-transcribe") await ai("transcribe");
    else if (name === "story-assess") await ai("assess");
  }
  function leave() {
    if (!active) return;
    reader.leave();
    pictures.leave();
    clearTimeout(mapSave);
    persist();
    cancelMedia();
    clearTimeout(travel);
    window.removeEventListener("keydown", keyboard);
    document.querySelectorAll(".story-app audio").forEach((a) => a.pause());
    document.body.classList.remove("story-active");
    active = false;
    mission = null;
    state = null;
    book = null;
  }
  window.addEventListener("pagehide", leave);
  return { render, action, leave };
}
