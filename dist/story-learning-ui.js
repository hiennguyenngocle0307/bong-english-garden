import {missionAudio} from './story-levels.js?v=kids-levels-20261130-r1';
import { readerWords, readingSentences } from "./story-reader.js?v=kids-levels-20261130-r1";
import { lifePortraits } from "./life-portraits.js?v=kids-levels-20261130-r1";
import { storyAudio } from "./story-audio.js?v=kids-levels-20261130-r1";
import { readingScore } from "./story-learning.js?v=opposites-150-20261201-r1";
const e = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const pair = (p, tag = "p", cls = "") =>
  `<${tag} class="story-en ${cls}" lang="en">${readerWords(p[0], { translation: p[1] })}</${tag}><${tag} class="story-vi ${cls}" lang="vi">${e(p[1])}</${tag}>`;
export function storyAudioPanel(m) {
  const hasMp3=!!missionAudio(m,"en")||!!missionAudio(m,"vi");
  return `<section class="story-audio-panel"><div><b>♫ Nghe truyện & bài học</b><small>${hasMp3?"MP3 khi có sẵn · nếu chưa có, thiết bị sẽ đọc bằng giọng tích hợp.":"Giọng đọc tích hợp trên thiết bị · không cần khóa API."} ${m.virtue ? "Gồm truyện và bài học đức tính" : "English / Tiếng Việt"}</small></div><div class="story-audio-buttons">${[
    "en",
    "vi",
  ]
    .map((lang) => {
      const a = missionAudio(m,lang);
      return `<button data-action="story-audio" data-mission="${m.id}" data-lang="${lang}">${lang === "en" ? "♫ Nghe English" : "♫ Nghe tiếng Việt"}</button>${a?`<a href="${a.src}" download="${m.id}-${lang}.mp3">Tải MP3 ${lang.toUpperCase()}</a>`:"<small>Đọc bằng giọng thiết bị</small>"}`;
    })
    .join(
      "",
    )}</div>${missionAudio(m,"en")?`<audio id="story-narration" src="${missionAudio(m,"en").src}" controls preload="none" aria-label="Nghe truyện"></audio>`:'<audio id="story-narration" hidden preload="none" aria-label="Nghe truyện"></audio>'}</section>`;
}
export function portraitCredit(m) {
  const p = lifePortraits[m.person];
  return p
    ? `<details class="story-photo-credit"><summary>Nguồn ảnh chân dung</summary><p>${e(p.caption)} · ${e(p.artist)}<br>${e(p.license)}</p><a href="${e(p.file)}" target="_blank" rel="noopener noreferrer">Trang ảnh & ghi công đầy đủ</a></details>`
    : "";
}
export function renderLifeLesson(m, state, tab = "story", question = 0, lineIndex = -1) {
  const r = state.learning.reading[m.id] || { answers: [], submitted: false },
    score = readingScore(state, m),
    q = m.reading[question];
  const paragraphs=text=>m.level==='a1'?readingSentences(text):text.split("\n\n");
  let sentenceCursor=0;
  const words={
    pasteur:[["🦠","germs","vi trùng"],["🔬","microscope","kính hiển vi"],["🧫","microbes","vi sinh vật"],["🧪","experiment","thí nghiệm"],["💉","vaccine","vắc-xin"]],
    musk:[["🚀","rocket","tên lửa"],["🪐","space","không gian"],["🧑‍🔧","engineer","kỹ sư"],["🧪","test","thử nghiệm"],["🤝","team","đội ngũ"]],
    curie:[["⚛️","science","khoa học"],["🧪","experiment","thí nghiệm"],["📓","research","nghiên cứu"],["🤝","team","đội ngũ"]],
    edison:[["💡","invention","phát minh"],["🧪","experiment","thí nghiệm"],["🔧","improve","cải tiến"],["🤝","team","đội ngũ"]],
    goodall:[["🐒","chimpanzee","tinh tinh"],["🌳","forest","rừng"],["🔎","observe","quan sát"],["🌿","protect","bảo vệ"]],
  };
  const keyWords=words[m.person]||[["📖","learn","học hỏi"],["💡","idea","ý tưởng"],["🧭","explore","khám phá"]];
  const storyText=paragraphs(m.story[0]).map((p)=>readingSentences(p).map((sentence)=>{
    const i=sentenceCursor++;
    return `<p lang="en" class="story-life-sentence ${i===lineIndex?"is-current":""}"><button class="story-life-line-play" data-action="story-life-line" data-index="${i}" aria-label="Nghe câu ${i+1}">♫</button>${readerWords(sentence, { translation: m.story[1] })}</p>`;
  }).join("")).join("");
  let body = "";
  if (tab === "story")
    body = `<div class="story-bilingual-pages"><article><h3 lang="en">A life to explore</h3>${storyText}</article><article><h3 lang="vi">Một cuộc đời để khám phá</h3>${paragraphs(m.story[1])
      .map((s) => `<p lang="vi">${e(s)}</p>`)
      .join(
        "",
      )}</article></div><section class="story-life-vocabulary" aria-label="Từ vựng có hình"><h3>Words to remember · Từ quan trọng</h3><p>Chạm vào một hình để nghe từ tiếng Anh.</p><div>${keyWords.map(([icon,en,vi])=>`<button data-action="story-life-word" data-word="${e(en)}"><span aria-hidden="true">${icon}</span><b lang="en">${e(en)}</b><small lang="vi">${e(vi)}</small></button>`).join("")}</div></section><button class="story-primary" data-action="story-life-tab" data-tab="virtue">Khám phá đức tính qua việc nhỏ</button>`;
  if (tab === "virtue")
    body = `<section class="story-virtue"><span>GOOD HABITS · ĐỨC TÍNH TRONG CUỘC SỐNG</span>${pair(m.virtue.name, "h3")}<div class="story-virtue-meaning">${pair(m.virtue.meaning)}</div><div class="story-virtue-example"><b>BÔNG THỬ TRONG MỘT VIỆC NHỎ</b>${pair(m.virtue.example)}</div><p class="story-small">Bài học chọn một thói quen có ích để con thử. Nổi tiếng không đồng nghĩa mọi lựa chọn của một người đều đúng.</p><button class="story-primary" data-action="story-life-tab" data-tab="test">Thử thách đọc hiểu · 3 câu</button></section>`;
  if (tab === "test")
    body = `<section class="story-reading-test"><nav class="story-reading-steps" aria-label="Câu đọc hiểu">${m.reading.map((_, i) => `<button data-action="story-reading-question" data-index="${i}" aria-pressed="${question === i}">Câu ${i + 1}${r.submitted ? (r.answers[i] === m.reading[i].correct ? " ✓" : " · thử lại") : r.answers[i] != null ? " ●" : ""}</button>`).join("")}</nav>${pair(q.q, "h3")}<div class="story-reading-options">${q.options.map((o, i) => `<button data-action="story-reading-answer" data-question="${question}" data-index="${i}" aria-pressed="${r.answers[question] === i}" class="${r.submitted && i === q.correct ? "answer-correct" : ""}"><span class="story-reading-option-letter">${String.fromCharCode(65 + i)}</span><span class="story-reading-option-copy"><span class="story-en" lang="en">${e(o[0])}</span><span class="story-vi" lang="vi">${e(o[1])}</span></span></button>`).join("")}</div>${r.submitted ? `<div class="story-reading-explanation ${r.answers[question] === q.correct ? "correct" : "retry"}" role="status"><b>${r.answers[question] === q.correct ? "✓ Con đã hiểu ý này" : "Mình cùng xem vì sao nhé"}</b>${pair(q.why || m.fact)}</div>` : ""}<div class="story-reading-footer"><b>${r.submitted ? `Đọc hiểu: ${score}/3 câu đúng` : "Con chọn câu trả lời rồi chuyển câu tiếp nhé."}</b>${question < 2 ? `<button data-action="story-reading-question" data-index="${question + 1}">Câu tiếp</button>` : ""}<button class="story-primary" data-action="story-reading-submit" ${[0, 1, 2].every((i) => Number.isInteger(r.answers[i])) ? "" : "disabled"}>Chấm đọc hiểu</button>${score === 3 ? (state.completed.includes(m.id) ? '<button class="story-primary" data-action="story-read">Về kỷ niệm của con</button>' : '<button class="story-primary" data-action="story-read">Đến lượt con phỏng vấn</button>') : ""}</div><p class="story-small">Chấm tự động phần đọc hiểu. Con được xem giải thích, sửa lựa chọn và chấm lại; phần nói dùng bản thu của con.</p></section>`;
  return `<div class="story-life-reader"><nav class="story-life-tabs" aria-label="Đọc truyện và làm bài">${[
    ["story", "Đọc Anh & Việt"],
    ["virtue", "Hiểu đức tính"],
    ["test", "Test đọc hiểu"],
  ]
    .map(
      ([id, name]) =>
        `<button data-action="story-life-tab" data-tab="${id}" aria-pressed="${tab === id}">${name}</button>`,
    )
    .join("")}</nav>${tab === "story" ? storyAudioPanel(m) : ""}${body}</div>`;
}
export { renderSpelling } from "./story-spelling-ui.js?v=opposites-150-20261201-r1";
