import {addKingdomScenery} from './kingdom-scenery-3d.js';
import {addSkyFill, meadow} from './scene-finish.js?v=land1';
import * as LAND3D from './landscape-3d.js?v=land1';
// 3D view of Bông's princess world (#princess-world).
// princess-world.js keeps all game rules, movement and saving; this file only draws
// the same tile map (37 × 37) in Three.js and answers "what did the child tap?".
// Tile (x, y) → world (x * S, 0, y * S). The camera looks from +x/+y like the old
// isometric map, so the arrow keys still move the princess the same way on screen.
import { worldSize, worldSpawn, worldWater } from './world-map.js?v=world-expansion-20261201-r1';
import { worldIcon } from './world-icons.js?v=world-expansion-20261201-r1';

const S = 2;
let threeLoading = null;
export function loadThree() {
  if (window.THREE) return Promise.resolve();
  if (!threeLoading) threeLoading = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = new URL('city/three.min.js', document.baseURI).href;
    s.onload = resolve; s.onerror = () => { threeLoading = null; reject(new Error('three.js')); };
    document.head.appendChild(s);
  });
  return threeLoading;
}
export function canUse3D() {
  try {
    if (/[?&]flat=1/.test(location.search) || localStorage.getItem('bong-world-3d') === 'off') return false;
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

const SKY = { city: 0xbfe3ff, country: 0xc9ecff, forest: 0xbfe6d6, zoo: 0xd5efff, park: 0xd8ecff, fashion: 0xffe1f0, beach: 0xa9e2f5 };
// Richer colours than the flat map: 3D lighting needs more saturation to look sunny.
const LAND = {
  city: { ground: ['#8ed070', '#84c866'], road: ['#efe3d3', '#e7dac8'] },
  country: { ground: ['#a4d666', '#99ce5c'], road: ['#ead2a4', '#e2c896'] },
  forest: { ground: ['#6fb866', '#66ae5e'], road: ['#d9c194', '#d0b788'] },
  zoo: { ground: ['#acd268', '#a1c95f'], road: ['#ead8b4', '#e2cfa8'] },
  park: { ground: ['#7fce8a', '#75c580'], road: ['#f6d2de', '#efc6d4'] },
  fashion: { ground: ['#9bd884', '#90d07a'], road: ['#ffd9e8', '#f8cddf'] },
  beach: { ground: ['#f4e2b6', '#efdaa9'], road: ['#fff0d2', '#f8e6c2'] },
};
// Each street gets four different house colours so the town looks alive.
const WALLS = ['#f7c6d9', '#bfe0f7', '#fde3a7', '#c9efd3'], ROOFS = ['#b07cc0', '#5f95d6', '#e2905a', '#5aa878'];
const ANIMAL = { lions: '🦁', giraffes: '🦒', penguins: '🐧', tide_pools: '🦀' };
const hex = c => typeof c === 'string' ? parseInt(c.replace('#', ''), 16) : c;
const shade = (c, k) => { const n = hex(c); const f = v => Math.max(0, Math.min(255, Math.round(v * k))); return (f(n >> 16 & 255) << 16) | (f(n >> 8 & 255) << 8) | f(n & 255); };

export async function createWorld3D(host, after = null) {
  await loadThree();
  const C = await import('./city/city-world.js?v=land1');
  const T = window.THREE, { std, lin, mesh, geos, roundedBox, labelSprite, emojiSprite, canvasTex } = C;
  const G = geos();

  const canvas = document.createElement('canvas');
  canvas.className = 'world-3d-canvas'; canvas.setAttribute('aria-hidden', 'true');
  host.insertBefore(canvas, after ? after.nextSibling : null);
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(38, 1, 0.5, 700);
  const hemi = new T.HemisphereLight(lin(0xffffff), lin(0xb7d6a8), 0.42); scene.add(hemi);
  const sun = new T.DirectionalLight(lin(0xfff0da), 1.16);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -44, right: 44, top: 44, bottom: -44, near: 1, far: 220 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  addSkyFill(T, scene, .27);

  let world = null, sig = '', biomeId = '', player = null, playerSig = '', followers = new Map(), pathDots = [], ring = null;
  const hitMeshes = [], spinners = [], bobbers = [], doorPads = new Map(), flutter = [], clouds = [], portals = [];
  const cam = { x: worldSpawn.x * S, z: worldSpawn.y * S, dist: 30, pitch: 0.82, yaw: Math.PI / 4 };
  let W = 1, H = 1, overview = false, low = false;

  // ---------- small builders ----------
  const box = (w, h, d, c, x, y, z, o) => mesh(G.box, std(c, o), x, y, z, w, h, d);
  function iconSprite(id, size) {
    const tex = canvasTex(256, 256, () => {});
    const img = new Image();
    img.onload = () => { const g = tex.image.getContext('2d'); g.clearRect(0, 0, 256, 256); g.drawImage(img, 8, 8, 240, 240); tex.needsUpdate = true; };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(worldIcon(id));
    const s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
    s.scale.set(size, size, 1); return s;
  }
  function tree(x, z, kind = 'round', scale = 1) {
    const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(scale);
    if (kind === 'palm') {
      for (let i = 0; i < 5; i++) { const seg = mesh(G.cyl, std(0x9a785b), Math.sin(i * 0.35) * 0.3 * i * 0.3, 0.6 + i * 1.05, 0, 0.26 - i * 0.02, 1.05, 0.26 - i * 0.02); g.add(seg); }
      for (let i = 0; i < 6; i++) { const leaf = mesh(G.sphere, std(i % 2 ? 0x64ae76 : 0x79bf85), 0, 5.6, 0, 1.9, 0.18, 0.55); leaf.rotation.y = i * Math.PI / 3; leaf.rotation.z = -0.35; leaf.position.x = Math.cos(i * Math.PI / 3) * 1.1; leaf.position.z = -Math.sin(i * Math.PI / 3) * 1.1; g.add(leaf); }
      return g;
    }
    g.add(LAND3D.leafyTree(T, kind === 'pine' ? 0x3f9a5c : [0x58b548, 0x6cc552, 0x49a64c][Math.abs(Math.round(x * 3 + z)) % 3], .92, kind));
    return g;
  }
  function buddy(colour, kind) {
    const g = new T.Group(), c = hex(colour), body = std(c, { roughness: 0.7 }), light = std(shade(c, 1.18));
    const inner = new T.Group(); g.add(inner);
    inner.add(mesh(G.sphere, body, 0, 0.75, 0, 0.62, 0.7, 0.55), mesh(G.sphere, light, 0, 0.7, 0.32, 0.38, 0.45, 0.25, false));
    inner.add(mesh(G.sphere, body, 0, 1.75, 0, 0.62, 0.56, 0.56));
    const eye = std(0x2b2233); [-0.22, 0.22].forEach(x => inner.add(mesh(G.sphere, eye, x, 1.8, 0.5, 0.08, 0.1, 0.05, false)));
    for(const side of [-1,1]){
      inner.add(mesh(G.sphere,std(0xffffff),side*.24,1.835,.545,.026,.032,.022,false),
        mesh(G.sphere,std(0xf9adb8),side*.34,1.66,.455,.1,.058,.044,false),
        mesh(G.sphere,body,side*.31,.19,.36,.24,.19,.3,false),
        mesh(G.sphere,light,side*.52,.75,.15,.16,.27,.18,false));
    }
    inner.add(mesh(G.sphere, std(0xff8aa5), 0, 1.62, 0.54, 0.07, 0.05, 0.04, false));
    if (kind === 'bunny') [-0.25, 0.25].forEach(x => { const e = mesh(G.sphere, body, x, 2.55, -0.05, 0.14, 0.55, 0.12); e.rotation.z = x * 0.5; inner.add(e); });
    else if (kind === 'cat') [-0.32, 0.32].forEach(x => { const e = mesh(G.cone, body, x, 2.3, 0, 0.2, 0.42, 0.16); e.rotation.z = -x * 0.6; inner.add(e); });
    else if (kind === 'otter') [-0.38, 0.38].forEach(x => inner.add(mesh(G.sphere, body, x, 2.2, 0, 0.16, 0.14, 0.1)));
    else if (kind === 'fairy') { [-1, 1].forEach(sd => { const w = mesh(G.sphere, std(0xffffff, { transparent: true, opacity: 0.55, roughness: 0.2 }), sd * 0.6, 1.2, -0.35, 0.55, 0.75, 0.06, false); w.rotation.z = sd * 0.5; inner.add(w); }); inner.add(mesh(G.sphere, std(0xffe58a, { emissive: 0xffd34d, emissiveIntensity: 0.6 }), 0, 2.55, 0, 0.12, 0.12, 0.12, false)); }
    g.userData.inner = inner; g.userData.phase = Math.random() * 6;
    return g;
  }

  // ---------- buildings ----------
  function house(r, colour, roof, out) {
    const cx = (r.x + (r.w - 1) / 2) * S, cz = (r.y + (r.h - 1) / 2) * S, Wd = r.w * S - 0.8, D = r.h * S - 0.8;
    const g = new T.Group(); g.position.set(cx, 0, cz); out.add(g);
    const wall = std(colour), frame = LAND3D.painted(T, 0xfffaf0), glass = std(0xffdf9a, { emissive: 0xffb84a, emissiveIntensity: .45, roughness: .25 }), fz = D / 2, rw = Wd + 1.3, rd = D + 1.1;
    g.add(box(Wd + 0.8, 0.25, D + 0.8, 0xf7eee9, 0, 0.12, 0), mesh(roundedBox(Wd + .3, .7, D + .3, .14), std(0xb9aeb0, { roughness: .9 }), 0, .5, 0));
    g.add(mesh(roundedBox(Wd, 4.0, D, 0.28), wall, 0, 2.25, 0));
    // clay-tile gable roof, attic window and chimney
    g.add(mesh(LAND3D.tiledRoof(T), LAND3D.painted(T, roof, { roughness: .6 }), 0, 4.05, 0, rw, 3.1, rd), mesh(LAND3D.gable(T), wall, 0, 4.05, 0, rw, 3.1, rd));
    g.add(mesh(LAND3D.archFrame(T), frame, 0, 5.05, rd * .44, .85, .75, 1, false), mesh(LAND3D.archPane(T), glass, 0, 5.05, rd * .44, .85, .75, 1, false));
    g.add(box(.7, 1.9, .7, colour, -Wd * .24, 6.1, -D * .15), box(.95, .28, .95, 0xfffaf0, -Wd * .24, 7.1, -D * .15));
    g.add(mesh(LAND3D.archDoor(T), LAND3D.painted(T, 0x9a6238), 0, .25, fz, 1.35, 1.35, 1), mesh(LAND3D.stoneArch(T), LAND3D.painted(T, 0xe6d8c6, { roughness: .9 }), 0, .25, fz, 1.4, 1.38, 1.3, false));
    g.add(mesh(G.sphere, std(0xffd34d, { metalness: 0.5 }), 0.42, 1.35, fz + 0.2, 0.09, 0.09, 0.09, false));
    [-2.25, 2.25].forEach(x => g.add(mesh(LAND3D.archFrame(T), frame, x, 2.65, fz, 1.2, 1.15, 1, false), mesh(LAND3D.archPane(T), glass, x, 2.65, fz, 1.2, 1.15, 1, false), mesh(LAND3D.flowerBox(T), LAND3D.painted(T, 0xffffff), x, 1.8, fz + .38, 1.5, 1.4, 1.3, false)));
    // striped awning over the door
    for (let i = 0; i < 5; i++) { const a = box(0.52, 0.12, 1.0, i % 2 ? 0xffffff : roof, -1.04 + i * 0.52, 3.15, fz + 0.5); a.rotation.x = 0.35; g.add(a); }
    return g;
  }
  function stall(r, colour, roof, out) {
    const cx = (r.x + (r.w - 1) / 2) * S, cz = (r.y + (r.h - 1) / 2) * S, g = new T.Group(); g.position.set(cx, 0, cz); out.add(g);
    g.add(box(7.4, 0.2, 5.4, 0xf3e6cf, 0, 0.1, 0));
    g.add(mesh(roundedBox(5.2, 1.4, 1.6, 0.15), std(colour), 0, 0.9, 0.9));
    [[-2.5, -1.2], [2.5, -1.2], [-2.5, 1.6], [2.5, 1.6]].forEach(([x, z]) => g.add(mesh(G.cyl, std(0xb9a2d8), x, 1.8, z, 0.1, 3.4, 0.1)));
    for (let i = 0; i < 8; i++) g.add(box(0.72, 0.18, 3.6, i % 2 ? 0xffffff : roof, -2.52 + i * 0.72, 3.55, 0.2));
    const goods = r.id === 'icecream' ? [0xffb3c8, 0xfff2b0, 0xa8e0ff, 0xc9f2c2] : [0xff8a7a, 0xffd36a, 0x8fd18a, 0xc49bff];
    goods.forEach((c, i) => g.add(mesh(G.sphere, std(c), -1.8 + i * 1.2, 1.85, 0.9, 0.32, 0.3, 0.32)));
    return g;
  }
  function gateArch(x, z, colour, label, open, out, wide = 2.3) {
    const g = new T.Group(); g.position.set(x, 0, z); out.add(g);
    const c = open ? colour : 0xa9b0b7, top = open ? shade(colour, 1.12) : 0xa1aab2;
    [-wide, wide].forEach(dx => { g.add(mesh(roundedBox(0.7, 4.4, 0.9, 0.12), std(c), dx, 2.2, 0)); g.add(mesh(G.sphere, std(0xffd76a, { emissive: 0xffc94d, emissiveIntensity: open ? 0.5 : 0 }), dx, 4.7, 0, 0.32, 0.32, 0.32)); });
    g.add(mesh(roundedBox(wide * 2 + 1.4, 0.8, 1.1, 0.2), std(top), 0, 4.6, 0));
    if (!open) for (let i = -3; i <= 3; i++) g.add(box(0.12, 3.6, 0.12, 0x8c959c, i * wide / 3.6, 1.8, 0));
    if (label) { const s = labelSprite(open ? [label, 'Cổng đang mở ✦'] : [label, '🔒 Xong chặng để mở'], { size: 0.9, border: open ? '#c4a5d7' : '#c3c9ce' }); s.position.set(0, 6.4, 0); g.add(s); }
    return g;
  }
  function special(r, b, out) {
    const cx = (r.x + (r.w - 1) / 2) * S, cz = (r.y + (r.h - 1) / 2) * S;
    if (/_gate$/.test(r.id)) { const g = gateArch(cx, cz + 1, hex(b.roof), null, true, out, 2.8); g.add(box(1.8, 2.2, 1.6, b.wall, -4.6, 1.1, 0.3), box(2.2, 0.3, 2.0, b.roof, -4.6, 2.35, 0.3)); return g; }
    const g = new T.Group(); g.position.set(cx, 0, cz); out.add(g);
    if (r.id === 'wheel') {
      [-1, 1].forEach(sd => { const leg = box(0.3, 7.6, 0.3, 0xaa95c2, sd * 1.3, 3.6, 0); leg.rotation.z = sd * 0.18; g.add(leg); });
      const wheel = new T.Group(); wheel.position.set(0, 7.2, 0); g.add(wheel);
      wheel.add(mesh(G.torus, std(0xb29acd, { metalness: 0.3 }), 0, 0, 0, 4.2, 4.2, 1.4));
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const sp = box(0.1, 4.2, 0.1, 0xb29acd, Math.cos(a) * 2.1, Math.sin(a) * 2.1, 0); sp.rotation.z = a - Math.PI / 2; wheel.add(sp); const cab = box(0.9, 0.8, 0.9, [0xedb7cb, 0xa6cbd0, 0xefd397][i % 3], Math.cos(a) * 4.2, Math.sin(a) * 4.2 - 0.5, 0); cab.userData.cabin = true; wheel.add(cab); }
      spinners.push(wheel); return g;
    }
    if (r.id === 'lighthouse') {
      for (let i = 0; i < 5; i++) g.add(mesh(G.cyl, std(i % 2 ? 0xe98fa5 : 0xfff1d5), 0, 0.9 + i * 1.6, 0, 1.25 - i * 0.12, 1.6, 1.25 - i * 0.12));
      g.add(mesh(G.cyl, std(0xfff4b0, { emissive: 0xffe07a, emissiveIntensity: 0.9 }), 0, 9.0, 0, 0.75, 1.0, 0.75), mesh(G.cone, std(0x6faab8), 0, 10.1, 0, 0.95, 1.2, 0.95));
      return g;
    }
    if (r.id === 'treehouse') {
      g.add(mesh(G.cyl, std(0x8a6446), 0, 2.5, 0, 0.7, 5, 0.7), box(6.4, 0.3, 4.6, 0xbb996f, 0, 4.2, 0));
      g.add(mesh(roundedBox(4.4, 2.6, 3.2, 0.2), std(0xc5d2aa), 0, 5.6, 0), mesh(G.roof, std(0x7ca18a), 0, 7.6, 0, 3.6, 1.6, 2.7));
      g.add(mesh(G.sphere, std(0x6fbf73), -2.8, 7.2, -1.5, 2.0, 1.6, 2.0), mesh(G.sphere, std(0x5fb06a), 2.6, 6.8, -1.6, 1.7, 1.4, 1.7));
      for (let i = 0; i < 6; i++) g.add(box(1.0, 0.1, 0.25, 0xb18e68, 1.8, 0.6 + i * 0.62, 2.6));
      return g;
    }
    if (ANIMAL[r.id]) {
      g.add(box(7.6, 0.18, 5.6, r.id === 'lions' || r.id === 'giraffes' ? 0xd9cf9a : 0xcfe6d0, 0, 0.09, 0));
      if (r.id === 'penguins' || r.id === 'tide_pools') g.add(mesh(G.cyl, std(0x6cc3d8, { roughness: 0.15, metalness: 0.1 }), 0, 0.22, -0.2, 2.6, 0.12, 1.8));
      for (let i = 0; i <= 8; i++) [[-3.7 + i * 0.925, 2.7], [-3.7 + i * 0.925, -2.7]].forEach(([x, z]) => g.add(mesh(G.cyl, std(0xab977b), x, 0.6, z, 0.08, 1.2, 0.08)));
      for (let i = 0; i <= 6; i++) [-3.7, 3.7].forEach(x => g.add(mesh(G.cyl, std(0xab977b), x, 0.6, -2.7 + i * 0.9, 0.08, 1.2, 0.08)));
      g.add(box(7.4, 0.1, 0.1, 0xaa9379, 0, 1.0, 2.7), box(7.4, 0.1, 0.1, 0xaa9379, 0, 1.0, -2.7));
      g.add(tree(-2.6, -1.6, 'round', 0.6), mesh(G.sphere, std(0xb9b0a2), 2.4, 0.3, -1.4, 0.8, 0.5, 0.7));
      const a = emojiSprite(ANIMAL[r.id], 3.0); a.position.set(0.6, 1.9, 0.2); g.add(a); bobbers.push(a);
      return g;
    }
    if (r.id === 'playground') {
      g.add(box(7.4, 0.15, 5.4, 0xd2e6d9, 0, 0.08, 0));
      [-2.4, 0.2].forEach(x => { const l = box(0.18, 3.4, 0.18, 0xa491c6, x, 1.7, -0.6); g.add(l); });
      g.add(box(2.9, 0.2, 0.2, 0xad97cf, -1.1, 3.4, -0.6));
      [-1.8, -0.5].forEach(x => { g.add(box(0.04, 2.0, 0.04, 0x8a7a6a, x, 2.4, -0.6), box(0.7, 0.1, 0.4, 0xedb2c4, x, 1.35, -0.6)); });
      g.add(box(1.4, 2.4, 1.4, 0xffc85a, 2.4, 1.2, -0.8)); const slide = box(1.0, 0.15, 3.6, 0x8fc5cf, 2.4, 1.2, 1.4); slide.rotation.x = 0.6; g.add(slide);
      return g;
    }
    if (r.id === 'farm') {
      g.add(box(7.6, 0.2, 5.6, 0x9b7a55, 0, 0.1, 0));
      for (let row = 0; row < 4; row++) for (let col = 0; col < 6; col++) { const x = -3 + col * 1.2, z = -2 + row * 1.35; g.add(box(0.9, 0.2, 0.9, 0x7d5f40, x, 0.25, z), mesh(G.sphere, std([0x8fd18a, 0xff8a5a, 0x6fbf73][(row + col) % 3]), x, 0.6, z, 0.32, 0.3, 0.32)); }
      g.add(emojiSprite('🥕', 1.6)); g.children[g.children.length - 1].position.set(0, 2.2, 0);
      return g;
    }
    if (r.id === 'picnic') {
      g.add(box(4.2, 0.08, 3.0, 0xf6b5c8, 0, 0.06, 0.6)); for (let i = 0; i < 4; i++) g.add(box(4.2, 0.09, 0.3, 0xffffff, 0, 0.07, -0.6 + i * 0.75));
      g.add(box(0.9, 0.6, 0.6, 0xc99a5b, 0.8, 0.4, 0.6), tree(-2.6, -1.6, 'round', 0.9), tree(2.8, -1.8, 'round', 0.75));
      return g;
    }
    if (r.id === 'river') {
      g.add(box(7.6, 0.12, 2.6, 0x6cc3d8, 0, 0.07, 0, { roughness: 0.2 }));
      const bridge = mesh(roundedBox(2.4, 0.4, 6.4, 0.15), std(0xc49a6c), 0, 0.6, 0); bridge.rotation.x = 0; g.add(bridge);
      [-1.2, 1.2].forEach(x => g.add(box(0.15, 0.8, 6.2, 0xa57c55, x, 1.1, 0)));
      return g;
    }
    return null;
  }
  function lot(r, status, out) {
    const cx = (r.x + (r.w - 1) / 2) * S, cz = (r.y + (r.h - 1) / 2) * S, Wd = r.w * S - 0.8, D = r.h * S - 0.8;
    const g = new T.Group(); g.position.set(cx, 0, cz); out.add(g);
    const open = status === 'available';
    g.add(box(Wd + .7,.2,D + .7,open ? 0xeacfac : 0xdcd2df,0,.09,0),
      box(Wd + .36,.12,D + .36,0xfff0d6,0,.22,0));
    for(const side of [-1,1]) {
      const x=side*(Wd/2-.67),z=D/2-.78;
      g.add(box(.86,.37,.63,0xc194ab,x,.46,z),
        mesh(G.sphere,std(side < 0 ? 0xf4a6ba : 0x92cda6),x,.74,z,.42,.3,.34,false));
    }
    const wireBox = new T.BoxGeometry(Wd, 4, D);
    const edges = new T.LineSegments(new T.EdgesGeometry(wireBox), new T.LineBasicMaterial({ color: lin(open ? 0x6f9fe0 : 0xa7b2bd), transparent: true, opacity: 0.31 }));
    wireBox.dispose();
    edges.position.y = 2.15; g.add(edges);
    const rf = new T.LineSegments(new T.EdgesGeometry(G.roof), new T.LineBasicMaterial({ color: lin(open ? 0x6f9fe0 : 0xa7b2bd) }));
    rf.position.y = 5.4; rf.scale.set((Wd + 1) / Math.SQRT2, 2.5, (D + 1) / Math.SQRT2); g.add(rf);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(box(0.25, 1.2, 0.25, 0xffb347, sx * (Wd / 2 + 0.2), 0.6, sz * (D / 2 + 0.2))));
    [[0, D / 2 + 0.2, Wd + 0.4, 0.06], [0, -D / 2 - 0.2, Wd + 0.4, 0.06]].forEach(([x, z, w, d]) => { g.add(box(w, 0.12, d, 0xffd54a, x, 0.95, z)); g.add(box(w, 0.12, d, 0x3b3b3b, x, 0.75, z)); });
    g.add(box(1.4, 0.7, 1.0, 0xd6a46b, -Wd / 2 + 1.2, 0.5, -D / 2 + 1), box(1.2, 0.5, 0.8, 0xe8c48e, -Wd / 2 + 1.3, 1.1, -D / 2 + 1));
    if (open) {
      const beam = mesh(G.cyl, new T.MeshBasicMaterial({ color: lin(0xffe58a), transparent: true, opacity: 0.12, depthWrite: false }), 0, 3.8, 0, 0.62, 7.5, 0.62, false); g.add(beam);
      const star = emojiSprite('✨', 2.2); star.position.set(0, 7.6, 0); g.add(star); bobbers.push(star);
    } else { const lock = emojiSprite('🔒', 1.4); lock.position.set(0, 3.0, 0); g.add(lock); }
    return g;
  }

  // ---------- ground ----------
  function ground(b0, rooms, biome, flowers) {
    const b = LAND[biome] || b0;
    const N = worldSize.width, P = 32, roadAt = (x, y) => Math.abs(x - worldSpawn.x) < 2 || rooms.some(r => Math.abs(y - r.door.y) < 1 && x >= Math.min(r.door.x, worldSpawn.x) && x <= Math.max(r.door.x, worldSpawn.x));
    const tex = canvasTex(N * P, N * P, (g) => {
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const water = worldWater(x, y, biome), road = !water && roadAt(x, y);
        g.fillStyle = water ? '#7cc8da' : road ? b.road[(x + y) % 2] : '#' + shade(b.ground[(Math.floor(x / 3) + Math.floor(y / 3)) % 2], biome === 'beach' ? 1 : .9).toString(16).padStart(6, '0');
        g.fillRect(x * P, y * P, P, P);
        if (road) {
          g.strokeStyle = 'rgba(143,108,88,0.15)';
          g.lineWidth = .5; g.strokeRect(x * P + .5, y * P + .5, P - 1, P - 1);
          g.fillStyle = 'rgba(255,255,255,0.21)';
          g.fillRect(x * P + 1, y * P + 1, P - 2, 1);
        }
      }
    });
    // paint grass blades and paving stones over the coloured tiles
    { const g = tex.image.getContext('2d'), grassy = LAND3D.grassMap(T, 100).image, paved = LAND3D.pavingMap(T, 1).image;
      g.globalCompositeOperation = 'multiply';
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { if (worldWater(x, y, biome)) continue; const road = roadAt(x, y), k = 512 / 9; if (road) g.drawImage(paved, (x % 4) * 128, (y % 4) * 128, 128, 128, x * P, y * P, P, P); else if (biome !== 'beach') g.drawImage(grassy, (x % 9) * k, (y % 9) * k, k, k, x * P, y * P, P, P); }
      g.globalCompositeOperation = 'source-over'; }
    tex.needsUpdate = true; tex.magFilter = T.LinearFilter; tex.minFilter = T.LinearMipmapLinearFilter;
    const plane = new T.Mesh(new T.PlaneGeometry(N * S, N * S), new T.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
    plane.rotation.x = -Math.PI / 2; plane.position.set((N - 1) * S / 2, 0, (N - 1) * S / 2); plane.receiveShadow = true; plane.userData.ground = true;
    const outer = new T.Mesh(new T.PlaneGeometry(600, 600), std(shade(hex(b.ground[1]), biome === 'beach' ? 1 : .9), { roughness: 1, map: biome === 'beach' ? null : LAND3D.grassMap(T, 58) }));
    outer.rotation.x = -Math.PI / 2; outer.position.set((N - 1) * S / 2, -0.05, (N - 1) * S / 2); outer.receiveShadow = true; outer.userData.ground = true;
    const g = new T.Group(); g.add(plane, outer);
    if (biome === 'beach') { const sea = new T.Mesh(new T.PlaneGeometry(600, 240), std(0x5fbcd6, { roughness: 0.18, metalness: 0.15 })); sea.rotation.x = -Math.PI / 2; sea.position.set(36, 0.03, 32 * S + 120); g.add(sea); bobbers.push({ sea }); }
    if (biome === 'forest') { [[5, 16], [20, 31]].forEach(([a, z2]) => { const len = (z2 - a + 1) * S, river = new T.Mesh(new T.PlaneGeometry(3 * S, len), std(0x6cc3d8, { roughness: 0.15, metalness: 0.1 })); river.rotation.x = -Math.PI / 2; river.position.set(6 * S, 0.05, (a + z2) / 2 * S); g.add(river); }); const br = mesh(roundedBox(4 * S, 0.4, 3 * S, 0.15), std(0xc49a6c), 6 * S, 0.3, 18 * S); g.add(br); }
    const flowerBeds = flowers.flatMap(([x, y]) => [[x * S, y * S], [x * S + .44, y * S + .35], [x * S - .34, y * S + .26]]);
    g.add(meadow(T, flowerBeds, 0));
    return g;
  }

  function rebuild(snap) {
    if (world) { scene.remove(world); world.traverse(o => { if (o.geometry && !o.isSprite && !Object.values(G).includes(o.geometry)) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.map?.dispose(); m.dispose(); }); } }); }
    hitMeshes.length = 0; spinners.length = 0; bobbers.length = 0; doorPads.clear(); flutter.length = 0; clouds.length = 0; portals.length = 0;
    world = new T.Group(); scene.add(world);
    const b = snap.biomeInfo, biome = snap.biome;
    const skyHex = '#' + (SKY[biome] || 0xbfe3ff).toString(16).padStart(6, '0');
    scene.background?.dispose();
    scene.background = canvasTex(4, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#6fb6ff'); g.addColorStop(0.55, skyHex); g.addColorStop(1, '#fff6e8'); c.fillStyle = g; c.fillRect(0, 0, 4, 256); });
    scene.fog = new T.Fog(lin(SKY[biome] || 0xbfe3ff), 110, 300);
    hemi.groundColor = lin(shade(hex((LAND[biome] || b).ground[0]), 0.8));
    const flowers = [];
    for (let x = 0; x < worldSize.width; x++) for (let y = 0; y < worldSize.height; y++) if ((x * 71 + y * 13) % 83 === 0 && !worldWater(x, y, biome) && Math.abs(x - worldSpawn.x) >= 2) flowers.push([x + 0.2, y + 0.1]);
    world.add(ground(b, snap.rooms.map(x => x.room), biome, flowers));
    addKingdomScenery(T,world,biome,{G,mesh,std,roundedBox});
    snap.rooms.forEach(({ room: r, built, status }, i) => {
      const g = built ? (special(r, b, world) || (r.id === 'barn' ? house(r, 0xd8564b, 0xf4efe6, world) : house(r, i === 0 ? hex(r.colour) : hex(WALLS[i % 4]), i === 0 ? hex(r.roof) : hex(ROOFS[i % 4]), world))) : lot(r, status, world);
      const icon = iconSprite(r.id, built ? 2.2 : 2.0); icon.position.set(0, built ? (r.id === 'wheel' ? 13 : r.id === 'lighthouse' ? 12.4 : 9.4) : 5.2, 0); g.add(icon); if (built) bobbers.push(icon);
      if (built) { const tick = emojiSprite('✅', 0.8); tick.position.set(1.2, icon.position.y + 0.8, 0); g.add(tick); }
      // invisible tap target covering the whole plot (the building site has no walls yet)
      const tap = new T.Mesh(G.box, new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
      tap.scale.set(r.w * S, 6, r.h * S); tap.position.set(0, 3, 0); tap.renderOrder = -1; g.add(tap);
      g.traverse(o => { if (o.isMesh || o.isSprite) o.userData.hit = { room: r }; }); hitMeshes.push(g);
      const pad = mesh(G.cyl, std(0xf5e7b4, { emissive: 0xffd76a, emissiveIntensity: 0 }), r.door.x * S, 0.06, r.door.y * S - 0.4, 1.0, 0.06, 0.45, false);
      pad.userData.hit = { room: r }; world.add(pad); doorPads.set(r.id, pad);
    });
    const trees = biome === 'forest' ? [[3, 3], [9, 4], [15, 4], [24, 4], [31, 4], [3, 10], [9, 19], [29, 19], [32, 27], [3, 34], [13, 33], [25, 33], [32, 34], [1, 20], [35, 12], [35, 22], [12, 1], [26, 1]] : biome === 'beach' ? [[8, 6], [28, 7], [7, 22], [29, 28]] : [[8, 6], [28, 7], [7, 22], [29, 29], [17, 32], [2, 2], [34, 3], [2, 33], [35, 34]];
    trees.forEach(([x, y], i) => world.add(tree(x * S, y * S, biome === 'beach' ? 'palm' : biome === 'forest' && i % 2 ? 'pine' : 'round', 0.9 + (i % 3) * 0.12)));
    // scenery around the map edge so it never looks empty
    for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, rad = 50 + (i % 3) * 7; world.add(tree(36 + Math.cos(a) * rad, 36 + Math.sin(a) * rad, biome === 'beach' ? 'palm' : i % 2 ? 'pine' : 'round', 1.3)); }
    // plaza at the meeting point, lamps and benches along the main road
    world.add(mesh(G.cyl, std(0xf6e2c0, { roughness: 0.9, map: LAND3D.pavingMap(T, 1.5) }), worldSpawn.x * S, 0.04, (worldSpawn.y - 1) * S, 4.2, 0.08, 4.2, false));
    [[16, 8], [20, 13], [16, 24], [20, 28]].forEach(([x, y]) => { world.add(mesh(G.cyl, std(0x6f7c86), x * S, 1.6, y * S, 0.1, 3.2, 0.1)); world.add(mesh(G.sphere, std(0xfff4c8, { emissive: 0xffe9a0, emissiveIntensity: 0.5 }), x * S, 3.3, y * S, 0.35, 0.35, 0.35)); });
    [[15.6, 15, 0], [20.4, 21, Math.PI]].forEach(([x, y, r]) => { const bench = new T.Group(); bench.position.set(x * S, 0, y * S); bench.rotation.y = r + Math.PI / 2; bench.add(box(2.2, 0.15, 0.6, 0xc49a6c, 0, 0.6, 0), box(2.2, 0.6, 0.12, 0xc49a6c, 0, 0.95, -0.28), box(0.12, 0.6, 0.5, 0x6f7c86, -0.9, 0.3, 0), box(0.12, 0.6, 0.5, 0x6f7c86, 0.9, 0.3, 0)); world.add(bench); });
    const bushes = [[3, 7], [33, 8], [4, 27], [33, 26], [10, 30], [26, 31], [12, 6], [25, 6]];
    bushes.forEach(([x, y], i) => { if (!worldWater(x, y, biome)) world.add(mesh(G.sphere, std(i % 2 ? 0x6fbf73 : 0x82c97f), x * S, 0.6, y * S, 1.3, 0.9, 1.1)); });
    const fount = new T.Group(); fount.position.set(worldSpawn.x * S, 0, (worldSpawn.y - 1) * S);
    fount.add(mesh(G.cyl, std(0xf7f0fa), 0, 0.3, 0, 1.6, 0.6, 1.6), mesh(G.cyl, std(snap.landscape ? 0x8acbd6 : 0xd9d2c6, { roughness: 0.15 }), 0, 0.62, 0, 1.35, 0.05, 1.35), mesh(G.cyl, std(0xd3c1e2), 0, 1.3, 0, 0.25, 1.6, 0.25));
    if (snap.landscape) fount.add(mesh(G.sphere, std(0x9fdcef, { transparent: true, opacity: 0.75 }), 0, 2.2, 0, 0.45, 0.35, 0.45));
    world.add(fount);
    // soft clouds, grass tufts, butterflies: the world feels alive even before building
    const cloudMat = std(0xffffff, { roughness: 1, emissive: 0xffffff, emissiveIntensity: 0.25 });
    for (let i = 0; i < 9; i++) { const c = new T.Group(), a = i / 9 * Math.PI * 2, r = 30 + (i % 3) * 18; c.position.set(36 + Math.cos(a) * r, 26 + (i % 4) * 3, 36 + Math.sin(a) * r);
      [[0, 0, 0, 3], [2.6, -0.4, 0.4, 2.3], [-2.6, -0.5, -0.2, 2.2], [1, 1.2, 0, 2.2]].forEach(([x, y, z, k]) => c.add(mesh(G.sphere, cloudMat, x, y, z, k, k * 0.75, k, false)));
      world.add(c); clouds.push(c); }
    if (biome !== 'beach') {
      const tuftGeo = new T.ConeGeometry(0.16, 0.6, 4), tufts = new T.InstancedMesh(tuftGeo, std(shade(hex(LAND[biome].ground[0]), 0.78)), 420), m4 = new T.Matrix4();
      let n = 0; for (let i = 0; n < 420 && i < 4000; i++) { const rnd = k => { const v = Math.sin(k) * 43758.5453; return v - Math.floor(v); }, x = rnd(i * 12.9898) * 37, y = rnd(i * 78.233 + 1.7) * 37; if (Math.abs(x - worldSpawn.x) < 2.6 || worldWater(Math.round(x), Math.round(y), biome) || snap.rooms.some(({ room: r }) => x > r.x - 1.2 && x < r.x + r.w + 0.2 && y > r.y - 1.2 && y < r.y + r.h + 1.6)) continue; m4.makeRotationY(i); m4.setPosition(x * S, 0.28, y * S); tufts.setMatrixAt(n++, m4); }
      tufts.count = n; tufts.receiveShadow = true; world.add(tufts);
    }
    for (let i = 0; i < 6; i++) { const b = emojiSprite('🦋', 0.9); b.userData.base = { x: 10 + (i * 11) % 50, z: 12 + (i * 17) % 48, r: 2 + i % 3, ph: i * 1.3 }; world.add(b); flutter.push(b); }
    for (const [x, y] of [[4, 14], [31, 6], [33, 30], [6, 31], [27, 33]]) if (!worldWater(x, y, biome)) world.add(mesh(G.sphere, std(0xb9b0a2, { roughness: 0.9 }), x * S, 0.35, y * S, 0.9, 0.55, 0.75));
    // rocks, shrubs and daisies on free lawn, islets drifting far away
    { const rock = [], bush = [], daisy = [], pick = k => { const v = Math.sin(k * 91.7 + 4.1) * 43758.5; return v - Math.floor(v); };
      for (let i = 0; i < 680; i++) { const x = pick(i) * 58 - 11, y = pick(i + 700) * 58 - 11, inside = x > -1 && y > -1 && x < 37 && y < 37;
        if (Math.abs(x - worldSpawn.x) < 3 || Math.hypot(x - worldSpawn.x, y - worldSpawn.y) < 4 || (inside && worldWater(Math.round(x), Math.round(y), biome)) || (biome === 'beach' && y > 30) || snap.rooms.some(({ room: r }) => (x > r.x - 1.6 && x < r.x + r.w + .6 && y > r.y - 1.6 && y < r.y + r.h + 2) || (Math.abs(y - r.door.y) < 1.4 && x > Math.min(r.door.x, worldSpawn.x) && x < Math.max(r.door.x, worldSpawn.x)))) continue;
        if (snap.discoveries.some(d => Math.hypot(d.x - x, d.y - y) < 1.6)) continue;
        (i % 11 === 0 ? rock : i % 5 === 0 ? bush : daisy).push([x * S, y * S, i % 11 === 0 ? .3 + pick(i + 9) * .5 : i % 5 === 0 ? .8 + pick(i + 9) * .6 : .9 + pick(i + 9) * .5]); }
      world.add(LAND3D.stones(T, rock), LAND3D.shrubs(T, bush, biome === 'beach' ? [0x7cc36a, 0xffb3c8] : undefined), LAND3D.daisies(T, daisy), LAND3D.isletRing(T, { radius: 96, height: 14, count: 7, scale: 1.9, x: 36, z: 36 })); }
    // portals that link to the other worlds
    [[13, 18, 'city/', 'city', '🏙️ Thành phố Tiếng Anh', 'Chạm cửa phép để đi'], [23, 18, '#rounds', 'storybook', '📚 Đảo truyện tranh', 'Chạm cửa phép để đọc']].forEach(([x, y, href, kind, t, sub]) => {
      const pa = C.landmark(kind, t, sub); pa.position.set(x * S, 0, y * S); pa.rotation.y = Math.PI / 4; pa.scale.setScalar(kind === 'city' ? 0.6 : 0.7); world.add(pa);
      pa.traverse(o => { if (o.isMesh || o.isSprite) o.userData.hit = { portal: href }; }); hitMeshes.push(pa); portals.push(pa);
    });
    if (snap.landscape) {
      if (biome === 'beach') [[8, 8], [29, 9], [8, 29], [29, 29]].forEach(([x, y]) => world.add(tree(x * S, y * S, 'palm', 0.8)));
      if (biome === 'city' || biome === 'fashion') [[8, 9], [27, 18], [18, 30], [7, 15], [29, 15]].forEach(([x, y]) => { world.add(mesh(G.cyl, std(0x6f7c86), x * S, 1.6, y * S, 0.1, 3.2, 0.1)); world.add(mesh(G.sphere, std(0xfff4c8, { emissive: 0xffe9a0, emissiveIntensity: 0.6 }), x * S, 3.3, y * S, 0.35, 0.35, 0.35)); });
      if (biome === 'country') for (let row = 0; row < 3; row++) for (let col = 0; col < 5; col++) world.add(mesh(G.sphere, std([0xbdd18e, 0xe8bd79, 0xa7c692][(col + row) % 3]), (5 + col * 0.6) * S, 0.35, (21 + row * 0.65) * S, 0.45, 0.35, 0.45));
    }
    for (const gte of snap.gates) { const g = gateArch(gte.x * S, gte.y * S, 0xac95c5, gte.label, gte.open, world); g.traverse(o => { if (o.isMesh || o.isSprite) o.userData.hit = { gate: gte }; }); hitMeshes.push(g); }
    for (const d of snap.discoveries) {
      const g = new T.Group(); g.position.set(d.x * S, 0, d.y * S); world.add(g);
      if (d.kind === 'friend') { const f = buddy(d.colour || 0xdea8c6, d.friendKind || 'bunny'); g.add(f); g.userData.friend = f; const bub = emojiSprite('💬', 1.3); bub.position.set(0.9, 3.2, 0); g.add(bub); bobbers.push(bub); }
      else { g.add(box(1.2, 0.8, 0.85, 0xc98d5a, 0, 0.4, 0), box(1.26, 0.25, 0.9, 0xe8caa6, 0, 0.92, 0), box(0.25, 0.3, 0.05, 0xffd76a, 0, 0.6, 0.45)); const st = emojiSprite('✨', 1.4); st.position.set(0, 2.0, 0); g.add(st); bobbers.push(st); }
      const lab = labelSprite([d.en], { size: 0.7 }); lab.position.set(0, d.kind === 'friend' ? 4.2 : 3.0, 0); g.add(lab);
      g.traverse(o => { if (o.isMesh || o.isSprite) o.userData.hit = { discovery: d }; }); hitMeshes.push(g);
    }
    ring = mesh(G.torus, new T.MeshBasicMaterial({ color: lin(0xf0c976) }), 0, 0.15, 0, 1.4, 1.4, 1.4, false); ring.rotation.x = Math.PI / 2; ring.visible = false; world.add(ring);
  }

  function makePlayer(snap) {
    if (player) scene.remove(player);
    // Same avatar as the 3D city (skin, hair, shirt, hat and pet chosen there), so
    // Bông looks the same in every world. The kingdom wardrobe adds wand or wings.
    const look = snap.look || {}, boy = snap.gender === 'boy';
    let city = {}; try { city = JSON.parse(localStorage.getItem('bong-city-v1') || '{}').look || {}; } catch {}
    const n = (v, max, d) => Number.isInteger(v) && v >= 0 && v <= max ? v : d, str = v => typeof v === 'string' ? v : 'none';
    const base = { skin: n(city.skin, 5, 0), hair: n(city.hair, 7, 0), shirt: n(city.shirt, 7, boy ? 1 : 0), hat: str(city.hat), pet: str(city.pet), gender: boy ? 'boy' : 'girl' };
    const av = C.makeAvatar(base);
    const AV = 0.95; av.scale.setScalar(AV);
    const u = av.userData;
    if (look.accessory === 'wand') { const w = new T.Group(); w.add(mesh(G.cyl, std(0xffffff), 0, -0.9, 0.3, 0.05, 0.9, 0.05, false)); const s = emojiSprite('⭐', 0.6); s.position.set(0, -0.35, 0.3); w.add(s); u.armR.add(w); }
    if (look.accessory === 'wings') [-1, 1].forEach(sd => { const wg = mesh(G.sphere, std(0xe9f6ff, { transparent: true, opacity: 0.6, roughness: 0.15, emissive: 0xbfe6ff, emissiveIntensity: 0.25 }), sd * 0.75, 2.5, -0.55, 0.75, 1.0, 0.06, false); wg.rotation.z = sd * 0.45; u.body.add(wg); });
    const lab = labelSprite([snap.name || 'Bông'], { size: 0.85, color: '#795887' }); lab.position.set(0, 5.0, 0); lab.scale.multiplyScalar(1 / AV); av.add(lab);
    player = av; scene.add(av);
    player.position.set(snap.position.x * S, 0, snap.position.y * S);
  }

  function syncFollowers(snap, t) {
    const want = new Set(snap.team.map(m => m.id));
    for (const [id, f] of followers) if (!want.has(id)) { scene.remove(f); followers.delete(id); }
    snap.team.forEach((m, i) => {
      let f = followers.get(m.id);
      if (!f) { f = buddy(m.colour, m.kind); f.scale.setScalar(0.7); const lab = labelSprite([m.name], { size: 0.55 }); lab.position.set(0, 3.3, 0); f.add(lab); scene.add(f); followers.set(m.id, f); f.position.set(snap.position.x * S, 0, snap.position.y * S); }
      const tr = snap.trail, k = Math.min(tr.length - 1, (i + 1) * 8), p = tr.length > (i + 1) * 8 ? tr[k] : { x: snap.position.x + (i % 3 - 1) * 0.55 - 0.8, y: snap.position.y - 1.15 - Math.floor(i / 3) * 0.7 };
      const tx = p.x * S, tz = p.y * S, dx = tx - f.position.x, dz = tz - f.position.z;
      f.position.x += dx * 0.18; f.position.z += dz * 0.18;
      if (Math.hypot(dx, dz) > 0.05) f.rotation.y = Math.atan2(dx, dz);
      f.userData.inner.position.y = snap.walking ? Math.abs(Math.sin(t * 8 + f.userData.phase)) * 0.3 : Math.sin(t * 2 + f.userData.phase) * 0.05;
    });
  }

  function syncPath(path) {
    while (pathDots.length < path.length) { const d = mesh(G.sphere, std(0xc6a3e0, { emissive: 0xb18ac4, emissiveIntensity: 0.4 }), 0, 0.2, 0, 0.22, 0.12, 0.22, false); scene.add(d); pathDots.push(d); }
    pathDots.forEach((d, i) => { d.visible = i < path.length; if (d.visible) d.position.set(path[i].x * S, 0.2, path[i].y * S); });
  }

  let lastT = 0, heading = 0, prev = null;
  function frame(snap) {
    const t = performance.now() / 1000, dt = Math.min(0.05, lastT ? t - lastT : 0.016); lastT = t;
    const key = snap.biome + '|' + snap.rooms.map(x => x.room.id + (x.built ? 'B' : '') + x.status[0]).join(',') + '|' + snap.gates.map(g => g.open).join() + '|' + snap.discoveries.map(d => d.id).join() + '|' + snap.landscape;
    if (key !== sig) { sig = key; rebuild(snap); if (biomeId !== snap.biome) { biomeId = snap.biome; prev = null; } }
    const pk = JSON.stringify([snap.look, snap.gender, snap.name]);
    if (pk !== playerSig || !player) { playerSig = pk; makePlayer(snap); }
    const px = snap.position.x * S, pz = snap.position.y * S;
    if (prev && Math.hypot(px - prev.x, pz - prev.z) > 0.002) heading = Math.atan2(px - prev.x, pz - prev.z);
    else if (!prev) heading = Math.PI / 4;
    prev = { x: px, z: pz };
    player.position.set(px, 0, pz);
    let dr = heading - player.rotation.y; while (dr > Math.PI) dr -= Math.PI * 2; while (dr < -Math.PI) dr += Math.PI * 2;
    player.rotation.y += dr * Math.min(1, dt * 12);
    C.animateAvatar(player, t, snap.walking);
    syncFollowers(snap, t); syncPath(snap.path);
    for (const [id, pad] of doorPads) { const on = snap.near === id; pad.material.emissiveIntensity = on ? 0.55 + Math.sin(t * 5) * 0.2 : 0; pad.scale.set(on ? 1.25 : 1, 0.06, on ? 0.56 : 0.45); }
    if (snap.flash) { ring.visible = true; ring.position.set(snap.flash.x * S, 0.15, snap.flash.y * S - 0.4); const k = 1.3 + Math.sin(t * 6) * 0.12; ring.scale.set(k, k, k); } else ring.visible = false;
    spinners.forEach(w => { w.rotation.z += dt * 0.25; w.children.forEach(c => { if (c.userData.cabin) c.rotation.z = -w.rotation.z; }); });
    bobbers.forEach((b, i) => { if (b.sea) return; b.position.y += Math.sin(t * 2.2 + i) * 0.004; });
    flutter.forEach(b => { const u = b.userData.base, a = t * 0.6 + u.ph; b.position.set(u.x + Math.cos(a) * u.r, 1.6 + Math.sin(t * 3 + u.ph) * 0.4, u.z + Math.sin(a * 1.3) * u.r); b.material.rotation = Math.sin(t * 9 + u.ph) * 0.3; });
    clouds.forEach((c, i) => { c.position.x += dt * (0.4 + (i % 3) * 0.15); if (c.position.x > 110) c.position.x = -38; });
    portals.forEach(p => { p.userData.swirl.rotation.z -= dt * 1.2; if (p.userData.spin) p.userData.spin.rotation.z += dt; });
    // camera
    overview = !!snap.overview;
    const target = overview ? { x: worldSpawn.x * S, z: worldSpawn.y * S } : { x: px, z: pz };
    const s = Math.min(1, dt * 5); cam.x += (target.x - cam.x) * s; cam.z += (target.z - cam.z) * s;
    const dist = overview ? (W < 700 ? 150 : 112) : (W < 700 ? 30 : 25), pitch = overview ? 1.0 : 0.74;
    if (scene.fog) { scene.fog.near = overview ? 180 : 110; scene.fog.far = overview ? 420 : 300; }
    cam.dist += (dist - cam.dist) * s; cam.pitch += (pitch - cam.pitch) * s;
    const ch = Math.sin(cam.pitch) * cam.dist, cr = Math.cos(cam.pitch) * cam.dist;
    camera.position.set(cam.x + Math.sin(cam.yaw) * cr, ch, cam.z + Math.cos(cam.yaw) * cr);
    camera.lookAt(cam.x, 1.5, cam.z);
    sun.position.set(cam.x + 28, 55, cam.z + 16); sun.target.position.set(cam.x, 0, cam.z);
    const ext = overview ? 80 : 44; if (sun.shadow.camera.right !== ext) { Object.assign(sun.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext }); sun.shadow.camera.updateProjectionMatrix(); }
    renderer.render(scene, camera);
  }

  const v = new T.Vector3(), ray = new T.Raycaster(), ndc = new T.Vector2(), groundPlane = new T.Plane(new T.Vector3(0, 1, 0), 0);
  function screenOf(x, y, h = 0) { v.set(x * S, h, y * S).project(camera); return { x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H, behind: v.z > 1 }; }
  function pick(clientX, clientY) {
    const r = canvas.getBoundingClientRect(); ndc.set((clientX - r.left) / r.width * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(hitMeshes.concat([...doorPads.values()]), true);
    for (const h of hits) { let o = h.object; while (o && !o.userData.hit) o = o.parent; if (o?.userData.hit) return o.userData.hit; }
    const p = new T.Vector3(); if (!ray.ray.intersectPlane(groundPlane, p)) return null;
    return { tile: { x: Math.round(p.x / S), y: Math.round(p.z / S) } };
  }
  function resize() {
    const r = host.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
  }
  function setLow(on) { low = on; renderer.setPixelRatio(on ? 1 : Math.min(window.devicePixelRatio || 1, 1.75)); renderer.shadowMap.enabled = !on; resize(); }
  function dispose() {
    try { renderer.dispose(); renderer.forceContextLoss?.(); } catch {}
    canvas.remove();
  }
  resize();
  return { canvas, frame, pick, screenOf, resize, dispose, setLow, get low() { return low; } };
}
