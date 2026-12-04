// Picture-word story rounds (#rounds). Original short retellings of public-domain tales.
// In a line, [key] shows the picture word from `words`; [key|text] shows other text
// (plural, past tense…) with the same picture. Each story ends with 5 questions;
// 3 or more right opens the next round.
// Character art: kind + colours, drawn by story-rounds-art.js.

const W = (key, emoji, vi, en = key) => ({ key, emoji, vi, en });
const Q = (q, vi, options, answer, why) => ({ q, vi, options, answer, why });
const O = (t, e = '') => ({ t, e });

export const roundWorlds = {
  woods: { name: 'Rừng Cổ Tích', en: 'Fairy-tale Woods', emoji: '🌲', link: '#princess-world', linkLabel: 'Vương quốc công chúa 3D' },
  farm: { name: 'Làng Nông Trại', en: 'Farm Village', emoji: '🌾', link: '#princess-world', linkLabel: 'Vương quốc công chúa 3D' },
  animals: { name: 'Thị trấn Muông Thú', en: 'Animal Town', emoji: '🦁', link: 'city/', linkLabel: 'Thành phố Tiếng Anh 3D' },
  castle: { name: 'Lâu đài Công chúa', en: 'Princess Castle', emoji: '🏰', link: '#story-world/fairy', linkLabel: 'Vương quốc cổ tích' },
  sky: { name: 'Bầu trời Phép thuật', en: 'Magic Sky', emoji: '☁️', link: 'city/', linkLabel: 'Thành phố Tiếng Anh 3D' },
};

export const storyRounds = [
  {
    id: 'goldilocks', level: 'starters', world: 'woods', scene: '🌲🏡🌲',
    title: ['Goldilocks and the Three Bears', 'Cô bé tóc vàng và ba chú gấu'],
    cast: {
      goldi: { name: 'Goldilocks', vi: 'Cô bé tóc vàng', art: { kind: 'girl', hair: '#f6cf4a', hairStyle: 'pigtails', outfit: '#8ec9f0', acc: 'bow' } },
      daddy: { name: 'Daddy Bear', vi: 'Bố Gấu', art: { kind: 'bear', fur: '#9a6136', acc: 'hat' } },
      mummy: { name: 'Mummy Bear', vi: 'Mẹ Gấu', art: { kind: 'bear', fur: '#b0703f', acc: 'flower' } },
      baby: { name: 'Baby Bear', vi: 'Gấu Con', art: { kind: 'bear', fur: '#c98a52', acc: 'cap', small: true } },
    },
    words: [W('house', '🏡', 'ngôi nhà'), W('woods', '🌲', 'khu rừng'), W('bear', '🐻', 'con gấu'), W('porridge', '🥣', 'cháo yến mạch'), W('chair', '🪑', 'cái ghế'), W('bed', '🛏️', 'cái giường'), W('girl', '👧', 'cô bé')],
    pages: [
      { cast: ['daddy', 'mummy', 'baby'], lines: [
        ['One day, the three [bear|bears] went for a walk.', 'Một ngày nọ, ba chú gấu đi dạo.'],
        ['They left their [porridge] in the [house] to cool.', 'Chúng để bát cháo trong nhà cho nguội.'],
        ['A [girl] called Goldilocks was walking in the [woods].', 'Một cô bé tên Goldilocks đang đi trong rừng.'],
      ], pop: ['goldi', 'Mmm! I can smell porridge!', 'Ừm! Mình ngửi thấy mùi cháo!'] },
      { cast: ['goldi'], lines: [
        ['She went into the [house].', 'Cô bé đi vào trong nhà.'],
        ['The big [porridge] was too hot. The middle [porridge] was too cold.', 'Bát cháo lớn quá nóng. Bát cháo vừa quá nguội.'],
        ['The little [porridge] was just right. She ate it all up!', 'Bát cháo nhỏ thì vừa ăn. Cô bé ăn hết sạch!'],
      ], pop: ['goldi', 'Too hot! Too cold! Just right!', 'Nóng quá! Nguội quá! Vừa đúng!'] },
      { cast: ['goldi'], lines: [
        ['Then she sat on the little [chair]. Crack! It broke.', 'Rồi cô bé ngồi lên chiếc ghế nhỏ. Rắc! Ghế gãy.'],
        ['She was tired, so she went upstairs.', 'Cô bé mệt nên đi lên lầu.'],
        ['She lay on the little [bed] and fell asleep.', 'Cô bé nằm lên chiếc giường nhỏ và ngủ thiếp đi.'],
      ] },
      { cast: ['daddy', 'mummy', 'baby'], lines: [
        ['The [bear|bears] came home.', 'Ba chú gấu về nhà.'],
        ['"Someone ate my [porridge]!" cried Baby Bear.', '"Ai đã ăn cháo của con!" Gấu Con kêu lên.'],
        ['"Someone is in my [bed]!" Goldilocks woke up and ran into the [woods].', '"Có người nằm trên giường của con!" Goldilocks tỉnh dậy và chạy vào rừng.'],
      ], pop: ['baby', 'Someone ate my porridge!', 'Ai đã ăn cháo của con!'] },
    ],
    questions: [
      Q('How many bears are there?', 'Có mấy chú gấu?', [O('two', '🐻🐻'), O('three', '🐻🐻🐻'), O('four', '🐻🐻🐻🐻')], 1, 'Truyện có Bố Gấu, Mẹ Gấu và Gấu Con: three bears.'),
      Q('What did the bears leave in the house?', 'Ba chú gấu để gì trong nhà?', [O('porridge', '🥣'), O('apples', '🍎'), O('cake', '🎂')], 0, '"They left their porridge in the house to cool."'),
      Q('Which porridge was just right?', 'Bát cháo nào vừa ăn?', [O('the big one'), O('the middle one'), O('the little one')], 2, 'The little porridge was just right.'),
      Q('What broke?', 'Cái gì bị gãy?', [O('the bed', '🛏️'), O('the little chair', '🪑'), O('the door', '🚪')], 1, '"She sat on the little chair. Crack! It broke."'),
      Q('Where did Goldilocks run at the end?', 'Cuối truyện Goldilocks chạy đi đâu?', [O('into the woods', '🌲'), O('to school', '🏫'), O('to the beach', '🏖️')], 0, 'She ran into the woods.'),
    ],
  },
  {
    id: 'three-pigs', level: 'starters', world: 'farm', scene: '🌾🏠🌾',
    title: ['The Three Little Pigs', 'Ba chú heo con'],
    cast: {
      pig1: { name: 'Percy Pig', vi: 'Heo Anh Cả', art: { kind: 'pig', acc: 'hat' } },
      pig2: { name: 'Polly Pig', vi: 'Heo Chị Hai', art: { kind: 'pig', acc: 'bow' } },
      pig3: { name: 'Pip Pig', vi: 'Heo Út', art: { kind: 'pig', acc: 'cap', small: true } },
      wolf: { name: 'The Wolf', vi: 'Chó Sói', art: { kind: 'wolf' } },
    },
    words: [W('pig', '🐷', 'con heo'), W('wolf', '🐺', 'chó sói'), W('straw', '🌾', 'rơm'), W('sticks', '🪵', 'cành cây'), W('bricks', '🧱', 'gạch'), W('house', '🏠', 'ngôi nhà'), W('door', '🚪', 'cửa')],
    pages: [
      { cast: ['pig1', 'pig2', 'pig3'], lines: [
        ['Three little [pig|pigs] wave goodbye to their mother.', 'Ba chú heo con vẫy tay chào mẹ.'],
        ['They want to build three cosy homes.', 'Các chú muốn xây ba ngôi nhà ấm cúng.'],
      ] },
      { cast: ['pig1'], lines: [
        ['The first [pig] makes a [house] from [straw].', 'Chú heo thứ nhất làm nhà bằng rơm.'],
        ['The sunny [straw] [house] looks warm and bright.', 'Ngôi nhà rơm đầy nắng trông thật ấm áp.'],
      ] },
      { cast: ['wolf', 'pig1'], lines: [
        ['A hungry [wolf] visits the little [pig].', 'Một chú sói đói ghé thăm heo con.'],
        ['He huffs and puffs. The [straw] [house] falls down!', 'Sói thổi phù phù. Ngôi nhà rơm đổ xuống!'],
        ['The little [pig] runs to a friend.', 'Chú heo chạy đến chỗ người bạn.'],
      ], pop: ['wolf', 'I can huff and puff!', 'Ta sẽ thổi phù phù!'] },
      { cast: ['pig2', 'wolf'], lines: [
        ['The second [pig] builds a [house] from [sticks].', 'Chú heo thứ hai làm nhà bằng cành cây.'],
        ['The [wolf] blows. The [sticks] [house] falls too!', 'Sói thổi. Ngôi nhà cành cây cũng đổ!'],
        ['Both [pig|pigs] hurry to the brick home.', 'Hai chú heo vội chạy đến nhà gạch.'],
      ] },
      { cast: ['pig3', 'wolf'], lines: [
        ['The third [pig] has built a [house] from [bricks].', 'Chú heo thứ ba đã xây nhà bằng gạch.'],
        ['The [wolf] huffs and puffs, but the [bricks] [house] stays strong.', 'Sói thổi phù phù nhưng nhà gạch vẫn vững vàng.'],
      ], pop: ['pig3', 'Our brick house is strong!', 'Nhà gạch của chúng mình thật chắc!'] },
      { cast: ['pig1', 'pig2', 'pig3', 'wolf'], lines: [
        ['The tired [wolf] stops and asks for help.', 'Chú sói mệt nghỉ lại và xin giúp đỡ.'],
        ['The [pig|pigs] open the [door] and share a snack.', 'Ba chú heo mở cửa và cùng chia sẻ bữa ăn nhẹ.'],
        ['Everyone smiles, sings and dances together.', 'Mọi người mỉm cười, ca hát và cùng nhảy múa.'],
      ], pop: ['pig1', 'Let us be friends!', 'Chúng mình làm bạn nhé!'] },
    ],
    questions: [
      Q('What did the first pig use?', 'Chú heo thứ nhất dùng gì làm nhà?', [O('straw', '🌾'), O('bricks', '🧱'), O('sticks', '🪵')], 0, 'The first pig made a house of straw.'),
      Q('Who was hungry?', 'Ai bị đói?', [O('the pig', '🐷'), O('the wolf', '🐺'), O('the cat', '🐱')], 1, 'A hungry wolf came to the house.'),
      Q('What did the wolf do?', 'Sói đã làm gì?', [O('He sang.'), O('He blew and blew.'), O('He slept.')], 1, '"He blew and blew."'),
      Q('Which house did NOT fall down?', 'Nhà nào KHÔNG bị sập?', [O('straw', '🌾'), O('sticks', '🪵'), O('bricks', '🧱')], 2, 'The bricks house did not fall.'),
      Q('What did the pigs do at the end?', 'Cuối truyện ba chú heo làm gì?', [O('They danced.', '💃'), O('They cried.', '😢'), O('They swam.', '🏊')], 0, 'The three pigs closed the door and danced.'),
    ],
  },
  {
    id: 'red-hood', level: 'starters', world: 'woods', scene: '🌳🧺🌳',
    title: ['Little Red Riding Hood', 'Cô bé quàng khăn đỏ'],
    cast: {
      red: { name: 'Little Red', vi: 'Khăn Đỏ', art: { kind: 'girl', hair: '#7a4a2a', hairStyle: 'short', outfit: '#e0463e', acc: 'hood' } },
      granny: { name: 'Granny', vi: 'Bà ngoại', art: { kind: 'oldwoman', hair: '#e8e4dc', hairStyle: 'bun', outfit: '#a58ad8', acc: 'glasses' } },
      wolf: { name: 'The Wolf', vi: 'Chó Sói', art: { kind: 'wolf' } },
      man: { name: 'The Woodcutter', vi: 'Bác tiều phu', art: { kind: 'man', hair: '#5a3a24', hairStyle: 'short', outfit: '#3f8a5a', acc: 'beard' } },
    },
    words: [W('basket', '🧺', 'cái giỏ'), W('cake', '🍰', 'bánh ngọt'), W('flowers', '🌼', 'hoa'), W('wolf', '🐺', 'chó sói'), W('grandmother', '👵', 'bà'), W('eyes', '👀', 'đôi mắt'), W('teeth', '🦷', 'răng')],
    pages: [
      { cast: ['red'], lines: [
        ['Little Red had a [basket] with a [cake] in it.', 'Khăn Đỏ có một giỏ, trong giỏ có bánh.'],
        ['"Take this to your [grandmother]," said Mum.', '"Con mang cái này cho bà nhé," mẹ nói.'],
        ['"Don\'t stop in the woods!"', '"Đừng dừng lại trong rừng nhé!"'],
      ], pop: ['red', 'OK, Mum! Bye-bye!', 'Vâng ạ! Tạm biệt mẹ!'] },
      { cast: ['red', 'wolf'], lines: [
        ['In the woods, she met a [wolf].', 'Trong rừng, cô bé gặp một con sói.'],
        ['"Look at the pretty [flowers]!" said the [wolf].', '"Nhìn những bông hoa đẹp kìa!" sói nói.'],
        ['Little Red stopped to pick [flowers].', 'Khăn Đỏ dừng lại hái hoa.'],
        ['The [wolf] ran to [grandmother|Granny]\'s house.', 'Sói chạy đến nhà bà.'],
      ], pop: ['wolf', 'Where are you going, little girl?', 'Cháu đi đâu đấy, cô bé?'] },
      { cast: ['red', 'wolf'], lines: [
        ['The [wolf] was in Granny\'s bed.', 'Sói nằm trên giường của bà.'],
        ['"Granny, what big [eyes] you have!"', '"Bà ơi, sao mắt bà to thế!"'],
        ['"Granny, what big [teeth] you have!"', '"Bà ơi, sao răng bà to thế!"'],
      ], pop: ['wolf', 'All the better to eat you with!', 'Để ăn thịt cháu dễ hơn đấy!'] },
      { cast: ['man', 'granny', 'red'], lines: [
        ['A woodcutter heard the noise and ran in.', 'Bác tiều phu nghe tiếng ồn và chạy vào.'],
        ['The [wolf] ran away and Granny came out of the cupboard.', 'Sói bỏ chạy, bà bước ra khỏi tủ.'],
        ['They all ate the [cake] together.', 'Mọi người cùng ăn bánh.'],
      ], pop: ['granny', 'Thank you, my dear!', 'Cảm ơn cháu yêu!'] },
    ],
    questions: [
      Q('What was in the basket?', 'Trong giỏ có gì?', [O('a cake', '🍰'), O('a ball', '⚽'), O('a fish', '🐟')], 0, 'She had a basket with a cake in it.'),
      Q('Who did Little Red meet in the woods?', 'Khăn Đỏ gặp ai trong rừng?', [O('a bear', '🐻'), O('a wolf', '🐺'), O('a rabbit', '🐰')], 1, 'In the woods, she met a wolf.'),
      Q('What did Little Red pick?', 'Khăn Đỏ hái gì?', [O('apples', '🍎'), O('flowers', '🌼'), O('leaves', '🍃')], 1, 'She stopped to pick flowers.'),
      Q('"What big ___ you have!"', 'Điền từ: "Sao ___ bà to thế!"', [O('eyes', '👀'), O('hands', '👐'), O('hats', '🎩')], 0, '"Granny, what big eyes you have!"'),
      Q('Who helped them?', 'Ai đã giúp họ?', [O('a teacher', '🧑‍🏫'), O('a woodcutter', '🪓'), O('a doctor', '🧑‍⚕️')], 1, 'A woodcutter heard the noise and ran in.'),
    ],
  },
  {
    id: 'gingerbread', level: 'starters', world: 'farm', scene: '🏡🐄🌾',
    title: ['The Gingerbread Man', 'Chú bé bánh gừng'],
    cast: {
      ginger: { name: 'Gingerbread Man', vi: 'Bé Bánh Gừng', art: { kind: 'gingerbread' } },
      oldwoman: { name: 'The Old Woman', vi: 'Bà cụ', art: { kind: 'oldwoman', hair: '#e8e4dc', hairStyle: 'bun', outfit: '#f29b7a', acc: 'apron' } },
      cow: { name: 'The Cow', vi: 'Cô Bò', art: { kind: 'cow' } },
      fox: { name: 'The Fox', vi: 'Cáo', art: { kind: 'fox' } },
    },
    words: [W('oven', '🔥', 'lò nướng'), W('cow', '🐄', 'con bò'), W('horse', '🐴', 'con ngựa'), W('fox', '🦊', 'con cáo'), W('river', '🌊', 'dòng sông'), W('nose', '👃', 'cái mũi'), W('run', '🏃', 'chạy')],
    pages: [
      { cast: ['oldwoman', 'ginger'], lines: [
        ['An old woman made a gingerbread man.', 'Một bà cụ làm một chú bé bánh gừng.'],
        ['She opened the [oven] and he jumped out!', 'Bà mở lò và chú nhảy ra ngoài!'],
        ['"[run|Run], [run|run], as fast as you can!" he laughed.', '"Chạy đi, chạy đi, nhanh hết cỡ!" chú cười.'],
      ], pop: ['ginger', 'You can\'t catch me!', 'Không bắt được tôi đâu!'] },
      { cast: ['cow', 'ginger'], lines: [
        ['A [cow] said, "Stop! I want to eat you!"', 'Cô bò nói: "Dừng lại! Tôi muốn ăn bạn!"'],
        ['A [horse] said, "Stop! I want to eat you too!"', 'Chú ngựa nói: "Dừng lại! Tôi cũng muốn ăn bạn!"'],
        ['But he ran and ran.', 'Nhưng chú cứ chạy mãi.'],
      ], pop: ['cow', 'Moo! Stop, please!', 'Ụm bò! Dừng lại đi!'] },
      { cast: ['fox', 'ginger'], lines: [
        ['He came to a [river]. He could not swim.', 'Chú đến bên dòng sông. Chú không biết bơi.'],
        ['A [fox] smiled. "Jump on my back!"', 'Con cáo mỉm cười: "Nhảy lên lưng tôi đi!"'],
        ['"Now jump on my [nose]!" said the [fox].', '"Giờ nhảy lên mũi tôi nào!" cáo nói.'],
      ], pop: ['fox', 'I can help you… hee hee!', 'Tôi giúp bạn mà… hi hi!'] },
      { cast: ['ginger'], lines: [
        ['The gingerbread man was clever.', 'Chú bé bánh gừng rất thông minh.'],
        ['He jumped onto a rock and [run|ran] home.', 'Chú nhảy lên một hòn đá rồi chạy về nhà.'],
        ['Now he never talks to a [fox]!', 'Từ đó chú không bao giờ nói chuyện với cáo nữa!'],
      ], pop: ['ginger', 'I am safe at home!', 'Tôi về nhà an toàn rồi!'] },
    ],
    questions: [
      Q('Where did the gingerbread man jump from?', 'Chú bé bánh gừng nhảy ra từ đâu?', [O('the oven', '🔥'), O('the box', '📦'), O('the bag', '👜')], 0, 'She opened the oven and he jumped out.'),
      Q('Which animal spoke first?', 'Con vật nào nói đầu tiên?', [O('the fox', '🦊'), O('the cow', '🐄'), O('the dog', '🐶')], 1, 'A cow said, "Stop!"'),
      Q('He could not ___.', 'Chú không thể ___.', [O('run', '🏃'), O('swim', '🏊'), O('jump', '🦘')], 1, 'He came to a river. He could not swim.'),
      Q('Who said "Jump on my back"?', 'Ai nói "Nhảy lên lưng tôi"?', [O('the horse', '🐴'), O('the fox', '🦊'), O('the old woman', '👵')], 1, 'A fox smiled: "Jump on my back!"'),
      Q('In this story, the gingerbread man is…', 'Trong truyện này, bé bánh gừng…', [O('clever', '💡'), O('sleepy', '😴'), O('sad', '😢')], 0, 'The gingerbread man was clever and ran home.'),
    ],
  },
  {
    id: 'lion-mouse', level: 'starters', world: 'animals', scene: '🌴🦁🌴',
    title: ['The Lion and the Mouse', 'Sư tử và chuột nhắt'],
    cast: {
      lion: { name: 'Leo the Lion', vi: 'Sư tử Leo', art: { kind: 'lion' } },
      mouse: { name: 'Mimi the Mouse', vi: 'Chuột Mimi', art: { kind: 'mouse', small: true, acc: 'bow' } },
    },
    words: [W('lion', '🦁', 'sư tử'), W('mouse', '🐭', 'chuột'), W('tree', '🌳', 'cái cây'), W('net', '🕸️', 'cái lưới'), W('teeth', '🦷', 'răng'), W('friend', '🤝', 'bạn bè'), W('big', '🐘', 'to lớn'), W('small', '🐜', 'nhỏ bé')],
    pages: [
      { cast: ['lion', 'mouse'], lines: [
        ['A [big] [lion] was sleeping under a [tree].', 'Một chú sư tử to lớn đang ngủ dưới gốc cây.'],
        ['A [small] [mouse] ran over his nose.', 'Một chú chuột nhỏ chạy qua mũi sư tử.'],
        ['The [lion] woke up and caught the [mouse].', 'Sư tử tỉnh dậy và tóm lấy chuột.'],
      ], pop: ['lion', 'Grrr! Who woke me up?', 'Grừ! Ai đánh thức ta?'] },
      { cast: ['mouse', 'lion'], lines: [
        ['"Please let me go!" said the [mouse].', '"Xin hãy thả tôi ra!" chuột nói.'],
        ['"One day, I can help you."', '"Một ngày nào đó, tôi có thể giúp ngài."'],
        ['The [lion] laughed and let her go.', 'Sư tử cười to và thả chuột đi.'],
      ], pop: ['mouse', 'Thank you, Mr Lion!', 'Cảm ơn ngài Sư tử!'] },
      { cast: ['lion'], lines: [
        ['Next week, the [lion] was caught in a [net].', 'Tuần sau, sư tử bị mắc vào một tấm lưới.'],
        ['He roared and roared, but he could not get out.', 'Nó gầm mãi nhưng không thoát ra được.'],
      ], pop: ['lion', 'Help! Help me, please!', 'Cứu với! Ai giúp ta với!'] },
      { cast: ['mouse', 'lion'], lines: [
        ['The [mouse] heard him and came quickly.', 'Chuột nghe thấy và chạy đến thật nhanh.'],
        ['She bit the [net] with her little [teeth].', 'Chuột gặm tấm lưới bằng những chiếc răng nhỏ.'],
        ['The [lion] was free. Now they are good [friend|friends].', 'Sư tử được tự do. Giờ chúng là bạn tốt.'],
      ], pop: ['mouse', 'Small friends can help too!', 'Bạn nhỏ cũng giúp được mà!'] },
    ],
    questions: [
      Q('Where was the lion sleeping?', 'Sư tử ngủ ở đâu?', [O('under a tree', '🌳'), O('in a car', '🚗'), O('on a boat', '⛵')], 0, 'He was sleeping under a tree.'),
      Q('Is the mouse big or small?', 'Chuột to hay nhỏ?', [O('big', '🐘'), O('small', '🐜')], 1, 'A small mouse.'),
      Q('What did the lion do?', 'Sư tử đã làm gì với chuột?', [O('He let her go.'), O('He ate her.'), O('He cried.')], 0, 'The lion laughed and let her go.'),
      Q('What caught the lion?', 'Cái gì giữ sư tử lại?', [O('a net', '🕸️'), O('a box', '📦'), O('a door', '🚪')], 0, 'The lion was caught in a net.'),
      Q('How did the mouse help?', 'Chuột giúp bằng cách nào?', [O('She sang a song.'), O('She bit the net.'), O('She called a bird.')], 1, 'She bit the net with her little teeth.'),
    ],
  },
  {
    id: 'tortoise-hare', level: 'movers', world: 'animals', scene: '🏁🌳🏁',
    title: ['The Tortoise and the Hare', 'Rùa và Thỏ'],
    cast: {
      hare: { name: 'Harry Hare', vi: 'Thỏ Harry', art: { kind: 'hare' } },
      tortoise: { name: 'Toby Tortoise', vi: 'Rùa Toby', art: { kind: 'tortoise' } },
      owl: { name: 'Judge Owl', vi: 'Bác Cú', art: { kind: 'owl' } },
    },
    words: [W('race', '🏁', 'cuộc đua'), W('hare', '🐇', 'con thỏ rừng'), W('tortoise', '🐢', 'con rùa'), W('slowly', '🐌', 'chậm rãi'), W('quickly', '⚡', 'nhanh'), W('sleep', '😴', 'ngủ'), W('finish', '🏆', 'đích, về đích')],
    pages: [
      { cast: ['hare', 'tortoise'], lines: [
        ['The [hare] always laughed at the [tortoise].', 'Thỏ lúc nào cũng cười nhạo Rùa.'],
        ['"You walk so [slowly]!" he said.', '"Cậu đi chậm quá!" Thỏ nói.'],
        ['"Let\'s have a [race]," said the [tortoise] calmly.', '"Mình chạy đua nhé," Rùa bình tĩnh nói.'],
      ], pop: ['hare', 'A race? I am the fastest!', 'Đua à? Tớ nhanh nhất mà!'] },
      { cast: ['owl', 'hare'], lines: [
        ['Judge Owl said, "Ready, steady, go!"', 'Bác Cú hô: "Chuẩn bị, sẵn sàng, chạy!"'],
        ['The [hare] ran [quickly] and soon he was far away.', 'Thỏ chạy thật nhanh và chẳng mấy chốc đã ở rất xa.'],
        ['He looked back. The [tortoise] was very small behind him.', 'Thỏ nhìn lại. Rùa trông thật bé xíu ở phía sau.'],
      ] },
      { cast: ['hare'], lines: [
        ['"I have lots of time," thought the [hare].', '"Mình còn nhiều thời gian," Thỏ nghĩ.'],
        ['He lay down under a tree and went to [sleep].', 'Thỏ nằm dưới gốc cây và ngủ thiếp đi.'],
        ['The [tortoise] walked [slowly] past him, step by step.', 'Rùa chậm rãi đi ngang qua, từng bước một.'],
      ], pop: ['tortoise', 'Slow and steady… I won\'t stop.', 'Chậm mà chắc… mình không dừng lại.'] },
      { cast: ['tortoise', 'hare', 'owl'], lines: [
        ['When the [hare] woke up, he ran very [quickly].', 'Khi Thỏ tỉnh dậy, nó chạy thật nhanh.'],
        ['But the [tortoise] was already at the [finish]!', 'Nhưng Rùa đã về đến đích rồi!'],
        ['"Slow and steady wins the [race]," smiled Judge Owl.', '"Chậm mà chắc thì thắng cuộc," Bác Cú mỉm cười.'],
      ], pop: ['hare', 'I\'m sorry, Toby. You\'re the winner!', 'Tớ xin lỗi Toby. Cậu thắng rồi!'] },
    ],
    questions: [
      Q('Why did the hare laugh at the tortoise?', 'Vì sao Thỏ cười Rùa?', [O('He walked slowly.'), O('He was green.'), O('He could sing.')], 0, '"You walk so slowly!"'),
      Q('Who said "Let\'s have a race"?', 'Ai rủ chạy đua?', [O('the hare', '🐇'), O('the tortoise', '🐢'), O('the owl', '🦉')], 1, 'The tortoise said it calmly.'),
      Q('What did the hare do in the middle of the race?', 'Giữa cuộc đua Thỏ làm gì?', [O('He went to sleep.', '😴'), O('He ate lunch.', '🍔'), O('He swam.', '🏊')], 0, 'He lay down under a tree and went to sleep.'),
      Q('Who won the race?', 'Ai thắng cuộc?', [O('the hare'), O('the tortoise'), O('the owl')], 1, 'The tortoise was already at the finish.'),
      Q('What is the lesson?', 'Bài học là gì?', [O('Slow and steady wins.'), O('Always sleep a lot.'), O('Never run.')], 0, 'Slow and steady wins the race: chậm mà chắc.'),
    ],
  },
  {
    id: 'beanstalk', level: 'movers', world: 'sky', scene: '☁️🌱🏰',
    title: ['Jack and the Beanstalk', 'Jack và cây đậu thần'],
    cast: {
      jack: { name: 'Jack', vi: 'Jack', art: { kind: 'boy', hair: '#c9893f', hairStyle: 'short', outfit: '#5aa9ff', acc: 'cap' } },
      mum: { name: 'Jack\'s Mum', vi: 'Mẹ của Jack', art: { kind: 'woman', hair: '#7a4a2a', hairStyle: 'bun', outfit: '#9bd18a', acc: 'apron' } },
      giant: { name: 'The Giant', vi: 'Gã khổng lồ', art: { kind: 'giant' } },
    },
    words: [W('cow', '🐄', 'con bò'), W('beans', '🫘', 'hạt đậu'), W('beanstalk', '🌱', 'cây đậu'), W('cloud', '☁️', 'đám mây'), W('castle', '🏰', 'lâu đài'), W('giant', '👹', 'người khổng lồ'), W('hen', '🐔', 'con gà mái'), W('gold', '🪙', 'vàng')],
    pages: [
      { cast: ['jack', 'mum'], lines: [
        ['Jack and his mum were poor. They only had one [cow].', 'Jack và mẹ rất nghèo. Họ chỉ có một con bò.'],
        ['Jack sold the [cow] for five magic [beans].', 'Jack bán con bò lấy năm hạt đậu thần.'],
        ['Mum was angry and threw the [beans] out of the window.', 'Mẹ giận và ném những hạt đậu ra ngoài cửa sổ.'],
      ], pop: ['mum', 'Beans? Oh, Jack!', 'Đậu sao? Ôi, Jack ơi!'] },
      { cast: ['jack'], lines: [
        ['The next morning, there was a huge [beanstalk] in the garden.', 'Sáng hôm sau, có một cây đậu khổng lồ trong vườn.'],
        ['It went up, up, up into the [cloud|clouds].', 'Nó mọc cao, cao mãi lên tận mây.'],
        ['Jack climbed it and found a big [castle].', 'Jack trèo lên và thấy một tòa lâu đài lớn.'],
      ], pop: ['jack', 'Wow! A castle in the sky!', 'Oa! Một lâu đài trên trời!'] },
      { cast: ['giant', 'jack'], lines: [
        ['A [giant] lived there with a magic [hen].', 'Một gã khổng lồ sống ở đó cùng một con gà mái thần.'],
        ['The [hen] laid eggs of [gold].', 'Con gà mái đẻ ra trứng vàng.'],
        ['"Fee-fi-fo-fum!" shouted the [giant]. Jack hid in a cupboard.', '"Phi-phai-phô-phăm!" gã khổng lồ hét. Jack trốn vào tủ.'],
      ], pop: ['giant', 'Fee-fi-fo-fum! I smell a boy!', 'Phi-phai-phô-phăm! Ta ngửi thấy mùi cậu bé!'] },
      { cast: ['jack', 'mum'], lines: [
        ['When the [giant] fell asleep, Jack took the [hen] and climbed down.', 'Khi gã khổng lồ ngủ, Jack ôm con gà mái và trèo xuống.'],
        ['He cut the [beanstalk] so the [giant] could not follow.', 'Cậu chặt cây đậu để gã khổng lồ không đuổi theo được.'],
        ['Now Jack and his mum have eggs of [gold] every day.', 'Giờ đây mỗi ngày Jack và mẹ đều có trứng vàng.'],
      ], pop: ['jack', 'Mum, look! A golden egg!', 'Mẹ ơi, nhìn này! Trứng vàng!'] },
    ],
    questions: [
      Q('What did Jack sell?', 'Jack đã bán gì?', [O('a cow', '🐄'), O('a hen', '🐔'), O('a horse', '🐴')], 0, 'Jack sold the cow for five magic beans.'),
      Q('What grew in the garden?', 'Cái gì mọc trong vườn?', [O('a flower', '🌸'), O('a beanstalk', '🌱'), O('a tree house', '🏠')], 1, 'There was a huge beanstalk in the garden.'),
      Q('Where was the castle?', 'Lâu đài ở đâu?', [O('in the sea', '🌊'), O('in the clouds', '☁️'), O('in the city', '🏙️')], 1, 'The beanstalk went up into the clouds.'),
      Q('What did the hen lay?', 'Con gà mái đẻ ra gì?', [O('eggs of gold', '🪙'), O('blue stones', '💎'), O('cakes', '🍰')], 0, 'The hen laid eggs of gold.'),
      Q('Why did Jack cut the beanstalk?', 'Vì sao Jack chặt cây đậu?', [O('to make a fire'), O('so the giant could not follow'), O('because it was old')], 1, 'He cut it so the giant could not follow.'),
    ],
  },
  {
    id: 'ugly-duckling', level: 'movers', world: 'farm', scene: '🌾🦆🌊',
    title: ['The Ugly Duckling', 'Vịt con xấu xí'],
    cast: {
      duckling: { name: 'Little Grey', vi: 'Vịt Xám', art: { kind: 'duck', colour: '#9aa3ad', small: true } },
      mother: { name: 'Mother Duck', vi: 'Vịt Mẹ', art: { kind: 'duck', colour: '#ffffff', acc: 'bow' } },
      swan: { name: 'The Swans', vi: 'Đàn thiên nga', art: { kind: 'swan' } },
    },
    words: [W('egg', '🥚', 'quả trứng'), W('duck', '🦆', 'con vịt'), W('grey', '🩶', 'màu xám'), W('lake', '🏞️', 'hồ nước'), W('winter', '❄️', 'mùa đông'), W('spring', '🌸', 'mùa xuân'), W('swan', '🦢', 'thiên nga'), W('beautiful', '✨', 'xinh đẹp')],
    pages: [
      { cast: ['mother'], lines: [
        ['Mother [duck] had five [egg|eggs]. Four were small and one was big.', 'Vịt mẹ có năm quả trứng. Bốn quả nhỏ và một quả to.'],
        ['Crack! Four yellow ducklings came out.', 'Rắc! Bốn chú vịt con màu vàng chui ra.'],
        ['Then the big [egg] opened. The last duckling was big and [grey].', 'Rồi quả trứng to nứt ra. Chú vịt cuối cùng to và màu xám.'],
      ], pop: ['mother', 'Oh! You look different, little one.', 'Ồ! Con trông khác các anh chị quá.'] },
      { cast: ['duckling'], lines: [
        ['The other animals laughed at him. "You are ugly!"', 'Các con vật khác cười chê chú: "Mày xấu quá!"'],
        ['The little [grey] duckling felt sad and walked away.', 'Chú vịt xám buồn bã bỏ đi.'],
        ['He lived alone by a cold [lake] all [winter].', 'Chú sống một mình bên hồ lạnh suốt mùa đông.'],
      ], pop: ['duckling', 'Nobody wants to play with me…', 'Chẳng ai muốn chơi với mình…'] },
      { cast: ['duckling', 'swan'], lines: [
        ['When [spring] came, he saw some white birds on the [lake].', 'Khi xuân đến, chú thấy vài chú chim trắng trên hồ.'],
        ['They were [swan|swans]. They were so [beautiful]!', 'Đó là những con thiên nga. Chúng thật đẹp!'],
        ['He looked down into the water and saw…', 'Chú nhìn xuống mặt nước và thấy…'],
      ] },
      { cast: ['swan', 'duckling'], lines: [
        ['…a [beautiful] white [swan]! It was him!', '…một con thiên nga trắng xinh đẹp! Chính là chú!'],
        ['"Come and swim with us," said the [swan|swans].', '"Lại đây bơi cùng chúng mình," đàn thiên nga nói.'],
        ['He was not a [duck]. He was a happy young [swan].', 'Chú không phải vịt. Chú là một chú thiên nga non hạnh phúc.'],
      ], pop: ['swan', 'You are one of us. Welcome!', 'Bạn là người nhà của tụi mình. Chào mừng!'] },
    ],
    questions: [
      Q('How many eggs did Mother Duck have?', 'Vịt mẹ có mấy quả trứng?', [O('three'), O('five'), O('seven')], 1, 'Mother Duck had five eggs.'),
      Q('What colour was the last duckling?', 'Chú vịt cuối cùng màu gì?', [O('yellow', '💛'), O('grey', '🩶'), O('pink', '🩷')], 1, 'The last duckling was big and grey.'),
      Q('How did he feel when the animals laughed?', 'Chú cảm thấy thế nào khi bị cười chê?', [O('sad', '😢'), O('happy', '😄'), O('hungry', '😋')], 0, 'He felt sad and walked away.'),
      Q('When did he see the swans?', 'Khi nào chú thấy đàn thiên nga?', [O('in winter', '❄️'), O('in spring', '🌸'), O('at night', '🌙')], 1, 'When spring came, he saw white birds.'),
      Q('What was the "ugly duckling" really?', 'Thật ra "vịt con xấu xí" là gì?', [O('a chicken', '🐔'), O('a swan', '🦢'), O('a goose', '🪿')], 1, 'He was a happy young swan.'),
    ],
  },
  {
    id: 'cinderella', level: 'movers', world: 'castle', scene: '🏰🎃✨',
    title: ['Cinderella', 'Cô bé Lọ Lem'],
    cast: {
      cinder: { name: 'Cinderella', vi: 'Lọ Lem', art: { kind: 'girl', hair: '#f2c76b', hairStyle: 'bun', outfit: '#8ec9f0', acc: 'tiara' } },
      fairy: { name: 'Fairy Godmother', vi: 'Bà tiên', art: { kind: 'oldwoman', hair: '#e8e4dc', hairStyle: 'bun', outfit: '#b9a4ff', acc: 'wand' } },
      prince: { name: 'The Prince', vi: 'Hoàng tử', art: { kind: 'boy', hair: '#4a3020', hairStyle: 'short', outfit: '#3f63c9', acc: 'crown' } },
    },
    words: [W('ball', '💃', 'buổi dạ hội'), W('pumpkin', '🎃', 'quả bí ngô'), W('dress', '👗', 'chiếc váy'), W('shoe', '👠', 'chiếc giày'), W('midnight', '🕛', 'nửa đêm'), W('prince', '🤴', 'hoàng tử'), W('magic', '🪄', 'phép thuật')],
    pages: [
      { cast: ['cinder'], lines: [
        ['Cinderella worked all day for her stepsisters.', 'Lọ Lem làm việc cả ngày cho các chị kế.'],
        ['One day, there was a royal [ball] at the palace.', 'Một ngày, có buổi dạ hội ở cung điện.'],
        ['Her sisters went, but Cinderella had no [dress].', 'Các chị đi dự, nhưng Lọ Lem không có váy.'],
      ], pop: ['cinder', 'I would love to go to the ball…', 'Mình rất muốn đi dạ hội…'] },
      { cast: ['fairy', 'cinder'], lines: [
        ['Suddenly, a fairy godmother appeared with some [magic].', 'Bỗng nhiên, bà tiên hiện ra cùng phép thuật.'],
        ['She turned a [pumpkin] into a golden coach.', 'Bà biến quả bí ngô thành cỗ xe vàng.'],
        ['Cinderella wore a blue [dress] and glass [shoe|shoes].', 'Lọ Lem mặc váy xanh và đi đôi giày thủy tinh.'],
      ], pop: ['fairy', 'Come home before midnight, dear!', 'Về nhà trước nửa đêm nhé, cháu yêu!'] },
      { cast: ['prince', 'cinder'], lines: [
        ['At the [ball], the [prince] danced only with Cinderella.', 'Ở dạ hội, hoàng tử chỉ khiêu vũ với Lọ Lem.'],
        ['Dong! Dong! It was [midnight]! She ran out quickly.', 'Boong! Boong! Đã nửa đêm! Cô vội chạy ra ngoài.'],
        ['She lost one glass [shoe] on the stairs.', 'Cô đánh rơi một chiếc giày thủy tinh trên bậc thang.'],
      ], pop: ['prince', 'Wait! What is your name?', 'Khoan đã! Tên nàng là gì?'] },
      { cast: ['prince', 'cinder'], lines: [
        ['The [prince] looked for the girl with the small foot.', 'Hoàng tử đi tìm cô gái có bàn chân nhỏ.'],
        ['The [shoe] was too small for the sisters.', 'Chiếc giày quá chật với các chị kế.'],
        ['It was just right for Cinderella! Everyone smiled.', 'Nó vừa khít với Lọ Lem! Mọi người đều mỉm cười.'],
      ], pop: ['cinder', 'It fits! Thank you, everyone.', 'Vừa rồi! Cảm ơn mọi người.'] },
    ],
    questions: [
      Q('Where was the ball?', 'Dạ hội ở đâu?', [O('at the palace', '🏰'), O('at school', '🏫'), O('at the farm', '🌾')], 0, 'There was a royal ball at the palace.'),
      Q('What became a golden coach?', 'Cái gì biến thành cỗ xe vàng?', [O('a pumpkin', '🎃'), O('an apple', '🍎'), O('a shoe', '👠')], 0, 'She turned a pumpkin into a golden coach.'),
      Q('When did Cinderella have to go home?', 'Lọ Lem phải về nhà lúc nào?', [O('before lunch'), O('before midnight'), O('in the morning')], 1, '"Come home before midnight!"'),
      Q('What did she lose?', 'Cô đánh rơi gì?', [O('a glass shoe', '👠'), O('a ring', '💍'), O('a hat', '👒')], 0, 'She lost one glass shoe on the stairs.'),
      Q('Who did the shoe fit?', 'Chiếc giày vừa với ai?', [O('the sisters'), O('Cinderella'), O('the fairy')], 1, 'It was just right for Cinderella!'),
    ],
  },
  {
    id: 'elves-shoemaker', level: 'flyers', world: 'castle', scene: '🏘️👞🌙',
    title: ['The Elves and the Shoemaker', 'Người thợ giày và những chú yêu tinh'],
    cast: {
      shoemaker: { name: 'Mr Hans', vi: 'Bác thợ giày Hans', art: { kind: 'oldman', hair: '#d8d2c6', hairStyle: 'short', outfit: '#8a6446', acc: 'glasses' } },
      wife: { name: 'Mrs Hans', vi: 'Bác gái Hans', art: { kind: 'oldwoman', hair: '#d8d2c6', hairStyle: 'bun', outfit: '#d98aa8', acc: 'apron' } },
      elf: { name: 'The Elves', vi: 'Hai chú yêu tinh', art: { kind: 'elf' } },
    },
    words: [W('shoemaker', '👞', 'thợ đóng giày'), W('leather', '🟫', 'da thuộc'), W('elves', '🧝', 'những chú yêu tinh'), W('midnight', '🌙', 'nửa đêm'), W('customer', '🛍️', 'khách hàng'), W('clothes', '👕', 'quần áo'), W('grateful', '💗', 'biết ơn')],
    pages: [
      { cast: ['shoemaker', 'wife'], lines: [
        ['A kind [shoemaker] had only enough [leather] for one last pair of shoes.', 'Một bác thợ giày hiền lành chỉ còn đủ da cho đôi giày cuối cùng.'],
        ['He cut the [leather] carefully and went to bed, feeling worried.', 'Bác cắt da cẩn thận rồi đi ngủ trong lo lắng.'],
      ], pop: ['shoemaker', 'What will we do tomorrow?', 'Ngày mai chúng ta biết làm sao đây?'] },
      { cast: ['shoemaker', 'wife'], lines: [
        ['In the morning, he found a perfect pair of shoes on the table!', 'Sáng ra, bác thấy một đôi giày hoàn hảo trên bàn!'],
        ['A [customer] paid a lot of money for them, so he could buy more [leather].', 'Một vị khách trả rất nhiều tiền, nên bác mua thêm được da.'],
        ['This happened again and again, every single night.', 'Chuyện ấy cứ lặp lại, đêm nào cũng vậy.'],
      ], pop: ['wife', 'Who is helping us? Let\'s find out!', 'Ai đang giúp mình nhỉ? Cùng tìm hiểu nhé!'] },
      { cast: ['elf'], lines: [
        ['One night, they hid behind the curtain and waited until [midnight].', 'Một đêm, hai bác nấp sau rèm và chờ đến nửa đêm.'],
        ['Two tiny [elves] climbed onto the table and started sewing quickly.', 'Hai chú yêu tinh tí hon trèo lên bàn và may thoăn thoắt.'],
        ['They were wearing no [clothes] at all, and they were shivering.', 'Các chú không mặc quần áo gì cả, và đang run cầm cập.'],
      ], pop: ['elf', 'Stitch, stitch, quick, quick!', 'Khâu nào, khâu nào, nhanh lên nhanh lên!'] },
      { cast: ['wife', 'elf', 'shoemaker'], lines: [
        ['The couple felt [grateful], so they made tiny [clothes] and shoes for the [elves].', 'Hai bác thấy biết ơn nên may quần áo và giày tí hon cho các chú.'],
        ['The [elves] put them on, danced happily and never came back.', 'Các chú mặc vào, nhảy múa vui vẻ và không bao giờ quay lại.'],
        ['But the [shoemaker] was never poor again.', 'Nhưng bác thợ giày không bao giờ nghèo nữa.'],
      ], pop: ['elf', 'Thank you! We look wonderful!', 'Cảm ơn! Tụi mình trông tuyệt quá!'] },
    ],
    questions: [
      Q('Why was the shoemaker worried?', 'Vì sao bác thợ giày lo lắng?', [O('He had very little leather.'), O('He lost his glasses.'), O('His shop was closed.')], 0, 'He had only enough leather for one last pair.'),
      Q('What did he find in the morning?', 'Sáng ra bác thấy gì?', [O('a perfect pair of shoes', '👞'), O('a cat', '🐱'), O('a letter', '✉️')], 0, 'He found a perfect pair of shoes on the table.'),
      Q('When did the elves come?', 'Các chú yêu tinh đến lúc nào?', [O('at lunchtime'), O('at midnight'), O('in the afternoon')], 1, 'They waited until midnight.'),
      Q('Why were the elves shivering?', 'Vì sao các chú yêu tinh run rẩy?', [O('They had no clothes.'), O('They were scared of the cat.'), O('They were ill.')], 0, 'They were wearing no clothes at all.'),
      Q('"Grateful" means…', '"Grateful" nghĩa là…', [O('biết ơn'), O('tức giận'), O('buồn ngủ')], 0, 'Grateful = biết ơn: hai bác cảm ơn các chú bằng quần áo tí hon.'),
    ],
  },
  {
    id: 'snow-white', level: 'flyers', world: 'woods', scene: '🌲🍎🏡',
    title: ['Snow White and the Seven Dwarfs', 'Bạch Tuyết và bảy chú lùn'],
    cast: {
      snow: { name: 'Snow White', vi: 'Bạch Tuyết', art: { kind: 'girl', hair: '#1c1714', hairStyle: 'short', outfit: '#3f63c9', acc: 'bow' } },
      queen: { name: 'The Queen', vi: 'Hoàng hậu', art: { kind: 'woman', hair: '#3b2a20', hairStyle: 'long', outfit: '#6b3fa0', acc: 'crown' } },
      dwarf: { name: 'The Dwarfs', vi: 'Bảy chú lùn', art: { kind: 'oldman', hair: '#ffffff', hairStyle: 'short', outfit: '#e0463e', acc: 'pointyhat', small: true } },
    },
    words: [W('mirror', '🪞', 'chiếc gương'), W('forest', '🌲', 'khu rừng'), W('cottage', '🏡', 'căn nhà nhỏ'), W('dwarfs', '🧔', 'những chú lùn'), W('apple', '🍎', 'quả táo'), W('poisoned', '☠️', 'có độc'), W('jealous', '😠', 'ghen tị'), W('wake up', '🌅', 'tỉnh dậy')],
    pages: [
      { cast: ['queen'], lines: [
        ['The Queen had a magic [mirror] that always told the truth.', 'Hoàng hậu có một chiếc gương thần luôn nói sự thật.'],
        ['When it said Snow White was the fairest of all, the Queen became [jealous].', 'Khi gương nói Bạch Tuyết đẹp nhất, hoàng hậu trở nên ghen tị.'],
      ], pop: ['queen', 'Mirror, mirror on the wall…', 'Gương kia ngự ở trên tường…'] },
      { cast: ['snow', 'dwarf'], lines: [
        ['Snow White ran deep into the [forest] and found a tiny [cottage].', 'Bạch Tuyết chạy sâu vào rừng và tìm thấy một căn nhà nhỏ xíu.'],
        ['Seven [dwarfs] lived there. They let her stay if she helped at home.', 'Bảy chú lùn sống ở đó. Họ cho cô ở lại nếu cô phụ việc nhà.'],
        ['Every day they worked in the mines, and she kept the [cottage] tidy.', 'Mỗi ngày các chú làm việc trong mỏ, còn cô giữ căn nhà gọn gàng.'],
      ], pop: ['dwarf', 'Hi-ho! Welcome to our home!', 'Hi-hô! Chào mừng đến nhà tụi tớ!'] },
      { cast: ['queen', 'snow'], lines: [
        ['The Queen dressed as an old woman and brought a shiny red [apple].', 'Hoàng hậu giả làm bà lão và mang theo một quả táo đỏ bóng.'],
        ['The [apple] was [poisoned]. Snow White took one bite and fell asleep.', 'Quả táo có độc. Bạch Tuyết cắn một miếng và ngủ thiếp đi.'],
        ['The [dwarfs] were heartbroken when they came home.', 'Các chú lùn đau lòng khi trở về nhà.'],
      ], pop: ['dwarf', 'Oh no! Snow White, please wake up!', 'Ôi không! Bạch Tuyết ơi, tỉnh lại đi!'] },
      { cast: ['snow', 'dwarf'], lines: [
        ['A prince was riding through the [forest] and heard their story.', 'Một hoàng tử cưỡi ngựa qua rừng và nghe câu chuyện của họ.'],
        ['When the coach moved, the piece of [apple] fell out and she began to [wake up].', 'Khi cỗ xe lắc, miếng táo rơi ra và cô bắt đầu tỉnh dậy.'],
        ['Everyone cheered, and the [jealous] Queen was never seen again.', 'Mọi người reo hò, còn hoàng hậu ghen tị không bao giờ xuất hiện nữa.'],
      ], pop: ['snow', 'Thank you, my dear friends!', 'Cảm ơn các bạn thân yêu!'] },
    ],
    questions: [
      Q('What did the magic mirror always do?', 'Chiếc gương thần luôn làm gì?', [O('It told the truth.'), O('It sang songs.'), O('It told lies.')], 0, 'It always told the truth.'),
      Q('Why did the Queen become jealous?', 'Vì sao hoàng hậu ghen tị?', [O('Snow White was the fairest.'), O('Snow White was rich.'), O('Snow White could fly.')], 0, 'The mirror said Snow White was the fairest of all.'),
      Q('How many dwarfs lived in the cottage?', 'Có bao nhiêu chú lùn?', [O('five'), O('six'), O('seven')], 2, 'Seven dwarfs lived there.'),
      Q('What was wrong with the apple?', 'Quả táo có vấn đề gì?', [O('It was poisoned.', '☠️'), O('It was green.', '🍏'), O('It was too big.', '🍉')], 0, 'The apple was poisoned.'),
      Q('How did Snow White wake up?', 'Bạch Tuyết tỉnh lại thế nào?', [O('The piece of apple fell out.'), O('A bird sang.'), O('It started raining.')], 0, 'When the coach moved, the piece of apple fell out.'),
    ],
  },
  {
    id: 'princess-pea', level: 'flyers', world: 'castle', scene: '🏰⛈️🛏️',
    title: ['The Princess and the Pea', 'Nàng công chúa và hạt đậu'],
    cast: {
      princess: { name: 'Princess Rosa', vi: 'Công chúa Rosa', art: { kind: 'girl', hair: '#a0522d', hairStyle: 'long', outfit: '#ff7aa8', acc: 'tiara' } },
      queen: { name: 'The Old Queen', vi: 'Hoàng thái hậu', art: { kind: 'oldwoman', hair: '#e8e4dc', hairStyle: 'bun', outfit: '#6b3fa0', acc: 'crown' } },
      prince: { name: 'Prince Leo', vi: 'Hoàng tử Leo', art: { kind: 'boy', hair: '#3b2a20', hairStyle: 'short', outfit: '#2f8f83', acc: 'crown' } },
    },
    words: [W('storm', '⛈️', 'cơn bão'), W('princess', '👸', 'công chúa'), W('pea', '🟢', 'hạt đậu'), W('mattress', '🛏️', 'tấm nệm'), W('soaking wet', '💦', 'ướt sũng'), W('uncomfortable', '😣', 'khó chịu'), W('sensitive', '🪶', 'nhạy cảm')],
    pages: [
      { cast: ['prince', 'queen'], lines: [
        ['A prince wanted to marry a real [princess], but finding one was difficult.', 'Một hoàng tử muốn cưới một nàng công chúa thật, nhưng tìm được thật khó.'],
        ['One evening, during a terrible [storm], someone knocked at the castle gate.', 'Một tối, giữa cơn bão dữ dội, có người gõ cổng lâu đài.'],
      ], pop: ['prince', 'Who could be outside in this weather?', 'Ai lại ở ngoài trời thế này nhỉ?'] },
      { cast: ['princess'], lines: [
        ['A young woman stood there, [soaking wet], and said she was a [princess].', 'Một cô gái đứng đó, ướt sũng, và nói mình là công chúa.'],
        ['Nobody believed her, but the old queen had a clever idea.', 'Không ai tin, nhưng hoàng thái hậu có một ý hay.'],
      ], pop: ['princess', 'May I stay until the storm is over?', 'Cho tôi trú lại đến khi tạnh bão được không?'] },
      { cast: ['queen'], lines: [
        ['She put one tiny [pea] on the bed.', 'Bà đặt một hạt đậu nhỏ xíu lên giường.'],
        ['Then she piled twenty [mattress|mattresses] on top of it.', 'Rồi bà chồng hai mươi tấm nệm lên trên.'],
        ['"Only a real [princess] would be [sensitive] enough to feel it," she whispered.', '"Chỉ công chúa thật mới đủ nhạy cảm để cảm thấy nó," bà thì thầm.'],
      ], pop: ['queen', 'Let\'s see in the morning…', 'Sáng mai sẽ rõ thôi…'] },
      { cast: ['princess', 'prince', 'queen'], lines: [
        ['In the morning, the girl said she had slept terribly.', 'Sáng ra, cô gái nói mình ngủ rất tệ.'],
        ['"Something hard made me feel [uncomfortable] all night!"', '"Có gì đó cứng làm tôi khó chịu cả đêm!"'],
        ['Everyone knew she was a real [princess], and the prince was delighted.', 'Ai cũng biết cô là công chúa thật, và hoàng tử vô cùng vui sướng.'],
      ], pop: ['princess', 'I didn\'t sleep a wink!', 'Cả đêm tôi chẳng chợp mắt được!'] },
    ],
    questions: [
      Q('What was the weather like that evening?', 'Tối hôm đó thời tiết thế nào?', [O('There was a storm.', '⛈️'), O('It was sunny.', '☀️'), O('It was snowing.', '❄️')], 0, 'During a terrible storm, someone knocked.'),
      Q('How did the young woman look?', 'Cô gái trông thế nào?', [O('soaking wet'), O('very dirty'), O('very sleepy')], 0, 'She stood there, soaking wet.'),
      Q('What did the queen put under the mattresses?', 'Hoàng thái hậu đặt gì dưới nệm?', [O('a pea', '🟢'), O('a stone', '🪨'), O('a key', '🔑')], 0, 'She put one tiny pea on the bed.'),
      Q('How many mattresses were there?', 'Có bao nhiêu tấm nệm?', [O('twelve'), O('twenty'), O('two')], 1, 'She piled twenty mattresses on top.'),
      Q('Why did everyone believe she was a real princess?', 'Vì sao mọi người tin cô là công chúa thật?', [O('She felt the pea.'), O('She had a crown.'), O('She sang beautifully.')], 0, 'She was sensitive enough to feel the tiny pea.'),
    ],
  },
];

export const levelNames = { starters: 'Starters', movers: 'Movers', flyers: 'Flyers' };
