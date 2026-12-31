// The sky world: every island step opens a real page, progress is read from the lessons themselves,
// rewards can be taken once, and every picture the pages ask for exists.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {islands, planets, pets, stagesOf, LEVELS} from './dist/sky-data.js';
const json = (f) => JSON.parse(fs.readFileSync('dist/' + f));
const units = json('content.json').units, lessons = json('everybody-lessons.json').lessons, books = json('movers-book-lessons.json').units;
globalThis.localStorage = { d: {}, getItem(k) { return this.d[k] ?? null; }, setItem(k, v) { this.d[k] = String(v); } };
const {MOM_PROGRAMS} = await import('./dist/mom-lessons-data.js?v=mom-20261207-r1');
const {createSky, sanitizeSky, streakOf, monday, skyRoutes} = await import('./dist/sky.js');
const {papers} = await import('./dist/term-bank.js'), {weeks} = await import('./dist/week-bank.js');
const app = fs.readFileSync('dist/app.js', 'utf8'), css = fs.readFileSync('dist/sky.css', 'utf8'), src = fs.readFileSync('dist/sky.js', 'utf8');

const state = { completed: [], history: [], practiceLab: {}, momLessons: {}, everybody: {} };
const ctx = () => ({ state, units, lessons, programs: MOM_PROGRAMS, day: { words: {} }, hk: () => ({}) });
const momIds = new Set(MOM_PROGRAMS.flatMap((p) => p.units.map((u) => u.id)));
const good = {
  '#lesson': (a) => units.some((u) => u.id === a), '#quiz': (a) => units.some((u) => u.id === a), '#shadow-unit': (a) => units.some((u) => u.id === a),
  '#practice-lab': (a) => units.some((u) => u.id === a) || lessons.some((l) => l.id === a), '#mom-lesson': (a) => momIds.has(a), '#everybody-lesson': (a) => lessons.some((l) => l.id === a),
  '#listening': (a) => /^(starters|movers|flyers)~1~v[12]$/.test(a), '#reading': (a) => /^(starters|movers|flyers)~v[12](~writing)?$/.test(a), '#coach': (a) => /^(starters|movers|flyers)~speaking~v[12]$/.test(a),
};
let steps = 0, stagesTotal = 0;
for (const i of islands) {
  const stages = stagesOf(i.id, ctx()); assert.ok(stages.length, i.id + ' has stages'); stagesTotal += stages.length;
  assert.equal(new Set(stages.map((s) => s.id)).size, stages.length, i.id + ' stage ids');
  for (const s of stages) { assert.ok(s.title && s.steps.length >= 1 && s.steps.length <= 5, s.id); assert.equal(new Set(s.steps.map((x) => x.id)).size, s.steps.length, s.id);
    for (const x of s.steps) { steps++; assert.ok(x.label && !x.done, x.id); const [base, arg] = x.href.split('/'); if (x.href.startsWith('term.html#')) assert.ok([...papers, ...weeks].some((p) => p.id === x.href.slice(10)), x.href); else { assert.ok(good[base]?.(arg), x.href); assert.ok(app.includes(`base==='${base.slice(1)}'`) || app.includes(`case '${base.slice(1)}'`), base); } } }
}
assert.equal(LEVELS.reduce((n, l) => n + stagesOf(l, ctx()).length, 0), units.length);
assert.equal(stagesOf('everybody', ctx()).flatMap((s) => s.steps).length, lessons.length * 2);
for (const p of planets) if (p.route) assert.ok(p.href === '#' + p.route, p.id); else assert.ok(fs.existsSync('dist/' + p.href + 'index.html'));
const need = [...islands.map((i) => 'isle_' + i.id), ...planets.map((p) => 'planet_' + p.id), ...pets.map((p) => 'pet_' + p.id), ...[...src.matchAll(/art\('([a-z0-9_]+)'/g)].map((m) => m[1]).filter((n) => !n.endsWith('_')), 'chest', 'chest_open'];
for (const n of new Set(need)) assert.ok(['sky','world-tour'].some(dir => fs.existsSync(`dist/assets/${dir}/${n}.webp`)), n);
for (const i of islands) assert.ok(css.includes('.tint-' + i.tint), i.tint);

// Week and streak arithmetic, including the change of year.
assert.equal(monday('2026-12-31'), '2026-12-28'); assert.equal(monday('2027-01-03'), '2026-12-28'); assert.equal(monday('2027-01-04'), '2027-01-04');
assert.equal(streakOf(['2026-12-30', '2026-12-31', '2027-01-01'], '2027-01-01'), 3); assert.equal(streakOf(['2026-12-30', '2026-12-31'], '2027-01-01'), 2); assert.equal(streakOf(['2026-12-30'], '2027-01-01'), 0); assert.equal(streakOf([], '2027-01-01'), 0);
assert.deepEqual(sanitizeSky({ pets: ['dragon', 'x', 5], buddy: 'x', days: ['2026-12-31', 'no'], done: 'bad' }), { done: [], chests: [], weeks: [], days: ['2026-12-31'], pets: ['cat', 'dragon'], buddy: 'cat', last: '' });

// One child walking a stage.
const said = []; let saves = 0; globalThis.location = { hash: '#none' };
const now = () => '2026-12-31', sky = createSky({ state, save: () => saves++, units: () => units, lessons: () => lessons, escapeHTML: (s) => String(s), toast: (t) => said.push(t), modal() {}, plan: () => '<i></i>', updateHTML: () => '<button id="phone-update"></button>', now });
const u = units.find((x) => x.level === 'starters');
let page = sky.html('island', 'starters'); assert.match(page, /sky-node now"[^>]*href="#lesson\//); assert.equal(sky.gems(), 0);
const chest = { dataset: { island: 'starters', stage: u.id } };
sky.action('sky-chest', chest); assert.match(said.at(-1), /Còn 4 bước/); assert.equal(sky.gems(), 0);
state.completed.push(u.id); state.history.push({ kind: 'lesson', id: u.id, score: 3, total: 5, at: new Date('2026-12-31T09:00').getTime() });
page = sky.html('island', 'starters'); assert.match(page, /sky-node now"[^>]*href="#shadow-unit\//); assert.equal(sky.gems(), 4);
state.shadowCompleted = [u.id]; state.practiceLab[u.id] = { versions: [{ text: 'a', at: 1 }] };
page = sky.html('island', 'starters'); assert.match(page, /sky-chest ready/); sky.action('sky-chest', chest); assert.equal(sky.gems(), 18); sky.action('sky-chest', chest); assert.equal(sky.gems(), 18, 'a chest pays once');
assert.match(sky.html('island', 'starters'), /CHẶNG 2\/20/); assert.match(sky.html('island', 'starters~1'), /sky-chest open/);
state.completed = []; assert.equal((sky.sync(), sky.gems()), 18, 'a finished step stays finished');
sky.action('sky-pet', { dataset: { id: 'bunny' } }); assert.match(said.at(-1), /cần thêm 12/); assert.equal(state.sky.buddy, 'cat');
sky.action('sky-week', { dataset: {} }); assert.match(said.at(-1), /4 ngày nữa/); state.sky.days = ['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01']; sky.action('sky-week', { dataset: {} }); sky.action('sky-week', { dataset: {} }); assert.equal(sky.gems(), 38);
sky.action('sky-pet', { dataset: { id: 'bunny' } }); assert.equal(state.sky.buddy, 'bunny'); assert.equal(sky.gems(), 8);
for (const r of skyRoutes) { const h = sky.html(r, r === 'island' ? 'exam' : ''); assert.ok(h.includes('sky-dock') && !/undefined|NaN|\[object/.test(h), r); }
assert.match(sky.html('island', 'movers'), /#lantern-story/);
assert.match(sky.html('lantern-story','4'), /Một ánh đèn nhỏ/);
const lanternAnswer = (index, choice) => sky.action('sky-lantern-answer', {dataset:{index,choice}});
const beforeLantern = sky.gems();
lanternAnswer(1,0);
assert.equal(sky.gems(),beforeLantern,'later scenes cannot be completed early');
for (const [index,right] of [1,0,2,1].entries()) {
  lanternAnswer(index,(right+1)%3);
  assert.equal(sky.gems(),beforeLantern+index*2);
  lanternAnswer(index,right);
  lanternAnswer(index,right);
  assert.equal(sky.gems(),beforeLantern+(index+1)*2,'each scene pays once');
}
assert.match(sky.html('lantern-story','4'), /Xong truyện/);
sky.action('sky-pet',{dataset:{id:'capybara'}});
assert.equal(state.sky.buddy,'capybara');
assert.match(sky.html('home'), /id="phone-update"/, 'the home page keeps the update button');
assert.ok(saves > 0);
// The way back survives a page change and appears on school papers and in the exam room only for an island visit.
for (const f of ['term', 'exam']) assert.match(fs.readFileSync(`dist/${f}.js`, 'utf8'), /bong-sky-road[\s\S]*Về đảo/, f + ' returns to the island');
assert.ok(src.includes("sessionStorage.setItem('bong-sky-road'"));
console.log(`PASS: ${islands.length} islands, ${stagesTotal} stages, ${steps} steps with real pages, ${planets.length} planets, ${pets.length} pets; chests, weekly gift, streak and import are safe.`);
