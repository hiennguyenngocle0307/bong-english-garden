// The shared clay-toy look of every 3D landscape: leafy trees, tiled gable roofs,
// arched windows, painted grass, paving stones, rocks and floating islets.
// Shapes are built once and reused. Nothing here is a hit target.
const cache = {};
const once = (key, make) => cache[key] || (cache[key] = make());
const lin = (T, c) => new T.Color(c).convertSRGBToLinear();
const rand = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };

// Join small shapes into one geometry. part: [geometry, [x,y,z], [sx,sy,sz], [rx,ry,rz], brightness(x,y,z)]
function join(T, parts) {
  const pos = [], nor = [], col = [], idx = [], o = new T.Object3D(), v = new T.Vector3(), n = new T.Matrix3();
  for (const [geo, p, s = [1, 1, 1], r = [0, 0, 0], tone = 1] of parts) {
    o.position.set(...p); o.scale.set(...s); o.rotation.set(...r); o.updateMatrix(); n.getNormalMatrix(o.matrix);
    const base = pos.length / 3, P = geo.attributes.position, N = geo.attributes.normal;
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(o.matrix); pos.push(v.x, v.y, v.z);
      const t = typeof tone === 'function' ? tone(v.x, v.y, v.z) : tone, c = Array.isArray(t) ? t : [t, t, t]; col.push(...c);
      v.fromBufferAttribute(N, i).applyMatrix3(n).normalize(); nor.push(v.x, v.y, v.z);
    }
    if (geo.index) for (let i = 0; i < geo.index.count; i++) idx.push(base + geo.index.getX(i));
    else for (let i = 0; i < P.count; i++) idx.push(base + i);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeBoundingSphere(); return g;
}
export const painted = (T, c, o = {}) => new T.MeshStandardMaterial({ roughness: .78, metalness: 0, vertexColors: true, ...o, color: lin(T, c) });

// ---------- trees ----------
const crowns = (T, v) => once('crown' + v, () => {
  const ball = new T.SphereGeometry(1, 11, 8), parts = [], n = 12;
  for (let i = 0; i < n; i++) {
    const h = i / (n - 1), a = i * 2.4 + v * 1.7, r = (1.22 - h * .95) * (.86 + rand(i + v * 9) * .3), k = 1.02 - h * .26 + rand(i + v * 5) * .16;
    parts.push([ball, [Math.cos(a) * r, 2.75 + h * 2.15, Math.sin(a) * r], [k, k * .88, k], [0, a, 0]]);
  }
  parts.push([ball, [0, 3.5, 0], [1.35, 1.3, 1.35]]);
  parts.forEach(p => { p[4] = (x, y) => .6 + .54 * Math.min(1, Math.max(0, (y - 1.9) / 3.4)) + (y - p[1][1]) * .13; });
  return join(T, parts);
});
const trunk = T => once('trunk', () => join(T, [
  [new T.CylinderGeometry(.2, .36, 2.7, 9), [0, 1.35, 0]], [new T.CylinderGeometry(.34, .56, .3, 9), [0, .15, 0], [1, 1, 1], [0, 0, 0], .85],
  [new T.CylinderGeometry(.09, .13, 1.4, 6), [.45, 2.4, .1], [1, 1, 1], [0, 0, -.7]], [new T.CylinderGeometry(.09, .13, 1.3, 6), [-.42, 2.3, -.1], [1, 1, 1], [0, 0, .7]]]));
const firs = T => once('fir', () => {
  const parts = [], ball = new T.SphereGeometry(1, 8, 6);
  [[1.75, 1.5, 9], [1.42, 2.55, 8], [1.05, 3.55, 7], [.62, 4.5, 5]].forEach(([r, y, n], k) => {
    parts.push([new T.ConeGeometry(r, 1.75, 14), [0, y + .35, 0], [1, 1, 1], [0, 0, 0], (x, h) => .62 + k * .09 + (h - y) * .2]);
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + k; parts.push([ball, [Math.cos(a) * r * .86, y - .42, Math.sin(a) * r * .86], [.36, .25, .36], [0, 0, 0], .66 + k * .1]); }
  });
  return join(T, parts);
});
const leafPaint = new Map();
const leaf = (T, c) => { const k = c; if (!leafPaint.has(k)) leafPaint.set(k, painted(T, c, { roughness: .82 })); return leafPaint.get(k); };
let trees = 0;
export function leafyTree(T, colour = 0x57b84a, scale = 1, kind = 'round') {
  const g = new T.Group(), i = trees++, wood = leaf(T, 0x94623c), top = leaf(T, colour);
  for (const m of kind === 'pine' ? [new T.Mesh(trunk(T), wood), new T.Mesh(firs(T), top)] : [new T.Mesh(trunk(T), wood), new T.Mesh(crowns(T, i % 3), top)]) { m.castShadow = m.receiveShadow = true; m.rotation.y = i * 1.9; m.scale.setScalar(scale); g.add(m); }
  if (kind === 'pine') g.children[0].scale.y *= .5;
  return g;
}

// ---------- houses: unit shapes, scaled by the caller ----------
// Gable roof, 1 wide, 1 high, 1 deep, ridge from front to back, rows of round clay tiles.
export const tiledRoof = T => once('roof', () => {
  const parts = [], rows = 6, cols = 8, half = .5, len = Math.hypot(half, 1), tilt = Math.atan2(1, half), tile = new T.CylinderGeometry(1, 1, 1, 9);
  for (const side of [-1, 1]) {
    parts.push([new T.BoxGeometry(1, 1, 1), [side * .25, .5, 0], [len, .05, .98], [0, 0, -side * tilt], .7]);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols + r % 2; c++) {
      const t = (r + .2) / rows, z = (c + (r % 2 ? 0 : .5)) / cols - .5, tone = .82 + rand(r * 31 + c * 7 + side) * .34;
      parts.push([tile, [side * (half * (1 - t) + .028), t + .03, z * .97], [.115, .045, .068], [0, 0, -side * (tilt - .1)], tone]);
    }
  }
  parts.push([new T.CylinderGeometry(.045, .045, 1.05, 9), [0, 1.03, 0], [1, 1, 1], [Math.PI / 2, 0, 0], 1.12]);
  return join(T, parts);
});
export const gable = T => once('gable', () => {
  const s = new T.Shape(); s.moveTo(-.46, 0); s.lineTo(.46, 0); s.lineTo(0, .93); s.closePath();
  const g = new T.ExtrudeGeometry(s, { depth: .88, bevelEnabled: false }); g.translate(0, 0, -.44); return g;
});
const archShape = (T, w, h) => { const s = new T.Shape(); s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2, h / 2 - w / 2); s.absarc(0, h / 2 - w / 2, w / 2, 0, Math.PI); s.closePath(); return s; };
const slab = (T, s, d) => { const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2, curveSegments: 10 }); g.deleteAttribute('uv'); return g; };
export const archPane = T => once('pane', () => slab(T, archShape(T, .8, 1), .05));
export const archFrame = T => once('frame', () => {
  const s = archShape(T, 1, 1.2); s.holes.push(archShape(T, .76, .96)); const b = new T.BoxGeometry(1, 1, 1);
  return join(T, [[slab(T, s, .12), [0, 0, 0]], [b, [0, 0, .1], [.07, .96, .08]], [b, [0, 0, .1], [.76, .07, .08]], [b, [0, -.68, .16], [1.24, .14, .34]]]);
});
export const archDoor = T => once('door', () => {
  const plank = new T.BoxGeometry(1, 1, 1), parts = [[slab(T, archShape(T, 1, 1.75), .1), [0, .875, 0]]];
  for (const x of [-.26, 0, .26]) parts.push([plank, [x, .8, .14], [.025, 1.4, .02], [0, 0, 0], .55]);
  return join(T, parts);
});
export const stoneArch = T => once('stone', () => {
  const parts = [], b = new T.SphereGeometry(1, 8, 6);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) parts.push([b, [s * .62, .17 + i * .32, .08], [.16, .18, .16], [0, 0, 0], .84 + rand(i + s) * .25]);
  for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI; parts.push([b, [Math.cos(a) * .62, 1.27 + Math.sin(a) * .62, .08], [.17, .17, .16], [0, 0, 0], .86 + rand(i + 9) * .22]); }
  return join(T, parts);
});
// Boxes of leaves and blossoms under a window, 1 wide.
export const flowerBox = T => once('box', () => {
  const b = new T.SphereGeometry(1, 8, 6), parts = [[new T.BoxGeometry(1, .22, .3), [0, 0, 0], [1, 1, 1], [0, 0, 0], [.42, .2, .09]]], bloom = [[1, .22, .42], [1, .62, .1], [1, .9, .82], [.5, .3, .95]];
  for (let i = 0; i < 6; i++) parts.push([b, [(i - 2.5) * .17, .14, .02], [.13, .12, .14], [0, 0, 0], [.12, .42, .1]]);
  for (let i = 0; i < 6; i++) parts.push([b, [(i - 2.5) * .17, .25, .08 + (i % 2) * .05], [.07, .06, .07], [0, 0, 0], bloom[i % 4]]);
  return join(T, parts);
});

// ---------- ground ----------
// Both textures are light, near-white pictures: the material keeps its own colour, so seasons still work.
function picture(T, size, draw, repeat) {
  const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size);
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 8; return t;
}
export const grassMap = (T, repeat) => once('grass' + repeat, () => picture(T, 512, (g, s) => {
  g.fillStyle = '#dfe3d2'; g.fillRect(0, 0, s, s);
  const wrap = (x, y, r, f) => { for (const a of [-s, 0, s]) for (const b of [-s, 0, s]) if (x + a > -r && x + a < s + r && y + b > -r && y + b < s + r) f(x + a, y + b); };
  for (let i = 0; i < 90; i++) { const x = rand(i) * s, y = rand(i + 200) * s, r = 26 + rand(i + 400) * 58, up = i % 2; wrap(x, y, r, (a, b) => { const q = g.createRadialGradient(a, b, 0, a, b, r); q.addColorStop(0, up ? 'rgba(255,255,214,.38)' : 'rgba(96,140,104,.26)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(a - r, b - r, r * 2, r * 2); }); }
  g.lineCap = 'round';
  for (let i = 0; i < 1500; i++) { const x = rand(i + 1e3) * s, y = rand(i + 3e3) * s, h = 5 + rand(i + 5e3) * 8, d = (rand(i + 7e3) - .5) * 6; g.strokeStyle = i % 2 ? 'rgba(255,255,226,.5)' : 'rgba(78,122,84,.3)'; g.lineWidth = 2; wrap(x, y, 14, (a, b) => { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a, b - h / 2, a + d, b - h); g.stroke(); }); }
}, repeat));
export const pavingMap = (T, repeat, along = repeat) => { const t = paving(T, repeat, along); t.repeat.set(repeat, along); return t; };
const paving = (T, repeat, along) => once('paving' + repeat + '/' + along, () => picture(T, 512, (g, s) => {
  g.fillStyle = '#b9a893'; g.fillRect(0, 0, s, s); const n = 8, k = s / n;
  for (let y = 0; y < n; y++) for (let x = -1; x <= n; x++) {
    const i = ((x + n) % n) + y * 17, w = k - 7, X = x * k + (y % 2 ? k / 2 : 0) + 3.5, Y = y * k + 3.5, t = 212 + Math.round(rand(i) * 40);
    g.fillStyle = `rgb(${t + 3},${t},${t - 8})`; g.beginPath(); g.moveTo(X + 16, Y); g.arcTo(X + w, Y, X + w, Y + w, 16); g.arcTo(X + w, Y + w, X, Y + w, 16); g.arcTo(X, Y + w, X, Y, 16); g.arcTo(X, Y, X + w, Y, 16); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 4; g.beginPath(); g.moveTo(X + 8, Y + w - 14); g.lineTo(X + 8, Y + 14); g.quadraticCurveTo(X + 8, Y + 7, X + 16, Y + 7); g.lineTo(X + w - 14, Y + 7); g.stroke();
  }
}, repeat));

// ---------- scattered details, one draw call each ----------
function scatter(T, geo, mat, list, colours) {
  const m = new T.InstancedMesh(geo, mat, list.length), o = new T.Object3D();
  list.forEach(([x, z, s = 1, y = 0], i) => { o.position.set(x, y, z); o.rotation.set(0, i * 2.1, 0); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (colours) m.setColorAt(i, lin(T, colours[i % colours.length])); });
  m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; return m;
}
const stoneGeo = T => once('rock', () => {
  const g = new T.IcosahedronGeometry(1, 2), p = g.attributes.position, v = new T.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + .13 * Math.sin(v.x * 4 + 1) * Math.cos(v.y * 5) + .08 * Math.sin(v.z * 7 + v.x * 3); p.setXYZ(i, v.x * k, v.y * k * .68, v.z * k); }
  g.computeVertexNormals(); const n = g.attributes.normal; for (let i = 0; i < n.count; i++) { v.fromBufferAttribute(p, i).normalize().lerp(new T.Vector3().fromBufferAttribute(n, i), .45).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
  return join(T, [[g, [0, .25, 0], [1, 1, 1], [0, 0, 0], (x, y) => .68 + Math.max(0, y) * .42]]);
});
const shrubGeo = T => once('shrub', () => { const b = new T.SphereGeometry(1, 9, 7), parts = []; for (let i = 0; i < 7; i++) { const a = i * 2.4, r = i ? .55 : 0; parts.push([b, [Math.cos(a) * r, .42 + (i ? rand(i) * .22 : .34), Math.sin(a) * r], [.5, .46, .5], [0, 0, 0], (x, y) => .55 + y * .5]); } return join(T, parts); });
const daisyGeo = T => once('daisy', () => { const b = new T.SphereGeometry(1, 7, 5), parts = [[new T.CylinderGeometry(.035, .045, .5, 5), [0, .25, 0], [1, 1, 1], [0, 0, 0], [.13, .42, .1]]]; for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; parts.push([b, [Math.cos(a) * .2, .52, Math.sin(a) * .2], [.13, .05, .11], [0, -a, 0]]); } parts.push([b, [0, .55, 0], [.11, .08, .11], [0, 0, 0], [1, .55, .04]]); return join(T, parts); });
export const stones = (T, list) => scatter(T, stoneGeo(T), painted(T, 0xffffff, { roughness: .9 }), list, [0xb8b2b5, 0xa9a5ad, 0xc4b9ad]);
export const shrubs = (T, list, colours = [0x55b549, 0x6cc552, 0x45a24a]) => scatter(T, shrubGeo(T), painted(T, 0xffffff, { roughness: .85 }), list, colours);
export const daisies = (T, list, colours = [0xffffff, 0xff9cc4, 0xffe08a, 0xffffff, 0xc7a6ff]) => scatter(T, daisyGeo(T), painted(T, 0xffffff, { roughness: .7 }), list, colours);

// ---------- floating islets with a waterfall, far away in the sky ----------
export function islet(T, { grass = 0x6cc552, roof = 0xff7a6b, scale = 1, house = true } = {}) {
  const g = new T.Group(), ball = once('ball', () => new T.SphereGeometry(1, 14, 10)), put = (geo, m, x, y, z, a, b, c) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(a, b, c); g.add(o); return o; };
  const rock = leaf(T, 0xd9b99e), turf = leaf(T, grass);
  const under = once('under', () => { const p = []; for (let i = 0; i < 22; i++) { const h = i / 21, a = i * 2.4, r = 3.5 * (1 - h) ** .7; p.push([ball, [Math.cos(a) * r, -.7 - h * 4.2, Math.sin(a) * r], [1.5 - h * .7, 1.35 - h * .3, 1.5 - h * .7], [0, a, 0], .72 + rand(i) * .3 - h * .22]); } return join(T, p); });
  const lip = once('lip', () => { const p = [[ball, [0, -.35, 0], [4.6, .95, 4.6]]]; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; p.push([ball, [Math.cos(a) * 4.35, -.3 - rand(i) * .35, Math.sin(a) * 4.35], [.95, .7, .95], [0, 0, 0], .72 + rand(i + 4) * .3]); } return join(T, p); });
  put(under, rock, 0, 0, 0, 1, 1, 1); put(lip, turf, 0, 0, 0, 1, 1, 1);
  const water = once('fall', () => new T.MeshStandardMaterial({ color: lin(T, 0x7fdcf5), roughness: .2, emissive: lin(T, 0x4fb8e0), emissiveIntensity: .25 }));
  put(ball, water, 2.6, .42, 2.2, 1.5, .16, 1.2); put(once('sheet', () => new T.CylinderGeometry(.62, .85, 5, 10)), water, 3.6, -2.3, 3, 1, 1, .45); put(ball, once('foam', () => new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1 })), 3.6, -4.9, 3, 1.3, .6, .9);
  if (house) { put(once('cube', () => new T.BoxGeometry(1, 1, 1)), leaf(T, 0xfff0d6).clone(), -1, 1.3, 0, 2, 1.9, 1.8).material.vertexColors = false; put(tiledRoof(T), leaf(T, roof), -1, 2.2, 0, 2.7, 1.6, 2.4); }
  const t = leafyTree(T, grass, .7); t.position.set(1.4, .3, -1.6); g.add(t); if (!house) { const u = leafyTree(T, 0xff9fc4, .62); u.position.set(-1.8, .3, .2); g.add(u); }
  g.scale.setScalar(scale); g.traverse(o => { o.castShadow = false; }); return g;
}
export function isletRing(T, { radius = 120, height = 34, count = 6, scale = 2.2, x = 0, z = 0 } = {}) {
  const g = new T.Group(), roofs = [0xff7a6b, 0x5b9cf0, 0xb07be8];
  for (let i = 0; i < count; i++) { const a = i / count * Math.PI * 2 + .35, r = radius * (.92 + rand(i) * .22), o = islet(T, { roof: roofs[i % 3], house: i % 3 !== 2, scale: scale * (.75 + rand(i + 3) * .5) }); o.position.set(x + Math.sin(a) * r, height * (.8 + rand(i + 6) * .5), z + Math.cos(a) * r); o.rotation.y = i * 1.3; g.add(o); }
  return g;
}
