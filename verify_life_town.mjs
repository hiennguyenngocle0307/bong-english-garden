import assert from 'node:assert/strict';
import { parseHTML } from 'linkedom';
import { townItems, townItemByRef, townCharacterById, townLocations, townLocationById, townChapters, townStories, giftPool, sayChecks } from './dist/life-town-data.js';
import { createLifeTown, sanitizeLifeTown } from './dist/life-town.js';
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
act('ltown-hot', { spot: 'fridge' }); assert.ok(p().words.includes('apple'));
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
// Saved data survives a round trip.
const again = sanitizeLifeTown(JSON.parse(JSON.stringify(saved)));
assert.equal(again.chapter, 9); assert.equal(again.storyDone.length, 10); assert.deepEqual(allChars(again), Object.keys(townCharacterById).sort());
assert.ok(spoken.length > 20);
console.log(`life town ok: ${townItems.length} items, ${townLocations.length} places, ${townChapters.reduce((n, c) => n + c.tasks.length, 0)} chapter tasks, ${townStories.length} stories / ${storyIds.size} story tasks, 24 secrets, ${p().coins} coins at the end`);
