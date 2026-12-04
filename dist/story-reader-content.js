// Short, independently worded bilingual retellings and original learning adventures.
// Pocahontas here is explicitly a fictional animated character, not a biography.
const page = (en, vi, character, word, meaning) => ({ en, vi, character, key: [word, meaning] });
const question = (en, vi, options, correct, explanationEn, explanationVi) => ({
  q: [en, vi], options, correct, explanation: [explanationEn, explanationVi],
});

export const storyEditions = {
  "rose-castle": {
    title: ["Belle and the Enchanted Rose", "Belle và bông hồng bị phù phép"], colour: "#F5B728",
    pages: [
      page("Belle comes to an enchanted castle to help her father. She meets Beast, who has forgotten how to welcome a guest.", "Belle đến một lâu đài bị phù phép để giúp cha. Cô gặp Beast, người đã quên cách chào đón một vị khách.", "belle", "guest", "vị khách"),
      page("Under a glass cover, a magic rose slowly loses its petals. Beast must learn to love and be loved before the last petal falls.", "Dưới nắp kính, bông hồng phép thuật dần rụng cánh. Beast phải học cách yêu thương và được yêu thương trước khi cánh cuối cùng rơi xuống.", "beast", "petal", "cánh hoa"),
      page("At first, Beast gives orders. Belle asks him to speak kindly, and he begins to listen and ask instead.", "Ban đầu, Beast ra lệnh. Belle đề nghị bạn nói năng tử tế, rồi bạn bắt đầu lắng nghe và hỏi thay vì ra lệnh.", "belle", "kindly", "một cách tử tế"),
      page("Belle and Beast read books and share meals. When Belle misses her father, Beast lets her leave, although he feels sad.", "Belle và Beast đọc sách, dùng bữa cùng nhau. Khi Belle nhớ cha, Beast để cô ra về, dù bạn thấy buồn.", "beast", "share", "chia sẻ"),
      page("Belle returns because she cares about Beast. She tells him that she loves him just as the last rose petal falls.", "Belle trở lại vì quan tâm đến Beast. Cô nói rằng mình yêu bạn đúng lúc cánh hồng cuối cùng rơi xuống.", "belle", "returns", "trở lại"),
      page("The curse lifts, and Beast becomes a prince again. Belle and her friends celebrate the kindness and freedom they have learned to share.", "Lời nguyền được hóa giải, và Beast lại trở thành hoàng tử. Belle cùng các bạn mừng lòng tốt và sự tự do mà họ đã học cách chia sẻ.", "beast", "kindness", "lòng tốt"),
    ],
    questions: [
      question("What does Beast learn?", "Beast học được điều gì?", [["To hide every book", "Giấu mọi cuốn sách"], ["To listen and care", "Lắng nghe và quan tâm"], ["To give more orders", "Ra thêm mệnh lệnh"]], 1, "Beast learns to listen, speak kindly and care about Belle.", "Beast học cách lắng nghe, nói tử tế và quan tâm đến Belle."),
      question("Why does Belle return?", "Vì sao Belle trở lại?", [["She cares about Beast", "Cô quan tâm đến Beast"], ["She wants the glass cover", "Cô muốn chiếc nắp kính"], ["She loses a shoe", "Cô mất một chiếc giày"]], 0, "Belle returns because she cares about Beast.", "Belle trở lại vì cô quan tâm đến Beast."),
      question("What happens at the end?", "Điều gì xảy ra ở cuối truyện?", [["The castle loses its books", "Lâu đài mất hết sách"], ["Belle forgets her father", "Belle quên cha mình"], ["The curse lifts", "Lời nguyền được hóa giải"]], 2, "The curse lifts, and Beast becomes a prince again.", "Lời nguyền được hóa giải, và Beast lại thành hoàng tử."),
    ],
  },
  cinderella: {
    title: ["Cinderella and the Glass Slipper", "Lọ Lem và chiếc giày thủy tinh"], colour: "#37B9F3",
    pages: [
      page("Cinderella works hard at home while her stepfamily prepares for a royal ball. She wishes she could join the music and dancing too.", "Lọ Lem làm việc vất vả ở nhà khi gia đình kế chuẩn bị dự dạ hội hoàng gia. Cô cũng ước được nghe nhạc và khiêu vũ.", "cinderella", "ball", "dạ hội"),
      page("A fairy godmother offers to help Cinderella. With magic, she makes a carriage and a dress, and gives Cinderella glass slippers.", "Bà tiên đỡ đầu ngỏ ý giúp Lọ Lem. Bằng phép thuật, bà tạo xe ngựa, váy và tặng cô đôi giày thủy tinh.", "fairy-godmother", "carriage", "xe ngựa"),
      page("The fairy explains that the magic ends at midnight. Cinderella thanks her, remembers the time, and travels to the palace.", "Bà tiên giải thích rằng phép thuật hết hiệu lực lúc nửa đêm. Lọ Lem cảm ơn, ghi nhớ thời gian rồi đến cung điện.", "cinderella", "midnight", "nửa đêm"),
      page("At the ball, Cinderella and the prince enjoy talking and dancing together. When the clock strikes midnight, she hurries away and loses one slipper.", "Ở dạ hội, Lọ Lem và hoàng tử vui vẻ trò chuyện, khiêu vũ. Khi đồng hồ điểm nửa đêm, cô vội đi và mất một chiếc giày.", "cinderella", "slipper", "chiếc giày"),
      page("The prince searches for the guest with the glass slipper. Cinderella asks to try it, and the little shoe fits her foot.", "Hoàng tử tìm vị khách có chiếc giày thủy tinh. Lọ Lem xin thử giày, và chiếc giày nhỏ vừa chân cô.", "cinderella", "fits", "vừa vặn"),
      page("Cinderella shows the other slipper and tells her story. She chooses a new life at the palace, where her voice matters.", "Lọ Lem đưa ra chiếc giày còn lại và kể chuyện của mình. Cô chọn cuộc sống mới ở cung điện, nơi tiếng nói của cô được coi trọng.", "cinderella", "chooses", "lựa chọn"),
    ],
    questions: [
      question("Who helps Cinderella go to the ball?", "Ai giúp Lọ Lem đến dạ hội?", [["The palace clock", "Chiếc đồng hồ cung điện"], ["A forest bird", "Một chú chim rừng"], ["A fairy godmother", "Bà tiên đỡ đầu"]], 2, "The fairy godmother makes a carriage and a dress.", "Bà tiên đỡ đầu tạo xe ngựa và váy."),
      question("Why does Cinderella leave quickly?", "Vì sao Lọ Lem rời đi vội vã?", [["The magic ends at midnight", "Phép thuật hết lúc nửa đêm"], ["The music is too quiet", "Âm nhạc quá nhỏ"], ["She wants to find a bird", "Cô muốn tìm một chú chim"]], 0, "The fairy says that the magic ends at midnight.", "Bà tiên nói phép thuật hết hiệu lực lúc nửa đêm."),
      question("What helps the prince find Cinderella?", "Điều gì giúp hoàng tử tìm được Lọ Lem?", [["A book of maps", "Một cuốn sách bản đồ"], ["The glass slipper", "Chiếc giày thủy tinh"], ["A garden seed", "Một hạt giống trong vườn"]], 1, "The glass slipper fits Cinderella, and she has the other one.", "Chiếc giày thủy tinh vừa chân Lọ Lem, và cô có chiếc còn lại."),
    ],
  },
  "snow-white": {
    title: ["Snow White and the City of Lights", "Bạch Tuyết và thành phố ánh sáng"], colour: "#F25A76",
    pages: [
      { ...page("Princess Snow White lives in a bright city palace. The Queen asks her magic mirror, “Who is the kindest in the city?” The mirror says, “Snow White!”", "Công chúa Bạch Tuyết sống trong cung điện rực rỡ giữa thành phố. Hoàng hậu hỏi gương thần: “Ai tốt bụng nhất thành phố?” Gương đáp: “Bạch Tuyết!”", "snow-white", "mirror", "chiếc gương"), sectionTitle: ["1. The City Palace Mirror 🪞🏙️", "1. Gương thần trong cung điện"], image: "assets/fairy-stories/snow-white-city-page-1.webp", imageAlt: ["Snow White and the Queen stand before a glowing magic mirror in a city palace, with rooftops outside."], storyCharacter: "Snow White & the Queen", vocabulary: [["mirror", "chiếc gương thần"], ["palace", "cung điện"]] },
      { ...page("The Queen asks a kind city gardener to walk with Snow White to the flower market. They ride a little tram through the busy square. Snow White loves the bright shops.", "Hoàng hậu nhờ người làm vườn tốt bụng đi cùng Bạch Tuyết đến chợ hoa. Họ đi xe điện qua quảng trường nhộn nhịp. Bạch Tuyết thích những cửa hàng rực rỡ.", "snow-white", "tram", "xe điện"), sectionTitle: ["2. A Tram to the Flower Market 🚋🌷", "2. Xe điện đến chợ hoa"], image: "assets/fairy-stories/snow-white-city-page-2.webp", imageAlt: ["Snow White and a friendly gardener explore a colorful city square beside a tram and flower market."], storyCharacter: "Snow White & a city gardener", vocabulary: [["tram", "xe điện"], ["market", "khu chợ"]] },
      { ...page("Snow White finds a cosy home above a little city workshop. Seven friendly dwarf friends welcome her. They share warm soup and tell funny stories after work.", "Bạch Tuyết tìm được ngôi nhà ấm cúng phía trên một xưởng nhỏ trong thành phố. Bảy người bạn chú lùn vui vẻ đón cô. Họ cùng ăn súp nóng và kể chuyện vui sau giờ làm.", "snow-white", "workshop", "xưởng"), sectionTitle: ["3. Friends Above the Workshop 🛠️🏠", "3. Những người bạn ở trên xưởng"], image: "assets/fairy-stories/snow-white-city-page-3.webp", imageAlt: ["Snow White shares a cosy meal with seven friendly dwarf friends in their colorful city workshop home."], storyCharacter: "Snow White & the Seven Dwarf Friends", vocabulary: [["workshop", "xưởng"], ["friends", "những người bạn"]] },
      { ...page("The Queen wears a fruit seller's hat and visits the market. She offers Snow White a shiny red apple. One tiny bite brings a magic sleep, and her friends quickly call for help.", "Hoàng hậu đội mũ người bán hoa quả đến chợ. Bà mời Bạch Tuyết một quả táo đỏ bóng. Một miếng cắn nhỏ khiến cô ngủ say vì phép thuật, các bạn vội gọi người giúp đỡ.", "snow-white", "apple", "quả táo"), sectionTitle: ["4. The Apple at the Market 🍎🧺", "4. Quả táo ở khu chợ"], image: "assets/fairy-stories/snow-white-city-page-4.webp", imageAlt: ["A disguised fruit seller offers Snow White a red apple at a city market."], storyCharacter: "Snow White & the Queen", vocabulary: [["seller", "người bán hàng"], ["apple", "quả táo"]] },
      { ...page("Snow White's friends take her to the bright neighborhood clinic. A kind doctor checks her, and everyone stays close. The magic sleep ends when they sing her happy city song.", "Các bạn đưa Bạch Tuyết đến phòng khám sáng sủa trong khu phố. Bác sĩ tốt bụng thăm khám, mọi người ở bên cô. Giấc ngủ phép thuật kết thúc khi họ cùng hát bài ca vui của thành phố.", "snow-white", "clinic", "phòng khám"), sectionTitle: ["5. A Visit to the City Clinic 🏥💛", "5. Đến phòng khám thành phố"], image: "assets/fairy-stories/snow-white-city-page-5.webp", imageAlt: ["A kind doctor cares for Snow White while her friends gather around her in a bright neighborhood clinic."], storyCharacter: "Snow White, friends & the Doctor", vocabulary: [["clinic", "phòng khám"], ["doctor", "bác sĩ"]] },
      { ...page("Snow White wakes up with her friends beside her. The whole city celebrates in the sunny plaza. She waves to the kind neighbors and starts a new adventure with her friends.", "Bạch Tuyết tỉnh dậy, các bạn vẫn ở bên cô. Cả thành phố cùng ăn mừng ở quảng trường đầy nắng. Cô vẫy chào những người hàng xóm tốt bụng và bắt đầu hành trình mới cùng bạn bè.", "snow-white", "celebrate", "ăn mừng"), sectionTitle: ["6. A Happy Plaza Celebration 🎈🎉", "6. Lễ hội vui ở quảng trường"], image: "assets/fairy-stories/snow-white-city-page-6.webp", imageAlt: ["Snow White celebrates with her friends in a colorful city plaza beside a decorated blue carriage."], storyCharacter: "Snow White & her city friends", vocabulary: [["wake up", "tỉnh dậy"], ["celebrate", "ăn mừng"]], dialogue: [
        { speaker: ["The Prince", "Hoàng tử"], en: "Are you safe now?", vi: "Bây giờ nàng đã an toàn chưa?" },
        { speaker: ["Snow White", "Bạch Tuyết"], en: "Yes. My friends helped me.", vi: "Vâng. Các bạn đã giúp tôi." },
        { speaker: ["The Prince", "Hoàng tử"], en: "Do you like our city?", vi: "Bạn có thích thành phố của chúng tôi không?" },
        { speaker: ["Snow White", "Bạch Tuyết"], en: "Yes! It is bright and kind.", vi: "Có! Nơi đây rực rỡ và thân thiện." },
      ] },
    ],
    questions: [
      question("What does the Queen use?", "Hoàng hậu dùng gì?", [["A magic mirror", "Một chiếc gương thần"], ["A blue boat", "Một chiếc thuyền xanh"], ["A flower basket", "Một giỏ hoa"]], 0, "The Queen asks her magic mirror a question.", "Hoàng hậu hỏi chiếc gương thần."),
      question("How do Snow White and the gardener travel?", "Bạch Tuyết và người làm vườn đi bằng gì?", [["By tram", "Bằng xe điện"], ["By boat", "Bằng thuyền"], ["By rocket", "Bằng tên lửa"]], 0, "They ride a little tram through the city square.", "Họ đi xe điện nhỏ qua quảng trường thành phố."),
      question("Where do Snow White's friends take her?", "Các bạn đưa Bạch Tuyết đến đâu?", [["The neighborhood clinic", "Phòng khám trong khu phố"], ["A mountain cave", "Hang trên núi"], ["A spaceship", "Tàu vũ trụ"]], 0, "Her friends take her to a kind doctor at the city clinic.", "Các bạn đưa cô đến gặp bác sĩ tốt bụng ở phòng khám thành phố."),
    ],
  },
  rapunzel: {
    title: ["Rapunzel Beyond the Tower", "Rapunzel bước ra khỏi ngọn tháp"], colour: "#B975F2",
    pages: [
      page("Rapunzel grows up in a tower with no door. Gothel keeps her there, but Rapunzel dreams of discovering the world outside.", "Rapunzel lớn lên trong ngọn tháp không có cửa. Gothel giữ cô ở đó, nhưng Rapunzel mơ khám phá thế giới bên ngoài.", "rapunzel", "tower", "ngọn tháp"),
      page("Rapunzel has very long hair and loves to sing by the window. A prince hears her song and asks to visit.", "Rapunzel có mái tóc rất dài và thích hát bên cửa sổ. Một hoàng tử nghe tiếng hát và xin đến thăm.", "rapunzel", "window", "cửa sổ"),
      page("Rapunzel lets down her hair so the prince can climb up. They talk about the world and plan to leave the tower together.", "Rapunzel thả tóc xuống để hoàng tử leo lên. Họ trò chuyện về thế giới và lên kế hoạch cùng rời ngọn tháp.", "rapunzel", "plan", "kế hoạch"),
      page("Gothel discovers their plan and takes Rapunzel far away. Rapunzel keeps singing, and the prince travels through the land to find her.", "Gothel phát hiện kế hoạch và đưa Rapunzel đi xa. Rapunzel vẫn hát, còn hoàng tử đi khắp miền đất để tìm cô.", "rapunzel", "find", "tìm thấy"),
      page("One day, the prince hears a familiar song. He follows the sound and finds Rapunzel, who is free from the tower at last.", "Một ngày, hoàng tử nghe bài hát quen thuộc. Chàng đi theo tiếng hát và tìm thấy Rapunzel, người cuối cùng đã thoát khỏi ngọn tháp.", "rapunzel", "free", "tự do"),
      { ...page("Rapunzel chooses to travel with her friend and build a new home. Now she can open her own door and explore.", "Rapunzel chọn đi cùng bạn và xây mái nhà mới. Giờ cô có thể tự mở cửa nhà mình và khám phá.", "rapunzel", "explore", "khám phá"), dialogue: [
        { speaker: ["The Prince", "Hoàng tử"], en: "Would you like to explore the garden?", vi: "Bạn muốn khám phá khu vườn không?" },
        { speaker: ["Rapunzel", "Rapunzel"], en: "Yes. I want to see the flowers.", vi: "Có. Mình muốn ngắm những bông hoa." },
        { speaker: ["The Prince", "Hoàng tử"], en: "Which path shall we choose?", vi: "Chúng ta nên chọn lối nào?" },
        { speaker: ["Rapunzel", "Rapunzel"], en: "The sunny path by the pond.", vi: "Lối ngập nắng cạnh ao nhé." },
      ] },
    ],
    questions: [
      question("What does Rapunzel want?", "Rapunzel muốn điều gì?", [["To stay alone forever", "Ở một mình mãi mãi"], ["To hide every window", "Che mọi cửa sổ"], ["To explore the outside world", "Khám phá thế giới bên ngoài"]], 2, "Rapunzel dreams of discovering the world outside her tower.", "Rapunzel mơ khám phá thế giới bên ngoài ngọn tháp."),
      question("How does the prince find Rapunzel again?", "Hoàng tử tìm lại Rapunzel bằng cách nào?", [["He follows a carriage", "Chàng đi theo xe ngựa"], ["He hears her song", "Chàng nghe tiếng hát của cô"], ["He reads a menu", "Chàng đọc thực đơn"]], 1, "The prince hears Rapunzel singing and follows the sound.", "Hoàng tử nghe Rapunzel hát và đi theo tiếng hát."),
      question("What changes for Rapunzel at the end?", "Điều gì thay đổi với Rapunzel ở cuối truyện?", [["She can choose and explore", "Cô được lựa chọn và khám phá"], ["She loses every friend", "Cô mất mọi người bạn"], ["She must close every door", "Cô phải đóng mọi cửa"]], 0, "Rapunzel is free to choose a new home and explore.", "Rapunzel được tự do chọn nhà mới và khám phá."),
    ],
  },
  "sleeping-beauty": {
    title: ["Aurora and the Waking Castle", "Aurora và lâu đài thức giấc"], colour: "#F17CC2",
    pages: [
      page("When Princess Aurora is born, fairies bring gifts to the castle. One angry fairy places a spell on a spinning wheel.", "Khi công chúa Aurora chào đời, các nàng tiên mang quà đến lâu đài. Một nàng tiên giận dữ đặt lời nguyền lên bánh xe quay sợi.", "aurora", "fairies", "những nàng tiên"),
      page("A kind fairy changes the spell to a long sleep. She promises that Aurora and the castle will wake one day.", "Một nàng tiên tốt bụng đổi lời nguyền thành giấc ngủ dài. Nàng hứa rằng một ngày Aurora và lâu đài sẽ thức giấc.", "luna", "spell", "phép thuật; lời nguyền"),
      page("Years later, Aurora finds a spinning wheel in a quiet room. She touches its spindle, and the sleeping spell begins.", "Nhiều năm sau, Aurora tìm thấy bánh xe quay sợi trong căn phòng yên tĩnh. Cô chạm vào trục quay và phép ngủ bắt đầu.", "aurora", "spindle", "trục quay sợi"),
      page("Aurora sleeps, and the whole castle sleeps too. Roses grow around the walls while the fairies keep watch over everyone.", "Aurora ngủ, và cả lâu đài cũng ngủ. Hoa hồng mọc quanh tường trong khi các nàng tiên trông nom mọi người.", "aurora", "sleeps", "ngủ"),
      page("A hundred years pass, and the sleeping spell ends. A prince reaches the castle as Aurora and all her friends wake.", "Một trăm năm trôi qua, và phép ngủ kết thúc. Một hoàng tử đến lâu đài khi Aurora cùng tất cả bạn bè thức giấc.", "aurora", "hundred", "một trăm"),
      page("Aurora opens the garden gates and welcomes a new morning. With her friends beside her, she chooses to learn about the changed world.", "Aurora mở cổng vườn và đón buổi sáng mới. Có bạn bè bên cạnh, cô chọn tìm hiểu thế giới đã đổi thay.", "aurora", "morning", "buổi sáng"),
    ],
    questions: [
      question("How does the kind fairy help Aurora?", "Nàng tiên tốt bụng giúp Aurora thế nào?", [["She closes the garden forever", "Nàng đóng vườn mãi mãi"], ["She changes the spell to sleep", "Nàng đổi lời nguyền thành giấc ngủ"], ["She takes every gift away", "Nàng lấy đi mọi món quà"]], 1, "The kind fairy changes the spell to a long sleep.", "Nàng tiên tốt bụng đổi lời nguyền thành giấc ngủ dài."),
      question("Who sleeps with Aurora?", "Ai ngủ cùng Aurora?", [["Everyone in the castle", "Mọi người trong lâu đài"], ["Only a forest bird", "Chỉ một chú chim rừng"], ["Only the visiting prince", "Chỉ hoàng tử đến thăm"]], 0, "The whole castle sleeps while the fairies keep watch.", "Cả lâu đài ngủ trong khi các nàng tiên trông nom."),
      question("What happens when the spell ends?", "Điều gì xảy ra khi phép thuật kết thúc?", [["The castle disappears", "Lâu đài biến mất"], ["The roses become glass", "Hoa hồng biến thành thủy tinh"], ["Aurora and her friends wake", "Aurora và các bạn thức giấc"]], 2, "Aurora and all her friends wake after a hundred years.", "Aurora và tất cả bạn bè thức giấc sau một trăm năm."),
    ],
  },
  "elsa-palace": {
    title: ["Elsa, Anna and a Loving Choice", "Elsa, Anna và lựa chọn yêu thương"], colour: "#2CC6E9",
    pages: [
      page("Elsa can make snow and ice with her hands. She loves her sister Anna, but worries that her magic could hurt someone.", "Elsa có thể tạo tuyết và băng bằng đôi tay. Cô yêu em gái Anna, nhưng lo phép thuật có thể làm ai đó bị thương.", "elsa", "ice", "băng"),
      page("When Elsa becomes queen, her secret magic surprises everyone. Afraid and upset, she leaves the kingdom and builds an ice palace.", "Khi Elsa trở thành nữ hoàng, phép thuật bí mật của cô khiến mọi người ngạc nhiên. Sợ hãi và buồn bã, cô rời vương quốc, xây cung điện băng.", "elsa", "palace", "cung điện"),
      page("Snow covers the kingdom in summer. Anna travels through the cold to find Elsa and ask her to come home.", "Tuyết phủ vương quốc giữa mùa hè. Anna đi qua giá lạnh để tìm Elsa và mời chị trở về nhà.", "anna", "summer", "mùa hè"),
      page("Anna reaches the palace, but Elsa still feels afraid. An accident with the magic leaves Anna needing a true act of love.", "Anna đến cung điện, nhưng Elsa vẫn sợ hãi. Một tai nạn phép thuật khiến Anna cần một hành động yêu thương thật lòng.", "anna", "love", "tình yêu thương"),
      page("Anna chooses to protect her sister, even when she needs help herself. Her loving choice breaks the cold spell around her.", "Anna chọn bảo vệ chị, ngay cả khi bản thân cũng cần giúp đỡ. Lựa chọn yêu thương ấy phá bỏ phép lạnh bao quanh cô.", "anna", "protect", "bảo vệ"),
      page("Elsa understands that love can guide her magic. She brings back summer, and the sisters open their home to their friends.", "Elsa hiểu rằng tình yêu thương có thể dẫn dắt phép thuật. Cô mang mùa hè trở lại, và hai chị em mở cửa đón bạn bè.", "elsa", "sisters", "hai chị em gái"),
    ],
    questions: [
      question("Why does Anna look for Elsa?", "Vì sao Anna đi tìm Elsa?", [["To hide her books", "Để giấu sách của chị"], ["To take her shoes", "Để lấy giày của chị"], ["To bring her home", "Để đưa chị về nhà"]], 2, "Anna travels to find Elsa and ask her to come home.", "Anna lên đường tìm Elsa và mời chị về nhà."),
      question("What helps break the cold spell?", "Điều gì giúp phá bỏ phép lạnh?", [["Anna protects her sister", "Anna bảo vệ chị gái"], ["Anna builds a tower", "Anna xây ngọn tháp"], ["Elsa hides a rose", "Elsa giấu bông hồng"]], 0, "Anna makes a loving choice to protect Elsa.", "Anna lựa chọn yêu thương để bảo vệ Elsa."),
      question("What does Elsa learn about her magic?", "Elsa học được gì về phép thuật của mình?", [["Books make it disappear", "Sách khiến phép thuật biến mất"], ["Love can guide it", "Tình yêu thương có thể dẫn dắt nó"], ["It needs more fear", "Nó cần thêm sợ hãi"]], 1, "Elsa understands that love can guide her magic.", "Elsa hiểu tình yêu thương có thể dẫn dắt phép thuật."),
    ],
  },
  "pocahontas-river": {
    title: ["Pocahontas and the Woodland Path", "Pocahontas và lối mòn trong rừng"], colour: "#23C58D",
    pages: [
      page("This is a fictional animated woodland story, not a biography. Pocahontas and her animal friends set out to find a quiet river path.", "Đây là truyện rừng hoạt hình hư cấu, không phải tiểu sử. Pocahontas và các bạn động vật lên đường tìm một lối mòn yên tĩnh bên sông.", "pocahontas", "fictional", "hư cấu"),
      page("By the river, Pocahontas sees branches across the path. Her friends want to rush ahead, but she stops to look carefully.", "Bên sông, Pocahontas thấy cành cây chắn lối. Các bạn muốn vội bước tiếp, nhưng cô dừng lại để quan sát kỹ.", "pocahontas", "path", "lối mòn"),
      page("A small nest rests among the branches. Pocahontas gives it space and asks her friends to find another way around.", "Một chiếc tổ nhỏ nằm giữa các cành cây. Pocahontas giữ khoảng cách và đề nghị các bạn tìm đường khác để vòng qua.", "pocahontas", "nest", "cái tổ"),
      page("The friends follow a wide path away from the nest. They listen to birds and notice leaves moving in the wind.", "Các bạn đi theo lối rộng cách xa chiếc tổ. Họ nghe tiếng chim và nhận ra những chiếc lá lay động trong gió.", "pocahontas", "listen", "lắng nghe"),
      page("Near the water, they find a good place to rest. Pocahontas shares a snack, and everyone gathers their things before leaving.", "Gần mặt nước, họ tìm được chỗ nghỉ phù hợp. Pocahontas chia đồ ăn nhẹ, rồi mọi người thu dọn đồ trước khi đi.", "pocahontas", "rest", "nghỉ ngơi"),
      page("They return home with a story about the nest. Their adventure shows that a careful choice can help friends and woodland animals.", "Họ trở về với câu chuyện về chiếc tổ. Chuyến đi cho thấy lựa chọn cẩn thận có thể giúp bạn bè và động vật trong rừng.", "pocahontas", "careful", "cẩn thận"),
    ],
    questions: [
      question("What kind of story is this?", "Đây là loại truyện gì?", [["A fictional woodland adventure", "Chuyến phiêu lưu trong rừng hư cấu"], ["A biography of a real person", "Tiểu sử một người có thật"], ["A guide to building rockets", "Hướng dẫn chế tạo tên lửa"]], 0, "The first page calls this a fictional animated story.", "Trang đầu gọi đây là truyện hoạt hình hư cấu."),
      question("Why do the friends take another path?", "Vì sao các bạn chọn lối khác?", [["To find a glass slipper", "Để tìm giày thủy tinh"], ["To give the nest space", "Để giữ khoảng cách với chiếc tổ"], ["To wake a sleeping castle", "Để đánh thức lâu đài đang ngủ"]], 1, "Pocahontas asks them to go around the nest.", "Pocahontas đề nghị các bạn đi vòng qua chiếc tổ."),
      question("What helps the woodland animals?", "Điều gì giúp các động vật trong rừng?", [["Rushing through the branches", "Vội lao qua cành cây"], ["Taking the nest home", "Mang tổ về nhà"], ["Looking carefully and giving space", "Quan sát kỹ và giữ khoảng cách"]], 2, "The friends notice the nest and leave space around it.", "Các bạn nhận ra chiếc tổ và chừa khoảng trống quanh nó."),
    ],
  },
  "princess-home": {
    title: ["Bông and the Welcome Home", "Bông và mái nhà chào đón bạn bè"], colour: "#FF8D47",
    pages: [
      page("Bông wants to make a little dream home for visiting friends. Luna brings paper, and they draw a plan together.", "Bông muốn làm ngôi nhà mơ ước nhỏ để đón bạn bè. Luna mang giấy đến, và hai bạn cùng vẽ kế hoạch.", "luna", "home", "ngôi nhà"),
      page("First, Bông asks each friend what helps them feel comfortable. Some want a quiet reading corner, and others want room to play.", "Đầu tiên, Bông hỏi từng bạn điều gì giúp bạn thấy dễ chịu. Có bạn muốn góc đọc yên tĩnh, có bạn muốn chỗ chơi.", "luna", "comfortable", "dễ chịu; thoải mái"),
      page("Belle helps Bông arrange books on a low shelf. They leave a wide path so every friend can reach the reading corner.", "Belle giúp Bông xếp sách trên kệ thấp. Hai bạn chừa lối rộng để mọi người đều đến được góc đọc.", "belle", "shelf", "cái kệ"),
      page("Tiana brings a tray of fruit to the kitchen. Bông asks before choosing a snack for a friend, and everyone washes their hands.", "Tiana mang khay trái cây vào bếp. Bông hỏi trước khi chọn đồ ăn nhẹ cho bạn, và mọi người rửa tay.", "tiana", "asks", "hỏi"),
      page("Rain begins just before the guests arrive. Bông and Luna move the welcome game inside and make a dry place for wet shoes.", "Mưa bắt đầu ngay trước khi khách đến. Bông và Luna chuyển trò chào đón vào trong, làm chỗ khô để giày ướt.", "luna", "inside", "bên trong"),
      page("The friends read, play and share their ideas in the new home. Bông smiles because everyone has a place to belong.", "Các bạn đọc, chơi và chia sẻ ý tưởng trong ngôi nhà mới. Bông mỉm cười vì ai cũng có một nơi mình thuộc về.", "belle", "belong", "thuộc về; cảm thấy được đón nhận"),
    ],
    questions: [
      question("Why does Bông ask the friends questions?", "Vì sao Bông hỏi các bạn?", [["To choose everything alone", "Để tự chọn mọi thứ"], ["To learn what they need", "Để biết các bạn cần gì"], ["To make them leave", "Để khiến các bạn ra về"]], 1, "Bông asks what helps each friend feel comfortable.", "Bông hỏi điều gì giúp từng bạn thấy dễ chịu."),
      question("What do Bông and Luna do when rain begins?", "Bông và Luna làm gì khi trời mưa?", [["They hide all the books", "Hai bạn giấu hết sách"], ["They cancel every visit", "Hai bạn hủy mọi cuộc ghé thăm"], ["They move the game inside", "Hai bạn chuyển trò chơi vào trong"]], 2, "They move the welcome game inside before the guests arrive.", "Hai bạn chuyển trò chào đón vào trong trước khi khách đến."),
      question("What makes this home welcoming?", "Điều gì khiến ngôi nhà chào đón mọi người?", [["Everyone has a place", "Ai cũng có chỗ của mình"], ["Only Bông may read", "Chỉ Bông được đọc"], ["Friends must stay outside", "Các bạn phải ở ngoài"]], 0, "The home has space for different needs and ideas.", "Ngôi nhà có chỗ cho những nhu cầu và ý tưởng khác nhau."),
    ],
  },
  "bong-castle": {
    title: ["The Castle for Every Friend", "Lâu đài dành cho mọi người bạn"], colour: "#FD6BAC",
    pages: [
      page("Bông and Mulan plan a pretend castle for a story festival. Before building, they ask the team which rooms everyone would enjoy.", "Bông và Mulan lên kế hoạch làm lâu đài giả cho lễ hội truyện. Trước khi xây, hai bạn hỏi cả đội thích những phòng nào.", "mulan", "team", "đội; nhóm"),
      page("Rapunzel wants an art room, and Belle suggests a library. Bông draws both rooms on the plan and leaves space for a garden.", "Rapunzel muốn phòng mỹ thuật, còn Belle đề xuất thư viện. Bông vẽ cả hai phòng vào kế hoạch và chừa chỗ cho khu vườn.", "rapunzel", "library", "thư viện"),
      page("The first cardboard tower leans to one side. Mulan asks everyone to stop, then the team makes its base wider and stronger.", "Ngọn tháp bìa đầu tiên nghiêng sang một bên. Mulan đề nghị mọi người dừng lại, rồi cả đội làm chân tháp rộng và chắc hơn.", "mulan", "base", "phần đế; chân tháp"),
      page("Jasmine adds a garden path, and Ariel paints a river on paper. They ask Bông where the pretend bridge should go.", "Jasmine thêm lối đi trong vườn, còn Ariel vẽ dòng sông trên giấy. Hai bạn hỏi Bông nên đặt cây cầu giả ở đâu.", "jasmine", "bridge", "cây cầu"),
      page("Tiana prepares a pretend feast while Belle makes welcome signs. Each builder chooses a job and helps a teammate finish before the festival.", "Tiana chuẩn bị tiệc giả, còn Belle làm biển chào đón. Mỗi người chọn một việc và giúp đồng đội hoàn thành trước lễ hội.", "tiana", "builder", "người xây dựng"),
      page("At the festival, Bông guides friends through the finished castle. The team celebrates a home built from shared ideas and patient work.", "Ở lễ hội, Bông dẫn các bạn tham quan lâu đài đã hoàn thành. Cả đội mừng mái nhà được tạo nên từ ý tưởng chung và công sức kiên nhẫn.", "belle", "patient", "kiên nhẫn"),
    ],
    questions: [
      question("How does the team choose the castle rooms?", "Cả đội chọn các phòng thế nào?", [["They copy a shoe", "Họ chép theo chiếc giày"], ["They keep every idea secret", "Họ giữ kín mọi ý tưởng"], ["They ask and share ideas", "Họ hỏi và chia sẻ ý tưởng"]], 2, "Bông and Mulan ask the team which rooms everyone would enjoy.", "Bông và Mulan hỏi cả đội thích những phòng nào."),
      question("How do they fix the leaning tower?", "Họ sửa ngọn tháp nghiêng thế nào?", [["They make a wider base", "Họ làm chân tháp rộng hơn"], ["They add more water", "Họ thêm nước"], ["They hide it under fruit", "Họ giấu nó dưới trái cây"]], 0, "The team stops and makes the tower base wider and stronger.", "Cả đội dừng lại rồi làm chân tháp rộng và chắc hơn."),
      question("What helps them finish the castle?", "Điều gì giúp họ hoàn thành lâu đài?", [["One person does every job", "Một người làm mọi việc"], ["Everyone helps a teammate", "Ai cũng giúp đồng đội"], ["Nobody follows a plan", "Không ai theo kế hoạch"]], 1, "Each builder chooses a job and helps a teammate.", "Mỗi người xây dựng chọn việc và giúp đồng đội."),
    ],
  },
  "dino-world": {
    title: ["Doraemon and the Dinosaur Notebook", "Doraemon và sổ tay khủng long"], colour: "#54C951",
    pages: [
      page("Doraemon opens a pretend dinosaur world for a school project. Nobita brings a notebook, and Shizuka asks what the team wants to learn.", "Doraemon mở thế giới khủng long giả cho dự án ở trường. Nobita mang sổ tay, còn Shizuka hỏi cả đội muốn học điều gì.", "doraemon", "dinosaur", "khủng long"),
      page("Nobita wants to know how dinosaurs moved. The friends follow a marked path and look at model footprints without touching the display.", "Nobita muốn biết khủng long di chuyển thế nào. Các bạn theo lối có đánh dấu và xem dấu chân mô hình mà không chạm hiện vật.", "nobita", "footprints", "những dấu chân"),
      page("Gian notices that some footprints are much larger than others. Shizuka measures the models, and Nobita draws what they can actually see.", "Gian nhận ra có dấu chân lớn hơn hẳn những dấu khác. Shizuka đo mô hình, còn Nobita vẽ điều các bạn thực sự nhìn thấy.", "gian", "measures", "đo"),
      page("At the next display, Suneo finds a fossil label. It explains that fossils can give clues about living things from long ago.", "Ở khu trưng bày tiếp theo, Suneo tìm thấy nhãn hóa thạch. Nhãn giải thích hóa thạch có thể cho manh mối về sinh vật thời xa xưa.", "suneo", "fossil", "hóa thạch"),
      page("Nobita draws a purple dinosaur, then checks the label again. He marks the colour as his idea, because the display does not explain it.", "Nobita vẽ khủng long màu tím rồi xem lại nhãn. Bạn ghi màu ấy là ý tưởng của mình, vì trưng bày không giải thích màu đó.", "nobita", "clues", "những manh mối"),
      page("Back at school, the team shares its notebook. Doraemon helps them separate observed clues from imagined details, and their classmates ask new questions.", "Trở lại trường, cả đội chia sẻ sổ tay. Doraemon giúp phân biệt manh mối đã quan sát với chi tiết tưởng tượng, rồi các bạn lớp đặt câu hỏi mới.", "doraemon", "notebook", "sổ tay"),
    ],
    questions: [
      question("What is the team learning about?", "Cả đội đang tìm hiểu điều gì?", [["Dinosaurs and clues from the past", "Khủng long và manh mối từ quá khứ"], ["How to bake a cake", "Cách nướng bánh"], ["How to make glass shoes", "Cách làm giày thủy tinh"]], 0, "The friends study dinosaur footprints and a fossil display.", "Các bạn tìm hiểu dấu chân khủng long và trưng bày hóa thạch."),
      question("Why does Nobita mark the purple colour as his idea?", "Vì sao Nobita ghi màu tím là ý tưởng của mình?", [["All dinosaurs were purple", "Mọi khủng long đều màu tím"], ["The label does not explain the colour", "Nhãn không giải thích màu sắc"], ["Shizuka loses the notebook", "Shizuka làm mất sổ"]], 1, "The display gives no answer about that colour.", "Trưng bày không đưa ra câu trả lời về màu đó."),
      question("What do the friends share at school?", "Các bạn chia sẻ gì ở trường?", [["A real dinosaur", "Một khủng long thật"], ["A magic slipper", "Một chiếc giày phép thuật"], ["Their learning notebook", "Sổ tay học tập của mình"]], 2, "The team shares its notebook of clues and ideas.", "Cả đội chia sẻ sổ tay ghi manh mối và ý tưởng."),
    ],
  },
  "ocean-world": {
    title: ["Doraemon and the Ocean Window", "Doraemon và ô cửa đại dương"], colour: "#159FE9",
    pages: [
      page("Doraemon invites Nobita and Shizuka into a pretend submarine. Their school mission is to observe ocean animals through a wide window.", "Doraemon mời Nobita và Shizuka vào tàu ngầm giả. Nhiệm vụ ở trường là quan sát động vật đại dương qua ô cửa rộng.", "doraemon", "submarine", "tàu ngầm"),
      page("Shizuka sees small fish moving together near a reef. She draws their shapes while Nobita counts only the fish he can clearly see.", "Shizuka thấy cá nhỏ bơi cùng nhau gần rạn san hô. Bạn vẽ hình dáng cá, còn Nobita chỉ đếm những con mình thấy rõ.", "shizuka", "reef", "rạn san hô"),
      page("A turtle passes the window and swims towards the surface. Doraemon explains that sea turtles breathe air, so they must come up to breathe.", "Một con rùa bơi qua cửa sổ hướng lên mặt nước. Doraemon giải thích rùa biển thở không khí nên phải ngoi lên để thở.", "doraemon", "surface", "mặt nước"),
      page("Nobita wants to follow the turtle closely. Shizuka suggests staying back, so the turtle has room to swim in its own way.", "Nobita muốn theo sát con rùa. Shizuka đề nghị ở xa để rùa có khoảng trống bơi theo cách của nó.", "shizuka", "turtle", "con rùa"),
      page("The friends spot a plastic bag in the pretend sea. They use a game tool to collect it without disturbing the animals nearby.", "Các bạn thấy túi nhựa trong biển giả. Họ dùng dụng cụ trong trò chơi để nhặt túi mà không làm phiền động vật gần đó.", "nobita", "plastic", "nhựa"),
      page("Back in class, they show their ocean drawings. Their message is simple: watch carefully, give animals space, and keep rubbish out of the sea.", "Về lớp, các bạn giới thiệu tranh đại dương. Thông điệp rất đơn giản: quan sát kỹ, cho động vật khoảng trống, giữ rác khỏi biển.", "doraemon", "ocean", "đại dương"),
    ],
    questions: [
      question("Why does the turtle swim to the surface?", "Vì sao rùa bơi lên mặt nước?", [["To read a book", "Để đọc sách"], ["To find a glass shoe", "Để tìm giày thủy tinh"], ["To breathe air", "Để thở không khí"]], 2, "Doraemon explains that sea turtles breathe air.", "Doraemon giải thích rùa biển thở không khí."),
      question("How do the friends respect the turtle?", "Các bạn tôn trọng rùa thế nào?", [["They stay back and give space", "Họ ở xa và chừa khoảng trống"], ["They hold its tail", "Họ giữ đuôi rùa"], ["They chase it closely", "Họ đuổi sát rùa"]], 0, "Shizuka suggests staying back so the turtle can swim freely.", "Shizuka đề nghị ở xa để rùa có thể bơi tự do."),
      question("What is the main message of their project?", "Thông điệp chính của dự án là gì?", [["Take every animal home", "Mang mọi con vật về nhà"], ["Observe and care for the sea", "Quan sát và chăm sóc biển"], ["Put more plastic in the sea", "Bỏ thêm nhựa xuống biển"]], 1, "Their message is to observe animals respectfully and keep rubbish out.", "Thông điệp là quan sát động vật với sự tôn trọng và giữ biển sạch rác."),
    ],
  },
  "space-world": {
    title: ["Doraemon and the Missing Moon Map", "Doraemon và tấm bản đồ Mặt Trăng thất lạc"], colour: "#8265EE",
    pages: [
      page("Doraemon starts a pretend Moon mission with Nobita and Shizuka. Before the game begins, each friend checks a spacesuit and learns the team signals.", "Doraemon bắt đầu nhiệm vụ Mặt Trăng giả cùng Nobita và Shizuka. Trước khi chơi, mỗi bạn kiểm tra bộ đồ vũ trụ và học tín hiệu của đội.", "doraemon", "spacesuit", "bộ đồ vũ trụ"),
      page("On the model Moon, Nobita notices round marks in the ground. Shizuka checks their guide and learns that these marks are craters.", "Trên Mặt Trăng mô hình, Nobita thấy những vết tròn trên mặt đất. Shizuka xem hướng dẫn và biết đó là các miệng hố.", "shizuka", "craters", "các miệng hố"),
      page("The team needs a map to reach its pretend base. Nobita opens his bag, but the map is not there.", "Cả đội cần bản đồ để đến căn cứ giả. Nobita mở túi, nhưng bản đồ không có trong đó.", "nobita", "map", "bản đồ"),
      page("Nobita tells his friends about the missing map instead of walking away alone. Doraemon asks everyone to stop and remember their last steps.", "Nobita kể với các bạn chuyện mất bản đồ thay vì tự đi một mình. Doraemon đề nghị mọi người dừng và nhớ lại các bước vừa qua.", "doraemon", "signals", "các tín hiệu"),
      page("Shizuka remembers seeing the map beside the model rocket. The friends return together, find it on a bench, and check the route again.", "Shizuka nhớ đã thấy bản đồ cạnh tên lửa mô hình. Các bạn cùng quay lại, tìm thấy nó trên ghế và kiểm tra lại đường đi.", "shizuka", "route", "tuyến đường"),
      page("The team reaches the base and finishes its Moon report. Nobita adds one lesson: ask for help and stay together when a plan changes.", "Cả đội đến căn cứ và hoàn thành báo cáo Mặt Trăng. Nobita thêm một bài học: nhờ giúp đỡ và ở cùng nhau khi kế hoạch thay đổi.", "nobita", "together", "cùng nhau"),
    ],
    questions: [
      question("What problem does Nobita notice?", "Nobita nhận ra vấn đề gì?", [["The Moon is made of fruit", "Mặt Trăng làm bằng trái cây"], ["The team map is missing", "Bản đồ của đội bị thất lạc"], ["The sea turtle is asleep", "Rùa biển đang ngủ"]], 1, "Nobita opens his bag and cannot find the map.", "Nobita mở túi nhưng không tìm thấy bản đồ."),
      question("How does the team solve the problem?", "Cả đội giải quyết vấn đề thế nào?", [["Everyone walks away alone", "Mọi người tự đi một mình"], ["They stop asking questions", "Họ ngừng đặt câu hỏi"], ["They remember and return together", "Họ nhớ lại và cùng quay lại"]], 2, "Shizuka remembers the rocket, and the team returns together.", "Shizuka nhớ tên lửa, rồi cả đội cùng quay lại."),
      question("What lesson does Nobita add?", "Nobita thêm bài học gì?", [["Ask for help and stay together", "Nhờ giúp đỡ và ở cùng nhau"], ["Hide every mistake", "Giấu mọi sai sót"], ["Leave friends behind", "Bỏ các bạn lại"]], 0, "Nobita learns to ask for help when the plan changes.", "Nobita học cách nhờ giúp đỡ khi kế hoạch thay đổi."),
    ],
  },
  "ice-age": {
    title: ["Doraemon and the Mammoth Trail", "Doraemon và lối đi của ma mút"], colour: "#26C9C2",
    pages: [
      page("Doraemon invites his friends into an imaginary Ice Age valley. They wear warm clothes and follow Momo, their friendly mammoth story guide.", "Doraemon mời các bạn vào thung lũng Kỷ Băng Hà tưởng tượng. Họ mặc đồ ấm và theo Momo, bạn ma mút dẫn truyện thân thiện.", "mammoth", "mammoth", "ma mút"),
      page("Momo points to deep footprints in the snow. Nobita draws the trail, and Shizuka notices how wide the steps are.", "Momo chỉ những dấu chân sâu trên tuyết. Nobita vẽ lối dấu chân, còn Shizuka nhận ra các bước chân rộng thế nào.", "nobita", "trail", "lối đi; vệt dấu chân"),
      page("A display shows a mammoth with long hair and curved tusks. Doraemon explains that mammoths were relatives of elephants and are now extinct.", "Trưng bày có ma mút với lông dài và ngà cong. Doraemon giải thích ma mút là họ hàng của voi và nay đã tuyệt chủng.", "doraemon", "extinct", "đã tuyệt chủng"),
      page("A pretend snowstorm hides the path in the game. Momo leads the team to a marked shelter, where they wait together.", "Cơn bão tuyết giả che khuất lối trong trò chơi. Momo dẫn cả đội đến nơi trú có đánh dấu, rồi họ cùng chờ ở đó.", "mammoth", "shelter", "nơi trú"),
      page("Inside, Shizuka compares their drawing with the valley map. When the game storm ends, the team follows the marked route back.", "Bên trong, Shizuka so bản vẽ với bản đồ thung lũng. Khi bão trong trò chơi hết, cả đội theo đường đánh dấu trở về.", "shizuka", "compares", "so sánh"),
      page("The friends thank Momo and finish their class poster. They label Momo as imaginary and the museum facts as things they learned about real mammoths.", "Các bạn cảm ơn Momo và hoàn thành áp phích lớp. Họ ghi Momo là tưởng tượng, còn thông tin bảo tàng là điều đã học về ma mút thật.", "mammoth", "imaginary", "tưởng tượng"),
    ],
    questions: [
      question("What do the friends learn about real mammoths?", "Các bạn biết điều gì về ma mút thật?", [["They live in every classroom", "Chúng sống trong mọi lớp học"], ["They are small sea fish", "Chúng là cá biển nhỏ"], ["They are extinct relatives of elephants", "Chúng là họ hàng đã tuyệt chủng của voi"]], 2, "The display explains that mammoths were relatives of elephants.", "Trưng bày giải thích ma mút là họ hàng của voi."),
      question("What does the team do during the game storm?", "Cả đội làm gì khi có bão trong trò chơi?", [["They wait together in a shelter", "Họ cùng chờ ở nơi trú"], ["They run away alone", "Họ tự chạy đi một mình"], ["They throw away the map", "Họ vứt bản đồ đi"]], 0, "Momo leads them to a marked shelter to wait.", "Momo dẫn họ đến nơi trú có đánh dấu để chờ."),
      question("How do they describe Momo on the poster?", "Họ miêu tả Momo trên áp phích thế nào?", [["A real pet at school", "Thú cưng thật ở trường"], ["An imaginary story guide", "Bạn dẫn truyện tưởng tượng"], ["A living elephant from the museum", "Voi sống từ bảo tàng"]], 1, "They label Momo as imaginary and keep real facts separate.", "Họ ghi Momo là tưởng tượng và phân biệt với thông tin thật."),
    ],
  },
  "great-lives": {
    title: ["Atlas and the Question Notebook", "Atlas và sổ tay câu hỏi"], colour: "#FFBE31",
    pages: [
      page("Atlas brings Bông a notebook for exploring real lives. They choose a biography and write one question about the person before reading.", "Atlas mang cho Bông sổ tay để khám phá những cuộc đời có thật. Hai bạn chọn một tiểu sử và viết một câu hỏi trước khi đọc.", "atlas", "biography", "tiểu sử"),
      page("Bông finds a date in the biography and wonders where it came from. Atlas points to the source link beside the fact.", "Bông thấy một ngày tháng trong tiểu sử và thắc mắc thông tin từ đâu. Atlas chỉ đường dẫn nguồn bên cạnh thông tin đó.", "atlas", "source", "nguồn thông tin"),
      page("They open the source and check the person's name and date. A reliable museum or archive can help them check a claim.", "Hai bạn mở nguồn và kiểm tra tên, ngày tháng của nhân vật. Bảo tàng hay kho lưu trữ đáng tin có thể giúp kiểm tra một nhận định.", "atlas", "check", "kiểm tra"),
      page("Next, Bông imagines a conversation with the person. Atlas helps label the dialogue as pretend, because imagined words are not a recorded quotation.", "Tiếp theo, Bông tưởng tượng cuộc trò chuyện với nhân vật. Atlas giúp ghi lời thoại là giả tưởng, vì lời tưởng tượng không phải trích dẫn được ghi lại.", "atlas", "quotation", "lời trích dẫn"),
      page("One question still has no clear answer. Bông writes that they do not know yet, then saves it for more reading.", "Một câu hỏi vẫn chưa có câu trả lời rõ ràng. Bông ghi rằng hai bạn chưa biết, rồi giữ lại để đọc thêm.", "atlas", "question", "câu hỏi"),
      page("Bông shares the notebook with facts, source links and new questions. Atlas celebrates careful curiosity: learning about a life means checking and wondering together.", "Bông chia sẻ sổ có thông tin, đường dẫn nguồn và câu hỏi mới. Atlas mừng sự tò mò cẩn thận: tìm hiểu một cuộc đời là cùng kiểm tra và thắc mắc.", "atlas", "curiosity", "sự tò mò; ham tìm hiểu"),
    ],
    questions: [
      question("Why do Bông and Atlas open the source?", "Vì sao Bông và Atlas mở nguồn?", [["To check the name and date", "Để kiểm tra tên và ngày tháng"], ["To invent a new birthday", "Để bịa ngày sinh mới"], ["To hide the biography", "Để giấu tiểu sử"]], 0, "They use the source to check a fact in the biography.", "Hai bạn dùng nguồn để kiểm tra thông tin trong tiểu sử."),
      question("How should they label an imagined conversation?", "Hai bạn nên ghi cuộc trò chuyện tưởng tượng là gì?", [["A recorded quotation", "Trích dẫn được ghi lại"], ["Pretend dialogue", "Lời thoại giả tưởng"], ["A checked date", "Ngày tháng đã kiểm tra"]], 1, "Imagined words are pretend dialogue, not a recorded quotation.", "Lời tưởng tượng là lời thoại giả tưởng, không phải trích dẫn được ghi lại."),
      question("What do they do with an unanswered question?", "Hai bạn làm gì với câu hỏi chưa có lời đáp?", [["They make up an answer", "Họ bịa câu trả lời"], ["They remove every source", "Họ xóa mọi nguồn"], ["They save it for more reading", "Họ giữ lại để đọc thêm"]], 2, "Bông writes that they do not know yet and keeps the question.", "Bông ghi rằng hai bạn chưa biết và giữ lại câu hỏi."),
    ],
  },
  "bong-town": {
    title: ["Bông and the Little Green Seed", "Bông và hạt giống xanh nhỏ"], colour: "#6BD246",
    pages: [
      page("At breakfast, Bông tells Bunny about a class garden project. With an adult's help, they pack a snack and a small notebook for school.", "Trong bữa sáng, Bông kể Bunny về dự án vườn của lớp. Nhờ người lớn giúp, hai bạn chuẩn bị đồ ăn nhẹ và sổ nhỏ mang đến trường.", "bunny", "breakfast", "bữa sáng"),
      page("At school, the teacher gives each team a seed and a pot. Bông asks what this plant needs before choosing a place for it.", "Ở trường, cô giáo đưa mỗi nhóm hạt giống và chậu. Bông hỏi cây này cần gì trước khi chọn chỗ đặt chậu.", "bunny", "seed", "hạt giống"),
      page("Bunny helps read the care card beside the pot. The team adds suitable soil, plants the seed, and gives it the water the card recommends.", "Bunny giúp đọc thẻ chăm sóc bên chậu. Cả nhóm cho đất phù hợp, gieo hạt và tưới lượng nước thẻ hướng dẫn.", "bunny", "soil", "đất trồng"),
      page("For several days, Bông checks the pot without digging up the seed. Each morning, the team draws what has changed in its notebook.", "Trong vài ngày, Bông kiểm tra chậu mà không đào hạt lên. Mỗi sáng, cả nhóm vẽ điều đã thay đổi vào sổ.", "bunny", "days", "những ngày"),
      page("A little green shoot finally appears above the soil. Bông wants to touch it, but Bunny suggests watching gently and giving it room to grow.", "Cuối cùng, mầm xanh nhỏ xuất hiện trên mặt đất. Bông muốn chạm vào, nhưng Bunny đề nghị nhẹ nhàng quan sát và cho mầm chỗ lớn lên.", "bunny", "shoot", "chồi; mầm cây"),
      page("The class shares drawings of the growing plant. At home, Bông tells the family how asking questions and patient care helped the little seed.", "Cả lớp chia sẻ tranh về cây đang lớn. Về nhà, Bông kể gia đình nghe việc hỏi và kiên nhẫn chăm sóc đã giúp hạt nhỏ thế nào.", "bunny", "grow", "lớn lên; phát triển"),
    ],
    questions: [
      question("What does Bông ask before planting?", "Bông hỏi gì trước khi trồng?", [["Where is the glass slipper?", "Giày thủy tinh ở đâu?"], ["What does this plant need?", "Cây này cần gì?"], ["Who lives on the Moon?", "Ai sống trên Mặt Trăng?"]], 1, "Bông asks what this plant needs before choosing its place.", "Bông hỏi cây cần gì trước khi chọn chỗ đặt cây."),
      question("How does the team record changes?", "Cả nhóm ghi lại thay đổi thế nào?", [["They dig up the seed daily", "Họ đào hạt lên mỗi ngày"], ["They stop looking at the pot", "Họ ngừng nhìn chậu"], ["They draw in a notebook", "Họ vẽ vào sổ tay"]], 2, "The team draws the changes each morning in its notebook.", "Mỗi sáng, cả nhóm vẽ những thay đổi vào sổ."),
      question("What helps the seed grow?", "Điều gì giúp hạt giống lớn lên?", [["Suitable care and patience", "Chăm sóc phù hợp và kiên nhẫn"], ["Pulling the shoot every day", "Kéo mầm cây mỗi ngày"], ["Hiding it in a shoe", "Giấu hạt trong giày"]], 0, "The team follows the care card and watches patiently.", "Cả nhóm làm theo thẻ chăm sóc và kiên nhẫn quan sát."),
    ],
  },
  "secret-garden": {
    title: ["Bông and the Secret Garden", "Bông và khu vườn bí mật"], colour: "#A96BB8",
    pages: [
      { ...page("At sunset, Bông finds a silver key under a blue flower. A kind Fairy Godmother waits beside a gate covered in ivy.", "Lúc hoàng hôn, Bông tìm thấy chìa khóa bạc dưới một bông hoa xanh. Bà tiên đỡ đầu hiền hậu chờ bên cánh cổng phủ thường xuân.", "fairy-godmother", "ivy", "cây thường xuân"), image: "assets/secret-garden/page-1.svg", imageAlt: ["Bông and a Fairy Godmother meet beside a glowing ivy gate at sunset.", "Bông và bà tiên đỡ đầu gặp nhau bên cánh cổng thường xuân phát sáng lúc hoàng hôn."], storyCharacter: "Bông & Fairy Godmother" },
      { ...page("“May I explore the garden, please?” asks Bông. The fairy smiles. “Yes, follow the path and walk gently.”", "Bông hỏi: “Cháu khám phá khu vườn được không ạ?” Bà tiên mỉm cười. “Được, con đi theo lối mòn và bước nhẹ nhàng nhé.”", "fairy-godmother", "path", "lối đi; lối mòn"), image: "assets/secret-garden/page-2.svg", imageAlt: ["Bông and the fairy follow a winding garden path through bright flowers.", "Bông cùng bà tiên theo con đường uốn quanh những khóm hoa rực rỡ."], storyCharacter: "Bông & Fairy Godmother" },
      { ...page("Morning dew shines on the rose petals. Bông sees Pip, a little bee, flying to a blue flower.", "Sương sớm lấp lánh trên cánh hoa hồng. Bông nhìn thấy Pip, một chú ong nhỏ, bay đến bông hoa xanh.", "fairy-godmother", "dew", "sương; giọt sương"), image: "assets/secret-garden/page-3.svg", imageAlt: ["A little bee flies above a blue flower while dew shines on the garden roses.", "Chú ong nhỏ bay trên bông hoa xanh, còn sương lấp lánh trên hoa hồng."], storyCharacter: "Pip the bee" },
      { ...page("Pip looks for nectar in the blue flower. Bông watches from the path, and the fairy explains how bees visit flowers.", "Pip tìm mật hoa trong bông hoa xanh. Bông quan sát từ lối đi, còn bà tiên giải thích cách ong ghé thăm hoa.", "fairy-godmother", "nectar", "mật hoa"), image: "assets/secret-garden/page-4.svg", imageAlt: ["Bông watches a bee collect nectar from a flower without touching it.", "Bông ngắm ong lấy mật hoa mà không chạm vào chú ong."], storyCharacter: "Pip & Bông" },
      { ...page("The fountain is quiet. Bông and the fairy clear fallen leaves from its water channel, then ask the gardener to check it.", "Đài phun nước im lìm. Bông và bà tiên dọn lá rụng khỏi rãnh nước, rồi nhờ người làm vườn kiểm tra.", "fairy-godmother", "fountain", "đài phun nước"), image: "assets/secret-garden/page-5.svg", imageAlt: ["Bông and the fairy gently clear leaves beside the moonlit garden fountain.", "Bông và bà tiên nhẹ nhàng dọn lá cạnh đài phun nước dưới trăng."], storyCharacter: "Bông & Fairy Godmother" },
      { ...page("At moonrise, the water trickles again and the flowers bloom. Bông rings a little silver bell and promises to visit the garden again.", "Khi trăng lên, nước lại róc rách và hoa nở rộ. Bông rung chiếc chuông bạc nhỏ và hứa sẽ quay lại khu vườn.", "fairy-godmother", "bloom", "nở hoa; hoa nở"), image: "assets/secret-garden/page-6.svg", imageAlt: ["The secret garden blooms beside its sparkling fountain under the moon.", "Khu vườn bí mật nở hoa bên đài phun nước lấp lánh dưới trăng."], storyCharacter: "Bông & Fairy Godmother" },
    ],
    questions: [
      question("Who welcomes Bông into the garden?", "Ai chào đón Bông vào khu vườn?", [["The Fairy Godmother", "Bà tiên đỡ đầu"], ["A school bus driver", "Bác tài xe buýt"], ["A sleepy dragon", "Một chú rồng đang ngủ"]], 0, "The Fairy Godmother welcomes Bông at the ivy gate.", "Bà tiên đỡ đầu chào đón Bông ở cổng thường xuân."),
      question("What does Pip look for in a flower?", "Pip tìm gì trong bông hoa?", [["A silver key", "Chìa khóa bạc"], ["Nectar", "Mật hoa"], ["A garden map", "Bản đồ vườn"]], 1, "Pip visits the flower to look for nectar.", "Pip ghé bông hoa để tìm mật."),
      question("How do Bông and the fairy help the quiet fountain?", "Bông và bà tiên giúp đài phun nước im lìm thế nào?", [["They clear fallen leaves and ask the gardener to check it", "Họ dọn lá rụng và nhờ người làm vườn kiểm tra"], ["They pull every flower out", "Họ nhổ hết hoa"], ["They close the garden gate", "Họ đóng cổng vườn"]], 0, "They gently clear the water channel and ask the gardener for help.", "Họ nhẹ nhàng dọn rãnh nước và nhờ người làm vườn giúp."),
    ],
  },

  "goldilocks-garden": {
    title: ["Goldilocks and the Three Bears: Garden Quest", "Goldilocks và ba chú gấu: Khu vườn nhiệm màu"], colour: "#F1B940",
    pages: [
      { ...page("A golden story door opens beside the secret garden. Bông meets Goldilocks and the Fairy Godmother. They find a map to the bears’ cottage.", "Cánh cửa truyện vàng mở bên khu vườn bí mật. Bông gặp Goldilocks và bà tiên đỡ đầu. Các bạn tìm thấy bản đồ đến nhà gấu.", "belle", "map", "bản đồ"), image: "assets/goldilocks-garden/page-1.svg", imageAlt: ["Bông, Goldilocks and the Fairy Godmother find a glowing map beside a storybook door.", "Bông, Goldilocks và bà tiên đỡ đầu tìm bản đồ phát sáng cạnh cánh cửa truyện."], storyCharacter: "Bông, Goldilocks & Fairy Godmother", vocabulary: [["door", "cánh cửa"], ["garden", "khu vườn"]] },
      { ...page("The friends follow a path through the woods. They see tall trees, a little bridge and a sign for the bear family’s cottage.", "Các bạn theo lối mòn xuyên rừng. Họ thấy những cây cao, cây cầu nhỏ và tấm biển chỉ nhà của gia đình gấu.", "belle", "woods", "khu rừng"), image: "assets/goldilocks-garden/page-2.svg", imageAlt: ["Goldilocks and Bông follow a flower path across a little bridge in the woods.", "Goldilocks và Bông theo lối hoa qua cây cầu nhỏ trong rừng."], storyCharacter: "Goldilocks & Bông", vocabulary: [["path", "lối mòn"], ["cottage", "ngôi nhà nhỏ"]] },
      { ...page("Mother Bear welcomes the explorers. Three bowls of porridge are on the garden table. One bowl is hot, one is warm and one is cool.", "Mẹ gấu chào đón các nhà thám hiểm. Ba bát cháo đặt trên bàn ngoài vườn. Một bát nóng, một bát ấm và một bát mát.", "belle", "porridge", "cháo"), image: "assets/goldilocks-garden/page-3.svg", imageAlt: ["Mother Bear shares three colourful bowls of porridge with the explorers in the garden.", "Mẹ gấu chia sẻ ba bát cháo nhiều màu với các nhà thám hiểm trong vườn."], storyCharacter: "Mother Bear & friends", vocabulary: [["bowl", "cái bát"], ["warm", "ấm"]] },
      { ...page("The friends wait and ask before tasting. Baby Bear shares a small bowl with Bông. They talk about the taste and say thank you.", "Các bạn chờ và hỏi trước khi nếm. Gấu con chia sẻ một bát nhỏ với Bông. Họ kể vị món ăn và nói lời cảm ơn.", "belle", "share", "chia sẻ"), image: "assets/goldilocks-garden/page-4.svg", imageAlt: ["Bông and Baby Bear wait for the porridge to cool, then share a small bowl politely.", "Bông và gấu con chờ cháo nguội rồi lịch sự cùng ăn một bát nhỏ."], storyCharacter: "Baby Bear & Bông", vocabulary: [["wait", "chờ"], ["thank you", "cảm ơn"]] },
      { ...page("The team finds an empty patch by the cottage. They plant flower seeds, make a clear path and share the garden jobs.", "Cả đội tìm một khoảng đất trống cạnh ngôi nhà. Họ gieo hạt hoa, làm lối đi thông thoáng và cùng chia việc trong vườn.", "belle", "seeds", "hạt giống"), image: "assets/goldilocks-garden/page-5.svg", imageAlt: ["Goldilocks, Bông and the three bears plant seeds together in a bright woodland garden.", "Goldilocks, Bông và ba chú gấu cùng gieo hạt trong khu vườn rừng rực rỡ."], storyCharacter: "The Three Bears & team", vocabulary: [["seeds", "hạt giống"], ["share", "chia sẻ"]] },
      { ...page("Soon, the little garden is full of flowers. Goldilocks, Bông and the bears invite their neighbours to explore. The Fairy Godmother opens the next story door.", "Chẳng bao lâu, khu vườn nhỏ ngập tràn hoa. Goldilocks, Bông và gia đình gấu mời hàng xóm đến khám phá. Bà tiên đỡ đầu mở cánh cửa truyện tiếp theo.", "belle", "neighbours", "hàng xóm"), image: "assets/goldilocks-garden/page-6.svg", imageAlt: ["The friends celebrate their blooming garden while the Fairy Godmother opens a bright story portal.", "Các bạn mừng khu vườn nở hoa khi bà tiên đỡ đầu mở cánh cổng truyện sáng rực."], storyCharacter: "Bông & the Fairy Godmother", vocabulary: [["flowers", "những bông hoa"], ["explore", "khám phá"]] },
    ],
    questions: [
      question("What do the friends find beside the secret garden?", "Các bạn tìm thấy gì cạnh khu vườn bí mật?", [["A golden story door", "Cánh cửa truyện vàng"], ["A toy shop", "Cửa hàng đồ chơi"], ["A red bus", "Xe buýt đỏ"]], 0, "A golden story door opens beside the secret garden.", "Cánh cửa truyện vàng mở bên khu vườn bí mật."),
      question("What do the three bowls contain?", "Ba chiếc bát đựng món gì?", [["Porridge", "Cháo"], ["Flowers", "Hoa"], ["Paint", "Màu vẽ"]], 0, "Mother Bear shares bowls of porridge with the explorers.", "Mẹ gấu chia sẻ những bát cháo với các nhà thám hiểm."),
      question("How do the friends make the garden?", "Các bạn làm khu vườn thế nào?", [["They share jobs and plant seeds", "Họ chia việc và gieo hạt"], ["They hide the map", "Họ giấu bản đồ"], ["They close every path", "Họ đóng mọi lối đi"]], 0, "They plant seeds, make a path and share the garden jobs.", "Họ gieo hạt, làm lối đi và chia việc trong vườn."),
    ],
  },

};

// Full-page picture-book art and numbered story beats for the classic fairy tales.
const fairyPagePanels = {
  cinderella: [
    ["1. A Wish for the Ball ✨", "1. Ước mơ đến dạ hội", "Cinderella works in a warm kitchen while a royal invitation arrives.", "Lọ Lem làm việc trong căn bếp ấm cúng khi thiệp mời hoàng gia được gửi đến.", [["kitchen", "nhà bếp"], ["invitation", "thiệp mời"]]],
    ["2. A Fairy Godmother 🪄", "2. Bà tiên đỡ đầu", "A kind fairy arrives with a glowing wand and helps Cinderella prepare.", "Bà tiên tốt bụng xuất hiện cùng cây đũa phép phát sáng và giúp Lọ Lem chuẩn bị.", [["fairy", "bà tiên"], ["wand", "đũa phép"]]],
    ["3. The Midnight Carriage 🎃", "3. Cỗ xe lúc nửa đêm", "A pumpkin becomes a carriage. Cinderella remembers the midnight warning.", "Quả bí ngô hóa thành cỗ xe. Lọ Lem nhớ lời dặn về lúc nửa đêm.", [["carriage", "xe ngựa"], ["midnight", "nửa đêm"]]],
    ["4. A Dance at the Palace 💃", "4. Điệu nhảy trong cung điện", "Cinderella and the prince dance beneath the palace lights.", "Lọ Lem và hoàng tử khiêu vũ dưới ánh đèn cung điện.", [["palace", "cung điện"], ["dance", "điệu nhảy"]]],
    ["5. The Glass Slipper 👠", "5. Chiếc giày thủy tinh", "The prince finds the slipper, and it fits Cinderella just right.", "Hoàng tử tìm được chiếc giày, và nó vừa khít chân Lọ Lem.", [["slipper", "chiếc giày"], ["fits", "vừa vặn"]]],
    ["6. A New Beginning 🏰", "6. Một khởi đầu mới", "Cinderella tells her story and chooses a kind, welcoming home.", "Lọ Lem kể câu chuyện của mình và chọn mái nhà tử tế, luôn chào đón mọi người.", [["chooses", "lựa chọn"], ["welcome", "chào đón"]]],
  ],
  "rose-castle": [
    ["1. A Castle Under a Spell 🏰", "1. Lâu đài bị phù phép", "Belle visits an enchanted castle and meets a lonely Beast.", "Belle đến lâu đài bị phù phép và gặp Beast cô đơn.", [["castle", "lâu đài"], ["guest", "vị khách"]]],
    ["2. The Enchanted Rose 🌹", "2. Bông hồng phép thuật", "A rose loses one petal at a time beneath its glass cover.", "Bông hồng rụng từng cánh bên dưới chiếc chuông kính.", [["rose", "bông hồng"], ["petal", "cánh hoa"]]],
    ["3. Learning to Listen 💬", "3. Học cách lắng nghe", "Belle asks Beast to speak kindly. Beast listens and tries again.", "Belle đề nghị Beast nói tử tế. Beast lắng nghe và thử lại.", [["kindly", "một cách tử tế"], ["listen", "lắng nghe"]]],
    ["4. Books and Shared Meals 📚", "4. Đọc sách và cùng dùng bữa", "Belle and Beast share books and meals. Beast lets Belle visit her father.", "Belle và Beast cùng đọc sách, dùng bữa. Beast để Belle đến thăm cha.", [["share", "chia sẻ"], ["father", "cha"]]],
    ["5. Belle Comes Back 💛", "5. Belle quay trở lại", "Belle returns to the castle and tells Beast that she cares.", "Belle quay lại lâu đài và nói với Beast rằng cô quan tâm đến bạn.", [["returns", "trở lại"], ["cares", "quan tâm"]]],
    ["6. Kindness Blooms 🌸", "6. Lòng tốt nở hoa", "The spell lifts. Belle and Beast celebrate kindness and a fresh start.", "Lời nguyền tan biến. Belle và Beast mừng lòng tốt cùng khởi đầu mới.", [["kindness", "lòng tốt"], ["celebrate", "ăn mừng"]]],
  ],
  "sleeping-beauty": [
    ["1. A Gift for Aurora 🎁", "1. Món quà cho Aurora", "Fairies bring bright gifts to baby Aurora in the royal nursery.", "Các bà tiên mang quà rực rỡ đến phòng em bé Aurora trong cung điện.", [["fairies", "các bà tiên"], ["gift", "món quà"]]],
    ["2. A Spindle and a Promise 🪄", "2. Con thoi và lời hứa", "A spindle brings a sleeping spell. A kind fairy promises to help.", "Con thoi tạo ra lời nguyền ngủ. Bà tiên tốt bụng hứa sẽ giúp.", [["spindle", "con thoi"], ["promise", "lời hứa"]]],
    ["3. The Quiet Forest 🌲", "3. Khu rừng yên tĩnh", "Aurora rests safely while friendly fairies watch nearby.", "Aurora nghỉ ngơi an toàn, các bà tiên tốt bụng ở gần trông nom.", [["forest", "khu rừng"], ["safely", "an toàn"]]],
    ["4. A Brave Friend Arrives 🐎", "4. Người bạn dũng cảm đến", "A brave prince follows a safe path through the forest.", "Hoàng tử dũng cảm đi theo lối an toàn xuyên khu rừng.", [["brave", "dũng cảm"], ["path", "lối đi"]]],
    ["5. Aurora Wakes 🌤️", "5. Aurora tỉnh giấc", "The spell ends. Aurora wakes, and her friends welcome her.", "Phép thuật kết thúc. Aurora tỉnh giấc, các bạn vui mừng đón cô.", [["wakes", "tỉnh giấc"], ["welcome", "chào đón"]]],
    ["6. A Kingdom in Bloom 🌷", "6. Vương quốc nở hoa", "Aurora and her friends explore the sunny garden together.", "Aurora và các bạn cùng khám phá khu vườn ngập nắng.", [["kingdom", "vương quốc"], ["garden", "khu vườn"]]],
  ],
  rapunzel: [
    ["1. A Tower with No Door 🏰", "1. Ngọn tháp không có cửa", "Rapunzel lives high in a tower and dreams of the world beyond it.", "Rapunzel sống trên cao trong ngọn tháp và mơ về thế giới bên ngoài.", [["tower", "ngọn tháp"], ["world", "thế giới"]]],
    ["2. A Song by the Window 🎵", "2. Bài hát bên cửa sổ", "Rapunzel sings by the window, and a prince hears her song.", "Rapunzel hát bên cửa sổ, và hoàng tử nghe thấy tiếng hát.", [["window", "cửa sổ"], ["song", "bài hát"]]],
    ["3. The Golden Hair Ladder 🌟", "3. Chiếc thang tóc vàng", "Rapunzel lets down her long hair so her friend can climb up and talk.", "Rapunzel thả mái tóc dài để người bạn leo lên và trò chuyện.", [["hair", "tóc"], ["plan", "kế hoạch"]]],
    ["4. A Long Search 🧭", "4. Cuộc tìm kiếm dài", "Gothel takes Rapunzel far away. The prince follows a path to find her.", "Gothel đưa Rapunzel đi xa. Hoàng tử lần theo lối đi để tìm cô.", [["find", "tìm thấy"], ["path", "lối đi"]]],
    ["5. A Familiar Song 🎶", "5. Bài hát quen thuộc", "The prince hears Rapunzel sing again. The friends find each other.", "Hoàng tử lại nghe Rapunzel hát. Hai người bạn tìm thấy nhau.", [["familiar", "quen thuộc"], ["free", "tự do"]]],
    ["6. A Door of Her Own 🌷", "6. Cánh cửa của riêng mình", "Rapunzel chooses a new home and opens its door to explore.", "Rapunzel chọn ngôi nhà mới và mở cửa để khám phá.", [["choose", "lựa chọn"], ["explore", "khám phá"]]],
  ],
  "secret-garden": [
    ["1. The Silver Key 🗝️", "1. Chìa khóa bạc", "Bông and a kind fairy meet beside a glowing ivy gate at sunset.", "Bông gặp bà tiên tốt bụng bên cánh cổng thường xuân phát sáng lúc hoàng hôn.", [["key", "chìa khóa"], ["gate", "cánh cổng"]]],
    ["2. The Garden Path 🌷", "2. Lối đi trong vườn", "Bông and the fairy follow a winding path through bright flowers.", "Bông và bà tiên đi theo lối quanh co giữa những khóm hoa rực rỡ.", [["path", "lối đi"], ["flowers", "những bông hoa"]]],
    ["3. Morning Dew 💧", "3. Giọt sương ban mai", "Pip the bee flies above a blue flower while dew shines on the roses.", "Ong Pip bay trên bông hoa xanh, còn sương lấp lánh trên hoa hồng.", [["dew", "giọt sương"], ["bee", "con ong"]]],
    ["4. A Busy Little Bee 🐝", "4. Chú ong chăm chỉ", "Bông watches Pip collect nectar from a flower without touching the bee.", "Bông ngắm Pip lấy mật hoa mà không chạm vào chú ong.", [["nectar", "mật hoa"], ["flower", "bông hoa"]]],
    ["5. The Quiet Fountain ⛲", "5. Đài phun nước yên tĩnh", "Bông and the fairy clear fallen leaves from the fountain and ask the gardener to help.", "Bông và bà tiên dọn lá rụng cạnh đài phun nước rồi nhờ người làm vườn giúp.", [["fountain", "đài phun nước"], ["leaves", "những chiếc lá"]]],
    ["6. Flowers in the Moonlight 🌙", "6. Hoa nở dưới trăng", "The fountain trickles again and the secret garden blooms beneath the moon.", "Đài phun nước lại róc rách, khu vườn bí mật nở hoa dưới ánh trăng.", [["bloom", "nở hoa"], ["moonrise", "lúc trăng lên"]]],
  ],
  "elsa-palace": [
    ["1. A Gift of Ice ❄️", "1. Phép màu băng giá", "Two sisters share a spring garden as Elsa makes gentle snowflakes in her hands.", "Hai chị em cùng ngắm vườn xuân khi Elsa nhẹ nhàng tạo những bông tuyết trong tay.", [["ice", "băng"], ["sister", "chị/em gái"]]],
    ["2. The Ice Palace 🏰", "2. Cung điện băng", "Elsa becomes queen, then builds a shining ice palace far above the kingdom.", "Elsa trở thành nữ hoàng rồi xây cung điện băng lấp lánh trên núi cao.", [["queen", "nữ hoàng"], ["palace", "cung điện"]]],
    ["3. A Journey in the Snow 🐴", "3. Chuyến đi trong tuyết", "Anna rides through a snowy forest to find her sister and bring her home.", "Anna cưỡi ngựa qua khu rừng phủ tuyết để tìm chị và mời chị về nhà.", [["snow", "tuyết"], ["journey", "chuyến đi"]]],
    ["4. Anna Needs Help 💙", "4. Anna cần giúp đỡ", "Anna reaches the crystal palace, where Elsa is still afraid of her magic.", "Anna đến cung điện pha lê, nơi Elsa vẫn còn sợ phép thuật của mình.", [["afraid", "sợ hãi"], ["help", "giúp đỡ"]]],
    ["5. A Loving Choice 💖", "5. Lựa chọn yêu thương", "Anna protects her sister. The icy spell melts into sparkling flowers.", "Anna bảo vệ chị. Phép lạnh tan thành những bông hoa lấp lánh.", [["protect", "bảo vệ"], ["love", "yêu thương"]]],
    ["6. Summer Returns 🌼", "6. Mùa hè trở lại", "Elsa brings summer back, and the sisters welcome their friends at home.", "Elsa mang mùa hè trở lại, hai chị em vui vẻ đón bạn ở nhà.", [["summer", "mùa hè"], ["friends", "những người bạn"]]],
  ],
  "pocahontas-river": [
    ["1. A Woodland Adventure 🌿", "1. Cuộc phiêu lưu trong rừng", "Pocahontas and her animal friends set out along a quiet river path.", "Pocahontas cùng những người bạn muông thú lên đường theo lối nhỏ bên sông.", [["river", "dòng sông"], ["friends", "những người bạn"]]],
    ["2. A Blocked Path 🍂", "2. Lối đi bị chắn", "The friends find branches across the path and stop to look carefully.", "Các bạn thấy cành cây chắn lối nên dừng lại quan sát cẩn thận.", [["branches", "những cành cây"], ["path", "lối đi"]]],
    ["3. A Tiny Nest 🪺", "3. Chiếc tổ nhỏ", "Pocahontas discovers a little bird nest among the branches and gives it space.", "Pocahontas phát hiện chiếc tổ nhỏ giữa các cành cây và để yên cho chim.", [["nest", "chiếc tổ"], ["bird", "con chim"]]],
    ["4. A Safer Way 🐦", "4. Lối đi an toàn hơn", "The friends choose another trail and listen to birds in the moving leaves.", "Các bạn chọn lối khác và lắng nghe tiếng chim giữa những tán lá lay động.", [["listen", "lắng nghe"], ["safe", "an toàn"]]],
    ["5. A Rest by the River 🍎", "5. Nghỉ chân bên sông", "They rest by the water, share a snack and gather their things before leaving.", "Họ nghỉ bên bờ nước, chia nhau đồ ăn rồi thu dọn trước khi đi.", [["rest", "nghỉ ngơi"], ["snack", "món ăn nhẹ"]]],
    ["6. A Careful Choice 🌳", "6. Một lựa chọn cẩn thận", "The friends return home with a story about how a careful choice can help animals.", "Các bạn trở về nhà với câu chuyện về lựa chọn cẩn thận giúp muông thú.", [["careful", "cẩn thận"], ["animals", "muông thú"]]],
  ],
  "princess-home": [
    ["1. A Dream Home 🏡", "1. Ngôi nhà mơ ước", "Bông and Luna draw a plan for a little dream home where friends can visit.", "Bông và Luna vẽ bản kế hoạch cho ngôi nhà nhỏ để đón bạn bè.", [["home", "ngôi nhà"], ["plan", "kế hoạch"]]],
    ["2. What Friends Need 💬", "2. Điều bạn bè cần", "Bông listens as friends share their ideas for quiet reading and play.", "Bông lắng nghe bạn bè chia sẻ ý tưởng về góc đọc yên tĩnh và chỗ vui chơi.", [["comfortable", "thoải mái"], ["quiet", "yên tĩnh"]]],
    ["3. A Reading Corner 📚", "3. Góc đọc sách", "Bông and Belle arrange books on a low shelf beside a wide clear path.", "Bông và Belle xếp sách lên kệ thấp cạnh lối đi rộng rãi, thông thoáng.", [["shelf", "cái kệ"], ["books", "những cuốn sách"]]],
    ["4. A Healthy Snack 🍉", "4. Món ăn nhẹ lành mạnh", "Tiana brings fruit, and Bông helps everyone wash their hands before sharing.", "Tiana mang trái cây đến, Bông giúp mọi người rửa tay trước khi cùng ăn.", [["fruit", "trái cây"], ["wash", "rửa"]]],
    ["5. A Rainy-Day Plan ☔", "5. Kế hoạch ngày mưa", "When rain begins, Bông and Luna move the welcome game inside and dry wet shoes.", "Trời đổ mưa, Bông và Luna chuyển trò chơi vào nhà và lau giày ướt.", [["rain", "mưa"], ["inside", "bên trong"]]],
    ["6. A Place for Everyone 🧸", "6. Chỗ dành cho mọi người", "Friends read and play in the new home, where everyone has a place to belong.", "Bạn bè đọc sách, vui chơi trong ngôi nhà mới, nơi ai cũng được đón nhận.", [["belong", "thuộc về"], ["welcome", "chào đón"]]],
  ],
  "bong-castle": [
    ["1. The Story Festival 🏰", "1. Lễ hội truyện cổ tích", "Bông and Mulan plan a pretend castle and ask the team what rooms they need.", "Bông và Mulan lên kế hoạch xây lâu đài giả tưởng, hỏi cả đội muốn có phòng nào.", [["team", "đội"], ["plan", "kế hoạch"]]],
    ["2. Ideas for Rooms 🎨", "2. Ý tưởng cho các căn phòng", "Friends suggest an art room, a library and a garden for their castle.", "Các bạn gợi ý phòng mỹ thuật, thư viện và khu vườn cho lâu đài.", [["art room", "phòng mỹ thuật"], ["library", "thư viện"]]],
    ["3. A Tower That Tilts 📦", "3. Tòa tháp bị nghiêng", "The cardboard tower leans, so the team pauses and makes its base wider.", "Tòa tháp bìa nghiêng nên cả đội dừng lại và làm phần đế rộng hơn.", [["tower", "ngọn tháp"], ["base", "phần đế"]]],
    ["4. The River and Bridge 🌊", "4. Dòng sông và cây cầu", "Jasmine draws a garden path and Ariel paints a river. Bông chooses where the bridge goes.", "Jasmine vẽ lối vườn, Ariel tô dòng sông. Bông chọn vị trí đặt cây cầu.", [["river", "dòng sông"], ["bridge", "cây cầu"]]],
    ["5. Helping Hands 🎪", "5. Cùng chung tay", "Each builder chooses a job, helps a teammate and prepares for the festival.", "Mỗi bạn chọn một việc, giúp đồng đội và chuẩn bị cho lễ hội.", [["builder", "người xây dựng"], ["help", "giúp đỡ"]]],
    ["6. The Castle for Every Friend 🎉", "6. Lâu đài dành cho mọi người", "Bông guides her friends through their finished castle, built with shared ideas and patience.", "Bông dẫn bạn bè tham quan lâu đài hoàn thành nhờ ý tưởng chung và sự kiên nhẫn.", [["patient", "kiên nhẫn"], ["share", "chia sẻ"]]],
  ],
};
const generatedFairyArtStories = new Set([
  "rose-castle",
  "secret-garden",
  "goldilocks-garden",
  "cinderella",
  "snow-white",
  "rapunzel",
  "sleeping-beauty",
  "elsa-palace",
  "pocahontas-river",
  "princess-home",
  "bong-castle",
]);
for (const [storyId, panels] of Object.entries(fairyPagePanels)) {
  storyEditions[storyId].pages.forEach((pg, index) => {
    const [title, titleVi, alt, altVi, vocabulary] = panels[index];
    Object.assign(pg, {
      sectionTitle: [title, titleVi],
      image: generatedFairyArtStories.has(storyId)
        ? `assets/fairy-stories/${storyId}-page-${index + 1}.webp`
        : `assets/fairy-stories/${storyId}-page-${index + 1}.svg`,
      imageAlt: [alt, altVi],
      storyCharacter: ({
        "rose-castle": "Belle & Beast",
        "secret-garden": "Bông & Fairy Godmother",
        "goldilocks-garden": "Goldilocks & the Three Bears",
        cinderella: "Cinderella & Fairy Godmother",
        "snow-white": "Snow White & the Seven Dwarfs",
        rapunzel: "Rapunzel & a Friend",
        "sleeping-beauty": "Aurora & the Fairies",
        "elsa-palace": "Elsa & Anna",
        "pocahontas-river": "Pocahontas & her Friends",
        "princess-home": "The Princess & her Friends",
        "bong-castle": "Bông & the Team",
      })[storyId],
      vocabulary,
    });
  });
}

// Token meanings are reviewed for the senses used in these reader editions.
const glossaryRows = `
a an|một
about|về
above|ở phía trên
accident|tai nạn
across|ngang qua
act actions acts|hành động
actually|thực sự
add added adds|thêm vào
adult adult's|người lớn
adventure adventures|chuyến phiêu lưu
afraid|sợ hãi
after|sau
again|lại; một lần nữa
age|thời đại; tuổi
ago|trước đây
agree agrees agreeing|đồng ý; thống nhất
ahead|phía trước
air|không khí
all|tất cả
alone|một mình
although|mặc dù
among|ở giữa
and|và
angry|giận dữ
animal animals|động vật
animated|thuộc phim hoạt hình
anna|Anna
another|một cái khác
answer answers|câu trả lời; trả lời
appears|xuất hiện
apple|quả táo
archive|kho lưu trữ
are is be am|là; thì; ở
ariel|Ariel
around|xung quanh
arrange|sắp xếp
arrive arrives|đến
art|mỹ thuật
as|khi; như
ask asking asks asked|hỏi; đề nghị
asleep|đang ngủ
at|ở; tại; vào lúc
atlas|Atlas
aurora|Aurora
away|đi xa; ra xa
back|trở lại; phía sau
bag|cái túi
bake|nướng bánh
ball|dạ hội
base|chân đế; căn cứ
beast beast's|Beast
because|bởi vì
become becomes became|trở thành
bed beds|giường
before|trước
begin begins began|bắt đầu
behind|ở phía sau
belle|Belle
belong belongs|thuộc về
bench|ghế dài
beside|bên cạnh
beyond|vượt ra ngoài
biography|tiểu sử
bird birds|chim
birthday|ngày sinh; sinh nhật
bite|miếng cắn; cắn
book books|sách
born|được sinh ra
both|cả hai
branches|cành cây
break breaks|phá vỡ; hóa giải
breakfast|bữa sáng
breathe breathes breathing|thở
bridge|cây cầu
bring brings brought|mang đến
build building builds built|xây dựng
builder builders|người xây dựng
bunny|Bunny
but|nhưng
by|bên cạnh; bằng; bởi
bông bông's|Bông
cake|bánh ngọt
calls|gọi
came come comes|đến
can|có thể
cancel|hủy
cannot|không thể
card|tấm thẻ
cardboard|bìa cứng
care cared cares|chăm sóc; quan tâm
careful|cẩn thận
carefully|một cách cẩn thận
carriage|xe ngựa
castle castles|lâu đài
celebrate celebrates|ăn mừng; tán dương
changed changes change changing|thay đổi
chase|đuổi theo
check checked checking checks|kiểm tra
choice|lựa chọn
choose chooses choosing chosen|chọn
cinderella|Lọ Lem
claim claims claiming|nhận định; tuyên bố
class|lớp học
classmates classmate|bạn cùng lớp
classroom|phòng học
clear|rõ ràng
clearly|một cách rõ ràng
climb|leo
clock|đồng hồ
close closes|đóng
closely|sát; gần
clothes|quần áo
clues|manh mối
cold|lạnh; cái lạnh
collect|thu gom
colour|màu sắc
come|đến
comfortable|thoải mái; dễ chịu
compares compare compared comparing|so sánh
control controlled|kiểm soát
conversation|cuộc trò chuyện
copy|sao chép
corner|góc
cottage|ngôi nhà nhỏ
could|có thể
counts|đếm
cover covers|nắp; che phủ
craters|miệng hố
curiosity|sự tò mò; ham tìm hiểu
curse|lời nguyền
curved|cong
daily|hằng ngày
dancing dance|khiêu vũ
date|ngày tháng
day days|ngày
decisions|những quyết định
deep|sâu
describe describes describing|miêu tả
details detail|chi tiết
dialogue|lời thoại
different|khác nhau
dig digging|đào
dinosaur dinosaurs|khủng long
disappear disappears|biến mất
discovering discovers|khám phá; phát hiện
disguise|sự cải trang
display|khu trưng bày; vật trưng bày
disturbing|làm phiền
do does did|làm; trợ động từ trong câu hỏi
door|cánh cửa
doraemon|Doraemon
down|xuống
draw drawing drawings draws|vẽ; bức vẽ
dream dreams|giấc mơ; mơ ước
dress|váy
dry|khô
during|trong khi
each|mỗi
elephant elephants|voi
elsa|Elsa
enchanted|bị phù phép
end ends|kết thúc
enjoy|thích; tận hưởng
even|ngay cả
every|mỗi; mọi
everyone|mọi người
everything|mọi thứ
explain explains explained explaining|giải thích
explore exploring explored|khám phá
extinct|đã tuyệt chủng
fact facts|thông tin có thật
fairies fairy|nàng tiên
falls fall|rơi; ngã
familiar|quen thuộc
family|gia đình
far|xa
father|cha
fear|nỗi sợ
feast|bữa tiệc
feel feels|cảm thấy
festival|lễ hội
fictional|hư cấu
finally|cuối cùng
find finds finding|tìm thấy
finish finished finishes|hoàn thành
first|đầu tiên
fish|cá
fits fit|vừa vặn; phù hợp
fix|sửa
follow follows following|đi theo; làm theo
foot feet|bàn chân
footprints|dấu chân
for|cho; để
forest|rừng
forever|mãi mãi
forgets forgotten|quên
fossil fossils|hóa thạch
free|tự do
freedom|sự tự do
freely|một cách tự do
friend friends|bạn
friendly|thân thiện
from|từ
fruit|trái cây
future|tương lai
game|trò chơi
garden|khu vườn
gates gate|cổng
gathers gather gathering|thu gom; tập hợp
gently|nhẹ nhàng
gian|Gian; Chaien
gift gifts|quà tặng
give gives giving|cho; đưa
glass|thủy tinh; kính
go|đi
godmother|mẹ đỡ đầu
good|tốt
goldilocks|Goldilocks
bear bears|gấu; những chú gấu
porridge|cháo
woods|khu rừng
map|bản đồ
picnic|buổi dã ngoại
warm|ấm
cool|mát; nguội
bowl bowls|cái bát; những cái bát
seed seeds|hạt giống
neighbour neighbours|hàng xóm
cottage|ngôi nhà nhỏ
thank|cảm ơn
wait waits|chờ
flowers|những bông hoa
gothel|Gothel
green|xanh lá
ground|mặt đất
grow growing grows grew|lớn lên; phát triển
guest guests|khách
guide guides|hướng dẫn; người dẫn đường
hair|tóc; lông
hands|bàn tay
happens|xảy ra
hard|vất vả; chăm chỉ
has have|có
he|anh ấy; chàng
hears hear|nghe
help helped helps helping|giúp đỡ
helpers helper|người giúp đỡ
her|cô ấy; của cô ấy
herself|chính cô ấy
hide hides hiding|giấu; che khuất
him|anh ấy; bạn ấy
his|của anh ấy
hold|giữ; nắm
home|ngôi nhà; về nhà
how|như thế nào
hundred|một trăm
hurries|vội vã
hurt|làm đau
ice|băng
idea ideas|ý tưởng
imaginary|tưởng tượng
imagined imagines imagining|tưởng tượng
in|trong; ở
inside|bên trong
instead|thay vào đó
into|vào trong
invent invents|phát minh; bịa ra
invites|mời
it|nó; điều đó
its|của nó
jasmine|Jasmine
job jobs|công việc
join joined|tham gia
just|vừa đúng lúc
keep keeps keeping kept|giữ
kind|tử tế; loại
kindly|một cách tử tế
kindness|lòng tốt
kingdom|vương quốc
kitchen|nhà bếp
know knows|biết
label|nhãn; ghi nhãn
land|vùng đất
larger|lớn hơn
last|cuối cùng; vừa qua
later|sau đó
leads|dẫn đường
leaning leans|nghiêng
learn learned learning learns|học; tìm hiểu
leave leaves leaving|rời đi; để lại; lá cây
lesson|bài học
lets|cho phép
library|thư viện
life|cuộc đời; sự sống
lifts|được hóa giải; nâng lên
link links|đường dẫn
listen listening|lắng nghe
little|nhỏ
live lives lived living|sống; cuộc đời
long|dài; lâu
look looking|nhìn; quan sát
loses|mất; làm rơi
love loved loves loving|yêu thương; tình yêu thương
low|thấp
luna|Luna
made|được làm
magic magical|phép thuật; kỳ diệu
main|chính
make makes making|làm; tạo ra
mammoth mammoths|ma mút
map maps|bản đồ
mark marked marks|đánh dấu; dấu vết
matters|có ý nghĩa; được coi trọng
may|có thể; được phép
meal meals|bữa ăn
means|có nghĩa là
measures|đo
meet meets|gặp
menu|thực đơn
message|thông điệp
midnight|nửa đêm
miners|thợ mỏ
misses|nhớ; thấy thiếu
missing|bị thất lạc
mission|nhiệm vụ
mistake mistakes|sai sót
model models|mô hình
momo|Momo
moon|Mặt Trăng
more|thêm; hơn
morning|buổi sáng
move moved moving|di chuyển
much|nhiều
mulan|Mulan; Mộc Lan
museum|bảo tàng
music|âm nhạc
must|phải
name|tên
near|gần
nearby|ở gần đó
need needing needs needed|cần; nhu cầu
nest|cái tổ
new|mới
next|tiếp theo
no|không
nobita|Nobita; Nô-bi-ta
nobody|không ai
not|không
notebook notebooks|sổ tay
notice notices noticing|nhận thấy
now|bây giờ
observe observed observes observing|quan sát
ocean oceans|đại dương
of|của
offers offer|ngỏ ý; đưa cho
on|trên; vào
one|một
only|chỉ
open opens|mở
or|hoặc
orders|mệnh lệnh; ra lệnh
other|cái khác; còn lại
others|những người khác; những cái khác
out|ra ngoài
outside|bên ngoài
over|phía trên; trông nom khi đi với watch
own|của riêng
pack|chuẩn bị; xếp vào túi
page|trang
paints paint painted|vẽ; sơn; màu vẽ
palace|cung điện
paper|giấy
pass passes|trôi qua; đi qua
past|quá khứ
path|lối đi; lối mòn
patience|sự kiên nhẫn
patient|kiên nhẫn
patiently|một cách kiên nhẫn
people|mọi người
person person's|người; của người đó
pet|thú cưng
petal petals|cánh hoa
piece|miếng; mảnh
place places|nơi; đặt
plan plans|kế hoạch; bản thiết kế
plant planting plants|cây; trồng cây
plastic|nhựa
play|chơi
pocahontas|Pocahontas
points point|chỉ; điểm
poster|áp phích
pot|chậu; nồi
prepares prepare|chuẩn bị
pretend|giả tưởng; giả vờ
prince|hoàng tử
princess|công chúa
problem|vấn đề
project projects|dự án
promises promise|hứa; lời hứa
protect protects protecting|bảo vệ
pulling|kéo
purple|màu tím
put puts|đặt; bỏ vào
queen|hoàng hậu; nữ hoàng
question questions|câu hỏi
quickly|nhanh chóng
quiet|yên tĩnh
quotation|lời trích dẫn
rain|mưa
rapunzel|Rapunzel
reach reaches|đến; với tới
read reading reads|đọc
real|có thật
recommends|khuyên; hướng dẫn
record recorded records|ghi lại; bản ghi
reef reefs|rạn san hô
relatives|họ hàng
reliable|đáng tin cậy
remember remembers remembering|nhớ lại
remove|loại bỏ; xóa
report|báo cáo
respect|tôn trọng
respectfully|một cách tôn trọng
rest rests|nghỉ ngơi; nằm
return returns returning|trở lại
river|dòng sông
rocket rockets|tên lửa
room rooms|phòng; khoảng trống
rose roses|hoa hồng
round|tròn
route|tuyến đường
royal|thuộc hoàng gia
rubbish|rác
run|chạy
rush rushing|vội vã; lao đi
sad|buồn
safe|an toàn
safely|một cách an toàn
save saves|giữ lại; lưu
says say|nói
school|trường học
sea|biển
searches|tìm kiếm
secret|bí mật
see seeing sees saw|nhìn thấy
seed|hạt giống
sends|gửi; cho đi
separate separates|phân biệt; tách riêng
set sets|đặt; bắt đầu khi đi với out
seven|bảy
several|một vài
shapes|hình dáng
share shared shares sharing|chia sẻ
she|cô ấy
shelf|cái kệ
shelter|nơi trú
shizuka|Shizuka; Xuka
shoe shoes|giày
shoot|chồi; mầm cây
should|nên
show shows|cho xem; cho thấy
side|bên; phía
signals|tín hiệu
signs sign|biển báo; ký hiệu
simple|đơn giản
sing singing|hát
sister sisters|chị em gái
sleep sleeping sleeps|ngủ; giấc ngủ
slipper slippers|chiếc giày; giày thủy tinh trong truyện
slips|trượt; tuột ra
slowly|chậm rãi
small|nhỏ
smiles|mỉm cười
snack|đồ ăn nhẹ
snow|tuyết
snowstorm|bão tuyết
so|vì vậy; để
soil|đất trồng
solve|giải quyết
some|một số
someone|ai đó
song|bài hát; tiếng hát
sound|âm thanh
source|nguồn thông tin
space|khoảng trống; vũ trụ
spacesuit|bộ đồ vũ trụ
speak|nói
spell|phép thuật; lời nguyền
spindle|trục quay sợi
spinning|quay; kéo sợi
spot spots|nhìn thấy; chỗ
starts start|bắt đầu
stay staying stays|ở lại
stepfamily|gia đình kế
steps step|bước chân; bước
still|vẫn
stop stops|dừng lại
stories story|câu chuyện
storm|cơn bão
strikes|điểm giờ
stronger|chắc hơn
study studied studies studying|học; nghiên cứu
submarine|tàu ngầm
suggests|đề xuất; gợi ý
suitable|phù hợp
summer|mùa hè
suneo|Suneo; Xêkô
surface|mặt nước; bề mặt
surprises|làm ngạc nhiên
swim swims|bơi
tail|đuôi
take takes taking|lấy; đưa đi; nhận
talk talking talks|nói chuyện
teacher|giáo viên
team teams|đội; nhóm
teammate|đồng đội
tells tell telling|kể; nói
than|hơn
thank thanks|cảm ơn
that|rằng; cái đó
the|từ chỉ người hoặc vật đã xác định
their|của họ
them|họ; các vật đó
then|sau đó
there|ở đó
these|những thứ này
they|họ; chúng
things|những thứ; điều
this|này; điều này
through|qua; xuyên qua
throw|ném; vứt
tiana|Tiana
time times|thời gian; lần
to|đến; để
together|cùng nhau
too|cũng; quá
tool tools|dụng cụ
touch touches touching|chạm
towards|về phía
tower|ngọn tháp
trail|lối đi; vệt dấu chân
travel travels|đi; du hành
tray|cái khay
true|thật lòng; đúng
try trying|thử; cố gắng
turtle turtles|rùa
tusks|ngà
unanswered|chưa có lời đáp
under|ở dưới
understands understand understanding|hiểu
up|lên
upset|buồn bã; lo lắng
use uses used using|dùng
valley|thung lũng
very|rất
visit visits visiting|ghé thăm
voice|tiếng nói
wait waits|chờ
wake wakes waking|thức dậy
walking walks|đi bộ
walls|tường
want wants|muốn
warm|ấm
washes|rửa
watch watches watching|quan sát; trông nom
water watering|nước; tưới nước
way ways|cách; đường
wear|mặc
welcome welcomes welcoming|chào đón
were was|đã là; đã ở
wet|ướt
what|cái gì; điều gì
wheel|bánh xe
when|khi
where|ở đâu
which|nào
while|trong khi
white|trắng; White trong tên Snow White
who|ai; người mà
whole|toàn bộ
why|vì sao
wide|rộng
wider|rộng hơn
will|sẽ
wind|gió
window|cửa sổ
wishes|ước
with|với
without|không có; không làm
wondering wonders|thắc mắc; tự hỏi
woodland|thuộc rừng
words|lời nói; từ
work works worked working|làm việc; công việc; tác phẩm
world|thế giới
worries|lo lắng
would|sẽ; muốn trong lời đề nghị
write writes writing|viết
years year|năm
yet|chưa; vẫn
abilities|khả năng
access|sự tiếp cận
accessible|dễ tiếp cận; dễ sử dụng
account|tài khoản; bản tường thuật
activities|hoạt động
ada ada's|Ada
advice|lời khuyên
advocate|lên tiếng ủng hộ
affect|ảnh hưởng
africa|châu Phi
airlock|buồng khóa khí
alan|Alan
albert|Albert
alexander|Alexander
algorithm|thuật toán
allen|Allen
allows|cho phép
along|dọc theo
alongside|bên cạnh; cùng với
also|cũng
altair|Altair
alternating|luân phiên; xoay chiều
american|thuộc Hoa Kỳ; người Mỹ
analytical|thuộc phân tích; Analytical trong tên máy
ancient|cổ xưa
animal's|của động vật
anne|Anne
anyone|bất kỳ ai
apartheid|chế độ phân biệt chủng tộc apartheid
appearance|ngoại hình
appreciate|trân trọng
area|khu vực
arithmetic|số học; phép tính số học
associated|có liên quan
assuming|tự cho rằng
astronauts|phi hành gia
astronaut's|của phi hành gia
autobiography|tự truyện
babbage's|của Babbage
bacteria|vi khuẩn
bad|xấu; không tốt
beach beaches|bãi biển
beautiful|đẹp
bedroom|phòng ngủ
been|đã; từng
beginning|phần bắt đầu
behaviour|hành vi
belt|dây đai
beneath|ở phía dưới
benefits|lợi ích
big|to; lớn
bill|Bill
bin|thùng rác
biology|sinh học
blows|thổi
board|bảng
bone|xương
bowls|bát
bread|bánh mì
british|thuộc nước Anh; người Anh
broken|bị hỏng
bush|bụi cây
businesses|doanh nghiệp
calculate calculated calculations|tính toán; các phép tính
calf|con non của thú lớn
california|California
camp|trại
carries carry|mang; chở
celebration|lễ ăn mừng
chain|chuỗi
chairs|ghế
challenge|thử thách
chance|cơ hội
charles|Charles
chemistry|hóa học
children|trẻ em
chimpanzees|tinh tinh
chip|Chip
clean|sạch; làm sạch
clever|thông minh; khéo léo
climates|khí hậu
clinic|phòng khám
co|tiền tố mang nghĩa cùng
codebreaking|việc giải mật mã
cogsworth|Cogsworth
collaborators|những người cộng tác
colleagues|đồng nghiệp
colourful|nhiều màu sắc
combine combined|kết hợp
communicate|giao tiếp
communities community|cộng đồng
companies|các công ty
companion|bạn đồng hành
company's|của công ty
comparisons|những sự so sánh
complete completed completes|hoàn thành
computation|sự tính toán
compute|tính toán
computer computers|máy tính
computing|việc tính toán; ngành máy tính
connect connected connects|kết nối
continued|tiếp tục
contribute contributed|đóng góp
contributor|người đóng góp
coral corals|san hô
countdown|đếm ngược
country country's|đất nước; của đất nước
create creates|tạo ra
creative|sáng tạo
creatures|sinh vật
curie|Curie
curious|tò mò; ham tìm hiểu
current|dòng điện; dòng chảy
da|da trong tên Leonardo da Vinci
deafblind|khiếm thính và khiếm thị
deciding|quyết định
democratically|một cách dân chủ
denied|bị từ chối; bị tước
depends|phụ thuộc
design designs|thiết kế; bản thiết kế
designers|nhà thiết kế
desk|bàn học; bàn làm việc
destination|điểm đến
develop developed development|phát triển; sự phát triển
device|thiết bị
difference|sự khác biệt
difficult|khó
dinner|bữa tối
discoveries discovery|khám phá; phát hiện
disease|bệnh
distance|khoảng cách
distant|xa xôi
distinction|sự phân biệt
divide|chia
doing|đang làm
drink|uống; đồ uống
dust|bụi
earlier|sớm hơn; trước đó
early|sớm
earth|Trái Đất
edison|Edison
education|giáo dục
effect|hiệu ứng; tác động
einstein einstein's|Einstein
elected|được bầu
electric electrical|thuộc điện
electricity|điện
electronic|điện tử
elon|Elon
else|khác
encourage encouraged|khuyến khích
engine|động cơ; máy
engineers|kỹ sư
england|nước Anh
entrance|lối vào
environment|môi trường
equal|bình đẳng; bằng nhau
ernst|Ernst
error|sai sót
establish|thành lập
evening|buổi tối
evidence|bằng chứng
exact|chính xác
exciting|thú vị
exhibition|triển lãm
expecting|mong đợi; cho rằng sẽ có
experiments|thí nghiệm
explanation|lời giải thích
explorer|người khám phá
eyes|mắt
fabric|vải
fails|thất bại; không hoạt động
fair|công bằng
fairly|một cách công bằng
famous|nổi tiếng
farm|nông trại
faster|nhanh hơn
favourite|yêu thích
feedback|ý kiến phản hồi
feeding feeds|cho ăn
fermentation|sự lên men
field|lĩnh vực; cánh đồng
filled|được lấp đầy
fine|đẹp; tinh; ổn
fleming fleming's|Fleming
flight|chuyến bay
floor|tầng; sàn
florey|Florey
flower flowers|hoa
fly|bay
food|thức ăn
found|tìm thấy
founded|thành lập
fountain|đài phun nước
france|nước Pháp
fresh|tươi; trong lành
further|thêm nữa
gallery|phòng trưng bày
gardeners|người làm vườn
gentle|dịu dàng; nhẹ nhàng
get|nhận; lấy; trở nên
giant|khổng lồ
glenn|Glenn
gombe|Gombe
goodall|Goodall
graduated|tốt nghiệp
gravitation|lực hấp dẫn
greenhouse|nhà kính
guess guessing|đoán
guidance|sự hướng dẫn
habit|thói quen
habitats|môi trường sống
hall|sảnh; hội trường
hangs|treo
health|sức khỏe
helen|Helen
helmets|mũ bảo hộ
hidden|bị giấu; ẩn
history|lịch sử
honestly|một cách trung thực
house|ngôi nhà
howard|Howard
human|con người
hut|túp lều
học|học trong tên Nguyễn Ngọc Ký
i|tôi; mình
identify|nhận biết; xác định
if|nếu
important|quan trọng
improve improvements|cải thiện; những cải tiến
included|bao gồm
information|thông tin
instructions|hướng dẫn
interested|quan tâm; thích thú
interests|mối quan tâm; sở thích
invention inventions|phát minh
investigation|cuộc điều tra; sự tìm hiểu
involved|tham gia; có liên quan
isaac|Isaac
italy|nước Ý
jane|Jane
john|John
johnson johnson's|Johnson
journey|hành trình
judging|đánh giá
katherine|Katherine
keller keller's|Keller
kenya|Kenya
ký|Ký trong tên Nguyễn Ngọc Ký
laboratory|phòng thí nghiệm
lamp|đèn
lanterns|đèn lồng
laptop|máy tính xách tay
launch|phóng
laws|quy luật; luật
leader|người lãnh đạo
learner learners|người học
left|bên trái; đã rời đi
leonardo|Leonardo
light lighting lights|ánh sáng; chiếu sáng; đèn
like|thích; giống như
linked|được liên kết
list|danh sách
listeners|người nghe
litter|rác vứt bừa bãi
local|địa phương
longer|dài hơn; lâu hơn
lost|bị lạc; đã mất
louis|Louis
lovelace|Lovelace
lucky|may mắn
lumière|Lumière
maathai maathai's|Maathai
machine machines|máy móc
mandela mandela's|Mandela
many|nhiều
marie|Marie
materials|vật liệu; tư liệu
mathematical|thuộc toán học
mathematician|nhà toán học
mathematics|toán học
matter|quan trọng; vật chất
maze|mê cung
mean|có nghĩa là
medicine|thuốc; y học
member|thành viên
memorable|đáng nhớ
method methods|phương pháp
microbes|vi sinh vật
microsoft|Microsoft
might|có thể
millions|hàng triệu
moment|khoảnh khắc
motion|chuyển động
motors|động cơ
mould's|của nấm mốc
movement|phong trào; chuyển động
mrs|bà
mud|bùn
musk|Musk
mvezo|Mvezo
nam|Nam trong tên Việt Nam
nasa|NASA
nature|thiên nhiên
neck|cổ
necked|có cổ; phần sau của từ ghép chỉ cổ
nelson|Nelson
newton|Newton
nguyễn|Nguyễn
ngọc|Ngọc
nikola|Nikola
nobel|Nobel
note notes|ghi chú
numbers|con số
objects|đồ vật
observation observations|sự quan sát; điều quan sát được
off|ra; khỏi
often|thường
olaf|Olaf
old|cũ; xưa
opposed|phản đối
orbital|thuộc quỹ đạo
orchard|vườn cây ăn quả
organise|sắp xếp
our|của chúng ta
outfit outfits|bộ quần áo
paris|Paris
park|công viên
part parts|phần
particularly|đặc biệt
pasteur pasteur's|Pasteur
pasteurization|sự thanh trùng
pattern|quy luật; mẫu
paul|Paul
pause|tạm dừng
peace|hòa bình
penicillin|penicillin
perfect|hoàn hảo
permission|sự cho phép
personal|cá nhân
phonograph|máy ghi âm cơ học
photoelectric|quang điện
photograph|bức ảnh
physics|vật lý
picnic|buổi dã ngoại
picture pictures|bức tranh; hình ảnh
pierre|Pierre
pity|sự thương hại
planet|hành tinh
planning|lập kế hoạch
playground|sân chơi
politely|một cách lịch sự
polonium|nguyên tố polonium
poor|nghèo
possibility|khả năng có thể xảy ra
potts|Potts trong tên Mrs Potts
power|năng lượng; quyền lực
practical|thực tế; hữu ích
practice practise practises|luyện tập
precise|chính xác
preparation|sự chuẩn bị
preserve|bảo tồn
president|tổng thống; chủ tịch
prize prizes|giải thưởng
product products|sản phẩm
professionals|người có chuyên môn
programming|lập trình
programs|chương trình
proof|bằng chứng xác thực
proposed|đề xuất
pumpkin|quả bí ngô
puzzle|câu đố
qualified|có chuyên môn; đủ năng lực
quick|nhanh
quietly|một cách yên lặng
quiz|câu hỏi kiểm tra
race|chủng tộc; cuộc đua
racial|thuộc chủng tộc
radcliffe|Radcliffe
radioactive|có tính phóng xạ
radium|nguyên tố radium
rails|tay vịn; đường ray
raise|nâng lên; nêu lên
rather|thay vì khi đi với than
ready|sẵn sàng
reason|lý do
reasoning|sự suy luận
rebuilt|xây lại
received|nhận được
recognise recognised|nhận ra; được công nhận
relativity|thuyết tương đối
remained|vẫn còn
reminding reminds|nhắc nhở
renaissance|thời Phục Hưng
repair|sửa chữa
research|nghiên cứu
researchers|nhà nghiên cứu
resources|tài nguyên; nguồn lực
respectful respecting|tôn trọng
respond|trả lời; đáp lại
result results|kết quả
rex|rex trong tên khủng long T. rex
ride|đi bằng phương tiện; chuyến đi
right|đúng; bên phải
rights|quyền
rises|mọc lên; dâng lên
riverside|bờ sông
ronald|Ronald
routine|thói quen hằng ngày
rules|quy tắc
safety|sự an toàn
sally|Sally
same|giống nhau; cùng một
saturn|Saturn trong tên tên lửa
sauropod|khủng long chân thằn lằn
science|khoa học
scientists|nhà khoa học
sealed|được đóng kín
seasons|các mùa
seats|chỗ ngồi
second|thứ hai; giây
separation|sự tách biệt
shaped|có hình; tạo nên
sheltering|che chở; trú ẩn
simply|chỉ đơn giản
single|một; đơn lẻ
sketch sketches|bản phác thảo
skills|kỹ năng
sky|bầu trời
slogan|khẩu hiệu
smiljan|Smiljan
snowflake|bông tuyết
snowy|phủ tuyết
soft|mềm
software|phần mềm
solid|vững chắc; ở thể rắn
something|điều gì đó
sort sorts|phân loại; sắp xếp
soup|súp
south|phía nam; Nam trong tên quốc gia
spaceflight|chuyến bay vào vũ trụ
spacex|SpaceX
specialists|chuyên gia
staircase stairs|cầu thang
states|các bang; States trong United States
station|trạm
steve|Steve
stone stones|đá
storybook|sách truyện
stream|dòng suối
strength|sức mạnh; độ bền
struggle|cuộc đấu tranh; sự cố gắng
student|học sinh; sinh viên
such|như vậy
suit|bộ đồ; phù hợp
sullivan|Sullivan
supplies|đồ dùng; cung cấp
support supported supporting|ủng hộ; hỗ trợ
surprising|gây ngạc nhiên
surrounding|xung quanh
swings|xích đu
symbol symbols|biểu tượng; ký hiệu
system systems|hệ thống
t|chữ T trong tên T. rex
tale|câu chuyện
tangled|bị rối
tanzania|Tanzania
task tasks|nhiệm vụ
taste|nếm; vị
teaching|việc giảng dạy
teamwork|sự phối hợp trong đội
technology|công nghệ
telescope|kính thiên văn
tesla tesla's|Tesla
test tested|kiểm tra; thử nghiệm
theories|lý thuyết
think thinking thinks|nghĩ; suy nghĩ
thinkers|người có tư tưởng; nhà tư tưởng
thomas|Thomas
thorny|có gai
those|những thứ đó; những người đó
thoughtful|chu đáo; suy nghĩ kỹ
three|ba
timeline|dòng thời gian
tiny|rất nhỏ
toy|đồ chơi
traces|dấu vết
tracks|dấu chân; dấu vết
training|sự đào tạo; luyện tập
treat treating|đối xử; điều trị
treatment|cách đối xử; sự điều trị
tree|cây
turing turing's|Turing
turns|lượt; xoay
two|hai
tôi|tôi
uncertain|chưa chắc chắn
unclear|chưa rõ
unexpected|bất ngờ
unfair|không công bằng
united|thống nhất; United trong tên quốc gia
universal|phổ quát
unknown|chưa biết
us|chúng ta; chúng tôi
useful|hữu ích
users|người dùng
vaccines|vắc-xin
value|coi trọng; giá trị
vehicles|phương tiện
version versions|phiên bản
vet|bác sĩ thú y
vietnam|Việt Nam
view|cảnh nhìn; xem
viewing|xem; ngắm
village|làng
vinci|Vinci trong tên Leonardo da Vinci
visitors|khách ghé thăm
walkway|lối đi bộ
wangari|Wangari
war|chiến tranh
warsaw|Warsaw
wayne|Wayne
we|chúng ta; chúng tôi
weather|thời tiết
well|tốt; khỏe
whale whales|cá voi
whether|liệu; có hay không
wild|hoang dã
within|trong phạm vi
woman|người phụ nữ
woolly|có lông dày
workers|người lao động
workshop|xưởng
wozniak|Wozniak
writer|người viết; nhà văn
bee bees|ong
bloom blooms|nở hoa; hoa nở
dew|sương; giọt sương
fountain|đài phun nước
ivy|cây thường xuân
key keys|chìa khóa
lantern|đèn lồng
moonrise|lúc trăng lên
nectar|mật hoa
path paths|lối đi; lối mòn
you|bạn; con
đi|đi
định|định trong lời gốc tiếng Việt

castle|lâu đài
city|thành phố
kindest|tốt bụng nhất
tram|xe điện
shops|các cửa hàng
dwarf|chú lùn
neighborhood|khu phố
plaza|quảng trường
waves|vẫy tay
neighbors|hàng xóm
seller's|của người bán hàng
mirror|gương thần
woke|tỉnh dậy
huntsman|người thợ săn
dwarfs|những chú lùn
mountain|ngọn núi
seller|người bán hàng
sleep|giấc ngủ
horse|ngựa
woke|tỉnh dậy`;

export const readerGlossary = Object.fromEntries(
  glossaryRows.trim().split("\n").flatMap((row) => {
    const [tokens, meaning] = row.split("|");
    return tokens.split(" ").flatMap((token) => {
      const entries = [[token, meaning]];
      if (token.includes("'")) entries.push([token.replaceAll("'", "’"), meaning]);
      return entries;
    });
  }),
);
