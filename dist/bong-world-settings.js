// Expandable settings for Bông's everyday learning world.
// Scenes use the site's original block-avatar illustrations; profile photos can
// be added later without changing location, quest, or progress data.
const pair = (en, vi) => [en, vi];

const people = [
  { id: 'bong', name: 'Bông', age: 7, role: 'team leader', roleVi: 'trưởng nhóm', kind: 'girl', colour: '#ed8db5', outfit: 'rose-gown' },
  { id: 'thinh', name: 'Thịnh', age: 7, role: 'explorer', roleVi: 'bạn đồng hành khám phá', kind: 'boy', colour: '#48a9d5', outfit: 'royal-suit' },
  { id: 'mai-teacher', name: 'Cô Mai', age: 32, role: 'teacher', roleVi: 'cô giáo kể chuyện', kind: 'girl', colour: '#8a71c2', outfit: 'royal-suit' },
  { id: 'nam-chef', name: 'Chú Nam', age: 35, role: 'chef', roleVi: 'đầu bếp thân thiện', kind: 'boy', colour: '#e99b45', outfit: 'royal-suit' },
  { id: 'linh-doctor', name: 'Bác sĩ Linh', age: 29, role: 'doctor', roleVi: 'bác sĩ tận tâm', kind: 'girl', colour: '#61b7ac', outfit: 'rose-gown' },
  { id: 'ba-bong', name: 'Ba của Bông', age: 38, role: 'parent', roleVi: 'người cha luôn lắng nghe', kind: 'boy', colour: '#5796c7', outfit: 'royal-suit' },
  { id: 'me-bong', name: 'Mẹ của Bông', age: 36, role: 'parent', roleVi: 'người mẹ luôn quan tâm', kind: 'girl', colour: '#d77eaa', outfit: 'rose-gown' },
  { id: 'an-librarian', name: 'An', age: 26, role: 'librarian', roleVi: 'bạn thủ thư mê sách', kind: 'boy', colour: '#8b77c9', outfit: 'royal-suit' },
  { id: 'vy-friend', name: 'Vy', age: 8, role: 'classmate', roleVi: 'bạn học sáng tạo', kind: 'girl', colour: '#ecaa57', outfit: 'rose-gown' },
  { id: 'kai-friend', name: 'Kai', age: 8, role: 'classmate', roleVi: 'bạn học thích giúp đỡ', kind: 'boy', colour: '#55aa76', outfit: 'royal-suit' },
  { id: 'hoa-ranger', name: 'Cô Hoa', age: 31, role: 'park ranger', roleVi: 'người chăm sóc công viên', kind: 'girl', colour: '#5ca66b', outfit: 'rose-gown' },
  { id: 'minh-neighbour', name: 'Chú Minh', age: 42, role: 'town helper', roleVi: 'người giúp khu phố', kind: 'boy', colour: '#ce8050', outfit: 'royal-suit' },
];

const rawLocations = [
  {
    id: 'town-kitchen', place: 'restaurant', title: ['The Teamwork Café', 'Quán ăn Đồng Đội'], npc: 'Chú Nam', cast: ['nam-chef', 'thinh', 'vy-friend'], icon: '🍽️', palette: ['#ffbd75', '#e77369'],
    story: ['Bông and Thịnh visit the café. The team plans a snack, checks what each friend can eat, and shares the jobs.', 'Bông và Thịnh đến quán ăn. Cả đội chọn món, hỏi bạn ăn được gì rồi chia việc chuẩn bị.'],
    fact: ['Ask about allergies and preferences before sharing food.', 'Hãy hỏi về dị ứng và sở thích trước khi chia đồ ăn.'],
    virtue: ['Care and respect', 'Quan tâm và tôn trọng', 'We ask first so everyone can enjoy a safe meal.', 'Mình hỏi trước để mọi người cùng ăn an toàn.'],
    quiz: ['What should the team do before sharing a snack?', 'Đội nên làm gì trước khi chia món ăn?', [['Ask what each friend can eat', 'Hỏi mỗi bạn ăn được gì'], ['Choose for everyone', 'Tự chọn thay mọi người'], ['Hide the food', 'Giấu món ăn']], 0],
    turns: [['What would you like to eat?', 'Con muốn ăn món gì?', 'I would like fruit and bread, please.', 'Mình muốn trái cây và bánh mì ạ.'], ['How can the team help?', 'Cả đội có thể giúp thế nào?', 'I can set the table while Thịnh brings the cups.', 'Mình dọn bàn, Thịnh mang cốc.'], ['What should we ask first?', 'Mình nên hỏi điều gì trước?', 'We should ask about food allergies.', 'Mình nên hỏi về dị ứng thức ăn.']],
    branches: [['The café has one last apple. What is a fair choice?', 'Quán chỉ còn một quả táo. Chọn sao cho công bằng?', [['Ask who would like to share it', 'Hỏi ai muốn chia sẻ'], ['Take it without asking', 'Lấy luôn không hỏi']], 0], ['A friend drops a spoon. What do you do?', 'Bạn làm rơi thìa. Con làm gì?', [['Tell the grown-up and get a clean spoon', 'Báo người lớn, lấy thìa sạch'], ['Put it back on the table', 'Đặt lại lên bàn']], 0]],
  },
  {
    id: 'town-school', place: 'school', title: ['The Story School', 'Trường Kể Chuyện'], npc: 'Cô Mai', cast: ['mai-teacher', 'thinh', 'vy-friend', 'kai-friend'], icon: '🏫', palette: ['#79c8ed', '#8a80d4'],
    story: ['Bông and Thịnh help their class make a picture story. They listen to every idea and give each teammate a job.', 'Bông và Thịnh cùng lớp làm truyện tranh. Hai bạn lắng nghe mọi ý tưởng và chia việc cho từng bạn.'],
    fact: ['A good team makes room for every voice and asks before taking turns.', 'Một đội tốt dành chỗ cho mọi ý kiến và biết chờ đến lượt.'],
    virtue: ['Teamwork', 'Tinh thần đồng đội', 'We listen, share jobs, and help one another finish.', 'Mình lắng nghe, chia việc và giúp nhau hoàn thành.'],
    quiz: ['What helps a team make a story?', 'Điều gì giúp đội cùng làm truyện?', [['Listen to everyone’s ideas', 'Lắng nghe ý kiến mọi người'], ['Let one person decide everything', 'Để một người quyết định hết'], ['Ignore the pictures', 'Bỏ qua tranh']], 0],
    turns: [['Invite a friend to add an idea.', 'Mời bạn góp một ý tưởng.', 'Would you like to choose the story animal?', 'Bạn muốn chọn con vật trong truyện không?'], ['How can you share the jobs?', 'Con chia việc thế nào?', 'I can draw while Thịnh writes the title.', 'Mình vẽ còn Thịnh viết tên truyện.'], ['What do good teammates do?', 'Đồng đội tốt làm gì?', 'We listen and help each other.', 'Mình lắng nghe và giúp đỡ nhau.']],
    branches: [['Vy is quiet. How can you include her?', 'Vy đang im lặng. Con có thể mời bạn thế nào?', [['Ask kindly if she wants to share an idea', 'Nhẹ nhàng hỏi bạn có muốn góp ý không'], ['Choose for her', 'Chọn thay bạn']], 0], ['Two friends want the same job. What next?', 'Hai bạn cùng muốn làm một việc. Tiếp theo sao?', [['Talk and agree on a fair turn', 'Cùng bàn để chia lượt công bằng'], ['Stop the project', 'Dừng cả dự án']], 0]],
  },
  {
    id: 'town-pets', place: 'hospital', title: ['The Caring Health Clinic', 'Phòng Khám Sức Khỏe'], npc: 'Bác sĩ Linh', cast: ['linh-doctor', 'thinh', 'me-bong'], icon: '🏥', palette: ['#78d4c5', '#79a9ed'],
    story: ['Bông and Thịnh visit the clinic with a grown-up. They describe how a toy patient feels and listen to the doctor’s advice.', 'Bông và Thịnh cùng người lớn đến phòng khám. Hai bạn kể về chú thú bông bị mệt rồi lắng nghe bác sĩ.'],
    fact: ['For a real health worry, tell a trusted adult and follow a health professional’s advice.', 'Khi lo về sức khỏe thật, hãy nói với người lớn tin cậy và nghe chuyên gia y tế.'],
    virtue: ['Honesty', 'Trung thực', 'Clear and truthful details help trusted adults understand how to help.', 'Kể thật và rõ giúp người lớn hiểu cách hỗ trợ.'],
    quiz: ['Who can help with a real health concern?', 'Ai có thể giúp khi lo về sức khỏe thật?', [['A trusted adult and health professional', 'Người lớn tin cậy và chuyên gia y tế'], ['A guess from a game', 'Đoán trong trò chơi'], ['No one', 'Không ai']], 0],
    turns: [['How does the toy patient feel?', 'Bệnh nhân thú bông cảm thấy thế nào?', 'The toy feels tired and needs a rest.', 'Bạn thú bông mệt và cần nghỉ.'], ['Who can you tell when you feel unwell?', 'Khi thấy không khỏe con có thể nói với ai?', 'I can tell my grown-up.', 'Con có thể nói với người lớn.'], ['What can we do while we wait?', 'Mình có thể làm gì khi chờ?', 'We can sit quietly with our grown-up.', 'Mình ngồi yên cùng người lớn.']],
    branches: [['You feel worried but do not know why. What can you do?', 'Con lo lắng nhưng chưa biết vì sao. Con làm gì?', [['Tell a trusted grown-up how you feel', 'Nói với người lớn tin cậy về cảm giác của con'], ['Keep it secret', 'Giữ bí mật']], 0], ['Your friend gives health advice from a video. What next?', 'Bạn kể lời khuyên sức khỏe từ video. Tiếp theo sao?', [['Check with a trusted adult or health professional', 'Hỏi người lớn tin cậy hoặc chuyên gia y tế'], ['Try it right away', 'Làm theo ngay']], 0]],
  },
  {
    id: 'town-boutique', place: 'bookstore', title: ['The Little Bookshop', 'Nhà Sách Nhỏ'], npc: 'An', cast: ['an-librarian', 'thinh', 'vy-friend'], icon: '📚', palette: ['#e9b973', '#ba87d8'],
    story: ['Bông and Thịnh visit a bookshop with a small coin budget. They compare a book they need with a toy they want and save for a goal.', 'Bông và Thịnh đến nhà sách với số xu có hạn. Hai bạn so sánh cuốn sách cần mua với món đồ muốn mua và để dành cho mục tiêu.'],
    fact: ['A budget helps us plan. A need is important now; a want can wait while we save.', 'Ngân sách giúp mình lên kế hoạch. Nhu cầu cần dùng; mong muốn có thể đợi để tiết kiệm.'],
    virtue: ['Wise saving', 'Tiết kiệm thông minh', 'We plan our coins, choose what matters, and save for a goal.', 'Mình tính số xu, chọn điều quan trọng và để dành cho mục tiêu.'],
    quiz: ['You have 10 coins. A storybook costs 7 and a toy costs 6. What is a wise plan?', 'Con có 10 xu. Sách giá 7 xu, đồ chơi giá 6 xu. Kế hoạch nào hợp lý?', [['Buy the book you need and save 3 coins', 'Mua sách cần dùng và để dành 3 xu'], ['Buy both for 13 coins', 'Mua cả hai với 13 xu'], ['Spend all coins without checking', 'Tiêu hết mà không xem giá']], 0],
    turns: [['What do you need for reading today?', 'Hôm nay con cần gì để đọc?', 'I need a book about animals, please.', 'Con cần một cuốn sách về động vật ạ.'], ['How many coins will you save?', 'Con sẽ để dành bao nhiêu xu?', 'I will save three coins for my goal.', 'Con sẽ để dành ba xu cho mục tiêu.'], ['Is the toy a need or a want today?', 'Hôm nay đồ chơi là nhu cầu hay mong muốn?', 'It is a want. I can save for it.', 'Đó là mong muốn. Con có thể tiết kiệm để mua.']],
    branches: [['You want a toy, but your goal is a book. What do you choose?', 'Con muốn đồ chơi nhưng đang dành dụm mua sách. Con chọn gì?', [['Save the coins for the book goal', 'Để dành xu cho mục tiêu mua sách'], ['Spend all the coins now', 'Tiêu hết xu ngay']], 0], ['A friend has fewer coins for a shared book. What is fair?', 'Bạn có ít xu hơn để mua sách chung. Cách nào công bằng?', [['Plan together and choose within the shared budget', 'Cùng lên kế hoạch trong ngân sách chung'], ['Make the friend pay more', 'Bắt bạn trả thêm']], 0]],
  },
  {
    id: 'town-park', place: 'park', title: ['The Friendship Park', 'Công Viên Tình Bạn'], npc: 'Cô Hoa', cast: ['hoa-ranger', 'thinh', 'kai-friend'], icon: '🌳', palette: ['#8bd18b', '#75c8d4'],
    story: ['Bông and Thịnh find a lost water bottle in the park. The team checks for clues and asks the park ranger for help.', 'Bông và Thịnh thấy bình nước thất lạc trong công viên. Cả đội tìm manh mối và nhờ cô quản lý giúp.'],
    fact: ['Taking turns and asking a trusted helper can keep a shared place safe and welcoming.', 'Chờ đến lượt và nhờ người phụ trách giúp nơi chung an toàn, thân thiện.'],
    virtue: ['Responsibility', 'Tinh thần trách nhiệm', 'We care for shared places and ask a grown-up to help return lost things.', 'Mình chăm sóc nơi chung và nhờ người lớn giúp trả đồ thất lạc.'],
    quiz: ['What should you do with a bottle you find?', 'Con nên làm gì với chiếc bình tìm thấy?', [['Give it to the park ranger or trusted adult', 'Đưa cho cô quản lý hoặc người lớn tin cậy'], ['Take it home', 'Mang về nhà'], ['Hide it', 'Giấu đi']], 0],
    turns: [['Where did you find the bottle?', 'Con tìm thấy bình ở đâu?', 'I found it beside the park bench.', 'Con thấy bình cạnh ghế công viên.'], ['Who can help find its owner?', 'Ai có thể giúp tìm chủ bình?', 'The park ranger can help us.', 'Cô quản lý công viên có thể giúp.'], ['How can friends share the swing?', 'Các bạn chia lượt chơi xích đu sao?', 'We can take turns and wait safely.', 'Mình thay phiên và chờ an toàn.']],
    branches: [['A friend is waiting for the swing. What is fair?', 'Một bạn đang đợi xích đu. Làm sao công bằng?', [['Finish your turn, then invite the friend', 'Chơi hết lượt rồi mời bạn'], ['Keep the swing all afternoon', 'Chiếm xích đu cả buổi']], 0], ['You see litter near the flowers. What can you do?', 'Con thấy rác cạnh khóm hoa. Con làm gì?', [['Tell a grown-up and use a safe bin', 'Báo người lớn và bỏ vào thùng an toàn'], ['Touch anything sharp', 'Chạm vào vật sắc']], 0]],
  },
  {
    id: 'town-farm', place: 'home', title: ['Bông and Thịnh’s Home', 'Ngôi Nhà Của Bông Và Thịnh'], npc: 'Ba của Bông', cast: ['ba-bong', 'me-bong', 'bong', 'thinh'], icon: '🏠', palette: ['#f1bc76', '#7abbdc'],
    story: ['At home, Bông and Thịnh plan a calm study corner. They ask what the family needs and share the tidy-up jobs.', 'Ở nhà, Bông và Thịnh cùng sắp góc học tập yên tĩnh. Hai bạn hỏi gia đình cần gì và chia việc dọn dẹp.'],
    fact: ['A shared plan helps people care for a home together.', 'Cùng lên kế hoạch giúp mọi người chăm sóc nhà cửa.'],
    virtue: ['Gratitude', 'Lòng biết ơn', 'We notice the help we receive and say thank you.', 'Mình nhận ra sự giúp đỡ và nói lời cảm ơn.'],
    quiz: ['How can the children help at home?', 'Các bạn nhỏ giúp ở nhà thế nào?', [['Ask what is needed and share a safe job', 'Hỏi việc cần làm và chia việc an toàn'], ['Leave every task for one person', 'Để một người làm hết'], ['Use things without asking', 'Dùng đồ mà không hỏi']], 0],
    turns: [['Where should we put the books?', 'Mình để sách ở đâu?', 'Let us put them on the low shelf.', 'Mình đặt lên kệ thấp nhé.'], ['Which job can you do together?', 'Hai bạn có thể cùng làm việc gì?', 'We can tidy the table together.', 'Mình cùng dọn bàn nhé.'], ['What can you say to thank someone?', 'Con nói gì để cảm ơn ai đó?', 'Thank you for helping me.', 'Cảm ơn vì đã giúp con.']],
    branches: [['You disagree about the study corner. What helps?', 'Hai bạn chưa thống nhất góc học. Điều gì giúp?', [['Listen to both ideas and try a small plan', 'Nghe cả hai ý rồi thử kế hoạch nhỏ'], ['Shout until one person gives in', 'La hét đến khi người kia chịu']], 0], ['You spill water near a plug. What next?', 'Con làm đổ nước gần ổ điện. Tiếp theo sao?', [['Step away and tell a grown-up', 'Tránh xa và báo người lớn'], ['Touch the plug to clean it', 'Chạm ổ điện để lau']], 0]],
  },
  {
    id: 'town-office', place: 'workplace', title: ['The Helpful Office', 'Văn Phòng Cùng Giúp'], npc: 'Chú Minh', cast: ['minh-neighbour', 'thinh', 'mai-teacher'], icon: '🏢', palette: ['#82b6ed', '#9d9ae0'],
    story: ['Bông and Thịnh visit a family-friendly office open day. They help a team sort reusable supplies and make a simple meeting plan.', 'Bông và Thịnh thăm ngày mở cửa văn phòng. Hai bạn giúp đội sắp đồ dùng tái sử dụng và lên kế hoạch họp đơn giản.'],
    fact: ['Clear roles and respectful turn-taking help a group solve a task.', 'Phân vai rõ và chờ lượt lịch sự giúp cả nhóm hoàn thành việc.'],
    virtue: ['Patience', 'Lòng kiên nhẫn', 'We pause, listen, and take one step at a time.', 'Mình bình tĩnh, lắng nghe và làm từng bước.'],
    quiz: ['What helps a team meeting?', 'Điều gì giúp buổi họp nhóm hiệu quả?', [['Listen and take turns', 'Lắng nghe và chờ lượt'], ['Talk over everyone', 'Nói át mọi người'], ['Forget the plan', 'Quên kế hoạch']], 0],
    turns: [['What job would you like to try?', 'Con muốn thử công việc gì?', 'I would like to organise the picture cards.', 'Con muốn sắp xếp thẻ tranh.'], ['How can you ask for help?', 'Con nhờ giúp đỡ thế nào?', 'Could you show me the first step, please?', 'Chú chỉ con bước đầu tiên nhé?'], ['How do we share ideas?', 'Mình chia sẻ ý tưởng ra sao?', 'We can take turns and listen.', 'Mình thay phiên và lắng nghe.']],
    branches: [['The plan is running late. What can help?', 'Kế hoạch đang chậm. Điều gì giúp?', [['Choose the next small step together', 'Cùng chọn bước nhỏ tiếp theo'], ['Blame a teammate', 'Đổ lỗi cho bạn']], 0], ['A teammate has another idea. What do you do?', 'Đồng đội có ý khác. Con làm gì?', [['Listen and compare both ideas', 'Lắng nghe và so sánh hai ý'], ['Ignore the teammate', 'Bỏ qua bạn']], 0]],
  },
  {
    id: 'town-square', place: 'town-square', title: ['The Kindness Town Square', 'Quảng Trường Tử Tế'], npc: 'Chú Minh', cast: ['minh-neighbour', 'bong', 'thinh', 'vy-friend', 'kai-friend'], icon: '🏙️', palette: ['#f1cf76', '#82c8c5'],
    story: ['Bông and Thịnh help neighbours prepare a little town fair. They make a welcoming sign, share jobs, and save some coins for a community garden.', 'Bông và Thịnh giúp hàng xóm chuẩn bị hội chợ. Hai bạn làm biển chào mừng, chia việc và để dành xu cho vườn chung.'],
    fact: ['A community grows when people contribute, ask questions, and include one another.', 'Cộng đồng tốt lên khi mọi người đóng góp, hỏi han và đón nhận nhau.'],
    virtue: ['Generosity', 'Lòng sẻ chia', 'We share time and ideas while respecting what each person can give.', 'Mình chia sẻ thời gian, ý tưởng và tôn trọng điều mỗi người góp được.'],
    quiz: ['What makes a town fair welcoming?', 'Điều gì giúp hội chợ chào đón mọi người?', [['Give everyone a useful way to join', 'Tạo cách tham gia phù hợp cho mọi người'], ['Let one person do every job', 'Để một người làm mọi việc'], ['Spend all the shared coins', 'Tiêu hết xu chung']], 0],
    turns: [['How can you welcome a neighbour?', 'Con chào đón hàng xóm thế nào?', 'Hello! Would you like to help us make a sign?', 'Xin chào! Cô/chú cùng làm biển nhé?'], ['What can the team do with its coins?', 'Đội có thể làm gì với số xu?', 'We can save some coins for the garden.', 'Mình có thể để dành xu cho khu vườn.'], ['How can everyone take part?', 'Làm sao để mọi người cùng tham gia?', 'We can ask what each person would enjoy.', 'Mình hỏi mỗi người thích làm gì.']],
    branches: [['There are two jobs left and three helpers. What is fair?', 'Còn hai việc và ba người giúp. Sao cho công bằng?', [['Ask what each person wants and share the turns', 'Hỏi mọi người muốn gì và chia lượt'], ['Choose only your best friend', 'Chỉ chọn bạn thân']], 0], ['The team has saved coins for a garden. What next?', 'Đội đã để dành xu cho vườn. Tiếp theo sao?', [['Agree together on the garden supplies', 'Cùng thống nhất vật dụng cho vườn'], ['Spend the coins secretly', 'Tự ý tiêu xu']], 0]],
  },
];

const makeMission = (x) => ({
  id: x.id, title: x.title, npc: x.npc, story: x.story, fact: x.fact,
  customWorld: true,
  build: x.title, place: x.place, locationIcon: x.icon, palette: x.palette,
  cast: x.cast, branches: x.branches,
  openingDialogue: [
    { speaker: x.npc, line: pair(`Hello, ${x.id === 'town-school' ? 'Bông' : 'friends'}! Can you help our team today?`, `Xin chào! Con giúp cả đội hôm nay nhé?`) },
    { speaker: 'PLAYER', line: pair('Yes! Let us listen, share ideas, and choose a kind plan.', 'Được ạ! Mình cùng lắng nghe, chia ý tưởng và chọn kế hoạch tử tế nhé.') },
  ],
  virtue: { name: pair(...x.virtue.slice(0, 2)), meaning: pair(x.virtue[2], x.virtue[3]), example: pair('Try this kind action today.', 'Hôm nay con thử làm một việc tốt nhé.') },
  quiz: { q: pair(x.quiz[0], x.quiz[1]), options: x.quiz[2].map(o => pair(...o)), correct: x.quiz[3] },
  turns: x.turns.map((t, i) => ({ id: `${x.id}-${i}`, prompt: pair(t[0], t[1]), model: pair(t[2], t[3]), reply: pair(i === 2 ? 'Thank you for helping our team. Let us remember the kind choice we made today!' : 'Thank you for sharing your idea. Let us listen and plan together!', i === 2 ? 'Cảm ơn con đã giúp cả đội. Mình cùng nhớ lựa chọn tử tế hôm nay nhé!' : 'Cảm ơn con đã chia sẻ ý tưởng. Mình cùng lắng nghe và lên kế hoạch nhé!') })),
});

export const bongWorldSettings = {
  id: 'bong-town', title: "Bông's Neighbourhood", style: 'bright-soft-block-world',
  protagonists: { girl: { name: 'Bông', image: 'generated-avatar', avatarKind: 'girl' }, boy: { name: 'Thịnh', image: 'generated-avatar', avatarKind: 'boy' } },
  locations: rawLocations.map(({ id, place, title, npc, cast, icon, palette }) => ({ id, place, title, npc, cast, icon, palette })).sort((a, b) => { const rank = x => { const i = ['school', 'bookstore', 'park'].indexOf(x.place); return i < 0 ? 10 : i; }; return rank(a) - rank(b); }),
  characters: people,
  skills: ['teamwork', 'problem-solving', 'financial-literacy', 'virtues'],
  missions: rawLocations.map(makeMission),
};

export function bongLocationArt(mission) {
  const [sky] = mission.palette || ['#b8e9fa', '#8b9ce0'];
  const safeId = String(mission.id || 'scene').replace(/[^a-z0-9_-]/gi, '');
  const placeBits = {
    restaurant: '<path d="M190 195h260v140H190z" fill="#fff1d8" stroke="#725276" stroke-width="7"/><path d="M170 195h300l-18-65H190z" fill="#ed796c" stroke="#725276" stroke-width="7"/><path d="M190 130h56v65h-56m112-65h56v65h-56m112-65h-56v65h56" fill="#fff"/><path d="M220 248h65v87h-65m132-87h62v87h-62" fill="#89c9db" stroke="#725276" stroke-width="6"/><circle cx="336" cy="270" r="29" fill="#ffc76e"/>',
    school: '<path d="M170 155 320 82l150 73v180H170z" fill="#fff3cf" stroke="#725276" stroke-width="7"/><path d="M145 160 320 65l175 95" fill="none" stroke="#e88971" stroke-width="24" stroke-linejoin="round"/><path d="M210 190h63v62h-63m157-62h63v62h-63" fill="#91d9ed" stroke="#725276" stroke-width="6"/><path d="M290 245h60v90h-60z" fill="#9c70aa"/><path d="M320 68V30h74l-18 20 18 18h-74" fill="#f5cb68"/>',
    hospital: '<path d="M178 137h284v198H178z" fill="#f4fff9" stroke="#607d91" stroke-width="7"/><path d="M275 87h90v74h-90z" fill="#e7fff7" stroke="#607d91" stroke-width="7"/><path d="M313 101h15v23h23v15h-23v23h-15v-23h-23v-15h23z" fill="#ea767c"/><path d="M210 205h54v54h-54m146-54h54v54h-54" fill="#a6dff0" stroke="#607d91" stroke-width="5"/><path d="M292 275h56v60h-56z" fill="#79b99d"/>',
    bookstore: '<path d="M175 138h290v197H175z" fill="#fff1d2" stroke="#725276" stroke-width="7"/><path d="M155 140h330l-35-62H190z" fill="#9072bd" stroke="#725276" stroke-width="7"/><path d="M205 180h230v18H205zm0 62h230v18H205z" fill="#b17e58"/><path d="M218 150h32v29h-32m45-29h32v29h-32m46-29h32v29h-32m46-29h32v29h-32m-164 49h31v31h-31m45-31h31v31h-31m46-31h31v31h-31m46-31h31v31h-31" fill="#eea95e" stroke="#fff8e8" stroke-width="4"/><path d="M290 287h62v48h-62z" fill="#8d6f9c"/>',
    park: '<path d="M78 325h485" stroke="#d7a86d" stroke-width="30" stroke-linecap="round"/><path d="M157 251v82m96-82v82m-111-69h126m-116-13 104 28" stroke="#a36e48" stroke-width="9" stroke-linecap="round"/><path d="M421 188v132" stroke="#755341" stroke-width="20"/><circle cx="420" cy="154" r="68" fill="#79c780"/><circle cx="385" cy="162" r="38" fill="#95d58c"/><circle cx="455" cy="155" r="42" fill="#68b977"/><path d="M330 335h150" stroke="#83644f" stroke-width="10"/>',
    home: '<path d="M175 171h290v164H175z" fill="#ffefcf" stroke="#725276" stroke-width="7"/><path d="m145 176 175-112 175 112" fill="#e88f70" stroke="#725276" stroke-width="10" stroke-linejoin="round"/><path d="M210 202h65v58h-65m145-58h65v58h-65" fill="#9bdbeb" stroke="#725276" stroke-width="6"/><path d="M290 257h60v78h-60z" fill="#9a7256"/><circle cx="338" cy="300" r="4" fill="#f8d36f"/>',
    workplace: '<path d="M185 88h270v247H185z" fill="#d7ebfa" stroke="#536c8a" stroke-width="8"/><path d="M205 111h230v48H205z" fill="#8c76bd"/><path d="M218 183h48v48h-48m74-48h48v48h-48m74-48h48v48h-48m-196 26h48v48h-48m74-48h48v48h-48m74-48h48v48h-48" fill="#fff2c9" stroke="#7694b1" stroke-width="5"/><path d="M290 288h60v47h-60" fill="#8e75af"/>',
    'town-square': '<ellipse cx="322" cy="305" rx="173" ry="28" fill="#b9d9ec"/><path d="M190 292h264l-23 42H212z" fill="#82bdd5" stroke="#638aa1" stroke-width="6"/><path d="M322 279V145m0 83q-65-49-63-101 61 12 63 77m5 24q66-51 62-103-61 13-62 79" fill="none" stroke="#79c988" stroke-width="13" stroke-linecap="round"/><circle cx="322" cy="139" r="16" fill="#ffe084"/>'
  }[mission.place] || '<path d="M190 150h260v185H190z" fill="#fff0cf" stroke="#725276" stroke-width="7"/>';
  const title = mission.title?.[1] || 'Thế giới của Bông';
  return `<div class="bong-location-art" role="img" aria-label="Tranh minh họa khối 3D: ${title}"><svg viewBox="0 0 640 390" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="bong-sky-${safeId}" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="#f7f1ff"/></linearGradient><linearGradient id="bong-ground-${safeId}" x2="0" y2="1"><stop stop-color="#9add9e"/><stop offset="1" stop-color="#69bd85"/></linearGradient><filter id="bong-shadow-${safeId}"><feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#35445a" flood-opacity=".22"/></filter></defs><rect width="640" height="390" fill="url(#bong-sky-${safeId})"/><circle cx="525" cy="67" r="33" fill="#ffe68c"/><path d="M0 246q132-72 245-17 131-77 249-8 78-35 146-12v181H0z" fill="#abdca2"/><path d="M0 300q180-60 335-10 136-42 305 2v98H0z" fill="url(#bong-ground-${safeId})"/><path d="M0 365q164-68 321-14 171-56 319-2" fill="none" stroke="#efd59c" stroke-width="27"/><g filter="url(#bong-shadow-${safeId})">${placeBits}</g><g fill="#fff7dc"><circle cx="68" cy="202" r="5"/><circle cx="566" cy="230" r="6"/><path d="m88 151 8-19 8 19 19 8-19 8-8 19-8-19-19-8z"/></g><rect x="18" y="18" width="245" height="40" rx="20" fill="#ffffffd9"/><text x="38" y="45" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#49395f">${mission.locationIcon || '✨'} ${title}</text></svg></div>`;
}

export function applyBongWorldSettings(books) {
  const book = books.find(b => b.id === bongWorldSettings.id);
  if (!book) return;
  // Keep the six original quest IDs so existing children's progress remains usable.
  book.title = ["Bông's Neighbourhood Adventures", 'Thế giới khám phá của Bông và Thịnh'];
  book.cast = 'Bông · Thịnh · friends and neighbours';
  book.intro = ['Explore eight friendly places with Bông and Thịnh. Talk, solve little problems, save coins, and learn how kind choices help a community.', 'Cùng Bông và Thịnh khám phá tám địa điểm thân thiện. Trò chuyện, giải quyết tình huống, tiết kiệm xu và học cách lựa chọn tử tế giúp ích cho cộng đồng.'];
  book.missions = bongWorldSettings.missions;
}
