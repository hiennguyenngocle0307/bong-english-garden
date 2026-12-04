// Picture-book illustrations for the story rounds (#rounds).
// sceneSVG(story, pageIndex) draws one 800×450 vector picture that matches the
// page: the setting (woods, kitchen, bedroom, farm, lake, ballroom…), the props
// the text talks about (three bowls, a broken chair, a straw house, a net…) and
// the cast in poses and moods. Everything is SVG, so it stays sharp on any screen.
// iconSVG(word) draws the small picture used in the glossary and inside sentences.
import { figureSVG, headSVG } from './story-rounds-art.js?v=rounds-character-stickers-20261205-r2';

let uid = 0;
const T = (x, y, s = 1, inner = '', flip = false, rot = 0) => `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''} scale(${flip ? -s : s} ${s})">${inner}</g>`;
const shadow = (x, y, w) => `<ellipse cx="${x}" cy="${y + 2}" rx="${w}" ry="${w * 0.16}" fill="#1b2a3a" opacity=".16"/>`;
const OUT = 'stroke="#3a2a3348" stroke-width="1.5" stroke-linejoin="round"';

// ---------------- props (origin = bottom centre) ----------------
const RAW = {
  pine: (c = '#3f8f5a') => `<g ${OUT}><rect x="-6" y="-26" width="12" height="26" fill="#7a5232"/><path d="M0 -150l44 70h-22l34 46h-112l34-46h-22z" fill="${c}"/><path d="M0 -150l44 70h-22l34 46h-56z" fill="#000" opacity=".08" stroke="none"/></g>`,
  tree: (c = '#5fb35a') => `<g ${OUT}><path d="M-9 0q4-40 0-80h18q-4 40 0 80z" fill="#8a5a36"/><circle cx="-34" cy="-96" r="38" fill="${c}"/><circle cx="34" cy="-100" r="40" fill="${c}"/><circle cx="0" cy="-136" r="46" fill="${c}"/><circle cx="18" cy="-146" r="14" fill="#fff" opacity=".18" stroke="none"/><circle cx="-30" cy="-110" r="5" fill="#e0463e" stroke="none"/><circle cx="26" cy="-92" r="5" fill="#e0463e" stroke="none"/></g>`,
  blossom: () => P.tree('#ffb7cf').replace(/#e0463e/g, '#fff'),
  acacia: () => `<g ${OUT}><path d="M-8 0q6-60-30-110M8 0q-2-60 40-104M0 -50q10-30 4-70" stroke="#7a5232" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="-50" cy="-118" rx="70" ry="22" fill="#6fae4a"/><ellipse cx="44" cy="-116" rx="76" ry="24" fill="#7dbb52"/><ellipse cx="0" cy="-136" rx="64" ry="20" fill="#8ccb5e"/></g>`,
  bush: (c = '#4fa356') => `<g ${OUT}><circle cx="-22" cy="-16" r="20" fill="${c}"/><circle cx="20" cy="-18" r="22" fill="${c}"/><circle cx="0" cy="-30" r="24" fill="${c}"/></g>`,
  flower: (c = '#ff7aa8') => `<g><path d="M0 0v-22" stroke="#3f8f5a" stroke-width="3"/><g transform="translate(0 -26)" ${OUT}>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-7" rx="5" ry="8" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="4.5" fill="#ffd34d"/></g></g>`,
  flowers: (n = 7, w = 120, cols = ['#ff7aa8', '#ffd34d', '#ffffff', '#9b7aff']) => Array.from({ length: n }, (_, i) => T(-w / 2 + i * w / (n - 1), (i % 2) * 6, 0.9, P.flower(cols[i % cols.length]))).join(''),
  rock: (c = '#a9b2bd') => `<path d="M-40 0q-6-30 20-40q24-12 44 4q20 14 16 36z" fill="${c}" ${OUT}/><path d="M-18 -30q12-8 26-2" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none"/>`,
  mushroom: () => `<g ${OUT}><rect x="-5" y="-14" width="10" height="14" rx="3" fill="#fff4e0"/><path d="M-16 -12q16-26 32 0z" fill="#e0463e"/><circle cx="-6" cy="-18" r="3" fill="#fff" stroke="none"/><circle cx="5" cy="-20" r="2.4" fill="#fff" stroke="none"/></g>`,
  cottage: (roof = '#c9573c', wall = '#fff0d6', door = '#8a5a36') => `<g ${OUT}><rect x="-80" y="-110" width="160" height="110" fill="${wall}"/><path d="M-100 -106l100-74l100 74z" fill="${roof}"/><path d="M-92 -108l92-66l92 66" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5"/><rect x="40" y="-182" width="20" height="40" fill="#9a6a4a"/><rect x="-20" y="-64" width="40" height="64" rx="18" fill="${door}"/><circle cx="12" cy="-32" r="3" fill="#ffd34d"/><rect x="-66" y="-84" width="34" height="30" fill="#a8dcff"/><path d="M-49 -84v30M-66 -69h34" stroke="#fff" stroke-width="3"/><rect x="32" y="-84" width="34" height="30" fill="#a8dcff"/><path d="M49 -84v30M32 -69h34" stroke="#fff" stroke-width="3"/><path d="M-70 -50h42M28 -50h42" stroke="#7a5232" stroke-width="5"/>${T(-49, -50, .5, P.flowers(4, 60))}${T(49, -50, .5, P.flowers(4, 60))}</g>`,
  table: (w = 300, c = '#b07a4a') => `<g ${OUT}><rect x="${-w / 2 + 18}" y="-70" width="12" height="70" fill="${c}"/><rect x="${w / 2 - 30}" y="-70" width="12" height="70" fill="${c}"/><rect x="${-w / 2}" y="-84" width="${w}" height="16" rx="4" fill="${c}"/><rect x="${-w / 2 + 4}" y="-92" width="${w - 8}" height="10" rx="4" fill="#fff" opacity=".9"/><path d="M${-w / 2 + 4} -82h${w - 8}" stroke="#ff9fb2" stroke-width="4" stroke-dasharray="10 8"/></g>`,
  bowl: (s = 1, mood = 'ok', fill = '#f3e1b8') => T(0, 0, s, `<g ${OUT}><ellipse cx="0" cy="-26" rx="30" ry="8" fill="${fill}"/><path d="M-32 -26q0 26 32 26t32-26z" fill="#5aa9ff"/><path d="M-32 -26q0 26 32 26t32-26" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="3"/><path d="M-12 -14h24" stroke="#fff" stroke-width="3" stroke-opacity=".6"/><path d="M14 -30l22 -22" stroke="#c0c8d0" stroke-width="4" stroke-linecap="round"/></g>`
    + (mood === 'hot' ? `<g fill="none" stroke="#ff7a5c" stroke-width="3.4" stroke-linecap="round" opacity=".85"><path d="M-14 -38q-8-10 0-20t0-20"/><path d="M0 -40q-8-10 0-20t0-20"/><path d="M14 -38q-8-10 0-20t0-20"/></g>` : mood === 'cold' ? `<g fill="#9fd8ff" stroke="#5aa9ff" stroke-width="1.5">${[[-18, -52], [10, -58], [-2, -44]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -7v14M-6 -3.5l12 7M-6 3.5l12-7"/>`).join('')}</g>` : mood === 'empty' ? '' : mood === 'right' ? `<g fill="#ffd34d" stroke="#e0a52a">${[[-20, -50], [18, -54]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -8l2.4 5.6l6 .6l-4.6 4l1.4 6l-5.2-3.2l-5.2 3.2l1.4-6l-4.6-4l6-.6z"/>`).join('')}</g>` : '')),
  chair: (s = 1, broken = false, c = '#c98a4b') => T(0, 0, s, broken
    ? `<g ${OUT}><rect x="-34" y="-12" width="60" height="12" rx="3" fill="${c}" transform="rotate(14)"/><rect x="-30" y="-56" width="8" height="46" fill="${c}" transform="rotate(-40 -26 -10)"/><rect x="10" y="-26" width="8" height="26" fill="${c}" transform="rotate(30 14 0)"/><path d="M-50 -20l-10-6M40 -30l12-6M-4 -40l0-12" stroke="#5a3a24" stroke-width="3" stroke-linecap="round"/><text x="0" y="-60" font-size="22" font-weight="900" fill="#e0463e" text-anchor="middle" stroke="#fff" stroke-width="4" paint-order="stroke" font-family="system-ui">CRACK!</text></g>`
    : `<g ${OUT}><rect x="-26" y="-110" width="8" height="110" fill="${c}"/><rect x="18" y="-110" width="8" height="110" fill="${c}"/><rect x="-26" y="-110" width="52" height="40" rx="6" fill="${c}"/><path d="M-14 -100v20M0 -100v20M14 -100v20" stroke="#fff" stroke-opacity=".35" stroke-width="3"/><rect x="-30" y="-58" width="60" height="10" rx="3" fill="${c}"/><rect x="-26" y="-48" width="8" height="48" fill="${c}"/></g>`),
  bed: (s = 1, c = '#5aa9ff', sleeper = '', quilt = '#ffd4e2') => T(0, 0, s, `<g ${OUT}><rect x="-80" y="-110" width="16" height="110" rx="5" fill="#a0683a"/><rect x="64" y="-80" width="16" height="80" rx="5" fill="#a0683a"/><circle cx="-72" cy="-114" r="10" fill="#c98a4b"/><rect x="-72" y="-46" width="144" height="26" fill="#fff"/><ellipse cx="-46" cy="-52" rx="22" ry="11" fill="#fff"/></g>${sleeper}<g ${OUT}><path d="M-30 -58q50-14 102 -2v38h-102z" fill="${quilt}"/><path d="M-30 -40h102" stroke="${c}" stroke-width="5" stroke-dasharray="12 8"/><rect x="-72" y="-22" width="144" height="10" fill="${c}"/></g>`),
  straw: (state = 'ok') => state === 'blown'
    ? `<g ${OUT}>${Array.from({ length: 16 }, (_, i) => `<path d="M${-90 + i * 13} ${-10 - (i * 37) % 90}l${20 + (i % 3) * 6} ${-4 + (i % 4) * 3}" stroke="#e8c046" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="M-70 0q30-14 60-4q30 8 70 4" stroke="#e8c046" stroke-width="10" fill="none"/></g>`
    : `<g ${OUT}><path d="M-70 0v-80h140v80z" fill="#f2d16b"/><path d="M-90 -76l90-70l90 70z" fill="#e8c046"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${-64 + i * 11} -78v74" stroke="#c9a02e" stroke-width="2"/>`).join('')}<path d="M-78 -86l78-58l78 58" fill="none" stroke="#c9a02e" stroke-width="3" stroke-dasharray="6 6"/><rect x="-16" y="-50" width="32" height="50" rx="12" fill="#b0803a"/></g>`,
  sticks: (state = 'ok') => state === 'blown'
    ? `<g ${OUT}>${Array.from({ length: 12 }, (_, i) => `<rect x="${-80 + i * 15}" y="${-20 - (i * 41) % 100}" width="40" height="7" rx="3" fill="#9a6a3a" transform="rotate(${(i * 47) % 90 - 45} ${-60 + i * 15} ${-16 - (i * 41) % 100})"/>`).join('')}</g>`
    : `<g ${OUT}><path d="M-72 0v-84h144v84z" fill="#b8865a"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${-66 + i * 14.6} -84v84" stroke="#7a5232" stroke-width="5"/>`).join('')}<path d="M-92 -80l92-66l92 66z" fill="#8a5a36"/><path d="M-80 -90l80-56M80 -90l-80-56M-60 -102h120" stroke="#5a3a24" stroke-width="4"/><rect x="-16" y="-50" width="32" height="50" rx="4" fill="#5a3a24"/></g>`,
  bricks: (door = 'open') => `<g ${OUT}><rect x="-80" y="-100" width="160" height="100" fill="#d9654b"/>${Array.from({ length: 8 }, (_, r) => Array.from({ length: 7 }, (_, c) => `<rect x="${-80 + c * 24 - (r % 2) * 12}" y="${-100 + r * 12.5}" width="24" height="12.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/>`).join('')).join('')}<path d="M-100 -96l100-70l100 70z" fill="#7a3d3d"/><rect x="40" y="-170" width="22" height="46" fill="#b0503a"/><rect x="-20" y="-60" width="40" height="60" rx="${door === 'closed' ? 4 : 4}" fill="${door === 'closed' ? '#3f63c9' : '#2a2030'}"/>${door === 'closed' ? '<circle cx="12" cy="-30" r="3" fill="#ffd34d"/>' : ''}<rect x="-64" y="-80" width="30" height="26" fill="#ffe9a8"/><rect x="34" y="-80" width="30" height="26" fill="#ffe9a8"/></g>`,
  puff: (dir = 1) => `<g fill="none" stroke="#bfe3ff" stroke-width="6" stroke-linecap="round" opacity=".95">${[0, 18, 36].map((y, i) => `<path d="M0 ${y - 18}q${dir * 50} ${-10} ${dir * (90 + i * 20)} 4"/>`).join('')}<path d="M${dir * 40} -30q${dir * 20} -8 ${dir * 30} 0" stroke-width="4"/></g>`,
  basket: () => `<g ${OUT}><path d="M-26 -30q26-40 52 0" fill="none" stroke="#9a6a3a" stroke-width="5"/><path d="M-32 -30h64l-8 30h-48z" fill="#c98a4b"/><path d="M-30 -20h60M-28 -10h56" stroke="#9a6a3a" stroke-width="2.4"/><path d="M-22 -30q10-14 22-4q12-10 22 4z" fill="#fff" stroke="#e0463e" stroke-dasharray="4 3"/></g>`,
  cake: (s = 1) => T(0, 0, s, `<g ${OUT}><ellipse cx="0" cy="-2" rx="40" ry="7" fill="#fff"/><rect x="-32" y="-46" width="64" height="42" rx="6" fill="#ffb7cf"/><path d="M-32 -30h64" stroke="#fff" stroke-width="6"/><path d="M-32 -46h64v8q-8 10-16 0q-8 10-16 0q-8 10-16 0q-8 10-16 0z" fill="#fff"/><circle cx="0" cy="-54" r="7" fill="#e0263e"/></g>`),
  oven: (open = true) => `<g ${OUT}><rect x="-70" y="-140" width="140" height="140" rx="10" fill="#7a8794"/><rect x="-60" y="-130" width="120" height="16" rx="4" fill="#5b6773"/><circle cx="-40" cy="-122" r="5" fill="#ffd34d"/><circle cx="-20" cy="-122" r="5" fill="#ffd34d"/><rect x="-54" y="-100" width="108" height="80" rx="8" fill="${open ? '#3a1d14' : '#5b6773'}"/>${open ? '<path d="M-40 -24q10-40 20-10q8-30 20 0q10-34 22 0z" fill="#ff8a3a"/><path d="M-30 -24q8-20 14-4q8-16 14 0z" fill="#ffd34d"/><path d="M-54 -20l-30 34h168l-30-34z" fill="#9aa6b2"/>' : '<rect x="-30" y="-70" width="60" height="30" rx="4" fill="#ffb86b" opacity=".6"/>'}</g>`,
  river: (y = 0, w = 800) => `<path d="M0 ${y}q200 -18 400 0t400 0v70q-200 16-400 0t-400 0z" fill="#5ab4ff"/><path d="M60 ${y + 26}h70M300 ${y + 40}h90M560 ${y + 22}h80M700 ${y + 48}h60" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/>`,
  net: (w = 200, h = 150, broken = false) => `<g fill="none" stroke="#c9a46a" stroke-width="3.4" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => `<path d="M${-w / 2 + i * w / 7} ${-h}q${i % 2 ? 10 : -10} ${h / 2} 0 ${h}" ${broken && i === 3 ? 'stroke-dasharray="20 30"' : ''}/>`).join('')}${Array.from({ length: 6 }, (_, i) => `<path d="M${-w / 2} ${-h + i * h / 5}q${w / 2} ${12} ${w} 0" ${broken && i === 3 ? 'stroke-dasharray="30 40"' : ''}/>`).join('')}<path d="M0 ${-h}v-80" stroke-width="4"/></g>`,
  flagStart: () => `<g ${OUT}><rect x="-3" y="-120" width="6" height="120" fill="#7a5232"/>${Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => `<rect x="${3 + c * 10}" y="${-120 + r * 10}" width="10" height="10" fill="${(r + c) % 2 ? '#fff' : '#3a2a33'}"/>`).join('')).join('')}</g>`,
  finish: (w = 300) => `<g ${OUT}><rect x="${-w / 2}" y="-170" width="10" height="170" fill="#e0463e"/><rect x="${w / 2 - 10}" y="-170" width="10" height="170" fill="#e0463e"/><rect x="${-w / 2}" y="-176" width="${w}" height="40" rx="8" fill="#fff"/>${Array.from({ length: Math.floor(w / 20) }, (_, i) => `<rect x="${-w / 2 + i * 20}" y="-176" width="10" height="10" fill="#3a2a33"/><rect x="${-w / 2 + i * 20 + 10}" y="-146" width="10" height="10" fill="#3a2a33"/>`).join('')}<text x="0" y="-150" font-size="20" font-weight="900" fill="#e0463e" text-anchor="middle" font-family="system-ui" stroke="none">FINISH</text></g>`,
  trophy: () => `<g ${OUT}><rect x="-20" y="-10" width="40" height="10" rx="3" fill="#8a5a36"/><rect x="-6" y="-26" width="12" height="16" fill="#e0a52a"/><path d="M-24 -64h48q0 40-24 40t-24-40z" fill="#ffcf3f"/><path d="M-24 -58q-16 0-12 14q4 8 14 6M24 -58q16 0 12 14q-4 8-14 6" fill="none" stroke="#e0a52a" stroke-width="5"/><path d="M-10 -56q0 18 8 24" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none"/></g>`,
  zzz: () => `<g font-family="system-ui" font-weight="900" fill="#5a6cff" stroke="#fff" stroke-width="4" paint-order="stroke"><text x="0" y="0" font-size="22">z</text><text x="16" y="-18" font-size="28">z</text><text x="36" y="-42" font-size="36">Z</text></g>`,
  beanstalk: (h = 380) => `<g ${OUT}><path d="M0 0q-40 -${h * .2} 10 -${h * .4}t-10 -${h * .4}t20 -${h * .2}" fill="none" stroke="#3f9a4a" stroke-width="22" stroke-linecap="round"/><path d="M0 0q-40 -${h * .2} 10 -${h * .4}t-10 -${h * .4}t20 -${h * .2}" fill="none" stroke="#7fd36a" stroke-width="6" stroke-linecap="round" stroke-opacity=".7"/>${Array.from({ length: 7 }, (_, i) => { const y = -30 - i * h / 7.5, s = i % 2 ? 1 : -1; return `<path d="M0 ${y}q${s * 40} -30 ${s * 66} -6q${-s * 30} 20 ${-s * 66} 6z" fill="#5fbf55"/>`; }).join('')}</g>`,
  cloud: (s = 1) => T(0, 0, s, `<g fill="#fff"><circle cx="-40" cy="-20" r="26"/><circle cx="0" cy="-34" r="34"/><circle cx="42" cy="-22" r="26"/><rect x="-66" y="-22" width="132" height="22" rx="11"/></g>`),
  castle: (c = '#f3e6ff', roof = '#9b6fe0') => `<g ${OUT}><rect x="-110" y="-160" width="220" height="160" fill="${c}"/>${[-110, 110].map(x => `<rect x="${x - 26}" y="-210" width="52" height="210" fill="${c}"/><path d="M${x - 34} -208l34 -60l34 60z" fill="${roof}"/><path d="M${x} -268v-24" stroke="#7a5232" stroke-width="3"/><path d="M${x} -292l22 7l-22 7z" fill="#ff5c8a"/>`).join('')}<rect x="-36" y="-226" width="72" height="66" fill="${c}"/><path d="M-44 -224l44 -64l44 64z" fill="${roof}"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${-110 + i * 26}" y="-174" width="14" height="14" fill="${c}"/>`).join('')}<path d="M-30 0v-60q30-36 60 0v60z" fill="#7a5232"/><path d="M-30 -40h60M-15 -76v76M15 -76v76" stroke="#5a3a24" stroke-width="3"/>${[-80, 80, -110, 110].map((x, i) => `<rect x="${x - 9}" y="${i > 1 ? -170 : -120}" width="18" height="28" rx="9" fill="#ffe9a8"/>`).join('')}</g>`,
  hen: (s = 1) => T(0, 0, s, `<g ${OUT}><path d="M-34 -30q0-34 34-34q20 0 30 14q14 -4 14 10q-6 34-44 40q-34 0-34-30z" fill="#fff4dc"/><circle cx="-18" cy="-66" r="18" fill="#fff4dc"/><path d="M-26 -84q4-12 10-4q4-10 10 2q6-4 4 6z" fill="#e0263e"/><path d="M-36 -66l-12 4l12 4z" fill="#f2a33a"/><circle cx="-22" cy="-68" r="3" fill="#3a2a33"/><path d="M-20 -54q-4 8 2 10" fill="#e0263e"/><path d="M-4 -36q14 -10 30 0q-14 14-30 0z" fill="#f3dcb8"/><path d="M-10 0v8M8 0v8" stroke="#f2a33a" stroke-width="4"/></g>`),
  goldEgg: (s = 1) => T(0, 0, s, `<g ${OUT}><path d="M0 0q-18 0-18-20q0-22 18-30q18 8 18 30q0 20-18 20z" fill="#ffcf3f"/><path d="M-8 -34q-4 8-2 16" stroke="#fff" stroke-width="4" stroke-opacity=".8" fill="none"/></g><path d="M22 -40l3 6l6 2l-6 2l-3 6l-3-6l-6-2l6-2z" fill="#fff8c4"/>`),
  egg: (s = 1, cracked = false, c = '#fffaf0') => T(0, 0, s, `<g ${OUT}><path d="M0 0q-18 0-18-20q0-22 18-30q18 8 18 30q0 20-18 20z" fill="${c}"/>${cracked ? '<path d="M-16 -26l6 5l6-7l6 7l6-6l6 5" fill="none" stroke="#3a2a33" stroke-width="2"/>' : ''}</g>`),
  nest: () => `<g ${OUT}><ellipse cx="0" cy="-10" rx="90" ry="22" fill="#b8865a"/><path d="M-86 -14q40 10 86 6t86-6M-80 -4q40 10 80 4t80-4" stroke="#7a5232" stroke-width="3" fill="none"/></g>`,
  snowman: () => `<g ${OUT}><circle cx="0" cy="-26" r="28" fill="#fff"/><circle cx="0" cy="-74" r="20" fill="#fff"/><path d="M0 -74l16 4l-16 4z" fill="#f2a33a"/><circle cx="-6" cy="-80" r="2.6" fill="#3a2a33"/><circle cx="6" cy="-80" r="2.6" fill="#3a2a33"/><path d="M-16 -58h32" stroke="#e0463e" stroke-width="6"/></g>`,
  pumpkin: (s = 1) => T(0, 0, s, `<g ${OUT}><ellipse cx="-22" cy="-30" rx="24" ry="30" fill="#f2862e"/><ellipse cx="22" cy="-30" rx="24" ry="30" fill="#f2862e"/><ellipse cx="0" cy="-30" rx="24" ry="32" fill="#ff9a3c"/><path d="M0 -62q4-14 12-16" stroke="#3f8f5a" stroke-width="6" fill="none" stroke-linecap="round"/></g>`),
  coach: () => `<g ${OUT}><circle cx="-62" cy="-30" r="30" fill="#ffd34d"/><circle cx="62" cy="-30" r="30" fill="#ffd34d"/>${[-62, 62].map(x => `<path d="M${x - 26} -30h52M${x} -56v52M${x - 18} -48l36 36M${x + 18} -48l-36 36" stroke="#c9902a" stroke-width="3"/>`).join('')}<path d="M-90 -60q0-110 90-110t90 110q-20 20-90 20t-90-20z" fill="#ff9a3c"/><path d="M-50 -60q0-80 50-80t50 80" fill="none" stroke="#f2862e" stroke-width="6"/><path d="M-30 -80q0-40 30-40t30 40z" fill="#bfe8ff"/><path d="M0 -170q4-18 18-20" stroke="#3f8f5a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-20 -176l20-18l20 18z" fill="#ffcf3f"/></g>`,
  sparkles: (n = 8, w = 200, h = 160, c = '#fff8c4') => Array.from({ length: n }, (_, i) => { const x = ((i * 73) % 100) / 100 * w - w / 2, y = -((i * 41) % 100) / 100 * h, s = 0.6 + (i % 3) * 0.3; return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -12l3 9l9 3l-9 3l-3 9l-3-9l-9-3l9-3z" fill="${c}"/>`; }).join(''),
  clock: (h = 12) => `<g ${OUT}><rect x="-34" y="-260" width="68" height="260" rx="8" fill="#8a5a36"/><circle cx="0" cy="-210" r="30" fill="#fff8e6"/>${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30} 0 -210)" d="M0 -236v6" stroke="#3a2a33" stroke-width="3"/>`).join('')}<path d="M0 -210v-22M0 -210v-16" stroke="#3a2a33" stroke-width="4" stroke-linecap="round" transform="rotate(${(h % 12) * 30} 0 -210)"/><circle cx="0" cy="-210" r="3" fill="#3a2a33"/><path d="M0 -170v80" stroke="#c9a02e" stroke-width="3"/><circle cx="0" cy="-86" r="12" fill="#ffcf3f"/></g>`,
  stairs: (n = 6) => `<g ${OUT}>${Array.from({ length: n }, (_, i) => `<rect x="${-20 * n + i * 30}" y="${-(i + 1) * 18}" width="${30 * (n - i) + 60}" height="18" fill="${i % 2 ? '#f3e6ff' : '#e6d4ff'}"/>`).join('')}<path d="M${-20 * n} 0l${30 * n} ${-18 * n}" stroke="#ff9fc0" stroke-width="8"/></g>`,
  chandelier: () => `<g ${OUT}><path d="M0 0v50" stroke="#c9a02e" stroke-width="3"/><path d="M-60 60q60 30 120 0" fill="none" stroke="#ffcf3f" stroke-width="6"/>${[-60, -30, 0, 30, 60].map(x => `<rect x="${x - 4}" y="${x === 0 ? 62 : 46}" width="8" height="16" fill="#fff"/><path d="M${x} ${x === 0 ? 50 : 34}q5 6 0 10q-5-4 0-10z" fill="#ffb53a"/><circle cx="${x}" cy="${x === 0 ? 56 : 40}" r="14" fill="#fff3a8" opacity=".35" stroke="none"/>`).join('')}</g>`,
  shoe: (s = 1) => T(0, 0, s, `<g ${OUT}><path d="M-30 0q-4-26 18-26q18 0 24 10q14 4 18 16z" fill="#cdeeff"/><path d="M-30 0l-4 12h8z" fill="#9fd8ff"/><path d="M-18 -18q10-4 20 4" stroke="#fff" stroke-width="3" fill="none"/></g><path d="M34 -28l3 6l6 2l-6 2l-3 6l-3-6l-6-2l6-2z" fill="#fff"/>`),
  shoes: (s = 1, c = '#8a4a2a') => T(0, 0, s, `<g ${OUT}>${[-22, 22].map(x => `<path d="M${x - 22} 0q-2-22 14-22q12 0 16 8q12 4 14 14z" fill="${c}"/><path d="M${x - 12} -16h10" stroke="#ffd34d" stroke-width="3"/>`).join('')}</g>`),
  leather: () => `<g ${OUT}><path d="M-60 0q-8-30 6-50q30-10 60 0q40-8 54 10q6 22-6 40z" fill="#a0683a"/><path d="M-40 -24h70" stroke="#fff" stroke-dasharray="6 6" stroke-width="2"/></g><path d="M40 -10l30 -30M50 -10l20 -30" stroke="#c0c8d0" stroke-width="4"/>`,
  coins: () => [[-20, 0], [0, -6], [18, 0], [-8, -14], [10, -18]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="7" fill="#ffcf3f" stroke="#e0a52a" stroke-width="2"/>`).join(''),
  mirror: (face = 'happy') => `<g ${OUT}><ellipse cx="0" cy="-130" rx="64" ry="90" fill="#ffcf3f"/><ellipse cx="0" cy="-130" rx="50" ry="74" fill="#bfe4ff"/><path d="M-30 -170q20-20 40-10" stroke="#fff" stroke-width="6" fill="none" stroke-opacity=".8"/><g fill="#6b3fa0" opacity=".75" stroke="none"><ellipse cx="-16" cy="-136" rx="6" ry="9"/><ellipse cx="16" cy="-136" rx="6" ry="9"/></g><path d="M-16 ${face === 'happy' ? '-108q16 14 32 0' : '-104q16-12 32 0'}" stroke="#6b3fa0" stroke-width="5" fill="none" opacity=".75"/><rect x="-10" y="-40" width="20" height="40" fill="#c9a02e"/><rect x="-36" y="-6" width="72" height="8" rx="4" fill="#c9a02e"/></g>`,
  apple: (s = 1, poison = false) => T(0, 0, s, `<g ${OUT}><path d="M0 -6q-26 10-28-18q0-26 28-20q28-6 28 20q-2 28-28 18z" fill="#e0263e"/><path d="M0 -42q2-12 10-14" stroke="#5a3a24" stroke-width="4" fill="none"/><path d="M4 -46q14-10 20 0q-12 8-20 0z" fill="#5fbf55"/><ellipse cx="-12" cy="-28" rx="5" ry="8" fill="#fff" opacity=".55" stroke="none"/></g>${poison ? '<g fill="#9b6fe0" opacity=".8"><circle cx="20" cy="-50" r="5"/><circle cx="30" cy="-64" r="4"/><circle cx="24" cy="-78" r="3"/></g>' : ''}`),
  mattresses: (n = 12, w = 200) => `<g ${OUT}>${Array.from({ length: n }, (_, i) => `<rect x="${-w / 2 + (i % 3) * 4 - 4}" y="${-(i + 1) * 20 - 30}" width="${w}" height="20" rx="9" fill="${['#ff9fc0', '#8ec9f0', '#ffd34d', '#9bd18a', '#c9a8ff'][i % 5]}"/><path d="M${-w / 2 + 10} ${-(i + 1) * 20 - 20}h${w - 20}" stroke="#fff" stroke-opacity=".6" stroke-dasharray="8 8" stroke-width="2"/>`).join('')}<rect x="${-w / 2 - 10}" y="-30" width="${w + 20}" height="30" fill="#a0683a"/><rect x="${-w / 2 - 10}" y="-${n * 20 + 80}" width="14" height="${n * 20 + 80}" fill="#a0683a"/><rect x="${w / 2 - 4}" y="-${n * 20 + 80}" width="14" height="${n * 20 + 80}" fill="#a0683a"/></g>`,
  pea: () => `<circle cx="0" cy="-6" r="6" fill="#5bbf4a" stroke="#2f7a2a" stroke-width="1.5"/><circle cx="-2" cy="-8" r="2" fill="#fff" opacity=".7"/><circle cx="0" cy="-6" r="18" fill="none" stroke="#ff5c8a" stroke-width="3" stroke-dasharray="5 4"/>`,
  window: (w = 120, h = 110, view = 'day') => {
    const sky = { day: '#a8dcff', night: '#1d2b5a', storm: '#4a5570', snow: '#cfe3f2', dawn: '#ffd3a8' }[view] || '#a8dcff';
    const out = view === 'night' ? `<circle cx="${w / 4}" cy="${-h * .7}" r="14" fill="#fff6c4"/>${P.sparkles(5, w * .8, h * .5).replace(/<path transform="translate\(([-\d.]+) ([-\d.]+)\)/g, (m, x, y) => `<path transform="translate(${x} ${Number(y) - h * .3})`)}`
      : view === 'storm' ? `<path d="M${-w / 6} ${-h * .9}l-10 30h12l-8 26l24-36h-12l8-20z" fill="#ffe14d"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${-w / 2 + 8 + i * w / 8} ${-h + 10 + (i % 3) * 12}l-6 14" stroke="#bfe3ff" stroke-width="2"/>`).join('')}`
      : view === 'woods' || view === 'day' ? `<path d="M${-w / 2} -14q${w / 4} -30 ${w / 2} -10t${w / 2} -6v20h${-w}z" fill="#7fc76a"/>${T(-w / 4, -12, .28, P.pine('#3f8f5a'))}${T(w / 4, -10, .22, P.pine('#4fa356'))}` : view === 'snow' ? `<path d="M${-w / 2} -16q${w / 2} -24 ${w} 0v16h${-w}z" fill="#fff"/>` : '';
    return `<g ${OUT}><rect x="${-w / 2 - 10}" y="${-h - 10}" width="${w + 20}" height="${h + 20}" rx="8" fill="#a0683a"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${sky}"/></g><g>${out}</g><g ${OUT}><path d="M0 ${-h}v${h}M${-w / 2} ${-h / 2}h${w}" stroke="#a0683a" stroke-width="6"/><path d="M${-w / 2 - 16} ${-h - 16}q${w / 4} ${h / 2} 0 ${h + 16}h-10v${-h - 16}z" fill="#ff9fc0"/><path d="M${w / 2 + 16} ${-h - 16}q${-w / 4} ${h / 2} 0 ${h + 16}h10v${-h - 16}z" fill="#ff9fc0"/><rect x="${-w / 2 - 20}" y="0" width="${w + 40}" height="10" rx="4" fill="#c98a4b"/></g>`;
  },
  cupboard: (open = false) => `<g ${OUT}><rect x="-50" y="-180" width="100" height="180" rx="6" fill="#b07a4a"/><rect x="-44" y="-172" width="42" height="164" rx="4" fill="#c98a4b"/>${open ? '<rect x="2" y="-172" width="42" height="164" fill="#3a2030"/>' : '<rect x="2" y="-172" width="42" height="164" rx="4" fill="#c98a4b"/>'}<circle cx="-8" cy="-90" r="4" fill="#ffd34d"/></g>`,
  rain: (w = 800, h = 450) => `<g stroke="#cfe8ff" stroke-width="2.4" stroke-linecap="round" opacity=".7">${Array.from({ length: 70 }, (_, i) => { const x = (i * 97) % w, y = (i * 53) % h; return `<path d="M${x} ${y}l-8 22"/>`; }).join('')}</g>`,
  bolt: () => `<path d="M0 0l-22 60h22l-16 56l46-74h-24l18-42z" fill="#ffe14d" stroke="#fff" stroke-width="3"/>`,
  drips: () => `<g fill="#7fc6ff">${[[-30, -120], [26, -100], [-14, -60], [34, -40]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -10q8 10 0 14q-8-4 0-14z"/>`).join('')}</g>`,
  hearts: (n = 4, w = 120) => Array.from({ length: n }, (_, i) => `<path transform="translate(${-w / 2 + i * w / (n - 1 || 1)} ${-(i % 2) * 24}) scale(${0.8 + (i % 2) * .4})" d="M0 6q-14-10-14-18q0-8 8-8q4 0 6 4q2-4 6-4q8 0 8 8q0 8-14 18z" fill="#ff5c8a" stroke="#fff" stroke-width="2"/>`).join(''),
  notes: () => `<g fill="#9b6fe0" stroke="#fff" stroke-width="2" font-size="30" font-family="serif" font-weight="900" paint-order="stroke"><text x="0" y="0">♪</text><text x="30" y="-26">♫</text><text x="62" y="-6">♪</text></g>`,
  fence: (w = 300) => `<g ${OUT}>${Array.from({ length: Math.floor(w / 30) + 1 }, (_, i) => `<path d="M${-w / 2 + i * 30 - 7} 0v-50l7-10l7 10v50z" fill="#fff4dc"/>`).join('')}<rect x="${-w / 2 - 8}" y="-40" width="${w + 16}" height="8" fill="#f0dcb8"/><rect x="${-w / 2 - 8}" y="-20" width="${w + 16}" height="8" fill="#f0dcb8"/></g>`,
  barn: () => `<g ${OUT}><rect x="-90" y="-120" width="180" height="120" fill="#d9483e"/><path d="M-104 -116l34-56h140l34 56z" fill="#8a3030"/><rect x="-36" y="-80" width="72" height="80" fill="#fff4dc"/><path d="M-36 -80l72 80M36 -80l-72 80" stroke="#d9483e" stroke-width="6"/><rect x="-14" y="-150" width="28" height="24" fill="#fff4dc"/></g>`,
  hay: () => `<g ${OUT}><path d="M-40 0q0-50 40-56q40 6 40 56z" fill="#f2d16b"/><path d="M-20 -20l6-20M0 -26v-22M18 -18l-4-22" stroke="#c9a02e" stroke-width="3"/></g>`,
  rug: (w = 300, c = '#ff9fc0') => `<ellipse cx="0" cy="0" rx="${w / 2}" ry="${w * .09}" fill="${c}"/><ellipse cx="0" cy="0" rx="${w / 2 - 14}" ry="${w * .09 - 6}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-dasharray="10 8"/>`,
  candle: () => `<g ${OUT}><rect x="-12" y="-6" width="24" height="6" rx="3" fill="#c9a02e"/><rect x="-6" y="-36" width="12" height="30" fill="#fff6dc"/></g><path d="M0 -50q8 8 0 14q-8-6 0-14z" fill="#ffb53a"/><circle cx="0" cy="-44" r="34" fill="#ffe9a8" opacity=".3"/>`,
  curtain: (h = 300) => `<g ${OUT}><path d="M0 ${-h}h80q-20 ${h / 2} 10 ${h}h-90z" fill="#c9573c"/><path d="M20 ${-h}q-10 ${h / 2} 10 ${h}M50 ${-h}q-14 ${h / 2} 20 ${h}" stroke="#8a3030" stroke-width="3" fill="none"/></g>`,
  cloth: (s = 1, c = '#3f9a6b') => T(0, 0, s, `<g ${OUT}><path d="M-20 -40l10-8h20l10 8l8 14l-8 4l-6-6v28h-28v-28l-6 6l-8-4z" fill="${c}"/><path d="M-10 -48q10 8 20 0" stroke="#ffd34d" stroke-width="3" fill="none"/></g>`),
  axe: () => `<g ${OUT}><path d="M0 0l10 -70" stroke="#8a5a36" stroke-width="7" stroke-linecap="round"/><path d="M6 -66q24 -10 30 10l-24 4z" fill="#b8c2cc"/></g>`,
  dwarfHouse: () => P.cottage('#3f9a6b', '#fff4dc', '#c9573c'),
  coachRoyal: () => `<g ${OUT}><circle cx="-50" cy="-24" r="24" fill="#c9a02e"/><circle cx="50" cy="-24" r="24" fill="#c9a02e"/><path d="M-80 -40q0-90 80-90t80 90z" fill="#fff4dc"/><path d="M-30 -60q0-40 30-40t30 40z" fill="#bfe8ff"/><path d="M-14 -130l14-16l14 16z" fill="#ffcf3f"/></g>`,
};

// Props that show a picture word become tappable (class sc-hot, data-word) while a
// layered page picture is being drawn: CUR holds that page's word keys.
const HOT = {
  cottage: ['cottage', 'house'], dwarfHouse: ['cottage', 'house'], pine: ['tree', 'forest', 'woods'], tree: ['tree', 'forest', 'woods'], blossom: ['spring', 'tree'],
  bowl: ['porridge'], chair: ['chair'], bed: ['bed', 'sleep'], straw: ['straw', 'house'], sticks: ['sticks', 'house'], bricks: ['bricks', 'house'],
  basket: ['basket'], cake: ['cake'], flowers: ['flowers'], flower: ['flowers'], oven: ['oven'], river: ['river', 'lake'], net: ['net'],
  flagStart: ['race'], finish: ['finish', 'race'], trophy: ['finish'], zzz: ['sleep'], beanstalk: ['beanstalk', 'beans'], cloud: ['cloud'], castle: ['castle'],
  hen: ['hen'], goldEgg: ['gold', 'egg'], egg: ['egg'], nest: ['egg'], snowman: ['winter'], pumpkin: ['pumpkin'], coach: ['magic', 'pumpkin'], coachRoyal: ['magic'],
  sparkles: ['magic'], clock: ['midnight'], shoe: ['shoe'], shoes: ['shoe'], leather: ['leather'], mirror: ['mirror'], apple: ['apple', 'poisoned'],
  mattresses: ['mattress'], pea: ['pea'], rain: ['storm'], bolt: ['storm'], drips: ['soaking wet'],
};
let CUR = null;
const P = new Proxy(RAW, {
  get(t, k) {
    const f = t[k]; if (typeof f !== 'function' || !CUR) return f;
    const key = (HOT[k] || []).find(x => CUR.has(x)); if (!key) return f;
    return (...a) => `<g class="sc-hot" data-word="${key}">${f(...a)}</g>`;
  },
});

// ---------------- backgrounds ----------------
function defs(u, top, bot, ground) {
  return `<defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>
  <linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ground[0]}"/><stop offset="1" stop-color="${ground[1]}"/></linearGradient>
  <radialGradient id="${u}v" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a1a30" stop-opacity=".28"/></radialGradient>
  <radialGradient id="${u}l" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff8d0" stop-opacity=".9"/><stop offset="1" stop-color="#fff8d0" stop-opacity="0"/></radialGradient></defs>`;
}
const SKY = {
  day: ['#7cc8ff', '#e6f6ff'], dusk: ['#ff9f8a', '#ffe2b0'], night: ['#16224a', '#4a5a9a'], storm: ['#2e3650', '#68708a'],
  winter: ['#b8d4ea', '#eef6fb'], spring: ['#8fd3ff', '#fff0f6'], dawn: ['#ffc39a', '#fff4d8'], savanna: ['#ffd08a', '#fff2cc'],
};
function outdoor(u, { sky = 'day', ground = ['#8fd47a', '#5fae55'], hills = ['#b6e3a0', '#9ed38a'], sun = true, groundY = 330 } = {}) {
  const night = sky === 'night' || sky === 'storm';
  let s = defs(u, ...SKY[sky], ground) + `<rect width="800" height="450" fill="url(#${u}s)"/>`;
  if (sun && !night) s += `<circle cx="660" cy="80" r="90" fill="url(#${u}l)"/><circle cx="660" cy="80" r="34" fill="#fff3a8"/>`;
  if (sky === 'night') s += `<circle cx="650" cy="80" r="30" fill="#fff6c4"/><circle cx="638" cy="72" r="26" fill="${SKY.night[0]}" opacity=".0"/>` + T(400, 200, 1, P.sparkles(14, 760, 190, '#fff6c4'));
  if (!night) s += T(150, 90, .7, P.cloud()) + T(470, 60, .55, P.cloud()) + T(760, 130, .5, P.cloud());
  s += `<path d="M0 ${groundY - 60}q120-70 250-20t260-30t290 30v120h-800z" fill="${hills[0]}"/><path d="M0 ${groundY - 20}q160-50 330-10t470-20v80h-800z" fill="${hills[1]}"/>`;
  s += `<rect y="${groundY}" width="800" height="${450 - groundY}" fill="url(#${u}g)"/>`;
  s += Array.from({ length: 18 }, (_, i) => `<path d="M${(i * 89) % 800} ${groundY + 20 + (i * 37) % 90}l4-10l4 10l4-8l3 8" stroke="${ground[1]}" stroke-width="2.4" fill="none" opacity=".8"/>`).join('');
  return s;
}
function indoor(u, { wall = '#ffe9d6', paper = '#ffd6c4', floor = ['#d9a066', '#b97f48'], floorY = 330 } = {}) {
  let s = defs(u, wall, wall, floor) + `<rect width="800" height="450" fill="${wall}"/>`;
  s += `<g fill="${paper}">${Array.from({ length: 60 }, (_, i) => `<circle cx="${20 + (i % 15) * 54 + (Math.floor(i / 15) % 2) * 27}" cy="${30 + Math.floor(i / 15) * 60}" r="5"/>`).join('')}</g>`;
  s += `<rect y="${floorY - 60}" width="800" height="60" fill="${paper}" opacity=".7"/><rect y="${floorY - 64}" width="800" height="8" fill="#fff" opacity=".7"/>`;
  s += `<rect y="${floorY}" width="800" height="${450 - floorY}" fill="url(#${u}g)"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M0 ${floorY + 12 + i * 22}h800" stroke="#8a5a36" stroke-opacity=".25" stroke-width="2"/>`).join('');
  return s;
}
const frame = u => `<rect width="800" height="450" fill="url(#${u}v)"/>`;

// ---------------- the 48 pictures ----------------
// Each entry: (S) => svg. S.bg/indoor build the setting, S.c places a cast member.
const SCENES = {
  goldilocks: [
    S => S.out({}) + `<path d="M180 450q100-80 220-90t260 -20" stroke="#ead9b4" stroke-width="40" fill="none" stroke-linecap="round"/>` + T(90, 340, .9, P.pine()) + T(720, 350, 1, P.pine('#4fa356')) + T(160, 330, .7, P.pine('#57a060')) + T(250, 320, 1, P.cottage('#8a5a36')) + T(640, 330, .8, P.tree()) + T(650, 340, .9, P.mushroom()) + S.c('goldi', 690, 372, 120, { pose: 'wave', mood: 'happy', flip: true }) + S.c('daddy', 390, 410, 170, {}) + S.c('mummy', 480, 414, 150, {}) + S.c('baby', 560, 418, 115, { pose: 'wave', mood: 'happy' }),
    S => S.in({}) + T(620, 250, 1, P.window(140, 120, 'woods')) + T(150, 330, .9, P.cupboard()) + T(400, 410, 1, P.table(460)) + T(250, 318, 1.25, P.bowl(1, 'hot')) + T(390, 318, 1.05, P.bowl(1, 'cold')) + T(520, 318, .8, P.bowl(1, 'right', '#fff')) + S.c('goldi', 600, 440, 170, { pose: 'hold', mood: 'happy' }) + `<g font-family="system-ui" font-weight="900" font-size="17" text-anchor="middle" fill="#fff" stroke="#3a2a33" stroke-width="4" paint-order="stroke"><text x="250" y="220">too hot!</text><text x="390" y="228">too cold!</text><text x="520" y="236">just right!</text></g>`,
    S => S.in({ wall: '#e9f2ff', paper: '#cfe0ff' }) + T(400, 250, 1, P.window(130, 110, 'day')) + T(150, 430, 1.55, P.bed(1, '#5aa9ff')) + T(400, 430, 1.3, P.bed(1, '#9bd18a')) + T(640, 430, 1.1, P.bed(1, '#ff9fc0', S.c('goldi', 62, -50, 118, { mood: 'sleep', rot: -86 }), '#ffd4e2')) + T(500, 444, .9, P.chair(1, true)) + T(690, 300, 1, P.zzz()),
    S => S.in({ wall: '#e9f2ff', paper: '#cfe0ff' }) + T(640, 250, 1, P.window(130, 110, 'woods')) + T(640, 430, 1.1, P.bed(1, '#ff9fc0')) + S.c('goldi', 700, 300, 120, { mood: 'surprised', pose: 'up', rot: -10 }) + S.c('daddy', 200, 430, 190, { mood: 'angry' }) + S.c('mummy', 320, 434, 170, { mood: 'surprised', pose: 'up' }) + S.c('baby', 450, 436, 130, { mood: 'sad', pose: 'reach' }) + T(470, 300, .8, P.bowl(1, 'empty', '#fff')),
  ],
  'three-pigs': [
    S => S.out({}) + T(150, 350, .85, P.straw()) + T(400, 340, .85, P.sticks()) + T(650, 350, .85, P.bricks()) + S.c('pig1', 160, 430, 110, { mood: 'happy', pose: 'wave' }) + S.c('pig2', 410, 430, 110, { mood: 'happy' }) + S.c('pig3', 640, 432, 120, { mood: 'happy', pose: 'hold' }) + T(700, 440, .6, P.flowers(5, 80)),
    S => S.out({}) + T(300, 360, 1, P.straw('blown')) + S.c('wolf', 600, 430, 200, { mood: 'angry', pose: 'reach', flip: true }) + T(520, 300, 1, P.puff(-1)) + S.c('pig1', 160, 436, 110, { mood: 'surprised', pose: 'up', flip: true }) + T(700, 440, .6, P.bush()),
    S => S.out({}) + T(330, 360, 1, P.sticks('blown')) + S.c('wolf', 620, 430, 200, { mood: 'angry', pose: 'reach', flip: true }) + T(540, 300, 1, P.puff(-1)) + S.c('pig2', 150, 436, 110, { mood: 'surprised', pose: 'up', flip: true }) + S.c('pig1', 70, 440, 100, { mood: 'surprised', pose: 'up', flip: true }),
    S => S.out({}) + T(420, 350, 1.15, P.bricks('closed')) + S.c('wolf', 720, 420, 160, { mood: 'tired', flip: false }) + S.c('pig1', 160, 432, 100, { mood: 'happy', pose: 'up' }) + S.c('pig2', 260, 436, 100, { mood: 'happy', pose: 'cheer' }) + S.c('pig3', 580, 438, 110, { mood: 'happy', pose: 'up' }) + T(240, 330, 1, P.notes()),
  ],
  'red-hood': [
    S => S.out({}) + T(260, 340, 1, P.cottage('#3f63c9')) + T(620, 330, .9, P.pine()) + T(720, 340, 1, P.pine('#4fa356')) + S.c('red', 420, 430, 160, { mood: 'happy', hold: 'basket', pose: 'wave' }) + T(560, 440, .7, P.flowers(5, 90)),
    S => S.out({}) + T(90, 340, 1, P.pine()) + T(200, 330, .8, P.pine('#4fa356')) + T(700, 340, 1, P.tree()) + T(420, 420, 1.3, P.flowers(9, 220)) + S.c('red', 300, 436, 160, { mood: 'happy', pose: 'reach', hold: 'basket' }) + S.c('wolf', 600, 434, 190, { mood: 'happy', pose: 'reach', flip: true }),
    S => S.in({ wall: '#fff0f6', paper: '#ffd6e6' }) + T(620, 240, 1, P.window(120, 100, 'woods')) + T(480, 430, 1.5, P.bed(1, '#9b6fe0', S.c('wolf', -6, -36, 132, { art: { acc: 'nightcap' }, mood: 'surprised', rot: 0.01 }), '#ffe2ec')) + S.c('red', 200, 436, 160, { mood: 'surprised', hold: 'basket' }) + `<g font-family="system-ui" font-weight="900" font-size="20" fill="#fff" stroke="#3a2a33" stroke-width="4" paint-order="stroke"><text x="230" y="230">big eyes! 👀</text></g>`,
    S => S.in({ wall: '#fff0f6', paper: '#ffd6e6' }) + T(140, 330, 1, P.cupboard(true)) + T(460, 420, 1, P.table(300)) + T(460, 326, .9, P.cake()) + S.c('man', 640, 436, 190, { mood: 'happy', hold: 'axe' }) + S.c('granny', 330, 436, 150, { mood: 'happy', pose: 'up' }) + S.c('red', 470, 440, 140, { mood: 'happy', pose: 'cheer' }) + T(740, 240, 1, P.window(90, 100, 'woods')) + T(400, 210, 1, P.hearts(4, 160)),
  ],
  gingerbread: [
    S => S.in({ wall: '#fff4e0', paper: '#ffe2b8' }) + T(220, 400, 1.1, P.oven(true)) + S.c('ginger', 400, 330, 120, { mood: 'happy', pose: 'up', rot: 12 }) + S.c('oldwoman', 600, 436, 180, { mood: 'surprised', pose: 'up' }) + T(400, 270, 1, P.sparkles(6, 160, 80, '#ffd34d')) + `<text x="430" y="200" font-family="system-ui" font-weight="900" font-size="22" fill="#fff" stroke="#3a2a33" stroke-width="4" paint-order="stroke">Run, run!</text>`,
    S => S.out({}) + T(120, 340, 1, P.barn()) + T(560, 340, 1.2, P.fence(500)) + S.c('cow', 380, 430, 150, { mood: 'angry' }) + S.c({ kind: 'horse', fur: '#a0683a' }, 540, 432, 170, { mood: 'angry' }) + S.c('ginger', 720, 440, 110, { mood: 'happy', pose: 'up', rot: 8 }) + T(260, 440, .8, P.hay()),
    S => S.out({ groundY: 320 }) + `<g transform="translate(0 330)">${P.river(10)}</g>` + T(110, 340, .9, P.tree()) + S.c('ginger', 220, 340, 110, { mood: 'surprised' }) + S.c('fox', 420, 440, 160, { mood: 'happy', pose: 'reach', flip: true }) + T(640, 360, .7, P.rock()),
    S => S.out({ groundY: 320 }) + `<g transform="translate(0 330)">${P.river(10)}</g>` + T(520, 400, 1.1, P.rock()) + S.c('ginger', 520, 370, 110, { mood: 'happy', pose: 'cheer' }) + S.c('fox', 300, 420, 140, { mood: 'sad', rot: 10 }) + T(720, 330, .7, P.cottage()) + `<path d="M560 360q60-40 110-30" stroke="#fff" stroke-width="5" stroke-dasharray="10 10" fill="none"/>`,
  ],
  'lion-mouse': [
    S => S.out({ sky: 'savanna', ground: ['#e8d27a', '#cdb45a'], hills: ['#f3dd9a', '#e6c97a'] }) + T(330, 340, 1.3, P.acacia()) + S.c('lion', 360, 430, 190, { mood: 'sleep' }) + S.c('mouse', 440, 320, 60, { mood: 'happy', rot: 20 }) + T(420, 240, 1, P.zzz()),
    S => S.out({ sky: 'savanna', ground: ['#e8d27a', '#cdb45a'], hills: ['#f3dd9a', '#e6c97a'] }) + T(200, 340, 1.1, P.acacia()) + S.c('lion', 300, 434, 200, { mood: 'happy', pose: 'hold' }) + S.c('mouse', 520, 432, 90, { mood: 'sad', pose: 'up', flip: true }) + `<text x="470" y="300" font-family="system-ui" font-weight="900" font-size="20" fill="#fff" stroke="#3a2a33" stroke-width="4" paint-order="stroke">Please!</text>`,
    S => S.out({ sky: 'savanna', ground: ['#e8d27a', '#cdb45a'], hills: ['#f3dd9a', '#e6c97a'] }) + T(400, 340, 1.4, P.acacia()) + S.c('lion', 400, 436, 190, { mood: 'sad' }) + T(400, 440, 1.1, P.net(230, 210)) + `<text x="540" y="260" font-family="system-ui" font-weight="900" font-size="26" fill="#fff" stroke="#3a2a33" stroke-width="4" paint-order="stroke">ROAR!</text>`,
    S => S.out({ sky: 'savanna', ground: ['#e8d27a', '#cdb45a'], hills: ['#f3dd9a', '#e6c97a'] }) + T(400, 340, 1.4, P.acacia()) + T(280, 440, .9, P.net(200, 140, true)) + S.c('lion', 460, 436, 190, { mood: 'happy', pose: 'up' }) + S.c('mouse', 300, 436, 80, { mood: 'happy', pose: 'cheer' }) + T(380, 260, 1, P.hearts(3, 100)),
  ],
  'tortoise-hare': [
    S => S.out({}) + T(120, 340, 1, P.tree()) + T(700, 340, .8, P.tree('#4fa356')) + S.c('hare', 330, 432, 170, { mood: 'happy', pose: 'cheer' }) + S.c('tortoise', 520, 436, 110, { mood: '', flip: true }) + T(420, 440, .7, P.flowers(4, 80)),
    S => S.out({}) + `<path d="M0 400q400-60 800-40" stroke="#e8d3a8" stroke-width="60" fill="none"/>` + T(160, 400, 1, P.flagStart()) + S.c('owl', 100, 410, 110, { pose: 'up' }) + S.c('hare', 620, 400, 150, { mood: 'happy', rot: 8 }) + S.c('tortoise', 240, 420, 80, {}) + `<path d="M520 360h-60M520 380h-80M520 340h-40" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    S => S.out({}) + T(260, 340, 1.3, P.tree()) + S.c('hare', 270, 436, 160, { mood: 'sleep', rot: -6 }) + T(330, 290, 1, P.zzz()) + S.c('tortoise', 560, 440, 100, { flip: true, mood: 'happy' }) + `<path d="M640 430h60M640 410h40" stroke="#fff" stroke-width="4" stroke-dasharray="6 8"/>`,
    S => S.out({}) + T(460, 430, 1.2, P.finish(320)) + S.c('tortoise', 460, 440, 110, { mood: 'happy' }) + T(520, 400, .7, P.trophy()) + S.c('hare', 160, 430, 150, { mood: 'surprised', pose: 'up', rot: 10 }) + S.c('owl', 680, 430, 110, { mood: 'happy', pose: 'up' }) + T(460, 180, 1, P.sparkles(8, 260, 80, '#ffd34d')),
  ],
  beanstalk: [
    S => S.out({}) + T(260, 340, 1, P.cottage('#7a8c5a')) + S.c('mum', 480, 434, 180, { mood: 'angry', pose: 'up' }) + S.c('jack', 640, 436, 150, { mood: 'sad', hold: 'beans' }) + T(380, 210, 1.4, P.sparkles(6, 120, 60, '#b38cff')) + `<g fill="#7b4fd0">${[[340, 180], [370, 160], [400, 175], [360, 200]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5"/>`).join('')}</g>`,
    S => S.out({ sky: 'spring' }) + T(130, 340, .8, P.cottage('#7a8c5a')) + T(610, 150, 1.9, P.cloud()) + T(610, 128, .42, P.castle()) + T(470, 440, 1.1, P.beanstalk(430)) + S.c('jack', 450, 300, 110, { mood: 'happy', pose: 'up' }) + T(250, 80, 1, P.cloud()),
    S => S.in({ wall: '#e7dcff', paper: '#d4c4ff', floor: ['#bfa6ff', '#9b82e0'] }) + T(660, 330, 1, P.cupboard(true)) + S.c('jack', 660, 290, 90, { mood: 'surprised' }) + S.c('giant', 300, 440, 290, { mood: 'angry', pose: 'up' }) + T(520, 420, 1.2, P.hen()) + T(560, 432, .8, P.goldEgg()) + T(590, 436, .7, P.goldEgg()) + `<text x="120" y="110" font-family="system-ui" font-weight="900" font-size="28" fill="#fff" stroke="#3a2a33" stroke-width="5" paint-order="stroke">Fee-fi-fo-fum!</text>`,
    S => S.out({ sky: 'spring' }) + T(160, 340, .9, P.cottage('#7a8c5a')) + `<path d="M690 340q-6-24 4-40" stroke="#3f9a4a" stroke-width="18" stroke-linecap="round"/>` + T(690, 344, .7, P.axe()) + S.c('mum', 360, 436, 170, { mood: 'happy', pose: 'up' }) + S.c('jack', 500, 438, 150, { mood: 'happy', pose: 'hold' }) + T(520, 336, .7, P.hen()) + T(440, 440, 1, P.goldEgg()) + T(470, 444, .8, P.goldEgg()) + T(600, 446, .9, P.goldEgg()) + T(430, 210, 1, P.sparkles(8, 300, 100, '#ffd34d')),
  ],
  'ugly-duckling': [
    S => S.out({ ground: ['#9fd88a', '#6fbf62'] }) + T(600, 330, .8, P.barn()) + T(300, 420, 1.2, P.nest()) + S.c('mother', 160, 430, 140, { mood: 'happy' }) + [230, 280, 330, 380].map((x, i) => S.c('mother', x, 410 - (i % 2) * 4, 60, { art: { colour: '#ffd84d', acc: '' }, mood: 'happy' })).join('') + T(440, 410, 1.5, P.egg(1, true, '#d9dde2')) + S.c('duckling', 520, 440, 90, { mood: 'surprised' }),
    S => S.out({ sky: 'winter', ground: ['#ffffff', '#dfe9f2'], hills: ['#eef4fa', '#e2ecf5'], sun: false, groundY: 320 }) + `<ellipse cx="460" cy="400" rx="300" ry="46" fill="#a8d0ea"/><path d="M220 396h120M480 410h140" stroke="#fff" stroke-width="5"/>` + T(110, 330, .9, P.pine('#5f9a7a').replace(/fill="#5f9a7a"/, 'fill="#6fa58a"')) + T(110, 250, .9, `<path d="M-30 0q30-20 60 0" fill="#fff"/>`) + S.c('duckling', 300, 380, 100, { mood: 'sad' }) + T(680, 360, .8, P.snowman()) + `<g fill="#fff">${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 131) % 800}" cy="${(i * 71) % 300}" r="${2 + i % 3}"/>`).join('')}</g>`,
    S => S.out({ sky: 'spring', groundY: 320 }) + `<ellipse cx="480" cy="400" rx="330" ry="52" fill="#7cc6f0"/>` + T(110, 330, 1, P.blossom()) + S.c('swan', 480, 400, 130, { mood: 'happy' }) + S.c('swan', 620, 410, 120, { mood: 'happy' }) + S.c('duckling', 220, 440, 100, { mood: 'surprised', flip: true }) + T(730, 330, .8, P.blossom()),
    S => S.out({ sky: 'spring', groundY: 320 }) + `<ellipse cx="420" cy="404" rx="360" ry="54" fill="#7cc6f0"/>` + T(110, 330, 1, P.blossom()) + S.c('duckling', 380, 396, 150, { art: { kind: 'swan', colour: '#ffffff' }, mood: 'happy' }) + `<g opacity=".35" transform="translate(380 404) scale(1 -.5)">${figureSVG({ kind: 'swan' }, { h: 150 })}</g>` + S.c('swan', 560, 404, 140, { mood: 'happy', flip: true }) + S.c('swan', 640, 412, 120, { mood: 'happy', flip: true }) + T(400, 240, 1, P.hearts(3, 120)),
  ],
  cinderella: [
    S => S.in({ wall: '#efe4d6', paper: '#dccbb4', floor: ['#b0a090', '#968676'] }) + T(600, 400, 1, `<g ${OUT}><rect x="-110" y="-200" width="220" height="200" fill="#a08a78"/><rect x="-70" y="-120" width="140" height="120" rx="60" fill="#3a2a2a"/><path d="M-40 0q10-50 20-20q10-40 20 0q10-30 20 0z" fill="#ff8a3a"/></g>`) + S.c('cinder', 330, 436, 170, { mood: 'sad', hold: 'broom', art: { outfit: '#a8968a', acc: '' } }) + T(200, 250, 1, P.window(100, 90, 'day')),
    S => S.out({ sky: 'night', ground: ['#5a8a6a', '#3f6a52'], hills: ['#355a6a', '#2c4a5a'] }) + T(560, 430, 1, P.coach()) + T(560, 300, 1, P.sparkles(10, 300, 200, '#fff8c4')) + S.c('fairy', 160, 436, 160, { mood: 'happy', pose: 'up' }) + S.c('cinder', 330, 440, 170, { mood: 'happy', art: { outfit: '#7fc6ff' } }) + T(330, 280, 1, P.sparkles(8, 120, 160, '#ffffff')),
    S => S.in({ wall: '#f3e6ff', paper: '#e6d4ff', floor: ['#fff4dc', '#e6d4b8'] }) + T(400, 0, 1, P.chandelier()) + T(700, 440, 1, P.clock(12)) + T(130, 440, .9, P.stairs(6)) + T(120, 350, .6, P.shoe()) + S.c('prince', 360, 436, 180, { mood: 'happy', pose: 'reach' }) + S.c('cinder', 480, 436, 170, { mood: 'surprised', art: { outfit: '#7fc6ff' }, flip: true }) + `<text x="600" y="120" font-family="system-ui" font-weight="900" font-size="26" fill="#fff" stroke="#3a2a33" stroke-width="5" paint-order="stroke">Dong! Dong!</text>`,
    S => S.in({ wall: '#f3e6ff', paper: '#e6d4ff', floor: ['#fff4dc', '#e6d4b8'] }) + T(400, 0, 1, P.chandelier()) + S.c('prince', 330, 436, 170, { mood: 'happy', pose: 'hold', rot: 0 }) + `<rect x="296" y="392" width="76" height="14" rx="6" fill="#e0463e"/><circle cx="298" cy="406" r="4" fill="#ffd34d"/><circle cx="370" cy="406" r="4" fill="#ffd34d"/>` + T(336, 394, .75, P.shoe()) + S.c('cinder', 520, 436, 170, { mood: 'happy', art: { outfit: '#7fc6ff' }, flip: true }) + T(430, 230, 1, P.hearts(4, 160)),
  ],
  'elves-shoemaker': [
    S => S.in({ wall: '#3a3358', paper: '#4a4270', floor: ['#6a5040', '#4a3828'] }) + T(640, 240, 1, P.window(120, 110, 'night')) + T(380, 420, 1, P.table(360, '#8a5a36')) + T(380, 326, .9, P.leather()) + T(470, 336, 1, P.candle()) + S.c('shoemaker', 230, 436, 170, { mood: 'sad', pose: 'hold' }) + S.c('wife', 560, 436, 160, { mood: 'sad' }),
    S => S.in({ wall: '#fff4e0', paper: '#ffe2b8', floor: ['#c9905a', '#a87440'] }) + T(640, 240, 1, P.window(120, 110, 'dawn')) + T(380, 420, 1, P.table(360, '#8a5a36')) + T(380, 324, 1.1, P.shoes()) + T(480, 330, 1, P.coins()) + T(380, 260, 1, P.sparkles(6, 140, 60, '#ffd34d')) + S.c('shoemaker', 220, 436, 170, { mood: 'surprised', pose: 'up' }) + S.c('wife', 560, 436, 160, { mood: 'happy', pose: 'cheer' }),
    S => S.in({ wall: '#2a2648', paper: '#3a3460', floor: ['#5a4434', '#3e2e22'] }) + T(400, 230, 1, P.window(120, 100, 'night')) + T(400, 420, 1, P.table(380, '#8a5a36')) + S.c('elf', 330, 330, 80, { mood: 'happy', pose: 'hold', hold: 'needle' }) + S.c('elf', 450, 330, 76, { mood: 'happy', pose: 'hold', flip: true }) + T(390, 326, .5, P.shoes()) + T(560, 336, 1, P.candle()) + T(80, 440, 1.2, P.curtain(320)) + S.c('shoemaker', 120, 420, 120, { mood: 'surprised' }),
    S => S.in({ wall: '#fff4e0', paper: '#ffe2b8', floor: ['#c9905a', '#a87440'] }) + T(400, 420, 1, P.table(380, '#8a5a36')) + S.c('elf', 330, 330, 84, { mood: 'happy', pose: 'up', art: { outfit: '#3f9a6b' } }) + S.c('elf', 450, 330, 80, { mood: 'happy', pose: 'cheer', art: { outfit: '#e0463e' }, flip: true }) + T(390, 250, 1, P.notes()) + S.c('wife', 160, 436, 160, { mood: 'happy' }) + S.c('shoemaker', 660, 436, 170, { mood: 'happy', flip: true }) + T(560, 330, 1, P.hearts(3, 60)),
  ],
  'snow-white': [
    S => S.in({ wall: '#3c2a52', paper: '#523a70', floor: ['#5a4070', '#3a2850'] }) + T(520, 440, 1.3, P.mirror('happy')) + S.c('queen', 260, 440, 200, { mood: 'angry', pose: 'reach' }) + T(520, 180, 1, P.sparkles(6, 160, 100, '#c9b8ff')),
    S => S.out({}) + T(80, 340, 1, P.pine()) + T(190, 330, .8, P.pine('#4fa356')) + T(720, 340, 1, P.pine()) + T(470, 340, .9, P.dwarfHouse()) + S.c('snow', 290, 436, 170, { mood: 'happy', pose: 'wave' }) + [560, 610, 660, 600, 680].map((x, i) => S.c('dwarf', x, 410 + (i % 2) * 24, 80, { mood: 'happy', pose: i % 2 ? 'up' : '' })).join(''),
    S => S.out({}) + T(380, 350, 1.3, P.dwarfHouse()) + S.c('snow', 330, 290, 90, { mood: 'happy' }) + S.c('queen', 600, 436, 170, { mood: 'happy', pose: 'reach', art: { kind: 'oldwoman', outfit: '#4a3a5a', acc: 'hood' }, flip: true }) + T(510, 336, .8, P.apple(1, true)) + T(120, 340, 1, P.pine()),
    S => S.out({ sky: 'dawn' }) + T(90, 340, 1, P.pine()) + T(720, 340, 1, P.pine('#4fa356')) + T(620, 400, .9, P.coachRoyal()) + S.c('snow', 360, 436, 170, { mood: 'happy', pose: 'up' }) + [180, 240, 470, 530].map((x, i) => S.c('dwarf', x, 436, 80, { mood: 'happy', pose: 'cheer' })).join('') + T(360, 230, 1, P.sparkles(10, 300, 100, '#ffd34d')),
  ],
  'princess-pea': [
    S => S.in({ wall: '#e9e2f5', paper: '#d8cdea', floor: ['#b8a8d0', '#9a88b8'] }) + T(400, 250, 1.2, P.window(160, 140, 'storm')) + S.c('prince', 230, 436, 180, { mood: 'sad' }) + S.c('queen', 570, 436, 170, { mood: '', flip: true }) + `<text x="560" y="120" font-family="system-ui" font-weight="900" font-size="24" fill="#fff" stroke="#3a2a33" stroke-width="5" paint-order="stroke">Knock! Knock!</text>`,
    S => S.out({ sky: 'storm', ground: ['#5a7a6a', '#3f5a4a'], hills: ['#4a5a6a', '#3a4a5a'], sun: false }) + T(500, 360, 1.2, P.castle('#cfc6dd', '#6b5a9a')) + T(160, 40, 1, P.bolt()) + S.c('princess', 300, 440, 170, { mood: 'sad', art: { hairStyle: 'long' } }) + T(300, 300, 1, P.drips()) + P.rain() + `<ellipse cx="300" cy="446" rx="70" ry="10" fill="#8fc6ff" opacity=".6"/>`,
    S => S.in({ wall: '#fff0f6', paper: '#ffd6e6' }) + T(400, 440, 1, P.mattresses(12, 220)) + T(400, 410, 1, P.pea()) + S.c('queen', 640, 436, 170, { mood: 'happy', pose: 'reach', hold: 'pea', flip: true }) + T(120, 250, 1, P.window(100, 100, 'night')),
    S => S.in({ wall: '#fff6e8', paper: '#ffe6c4' }) + T(400, 440, 1, P.mattresses(12, 220)) + S.c('princess', 400, 164, 110, { mood: 'tired', art: { hairStyle: 'long' } }) + S.c('prince', 150, 436, 170, { mood: 'happy', pose: 'cheer' }) + S.c('queen', 660, 436, 160, { mood: 'happy', flip: true }) + T(120, 250, .9, P.window(90, 90, 'dawn')) + T(400, 40, 1, P.hearts(3, 160)),
  ],
};

function build(story, i, u, layered) {
  const fn = SCENES[story.id]?.[i], info = { bg: '', sky: 'day', inside: false };
  const S = {
    out: o => { info.sky = o.sky || 'day'; info.sun = o.sun !== false; return (info.bg = outdoor(u, o)); },
    in: o => { info.inside = true; return (info.bg = indoor(u, o)); },
    c: (id, x, y, h, o = {}) => {
      const art = typeof id === 'object' ? id : story.cast[id]?.art; if (!art) return '';
      const g = `<g transform="translate(${x} ${y}) rotate(${o.rot || 0})">${figureSVG(art, { h, ...o, rot: 0 })}</g>`;
      return (o.rot ? '' : shadow(x, y, h * 0.24)) + (layered && typeof id === 'string' ? `<g class="sc-who" data-who="${id}">${g}</g>` : g);
    },
  };
  const body = fn ? fn(S) : S.out({});
  info.mid = body.startsWith(info.bg) ? body.slice(info.bg.length) : body;
  if (!body.startsWith(info.bg)) info.bg = '';
  return info;
}

export function sceneSVG(story, i) {
  const u = 'sc' + (++uid), b = build(story, i, u, false);
  return `<svg class="rc-scene-svg" viewBox="0 0 800 450" role="img" aria-label="${story.title[0]}, page ${i + 1}" preserveAspectRatio="xMidYMid slice">${b.bg}${b.mid}${frame(u)}</svg>`;
}

// ---------------- layered "miniature world" page pictures ----------------
// Three stacked SVG layers (back: sky and land · middle: props and characters, with
// soft shadows and a rim of light · front: light rays, glowing dust, vignette) that
// drift apart slightly (parallax). Props that show a picture word and the characters
// can be tapped (sc-hot data-word / sc-who data-who).
const TINT = { night: ['#2b3b8f', 'multiply', .35], storm: ['#3a4060', 'multiply', .3], dusk: ['#ff8a5a', 'soft-light', .35], dawn: ['#ffb27a', 'soft-light', .3], savanna: ['#ffb84a', 'soft-light', .25], winter: ['#bcd8ff', 'soft-light', .25] };
const lightFilter = (u, warm) => `<defs><filter id="${u}lit" x="-4%" y="-4%" width="108%" height="112%" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="b"/><feOffset in="b" dx="-2.4" dy="2.4" result="bo"/>
  <feComposite in="SourceAlpha" in2="bo" operator="out" result="edge"/>
  <feFlood flood-color="${warm}" flood-opacity=".5"/><feComposite in2="edge" operator="in" result="rim"/>
  <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="sb"/><feOffset in="sb" dx="-8" dy="8" result="so"/>
  <feFlood flood-color="#24163a" flood-opacity=".22"/><feComposite in2="so" operator="in" result="sh"/>
  <feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/><feMergeNode in="rim"/></feMerge>
</filter></defs>`;
function front(u, b) {
  const night = b.sky === 'night' || b.sky === 'storm', n = uid;
  let s = `<defs><radialGradient id="${u}bk"><stop offset="0" stop-color="#fffbe6" stop-opacity=".85"/><stop offset="1" stop-color="#fffbe6" stop-opacity="0"/></radialGradient>
    <linearGradient id="${u}ray" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7cf" stop-opacity=".55"/><stop offset="1" stop-color="#fff7cf" stop-opacity="0"/></linearGradient>
    <radialGradient id="${u}win" cx=".2" cy=".15" r=".7"><stop offset="0" stop-color="#fff1c8" stop-opacity=".28"/><stop offset="1" stop-color="#fff1c8" stop-opacity="0"/></radialGradient></defs>`;
  if (!b.inside && !night && b.sun) s += `<g class="sc-rays" style="mix-blend-mode:screen">${[[-0.2, 70], [0.05, 46], [0.3, 60], [0.55, 40]].map(([a, w]) => `<path d="M660 80 L${660 - Math.cos(a) * 900 - w} ${80 + Math.sin(a + 0.9) * 900} L${660 - Math.cos(a) * 900 + w} ${80 + Math.sin(a + 0.9) * 900 + w}Z" fill="url(#${u}ray)" opacity=".5"/>`).join('')}</g>`;
  if (b.inside) s += `<rect width="800" height="450" fill="url(#${u}win)" style="mix-blend-mode:screen"/>`;
  const t = TINT[b.sky]; if (t && !b.inside) s += `<rect width="800" height="450" fill="${t[0]}" opacity="${t[2]}" style="mix-blend-mode:${t[1]}"/>`;
  s += `<g class="sc-bokeh">${Array.from({ length: 7 }, (_, k) => { const r = (Math.sin(n * 3.1 + k * 7.7) + 1) / 2, q = (Math.cos(n * 1.7 + k * 4.3) + 1) / 2; return `<circle cx="${40 + r * 720}" cy="${30 + q * 260}" r="${8 + ((k * 7) % 5) * 5}" fill="url(#${u}bk)" opacity="${night ? .55 : .35}"/>`; }).join('')}</g>`;
  return s + frame(u);
}
export function pictureHTML(story, i) {
  const u = 'sc' + (++uid), p = story.pages?.[i];
  const keys = new Set(); (p?.lines || []).forEach(([en]) => en.replace(/\[([^\]|]+)/g, (_, k) => keys.add(k)));
  CUR = keys; let b; try { b = build(story, i, u, true); } finally { CUR = null; }
  const warm = b.inside ? '#ffe9c4' : b.sky === 'night' ? '#cfd8ff' : '#fff6dc';
  const svg = (cls, inner, label) => `<svg class="sc-l ${cls}" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${inner}</svg>`;
  const dots = Array.from({ length: 9 }, (_, k) => `<i style="left:${(k * 37 + uid * 13) % 92 + 4}%;top:${(k * 53 + uid * 7) % 70 + 6}%;animation-delay:${(k * 0.43) % 3}s"></i>`).join('');
  return `<div class="sc-stack sc-${b.inside ? 'in' : b.sky}">${svg('sc-bg', b.bg)}${svg('sc-mid', lightFilter(u, warm) + `<g filter="url(#${u}lit)">${b.mid}</g>`, `${story.title[0]}, page ${i + 1}`)}${svg('sc-fg', front(u, b))}<span class="sc-dust" aria-hidden="true">${dots}</span></div>`;
}

// A cover picture: the first page scene.
export const coverSVG = story => sceneSVG(story, 0);

// ---------------- word pictures ----------------
const box = inner => `<svg class="rc-ico" viewBox="-60 -110 120 120" aria-hidden="true">${inner}</svg>`;
const ICON = {
  '🏡': () => box(T(0, 0, .5, P.cottage())), '🏠': () => box(T(0, 0, .5, P.cottage('#3f63c9'))), '🌲': () => box(T(-18, 0, .55, P.pine()) + T(22, 0, .45, P.pine('#4fa356'))),
  '🥣': () => box(T(0, -6, 1.4, P.bowl(1, 'hot'))), '🪑': () => box(T(0, 0, .85, P.chair())), '🛏️': () => box(T(0, 0, .65, P.bed(1, '#5aa9ff'))),
  '🌾': () => box(T(0, -4, .6, P.straw())), '🪵': () => box(`<g ${OUT}>${[0, 1, 2].map(i => `<rect x="-40" y="${-30 - i * 16}" width="80" height="14" rx="7" fill="#9a6a3a" transform="rotate(${i * 8 - 8})"/>`).join('')}</g>`), '🧱': () => box(`<g ${OUT}>${[0, 1, 2].map(r => [0, 1].map(c => `<rect x="${-44 + c * 44 - (r % 2) * 22 + 11}" y="${-24 - r * 24}" width="42" height="22" rx="3" fill="#d9654b"/>`).join('')).join('')}</g>`),
  '🚪': () => box(`<g ${OUT}><rect x="-28" y="-100" width="56" height="96" rx="24" fill="#8a5a36"/><circle cx="14" cy="-50" r="4" fill="#ffd34d"/></g>`),
  '🧺': () => box(T(0, -10, 1.3, P.basket())), '🍰': () => box(T(0, -8, 1.1, P.cake())), '🌼': () => box(T(0, -8, 1.6, P.flowers(3, 50))),
  '🔥': () => box(T(0, 0, .6, P.oven(true))), '🌊': () => box(`<g transform="translate(-60 -70) scale(.15 1)">${P.river(20)}</g>`), '🌳': () => box(T(0, 0, .55, P.tree())),
  '🕸️': () => box(T(0, -4, .45, P.net(200, 160))), '🏁': () => box(T(-20, 0, .8, P.flagStart())), '🏆': () => box(T(0, -10, 1.3, P.trophy())),
  '🫘': () => box(`<g>${[[-20, -40], [0, -50], [20, -40], [-10, -24], [12, -26]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="8" fill="#7b4fd0" stroke="#4a2f8a" stroke-width="2"/><ellipse cx="${x - 3}" cy="${y - 3}" rx="4" ry="2" fill="#fff" opacity=".5"/>`).join('')}</g>`),
  '🌱': () => box(T(0, 0, .25, P.beanstalk(400))), '☁️': () => box(`<circle cx="0" cy="-50" r="56" fill="#a8dcff"/>` + T(0, -24, .75, P.cloud())), '🏰': () => box(T(0, 0, .3, P.castle())), '🐔': () => box(T(0, -6, 1.1, P.hen())), '🪙': () => box(T(0, -34, 1.6, P.coins())),
  '🥚': () => box(T(0, -10, 1.6, P.egg())), '🩶': () => box(`<circle cx="0" cy="-50" r="40" fill="#9aa3ad" stroke="#6b7480" stroke-width="3"/><circle cx="-12" cy="-62" r="10" fill="#fff" opacity=".4"/>`), '🏞️': () => box(`<ellipse cx="0" cy="-30" rx="56" ry="20" fill="#7cc6f0"/>` + T(-30, -40, .25, P.pine()) + T(34, -36, .2, P.tree())),
  '❄️': () => box(`<g stroke="#5aa9ff" stroke-width="7" stroke-linecap="round" transform="translate(0 -50)">${[0, 60, 120].map(a => `<path d="M0 -40v80" transform="rotate(${a})"/>`).join('')}</g>`), '🌸': () => box(T(0, 0, .5, P.blossom())),
  '🎃': () => box(T(0, -10, 1.3, P.pumpkin())), '👠': () => box(T(-4, -20, 1.6, P.shoe())), '🕛': () => box(T(0, 140, .5, P.clock(12)).replace('translate(0 140)', 'translate(0 20)')),
  '🪄': () => box(`<path d="M-30 -10l50-70" stroke="#5a3a24" stroke-width="7" stroke-linecap="round"/><path d="M26 -96l5 11l12 2l-9 8l2 12l-10-6l-10 6l2-12l-9-8l12-2z" fill="#ffd34d" stroke="#e0a52a" stroke-width="2"/>` + T(0, -60, 1, P.sparkles(4, 60, 40, '#ffd34d'))),
  '👗': () => box(`<g ${OUT}><path d="M-16 -100h32l6 30l26 60h-96l26-60z" fill="#7fc6ff"/><path d="M-36 -24h72" stroke="#fff" stroke-width="4"/></g>`),
  '👞': () => box(T(0, -20, 1.2, P.shoes())), '🟫': () => box(T(0, -20, .9, P.leather())), '🌙': () => box(`<path d="M10 -96a44 44 0 1 0 30 80a36 36 0 1 1 -30 -80z" fill="#ffe27a" stroke="#e0b52a" stroke-width="3"/>`),
  '👕': () => box(T(0, -14, 1.7, P.cloth(1, '#3f9a6b'))), '🪞': () => box(T(0, 0, .5, P.mirror())), '🍎': () => box(T(0, -12, 1.5, P.apple())), '☠️': () => box(T(0, -12, 1.4, P.apple(1, true)).replace('#e0263e', '#9b5fd0')),
  '⛈️': () => box(T(0, -36, .7, P.cloud()).replace(/#fff/g, '#7a86a0') + T(0, -40, .45, P.bolt())), '🟢': () => box(`<circle cx="0" cy="-50" r="22" fill="#5bbf4a" stroke="#2f7a2a" stroke-width="3"/><circle cx="-7" cy="-58" r="6" fill="#fff" opacity=".6"/>`),
  '💦': () => box([[-22, -60, 1.4], [16, -78, 1.8], [12, -30, 1.2]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -14q12 14 0 20q-12-6 0-20z" fill="#5ab4ff" stroke="#2f86d8" stroke-width="1.4"/>`).join('')), '🪶': () => box(`<path d="M-30 -10q10-70 60-90q-10 60-60 90z" fill="#e6f0ff" stroke="#9fb4d8" stroke-width="3"/><path d="M-30 -10l50-80" stroke="#9fb4d8" stroke-width="2"/>`),
};
const CAST_ICON = { '🐻': { kind: 'bear' }, '🐷': { kind: 'pig' }, '🐺': { kind: 'wolf' }, '🐄': { kind: 'cow' }, '🐴': { kind: 'horse' }, '🦊': { kind: 'fox' }, '🦁': { kind: 'lion' }, '🐭': { kind: 'mouse' },
  '🐇': { kind: 'hare' }, '🐢': { kind: 'tortoise' }, '🦆': { kind: 'duck' }, '🦢': { kind: 'swan' }, '🧝': { kind: 'elf' }, '👹': { kind: 'giant' },
  '👧': { kind: 'girl', hair: '#f6cf4a', hairStyle: 'pigtails', outfit: '#8ec9f0', acc: 'bow' }, '👵': { kind: 'oldwoman', hair: '#e8e4dc', hairStyle: 'bun', outfit: '#a58ad8', acc: 'glasses' },
  '🤴': { kind: 'boy', hair: '#3b2a20', outfit: '#2f8f83', acc: 'crown' }, '👸': { kind: 'girl', hair: '#a0522d', hairStyle: 'long', outfit: '#ff7aa8', acc: 'tiara' },
  '🧔': { kind: 'oldman', hair: '#ffffff', outfit: '#e0463e', acc: 'pointyhat' } };

export function iconSVG(w) {
  if (ICON[w.emoji]) return ICON[w.emoji]();
  if (CAST_ICON[w.emoji]) return headSVG(CAST_ICON[w.emoji], w.en);
  return `<span class="rc-emo" aria-hidden="true">${w.emoji}</span>`;
}
