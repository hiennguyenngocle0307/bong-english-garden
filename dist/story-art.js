import { scenicMap } from "./story-scenic-art.js?v=desk-castle-20261129";
import { storyHomeArt } from "./story-block-art.js?v=desk-castle-20261129";
import { castPortrait } from "./story-cast-art.js?v=desk-castle-20261129";
import {
  storyAppearance,
  storyCompanions,
  storyGoods,
} from "./story-state.js?v=desk-castle-20261129";
const star = (x, y, s, c = "#f8d776") =>
  `<path d="m${x} ${y - s} ${s * 0.3} ${s * 0.65} ${s * 0.7} ${s * 0.08}-${s * 0.5} ${s * 0.45} ${s * 0.14} ${s * 0.75}-${s * 0.64}-${s * 0.36}-${s * 0.64} ${s * 0.36} ${s * 0.14}-${s * 0.75}-${s * 0.5}-${s * 0.45} ${s * 0.7}-${s * 0.08}z" fill="${c}"/>`;
export function storyAvatar(
  s,
  { item = null, portrait = false, skin = null, noHat = false } = {},
) {
  let a = storyAppearance(s);
  if (item) {
    a = { ...a };
    if (item.slot === "outfit") {
      a.colour = item.colour;
      a.outfit = item.shape;
    } else if (item.slot === "hat" || item.slot === "charm")
      a[item.slot] = item;
    else a[item.slot] = item.colour;
  }
  skin = skin || a.skin || "#ffe1c9";
  const boy = a.gender === "boy",
    dress = a.outfit === "gown",
    hat = a.hat,
    c = a.colour,
    hair = a.hair;
  const gown = `<path d="M42 96Q60 84 78 96L99 155Q60 176 21 155Z" fill="${c}" stroke="#66517a" stroke-width="1.3"/><path d="M60 101 75 160 59 166 44 160Z" fill="#fff" opacity=".23"/><path d="M34 133q27 16 52 0M30 145q30 18 60 0" fill="none" stroke="#fff0cd" stroke-width="2"/><path d="M44 92h32l-3 20H47Z" fill="${c}"/><path d="m44 95 16 10 16-10" fill="none" stroke="#fff0cd" stroke-width="3"/>`;
  const suit = `<path d="M43 93h34l6 46H37Z" fill="${c}" stroke="#66517a" stroke-width="1.4"/><path d="m52 93 8 18 8-18" fill="#fff1d1"/><path d="m60 112-7 22h14Z" fill="#f4d879"/><path d="M40 137h19v29H41Zm21 0h19l-1 29H61Z" fill="${a.outfit === "explorer" ? "#8b7762" : a.outfit === "coat" ? "#6d7896" : "#5c5f84"}"/>${[111, 121, 131].map((y) => `<circle cx="69" cy="${y}" r="1.8" fill="#f4d476"/>`).join("")}`;
  let headwear =
    hat.shape === "crown"
      ? `<path d="m40 37-3-18 14 9 9-16 9 16 14-9-3 18Z" fill="${hat.colour}" stroke="#b08b48" stroke-width="1.3"/><ellipse cx="60" cy="31" rx="3.5" ry="4" fill="#f7e9fc"/>`
      : hat.shape === "bow"
        ? `<path d="M70 32Q95 10 94 34 96 54 74 39 54 49 59 32Z" fill="${hat.colour}"/><circle cx="75" cy="35" r="5" fill="#fae2ee"/>`
        : hat.shape === "flowers"
          ? `${[37, 48, 60, 72, 83].map((x, i) => `<circle cx="${x}" cy="${i === 0 || i === 4 ? 36 : 27}" r="7" fill="${i % 2 ? "#fff1ce" : hat.colour}"/><circle cx="${x}" cy="${i === 0 || i === 4 ? 36 : 27}" r="2" fill="#e9c767"/>`).join("")}`
          : hat.shape === "helmet"
            ? `<ellipse cx="60" cy="62" rx="41" ry="43" fill="#cae8f522" stroke="${hat.colour}" stroke-width="5"/><path d="M33 43q4-14 19-17" stroke="#fff" stroke-width="4" fill="none"/>`
            : hat.shape === "hat"
              ? `<path d="m35 36 9-20h32l9 20Z" fill="${hat.colour}" stroke="#866c55"/><ellipse cx="60" cy="37" rx="39" ry="7" fill="${hat.colour}"/><path d="M40 29h40" stroke="#a07855" stroke-width="6"/>`
              : `<path d="M28 37Q31 4 70 16 92 21 88 39Z" fill="${hat.colour}"/><rect x="31" y="34" width="57" height="9" rx="4" fill="${hat.colour}"/>${hat.shape === "winter" ? '<circle cx="62" cy="14" r="9" fill="#f8e9e1"/>' : star(69, 26, 7)}`;
  if (noHat) headwear = "";
  const charm =
    a.charm.shape === "book"
      ? '<path d="M88 107 109 110 107 133 86 130Z" fill="#a38ac3" stroke="#684f87"/><path d="m91 112 13 2m-14 4 12 2m-13 4 10 2" stroke="#f8e5bb"/>'
      : a.charm.shape === "wand" || a.charm.shape === "star"
        ? `<path d="m92 125 12-44" stroke="#b799ce" stroke-width="4"/>${star(106, 78, 12, a.charm.colour)}`
        : a.charm.shape === "pack"
          ? '<path d="M20 96h15v37H20q-9-15 0-37" fill="#9d8e6c" stroke="#665d47"/><path d="M20 108h13v15H20Z" fill="#c0b289"/>'
          : "";
  const eyes = a.eyes || "#76577d",
    style = a.hairstyle || "waves";
  const back = boy
    ? `<path d="M28 57Q22 18 62 22q38 0 31 43Z" fill="${hair}"/>`
    : style === "bob"
      ? `<path d="M29 53q-9 27 2 46 30 11 60-1 10-29-3-48Z" fill="${hair}"/>`
      : style === "twintails"
        ? `<path d="M31 48Q5 54 18 124l17-13 5-53m42-10q28 4 20 78l-20-12-6-56Z" fill="${hair}"/>`
        : `<path d="M29 53q-15 49-3 77l28-10 37 10q14-42-2-77Z" fill="${hair}"/><path d="M30 74q-3 30 5 48m48-48q10 30-2 49" stroke="#fff" opacity=".13" stroke-width="3" fill="none"/>`;
  return `<svg viewBox="0 0 120 185" class="story-avatar-svg story-anime-avatar ${portrait ? "portrait" : ""}" aria-hidden="true"><ellipse cx="60" cy="176" rx="36" ry="6" fill="#45576c25"/>${back}<path d="M44 153v18m31-18v18" stroke="${skin}" stroke-width="10"/><path d="M39 169h17v7H34q-2-5 5-7Zm25 0h17q7 1 6 7H64Z" fill="${a.shoes}" stroke="#6f5279" stroke-width="1"/>${dress ? gown : suit}${dress ? `<path d="m43 97 17 9 17-9m-44 40q27 19 54 0" stroke="#fff3cb" stroke-width="1.5" fill="none"/><path d="m42 116-17 39q13 8 19 4l11-47m22 3 17 41-15 5-14-49" fill="#fff" opacity=".16"/>${star(60, 110, 4)}` : ""}<path d="m40 96-10 13-6 25m57-38 10 13 7 24" stroke="${skin}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="m38 94-8 10 10 8 7-13m32-5 11 10-10 8-8-13" fill="${c}" stroke="#fff1d3" stroke-width="1"/><path d="M53 79h14v16l-7 6-7-6Z" fill="${skin}"/><path d="m53 91 7 6 7-6" stroke="#f0cf77" stroke-width="2" fill="none"/><circle cx="60" cy="98" r="2.4" fill="#b697d4"/><ellipse cx="29" cy="64" rx="5" ry="8" fill="${skin}"/><ellipse cx="91" cy="64" rx="5" ry="8" fill="${skin}"/><path d="M30 52Q31 27 60 28 90 28 90 54v13Q88 89 60 94 33 89 30 67Z" fill="${skin}" stroke="#9d71815c" stroke-width=".8"/><path d="M28 55Q20 20 60 23q39 0 33 34-16-5-26-19-10 16-39 17Z" fill="${hair}"/><path d="M31 43q-10 21 3 43l4-30m48-10q12 22-2 41l-3-29" fill="${hair}"/><path d="M37 33q17-10 31-4m7 3 9 8" stroke="#fff" opacity=".25" stroke-width="2" stroke-linecap="round" fill="none"/>${style === "braid" && !boy ? [91, 101, 111, 121, 131].map((y, i) => `<ellipse cx="${85 + (i % 2) * 3}" cy="${y}" rx="7" ry="8" fill="${hair}" stroke="#ffffff35"/>`).join("") : ""}<path d="M36 59q9-5 18 0m12 0q9-5 18 0" stroke="${hair}" stroke-width="1.5" fill="none"/><g class="story-eyes"><ellipse cx="46" cy="67" rx="8" ry="10" fill="#fff"/><ellipse cx="74" cy="67" rx="8" ry="10" fill="#fff"/><ellipse cx="46" cy="68" rx="5.5" ry="8" fill="${eyes}"/><ellipse cx="74" cy="68" rx="5.5" ry="8" fill="${eyes}"/><ellipse cx="46" cy="69" rx="2.5" ry="5" fill="#303349"/><ellipse cx="74" cy="69" rx="2.5" ry="5" fill="#303349"/><path d="M37 64q7-8 17-1m12 0q9-7 17 1" stroke="#47334e" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="44" cy="64" r="2.5" fill="#fff"/><circle cx="72" cy="64" r="2.5" fill="#fff"/><circle cx="48" cy="72" r="1.2" fill="#fff"/><circle cx="76" cy="72" r="1.2" fill="#fff"/></g><ellipse cx="36" cy="77" rx="5" ry="2.5" fill="#ee9fa9" opacity=".55"/><ellipse cx="84" cy="77" rx="5" ry="2.5" fill="#ee9fa9" opacity=".55"/><path d="m59 73-1 3h3" fill="none" stroke="#bb8293" stroke-width=".7"/><path d="M54 82q6 7 12 0Z" fill="#ad5e79"/><path d="M56 82h8" stroke="#fff" stroke-width="1.5"/>${!boy ? '<circle cx="29" cy="76" r="2" fill="#e3bd65"/><circle cx="91" cy="76" r="2" fill="#e3bd65"/>' : ""}${headwear}${charm}</svg>`;
}
export function storyCompanionArt(id, custom = []) {
  const distinctive = castPortrait(id);
  if (distinctive) return distinctive;
  const c =
      [...storyCompanions, ...custom].find((c) => c.id === id) ||
      storyCompanions[0],
    f = c.colour;
  if (c.kind === "robot" && c.id !== "doraemon")
    return `<svg viewBox="0 0 120 150" aria-hidden="true"><ellipse cx="60" cy="140" rx="35" ry="6" fill="#4d62882a"/><path d="M59 13v12" stroke="#62728e" stroke-width="4"/><circle cx="60" cy="10" r="6" fill="#efca69"/><rect x="24" y="26" width="72" height="65" rx="17" fill="${f}" stroke="#56728c" stroke-width="3"/><rect x="34" y="39" width="52" height="37" rx="10" fill="#effbfc"/><circle cx="47" cy="55" r="5" fill="#495775"/><circle cx="73" cy="55" r="5" fill="#495775"/><path d="M50 66q10 9 20 0" stroke="#617187" stroke-width="3" fill="none"/><rect x="35" y="91" width="50" height="35" rx="11" fill="${f}"/><circle cx="60" cy="108" r="9" fill="#f2d083"/><path d="M41 127v11m38-11v11M28 99l-9 17m72-17 9 17" stroke="#7a95aa" stroke-width="10" stroke-linecap="round"/></svg>`;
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
  return book.id === "great-lives"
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
