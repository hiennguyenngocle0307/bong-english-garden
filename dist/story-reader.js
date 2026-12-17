import {storyLevel,levelControl,readerForLevel,missionForLevel,missionAudio} from './story-levels.js?v=garden16';
import {storyLevelAudio} from './story-level-audio.js?v=garden16';
import {levelGlossary} from './story-level-content.js?v=garden16';
import { extraReaderGlossary } from "./story-extra-glossary.js?v=kids-levels-20261130-r1";
import { oppositeGlossary } from "./story-opposites.js?v=kids-levels-20261130-r1";
import { extendedOppositeGlossary } from "./story-opposites-extra.js?v=opposites-150-20261201-r1";
import {
  openStoryEditions,
  openReaderGlossary,
} from "./story-open-books.js?v=fairy-journey-20261201-r2";
import {
  storyEditions,
  readerGlossary,
} from "./story-reader-content.js?v=snow-white-city-20261205-r4";
import { storyReaderAudio } from "./story-reader-audio.js?v=garden16";
import { storyAudio } from "./story-audio.js";
import { readerProgress } from "./story-reader-state.js?v=kids-levels-20261130-r1";
import { createReaderMedia } from "./story-reader-media.js?v=kids-levels-20261130-r1";
import { pictureScenes } from "./story-picture-data.js?v=opposites-150-20261201-r1";
import { speechNotice } from './live-speech.js';
import { speechFeedbackHTML } from './speech-feedback.js';
export const readerEditions = { ...storyEditions, ...openStoryEditions };
const allGlossary = {
  ...readerGlossary,
  ...openReaderGlossary,
  ...oppositeGlossary,
  ...extendedOppositeGlossary,
  ...extraReaderGlossary,
  ...levelGlossary,
};
const clean = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export function readerInk(colour) {
  const rgb = String(colour)
      .replace("#", "")
      .match(/../g)
      ?.map((h) => parseInt(h, 16) / 255) || [0, 0, 0],
    linear = rgb.map((c) =>
      c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
    ),
    l = linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
  return l < 0.18 ? "#ffffff" : "#000000";
}
export const readingSentences = (text) =>
  (String(text || "").match(/[^.!?]+[.!?]+(?:[”’"']|$)?|[^.!?]+$/gu) || [])
    .map((s) => s.trim())
    .filter(Boolean);
const inlineStoryIcons = {
  house: "🏡", woods: "🌲", forest: "🌲", bear: "🐻", bears: "🐻",
  porridge: "🥣", bowl: "🥣", bed: "🛏️", girl: "👧", goldilocks: "👧",
  chair: "🪑", cottage: "🏡", door: "🚪", queen: "👑", princess: "👸",
  castle: "🏰", mirror: "🪞", apple: "🍎", forest: "🌲", dwarfs: "⛏️",
  prince: "🤴", horse: "🐎", fairy: "🧚", wand: "🪄", carriage: "🛞",
  slipper: "👠", flower: "🌼", garden: "🌼", ivy: "🌿", key: "🗝️",
  gate: "🚪", path: "🛤️", rose: "🌹", petal: "🌸", bee: "🐝",
  fountain: "⛲", ice: "❄️", sister: "👭", sisters: "👭", palace: "🏰",
  snow: "🌨️", river: "🌊", bird: "🐦", nest: "🪺", family: "👨‍👩‍👧",
  home: "🏡", friend: "🫶", friends: "🫶", team: "👥", book: "📖",
  books: "📚", room: "🏠", kitchen: "🍲", soup: "🍲", gift: "🎁",
  mountain: "⛰️", diamonds: "💎", tower: "🗼", hair: "💇", moon: "🌙",
  star: "⭐", stars: "✨", planet: "🪐", ocean: "🌊", dinosaur: "🦕",
  footprints: "🐾", doraemon: "🔵", riverbank: "🏞️", boat: "⛵", sun: "☀️",
  rain: "🌧️", animals: "🦊", snack: "🍎", safe: "🛟", bridge: "🌉",
  explore: "🔎", treasure: "💎", map: "🗺️", sleep: "😴", woke: "🌤️",
  kindness: "💗", love: "💖", help: "🤝", song: "🎵", window: "🪟",
};
export function readerWords(
  text,
  { prefix = "reader", translation = "", keyword = "", keywords = [], illustrate = false } = {},
) {
  const marked = new Set([keyword, ...keywords].map((word) => String(word || "").normalize("NFKC").toLowerCase()).filter(Boolean));
  let at = 0,
    out = "",
    i = 0;
  for (const m of String(text).matchAll(
    /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:[’'-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu,
  )) {
    out += clean(text.slice(at, m.index));
    const key = m[0].normalize("NFKC").toLowerCase();
    const isMarked = marked.has(key);
    out += `<button type="button" class="reader-word ${isMarked ? "reader-keyword" : ""}" data-action="${prefix}-word" data-word="${clean(m[0])}" data-char="${m.index}" data-token="${i++}" aria-label="Nghe và xem nghĩa: ${clean(m[0])}">${clean(m[0])}</button>${illustrate && isMarked && inlineStoryIcons[key] ? `<span class="reader-inline-word-art" aria-hidden="true">${inlineStoryIcons[key]}</span>` : ""}`;
    at = m.index + m[0].length;
  }
  return `<span class="reader-word-context" data-sentence="${clean(text)}" data-translation="${clean(translation)}">${out + clean(String(text).slice(at))}</span>`;
}
export function wordMeaning(word) {
  const key = String(word).normalize("NFKC").toLowerCase().replace(/’/g, "'");
  if (Object.hasOwn(allGlossary, key)) return allGlossary[key];
  for (const s of pictureScenes)
    for (const w of s.items) if (w.en === key) return w.vi;
  return null;
}
// Page numbers refer to the illustration and text that support each answer.
const clues = {
  'secret-garden': {a1:[2,4,5], a2:[2,4,5], b1:[2,4,5]},
  'goldilocks-garden': {a1:[1,3,5], a2:[1,3,5], b1:[2,4,5]},
  'snow-white': {a1:[1,2,6], a2:[1,2,5], b1:[2,3,4]}
};
export function createStoryReader(ctx) {
  const $ = (s) => document.querySelector(s),
    e = ctx.escapeHTML || clean,
    media = createReaderMedia(ctx);
  let opening = null, source = null,
    currentBook = null,
    returnTo = null,
    speed = 1,
    showVi = true,
    recall = false,
    reveal = false,
    playing = false,
    word = "",
    status = "",
    recording = false,
    request = 0,
    quizNotice = "", liveText = '', speechStatus = '';
  const progress = () => readerProgress(ctx.state().learning, source.id, source.managedLevels?source.level:'a2'),
    save = () => ctx.save();
  const count = () => source?.pages.length || 0;
  function open({ book, mission = null, custom = null, onClose = null }) {
    leave();
    opening = {book,mission,custom,onClose};
    const level=storyLevel(ctx.state().learning);
    speed=level==='a1'?.85:1;
    currentBook = book;
    returnTo = onClose;
    if (custom) source = readerEditions[custom.id] ? readerForLevel(custom.id,custom,level) : custom;
    else if (mission) {
      mission=missionForLevel(mission,level);
      const en = mission.story[0].split(/\n\n/),
        vi = mission.story[1].split(/\n\n/);
      source = {
        id: mission.id,
        title: mission.title,
        colour: book.colour,
        pages: en
          .map((text, i) => ({
            en: text,
            vi: vi[i] || mission.story[1],
            character: ctx.npcId(mission.npc),
            key: ["", ""],
          }))
          .concat([
            {
              en: mission.fact[0],
              vi: mission.fact[1],
              character: ctx.npcId(mission.npc),
              key: ["", ""],
            },
          ]),
        questions: mission.reading?.map((q) => ({
          ...q,
          explanation: q.why,
        })) || [{ ...mission.quiz, explanation: mission.fact }],
        mission,level,managedLevels:true,audioPrefix:mission.audioPrefix,
      };
    } else {
      const d = readerEditions[book.id];
      if (!d) return;
      source = readerForLevel(book.id,d,level);
    }
    const p = progress();
    p.page = Math.min(p.page, count() - 1);
    recall = false;
    reveal = false;
    word = "";
    status = "";
    quizNotice = "";
    liveText = speechStatus = '';
    render();
  }
  function page() {
    return source.pages[progress().page];
  }
  function textPage() {
    const p = page();
    return `${p.sectionTitle ? `<h2 class="reader-story-heading" lang="en">${e(p.sectionTitle[0])}</h2>${showVi && p.sectionTitle[1] ? `<p class="reader-story-heading-vi" lang="vi">${e(p.sectionTitle[1])}</p>` : ""}` : ""}<div class="reader-story-lines">${readingSentences(p.en)
      .map(
        (line, i) =>
          `<p lang="en" data-reader-line="${i}">${readerWords(line, { translation: p.vi, keyword: p.key?.[0] || "", keywords: (p.vocabulary || []).map((item) => Array.isArray(item) ? item[0] : item), illustrate: true })}<button class="reader-line-listen" data-action="reader-line" data-index="${i}" aria-label="Nghe câu ${i + 1}">♫</button></p>`,
      )
      .join(
        "",
      )}</div>${showVi ? `<p class="reader-page-vi" lang="vi">${e(p.vi)}</p>` : ""}${p.dialogue?.length ? `<details class="reader-mini-dialogue"><summary>🎭 Thử hội thoại 4 câu · Chạm ♫ để nghe</summary><div class="reader-mini-dialogue-lines">${p.dialogue.map((line, i) => `<article><b>${e(line.speaker?.[0] || "Friend")}</b><span lang="en">${readerWords(line.en, { translation: line.vi })}</span>${showVi ? `<small lang="vi">${e(line.vi)}</small>` : ""}<button data-action="reader-dialogue-line" data-index="${i}" aria-label="Nghe câu của ${e(line.speaker?.[0] || "friend")}">♫</button></article>`).join("")}</div></details>` : ""}`;
  }
  function render() {
    if (!source) return;
    const p = progress(),
      pg = page(),
      answered = source.questions.reduce(
        (n, q, i) => n + (p.answers[i] === q.correct),
        0,
      );
    if (!p.seen.includes(p.page)) p.seen.push(p.page);
    save();
    let content = "";
    if (p.mode === "read")
      content = `<div class="reader-page-heading"><span>TRANG ${p.page + 1} / ${count()}</span><button data-action="reader-translation" aria-pressed="${showVi}">${showVi ? "Ẩn" : "Hiện"} tiếng Việt</button></div>${textPage()}<div class="reader-listen-row"><button class="story-primary" data-action="reader-listen">${playing ? "Đọc lại trang" : "♫ Nghe cô đọc trước"}</button>${source.mission ? '<button data-action="reader-original-audio">♫ MP3 cả truyện</button>' : ""}<button data-action="reader-page-vietnamese">Nghe bản Việt</button><button data-action="reader-speed">${speed < .8 ? "Giọng rất chậm" : speed < 1 ? "Giọng chậm" : "Giọng chuẩn"}</button><button data-action="reader-mode" data-mode="echo">🎙 Đến lượt Bông</button></div><p id="reader-listen-status" role="status" class="reader-small">Chạm từ để nghe và xem nghĩa. Câu đang đọc sẽ sáng lên.</p>`;
    else if (p.mode === "quiz") {
      const index = Math.min(p.quizAt, source.questions.length - 1),
        q = source.questions[index],
        choice = p.answers[index],
        correct = choice === q.correct,
        clue = clues[source.id]?.[source.level]?.[index],
        retry = Number.isInteger(choice) && !correct && clue;
      content = `<div class="reader-page-heading"><span>NHỚ Ý CHÍNH · CÂU ${index + 1}/${source.questions.length}</span><b>${answered}/${source.questions.length} đúng</b></div><h2 lang="en">${readerWords(q.q[0], { translation: q.q[1] })}</h2>${showVi ? `<p class="reader-page-vi">${e(q.q[1])}</p>` : ""}<button data-action="reader-question-listen">♫ Nghe câu hỏi</button><div class="reader-quiz-options">${q.options.map((a, i) => `<button data-action="reader-answer" data-index="${i}" aria-pressed="${choice === i}" class="${choice === i ? (correct ? "is-correct" : "try-again") : ""}"><span>${String.fromCharCode(65 + i)}</span><div><b lang="en">${e(a[0])}</b>${showVi ? `<small>${e(a[1])}</small>` : ""}</div></button>`).join("")}</div><p class="reader-feedback" role="status">${e(quizNotice || (!Number.isInteger(choice) ? "Chọn một câu trả lời nhé." : correct ? "Đúng rồi! Con đã nhớ được ý này." : "Con xem lại truyện rồi thử nhé."))}</p>${correct ? `<p class="reader-page-vi">${e(q.explanation?.[1] || "")}</p>` : ""}${retry ? `<details class="reader-clue" open><summary>Gợi ý từ trang ${clue}</summary><p lang="en">${e(source.pages[clue-1].en)}</p>${showVi?`<p>${e(source.pages[clue-1].vi)}</p>`:''}<button data-action="reader-question" data-index="${index}">Thử lại</button> <button data-action="reader-page" data-page="${clue-1}">Xem tranh trang ${clue}</button> · Chạm “Nhớ ý chính” để về câu này.</details>` : ""}<div class="reader-question-nav">${source.questions.map((_, i) => `<button data-action="reader-question" data-index="${i}" aria-pressed="${index === i}">Câu ${i + 1}${p.answers[i] === source.questions[i].correct ? " ✓" : ""}</button>`).join("")}</div>`;
    } else
      content = `<div class="reader-page-heading"><span>GIỌNG KỂ CỦA BÔNG</span><button data-action="reader-recall" aria-pressed="${recall}">${recall ? "Xem chữ để đọc theo" : "Ẩn chữ · nhớ và kể lại"}</button></div><h2>${recall ? "Con nhớ điều gì?" : "Cô đọc trước, con đọc sau"}</h2>${recall ? `<div class="reader-memory-cues"><span>Who? · Ai?</span><span>Where? · Ở đâu?</span><span>${source.level==='a1'?'What? · Có gì?':'What happened? · Chuyện gì?'}</span></div><p>${source.level==='a1'?'Nhìn tranh và nói 1–2 câu ngắn bằng tiếng Anh. Con được nhìn gợi ý khi cần.':source.level==='b1'?'Nhìn tranh và kể 3–5 câu. Con thêm một lý do hoặc điều mình nghĩ nếu làm được.':'Nhìn tranh và kể 2–4 câu bằng tiếng Anh. Con được dùng lời của mình.'}</p><button data-action="reader-reveal">${reveal ? "Giấu" : "Xem"} gợi ý</button>${reveal ? textPage() : ""}` : textPage()}<div class="reader-record-controls"><button data-action="reader-listen" ${recording ? "disabled" : ""}>♫ Nghe mẫu</button><button class="story-primary" data-action="reader-record" ${recording ? "disabled" : ""}>🎙 ${p.takes[recall ? "retell" : "p" + p.page] ? "Thu lại" : "Ghi âm"}</button><button data-action="reader-stop" ${recording ? "" : "disabled"}>■ Dừng</button><span id="reader-record-clock">Tối đa 3 phút</span></div><p id="reader-status" class="reader-feedback" role="status">${e(status || "Con nghe mẫu, đọc to và nghe lại giọng mình nhé.")}</p><div id="reader-playback"></div>${transcriptHTML()}<details class="reader-own"><summary>Con gõ lời kể của riêng mình</summary><textarea id="reader-own-text" maxlength="700" rows="3" aria-label="Lời kể của Bông">${e(p.own)}</textarea></details><small class="reader-small">Bản thu lưu trên thiết bị. Đây là luyện đọc và ghi nhớ; không tự suy ra điểm phát âm.</small>`;
    ctx.layer(
      source.title[1],
      `<section class="storybook-reader ${currentBook?.realm === "fairy" ? "fairy-picture-book" : ""}" data-reading-mode="${e(p.mode)}" data-story-id="${e(source.id)}" style="--reader-colour:${e(source.colour || "#8647cc")};--reader-ink:${readerInk(source.colour || "#8647cc")}">${source.managedLevels?levelControl('reader-level',source.level,recording):''}<nav class="reader-tasks" aria-label="Chuyển hoạt động">${[
        ["read", "📖 Đọc & nghe"],
        ["quiz", "✦ Nhớ ý chính"],
        ["echo", "🎙 Con kể lại"],
      ]
        .map(
          ([mode, label]) =>
            `<button data-action="reader-mode" data-mode="${mode}" aria-pressed="${p.mode === mode}" ${recording ? "disabled" : ""}>${label}</button>`,
        )
        .join(
          "",
        )}<span>${source.level?source.level.toUpperCase()+' · ':''}${count()} trang · ${answered}/${source.questions.length} ý chính</span></nav><div class="reader-open-book"><aside class="reader-illustration">${pg.image ? `<img class="reader-source-image" src="${pg.image}" alt="${e(pg.imageAlt?.[1] || source.title[1])}">` : ctx.illustration(currentBook)}<div class="reader-character ${pg.image ? "has-source-image" : ""}">${source.mission?.person ? ctx.photo(source.mission) : ctx.character(pg.character || "belle")}<span>${e(pg.storyCharacter || source.mission?.npc || characterName(pg.character))}</span></div><div class="reader-picture-caption"><b>${e(source.title[0])}</b><span>${e(source.title[1])}</span></div>${(() => { const words = [...new Map([pg.key, ...(pg.vocabulary || [])].filter((item) => Array.isArray(item) && item[0]).map((item) => [item[0], item])).values()].slice(0, 3); return words.length ? `<div class="reader-vocabulary-strip" aria-label="Từ khóa có hình minh họa">${words.map(([en, vi]) => `<button data-action="reader-word" data-word="${e(en)}"><span aria-hidden="true">${e(vocabularyIcon(en))}</span><b>${e(en)}</b><small>${e(vi)}</small></button>`).join("")}</div>` : ""; })()}</aside><article class="reader-paper reader-page-turn">${content}</article></div>${source.credits ? `<details class="reader-source-credit"><summary>Tác giả, họa sĩ & giấy phép mở</summary><p>${e(source.credits.author)} · Minh họa: ${e(source.credits.illustrator)} · ${e(source.credits.license)}</p><p>${e(source.credits.changes)}</p><a href="${e(source.credits.url)}" target="_blank" rel="noopener noreferrer">Nguồn truyện</a> · <a href="${e(source.credits.licenseUrl)}" target="_blank" rel="noopener noreferrer">Giấy phép</a></details>` : ""}<div class="reader-word-dock" id="reader-word-dock" aria-live="polite"><span>Chạm một từ trong truyện để nghe cách đọc và xem nghĩa tiếng Việt.</span></div><footer class="reader-bottom"><button data-action="reader-prev" ${(p.mode === "quiz" ? p.quizAt : p.page) === 0 || recording ? "disabled" : ""}>${p.mode === "quiz" ? "Câu trước" : "Trang trước"}</button><div class="reader-page-dots" aria-label="Chọn trang truyện">${source.pages.map((_, i) => `<button data-action="reader-page" data-page="${i}" aria-label="Trang ${i + 1}" aria-pressed="${p.page === i}" ${recording ? "disabled" : ""}>${i + 1}</button>`).join("")}</div><button class="story-primary" data-action="reader-next" ${recording ? "disabled" : ""}>${p.mode === "read" && p.page === count() - 1 ? "Nhớ ý chính" : p.mode === "quiz" && p.quizAt === source.questions.length - 1 ? "Con kể lại" : p.mode === "quiz" ? "Câu tiếp" : p.mode === "echo" && p.page === count() - 1 ? "Khám phá thế giới" : "Trang tiếp"}</button><button data-action="reader-done" ${recording ? "disabled" : ""}>Vào bản đồ</button></footer></section>`,
      "story-reading-panel",
    );
    const own = $("#reader-own-text");
    if (own)
      own.oninput = () => {
        progress().own = own.value.slice(0, 700);
        save();
      };
    const transcriptInput = $("#reader-transcript");
    if(transcriptInput) transcriptInput.oninput=()=>{
      const take=progress().takes[recall?'retell':'p'+progress().page];
      if(!take||recording)return;
      take.transcript=transcriptInput.value.slice(0,4000);save();
      $("#reader-basic-feedback").innerHTML=speechFeedbackHTML(take.transcript,{model:page().en,readAlong:!recall});
    };
    if (p.mode === "echo" && !recording) loadTake();
  }
  function transcriptHTML() {
    const p=progress(),take=p.takes[recall?'retell':'p'+p.page],text=recording?liveText:take?.transcript||'';
    return `<p class="speech-capture-info">${e(speechNotice)}</p><section class="speech-transcript"><label for="reader-transcript">Lời Bông vừa nói · máy tự nghe</label><textarea id="reader-transcript" maxlength="4000" rows="3" ${recording?'readonly':''} placeholder="Chữ sẽ hiện khi con ghi âm. Con cũng có thể dùng micro tiếng Anh trên bàn phím.">${e(text)}</textarea><p id="reader-speech-status" role="status">${e(recording?speechStatus:'Con nghe lại và sửa chữ nếu máy nghe nhầm.')}</p><div id="reader-basic-feedback">${!recording&&take?speechFeedbackHTML(text,{model:page().en,readAlong:!recall}):''}</div></section>`;
  }
  function vocabularyIcon(word) {
    const icons = {
      ivy: "🌿", gate: "🚪", key: "🗝️", path: "🪨", dew: "💧", rose: "🌹", petal: "🌸", bee: "🐝", nectar: "🍯", fountain: "⛲", bloom: "🌷", castle: "🏰", mirror: "🪞", princess: "👸", queen: "👑", huntsman: "🏹", dwarfs: "⛏️", miners: "⛏️", mountain: "⛰️", apple: "🍎", sleep: "😴", prince: "🤴", horse: "🐎", woke: "🌤️", moonrise: "🌙", leaves: "🍃", flowers: "💐", flower: "🌼", cottage: "🏡", door: "🚪", garden: "🌼", exploration: "🔎", guest: "👋", kindly: "💗", listen: "👂", returns: "🏃", cares: "💞", kindness: "❤️", celebrate: "🎉", family: "👨‍👩‍👧",
      kitchen: "🍲", invitation: "💌", fairy: "🧚", wand: "🪄", carriage: "🛞", midnight: "🌌", dance: "💃", slipper: "👠", fits: "✅", chooses: "☝️", welcome: "🏡", fairies: "🧚", gift: "🎁", spindle: "🧵", promise: "🤞", safely: "🛟", brave: "🦁", wakes: "🌤️", kingdom: "🏰", tower: "🗼",
      ice: "❄️", sister: "👭", sisters: "👭", palace: "🏰", snow: "🌨️", journey: "🧭", afraid: "😟", help: "🤝", protect: "🛡️", love: "💖", summer: "☀️", friends: "👫", river: "🌊", branches: "🌿", nest: "🪺", bird: "🐦", safe: "🛟", rest: "😌", snack: "🍎", careful: "👀", animals: "🦊", home: "🏡", plan: "🗺️", comfortable: "🛋️", quiet: "🤫", shelf: "📚", books: "📖", fruit: "🍉", wash: "🧼", rain: "🌧️", inside: "🏠", belong: "🏡", team: "👥", "art room": "🎨", library: "📚", base: "🧱", bridge: "🌉", builder: "🧑‍🔧", share: "🫶", build: "🔨", explore: "🔎",
      woods: "🌲", forest: "🌲", house: "🏡", cottage: "🏡", bear: "🐻", bears: "🐻", porridge: "🥣", bowl: "🥣", bed: "🛏️",
      tower: "🏰", window: "🪟", song: "🎵", hair: "💇", plan: "🗺️", find: "🧭", free: "🕊️", familiar: "🎶", choose: "✨", explore: "🔎", path: "🛤️",
      dinosaur: "🦕", footprints: "🐾", ocean: "🌊", planet: "🪐", star: "⭐", doraemon: "🔵", friendship: "🤝",
    };
    return icons[String(word).toLowerCase()] || "✨";
  }
  function characterName(id) {
    return (
      {
        "snow-white": "Snow White",
        "mrs-potts": "Mrs Potts",
        "fairy-godmother": "Fairy Godmother",
        pocahontas: "Pocahontas",
        luna: "Luna",
        atlas: "Atlas",
      }[id] ||
      String(id || "Bạn kể chuyện").replace(/\b\w/g, (s) => s.toUpperCase())
    );
  }
  function highlight(line, index = null) {
    for (const el of document.querySelectorAll("[data-reader-line]")) {
      const active = Number(el.dataset.readerLine) === line;
      el.classList.toggle("is-reading", active);
      for (const token of el.querySelectorAll("[data-char]"))
        token.classList.toggle(
          "is-speaking-word",
          active &&
            index !== null &&
            Number(token.dataset.char) <= index &&
            index < Number(token.dataset.char) + token.textContent.length,
        );
    }
  }
  function stopListen() {
    request++;
    playing = false;
    media.stopRead();
    highlight(-1);
  }
  async function readPage(start = 0, only = false) {
    if (!source || recording) return;
    stopListen();
    const ticket = request,
      pg = page(),
      pageIndex = progress().page,
      lines = readingSentences(pg.en);
    playing = true;
    ctx.stopOtherAudio?.();
    const playLine = async (i) => {
      if (ticket !== request || !source) return;
      if (i >= lines.length) {
        playing = false;
        highlight(-1);
        const node = $("#reader-status") || $("#reader-listen-status");
        if (node) node.textContent = "Đến lượt Bông đọc theo nhé.";
        return;
      }
      const key = `${source.audioPrefix||source.id}-p${pageIndex}-s${i}`,
        src = (storyLevelAudio[key]||storyReaderAudio[key])?.src;
      highlight(i);
      await media.speak(lines[i], "en", {
        src,
        rate: speed,
        start: () => highlight(i),
        boundary: (char) => highlight(i, char),
        end: () =>
          only ? ((playing = false), highlight(-1)) : playLine(i + 1),
      });
    };
    await playLine(start);
  }
  async function inspect(wordValue, context = {}) {
    if (recording) return;
    stopListen();
    word = String(wordValue).slice(0, 70);
    const meaning = wordMeaning(word);
    let root = $("#reader-word-dock") || $("#story-inline-word-dock");
    if (!root) {
      const section = $(".story-task-work") || $(".story-panel");
      if (!section) return;
      root = document.createElement("aside");
      root.id = "story-inline-word-dock";
      root.className = "reader-word-dock reader-inline-guide";
      section.append(root);
    }
    root.innerHTML = `<div><b lang="en">${e(word)}</b><span>${meaning ? e(meaning) : "Xem nghĩa trong cả câu bên dưới."}</span></div><button data-action="reader-word-repeat">♫ Nghe từ</button>${meaning ? '<button data-action="reader-word-vietnamese">Nghe nghĩa Việt</button>' : ""}${!meaning && context.translation ? `<p>${e(context.translation)}</p>` : ""}`;
    root.dataset.meaning = meaning || "";
    ctx.stopOtherAudio?.();
    await media.speak(word, "en");
  }
  async function loadTake() {
    const p = progress(),
      take = p.takes[recall ? "retell" : "p" + p.page],
      ticket = request,
      id = source.id;
    if (!take) return;
    const r = await media.playback(take.clip);
    if (ticket !== request || source?.id !== id) return;
    const root = $("#reader-playback");
    if (!root) return;
    root.innerHTML = r
      ? `<label>Nghe lại giọng con<audio controls src="${r.url}" aria-label="Bản đọc của Bông"></audio></label><a href="${r.url}" download="Bong-${id}.${r.type.includes("mp4") ? "m4a" : "webm"}">Tải bản thu</a>`
      : "<p>Bản thu không còn trên thiết bị này. Con có thể ghi âm lại.</p>";
  }
  async function action(name, b, event) {
    if (media.busy() && !["reader-stop", "story-close"].includes(name)) {
      ctx.toast("Con dừng ghi âm trước khi đổi hoạt động nhé.");
      return;
    }
    if (name === "reader-word-repeat") {
      await media.speak(word, "en");
      return;
    }
    if (name === "reader-word-vietnamese") {
      const text = ($("#reader-word-dock") || $("#story-inline-word-dock"))
        ?.dataset.meaning;
      if (text) await media.speak(text, "vi");
      return;
    }
    if (name === "reader-word") {
      await inspect(b.dataset.word, {
        translation: b.closest?.("[data-translation]")?.dataset.translation,
      });
      return;
    }
    if (!source) return;
    if (media.busy() && !["reader-stop", "story-close"].includes(name)) {
      ctx.toast("Con dừng ghi âm trước khi đổi trang nhé.");
      return;
    }
    const p = progress();
    if(name==='reader-level'&&source.managedLevels&&['a1','a2','b1'].includes(b.dataset.level)){
      const next=opening;ctx.state().learning.storyLevel=b.dataset.level;save();ctx.levelChanged?.(b.dataset.level);open(next);return;
    }
    if (name === "reader-stop") {
      media.stopRecord();
      return;
    }
    if (name === "reader-listen") {
      await readPage();
      return;
    }
    if (name === "reader-line") {
      await readPage(Number(b.dataset.index), true);
      return;
    }
    if (name === "reader-dialogue-line") {
      const line = page().dialogue?.[Number(b.dataset.index)];
      if (!line) return;
      stopListen();
      ctx.stopOtherAudio?.();
      await media.speak(line.en, "en", { rate: speed });
      return;
    }
    if (name === "reader-original-audio" && source.mission) {
      stopListen();
      ctx.stopOtherAudio?.();
      await media.speak(source.mission.story[0], "en", {
        src: missionAudio(source.mission,"en")?.src,
        rate: speed,
      });
      return;
    }
    if (name === "reader-page-vietnamese") {
      stopListen();
      ctx.stopOtherAudio?.();
      await media.speak(page().vi, "vi", {
        src: (storyLevelAudio[`${source.audioPrefix||source.id}-p${p.page}-vi`]||storyReaderAudio[`${source.audioPrefix||source.id}-p${p.page}-vi`])?.src,
        rate: speed,
      });
      return;
    }
    if (name === "reader-question-listen") {
      await media.speak(source.questions[p.quizAt].q[0]);
      return;
    }
    if (name === "reader-record") {
      stopListen();
      ctx.stopOtherAudio?.();
      const id = source.id,
        slot = recall ? "retell" : "p" + p.page;
      recording = true;liveText=speechStatus="";
      await media.record({
        id,
        slot,
        onStart: (stage) => {
          status =
            stage === "pending"
              ? "Đang xin quyền micro…"
              : "Bông đang đọc. Bấm Dừng khi xong nhé.";
          render();
        },
        onTranscript: text=>{liveText=text;const node=$("#reader-transcript");if(node)node.value=text},
        onSpeechStatus: text=>{speechStatus=text;const node=$("#reader-speech-status");if(node)node.textContent=text},
        onClock: (seconds) => {
          const el = $("#reader-record-clock");
          if (el) el.textContent = seconds + " / 180 giây";
        },
        onSaved: (take) => {
          if (source?.id !== id) return;
          progress().takes[slot] = take;
          recording = false;
          status = take.local
            ? "✓ Đã lưu bản thu. "+(take.transcript?"Đã có bản chữ và góp ý bên dưới.":"Chưa nhận được chữ; con có thể thu lại hoặc dùng micro trên bàn phím.")
            : "Đã thu trong phiên. Con tải bản thu để giữ lại nhé.";
          save();
          render();
          ctx.report?.({
            type: "recording",
            title:
              source.title[1] +
              " · " +
              (slot === "retell" ? "Kể lại" : "Đọc trang " + (p.page + 1)),
            unscored: 1,
            key: take.clip,
          });
        },
        onError: (message) => {
          recording = false;
          status = message;
          render();
        },
      });
      return;
    }
    stopListen();
    quizNotice = "";
    if (
      name === "reader-mode" &&
      ["read", "quiz", "echo"].includes(b.dataset.mode)
    )
      p.mode = b.dataset.mode;
    else if (name === "reader-page") {
      const n = Number(b.dataset.page);
      if (Number.isInteger(n) && source.pages[n]) {
        p.page = n;
        p.mode = "read";
      }
    } else if (name === "reader-prev") {
      if (p.mode === "quiz") p.quizAt = Math.max(0, p.quizAt - 1);
      else { p.page = Math.max(0, p.page - 1); p.mode = "read"; }
    } else if (name === "reader-next") {
      if (p.mode === "quiz") {
        if (p.quizAt < source.questions.length - 1) p.quizAt++;
        else {
          p.mode = "echo";
          recall = true;
        }
      } else if (p.page < count() - 1) p.page++;
      else if (p.mode === "read") {
        p.mode = "quiz";
        p.quizAt = 0;
      } else {
        close(true);
        return;
      }
    } else if (name === "reader-answer") {
      const i = Number(b.dataset.index),
        q = source.questions[p.quizAt];
      if (Number.isInteger(i) && q.options[i]) {
        p.answers[p.quizAt] = i;
        if (source.mission) ctx.missionAnswer?.(source.mission, p.answers);
        quizNotice =
          i === q.correct
            ? "✓ Đúng rồi! Con thử kể lại bằng lời của mình nhé."
            : "Mình thử lại nhé. Con có thể mở trang truyện để tìm ý.";
      }
    } else if (name === "reader-question") {
      const i = Number(b.dataset.index);
      if (source.questions[i]) p.quizAt = i;
    } else if (name === "reader-translation") showVi = !showVi;
    else if (name === "reader-speed") speed=source.level==='a1'?(speed===.85?.7:.85):(speed===1?.8:1);
    else if (name === "reader-recall") {
      recall = !recall;
      reveal = false;
    } else if (name === "reader-reveal") reveal = !reveal;
    else if (name === "reader-done") {
      close(true);
      return;
    }
    save();
    render();
    if (name === "reader-answer") {
      const target = $(".reader-clue") || $(".reader-feedback");
      target?.scrollIntoView?.({block:"center"});
    }
  }
  function close(done = false) {
    const back = returnTo;
    leave();
    ctx.closeLayer();
    back?.(done);
  }
  function leave() {
    request++;
    media.leave();
    source = null;
    opening = null;
    recording = false;
    playing = false;
    returnTo = null;
  }
  return {
    open,
    action,
    inspect,
    leave,
    close,
    active: () => !!source,
    busy: () => media.busy(),
  };
}
