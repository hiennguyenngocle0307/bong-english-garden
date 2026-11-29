import { lifePortraits } from "./life-portraits.js?v=details-spelling-20261129";
import { storyAudio } from "./story-audio.js?v=details-spelling-20261129";
import { readingScore, spellingScenes, spellingArt } from "./story-learning.js?v=details-spelling-20261129";
const e = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const pair = (p, tag = "p", cls = "") =>
  `<${tag} class="story-en ${cls}" lang="en">${e(p[0])}</${tag}><${tag} class="story-vi ${cls}" lang="vi">${e(p[1])}</${tag}>`;
export function storyAudioPanel(m) {
  return `<section class="story-audio-panel"><div><b>♫ Truyện có file MP3</b><small>Giọng đọc tổng hợp · ${m.virtue ? "gồm truyện và bài học đức tính" : "English / Tiếng Việt"}</small></div><div class="story-audio-buttons">${[
    "en",
    "vi",
  ]
    .map((lang) => {
      const a = storyAudio[m.id + "-" + lang];
      return a
        ? `<button data-action="story-audio" data-mission="${m.id}" data-lang="${lang}">${lang === "en" ? "Nghe English" : "Nghe tiếng Việt"}</button><a href="${a.src}" download="${m.id}-${lang}.mp3">Tải MP3 ${lang.toUpperCase()}</a>`
        : "";
    })
    .join(
      "",
    )}</div><audio id="story-narration" src="${storyAudio[m.id+'-en']?.src||''}" controls preload="none" aria-label="Nghe truyện"></audio></section>`;
}
export function portraitCredit(m) {
  const p = lifePortraits[m.person];
  return p
    ? `<details class="story-photo-credit"><summary>Nguồn ảnh chân dung</summary><p>${e(p.caption)} · ${e(p.artist)}<br>${e(p.license)}</p><a href="${e(p.file)}" target="_blank" rel="noopener noreferrer">Trang ảnh & ghi công đầy đủ</a></details>`
    : "";
}
export function renderLifeLesson(m, state, tab = "story", question = 0) {
  const r = state.learning.reading[m.id] || { answers: [], submitted: false },
    score = readingScore(state, m),
    q = m.reading[question];
  let body = "";
  if (tab === "story")
    body = `<div class="story-bilingual-pages"><article><h3 lang="en">A life to explore</h3>${m.story[0]
      .split("\n\n")
      .map((s) => `<p lang="en">${e(s)}</p>`)
      .join(
        "",
      )}</article><article><h3 lang="vi">Một cuộc đời để khám phá</h3>${m.story[1]
      .split("\n\n")
      .map((s) => `<p lang="vi">${e(s)}</p>`)
      .join(
        "",
      )}</article></div><button class="story-primary" data-action="story-life-tab" data-tab="virtue">Khám phá đức tính qua việc nhỏ</button>`;
  if (tab === "virtue")
    body = `<section class="story-virtue"><span>GOOD HABITS · ĐỨC TÍNH TRONG CUỘC SỐNG</span>${pair(m.virtue.name, "h3")}<div class="story-virtue-meaning">${pair(m.virtue.meaning)}</div><div class="story-virtue-example"><b>BÔNG THỬ TRONG MỘT VIỆC NHỎ</b>${pair(m.virtue.example)}</div><p class="story-small">Bài học chọn một thói quen có ích để con thử. Nổi tiếng không đồng nghĩa mọi lựa chọn của một người đều đúng.</p><button class="story-primary" data-action="story-life-tab" data-tab="test">Thử thách đọc hiểu · 3 câu</button></section>`;
  if (tab === "test")
    body = `<section class="story-reading-test"><nav class="story-reading-steps" aria-label="Câu đọc hiểu">${m.reading.map((_, i) => `<button data-action="story-reading-question" data-index="${i}" aria-pressed="${question === i}">Câu ${i + 1}${r.submitted ? (r.answers[i] === m.reading[i].correct ? " ✓" : " · thử lại") : r.answers[i] != null ? " ●" : ""}</button>`).join("")}</nav>${pair(q.q, "h3")}<div class="story-reading-options">${q.options.map((o, i) => `<button data-action="story-reading-answer" data-question="${question}" data-index="${i}" aria-pressed="${r.answers[question] === i}" class="${r.submitted && i === q.correct ? "answer-correct" : ""}"><span>${String.fromCharCode(65 + i)}</span><div>${pair(o, "span")}</div></button>`).join("")}</div>${r.submitted ? `<div class="story-reading-explanation ${r.answers[question] === q.correct ? "correct" : "retry"}" role="status"><b>${r.answers[question] === q.correct ? "✓ Con đã hiểu ý này" : "Mình cùng xem vì sao nhé"}</b>${pair(q.why || m.fact)}</div>` : ""}<div class="story-reading-footer"><b>${r.submitted ? `Đọc hiểu: ${score}/3 câu đúng` : "Con chọn câu trả lời rồi chuyển câu tiếp nhé."}</b>${question < 2 ? `<button data-action="story-reading-question" data-index="${question + 1}">Câu tiếp</button>` : ""}<button class="story-primary" data-action="story-reading-submit" ${[0, 1, 2].every((i) => Number.isInteger(r.answers[i])) ? "" : "disabled"}>Chấm đọc hiểu</button>${score === 3 ? '<button class="story-primary" data-action="story-read">Đến lượt con phỏng vấn</button>' : ""}</div><p class="story-small">Chấm tự động phần đọc hiểu. Con được xem giải thích, sửa lựa chọn và chấm lại; phần nói dùng bản thu của con.</p></section>`;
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
export function renderSpelling(state, choice) {
  const scene =
      spellingScenes.find((s) => s.id === choice.scene) || spellingScenes[0],
    item = scene.words[choice.index] || scene.words[0],
    r = state.learning.spelling[item.id] || {},
    done = scene.words.filter(
      (w) => state.learning.spelling[w.id]?.mastered,
    ).length,
    answer = choice.result;
  const art = spellingArt(item)
    .replace(
      /aria-label="[^"]*"/,
      'aria-label="Minh họa ' + e(item.meaning) + '"',
    )
    .replace(/<title>.*?<\/title>/, "<title>" + e(item.meaning) + "</title>");
  return `<div class="story-spelling-layout"><nav class="story-spelling-places">${spellingScenes.map((s) => `<button data-action="story-spelling-scene" data-scene="${s.id}" aria-pressed="${scene.id === s.id}"><b lang="en">${s.en}</b><span>${s.vi}</span><small>${s.words.filter((w) => state.learning.spelling[w.id]?.mastered).length}/8 từ đã nhớ</small></button>`).join("")}</nav><article class="story-spelling-card"><div class="story-spelling-art">${art}<span>${e(scene.vi)} · ${choice.index + 1}/8</span></div><div class="story-spelling-work"><span class="story-eyebrow">LOOK · LISTEN · TYPE · USE YOUR WORD</span><h3>Con gõ từ tiếng Anh nhé</h3><p class="story-spelling-clue">${e(item.meaning)} <small>${item.word.length} chữ cái</small></p><button data-action="story-spelling-listen">♫ Nghe từ</button><audio id="spelling-audio" preload="none"></audio><form id="story-spelling-form"><label for="story-spelling-answer">Từ con nhớ<input id="story-spelling-answer" type="text" maxlength="40" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${e(choice.typed || "")}" ${answer?.correct ? "disabled" : ""}></label><button type="submit" class="story-primary" ${answer?.correct ? "disabled" : ""}>Kiểm tra từ</button></form>${choice.hint && !answer?.correct ? `<p class="story-spelling-hint">Bắt đầu bằng <b>${item.word.slice(0, 2)}</b> · ${item.word.length} chữ cái. Con thử nhớ phần còn lại.</p>` : ""}${answer ? `<div class="story-spelling-result ${answer.correct ? "correct" : "retry"}" role="status"><b>${answer.correct ? "✓ Đúng rồi! Con dùng từ trong một ý của mình nhé." : "Mình sửa từng chữ rồi gõ lại nhé."}</b>${!answer.correct ? `<div class="story-spelling-letters" aria-label="Cách viết đúng">${[...item.word].map((c, i) => `<span class="${c === answer.typed?.[i] ? "matched" : "fix"}">${c}</span>`).join("")}</div><p>Con đã gõ: ${e(answer.typed || "(chưa có chữ)")}. Chữ được tô khác là chỗ cần chú ý; con được thử lại.</p>` : ""}</div>` : ""}<div class="story-spelling-actions"><button data-action="story-spelling-hint">Gợi ý hai chữ đầu</button><button data-action="story-spelling-next" ${answer?.correct ? "" : "disabled"}>Từ tiếp theo</button></div><div class="story-spelling-context"><b>MAKE IT YOURS · THÀNH LỜI CỦA CON</b>${pair([scene.frame.replace("___", answer?.correct ? item.word : "…"), scene.frameVi.replace("___", item.meaning)])}<label>Con viết một câu hoặc câu chuyện nhỏ<textarea id="story-spelling-sentence" rows="2" maxlength="350" placeholder="Con tự nghĩ ý nhé…">${e(r.draft || "")}</textarea></label><small>Câu riêng được lưu để tập nói; không ép con chép một đáp án duy nhất.</small></div><p class="story-small">${done}/8 từ đã nhớ ở nơi này. Từ cần luyện lại sẽ xuất hiện trước khi ôn cả bộ.</p></div></article></div>`;
}
