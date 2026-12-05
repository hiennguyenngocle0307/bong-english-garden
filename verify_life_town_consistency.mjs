// Life Town consistency: what people ask for, what Bông can find, and what the pictures show must agree.
//   node verify_life_town_consistency.mjs               hard rules (must pass before every commit)
//   node verify_life_town_consistency.mjs --strict-art  also fail while machines are still drawn in code
//                                                        instead of painted into the scene pictures
// Every failure says what to fix. DOM is simulated with linkedom; no browser, audio or network.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import { parseHTML } from 'linkedom';
import { townItems, townItemByRef, townCharacterById, townLocations, townLocationById, townChapters, townStories } from './dist/life-town-data.js';
import { hideSpots, townJobs, blenderRecipes, cafeMenu, farmRequests, doctorCases, wishToys } from './dist/life-town-play-data.js';
import { placeSupplies, placeNeeds } from './dist/life-town-play.js';
import { sceneSVG } from './dist/life-town-art.js';

const strictArt = process.argv.includes('--strict-art');
const problems = [];
const fail = (msg) => problems.push(msg);
const allTasks = [...townChapters.map((c) => c.tasks.map((t) => ({ ...t, where: c.loc, from: `chapter ${c.id}` }))), ...townStories.map((s) => s.tasks.map((t) => ({ ...t, where: s.loc, from: `story ${s.id}` })))].flat();

// ---------- 1. every tap area sits inside its 16:9 scene ----------
const inside = (r, what) => {
  if (!(r.x >= 0 && r.y >= 0 && r.x + (r.w || 0) <= 100.5 && r.y + (r.h || 0) <= 100.5)) fail(`${what} is outside the scene (x ${r.x}, y ${r.y}, w ${r.w}, h ${r.h}).`);
};
for (const l of townLocations) {
  for (const h of l.hotspots) inside(h, `${l.id} hotspot ${h.id}`);
  for (const p of l.props || []) inside(p, `${l.id} machine ${p.id}`);
  for (const s of l.secrets || []) inside(s, `${l.id} secret ${s.id}`);
  for (const [id, z] of Object.entries(l.zones)) inside(z, `${l.id} zone ${id}`);
  for (const s of l.seed) inside(s, `${l.id} start position of ${s.char || s.ref}`);
  for (const s of hideSpots[l.id] || []) inside(s, `${l.id} hide spot ${s.id}`);
  const job = townJobs.find((j) => j.loc === l.id);
  if (job?.spot) inside(job.spot, `${l.id} job customer spot`);
}

// ---------- 2. tap areas were mapped onto THIS picture ----------
const lock = JSON.parse(fs.readFileSync(new URL('./tools/life-town-layout-lock.json', import.meta.url)));
for (const l of townLocations) {
  const image = (sceneSVG(l.id).match(/href="([^"]+)"/) || [])[1];
  const entry = lock.scenes[l.id];
  const remap = `Run: python life_town_scene_grid.py ${l.id}, open life_town_grid/${l.id}.png, move every hotspot, machine, zone, secret, hide spot, job spot and start position of "${l.id}" (dist/life-town-data.js, dist/life-town-play-data.js) onto the painted object it names, rewrite secret texts and hints that describe the old picture, then update tools/life-town-layout-lock.json.`;
  if (!image) { fail(`${l.id}: the scene is no longer a picture, so the layout lock does not apply. ${remap}`); continue; }
  if (!entry) { fail(`${l.id}: no entry in tools/life-town-layout-lock.json. ${remap}`); continue; }
  if (entry.image !== image) { fail(`${l.id}: the scene picture changed from ${entry.image} to ${image}. ${remap}`); continue; }
  const sha = crypto.createHash('sha256').update(fs.readFileSync(new URL(`./dist/${image}`, import.meta.url))).digest('hex');
  if (sha !== entry.sha256) fail(`${l.id}: ${image} was repainted (sha256 differs from the lock). ${remap}`);
  const painted = (l.props || []).filter((p) => p.painted).map((p) => p.id).sort();
  if (JSON.stringify(painted) !== JSON.stringify([...(entry.painted || [])].sort())) fail(`${l.id}: machines marked painted:true (${painted.join(', ') || 'none'}) differ from the lock (${(entry.painted || []).join(', ') || 'none'}). Only mark a machine painted after it is really in the picture, and record it in the lock.`);
}

// ---------- 3. stories, chapters and jobs only ask for what exists ----------
const supplies = Object.fromEntries(townLocations.map((l) => [l.id, placeSupplies(l.id)]));
const anywhere = new Set([...Object.values(supplies).flatMap((s) => [...s]), ...townItems.filter((i) => i.price).map((i) => i.ref), ...townLocations.flatMap((l) => (l.secrets || []).map((s) => s.ref)), ...townStories.map((s) => s.gift)]);
const ingredients = (ref) => new Set([ref, ...townLocations.flatMap((l) => l.hotspots.flatMap((h) => Object.entries(h.cook || {}).filter(([, to]) => to === ref).map(([from]) => from))), ...blenderRecipes.filter((r) => r.id === ref).flatMap((r) => r.inputs)]);
const sources = townLocations.flatMap((l) => [...l.hotspots, ...(l.props || [])].map((s) => ({ ...s, loc: l.id, name: s.vi.toLowerCase() })));
const RETIRED = [/máy pha đồ uống/i, /xe kem/i, /tủ thuốc/i, /bảng đo mắt/i, /biển hiệu/i, /máy tính tiền/i, /thùng đồ chơi/i, /\bBin\b/, /Chef Tom/, /Chú Tom/, /ice cream cart/i, /eye chart/i, /cash register/i, /medicine cabinet/i, /drinks machine/i];
const itemEmoji = new Map(townItems.map((i) => [i.emoji, i.ref]));
const nameWord = (c) => c.en.split(' ').pop();

for (const t of allTasks) {
  const id = `${t.from} task ${t.id}`;
  for (const ref of [t.ref, t.other].filter(Boolean)) if (!anywhere.has(ref)) fail(`${id}: "${ref}" cannot be found or bought anywhere in town.`);
  if (t.char) {
    const c = townCharacterById[t.char];
    if (!c) fail(`${id}: unknown character ${t.char}.`);
    else if (!t.en.includes(nameWord(c))) fail(`${id}: the task is for ${c.en} but its English text does not name them: "${t.en}".`);
    if (t.kind === 'give' && townItemByRef[t.ref]?.wear) fail(`${id}: "${t.ref}" is something to wear; a give task with it gets worn, not held. Use kind "wear".`);
  }
  if (t.kind === 'place' || t.kind === 'putchar') if (!townLocationById[t.loc]?.zones[t.zone]) fail(`${id}: ${t.loc} has no zone "${t.zone}".`);
  const words = `${t.en} ${t.vi} ${t.hint || ''}`;
  for (const re of RETIRED) if (re.test(words)) fail(`${id}: mentions "${words.match(re)[0]}", which no longer exists in the pictures or the cast.`);
  if (!t.hint) continue;
  const hint = t.hint.toLowerCase();
  const need = t.ref ? ingredients(t.ref) : new Set();
  for (const s of sources) {
    if (!hint.includes(s.name)) continue;
    const same = sources.filter((x) => x.name === s.name);
    const ok = same.some((x) => (x.spawn || []).some((r) => need.has(r)) || Object.entries(x.cook || {}).some(([from, to]) => to === t.ref || need.has(from)) || (x.shop && t.kind === 'buy') || x.id === t.spot || x.crop === t.ref || (x.kind === 'blender' && blenderRecipes.some((r) => r.id === t.ref)));
    if (!ok) fail(`${id}: the hint sends Bông to "${s.vi}", but no ${s.vi} gives ${t.ref || 'what this task needs'}. Hint: "${t.hint}".`);
  }
  const shown = t.hint.replace(/nút ✂️ Làm tóc|nút 🛒 Cửa hàng|túi 🎒/g, '');
  for (const [emoji, ref] of itemEmoji) if (shown.includes(emoji) && !need.has(ref) && !['schoolbag'].includes(ref) && ref !== t.pet) fail(`${id}: the hint shows ${emoji} (${ref}) but the task is about ${t.ref || t.kind}. Hint: "${t.hint}".`);
}
for (const l of townLocations) for (const s of l.secrets || []) for (const re of RETIRED) if (re.test(`${s.en} ${s.vi}`)) fail(`${l.id} secret ${s.id}: mentions "${(s.en + s.vi).match(re)[0]}", which is not in the picture.`);
for (const j of townJobs) for (const re of RETIRED) if (re.test(`${j.how} ${j.vi}`)) fail(`job ${j.id}: mentions "${(j.how + j.vi).match(re)[0]}", which is not in the picture.`);
for (const ref of Object.values(cafeMenu).flat()) if (!supplies.bakery.has(ref)) fail(`café job: customers may order ${ref}, but the bakery cannot make or give it.`);
for (const r of farmRequests) for (const ref of Object.keys(r.items || {})) if (!supplies.farm.has(ref)) fail(`farm job: "${r.en}" needs ${ref}, which the farm does not have.`);
for (const c of doctorCases) for (const s of c.steps) if (!supplies.clinic.has(s) && !townLocationById.clinic.props.some((p) => p.id === s) && !townLocationById.clinic.hotspots.some((h) => h.id === s)) fail(`doctor job case ${c.id}: step "${s}" has no tool or machine in the clinic.`);

// ---------- 4. the real game: wishes, story gives, pictures ----------
const { window } = parseHTML('<html><body><main id="main"></main></body></html>');
Object.assign(globalThis, { window, document: window.document });
const store = {};
globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
window.HTMLElement.prototype.getBoundingClientRect = () => ({ left: 0, top: 0, right: 0, bottom: 0, width: 1, height: 1 });
window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
const spoken = [];
window.speechSynthesis = { cancel() {}, getVoices: () => [], speak: (u) => spoken.push(u.text) };
globalThis.setTimeout = () => 0;
globalThis.setInterval = () => 0;
const { createFamilyPhotos } = await import('./dist/family-photos.js');
const { createLifeTown } = await import('./dist/life-town.js');
let saved = {};
const town = createLifeTown({ progress: () => saved, save: (r) => { saved = r; }, escapeHTML: (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), toast: () => {}, familyPhotos: createFamilyPhotos({ toast: () => {} }) });
const act = (name, data = {}) => town.action(name, { dataset: data });
town.render();
// the first chapter card is spoken by Mom: it must show the same photo as the scene
if (!document.querySelector('.ltown-story-char .family-sticker img')) fail('Chapter 1 card: Mom is not shown with her family photo (the scene shows the photo).');
act('ltown-story-next');
const p = () => town._state();
const play = town._play, T = play._test;
const thing = (ref, loc, x = 50, y = 80, h = null) => { const t = { u: p().nextUid++, k: 'i', r: ref, x, y, h }; p().scenes[loc].push(t); return t; };
const charAt = (id) => [...Object.values(p().scenes).flat(), ...p().bag].find((t) => t.k === 'c' && t.r === id);
const moveChar = (id, loc, x = 50, y = 93) => { const c = charAt(id); for (const list of [...Object.values(p().scenes), p().bag]) { const i = list.indexOf(c); if (i >= 0) list.splice(i, 1); } for (const o of Object.values(p().scenes).flat()) if (o.h === c.u) o.h = null; Object.assign(c, { x, y }); p().scenes[loc].push(c); return c; };
const nudge = () => { act('ltown-pick'); act('ltown-close'); };
const clear = () => { for (const l of townLocations) p().scenes[l.id] = p().scenes[l.id].filter((x) => x.k === 'c'); p().wishes = {}; p().chore = null; };
clear();

// 4a. random wishes only ask for what is right there
const wishPlaces = ['home', 'bakery', 'park', 'clinic', 'salon'];
for (const loc of wishPlaces) {
  act('ltown-go', { loc });
  const here = placeSupplies(loc, []);
  const need = placeNeeds(loc, []);
  const people = p().scenes[loc].filter((t) => t.k === 'c').map((t) => t.r);
  for (let i = 0; i < 300; i++) {
    const who = people[i % people.length];
    const w = T.newWish(who, null, loc);
    if (!w) continue;
    if (!need.can[w.k]) fail(`${loc}: ${who} wished "${w.k}", but nothing in ${loc} can solve it.`);
    if (w.ref && w.k !== 'tv' && !here.has(w.ref)) { fail(`${loc}: ${who} asked for ${w.ref}, which Bông cannot find in ${loc}.`); break; }
  }
  p().wishes = {};
}

// 4b. every "give X to Y" in chapters and stories works with a real drag, even when Y wants something else
const tryGive = (t, setup, scope) => {
  const wants = scope.filter((x) => x.kind === 'give' && x.char === t.char).map((x) => x.ref);
  clear(); setup();
  const loc = t.where;
  act('ltown-go', { loc });
  const c = moveChar(t.char, loc);
  const other = [...supplies[loc]].find((r) => r !== t.ref && townItemByRef[r].food && !townItemByRef[r].drink) || 'apple';
  p().wishes[t.char] = { k: 'hungry', ref: other };
  nudge();
  const bubble = document.querySelector(`.ltown-wish[data-char="${t.char}"]`);
  if (!bubble || !wants.some((r) => bubble.innerHTML.includes(play.face(r)))) fail(`${t.from} task ${t.id}: ${t.char}'s bubble should show what the story asks for (${wants.join(' or ')}) before any random wish.`);
  // a wrong item is refused, and the refusal names what they want
  const wrongRef = ['teddy', 'ball', 'kite'].find((r) => !wants.includes(r));
  delete p().wishes[t.char];
  const before = spoken.length;
  const wrong = thing(wrongRef, loc);
  town._drop(wrong.u, 0, 0, c.u);
  if (wrong.h === c.u) fail(`${t.from} task ${t.id}: ${t.char} took ${wrongRef} although they are waiting for ${t.ref}.`);
  else if (!spoken.slice(before).some((s) => wants.some((r) => s.toLowerCase().includes(townItemByRef[r].en.toLowerCase())))) fail(`${t.from} task ${t.id}: refusing ${wrongRef}, ${t.char} does not say what they want (${wants.join(' or ')}).`);
  p().wishes[t.char] = { k: 'hungry', ref: other };
  const it = thing(t.ref, loc);
  town._drop(it.u, 0, 0, c.u);
  nudge();
};
for (const [i, ch] of townChapters.entries()) for (const t of ch.tasks.filter((x) => x.kind === 'give')) {
  const task = { ...t, where: ch.loc, from: `chapter ${ch.id}` };
  tryGive(task, () => { p().chapter = i; p().done = []; p().story = null; }, ch.tasks);
  if (!p().done.includes(t.id)) fail(`chapter ${ch.id} task ${t.id}: dropping ${t.ref} on ${t.char} does not complete the task (wish or machine got in the way).`);
}
for (const tale of townStories) for (const t of tale.tasks.filter((x) => x.kind === 'give')) {
  const task = { ...t, where: tale.loc, from: `story ${tale.id}` };
  tryGive(task, () => { p().chapter = townChapters.length; p().story = tale.id; p().sdone = []; p().sev = []; }, tale.tasks);
  if (!p().sdone.includes(t.id) && !p().storyDone.includes(tale.id)) fail(`story ${tale.id} task ${t.id}: dropping ${t.ref} on ${t.char} does not complete the task.`);
  p().story = null;
}
clear(); p().chapter = townChapters.length; p().story = null;

// 4c. one picture per thing: a wish bubble shows the same picture as the thing in the scene
act('ltown-go', { loc: 'home' }); moveChar('mom', 'home', 62, 93);
p().level = 1; // level 1 shows pictures in bubbles; levels 2–3 show words or sound on purpose
const toyHome = townLocationById.home.hotspots.flatMap((h) => h.spawn || []).filter((r) => wishToys.includes(r));
for (const ref of toyHome) {
  p().wishes = { mom: { k: 'sad', ref } }; thing(ref, 'home', 30, 85); nudge();
  const inBubble = document.querySelector('.ltown-wish[data-char="mom"]')?.innerHTML || '';
  const inScene = [...document.querySelectorAll('.ltown-thing')].find((el) => el.querySelector('img,svg') && el.innerHTML.includes(play.face(ref)));
  if (!inBubble.includes(play.face(ref)) || !inScene) fail(`${ref}: the wish bubble and the scene show different pictures.`);
}
p().wishes = {}; p().level = 0; clear();

// 4d. the family looks the same in every place (photo stickers), and in the bag
for (const l of townLocations) {
  act('ltown-go', { loc: l.id });
  for (const id of ['mom', 'dad', 'bong', 'bin']) moveChar(id, l.id, 20 + ['mom', 'dad', 'bong', 'bin'].indexOf(id) * 15, 93);
  nudge();
  for (const id of ['mom', 'dad', 'bong', 'bin']) {
    const el = document.querySelector(`.ltown-char[data-uid="${charAt(id).u}"]`);
    if (!el?.querySelector('.family-sticker img')) fail(`${l.id}: ${townCharacterById[id].name} is drawn as a cartoon here but as a family photo elsewhere.`);
  }
}
for (const tale of townStories.filter((s) => ['mom', 'dad', 'bong', 'bin'].includes(s.speaker))) {
  act('ltown-tale-start', { tale: tale.id });
  if (!document.querySelector('.ltown-story-char .family-sticker img')) fail(`story ${tale.id}: the story card shows ${tale.speaker} as a cartoon, not the family photo.`);
  act('ltown-tale-quit'); act('ltown-close');
}

// ---------- 5. art debt: machines drawn in code on top of a painted picture ----------
const drawn = townLocations.flatMap((l) => (l.props || []).filter((pr) => !pr.painted).map((pr) => `${l.id}.${pr.id} (${pr.en})`));
if (strictArt && drawn.length) fail(`--strict-art: these machines are still drawn in code over the painted scenes: ${drawn.join(', ')}. Paint each into its scene picture at the box shown by life_town_scene_grid.py, set painted: true, update the lock. See LIFE_TOWN_GPT_BRIEF.md.`);

if (problems.length) {
  console.error(`Life Town consistency: ${problems.length} problem(s)\n` + problems.map((m, i) => `${i + 1}. ${m}`).join('\n'));
  process.exit(1);
}
console.log(`life town consistency ok: 8 pictures locked, ${allTasks.length} tasks, wishes in ${wishPlaces.length} places, family photos everywhere. Art debt: ${drawn.length} machines drawn in code${drawn.length ? ' (run with --strict-art to list)' : ''}.`);
