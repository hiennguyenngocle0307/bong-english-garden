import { lifePortraits } from "./life-portraits.js?v=details-spelling-20261129";
import { storyAppearance } from "./story-state.js?v=details-spelling-20261129";
export function blockStoryAvatar(s) {
  const a = storyAppearance(s),
    c = a.colour,
    h = a.hair,
    gown = a.outfit === "gown",
    boy = a.gender === "boy";
  return `<svg viewBox="0 0 140 190" class="story-block-avatar" aria-hidden="true"><ellipse cx="70" cy="178" rx="39" ry="9" fill="#33486235"/><g class="block-leg left"><path d="M47 135h17v35H47Z" fill="#f2d0b4"/><path d="M44 164h22v12H39v-8Z" fill="${a.shoes}"/></g><g class="block-leg right"><path d="M76 135h17v35H76Z" fill="#f2d0b4"/><path d="M74 164h22l7 5v7H74Z" fill="${a.shoes}"/></g>${gown ? `<path d="M47 92h46l19 53-43 13-41-15Z" fill="${c}" stroke="#635575"/><path d="m69 95 24-3 19 53-43 13Z" fill="#ffffff24"/><path d="m36 132 33 11 35-11" stroke="#f5d8a0" stroke-width="3" fill="none"/>` : `<path d="M47 89h46v54H47Z" fill="${c}"/><path d="m93 89 13 9v46l-13-1Z" fill="#687591"/><path d="M47 139h21v28H47Zm27 0h20v28H74Z" fill="#66718d"/><path d="m57 92 13 21 13-21" fill="#fff1d2"/>`}<g class="block-arm left"><path d="M33 93h15v42H33Z" fill="#f2d0b4"/><path d="M31 90h19v17H31Z" fill="${c}"/></g><g class="block-arm right"><path d="M93 93h16v42H93Z" fill="#edc3a4"/><path d="M92 90h20v17H92Z" fill="${c}"/></g><path d="M60 74h19v20H60Z" fill="#ebc4aa"/><path d="M35 27 86 15 107 29v51L57 92 35 77Z" fill="${h}"/><path d="M36 34 85 23v55L57 86 36 73Z" fill="#ffdfc3"/><path d="m85 23 19 9v46l-19 0Z" fill="#eec4a4"/><path d="M35 27 86 15 107 29 56 42Z" fill="${h}"/><path d="M35 31v22l22-9 29-9V23Z" fill="${h}"/>${boy ? "" : `<path d="M30 46h12v56l-13-8Zm62-15 15 2v68l-13-7Z" fill="${h}"/>`}<ellipse cx="52" cy="61" rx="4" ry="6" fill="#4b4d69"/><ellipse cx="74" cy="57" rx="4" ry="6" fill="#4b4d69"/><circle cx="51" cy="59" r="1.2" fill="#fff"/><circle cx="73" cy="55" r="1.2" fill="#fff"/><path d="m56 73 9 3 9-5" fill="none" stroke="#a87080" stroke-width="2"/>${a.hat.shape === "crown" ? `<path d="m42 25-3-19 14 9 12-15 8 13 17-6-2 18-23 7Z" fill="${a.hat.colour}" stroke="#ba9456"/>` : `<path d="M32 24 59 10 95 10 111 28 58 41Z" fill="${a.hat.colour}"/>`}${a.charm.shape === "book" ? '<path d="m103 118 25 7-4 28-23-7Z" fill="#b49ad3" stroke="#7f6b9a"/>' : a.charm.shape === "none" ? "" : '<path d="m108 139 9-52" stroke="#d7c17b" stroke-width="4"/><path d="m118 73 5 9 11 2-8 8 2 11-10-6-9 6 2-11-8-8 11-2Z" fill="#f6d981"/>'}</svg>`;
}
export function storyLifePortrait(m) {
  const p = lifePortraits[m.person];
  if (p)
    return `<img class="story-life-photo" src="${p.src}" alt="Chân dung ${p.caption}" loading="lazy" width="140" height="180">`;
  const id = m.person,
    deep = ["mandela", "maathai"].includes(id),
    brown = id === "johnson",
    skin = deep
      ? "#915d43"
      : brown
        ? "#b77e58"
        : id === "ngoc-ky"
          ? "#d4a279"
          : "#efc6a8",
    hair = ["einstein", "edison", "ngoc-ky"].includes(id)
      ? "#d1d1d3"
      : ["newton", "leonardo", "pasteur"].includes(id)
        ? "#8a7868"
        : "#414052",
    shirt = ["curie", "pasteur", "fleming"].includes(id)
      ? "#e8edf0"
      : ["ride", "johnson"].includes(id)
        ? "#739fc4"
        : "#7d889f",
    glasses = ["gates", "jobs", "johnson", "ngoc-ky"].includes(id),
    beard = ["einstein", "tesla", "leonardo", "pasteur"].includes(id);
  return `<svg viewBox="0 0 140 180" class="story-life-portrait" aria-hidden="true"><ellipse cx="70" cy="166" rx="48" ry="9" fill="#33486222"/><path d="M25 161v-36q4-29 45-29t45 29v36Z" fill="${shirt}"/><path d="m53 100 17 27 17-27" fill="#e9d6c0"/><path d="M62 80h16v25H62Z" fill="${skin}"/><path d="M34 37q4-25 36-25t36 25v36q-7 28-36 29-29-1-36-29Z" fill="${skin}"/><path d="M32 45q-7-39 38-39t38 39l-13-14q-20 13-51 6Z" fill="${hair}"/><path d="M31 39h10v40H31Zm68-2h11v40H99Z" fill="${hair}"/><ellipse cx="52" cy="58" rx="5" ry="7" fill="#464657"/><ellipse cx="87" cy="58" rx="5" ry="7" fill="#464657"/><circle cx="50" cy="56" r="1.5" fill="#fff"/><circle cx="85" cy="56" r="1.5" fill="#fff"/>${glasses ? '<path d="M37 49h30v22H37Zm36 0h30v22H73Zm-6 8h6" fill="none" stroke="#5c5968" stroke-width="3"/>' : ""}${beard ? `<path d="M52 80q18-17 36 0l-18 6Z" fill="${hair}"/>` : ""}<path d="M60 88q10 6 20 0" fill="none" stroke="#9a6871" stroke-width="2"/><path d="M48 137h44" stroke="#c9d5df" stroke-width="3"/></svg>`;
}
export function storyHomeArt(completed, home = {}) {
  const wall =
      { rose: "#e4acc4", sky: "#a1c8de", mint: "#a4cbbb" }[home.wall] ||
      "#e4acc4",
    roof =
      { violet: "#9587bd", blue: "#729bc2", gold: "#d4b06b" }[home.roof] ||
      "#9587bd",
    stage = (id, html) =>
      `<g opacity="${completed.includes(id) ? 1 : 0.13}">${html}</g>`;
  return `<svg class="story-map-art" viewBox="0 0 1000 680" aria-hidden="true"><rect width="1000" height="680" fill="#d0e0e7"/><circle cx="820" cy="97" r="55" fill="#fff0d1"/><path d="M0 270q200-100 450 0t550 0v410H0Z" fill="#b5d2b7"/><path d="M500 680V490" stroke="#ead7bd" stroke-width="85"/>${stage("home-foundation", `<path d="M250 340 640 285 814 365 420 430Z" fill="#b3aaad"/><path d="M250 340v169l170 69 394-79V365L420 430Z" fill="${wall}" stroke="#a68caa" stroke-width="3"/><path d="m221 341 180-133 448 126-429 110Z" fill="${roof}" stroke="#7d789e" stroke-width="3"/><path d="M461 568v-99l71-14v99Z" fill="#806a91"/><circle cx="518" cy="510" r="4" fill="#edcb85"/>`)}${stage("home-bedroom", `<path d="M540 224h160v210H540Z" fill="${wall}" stroke="#a68caa" stroke-width="3"/><path d="m520 228 100-114 103 114Z" fill="${roof}"/><path d="M578 273q40-40 80 0v91h-80Z" fill="#fff0c3"/><path d="M579 330h78v35h-78Z" fill="#d8b6d4"/><path d="M585 312h30v17h-30Z" fill="#fff"/>`)}${stage("home-reading", '<path d="M294 389h91v106h-91Z" fill="#fff0c9" stroke="#b28a8e" stroke-width="4"/><path d="M300 408h72m-72 25h72m-72 25h72" stroke="#a99099" stroke-width="5"/><path d="M309 415v17m11-16v16m18-15v15m16-14v14m9-14v14" stroke="#a49bbf" stroke-width="8"/>')}${stage("home-kitchen", '<path d="M640 427h91v74h-91Z" fill="#fceac0" stroke="#a78394" stroke-width="4"/><path d="M645 467h81" stroke="#a890a1" stroke-width="5"/><ellipse cx="686" cy="462" rx="22" ry="7" fill="#c8ae9c"/>')}${stage("home-garden", Array.from({ length: 20 }, (_, i) => `<path d="M${90 + i * 43} 610v-25" stroke="#74947c" stroke-width="4"/><circle cx="${90 + i * 43}" cy="581" r="10" fill="${i % 2 ? "#e2a3b7" : "#f1cf80"}"/>`).join("") + '<path d="M107 460h154v30H107Zm10 25v50m132-50v50" stroke="#997c79" stroke-width="10" fill="#cba5a8"/>')}<path d="M52 559q80-95 160 0m621 0q62-92 121 0" fill="#85ad97"/></svg>`;
}
