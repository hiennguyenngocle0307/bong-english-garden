// The sky world: seven learning islands, ten play planets and eight pets.
// An island is a list of stages; a stage is a short road of steps that ends at a treasure chest.
// Every step is a page that already exists, and it counts as done from that page's own saved progress.
import {papers} from './term-bank.js';
import {weeks} from './week-bank.js';

export const LEVELS = ['starters', 'movers', 'flyers'];
const levelName = { starters: 'Starters', movers: 'Movers', flyers: 'Flyers' };
export const islands = [
  { id: 'starters', name: 'Đảo Thỏ Bông', tag: 'Starters · Pre A1', note: '20 chủ đề đầu tiên: nghe từ, chơi, nhại câu và tự nói.', tint: 'leaf' },
  { id: 'movers', name: 'Đảo Cáo Ngắm Sao', tag: 'Movers · A1', note: '20 chủ đề quanh thị trấn: thời tiết, công việc, chuyến đi.', tint: 'sky' },
  { id: 'flyers', name: 'Hành Tinh Mèo', tag: 'Flyers · A2', note: '20 chủ đề phiêu lưu: ngày mai, bốn mùa, vũ trụ.', tint: 'mint' },
  { id: 'mom', name: 'Đảo Nhà Mình', tag: 'Học cùng Mẹ', note: 'Mẹ dạy từng bước: từ mới, mẫu câu, bài tập, tổng kết.', tint: 'rose' },
  { id: 'school', name: 'Đảo Trường Em', tag: 'Lớp 2 · EMG và học kỳ I', note: '15 tuần tiếng Anh ở trường và 34 phiếu ôn học kỳ.', tint: 'sun' },
  { id: 'everybody', name: 'Đảo Sách Vui', tag: 'Everybody Up', note: '96 bài có tranh, ghép câu và phiếu bài tập.', tint: 'mint' },
  { id: 'exam', name: 'Đảo Hải Đăng', tag: 'Thử sức Cambridge', note: 'Hai bộ đề mẫu cho mỗi cấp: nghe, đọc, viết và nói.', tint: 'sun' },
];
export const planets = [
  { id: 'town', href: '#life-town', route: 'life-town', name: 'Thị trấn của Bông', en: 'Sunny Hill Town', note: 'Nhà, tiệm bánh, chợ, trường, công viên' },
  { id: 'bay', href: '#bay', route: 'bay', name: 'Vịnh Bí Mật', en: 'Secret Bay', note: '4 khu phố, 12 tập cùng Sữa' },
  { id: 'city', href: 'city/', name: 'Thành phố Tiếng Anh', en: 'English City 3D', note: '60 ngôi nhà học tiếng Anh' },
  { id: 'princess', href: '#princess-world', route: 'princess-world', name: 'Vương quốc công chúa', en: 'Princess Kingdom', note: '20 địa điểm và nhiệm vụ' },
  { id: 'story', href: '#story-world', route: 'story-world', name: 'Cổ tích và Doraemon', en: 'Storyverse', note: 'Xây lâu đài, nghe truyện' },
  { id: 'rounds', href: '#rounds', route: 'rounds', name: 'Đảo truyện tranh', en: 'Story Island', note: '12 truyện, 5 câu hỏi mỗi vòng' },
  { id: 'fashion', href: '#fashion-world', route: 'fashion-world', name: 'Thời trang thế giới', en: 'World Fashion', note: 'Trang phục các nước' },
  { id: 'salon', href: '#princess-salon', route: 'princess-salon', name: 'Tiệm làm đẹp', en: 'Royal Beauty Salon', note: 'Trang điểm và trả lời' },
  { id: 'trail', href: '#trail', route: 'trail', name: 'Đường đua vườn hoa', en: 'Flower Race', note: '8 trạm câu hỏi nhanh' },
  { id: 'future', href: '#future-world', route: 'future-world', name: 'Thế giới tương lai', en: 'Future City', note: 'Phiêu lưu luyện nói' },
];
export const pets = [
  { id: 'cat', name: 'Mèo Cam', en: 'Orange Cat', cost: 0 },
  { id: 'bunny', name: 'Thỏ Bông Gòn', en: 'Cotton Bunny', cost: 30 },
  { id: 'dog', name: 'Cún Đốm', en: 'Patch the Puppy', cost: 40 },
  { id: 'panda', name: 'Gấu Trúc Tròn', en: 'Round Panda', cost: 60 },
  { id: 'penguin', name: 'Cánh Cụt Khăn Đỏ', en: 'Scarf Penguin', cost: 80 },
  { id: 'fox', name: 'Cáo Nhỏ', en: 'Little Fox', cost: 100 },
  { id: 'dragon', name: 'Rồng Bạc Hà', en: 'Mint Dragon', cost: 140 },
  { id: 'unicorn', name: 'Kỳ Lân Cầu Vồng', en: 'Rainbow Unicorn', cost: 180 },
];

const chunk = (list, n) => { const out = []; for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n)); return out; };
const list = (v) => Array.isArray(v) ? v : [];
const wroteOrSpoke = (r) => !!(list(r?.versions).length || list(r?.recordings).length);

// ctx: { state, units, lessons, programs, day, hk(id) }
export function stagesOf(id, ctx) {
  const { state } = ctx, history = list(state.history);
  const best = (test) => { const rows = history.filter((h) => test(h) && h.total > 0); return rows.length ? Math.max(...rows.map((h) => h.score / h.total)) : null; };
  const stars = (ratio) => ratio === null || ratio >= .9 ? 3 : ratio >= .6 ? 2 : 1;
  if (LEVELS.includes(id)) return ctx.units.filter((u) => u.level === id).map((u) => {
    const played = list(state.completed).includes(u.id);
    return { id: u.id, title: u.title, sub: u.english, emoji: u.emoji, steps: [
      { id: 'words', icon: '👂', label: 'Nghe từ mới', hint: '4 từ và 1 câu mẫu', href: '#lesson/' + u.id, done: played || ctx.day.words?.[u.id] === 31, stars: 3 },
      { id: 'quiz', icon: '🎯', label: 'Chơi và thử sức', hint: '5 câu hỏi nhỏ', href: '#quiz/' + u.id, done: played, stars: stars(best((h) => h.id === u.id)) },
      { id: 'shadow', icon: '🎙️', label: 'Nhại theo câu', hint: '3 câu cùng Goldilocks', href: '#shadow-unit/' + u.id, done: list(state.shadowCompleted).includes(u.id), stars: 3 },
      { id: 'own', icon: '✏️', label: 'Tự viết và nói', hint: 'Câu của riêng con', href: '#practice-lab/' + u.id, done: wroteOrSpoke(state.practiceLab?.[u.id]), stars: 3 },
    ] };
  });
  if (id === 'mom') return ctx.programs.flatMap((p) => chunk(p.units, 5).map((units, i) => ({ id: p.id + '-' + i, title: p.name + ' · Chặng ' + (i + 1), sub: 'Mỗi bài có 5 bước cùng Mẹ', emoji: p.emoji, steps: units.map((u) => {
    const r = state.momLessons?.[u.id] || {};
    return { id: u.id, icon: u.emoji, label: u.title_vi, hint: u.title_en, href: '#mom-lesson/' + u.id, done: r.done === true, stars: Math.min(3, Math.max(1, Number(r.stars) || 3)) };
  }) })));
  if (id === 'school') {
    const paper = (p, icon) => ({ id: p.id, icon, label: p.title.replace(/^.* · Đề/, 'Đề'), hint: p.questions.length + ' câu', href: 'term.html#' + p.id, done: ctx.hk(p.id).finished === true, stars: 3 });
    const by = { m: ['Toán', '➕'], v: ['Tiếng Việt', '📖'], e: ['Tiếng Anh', '🔤'], i: ['Tiếng Anh tích hợp', '🔬'] };
    return [
      ...chunk(weeks, 5).map((group, i) => ({ id: 'weeks-' + i, title: 'EMG · Tuần ' + group[0].week + '–' + group.at(-1).week, sub: '6 câu mỗi tuần, khoảng 8 phút', emoji: '🏫', steps: group.map((w) => ({ id: w.id, icon: '📅', label: 'Tuần ' + w.week, hint: w.name, href: 'term.html#' + w.id, done: ctx.hk(w.id).finished === true, stars: 3 })) })),
      ...Object.entries(by).flatMap(([s, [name, icon]]) => chunk(papers.filter((p) => p.s === s), 5).map((group, i) => ({ id: s + i, title: 'Ôn học kỳ I · ' + name + (papers.filter((p) => p.s === s).length > 5 ? ' ' + (i + 1) : ''), sub: 'Phiếu ôn lớp 2', emoji: icon, steps: group.map((p) => paper(p, icon)) }))),
    ];
  }
  if (id === 'everybody') {
    const books = ['starter', '1', '3', '4', '5', '6'];
    return books.flatMap((b) => { const lessons = ctx.lessons.filter((l) => String(l.level) === b); return chunk(lessons, 2).map((pair, i) => ({ id: 'eu-' + b + '-' + i, title: (b === 'starter' ? 'Starter' : 'Level ' + b) + ' · Unit ' + (Number(/-u(\d+)-/.exec(pair[0].id)?.[1]) || i + 1), sub: pair[0].title_en.split(' · ')[0], emoji: '📚', steps: pair.flatMap((l, k) => [
      { id: l.id, icon: '🖼️', label: 'Bài ' + (k + 1), hint: l.title_en.split(' · ').at(-1), href: '#everybody-lesson/' + l.id, done: state.everybody?.[l.id]?.completed === true, stars: 3 },
      { id: l.id + '-own', icon: '✏️', label: 'Viết và nói', hint: l.title_vi, href: '#practice-lab/' + l.id, done: wroteOrSpoke(state.practiceLab?.[l.id]), stars: 3 },
    ]) })); });
  }
  if (id === 'exam') return LEVELS.flatMap((l) => ['v1', 'v2'].map((v, i) => {
    const took = (mode) => history.some((h) => h.kind === 'exam' && h.level === l && h.mode === mode && (h.paperId || 'v2') === v), coached = (mode) => list(state.coachHistory).some((r) => r.level === l && r.mode === mode && (r.paper || 'v2') === v), talk = state.speakingInterviews?.[v + '-' + l];
    const mark = (mode) => stars(best((h) => h.kind === 'exam' && h.level === l && h.mode === mode && (h.paperId || 'v2') === v));
    return { id: l + '-' + v, title: levelName[l] + ' · Bộ đề ' + (i + 1), sub: 'Cambridge Sample Papers, Volume ' + (i + 1), emoji: '🏆', steps: [
      { id: 'listening', icon: '🎧', label: 'Nghe', hint: 'Nghe và chọn tranh', href: `#listening/${l}~1~${v}`, done: took('listening'), stars: mark('listening') },
      { id: 'reading', icon: '📖', label: 'Đọc', hint: 'Chọn từ, điền đáp án', href: `#reading/${l}~${v}`, done: took('reading'), stars: mark('reading') },
      { id: 'writing', icon: '✏️', label: 'Viết', hint: 'Viết theo tranh', href: `#reading/${l}~${v}~writing`, done: coached('writing'), stars: 3 },
      { id: 'speaking', icon: '🎙️', label: 'Nói', hint: 'Nghe mẫu và ghi âm', href: `#coach/${l}~speaking~${v}`, done: coached('speaking') || talk?.current?.status === 'scored' || list(talk?.history).length > 0, stars: 3 },
    ] };
  }));
  return [];
}
