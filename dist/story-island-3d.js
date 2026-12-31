import {addSkyFill, meadow} from './scene-finish.js?v=land1';
import * as LAND3D from './landscape-3d.js?v=land1';
// Story Island: the 3D map at the top of #rounds. The five story worlds are
// landmarks on one island (fairy-tale woods, farm village, animal town, princess
// castle, magic sky), and two magic doors at the shore lead to the English City
// and the Princess Kingdom, so the three places read as one world.
// createIsland(host, { worlds, look }, onPick) → { dispose }.
// onPick({ kind: 'world', id }) or onPick({ kind: 'link', href }).
import { loadThree } from './world-3d.js?v=land1';

const KINDS = { woods: 'woods', farm: 'farm', animals: 'animals', castle: 'castle', sky: 'sky' };

export async function createIsland(host, data, onPick) {
  await loadThree();
  const C = await import('./city/city-world.js?v=land1');
  const T = window.THREE, { std, lin, mesh, geos, landmark, makeAvatar, animateAvatar, canvasTex, emojiSprite } = C;
  const G = geos();

  const canvas = document.createElement('canvas'); canvas.className = 'rc-island-canvas'; host.prepend(canvas);
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.9;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  scene.background = canvasTex(4, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#4fb0f5'); g.addColorStop(0.7, '#bfe6ff'); g.addColorStop(1, '#fff4e0'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  scene.fog = new T.Fog(lin(0xc3e8ff), 100, 230);
  const camera = new T.PerspectiveCamera(36, 1, 0.5, 400);
  scene.add(new T.HemisphereLight(lin(0xffffff), lin(0xa8d89a), 0.45));
  const sun = new T.DirectionalLight(lin(0xfff0da), 1.12); sun.position.set(30, 50, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 140 }); sun.shadow.bias = -0.0006; scene.add(sun);

  addSkyFill(T, scene, .33);

  // sea + island
  const sea = mesh(new T.CircleGeometry(180, 64), new T.MeshStandardMaterial({ color: lin(0x37a9e6), roughness: 0.3, metalness: 0.05 }), 0, -0.6, 0, 1, 1, 1, false); sea.rotation.x = -Math.PI / 2; scene.add(sea);
  const waves = []; for (let i = 0; i < 3; i++) { const w = mesh(new T.RingGeometry(26 + i * 6, 26.5 + i * 6, 80), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }), 0, -0.55, 0, 1, 1, 1, false); w.rotation.x = -Math.PI / 2; scene.add(w); waves.push(w); }
  const round = new T.CylinderGeometry(1, 1, 1, 72);
  scene.add(mesh(round, std(0xf3dca8, { roughness: 0.95 }), 0, -0.4, 0, 25, 0.9, 25, false));
  const grass = mesh(round, std(0x74c94f, { roughness: 0.9, map: LAND3D.grassMap(T, 5) }), 0, 0, 0, 23, 0.9, 23); grass.castShadow = false; scene.add(grass);
  const path = mesh(new T.RingGeometry(11.2, 13.4, 80), std(0xf6dfb2, { roughness: 0.95, map: LAND3D.pavingMap(T, 4) }), 0, 0.47, 0, 1, 1, 1, false); path.rotation.x = -Math.PI / 2; scene.add(path);
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2 + 0.2; const sp = mesh(G.box, std(0xf6dfb2, { roughness: 0.95, map: LAND3D.pavingMap(T, 1) }), Math.sin(a) * 6, 0.46, Math.cos(a) * 6, 1.6, 0.02, 9, false); sp.rotation.y = a; scene.add(sp); }

  const pick = [], spin = [], doors = [];
  // a column of light over the world where the next story waits
  let beacon = null;
  function makeBeacon(x, z) {
    const g = new T.Group(); g.position.set(x, 0.45, z);
    const add = { transparent: true, depthWrite: false, blending: T.AdditiveBlending };
    const beam = new T.Mesh(new T.CylinderGeometry(0.9, 2.2, 22, 32, 1, true), new T.MeshBasicMaterial({ color: 0xffc83a, opacity: 0.2, side: T.DoubleSide, transparent: true, depthWrite: false })); beam.position.y = 11; g.add(beam);
    const ring = new T.Mesh(new T.RingGeometry(3.2, 4, 48), new T.MeshBasicMaterial({ color: 0xffe066, opacity: 0.7, side: T.DoubleSide, ...add })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.08; g.add(ring);
    const star = emojiSprite('✨', 3.2); star.position.y = 14; g.add(star);
    g.userData = { beam, ring, star }; scene.add(g); return g;
  }
  const tag = (g, info) => g.traverse(o => { if (o.isMesh || o.isSprite) o.userData.pick = info; });
  // heart of the island: the giant storybook
  const heart = landmark('storybook', null, null); heart.position.set(0, 0.45, 0); heart.scale.setScalar(0.85); scene.add(heart); doors.push(heart);
  // the five story worlds
  const ids = Object.keys(data.worlds);
  ids.forEach((id, i) => {
    const w = data.worlds[id], a = i / ids.length * Math.PI * 2 + Math.PI / ids.length;
    const lm = landmark(KINDS[id] || 'woods', `${w.emoji} ${w.name}`, w.total ? `${w.done}/${w.total} truyện ${w.done === w.total ? '⭐' : ''}` : '', { labelSize: 2.1 });
    lm.position.set(Math.sin(a) * 15.5, 0.45, Math.cos(a) * 15.5); lm.rotation.y = a; lm.scale.setScalar(id === 'castle' ? 0.55 : 0.78);
    scene.add(lm); tag(lm, { kind: 'world', id }); pick.push(lm); doors.push(lm); if (lm.userData.spin) spin.push(lm.userData.spin);
    if (id === data.highlight) beacon = makeBeacon(lm.position.x, lm.position.z);
  });
  // doors to the other 3D worlds, on the shore
  [[-1, 'city/', 'city', '🏙️ Thành phố Tiếng Anh'], [1, '#princess-world', 'castle', '👑 Vương quốc công chúa']].forEach(([sd, href, kind, title]) => {
    const a = Math.PI + sd * 0.55, lm = landmark(kind, title, 'Cửa phép sang thế giới khác', { labelSize: 2.2 });
    lm.position.set(Math.sin(a) * 21, 0.45, Math.cos(a) * 21); lm.rotation.y = a; lm.scale.setScalar(kind === 'castle' ? 0.5 : 0.55);
    scene.add(lm); tag(lm, { kind: 'link', href }); pick.push(lm); doors.push(lm);
  });
  // trees and flowers
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < 26; i++) {
    const a = rnd(i, 1) * Math.PI * 2, r = 8 + rnd(i, 2) * 13; const x = Math.sin(a) * r, z = Math.cos(a) * r;
    if (Math.abs(r - 12.3) < 1.8 || r > 21.5) continue;
    if (i % 3 === 2) continue;
    const t = LAND3D.leafyTree(T, i % 3 ? (i % 2 ? 0x55b549 : 0xff9cc4) : 0x3f9a5c, .48 + rnd(i, 3) * .14, i % 3 ? 'round' : 'pine'); t.position.set(x, 0.45, z);
    scene.add(t);
  }
  // Mossy rocks hold up the shore, shrubs and daisies fill the lawn, islets drift behind.
  const edge = Array.from({ length: 64 }, (_, i) => { const a = i / 64 * Math.PI * 2; return [Math.sin(a) * (23 + rnd(i, 4) * .5), Math.cos(a) * (23 + rnd(i, 4) * .5), .75 + rnd(i, 5) * .7, -.25]; });
  const lawn = (n, r0, k, h = .42) => Array.from({ length: n }, (_, i) => { const a = rnd(i, k) * Math.PI * 2, r = r0 + rnd(i, k + 1) * 14; return [Math.sin(a) * r, Math.cos(a) * r, .55 + rnd(i, k + 2) * .45, h]; }).filter(([x, z]) => { const r = Math.hypot(x, z); return r < 22 && (r < 10.6 || r > 14) && r > 4.5; });
  scene.add(LAND3D.stones(T, edge), LAND3D.shrubs(T, [...lawn(70, 7, 6), ...edge.filter((_, i) => i % 2).map(([x, z]) => [x * .965, z * .965, .8, .35])]), LAND3D.daisies(T, lawn(150, 5, 9)), LAND3D.isletRing(T, { radius: 45, height: .3, count: 6, scale: 1.05 }));
  // Bright flower beds frame the path, outside the landmark hit meshes.
  scene.add(meadow(T, Array.from({ length: 52 }, (_, i) => {
    const angle = i * Math.PI * 2 / 52, radius = 10.1 + (i % 3) * .25;
    return [Math.sin(angle) * radius, Math.cos(angle) * radius];
  }), .45));
  // the child, waving in front of the storybook
  let kid = null;
  try { kid = makeAvatar(data.look || { gender: 'girl' }); kid.scale.setScalar(0.55); kid.position.set(0, 0.45, 4.2); scene.add(kid); } catch (err) { console.warn(err); }
  const boat = emojiSprite('⛵', 3); boat.position.set(30, 0.8, 8); scene.add(boat);

  // ---------- camera: slow orbit, drag to turn, tap a landmark ----------
  const cam = { yaw: 0.35, pitch: 0.62, dist: 54, auto: true }; let Wd = 1, Hd = 1, raf = 0, last = performance.now(), drag = null;
  function resize() { const r = host.getBoundingClientRect(); Wd = Math.max(1, r.width); Hd = Math.max(1, r.height); renderer.setSize(Wd, Hd, false); camera.aspect = Wd / Hd; cam.dist = Wd < 560 ? 64 : Wd < 900 ? 52 : 46; camera.updateProjectionMatrix(); }
  function place() { const cp = Math.cos(cam.pitch); camera.position.set(Math.sin(cam.yaw) * cam.dist * cp, Math.sin(cam.pitch) * cam.dist, Math.cos(cam.yaw) * cam.dist * cp); camera.lookAt(0, 0.5, 0); }
  const ray = new T.Raycaster(), v2 = new T.Vector2();
  function hitAt(x, y) { const r = canvas.getBoundingClientRect(); v2.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, camera); const hit = ray.intersectObjects(pick, true).find(h => h.object.userData.pick); return hit ? hit.object.userData.pick : null; }
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, yaw: cam.yaw, moved: 0 }; cam.auto = false; canvas.setPointerCapture?.(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!drag) { canvas.style.cursor = hitAt(e.clientX, e.clientY) ? 'pointer' : 'grab'; return; } const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(e.clientY - drag.y)); cam.yaw = drag.yaw - dx * 0.008; });
  canvas.addEventListener('pointerup', e => { const d = drag; drag = null; if (d && d.moved < 8) { const p = hitAt(e.clientX, e.clientY); if (p) onPick?.({ ...p, x: e.clientX, y: e.clientY }); } setTimeout(() => { cam.auto = true; }, 6000); });
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (cam.auto) cam.yaw += dt * 0.06;
    doors.forEach(d => { if (d.userData.swirl) d.userData.swirl.rotation.z -= dt * 1.3; });
    spin.forEach(s => { s.rotation.z += dt * 0.8; });
    waves.forEach((w, i) => { const k = 1 + ((now / 4000 + i / 3) % 1) * 0.25; w.scale.set(k, k, 1); w.material.opacity = 0.35 * (1 - ((now / 4000 + i / 3) % 1)); });
    if (beacon) { const u = beacon.userData, k = (now / 1400) % 1; u.ring.scale.setScalar(1 + k * 0.8); u.ring.material.opacity = 0.7 * (1 - k); u.star.position.y = 13 + Math.sin(now / 500) * 0.8; u.beam.material.opacity = 0.16 + Math.sin(now / 700) * 0.05; }
    boat.position.set(Math.sin(now / 9000) * 32, 0.9, Math.cos(now / 9000) * 32);
    if (kid) { kid.rotation.y = Math.sin(now / 1800) * 0.3; try { animateAvatar(kid, now / 1000, false); } catch {} }
    place(); renderer.render(scene, camera); raf = requestAnimationFrame(frame);
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize(); raf = requestAnimationFrame(frame);
  return {
    canvas,
    pickAt: hitAt,
    screenOfWorld(id) { const i = ids.indexOf(id); if (i < 0) return null; const a = i / ids.length * Math.PI * 2 + Math.PI / ids.length; const v = new T.Vector3(Math.sin(a) * 15.5, 2, Math.cos(a) * 15.5).project(camera); const r = canvas.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); scene.traverse(o => { o.geometry?.dispose?.(); }); canvas.remove(); },
  };
}
