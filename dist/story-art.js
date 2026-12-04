import { storyAvatar } from "./story-avatar.js?v=bong-world-20261204-r1";
export { storyAvatar } from "./story-avatar.js?v=bong-world-20261204-r1";
import { scenicMap } from "./story-scenic-art.js?v=bong-world-20261204-r1";
import { storyHomeArt } from "./story-block-art.js?v=bong-world-20261204-r1";
import { castPortrait } from "./story-cast-art.js?v=bong-world-20261204-r1";
import {
  storyAppearance,
  storyCompanions,
  storyGoods,
} from "./story-state.js?v=crew80-20261204-r1";
const star = (x, y, s, c = "#f8d776") =>
  `<path d="m${x} ${y - s} ${s * 0.3} ${s * 0.65} ${s * 0.7} ${s * 0.08}-${s * 0.5} ${s * 0.45} ${s * 0.14} ${s * 0.75}-${s * 0.64}-${s * 0.36}-${s * 0.64} ${s * 0.36} ${s * 0.14}-${s * 0.75}-${s * 0.5}-${s * 0.45} ${s * 0.7}-${s * 0.08}z" fill="${c}"/>`;
export function storyCompanionArt(id, custom = []) {
  const buddy = [...storyCompanions, ...custom].find((c) => c.id === id),
    c = buddy || storyCompanions[0],
    f = c.colour;
  if (c.image)
    return `<img class="story-3d-buddy-photo" src="${c.image}" alt="" loading="lazy">`;
  const companionSprites = {
    fairy: "fairy",
    robot: "robot",
    cat: "cat",
    fox: "fox",
    lizard: "lizard",
    mammoth: "mammoth",
    beast: "bear",
    cup: "cup",
    candle: "candle",
    clock: "clock",
    snowman: "snowman",
  };
  const characterSprites = {
    luna: "fairy",
    "fairy-godmother": "fairy",
    beast: "bear",
    chip: "cup",
    "mrs-potts": "cup",
    lumiere: "candle",
    cogsworth: "clock",
    olaf: "snowman",
  };
  const sprite = characterSprites[id] || (buddy && companionSprites[buddy.kind]);
  if (sprite && !["doraemon"].includes(id))
    return `<svg class="story-3d-buddy cast-${id}" viewBox="0 0 100 100" aria-hidden="true"><image href="assets/story-companions/${sprite}.webp" width="100" height="100" preserveAspectRatio="xMidYMid slice"/></svg>`;
  const distinctive = castPortrait(id);
  if (distinctive) return distinctive;
  if (c.kind === "girl" || c.kind === "boy") {
    const outfit = c.kind === "boy" ? "royal-suit" : "rose-gown";
    const s = {
      profile: {
        gender: c.kind,
        name: c.name,
        equipped: {
          outfit,
          hair:
            c.id === "pocahontas" || c.kind === "boy"
              ? "black-hair"
              : c.id === "elsa"
                ? "honey-hair"
                : "chestnut-hair",
          hat: c.id === "belle" ? "gold-crown" : "rose-bow",
          shoes: "rose-shoes",
          charm: "no-charm",
        },
      },
    };
    const g = storyGoods.find((g) => g.id === outfit);
    return storyAvatar(s, {
      item: { ...g, colour: f },
      skin: c.id === "pocahontas" ? "#c98e65" : "#ffe1c9",
      noHat: c.id === "pocahontas",
    });
  }
  const eyes =
    '<ellipse cx="42" cy="52" rx="4" ry="6" fill="#344763"/><ellipse cx="78" cy="52" rx="4" ry="6" fill="#344763"/><circle cx="41" cy="50" r="1.5" fill="#fff"/><circle cx="77" cy="50" r="1.5" fill="#fff"/>';
  if (c.kind === "robot")
    return `<svg viewBox="0 0 120 150" aria-hidden="true"><ellipse cx="60" cy="140" rx="39" ry="6" fill="#52718b25"/><ellipse cx="60" cy="105" rx="34" ry="31" fill="${f}" stroke="#28658d" stroke-width="2"/><ellipse cx="60" cy="108" rx="25" ry="24" fill="#fffefa"/><path d="M43 106h34q0 17-17 17t-17-17" fill="none" stroke="#53758b" stroke-width="2"/><ellipse cx="39" cy="135" rx="18" ry="8" fill="#fff"/><ellipse cx="81" cy="135" rx="18" ry="8" fill="#fff"/><circle cx="60" cy="50" r="45" fill="${f}" stroke="#28658d" stroke-width="2"/><ellipse cx="60" cy="59" rx="36" ry="33" fill="#fffefa"/><ellipse cx="49" cy="27" rx="11" ry="15" fill="#fff" stroke="#4c5b69"/><ellipse cx="71" cy="27" rx="11" ry="15" fill="#fff" stroke="#4c5b69"/><ellipse cx="53" cy="30" rx="3" ry="5" fill="#344763"/><ellipse cx="67" cy="30" rx="3" ry="5" fill="#344763"/><circle cx="60" cy="46" r="7" fill="#e96b72"/><circle cx="58" cy="43" r="2" fill="#fff"/><path d="M60 53v25m-23-9q23 21 46 0M38 54l-18-4m18 12-20 1m22 7-17 8m59-24 18-4M82 62l20 1m-22 7 17 8" stroke="#536778" stroke-width="1.7" fill="none"/><path d="M34 87h52" stroke="#de6769" stroke-width="7"/><circle cx="60" cy="91" r="9" fill="#f5d16e" stroke="#bd9247"/><path d="M55 90h10m-5 4v4" stroke="#896b3d"/><circle cx="26" cy="104" r="10" fill="#fff"/><circle cx="94" cy="104" r="10" fill="#fff"/></svg>`;
  let shape =
    c.kind === "beast"
      ? `<path d="M27 38 17 12q20-2 27 17m49 9 10-26q-20-2-27 17" fill="#e8d4a4"/><path d="M24 63q-10 26 9 47l27 13 28-13q18-25 7-47Z" fill="#8f654c"/><path d="M28 107h64l15 36H13Z" fill="#577fa9"/><path d="m43 107 17 24 17-24" fill="#f1d47d"/>`
      : c.kind === "mammoth"
        ? `<ellipse cx="60" cy="101" rx="43" ry="33" fill="${f}"/><path d="M21 107h17v30H21Zm61 0h17v30H82Z" fill="${f}"/><path d="M72 58q7 57-10 69" fill="none" stroke="${f}" stroke-width="20" stroke-linecap="round"/><path d="M39 67q-19 51 8 33m34-33q21 45 8 45" fill="none" stroke="#ffe5b6" stroke-width="6"/>`
        : c.kind === "cup"
          ? `<path d="M21 30h68v59q-33 29-68 0Z" fill="#fcf4eb" stroke="${f}" stroke-width="4"/><path d="M90 42q33-12 13 29L90 76" fill="none" stroke="${f}" stroke-width="8"/><ellipse cx="55" cy="111" rx="41" ry="9" fill="${f}"/>`
          : c.kind === "candle"
            ? `<path d="M55 26h13v84H55Z" fill="#fff3c4"/><path d="M39 131h47l-12-21H51Z" fill="${f}"/><path d="M60 3q-20 25 2 31Q80 20 60 3Z" fill="#f8c65c"/><path d="M34 63 17 51m68 12 17-14" stroke="${f}" stroke-width="9"/>`
            : c.kind === "lizard"
              ? `<path d="M70 98q57 12 27 33-26 17-28-6" fill="none" stroke="${f}" stroke-width="12"/><ellipse cx="55" cy="102" rx="29" ry="24" fill="${f}"/><circle cx="37" cy="35" r="17" fill="${f}"/><circle cx="78" cy="35" r="17" fill="${f}"/>`
              : c.kind === "fairy"
                ? `<path d="M45 89Q-8 35 17 106l30 14m28-31q53-54 28 17l-30 14" fill="#e2c8f4" stroke="#c4a3df"/><path d="M42 84h36l16 54H25Z" fill="${f}"/>`
                : `<path d="M24 45 16 6 48 29m25 0 32-23-9 39" fill="${f}"/><ellipse cx="60" cy="105" rx="30" ry="30" fill="${f}"/><path d="M38 108q22 32 44 0" fill="#f7e9dd"/>`;
  if (!["cup", "candle", "mammoth"].includes(c.kind))
    shape += `<ellipse cx="60" cy="58" rx="36" ry="31" fill="${f}"/><ellipse cx="60" cy="71" rx="23" ry="17" fill="#fce5d1"/>`;
  return `<svg viewBox="0 0 120 150" aria-hidden="true"><ellipse cx="60" cy="140" rx="39" ry="6" fill="#52718b25"/>${shape}${eyes}<path d="M50 75q10 10 20 0" fill="none" stroke="#9b6c7c" stroke-width="2.5" stroke-linecap="round"/>${c.kind === "fairy" ? star(60, 20, 15) : ""}</svg>`;
}
export const castlePoints = [
  [50, 83],
  [50, 66],
  [26, 36],
  [73, 49],
  [46, 42],
  [79, 70],
  [25, 78],
  [12, 57],
  [14, 32],
  [64, 63],
  [51, 24],
  [74, 24],
];
export function storyPoints(book) {
  return book.id === "bong-town"
    ? [[18, 62], [39, 32], [73, 31], [81, 66], [53, 76], [27, 76], [15, 37], [51, 48]]
    : book.id === "secret-garden"
    ? [
        [20, 69],
        [38, 47],
        [60, 67],
        [79, 40],
      ]
    : book.id === "great-lives"
    ? book.missions.map((_, i) => [
        12 + (i % 5) * 19,
        25 + Math.floor(i / 5) * 18,
      ])
    : book.id === "rose-castle"
      ? castlePoints
      : book.missions.length === 6
        ? [
            [22, 66],
            [40, 32],
            [77, 35],
            [72, 74],
            [18, 38],
            [51, 52],
          ]
        : book.missions.length === 3
          ? [
              [28, 69],
              [67, 55],
              [49, 28],
            ]
          : [
              [20, 69],
              [38, 47],
              [60, 67],
              [79, 40],
              [52, 22],
            ];
}
export function storyMapArt(book, completed, home = {}) {
  return scenicMap(book, completed, storyPoints(book));
}
