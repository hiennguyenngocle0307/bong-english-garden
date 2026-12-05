// Life Town play layer: living people with wishes, jobs with customers and stars,
// machines that react, a kitchen lab, a farm that grows, multi-step puzzles,
// hide and seek, a colour-memory piano, night time and sound effects.
import { townItemByRef, townCharacterById, townLocationById, townLocations } from "./life-town-data.js?v=life-town-sync-20261205-r1";
import { blenderRecipes, ovenRecipes, wishFoods, wishDrinks, wishToys, wishKinds, helperBadges, townJobs, jobLevels, visitorNames, cafeMenu, shopShelf, schoolThings, doctorCases, doctorTools, hairLength, stylistWear, farmRequests, hideSpots, hiders, tvChannels, townPuzzles, gumballPrizes, fountainWishes, pianoKeys } from "./life-town-play-data.js?v=life-town-sync-20261205-r1";
import { propParts, skeletonSVG, itemArt } from "./life-town-props.js?v=life-town-sync-20261205-r1";
import { charSVG } from "./life-town-art.js?v=life-town-sync-20261205-r1";

const jobById = Object.fromEntries(townJobs.map((j) => [j.id, j]));
const puzzleById = Object.fromEntries(townPuzzles.map((z) => [z.id, z]));
const rnd = (n) => Math.floor(Math.random() * n);
const pick = (list) => list[rnd(list.length)];
const nat = (v) => (Number.isInteger(v) && v >= 0 ? v : 0);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const inRect = (pt, r) => r && pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h;
const NONCOUNT = new Set(["milk", "juice", "water", "tea", "cheese", "bread", "popcorn", "grapes", "medicine"]);
const NUM = ["zero", "one", "two", "three", "four", "five"];
const plural = (en) => (/y$/.test(en) ? en.replace(/y$/, "ies") : /(s|sh|ch|x)$/.test(en) ? `${en}es` : `${en}s`);
const an = (en) => (/^[aeiou]/i.test(en) ? "an" : "a");
const ADULTS = new Set(["mom", "dad", "grandpa", "lily", "tom", "mai", "sam", "rosa", "kiki"]);
const WEIGHT = { dog: 15, cat: 4, kitten: 1, rabbit: 2, hamster: 1, turtle: 2, parrot: 1, duck: 2, cow: 600, hen: 2, pig: 90, sheep: 50, chick: 1, mouse: 1, snail: 1, owl: 2, ladybug: 1, frog: 1, butterfly: 1, puppy: 5, unicorn: 400, dinosaur: 2000, teddy: 1 };
export const PLAY_VERSION = "life-town-sync-20261205-r1";

// Everything Bông can get in a place without leaving it: containers, machines, garden beds,
// the things placed there at the start, and what the oven or blender can make from those.
export function placeSupplies(placeId, lying = null) {
  const place = townLocationById[placeId];
  if (!place) return new Set();
  const have = new Set([...place.hotspots.flatMap((h) => h.spawn || []), ...(place.props || []).flatMap((pr) => pr.spawn || []), ...(place.props || []).filter((pr) => pr.kind === "patch").map((pr) => pr.crop), ...(lying || place.seed.filter((s) => s.ref).map((s) => s.ref))]);
  const blender = (place.props || []).some((pr) => pr.kind === "blender");
  for (let round = 0; round < 2; round++) {
    for (const h of place.hotspots) for (const [from, to] of Object.entries(h.cook || {})) if (have.has(from)) have.add(to);
    if (blender) for (const r of blenderRecipes) if (r.inputs.every((x) => have.has(x))) have.add(r.id);
  }
  return have;
}
// What a person in this place can ask for. Each need must be solvable right here.
export function placeNeeds(placeId, lying = null) {
  const place = townLocationById[placeId];
  if (!place) return null;
  const have = [...placeSupplies(placeId, lying)].filter((r) => townItemByRef[r] && !townItemByRef[r].pet);
  const props = place.props || [];
  const foods = have.filter((r) => townItemByRef[r].food && !townItemByRef[r].drink && !["seeds", "medicine"].includes(r));
  const drinks = have.filter((r) => townItemByRef[r].drink);
  const toys = have.filter((r) => wishToys.includes(r));
  const can = {
    hungry: foods.length > 0, thirsty: drinks.length > 0, sad: toys.length > 0,
    sleepy: !!place.zones.bed, dirty: props.some((pr) => pr.kind === "bath" || pr.kind === "sink"),
    tv: props.some((pr) => pr.kind === "tv"), bored: place.hotspots.some((h) => h.id === "swing"),
    sick: have.includes("medicine"), hurt: have.includes("bandage"),
  };
  return { foods, drinks, toys, can };
}

export function sanitizePlay(v = {}) {
  const wishes = {};
  for (const [id, w] of Object.entries(v.wishes && typeof v.wishes === "object" ? v.wishes : {})) {
    if (!townCharacterById[id] || !w || !wishKinds[w.k]) continue;
    const okRef = w.k === "tv" ? tvChannels.some((c) => c.id === w.ref) : !w.ref || !!townItemByRef[w.ref];
    if (okRef) wishes[id] = { k: w.k, ref: w.ref || null };
  }
  const jobs = {};
  for (const job of townJobs) {
    const j = v.jobs?.[job.id] || {};
    jobs[job.id] = { best: Math.min(15, nat(j.best)), lvl: [1, 2, 3].includes(j.lvl) ? j.lvl : 1, plays: nat(j.plays), stars: nat(j.stars) };
  }
  const farm = {};
  for (const loc of townLocations) for (const pr of loc.props || []) if (pr.kind === "patch") farm[pr.id] = Math.min(4, nat(v.farm?.[pr.id]));
  return {
    wishes, jobs, farm,
    helped: nat(v.helped),
    level: [0, 1, 2, 3].includes(v.level) ? v.level : 0,
    nest: v.nest ? 1 : 0,
    blender: (Array.isArray(v.blender) ? v.blender : []).filter((r) => townItemByRef[r]?.food).slice(0, 3),
    night: !!v.night,
    sfx: v.sfx !== false,
    tv: nat(v.tv) % tvChannels.length,
    piano: Math.min(99, nat(v.piano)),
  };
}

export function createPlay(api) {
  const p = () => api.p();
  const e = api.e;
  let job = null; // live job shift (not saved: leaving ends it)
  let peek = null; // {loc, id, refs, x, y}
  let simon = null; // colour memory game
  const moods = {}; // charId -> {mood, until}
  const flashes = {}; // propId -> {kind, until} for X-ray / scale / bubbles
  let timer = 0;
  const later = (fn, ms) => setTimeout(() => { try { fn(); } catch (err) { console.error(err); } }, ms);

  // ---------- sound effects (tiny synth, no files) ----------
  let ac = null;
  function tone(f, d = 0.15, type = "sine", vol = 0.12, when = 0, to = null) {
    if (!p().sfx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      ac = ac || new AC();
      const t0 = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t0);
      if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + d);
      g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + d);
      o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + d + 0.02);
    } catch {}
  }
  const sfx = {
    pop: () => tone(520, 0.08, "triangle", 0.12, 0, 900),
    chomp: () => { tone(180, 0.07, "square", 0.06); tone(140, 0.07, "square", 0.05, 0.09); },
    gulp: () => tone(300, 0.18, "sine", 0.12, 0, 120),
    splash: () => { for (let i = 0; i < 5; i++) tone(700 + Math.random() * 900, 0.08, "sine", 0.05, i * 0.04, 300); },
    ding: () => { tone(880, 0.25, "sine", 0.12); tone(1320, 0.3, "sine", 0.08, 0.08); },
    coin: () => { tone(988, 0.08, "square", 0.06); tone(1319, 0.2, "square", 0.06, 0.08); },
    magic: () => { [660, 880, 1100, 1320, 1760].forEach((f, i) => tone(f, 0.12, "triangle", 0.07, i * 0.06)); },
    wrong: () => { tone(220, 0.16, "sawtooth", 0.05); tone(180, 0.22, "sawtooth", 0.05, 0.14); },
    win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, "triangle", 0.09, i * 0.11)); },
    whir: () => tone(160, 0.9, "sawtooth", 0.04, 0, 420),
    snip: () => { tone(2000, 0.04, "square", 0.04); tone(2400, 0.04, "square", 0.04, 0.07); },
    note: (f) => tone(f, 0.45, "triangle", 0.14),
  };

  // ---------- words ----------
  const item = (ref) => townItemByRef[ref];
  const face = (ref) => { const it = item(ref); return it ? itemArt(it) || it.emoji : "✨"; };
  function phrase(ref, n = 1) {
    const it = item(ref);
    if (!it) return ref;
    if (n > 1) return `${NUM[n] || n} ${plural(it.en)}`;
    return NONCOUNT.has(ref) ? `some ${it.en}` : `${an(it.en)} ${it.en}`;
  }
  const viPhrase = (ref, n = 1) => `${n > 1 ? `${n} ` : ""}${item(ref)?.vi || ref}`;
  const joinEn = (parts) => (parts.length < 2 ? parts.join("") : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`);
  const joinVi = (parts) => (parts.length < 2 ? parts.join("") : `${parts.slice(0, -1).join(", ")} và ${parts[parts.length - 1]}`);
  const level = () => p().level || (p().helped < 10 ? 1 : p().helped < 30 ? 2 : 3);
  const nameOf = (charId) => townCharacterById[charId]?.en || charId;
  const sceneEl = (sel) => api.$(sel);
  function say(en, vi, el) { api.speak(en); if (el) api.bubble(el, en, vi); }

  // ---------- puzzles & helpers ----------
  function solve(id) {
    const z = puzzleById[id];
    if (!z || api.has(`puzzle:${id}`)) return false;
    api.event(`puzzle:${id}`);
    p().coins += 8;
    api.toast(`🧩 Giải được câu đố ${z.emoji}! +8 xu`);
    sfx.magic(); api.celebrate();
    later(() => api.speak("Wow! You solved a puzzle!"), 1300);
    return true;
  }
  function setMood(charId, mood, ms = 2600) { moods[charId] = { mood, until: Date.now() + ms }; later(() => { if (moods[charId]?.until <= Date.now()) { delete moods[charId]; api.render(); } }, ms + 30); }
  function charMood(charId) {
    const m = moods[charId];
    if (m && m.until > Date.now()) return m.mood;
    const w = p().wishes[charId];
    return w ? wishKinds[w.k].mood : "";
  }
  function addThing(locId, ref, x, y) {
    const things = api.thingsAt(locId);
    if (!things || things.length >= api.MAX_SCENE) { api.toast("Ở đây nhiều đồ quá! Bỏ bớt vào thùng rác 🗑️ nhé."); return null; }
    const t = { u: p().nextUid++, k: "i", r: ref, x: clamp(x, 4, 96), y: clamp(y, 6, 96), h: null };
    things.push(t); api.learn(ref);
    return t;
  }
  const propsAt = (locId) => townLocationById[locId]?.props || [];
  const propAt = (locId, pt) => propsAt(locId).find((pr) => inRect(pt, pr));
  const prop = (locId, id) => propsAt(locId).find((pr) => pr.id === id);
  const elOfUid = (u) => sceneEl(`.ltown-thing[data-uid="${u}"]`);

  // ---------- wishes ----------
  function wishText(charId, w) {
    const ch = w.ref && w.k !== "tv" ? item(w.ref) : null;
    switch (w.k) {
      case "hungry": return { en: `I'm hungry! I want ${phrase(w.ref)}, please.`, vi: `Mình đói quá! Cho mình ${ch.vi} nhé.`, word: ch.en };
      case "thirsty": return { en: `I'm thirsty! Can I have ${phrase(w.ref)}?`, vi: `Mình khát quá! Cho mình ${ch.vi} nhé?`, word: ch.en };
      case "sleepy": return { en: "I'm so sleepy. Please take me to bed.", vi: "Mình buồn ngủ quá. Đưa mình lên giường nhé.", word: "bed" };
      case "dirty": return { en: "Oh no, I'm dirty! I need a bath.", vi: "Ôi, mình bẩn quá! Mình cần đi tắm.", word: "bath" };
      case "sick": return { en: "I feel sick. I need some medicine.", vi: "Mình thấy mệt. Mình cần uống thuốc.", word: "medicine" };
      case "hurt": return { en: "Ouch! I hurt my knee. I need a bandage.", vi: "Ui da! Mình đau đầu gối. Mình cần băng dán.", word: "bandage" };
      case "sad": return { en: `I'm sad. I want my ${ch.en}.`, vi: `Mình buồn. Mình muốn ${ch.vi} của mình.`, word: ch.en };
      case "want": return { en: `Can I have ${phrase(w.ref)}, please?`, vi: `Cho mình ${ch.vi} nhé?`, word: ch.en };
      case "bored": return { en: "I'm bored. Let's play on the swing!", vi: "Chán quá. Mình đi chơi xích đu đi!", word: "swing" };
      case "tv": { const c = tvChannels.find((x) => x.id === w.ref); const words = { cartoon: "cartoons", music: "music", animals: "the animal show", weather: "the weather", rain: "the weather", cooking: "the cooking show", snow: "the snow show" }[w.ref]; return { en: `Can we watch ${words} on TV?`, vi: `Mình xem ${c.vi.split("!")[0].toLowerCase()} trên ti vi nhé?`, word: words }; }
      default: return { en: "Hello!", vi: "Xin chào!", word: "" };
    }
  }
  // What people may want in each place: only needs Bông can solve right there (see placeNeeds).
  const wishPlan = {
    home: ["hungry", "hungry", "thirsty", "sleepy", "dirty", "sad", "tv"],
    bakery: ["hungry", "hungry", "thirsty"],
    park: ["hungry", "bored", "bored"],
    clinic: ["sick", "hurt", "sleepy", "thirsty"],
    salon: ["dirty"],
  };
  function needsHere(placeId) {
    return placeNeeds(placeId, api.thingsAt(placeId)?.filter((t) => t.k === "i").map((t) => t.r));
  }
  function newWish(charId, kinds = null, placeId = null) {
    const L = level();
    const where = placeId || (job?.id === "babysit" ? "home" : api.charThing(charId)?.where) || "home";
    const need = needsHere(where) || needsHere("home");
    const pool = (kinds || wishPlan[where] || wishPlan.home).filter((k) => need.can[k]);
    if (!pool.length) return null;
    const k = pick(pool);
    let ref = null;
    const easy = (list, hard) => { const all = list.filter((r) => L >= 3 || !hard.includes(r)); return all.length ? all : list; };
    if (k === "hungry") ref = pick(easy(need.foods, wishFoods[3]));
    else if (k === "thirsty") ref = pick(easy(need.drinks.filter((r) => L >= 2 || r !== "tea"), wishDrinks[3]));
    else if (k === "sad") ref = pick(need.toys);
    else if (k === "tv") ref = pick(["cartoon", "music", "animals"]);
    p().wishes[charId] = { k, ref };
    return p().wishes[charId];
  }
  // A story, chapter or chore asks Bông to give this person something: that comes first.
  function storyWant(charId) {
    const g = api.pendingGives().find((x) => x.char === charId);
    return g ? { k: "want", ref: g.ref, story: true } : null;
  }
  const wishOf = (charId) => storyWant(charId) || p().wishes[charId];
  function spawnWishes(place, force = false) {
    if (!place || !wishPlan[place.id] || (job && job.loc === place.id)) return false;
    const here = api.thingsAt(place.id).filter((t) => t.k === "c");
    const wishing = here.filter((t) => p().wishes[t.r]);
    if (wishing.length >= 2 || !here.length) return false;
    if (!force && Math.random() < 0.45) return false;
    const free = here.filter((t) => !p().wishes[t.r] && !storyWant(t.r) && !moods[t.r] && !(place.zones.bed && api.zoneHas(t, place.zones.bed)));
    if (!free.length) return false;
    const t = pick(free);
    const w = newWish(t.r, null, place.id);
    if (!w) return false;
    if (force || Math.random() < 0.7) later(() => { const el = elOfUid(t.u); if (el) { const tx = wishText(t.r, w); api.speak(tx.en); } }, 400);
    return true;
  }
  function fulfil(charId, en = "Thank you, Bông! I feel happy now!") {
    const w = p().wishes[charId];
    if (!w) return;
    delete p().wishes[charId];
    p().helped++; p().coins += 3;
    setMood(charId, "joy", 3200);
    sfx.ding(); api.event(`help:${w.k}`);
    const badge = helperBadges.find((b) => b.n === p().helped);
    later(() => { const found = api.charThing(charId); const el = found && elOfUid(found.t.u); if (el) { api.hearts(el); api.bubble(el, en, "Cảm ơn Bông! Mình vui lắm!"); } api.speak(en); }, 60);
    if (badge) { api.giveItem(badge.ref); later(() => { api.toast(`🏅 Huy hiệu mới: ${badge.vi} (${badge.en})! Quà ${item(badge.ref).emoji} đã vào túi.`); api.celebrate(); sfx.win(); }, 900); }
    else api.toast(`💛 ${nameOf(charId)} vui rồi! +3 xu · Đã giúp ${p().helped} lần`);
    if (job?.id === "babysit" && charId === "bin" && job.req) completeRequest();
  }
  function refuse(charId, en, vi, el) {
    setMood(charId, "yuck", 2000); sfx.wrong();
    say(en, vi, el);
    if (job?.id === "babysit" && charId === "bin") job.mistakes++;
  }

  // Items dropped on a person in town. Returns true when handled here.
  function dropOnChar(t, other, things) {
    const it = item(t.r), w = p().wishes[other.r];
    const el = elOfUid(other.u);
    const bounce = () => { t.h = null; t.x = clamp(other.x + 8, 4, 96); t.y = clamp(other.y - 8, 6, 94); };
    if (it.tool || ["scissors", "shampoo", "magicwand"].includes(t.r)) { styleLook(p().chars[other.r], t.r, other.r); bounce(); return true; }
    const wants = api.pendingGives().filter((g) => g.char === other.r);
    if (wants.some((g) => g.ref === t.r)) {
      if (w && w.ref === t.r) { delete p().wishes[other.r]; p().helped++; setMood(other.r, "joy", 3000); sfx.ding(); }
      return false; // the town engine hands it over and ticks the task
    }
    if (wants.length && !w) {
      bounce(); refuse(other.r, `No, thank you. I want ${phrase(wants[0].ref)}.`, `Không, cảm ơn. Mình muốn ${item(wants[0].ref).vi}.`, el);
      return true;
    }
    if (!w) return false;
    if ((w.k === "hungry" || w.k === "thirsty") && it.food) {
      if (t.r === w.ref) { eatNow(other, t, things); fulfil(other.r, it.drink ? "Gulp, gulp! Yummy! Thank you, Bông!" : "Yum yum! Thank you, Bông!"); }
      else { bounce(); refuse(other.r, `No, thank you. I want ${phrase(w.ref)}.`, `Không, cảm ơn. Mình muốn ${item(w.ref).vi}.`, el); }
      return true;
    }
    if ((w.k === "sick" && t.r === "medicine") || (w.k === "hurt" && t.r === "bandage")) { things.splice(things.indexOf(t), 1); fulfil(other.r, w.k === "sick" ? "I feel better now. Thank you, doctor Bông!" : "It doesn't hurt now. Thank you!"); return true; }
    if (w.k === "sad" && t.r === w.ref) { for (const o of things) if (o.h === other.u) o.h = null; t.h = other.u; fulfil(other.r, `My ${it.en}! I love it! Thank you!`); return true; }
    if (["sick", "hurt", "sad", "hungry", "thirsty"].includes(w.k) && !it.wear) { bounce(); const tx = wishText(other.r, w); refuse(other.r, `No, thank you. ${tx.en}`, tx.vi, el); return true; }
    return false;
  }
  function eatNow(holder, t, things) {
    for (const o of things) if (o.h === holder.u && o !== t) o.h = null;
    t.h = holder.u; t.b = 0;
    const drink = item(t.r).drink;
    let n = 0;
    const step = () => {
      const found = api.findThing(t.u);
      if (!found) return;
      n++;
      if (n >= 3) { found.things.splice(found.things.indexOf(found.t), 1); api.event(`eat:${holder.r}:${t.r}`); }
      else found.t.b = n;
      drink ? sfx.gulp() : sfx.chomp();
      setMood(holder.r, n >= 3 ? "joy" : "chew", 1600);
      api.save(); api.render();
      if (n < 3) later(step, 520);
    };
    setMood(holder.r, "chew", 1600);
    later(step, 420);
  }
  // A bite when Bông taps a person who holds food (three bites and it's gone).
  function bite(holder, food, things) {
    const it = item(food.r);
    food.b = (food.b || 0) + 1;
    it.drink ? sfx.gulp() : sfx.chomp();
    if (food.b >= 3) {
      things.splice(things.indexOf(food), 1);
      api.event(`eat:${holder.r}:${food.r}`);
      setMood(holder.r, "joy", 2400);
      return { en: it.drink ? `Gulp! All gone. I love ${phrase(food.r)}!` : `Yum! All gone. I love the ${it.en}!`, vi: "Ngon quá! Hết sạch rồi!" };
    }
    setMood(holder.r, "chew", 1300);
    return { en: it.drink ? "Gulp, gulp!" : ["Chomp!", "Munch, munch!"][food.b - 1] || "Yum!", vi: it.drink ? "Ực ực!" : "Nhai nhai!" };
  }

  // ---------- hair salon tools (people and job customers) ----------
  function styleLook(look, ref, charId = null) {
    if (!look) return null;
    const it = item(ref);
    const len = hairLength[look.hair] || "short";
    let en = "", vi = "";
    if (ref === "scissors") {
      if (len === "short") { en = "It's already short!"; vi = "Tóc ngắn sẵn rồi!"; }
      else { look.hair = len === "long" ? "bob" : "short"; en = "Snip, snip! Shorter hair!"; vi = "Xoẹt xoẹt! Tóc ngắn hơn rồi!"; }
      sfx.snip();
    } else if (it.tool === "grow") {
      if (len === "long") { en = "Wow, very long hair!"; vi = "Tóc dài lắm rồi!"; }
      else { look.hair = len === "short" ? "bob" : "long"; en = "Grow, grow! Longer hair!"; vi = "Mọc mọc! Tóc dài hơn rồi!"; }
      sfx.magic();
    } else if (it.tool === "dye") { look.hairColor = it.hair; en = `Wow! ${it.colour[0].toUpperCase()}${it.colour.slice(1)} hair!`; vi = `Ôi! Tóc màu ${it.vi.replace("thuốc nhuộm ", "")}!`; sfx.magic(); }
    else if (ref === "shampoo") { en = "Bubbles! Clean and shiny hair!"; vi = "Bong bóng! Tóc sạch và bóng mượt!"; sfx.splash(); if (charId && p().wishes[charId]?.k === "dirty") fulfil(charId, "I'm clean! Thank you, Bông!"); }
    else if (ref === "magicwand") { const old = look.wear.head; look.wear.head = "crown"; en = "Abracadabra! Now you have a crown!"; vi = "Úm ba la! Giờ bạn có vương miện rồi!"; sfx.magic(); if (old && old !== "crown" && charId) addThing(p().loc, old, 50, 80); if (charId) solve("crown"); }
    if (charId) { api.event(`style:${ref}`); setMood(charId, "wow", 2000); later(() => { const f = api.charThing(charId); const el = f && elOfUid(f.t.u); say(en, vi, el); }, 50); }
    return { en, vi };
  }

  // ---------- machines ----------
  function propState(locId, pr) {
    const P = p();
    switch (pr.kind) {
      case "bath": return { on: api.thingsAt(locId).some((t) => (t.k === "c" || item(t.r)?.pet) && inRect(t, pr)) || flashes[pr.id]?.until > Date.now() };
      case "blender": return { mix: flashes[pr.id]?.until > Date.now() ? flashes[pr.id].color : "" };
      case "chest": return { open: api.has("puzzle:treasure") };
      case "scale": return { kg: flashes[pr.id]?.until > Date.now() ? flashes[pr.id].kg : 0 };
      case "patch": return { stage: P.farm[pr.id] || 0, wet: flashes[pr.id]?.until > Date.now() };
      case "nest": return { egg: P.nest };
      case "fountain": return { night: P.night };
      default: return {};
    }
  }
  function propInner(locId, pr) {
    const P = p();
    if (pr.kind === "tv") { const c = tvChannels[P.tv]; return `<span class="ltown-tv-screen ch-${c.id}"><i>${c.show}</i></span>`; }
    if (pr.kind === "blender") return `<span class="ltown-blender-in">${P.blender.map((r) => `<i>${face(r)}</i>`).join("")}</span>`;
    if (pr.kind === "picker") return `<span class="ltown-basket-top">${(pr.spawn || []).slice(0, 5).map((r) => `<i>${face(r)}</i>`).join("")}</span>`;
    if (pr.kind === "patch") { const st = P.farm[pr.id] || 0, crop = item(pr.crop); return st >= 2 ? `<span class="ltown-crop st${st}">${st === 2 ? "🌱" : st === 3 ? "🌿" : crop.emoji}</span>` : ""; }
    if (pr.kind === "xray") { const f = flashes[pr.id]; return f?.until > Date.now() ? `<span class="ltown-xray-screen">${skeletonSVG(f.kind)}</span>` : ""; }
    return "";
  }
  function propsHTML(place) {
    return propsAt(place.id).map((pr) => {
      const style = `left:${pr.x}%;top:${pr.y}%;width:${pr.w}%;height:${pr.h}%`;
      if (pr.painted) return `<button class="ltown-prop painted k-${pr.kind}" style="${style}" data-action="ltown-prop" data-prop="${pr.id}" aria-label="${e(pr.en)} · ${e(pr.vi)}">${propInner(place.id, pr)}</button>`;
      const { back, front } = propParts(pr.kind, propState(place.id, pr));
      const ready = (pr.kind === "patch" && (p().farm[pr.id] || 0) >= 4) || (pr.kind === "blender" && p().blender.length >= 2);
      return `<button class="ltown-prop k-${pr.kind} ${ready ? "ready" : ""}" style="${style}" data-action="ltown-prop" data-prop="${pr.id}" aria-label="${e(pr.en)} · ${e(pr.vi)}">${back}${propInner(place.id, pr)}</button>${front ? `<div class="ltown-prop-front" style="${style};z-index:${Math.round((pr.y + pr.h) * 10) + 6}">${front}</div>` : ""}`;
    }).join("");
  }
  function flash(locId, prId, data, ms = 2600) { flashes[prId] = { ...data, until: Date.now() + ms }; later(() => { if (flashes[prId]?.until <= Date.now()) { delete flashes[prId]; if (p().loc === locId) api.render(); } }, ms + 40); }

  function tapProp(id) {
    const place = api.loc(); if (!place) return;
    const pr = prop(place.id, id); if (!pr) return;
    const P = p();
    api.event(`prop:${place.id}:${pr.id}`);
    const el = sceneEl(`.ltown-prop[data-prop="${pr.id}"]`);
    let en = "", vi = "";
    switch (pr.kind) {
      case "bath": en = "Splish, splash! Put a friend in the bath."; vi = "Tõm tõm! Đặt một bạn vào bồn tắm nhé."; flash(place.id, pr.id, {}, 1800); sfx.splash(); break;
      case "tv": {
        P.tv = (P.tv + 1) % tvChannels.length;
        const c = tvChannels[P.tv];
        en = c.en; vi = c.vi;
        if (c.id === "cooking") { const hint = blenderRecipes.find((r) => !api.has(`recipe:${r.id}`)) || pick(blenderRecipes); en = `Cooking show! ${hint.hint[0]}`; vi = `Chương trình nấu ăn! ${hint.hint[1]}`; }
        api.event(`tv:${c.id}`); sfx.pop();
        const bin = P.wishes.bin;
        for (const [cid, w] of Object.entries(P.wishes)) if (w.k === "tv" && w.ref === c.id && api.thingsAt(place.id).some((t) => t.k === "c" && t.r === cid)) fulfil(cid, "Yay! I love this show! Thank you!");
        void bin; checkParty(place);
        break;
      }
      case "blender": return blend(place, pr, el);
      case "picker": openPeek(place, pr.id, pr.spawn, pr); return;
      case "gumball": return gumball(place, pr, el);
      case "piano": api.setOverlay({ type: "piano" }); api.render(); sfx.note(pianoKeys[0].f); return;
      case "fountain": return wish(place, pr, el);
      case "chest": if (api.has("puzzle:treasure")) { en = "The chest is empty now. You are a great pirate!"; vi = "Rương trống rồi. Con là cướp biển giỏi lắm!"; } else { en = "It's locked. I need a key!"; vi = "Rương bị khóa. Cần một chiếc chìa khóa!"; } break;
      case "xray": if (job?.id === "doctor") return doctorStep("xray"); en = "Put a friend in the X-ray machine. We can see the bones!"; vi = "Đặt một bạn vào máy X-quang. Mình sẽ thấy xương!"; break;
      case "scale": if (job?.id === "doctor") return doctorStep("scale"); en = "Put someone on the scale. How heavy are they?"; vi = "Đặt ai đó lên cân. Họ nặng bao nhiêu?"; break;
      case "sink": en = "Put a friend here and wash their hair."; vi = "Đặt một bạn vào đây để gội đầu."; sfx.splash(); break;
      case "patch": {
        const st = P.farm[pr.id] || 0, crop = item(pr.crop);
        if (st >= 4) {
          P.farm[pr.id] = 0;
          addThing(place.id, pr.crop, pr.x + pr.w / 2, pr.y + 2);
          api.event(`harvest:${pr.crop}`); sfx.pop();
          if (pr.crop === "sunflower") solve("sunflower");
          en = `You picked ${phrase(pr.crop)}!`; vi = `Con đã hái được ${crop.vi}!`;
        } else if (st === 0) { en = "Plant some seeds here."; vi = "Gieo hạt giống vào đây nhé."; }
        else { en = "Water me, please! I'm thirsty."; vi = "Tưới nước cho tớ với! Tớ khát."; }
        break;
      }
      case "nest": en = P.nest ? "The egg needs to be warm. Bring the hen!" : "Put an egg in the nest."; vi = P.nest ? "Trứng cần được ủ ấm. Đưa gà mái đến!" : "Đặt một quả trứng vào tổ."; break;
    }
    api.save(); api.checkProgress(); api.save(); api.render();
    if (en) say(en, vi, sceneEl(`.ltown-prop[data-prop="${pr.id}"]`));
  }
  function blend(place, pr) {
    const P = p();
    if (P.blender.length < 2) { say("Put two or three fruits in the blender.", "Bỏ hai hoặc ba loại quả vào máy xay nhé.", sceneEl(`.ltown-prop[data-prop="${pr.id}"]`)); return; }
    const key = [...P.blender].sort().join("+");
    const rec = blenderRecipes.find((r) => [...r.inputs].sort().join("+") === key);
    const out = rec ? rec.id : "smoothie_mystery";
    P.blender = [];
    flash(place.id, pr.id, { color: item(out).cup === "rainbow" ? "#ffb347" : item(out).cup }, 1100);
    sfx.whir();
    const t = addThing(place.id, out, pr.x + pr.w + 4, pr.y + pr.h - 2);
    const first = rec && !api.has(`recipe:${out}`);
    api.event(`recipe:${out}`); api.event(`cook:${out}`);
    if (rec?.puzzle) solve(rec.puzzle);
    api.save(); api.checkProgress(); api.save(); api.render();
    const it = item(out);
    later(() => { sfx.ding(); say(rec ? `Whirr! ${an(it.en)[0].toUpperCase()}${an(it.en).slice(1)} ${it.en}!` : "Hmm… a mystery smoothie! Try other fruits.", rec ? `Rè rè! ${it.vi}!` : "Hừm… sinh tố bí ẩn! Thử loại quả khác nhé.", t && elOfUid(t.u)); if (first) api.toast(`🧪 Công thức mới: ${it.vi}! Xem trong 🧪 Sổ công thức.`); }, 900);
  }
  function gumball(place, pr) {
    const P = p();
    if (P.coins < 2) { say("It costs two coins.", "Cần hai xu nhé.", sceneEl(`.ltown-prop[data-prop="${pr.id}"]`)); return; }
    P.coins -= 2; sfx.coin();
    const ref = pick(gumballPrizes);
    const t = addThing(place.id, ref, pr.x + pr.w / 2 - 4, pr.y + pr.h + 4);
    api.event(`gumball:${ref}`);
    api.save(); api.checkProgress(); api.save(); api.render();
    later(() => { sfx.pop(); say(`Surprise! ${an(item(ref).en)[0].toUpperCase()}${an(item(ref).en).slice(1)} ${item(ref).en}!`, `Bất ngờ! ${item(ref).vi}!`, t && elOfUid(t.u)); }, 300);
  }
  function wish(place, pr) {
    const P = p();
    if (P.coins < 1) { say("Throw a coin and make a wish!", "Ném một xu rồi ước nhé!", sceneEl(`.ltown-prop[data-prop="${pr.id}"]`)); return; }
    P.coins -= 1; sfx.splash();
    if (P.night && !api.has("puzzle:starwish")) {
      solve("starwish");
      addThing(place.id, "gem", pr.x + pr.w / 2, pr.y + pr.h + 2); addThing(place.id, "star", pr.x + pr.w / 2 + 6, pr.y + pr.h);
      api.save(); api.checkProgress(); api.save(); api.render();
      later(() => say("A shooting star! Your wish came true!", "Sao băng! Điều ước thành sự thật rồi!", sceneEl(`.ltown-prop[data-prop="${pr.id}"]`)), 200);
      return;
    }
    const lucky = Math.random() < 0.25;
    let t = null;
    if (lucky) P.coins += 3; else t = addThing(place.id, pick(fountainWishes), pr.x + pr.w / 2 + rnd(10) - 5, pr.y + pr.h + 3);
    api.event("fountain");
    api.save(); api.checkProgress(); api.save(); api.render();
    later(() => { if (lucky) { sfx.coin(); say("Lucky you! Three coins!", "May mắn quá! Ba xu!", sceneEl(`.ltown-prop[data-prop="${pr.id}"]`)); } else { sfx.magic(); say(`Your wish: ${phrase(t.r)}!`, `Điều ước: ${item(t.r).vi}!`, elOfUid(t.u)); } }, 200);
  }
  function checkParty(place) {
    if (place.id !== "home" || tvChannels[p().tv].id !== "music") return;
    const tv = prop("home", "tv");
    const near = api.thingsAt("home").filter((t) => t.k === "c" && Math.abs(t.x - (tv.x + tv.w / 2)) < 22);
    if (near.length >= 3 && solve("party")) later(() => api.speak("Party time! Everybody dance!"), 600);
  }

  // Item dropped somewhere in the scene (not on a person or animal). True when handled.
  function dropItemAt(t, pt, things) {
    const place = api.loc(); if (!place) return false;
    const pr = propAt(place.id, pt); if (!pr) return false;
    const P = p(), it = item(t.r), el = () => sceneEl(`.ltown-prop[data-prop="${pr.id}"]`);
    const remove = () => things.splice(things.indexOf(t), 1);
    const bounce = () => { t.h = null; t.x = clamp(pr.x + pr.w + 3, 4, 96); t.y = clamp(pr.y + pr.h, 8, 94); };
    switch (pr.kind) {
      case "blender":
        if (!it.food || it.cup) { bounce(); sfx.wrong(); say("Only fruit, milk or water in the blender!", "Chỉ bỏ trái cây, sữa hoặc nước vào máy xay thôi!", el()); return true; }
        if (P.blender.length >= 3) { bounce(); say("The blender is full. Tap it to blend!", "Máy xay đầy rồi. Chạm để xay!", el()); return true; }
        remove(); P.blender.push(t.r); sfx.pop(); api.learn(t.r);
        later(() => say(`${it.en} in the blender.`, `Cho ${it.vi} vào máy xay.`, el()), 60);
        return true;
      case "patch": {
        const st = P.farm[pr.id] || 0;
        if (t.r === "seeds") {
          if (st > 0) { bounce(); say("Something is growing here already.", "Ở đây đang có cây mọc rồi.", el()); return true; }
          remove(); P.farm[pr.id] = 1; api.event("plant"); sfx.pop();
          later(() => say("You planted the seeds. Now give them water!", "Con đã gieo hạt. Giờ tưới nước nhé!", el()), 60); return true;
        }
        if (t.r === "water") {
          if (st === 0) { bounce(); say("Plant some seeds first!", "Gieo hạt trước đã!", el()); return true; }
          if (st >= 4) { bounce(); say("It's ready! Tap to pick it.", "Chín rồi! Chạm để hái.", el()); return true; }
          remove(); P.farm[pr.id] = st + 1; api.event("water"); flash(place.id, pr.id, {}, 1500); sfx.splash();
          const msg = P.farm[pr.id] >= 4 ? [`Look! ${phrase(pr.crop)[0].toUpperCase()}${phrase(pr.crop).slice(1)}! Tap to pick it.`, `Nhìn kìa! ${item(pr.crop).vi}! Chạm để hái.`] : ["Grow, grow, grow!", "Lớn lên nào!"];
          later(() => say(msg[0], msg[1], el()), 60); return true;
        }
        return false;
      }
      case "nest":
        if (t.r === "egg") {
          if (P.nest) { bounce(); say("There is an egg in the nest already.", "Trong tổ có trứng rồi.", el()); return true; }
          remove(); P.nest = 1; sfx.pop(); later(() => say("The egg is in the nest. Who can keep it warm?", "Trứng nằm trong tổ rồi. Ai sẽ ủ ấm nhỉ?", el()), 60); return true;
        }
        if (t.r === "hen") {
          t.x = clamp(pr.x + pr.w / 2, 4, 96); t.y = clamp(pr.y + 2, 6, 94);
          if (!P.nest) { later(() => say("Cluck! The nest is empty.", "Cục tác! Tổ trống trơn.", el()), 60); return true; }
          P.nest = 0; api.event("hatch"); sfx.magic();
          const chick = addThing(place.id, "chick", pr.x + pr.w + 3, pr.y + pr.h - 1);
          solve("chick");
          later(() => say("Crack, crack! A baby chick! Cheep cheep!", "Lách tách! Một chú gà con! Chiếp chiếp!", chick && elOfUid(chick.u)), 300);
          return true;
        }
        return false;
      case "chest":
        if (t.r !== "key") return false;
        if (api.has("puzzle:treasure")) { bounce(); return true; }
        remove(); solve("treasure"); P.coins += 15;
        addThing(place.id, "gem", pr.x - 3, pr.y + pr.h - 2); addThing(place.id, "trophy", pr.x + 2, pr.y + pr.h - 6); addThing(place.id, "star", pr.x - 8, pr.y + pr.h);
        later(() => say("Click! The chest is open. Treasure! Fifteen coins!", "Cạch! Rương mở rồi. Kho báu! Mười lăm xu!", el()), 120);
        return true;
      case "xray": {
        t.h = null; t.x = clamp(pr.x + pr.w / 2, 4, 96); t.y = clamp(pr.y + pr.h * 0.62, 8, 94);
        const kind = t.r === "teddy" ? "teddy" : it.pet ? "animal" : null;
        if (!kind) return false;
        flash(place.id, pr.id, { kind });
        api.event(`xray:${t.r}`); sfx.whir();
        if (t.r === "teddy") solve("teddyxray");
        later(() => say(t.r === "teddy" ? "Look! The teddy bear has a big heart inside!" : `Look at the ${it.en}'s bones!`, t.r === "teddy" ? "Nhìn kìa! Gấu bông có trái tim to bên trong!" : `Nhìn xương của ${it.vi} kìa!`, el()), 300);
        return true;
      }
      case "scale": {
        t.h = null; t.x = clamp(pr.x + pr.w / 2, 4, 96); t.y = clamp(pr.y + 2, 6, 94);
        const kg = WEIGHT[t.r] || 1;
        flash(place.id, pr.id, { kg }, 4000); api.event(`weigh:${t.r}`); sfx.ding();
        if (t.r === "dinosaur") solve("bigdino");
        later(() => say(`${kg} kilogram${kg > 1 ? "s" : ""}!${kg > 300 ? " Wow, so heavy!" : ""}`, `${kg} ki-lô-gam!${kg > 300 ? " Ôi, nặng quá!" : ""}`, el()), 80);
        return true;
      }
      case "bath":
        if (["dog", "puppy"].includes(t.r)) { t.h = null; t.x = clamp(pr.x + pr.w / 2, 4, 96); t.y = clamp(pr.y + pr.h * 0.5, 8, 94); flash(place.id, pr.id, {}, 2500); sfx.splash(); solve("bubbles"); later(() => say(`Bubble bath! The ${it.en} is clean and happy. Woof!`, `Tắm bong bóng! ${it.vi} sạch sẽ và vui lắm. Gâu!`, el()), 80); return true; }
        return false;
      default: return false;
    }
  }
  // A person was put down somewhere: bath, swing, X-ray, scale, sink, bed…
  function placeChar(t, pt) {
    const place = api.loc(); if (!place) return;
    const P = p(), w = P.wishes[t.r];
    const pr = propAt(place.id, pt);
    const swing = place.hotspots.find((h) => h.id === "swing");
    const big = ADULTS.has(t.r);
    if (pr?.kind === "bath") {
      t.x = pr.x + pr.w / 2; t.y = pr.y + pr.h * 0.97;
      api.event(`bath:${t.r}`); sfx.splash();
      if (w?.k === "dirty") fulfil(t.r, "Splish, splash! I'm clean now! Thank you!");
      else later(() => say("Splish, splash! I love bath time!", "Tõm tõm! Mình thích tắm lắm!", elOfUid(t.u)), 60);
    } else if (pr?.kind === "xray") {
      t.x = pr.x + pr.w / 2; t.y = pr.y + pr.h * 0.98;
      flash(place.id, pr.id, { kind: "person" }); api.event(`xray:${t.r}`); sfx.whir();
      later(() => say("Look! I can see the bones!", "Nhìn kìa! Thấy cả xương!", sceneEl(`.ltown-prop[data-prop="${pr.id}"]`)), 300);
    } else if (pr?.kind === "scale") {
      t.x = pr.x + pr.w / 2; t.y = pr.y + pr.h * 0.72;
      const kg = t.r === "bin" ? 11 : big ? 55 + rnd(15) : 20 + rnd(6);
      flash(place.id, pr.id, { kg }, 4000); api.event(`weigh:${t.r}`); sfx.ding();
      later(() => say(`${kg} kilograms!`, `${kg} ki-lô-gam!`, sceneEl(`.ltown-prop[data-prop="${pr.id}"]`)), 80);
    } else if (pr?.kind === "sink") {
      t.x = pr.x + pr.w / 2 - 2; t.y = pr.y + pr.h + 6; sfx.splash(); api.event(`wash:${t.r}`);
      if (w?.k === "dirty") fulfil(t.r, "My hair is clean! Thank you!");
      else later(() => say("Wash, wash! Bubbles on my head!", "Gội gội! Bong bóng trên đầu!", elOfUid(t.u)), 60);
    } else if (swing && inRect(pt, swing)) {
      t.x = swing.x + swing.w / 2; t.y = swingSeat(swing); api.event(`swing:${t.r}`);
      if (w?.k === "bored") fulfil(t.r, "Whee! This is fun! Thank you!");
      else later(() => say("Whee! Higher, higher!", "Vèo! Cao nữa, cao nữa!", elOfUid(t.u)), 60);
    } else if (place.zones.bed && api.zoneHas(t, place.zones.bed)) {
      if (w?.k === "sleepy") fulfil(t.r, "Zzz… Good night. Thank you!");
    }
    checkParty(place);
  }
  const swingSeat = (swing) => swing.y + swing.h * 0.95;
  const swinging = (place, t) => { const s = place.hotspots.find((h) => h.id === "swing"); return !!s && t.x >= s.x && t.x <= s.x + s.w && Math.abs(t.y - swingSeat(s)) < 4; };

  // ---------- containers: tap a cupboard and choose ----------
  function openPeek(place, id, refs, rect) {
    peek = { loc: place.id, id, refs, x: rect.x + rect.w / 2, y: rect.y };
    sfx.pop(); api.render();
  }
  function onHot(spot) {
    const place = api.loc();
    if (!place) return false;
    if (job?.id === "doctor" && spot.id === "chart") { doctorStep("chart"); return true; }
    if (job?.id === "shop" && spot.shop) { openPeek(place, spot.id, shopShelf, spot); return true; }
    if (job?.id === "teacher" && spot.id === "bookshelf") { openPeek(place, spot.id, schoolThings, spot); return true; }
    if (spot.spawn) { openPeek(place, spot.id, spot.spawn, spot); return true; }
    return false;
  }
  function take(ref) {
    const place = api.loc();
    if (!place || !peek || !peek.refs.includes(ref)) return;
    const t = addThing(place.id, ref, peek.x + rnd(10) - 5, clamp(peek.y + 30 + rnd(10), 30, 92));
    if (!t) return;
    sfx.pop(); api.event(`take:${ref}`);
    api.save(); api.checkProgress(); api.save(); api.render();
    const it = item(ref);
    api.speak(`${an(it.en)[0].toUpperCase()}${an(it.en).slice(1)} ${it.en}.`.replace(/^An? (milk|juice|water|tea|cheese|bread|grapes)/i, (m, w) => `Some ${w}`));
    api.bubble(elOfUid(t.u), `${it.emoji} ${it.en}`, it.vi);
  }
  function peekHTML(place) {
    if (!peek || peek.loc !== place.id) return "";
    const left = clamp(peek.x, 23, 77), top = peek.refs.length > 10 ? 4 : clamp(peek.y + 4, 4, 34);
    return `<div class="ltown-peek" style="left:${left}%;top:${top}%"><div class="ltown-peek-head"><b>Chọn đồ · Choose</b><button data-action="ltown-peek-close" aria-label="Đóng">✖</button></div><div class="ltown-peek-grid">${peek.refs.map((r) => `<button data-action="ltown-take" data-ref="${r}" title="${e(item(r).vi)}"><span>${face(r)}</span><small>${e(item(r).en)}</small></button>`).join("")}</div></div>`;
  }

  // ---------- jobs ----------
  function randomLook(stylist = false) {
    return { skin: rnd(5), hair: pick(stylist ? ["long", "bob", "short", "pony", "curly", "braid"] : ["long", "bob", "short", "pony", "curly", "pigtails", "braid", "spiky", "bun"]), hairColor: pick([0, 1, 2, 4]), top: rnd(9), bottom: pick(["skirt", "pants", "shorts"]), bottomColor: rnd(9), shoes: rnd(9), wear: {} };
  }
  function itemsReq(pool, lvl, opener) {
    const kinds = lvl === 1 ? 1 : lvl === 2 ? 1 + rnd(2) : 2 + (Math.random() < 0.3 ? 1 : 0);
    const items = {};
    const usable = [...pool];
    while (Object.keys(items).length < Math.min(kinds, usable.length)) {
      const ref = usable.splice(rnd(usable.length), 1)[0];
      const countable = !NONCOUNT.has(ref) && !["scissors", "schoolbag"].includes(ref);
      items[ref] = countable && lvl >= 2 && Math.random() < (lvl === 3 ? 0.7 : 0.45) ? 2 + rnd(lvl === 3 ? 4 : 2) : 1;
    }
    const parts = Object.entries(items);
    const en = `${opener} ${joinEn(parts.map(([r, n]) => phrase(r, n)))}, please.`.replace(/^ /, "");
    const vi = `Cho mình ${joinVi(parts.map(([r, n]) => viPhrase(r, n)))} nhé.`;
    return { kind: "items", items, en: en[0].toUpperCase() + en.slice(1), vi };
  }
  function makeRequest() {
    const L = job.lvl;
    switch (job.id) {
      case "cafe": return itemsReq([...cafeMenu[1], ...(L >= 2 ? cafeMenu[2] : []), ...(L >= 3 ? cafeMenu[3] : [])], L, L === 1 ? "" : L === 2 ? "Can I have" : "I'd like");
      case "shop": return itemsReq(shopShelf, L, L === 1 ? "I need" : "Hello! I need");
      case "teacher": return itemsReq(schoolThings, L, L === 1 ? "" : "Can I have");
      case "doctor": {
        const pool = doctorCases.filter((c) => c.lvl <= L);
        const top = pool.filter((c) => c.lvl === L);
        const c = Math.random() < 0.6 ? pick(top) : pick(pool);
        return { kind: "steps", steps: c.steps, en: c.en, vi: c.vi, done: [] };
      }
      case "stylist": {
        const look = job.visitor.look, len = hairLength[look.hair] || "short";
        const want = {};
        const dyes = ["dye_pink", "dye_purple", "dye_blue", "dye_yellow", "dye_brown"].filter((d) => item(d).hair !== look.hairColor);
        const lenTarget = len === "long" ? "short" : len === "short" ? "long" : pick(["long", "short"]);
        if (L === 1) { if (Math.random() < 0.5) want.len = lenTarget; else want.dye = pick(dyes); }
        else { want.len = lenTarget; want.dye = pick(dyes); if (L === 3) want.wear = pick(stylistWear); }
        const colour = want.dye ? item(want.dye).colour : "";
        const hairEn = `${want.len ? `${want.len} ` : ""}${colour ? `${colour} ` : ""}hair`;
        const vLen = want.len ? (want.len === "long" ? " dài" : " ngắn") : "", vCol = want.dye ? ` màu ${item(want.dye).vi.replace("thuốc nhuộm ", "")}` : "";
        const en = L === 1 ? `${hairEn[0].toUpperCase()}${hairEn.slice(1)}, please!` : `I want ${hairEn}${want.wear ? ` and ${phrase(want.wear)}` : ""}, please.`;
        return { kind: "look", want, en, vi: `Mình muốn tóc${vLen}${vCol}${want.wear ? ` và ${item(want.wear).vi}` : ""} nhé.` };
      }
      case "farmer": {
        const pool = farmRequests.filter((r) => r.lvl <= L);
        const r = Math.random() < 0.6 ? pick(pool.filter((x) => x.lvl === L)) : pick(pool);
        return { kind: "farm", items: r.items || null, event: r.event || null, en: r.en, vi: r.vi };
      }
      case "seek": {
        const spot = pick(hideSpots.park.filter((s) => s.id !== job.lastSpot));
        job.lastSpot = spot.id;
        const h = pick(hiders);
        const word = pick(["Where is", "Can you find", "Find"]);
        const en = word === "Find" ? `Find ${h.en}! It's ${spot.en}.` : `${word} ${h.en}? It's ${spot.en}.`;
        return { kind: "seek", spot: spot.id, hider: h.ref, en, vi: `${h.vi[0].toUpperCase()}${h.vi.slice(1)} ở đâu? Nó ở ${spot.vi}.` };
      }
      case "babysit": {
        const w = newWish("bin", ["hungry", "thirsty", "sleepy", "dirty", "sad", "tv"], "home");
        const tx = wishText("bin", w);
        return { kind: "wish", en: tx.en, vi: tx.vi };
      }
    }
    return null;
  }
  function startJob(id, lvl) {
    const j = jobById[id], place = api.loc();
    if (!j || !place || place.id !== j.loc) return;
    if (lvl > p().jobs[id].lvl) { api.toast("🔒 Cấp này chưa mở. Được 10 ⭐ ở cấp trước nhé!"); return; }
    if (id === "babysit") {
      const f = api.charThing("bin");
      if (f && f.where !== "home") {
        const src = f.where === "bag" ? p().bag : api.thingsAt(f.where);
        src.splice(src.indexOf(f.t), 1); for (const o of src) if (o.h === f.t.u) o.h = null;
        api.thingsAt("home").push({ ...f.t, x: 58, y: 95, h: null });
      }
    }
    job = { id, lvl, loc: j.loc, i: 0, stars: [], mistakes: 0, req: null, visitor: null, ev: [], busy: false };
    peek = null; api.setOverlay(null);
    nextRequest();
  }
  function nextRequest() {
    if (!job) return;
    job.i++;
    if (job.i > 5) return finishJob();
    job.mistakes = 0; job.ev = []; job.got = {}; job.busy = false;
    const spot = jobById[job.id].spot;
    job.visitor = spot ? { name: pick(visitorNames), look: randomLook(job.id === "stylist"), x: spot.x, y: spot.y } : null;
    job.req = makeRequest();
    api.save(); api.render();
    later(() => { if (job) { api.speak(job.req.en); sfx.pop(); } }, 350);
  }
  function stars(m) { return m === 0 ? 3 : m === 1 ? 2 : 1; }
  function completeRequest() {
    if (!job || job.busy) return;
    job.busy = true;
    const s = stars(job.mistakes);
    job.stars.push(s); p().coins += s;
    sfx.win();
    if (job.visitor) job.visitor.mood = "joy";
    api.save(); api.render(); api.celebrate();
    api.speak(["Thank you! Bye-bye!", "Perfect! Thank you so much!", "You are a star! Bye!"][rnd(3)]);
    api.toast(`${"⭐".repeat(s)} +${s} xu · ${job.i}/5`);
    later(nextRequest, 1700);
  }
  function mistake(en, vi, el) { if (!job) return; job.mistakes++; sfx.wrong(); if (job.visitor) { job.visitor.mood = "yuck"; later(() => { if (job?.visitor) { job.visitor.mood = ""; api.render(); } }, 1600); } say(en, vi, el); api.render(); }
  function finishJob() {
    const total = job.stars.reduce((a, b) => a + b, 0);
    const rec = p().jobs[job.id];
    const unlocked = total >= 10 && job.lvl === rec.lvl && rec.lvl < 3;
    rec.best = Math.max(rec.best, total); rec.plays++; rec.stars += total;
    if (unlocked) rec.lvl++;
    let bonus = 0;
    if (total === 15) { bonus = 5; p().coins += 5; if (!api.has(`perfect:${job.id}`)) api.giveItem("medal"); }
    api.event(`job:${job.id}`); api.event(`job:${job.id}:${job.lvl}`);
    api.setOverlay({ type: "jobdone", id: job.id, lvl: job.lvl, total, unlocked, bonus });
    if (total === 15) api.event(`perfect:${job.id}`);
    job = null; api.save(); api.checkProgress(); api.save(); api.render();
    sfx.win();
    api.speak(total >= 13 ? "Amazing work! You are a super helper!" : total >= 10 ? "Great job today!" : "Good work! Try again for more stars!");
  }
  function stopJob() { job = null; peek = null; api.render(); }
  function visitorEl() { return sceneEl(".ltown-visitor"); }
  function needsLeft() { return Object.entries(job.req.items || {}).filter(([r, n]) => (job.got[r] || 0) < n); }
  function checkFarmDone() {
    const r = job.req;
    const itemsOk = !r.items || needsLeft().length === 0;
    const evOk = !r.event || job.ev.includes(r.event);
    if (itemsOk && evOk) completeRequest();
  }
  // Something was dropped on the job customer.
  function dropOnVisitor(t, things) {
    if (!job || !job.req || job.busy) return false;
    const it = item(t.r), r = job.req, el = visitorEl();
    const back = () => { t.h = null; t.x = clamp(job.visitor.x + 10, 4, 96); t.y = clamp(job.visitor.y - 14, 6, 94); };
    const remove = () => things.splice(things.indexOf(t), 1);
    if (r.kind === "items" || r.kind === "farm") {
      const need = r.items?.[t.r] || 0;
      if (need && (job.got[t.r] || 0) < need) {
        remove(); job.got[t.r] = (job.got[t.r] || 0) + 1; sfx.ding();
        const left = needsLeft();
        if (!left.length) { r.kind === "farm" ? checkFarmDone() : completeRequest(); }
        else { const n = job.got[t.r]; say(n > 1 ? `${NUM[n] || n} ${plural(it.en)}. Thank you!` : `Thank you! ${it.en[0].toUpperCase()}${it.en.slice(1)}.`, `Cảm ơn! ${n} ${it.vi}.`, el); api.render(); }
        return true;
      }
      back();
      if (need) mistake(`That's enough ${plural(it.en)}, thank you!`, `Đủ ${it.vi} rồi, cảm ơn!`, el);
      else mistake(`No, thank you. ${r.en}`, `Không phải món này. ${r.vi}`, el);
      return true;
    }
    if (r.kind === "steps") {
      const next = r.steps.find((s) => !r.done.includes(s));
      if (t.r === next) {
        r.done.push(t.r);
        const used = ["medicine", "bandage", "water"].includes(t.r);
        if (used) remove(); else if (t.r === "glasses") { remove(); job.visitor.look.wear.face = "glasses"; } else back();
        sfx.ding();
        if (r.done.length === r.steps.length) completeRequest();
        else { say(doctorTools[t.r] || "Good!", "Tốt lắm! Bước tiếp theo nào.", el); api.render(); }
        return true;
      }
      back();
      if (r.steps.includes(t.r)) say(`Not yet! First, use the ${next === "xray" ? "X-ray machine" : next === "chart" ? "health posters" : next === "scale" ? "scale" : item(next).en}.`, "Chưa đâu! Làm bước trước đã.", el);
      else mistake(`Hmm, I don't need the ${it.en}. ${r.en}`, `Hừm, mình không cần ${it.vi}. ${r.vi}`, el);
      return true;
    }
    if (r.kind === "look") {
      const look = job.visitor.look, before = lookDistance(look, r.want);
      if (it.wear) { look.wear[it.wear] = t.r; remove(); sfx.pop(); }
      else if (it.tool || t.r === "scissors" || t.r === "shampoo") { styleLook(look, t.r); back(); }
      else { back(); mistake("No, thank you! I'm here for my hair.", "Không cần đâu! Mình đến để làm tóc.", el); return true; }
      const after = lookDistance(look, r.want);
      if (after === 0) completeRequest();
      else if (after >= before && t.r !== "shampoo") mistake(`Oh no! ${r.en}`, `Ôi không! ${r.vi}`, el);
      else { say(["Nice!", "Looking good!", "Oh, I like it!"][rnd(3)], "Đẹp quá!", el); api.render(); }
      return true;
    }
    return false;
  }
  function lookDistance(look, want) {
    let d = 0;
    const len = hairLength[look.hair] || "short";
    if (want.len) d += want.len === len ? 0 : (want.len === "long" ? { short: 2, bob: 1 }[len] : { long: 2, bob: 1 }[len]) || 1;
    if (want.dye && look.hairColor !== item(want.dye).hair) d += 1;
    if (want.wear && !Object.values(look.wear).includes(want.wear)) d += 1;
    return d;
  }
  function doctorStep(step) {
    if (!job || job.id !== "doctor" || !job.req || job.busy) return;
    const r = job.req, next = r.steps.find((s) => !r.done.includes(s)), el = visitorEl();
    const machine = sceneEl(step === "chart" ? `.ltown-hot[data-spot="chart"]` : `.ltown-prop[data-prop="${step}"]`);
    if (step === "xray") flash("clinic", "xray", { kind: "person" });
    if (step === "scale") flash("clinic", "scale", { kg: 20 + rnd(6) }, 3000);
    if (step === next) {
      r.done.push(step); sfx.ding();
      if (r.done.length === r.steps.length) { completeRequest(); return; }
      say(doctorTools[step], "Tốt lắm! Bước tiếp theo nào.", machine || el); api.render(); return;
    }
    if (r.steps.includes(step)) { say("Not yet! Do the other step first.", "Chưa đâu! Làm bước kia trước.", el); api.render(); return; }
    mistake(`Hmm, I don't need that. ${r.en}`, `Hừm, không cần cái đó. ${r.vi}`, el);
  }
  function tapSeek(id) {
    if (!job || job.id !== "seek" || job.busy) return;
    const r = job.req;
    const spot = hideSpots.park.find((s) => s.id === id);
    if (id === r.spot) {
      r.found = true; sfx.magic(); api.event(`seek:${r.hider}`);
      api.render();
      completeRequest();
      later(() => say(`You found ${hiders.find((h) => h.ref === r.hider).en}!`, "Con tìm thấy rồi!", sceneEl(".ltown-found")), 120);
      return;
    }
    mistake(`Not ${spot.en}! ${r.en}`, `Không phải ${spot.vi}! ${r.vi}`, sceneEl(`.ltown-hide[data-id="${id}"]`));
  }
  function onEvent(key) {
    if (job?.req?.kind === "farm" && job.req.event && key === job.req.event && !job.busy) { job.ev.push(key); checkFarmDone(); }
  }
  function onFeed(pet, foodRef) {
    const place = api.loc(); if (!place) return;
    if (pet.r === "hen") { const egg = addThing(place.id, "egg", pet.x + 5, pet.y + 4); later(() => { sfx.pop(); say("Cluck cluck! An egg for you!", "Cục tác! Tặng con một quả trứng!", egg && elOfUid(egg.u)); }, 900); }
    if (pet.r === "cow") { const milk = addThing(place.id, "milk", pet.x - 6, pet.y + 4); later(() => { sfx.pop(); say("Moo! Here is some milk.", "Ò ò! Sữa đây nè.", milk && elOfUid(milk.u)); }, 900); }
    void foodRef;
  }

  function requestView(text, vi, lvl, mistakes, showPic) {
    const showEn = lvl <= 2 || mistakes >= 2, showVi = lvl === 1;
    return `${showPic ? `<span class="pic">${showPic}</span>` : ""}${showEn ? `<b>${e(text)}</b>` : `<b class="listen">🔊 ? ? ?</b>`}${showVi ? `<small>${e(vi)}</small>` : ""}`;
  }
  function reqPicture(r) {
    if (!r) return "";
    if (r.items) return Object.entries(r.items).map(([ref, n]) => `${n > 1 ? `<em>${n}×</em>` : ""}${face(ref)}`).join(" ");
    if (r.kind === "look") return `💇${r.want.dye ? `<i class="dot" style="background:${item(r.want.dye).bottle}"></i>` : ""}${r.want.len ? (r.want.len === "long" ? "↕️" : "✂️") : ""}${r.want.wear ? face(r.want.wear) : ""}`;
    if (r.kind === "steps") return r.steps.map((s) => (item(s) ? face(s) : { xray: "🩻", chart: "🫀", scale: "⚖️" }[s])).join(" ➜ ");
    if (r.kind === "farm" && r.event) return { plant: "🌱", water: "💧", hatch: "🐣" }[r.event] || (r.event.startsWith("feed:") ? `${item(r.event.split(":")[1])?.emoji || ""}${face(r.event.split(":")[2])}` : "🌾");
    if (r.kind === "seek") return item(r.hider)?.emoji || "🙈";
    return "";
  }
  function visitorHTML(place) {
    if (!job || job.loc !== place.id || !job.visitor || !job.req) return "";
    const v = job.visitor, r = job.req;
    const got = r.items ? `<span class="ltown-got">${Object.entries(r.items).map(([ref, n]) => `<i class="${(job.got[ref] || 0) >= n ? "ok" : ""}">${face(ref)}${n > 1 ? `<small>${job.got[ref] || 0}/${n}</small>` : ""}</i>`).join("")}</span>` : r.kind === "steps" ? `<span class="ltown-got">${r.steps.map((s) => `<i class="${r.done.includes(s) ? "ok" : ""}">${r.done.includes(s) ? "✅" : "⬜"}</i>`).join("")}</span>` : "";
    const wear = ["head", "face"].map((slot) => (v.look.wear[slot] ? `<span class="ltown-wear-${slot}">${item(v.look.wear[slot])?.emoji || ""}</span>` : "")).join("");
    return `<div class="ltown-thing ltown-char ltown-visitor ${job.busy ? "leaving" : ""}" data-visitor="1" style="left:${v.x}%;top:${v.y}%;z-index:${Math.round(v.y * 10) + 2}" role="img" aria-label="${e(v.name)}">${charSVG(v.look, v.mood || (job.mistakes ? "" : "wow"))}${wear}<span class="ltown-name">${e(v.name)}</span><button class="ltown-order" data-action="ltown-order">${requestView(r.en, r.vi, job.lvl, job.mistakes, job.lvl === 1 ? reqPicture(r) : "")}</button>${got}</div>`;
  }
  function seekHTML(place) {
    if (!job || job.id !== "seek" || place.id !== "park" || !job.req) return "";
    const r = job.req;
    return hideSpots.park.map((s) => `<button class="ltown-hide" data-action="ltown-seek" data-id="${s.id}" style="left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%" aria-label="${e(s.en)}"></button>`).join("") + (r.found ? (() => { const s = hideSpots.park.find((x) => x.id === r.spot); return `<span class="ltown-found" style="left:${s.x + s.w / 2}%;top:${s.y + s.h / 2}%">${item(r.hider).emoji}</span>`; })() : "");
  }
  function bannerHTML(place) {
    if (!job || job.loc !== place.id) return "";
    const j = jobById[job.id], got = job.stars.reduce((a, b) => a + b, 0);
    const r = job.req;
    const showReq = !job.visitor && r ? `<div class="ltown-job-req">${requestView(r.en, r.vi, job.lvl, job.mistakes, job.lvl === 1 ? reqPicture(r) : "")}</div>` : "";
    return `<div class="ltown-job-banner"><span>${j.emoji} <b>${e(j.title)}</b> · ${e(jobLevels[job.lvl - 1].vi)}</span><span>👤 ${Math.min(job.i, 5)}/5</span><span class="stars">⭐ ${got}</span><button data-action="ltown-order" aria-label="Nghe lại">🔊</button><button data-action="ltown-job-stop" aria-label="Dừng">✖</button></div>${showReq}`;
  }
  function nightHTML(place) {
    if (!p().night) return "";
    const outdoor = ["park", "farm"].includes(place.id);
    return `<div class="ltown-night ${outdoor ? "out" : ""}">${outdoor ? `<span class="ltown-moon" style="${place.id === "park" ? "left:91%;top:12%" : "left:10%;top:13%"}">🌙</span>` : ""}${Array.from({ length: outdoor ? 14 : 5 }, (_, i) => `<i style="left:${(i * 37) % 97 + 2}%;top:${(i * 23) % (outdoor ? 40 : 18) + 3}%;animation-delay:${(i % 5) * 0.4}s">✦</i>`).join("")}</div>`;
  }
  function sceneHTML(place) { return propsHTML(place) + visitorHTML(place) + seekHTML(place) + bannerHTML(place) + peekHTML(place) + nightHTML(place); }

  // Extras on each person in the scene: feeling face, wish bubble, swinging, dancing…
  function charExtras(t, place) {
    const w = wishOf(t.r);
    const cls = [];
    if (swinging(place, t)) cls.push("swinging");
    if (place.id === "home" && tvChannels[p().tv].id === "music" && Math.abs(t.x - 64) < 22) cls.push("dancing");
    if (w?.k === "dirty") cls.push("dirty");
    let html = "";
    if (w) {
      const L = job?.id === "babysit" && t.r === "bin" ? job.lvl : level(), tx = wishText(t.r, w);
      const inner = L === 1 || w.story ? (w.ref && w.k !== "tv" ? face(w.ref) : { sleepy: "🛏️", dirty: "🛁", bored: "🛝", tv: tvChannels.find((c) => c.id === w.ref)?.show || "📺" }[w.k] || "") : L === 2 ? `<b>${e(tx.word)}</b>` : "🔊";
      html = `<button class="ltown-wish k-${w.k}" data-action="ltown-wish" data-char="${t.r}" aria-label="${e(tx.en)}"><span class="k">${wishKinds[w.k].emoji}</span><span class="w">${inner}</span></button>`;
    }
    if (w?.k === "dirty") html += `<span class="ltown-mud" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`;
    return { mood: charMood(t.r), cls: cls.join(" "), html };
  }
  function tapWish(charId) {
    const w = wishOf(charId);
    if (!w) return;
    const f = api.charThing(charId), tx = wishText(charId, w);
    const L = level();
    api.speak(tx.en);
    if (L <= 2) api.bubble(f && elOfUid(f.t.u), tx.en, L === 1 ? tx.vi : "");
  }
  function tapChar(t, el) {
    const w = wishOf(t.r);
    if (!w) return false;
    const tx = wishText(t.r, w), L = level();
    api.speak(tx.en); api.bubble(el, L <= 2 ? tx.en : "🔊 …", L === 1 ? tx.vi : "");
    return true;
  }

  // ---------- side panel cards ----------
  function sideHTML(place) {
    const P = p();
    const j = townJobs.find((x) => x.loc === place?.id);
    let html = "";
    if (j) {
      const rec = P.jobs[j.id];
      if (job && job.id === j.id) {
        const r = job.req;
        html += `<section class="ltown-card ltown-job-card live"><span>💼 ĐANG LÀM VIỆC · ${j.emoji} ${e(j.vi.toUpperCase())}</span><h3>Khách ${Math.min(job.i, 5)}/5 · ⭐ ${job.stars.reduce((a, b) => a + b, 0)}</h3>${r ? `<p class="ltown-job-text">${job.lvl <= 2 || job.mistakes >= 2 ? `<b>${e(r.en)}</b>` : "<b>🔊 Nghe kỹ khách nói nhé!</b>"}${job.lvl === 1 ? `<small>${e(r.vi)}</small>` : ""}</p>` : ""}<p class="ltown-note">💡 ${e(j.how)}</p><div class="ltown-row"><button class="ltown-mini" data-action="ltown-order">🔊 Nghe lại</button><button class="ltown-link" data-action="ltown-job-stop">✖ Dừng</button></div></section>`;
      } else {
        html += `<section class="ltown-card ltown-job-card"><span>💼 VIỆC LÀM Ở ĐÂY · ${j.emoji}</span><h3>${e(j.title)} <small>${e(j.vi)}</small></h3><small>5 khách · mỗi khách tối đa ⭐⭐⭐ · Cao nhất: ${rec.best}/15 · Mở tới cấp ${rec.lvl}</small><button class="ltown-mini wide" data-action="ltown-job" data-job="${j.id}">💼 Bắt đầu làm việc</button></section>`;
      }
    }
    const wishing = Object.keys(P.wishes).filter((id) => place && api.thingsAt(place.id).some((t) => t.k === "c" && t.r === id));
    const next = helperBadges.find((b) => b.n > P.helped);
    html += `<section class="ltown-card ltown-help-card"><span>💛 GIÚP ĐỠ MỌI NGƯỜI</span><h3>${P.helped} lần giúp đỡ</h3><small>${wishing.length ? `Ở đây có ${wishing.length} người đang cần Bông. Chạm bong bóng trên đầu họ để nghe.` : "Mọi người ở đây đang vui. Đi nơi khác xem ai cần giúp nhé!"}${next ? ` · Còn ${next.n - P.helped} lần nữa được huy hiệu ${item(next.ref).emoji}` : ""}</small><div class="ltown-row ltown-levels"><b>Thử thách nghe:</b>${[[0, "Tự động"], [1, "Dễ"], [2, "Vừa"], [3, "Khó"]].map(([n, label]) => `<button class="ltown-chip ${P.level === n ? "on" : ""}" data-action="ltown-level" data-level="${n}">${label}</button>`).join("")}</div></section>`;
    return html;
  }
  function toolButtons() {
    const P = p();
    const found = [...blenderRecipes.map((r) => `recipe:${r.id}`), ...ovenRecipes.map((r) => `cook:${r.id}`)].filter((k) => api.has(k)).length;
    const solved = townPuzzles.filter((z) => api.has(`puzzle:${z.id}`)).length;
    return `<button data-action="ltown-recipes">🧪 Công thức · ${found}/${blenderRecipes.length + ovenRecipes.length}</button><button data-action="ltown-puzzles">🧩 Câu đố · ${solved}/${townPuzzles.length}</button><button data-action="ltown-night">${P.night ? "☀️ Trời sáng" : "🌙 Ban đêm"}</button><button data-action="ltown-sound">${P.sfx ? "🔊 Âm thanh: bật" : "🔇 Âm thanh: tắt"}</button>`;
  }

  // ---------- overlays ----------
  function overlayBody(ov) {
    const P = p();
    if (ov.type === "job") {
      const j = jobById[ov.id], rec = P.jobs[j.id];
      return `<div class="ltown-dialog ltown-jobs"><span>💼 VIỆC LÀM · ${j.emoji}</span><h2>${e(j.title)} · ${e(j.vi)}</h2><p>${e(j.how)}</p><p class="ltown-note">Mỗi ca có 5 khách. Làm đúng ngay lần đầu được ⭐⭐⭐. Được 10 ⭐ trở lên thì mở cấp tiếp theo.</p><div class="ltown-job-levels">${jobLevels.map((L) => `<button class="${L.n > rec.lvl ? "locked" : ""}" ${L.n > rec.lvl ? "disabled" : `data-action="ltown-job-start" data-job="${j.id}" data-level="${L.n}"`}><b>${L.n > rec.lvl ? "🔒" : "⭐".repeat(L.n)} Cấp ${L.n} · ${e(L.vi)}</b><small>${e(L.note)}</small></button>`).join("")}</div><p class="ltown-note">Kỷ lục: ${rec.best}/15 ⭐ · Đã làm ${rec.plays} ca</p><div class="ltown-row end"><button class="ltown-mini" data-action="ltown-close">Để sau</button></div></div>`;
    }
    if (ov.type === "jobdone") {
      const j = jobById[ov.id];
      return `<div class="ltown-dialog ltown-jobs done"><span>🎉 XONG CA LÀM VIỆC · ${j.emoji}</span><h2>${ov.total}/15 ⭐</h2><div class="ltown-bigstars">${Array.from({ length: 5 }, (_, i) => `<i style="animation-delay:${i * 0.12}s">${ov.total >= (i + 1) * 3 ? "🌟" : ov.total >= i * 3 + 1 ? "⭐" : "☆"}</i>`).join("")}</div><p>${ov.total >= 13 ? "Tuyệt vời! Bông là nhân viên giỏi nhất thị trấn!" : ov.total >= 10 ? "Giỏi lắm! Khách rất vui." : "Cố lên! Chơi lại để được nhiều sao hơn nhé."} +${ov.total + ov.bonus} xu.</p>${ov.unlocked ? `<p class="ltown-note">🔓 Đã mở <b>Cấp ${ov.lvl + 1}</b>: ${e(jobLevels[ov.lvl].note)}!</p>` : ""}${ov.bonus ? `<p class="ltown-note">🏅 Hoàn hảo 15/15! Thưởng thêm 5 xu.</p>` : ""}<div class="ltown-row center"><button class="ltown-primary" data-action="ltown-job-start" data-job="${j.id}" data-level="${ov.unlocked ? ov.lvl + 1 : ov.lvl}">▶ ${ov.unlocked ? `Thử cấp ${ov.lvl + 1}` : "Làm lại"}</button><button class="ltown-mini" data-action="ltown-close">Nghỉ ngơi</button></div></div>`;
    }
    if (ov.type === "recipes") {
      const blend = blenderRecipes.map((r) => {
        const got = api.has(`recipe:${r.id}`), it = item(r.id);
        return `<li class="${got ? "found" : ""}"><span>${got ? face(r.id) : "❓"}</span><div>${got ? `<b>${e(it.en)}</b><small>${e(it.vi)} = ${r.inputs.map((x) => item(x).emoji).join(" + ")}</small>` : `<b>${e(r.hint[0])} <button class="ltown-speak" data-action="ltown-speak" data-text="${e(r.hint[0])}" aria-label="Nghe">🔊</button></b><small>${e(r.hint[1])}</small>`}</div></li>`;
      }).join("");
      const oven = ovenRecipes.map((r) => { const got = api.has(`cook:${r.id}`); return `<li class="${got ? "found" : ""}"><span>${got ? item(r.id).emoji : "❓"}</span><div><b>${item(r.input).emoji} ➜ ${got ? e(item(r.id).en) : "?"}</b><small>${got ? e(item(r.id).vi) : `Thả ${item(r.input).vi} vào lò nướng`}</small></div></li>`; }).join("");
      return `<div class="ltown-dialog ltown-recipes"><span>🧪 SỔ CÔNG THỨC · PHÒNG THÍ NGHIỆM BẾP</span><h2>Bông đã nấu được gì?</h2><p class="ltown-note">Ở tiệm bánh: thả trái cây, sữa, nước vào 🥤 máy xay rồi chạm để xay. Thả đồ vào lò nướng để nướng. Bật ti vi kênh nấu ăn 👩‍🍳 để nghe gợi ý!</p><h3>🥤 Máy xay sinh tố</h3><ul class="ltown-recipe-list">${blend}</ul><h3>🔥 Lò nướng</h3><ul class="ltown-recipe-list">${oven}</ul><div class="ltown-row end"><button class="ltown-primary" data-action="ltown-close">Đi nấu thôi!</button></div></div>`;
    }
    if (ov.type === "puzzles") {
      const rows = townPuzzles.map((z) => {
        const got = api.has(`puzzle:${z.id}`), place = townLocationById[z.loc], open = api.unlocked(place);
        return `<li class="${got ? "found" : ""}"><span>${got ? z.emoji : open ? "🧩" : "🔒"}</span><div>${open ? `<b>${e(z.en)} <button class="ltown-speak" data-action="ltown-speak" data-text="${e(z.en)}" aria-label="Nghe">🔊</button></b><small>${place.emoji} ${e(place.vi)} · ${e(z.vi)}</small>` : `<small>Mở ${e(place.vi)} để chơi câu đố này.</small>`}</div>${got ? "<em>✅</em>" : ""}</li>`;
      }).join("");
      return `<div class="ltown-dialog ltown-recipes"><span>🧩 CÂU ĐỐ NHIỀU BƯỚC</span><h2>${townPuzzles.filter((z) => api.has(`puzzle:${z.id}`)).length}/${townPuzzles.length} câu đố đã giải</h2><p class="ltown-note">Mỗi câu đố cần làm vài việc theo đúng thứ tự. Giải xong được 🪙 8 xu và một điều bất ngờ!</p><ul class="ltown-recipe-list">${rows}</ul><div class="ltown-row end"><button class="ltown-primary" data-action="ltown-close">Đi giải đố!</button></div></div>`;
    }
    if (ov.type === "piano") {
      const s = simon;
      const status = !s ? `Chạm phím để chơi nhạc. Kỷ lục trò nhớ màu: <b>${P.piano}</b>` : s.playing ? "👀 Nhìn và nghe thật kỹ…" : s.over ? `Kết thúc! Con nhớ được <b>${s.score}</b> màu. ${s.score > 0 ? `+${Math.min(10, s.score)} xu` : ""}` : `🎹 Đến lượt Bông! Bấm lại ${s.seq.length} màu theo đúng thứ tự (${s.pos}/${s.seq.length})`;
      return `<div class="ltown-dialog ltown-piano"><span>🎹 ĐÀN PIANO CẦU VỒNG</span><h2>Color memory · Nhớ màu</h2><p class="ltown-note">${status}</p><div class="ltown-keys">${pianoKeys.map((k) => `<button class="ltown-key" style="--c:${k.color}" data-action="ltown-key" data-key="${k.id}"><b>${e(k.en)}</b><small>${e(k.vi)}</small></button>`).join("")}</div><div class="ltown-row center"><button class="ltown-primary" data-action="ltown-simon">${s && !s.over ? "🔄 Chơi lại từ đầu" : "🎮 Chơi trò nhớ màu"}</button><button class="ltown-mini" data-action="ltown-close">Đóng</button></div></div>`;
    }
    return null;
  }

  // ---------- colour memory (Simon) ----------
  function playSeq() {
    if (!simon) return;
    simon.playing = true; simon.pos = 0; api.render();
    api.speak(simon.seq.map((k) => k.en).join(", "));
    simon.seq.forEach((k, i) => later(() => { const b = sceneEl(`.ltown-key[data-key="${k.id}"]`) || document.querySelector?.(`.ltown-key[data-key="${k.id}"]`); b?.classList.add("lit"); sfx.note(k.f); later(() => b?.classList.remove("lit"), 420); }, 700 + i * 650));
    later(() => { if (simon) { simon.playing = false; api.render(); } }, 700 + simon.seq.length * 650);
  }
  function startSimon() { simon = { seq: [pick(pianoKeys)], pos: 0, playing: false, over: false, score: 0 }; playSeq(); }
  function pressKey(id) {
    const k = pianoKeys.find((x) => x.id === id);
    if (!k) return;
    sfx.note(k.f);
    if (!simon || simon.over) { api.speak(k.en); return; }
    if (simon.playing) return;
    if (simon.seq[simon.pos].id === id) {
      simon.pos++;
      if (simon.pos === simon.seq.length) {
        simon.score = simon.seq.length;
        simon.seq.push(pick(pianoKeys));
        later(() => { sfx.ding(); api.speak(["Good!", "Yes!", "Great memory!"][rnd(3)]); later(playSeq, 700); }, 300);
      }
      api.render();
      return;
    }
    sfx.wrong();
    simon.over = true;
    const coins = Math.min(10, simon.score);
    p().coins += coins;
    if (simon.score > P_best()) p().piano = simon.score;
    api.event(`piano:${simon.score}`);
    api.speak(`Oh! That was ${simon.seq[simon.pos].en}. You remembered ${simon.score}!`);
    api.save(); api.render();
  }
  const P_best = () => p().piano;

  // ---------- actions ----------
  function action(name, data) {
    switch (name) {
      case "ltown-prop": tapProp(data.prop); return true;
      case "ltown-take": take(data.ref); return true;
      case "ltown-peek-close": peek = null; api.render(); return true;
      case "ltown-wish": tapWish(data.char); return true;
      case "ltown-level": p().level = Number(data.level) || 0; api.save(); api.render(); return true;
      case "ltown-job": api.setOverlay({ type: "job", id: data.job }); api.render(); return true;
      case "ltown-job-start": startJob(data.job, Number(data.level) || 1); return true;
      case "ltown-job-stop": stopJob(); return true;
      case "ltown-order": if (job?.req) { api.speak(job.req.en); if (job.lvl <= 2 || job.mistakes >= 2) api.bubble(visitorEl() || sceneEl(".ltown-job-banner"), job.req.en, job.lvl === 1 ? job.req.vi : ""); } return true;
      case "ltown-seek": tapSeek(data.id); return true;
      case "ltown-recipes": api.setOverlay({ type: "recipes" }); api.render(); return true;
      case "ltown-puzzles": api.setOverlay({ type: "puzzles" }); api.render(); return true;
      case "ltown-night": p().night = !p().night; api.event(p().night ? "night" : "day"); api.speak(p().night ? "Good night! Look at the stars." : "Good morning! The sun is up."); api.save(); api.render(); return true;
      case "ltown-sound": p().sfx = !p().sfx; api.save(); api.render(); sfx.ding(); return true;
      case "ltown-key": pressKey(data.key); return true;
      case "ltown-simon": startSimon(); return true;
    }
    return false;
  }

  return {
    sceneHTML, sideHTML, toolButtons, overlayBody, charExtras, face, action,
    dropOnChar, dropItemAt, dropOnVisitor, placeChar, tapChar, bite, onHot, onEvent, onFeed,
    onEnter(place) { peek = null; if (job && job.loc !== place?.id) job = null; spawnWishes(place, true); },
    onLeave() { peek = null; job = null; simon = null; },
    closeOverlay() { simon = null; },
    start() {
      clearInterval(timer);
      timer = setInterval(() => {
        const place = api.loc();
        if (!place || api.busy()) return;
        if (spawnWishes(place)) api.render();
      }, 28000);
    },
    stop() { clearInterval(timer); timer = 0; },
    _job: () => job, _peek: () => peek, _simon: () => simon,
    _test: { next: () => nextRequest(), newWish, fulfil, startJob, tapSeek, doctorStep, completeRequest, take, openPeek, blend, styleLook, lookDistance },
  };
}
