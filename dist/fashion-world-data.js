import { worldCountryCatalog } from "./fashion-world-catalog.js?v=cultures-195-20261205-r1";
const item = (id, en, vi, ipa, emoji, category, rare = false) => ({
  id, englishName: en, vietnameseName: vi, ipa, emoji, category, rare,
  slot: category === "outfit" ? (/trousers|skirt|pants/i.test(en) ? "bottom" : /dress|tunic|robe/i.test(en) ? "dress" : "top") : category,
  audio: `assets/audio/fashion/${id}.mp3`,
});

export const fashionBasics = [
  item("basic-top", "white top", "áo trắng", "/waɪt tɒp/", "👚", "outfit"),
  item("basic-skirt", "blue skirt", "váy xanh", "/bluː skɜːt/", "👗", "outfit"),
  item("basic-shoes", "comfortable shoes", "giày êm chân", "/ˈkʌmftəbl ʃuːz/", "👟", "shoes"),
  item("basic-brush", "makeup brush", "cọ trang điểm", "/ˈmeɪk.ʌp brʌʃ/", "🖌️", "makeup"),
];

const featuredCountries = [
  {
    id: "vietnam", name: "Việt Nam", englishName: "Vietnam", flag: "🇻🇳", continent: "Asia",
    mapCoordinates: { lat: 16.05, lon: 108.2 }, city: "Huế · Việt Nam", palette: "rose",
    greeting: "Xin chào! · Hello!", cultureCards: [
      { title: "Áo dài", text: "Áo dài có thân áo dài và thường mặc cùng quần. Nhiều gia đình chọn áo dài trong dịp lễ và ngày vui.", en: "The áo dài is a long tunic worn with trousers." },
      { title: "Nhật Bình & áo tấc", text: "Đây là những kiểu cổ phục trang trọng của Việt Nam. Hoa văn, màu sắc có thể thay đổi theo thời kỳ và nghi lễ.", en: "Historic Vietnamese clothes can show the style of their time." },
    ],
    tasks: [
      { id: "ao-dai-day", title: "Sẵn sàng cho ngày hội áo dài", level: "Vòng 1", description: "Chọn áo dài, quần và một phụ kiện phù hợp.", quizIds: ["vn-color", "vn-ao-dai"], rewardItem: "vn-ao-dai" },
      { id: "nhat-binh-ceremony", title: "Chuẩn bị cổ phục dự lễ", level: "Vòng 2", description: "Tìm hiểu trang phục trang trọng rồi hoàn thiện bộ Nhật Bình.", quizIds: ["vn-pattern", "vn-greeting"], rewardItem: "vn-nhat-binh" },
    ],
    wardrobeItems: [
      item("vn-ao-dai", "long tunic", "áo dài", "/lɒŋ ˈtjuː.nɪk/", "👗", "outfit"),
      item("vn-trousers", "trousers", "quần dài", "/ˈtraʊzəz/", "👖", "outfit"),
      item("vn-flower-hairpin", "flower hairpin", "trâm hoa", "/ˈflaʊə ˈheə.pɪn/", "🌸", "accessory"),
      item("vn-nhat-binh", "ceremonial robe", "áo Nhật Bình", "/ˌser.ɪˈməʊ.ni.əl rəʊb/", "👘", "outfit", true),
      item("vn-gold-earrings", "gold earrings", "hoa tai vàng", "/ɡəʊld ˈɪə.rɪŋz/", "✨", "accessory", true),
      item("vn-rose-lipstick", "rose lipstick", "son hồng", "/rəʊz ˈlɪp.stɪk/", "💄", "makeup"),
    ],
    quizQuestions: [
      { id: "vn-color", prompt: "Which colour do you like for your áo dài?", vi: "Con thích áo dài màu nào?", answers: ["Pink, please.", "Blue, please.", "Yellow, please."], correct: 0, hint: "Choose the colour you like.", reward: "vn-ao-dai" },
      { id: "vn-ao-dai", prompt: "What do people often wear with an áo dài?", vi: "Mọi người thường mặc gì cùng áo dài?", answers: ["Trousers.", "A swimming ring.", "A winter hat."], correct: 0, hint: "Look at the outfit picture and think of the matching clothes.", reward: "vn-trousers" },
      { id: "vn-pattern", prompt: "Which item can decorate your hair?", vi: "Món nào có thể trang trí mái tóc?", answers: ["A flower hairpin.", "A spoon.", "A backpack."], correct: 0, hint: "Find the pretty flower accessory.", reward: "vn-flower-hairpin" },
      { id: "vn-greeting", prompt: "How can you greet a friend in English?", vi: "Con chào bạn bằng tiếng Anh thế nào?", answers: ["Hello!", "Good night!", "I'm sorry!"], correct: 0, hint: "Choose the friendly greeting.", reward: "vn-nhat-binh" },
    ],
  },
  {
    id: "egypt", name: "Ai Cập cổ đại", englishName: "Ancient Egypt", flag: "🇪🇬", continent: "Africa",
    mapCoordinates: { lat: 26.82, lon: 30.8 }, city: "Bờ sông Nile · Ai Cập", palette: "gold",
    cultureCards: [
      { title: "Vải lanh & trang sức", text: "Người Ai Cập cổ đại dùng vải lanh nhẹ trong khí hậu nóng. Trang sức vàng và hạt màu cũng rất được yêu thích.", en: "Linen is a light fabric. Gold jewellery can be bright and beautiful." },
      { title: "Đường kẻ mắt", text: "Trong hình ảnh lịch sử, người Ai Cập thường được vẽ với đường kẻ mắt đậm. Hôm nay mình thử trang điểm bằng màu vẽ an toàn nhé.", en: "Ancient Egyptian art often shows dark eye lines." },
    ],
    tasks: [
      { id: "nile-royal-look", title: "Sửa soạn bên dòng Nile", level: "Vòng 1", description: "Chọn vải nhẹ, vòng cổ và màu mắt lấy cảm hứng từ tranh cổ.", quizIds: ["eg-fabric", "eg-jewel"], rewardItem: "eg-linen-dress" },
      { id: "queen-gala", title: "Buổi tiệc ánh vàng", level: "Vòng 2", description: "Hoàn thiện bộ lễ phục với phụ kiện vàng và màu sắc hài hòa.", quizIds: ["eg-eye", "eg-greeting"], rewardItem: "eg-collar" },
    ],
    wardrobeItems: [
      item("eg-linen-dress", "linen dress", "váy vải lanh", "/ˈlɪn.ɪn dres/", "👗", "outfit"),
      item("eg-gold-necklace", "gold necklace", "vòng cổ vàng", "/ɡəʊld ˈnek.ləs/", "📿", "accessory"),
      item("eg-blue-eye-paint", "blue eye paint", "màu mắt xanh", "/bluː aɪ peɪnt/", "🪄", "makeup"),
      item("eg-collar", "bead collar", "vòng cổ hạt", "/biːd ˈkɒl.ər/", "💎", "accessory", true),
      item("eg-sandals", "sandals", "dép quai", "/ˈsæn.dəlz/", "👡", "shoes"),
      item("eg-gold-headband", "gold headband", "băng đô vàng", "/ɡəʊld ˈhed.bænd/", "👑", "hair"),
    ],
    quizQuestions: [
      { id: "eg-fabric", prompt: "Which fabric is light for a warm day?", vi: "Chất vải nào nhẹ cho ngày ấm?", answers: ["Linen.", "A stone.", "A metal spoon."], correct: 0, hint: "A light fabric feels cool and soft.", reward: "eg-linen-dress" },
      { id: "eg-jewel", prompt: "What can go around your neck?", vi: "Món gì có thể đeo quanh cổ?", answers: ["A necklace.", "A shoe.", "A hat."], correct: 0, hint: "It is a piece of jewellery.", reward: "eg-gold-necklace" },
      { id: "eg-eye", prompt: "What is the safe makeup item for the eyes in our studio?", vi: "Trong phòng trang điểm của mình, món an toàn nào dùng cho mắt?", answers: ["Washable face paint.", "A sharp pencil.", "A real tool."], correct: 0, hint: "Choose the gentle pretend-play item.", reward: "eg-blue-eye-paint" },
      { id: "eg-greeting", prompt: "A friend says, ‘Hello!’ What can you say?", vi: "Bạn nói ‘Hello!’ Con trả lời sao?", answers: ["Hello! Nice to meet you.", "Goodbye forever.", "No, thank you."], correct: 0, hint: "Say hello back and be friendly.", reward: "eg-collar" },
    ],
  },
  {
    id: "kenya", name: "Kenya · Maasai", englishName: "Kenya", flag: "🇰🇪", continent: "Africa",
    mapCoordinates: { lat: 0.02, lon: 37.9 }, city: "Nairobi · Kenya", palette: "teal",
    cultureCards: [
      { title: "Shúkà nhiều màu", text: "Một số người Maasai mặc vải shúkà với màu sắc nổi bật. Cách ăn mặc khác nhau giữa từng người và từng dịp.", en: "Colourful cloth can be part of special outfits." },
      { title: "Hạt cườm thủ công", text: "Nghệ nhân Maasai làm đồ trang sức bằng hạt cườm với màu sắc và hoa văn đa dạng. Hãy ngắm và hỏi về ý nghĩa bằng sự tôn trọng.", en: "Beadwork is made with care and skill." },
    ],
    tasks: [
      { id: "savannah-festival", title: "Chọn đồ cho ngày hội", level: "Vòng 1", description: "Phối khăn màu rực rỡ và vòng hạt thủ công.", quizIds: ["ke-cloth", "ke-beads"], rewardItem: "ke-shuka" },
      { id: "market-hello", title: "Chào bạn ở khu chợ", level: "Vòng 2", description: "Tìm hiểu đồ thủ công và luyện lời chào thân thiện.", quizIds: ["ke-colour", "ke-greeting"], rewardItem: "ke-beaded-collar" },
    ],
    wardrobeItems: [
      item("ke-shuka", "colourful cloth", "khăn shúkà nhiều màu", "/ˈkʌl.ə.fəl klɒθ/", "🧣", "outfit"),
      item("ke-red-wrap", "red wrap", "khăn quấn đỏ", "/red ræp/", "🧣", "outfit"),
      item("ke-bead-bracelet", "bead bracelet", "vòng tay hạt", "/biːd ˈbreɪ.slət/", "📿", "accessory"),
      item("ke-beaded-collar", "beaded collar", "vòng cổ đính hạt", "/ˈbiː.dɪd ˈkɒl.ər/", "💠", "accessory", true),
      item("ke-sandals", "sandals", "xăng-đan", "/ˈsæn.dəlz/", "👡", "shoes"),
      item("ke-face-paint", "face paint", "màu vẽ mặt", "/feɪs peɪnt/", "🎨", "makeup"),
    ],
    quizQuestions: [
      { id: "ke-cloth", prompt: "Which item is a colourful piece of cloth?", vi: "Món nào là một tấm vải nhiều màu?", answers: ["A wrap.", "A spoon.", "A book."], correct: 0, hint: "You can wrap it around your shoulders.", reward: "ke-shuka" },
      { id: "ke-beads", prompt: "What can an artisan use to make beadwork?", vi: "Nghệ nhân có thể dùng gì làm đồ hạt cườm?", answers: ["Small beads.", "A sandwich.", "A toy car."], correct: 0, hint: "Think of tiny colourful pieces.", reward: "ke-bead-bracelet" },
      { id: "ke-colour", prompt: "Which colour do you like best?", vi: "Con thích màu nào nhất?", answers: ["Red.", "Blue.", "Green."], correct: 0, hint: "Pick your favourite colour.", reward: "ke-face-paint" },
      { id: "ke-greeting", prompt: "What can you say when you meet a new friend?", vi: "Khi gặp bạn mới, con có thể nói gì?", answers: ["Hello! Nice to meet you.", "Move away!", "I don't know you."], correct: 0, hint: "Use a warm greeting.", reward: "ke-beaded-collar" },
    ],
  },
  { id: "china", name: "Trung Quốc", englishName: "China", flag: "🇨🇳", continent: "Asia", mapCoordinates: { lat: 35.9, lon: 104.2 } },
  { id: "korea", name: "Hàn Quốc", englishName: "South Korea", flag: "🇰🇷", continent: "Asia", mapCoordinates: { lat: 36.3, lon: 127.8 } },
  { id: "japan", name: "Nhật Bản", englishName: "Japan", flag: "🇯🇵", continent: "Asia", mapCoordinates: { lat: 36.2, lon: 138.3 } },
  { id: "india", name: "Ấn Độ", englishName: "India", flag: "🇮🇳", continent: "Asia", mapCoordinates: { lat: 21.1, lon: 78.0 } },
  { id: "france", name: "Pháp", englishName: "France", flag: "🇫🇷", continent: "Europe", mapCoordinates: { lat: 46.2, lon: 2.2 } },
  { id: "russia", name: "Nga", englishName: "Russia", flag: "🇷🇺", continent: "Europe", mapCoordinates: { lat: 61.5, lon: 105.3 } },
  { id: "mexico", name: "Mexico", englishName: "Mexico", flag: "🇲🇽", continent: "North America", mapCoordinates: { lat: 23.6, lon: -102.5 } },
];

const featuredById = Object.fromEntries(featuredCountries.map((entry) => [entry.id, entry]));
const vietnamCountryNames = new Intl.DisplayNames(["vi"], { type: "region" });
const localizedCountryName = (meta) => { if (meta.name !== meta.englishName) return meta.name; try { return vietnamCountryNames.of(meta.id.toUpperCase()) || meta.name; } catch { return meta.name; } };
const countryPalette = { Asia: "rose", Africa: "gold", Europe: "lavender", "North America": "teal", "South America": "coral", Oceania: "sky" };
const capitalChoices = (country, index) => {
  const candidates = [country, worldCountryCatalog[(index + 29) % worldCountryCatalog.length], worldCountryCatalog[(index + 73) % worldCountryCatalog.length]];
  return [...new Map(candidates.map((entry) => [entry.capital, entry.capital])).keys()].slice(0, 3);
};
export const fashionCountries = worldCountryCatalog.map((meta, index) => {
  const custom = featuredById[meta.id] || featuredCountries.find((entry) => entry.englishName.toLowerCase() === meta.englishName.toLowerCase());
  const resolvedId = custom?.id || meta.id;
  const choices = capitalChoices(meta, index);
  return {
    ...meta,
    name: localizedCountryName(meta),
    id: resolvedId,
    city: meta.capital,
    palette: countryPalette[meta.continent] || "sky",
    greeting: `Hello from ${meta.englishName}!`,
    cultureCards: [],
    tasks: custom?.tasks || [{ id: "capital-adventure", title: `A postcard from ${meta.name}`, level: "Khám phá nhanh", description: `Tìm thủ đô và học một điều mới về ${meta.name}.`, quizIds: [`${resolvedId}-capital`, `${resolvedId}-language`], rewardItem: "basic-top" }],
    wardrobeItems: [],
    quizQuestions: custom?.quizQuestions || [
      { id: `${resolvedId}-capital`, prompt: `What is the capital of ${meta.englishName}?`, vi: `Thủ đô của ${meta.name} là thành phố nào?`, answers: choices, correct: choices.indexOf(meta.capital), hint: `Read the capital name on the country card: ${meta.capital}.`, reward: "basic-top" },
      { id: `${resolvedId}-language`, prompt: `Which language is listed in the ${meta.englishName} profile?`, vi: `Ngôn ngữ nào được ghi nhận trong hồ sơ của ${meta.name}?`, answers: [...new Set([meta.languages[0] || "English", worldCountryCatalog[(index + 51) % worldCountryCatalog.length].languages[0] || "French", worldCountryCatalog[(index + 97) % worldCountryCatalog.length].languages[0] || "Spanish"])].slice(0,3), correct: 0, hint: `The country facts card lists: ${(meta.languages || []).join(", ")}.`, reward: "basic-top" },
    ],
    ...(custom || {}),
    comingSoon: false,
    officialName: meta.officialName,
    languages: meta.languages,
    capital: meta.capital,
  };
});

export const fashionItemById = Object.fromEntries([...fashionBasics, ...fashionCountries.flatMap((country) => (country.wardrobeItems || []))].map((wardrobeItem) => [wardrobeItem.id, wardrobeItem]));
