// Collect every line spoken in "Trò chuyện cùng gia đình" (family-talk.js) so each person can be
// pre-recorded with their own voice. Writes tools/family-voice-jobs.json;
// tools/make_family_voice.py turns it into dist/assets/family-voice/*.mp3 + manifest.json.
//
//   node tools/family_voice_collect.mjs && python tools/make_family_voice.py
//
// Who reads a line must match family-talk.js: Bông's lines are read by Ba as the model,
// thinh uses Sữa's voice. Keep familyKey() identical to the copy in dist/family-talk.js.
import { writeFileSync } from 'node:fs';
import { FAMILY_TALK_SCENARIOS } from '../dist/mom-family-talk-data.js';

export const familyKey = (text) => String(text || '')
  .replace(/[\u{1F300}-\u{1FAFF}☀-➿️]/gu, '')
  .replace(/[“”"]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase();
const READER = { bong: 'dad', dad: 'dad', mom: 'mom', sua: 'sua', thinh: 'sua' };

function fnv(s) { let h = 0x811c9dc5; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); }

const seen = new Set();
const jobs = [];
for (const sc of FAMILY_TALK_SCENARIOS) for (const ln of sc.lines) {
  const role = READER[ln.speaker] || 'mom';
  const key = familyKey(ln.en);
  if (!key || seen.has(role + '|' + key)) continue;
  seen.add(role + '|' + key);
  jobs.push({ role, key, text: ln.en.trim(), file: `${role}-${fnv(role + '|' + key)}.mp3` });
}
writeFileSync(new URL('./family-voice-jobs.json', import.meta.url), JSON.stringify(jobs, null, 1));
const by = jobs.reduce((a, j) => ({ ...a, [j.role]: (a[j.role] || 0) + 1 }), {});
console.log(by, 'total', jobs.length);
