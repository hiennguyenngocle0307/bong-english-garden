// Bông's sky: the home screen (floating islands), the road of steps on each island,
// the planets for play, the pets and the study streak. Learning itself stays in the existing pages.
import {islands, planets, pets, stagesOf, LEVELS} from './sky-data.js?v=brush1';
import {day, today, ready, unlocked} from './day-pass.js?v=brush1';
import {fairyArt, nextTask} from './mom-fairy.js?v=brush1';
import {lanternTitle, lanternScenes, lanternKey} from './lantern-story.js';
import {MOM_PROGRAMS} from './mom-lessons-data.js?v=mom-20261207-r1';

export const skyRoutes = ['home', 'island', 'planets', 'pets', 'streak', 'plan', 'lantern-story'];
const tourArt = new Set([
  ...islands.filter(i => !LEVELS.includes(i.id)).map(i => 'isle_' + i.id),
  ...planets.map(p => 'planet_' + p.id),
  ...pets.map(p => 'pet_' + p.id),
  'dock_map','dock_plan','dock_planet','dock_pet','dock_parent','dock_today','flame','gem',
]);
const art = (name, cls = '', alt = '') => `<img class="${cls}" src="assets/${tourArt.has(name) ? 'world-tour' : 'sky'}/${name}.webp" alt="${alt}" ${alt ? '' : 'aria-hidden="true"'} draggable="false">`;
const islandArt = (id, cls = '') => LEVELS.includes(id)
  ? `<img class="${cls}" src="assets/learning-islands/${id}.webp" alt="" aria-hidden="true" draggable="false">`
  : art('isle_' + id, cls);
const STEP_GEMS = 2, CHEST_GEMS = 10, WEEK_GEMS = 20, WEEK_GOAL = 5;
const iso = (d) => d.toLocaleDateString('sv-SE');
const shift = (date, n) => { const d = new Date(date + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); };
export const monday = (date) => shift(date, -((new Date(date + 'T12:00:00').getDay() + 6) % 7));
export function streakOf(days, now) { const has = new Set(days); let at = has.has(now) ? now : shift(now, -1), n = 0; while (has.has(at)) { n++; at = shift(at, -1); } return n; }

// Only known shapes survive an import from another device.
export function sanitizeSky(raw) {
  const r = raw && typeof raw === 'object' ? raw : {}, strings = (v, n) => [...new Set((Array.isArray(v) ? v : []).filter((x) => typeof x === 'string' && x.length < 90))].slice(-n);
  const owned = strings(r.pets, 20).filter((id) => pets.some((p) => p.id === id));
  return { done: strings(r.done, 4000), chests: strings(r.chests, 1000), weeks: strings(r.weeks, 600), days: strings(r.days, 800).filter((d) => /^\d{4}-\d\d-\d\d$/.test(d)).sort(), pets: owned.includes('cat') ? owned : ['cat', ...owned], buddy: owned.includes(r.buddy) ? r.buddy : 'cat', last: islands.some((i) => i.id === r.last) ? r.last : '' };
}

export function createSky({ state, save, units, lessons, escapeHTML: e, toast, modal, plan, updateHTML, suggested = () => 'starters', now = today }) {
  const sky = () => (state.sky = state.sky?.done && state.sky.pets && state.sky.days ? state.sky : sanitizeSky(state.sky));
  const hk = (id) => { try { return JSON.parse(localStorage.getItem('bong-hk1-' + id)) || {}; } catch { return {}; } };
  const context = () => ({ state, units: units(), lessons: lessons(), programs: MOM_PROGRAMS, day: day(), hk });
  const key = (island, stage, step) => [island, stage.id, step.id].join('/');
  let focus = '', lanternSpeaking = false;

  // Progress is copied into the sky once, so a step stays done after the daily record starts again.
  function read(id) {
    const done = new Set(sky().done);
    return stagesOf(id, context()).map((stage) => { const steps = stage.steps.map((s) => ({ ...s, done: s.done || done.has(key(id, stage, s)) })); return { ...stage, steps, finished: steps.every((s) => s.done), chest: sky().chests.includes(id + '/' + stage.id) }; });
  }
  function sync() {
    const s = sky(), before = JSON.stringify([s.done.length, s.days.length]), done = new Set(s.done), days = new Set(s.days);
    for (const i of islands) for (const stage of stagesOf(i.id, context())) for (const step of stage.steps) if (step.done) done.add(key(i.id, stage, step));
    for (const h of state.history || []) if (Number.isFinite(h.at)) days.add(iso(new Date(h.at)));
    let raw; try { raw = JSON.parse(localStorage.getItem('bong-school-day-v1')); } catch {}
    if (raw && /^\d{4}-\d\d-\d\d$/.test(raw.date) && (Object.keys(raw.words || {}).length || Object.keys(raw.quizzes || {}).length || raw.round || raw.term)) days.add(raw.date);
    s.done = [...done]; s.days = [...days].sort().slice(-800);
    if (before !== JSON.stringify([s.done.length, s.days.length])) save();
  }
  const gems = () => { const s = sky(); return Math.max(0, s.done.length * STEP_GEMS + s.chests.length * CHEST_GEMS + s.weeks.length * WEEK_GEMS - s.pets.reduce((sum, id) => sum + (pets.find((p) => p.id === id)?.cost || 0), 0)); };
  const summary = (id) => { const stages = read(id), steps = stages.flatMap((s) => s.steps), at = Math.max(0, stages.findIndex((s) => !s.finished || !s.chest)); return { stages, at, done: steps.filter((s) => s.done).length, total: steps.length }; };
  const todayStep = () => { const d = day(); return unlocked() ? 3 : ready(d) ? 2 : d.unit ? 1 : 0; };
  const buddy = () => pets.find((p) => p.id === sky().buddy) || pets[0];

  // ---------------------------------------------------------------- frame
  function hud(back) {
    const n = streakOf(sky().days, now());
    return `<header class="sky-hud">${back ? `<a class="sky-back" href="${back}" aria-label="Quay lại"><span aria-hidden="true">←</span></a>` : `<a class="sky-logo" href="#home"><b>Bông's World</b><small>Bầu trời học tập</small></a>`}
      <div class="sky-hud-right"><button class="sky-chip sky-me" data-action="kid-profile" aria-label="Hồ sơ của Bông"><img src="assets/family-stickers/bong.webp" alt=""><span>Bông</span></button>
      <a class="sky-chip" href="#streak" aria-label="${n} ngày chăm học liên tiếp">${art('flame')}<b>${n}</b></a><a class="sky-chip" href="#pets" aria-label="${gems()} kim cương">${art('gem')}<b>${gems()}</b></a></div></header>`;
  }
  function dock(active, main) {
    const item = (id, href, img, label) => `<a class="${active === id ? 'on' : ''}" href="${href}" ${active === id ? 'aria-current="page"' : ''}>${art(img)}<span>${label}</span></a>`;
    return `<nav class="sky-dock ${main ? 'has-main' : ''}" aria-label="Đi đến">${item('home', '#home', 'dock_map', 'Đảo học')}${item('plan', '#plan', 'dock_plan', 'Kế hoạch')}${main || ''}${item('planets', '#planets', 'dock_planet', 'Hành tinh')}${item('pets', '#pets', 'dock_pet', 'Thú nuôi')}<button data-action="parent">${art('dock_parent')}<span>Ba mẹ</span></button></nav>`;
  }
  const clouds = `<div class="sky-clouds" aria-hidden="true">${art('cloud', 'c1')}${art('cloud2', 'c2')}${art('cloud', 'c3')}${art('cloud2', 'c4')}</div>`;
  const frame = (cls, back, body, bottom) => `<div class="sky ${cls}">${clouds}${hud(back)}${body}${bottom}</div>`;

  // ---------------------------------------------------------------- home: one big island, a neighbour on each side
  function home() {
    sync();
    if (!islands.some((i) => i.id === focus)) focus = sky().last || (islands.some((i) => i.id === suggested()) ? suggested() : 'starters');
    return frame('sky-home', '', `${stageHTML()}<div class="sky-update">${updateHTML()}</div>`, dock('home', `<a class="sky-go" href="#island/${focus}"><span aria-hidden="true">⭐</span> Học ngay <span aria-hidden="true">→</span></a>`));
  }
  function stageHTML() {
    const at = islands.findIndex((i) => i.id === focus), near = (d) => islands[(at + d + islands.length) % islands.length], i = islands[at], s = summary(i.id), stage = s.stages[s.at], left = near(-1), right = near(1), step = todayStep();
    const side = (x, cls, dir) => `<button class="sky-side ${cls}" data-action="sky-turn" data-dir="${dir}" aria-label="Sang ${e(x.name)}">${islandArt(x.id)}<span>${e(x.name)}<small>${e(x.tag)}</small></span></button>`;
    return `<section class="sky-stage" data-focus="${i.id}" aria-label="Các đảo học">
      ${side(left, 'left', -1)}${side(right, 'right', 1)}
      <a class="sky-island" href="#island/${i.id}" aria-label="Vào ${e(i.name)}">${islandArt(i.id)}</a>
      <div class="sky-buddies" aria-hidden="true"><img class="sky-bong" src="assets/family-stickers/bong.webp" alt="">${art('pet_' + buddy().id, 'sky-pet')}</div>
      <a class="sky-card" href="#island/${i.id}" aria-live="polite"><small>${e(i.tag)}</small><h1>${e(i.name)}</h1><p>${stage ? `<b>Chặng ${s.at + 1}/${s.stages.length}:</b> ${e(stage.title)}` : e(i.note)}</p><span class="sky-bar"><i style="width:${s.total ? s.done / s.total * 100 : 0}%"></i></span><em>${s.done}/${s.total} bước</em></a>
      <button class="sky-arrow left" data-action="sky-turn" data-dir="-1" aria-label="Đảo trước">←</button><button class="sky-arrow right" data-action="sky-turn" data-dir="1" aria-label="Đảo tiếp theo">→</button>
      <button class="sky-today ${step === 3 ? 'done' : ''}" data-action="sky-today">${art('dock_today')}<span><b>${step === 3 ? 'Xong bài hôm nay!' : 'Bài hôm nay'}</b><small>${step === 3 ? 'Các hành tinh đã mở' : `Xong ${step}/3 việc để mở hành tinh`}</small></span></button>
      <div class="sky-dots">${islands.map((x) => `<button data-action="sky-pick" data-id="${x.id}" class="${x.id === i.id ? 'on' : ''}" aria-label="${e(x.name)}" ${x.id === i.id ? 'aria-current="true"' : ''}></button>`).join('')}</div>
    </section>`;
  }
  function turn(id, dir) {
    focus = id; sky().last = id; save();
    const box = document.querySelector('.sky-stage'); if (!box) return;
    box.outerHTML = stageHTML();
    const next = document.querySelector('.sky-stage'); next?.classList.add(dir < 0 ? 'from-left' : 'from-right');
    const go = document.querySelector('.sky-go'); if (go) go.setAttribute('href', '#island/' + id);
  }

  // ---------------------------------------------------------------- the road: do step 1, then 2, 3… then open the chest
  const ROADS = {
    wide: { box: [1000, 440], pts: [[-40, 90], [130, 104], [320, 78], [520, 92], [720, 74], [880, 110], [935, 220], [850, 318], [650, 338], [440, 322], [250, 344], [60, 330]] },
    tall: { box: [400, 700], pts: [[60, -20], [90, 80], [250, 120], [318, 220], [200, 300], [84, 390], [170, 480], [310, 520], [330, 610], [240, 672], [120, 690]] },
  };
  function spline(pts, n = 40) { const out = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], d = pts[i + 2] || c; for (let k = 0; k < n; k++) { const t = k / n; out.push([0, 1].map((j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } } out.push(pts.at(-1)); return out; }
  function along(road, n, from, to) { const pts = spline(road.pts), len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return Array.from({ length: n }, (_, i) => { const want = len.at(-1) * (from + (to - from) * i / (n - 1)), j = len.findIndex((v) => v >= want); return { at: j, x: pts[j][0] / road.box[0] * 100, y: pts[j][1] / road.box[1] * 100 }; }); }
  function roadSVG(kind, spots, reached) { const r = ROADS[kind], pts = spline(r.pts), d = (list) => 'M' + list.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L'); return `<svg class="sky-road ${kind}" viewBox="0 0 ${r.box.join(' ')}" preserveAspectRatio="none" aria-hidden="true"><path class="r0" d="${d(pts)}"/><path class="r1" d="${d(pts)}"/><path class="r2" d="${d(pts.slice(0, Math.max(2, spots[reached].at + 1)))}"/><path class="r3" d="${d(pts)}"/></svg>`; }

  function island(arg = '') {
    sync();
    const [id, want] = String(arg).split('~'), i = islands.find((x) => x.id === id);
    if (!i) { location.hash = 'home'; return ''; }
    focus = id; if (sky().last !== id) { sky().last = id; save(); }
    const s = summary(id), at = /^\d+$/.test(want || '') && s.stages[+want - 1] ? +want - 1 : s.at, stage = s.stages[at];
    if (!stage) return frame('sky-path', '#home', '<p class="sky-empty">Đảo này đang chuẩn bị bài. Con chọn đảo khác nhé.</p>', dock('home'));
    const steps = stage.steps, n = steps.length + 1, now = steps.findIndex((x) => !x.done), here = now < 0 ? steps.length : now;
    const wide = along(ROADS.wide, n, .13, .93), tall = along(ROADS.tall, n, .1, .97), pos = (k) => `--x:${wide[k].x.toFixed(2)};--y:${wide[k].y.toFixed(2)};--mx:${tall[k].x.toFixed(2)};--my:${tall[k].y.toFixed(2)}`;
    const node = (x, k) => `<a class="sky-node ${x.done ? 'done' : k === here ? 'now' : 'later'}" style="${pos(k)}" href="${e(x.href)}"${k === now ? ' aria-current="step"' : ''} aria-label="Bước ${k + 1}: ${e(x.label)}${x.done ? ', đã xong' : k === here ? ', làm bước này' : ''}"><span class="stars" aria-hidden="true">${[1, 2, 3].map((q) => `<i class="${x.done && q <= x.stars ? 'on' : ''}">★</i>`).join('')}</span><span class="disc" aria-hidden="true">${x.done ? '✓' : k === here ? '▶' : k + 1}</span><span class="sky-tag"><b>${e(x.icon)} ${e(x.label)}</b><small>${e(x.hint || '')}</small></span></a>`;
    const chest = `<button class="sky-chest ${stage.chest ? 'open' : stage.finished ? 'ready' : ''}" style="${pos(n - 1)}" data-action="sky-chest" data-island="${id}" data-stage="${e(stage.id)}" aria-label="Rương quà của chặng">${art(stage.chest ? 'chest_open' : 'chest')}<span class="sky-tag"><b>${stage.chest ? 'Đã nhận quà' : stage.finished ? 'Mở rương nào!' : 'Rương quà'}</b><small>${stage.chest ? '+' + CHEST_GEMS + ' kim cương' : stage.finished ? 'Chạm để nhận quà' : 'Xong ' + steps.length + ' bước để mở'}</small></span></button>`;
    const link = (k, cls, text) => s.stages[k] ? `<a class="sky-arrow ${cls}" href="#island/${id}~${k + 1}" aria-label="${text}: ${e(s.stages[k].title)}">${cls === 'left' ? '←' : '→'}</a>` : '';
    const completed = steps.filter(step => step.done).length;
    const coursePicker = LEVELS.includes(id) ? `<nav class="sky-course-picker" aria-label="Chọn chương trình tiếng Anh">
      ${islands.filter(course => LEVELS.includes(course.id)).map(course =>
        `<a href="#island/${course.id}"${course.id === id ? ' aria-current="page"' : ''}>${e(course.tag.split(' · ')[0])}</a>`).join('')}
    </nav>` : '';
    return frame('sky-path tint-' + i.tint, '#home', `
      <section class="sky-title"><a href="#home">${e(i.name)}</a>${coursePicker}<small>CHẶNG ${at + 1}/${s.stages.length}</small><h1>${e(stage.emoji)} ${e(stage.title)}</h1><p>${e(stage.sub)} <span class="sky-step-count">· ${completed}/${steps.length} bước đã xong</span></p></section>
      ${id === 'movers' ? `<a class="sky-lantern-entry" href="#lantern-story">🏮 Truyện chơi mới · ${lanternTitle} →</a>` : ''}
      <section class="sky-map" aria-label="Các bước của chặng">${islandArt(id, 'sky-map-isle')}${roadSVG('wide', wide, here)}${roadSVG('tall', tall, here)}${steps.map(node).join('')}${chest}
      <div class="sky-here ${now < 0 || tall[here].x > 50 ? 'flip' : ''}" style="${pos(here)}" aria-hidden="true"><span>${now < 0 ? (stage.chest ? 'Xong chặng này!' : 'Mở rương nào!') : 'Bông đang ở đây!'}</span><div><img src="assets/family-stickers/bong.webp" alt="">${art('pet_' + buddy().id)}</div></div></section>
      ${link(at - 1, 'left', 'Chặng trước')}${link(at + 1, 'right', 'Chặng sau')}
      <nav class="sky-stages" aria-label="Chọn chặng">${s.stages.map((x, k) => `<a href="#island/${id}~${k + 1}" class="${k === at ? 'on' : ''} ${x.finished ? 'done' : ''}" title="${e(x.title)}" aria-label="Chặng ${k + 1}: ${e(x.title)}" ${k === at ? 'aria-current="true"' : ''}>${x.finished ? '★' : k + 1}</a>`).join('')}</nav>
      `,
      dock('', now >= 0 ? `<a class="sky-go" href="${e(steps[now].href)}"><span aria-hidden="true">▶</span> Bước ${now + 1}</a>` : stage.chest && s.stages[at + 1] ? `<a class="sky-go" href="#island/${id}~${at + 2}">Chặng sau <span aria-hidden="true">→</span></a>` : ''));
  }

  // ---------------------------------------------------------------- planets, pets, streak, plan
  function planetPage() {
    sync();
    const open = unlocked(), step = todayStep();
    return frame('sky-space', '#home', `<section class="sky-title light"><h1>Hành tinh vui chơi</h1></section><section class="mom-says"><img src="${fairyArt}" alt="Mẹ tiên"><div>${open ? '<b>Mẹ tự hào về Bông!</b>Con học xong rồi. Mình bay đến hành tinh nào đây?' : `<b>Bông ơi, học trước chơi sau nhé!</b>Con đã xong ${step}/3 việc hôm nay. Tiếp theo, con ${nextTask()}. Khi mệt, con vẫn được chơi 10 phút.<button class="sky-key" data-action="sky-today">Học cùng Mẹ trước →</button>`}</div></section>
      <section class="sky-planets">${planets.map((p, i) => `<a href="${p.href}" class="p${i}" data-planet="${p.id}">${art('planet_' + p.id)}<span><b>${e(p.name)}</b><small lang="en">${e(p.en)}</small><small>${e(p.note)}</small></span>${state.worldHubLast && state.worldHubLast === p.route ? '<em>Lần trước con ở đây</em>' : ''}</a>`).join('')}</section>
      ${art('ship', 'sky-ship')}${art('ufo', 'sky-ufo')}`, dock('planets'));
  }
  function lanternPage(arg = '') {
    const done = new Set(sky().done);
    const pending = lanternScenes.findIndex((_, i) => !done.has(lanternKey(i)));
    const limit = pending < 0 ? lanternScenes.length - 1 : pending;
    const asked = Number(arg) - 1;
    const index = /^\d+$/.test(arg) && asked >= 0 ? Math.min(asked, limit) : limit;
    const page = lanternScenes[index], cleared = done.has(lanternKey(index));
    const dest = index + 1 < lanternScenes.length ? '#lantern-story/' + (index + 2) : '#pets';
    const nav = lanternScenes.map((chapter, i) => i <= limit
      ? `<a href="#lantern-story/${i+1}" aria-label="${e(chapter.title)}"${i === index ? ' aria-current="step"' : ''}>${done.has(lanternKey(i)) ? '✓' : i+1}</a>`
      : `<span aria-label="Chưa mở cảnh ${i+1}">${i+1}</span>`).join('');
    return frame('sky-lantern', '#island/movers', `
      <section class="lantern-book">
        <header><div><small>TRUYỆN TƯƠNG TÁC · MOVERS</small><h1>${lanternTitle}</h1></div><nav aria-label="Chọn cảnh">${nav}</nav></header>
        <img class="lantern-picture" src="assets/lantern-story/scene-${index+1}.webp" alt="${e(page.vi)}" width="640" height="640">
        <section class="lantern-copy">
          <small>CẢNH ${index+1} / ${lanternScenes.length}</small>
          <h2>${e(page.title)}</h2>
          <p lang="en">${e(page.en)}</p><p>${e(page.vi)}</p>
          <button data-action="sky-lantern-hear" data-index="${index}">🔊 Nghe tiếng Anh</button>
          <h3 lang="en">${e(page.question)}</h3>
          <div class="lantern-choices">${page.choices.map(([icon, en, vi], choice) => `<button data-action="sky-lantern-answer" data-index="${index}" data-choice="${choice}" ${cleared ? 'disabled' : ''} class="${cleared && choice===page.right ? 'correct' : ''}"><span aria-hidden="true">${icon}</span><b lang="en">${e(en)}</b><small>${e(vi)}</small></button>`).join('')}</div>
          <p class="lantern-feedback" role="status">${cleared ? 'Đúng rồi! Con đã tìm được manh mối.' : 'Chạm vào đáp án con tìm thấy trong tranh.'}</p>
          ${cleared ? `<a class="sky-lantern-entry" href="${dest}">${index+1 < lanternScenes.length ? 'Mở cảnh tiếp theo →' : 'Xong truyện · Về thăm bạn thú →'}</a>` : ''}
        </section>
      </section>`, dock('home'));
  }
  function petPage() {
    sync();
    const s = sky(), g = gems(), b = buddy();
    return frame('sky-pets', '#home', `<section class="sky-title light"><h1>Bạn thú của Bông</h1><p>Mỗi bước học tặng ${STEP_GEMS} kim cương, mỗi rương tặng ${CHEST_GEMS}. Bạn đã chọn có thể đi cùng Bông trong Thành phố 3D.</p></section>
      <section class="sky-pet-main">${art('pet_' + b.id, '', b.name)}<div><small>ĐANG ĐI CÙNG BÔNG</small><h2>${e(b.name)}</h2><p lang="en">Hello! I am ${e(b.en)}. Let's learn together!</p></div></section>
      <section class="sky-shop" aria-label="Chọn bạn thú">${pets.map((p) => { const has = s.pets.includes(p.id), on = p.id === b.id; return `<button data-action="sky-pet" data-id="${p.id}" class="${on ? 'on' : has ? 'has' : g >= p.cost ? 'can' : 'later'}">${art('pet_' + p.id)}<b>${e(p.name)}</b><small lang="en">${e(p.en)}</small><span>${on ? 'Đang đi cùng' : has ? 'Chọn đi cùng' : p.cost === 0 ? 'Đón bạn miễn phí' : art('gem') + p.cost}</span></button>`; }).join('')}</section>`, dock('pets'));
  }
  function streakPage() {
    sync();
    const t = now(), start = monday(t), days = new Set(sky().days), week = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((name, i) => ({ name, date: shift(start, i) })), n = week.filter((d) => days.has(d.date)).length, streak = streakOf(sky().days, t), got = sky().weeks.includes(start), full = n >= WEEK_GOAL;
    return frame('sky-streak', '#home', `<section class="sky-flame"><span class="sky-say">${days.has(t) ? 'Hôm nay Bông học chăm quá!' : 'Mình thắp lửa hôm nay nhé!'}</span><div>${art('pet_' + buddy().id)}${art('flame')}</div><h1><b>${streak}</b> ngày chăm học</h1></section>
      <section class="sky-week"><p>Ngày nào con học bài thì ngày đó có lửa. Nghỉ một ngày cũng không sao, mình thắp lại nhé.</p><ol>${week.map((d) => `<li class="${days.has(d.date) ? 'lit' : ''} ${d.date === t ? 'today' : ''}"><span>${days.has(d.date) ? art('flame') : ''}</span>${d.name}</li>`).join('')}</ol>
      <button class="sky-weekbox ${got ? 'open' : full ? 'ready' : ''}" data-action="sky-week">${art(got ? 'chest_open' : 'chest')}<span><b>Hộp quà tuần</b><i class="sky-bar"><i style="width:${Math.min(1, n / WEEK_GOAL) * 100}%"></i></i><small>${got ? `Con đã nhận ${WEEK_GEMS} kim cương tuần này` : full ? 'Đủ rồi! Chạm để mở quà' : `Học thêm ${WEEK_GOAL - n} ngày nữa là mở được`}</small></span><em>${Math.min(n, WEEK_GOAL)}/${WEEK_GOAL}</em></button></section>`, dock(''));
  }
  const corners = [['school.html', '📚', 'Tủ sách EMG', '15 tuần, 122 tài liệu'], ['#island-study', '🔍', 'Mẹ dò cùng Bông', 'Tranh, toán, đọc hiểu'], ['#listen', '🎧', 'Góc luyện nghe', 'Nghe từng phần'], ['#shadow', '🎙️', 'Nhại cùng Bông', 'Luyện nói theo câu'], ['#flashcards/starters', '🗂️', 'Flashcard', 'Lật thẻ và tự kiểm tra'], ['#ppt/starters', '🎨', 'Bài giảng PPT', 'Theo từng cấp'], ['#exam', '✏️', 'Phòng thi nhỏ', 'Đề Cambridge'], ['#together', '👪', 'Học cùng nhà mình', 'Hoạt động gia đình'], ['so-vui/hands.html', '✍️', 'Vẽ hai tay 00–99', 'Trí nhớ hình số'], ['so-vui/art.html', '🖍️', 'Xưởng vẽ và chữ', 'Vẽ, tô, viết'], ['#library', '📖', 'Tủ sách của mẹ', 'Tài liệu trên Drive'], ['#progress', '🌼', 'Bông lớn mỗi ngày', 'Sổ tiến độ'], ['#phone-app', '📱', 'Ứng dụng trên máy', 'Cập nhật và học ngoại tuyến'], ['#garden', '🌷', 'Khu vườn cũ', 'Trang chủ trước đây']];
  function planPage() {
    sync();
    const rows = islands.map((i) => ({ i, s: summary(i.id) })), row = ({ i, s }) => `<a class="sky-course" href="#island/${i.id}">${islandArt(i.id)}<b>${e(i.name)}</b><small>${e(i.tag)}</small><span class="sky-bar"><i style="width:${s.total ? s.done / s.total * 100 : 0}%"></i></span><em>${s.done}/${s.total} bước</em></a>`, going = rows.filter((r) => r.s.done > 0 && r.s.done < r.s.total), rest = rows.filter((r) => !going.includes(r));
    return frame('sky-plan', '#home', `<section class="sky-title light"><h1>Kế hoạch của Bông</h1><p>Mỗi ngày một chút: bài hôm nay trước, rồi đến đảo con thích.</p></section><div class="sky-panel">${plan()}${going.length ? `<h2>Đang học</h2><div class="sky-courses">${going.map(row).join('')}</div>` : ''}<h2>${going.length ? 'Đảo chờ khám phá' : 'Các đảo học'}</h2><div class="sky-courses">${rest.map(row).join('')}</div><h2>Góc luyện thêm</h2><div class="sky-corners">${corners.map(([href, icon, name, note]) => `<a href="${href}"><i aria-hidden="true">${icon}</i><span><b>${name}</b><small>${note}</small></span></a>`).join('')}</div></div>`, dock('plan'));
  }

  function action(a, b) {
    const s = sky();
    if (a === 'sky-turn') { const at = islands.findIndex((i) => i.id === focus), dir = Number(b.dataset.dir); turn(islands[(at + dir + islands.length) % islands.length].id, dir); return; }
    if (a === 'sky-pick') { const to = islands.findIndex((i) => i.id === b.dataset.id); turn(b.dataset.id, to - islands.findIndex((i) => i.id === focus)); return; }
    if (a === 'sky-today') { modal(plan()); document.querySelector('#modal .bm-main')?.addEventListener('click', () => document.querySelector('#modal').close()); return; }
    if (a === 'sky-chest') {
      const { island: id, stage } = b.dataset, x = read(id).find((q) => q.id === stage); if (!x) return;
      if (x.chest) { toast('Con đã nhận quà ở chặng này rồi.'); return; }
      if (!x.finished) { const left = x.steps.filter((q) => !q.done).length; toast(`Còn ${left} bước nữa là mở được rương.`); return; }
      s.chests.push(id + '/' + stage); save(); repaint(); toast(`Con mở được rương! +${CHEST_GEMS} kim cương`); return;
    }
    if (a === 'sky-week') {
      const start = monday(now()), n = s.days.filter((d) => d >= start && d <= shift(start, 6)).length;
      if (s.weeks.includes(start)) { toast('Con đã nhận hộp quà tuần này rồi.'); return; }
      if (n < WEEK_GOAL) { toast(`Học thêm ${WEEK_GOAL - n} ngày nữa là mở được hộp quà.`); return; }
      s.weeks.push(start); save(); repaint(); toast(`Hộp quà tuần! +${WEEK_GEMS} kim cương`); return;
    }
    if (a === 'sky-lantern-hear' || a === 'sky-lantern-answer') {
      const index = Number(b.dataset.index);
      const page = lanternScenes[index]; if (!page) return;
      if (a === 'sky-lantern-hear') {
        if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { toast('Con đọc cùng mẹ nhé.'); return; }
        window.speechSynthesis.cancel();
        const line = new window.SpeechSynthesisUtterance(page.en);
        line.lang = 'en-US'; line.rate = .85;
        window.speechSynthesis.speak(line); lanternSpeaking = true; return;
      }
      const done = new Set(s.done), key = lanternKey(index);
      if (done.has(key) || !lanternScenes.slice(0,index).every((_, i) => done.has(lanternKey(i)))) return;
      if (Number(b.dataset.choice) !== page.right) {
        const status = globalThis.document?.querySelector('.lantern-feedback');
        if (status) status.textContent = page.hint;
        return;
      }
      s.done.push(key); save();
      // Keep the solved scene visible so Bông sees the result before choosing to move on.
      globalThis.history?.replaceState(null, '', '#lantern-story/' + (index + 1));
      repaint();
      globalThis.document?.querySelector('.lantern-copy > a')?.focus({preventScroll:true});
      toast('Tìm đúng manh mối! +2 kim cương'); return;
    }
    if (a === 'sky-pet') {
      const p = pets.find((x) => x.id === b.dataset.id); if (!p) return;
      if (!s.pets.includes(p.id)) { if (gems() < p.cost) { toast(`Con cần thêm ${p.cost - gems()} kim cương để đón ${p.name}.`); return; } s.pets.push(p.id); toast(`${p.name} về nhà với Bông rồi!`); }
      s.buddy = p.id; save(); repaint();
    }
  }
  // A lesson opened from an island keeps one clear way back to its road.
  // sessionStorage carries the road to the school papers (another page) and the exam room.
  let road = '';
  const keep = (v) => { road = v; try { if (v) sessionStorage.setItem('bong-sky-road', v); else sessionStorage.removeItem('bong-sky-road'); } catch {} };
  function bridge(base) {
    if (lanternSpeaking) { window.speechSynthesis?.cancel(); lanternSpeaking = false; }
    document.querySelector('#sky-return')?.remove();
    if (base === 'island') { keep(location.hash); return; }
    if (skyRoutes.includes(base)) { keep(''); return; }
    if (!road || !['lesson', 'quiz', 'shadow-unit', 'practice-lab', 'mom-lesson', 'everybody-lesson', 'coach', 'listening-result', 'reading-result', 'exam-result'].includes(base)) return;
    const a = document.createElement('a'); a.id = 'sky-return'; a.href = road; a.textContent = '🏝️ Về đảo'; document.body.appendChild(a);
  }
  const pages = { home, island, planets: planetPage, pets: petPage, streak: streakPage, plan: planPage, 'lantern-story': lanternPage };
  function html(base, arg) { return (pages[base] || home)(arg); }
  function repaint() { const [base, arg] = location.hash.slice(1).split('/'); if (!skyRoutes.includes(base || 'home')) return; const y = window.scrollY || 0; document.querySelector('#main').innerHTML = html(base || 'home', arg); window.scrollTo?.(0, y); }
  function after() { const on = document.querySelector('.sky-stages .on'); if (on?.parentElement) on.parentElement.scrollLeft = on.offsetLeft - on.parentElement.clientWidth / 2 + 20; const spot = document.querySelector('.sky-here'); if (spot && globalThis.innerWidth <= 700) requestAnimationFrame?.(() => { const y = spot.getBoundingClientRect().top + window.scrollY - innerHeight * .55; if (y > 40) window.scrollTo({ top: y, behavior: 'smooth' }); }); }
  // Swipe or arrow keys turn the islands on the home screen.
  if (typeof document !== 'undefined') {
    let x0 = null, y0 = 0;
    document.addEventListener('pointerdown', (ev) => { x0 = ev.target?.closest?.('.sky-stage') ? ev.clientX : null; y0 = ev.clientY; });
    document.addEventListener('pointerup', (ev) => { if (x0 === null) return; const dx = ev.clientX - x0, dy = ev.clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = Date.now(); action('sky-turn', { dataset: { dir: dx < 0 ? 1 : -1 } }); } });
    let swiped = 0;
    document.addEventListener('click', (ev) => { if (Date.now() - swiped < 350 && ev.target?.closest?.('.sky-stage')) { ev.preventDefault(); ev.stopPropagation(); } }, true);
    document.addEventListener('keydown', (ev) => { if (!document.querySelector('.sky-stage') || document.querySelector('dialog[open]') || !['ArrowLeft', 'ArrowRight'].includes(ev.key)) return; action('sky-turn', { dataset: { dir: ev.key === 'ArrowRight' ? 1 : -1 } }); });
  }
  return { html, action, after, bridge, sync, gems, summary, repaint };
}
