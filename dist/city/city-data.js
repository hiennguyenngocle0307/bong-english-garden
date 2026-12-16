// Thành phố Tiếng Anh — curriculum, story and saved progress.
// Learning content comes from the garden's own ../content.json (60 topics, 240 words with MP3)
// and ../flashcard-examples.json (3 example sentences per word).

export const LEVELS = [
  {
    id: 'starters', name: 'Starters', cefr: 'Pre A1', emoji: '🌱',
    place: 'Làng Mầm Xanh', placeEn: 'Sprout Village', unlockAt: 0,
    sky: ['#5fb4f2', '#bfe6ff', '#fff3c9'], fog: 0xd8efff, grass: 0x7cc46a, path: 0xf1e3c6, accent: '#3fa45b',
    intro: [
      ['Ollie', 'Hello! I am Ollie the Owl. Welcome to Sprout Village!', 'Chào con! Ta là cú Ollie. Chào mừng con đến Làng Mầm Xanh!'],
      ['Ollie', 'Oh no! The grey fog took all our colours.', 'Ôi không! Màn sương xám đã lấy mất màu sắc của làng.'],
      ['Ollie', 'Every word you learn gives one house its colours back.', 'Mỗi từ con học sẽ trả lại màu cho một ngôi nhà.'],
      ['Ollie', 'Look for the house with the big yellow star. Let\'s go!', 'Con tìm ngôi nhà có ngôi sao vàng to nhé. Đi thôi!'],
    ],
    reward: 'Một ngôi nhà có lại màu sắc!',
    finale: 'Làng Mầm Xanh rực rỡ trở lại! Con đã sẵn sàng cho Movers.',
  },
  {
    id: 'movers', name: 'Movers', cefr: 'A1', emoji: '🦋',
    place: 'Thị trấn Cánh Bướm', placeEn: 'Butterfly Town', unlockAt: 10,
    sky: ['#4aa3e8', '#ffd9a6', '#ffe9c7'], fog: 0xffead2, grass: 0x95c95a, path: 0xf3d7b0, accent: '#e2843a',
    intro: [
      ['Ollie', 'Welcome to Butterfly Town!', 'Chào mừng con đến Thị trấn Cánh Bướm!'],
      ['Ollie', 'The rainbow butterflies are lost. The town is sad.', 'Những chú bướm cầu vồng bị lạc mất. Thị trấn buồn lắm.'],
      ['Ollie', 'Help a family and one butterfly flies home.', 'Con giúp một gia đình, một chú bướm sẽ bay về nhà.'],
    ],
    reward: 'Một chú bướm cầu vồng đã bay về!',
    finale: 'Cả 20 chú bướm đã về nhà! Con đã sẵn sàng cho Flyers.',
  },
  {
    id: 'flyers', name: 'Flyers', cefr: 'A2', emoji: '🌟',
    place: 'Thành phố Ngôi Sao', placeEn: 'Star City', unlockAt: 10,
    sky: ['#26215c', '#7b5fc4', '#ffb38a'], fog: 0x6b5aa8, grass: 0x5aa47e, path: 0xd9cdea, accent: '#7a5bd6',
    intro: [
      ['Ollie', 'Welcome to Star City, little explorer!', 'Chào mừng nhà thám hiểm nhỏ đến Thành phố Ngôi Sao!'],
      ['Ollie', 'All the stars in the sky went dark.', 'Tất cả ngôi sao trên trời đã tắt.'],
      ['Ollie', 'Each house you help lights one star. Light 20 stars to open the Rainbow Bridge!', 'Mỗi ngôi nhà con giúp sẽ thắp một ngôi sao. Thắp đủ 20 sao để mở Cầu Vồng!'],
    ],
    reward: 'Một ngôi sao đã sáng trên bầu trời!',
    finale: 'Cầu Vồng đã mở! Con đã đi hết hành trình Starters → Movers → Flyers.',
  },
];

export const STEPS = [
  { id: 'learn', icon: '👀', vi: 'Học từ', en: 'Learn' },
  { id: 'listen', icon: '🎧', vi: 'Nghe', en: 'Listen' },
  { id: 'read', icon: '📖', vi: 'Đọc & Viết', en: 'Read & Write' },
  { id: 'speak', icon: '🎤', vi: 'Nói', en: 'Speak' },
];

const RESIDENTS = ['Mia', 'Leo', 'Ann', 'Ben', 'Kim', 'Sam', 'Lucy', 'Tom', 'Zoe', 'Max', 'Lily', 'Jack', 'Grace', 'Nick', 'Sue', 'Dan', 'Eva', 'Hugo', 'Alice', 'Fred'];
const CITIZENS = ['Pat', 'Jill', 'Hoa', 'Nam', 'Vy', 'Bao', 'Ruby', 'Kai', 'Lan', 'Minh', 'Tess', 'Duc'];
export { CITIZENS };

export async function loadCurriculum() {
  const get = url => fetch(url).then(r => { if (!r.ok) throw Error(url); return r.json(); });
  const [content, examples] = await Promise.all([get('../content.json'), get('../flashcard-examples.json').catch(() => ({}))]);
  const units = content.units.map((u, n) => ({
    ...u,
    resident: RESIDENTS[n % 20],
    exampleAudio: '../' + u.exampleAudio,
    shadowLines: u.shadowLines.map(l => ({ ...l, audio: '../' + l.audio })),
    words: u.words.map((w, i) => ({ ...w, unit: u.id, level: u.level, audio: '../' + w.audio, examples: examples[u.id + ':' + i] || [] })),
  }));
  return { units, byLevel: Object.fromEntries(LEVELS.map(l => [l.id, units.filter(u => u.level === l.id)])) };
}

// ---------- Saved progress ----------
const KEY = 'bong-city-v1';
const PROFILE_KEY = 'bong-garden-profile';

export function loadProfile() {
  try { const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}'); return { name: cleanName(p.name) || 'Bông', gender: p.gender === 'boy' ? 'boy' : 'girl' }; }
  catch { return { name: 'Bông', gender: 'girl' }; }
}
export function saveProfile(p) { try { localStorage.setItem(PROFILE_KEY, JSON.stringify({ name: cleanName(p.name) || 'Bông', gender: p.gender === 'boy' ? 'boy' : 'girl' })); } catch {} }
export function cleanName(s) { return String(s || '').replace(/[<>"'`]/g, '').trim().slice(0, 16); }

export function loadState() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch {}
  const look = s.look || {};
  return {
    version: 1,
    look: {
      headwear:num(look.headwear,0,3), bag:num(look.bag,0,2), top:num(look.top,0,21), bottom:num(look.bottom,0,4), kicks:num(look.kicks,0,5),
      trim:num(look.trim,0,13), extra:num(look.extra,0,3), style:num(look.style,0,4),
      face:num(look.face,0,15), pose:num(look.pose,0,5),
      skin: num(look.skin, 0, 5), hair: num(look.hair,0,11), shirt: num(look.shirt,0,13), hat: str(look.hat, 'none'), petName:cleanName(look.petName), pet: str(look.pet, 'none') },
    level: ['starters', 'movers', 'flyers'].includes(s.level) ? s.level : 'starters',
    stars: obj(s.stars), coins: Number.isFinite(s.coins) ? Math.max(0, s.coins) : 0,
    words: obj(s.words), friends: obj(s.friends), owned: obj(s.owned), seen: obj(s.seen),
    daily: s.daily && typeof s.daily === 'object' ? s.daily : { date: '', stars: 0, chest: false },
    streak: s.streak && typeof s.streak === 'object' ? s.streak : { last: '', count: 0 },
    unlockAll: s.unlockAll === true, tutorial: s.tutorial === true, sound: s.sound !== false,
    certificates: obj(s.certificates), log: Array.isArray(s.log) ? s.log.slice(0, 60) : [],
  };
}
export function saveState(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; } }
function num(v, lo, hi) { return Number.isInteger(v) && v >= lo && v <= hi ? v : lo; }
function str(v, d) { return typeof v === 'string' && v.length < 30 ? v : d; }
function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }

export function today() {
  const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function dayNum(iso) { const [y, m, d] = iso.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); }

// ---------- Spaced review (Leitner boxes) ----------
// box 1..6; next review after 0,1,2,4,7,14 days. Wrong answer → back to box 1.
const GAPS = [0, 0, 1, 2, 4, 7, 14];
export function markWord(state, en, correct) {
  const w = state.words[en] || { box: 0, right: 0, wrong: 0, due: today() };
  if (correct) { w.right++; w.box = Math.min(6, w.box + 1); }
  else { w.wrong++; w.box = 1; }
  const due = dayNum(today()) + GAPS[w.box];
  const d = new Date(due * 864e5); w.due = d.toISOString().slice(0, 10);
  state.words[en] = w;
}
export function dueWords(state, allWords) {
  const t = dayNum(today());
  return allWords.filter(w => state.words[w.en] && dayNum(state.words[w.en].due) <= t)
    .sort((a, b) => state.words[a.en].box - state.words[b.en].box);
}
export function knownCount(state, words) { return words.filter(w => (state.words[w.en]?.box || 0) >= 3).length; }

export function unitStars(state, id) { return STEPS.filter(s => state.stars[id]?.[s.id]).length; }
export function levelDone(state, units) { return units.filter(u => unitStars(state, u.id) === 4).length; }
export function levelUnlocked(state, levelId, byLevel) {
  if (state.unlockAll || levelId === 'starters') return true;
  const i = LEVELS.findIndex(l => l.id === levelId), prev = LEVELS[i - 1];
  return levelDone(state, byLevel[prev.id]) >= LEVELS[i].unlockAt;
}

export const SHOP = [
  { id: 'hat_cap', kind: 'hat', icon: '🧢', vi: 'Mũ lưỡi trai', cost: 30 },
  { id: 'hat_bow', kind: 'hat', icon: '🎀', vi: 'Nơ xinh', cost: 30 },
  { id: 'hat_crown', kind: 'hat', icon: '👑', vi: 'Vương miện', cost: 80 },
  { id: 'hat_helmet', kind: 'hat', icon: '🚀', vi: 'Mũ phi hành gia', cost: 90 },
  { id: 'hat_wizard', kind: 'hat', icon: '🧙', vi: 'Mũ phù thủy nhỏ', cost: 70 },
  { id: 'pet_dog', kind: 'pet', icon: '🐶', vi: 'Cún con', cost: 50 },
  { id: 'pet_cat', kind: 'pet', icon: '🐱', vi: 'Mèo con', cost: 50 },
  { id: 'pet_bunny', kind: 'pet', icon: '🐰', vi: 'Thỏ trắng', cost: 60 },
  { id: 'pet_dragon', kind: 'pet', icon: '🐲', vi: 'Rồng con', cost: 120 },
];
