// One place that decides WHO is speaking and picks a matching device voice.
//   mom  → a woman's English voice (Vietnamese lines: a woman's Vietnamese voice only)
//   dad  → a man's English voice (a lower woman's voice if the device has no man's voice)
//   bong / sua → a child-like English voice (higher pitch)
// English is never read by a Vietnamese voice: that is what made words hard to understand.
// Pre-recorded audio (when a line has a file) always wins over the device voice.

const FEMALE = /\b(female|woman|girl)\b|aria|jenny|\bana\b|zira|samantha|karen|moira|tessa|serena|libby|sonia|hazel|susan|catherine|fiona|victoria|allison|\bava\b|joanna|salli|kimberly|emma|michelle|clara|natasha|nora|google us english|google uk english female|hoai.?my|linh|\bmai\b|thuy|google tiếng việt|google tieng viet/i;
const MALE = /\b(male|man|boy)\b|\bguy\b|davis|david|\bmark\b|daniel|ryan|thomas|george|\balex\b|fred|matthew|brian|eric|christopher|andrew|roger|steffan|google uk english male|nam.?minh|\ban\b - vietnamese|microsoft an\b/i;
const ROBOTIC = /espeak|robot|whisper|bad news|bells|boing|bubbles|cellos|zarvox|trinoids|jester|organ|superstar|wobble/i;

let cache = null;
let waiting = null;

function synth() { return typeof window !== 'undefined' ? window.speechSynthesis : null; }

// Voices load late on Chrome/Android: wait (briefly) for them once.
export function voicesReady(timeout = 1200) {
  const s = synth();
  if (!s) return Promise.resolve([]);
  const now = s.getVoices?.() || [];
  if (now.length) return Promise.resolve(now);
  if (!waiting) {
    waiting = new Promise((resolve) => {
      let done = false;
      const finish = () => { if (done) return; done = true; resolve(s.getVoices?.() || []); };
      try { s.addEventListener?.('voiceschanged', finish, { once: true }); } catch {}
      setTimeout(finish, timeout);
    });
  }
  return waiting;
}

function gender(v) {
  const name = `${v.name || ''} ${v.voiceURI || ''}`;
  if (FEMALE.test(name)) return 'f';
  if (MALE.test(name)) return 'm';
  return '';
}

function score(v, want, lang) {
  const tag = String(v.lang || '').replace('_', '-');
  if (!tag.toLowerCase().startsWith(lang)) return -Infinity;
  if (ROBOTIC.test(v.name || '')) return -Infinity;
  let n = 0;
  const g = gender(v);
  if (want && g === want) n += 10;
  if (want && g && g !== want) n -= 12;
  if (/natural|neural|online|premium|enhanced/i.test(v.name || '')) n += 4;
  if (/google/i.test(v.name || '')) n += 2;
  if (lang === 'en' && /^en-(US|GB|AU|CA|IE|NZ)$/i.test(tag)) n += 2;
  if (lang === 'en' && /^en-US$/i.test(tag)) n += 1;
  if (v.localService === false) n += 1;
  return n;
}

export function pickVoice(voices, role = 'mom', lang = 'en') {
  const want = role === 'dad' ? 'm' : 'f';
  const ranked = voices.map((v) => ({ v, n: score(v, want, lang) })).filter((x) => x.n > -Infinity).sort((a, b) => b.n - a.n);
  const best = ranked[0]?.v || null;
  return { voice: best, match: !!best && gender(best) === want };
}

// How each person sounds. Rates are slow enough for a young child.
function tune(role, match, lang) {
  if (lang === 'vi') return { rate: 0.92, pitch: 1.05 };
  if (role === 'dad') return { rate: 0.84, pitch: match ? 0.95 : 0.72 };
  if (role === 'bong') return { rate: 0.88, pitch: 1.35 };
  if (role === 'sua') return { rate: 0.86, pitch: 1.5 };
  return { rate: 0.84, pitch: 1.08 };
}

export function stopVoice() { try { synth()?.cancel(); } catch {} }

/**
 * Speak `text` as `role`. Returns a promise of true (spoken), false (no suitable voice).
 * lang 'vi' only speaks with a woman's Vietnamese voice; there is no man's fallback for Mom.
 */
export async function speakAs(text, { role = 'mom', lang = 'en', onEnd } = {}) {
  const s = synth();
  if (!s || typeof window.SpeechSynthesisUtterance !== 'function' || !text) return false;
  const voices = await voicesReady();
  const key = `${role}|${lang}|${voices.length}`;
  cache ||= new Map();
  if (!cache.has(key)) cache.set(key, pickVoice(voices, role, lang));
  const { voice, match } = cache.get(key);
  if (lang === 'vi' && (!voice || !match)) return false;
  try { s.cancel(); } catch {}
  const u = new window.SpeechSynthesisUtterance(String(text).replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, '').trim());
  const t = tune(role, match, lang);
  u.lang = voice?.lang || (lang === 'vi' ? 'vi-VN' : 'en-US');
  if (voice) u.voice = voice;
  u.rate = t.rate; u.pitch = t.pitch; u.volume = 1;
  if (onEnd) u.onend = onEnd;
  // Chrome drops an utterance spoken in the same tick as cancel(); a short gap fixes it.
  await new Promise((r) => setTimeout(r, 60));
  try { s.resume?.(); s.speak(u); } catch { return false; }
  return true;
}

// For the parents' panel: which voices this device will use.
export async function voiceReport() {
  const voices = await voicesReady();
  return ['mom', 'dad', 'bong'].map((role) => ({ role, ...pickVoice(voices, role, 'en') }))
    .concat([{ role: 'mom-vi', ...pickVoice(voices, 'mom', 'vi') }])
    .map(({ role, voice, match }) => ({ role, name: voice?.name || '', lang: voice?.lang || '', match }));
}

export function hasWomanVietnameseVoice() {
  const voices = synth()?.getVoices?.() || [];
  const { voice, match } = pickVoice(voices, 'mom', 'vi');
  return !!voice && match;
}
