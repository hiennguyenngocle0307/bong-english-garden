// Conversation-first city missions, grouped Level → topic → character → 8 alternating lines.
const topics = [
  { id: "home", title: "Ở nhà", en: "At Home", icon: "🏠", at: [23, 35] },
  { id: "family", title: "Gia đình", en: "Family", icon: "💛", at: [43, 67] },
  { id: "school", title: "Trường học", en: "At School", icon: "🎒", at: [72, 30] },
  { id: "city", title: "Thành phố", en: "In the City", icon: "🚝", at: [24, 72] },
  { id: "social", title: "Gặp gỡ bạn mới", en: "Social", icon: "🌳", at: [76, 72] },
];
const levels = [
  {
    id: "starters", label: "Level 1 · Starters", short: "Starters", minDialogs: 0,
    note: "Câu ngắn, từ quen thuộc. Mẹ có thể đọc cùng con.",
    scenes: [
      ["home", "Mimi", "Robot giúp việc", 57, "Chào buổi sáng trong ngôi nhà thông minh.", [
        ["Good morning, Bong! Did you make your bed?", "Good morning! Yes, I made my bed."],
        ["Great! What do you have for breakfast?", "I have milk and a banana."],
        ["Where is your school bag?", "It is by the door."],
        ["Have a lovely day!", "Thank you, Mimi. See you later!"],
      ]],
      ["family", "Thịnh", "Em trai / anh trai", 2, "Hai anh em kể chuyện sau giờ học.", [
        ["Hi, Bong! How was your day?", "It was good. I played with my friends."],
        ["What did you learn today?", "I learned about animals."],
        ["Would you like to play a game?", "Yes, please. Let’s play together!"],
        ["Which game do you like?", "I like the picture game."],
      ]],
      ["school", "Ivy", "Bạn cùng lớp", 1, "Gặp bạn ở sân trường tương lai.", [
        ["Hello, Bong! What is your favourite subject?", "I like English."],
        ["Who is your teacher?", "My teacher is kind."],
        ["Do you want to play at break time?", "Yes! Let’s play catch."],
        ["Ready? Here comes the ball!", "I am ready. Thank you!"],
      ]],
      ["city", "Robo", "Robot dẫn đường", 58, "Hỏi đường đến công viên bằng xe điện.", [
        ["Hello! Where would you like to go?", "I want to go to the park, please."],
        ["Do you want the flying bus or the train?", "The train, please."],
        ["The station is next to the shop. Can you see it?", "Yes, I can see the station."],
        ["Have a safe trip!", "Thank you for your help!"],
      ]],
      ["social", "Pip", "Bạn mới ở công viên", 17, "Làm quen với một bạn mới bên hồ hoa.", [
        ["Hi! May I play with you?", "Yes, of course. I’m Bong."],
        ["I’m Pip. What do you like to play?", "I like to play hide-and-seek."],
        ["Can I have a turn, please?", "Yes. It is your turn now."],
        ["That was fun! Can we play again?", "Yes! Let’s play again tomorrow."],
      ]],
    ],
  },
  {
    id: "starters_plus", label: "Level 2 · Starters+", short: "Starters+", minDialogs: 5,
    note: "Thêm câu hỏi và chi tiết nhỏ trong mỗi câu trả lời.",
    scenes: [
      ["home", "Mimi", "Robot giúp việc", 57, "Cùng chuẩn bị một buổi sáng thật gọn gàng.", [
        ["What do you do before school?", "I wash my face and get dressed."],
        ["Where do you put your books?", "I put my books in my school bag."],
        ["Would you like a snack for later?", "Yes, I would like an apple, please."],
        ["Your bag is ready. Are you ready too?", "Yes! I am ready for school."],
      ]],
      ["family", "Thịnh", "Em trai / anh trai", 2, "Hai anh em cùng chọn một hoạt động cuối tuần.", [
        ["What would you like to do on Saturday?", "I would like to ride my bike."],
        ["Where shall we ride?", "Let’s ride around the park."],
        ["What should we bring with us?", "We should bring water and our helmets."],
        ["That sounds like a good plan!", "Yes! I am excited to go with you."],
      ]],
      ["school", "Kiki", "Bạn trong lớp", 4, "Cùng bạn chuẩn bị cho giờ học khoa học.", [
        ["Can you help me with our science project?", "Yes. What do we need to do?"],
        ["Let’s put the little solar panel in the sun.", "I can hold it while you connect the wires."],
        ["The small light is on! What happened?", "The sunlight made the light work."],
        ["We make a good team, don’t we?", "Yes! We listened and helped each other."],
      ]],
      ["city", "Robo", "Robot hướng dẫn thành phố", 58, "Mua một vé tàu và tìm đúng sân ga.", [
        ["Where are you going today?", "I am going to the library."],
        ["Would you like one ticket or two?", "One child ticket, please."],
        ["The library stop is after the school.", "Thank you. Which platform should I use?"],
        ["Platform two. The train is coming soon.", "Great! I will wait behind the yellow line."],
      ]],
      ["social", "Dot", "Bạn mới thích vẽ", 15, "Chào hỏi và xin cùng tham gia vẽ tranh.", [
        ["Hello! I am drawing a city. Do you want to join?", "Yes, please. May I draw a tree?"],
        ["That would look lovely beside the river.", "Thank you. I can use the green crayons."],
        ["Would you like to add a little robot too?", "Yes! I will draw a friendly robot."],
        ["I like our picture. Shall we share the crayons?", "Of course. We can take turns."],
      ]],
    ],
  },
  {
    id: "movers", label: "Level 3 · Movers", short: "Movers", minDialogs: 10,
    note: "Nói thêm lý do, kể việc đã làm và đưa ra lựa chọn.",
    scenes: [
      ["home", "Mimi", "Robot chăm nhà", 59, "Giải quyết chiếc đèn đọc sách không bật.", [
        ["The reading light will not turn on. What should we check first?", "Let’s check whether it is plugged in."],
        ["It is plugged in, but the room is still dark.", "Maybe the smart switch is off. I will tap it."],
        ["The light is on now! Where would you like to read?", "I would like to read by the window because it is bright."],
        ["What will you do with the book when you finish?", "I will put it back on the shelf for tomorrow."],
      ]],
      ["family", "Thịnh", "Em trai / anh trai", 3, "Lên kế hoạch làm bữa sáng cùng gia đình.", [
        ["Mum is busy. What could we make for breakfast?", "We could make fruit toast and a glass of milk."],
        ["Which job would you like to do?", "I can wash the fruit while you set the table."],
        ["We have one banana left. How should we share it?", "Let’s cut it in half so we both get some."],
        ["What should we say when Mum comes in?", "We can say, “Good morning! We made breakfast together.”"],
      ]],
      ["school", "Aria", "Bạn khoa học", 7, "Cùng lên ý tưởng cho một khu vườn xanh ở trường.", [
        ["Our class can design a greener school garden. What should we add?", "We could plant flowers that bees and butterflies like."],
        ["How can we save water in the garden?", "We can collect rainwater and use it for the plants."],
        ["Some classmates want a big fountain. What do you think?", "A small pond may be better because it uses less water."],
        ["How will you explain your idea to the class?", "I will show my drawing and explain how it helps nature."],
      ]],
      ["city", "Robo", "Trợ lý giao thông", 60, "Chọn cách đi thân thiện với môi trường.", [
        ["The flying taxi is fast, but the green train is quieter. Which would you choose?", "I would choose the train because it makes less noise."],
        ["You need to visit the bookshop before the park. How can you plan the trip?", "I can take the train to the centre and walk to the park."],
        ["You have enough coins for one treat. What will you buy?", "I will buy a small snack and save the rest."],
        ["How can you check that you are going the right way?", "I can read the signs or ask a station helper politely."],
      ]],
      ["social", "Pip", "Bạn mới ở câu lạc bộ", 18, "Giúp hai bạn giải quyết hiểu lầm khi chơi theo lượt.", [
        ["Two friends both want the first turn. What could you say?", "We could use a timer and let each friend have one turn."],
        ["One friend says the other is always too slow.", "We can speak kindly and give everyone enough time."],
        ["What if your friend still feels upset?", "I can listen and ask what would help them feel better."],
        ["Why is taking turns a fair idea?", "Everyone gets a chance, so the game feels fair."],
      ]],
    ],
  },
  {
    id: "flyers", label: "Level 4 · Flyers", short: "Flyers", minDialogs: 15,
    note: "Kể ý kiến mạch lạc, nêu lý do và phản hồi tự nhiên.",
    scenes: [
      ["home", "Mimi", "Bạn máy thông minh", 61, "Thuyết phục ngôi nhà tiết kiệm năng lượng.", [
        ["Our home used more energy this week. What small change could we try first?", "We could turn off lights in empty rooms and use daylight when possible."],
        ["The smart home can lower the heating, but someone feels cold.", "We should ask everyone first and choose a comfortable setting together."],
        ["How could we remember our new plan?", "We could make a colourful checklist beside the front door."],
        ["What would you tell a friend about saving energy?", "Small daily choices can help our family use less energy."],
      ]],
      ["family", "Thịnh", "Em trai / anh trai", 5, "Cùng nhau chọn một chuyến đi phù hợp với cả nhà.", [
        ["We have one free afternoon. The museum and the park are both open. How should we choose?", "We could ask what everyone would enjoy and how much time we have."],
        ["Dad prefers the museum, but I want to play outside.", "We can visit the museum first and leave time for the park afterwards."],
        ["What should we pack if it might rain?", "We should bring light raincoats and a small umbrella."],
        ["How can we make the afternoon enjoyable for everyone?", "We can listen to each other and stay flexible if our plans change."],
      ]],
      ["school", "Ivy", "Bạn thuyết trình", 6, "Trình bày ý kiến trong buổi họp lớp.", [
        ["Our class is choosing a project for the community. Which idea do you recommend?", "I recommend a book-sharing shelf because children can exchange stories."],
        ["How would you make sure the shelf is fair for everyone?", "We could invite each child to bring one book or simply borrow one."],
        ["A classmate worries that some books may get lost.", "We could make a simple sign-out list and ask a volunteer to help."],
        ["How will you respond if the class chooses a different project?", "I will respect the group’s decision and help make it successful."],
      ]],
      ["city", "Robo", "Bạn hướng dẫn viên", 62, "Giúp một gia đình du khách khám phá thành phố.", [
        ["A family has two hours in the city. What would you suggest they visit?", "I would suggest the science garden because it has interactive exhibits and a quiet park."],
        ["One visitor cannot walk very far. What should we consider?", "We should choose step-free routes and check that there are places to rest."],
        ["They also want to try local food. How can we help them choose?", "We can show them the food market and explain a few popular dishes."],
        ["What makes a helpful guide?", "A helpful guide listens carefully, gives clear directions and checks what people need."],
      ]],
      ["social", "Zuzu", "Bạn mới tham gia hội chợ", 33, "Chào đón bạn mới và cùng chuẩn bị gian hàng.", [
        ["I am new to the neighbourhood fair and I do not know anyone yet.", "Welcome! I can show you around and introduce you to the team."],
        ["Everyone seems busy. How could I offer to help?", "You could ask, “What would be most useful for me to do?”"],
        ["We have fewer decorations than we expected.", "Let’s reuse the colourful paper we already have and make a few together."],
        ["What should we say to the visitors when they arrive?", "We can greet them warmly and make sure everyone feels welcome."],
      ]],
    ],
  },
];

export const futureTopics = topics;
export const futureWorldLevels = levels.map((level) => ({
  id: level.id,
  label: level.label,
  short: level.short,
  minDialogs: level.minDialogs,
  note: level.note,
  topics: topics.map((topic) => {
    const [topicId, name, role, portrait, setting, exchanges] = level.scenes.find((s) => s[0] === topic.id);
    const dialogue = exchanges.flatMap(([npc, child]) => [
      { speaker: "npc", en: npc, vi: "Lắng nghe bạn nói nhé." },
      { speaker: "child", en: child, vi: "Con hãy thử nói câu này bằng tiếng Anh." },
    ]);
    return {
      ...topic,
      setting,
      character: {
        id: `${level.id}-${topicId}`,
        name,
        role,
        portrait: `assets/story-companions/crew/crew-${String(portrait).padStart(2, "0")}.webp`,
        dialogue,
      },
    };
  }),
}));
