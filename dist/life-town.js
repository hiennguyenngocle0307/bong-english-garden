import { townItems, townItemByRef, townCharacters, townCharacterById, townLocations, townLocationById, townChapters, shopCategories, palettes, hairNames, bottomNames, boardLessons, extraWear, sayChecks, townStories, giftPool } from "./life-town-data.js?v=life-town-sync-20261205-r1";
import { charSVG, sceneSVG, mapHTML } from "./life-town-art.js?v=life-town-sync-20261205-r1";
import { createPlay, sanitizePlay } from "./life-town-play.js?v=life-town-sync-20261205-r1";
const townStoryById = Object.fromEntries(townStories.map((tale) => [tale.id, tale]));
const allTasks = () => [...townChapters.flatMap((c) => c.tasks), ...townStories.flatMap((t) => t.tasks)];
const SECRET_TOTAL = townLocations.reduce((n, l) => n + (l.secrets || []).length, 0);

const MAX_SCENE = 48, MAX_BAG = 12, START_COINS = 20;
const clone = (value) => JSON.parse(JSON.stringify(value));
const int = (value, min, max, fallback) => Number.isInteger(value) && value >= min && value <= max ? value : fallback;
const num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const list = (value) => Array.isArray(value) ? value.filter((entry) => typeof entry === "string") : [];

function cleanLook(raw, base) {
  const look = { ...clone(base), ...(raw && typeof raw === "object" ? raw : {}) };
  look.skin = int(look.skin, 0, palettes.skin.length - 1, base.skin);
  look.hairColor = int(look.hairColor, 0, palettes.hair.length - 1, base.hairColor);
  for (const key of ["top", "bottomColor", "shoes"]) look[key] = int(look[key], 0, palettes.cloth.length - 1, base[key]);
  if (!hairNames[look.hair]) look.hair = base.hair;
  if (!bottomNames[look.bottom]) look.bottom = base.bottom;
  const wear = look.wear && typeof look.wear === "object" ? look.wear : {};
  look.wear = {};
  for (const slot of ["head", "face"]) {
    const ref = wear[slot];
    if ((townItemByRef[ref]?.wear === slot) || (extraWear[ref]?.wear === slot)) look.wear[slot] = ref;
  }
  return look;
}

export function sanitizeLifeTown(value = {}) {
  const v = value && typeof value === "object" ? value : {};
  let uid = 1;
  const chars = {};
  for (const c of townCharacters) chars[c.id] = cleanLook(v.chars?.[c.id], c.look);
  const seen = new Set();
  const cleanThing = (raw) => {
    if (!raw || typeof raw !== "object") return null;
    const k = raw.k === "c" ? "c" : "i";
    if (k === "c" ? !townCharacterById[raw.r] || seen.has(raw.r) : !townItemByRef[raw.r]) return null;
    if (k === "c") seen.add(raw.r);
    return { u: 0, k, r: raw.r, x: clamp(num(raw.x, 50), 2, 98), y: clamp(num(raw.y, 70), 3, 99), h: Number.isInteger(raw.h) ? raw.h : null, b: int(raw.b, 0, 2, 0), old: raw.u };
  };
  const fresh = !v.scenes || typeof v.scenes !== "object";
  const scenes = {};
  for (const loc of townLocations) {
    const source = fresh ? loc.seed.map((s) => s.char ? { k: "c", r: s.char, x: s.x, y: s.y } : { k: "i", r: s.ref, x: s.x, y: s.y }) : (Array.isArray(v.scenes[loc.id]) ? v.scenes[loc.id] : []);
    scenes[loc.id] = source.map(cleanThing).filter(Boolean).slice(0, MAX_SCENE);
  }
  const bag = (fresh ? [] : Array.isArray(v.bag) ? v.bag : []).map(cleanThing).filter(Boolean).slice(0, MAX_BAG).map((t) => ({ ...t, h: null }));
  // Every character lives in exactly one place.
  for (const loc of townLocations) for (const s of loc.seed) if (s.char && !seen.has(s.char)) { seen.add(s.char); scenes[loc.id].push({ u: 0, k: "c", r: s.char, x: s.x, y: s.y, h: null, old: null }); }
  for (const c of townCharacters) if (!seen.has(c.id)) { seen.add(c.id); scenes.home.push({ u: 0, k: "c", r: c.id, x: 50, y: 92, h: null, old: null }); }
  for (const things of [...Object.values(scenes), bag]) {
    const map = new Map();
    for (const t of things) { t.u = uid++; if (t.old != null) map.set(t.old, t.u); }
    for (const t of things) { t.h = t.k === "i" && t.h != null && map.has(t.h) ? map.get(t.h) : null; delete t.old; }
    for (const t of things) if (t.h != null && !things.some((o) => o.u === t.h && o.k === "c")) t.h = null;
  }
  const chapter = int(v.chapter, 0, townChapters.length, 0);
  return {
    coins: Math.max(0, Math.round(num(v.coins, START_COINS))),
    chapter,
    introSeen: int(v.introSeen, -1, townChapters.length, -1),
    done: list(v.done),
    events: list(v.events).slice(-1500),
    words: list(v.words),
    created: !!v.created,
    loc: townLocationById[v.loc] ? v.loc : null,
    lamp: !!v.lamp,
    board: int(v.board, 0, boardLessons.length - 1, 0),
    spawn: v.spawn && typeof v.spawn === "object" ? Object.fromEntries(Object.entries(v.spawn).filter(([, n]) => Number.isInteger(n) && n >= 0)) : {},
    chore: v.chore && townItemByRef[v.chore.ref] && townCharacterById[v.chore.char] && townLocationById[v.chore.loc] ? { ref: v.chore.ref, char: v.chore.char, loc: v.chore.loc } : null,
    chores: Math.max(0, Math.round(num(v.chores, 0))),
    story: townStoryById[v.story] ? v.story : null,
    sdone: list(v.sdone),
    sev: list(v.sev).slice(-120),
    storyDone: list(v.storyDone).filter((id) => townStoryById[id]),
    giftDay: typeof v.giftDay === "string" ? v.giftDay : "",
    ...sanitizePlay(v),
    chars, scenes, bag, nextUid: uid,
  };
}

export function createLifeTown(ctx) {
  let p = sanitizeLifeTown(ctx.progress?.());
  let overlay = null; // {type, ...}
  let shopCat = "food";
  let drag = null;
  let recognition = null;
  let bubbleTimer = 0;
  let shownOverlay = "";
  const e = ctx.escapeHTML;
  const $ = (selector, root = document) => root.querySelector(selector);
  const familyMembers = [{ id: "mom", name: "Mẹ Hiền" }, { id: "dad", name: "Ba Thắng" }, { id: "bong", name: "Bông" }, { id: "sua", name: "Sữa" }];
  function familyStickers(className = "") {
    if (!ctx.familyPhotos) return "";
    return familyMembers.map(({ id, name }) => ctx.familyPhotos.sticker(id, `ltown-family-photo ${className}`, name)).join("");
  }

  const save = () => ctx.save(JSON.parse(JSON.stringify(p)));
  const loc = () => (p.loc ? townLocationById[p.loc] : null);
  const unlocked = (place) => place.chapter <= p.chapter;
  const thingsAt = (id) => p.scenes[id] || [];
  const findThing = (uid) => {
    for (const [id, things] of Object.entries(p.scenes)) { const t = things.find((x) => x.u === uid); if (t) return { t, where: id, things }; }
    const t = p.bag.find((x) => x.u === uid);
    return t ? { t, where: "bag", things: p.bag } : null;
  };
  const charThing = (charId) => { for (const [where, things] of [...Object.entries(p.scenes), ["bag", p.bag]]) { const t = things.find((x) => x.k === "c" && x.r === charId); if (t) return { t, where }; } return null; };
  const event = (key) => { if (!p.events.includes(key)) p.events.push(key); p.events = p.events.slice(-1500); if (p.story && !p.sev.includes(key)) p.sev.push(key); play.onEvent(key); };
  const has = (key, scoped = false) => (scoped ? p.sev : p.events).includes(key);
  const secretsFound = () => p.events.filter((k) => k.startsWith("secret:")).length;
  const activeTale = () => (p.story ? townStoryById[p.story] : null);
  const today = () => new Date().toLocaleDateString("en-CA");
  const learn = (key) => { if (!p.words.includes(key)) p.words.push(key); };
  const itemName = (ref) => townItemByRef[ref] || extraWear[ref] || { emoji: "✨", en: ref, vi: ref };
  const commit = () => { save(); checkProgress(); save(); render(); };
  // The play layer (wishes, jobs, machines, puzzles) lives in life-town-play.js.
  const play = createPlay({
    p: () => p, e, $, MAX_SCENE, zoneHas: (t, z) => zoneHas(t, z),
    thingsAt, findThing, charThing, event, has, learn, loc, unlocked,
    speak: (t) => speak(t), bubble: (el, en, vi) => bubble(el, en, vi), toast: (m) => ctx.toast(m),
    hearts: (el) => hearts(el), celebrate: () => celebrate(), giveItem: (r) => giveItem(r),
    save: () => save(), checkProgress: () => checkProgress(), render: () => render(), commit, pendingGives: () => pendingGives(),
    setOverlay: (o) => { overlay = o; }, busy: () => !!drag || !!overlay,
  });

  // ---------- voice ----------
  function speak(text) {
    if (!text || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    const u = new SpeechSynthesisUtterance(String(text).replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, ""));
    u.lang = "en-GB"; u.rate = 0.88; u.pitch = 1.06;
    const voices = window.speechSynthesis.getVoices?.() || [];
    const voice = voices.find((v) => /google.*english|microsoft.*natural|samantha|karen/i.test(v.name) && /^en/i.test(v.lang)) || voices.find((v) => /^en[-_]GB/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
    if (voice) u.voice = voice;
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
  }

  // ---------- tasks ----------
  const zoneHas = (t, zone) => zone && t.x >= zone.x && t.x <= zone.x + zone.w && t.y >= zone.y && t.y <= zone.y + zone.h;
  const heldBy = (item) => { if (item.h == null) return null; const owner = findThing(item.h); return owner?.t.k === "c" ? owner.t.r : null; };
  const allThings = () => [...Object.values(p.scenes).flat(), ...p.bag];
  function taskMet(task, scoped = false) {
    switch (task.kind) {
      case "create": return p.created;
      case "visit": return has(`visit:${task.loc}`, scoped);
      case "putchar": { const zone = townLocationById[task.loc]?.zones[task.zone]; return thingsAt(task.loc).some((t) => t.k === "c" && t.r === task.char && zoneHas(t, zone)); }
      case "event": return has(task.key, scoped);
      case "cook": return has(`cook:${task.ref}`, scoped);
      case "secret": return has(`secret:${task.loc}:${task.id2}`);
      case "secrets": return secretsFound() >= task.n;
      case "place": { const zone = townLocationById[task.loc]?.zones[task.zone]; return thingsAt(task.loc).some((t) => t.k === "i" && t.r === task.ref && t.h == null && zoneHas(t, zone)); }
      case "give": return allThings().some((t) => t.k === "i" && t.r === task.ref && heldBy(t) === task.char);
      case "feed": return has(`feed:${task.pet}:${task.ref}`, scoped);
      case "wear": return Object.values(p.chars[task.char]?.wear || {}).includes(task.ref);
      case "style": return p.chars[task.char]?.[task.key] === task.value;
      case "near": { const here = thingsAt(task.loc).filter((t) => t.k === "i"); return here.some((a) => a.r === task.ref && here.some((b) => b !== a && b.r === task.other && Math.hypot(a.x - b.x, (a.y - b.y) * 9 / 16) < 8)); }
      case "at": return thingsAt(task.loc).some((t) => t.k === "i" && t.r === task.ref);
      case "gather": return task.chars.every((c) => thingsAt(task.loc).some((t) => t.k === "c" && t.r === c));
      case "buy": return has(`buy:${task.ref}`, scoped);
      case "tap": return has(`tap:${task.loc}:${task.spot}`, scoped);
      case "say": return has(`say:${task.id}`);
      default: return false;
    }
  }
  function applyArrivals(chapter) {
    for (const move of chapter?.arrive || []) {
      const found = charThing(move.char);
      if (!found || found.where === move.loc) continue;
      const source = found.where === "bag" ? p.bag : p.scenes[found.where];
      source.splice(source.indexOf(found.t), 1);
      for (const t of source) if (t.h === found.t.u) t.h = null;
      p.scenes[move.loc].push({ ...found.t, x: move.x, y: move.y });
    }
  }
  function checkProgress() {
    const chapter = townChapters[p.chapter];
    let gained = [];
    if (chapter) {
      for (const task of chapter.tasks) if (!p.done.includes(task.id) && taskMet(task)) { p.done.push(task.id); p.coins += task.coins || 5; gained.push(task); }
      if (chapter.tasks.every((task) => p.done.includes(task.id))) {
        p.coins += chapter.reward;
        p.chapter++;
        applyArrivals(townChapters[p.chapter]);
        overlay = { type: "story", mode: "done", index: p.chapter - 1 };
        speak(chapter.done[0]);
      }
    }
    const tale = activeTale();
    if (tale && !overlay?.type?.match(/^(story|tale)$/)) {
      for (const task of tale.tasks) if (!p.sdone.includes(task.id) && taskMet(task, true)) { p.sdone.push(task.id); p.coins += task.coins || 5; gained.push(task); }
      if (tale.tasks.every((task) => p.sdone.includes(task.id))) {
        const first = !p.storyDone.includes(tale.id);
        p.coins += first ? tale.reward : 5;
        if (first) { p.storyDone.push(tale.id); giveItem(tale.gift); }
        p.story = null; p.sdone = []; p.sev = [];
        overlay = { type: "tale", id: tale.id, mode: "done", first };
        speak(tale.done[0]);
      }
    }
    if (p.chore && allThings().some((t) => t.k === "i" && t.r === p.chore.ref && heldBy(t) === p.chore.char)) {
      const name = townCharacterById[p.chore.char].en;
      p.coins += 5; p.chores++; p.chore = null;
      ctx.toast(`🪙 +5 xu! ${name} says: Thank you, Bông!`);
      if (!overlay) speak(`Thank you, Bông!`);
    }
    if (gained.length && overlay?.type !== "story" && overlay?.type !== "tale") {
      ctx.toast(`⭐ Giỏi quá! ${gained.map((t) => t.en).join(" · ")} (+${gained.reduce((sum, t) => sum + (t.coins || 5), 0)} xu)`);
      speak(["Well done!", "Great job!", "Super!", "Wonderful!"][p.done.length % 4]);
      celebrate();
    }
    return gained.length;
  }
  function celebrate() {
    const scene = $(".ltown-scene");
    if (!scene) return;
    for (let i = 0; i < 10; i++) {
      const star = document.createElement("span");
      star.className = "ltown-confetti"; star.textContent = ["⭐", "✨", "💖", "🌟"][i % 4];
      star.style.left = `${10 + Math.random() * 80}%`; star.style.animationDelay = `${i * 60}ms`;
      scene.appendChild(star); setTimeout(() => star.remove(), 1800);
    }
  }

  function giveItem(ref, preferScene = false) {
    if (!townItemByRef[ref]) return;
    const t = { u: p.nextUid++, k: "i", r: ref, x: 40 + Math.random() * 20, y: 72 + Math.random() * 10, h: null };
    if (preferScene && p.loc && thingsAt(p.loc).length < MAX_SCENE) thingsAt(p.loc).push(t);
    else if (p.bag.length < MAX_BAG) p.bag.push(t);
    else thingsAt(p.loc || "home").push(t);
    learn(ref);
  }

  // Things Bông has been asked to give someone right now (chapter, story, chore), not yet given.
  function pendingGives() {
    const out = [];
    const chapter = townChapters[p.chapter];
    if (chapter) for (const t of chapter.tasks) if (t.kind === "give" && !p.done.includes(t.id)) out.push({ char: t.char, ref: t.ref, from: "chapter" });
    const tale = activeTale();
    if (tale) for (const t of tale.tasks) if (t.kind === "give" && !p.sdone.includes(t.id)) out.push({ char: t.char, ref: t.ref, from: "story" });
    if (p.chore) out.push({ char: p.chore.char, ref: p.chore.ref, from: "chore" });
    return out.filter((g) => !allThings().some((t) => t.k === "i" && t.r === g.ref && heldBy(t) === g.char));
  }

  // ---------- chores ----------
  function newChore() {
    const place = loc();
    if (!place) return;
    const people = thingsAt(place.id).filter((t) => t.k === "c" && t.r !== "bong").map((t) => t.r);
    if (!people.length) { p.chore = null; ctx.toast("Ở đây chưa có ai. Con đến nơi có bạn bè nhé!"); return; }
    const pool = [...new Set([...place.hotspots.flatMap((h) => h.spawn || []), ...thingsAt(place.id).filter((t) => t.k === "i" && !townItemByRef[t.r].pet).map((t) => t.r)])];
    if (!pool.length) { p.chore = null; return; }
    const ref = pool[Math.floor(Math.random() * pool.length)];
    const char = people[Math.floor(Math.random() * people.length)];
    p.chore = { ref, char, loc: place.id };
    speak(`Please give the ${townItemByRef[ref].en} to ${townCharacterById[char].en}.`);
  }

  // ---------- rendering ----------
  function lookOf(charId) { return p.chars[charId] || townCharacterById[charId].look; }
  // One picture per person everywhere (scene, story cards, bag, lists): the family photo
  // sticker when the family has one, otherwise the drawn character.
  const FAMILY = { mom: "mom", dad: "dad", bong: "bong", bin: "sua", nam: "uncleNam" };
  function photoOf(charId) {
    const id = FAMILY[charId];
    if (!id || !ctx.familyPhotos) return "";
    const html = ctx.familyPhotos.sticker(id, "", townCharacterById[charId]?.name || "");
    return /<img[\s>]/.test(html) ? id : "";
  }
  function portraitHTML(charId, mood = "", className = "") {
    const id = photoOf(charId);
    return id ? ctx.familyPhotos.sticker(id, className, townCharacterById[charId].name) : charSVG(lookOf(charId), mood);
  }
  function thingHTML(t, children = "", sleeping = false) {
    if (t.k === "c") {
      const c = townCharacterById[t.r], lk = lookOf(t.r);
      const wear = ["head", "face"].map((slot) => lk.wear?.[slot] && !extraWear[lk.wear[slot]]?.svg ? `<span class="ltown-wear-${slot}">${itemName(lk.wear[slot]).emoji}</span>` : "").join("");
      const x = loc() ? play.charExtras(t, loc()) : { mood: "", cls: "", html: "" };
      const mood = sleeping ? "sleepy" : x.mood;
      const familyId = photoOf(t.r) ? FAMILY[t.r] : "";
      const portrait = portraitHTML(t.r, mood, "ltown-home-portrait");
      return `<div class="ltown-thing ltown-char ${familyId ? "ltown-family-character" : ""} ${c.small ? "small" : ""} ${sleeping ? "sleeping" : ""} ${x.cls} ${mood ? `mood-${mood}` : ""}" data-uid="${t.u}" style="left:${t.x}%;top:${t.y}%;z-index:${Math.round(t.y * 10)}" role="img" aria-label="${e(c.en)}">${portrait}${wear}<span class="ltown-name">${e(c.name)}</span>${sleeping ? `<span class="ltown-zzz" aria-hidden="true">💤</span>` : x.html}${children}</div>`;
    }
    const item = townItemByRef[t.r];
    const style = t.h == null ? `left:${t.x}%;top:${t.y}%;z-index:${Math.round(t.y * 10)}` : "";
    return `<div class="ltown-thing ltown-item ${item.pet ? "ltown-pet" : ""} ${t.h != null ? "held" : ""} ${t.b ? `bite-${t.b}` : ""}" data-uid="${t.u}" style="${style}" role="img" aria-label="${e(item.en)}">${play.face(t.r)}</div>`;
  }
  function sceneThingsHTML(place) {
    const things = thingsAt(place.id);
    const bed = place.zones.bed;
    return things.filter((t) => t.h == null).map((t) => thingHTML(t, t.k === "c" ? things.filter((x) => x.h === t.u).map((x) => thingHTML(x)).join("") : "", t.k === "c" && zoneHas(t, bed))).join("");
  }
  function activeZones(place) {
    const chapter = townChapters[p.chapter], tale = activeTale();
    const open = [...(chapter ? chapter.tasks.filter((t) => !p.done.includes(t.id)) : []), ...(tale ? tale.tasks.filter((t) => !p.sdone.includes(t.id)) : [])];
    const seen = new Set();
    return open.filter((t) => (t.kind === "place" || t.kind === "putchar") && t.loc === place.id && !seen.has(t.zone) && seen.add(t.zone)).map((t) => {
      const z = place.zones[t.zone];
      return `<div class="ltown-zone" style="left:${z.x}%;top:${z.y}%;width:${z.w}%;height:${z.h}%"><span>${e(z.en)} · ${e(z.vi)}</span></div>`;
    }).join("");
  }
  function hotspotsHTML(place) {
    return place.hotspots.map((h) => `<button class="ltown-hot ${h.light && p.lamp ? "on" : ""}" style="left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%" data-action="ltown-hot" data-spot="${h.id}" aria-label="${e(h.en)} · ${e(h.vi)}"><i>✨</i></button>`).join("");
  }
  function secretsHTML(place) {
    return (place.secrets || []).filter((sec) => !has(`secret:${place.id}:${sec.id}`)).map((sec) => `<button class="ltown-secret" style="left:${sec.x}%;top:${sec.y}%;width:${sec.w}%;height:${sec.h}%" data-action="ltown-secret" data-id="${sec.id}" aria-label="Một chỗ bí mật"></button>`).join("");
  }
  function boardHTML(place) {
    if (place.id !== "school") return "";
    const [en, vi] = boardLessons[p.board];
    return `<div class="ltown-board-text"><b>${e(en)}</b><small>${e(vi)}</small></div>`;
  }
  function bagHTML() {
    const slots = p.bag.map((t) => {
      const label = t.k === "c" ? townCharacterById[t.r].en : townItemByRef[t.r].en;
      const face = t.k === "c" ? `<span class="ltown-bag-face">${portraitHTML(t.r)}</span>` : play.face(t.r);
      return `<button data-action="ltown-unbag" data-uid="${t.u}" title="${e(label)}" aria-label="Lấy ${e(label)} ra">${face}</button>`;
    }).join("");
    const empty = Array.from({ length: Math.max(0, 6 - p.bag.length) }, () => `<span class="ltown-slot-empty"></span>`).join("");
    return `<div class="ltown-bag" id="ltown-bag"><div class="ltown-bag-label">🎒<b>Túi đồ</b><small>${p.bag.length}/${MAX_BAG}</small></div><div class="ltown-bag-slots">${slots}${empty}</div><div class="ltown-trash" id="ltown-trash" title="Thùng rác: kéo đồ vật vào đây">🗑️</div></div>`;
  }
  function taskLine(task, doneList = p.done) {
    const done = doneList.includes(task.id);
    const place = task.loc && townLocationById[task.loc];
    let button = "";
    if (!done) {
      if (task.kind === "say") button = `<button class="ltown-mini" data-action="ltown-say" data-task="${task.id}">🎤 Nói</button>`;
      else if (task.kind === "create") button = `<button class="ltown-mini" data-action="ltown-style" data-char="bong">🎨 Tạo</button>`;
      else if (task.kind === "secrets") button = `<button class="ltown-mini" data-action="ltown-secrets">🔍 Gợi ý</button>`;
      else if (place && p.loc !== place.id) button = `<button class="ltown-mini" data-action="ltown-go" data-loc="${place.id}">${place.emoji} Đi</button>`;
    }
    return `<li class="${done ? "done" : ""}"><span class="ltown-check">${done ? "✅" : "⭐"}</span><div><b>${e(task.en)} <button class="ltown-speak" data-action="ltown-speak" data-text="${e(task.en)}" aria-label="Nghe">🔊</button></b><small>${e(task.vi)}</small>${!done && task.hint ? `<em>💡 ${e(task.hint)}</em>` : ""}</div>${button}</li>`;
  }
  function storyPanel() {
    const chapter = townChapters[p.chapter];
    if (!chapter) return `<section class="ltown-card ltown-story-card finished"><span>🎉 HOÀN THÀNH CÂU CHUYỆN</span><h3>Sunny Hill is yours!</h3><p>Con đã giúp cả thị trấn. Giờ con tự do chơi, mua sắm, trang trí nhà và làm việc vặt để kiếm xu nhé.</p></section>`;
    const doneCount = chapter.tasks.filter((t) => p.done.includes(t.id)).length;
    return `<section class="ltown-card ltown-story-card"><span>📖 CHƯƠNG ${p.chapter + 1}/${townChapters.length} · ${e(townLocationById[chapter.loc].emoji)}</span><h3>${e(chapter.title)}</h3><small>${e(chapter.vi)} · ${doneCount}/${chapter.tasks.length} nhiệm vụ · 🪙 thưởng ${chapter.reward}</small><div class="ltown-progress"><i style="width:${(doneCount / chapter.tasks.length) * 100}%"></i></div><ol class="ltown-tasks">${chapter.tasks.map((t) => taskLine(t)).join("")}</ol><button class="ltown-link" data-action="ltown-story">💬 Nghe lại câu chuyện</button></section>`;
  }
  function talePanel() {
    const tale = activeTale();
    if (tale) {
      const n = tale.tasks.filter((t) => p.sdone.includes(t.id)).length;
      return `<section class="ltown-card ltown-tale-card"><span>📚 CÂU CHUYỆN · ${tale.emoji} ${e(townLocationById[tale.loc].vi)}</span><h3>${e(tale.title)}</h3><small>${e(tale.vi)} · ${n}/${tale.tasks.length} bước · 🎁 ${townItemByRef[tale.gift]?.emoji || ""} + 🪙 ${tale.reward}</small><div class="ltown-progress tale"><i style="width:${(n / tale.tasks.length) * 100}%"></i></div><ol class="ltown-tasks">${tale.tasks.map((t) => taskLine(t, p.sdone)).join("")}</ol><div class="ltown-row"><button class="ltown-link" data-action="ltown-tale-intro">💬 Nghe lại</button><button class="ltown-link" data-action="ltown-tale-quit">✖ Dừng câu chuyện</button></div></section>`;
    }
    const ready = townStories.filter((t) => p.chapter >= t.unlock).length;
    return `<section class="ltown-card ltown-tale-card"><span>📚 CÂU CHUYỆN SUNNY HILL</span><h3>Chọn một câu chuyện</h3><small>Đã xong ${p.storyDone.length}/${townStories.length} · đang mở ${ready} truyện</small><button class="ltown-mini wide" data-action="ltown-tales">📚 Xem các câu chuyện</button></section>`;
  }
  function chorePanel() {
    const place = loc();
    if (!place) return "";
    if (p.chore) {
      const c = townCharacterById[p.chore.char], item = townItemByRef[p.chore.ref], where = townLocationById[p.chore.loc];
      return `<section class="ltown-card ltown-chore"><span>🧺 VIỆC VẶT · +5 XU</span><b>Give the ${e(item.en)} to ${e(c.en)}. <button class="ltown-speak" data-action="ltown-speak" data-text="Give the ${e(item.en)} to ${e(c.en)}." aria-label="Nghe">🔊</button></b><small>${item.emoji} Đưa ${e(item.vi)} cho ${e(c.name)}${p.chore.loc !== place.id ? ` (ở ${e(where.vi)})` : ""}.</small><button class="ltown-link" data-action="ltown-chore">🔄 Đổi việc khác</button></section>`;
    }
    return `<section class="ltown-card ltown-chore"><span>🧺 VIỆC VẶT · +5 XU</span><small>Giúp mọi người để kiếm thêm xu mua đồ. Đã làm: ${p.chores} việc.</small><button class="ltown-mini wide" data-action="ltown-chore">Nhận việc mới</button></section>`;
  }
  function toolsPanel() {
    const place = loc();
    return `<section class="ltown-card ltown-tools">${place ? `<button data-action="ltown-pick">👗 Thay đồ · làm tóc</button>` : `<button data-action="ltown-style" data-char="bong">👗 Nhân vật của Bông</button>`}<button data-action="ltown-shop" ${place?.id === "market" ? "" : "disabled title=\"Đến chợ Sunny để mua sắm\""}>🛒 Cửa hàng${place?.id === "market" ? "" : " (ở chợ)"}</button><button data-action="ltown-words">📖 Sổ từ · ${p.words.length}</button><button data-action="ltown-secrets">🔍 Bí mật · ${secretsFound()}/${SECRET_TOTAL}</button><button data-action="ltown-gift" class="${p.giftDay === today() ? "" : "ltown-gift-ready"}">🎁 ${p.giftDay === today() ? "Mai có quà mới" : "Quà hôm nay!"}</button>${play.toolButtons()}${place ? `<button data-action="ltown-map">🗺️ Bản đồ thị trấn</button>` : ""}</section><p class="ltown-tip">💡 Ai có bong bóng trên đầu là đang cần Bông giúp: chạm để nghe họ nói. Chạm tủ, kệ, giỏ để <b>chọn đồ</b>. Kéo đồ ăn thả vào người để <b>cho ăn</b> (chạm người đó để cắn từng miếng), thả vào máy xay hay lò để <b>nấu</b>. Đặt bạn vào bồn tắm, xích đu, máy X-quang, cân, giường… để xem điều gì xảy ra. Chạm khắp nơi để tìm 🔍 bí mật!</p>`;
  }
  function placeView() {
    const place = loc();
    return `<div class="ltown-body"><section class="ltown-stage"><div class="ltown-scene" data-loc="${place.id}">${sceneSVG(place.id)}${place.id === "home" && p.lamp ? `<div class="ltown-glow"></div>` : ""}${boardHTML(place)}${hotspotsHTML(place)}${secretsHTML(place)}${activeZones(place)}${sceneThingsHTML(place)}${play.sceneHTML(place)}<div class="ltown-place-tag">${place.emoji} <b>${e(place.en)}</b> <small>${e(place.vi)}</small></div></div><p class="ltown-rotate">📱 Xoay ngang điện thoại để thị trấn to hơn nhé!</p>${bagHTML()}</section><aside class="ltown-side">${storyPanel()}${play.sideHTML(place)}${talePanel()}${chorePanel()}${toolsPanel()}</aside></div>`;
  }
  function mapView() {
    return `<div class="ltown-body"><section class="ltown-stage"><div class="ltown-map-wrap">${mapHTML(townLocations, unlocked, null, e)}<div class="ltown-map-title">🗺️ <b>Sunny Hill Town</b> <small>Chạm vào một ngôi nhà để vào chơi</small></div></div>${bagHTML()}</section><aside class="ltown-side">${storyPanel()}${talePanel()}${toolsPanel()}</aside></div>`;
  }
  function swatches(key, colours, current) {
    return colours.map((c, i) => `<button class="ltown-swatch ${current === i ? "on" : ""}" style="--c:${c}" data-action="ltown-look" data-key="${key}" data-val="${i}" aria-label="màu ${i + 1}"></button>`).join("");
  }
  function overlayHTML() {
    if (!overlay) { shownOverlay = ""; return ""; }
    let body = "";
    if (overlay.type === "story") {
      const chapter = townChapters[overlay.index];
      const [en, vi] = overlay.mode === "done" ? chapter.done : chapter.story;
      const speaker = townCharacterById[chapter.speaker];
      const last = overlay.mode === "done" && overlay.index === townChapters.length - 1;
      body = `<div class="ltown-dialog ltown-story"><div class="ltown-story-char">${portraitHTML(chapter.speaker)}</div><div><span>${overlay.mode === "done" ? `🎉 HOÀN THÀNH CHƯƠNG ${overlay.index + 1} · +${chapter.reward} XU` : `📖 CHƯƠNG ${overlay.index + 1} · ${e(chapter.title.toUpperCase())}`}</span><h2>${e(speaker.en)}</h2><p class="en">“${e(en)}”</p><p class="vi">${e(vi)}</p><div class="ltown-story-family"><small>Gia đình mình luôn cổ vũ Bông 💛</small><div>${familyStickers("story")}</div></div><div class="ltown-row"><button class="ltown-mini" data-action="ltown-speak" data-text="${e(en)}">🔊 Nghe</button><button class="ltown-primary" data-action="ltown-story-next">${overlay.mode === "done" ? (last ? "🎉 Chơi tự do" : "Chương tiếp theo ▶") : "Bắt đầu ▶"}</button></div></div></div>`;
    } else if (overlay.type === "creator") {
      const c = townCharacterById[overlay.char], lk = lookOf(overlay.char);
      const worn = ["head", "face"].filter((slot) => lk.wear[slot]).map((slot) => `<button class="ltown-mini" data-action="ltown-unwear" data-slot="${slot}">${itemName(lk.wear[slot]).emoji} Tháo ${e(itemName(lk.wear[slot]).vi)}</button>`).join("");
      body = `<div class="ltown-dialog ltown-creator"><div class="ltown-creator-preview"><div class="ltown-avatar">${charSVG(lk)}${["head", "face"].map((slot) => lk.wear[slot] && !extraWear[lk.wear[slot]]?.svg ? `<span class="ltown-wear-${slot}">${itemName(lk.wear[slot]).emoji}</span>` : "").join("")}</div><b>${e(c.name)}</b><button class="ltown-mini" data-action="ltown-random">🎲 Ngẫu nhiên</button></div><div class="ltown-creator-opts"><h2>${overlay.char === "bong" && !p.created ? "Tạo nhân vật của con" : `Thay đồ cho ${e(c.name)}`}</h2>
        <label>Skin · Màu da</label><div class="ltown-row">${swatches("skin", palettes.skin, lk.skin)}</div>
        <label>Hair · Kiểu tóc</label><div class="ltown-row">${Object.entries(hairNames).map(([id, vi]) => `<button class="ltown-chip ${lk.hair === id ? "on" : ""}" data-action="ltown-look" data-key="hair" data-val="${id}">${e(vi)}</button>`).join("")}</div>
        <label>Hair colour · Màu tóc</label><div class="ltown-row">${swatches("hairColor", palettes.hair, lk.hairColor)}</div>
        <label>T-shirt · Màu áo</label><div class="ltown-row">${swatches("top", palettes.cloth, lk.top)}</div>
        <label>Skirt / trousers · Váy hay quần</label><div class="ltown-row">${Object.entries(bottomNames).map(([id, vi]) => `<button class="ltown-chip ${lk.bottom === id ? "on" : ""}" data-action="ltown-look" data-key="bottom" data-val="${id}">${e(vi)}</button>`).join("")}${swatches("bottomColor", palettes.cloth, lk.bottomColor)}</div>
        <label>Shoes · Giày</label><div class="ltown-row">${swatches("shoes", palettes.cloth, lk.shoes)}</div>
        ${worn ? `<label>Phụ kiện đang đeo</label><div class="ltown-row">${worn}</div>` : `<p class="ltown-note">👑 Mẹo: kéo mũ, nơ, kính… thả lên người để đeo.</p>`}
        <div class="ltown-row end"><button class="ltown-primary" data-action="ltown-close">Xong ✓</button></div></div></div>`;
    } else if (overlay.type === "pick") {
      const here = thingsAt(p.loc).filter((t) => t.k === "c");
      body = `<div class="ltown-dialog"><h2>Chọn bạn để thay đồ</h2><div class="ltown-pick">${here.length ? here.map((t) => `<button data-action="ltown-style" data-char="${t.r}">${portraitHTML(t.r)}<b>${e(townCharacterById[t.r].name)}</b></button>`).join("") : "<p>Ở đây chưa có ai. Lấy bạn ra từ túi 🎒 nhé.</p>"}</div><div class="ltown-row end"><button class="ltown-mini" data-action="ltown-close">Đóng</button></div></div>`;
    } else if (overlay.type === "shop") {
      const items = townItems.filter((item) => item.cat === shopCat && item.price);
      body = `<div class="ltown-dialog ltown-shop"><div class="ltown-shop-head"><h2>🛒 Sunny Market</h2><b class="ltown-coins">🪙 ${p.coins}</b></div><div class="ltown-row">${shopCategories.map((c) => `<button class="ltown-chip ${shopCat === c.id ? "on" : ""}" data-action="ltown-shopcat" data-cat="${c.id}">${e(c.label)}</button>`).join("")}</div><div class="ltown-shop-grid">${items.map((item) => `<button data-action="ltown-buy" data-ref="${item.ref}" ${p.coins < item.price ? "class=\"poor\"" : ""}><span>${item.emoji}</span><b>${e(item.en)}</b><small>${e(item.vi)}</small><em>🪙 ${item.price}</em></button>`).join("")}</div><p class="ltown-note">Đồ mua sẽ đặt trên quầy. Kéo vào túi 🎒 để mang về nhà. Hết xu? Làm nhiệm vụ và việc vặt nhé!</p><div class="ltown-row end"><button class="ltown-primary" data-action="ltown-close">Xong</button></div></div>`;
    } else if (overlay.type === "words") {
      const entries = p.words.map((key) => {
        if (key.startsWith("spot:")) { const [, l, s] = key.split(":"); const h = townLocationById[l]?.hotspots.find((x) => x.id === s); return h && { emoji: townLocationById[l].emoji, en: h.en, vi: h.vi }; }
        return townItemByRef[key];
      }).filter(Boolean);
      const total = townItems.length + townLocations.reduce((sum, l) => sum + l.hotspots.length, 0);
      body = `<div class="ltown-dialog ltown-words"><h2>📖 Sổ từ của Bông</h2><p>Con đã học <b>${entries.length}</b>/${total} từ. Chạm vào đồ vật trong thị trấn để thêm từ mới.</p><div class="ltown-word-grid">${entries.map((w) => `<button data-action="ltown-speak" data-text="${e(w.en)}"><span>${w.emoji}</span><b>${e(w.en)}</b><small>${e(w.vi)}</small></button>`).join("") || "<p>Chưa có từ nào. Đi chạm thử đồ vật nhé!</p>"}</div><div class="ltown-row end"><button class="ltown-primary" data-action="ltown-close">Đóng</button></div></div>`;
    } else if (overlay.type === "say") {
      const task = allTasks().find((t) => t.id === overlay.task);
      const canListen = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
      body = `<div class="ltown-dialog ltown-say"><span>🎤 NÓI TIẾNG ANH</span><h2>“${e(task.phrase)}”</h2><p>${e(task.vi)}</p><div class="ltown-row center"><button class="ltown-mini" data-action="ltown-speak" data-text="${e(task.phrase)}">🔊 Nghe mẫu</button>${canListen ? `<button class="ltown-primary" data-action="ltown-listen">${overlay.listening ? "👂 Đang nghe…" : "🎤 Bấm rồi nói"}</button>` : ""}</div>${overlay.heard ? `<p class="ltown-heard">Bông nói: “${e(overlay.heard)}”${overlay.ok === false ? " · Thử lại nhé!" : ""}</p>` : ""}<div class="ltown-row center"><button class="ltown-mini" data-action="ltown-said">✓ Con đã nói xong</button><button class="ltown-mini" data-action="ltown-close">Để sau</button></div></div>`;
    } else if (overlay.type === "tales") {
      const cards = townStories.map((tale) => {
        const open = p.chapter >= tale.unlock, done = p.storyDone.includes(tale.id), now = p.story === tale.id;
        return `<button class="ltown-tale ${open ? "" : "locked"} ${done ? "done" : ""}" ${open ? `data-action="ltown-tale-start" data-tale="${tale.id}"` : "disabled"}><span>${open ? tale.emoji : "🔒"}</span><b>${e(tale.title)}</b><small>${e(tale.vi)}</small><em>${now ? "▶ Đang chơi" : done ? "✅ Đã xong · chơi lại" : open ? `🎁 ${townItemByRef[tale.gift]?.emoji || ""} + 🪙 ${tale.reward}` : `Mở sau chương ${tale.unlock}`}</em></button>`;
      }).join("");
      body = `<div class="ltown-dialog ltown-tales"><span>📚 CÂU CHUYỆN SUNNY HILL</span><h2>Hôm nay Bông muốn kể chuyện gì?</h2><p class="ltown-note">Mỗi câu chuyện là một tình huống đóng vai. Làm xong các bước để nhận quà.</p><div class="ltown-tale-grid">${cards}</div><div class="ltown-row end"><button class="ltown-mini" data-action="ltown-close">Đóng</button></div></div>`;
    } else if (overlay.type === "tale") {
      const tale = townStoryById[overlay.id];
      const [en, vi] = overlay.mode === "done" ? tale.done : tale.story;
      const gift = townItemByRef[tale.gift];
      body = `<div class="ltown-dialog ltown-story"><div class="ltown-story-char">${portraitHTML(tale.speaker)}</div><div><span>${overlay.mode === "done" ? `🎉 XONG CÂU CHUYỆN · +${overlay.first ? tale.reward : 5} XU${overlay.first && gift ? ` · QUÀ ${gift.emoji} ${e(gift.en.toUpperCase())}` : ""}` : `${tale.emoji} ${e(tale.title.toUpperCase())}`}</span><h2>${e(townCharacterById[tale.speaker].en)}</h2><p class="en">“${e(en)}”</p><p class="vi">${e(vi)}</p>${overlay.mode === "done" && overlay.first && gift ? `<p class="ltown-note">🎁 Quà ${gift.emoji} ${e(gift.vi)} đã vào túi 🎒 của con.</p>` : ""}<div class="ltown-row"><button class="ltown-mini" data-action="ltown-speak" data-text="${e(en)}">🔊 Nghe</button><button class="ltown-primary" data-action="ltown-close">${overlay.mode === "done" ? "Tuyệt vời! ✨" : "Bắt đầu ▶"}</button>${overlay.mode === "done" ? `<button class="ltown-mini" data-action="ltown-tales">📚 Truyện khác</button>` : ""}</div></div></div>`;
    } else if (overlay.type === "secrets") {
      const rows = townLocations.map((place) => {
        const open = unlocked(place);
        const items = (place.secrets || []).map((sec) => {
          const found = has(`secret:${place.id}:${sec.id}`), item = townItemByRef[sec.ref];
          return `<li class="${found ? "found" : ""}">${found ? `<span>${item.emoji}</span><b>${e(item.en)}</b><small>${e(item.vi)}</small>` : open ? `<span>❓</span><b>${e(sec.en)} <button class="ltown-speak" data-action="ltown-speak" data-text="${e(sec.en)}" aria-label="Nghe">🔊</button></b><small>${e(sec.vi)}</small>` : `<span>🔒</span><small>Mở ${e(place.vi)} để tìm.</small>`}</li>`;
        }).join("");
        return `<section><h3>${place.emoji} ${e(place.en)} <small>${e(place.vi)}</small></h3><ul>${items}</ul></section>`;
      }).join("");
      body = `<div class="ltown-dialog ltown-secret-book"><span>🔍 SỔ BÍ MẬT</span><h2>Bông đã tìm ${secretsFound()}/${SECRET_TOTAL} bí mật</h2><p class="ltown-note">Đọc gợi ý tiếng Anh, rồi chạm đúng chỗ trong địa điểm đó. Mỗi bí mật thưởng 🪙 3 xu và một món đồ.</p><div class="ltown-secret-grid">${rows}</div><div class="ltown-row end"><button class="ltown-primary" data-action="ltown-close">Đi tìm thôi!</button></div></div>`;
    } else if (overlay.type === "gift") {
      const item = townItemByRef[overlay.ref];
      body = `<div class="ltown-dialog ltown-gift"><span>🎁 QUÀ HÔM NAY</span><div class="ltown-gift-box">${item.emoji}</div><h2>${/^[aeiou]/i.test(item.en) ? "An" : "A"} ${e(item.en)}!</h2><p>${e(item.vi)} · +5 xu. Quà đã vào túi 🎒. Ngày mai quay lại nhận quà mới nhé!</p><div class="ltown-row center"><button class="ltown-mini" data-action="ltown-speak" data-text="${e(item.en)}">🔊 Nghe</button><button class="ltown-primary" data-action="ltown-close">Cảm ơn! 💖</button></div></div>`;
    } else {
      body = play.overlayBody(overlay) || "";
    }
    const key = `${overlay.type}:${overlay.char || overlay.id || overlay.index || ""}:${overlay.mode || ""}`;
    const fresh = key !== shownOverlay; shownOverlay = key;
    return `<div class="ltown-overlay ${fresh ? "fresh" : ""}" role="dialog" aria-modal="true">${body}</div>`;
  }

  function render() {
    const target = $("#main");
    if (!target) return;
    document.body.classList.add("ltown-active");
    if (!overlay && p.introSeen < p.chapter && townChapters[p.chapter]) overlay = { type: "story", mode: "intro", index: p.chapter };
    const place = loc();
    target.innerHTML = `<main class="ltown"><header class="ltown-top"><a href="#planets" class="ltown-back">🗺️ Bản đồ thế giới</a><div class="ltown-brand"><span>🌈 BÔNG'S LIFE TOWN · SỐNG · CHƠI · HỌC TIẾNG ANH</span><h1>${place ? `${place.emoji} ${e(place.en)}` : "Sunny Hill Town"}</h1></div><div class="ltown-family"><span class="ltown-family-label">NHÀ MÌNH ĐỒNG HÀNH</span><div class="ltown-family-stickers">${familyStickers()}</div><button class="ltown-family-edit" data-action="ltown-family-photos" aria-label="Đổi ảnh gia đình" title="Đổi ảnh gia đình">📷</button></div><div class="ltown-stats"><b class="ltown-coins" title="Xu">🪙 ${p.coins}</b><button data-action="ltown-words" title="Sổ từ">📖 ${p.words.length}</button>${place ? `<button data-action="ltown-map">🗺️ Bản đồ</button>` : ""}</div></header>${place ? placeView() : mapView()}${overlayHTML()}</main>`;
  }

  // ---------- drag and drop ----------
  function pointInScene(scene, x, y) {
    const r = scene.getBoundingClientRect();
    return { x: ((x - r.left) / r.width) * 100, y: ((y - r.top) / r.height) * 100 };
  }
  const inRect = (el, x, y) => { if (!el) return false; const r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; };
  function targetUnder(x, y, self) {
    for (const el of document.elementsFromPoint?.(x, y) || []) {
      const thing = el.closest?.(".ltown-thing");
      if (thing && thing !== self && !self.contains(thing) && !thing.classList.contains("held")) return thing;
    }
    return null;
  }
  function onDown(ev) {
    const el = ev.target.closest?.(".ltown-scene .ltown-thing");
    if (!el || overlay || ev.button > 0 || el.dataset.visitor || ev.target.closest?.("button")) return;
    ev.preventDefault();
    drag = { uid: Number(el.dataset.uid), el, sx: ev.clientX, sy: ev.clientY, moved: false, id: ev.pointerId };
  }
  function onMove(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    const scene = $(".ltown-scene");
    if (!scene) return;
    if (!drag.moved && Math.hypot(ev.clientX - drag.sx, ev.clientY - drag.sy) < 7) return;
    if (!drag.moved) {
      drag.moved = true;
      if (drag.el.classList.contains("held")) { drag.el.classList.remove("held"); scene.appendChild(drag.el); }
      drag.el.classList.add("dragging");
    }
    ev.preventDefault();
    const pt = pointInScene(scene, ev.clientX, ev.clientY);
    const isChar = drag.el.classList.contains("ltown-char");
    drag.el.style.left = `${clamp(pt.x, 0, 100)}%`;
    drag.el.style.top = `${clamp(isChar ? pt.y + 12 : pt.y, 0, 106)}%`;
    document.querySelectorAll(".ltown-target").forEach((n) => n.classList.remove("ltown-target"));
    const bag = $("#ltown-bag"), trash = $("#ltown-trash");
    bag?.classList.toggle("hover", inRect(bag, ev.clientX, ev.clientY) && !inRect(trash, ev.clientX, ev.clientY));
    trash?.classList.toggle("hover", inRect(trash, ev.clientX, ev.clientY));
    if (!isChar) targetUnder(ev.clientX, ev.clientY, drag.el)?.classList.add("ltown-target");
  }
  function onUp(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    const d = drag; drag = null;
    const found = findThing(d.uid);
    if (!found) return render();
    if (!d.moved) return tapThing(found.t, d.el);
    const scene = $(".ltown-scene");
    const { t, things } = found;
    const pt = pointInScene(scene, ev.clientX, ev.clientY);
    const trash = $("#ltown-trash"), bag = $("#ltown-bag");
    if (inRect(trash, ev.clientX, ev.clientY)) {
      if (t.k === "c") ctx.toast("Không bỏ bạn vào thùng rác được đâu 😄");
      else { things.splice(things.indexOf(t), 1); speak("Bye bye!"); }
    } else if (inRect(bag, ev.clientX, ev.clientY)) {
      if (p.bag.length >= MAX_BAG) ctx.toast("Túi đầy rồi! Lấy bớt đồ ra nhé.");
      else {
        things.splice(things.indexOf(t), 1);
        for (const other of things) if (other.h === t.u) { other.h = null; other.x = t.x; other.y = clamp(t.y - 5, 5, 95); }
        p.bag.push({ ...t, h: null });
        speak(t.k === "c" ? `Let's go, ${townCharacterById[t.r].en}!` : `${townItemByRef[t.r].en}, in the bag.`);
      }
    } else {
      const target = t.k === "i" ? targetUnder(ev.clientX, ev.clientY, d.el) : null;
      dropInScene(t, things, pt, target?.dataset.visitor ? "visitor" : target ? Number(target.dataset.uid) : null, target);
    }
    save(); checkProgress(); save(); render();
  }
  // What happens when something is put down in the scene. onto: a thing's uid, "visitor" or null.
  function dropInScene(t, things, pt, onto, targetEl = null) {
    {
      const other = typeof onto === "number" ? findThing(onto)?.t : null;
      const item = t.k === "i" && townItemByRef[t.r];
      const spot = item && !other && onto !== "visitor" ? cookSpot(pt, t.r) : null;
      if (onto === "visitor" && item && play.dropOnVisitor(t, things)) {
        // handled by the job customer
      } else if (other?.k === "c" && item && play.dropOnChar(t, other, things)) {
        // handled: wishes, salon tools, magic
      } else if (other?.k === "c" && item) {
        if (item.wear) {
          const look = p.chars[other.r];
          const old = look.wear[item.wear];
          look.wear[item.wear] = item.ref;
          things.splice(things.indexOf(t), 1);
          if (old && townItemByRef[old]) things.push({ u: p.nextUid++, k: "i", r: old, x: clamp(other.x + 6, 4, 96), y: clamp(other.y - 4, 5, 96), h: null });
          speak(`What a nice ${item.en}!`);
        } else {
          for (const held of things) if (held.h === other.u && held !== t) { held.h = null; held.x = clamp(other.x + 7, 4, 96); held.y = clamp(other.y - 3, 5, 96); }
          t.h = other.u;
          speak(`Here you are, ${townCharacterById[other.r].en}. A ${item.en}!`);
        }
      } else if (spot) {
        const out = spot.cook[t.r], dish = townItemByRef[out];
        t.r = out; t.h = null;
        t.x = clamp(spot.x + spot.w / 2 + 4, 4, 96); t.y = clamp(spot.y + spot.h + 3, 8, 94);
        event(`cook:${out}`); learn(out);
        speak(`Ding! ${/^[aeiou]/i.test(dish.en) ? "An" : "A"} ${dish.en}! Yummy!`);
        ctx.toast(`🔥 ${item.emoji} → ${dish.emoji} ${dish.vi}!`);
      } else if (other?.k === "i" && townItemByRef[other.r].pet && item?.food) {
        things.splice(things.indexOf(t), 1);
        event(`feed:${other.r}:${t.r}`);
        hearts(targetEl);
        speak(`Yummy! The ${townItemByRef[other.r].en} likes the ${item.en}.`);
        play.onFeed(other, t.r);
      } else if (item && play.dropItemAt(t, pt, things)) {
        // handled by a machine: blender, garden bed, nest, chest, X-ray, scale, bath
      } else {
        t.h = null;
        t.x = clamp(pt.x, 3, 97);
        t.y = t.k === "c" ? clamp(pt.y + 12, 22, 99) : clamp(pt.y, 4, 97);
        if (t.k === "c") play.placeChar(t, pt);
      }
    }
  }
  function cookSpot(pt, ref) {
    const place = loc();
    return place?.hotspots.find((h) => h.cook?.[ref] && pt.x >= h.x && pt.x <= h.x + h.w && pt.y >= h.y && pt.y <= h.y + h.h) || null;
  }
  function hearts(el) {
    if (!el) return;
    const h = document.createElement("span"); h.className = "ltown-hearts"; h.textContent = "💖";
    el.appendChild(h); setTimeout(() => h.remove(), 1200);
  }
  function bubble(el, en, vi) {
    const scene = $(".ltown-scene");
    if (!scene || !el) return;
    scene.querySelectorAll(".ltown-bubble").forEach((n) => n.remove());
    const r = el.getBoundingClientRect(), s = scene.getBoundingClientRect();
    const b = document.createElement("div");
    b.className = "ltown-bubble";
    b.innerHTML = `<b>${e(en)}</b>${vi ? `<small>${e(vi)}</small>` : ""}`;
    b.style.left = `${clamp(((r.left + r.width / 2 - s.left) / s.width) * 100, 12, 88)}%`;
    b.style.top = `${clamp(((r.top - s.top) / s.height) * 100, 12, 100)}%`;
    scene.appendChild(b);
    clearTimeout(bubbleTimer); bubbleTimer = setTimeout(() => b.remove(), 3200);
  }
  function tapThing(t, el) {
    if (t.k === "c") {
      const c = townCharacterById[t.r];
      const things = thingsAt(p.loc);
      const food = things.find((x) => x.h === t.u && townItemByRef[x.r].food);
      if (food) {
        const said = play.bite(t, food, things);
        speak(said.en);
        save(); checkProgress(); save(); render();
        bubble($(`.ltown-thing[data-uid="${t.u}"]`), said.en, said.vi);
        return;
      }
      if (el.classList.contains("sleeping")) { speak("Zzz... Good night!"); bubble(el, "Zzz... Good night!", `${c.name} đang ngủ`); return; }
      if (play.tapChar(t, el)) return;
      speak(c.line[0]); bubble(el, c.line[0], c.line[1]);
      return;
    }
    const item = townItemByRef[t.r];
    learn(t.r); save();
    if (item.pet) { speak(`${item.en}. ${item.sound}`); bubble(el, `${item.emoji} ${item.en} · ${item.sound}`, item.vi); }
    else { speak(item.en); bubble(el, `${item.emoji} ${item.en}`, item.vi); }
    hearts(el);
  }

  // ---------- actions ----------
  function go(id) {
    const place = townLocationById[id];
    if (!place) return;
    if (!unlocked(place)) { ctx.toast(`🔒 ${place.vi} mở ở chương ${place.chapter + 1}. Con làm xong nhiệm vụ trước nhé!`); return; }
    p.loc = id; event(`visit:${id}`);
    speak(`Welcome to ${place.en}!`);
    play.onEnter(place);
    checkProgress(); save(); render(); window.scrollTo?.(0, 0);
  }
  function hot(id) {
    const place = loc();
    const spot = place?.hotspots.find((h) => h.id === id);
    if (!spot) return;
    event(`tap:${place.id}:${spot.id}`); learn(`spot:${place.id}:${spot.id}`);
    if (play.onHot(spot)) { save(); checkProgress(); save(); render(); speak(spot.spawn ? `The ${spot.en}. What do you want?` : spot.en); return; }
    if (spot.spawn) {
      const things = thingsAt(place.id);
      if (things.length >= MAX_SCENE) { ctx.toast("Phòng đầy đồ rồi! Kéo bớt vào thùng rác 🗑️ hoặc túi 🎒 nhé."); return; }
      const key = `${place.id}:${spot.id}`, n = p.spawn[key] || 0;
      const ref = spot.spawn[n % spot.spawn.length];
      p.spawn[key] = n + 1;
      things.push({ u: p.nextUid++, k: "i", r: ref, x: clamp(spot.x + spot.w / 2 + (Math.random() * 8 - 4), 4, 96), y: clamp(spot.y + spot.h + 4, 8, 93), h: null });
      learn(ref);
      const item = townItemByRef[ref];
      speak(`${spot.en}. Look, ${/^[aeiou]/i.test(item.en) ? "an" : "a"} ${item.en}!`);
      save(); checkProgress(); save(); render();
      const el = $(`.ltown-thing[data-uid="${p.nextUid - 1}"]`);
      bubble(el, `${item.emoji} ${item.en}`, item.vi);
      return;
    }
    if (spot.light) { p.lamp = !p.lamp; event(p.lamp ? "lamp:on" : "lamp:off"); speak(p.lamp ? "The lamp is on." : "The lamp is off."); }
    else if (spot.board) { p.board = (p.board + 1) % boardLessons.length; speak(boardLessons[p.board][0]); }
    else if (spot.shop) { overlay = { type: "shop" }; speak("Welcome to Sunny Market. What would you like?"); }
    else if (spot.style) { overlay = { type: "pick" }; speak(`${spot.en}. Let's change our look!`); }
    else if (spot.say) speak(spot.say);
    save(); checkProgress(); save(); render();
    if (spot.say) bubble($(`.ltown-hot[data-spot="${spot.id}"]`), spot.say, spot.vi);
  }
  function findSecret(id) {
    const place = loc();
    const sec = place?.secrets?.find((x) => x.id === id);
    if (!sec || has(`secret:${place.id}:${sec.id}`)) return;
    event(`secret:${place.id}:${sec.id}`);
    const item = townItemByRef[sec.ref];
    p.coins += 3;
    thingsAt(place.id).push({ u: p.nextUid++, k: "i", r: sec.ref, x: clamp(sec.x + sec.w / 2, 4, 96), y: clamp(sec.y + sec.h / 2 + 4, 8, 94), h: null });
    learn(sec.ref);
    speak(`You found a secret! ${/^[aeiou]/i.test(item.en) ? "An" : "A"} ${item.en}!`);
    ctx.toast(`🔍 Bí mật ${secretsFound()}/${SECRET_TOTAL}: ${item.emoji} ${item.vi}! +3 xu`);
    save(); checkProgress(); save(); render();
    celebrate();
    bubble($(`.ltown-thing[data-uid="${p.nextUid - 1}"]`), `🔍 ${item.emoji} ${item.en}!`, item.vi);
  }
  function buy(ref) {
    const item = townItemByRef[ref];
    if (!item?.price) return;
    if (p.coins < item.price) { ctx.toast(`Chưa đủ xu 🪙. Con cần ${item.price} xu. Làm nhiệm vụ hoặc việc vặt để kiếm thêm nhé!`); speak("Oh no, not enough coins."); return; }
    const things = thingsAt("market");
    p.coins -= item.price; event(`buy:${ref}`); learn(ref);
    const spot = { u: p.nextUid++, k: "i", r: ref, x: 58 + Math.random() * 26, y: 60, h: null };
    if (p.loc === "market" && things.length < MAX_SCENE) things.push(spot);
    else if (p.bag.length < MAX_BAG) p.bag.push(spot);
    else things.push(spot);
    speak(`${/^[aeiou]/i.test(item.en) ? "An" : "A"} ${item.en}, please. Thank you!`);
    ctx.toast(`Đã mua ${item.emoji} ${item.vi}! Đồ ở trên quầy.`);
    save(); checkProgress(); save(); render();
  }
  function listen() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR || !overlay?.task) return;
    const task = allTasks().find((t) => t.id === overlay.task);
    try { recognition?.abort?.(); } catch {}
    recognition = new SR();
    recognition.lang = "en-US"; recognition.interimResults = false; recognition.maxAlternatives = 4;
    overlay.listening = true; render();
    recognition.onresult = (ev) => {
      const heard = Array.from(ev.results[0] || []).map((a) => a.transcript || "");
      const keys = (sayChecks[task.phrase] || task.phrase.toLowerCase().split(/\W+/).filter(Boolean)).map((key) => key.toLowerCase());
      const normalize = (value) => String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean);
      const required = Math.max(1, Math.ceil(keys.length * 0.55));
      const ok = heard.some((candidate) => {
        const words = normalize(candidate);
        const matched = keys.filter((key) => words.some((word) => word === key || (key.length > 3 && word.startsWith(key))));
        return matched.length >= required;
      });
      if (!overlay || overlay.type !== "say") return;
      overlay.heard = heard[0] || ""; overlay.ok = ok;
      if (ok) { finishSay(task); return; }
      render();
    };
    recognition.onerror = () => { if (overlay?.type === "say") { overlay.listening = false; overlay.heard = "…"; overlay.ok = false; render(); } };
    recognition.onend = () => { if (overlay?.type === "say" && overlay.listening) { overlay.listening = false; render(); } };
    try { recognition.start(); } catch { overlay.listening = false; render(); }
  }
  function finishSay(task) {
    event(`say:${task.id}`);
    overlay = null;
    speak(`${task.phrase} Excellent!`);
    checkProgress(); save(); render();
  }
  function setLook(key, raw) {
    if (!overlay?.char) return;
    const look = p.chars[overlay.char];
    look[key] = key === "hair" || key === "bottom" ? raw : Number(raw);
    p.chars[overlay.char] = cleanLook(look, townCharacterById[overlay.char].look);
    save(); checkProgress(); save(); render();
  }
  function closeOverlay() {
    if (overlay?.type === "creator" && overlay.char === "bong" && !p.created) { p.created = true; event("create"); speak("I love my new look!"); }
    try { recognition?.abort?.(); } catch {}
    play.closeOverlay();
    overlay = null; save(); checkProgress(); save(); render();
  }

  function action(name, button) {
    const data = button?.dataset || {};
    switch (name) {
      case "ltown-go": overlay = null; go(data.loc); break;
      case "ltown-family-photos": ctx.familyPhotos?.open(); break;
      case "ltown-map": p.loc = null; overlay = null; play.onLeave(); save(); render(); break;
      case "ltown-hot": hot(data.spot); break;
      case "ltown-speak": speak(data.text); break;
      case "ltown-unbag": {
        const place = loc();
        if (!place) { ctx.toast("Vào một ngôi nhà rồi mới lấy đồ ra được nhé."); break; }
        const t = p.bag.find((x) => x.u === Number(data.uid));
        if (!t) break;
        if (thingsAt(place.id).length >= MAX_SCENE) { ctx.toast("Ở đây đầy đồ rồi!"); break; }
        p.bag.splice(p.bag.indexOf(t), 1);
        thingsAt(place.id).push({ ...t, h: null, x: 30 + Math.random() * 40, y: t.k === "c" ? 92 + Math.random() * 5 : 72 + Math.random() * 14 });
        speak(t.k === "c" ? `Hello, ${townCharacterById[t.r].en}!` : townItemByRef[t.r].en);
        save(); checkProgress(); save(); render();
        break;
      }
      case "ltown-story": overlay = { type: "story", mode: "intro", index: Math.min(p.chapter, townChapters.length - 1) }; render(); speak(townChapters[overlay.index].story[0]); break;
      case "ltown-story-next": {
        const wasIntro = overlay?.mode === "intro";
        if (wasIntro) { p.introSeen = Math.max(p.introSeen, overlay.index); overlay = null; save(); render(); break; }
        overlay = townChapters[p.chapter] ? { type: "story", mode: "intro", index: p.chapter } : null;
        if (overlay) speak(townChapters[p.chapter].story[0]);
        render();
        break;
      }
      case "ltown-style": overlay = { type: "creator", char: townCharacterById[data.char] ? data.char : "bong" }; render(); break;
      case "ltown-pick": overlay = { type: "pick" }; render(); break;
      case "ltown-look": setLook(data.key, data.val); break;
      case "ltown-random": {
        const base = townCharacterById[overlay.char].look;
        const r = (n) => Math.floor(Math.random() * n);
        p.chars[overlay.char] = cleanLook({ ...p.chars[overlay.char], skin: r(palettes.skin.length), hair: Object.keys(hairNames)[r(11)], hairColor: r(palettes.hair.length), top: r(palettes.cloth.length), bottom: Object.keys(bottomNames)[r(3)], bottomColor: r(palettes.cloth.length), shoes: r(palettes.cloth.length) }, base);
        save(); checkProgress(); save(); render();
        break;
      }
      case "ltown-unwear": {
        const look = p.chars[overlay?.char]; const ref = look?.wear[data.slot];
        if (!ref) break;
        delete look.wear[data.slot];
        if (townItemByRef[ref]) { const dest = p.loc ? thingsAt(p.loc) : p.bag; dest.push({ u: p.nextUid++, k: "i", r: ref, x: 50, y: 78, h: null }); }
        save(); render();
        break;
      }
      case "ltown-close": closeOverlay(); break;
      case "ltown-shop": if (p.loc === "market") { overlay = { type: "shop" }; render(); } else ctx.toast("Cửa hàng ở chợ Sunny 🛒"); break;
      case "ltown-shopcat": shopCat = data.cat; render(); break;
      case "ltown-buy": buy(data.ref); break;
      case "ltown-words": overlay = { type: "words" }; render(); break;
      case "ltown-secrets": overlay = { type: "secrets" }; render(); break;
      case "ltown-secret": findSecret(data.id); break;
      case "ltown-tales": overlay = { type: "tales" }; render(); break;
      case "ltown-tale-start": {
        const tale = townStoryById[data.tale];
        if (!tale || p.chapter < tale.unlock) break;
        if (p.story !== tale.id) { p.story = tale.id; p.sdone = []; p.sev = []; }
        overlay = { type: "tale", id: tale.id, mode: "intro" };
        save(); render(); speak(tale.story[0]);
        break;
      }
      case "ltown-tale-intro": { const tale = activeTale(); if (tale) { overlay = { type: "tale", id: tale.id, mode: "intro" }; render(); speak(tale.story[0]); } break; }
      case "ltown-tale-quit": p.story = null; p.sdone = []; p.sev = []; save(); render(); break;
      case "ltown-gift": {
        if (p.giftDay === today()) { ctx.toast("Hôm nay Bông nhận quà rồi. Mai quay lại nhé! 🎁"); break; }
        const ref = giftPool[Math.floor(Math.random() * giftPool.length)];
        p.giftDay = today(); p.coins += 5; giveItem(ref);
        overlay = { type: "gift", ref };
        speak(`Surprise! A present for you. It's ${/^[aeiou]/i.test(townItemByRef[ref].en) ? "an" : "a"} ${townItemByRef[ref].en}!`);
        save(); render();
        break;
      }
      case "ltown-chore": newChore(); save(); render(); break;
      case "ltown-say": overlay = { type: "say", task: data.task }; render(); speak(allTasks().find((t) => t.id === data.task)?.phrase); break;
      case "ltown-listen": listen(); break;
      case "ltown-said": { const task = allTasks().find((t) => t.id === overlay?.task); if (task) finishSay(task); break; }
      default: play.action(name, data);
    }
  }

  let listening = false;
  function attach() {
    if (listening) return;
    listening = true;
    window.addEventListener("pointerdown", onDown, { passive: false });
    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    play.start();
  }
  function detach() {
    if (!listening) return;
    listening = false;
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onCancel);
    play.stop();
  }
  function onCancel() { if (drag) { drag = null; render(); } }

  return {
    render() { p = sanitizeLifeTown(ctx.progress?.()); attach(); if (loc()) play.onEnter(loc()); render(); },
    action,
    leave() { detach(); drag = null; document.body.classList.remove("ltown-active"); try { recognition?.abort?.(); } catch {} window.speechSynthesis?.cancel?.(); },
    _state: () => p,
    _play: play,
    _drop(uid, x, y, onto = null) { const f = findThing(uid); if (!f) return; dropInScene(f.t, f.things, { x, y }, onto); save(); checkProgress(); save(); render(); },
    _tap(uid) { const f = findThing(uid); if (f) tapThing(f.t, $(`.ltown-thing[data-uid="${uid}"]`) || { classList: { contains: () => false } }); },
  };
}
