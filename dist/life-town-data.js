// Sunny Hill Town · Bông's life-sim world. Original characters, places and art.
// Positions are percentages of the 16:9 scene (x from left, y from top).

const I = (ref, emoji, en, vi, cat, extra = {}) => ({ ref, emoji, en, vi, cat, ...extra });

export const townItems = [
  // Food
  I("apple", "🍎", "apple", "quả táo", "food", { food: true, price: 2 }),
  I("banana", "🍌", "banana", "quả chuối", "food", { food: true, price: 2 }),
  I("orange", "🍊", "orange", "quả cam", "food", { food: true, price: 2 }),
  I("grapes", "🍇", "grapes", "chùm nho", "food", { food: true, price: 3 }),
  I("strawberry", "🍓", "strawberry", "quả dâu tây", "food", { food: true, price: 3 }),
  I("watermelon", "🍉", "watermelon", "dưa hấu", "food", { food: true, price: 4 }),
  I("carrot", "🥕", "carrot", "củ cà rốt", "food", { food: true, price: 2 }),
  I("corn", "🌽", "corn", "bắp ngô", "food", { food: true, price: 2 }),
  I("tomato", "🍅", "tomato", "quả cà chua", "food", { food: true, price: 2 }),
  I("egg", "🥚", "egg", "quả trứng", "food", { food: true, price: 2 }),
  I("milk", "🥛", "milk", "sữa", "food", { food: true, drink: true, price: 3 }),
  I("juice", "🧃", "juice", "nước ép", "food", { food: true, drink: true, price: 3 }),
  I("water", "💧", "water", "nước", "food", { food: true, drink: true }),
  I("tea", "🍵", "tea", "trà", "food", { food: true, drink: true }),
  I("bread", "🍞", "bread", "bánh mì", "food", { food: true, price: 3 }),
  I("croissant", "🥐", "croissant", "bánh sừng bò", "food", { food: true }),
  I("cake", "🍰", "cake", "bánh kem", "food", { food: true, price: 5 }),
  I("cupcake", "🧁", "cupcake", "bánh cupcake", "food", { food: true }),
  I("cookie", "🍪", "cookie", "bánh quy", "food", { food: true, price: 2 }),
  I("donut", "🍩", "donut", "bánh vòng", "food", { food: true }),
  I("pizza", "🍕", "pizza", "bánh pizza", "food", { food: true }),
  I("sandwich", "🥪", "sandwich", "bánh kẹp", "food", { food: true, price: 4 }),
  I("cheese", "🧀", "cheese", "phô mai", "food", { food: true, price: 3 }),
  I("icecream", "🍦", "ice cream", "kem", "food", { food: true }),
  I("lollipop", "🍭", "lollipop", "kẹo mút", "food", { food: true }),
  I("noodles", "🍜", "noodles", "mì", "food", { food: true, price: 4 }),
  I("rice", "🍚", "rice", "cơm", "food", { food: true, price: 3 }),
  // Toys
  I("teddy", "🧸", "teddy bear", "gấu bông", "toy", { price: 10 }),
  I("ball", "⚽", "ball", "quả bóng", "toy", { price: 8 }),
  I("kite", "🪁", "kite", "con diều", "toy", { price: 10 }),
  I("balloon", "🎈", "balloon", "bóng bay", "toy", { price: 5 }),
  I("robot", "🤖", "robot", "người máy", "toy", { price: 15 }),
  I("car", "🚗", "toy car", "ô tô đồ chơi", "toy", { price: 12 }),
  I("yoyo", "🪀", "yo-yo", "con quay yo-yo", "toy", { price: 6 }),
  I("puzzle", "🧩", "puzzle", "trò xếp hình", "toy", { price: 8 }),
  I("drum", "🥁", "drum", "cái trống", "toy", { price: 12 }),
  I("guitar", "🎸", "guitar", "đàn ghi-ta", "toy", { price: 18 }),
  I("gift", "🎁", "present", "món quà", "toy", { price: 10 }),
  // School
  I("book", "📕", "book", "quyển sách", "school", { price: 4 }),
  I("pencil", "✏️", "pencil", "bút chì", "school", { price: 2 }),
  I("crayon", "🖍️", "crayon", "bút sáp", "school", { price: 2 }),
  I("ruler", "📏", "ruler", "thước kẻ", "school", { price: 2 }),
  I("scissors", "✂️", "scissors", "cái kéo", "school", { price: 3 }),
  I("schoolbag", "🎒", "school bag", "cặp sách", "school", { price: 10 }),
  I("paintbrush", "🖌️", "paintbrush", "cọ vẽ", "school", { price: 3 }),
  // Clinic
  I("bandage", "🩹", "bandage", "băng dán", "clinic"),
  I("medicine", "💊", "medicine", "thuốc", "clinic"),
  I("thermometer", "🌡️", "thermometer", "nhiệt kế", "clinic"),
  I("stethoscope", "🩺", "stethoscope", "ống nghe", "clinic"),
  // Beauty
  I("lipstick", "💄", "lipstick", "son môi", "beauty", { price: 6 }),
  I("nailpolish", "💅", "nail polish", "sơn móng tay", "beauty", { price: 6 }),
  I("mirror", "🪞", "mirror", "cái gương", "beauty", { price: 8 }),
  // Home
  I("chair", "🪑", "chair", "cái ghế", "home", { price: 10 }),
  I("plant", "🪴", "plant", "chậu cây", "home", { price: 8 }),
  I("flowers", "💐", "flowers", "bó hoa", "home", { price: 6 }),
  I("clock", "⏰", "clock", "đồng hồ", "home", { price: 9 }),
  I("tv", "📺", "TV", "ti vi", "home", { price: 25 }),
  I("sofa", "🛋️", "sofa", "ghế sô-pha", "home", { price: 25 }),
  I("bed", "🛏️", "bed", "cái giường", "home", { price: 22 }),
  I("bathtub", "🛁", "bathtub", "bồn tắm", "home", { price: 20 }),
  I("picture", "🖼️", "picture", "bức tranh", "home", { price: 12 }),
  I("candle", "🕯️", "candle", "cây nến", "home", { price: 4 }),
  I("basket", "🧺", "basket", "cái giỏ", "home", { price: 5 }),
  I("umbrella", "☂️", "umbrella", "cái ô", "home", { price: 7 }),
  I("tulip", "🌷", "flower", "bông hoa", "home", { price: 3 }),
  // Things you can wear: drop them on a person.
  I("crown", "👑", "crown", "vương miện", "wear", { wear: "head", price: 40 }),
  I("tophat", "🎩", "top hat", "mũ chóp", "wear", { wear: "head", price: 20 }),
  I("cap", "🧢", "cap", "mũ lưỡi trai", "wear", { wear: "head", price: 12 }),
  I("bow", "🎀", "bow", "cái nơ", "wear", { wear: "head", price: 8 }),
  I("sunhat", "👒", "sun hat", "mũ rộng vành", "wear", { wear: "head", price: 15 }),
  I("gradcap", "🎓", "graduation cap", "mũ tốt nghiệp", "wear", { wear: "head", price: 18 }),
  I("hairflower", "🌸", "hair flower", "hoa cài tóc", "wear", { wear: "head", price: 5 }),
  I("glasses", "👓", "glasses", "mắt kính", "wear", { wear: "face", price: 10 }),
  I("sunglasses", "🕶️", "sunglasses", "kính râm", "wear", { wear: "face", price: 12 }),
  // Animals: feed them by dropping food on them.
  I("dog", "🐕", "dog", "con chó", "pet", { pet: true, sound: "Woof woof!", price: 35 }),
  I("cat", "🐈", "cat", "con mèo", "pet", { pet: true, sound: "Meow!", price: 35 }),
  I("kitten", "🐱", "kitten", "mèo con", "pet", { pet: true, sound: "Mew mew!" }),
  I("rabbit", "🐇", "rabbit", "con thỏ", "pet", { pet: true, sound: "Hop hop!", price: 30 }),
  I("hamster", "🐹", "hamster", "chuột hamster", "pet", { pet: true, sound: "Squeak!", price: 25 }),
  I("turtle", "🐢", "turtle", "con rùa", "pet", { pet: true, sound: "Slow and steady!", price: 28 }),
  I("parrot", "🦜", "parrot", "con vẹt", "pet", { pet: true, sound: "Hello! Hello!", price: 32 }),
  I("duck", "🦆", "duck", "con vịt", "pet", { pet: true, sound: "Quack quack!" }),
  I("cow", "🐄", "cow", "con bò", "pet", { pet: true, sound: "Moo!" }),
  I("hen", "🐔", "hen", "con gà mái", "pet", { pet: true, sound: "Cluck cluck!" }),
  I("pig", "🐖", "pig", "con heo", "pet", { pet: true, sound: "Oink oink!" }),
  I("sheep", "🐑", "sheep", "con cừu", "pet", { pet: true, sound: "Baa!" }),
  I("chick", "🐤", "chick", "gà con", "pet", { pet: true, sound: "Cheep cheep!" }),
  // Secret finds, cooking results and magic pets
  I("star", "⭐", "star", "ngôi sao", "secret"),
  I("gem", "💎", "gem", "viên đá quý", "secret"),
  I("rainbow", "🌈", "rainbow", "cầu vồng", "secret"),
  I("key", "🗝️", "key", "chìa khóa", "secret"),
  I("magicwand", "🪄", "magic wand", "đũa phép", "secret"),
  I("crystal", "🔮", "crystal ball", "quả cầu pha lê", "secret"),
  I("shell", "🐚", "shell", "vỏ ốc", "secret"),
  I("popcorn", "🍿", "popcorn", "bỏng ngô", "food", { food: true }),
  I("pie", "🥧", "pie", "bánh nướng", "food", { food: true }),
  I("mouse", "🐭", "mouse", "chú chuột", "pet", { pet: true, sound: "Squeak squeak!" }),
  I("snail", "🐌", "snail", "con ốc sên", "pet", { pet: true, sound: "Slowly, slowly!" }),
  I("owl", "🦉", "owl", "con cú", "pet", { pet: true, sound: "Hoo hoo!" }),
  I("ladybug", "🐞", "ladybird", "bọ rùa", "pet", { pet: true, sound: "Buzz!" }),
  I("frog", "🐸", "frog", "con ếch", "pet", { pet: true, sound: "Ribbit!" }),
  I("butterfly", "🦋", "butterfly", "con bướm", "pet", { pet: true, sound: "Flutter flutter!" }),
  I("puppy", "🐶", "puppy", "cún con", "pet", { pet: true, sound: "Woof! Woof!" }),
  I("unicorn", "🦄", "unicorn", "kỳ lân", "pet", { pet: true, sound: "Neigh! I am magic!" }),
  I("dinosaur", "🦕", "dinosaur", "khủng long", "pet", { pet: true, sound: "Roar! I'm friendly!" }),
  // Kitchen lab: blender drinks (drawn as coloured cups)
  I("shake_banana", "🥤", "banana milkshake", "sữa lắc chuối", "food", { food: true, drink: true, cup: "#ffe066" }),
  I("shake_strawberry", "🥤", "strawberry milkshake", "sữa lắc dâu", "food", { food: true, drink: true, cup: "#ff8fb1" }),
  I("juice_fruit", "🥤", "fruit juice", "nước ép trái cây", "food", { food: true, drink: true, cup: "#ffb347" }),
  I("smoothie_grape", "🥤", "grape smoothie", "sinh tố nho", "food", { food: true, drink: true, cup: "#9b6cf0" }),
  I("smoothie_melon", "🥤", "watermelon smoothie", "sinh tố dưa hấu", "food", { food: true, drink: true, cup: "#ef5b5b" }),
  I("juice_carrot", "🥤", "carrot juice", "nước ép cà rốt", "food", { food: true, drink: true, cup: "#ff8a3d" }),
  I("smoothie_green", "🥤", "green smoothie", "sinh tố xanh", "food", { food: true, drink: true, cup: "#7fd8a6" }),
  I("smoothie_rainbow", "🥤", "rainbow smoothie", "sinh tố cầu vồng", "food", { food: true, drink: true, cup: "rainbow" }),
  I("smoothie_mystery", "🥤", "mystery smoothie", "sinh tố bí ẩn", "food", { food: true, drink: true, cup: "#9c7b5b" }),
  // Farm and salon tools
  I("seeds", "🌱", "seeds", "hạt giống", "farm", { packet: "#7fd8a6" }),
  I("sunflower", "🌻", "sunflower", "hoa hướng dương", "home"),
  I("shampoo", "🧴", "shampoo", "dầu gội", "beauty"),
  I("grower", "🧴", "hair grower", "thuốc mọc tóc", "beauty", { bottle: "#7fd8a6", tool: "grow" }),
  I("dye_pink", "🧴", "pink hair dye", "thuốc nhuộm hồng", "beauty", { bottle: "#ff8fc4", tool: "dye", hair: 5, colour: "pink" }),
  I("dye_purple", "🧴", "purple hair dye", "thuốc nhuộm tím", "beauty", { bottle: "#9b7cf0", tool: "dye", hair: 6, colour: "purple" }),
  I("dye_blue", "🧴", "blue hair dye", "thuốc nhuộm xanh dương", "beauty", { bottle: "#58b7e8", tool: "dye", hair: 7, colour: "blue" }),
  I("dye_yellow", "🧴", "yellow hair dye", "thuốc nhuộm vàng", "beauty", { bottle: "#f2cf63", tool: "dye", hair: 3, colour: "yellow" }),
  I("dye_brown", "🧴", "brown hair dye", "thuốc nhuộm nâu", "beauty", { bottle: "#6b3f22", tool: "dye", hair: 1, colour: "brown" }),
  I("medal", "🏅", "medal", "huy chương", "secret"),
  I("trophy", "🏆", "trophy", "cúp vàng", "secret"),
];
export const townItemByRef = Object.fromEntries(townItems.map((item) => [item.ref, item]));

export const shopCategories = [
  { id: "food", label: "🍎 Đồ ăn", en: "Food" },
  { id: "toy", label: "🧸 Đồ chơi", en: "Toys" },
  { id: "school", label: "✏️ Đồ học tập", en: "School things" },
  { id: "home", label: "🛋️ Nội thất", en: "Home" },
  { id: "wear", label: "👑 Phụ kiện", en: "Accessories" },
  { id: "pet", label: "🐶 Thú cưng", en: "Pets" },
];

// Character looks. hair: long bun short bald tuft bob pony curly spiky pigtails braid
export const palettes = {
  skin: ["#ffe0c7", "#f6c9a4", "#e5a97f", "#b97a52", "#8a5638"],
  hair: ["#2d2233", "#6b3f22", "#c9873c", "#f2cf63", "#e8e3dc", "#ff8fc4", "#9b7cf0", "#58b7e8"],
  cloth: ["#ff8fb1", "#ffb347", "#ffe066", "#7fd8a6", "#6cc4f0", "#9b8cf2", "#ffffff", "#ef5b5b", "#3e4a6b"],
};
export const hairNames = { long: "tóc dài", bun: "búi tóc", short: "tóc ngắn", bald: "hói", tuft: "chỏm tóc", bob: "tóc bob", pony: "đuôi ngựa", curly: "tóc xoăn", spiky: "tóc dựng", pigtails: "hai bím", braid: "tóc tết" };
export const bottomNames = { skirt: "váy", pants: "quần dài", shorts: "quần đùi" };

const look = (skin, hair, hairColor, top, bottom, bottomColor, shoes, extra = {}) => ({ skin, hair, hairColor, top, bottom, bottomColor, shoes, wear: {}, ...extra });

export const townCharacters = [
  { id: "bong", name: "Bông", en: "Bông", role: "Con", line: ["Hi! I'm Bông. I live in Sunny Hill Town.", "Chào! Mình là Bông. Mình sống ở thị trấn Sunny Hill."], look: look(0, "long", 0, 0, "skirt", 5, 7) },
  { id: "mom", name: "Mẹ", en: "Mom", role: "Mẹ", line: ["Hello, sweetie! I love you so much.", "Chào con yêu! Mẹ yêu con lắm."], look: look(1, "bun", 1, 5, "skirt", 4, 0) },
  { id: "dad", name: "Ba", en: "Dad", role: "Ba", line: ["Good job, my little star!", "Giỏi lắm, ngôi sao nhỏ của ba!"], look: look(1, "short", 0, 4, "pants", 8, 8, { wear: { face: "glasses" } }) },
  { id: "grandpa", name: "Ông", en: "Grandpa", role: "Ông", line: ["I like hot tea and warm bread.", "Ông thích trà nóng và bánh mì ấm."], look: look(2, "bald", 4, 3, "pants", 1, 8) },
  { id: "bin", name: "Bé Bin", en: "Baby Bin", role: "Em bé", small: true, line: ["Ba-ba! Milk, please!", "Ba-ba! Cho em sữa nhé!"], look: look(0, "tuft", 3, 2, "shorts", 4, 4) },
  { id: "lily", name: "Cô Lily", en: "Miss Lily", role: "Cô giáo", line: ["Good morning, class! Let's learn English.", "Chào cả lớp! Mình cùng học tiếng Anh nhé."], look: look(0, "bob", 2, 2, "skirt", 3, 7) },
  { id: "tom", name: "Chú Tom", en: "Chef Tom", role: "Thợ làm bánh", line: ["Would you like some cake?", "Con có muốn ăn bánh kem không?"], look: look(3, "short", 1, 6, "pants", 8, 8, { wear: { head: "chefhat" } }) },
  { id: "mai", name: "Bác sĩ Mai", en: "Doctor Mai", role: "Bác sĩ", line: ["How are you feeling today?", "Hôm nay con thấy thế nào?"], look: look(1, "pony", 0, 6, "pants", 4, 6) },
  { id: "sam", name: "Chú Sam", en: "Mr Sam", role: "Chủ tiệm", line: ["Welcome to Sunny Market! What would you like?", "Chào mừng đến chợ Sunny! Con muốn mua gì?"], look: look(4, "curly", 0, 7, "pants", 8, 8) },
  { id: "nam", name: "Chú Nam", en: "Uncle Nam", role: "Chú · thợ làm bánh", line: ["Welcome to my bakery, Bông! Shall we make fruit juice?", "Chú mời Bông vào tiệm bánh nhé! Mình cùng làm nước ép nào."], look: look(1, "short", 0, 6, "pants", 1, 7, { wear: { head: "chefhat" } }) },
  { id: "mia", name: "Mia", en: "Mia", role: "Bạn thân", line: ["I love pink and flowers!", "Mình thích màu hồng và hoa!"], look: look(0, "pigtails", 3, 3, "skirt", 0, 0) },
  { id: "rosa", name: "Cô Rosa", en: "Farmer Rosa", role: "Nông dân", line: ["The animals are hungry. Can you help me?", "Các con vật đói rồi. Con giúp cô nhé?"], look: look(2, "braid", 1, 3, "pants", 4, 8, { wear: { head: "sunhat" } }) },
  { id: "kiki", name: "Chị Kiki", en: "Kiki", role: "Thợ làm tóc", line: ["Sit down, please. Let's make a new hairstyle!", "Mời ngồi. Mình làm kiểu tóc mới nhé!"], look: look(1, "long", 6, 0, "skirt", 8, 0) },
];
export const townCharacterById = Object.fromEntries(townCharacters.map((c) => [c.id, c]));
// Chef hat is a character prop only (not sold), drawn like other head wear.
export const extraWear = { chefhat: { emoji: "👨‍🍳", en: "chef hat", vi: "mũ đầu bếp", wear: "head", svg: true } };

const S = (ref, x, y) => ({ ref, x, y });
const C = (id, x, y) => ({ char: id, x, y });

export const townLocations = [
  {
    id: "home", en: "Bông's House", vi: "Nhà của Bông", emoji: "🏡", chapter: 0, roof: "#ff8fa3", wall: "#fff1e4", map: { x: 18, y: 30 },
    props: [{ id: "tv", kind: "tv", en: "TV", vi: "ti vi", x: 57, y: 27, w: 15, h: 21 }, { id: "bath", kind: "bath", en: "bathtub", vi: "bồn tắm", x: 4, y: 73, w: 16, h: 20 }],
    zones: { bed: { x: 6, y: 50, w: 27, h: 26, en: "bed", vi: "giường" }, table: { x: 50, y: 54, w: 21, h: 13, en: "table", vi: "bàn" } },
    secrets: [{ id: "picture", x: 63, y: 16, w: 10, h: 13, ref: "gem", en: "Look behind the heart picture.", vi: "Nhìn sau bức tranh trái tim." }, { id: "pillow", x: 8, y: 53, w: 9, h: 7, ref: "mouse", en: "Something is sleeping under the pillow.", vi: "Có ai đang ngủ dưới gối." }, { id: "sun", x: 53, y: 15, w: 6, h: 8, ref: "rainbow", en: "Tap the sun in the window.", vi: "Chạm vào ông mặt trời ngoài cửa sổ." }],
    hotspots: [
      { id: "fridge", en: "fridge", vi: "tủ lạnh", x: 81, y: 28, w: 14, h: 57, spawn: ["apple", "banana", "orange", "grapes", "strawberry", "watermelon", "carrot", "milk", "juice", "water", "cheese", "egg", "sandwich", "icecream"] },
      { id: "toybox", en: "toy box", vi: "thùng đồ chơi", x: 35, y: 70, w: 11, h: 15, spawn: ["ball", "balloon", "car", "yoyo", "puzzle", "teddy", "gift"] },
      { id: "lamp", en: "lamp", vi: "cây đèn", x: 18, y: 34, w: 6, h: 36, light: true },
      { id: "mirror", en: "mirror", vi: "cái gương", x: 74, y: 11, w: 6, h: 17, style: true },
    ],
    seed: [S("teddy", 49, 80), S("apple", 58, 59), S("plant", 46, 50), C("mom", 70, 93), C("dad", 14, 94), C("bin", 58, 95), C("bong", 27, 96)],
  },
  {
    id: "bakery", en: "Honey Bakery", vi: "Tiệm bánh Mật Ong", emoji: "🧁", chapter: 1, roof: "#ffb347", wall: "#fff5dc", map: { x: 47, y: 22 },
    props: [{ id: "blender", kind: "blender", en: "blender", vi: "máy xay sinh tố", x: 65, y: 47, w: 8, h: 18 }, { id: "blender-reach", kind: "blender", en: "blender work area", vi: "khu vực máy xay", x: 25, y: 40, w: 37, h: 22, interactionOnly: true }, { id: "fruit", kind: "picker", en: "fruit basket", vi: "giỏ trái cây", x: 77, y: 49, w: 13, h: 12, spawn: ["banana", "strawberry", "apple", "orange", "grapes", "watermelon", "carrot", "tomato", "corn", "egg", "milk", "cheese"] }],
    zones: { counter: { x: 24, y: 55, w: 42, h: 11, en: "counter", vi: "quầy" }, table: { x: 74, y: 60, w: 21, h: 12, en: "table", vi: "bàn" } },
    secrets: [{ id: "flags", x: 0, y: 0, w: 10, h: 8, ref: "star", en: "Count the little flags. Tap the first one!", vi: "Đếm cờ nhỏ. Chạm vào lá cờ đầu tiên!" }, { id: "table", x: 75, y: 70, w: 18, h: 14, ref: "snail", en: "Who is hiding under the table?", vi: "Ai đang trốn dưới gầm bàn?" }, { id: "knobs", x: 6, y: 41, w: 6, h: 6, ref: "magicwand", en: "Turn the oven knobs. Magic!", vi: "Vặn núm lò nướng. Phép màu!" }],
    hotspots: [
      { id: "display", en: "cake display", vi: "tủ bánh", x: 27, y: 40, w: 31, h: 28, spawn: ["cake", "cupcake", "bread", "croissant", "donut", "cookie"] },
      { id: "coffee", en: "drinks machine", vi: "máy pha đồ uống", x: 57, y: 44, w: 8, h: 12, spawn: ["milk", "tea", "juice", "juice_fruit", "water"] },
      { id: "oven", en: "oven", vi: "lò nướng", x: 4, y: 40, w: 15, h: 44, spawn: ["pizza", "bread", "cookie"], cook: { egg: "cake", corn: "popcorn", tomato: "pizza", apple: "pie", bread: "sandwich", milk: "cupcake" } },
      { id: "menu", en: "menu", vi: "thực đơn", x: 17, y: 18, w: 23, h: 28, say: "Menu: cake, bread, cookies and milk." },
    ],
    seed: [C("nam", 69, 95), C("grandpa", 88, 94)],
  },
  {
    id: "market", en: "Sunny Market", vi: "Chợ Sunny", emoji: "🛒", chapter: 2, roof: "#4fc3a1", wall: "#eaf8ef", map: { x: 72, y: 28 },
    props: [{ id: "gumball", kind: "gumball", en: "gumball machine", vi: "máy kẹo bất ngờ", x: 89, y: 36, w: 9, h: 36 }],
    zones: { counter: { x: 56, y: 56, w: 31, h: 10, en: "counter", vi: "quầy tính tiền" } },
    secrets: [{ id: "awning", x: 5, y: 19, w: 38, h: 5, ref: "butterfly", en: "Something is flying above the shelf.", vi: "Có gì bay phía trên kệ hàng." }, { id: "floor", x: 58, y: 80, w: 28, h: 6, ref: "key", en: "Look on the floor in front of the counter.", vi: "Nhìn sàn nhà trước quầy." }, { id: "screen", x: 75.5, y: 49, w: 7, h: 4.5, ref: "gem", en: "The cash register screen is shiny.", vi: "Màn hình máy tính tiền sáng lấp lánh." }],
    hotspots: [
      { id: "register", en: "cash register", vi: "máy tính tiền", x: 74, y: 44, w: 10, h: 14, shop: true },
      { id: "shelf", en: "shelf", vi: "kệ hàng", x: 5, y: 20, w: 38, h: 58, shop: true },
      { id: "sign", en: "shop sign", vi: "biển hiệu", x: 46, y: 5, w: 30, h: 13, say: "Sunny Market. Open every day!" },
    ],
    seed: [C("sam", 50, 95)],
  },
  {
    id: "school", en: "Rainbow School", vi: "Trường Cầu Vồng", emoji: "🏫", chapter: 3, roof: "#6cc4f0", wall: "#eef4ff", map: { x: 28, y: 66 },
    props: [{ id: "piano", kind: "piano", en: "piano", vi: "đàn piano", x: 60, y: 56, w: 16, h: 22 }],
    zones: { desk: { x: 8, y: 66, w: 49, h: 10, en: "desk", vi: "bàn học" }, teacherdesk: { x: 78, y: 58, w: 19, h: 9, en: "teacher's desk", vi: "bàn cô giáo" } },
    secrets: [{ id: "letterc", x: 55, y: 52, w: 5, h: 9, ref: "owl", en: "The letter C card is wobbly.", vi: "Thẻ chữ C đang lung lay." }, { id: "arc", x: 82, y: 50, w: 17, h: 8, ref: "crystal", en: "Tap the pink rainbow on the wall.", vi: "Chạm cầu vồng hồng trên tường." }, { id: "chalk", x: 29, y: 44.5, w: 4, h: 3, ref: "star", en: "Pick up the white chalk.", vi: "Nhặt viên phấn trắng." }],
    hotspots: [
      { id: "board", en: "board", vi: "bảng", x: 25, y: 10, w: 50, h: 37, board: true },
      { id: "bookshelf", en: "bookshelf", vi: "kệ sách", x: 2, y: 18, w: 16, h: 44, spawn: ["book", "pencil", "crayon", "ruler", "paintbrush", "scissors"] },
      { id: "clock", en: "clock", vi: "đồng hồ", x: 82, y: 10, w: 9, h: 15, say: "What time is it? It's nine o'clock. Time for school!" },
    ],
    seed: [C("lily", 90, 96), C("tom", 66, 94), S("schoolbag", 30, 87)],
  },
  {
    id: "park", en: "Flower Park", vi: "Công viên Hoa", emoji: "🌳", chapter: 4, roof: "#7fd8a6", wall: "#e8fff0", map: { x: 53, y: 62 },
    props: [{ id: "fountain", kind: "fountain", en: "wishing fountain", vi: "đài phun nước ước nguyện", x: 47, y: 49, w: 13, h: 23 }, { id: "chest", kind: "chest", en: "treasure chest", vi: "rương kho báu", x: 89, y: 83, w: 9, h: 12 }],
    zones: { sky: { x: 20, y: 3, w: 60, h: 33, en: "sky", vi: "bầu trời" }, pond: { x: 37, y: 73, w: 26, h: 18, en: "pond", vi: "cái ao" }, bench: { x: 27, y: 57, w: 17, h: 11, en: "bench", vi: "ghế đá" } },
    secrets: [{ id: "flower", x: 3.5, y: 70, w: 4, h: 6, ref: "ladybug", en: "Look at the little flower on the grass.", vi: "Nhìn bông hoa nhỏ trên cỏ." }, { id: "lily", x: 43, y: 78, w: 5, h: 5, ref: "frog", en: "Tap the green leaf in the pond.", vi: "Chạm chiếc lá xanh trong ao." }, { id: "bench", x: 27, y: 55, w: 17, h: 5, ref: "puppy", en: "Woof! Something is behind the bench.", vi: "Gâu! Có gì phía sau ghế đá." }],
    hotspots: [
      { id: "tree", en: "apple tree", vi: "cây táo", x: 3, y: 12, w: 20, h: 50, spawn: ["apple", "apple", "tulip"] },
      { id: "cart", en: "ice cream cart", vi: "xe kem", x: 87, y: 52, w: 12, h: 26, spawn: ["icecream", "lollipop", "cookie"] },
      { id: "swing", en: "swing", vi: "xích đu", x: 67, y: 32, w: 18, h: 40, say: "Whee! I'm on the swing!" },
    ],
    seed: [S("kite", 14, 74), S("dog", 60, 66), S("duck", 33, 90), C("mia", 78, 93)],
  },
  {
    id: "clinic", en: "Teddy Clinic", vi: "Phòng khám Gấu Bông", emoji: "🏥", chapter: 5, roof: "#ef5b5b", wall: "#eefcff", map: { x: 78, y: 68 },
    props: [{ id: "xray", kind: "xray", en: "X-ray machine", vi: "máy chụp X-quang", x: 43, y: 45, w: 15, h: 37 }, { id: "scale", kind: "scale", en: "scale", vi: "cái cân", x: 76, y: 76, w: 12, h: 11 }],
    zones: { bed: { x: 8, y: 49, w: 33, h: 24, en: "bed", vi: "giường bệnh" } },
    secrets: [{ id: "plant", x: 64, y: 44, w: 6, h: 24, ref: "shell", en: "Look in the green plant.", vi: "Tìm trong chậu cây xanh." }, { id: "bigE", x: 51, y: 13, w: 7, h: 9, ref: "glasses", en: "Read the big letter E.", vi: "Đọc chữ E thật to." }, { id: "wheel", x: 9.5, y: 72, w: 3, h: 4, ref: "turtle", en: "Who is next to the bed wheel?", vi: "Ai đứng cạnh bánh xe giường?" }],
    hotspots: [
      { id: "cabinet", en: "medicine cabinet", vi: "tủ thuốc", x: 75, y: 26, w: 19, h: 46, spawn: ["thermometer", "stethoscope", "bandage", "medicine", "glasses", "water"] },
      { id: "chart", en: "eye chart", vi: "bảng đo mắt", x: 47, y: 12, w: 15, h: 32, say: "E, F, P, T, O, Z. Can you read the letters?" },
    ],
    seed: [S("kitten", 58, 88), C("mai", 68, 92)],
  },
  {
    id: "salon", en: "Star Salon", vi: "Tiệm tóc Ngôi Sao", emoji: "💇", chapter: 6, roof: "#c77dff", wall: "#fdeaf6", map: { x: 90, y: 22 },
    props: [{ id: "sink", kind: "sink", en: "hair wash sink", vi: "bồn gội đầu", x: 44, y: 56, w: 12, h: 18 }],
    zones: { chair: { x: 23, y: 52, w: 16, h: 30, en: "chair", vi: "ghế làm tóc" } },
    secrets: [{ id: "sign", x: 58, y: 8, w: 6, h: 7, ref: "crown", en: "A crown is hiding in the stars of the sign.", vi: "Vương miện trốn trong ngôi sao trên biển hiệu." }, { id: "chairbase", x: 26, y: 77, w: 11, h: 6, ref: "unicorn", en: "Something magic is under the chair.", vi: "Có gì kỳ diệu dưới chân ghế." }, { id: "corner", x: 91, y: 88, w: 9, h: 12, ref: "star", en: "Check the corner of the floor.", vi: "Kiểm tra góc sàn nhà." }],
    hotspots: [
      { id: "shelf", en: "beauty shelf", vi: "kệ làm đẹp", x: 58, y: 18, w: 36, h: 36, spawn: ["scissors", "grower", "dye_pink", "dye_purple", "dye_blue", "dye_yellow", "dye_brown", "shampoo", "bow", "hairflower", "cap", "sunglasses", "glasses", "lipstick", "nailpolish", "mirror"] },
      { id: "mirror", en: "mirror", vi: "cái gương", x: 19, y: 12, w: 24, h: 37, style: true },
    ],
    seed: [C("kiki", 52, 92)],
  },
  {
    id: "farm", en: "Happy Farm", vi: "Nông trại Vui Vẻ", emoji: "🐮", chapter: 7, roof: "#d9534f", wall: "#fff8e6", map: { x: 10, y: 74 },
    props: [{ id: "patch1", kind: "patch", crop: "carrot", en: "garden bed", vi: "luống rau", x: 10, y: 76, w: 9.5, h: 17 }, { id: "patch2", kind: "patch", crop: "strawberry", en: "garden bed", vi: "luống rau", x: 20.5, y: 76, w: 9.5, h: 17 }, { id: "patch3", kind: "patch", crop: "sunflower", en: "garden bed", vi: "luống rau", x: 31, y: 76, w: 9.5, h: 17 }, { id: "nest", kind: "nest", en: "nest", vi: "cái tổ", x: 43, y: 80, w: 8, h: 9 }],
    zones: { garden: { x: 9, y: 76, w: 32, h: 18, en: "garden", vi: "vườn rau" } },
    secrets: [{ id: "hay", x: 53, y: 66, w: 7, h: 8, ref: "chick", en: "Peep peep! Look in the hay.", vi: "Chiêm chiếp! Tìm trong đống rơm." }, { id: "loft", x: 77.5, y: 41, w: 5, h: 7, ref: "owl", en: "Look at the little window of the barn.", vi: "Nhìn ô cửa sổ nhỏ của nhà kho." }, { id: "sun", x: 6, y: 5, w: 8, h: 14, ref: "dinosaur", en: "The sun is very hot. Is that an egg?", vi: "Mặt trời nóng quá. Kia có phải quả trứng?" }],
    hotspots: [
      { id: "barn", en: "barn", vi: "nhà kho", x: 66, y: 22, w: 28, h: 50, spawn: ["seeds", "water", "corn", "carrot", "tomato", "egg", "milk", "cheese", "apple"] },
    ],
    seed: [S("rabbit", 50, 80), S("hen", 60, 88), S("cow", 84, 82), S("pig", 30, 64), S("basket", 70, 92), S("egg", 45, 94), C("rosa", 58, 70)],
  },
];
export const townLocationById = Object.fromEntries(townLocations.map((loc) => [loc.id, loc]));

export const boardLessons = [
  ["A is for apple. 🍎", "A là apple – quả táo."],
  ["B is for ball. ⚽", "B là ball – quả bóng."],
  ["C is for cat. 🐱", "C là cat – con mèo."],
  ["One, two, three, four, five!", "Một, hai, ba, bốn, năm!"],
  ["Red, blue, yellow, green.", "Đỏ, xanh dương, vàng, xanh lá."],
  ["Hello! How are you? I'm fine, thank you.", "Xin chào! Bạn khỏe không? Mình khỏe, cảm ơn."],
  ["I like apples. I don't like onions.", "Mình thích táo. Mình không thích hành."],
];

// Task kinds: create, visit, place(ref, loc, zone), give(ref, char), feed(ref, pet), wear(ref, char),
// style(char, key, value), near(ref, other, loc), at(ref, loc), gather(chars, loc), buy(ref), tap(loc, spot), say(phrase)
export const townChapters = [
  {
    id: "c1", loc: "home", title: "A new home", vi: "Ngôi nhà mới", speaker: "mom", reward: 20,
    story: ["Welcome to Sunny Hill Town, Bông! This is our new house. Let's make it cosy.", "Chào mừng con đến thị trấn Sunny Hill! Đây là ngôi nhà mới của mình. Mình cùng làm nhà thật ấm cúng nhé."],
    tasks: [
      { id: "c1-create", kind: "create", en: "Make your character.", vi: "Tạo nhân vật của con: chọn tóc, màu da và quần áo.", coins: 5 },
      { id: "c1-teddy", kind: "place", ref: "teddy", loc: "home", zone: "bed", en: "Put the teddy bear on the bed.", vi: "Đặt gấu bông lên giường.", hint: "Kéo 🧸 thả lên chiếc giường màu hồng.", coins: 5 },
      { id: "c1-apple", kind: "give", ref: "apple", char: "mom", en: "Give the apple to Mom.", vi: "Đưa quả táo cho mẹ.", hint: "Kéo 🍎 thả vào người mẹ. Táo ở trên bàn hoặc trong tủ lạnh.", coins: 5 },
      { id: "c1-lamp", kind: "tap", loc: "home", spot: "lamp", en: "Turn on the lamp.", vi: "Bật cây đèn lên.", hint: "Chạm vào cây đèn cạnh giường.", coins: 5 },
    ],
    done: ["Our home is beautiful now! Let's have breakfast at Honey Bakery.", "Nhà mình đẹp quá! Mình đi ăn sáng ở tiệm bánh Mật Ong nhé."],
  },
  {
    id: "c2", loc: "bakery", title: "Breakfast at Honey Bakery", vi: "Bữa sáng ở Tiệm bánh Mật Ong", speaker: "nam", reward: 20,
    story: ["Welcome to Honey Bakery! Uncle Nam is baking fresh bread. Grandpa would love a fruit juice with breakfast.", "Chào mừng con đến Tiệm bánh Mật Ong! Chú Nam đang nướng bánh mì thơm phức. Ông muốn uống nước ép trái cây cùng bữa sáng đấy."],
    tasks: [
      { id: "c2-visit", kind: "visit", loc: "bakery", en: "Go to Honey Bakery.", vi: "Đến tiệm bánh Mật Ong.", hint: "Trên bản đồ, chạm vào tiệm bánh.", coins: 3 },
      { id: "c2-cake", kind: "give", ref: "cake", char: "grandpa", en: "Give a cake to Grandpa.", vi: "Đưa một miếng bánh kem cho ông.", hint: "Chạm tủ bánh để lấy 🍰, rồi kéo vào người ông.", coins: 5 },
      { id: "c2-milk", kind: "place", ref: "milk", loc: "bakery", zone: "table", en: "Put the milk on the table.", vi: "Đặt ly sữa lên bàn.", hint: "Chạm máy pha đồ uống để lấy 🥛.", coins: 5 },
      { id: "c2-juice", kind: "give", ref: "juice_fruit", char: "grandpa", en: "Make fruit juice and give it to Grandpa.", vi: "Làm nước ép trái cây rồi đưa cho ông.", hint: "Xay táo 🍎 và cam 🍊, sau đó kéo ly nước ép cho ông.", coins: 6 },
      { id: "c2-say", kind: "say", phrase: "I want a fruit juice, please.", en: "Say what Grandpa wants: I want a fruit juice, please!", vi: "Nói theo lời ông: Ông muốn một ly nước ép trái cây ạ!", coins: 5 },
    ],
    done: ["Yummy breakfast! Now let's go shopping at Sunny Market.", "Bữa sáng ngon quá! Giờ mình đi chợ Sunny nhé."],
  },
  {
    id: "c3", loc: "market", title: "Shopping day", vi: "Ngày đi chợ", speaker: "sam", reward: 25,
    story: ["Hello, Bông! Here you can buy food, toys and pets with your coins.", "Chào Bông! Ở đây con dùng xu để mua đồ ăn, đồ chơi và thú cưng."],
    tasks: [
      { id: "c3-buy", kind: "buy", ref: "banana", en: "Buy a banana.", vi: "Mua một quả chuối.", hint: "Chạm máy tính tiền hoặc nút 🛒 Cửa hàng.", coins: 3 },
      { id: "c3-home", kind: "place", ref: "banana", loc: "home", zone: "table", en: "Take the banana home. Put it on the table.", vi: "Mang chuối về nhà, đặt lên bàn.", hint: "Kéo 🍌 vào túi 🎒 bên dưới. Về nhà rồi chạm vào túi để lấy ra.", coins: 6 },
      { id: "c3-say", kind: "say", phrase: "Thank you!", en: "Say: Thank you!", vi: "Nói: Cảm ơn!", coins: 5 },
    ],
    done: ["Great shopping! Tomorrow is your first day at Rainbow School.", "Đi chợ giỏi lắm! Ngày mai là ngày đầu tiên con đến trường Cầu Vồng."],
  },
  {
    id: "c4", loc: "school", title: "First day at school", vi: "Ngày đầu đến trường", speaker: "lily", reward: 25,
    story: ["Welcome to my class! I'm Miss Lily. Let's read, draw and play.", "Chào mừng con vào lớp! Cô là cô Lily. Mình cùng đọc, vẽ và chơi nhé."],
    tasks: [
      { id: "c4-book", kind: "place", ref: "book", loc: "school", zone: "desk", en: "Put the book on the desk.", vi: "Đặt quyển sách lên bàn học.", hint: "Lấy 📕 ở kệ sách bên trái.", coins: 5 },
      { id: "c4-pencil", kind: "give", ref: "pencil", char: "lily", en: "Give a pencil to Miss Lily.", vi: "Đưa bút chì cho cô Lily.", hint: "Kệ sách có ✏️. Kéo vào người cô.", coins: 5 },
      { id: "c4-board", kind: "tap", loc: "school", spot: "board", en: "Tap the board and read.", vi: "Chạm vào bảng và đọc to.", coins: 5 },
      { id: "c4-say", kind: "say", phrase: "I like school!", en: "Say: I like school!", vi: "Nói: Con thích đi học!", coins: 5 },
    ],
    done: ["You did very well today! Let's have a picnic in Flower Park.", "Hôm nay con học giỏi lắm! Mình đi dã ngoại ở công viên Hoa nhé."],
  },
  {
    id: "c5", loc: "park", title: "Picnic in the park", vi: "Dã ngoại công viên", speaker: "mia", reward: 30,
    story: ["Hi, I'm Mia! The sun is shining. Let's play in the park!", "Chào, mình là Mia! Trời nắng đẹp. Mình chơi ở công viên nhé!"],
    tasks: [
      { id: "c5-kite", kind: "place", ref: "kite", loc: "park", zone: "sky", en: "Fly the kite in the sky.", vi: "Thả diều lên bầu trời.", hint: "Kéo 🪁 lên phía trên bầu trời.", coins: 5 },
      { id: "c5-dog", kind: "feed", ref: "cookie", pet: "dog", en: "Give a cookie to the dog.", vi: "Cho chú chó ăn bánh quy.", hint: "Xe kem bên phải có 🍪. Kéo thả vào chú chó.", coins: 5 },
      { id: "c5-ice", kind: "give", ref: "icecream", char: "mia", en: "Give an ice cream to Mia.", vi: "Đưa cây kem cho Mia.", hint: "Chạm xe kem để lấy 🍦.", coins: 5 },
      { id: "c5-duck", kind: "place", ref: "duck", loc: "park", zone: "pond", en: "Put the duck in the pond.", vi: "Thả con vịt xuống ao.", coins: 5 },
    ],
    done: ["What a fun day! Oh no, the kitten is sick. Let's go to Teddy Clinic.", "Vui quá! Ôi, mèo con bị ốm rồi. Mình đến phòng khám Gấu Bông nhé."],
  },
  {
    id: "c6", loc: "clinic", title: "The sick kitten", vi: "Mèo con bị ốm", speaker: "mai", reward: 30,
    story: ["I'm Doctor Mai. The kitten has a cold. Can you help me?", "Cô là bác sĩ Mai. Mèo con bị cảm. Con giúp cô nhé?"],
    tasks: [
      { id: "c6-bed", kind: "place", ref: "kitten", loc: "clinic", zone: "bed", en: "Put the kitten on the bed.", vi: "Đặt mèo con lên giường bệnh.", coins: 5 },
      { id: "c6-thermo", kind: "give", ref: "thermometer", char: "mai", en: "Give the thermometer to Doctor Mai.", vi: "Đưa nhiệt kế cho bác sĩ Mai.", hint: "Chạm tủ thuốc để lấy 🌡️.", coins: 5 },
      { id: "c6-bandage", kind: "near", ref: "bandage", other: "kitten", loc: "clinic", en: "Put a bandage on the kitten.", vi: "Dán băng cho mèo con.", hint: "Kéo 🩹 đặt sát mèo con.", coins: 5 },
      { id: "c6-say", kind: "say", phrase: "Get well soon!", en: "Say: Get well soon!", vi: "Nói: Mau khỏe nhé!", coins: 5 },
    ],
    done: ["The kitten is happy now. Mia wants a new hairstyle at Star Salon!", "Mèo con khỏe rồi. Mia muốn làm tóc mới ở tiệm Ngôi Sao!"],
  },
  {
    id: "c7", loc: "salon", title: "A new look", vi: "Diện mạo mới", speaker: "kiki", reward: 35, arrive: [{ char: "mia", loc: "salon", x: 31, y: 90 }],
    story: ["Hello! I'm Kiki. In my salon, you can change hair colour and try fun things.", "Xin chào! Chị là Kiki. Ở tiệm chị, em đổi màu tóc và thử đồ vui nhé."],
    tasks: [
      { id: "c7-hair", kind: "style", char: "mia", key: "hairColor", value: 5, en: "Give Mia pink hair.", vi: "Nhuộm tóc màu hồng cho Mia.", hint: "Chạm vào gương hoặc nút ✂️ Làm tóc, chọn Mia.", coins: 5 },
      { id: "c7-bow", kind: "wear", ref: "bow", char: "mia", en: "Put a bow on Mia.", vi: "Cài nơ cho Mia.", hint: "Kệ làm đẹp có 🎀. Kéo thả lên Mia.", coins: 5 },
      { id: "c7-sun", kind: "wear", ref: "sunglasses", char: "kiki", en: "Put sunglasses on Kiki.", vi: "Đeo kính râm cho chị Kiki.", coins: 5 },
      { id: "c7-say", kind: "say", phrase: "You look beautiful!", en: "Say: You look beautiful!", vi: "Nói: Bạn trông xinh quá!", coins: 5 },
    ],
    done: ["Beautiful! Now Farmer Rosa needs help at Happy Farm.", "Đẹp quá! Giờ cô Rosa cần giúp ở nông trại Vui Vẻ."],
  },
  {
    id: "c8", loc: "farm", title: "Hungry animals", vi: "Các con vật đói bụng", speaker: "rosa", reward: 40,
    story: ["Welcome to Happy Farm! The rabbit and the hen are hungry.", "Chào mừng đến nông trại Vui Vẻ! Thỏ và gà mái đang đói bụng."],
    tasks: [
      { id: "c8-rabbit", kind: "feed", ref: "carrot", pet: "rabbit", en: "Give a carrot to the rabbit.", vi: "Cho thỏ ăn cà rốt.", hint: "Chạm vườn rau để lấy 🥕.", coins: 5 },
      { id: "c8-hen", kind: "feed", ref: "corn", pet: "hen", en: "Give some corn to the hen.", vi: "Cho gà mái ăn ngô.", coins: 5 },
      { id: "c8-egg", kind: "near", ref: "egg", other: "basket", loc: "farm", en: "Put the egg in the basket.", vi: "Bỏ quả trứng vào giỏ.", coins: 5 },
      { id: "c8-say", kind: "say", phrase: "I love animals!", en: "Say: I love animals!", vi: "Nói: Con yêu động vật!", coins: 5 },
    ],
    done: ["Thank you, Bông! Now it's time for a big party at your house!", "Cảm ơn Bông! Giờ là lúc mở tiệc lớn ở nhà con rồi!"],
  },
  {
    id: "c9", loc: "home", title: "Party time!", vi: "Bữa tiệc vui vẻ", speaker: "dad", reward: 50,
    story: ["Let's have a party! Invite your friends and get the house ready.", "Mình mở tiệc nhé! Mời bạn bè và trang trí nhà thật đẹp."],
    tasks: [
      { id: "c9-friends", kind: "gather", chars: ["mia", "nam"], loc: "home", en: "Bring Mia and Nam to your house.", vi: "Đưa Mia và Nam về nhà con.", hint: "Kéo bạn vào túi 🎒, về nhà rồi chạm túi để mời bạn ra.", coins: 8 },
      { id: "c9-cake", kind: "place", ref: "cake", loc: "home", zone: "table", en: "Put a cake on the table.", vi: "Đặt bánh kem lên bàn ở nhà.", hint: "Mua hoặc lấy 🍰 ở tiệm bánh, mang về bằng túi.", coins: 5 },
      { id: "c9-balloon", kind: "at", ref: "balloon", loc: "home", en: "Put a balloon in the house.", vi: "Trang trí bóng bay trong nhà.", hint: "Thùng đồ chơi có 🎈.", coins: 5 },
      { id: "c9-say", kind: "say", phrase: "Let's have a party!", en: "Say: Let's have a party!", vi: "Nói: Mình cùng mở tiệc nào!", coins: 5 },
    ],
    done: ["Hooray! You are a wonderful friend. Sunny Hill Town is all yours now. Play anything you like!", "Hoan hô! Con là người bạn tuyệt vời. Cả thị trấn Sunny Hill là của con. Con chơi gì cũng được nhé!"],
  },
];

export const sayChecks = { "I want a fruit juice, please.": ["want", "fruit", "juice"], "Good morning!": ["good", "morning"], "Thank you!": ["thank"], "I like school!": ["like", "school"], "Get well soon!": ["well", "soon"], "You look beautiful!": ["beautiful"], "I love animals!": ["love", "animal"], "Let's have a party!": ["party"] };

export const giftPool = ["star", "gem", "balloon", "teddy", "cupcake", "lollipop", "bow", "hairflower", "flowers", "robot", "kite", "butterfly", "ladybug", "shell", "crystal", "sunglasses", "puzzle", "donut", "rainbow", "drum"];

// Free stories, Toca-style: little role-play scenes with steps. unlock = chapters finished.
const st = (id, en, vi, extra = {}) => ({ id, en, vi, coins: 5, ...extra });
export const townStories = [
  {
    id: "bedtime", title: "Good night, Baby Bin", vi: "Chúc bé Bin ngủ ngon", emoji: "🌙", loc: "home", speaker: "mom", unlock: 1, reward: 15, gift: "star",
    story: ["It's late. Baby Bin is tired. Let's help him go to sleep.", "Khuya rồi. Bé Bin buồn ngủ. Mình giúp em đi ngủ nhé."],
    done: ["Shh... Baby Bin is sleeping. Sweet dreams!", "Suỵt... Bé Bin ngủ rồi. Chúc em ngủ ngon!"],
    tasks: [
      st("bed-milk", "Give some milk to Baby Bin.", "Đưa sữa cho bé Bin.", { kind: "give", ref: "milk", char: "bin", hint: "Chạm tủ lạnh để lấy 🥛." }),
      st("bed-bed", "Put Baby Bin in bed.", "Đặt bé Bin lên giường.", { kind: "putchar", char: "bin", loc: "home", zone: "bed" }),
      st("bed-lamp", "Turn off the lamp.", "Tắt đèn đi.", { kind: "event", key: "lamp:off", hint: "Chạm cây đèn cho tới khi tắt." }),
      st("bed-say", "Say: Good night, Bin!", "Nói: Chúc Bin ngủ ngon!", { kind: "say", phrase: "Good night, Bin!" }),
    ],
  },
  {
    id: "secrets", title: "Secret hunter", vi: "Thám tử săn bí mật", emoji: "🔍", loc: "home", speaker: "grandpa", unlock: 1, reward: 30, gift: "crystal",
    story: ["Sunny Hill is full of secrets! Tap everywhere. Some pictures, leaves and flowers hide surprises.", "Thị trấn Sunny Hill có rất nhiều bí mật! Chạm khắp nơi nhé. Tranh, lá cây, bông hoa có thể giấu bất ngờ."],
    done: ["You are a super secret hunter!", "Con là thám tử săn bí mật siêu giỏi!"],
    tasks: [
      st("sec-3", "Find 3 secrets.", "Tìm 3 bí mật.", { kind: "secrets", n: 3, hint: "Mở 🔍 Sổ bí mật để đọc gợi ý." }),
      st("sec-8", "Find 8 secrets.", "Tìm 8 bí mật.", { kind: "secrets", n: 8 }),
      st("sec-15", "Find 15 secrets.", "Tìm 15 bí mật.", { kind: "secrets", n: 15 }),
    ],
  },
  {
    id: "birthday", title: "A cake for Mom", vi: "Bánh sinh nhật tặng mẹ", emoji: "🎂", loc: "bakery", speaker: "dad", unlock: 2, reward: 20, gift: "flowers",
    story: ["Shh! Today is Mom's birthday. Let's bake a cake and make a surprise.", "Suỵt! Hôm nay là sinh nhật mẹ. Mình nướng bánh và làm bất ngờ cho mẹ nhé."],
    done: ["Mom is so happy! Happy birthday, Mom!", "Mẹ vui quá! Chúc mừng sinh nhật mẹ!"],
    tasks: [
      st("bd-bake", "Bake a cake in the oven.", "Nướng một chiếc bánh kem trong lò.", { kind: "cook", ref: "cake", hint: "Thả 🥚 trứng vào lò nướng ở tiệm bánh. Trứng có trong tủ lạnh nhà mình." }),
      st("bd-home", "Bring the cake home.", "Mang bánh về nhà.", { kind: "at", ref: "cake", loc: "home", hint: "Kéo 🍰 vào túi 🎒, về nhà rồi lấy ra." }),
      st("bd-gift", "Give a present to Mom.", "Tặng quà cho mẹ.", { kind: "give", ref: "gift", char: "mom", hint: "Thùng đồ chơi có 🎁." }),
      st("bd-say", "Say: Happy birthday, Mom!", "Nói: Chúc mừng sinh nhật mẹ!", { kind: "say", phrase: "Happy birthday, Mom!" }),
    ],
  },
  {
    id: "art", title: "Art day", vi: "Ngày hội vẽ tranh", emoji: "🎨", loc: "school", speaker: "lily", unlock: 4, reward: 20, gift: "guitar",
    story: ["Today is art day! Let's draw and paint together.", "Hôm nay là ngày hội vẽ! Mình cùng vẽ và tô màu nhé."],
    done: ["What beautiful pictures! You are an artist.", "Tranh đẹp quá! Con là họa sĩ rồi."],
    tasks: [
      st("art-crayon", "Give a crayon to Nam.", "Đưa bút sáp cho Nam.", { kind: "give", ref: "crayon", char: "nam", hint: "Kệ sách có 🖍️." }),
      st("art-brush", "Give a paintbrush to Bông.", "Đưa cọ vẽ cho Bông.", { kind: "give", ref: "paintbrush", char: "bong", hint: "Mang Bông tới trường bằng túi 🎒." }),
      st("art-desk", "Put a book on the desk.", "Đặt sách lên bàn học.", { kind: "place", ref: "book", loc: "school", zone: "desk" }),
      st("art-say", "Say: I love art!", "Nói: Con thích vẽ!", { kind: "say", phrase: "I love art!" }),
    ],
  },
  {
    id: "puppy", title: "Where is the puppy?", vi: "Cún con ở đâu?", emoji: "🐶", loc: "park", speaker: "mia", unlock: 4, reward: 20, gift: "ball",
    story: ["Oh no! My puppy is lost in the park. Can you help me find him?", "Ôi không! Cún con của mình bị lạc trong công viên. Bạn giúp mình tìm nhé?"],
    done: ["My puppy! Thank you, Bông. You are my best friend!", "Cún của mình đây rồi! Cảm ơn Bông. Bạn là bạn thân nhất!"],
    tasks: [
      st("pup-find", "Find the puppy.", "Tìm cún con.", { kind: "secret", loc: "park", id2: "bench", hint: "Nghe tiếng gâu gâu sau ghế đá…" }),
      st("pup-feed", "Give a cookie to the puppy.", "Cho cún ăn bánh quy.", { kind: "feed", ref: "cookie", pet: "puppy", hint: "Xe kem có 🍪." }),
      st("pup-give", "Give the puppy to Mia.", "Đưa cún cho Mia.", { kind: "give", ref: "puppy", char: "mia" }),
      st("pup-say", "Say: Here is your puppy!", "Nói: Cún của bạn đây!", { kind: "say", phrase: "Here is your puppy!" }),
    ],
  },
  {
    id: "sicknam", title: "Nam feels sick", vi: "Nam bị đau bụng", emoji: "🩺", loc: "clinic", speaker: "mai", unlock: 5, reward: 20, gift: "robot",
    story: ["Nam has a tummy ache. Please bring him to the clinic.", "Nam bị đau bụng. Con đưa bạn ấy đến phòng khám nhé."],
    done: ["Nam feels better now. Good job, little doctor!", "Nam khỏe hơn rồi. Giỏi lắm, bác sĩ nhí!"],
    tasks: [
      st("sick-bed", "Put Nam on the bed.", "Đặt Nam lên giường bệnh.", { kind: "putchar", char: "nam", loc: "clinic", zone: "bed", hint: "Nam ở trường. Kéo Nam vào túi 🎒 rồi mang đến đây." }),
      st("sick-med", "Give the medicine to Nam.", "Đưa thuốc cho Nam.", { kind: "give", ref: "medicine", char: "nam", hint: "Tủ thuốc có 💊." }),
      st("sick-tea", "Give some tea to Doctor Mai.", "Mời bác sĩ Mai một tách trà.", { kind: "give", ref: "tea", char: "mai", hint: "Máy pha đồ uống ở tiệm bánh có 🍵." }),
      st("sick-say", "Say: I feel better!", "Nói: Mình khỏe hơn rồi!", { kind: "say", phrase: "I feel better!" }),
    ],
  },
  {
    id: "fashion", title: "Fashion show", vi: "Buổi trình diễn thời trang", emoji: "👑", loc: "salon", speaker: "kiki", unlock: 6, reward: 25, gift: "sunhat",
    story: ["Let's have a fashion show! First, find the hidden crown.", "Mình tổ chức trình diễn thời trang nhé! Trước tiên, tìm vương miện bị giấu."],
    done: ["Wow! What a beautiful fashion show!", "Oa! Buổi trình diễn đẹp quá!"],
    tasks: [
      st("fs-crown", "Find the hidden crown.", "Tìm vương miện bị giấu.", { kind: "secret", loc: "salon", id2: "sign", hint: "Nhìn những ngôi sao trên biển hiệu." }),
      st("fs-wear", "Put the crown on Bông.", "Đội vương miện cho Bông.", { kind: "wear", ref: "crown", char: "bong", hint: "Mang Bông đến tiệm bằng túi 🎒." }),
      st("fs-hair", "Give Bông purple hair.", "Nhuộm tóc tím cho Bông.", { kind: "style", char: "bong", key: "hairColor", value: 6, hint: "Chạm gương rồi chọn Bông." }),
      st("fs-friends", "Bring Bông and Mia to the salon.", "Đưa Bông và Mia đến tiệm tóc.", { kind: "gather", chars: ["bong", "mia"], loc: "salon" }),
      st("fs-say", "Say: Welcome to the fashion show!", "Nói: Chào mừng đến buổi trình diễn!", { kind: "say", phrase: "Welcome to the fashion show!" }),
    ],
  },
  {
    id: "farmday", title: "Farm breakfast", vi: "Bữa sáng ở nông trại", emoji: "🌽", loc: "farm", speaker: "rosa", unlock: 8, reward: 25, gift: "chick",
    story: ["Good morning! Let's make breakfast for the animals, and for Grandpa too.", "Chào buổi sáng! Mình làm bữa sáng cho các con vật, và cho ông nữa nhé."],
    done: ["Everyone is full and happy. Thank you!", "Ai cũng no và vui. Cảm ơn con!"],
    tasks: [
      st("fd-cow", "Give some corn to the cow.", "Cho bò ăn ngô.", { kind: "feed", ref: "corn", pet: "cow" }),
      st("fd-pig", "Give a tomato to the pig.", "Cho heo ăn cà chua.", { kind: "feed", ref: "tomato", pet: "pig" }),
      st("fd-pop", "Make popcorn in the oven.", "Làm bỏng ngô trong lò nướng.", { kind: "cook", ref: "popcorn", hint: "Mang 🌽 tới lò nướng ở tiệm bánh." }),
      st("fd-milk", "Give some milk to Grandpa.", "Mang sữa cho ông.", { kind: "give", ref: "milk", char: "grandpa", hint: "Ông ở tiệm bánh. Nhà kho có 🥛." }),
    ],
  },
  {
    id: "unicorn", title: "The magic unicorn", vi: "Chú kỳ lân phép thuật", emoji: "🦄", loc: "salon", speaker: "kiki", unlock: 7, reward: 30, gift: "rainbow",
    story: ["People say a magic unicorn lives in Sunny Hill. Maybe it is in my salon!", "Người ta nói có một chú kỳ lân sống ở Sunny Hill. Có khi nó ở trong tiệm chị đấy!"],
    done: ["The unicorn loves you! Now it lives at your house.", "Kỳ lân yêu con lắm! Giờ nó sống ở nhà con rồi."],
    tasks: [
      st("uni-find", "Find the unicorn.", "Tìm chú kỳ lân.", { kind: "secret", loc: "salon", id2: "chairbase", hint: "Nhìn dưới chân ghế làm tóc." }),
      st("uni-feed", "Give a strawberry to the unicorn.", "Cho kỳ lân ăn dâu tây.", { kind: "feed", ref: "strawberry", pet: "unicorn", hint: "Mua 🍓 ở chợ Sunny." }),
      st("uni-home", "Take the unicorn home.", "Đưa kỳ lân về nhà.", { kind: "at", ref: "unicorn", loc: "home" }),
      st("uni-say", "Say: I love you, unicorn!", "Nói: Tớ yêu cậu, kỳ lân!", { kind: "say", phrase: "I love you, unicorn!" }),
    ],
  },
  {
    id: "dino", title: "A dinosaur on the farm", vi: "Khủng long ở nông trại", emoji: "🦕", loc: "farm", speaker: "rosa", unlock: 9, reward: 40, gift: "crown",
    story: ["Look at the sun! Something big is hiding up there...", "Nhìn ông mặt trời kìa! Có cái gì to lắm đang trốn trên đó..."],
    done: ["A friendly dinosaur at school! Everybody is happy.", "Một chú khủng long thân thiện ở trường! Ai cũng vui."],
    tasks: [
      st("dino-find", "Find the dinosaur.", "Tìm chú khủng long.", { kind: "secret", loc: "farm", id2: "sun", hint: "Chạm vào mặt trời trên bầu trời nông trại." }),
      st("dino-feed", "Give a watermelon to the dinosaur.", "Cho khủng long ăn dưa hấu.", { kind: "feed", ref: "watermelon", pet: "dinosaur", hint: "Tủ lạnh nhà mình có 🍉." }),
      st("dino-school", "Take the dinosaur to school.", "Đưa khủng long đến trường.", { kind: "at", ref: "dinosaur", loc: "school" }),
      st("dino-say", "Say: Hello, dinosaur!", "Nói: Xin chào khủng long!", { kind: "say", phrase: "Hello, dinosaur!" }),
    ],
  },
];
Object.assign(sayChecks, { "Good night, Bin!": ["good", "night"], "Happy birthday, Mom!": ["happy", "birthday"], "I love art!": ["love", "art"], "Here is your puppy!": ["puppy"], "I feel better!": ["feel", "better"], "Welcome to the fashion show!": ["welcome", "fashion", "show"], "I love you, unicorn!": ["love", "unicorn"], "Hello, dinosaur!": ["hello", "dinosaur"] });
