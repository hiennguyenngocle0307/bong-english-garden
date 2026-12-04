export function sceneSpec(book) {
  if (book.id === "snow-white") {
    return { src: "assets/fairy-stories/snow-white-city-map.webp", x: 0, y: 0, w: 1600, h: 900, iw: 1600, ih: 900 };
  }
  if (
    [
      "rose-castle",
      "bong-castle",
      "dino-world",
      "great-lives",
      "bong-town",
    ].includes(book.id)
  ) {
    const n =
      book.realm === "fairy"
        ? 0
        : book.realm === "doraemon"
          ? 1
          : book.realm === "lives"
            ? 2
            : 3;
    return {
      src: "assets/story-detailed-maps.png",
      x: (n % 2) * 768,
      y: Math.floor(n / 2) * 512,
      w: 768,
      h: 512,
      iw: 1536,
      ih: 1024,
    };
  }
  const extra = book.art >= 6,
    n = extra ? book.art - 6 : book.art,
    cw = extra ? 836 : 512,
    ch = extra ? 470.5 : 512,
    cols = extra ? 2 : 3;
  return {
    src: "assets/" + (extra ? "story-expansion.png" : "story-worlds.png"),
    x: (n % cols) * cw,
    y: Math.floor(n / cols) * ch,
    w: cw,
    h: ch,
    iw: extra ? 1672 : 1536,
    ih: extra ? 941 : 1024,
  };
}

function secretGardenMap(completed, points) {
  const pins = points.map(([x, y], i) => completed.includes("secret-" + ["silver-gate", "petal-path", "bee-orchard", "moon-fountain"][i])
    ? `<g class="story-built map-built-marker" transform="translate(${x * 10} ${y * 6.8 + 18})"><ellipse rx="44" ry="12" fill="#a96bb899"/><path d="M-21-9 0-21 23-10 1 4Z" fill="#ffe5a2"/><path d="M-21-9v21L1 25V4Z" fill="#d9b16e"/><path d="M1 4v21l22-13v-22Z" fill="#fff0b8"/><path d="M0-43V-13m0-30h20l-6 7 6 7H0" fill="#a96bb8" stroke="#8b7254" stroke-width="1.5"/></g>`
    : `<g class="map-planned-marker" transform="translate(${x * 10} ${y * 6.8 + 18})"><ellipse rx="38" ry="13" fill="#fff4d8aa" stroke="#9c6aa8" stroke-width="2" stroke-dasharray="4 5"/><path d="M-7-8 0-19 7-8 18-5 8 2 10 14 0 7-10 14-8 2-18-5Z" fill="#fff0b2" stroke="#9c6aa8" stroke-width="1.5"/></g>`).join("");
  return `<svg viewBox="0 0 1000 680" class="story-map-art detailed-map secret-garden-map" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="secret-sky" x2="0" y2="1"><stop stop-color="#9ce4f2"/><stop offset=".63" stop-color="#f9d9f0"/><stop offset="1" stop-color="#ffecb8"/></linearGradient>
      <linearGradient id="secret-grass" x2="0" y2="1"><stop stop-color="#9bdc98"/><stop offset="1" stop-color="#438d72"/></linearGradient>
      <linearGradient id="secret-path" x2="0" y2="1"><stop stop-color="#ffe4a1"/><stop offset="1" stop-color="#dfa96a"/></linearGradient>
      <filter id="secret-glow"><feGaussianBlur stdDeviation="9" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="1000" height="680" fill="url(#secret-sky)"/>
    <circle cx="820" cy="92" r="49" fill="#fff3bb"/><circle cx="820" cy="92" r="76" fill="#fff3bb" opacity=".28"/>
    <path d="M0 295 120 150l95 110 134-175 142 185 126-152 129 170 101-121 153 125v150H0Z" fill="#8ea8bb" opacity=".55"/>
    <path d="M0 365q176-102 343-12 187-117 357-7 171-94 300-4v338H0Z" fill="url(#secret-grass)"/>
    <path d="M0 500q178-83 355 4 180-105 352-7 159-84 293-1v195H0Z" fill="#69bd81"/>
    <path d="M200 478C224 410 319 414 380 350s62-112 116-137" fill="none" stroke="#4b956d" stroke-width="39" stroke-linecap="round" opacity=".8"/>
    <path d="M200 478C246 570 414 603 496 509s-31-153-7-218 132-72 200-54 74 69 105 39" fill="none" stroke="url(#secret-path)" stroke-width="100" stroke-linecap="round"/>
    <path d="M200 478C246 570 414 603 496 509s-31-153-7-218 132-72 200-54 74 69 105 39" fill="none" stroke="#fff3c4" stroke-width="4" stroke-dasharray="2 19" stroke-linecap="round" opacity=".9"/>
    <g transform="translate(135 367)"><path d="M0 110V42q0-81 66-81t66 81v68Z" fill="#c07bb2" stroke="#fff1d2" stroke-width="9"/><path d="M25 110V44q0-48 41-48t41 48v66Z" fill="#544778" stroke="#f8d9ea" stroke-width="6"/><path d="M65 110V46" stroke="#e8c293" stroke-width="7"/><path d="M-6 14q27-56 58-39m75 10q31-44 49-8" fill="none" stroke="#387c62" stroke-width="14" stroke-linecap="round"/><g fill="#6dbd80"><ellipse cx="8" cy="-22" rx="16" ry="8" transform="rotate(-30 8 -22)"/><ellipse cx="160" cy="-21" rx="16" ry="8" transform="rotate(25 160 -21)"/></g></g>
    <g transform="translate(498 115)"><path d="M0 78V10h75v68Z" fill="#fff0d8" stroke="#fff9ee" stroke-width="5"/><path d="m-10 13 47-46 48 46Z" fill="#a96bb8" stroke="#fce6b9" stroke-width="5"/><path d="M27 45h20v33H27Z" fill="#765180"/><path d="M10 28h13v17H10Zm42 0h13v17H52Z" fill="#9be3e8"/></g>
    <g transform="translate(780 272)"><ellipse cx="0" cy="26" rx="79" ry="31" fill="#53b8cf" stroke="#e6fbf5" stroke-width="7"/><ellipse cx="0" cy="19" rx="55" ry="14" fill="#c2eff0"/><path d="M0 12V-76m0 35q-36-32-32-57 31 8 32 42m2 20q36-35 31-58-32 9-31 45" fill="none" stroke="#70d5df" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="-78" r="10" fill="#fff9c6" filter="url(#secret-glow)"/></g>
    <g fill="none" stroke="#387d61" stroke-width="10" stroke-linecap="round"><path d="M45 514q17-75 45-98m863 95q-27-79-52-103m-777 180q21-50 39-59m677 43q-8-49-26-69"/></g>
    <g fill="#62b879"><ellipse cx="77" cy="410" rx="22" ry="10" transform="rotate(-30 77 410)"/><ellipse cx="122" cy="432" rx="22" ry="10" transform="rotate(30 122 432)"/><ellipse cx="892" cy="412" rx="23" ry="10" transform="rotate(-30 892 412)"/><ellipse cx="932" cy="439" rx="23" ry="10" transform="rotate(30 932 439)"/><ellipse cx="191" cy="580" rx="20" ry="9"/><ellipse cx="863" cy="565" rx="21" ry="9"/></g>
    <g filter="url(#secret-glow)"><circle cx="280" cy="330" r="7" fill="#fff8b7"/><circle cx="461" cy="405" r="6" fill="#fff8b7"/><circle cx="640" cy="473" r="6" fill="#fff8b7"/><circle cx="712" cy="198" r="7" fill="#fff8b7"/></g>
    ${pins}
    <g class="story-map-birds" fill="none" stroke="#fffdf0" stroke-width="4" stroke-linecap="round"><path d="M92 117q9-12 18 0 9-12 18 0"/><path d="M170 84q8-10 16 0 8-10 16 0"/><path d="M865 164q8-11 16 0 8-11 16 0"/></g>
  </svg>`;
}

export function scenicMap(book, completed, points) {
  if (book.id === "secret-garden") return secretGardenMap(completed, points.slice(0, book.missions.length));
  const a = sceneSpec(book),
    palette =
      book.realm === "doraemon"
        ? "#4cd4ee"
        : book.realm === "fairy"
          ? "#f0c16c"
          : "#78dab7";
  return `<svg viewBox="0 0 1000 680" class="story-map-art detailed-map" preserveAspectRatio="none" aria-hidden="true"><svg viewBox="${a.x} ${a.y} ${a.w} ${a.h}" width="1000" height="680" preserveAspectRatio="xMidYMid slice"><image href="${a.src}" width="${a.iw}" height="${a.ih}"/></svg><g class="story-map-lights">${[
    [18, 87],
    [78, 82],
    [53, 44],
    [86, 50],
    [9, 54],
  ]
    .map(
      ([x, y], i) =>
        `<circle cx="${x * 10}" cy="${y * 6.8}" r="${3 + (i % 2)}" fill="#ffebb4" class="map-firefly" style="animation-delay:${i * 0.8}s"/>`,
    )
    .join(
      "",
    )}</g>${points.map(([x, y], i) => (completed.includes(book.missions[i]?.id) ? `<g class="story-built map-built-marker" transform="translate(${x * 10} ${y * 6.8 + 18})"><ellipse rx="44" ry="12" fill="${palette}99"/><path d="M-21-9 0-21 23-10 1 4Z" fill="#ffe5a2"/><path d="M-21-9v21L1 25V4Z" fill="#d9b16e"/><path d="M1 4v21l22-13v-22Z" fill="#fff0b8"/><path d="M0-43V-13m0-30h20l-6 7 6 7H0" fill="${palette}" stroke="#8b7254" stroke-width="1.5"/></g>` : `<g class="map-planned-marker" transform="translate(${x * 10} ${y * 6.8 + 18})"><ellipse rx="37" ry="12" fill="#16445b77" stroke="#fbf3d7" stroke-width="1.5" stroke-dasharray="4 5"/></g>`)).join("")}<g class="story-map-birds" fill="none" stroke="#fff8db" stroke-width="3" stroke-linecap="round"><path d="M95 63q7-9 15 0 8-9 15 0"/><path d="M140 42q6-8 12 0 6-8 12 0"/></g></svg>`;
}
export function storyCastleArt(completed, home = {}) {
  const wall =
      { rose: "#edb9d2", sky: "#a1c8de", mint: "#a4cbbb" }[home.wall] ||
      "#edb9d2",
    roof =
      { violet: "#8770b5", blue: "#558bb9", gold: "#d3a44e" }[home.roof] ||
      "#8770b5";
  const built = (id) => completed.includes("castle-" + id),
    piece = (id, html) =>
      `<g class="castle-piece ${built(id) ? "castle-finished" : "castle-blueprint"}" opacity="${built(id) ? 1 : 0.16}">${html}</g>`;
  const tower = (x, y, w, h) =>
    `<path d="M${x} ${y}h${w}v${h}l-${w / 2} 12-${w / 2}-12Z" fill="${wall}" stroke="#8c718e" stroke-width="2"/><path d="m${x - 8} ${y} ${w / 2 + 8}-${w * 0.9} ${w / 2 + 8} ${w * 0.9}Z" fill="${roof}" stroke="#66557e" stroke-width="2"/>${[0, 1].map((i) => `<path d="M${x + w * 0.32} ${y + 25 + i * 55}q${w * 0.18}-20 ${w * 0.36} 0v27h-${w * 0.36}Z" fill="#ffedb0" stroke="#a99282"/>`).join("")}<path d="M${x + w / 2} ${y - w * 0.9}v-26l29 8-29 10" fill="#efd079" stroke="#a98759"/>`;
  return `<svg class="story-castle-construction" viewBox="0 0 1000 680" role="img" aria-label="Lâu đài của Bông. ${["gate", "tower", "aquarium", "garden", "workshop", "hall"].filter(built).length} trên 6 phần đã xây."><rect width="1000" height="680" fill="#daedf0"/><path d="M0 260Q250 130 500 260t500 0v420H0Z" fill="#b6d6b5"/><path d="m162 476 325-115 352 127-333 142Z" fill="#d3c2aa"/><path d="M494 680V540" stroke="#f8dfbc" stroke-width="73"/>${piece("hall", `<path d="M319 289h344v240H319Z" fill="${wall}" stroke="#8b718f" stroke-width="3"/><path d="m290 292 204-132 204 132Z" fill="${roof}" stroke="#66557e" stroke-width="3"/><path d="M408 360q86-88 172 0v113H408Z" fill="#fdf0c5" stroke="#c2a26e" stroke-width="5"/><path d="M494 317v152m-83-71h165" stroke="#c8b1a1" stroke-width="6"/><circle cx="494" cy="238" r="23" fill="#f1ce7c"/>`)}${piece("tower", tower(215, 210, 112, 324))}${piece("aquarium", tower(658, 264, 127, 271) + '<ellipse cx="721" cy="381" rx="35" ry="26" fill="#94dce2"/><path d="M697 384q15-21 30 0l13-8v18l-13-8q-15 21-30-2" fill="#e9b360"/>')}${piece("gate", `<path d="M297 474h399v100H297Z" fill="${wall}" stroke="#8c718e" stroke-width="3"/><path d="M442 574v-64q52-54 104 0v64Z" fill="#82677d"/><path d="M452 516h84m-63-12v67m43-67v67" stroke="#f0c97b" stroke-width="5"/><path d="M292 473h410" stroke="#fae3c5" stroke-width="20" stroke-dasharray="22 8"/>`)}${piece("workshop", '<path d="M774 455h140v99H774Z" fill="#edd8b4" stroke="#b58d75" stroke-width="2"/><path d="m756 454 89-65 88 65Z" fill="#b98b9f"/><path d="M812 553v-60h58v60Z" fill="#9d7d73"/>')}${piece("garden", Array.from({ length: 30 }, (_, i) => `<path d="M${65 + (i % 10) * 31} ${540 + Math.floor(i / 10) * 32}v-20" stroke="#659369" stroke-width="3"/><circle cx="${65 + (i % 10) * 31}" cy="${518 + Math.floor(i / 10) * 32}" r="8" fill="${i % 2 ? "#ee94b7" : "#f8d47c"}"/>`).join("") + '<ellipse cx="800" cy="610" rx="75" ry="22" fill="#9bd5de"/><path d="M800 609v-42" stroke="#eafaff" stroke-width="7"/><path d="M778 583q22-33 44 0" stroke="#eafaff" stroke-width="5" fill="none"/>')}<path d="M75 245q90-140 180 0m530-20q90-140 180 0" fill="#78b394" opacity=".45"/></svg>`;
}
