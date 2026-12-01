import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import {forestNightAreas, forestNightQuestions} from './dist/world-night-camp-data.js';
import {answerForestNight, currentForestNight, forestNightTotal, sanitizeForestCamp} from './dist/world-night-camp-state.js';
import {sanitizeJourney} from './dist/world-journey.js';
import {createWorldNightCamp} from './dist/world-night-camp.js';

assert.equal(forestNightAreas.length, 9);
assert.equal(forestNightTotal, 99);
assert.equal(forestNightQuestions.length, 99);
assert.equal(new Set(forestNightQuestions.map(q => q.id)).size, 99);
assert.equal(new Set(forestNightQuestions.map(q => q.question[0])).size, 99, 'every night has its own prompt');
assert.deepEqual(forestNightAreas.map(a => a.lessons.length), Array(9).fill(11));
assert.ok(forestNightAreas.every(a => a.story.every(Boolean) && a.fact.every(Boolean) && a.badge.every(Boolean)));
const answerPositions = [0, 0, 0];
for (const [i, q] of forestNightQuestions.entries()) {
  assert.equal(q.night, i + 1);
  assert.ok(q.question[0].length > 10 && q.question[1].length > 10);
  assert.equal(q.options.length, 3);
  assert.equal(new Set(q.options.map(o => o[0])).size, 3);
  assert.ok(q.options.every(option => option[0] && option[1]));
  assert.equal(q.correct.length, 1);
  assert.ok(q.correct[0] >= 0 && q.correct[0] < 3);
  answerPositions[q.correct[0]]++;
  assert.deepEqual(q.say, q.options[q.correct[0]], 'the listen-and-repeat model matches the answer');
}
assert.deepEqual(answerPositions, [33, 33, 33], 'correct option position is balanced');

assert.deepEqual(sanitizeForestCamp(), {completedNights: 0});
assert.deepEqual(sanitizeForestCamp({completedNights: -8}), {completedNights: 0});
assert.deepEqual(sanitizeForestCamp({completedNights: 12.4}), {completedNights: 0});
assert.deepEqual(sanitizeForestCamp({completedNights: 400}), {completedNights: 99});
assert.equal(sanitizeJourney({forestCamp: {completedNights: 23}}).forestCamp.completedNights, 23, 'journey import retains forest progress');
assert.equal(sanitizeJourney({forestCamp: {completedNights: 999}}).forestCamp.completedNights, 99);
let state = {completedNights: 0};
const first = currentForestNight(state), wrong = (first.correct[0] + 1) % first.options.length;
let result = answerForestNight(state, wrong);
assert.equal(result.correct, false);
assert.equal(result.camp.completedNights, 0, 'a wrong choice can be retried without losing progress');
assert.ok(result.hint);
result = answerForestNight(state, first.correct[0]);
assert.equal(result.camp.completedNights, 1);
for (let night = 2; night <= 99; night++) {
  const q = currentForestNight(result.camp);
  assert.equal(q.night, night);
  result = answerForestNight(result.camp, q.correct[0]);
  assert.equal(result.correct, true);
  if (night % 11 === 0) {
    assert.equal(result.checkpoint, true);
    assert.ok(result.badge?.[0], `night ${night} awards its area's sticker`);
  } else assert.equal(result.checkpoint, false);
}
assert.equal(result.camp.completedNights, 99);
assert.equal(result.finished, true);
assert.equal(currentForestNight(result.camp), null);
assert.equal(answerForestNight(result.camp, 0).camp.completedNights, 99, 'completed save cannot be reset by answering');
assert.equal(answerForestNight({completedNights: 0}, 7).invalid, true);

const {window} = parseHTML('<html><body><div id="world-panel" hidden></div></body></html>');
const spoken = [], held = [];
window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
window.speechSynthesis = {cancel() {}, getVoices: () => [], speak: item => spoken.push(item.text)};
Object.assign(globalThis, {window, document: window.document});
let saved = {completedNights: 0};
const game = createWorldNightCamp({
  escapeHTML: String,
  music: {hold: text => held.push(text)},
  progress: () => saved,
  save: next => { saved = next; },
});
const $ = selector => document.querySelector(selector);
game.render();
assert.match($('#world-panel').textContent, /99 đêm dưới Rừng Sao/);
assert.equal(document.querySelectorAll('.cozy-route-stop').length, 9);
assert.equal(document.querySelectorAll('.cozy-answer-options button').length, 3);
game.action('world-night-listen');
assert.equal(spoken[0], forestNightQuestions[0].question[0]);
assert.ok(held.length);
game.action('world-night-answer', {dataset: {index: String(wrong)}});
assert.equal(saved.completedNights, 0);
assert.match($('.cozy-feedback').textContent, /thử lại/);
game.action('world-night-answer', {dataset: {index: String(first.correct[0])}});
assert.equal(saved.completedNights, 1);
assert.match($('#world-panel').textContent, /ĐÊM 2 \/ 99/);
saved = {completedNights: 98};
game.render();
const last = currentForestNight(saved);
game.action('world-night-answer', {dataset: {index: String(last.correct[0])}});
assert.equal(saved.completedNights, 99);
assert.match($('.cozy-finished').textContent, /Chín sticker được lưu/);
assert.equal(document.querySelector('[data-action="world-night-replay"]'), null, 'the finished adventure does not offer a destructive reset');
game.leave();

console.log('PASS: 99 unique bilingual A1/A2 forest prompts across nine areas, balanced answer order, retry-safe saved progress, nine checkpoint stickers, listen-and-repeat audio, and full child-friendly map rendering.');
