import { storyBooks } from "./story-content.js?v=city-family-snowwhite-20261205-r2";
import { bongWorldSettings } from "./bong-world-settings.js?v=bong-world-20261204-r1";
import { storyCrew } from "./story-crew.js?v=crew80-20261204-r1";
import {
  sanitizeLearning,
  readingScore,
} from "./story-learning.js?v=opposites-150-20261201-r1";
export { storyBooks };
export const storyMissions = storyBooks.flatMap((b) => b.missions);
export const storyMission = (id) => storyMissions.find((m) => m.id === id);
export const storyBook = (id) => storyBooks.find((b) => b.id === id);
export const missionBook = (id) =>
  storyBooks.find((b) => b.missions.some((m) => m.id === id));
export const storyRealms = [
  {
    id: "fairy",
    en: "Fairy Tales",
    vi: "Vương quốc cổ tích",
    copy: "Xây nhà công chúa, lâu đài hoa hồng và cung điện băng.",
    book: "rose-castle",
  },
  {
    id: "doraemon",
    en: "Doraemon & Friends",
    vi: "Hành trình Doraemon",
    copy: "Khủng long, đại dương, vũ trụ và thế giới tiền sử.",
    book: "dino-world",
  },
  {
    id: "lives",
    en: "20 Remarkable Lives",
    vi: "Thành phố 20 cuộc đời",
    copy: "Gặp nhân vật mô phỏng, tìm hiểu tiểu sử và tập phỏng vấn.",
    book: "great-lives",
  },
  {
    id: "bong",
    en: "Bông’s Everyday World",
    vi: "Thế giới của Bông",
    copy: "Cùng Bông và Thịnh khám phá trường học, nhà sách, công viên và năm nơi trong khu phố. Chọn cách giải quyết, trò chuyện và học cách dùng xu.",
    book: "bong-town",
  },
];
export const storyCompanions = [
  {
    id: "luna",
    name: "Luna",
    en: "Story fairy",
    vi: "Tiên kể chuyện",
    kind: "fairy",
    colour: "#c49cdb",
  },
  {
    id: "doraemon",
    name: "Doraemon",
    en: "Robot-cat explorer",
    vi: "Mèo máy khám phá",
    kind: "robot",
    colour: "#369bde",
  },
  {
    id: "belle",
    name: "Belle",
    en: "Book-loving builder",
    vi: "Bạn xây nhà mê sách",
    kind: "girl",
    colour: "#edba53",
    unlock: "rose-gate",
  },
  {
    id: "beast",
    name: "Beast",
    en: "Kind castle friend",
    vi: "Bạn lâu đài tử tế",
    kind: "beast",
    colour: "#94704f",
    unlock: "rose-walls",
  },
  {
    id: "chip",
    name: "Chip",
    en: "Little teacup",
    vi: "Tách trà nhỏ",
    kind: "cup",
    colour: "#e2c4ed",
    unlock: "rose-kitchen",
  },
  {
    id: "lumiere",
    name: "Lumière",
    en: "Lantern guide",
    vi: "Bạn dẫn đèn",
    kind: "candle",
    colour: "#e7bd5d",
    unlock: "rose-garden-path",
  },
  {
    id: "cinderella",
    name: "Cinderella",
    en: "Creative designer",
    vi: "Nhà thiết kế sáng tạo",
    kind: "girl",
    colour: "#80b9e3",
    unlock: "cinder-workshop",
  },
  {
    id: "pascal",
    name: "Pascal",
    en: "Curious chameleon",
    vi: "Tắc kè tò mò",
    kind: "lizard",
    colour: "#91c45d",
    unlock: "rapunzel-stairs",
  },
  {
    id: "snow-white",
    name: "Snow White",
    en: "Woodland friend",
    vi: "Bạn của rừng",
    kind: "girl",
    colour: "#da6b70",
    unlock: "snow-cottage",
  },
  {
    id: "nobita",
    name: "Nobita",
    en: "Question finder",
    vi: "Bạn tìm câu hỏi",
    kind: "boy",
    colour: "#e2b344",
    unlock: "dino-camp",
  },
  {
    id: "shizuka",
    name: "Shizuka",
    en: "Careful observer",
    vi: "Bạn quan sát tỉ mỉ",
    kind: "girl",
    colour: "#e49ab7",
    unlock: "ocean-sub",
  },
  {
    id: "gian",
    name: "Gian",
    en: "Helpful teammate",
    vi: "Đồng đội giúp sức",
    kind: "boy",
    colour: "#e99450",
    unlock: "dino-tracks",
  },
  {
    id: "suneo",
    name: "Suneo",
    en: "Museum storyteller",
    vi: "Bạn kể chuyện bảo tàng",
    kind: "boy",
    colour: "#69b5b2",
    unlock: "dino-fossil",
  },
  {
    id: "star",
    name: "Nova",
    en: "Space fox",
    vi: "Cáo vũ trụ",
    kind: "fox",
    colour: "#8a9bda",
    unlock: "space-moon",
  },
  {
    id: "mammoth",
    name: "Momo",
    en: "Mammoth story guide",
    vi: "Bạn kể chuyện ma mút",
    kind: "mammoth",
    colour: "#b88a6b",
    unlock: "ice-mammoth",
  },
  {
    id: "aurora",
    name: "Aurora",
    en: "Garden explorer",
    vi: "Bạn khám phá vườn",
    kind: "girl",
    colour: "#d593c8",
    unlock: "aurora-garden",
  },
  {
    id: "elsa",
    name: "Elsa",
    en: "Crystal palace creator",
    vi: "Bạn xây cung điện pha lê",
    kind: "girl",
    colour: "#7ac8dd",
    unlock: "elsa-gate",
  },
  {
    id: "anna",
    name: "Anna",
    en: "Garden bridge builder",
    vi: "Bạn làm cầu vườn",
    kind: "girl",
    colour: "#7c98b7",
    unlock: "elsa-bridge",
  },
  {
    id: "pocahontas",
    name: "Pocahontas",
    en: "Animated woodland storyteller",
    vi: "Bạn kể chuyện rừng trong truyện",
    kind: "girl",
    colour: "#be9367",
    unlock: "poca-river-home",
  },
  {
    id: "atlas",
    name: "Atlas",
    en: "Biography guide",
    vi: "Bạn dẫn đường tiểu sử",
    kind: "robot",
    colour: "#70b4b3",
  },
];
storyCompanions.push(
  ...[
    ["rapunzel", "Rapunzel", "Bạn họa sĩ tháp tóc mây", "#c499df"],
    ["ariel", "Ariel", "Bạn khám phá biển", "#59b8aa"],
    ["jasmine", "Jasmine", "Bạn thiết kế vườn", "#5bc1cd"],
    ["mulan", "Mulan", "Bạn tổ chức đội xây", "#a2bc87"],
    ["tiana", "Tiana", "Bạn bếp hoàng gia", "#92bd72"],
    ["merida", "Merida", "Bạn khám phá rừng", "#4e9e9a"],
    ["moana", "Moana", "Bạn kể chuyện biển", "#db927b"],
    ["fairy-godmother", "Fairy Godmother", "Bà tiên đỡ đầu", "#a8a2db"],
    ["mrs-potts", "Mrs Potts", "Bà ấm trà", "#c4a0d1"],
    ["cogsworth", "Cogsworth", "Bạn đồng hồ", "#ba9064"],
    ["olaf", "Olaf", "Bạn người tuyết", "#cce6eb"],
  ].map(([id, name, vi, colour]) => ({
    id,
    name,
    vi,
    colour,
    en: vi === "Bà tiên đỡ đầu" ? "Fairy tale helper" : "Fairy tale friend",
    kind:
      id === "mrs-potts"
        ? "cup"
        : id === "cogsworth"
          ? "clock"
          : id === "olaf"
            ? "snowman"
            : "girl",
  })),
  {
    id: "bunny",
    name: "Bunny",
    en: "Everyday adventure guide",
    vi: "Bạn cùng học mỗi ngày",
    kind: "cat",
    colour: "#c3a3dc",
  },
);
storyCompanions.push(
  ...bongWorldSettings.characters.filter(p => p.id !== "bong").map(p => ({
    id: p.id, name: p.name, vi: p.roleVi, en: p.role, colour: p.colour,
    kind: p.kind, age: p.age, realm: "bong",
  })),
);
storyCompanions.push(...storyCrew);
const familiarNames = {
  nobita: "Nobita · Nô-bi-ta",
  shizuka: "Shizuka · Xuka",
  gian: "Gian · Chaien",
  suneo: "Suneo · Xêkô",
};
for (const c of storyCompanions) {
  if (familiarNames[c.id]) {
    c.name = familiarNames[c.id];
    delete c.unlock;
  }
  if (c.id === "doraemon") delete c.unlock;
}
for (const c of storyCompanions)
  c.realm = [
    "doraemon",
    "nobita",
    "shizuka",
    "gian",
    "suneo",
    "star",
    "mammoth",
  ].includes(c.id)
    ? "doraemon"
    : c.id === "bunny"
      ? "bong"
      : c.id === "atlas"
        ? "lives"
      : ["thinh", "mai-teacher", "nam-chef", "linh-doctor", "ba-bong", "me-bong", "an-librarian", "vy-friend", "kai-friend", "hoa-ranger", "minh-neighbour"].includes(c.id)
        ? "bong"
        : "fairy";
export const buddyKinds = ["fairy", "robot", "cat", "fox", "lizard", "mammoth"];
export const buddyColours = [
  "#b795d5",
  "#e5a1bd",
  "#74bdc4",
  "#e6b56b",
  "#83b28a",
  "#879bd3",
];
export const storyGoods = [
  ...[
    ["rose-gown", "Rose petal gown", "Váy cánh hồng", "#e795b6", 0, "gown"],
    ["royal-suit", "Royal blue suit", "Bộ hoàng tử xanh", "#5c91c3", 0, "suit"],
    [
      "gold-gown",
      "Enchanted gold gown",
      "Váy vàng cổ tích",
      "#efbd49",
      70,
      "gown",
    ],
    ["ice-gown", "Crystal blue gown", "Váy xanh pha lê", "#8fcce6", 90, "gown"],
    [
      "lavender-gown",
      "Lavender dream gown",
      "Váy tím mộng mơ",
      "#b19ade",
      90,
      "gown",
    ],
    [
      "forest-gown",
      "Forest fairy gown",
      "Váy tiên rừng",
      "#8dc1a3",
      80,
      "gown",
    ],
    [
      "rose-suit",
      "Rose velvet suit",
      "Bộ nhung hoa hồng",
      "#b86a87",
      80,
      "suit",
    ],
    ["starlight-suit", "Starlight suit", "Bộ ánh sao", "#777fc7", 100, "suit"],
    [
      "explorer",
      "Jungle explorer outfit",
      "Bộ thám hiểm rừng",
      "#bfa273",
      60,
      "explorer",
    ],
    [
      "sailor",
      "Ocean sailor outfit",
      "Bộ thủy thủ biển",
      "#55a4bf",
      80,
      "suit",
    ],
    [
      "spacesuit",
      "Moon explorer suit",
      "Bộ khám phá Mặt Trăng",
      "#d4e0ee",
      110,
      "explorer",
    ],
    ["winter", "Ice Age warm coat", "Áo ấm Băng Hà", "#9baec7", 100, "coat"],
    [
      "midnight-gown",
      "Midnight ballroom gown",
      "Váy dạ hội đêm",
      "#5e65a5",
      150,
      "gown",
    ],
    [
      "coral-gown",
      "Coral pearl gown",
      "Váy ngọc san hô",
      "#ed9d89",
      120,
      "gown",
    ],
  ].map(([id, en, vi, colour, cost, shape]) => ({
    id,
    slot: "outfit",
    en,
    vi,
    colour,
    cost,
    shape,
  })),
  ...[
    ["honey-hair", "Honey gold hair", "Tóc vàng mật", "#c9974e", 0],
    ["chestnut-hair", "Chestnut hair", "Tóc nâu hạt dẻ", "#76513d", 20],
    ["black-hair", "Midnight hair", "Tóc đen", "#343446", 20],
    ["silver-hair", "Silver moon hair", "Tóc bạc trăng", "#bbc9d6", 50],
    ["lilac-hair", "Lilac hair", "Tóc tím", "#a796cb", 50],
  ].map(([id, en, vi, colour, cost]) => ({
    id,
    slot: "hair",
    en,
    vi,
    colour,
    cost,
  })),
  ...[
    ["gold-crown", "Golden crown", "Vương miện vàng", "#e9bd51", 0, "crown"],
    ["flower-crown", "Flower crown", "Vòng hoa", "#d997b3", 30, "flowers"],
    ["moon-tiara", "Moon tiara", "Vương miện trăng", "#b9d5ea", 50, "crown"],
    ["rose-bow", "Rose ribbon", "Nơ hồng", "#d6789b", 25, "bow"],
    ["explorer-hat", "Explorer hat", "Mũ thám hiểm", "#b59b6e", 40, "hat"],
    ["star-beret", "Star beret", "Mũ nồi sao", "#8f88c6", 40, "beret"],
    ["space-helmet", "Space helmet", "Mũ vũ trụ", "#cae8f5", 70, "helmet"],
    ["winter-hat", "Warm winter hat", "Mũ len ấm", "#a3bad5", 40, "winter"],
  ].map(([id, en, vi, colour, cost, shape]) => ({
    id,
    slot: "hat",
    en,
    vi,
    colour,
    cost,
    shape,
  })),
  ...[
    ["rose-shoes", "Rose shoes", "Giày hồng", "#c980a1", 0],
    ["royal-boots", "Royal boots", "Bốt hoàng gia", "#635073", 0],
    ["glass-shoes", "Crystal shoes", "Giày pha lê", "#a4d6e8", 45],
    ["gold-shoes", "Golden shoes", "Giày vàng", "#d3a14a", 40],
    ["explorer-boots", "Explorer boots", "Bốt thám hiểm", "#92775b", 35],
    ["star-shoes", "Starlight shoes", "Giày ánh sao", "#827db9", 50],
    ["snow-boots", "Snow boots", "Bốt tuyết", "#a2bbcf", 45],
    ["coral-shoes", "Coral shoes", "Giày san hô", "#dc8f81", 40],
  ].map(([id, en, vi, colour, cost]) => ({
    id,
    slot: "shoes",
    en,
    vi,
    colour,
    cost,
  })),
  ...[
    ["no-charm", "No hand accessory", "Không đồ cầm tay", "#e6c774", 0, "none"],
    ["rose-wand", "Rose wand", "Đũa phép hoa hồng", "#d995b2", 60, "wand"],
    ["story-book", "Enchanted book", "Sách cổ tích", "#9975b8", 50, "book"],
    ["star-wand", "Star wand", "Đũa phép ngôi sao", "#e7c366", 65, "star"],
    [
      "explorer-pack",
      "Explorer backpack",
      "Ba lô thám hiểm",
      "#a38d69",
      50,
      "pack",
    ],
  ].map(([id, en, vi, colour, cost, shape]) => ({
    id,
    slot: "charm",
    en,
    vi,
    colour,
    cost,
    shape,
  })),
];
const defaults = {
  outfit: "rose-gown",
  hair: "honey-hair",
  hat: "gold-crown",
  shoes: "rose-shoes",
  charm: "no-charm",
};
const safeName = (s, fallback) =>
  typeof s === "string"
    ? s
        .replace(/[\u0000-\u001f\u007f]/g, "")
        .trim()
        .slice(0, 24) || fallback
    : fallback;
export const allStoryCompanions = (s) => [
  ...storyCompanions,
  ...(s.customCompanions || []),
];
export const storyFriends = (s) =>
  allStoryCompanions(s).filter(
    (c) => !c.unlock || s.completed.includes(c.unlock),
  );
export const realmFriends = (s, realm = s.realm) =>
  storyFriends(s).filter((c) => c.realm === realm || c.realm === "all");
export const companionName = (s, id) =>
  s.names[id] || allStoryCompanions(s).find((c) => c.id === id)?.name || "Bạn";
export function storyTotals(s) {
  const earned =
      s.completed.length * 60 +
      storyBooks.filter((b) =>
        b.missions.every((m) => s.completed.includes(m.id)),
      ).length *
        100,
    spent = s.purchases.reduce(
      (n, id) => n + (storyGoods.find((g) => g.id === id)?.cost || 0),
      0,
    );
  return {
    earned,
    coins: Math.max(0, earned - spent),
    xp: s.completed.length * 100,
    level: 1 + Math.floor(s.completed.length / 3),
    buildings: s.completed.length,
    recordings: s.completed.length * 3,
  };
}
export const storyMinimumSeconds = turn => turn?.level==='a1'?1.5:3;
export function sanitizeStoryState(raw = {}) {
  raw = raw && typeof raw === "object" ? raw : {};
  const completed = [];
  for (const book of storyBooks)
    for (const mission of book.missions) {
      if (
        !Array.isArray(raw.completed) ||
        !raw.completed.includes(mission.id)
      ) {
        if (book.freeOrder) continue;
        break;
      }
      completed.push(mission.id);
    }
  const realm = storyRealms.some((r) => r.id === raw.realm)
    ? raw.realm
    : storyBook(raw.book)?.realm || "fairy";
  const s = {
    version: 3,
    realm,
    book: storyBook(raw.book) ? raw.book : "rose-castle",
    completed,
    work: {},
    learning: sanitizeLearning(raw.learning),
    ui: {
      expanded: raw.ui?.expanded === true,
      zoom: [1, 1.5, 2].includes(raw.ui?.zoom) ? raw.ui.zoom : 1,
      activeMission: storyMission(raw.ui?.activeMission)?.id || "",
      positions: {},
    },
    names: {},
    team: [],
    teams: {},
    customCompanions: [],
    home: {
      wall: ["rose", "sky", "mint"].includes(raw.home?.wall)
        ? raw.home.wall
        : "rose",
      roof: ["violet", "blue", "gold"].includes(raw.home?.roof)
        ? raw.home.roof
        : "violet",
    },
    purchases: [],
    profile: {
      name: safeName(raw.profile?.name, "Bông"),
      gender: raw.profile?.gender === "boy" ? "boy" : "girl",
      skin: ["#ffe1c9", "#e6b594", "#c58f63", "#8b573d"].includes(
        raw.profile?.skin,
      )
        ? raw.profile.skin
        : "#ffe1c9",
      eyes: ["#76577d", "#348994", "#4b6742", "#79513d"].includes(
        raw.profile?.eyes,
      )
        ? raw.profile.eyes
        : "#76577d",
      hairstyle: ["waves", "braid", "bob", "twintails"].includes(
        raw.profile?.hairstyle,
      )
        ? raw.profile.hairstyle
        : "waves",
      equipped: { ...defaults },
    },
    virtueJournal: Array.isArray(raw.virtueJournal) ? raw.virtueJournal.slice(-100).filter(x => x && typeof x === "object").map(x => ({ mission: String(x.mission || "").slice(0, 80), name: String(x.name || "").slice(0, 80), meaning: String(x.meaning || "").slice(0, 500), at: Number.isFinite(x.at) ? x.at : 0 })) : [],
  };
  for (const b of storyBooks) {
    const p = raw.ui?.positions?.[b.id];
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y)) continue;
    s.ui.positions[b.id] = {
      x: Math.max(7, Math.min(93, p.x)),
      y: Math.max(16, Math.min(93, p.y)),
    };
  }
  for (const c of Array.isArray(raw.customCompanions)
    ? raw.customCompanions.slice(0, 12)
    : []) {
    if (
      !c ||
      !/^custom-[0-9]{10,16}-[0-9]{1,3}$/.test(c.id) ||
      s.customCompanions.some((x) => x.id === c.id) ||
      !buddyKinds.includes(c.kind) ||
      !buddyColours.includes(c.colour)
    )
      continue;
    s.customCompanions.push({
      id: c.id,
      name: safeName(c.name, "Bạn mới"),
      kind: c.kind,
      colour: c.colour,
      realm: "all",
      en: "Your original companion",
      vi: "Bạn do con tự tạo",
      custom: true,
    });
  }
  for (const c of allStoryCompanions(s))
    s.names[c.id] = safeName(raw.names?.[c.id], c.name);
  for (const r of storyRealms) {
    const available = realmFriends(s, r.id).map((c) => c.id),
      candidate =
        r.id === s.realm && Array.isArray(raw.team)
          ? raw.team
          : raw.teams?.[r.id] ||
            raw.team || [
              {
                fairy: "luna",
                doraemon: "doraemon",
                lives: "atlas",
                bong: "thinh",
              }[r.id],
            ];
    s.teams[r.id] = [
      ...new Set(
        (Array.isArray(candidate) ? candidate : []).filter((id) =>
          available.includes(id),
        ),
      ),
    ].slice(0, 3);
    if (!s.teams[r.id].length && !Array.isArray(raw.teams?.[r.id]))
      s.teams[r.id] = [
        { fairy: "luna", doraemon: "doraemon", lives: "atlas", bong: "thinh" }[
          r.id
        ],
      ];
  }
  s.team = [...s.teams[s.realm]];
  for (const m of storyMissions) {
    const r = raw.work?.[m.id];
    if (!r || typeof r !== "object") continue;
    const turns = [];
    for (let i = 0; i < 3; i++) {
      const a = r.turns?.[i] || {},
        key = typeof a.clip === "string" ? a.clip : "",
        valid = new RegExp(
          "^story-" + m.id + "-" + i + "-[0-9]{10,16}/audio$",
        ).test(key),
        seconds = Number.isFinite(a.seconds)
          ? Math.max(0, Math.min(120, a.seconds))
          : 0,
        bytes = Number.isSafeInteger(a.bytes)
          ? Math.max(0, Math.min(12 * 1024 * 1024, a.bytes))
          : 0;
      turns.push({
        text:
          typeof a.text === "string"
            ? a.text.slice(0, 2800)
            : m.turns[i].model[0],
        transcript: valid && typeof a.transcript === 'string' ? a.transcript.slice(0,4000) : '',
        speechError: valid && typeof a.speechError === 'string' ? a.speechError.slice(0,60) : '',
        level: ["a1","a2","b1"].includes(a.level) ? a.level : "a2",
        clip: valid ? key : "",
        seconds: valid ? seconds : 0,
        bytes: valid ? bytes : 0,
        heard: valid && a.heard === true,
        confirmed:
          valid &&
          a.confirmed === true &&
          a.heard === true &&
          seconds >= storyMinimumSeconds(a) &&
          bytes >= 800,
        local: a.local === true,
        voice: a.voice === true,
        at: Number.isFinite(a.at) ? a.at : 0,
      });
    }
    s.work[m.id] = {
      read: r.read === true,
      quiz:
        Number.isInteger(r.quiz) &&
        r.quiz >= 0 &&
        r.quiz < m.quiz.options.length
          ? r.quiz
          : null,
      turn: Number.isInteger(r.turn) ? Math.max(0, Math.min(2, r.turn)) : 0,
      branchAnswers: Array.isArray(r.branchAnswers) ? r.branchAnswers.slice(0, 6).map(x => Number.isInteger(x) && x >= 0 && x < 4 ? x : null) : [],
      turns,
      at: Number.isFinite(r.at) ? r.at : 0,
    };
  }
  for (const id of Array.isArray(raw.purchases) ? raw.purchases : []) {
    const g = storyGoods.find((g) => g.id === id);
    if (g?.cost && !s.purchases.includes(id) && storyTotals(s).coins >= g.cost)
      s.purchases.push(id);
  }
  for (const slot of Object.keys(defaults)) {
    const g = storyGoods.find(
      (g) => g.id === raw.profile?.equipped?.[slot] && g.slot === slot,
    );
    if (g && (!g.cost || s.purchases.includes(g.id)))
      s.profile.equipped[slot] = g.id;
  }
  return s;
}
export function storyStatus(s, id) {
  const b = missionBook(id);
  if (!b) return "missing";
  if (s.completed.includes(id)) return "complete";
  return b.freeOrder ||
    b.missions.find((m) => !s.completed.includes(m.id))?.id === id
    ? "available"
    : "locked";
}
export function storyWork(s, id) {
  const m = storyMission(id);
  if (!m) return null;
  return (s.work[id] ??= {
    read: false,
    quiz: null,
    turn: 0,
    turns: m.turns.map((t) => ({
      text: t.model[0],
      level: "a2",
      transcript: "",
      speechError: "",
      clip: "",
      seconds: 0,
      bytes: 0,
      heard: false,
      confirmed: false,
      local: false,
      voice: false,
      at: 0,
    })),
    at: 0,
  });
}
export function storyReady(s, id, proof = []) {
  const m = storyMission(id),
    w = s.work[id];
  return (
    !!m &&
    storyStatus(s, id) === "available" &&
    w?.read &&
    (!m.reading || readingScore(s, m) === m.reading.length) &&
    w.quiz === m.quiz.correct &&
    w.turns.length === 3 &&
    w.turns.every(
      (t) =>
        t.confirmed &&
        t.heard &&
        t.seconds >= storyMinimumSeconds(t) &&
        t.bytes >= 800 &&
        t.text.trim().split(/\s+/).length >= (t.level==='a1'?1:3) &&
        proof.includes(t.clip),
    )
  );
}
export function claimStoryMission(raw, id, proof = []) {
  const s = sanitizeStoryState(raw);
  if (!storyReady(s, id, proof)) return { state: s, claimed: false };
  s.completed.push(id);
  s.work[id].at = Date.now();
  return {
    state: s,
    claimed: true,
    mission: storyMission(id),
    friends: storyFriends(s).filter((c) => c.unlock === id),
    finished: missionBook(id).missions.every((m) => s.completed.includes(m.id)),
  };
}
export function purchaseStoryGood(raw, id) {
  const s = sanitizeStoryState(raw),
    g = storyGoods.find((g) => g.id === id);
  if (!g) return { state: s, bought: false };
  if (g.cost && !s.purchases.includes(id)) {
    if (storyTotals(s).coins < g.cost) return { state: s, bought: false };
    s.purchases.push(id);
  }
  s.profile.equipped[g.slot] = id;
  return { state: s, bought: true };
}
export function storyAppearance(s) {
  const items = Object.fromEntries(
    Object.entries(s.profile.equipped).map(([slot, id]) => [
      slot,
      storyGoods.find((g) => g.id === id),
    ]),
  );
  return {
    gender: s.profile.gender,
    skin: s.profile.skin,
    eyes: s.profile.eyes,
    hairstyle: s.profile.hairstyle,
    colour: items.outfit.colour,
    outfit: items.outfit.shape,
    hair: items.hair.colour,
    hat: items.hat,
    shoes: items.shoes.colour,
    charm: items.charm,
  };
}
export function createStoryCompanion(raw, design = {}) {
  const s = sanitizeStoryState(raw);
  if (
    s.customCompanions.length >= 12 ||
    !buddyKinds.includes(design.kind) ||
    !buddyColours.includes(design.colour)
  )
    return { state: s, created: false };
  let serial = 0,
    id;
  do {
    id = "custom-" + Date.now() + "-" + serial++;
  } while (allStoryCompanions(s).some((c) => c.id === id));
  const c = {
    id,
    name: safeName(design.name, "Bạn mới"),
    kind: design.kind,
    colour: design.colour,
    realm: "all",
    en: "Your original companion",
    vi: "Bạn do con tự tạo",
    custom: true,
  };
  s.customCompanions.push(c);
  s.names[id] = c.name;
  if (s.team.length < 3) s.team.push(id);
  s.teams[s.realm] = [...s.team];
  return { state: s, created: true, companion: c };
}
