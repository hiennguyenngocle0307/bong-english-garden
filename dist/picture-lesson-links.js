import {
  pictureScenes,
  oppositePairs,
} from "./story-picture-data.js?v=opposites-150-20261201-r1";
export function pictureLessonMatches(lesson) {
  const words = (lesson?.words || []).map((w) =>
    String(w.en || "")
      .trim()
      .toLowerCase(),
  );
  const ranked = pictureScenes
    .map((scene) => ({
      scene,
      words: scene.items
        .filter((w) => [w.en, ...w.aliases].some((x) => words.includes(x)))
        .map((w) => w.en),
    }))
    .sort((a, b) => b.words.length - a.words.length);
  const pair = oppositePairs
    .map((p) => ({
      p,
      score: Number(words.includes(p.a)) + Number(words.includes(p.b)),
    }))
    .sort((a, b) => b.score - a.score)
    .find((x) => x.score > 0)?.p;
  return { scene: ranked[0]?.words.length ? ranked[0] : null, pair };
}
export function pictureLessonLinks(lesson, e = String) {
  const { scene, pair } = pictureLessonMatches(lesson);
  return `<section class="picture-lesson-entry"><div><span class="eyebrow">GẶP LẠI TỪ TRONG BỐI CẢNH MỚI</span><h2>Học qua tranh & thẻ trái nghĩa</h2><p>${scene ? "Ôn lại " + scene.words.map(e).join(", ") + " trong tranh " + e(scene.scene.title[1]) + "." : "Bài mở rộng: nhìn tranh, nghe, gõ từ và nói câu của riêng con."}</p></div><div><a class="primary" href="#story-world/bong-town~${scene ? "picture-" + scene.scene.id : "pictures"}">Mở hoạt động theo tranh</a><a class="secondary" href="#story-world/bong-town~opposites${pair ? "-" + pair.id.slice(9) : ""}">150 cặp trái nghĩa</a><a class="text-button" href="#story-world/bong-town~read">Đọc sách tranh & kể lại</a></div></section>`;
}
