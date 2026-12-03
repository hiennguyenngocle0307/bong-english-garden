// Starters — "Học cùng Mẹ" soạn từ đúng các file bài giảng PowerPoint của Bông (Google Drive):
//   UNIT 1-L1-WORDS · UNIT 1-L2-READING & WRITING · UNIT 1-L3-STORY & WRITING · UNIT 1-L4-LANGUAGE PRACTICE
// Mỗi Lesson trong file = một bài 5 bước. Bước 4 "Bài tập ứng dụng" đi lần lượt qua các Activity/Game của file
// (trường `group` = tên Activity trong file). Giữ đủ mọi từ, mẫu câu và câu bài tập của file; lời Mẹ, phiên âm,
// mẹo nhớ và tranh emoji được soạn thêm. Các bài nghe tiếng kêu con vật dùng giọng đọc của máy thay cho file âm thanh gốc.

const W = 'assets/words/';
const has = new Set(['cat', 'dog', 'horse', 'duck', 'cow', 'frog', 'goat', 'in', 'on', 'under', 'tree']);
const au = w => (has.has(w) ? W + w + '.mp3' : null);
const word = (en, ipa, vi, emoji, tip, extra = {}) => ({ en, ipa, vi, emoji, audio: au(en), tip, ...extra });
const rot = (arr, k) => arr.map((_, i) => arr[(i + k) % arr.length]);
const PPT = lesson => ({ level: 'starters', unit: 1, lesson: String(lesson) });

// ---------------------------------------------------------------- 12 con vật (L1, ôn lại ở L4)
const ANIMALS = [
  word('chicken', '/ˈtʃɪkɪn/', 'con gà', '🐔', '“Chicken” mở đầu bằng âm “ch” như tiếng gà con kêu “chíp chíp”. Con đọc chậm: chick – en.'),
  word('cat', '/kæt/', 'con mèo', '🐈', 'Âm /æ/ mở miệng rộng như khi con cười to. “Cat” ngắn gọn như cú nhảy của bạn mèo.'),
  word('dog', '/dɒɡ/', 'con chó', '🐕', '“Dog” tròn miệng ở âm “o”, cuối có âm /g/ nhẹ trong cổ họng — như bạn cún sủa “gâu”!'),
  word('bird', '/bɜːd/', 'con chim', '🐦', '“Bird” đọc như “bơ-đ”, môi hơi tròn. Con dang tay vẫy như cánh chim rồi nói “bird”.'),
  word('horse', '/hɔːs/', 'con ngựa', '🐴', '“Horse” bắt đầu bằng hơi thở “h” như bạn ngựa thở phì phì. Kéo dài “o” rồi kết thúc “s” nhẹ.'),
  word('sheep', '/ʃiːp/', 'con cừu', '🐑', '“Sheep”: “sh” như khi Mẹ suỵt, rồi kéo dài “iii”, khép môi “p”. Nhiều con cừu vẫn là “sheep” đó con!'),
  word('duck', '/dʌk/', 'con vịt', '🦆', '“Duck” ngắn và nhanh như tiếng vịt kêu “quạc”. Con nói “dắk”.'),
  word('cow', '/kaʊ/', 'con bò', '🐄', '“Cow” đọc gần như “cao” — bạn bò cao to kêu “moo”.'),
  word('fish', '/fɪʃ/', 'con cá', '🐟', '“Fish” cuối có “sh” như tiếng nước chảy. Con chu môi như cá bơi rồi nói “fish”.'),
  word('frog', '/frɒɡ/', 'con ếch', '🐸', '“Frog” giống “dog” nhưng đầu là “fr”. Con nhảy nhẹ như ếch rồi đọc f-r-o-g!'),
  word('mouse', '/maʊs/', 'con chuột', '🐭', '“Mouse” đọc như “mao-s”. Nhiều con chuột thì đổi hẳn thành “mice” — Mẹ dạy ở Bài 2.'),
  word('goat', '/ɡəʊt/', 'con dê', '🐐', '“Goat” vần với “boat” (con thuyền), chỉ đổi chữ đầu thành “g”. Bạn dê có chòm râu dài!'),
];
const ANIMAL_VI = Object.fromEntries(ANIMALS.map(w => [w.en, w.vi]));
const COLOURS = [
  { w: 'brown', vi: 'nâu' }, { w: 'green', vi: 'xanh lá' }, { w: 'white', vi: 'trắng' },
  { w: 'black', vi: 'đen' }, { w: 'yellow', vi: 'vàng' }, { w: 'grey', vi: 'xám' },
];
const COLOUR_VI = Object.fromEntries(COLOURS.map(c => [c.w, c.vi]));
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
const animalSlot = list => ({ slot: list.map(en => ({ w: en, vi: ANIMAL_VI[en] })) });

// ---------------------------------------------------------------- L1 Activity 1: Write the words (thiếu chữ cái đầu)
const miss = (en, gap, letters, answer, hint) => {
  const w = ANIMALS.find(x => x.en === en);
  return { type: 'choose', group: 'Activity 1 · Write the words', pic: w.emoji, show: gap, say: en, options: letters, answer,
    solvedShow: en, after: en, q: 'Con nhìn tranh, bấm loa nghe Mẹ đọc rồi chọn chữ cái còn thiếu ở đầu từ nhé!', hint,
    explain: `Từ đầy đủ là “${en}” — ${w.vi}.`,
    intro: 'Activity 1 trong file là “Write the words”: mỗi từ bị mất chữ cái đầu tiên.' };
};

// ---------------------------------------------------------------- L1 Game: Click on the speaker and guess
const sound = (options, say, answer, explain) => ({ type: 'listen', group: 'Game · Click on the speaker and guess', say, options, answer,
  q: 'Con bấm loa nghe tiếng kêu, rồi đoán xem đó là con vật nào nhé!', hint: 'Con nghe lại tiếng kêu thật kỹ, nhắm mắt tưởng tượng xem bạn nào kêu như vậy nhé.', explain,
  intro: 'Trò chơi cuối file: bấm loa nghe tiếng kêu và đoán con vật. Mẹ bắt chước tiếng kêu cho con nghe nhé!' });

// ---------------------------------------------------------------- L2: số nhiều
const PL = [
  ['plural', '/ˈplʊərəl/', 'số nhiều = nhiều hơn một', '🐇🐇', 'Plural nghĩa là “nhiều hơn một”. Một con thỏ là “rabbit”, hai con thỏ là “rabbits” — có thêm chữ “s” ở cuối.', 'plural. Plural means more than one.'],
  ['rabbit → rabbits', '/ˈræbɪts/', 'con thỏ → những con thỏ', '🐇', 'Quy tắc 1: thêm “s”. Rabbit + s = rabbits. Con đọc rõ âm “s” cuối nhé!', 'one rabbit, two rabbits'],
  ['dog → dogs', '/dɒɡz/', 'con chó → những con chó', '🐕', 'Dog + s = dogs. Chữ “s” sau âm “g” đọc nhẹ như /z/.', 'one dog, two dogs'],
  ['door → doors', '/dɔːz/', 'cửa → những cái cửa', '🚪', 'Door + s = doors. Nhà mình có mấy cái “doors” hả con?', 'one door, two doors'],
  ['pencil → pencils', '/ˈpensəlz/', 'bút chì → những cây bút chì', '✏️', 'Pencil + s = pencils. Hộp bút của con có nhiều “pencils” lắm!', 'one pencil, two pencils'],
  ['lamp → lamps', '/læmps/', 'đèn → những cái đèn', '💡', 'Lamp + s = lamps. Âm “ps” cuối bật nhẹ môi nhé con.', 'one lamp, two lamps'],
  ['pear → pears', '/peəz/', 'quả lê → những quả lê', '🍐', 'Pear + s = pears. Quả lê ngọt ngọt — nhiều quả là “pears”.', 'one pear, two pears'],
  ['desk → desks', '/desks/', 'bàn học → những cái bàn học', '🪑', 'Desk + s = desks. Âm cuối “sks” hơi khó, con đọc chậm: des-ks.', 'one desk, two desks'],
  ['book → books', '/bʊks/', 'quyển sách → những quyển sách', '📚', 'Book + s = books. Kệ sách của Bông có rất nhiều “books”!', 'one book, two books'],
  ['pen → pens', '/penz/', 'bút mực → những cây bút mực', '🖊️', 'Pen + s = pens. Âm “s” cuối đọc nhẹ như /z/.', 'one pen, two pens'],
  ['month → months', '/mʌnθs/', 'tháng → những tháng', '📅', 'Month + s = months. Một năm có 12 “months”. Con đặt lưỡi giữa răng ở âm “th” nhé.', 'one month, two months'],
  ['train → trains', '/treɪnz/', 'tàu hỏa → những đoàn tàu', '🚆', 'Train + s = trains. Tàu chạy “xình xịch” — nhiều tàu là “trains”.', 'one train, two trains'],
  ['box → boxes', '/ˈbɒksɪz/', 'cái hộp → những cái hộp', '📦', 'Quy tắc 2: từ tận cùng sh, ch, ss, s, x, z thì thêm “es”. Box + es = boxes, đọc thêm một tiếng “iz”.', 'one box, two boxes'],
  ['glass → glasses', '/ˈɡlɑːsɪz/', 'cái cốc → những cái cốc', '🥛', 'Glass tận cùng “ss” nên thêm “es”: glasses.', 'one glass, two glasses'],
  ['brush → brushes', '/ˈbrʌʃɪz/', 'bàn chải → những cái bàn chải', '🪥', 'Brush tận cùng “sh” nên thêm “es”: brushes.', 'one brush, two brushes'],
  ['dish → dishes', '/ˈdɪʃɪz/', 'cái đĩa → những cái đĩa', '🍽️', 'Dish tận cùng “sh” nên thêm “es”: dishes.', 'one dish, two dishes'],
  ['church → churches', '/ˈtʃɜːtʃɪz/', 'nhà thờ → những nhà thờ', '⛪', 'Church tận cùng “ch” nên thêm “es”: churches.', 'one church, two churches'],
  ['sheep → sheep', '/ʃiːp/', 'con cừu → những con cừu', '🐑', 'Quy tắc 3: vài từ giữ nguyên khi số nhiều. Một con hay mười con cừu đều là “sheep”!', 'one sheep, two sheep'],
  ['fish → fish', '/fɪʃ/', 'con cá → những con cá', '🐟', 'Fish cũng giữ nguyên: one fish, five fish.', 'one fish, two fish'],
  ['deer → deer', '/dɪə/', 'con nai → những con nai', '🦌', 'Deer giữ nguyên: one deer, two deer.', 'one deer, two deer'],
  ['aircraft → aircraft', '/ˈeəkrɑːft/', 'máy bay → những chiếc máy bay', '✈️', 'Aircraft giữ nguyên: one aircraft, two aircraft.', 'one aircraft, two aircraft'],
  ['species → species', '/ˈspiːʃiːz/', 'loài → các loài', '🦓🦒', 'Species nghĩa là “loài”, một loài hay nhiều loài đều là “species”.', 'one species, two species'],
  ['mouse → mice', '/maɪs/', 'con chuột → những con chuột', '🐭', 'Đặc biệt: một con chuột là “mouse”, nhiều con chuột là “mice” (đọc “mai-s”).', 'one mouse, six mice'],
].map(([en, ipa, vi, emoji, tip, say]) => ({ en, ipa, vi, emoji, tip, say, audio: null }));

const yn = (pic, show, yes, hint) => ({ type: 'choose', group: 'Activity 1 · Write Yes or No', pic, show, say: show, options: ['Yes', 'No'], answer: yes ? 0 : 1,
  q: 'Con nhìn tranh, đọc câu. Câu đúng với tranh thì chọn Yes, sai thì chọn No nhé!', hint, intro: 'Activity 1 trong file: Write Yes or No.' });
const colour = (say, show, options, answer, hint) => ({ type: 'listen', group: 'Activity 2 · Color and say', say, show, options, answer, after: say,
  q: 'Con bấm loa nghe Mẹ đọc, rồi chọn màu để tô cho đúng nhé!', hint, intro: 'Activity 2 trong file: Color and say — tô màu rồi nói.' });
const look = (pic, show, w, extra, hint) => ({ type: 'spell', group: 'Activity 3 · Look and write', pic, show, word: w, extra, say: show.replace('____', w), after: show.replace('____', w),
  q: 'Con đếm xem có mấy con, rồi chạm chữ cái để viết tên con vật nhé!', hint, intro: 'Activity 3 trong file: Look and write — nhìn tranh và viết.' });
const aan = (k, emoji, art, w, pl, wrongPl, hint) => {
  const other = art === 'a' ? 'an' : 'a';
  const opts = rot([`${art} ${w} – ${pl}`, `${other} ${w} – ${pl}`, `${art} ${w} – ${wrongPl}`], k % 3);
  return { type: 'choose', group: 'Activity 4 · a / an + số nhiều', pic: emoji, show: `___ ${w} → two ___`, say: `${art} ${w}, two ${pl}`, options: opts, answer: opts.indexOf(`${art} ${w} – ${pl}`),
    q: 'Con chọn “a” hay “an”, và cách viết khi có nhiều con nhé!', hint, after: `${art} ${w}, two ${pl}`, intro: 'Phần cuối file: viết a/an và số nhiều cho từng con vật.' };
};

// ---------------------------------------------------------------- L3: in · on · under · next to
const PREP_VI = { in: 'trong', on: 'trên', under: 'dưới', 'next to': 'bên cạnh', 'in front of': 'phía trước', behind: 'phía sau' };
const PLACE = { house: '🏠', chair: '🪑', box: '📦', bed: '🛏️', book: '📕', train: '🚂', bag: '👜', tree: '🌳', computer: '💻', dog: '🐕' };
const catSentence = (prep, place) => `The cat is ${prep} the ${place}.`;
const catChoose = (k, prep, place) => {
  const others = ['in', 'on', 'under'].filter(p => p !== prep).slice(0, 2);
  const opts = rot([catSentence(prep, place), catSentence(others[0], place), catSentence(others[1], place)], k % 3);
  return { type: 'choose', group: 'Game · Where is the cat?', scene: { a: '🐈', b: PLACE[place], prep, label: catSentence(prep, place) }, show: 'Where is the cat?', say: 'Where is the cat?', options: opts, answer: opts.indexOf(catSentence(prep, place)), after: catSentence(prep, place),
    q: 'Con nhìn xem bạn mèo đang ở đâu rồi chọn câu đúng nhé!', hint: `Con nhìn kỹ: bạn mèo ở ${PREP_VI[prep]} ${place === 'dog' ? 'bạn chó' : 'cái ' + place} đó — “${prep}”.`, intro: 'Trò chơi trong file: bạn mèo trốn ở đâu? Con tìm và nói câu nhé!' };
};
const catOrder = (prep, place) => ({ type: 'order', group: 'Game · Where is the cat?', scene: { a: '🐈', b: PLACE[place], prep, label: catSentence(prep, place) }, words: catSentence(prep, place).split(' '),
  vi: `Con mèo ở ${PREP_VI[prep]} ${{ chair: 'cái ghế', book: 'quyển sách', tree: 'cái cây' }[place] || place}.`, q: 'Con nhìn tranh rồi xếp các thẻ thành câu nhé!', hint: 'Câu bắt đầu bằng “The cat is”, rồi đến từ chỉ vị trí, rồi “the” và tên đồ vật.' });

// ---------------------------------------------------------------- L4: Where is Muffin?
const MUFFIN = (k, prep, place, b, opts, hint) => {
  const s = p => `Muffin is ${p} ${place}.`;
  const options = opts.map(s);
  return { type: 'choose', group: 'Where is Muffin?', scene: { a: '🐈', b, prep, label: s(prep) }, show: 'Where is Muffin?', say: 'Where is Muffin?', options, answer: opts.indexOf(prep), after: s(prep),
    q: 'Muffin là bạn mèo nghịch ngợm. Con nhìn tranh và chọn chỗ Muffin đang ở nhé!', hint, intro: 'Phần cuối file: Where is Muffin? — Muffin trốn ở đâu?' };
};

export const STARTERS_UNITS = [
  // =============================================================== Lesson 1 · WORDS
  {
    id: 'mom-starters-u1-l1', unit: 1, lesson: 1, emoji: '🐾', title_en: 'I love animals – Words', title_vi: 'Bài 1: 12 con vật & hỏi “Where’s the…?”',
    source: 'PPT “UNIT 1-L1-WORDS” · Starters Unit 1 I LOVE ANIMALS', ppt: PPT(1),
    warmup: {
      scene: ['🐔', '🐈', '🐕', '🐦', '🐴', '🐑'],
      mom: [
        'Bông ơi, hôm nay Mẹ với con mở bài “I love animals” — Con yêu các con vật!',
        'Mình học 12 con vật trong file bài giảng, mỗi lần một con thôi. Rồi con tập hỏi “Where’s the frog?” và “What color’s the horse?”.',
        'Cuối bài có bài tập ứng dụng giống hệt trong file: điền chữ cái còn thiếu, hỏi – chỉ – nói, và trò nghe tiếng kêu đoán con vật. Mẹ ngồi cạnh con suốt nhé!',
      ],
      goals: ['12 từ: chicken · cat · dog · bird · horse · sheep · duck · cow · fish · frog · mouse · goat', 'Mẫu câu: Where’s the …? → Here’s the … → It’s (màu).', 'Mẫu câu: What color’s the …? → It’s …', 'Bài tập ứng dụng: Write the words · Ask, point and say · Speaking · Click on the speaker and guess'],
    },
    words: ANIMALS,
    patterns: [
      {
        title: 'Where’s the …? – Here’s the … – It’s …',
        mom: 'Muốn tìm một con vật, con hỏi “Where’s the …?” (… ở đâu?). Người kia chỉ vào và nói “Here’s the …” (… đây nè!), rồi kể màu “It’s brown.”. Con chọn con vật ở dòng hỏi — dòng đáp tự đổi theo — rồi chọn màu nhé.',
        rows: [
          { role: 'ask', parts: ['Where’s the', animalSlot(['frog', 'dog', 'cat', 'duck', 'horse', 'cow', 'sheep', 'goat', 'chicken', 'bird', 'fish', 'mouse']), '?'] },
          { role: 'answer', parts: ['Here’s the', { same: 0 }, '.'] },
          { role: 'say', parts: ['It’s', { slot: COLOURS }, '.'] },
        ],
        vi: (w, f) => `${cap(w)} ở đâu? – ${cap(w)} đây nè! – Nó màu ${COLOUR_VI[f[2]] || '…'}.`,
        examples: [
          { en: 'Where’s the frog? Here’s the frog. It’s brown.', vi: 'Con ếch ở đâu? – Con ếch đây nè! – Nó màu nâu.', audio: null },
          { en: 'Where’s the duck? Here’s the duck. It’s yellow.', vi: 'Con vịt ở đâu? – Con vịt đây nè! – Nó màu vàng.', audio: null },
        ],
      },
      {
        title: 'What color’s the …? – It’s …',
        mom: 'Muốn hỏi màu của con vật, con nói “What color’s the …?” (… màu gì?). Trả lời: “It’s …” và nói tên màu.',
        rows: [
          { role: 'ask', parts: ['What color’s the', animalSlot(['horse', 'sheep', 'frog', 'cow', 'duck', 'mouse', 'cat', 'dog', 'bird', 'goat', 'fish', 'chicken']), '?'] },
          { role: 'answer', parts: ['It’s', { slot: COLOURS }, '.'] },
        ],
        vi: (w, f) => `${cap(w)} màu gì? – Nó màu ${COLOUR_VI[f[1]] || '…'}.`,
        examples: [
          { en: 'What color’s the horse? It’s brown.', vi: 'Con ngựa màu gì? – Nó màu nâu.', audio: null },
          { en: 'What color’s the sheep? It’s white.', vi: 'Con cừu màu gì? – Nó màu trắng.', audio: null },
        ],
      },
    ],
    practice: [
      miss('bird', '_ird', ['b', 'd', 'p'], 0, 'Bird bắt đầu bằng âm /b/ — hai môi mím lại rồi bật ra.'),
      miss('sheep', '_heep', ['c', 's', 'f'], 1, 'Sheep đọc /ʃiːp/ — chữ đầu là “s”, ghép với “h” thành “sh”.'),
      miss('chicken', '_icken', ['sh', 'th', 'ch'], 2, 'Chicken mở đầu bằng âm “ch” như tiếng chíp chíp.'),
      miss('cow', '_ow', ['c', 'h', 'n'], 0, 'Cow đọc /kaʊ/ — âm /k/ viết bằng chữ “c”.'),
      miss('horse', '_orse', ['m', 'h', 'n'], 1, 'Horse bắt đầu bằng hơi thở /h/.'),
      miss('mouse', '_ouse', ['h', 'n', 'm'], 2, 'Mouse bắt đầu bằng âm /m/ — mím môi “mmm”.'),
      miss('frog', '_rog', ['f', 'p', 't'], 0, 'Frog bắt đầu bằng âm /f/ — răng trên chạm môi dưới.'),
      miss('fish', '_ish', ['d', 'f', 'w'], 1, 'Fish cũng bắt đầu bằng âm /f/ như frog đó con.'),
      miss('dog', '_og', ['b', 'f', 'd'], 2, 'Dog bắt đầu bằng âm /d/ — đầu lưỡi chạm lợi trên.'),
      miss('goat', '_oat', ['g', 'b', 'c'], 0, 'Goat bắt đầu bằng âm /g/; “boat” mới là con thuyền nhé.'),
      miss('duck', '_uck', ['l', 'd', 't'], 1, 'Duck bắt đầu bằng âm /d/ giống dog.'),
      { type: 'listen', group: 'Activity 2 · Ask, point and say', say: 'Where’s the cat?', options: ['Here’s the cat.', 'Here’s the dog.', 'It’s a fish.'], answer: 0, after: 'Here’s the cat.',
        q: 'Mẹ hỏi, con chọn câu trả lời và chỉ vào bạn đó nhé!', hint: 'Mẹ hỏi bạn mèo (cat) ở đâu, nên con trả lời “Here’s the cat.”', intro: 'Activity 2 trong file: Ask, point and say — hỏi, chỉ và nói.' },
      { type: 'pick', group: 'Activity 2 · Ask, point and say', say: 'Where’s the horse?', options: ['cow', 'horse', 'goat', 'sheep'], answer: 'horse', q: 'Nghe Mẹ hỏi rồi chạm vào đúng con vật nhé!', hint: 'Horse /hɔːs/ là bạn ngựa chạy lộc cộc đó con.' },
      { type: 'order', group: 'Activity 2 · Ask, point and say', words: ['Where’s', 'the', 'frog?'], vi: 'Con ếch ở đâu?', hint: 'Câu hỏi bắt đầu bằng “Where’s”, rồi “the”, cuối cùng là con vật.' },
      { type: 'order', group: 'Activity 2 · Ask, point and say', words: ['Here’s', 'the', 'frog.'], vi: 'Con ếch đây nè!', hint: 'Câu trả lời bắt đầu bằng “Here’s”, rồi “the frog.”' },
      { type: 'choose', group: 'Activity 3 · Speaking', pic: '🐸', show: 'What color’s the frog?', say: 'What color’s the frog?', options: ['It’s green.', 'It’s a frog.', 'Here’s green.'], answer: 0, after: 'It’s green.',
        q: 'Mẹ hỏi màu của bạn ếch, con trả lời nhé!', hint: 'Hỏi màu thì trả lời “It’s” + tên màu. Bạn ếch màu xanh lá — green.', intro: 'Activity 3 trong file: Speaking — “Where’s the …? Here’s the … / What color’s the …? It’s …”' },
      { type: 'choose', group: 'Activity 3 · Speaking', pic: '🐑', show: 'What color’s the sheep?', say: 'What color’s the sheep?', options: ['It’s pink.', 'It’s white.', 'It’s blue.'], answer: 1, after: 'It’s white.', q: 'Bạn cừu màu gì con?', hint: 'Lông cừu trắng như bông — white.' },
      { type: 'choose', group: 'Activity 3 · Speaking', pic: '🐦', show: 'Where’s the bird?', say: 'Where’s the bird?', options: ['It’s brown.', 'Here’s the bird.', 'Here’s the duck.'], answer: 1, after: 'Here’s the bird.', q: 'Mẹ hỏi bạn chim ở đâu, con chỉ vào và trả lời nhé!', hint: '“Where’s the bird?” trả lời “Here’s the bird.”' },
      { type: 'order', group: 'Activity 3 · Speaking', words: ['What', 'color’s', 'the', 'horse?'], vi: 'Con ngựa màu gì?', hint: 'Bắt đầu bằng “What color’s”, rồi “the horse?”' },
      sound(['a goat', 'a cow', 'a duck'], 'Moo! Moo!', 1, '“Moo” là tiếng bò kêu — a cow!'),
      sound(['a sheep', 'a goat', 'a duck'], 'Baa! Baa!', 0, '“Baa” là tiếng cừu kêu — a sheep!'),
      sound(['a horse', 'a goat', 'a donkey'], 'Neigh! Neigh!', 0, '“Neigh” là tiếng ngựa hí — a horse!'),
      sound(['a rooster', 'a duck', 'a hen'], 'Cock-a-doodle-doo!', 0, '“Cock-a-doodle-doo” là gà trống gáy — a rooster!'),
      sound(['a pig', 'a duck', 'a hen'], 'Quack! Quack!', 1, '“Quack” là tiếng vịt kêu — a duck!'),
      sound(['a duck', 'a turkey', 'a hen'], 'Gobble, gobble!', 1, '“Gobble gobble” là tiếng gà tây — a turkey!'),
      sound(['a goat', 'a rabbit', 'a hen'], 'Cluck, cluck!', 2, '“Cluck cluck” là gà mái cục tác — a hen!'),
      sound(['a hen', 'a rooster', 'a chick'], 'Cheep, cheep!', 2, '“Cheep cheep” là gà con kêu chíp chíp — a chick!'),
    ],
    summary: { badge: '🐾 Huy hiệu Bạn của 12 con vật', mom: 'Mẹ tự hào về con quá! Bông đã nhớ 12 con vật, biết hỏi “Where’s the …?”, “What color’s the …?” và làm hết bài tập trong file. Tối nay con chỉ vào thú bông, hỏi Mẹ “Where’s the dog?” nhé!' },
  },

  // =============================================================== Lesson 2 · READING & WRITING
  {
    id: 'mom-starters-u1-l2', unit: 1, lesson: 2, emoji: '🔢', title_en: 'I love animals – Reading & Writing', title_vi: 'Bài 2: Số nhiều (plural) – thêm s, es',
    source: 'PPT “UNIT 1-L2-READING & WRITING” · Starters Unit 1 I LOVE ANIMALS', ppt: PPT(2),
    warmup: {
      scene: ['🐇', '🐇', '📦', '📦', '🐑', '🐭'],
      mom: [
        'Bông ơi, Bài 2 trong file là “Reading & Writing”. Hôm nay Mẹ kể con nghe một bí mật của tiếng Anh!',
        'Khi có nhiều hơn một thứ — gọi là “plural” — mình thường thêm “s”: one rabbit, two rabbits. Từ tận cùng sh, ch, ss, s, x, z thì thêm “es”. Còn vài từ giữ nguyên như sheep, fish.',
        'Rồi con làm các bài trong file: Write Yes or No, Color and say, Look and write và a/an + số nhiều. Từng câu một thôi, Mẹ giúp con nhé!',
      ],
      goals: ['Plural = more than one', 'Thêm s: rabbits, dogs, doors, pencils, lamps, pears, desks, books, pens, months, trains', 'Thêm es: boxes, glasses, brushes, dishes, churches', 'Giữ nguyên: sheep, fish, deer, aircraft, species · đặc biệt: mouse → mice', 'Bài tập ứng dụng: Yes/No · Color and say · Look and write · a/an + số nhiều'],
    },
    words: PL,
    patterns: [
      {
        title: 'Thêm “s” khi nhiều hơn một',
        mom: 'Hai con trở lên là “plural”. Phần tím giữ nguyên, con chọn từ đã thêm “s” cho ô màu cam nhé. Thử chọn từ không có “s” xem Mẹ nói gì!',
        rows: [{ role: 'say', parts: ['I can see two', { slot: [{ w: 'rabbits', vi: 'con thỏ' }, { w: 'dogs', vi: 'con chó' }, { w: 'books', vi: 'quyển sách' }, { w: 'pencils', vi: 'cây bút chì' }, { w: 'rabbit', ok: false, why: 'Hai con thỏ là nhiều hơn một, nên phải thêm “s”: rabbits!' }] }, '.'] }],
        vi: w => `Con nhìn thấy hai ${w}.`,
        examples: [{ en: 'I can see two rabbits.', vi: 'Con nhìn thấy hai con thỏ.', audio: null }, { en: 'one pen, two pens', vi: 'một cây bút, hai cây bút', audio: null }],
      },
      {
        title: 'Thêm “es” (sau sh, ch, ss, s, x, z)',
        mom: 'Từ tận cùng bằng sh, ch, ss, s, x, z thì thêm “es” và đọc thêm một tiếng “iz”: box → boxes.',
        rows: [{ role: 'say', parts: ['There are three', { slot: [{ w: 'boxes', vi: 'cái hộp' }, { w: 'glasses', vi: 'cái cốc' }, { w: 'brushes', vi: 'bàn chải' }, { w: 'dishes', vi: 'cái đĩa' }, { w: 'churches', vi: 'nhà thờ' }, { w: 'boxs', ok: false, why: 'Box tận cùng bằng “x” nên phải thêm “es”: boxes!' }] }, '.'] }],
        vi: w => `Có ba ${w}.`,
        examples: [{ en: 'There are three boxes.', vi: 'Có ba cái hộp.', audio: null }, { en: 'one dish, two dishes', vi: 'một cái đĩa, hai cái đĩa', audio: null }],
      },
      {
        title: 'Từ giữ nguyên: sheep, fish, deer…',
        mom: 'Có vài từ “lười” không đổi: sheep, fish, deer, aircraft, species. Nhiều con vẫn viết y như một con!',
        rows: [{ role: 'say', parts: ['I can see five', { slot: [{ w: 'fish', vi: 'con cá' }, { w: 'sheep', vi: 'con cừu' }, { w: 'deer', vi: 'con nai' }, { w: 'fishes', ok: false, why: 'Fish giữ nguyên khi số nhiều con nhé: five fish!' }, { w: 'sheeps', ok: false, why: 'Sheep không thêm “s” đâu con: five sheep!' }] }, '.'] }],
        vi: w => `Con nhìn thấy năm ${w}.`,
        examples: [{ en: 'I can see five fish.', vi: 'Con nhìn thấy năm con cá.', audio: null }, { en: 'two sheep', vi: 'hai con cừu', audio: null }],
      },
      {
        title: 'Đặc biệt: one mouse – six mice',
        mom: 'Bạn chuột đặc biệt nhất: một con là “mouse”, nhiều con đổi hẳn thành “mice”.',
        rows: [{ role: 'say', parts: ['One mouse, six', { slot: [{ w: 'mice', vi: 'con chuột' }, { w: 'mouses', ok: false, why: 'Không có “mouses” đâu con, nhiều con chuột là “mice”!' }] }, '.'] }],
        vi: () => 'Một con chuột, sáu con chuột.',
        examples: [{ en: 'One mouse, six mice.', vi: 'Một con chuột, sáu con chuột.', audio: null }],
      },
      {
        title: 'a hay an?',
        mom: 'Trước tên một con vật, con dùng “a”. Nếu tên bắt đầu bằng âm a, e, i, o, u (như ostrich) thì dùng “an”.',
        rows: [
          { role: 'say', parts: ['This is', { slot: [{ w: 'an', vi: 'an' }, { w: 'a', ok: false, why: '“Ostrich” bắt đầu bằng âm “o” nên dùng “an” nhé!' }] }, 'ostrich', '.'] },
          { role: 'say', parts: ['This is', { slot: [{ w: 'a', vi: 'a' }, { w: 'an', ok: false, why: '“Panda” bắt đầu bằng âm “p” nên dùng “a” nhé!' }] }, 'panda', '.'] },
        ],
        vi: () => 'Đây là một con đà điểu. – Đây là một con gấu trúc.',
        examples: [{ en: 'This is an ostrich. This is a panda.', vi: 'Đây là một con đà điểu. Đây là một con gấu trúc.', audio: null }],
      },
    ],
    practice: [
      yn('🐴', 'This is a horse.', true, 'Con nhìn tranh: đây là bạn ngựa — horse. Câu đúng thì chọn Yes.'),
      yn('🐄', 'This is a goat.', false, 'Tranh là bạn bò (cow), không phải dê (goat), nên chọn No.'),
      yn('🐑🐑', 'There are two sheep.', true, 'Có hai bạn cừu, và nhiều con cừu vẫn là “sheep” — đúng rồi!'),
      yn('🐟🐟🐟', 'There are two fish.', false, 'Con đếm lại nhé: 1, 2, 3 — có ba con cá, không phải hai.'),
      yn('🐭🐭🐭🐭🐭🐭', 'I can see six mice.', true, 'Con đếm được sáu con chuột — six mice. Câu đúng!'),
      colour('The duck is yellow.', 'The duck is ___.', ['yellow 🟡', 'brown 🟤', 'blue 🔵'], 0, 'Con nghe từ cuối câu: “yellow” — màu vàng.'),
      colour('The frog is green.', 'The frog is ___.', ['red 🔴', 'green 🟢', 'pink 🩷'], 1, 'Con nghe kỹ: “green” — màu xanh lá.'),
      colour('The cows are black and white.', 'The cows are ___.', ['orange 🟠', 'purple 🟣', 'black and white ⚫⚪'], 2, 'Mẹ đọc “black and white” — đen và trắng.'),
      colour('The two horses are brown.', 'The two horses are ___.', ['brown 🟤', 'grey ⚪', 'green 🟢'], 0, 'Con nghe từ cuối: “brown” — màu nâu.'),
      look('🐑🐑', 'two ____', 'sheep', ['s', 'z'], 'Nhiều con cừu vẫn viết “sheep”: s-h-e-e-p.'),
      look('🐭', 'one ____', 'mouse', ['i'], 'Một con chuột: m-o-u-s-e.'),
      look('🐭🐭🐭🐭🐭🐭', 'six ____', 'mice', ['o', 'u'], 'Nhiều con chuột là “mice”: m-i-c-e.'),
      look('🦆', 'one ____', 'duck', ['s'], 'Một con vịt: d-u-c-k.'),
      look('🦆🦆🦆🦆', 'four ____', 'ducks', ['e'], 'Bốn con vịt thì thêm “s”: d-u-c-k-s.'),
      look('🐟', 'one ____', 'fish', ['e'], 'Một con cá: f-i-s-h.'),
      look('🐟🐟🐟🐟🐟', 'five ____', 'fish', ['e', 's'], 'Nhiều con cá vẫn là “fish”: f-i-s-h, không thêm gì cả!'),
      aan(0, '🐼', 'a', 'panda', 'pandas', 'pandaes', 'Panda bắt đầu bằng “p” nên dùng “a”; nhiều con thì thêm “s”: pandas.'),
      aan(1, '🦟', 'a', 'mosquito', 'mosquitoes', 'mosquitos', 'Mosquito tận cùng “o” nên thêm “es”: mosquitoes.'),
      aan(2, '🐢', 'a', 'tortoise', 'tortoises', 'tortoise', 'Tortoise thêm “s”: tortoises.'),
      aan(3, '🐒', 'a', 'monkey', 'monkeys', 'monkies', 'Monkey có “e” trước “y” nên chỉ thêm “s”: monkeys.'),
      aan(4, '🦛', 'a', 'hippo', 'hippos', 'hippoes', 'Hippo chỉ thêm “s”: hippos.'),
      aan(5, '🐻', 'a', 'bear', 'bears', 'beares', 'Bear thêm “s”: bears.'),
      aan(6, '🫏', 'a', 'donkey', 'donkeys', 'donkies', 'Donkey có “e” trước “y” nên chỉ thêm “s”: donkeys.'),
      aan(7, '🐑', 'a', 'sheep', 'sheep', 'sheeps', 'Sheep giữ nguyên: two sheep.'),
      aan(8, '🐍', 'a', 'snake', 'snakes', 'snakees', 'Snake thêm “s”: snakes.'),
      aan(9, '🐭', 'a', 'mouse', 'mice', 'mouses', 'Mouse đổi thành “mice”.'),
      aan(10, '🦓', 'a', 'zebra', 'zebras', 'zebraes', 'Zebra thêm “s”: zebras.'),
      aan(11, '🪰', 'a', 'fly', 'flies', 'flys', 'Fly: đổi “y” thành “ies” → flies.'),
      aan(12, '🪶', 'an', 'ostrich', 'ostriches', 'ostrichs', 'Ostrich bắt đầu bằng âm “o” nên dùng “an”; tận cùng “ch” thì thêm “es”: ostriches.'),
      aan(13, '🦋', 'a', 'butterfly', 'butterflies', 'butterflys', 'Butterfly: đổi “y” thành “ies” → butterflies.'),
      aan(14, '🦩', 'a', 'flamingo', 'flamingos', 'flamingoss', 'Flamingo thêm “s”: flamingos.'),
      aan(15, '🦒', 'a', 'giraffe', 'giraffes', 'giraffees', 'Giraffe thêm “s”: giraffes.'),
      aan(16, '🐴', 'a', 'horse', 'horses', 'horse', 'Horse thêm “s”: horses (đọc “hor-siz”).'),
      aan(17, '🐺', 'a', 'wolf', 'wolves', 'wolfs', 'Wolf đổi “f” thành “ves”: wolves.'),
    ],
    summary: { badge: '🔢 Huy hiệu Bậc thầy số nhiều', mom: 'Con yêu giỏi quá! Bông đã biết “plural”: thêm s, thêm es, những từ giữ nguyên như sheep, fish, và one mouse – six mice. Mai đi chợ con đếm cùng Mẹ: “two pears, three boxes” nhé!' },
  },

  // =============================================================== Lesson 3 · STORY & WRITING
  {
    id: 'mom-starters-u1-l3', unit: 1, lesson: 3, emoji: '📦', title_en: 'I love animals – Story & Writing', title_vi: 'Bài 3: in · on · under · next to',
    source: 'PPT “UNIT 1-L3-STORY & WRITING” · Starters Unit 1 I LOVE ANIMALS', ppt: PPT(3),
    warmup: {
      scene: ['🦝', '📦', '🛏️', '🌳', '⛵', '🐐'],
      mom: [
        'Bông ơi, Bài 3 trong file là “Story & Writing”. Bạn gấu mèo (racoon) hay trốn lắm — lúc thì ở trong hộp, lúc ở dưới giường!',
        'Mình học 4 từ chỉ vị trí: in (trong), on (trên), under (dưới), next to (bên cạnh), và 4 từ nghe – nói: boat, cat, goat, tree.',
        'Bài tập ứng dụng có “Where is the racoon?”, “Listen and say” và trò chơi tìm bạn mèo trốn ở đâu. Mình cùng đi tìm nhé!',
      ],
      goals: ['Vị trí: in · on · under · next to', 'Listen and say: boat · cat · goat · tree', 'Mẫu câu: Where is the racoon? – It’s in the box.', 'Mẫu câu: The cat is in / on / under the …', 'Bài tập ứng dụng: Where is the racoon? · Listen and say · Game: Where is the cat?'],
    },
    words: [
      { en: 'in', ipa: '/ɪn/', vi: 'ở trong', emoji: '📥', scene: { a: '🦝', b: '📦', prep: 'in', label: 'The racoon is in the box.' }, audio: au('in'), say: 'in. The racoon is in the box.', tip: '“In” là ở bên trong. Con chụm tay thành cái hộp, cho ngón tay vào giữa và nói “in”!' },
      { en: 'on', ipa: '/ɒn/', vi: 'ở trên', emoji: '🔝', scene: { a: '🦝', b: '📦', prep: 'on', label: 'The racoon is on the box.' }, audio: au('on'), say: 'on. The racoon is on the box.', tip: '“On” là ở trên, chạm vào mặt trên. Con đặt bàn tay lên đầu và nói “on”!' },
      { en: 'under', ipa: '/ˈʌndə/', vi: 'ở dưới', emoji: '⬇️', scene: { a: '🦝', b: '🛏️', prep: 'under', label: 'The racoon is under the bed.' }, audio: au('under'), say: 'under. The racoon is under the bed.', tip: '“Under” là ở bên dưới. Con chui tay xuống dưới gầm bàn và nói “un-der”!' },
      { en: 'next to', ipa: '/ˈnekst tə/', vi: 'bên cạnh', emoji: '↔️', scene: { a: '🦝', b: '🌳', prep: 'next to', label: 'The racoon is next to the tree.' }, audio: null, say: 'next to. The racoon is next to the tree.', tip: '“Next to” là đứng sát bên cạnh. Con đứng cạnh Mẹ và nói “next to Mẹ”!' },
      word('boat', '/bəʊt/', 'con thuyền', '⛵', '“Boat” vần với “goat” — cùng âm “oa” đọc /əʊ/. Con làm động tác chèo thuyền nhé!'),
      word('cat', '/kæt/', 'con mèo', '🐈', '“Cat” — âm /æ/ mở miệng rộng. Con nghe kỹ để không nhầm với “goat” nhé.'),
      word('goat', '/ɡəʊt/', 'con dê', '🐐', '“Goat” vần với “boat”: g-oat, b-oat!'),
      word('tree', '/triː/', 'cái cây', '🌳', '“Tree” kéo dài âm “iii” như khi con cười. Con giơ hai tay lên cao như cái cây!'),
    ],
    patterns: [
      {
        title: 'Where is the racoon? – It’s … the box.',
        mom: 'Muốn hỏi bạn gấu mèo ở đâu, con hỏi “Where is the racoon?”. Trả lời “It’s …” rồi từ chỉ vị trí và chỗ bạn ấy trốn.',
        rows: [
          { role: 'ask', parts: ['Where is the racoon', '?'] },
          { role: 'answer', parts: ['It’s', { slot: [{ w: 'in', vi: 'trong' }, { w: 'on', vi: 'trên' }, { w: 'under', vi: 'dưới' }, { w: 'next to', vi: 'bên cạnh' }] }, 'the box', '.'] },
        ],
        vi: w => `Con gấu mèo ở đâu? – Nó ở ${w} cái hộp.`,
        examples: [{ en: 'Where is the racoon? It’s in the box.', vi: 'Con gấu mèo ở đâu? – Nó ở trong cái hộp.', audio: null }, { en: 'Where is the racoon? It’s next to the box.', vi: 'Con gấu mèo ở đâu? – Nó ở bên cạnh cái hộp.', audio: null }],
      },
      {
        title: 'The cat is in the …',
        mom: 'Trong trò chơi của file, bạn mèo trốn khắp nơi. “In the …” là ở trong. Con chọn chỗ bạn mèo đang ở trong nhé.',
        rows: [{ role: 'say', parts: ['The cat is in the', { slot: [{ w: 'house', vi: 'ngôi nhà' }, { w: 'box', vi: 'cái hộp' }, { w: 'bag', vi: 'cái túi' }, { w: 'tree', vi: 'cái cây' }] }, '.'] }],
        vi: w => `Con mèo ở trong ${w}.`,
        examples: ['house', 'box', 'bag', 'tree'].map(p => ({ en: catSentence('in', p), vi: `Con mèo ở trong ${{ house: 'ngôi nhà', box: 'cái hộp', bag: 'cái túi', tree: 'cái cây' }[p]}.`, audio: null })),
      },
      {
        title: 'The cat is on the …',
        mom: '“On the …” là ở trên, chạm vào mặt trên của đồ vật.',
        rows: [{ role: 'say', parts: ['The cat is on the', { slot: [{ w: 'chair', vi: 'cái ghế' }, { w: 'book', vi: 'quyển sách' }, { w: 'train', vi: 'tàu hỏa' }, { w: 'computer', vi: 'máy tính' }] }, '.'] }],
        vi: w => `Con mèo ở trên ${w}.`,
        examples: ['chair', 'book', 'train', 'computer'].map(p => ({ en: catSentence('on', p), vi: `Con mèo ở trên ${{ chair: 'cái ghế', book: 'quyển sách', train: 'tàu hỏa', computer: 'máy tính' }[p]}.`, audio: null })),
      },
      {
        title: 'The cat is under the …',
        mom: '“Under the …” là ở bên dưới. Bạn mèo nghịch còn chui xuống dưới bạn chó nữa đó!',
        rows: [{ role: 'say', parts: ['The cat is under the', { slot: [{ w: 'bed', vi: 'cái giường' }, { w: 'dog', vi: 'bạn chó' }] }, '.'] }],
        vi: w => `Con mèo ở dưới ${w}.`,
        examples: [{ en: catSentence('under', 'bed'), vi: 'Con mèo ở dưới gầm giường.', audio: null }, { en: catSentence('under', 'dog'), vi: 'Con mèo ở dưới bạn chó.', audio: null }],
      },
    ],
    practice: [
      ...[['in', '📦', 'box', 0], ['on', '📦', 'box', 1], ['under', '🛏️', 'bed', 2], ['next to', '🌳', 'tree', 1]].map(([prep, b, place, k]) => {
        const s = p => `It’s ${p} the ${place}.`;
        const base = prep === 'next to' ? ['next to', 'in', 'under'] : prep === 'under' ? ['under', 'on', 'next to'] : ['in', 'on', 'under'].filter(p => p === prep).concat(['in', 'on', 'under'].filter(p => p !== prep));
        const opts = rot(base.map(s), k);
        return { type: 'choose', group: 'Activity 1 · Where is the racoon?', scene: { a: '🦝', b, prep, label: `The racoon is ${prep} the ${place}.` }, show: 'Where is the racoon?', say: 'Where is the racoon?', options: opts, answer: opts.indexOf(s(prep)), after: s(prep),
          q: 'Con nhìn xem bạn gấu mèo đang trốn ở đâu rồi chọn câu đúng nhé!', hint: `Bạn gấu mèo ở ${PREP_VI[prep]} — tiếng Anh là “${prep}”.`, intro: 'Activity 1 trong file: Where is the racoon?' };
      }),
      ...['boat', 'cat', 'goat', 'tree'].map((w, i) => ({ type: 'pick', group: 'Activity 2 · Listen and say', say: w, audio: au(w), options: rot(['boat', 'cat', 'goat', 'tree'], i + 1), answer: w,
        q: 'Con nghe Mẹ đọc, chạm vào tranh đúng, rồi đọc to theo Mẹ nhé!', hint: { boat: 'Boat là con thuyền — vần với goat nhưng bắt đầu bằng “b”.', cat: 'Cat là bạn mèo — âm /æ/ ngắn.', goat: 'Goat là bạn dê — bắt đầu bằng “g”.', tree: 'Tree là cái cây — kéo dài âm “iii”.' }[w],
        intro: 'Activity 2 trong file: Listen and say — nghe và nói.' })),
      catChoose(0, 'in', 'house'),
      catOrder('on', 'chair'),
      catChoose(1, 'in', 'box'),
      catChoose(2, 'under', 'bed'),
      catOrder('on', 'book'),
      catChoose(0, 'on', 'train'),
      catChoose(1, 'in', 'bag'),
      catOrder('in', 'tree'),
      catChoose(2, 'on', 'computer'),
      catChoose(0, 'under', 'dog'),
    ],
    summary: { badge: '📦 Huy hiệu Thám tử tìm đồ', mom: 'Bông giỏi quá! Con đã biết in, on, under, next to và tìm được bạn mèo ở khắp nơi. Tối nay con giấu thú bông, rồi nói cho Mẹ biết “The cat is under the bed!” nhé!' },
  },

  // =============================================================== Lesson 4 · LANGUAGE PRACTICE
  {
    id: 'mom-starters-u1-l4', unit: 1, lesson: 4, emoji: '🎧', title_en: 'I love animals – Language Practice', title_vi: 'Bài 4: Ôn tập & luyện đề Starters',
    source: 'PPT “UNIT 1-L4-LANGUAGE PRACTICE” · Starters Unit 1 I LOVE ANIMALS', ppt: PPT(4),
    warmup: {
      scene: ['🐈', '🛏️', '🎧', '✔️', '🐄', '🐦'],
      mom: [
        'Bông ơi, đây là Bài 4 — bài ôn tập “Language Practice” trong file. Mình ôn lại 12 con vật đã học nhé!',
        'Sau đó con làm giống đề thi Starters thật: khoanh con vật, nghe và tô màu, tick ✓ hay ✗, đoán tiếng kêu.',
        'Cuối cùng là bạn mèo Muffin nghịch ngợm trốn khắp nhà — con giúp Mẹ tìm Muffin nhé!',
      ],
      goals: ['Ôn 12 từ: chicken · cat · dog · bird · horse · sheep · duck · cow · fish · frog · mouse · goat', 'Mẫu câu: Where is Muffin? – Muffin is on / next to / under …', 'Mẫu câu: in front of · behind', 'Bài tập ứng dụng: Circle the animals · Read and colour · Starters test ✓/✗ · What sound? · Where is Muffin?'],
    },
    words: ANIMALS,
    patterns: [
      {
        title: 'Where is Muffin? – Muffin is … her bed.',
        mom: 'Muffin là một bạn mèo. Con hỏi “Where is Muffin?” và trả lời “Muffin is …” cùng từ chỉ vị trí.',
        rows: [
          { role: 'ask', parts: ['Where is Muffin', '?'] },
          { role: 'answer', parts: ['Muffin is', { slot: [{ w: 'on', vi: 'trên' }, { w: 'next to', vi: 'bên cạnh' }, { w: 'under', vi: 'dưới' }] }, 'her bed', '.'] },
        ],
        vi: w => `Muffin ở đâu? – Muffin ở ${w} giường của bạn ấy.`,
        examples: [{ en: 'Where is Muffin? Muffin is on her bed.', vi: 'Muffin ở đâu? – Muffin ở trên giường của bạn ấy.', audio: null }],
      },
      {
        title: 'in front of · behind',
        mom: 'Hai từ mới trong bài: “in front of” là ở phía trước, “behind” là ở phía sau. Harold là bạn của Muffin.',
        rows: [{ role: 'say', parts: ['Muffin is', { slot: [{ w: 'in front of', vi: 'phía trước' }, { w: 'behind', vi: 'phía sau' }, { w: 'next to', vi: 'bên cạnh' }] }, 'Harold', '.'] }],
        vi: w => `Muffin ở ${w} Harold.`,
        examples: [{ en: 'Muffin is behind Harold.', vi: 'Muffin ở phía sau Harold.', audio: null }, { en: 'Muffin is in front of the bowl.', vi: 'Muffin ở phía trước cái bát.', audio: null }],
      },
    ],
    practice: [
      ...[['goat', 0], ['chicken', 1], ['mouse', 2], ['bird', 3]].map(([w, k]) => {
        const opts = rot([w, ...{ goat: ['sheep', 'cow', 'horse'], chicken: ['duck', 'bird', 'frog'], mouse: ['cat', 'fish', 'dog'], bird: ['chicken', 'duck', 'fish'] }[w]], k);
        return { type: 'pick', group: 'Ôn 12 từ · Listen and point', say: w, audio: au(w), options: opts, answer: w, q: 'Con nghe Mẹ đọc rồi chạm vào đúng con vật nhé!', hint: ANIMALS.find(x => x.en === w).tip, intro: 'Mở đầu file: ôn lại 12 con vật.' };
      }),
      ...[['goat', ['book', 'goat', 'chair']], ['fish', ['fish', 'pen', 'train']], ['duck', ['desk', 'lamp', 'duck']]].map(([w, opts]) => ({ type: 'choose', group: 'Circle the animals', show: 'Which one is an animal?', say: 'Which one is an animal?', options: opts, answer: opts.indexOf(w), after: w,
        q: 'Trong ba từ này, từ nào là con vật? Con khoanh (chọn) nhé!', hint: 'Book, chair, pen, train, desk, lamp là đồ vật. Con tìm tên con vật đã học nhé.', intro: 'Bài trong file: Circle the animals — khoanh tròn con vật.' })),
      colour('Colour the fish blue.', '🐟 Colour the fish …', ['blue 🔵', 'red 🔴', 'yellow 🟡'], 0, 'Mẹ đọc “blue” — màu xanh dương.'),
      colour('Colour the bird red.', '🐦 Colour the bird …', ['green 🟢', 'red 🔴', 'black ⚫'], 1, 'Con nghe từ cuối: “red” — màu đỏ.'),
      colour('Colour the chicken orange.', '🐔 Colour the chicken …', ['pink 🩷', 'grey ⚪', 'orange 🟠'], 2, 'Mẹ đọc “orange” — màu cam.'),
      ...[['🐐', 'This is a goat.', true], ['🐔', 'This is a duck.', false], ['🐈 🛏️', 'The cat is under the bed.', false], ['🐸🐸', 'There are two frogs.', true]].map(([pic, text, ok]) => ({ type: 'choose', group: 'Starters test · Look and tick ✓ or ✗', pic, show: text, say: text, options: ['✓ Yes', '✗ No'], answer: ok ? 0 : 1,
        q: 'Giống đề Starters: câu đúng với tranh thì tick ✓, sai thì đánh ✗ nhé!', hint: ok ? 'Con nhìn lại tranh — câu này đúng đó!' : 'Con nhìn kỹ tranh, câu này có chỗ chưa đúng đâu.', intro: 'Bài luyện đề Starters trong file: nhìn tranh, tick ✓ hoặc ✗.' })).map((x, i) => (i === 2 ? { ...x, pic: null, scene: { a: '🐈', b: '🛏️', prep: 'on', label: 'The cat is on the bed.' } } : x)),
      ...[['Woof! Woof!', 'dog', ['cat', 'dog', 'cow', 'duck']], ['Meow! Meow!', 'cat', ['cat', 'frog', 'bird', 'dog']], ['Ribbit! Ribbit!', 'frog', ['duck', 'horse', 'frog', 'sheep']], ['Tweet! Tweet!', 'bird', ['chicken', 'goat', 'mouse', 'bird']]].map(([say, w, options]) => ({ type: 'pick', group: 'Game · What sound? Whose sound?', say, options, answer: w,
        q: 'Con nghe tiếng kêu — đó là tiếng của bạn nào?', hint: 'Con nghe lại và tưởng tượng xem bạn nào kêu như vậy nhé.', intro: 'Trò chơi trong file: What sound? Whose sound? — tiếng kêu của ai?' })),
      MUFFIN(0, 'on', 'her bed', '🛏️', ['on', 'next to', 'under'], 'Muffin nằm phía trên giường — “on her bed”.'),
      MUFFIN(1, 'behind', 'Harold', '🧒', ['in front of', 'behind', 'next to'], 'Muffin nấp sau lưng Harold — “behind”.'),
      MUFFIN(2, 'under', 'the table', 'table', ['under', 'on', 'next to'], 'Muffin ở bên dưới cái bàn — “under”.'),
      MUFFIN(3, 'in front of', 'the bowl', '🥣', ['in front of', 'in', 'behind'], 'Muffin ngồi phía trước cái bát — “in front of”.'),
      MUFFIN(4, 'in', 'the box', '📦', ['behind', 'on', 'in'], 'Muffin chui vào trong hộp — “in”.'),
      MUFFIN(5, 'behind', 'the laptop', '💻', ['in', 'behind', 'in front of'], 'Muffin nấp phía sau máy tính — “behind”.'),
    ],
    summary: { badge: '🎧 Huy hiệu Sẵn sàng thi Starters', mom: 'Hoan hô con yêu! Bông đã ôn đủ 12 con vật, làm bài giống đề Starters và tìm được Muffin ở khắp nhà. Con đã học xong Unit 1 “I love animals” rồi đó — Mẹ thương con nhiều!' },
  },
];

// Tìm bài "Học cùng Mẹ" khớp một bài PPT (cấp, Unit, Lesson) để gắn nút "Làm bài cùng Mẹ".
export function momLessonsForDeck(units, level, unit, lesson) {
  const l = String(lesson || '').split(/\s*[+&]\s*/);
  return units.filter(u => u.ppt && u.ppt.level === level && Number(u.ppt.unit) === Number(unit) && l.includes(u.ppt.lesson));
}
