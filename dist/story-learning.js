import { sanitizePictureProgress } from "./story-picture-state.js?v=opposites-150-20261201-r1";
import { sanitizeReaderProgress } from "./story-reader-state.js?v=kids-levels-20261130-r1";
import { flashcardIllustration } from "./flashcard-art.js?v=kids-levels-20261130-r1";
export const spellingScenes = [
  [
    "kitchen",
    "Rainbow kitchen",
    "Bếp cầu vồng",
    "apple|quả táo,banana|quả chuối,bread|bánh mì,milk|sữa,water|nước,plate|cái đĩa,spoon|cái thìa,kitchen|nhà bếp",
    "Could I have some ___, please?",
    "Cho mình xin một ít ___ nhé?",
  ],
  [
    "school",
    "Story school",
    "Trường kể chuyện",
    "book|quyển sách,pencil|bút chì,ruler|thước kẻ,teacher|giáo viên,school|trường học,chair|cái ghế,table|cái bàn,window|cửa sổ",
    "I noticed the ___ in our story classroom.",
    "Mình để ý ___ trong lớp kể chuyện.",
  ],
  [
    "pets",
    "Caring pet clinic",
    "Phòng khám thú cưng",
    "cat|con mèo,dog|con chó,rabbit|con thỏ,bird|con chim,fish|con cá,tail|cái đuôi,vet|bác sĩ thú y,animal|con vật",
    "Tell me something about the ___.",
    "Kể mình một điều về ___.",
  ],
  [
    "boutique",
    "Creative boutique",
    "Tiệm thời trang",
    "dress|váy liền,shirt|áo sơ mi,skirt|chân váy,shoes|giày,boots|bốt,hat|mũ,jacket|áo khoác,coat|áo choàng",
    "Where would you wear a new ___?",
    "Con sẽ mặc hoặc đội ___ mới ở đâu?",
  ],
  [
    "park",
    "Friendship playground",
    "Công viên tình bạn",
    "park|công viên,tree|cây,flower|bông hoa,ball|quả bóng,bike|xe đạp,kite|cái diều,garden|khu vườn,sun|mặt trời",
    "Make a park story using the word ___.",
    "Kể chuyện công viên với từ ___.",
  ],
  [
    "farm",
    "Little learning farm",
    "Nông trại học hỏi",
    "farm|nông trại,cow|con bò,sheep|con cừu,horse|con ngựa,chicken|con gà,carrot|cà rốt,potato|khoai tây,rain|mưa",
    "What can you tell a farmer about ___?",
    "Con có thể nói với bác nông dân điều gì về ___?",
  ],
].map(([id, en, vi, list, frame, frameVi]) => ({
  id,
  en,
  vi,
  frame,
  frameVi,
  words: list.split(",").map((s, i) => {
    const [word, meaning] = s.split("|");
    return { id: id + "-" + i, word, meaning, scene: id };
  }),
}));
export const spellingWords = spellingScenes.flatMap((s) => s.words);
export function normalizeSpelling(s) {
  return String(s ?? "")
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}
export function checkSpelling(item, text) {
  const typed = normalizeSpelling(text),
    correct = typed === item.word;
  let prefix = 0;
  while (
    prefix < typed.length &&
    prefix < item.word.length &&
    typed[prefix] === item.word[prefix]
  )
    prefix++;
  return { correct, prefix, expected: item.word };
}
export function sanitizeLearning(raw = {}) {
  raw = raw && typeof raw === "object" ? raw : {};
  const spelling = {};
  for (const w of spellingWords) {
    const r = raw.spelling?.[w.id];
    if (!r || typeof r !== "object") continue;
    const attempts = Number.isSafeInteger(r.attempts)
      ? Math.max(0, Math.min(999, r.attempts))
      : 0;
    spelling[w.id] = {
      attempts,
      mastered: r.mastered === true && attempts > 0,
      draft: typeof r.draft === "string" ? r.draft.slice(0, 350) : "",
      answerDraft:
        typeof r.answerDraft === "string" ? r.answerDraft.slice(0, 40) : "",
    };
  }
  const reading = {};
  for (const [key, r] of Object.entries(raw.reading || {})) {
    if (!/^life-[a-z-]{2,20}$/.test(key) || !r || !Array.isArray(r.answers))
      continue;
    reading[key] = {
      answers: r.answers
        .slice(0, 3)
        .map((x) => (Number.isInteger(x) && x >= 0 && x < 3 ? x : null)),
      submitted: r.submitted === true,
      tab: ["story", "virtue", "test"].includes(r.tab) ? r.tab : "story",
      question: Number.isInteger(r.question)
        ? Math.max(0, Math.min(2, r.question))
        : 0,
    };
  }
  return {
    storyLevel: ["a1","a2","b1"].includes(raw.storyLevel) ? raw.storyLevel : "a1",
    spelling,
    reading,
    readers: sanitizeReaderProgress(raw.readers),
    pictures: sanitizePictureProgress(raw.pictures),
  };
}
export function readingScore(state, mission) {
  const r = state.learning?.reading?.[mission.id];
  return r?.submitted
    ? mission.reading?.reduce(
        (n, q, i) => n + (r.answers[i] === q.correct ? 1 : 0),
        0,
      ) || 0
    : 0;
}
export function spellingArt(item) {
  return flashcardIllustration(item.word, item.meaning, "spelling-" + item.id);
}
