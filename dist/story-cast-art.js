import { storyAvatar } from "./story-avatar.js?v=kids-levels-20261130-r1";
// Painted game portrait atlases, with distinct vector fallbacks for the wider cast.
let portraitSerial=0;
export function castPortrait(id) {
  const explorer = ["doraemon", "nobita", "shizuka", "gian", "suneo"].indexOf(
    id,
  );
  if (explorer >= 0) {
    const rects = [
      [0, 95, 470, 625],
      [460, 0, 390, 724],
      [875, 0, 390, 724],
      [1265, 0, 540, 724],
      [1810, 0, 362, 724],
    ];
    // The original sheet has a raised hand crossing the first rectangular crop.
    // Clip the neighboring hand, while keeping Doraemon's own lower right paw.
    const mask = id==='doraemon'?'M0 95H450V470H470V724H0Z':id==='nobita'?'M460 0H850V724H490V470H460Z':`M${rects[explorer][0]} ${rects[explorer][1]}h${rects[explorer][2]}v${rects[explorer][3]}h-${rects[explorer][2]}Z`,
      clip='story-portrait-'+id+'-'+(++portraitSerial);
    return `<svg class="story-cast-portrait story-painted-portrait cast-${id}" viewBox="${rects[explorer].join(" ")}" preserveAspectRatio="xMidYMax meet" overflow="hidden" aria-hidden="true"><defs><clipPath id="${clip}" clipPathUnits="userSpaceOnUse"><path d="${mask}"/></clipPath></defs><image clip-path="url(#${clip})" href="assets/story-doraemon-portraits-v2.png" width="2172" height="724"/></svg>`;
  }

  const royal = [
    "belle",
    "rapunzel",
    "ariel",
    "jasmine",
    "mulan",
    "tiana",
  ].indexOf(id);
  if (royal >= 0)
    return `<svg class="story-cast-portrait story-painted-portrait cast-${id}" viewBox="${(royal % 3) * 512} ${Math.floor(royal / 3) * 512} 512 512" aria-hidden="true"><image href="assets/story-royal-portraits-v2.png" width="1536" height="1024"/></svg>`;
  const eyes = (x = 60, y = 54) =>
    `<ellipse cx="${x - 12}" cy="${y}" rx="4" ry="6" fill="#283a54"/><ellipse cx="${x + 12}" cy="${y}" rx="4" ry="6" fill="#283a54"/><circle cx="${x - 13}" cy="${y - 2}" r="1.4" fill="white"/><circle cx="${x + 11}" cy="${y - 2}" r="1.4" fill="white"/>`;
  let body = "";
  const wrap = (s) =>
    `<svg class="story-cast-portrait cast-${id}" viewBox="0 0 120 160" aria-hidden="true"><ellipse cx="60" cy="151" rx="38" ry="6" fill="#183e6028"/>${s}</svg>`;
  if (["nobita", "shizuka", "gian", "suneo"].includes(id)) {
    const gian = id === "gian",
      shizuka = id === "shizuka",
      suneo = id === "suneo",
      skin = gian ? "#e4af82" : "#ffe0c3",
      shirt = gian
        ? "#f39735"
        : shizuka
          ? "#f19cb9"
          : suneo
            ? "#59b9c4"
            : "#f8d24b",
      w = gian ? 42 : 29;
    body += `<path d="M${60 - w} 93q${w}-16 ${w * 2} 0l6 36H${54 - w}Z" fill="${shirt}" stroke="#536378" stroke-width="1.4"/>${gian ? '<path d="M20 107h80v8H20Z" fill="#ffdc74"/>' : ""}${shizuka ? '<path d="M32 116h56l10 20H22Z" fill="#ed80a6"/>' : `<path d="M${60 - w} 125h${w * 2}v14H${60 - w}Z" fill="${suneo ? "#a07152" : "#3f627f"}"/>`}<path d="M43 136v10m32-10v10" stroke="${skin}" stroke-width="12"/><path d="M34 148h20m13 0h20" stroke="${shizuka ? "#d46897" : "#eef7ff"}" stroke-width="8" stroke-linecap="round"/><path d="M${59 - w} 96l-10 24m${w * 2 + 5} -25 10 22" stroke="${skin}" stroke-width="12" stroke-linecap="round"/>`;
    if (shizuka)
      body +=
        '<path d="M31 37Q9 15 17 72l18-14m52-21q24-22 17 35L84 58" fill="#343143"/>';
    body += `<ellipse cx="60" cy="55" rx="${gian ? 36 : 31}" ry="35" fill="${skin}"/><path d="${suneo ? "M29 40 14 13 48 26 35 2 68 24 61 8 93 28 91 43 59 32Z" : gian ? "M24 45Q19 12 59 15q40-3 37 31l-15-12-11 6-11-7-12 7-12-8Z" : "M28 44Q20 9 60 12q39 0 32 34L76 34q-20 8-48 10"}" fill="#303242"/>${eyes()}${id === "nobita" ? '<circle cx="47" cy="54" r="13" fill="none" stroke="#323b4a" stroke-width="2.4"/><circle cx="73" cy="54" r="13" fill="none" stroke="#323b4a" stroke-width="2.4"/><path d="M59 53h2" stroke="#323b4a" stroke-width="2"/><path d="m43 86 17 12 17-12" fill="#fff"/>' : ""}<path d="M50 72q10 10 20-1" fill="none" stroke="#a15f61" stroke-width="2.3" stroke-linecap="round"/>`;
    return wrap(body);
  }
  if (id === "olaf")
    return wrap(
      '<ellipse cx="60" cy="123" rx="29" ry="27" fill="#f7fbff" stroke="#99c4d2"/><ellipse cx="60" cy="89" rx="23" ry="23" fill="#fff"/><path d="M38 29q22-23 44 0l-5 46H43Z" fill="#fff" stroke="#99c4d2"/><path d="m60 50 32 8-32 6" fill="#efa442"/><path d="M32 94 8 79m80 15 24-15M59 10l-5-9m11 9 7-9" stroke="#826344" stroke-width="5"/>' +
        eyes(60, 36) +
        '<path d="M47 64q14 12 25-1" fill="#527d96"/><circle cx="60" cy="93" r="4"/><circle cx="60" cy="113" r="4"/><circle cx="60" cy="130" r="4"/>',
    );
  if (id === "cogsworth")
    return wrap(
      '<path d="M27 62h66l-5 72H32Z" fill="#b77c47" stroke="#795635" stroke-width="3"/><path d="m21 135 12-11h54l12 11v10H21Z" fill="#dfa75c"/><circle cx="60" cy="51" r="35" fill="#e4b96e" stroke="#8a603b" stroke-width="5"/><circle cx="60" cy="51" r="28" fill="#fff1cc"/>' +
        eyes(60, 45) +
        '<path d="M60 28v24l15 8" stroke="#71533a" stroke-width="3" fill="none"/><path d="M48 64q12 8 24-1" stroke="#71533a" stroke-width="2" fill="none"/><circle cx="60" cy="105" r="10" fill="#e6bb60"/>',
    );
  const princesses = {
    belle: ["#ecbc42", "#70452e", "#ffe1bf"],
    cinderella: ["#88c8f0", "#dca259", "#ffe1cb"],
    rapunzel: ["#c39ce2", "#f1cf68", "#ffe1c7"],
    ariel: ["#5fbda2", "#d9544e", "#ffe0c6"],
    jasmine: ["#4cc6c6", "#252f41", "#c58f63"],
    mulan: ["#9ebd7d", "#272d3b", "#edbd94"],
    tiana: ["#9bbb6c", "#302c31", "#8b573d"],
    merida: ["#3e9996", "#cf7138", "#ffe0bf"],
    moana: ["#db8c77", "#352b31", "#b78058"],
    elsa: ["#9edce9", "#eee3bf", "#ffe5d4"],
    anna: ["#7eabbd", "#a6623d", "#ffe0ca"],
    aurora: ["#dd99c6", "#e5bf69", "#ffe2c8"],
    "snow-white": ["#edc74e", "#252c3e", "#ffe2cc"],
    pocahontas: ["#c79d6c", "#282834", "#bd8155"],
    "fairy-godmother": ["#a6a2de", "#e4e1e9", "#ffe3cb"],
  };
  if (princesses[id]) {
    const [dress, hair, skin] = princesses[id],
      blonde = ["cinderella", "elsa", "aurora"].includes(id),
      braid = ["elsa", "anna"].includes(id),
      black = ["pocahontas", "moana", "snow-white"].includes(id);
    const profile = {
      gender: "girl",
      skin,
      eyes: blonde ? "#348994" : "#79513d",
      hairstyle: braid ? "braid" : id === "snow-white" ? "bob" : "waves",
      equipped: {
        outfit: "rose-gown",
        hair: black ? "black-hair" : blonde ? "honey-hair" : "chestnut-hair",
        hat: id === "snow-white" ? "rose-bow" : "gold-crown",
        shoes: "rose-shoes",
        charm: "no-charm",
      },
    };
    return storyAvatar(
      { profile },
      {
        item: { slot: "outfit", colour: dress, shape: "gown" },
        skin,
        noHat: ["elsa", "anna", "pocahontas", "moana", "merida"].includes(id),
      },
    ).replace(
      "story-avatar-svg",
      "story-avatar-svg story-cast-portrait cast-" + id,
    );
  }

  if (id === "mrs-potts")
    return wrap(
      '<path d="M36 61q-6-28 24-33 30 5 24 33" fill="#e5cae7" stroke="#a285af" stroke-width="2"/><ellipse cx="60" cy="94" rx="38" ry="37" fill="#fff4dd" stroke="#b39bc0" stroke-width="3"/><path d="M29 77 7 54l8 40 16 11m61-33q30-5 18 30L91 115" fill="#f4dfed" stroke="#b39bc0" stroke-width="4"/><ellipse cx="60" cy="130" rx="31" ry="9" fill="#d8b3d8"/><circle cx="60" cy="25" r="7" fill="#e6c373"/>' +
        eyes(60, 86) +
        '<path d="M48 106q12 12 24 0" stroke="#b4778d" stroke-width="2" fill="none"/>',
    );
  return null;
}
