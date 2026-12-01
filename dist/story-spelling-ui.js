import {
  spellingScenes,
  spellingArt,
} from "./story-learning.js?v=opposites-150-20261201-r1";
import { wordContexts } from "./story-word-contexts.js?v=kids-levels-20261130-r1";
const e = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const pair = (p) =>
  `<p class="story-en" lang="en">${e(p[0])}</p><p class="story-vi" lang="vi">${e(p[1])}</p>`;
export function renderSpelling(state, choice) {
  const scene =
      spellingScenes.find((s) => s.id === choice.scene) || spellingScenes[0],
    item = scene.words[choice.index] || scene.words[0],
    r = state.learning.spelling[item.id] || {},
    answer = choice.result,
    using = answer?.correct,
    context = wordContexts[item.word],
    done = scene.words.filter(
      (w) => state.learning.spelling[w.id]?.mastered,
    ).length;
  const art = spellingArt(item)
    .replace(
      /aria-label="[^"]*"/,
      'aria-label="Minh họa ' + e(item.meaning) + '"',
    )
    .replace(/<title>.*?<\/title>/, "<title>" + e(item.meaning) + "</title>");
  return `<div class="story-spelling-layout"><nav class="story-spelling-places" aria-label="Nơi luyện gõ">${spellingScenes.map((s) => `<button data-action="story-spelling-scene" data-scene="${s.id}" aria-pressed="${scene.id === s.id}"><b lang="en">${s.en}</b><span>${s.vi}</span><small>${s.words.filter((w) => state.learning.spelling[w.id]?.mastered).length}/8 từ đã gõ đúng</small></button>`).join("")}</nav><article class="story-spelling-card ${using ? "is-using" : ""}"><div class="story-spelling-art">${art}<span>${e(scene.vi)} · ${choice.index + 1}/8</span></div><div class="story-spelling-work"><nav class="spelling-stage" aria-label="Bước luyện từ"><span class="${using ? "" : "current"}">1. Nhớ & gõ từ</span><span class="${using ? "current" : ""}">2. Dùng từ trong cuộc sống</span></nav>${using ? `<div class="spelling-recall-done" role="status"><span>✓ Con đã gõ đúng</span><h3 lang="en">${e(item.word)}</h3><p>${e(item.meaning)}</p></div>` : `<h3>Con gõ từ tiếng Anh nhé</h3><p class="spelling-worked-example">Ví dụ đã làm: <b>orange</b> viết là <b>o-r-a-n-g-e</b>. Con nhìn tranh, nghe rồi gõ từ của mình.</p><p class="story-spelling-clue">${e(item.meaning)} <small>${item.word.length} chữ cái</small></p>`}<button data-action="story-spelling-listen">♫ Nghe từ</button><audio id="spelling-audio" preload="none"></audio>${using ? "" : `<form id="story-spelling-form"><label for="story-spelling-answer">Từ con nhớ<input id="story-spelling-answer" type="text" maxlength="40" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${e(choice.typed || "")}"></label><button type="submit" class="story-primary">Kiểm tra từ</button></form>${choice.empty ? '<p class="story-spelling-hint" role="status">Con gõ ít nhất một chữ để thử nhé. Chưa tính là một lượt làm.</p>' : ""}${choice.hint ? `<p class="story-spelling-hint">Bắt đầu bằng <b>${item.word.slice(0, 2)}</b> · ${item.word.length} chữ cái. Con thử nhớ phần còn lại.</p>` : ""}${answer ? `<div class="story-spelling-result retry" role="status"><b>Mình sửa từng chữ rồi gõ lại nhé.</b><div class="story-spelling-letters" aria-label="Cách viết đúng">${[...item.word].map((c, i) => `<span class="${c === answer.typed?.[i] ? "matched" : "fix"}">${c}</span>`).join("")}</div><p>Con đã gõ: ${e(answer.typed)} (${answer.typed.length} chữ). Từ cần ${item.word.length} chữ; mình so từ chữ thứ ${Math.min(answer.prefix + 1, item.word.length)} nhé.</p></div>` : ""}`}${using ? `<div class="story-spelling-context"><b>MAKE IT YOURS · TRÒ CHUYỆN THEO Ý CON</b>${pair(context.prompt)}<details class="spelling-models"><summary>Xem hai cách trả lời mẫu</summary><p>Con chọn ý riêng; không cần chép giống mẫu nhé.</p>${context.examples.map((example, i) => `<div>${pair(example)}<button data-action="story-spelling-context-listen" data-index="${i}">♫ Nghe mẫu ${i + 1}</button></div>`).join("")}</details><label>Con viết câu trả lời hoặc câu chuyện nhỏ<textarea id="story-spelling-sentence" rows="3" maxlength="350" placeholder="Con tự nghĩ ý nhé…">${e(r.draft || "")}</textarea></label><button data-action="story-spelling-read-own">♫ Nghe câu con vừa viết</button><small>Câu riêng tự lưu để tập nói. Con được thay ý; phần này không tự chấm ngữ pháp hay phát âm.</small></div>` : ""}<div class="story-spelling-actions">${using ? "" : '<button data-action="story-spelling-hint">Gợi ý hai chữ đầu</button>'}<button data-action="story-spelling-next" ${using ? "" : "disabled"}>Từ tiếp theo</button></div><p class="story-small">${done}/8 từ đã gõ đúng ở nơi này. Từ cần luyện lại xuất hiện trước khi ôn cả bộ.</p></div></article></div>`;
}
