import { examSpreadCrops, examWordBanks } from "./exam-spread-data.js?v=kids-levels-20261130-r1";
export const wantsExamSplit = (mode, part) =>
  mode === "listening"
    ? part === 2
    : mode === "reading" && [2, 4, 5].includes(part);
export function examAnswerPane({
  paper,
  level,
  mode,
  part,
  pages,
  source,
  fields,
  answers,
  escapeHTML: e,
  disabled = false,
}) {
  const bank = examWordBanks[`${paper}/${level}/${mode}/${part}`] || [];
  const grouped = new Map();
  for (const p of pages)
    for (const f of fields(p)) {
      if (!grouped.has(f.key)) grouped.set(f.key, []);
      grouped.get(f.key).push(f);
    }
  return `<header><div><small>HAI KHUNG SONG SONG</small><h2>Part ${part} · Trả lời</h2></div><span>Đề và ví dụ ở bên trái ↔</span></header>${bank.length ? `<section class="room-word-bank"><b>Từ trong khung đề gốc</b><p>${bank.map(e).join(" · ")}</p><small>Con gõ hoặc chọn từ gợi ý trong từng ô.</small><datalist id="room-source-wordbank">${bank.map((word) => `<option value="${e(word)}"></option>`).join("")}</datalist></section>` : ""}<div class="room-answer-cards">${[
    ...grouped,
  ]
    .map(([key, ff]) => {
      const f = ff[0],
        q = Number(key.split("-")[1]) + 1,
        v = String(answers[key] || ""),
        crop = examSpreadCrops[`${paper}/${level}/${mode}/${key}`];
      const cropHTML = crop
        ? `<svg class="room-question-crop" viewBox="${crop.rect[0] * 1000} ${crop.rect[1] * 1414} ${crop.rect[2] * 1000} ${crop.rect[3] * 1414}" role="img" aria-label="Câu ${q} trong đề gốc"><image href="${e(source(crop.page))}" width="1000" height="1414"/></svg>`
        : "";
      const choices =
        f.kind === "choice"
          ? ff.map((x) => x.value)
          : f.options ||
            (mode === "reading" && level === "starters" && part === 2
              ? ["yes", "no"]
              : null);
      const control = choices
        ? `<div class="room-answer-options">${[...new Set(choices)].map((value) => `<button data-action="exam-choice" data-key="${key}" data-value="${e(value)}" aria-pressed="${v.toLowerCase() === String(value).toLowerCase()}" class="${v.toLowerCase() === String(value).toLowerCase() ? "selected" : ""}" ${disabled ? "disabled" : ""}>${e(value)}</button>`).join("")}</div>`
        : f.kind === "longtext"
          ? `<textarea data-answer="${key}" maxlength="4000" aria-label="Câu ${q}" ${disabled ? "disabled" : ""}>${e(v)}</textarea>`
          : `<input ${bank.length ? 'list="room-source-wordbank"' : ""} data-answer="${key}" aria-label="Câu ${q}" value="${e(v)}" maxlength="160" autocomplete="off" spellcheck="false" ${disabled ? "disabled" : ""}>`;
      return `<article class="room-answer-card" data-dock-question="${key}"><label><b>Câu ${q}</b>${cropHTML}${control}</label></article>`;
    })
    .join(
      "",
    )}</div><p class="room-split-note">Con được đổi câu trả lời trước khi nộp. Bài làm tự lưu; hai khung dùng cùng một đáp án.</p>`;
}
