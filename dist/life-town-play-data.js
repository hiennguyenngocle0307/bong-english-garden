// Life Town play layer: what people want, jobs with customers, recipes, multi-step puzzles.
// Everything is original. Positions are % of the 16:9 scene.

// ---------- Kitchen lab ----------
// Blender: put 2–3 things in, tap to blend. Unknown mixes make a "mystery smoothie".
export const blenderRecipes = [
  { id: "shake_banana", inputs: ["banana", "milk"], hint: ["Yellow fruit and white milk make a yellow drink.", "Quả màu vàng và sữa trắng làm ra đồ uống màu vàng."] },
  { id: "shake_strawberry", inputs: ["strawberry", "milk"], hint: ["A red berry and milk make a pink drink.", "Quả mọng màu đỏ và sữa làm ra đồ uống màu hồng."] },
  { id: "juice_fruit", inputs: ["apple", "orange"], hint: ["An apple and an orange make fruit juice.", "Táo và cam làm ra nước ép trái cây."] },
  { id: "smoothie_grape", inputs: ["apple", "grapes"], hint: ["Purple grapes and a red apple make a purple drink.", "Nho tím và táo đỏ làm ra đồ uống màu tím."] },
  { id: "smoothie_melon", inputs: ["strawberry", "watermelon"], hint: ["Two red fruits make a red smoothie.", "Hai loại quả màu đỏ làm ra sinh tố màu đỏ."] },
  { id: "juice_carrot", inputs: ["carrot", "orange"], hint: ["Two orange things make an orange juice.", "Hai thứ màu cam làm ra nước ép màu cam."] },
  { id: "smoothie_green", inputs: ["apple", "banana", "water"], hint: ["Apple, banana and water make a green smoothie.", "Táo, chuối và nước làm ra sinh tố xanh."] },
  { id: "smoothie_rainbow", inputs: ["banana", "grapes", "strawberry"], hint: ["Red, yellow and purple fruit make a rainbow!", "Quả đỏ, vàng và tím làm ra cầu vồng!"], puzzle: "rainbow" },
];
// The bakery oven already turns one thing into another (see life-town-data.js). Listed here for the recipe book.
export const ovenRecipes = [
  { id: "cake", input: "egg" }, { id: "popcorn", input: "corn" }, { id: "pizza", input: "tomato" },
  { id: "pie", input: "apple" }, { id: "sandwich", input: "bread" }, { id: "cupcake", input: "milk" },
];

// ---------- Wishes: people in town want things ----------
export const wishFoods = {
  1: ["apple", "banana", "cake", "cookie", "bread", "pizza", "orange", "strawberry", "cupcake", "donut", "sandwich", "icecream"],
  3: ["grapes", "watermelon", "croissant", "cheese", "pie", "popcorn", "carrot", "corn"],
};
export const wishDrinks = { 1: ["milk", "juice", "water"], 2: ["tea"], 3: ["shake_banana", "shake_strawberry", "juice_fruit"] };
export const wishToys = ["teddy", "ball", "balloon", "car", "yoyo", "puzzle", "kite", "drum"];
export const wishKinds = {
  hungry: { emoji: "🍽️", mood: "hungry", vi: "đói bụng" },
  thirsty: { emoji: "💦", mood: "hungry", vi: "khát nước" },
  sleepy: { emoji: "😴", mood: "sleepy", vi: "buồn ngủ" },
  dirty: { emoji: "🛁", mood: "yuck", vi: "bị bẩn" },
  sick: { emoji: "🤒", mood: "sick", vi: "bị ốm" },
  hurt: { emoji: "🩹", mood: "sad", vi: "bị đau" },
  sad: { emoji: "😢", mood: "sad", vi: "buồn" },
  bored: { emoji: "🥱", mood: "sad", vi: "buồn chán" },
  tv: { emoji: "📺", mood: "wow", vi: "muốn xem ti vi" },
  want: { emoji: "💭", mood: "", vi: "đang chờ Bông mang đồ tới" },
};
// Milestones for helping people.
export const helperBadges = [
  { n: 5, ref: "medal", en: "Little helper", vi: "Bạn nhỏ tốt bụng" },
  { n: 15, ref: "trophy", en: "Super helper", vi: "Siêu nhân giúp đỡ" },
  { n: 30, ref: "gem", en: "Town hero", vi: "Người hùng thị trấn" },
  { n: 50, ref: "rainbow", en: "Sunny Hill star", vi: "Ngôi sao Sunny Hill" },
];

// ---------- Jobs: five customers, three stars each ----------
export const townJobs = [
  { id: "babysit", loc: "home", emoji: "🍼", title: "Babysitter", vi: "Trông bé Sữa", how: "Bé Sữa muốn nhiều thứ. Nghe em nói rồi giúp em: cho ăn, cho đi ngủ, tắm, đưa đồ chơi.", spot: null },
  { id: "cafe", loc: "bakery", emoji: "☕", title: "Café helper", vi: "Phục vụ quán bánh", how: "Khách gọi món. Lấy bánh ở tủ bánh, đồ uống ở kệ đồ uống, trái cây ở giỏ, rồi kéo đúng món thả vào khách.", spot: { x: 81, y: 98 } },
  { id: "shop", loc: "market", emoji: "🧺", title: "Shopkeeper", vi: "Bán hàng ở chợ", how: "Khách cần đúng số lượng. Chạm sạp rau quả hoặc quầy hàng để lấy đồ, đếm cẩn thận rồi thả vào khách.", spot: { x: 66, y: 99 } },
  { id: "teacher", loc: "school", emoji: "✏️", title: "Teacher's helper", vi: "Trợ giảng của cô Lily", how: "Các bạn cần đồ dùng học tập. Lấy ở kệ sách rồi đưa đúng thứ, đúng số lượng.", spot: { x: 44, y: 98 } },
  { id: "seek", loc: "park", emoji: "🙈", title: "Hide and seek", vi: "Trốn tìm", how: "Các con vật trốn khắp công viên. Nghe gợi ý (behind, under, in, on…) rồi chạm đúng chỗ.", spot: null },
  { id: "doctor", loc: "clinic", emoji: "🩺", title: "Little doctor", vi: "Bác sĩ nhí", how: "Bệnh nhân kể bị gì. Chọn đúng dụng cụ: nhiệt kế, ống nghe, máy X-quang, cân, tranh sức khỏe, rồi chữa bằng thuốc, băng dán hay kính.", spot: { x: 70, y: 58 } },
  { id: "stylist", loc: "salon", emoji: "💇", title: "Hair stylist", vi: "Thợ làm tóc", how: "Khách muốn kiểu tóc mới. Kéo kéo ✂️ để cắt ngắn, thuốc mọc tóc để dài ra, thuốc nhuộm để đổi màu, và đeo phụ kiện.", spot: { x: 51, y: 66 } },
  { id: "farmer", loc: "farm", emoji: "🧑‍🌾", title: "Farmer", vi: "Nông dân nhí", how: "Khách và cô Rosa nhờ việc ở nông trại: cho con vật ăn, lấy trứng, sữa, trồng và tưới cây.", spot: { x: 70, y: 99 } },
];
export const jobLevels = [
  { n: 1, en: "Easy", vi: "Dễ", note: "Có hình và tiếng Việt" },
  { n: 2, en: "Medium", vi: "Vừa", note: "Chỉ có chữ tiếng Anh" },
  { n: 3, en: "Hard", vi: "Khó", note: "Chỉ nghe, không có chữ" },
];
export const visitorNames = ["Leo", "Ava", "Ben", "Zoe", "Max", "Ella", "Kai", "Lucy", "Tim", "Nina", "Jack", "Ruby", "Sam", "Lola", "Finn", "Ivy"];
export const cafeMenu = { 1: ["cake", "cupcake", "cookie", "donut", "bread", "croissant", "milk", "juice", "tea"], 2: ["water", "pizza"], 3: ["shake_banana", "shake_strawberry", "pie", "popcorn", "juice_fruit"] };
export const shopShelf = ["apple", "banana", "orange", "grapes", "carrot", "bread", "cheese", "milk", "cookie", "teddy", "ball", "balloon"];
export const schoolThings = ["book", "pencil", "crayon", "ruler", "paintbrush", "scissors", "schoolbag"];
export const doctorCases = [
  { id: "knee", lvl: 1, en: "Ouch! I fell down. My knee hurts.", vi: "Ui da! Con bị ngã, đau đầu gối.", steps: ["bandage"] },
  { id: "tummy", lvl: 1, en: "My tummy hurts. I need some medicine.", vi: "Con đau bụng. Con cần thuốc.", steps: ["medicine"] },
  { id: "thirsty", lvl: 1, en: "I feel weak. Can I have some water?", vi: "Con thấy mệt. Cho con chút nước nhé?", steps: ["water"] },
  { id: "fever", lvl: 2, en: "I feel very hot. Do I have a fever?", vi: "Con thấy nóng quá. Con có bị sốt không?", steps: ["thermometer", "medicine"] },
  { id: "cough", lvl: 2, en: "Cough, cough! Please listen to my chest.", vi: "Khụ khụ! Bác sĩ nghe ngực con đi.", steps: ["stethoscope", "medicine"] },
  { id: "arm", lvl: 2, en: "Ouch! My arm hurts. Is it broken?", vi: "Ui! Tay con đau. Có bị gãy không?", steps: ["xray", "bandage"] },
  { id: "eyes", lvl: 3, en: "I can't see well. I need some glasses.", vi: "Con nhìn không rõ. Con cần một cặp kính.", steps: ["glasses"] },
  { id: "heart", lvl: 3, en: "Where is my heart? Show me, then listen to it.", vi: "Tim con ở đâu? Chỉ cho con rồi nghe tim nhé.", steps: ["chart", "stethoscope"] },
  { id: "weigh", lvl: 3, en: "How heavy am I? Please weigh me.", vi: "Con nặng bao nhiêu? Cân con với.", steps: ["scale"] },
  { id: "leg", lvl: 3, en: "I fell off my bike. Please check my leg bones.", vi: "Con ngã xe. Kiểm tra xương chân giúp con.", steps: ["xray", "bandage"] },
];
export const doctorTools = { thermometer: "Let's check your temperature. 39 degrees! You have a fever.", stethoscope: "Breathe in… breathe out. Boom-boom, boom-boom!", xray: "Look at the X-ray. I can see the bones!", chart: "Look at the poster. This is your heart. Boom-boom!", scale: "Stand on the scale, please." };
export const hairLength = { long: "long", braid: "long", pigtails: "long", pony: "long", bob: "bob", curly: "bob", short: "short", spiky: "short", tuft: "short", bald: "short", bun: "long" };
export const stylistWear = ["bow", "hairflower", "cap", "sunglasses", "glasses"];
// Farm requests: deliver things to the customer, or make something happen (events since the request began).
export const farmRequests = [
  { lvl: 1, en: "My hen is hungry. Please give her some corn.", vi: "Gà mái đói rồi. Cho gà ăn ngô nhé.", event: "feed:hen:corn" },
  { lvl: 1, en: "Please give the cow a carrot.", vi: "Cho bò ăn cà rốt nhé.", event: "feed:cow:carrot" },
  { lvl: 1, en: "The pig wants an apple.", vi: "Chú heo muốn ăn táo.", event: "feed:pig:apple" },
  { lvl: 1, en: "Can I have an egg, please?", vi: "Cho cô một quả trứng nhé?", items: { egg: 1 } },
  { lvl: 2, en: "Can I have two eggs and some milk?", vi: "Cho cô hai quả trứng và sữa nhé?", items: { egg: 2, milk: 1 } },
  { lvl: 2, en: "Please plant some seeds in the garden.", vi: "Gieo hạt giống vào vườn nhé.", event: "plant" },
  { lvl: 2, en: "The garden is dry. Please water the plants.", vi: "Vườn khô rồi. Tưới cây nhé.", event: "water" },
  { lvl: 2, en: "The rabbit is hungry. What does a rabbit eat? A carrot!", vi: "Thỏ đói. Thỏ ăn gì nhỉ? Cà rốt!", event: "feed:rabbit:carrot" },
  { lvl: 3, en: "Please grow a carrot and give it to me.", vi: "Trồng một củ cà rốt rồi đưa cho cô.", items: { carrot: 1 }, event: "harvest:carrot" },
  { lvl: 3, en: "I want a sunflower for my mum.", vi: "Cháu muốn một bông hướng dương tặng mẹ.", items: { sunflower: 1 } },
  { lvl: 3, en: "Please help an egg hatch. I want to see a chick!", vi: "Giúp quả trứng nở nhé. Cháu muốn xem gà con!", event: "hatch" },
  { lvl: 3, en: "Can I have three eggs, please?", vi: "Cho cháu ba quả trứng nhé?", items: { egg: 3 } },
];
// Hide and seek: where the animals hide (prepositions!).
export const hideSpots = {
  park: [
    { id: "tree", en: "behind the tree", vi: "sau cái cây", x: 0, y: 0, w: 27, h: 56 },
    { id: "bench", en: "under the bench", vi: "dưới ghế đá", x: 9, y: 44, w: 17, h: 10 },
    { id: "pond", en: "in the pond", vi: "trong cái ao", x: 62, y: 53, w: 36, h: 16 },
    { id: "swing", en: "on the swing", vi: "trên xích đu", x: 57, y: 23, w: 12, h: 18 },
    { id: "cart", en: "behind the snack hut", vi: "sau chòi ăn vặt", x: 81, y: 15, w: 14, h: 24 },
    { id: "cloud", en: "on the cloud", vi: "trên đám mây", x: 45, y: 3, w: 10, h: 9 },
    { id: "slide", en: "on the slide", vi: "trên cầu trượt", x: 35, y: 28, w: 9, h: 12 },
    { id: "fountain", en: "in the fountain", vi: "trong đài phun nước", x: 40, y: 54, w: 12, h: 20 },
  ],
};
export const hiders = [
  { ref: "puppy", en: "the puppy", vi: "cún con" }, { ref: "kitten", en: "the kitten", vi: "mèo con" },
  { ref: "rabbit", en: "the rabbit", vi: "con thỏ" }, { ref: "duck", en: "the duck", vi: "con vịt" },
  { ref: "hamster", en: "the hamster", vi: "chuột hamster" }, { ref: "frog", en: "the frog", vi: "con ếch" },
  { ref: "turtle", en: "the turtle", vi: "con rùa" }, { ref: "parrot", en: "the parrot", vi: "con vẹt" },
];

// ---------- TV channels (the cooking show gives hints!) ----------
export const tvChannels = [
  { id: "cartoon", show: "🐻", en: "Cartoon time! The bear is dancing.", vi: "Giờ hoạt hình! Chú gấu đang nhảy múa." },
  { id: "weather", show: "☀️", en: "The weather today: it's sunny and hot!", vi: "Thời tiết hôm nay: trời nắng và nóng!" },
  { id: "rain", show: "🌧️", en: "It's rainy today. Take your umbrella!", vi: "Hôm nay trời mưa. Nhớ mang ô nhé!" },
  { id: "music", show: "🎵", en: "Music time! Let's sing and dance!", vi: "Giờ âm nhạc! Cùng hát và nhảy nào!" },
  { id: "animals", show: "🦁", en: "Animal show: the lion says ROAR!", vi: "Thế giới động vật: sư tử kêu GẦM!" },
  { id: "cooking", show: "👩‍🍳", en: "Cooking show!", vi: "Chương trình nấu ăn!" },
  { id: "snow", show: "⛄", en: "It's snowy and cold. Let's make a snowman!", vi: "Trời có tuyết và lạnh. Làm người tuyết nào!" },
];

// ---------- Multi-step puzzles (like the secret combos in Toca) ----------
export const townPuzzles = [
  { id: "chick", emoji: "🐣", loc: "farm", en: "Put an egg in the nest. Then bring the hen to sit on it.", vi: "Đặt quả trứng vào tổ. Rồi đưa gà mái đến ấp trứng." },
  { id: "sunflower", emoji: "🌻", loc: "farm", en: "Plant seeds in the bed on the right. Water it three times.", vi: "Gieo hạt ở luống bên phải. Tưới nước ba lần." },
  { id: "rainbow", emoji: "🌈", loc: "bakery", en: "Blend a red, a yellow and a purple fruit together.", vi: "Xay chung một quả màu đỏ, một quả vàng và một quả tím." },
  { id: "treasure", emoji: "🗝️", loc: "park", en: "Find a key in the market. Use it on the treasure chest in the park.", vi: "Tìm chìa khóa ở chợ. Dùng nó mở rương kho báu ở công viên." },
  { id: "party", emoji: "🪩", loc: "home", en: "Turn the TV to music. Bring three friends to dance near it.", vi: "Chuyển ti vi sang kênh âm nhạc. Đưa ba người bạn đến nhảy cạnh ti vi." },
  { id: "teddyxray", emoji: "🧸", loc: "clinic", en: "What is inside a teddy bear? Put it in the X-ray machine.", vi: "Trong gấu bông có gì? Đặt gấu vào máy X-quang." },
  { id: "crown", emoji: "👑", loc: "salon", en: "Touch a friend with the magic wand.", vi: "Chạm đũa phép vào một người bạn." },
  { id: "bubbles", emoji: "🫧", loc: "home", en: "Give a dog or a puppy a bubble bath.", vi: "Tắm bong bóng cho chú chó hoặc cún con." },
  { id: "starwish", emoji: "🌠", loc: "park", en: "At night, make a wish at the fountain.", vi: "Vào ban đêm, ước một điều ở đài phun nước." },
  { id: "bigdino", emoji: "🦕", loc: "clinic", en: "How heavy is a dinosaur? Put one on the scale.", vi: "Khủng long nặng bao nhiêu? Đặt khủng long lên cân." },
];
export const gumballPrizes = ["ball", "yoyo", "balloon", "lollipop", "car", "bow", "hairflower", "sunglasses", "shell", "star", "cookie", "puzzle"];
export const fountainWishes = ["shell", "frog", "duck", "butterfly", "star", "rainbow", "gem", "lollipop"];
export const pianoKeys = [
  { id: "red", en: "red", vi: "đỏ", color: "#ef5b5b", f: 261.6 }, { id: "orange", en: "orange", vi: "cam", color: "#ffb347", f: 293.7 },
  { id: "yellow", en: "yellow", vi: "vàng", color: "#ffe066", f: 329.6 }, { id: "green", en: "green", vi: "xanh lá", color: "#7fd8a6", f: 349.2 },
  { id: "blue", en: "blue", vi: "xanh dương", color: "#6cc4f0", f: 392.0 }, { id: "purple", en: "purple", vi: "tím", color: "#9b7cf0", f: 440.0 },
];
