// Authored bilingual stories and sourced biographical lessons.
import { applyBongWorldSettings } from "./bong-world-settings.js?v=bong-world-20261204-r1";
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Rose gate.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Cổng hoa hồng."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Rose gate.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Cổng hoa hồng."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Rose gate.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Cổng hoa hồng."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Castle walls.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Tường lâu đài."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Castle walls.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Tường lâu đài."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Castle walls.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Tường lâu đài."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Moonlight tower.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Tháp ánh trăng."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Moonlight tower.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Tháp ánh trăng."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Moonlight tower.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Tháp ánh trăng."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Royal bedroom.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Phòng ngủ hoàng gia."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Royal bedroom.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Phòng ngủ hoàng gia."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Royal bedroom.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Phòng ngủ hoàng gia."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Castle library.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Thư viện lâu đài."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Castle library.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Thư viện lâu đài."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Castle library.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Thư viện lâu đài."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Warm castle kitchen.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Bếp ấm trong lâu đài."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Warm castle kitchen.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Bếp ấm trong lâu đài."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Warm castle kitchen.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Bếp ấm trong lâu đài."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Lantern garden path.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Lối vườn treo đèn."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Lantern garden path.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Lối vườn treo đèn."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Lantern garden path.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Lối vườn treo đèn."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Glass greenhouse.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Nhà kính."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Glass greenhouse.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Nhà kính."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Glass greenhouse.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Nhà kính."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Rose maze and fountain.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Mê cung hồng và đài phun."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Rose maze and fountain.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Mê cung hồng và đài phun."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Rose maze and fountain.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Mê cung hồng và đài phun."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Grand dining hall.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Phòng ăn lớn."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Grand dining hall.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Phòng ăn lớn."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Grand dining hall.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Phòng ăn lớn."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Golden ballroom.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Phòng khiêu vũ vàng."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Golden ballroom.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Phòng khiêu vũ vàng."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Golden ballroom.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Phòng khiêu vũ vàng."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Starlight terrace.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Sân thượng ánh sao."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Starlight terrace.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Sân thượng ánh sao."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Starlight terrace.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Sân thượng ánh sao."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Dressmaking workshop.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Xưởng may."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Dressmaking workshop.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Xưởng may."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Dressmaking workshop.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Xưởng may."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Moonlit carriage.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Cỗ xe ánh trăng."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Moonlit carriage.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Cỗ xe ánh trăng."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Moonlit carriage.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Cỗ xe ánh trăng."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Dancing pavilion.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Nhà khiêu vũ."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Dancing pavilion.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Nhà khiêu vũ."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Dancing pavilion.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Nhà khiêu vũ."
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
   "Snow White’s City of Lights",
   "Thành phố ánh sáng của Bạch Tuyết"
  ],
  "cast": "Snow White · city friends · Doctor Linh",
  "art": 1,
  "colour": "#bd666b",
  "intro": [
   "Snow White explores a bright city with seven little workshop friends. They visit the flower market, help one another and celebrate together in the plaza.",
   "Bạch Tuyết khám phá thành phố rực rỡ cùng bảy người bạn ở xưởng nhỏ. Các bạn ghé chợ hoa, quan tâm lẫn nhau và cùng vui ở quảng trường."
  ],
  "missions": [
   {
    "id": "snow-cottage",
    "title": [
     "A welcoming home above the workshop",
     "Ngôi nhà ấm áp phía trên xưởng"
    ],
    "npc": "Snow White",
    "story": [
      "The workshop home has seven little chairs and a new guest. Snow White asks before moving things and helps make a cosy place for everyone.",
      "Ngôi nhà phía trên xưởng có bảy chiếc ghế nhỏ và một vị khách mới. Bạch Tuyết xin phép trước khi chuyển đồ và cùng dọn chỗ ấm cúng cho mọi người."
    ],
    "fact": [
     "Asking permission respects another person’s home and belongings.",
     "Xin phép thể hiện tôn trọng nhà và đồ của người khác."
    ],
    "build": [
      "Workshop home above the market",
      "Nhà trên xưởng cạnh khu chợ"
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
       "Ask the workshop friends for permission to add a chair.",
       "Con xin phép các bạn ở xưởng để thêm một chiếc ghế."
      ],
      "model": [
       "May I put another chair beside the table? I would like everyone to have a place.",
       "Mình thêm ghế cạnh bàn được không? Mình muốn ai cũng có chỗ."
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to the flower market.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho khu chợ hoa."
      ]
     },
     {
      "id": "snow-cottage-1",
      "prompt": [
       "Suggest a welcoming job for a new guest in the city home.",
       "Con gợi ý một việc chào đón khách mới ở nhà trong thành phố."
      ],
      "model": [
       "We could show our guest where to put a bag and offer a glass of water.",
       "Mình chỉ chỗ để túi rồi mời khách một cốc nước."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to the flower market.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho khu chợ hoa."
      ]
     },
     {
      "id": "snow-cottage-2",
      "prompt": [
       "Describe how Snow White and her friends share the workshop home.",
       "Con tả Bạch Tuyết và các bạn chia sẻ ngôi nhà cạnh xưởng thế nào."
      ],
      "model": [
       "They ask before moving things and make space for each other. Everyone helps the workshop home feel welcoming.",
       "Họ xin phép trước khi chuyển đồ và nhường chỗ. Ai cũng giúp nhà ấm áp."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our city grow! Our next idea belongs to the market-side home.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thành phố lớn lên nhé! Ý tiếp theo của đội dành cho ngôi nhà cạnh khu chợ."
      ]
     }
    ]
   },
   {
    "id": "snow-orchard",
    "title": [
     "The flower market and a safe snack",
     "Chợ hoa và món ăn an toàn"
    ],
    "npc": "Snow White",
    "story": [
      "At the colorful city market, a fruit seller offers a shiny apple. Snow White and her friends check with a trusted grown-up before tasting any new food.",
      "Ở khu chợ rực rỡ, người bán hàng mời một quả táo bóng. Bạch Tuyết và các bạn hỏi người lớn tin cậy trước khi nếm món ăn mới."
    ],
    "fact": [
     "Some wild berries can make people ill; ask a trusted adult before tasting unfamiliar plants.",
     "Một số quả dại có thể gây bệnh; cần hỏi người lớn tin cậy trước khi nếm cây quả lạ."
    ],
    "build": [
      "Flower market snack stall",
      "Quầy ăn nhẹ ở chợ hoa"
    ],
    "quiz": {
     "q": [
       "What is a sensible choice when a new fruit is unfamiliar?",
       "Gặp loại quả mới chưa biết, con nên chọn cách nào?"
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
       "Explain to a city friend why you ask before trying a new fruit.",
       "Con giải thích với bạn trong phố vì sao cần hỏi trước khi thử quả mới."
      ],
      "model": [
       "I do not know this fruit, so I will not taste it. Let us ask a trusted adult.",
       "Mình không biết quả này nên không nếm. Cùng hỏi người lớn tin cậy nhé."
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to the sunny city plaza.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho quảng trường thành phố."
      ]
     },
     {
      "id": "snow-orchard-1",
      "prompt": [
       "Tell Snow White how a real apple differs from a magic apple in a tale.",
       "Con nói với Bạch Tuyết táo thật khác táo phép trong truyện thế nào."
      ],
      "model": [
       "Real apples grow on trees. A sleeping spell inside an apple belongs to a fairy tale.",
       "Táo thật mọc trên cây. Phép ngủ trong táo thuộc về truyện cổ tích."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to the sunny city plaza.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho quảng trường thành phố."
      ]
     },
     {
      "id": "snow-orchard-2",
      "prompt": [
       "Retell the market lesson using the word because.",
       "Con kể bài học ở khu chợ với từ because."
      ],
      "model": [
       "We asked for help because we did not know the plant. Then we chose fruit that our grown-up knew was safe.",
       "Mình hỏi giúp vì chưa biết cây. Sau đó chọn quả người lớn biết an toàn."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Flower market snack stall.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Vườn táo."
      ]
     }
    ]
   },
   {
    "id": "snow-kindness",
    "title": [
     "The city plaza celebration",
     "Lễ hội ở quảng trường"
    ],
    "npc": "City friends and Doctor Linh",
    "story": [
     "Snow White rests at the neighborhood clinic with her friends nearby. When she feels well, the group celebrates together in the sunny city plaza.",
     "Bạch Tuyết nghỉ ngơi ở phòng khám trong khu phố, bạn bè ở bên. Khi khỏe hơn, cả nhóm cùng vui ở quảng trường thành phố đầy nắng."
    ],
    "fact": [
     "Rest and care help people recover when they are unwell.",
     "Nghỉ ngơi và chăm sóc giúp người không khỏe hồi phục."
    ],
    "build": [
     "Sunny city plaza",
     "Quảng trường thành phố đầy nắng"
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
      "Offer a kind choice to Snow White while she rests at the clinic.",
      "Con gợi ý một cách quan tâm Bạch Tuyết khi cô nghỉ ở phòng khám."
      ],
      "model": [
       "Would you like some quiet time or a gentle story? We can ask a grown-up what you need.",
       "Bạn muốn yên tĩnh hay nghe truyện nhẹ nhàng? Mình hỏi người lớn xem bạn cần gì."
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to the sunny city plaza.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho quảng trường thành phố."
      ]
     },
     {
      "id": "snow-kindness-1",
      "prompt": [
      "Invite Snow White's city friends to celebrate in the plaza.",
      "Con mời các bạn trong thành phố cùng vui ở quảng trường."
      ],
      "model": [
       "Please meet us in the sunny plaza. We can share kind stories and celebrate our friendship.",
       "Mời các bạn gặp nhau ở quảng trường đầy nắng. Mình kể chuyện tử tế và mừng tình bạn nhé."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to the sunny city plaza.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho quảng trường thành phố."
      ]
     },
     {
      "id": "snow-kindness-2",
      "prompt": [
       "Tell the beginning and ending of Snow White’s city adventure.",
       "Con kể mở đầu và kết thúc chuyến khám phá thành phố của Bạch Tuyết."
      ],
      "model": [
       "At first Snow White needed a home. Her friends welcomed her and cared for her. In the end, they celebrated their friendship.",
       "Ban đầu Bạch Tuyết cần chỗ ở. Các bạn đón và chăm cô. Cuối cùng, họ mừng tình bạn."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our city plaza shine!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp quảng trường thêm rực rỡ nhé!"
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Open tower staircase.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Cầu thang tháp mở."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Open tower staircase.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Cầu thang tháp mở."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Open tower staircase.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Cầu thang tháp mở."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Tower art studio.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Xưởng tranh trên tháp."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Tower art studio.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Xưởng tranh trên tháp."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Tower art studio.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Xưởng tranh trên tháp."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Hanging lantern walkway.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Lối đi đèn lồng treo."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Hanging lantern walkway.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Lối đi đèn lồng treo."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Hanging lantern walkway.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Lối đi đèn lồng treo."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Waking flower garden.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Vườn hoa thức giấc."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Waking flower garden.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Vườn hoa thức giấc."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Waking flower garden.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Vườn hoa thức giấc."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Morning clock tower.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Tháp đồng hồ buổi sáng."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Morning clock tower.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Tháp đồng hồ buổi sáng."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Morning clock tower.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Tháp đồng hồ buổi sáng."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Aurora’s welcome pavilion.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Nhà đón khách Aurora."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Aurora’s welcome pavilion.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Nhà đón khách Aurora."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Aurora’s welcome pavilion.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Nhà đón khách Aurora."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Research base camp.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Trại nghiên cứu."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Research base camp.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Trại nghiên cứu."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Research base camp.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Trại nghiên cứu."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Long-neck observation deck.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Đài quan sát cổ dài."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Long-neck observation deck.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Đài quan sát cổ dài."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Long-neck observation deck.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Đài quan sát cổ dài."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Footprint research trail.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Đường nghiên cứu dấu chân."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Footprint research trail.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Đường nghiên cứu dấu chân."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Footprint research trail.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Đường nghiên cứu dấu chân."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Fossil learning lab.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Phòng học hóa thạch."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Fossil learning lab.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Phòng học hóa thạch."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Fossil learning lab.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Phòng học hóa thạch."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Dinosaur discovery museum.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Bảo tàng khám phá khủng long."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Dinosaur discovery museum.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Bảo tàng khám phá khủng long."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Dinosaur discovery museum.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Bảo tàng khám phá khủng long."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Ocean research station.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Trạm nghiên cứu biển."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Ocean research station.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Trạm nghiên cứu biển."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Ocean research station.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Trạm nghiên cứu biển."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Coral viewing room.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Phòng ngắm san hô."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Coral viewing room.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Phòng ngắm san hô."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Coral viewing room.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Phòng ngắm san hô."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Whale observation deck.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Đài quan sát cá voi."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Whale observation deck.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Đài quan sát cá voi."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Whale observation deck.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Đài quan sát cá voi."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Turtle beach care station.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Trạm chăm bãi rùa."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Turtle beach care station.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Trạm chăm bãi rùa."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Turtle beach care station.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Trạm chăm bãi rùa."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Ocean discovery centre.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Trung tâm khám phá biển."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Ocean discovery centre.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Trung tâm khám phá biển."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Ocean discovery centre.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Trung tâm khám phá biển."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Mission launch pad.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Bệ phóng nhiệm vụ."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Mission launch pad.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Bệ phóng nhiệm vụ."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Mission launch pad.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Bệ phóng nhiệm vụ."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Moon living base.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Căn cứ sống trên Mặt Trăng."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Moon living base.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Căn cứ sống trên Mặt Trăng."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Moon living base.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Căn cứ sống trên Mặt Trăng."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Earth observation window.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Cửa sổ quan sát Trái Đất."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Earth observation window.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Cửa sổ quan sát Trái Đất."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Earth observation window.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Cửa sổ quan sát Trái Đất."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Planet telescope dome.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Vòm kính thiên văn."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Planet telescope dome.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Vòm kính thiên văn."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Planet telescope dome.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Vòm kính thiên văn."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Space discovery observatory.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Đài khám phá vũ trụ."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Space discovery observatory.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Đài khám phá vũ trụ."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Space discovery observatory.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Đài khám phá vũ trụ."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Ice Age research shelter.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Chỗ trú nghiên cứu băng hà."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Ice Age research shelter.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Chỗ trú nghiên cứu băng hà."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Ice Age research shelter.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Chỗ trú nghiên cứu băng hà."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Mammoth observation point.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Điểm ngắm voi ma mút."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Mammoth observation point.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Điểm ngắm voi ma mút."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Mammoth observation point.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Điểm ngắm voi ma mút."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Ancient timeline museum.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Bảo tàng dòng thời gian."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Ancient timeline museum.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Bảo tàng dòng thời gian."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Ancient timeline museum.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Bảo tàng dòng thời gian."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Early people learning hut.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Nhà học về người cổ."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Early people learning hut.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Nhà học về người cổ."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Early people learning hut.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Nhà học về người cổ."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Explorers’ story festival.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Ngày hội truyện khám phá."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Explorers’ story festival.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Ngày hội truyện khám phá."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Explorers’ story festival.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Ngày hội truyện khám phá."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Snowflake palace gate.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Cổng cung điện bông tuyết."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Snowflake palace gate.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Cổng cung điện bông tuyết."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Snowflake palace gate.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Cổng cung điện bông tuyết."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Crystal garden bridge.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Cầu vườn pha lê."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Crystal garden bridge.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Cầu vườn pha lê."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Crystal garden bridge.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Cầu vườn pha lê."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Four seasons library.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Thư viện bốn mùa."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Four seasons library.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Thư viện bốn mùa."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Four seasons library.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Thư viện bốn mùa."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Northern lights celebration hall.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Sảnh hội cực quang."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Northern lights celebration hall.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Sảnh hội cực quang."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Northern lights celebration hall.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Sảnh hội cực quang."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Riverside story house.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Nhà kể chuyện bên sông."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Riverside story house.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Nhà kể chuyện bên sông."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Riverside story house.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Nhà kể chuyện bên sông."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to River observation trail.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Lối quan sát sông."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to River observation trail.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Lối quan sát sông."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to River observation trail.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Lối quan sát sông."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Community story garden.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Vườn chuyện cộng đồng."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Community story garden.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Vườn chuyện cộng đồng."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Community story garden.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Vườn chuyện cộng đồng."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Home foundation.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Nền nhà."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Home foundation.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Nền nhà."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Home foundation.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Nền nhà."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Princess bedroom.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Phòng ngủ công chúa."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Princess bedroom.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Phòng ngủ công chúa."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Princess bedroom.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Phòng ngủ công chúa."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Home reading nook.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Góc đọc trong nhà."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Home reading nook.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Góc đọc trong nhà."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Home reading nook.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Góc đọc trong nhà."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Home kitchen.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Bếp của ngôi nhà."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Home kitchen.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Bếp của ngôi nhà."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Home kitchen.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Bếp của ngôi nhà."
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
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Dream home garden.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Vườn nhà mơ ước."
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
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Dream home garden.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Vườn nhà mơ ước."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Dream home garden.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Vườn nhà mơ ước."
      ]
     }
    ]
   }
  ],
  "realm": "fairy"
 },
 {
  "id": "secret-garden",
  "title": [
   "Bông and the Secret Garden",
   "Bông và khu vườn bí mật"
  ],
  "cast": "Bông · Fairy Godmother · Pip the bee · garden friends",
  "art": 0,
  "colour": "#a96bb8",
  "intro": [
   "A silver key leads Bông to a hidden garden. With a kind Fairy Godmother, she follows the path, helps a bee and brings a quiet fountain back to life. Read the story, learn garden words and talk with the characters.",
   "Chiếc chìa khóa bạc dẫn Bông đến khu vườn bí mật. Cùng bà tiên đỡ đầu hiền hậu, Bông theo lối đi, giúp một chú ong và làm đài phun nước yên ắng hoạt động trở lại. Con đọc truyện, học từ về khu vườn và trò chuyện với các nhân vật."
  ],
  "missions": [
   {
    "id": "secret-silver-gate",
    "title": [
     "The silver key and ivy gate",
     "Chìa khóa bạc và cổng thường xuân"
    ],
    "npc": "Fairy Godmother",
    "story": [
     "At sunset, Bông finds a silver key under a blue flower. A kind Fairy Godmother appears beside an old gate covered in ivy and invites Bông to explore.",
     "Lúc hoàng hôn, Bông tìm thấy chìa khóa bạc dưới bông hoa xanh. Bà tiên đỡ đầu hiền hậu xuất hiện bên cánh cổng cũ phủ thường xuân và mời Bông khám phá."
    ],
    "fact": [
     "Ivy is a climbing plant. Its leaves can cover a wall or gate.",
     "Thường xuân là cây leo. Lá cây có thể phủ lên tường hoặc cổng."
    ],
    "build": [
     "Ivy gate",
     "Cổng thường xuân"
    ],
    "quiz": {
     "q": [
      "What does the silver key open?",
      "Chìa khóa bạc mở gì?"
     ],
     "options": [
      [
       "A garden gate",
       "Cổng khu vườn"
      ],
      [
       "A school bus",
       "Xe buýt trường học"
      ],
      [
       "A bowl of soup",
       "Bát súp"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "secret-silver-gate-0",
      "prompt": [
       "Greet the Fairy Godmother and ask to explore.",
       "Con chào bà tiên và xin phép khám phá."
      ],
      "model": [
       "Good evening, Fairy Godmother. May I explore the garden, please?",
       "Cháu chào bà tiên. Cháu khám phá khu vườn được không ạ?"
      ],
      "reply": [
       "Of course, Bông. Here is the silver key. Let us open the gate together.",
       "Được chứ, Bông. Chìa khóa bạc đây. Chúng ta cùng mở cổng nhé."
      ]
     },
     {
      "id": "secret-silver-gate-1",
      "prompt": [
       "Ask what the silver key opens.",
       "Con hỏi chìa khóa bạc mở gì."
      ],
      "model": [
       "What does the silver key open? I would like to see what is behind the gate.",
       "Chìa khóa bạc mở gì ạ? Cháu muốn xem phía sau cánh cổng."
      ],
      "reply": [
       "It opens the ivy gate. The garden is a quiet place, so we will walk gently.",
       "Nó mở cổng thường xuân. Khu vườn yên tĩnh nên chúng ta sẽ đi nhẹ nhàng."
      ]
     },
     {
      "id": "secret-silver-gate-2",
      "prompt": [
       "Tell the fairy what you notice beside the gate.",
       "Con kể bà tiên nghe điều con nhìn thấy cạnh cổng."
      ],
      "model": [
       "I can see ivy leaves and a blue flower. I feel excited to explore the secret garden.",
       "Cháu thấy lá thường xuân và một bông hoa xanh. Cháu rất háo hức khám phá khu vườn bí mật."
      ],
      "reply": [
       "The blue flower marks our first stop. Would you like to follow the path with me?",
       "Bông hoa xanh đánh dấu điểm dừng đầu tiên. Con muốn cùng ta đi theo lối mòn không?"
      ]
     }
    ]
   },
   {
    "id": "secret-petal-path",
    "title": [
     "The path of rose petals",
     "Lối đi hoa hồng"
    ],
    "npc": "Fairy Godmother",
    "story": [
     "Inside the gate, a path curves between roses. Morning dew shines on the petals. Bông follows the garden map and walks around the flower beds.",
     "Sau cánh cổng, con đường uốn quanh những bụi hồng. Sương sớm lấp lánh trên cánh hoa. Bông xem bản đồ rồi đi vòng quanh các luống hoa."
    ],
    "fact": [
     "A path helps visitors walk through a garden without stepping on the flower beds.",
     "Lối đi giúp khách dạo vườn mà không giẫm lên luống hoa."
    ],
    "build": [
     "Rose-petal walkway",
     "Lối đi cánh hồng"
    ],
    "quiz": {
     "q": [
      "Why does Bông stay on the path?",
      "Vì sao Bông đi trên lối mòn?"
     ],
     "options": [
      [
       "To protect the flower beds",
       "Để bảo vệ luống hoa"
      ],
      [
       "To hide the garden map",
       "Để giấu bản đồ vườn"
      ],
      [
       "To step on every rose",
       "Để giẫm lên hoa hồng"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "secret-petal-path-0",
      "prompt": [
       "Ask the fairy how to find the fountain.",
       "Con hỏi bà tiên đường đến đài phun nước."
      ],
      "model": [
       "Which way should I go to find the fountain? I can follow the garden map.",
       "Cháu đi đường nào để đến đài phun nước ạ? Cháu có thể xem bản đồ vườn."
      ],
      "reply": [
       "Follow the golden stones until you see the blue flower, then turn left.",
       "Con đi theo những viên đá vàng đến bông hoa xanh rồi rẽ trái nhé."
      ]
     },
     {
      "id": "secret-petal-path-1",
      "prompt": [
       "Give a simple direction to the rose arch.",
       "Con chỉ đường đơn giản đến vòm hoa hồng."
      ],
      "model": [
       "Walk along the path and turn left at the blue flower. The rose arch is beside the pond.",
       "Đi theo lối mòn rồi rẽ trái ở bông hoa xanh. Vòm hồng ở cạnh hồ."
      ],
      "reply": [
       "You found the rose arch. The path keeps our steps away from the flowers.",
       "Con tìm được vòm hồng rồi. Lối mòn giúp mình không giẫm lên hoa."
      ]
     },
     {
      "id": "secret-petal-path-2",
      "prompt": [
       "Describe the dew on a flower without touching it.",
       "Con tả giọt sương trên hoa mà không chạm vào."
      ],
      "model": [
       "The dew is bright and tiny. I can look closely and keep the flower safe.",
       "Giọt sương nhỏ và sáng lấp lánh. Cháu có thể ngắm gần mà vẫn giữ hoa an toàn."
      ],
      "reply": [
       "That is a lovely description. Dew is a tiny drop of water on a cool surface.",
       "Con tả thật hay. Sương là những giọt nước nhỏ trên bề mặt mát."
      ]
     }
    ]
   },
   {
    "id": "secret-bee-orchard",
    "title": [
     "Pip the bee and the blue flower",
     "Ong Pip và bông hoa xanh"
    ],
    "npc": "Fairy Godmother",
    "story": [
     "A little bee hums above a blue flower. Bông watches quietly while the fairy explains how bees visit flowers to collect nectar.",
     "Một chú ong nhỏ vo ve trên bông hoa xanh. Bông lặng lẽ quan sát khi bà tiên kể ong ghé hoa để lấy mật."
    ],
    "fact": [
     "Bees collect nectar from flowers. As they visit, they can help move pollen between flowers.",
     "Ong lấy mật hoa. Khi ghé thăm, chúng có thể giúp chuyển phấn hoa giữa các bông."
    ],
    "build": [
     "Bee-friendly flower bed",
     "Luống hoa thân thiện với ong"
    ],
    "quiz": {
     "q": [
      "What is Pip looking for in the flower?",
      "Pip đang tìm gì trong hoa?"
     ],
     "options": [
      [
       "Nectar",
       "Mật hoa"
      ],
      [
       "A silver key",
       "Chìa khóa bạc"
      ],
      [
       "A garden map",
       "Bản đồ vườn"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "secret-bee-orchard-0",
      "prompt": [
       "Ask the fairy how Bông can help the bee safely.",
       "Con hỏi bà tiên cách giúp ong an toàn."
      ],
      "model": [
       "How can I help Pip safely? I will watch and give the bee plenty of space.",
       "Cháu có thể giúp Pip an toàn thế nào ạ? Cháu sẽ quan sát và để ong có nhiều khoảng trống."
      ],
      "reply": [
       "You are helping by staying calm and leaving Pip space. We never need to touch a bee.",
       "Con giúp bằng cách bình tĩnh và để Pip có chỗ. Mình không cần chạm vào ong."
      ]
     },
     {
      "id": "secret-bee-orchard-1",
      "prompt": [
       "Describe what the bee is doing.",
       "Con tả chú ong đang làm gì."
      ],
      "model": [
       "Pip is flying around the blue flower. The bee is looking for nectar.",
       "Pip bay quanh bông hoa xanh. Chú ong đang tìm mật hoa."
      ],
      "reply": [
       "Yes, Pip is visiting the flower. Bees gather nectar and can carry pollen to another flower.",
       "Đúng rồi, Pip đang ghé thăm hoa. Ong lấy mật và có thể mang phấn đến bông khác."
      ]
     },
     {
      "id": "secret-bee-orchard-2",
      "prompt": [
       "Suggest a kind place for more bees to visit.",
       "Con gợi ý nơi tử tế để nhiều ong ghé thăm."
      ],
      "model": [
       "We can plant more flowers in a quiet corner. The bees can visit while we look from the path.",
       "Chúng ta có thể trồng thêm hoa ở góc yên tĩnh. Ong ghé thăm, còn mình ngắm từ lối đi."
      ],
      "reply": [
       "A quiet flower bed is a thoughtful idea. We can choose plants that bloom in different seasons.",
       "Luống hoa yên tĩnh là ý hay. Ta có thể chọn cây nở hoa vào các mùa khác nhau."
      ]
     }
    ]
   },
   {
    "id": "secret-moon-fountain",
    "title": [
     "The moon garden fountain",
     "Đài phun nước vườn trăng"
    ],
    "npc": "Fairy Godmother",
    "story": [
     "The old fountain is dry and the garden looks sleepy. Bông and the fairy clear fallen leaves from the little water channel. At moonrise, the flowers open and the fountain trickles again.",
     "Đài phun nước cũ đã khô, khu vườn trông buồn ngủ. Bông và bà tiên dọn lá rụng khỏi rãnh nước nhỏ. Khi trăng lên, hoa nở và đài phun nước róc rách trở lại."
    ],
    "fact": [
     "Plants need suitable water and light to grow. Some flowers open at night, but not every flower does.",
     "Cây cần lượng nước và ánh sáng phù hợp để lớn lên. Một số hoa nở ban đêm, nhưng không phải hoa nào cũng vậy."
    ],
    "build": [
     "Moonflower fountain",
     "Đài phun nước hoa trăng"
    ],
    "quiz": {
     "q": [
      "What helps the garden plants grow?",
      "Điều gì giúp cây trong vườn lớn lên?"
     ],
     "options": [
      [
       "Suitable water and light",
       "Nước và ánh sáng phù hợp"
      ],
      [
       "A pile of dry leaves",
       "Một đống lá khô"
      ],
      [
       "A closed garden gate",
       "Cánh cổng đóng kín"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "secret-moon-fountain-0",
      "prompt": [
       "Tell the fairy what the dry fountain needs.",
       "Con nói bà tiên đài phun nước khô cần gì."
      ],
      "model": [
       "The little water channel is blocked by leaves. We can clear them gently and ask an adult to check the fountain.",
       "Rãnh nước nhỏ bị lá chắn. Ta có thể nhẹ nhàng dọn lá rồi nhờ người lớn kiểm tra đài phun nước."
      ],
      "reply": [
       "Good noticing, Bông. Let us ask the gardener to check the water safely.",
       "Con quan sát giỏi lắm. Chúng ta nhờ người làm vườn kiểm tra nước an toàn nhé."
      ]
     },
     {
      "id": "secret-moon-fountain-1",
      "prompt": [
       "Explain how your team can share the garden work.",
       "Con giải thích đội mình chia việc chăm vườn thế nào."
      ],
      "model": [
       "I can collect fallen leaves, and you can check the water channel. We can work together and stay away from the thorns.",
       "Cháu gom lá rụng, còn bà kiểm tra rãnh nước. Ta cùng làm và tránh xa gai."
      ],
      "reply": [
       "You have a helpful plan. We can share the work and keep our hands away from the thorns.",
       "Con có kế hoạch hữu ích. Ta cùng chia việc và tránh chạm vào gai."
      ]
     },
     {
      "id": "secret-moon-fountain-2",
      "prompt": [
       "Retell how the secret garden wakes up.",
       "Con kể lại khu vườn bí mật thức dậy thế nào."
      ],
      "model": [
       "We followed the path, watched a bee and cleared the leaves. Then the fountain flowed and the flowers opened in the moonlight.",
       "Chúng cháu đi theo lối mòn, ngắm ong rồi dọn lá. Sau đó đài phun nước chảy và hoa nở dưới ánh trăng."
      ],
      "reply": [
       "The garden woke because everyone cared for it. I will keep a lantern lit for your next visit.",
       "Khu vườn thức dậy vì mọi người cùng chăm sóc. Ta sẽ thắp đèn chờ con quay lại."
      ]
     }
    ]
   }
  ],
  "realm": "fairy",
  "freeOrder": false
 },
 {
  "id": "goldilocks-garden",
  "title": [
   "Goldilocks and the Three Bears: Garden Quest",
   "Goldilocks và ba chú gấu: Nhiệm vụ khu vườn"
  ],
  "cast": "Bông · Goldilocks · Baby Bear · Mother Bear · Father Bear · Fairy Godmother",
  "art": 0,
  "colour": "#F1B940",
  "intro": [
   "Bông steps through a moonlit story door and meets Goldilocks and the three bears. Together they explore a woodland cottage, compare bowls of porridge and build a garden where every friend can help.",
   "Bông bước qua cánh cửa truyện dưới trăng và gặp Goldilocks cùng ba chú gấu. Các bạn cùng khám phá ngôi nhà trong rừng, so sánh bát cháo và làm khu vườn nơi ai cũng có thể góp sức."
  ],
  "missions": [
   {
    "id": "gold-map",
    "title": [
     "The golden story map",
     "Bản đồ truyện màu vàng"
    ],
    "npc": "Goldilocks",
    "story": [
     "A golden door opens beside the secret garden. Bông meets Goldilocks, who is looking for a map to the bear family’s woodland cottage.",
     "Cánh cửa vàng mở cạnh khu vườn bí mật. Bông gặp Goldilocks, bạn đang tìm bản đồ đến ngôi nhà trong rừng của gia đình gấu."
    ],
    "fact": [
     "A map helps explorers find places and plan a safe route.",
     "Bản đồ giúp nhà thám hiểm tìm địa điểm và lên lối đi an toàn."
    ],
    "build": [
     "Golden story gate",
     "Cổng truyện vàng"
    ],
    "quiz": {
     "q": [
      "What is Goldilocks looking for?",
      "Goldilocks đang tìm gì?"
     ],
     "options": [
      [
       "A map to the cottage",
       "Bản đồ đến ngôi nhà"
      ],
      [
       "A spaceship",
       "Tàu vũ trụ"
      ],
      [
       "A glass slipper",
       "Giày thủy tinh"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "gold-map-0",
      "prompt": [
       "Greet Goldilocks and offer to help.",
       "Con chào Goldilocks và đề nghị giúp."
      ],
      "model": [
       "Hello, Goldilocks. I can help you look for the map.",
       "Chào Goldilocks. Mình có thể giúp bạn tìm bản đồ."
      ]
     },
     {
      "id": "gold-map-1",
      "prompt": [
       "Ask where the cottage is.",
       "Con hỏi ngôi nhà ở đâu."
      ],
      "model": [
       "Where is the bear family’s cottage? Can you show me on the map?",
       "Nhà của gia đình gấu ở đâu? Bạn chỉ mình trên bản đồ nhé?"
      ]
     },
     {
      "id": "gold-map-2",
      "prompt": [
       "Tell the team how to explore safely.",
       "Con nói với đội cách khám phá an toàn."
      ],
      "model": [
       "Let us stay together and follow the path. We can ask the bears before we go inside.",
       "Mình đi cùng nhau và theo lối mòn nhé. Mình có thể hỏi gia đình gấu trước khi vào nhà."
      ]
     }
    ]
   },
   {
    "id": "gold-woodland-path",
    "title": [
     "The woodland path",
     "Lối mòn trong rừng"
    ],
    "npc": "Fairy Godmother",
    "story": [
     "Bông, Goldilocks and the Fairy Godmother follow the map through the woods. They find three tall trees, a little bridge and a sign for the bear cottage.",
     "Bông, Goldilocks và bà tiên đỡ đầu theo bản đồ xuyên khu rừng. Các bạn thấy ba cây cao, cây cầu nhỏ và tấm biển chỉ nhà gấu."
    ],
    "fact": [
     "Woods are land with many trees. A path helps visitors walk without stepping on plants.",
     "Khu rừng có nhiều cây. Lối mòn giúp khách đi mà không giẫm lên cây cỏ."
    ],
    "build": [
     "Woodland bridge",
     "Cầu trong rừng"
    ],
    "quiz": {
     "q": [
      "What helps the friends follow the map?",
      "Điều gì giúp các bạn đi theo bản đồ?"
     ],
     "options": [
      [
       "A marked path",
       "Lối mòn có đánh dấu"
      ],
      [
       "A toy boat",
       "Thuyền đồ chơi"
      ],
      [
       "A dark room",
       "Căn phòng tối"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "gold-woodland-path-0",
      "prompt": [
       "Describe one thing you can see in the woods.",
       "Con tả một thứ con thấy trong rừng."
      ],
      "model": [
       "I can see three tall trees beside the path. The little bridge is near the cottage.",
       "Mình thấy ba cây cao cạnh lối đi. Cây cầu nhỏ ở gần ngôi nhà."
      ]
     },
     {
      "id": "gold-woodland-path-1",
      "prompt": [
       "Give Goldilocks a direction to the cottage.",
       "Con chỉ Goldilocks đường đến ngôi nhà."
      ],
      "model": [
       "Follow the path to the little bridge, then turn right at the sign.",
       "Đi theo lối mòn đến cây cầu nhỏ rồi rẽ phải ở tấm biển."
      ]
     },
     {
      "id": "gold-woodland-path-2",
      "prompt": [
       "Ask the Fairy Godmother to check the route.",
       "Con nhờ bà tiên kiểm tra lối đi."
      ],
      "model": [
       "Could you check the map with us, please? I want our whole team to stay together.",
       "Bà xem bản đồ cùng chúng cháu nhé? Cháu muốn cả đội đi cùng nhau."
      ]
     }
    ]
   },
   {
    "id": "gold-three-bowls",
    "title": [
     "Three bowls of porridge",
     "Ba bát cháo"
    ],
    "npc": "Mother Bear",
    "story": [
     "The bear family welcomes the explorers to its garden table. Three bowls of porridge are cooling: one is hot, one is warm and one is cool.",
     "Gia đình gấu chào đón các nhà thám hiểm đến bàn ngoài vườn. Ba bát cháo đang nguội dần: một bát nóng, một bát ấm và một bát mát."
    ],
    "fact": [
     "Porridge is a soft hot breakfast made with oats or another grain and liquid.",
     "Cháo là món ăn sáng nóng, mềm, nấu từ yến mạch hoặc ngũ cốc với chất lỏng."
    ],
    "build": [
     "Three-bowl picnic table",
     "Bàn dã ngoại ba bát"
    ],
    "quiz": {
     "q": [
      "Which bowl is warm?",
      "Bát nào ấm?"
     ],
     "options": [
      [
       "The bowl in the middle",
       "Bát ở giữa"
      ],
      [
       "The biggest tree",
       "Cây to nhất"
      ],
      [
       "The blue map",
       "Bản đồ xanh"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "gold-three-bowls-0",
      "prompt": [
       "Ask Mother Bear about the porridge.",
       "Con hỏi mẹ gấu về món cháo."
      ],
      "model": [
       "What is in the three bowls, Mother Bear? They smell delicious.",
       "Trong ba bát có món gì vậy mẹ gấu? Thơm quá ạ."
      ]
     },
     {
      "id": "gold-three-bowls-1",
      "prompt": [
       "Compare the warm bowl with the cool bowl.",
       "Con so sánh bát ấm và bát mát."
      ],
      "model": [
       "This porridge is warm. That porridge is cool. I will ask before I taste it.",
       "Bát cháo này ấm. Bát kia mát. Mình sẽ hỏi trước khi nếm."
      ]
     },
     {
      "id": "gold-three-bowls-2",
      "prompt": [
       "Choose a polite way to ask for a small taste.",
       "Con xin nếm thử một chút thật lịch sự."
      ],
      "model": [
       "May I try a little porridge, please? I will wait until it is cool enough.",
       "Cháu xin nếm một ít cháo được không ạ? Cháu sẽ chờ đến khi đủ nguội."
      ]
     }
    ]
   },
   {
    "id": "gold-shared-garden",
    "title": [
     "A garden for every friend",
     "Khu vườn cho mọi người"
    ],
    "npc": "Baby Bear",
    "story": [
     "The friends find an empty patch beside the cottage. They plant flower seeds, place a little bench on the path and share the jobs. Baby Bear waters the first seed.",
     "Các bạn tìm một khoảng đất trống cạnh ngôi nhà. Họ gieo hạt hoa, đặt chiếc ghế nhỏ bên lối đi và chia nhau công việc. Gấu con tưới hạt đầu tiên."
    ],
    "fact": [
     "Seeds need suitable soil, water and time. Friends can share garden jobs and care for plants gently.",
     "Hạt giống cần đất phù hợp, nước và thời gian. Bạn bè có thể chia việc làm vườn và nhẹ nhàng chăm cây."
    ],
    "build": [
     "Three Bears’ shared garden",
     "Khu vườn chung của gia đình gấu"
    ],
    "quiz": {
     "q": [
      "What do the friends plant?",
      "Các bạn trồng gì?"
     ],
     "options": [
      [
       "Flower seeds",
       "Hạt hoa"
      ],
      [
       "A silver key",
       "Chìa khóa bạc"
      ],
      [
       "A toy train",
       "Tàu đồ chơi"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "gold-shared-garden-0",
      "prompt": [
       "Tell Baby Bear which garden job you can do.",
       "Con nói với gấu con mình làm việc vườn nào."
      ],
      "model": [
       "I can water the flower seeds. Then I can help put the tools away.",
       "Mình có thể tưới hạt hoa. Sau đó mình giúp cất dụng cụ."
      ]
     },
     {
      "id": "gold-shared-garden-1",
      "prompt": [
       "Invite the bears to share the garden jobs.",
       "Con mời gia đình gấu chia việc trong vườn."
      ],
      "model": [
       "Let us share the jobs. One friend can water, and another can make a clear path.",
       "Mình cùng chia việc nhé. Một bạn tưới cây, bạn khác dọn lối đi."
      ]
     },
     {
      "id": "gold-shared-garden-2",
      "prompt": [
       "Retell the adventure in two short sentences.",
       "Con kể lại chuyến phiêu lưu bằng hai câu ngắn."
      ],
      "model": [
       "Bông and Goldilocks followed a map to the cottage. They shared porridge and planted a garden with the bears.",
       "Bông và Goldilocks theo bản đồ đến nhà gấu. Họ cùng ăn cháo và trồng vườn với gia đình gấu."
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
     "Marie Curie was born in Warsaw and studied in Paris. Her research with Pierre Curie helped identify polonium and radium. She received Nobel Prizes in physics in 1903 and chemistry in 1911.\n\nHer discoveries needed patient laboratory work, not a single lucky guess. Scientists kept notes and compared results. Marie worked with other researchers, and her story invites us to ask how people know something. A good learner can say, “I do not know yet,” and then choose one small question to explore. We can learn curiosity from this work without trying experiments with radioactive materials.",
     "Marie Curie sinh ở Warsaw và học ở Paris. Nghiên cứu cùng Pierre Curie giúp xác định polonium, radium. Bà nhận Nobel Vật lý năm 1903 và Hóa học năm 1911.\n\nCác khám phá cần công việc phòng thí nghiệm kiên trì, không phải một lần đoán may. Nhà khoa học ghi chép và so sánh kết quả. Marie làm cùng các nhà nghiên cứu khác. Câu chuyện mời chúng mình hỏi con người biết một điều bằng cách nào. Người ham học có thể nói “Mình chưa biết” rồi chọn câu hỏi nhỏ để tìm hiểu. Con học tinh thần tò mò, không thử nghiệm với chất phóng xạ."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Curiosity",
      "Tính tò mò ham học"
     ],
     "meaning": [
      "Curiosity means asking questions and looking carefully for answers.",
      "Ham học là đặt câu hỏi và tìm lời giải một cách cẩn thận."
     ],
     "example": [
      "If a seed does not grow, ask what it needs. Keep notes instead of guessing.",
      "Nếu hạt chưa mọc, con hỏi nó cần gì và ghi lại, thay vì đoán."
     ]
    },
    "reading": [
     {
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
      "correct": 0,
      "why": [
       "Their work investigated radioactivity and helped identify polonium and radium.",
       "Công trình của họ nghiên cứu phóng xạ và giúp xác định polonium, radium."
      ]
     },
     {
      "q": [
       "What does curiosity mean here?",
       "Ham học ở đây nghĩa là gì?"
      ],
      "options": [
       [
        "Pretending to know everything",
        "Giả vờ biết hết"
       ],
       [
        "Asking and checking carefully",
        "Hỏi và kiểm tra cẩn thận"
       ],
       [
        "Never asking for help",
        "Không bao giờ nhờ giúp"
       ]
      ],
      "correct": 1,
      "why": [
       "Curiosity means asking questions and looking carefully for answers.",
       "Ham học là đặt câu hỏi và tìm lời giải một cách cẩn thận."
      ]
     },
     {
      "q": [
       "After reading about Marie Curie, which action could Bông try to practise curiosity?",
       "Sau khi đọc về Marie Curie, Bông thử việc nào để tập tính tò mò ham học?"
      ],
      "options": [
       [
        "If a seed does not grow, ask what it needs. Keep notes instead of guessing.",
        "Nếu hạt chưa mọc, con hỏi nó cần gì và ghi lại, thay vì đoán."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ]
      ],
      "correct": 0,
      "why": [
       "Curiosity means asking questions and looking carefully for answers. If a seed does not grow, ask what it needs. Keep notes instead of guessing.",
       "Ham học là đặt câu hỏi và tìm lời giải một cách cẩn thận. Nếu hạt chưa mọc, con hỏi nó cần gì và ghi lại, thay vì đoán."
      ]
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
     "Thomas Edison grew up in the United States and built a research laboratory. He and his team developed the phonograph and practical electric-light technology. Many people contributed to the history of lighting.\n\nAn invention often changes through many versions. In a laboratory, workers can compare materials and write down what each test shows. A result that fails is information, not proof that a learner is bad. Edison was one contributor in a much longer history of invention. Remembering his colleagues helps us see that useful work can combine different skills and many small improvements.",
     "Thomas Edison lớn lên ở Mỹ và xây phòng nghiên cứu. Ông cùng đội phát triển máy ghi âm và công nghệ đèn điện thực dụng. Nhiều người góp sức trong lịch sử chiếu sáng.\n\nPhát minh thường trải qua nhiều phiên bản. Trong phòng thí nghiệm, cộng sự so vật liệu và ghi điều mỗi lần thử cho thấy. Kết quả chưa thành công là thông tin, không chứng tỏ người học kém. Edison góp phần trong lịch sử phát minh lâu dài. Nhớ tới đồng nghiệp giúp mình thấy công việc có ích kết hợp nhiều kỹ năng và cải tiến nhỏ."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Perseverance",
      "Sự kiên trì"
     ],
     "meaning": [
      "Perseverance means trying again with a thoughtful change, and resting when needed.",
      "Kiên trì là thử lại với thay đổi có suy nghĩ, và nghỉ khi cần."
     ],
     "example": [
      "If a paper bridge falls, change one fold and test again with an adult.",
      "Nếu cầu giấy đổ, con đổi một nếp gấp rồi thử lại cùng người lớn."
     ]
    },
    "reading": [
     {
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
      "correct": 1,
      "why": [
       "They tested materials, recorded results and improved designs together.",
       "Họ thử vật liệu, ghi kết quả và cùng cải tiến thiết kế."
      ]
     },
     {
      "q": [
       "What is a useful response to a test that fails?",
       "Làm gì có ích khi thử chưa thành công?"
      ],
      "options": [
       [
        "Hide the result",
        "Giấu kết quả"
       ],
       [
        "Blame a teammate",
        "Đổ lỗi cho bạn"
       ],
       [
        "Record it and change one thing",
        "Ghi lại rồi đổi một điều"
       ]
      ],
      "correct": 2,
      "why": [
       "Perseverance means trying again with a thoughtful change, and resting when needed.",
       "Kiên trì là thử lại với thay đổi có suy nghĩ, và nghỉ khi cần."
      ]
     },
     {
      "q": [
       "After reading about Thomas Edison, which action could Bông try to practise perseverance?",
       "Sau khi đọc về Thomas Edison, Bông thử việc nào để tập sự kiên trì?"
      ],
      "options": [
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "If a paper bridge falls, change one fold and test again with an adult.",
        "Nếu cầu giấy đổ, con đổi một nếp gấp rồi thử lại cùng người lớn."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ]
      ],
      "correct": 1,
      "why": [
       "Perseverance means trying again with a thoughtful change, and resting when needed. If a paper bridge falls, change one fold and test again with an adult.",
       "Kiên trì là thử lại với thay đổi có suy nghĩ, và nghỉ khi cần. Nếu cầu giấy đổ, con đổi một nếp gấp rồi thử lại cùng người lớn."
      ]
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
     "Elon Musk was born in South Africa. He helped create SpaceX and joined Tesla’s board in 2004. Engineers and many other workers contribute to the vehicles and rockets associated with these companies.\n\nA rocket needs far more than a drawing or an exciting promise. Many specialists calculate, build, test and check safety. New technology can bring benefits and also raise questions about resources, people and the environment. A famous person can make mistakes. We can study a project, recognise its team and ask for reliable evidence without agreeing with every choice its leader makes.",
     "Elon Musk sinh ở Nam Phi. Ông giúp tạo SpaceX và tham gia hội đồng Tesla năm 2004. Kỹ sư cùng nhiều lao động góp sức làm xe, tên lửa của các công ty này.\n\nTên lửa cần nhiều hơn bản vẽ hay lời hứa hấp dẫn. Nhiều chuyên gia tính toán, chế tạo, thử và kiểm tra an toàn. Công nghệ mới có ích nhưng cũng đặt câu hỏi về tài nguyên, con người, môi trường. Người nổi tiếng có thể sai. Mình tìm hiểu dự án, ghi nhận cả đội và hỏi bằng chứng đáng tin mà không cần đồng ý mọi lựa chọn của lãnh đạo."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Critical thinking",
      "Tư duy phản biện"
     ],
     "meaning": [
      "Critical thinking means asking for evidence, even when an idea sounds exciting.",
      "Phản biện là hỏi bằng chứng, kể cả khi ý tưởng nghe hấp dẫn."
     ],
     "example": [
      "Before believing an amazing robot video, ask who tested it and how.",
      "Trước khi tin video rô-bốt kỳ diệu, con hỏi ai đã kiểm tra và kiểm tra thế nào."
     ]
    },
    "reading": [
     {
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
      "correct": 2,
      "why": [
       "Engineers, technicians and many other specialists work together and test designs.",
       "Kỹ sư, kỹ thuật viên và nhiều chuyên gia phối hợp, thử thiết kế."
      ]
     },
     {
      "q": [
       "How should we judge an exciting technology claim?",
       "Đánh giá lời giới thiệu công nghệ hấp dẫn thế nào?"
      ],
      "options": [
       [
        "Ask for reliable tests and evidence",
        "Hỏi thử nghiệm và bằng chứng đáng tin"
       ],
       [
        "Believe it because a famous person said it",
        "Tin vì người nổi tiếng nói"
       ],
       [
        "Ignore everyone who asks questions",
        "Bỏ qua người đặt câu hỏi"
       ]
      ],
      "correct": 0,
      "why": [
       "Critical thinking means asking for evidence, even when an idea sounds exciting.",
       "Phản biện là hỏi bằng chứng, kể cả khi ý tưởng nghe hấp dẫn."
      ]
     },
     {
      "q": [
       "After reading about Elon Musk, which action could Bông try to practise critical thinking?",
       "Sau khi đọc về Elon Musk, Bông thử việc nào để tập tư duy phản biện?"
      ],
      "options": [
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "Before believing an amazing robot video, ask who tested it and how.",
        "Trước khi tin video rô-bốt kỳ diệu, con hỏi ai đã kiểm tra và kiểm tra thế nào."
       ]
      ],
      "correct": 2,
      "why": [
       "Critical thinking means asking for evidence, even when an idea sounds exciting. Before believing an amazing robot video, ask who tested it and how.",
       "Phản biện là hỏi bằng chứng, kể cả khi ý tưởng nghe hấp dẫn. Trước khi tin video rô-bốt kỳ diệu, con hỏi ai đã kiểm tra và kiểm tra thế nào."
      ]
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
     "Steve Jobs grew up in California. In 1976 he co-founded Apple with Steve Wozniak and Ronald Wayne. Designers, engineers and other colleagues helped create the company’s products.\n\nA product can be clever and still be difficult to use. People who design tools need to notice what users can see, reach and understand. Jobs brought product ideas to teams with many different skills. His story gives us a question to practise: does this design help the person using it? Listening to feedback can be more useful than deciding that our first idea must be perfect.",
     "Steve Jobs lớn lên ở California. Năm 1976 ông cùng Steve Wozniak, Ronald Wayne lập Apple. Nhà thiết kế, kỹ sư và đồng nghiệp khác cùng làm sản phẩm.\n\nSản phẩm có thể thông minh nhưng khó dùng. Người thiết kế cần để ý người dùng nhìn, chạm và hiểu được gì. Jobs mang ý tưởng sản phẩm tới đội có nhiều kỹ năng. Câu chuyện cho mình câu hỏi để tập: thiết kế này giúp người dùng chưa? Nghe phản hồi có ích hơn quyết rằng ý tưởng đầu đã hoàn hảo."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Empathy",
      "Sự thấu cảm"
     ],
     "meaning": [
      "Empathy means listening to another person’s experience and needs.",
      "Thấu cảm là lắng nghe trải nghiệm và nhu cầu của người khác."
     ],
     "example": [
      "Ask a friend whether your game buttons are easy to find, then listen.",
      "Con hỏi bạn nút trò chơi có dễ tìm không, rồi lắng nghe."
     ]
    },
    "reading": [
     {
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
      "correct": 0,
      "why": [
       "The team brought together engineering, product ideas and business work.",
       "Cả đội kết hợp kỹ thuật, ý tưởng sản phẩm và công việc kinh doanh."
      ]
     },
     {
      "q": [
       "Which action shows empathy in design?",
       "Hành động nào thể hiện thấu cảm khi thiết kế?"
      ],
      "options": [
       [
        "Ignore a confused user",
        "Bỏ qua người dùng đang khó hiểu"
       ],
       [
        "Ask a user to try it and listen",
        "Nhờ dùng thử rồi lắng nghe"
       ],
       [
        "Make every button smaller",
        "Thu nhỏ mọi nút"
       ]
      ],
      "correct": 1,
      "why": [
       "Empathy means listening to another person’s experience and needs.",
       "Thấu cảm là lắng nghe trải nghiệm và nhu cầu của người khác."
      ]
     },
     {
      "q": [
       "After reading about Steve Jobs, which action could Bông try to practise empathy?",
       "Sau khi đọc về Steve Jobs, Bông thử việc nào để tập sự thấu cảm?"
      ],
      "options": [
       [
        "Ask a friend whether your game buttons are easy to find, then listen.",
        "Con hỏi bạn nút trò chơi có dễ tìm không, rồi lắng nghe."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ]
      ],
      "correct": 0,
      "why": [
       "Empathy means listening to another person’s experience and needs. Ask a friend whether your game buttons are easy to find, then listen.",
       "Thấu cảm là lắng nghe trải nghiệm và nhu cầu của người khác. Con hỏi bạn nút trò chơi có dễ tìm không, rồi lắng nghe."
      ]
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
     "Bill Gates became interested in programming as a student. He and Paul Allen founded Microsoft in 1975. Their early work included software for the Altair computer.\n\nSoftware tells a computer how to carry out tasks. Early personal computers needed programs that people could use. Gates and Allen combined interests and skills in their work together. Programs also need checking: a small error can change a result. When we create a story quiz with a friend, we can divide the jobs, test the questions and thank the people who helped.",
     "Bill Gates thích lập trình khi còn đi học. Ông và Paul Allen lập Microsoft năm 1975. Công việc đầu tiên có phần mềm cho máy tính Altair.\n\nPhần mềm chỉ máy tính cách thực hiện công việc. Máy tính cá nhân thời đầu cần chương trình để con người sử dụng. Gates và Allen kết hợp sở thích, kỹ năng khi làm cùng. Chương trình cần kiểm tra vì lỗi nhỏ có thể đổi kết quả. Làm câu đố truyện với bạn, mình chia việc, thử câu hỏi và cảm ơn người giúp."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Collaboration",
      "Sự hợp tác"
     ],
     "meaning": [
      "Collaboration means sharing work, listening and recognising everyone’s contribution.",
      "Hợp tác là chia việc, lắng nghe và ghi nhận đóng góp của mọi người."
     ],
     "example": [
      "One friend writes quiz questions while another checks the instructions.",
      "Một bạn viết câu đố, bạn khác kiểm tra hướng dẫn."
     ]
    },
    "reading": [
     {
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
      "correct": 1,
      "why": [
       "Their early collaboration included Altair BASIC software for a personal computer.",
       "Họ hợp tác sớm với phần mềm Altair BASIC cho máy tính cá nhân."
      ]
     },
     {
      "q": [
       "What is a helpful way to make a quiz together?",
       "Cách nào giúp cùng làm câu đố?"
      ],
      "options": [
       [
        "Let nobody else speak",
        "Không cho ai nói"
       ],
       [
        "Take all the credit",
        "Nhận hết công"
       ],
       [
        "Share jobs and check each other’s work",
        "Chia việc và kiểm tra cùng nhau"
       ]
      ],
      "correct": 2,
      "why": [
       "Collaboration means sharing work, listening and recognising everyone’s contribution.",
       "Hợp tác là chia việc, lắng nghe và ghi nhận đóng góp của mọi người."
      ]
     },
     {
      "q": [
       "After reading about Bill Gates, which action could Bông try to practise collaboration?",
       "Sau khi đọc về Bill Gates, Bông thử việc nào để tập sự hợp tác?"
      ],
      "options": [
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "One friend writes quiz questions while another checks the instructions.",
        "Một bạn viết câu đố, bạn khác kiểm tra hướng dẫn."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ]
      ],
      "correct": 1,
      "why": [
       "Collaboration means sharing work, listening and recognising everyone’s contribution. One friend writes quiz questions while another checks the instructions.",
       "Hợp tác là chia việc, lắng nghe và ghi nhận đóng góp của mọi người. Một bạn viết câu đố, bạn khác kiểm tra hướng dẫn."
      ]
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
     "Albert Einstein asked questions about light, time and motion. He developed theories of relativity. His 1921 Nobel Prize particularly recognised his explanation of the photoelectric effect.\n\nBig science questions can begin with something familiar, such as light. An explanation must fit evidence, and other researchers can check and challenge it. Einstein’s work reminds us that a useful question may take time to understand. It is fine to start with a small observation. Drawing a picture or comparing two observations can help us explain our question clearly to someone else.",
     "Albert Einstein hỏi về ánh sáng, thời gian, chuyển động. Ông phát triển thuyết tương đối. Nobel năm 1921 đặc biệt ghi nhận giải thích hiệu ứng quang điện.\n\nCâu hỏi khoa học lớn có thể bắt đầu từ điều quen như ánh sáng. Giải thích phải hợp bằng chứng; người khác được kiểm tra và phản biện. Công trình Einstein nhắc rằng hiểu câu hỏi có ích có thể cần thời gian. Mình bắt đầu bằng quan sát nhỏ cũng được. Vẽ tranh hay so hai quan sát giúp giải thích câu hỏi rõ với người khác."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Wonder",
      "Óc khám phá"
     ],
     "meaning": [
      "Wonder means noticing ordinary things and asking why they happen.",
      "Óc khám phá là để ý điều bình thường rồi hỏi vì sao nó xảy ra."
     ],
     "example": [
      "Watch how a shadow moves during the day and write one question.",
      "Con xem bóng đổi trong ngày và viết một câu hỏi."
     ]
    },
    "reading": [
     {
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
      "correct": 2,
      "why": [
       "Light raised important questions that helped shape Einstein’s physics research.",
       "Ánh sáng đặt ra câu hỏi quan trọng, góp phần định hình nghiên cứu vật lý của Einstein."
      ]
     },
     {
      "q": [
       "Which everyday observation could start an investigation?",
       "Quan sát hằng ngày nào có thể mở đầu tìm hiểu?"
      ],
      "options": [
       [
        "A shadow changes during the day",
        "Bóng thay đổi trong ngày"
       ],
       [
        "A guess that cannot be checked",
        "Đoán không thể kiểm tra"
       ],
       [
        "A rule that forbids questions",
        "Luật cấm đặt câu hỏi"
       ]
      ],
      "correct": 0,
      "why": [
       "Wonder means noticing ordinary things and asking why they happen.",
       "Óc khám phá là để ý điều bình thường rồi hỏi vì sao nó xảy ra."
      ]
     },
     {
      "q": [
       "After reading about Albert Einstein, which action could Bông try to practise wonder?",
       "Sau khi đọc về Albert Einstein, Bông thử việc nào để tập óc khám phá?"
      ],
      "options": [
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "Watch how a shadow moves during the day and write one question.",
        "Con xem bóng đổi trong ngày và viết một câu hỏi."
       ]
      ],
      "correct": 2,
      "why": [
       "Wonder means noticing ordinary things and asking why they happen. Watch how a shadow moves during the day and write one question.",
       "Óc khám phá là để ý điều bình thường rồi hỏi vì sao nó xảy ra. Con xem bóng đổi trong ngày và viết một câu hỏi."
      ]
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
     "Isaac Newton studied mathematics, light and motion in England. His 1687 book explained laws of motion and universal gravitation. An idea becomes useful science through reasoning and evidence, not one surprising story alone.\n\nWe remember many stories about famous scientists, but a memorable story is not the same as evidence. Newton used mathematics to connect ideas about movement on Earth with movement in the sky. His work developed within a community of thinkers. As learners, we can separate what a source actually says from a guess we added. Asking “How do we know?” is a useful habit.",
     "Isaac Newton nghiên cứu toán, ánh sáng, chuyển động ở Anh. Sách năm 1687 giải thích các định luật chuyển động và hấp dẫn. Ý tưởng thành khoa học nhờ lập luận, bằng chứng, không chỉ một truyện bất ngờ.\n\nMình nhớ nhiều giai thoại nhà khoa học, nhưng truyện dễ nhớ không giống bằng chứng. Newton dùng toán nối chuyển động trên đất và trên trời. Công trình phát triển trong cộng đồng người suy nghĩ. Khi học, mình tách điều nguồn thật sự nói khỏi phần mình đoán thêm. Hỏi “Mình biết bằng cách nào?” là thói quen có ích."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Careful reasoning",
      "Suy luận cẩn thận"
     ],
     "meaning": [
      "Careful reasoning means connecting an idea to observations and explaining the steps.",
      "Suy luận cẩn thận là nối ý tưởng với quan sát và giải thích từng bước."
     ],
     "example": [
      "Explain what you saw before saying why a rolling ball stopped.",
      "Con nói điều đã thấy trước khi giải thích vì sao bóng lăn dừng lại."
     ]
    },
    "reading": [
     {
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
      "correct": 0,
      "why": [
       "Newton developed mathematical explanations connecting motion on Earth and in the sky.",
       "Newton phát triển giải thích toán học nối chuyển động trên đất và trên trời."
      ]
     },
     {
      "q": [
       "Why is a famous anecdote not enough to prove an idea?",
       "Vì sao giai thoại nổi tiếng chưa đủ chứng minh ý tưởng?"
      ],
      "options": [
       [
        "Stories are always false",
        "Truyện luôn sai"
       ],
       [
        "An idea still needs reasoning and evidence",
        "Ý tưởng vẫn cần suy luận và bằng chứng"
       ],
       [
        "Only famous people may ask questions",
        "Chỉ người nổi tiếng được hỏi"
       ]
      ],
      "correct": 1,
      "why": [
       "Careful reasoning means connecting an idea to observations and explaining the steps.",
       "Suy luận cẩn thận là nối ý tưởng với quan sát và giải thích từng bước."
      ]
     },
     {
      "q": [
       "After reading about Isaac Newton, which action could Bông try to practise careful reasoning?",
       "Sau khi đọc về Isaac Newton, Bông thử việc nào để tập suy luận cẩn thận?"
      ],
      "options": [
       [
        "Explain what you saw before saying why a rolling ball stopped.",
        "Con nói điều đã thấy trước khi giải thích vì sao bóng lăn dừng lại."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ]
      ],
      "correct": 0,
      "why": [
       "Careful reasoning means connecting an idea to observations and explaining the steps. Explain what you saw before saying why a rolling ball stopped.",
       "Suy luận cẩn thận là nối ý tưởng với quan sát và giải thích từng bước. Con nói điều đã thấy trước khi giải thích vì sao bóng lăn dừng lại."
      ]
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
     "Ada Lovelace studied mathematics and explored Charles Babbage’s proposed Analytical Engine. Her 1843 notes included an algorithm for the machine and ideas about computing beyond arithmetic.\n\nThe Analytical Engine was a proposed machine, not a laptop on Ada’s desk. Her notes explored what such a machine might do with symbols as well as numbers. This distinction matters: imagining a possibility is different from building a working machine. Still, a clear plan can help others think further. Try giving a friend instructions. If a step is unclear, improve the instructions together.",
     "Ada Lovelace học toán và tìm hiểu máy Analytical Engine do Charles Babbage đề xuất. Ghi chú năm 1843 có thuật toán cho máy và ý về máy tính vượt ngoài số học.\n\nAnalytical Engine là máy được đề xuất, không phải laptop trên bàn Ada. Ghi chú tìm hiểu máy có thể làm gì với ký hiệu ngoài số. Cần phân biệt tưởng tượng khả năng với chế tạo máy hoạt động. Tuy vậy kế hoạch rõ giúp người khác nghĩ tiếp. Con thử chỉ dẫn bạn. Bước nào chưa rõ, cả hai cùng sửa hướng dẫn."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Imagination with a plan",
      "Tưởng tượng có kế hoạch"
     ],
     "meaning": [
      "This means imagining a possibility and describing clear steps to explore it.",
      "Đó là hình dung khả năng rồi nêu các bước rõ để tìm hiểu."
     ],
     "example": [
      "Tell your robot friend how to choose, open and read a book, in order.",
      "Con chỉ bạn rô-bốt cách chọn, mở và đọc sách theo thứ tự."
     ]
    },
    "reading": [
     {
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
      "correct": 1,
      "why": [
       "Her notes considered how a machine might work with more than numbers alone.",
       "Ghi chú của bà xét cách máy có thể làm việc với nhiều thứ hơn chỉ con số."
      ]
     },
     {
      "q": [
       "What makes instructions easier to follow?",
       "Điều gì làm hướng dẫn dễ theo?"
      ],
      "options": [
       [
        "Missing the first step",
        "Thiếu bước đầu"
       ],
       [
        "Putting all steps in random order",
        "Xếp bước lộn xộn"
       ],
       [
        "Clear steps in a useful order",
        "Các bước rõ theo thứ tự phù hợp"
       ]
      ],
      "correct": 2,
      "why": [
       "This means imagining a possibility and describing clear steps to explore it.",
       "Đó là hình dung khả năng rồi nêu các bước rõ để tìm hiểu."
      ]
     },
     {
      "q": [
       "After reading about Ada Lovelace, which action could Bông try to practise imagination with a plan?",
       "Sau khi đọc về Ada Lovelace, Bông thử việc nào để tập tưởng tượng có kế hoạch?"
      ],
      "options": [
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "Tell your robot friend how to choose, open and read a book, in order.",
        "Con chỉ bạn rô-bốt cách chọn, mở và đọc sách theo thứ tự."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ]
      ],
      "correct": 1,
      "why": [
       "This means imagining a possibility and describing clear steps to explore it. Tell your robot friend how to choose, open and read a book, in order.",
       "Đó là hình dung khả năng rồi nêu các bước rõ để tìm hiểu. Con chỉ bạn rô-bốt cách chọn, mở và đọc sách theo thứ tự."
      ]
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
     "Katherine Johnson loved mathematics and became a NASA mathematician. Her calculations supported early human spaceflight. John Glenn asked her to check electronic calculations before his 1962 orbital flight.\n\nA space journey depends on many people on the ground as well as the astronauts. A route must be calculated and checked carefully. Johnson’s mathematical work was part of that shared preparation. Checking work is a strength, not a sign that someone is a poor learner. In our own projects, we can pause, compare the result with the question and ask another person to check a difficult step.",
     "Katherine Johnson yêu toán và thành nhà toán học NASA. Tính toán của bà hỗ trợ chuyến bay người vào vũ trụ đầu tiên. John Glenn nhờ bà kiểm tra tính toán máy trước chuyến bay quỹ đạo năm 1962.\n\nChuyến đi vũ trụ phụ thuộc nhiều người dưới đất và phi hành gia. Đường bay cần tính và kiểm tra kỹ. Toán học của Johnson góp vào chuẩn bị chung. Kiểm tra bài là điểm mạnh, không chứng tỏ học kém. Trong dự án của mình, con dừng lại, so kết quả với yêu cầu và nhờ người khác kiểm tra bước khó."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Accuracy",
      "Sự chính xác"
     ],
     "meaning": [
      "Accuracy means checking details so that the result matches the task.",
      "Chính xác là kiểm tra chi tiết để kết quả phù hợp việc cần làm."
     ],
     "example": [
      "Recheck the numbers on your pretend rocket route before showing the team.",
      "Con kiểm tra lại số trên đường bay tên lửa giả trước khi đưa đội."
     ]
    },
    "reading": [
     {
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
      "correct": 2,
      "why": [
       "Accurate calculations helped the space team plan and check a spacecraft’s path.",
       "Tính toán chính xác giúp đội vũ trụ lập kế hoạch và kiểm tra đường tàu bay."
      ]
     },
     {
      "q": [
       "Why might a team ask someone to check calculations?",
       "Vì sao đội nhờ kiểm tra tính toán?"
      ],
      "options": [
       [
        "Accuracy matters to the mission",
        "Chính xác quan trọng với nhiệm vụ"
       ],
       [
        "Checking is always a punishment",
        "Kiểm tra luôn là phạt"
       ],
       [
        "Numbers never affect a route",
        "Số không ảnh hưởng đường bay"
       ]
      ],
      "correct": 0,
      "why": [
       "Accuracy means checking details so that the result matches the task.",
       "Chính xác là kiểm tra chi tiết để kết quả phù hợp việc cần làm."
      ]
     },
     {
      "q": [
       "After reading about Katherine Johnson, which action could Bông try to practise accuracy?",
       "Sau khi đọc về Katherine Johnson, Bông thử việc nào để tập sự chính xác?"
      ],
      "options": [
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "Recheck the numbers on your pretend rocket route before showing the team.",
        "Con kiểm tra lại số trên đường bay tên lửa giả trước khi đưa đội."
       ]
      ],
      "correct": 2,
      "why": [
       "Accuracy means checking details so that the result matches the task. Recheck the numbers on your pretend rocket route before showing the team.",
       "Chính xác là kiểm tra chi tiết để kết quả phù hợp việc cần làm. Con kiểm tra lại số trên đường bay tên lửa giả trước khi đưa đội."
      ]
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
     "Alan Turing was a British mathematician. He helped establish ideas about computation and worked with codebreaking teams during the Second World War. His work was part of a wider history of computing.\n\nTuring’s ideas helped people think about what a machine could compute. During the Second World War, codebreaking involved many workers with different skills. It was not the work of one person alone. A difficult puzzle may need a new method, not simply faster guessing. We can practise by finding a pattern, explaining our next step and asking a teammate to check whether the method works.",
     "Alan Turing là nhà toán học Anh. Ông góp xây ý tưởng về tính toán và làm với các đội giải mã trong Thế chiến Hai. Công việc của ông thuộc lịch sử máy tính rộng lớn.\n\nÝ tưởng Turing giúp suy nghĩ máy có thể tính gì. Trong Thế chiến hai, giải mã cần nhiều người có kỹ năng khác nhau, không phải một người làm hết. Câu đố khó có thể cần phương pháp mới, không chỉ đoán nhanh hơn. Mình tập tìm quy luật, giải thích bước tiếp rồi nhờ bạn kiểm tra phương pháp."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Problem solving",
      "Giải quyết vấn đề"
     ],
     "meaning": [
      "Problem solving means breaking a difficult task into smaller questions.",
      "Giải quyết vấn đề là chia việc khó thành câu hỏi nhỏ hơn."
     ],
     "example": [
      "Sort your puzzle pieces by colour before trying the whole picture.",
      "Con xếp mảnh ghép theo màu trước khi ghép cả bức tranh."
     ]
    },
    "reading": [
     {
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
      "correct": 0,
      "why": [
       "Step-by-step reasoning helps a team describe and check how a task can be carried out.",
       "Lập luận từng bước giúp đội mô tả và kiểm tra cách thực hiện công việc."
      ]
     },
     {
      "q": [
       "What can help with a difficult puzzle?",
       "Điều gì giúp giải câu đố khó?"
      ],
      "options": [
       [
        "Never changing a method",
        "Không đổi cách bao giờ"
       ],
       [
        "Break it into smaller steps",
        "Chia thành bước nhỏ"
       ],
       [
        "Hide the puzzle from the team",
        "Giấu câu đố với đội"
       ]
      ],
      "correct": 1,
      "why": [
       "Problem solving means breaking a difficult task into smaller questions.",
       "Giải quyết vấn đề là chia việc khó thành câu hỏi nhỏ hơn."
      ]
     },
     {
      "q": [
       "After reading about Alan Turing, which action could Bông try to practise problem solving?",
       "Sau khi đọc về Alan Turing, Bông thử việc nào để tập giải quyết vấn đề?"
      ],
      "options": [
       [
        "Sort your puzzle pieces by colour before trying the whole picture.",
        "Con xếp mảnh ghép theo màu trước khi ghép cả bức tranh."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ]
      ],
      "correct": 0,
      "why": [
       "Problem solving means breaking a difficult task into smaller questions. Sort your puzzle pieces by colour before trying the whole picture.",
       "Giải quyết vấn đề là chia việc khó thành câu hỏi nhỏ hơn. Con xếp mảnh ghép theo màu trước khi ghép cả bức tranh."
      ]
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
     "Nikola Tesla was born in Smiljan and later worked in the United States. His inventions contributed to alternating-current motors and power systems. Many researchers and businesses shaped electrical technology.\n\nElectric systems are built from ideas, materials and the work of many people. Tesla contributed important designs, but invention also involved colleagues and earlier research. A beautiful drawing does not show that a device works. We can appreciate creative thinking while still asking for a clear explanation and a fair test. Children should learn about electricity with safe models and adult guidance.",
     "Nikola Tesla sinh ở Smiljan, sau làm việc tại Mỹ. Phát minh của ông góp vào động cơ và hệ điện xoay chiều. Nhiều nhà nghiên cứu, doanh nghiệp định hình công nghệ điện.\n\nHệ thống điện hình thành từ ý tưởng, vật liệu và công sức nhiều người. Tesla góp thiết kế quan trọng, cùng đồng nghiệp và nghiên cứu trước. Bản vẽ đẹp chưa chứng tỏ thiết bị chạy. Mình trân trọng sáng tạo và vẫn hỏi giải thích rõ, phép thử công bằng. Trẻ học về điện bằng mô hình an toàn có người lớn hướng dẫn."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Creative testing",
      "Sáng tạo và kiểm chứng"
     ],
     "meaning": [
      "Creative testing means suggesting ideas and checking which ones work.",
      "Đó là đề xuất ý tưởng rồi kiểm tra ý nào hoạt động."
     ],
     "example": [
      "Draw two toy windmill shapes and compare them in a safe classroom activity.",
      "Con vẽ hai kiểu chong chóng để so trong hoạt động lớp an toàn."
     ]
    },
    "reading": [
     {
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
      "correct": 1,
      "why": [
       "Tesla developed important motor and power-system ideas used with alternating current.",
       "Tesla phát triển ý tưởng động cơ và hệ điện quan trọng dùng dòng xoay chiều."
      ]
     },
     {
      "q": [
       "What else is needed besides a beautiful invention drawing?",
       "Ngoài bản vẽ đẹp còn cần gì?"
      ],
      "options": [
       [
        "A secret name",
        "Tên bí mật"
       ],
       [
        "A louder promise",
        "Lời hứa to hơn"
       ],
       [
        "Evidence that the design works",
        "Bằng chứng thiết kế hoạt động"
       ]
      ],
      "correct": 2,
      "why": [
       "Creative testing means suggesting ideas and checking which ones work.",
       "Đó là đề xuất ý tưởng rồi kiểm tra ý nào hoạt động."
      ]
     },
     {
      "q": [
       "After reading about Nikola Tesla, which action could Bông try to practise creative testing?",
       "Sau khi đọc về Nikola Tesla, Bông thử việc nào để tập sáng tạo và kiểm chứng?"
      ],
      "options": [
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "Draw two toy windmill shapes and compare them in a safe classroom activity.",
        "Con vẽ hai kiểu chong chóng để so trong hoạt động lớp an toàn."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ]
      ],
      "correct": 1,
      "why": [
       "Creative testing means suggesting ideas and checking which ones work. Draw two toy windmill shapes and compare them in a safe classroom activity.",
       "Đó là đề xuất ý tưởng rồi kiểm tra ý nào hoạt động. Con vẽ hai kiểu chong chóng để so trong hoạt động lớp an toàn."
      ]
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
     "Leonardo da Vinci lived in Renaissance Italy and France. He painted, observed nature and filled notebooks with drawings and questions. Many designs remained ideas rather than completed working inventions.\n\nLeonardo filled notebooks with drawings and questions. Looking closely helped him explore both art and nature. Some of his designs were ideas on paper rather than machines that were built and tested. We should label that difference honestly. A notebook does not need perfect pictures. It can hold a question, a sketch and a note about something surprising that we want to study again.",
     "Leonardo da Vinci sống ở Ý thời Phục Hưng và Pháp. Ông vẽ tranh, quan sát tự nhiên, ghi đầy hình và câu hỏi. Nhiều thiết kế vẫn là ý tưởng, chưa thành phát minh hoạt động.\n\nLeonardo ghi sổ bằng hình vẽ và câu hỏi. Nhìn kỹ giúp tìm hiểu nghệ thuật, thiên nhiên. Một số thiết kế là ý trên giấy, chưa thành máy đã làm và thử. Mình cần ghi rõ khác biệt ấy. Sổ tay không cần hình hoàn hảo, có thể chứa câu hỏi, nét phác và điều bất ngờ muốn xem lại."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Observation",
      "Sự quan sát"
     ],
     "meaning": [
      "Observation means looking closely and recording what is really there.",
      "Quan sát là nhìn kỹ và ghi điều thật sự có."
     ],
     "example": [
      "Draw the shape of a leaf, then notice a detail you missed.",
      "Con vẽ hình lá rồi nhận ra chi tiết đã bỏ sót."
     ]
    },
    "reading": [
     {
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
      "correct": 2,
      "why": [
       "The notebooks preserved observations, designs and ideas that he could explore further.",
       "Sổ lưu điều quan sát, thiết kế và ý để ông tiếp tục tìm hiểu."
      ]
     },
     {
      "q": [
       "What could belong in an observation notebook?",
       "Sổ quan sát có thể có gì?"
      ],
      "options": [
       [
        "A sketch and a careful note",
        "Nét vẽ và ghi chú cẩn thận"
       ],
       [
        "Only perfect answers",
        "Chỉ đáp án hoàn hảo"
       ],
       [
        "A claim that every drawing already works",
        "Nói mọi bản vẽ đều chạy được"
       ]
      ],
      "correct": 0,
      "why": [
       "Observation means looking closely and recording what is really there.",
       "Quan sát là nhìn kỹ và ghi điều thật sự có."
      ]
     },
     {
      "q": [
       "After reading about Leonardo da Vinci, which action could Bông try to practise observation?",
       "Sau khi đọc về Leonardo da Vinci, Bông thử việc nào để tập sự quan sát?"
      ],
      "options": [
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "Draw the shape of a leaf, then notice a detail you missed.",
        "Con vẽ hình lá rồi nhận ra chi tiết đã bỏ sót."
       ]
      ],
      "correct": 2,
      "why": [
       "Observation means looking closely and recording what is really there. Draw the shape of a leaf, then notice a detail you missed.",
       "Quan sát là nhìn kỹ và ghi điều thật sự có. Con vẽ hình lá rồi nhận ra chi tiết đã bỏ sót."
      ]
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
     "Jane Goodall grew up curious about animals. In 1960 she began studying wild chimpanzees at Gombe in what is now Tanzania. Long observation helped her learn about their behaviour.\n\nUnderstanding an animal takes time. Goodall recorded what chimpanzees did rather than treating a quick guess as a complete answer. Careful observation can challenge an old idea. Respecting animals also means protecting their habitats and not disturbing them for a photograph. In a park, we can practise by keeping our distance, looking quietly and describing only the behaviour we actually saw.",
     "Jane Goodall lớn lên tò mò động vật. Năm 1960 bà bắt đầu nghiên cứu tinh tinh hoang dã tại Gombe, nay thuộc Tanzania. Quan sát lâu giúp bà hiểu hành vi chúng.\n\nHiểu con vật cần thời gian. Goodall ghi việc tinh tinh làm thay vì coi đoán nhanh là đáp án đầy đủ. Quan sát kỹ có thể đổi ý cũ. Tôn trọng động vật còn là giữ nơi sống và không quấy rầy để chụp ảnh. Ở công viên, mình giữ khoảng cách, nhìn yên lặng và chỉ tả hành vi đã thấy."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Patience and respect",
      "Kiên nhẫn và tôn trọng"
     ],
     "meaning": [
      "This means giving living things space and taking time to understand them.",
      "Đó là cho sinh vật không gian và dành thời gian hiểu chúng."
     ],
     "example": [
      "Watch a bird quietly from a distance instead of chasing it.",
      "Con yên lặng nhìn chim từ xa thay vì đuổi theo."
     ]
    },
    "reading": [
     {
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
      "correct": 0,
      "why": [
       "Repeated observations helped reveal details of chimpanzee behaviour and social life.",
       "Quan sát lặp lại giúp làm rõ hành vi và đời sống xã hội của tinh tinh."
      ]
     },
     {
      "q": [
       "How can we observe a wild bird respectfully?",
       "Quan sát chim hoang dã tôn trọng thế nào?"
      ],
      "options": [
       [
        "Chase it for a picture",
        "Đuổi theo để chụp"
       ],
       [
        "Stay back and watch quietly",
        "Đứng xa và nhìn yên"
       ],
       [
        "Take it home without asking",
        "Mang về nhà tùy ý"
       ]
      ],
      "correct": 1,
      "why": [
       "This means giving living things space and taking time to understand them.",
       "Đó là cho sinh vật không gian và dành thời gian hiểu chúng."
      ]
     },
     {
      "q": [
       "After reading about Jane Goodall, which action could Bông try to practise patience and respect?",
       "Sau khi đọc về Jane Goodall, Bông thử việc nào để tập kiên nhẫn và tôn trọng?"
      ],
      "options": [
       [
        "Watch a bird quietly from a distance instead of chasing it.",
        "Con yên lặng nhìn chim từ xa thay vì đuổi theo."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ]
      ],
      "correct": 0,
      "why": [
       "This means giving living things space and taking time to understand them. Watch a bird quietly from a distance instead of chasing it.",
       "Đó là cho sinh vật không gian và dành thời gian hiểu chúng. Con yên lặng nhìn chim từ xa thay vì đuổi theo."
      ]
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
     "Wangari Maathai was born in Kenya and studied biology. She founded the Green Belt Movement in 1977, supporting tree planting with communities. She received the 2004 Nobel Peace Prize.\n\nPlanting a tree is a beginning. It also needs the right place and continued care. Maathai’s work linked the environment with the lives of people in local communities. Listening to those people matters. A useful green project is not only a photograph on planting day. Children can help by asking which plants suit their area, sharing care jobs and noticing changes over time.",
     "Wangari Maathai sinh ở Kenya, học sinh học. Bà lập Phong trào Vành đai Xanh năm 1977, hỗ trợ cộng đồng trồng cây. Bà nhận Nobel Hòa bình năm 2004.\n\nTrồng cây mới là bắt đầu. Cây cần đúng nơi và tiếp tục được chăm. Công việc Maathai nối môi trường với đời sống cộng đồng. Lắng nghe họ rất quan trọng. Dự án xanh có ích không chỉ là ảnh ngày trồng. Trẻ có thể hỏi cây nào hợp vùng, chia việc chăm và theo dõi thay đổi."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Stewardship",
      "Trách nhiệm chăm sóc môi trường"
     ],
     "meaning": [
      "Stewardship means caring for a shared place over time.",
      "Đó là chăm sóc nơi chung trong thời gian dài."
     ],
     "example": [
      "Help choose a suitable plant and remember to care for it after planting.",
      "Con giúp chọn cây phù hợp và nhớ chăm sau khi trồng."
     ]
    },
    "reading": [
     {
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
      "correct": 1,
      "why": [
       "Communities could plant and care for trees while responding to local needs.",
       "Cộng đồng trồng, chăm cây và đáp ứng nhu cầu tại nơi mình sống."
      ]
     },
     {
      "q": [
       "What should happen after a community plants a tree?",
       "Sau khi cộng đồng trồng cây cần làm gì?"
      ],
      "options": [
       [
        "Forget it immediately",
        "Quên ngay"
       ],
       [
        "Only take a photo",
        "Chỉ chụp ảnh"
       ],
       [
        "Keep caring for it",
        "Tiếp tục chăm sóc"
       ]
      ],
      "correct": 2,
      "why": [
       "Stewardship means caring for a shared place over time.",
       "Đó là chăm sóc nơi chung trong thời gian dài."
      ]
     },
     {
      "q": [
       "After reading about Wangari Maathai, which action could Bông try to practise stewardship?",
       "Sau khi đọc về Wangari Maathai, Bông thử việc nào để tập trách nhiệm chăm sóc môi trường?"
      ],
      "options": [
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "Help choose a suitable plant and remember to care for it after planting.",
        "Con giúp chọn cây phù hợp và nhớ chăm sau khi trồng."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ]
      ],
      "correct": 1,
      "why": [
       "Stewardship means caring for a shared place over time. Help choose a suitable plant and remember to care for it after planting.",
       "Đó là chăm sóc nơi chung trong thời gian dài. Con giúp chọn cây phù hợp và nhớ chăm sau khi trồng."
      ]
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
     "Nelson Mandela was born in Mvezo, South Africa. He opposed apartheid, an unfair system of racial separation. In 1994 he became the country’s first democratically elected president.\n\nApartheid denied people equal rights because of race. Mandela’s struggle belongs to a wider history of people who worked for change. A fair community needs more than a friendly slogan; its rules and actions must treat people with respect. At school, we can start by listening to a classmate who has been left out and helping make a game that everyone can join fairly.",
     "Nelson Mandela sinh ở Mvezo, Nam Phi. Ông chống apartheid, hệ thống phân biệt và tách biệt chủng tộc bất công. Năm 1994 ông thành tổng thống đầu tiên được bầu dân chủ của nước này.\n\nApartheid tước quyền bình đẳng vì chủng tộc. Đấu tranh của Mandela thuộc lịch sử rộng hơn của nhiều người cùng đổi thay. Cộng đồng công bằng cần hơn khẩu hiệu thân thiện; luật và hành động phải tôn trọng con người. Ở trường, mình lắng nghe bạn bị bỏ ngoài rồi giúp tạo trò chơi ai cũng được tham gia công bằng."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Fairness",
      "Sự công bằng"
     ],
     "meaning": [
      "Fairness means respecting equal rights and giving people a fair chance.",
      "Công bằng là tôn trọng quyền bình đẳng và cơ hội công bằng."
     ],
     "example": [
      "Invite a new classmate to join and agree on rules everyone understands.",
      "Con mời bạn mới tham gia rồi thống nhất luật ai cũng hiểu."
     ]
    },
    "reading": [
     {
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
      "correct": 2,
      "why": [
       "Mandela opposed apartheid and worked towards a democratic South Africa.",
       "Mandela chống apartheid và hướng tới Nam Phi dân chủ."
      ]
     },
     {
      "q": [
       "Which playground rule is fair?",
       "Luật sân chơi nào công bằng?"
      ],
      "options": [
       [
        "Everyone gets a fair chance to join",
        "Ai cũng có cơ hội tham gia"
       ],
       [
        "Only one skin colour may play",
        "Chỉ một màu da được chơi"
       ],
       [
        "A new child must always be left out",
        "Luôn loại bạn mới"
       ]
      ],
      "correct": 0,
      "why": [
       "Fairness means respecting equal rights and giving people a fair chance.",
       "Công bằng là tôn trọng quyền bình đẳng và cơ hội công bằng."
      ]
     },
     {
      "q": [
       "After reading about Nelson Mandela, which action could Bông try to practise fairness?",
       "Sau khi đọc về Nelson Mandela, Bông thử việc nào để tập sự công bằng?"
      ],
      "options": [
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "Invite a new classmate to join and agree on rules everyone understands.",
        "Con mời bạn mới tham gia rồi thống nhất luật ai cũng hiểu."
       ]
      ],
      "correct": 2,
      "why": [
       "Fairness means respecting equal rights and giving people a fair chance. Invite a new classmate to join and agree on rules everyone understands.",
       "Công bằng là tôn trọng quyền bình đẳng và cơ hội công bằng. Con mời bạn mới tham gia rồi thống nhất luật ai cũng hiểu."
      ]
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
     "Helen Keller was deafblind. With support from teacher Anne Sullivan and others, she learned ways to communicate and graduated from Radcliffe in 1904. She became a writer and advocate.\n\nPeople communicate in different ways. Keller’s education involved accessible methods, practice and support from other people. Her story is about a writer and advocate with her own ideas, not a reason to feel pity. Access helps people share their abilities. When a classmate uses a different way to read or answer, ask what works for them and respect the answer. Different methods can belong in the same classroom.",
     "Helen Keller là người vừa điếc vừa mù. Được cô Anne Sullivan và người khác hỗ trợ, bà học cách giao tiếp, tốt nghiệp Radcliffe năm 1904 rồi làm nhà văn, vận động quyền.\n\nCon người giao tiếp theo nhiều cách. Keller học bằng phương pháp tiếp cận phù hợp, luyện tập và hỗ trợ. Câu chuyện về nhà văn, người vận động có ý riêng, không phải lý do thương hại. Tiếp cận phù hợp giúp chia sẻ khả năng. Bạn đọc hay trả lời khác cách, mình hỏi cách nào hợp và tôn trọng. Nhiều phương pháp cùng có chỗ trong lớp."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Respectful support",
      "Sự hỗ trợ tôn trọng"
     ],
     "meaning": [
      "Respectful support means asking what help someone wants instead of deciding for them.",
      "Đó là hỏi người khác muốn hỗ trợ gì thay vì quyết thay họ."
     ],
     "example": [
      "Ask whether a friend prefers spoken, typed or picture instructions.",
      "Con hỏi bạn thích hướng dẫn bằng nói, chữ hay tranh."
     ]
    },
    "reading": [
     {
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
      "correct": 0,
      "why": [
       "Anne Sullivan and others supported communication methods that Keller could access.",
       "Anne Sullivan và người khác hỗ trợ cách giao tiếp Keller có thể tiếp cận."
      ]
     },
     {
      "q": [
       "What should we do before helping a classmate?",
       "Trước khi giúp bạn cùng lớp nên làm gì?"
      ],
      "options": [
       [
        "Decide everything for them",
        "Quyết mọi thứ thay bạn"
       ],
       [
        "Ask what help they prefer",
        "Hỏi bạn thích hỗ trợ gì"
       ],
       [
        "Speak about them without listening",
        "Nói về bạn mà không nghe"
       ]
      ],
      "correct": 1,
      "why": [
       "Respectful support means asking what help someone wants instead of deciding for them.",
       "Đó là hỏi người khác muốn hỗ trợ gì thay vì quyết thay họ."
      ]
     },
     {
      "q": [
       "After reading about Helen Keller, which action could Bông try to practise respectful support?",
       "Sau khi đọc về Helen Keller, Bông thử việc nào để tập sự hỗ trợ tôn trọng?"
      ],
      "options": [
       [
        "Ask whether a friend prefers spoken, typed or picture instructions.",
        "Con hỏi bạn thích hướng dẫn bằng nói, chữ hay tranh."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ]
      ],
      "correct": 0,
      "why": [
       "Respectful support means asking what help someone wants instead of deciding for them. Ask whether a friend prefers spoken, typed or picture instructions.",
       "Đó là hỏi người khác muốn hỗ trợ gì thay vì quyết thay họ. Con hỏi bạn thích hướng dẫn bằng nói, chữ hay tranh."
      ]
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
     "Louis Pasteur studied chemistry in France. His research connected microbes with fermentation and disease. Work on pasteurization and vaccines involved careful experiments and collaborators.\n\nMicrobes are too small to see with our eyes alone. Researchers need suitable tools and controlled comparisons to study them. Pasteur’s work was part of a growing field that involved many colleagues. Health claims can affect real lives, so they need reliable checking. Learning this history does not mean making medicine at home. Our task is to ask good questions and use guidance from qualified professionals.",
     "Louis Pasteur học hóa ở Pháp. Nghiên cứu của ông nối vi sinh vật với lên men, bệnh. Thanh trùng và vaccine cần thử nghiệm cẩn thận, cộng sự.\n\nVi sinh quá nhỏ để mắt thường thấy. Nhà nghiên cứu cần dụng cụ phù hợp, so sánh có kiểm soát. Công việc Pasteur thuộc lĩnh vực phát triển với nhiều cộng sự. Lời khuyên sức khỏe ảnh hưởng đời sống, cần kiểm tra đáng tin. Học lịch sử không có nghĩa tự làm thuốc ở nhà. Mình đặt câu hỏi tốt và theo hướng dẫn chuyên môn."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Responsibility",
      "Tinh thần trách nhiệm"
     ],
     "meaning": [
      "Responsibility means thinking about how our choices affect other people.",
      "Trách nhiệm là nghĩ lựa chọn của mình ảnh hưởng người khác thế nào."
     ],
     "example": [
      "Ask a trusted adult about a health claim instead of copying an experiment.",
      "Con hỏi người lớn tin cậy về lời khuyên sức khỏe thay vì bắt chước thí nghiệm."
     ]
    },
    "reading": [
     {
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
      "correct": 1,
      "why": [
       "Controlled observations helped researchers compare explanations about microbes and their effects.",
       "Quan sát có kiểm soát giúp so sánh cách giải thích về vi sinh và tác động."
      ]
     },
     {
      "q": [
       "What is responsible when a health claim surprises us?",
       "Làm gì có trách nhiệm khi gặp lời khuyên sức khỏe lạ?"
      ],
      "options": [
       [
        "Try unknown medicine ourselves",
        "Tự thử thuốc lạ"
       ],
       [
        "Believe every video",
        "Tin mọi video"
       ],
       [
        "Ask a trusted adult and qualified professional",
        "Hỏi người lớn tin cậy và người chuyên môn"
       ]
      ],
      "correct": 2,
      "why": [
       "Responsibility means thinking about how our choices affect other people.",
       "Trách nhiệm là nghĩ lựa chọn của mình ảnh hưởng người khác thế nào."
      ]
     },
     {
      "q": [
       "After reading about Louis Pasteur, which action could Bông try to practise responsibility?",
       "Sau khi đọc về Louis Pasteur, Bông thử việc nào để tập tinh thần trách nhiệm?"
      ],
      "options": [
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "Ask a trusted adult about a health claim instead of copying an experiment.",
        "Con hỏi người lớn tin cậy về lời khuyên sức khỏe thay vì bắt chước thí nghiệm."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ]
      ],
      "correct": 1,
      "why": [
       "Responsibility means thinking about how our choices affect other people. Ask a trusted adult about a health claim instead of copying an experiment.",
       "Trách nhiệm là nghĩ lựa chọn của mình ảnh hưởng người khác thế nào. Con hỏi người lớn tin cậy về lời khuyên sức khỏe thay vì bắt chước thí nghiệm."
      ]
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
     "Alexander Fleming observed a mould’s effect on bacteria in 1928. Later, Howard Florey, Ernst Chain and their teams helped develop penicillin into a treatment. The three shared the 1945 Nobel Prize.\n\nAn unexpected observation can start an investigation, but it is not the whole journey. Fleming’s finding needed later research before penicillin became a practical treatment. Florey, Chain and many colleagues contributed to that development. Telling the story honestly means remembering those steps and people. We can practise the same habit when sharing a project: explain the evidence, say what is still uncertain and thank the team.",
     "Alexander Fleming quan sát tác động nấm mốc lên vi khuẩn năm 1928. Sau đó Howard Florey, Ernst Chain và các đội giúp phát triển penicillin thành thuốc. Ba người chung Nobel năm 1945.\n\nQuan sát bất ngờ mở đầu tìm hiểu, chưa phải cả hành trình. Phát hiện Fleming cần nghiên cứu sau đó trước khi penicillin thành điều trị thực tế. Florey, Chain và nhiều cộng sự góp phát triển. Kể trung thực là nhớ bước và người ấy. Chia sẻ dự án, mình giải thích bằng chứng, nói điều chưa chắc và cảm ơn đội."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Honest teamwork",
      "Hợp tác trung thực"
     ],
     "meaning": [
      "This means describing what we know and giving credit to the people who helped.",
      "Đó là nói đúng điều mình biết và ghi nhận người góp sức."
     ],
     "example": [
      "When showing a class project, explain which part each friend helped make.",
      "Giới thiệu dự án lớp, con nói mỗi bạn đã giúp phần nào."
     ]
    },
    "reading": [
     {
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
      "correct": 2,
      "why": [
       "Florey, Chain and many colleagues helped develop and produce a practical treatment.",
       "Florey, Chain và nhiều đồng nghiệp góp phát triển, sản xuất điều trị thực tế."
      ]
     },
     {
      "q": [
       "How can we tell a discovery story honestly?",
       "Kể chuyện khám phá trung thực thế nào?"
      ],
      "options": [
       [
        "Recognise later research and teammates",
        "Ghi nhận nghiên cứu sau và đồng đội"
       ],
       [
        "Say one person did every step",
        "Nói một người làm hết"
       ],
       [
        "Leave out every uncertain detail",
        "Giấu mọi điều chưa chắc"
       ]
      ],
      "correct": 0,
      "why": [
       "This means describing what we know and giving credit to the people who helped.",
       "Đó là nói đúng điều mình biết và ghi nhận người góp sức."
      ]
     },
     {
      "q": [
       "After reading about Alexander Fleming, which action could Bông try to practise honest teamwork?",
       "Sau khi đọc về Alexander Fleming, Bông thử việc nào để tập hợp tác trung thực?"
      ],
      "options": [
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "When showing a class project, explain which part each friend helped make.",
        "Giới thiệu dự án lớp, con nói mỗi bạn đã giúp phần nào."
       ]
      ],
      "correct": 2,
      "why": [
       "This means describing what we know and giving credit to the people who helped. When showing a class project, explain which part each friend helped make.",
       "Đó là nói đúng điều mình biết và ghi nhận người góp sức. Giới thiệu dự án lớp, con nói mỗi bạn đã giúp phần nào."
      ]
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
     "Nguyễn Ngọc Ký was born in Nam Định, Vietnam. He learned to write with his feet and became a teacher and writer. His autobiography Tôi đi học describes his education.\n\nThere is more than one way to take part in learning. Nguyễn Ngọc Ký found a way to write using his feet and continued his education. His teaching and writing are important parts of his life. A classroom can welcome different tools and ways to respond. We should ask learners what helps them, rather than expecting everyone to copy the same method. Support and access matter alongside practice.",
     "Nguyễn Ngọc Ký sinh ở Nam Định, Việt Nam. Thầy học viết bằng chân, trở thành nhà giáo, nhà văn. Tự truyện Tôi đi học kể việc học của thầy.\n\nCó nhiều cách tham gia học. Nguyễn Ngọc Ký tìm cách viết bằng chân rồi tiếp tục học. Dạy học, viết văn là phần quan trọng cuộc đời thầy. Lớp có thể đón nhận dụng cụ, cách trả lời khác nhau. Mình hỏi người học cần gì thay vì buộc ai cũng làm một cách. Hỗ trợ và tiếp cận phù hợp quan trọng cùng luyện tập."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Flexible perseverance",
      "Kiên trì linh hoạt"
     ],
     "meaning": [
      "This means continuing to learn while finding a method and support that fit you.",
      "Đó là tiếp tục học bằng cách và sự hỗ trợ phù hợp bản thân."
     ],
     "example": [
      "If handwriting is difficult, ask to try typing or speaking while practising with support.",
      "Nếu viết tay khó, con xin thử gõ hay nói và luyện với hỗ trợ."
     ]
    },
    "reading": [
     {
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
      "correct": 0,
      "why": [
       "His life shows a learner using a different way to write, with education and support helping him become a teacher.",
       "Cuộc đời thầy cho thấy cách viết khác, cùng giáo dục, hỗ trợ để trở thành nhà giáo."
      ]
     },
     {
      "q": [
       "Which classroom activity welcomes different ways of learning?",
       "Hoạt động nào đón nhận các cách học khác nhau?"
      ],
      "options": [
       [
        "Only one way to respond",
        "Chỉ một cách trả lời"
       ],
       [
        "A choice of speaking, typing or pictures",
        "Cho chọn nói, gõ hoặc tranh"
       ],
       [
        "No help or tools for anyone",
        "Không ai được hỗ trợ, dụng cụ"
       ]
      ],
      "correct": 1,
      "why": [
       "This means continuing to learn while finding a method and support that fit you.",
       "Đó là tiếp tục học bằng cách và sự hỗ trợ phù hợp bản thân."
      ]
     },
     {
      "q": [
       "After reading about Nguyễn Ngọc Ký, which action could Bông try to practise flexible perseverance?",
       "Sau khi đọc về Nguyễn Ngọc Ký, Bông thử việc nào để tập kiên trì linh hoạt?"
      ],
      "options": [
       [
        "If handwriting is difficult, ask to try typing or speaking while practising with support.",
        "Nếu viết tay khó, con xin thử gõ hay nói và luyện với hỗ trợ."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ],
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ]
      ],
      "correct": 0,
      "why": [
       "This means continuing to learn while finding a method and support that fit you. If handwriting is difficult, ask to try typing or speaking while practising with support.",
       "Đó là tiếp tục học bằng cách và sự hỗ trợ phù hợp bản thân. Nếu viết tay khó, con xin thử gõ hay nói và luyện với hỗ trợ."
      ]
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
     "Sally Ride studied physics and joined NASA. In 1983 she became the first American woman to fly in space. Later she helped encourage children to explore science.\n\nAn astronaut’s mission begins long before launch. Training and teamwork help people prepare for difficult tasks. Ride was the first American woman in space, not the first woman from every country. Precise words help us tell history fairly. Her later education work encouraged children to explore science. You do not need to know every answer to begin. A thoughtful question and a chance to practise can be a good start.",
     "Sally Ride học vật lý rồi gia nhập NASA. Năm 1983 bà thành phụ nữ Mỹ đầu tiên bay vào vũ trụ. Sau đó bà khuyến khích trẻ tìm hiểu khoa học.\n\nNhiệm vụ phi hành gia bắt đầu trước phóng rất lâu. Huấn luyện, phối hợp giúp chuẩn bị việc khó. Ride là phụ nữ Mỹ đầu tiên vào vũ trụ, không phải phụ nữ đầu tiên trên toàn thế giới. Từ chính xác giúp kể lịch sử công bằng. Sau này bà khuyến khích trẻ học khoa học. Con không cần biết hết để bắt đầu: câu hỏi có suy nghĩ và cơ hội tập đã là khởi đầu tốt."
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
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow!",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé!"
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
    ],
    "virtue": {
     "name": [
      "Courage with preparation",
      "Can đảm có chuẩn bị"
     ],
     "meaning": [
      "This means trying a challenge while learning, practising and asking for support.",
      "Đó là thử thách bản thân đồng thời học, luyện và nhờ hỗ trợ."
     ],
     "example": [
      "Before presenting a science question, practise it with a friend.",
      "Trước khi trình bày câu khoa học, con tập với bạn."
     ]
    },
    "reading": [
     {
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
      "correct": 1,
      "why": [
       "Astronauts train and work with many specialists to prepare and carry out a mission.",
       "Phi hành gia tập luyện, làm cùng nhiều chuyên gia để chuẩn bị, thực hiện nhiệm vụ."
      ]
     },
     {
      "q": [
       "What can help us face a new challenge?",
       "Điều gì giúp đối diện thử thách mới?"
      ],
      "options": [
       [
        "Skip all preparation",
        "Bỏ hết chuẩn bị"
       ],
       [
        "Pretend to know every answer",
        "Giả vờ biết hết"
       ],
       [
        "Practise and ask for support",
        "Luyện tập và nhờ hỗ trợ"
       ]
      ],
      "correct": 2,
      "why": [
       "This means trying a challenge while learning, practising and asking for support.",
       "Đó là thử thách bản thân đồng thời học, luyện và nhờ hỗ trợ."
      ]
     },
     {
      "q": [
       "After reading about Sally Ride, which action could Bông try to practise courage with preparation?",
       "Sau khi đọc về Sally Ride, Bông thử việc nào để tập can đảm có chuẩn bị?"
      ],
      "options": [
       [
        "Decide that fame makes every choice correct",
        "Cho rằng nổi tiếng làm mọi lựa chọn đúng"
       ],
       [
        "Before presenting a science question, practise it with a friend.",
        "Trước khi trình bày câu khoa học, con tập với bạn."
       ],
       [
        "Ignore the other people and never check our work",
        "Bỏ qua người khác và không kiểm tra việc làm"
       ]
      ],
      "correct": 1,
      "why": [
       "This means trying a challenge while learning, practising and asking for support. Before presenting a science question, practise it with a friend.",
       "Đó là thử thách bản thân đồng thời học, luyện và nhờ hỗ trợ. Trước khi trình bày câu khoa học, con tập với bạn."
      ]
     }
    ]
   }
  ],
  "realm": "lives",
  "freeOrder": true
 },
 {
  "id": "bong-castle",
  "title": [
   "Build Bông’s Royal Castle",
   "Xây lâu đài riêng của Bông"
  ],
  "cast": "Belle · Rapunzel · Ariel · Jasmine · Mulan · Tiana",
  "art": 0,
  "colour": "#cc84aa",
  "intro": [
   "A royal building team needs your ideas, not copied answers. Build your own castle one room at a time. Each friend brings a different skill.",
   "Đội xây hoàng gia cần ý của con, không chỉ chép mẫu. Con xây lâu đài riêng từng phòng. Mỗi bạn mang một kỹ năng khác nhau."
  ],
  "missions": [
   {
    "id": "castle-gate",
    "title": [
     "Rose gate and welcome court",
     "Cổng hoa hồng và sân chào"
    ],
    "npc": "Belle",
    "story": [
     "The visitors need a clear entrance. Belle offers books about castles, and Bông chooses a symbol for the gate.",
     "Khách cần lối vào rõ. Belle mang sách lâu đài; Bông chọn biểu tượng cổng."
    ],
    "fact": [
     "A plan helps a team agree before building.",
     "Bản vẽ giúp cả đội thống nhất trước khi xây."
    ],
    "build": [
     "Rose gate and welcome court",
     "Cổng hoa hồng và sân chào"
    ],
    "quiz": {
     "q": [
      "Who should understand the welcome sign?",
      "Ai cần hiểu biển chào?"
     ],
     "options": [
      [
       "Only the builder",
       "Chỉ người xây"
      ],
      [
       "All visitors",
       "Mọi khách"
      ],
      [
       "Nobody",
       "Không ai"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "castle-gate-0",
      "prompt": [
       "Describe the symbol you want above your own castle gate.",
       "Tả biểu tượng con muốn trên cổng lâu đài riêng."
      ],
      "model": [
       "I would put a golden flower above my gate. It would welcome every visitor.",
       "Mình đặt hoa vàng trên cổng để chào mọi khách."
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Rose gate and welcome court.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Cổng hoa hồng và sân chào."
      ]
     },
     {
      "id": "castle-gate-1",
      "prompt": [
       "Ask Belle for a book that could help your castle team.",
       "Hỏi Belle cuốn sách giúp đội xây."
      ],
      "model": [
       "Could we borrow a book about castle entrances? We want to make a clear plan.",
       "Mình mượn sách lối vào lâu đài nhé? Đội muốn vẽ rõ."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Rose gate and welcome court.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Cổng hoa hồng và sân chào."
      ]
     },
     {
      "id": "castle-gate-2",
      "prompt": [
       "Welcome your visitors and explain one friendly rule.",
       "Chào khách và giải thích một luật thân thiện."
      ],
      "model": [
       "Welcome to my castle! Please take turns and help each other in our courtyard.",
       "Chào lâu đài của mình! Mọi người lần lượt và giúp nhau ở sân."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Rose gate and welcome court.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Cổng hoa hồng và sân chào."
      ]
     }
    ]
   },
   {
    "id": "castle-tower",
    "title": [
     "Starlight bedroom tower",
     "Tháp phòng ngủ ánh sao"
    ],
    "npc": "Rapunzel",
    "story": [
     "Rapunzel helps paint a bedroom tower. Bông chooses a reading lamp and a comfortable place to rest.",
     "Rapunzel giúp vẽ tháp phòng ngủ. Bông chọn đèn đọc, nơi nghỉ dễ chịu."
    ],
    "fact": [
     "People need rest as well as activities.",
     "Con người cần nghỉ bên cạnh hoạt động."
    ],
    "build": [
     "Starlight bedroom tower",
     "Tháp phòng ngủ ánh sao"
    ],
    "quiz": {
     "q": [
      "Which plan supports a comfortable bedroom?",
      "Kế hoạch nào giúp phòng ngủ dễ chịu?"
     ],
     "options": [
      [
       "A resting place and a reading light",
       "Nơi nghỉ và đèn đọc"
      ],
      [
       "No place to sleep",
       "Không chỗ ngủ"
      ],
      [
       "A racing track on the bed",
       "Đường đua trên giường"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "castle-tower-0",
      "prompt": [
       "Tell Rapunzel which colours make your room feel peaceful.",
       "Nói Rapunzel màu nào làm phòng yên bình."
      ],
      "model": [
       "I would choose soft blue walls and yellow stars. They would make my room feel peaceful.",
       "Mình chọn tường xanh dịu, sao vàng để phòng yên bình."
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Starlight bedroom tower.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Tháp phòng ngủ ánh sao."
      ]
     },
     {
      "id": "castle-tower-1",
      "prompt": [
       "Explain where you would put a lamp and why.",
       "Giải thích đặt đèn đâu và vì sao."
      ],
      "model": [
       "I would put a lamp beside my reading chair so I can see my book clearly.",
       "Mình đặt đèn cạnh ghế đọc để nhìn sách rõ."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Starlight bedroom tower.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Tháp phòng ngủ ánh sao."
      ]
     },
     {
      "id": "castle-tower-2",
      "prompt": [
       "Invite a teammate to paint one detail and thank them.",
       "Mời bạn vẽ chi tiết rồi cảm ơn."
      ],
      "model": [
       "Would you paint a little moon near the window? Thank you for adding your idea.",
       "Bạn vẽ trăng nhỏ gần cửa nhé? Cảm ơn ý của bạn."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Starlight bedroom tower.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Tháp phòng ngủ ánh sao."
      ]
     }
    ]
   },
   {
    "id": "castle-aquarium",
    "title": [
     "Ocean discovery room",
     "Phòng khám phá đại dương"
    ],
    "npc": "Ariel",
    "story": [
     "Ariel designs a pretend coral gallery. It has drawings of sea creatures and signs reminding guests to protect real reefs.",
     "Ariel thiết kế phòng san hô mô hình, có tranh sinh vật và biển bảo vệ rạn thật."
    ],
    "fact": [
     "Real coral reefs are living habitats. We look without breaking or taking coral.",
     "Rạn san hô thật là nơi sống. Mình ngắm, không bẻ hay lấy san hô."
    ],
    "build": [
     "Ocean discovery room",
     "Phòng khám phá đại dương"
    ],
    "quiz": {
     "q": [
      "How can guests respect a real coral reef?",
      "Khách tôn trọng rạn thật thế nào?"
     ],
     "options": [
      [
       "Break a piece to keep",
       "Bẻ một mảnh giữ"
      ],
      [
       "Leave rubbish",
       "Bỏ rác"
      ],
      [
       "Look without taking coral",
       "Ngắm không lấy san hô"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "castle-aquarium-0",
      "prompt": [
       "Describe two things in your ocean discovery room.",
       "Tả hai thứ trong phòng đại dương."
      ],
      "model": [
       "My room has a turtle picture and a model reef. Visitors can learn how sea animals find shelter.",
       "Phòng có tranh rùa và rạn mô hình; khách học nơi trú của sinh vật biển."
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Ocean discovery room.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Phòng khám phá đại dương."
      ]
     },
     {
      "id": "castle-aquarium-1",
      "prompt": [
       "Ask Ariel how visitors can protect a real reef.",
       "Hỏi Ariel cách khách bảo vệ rạn thật."
      ],
      "model": [
       "How can we visit a real reef carefully? I think we should leave the coral where it grows.",
       "Mình thăm rạn thật cẩn thận thế nào? Mình nên để san hô nơi nó sống."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Ocean discovery room.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Phòng khám phá đại dương."
      ]
     },
     {
      "id": "castle-aquarium-2",
      "prompt": [
       "Give a short guided tour of your new ocean room.",
       "Dẫn tham quan ngắn phòng đại dương."
      ],
      "model": [
       "This way, please. Here is our model reef, and this sign explains how to keep the sea clean.",
       "Mời lối này. Đây rạn mô hình; biển giải thích giữ biển sạch."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Ocean discovery room.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Phòng khám phá đại dương."
      ]
     }
    ]
   },
   {
    "id": "castle-garden",
    "title": [
     "Moon garden and fountain",
     "Vườn trăng và đài phun"
    ],
    "npc": "Jasmine",
    "story": [
     "Jasmine and Bông plan a moon garden with a wide path, flowers and a fountain. They leave room for everyone to explore.",
     "Jasmine và Bông vẽ vườn trăng với lối rộng, hoa, đài phun; chừa chỗ cho mọi người khám phá."
    ],
    "fact": [
     "An accessible path helps more people enjoy a place.",
     "Lối tiếp cận thuận tiện giúp nhiều người tận hưởng nơi chốn."
    ],
    "build": [
     "Moon garden and fountain",
     "Vườn trăng và đài phun"
    ],
    "quiz": {
     "q": [
      "Why leave a wide path?",
      "Vì sao chừa lối rộng?"
     ],
     "options": [
      [
       "To help everyone move around",
       "Để mọi người di chuyển"
      ],
      [
       "To stop visitors entering",
       "Để chặn khách"
      ],
      [
       "To hide all flowers",
       "Để giấu hoa"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "castle-garden-0",
      "prompt": [
       "Explain the route from your gate to the moon fountain.",
       "Chỉ đường từ cổng tới đài phun trăng."
      ],
      "model": [
       "Walk through the gate and follow the flower path. The moon fountain is beside the big tree.",
       "Qua cổng, theo đường hoa. Đài phun cạnh cây lớn."
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Moon garden and fountain.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Vườn trăng và đài phun."
      ]
     },
     {
      "id": "castle-garden-1",
      "prompt": [
       "Suggest one way to make the garden easier to explore.",
       "Đề xuất cách để vườn dễ khám phá."
      ],
      "model": [
       "Let us keep the path wide and add a clear sign. More visitors can enjoy the garden.",
       "Mình giữ lối rộng và biển rõ để nhiều khách tận hưởng vườn."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Moon garden and fountain.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Vườn trăng và đài phun."
      ]
     },
     {
      "id": "castle-garden-2",
      "prompt": [
       "Tell Jasmine what you would notice in the garden at night.",
       "Nói Jasmine con để ý gì trong vườn ban đêm."
      ],
      "model": [
       "I would look for the moon and listen to the fountain. I would stay with my family on the path.",
       "Mình ngắm trăng, nghe đài phun, đi cùng nhà trên đường."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Moon garden and fountain.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Vườn trăng và đài phun."
      ]
     }
    ]
   },
   {
    "id": "castle-workshop",
    "title": [
     "Teamwork workshop",
     "Xưởng hợp tác"
    ],
    "npc": "Mulan",
    "story": [
     "Mulan helps the team organise a safe pretend building workshop. Each helper chooses a job and checks the model together.",
     "Mulan giúp sắp xưởng xây mô hình an toàn. Mỗi bạn chọn việc rồi cùng kiểm tra."
    ],
    "fact": [
     "Sharing jobs works best when we listen to each person’s needs.",
     "Chia việc tốt khi nghe nhu cầu mỗi người."
    ],
    "build": [
     "Teamwork workshop",
     "Xưởng hợp tác"
    ],
    "quiz": {
     "q": [
      "What should a team do before dividing jobs?",
      "Trước chia việc đội nên làm gì?"
     ],
     "options": [
      [
       "Ignore everyone",
       "Bỏ qua mọi người"
      ],
      [
       "Listen to each person",
       "Nghe mỗi người"
      ],
      [
       "Choose only the loudest friend",
       "Chỉ chọn bạn nói to"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "castle-workshop-0",
      "prompt": [
       "Offer Mulan one workshop job you would enjoy doing.",
       "Đề nghị Mulan việc xưởng con thích."
      ],
      "model": [
       "I would like to draw the castle model. Could someone help me measure the paper pieces?",
       "Mình muốn vẽ mẫu lâu đài. Ai giúp đo mảnh giấy nhé?"
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Teamwork workshop.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Xưởng hợp tác."
      ]
     },
     {
      "id": "castle-workshop-1",
      "prompt": [
       "Encourage a teammate whose model did not work yet.",
       "Động viên bạn có mô hình chưa thành công."
      ],
      "model": [
       "We can try another shape together. Your first test helped us see what to change.",
       "Mình cùng thử hình khác. Lần đầu giúp thấy điều cần đổi."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Teamwork workshop.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Xưởng hợp tác."
      ]
     },
     {
      "id": "castle-workshop-2",
      "prompt": [
       "Explain how your building team can check the finished model.",
       "Giải thích đội kiểm tra mô hình xong thế nào."
      ],
      "model": [
       "We can compare it with our plan and ask each helper to check one part.",
       "Mình so với bản vẽ, nhờ mỗi bạn kiểm tra một phần."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Teamwork workshop.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Xưởng hợp tác."
      ]
     }
    ]
   },
   {
    "id": "castle-hall",
    "title": [
     "Royal dining hall",
     "Đại sảnh bữa tối"
    ],
    "npc": "Tiana",
    "story": [
     "Tiana helps prepare a welcome dinner for Belle, Beast and the whole team. Bông completes the hall by planning seats and listening to guests.",
     "Tiana giúp chuẩn bị bữa tối chào Belle, Beast, cả đội. Bông hoàn thành sảnh bằng xếp chỗ, nghe khách."
    ],
    "fact": [
     "Guests may have different food needs. Ask before choosing for them.",
     "Khách có nhu cầu ăn khác nhau. Mình hỏi trước khi chọn thay."
    ],
    "build": [
     "Royal dining hall",
     "Đại sảnh bữa tối"
    ],
    "quiz": {
     "q": [
      "How can a host welcome different food needs?",
      "Chủ nhà đón nhu cầu ăn khác nhau thế nào?"
     ],
     "options": [
      [
       "Serve only the host’s favourite food",
       "Chỉ món chủ thích"
      ],
      [
       "Never ask guests",
       "Không hỏi khách"
      ],
      [
       "Ask guests what suits them",
       "Hỏi khách món phù hợp"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "castle-hall-0",
      "prompt": [
       "Invite Beast and Belle to dinner in your completed castle.",
       "Mời Beast và Belle ăn tối trong lâu đài đã xây."
      ],
      "model": [
       "Belle and Beast, would you join our welcome dinner? We saved seats for you and our building team.",
       "Belle, Beast cùng ăn tối nhé? Mình giữ chỗ cho hai bạn và đội xây."
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to Royal dining hall.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Đại sảnh bữa tối."
      ]
     },
     {
      "id": "castle-hall-1",
      "prompt": [
       "Ask Tiana for help planning a meal that suits the guests.",
       "Nhờ Tiana giúp món hợp khách."
      ],
      "model": [
       "Could we ask our guests about their food needs first? Then we can plan a meal together.",
       "Mình hỏi nhu cầu ăn trước nhé? Rồi cả đội lên bữa ăn."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to Royal dining hall.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Đại sảnh bữa tối."
      ]
     },
     {
      "id": "castle-hall-2",
      "prompt": [
       "Give a short thank-you speech about the castle your team built.",
       "Nói cảm ơn ngắn về lâu đài đội đã xây."
      ],
      "model": [
       "Thank you for building this castle with me. Every room holds a different idea from our team.",
       "Cảm ơn xây lâu đài với mình. Mỗi phòng giữ ý khác của đội."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to Royal dining hall.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Đại sảnh bữa tối."
      ]
     }
    ]
   }
  ],
  "realm": "fairy"
 },
 {
  "id": "bong-town",
  "title": [
   "Bông’s Everyday Adventures",
   "Thế giới Bông · Gõ từ và kể chuyện"
  ],
  "cast": "Bunny · Bông and friends",
  "art": 12,
  "colour": "#57a999",
  "intro": [
   "Six lively places connect words to everyday conversations. Build a scene by speaking, then practise its spelling with pictures, clues and fresh examples.",
   "Sáu nơi sinh động nối từ với hội thoại hằng ngày. Con xây cảnh bằng nói rồi luyện gõ với tranh, gợi ý và ví dụ mới."
  ],
  "missions": [
   {
    "id": "town-kitchen",
    "title": [
     "The rainbow kitchen",
     "Bếp cầu vồng"
    ],
    "npc": "Bunny",
    "story": [
     "We plan a colourful breakfast with fruit, bread and a drink.",
     "Mình chuẩn bị bữa sáng nhiều màu có quả, bánh, đồ uống."
    ],
    "fact": [
     "Ask about food needs before sharing a snack.",
     "Hỏi nhu cầu ăn trước khi chia đồ ăn."
    ],
    "build": [
     "The rainbow kitchen",
     "Bếp cầu vồng"
    ],
    "quiz": {
     "q": [
      "What should you do before sharing food?",
      "Trước chia đồ ăn nên làm gì?"
     ],
     "options": [
      [
       "Ask what your friend can eat",
       "Hỏi bạn ăn được gì"
      ],
      [
       "Hide every plate",
       "Giấu mọi đĩa"
      ],
      [
       "Choose for everyone without asking",
       "Chọn thay hết"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "town-kitchen-0",
      "prompt": [
       "Describe a breakfast you would make for your friend.",
       "Tả bữa sáng con làm cho bạn."
      ],
      "model": [
       "I would make toast with banana slices. What would you like to drink?",
       "Mình làm bánh nướng với chuối. Bạn muốn uống gì?"
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to The rainbow kitchen.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Bếp cầu vồng."
      ]
     },
     {
      "id": "town-kitchen-1",
      "prompt": [
       "Ask for an ingredient politely in Bông’s kitchen.",
       "Xin nguyên liệu lịch sự ở bếp Bông."
      ],
      "model": [
       "Could I have two apples, please? I want to make a fruit salad for our team.",
       "Cho mình hai táo nhé? Mình làm salad quả cho đội."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to The rainbow kitchen.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Bếp cầu vồng."
      ]
     },
     {
      "id": "town-kitchen-2",
      "prompt": [
       "Explain two steps for preparing your pretend snack.",
       "Nói hai bước chuẩn bị món ăn giả."
      ],
      "model": [
       "First I wash the fruit with help. Then I arrange the pieces on a plate.",
       "Đầu tiên mình rửa quả với hỗ trợ. Rồi xếp miếng lên đĩa."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to The rainbow kitchen.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Bếp cầu vồng."
      ]
     }
    ]
   },
   {
    "id": "town-school",
    "title": [
     "The story school",
     "Trường kể chuyện"
    ],
    "npc": "Bunny",
    "story": [
     "At school, friends choose books and make a class story together.",
     "Ở trường, các bạn chọn sách và cùng làm truyện lớp."
    ],
    "fact": [
     "Classmates can share ideas in different ways.",
     "Bạn lớp có thể chia ý theo nhiều cách."
    ],
    "build": [
     "The story school",
     "Trường kể chuyện"
    ],
    "quiz": {
     "q": [
      "What helps a group story?",
      "Điều gì giúp truyện nhóm?"
     ],
     "options": [
      [
       "Only one person may speak",
       "Chỉ một người nói"
      ],
      [
       "Listen to everyone’s ideas",
       "Nghe ý mọi người"
      ],
      [
       "Throw away every picture",
       "Bỏ hết tranh"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "town-school-0",
      "prompt": [
       "Invite a shy classmate to add an idea to your story.",
       "Mời bạn rụt rè thêm ý cho truyện."
      ],
      "model": [
       "Would you like to choose our story animal? You could tell us or draw your idea.",
       "Bạn chọn con vật cho truyện nhé? Bạn nói hay vẽ ý cũng được."
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to The story school.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Trường kể chuyện."
      ]
     },
     {
      "id": "town-school-1",
      "prompt": [
       "Ask the teacher a question about your new class book.",
       "Hỏi cô về sách mới của lớp."
      ],
      "model": [
       "Could you explain this story title, please? I want to understand where the adventure starts.",
       "Cô giải thích tên truyện nhé? Con muốn hiểu chuyến đi bắt đầu đâu."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to The story school.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Trường kể chuyện."
      ]
     },
     {
      "id": "town-school-2",
      "prompt": [
       "Tell your team how you would organise a story corner.",
       "Kể đội cách sắp góc truyện."
      ],
      "model": [
       "I would put books on a low shelf and cushions beside the window. Everyone could choose a comfortable spot.",
       "Mình đặt sách kệ thấp, đệm cạnh cửa. Ai cũng chọn chỗ dễ chịu."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to The story school.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Trường kể chuyện."
      ]
     }
    ]
   },
   {
    "id": "town-pets",
    "title": [
     "The caring pet clinic",
     "Phòng khám thú cưng"
    ],
    "npc": "Bunny",
    "story": [
     "A pretend pet clinic helps friends practise asking a vet for advice.",
     "Phòng khám giả giúp các bạn tập hỏi bác sĩ thú y."
    ],
    "fact": [
     "A real animal’s health needs a qualified vet and a trusted adult.",
     "Sức khỏe thú thật cần bác sĩ thú y và người lớn tin cậy."
    ],
    "build": [
     "The caring pet clinic",
     "Phòng khám thú cưng"
    ],
    "quiz": {
     "q": [
      "Who should advise about a sick pet?",
      "Ai tư vấn thú bị bệnh?"
     ],
     "options": [
      [
       "A random game character only",
       "Chỉ nhân vật game bất kỳ"
      ],
      [
       "A toy robot only",
       "Chỉ rô-bốt đồ chơi"
      ],
      [
       "A qualified vet with an adult",
       "Bác sĩ thú y cùng người lớn"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "town-pets-0",
      "prompt": [
       "Describe your pretend pet and ask a vet for guidance.",
       "Tả thú giả và nhờ bác sĩ hướng dẫn."
      ],
      "model": [
       "Our pretend puppy is tired today. Could you help us understand what a puppy needs?",
       "Chó con giả mệt hôm nay. Bác sĩ giúp hiểu chó cần gì nhé?"
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to The caring pet clinic.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Phòng khám thú cưng."
      ]
     },
     {
      "id": "town-pets-1",
      "prompt": [
       "Explain how you would approach an unfamiliar animal.",
       "Nói cách con đến gần thú chưa quen."
      ],
      "model": [
       "I would ask its owner first and give the animal space. I would not pull its tail.",
       "Mình hỏi chủ trước, cho thú không gian và không kéo đuôi."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to The caring pet clinic.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Phòng khám thú cưng."
      ]
     },
     {
      "id": "town-pets-2",
      "prompt": [
       "Tell a teammate two ways to care for a pet responsibly.",
       "Nói hai cách chăm thú có trách nhiệm."
      ],
      "model": [
       "We should learn what our pet needs and ask an adult to help. We can keep its space clean and comfortable.",
       "Mình học thú cần gì, nhờ người lớn. Mình giữ chỗ nó sạch, dễ chịu."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to The caring pet clinic.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Phòng khám thú cưng."
      ]
     }
    ]
   },
   {
    "id": "town-boutique",
    "title": [
     "The creative boutique",
     "Tiệm thời trang sáng tạo"
    ],
    "npc": "Bunny",
    "story": [
     "Friends design outfits for different weather and activities.",
     "Các bạn thiết kế đồ cho thời tiết, hoạt động khác nhau."
    ],
    "fact": [
     "Comfort and the weather can help us choose clothes.",
     "Thoải mái và thời tiết giúp chọn đồ."
    ],
    "build": [
     "The creative boutique",
     "Tiệm thời trang sáng tạo"
    ],
    "quiz": {
     "q": [
      "Which outfit suits a rainy walk?",
      "Đồ nào hợp đi mưa?"
     ],
     "options": [
      [
       "A raincoat and suitable boots",
       "Áo mưa, bốt phù hợp"
      ],
      [
       "Only a paper hat",
       "Chỉ mũ giấy"
      ],
      [
       "A swimming costume in cold rain",
       "Đồ bơi giữa mưa lạnh"
      ]
     ],
     "correct": 0
    },
    "turns": [
     {
      "id": "town-boutique-0",
      "prompt": [
       "Tell a shopkeeper what you need for a rainy day.",
       "Nói chủ tiệm con cần gì ngày mưa."
      ],
      "model": [
       "I need a raincoat that fits comfortably. Could I try the blue one with these boots?",
       "Mình cần áo mưa vừa, dễ chịu. Mình thử xanh với bốt này nhé?"
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to The creative boutique.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Tiệm thời trang sáng tạo."
      ]
     },
     {
      "id": "town-boutique-1",
      "prompt": [
       "Describe an outfit you designed and why you like it.",
       "Tả đồ con thiết kế, vì sao thích."
      ],
      "model": [
       "My outfit has a purple jacket and star shoes. I like it because I can move easily.",
       "Đồ có áo tím, giày sao. Mình thích vì dễ cử động."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to The creative boutique.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Tiệm thời trang sáng tạo."
      ]
     },
     {
      "id": "town-boutique-2",
      "prompt": [
       "Help a friend choose clothes without deciding for them.",
       "Giúp bạn chọn đồ mà không quyết thay."
      ],
      "model": [
       "Which colour do you prefer? We can compare two outfits, and you can choose the one you like.",
       "Bạn thích màu nào? Mình so hai bộ rồi bạn chọn bộ thích."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to The creative boutique.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Tiệm thời trang sáng tạo."
      ]
     }
    ]
   },
   {
    "id": "town-park",
    "title": [
     "The friendship playground",
     "Công viên tình bạn"
    ],
    "npc": "Bunny",
    "story": [
     "The team makes a playground with swings, a picnic bench and a quiet corner.",
     "Đội làm sân chơi có xích đu, ghế picnic, góc yên."
    ],
    "fact": [
     "Taking turns helps friends share equipment.",
     "Luân phiên giúp chia dụng cụ chơi."
    ],
    "build": [
     "The friendship playground",
     "Công viên tình bạn"
    ],
    "quiz": {
     "q": [
      "What helps everyone use one swing?",
      "Điều gì giúp mọi người dùng một xích đu?"
     ],
     "options": [
      [
       "Keep it all day",
       "Giữ cả ngày"
      ],
      [
       "Take turns",
       "Luân phiên"
      ],
      [
       "Push a waiting friend",
       "Đẩy bạn đang chờ"
      ]
     ],
     "correct": 1
    },
    "turns": [
     {
      "id": "town-park-0",
      "prompt": [
       "Invite a friend to choose a park activity with you.",
       "Mời bạn chọn hoạt động công viên."
      ],
      "model": [
       "Would you like to play on the slide or visit the quiet garden? We can choose together.",
       "Bạn chơi cầu trượt hay thăm vườn yên? Mình cùng chọn."
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to The friendship playground.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Công viên tình bạn."
      ]
     },
     {
      "id": "town-park-1",
      "prompt": [
       "Explain a fair plan for sharing one playground toy.",
       "Nói kế hoạch công bằng chia một đồ chơi sân."
      ],
      "model": [
       "You can have a turn first, and then it will be my turn. Let us agree on the plan before we begin.",
       "Bạn trước, rồi mình. Mình thống nhất trước khi chơi."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to The friendship playground.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Công viên tình bạn."
      ]
     },
     {
      "id": "town-park-2",
      "prompt": [
       "Describe a place where a friend could rest in your park.",
       "Tả nơi bạn nghỉ trong công viên."
      ],
      "model": [
       "There is a shady bench beside the flowers. You can sit there when you need a quiet break.",
       "Có ghế bóng mát cạnh hoa. Bạn ngồi khi cần nghỉ yên."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to The friendship playground.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Công viên tình bạn."
      ]
     }
    ]
   },
   {
    "id": "town-farm",
    "title": [
     "The little learning farm",
     "Nông trại học hỏi"
    ],
    "npc": "Bunny",
    "story": [
     "At a pretend farm, Bông notices plants, animals and the changing weather.",
     "Ở trại giả, Bông để ý cây, con vật và thời tiết đổi."
    ],
    "fact": [
     "Plants need suitable light, water and space; different plants have different needs.",
     "Cây cần ánh sáng, nước, chỗ phù hợp; mỗi loại có nhu cầu khác."
    ],
    "build": [
     "The little learning farm",
     "Nông trại học hỏi"
    ],
    "quiz": {
     "q": [
      "What should you check before watering a plant?",
      "Trước tưới nên kiểm tra gì?"
     ],
     "options": [
      [
       "Only the pot colour",
       "Chỉ màu chậu"
      ],
      [
       "Your shoe size",
       "Cỡ giày mình"
      ],
      [
       "What that plant needs",
       "Loại cây ấy cần gì"
      ]
     ],
     "correct": 2
    },
    "turns": [
     {
      "id": "town-farm-0",
      "prompt": [
       "Tell a farmer what you noticed in the vegetable garden.",
       "Nói nông dân điều con thấy ở vườn rau."
      ],
      "model": [
       "I noticed tiny green leaves beside the carrots. Could you tell me which plant they belong to?",
       "Mình thấy lá nhỏ cạnh cà rốt. Cho mình biết cây gì nhé?"
      ],
      "reply": [
       "Your idea has a place in our plan. Shall we explore one more detail together? Our next idea belongs to The little learning farm.",
       "Ý của con có chỗ trong kế hoạch. Mình cùng khám phá thêm một chi tiết nhé? Ý tiếp theo của đội dành cho Nông trại học hỏi."
      ]
     },
     {
      "id": "town-farm-1",
      "prompt": [
       "Ask how to help care for one plant on the farm.",
       "Hỏi cách giúp chăm một cây trong trại."
      ],
      "model": [
       "How much water does this plant need today? I would like to help without giving it too much.",
       "Cây cần nước bao nhiêu hôm nay? Mình muốn giúp mà không quá tay."
      ],
      "reply": [
       "Thank you for taking a speaking turn with me. Our team is ready for the next part of this adventure. Our next idea belongs to The little learning farm.",
       "Cảm ơn con đã dành lượt nói cùng mình. Đội sẵn sàng cho phần phiêu lưu tiếp. Ý tiếp theo của đội dành cho Nông trại học hỏi."
      ]
     },
     {
      "id": "town-farm-2",
      "prompt": [
       "Describe a farm morning using two things you can see or hear.",
       "Tả sáng nông trại bằng hai điều thấy hoặc nghe."
      ],
      "model": [
       "I can see sunshine on the garden and hear birds near the tree. Our team is ready to check the plants.",
       "Mình thấy nắng trên vườn, nghe chim gần cây. Đội sẵn kiểm tra cây."
      ],
      "reply": [
       "We have collected three speaking memories for this place. Listen again whenever you want, then help our world grow! Our next idea belongs to The little learning farm.",
       "Mình đã giữ ba kỷ niệm luyện nói ở đây. Con nghe lại khi muốn rồi giúp thế giới lớn lên nhé! Ý tiếp theo của đội dành cho Nông trại học hỏi."
      ]
     }
    ]
   }
  ],
  "realm": "bong"
 }
];
applyBongWorldSettings(storyBooks);
