import { pictureScenes, oppositePairs } from "./story-picture-data.js?v=opposites-150-20261201-r1";
const valid = new Set(
  pictureScenes
    .flatMap((s) => s.items.map((w) => s.id + "/" + w.id))
    .concat(oppositePairs.flatMap((p) => [p.id, p.id + "-a", p.id + "-b"])),
);
export function sanitizePictureProgress(raw = {}) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [id, r] of Object.entries(raw)) {
    if (!valid.has(id) || !r || typeof r !== "object") continue;
    out[id] = {
      labelled: r.labelled === true,
      spelled: r.spelled === true,
      matched: r.matched === true,
      attempts: Number.isSafeInteger(r.attempts)
        ? Math.max(0, Math.min(999, r.attempts))
        : 0,
      draft: typeof r.draft === "string" ? r.draft.slice(0, 50) : "",
    };
  }
  return out;
}
export const pictureAnswer = (word, text) =>
  [word.en, ...(word.aliases || [])].includes(
    String(text ?? "")
      .normalize("NFKC")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " "),
  );
