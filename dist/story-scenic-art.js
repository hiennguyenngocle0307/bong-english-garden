export function sceneSpec(book) {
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
export function scenicMap(book, completed, points) {
  const a = sceneSpec(book),
    palette =
      book.realm === "doraemon"
        ? "#4cd4ee"
        : book.realm === "fairy"
          ? "#f0c16c"
          : "#78dab7";
  return `<svg viewBox="0 0 1000 680" class="story-map-art detailed-map" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><svg viewBox="${a.x} ${a.y} ${a.w} ${a.h}" width="1000" height="680" preserveAspectRatio="xMidYMid slice"><image href="${a.src}" width="${a.iw}" height="${a.ih}"/></svg><g class="story-map-lights">${[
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
