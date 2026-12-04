// Short family conversations for everyday English speaking practice.
// Each story has four turns for Bông and three family replies (8 lines total).
const line = (speaker, en, vi) => ({ speaker, en, vi });

export const FAMILY_TALK_LEVELS = [
  { id: "starters", label: "Starters", hint: "Câu ngắn, từ quen thuộc. Con nghe rồi nói theo từng câu." },
  { id: "starters_plus", label: "Starters+", hint: "Thêm một ý nhỏ vào câu trả lời của con." },
  { id: "movers", label: "Movers", hint: "Con thử nói rõ lý do hoặc kể thêm một việc." },
  { id: "flyers", label: "Flyers", hint: "Con nối hai ý bằng and, because hoặc then." },
];

export const FAMILY_TALK_SCENARIOS = [
  {
    id: "fridge-breakfast", level: "starters", topic: "At home", title: "Cùng Ba mở tủ lạnh", place: "Trong bếp · buổi sáng", icon: "🧊",
    tip: "Mình mở tủ lạnh nhẹ nhàng, nhìn xem nhà có gì rồi xin món con muốn ăn nhé.",
    lines: [
      line("dad", "Good morning, Bong! What would you like for breakfast?", "Chào buổi sáng, Bông! Con muốn ăn gì sáng nay?"),
      line("bong", "Can I open the fridge, Dad?", "Ba ơi, con mở tủ lạnh được không ạ?"),
      line("dad", "Yes, please. What can you see?", "Được chứ. Con nhìn thấy gì nào?"),
      line("bong", "I can see milk and eggs.", "Con nhìn thấy sữa và trứng ạ."),
      line("sua", "I want a banana, please!", "Em muốn một quả chuối ạ!"),
      line("bong", "Here you are, Sua. One banana for you.", "Chuối của em đây, Sữa. Một quả cho em nhé."),
      line("dad", "Great! Please close the fridge.", "Giỏi lắm! Con đóng cửa tủ lạnh nhé."),
      line("bong", "Okay, Dad. Let’s make breakfast together!", "Vâng ạ. Mình cùng chuẩn bị bữa sáng nhé Ba!"),
    ],
  },
  {
    id: "game-turns", level: "starters", topic: "Family", title: "Chơi game đến lượt", place: "Phòng khách · giờ chơi", icon: "🎮",
    tip: "Khi chơi chung, mình hỏi xin lượt và chờ nhau. Đến giờ nghỉ thì cất máy cùng gia đình nhé.",
    lines: [
      line("dad", "Bong, would you like to play a game with Sua?", "Bông, con muốn chơi trò chơi cùng Sữa không?"),
      line("bong", "Yes, Dad. Can Sua have the first turn?", "Có ạ. Em Sữa chơi lượt đầu được không Ba?"),
      line("sua", "Thank you, Bong! I like this game.", "Em cảm ơn chị Bông! Em thích trò này."),
      line("bong", "You’re welcome. I’ll wait for my turn.", "Không có gì. Em chơi xong đến lượt chị nhé."),
      line("dad", "It is time for a little screen break.", "Đến giờ nghỉ nhìn màn hình một chút rồi."),
      line("bong", "Okay. Let’s stretch and drink some water.", "Vâng ạ. Mình vươn vai và uống nước nhé."),
      line("mom", "That was kind sharing, children.", "Hai con biết chia sẻ với nhau, thật ngoan."),
      line("bong", "We can play again after our break!", "Nghỉ xong mình có thể chơi tiếp ạ!"),
    ],
  },
  {
    id: "homework-time", level: "starters", topic: "At home", title: "Ba nhắc Bông học bài", place: "Góc học tập · buổi chiều", icon: "📚",
    tip: "Ba nhắc nhẹ nhàng. Bông chọn một việc nhỏ để bắt đầu, rồi nghỉ và chơi sau khi làm xong nhé.",
    lines: [
      line("dad", "Bong, it is study time. What do you need to do first?", "Bông ơi, đến giờ học rồi. Con cần làm gì trước nhỉ?"),
      line("bong", "I need to finish my homework.", "Con cần làm xong bài tập ạ."),
      line("sua", "Can I sit with you, Bong?", "Em ngồi cạnh chị được không ạ?"),
      line("bong", "Yes, Sua. Please let me read quietly.", "Được chứ Sữa. Em để chị đọc bài yên tĩnh nhé."),
      line("dad", "Let’s do one page at a time.", "Mình làm từng trang một thôi nhé."),
      line("bong", "I can do it. I’ll start with this page.", "Con làm được ạ. Con bắt đầu với trang này."),
      line("mom", "When you finish, we can have a snack.", "Khi con làm xong, cả nhà mình ăn nhẹ nhé."),
      line("bong", "Great! I’ll try my best. Thank you!", "Hay quá! Con sẽ cố gắng. Con cảm ơn ạ!"),
    ],
  },
  {
    id: "dad-needs-rest", level: "starters", topic: "Family", title: "Ba đau bụng cần nghỉ", place: "Ở nhà · buổi tối", icon: "🫖",
    tip: "Khi người thân không khỏe, mình hỏi thăm, nói với người lớn và giúp một việc nhỏ an toàn.",
    lines: [
      line("dad", "My tummy hurts. I need to use the bathroom.", "Ba đau bụng. Ba cần đi vệ sinh một chút."),
      line("bong", "Are you okay, Dad? Do you need Mum?", "Ba có ổn không ạ? Ba có cần gọi Mẹ không?"),
      line("dad", "Thank you, Bong. I will tell Mum and get some rest.", "Cảm ơn Bông. Ba sẽ nói với Mẹ rồi nghỉ một chút."),
      line("bong", "I can tell Mum for you.", "Để con nói với Mẹ giúp Ba nhé."),
      line("sua", "Can I bring Dad some water?", "Em mang nước cho Ba nhé?"),
      line("bong", "Yes, please. Let’s ask Mum first.", "Ừ, mình hỏi Mẹ trước nhé."),
      line("mom", "Thank you, children. Dad is resting now.", "Cảm ơn hai con. Ba đang nghỉ rồi nhé."),
      line("bong", "I hope you feel better soon, Dad.", "Con mong Ba sớm khỏe hơn ạ."),
    ],
  },
  {
    id: "gentle-hands", level: "starters", topic: "Social skills", title: "Cùng Thịnh chơi nhẹ nhàng", place: "Phòng chơi · lúc xếp hình", icon: "🧱",
    tip: "Nếu em lấy đồ hoặc làm đổ đồ chơi, Bông nói rõ cảm xúc, gọi Ba giúp và cùng tìm cách sửa. Mình dùng lời nói và đôi tay nhẹ nhàng.",
    lines: [
      line("thinh", "I want that toy, Bong!", "Em cũng muốn món đồ chơi đó, Bông ơi!"),
      line("bong", "Please stop. I don’t like pushing.", "Em dừng lại nhé. Chị không thích bị đẩy."),
      line("dad", "Let’s use kind words and gentle hands.", "Mình dùng lời nói tử tế và đôi tay nhẹ nhàng nhé."),
      line("bong", "Please ask me before you take my toy.", "Em hỏi chị trước khi lấy đồ chơi nhé."),
      line("thinh", "I’m sorry, Bong. Can I have a turn?", "Em xin lỗi Bông. Đến lượt em được không?"),
      line("bong", "Yes. You can have a turn after me.", "Được chứ. Chị chơi xong thì đến lượt em."),
      line("sua", "I can help build the blocks again!", "Em giúp xếp lại các khối nhé!"),
      line("bong", "Thank you. Let’s build it together.", "Cảm ơn em. Mình cùng xây lại nhé."),
    ],
  },
  {
    id: "bedtime-cuddle", level: "starters", topic: "Family", title: "Ôm nhau trước giờ ngủ", place: "Phòng ngủ · giờ đi ngủ", icon: "🌙",
    tip: "Mình đánh răng, đọc một câu chuyện ngắn rồi nằm cạnh Mẹ cho ấm áp. Ba chúc hai con ngủ ngon.",
    lines: [
      line("dad", "Bong and Sua, it is bedtime. Let’s brush our teeth.", "Bông và Sữa ơi, đến giờ ngủ rồi. Mình đánh răng nhé."),
      line("bong", "Can we cuddle next to Mum for a story?", "Chúng con ôm Mẹ nghe một câu chuyện được không ạ?"),
      line("mom", "Of course. Come and sit beside me, my loves.", "Được chứ. Hai con lại ngồi cạnh Mẹ nào."),
      line("sua", "I want to hold Mum’s hand.", "Em muốn nắm tay Mẹ ạ."),
      line("bong", "You can hold my hand too, Sua.", "Em cũng có thể nắm tay chị nhé Sữa."),
      line("dad", "One little story, then lights out.", "Mình đọc một truyện ngắn rồi tắt đèn nhé."),
      line("bong", "That sounds lovely. Good night, Dad!", "Nghe thật thích ạ. Chúc Ba ngủ ngon!"),
      line("mom", "Good night, my little stars. Sleep well!", "Chúc hai ngôi sao nhỏ ngủ ngon. Mơ đẹp nhé!"),
    ],
  },
  {
    id: "family-cooking", level: "starters_plus", topic: "Family", title: "Cùng Ba chuẩn bị bữa tối", place: "Nhà bếp · cuối tuần", icon: "🥗",
    tip: "Con giúp việc nhỏ, an toàn như rửa rau. Dao và bếp nóng để người lớn sử dụng nhé.",
    lines: [
      line("dad", "Would you like to help me make a salad?", "Con giúp Ba làm món rau trộn nhé?"),
      line("bong", "Yes, I would. What can I do?", "Dạ được ạ. Con có thể làm gì?"),
      line("dad", "Please wash these tomatoes with Mum.", "Con rửa mấy quả cà chua này cùng Mẹ nhé."),
      line("bong", "I can wash them carefully.", "Con có thể rửa chúng thật cẩn thận ạ."),
      line("sua", "Can I put the lettuce in the bowl?", "Em cho rau xà lách vào bát được không ạ?"),
      line("bong", "Yes. Let’s do it together.", "Được chứ. Mình cùng làm nhé."),
      line("mom", "Thank you for helping our family.", "Cảm ơn hai con đã giúp cả nhà."),
      line("bong", "We make a great team!", "Gia đình mình phối hợp thật giỏi ạ!"),
    ],
  },
  {
    id: "call-grandma", level: "movers", topic: "Family", title: "Gọi điện hỏi thăm Bà", place: "Phòng khách · cuối tuần", icon: "📞",
    tip: "Khi hỏi thăm người thân, con chào hỏi, lắng nghe câu trả lời rồi kể thêm một điều vui trong ngày.",
    lines: [
      line("mom", "Bong, would you like to call Grandma with me?", "Bông, con muốn gọi điện hỏi thăm Bà cùng Mẹ không?"),
      line("bong", "Yes, I would. I miss Grandma.", "Dạ có ạ. Con nhớ Bà."),
      line("mom", "Tell her what you learned today.", "Con kể Bà nghe hôm nay con học gì nhé."),
      line("bong", "I learned new English words at school.", "Hôm nay ở trường con học từ tiếng Anh mới ạ."),
      line("mom", "Grandma wants to know about your favourite word.", "Bà muốn biết từ con thích nhất là từ nào."),
      line("bong", "My favourite word is ‘rainbow’ because it has many colours.", "Từ con thích nhất là ‘rainbow’ vì cầu vồng có nhiều màu."),
      line("sua", "Say hello to Grandma for me!", "Chị chào Bà giúp em với nhé!"),
      line("bong", "Grandma, Sua says hello. We love you!", "Bà ơi, Sữa gửi lời chào Bà. Chúng con yêu Bà!"),
    ],
  },
  {
    id: "family-market", level: "flyers", topic: "In the city", title: "Cùng Ba mua đồ ở chợ", place: "Chợ gần nhà · buổi sáng", icon: "🛒",
    tip: "Con có thể hỏi giá, đếm số lượng và cảm ơn người bán. Ba sẽ giúp con kiểm tra tiền nhé.",
    lines: [
      line("dad", "We need apples and bread. Can you help me find them?", "Nhà mình cần táo và bánh mì. Con tìm giúp Ba nhé?"),
      line("bong", "Yes. The apples are next to the oranges.", "Dạ. Táo ở cạnh quầy cam ạ."),
      line("dad", "How many apples should we buy?", "Mình nên mua bao nhiêu quả táo nhỉ?"),
      line("bong", "Let’s buy four apples for our family.", "Mình mua bốn quả táo cho cả nhà nhé."),
      line("sua", "Can we buy a sweet, too?", "Mình mua thêm kẹo được không ạ?"),
      line("bong", "Let’s check our list first, Sua.", "Mình xem lại danh sách trước nhé Sữa."),
      line("dad", "Good thinking. We can choose one small treat.", "Con suy nghĩ tốt lắm. Mình có thể chọn một món nhỏ."),
      line("bong", "Thank you, Dad. I’ll help carry the light bag.", "Con cảm ơn Ba. Con xách giúp túi nhẹ nhé."),
    ],
  },
];
