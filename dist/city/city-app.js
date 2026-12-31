import {skyCompanion} from '../pet-catalog.js';
import {island} from './island.js?v=lantern1';
import {academy} from './academy.js?v=joy1';
import {explorer} from './explore.js?v=joy1';
import {decorateCity} from "./city-icons.js";
import {race} from './race.js?v=study-world1';
import {openCloset} from './closet.js?v=lantern1';
// Thành phố Tiếng Anh — app shell: HUD, profile (boy/girl), guide, shop, parent corner, controls.
import { LEVELS, STEPS, SHOP, loadCurriculum, loadProfile, saveProfile, cleanName, loadState, saveState, today, unitStars, levelDone, levelUnlocked, dueWords, knownCount } from './city-data.js?v=passport1';
import { createWorld, SKINS, HAIRS, SHIRTS } from './city-world.js?v=lantern1';
import { createLessons, stopSound, sayEn, chime } from './city-lessons.js';
import { fairy, portalGo, callKid } from '../magic-guide.js?v=magic-20261205-r1';

import {startHop} from './skyhop.js?v=lantern1';
function playHop(family=true,mission){
  if(world.hop || lessons.busy) return;
  fairy().hide();
  world.hop=(family?race:startHop)(world,{sayEn,stopSound,toast,mission,dreams:()=>garden.races(),onFinish:()=>{if(!mission)garden.earn(4,'Wallhop')},pastLab:()=>school.past(),festival:()=>outings.resume(),chime:()=>chime(true,state.sound)});
}
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hex = n => '#' + n.toString(16).padStart(6, '0');

let garden,school,outings,data, state = loadState(), profile = loadProfile(), world, lessons;
const level = () => LEVELS.find(l => l.id === state.level);
const look = () => {
  const companion = skyCompanion();
  const picked = companion && state.look.pet === 'none';
  return { ...state.look, gender: profile.gender,
    ...(picked ? { pet: 'pet_' + companion.id, petName: companion.name } : {}) };
};
function save() { if (!saveState(state)) toast('Bộ nhớ trình duyệt đầy — mẹ xem Góc của mẹ nhé.'); }
export function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), 2600); }

function nextUnit() {
  const us = data.byLevel[state.level]; return us.find(u => unitStars(state, u.id) < 4) || null;
}
function hud() {
  const lv = level(), us = data.byLevel[lv.id], done = levelDone(state, us);
  const total = data.units.reduce((a, u) => a + unitStars(state, u.id), 0);
  world.playerName=profile.name;$('#hud-name').textContent=profile.name;
  const duo = $('#hud-avatar'); duo.classList.add('me-avatar-duo');
  let family = {}; try { family = JSON.parse(localStorage.getItem('bong-family-photos-v1') || '{}') || {}; } catch {}
  const photo = (person) => typeof family[person] === 'string' && family[person].startsWith('data:image/') ? family[person] : `../assets/family-stickers/${person}.webp`;
  duo.innerHTML = `<img src="${photo('bong')}" alt="Bông"><img src="${photo('sua')}" alt="Sữa">`;
  $('#hud-coins').textContent = state.coins; $('#hud-stars').textContent = total;
  $('#hud-streak').textContent = state.streak.count || 0;
  $('#hud-level').innerHTML = `${lv.emoji} <b>${lv.name}</b> <span>${done}/20 nhà</span>`;
  const nu = nextUnit();
  const daily = state.daily.date === today() ? state.daily.stars : 0;
  $('#quest-text').innerHTML = nu ? `👉 Nhà <b>${data.byLevel[lv.id].indexOf(nu) + 1}. ${nu.emoji} ${esc(nu.english)}</b> <span>${unitStars(state, nu.id)}/4 ⭐</span>` : `🎉 Con đã giúp cả 20 nhà ở ${esc(lv.place)}!`;
  $('#btn-go').hidden = !nu;
  $('#daily-bar').style.width = Math.min(100, daily / 3 * 100) + '%';
  $('#daily-text').textContent = daily >= 3 ? 'Xong mục tiêu hôm nay! 🎁' : `Hôm nay: ${daily}/3 ⭐`;
  const due = dueWords(state, data.units.flatMap(u => u.words).filter(w => state.words[w.en])).length;
  $('#btn-review').dataset.badge = due || '';
  world?.setTarget(nu?.id || null);
}
let pending = [];
function refresh() { world.refreshStars(state, true); hud(); if (pending.length) { const fn = pending.shift(); setTimeout(fn, 500); } }

function onStar(unit, stepId) {
  garden?.earn(0,unit.english);
  const d = today();
  if (state.daily.date !== d) state.daily = { date: d, stars: 0, chest: false };
  state.daily.stars++;
  if (state.streak.last !== d) { const y = new Date(Date.now() - 864e5); const yd = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`; state.streak.count = state.streak.last === yd ? state.streak.count + 1 : 1; state.streak.last = d; }
  state.coins += 10;
  state.log.unshift({ at: Date.now(), unit: unit.id, step: stepId }); state.log = state.log.slice(0, 60);
  const full = unitStars(state, unit.id) === 4;
  if (full) { state.coins += 30; setTimeout(() => { world.refreshStars(state, true); world.cheer(); toast(`🏠 +30 🪙 ${level().reward}`); }, 200); }
  if (state.daily.stars === 3 && !state.daily.chest) { state.daily.chest = true; state.coins += 20; setTimeout(() => toast('🎁 Xong mục tiêu hôm nay! +20 🪙'), 1800); }
  save(); hud();
  const lv = level(), done = levelDone(state, data.byLevel[lv.id]);
  if (full && [1, 5, 10, 15].includes(done)) pending.push(() => ollieSays(milestone(lv, done)));
  if (full && done === 20 && !state.certificates[lv.id]) { state.certificates[lv.id] = today(); save(); pending.push(() => certificate(lv)); }
}
function milestone(lv, n) {
  const next = LEVELS[LEVELS.indexOf(lv) + 1];
  return {
    1: [`Hooray! The first house is bright again!`, `Hoan hô! Ngôi nhà đầu tiên sáng trở lại rồi! Con xem: cửa sổ sáng, hoa nở, cờ bay. Mai Ollie sẽ đố lại các từ con vừa học.`],
    5: [`Five houses! You are a super helper!`, `Năm ngôi nhà rồi! Con là người giúp đỡ siêu giỏi. Nhớ ghé Ollie ôn bài mỗi ngày nhé.`],
    10: [`Ten houses! Half of the town is happy!`, next ? `Mười ngôi nhà! Một nửa ${lv.place} đã vui trở lại. Con đã mở được khu ${next.name} ${next.emoji}!` : `Mười ngôi nhà! Một nửa bầu trời đã sáng!`],
    15: [`Fifteen! Only five more to go!`, `Mười lăm nhà! Chỉ còn năm nhà nữa thôi. Cố lên nào!`],
  }[n];
}
function ollieSays([en, vi]) {
  lessons.open(`<div class="ollie-card"><div class="ollie-face">🦉</div><div class="bubble big"><b>Ollie:</b> “${esc(en)}” <button class="mini-btn" data-act="say" data-text="${esc(en)}">🔊</button><br><span>${esc(vi)}</span></div></div><div class="row center"><button class="big-btn" data-act="close">OK! 👍</button></div>`, 'small-panel');
  sayEn(en);
}

// ---------- story intro ----------
function storyIntro(lv, i = 0) {
  const [who, en, vi] = lv.intro[i], last = i === lv.intro.length - 1;
  lessons.open(`<div class="story-card" style="--accent:${lv.accent}"><small>${lv.emoji} Chương ${LEVELS.indexOf(lv) + 1} · ${lv.name} · ${esc(lv.place)}</small><div class="ollie-card"><div class="ollie-face">🦉</div><div class="bubble big"><b>${who}:</b> “${esc(en)}” <button class="mini-btn" data-act="say" data-text="${esc(en)}">🔊</button><br><span>${esc(vi)}</span></div></div>
    <div class="row center"><button class="big-btn" data-act="${last ? 'intro-done' : 'intro-next'}" data-i="${i + 1}">${last ? '⭐ Bắt đầu thôi!' : 'Tiếp →'}</button></div><div class="dots">${lv.intro.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div></div>`, 'small-panel');
  sayEn(en);
}

// ---------- guide for the child ----------
const GUIDE = [
  ['⭐', 'Tìm ngôi sao vàng', 'Ngôi nhà có <b>ngôi sao vàng</b> và <b>mũi tên</b> là nhà con cần giúp. Bấm <b>🚀 Đến ngay</b> để bay tới đó.'],
  ['🏠', 'Vào nhà, làm 4 bước', '<b>👀 Học từ</b> → <b>🎧 Nghe</b> → <b>📖 Đọc & Viết</b> → <b>🎤 Nói</b>. Mỗi bước xong được 1 ⭐.'],
  ['🌈', 'Đủ 4 sao, nhà có lại màu', 'Nhà sáng đèn, hoa nở, cờ bay. Con được thêm 🪙 để mua mũ và thú cưng.'],
  ['🦉', 'Ôn bài với Ollie', 'Mỗi ngày bấm <b>🦉 Ôn bài</b>. Ollie hỏi lại đúng những từ sắp quên. Các bạn đi dạo cũng đố con: trả lời đúng để kết bạn!'],
  ['🎯', 'Mỗi ngày 3 ngôi sao', 'Chỉ cần <b>15 phút</b>: 3 ⭐ mỗi ngày. Học đều mỗi ngày giữ ngọn lửa 🔥 cháy mãi.'],
];
function guide(i = 0) {
  const [ico, title, text] = GUIDE[i], last = i === GUIDE.length - 1;
  lessons.open(`<div class="guide-card"><small>Hướng dẫn cho ${esc(profile.name)} · ${i + 1}/${GUIDE.length}</small><div class="guide-ico">${ico}</div><h2>${title}</h2><p>${text}</p>
    <div class="guide-keys">${i === 0 ? '<span>🕹️ Kéo nút tròn để đi</span><span>👆 Bấm vào nhà / bạn để nói chuyện</span><span>💻 Máy tính: phím W A S D</span>' : ''}</div>
    <div class="row center">${i ? `<button class="soft-btn" data-act="guide" data-i="${i - 1}">← Lùi</button>` : ''}<button class="big-btn" data-act="${last ? 'guide-done' : 'guide'}" data-i="${i + 1}">${last ? 'Con hiểu rồi! 👍' : 'Tiếp →'}</button></div>
    <div class="dots">${GUIDE.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div></div>`, 'small-panel');
}

// ---------- profile / wardrobe ----------
function wardrobe(first = false) {
  const L = look(), sw = (arr, key) => arr.map((c, k) => `<button class="swatch ${L[key] === k ? 'on' : ''}" style="background:${hex(c)}" data-act="look" data-key="${key}" data-v="${k}" aria-label="Màu ${k + 1}"></button>`).join('');
  const owned = SHOP.filter(s => state.owned[s.id]);
  lessons.open(`<h2 class="panel-title">${first ? '👋 Chào mừng đến Thành phố Tiếng Anh!' : '👕 Tủ đồ của con'}</h2>
    <button class="big-btn" data-act="closet">Phối đồ 3D · Biểu cảm và cử chỉ</button>
    <button class="soft-btn" data-act="party">Đội của con · Bạn và thú cưng</button>
    <label class="field">Tên của con <input id="pf-name" maxlength="16" value="${esc(profile.name)}" autocomplete="off"></label>
    <div class="field">Con là <div class="seg"><button class="seg-btn ${profile.gender === 'girl' ? 'on' : ''}" data-act="gender" data-v="girl">👧 Bé gái</button><button class="seg-btn ${profile.gender === 'boy' ? 'on' : ''}" data-act="gender" data-v="boy">👦 Bé trai</button></div></div>
    <div class="field">Màu da <div class="swatches">${sw(SKINS, 'skin')}</div></div>
    <div class="field">Màu tóc <div class="swatches">${sw(HAIRS, 'hair')}</div></div>
    <div class="field">Màu áo <div class="swatches">${sw(SHIRTS, 'shirt')}</div></div>
    ${owned.length ? `<div class="field">Đồ của con <div class="swatches"><button class="item ${L.hat === 'none' && L.pet === 'none' ? '' : ''}" data-act="wear" data-id="none-hat">🚫 Bỏ mũ</button><button class="item" data-act="wear" data-id="none-pet">🚫 Cất thú cưng</button>${owned.map(s => `<button class="item ${L.hat === s.id || L.pet === s.id ? 'on' : ''}" data-act="wear" data-id="${s.id}">${s.icon} ${s.vi}</button>`).join('')}</div></div>` : ''}
    <div class="row center"><button class="big-btn" data-act="profile-save" data-first="${first ? 1 : ''}">${first ? 'Vào thành phố! 🚀' : 'Xong 👍'}</button></div>`, 'small-panel');
}
function applyLook() { world.setPlayer(look()); }

function shop() {
  lessons.open(`<h2 class="panel-title">🛍️ Cửa hàng · ${state.coins} 🪙</h2><p class="hint">Con kiếm 🪙 khi trả lời đúng ngay lần đầu, nhận ⭐ và giúp xong một ngôi nhà.</p>
    <div class="shop-grid">${SHOP.map(s => { const own = state.owned[s.id], on = state.look.hat === s.id || state.look.pet === s.id; return `<div class="shop-item ${own ? 'own' : ''}"><span>${s.icon}</span><b>${s.vi}</b>${own ? `<button class="soft-btn" data-act="wear" data-id="${s.id}">${on ? '✅ Đang dùng' : 'Dùng'}</button>` : `<button class="big-btn" data-act="buy" data-id="${s.id}" ${state.coins < s.cost ? 'disabled' : ''}>${s.cost} 🪙</button>`}</div>`; }).join('')}</div>`, 'small-panel');
}

// ---------- map of districts ----------
function mapPanel() {
  lessons.open(`<h2 class="panel-title">🗺️ Hành trình Starters → Movers → Flyers</h2>
    <div class="map-list">${LEVELS.map((lv, i) => { const us = data.byLevel[lv.id], done = levelDone(state, us), open = levelUnlocked(state, lv.id, data.byLevel), prev = LEVELS[i - 1]; return `<div class="map-item ${state.level === lv.id ? 'here' : ''} ${open ? '' : 'locked'}" style="--accent:${lv.accent}"><span class="map-emoji">${open ? lv.emoji : '🔒'}</span><div><b>${lv.name} · ${esc(lv.place)}</b><small>${lv.cefr} · ${done}/20 nhà${state.certificates[lv.id] ? ' · 🎓 Có bằng khen' : ''}</small><div class="bar"><i style="width:${done / 20 * 100}%"></i></div>${open ? '' : `<small>Giúp ${lv.unlockAt} nhà ở ${prev.name} để mở (${levelDone(state, data.byLevel[prev.id])}/${lv.unlockAt})</small>`}</div>${open ? (state.level === lv.id ? '<span class="here-tag">Con đang ở đây</span>' : `<button class="big-btn" data-act="go-level" data-id="${lv.id}">Đi tới ✈️</button>`) : ''}</div>`; }).join('')}</div>
    ${Object.keys(state.certificates).length ? `<div class="row center">${LEVELS.filter(l => state.certificates[l.id]).map(l => `<button class="soft-btn" data-act="cert" data-id="${l.id}">🎓 Bằng khen ${l.name}</button>`).join('')}</div>` : ''}`, 'small-panel');
}
function goLevel(id) {
  const lv = LEVELS.find(l => l.id === id); if (!lv || !levelUnlocked(state, id, data.byLevel)) return;
  state.level = id; save(); lessons.close(); world.build(lv, data.byLevel[id], state, look()); hud();
  document.documentElement.style.setProperty('--accent', lv.accent);
  if (!state.seen['intro:' + id]) { state.seen['intro:' + id] = 1; save(); setTimeout(() => storyIntro(lv), 300); }
}
function certificate(lv) {
  const d = state.certificates[lv.id] || today();
  lessons.open(`<div class="cert" style="--accent:${lv.accent}"><div class="cert-in"><small>THÀNH PHỐ TIẾNG ANH</small><h2>🎓 Bằng khen ${lv.name}</h2><p>Trao cho</p><h1>${esc(profile.name)}</h1><p>đã giúp cả 20 ngôi nhà ở <b>${esc(lv.place)}</b>,<br>học 80 từ mới và luyện đủ Nghe – Đọc – Viết – Nói.</p><p class="cert-msg">${esc(lv.finale)}</p><small>${d.split('-').reverse().join('/')} · 🦉 Ollie ký tên</small></div></div><div class="row center no-print"><button class="big-btn" data-act="print">🖨️ In bằng khen</button><button class="soft-btn" data-act="close">Đóng</button></div>`, 'small-panel cert-panel');
  world.cheer(); chime(true, state.sound);
}

// ---------- parent corner ----------
function parentCorner() {
  const rows = LEVELS.map(lv => { const us = data.byLevel[lv.id], ws = us.flatMap(u => u.words); return `<tr><td>${lv.emoji} ${lv.name}</td><td>${levelDone(state, us)}/20</td><td>${us.reduce((a, u) => a + unitStars(state, u.id), 0)}/80</td><td>${ws.filter(w => state.words[w.en]).length}/80</td><td>${knownCount(state, ws)}/80</td></tr>`; }).join('');
  const learned = data.units.flatMap(u => u.words).filter(w => state.words[w.en]);
  const hard = learned.filter(w => state.words[w.en].wrong > 0).sort((a, b) => state.words[b.en].wrong - state.words[a.en].wrong).slice(0, 12);
  const due = dueWords(state, learned).length;
  const recent = state.log.slice(0, 8).map(l => { const u = data.units.find(x => x.id === l.unit), s = STEPS.find(x => x.id === l.step); return u ? `<li>${new Date(l.at).toLocaleDateString('vi-VN')} · ${u.emoji} ${esc(u.english)} · ${s?.icon} ${s?.vi}</li>` : ''; }).join('');
  lessons.open(`<h2 class="panel-title">👩‍👧 Góc của bố mẹ</h2>
    <button class="soft-btn" data-act="letter">💌 Thu thư cho con</button> <button class="soft-btn" data-act="report">🏆 Sổ hành trình</button>
    <p class="hint">Thành phố dùng 60 chủ đề Starters–Movers–Flyers của khu vườn. Mỗi nhà = 1 chủ đề (4 từ, 1 mẫu câu, 3 câu nói). Từ con đã học được ôn lại theo lịch 1–2–4–7–14 ngày.</p>
    <table class="ptable"><thead><tr><th>Khu</th><th>Nhà xong</th><th>Sao</th><th>Từ đã học</th><th>Từ nhớ chắc</th></tr></thead><tbody>${rows}</tbody></table>
    <p>🔥 Chuỗi ngày học: <b>${state.streak.count || 0}</b> · 📅 Từ đến hạn ôn hôm nay: <b>${due}</b> · 🤝 Bạn bè: <b>${Object.keys(state.friends).length}/12</b></p>
    ${hard.length ? `<p><b>Từ con hay nhầm:</b> ${hard.map(w => `${w.emoji} ${esc(w.en)} (${esc(w.vi)})`).join(' · ')}</p>` : ''}
    ${recent ? `<p><b>Gần đây:</b></p><ul class="recent">${recent}</ul>` : ''}
    <label class="check"><input type="checkbox" id="pc-unlock" ${state.unlockAll ? 'checked' : ''}> Mở tất cả khu (cho bé đã học Movers/Flyers)</label>
    <label class="check"><input type="checkbox" id="pc-sound" ${state.sound ? 'checked' : ''}> Tiếng chuông đúng/sai</label>
    <label class="check"><input type="checkbox" id="pc-low" ${localStorage.getItem('bong-city-quality') === 'low' ? 'checked' : ''}> Đồ họa nhẹ (máy yếu, đỡ nóng)</label>
    <div class="row"><button class="soft-btn" data-act="guide" data-i="0">❓ Xem lại hướng dẫn</button><a class="soft-btn" href="../#guide">📘 Hướng dẫn cả khu vườn</a><button class="soft-btn danger" data-act="reset">Học lại từ đầu</button></div>`, 'small-panel');
}

// ---------- controls ----------
function bindControls(canvas) {
  window.addEventListener('keydown', e => {
    if(world.preview)return;
    if (lessons.busy || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) { if (e.key === 'Escape' && lessons.busy) lessons.close(); return; }
    const k = e.key.toLowerCase();
    if(e.target.tagName==='SELECT' && ['arrowleft','arrowright','arrowup','arrowdown',' '].includes(k))return;
    if(!e.repeat && world.hop?.key(k)){e.preventDefault();return}
    world.keys[k]=true;
    if (world.hop && k==="escape") return world.hop.exit();
    if (k === " " && !e.repeat) { e.preventDefault(); world.jump(); }
    if (k === 'e' || k === 'enter') interact(world.nearest());
  });
  window.addEventListener('keyup', e => { world.keys[e.key.toLowerCase()] = false; });
  window.addEventListener('blur', () => { world.keys = {}; world.joy.x = world.joy.y = 0; });
  // drag to look, tap to pick
  let drag = null;
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, id: e.pointerId }; });
  window.addEventListener('pointermove', e => { if (!drag || drag.id !== e.pointerId) return; if(world.hop?.training){
    if(!drag.fired && Math.abs(e.clientX-drag.sx)>32){drag.fired=true;world.hop.swipe(Math.sign(e.clientX-drag.sx))}
    return;
  }
  world.cam.yaw -= (e.clientX - drag.x) * 0.006; world.cam.pitch = Math.max(0.12, Math.min(1.2, world.cam.pitch + (e.clientY - drag.y) * 0.004)); drag.x = e.clientX; drag.y = e.clientY; });
  window.addEventListener('pointerup', e => { if (!drag || drag.id !== e.pointerId) return; if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 8 && !lessons.busy) interact(world.pick(e.clientX, e.clientY)); drag = null; });
  canvas.addEventListener('wheel', e => { world.cam.dist = Math.max(7, Math.min(32, world.cam.dist + Math.sign(e.deltaY) * 2)); }, { passive: true });
  // joystick
  const pad = $('#joy'), knob = $('#joy-knob'); let jid = null;
  const setJoy = e => { const r = pad.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2); const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; } world.joy.x = dx; world.joy.y = dy; knob.style.transform = `translate(${dx * 34}px,${dy * 34}px)`; };
  pad.addEventListener('pointerdown', e => { jid = e.pointerId; pad.setPointerCapture(jid); setJoy(e); e.stopPropagation(); });
  pad.addEventListener('pointermove', e => { if (e.pointerId === jid) setJoy(e); });
  const end = e => { if (e.pointerId !== jid) return; jid = null; world.joy.x = world.joy.y = 0; knob.style.transform = ''; };
  pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end);
}
// Bà Tiên: shows the next step whenever no lesson panel is open
function cityFairy() {
  const f = fairy(), panel = $('#panel'), open = () => world.hop || panel && !panel.hidden && panel.childElementCount > 0;
  const hint = (voice) => { if (open()||Math.hypot(world.ply.x,world.ply.z)>86) return; const nu = nextUnit(); f.show('br').avoidBottom().say(nu ? `${callKid()}! Chạm “🚀 Đến ngay” để bay tới ngôi nhà có ngôi sao vàng nhé!` : `${callKid()}! Con giỏi quá! Chạm cửa phép ở quảng trường để sang Vương quốc hoặc Đảo truyện nhé!`, { target: nu ? $('#btn-go') : null, voice, hold: 9000 }); };
  const sync = () => { if (open()) f.hide(); else { f.show('br').avoidBottom(); f.idle(30000, () => hint(false)); } };
  if (panel) new MutationObserver(sync).observe(panel, { attributes: true, childList: true });
  new MutationObserver(sync).observe($('#sky'), {attributeFilter:['hidden']});
  sync(); setTimeout(() => hint(true), 1200);
  addEventListener('resize', () => f.avoidBottom());
}
function interact(t) {
  if (!t || world.hop) return;
  if(t.kind==='district'&&['secret','schoolbus','cafe','house'].includes(t.mode))return garden[t.mode]();
  if(t.kind==='district'&&['coral','pearl'].includes(t.mode))return school.meet(t.mode);
  if(t.kind==='district')return outings.enter(t.index,t.mode);
  if(t.kind==='crew')return openCloset(world,look(),draft=>{Object.assign(state.look,draft);save();applyLook()},t.id);
  if(t.href==='wallhop') return playHop();
  if (t.kind === 'portal') { portalGo(t.href, { label: t.href.includes('princess') ? '✨ Vương quốc công chúa' : '✨ Đảo truyện tranh' }); return; }
  if (t.kind === 'house') { lessons.openHouse(t.house.unit); }
  else lessons.openReview(t);
}

// ---------- actions ----------
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
  const a = el.dataset.act;
  if(a==='closet'){
    if(world.preview)return;
    return openCloset(world,look(),draft=>{
      for(const key of Object.keys(state.look)) state.look[key]=draft[key];
      save();applyLook();
      document.querySelectorAll('#panel .swatch').forEach(btn=>btn.classList.toggle('on',draft[btn.dataset.key]===Number(btn.dataset.v)));
    });
  }
  if(a==='party'){
    const name=$('#pf-name').value;school.team();$('#nick').value=name;return;
  }
  if(a==='island')return garden.home();
  if(a==='letter')return garden.letter(true);
  if(a==='report')return garden.report();
  if(a==='book')return garden.memory();
  if(a==='academy')return school.home();
  if(a==='coral'||a==='pearl')return school.meet(a);
  if(a==='lantern')return outings.resume();
  if(a==='outing')return outings.map();
  if(a==='sky') return playHop();
  if (await lessons.action(a, el)) return;
  switch (a) {
    case 'go-target': { const n = nextUnit(); lessons.close(); if (n) { world.teleportTo(n.id); setTimeout(() => lessons.openHouse(n), 400); } break; }
    case 'open-near': { const t = world.nearest(); if (t) interact(t); else toast('Con đi lại gần ngôi nhà hoặc một bạn nhé!'); break; }
    case 'review': lessons.openReview({ kind: 'owl' }); break;
    case 'jump': world.jump(); break;
    case 'plaza': world.toPlaza(); break;
    case 'zoom-in': world.cam.dist = Math.max(7, world.cam.dist - 3); break;
    case 'zoom-out': world.cam.dist = Math.min(32, world.cam.dist + 3); break;
    case 'wardrobe': wardrobe(); break;
    case 'shop': shop(); break;
    case 'map': mapPanel(); break;
    case 'parent': parentCorner(); break;
    case 'guide': guide(+el.dataset.i || 0); break;
    case 'guide-done': state.tutorial = true; save(); lessons.close(); if (!state.seen['intro:' + state.level]) { state.seen['intro:' + state.level] = 1; save(); storyIntro(level()); } break;
    case 'intro-next': storyIntro(level(), +el.dataset.i); break;
    case 'intro-done': lessons.close(); break;
    case 'gender': profile.gender = el.dataset.v; if (profile.gender === 'boy' && state.look.shirt === 0) state.look.shirt = 1; if (profile.gender === 'girl' && state.look.shirt === 1) state.look.shirt = 0; document.querySelectorAll('[data-key="shirt"]').forEach(b => b.classList.toggle('on', +b.dataset.v === state.look.shirt)); save(); document.querySelectorAll('[data-act="gender"]').forEach(b => b.classList.toggle('on', b === el)); applyLook(); break;
    case 'look': state.look[el.dataset.key] = +el.dataset.v; el.parentElement.querySelectorAll('.swatch').forEach(b => b.classList.toggle('on', b === el)); applyLook(); save(); break;
    case 'wear': { const id = el.dataset.id; if (id === 'none-hat') state.look.hat = 'none'; else if (id === 'none-pet') state.look.pet = 'none'; else { const it = SHOP.find(s => s.id === id); if (!it || !state.owned[id]) break; if (it.kind === 'hat') state.look.hat = state.look.hat === id ? 'none' : id; else state.look.pet = state.look.pet === id ? 'none' : id; } save(); applyLook(); const inShop = !!document.querySelector('.shop-grid'); inShop ? shop() : wardrobe(); break; }
    case 'buy': { const it = SHOP.find(s => s.id === el.dataset.id); if (!it || state.owned[it.id] || state.coins < it.cost) break; state.coins -= it.cost; state.owned[it.id] = today(); state.look[it.kind] = it.id; save(); applyLook(); hud(); chime(true, state.sound); toast(`${it.icon} Con đã có ${it.vi}!`); shop(); break; }
    case 'profile-save': {
      profile.name = cleanName($('#pf-name').value) || profile.name; saveProfile(profile); save(); applyLook(); hud();
      const first = el.dataset.first; lessons.close(); if (first) guide(0); break;
    }
    case 'go-level': goLevel(el.dataset.id); break;
    case 'cert': certificate(LEVELS.find(l => l.id === el.dataset.id)); break;
    case 'print': window.print(); break;
    case 'reset': if (confirm('Xóa toàn bộ tiến độ Thành phố của con và học lại từ đầu?')) { localStorage.removeItem('bong-city-v1'); location.reload(); } break;
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'pc-unlock') { state.unlockAll = e.target.checked; save(); }
  if (e.target.id === 'pc-sound') { state.sound = e.target.checked; save(); }
  if (e.target.id === 'pc-low') { const q = e.target.checked ? 'low' : 'high'; localStorage.setItem('bong-city-quality', q); world.setQuality(q); }
});

// ---------- boot ----------
(async function boot() {
  try { data = await loadCurriculum(); }
  catch { $('#loading').innerHTML = '<p>Chưa tải được bài học. Mẹ kiểm tra mạng rồi tải lại trang nhé.</p><button onclick="location.reload()">Tải lại</button>'; return; }
  if (typeof THREE === 'undefined') { $('#loading').innerHTML = '<p>Thiết bị chưa mở được thế giới 3D.</p>'; return; }
  const canvas = $('#scene');
  try { world = createWorld(canvas); } catch { $('#loading').innerHTML = '<p>Trình duyệt này chưa hỗ trợ đồ họa 3D (WebGL). Con dùng Chrome hoặc Safari mới nhé.</p><a href="../">← Về khu vườn</a>'; return; }
  lessons = createLessons({ panel: $('#panel'), toast, world, data, get state() { return state; }, get profile() { return profile; }, level, save, hud, refresh, onStar, nextUnit });
  if (!levelUnlocked(state, state.level, data.byLevel)) state.level = 'starters';
  const lv = level(); document.documentElement.style.setProperty('--accent', lv.accent);
  world.build(lv, data.byLevel[lv.id], state, look());
  if (localStorage.getItem('bong-city-quality') === 'low') world.setQuality('low');
  school=academy({world,panel:$('#panel'),profile,state,lessons,say:sayEn,chime:()=>chime(true,state.sound),toast,
    refresh:()=>{save();applyLook();world.refreshCrew();hud()},launch:mission=>playHop(true,mission)});
  outings=explorer(world,lessons,sayEn,()=>chime(true,state.sound),toast,mission=>playHop(true,mission));
  garden=island({world,state,lessons,panel:$('#panel'),say:sayEn,chime:()=>chime(true,state.sound),toast,
    launch:mission=>playHop(true,mission),refresh:()=>{save();applyLook();hud()},school,next:nextUnit,
    closet:back=>openCloset(world,look(),draft=>{Object.assign(state.look,draft);save();applyLook()},'bong',back),
    due:()=>dueWords(state,data.units.flatMap(u=>u.words).filter(v=>state.words[v.en])).length,review:()=>lessons.openReview({kind:'owl'}),gender:()=>profile.gender,study:unit=>lessons.openHouse(unit)});
  decorateCity();
  bindControls(canvas);
  const onResize = () => world.resize(); window.addEventListener('resize', onResize); onResize();
  hud();
  const clock = new THREE.Clock(); let last = 0;
  (function loop() { requestAnimationFrame(loop); const dt = Math.min(clock.getDelta(), 0.05); last += dt; if(world.preview)world.preview(last);else world.update(dt, last); })();
  $('#loading').remove();
  const params = new URLSearchParams(location.search);
  if(params.has('wallhop')) {
    playHop(!['island','practice','closet'].some(key=>params.has(key)));
    if(params.has('closet'))document.querySelector('#sky .sky-style')?.click();
  }
  else if(params.has('letter'))garden.letter(true);
  else if(params.has('journey'))garden.report();
  else if(params.has('myworld'))garden.home();
  else if(params.has('book'))garden.memory();
  else if(params.has('dreams'))garden.races();
  else if(params.has('academy'))school.home();
  else if(params.has('past'))school.past();
  else if(params.has('festival'))outings.resume();
  else if(params.has('explore'))outings.map();
  else if (params.get('guide') === '1') guide(0);
  else if (!state.tutorial) wardrobe(true);
  else if (!state.seen['intro:' + lv.id]) { state.seen['intro:' + lv.id] = 1; save(); storyIntro(lv); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopSound(); });
  cityFairy();
  window.__city = { get state() { return state; }, world, lessons, data };
})();
