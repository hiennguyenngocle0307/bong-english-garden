import {addSkyFill, meadow} from '../scene-finish.js?v=land1';
import * as LAND3D from '../landscape-3d.js?v=land1';
import {kawaii,tailor} from './fashion.js';
import {seasons} from './seasons.js?v=land1';
import {buildDistricts} from './districts.js?v=joy1';
import {followers,outfit} from './crew.js?v=joy1';
// Thành phố Tiếng Anh — 3D world (Three.js r128, global THREE).
/* global THREE */

export const SKINS = [0xf6d3b3, 0xefc29c, 0xd9a57b, 0xb47a52, 0x8d5a3b, 0xffe0c7];
export const HAIRS = [0x3b2a20, 0x14110f, 0x7a4a2a, 0xc9893f, 0xe9c46a, 0xb5523b, 0x6d4bb5, 0xe06c9f, 0xffe1a8, 0xffaccd, 0xe7d6ff, 0x874b38];
export const SHIRTS = [0xff7aa8, 0x5aa9ff, 0x56c278, 0xffc23d, 0xa07bff, 0xff8a4c, 0x34c3c9, 0xf25c5c, 0xffc4de, 0xe4ceff, 0x95ebdc, 0xfff8ed, 0x293665, 0x784732];

const RING = 44;            // houses stand on this circle around the plaza
const OWL_Z = -9;           // Ollie stands behind the fountain
const ROAD = 35;            // ring road radius

// ---------- geometry helpers ----------
function roundedBox(w, h, d, r, s = 2) {
  const segs = s * 2 + 1; r = Math.min(w / 2, h / 2, d / 2, r);
  const geo = new THREE.BoxGeometry(1, 1, 1, segs, segs, segs);
  const pos = geo.attributes.position, nor = geo.attributes.normal;
  const hs = 0.5 / segs, bx = w / 2 - r, by = h / 2 - r, bz = d / 2 - r, v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    v.set(x - Math.sign(x) * hs, y - Math.sign(y) * hs, z - Math.sign(z) * hs).normalize();
    pos.setXYZ(i, bx * Math.sign(x) + v.x * r, by * Math.sign(y) + v.y * r, bz * Math.sign(z) + v.z * r);
    nor.setXYZ(i, v.x, v.y, v.z);
  }
  pos.needsUpdate = nor.needsUpdate = true; geo.computeBoundingSphere();
  return geo;
}
const GEO = {};
function geos() {
  if (GEO.ready) return GEO;
  Object.assign(GEO, {
    ready: true,
    head: roundedBox(1, 1, 1, 0.3, 3), torso: roundedBox(1.15, 1.1, 0.62, 0.18), limb: roundedBox(0.42, 1.05, 0.44, 0.16),
    leg: roundedBox(0.48, 1.0, 0.5, 0.16), shoe: roundedBox(0.5, 0.26, 0.66, 0.11), sphere: new THREE.SphereGeometry(1, 24, 16),
    cyl: new THREE.CylinderGeometry(1, 1, 1, 20), cone: new THREE.ConeGeometry(1, 1, 20), box: new THREE.BoxGeometry(1, 1, 1),
    roof: new THREE.ConeGeometry(1, 1, 4), plane: new THREE.PlaneGeometry(1, 1), torus: new THREE.TorusGeometry(1, 0.12, 10, 40),
    wall: roundedBox(1, 1, 1, 0.08, 1),
  });
  GEO.roof.rotateY(Math.PI / 4);
  return GEO;
}
const lin = c => new THREE.Color(c).convertSRGBToLinear(); // hex colours are written in sRGB
const std = (color, o = {}) => new THREE.MeshStandardMaterial({ roughness: 0.62, metalness: 0, ...o, color: lin(color), ...(o.emissive !== undefined ? { emissive: lin(o.emissive) } : {}) });
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t;
}
function mesh(g, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, shadow = true) {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz);
  o.castShadow = shadow; o.receiveShadow = true; return o;
}

// ---------- text sprites ----------
export function labelSprite(lines, opt = {}) {
  const font = '"Nunito","Be Vietnam Pro",system-ui,sans-serif';
  const scale = 2, padX = 26, lh = [54, 38, 34];
  const c = document.createElement('canvas'), ctx = c.getContext('2d');
  ctx.font = `900 ${lh[0]}px ${font}`;
  const widths = lines.map((l, i) => { ctx.font = `${i ? 800 : 900} ${lh[Math.min(i, 2)]}px ${font}`; return ctx.measureText(l).width; });
  const W = Math.ceil(Math.max(...widths) + padX * 2), H = lines.reduce((a, _, i) => a + lh[Math.min(i, 2)] + 12, 22);
  c.width = W * scale / 2; c.height = H * scale / 2; ctx.scale(scale / 2, scale / 2);
  const r = 26;
  ctx.fillStyle = opt.bg || 'rgba(255,255,255,0.94)';
  ctx.beginPath(); ctx.moveTo(r, 0); ctx.arcTo(W, 0, W, H, r); ctx.arcTo(W, H, 0, H, r); ctx.arcTo(0, H, 0, 0, r); ctx.arcTo(0, 0, W, 0, r); ctx.fill();
  if (opt.border) { ctx.lineWidth = 6; ctx.strokeStyle = opt.border; ctx.stroke(); }
  let y = 14;
  lines.forEach((l, i) => {
    const size = lh[Math.min(i, 2)]; ctx.font = `${i ? 800 : 900} ${size}px ${font}`;
    ctx.fillStyle = i ? (opt.sub || '#6b5f80') : (opt.color || '#2f2846'); ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText(l, W / 2, y); y += size + 12;
  });
  const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding; tex.minFilter = THREE.LinearFilter;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false, transparent: true }));
  const k = (opt.size || 1) * 0.0085; s.scale.set(W * k, H * k, 1); s.renderOrder = 10;
  return s;
}
function emojiSprite(emoji, size = 2) {
  const tex = canvasTex(128, 128, (g) => { g.font = '96px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(emoji, 64, 72); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); s.scale.set(size, size, 1); return s;
}
export function familyStickerSprite(person, name, side) {
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 320;
  const ctx = canvas.getContext('2d');
  const drawBase = () => {
    ctx.clearRect(0, 0, 256, 320);
    ctx.fillStyle = 'rgba(255,255,255,.96)'; ctx.beginPath(); ctx.roundRect(20, 12, 216, 286, 42); ctx.fill();
    ctx.lineWidth = 10; ctx.strokeStyle = ['#f3a9cc','#94bde4','#8dd7c3'][side]; ctx.stroke();
    ctx.fillStyle = '#55436f'; ctx.font = '900 25px "Nunito",system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, 128, 277);
    ctx.font = '23px system-ui'; ctx.fillStyle = '#f0b936'; ctx.fillText(side === 0 ? '✦' : side === 1 ? '♥' : '✨', side === 0 ? 208 : 48, 44);
  };
  drawBase();
  const tex = new THREE.CanvasTexture(canvas); tex.encoding = THREE.sRGBEncoding; tex.minFilter = THREE.LinearFilter;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sprite.scale.set(2.35, 2.95, 1); sprite.userData.follow = { side, phase: side * 2.1 };
  let uploaded = null; try { uploaded = JSON.parse(localStorage.getItem('bong-family-photos-v1') || '{}')?.[person] || null; } catch {}
  const img = new Image(); img.onload = () => {
    drawBase();
    ctx.save(); ctx.beginPath(); ctx.roundRect(50, 48, 156, 190, 28); ctx.clip();
    if (uploaded) { const scale = Math.max(156 / img.width, 190 / img.height), w = img.width * scale, h = img.height * scale; ctx.drawImage(img, 128 - w / 2, 142 - h / 2, w, h); }
    else { const scale = Math.min(184 / img.width, 204 / img.height), w = img.width * scale, h = img.height * scale; ctx.drawImage(img, 128 - w / 2, 142 - h / 2, w, h); }
    ctx.restore(); tex.needsUpdate = true;
  };
  img.src = uploaded || `../assets/family-stickers/${person}.webp`;
  return sprite;
}

// ---------- world portals (links between the 3D worlds and story rounds) ----------
export function portalArch(title, sub, emoji, colour = 0x9b6fe0) {
  const G = geos(), g = new THREE.Group();
  const ring = mesh(G.torus, std(colour, { metalness: 0.25, roughness: 0.35, emissive: colour, emissiveIntensity: 0.25 }), 0, 3.0, 0, 2.5, 2.5, 2.2); g.add(ring);
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(2.35, 40), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (c) => { const gr = c.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, '#ffe8a8'); gr.addColorStop(0.7, '#c9a8ff'); gr.addColorStop(1, '#8fd3ff'); c.fillStyle = gr; c.fillRect(0, 0, 256, 256); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(128, 128, 20 + i * 22, i, i + 3.4); c.stroke(); } }), transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
  swirl.position.y = 3.0; g.add(swirl);
  [-1, 1].forEach(sd => g.add(mesh(G.cyl, std(0xfff4dc), 2.6 * sd, 0.4, 0, 0.5, 0.8, 0.5)));
  g.add(mesh(G.cyl, std(0xf3ead8), 0, 0.08, 0, 3.2, 0.16, 1.4));
  const em = emojiSprite(emoji, 1.8); em.position.set(0, 3.0, 0.15); g.add(em);
  const lab = labelSprite([title, sub], { size: 0.95, border: '#c9a8ff' }); lab.position.set(0, 6.6, 0); g.add(lab);
  g.userData.swirl = swirl;
  return g;
}

// ---------- landmarks: each world is a place you can see from the others ----------
// landmark(kind, title, sub) → Group facing +z, a glowing "magic door" (userData.swirl)
// at the front. kinds: castle (Princess Kingdom), storybook (Story Island), city
// (English City), woods, farm, animals, sky (the five story worlds).
let swirlTex = null;
function magicDoor(r = 1.3, colour = 0xc9a8ff) {
  const G = geos(), g = new THREE.Group();
  swirlTex = swirlTex || canvasTex(256, 256, (c) => { const gr = c.createRadialGradient(128, 128, 8, 128, 128, 128); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.3, '#fff1b8'); gr.addColorStop(0.65, '#d6b8ff'); gr.addColorStop(1, '#8fd3ff'); c.fillStyle = gr; c.fillRect(0, 0, 256, 256); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 7; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(128, 128, 30 + i * 24, i, i + 3.6); c.stroke(); } });
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshBasicMaterial({ map: swirlTex })); g.add(swirl);
  const ring = mesh(G.torus, std(colour, { metalness: 0.3, roughness: 0.3, emissive: colour, emissiveIntensity: 0.35 }), 0, 0, 0, r * 1.04, r * 1.04, r * 1.2, false); g.add(ring);
  g.userData.swirl = swirl; return g;
}
const box3 = (w, h, d, c, x, y, z, o = {}) => mesh(geos().wall, std(c, o), x, y, z, w, h, d);
function pine(x, z, h = 4, c = 0x3f8f5a) { const g = LAND3D.leafyTree(THREE, c, h / 5.7, 'pine'); g.position.set(x, 0, z); return g; }
export function landmark(kind, title, sub, opt = {}) {
  const G = geos(), g = new THREE.Group(); let doorY = 1.5, doorZ = 1.6, labelY = 9, door = 1.25, col = opt.colour || 0xc9a8ff;
  const plinth = mesh(G.cyl, std(0xf0d6a6, { roughness: 0.9, map: LAND3D.pavingMap(THREE, 1.5) }), 0, 0.1, 0, 4.6, 0.2, 4.6); g.add(plinth);
  g.add(LAND3D.shrubs(THREE, [-2.6, -1.9, 1.9, 2.6, 3.4, -3.4].map(a => [Math.sin(a) * 4.1, Math.cos(a) * 4.1, .8, .15])), LAND3D.daisies(THREE, [-1.5, -1.1, 1.1, 1.5, -2.2, 2.2].map(a => [Math.sin(a) * 4.2, Math.cos(a) * 4.2, 1, .15])));
  const cosy = (w, h, d, x, y, z, c) => g.add(mesh(LAND3D.tiledRoof(THREE), LAND3D.painted(THREE, c, { roughness: .6 }), x, y, z, w, h, d));
  if (kind === 'castle') {
    const pink = 0xffb0cf, roof = 0x8a55e0;
    g.add(box3(6, 4.4, 3, pink, 0, 2.2, 0));
    for (let i = 0; i < 6; i++) g.add(box3(0.6, 0.6, 3, pink, -2.7 + i * 1.08, 4.7, 0));
    [-3.4, 3.4].forEach(x => { g.add(mesh(G.cyl, std(pink), x, 3.5, 0, 1.1, 7, 1.1)); g.add(mesh(G.cone, std(roof, { roughness: 0.4 }), x, 8.4, 0, 1.4, 2.8, 1.4)); g.add(mesh(G.cyl, std(0xffffff), x, 10.2, 0, 0.05, 1.2, 0.05, false)); const f = mesh(G.box, std(0xff5c8a, { side: THREE.DoubleSide }), x + 0.45, 10.5, 0, 0.9, 0.5, 0.04, false); g.add(f); });
    g.add(mesh(G.cyl, std(pink), 0, 6, 0, 1.3, 3, 1.3)); g.add(mesh(G.cone, std(roof, { roughness: 0.4 }), 0, 8.8, 0, 1.6, 2.6, 1.6));
    [[-2, 3.2], [2, 3.2], [-3.4, 5.5], [3.4, 5.5], [0, 6.4]].forEach(([x, y]) => g.add(box3(0.55, 0.85, 0.2, 0xffe9a8, x, y, x === 0 ? 1.32 : (Math.abs(x) > 3 ? 1.12 : 1.55), { emissive: 0xffd36a, emissiveIntensity: 0.55 })));
    doorY = 1.55; doorZ = 1.58; door = 1.25; labelY = 12.2; col = 0xe07ab0;
  } else if (kind === 'storybook') {
    const cover = opt.cover || 0x6f9fe0;
    const pageTex = (side) => canvasTex(256, 340, (c) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 256, 340); c.fillStyle = '#8fd3ff'; c.fillRect(24, 26, 208, 130); c.fillStyle = '#7fc76a'; c.fillRect(24, 120, 208, 36); c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(190, 60, 22, 0, 7); c.fill(); if (side < 0) { c.fillStyle = '#f2c3a8'; c.fillRect(60, 80, 60, 48); c.fillStyle = '#c9573c'; c.beginPath(); c.moveTo(50, 82); c.lineTo(90, 52); c.lineTo(130, 82); c.fill(); } else { c.fillStyle = '#3f8f5a'; [[70, 120], [120, 116], [160, 122]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 22, y); c.lineTo(x, y - 60); c.lineTo(x + 22, y); c.fill(); }); } c.fillStyle = '#b8a8cc'; for (let i = 0; i < 6; i++) c.fillRect(28, 180 + i * 24, i === 5 ? 120 : 200, 9); });
    [-1, 1].forEach(sd => { const pg = new THREE.Group(); pg.position.set(0, 0, 0); pg.rotation.y = -sd * 0.42; const cv = box3(3.6, 4.9, 0.3, cover, sd * 1.8, 3.3, -0.2); pg.add(cv); const pl = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 4.5), new THREE.MeshStandardMaterial({ map: pageTex(sd), roughness: 0.9 })); pl.position.set(sd * 1.75, 3.3, 0); pg.add(pl); g.add(pg); });
    g.add(mesh(G.cyl, std(cover), 0, 3.3, -0.3, 0.3, 4.9, 0.3));
    g.add(mesh(G.cyl, std(0xc98a4b), 0, 0.5, -0.6, 0.5, 1, 0.5));
    doorY = 1.3; doorZ = 1.4; door = 1.0; labelY = 7.6; col = 0x6f9fe0;
    ['A', 'B', 'C'].forEach((l, i) => { const sp = emojiSprite(['⭐', '✨', '🌟'][i], 0.9); sp.position.set(-2 + i * 2, 6.4 + (i % 2) * 0.5, 0.6); g.add(sp); });
  } else if (kind === 'city') {
    g.add(box3(2.2, 8, 2.2, 0xfff4dc, 0, 4, 0)); g.add(mesh(G.roof, std(0x5f95d6, { roughness: 0.45 }), 0, 9.1, 0, 1.9, 2.4, 1.9));
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.75, 32), new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.strokeStyle = '#3a2a33'; c.lineWidth = 6; c.beginPath(); c.moveTo(64, 64); c.lineTo(64, 22); c.moveTo(64, 64); c.lineTo(92, 64); c.stroke(); for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI; c.fillStyle = '#3a2a33'; c.fillRect(64 + Math.cos(a) * 50 - 3, 64 + Math.sin(a) * 50 - 3, 6, 6); } }) })); face.position.set(0, 6.8, 1.12); g.add(face);
    [[-2.9, 3.4, 0x8fc6f5], [2.9, 4.2, 0xffcf70]].forEach(([x, h, c]) => { g.add(box3(2.4, h, 2.2, c, x, h / 2, -0.4)); for (let r = 0; r < Math.floor(h / 1.3); r++) [-0.5, 0.5].forEach(dx => g.add(box3(0.5, 0.6, 0.1, 0xffe6a3, x + dx, 1.2 + r * 1.2, 0.72, { emissive: 0xffc04a, emissiveIntensity: 0.4 }))); });
    doorY = 1.35; doorZ = 1.15; door = 0.95; labelY = 11.2; col = 0x6f9fe0;
  } else if (kind === 'woods') {
    g.add(box3(3, 2.4, 2.4, 0xfff0d6, 0, 1.3, -0.6)); cosy(3.9, 2, 3.2, 0, 2.4, -0.6, 0xe8603f);
    [[-3, -1, 4.6], [3.1, -1.2, 5.2], [-2.2, -2.8, 3.6], [2.4, -3, 3.8]].forEach(([x, z, h]) => g.add(pine(x, z, h)));
    [[-1.6, 1.6], [1.8, 1.4]].forEach(([x, z]) => { g.add(mesh(G.cyl, std(0xfff4e0), x, 0.3, z, 0.12, 0.5, 0.12)); g.add(mesh(G.sphere, std(0xe0463e), x, 0.58, z, 0.32, 0.18, 0.32)); });
    doorY = 1.1; doorZ = 0.7; door = 0.8; labelY = 7.4; col = 0x56c278;
  } else if (kind === 'farm') {
    g.add(box3(3.4, 2.8, 2.6, 0xd9483e, -0.6, 1.4, -0.6)); cosy(4.3, 1.9, 3.3, -0.6, 2.7, -0.6, 0xa53a35);
    g.add(mesh(G.cyl, std(0xfff4dc), 2.7, 2.2, -0.8, 0.5, 4.4, 0.5)); const blades = new THREE.Group(); blades.position.set(2.7, 4.3, -0.2); for (let i = 0; i < 4; i++) { const b = box3(0.35, 2.2, 0.06, 0xffffff, 0, 1.1, 0); const arm = new THREE.Group(); arm.rotation.z = i * Math.PI / 2; arm.add(b); blades.add(arm); } g.add(blades); g.userData.spin = blades;
    [[-2.6, 1.2], [-1.8, 1.8]].forEach(([x, z]) => g.add(mesh(G.cyl, std(0xf2d16b, { roughness: 0.9 }), x, 0.45, z, 0.55, 0.7, 0.55)));
    doorY = 0.95; doorZ = 0.75; door = 0.8; labelY = 7; col = 0xffc23d;
  } else if (kind === 'animals') {
    g.add(mesh(G.cyl, std(0x7a5232), 0, 2, -0.6, 0.35, 4, 0.35)); [[0, 4.4, 2.8], [-1.5, 4.0, 1.8], [1.6, 4.1, 2]].forEach(([x, y, r]) => g.add(mesh(G.sphere, std(0x5fae3c, { roughness: 0.85 }), x, y, -0.6, r, 0.6, r * 0.9)));
    [[-2.6, 0.6], [2.4, 0.9]].forEach(([x, z]) => g.add(mesh(G.sphere, std(0xc9b48a, { roughness: 0.95 }), x, 0.35, z, 0.9, 0.55, 0.75)));
    [['🦁', -2.4, 1.6], ['🐭', 2.2, 1.9], ['🐢', 1.2, 0.3]].forEach(([e, x, y]) => { const sp = emojiSprite(e, 1.4); sp.position.set(x, y, 1.2); g.add(sp); });
    doorY = 1.15; doorZ = 0.9; door = 0.85; labelY = 7; col = 0xe2905a;
  } else if (kind === 'sky') {
    for (let i = 0; i < 9; i++) { const st = mesh(G.cyl, std(0x3f9a4a), Math.sin(i * 0.9) * 0.5, 0.5 + i * 0.85, -0.6, 0.28, 0.95, 0.28); st.rotation.z = Math.sin(i) * 0.3; g.add(st); if (i % 2) g.add(mesh(G.sphere, std(0x5fbf55), Math.sin(i * 0.9) * 0.5 + (i % 4 === 1 ? 0.7 : -0.7), 0.6 + i * 0.85, -0.6, 0.6, 0.12, 0.35)); }
    [[-1.2, 0], [0, 0.4], [1.3, 0], [0.4, -0.5]].forEach(([x, dy]) => g.add(mesh(G.sphere, std(0xffffff, { roughness: 0.95 }), x, 8.2 + dy, -0.6, 1.3, 0.8, 1.1, false)));
    g.add(box3(1.6, 1.2, 1.2, 0xf3e6ff, 0, 9.4, -0.6)); g.add(mesh(G.cone, std(0x9b6fe0), 0, 10.5, -0.6, 0.6, 1, 0.6));
    doorY = 1.1; doorZ = 0.8; door = 0.85; labelY = 12; col = 0x6fd3e0;
  }
  const d = magicDoor(door, col); d.position.set(0, doorY, doorZ); g.add(d); g.userData.swirl = d.userData.swirl;
  if (title) { const lab = labelSprite(sub ? [title, sub] : [title], { size: opt.labelSize || 0.95, border: '#' + col.toString(16).padStart(6, '0') }); lab.position.set(0, labelY, 0.4); g.add(lab); g.userData.label = lab; }
  return g;
}

// ---------- faces ----------
const faceCache = {};
function faceTex(gender, expression=0) {
  const kind=gender+expression;
  if (faceCache[kind]) return faceCache[kind];
  return (faceCache[kind] = canvasTex(256, 256, (g) => {
    g.clearRect(0, 0, 256, 256);
    if(expression>=4)return kawaii(g,expression);
    const eye = (x) => {
      if(expression===2 || (expression===1 && x>128)){
        g.beginPath();g.strokeStyle='#302139';g.lineWidth=10;g.lineCap='round';
        g.moveTo(x-16,127);g.quadraticCurveTo(x,98,x+16,127);g.stroke();return;
      }
      g.fillStyle = '#2b2233'; g.beginPath(); g.ellipse(x, 120, 17, 24, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 6, 110, 7, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(x - 5, 130, 3.5, 0, Math.PI * 2); g.fill();
    };
    eye(92); eye(164);
    if (gender === 'girl' && expression===0) { g.strokeStyle = '#2b2233'; g.lineWidth = 5; [[80, 96, 70, 88], [104, 96, 108, 86], [152, 96, 148, 86], [176, 96, 186, 88]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }); }
    else { g.strokeStyle = '#3b2a20'; g.lineWidth = 7; g.lineCap = 'round'; [[72, 84, 110, 80], [146, 80, 184, 84]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }); }
    g.fillStyle = 'rgba(255,120,140,0.42)'; g.beginPath(); g.ellipse(68, 158, 20, 12, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(188, 158, 20, 12, 0, 0, Math.PI * 2); g.fill();
    if(expression>=2){
      g.fillStyle='#67253e';g.beginPath();g.ellipse(128,170,expression===2?24:12,16,0,0,Math.PI*2);g.fill();
      g.fillStyle='#ff8793';g.beginPath();g.ellipse(128,178,expression===2?16:7,6,0,0,Math.PI*2);g.fill();return;
    }
    g.strokeStyle = '#7a2d3a'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(128, 150, 24, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
  }));
}

// ---------- avatar (boy / girl) ----------
export function makeAvatar(look, opt = {}) {
  const G = geos(), root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const skin = std(SKINS[look.skin ?? 0], { roughness: 0.55 }), hair = std(opt.hairHex ?? [,,,0x878796,0xffffff,0x574244,0xb2b1ac][look.relative] ?? HAIRS[look.hair ?? 0], { roughness: 0.48 });
  const shirt = std(opt.shirtHex ?? SHIRTS[look.shirt ?? 0], { roughness: 0.7 }), boy = look.gender === 'boy';
  const skirtOn=look.bottom===4||look.bottom===1||(!look.bottom&&!boy);
  const pants = std(look.bottom===2?0x475985:look.bottom===3?0x29243c:boy ? 0x35507e : 0xffffff, { roughness: 0.75 }), shoe = std([null,0xff708f,0x4a46a2,0x32b59b,0xffb336,0xfffaf3][look.kicks]??(boy ? 0x2f2f3a : 0xff6f91), { roughness: 0.5 });
  const sh = opt.shadow !== false;
  const torso = mesh(G.torso, shirt, 0, 1.95, 0, 1, 1, 1, sh); body.add(torso);
  const arm = (side) => { const p = new THREE.Group(); p.position.set(0.8 * side, 2.42, 0); const a = mesh(G.limb, shirt, 0, -0.42, 0, 1, 1, 1, sh); const h = mesh(G.sphere, skin, 0, -1.0, 0, 0.21, 0.21, 0.21, sh); p.add(a, h); body.add(p); return p; };
  const leg = (side) => { const p = new THREE.Group(); p.position.set(0.28 * side, 1.4, 0); p.add(mesh(G.leg, pants, 0, -0.45, 0, 1, 1, 1, sh), mesh(G.shoe, shoe, 0, -0.98, 0.07, 1, 1, 1, sh)); body.add(p); return p; };
  const armL = arm(-1), armR = arm(1), legL = leg(-1), legR = leg(1);
  if (skirtOn) { // skirt
    const skirt = mesh(new THREE.CylinderGeometry(0.56, 0.86, 0.62, 24, 1, true), std(opt.skirtHex ?? 0xffffff, { side: THREE.DoubleSide, roughness: 0.6 }), 0, 1.38, 0, 1, 1, 1, sh); body.add(skirt);
  }
  const headG = new THREE.Group(); headG.position.set(0, 3.05, 0); body.add(headG);
  headG.add(mesh(G.head, skin, 0, 0, 0, 1.06, 1.0, 1.0, sh));
  const face = new THREE.Mesh(G.plane, new THREE.MeshBasicMaterial({ map: faceTex(look.gender,look.face), transparent: true })); face.position.set(0, -0.04, 0.505); face.scale.set(0.92, 0.92, 1); headG.add(face);
  // hair
  headG.add(mesh(G.sphere, hair, 0, 0.28, -0.04, 0.6, 0.44, 0.6, sh));
  headG.add(mesh(G.box, hair, 0, 0.36, 0.38, 1.0, 0.26, 0.2, sh)); // fringe
  if (look.style===2 || (!look.style && boy)) {
    const quiff = mesh(G.sphere, hair, 0.16, 0.56, 0.18, 0.34, 0.2, 0.3, false); quiff.rotation.z = -0.35; headG.add(quiff);
    [-1, 1].forEach(sd => headG.add(mesh(G.wall, hair, 0.53 * sd, 0.12, -0.02, 0.1, 0.42, 0.82, false)));
  } else {
    headG.add(mesh(G.wall, hair, 0, -0.32, -0.36, 1.12, 1.25, 0.34, sh)); // long hair back
    [-1, 1].forEach(s => headG.add(mesh(G.wall, hair, 0.54 * s, -0.22, 0.02, 0.16, 1.0, 0.7, sh)));
    const bow = new THREE.Group(); bow.position.set(0.36, 0.55, 0.2); bow.rotation.z = -0.3;
    bow.add(mesh(G.sphere, std(0xff5c8a), -0.13, 0, 0, 0.14, 0.1, 0.06, false), mesh(G.sphere, std(0xff5c8a), 0.13, 0, 0, 0.14, 0.1, 0.06, false), mesh(G.sphere, std(0xff8fb1), 0, 0, 0.02, 0.06, 0.06, 0.06, false));
    if(!look.headwear && look.style<3 && (!look.hat || look.hat==="none")) headG.add(bow);
  }
  const white=std(0xfff9ea), ink=std(0x272546), accent=std(SHIRTS[look.trim??3]);
  const part=(parent,shape,mat,...v)=>{const m=mesh(G[shape],mat,...v);parent.add(m);return m};
  const top=look.top??0;
  if(top>=12)tailor({top,body,arms:[armL,armR],shirt,accent,white,ink,part,std});
  else if(top===9||top===10){
    const gold=std(0xffce53),robe=top===9;
    // Cross collar, silk sash, trailing ribbons and gold plum blossom pins.
    for(const side of [-1,1]){
      part(body,'wall',white,side*.21,2.14,.35,.18,.86,.07).rotation.z=-side*.62;
      part(body,'wall',accent,side*.25,2.13,.4,.08,.92,.055).rotation.z=-side*.62;
      part(body,'wall',accent,side*.29,1.08,-.65,.19,1.24,.09).rotation.z=side*.29;
      part(body,'sphere',gold,side*.45,.5,-.65,.09,.09,.08);
      const arm=side<0?armL:armR;
      part(arm,'wall',shirt,0,-.68,0,.68,.68,.74);
      part(arm,'wall',gold,0,-.94,0,.7,.07,.76);
      if(robe){
        for(let n=0;n<5;n++){
          const a=n*Math.PI*2/5;
          part(headG,'sphere',accent,side*.59+.115*Math.sin(a),.47+.115*Math.cos(a),.28,.095,.095,.085);
        }
        part(headG,'sphere',gold,side*.59,.47,.37,.075,.075,.065);
        part(headG,'wall',gold,side*.76,.15,.24,.024,.64,.024);
        part(headG,'sphere',accent,side*.76,-.16,.24,.06,.13,.06);
      }
    }
    for(const [y,h,w,mat] of [[1.09,1.08,.93,shirt],[.62,.14,.94,accent],[.55,.045,.94,gold],[1.65,.22,.7,accent]]){
      body.add(mesh(new THREE.CylinderGeometry(w*(h>1?.62:1),w,h,20),mat,0,y,0,1,1,.85,sh));
    }
    part(body,'wall',gold,0,1.66,.62,.22,.22,.08).rotation.z=Math.PI/4;
    if(!robe){
      part(headG,'sphere',hair,0,.72,0,.31,.31,.31);
      part(headG,'wall',gold,0,.7,0,1,.065,.07).rotation.z=.18;
      part(body,'wall',accent,0,2.35,0,1.3,.25,.94);
    }
  }else if(top===11){
    for(const side of [-1,1]){
      part(body,'wall',accent,side*.41,1.93,-.56,.34,.95,.4);
      part(body,'wall',white,side*.41,1.91,-.57,.36,.55,.44);
      part(headG,'sphere',accent,side*.59,0,0,.18,.31,.31);
    }
    part(body,'wall',ink,0,2,.37,.81,.56,.12);
    for(let n=0;n<3;n++)part(body,'sphere',std([0xff6677,0x67fbd1,0xffdd66][n]),(n-1)*.22,2,.45,.08,.08,.06);
  }else if(top===5||top===6){
    for(const side of [-1,1]){
      part(body,'wall',white,.39*side,1.95,0,.126,1.04,.68);
      part(body,'wall',accent,.48*side,2.38,0,.27,.12,.69);
    }
    // Raised jersey numerals on both sides, visible from the chase camera.
    for(const side of [-1,1]){
      const digit=(x,y,a,b)=>part(body,'wall',top===5?ink:white,x*side,y,side*.35,a,b,.046);
      if(top===5){
        digit(-.19,1.98,.085,.54);
        for(const d of [-1,1]){digit(.1+d*.112,1.98,.073,.54);digit(.1,1.98+d*.23,.24,.08)}
      }else{digit(0,2.2,.4,.09);digit(.045,1.97,.09,.54).rotation.z=-side*.38}
    }
  }else if(top===7||top===8){
    part(body,'wall',white,0,2.21,.317,.43,.56,.03);
    for(const d of [-1,1]){
      part(body,'wall',shirt,d*.25,2.12,.36,.22,.78,.08).rotation.z=-d*.37;
      part(body,'wall',accent,d*.378,1.76,.36,.24,.05,.05);
    }
    if(top===7){
      part(body,'wall',accent,0,2.13,.4,.14,.51,.08);
      part(body,'wall',accent,0,2.39,.4,.18,.18,.07).rotation.z=.785;
    }else{
      for(let i=-3;i<=3;i++)part(body,'sphere',white,i*.085,2.2+i*i*.017,.43,.05,.05,.05);
      part(body,'wall',accent,0,1.62,0,1.16,.13,.68);
      part(body,'wall',std(0xffb849),0,1.62,.36,.19,.18,.06);
    }
  }else if(top===1){ // zip hoodie
    part(body,'sphere',shirt,0,2.42,-.31,.74,.39,.46);
    part(body,'wall',white,0,1.8,.32,.045,.91,.04);
    for(const s of [-1,1]){
      part(body,'wall',accent,.28*s,1.7,.31,.41,.25,.09);
      part(body,'wall',white,.19*s,2.26,.34,.045,.37,.05);
    }
  }else if(top===3||top===4){
    for(const s of [-1,1]){
      part(body,'wall',white,s*.145,2.315,.327,.18,.4,.055).rotation.z=-s*.65;
      if(top===4)for(const y of [1.72,2.02])part(body,'wall',accent,s*.235,y,.32,.206,.206,.044).rotation.z=.785;
    }
    if(top===3)ribbon(body,0,2.16,.39,.72);
    part(body,'wall',accent,0,1.54,0,1.14,.125,.67);
  }else if(top===2){
    part(body,'wall',white,0,1.98,.32,.44,.94,.06);
    for(const s of [-1,1])part(body,'wall',ink,s*.26,1.98,.33,.06,.96,.07);
    for(let i=0;i<3;i++)part(body,'sphere',ink,0,1.7+i*.25,.37,.048,.048,.04);
  }else{
    for(const s of [-1,1])part(body,'sphere',white,s*.105,2.11,.32,.14,.14,.05);
    part(body,'wall',white,0,2,.32,.27,.27,.08).rotation.z=Math.PI/4;
  }
  for(const arm of [armL,armR]){
    part(arm,'limb',top===2||top===4?white:shirt,0,-.39,0,1.13,.91,1.12);
    part(arm,'wall',accent,0,-.8,0,.46,.12,.48);
  }
  for(const leg of [legL,legR]){
    if(look.bottom===2)part(leg,'wall',pants,0,-.35,0,.54,.78,.57);
    part(leg,'shoe',white,0,-1.08,.08,1.1,.44,1.07);
    part(leg,'wall',white,0,-.91,.34,.29,.056,.14);
    part(leg,'wall',accent,0,-.76,0,.5,.1,.52);
  }
  if(skirtOn)part(body,'cyl',accent,0,1.12,0,.85,.085,.85);
  if(look.style===1)for(const s of [-1,1]){
    part(headG,'sphere',hair,.51*s,.43,-.16,.29,.3,.29);
    part(headG,'sphere',accent,.52*s,.36,.08,.1,.1,.1);
  }
  if(look.extra===1){
    for(const s of [-1,1])part(headG,'torus',ink,s*.15,-.02,.53,.136,.136,.105);
    part(headG,'box',ink,0,-.02,.53,.05,.024,.02);
  }
  if(look.extra===2){
    part(headG,'torus',accent,0,.038,0,.64,.645,.68);
    for(const s of [-1,1]){
      part(headG,'sphere',white,.63*s,0,0,.18,.26,.26);
      part(headG,'sphere',accent,.75*s,0,0,.09,.19,.19);
    }
  }
  if(look.extra===3){
    part(body,'wall',accent,0,1.99,-.49,.92,.98,.44);
    part(body,'wall',white,0,1.81,-.74,.72,.4,.14);
    for(const s of [-1,1])part(body,'wall',ink,s*.39,2.12,.306,.105,.77,.092);
  }
  // Layered hair, ribbons and pleats move with their parent joints.
  function ribbon(parent,x,y,z,size){
    const knot=new THREE.Group();parent.add(knot);knot.position.set(x,y,z);knot.scale.setScalar(size);
    for(const s of [-1,1]){
      part(knot,'sphere',accent,s*.17,0,0,.18,.13,.082).rotation.z=s*.35;
      part(knot,'wall',accent,s*.11,-.15,0,.108,.3,.042).rotation.z=s*.38;
    }
    part(knot,'sphere',white,0,0,.06,.08,.08,.07);
  }
  if(look.style>=3){
    for(const s of [-1,1]){
      const pony=look.style===4;
      for(let n=0;n<5;n++){
        const x=pony ? .73+.09*Math.sin(n):.46+.085*Math.sin(n*2);
        part(headG,'sphere',hair,s*x,(pony ? .32:.1)-n*.285,pony?-.23:-.42,.235-n*.014,.36,.21);
      }
      part(headG,'sphere',hair,s*.24,.36,.41,.335,.165,.175).rotation.z=-s*.37;
      if(pony)ribbon(headG,s*.67,.39,.02,.62);
    }
  }
  if(look.headwear===1)ribbon(headG,0,.67,.22,1.23);
  if(look.headwear===2){
    for(const s of [-1,1]){
      part(headG,'cone',white,s*.36,.66,0,.225,.43,.23).rotation.z=-s*.24;
      part(headG,'cone',accent,s*.36,.63,.105,.14,.29,.18).rotation.z=-s*.24;
    }
  }
  if(look.headwear===3){
    for(let n=0;n<7;n++){
      const a=n*Math.PI*2/7;
      part(headG,'sphere',white,.42+.136*Math.sin(a),.31+.136*Math.cos(a),.48,.08,.08,.05);
    }
    part(headG,'sphere',std(0xffbf24),.42,.31,.51,.097,.097,.06);
  }
  if(look.bottom===4){
    for(let n=0;n<16;n++){
      const a=n*Math.PI/8;
      const fold=part(body,'wall',n%2?accent:shirt,Math.sin(a)*.72,1.36,Math.cos(a)*.72,.312,.685,.09);
      fold.rotation.order='YXZ';fold.rotation.y=a;fold.rotation.x=-.41;
    }
  }
  if(look.kicks===5)for(const leg of [legL,legR]){
    part(leg,'wall',white,0,-.69,0,.56,.55,.6);
    for(const y of [-.46,-.57])part(leg,'wall',accent,0,y,0,.58,.06,.62);
  }
  if(look.bag){
    const bag=look.bag===1?accent:white;
    part(body,'wall',bag,0,1.95,-.58,1,1,.41);
    part(body,'wall',shirt,0,1.78,-.83,.84,.43,.16);
    ribbon(body,0,2.13,-.87,.88);
    for(const s of [-1,1]){
      part(body,'wall',bag,s*.45,2.12,.31,.106,.76,.1);
      if(look.bag===2)part(body,'sphere',white,s*.26,2.6,-.58,.13,.375,.12).rotation.z=-s*.23;
    }
  }
  headG.scale.setScalar(1.22);
  headG.position.y=3.16;
  if(look.relative===1)headG.scale.setScalar(1.45);
  if(look.relative===5)body.scale.set(1.32,1,1.25);
  if(look.relative===6)body.scale.set(.83,1.06,.85);
  if(look.mermaid){
    legL.visible=legR.visible=false;
    const fin=std(look.mermaid===1?0x21cbcb:0xae6ee3,{metalness:.3,roughness:.23});
    const pearl=std(0xfff2c8);
    for(let k=0;k<6;k++){
      const r=.61-.069*k;
      part(body,'sphere',k%2?fin:accent,0,1.43-.216*k,-.045*k*k,r,.37,r*.8);
    }
    for(const d of [-1,1]){
      part(body,'sphere',fin,d*.36,.37,-1.6,.34,.14,.76).rotation.y=-d*.66;
      part(headG,'sphere',pearl,d*.6,-.15,.22,.084,.15,.1);
      for(let k=0;k<4;k++)part(body,'sphere',pearl,d*k*.14,2.16+k*.04,.36,.068,.068,.068);
    }
  }
  addHat(headG, look.hat, opt.hatHex);
  root.userData = { longHem:[12,13,14,15,17].includes(top), pose:look.pose, armL, armR, legL, legR, headG, body, phase: Math.random() * 6 };
  if (look.pet && look.pet !== 'none') { const pet = makePet(look.pet); pet.position.set(1.8, 0, -1.2); root.add(pet); root.userData.pet = pet;
    if(look.petName){
      const label=labelSprite([look.petName],{size:.64});label.position.y=2.15;pet.add(label);root.userData.petLabel=label;
    }
  }
  return root;
}
function addHat(headG, hat, hex) {
  const G = geos(); if (!hat || hat === 'none') return;
  const g = new THREE.Group(); g.position.y = 0.55; headG.add(g);
  if (hat === 'hat_cap') { g.add(mesh(G.sphere, std(0x3f7fe0), 0, 0, 0, 0.58, 0.32, 0.58), mesh(G.box, std(0x2b5fb4), 0, -0.05, 0.55, 0.7, 0.06, 0.45)); }
  if (hat === 'hat_bow') { g.add(mesh(G.sphere, std(0xff4f81), -0.26, 0.05, 0, 0.26, 0.18, 0.1), mesh(G.sphere, std(0xff4f81), 0.26, 0.05, 0, 0.26, 0.18, 0.1), mesh(G.sphere, std(0xffa0bd), 0, 0.05, 0.03, 0.1, 0.1, 0.1)); }
  if (hat === 'hat_crown') { const gold = std(hex ?? 0xffcf3f, { metalness: 0.75, roughness: 0.28 }); g.add(mesh(G.cyl, gold, 0, 0.05, 0, 0.46, 0.22, 0.46)); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; g.add(mesh(G.cone, gold, Math.sin(a) * 0.4, 0.3, Math.cos(a) * 0.4, 0.1, 0.3, 0.1)); } }
  if (hat === 'hat_helmet') { g.position.y = -0.05; g.add(mesh(G.sphere, std(0xffffff, { transparent: true, opacity: 0.32, roughness: 0.1 }), 0, -0.1, 0, 0.82, 0.82, 0.82, false), mesh(G.torus, std(0xd6dde8, { metalness: 0.5, roughness: 0.3 }), 0, -0.62, 0, 0.62, 0.62, 0.9)); g.children[1].rotation.x = Math.PI / 2; }
  if (hat === 'hat_wizard') { const m = std(0x5b3fb8); g.add(mesh(G.cyl, m, 0, 0, 0, 0.75, 0.05, 0.75), mesh(G.cone, m, 0, 0.55, 0, 0.48, 1.1, 0.48)); g.add(emojiSprite('⭐', 0.35)); g.children[2].position.set(0, 0.6, 0.38); }
}
function makeSpecialPet(kind, G) {
  const colors = {pet_capybara:0xc0855d, pet_turtle:0x58bc91, pet_owl:0xf5f0f2,
    pet_axolotl:0xffa5c8, pet_penguin:0x36435d, pet_unicorn:0xffe8f6};
  if (!Object.hasOwn(colors, kind)) return null;
  const group = new THREE.Group(), coat = std(colors[kind]), eye = std(0x313047), cream = std(0xffead3);
  function part(geometry, material, x, y, z, sx, sy, sz) {
    const piece = mesh(geometry, material, x, y, z, sx, sy, sz, false);
    group.add(piece);
    return piece;
  }
  const swimmer = kind === 'pet_turtle' || kind === 'pet_axolotl';
  const tall = kind === 'pet_owl' || kind === 'pet_penguin';
  const height = swimmer ? .63 : tall ? 1.33 : 1.11;
  part(G.sphere,coat,0,swimmer?.34:.61,-.13,.52,tall?.66:.48,.67);
  part(G.sphere,coat,0,height,.39,.44,.38,.38);
  if(kind==='pet_turtle') {
    part(G.sphere,std(0xc69552),0,.51,-.14,.61,.41,.61);
    part(G.sphere,std(0xe3b86b),0,.81,-.14,.36,.11,.36);
  }
  if(tall)part(G.sphere,cream,0,.59,.46,.37,.46,.16);
  const muzzle = kind==='pet_capybara' || kind==='pet_unicorn';
  if(muzzle)part(G.sphere,cream,0,height-.14,.67,.29,.18,.17);
  part(tall ? G.cone : G.sphere, tall ? std(0xf6a14b) : eye,0,height-.09,.8,.085,.065,.08);
  const gill=std(0xe668a7), fin=std(0xffc351);
  for(const side of [-1,1]) {
    const x=side*.19;
    part(G.sphere,eye,x,height+.06,.739,.065,.079,.036);
    part(G.sphere,std(0xffffff),x-.015,height+.09,.766,.021,.022,.015);
    if(kind==='pet_axolotl')for(let i=0;i<3;i++){
      part(G.sphere,gill,side*(.4+i*.03),height+.02+i*.15,.32,.24,.052,.085).rotation.z=side*(.28+i*.22);
    }
    if(muzzle || kind==='pet_owl')part(G.sphere,coat,side*.29,height+.31,.29,.13,.16,.12);
    part(G.sphere,tall?fin:coat,side*.35,.16,.28,.17,.16,.25);
    part(G.sphere,coat,side*.35,.15,-.43,.16,.14,.20);
    if(tall)part(G.sphere,coat,side*.42,.67,.05,.16,.38,.26).rotation.z=side*.25;
  }
  if(kind==='pet_capybara')part(G.sphere,std(0x54cf9b),0,.7,.59,.35,.11,.15);
  if(kind==='pet_owl')part(G.sphere,std(0x9a74e1),0,.96,.6,.36,.095,.19);
  if(kind==='pet_unicorn'){
    part(G.cone,fin,0,height+.44,.52,.085,.33,.085);
    part(G.sphere,std(0xc78bf5),0,height+.26,.39,.29,.17,.3);
  }
  return group;
}
function makePet(kind) {
  const G = geos(), g = new THREE.Group();
  const special = makeSpecialPet(kind, G);
  if (special) return special;
  const col = { pet_fox:0xff883e,pet_panda:0xffffff,pet_dog: 0xd9a066, pet_cat: 0xf2b880, pet_bunny: 0xffffff, pet_dragon: 0x6fd38f }[kind] || 0xffffff;
  const m = std(col), dark = std(0x2b2233);
  g.add(mesh(G.sphere, m, 0, 0.55, 0, 0.5, 0.42, 0.62), mesh(G.sphere, m, 0, 1.0, 0.45, 0.4, 0.38, 0.38));
  [-0.14, 0.14].forEach(x => g.add(mesh(G.sphere, dark, x, 1.06, 0.8, 0.06, 0.07, 0.04, false)));
  if(kind==='pet_panda')for(const d of [-1,1]){
    g.add(mesh(G.sphere,dark,d*.28,1.34,.45,.16,.16,.15),mesh(G.sphere,dark,d*.16,1.07,.78,.11,.13,.06),mesh(G.sphere,std(0xffffff),d*.15,1.1,.85,.032,.032,.032));
  }
  else if(kind==='pet_fox')g.add(mesh(G.sphere,m,.35,.67,-.48,.2,.48,.23),mesh(G.sphere,std(0xffffff),.35,1.03,-.49,.16,.2,.17));
  if (kind === 'pet_bunny') [-0.14, 0.14].forEach(x => g.add(mesh(G.wall, m, x, 1.55, 0.4, 0.13, 0.62, 0.08)));
  else if (kind === 'pet_dragon') { [-0.5, 0.5].forEach(x => { const w = mesh(G.cone, std(0x3fae6a), x, 0.8, -0.05, 0.3, 0.6, 0.08); w.rotation.z = -Math.sign(x) * 1.1; g.add(w); }); [-0.14, 0.14].forEach(x => g.add(mesh(G.cone, std(0xffe08a), x, 1.42, 0.4, 0.07, 0.22, 0.07))); }
  else if(kind!=='pet_panda')[-0.24, 0.24].forEach(x => g.add(mesh(G.cone, kind === 'pet_dog' ? std(0x8a5a33) : m, x, 1.38, 0.42, 0.13, 0.26, 0.1)));
  [[-0.25, 0.3], [0.25, 0.3], [-0.25, -0.3], [0.25, -0.3]].forEach(([x, z]) => g.add(mesh(G.cyl, m, x, 0.15, z, 0.1, 0.3, 0.1)));
  g.scale.setScalar(0.9);
  return g;
}
export function releaseAvatar(av){
  av.userData.petLabel?.material.map.dispose();
  av.traverse(o=>{
    if(o.geometry && !o.isSprite && !Object.values(GEO).includes(o.geometry))o.geometry.dispose();
    o.material?.dispose();
  });
}
export function animateAvatar(av, t, moving, motion = 1, airborne = false) {
  const u = av.userData; if (!u.armL) return;
  const delta = u.lastPoseTime === undefined ? 1/30 : Math.max(1/240,Math.min(.05,t-u.lastPoseTime));
  u.lastPoseTime = t;
  const target = moving && !airborne ? Math.min(1.2, Math.max(.25, motion)) : 0;
  const stride = u.stride = (u.stride || 0) + (target - (u.stride || 0)) * (1 - Math.exp(-delta * 12));
  const ph = u.gaitPhase = (u.gaitPhase ?? u.phase) + delta * (4.5 + stride * 5.5);
  const sw = Math.sin(ph) * .7 * stride + Math.sin(t * 1.6 + u.phase) * .05 * (1 - Math.min(1,stride));
  u.armL.rotation.set(sw,0,-.035*stride); u.armR.rotation.set(-sw,0,.035*stride);
  u.legL.rotation.x = -sw * .91; u.legR.rotation.x = sw * .91;
  u.body.position.y = (.09 + .024 * Math.cos(ph * 2)) * stride + Math.sin(t*2+u.phase)*.022*(1-Math.min(1,stride));
  u.body.rotation.set(.105*stride,0,.05*Math.sin(ph)*stride);
  u.headG.rotation.x = -.062*stride + Math.sin(ph*2)*.028*stride;
  u.headG.rotation.z = Math.sin(t*.9+u.phase)*.045*(1-Math.min(1,stride))-.035*Math.sin(ph)*stride;
  if(airborne){
    u.body.rotation.x=.12;
    u.legL.rotation.x=-.27; u.legR.rotation.x=-.41;
    u.armL.rotation.x=-.91; u.armR.rotation.x=-.91;
  }
  if(!moving && !airborne && stride<.19){
    if(u.pose===4){u.armL.rotation.set(-1.15,-.48,-.3);u.armR.rotation.set(-1.15,.48,.3);u.headG.rotation.z=.17}
    if(u.pose===5){u.headG.rotation.z=.24;u.armL.rotation.set(-1.3,-.35,-.4);u.body.rotation.z=.08}
    if(u.pose===1)u.armR.rotation.z=2.35+.38*Math.sin(t*7);
    if(u.pose===2){
      u.armL.rotation.z=-2.45;u.armR.rotation.z=2.45;
      u.body.position.y+=.22*Math.abs(Math.sin(t*4));
    }
    if(u.pose===3){
      u.body.rotation.z=.12*Math.sin(t*5);
      u.armL.rotation.z=-1.2+.55*Math.sin(t*5);
      u.armR.rotation.z=1.2+.55*Math.sin(t*5);
      u.legL.rotation.x=.32*Math.sin(t*5);u.legR.rotation.x=-u.legL.rotation.x;
    }
  }
  if(u.longHem){
    // Small steps and a vertical heel lift keep shoes below ankle-length fabric.
    u.legL.rotation.x*=.07;
    u.legR.rotation.x*=.07;
    const lift=.06*Math.sin(ph)*stride;
    u.legL.position.y=1.34+lift; u.legR.position.y=1.34-lift;
  }
  if (u.pet) {
    const beat = ph * 1.2 + 1.7;
    u.pet.position.y = Math.abs(Math.sin(beat)) * .20 * stride + .024 * (1 + Math.sin(t * 2.7));
    u.pet.rotation.x = -.09*Math.cos(beat)*stride;
    u.pet.rotation.z = .06*Math.sin(beat)*stride;
    u.pet.position.z = -1.2 - .42*stride + .10*Math.sin(beat)*stride;
  }
}

// ---------- the world ----------
export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, 1, 0.1, 600);
  const hemi = new THREE.HemisphereLight(lin(0xcfe8ff), lin(0x7a6a4a), 0.6), sun = new THREE.DirectionalLight(0xfff1d8, 1.35);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 160 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  scene.add(hemi, sun, sun.target);
  addSkyFill(THREE, scene);

  const W = { renderer, scene, camera, houses: [], citizens: [], familyFollowers: [], pickables: [], level: null, group: null, player: null, ply: { x: 0, z: 18, ry: Math.PI, vy: 0, y: 0 }, cam: { yaw: Math.PI, pitch: 0.42, dist: 15 }, fx: [], targetId: null, arrow: null, beacon: null, keys: {}, joy: { x: 0, y: 0 }, quality: 'high' };

  function sky(cols) {
    const tex = canvasTex(4, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, cols[0]); gr.addColorStop(0.55, cols[1]); gr.addColorStop(1, cols[2]); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); });
    const m = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false }));
    return m;
  }
  function env(cols) {
    const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene();
    const sk = sky(cols); sk.material.color.setScalar(0.55); es.add(sk); es.add(new THREE.HemisphereLight(0xffffff, 0x6f8f52, 0.6));
    const rt = pm.fromScene(es, 0.04); pm.dispose(); return rt.texture;
  }

  function tree(x, z, s, col) {
    const g = LAND3D.leafyTree(THREE, col, s); g.position.set(x, 0, z); return g;
  }

  const planter = std(0xd78771), footing = std(0xb9aeb0, { roughness: .9 });
  const foliage = std(0x5cb552), stonework = LAND3D.painted(THREE, 0xe6d8c6, { roughness: .9 }), boxes = LAND3D.painted(THREE, 0xffffff);
  const blossoms = [0xffa4cb, 0xffdc83, 0xb8a2ea].map(color=>std(color));
  function makeHouse(unit, i, lv) {
    const G = geos(), a = (i / 20) * Math.PI * 2, x = Math.sin(a) * RING, z = Math.cos(a) * RING;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = a + Math.PI; // door faces plaza
    const hue = (i * 0.137 + { starters: 0.02, movers: 0.08, flyers: 0.6 }[lv.id]) % 1;
    const wallC = new THREE.Color().setHSL(hue, 0.82, 0.77), roofC = new THREE.Color().setHSL((hue + 0.5) % 1, 0.6, 0.55), doorC = new THREE.Color().setHSL((hue + 0.25) % 1, 0.55, 0.5);
    const mats = { wall: std(wallC.getHex()), roof: std(roofC.getHex(), { roughness: 0.5 }), door: std(doorC.getHex()), trim: std(0xfffaf0), frame: LAND3D.painted(THREE, 0xfffaf0), tile: LAND3D.painted(THREE, roofC.getHex(), { roughness: 0.6 }), plank: LAND3D.painted(THREE, doorC.getHex()), win: std(0xffdf9c, { emissive: 0xffc45a, emissiveIntensity: 0.05, roughness: 0.2 }) };
    const w = 7 + (i % 3) * 0.6, h = 5 + (i % 2) * 1.2, d = 6.2;
    g.add(mesh(G.wall, mats.wall, 0, h / 2, 0, w, h, d));
    // clay-tile gable roof with a little attic window, on a stone footing
    const rw = w + 1.4, rd = d + 1.2, rh = 3.5;
    g.add(mesh(LAND3D.tiledRoof(THREE), mats.tile, 0, h - .12, 0, rw, rh, rd),
      mesh(LAND3D.gable(THREE), mats.wall, 0, h - .12, 0, rw, rh, rd),
      mesh(LAND3D.archFrame(THREE), mats.frame, 0, h + 1.05, rd * .44, .95, .85, 1, false),
      mesh(LAND3D.archPane(THREE), mats.win, 0, h + 1.05, rd * .44, .95, .85, 1, false),
      mesh(G.wall, footing, 0, .3, 0, w + .34, .6, d + .34));
    g.add(mesh(G.wall, mats.trim, -w*.23, h+1.58, -d*.17, .68, 2.3, .82),
      mesh(G.wall, mats.roof, -w*.23, h+2.77, -d*.17, .88, .28, 1.02));
    for (const side of [-1, 1]) {
      const px=side*(w/2-.63), pz=d/2+.45;
      g.add(mesh(G.cyl,planter,px,.23,pz,.36,.45,.36,false),
        mesh(G.sphere,foliage,px,.55,pz,.39,.28,.38,false),
        mesh(G.sphere,blossoms[(i+(side+1)/2)%3],px,.79,pz,.19,.12,.19,false));
    }
    g.add(mesh(G.box, mats.trim, 0, h + 0.05, 0, w + 0.3, 0.3, d + 0.3));
    g.add(mesh(LAND3D.archDoor(THREE), mats.plank, 0, .1, d / 2 + .04, 1.5, 1.5, 1), mesh(LAND3D.stoneArch(THREE), stonework, 0, .1, d / 2 + .02, 1.55, 1.52, 1.4, false), mesh(G.sphere, std(0xffd34d, { metalness: 0.7, roughness: 0.3 }), 0.5, 1.4, d / 2 + 0.22, 0.09, 0.09, 0.09, false));
    [[-w * 0.3, h * 0.62], [w * 0.3, h * 0.62], [-w * 0.3, h * 0.25 + 0.6], [w * 0.3, h * 0.25 + 0.6]].forEach(([wx, wy]) => {
      g.add(mesh(LAND3D.archFrame(THREE), mats.frame, wx, wy, d / 2 + 0.02, 1.3, 1.2, 1, false), mesh(LAND3D.archPane(THREE), mats.win, wx, wy, d / 2 + 0.02, 1.3, 1.2, 1, false));
    });
    g.add(mesh(G.box, std(0xe7e2d8), 0, 0.12, d / 2 + 1.2, 2.4, 0.24, 2.2));
    // flower boxes + flag (shown when restored)
    const deco = new THREE.Group(); deco.visible = false; g.add(deco);
    [-w * 0.3, w * 0.3].forEach(fx => { for (const fy of [h * .62 - .72, h * .25 - .12]) deco.add(mesh(LAND3D.flowerBox(THREE), boxes, fx, fy, d / 2 + .42, 1.6, 1.5, 1.4, false)); });
    deco.add(mesh(G.cyl, std(0xffffff), w * 0.42, h + 2.2, 0, 0.06, 3.2, 0.06));
    const flag = mesh(G.box, std(new THREE.Color(lv.accent).getHex()), w * 0.42 + 0.55, h + 3.4, 0, 1.1, 0.7, 0.05); deco.add(flag);
    // emoji sign + label
    const sign = emojiSprite(unit.emoji, 2.4); sign.position.set(0, h + 4.4, 0); g.add(sign);
    const label = labelSprite([`${i + 1}. ${unit.english}`, unit.title], { size: 1 }); label.position.set(0, h + 6.4, 0); g.add(label);
    const starTag = labelSprite(['☆☆☆☆'], { size: 0.8, color: '#e0a100' }); starTag.position.set(0, h + 2.9, d / 2 + 0.6); g.add(starTag);
    const colors = Object.fromEntries(Object.entries(mats).map(([k, m]) => [k, m.color.clone()]));
    const house = { unit, i, g, mats, colors, deco, flag, starTag, h, d, x, z, a, restored: false, stars: -1, hit: { x, z, r: Math.max(w, d) * 0.62 } };
    g.traverse(o => { o.userData.house = house; });
    W.pickables.push(g);
    setGrey(house, 0.42);
    return house;
  }
  function setGrey(house, k) {
    for (const [name, m] of Object.entries(house.mats)) {
      const c = house.colors[name], l = c.r * 0.3 + c.g * 0.59 + c.b * 0.11, grey = new THREE.Color(l * 0.82 + 0.06, l * 0.82 + 0.07, l * 0.82 + 0.09);
      m.color.copy(c).lerp(grey, k);
    }
  }
  function setHouseStars(house, n, animate) {
    if (house.stars === n) return; house.stars = n;
    house.g.remove(house.starTag);
    house.starTag = labelSprite(['★'.repeat(n) + '☆'.repeat(4 - n)], { size: 0.8, color: '#e0a100' });
    house.starTag.position.set(0, house.h + 2.9, house.d / 2 + 0.6); house.g.add(house.starTag);
    house.mats.win.emissiveIntensity = n ? 0.7 : 0.05;
    const restored = n === 4;
    if (restored && !house.restored) {
      house.restored = true; house.deco.visible = true;
      if (animate) { let k = 0.42; const fx = { update(dt) { k = Math.max(0, k - dt * 0.6); setGrey(house, k); return k > 0; } }; W.fx.push(fx); burst(house.x, house.h + 2, house.z); }
      else setGrey(house, 0);
      if (W.level?.id === 'movers') addButterfly(house); if (W.level?.id === 'flyers') addSkyStar(house.i, animate);
    } else if (!restored) setGrey(house, n ? 0.42 - n * 0.09 : 0.42);
  }
  function addButterfly(house) {
    const b = emojiSprite('🦋', 1.4); b.userData = { cx: house.x * 0.92, cz: house.z * 0.92, ph: house.i, y: house.h + 1.5 };
    W.group.add(b); W.fx.push({ update(dt, t) { const u = b.userData; b.position.set(u.cx + Math.sin(t * 0.9 + u.ph) * 3, u.y + Math.sin(t * 2.3 + u.ph) * 0.8, u.cz + Math.cos(t * 0.9 + u.ph) * 3); return true; } });
  }
  function addSkyStar(i, animate) {
    const s = emojiSprite('⭐', animate ? 0.1 : 7); const a = i / 20 * Math.PI * 2; s.position.set(Math.sin(a) * 120, 70 + (i % 4) * 9, Math.cos(a) * 120); s.material.fog = false; W.group.add(s);
    if (animate) { let k = 0; W.fx.push({ update(dt) { k = Math.min(1, k + dt * 0.6); s.scale.setScalar(7 * k); return k < 1; } }); }
  }
  function burst(x, y, z) {
    const n = 90, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), v = [], col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { p.set([x, y, z], i * 3); v.push(new THREE.Vector3((Math.random() - 0.5) * 9, Math.random() * 9 + 4, (Math.random() - 0.5) * 9)); const c = new THREE.Color().setHSL(Math.random(), 0.9, 0.6); col.set([c.r, c.g, c.b], i * 3); }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.45, vertexColors: true, transparent: true })); W.group.add(pts);
    let life = 2.2; W.fx.push({ update(dt) { life -= dt; for (let i = 0; i < n; i++) { v[i].y -= 14 * dt; p[i * 3] += v[i].x * dt; p[i * 3 + 1] += v[i].y * dt; p[i * 3 + 2] += v[i].z * dt; } g.attributes.position.needsUpdate = true; pts.material.opacity = Math.min(1, life); if (life <= 0) { W.group.remove(pts); g.dispose(); } return life > 0; } });
  }

  function owl(lv) {
    const G = geos(), g = new THREE.Group(); g.position.set(0, 0, OWL_Z); g.rotation.y = 0;
    g.add(mesh(G.cyl, std(0xe9dcc8), 0, 0.6, 0, 1.5, 1.2, 1.5));
    const body = std(0x9a6b45), belly = std(0xf2dcb8);
    g.add(mesh(G.sphere, body, 0, 2.6, 0, 1.15, 1.35, 1.0), mesh(G.sphere, belly, 0, 2.4, 0.45, 0.8, 0.95, 0.6), mesh(G.sphere, body, 0, 4.0, 0, 0.95, 0.85, 0.9));
    [-0.38, 0.38].forEach(x => { g.add(mesh(G.sphere, std(0xffffff), x, 4.1, 0.72, 0.32, 0.32, 0.2, false), mesh(G.sphere, std(0x2b2233), x, 4.1, 0.88, 0.15, 0.15, 0.08, false), mesh(G.cone, body, x * 1.5, 4.85, 0, 0.18, 0.5, 0.18)); });
    const beak = mesh(G.cone, std(0xffb43d), 0, 3.82, 0.92, 0.13, 0.32, 0.13, false); beak.rotation.x = Math.PI; g.add(beak);
    [-1, 1].forEach(s => { const w = mesh(G.sphere, std(0x7d5233), 1.05 * s, 2.6, -0.05, 0.3, 0.95, 0.65); w.rotation.z = 0.25 * s; g.add(w); });
    g.add(mesh(G.cyl, std(0x2b2233), 0, 4.85, 0, 0.75, 0.12, 0.75), mesh(G.box, std(0x2b2233), 0, 4.95, 0, 1.25, 0.08, 1.25)); // graduation cap
    const tag = labelSprite(['🦉 Ollie', 'Bấm vào để ôn bài'], { size: 1, border: lv.accent }); tag.position.set(0, 6.4, 0); g.add(tag);
    g.traverse(o => { o.userData.npc = { kind: 'owl' }; }); W.pickables.push(g);
    W.owl = g; return g;
  }

  function makeCitizen(name, idx, lv) {
    const look = { gender: idx % 2 ? 'boy' : 'girl', skin: idx % 6, hair: (idx * 3) % 8, shirt: (idx * 5 + 1) % 8, hat: 'none', pet: 'none' };
    const av = makeAvatar(look, { shadow: idx < 6 });
    const tag = labelSprite([name], { size: 0.75 }); tag.position.y = 4.6; av.add(tag);
    const a = idx / 12 * Math.PI * 2; av.position.set(Math.sin(a) * ROAD, 0, Math.cos(a) * ROAD);
    const c = { av, name, a, speed: (idx % 2 ? 1 : -1) * (0.05 + (idx % 4) * 0.012), pause: 0, idx };
    av.traverse(o => { o.userData.npc = { kind: 'citizen', c }; }); W.pickables.push(av);
    return c;
  }

  // Rocks, shrubs and daisies on the lawns, pastel towers behind the houses, islets in the sky.
  W.towers = [];
  const facade = () => canvasTex(128, 256, (g) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 256); for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const x = 12 + c * 38, y = 14 + r * 41; g.fillStyle = '#fff7e2'; g.beginPath(); g.roundRect(x - 4, y - 4, 34, 36, 13); g.fill(); g.fillStyle = (r * 5 + c * 3) % 4 ? '#ffd776' : '#8fd0ee'; g.beginPath(); g.roundRect(x, y, 26, 28, 10); g.fill(); } });
  function scenery(grp, night) {
    const G = geos(), stone = [], shrub = [], daisy = [], pick = i => { const v = Math.sin(i * 91.7 + 4.1) * 43758.5; return v - Math.floor(v); };
    // keep the ring road, the four paths and the doorsteps clear
    const free = (x, z) => { const r = Math.hypot(x, z); return r > 17 && Math.abs(r - ROAD) > 5 && !(r > 36 && r < 50) && r < 102 && Math.min(Math.abs(x), Math.abs(z)) > 3.4 && Math.hypot(x - 43, z - 96) > 34; };
    for (let i = 0; i < 520; i++) { const a = pick(i) * Math.PI * 2, r = 17 + pick(i + 700) * 84, x = Math.sin(a) * r, z = Math.cos(a) * r; if (!free(x, z)) continue; (i % 9 === 0 ? stone : i % 4 === 0 ? shrub : daisy).push([x, z, i % 9 === 0 ? .4 + pick(i + 50) * .7 : i % 4 === 0 ? 1 + pick(i + 50) * .8 : 1.1 + pick(i + 50) * .7]); }
    // hedges between neighbouring houses
    for (let i = 0; i < 20; i++) { const a = (i + .5) / 20 * Math.PI * 2; for (const s of [-1, 1]) shrub.push([Math.sin(a + s * .03) * (RING - 2.4), Math.cos(a + s * .03) * (RING - 2.4), 1.25]); }
    grp.add(LAND3D.stones(THREE, stone), LAND3D.shrubs(THREE, shrub), LAND3D.daisies(THREE, daisy));
    W.towers = []; const face = facade(), tints = [0xff9eb8, 0x8fb8f7, 0xffd07a, 0xb79cf2, 0x7fd6c2, 0xff9f7a], caps = [0x7c5fd3, 0xff6f91, 0x3fa9d8];
    for (let i = 0; i < 24; i++) {
      const a = (Math.floor(i / 3) + .5) * Math.PI / 4 + (i % 3 - 1) * .13, r = 84 + (i % 3 === 1 ? 7 : 0), x = Math.sin(a) * r, z = Math.cos(a) * r, h = 12 + (i * 7 % 13), t = new THREE.Group();
      if (Math.hypot(x - 43, z - 96) < 36) continue;
      const wall = std(tints[i % 6], { map: face, roughness: .55, emissive: 0xffffff, emissiveMap: face, emissiveIntensity: night ? .4 : .1 }), cap = std(caps[i % 3], { roughness: .4 });
      t.position.set(x, 0, z); t.rotation.y = a + Math.PI;
      if (i % 3 === 1) t.add(mesh(G.cyl, wall, 0, h / 2, 0, 3.6, h, 3.6, false), mesh(G.cyl, std(0xfff6e6), 0, h, 0, 4.3, .7, 4.3, false), mesh(G.sphere, cap, 0, h + .3, 0, 3.7, 3, 3.7, false), mesh(G.sphere, std(0xffd34d, { emissive: 0xffc21a, emissiveIntensity: .5 }), 0, h + 3.8, 0, .55, .55, .55, false));
      else t.add(mesh(G.box, wall, 0, h / 2, 0, 6.6, h, 6, false), mesh(G.wall, std(0xfff6e6), 0, h - .1, 0, 7.1, .5, 6.5, false), mesh(LAND3D.tiledRoof(THREE), LAND3D.painted(THREE, caps[i % 3], { roughness: .6 }), 0, h - .1, 0, 8, 4, 7.2, false), mesh(LAND3D.gable(THREE), std(tints[i % 6]), 0, h - .1, 0, 8, 4, 7.2, false));
      grp.add(t); W.towers.push({ x, z, r: 5.4 });
    }
    grp.add(LAND3D.isletRing(THREE, { radius: 138, height: 40, count: 7, scale: 2.3 }));
  }

  W.build = function (lv, units, state, profileLook) {
    if (W.group) { scene.remove(W.group); W.group.traverse(o => { if (o.geometry && !Object.values(GEO).includes(o.geometry)) o.geometry.dispose(); }); }
    W.level = lv; W.houses = []; W.citizens = []; W.familyFollowers = []; W.pickables = []; W.fx = []; W.targetId = null;
    const grp = new THREE.Group(); W.group = grp; scene.add(grp);
    scene.background = null; W.sky = sky(lv.sky); grp.add(W.sky); scene.fog = new THREE.Fog(lin(lv.fog), 90, 260);
    scene.environment = null; void env;
    const night = lv.id === 'flyers';
    hemi.intensity = night ? 0.55 : 0.6; sun.intensity = night ? 1.1 : 1.45; sun.color.set(night ? 0xffc9a8 : 0xfff1d8); renderer.toneMappingExposure = night ? 1.05 : .95;
    const G = geos();
    const grass = mesh(new THREE.CircleGeometry(260, 64), std(lv.grass, { roughness: 0.95, map: LAND3D.grassMap(THREE, 46) }), 0, 0, 0, 1, 1, 1, false); grass.rotation.x = -Math.PI / 2; grp.add(grass);
    const road = mesh(new THREE.RingGeometry(ROAD - 3.2, ROAD + 3.2, 96), std(lv.path, { roughness: 0.9, map: LAND3D.pavingMap(THREE, 9) }), 0, 0.03, 0, 1, 1, 1, false); road.rotation.x = -Math.PI / 2; grp.add(road);
    const plaza = mesh(new THREE.CircleGeometry(15, 64), std(0xf0dcba, { roughness: 0.85, map: LAND3D.pavingMap(THREE, 4) }), 0, 0.04, 0, 1, 1, 1, false); plaza.rotation.x = -Math.PI / 2; grp.add(plaza);
    const mosaic = mesh(new THREE.RingGeometry(13.6,14.45,96),std(0xf0c9a1),0,.052,0,1,1,1,false);
    mosaic.rotation.x=-Math.PI/2;grp.add(mosaic);
    W.portals = [];
    const gate = portalArch('Wall Hop 3D','Đua cùng gia đình','⚡',0x32c6cc);
    gate.position.set(0,0,32);
    gate.rotation.y=Math.PI;
    gate.traverse(o=>{o.userData.portal='wallhop'});
    grp.add(gate); W.pickables.push(gate); W.portals.push(gate);
    [[-9, 25.5, '#princess-world', 'castle', '👑 Vương quốc công chúa', 'Chạm cửa phép để đi'], [9, 25.5, '#rounds', 'storybook', '📚 Đảo truyện tranh', 'Chạm cửa phép để đọc']].forEach(([x, z, href, kind, t, sub]) => {
      const pa = landmark(kind, t, sub); pa.position.set(x, 0, z); pa.rotation.y = Math.PI + (x < 0 ? -0.5 : 0.5); pa.scale.setScalar(kind === 'castle' ? 0.62 : 0.8); grp.add(pa);
      pa.traverse(o => { o.userData.portal = '../' + href; }); W.pickables.push(pa); W.portals.push(pa);
    });
    for (let k = 0; k < 4; k++) { const p = mesh(G.box, std(lv.path, { roughness: 0.9, map: LAND3D.pavingMap(THREE, .5, 2.6) }), 0, 0.035, 0, 4, 0.02, ROAD - 14, false); const a = k * Math.PI / 2; p.position.set(Math.sin(a) * (ROAD / 2 + 7), 0.035, Math.cos(a) * (ROAD / 2 + 7)); p.rotation.y = a; grp.add(p); }
    // fountain
    const stone = std(0xe8e2d6, { roughness: 0.5 }), water = std(0x6cc6f0, { roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.85 });
    grp.add(mesh(G.cyl, stone, 0, 0.45, 0, 4.2, 0.9, 4.2), mesh(G.cyl, water, 0, 0.82, 0, 3.8, 0.1, 3.8, false), mesh(G.cyl, stone, 0, 1.8, 0, 0.5, 2.6, 0.5), mesh(G.cyl, stone, 0, 3.1, 0, 1.6, 0.3, 1.6), mesh(G.cyl, water, 0, 3.3, 0, 1.4, 0.1, 1.4, false));
    W.drops = new THREE.Group(); for (let k = 0; k < 16; k++) W.drops.add(mesh(G.sphere, water, 0, 0, 0, 0.12, 0.12, 0.12, false)); grp.add(W.drops);
    grp.add(owl(lv));
    // level centrepiece
    if (lv.id === 'movers') { const bal = new THREE.Group(); bal.add(mesh(G.sphere, std(0xff8a4c), 0, 0, 0, 4, 4.6, 4), mesh(G.box, std(0x9a6a43), 0, -6, 0, 2, 1.4, 2)); bal.position.set(-16, 22, -20); grp.add(bal); W.fx.push({ update(dt, t) { bal.position.y = 22 + Math.sin(t * 0.5) * 1.5; return true; } }); }
    if (lv.id === 'flyers') { const r = new THREE.Group(); r.add(mesh(G.cyl, std(0xffffff, { metalness: 0.3, roughness: 0.35 }), 0, 5, 0, 1.3, 8, 1.3), mesh(G.cone, std(0xf25c5c), 0, 10.4, 0, 1.3, 2.8, 1.3)); [0, 1, 2].forEach(k => { const f = mesh(G.box, std(0xf25c5c), Math.sin(k * 2.1) * 1.4, 1.8, Math.cos(k * 2.1) * 1.4, 0.2, 2.6, 1.4); f.rotation.y = k * 2.1; r.add(f); }); r.add(mesh(G.sphere, std(0x6cc6f0, { emissive: 0x6cc6f0, emissiveIntensity: 0.6 }), 0, 7, 1.25, 0.5, 0.5, 0.2, false)); r.position.set(9, 0, -6); grp.add(r); }
    // houses
    units.forEach((u, i) => { const h = makeHouse(u, i, lv); grp.add(h.g); W.houses.push(h); });
    // trees, flowers, lamps
    const leafCols = lv.id === 'starters' ? [0x4fae3f, 0xff9cc2, 0x6fc24a] : lv.id === 'movers' ? [0x5fb03c, 0xf59a35, 0x9fcf46] : [0x4f9f78, 0x8c7ae0, 0x5fbf9a];
    for (let i = 0; i < 20; i++) { const a = (i + 0.5) / 20 * Math.PI * 2; grp.add(tree(Math.sin(a) * (RING + 1), Math.cos(a) * (RING + 1), 1 + (i % 3) * 0.12, leafCols[i % 3])); }
    for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + 0.1, r = RING + 16 + (i % 4) * 6; grp.add(tree(Math.sin(a) * r, Math.cos(a) * r, 1.3 + (i % 3) * 0.25, leafCols[(i + 1) % 3])); }
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.PI / 8; grp.add(tree(Math.sin(a) * 19, Math.cos(a) * 19, 0.8, leafCols[i % 3])); }
    const fl = new THREE.InstancedMesh(new THREE.SphereGeometry(0.24, 8, 6).scale(1, 0.55, 1), std(0xffffff), 420), m4 = new THREE.Matrix4(), fc = new THREE.Color();
    for (let i = 0; i < 420; i++) { let x, z, r; do { x = (Math.random() - 0.5) * 150; z = (Math.random() - 0.5) * 150; r = Math.hypot(x, z); } while (r < 16 || Math.abs(r - ROAD) < 4.5 || Math.abs(r - RING) < 6); m4.makeTranslation(x, 0.25, z); fl.setMatrixAt(i, m4); fl.setColorAt(i, fc.setHSL([0.95, 0.13, 0.75, 0.0, 0.58][i % 5], 0.85, 0.68).convertSRGBToLinear()); }
    grp.add(fl);
    scenery(grp, night);
    const beds = Array.from({ length: 72 }, (_, i) => {
      const angle = Math.PI * 2 * i / 72, radius = 11.7 + (i % 3) * .34;
      return [Math.sin(angle) * radius, Math.cos(angle) * radius];
    });
    grp.add(meadow(THREE, beds, 0));
    for (let i = 0; i < 12; i++) { const a = (i + 0.5) / 12 * Math.PI * 2; const lx = Math.sin(a) * (ROAD - 4.6), lz = Math.cos(a) * (ROAD - 4.6); grp.add(mesh(G.cyl, std(0x4a4458, { metalness: 0.4, roughness: 0.4 }), lx, 2, lz, 0.12, 4, 0.12), mesh(G.sphere, std(0xfff3c4, { emissive: 0xffd27a, emissiveIntensity: night ? 1.6 : 0.3 }), lx, 4.2, lz, 0.45, 0.45, 0.45, false)); }
    if (night) { const n = 500, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, e = Math.random() * 0.9 + 0.15, r = 300; p.set([Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r], i * 3); } g.setAttribute('position', new THREE.BufferAttribute(p, 3)); grp.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 1.4, color: 0xffffff, fog: false }))); }
    // clouds
    for (let i = 0; i < 8; i++) { const c = new THREE.Group(), cm = std(0xffffff, { roughness: 1, emissive: 0xffffff, emissiveIntensity: night ? 0.05 : 0.25 }); [[0, 0, 0, 5], [4, -1, 1, 3.6], [-4, -1, 0, 3.8]].forEach(([a, b, d, r]) => c.add(mesh(G.sphere, cm, a, b, d, r, r * 0.7, r, false))); const a = i / 8 * Math.PI * 2; c.position.set(Math.sin(a) * 110, 48 + (i % 3) * 8, Math.cos(a) * 110); grp.add(c); }
    // citizens
    ['Pat', 'Jill', 'Hoa', 'Nam', 'Vy', 'Bao', 'Ruby', 'Kai', 'Lan', 'Minh', 'Tess', 'Duc'].forEach((n, i) => { const c = makeCitizen(n, i, lv); grp.add(c.av); W.citizens.push(c); });
    W.seasons=seasons(W,{G,mesh,std,sky,sun,hemi,labelSprite});
    if(W.almanac)W.seasons.set(W.almanac);
    W.districts=buildDistricts(W,{G,mesh,std,tree,makeAvatar,animateAvatar,labelSprite});
    // target beacon + arrow
    W.beacon = new THREE.Group(); const ring = mesh(G.torus, std(0xffd34d, { emissive: 0xffc21a, emissiveIntensity: 1.2 }), 0, 0.2, 0, 4.4, 4.4, 1.2, false); ring.rotation.x = Math.PI / 2; W.beacon.add(ring);
    const bigStar = emojiSprite('⭐', 3.2); bigStar.position.y = 0; W.beacon.add(bigStar); W.beacon.userData.star = bigStar; grp.add(W.beacon);
    W.arrow = mesh(G.cone, std(0xffd34d, { emissive: 0xffb400, emissiveIntensity: 0.8 }), 0, 0, 0, 0.45, 1.1, 0.45, false); W.arrow.rotation.x = Math.PI / 2; grp.add(W.arrow);
    // player
    W.setPlayer(profileLook);
    W.ply = { x: 0, z: 19, ry: 0, vy: 0, y: 0 }; W.cam.yaw = 0;
    W.refreshCrew();
    W.refreshStars(state, false);
  };
  W.refreshCrew = function(){
    for(const av of W.familyFollowers){
      W.group.remove(av); W.pickables=W.pickables.filter(item=>item!==av);
      av.userData.nameplate.material.map.dispose();releaseAvatar(av);
    }
    W.familyFollowers=followers().map(([id,name],i)=>{
      const av=makeAvatar(outfit(id),{shadow:false});
      av.scale.setScalar(id==='nana'?.56:id==='sua'?.73:1);
      const tag=labelSprite([name],{size:.78,border:'#e2baff'});tag.position.y=4.65;
      av.add(tag);av.userData.nameplate=tag;
      av.traverse(o=>o.userData.npc={kind:'crew',id});
      av.position.set(W.ply.x+(i%3-1)*3,0,W.ply.z-4);
      av.visible=!W.hop;
      W.group.add(av);W.pickables.push(av);return av;
    });
  };
  W.setPlayer = function (look) {
    if (W.player) { W.group.remove(W.player); releaseAvatar(W.player); }
    W.player = makeAvatar(look); W.group.add(W.player);
  };
  W.refreshStars = function (state, animate) {
    for (const h of W.houses) setHouseStars(h, ['learn', 'listen', 'read', 'speak'].filter(s => state.stars[h.unit.id]?.[s]).length, animate);
  };
  W.setTarget = function (unitId) {
    W.targetId = unitId; const h = W.houses.find(x => x.unit.id === unitId);
    W.beacon.visible = !!h; if (h) { const k = (RING - h.d / 2 - 2.6) / RING; W.beacon.position.set(h.x * k, 0, h.z * k); W.beacon.userData.h = h; }
  };
  W.teleportTo = function (unitId) {
    const h = W.houses.find(x => x.unit.id === unitId); if (!h) return;
    const k = (RING - h.d / 2 - 5) / RING; W.ply.x = h.x * k; W.ply.z = h.z * k; W.ply.ry = Math.atan2(h.x - W.ply.x, h.z - W.ply.z); W.cam.yaw = W.ply.ry;
    burst(W.ply.x, 2, W.ply.z);
  };
  W.toPlaza = function () { W.ply.x = 0; W.ply.z = 19; W.ply.ry = 0; W.cam.yaw = 0; };
  W.nearest = function () {
    if(Math.hypot(W.ply.x,W.ply.z-32)<5)return {kind:'portal',href:'wallhop'};
    const stop=W.districts.nearest();if(stop)return {...stop,mode:"menu"};
    let best = null, bd = 9;
    for (const h of W.houses) { const k = (RING - h.d / 2 - 2.5) / RING, d = Math.hypot(W.ply.x - h.x * k, W.ply.z - h.z * k); if (d < bd) { bd = d; best = { kind: 'house', house: h }; } }
    const od = Math.hypot(W.ply.x, W.ply.z - OWL_Z); if (od < 6.5 && od < bd) { bd = od; best = { kind: 'owl' }; }
    for (const c of W.citizens) { const d = Math.hypot(W.ply.x - c.av.position.x, W.ply.z - c.av.position.z); if (d < 4.5 && d < bd) { bd = d; best = { kind: 'citizen', c }; } }
    return best;
  };
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  W.pick = function (cx, cy) {
    const r = canvas.getBoundingClientRect(); ptr.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera); const hit = ray.intersectObjects(W.pickables, true).find(hit=>{
      for(let m=hit.object;m;m=m.parent)if(!m.visible)return false;
      return true;
    }); if (!hit) return null;
    const u = hit.object.userData; if(u.district)return u.district; if(u.npc?.kind==='crew')return u.npc; if (u.portal) return { kind: 'portal', href: u.portal }; if (u.house) return { kind: 'house', house: u.house }; if (u.npc?.kind === 'owl') return { kind: 'owl' }; if (u.npc?.kind === 'citizen') return { kind: 'citizen', c: u.npc.c }; return null;
  };
  W.cheer = function () { burst(W.ply.x, 3.5, W.ply.z); W.player.userData.cheer = 1.2; };
  W.setQuality = function (q) { W.quality = q; renderer.setPixelRatio(q === 'low' ? 1 : Math.min(window.devicePixelRatio, 1.75)); renderer.shadowMap.enabled = q !== 'low'; sun.castShadow = q !== 'low'; scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => m.needsUpdate = true); }); };

  function collide(nx, nz) {
    for (const h of W.houses) { const dx = nx - h.x, dz = nz - h.z, d = Math.hypot(dx, dz), r = h.hit.r + 0.8; if (d < r) { nx = h.x + dx / d * r; nz = h.z + dz / d * r; } }
    for (const o of W.towers) { const dx = nx - o.x, dz = nz - o.z, d = Math.hypot(dx, dz); if (d && d < o.r) { nx = o.x + dx / d * o.r; nz = o.z + dz / d * o.r; } }
    const fd = Math.hypot(nx, nz); if (fd < 5.2) { nx = nx / fd * 5.2; nz = nz / fd * 5.2; }
    const od = Math.hypot(nx, nz - OWL_Z); if (od < 2.4) { nx = nx / od * 2.4; nz = OWL_Z + (nz - OWL_Z) / od * 2.4; }
    const R = Math.hypot(nx, nz); if (R > 209) { nx *= 209 / R; nz *= 209 / R; }
    if(W.seasons.plot.blocked(nx,nz)&&!W.seasons.plot.blocked(W.ply.x,W.ply.z))return [W.ply.x,W.ply.z];
    return W.districts.collide(nx,nz);
  }

  W.update = function (dt, t) {
    (W.portals || []).forEach(p => { p.userData.swirl.rotation.z -= dt * 1.2; if (p.userData.spin) p.userData.spin.rotation.z += dt; });
    if (!W.player) return;
    if (W.hop) {
      W.hop.update(dt,t,camera);
      sun.position.set(W.ply.x+30,60,W.ply.z+22);
      sun.target.position.set(W.ply.x,W.ply.y,W.ply.z);
      renderer.render(scene,camera);
      return;
    }
    const k = W.keys; let f = 0, s = 0;
    if (k.w || k.arrowup) f += 1; if (k.s || k.arrowdown) f -= 1; if (k.d || k.arrowright) s += 1; if (k.a || k.arrowleft) s -= 1;
    f += -W.joy.y; s += W.joy.x;
    const mag = Math.min(1, Math.hypot(f, s)), moving = mag > 0.08 && !W.frozen;
    if (moving) {
      const yaw = W.cam.yaw, dirX = Math.sin(yaw) * f - Math.cos(yaw) * s, dirZ = Math.cos(yaw) * f + Math.sin(yaw) * s;
      const len = Math.hypot(dirX, dirZ) || 1, sp = 11 * mag * W.seasons.speed();
      [W.ply.x, W.ply.z] = collide(W.ply.x + dirX / len * sp * dt, W.ply.z + dirZ / len * sp * dt);
      const want = Math.atan2(dirX, dirZ); let dr = want - W.ply.ry; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); W.ply.ry += dr * Math.min(1, dt * 12);
    }
    W.ply.vy -= 30 * dt; W.ply.y = Math.max(0, W.ply.y + W.ply.vy * dt); if (W.ply.y === 0) W.ply.vy = 0;
    W.player.position.set(W.ply.x, W.ply.y, W.ply.z); W.player.rotation.y = W.ply.ry;
    animateAvatar(W.player,t,moving,mag,W.ply.y>.05);
    const outer=Math.hypot(W.ply.x,W.ply.z)>86;
    W.familyFollowers.forEach((sticker, i) => {
      sticker.userData.nameplate.visible=!outer;
      const side = [0.55,1,-1,-.55,1.12,-1.12][i], back = [5.2,2,2,5.2,6,6][i], yaw = W.ply.ry;
      const tx = W.ply.x - Math.sin(yaw) * back + Math.cos(yaw) * side * 2.7;
      const tz = W.ply.z - Math.cos(yaw) * back - Math.sin(yaw) * side * 2.7;
      sticker.position.x += (tx - sticker.position.x) * Math.min(1, dt * 4.2);
      sticker.position.z += (tz - sticker.position.z) * Math.min(1, dt * 4.2);
      const distance = Math.hypot(tx-sticker.position.x,tz-sticker.position.z);
      const walking = distance>.12;
      const targetTurn = walking ? Math.atan2(tx-sticker.position.x,tz-sticker.position.z) : yaw;
      const turn = targetTurn - sticker.rotation.y;
      sticker.rotation.y += Math.atan2(Math.sin(turn),Math.cos(turn)) * (1-Math.exp(-dt*9));
      animateAvatar(sticker,t,walking,Math.min(1,distance/1.7));
    });
    if (W.player.userData.cheer > 0) { W.player.userData.cheer -= dt; W.player.userData.armL.rotation.x = W.player.userData.armR.rotation.x = Math.PI * 0.9; W.player.userData.armL.rotation.z = -0.3; W.player.userData.armR.rotation.z = 0.3; }
    // camera
    if(outer!==W.outer){W.outer=outer;document.body.classList.toggle('outside',outer)}
    const c = W.cam, viewDist = c.dist * (outer ? Math.max(1.25,Math.min(3.1,1.45/camera.aspect)) : Math.max(1, Math.min(2, .9 / camera.aspect)));
    const cx = W.ply.x - Math.sin(c.yaw) * viewDist * Math.cos(c.pitch), cz = W.ply.z - Math.cos(c.yaw) * viewDist * Math.cos(c.pitch), cy = W.ply.y + 2.5 + viewDist * Math.sin(c.pitch);
    camera.position.lerp(new THREE.Vector3(cx, cy, cz), Math.min(1, dt * 8)); camera.lookAt(W.ply.x, W.ply.y + (Math.hypot(W.ply.x,W.ply.z)>151?8.8:W.districts.riding?8.4:outer?6.6:2.6), W.ply.z);
    sun.position.set(W.ply.x + 30, 60, W.ply.z + 22); sun.target.position.set(W.ply.x, 0, W.ply.z);
    // fountain drops
    W.drops.children.forEach((d, i) => { const p = (t * 0.9 + i / 16) % 1, a = i / 16 * Math.PI * 2, r = 0.4 + p * 2.6; d.position.set(Math.cos(a) * r, 3.4 + Math.sin(p * Math.PI) * 1.4 - p * 2.4, Math.sin(a) * r); });
    // citizens stroll around the ring road
    W.citizens.forEach(c => {
      const near = Math.hypot(W.ply.x - c.av.position.x, W.ply.z - c.av.position.z) < 5;
      if (!near) c.a += c.speed * dt;
      const x = Math.sin(c.a) * (ROAD + (c.idx % 2 ? 1.6 : -1.6)), z = Math.cos(c.a) * (ROAD + (c.idx % 2 ? 1.6 : -1.6));
      c.av.position.set(x, 0, z); c.av.rotation.y = near ? Math.atan2(W.ply.x - x, W.ply.z - z) : c.a + (c.speed > 0 ? Math.PI / 2 : -Math.PI / 2);
      animateAvatar(c.av, t, !near);
    });
    W.districts.update(t);W.seasons.update(dt,t,moving);
    // beacon + arrow
    if (W.beacon.visible) {
      W.beacon.children[0].rotation.z = t; W.beacon.userData.star.position.y = 5 + Math.sin(t * 3) * 0.5;
      const dx = W.beacon.position.x - W.ply.x, dz = W.beacon.position.z - W.ply.z, d = Math.hypot(dx, dz);
      W.arrow.visible = d > 7 && Math.hypot(W.ply.x,W.ply.z)<86; W.arrow.position.set(W.ply.x + dx / d * 2.4, W.ply.y + 5.6 + Math.sin(t * 4) * 0.15, W.ply.z + dz / d * 2.4); W.arrow.lookAt(W.beacon.position.x, W.ply.y + 5.6, W.beacon.position.z); W.arrow.rotateX(Math.PI / 2);
    } else W.arrow.visible = false;
    W.houses.forEach(h => { if (h.restored) h.flag.rotation.y = Math.sin(t * 3 + h.i) * 0.3; });
    W.fx = W.fx.filter(fx => fx.update(dt, t) !== false);
    renderer.render(scene, camera);
  };
  W.jump = function () { if(W.hop) return W.hop.jump(); if (W.ply.y === 0) W.ply.vy = 12; };
  W.resize = function () { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  return W;
}

// Shared with the princess world 3D view.
export { roundedBox, geos, lin, std, mesh, canvasTex, emojiSprite, faceTex };
