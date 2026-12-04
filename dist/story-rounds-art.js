// Cute flat character portraits for the picture-word story rounds.
// characterSVG({kind, hair, hairStyle, outfit, fur, colour, acc, small}) → inline SVG string.
const SKIN = '#f6d3b3', INK = '#3a2a33', CHEEK = '#ff9fb2';
const darker = (hex, k = 0.8) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

let MOOD = '', FULL = false;
// small things a character can hold in the right hand
const HOLD = {
  basket: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-12 -4q12-22 24 0" fill="none" stroke="#9a6a3a" stroke-width="3"/><path d="M-15 -4h30l-4 16h-22z" fill="#c98a4b"/><path d="M-13 2h26M-12 7h24" stroke="#9a6a3a" stroke-width="1.5"/><path d="M-9 -4q4-8 9-2q5-6 9 2z" fill="#fff4d6"/><circle cx="0" cy="-8" r="3" fill="#e0463e"/></g>`,
  axe: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 6l8 -44" stroke="#8a5a32" stroke-width="4" stroke-linecap="round"/><path d="M6 -40q14 -4 16 8l-14 2z" fill="#b8c2cc"/></g>`,
  apple: (x, y) => `<g transform="translate(${x} ${y - 4})"><circle r="8" fill="#e0263e"/><path d="M0 -8q2 -6 6 -7" stroke="#5a3a24" stroke-width="2" fill="none"/><ellipse cx="-3" cy="-3" rx="2" ry="3" fill="#fff" opacity=".6"/></g>`,
  beans: (x, y) => `<g transform="translate(${x} ${y})">${[[-5, 0], [3, -3], [6, 4], [-2, 6], [0, -1]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="3.4" ry="2.4" fill="#7b4fd0"/>`).join('')}</g>`,
  shoe: (x, y) => `<g transform="translate(${x} ${y - 4})"><path d="M-12 4q2-10 10-8l8 2q6 0 6 6z" fill="#cdeeff" stroke="#7fc6ee"/><path d="M-12 4l-2 6" stroke="#7fc6ee" stroke-width="2"/></g>`,
  broom: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 -40v52" stroke="#9a6a3a" stroke-width="3"/><path d="M-8 12h16l4 14h-24z" fill="#e8c46a"/></g>`,
  candle: (x, y) => `<g transform="translate(${x} ${y})"><rect x="-4" y="-16" width="8" height="16" fill="#fff6dc"/><path d="M0 -26q5 6 0 10q-5 -4 0 -10z" fill="#ffb53a"/><circle cy="-20" r="14" fill="#ffe9a8" opacity=".35"/></g>`,
  needle: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0l10 -18" stroke="#c0c8d0" stroke-width="2"/><path d="M10 -18q8 10 -4 16" stroke="#e0463e" fill="none" stroke-width="1.4"/></g>`,
  pea: (x, y) => `<g transform="translate(${x} ${y - 4})"><circle r="4.5" fill="#5bbf4a"/><circle cx="-1.4" cy="-1.4" r="1.4" fill="#fff" opacity=".6"/></g>`,
};
function eyes(y = 62, gap = 13, cx = 60, size = 4.2) {
  const L = cx - gap, R = cx + gap;
  if (MOOD === 'sleep') return `<g fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"><path d="M${L - 5} ${y}q5 4 10 0"/><path d="M${R - 5} ${y}q5 4 10 0"/></g>`;
  const brows = MOOD === 'angry' ? `<path d="M${L - 7} ${y - 11}l12 5M${R + 7} ${y - 11}l-12 5" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`
    : MOOD === 'sad' || MOOD === 'tired' ? `<path d="M${L - 6} ${y - 7}l11 -4M${R + 6} ${y - 7}l-11 -4" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` : '';
  if (MOOD === 'surprised') size *= 1.35;
  if (MOOD === 'tired') return brows + `<g fill="${INK}" stroke="none"><path d="M${L - size} ${y}a${size} ${size} 0 0 0 ${size * 2} 0z"/><path d="M${R - size} ${y}a${size} ${size} 0 0 0 ${size * 2} 0z"/></g>`;
  return brows + `<g fill="${INK}" stroke="none"><ellipse cx="${L}" cy="${y}" rx="${size}" ry="${size * 1.25}"/><ellipse cx="${R}" cy="${y}" rx="${size}" ry="${size * 1.25}"/></g>
  <g fill="#fff" stroke="none"><circle cx="${L + 1.5}" cy="${y - 2}" r="${size > 5 ? 2 : 1.5}"/><circle cx="${R + 1.5}" cy="${y - 2}" r="${size > 5 ? 2 : 1.5}"/></g>`;
}
const cheeks = (y = 72, gap = 21, cx = 60) => `<g fill="${CHEEK}" opacity=".55" stroke="none"><ellipse cx="${cx - gap}" cy="${y}" rx="6" ry="3.6"/><ellipse cx="${cx + gap}" cy="${y}" rx="6" ry="3.6"/></g>`;
const smile = (y = 74, w = 7, cx = 60) => {
  if (MOOD === 'sad' || MOOD === 'angry' || MOOD === 'tired') return `<path d="M${cx - w} ${y + 4}q${w} ${-w * .8} ${w * 2} 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  if (MOOD === 'surprised') return `<ellipse cx="${cx}" cy="${y + 2}" rx="4.5" ry="5.5" fill="#7a2f3a" stroke="${INK}" stroke-width="1.6"/>`;
  if (MOOD === 'sleep') return `<path d="M${cx - 3} ${y + 1}h6" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  if (MOOD === 'happy') return `<path d="M${cx - w - 1} ${y - 1}h${w * 2 + 2}q-1 ${w * 1.3} ${-w - 1} ${w * 1.3}t${-w - 1} ${-w * 1.3}z" fill="#7a2f3a" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${cx - 4} ${y + w * .9}q4 -3 8 0" fill="#ff8fa3" stroke="none"/>`;
  return `<path d="M${cx - w} ${y}q${w} ${w * .9} ${w * 2} 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
};

function body(colour, kind) {
  const d = darker(colour, .85);
  if (kind === 'dress') return `<path d="M40 100h40l14 38H26z" fill="${colour}"/><path d="M26 138h68" stroke="${d}" stroke-width="5"/><rect x="45" y="96" width="30" height="12" rx="6" fill="${d}"/>`;
  return `<path d="M34 104q26-10 52 0l6 34H28z" fill="${colour}"/><path d="M60 102v36" stroke="${d}" stroke-width="2" opacity=".5"/>`;
}

function human(a) {
  const hair = a.hair || '#5a3a24', st = a.hairStyle || 'short', out = a.outfit || '#8ec9f0';
  const girlish = ['girl', 'woman', 'oldwoman'].includes(a.kind), old = a.kind.startsWith('old');
  let back = '', front = '';
  const pose = a.pose || '';
  // [control dx, dy, end dx, dy] from the shoulders (36,106) and (84,106)
  const AL = pose === 'up' || pose === 'cheer' ? [-14, -10, -16, -30] : pose === 'hold' ? [-10, 10, 4, 22] : pose === 'reach' ? [-14, 0, -26, -4] : [-10, 12, -10, 28];
  const AR = pose === 'up' || pose === 'cheer' || pose === 'wave' ? [14, -10, 16, -30] : pose === 'hold' ? [10, 10, -4, 22] : pose === 'reach' ? [14, 0, 26, -4] : [10, 12, 10, 28];
  const armL = `M36 106q${AL.join(' ')}`, armR = `M84 106q${AR.join(' ')}`;
  const hand = (sx, A) => [sx + A[2], 106 + A[3]];
  const [hlx, hly] = hand(36, AL), [hrx, hry] = hand(84, AR);
  if (st === 'pigtails') { back = `<circle cx="26" cy="66" r="13" fill="${hair}"/><circle cx="94" cy="66" r="13" fill="${hair}"/><path d="M22 74q-6 18 4 30M98 74q6 18-4 30" stroke="${hair}" stroke-width="9" stroke-linecap="round" fill="none"/>`; }
  if (st === 'long') back = `<path d="M28 50q-6 40 2 62h60q8-22 2-62z" fill="${hair}"/>`;
  if (st === 'bun') back = `<circle cx="60" cy="24" r="12" fill="${hair}"/>`;
  front = st === 'short' && !girlish
    ? `<path d="M30 56q2-30 30-30t30 30q-8-10-22-12q-6 8-20 6q-10 0-18 6z" fill="${hair}"/>`
    : `<path d="M30 60q0-34 30-34t30 34q-4-14-18-18q-2 8-12 8t-14-8q-12 6-16 18z" fill="${hair}"/>`;
  let acc = '';
  const x = a.acc;
  if (x === 'bow') acc += `<g transform="translate(82 34) rotate(20)"><path d="M0 0l-10-6v12zM0 0l10-6v12z" fill="#ff5c8a"/><circle r="3" fill="#ff8fb1"/></g>`;
  if (x === 'hood') acc += `<path d="M22 70q-2-50 38-50t38 50q-6-30-38-32q-32 2-38 32z" fill="#e0463e"/><path d="M22 70q4 26 18 34M98 70q-4 26-18 34" stroke="#e0463e" stroke-width="8" fill="none"/>`;
  if (x === 'cap') acc += `<path d="M30 46q4-22 30-22t30 22z" fill="#3f7fe0"/><path d="M58 44h40q-4 6-12 6H58z" fill="#2b5fb4"/>`;
  if (x === 'crown' || x === 'tiara') acc += `<path d="M${x === 'tiara' ? '42 30l6 -10l6 8l6 -12l6 12l6 -8l6 10z' : '38 32l4-16l10 10l8-14l8 14l10-10l4 16z'}" fill="#ffcf3f" stroke="#e0a52a" stroke-width="1.5"/><circle cx="60" cy="${x === 'tiara' ? 22 : 24}" r="2.6" fill="#ff5c8a"/>`;
  if (x === 'pointyhat') acc += `<path d="M34 40l26-36l26 36z" fill="#e0463e"/><circle cx="60" cy="5" r="4" fill="#fff"/>`;
  const glasses = x === 'glasses' ? `<g fill="none" stroke="${INK}" stroke-width="2"><circle cx="47" cy="62" r="7"/><circle cx="73" cy="62" r="7"/><path d="M54 62h12"/></g>` : '';
  const beard = x === 'beard' || (a.kind === 'oldman') ? `<path d="M38 74q22 40 44 0q-6 8-22 8t-22-8z" fill="${a.kind === 'oldman' ? (a.hair || '#eee') : darker(hair, 1)}"/>` : '';
  const apron = x === 'apron' ? `<path d="M46 108h28l4 30H42z" fill="#fff" opacity=".9"/>` : '';
  const wand = x === 'wand' ? `<path d="M${hrx} ${hry}l14-40" stroke="#c49a6c" stroke-width="3"/><path d="M${hrx + 14} ${hry - 50}l3 7l7 1l-5 5l1 7l-6-3l-6 3l1-7l-5-5l7-1z" fill="#ffd34d"/>` : '';
  const held = a.hold ? HOLD[a.hold]?.(hrx, hry) || '' : '';
  const wrinkle = old ? `<path d="M44 52q4-2 8 0M68 52q4-2 8 0" stroke="${INK}" stroke-width="1.4" opacity=".4" fill="none"/>` : '';
  const arms = `<g fill="none" stroke-linecap="round"><path d="${armL}" stroke="#3a2a3350" stroke-width="12"/><path d="${armR}" stroke="#3a2a3350" stroke-width="12"/><path d="${armL}" stroke="${SKIN}" stroke-width="9"/><path d="${armR}" stroke="${SKIN}" stroke-width="9"/><path d="M36 106l-4 8M84 106l4 8" stroke="${out}" stroke-width="13"/></g><circle cx="${hlx}" cy="${hly}" r="5.4" fill="${SKIN}"/><circle cx="${hrx}" cy="${hry}" r="5.4" fill="${SKIN}"/>`;
  const legs = FULL ? (old && girlish ? `<g><ellipse cx="48" cy="146" rx="9" ry="5" fill="#5a3a2c"/><ellipse cx="72" cy="146" rx="9" ry="5" fill="#5a3a2c"/></g>`
    : `<g><rect x="45" y="134" width="11" height="${girlish ? 26 : 26}" rx="4" fill="${girlish ? SKIN : darker(out, .55)}"/><rect x="64" y="134" width="11" height="26" rx="4" fill="${girlish ? SKIN : darker(out, .55)}"/><ellipse cx="49" cy="162" rx="10" ry="5.5" fill="${girlish ? '#e0463e' : '#4a3328'}"/><ellipse cx="71" cy="162" rx="10" ry="5.5" fill="${girlish ? '#e0463e' : '#4a3328'}"/></g>`) : '';
  return `${back}${legs}${arms}${body(out, girlish ? 'dress' : 'shirt')}${apron}<rect x="54" y="88" width="12" height="12" fill="${SKIN}"/>
  <ellipse cx="60" cy="62" rx="29" ry="30" fill="${SKIN}"/>${front}${eyes()}${cheeks()}${beard}${smile(a.acc === 'beard' || a.kind === 'oldman' ? 78 : 74)}${glasses}${wrinkle}${acc}${wand}${held}`;
}

function animal(a) {
  const k = a.kind;
  const fur = a.fur || a.colour || { bear: '#9a6136', pig: '#f7b5c4', wolf: '#8e96a3', fox: '#f08a3e', lion: '#f2b84b', mouse: '#b9b2c4', cow: '#ffffff', hare: '#d8c3a5', tortoise: '#8cc084', owl: '#a67c52', duck: '#ffd84d', swan: '#ffffff', elf: SKIN }[k] || '#c98a52';
  const light = { bear: '#e9c39a', pig: '#ffd2dc', wolf: '#e6e8ec', fox: '#fff3e6', lion: '#ffe2a8', mouse: '#f3dfe8', cow: '#ffd2dc', hare: '#fff3e6', owl: '#f3dcb8' }[k] || '#fff6ea';
  let extra2 = '', ears = '', face = '', extra = '', head = `<ellipse cx="60" cy="64" rx="30" ry="28" fill="${fur}"/>`;
  const bodyShape = `<ellipse cx="60" cy="118" rx="30" ry="22" fill="${fur}"/><ellipse cx="60" cy="122" rx="18" ry="14" fill="${light}"/>`;
  if (k === 'bear') { ears = `<circle cx="36" cy="40" r="10" fill="${fur}"/><circle cx="84" cy="40" r="10" fill="${fur}"/><circle cx="36" cy="40" r="5" fill="${light}"/><circle cx="84" cy="40" r="5" fill="${light}"/>`; face = `<ellipse cx="60" cy="76" rx="13" ry="10" fill="${light}"/><ellipse cx="60" cy="72" rx="5" ry="3.6" fill="${INK}"/>`; }
  if (k === 'pig') { ears = `<path d="M34 46l-6-18l18 10zM86 46l6-18l-18 10z" fill="#f08aa2"/>`; face = `<ellipse cx="60" cy="76" rx="12" ry="9" fill="#f08aa2"/><circle cx="55" cy="76" r="2.4" fill="${INK}"/><circle cx="65" cy="76" r="2.4" fill="${INK}"/>`; }
  if (k === 'wolf' || k === 'fox') { ears = `<path d="M32 50l2-30l20 18zM88 50l-2-30l-20 18z" fill="${fur}"/><path d="M36 44l1-14l9 9zM84 44l-1-14l-9 9z" fill="${light}"/>`; face = `<path d="M40 70q20 22 40 0q-4 14-20 16q-16-2-20-16z" fill="${light}"/><ellipse cx="60" cy="74" rx="5" ry="3.6" fill="${INK}"/>`; if (k === 'wolf') extra = `<path d="M44 52l10 4M76 52l-10 4" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`; }
  if (k === 'lion') { head = `<circle cx="60" cy="62" r="40" fill="#c9792d"/>` + Array.from({ length: 14 }, (_, i) => { const t = i / 14 * Math.PI * 2; return `<circle cx="${60 + Math.cos(t) * 38}" cy="${62 + Math.sin(t) * 38}" r="9" fill="#c9792d"/>`; }).join('') + `<ellipse cx="60" cy="64" rx="28" ry="26" fill="${fur}"/>`; ears = ''; face = `<ellipse cx="60" cy="76" rx="12" ry="9" fill="${light}"/><path d="M55 71h10l-5 5z" fill="${INK}"/>`; }
  if (k === 'mouse') { ears = `<circle cx="32" cy="40" r="15" fill="${fur}"/><circle cx="88" cy="40" r="15" fill="${fur}"/><circle cx="32" cy="40" r="9" fill="#ffc2d1"/><circle cx="88" cy="40" r="9" fill="#ffc2d1"/>`; face = `<circle cx="60" cy="74" r="4" fill="#ff8fb1"/><path d="M42 74h-14M42 78l-13 4M78 74h14M78 78l13 4" stroke="${INK}" stroke-width="1.2"/>`; }
  if (k === 'cow') { ears = `<path d="M30 48q-14-4-12 6q6 4 16 0zM90 48q14-4 12 6q-6 4-16 0z" fill="${fur}" stroke="#ddd"/><path d="M40 38q-4-14 4-16M80 38q4-14-4-16" stroke="#c9b28a" stroke-width="5" stroke-linecap="round" fill="none"/>`; face = `<ellipse cx="60" cy="80" rx="18" ry="11" fill="#ffc2d1"/><circle cx="53" cy="80" r="2.4" fill="${INK}"/><circle cx="67" cy="80" r="2.4" fill="${INK}"/>`; extra = `<ellipse cx="44" cy="48" rx="9" ry="7" fill="#3a3233"/><ellipse cx="80" cy="54" rx="6" ry="5" fill="#3a3233"/>`; }
  if (k === 'hare') { ears = `<ellipse cx="46" cy="22" rx="8" ry="24" fill="${fur}"/><ellipse cx="74" cy="22" rx="8" ry="24" fill="${fur}"/><ellipse cx="46" cy="24" rx="4" ry="17" fill="#ffc2d1"/><ellipse cx="74" cy="24" rx="4" ry="17" fill="#ffc2d1"/>`; face = `<ellipse cx="60" cy="74" rx="4" ry="3" fill="#ff8fb1"/><path d="M57 80h6" stroke="#fff" stroke-width="4"/>`; }
  if (k === 'tortoise') { head = `<ellipse cx="60" cy="58" rx="24" ry="22" fill="${fur}"/>`; extra = `<ellipse cx="60" cy="116" rx="44" ry="26" fill="#6b8f4e"/><path d="M28 116h64M44 96l-6 40M76 96l6 40M60 92v48" stroke="#4f6e38" stroke-width="3"/>`; face = ''; }
  if (k === 'owl') { ears = `<path d="M34 44l-4-16l14 8zM86 44l4-16l-14 8z" fill="${fur}"/>`; face = `<circle cx="47" cy="62" r="11" fill="#fff"/><circle cx="73" cy="62" r="11" fill="#fff"/><path d="M56 72l4 8l4-8z" fill="#f2a33a"/>`; extra = `<path d="M40 36h40" stroke="${INK}" stroke-width="2"/><rect x="44" y="28" width="32" height="8" fill="${INK}"/>`; }
  if (k === 'duck' || k === 'swan') { head = k === 'swan' ? `<path d="M64 110q-24-30 0-56" stroke="${fur}" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="62" cy="52" rx="20" ry="18" fill="${fur}" stroke="#e6e6ef"/>` : `<ellipse cx="60" cy="62" rx="27" ry="25" fill="${fur}"/>`; face = `<path d="M${k === 'swan' ? 74 : 60} ${k === 'swan' ? 58 : 74}q14 -2 18 4q-8 6-18 2z" fill="#f2a33a"/>`; if (k === 'duck' && fur === '#ffd84d') extra = `<path d="M54 36q6-8 10 0" stroke="#e0b52a" stroke-width="3" fill="none"/>`; }
  if (k === 'gingerbread') { head = `<circle cx="60" cy="58" r="26" fill="#c98a4b"/>`; extra = `<path d="M34 92h52l10 46H24z" fill="#c98a4b"/><path d="M34 92l-18 18M86 92l18 18" stroke="#c98a4b" stroke-width="14" stroke-linecap="round"/><path d="M36 50q6-4 12 0M72 50q6-4 12 0M40 104h40" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="4 5"/><circle cx="60" cy="108" r="4" fill="#ff5c8a"/><circle cx="60" cy="122" r="4" fill="#5aa9ff"/>`; face = ''; }
  if (k === 'elf' && a.outfit) extra2 = `<path d="M38 104q22-8 44 0l6 32H32z" fill="${a.outfit}"/><path d="M36 112h48" stroke="#ffd34d" stroke-width="3"/>`;
  if (k === 'elf') { ears = `<path d="M32 62l-14-14l16 4zM88 62l14-14l-16 4z" fill="${SKIN}"/>`; extra = `<path d="M34 46l26-38l26 38z" fill="#3f9a6b"/><circle cx="60" cy="8" r="5" fill="#ffd34d"/>`; face = ''; }
  if (k === 'horse') { head = `<path d="M40 40q20-16 40 0q6 30-4 50q-16 8-32 0q-10-20-4-50z" fill="${fur}"/>`; ears = `<path d="M42 38l-2-18l12 10zM78 38l2-18l-12 10z" fill="${fur}"/>`; face = `<ellipse cx="60" cy="84" rx="17" ry="12" fill="${light}"/><circle cx="54" cy="84" r="2.4" fill="${INK}"/><circle cx="66" cy="84" r="2.4" fill="${INK}"/>`; extra = `<path d="M50 30q10-10 22 0q-4 6-6 14q-6-8-16-14z" fill="#5a3a24"/>`; }
  const feet = !FULL ? '' : ['duck', 'swan'].includes(k) ? `<path d="M40 138l-8 6h18zM80 138l-8 6h18z" fill="#f2a33a"/>`
    : k === 'tortoise' ? `<g fill="${fur}"><ellipse cx="30" cy="138" rx="10" ry="7"/><ellipse cx="90" cy="138" rx="10" ry="7"/></g>`
    : k === 'gingerbread' ? `<g fill="#c98a4b"><rect x="34" y="128" width="16" height="22" rx="7"/><rect x="70" y="128" width="16" height="22" rx="7"/></g>`
    : k === 'giant' || k === 'elf' ? `<g><rect x="45" y="134" width="11" height="26" rx="4" fill="${k === 'giant' ? '#4a5a3a' : (a.outfit ? '#3f9a6b' : SKIN)}"/><rect x="64" y="134" width="11" height="26" rx="4" fill="${k === 'giant' ? '#4a5a3a' : (a.outfit ? '#3f9a6b' : SKIN)}"/><ellipse cx="49" cy="162" rx="10" ry="5.5" fill="#4a3328"/><ellipse cx="71" cy="162" rx="10" ry="5.5" fill="#4a3328"/></g>`
    : `<g fill="${darker(fur, .85)}"><ellipse cx="44" cy="140" rx="11" ry="7"/><ellipse cx="76" cy="140" rx="11" ry="7"/></g>`;
  if (k === 'giant') return feet + `<g fill="none" stroke-linecap="round"><path d="M36 106q-12 ${a.pose === 'up' ? '-12 -16 -30' : '12 -10 28'}" stroke="#c9a27a" stroke-width="11"/><path d="M84 106q12 ${a.pose === 'up' ? '-12 16 -30' : '12 10 28'}" stroke="#c9a27a" stroke-width="11"/></g>${body('#7a8c5a', 'shirt')}<ellipse cx="60" cy="62" rx="34" ry="32" fill="#c9a27a"/><path d="M28 52q4-30 32-30t32 30q-10-12-32-12t-32 12z" fill="#5a3a24"/><path d="M40 52l14 4M80 52l-14 4" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>${eyes(62, 14)}<path d="M44 80q16-8 32 0" stroke="${INK}" stroke-width="3" fill="none"/><path d="M48 80v5M72 80v5" stroke="#fff" stroke-width="4"/>`;
  const body2 = ['tortoise', 'gingerbread'].includes(k) ? '' : bodyShape;
  let acc = '';
  if (a.acc === 'bow') acc = `<g transform="translate(80 38) rotate(20)"><path d="M0 0l-10-6v12zM0 0l10-6v12z" fill="#ff5c8a"/><circle r="3" fill="#ff8fb1"/></g>`;
  if (a.acc === 'hat') acc = `<rect x="38" y="24" width="44" height="6" rx="3" fill="#3a3233"/><rect x="45" y="6" width="30" height="20" rx="4" fill="#3a3233"/><rect x="45" y="20" width="30" height="5" fill="#e0463e"/>`;
  if (a.acc === 'cap') acc = `<path d="M34 42q4-20 26-20t26 20z" fill="#3f7fe0"/><path d="M58 40h36q-4 6-12 6H58z" fill="#2b5fb4"/>`;
  if (a.acc === 'nightcap') acc = `<path d="M30 46q10-34 46-26q18 6 26 30q-4 4-8 0q-6-16-20-18q-22 2-44 14z" fill="#ff9fc0"/><circle cx="98" cy="50" r="6" fill="#fff"/><path d="M28 46q32-12 64 0" stroke="#fff" stroke-width="6" fill="none"/>`;
  if (a.acc === 'flower') acc = `<g transform="translate(82 36)"><circle r="5" fill="#ff8fb1" cx="-5"/><circle r="5" fill="#ff8fb1" cx="5"/><circle r="5" fill="#ff8fb1" cy="-5"/><circle r="5" fill="#ff8fb1" cy="5"/><circle r="4" fill="#ffd34d"/></g>`;
  const eyeY = k === 'swan' ? 50 : k === 'tortoise' ? 54 : 60, eyeX = k === 'swan' ? 66 : 60, gap = k === 'swan' ? 7 : 12;
  return `${feet}${extra.startsWith('<ellipse cx="60" cy="116"') ? extra : ''}${body2}${extra2}${ears}${head}${k === 'cow' ? extra : ''}${face}${['owl'].includes(k) ? '' : eyes(eyeY, gap, eyeX, 3.8)}${k === 'owl' ? eyes(62, 13, 60, 4.5) : ''}${['wolf', 'gingerbread', 'elf', 'owl', 'horse'].includes(k) ? extra : ''}${k === 'elf' || k === 'gingerbread' ? smile(70) : ''}${cheeks(k === 'swan' ? 58 : 72, k === 'swan' ? 12 : 21, eyeX)}${acc}`;
}

const HUMANS = ['girl', 'boy', 'woman', 'man', 'oldwoman', 'oldman'];
function draw(art, opt = {}) {
  MOOD = opt.mood || ''; FULL = !!opt.full;
  const a = { ...art, ...(opt.art || {}) }; if (opt.pose) a.pose = opt.pose; if (opt.hold) a.hold = opt.hold;
  const inner = HUMANS.includes(a.kind) ? human(a) : animal(a);
  MOOD = ''; FULL = false;
  return `<g stroke="#3a2a3348" stroke-width="1.5" stroke-linejoin="round">${inner}</g>`;
}

const CHARACTER_ATLASES = {
  a: { file: 'fairy-cast-a.webp', width: 1247, height: 1261, cellW: 311.75, cellH: 315.25 },
  b: { file: 'fairy-cast-b.webp', width: 1240, height: 1269, cellW: 310, cellH: 317.25 },
};
function storyCharacterSprite(a) {
  const k = a.kind, acc = a.acc;
  if (k === 'girl') {
    if (acc === 'hood') return ['a', 0, 2];
    if (acc === 'tiara') return String(a.hair).toLowerCase() === '#a0522d' ? ['b', 3, 3] : ['b', 0, 1];
    if (String(a.hair).toLowerCase() === '#1c1714') return ['b', 1, 1];
    return ['a', 0, 0];
  }
  if (k === 'bear') return acc === 'flower' ? ['a', 2, 0] : acc === 'cap' ? ['a', 3, 0] : ['a', 1, 0];
  if (k === 'pig') return acc === 'bow' ? ['a', 1, 1] : acc === 'cap' ? ['a', 2, 1] : ['a', 0, 1];
  if (k === 'wolf') return ['a', 3, 1];
  if (k === 'oldwoman') return acc === 'glasses' ? ['a', 1, 2] : acc === 'crown' ? ['b', 2, 1] : ['b', 3, 1];
  if (k === 'man') return ['a', 2, 2];
  if (k === 'oldman') return acc === 'pointyhat' ? ['b', 2, 3] : ['b', 0, 3];
  if (k === 'boy') return acc === 'crown' ? ['b', 0, 2] : ['b', 3, 0];
  if (k === 'woman') return acc === 'crown' ? ['b', 2, 1] : ['b', 3, 1];
  if (k === 'gingerbread') return ['b', 0, 0];
  if (k === 'cow') return ['b', 1, 0];
  if (k === 'fox') return ['a', 1, 3];
  if (k === 'lion') return ['a', 3, 2];
  if (k === 'mouse') return ['a', 0, 3];
  if (k === 'hare') return ['a', 3, 3, 918, 946, 170, 315];
  if (k === 'tortoise') return ['a', 2, 3];
  if (k === 'owl') return ['b', 2, 0];
  if (k === 'giant') return ['b', 1, 2];
  if (k === 'duck') return ['b', 2, 2];
  if (k === 'swan') return ['b', 3, 2];
  if (k === 'elf') return ['b', 1, 3];
  return null;
}

export function characterSVG(art = {}, label = '', opt = {}) {
  const sprite = storyCharacterSprite(art);
  if (sprite) {
    const [sheet, col, row, sx, sy, sw, sh] = sprite, atlas = CHARACTER_ATLASES[sheet];
    const x = sx ?? col * atlas.cellW, y = sy ?? row * atlas.cellH;
    const width = sw ?? atlas.cellW, height = sh ?? atlas.cellH;
    return `<svg class="rc-art rc-atlas-art" viewBox="${x} ${y} ${width} ${height}" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet"><image href="assets/story-characters/${atlas.file}" width="${atlas.width}" height="${atlas.height}"/></svg>`;
  }
  const scale = art.small ? 0.86 : 1;
  return `<svg class="rc-art" viewBox="0 0 120 140" role="img" aria-label="${label}"><g transform="translate(${60 - 60 * scale} ${140 - 140 * scale}) scale(${scale})">${draw(art, opt)}</g></svg>`;
}

// Full-body figure for scenes: bottom-centre at (0,0), height h px.
export function figureSVG(art = {}, { h = 150, flip = false, mood, pose, hold, art: over, rot = 0 } = {}) {
  const k = (art.small ? 0.82 : 1) * h / 170;
  return `<g transform="scale(${flip ? -k : k} ${k}) rotate(${rot}) translate(-60 -168)">${draw(art, { full: true, mood, pose, hold, art: over })}</g>`;
}

// Head-only icon (glossary / rebus pictures)
export function headSVG(art = {}, label = '') {
  return `<svg class="rc-ico" viewBox="14 10 92 92" role="img" aria-label="${label}">${draw(art)}</svg>`;
}
