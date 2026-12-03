// Cute flat character portraits for the picture-word story rounds.
// characterSVG({kind, hair, hairStyle, outfit, fur, colour, acc, small}) → inline SVG string.
const SKIN = '#f6d3b3', INK = '#3a2a33', CHEEK = '#ff9fb2';
const darker = (hex, k = 0.8) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

function eyes(y = 62, gap = 13, cx = 60, size = 4.2) {
  return `<g fill="${INK}"><ellipse cx="${cx - gap}" cy="${y}" rx="${size}" ry="${size * 1.25}"/><ellipse cx="${cx + gap}" cy="${y}" rx="${size}" ry="${size * 1.25}"/></g>
  <g fill="#fff"><circle cx="${cx - gap + 1.5}" cy="${y - 2}" r="1.5"/><circle cx="${cx + gap + 1.5}" cy="${y - 2}" r="1.5"/></g>`;
}
const cheeks = (y = 72, gap = 21, cx = 60) => `<g fill="${CHEEK}" opacity=".55"><ellipse cx="${cx - gap}" cy="${y}" rx="6" ry="3.6"/><ellipse cx="${cx + gap}" cy="${y}" rx="6" ry="3.6"/></g>`;
const smile = (y = 74, w = 7, cx = 60) => `<path d="M${cx - w} ${y}q${w} ${w * .9} ${w * 2} 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;

function body(colour, kind) {
  const d = darker(colour, .85);
  if (kind === 'dress') return `<path d="M40 100h40l14 38H26z" fill="${colour}"/><path d="M26 138h68" stroke="${d}" stroke-width="5"/><rect x="45" y="96" width="30" height="12" rx="6" fill="${d}"/>`;
  return `<path d="M34 104q26-10 52 0l6 34H28z" fill="${colour}"/><path d="M60 102v36" stroke="${d}" stroke-width="2" opacity=".5"/>`;
}

function human(a) {
  const hair = a.hair || '#5a3a24', st = a.hairStyle || 'short', out = a.outfit || '#8ec9f0';
  const girlish = ['girl', 'woman', 'oldwoman'].includes(a.kind), old = a.kind.startsWith('old');
  let back = '', front = '';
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
  const wand = x === 'wand' ? `<path d="M96 132l14-40" stroke="#c49a6c" stroke-width="3"/><path d="M110 82l3 7l7 1l-5 5l1 7l-6-3l-6 3l1-7l-5-5l7-1z" fill="#ffd34d"/>` : '';
  const wrinkle = old ? `<path d="M44 52q4-2 8 0M68 52q4-2 8 0" stroke="${INK}" stroke-width="1.4" opacity=".4" fill="none"/>` : '';
  return `${back}${body(out, girlish ? 'dress' : 'shirt')}${apron}<rect x="54" y="88" width="12" height="12" fill="${SKIN}"/>
  <ellipse cx="60" cy="62" rx="29" ry="30" fill="${SKIN}"/>${front}${eyes()}${cheeks()}${beard}${smile(a.acc === 'beard' || a.kind === 'oldman' ? 78 : 74)}${glasses}${wrinkle}${acc}${wand}`;
}

function animal(a) {
  const k = a.kind;
  const fur = a.fur || a.colour || { bear: '#9a6136', pig: '#f7b5c4', wolf: '#8e96a3', fox: '#f08a3e', lion: '#f2b84b', mouse: '#b9b2c4', cow: '#ffffff', hare: '#d8c3a5', tortoise: '#8cc084', owl: '#a67c52', duck: '#ffd84d', swan: '#ffffff', elf: SKIN }[k] || '#c98a52';
  const light = { bear: '#e9c39a', pig: '#ffd2dc', wolf: '#e6e8ec', fox: '#fff3e6', lion: '#ffe2a8', mouse: '#f3dfe8', cow: '#ffd2dc', hare: '#fff3e6', owl: '#f3dcb8' }[k] || '#fff6ea';
  let ears = '', face = '', extra = '', head = `<ellipse cx="60" cy="64" rx="30" ry="28" fill="${fur}"/>`;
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
  if (k === 'elf') { ears = `<path d="M32 62l-14-14l16 4zM88 62l14-14l-16 4z" fill="${SKIN}"/>`; extra = `<path d="M34 46l26-38l26 38z" fill="#3f9a6b"/><circle cx="60" cy="8" r="5" fill="#ffd34d"/>`; face = ''; }
  if (k === 'giant') return `${body('#7a8c5a', 'shirt')}<ellipse cx="60" cy="62" rx="34" ry="32" fill="#c9a27a"/><path d="M28 52q4-30 32-30t32 30q-10-12-32-12t-32 12z" fill="#5a3a24"/><path d="M40 52l14 4M80 52l-14 4" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>${eyes(62, 14)}<path d="M44 80q16-8 32 0" stroke="${INK}" stroke-width="3" fill="none"/><path d="M48 80v5M72 80v5" stroke="#fff" stroke-width="4"/>`;
  const body2 = ['tortoise', 'gingerbread'].includes(k) ? '' : bodyShape;
  let acc = '';
  if (a.acc === 'bow') acc = `<g transform="translate(80 38) rotate(20)"><path d="M0 0l-10-6v12zM0 0l10-6v12z" fill="#ff5c8a"/><circle r="3" fill="#ff8fb1"/></g>`;
  if (a.acc === 'hat') acc = `<rect x="38" y="24" width="44" height="6" rx="3" fill="#3a3233"/><rect x="45" y="6" width="30" height="20" rx="4" fill="#3a3233"/><rect x="45" y="20" width="30" height="5" fill="#e0463e"/>`;
  if (a.acc === 'cap') acc = `<path d="M34 42q4-20 26-20t26 20z" fill="#3f7fe0"/><path d="M58 40h36q-4 6-12 6H58z" fill="#2b5fb4"/>`;
  if (a.acc === 'flower') acc = `<g transform="translate(82 36)"><circle r="5" fill="#ff8fb1" cx="-5"/><circle r="5" fill="#ff8fb1" cx="5"/><circle r="5" fill="#ff8fb1" cy="-5"/><circle r="5" fill="#ff8fb1" cy="5"/><circle r="4" fill="#ffd34d"/></g>`;
  const eyeY = k === 'swan' ? 50 : k === 'tortoise' ? 54 : 60, eyeX = k === 'swan' ? 66 : 60, gap = k === 'swan' ? 7 : 12;
  return `${extra.startsWith('<ellipse cx="60" cy="116"') ? extra : ''}${body2}${ears}${head}${k === 'cow' ? extra : ''}${face}${['owl'].includes(k) ? '' : eyes(eyeY, gap, eyeX, 3.8)}${k === 'owl' ? eyes(62, 13, 60, 4.5) : ''}${['wolf', 'gingerbread', 'elf', 'owl'].includes(k) ? extra : ''}${k === 'elf' || k === 'gingerbread' ? smile(70) : ''}${cheeks(k === 'swan' ? 58 : 72, k === 'swan' ? 12 : 21, eyeX)}${acc}`;
}

export function characterSVG(art = {}, label = '') {
  const isHuman = ['girl', 'boy', 'woman', 'man', 'oldwoman', 'oldman'].includes(art.kind);
  const inner = isHuman ? human(art) : animal(art);
  const scale = art.small ? 0.86 : 1;
  return `<svg class="rc-art" viewBox="0 0 120 140" role="img" aria-label="${label}"><g transform="translate(${60 - 60 * scale} ${140 - 140 * scale}) scale(${scale})">${inner}</g></svg>`;
}
