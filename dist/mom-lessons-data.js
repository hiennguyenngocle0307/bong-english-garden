// Dữ liệu bài "Học cùng Mẹ" — tách riêng khỏi giao diện (mom-lessons.js).
// Cấu trúc: Chương trình (MOM_PROGRAMS) → units → dữ liệu cho 5 bước:
//   warmup    : Bước 1 – Lời Mẹ mở bài
//   words     : Bước 2 – mỗi lần 1 từ (en, ipa, vi, emoji, audio, tip = cách Mẹ giúp con nhớ)
//   patterns  : Bước 3 – mẫu câu; mỗi dòng là mảng phần câu:
//                 'chữ'                         → khung cố định (tô tím)
//                 {slot:[{w, vi?, ok?}], pick}  → ô từ thay thế (tô cam). ok:false = lựa chọn sai để con tự sửa.
//               vi(w) trả nghĩa tiếng Việt của câu khi ô đang là w; examples = câu ví dụ thật có audio.
//   practice  : Bước 4 – 3–5 câu: pick (nghe chọn tranh), listen (nghe chọn câu), choose (chọn đáp án), order (xếp câu)
//   summary   : Bước 5 – lời khen và huy hiệu.
// Thêm Unit mới: chép một khối unit, đổi id/unit và nội dung. Không cần sửa mom-lessons.js.
//
// Unit 1 dưới đây lấy nguyên vẹn từ dữ liệu bài học đang có trong khu vườn (content.json · everybody-lessons.json):
// đủ mọi từ, câu mẫu và câu ví dụ của bài, không cắt bớt. Phần lời Mẹ, phiên âm và cách nhớ được soạn thêm.

const W = 'assets/words/';
const EU = 'assets/everybody-audio/';

export const MOM_PROGRAMS = [
  {
    id: 'starters', name: 'Starters', emoji: '🌱', colour: '#6dbf73', note: 'Cambridge Pre A1 Starters',
    units: [{
      id: 'mom-starters-u1', unit: 1, emoji: '🐻', title_en: 'Animal friends', title_vi: 'Những người bạn nhỏ',
      source: 'Bài “Animal friends” (Starters) trong khu vườn',
      warmup: {
        scene: ['🐻', '🐈', '🐕', '🐸'],
        mom: [
          'Bông ơi, hôm nay Mẹ dẫn con đi thăm những người bạn nhỏ trong vườn: bạn gấu, bạn mèo, bạn chó và bạn ếch!',
          'Mình sẽ học tên tiếng Anh của 4 bạn, rồi tập giới thiệu: “This is a bear.” — “Đây là một chú gấu.”',
          'Con ngồi ngay ngắn, mở loa to vừa đủ và nghe kỹ lời Mẹ đọc mẫu nhé. Sẵn sàng chưa con yêu?',
        ],
        goals: ['4 từ: bear · cat · dog · frog', 'Mẫu câu: This is a … / I can see a …'],
      },
      words: [
        { en: 'bear', ipa: '/beə/', vi: 'con gấu', emoji: '🐻', audio: W + 'bear.mp3', tip: '“Bear” đọc gần giống “be-ơ”. Con tưởng tượng bạn gấu to ôm con thật chặt và kêu “be-ơ” nhé!' },
        { en: 'cat', ipa: '/kæt/', vi: 'con mèo', emoji: '🐈', audio: W + 'cat.mp3', tip: 'Âm /æ/ mở miệng rộng như khi con cười to “a-e”. Bạn mèo kêu meo meo, còn tiếng Anh gọi là “cat” — ngắn gọn như cú nhảy của mèo.' },
        { en: 'dog', ipa: '/dɒɡ/', vi: 'con chó', emoji: '🐕', audio: W + 'dog.mp3', tip: '“Dog” tròn miệng ở âm “o”, cuối có âm /g/ nhỏ ở cổ họng. Con vỗ tay một cái khi đọc “dog” — như bạn cún sủa “gâu”!' },
        { en: 'frog', ipa: '/frɒɡ/', vi: 'con ếch', emoji: '🐸', audio: W + 'frog.mp3', tip: '“Frog” giống “dog” nhưng thêm “fr” ở đầu. Con nhảy nhẹ như chú ếch rồi đọc “frog”: f-r-o-g!' },
      ],
      patterns: [
        {
          title: 'Giới thiệu một con vật',
          mom: 'Khi muốn chỉ cho ai đó xem một con vật ở gần mình, con nói “This is a …”. Phần tím luôn giữ nguyên, con chỉ đổi phần màu cam là tên con vật thôi.',
          rows: [{ role: 'say', parts: ['This is a', { slot: [{ w: 'bear', vi: 'chú gấu' }, { w: 'cat', vi: 'chú mèo' }, { w: 'dog', vi: 'chú chó' }, { w: 'frog', vi: 'chú ếch' }] }, '.'] }],
          vi: w => `Đây là một ${w}.`,
          examples: [
            { en: 'This is a bear.', vi: 'Đây là một chú gấu.', audio: W + 'starters-animals-example.mp3' },
            { en: 'The cat is small.', vi: 'Con mèo nhỏ.', audio: W + 'starters-animals-shadow-2.mp3' },
          ],
        },
        {
          title: 'Kể con nhìn thấy gì',
          mom: 'Còn khi con nhìn thấy một con vật, con nói “I can see a …” — nghĩa là “Con nhìn thấy một …”. Con chọn một bạn để ghép vào ô màu cam nhé.',
          rows: [{ role: 'say', parts: ['I can see a', { slot: [{ w: 'frog', vi: 'con ếch' }, { w: 'bear', vi: 'con gấu' }, { w: 'cat', vi: 'con mèo' }, { w: 'dog', vi: 'con chó' }] }, '.'] }],
          vi: w => `Con nhìn thấy một ${w}.`,
          examples: [{ en: 'I can see a frog.', vi: 'Con nhìn thấy một con ếch.', audio: W + 'starters-animals-shadow-3.mp3' }],
        },
      ],
      practice: [
        { type: 'pick', say: 'cat', audio: W + 'cat.mp3', q: 'Mẹ đọc một từ. Bông chạm vào bạn đúng nhé!', options: ['bear', 'cat', 'dog', 'frog'], answer: 'cat', hint: 'Nghe lại nhé: /kæt/ — bạn có râu, kêu meo meo đó con.' },
        { type: 'pick', say: 'frog', audio: W + 'frog.mp3', q: 'Lần này là bạn nào đây?', options: ['dog', 'frog', 'cat', 'bear'], answer: 'frog', hint: '“Frog” có âm “fr” ở đầu — bạn màu xanh hay nhảy đó con.' },
        { type: 'choose', q: 'Chọn câu đúng để giới thiệu một chú mèo.', options: ['This is a cat.', 'This are a cat.', 'These is a cat.'], answer: 0, hint: 'Một con vật thì dùng “This is a …” con nhé. “This” đi với “is”.', explain: '“This is a cat.” nghĩa là “Đây là một chú mèo.” Một con vật dùng “This is a…”.' },
        { type: 'listen', say: 'I can see a frog.', audio: W + 'starters-animals-shadow-3.mp3', q: 'Nghe Mẹ đọc rồi chọn câu Bông nghe được.', options: ['I can see a frog.', 'I can see a dog.', 'This is a bear.'], answer: 0, hint: 'Con nghe từ cuối câu thật kỹ — là bạn hay nhảy đó!' },
        { type: 'order', words: ['This', 'is', 'a', 'bear.'], vi: 'Đây là một chú gấu.', hint: 'Câu bắt đầu bằng “This”, tiếp theo là “is”, rồi “a”, cuối cùng là tên con vật.' },
      ],
      summary: { badge: '🐻 Huy hiệu Bạn của muông thú', mom: 'Mẹ tự hào về con quá! Bông đã nhớ tên 4 bạn nhỏ và biết giới thiệu “This is a …”. Tối nay con chỉ vào thú bông và nói cho Mẹ nghe nhé!' },
    }],
  },
  {
    id: 'movers', name: 'Movers', emoji: '🚲', colour: '#4aa3df', note: 'Cambridge A1 Movers',
    units: [{
      id: 'mom-movers-u1', unit: 1, emoji: '🌤️', title_en: 'Wonderful weather', title_vi: 'Hôm nay trời thế nào?',
      source: 'Bài “Wonderful weather” (Movers) trong khu vườn',
      warmup: {
        scene: ['☀️', '☁️', '🌬️', '🌈'],
        mom: [
          'Bông ơi, con nhìn ra cửa sổ xem — hôm nay trời nắng hay nhiều mây nhỉ?',
          'Bài hôm nay Mẹ con mình học cách nói về thời tiết: nắng, mây, gió và cả cầu vồng nữa!',
          'Con nhớ nghe Mẹ đọc mẫu trước, rồi đọc to theo Mẹ nhé. Mình bắt đầu thôi con yêu!',
        ],
        goals: ['4 từ: sunny · cloudy · windy · rainbow', 'Hỏi – đáp: What is the weather like? — It is …'],
      },
      words: [
        { en: 'sunny', ipa: '/ˈsʌni/', vi: 'có nắng', emoji: '☀️', audio: W + 'sunny.mp3', tip: '“Sun” là mặt trời, thêm “-ny” thành “sunny” = có nắng. Con giơ hai tay thành ông mặt trời rồi đọc “SUN-ny”, nhấn vào chữ đầu nhé.' },
        { en: 'cloudy', ipa: '/ˈklaʊdi/', vi: 'nhiều mây', emoji: '☁️', audio: W + 'cloudy.mp3', tip: '“Cloud” là đám mây, thêm “-y” thành “cloudy” = nhiều mây. Âm “ou” đọc như “ao” — con há miệng tròn như đám mây bông.' },
        { en: 'windy', ipa: '/ˈwɪndi/', vi: 'có gió', emoji: '🌬️', audio: W + 'windy.mp3', tip: '“Wind” là gió. Con thổi “phù” một cái rồi đọc “WIN-dy” nhé — gió thổi mạnh là “windy”.' },
        { en: 'rainbow', ipa: '/ˈreɪnbəʊ/', vi: 'cầu vồng', emoji: '🌈', audio: W + 'rainbow.mp3', tip: '“Rain” (mưa) + “bow” (cái nơ cong) = “rainbow”: chiếc nơ cong xuất hiện sau cơn mưa. Đẹp không con?' },
      ],
      patterns: [
        {
          title: 'Hỏi và trả lời về thời tiết',
          mom: 'Muốn hỏi trời thế nào, con nói “What is the weather like?”. Trả lời thì dùng “It is …” và một từ thời tiết. Phần tím giữ nguyên, phần cam con đổi theo trời hôm nay.',
          rows: [
            { role: 'ask', parts: ['What is the weather like?'] },
            { role: 'answer', parts: ['It is', { slot: [{ w: 'sunny', vi: 'có nắng' }, { w: 'cloudy', vi: 'nhiều mây' }, { w: 'windy', vi: 'có gió' }] }, 'today.'] },
          ],
          vi: w => `Thời tiết thế nào? — Hôm nay trời ${w}.`,
          examples: [{ en: 'It is sunny today.', vi: 'Hôm nay trời có nắng.', audio: W + 'movers-weather-example.mp3' }],
        },
        {
          title: 'Kể con thấy gì trên bầu trời',
          mom: 'Khi có nhiều đám mây, con nói “There are clouds in the sky.” Còn khi thấy cầu vồng, con rủ mọi người: “Look at that beautiful rainbow.” Con bấm nghe Mẹ đọc rồi đọc theo nhé.',
          rows: [{ role: 'say', parts: ['Look at that beautiful', { slot: [{ w: 'rainbow', vi: 'cầu vồng' }] }, '.'] }],
          vi: w => `Hãy nhìn ${w} đẹp kia.`,
          examples: [
            { en: 'There are clouds in the sky.', vi: 'Có những đám mây trên trời.', audio: W + 'movers-weather-shadow-2.mp3' },
            { en: 'Look at that beautiful rainbow.', vi: 'Hãy nhìn cầu vồng đẹp kia.', audio: W + 'movers-weather-shadow-3.mp3' },
          ],
        },
      ],
      practice: [
        { type: 'pick', say: 'windy', audio: W + 'windy.mp3', q: 'Mẹ đọc một từ thời tiết. Bông chạm vào tranh đúng nhé!', options: ['sunny', 'cloudy', 'windy', 'rainbow'], answer: 'windy', hint: '“Windy” là trời có gió đó con — gió thổi phù phù.' },
        { type: 'pick', say: 'rainbow', audio: W + 'rainbow.mp3', q: 'Còn từ này là tranh nào?', options: ['rainbow', 'sunny', 'windy', 'cloudy'], answer: 'rainbow', hint: '“Rain” + “bow” — chiếc nơ nhiều màu sau cơn mưa.' },
        { type: 'choose', q: 'Chọn cách nói đúng về thời tiết.', options: ['It is sunny.', 'It has sunny.', 'It sunny is.'], answer: 0, hint: 'Mẫu của mình là “It is …” con nhé: It + is + từ thời tiết.', explain: '“It is sunny.” là câu có đủ chủ ngữ và động từ, nghĩa là “Trời có nắng”.' },
        { type: 'listen', say: 'There are clouds in the sky.', audio: W + 'movers-weather-shadow-2.mp3', q: 'Nghe Mẹ đọc rồi chọn câu đúng.', options: ['There are clouds in the sky.', 'It is sunny today.', 'Look at that beautiful rainbow.'], answer: 0, hint: 'Con nghe thấy từ “clouds” — đám mây — đó!' },
        { type: 'order', words: ['What', 'is', 'the', 'weather', 'like?'], vi: 'Thời tiết thế nào?', hint: 'Câu hỏi bắt đầu bằng “What”, cuối câu là “like?”.' },
      ],
      summary: { badge: '🌈 Huy hiệu Nhà dự báo thời tiết', mom: 'Giỏi lắm con yêu! Bông đã biết hỏi “What is the weather like?” và trả lời “It is sunny/cloudy/windy”. Sáng mai con nhìn trời rồi kể cho Mẹ bằng tiếng Anh nhé!' },
    }],
  },
  {
    id: 'flyers', name: 'Flyers', emoji: '🪁', colour: '#a274d6', note: 'Cambridge A2 Flyers',
    units: [{
      id: 'mom-flyers-u1', unit: 1, emoji: '🏰', title_en: 'A magical adventure', title_vi: 'Chuyến phiêu lưu kỳ diệu',
      source: 'Bài “A magical adventure” (Flyers) trong khu vườn',
      warmup: {
        scene: ['🏰', '🪨', '🌉', '🧭'],
        mom: [
          'Bông ơi, hôm nay Mẹ con mình làm nhà thám hiểm! Mình sẽ đi qua cây cầu, vào hang động và tới một lâu đài.',
          'Mình học 4 từ mới và cách kể một việc ĐANG diễn ra trong quá khứ: “We were walking when it started to rain.”',
          'Bài này hơi khó hơn một chút, nên con nghe Mẹ giải thích thật chậm nhé. Mẹ tin con làm được!',
        ],
        goals: ['4 từ: castle · cave · bridge · adventure', 'Quá khứ tiếp diễn: was/were + động từ -ing … when …'],
      },
      words: [
        { en: 'castle', ipa: '/ˈkɑːsl/', vi: 'lâu đài', emoji: '🏰', audio: W + 'castle.mp3', tip: 'Chữ “t” trong “castle” là chữ câm — con không đọc nó: “CAH-sl”. Như lâu đài giữ bí mật, giấu luôn chữ “t”!' },
        { en: 'cave', ipa: '/keɪv/', vi: 'hang động', emoji: '🪨', audio: W + 'cave.mp3', tip: '“Cave” đọc “kêiv”. Chữ “e” cuối im lặng như trong hang tối — suỵt!' },
        { en: 'bridge', ipa: '/brɪdʒ/', vi: 'cây cầu', emoji: '🌉', audio: W + 'bridge.mp3', tip: 'Cuối “bridge” là âm /dʒ/ giống “ch” nhẹ. Con dùng hai tay làm cây cầu rồi đọc “brịt-ch”.' },
        { en: 'adventure', ipa: '/ədˈventʃə/', vi: 'cuộc phiêu lưu', emoji: '🧭', audio: W + 'adventure.mp3', tip: 'Từ dài thì mình tách nhỏ: ad – VEN – ture, nhấn vào “VEN”. Vỗ tay 3 nhịp cho 3 phần nhé!' },
      ],
      patterns: [
        {
          title: 'Việc đang xảy ra thì có việc khác chen vào',
          mom: 'Khi kể một việc đang làm trong quá khứ, con dùng “was/were + động từ -ing”. “I, he, she” đi với “was”; “we, you, they” đi với “were”. Câu này có “We”, vậy con chọn từ nào cho ô cam?',
          rows: [{ role: 'say', parts: ['We', { slot: [{ w: 'were', ok: true }, { w: 'was', ok: false, why: '“We” là nhiều người nên đi với “were” con nhé.' }, { w: 'are', ok: false, why: '“Are” là hiện tại. Chuyện đã qua thì mình dùng “were”.' }], pick: true }, 'walking when it started to rain.'] }],
          vi: () => 'Chúng con đang đi bộ thì trời bắt đầu mưa.',
          examples: [{ en: 'We were walking when it started to rain.', vi: 'Chúng con đang đi bộ thì trời bắt đầu mưa.', audio: W + 'flyers-adventure-example.mp3' }],
        },
        {
          title: 'Kể lại chuyến đi',
          mom: 'Kể việc đã xong rồi thì dùng quá khứ đơn: “crossed” (đã đi qua), “was” (đã là). Con nghe Mẹ đọc hai câu kể chuyện này rồi đọc theo thật diễn cảm nhé.',
          rows: [{ role: 'say', parts: ['We crossed a', { slot: [{ w: 'bridge', vi: 'cây cầu' }] }, 'near the castle.'] }],
          vi: w => `Chúng con đã đi qua ${w} gần lâu đài.`,
          examples: [
            { en: 'We crossed a bridge near the castle.', vi: 'Chúng con đã đi qua cây cầu gần lâu đài.', audio: W + 'flyers-adventure-shadow-2.mp3' },
            { en: 'It was an amazing adventure.', vi: 'Đó là một cuộc phiêu lưu kỳ diệu.', audio: W + 'flyers-adventure-shadow-3.mp3' },
          ],
        },
      ],
      practice: [
        { type: 'pick', say: 'cave', audio: W + 'cave.mp3', q: 'Mẹ đọc một từ. Bông chạm vào tranh đúng nhé!', options: ['castle', 'cave', 'bridge', 'adventure'], answer: 'cave', hint: '“Cave” là hang động — chữ “e” cuối im lặng đó con.' },
        { type: 'choose', q: 'Điền từ đúng: We ___ walking when it started to rain.', options: ['was', 'were', 'are'], answer: 1, hint: '“We” là nhiều người, và chuyện đã qua — con nhớ lại quy tắc của Mẹ nhé.', explain: '“We” đi với “were” trong quá khứ tiếp diễn: “We were walking…”.' },
        { type: 'listen', say: 'It was an amazing adventure.', audio: W + 'flyers-adventure-shadow-3.mp3', q: 'Nghe Mẹ đọc rồi chọn câu đúng.', options: ['We crossed a bridge near the castle.', 'It was an amazing adventure.', 'We were walking when it started to rain.'], answer: 1, hint: 'Con nghe thấy từ “adventure” ở cuối câu đó!' },
        { type: 'order', words: ['We', 'crossed', 'a', 'bridge', 'near', 'the', 'castle.'], vi: 'Chúng con đã đi qua cây cầu gần lâu đài.', hint: 'Bắt đầu bằng “We crossed…” (chúng con đã đi qua), rồi tới “a bridge”, cuối cùng là “near the castle.”' },
      ],
      summary: { badge: '🧭 Huy hiệu Nhà thám hiểm nhí', mom: 'Tuyệt vời con yêu! Bài khó mà Bông vẫn kiên nhẫn đến cuối. Con đã biết dùng “were + -ing” để kể chuyện. Mẹ thưởng con một cái ôm thật chặt nhé!' },
    }],
  },
  {
    id: 'everybody', name: 'Everybody Up', emoji: '🎒', colour: '#f39a4b', note: 'Oxford Everybody Up · Starter',
    units: [{
      id: 'mom-eu-starter-u1', unit: 1, emoji: '🎨', title_en: 'Art Class · School Supplies', title_vi: 'Giờ mỹ thuật · Đồ dùng học tập',
      source: 'Everybody Up 2nd Edition · Starter · Unit 1, Lesson 1 & Lesson 2',
      warmup: {
        scene: ['📄', '🧴', '✂️', '🎨', '✏️', '🖊️', '🖍️', '🖋️'],
        mom: [
          'Bông ơi, mình vào lớp mỹ thuật thôi! Trên bàn có giấy, keo, kéo, màu vẽ và rất nhiều loại bút.',
          'Hôm nay con học tên 8 đồ dùng và cách nói “I have …” — “Con có …”, cùng câu hỏi “What do you have?”.',
          'Mình học từng món một thôi con nhé. Nghe Mẹ đọc, rồi con đọc theo thật to và rõ.',
        ],
        goals: ['Lesson 1: paper · glue · scissors · paint', 'Lesson 2: pencil · pen · crayon · marker', 'Mẫu câu: I have … / What do you have? — I have a …'],
      },
      words: [
        { en: 'paper', ipa: '/ˈpeɪpə/', vi: 'giấy', emoji: '📄', audio: EU + 'eu-starter-u1-l1-word-0.mp3', tip: '“PAY-pə” — nhấn chữ đầu. Con cầm tờ giấy phe phẩy và đọc “paper”. Giấy không đếm từng cái nên mình nói “I have paper”, không có “a”.' },
        { en: 'glue', ipa: '/ɡluː/', vi: 'keo dán', emoji: '🧴', audio: EU + 'eu-starter-u1-l1-word-1.mp3', tip: '“Glue” đọc kéo dài “glùuu” như keo dính dài ra. Con chụm hai ngón tay vào như bị dính keo nhé!' },
        { en: 'scissors', ipa: '/ˈsɪzəz/', vi: 'cái kéo', emoji: '✂️', audio: EU + 'eu-starter-u1-l1-word-2.mp3', tip: 'Cái kéo có 2 lưỡi nên từ “scissors” luôn có “s” ở cuối. Con làm động tác cắt “xít-xơ” bằng hai ngón tay.' },
        { en: 'paint', ipa: '/peɪnt/', vi: 'sơn, màu vẽ', emoji: '🎨', audio: EU + 'eu-starter-u1-l1-word-3.mp3', tip: '“Paint” giống “paper” ở chữ đầu “pay”. Con vờ cầm cọ quẹt màu lên giấy và đọc “paint”.' },
        { en: 'pencil', ipa: '/ˈpensl/', vi: 'bút chì', emoji: '✏️', audio: EU + 'eu-starter-u1-l2-word-0.mp3', tip: '“PEN-sl” — có chữ “pen” ở đầu đó con! Bút chì là “pencil”, viết xong còn tẩy được.' },
        { en: 'pen', ipa: '/pen/', vi: 'bút mực', emoji: '🖊️', audio: EU + 'eu-starter-u1-l2-word-1.mp3', tip: 'Từ ngắn nhất bài: “pen”. Con nhớ: “pen” + “cil” = “pencil”.' },
        { en: 'crayon', ipa: '/ˈkreɪɒn/', vi: 'bút sáp màu', emoji: '🖍️', audio: EU + 'eu-starter-u1-l2-word-2.mp3', tip: '“KRAY-on” — hai nhịp. Bút sáp màu con hay dùng tô tranh đó!' },
        { en: 'marker', ipa: '/ˈmɑːkə/', vi: 'bút dạ', emoji: '🖋️', audio: EU + 'eu-starter-u1-l2-word-3.mp3', tip: '“Mark” là đánh dấu, “marker” là cây bút để đánh dấu thật đậm. Con đọc “MAH-kə” nhé.' },
      ],
      patterns: [
        {
          title: 'Lesson 1 · Con có đồ dùng gì',
          mom: 'Con dùng “I have …” để nói con có đồ dùng gì. Paper, glue, paint không đi với “a”; còn “scissors” luôn có “s” ở cuối. Con chạm vào từng đồ dùng để ghép vào ô cam nhé.',
          rows: [{ role: 'say', parts: ['I have', { slot: [{ w: 'paper', vi: 'giấy' }, { w: 'glue', vi: 'keo dán' }, { w: 'scissors', vi: 'kéo' }, { w: 'paint', vi: 'màu vẽ' }] }, '.'] }],
          vi: w => `Con có ${w}.`,
          examples: [
            { en: 'I have paper.', vi: 'Con có giấy.', audio: EU + 'eu-starter-u1-l1-answer-0.mp3' },
            { en: 'I have glue.', vi: 'Con có keo dán.', audio: EU + 'eu-starter-u1-l1-model-0.mp3' },
            { en: 'I have scissors.', vi: 'Con có kéo.', audio: EU + 'eu-starter-u1-l1-model-1.mp3' },
          ],
        },
        {
          title: 'Lesson 2 · Hỏi và trả lời: Con có gì?',
          mom: 'Mẹ hỏi “What do you have?” — “Con có gì?”. Con trả lời “I have a …” và tên cây bút. Bút đếm được từng cây nên có “a” đứng trước nhé.',
          rows: [
            { role: 'ask', parts: ['What do you have?'] },
            { role: 'answer', parts: ['I have a', { slot: [{ w: 'pencil', vi: 'bút chì' }, { w: 'pen', vi: 'bút mực' }, { w: 'crayon', vi: 'bút sáp màu' }, { w: 'marker', vi: 'bút dạ' }] }, '.'] },
          ],
          vi: w => `Con có gì? — Con có một ${w}.`,
          examples: [
            { en: 'What do you have?', vi: 'Con có gì?', audio: EU + 'eu-starter-u1-l2-model-0.mp3' },
            { en: 'I have a pencil.', vi: 'Con có một bút chì.', audio: EU + 'eu-starter-u1-l2-answer-0.mp3' },
            { en: 'I have a crayon.', vi: 'Con có một bút sáp màu.', audio: EU + 'eu-starter-u1-l2-answer-1.mp3' },
            { en: 'I have a marker.', vi: 'Con có một chiếc bút dạ.', audio: EU + 'eu-starter-u1-l2-model-1.mp3' },
          ],
        },
      ],
      practice: [
        { type: 'pick', say: 'scissors', audio: EU + 'eu-starter-u1-l1-word-2.mp3', q: 'Mẹ đọc một đồ dùng. Bông chạm vào tranh đúng nhé!', options: ['paper', 'glue', 'scissors', 'paint'], answer: 'scissors', hint: '“Scissors” là đồ dùng để cắt — có 2 lưỡi đó con.' },
        { type: 'pick', say: 'crayon', audio: EU + 'eu-starter-u1-l2-word-2.mp3', q: 'Còn cây bút này là cây nào?', options: ['pencil', 'pen', 'crayon', 'marker'], answer: 'crayon', hint: '“Crayon” là bút sáp màu con hay tô tranh.' },
        { type: 'choose', q: 'Chọn câu đúng nói “Con có giấy”.', options: ['I have a paper.', 'I have paper.', 'I has paper.'], answer: 1, hint: 'Mẹ dặn rồi: paper không đi với “a”, và mình nói “I have”.', explain: '“I have paper.” — paper (giấy) không dùng “a” trong câu này.' },
        { type: 'listen', say: 'What do you have?', audio: EU + 'eu-starter-u1-l2-model-0.mp3', q: 'Mẹ hỏi con. Con nghe rồi chọn câu trả lời hợp nhất nhé.', options: ['I have a marker.', 'It is sunny.', 'This is a cat.'], answer: 0, hint: 'Mẹ hỏi “Con có gì?”, vậy con trả lời bằng “I have a …”.' },
        { type: 'order', words: ['I', 'have', 'a', 'pencil.'], vi: 'Con có một bút chì.', hint: 'Bắt đầu bằng “I have”, rồi “a”, cuối cùng là tên cây bút.' },
      ],
      summary: { badge: '🎨 Huy hiệu Họa sĩ nhí', mom: 'Con yêu giỏi quá! Bông đã nhớ 8 đồ dùng học tập và biết hỏi – đáp “What do you have? — I have a …”. Lát nữa con mở hộp bút và kể cho Mẹ nghe con có gì nhé!' },
    }],
  },
];

export const MOM_STEPS = [
  { key: 'warmup', label: 'Mẹ mở bài', icon: '🌷' },
  { key: 'words', label: 'Học từ vựng', icon: '🔤' },
  { key: 'patterns', label: 'Mẫu câu', icon: '💬' },
  { key: 'practice', label: 'Luyện tập', icon: '⭐' },
  { key: 'summary', label: 'Tổng kết', icon: '🏆' },
];
