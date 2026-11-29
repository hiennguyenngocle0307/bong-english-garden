// Authored bilingual stories and sourced biographical lessons.
export const storyBooks = [
 {
  "id": "rose-castle",
  "title": [
   "The Enchanted Rose Castle",
   "Lâu đài hoa hồng"
  ],
  "cast": "Belle · Beast · Lumière · Cogsworth · Mrs Potts",
  "art": 0,
  "colour": "#97637d",
  "intro": [
   "Belle chooses to visit an enchanted castle. Kind words, books and shared meals help its friends bring the castle back to life.",
   "Belle chọn ghé thăm một lâu đài bị phù phép. Lời nói tử tế, sách và những bữa ăn chung giúp các bạn làm lâu đài sống lại."
  ],
  "missions": [
   {
    "id": "rose-gate",
    "title": [
     "A welcome at the gate",
     "Lời chào bên cổng"
    ],
    "npc": "Belle",
    "story": [
     "Belle finds a broken gate beside a rose bush. She asks the castle friends if she may help repair their home.",
     "Belle thấy chiếc cổng hỏng cạnh bụi hồng. Cô hỏi các bạn trong lâu đài xem mình có thể giúp sửa nhà không."
    ],
    "fact": [
     "A gate is an entrance in a fence or wall.",
     "Cổng là lối vào trên hàng rào hoặc bức tường."
    ],
    "build": [
     "Rose gate",
     "Cổng hoa hồng"
    ],
    "quiz": {
     "q": [
      "Which part should Belle open to enter the castle?",
      "Belle nên mở phần nào để vào lâu đài?"
     ],
     "options": [
      [
       "The roof",
       "Mái nhà"
      ],
      [
       "The gate",
       "Cánh cổng"
      ],
      [
       "The chimney",
       "Ống khói"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "rose-gate-0",
      "prompt": [
       "How would you ask Belle to let your team through the rose gate?",
       "Con xin Belle cho cả đội qua cổng hoa hồng thế nào?"
      ],
      "model": [
       "May we come through the gate, please? We would like to help.",
       "Cho chúng mình qua cổng nhé? Chúng mình muốn giúp."
      ]
     },
     {
      "id": "rose-gate-1",
      "prompt": [
       "Tell the castle friends what you will repair first.",
       "Con nói với các bạn mình sẽ sửa gì trước."
      ],
      "model": [
       "First, I will fix the gate. Then I will plant a rose beside it.",
       "Đầu tiên, mình sửa cổng. Sau đó, mình trồng hoa hồng bên cạnh."
      ]
     },
     {
      "id": "rose-gate-2",
      "prompt": [
       "Introduce your building team to Belle in two sentences.",
       "Con giới thiệu đội xây dựng với Belle bằng hai câu."
      ],
      "model": [
       "We are the rose builders. We can make a welcoming home together.",
       "Chúng mình là đội xây hoa hồng. Cả đội có thể cùng làm một ngôi nhà ấm áp."
      ]
     }
    ]
   },
   {
    "id": "rose-walls",
    "title": [
     "Strong and gentle walls",
     "Bức tường vững chãi"
    ],
    "npc": "Beast",
    "story": [
     "Beast carries stones while Belle draws a plan. He learns to ask for help instead of giving orders.",
     "Beast mang đá còn Belle vẽ bản thiết kế. Bạn học cách nhờ giúp thay vì ra lệnh."
    ],
    "fact": [
     "Builders use a plan to decide where things go.",
     "Thợ xây dùng bản thiết kế để biết đặt các phần ở đâu."
    ],
    "build": [
     "Castle walls",
     "Tường lâu đài"
    ],
    "quiz": {
     "q": [
      "What helps the builders decide where the walls belong?",
      "Điều gì giúp đội xây biết đặt tường ở đâu?"
     ],
     "options": [
      [
       "A building plan",
       "Bản thiết kế"
      ],
      [
       "A dinner spoon",
       "Thìa ăn"
      ],
      [
       "A bedtime song",
       "Bài hát ru"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "rose-walls-0",
      "prompt": [
       "Ask Beast politely to carry a stone to the wall.",
       "Con lịch sự nhờ Beast mang một hòn đá đến tường."
      ],
      "model": [
       "Could you carry this stone to the wall, please? I can show you the plan.",
       "Bạn mang hòn đá này đến tường giúp mình nhé? Mình chỉ bạn bản thiết kế."
      ]
     },
     {
      "id": "rose-walls-1",
      "prompt": [
       "Explain how your team can share the building work.",
       "Con giải thích cả đội chia việc xây dựng thế nào."
      ],
      "model": [
       "You can carry the stones, and I can count them. We will take turns.",
       "Bạn mang đá, còn mình đếm đá. Chúng mình sẽ thay phiên nhau."
      ]
     },
     {
      "id": "rose-walls-2",
      "prompt": [
       "Tell Belle why a plan is useful for these walls.",
       "Con nói với Belle vì sao cần bản thiết kế cho tường."
      ],
      "model": [
       "The plan shows where each wall goes. It helps our team work together.",
       "Bản thiết kế chỉ chỗ của từng bức tường. Nó giúp cả đội phối hợp."
      ]
     }
    ]
   },
   {
    "id": "rose-tower",
    "title": [
     "The moonlight tower",
     "Ngọn tháp ánh trăng"
    ],
    "npc": "Cogsworth",
    "story": [
     "Cogsworth finds a tower with no stairs. The team builds a safe staircase so everyone can enjoy the view.",
     "Cogsworth tìm thấy ngọn tháp chưa có cầu thang. Cả đội làm cầu thang an toàn để ai cũng ngắm cảnh được."
    ],
    "fact": [
     "A staircase connects different floors of a building.",
     "Cầu thang nối các tầng của một tòa nhà."
    ],
    "build": [
     "Moonlight tower",
     "Tháp ánh trăng"
    ],
    "quiz": {
     "q": [
      "How can Cogsworth reach the next floor safely?",
      "Cogsworth lên tầng tiếp theo an toàn bằng cách nào?"
     ],
     "options": [
      [
       "By jumping from a window",
       "Nhảy qua cửa sổ"
      ],
      [
       "By climbing a curtain",
       "Leo rèm cửa"
      ],
      [
       "By using the staircase",
       "Đi cầu thang"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "rose-tower-0",
      "prompt": [
       "Give Cogsworth directions from the gate to the new tower.",
       "Con chỉ Cogsworth từ cổng đến tháp mới."
      ],
      "model": [
       "Walk past the roses and turn left. The moonlight tower is beside the wall.",
       "Đi qua vườn hồng rồi rẽ trái. Tháp ánh trăng ở cạnh bức tường."
      ]
     },
     {
      "id": "rose-tower-1",
      "prompt": [
       "Describe the view you hope to see from the tower.",
       "Con tả cảnh mình muốn ngắm từ tháp."
      ],
      "model": [
       "I would like to see the garden and the river. The view will be beautiful.",
       "Mình muốn ngắm khu vườn và dòng sông. Phong cảnh sẽ rất đẹp."
      ]
     },
     {
      "id": "rose-tower-2",
      "prompt": [
       "Remind your team how to use the tower stairs.",
       "Con nhắc đội mình đi cầu thang ở tháp thế nào."
      ],
      "model": [
       "Let us walk slowly on the stairs and hold the rail. We can enjoy the view at the top.",
       "Mình đi chậm và vịn tay vịn nhé. Lên trên rồi cả đội ngắm cảnh."
      ]
     }
    ]
   },
   {
    "id": "rose-bedroom",
    "title": [
     "A room of your own",
     "Căn phòng của riêng con"
    ],
    "npc": "Belle",
    "story": [
     "Belle wants every guest to feel at home. She asks Bông to choose a bed, a lamp and a place for a favourite toy.",
     "Belle muốn khách cảm thấy như ở nhà. Cô nhờ Bông chọn giường, đèn và chỗ cho món đồ chơi yêu thích."
    ],
    "fact": [
     "A bedside lamp gives light near a bed.",
     "Đèn đầu giường chiếu sáng gần giường ngủ."
    ],
    "build": [
     "Royal bedroom",
     "Phòng ngủ hoàng gia"
    ],
    "quiz": {
     "q": [
      "Which object helps Belle read beside her bed at night?",
      "Vật nào giúp Belle đọc bên giường vào buổi tối?"
     ],
     "options": [
      [
       "A garden hose",
       "Ống tưới"
      ],
      [
       "A bedside lamp",
       "Đèn đầu giường"
      ],
      [
       "A stone wall",
       "Bức tường đá"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "rose-bedroom-0",
      "prompt": [
       "Tell Belle where you would put a lamp in your royal bedroom.",
       "Con nói với Belle mình đặt đèn ở đâu trong phòng ngủ."
      ],
      "model": [
       "I would put a lamp beside my bed so I can read at night.",
       "Mình đặt đèn cạnh giường để đọc sách buổi tối."
      ]
     },
     {
      "id": "rose-bedroom-1",
      "prompt": [
       "Choose two colours for your room and explain your choice.",
       "Con chọn hai màu cho phòng và nói vì sao."
      ],
      "model": [
       "I would choose blue and gold. Blue feels calm, and gold looks like sunshine.",
       "Mình chọn xanh và vàng. Xanh dịu mắt còn vàng giống nắng."
      ]
     },
     {
      "id": "rose-bedroom-2",
      "prompt": [
       "Invite a companion to see the bedroom you designed.",
       "Con mời bạn đồng hành xem phòng mình thiết kế."
      ],
      "model": [
       "Come and see my room! My toy is on the shelf, and my books are beside the lamp.",
       "Đến xem phòng mình nhé! Đồ chơi trên kệ, sách cạnh đèn."
      ]
     }
    ]
   },
   {
    "id": "rose-library",
    "title": [
     "Belle opens the library",
     "Belle mở thư viện"
    ],
    "npc": "Belle",
    "story": [
     "Dust covers the castle books. Belle and Bông sort them into stories, animal books and science books.",
     "Sách trong lâu đài phủ bụi. Belle và Bông xếp thành truyện, sách động vật và sách khoa học."
    ],
    "fact": [
     "A library keeps books so people can find and read them.",
     "Thư viện giữ và sắp xếp sách để mọi người tìm đọc."
    ],
    "build": [
     "Castle library",
     "Thư viện lâu đài"
    ],
    "quiz": {
     "q": [
      "Where should Belle put an animal book so readers can find it?",
      "Belle nên để sách động vật ở đâu cho dễ tìm?"
     ],
     "options": [
      [
       "With the animal books",
       "Cùng sách động vật"
      ],
      [
       "In the soup pot",
       "Trong nồi súp"
      ],
      [
       "Under the garden soil",
       "Dưới đất vườn"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "rose-library-0",
      "prompt": [
       "Ask Belle to recommend a book for your companion.",
       "Con nhờ Belle gợi ý sách cho bạn đồng hành."
      ],
      "model": [
       "Could you recommend a book about animals? My friend loves learning about turtles.",
       "Bạn gợi ý sách động vật giúp mình nhé? Bạn mình thích tìm hiểu rùa."
      ]
     },
     {
      "id": "rose-library-1",
      "prompt": [
       "Explain how you would organise the castle books.",
       "Con giải thích cách mình xếp sách trong lâu đài."
      ],
      "model": [
       "I will put stories on this shelf and science books on that shelf. Then we can find them easily.",
       "Mình để truyện ở kệ này, sách khoa học ở kệ kia. Như vậy dễ tìm hơn."
      ]
     },
     {
      "id": "rose-library-2",
      "prompt": [
       "Tell Belle one thing a story can help you imagine.",
       "Con kể với Belle một điều truyện giúp mình tưởng tượng."
      ],
      "model": [
       "A story can take me to an enchanted forest. I can imagine helping a lost traveller.",
       "Truyện đưa mình đến khu rừng thần tiên. Mình tưởng tượng giúp một người lạc đường."
      ]
     }
    ]
   },
   {
    "id": "rose-kitchen",
    "title": [
     "Tea with Mrs Potts",
     "Uống trà với bà Potts"
    ],
    "npc": "Mrs Potts",
    "story": [
     "Mrs Potts and Chip prepare warm soup for the workers. Bông helps set out bowls and practises asking for food politely.",
     "Bà Potts và Chip nấu súp ấm cho đội xây. Bông giúp bày bát và tập xin món ăn lịch sự."
    ],
    "fact": [
     "A bowl can hold soup; a fork is useful for many solid foods.",
     "Bát đựng được súp; nĩa dùng cho nhiều món ăn rắn."
    ],
    "build": [
     "Warm castle kitchen",
     "Bếp ấm trong lâu đài"
    ],
    "quiz": {
     "q": [
      "Which container is suitable for the workers’ soup?",
      "Đồ đựng nào phù hợp cho súp của đội xây?"
     ],
     "options": [
      [
       "A shoe",
       "Chiếc giày"
      ],
      [
       "A flat book",
       "Quyển sách"
      ],
      [
       "A soup bowl",
       "Bát súp"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "rose-kitchen-0",
      "prompt": [
       "Ask Mrs Potts for a bowl of soup and say thank you.",
       "Con xin bà Potts một bát súp rồi cảm ơn."
      ],
      "model": [
       "May I have a bowl of soup, please? Thank you for cooking for our team.",
       "Cho cháu xin bát súp ạ? Cảm ơn bà nấu cho đội cháu."
      ]
     },
     {
      "id": "rose-kitchen-1",
      "prompt": [
       "Explain what you will put on the kitchen table.",
       "Con giải thích mình sẽ bày gì trên bàn bếp."
      ],
      "model": [
       "I will put out bowls and spoons. Each builder needs a place at the table.",
       "Mình bày bát và thìa. Mỗi bạn thợ cần một chỗ ngồi."
      ]
     },
     {
      "id": "rose-kitchen-2",
      "prompt": [
       "Tell Chip how you can help after the meal.",
       "Con nói với Chip mình giúp gì sau bữa ăn."
      ],
      "model": [
       "After we eat, I can carry the empty bowls. Then we can clean the table together.",
       "Ăn xong, mình mang bát không. Sau đó, cả đội cùng lau bàn."
      ]
     }
    ]
   },
   {
    "id": "rose-garden-path",
    "title": [
     "A path through the garden",
     "Lối đi trong vườn"
    ],
    "npc": "Lumière",
    "story": [
     "Lumière discovers a garden path hidden by leaves. The friends clear it and add lanterns so guests can explore.",
     "Lumière thấy lối vườn bị lá che. Các bạn dọn lối và treo đèn để khách đi khám phá."
    ],
    "fact": [
     "Paths guide visitors through a garden without stepping on plants.",
     "Lối đi dẫn khách qua vườn mà không giẫm lên cây."
    ],
    "build": [
     "Lantern garden path",
     "Lối vườn treo đèn"
    ],
    "quiz": {
     "q": [
      "Why do the friends keep the garden path clear?",
      "Vì sao các bạn dọn lối vườn thông thoáng?"
     ],
     "options": [
      [
       "To hide the flowers",
       "Để giấu hoa"
      ],
      [
       "To guide visitors around the plants",
       "Để dẫn khách đi quanh cây"
      ],
      [
       "To stop anyone visiting",
       "Để không ai đến"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "rose-garden-path-0",
      "prompt": [
       "Guide Lumière from the library into the garden.",
       "Con chỉ Lumière từ thư viện ra vườn."
      ],
      "model": [
       "Go through the small door and follow the lanterns. The garden path is on your right.",
       "Qua cửa nhỏ rồi theo đèn. Lối vườn ở bên phải bạn."
      ]
     },
     {
      "id": "rose-garden-path-1",
      "prompt": [
       "Describe a sound and a smell you might notice on the path.",
       "Con tả một âm thanh và một mùi mình cảm nhận trên lối đi."
      ],
      "model": [
       "I can hear birds singing, and I can smell the roses. This path feels peaceful.",
       "Mình nghe chim hót và ngửi hương hồng. Lối đi thật yên bình."
      ]
     },
     {
      "id": "rose-garden-path-2",
      "prompt": [
       "Invite Beast to explore without stepping on the flowers.",
       "Con mời Beast đi khám phá mà không giẫm lên hoa."
      ],
      "model": [
       "Let us follow the path, Beast. We can look at the flowers from here.",
       "Đi theo lối này nhé, Beast. Đứng đây mình vẫn ngắm được hoa."
      ]
     }
    ]
   },
   {
    "id": "rose-greenhouse",
    "title": [
     "The growing greenhouse",
     "Nhà kính xanh"
    ],
    "npc": "Belle",
    "story": [
     "Belle finds tiny plants that need light and care. Bông builds a greenhouse and makes a watering plan with the team.",
     "Belle tìm thấy cây con cần ánh sáng và chăm sóc. Bông xây nhà kính và cùng đội lập kế hoạch tưới."
    ],
    "fact": [
     "Most plants need light and water, but different plants need different amounts.",
     "Phần lớn cây cần ánh sáng và nước, nhưng mỗi cây cần lượng khác nhau."
    ],
    "build": [
     "Glass greenhouse",
     "Nhà kính"
    ],
    "quiz": {
     "q": [
      "What should the team consider before watering every plant?",
      "Cả đội nên nghĩ gì trước khi tưới tất cả cây?"
     ],
     "options": [
      [
       "Different plants have different needs",
       "Mỗi loại cây có nhu cầu khác nhau"
      ],
      [
       "All plants need a full bucket every hour",
       "Cây nào cũng cần một xô mỗi giờ"
      ],
      [
       "Plants never need light",
       "Cây không bao giờ cần sáng"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "rose-greenhouse-0",
      "prompt": [
       "Ask Belle what a new seedling needs in the greenhouse.",
       "Con hỏi Belle cây con trong nhà kính cần gì."
      ],
      "model": [
       "How much water does this seedling need? I want to help it grow.",
       "Cây con này cần bao nhiêu nước? Mình muốn giúp cây lớn."
      ]
     },
     {
      "id": "rose-greenhouse-1",
      "prompt": [
       "Describe your team’s plan for caring for two plants.",
       "Con tả kế hoạch chăm hai cây của đội mình."
      ],
      "model": [
       "We will check the soil first. Then we will water each plant if it needs water.",
       "Mình kiểm tra đất trước. Sau đó tưới từng cây nếu cây cần nước."
      ]
     },
     {
      "id": "rose-greenhouse-2",
      "prompt": [
       "Tell your companion how the greenhouse has changed.",
       "Con nói với bạn đồng hành nhà kính đã thay đổi thế nào."
      ],
      "model": [
       "Yesterday this corner was empty. Now it has green leaves and a place for seedlings.",
       "Hôm qua góc này trống. Giờ có lá xanh và chỗ cho cây con."
      ]
     }
    ]
   },
   {
    "id": "rose-maze",
    "title": [
     "The rose maze promise",
     "Lời hứa trong mê cung hồng"
    ],
    "npc": "Beast",
    "story": [
     "Beast worries that visitors will get lost in the rose maze. Bông adds signs and promises that friends can ask for help.",
     "Beast lo khách lạc trong mê cung hồng. Bông đặt biển và hứa ai cũng có thể nhờ giúp."
    ],
    "fact": [
     "A map shows places from above and can help you plan a route.",
     "Bản đồ cho thấy địa điểm nhìn từ trên cao và giúp chọn đường."
    ],
    "build": [
     "Rose maze and fountain",
     "Mê cung hồng và đài phun"
    ],
    "quiz": {
     "q": [
      "What would help a guest plan a route through the rose maze?",
      "Thứ gì giúp khách chọn đường qua mê cung hồng?"
     ],
     "options": [
      [
       "A pillow",
       "Chiếc gối"
      ],
      [
       "A soup spoon",
       "Thìa súp"
      ],
      [
       "A map of the maze",
       "Bản đồ mê cung"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "rose-maze-0",
      "prompt": [
       "Explain the route from the maze entrance to its fountain.",
       "Con tả đường từ cửa mê cung đến đài phun."
      ],
      "model": [
       "Follow the path to the first sign, then turn right. The fountain is in the middle.",
       "Theo lối đến biển đầu rồi rẽ phải. Đài phun ở giữa."
      ]
     },
     {
      "id": "rose-maze-1",
      "prompt": [
       "Ask a companion for help if you cannot find the exit.",
       "Con nhờ bạn giúp khi chưa tìm ra lối ra."
      ],
      "model": [
       "I cannot find the exit yet. Could we look at the map together?",
       "Mình chưa tìm được lối ra. Cùng xem bản đồ với mình nhé?"
      ]
     },
     {
      "id": "rose-maze-2",
      "prompt": [
       "Tell Beast what you learned while exploring the maze.",
       "Con kể với Beast mình học gì khi khám phá mê cung."
      ],
      "model": [
       "I learned to follow signs and ask for help. Exploring is easier when we listen to each other.",
       "Mình học theo biển và nhờ giúp. Biết lắng nghe nhau thì khám phá dễ hơn."
      ]
     }
    ]
   },
   {
    "id": "rose-dinner",
    "title": [
     "Dinner with the Beast",
     "Bữa tối cùng Beast"
    ],
    "npc": "Beast",
    "story": [
     "Beast invites the builders to dinner. He practises listening while Belle helps everyone share a story about their day.",
     "Beast mời đội xây ăn tối. Bạn tập lắng nghe còn Belle giúp mọi người kể về ngày của mình."
    ],
    "fact": [
     "Taking turns lets everyone join a conversation.",
     "Thay phiên nói giúp ai cũng tham gia cuộc trò chuyện."
    ],
    "build": [
     "Grand dining hall",
     "Phòng ăn lớn"
    ],
    "quiz": {
     "q": [
      "What helps everyone share a story at Beast’s dinner?",
      "Điều gì giúp ai cũng kể được chuyện trong bữa tối của Beast?"
     ],
     "options": [
      [
       "Everyone shouting together",
       "Ai cũng nói to cùng lúc"
      ],
      [
       "Taking turns and listening",
       "Thay phiên nói và lắng nghe"
      ],
      [
       "Keeping every guest silent",
       "Bắt mọi khách im lặng"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "rose-dinner-0",
      "prompt": [
       "Accept Beast’s dinner invitation and ask about the menu.",
       "Con nhận lời mời ăn tối và hỏi Beast có món gì."
      ],
      "model": [
       "Thank you for inviting me to dinner. What are we having this evening?",
       "Cảm ơn bạn mời mình ăn tối. Tối nay chúng mình ăn gì?"
      ]
     },
     {
      "id": "rose-dinner-1",
      "prompt": [
       "Tell the dinner guests about your favourite castle job.",
       "Con kể với khách về việc mình thích nhất khi xây lâu đài."
      ],
      "model": [
       "My favourite job was building the library because I love stories. Belle helped me sort the books.",
       "Mình thích xây thư viện nhất vì thích truyện. Belle giúp mình xếp sách."
      ]
     },
     {
      "id": "rose-dinner-2",
      "prompt": [
       "Ask Beast a kind follow-up question at the table.",
       "Con hỏi Beast thêm một câu thân thiện trong bữa ăn."
      ],
      "model": [
       "What do you enjoy doing in the garden, Beast? I would love to hear your story.",
       "Bạn thích làm gì trong vườn, Beast? Mình rất muốn nghe bạn kể."
      ]
     }
    ]
   },
   {
    "id": "rose-ballroom",
    "title": [
     "A dance of kindness",
     "Vũ điệu tử tế"
    ],
    "npc": "Lumière",
    "story": [
     "The hall needs lights and a clean floor before a celebration. Bông asks each guest whether they would like to dance or listen.",
     "Sảnh cần đèn và sàn sạch trước lễ hội. Bông hỏi từng khách thích khiêu vũ hay nghe nhạc."
    ],
    "fact": [
     "A polite invitation gives the other person a choice.",
     "Lời mời lịch sự cho người được mời quyền lựa chọn."
    ],
    "build": [
     "Golden ballroom",
     "Phòng khiêu vũ vàng"
    ],
    "quiz": {
     "q": [
      "What is a kind reply when a friend does not want to dance?",
      "Đáp thế nào tử tế khi bạn không muốn khiêu vũ?"
     ],
     "options": [
      [
       "That is okay; you can listen with us",
       "Không sao, bạn ngồi nghe cùng mình nhé"
      ],
      [
       "You must dance now",
       "Bạn phải nhảy ngay"
      ],
      [
       "You cannot stay at the party",
       "Bạn không được ở lại"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "rose-ballroom-0",
      "prompt": [
       "Invite Belle to dance while giving her a choice.",
       "Con mời Belle khiêu vũ và để cô tự chọn."
      ],
      "model": [
       "Would you like to dance or sit and listen? Either choice is fine with me.",
       "Bạn muốn khiêu vũ hay ngồi nghe? Chọn cách nào cũng được."
      ]
     },
     {
      "id": "rose-ballroom-1",
      "prompt": [
       "Describe how you prepared the golden ballroom.",
       "Con tả cách mình chuẩn bị phòng khiêu vũ vàng."
      ],
      "model": [
       "First we cleaned the floor, and then we put up lights. Now the hall is ready for our guests.",
       "Đầu tiên mình lau sàn rồi treo đèn. Giờ sảnh sẵn sàng đón khách."
      ]
     },
     {
      "id": "rose-ballroom-2",
      "prompt": [
       "Thank Lumière and name something your team did together.",
       "Con cảm ơn Lumière và kể một việc cả đội làm chung."
      ],
      "model": [
       "Thank you for helping us with the lights. Our team turned an empty room into a warm ballroom.",
       "Cảm ơn bạn giúp treo đèn. Cả đội biến phòng trống thành sảnh ấm áp."
      ]
     }
    ]
   },
   {
    "id": "rose-terrace",
    "title": [
     "The castle comes to life",
     "Lâu đài bừng sống"
    ],
    "npc": "Belle & Beast",
    "story": [
     "In the old tale, Belle sees kindness beneath Beast’s appearance, the spell breaks and he becomes a prince. In Bông’s version, the rebuilt castle welcomes every friend.",
     "Trong truyện xưa, Belle nhận ra sự tử tế bên trong Beast, phép hết và bạn trở lại thành hoàng tử. Ở phiên bản của Bông, lâu đài đã xây đón chào mọi người bạn."
    ],
    "fact": [
     "Retelling a story is easier when you describe its beginning, middle and ending.",
     "Kể lại truyện dễ hơn khi con nói mở đầu, diễn biến và kết thúc."
    ],
    "build": [
     "Starlight terrace",
     "Sân thượng ánh sao"
    ],
    "quiz": {
     "q": [
      "Which order makes a clear castle story?",
      "Thứ tự nào giúp kể chuyện xây lâu đài rõ ràng?"
     ],
     "options": [
      [
       "Ending, ending, ending",
       "Kết thúc, kết thúc, kết thúc"
      ],
      [
       "Middle, beginning, middle",
       "Diễn biến, mở đầu, diễn biến"
      ],
      [
       "Beginning, middle, ending",
       "Mở đầu, diễn biến, kết thúc"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "rose-terrace-0",
      "prompt": [
       "Retell how the broken castle became a welcoming home.",
       "Con kể lâu đài hỏng đã thành mái nhà ấm áp thế nào."
      ],
      "model": [
       "At first the castle was broken. We built rooms and planted roses. In the end, everyone shared a happy dinner.",
       "Lúc đầu lâu đài bị hỏng. Mình xây phòng, trồng hồng. Cuối cùng, mọi người cùng ăn tối vui vẻ."
      ]
     },
     {
      "id": "rose-terrace-1",
      "prompt": [
       "Tell Belle which castle place you would show a new friend.",
       "Con nói với Belle mình sẽ dẫn bạn mới đến nơi nào."
      ],
      "model": [
       "I would show my friend the rose maze. We could follow the signs and find the fountain together.",
       "Mình dẫn bạn xem mê cung hồng. Cả hai theo biển và cùng tìm đài phun."
      ]
     },
     {
      "id": "rose-terrace-2",
      "prompt": [
       "Make a promise for the castle’s next adventure.",
       "Con hứa một điều cho cuộc phiêu lưu tiếp theo ở lâu đài."
      ],
      "model": [
       "I will listen to my friends and ask kind questions. Together we can turn another idea into a story.",
       "Mình sẽ lắng nghe bạn và hỏi tử tế. Cùng nhau, mình biến ý tưởng mới thành câu chuyện."
      ]
     }
    ]
   }
  ],
  "realm": "fairy"
 },
 {
  "id": "cinderella",
  "title": [
   "Cinderella’s workshop",
   "Xưởng sáng tạo của Lọ Lem"
  ],
  "cast": "Cinderella · Fairy Godmother · mice",
  "art": 1,
  "colour": "#668fba",
  "intro": [
   "Cinderella hopes to join a celebration. She and her little friends make a plan, create an outfit and learn to keep a promise.",
   "Lọ Lem mong được dự lễ hội. Cô và các bạn nhỏ lập kế hoạch, làm trang phục và học giữ lời hứa."
  ],
  "missions": [
   {
    "id": "cinder-workshop",
    "title": [
     "A helping workshop",
     "Xưởng đồ giúp bạn"
    ],
    "npc": "Cinderella",
    "story": [
     "Cinderella has fabric but no finished outfit. Her friends offer different skills so nobody has to do all the work alone.",
     "Lọ Lem có vải nhưng chưa có trang phục. Các bạn chia sẻ kỹ năng để không ai phải làm hết việc."
    ],
    "fact": [
     "A tailor makes or changes clothes to fit someone.",
     "Thợ may làm hoặc sửa quần áo cho vừa người mặc."
    ],
    "build": [
     "Dressmaking workshop",
     "Xưởng may"
    ],
    "quiz": {
     "q": [
      "Who could help Cinderella change the size of her outfit?",
      "Ai giúp Lọ Lem sửa cỡ trang phục?"
     ],
     "options": [
      [
       "A tailor",
       "Thợ may"
      ],
      [
       "A swimmer",
       "Vận động viên bơi"
      ],
      [
       "An astronomer",
       "Nhà thiên văn"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "cinder-workshop-0",
      "prompt": [
       "Offer Cinderella a useful job in her workshop.",
       "Con đề nghị giúp Lọ Lem một việc ở xưởng."
      ],
      "model": [
       "I can sort the ribbons while you draw the outfit. Which colours would you like?",
       "Mình xếp ruy băng trong lúc bạn vẽ trang phục. Bạn muốn màu nào?"
      ]
     },
     {
      "id": "cinder-workshop-1",
      "prompt": [
       "Describe an outfit you would design for the celebration.",
       "Con tả trang phục mình thiết kế cho lễ hội."
      ],
      "model": [
       "I would make a blue jacket with silver buttons. It would be comfortable for dancing.",
       "Mình làm áo khoác xanh có cúc bạc. Mặc khi nhảy sẽ thoải mái."
      ]
     },
     {
      "id": "cinder-workshop-2",
      "prompt": [
       "Explain how Cinderella’s team shares the work.",
       "Con giải thích đội Lọ Lem chia việc thế nào."
      ],
      "model": [
       "One friend measures the fabric, another sorts ribbons, and Cinderella draws. They help each other finish.",
       "Một bạn đo vải, một bạn xếp ruy băng, Lọ Lem vẽ. Cả đội giúp nhau làm xong."
      ]
     }
    ]
   },
   {
    "id": "cinder-carriage",
    "title": [
     "A carriage by moonlight",
     "Cỗ xe dưới trăng"
    ],
    "npc": "Fairy Godmother",
    "story": [
     "The Fairy Godmother turns a pumpkin into a storybook carriage. Cinderella checks the route and agrees to return before midnight.",
     "Bà tiên biến bí ngô thành xe trong truyện. Lọ Lem xem đường và hứa về trước nửa đêm."
    ],
    "fact": [
     "Midnight is twelve o’clock at night.",
     "Nửa đêm là mười hai giờ đêm."
    ],
    "build": [
     "Moonlit carriage",
     "Cỗ xe ánh trăng"
    ],
    "quiz": {
     "q": [
      "When is midnight on Cinderella’s clock?",
      "Nửa đêm trên đồng hồ của Lọ Lem là lúc nào?"
     ],
     "options": [
      [
       "Six in the morning",
       "Sáu giờ sáng"
      ],
      [
       "Twelve at night",
       "Mười hai giờ đêm"
      ],
      [
       "Twelve at noon",
       "Mười hai giờ trưa"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "cinder-carriage-0",
      "prompt": [
       "Ask the Fairy Godmother when the carriage must return.",
       "Con hỏi bà tiên khi nào xe cần trở về."
      ],
      "model": [
       "When should the carriage be back? I want to help Cinderella keep her promise.",
       "Cỗ xe nên về lúc nào ạ? Cháu muốn giúp Lọ Lem giữ lời."
      ]
     },
     {
      "id": "cinder-carriage-1",
      "prompt": [
       "Plan two things Cinderella should check before leaving.",
       "Con lên kế hoạch hai việc Lọ Lem nên kiểm tra trước khi đi."
      ],
      "model": [
       "She should check the route and the time. Then she can enjoy the celebration and return safely.",
       "Bạn nên xem đường và giờ. Rồi bạn vui ở lễ hội và về an toàn."
      ]
     },
     {
      "id": "cinder-carriage-2",
      "prompt": [
       "Explain which part of the carriage story is make-believe.",
       "Con giải thích phần nào của truyện cỗ xe là tưởng tượng."
      ],
      "model": [
       "A pumpkin turning into a carriage is make-believe. In real life, pumpkins grow on plants.",
       "Bí ngô biến thành xe là tưởng tượng. Ngoài đời, bí ngô mọc trên cây."
      ]
     }
    ]
   },
   {
    "id": "cinder-shoe",
    "title": [
     "The missing dancing shoe",
     "Chiếc giày khiêu vũ thất lạc"
    ],
    "npc": "Cinderella",
    "story": [
     "Cinderella leaves a shoe after the celebration. Instead of judging by clothes, the friends listen to her account of the evening.",
     "Lọ Lem bỏ quên giày sau lễ hội. Các bạn nghe cô kể buổi tối thay vì đánh giá qua quần áo."
    ],
    "fact": [
     "A useful description includes details that help people identify something.",
     "Lời miêu tả có ích gồm chi tiết giúp người khác nhận ra đồ vật."
    ],
    "build": [
     "Dancing pavilion",
     "Nhà khiêu vũ"
    ],
    "quiz": {
     "q": [
      "Which clue best describes Cinderella’s missing item?",
      "Chi tiết nào miêu tả đúng món đồ Lọ Lem bị mất?"
     ],
     "options": [
      [
       "Something somewhere",
       "Thứ gì đó ở đâu đó"
      ],
      [
       "A very nice thing",
       "Một thứ rất đẹp"
      ],
      [
       "One small sparkling shoe",
       "Một chiếc giày nhỏ lấp lánh"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "cinder-shoe-0",
      "prompt": [
       "Describe the lost shoe to a helpful friend.",
       "Con tả chiếc giày thất lạc cho một bạn sẵn lòng giúp."
      ],
      "model": [
       "We are looking for one small sparkling shoe. Cinderella last saw it near the stairs.",
       "Mình tìm một chiếc giày nhỏ lấp lánh. Lọ Lem thấy lần cuối gần cầu thang."
      ]
     },
     {
      "id": "cinder-shoe-1",
      "prompt": [
       "Ask Cinderella how she felt during the celebration.",
       "Con hỏi Lọ Lem cảm thấy thế nào ở lễ hội."
      ],
      "model": [
       "How did you feel when you joined the celebration? I hope you had a wonderful evening.",
       "Bạn thấy thế nào khi dự lễ hội? Mình mong bạn có buổi tối tuyệt vời."
      ]
     },
     {
      "id": "cinder-shoe-2",
      "prompt": [
       "Retell Cinderella’s adventure with a lesson about helping.",
       "Con kể chuyện Lọ Lem và một điều về giúp đỡ."
      ],
      "model": [
       "Cinderella needed an outfit, and her friends helped. She went to the celebration and learned to keep her promise.",
       "Lọ Lem cần trang phục và được các bạn giúp. Cô dự lễ hội rồi học giữ lời hứa."
      ]
     }
    ]
   }
  ],
  "realm": "fairy"
 },
 {
  "id": "snow-white",
  "title": [
   "Snow White’s forest home",
   "Ngôi nhà rừng của Bạch Tuyết"
  ],
  "cast": "Snow White · woodland friends",
  "art": 1,
  "colour": "#bd666b",
  "intro": [
   "Snow White finds a woodland cottage. The friends make it welcoming, learn about forest food and look after one another.",
   "Bạch Tuyết tìm thấy căn nhà trong rừng. Các bạn làm nhà ấm áp, tìm hiểu đồ ăn trong rừng và chăm sóc nhau."
  ],
  "missions": [
   {
    "id": "snow-cottage",
    "title": [
     "Seven places at home",
     "Bảy chỗ trong nhà"
    ],
    "npc": "Snow White",
    "story": [
     "The cottage has seven little chairs and a new guest. Snow White asks permission before moving things and makes room for everyone.",
     "Nhà có bảy ghế nhỏ và một khách mới. Bạch Tuyết xin phép trước khi chuyển đồ và tạo chỗ cho mọi người."
    ],
    "fact": [
     "Asking permission respects another person’s home and belongings.",
     "Xin phép thể hiện tôn trọng nhà và đồ của người khác."
    ],
    "build": [
     "Woodland cottage",
     "Nhà rừng"
    ],
    "quiz": {
     "q": [
      "What should Snow White do before moving her hosts’ furniture?",
      "Bạch Tuyết nên làm gì trước khi chuyển đồ của chủ nhà?"
     ],
     "options": [
      [
       "Ask permission",
       "Xin phép"
      ],
      [
       "Hide the chairs",
       "Giấu ghế"
      ],
      [
       "Break the table",
       "Làm vỡ bàn"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "snow-cottage-0",
      "prompt": [
       "Ask the cottage friends for permission to add a chair.",
       "Con xin phép các bạn trong nhà thêm ghế."
      ],
      "model": [
       "May I put another chair beside the table? I would like everyone to have a place.",
       "Mình thêm ghế cạnh bàn được không? Mình muốn ai cũng có chỗ."
      ]
     },
     {
      "id": "snow-cottage-1",
      "prompt": [
       "Suggest a welcoming job for a new cottage guest.",
       "Con gợi ý một việc đón khách mới của căn nhà."
      ],
      "model": [
       "We could show our guest where to put a bag and offer a glass of water.",
       "Mình chỉ chỗ để túi rồi mời khách một cốc nước."
      ]
     },
     {
      "id": "snow-cottage-2",
      "prompt": [
       "Describe how Snow White and the friends share their home.",
       "Con tả Bạch Tuyết và các bạn dùng chung ngôi nhà thế nào."
      ],
      "model": [
       "They ask before moving things and make space for each other. Everyone helps the cottage feel welcoming.",
       "Họ xin phép trước khi chuyển đồ và nhường chỗ. Ai cũng giúp nhà ấm áp."
      ]
     }
    ]
   },
   {
    "id": "snow-orchard",
    "title": [
     "The careful orchard",
     "Vườn quả cẩn thận"
    ],
    "npc": "Snow White",
    "story": [
     "In the old tale, a magic apple makes Snow White fall asleep. In our orchard mission, friends learn not to taste unknown plants.",
     "Trong truyện xưa, táo phép làm Bạch Tuyết ngủ. Ở nhiệm vụ vườn quả, các bạn học không nếm cây quả lạ."
    ],
    "fact": [
     "Some wild berries can make people ill; ask a trusted adult before tasting unfamiliar plants.",
     "Một số quả dại có thể gây bệnh; cần hỏi người lớn tin cậy trước khi nếm cây quả lạ."
    ],
    "build": [
     "Apple orchard",
     "Vườn táo"
    ],
    "quiz": {
     "q": [
      "What is a sensible choice when a forest berry is unfamiliar?",
      "Gặp quả rừng chưa biết, con nên chọn cách nào?"
     ],
     "options": [
      [
       "Eat it because it is bright",
       "Ăn vì quả có màu sáng"
      ],
      [
       "Ask a trusted adult and do not taste it",
       "Hỏi người lớn tin cậy và chưa nếm"
      ],
      [
       "Give it to a younger friend",
       "Đưa em nhỏ ăn"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "snow-orchard-0",
      "prompt": [
       "Explain to a woodland friend why you will not taste an unknown berry.",
       "Con giải thích với bạn rừng vì sao không nếm quả lạ."
      ],
      "model": [
       "I do not know this berry, so I will not taste it. Let us ask a trusted adult.",
       "Mình không biết quả này nên không nếm. Cùng hỏi người lớn tin cậy nhé."
      ]
     },
     {
      "id": "snow-orchard-1",
      "prompt": [
       "Tell Snow White how a real apple differs from the magic apple in her tale.",
       "Con nói với Bạch Tuyết táo thật khác táo phép thế nào."
      ],
      "model": [
       "Real apples grow on trees. A sleeping spell inside an apple belongs to a fairy tale.",
       "Táo thật mọc trên cây. Phép ngủ trong táo thuộc về truyện cổ tích."
      ]
     },
     {
      "id": "snow-orchard-2",
      "prompt": [
       "Retell the orchard lesson using the word because.",
       "Con kể bài học vườn quả với từ because."
      ],
      "model": [
       "We asked for help because we did not know the plant. Then we chose fruit that our grown-up knew was safe.",
       "Mình hỏi giúp vì chưa biết cây. Sau đó chọn quả người lớn biết an toàn."
      ]
     }
    ]
   },
   {
    "id": "snow-kindness",
    "title": [
     "The friendship picnic",
     "Bữa dã ngoại tình bạn"
    ],
    "npc": "Woodland friends",
    "story": [
     "The friends care for Snow White while she rests. When she is well again, they share a picnic and tell her how much they value her kindness.",
     "Các bạn chăm Bạch Tuyết lúc cô nghỉ. Khi cô khỏe, cả nhóm dã ngoại và nói mình quý sự tử tế của cô."
    ],
    "fact": [
     "Rest and care help people recover when they are unwell.",
     "Nghỉ ngơi và chăm sóc giúp người không khỏe hồi phục."
    ],
    "build": [
     "Friendship picnic garden",
     "Vườn dã ngoại tình bạn"
    ],
    "quiz": {
     "q": [
      "Which action supports a friend who is unwell?",
      "Việc nào giúp một người bạn không khỏe?"
     ],
     "options": [
      [
       "Demanding a race",
       "Đòi chạy đua"
      ],
      [
       "Ignoring the friend",
       "Bỏ mặc bạn"
      ],
      [
       "Offering rest and asking an adult for help",
       "Cho bạn nghỉ và nhờ người lớn giúp"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "snow-kindness-0",
      "prompt": [
       "Offer a caring choice to Snow White while she rests.",
       "Con đề nghị điều quan tâm khi Bạch Tuyết nghỉ."
      ],
      "model": [
       "Would you like some quiet time or a gentle story? We can ask a grown-up what you need.",
       "Bạn muốn yên tĩnh hay nghe truyện nhẹ nhàng? Mình hỏi người lớn xem bạn cần gì."
      ]
     },
     {
      "id": "snow-kindness-1",
      "prompt": [
       "Invite the woodland team to a friendship picnic.",
       "Con mời cả đội rừng dự bữa dã ngoại tình bạn."
      ],
      "model": [
       "Please join our picnic under the trees. We can share fruit and tell kind stories about our friends.",
       "Mời các bạn dã ngoại dưới cây. Mình cùng ăn quả và kể điều tử tế về bạn."
      ]
     },
     {
      "id": "snow-kindness-2",
      "prompt": [
       "Tell the beginning and ending of Snow White’s cottage journey.",
       "Con kể mở đầu và kết thúc chuyến đi nhà rừng của Bạch Tuyết."
      ],
      "model": [
       "At first Snow White needed a home. Her friends welcomed her and cared for her. In the end, they celebrated their friendship.",
       "Ban đầu Bạch Tuyết cần chỗ ở. Các bạn đón và chăm cô. Cuối cùng, họ mừng tình bạn."
      ]
     }
    ]
   }
  ],
  "realm": "fairy"
 },
 {
  "id": "rapunzel",
  "title": [
   "Rapunzel’s open tower",
   "Ngọn tháp rộng mở của Rapunzel"
  ],
  "cast": "Rapunzel · Pascal · village artists",
  "art": 1,
  "colour": "#a17ec7",
  "intro": [
   "Rapunzel dreams of seeing the lanterns beyond her tower. She makes a safe plan, asks for help and brings her artwork to the village.",
   "Rapunzel mơ ngắm đèn lồng bên ngoài tháp. Cô lập kế hoạch an toàn, nhờ giúp và mang tranh đến làng."
  ],
  "missions": [
   {
    "id": "rapunzel-stairs",
    "title": [
     "A safe way down",
     "Lối xuống an toàn"
    ],
    "npc": "Rapunzel",
    "story": [
     "Rapunzel wants a staircase so visitors do not need to climb her hair. The builders connect the tower to a garden path.",
     "Rapunzel muốn có cầu thang để khách không phải leo tóc. Đội xây nối tháp với lối vườn."
    ],
    "fact": [
     "Very long climbing hair is story magic; real builders use safe stairs and equipment.",
     "Tóc dài để leo là phép trong truyện; thợ xây thật dùng cầu thang và thiết bị an toàn."
    ],
    "build": [
     "Open tower staircase",
     "Cầu thang tháp mở"
    ],
    "quiz": {
     "q": [
      "Which route should visitors use in our rebuilt Rapunzel tower?",
      "Khách nên dùng đường nào trong tháp Rapunzel đã sửa?"
     ],
     "options": [
      [
       "The new staircase",
       "Cầu thang mới"
      ],
      [
       "Someone’s hair",
       "Tóc của một người"
      ],
      [
       "The outside wall",
       "Bức tường ngoài"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "rapunzel-stairs-0",
      "prompt": [
       "Ask Rapunzel where the new staircase should begin.",
       "Con hỏi Rapunzel cầu thang mới nên bắt đầu ở đâu."
      ],
      "model": [
       "Where would you like the staircase to begin? We can connect it to the garden path.",
       "Bạn muốn cầu thang bắt đầu ở đâu? Mình nối nó với lối vườn được."
      ]
     },
     {
      "id": "rapunzel-stairs-1",
      "prompt": [
       "Explain why your team is not climbing Rapunzel’s hair.",
       "Con giải thích vì sao cả đội không leo tóc Rapunzel."
      ],
      "model": [
       "Climbing hair belongs to the fairy tale. Our team will use the staircase instead.",
       "Leo tóc là chuyện cổ tích. Đội mình sẽ đi cầu thang."
      ]
     },
     {
      "id": "rapunzel-stairs-2",
      "prompt": [
       "Describe how the tower changes when friends can visit.",
       "Con tả ngọn tháp đổi khác khi bạn bè đến thăm được."
      ],
      "model": [
       "The tower feels brighter when friends visit. Rapunzel can share her paintings and hear their stories.",
       "Tháp vui hơn khi bạn đến. Rapunzel chia sẻ tranh và nghe chuyện của bạn."
      ]
     }
    ]
   },
   {
    "id": "rapunzel-art",
    "title": [
     "Colours beyond the window",
     "Sắc màu ngoài cửa sổ"
    ],
    "npc": "Rapunzel",
    "story": [
     "Rapunzel paints what she imagines outside her window. Bông helps open an art room where every friend can show a different idea.",
     "Rapunzel vẽ cảnh mình tưởng tượng ngoài cửa sổ. Bông mở phòng tranh để mỗi bạn thể hiện ý riêng."
    ],
    "fact": [
     "Artists can mix colours and use lines, shapes and textures to express ideas.",
     "Họa sĩ pha màu, dùng nét, hình và chất liệu để thể hiện ý tưởng."
    ],
    "build": [
     "Tower art studio",
     "Xưởng tranh trên tháp"
    ],
    "quiz": {
     "q": [
      "What makes Rapunzel’s art room welcoming to different ideas?",
      "Điều gì làm phòng tranh Rapunzel đón nhận ý tưởng khác nhau?"
     ],
     "options": [
      [
       "Making every painting identical",
       "Bắt tranh nào cũng giống nhau"
      ],
      [
       "Letting friends create their own pictures",
       "Để bạn sáng tạo tranh riêng"
      ],
      [
       "Hiding everyone’s paints",
       "Giấu màu của mọi người"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "rapunzel-art-0",
      "prompt": [
       "Describe a picture you would paint beside Rapunzel.",
       "Con tả bức tranh mình vẽ bên Rapunzel."
      ],
      "model": [
       "I would paint a purple river under a golden moon. It would be my imaginary world.",
       "Mình vẽ dòng sông tím dưới trăng vàng. Đó là thế giới tưởng tượng của mình."
      ]
     },
     {
      "id": "rapunzel-art-1",
      "prompt": [
       "Ask Rapunzel about a detail in her painting.",
       "Con hỏi Rapunzel về một chi tiết trong tranh."
      ],
      "model": [
       "Why did you put a little boat near the lanterns? I would love to hear the story behind it.",
       "Sao bạn vẽ thuyền nhỏ gần đèn lồng? Mình muốn nghe câu chuyện phía sau."
      ]
     },
     {
      "id": "rapunzel-art-2",
      "prompt": [
       "Explain how two different paintings can both be interesting.",
       "Con giải thích vì sao hai tranh khác nhau đều có thể thú vị."
      ],
      "model": [
       "Our pictures do not have to match. Each painting can show a different feeling or idea.",
       "Tranh của mình không cần giống nhau. Mỗi bức thể hiện cảm xúc hoặc ý riêng."
      ]
     }
    ]
   },
   {
    "id": "rapunzel-lanterns",
    "title": [
     "Lanterns for a new story",
     "Đèn lồng cho chuyện mới"
    ],
    "npc": "Rapunzel & Pascal",
    "story": [
     "The village hangs lanterns along a walkway. Rapunzel visits with her friends and tells a story she has chosen for herself.",
     "Làng treo đèn dọc lối đi. Rapunzel đến cùng bạn và kể câu chuyện do mình chọn."
    ],
    "fact": [
     "Real sky lanterns can cause fires; this game uses hanging lanterns instead.",
     "Đèn trời thật có thể gây cháy; game này dùng đèn lồng treo."
    ],
    "build": [
     "Hanging lantern walkway",
     "Lối đi đèn lồng treo"
    ],
    "quiz": {
     "q": [
      "Which lantern decoration does our story team choose?",
      "Đội kể chuyện chọn trang trí đèn nào?"
     ],
     "options": [
      [
       "Flames released into the sky",
       "Thả lửa lên trời"
      ],
      [
       "Candles dropped into a forest",
       "Thả nến vào rừng"
      ],
      [
       "Lanterns hanging along a walkway",
       "Đèn lồng treo dọc lối đi"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "rapunzel-lanterns-0",
      "prompt": [
       "Invite Rapunzel to follow the hanging lantern walkway.",
       "Con mời Rapunzel đi theo lối đèn lồng treo."
      ],
      "model": [
       "Let us follow the hanging lanterns to the village. We can walk together and enjoy the colours.",
       "Theo đèn lồng treo đến làng nhé. Mình cùng đi và ngắm sắc màu."
      ]
     },
     {
      "id": "rapunzel-lanterns-1",
      "prompt": [
       "Tell Pascal what Rapunzel chose to do beyond her tower.",
       "Con kể Pascal nghe Rapunzel đã chọn làm gì ngoài tháp."
      ],
      "model": [
       "Rapunzel chose to visit the village with her friends. She brought a painting and shared her own story.",
       "Rapunzel chọn đến làng cùng bạn. Cô mang tranh và kể truyện của riêng mình."
      ]
     },
     {
      "id": "rapunzel-lanterns-2",
      "prompt": [
       "Invent a short ending for Rapunzel’s next day.",
       "Con nghĩ một đoạn kết ngắn cho ngày tiếp theo của Rapunzel."
      ],
      "model": [
       "The next morning, Rapunzel opened her art room. A new friend arrived, and together they painted another adventure.",
       "Sáng hôm sau, Rapunzel mở phòng tranh. Bạn mới đến và cả hai vẽ chuyến phiêu lưu khác."
      ]
     }
    ]
   }
  ],
  "realm": "fairy"
 },
 {
  "id": "sleeping-beauty",
  "title": [
   "The waking garden",
   "Khu vườn thức giấc"
  ],
  "cast": "Aurora · fairies · castle gardeners",
  "art": 1,
  "colour": "#d38cac",
  "intro": [
   "A spell has sent a castle to sleep. The garden fairies and Bông prepare a kind welcome for the day everyone wakes again.",
   "Phép thuật khiến lâu đài ngủ yên. Các tiên vườn và Bông chuẩn bị lời chào ấm áp cho ngày mọi người thức dậy."
  ],
  "missions": [
   {
    "id": "aurora-garden",
    "title": [
     "A path through the thorns",
     "Lối qua bụi gai"
    ],
    "npc": "Garden fairy",
    "story": [
     "The castle garden is tangled with thorny branches. Gardeners use tools to clear a walkway while Bông plans flower beds on a map.",
     "Vườn lâu đài rối đầy cành gai. Thợ vườn dùng dụng cụ dọn lối còn Bông thiết kế bồn hoa trên bản đồ."
    ],
    "fact": [
     "Thorns are sharp parts of some plants; gardeners use suitable protection and tools.",
     "Gai là phần sắc của một số cây; thợ vườn dùng đồ bảo vệ và dụng cụ phù hợp."
    ],
    "build": [
     "Waking flower garden",
     "Vườn hoa thức giấc"
    ],
    "quiz": {
     "q": [
      "Who should handle the thorny branches in Aurora’s garden?",
      "Ai nên xử lý cành gai trong vườn Aurora?"
     ],
     "options": [
      [
       "Gardeners with suitable tools",
       "Thợ vườn có dụng cụ phù hợp"
      ],
      [
       "A baby with bare hands",
       "Em bé tay không"
      ],
      [
       "A visitor running with closed eyes",
       "Khách nhắm mắt chạy"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "aurora-garden-0",
      "prompt": [
       "Tell the garden fairy how you can help without touching thorns.",
       "Con nói với tiên vườn mình giúp gì mà không chạm gai."
      ],
      "model": [
       "I can draw the flower beds on the map. The gardeners can clear the thorny branches.",
       "Mình vẽ bồn hoa lên bản đồ. Thợ vườn dọn các cành gai."
      ]
     },
     {
      "id": "aurora-garden-1",
      "prompt": [
       "Describe the welcome garden you are planning for Aurora.",
       "Con tả khu vườn chào Aurora mà mình thiết kế."
      ],
      "model": [
       "I am planning a path with yellow flowers and a shady seat. Aurora can rest and enjoy the birds.",
       "Mình làm lối hoa vàng và ghế mát. Aurora có thể nghỉ và ngắm chim."
      ]
     },
     {
      "id": "aurora-garden-2",
      "prompt": [
       "Explain how the team prepares for the castle to wake.",
       "Con giải thích cả đội chuẩn bị gì trước khi lâu đài thức giấc."
      ],
      "model": [
       "We make a clear path and plant new flowers. When everyone wakes, the garden will feel welcoming.",
       "Mình dọn lối và trồng hoa mới. Khi mọi người dậy, khu vườn sẽ đón chào."
      ]
     }
    ]
   },
   {
    "id": "aurora-clock",
    "title": [
     "The morning clock",
     "Đồng hồ buổi sáng"
    ],
    "npc": "Aurora’s fairy",
    "story": [
     "The fairies fix the old clock and prepare a gentle morning routine. Nobody knows the exact moment the story spell will end.",
     "Các tiên sửa đồng hồ cũ và chuẩn bị nếp sinh hoạt sáng nhẹ nhàng. Không ai biết phép trong truyện hết lúc nào."
    ],
    "fact": [
     "A routine is a set of things we regularly do in a useful order.",
     "Nếp sinh hoạt là các việc mình thường làm theo thứ tự có ích."
    ],
    "build": [
     "Morning clock tower",
     "Tháp đồng hồ buổi sáng"
    ],
    "quiz": {
     "q": [
      "Which plan is a simple morning routine for the waking castle?",
      "Kế hoạch nào là nếp buổi sáng đơn giản cho lâu đài thức dậy?"
     ],
     "options": [
      [
       "Put on shoes, then put on socks over them",
       "Đi giày rồi đi tất bên ngoài"
      ],
      [
       "Wash, get dressed, and have breakfast",
       "Vệ sinh, thay đồ rồi ăn sáng"
      ],
      [
       "Go to bed before getting up",
       "Đi ngủ trước khi thức dậy"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "aurora-clock-0",
      "prompt": [
       "Suggest a gentle morning routine for Aurora after the spell.",
       "Con gợi ý nếp buổi sáng nhẹ nhàng cho Aurora sau phép thuật."
      ],
      "model": [
       "She can wash, get dressed and have breakfast. Then she can take a short walk in the garden.",
       "Cô có thể vệ sinh, thay đồ, ăn sáng. Rồi đi dạo ngắn trong vườn."
      ]
     },
     {
      "id": "aurora-clock-1",
      "prompt": [
       "Ask the fairy what time the castle breakfast begins.",
       "Con hỏi tiên mấy giờ lâu đài bắt đầu ăn sáng."
      ],
      "model": [
       "What time does breakfast begin in the castle? I would like to help set the table.",
       "Mấy giờ lâu đài ăn sáng ạ? Cháu muốn giúp bày bàn."
      ]
     },
     {
      "id": "aurora-clock-2",
      "prompt": [
       "Compare the magical sleep with an ordinary night’s rest.",
       "Con so giấc ngủ phép với một đêm ngủ bình thường."
      ],
      "model": [
       "A long sleeping spell is make-believe. In real life, we rest at night and wake up for a new day.",
       "Giấc ngủ phép dài là tưởng tượng. Ngoài đời, mình nghỉ ban đêm rồi dậy đón ngày mới."
      ]
     }
    ]
   },
   {
    "id": "aurora-welcome",
    "title": [
     "A welcome after the spell",
     "Lời chào sau phép thuật"
    ],
    "npc": "Aurora",
    "story": [
     "When the spell ends, Aurora chooses to explore the garden with her friends. She is ready to begin a story of her own.",
     "Khi phép hết, Aurora chọn khám phá vườn với bạn. Cô sẵn sàng bắt đầu câu chuyện của riêng mình."
    ],
    "fact": [
     "A story can have more than one possible ending when you invent your own version.",
     "Khi tự sáng tạo phiên bản của mình, truyện có thể có nhiều kết thúc."
    ],
    "build": [
     "Aurora’s welcome pavilion",
     "Nhà đón khách Aurora"
    ],
    "quiz": {
     "q": [
      "What can Bông add when making a new ending for Aurora?",
      "Bông có thể thêm gì khi tạo kết thúc mới cho Aurora?"
     ],
     "options": [
      [
       "Only the exact old words",
       "Chỉ đúng lời cũ"
      ],
      [
       "No choices for any character",
       "Không nhân vật nào được chọn"
      ],
      [
       "Her own ideas and kind choices",
       "Ý riêng và lựa chọn tử tế"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "aurora-welcome-0",
      "prompt": [
       "Welcome Aurora and offer two places she can explore.",
       "Con chào Aurora và gợi ý hai nơi cô có thể khám phá."
      ],
      "model": [
       "Welcome back, Aurora! Would you like to visit the flower garden or the new clock tower?",
       "Mừng bạn trở lại, Aurora! Bạn muốn xem vườn hoa hay tháp đồng hồ mới?"
      ]
     },
     {
      "id": "aurora-welcome-1",
      "prompt": [
       "Tell Aurora what your team built while the castle slept.",
       "Con kể Aurora nghe cả đội xây gì khi lâu đài ngủ."
      ],
      "model": [
       "We cleared a path and built a welcome pavilion. We hoped you would enjoy a peaceful morning here.",
       "Mình dọn lối và xây nhà đón khách. Mình mong bạn có buổi sáng yên bình ở đây."
      ]
     },
     {
      "id": "aurora-welcome-2",
      "prompt": [
       "Create a new ending in which Aurora makes a choice.",
       "Con tạo kết thúc mới mà Aurora tự chọn một việc."
      ],
      "model": [
       "Aurora chose to become a garden explorer. She invited her friends, and every week they discovered a new flower.",
       "Aurora chọn làm nhà khám phá vườn. Cô mời bạn và mỗi tuần tìm một loài hoa mới."
      ]
     }
    ]
   }
  ],
  "realm": "fairy"
 },
 {
  "id": "dino-world",
  "title": [
   "Doraemon: Dinosaur Discovery",
   "Doraemon: Khám phá khủng long"
  ],
  "cast": "Doraemon · Nobita · Shizuka · Gian · Suneo",
  "art": 2,
  "colour": "#4c987f",
  "intro": [
   "Doraemon opens a story time door. The team builds a research camp and observes dinosaurs from a respectful distance. The time door is fiction; our science clues describe real discoveries.",
   "Doraemon mở cửa thời gian trong truyện. Cả đội dựng trại nghiên cứu và quan sát khủng long từ xa. Cửa thời gian là tưởng tượng; manh mối khoa học nói về khám phá thật."
  ],
  "missions": [
   {
    "id": "dino-camp",
    "title": [
     "The dinosaur research camp",
     "Trại nghiên cứu khủng long"
    ],
    "npc": "Doraemon",
    "story": [
     "Nobita wants to rush into the forest. Doraemon suggests building a camp, checking supplies and observing before exploring.",
     "Nobita muốn chạy ngay vào rừng. Doraemon đề nghị dựng trại, kiểm tra đồ và quan sát trước."
    ],
    "fact": [
     "Dinosaurs lived during the Mesozoic Era, long before modern humans.",
     "Khủng long sống trong Đại Trung Sinh, rất lâu trước người hiện đại."
    ],
    "build": [
     "Research base camp",
     "Trại nghiên cứu"
    ],
    "quiz": {
     "q": [
      "Did modern humans live alongside Tyrannosaurus rex?",
      "Người hiện đại có sống cùng thời với khủng long bạo chúa không?"
     ],
     "options": [
      [
       "No; modern humans appeared much later",
       "Không; người hiện đại xuất hiện muộn hơn nhiều"
      ],
      [
       "Yes; they built castles together",
       "Có; họ xây lâu đài cùng nhau"
      ],
      [
       "Yes; they went to school together",
       "Có; họ học cùng trường"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "dino-camp-0",
      "prompt": [
       "Ask Doraemon what to check before leaving the dinosaur camp.",
       "Con hỏi Doraemon cần kiểm tra gì trước khi rời trại khủng long."
      ],
      "model": [
       "What supplies should we check before we leave? I have water, a notebook and a map.",
       "Mình nên kiểm tra đồ gì trước khi đi? Mình có nước, sổ và bản đồ."
      ]
     },
     {
      "id": "dino-camp-1",
      "prompt": [
       "Explain to Nobita why this dinosaur trip needs a fictional time door.",
       "Con giải thích Nobita vì sao chuyến này cần cửa thời gian tưởng tượng."
      ],
      "model": [
       "These dinosaurs lived long before modern humans. Doraemon’s time door is part of our imaginary story.",
       "Những khủng long này sống trước người hiện đại rất lâu. Cửa thời gian là một phần truyện tưởng tượng."
      ]
     },
     {
      "id": "dino-camp-2",
      "prompt": [
       "Describe two jobs you would share at the research camp.",
       "Con tả hai việc mình chia nhau ở trại nghiên cứu."
      ],
      "model": [
       "I can check the map while you count our supplies. Then we can plan an observation walk.",
       "Mình xem bản đồ còn bạn đếm đồ. Sau đó cả đội lên kế hoạch đi quan sát."
      ]
     }
    ]
   },
   {
    "id": "dino-leaves",
    "title": [
     "The long-neck lookout",
     "Đài quan sát cổ dài"
    ],
    "npc": "Shizuka",
    "story": [
     "A long-necked sauropod feeds on plants near the river. Shizuka sketches its neck and asks Bông to describe what the animal is doing.",
     "Khủng long chân thằn lằn cổ dài ăn cây cạnh sông. Shizuka vẽ cổ nó và nhờ Bông tả hành động của con vật."
    ],
    "fact": [
     "Sauropods were plant-eating dinosaurs with long necks and tails.",
     "Khủng long chân thằn lằn là loài ăn thực vật, có cổ và đuôi dài."
    ],
    "build": [
     "Long-neck observation deck",
     "Đài quan sát cổ dài"
    ],
    "quiz": {
     "q": [
      "What kind of food did sauropods eat?",
      "Khủng long chân thằn lằn ăn loại thức ăn nào?"
     ],
     "options": [
      [
       "Metal tools",
       "Dụng cụ kim loại"
      ],
      [
       "Plants",
       "Thực vật"
      ],
      [
       "Birthday candles",
       "Nến sinh nhật"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "dino-leaves-0",
      "prompt": [
       "Describe the sauropod to Shizuka without approaching it.",
       "Con tả con khủng long cổ dài cho Shizuka mà không đến gần."
      ],
      "model": [
       "It has a long neck and a long tail. It is reaching towards the leaves by the river.",
       "Nó có cổ và đuôi dài. Nó vươn về phía lá bên sông."
      ]
     },
     {
      "id": "dino-leaves-1",
      "prompt": [
       "Tell your team what the dinosaur’s feeding action suggests.",
       "Con nói hành động ăn của khủng long cho thấy điều gì."
      ],
      "model": [
       "It is eating leaves, so it is a plant eater. We can watch quietly from this deck.",
       "Nó ăn lá nên là loài ăn thực vật. Mình quan sát yên lặng từ đài này."
      ]
     },
     {
      "id": "dino-leaves-2",
      "prompt": [
       "Share one detail you would put in a dinosaur field notebook.",
       "Con kể một chi tiết mình ghi vào sổ quan sát khủng long."
      ],
      "model": [
       "I would draw its long neck and write where I saw it. My notes can help me remember the observation.",
       "Mình vẽ cổ dài và ghi chỗ thấy nó. Ghi chép giúp mình nhớ điều đã quan sát."
      ]
     }
    ]
   },
   {
    "id": "dino-tracks",
    "title": [
     "Tracks in the river mud",
     "Dấu chân trên bùn sông"
    ],
    "npc": "Gian",
    "story": [
     "Gian notices footprints in soft mud. The team measures and draws them rather than guessing the animal’s colour from its tracks.",
     "Gian thấy dấu chân trên bùn mềm. Cả đội đo và vẽ thay vì đoán màu con vật từ dấu chân."
    ],
    "fact": [
     "Footprints can give clues about movement, but they do not tell us every detail about an animal.",
     "Dấu chân gợi ý cách di chuyển nhưng không cho biết mọi chi tiết về con vật."
    ],
    "build": [
     "Footprint research trail",
     "Đường nghiên cứu dấu chân"
    ],
    "quiz": {
     "q": [
      "What can a footprint alone NOT reliably tell the team?",
      "Chỉ dấu chân thì điều gì cả đội chưa biết chắc?"
     ],
     "options": [
      [
       "The shape of a print",
       "Hình dấu chân"
      ],
      [
       "The spacing between prints",
       "Khoảng cách dấu chân"
      ],
      [
       "The exact colour of the animal",
       "Màu chính xác của con vật"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "dino-tracks-0",
      "prompt": [
       "Tell Gian which footprint details you want to record.",
       "Con nói với Gian mình muốn ghi chi tiết dấu chân nào."
      ],
      "model": [
       "I want to record the shape and the distance between the prints. Could you help me draw them?",
       "Mình ghi hình dạng và khoảng cách dấu chân. Bạn giúp mình vẽ nhé?"
      ]
     },
     {
      "id": "dino-tracks-1",
      "prompt": [
       "Explain why a footprint does not reveal a dinosaur’s exact colour.",
       "Con giải thích vì sao dấu chân không cho biết chính xác màu khủng long."
      ],
      "model": [
       "The print shows the foot’s shape, but it does not show skin colour. We need other evidence for that.",
       "Dấu in cho thấy hình bàn chân chứ không thấy màu da. Mình cần bằng chứng khác."
      ]
     },
     {
      "id": "dino-tracks-2",
      "prompt": [
       "Retell how the team studied the muddy tracks.",
       "Con kể lại đội mình nghiên cứu dấu bùn thế nào."
      ],
      "model": [
       "First we noticed the prints, then we measured and drew them. We wrote down what we knew and what we did not know.",
       "Đầu tiên mình thấy dấu, rồi đo và vẽ. Cả đội ghi điều đã biết và chưa biết."
      ]
     }
    ]
   },
   {
    "id": "dino-fossil",
    "title": [
     "The fossil story lab",
     "Phòng kể chuyện hóa thạch"
    ],
    "npc": "Suneo",
    "story": [
     "Suneo finds a picture of a fossil and thinks it is a fresh bone. Doraemon explains how fossils preserve traces of ancient life.",
     "Suneo thấy ảnh hóa thạch và tưởng là xương mới. Doraemon giải thích hóa thạch giữ dấu tích sự sống cổ."
    ],
    "fact": [
     "Fossils are preserved remains or traces of organisms from the past.",
     "Hóa thạch là di tích hoặc dấu vết sinh vật từ quá khứ được lưu giữ."
    ],
    "build": [
     "Fossil learning lab",
     "Phòng học hóa thạch"
    ],
    "quiz": {
     "q": [
      "Which example can be a fossil trace?",
      "Ví dụ nào có thể là dấu vết hóa thạch?"
     ],
     "options": [
      [
       "An ancient footprint preserved in rock",
       "Dấu chân cổ được lưu trong đá"
      ],
      [
       "A plastic toy made yesterday",
       "Đồ chơi nhựa làm hôm qua"
      ],
      [
       "A freshly drawn cartoon",
       "Tranh hoạt hình vừa vẽ"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "dino-fossil-0",
      "prompt": [
       "Explain a fossil to Suneo using your own simple words.",
       "Con giải thích hóa thạch cho Suneo bằng lời đơn giản của mình."
      ],
      "model": [
       "A fossil is a preserved trace of life from long ago. It can help us learn about ancient animals.",
       "Hóa thạch là dấu sự sống xưa được lưu giữ. Nó giúp mình học về động vật cổ."
      ]
     },
     {
      "id": "dino-fossil-1",
      "prompt": [
       "Ask Doraemon how to learn more about an unfamiliar fossil picture.",
       "Con hỏi Doraemon cách tìm hiểu ảnh hóa thạch chưa biết."
      ],
      "model": [
       "Where could we find more information about this fossil? We could compare it with a museum guide.",
       "Mình tìm thêm thông tin hóa thạch này ở đâu? Mình so với sách hướng dẫn bảo tàng được."
      ]
     },
     {
      "id": "dino-fossil-2",
      "prompt": [
       "Describe what a careful fossil researcher records.",
       "Con tả nhà nghiên cứu hóa thạch cẩn thận ghi gì."
      ],
      "model": [
       "A researcher records where a fossil was found and what it looks like. Careful notes help others study it.",
       "Nhà nghiên cứu ghi nơi tìm và hình dáng hóa thạch. Ghi chép cẩn thận giúp người khác tìm hiểu."
      ]
     }
    ]
   },
   {
    "id": "dino-museum",
    "title": [
     "A museum for new discoveries",
     "Bảo tàng khám phá mới"
    ],
    "npc": "Doraemon & friends",
    "story": [
     "The team returns with drawings, not wild animals. Bông creates an exhibition that separates observations from things the friends imagined.",
     "Cả đội trở về với tranh quan sát, không mang thú hoang. Bông làm triển lãm tách điều đã quan sát khỏi tưởng tượng."
    ],
    "fact": [
     "Scientists update explanations when new evidence becomes available.",
     "Nhà khoa học cập nhật cách giải thích khi có bằng chứng mới."
    ],
    "build": [
     "Dinosaur discovery museum",
     "Bảo tàng khám phá khủng long"
    ],
    "quiz": {
     "q": [
      "What should the team do if new evidence changes an old dinosaur idea?",
      "Có bằng chứng mới làm thay đổi ý cũ về khủng long, cả đội nên làm gì?"
     ],
     "options": [
      [
       "Ignore the evidence",
       "Bỏ qua bằng chứng"
      ],
      [
       "Update the explanation",
       "Cập nhật cách giải thích"
      ],
      [
       "Hide every notebook",
       "Giấu hết sổ"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "dino-museum-0",
      "prompt": [
       "Welcome visitors to your dinosaur exhibition and name two exhibits.",
       "Con chào khách đến triển lãm khủng long và giới thiệu hai món trưng bày."
      ],
      "model": [
       "Welcome to our dinosaur exhibition! You can see our footprint drawings and our sauropod observation notes.",
       "Chào mừng đến triển lãm khủng long! Mời xem tranh dấu chân và sổ quan sát cổ dài."
      ]
     },
     {
      "id": "dino-museum-1",
      "prompt": [
       "Explain which part of your trip was imaginary and which part taught science.",
       "Con giải thích phần nào chuyến đi là tưởng tượng, phần nào dạy khoa học."
      ],
      "model": [
       "The time door was imaginary, but fossils and dinosaur tracks are real things scientists study.",
       "Cửa thời gian là tưởng tượng, còn hóa thạch và dấu khủng long là thứ nhà khoa học thật nghiên cứu."
      ]
     },
     {
      "id": "dino-museum-2",
      "prompt": [
       "Tell Doraemon how your research team could learn something new next time.",
       "Con nói với Doraemon lần sau đội nghiên cứu học điều mới thế nào."
      ],
      "model": [
       "Next time we could ask a new question and compare more evidence. We will change our ideas if the evidence changes.",
       "Lần sau mình hỏi câu mới và so thêm bằng chứng. Bằng chứng đổi thì mình cập nhật ý."
      ]
     }
    ]
   }
  ],
  "realm": "doraemon"
 },
 {
  "id": "ocean-world",
  "title": [
   "Doraemon: Ocean Explorers",
   "Doraemon: Nhà khám phá đại dương"
  ],
  "cast": "Doraemon · Nobita · Shizuka · sea friends",
  "art": 3,
  "colour": "#238dab",
  "intro": [
   "Doraemon’s imaginary submarine brings the friends below the waves. They build an ocean station, learn about sea life and return with a plan to care for it.",
   "Tàu ngầm tưởng tượng của Doraemon đưa bạn bè xuống biển. Họ dựng trạm đại dương, học về sinh vật biển và lập kế hoạch chăm sóc biển."
  ],
  "missions": [
   {
    "id": "ocean-sub",
    "title": [
     "The blue submarine",
     "Tàu ngầm xanh"
    ],
    "npc": "Doraemon",
    "story": [
     "Doraemon checks the submarine before the team sets off. Nobita reads the route while Bông practises explaining where the team will go.",
     "Doraemon kiểm tra tàu trước lúc khởi hành. Nobita xem đường còn Bông tập giải thích nơi cả đội sẽ đến."
    ],
    "fact": [
     "A submarine is a vehicle that can travel underwater.",
     "Tàu ngầm là phương tiện có thể di chuyển dưới nước."
    ],
    "build": [
     "Ocean research station",
     "Trạm nghiên cứu biển"
    ],
    "quiz": {
     "q": [
      "Which vehicle can carry our story team below the sea surface?",
      "Phương tiện nào đưa đội trong truyện xuống dưới mặt biển?"
     ],
     "options": [
      [
       "A road bicycle",
       "Xe đạp đường bộ"
      ],
      [
       "A hot-air balloon",
       "Khinh khí cầu"
      ],
      [
       "A submarine",
       "Tàu ngầm"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "ocean-sub-0",
      "prompt": [
       "Tell Doraemon where you hope the submarine will take your team.",
       "Con nói Doraemon mình mong tàu ngầm đưa đội đến đâu."
      ],
      "model": [
       "I hope we can visit a coral reef. I would like to observe the fish without disturbing them.",
       "Mình mong đến rạn san hô. Mình muốn ngắm cá mà không làm phiền."
      ]
     },
     {
      "id": "ocean-sub-1",
      "prompt": [
       "Ask Nobita which supplies the ocean station needs.",
       "Con hỏi Nobita trạm biển cần đồ gì."
      ],
      "model": [
       "What supplies does our ocean station need? I can bring a camera and a waterproof notebook.",
       "Trạm biển cần đồ gì? Mình mang máy ảnh và sổ chống nước được."
      ]
     },
     {
      "id": "ocean-sub-2",
      "prompt": [
       "Introduce the purpose of your underwater expedition.",
       "Con giới thiệu mục đích chuyến thám hiểm dưới nước."
      ],
      "model": [
       "We are exploring the ocean to learn about sea life. We will observe carefully and share what we discover.",
       "Mình khám phá biển để học về sinh vật biển. Cả đội quan sát kỹ và chia sẻ khám phá."
      ]
     }
    ]
   },
   {
    "id": "ocean-reef",
    "title": [
     "The living coral reef",
     "Rạn san hô sống"
    ],
    "npc": "Shizuka",
    "story": [
     "Shizuka sees tiny fish sheltering among corals. Bông adds a viewing window to the station so visitors can look without touching.",
     "Shizuka thấy cá nhỏ trú giữa san hô. Bông lắp cửa sổ quan sát để khách nhìn mà không chạm."
    ],
    "fact": [
     "Corals are animals, and coral reefs provide homes for many kinds of sea life.",
     "San hô là động vật; rạn san hô là nhà của nhiều loài sinh vật biển."
    ],
    "build": [
     "Coral viewing room",
     "Phòng ngắm san hô"
    ],
    "quiz": {
     "q": [
      "What are living corals?",
      "San hô sống là gì?"
     ],
     "options": [
      [
       "Animals",
       "Động vật"
      ],
      [
       "Plastic decorations",
       "Đồ trang trí nhựa"
      ],
      [
       "Underwater flowers made of glass",
       "Hoa thủy tinh dưới nước"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "ocean-reef-0",
      "prompt": [
       "Describe to Shizuka how the small fish use the reef.",
       "Con tả Shizuka nghe cá nhỏ dùng rạn san hô thế nào."
      ],
      "model": [
       "The small fish swim between the corals. The reef gives them places to hide and find food.",
       "Cá nhỏ bơi giữa san hô. Rạn cho chúng chỗ ẩn và tìm thức ăn."
      ]
     },
     {
      "id": "ocean-reef-1",
      "prompt": [
       "Explain why your station has a window instead of a touching game.",
       "Con giải thích vì sao trạm có cửa sổ ngắm thay vì trò chạm."
      ],
      "model": [
       "We can watch through the window without touching the corals. We want to keep their home healthy.",
       "Mình ngắm qua cửa sổ mà không chạm san hô. Mình muốn giữ nhà chúng khỏe."
      ]
     },
     {
      "id": "ocean-reef-2",
      "prompt": [
       "Tell a visitor one surprising fact about the coral reef.",
       "Con kể khách một điều bất ngờ về rạn san hô."
      ],
      "model": [
       "Corals are animals, even though some look like plants. Together they can form homes for many sea creatures.",
       "San hô là động vật dù có loài giống cây. Chúng cùng tạo nhà cho nhiều sinh vật biển."
      ]
     }
    ]
   },
   {
    "id": "ocean-whale",
    "title": [
     "The whale listening deck",
     "Đài lắng nghe cá voi"
    ],
    "npc": "Nobita",
    "story": [
     "A whale rises to the surface, and Nobita wonders why. The team records a drawing and learns how a whale breathes.",
     "Cá voi nổi lên mặt nước làm Nobita thắc mắc. Cả đội vẽ lại và tìm hiểu cá voi thở thế nào."
    ],
    "fact": [
     "Whales are mammals that breathe air through blowholes.",
     "Cá voi là động vật có vú, hít không khí qua lỗ thở."
    ],
    "build": [
     "Whale observation deck",
     "Đài quan sát cá voi"
    ],
    "quiz": {
     "q": [
      "Why does a whale need to come to the surface?",
      "Vì sao cá voi cần lên mặt nước?"
     ],
     "options": [
      [
       "To grow leaves",
       "Để mọc lá"
      ],
      [
       "To breathe air",
       "Để hít không khí"
      ],
      [
       "To become a fish",
       "Để thành cá"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "ocean-whale-0",
      "prompt": [
       "Explain to Nobita why a whale comes up to the surface.",
       "Con giải thích Nobita vì sao cá voi lên mặt nước."
      ],
      "model": [
       "A whale is a mammal and needs to breathe air. It comes to the surface to use its blowhole.",
       "Cá voi là động vật có vú và cần hít không khí. Nó lên mặt nước để thở qua lỗ thở."
      ]
     },
     {
      "id": "ocean-whale-1",
      "prompt": [
       "Compare a whale and a reef fish in one useful way.",
       "Con so sánh cá voi và cá rạn bằng một điểm có ích."
      ],
      "model": [
       "Both live in the sea, but a whale breathes air. Most fish take oxygen from water using gills.",
       "Cả hai sống ở biển, nhưng cá voi hít không khí. Phần lớn cá lấy ôxy trong nước bằng mang."
      ]
     },
     {
      "id": "ocean-whale-2",
      "prompt": [
       "Describe a respectful whale-watching plan for your story team.",
       "Con tả kế hoạch xem cá voi tôn trọng con vật."
      ],
      "model": [
       "We will watch from a distance and give the whale space. We can draw what we see without chasing it.",
       "Mình nhìn từ xa và để cá voi có không gian. Cả đội vẽ điều thấy mà không đuổi theo."
      ]
     }
    ]
   },
   {
    "id": "ocean-turtle",
    "title": [
     "A clean turtle beach",
     "Bãi biển sạch cho rùa"
    ],
    "npc": "Shizuka",
    "story": [
     "The friends find litter near a turtle beach. In the game, Bông sorts clean model objects and builds a bin station for visitors.",
     "Các bạn thấy rác gần bãi rùa. Trong game, Bông phân loại vật mẫu sạch và xây trạm thùng rác cho khách."
    ],
    "fact": [
     "Many sea turtles lay eggs in nests on beaches.",
     "Nhiều loài rùa biển đẻ trứng trong tổ trên bãi biển."
    ],
    "build": [
     "Turtle beach care station",
     "Trạm chăm bãi rùa"
    ],
    "quiz": {
     "q": [
      "Where do many sea turtles lay their eggs?",
      "Nhiều loài rùa biển đẻ trứng ở đâu?"
     ],
     "options": [
      [
       "In a tree library",
       "Trong thư viện trên cây"
      ],
      [
       "On the Moon",
       "Trên Mặt Trăng"
      ],
      [
       "In nests on beaches",
       "Trong tổ trên bãi biển"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "ocean-turtle-0",
      "prompt": [
       "Tell Shizuka how your game team can make the turtle beach cleaner.",
       "Con nói Shizuka đội trong game làm bãi rùa sạch hơn thế nào."
      ],
      "model": [
       "We can sort the model litter and add bins for visitors. We will leave the turtle nests alone.",
       "Mình phân loại rác mẫu và thêm thùng cho khách. Cả đội không làm phiền tổ rùa."
      ]
     },
     {
      "id": "ocean-turtle-1",
      "prompt": [
       "Ask a beach guide how to observe a turtle nest respectfully.",
       "Con hỏi hướng dẫn viên bãi biển cách xem tổ rùa tôn trọng."
      ],
      "model": [
       "Where should we stand to avoid disturbing the nest? We would like to learn while giving the turtles space.",
       "Mình nên đứng đâu để không làm phiền tổ? Mình muốn học mà vẫn để rùa có không gian."
      ]
     },
     {
      "id": "ocean-turtle-2",
      "prompt": [
       "Explain one habit you can change to help the sea.",
       "Con giải thích một thói quen mình đổi để giúp biển."
      ],
      "model": [
       "I can use my refillable water bottle and put litter in the right bin. Small habits can help keep the sea cleaner.",
       "Mình dùng bình nước nhiều lần và bỏ rác đúng thùng. Thói quen nhỏ giúp biển sạch hơn."
      ]
     }
    ]
   },
   {
    "id": "ocean-story",
    "title": [
     "The ocean story centre",
     "Trung tâm kể chuyện biển"
    ],
    "npc": "Doraemon & friends",
    "story": [
     "Back at the station, the team connects its discoveries. Visitors can hear about living coral, air-breathing whales and quiet turtle beaches.",
     "Về trạm, cả đội kết nối các khám phá. Khách nghe về san hô sống, cá voi hít khí và bãi rùa yên tĩnh."
    ],
    "fact": [
     "An ecosystem includes living things and the environment they interact with.",
     "Hệ sinh thái gồm sinh vật và môi trường mà chúng tương tác."
    ],
    "build": [
     "Ocean discovery centre",
     "Trung tâm khám phá biển"
    ],
    "quiz": {
     "q": [
      "Which pair belongs in a coral reef ecosystem?",
      "Cặp nào thuộc hệ sinh thái rạn san hô?"
     ],
     "options": [
      [
       "Corals and reef fish",
       "San hô và cá rạn"
      ],
      [
       "Space helmets and Moon craters",
       "Mũ vũ trụ và hố Mặt Trăng"
      ],
      [
       "Castle clocks and curtains",
       "Đồng hồ lâu đài và rèm"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "ocean-story-0",
      "prompt": [
       "Guide a visitor through three ocean discoveries in order.",
       "Con dẫn khách qua ba khám phá biển theo thứ tự."
      ],
      "model": [
       "First we watched the coral reef. Then we learned how whales breathe. Finally, we helped care for a turtle beach.",
       "Đầu tiên mình ngắm rạn san hô. Rồi học cá voi thở. Cuối cùng giúp chăm bãi rùa."
      ]
     },
     {
      "id": "ocean-story-1",
      "prompt": [
       "Tell Doraemon which ocean animal you would study next and why.",
       "Con nói Doraemon lần sau muốn tìm hiểu con vật biển nào và vì sao."
      ],
      "model": [
       "I would like to study an octopus because I wonder how it uses its arms. We could look for a new science book.",
       "Mình muốn học về bạch tuộc vì tò mò nó dùng tay thế nào. Mình tìm sách khoa học mới được."
      ]
     },
     {
      "id": "ocean-story-2",
      "prompt": [
       "Create a short ocean adventure ending with a caring action.",
       "Con tạo kết thúc chuyến biển có một việc quan tâm."
      ],
      "model": [
       "The friends returned to shore with their drawings. They shared their discoveries and invited visitors to keep the beach clean.",
       "Các bạn về bờ với tranh. Họ chia sẻ khám phá và mời khách giữ bãi biển sạch."
      ]
     }
    ]
   }
  ],
  "realm": "doraemon"
 },
 {
  "id": "space-world",
  "title": [
   "Doraemon: Space Mission",
   "Doraemon: Nhiệm vụ không gian"
  ],
  "cast": "Doraemon · Nobita · Shizuka · mission team",
  "art": 4,
  "colour": "#6862b0",
  "intro": [
   "An imaginary rocket launches the team into a space story. The friends build a Moon base and learn why real space explorers need careful plans.",
   "Tên lửa tưởng tượng đưa cả đội vào truyện không gian. Các bạn xây căn cứ Mặt Trăng và học vì sao nhà thám hiểm thật cần kế hoạch cẩn thận."
  ],
  "missions": [
   {
    "id": "space-launch",
    "title": [
     "Ready for launch",
     "Sẵn sàng phóng"
    ],
    "npc": "Doraemon",
    "story": [
     "Doraemon gives each team member a launch job. Bông checks the mission list and explains the destination before the countdown.",
     "Doraemon giao việc phóng cho từng bạn. Bông xem danh sách nhiệm vụ và giải thích điểm đến trước khi đếm ngược."
    ],
    "fact": [
     "A rocket can carry spacecraft beyond Earth’s atmosphere.",
     "Tên lửa có thể đưa tàu vũ trụ vượt ra ngoài khí quyển Trái Đất."
    ],
    "build": [
     "Mission launch pad",
     "Bệ phóng nhiệm vụ"
    ],
    "quiz": {
     "q": [
      "Which vehicle launches our spacecraft into space?",
      "Phương tiện nào phóng tàu của đội vào không gian?"
     ],
     "options": [
      [
       "A garden wheelbarrow",
       "Xe cút kít"
      ],
      [
       "A rocket",
       "Tên lửa"
      ],
      [
       "A forest carriage",
       "Cỗ xe rừng"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "space-launch-0",
      "prompt": [
       "Tell mission control where your story rocket is going.",
       "Con nói trung tâm điều khiển tên lửa trong truyện đi đâu."
      ],
      "model": [
       "Our rocket is heading towards the Moon. We plan to build a small research base there.",
       "Tên lửa của đội đến Mặt Trăng. Mình định xây căn cứ nghiên cứu nhỏ ở đó."
      ]
     },
     {
      "id": "space-launch-1",
      "prompt": [
       "Ask Doraemon to confirm your launch job.",
       "Con nhờ Doraemon xác nhận việc mình làm lúc phóng."
      ],
      "model": [
       "Could you confirm my launch job? I am checking the mission list before the countdown.",
       "Bạn xác nhận việc phóng của mình nhé? Mình đang xem danh sách trước khi đếm ngược."
      ]
     },
     {
      "id": "space-launch-2",
      "prompt": [
       "Explain why every space team member needs a clear role.",
       "Con giải thích vì sao mỗi thành viên đội vũ trụ cần vai trò rõ."
      ],
      "model": [
       "Clear roles help the team know what to check. We can share information instead of all doing the same job.",
       "Vai trò rõ giúp đội biết kiểm tra gì. Mình chia sẻ thông tin thay vì cùng làm một việc."
      ]
     }
    ]
   },
   {
    "id": "space-moon",
    "title": [
     "A breathing room on the Moon",
     "Phòng thở trên Mặt Trăng"
    ],
    "npc": "Shizuka",
    "story": [
     "Shizuka steps into the story Moon base through an airlock. Bông helps plan a sealed living room and remembers to keep helmets on outside.",
     "Shizuka qua buồng khóa khí vào căn cứ Mặt Trăng trong truyện. Bông thiết kế phòng kín và nhớ giữ mũ khi ra ngoài."
    ],
    "fact": [
     "The Moon has no breathable atmosphere for humans.",
     "Mặt Trăng không có khí quyển để con người hít thở."
    ],
    "build": [
     "Moon living base",
     "Căn cứ sống trên Mặt Trăng"
    ],
    "quiz": {
     "q": [
      "What does a person need outside a real Moon base?",
      "Người ở ngoài căn cứ Mặt Trăng thật cần gì?"
     ],
     "options": [
      [
       "Only a party hat",
       "Chỉ mũ tiệc"
      ],
      [
       "Only a swimming ring",
       "Chỉ phao bơi"
      ],
      [
       "A suitable spacesuit with life support",
       "Bộ đồ vũ trụ có hỗ trợ sự sống phù hợp"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "space-moon-0",
      "prompt": [
       "Explain to Shizuka why your team keeps helmets on outside.",
       "Con giải thích Shizuka vì sao đội giữ mũ khi ở ngoài."
      ],
      "model": [
       "There is no breathable air on the Moon. Our spacesuits provide the air and protection we need.",
       "Mặt Trăng không có không khí để thở. Đồ vũ trụ cung cấp khí và bảo vệ mình."
      ]
     },
     {
      "id": "space-moon-1",
      "prompt": [
       "Describe two things you would put in the Moon living room.",
       "Con tả hai thứ mình đặt trong phòng sống ở Mặt Trăng."
      ],
      "model": [
       "I would add a place to rest and a table for experiments. The room must also have safe air inside.",
       "Mình thêm chỗ nghỉ và bàn thí nghiệm. Phòng cũng phải có không khí an toàn bên trong."
      ]
     },
     {
      "id": "space-moon-2",
      "prompt": [
       "Give a short instruction before your team enters the airlock.",
       "Con đưa hướng dẫn ngắn trước lúc đội vào buồng khóa khí."
      ],
      "model": [
       "Let us follow the airlock steps carefully. We will check the doors and listen to mission control.",
       "Mình theo các bước buồng khóa khí cẩn thận nhé. Cả đội kiểm tra cửa và nghe điều khiển."
      ]
     }
    ]
   },
   {
    "id": "space-earth",
    "title": [
     "Our blue home from above",
     "Ngôi nhà xanh nhìn từ trên"
    ],
    "npc": "Nobita",
    "story": [
     "Nobita sees Earth through the base window. The team talks about oceans, land and the air surrounding our shared home.",
     "Nobita ngắm Trái Đất qua cửa căn cứ. Cả đội nói về biển, đất liền và không khí quanh ngôi nhà chung."
    ],
    "fact": [
     "Earth’s atmosphere contains the air we breathe and helps protect life.",
     "Khí quyển Trái Đất chứa không khí để thở và góp phần bảo vệ sự sống."
    ],
    "build": [
     "Earth observation window",
     "Cửa sổ quan sát Trái Đất"
    ],
    "quiz": {
     "q": [
      "What is Earth’s atmosphere?",
      "Khí quyển Trái Đất là gì?"
     ],
     "options": [
      [
       "The layer of gases around Earth",
       "Lớp khí bao quanh Trái Đất"
      ],
      [
       "A solid ring of castle walls",
       "Vòng tường lâu đài rắn"
      ],
      [
       "An ocean made of lamps",
       "Đại dương bằng đèn"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "space-earth-0",
      "prompt": [
       "Describe Earth to Nobita from the Moon base window.",
       "Con tả Trái Đất cho Nobita từ cửa sổ căn cứ Mặt Trăng."
      ],
      "model": [
       "Earth looks blue and white from here. I can imagine its oceans, clouds and the places where people live.",
       "Trái Đất trông xanh và trắng từ đây. Mình hình dung biển, mây và nơi mọi người sống."
      ]
     },
     {
      "id": "space-earth-1",
      "prompt": [
       "Explain why Earth’s air matters to your space team.",
       "Con giải thích không khí Trái Đất quan trọng với đội vũ trụ ra sao."
      ],
      "model": [
       "Earth has an atmosphere with air we can breathe. On the Moon, we need special equipment to stay alive.",
       "Trái Đất có khí quyển với khí để thở. Trên Mặt Trăng, mình cần thiết bị đặc biệt để sống."
      ]
     },
     {
      "id": "space-earth-2",
      "prompt": [
       "Send a short caring message from the Moon to your home planet.",
       "Con gửi thông điệp quan tâm ngắn từ Mặt Trăng về hành tinh nhà."
      ],
      "model": [
       "Hello, Earth! Seeing our home from far away reminds me to care for its water, air and living things.",
       "Chào Trái Đất! Nhìn nhà từ xa nhắc mình giữ gìn nước, khí và sinh vật."
      ]
     }
    ]
   },
   {
    "id": "space-saturn",
    "title": [
     "Saturn through the telescope",
     "Ngắm Sao Thổ qua kính"
    ],
    "npc": "Doraemon",
    "story": [
     "The team stays at the Moon base and uses a story telescope to look at Saturn. Bông learns that a giant planet is not a solid playground.",
     "Đội ở căn cứ Mặt Trăng, dùng kính trong truyện ngắm Sao Thổ. Bông học hành tinh khổng lồ không phải sân chơi rắn."
    ],
    "fact": [
     "Saturn is a gas giant with rings made mostly of pieces of ice, with rock and dust.",
     "Sao Thổ là hành tinh khí khổng lồ, có vành đai chủ yếu gồm mảnh băng, cùng đá và bụi."
    ],
    "build": [
     "Planet telescope dome",
     "Vòm kính thiên văn"
    ],
    "quiz": {
     "q": [
      "What are Saturn’s rings mostly made of?",
      "Vành đai Sao Thổ chủ yếu gồm gì?"
     ],
     "options": [
      [
       "Golden ribbons",
       "Ruy băng vàng"
      ],
      [
       "Pieces of ice",
       "Các mảnh băng"
      ],
      [
       "Wooden stairs",
       "Cầu thang gỗ"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "space-saturn-0",
      "prompt": [
       "Ask Doraemon a question about Saturn’s rings.",
       "Con hỏi Doraemon một câu về vành đai Sao Thổ."
      ],
      "model": [
       "What are Saturn’s rings made of? Through the telescope, they look like bright bands.",
       "Vành đai Sao Thổ gồm gì? Nhìn qua kính, chúng giống những dải sáng."
      ]
     },
     {
      "id": "space-saturn-1",
      "prompt": [
       "Explain why your team is observing Saturn instead of landing on a solid surface there.",
       "Con giải thích vì sao đội ngắm Sao Thổ chứ không hạ lên mặt đất rắn ở đó."
      ],
      "model": [
       "Saturn is a gas giant, not a rocky world like the Moon. We are learning about it from our telescope.",
       "Sao Thổ là hành tinh khí, không phải thế giới đá như Mặt Trăng. Mình tìm hiểu qua kính."
      ]
     },
     {
      "id": "space-saturn-2",
      "prompt": [
       "Compare the Moon and Saturn using one difference.",
       "Con so Mặt Trăng và Sao Thổ bằng một điểm khác."
      ],
      "model": [
       "The Moon has a rocky surface, while Saturn is a gas giant. Both are interesting places to study.",
       "Mặt Trăng có bề mặt đá, còn Sao Thổ là hành tinh khí. Cả hai đều đáng tìm hiểu."
      ]
     }
    ]
   },
   {
    "id": "space-return",
    "title": [
     "Mission homecoming",
     "Nhiệm vụ trở về"
    ],
    "npc": "Space team",
    "story": [
     "The friends finish their Moon base and prepare a report before returning home. Each explorer shares a discovery and a new question.",
     "Các bạn hoàn thành căn cứ và chuẩn bị báo cáo trước lúc về. Mỗi nhà khám phá chia sẻ phát hiện và câu hỏi mới."
    ],
    "fact": [
     "A mission report describes what a team did, learned and still wants to investigate.",
     "Báo cáo nhiệm vụ kể đội đã làm gì, học gì và còn muốn nghiên cứu gì."
    ],
    "build": [
     "Space discovery observatory",
     "Đài khám phá vũ trụ"
    ],
    "quiz": {
     "q": [
      "Which sentence belongs in a useful space mission report?",
      "Câu nào phù hợp với báo cáo nhiệm vụ vũ trụ có ích?"
     ],
     "options": [
      [
       "We learned nothing and will hide our notes",
       "Mình không học gì và giấu sổ"
      ],
      [
       "Every planet is a safe playground",
       "Hành tinh nào cũng là sân chơi an toàn"
      ],
      [
       "We studied the Moon and want to learn about Mars next",
       "Mình tìm hiểu Mặt Trăng và muốn học Sao Hỏa tiếp"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "space-return-0",
      "prompt": [
       "Report two discoveries from your Moon mission.",
       "Con báo cáo hai khám phá trong nhiệm vụ Mặt Trăng."
      ],
      "model": [
       "We learned that the Moon has no breathable air and that Saturn has icy rings. Our team kept careful notes.",
       "Mình học Mặt Trăng không có khí để thở, Sao Thổ có vành băng. Đội ghi chép cẩn thận."
      ]
     },
     {
      "id": "space-return-1",
      "prompt": [
       "Tell the space team what you would investigate on another mission.",
       "Con nói với đội vũ trụ mình muốn tìm hiểu gì ở nhiệm vụ khác."
      ],
      "model": [
       "I would like to learn about Mars and its rocks. My new question is how scientists look for signs of past water.",
       "Mình muốn học Sao Hỏa và đá của nó. Câu hỏi mới là nhà khoa học tìm dấu nước xưa thế nào."
      ]
     },
     {
      "id": "space-return-2",
      "prompt": [
       "Retell the launch, Moon base visit and return as a short story.",
       "Con kể phóng tàu, thăm căn cứ và trở về thành chuyện ngắn."
      ],
      "model": [
       "First our team launched a rocket. We built a Moon base and observed Earth and Saturn. Finally, we returned with discoveries to share.",
       "Đầu tiên đội phóng tên lửa. Mình xây căn cứ, ngắm Trái Đất và Sao Thổ. Cuối cùng về chia sẻ khám phá."
      ]
     }
    ]
   }
  ],
  "realm": "doraemon"
 },
 {
  "id": "ice-age",
  "title": [
   "Doraemon: Ice Age Trails",
   "Doraemon: Dấu chân thời tiền sử"
  ],
  "cast": "Doraemon · Nobita · Shizuka · mammoth family",
  "art": 5,
  "colour": "#7396ac",
  "intro": [
   "The time door opens in an Ice Age story, much later than the age of T. rex. The friends build a research shelter and learn about mammoths and early people.",
   "Cửa thời gian mở vào truyện Kỷ Băng Hà, muộn hơn thời khủng long bạo chúa rất nhiều. Các bạn dựng chỗ trú nghiên cứu và học về voi ma mút, người cổ."
  ],
  "missions": [
   {
    "id": "ice-shelter",
    "title": [
     "Shelter by the ancient river",
     "Chỗ trú bên sông cổ"
    ],
    "npc": "Doraemon",
    "story": [
     "A cold wind blows along the river. Doraemon and the team build a shelter before beginning their Ice Age observations.",
     "Gió lạnh thổi dọc sông. Doraemon và cả đội dựng chỗ trú trước khi quan sát Kỷ Băng Hà."
    ],
    "fact": [
     "Ice Ages included long periods when large ice sheets covered more land than today.",
     "Kỷ băng hà gồm các giai đoạn dài khi băng phủ nhiều đất hơn ngày nay."
    ],
    "build": [
     "Ice Age research shelter",
     "Chỗ trú nghiên cứu băng hà"
    ],
    "quiz": {
     "q": [
      "What should the story team prepare before observing in the cold wind?",
      "Đội trong truyện nên chuẩn bị gì trước khi quan sát trong gió lạnh?"
     ],
     "options": [
      [
       "A shelter and suitable warm clothing",
       "Chỗ trú và đồ ấm phù hợp"
      ],
      [
       "Only thin beach clothes",
       "Chỉ đồ biển mỏng"
      ],
      [
       "A swimming race",
       "Cuộc thi bơi"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "ice-shelter-0",
      "prompt": [
       "Ask Doraemon where to build a shelter away from the river edge.",
       "Con hỏi Doraemon chỗ dựng nơi trú cách mép sông."
      ],
      "model": [
       "Where should we build our shelter? Let us choose a place away from the river edge.",
       "Mình dựng chỗ trú ở đâu? Chọn nơi cách mép sông nhé."
      ]
     },
     {
      "id": "ice-shelter-1",
      "prompt": [
       "Tell your companion what you will wear for the cold expedition.",
       "Con nói bạn đồng hành mình mặc gì cho chuyến lạnh."
      ],
      "model": [
       "I will wear a warm coat, a hat and sturdy boots. I want to stay comfortable while we observe.",
       "Mình mặc áo ấm, đội mũ, đi bốt chắc. Mình muốn thoải mái khi quan sát."
      ]
     },
     {
      "id": "ice-shelter-2",
      "prompt": [
       "Explain why the team builds a shelter before exploring.",
       "Con giải thích vì sao đội dựng chỗ trú trước khi khám phá."
      ],
      "model": [
       "The wind is cold, so we need a place to rest and check our supplies. Then we can plan a careful walk.",
       "Gió lạnh nên mình cần chỗ nghỉ và kiểm tra đồ. Rồi mới lên kế hoạch đi cẩn thận."
      ]
     }
    ]
   },
   {
    "id": "ice-mammoth",
    "title": [
     "The woolly mammoth lookout",
     "Đài ngắm voi ma mút"
    ],
    "npc": "Shizuka",
    "story": [
     "Shizuka spots a woolly mammoth and its calf. Bông builds a distant observation point and describes the animals without following them.",
     "Shizuka thấy voi ma mút lông xoăn và con. Bông dựng điểm ngắm từ xa và tả mà không đi theo chúng."
    ],
    "fact": [
     "Woolly mammoths were relatives of elephants, with long hair and curved tusks.",
     "Voi ma mút lông xoăn có họ với voi, có lông dài và ngà cong."
    ],
    "build": [
     "Mammoth observation point",
     "Điểm ngắm voi ma mút"
    ],
    "quiz": {
     "q": [
      "Which living animal is a relative of the woolly mammoth?",
      "Động vật còn sống nào có họ với voi ma mút?"
     ],
     "options": [
      [
       "A penguin",
       "Chim cánh cụt"
      ],
      [
       "An elephant",
       "Voi"
      ],
      [
       "A butterfly",
       "Bướm"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "ice-mammoth-0",
      "prompt": [
       "Describe the mammoth family to Shizuka from your lookout.",
       "Con tả gia đình ma mút cho Shizuka từ đài ngắm."
      ],
      "model": [
       "The large mammoth has long hair and curved tusks. Its calf is walking close beside it.",
       "Ma mút lớn có lông dài và ngà cong. Con nhỏ đi sát bên."
      ]
     },
     {
      "id": "ice-mammoth-1",
      "prompt": [
       "Compare a woolly mammoth with an elephant.",
       "Con so ma mút lông xoăn với voi."
      ],
      "model": [
       "Both have trunks and are related, but the woolly mammoth had a much hairier coat for a cold environment.",
       "Cả hai có vòi và cùng họ, nhưng ma mút có bộ lông dày hơn nhiều trong môi trường lạnh."
      ]
     },
     {
      "id": "ice-mammoth-2",
      "prompt": [
       "Explain why the team watches the calf without approaching.",
       "Con giải thích vì sao đội ngắm voi con mà không đến gần."
      ],
      "model": [
       "We want to give the mammoth family space. Watching from our lookout lets us learn without disturbing them.",
       "Mình muốn gia đình ma mút có không gian. Ngắm từ đài giúp mình học mà không làm phiền."
      ]
     }
    ]
   },
   {
    "id": "ice-timeline",
    "title": [
     "Two very different times",
     "Hai thời kỳ rất khác"
    ],
    "npc": "Nobita",
    "story": [
     "Nobita puts a T. rex picture next to an Ice Age person on one timeline. Doraemon helps him separate the two times by many millions of years.",
     "Nobita đặt ảnh T. rex cạnh người Kỷ Băng Hà trên cùng dòng thời gian. Doraemon giúp tách hai thời kỳ cách nhau hàng chục triệu năm."
    ],
    "fact": [
     "Non-avian dinosaurs such as T. rex disappeared about 66 million years ago, long before humans.",
     "Khủng long không phải chim như T. rex biến mất khoảng 66 triệu năm trước, rất lâu trước con người."
    ],
    "build": [
     "Ancient timeline museum",
     "Bảo tàng dòng thời gian"
    ],
    "quiz": {
     "q": [
      "Which statement places the two story journeys in the right order?",
      "Câu nào đặt hai chuyến truyện đúng thứ tự thời gian?"
     ],
     "options": [
      [
       "Modern people came before T. rex",
       "Người hiện đại có trước T. rex"
      ],
      [
       "T. rex and humans built the same villages",
       "T. rex và người cùng xây làng"
      ],
      [
       "T. rex lived long before Ice Age people",
       "T. rex sống rất lâu trước người Kỷ Băng Hà"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "ice-timeline-0",
      "prompt": [
       "Help Nobita correct the timeline showing people beside T. rex.",
       "Con giúp Nobita sửa dòng thời gian đặt người cạnh T. rex."
      ],
      "model": [
       "T. rex lived millions of years before people. We should put the two pictures far apart on our timeline.",
       "T. rex sống trước con người hàng triệu năm. Mình đặt hai ảnh cách xa trên dòng thời gian."
      ]
     },
     {
      "id": "ice-timeline-1",
      "prompt": [
       "Explain one difference between the dinosaur trip and the Ice Age trip.",
       "Con giải thích một điểm khác giữa chuyến khủng long và chuyến Băng Hà."
      ],
      "model": [
       "On the dinosaur trip, we studied sauropods and ancient tracks. On this trip, we are learning about mammoths and early people.",
       "Chuyến khủng long, mình học cổ dài và dấu cổ. Chuyến này học ma mút và người xưa."
      ]
     },
     {
      "id": "ice-timeline-2",
      "prompt": [
       "Tell a museum visitor why the time door is useful in a fictional story.",
       "Con nói khách bảo tàng vì sao cửa thời gian có ích trong truyện tưởng tượng."
      ],
      "model": [
       "The imaginary time door lets our characters visit different periods. In real life, scientists use evidence to study the past.",
       "Cửa thời gian tưởng tượng cho nhân vật đến nhiều thời kỳ. Ngoài đời, nhà khoa học dùng bằng chứng học quá khứ."
      ]
     }
    ]
   },
   {
    "id": "ice-people",
    "title": [
     "Clues from early people",
     "Manh mối người cổ"
    ],
    "npc": "Doraemon",
    "story": [
     "The team studies pictures of stone tools and ancient art. Bông builds a learning hut where visitors compare evidence without claiming to know every detail.",
     "Đội xem ảnh công cụ đá và nghệ thuật cổ. Bông dựng nhà học để khách so bằng chứng mà không nhận mình biết mọi chi tiết."
    ],
    "fact": [
     "Archaeologists study material evidence of past human life, including tools and buildings.",
     "Nhà khảo cổ nghiên cứu bằng chứng vật chất về đời sống người xưa, gồm dụng cụ và công trình."
    ],
    "build": [
     "Early people learning hut",
     "Nhà học về người cổ"
    ],
    "quiz": {
     "q": [
      "What might an archaeologist study to learn about early people?",
      "Nhà khảo cổ có thể nghiên cứu gì để học về người cổ?"
     ],
     "options": [
      [
       "An ancient stone tool",
       "Công cụ đá cổ"
      ],
      [
       "A fairy’s invisible spell",
       "Phép vô hình của tiên"
      ],
      [
       "A made-up rainbow castle",
       "Lâu đài cầu vồng bịa ra"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "ice-people-0",
      "prompt": [
       "Describe one clue from early people for the learning hut.",
       "Con tả một manh mối người cổ để giới thiệu trong nhà học."
      ],
      "model": [
       "This picture shows a stone tool. It is evidence that can help researchers ask questions about past human life.",
       "Ảnh này là công cụ đá. Nó là bằng chứng giúp nhà nghiên cứu hỏi về đời sống xưa."
      ]
     },
     {
      "id": "ice-people-1",
      "prompt": [
       "Ask Doraemon a research question about an ancient object.",
       "Con hỏi Doraemon một câu nghiên cứu về vật cổ."
      ],
      "model": [
       "How did people use this object? I would like to compare it with other tools before guessing.",
       "Người xưa dùng vật này thế nào? Mình muốn so với dụng cụ khác trước khi đoán."
      ]
     },
     {
      "id": "ice-people-2",
      "prompt": [
       "Explain the difference between evidence and your own imagined story.",
       "Con giải thích khác nhau giữa bằng chứng và truyện mình tưởng tượng."
      ],
      "model": [
       "The stone tool is evidence, but my story about its owner is an idea. I should say which parts I know and which parts I imagine.",
       "Công cụ đá là bằng chứng, truyện về chủ nó là ý tưởng. Mình nên nói phần biết và phần tưởng tượng."
      ]
     }
    ]
   },
   {
    "id": "ice-festival",
    "title": [
     "The explorers’ story festival",
     "Ngày hội truyện nhà khám phá"
    ],
    "npc": "Doraemon & friends",
    "story": [
     "The friends return through the story door with notebooks from every world. Bông opens a festival where each companion shares a fact and invents a new adventure.",
     "Các bạn qua cửa truyện trở về với sổ từ mỗi thế giới. Bông mở hội để từng bạn chia sẻ điều thật và sáng tạo chuyến mới."
    ],
    "fact": [
     "A good explorer can be curious, check evidence and listen to other people’s ideas.",
     "Nhà khám phá tốt biết tò mò, xem bằng chứng và lắng nghe ý của người khác."
    ],
    "build": [
     "Explorers’ story festival",
     "Ngày hội truyện khám phá"
    ],
    "quiz": {
     "q": [
      "Which habit helps a curious explorer learn?",
      "Thói quen nào giúp nhà khám phá tò mò học hỏi?"
     ],
     "options": [
      [
       "Pretending every guess is a fact",
       "Coi mọi đoán là sự thật"
      ],
      [
       "Asking questions and checking evidence",
       "Đặt câu hỏi và xem bằng chứng"
      ],
      [
       "Never listening to teammates",
       "Không bao giờ nghe đồng đội"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "ice-festival-0",
      "prompt": [
       "Compare one real discovery from the ocean and one from the Ice Age.",
       "Con so một khám phá thật về biển và một về Băng Hà."
      ],
      "model": [
       "Whales breathe air in today’s ocean, while woolly mammoths lived in the past. Both are mammals with different ways of life.",
       "Cá voi hít khí ở biển ngày nay, ma mút sống trong quá khứ. Cả hai có vú nhưng cách sống khác."
      ]
     },
     {
      "id": "ice-festival-1",
      "prompt": [
       "Thank your named companion for one helpful action during an expedition.",
       "Con cảm ơn bạn đồng hành con đặt tên về một việc trong chuyến đi."
      ],
      "model": [
       "Thank you for helping me check the map. Exploring with a kind friend makes it easier to ask new questions.",
       "Cảm ơn bạn giúp mình xem bản đồ. Khám phá với bạn tử tế giúp mình dễ hỏi điều mới."
      ]
     },
     {
      "id": "ice-festival-2",
      "prompt": [
       "Invent your own adventure with a beginning, a problem and a helpful ending.",
       "Con sáng tạo truyện có mở đầu, vấn đề và kết thúc giúp đỡ."
      ],
      "model": [
       "Our team found a lost notebook in a snowy valley. We followed its map, met a new friend and returned it to its owner.",
       "Đội mình tìm thấy sổ thất lạc ở thung lũng tuyết. Mình theo bản đồ, gặp bạn mới rồi trả sổ cho chủ."
      ]
     }
    ]
   }
  ],
  "realm": "doraemon"
 },
 {
  "id": "elsa-palace",
  "title": [
   "Elsa’s Crystal Kingdom",
   "Vương quốc pha lê của Elsa"
  ],
  "cast": "Elsa · Anna · Olaf",
  "art": 6,
  "colour": "#559dbf",
  "intro": [
   "Elsa and Anna invite Bông to build a welcoming ice palace. This is a new imagined adventure with the animated characters.",
   "Elsa và Anna mời Bông xây cung điện băng thân thiện. Đây là chuyến phiêu lưu sáng tạo mới với các nhân vật hoạt hình."
  ],
  "missions": [
   {
    "id": "elsa-gate",
    "title": [
     "The snowflake entrance",
     "Cổng bông tuyết"
    ],
    "npc": "Elsa",
    "story": [
     "Elsa wants a palace where visitors feel welcome. Bông designs a snowflake sign and a wide entrance for the whole team.",
     "Elsa muốn khách cảm thấy được chào đón. Bông thiết kế biển bông tuyết và lối vào rộng cho cả đội."
    ],
    "fact": [
     "Snowflakes are ice crystals. Elsa’s instant ice-building power belongs to a fictional story.",
     "Bông tuyết là tinh thể băng. Quyền năng xây băng tức thì của Elsa thuộc về truyện tưởng tượng."
    ],
    "build": [
     "Snowflake palace gate",
     "Cổng cung điện bông tuyết"
    ],
    "quiz": {
     "q": [
      "Which part of Elsa’s adventure is fictional?",
      "Phần nào trong chuyến đi Elsa là tưởng tượng?"
     ],
     "options": [
      [
       "Snow is cold",
       "Tuyết lạnh"
      ],
      [
       "Building a palace instantly with magic",
       "Xây ngay cung điện bằng phép"
      ],
      [
       "Water can freeze",
       "Nước có thể đông"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "elsa-gate-0",
      "prompt": [
       "Welcome Elsa’s visitors and explain the snowflake sign.",
       "Con chào khách của Elsa và giải thích biển bông tuyết."
      ],
      "model": [
       "Welcome to our crystal palace! The snowflake sign marks the entrance for our guests.",
       "Chào mừng đến cung điện pha lê! Biển bông tuyết đánh dấu lối cho khách."
      ]
     },
     {
      "id": "elsa-gate-1",
      "prompt": [
       "Ask Elsa how you can help build a welcoming entrance.",
       "Con hỏi Elsa mình giúp làm lối vào thân thiện thế nào."
      ],
      "model": [
       "How can I help with the entrance, Elsa? I could design a sign or make room for our visitors.",
       "Mình giúp lối vào thế nào, Elsa? Mình thiết kế biển hoặc tạo chỗ cho khách được."
      ]
     },
     {
      "id": "elsa-gate-2",
      "prompt": [
       "Compare your pretend ice palace with something real about snow.",
       "Con so cung điện băng tưởng tượng với một điều thật về tuyết."
      ],
      "model": [
       "Our instant palace is pretend, but snowflakes are real ice crystals. I can enjoy the story and learn a real fact.",
       "Cung điện tức thì là tưởng tượng, nhưng bông tuyết là tinh thể băng thật. Mình vừa thích truyện vừa học điều thật."
      ]
     }
    ]
   },
   {
    "id": "elsa-bridge",
    "title": [
     "Anna’s crystal bridge",
     "Cầu pha lê của Anna"
    ],
    "npc": "Anna",
    "story": [
     "Anna helps connect the ice palace to a snowy garden. The team plans a bridge with a clear path and rails.",
     "Anna nối cung điện băng với vườn tuyết. Cả đội thiết kế cầu có lối rõ và lan can."
    ],
    "fact": [
     "A bridge connects places across a gap, river or valley.",
     "Cầu nối những nơi qua khoảng trống, sông hoặc thung lũng."
    ],
    "build": [
     "Crystal garden bridge",
     "Cầu vườn pha lê"
    ],
    "quiz": {
     "q": [
      "Why does Anna’s team need a bridge?",
      "Vì sao đội Anna cần cầu?"
     ],
     "options": [
      [
       "To connect the palace and garden",
       "Để nối cung điện với vườn"
      ],
      [
       "To hide every path",
       "Để giấu mọi lối"
      ],
      [
       "To replace all the trees",
       "Để thay hết cây"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "elsa-bridge-0",
      "prompt": [
       "Explain to Anna which two places your bridge connects.",
       "Con giải thích Anna cầu nối hai nơi nào."
      ],
      "model": [
       "Our bridge connects the palace entrance to the snowy garden. Guests can follow the clear path across it.",
       "Cầu nối cửa cung điện với vườn tuyết. Khách theo lối rõ qua cầu."
      ]
     },
     {
      "id": "elsa-bridge-1",
      "prompt": [
       "Suggest a kind way for the bridge team to work together.",
       "Con gợi ý cách tử tế cho đội làm cầu phối hợp."
      ],
      "model": [
       "Let us listen to each plan before choosing. We can share the jobs and check our work together.",
       "Mình nghe từng kế hoạch trước khi chọn. Cả đội chia việc rồi cùng kiểm tra."
      ]
     },
     {
      "id": "elsa-bridge-2",
      "prompt": [
       "Tell Anna what a visitor might enjoy after crossing the bridge.",
       "Con nói Anna khách thích làm gì sau khi qua cầu."
      ],
      "model": [
       "After crossing the bridge, visitors can see the snow garden. I would show them the sparkling trees.",
       "Qua cầu, khách ngắm vườn tuyết. Mình dẫn họ xem cây lấp lánh."
      ]
     }
    ]
   },
   {
    "id": "elsa-library",
    "title": [
     "Olaf’s seasons room",
     "Phòng bốn mùa của Olaf"
    ],
    "npc": "Olaf",
    "story": [
     "Olaf wonders why snow does not stay all year in every place. Bông builds a seasons room with pictures of different climates.",
     "Olaf thắc mắc sao không phải đâu cũng có tuyết quanh năm. Bông xây phòng mùa với tranh khí hậu khác nhau."
    ],
    "fact": [
     "Snow melts when it becomes warm enough. Climate and seasons affect how often a place has snow.",
     "Tuyết tan khi đủ ấm. Khí hậu và mùa ảnh hưởng tần suất một nơi có tuyết."
    ],
    "build": [
     "Four seasons library",
     "Thư viện bốn mùa"
    ],
    "quiz": {
     "q": [
      "What usually happens to snow as it warms enough?",
      "Tuyết thường thế nào khi đủ ấm?"
     ],
     "options": [
      [
       "It turns into a book",
       "Biến thành sách"
      ],
      [
       "It grows feathers",
       "Mọc lông chim"
      ],
      [
       "It melts into water",
       "Tan thành nước"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "elsa-library-0",
      "prompt": [
       "Answer Olaf’s question about snow on a warm day.",
       "Con trả lời Olaf về tuyết trong ngày ấm."
      ],
      "model": [
       "When snow gets warm enough, it melts into water. That is different from your magical snowman story.",
       "Khi đủ ấm, tuyết tan thành nước. Điều đó khác truyện người tuyết phép của bạn."
      ]
     },
     {
      "id": "elsa-library-1",
      "prompt": [
       "Tell Olaf which season you enjoy and give one reason.",
       "Con nói Olaf mình thích mùa nào và một lý do."
      ],
      "model": [
       "I enjoy spring because I can see new flowers. I would put a picture of blossoms in our seasons room.",
       "Mình thích xuân vì thấy hoa mới. Mình treo tranh hoa trong phòng bốn mùa."
      ]
     },
     {
      "id": "elsa-library-2",
      "prompt": [
       "Describe two pictures for the palace seasons library.",
       "Con tả hai bức tranh cho thư viện mùa của cung điện."
      ],
      "model": [
       "One picture could show a snowy mountain, and another could show a sunny beach. Places can have different weather.",
       "Một tranh là núi tuyết, tranh kia là biển nắng. Mỗi nơi có thời tiết khác nhau."
      ]
     }
    ]
   },
   {
    "id": "elsa-hall",
    "title": [
     "A hall for every voice",
     "Sảnh cho mọi tiếng nói"
    ],
    "npc": "Elsa & Anna",
    "story": [
     "The palace is ready for a gathering. Elsa invites each friend to tell a story and allows anyone to take a quiet break.",
     "Cung điện sẵn sàng họp bạn. Elsa mời từng bạn kể chuyện và để ai cần được nghỉ yên tĩnh."
    ],
    "fact": [
     "People can join a celebration in different comfortable ways.",
     "Mọi người có thể dự hội theo những cách thoải mái khác nhau."
    ],
    "build": [
     "Northern lights celebration hall",
     "Sảnh hội cực quang"
    ],
    "quiz": {
     "q": [
      "What makes Elsa’s gathering welcoming?",
      "Điều gì làm buổi họp của Elsa thân thiện?"
     ],
     "options": [
      [
       "Making everyone shout",
       "Bắt ai cũng hét"
      ],
      [
       "Listening and offering choices",
       "Lắng nghe và cho lựa chọn"
      ],
      [
       "Letting only one friend speak",
       "Chỉ cho một bạn nói"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "elsa-hall-0",
      "prompt": [
       "Invite a quiet companion to Elsa’s gathering without pressure.",
       "Con mời bạn ít nói đến hội Elsa mà không ép bạn."
      ],
      "model": [
       "Would you like to tell a story or listen with me? You can also take a quiet break when you need one.",
       "Bạn muốn kể hay ngồi nghe với mình? Bạn cũng có thể nghỉ yên tĩnh khi cần."
      ]
     },
     {
      "id": "elsa-hall-1",
      "prompt": [
       "Retell how your team built Elsa’s palace.",
       "Con kể đội mình xây cung điện Elsa thế nào."
      ],
      "model": [
       "First we made the entrance and bridge. Then we built a seasons library. Finally, we opened a hall for every voice.",
       "Đầu tiên mình làm cổng và cầu. Rồi xây thư viện mùa. Cuối cùng mở sảnh cho mọi tiếng nói."
      ]
     },
     {
      "id": "elsa-hall-2",
      "prompt": [
       "Invent a new palace activity for Elsa and Anna.",
       "Con nghĩ hoạt động mới ở cung điện cho Elsa và Anna."
      ],
      "model": [
       "We could make a story festival under the northern lights. Each friend could bring a picture and tell a different adventure.",
       "Mình làm hội truyện dưới cực quang. Mỗi bạn mang tranh và kể chuyến đi khác."
      ]
     }
    ]
   }
  ],
  "realm": "fairy"
 },
 {
  "id": "pocahontas-river",
  "title": [
   "Pocahontas: River Stories",
   "Pocahontas: Những chuyện bên sông"
  ],
  "cast": "Pocahontas · woodland companions",
  "art": 7,
  "colour": "#538d76",
  "intro": [
   "Visit an imagined woodland adventure inspired by the animated character Pocahontas. This game story is separate from the biography of the real Powhatan woman.",
   "Khám phá chuyến rừng tưởng tượng lấy cảm hứng từ nhân vật hoạt hình Pocahontas. Truyện game này tách biệt với tiểu sử người phụ nữ Powhatan có thật."
  ],
  "missions": [
   {
    "id": "poca-river-home",
    "title": [
     "A home beside the river",
     "Ngôi nhà bên sông"
    ],
    "npc": "Pocahontas",
    "story": [
     "Pocahontas and Bông draw a riverside home with space for stories and guests. They ask the village community what the shared space needs.",
     "Pocahontas và Bông vẽ nhà bên sông có chỗ kể chuyện, đón khách. Họ hỏi cộng đồng ngôi làng cần gì cho nơi dùng chung."
    ],
    "fact": [
     "Powhatan people are a real Indigenous people with their own histories and living communities. Our animated-character story is make-believe.",
     "Người Powhatan là một dân tộc bản địa có lịch sử và cộng đồng đang sống. Truyện nhân vật hoạt hình của game là tưởng tượng."
    ],
    "build": [
     "Riverside story house",
     "Nhà kể chuyện bên sông"
    ],
    "quiz": {
     "q": [
      "Who should help decide how a community space is used?",
      "Ai nên góp ý cách dùng nơi sinh hoạt cộng đồng?"
     ],
     "options": [
      [
       "Only a visitor who just arrived",
       "Chỉ khách vừa đến"
      ],
      [
       "No one from the community",
       "Không ai trong cộng đồng"
      ],
      [
       "The people who use and care for it",
       "Những người dùng và chăm sóc nơi đó"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "poca-river-home-0",
      "prompt": [
       "Ask Pocahontas what the village wants in its shared story house.",
       "Con hỏi Pocahontas làng muốn gì trong nhà kể chuyện chung."
      ],
      "model": [
       "What would your community like in the story house? I would like to listen before drawing my plan.",
       "Cộng đồng bạn muốn gì trong nhà kể chuyện? Mình muốn lắng nghe trước khi vẽ."
      ]
     },
     {
      "id": "poca-river-home-1",
      "prompt": [
       "Describe a welcoming room in your imagined riverside house.",
       "Con tả phòng đón bạn trong nhà bên sông tưởng tượng."
      ],
      "model": [
       "I would add a reading corner and a table for guests. There would be room for different stories and ideas.",
       "Mình thêm góc đọc và bàn đón khách. Có chỗ cho nhiều truyện và ý khác nhau."
      ]
     },
     {
      "id": "poca-river-home-2",
      "prompt": [
       "Explain why your game adventure is not a real person’s biography.",
       "Con giải thích vì sao chuyến game không phải tiểu sử người thật."
      ],
      "model": [
       "Our adventure uses an animated character in an imagined village. To learn real history, we need reliable sources and people’s own accounts.",
       "Chuyến đi dùng nhân vật hoạt hình trong làng tưởng tượng. Học lịch sử thật cần nguồn đáng tin và lời kể của con người."
      ]
     }
    ]
   },
   {
    "id": "poca-river-trail",
    "title": [
     "A listening trail",
     "Con đường lắng nghe"
    ],
    "npc": "Pocahontas",
    "story": [
     "The friends follow a trail beside a stream. Bông describes what she observes and checks which animals need space instead of feeding them.",
     "Các bạn theo lối cạnh suối. Bông tả điều quan sát và xem loài nào cần không gian thay vì cho ăn."
    ],
    "fact": [
     "A river habitat includes water, plants, animals and the ways they interact.",
     "Sinh cảnh sông gồm nước, cây, động vật và cách chúng tương tác."
    ],
    "build": [
     "River observation trail",
     "Lối quan sát sông"
    ],
    "quiz": {
     "q": [
      "How can visitors observe wild river animals respectfully?",
      "Khách ngắm động vật hoang dã bên sông tôn trọng thế nào?"
     ],
     "options": [
      [
       "Watch quietly and give them space",
       "Yên lặng quan sát và để chúng có không gian"
      ],
      [
       "Chase them for a picture",
       "Đuổi theo để chụp ảnh"
      ],
      [
       "Offer every animal sweets",
       "Cho mọi con vật kẹo"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "poca-river-trail-0",
      "prompt": [
       "Describe something you notice on the river trail to Pocahontas.",
       "Con tả điều mình thấy trên lối sông cho Pocahontas."
      ],
      "model": [
       "I can see reeds beside the water and hear birds nearby. I will watch quietly so I do not disturb them.",
       "Mình thấy lau bên nước và nghe chim gần đó. Mình ngắm yên lặng để không làm phiền."
      ]
     },
     {
      "id": "poca-river-trail-1",
      "prompt": [
       "Ask your companion a curious question about the river habitat.",
       "Con hỏi bạn đồng hành một câu tò mò về sinh cảnh sông."
      ],
      "model": [
       "Which animals use these plants for shelter? We could observe from the path and look in a nature guide.",
       "Con vật nào dùng cây này làm chỗ trú? Mình quan sát từ lối đi rồi xem sách thiên nhiên."
      ]
     },
     {
      "id": "poca-river-trail-2",
      "prompt": [
       "Explain one caring choice you made while exploring the stream.",
       "Con giải thích một lựa chọn quan tâm khi khám phá suối."
      ],
      "model": [
       "I stayed on the path and left the animals alone. That way I could learn without changing their home.",
       "Mình ở trên lối và để yên các con vật. Nhờ vậy mình học mà không thay đổi nhà chúng."
      ]
     }
    ]
   },
   {
    "id": "poca-story-circle",
    "title": [
     "The circle of many stories",
     "Vòng tròn nhiều câu chuyện"
    ],
    "npc": "Pocahontas",
    "story": [
     "Friends gather at the new story house. Each person chooses what to share, and listeners ask respectful questions instead of assuming everyone is the same.",
     "Các bạn đến nhà kể chuyện mới. Mỗi người tự chọn điều chia sẻ; người nghe hỏi tôn trọng thay vì cho rằng ai cũng giống nhau."
    ],
    "fact": [
     "Learning about a community means listening to its members and recognising different experiences.",
     "Hiểu cộng đồng là lắng nghe thành viên và nhận ra các trải nghiệm khác nhau."
    ],
    "build": [
     "Community story garden",
     "Vườn chuyện cộng đồng"
    ],
    "quiz": {
     "q": [
      "Which question shows respectful curiosity about someone’s story?",
      "Câu nào thể hiện tò mò tôn trọng câu chuyện của một người?"
     ],
     "options": [
      [
       "Why are all your people the same?",
       "Sao dân tộc bạn ai cũng giống nhau?"
      ],
      [
       "What would you like us to know about your own experience?",
       "Bạn muốn mình hiểu điều gì về trải nghiệm của bạn?"
      ],
      [
       "Can I decide your story for you?",
       "Mình quyết truyện của bạn thay bạn nhé?"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "poca-story-circle-0",
      "prompt": [
       "Invite Pocahontas to share a story she chooses herself.",
       "Con mời Pocahontas chia sẻ truyện do bạn tự chọn."
      ],
      "model": [
       "Would you like to share a story that matters to you? You can choose what you feel comfortable telling.",
       "Bạn muốn kể truyện có ý nghĩa với mình không? Bạn chọn điều thấy thoải mái để kể."
      ]
     },
     {
      "id": "poca-story-circle-1",
      "prompt": [
       "Tell the circle how you helped make the riverside house.",
       "Con kể với vòng bạn mình giúp dựng nhà bên sông thế nào."
      ],
      "model": [
       "We listened to the community, drew a plan and made a welcoming room. Then we added a trail and a story garden.",
       "Mình nghe cộng đồng, vẽ kế hoạch, làm phòng đón bạn. Rồi thêm lối và vườn kể chuyện."
      ]
     },
     {
      "id": "poca-story-circle-2",
      "prompt": [
       "Create a short ending about two friends learning from each other.",
       "Con tạo đoạn kết ngắn về hai bạn học từ nhau."
      ],
      "model": [
       "Two friends met by the river and shared different memories. They listened, asked kind questions and decided to build something together.",
       "Hai bạn gặp bên sông và chia sẻ ký ức khác nhau. Họ lắng nghe, hỏi tử tế và quyết xây một thứ cùng nhau."
      ]
     }
    ]
   }
  ],
  "realm": "fairy",
  "sources": [
   {
    "label": "Pocahontas: biography and Powhatan history · NPS",
    "url": "https://www.nps.gov/jame/learn/historyculture/pocahontas-her-life-and-legend.htm"
   }
  ]
 },
 {
  "id": "princess-home",
  "title": [
   "My Princess Dream Home",
   "Ngôi nhà công chúa của con"
  ],
  "cast": "Bông · building friends",
  "art": 8,
  "colour": "#b87f9c",
  "intro": [
   "Build a home that belongs to your imagination. Choose colours, create rooms and welcome your companions while practising English.",
   "Xây ngôi nhà thuộc về trí tưởng tượng của con. Chọn màu, tạo phòng và đón bạn đồng hành trong lúc luyện tiếng Anh."
  ],
  "missions": [
   {
    "id": "home-foundation",
    "title": [
     "A plan for my home",
     "Bản thiết kế nhà con"
    ],
    "npc": "Building friends",
    "story": [
     "Bông and the team plan the next part of a home, share ideas and build together. Every room grows from a new conversation.",
     "Bông và đội lên kế hoạch phần nhà tiếp theo, chia sẻ ý và cùng xây. Mỗi phòng lớn lên từ một cuộc trò chuyện mới."
    ],
    "fact": [
     "A home plan shows how rooms and paths fit together.",
     "Bản thiết kế nhà cho thấy cách nối các phòng và lối đi."
    ],
    "build": [
     "Home foundation",
     "Nền nhà"
    ],
    "quiz": {
     "q": [
      "What helps us plan the rooms before building?",
      "Thứ gì giúp lên kế hoạch phòng trước lúc xây?"
     ],
     "options": [
      [
       "A house plan",
       "Bản thiết kế nhà"
      ],
      [
       "A lost sock",
       "Chiếc tất thất lạc"
      ],
      [
       "A cloud of smoke",
       "Đám khói"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "home-foundation-0",
      "prompt": [
       "Describe the kind of princess home you want to build.",
       "Con tả ngôi nhà công chúa mình muốn xây."
      ],
      "model": [
       "I would like a cosy home with a blue roof and a flower garden. My friends could visit after our adventures.",
       "Mình muốn nhà ấm cúng có mái xanh và vườn hoa. Các bạn đến thăm sau những chuyến đi."
      ]
     },
     {
      "id": "home-foundation-1",
      "prompt": [
       "Ask your building partner to help choose room locations.",
       "Con nhờ bạn xây cùng giúp chọn chỗ đặt phòng."
      ],
      "model": [
       "Could you help me plan the rooms? I would put the reading room next to the garden.",
       "Bạn giúp mình xếp các phòng nhé? Mình đặt phòng đọc cạnh vườn."
      ]
     },
     {
      "id": "home-foundation-2",
      "prompt": [
       "Explain the first two steps for making your dream home.",
       "Con giải thích hai bước đầu làm nhà mơ ước."
      ],
      "model": [
       "First we draw our ideas, and then we choose where each room goes. After that, we can build the foundation.",
       "Đầu tiên mình vẽ ý rồi chọn chỗ từng phòng. Sau đó có thể làm nền."
      ]
     }
    ]
   },
   {
    "id": "home-bedroom",
    "title": [
     "My comfortable bedroom",
     "Phòng ngủ thoải mái"
    ],
    "npc": "Building friends",
    "story": [
     "Bông and the team plan the next part of a home, share ideas and build together. Every room grows from a new conversation.",
     "Bông và đội lên kế hoạch phần nhà tiếp theo, chia sẻ ý và cùng xây. Mỗi phòng lớn lên từ một cuộc trò chuyện mới."
    ],
    "fact": [
     "A comfortable room can include places to sleep, store belongings and move around.",
     "Phòng thoải mái có chỗ ngủ, cất đồ và đi lại."
    ],
    "build": [
     "Princess bedroom",
     "Phòng ngủ công chúa"
    ],
    "quiz": {
     "q": [
      "Which plan leaves a useful space to move in a bedroom?",
      "Cách nào để lại lối đi có ích trong phòng ngủ?"
     ],
     "options": [
      [
       "Block every doorway",
       "Chặn mọi cửa"
      ],
      [
       "Keep a clear path beside the bed",
       "Để lối thoáng cạnh giường"
      ],
      [
       "Stack chairs on the pillow",
       "Chồng ghế lên gối"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "home-bedroom-0",
      "prompt": [
       "Tell a companion where the bed belongs in your home.",
       "Con nói với bạn giường nằm ở đâu trong nhà."
      ],
      "model": [
       "My bed will be beside the window, with a clear path to the door. I will put a toy on the shelf.",
       "Giường mình cạnh cửa sổ, có lối thoáng ra cửa. Mình đặt đồ chơi trên kệ."
      ]
     },
     {
      "id": "home-bedroom-1",
      "prompt": [
       "Describe colours and one decoration for your bedroom.",
       "Con tả màu và một món trang trí phòng ngủ."
      ],
      "model": [
       "I would choose pink walls and a little star lamp. The room would feel calm and personal.",
       "Mình chọn tường hồng và đèn ngôi sao nhỏ. Phòng sẽ dịu dàng và có nét riêng."
      ]
     },
     {
      "id": "home-bedroom-2",
      "prompt": [
       "Explain how you will keep your new bedroom ready for rest.",
       "Con giải thích giữ phòng mới sẵn sàng nghỉ ngơi thế nào."
      ],
      "model": [
       "I can put toys in their places and keep the path clear. Then my bedroom will be easier to use.",
       "Mình cất đồ chơi đúng chỗ, giữ lối thoáng. Phòng sẽ dễ sử dụng hơn."
      ]
     }
    ]
   },
   {
    "id": "home-reading",
    "title": [
     "A corner for new ideas",
     "Góc cho ý tưởng mới"
    ],
    "npc": "Building friends",
    "story": [
     "Bông and the team plan the next part of a home, share ideas and build together. Every room grows from a new conversation.",
     "Bông và đội lên kế hoạch phần nhà tiếp theo, chia sẻ ý và cùng xây. Mỗi phòng lớn lên từ một cuộc trò chuyện mới."
    ],
    "fact": [
     "Books, good light and a comfortable seat can make a useful reading corner.",
     "Sách, ánh sáng tốt và ghế thoải mái giúp tạo góc đọc có ích."
    ],
    "build": [
     "Home reading nook",
     "Góc đọc trong nhà"
    ],
    "quiz": {
     "q": [
      "Which item helps someone read in a dim corner?",
      "Vật nào giúp đọc ở góc thiếu sáng?"
     ],
     "options": [
      [
       "A locked box",
       "Hộp khóa"
      ],
      [
       "A noisy whistle",
       "Còi ồn"
      ],
      [
       "A reading lamp",
       "Đèn đọc"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "home-reading-0",
      "prompt": [
       "Invite a named companion to your new reading corner.",
       "Con mời bạn con đặt tên đến góc đọc mới."
      ],
      "model": [
       "Come and read with me in our new corner. You can choose a story, and I will choose a science book.",
       "Đến đọc với mình ở góc mới nhé. Bạn chọn truyện, mình chọn sách khoa học."
      ]
     },
     {
      "id": "home-reading-1",
      "prompt": [
       "Tell your companion how you would organise this home bookshelf.",
       "Con nói với bạn cách mình xếp kệ sách ở nhà."
      ],
      "model": [
       "I will keep my favourite stories on the low shelf. New books can go beside the reading lamp.",
       "Mình để truyện thích ở kệ thấp. Sách mới đặt cạnh đèn đọc."
      ]
     },
     {
      "id": "home-reading-2",
      "prompt": [
       "Make up the first two sentences of a story for your reading nook.",
       "Con nghĩ hai câu mở đầu truyện cho góc đọc."
      ],
      "model": [
       "A little explorer found a glowing map inside a book. She invited her friends to discover where it would lead.",
       "Nhà khám phá nhỏ thấy bản đồ sáng trong sách. Bạn mời các bạn tìm xem nó dẫn đi đâu."
      ]
     }
    ]
   },
   {
    "id": "home-kitchen",
    "title": [
     "A kitchen for sharing",
     "Căn bếp sẻ chia"
    ],
    "npc": "Building friends",
    "story": [
     "Bông and the team plan the next part of a home, share ideas and build together. Every room grows from a new conversation.",
     "Bông và đội lên kế hoạch phần nhà tiếp theo, chia sẻ ý và cùng xây. Mỗi phòng lớn lên từ một cuộc trò chuyện mới."
    ],
    "fact": [
     "Sharing a meal involves planning, helping and listening to the people at the table.",
     "Cùng ăn là lên kế hoạch, giúp đỡ và lắng nghe người bên bàn."
    ],
    "build": [
     "Home kitchen",
     "Bếp của ngôi nhà"
    ],
    "quiz": {
     "q": [
      "What can you ask a guest before planning a shared meal?",
      "Con hỏi khách điều gì trước khi lên món ăn chung?"
     ],
     "options": [
      [
       "What foods are suitable for you?",
       "Món nào phù hợp với bạn?"
      ],
      [
       "Why must you eat everything I choose?",
       "Sao bạn phải ăn hết món mình chọn?"
      ],
      [
       "Can you ignore everyone else?",
       "Bạn phớt lờ mọi người được không?"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "home-kitchen-0",
      "prompt": [
       "Ask your companion which food they would enjoy at your home.",
       "Con hỏi bạn thích món gì khi đến nhà mình."
      ],
      "model": [
       "What would you enjoy for our shared meal? Please tell me if there is a food you cannot have.",
       "Bạn thích món gì cho bữa chung? Hãy nói nếu có món bạn không dùng được."
      ]
     },
     {
      "id": "home-kitchen-1",
      "prompt": [
       "Describe a small job you can do to prepare the kitchen table.",
       "Con tả việc nhỏ giúp chuẩn bị bàn bếp."
      ],
      "model": [
       "I can put out plates and cups. Then I can ask each friend where they would like to sit.",
       "Mình bày đĩa, cốc. Rồi hỏi mỗi bạn muốn ngồi đâu."
      ]
     },
     {
      "id": "home-kitchen-2",
      "prompt": [
       "Tell a short story about a friendly meal in your new home.",
       "Con kể truyện ngắn về bữa ăn thân thiện trong nhà mới."
      ],
      "model": [
       "Our friends came to the kitchen with different ideas. We listened, shared the jobs and enjoyed a meal together.",
       "Bạn đến bếp với ý khác nhau. Mình lắng nghe, chia việc rồi cùng ăn vui."
      ]
     }
    ]
   },
   {
    "id": "home-garden",
    "title": [
     "My home, my garden",
     "Nhà con, vườn con"
    ],
    "npc": "Building friends",
    "story": [
     "Bông and the team plan the next part of a home, share ideas and build together. Every room grows from a new conversation.",
     "Bông và đội lên kế hoạch phần nhà tiếp theo, chia sẻ ý và cùng xây. Mỗi phòng lớn lên từ một cuộc trò chuyện mới."
    ],
    "fact": [
     "A garden can have plants, paths, places for wildlife and places to rest.",
     "Vườn có thể có cây, lối đi, chỗ cho sinh vật và chỗ nghỉ."
    ],
    "build": [
     "Dream home garden",
     "Vườn nhà mơ ước"
    ],
    "quiz": {
     "q": [
      "Which choice makes a home garden welcoming to visitors and plants?",
      "Cách nào làm vườn nhà thân thiện với khách và cây?"
     ],
     "options": [
      [
       "Pave over every plant",
       "Lát kín lên mọi cây"
      ],
      [
       "Keep paths and care for growing plants",
       "Giữ lối và chăm cây đang lớn"
      ],
      [
       "Leave no space to walk",
       "Không để chỗ đi"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "home-garden-0",
      "prompt": [
       "Guide a guest from your home entrance to your garden seat.",
       "Con chỉ khách từ cửa nhà đến ghế vườn."
      ],
      "model": [
       "Come through the entrance and follow the flower path. Our garden seat is beside the little tree.",
       "Qua cửa rồi theo lối hoa nhé. Ghế vườn ở cạnh cây nhỏ."
      ]
     },
     {
      "id": "home-garden-1",
      "prompt": [
       "Describe one part of your completed home that makes you proud.",
       "Con tả một phần nhà đã xong làm mình tự hào."
      ],
      "model": [
       "I am proud of the reading nook because my friends can share stories there. I chose its colours myself.",
       "Mình tự hào góc đọc vì bạn có thể kể truyện ở đó. Mình tự chọn màu."
      ]
     },
     {
      "id": "home-garden-2",
      "prompt": [
       "Retell your home-building adventure from plan to garden.",
       "Con kể chuyến xây nhà từ bản vẽ đến vườn."
      ],
      "model": [
       "We began with a plan and built a bedroom, reading nook and kitchen. Finally, we planted a garden and welcomed our friends.",
       "Mình bắt đầu từ bản vẽ, xây phòng ngủ, góc đọc, bếp. Cuối cùng trồng vườn và đón bạn."
      ]
     }
    ]
   }
  ],
  "realm": "fairy"
 },
 {
  "id": "great-lives",
  "title": [
   "People Who Changed Ideas",
   "Thành phố 20 cuộc đời"
  ],
  "cast": "20 researchers, creators, teachers and leaders",
  "art": 9,
  "colour": "#66889e",
  "intro": [
   "Meet 20 people through short sourced life stories. Ask questions, discover contributions and think about teamwork. Character replies are lesson reconstructions, not real quotations.",
   "Gặp 20 người qua tiểu sử ngắn có nguồn. Đặt câu hỏi, tìm hiểu đóng góp và nghĩ về phối hợp. Lời đáp nhân vật được biên soạn cho bài học, không phải trích dẫn thật."
  ],
  "missions": [
   {
    "id": "life-curie",
    "title": [
     "Marie Curie · A life to explore",
     "Marie Curie · Một cuộc đời để khám phá"
    ],
    "npc": "Marie Curie",
    "story": [
     "Marie Curie was born in Warsaw and studied in Paris. Her research with Pierre Curie helped identify polonium and radium. She received Nobel Prizes in physics in 1903 and chemistry in 1911.",
     "Marie Curie sinh ở Warsaw và học ở Paris. Nghiên cứu cùng Pierre Curie giúp xác định polonium, radium. Bà nhận Nobel Vật lý năm 1903 và Hóa học năm 1911."
    ],
    "fact": [
     "Their work investigated radioactivity and helped identify polonium and radium.",
     "Công trình của họ nghiên cứu phóng xạ và giúp xác định polonium, radium."
    ],
    "build": [
     "Marie Curie discovery house",
     "Nhà khám phá Marie Curie"
    ],
    "quiz": {
     "q": [
      "Which two Nobel fields did Marie Curie receive prizes in?",
      "Marie Curie nhận Nobel trong hai lĩnh vực nào?"
     ],
     "options": [
      [
       "Physics and chemistry",
       "Vật lý và hóa học"
      ],
      [
       "Music and sport",
       "Âm nhạc và thể thao"
      ],
      [
       "Painting and cooking",
       "Hội họa và nấu ăn"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "life-curie-0",
      "prompt": [
       "Begin a respectful interview with Marie Curie. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Marie Curie. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "What did you investigate with Pierre Curie?",
       "Bà đã nghiên cứu gì cùng Pierre Curie?"
      ],
      "reply": [
       "Their work investigated radioactivity and helped identify polonium and radium.",
       "Công trình của họ nghiên cứu phóng xạ và giúp xác định polonium, radium."
      ]
     },
     {
      "id": "life-curie-1",
      "prompt": [
       "Tell your team one contribution you learned about Marie Curie.",
       "Con kể đội một đóng góp vừa học của Marie Curie."
      ],
      "model": [
       "Their work investigated radioactivity and helped identify polonium and radium.",
       "Công trình của họ nghiên cứu phóng xạ và giúp xác định polonium, radium."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-curie-2",
      "prompt": [
       "What can your learning team do when a question takes a long time to answer?",
       "Đội học của con làm gì khi câu hỏi cần nhiều thời gian?"
      ],
      "model": [
       "We can keep careful notes, ask for help and work step by step. We do not need to pretend we already know the answer.",
       "Mình ghi cẩn thận, nhờ giúp và làm từng bước. Mình không cần giả vờ đã biết đáp án."
      ]
     }
    ],
    "person": "curie",
    "born": 1867,
    "role": [
     "Scientist",
     "Nhà khoa học"
    ],
    "sources": [
     {
      "label": "Marie Curie · biography source",
      "url": "https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/facts/"
     }
    ]
   },
   {
    "id": "life-edison",
    "title": [
     "Thomas Edison · A life to explore",
     "Thomas Edison · Một cuộc đời để khám phá"
    ],
    "npc": "Thomas Edison",
    "story": [
     "Thomas Edison grew up in the United States and built a research laboratory. He and his team developed the phonograph and practical electric-light technology. Many people contributed to the history of lighting.",
     "Thomas Edison lớn lên ở Mỹ và xây phòng nghiên cứu. Ông cùng đội phát triển máy ghi âm và công nghệ đèn điện thực dụng. Nhiều người góp sức trong lịch sử chiếu sáng."
    ],
    "fact": [
     "They tested materials, recorded results and improved designs together.",
     "Họ thử vật liệu, ghi kết quả và cùng cải tiến thiết kế."
    ],
    "build": [
     "Thomas Edison discovery house",
     "Nhà khám phá Thomas Edison"
    ],
    "quiz": {
     "q": [
      "Who helped develop practical electric lighting in Edison’s laboratory?",
      "Ai giúp phát triển đèn điện thực dụng trong phòng Edison?"
     ],
     "options": [
      [
       "Only a magic fairy",
       "Chỉ một bà tiên"
      ],
      [
       "Edison and a team of workers",
       "Edison và một đội cộng sự"
      ],
      [
       "No one did experiments",
       "Không ai thử nghiệm"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "life-edison-0",
      "prompt": [
       "Begin a respectful interview with Thomas Edison. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Thomas Edison. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "How did your laboratory team improve an idea through experiments?",
       "Đội phòng thí nghiệm của ông cải tiến ý tưởng qua thử nghiệm thế nào?"
      ],
      "reply": [
       "They tested materials, recorded results and improved designs together.",
       "Họ thử vật liệu, ghi kết quả và cùng cải tiến thiết kế."
      ]
     },
     {
      "id": "life-edison-1",
      "prompt": [
       "Tell your team one contribution you learned about Thomas Edison.",
       "Con kể đội một đóng góp vừa học của Thomas Edison."
      ],
      "model": [
       "They tested materials, recorded results and improved designs together.",
       "Họ thử vật liệu, ghi kết quả và cùng cải tiến thiết kế."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-edison-2",
      "prompt": [
       "How would you describe a result that did not work as expected?",
       "Con tả kết quả không như mong đợi thế nào?"
      ],
      "model": [
       "This design did not work yet. I can write down what happened and choose one change to test next.",
       "Thiết kế chưa chạy được. Mình ghi điều xảy ra rồi chọn một thay đổi để thử tiếp."
      ]
     }
    ],
    "person": "edison",
    "born": 1847,
    "role": [
     "Inventor",
     "Nhà phát minh"
    ],
    "sources": [
     {
      "label": "Thomas Edison · biography source",
      "url": "https://www.nps.gov/edis/learn/historyculture/edison-biography.htm"
     }
    ]
   },
   {
    "id": "life-musk",
    "title": [
     "Elon Musk · A life to explore",
     "Elon Musk · Một cuộc đời để khám phá"
    ],
    "npc": "Elon Musk",
    "story": [
     "Elon Musk was born in South Africa. He helped create SpaceX and joined Tesla’s board in 2004. Engineers and many other workers contribute to the vehicles and rockets associated with these companies.",
     "Elon Musk sinh ở Nam Phi. Ông giúp tạo SpaceX và tham gia hội đồng Tesla năm 2004. Kỹ sư cùng nhiều lao động góp sức làm xe, tên lửa của các công ty này."
    ],
    "fact": [
     "Engineers, technicians and many other specialists work together and test designs.",
     "Kỹ sư, kỹ thuật viên và nhiều chuyên gia phối hợp, thử thiết kế."
    ],
    "build": [
     "Elon Musk discovery house",
     "Nhà khám phá Elon Musk"
    ],
    "quiz": {
     "q": [
      "What do large rocket projects need besides a leader’s ideas?",
      "Dự án tên lửa lớn cần gì ngoài ý của lãnh đạo?"
     ],
     "options": [
      [
       "No calculations",
       "Không cần tính toán"
      ],
      [
       "Only one person",
       "Chỉ một người"
      ],
      [
       "Teams, testing and evidence",
       "Đội ngũ, thử nghiệm và bằng chứng"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "life-musk-0",
      "prompt": [
       "Begin a respectful interview with Elon Musk. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Elon Musk. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "Who works together to turn a rocket idea into a tested vehicle?",
       "Những ai phối hợp biến ý tên lửa thành phương tiện đã thử?"
      ],
      "reply": [
       "Engineers, technicians and many other specialists work together and test designs.",
       "Kỹ sư, kỹ thuật viên và nhiều chuyên gia phối hợp, thử thiết kế."
      ]
     },
     {
      "id": "life-musk-1",
      "prompt": [
       "Tell your team one contribution you learned about Elon Musk.",
       "Con kể đội một đóng góp vừa học của Elon Musk."
      ],
      "model": [
       "Engineers, technicians and many other specialists work together and test designs.",
       "Kỹ sư, kỹ thuật viên và nhiều chuyên gia phối hợp, thử thiết kế."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-musk-2",
      "prompt": [
       "What question would you ask before believing a new technology claim?",
       "Con hỏi gì trước khi tin lời giới thiệu công nghệ mới?"
      ],
      "model": [
       "What evidence shows that it works? I would like to hear about the tests and the people who checked the results.",
       "Bằng chứng nào cho thấy nó chạy? Mình muốn nghe về thử nghiệm và người kiểm tra kết quả."
      ]
     }
    ],
    "person": "musk",
    "born": 1971,
    "role": [
     "Technology entrepreneur",
     "Doanh nhân công nghệ"
    ],
    "sources": [
     {
      "label": "Elon Musk · biography source",
      "url": "https://ir.tesla.com/corporate/elon-musk"
     }
    ]
   },
   {
    "id": "life-jobs",
    "title": [
     "Steve Jobs · A life to explore",
     "Steve Jobs · Một cuộc đời để khám phá"
    ],
    "npc": "Steve Jobs",
    "story": [
     "Steve Jobs grew up in California. In 1976 he co-founded Apple with Steve Wozniak and Ronald Wayne. Designers, engineers and other colleagues helped create the company’s products.",
     "Steve Jobs lớn lên ở California. Năm 1976 ông cùng Steve Wozniak, Ronald Wayne lập Apple. Nhà thiết kế, kỹ sư và đồng nghiệp khác cùng làm sản phẩm."
    ],
    "fact": [
     "The team brought together engineering, product ideas and business work.",
     "Cả đội kết hợp kỹ thuật, ý tưởng sản phẩm và công việc kinh doanh."
    ],
    "build": [
     "Steve Jobs discovery house",
     "Nhà khám phá Steve Jobs"
    ],
    "quiz": {
     "q": [
      "Which statement recognises Apple’s early teamwork?",
      "Câu nào ghi nhận đội ngũ đầu tiên của Apple?"
     ],
     "options": [
      [
       "Jobs founded it with Wozniak and Wayne",
       "Jobs lập công ty cùng Wozniak, Wayne"
      ],
      [
       "Jobs alone made every computer part",
       "Jobs một mình làm mọi linh kiện"
      ],
      [
       "Computers appeared by magic",
       "Máy tính xuất hiện nhờ phép"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "life-jobs-0",
      "prompt": [
       "Begin a respectful interview with Steve Jobs. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Steve Jobs. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "How did different skills help the early Apple team?",
       "Các kỹ năng khác nhau giúp đội Apple đầu tiên thế nào?"
      ],
      "reply": [
       "The team brought together engineering, product ideas and business work.",
       "Cả đội kết hợp kỹ thuật, ý tưởng sản phẩm và công việc kinh doanh."
      ]
     },
     {
      "id": "life-jobs-1",
      "prompt": [
       "Tell your team one contribution you learned about Steve Jobs.",
       "Con kể đội một đóng góp vừa học của Steve Jobs."
      ],
      "model": [
       "The team brought together engineering, product ideas and business work.",
       "Cả đội kết hợp kỹ thuật, ý tưởng sản phẩm và công việc kinh doanh."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-jobs-2",
      "prompt": [
       "How would you find out whether a design is easy for someone to use?",
       "Con tìm hiểu thiết kế có dễ dùng thế nào?"
      ],
      "model": [
       "I would ask the person to try it and listen to their experience. Then our team could improve the design.",
       "Mình nhờ người dùng thử và nghe trải nghiệm. Sau đó đội mình cải tiến thiết kế."
      ]
     }
    ],
    "person": "jobs",
    "born": 1955,
    "role": [
     "Product designer and entrepreneur",
     "Nhà thiết kế sản phẩm và doanh nhân"
    ],
    "sources": [
     {
      "label": "Steve Jobs · biography source",
      "url": "https://computerhistory.org/apple-timeline/"
     }
    ]
   },
   {
    "id": "life-gates",
    "title": [
     "Bill Gates · A life to explore",
     "Bill Gates · Một cuộc đời để khám phá"
    ],
    "npc": "Bill Gates",
    "story": [
     "Bill Gates became interested in programming as a student. He and Paul Allen founded Microsoft in 1975. Their early work included software for the Altair computer.",
     "Bill Gates thích lập trình khi còn đi học. Ông và Paul Allen lập Microsoft năm 1975. Công việc đầu tiên có phần mềm cho máy tính Altair."
    ],
    "fact": [
     "Their early collaboration included Altair BASIC software for a personal computer.",
     "Họ hợp tác sớm với phần mềm Altair BASIC cho máy tính cá nhân."
    ],
    "build": [
     "Bill Gates discovery house",
     "Nhà khám phá Bill Gates"
    ],
    "quiz": {
     "q": [
      "Who founded Microsoft with Bill Gates?",
      "Ai cùng Bill Gates lập Microsoft?"
     ],
     "options": [
      [
       "Isaac Newton",
       "Isaac Newton"
      ],
      [
       "Paul Allen",
       "Paul Allen"
      ],
      [
       "Leonardo da Vinci",
       "Leonardo da Vinci"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "life-gates-0",
      "prompt": [
       "Begin a respectful interview with Bill Gates. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Bill Gates. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "What did you and Paul Allen work on when Microsoft began?",
       "Ông và Paul Allen làm gì khi Microsoft bắt đầu?"
      ],
      "reply": [
       "Their early collaboration included Altair BASIC software for a personal computer.",
       "Họ hợp tác sớm với phần mềm Altair BASIC cho máy tính cá nhân."
      ]
     },
     {
      "id": "life-gates-1",
      "prompt": [
       "Tell your team one contribution you learned about Bill Gates.",
       "Con kể đội một đóng góp vừa học của Bill Gates."
      ],
      "model": [
       "Their early collaboration included Altair BASIC software for a personal computer.",
       "Họ hợp tác sớm với phần mềm Altair BASIC cho máy tính cá nhân."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-gates-2",
      "prompt": [
       "What small program would you like to make for a friend?",
       "Con muốn làm chương trình nhỏ nào cho bạn?"
      ],
      "model": [
       "I would make a friendly story quiz. I would ask my friend to try it and tell me what to improve.",
       "Mình làm câu đố truyện thân thiện. Mình nhờ bạn thử và nói phần cần sửa."
      ]
     }
    ],
    "person": "gates",
    "born": 1955,
    "role": [
     "Software entrepreneur",
     "Doanh nhân phần mềm"
    ],
    "sources": [
     {
      "label": "Bill Gates · biography source",
      "url": "https://learn.microsoft.com/en-us/shows/history/history-of-microsoft-1975"
     }
    ]
   },
   {
    "id": "life-einstein",
    "title": [
     "Albert Einstein · A life to explore",
     "Albert Einstein · Một cuộc đời để khám phá"
    ],
    "npc": "Albert Einstein",
    "story": [
     "Albert Einstein asked questions about light, time and motion. He developed theories of relativity. His 1921 Nobel Prize particularly recognised his explanation of the photoelectric effect.",
     "Albert Einstein hỏi về ánh sáng, thời gian, chuyển động. Ông phát triển thuyết tương đối. Nobel năm 1921 đặc biệt ghi nhận giải thích hiệu ứng quang điện."
    ],
    "fact": [
     "Light raised important questions that helped shape Einstein’s physics research.",
     "Ánh sáng đặt ra câu hỏi quan trọng, góp phần định hình nghiên cứu vật lý của Einstein."
    ],
    "build": [
     "Albert Einstein discovery house",
     "Nhà khám phá Albert Einstein"
    ],
    "quiz": {
     "q": [
      "Which work was especially recognised in Einstein’s Nobel Prize?",
      "Công trình nào được đặc biệt ghi nhận trong Nobel Einstein?"
     ],
     "options": [
      [
       "A new cake",
       "Bánh mới"
      ],
      [
       "A castle plan",
       "Bản vẽ lâu đài"
      ],
      [
       "The photoelectric effect",
       "Hiệu ứng quang điện"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "life-einstein-0",
      "prompt": [
       "Begin a respectful interview with Albert Einstein. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Albert Einstein. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "Why did questions about light interest your work?",
       "Vì sao câu hỏi về ánh sáng quan trọng với công việc của ông?"
      ],
      "reply": [
       "Light raised important questions that helped shape Einstein’s physics research.",
       "Ánh sáng đặt ra câu hỏi quan trọng, góp phần định hình nghiên cứu vật lý của Einstein."
      ]
     },
     {
      "id": "life-einstein-1",
      "prompt": [
       "Tell your team one contribution you learned about Albert Einstein.",
       "Con kể đội một đóng góp vừa học của Albert Einstein."
      ],
      "model": [
       "Light raised important questions that helped shape Einstein’s physics research.",
       "Ánh sáng đặt ra câu hỏi quan trọng, góp phần định hình nghiên cứu vật lý của Einstein."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-einstein-2",
      "prompt": [
       "What everyday observation could become your own science question?",
       "Điều con thấy mỗi ngày có thể thành câu hỏi khoa học nào?"
      ],
      "model": [
       "I notice that a shadow changes during the day. I could ask why that happens and record observations.",
       "Mình thấy bóng đổi trong ngày. Mình hỏi vì sao rồi ghi điều quan sát."
      ]
     }
    ],
    "person": "einstein",
    "born": 1879,
    "role": [
     "Physicist",
     "Nhà vật lý"
    ],
    "sources": [
     {
      "label": "Albert Einstein · biography source",
      "url": "https://www.nobelprize.org/prizes/physics/1921/einstein/facts/"
     }
    ]
   },
   {
    "id": "life-newton",
    "title": [
     "Isaac Newton · A life to explore",
     "Isaac Newton · Một cuộc đời để khám phá"
    ],
    "npc": "Isaac Newton",
    "story": [
     "Isaac Newton studied mathematics, light and motion in England. His 1687 book explained laws of motion and universal gravitation. An idea becomes useful science through reasoning and evidence, not one surprising story alone.",
     "Isaac Newton nghiên cứu toán, ánh sáng, chuyển động ở Anh. Sách năm 1687 giải thích các định luật chuyển động và hấp dẫn. Ý tưởng thành khoa học nhờ lập luận, bằng chứng, không chỉ một truyện bất ngờ."
    ],
    "fact": [
     "Newton developed mathematical explanations connecting motion on Earth and in the sky.",
     "Newton phát triển giải thích toán học nối chuyển động trên đất và trên trời."
    ],
    "build": [
     "Isaac Newton discovery house",
     "Nhà khám phá Isaac Newton"
    ],
    "quiz": {
     "q": [
      "What did Newton’s Principia help explain?",
      "Sách Principia của Newton giúp giải thích gì?"
     ],
     "options": [
      [
       "Motion and gravity",
       "Chuyển động và hấp dẫn"
      ],
      [
       "How to knit hats",
       "Cách đan mũ"
      ],
      [
       "How to speak every language",
       "Cách nói mọi ngôn ngữ"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "life-newton-0",
      "prompt": [
       "Begin a respectful interview with Isaac Newton. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Isaac Newton. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "What questions about motion and gravity did you investigate?",
       "Ông nghiên cứu câu hỏi nào về chuyển động, hấp dẫn?"
      ],
      "reply": [
       "Newton developed mathematical explanations connecting motion on Earth and in the sky.",
       "Newton phát triển giải thích toán học nối chuyển động trên đất và trên trời."
      ]
     },
     {
      "id": "life-newton-1",
      "prompt": [
       "Tell your team one contribution you learned about Isaac Newton.",
       "Con kể đội một đóng góp vừa học của Isaac Newton."
      ],
      "model": [
       "Newton developed mathematical explanations connecting motion on Earth and in the sky.",
       "Newton phát triển giải thích toán học nối chuyển động trên đất và trên trời."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-newton-2",
      "prompt": [
       "How can you check a science idea instead of trusting a famous anecdote alone?",
       "Con kiểm tra ý khoa học thay vì chỉ tin giai thoại nổi tiếng thế nào?"
      ],
      "model": [
       "I can ask what evidence supports it and compare reliable explanations. A memorable story is not the same as a test.",
       "Mình hỏi bằng chứng và so lời giải thích đáng tin. Truyện dễ nhớ không giống thử nghiệm."
      ]
     }
    ],
    "person": "newton",
    "born": 1643,
    "role": [
     "Mathematician and physicist",
     "Nhà toán học và vật lý"
    ],
    "sources": [
     {
      "label": "Isaac Newton · biography source",
      "url": "https://lemelson.mit.edu/resources/sir-isaac-newton"
     }
    ]
   },
   {
    "id": "life-ada",
    "title": [
     "Ada Lovelace · A life to explore",
     "Ada Lovelace · Một cuộc đời để khám phá"
    ],
    "npc": "Ada Lovelace",
    "story": [
     "Ada Lovelace studied mathematics and explored Charles Babbage’s proposed Analytical Engine. Her 1843 notes included an algorithm for the machine and ideas about computing beyond arithmetic.",
     "Ada Lovelace học toán và tìm hiểu máy Analytical Engine do Charles Babbage đề xuất. Ghi chú năm 1843 có thuật toán cho máy và ý về máy tính vượt ngoài số học."
    ],
    "fact": [
     "Her notes considered how a machine might work with more than numbers alone.",
     "Ghi chú của bà xét cách máy có thể làm việc với nhiều thứ hơn chỉ con số."
    ],
    "build": [
     "Ada Lovelace discovery house",
     "Nhà khám phá Ada Lovelace"
    ],
    "quiz": {
     "q": [
      "What can an algorithm describe?",
      "Thuật toán có thể mô tả gì?"
     ],
     "options": [
      [
       "Only a colour",
       "Chỉ một màu"
      ],
      [
       "A sequence of steps for a task",
       "Chuỗi bước làm một việc"
      ],
      [
       "A person’s height only",
       "Chỉ chiều cao một người"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "life-ada-0",
      "prompt": [
       "Begin a respectful interview with Ada Lovelace. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Ada Lovelace. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "What possibilities did you imagine for Babbage’s machine?",
       "Bà tưởng tượng những khả năng nào cho máy Babbage?"
      ],
      "reply": [
       "Her notes considered how a machine might work with more than numbers alone.",
       "Ghi chú của bà xét cách máy có thể làm việc với nhiều thứ hơn chỉ con số."
      ]
     },
     {
      "id": "life-ada-1",
      "prompt": [
       "Tell your team one contribution you learned about Ada Lovelace.",
       "Con kể đội một đóng góp vừa học của Ada Lovelace."
      ],
      "model": [
       "Her notes considered how a machine might work with more than numbers alone.",
       "Ghi chú của bà xét cách máy có thể làm việc với nhiều thứ hơn chỉ con số."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-ada-2",
      "prompt": [
       "Give your companion clear steps for a small everyday task.",
       "Con hướng dẫn bạn các bước rõ ràng cho việc nhỏ hàng ngày."
      ],
      "model": [
       "First choose a book, then open the first page, and finally read one paragraph. Clear steps help us follow a plan.",
       "Đầu tiên chọn sách, rồi mở trang đầu, cuối cùng đọc một đoạn. Bước rõ giúp mình theo kế hoạch."
      ]
     }
    ],
    "person": "ada",
    "born": 1815,
    "role": [
     "Computing pioneer",
     "Người tiên phong máy tính"
    ],
    "sources": [
     {
      "label": "Ada Lovelace · biography source",
      "url": "https://www.unesco.org/en/virtual-science-museum/women-science/ada-lovelace"
     }
    ]
   },
   {
    "id": "life-johnson",
    "title": [
     "Katherine Johnson · A life to explore",
     "Katherine Johnson · Một cuộc đời để khám phá"
    ],
    "npc": "Katherine Johnson",
    "story": [
     "Katherine Johnson loved mathematics and became a NASA mathematician. Her calculations supported early human spaceflight. John Glenn asked her to check electronic calculations before his 1962 orbital flight.",
     "Katherine Johnson yêu toán và thành nhà toán học NASA. Tính toán của bà hỗ trợ chuyến bay người vào vũ trụ đầu tiên. John Glenn nhờ bà kiểm tra tính toán máy trước chuyến bay quỹ đạo năm 1962."
    ],
    "fact": [
     "Accurate calculations helped the space team plan and check a spacecraft’s path.",
     "Tính toán chính xác giúp đội vũ trụ lập kế hoạch và kiểm tra đường tàu bay."
    ],
    "build": [
     "Katherine Johnson discovery house",
     "Nhà khám phá Katherine Johnson"
    ],
    "quiz": {
     "q": [
      "What work did Katherine Johnson contribute to spaceflight?",
      "Katherine Johnson đóng góp việc gì cho bay vũ trụ?"
     ],
     "options": [
      [
       "Painting every rocket",
       "Sơn mọi tên lửa"
      ],
      [
       "Choosing only the uniforms",
       "Chỉ chọn đồng phục"
      ],
      [
       "Mathematical flight calculations",
       "Tính toán toán học cho đường bay"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "life-johnson-0",
      "prompt": [
       "Begin a respectful interview with Katherine Johnson. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Katherine Johnson. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "Why was checking flight calculations an important job?",
       "Vì sao kiểm tra tính toán đường bay là việc quan trọng?"
      ],
      "reply": [
       "Accurate calculations helped the space team plan and check a spacecraft’s path.",
       "Tính toán chính xác giúp đội vũ trụ lập kế hoạch và kiểm tra đường tàu bay."
      ]
     },
     {
      "id": "life-johnson-1",
      "prompt": [
       "Tell your team one contribution you learned about Katherine Johnson.",
       "Con kể đội một đóng góp vừa học của Katherine Johnson."
      ],
      "model": [
       "Accurate calculations helped the space team plan and check a spacecraft’s path.",
       "Tính toán chính xác giúp đội vũ trụ lập kế hoạch và kiểm tra đường tàu bay."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-johnson-2",
      "prompt": [
       "How can your team check an answer carefully without making a friend feel bad?",
       "Đội con kiểm tra đáp án cẩn thận mà không làm bạn buồn thế nào?"
      ],
      "model": [
       "We can say, let us check it together. We can compare our steps and thank each other for noticing a mistake.",
       "Mình nói cùng kiểm tra nhé. Mình so các bước, cảm ơn nhau khi phát hiện lỗi."
      ]
     }
    ],
    "person": "johnson",
    "born": 1918,
    "role": [
     "NASA mathematician",
     "Nhà toán học NASA"
    ],
    "sources": [
     {
      "label": "Katherine Johnson · biography source",
      "url": "https://www.nasa.gov/learning-resources/for-kids-and-students/who-was-katherine-johnson/"
     }
    ]
   },
   {
    "id": "life-turing",
    "title": [
     "Alan Turing · A life to explore",
     "Alan Turing · Một cuộc đời để khám phá"
    ],
    "npc": "Alan Turing",
    "story": [
     "Alan Turing was a British mathematician. He helped establish ideas about computation and worked with codebreaking teams during the Second World War. His work was part of a wider history of computing.",
     "Alan Turing là nhà toán học Anh. Ông góp xây ý tưởng về tính toán và làm với các đội giải mã trong Thế chiến Hai. Công việc của ông thuộc lịch sử máy tính rộng lớn."
    ],
    "fact": [
     "Step-by-step reasoning helps a team describe and check how a task can be carried out.",
     "Lập luận từng bước giúp đội mô tả và kiểm tra cách thực hiện công việc."
    ],
    "build": [
     "Alan Turing discovery house",
     "Nhà khám phá Alan Turing"
    ],
    "quiz": {
     "q": [
      "What field did Turing help develop foundations for?",
      "Turing góp xây nền tảng lĩnh vực nào?"
     ],
     "options": [
      [
       "Computer science",
       "Khoa học máy tính"
      ],
      [
       "Ice sculpture only",
       "Chỉ điêu khắc băng"
      ],
      [
       "Flower arranging only",
       "Chỉ cắm hoa"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "life-turing-0",
      "prompt": [
       "Begin a respectful interview with Alan Turing. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Alan Turing. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "How can breaking a big problem into steps help a computing team?",
       "Chia vấn đề lớn thành các bước giúp đội máy tính thế nào?"
      ],
      "reply": [
       "Step-by-step reasoning helps a team describe and check how a task can be carried out.",
       "Lập luận từng bước giúp đội mô tả và kiểm tra cách thực hiện công việc."
      ]
     },
     {
      "id": "life-turing-1",
      "prompt": [
       "Tell your team one contribution you learned about Alan Turing.",
       "Con kể đội một đóng góp vừa học của Alan Turing."
      ],
      "model": [
       "Step-by-step reasoning helps a team describe and check how a task can be carried out.",
       "Lập luận từng bước giúp đội mô tả và kiểm tra cách thực hiện công việc."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-turing-2",
      "prompt": [
       "Describe a fair rule for including someone with a different idea.",
       "Con tả quy tắc công bằng để đón nhận người có ý khác."
      ],
      "model": [
       "We can let each person explain their idea and examine the evidence. A different way of thinking may help our team.",
       "Mình để mỗi người giải thích rồi xem bằng chứng. Cách nghĩ khác có thể giúp đội."
      ]
     }
    ],
    "person": "turing",
    "born": 1912,
    "role": [
     "Computing scientist",
     "Nhà khoa học máy tính"
    ],
    "sources": [
     {
      "label": "Alan Turing · biography source",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Turing/"
     }
    ]
   },
   {
    "id": "life-tesla",
    "title": [
     "Nikola Tesla · A life to explore",
     "Nikola Tesla · Một cuộc đời để khám phá"
    ],
    "npc": "Nikola Tesla",
    "story": [
     "Nikola Tesla was born in Smiljan and later worked in the United States. His inventions contributed to alternating-current motors and power systems. Many researchers and businesses shaped electrical technology.",
     "Nikola Tesla sinh ở Smiljan, sau làm việc tại Mỹ. Phát minh của ông góp vào động cơ và hệ điện xoay chiều. Nhiều nhà nghiên cứu, doanh nghiệp định hình công nghệ điện."
    ],
    "fact": [
     "Tesla developed important motor and power-system ideas used with alternating current.",
     "Tesla phát triển ý tưởng động cơ và hệ điện quan trọng dùng dòng xoay chiều."
    ],
    "build": [
     "Nikola Tesla discovery house",
     "Nhà khám phá Nikola Tesla"
    ],
    "quiz": {
     "q": [
      "Which technology is associated with Tesla’s work?",
      "Công nghệ nào gắn với công việc Tesla?"
     ],
     "options": [
      [
       "Magic flying carpets",
       "Thảm bay phép"
      ],
      [
       "Alternating-current motors",
       "Động cơ điện xoay chiều"
      ],
      [
       "Paper crowns only",
       "Chỉ vương miện giấy"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "life-tesla-0",
      "prompt": [
       "Begin a respectful interview with Nikola Tesla. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Nikola Tesla. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "What did your work add to alternating-current technology?",
       "Công việc của ông góp gì vào công nghệ điện xoay chiều?"
      ],
      "reply": [
       "Tesla developed important motor and power-system ideas used with alternating current.",
       "Tesla phát triển ý tưởng động cơ và hệ điện quan trọng dùng dòng xoay chiều."
      ]
     },
     {
      "id": "life-tesla-1",
      "prompt": [
       "Tell your team one contribution you learned about Nikola Tesla.",
       "Con kể đội một đóng góp vừa học của Nikola Tesla."
      ],
      "model": [
       "Tesla developed important motor and power-system ideas used with alternating current.",
       "Tesla phát triển ý tưởng động cơ và hệ điện quan trọng dùng dòng xoay chiều."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-tesla-2",
      "prompt": [
       "How could you learn about electricity without touching electrical equipment?",
       "Con học về điện mà không chạm thiết bị điện thế nào?"
      ],
      "model": [
       "I could read an illustrated book and ask a teacher questions. I can draw what I learn instead of opening electrical devices.",
       "Mình đọc sách tranh, hỏi thầy cô. Mình vẽ điều học thay vì mở thiết bị điện."
      ]
     }
    ],
    "person": "tesla",
    "born": 1856,
    "role": [
     "Electrical inventor",
     "Nhà phát minh điện"
    ],
    "sources": [
     {
      "label": "Nikola Tesla · biography source",
      "url": "https://teslasciencecenter.org/about-nikola-tesla/"
     }
    ]
   },
   {
    "id": "life-leonardo",
    "title": [
     "Leonardo da Vinci · A life to explore",
     "Leonardo da Vinci · Một cuộc đời để khám phá"
    ],
    "npc": "Leonardo da Vinci",
    "story": [
     "Leonardo da Vinci lived in Renaissance Italy and France. He painted, observed nature and filled notebooks with drawings and questions. Many designs remained ideas rather than completed working inventions.",
     "Leonardo da Vinci sống ở Ý thời Phục Hưng và Pháp. Ông vẽ tranh, quan sát tự nhiên, ghi đầy hình và câu hỏi. Nhiều thiết kế vẫn là ý tưởng, chưa thành phát minh hoạt động."
    ],
    "fact": [
     "The notebooks preserved observations, designs and ideas that he could explore further.",
     "Sổ lưu điều quan sát, thiết kế và ý để ông tiếp tục tìm hiểu."
    ],
    "build": [
     "Leonardo da Vinci discovery house",
     "Nhà khám phá Leonardo da Vinci"
    ],
    "quiz": {
     "q": [
      "What can Leonardo’s notebooks teach a young observer?",
      "Sổ Leonardo dạy người quan sát nhỏ điều gì?"
     ],
     "options": [
      [
       "Never draw details",
       "Không bao giờ vẽ chi tiết"
      ],
      [
       "Every sketch already works",
       "Bản vẽ nào cũng đã hoạt động"
      ],
      [
       "Record observations and questions",
       "Ghi điều quan sát và câu hỏi"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "life-leonardo-0",
      "prompt": [
       "Begin a respectful interview with Leonardo da Vinci. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Leonardo da Vinci. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "Why did you keep drawings and questions in notebooks?",
       "Vì sao ông giữ hình vẽ và câu hỏi trong sổ?"
      ],
      "reply": [
       "The notebooks preserved observations, designs and ideas that he could explore further.",
       "Sổ lưu điều quan sát, thiết kế và ý để ông tiếp tục tìm hiểu."
      ]
     },
     {
      "id": "life-leonardo-1",
      "prompt": [
       "Tell your team one contribution you learned about Leonardo da Vinci.",
       "Con kể đội một đóng góp vừa học của Leonardo da Vinci."
      ],
      "model": [
       "The notebooks preserved observations, designs and ideas that he could explore further.",
       "Sổ lưu điều quan sát, thiết kế và ý để ông tiếp tục tìm hiểu."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-leonardo-2",
      "prompt": [
       "What would you draw and question in your own explorer notebook?",
       "Con vẽ và hỏi gì trong sổ khám phá của mình?"
      ],
      "model": [
       "I would draw a bird’s wing and ask how its shape helps it fly. My drawing would be an observation, not proof by itself.",
       "Mình vẽ cánh chim, hỏi hình dạng giúp nó bay thế nào. Hình vẽ là quan sát, chưa tự là bằng chứng."
      ]
     }
    ],
    "person": "leonardo",
    "born": 1452,
    "role": [
     "Artist and observer",
     "Họa sĩ và người quan sát"
    ],
    "sources": [
     {
      "label": "Leonardo da Vinci · biography source",
      "url": "https://www.vam.ac.uk/articles/leonardo-da-vincis-notebooks"
     }
    ]
   },
   {
    "id": "life-goodall",
    "title": [
     "Jane Goodall · A life to explore",
     "Jane Goodall · Một cuộc đời để khám phá"
    ],
    "npc": "Jane Goodall",
    "story": [
     "Jane Goodall grew up curious about animals. In 1960 she began studying wild chimpanzees at Gombe in what is now Tanzania. Long observation helped her learn about their behaviour.",
     "Jane Goodall lớn lên tò mò động vật. Năm 1960 bà bắt đầu nghiên cứu tinh tinh hoang dã tại Gombe, nay thuộc Tanzania. Quan sát lâu giúp bà hiểu hành vi chúng."
    ],
    "fact": [
     "Repeated observations helped reveal details of chimpanzee behaviour and social life.",
     "Quan sát lặp lại giúp làm rõ hành vi và đời sống xã hội của tinh tinh."
    ],
    "build": [
     "Jane Goodall discovery house",
     "Nhà khám phá Jane Goodall"
    ],
    "quiz": {
     "q": [
      "Which animals did Goodall study at Gombe?",
      "Goodall nghiên cứu con gì ở Gombe?"
     ],
     "options": [
      [
       "Chimpanzees",
       "Tinh tinh"
      ],
      [
       "Polar bears",
       "Gấu Bắc Cực"
      ],
      [
       "Penguins",
       "Chim cánh cụt"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "life-goodall-0",
      "prompt": [
       "Begin a respectful interview with Jane Goodall. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Jane Goodall. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "What did patient observation help you learn at Gombe?",
       "Quan sát kiên nhẫn giúp bà học gì ở Gombe?"
      ],
      "reply": [
       "Repeated observations helped reveal details of chimpanzee behaviour and social life.",
       "Quan sát lặp lại giúp làm rõ hành vi và đời sống xã hội của tinh tinh."
      ]
     },
     {
      "id": "life-goodall-1",
      "prompt": [
       "Tell your team one contribution you learned about Jane Goodall.",
       "Con kể đội một đóng góp vừa học của Jane Goodall."
      ],
      "model": [
       "Repeated observations helped reveal details of chimpanzee behaviour and social life.",
       "Quan sát lặp lại giúp làm rõ hành vi và đời sống xã hội của tinh tinh."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-goodall-2",
      "prompt": [
       "How would you observe a wild animal respectfully?",
       "Con quan sát con vật hoang dã tôn trọng thế nào?"
      ],
      "model": [
       "I would keep my distance, stay quiet and avoid feeding it. I could write down what I notice without disturbing its home.",
       "Mình giữ khoảng cách, yên lặng, không cho ăn. Mình ghi điều thấy mà không làm phiền nhà nó."
      ]
     }
    ],
    "person": "goodall",
    "born": 1934,
    "role": [
     "Primatologist",
     "Nhà nghiên cứu linh trưởng"
    ],
    "sources": [
     {
      "label": "Jane Goodall · biography source",
      "url": "https://janegoodall.org/jgi-timeline/"
     }
    ]
   },
   {
    "id": "life-maathai",
    "title": [
     "Wangari Maathai · A life to explore",
     "Wangari Maathai · Một cuộc đời để khám phá"
    ],
    "npc": "Wangari Maathai",
    "story": [
     "Wangari Maathai was born in Kenya and studied biology. She founded the Green Belt Movement in 1977, supporting tree planting with communities. She received the 2004 Nobel Peace Prize.",
     "Wangari Maathai sinh ở Kenya, học sinh học. Bà lập Phong trào Vành đai Xanh năm 1977, hỗ trợ cộng đồng trồng cây. Bà nhận Nobel Hòa bình năm 2004."
    ],
    "fact": [
     "Communities could plant and care for trees while responding to local needs.",
     "Cộng đồng trồng, chăm cây và đáp ứng nhu cầu tại nơi mình sống."
    ],
    "build": [
     "Wangari Maathai discovery house",
     "Nhà khám phá Wangari Maathai"
    ],
    "quiz": {
     "q": [
      "What activity was central to the Green Belt Movement?",
      "Hoạt động nào quan trọng với Phong trào Vành đai Xanh?"
     ],
     "options": [
      [
       "Hiding all seeds",
       "Giấu mọi hạt"
      ],
      [
       "Community tree planting",
       "Cộng đồng trồng cây"
      ],
      [
       "Removing every garden",
       "Bỏ hết vườn"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "life-maathai-0",
      "prompt": [
       "Begin a respectful interview with Wangari Maathai. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Wangari Maathai. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "How did working with communities help your tree-planting project?",
       "Làm cùng cộng đồng giúp dự án trồng cây của bà thế nào?"
      ],
      "reply": [
       "Communities could plant and care for trees while responding to local needs.",
       "Cộng đồng trồng, chăm cây và đáp ứng nhu cầu tại nơi mình sống."
      ]
     },
     {
      "id": "life-maathai-1",
      "prompt": [
       "Tell your team one contribution you learned about Wangari Maathai.",
       "Con kể đội một đóng góp vừa học của Wangari Maathai."
      ],
      "model": [
       "Communities could plant and care for trees while responding to local needs.",
       "Cộng đồng trồng, chăm cây và đáp ứng nhu cầu tại nơi mình sống."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-maathai-2",
      "prompt": [
       "Plan one small action that could make your neighbourhood greener.",
       "Con lên kế hoạch việc nhỏ làm khu mình sống xanh hơn."
      ],
      "model": [
       "I could ask which plants suit our area and help care for one. A useful project should listen to the people who live there.",
       "Mình hỏi cây nào hợp vùng và giúp chăm một cây. Dự án có ích nên nghe người sống ở đó."
      ]
     }
    ],
    "person": "maathai",
    "born": 1940,
    "role": [
     "Environmentalist",
     "Nhà hoạt động môi trường"
    ],
    "sources": [
     {
      "label": "Wangari Maathai · biography source",
      "url": "https://www.nobelprize.org/prizes/peace/2004/maathai/facts/"
     }
    ]
   },
   {
    "id": "life-mandela",
    "title": [
     "Nelson Mandela · A life to explore",
     "Nelson Mandela · Một cuộc đời để khám phá"
    ],
    "npc": "Nelson Mandela",
    "story": [
     "Nelson Mandela was born in Mvezo, South Africa. He opposed apartheid, an unfair system of racial separation. In 1994 he became the country’s first democratically elected president.",
     "Nelson Mandela sinh ở Mvezo, Nam Phi. Ông chống apartheid, hệ thống phân biệt và tách biệt chủng tộc bất công. Năm 1994 ông thành tổng thống đầu tiên được bầu dân chủ của nước này."
    ],
    "fact": [
     "Mandela opposed apartheid and worked towards a democratic South Africa.",
     "Mandela chống apartheid và hướng tới Nam Phi dân chủ."
    ],
    "build": [
     "Nelson Mandela discovery house",
     "Nhà khám phá Nelson Mandela"
    ],
    "quiz": {
     "q": [
      "Which value connects to Mandela’s struggle against apartheid?",
      "Giá trị nào gắn với đấu tranh chống apartheid của Mandela?"
     ],
     "options": [
      [
       "Excluding people by their skin colour",
       "Loại người vì màu da"
      ],
      [
       "Only one group having rights",
       "Chỉ một nhóm có quyền"
      ],
      [
       "Equal rights and fair treatment",
       "Quyền bình đẳng và đối xử công bằng"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "life-mandela-0",
      "prompt": [
       "Begin a respectful interview with Nelson Mandela. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Nelson Mandela. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "What kind of unfair system did you work to change?",
       "Ông cố gắng thay đổi hệ thống bất công nào?"
      ],
      "reply": [
       "Mandela opposed apartheid and worked towards a democratic South Africa.",
       "Mandela chống apartheid và hướng tới Nam Phi dân chủ."
      ]
     },
     {
      "id": "life-mandela-1",
      "prompt": [
       "Tell your team one contribution you learned about Nelson Mandela.",
       "Con kể đội một đóng góp vừa học của Nelson Mandela."
      ],
      "model": [
       "Mandela opposed apartheid and worked towards a democratic South Africa.",
       "Mandela chống apartheid và hướng tới Nam Phi dân chủ."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-mandela-2",
      "prompt": [
       "What would fair treatment look like in a school game?",
       "Đối xử công bằng trong trò chơi ở trường trông thế nào?"
      ],
      "model": [
       "Everyone should have a fair chance to join. We can listen to each other and avoid excluding someone because they are different.",
       "Ai cũng nên có cơ hội tham gia công bằng. Mình lắng nghe, không loại bạn vì khác biệt."
      ]
     }
    ],
    "person": "mandela",
    "born": 1918,
    "role": [
     "Leader for equal rights",
     "Người đấu tranh quyền bình đẳng"
    ],
    "sources": [
     {
      "label": "Nelson Mandela · biography source",
      "url": "https://www.nelsonmandela.org/learners-biography"
     }
    ]
   },
   {
    "id": "life-keller",
    "title": [
     "Helen Keller · A life to explore",
     "Helen Keller · Một cuộc đời để khám phá"
    ],
    "npc": "Helen Keller",
    "story": [
     "Helen Keller was deafblind. With support from teacher Anne Sullivan and others, she learned ways to communicate and graduated from Radcliffe in 1904. She became a writer and advocate.",
     "Helen Keller là người vừa điếc vừa mù. Được cô Anne Sullivan và người khác hỗ trợ, bà học cách giao tiếp, tốt nghiệp Radcliffe năm 1904 rồi làm nhà văn, vận động quyền."
    ],
    "fact": [
     "Anne Sullivan and others supported communication methods that Keller could access.",
     "Anne Sullivan và người khác hỗ trợ cách giao tiếp Keller có thể tiếp cận."
    ],
    "build": [
     "Helen Keller discovery house",
     "Nhà khám phá Helen Keller"
    ],
    "quiz": {
     "q": [
      "What helped Keller access learning and communication?",
      "Điều gì hỗ trợ Keller tiếp cận học tập, giao tiếp?"
     ],
     "options": [
      [
       "Suitable communication methods and support",
       "Cách giao tiếp phù hợp và sự hỗ trợ"
      ],
      [
       "Keeping all books away",
       "Giấu hết sách"
      ],
      [
       "Assuming she could not learn",
       "Cho rằng bà không thể học"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "life-keller-0",
      "prompt": [
       "Begin a respectful interview with Helen Keller. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Helen Keller. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "What support helped you communicate and learn?",
       "Sự hỗ trợ nào giúp bà giao tiếp, học tập?"
      ],
      "reply": [
       "Anne Sullivan and others supported communication methods that Keller could access.",
       "Anne Sullivan và người khác hỗ trợ cách giao tiếp Keller có thể tiếp cận."
      ]
     },
     {
      "id": "life-keller-1",
      "prompt": [
       "Tell your team one contribution you learned about Helen Keller.",
       "Con kể đội một đóng góp vừa học của Helen Keller."
      ],
      "model": [
       "Anne Sullivan and others supported communication methods that Keller could access.",
       "Anne Sullivan và người khác hỗ trợ cách giao tiếp Keller có thể tiếp cận."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-keller-2",
      "prompt": [
       "How can you ask a classmate which kind of help they prefer?",
       "Con hỏi bạn cùng lớp thích cách giúp nào thế nào?"
      ],
      "model": [
       "Would you like help, and what kind would be useful? I will listen to your answer instead of deciding for you.",
       "Bạn có muốn giúp không, giúp kiểu nào có ích? Mình nghe bạn thay vì quyết thay."
      ]
     }
    ],
    "person": "keller",
    "born": 1880,
    "role": [
     "Writer and disability advocate",
     "Nhà văn, người vận động quyền người khuyết tật"
    ],
    "sources": [
     {
      "label": "Helen Keller · biography source",
      "url": "https://www.afb.org/helen-keller-biography"
     }
    ]
   },
   {
    "id": "life-pasteur",
    "title": [
     "Louis Pasteur · A life to explore",
     "Louis Pasteur · Một cuộc đời để khám phá"
    ],
    "npc": "Louis Pasteur",
    "story": [
     "Louis Pasteur studied chemistry in France. His research connected microbes with fermentation and disease. Work on pasteurization and vaccines involved careful experiments and collaborators.",
     "Louis Pasteur học hóa ở Pháp. Nghiên cứu của ông nối vi sinh vật với lên men, bệnh. Thanh trùng và vaccine cần thử nghiệm cẩn thận, cộng sự."
    ],
    "fact": [
     "Controlled observations helped researchers compare explanations about microbes and their effects.",
     "Quan sát có kiểm soát giúp so sánh cách giải thích về vi sinh và tác động."
    ],
    "build": [
     "Louis Pasteur discovery house",
     "Nhà khám phá Louis Pasteur"
    ],
    "quiz": {
     "q": [
      "What did Pasteur help scientists learn about?",
      "Pasteur giúp giới khoa học hiểu thêm gì?"
     ],
     "options": [
      [
       "Only castle decorations",
       "Chỉ đồ trang trí lâu đài"
      ],
      [
       "Microbes and their effects",
       "Vi sinh vật và tác động"
      ],
      [
       "How to skip experiments",
       "Cách bỏ qua thử nghiệm"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "life-pasteur-0",
      "prompt": [
       "Begin a respectful interview with Louis Pasteur. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Louis Pasteur. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "How did experiments help your team investigate microbes?",
       "Thử nghiệm giúp đội ông nghiên cứu vi sinh thế nào?"
      ],
      "reply": [
       "Controlled observations helped researchers compare explanations about microbes and their effects.",
       "Quan sát có kiểm soát giúp so sánh cách giải thích về vi sinh và tác động."
      ]
     },
     {
      "id": "life-pasteur-1",
      "prompt": [
       "Tell your team one contribution you learned about Louis Pasteur.",
       "Con kể đội một đóng góp vừa học của Louis Pasteur."
      ],
      "model": [
       "Controlled observations helped researchers compare explanations about microbes and their effects.",
       "Quan sát có kiểm soát giúp so sánh cách giải thích về vi sinh và tác động."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-pasteur-2",
      "prompt": [
       "Why should a health question be checked with reliable evidence and professionals?",
       "Vì sao câu hỏi sức khỏe cần bằng chứng đáng tin, người chuyên môn?"
      ],
      "model": [
       "Health decisions can affect people’s lives. I can ask a trusted adult and qualified professional rather than copying an experiment.",
       "Quyết định sức khỏe ảnh hưởng đời sống. Mình hỏi người lớn tin cậy và chuyên môn thay vì bắt chước thí nghiệm."
      ]
     }
    ],
    "person": "pasteur",
    "born": 1822,
    "role": [
     "Chemist and microbiology researcher",
     "Nhà hóa học, nghiên cứu vi sinh"
    ],
    "sources": [
     {
      "label": "Louis Pasteur · biography source",
      "url": "https://www.pasteur.fr/en/about-us/our-dna/history"
     }
    ]
   },
   {
    "id": "life-fleming",
    "title": [
     "Alexander Fleming · A life to explore",
     "Alexander Fleming · Một cuộc đời để khám phá"
    ],
    "npc": "Alexander Fleming",
    "story": [
     "Alexander Fleming observed a mould’s effect on bacteria in 1928. Later, Howard Florey, Ernst Chain and their teams helped develop penicillin into a treatment. The three shared the 1945 Nobel Prize.",
     "Alexander Fleming quan sát tác động nấm mốc lên vi khuẩn năm 1928. Sau đó Howard Florey, Ernst Chain và các đội giúp phát triển penicillin thành thuốc. Ba người chung Nobel năm 1945."
    ],
    "fact": [
     "Florey, Chain and many colleagues helped develop and produce a practical treatment.",
     "Florey, Chain và nhiều đồng nghiệp góp phát triển, sản xuất điều trị thực tế."
    ],
    "build": [
     "Alexander Fleming discovery house",
     "Nhà khám phá Alexander Fleming"
    ],
    "quiz": {
     "q": [
      "Who helped turn penicillin research into a practical treatment?",
      "Ai góp biến nghiên cứu penicillin thành điều trị thực tế?"
     ],
     "options": [
      [
       "A fictional snowman",
       "Người tuyết tưởng tượng"
      ],
      [
       "No one after Fleming",
       "Không ai sau Fleming"
      ],
      [
       "Florey, Chain and research teams",
       "Florey, Chain cùng các đội nghiên cứu"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "life-fleming-0",
      "prompt": [
       "Begin a respectful interview with Alexander Fleming. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Alexander Fleming. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "Who helped develop the observation into useful penicillin treatment?",
       "Ai giúp phát triển điều quan sát thành điều trị penicillin có ích?"
      ],
      "reply": [
       "Florey, Chain and many colleagues helped develop and produce a practical treatment.",
       "Florey, Chain và nhiều đồng nghiệp góp phát triển, sản xuất điều trị thực tế."
      ]
     },
     {
      "id": "life-fleming-1",
      "prompt": [
       "Tell your team one contribution you learned about Alexander Fleming.",
       "Con kể đội một đóng góp vừa học của Alexander Fleming."
      ],
      "model": [
       "Florey, Chain and many colleagues helped develop and produce a practical treatment.",
       "Florey, Chain và nhiều đồng nghiệp góp phát triển, sản xuất điều trị thực tế."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-fleming-2",
      "prompt": [
       "Explain why noticing something surprising is only a beginning in science.",
       "Con giải thích vì sao thấy điều bất ngờ mới chỉ là khởi đầu khoa học."
      ],
      "model": [
       "A surprising observation can lead to a question. Scientists still need careful tests and teamwork before making strong claims.",
       "Điều bất ngờ dẫn đến câu hỏi. Nhà khoa học vẫn cần thử kỹ và phối hợp trước khi kết luận chắc."
      ]
     }
    ],
    "person": "fleming",
    "born": 1881,
    "role": [
     "Medical researcher",
     "Nhà nghiên cứu y học"
    ],
    "sources": [
     {
      "label": "Alexander Fleming · biography source",
      "url": "https://www.nobelprize.org/prizes/medicine/1945/fleming/facts/"
     }
    ]
   },
   {
    "id": "life-ngoc-ky",
    "title": [
     "Nguyễn Ngọc Ký · A life to explore",
     "Nguyễn Ngọc Ký · Một cuộc đời để khám phá"
    ],
    "npc": "Nguyễn Ngọc Ký",
    "story": [
     "Nguyễn Ngọc Ký was born in Nam Định, Vietnam. He learned to write with his feet and became a teacher and writer. His autobiography Tôi đi học describes his education.",
     "Nguyễn Ngọc Ký sinh ở Nam Định, Việt Nam. Thầy học viết bằng chân, trở thành nhà giáo, nhà văn. Tự truyện Tôi đi học kể việc học của thầy."
    ],
    "fact": [
     "His life shows a learner using a different way to write, with education and support helping him become a teacher.",
     "Cuộc đời thầy cho thấy cách viết khác, cùng giáo dục, hỗ trợ để trở thành nhà giáo."
    ],
    "build": [
     "Nguyễn Ngọc Ký discovery house",
     "Nhà khám phá Nguyễn Ngọc Ký"
    ],
    "quiz": {
     "q": [
      "Which roles did Nguyễn Ngọc Ký have?",
      "Nguyễn Ngọc Ký làm những công việc nào?"
     ],
     "options": [
      [
       "Teacher and writer",
       "Nhà giáo và nhà văn"
      ],
      [
       "Space captain and pirate",
       "Thuyền trưởng vũ trụ và cướp biển"
      ],
      [
       "Ice king and wizard",
       "Vua băng và phù thủy"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "life-ngoc-ky-0",
      "prompt": [
       "Begin a respectful interview with Nguyễn Ngọc Ký. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Nguyễn Ngọc Ký. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "What would you like children to understand about different ways of learning?",
       "Thầy muốn trẻ hiểu gì về các cách học khác nhau?"
      ],
      "reply": [
       "His life shows a learner using a different way to write, with education and support helping him become a teacher.",
       "Cuộc đời thầy cho thấy cách viết khác, cùng giáo dục, hỗ trợ để trở thành nhà giáo."
      ]
     },
     {
      "id": "life-ngoc-ky-1",
      "prompt": [
       "Tell your team one contribution you learned about Nguyễn Ngọc Ký.",
       "Con kể đội một đóng góp vừa học của Nguyễn Ngọc Ký."
      ],
      "model": [
       "His life shows a learner using a different way to write, with education and support helping him become a teacher.",
       "Cuộc đời thầy cho thấy cách viết khác, cùng giáo dục, hỗ trợ để trở thành nhà giáo."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-ngoc-ky-2",
      "prompt": [
       "Suggest an inclusive activity where classmates can use different ways to respond.",
       "Con gợi ý hoạt động để bạn cùng lớp trả lời theo nhiều cách."
      ],
      "model": [
       "We could tell a story by speaking, typing or using pictures. We should ask each classmate which way works for them.",
       "Mình kể bằng nói, gõ hoặc tranh. Mình hỏi từng bạn cách nào phù hợp."
      ]
     }
    ],
    "person": "ngoc-ky",
    "born": 1947,
    "role": [
     "Teacher and writer",
     "Nhà giáo và nhà văn"
    ],
    "sources": [
     {
      "label": "Nguyễn Ngọc Ký · biography source",
      "url": "https://nhandan.vn/thay-giao-nguyen-ngoc-ky-nguoi-viet-chu-bang-chan-qua-doi-post717241.html"
     }
    ]
   },
   {
    "id": "life-ride",
    "title": [
     "Sally Ride · A life to explore",
     "Sally Ride · Một cuộc đời để khám phá"
    ],
    "npc": "Sally Ride",
    "story": [
     "Sally Ride studied physics and joined NASA. In 1983 she became the first American woman to fly in space. Later she helped encourage children to explore science.",
     "Sally Ride học vật lý rồi gia nhập NASA. Năm 1983 bà thành phụ nữ Mỹ đầu tiên bay vào vũ trụ. Sau đó bà khuyến khích trẻ tìm hiểu khoa học."
    ],
    "fact": [
     "Astronauts train and work with many specialists to prepare and carry out a mission.",
     "Phi hành gia tập luyện, làm cùng nhiều chuyên gia để chuẩn bị, thực hiện nhiệm vụ."
    ],
    "build": [
     "Sally Ride discovery house",
     "Nhà khám phá Sally Ride"
    ],
    "quiz": {
     "q": [
      "What happened on Sally Ride’s 1983 mission?",
      "Điều gì xảy ra trong nhiệm vụ năm 1983 của Sally Ride?"
     ],
     "options": [
      [
       "She became the first person on the Moon",
       "Bà là người đầu tiên lên Mặt Trăng"
      ],
      [
       "She became the first American woman in space",
       "Bà là phụ nữ Mỹ đầu tiên vào vũ trụ"
      ],
      [
       "She discovered every planet",
       "Bà phát hiện mọi hành tinh"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "life-ride-0",
      "prompt": [
       "Begin a respectful interview with Sally Ride. Ask the question below or one of your own.",
       "Bắt đầu phỏng vấn tôn trọng Sally Ride. Con hỏi theo mẫu hoặc đặt câu riêng."
      ],
      "model": [
       "What did training and teamwork contribute to your space mission?",
       "Huấn luyện, phối hợp góp gì cho nhiệm vụ vũ trụ của bà?"
      ],
      "reply": [
       "Astronauts train and work with many specialists to prepare and carry out a mission.",
       "Phi hành gia tập luyện, làm cùng nhiều chuyên gia để chuẩn bị, thực hiện nhiệm vụ."
      ]
     },
     {
      "id": "life-ride-1",
      "prompt": [
       "Tell your team one contribution you learned about Sally Ride.",
       "Con kể đội một đóng góp vừa học của Sally Ride."
      ],
      "model": [
       "Astronauts train and work with many specialists to prepare and carry out a mission.",
       "Phi hành gia tập luyện, làm cùng nhiều chuyên gia để chuẩn bị, thực hiện nhiệm vụ."
      ],
      "reply": [
       "Many people contribute to discoveries. Keep asking who helped and what evidence supports a claim.",
       "Nhiều người góp sức cho khám phá. Con tiếp tục hỏi ai giúp và bằng chứng nào ủng hộ nhận định."
      ]
     },
     {
      "id": "life-ride-2",
      "prompt": [
       "Choose a science question you would bring to a future space interview.",
       "Con chọn câu khoa học đem hỏi trong lần phỏng vấn vũ trụ sau."
      ],
      "model": [
       "I would ask how astronauts practise working together before launch. I want to learn about the whole team, not only the flight.",
       "Mình hỏi phi hành gia tập phối hợp trước phóng thế nào. Mình muốn hiểu cả đội, không chỉ chuyến bay."
      ]
     }
    ],
    "person": "ride",
    "born": 1951,
    "role": [
     "Astronaut and science educator",
     "Phi hành gia, người dạy khoa học"
    ],
    "sources": [
     {
      "label": "Sally Ride · biography source",
      "url": "https://www.nasa.gov/learning-resources/for-kids-and-students/who-was-sally-ride/"
     }
    ]
   }
  ],
  "realm": "lives",
  "freeOrder": true
 }
];
