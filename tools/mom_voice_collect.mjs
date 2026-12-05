// Collect every line Mom speaks in "Học cùng Mẹ" (mom-lessons.js) so it can be pre-recorded
// with a woman's voice. Writes tools/mom-voice-jobs.json; tools/make_mom_voice.py turns it into
// dist/assets/mom-voice/*.mp3 + dist/assets/mom-voice/manifest.json.
//
//   node tools/mom_voice_collect.mjs && python tools/make_mom_voice.py
//
// Keep momKey() identical to the copy in dist/mom-lessons.js.
import { writeFileSync } from 'node:fs';
import { MOM_PROGRAMS } from '../dist/mom-lessons-data.js';

export const momKey = (text) => String(text || '')
  .replace(/[\u{1F300}-\u{1FAFF}☀-➿️]/gu, '')
  .replace(/[“”"]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase();

function fnv(s) { let h = 0x811c9dc5; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); }

const PRAISE = ['Giỏi lắm con yêu!', 'Đúng rồi, Bông giỏi quá!', 'Tuyệt vời, con nghe rất kỹ!', 'Mẹ tự hào về con!', 'Chính xác luôn, con yêu!'];
const joinParts = parts => parts.join(' ').replace(/\s+([.?!,])/g, '$1').replace(/\s+/g, ' ').trim();

const lines = { en: new Map(), vi: new Map() };
const add = (lang, text) => { const k = momKey(text); if (k && !lines[lang].has(k)) lines[lang].set(k, String(text).trim()); };

// fixed lines in mom-lessons.js
add('vi', 'Bông ơi, mình học từng chút một thôi con nhé.');
add('vi', 'Giỏi lắm con yêu! Con đọc to theo mẹ ba lần nhé.');
add('vi', 'Giỏi lắm con yêu!');
add('vi', 'Bông chạm các thẻ theo đúng thứ tự để xếp thành câu nhé!');
add('vi', 'Bông chạm các chữ cái để viết từ nhé!');
add('vi', 'Con chọn đáp án đúng nhé!');
PRAISE.forEach(p => add('vi', p));

for (const p of MOM_PROGRAMS) for (const u of p.units) {
  add('vi', u.warmup.mom.join(' '));
  add('vi', u.summary.mom);
  for (const w of u.words) { add('en', w.say || w.en); add('vi', w.tip); }
  for (const pt of u.patterns) {
    add('vi', pt.mom);
    pt.examples.forEach(x => add('en', x.en));
    const slotOf = row => row.parts.find(x => typeof x === 'object');
    pt.rows.forEach(row => slotOf(row)?.slot?.forEach(c => c.why && add('vi', c.why)));
    // every sentence a child can build ("Nghe câu con ghép")
    const own = pt.rows.map((row, ri) => ({ ri, s: slotOf(row) })).filter(x => x.s && x.s.same === undefined);
    let fills = [{}];
    for (const { ri, s } of own) fills = fills.flatMap(f => s.slot.map(c => ({ ...f, [ri]: c.w })));
    if (fills.length > 400) { console.warn(`pattern ${u.id}/${pt.title}: ${fills.length} combos, skipped`); continue; }
    for (const fill of fills) {
      const text = pt.rows.map((row, ri) => { const s = slotOf(row); const v = s ? (s.same !== undefined ? fill[s.same] : fill[ri]) : ''; return joinParts(row.parts.map(x => typeof x === 'object' ? v : x)); }).join(' ');
      add('en', text);
    }
  }
  for (const q of u.practice) {
    if (q.say) add('en', q.say);
    if (q.type === 'order') add('en', q.words.join(' '));
    if (q.type === 'spell') add('en', q.after || q.word); else if (q.after) add('en', q.after);
    if (q.hint) add('vi', q.hint);
    add('vi', q.mom || q.q || '');
    if (q.type === 'pick') { const w = u.words.find(x => x.en === q.answer); PRAISE.forEach(pr => add('vi', `${pr} “${q.answer}” là ${w ? w.vi : ''} đó!`)); }
  }
}

const jobs = [];
for (const lang of ['en', 'vi']) for (const [key, text] of lines[lang]) jobs.push({ lang, key, text, file: `${lang}-${fnv(lang + '|' + key)}.mp3` });
writeFileSync(new URL('./mom-voice-jobs.json', import.meta.url), JSON.stringify(jobs, null, 1));
console.log(`en ${lines.en.size} · vi ${lines.vi.size} · total ${jobs.length}`);
