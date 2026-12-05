import assert from 'node:assert/strict';
import { parseHTML } from 'linkedom';
import { townItems, townItemByRef, townCharacterById, townLocations, townLocationById, townChapters, townStories, giftPool, sayChecks } from './dist/life-town-data.js';
import { createLifeTown, sanitizeLifeTown } from './dist/life-town.js';
import { blenderRecipes, townJobs, townPuzzles, tvChannels, hairLength } from './dist/life-town-play-data.js';
import { charSVG, sceneSVG } from './dist/life-town-art.js';

// Data integrity
assert.equal(new Set(townItems.map((i) => i.ref)).size, townItems.length, 'unique item refs');
assert.equal(townLocations.length, 8);
assert.equal(townChapters.length, 9);
const obtainable = new Set([
  ...townLocations.flatMap((l) => l.seed.filter((s) => s.ref).map((s) => s.ref)),
  ...townLocations.flatMap((l) => l.hotspots.flatMap((h) => h.spawn || [])),
  ...townItems.filter((i) => i.price).map((i) => i.ref),
]);
for (const loc of townLocations) {
  for (const s of loc.seed) assert.ok(s.char ? townCharacterById[s.char] : townItemByRef[s.ref], `${loc.id} seed`);
  for (const h of loc.hotspots) for (const ref of h.spawn || []) assert.ok(townItemByRef[ref], `${loc.id}.${h.id} spawns ${ref}`);
  assert.ok(sceneSVG(loc.id).startsWith('<svg'), `${loc.id} art`);
}
const seededChars = townLocations.flatMap((l) => l.seed.filter((s) => s.char).map((s) => s.char));
assert.equal(new Set(seededChars).size, seededChars.length, 'each character seeded once');
for (const chapter of townChapters) {
  assert.ok(townLocationById[chapter.loc] && townCharacterById[chapter.speaker]);
  assert.ok(chapter.story.length === 2 && chapter.done.length === 2);
  for (const t of chapter.tasks) {
    assert.ok(t.en && t.vi, t.id);
    if (t.ref) assert.ok(obtainable.has(t.ref), `${t.id}: ${t.ref} can be found`);
    if (t.other) assert.ok(obtainable.has(t.other), `${t.id}: ${t.other} can be found`);
    if (t.char) assert.ok(townCharacterById[t.char], t.id);
    if (t.pet) assert.ok(townItemByRef[t.pet]?.pet, t.id);
    if (t.kind === 'feed') assert.ok(townItemByRef[t.ref].food, t.id);
    if (t.kind === 'place') assert.ok(townLocationById[t.loc].zones[t.zone], t.id);
    if (t.kind === 'tap') assert.ok(townLocationById[t.loc].hotspots.some((h) => h.id === t.spot), t.id);
    if (t.kind === 'say') assert.ok(sayChecks[t.phrase], t.id);
    if (t.kind === 'wear') assert.ok(townItemByRef[t.ref].wear, t.id);
    if (t.kind === 'buy') assert.ok(townItemByRef[t.ref].price, t.id);
  }
}
assert.match(charSVG(townCharacterById.dad.look), /^<svg/);

// Sanitizer keeps exactly one of every character and repairs damaged saves.
const fresh = sanitizeLifeTown({});
const allChars = (p) => [...Object.values(p.scenes).flat(), ...p.bag].filter((t) => t.k === 'c').map((t) => t.r).sort();
assert.deepEqual(allChars(fresh), Object.keys(townCharacterById).sort());
const broken = sanitizeLifeTown({ scenes: { home: [{ k: 'c', r: 'mom', x: 10, y: 90, u: 4 }, { k: 'c', r: 'mom', x: 10, y: 90, u: 5 }, { k: 'i', r: 'nope' }, { k: 'i', r: 'apple', u: 9, h: 4 }] }, bag: [{ k: 'c', r: 'nam', u: 2 }], coins: -5, chapter: 99 });
assert.deepEqual(allChars(broken), Object.keys(townCharacterById).sort());
assert.equal(broken.coins, 0);
assert.equal(broken.chapter, 0);
const apple = broken.scenes.home.find((t) => t.r === 'apple');
assert.equal(broken.scenes.home.find((t) => t.u === apple.h)?.r, 'mom', 'held item follows its holder');

// Play the whole story through the module.
const { window } = parseHTML('<html><body><main id="main"></main></body></html>');
Object.assign(globalThis, { window, document: window.document });
window.HTMLElement.prototype.getBoundingClientRect = () => ({ left: 0, top: 0, right: 0, bottom: 0, width: 1, height: 1 });
window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
const spoken = [];
window.speechSynthesis = { cancel() {}, getVoices: () => [], speak: (u) => spoken.push(u.text) };

globalThis.setTimeout = (fn) => 0;
globalThis.setInterval = () => 0;
let saved = {}; const toasts = [];
const town = createLifeTown({ progress: () => saved, save: (r) => { saved = r; }, escapeHTML: (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), toast: (m) => toasts.push(m) });
const act = (name, data = {}) => town.action(name, { dataset: data });
town.render();
assert.ok(document.querySelector('.ltown-map'), 'map shows first');
assert.ok(document.querySelector('.ltown-story'), 'chapter 1 intro opens');
act('ltown-story-next');
const p = () => town._state();
const thing = (ref, loc, x, y, h = null) => { const t = { u: p().nextUid++, k: 'i', r: ref, x, y, h }; p().scenes[loc].push(t); return t; };
const charAt = (id) => Object.values(p().scenes).flat().find((t) => t.k === 'c' && t.r === id);
const nudge = () => { act('ltown-pick'); act('ltown-close'); };
for (const [index, chapter] of townChapters.entries()) {
  assert.equal(p().chapter, index);
  act('ltown-go', { loc: chapter.loc });
  assert.equal(p().loc, chapter.loc, `chapter ${index + 1} place is open`);
  for (const t of chapter.tasks) {
    if (t.kind === 'create') { act('ltown-style', { char: 'bong' }); act('ltown-look', { key: 'hair', val: 'curly' }); act('ltown-close'); }
    else if (t.kind === 'visit') act('ltown-go', { loc: t.loc });
    else if (t.kind === 'place') { const z = townLocationById[t.loc].zones[t.zone]; thing(t.ref, t.loc, z.x + z.w / 2, z.y + z.h / 2); nudge(); }
    else if (t.kind === 'give') { const c = charAt(t.char); assert.ok(c, `${t.char} is in town`); thing(t.ref, Object.keys(p().scenes).find((k) => p().scenes[k].includes(c)), 0, 0, c.u); nudge(); }
    else if (t.kind === 'feed') { p().events.push(`feed:${t.pet}:${t.ref}`); nudge(); }
    else if (t.kind === 'wear') { p().chars[t.char].wear[townItemByRef[t.ref].wear] = t.ref; nudge(); }
    else if (t.kind === 'style') { act('ltown-style', { char: t.char }); act('ltown-look', { key: t.key, val: String(t.value) }); act('ltown-close'); }
    else if (t.kind === 'near') { thing(t.ref, t.loc, 50, 80); thing(t.other, t.loc, 52, 81); nudge(); }
    else if (t.kind === 'at') { thing(t.ref, t.loc, 40, 70); nudge(); }
    else if (t.kind === 'gather') { for (const id of t.chars) { const found = charAt(id); for (const list of Object.values(p().scenes)) { const i = list.indexOf(found); if (i >= 0) list.splice(i, 1); } p().scenes[t.loc].push({ ...found, x: 50, y: 92 }); } nudge(); }
    else if (t.kind === 'buy') { act('ltown-go', { loc: 'market' }); const before = p().coins; act('ltown-buy', { ref: t.ref }); assert.equal(p().coins, before - townItemByRef[t.ref].price + (t.coins || 5), 'paid and rewarded'); }
    else if (t.kind === 'tap') { act('ltown-go', { loc: t.loc }); act('ltown-hot', { spot: t.spot }); }
    else if (t.kind === 'say') { act('ltown-say', { task: t.id }); assert.ok(document.querySelector('.ltown-say')); act('ltown-said'); }
    if (index === p().chapter) assert.ok(p().done.includes(t.id), `${t.id} completes`);
  }
  assert.equal(p().chapter, index + 1, `chapter ${index + 1} finishes`);
  assert.ok(document.querySelector('.ltown-story'), 'chapter done dialog');
  act('ltown-story-next'); if (document.querySelector('.ltown-story')) act('ltown-story-next');
}
assert.ok(document.querySelector('.ltown-story-card.finished'), 'free play after the story');
assert.ok(p().coins > 200, 'coins earned through the story');
// Shop, chores, bag, words
act('ltown-go', { loc: 'market' }); act('ltown-shop'); assert.ok(document.querySelector('.ltown-shop-grid'));
const coins = p().coins; act('ltown-buy', { ref: 'crown' }); assert.equal(p().coins, coins - 40);
act('ltown-close');
act('ltown-chore'); assert.ok(p().chore && p().chore.char === 'sam');
const sam = charAt('sam'); thing(p().chore.ref, 'market', 0, 0, sam.u); nudge();
assert.equal(p().chore, null); assert.equal(p().chores, 1);
const crown = p().scenes.market.find((t) => t.r === 'crown');
p().scenes.market.splice(p().scenes.market.indexOf(crown), 1); p().bag.push(crown);
act('ltown-go', { loc: 'home' }); act('ltown-unbag', { uid: String(crown.u) });
assert.ok(p().scenes.home.some((t) => t.r === 'crown') && !p().bag.length, 'bag carries things between places');
act('ltown-hot', { spot: 'fridge' }); assert.ok(document.querySelector('.ltown-peek'), 'the fridge opens'); act('ltown-take', { ref: 'apple' }); assert.ok(p().words.includes('apple') && p().scenes.home.some((t) => t.r === 'apple')); act('ltown-peek-close');
act('ltown-words'); assert.ok(document.querySelector('.ltown-word-grid button'));
act('ltown-close');
// Toca-style stories, secrets, cooking and gifts
assert.equal(townLocations.reduce((n, l) => n + l.secrets.length, 0), 24);
for (const l of townLocations) for (const sec of l.secrets) { assert.ok(townItemByRef[sec.ref], sec.id); assert.ok(sec.en && sec.vi); }
for (const ref of giftPool) assert.ok(townItemByRef[ref], ref);
assert.equal(townStories.length, 10);
const storyIds = new Set();
for (const tale of townStories) {
  assert.ok(townCharacterById[tale.speaker] && townItemByRef[tale.gift] && tale.story.length === 2 && tale.done.length === 2, tale.id);
  for (const t of tale.tasks) {
    assert.ok(!storyIds.has(t.id), t.id); storyIds.add(t.id);
    if (t.kind === 'secret') assert.ok(townLocationById[t.loc].secrets.some((x) => x.id === t.id2), t.id);
    if (t.kind === 'say') assert.ok(sayChecks[t.phrase], t.id);
    if (t.ref) assert.ok(townItemByRef[t.ref], t.id);
    if (t.kind === 'putchar' || t.kind === 'place') assert.ok(townLocationById[t.loc].zones[t.zone], t.id);
  }
}
act('ltown-gift'); const giftedDay = p().giftDay; const bagSize = p().bag.length; act('ltown-close'); act('ltown-gift');
assert.ok(giftedDay && p().bag.length === bagSize, 'one gift a day');
const moveChar = (id, loc, x, y) => { const found = charAt(id) || p().bag.find((t) => t.r === id); for (const list of [...Object.values(p().scenes), p().bag]) { const i = list.indexOf(found); if (i >= 0) list.splice(i, 1); } p().scenes[loc].push({ ...found, x, y, h: null }); };
for (const tale of townStories) {
  act('ltown-tale-start', { tale: tale.id });
  assert.equal(p().story, tale.id); assert.ok(document.querySelector('.ltown-story'), `${tale.id} intro`);
  act('ltown-close');
  for (const t of tale.tasks) {
    if (t.kind === 'give') { const c = charAt(t.char) || (moveChar(t.char, 'home', 50, 92), charAt(t.char)); thing(t.ref, Object.keys(p().scenes).find((k) => p().scenes[k].includes(c)), 0, 0, c.u); nudge(); }
    else if (t.kind === 'putchar') { const z = townLocationById[t.loc].zones[t.zone]; moveChar(t.char, t.loc, z.x + z.w / 2, z.y + z.h / 2); nudge(); }
    else if (t.kind === 'event') { act('ltown-go', { loc: 'home' }); act('ltown-hot', { spot: 'lamp' }); if (p().lamp) act('ltown-hot', { spot: 'lamp' }); }
    else if (t.kind === 'cook' || t.kind === 'feed') { p().sev.push(t.kind === 'cook' ? `cook:${t.ref}` : `feed:${t.pet}:${t.ref}`); nudge(); }
    else if (t.kind === 'at') { thing(t.ref, t.loc, 40, 70); nudge(); }
    else if (t.kind === 'place') { const z = townLocationById[t.loc].zones[t.zone]; thing(t.ref, t.loc, z.x + z.w / 2, z.y + z.h / 2); nudge(); }
    else if (t.kind === 'secret') { act('ltown-go', { loc: t.loc }); act('ltown-secret', { id: t.id2 }); }
    else if (t.kind === 'secrets') { for (const l of townLocations) { if (p().events.filter((k) => k.startsWith('secret:')).length >= t.n) break; act('ltown-go', { loc: l.id }); for (const sec of l.secrets) act('ltown-secret', { id: sec.id }); } }
    else if (t.kind === 'wear') { p().chars[t.char].wear[townItemByRef[t.ref].wear] = t.ref; nudge(); }
    else if (t.kind === 'style') { act('ltown-style', { char: t.char }); act('ltown-look', { key: t.key, val: String(t.value) }); act('ltown-close'); }
    else if (t.kind === 'gather') { t.chars.forEach((id, i) => moveChar(id, t.loc, 40 + i * 10, 92)); nudge(); }
    else if (t.kind === 'say') { act('ltown-say', { task: t.id }); act('ltown-said'); }
    else throw new Error(`untested kind ${t.kind}`);
    if (p().story === tale.id) assert.ok(p().sdone.includes(t.id), `${t.id} completes`);
  }
  assert.ok(p().storyDone.includes(tale.id) && p().story === null, `${tale.id} finishes`);
  assert.ok(p().bag.some((x) => x.r === tale.gift) || Object.values(p().scenes).flat().some((x) => x.r === tale.gift), `${tale.id} gift`);
  act('ltown-close');
}
assert.equal(p().events.filter((k) => k.startsWith('secret:')).length >= 15, true);
act('ltown-secrets'); assert.ok(document.querySelectorAll('.ltown-secret-grid li.found').length >= 15); act('ltown-close');
act('ltown-tales'); assert.equal(document.querySelectorAll('.ltown-tale.done').length, 10); act('ltown-close');
// ---------- Play layer: containers, wishes, machines, puzzles, jobs ----------
{
  const play = town._play, T = play._test;
  const solvedP = (id) => p().events.includes(`puzzle:${id}`);
  const go = (loc) => act('ltown-go', { loc });
  const mid = (loc, id) => { const l = townLocations.find((x) => x.id === loc); const r = [...(l.props || []), ...l.hotspots].find((x) => x.id === id) || l.zones[id]; return [r.x + r.w / 2, r.y + r.h / 2]; };
  const petAt = (ref, loc, x = 60, y = 85) => p().scenes[loc].find((t) => t.r === ref) || thing(ref, loc, x, y);
  for (const l of townLocations) p().scenes[l.id] = p().scenes[l.id].filter((x) => x.k === 'c');
  // every machine is drawn
  for (const l of townLocations) { go(l.id); for (const pr of l.props || []) assert.ok(document.querySelector(`.ltown-prop[data-prop="${pr.id}"]`), `${l.id}.${pr.id} drawn`); }
  // every container offers items that exist
  for (const l of townLocations) for (const h of [...l.hotspots, ...(l.props || [])]) for (const r of h.spawn || []) assert.ok(townItemByRef[r], `${l.id}.${h.id}: ${r}`);
  // wishes: wrong food refused, right food accepted
  go('home');
  moveChar('mom', 'home', 70, 93); moveChar('dad', 'home', 60, 93); moveChar('bin', 'home', 50, 95); moveChar('nam', 'home', 40, 94);
  p().wishes = {};
  T.newWish('mom', ['hungry']); nudge();
  assert.ok(document.querySelector('.ltown-wish'), 'wish bubble shows');
  const want = p().wishes.mom.ref;
  const wrong = thing(want === 'apple' ? 'banana' : 'apple', 'home', 50, 80);
  town._drop(wrong.u, 0, 0, charAt('mom').u);
  assert.ok(p().wishes.mom && wrong.h === null, 'wrong food is refused');
  const helped = p().helped;
  const right = thing(want, 'home', 50, 80);
  town._drop(right.u, 0, 0, charAt('mom').u);
  assert.ok(!p().wishes.mom && p().helped === helped + 1, 'right food makes Mom happy');
  // sleepy → bed, dirty → bath, tv → right channel, sick → medicine, sad → toy, bored → swing
  T.newWish('dad', ['sleepy']); town._drop(charAt('dad').u, mid('home', 'bed')[0], mid('home', 'bed')[1] - 12); assert.ok(!p().wishes.dad, 'sleepy → bed');
  T.newWish('bin', ['dirty']); nudge(); assert.ok(document.querySelector('.ltown-mud'), 'dirty shows mud');
  town._drop(charAt('bin').u, ...mid('home', 'bath')); assert.ok(!p().wishes.bin, 'dirty → bath');
  T.newWish('nam', ['tv']); const ch = p().wishes.nam.ref;
  for (let i = 0; i < tvChannels.length && p().wishes.nam; i++) act('ltown-prop', { prop: 'tv' });
  assert.ok(!p().wishes.nam && tvChannels[p().tv].id === ch, 'tv wish → right channel');
  assert.equal(T.newWish('mom', ['sick']), null, 'no sick wish at home: no medicine there');
  go('clinic'); T.newWish('mai', ['sick']); const med = thing('medicine', 'clinic', 50, 80); town._drop(med.u, 0, 0, charAt('mai').u); assert.ok(!p().wishes.mai, 'sick → medicine'); go('home');
  T.newWish('mom', ['sad']); const toy = thing(p().wishes.mom.ref, 'home', 50, 80); town._drop(toy.u, 0, 0, charAt('mom').u); assert.ok(!p().wishes.mom && toy.h === charAt('mom').u, 'sad → toy');
  go('park'); moveChar('mia', 'park', 40, 93); p().wishes = {};
  T.newWish('mia', ['bored']); town._drop(charAt('mia').u, ...mid('park', 'swing')); assert.ok(!p().wishes.mia, 'bored → swing');
  nudge(); assert.ok(document.querySelector('.ltown-char.swinging'), 'Mia swings');
  // three bites and the food is gone
  go('home');
  const cookie = thing('cookie', 'home', 0, 0, charAt('nam').u);
  town._tap(charAt('nam').u); assert.equal(cookie.b, 1);
  town._tap(charAt('nam').u); town._tap(charAt('nam').u);
  assert.ok(!p().scenes.home.includes(cookie), 'eaten in three bites');
  // party puzzle: music + three friends near the TV
  p().tv = tvChannels.findIndex((c) => c.id === 'music') - 1;
  ['mom', 'dad', 'nam'].forEach((id, i) => moveChar(id, 'home', 58 + i * 6, 92));
  act('ltown-prop', { prop: 'tv' }); assert.ok(solvedP('party'), 'dance party');
  // bubble bath for the puppy
  const pup = thing('puppy', 'home', 50, 80); town._drop(pup.u, ...mid('home', 'bath')); assert.ok(solvedP('bubbles'), 'bubble bath');
  // kitchen lab: every recipe, rainbow puzzle, mystery mix, oven
  go('bakery');
  for (const r of blenderRecipes) {
    for (const ref of r.inputs) { const t = thing(ref, 'bakery', 30, 48); town._drop(t.u, ...mid('bakery', 'blender')); }
    assert.equal(p().blender.length, r.inputs.length, `${r.id} inputs`);
    act('ltown-prop', { prop: 'blender' });
    assert.ok(p().events.includes(`recipe:${r.id}`) && p().scenes.bakery.some((t) => t.r === r.id), `blend ${r.id}`);
  }
  assert.ok(solvedP('rainbow'), 'rainbow smoothie puzzle');
  for (const ref of ['cheese', 'tomato']) { const t = thing(ref, 'bakery', 30, 48); town._drop(t.u, ...mid('bakery', 'blender')); }
  act('ltown-prop', { prop: 'blender' }); assert.ok(p().scenes.bakery.some((t) => t.r === 'smoothie_mystery'), 'mystery smoothie');
  const nonFood = thing('teddy', 'bakery', 30, 48); town._drop(nonFood.u, ...mid('bakery', 'blender')); assert.equal(p().blender.length, 0, 'no teddy in the blender');
  const egg = thing('egg', 'bakery', 10, 60); town._drop(egg.u, ...mid('bakery', 'oven')); assert.equal(egg.r, 'cake', 'oven bakes a cake');
  act('ltown-recipes'); assert.ok(document.querySelectorAll('.ltown-recipe-list li.found').length >= blenderRecipes.length + 1); act('ltown-close');
  // farm: plant, water, grow, pick; hatch a chick; hens lay, cows give milk
  go('farm'); p().farm = { patch1: 0, patch2: 0, patch3: 0 }; p().nest = 0;
  const seeds = thing('seeds', 'farm', 35, 85); town._drop(seeds.u, ...mid('farm', 'patch3')); assert.equal(p().farm.patch3, 1, 'planted');
  for (let i = 0; i < 3; i++) { const w = thing('water', 'farm', 35, 85); town._drop(w.u, ...mid('farm', 'patch3')); }
  assert.equal(p().farm.patch3, 4, 'grown');
  act('ltown-prop', { prop: 'patch3' }); assert.ok(p().scenes.farm.some((t) => t.r === 'sunflower') && solvedP('sunflower'), 'sunflower picked');
  const egg2 = thing('egg', 'farm', 47, 85); town._drop(egg2.u, ...mid('farm', 'nest')); assert.equal(p().nest, 1);
  const hen = petAt('hen', 'farm'); town._drop(hen.u, ...mid('farm', 'nest')); assert.ok(solvedP('chick') && p().nest === 0, 'chick hatched');
  const eggs = p().scenes.farm.filter((t) => t.r === 'egg').length;
  const corn = thing('corn', 'farm', 50, 80); town._drop(corn.u, 0, 0, hen.u); assert.equal(p().scenes.farm.filter((t) => t.r === 'egg').length, eggs + 1, 'the hen lays an egg');
  // park: treasure chest, night wish, gumball machine
  go('park');
  const key = thing('key', 'park', 93, 88); town._drop(key.u, ...mid('park', 'chest')); assert.ok(solvedP('treasure'), 'treasure chest');
  act('ltown-night'); assert.ok(p().night && document.querySelector('.ltown-night'));
  act('ltown-prop', { prop: 'fountain' }); assert.ok(solvedP('starwish'), 'night wish'); act('ltown-night');
  go('market'); const c0 = p().coins; act('ltown-prop', { prop: 'gumball' }); assert.equal(p().coins, c0 - 2, 'gumball costs 2');
  // clinic: X-ray teddy, weigh a dinosaur
  go('clinic');
  const ted = thing('teddy', 'clinic', 50, 60); town._drop(ted.u, ...mid('clinic', 'xray')); assert.ok(solvedP('teddyxray'), 'teddy x-ray');
  const dino = thing('dinosaur', 'clinic', 82, 80); town._drop(dino.u, ...mid('clinic', 'scale')); assert.ok(solvedP('bigdino'), 'weigh dinosaur');
  // salon: tools change hair, the magic wand gives a crown
  go('salon'); moveChar('kiki', 'salon', 52, 92);
  p().chars.kiki.hair = 'long';
  const sc = thing('scissors', 'salon', 50, 80); town._drop(sc.u, 0, 0, charAt('kiki').u); assert.equal(p().chars.kiki.hair, 'bob', 'snip');
  const dye = thing('dye_blue', 'salon', 50, 80); town._drop(dye.u, 0, 0, charAt('kiki').u); assert.equal(p().chars.kiki.hairColor, 7, 'blue hair');
  const wand = thing('magicwand', 'salon', 50, 80); town._drop(wand.u, 0, 0, charAt('kiki').u); assert.ok(p().chars.kiki.wear.head === 'crown' && solvedP('crown'), 'magic crown');
  assert.equal(townPuzzles.filter((z) => solvedP(z.id)).length, townPuzzles.length, 'every puzzle solved');
  act('ltown-puzzles'); assert.equal(document.querySelectorAll('.ltown-recipe-list li.found').length, townPuzzles.length); act('ltown-close');
  // colour memory piano
  go('school'); act('ltown-prop', { prop: 'piano' }); assert.ok(document.querySelector('.ltown-keys')); act('ltown-simon');
  const sim = play._simon(); sim.playing = false; act('ltown-key', { key: sim.seq[0].id }); assert.equal(play._simon().score, 1, 'remembered one colour'); act('ltown-close');

  // Jobs: play every job at every level with no mistakes → 15 stars and the next level opens.
  const solve = (req) => {
    const job = play._job(), loc = job.loc;
    const give = (ref) => { const t = thing(ref, loc, 50, 80); town._drop(t.u, 0, 0, 'visitor'); };
    if (req.kind === 'items') for (const [ref, n] of Object.entries(req.items)) for (let i = 0; i < n; i++) give(ref);
    else if (req.kind === 'steps') for (const s of req.steps) { if (townItemByRef[s]) give(s); else if (s === 'chart') act('ltown-hot', { spot: 'chart' }); else act('ltown-prop', { prop: s }); }
    else if (req.kind === 'look') {
      const look = job.visitor.look;
      for (let i = 0; i < 3 && req.want.len && (hairLength[look.hair] || 'short') !== req.want.len; i++) give(req.want.len === 'long' ? 'grower' : 'scissors');
      if (req.want.dye) give(req.want.dye);
      if (req.want.wear) give(req.want.wear);
    } else if (req.kind === 'seek') act('ltown-seek', { id: req.spot });
    else if (req.kind === 'farm') {
      const ev = req.event;
      if (ev?.startsWith('feed:')) { const [, pet, food] = ev.split(':'); const target = petAt(pet, 'farm'); const f = thing(food, 'farm', 50, 80); town._drop(f.u, 0, 0, target.u); }
      else if (ev === 'plant') { p().farm.patch1 = 0; const sd = thing('seeds', 'farm', 14, 85); town._drop(sd.u, ...mid('farm', 'patch1')); }
      else if (ev === 'water') { p().farm.patch1 = 1; const w = thing('water', 'farm', 14, 85); town._drop(w.u, ...mid('farm', 'patch1')); }
      else if (ev === 'hatch') { p().nest = 0; const e1 = thing('egg', 'farm', 47, 85); town._drop(e1.u, ...mid('farm', 'nest')); town._drop(petAt('hen', 'farm').u, ...mid('farm', 'nest')); }
      else if (ev === 'harvest:carrot') { p().farm.patch1 = 4; act('ltown-prop', { prop: 'patch1' }); }
      for (const [ref, n] of Object.entries(req.items || {})) for (let i = 0; i < n; i++) give(ref);
    } else if (req.kind === 'wish') {
      const w = p().wishes.bin, bin = () => charAt('bin');
      if (w.k === 'hungry' || w.k === 'thirsty' || w.k === 'sad') { const t = thing(w.ref, 'home', 50, 80); town._drop(t.u, 0, 0, bin().u); }
      else if (w.k === 'sleepy') town._drop(bin().u, mid('home', 'bed')[0], mid('home', 'bed')[1] - 12);
      else if (w.k === 'dirty') town._drop(bin().u, ...mid('home', 'bath'));
      else if (w.k === 'tv') for (let i = 0; i < tvChannels.length && p().wishes.bin; i++) act('ltown-prop', { prop: 'tv' });
      moveChar('bin', 'home', 50, 95);
    }
  };
  for (const j of townJobs) {
    go(j.loc);
    for (const lvl of [1, 2, 3]) {
      act('ltown-job', { job: j.id }); assert.ok(document.querySelector('.ltown-job-levels'), `${j.id} menu`);
      act('ltown-job-start', { job: j.id, level: String(lvl) });
      for (let n = 0; n < 5; n++) {
        const job = play._job(); assert.ok(job && job.req, `${j.id} L${lvl} customer ${n + 1}`);
        assert.ok(job.req.en, `${j.id} request text`);
        if (job.visitor) assert.ok(document.querySelector('.ltown-visitor .ltown-order'), `${j.id} customer drawn`);
        solve(job.req);
        assert.equal(job.stars.length, n + 1, `${j.id} L${lvl} #${n + 1} done: ${job.req.en}`);
        T.next();
      }
      assert.equal(play._job(), null, `${j.id} shift over`);
      assert.ok(document.querySelector('.ltown-bigstars'), 'stars summary');
      assert.equal(p().jobs[j.id].best, 15, `${j.id} L${lvl} perfect`);
      assert.equal(p().jobs[j.id].lvl, Math.min(3, lvl + 1), `${j.id} next level opens`);
      act('ltown-close');
    }
  }
  // a mistake costs a star
  go('bakery'); act('ltown-job-start', { job: 'cafe', level: '1' });
  const bad = thing('teddy', 'bakery', 50, 80); town._drop(bad.u, 0, 0, 'visitor'); solve(play._job().req);
  assert.equal(play._job().stars[0], 2, 'one mistake → two stars'); act('ltown-job-stop');
  // listening levels hide the words
  p().level = 3; go('home'); p().wishes = {}; T.newWish('mom', ['hungry']); nudge();
  assert.ok(document.querySelector('.ltown-wish').textContent.includes('🔊'), 'hard level: listen only');
  act('ltown-level', { level: '1' }); assert.equal(p().level, 1);
  // saved play state survives
  const back = sanitizeLifeTown(JSON.parse(JSON.stringify(saved)));
  assert.equal(back.jobs.cafe.lvl, 3); assert.ok(back.helped >= 5 && back.wishes.mom);
  console.log(`play ok: ${townJobs.length} jobs × 3 levels, ${blenderRecipes.length} blender recipes, ${townPuzzles.length} puzzles, helped ${p().helped}`);
}
// Saved data survives a round trip.
const again = sanitizeLifeTown(JSON.parse(JSON.stringify(saved)));
assert.equal(again.chapter, 9); assert.equal(again.storyDone.length, 10); assert.deepEqual(allChars(again), Object.keys(townCharacterById).sort());
assert.ok(spoken.length > 20);
console.log(`life town ok: ${townItems.length} items, ${townLocations.length} places, ${townChapters.reduce((n, c) => n + c.tasks.length, 0)} chapter tasks, ${townStories.length} stories / ${storyIds.size} story tasks, 24 secrets, ${p().coins} coins at the end`);
