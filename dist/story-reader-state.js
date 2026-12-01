import { oppositePairs } from "./story-picture-data.js?v=kids-levels-20261130-r1";
import { storyBooks } from "./story-content.js";
const ids = new Set(
  storyBooks
    .flatMap((b) => [b.id, ...b.missions.map((m) => m.id)])
    .concat(oppositePairs.map((p) => "picture-" + p.id))
    .concat([
      "picture-bathroom",
      "picture-living",
      "picture-bedroom",
      "picture-kitchen",
      "picture-opposites",
      "picture-toyshop",
      "picture-party",
      "picture-town",
      "picture-autumn",
      "picture-winter",
      "picture-summer",
      "open-anansi-wisdom",
      "open-khalai-plants",
    ]),
);
const integer = (n, max) =>
  Number.isSafeInteger(n) ? Math.max(0, Math.min(max, n)) : 0;
export function sanitizeReaderProgress(raw = {}) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [id, r] of Object.entries(raw)) {
    const baseId=id.replace(/~(?:a1|b1)$/,'');
    if (!ids.has(baseId) || (id!==baseId&&!/~(?:a1|b1)$/.test(id)) || !r || typeof r !== "object") continue;
    const takes = {};
    for (const [key, t] of Object.entries(r.takes || {})) {
      if (
        !/^(?:p[0-9]{1,2}|retell)$/.test(key) ||
        !t ||
        typeof t.clip !== "string" ||
        !new RegExp(
          "^reader-" + baseId + "-(?:p[0-9]{1,2}|retell)-[0-9]{13}/audio$",
        ).test(t.clip)
      )
        continue;
      if (
        !Number.isFinite(t.seconds) ||
        t.seconds < 0.5 ||
        t.seconds > 181 ||
        !Number.isSafeInteger(t.bytes) ||
        t.bytes < 200 ||
        t.bytes > 15 * 1024 * 1024
      )
        continue;
      takes[key] = {
        clip: t.clip,
        seconds: t.seconds,
        bytes: t.bytes,
        local: t.local === true,
        at: Number.isFinite(t.at) ? t.at : 0,
        transcript: typeof t.transcript === 'string' ? t.transcript.slice(0,4000) : '',
        speechError: typeof t.speechError === 'string' ? t.speechError.slice(0,60) : '',
      };
    }
    out[id] = {
      page: integer(r.page, 49),
      seen: [
        ...new Set(
          (Array.isArray(r.seen) ? r.seen : []).filter(
            (n) => Number.isInteger(n) && n >= 0 && n < 50,
          ),
        ),
      ].slice(0, 50),
      answers: (Array.isArray(r.answers) ? r.answers : [])
        .slice(0, 3)
        .map((n) => (Number.isInteger(n) && n >= 0 && n < 3 ? n : null)),
      quizAt: integer(r.quizAt, 2),
      mode: ["read", "quiz", "echo"].includes(r.mode) ? r.mode : "read",
      takes,
      own: typeof r.own === "string" ? r.own.slice(0, 700) : "",
    };
  }
  return out;
}
export function readerProgress(learning, id, level='a2') {
  if(['a1','b1'].includes(level))id+='~'+level;
  learning.readers ??= {};
  return (learning.readers[id] ??= {
    page: 0,
    seen: [],
    answers: [],
    quizAt: 0,
    mode: "read",
    takes: {},
    own: "",
  });
}
