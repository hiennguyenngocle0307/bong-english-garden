# Khu vườn tiếng Anh của Bông

Webapp học tiếng Anh trên trình duyệt: Everybody Up, Starters, Movers, Flyers, bài tập tương tác, luyện nghe, luyện nói, luyện viết và thế giới công chúa.

Storyverse tại `#story-world` có bốn khu riêng: Fairy Tales, Doraemon, Thành phố 20 cuộc đời và Thế giới Bông. Tổng cộng 15 hành trình, 88 nhiệm vụ, 264 câu hỏi luyện nói mới. Bản đồ dùng ảnh bối cảnh chi tiết trực tiếp trong màn chơi. Lâu đài riêng của Bông có sáu phần xây bằng nhiệm vụ; chọn màu không bỏ qua điều kiện ba bản thu. Cổ tích có lâu đài hoa hồng, Elsa, Pocahontas (nhân vật hoạt hình trong truyện sáng tạo, tách khỏi tiểu sử thật) và ngôi nhà công chúa có thể phối màu. Doraemon có bốn chuyến riêng về khủng long, biển, vũ trụ, Băng Hà.

Thành phố tiểu sử có 20 nhân vật, cho phép chọn người để gặp theo ý bé. Mỗi người có bài đọc song ngữ, ảnh chân dung có nguồn/ghi công, ba câu đọc hiểu khác nhau, giải thích đức tính và ví dụ áp dụng hằng ngày, lượt phỏng vấn và nguồn kiến thức. Phần đọc hiểu tự chấm và giải thích để sửa; trả lời đúng ba câu mới sang nhiệm vụ nói. Công trình đã hoàn thành trước đây được giữ. Nhân vật là mô phỏng học tập, lời đáp không phải lời trích thật. Dữ liệu có Marie Curie, Edison, Musk, Jobs, Gates, Einstein, Newton, Ada Lovelace, Katherine Johnson, Alan Turing, Tesla, Leonardo, Jane Goodall, Wangari Maathai, Mandela, Helen Keller, Pasteur, Fleming, Nguyễn Ngọc Ký và Sally Ride.

Giao diện hội thoại nằm trên bản đồ cùng nhân vật kiểu khối. Có nút mở rộng bản đồ, phóng 1×/1,5×/2× với góc nhìn theo nhân vật và nút Toàn cảnh. Lưu vị trí riêng cho từng hành trình; nút Tiếp tục nhiệm vụ mở lại chặng đang làm, kể cả tab và câu đọc hiểu. Ôn đọc hiểu của chặng đã hoàn thành quay về kỷ niệm, không mở lại phần ghi âm để ghi đè bản cũ. Mẫu câu và ô sửa lời có thể mở khi cần. Mỗi nhiệm vụ cần giải câu đố và chốt 3 bản thu đã nghe lại. A1 nhận câu ngắn từ 1,5 giây; A2/B1 giữ ngưỡng 3 giây, tối đa 120 giây/lượt. Nút “Nghe & dùng bản thu” nghe lại rồi chuyển lượt; không nhảy qua lượt chưa hoàn thành. Bản thu rỗng, quá ngắn hoặc im lặng (khi đo được micro) không nhận. Đây là ghi nhận luyện nói, không tự chấm phát âm. AI tùy chọn dùng khóa API của phụ huynh và bản chữ được kiểm tra.

Bé đổi nhân vật trai/gái, phối trang phục, đặt tên bạn có sẵn, tự tạo thêm tối đa 12 bạn với hình dáng và màu riêng. Mỗi khu có đội riêng, tối đa 3 bạn chạy cùng; các bạn tự tạo có thể đồng hành ở cả bốn khu. Tiến độ và đồ sở hữu từ phiên bản cũ được giữ khi chuyển dữ liệu.

Bản thu ở IndexedDB của thiết bị; JSON tiến độ không chứa âm thanh. Có nút tải từng bản thu. Công trình đã xây được giữ khi nhập tiến độ sang máy khác; nhiệm vụ đang làm cần bản thu thực trên thiết bị để nhận thưởng.

Âm thanh kể chuyện có 176 MP3 Anh–Việt, cộng 48 MP3 từ luyện gõ, nằm trong `assets/story-audio/`. Đây là giọng đọc tổng hợp nội dung bài học do ứng dụng biên soạn, không phải giọng của các nhân vật thật. Có nghe và tải từng ngôn ngữ; không dùng khóa API của phụ huynh để phát.

Thế giới Bông có sáu cảnh bếp, trường, thú cưng, thời trang, công viên, nông trại; 48 từ không trùng nhau. Gõ sai có đối chiếu từng chữ, gợi ý, rồi thử lại. Lưu từ đã gõ đúng, phần chữ đang gõ và câu tự viết; ưu tiên từ chưa làm xong khi mở lại. Bước nhớ/gõ và bước dùng từ có bố cục riêng. Mỗi từ có tình huống giao tiếp riêng cùng hai mẫu Anh–Việt (48 tình huống, 96 mẫu); các ví dụ hiện sau khi gõ đúng, không phải đáp án bắt buộc cho câu tự viết. Có nghe mẫu/câu tự viết bằng giọng đọc của thiết bị; không tự chấm ngữ pháp hay phát âm. Nộp ô trống không tính một lượt sai.

Nhạc chỉ phát MP3 có sẵn trong `dist/assets/music/`, không tải trình phát YouTube. Thư viện 30 bản không lời của Kevin MacLeod đã có sẵn trên GitHub Pages; giữ nguyên sáu ID cũ để không mất lựa chọn của gia đình. `authoring/build_music_library.py` lấy tệp từ danh mục nghệ sĩ, kiểm tra định dạng/thời lượng và tạo danh sách nguồn. Ghi nguồn và CC BY 4.0 ở trình phát và `assets/music/CREDITS.txt`. Nút tải sẵn lưu riêng file MP3 trong Cache Storage, không tạo app-shell hoặc service worker. Nhạc tự tạm dừng khi ghi âm/nghe đề/làm thi. Việc phát tự động phụ thuộc cử chỉ người dùng theo quy định trình duyệt.

Trình phát có năm ô MP3 cá nhân: Raining Tacos (Parry Gripp), Alone (Alan Walker), Cinderella (bản mẹ chọn), Dance Monkey (Tones and I), và bài Alan Walker khác. Ngoài năm ô tên bài, mẹ được chọn nhiều MP3 khác vào thư viện riêng, tối đa 30 bài tính cả các ô có file; tìm tên bài bằng tiếng Việt có hoặc không dấu. Thư viện chờ dữ liệu thiết bị trước khi khôi phục bài đang chọn. Thay file đang phát dừng bản cũ, còn thay/xóa thất bại giữ file hợp lệ trước đó. Mẹ chọn file MP3 đã có; file chỉ lưu trong IndexedDB `bong-music-files-v1`, không tải lên máy chủ, không vào JSON tiến độ. Dùng tiếp trên thiết bị/trình duyệt đó; có thể xóa và thêm lại. Không phân phối các bản thu thương mại hoặc trích nhạc YouTube trong kho công khai.

Chạy `python authoring/story_upgrade.py` để tái tạo **toàn bộ** nội dung mới (không chạy riêng hai bộ tạo cũ). Sau đó chạy:

```sh
node --input-type=module -e "import {spellingWords} from './dist/story-learning.js'; import {writeFileSync} from 'node:fs'; writeFileSync('authoring/spelling_words.json', JSON.stringify(spellingWords,null,2))"
python authoring/build_story_audio.py
```

Bộ tạo âm thanh dùng gTTS trong môi trường biên soạn, giữ file theo hash nội dung và kiểm tra bằng ffprobe. `authoring/fetch_life_portraits.py` lấy ảnh Wikimedia có thông tin ghi công; ảnh Nguyễn Ngọc Ký là ảnh tư liệu từ Wikipedia tiếng Việt, được ghi riêng là sử dụng hợp lý trong bài học tiểu sử, không gắn giấy phép CC. Nguồn đầy đủ ở `assets/lives/CREDITS.json`.

Địa chỉ GitHub Pages: https://hiennguyenngocle0307.github.io/bong-english-garden/

## Học cùng Mẹ — bài học từng bước (`#mom`, `#mom-lesson/<unitId>`)
Mỗi Unit có 5 chặng tuần tự; nút phát sáng chỉ mở khi con làm xong chặng đang học:
1. **Mẹ mở bài** — Mẹ (nhân vật + khung lời thoại) giới thiệu chủ đề, mục tiêu bài → nút “Bắt đầu cùng Mẹ 👉”.
2. **Học từng từ** — mỗi lần 1 từ: tranh, phiên âm, nghĩa, cách Mẹ giúp con nhớ; phải bấm 🔊 “Nghe & Đọc theo” thì “Từ tiếp theo ➡️” mới sáng.
3. **Mẫu câu** — khung cố định tô tím, từ thay thế tô cam; con nghe “Mẹ đọc mẫu”, chạm thẻ từ để ghép vào ô cam (chọn sai thì Mẹ giải thích), nghe các câu ví dụ có audio thật.
4. **Bài tập ứng dụng** — đi lần lượt qua từng Activity/Game của file bài giảng (tên Activity hiện ở đầu thẻ): nghe chọn tranh, nghe chọn câu, chọn đáp án, xếp từ thành câu, chạm chữ cái để viết từ, Yes/No, tranh vị trí in/on/under/next to/in front of/behind. Đúng: Mẹ khen + sao bay + “Câu tiếp theo”. Sai: Mẹ gợi ý lại quy tắc, con thử lại đến khi đúng (sau 2 lần Mẹ làm sáng nhẹ đáp án). Bài dài được nhớ câu đang làm dở.
5. **Tổng kết** — bảng từ và mẫu câu (bấm nghe lại), huy hiệu ⭐⭐⭐, nút “Hoàn thành bài học 🏆”.

Thanh tiến trình “Bước x/5” cho phép quay lại các chặng đã mở. Tiến độ lưu trong `momLessons` của bộ nhớ khu vườn, bài hoàn thành ghi vào lịch sử và báo cáo cho mẹ. Nút “🔈 Nghe Mẹ nói” chỉ hiện khi máy có giọng đọc tiếng Việt.

**Dữ liệu tách riêng:** `dist/mom-lessons-data.js` → `MOM_PROGRAMS` (Starters / Movers / Flyers / Everybody Up) → `units` → `warmup`, `words`, `patterns`, `practice`, `summary` (+ `ppt` để gắn bài với file PPT). Giao diện và logic ở `dist/mom-lessons.js`, `dist/mom-lessons.css`.

- **Starters** soạn từ đúng file PPT của Bông, mỗi Lesson một bài (`dist/mom-data-starters.js`): Unit 1 *I love animals* — L1 Words (12 con vật, Where’s the…?/What color’s the…?, Write the words, Ask-point-say, Speaking, Click on the speaker and guess), L2 Reading & Writing (plural: s / es / giữ nguyên / mouse→mice, Yes-No, Color and say, Look and write, a/an + số nhiều 18 con vật), L3 Story & Writing (in/on/under/next to, Listen and say boat-cat-goat-tree, game Where is the cat? 10 câu), L4 Language Practice (ôn 12 từ, Circle the animals, Read and colour, Starters ✓/✗, What sound?, Where is Muffin? 6 câu). Thẻ bài PPT tương ứng ở `#ppt/starters` và trang xem PPT có nút “👩‍👧 Làm bài tập từng bước cùng Mẹ”. Tiếng kêu con vật dùng giọng đọc máy thay cho file âm thanh gốc.
- Movers “Wonderful weather”, Flyers “A magical adventure”, Everybody Up Starter Unit 1 “Art Class” lấy nguyên vẹn từ bài có sẵn trong khu vườn.

## Thành phố Tiếng Anh 3D (`dist/city/`)

Mở từ nút 🏙️ “Thành phố 3D” ở thanh trên hoặc thẻ “Thành phố Tiếng Anh” ở trang chủ. Màn sương xám đã lấy mất màu của 60 ngôi nhà, chia ba khu: Làng Mầm Xanh (Starters), Thị trấn Cánh Bướm (Movers), Thành phố Ngôi Sao (Flyers). Mỗi nhà là một bài trong `content.json` và có 4 bước, mỗi bước một ngôi sao:

1. **Học**: nghe 4 từ có hình, câu mẫu và mẹo ngữ pháp.
2. **Nghe**: nghe từ/câu rồi chọn hình đúng.
3. **Đọc – viết**: đúng/sai theo hình, xếp chữ, chọn ngữ pháp, xếp câu.
4. **Nói**: nhại 3 câu; dùng nhận dạng giọng nói nếu trình duyệt có, nếu không thì bé tự đánh dấu đã nói.

Cú Ollie ở quảng trường mở phần ôn theo hộp Leitner (từ sai quay lại sớm, từ nhớ tốt giãn dần 1–2–4–7–14 ngày). Mục tiêu mỗi ngày là 3 sao để mở rương và giữ chuỗi ngày học. Xu chỉ cộng khi đúng ngay lần đầu, dùng để mua mũ và thú cưng. Xong 10 nhà thì mở khu tiếp theo; xong một khu có giấy khen in được. Góc phụ huynh (👩‍👧) xem sao theo từng cấp, từ hay sai, từ đến hạn ôn, chế độ đồ họa nhẹ và mở khóa tất cả.

Tiến độ thành phố lưu ở `localStorage` khóa `bong-city-v1`, tách khỏi tiến độ khu vườn `bong-garden-v1` (không đổi cấu trúc). Three.js r128 được chép sẵn vào `dist/city/three.min.js`, không tải từ mạng ngoài.

## Vương quốc công chúa 3D (`#princess-world`)

Bản đồ bảy vùng (Thành phố, Nông thôn, Khu rừng, Sở thú, Công viên, Thành phố Thời Trang, Biển Ngọc) được vẽ 3D bằng `dist/world-3d.js`, dùng chung Three.js và nhân vật khối với Thành phố Tiếng Anh. Luật chơi, nhiệm vụ, lưu tiến độ vẫn nằm trong `princess-world.js`; lớp 3D chỉ vẽ và nhận chạm. Bãi xây chưa mở là khung xanh có rào; nhận nhiệm vụ thì có cột sáng ✨; xây xong hiện ngôi nhà màu, vòng quay, hải đăng, nhà trên cây, chuồng thú… Công chúa (hoặc hoàng tử nếu hồ sơ là bé trai) mặc đúng váy, tóc, vương miện, đũa phép/cánh tiên đã chọn trong Tủ đồ; các bạn trong đội chạy theo phía sau. Máy không có WebGL, hoặc mở với `?flat=1`, tự dùng bản đồ phẳng cũ.

## Đảo truyện tranh (`#rounds`)

Đầu trang là **Đảo truyện 3D** (`dist/story-island-3d.js`): năm vùng đất (Rừng Cổ Tích, Làng Nông Trại, Thị trấn Muông Thú, Lâu đài Công chúa, Bầu trời Phép thuật) đứng quanh cuốn sách khổng lồ; chạm một vùng để lọc các truyện của vùng đó. Máy không có WebGL thì chỉ hiện các nút vùng đất.

Mười hai truyện ngắn (Starters → Movers → Flyers), dữ liệu ở `dist/story-rounds-data.js`. Mỗi trang có **tranh minh họa riêng** vẽ bằng SVG theo đúng nội dung (`dist/story-scenes.js`: bối cảnh, đồ vật, nhân vật có biểu cảm vui/buồn/ngủ/ngạc nhiên); nhân vật vẽ ở `dist/story-rounds-art.js`. Bố cục như sách tranh: bên trái là tranh và ô *Picture words* của trang, bên phải là chữ có hình nhỏ chen giữa câu (`[key]` trong dữ liệu). Nhân vật bật lên nói một câu, nút 🔊 đọc to bằng giọng tiếng Anh của máy, rồi 5 câu hỏi. Đúng từ 3/5 là qua vòng và mở truyện kế tiếp. Tiến độ lưu ở khóa `bong-rounds-v1`.

### Ba thế giới nối với nhau

Thành phố 3D, Vương quốc công chúa và Đảo truyện là một thế giới chung: mỗi nơi có **địa danh 3D** của hai nơi kia với cửa phép 🌀 phát sáng (`landmark()` trong `dist/city/city-world.js`): lâu đài hồng = Vương quốc, cuốn sách khổng lồ = Đảo truyện, tháp đồng hồ = Thành phố. Thanh đầu trang của cả ba nơi dùng cùng ba nút 🏙️ Thành phố · 👑 Vương quốc · 📚 Đảo truyện. Nhân vật của bé dùng chung một bộ đồ (màu da, tóc, áo, mũ chọn trong Thành phố) ở cả ba nơi.

Vương quốc ở chế độ 3D dùng bố cục gọn cho máy tính bảng và điện thoại: thanh vùng và nhiệm vụ một dòng (vuốt ngang), danh sách địa điểm mở bằng nút 📍, bảng tên công trình là nhãn nhỏ và tự ẩn khi gần nhân vật.

### Tranh truyện "thế giới thu nhỏ", Bà Tiên và cổng phép

- **Tranh nhiều lớp** (`pictureHTML()` trong `dist/story-scenes.js`): mỗi trang truyện có 3 lớp SVG chồng lên nhau — trời và cảnh nền · đồ vật và nhân vật (bóng đổ mềm, viền sáng) · tia nắng, đốm sáng, bụi lấp lánh. Các lớp trôi nhẹ và lệch nhau khi rê/chạm (hiệu ứng chiều sâu). Ảnh bìa vẫn dùng `sceneSVG()` một lớp cho nhẹ máy.
- **Chạm vào tranh**: đồ vật có từ mới của trang (bát cháo, giường, quả bí, chiếc giày…) lắc nhẹ để gợi ý; chạm vào thì nghe từ tiếng Anh, có sao lấp lánh và từ đó sáng lên trong ô *Picture words*. Chạm nhân vật thì nhân vật nhún nhảy và nói chuyện.
- **Bà Tiên dẫn đường** (`dist/magic-guide.js`, hình vẽ gốc): bay ở góc màn hình ở Đảo truyện, Vương quốc và Thành phố, nói bằng bong bóng chữ (và giọng tiếng Việt nếu thiết bị có giọng `vi-VN`; nút 🔊/🔇 lưu ở `bong-fairy-voice`). Bà chỉ vào nút cần bấm bằng vòng sáng và mũi tên vàng; nếu bé không chạm gì một lúc, Bà nhắc lại bước tiếp theo. Chạm vào Bà Tiên để nghe lại.
- **Cánh cổng phép thuật**: làm đúng từ 3/5 câu thì cổng ánh sáng mở ra, chạm vào để "bay" sang truyện tiếp theo. Cửa phép giữa Thành phố, Vương quốc và Đảo truyện cũng dùng hiệu ứng xoáy ánh sáng này. Trên Đảo truyện, **cột sáng** chỉ vùng đất có truyện tiếp theo.
- **Lật trang**: trang sau lật như trang sách thật; nút Trang trước/Trang sau to và luôn nằm trong tầm tay ở đáy màn hình. Nếu thiết bị bật "giảm chuyển động", các hiệu ứng tự tắt.

## Hồ sơ bé trai / bé gái và trang Hướng dẫn

Bấm biểu tượng 👧/👦 ở góc trên để nhập tên bé và chọn bé gái hoặc bé trai (khóa `bong-garden-profile`). Tên mới thay cho “Bông” trong lời chào; bé trai dùng giao diện Bầu trời xanh, ảnh trang chủ và nhân vật 3D bé trai. Đổi hồ sơ không xóa tiến độ. Có thêm hai màu giao diện Bầu trời 🚀 và Khủng long 🦖.

Trang `#guide` hướng dẫn bé học mỗi ngày bằng hình: vào thành phố, làm 4 bước một nhà, ôn với cú Ollie, đủ 3 sao mỗi ngày, và phần gợi ý cho phụ huynh. Thành phố cũng tự mở hướng dẫn 5 bước ở lần chơi đầu (hoặc thêm `?guide=1`).

## Mở và chỉnh sửa

Toàn bộ ứng dụng nằm trong `dist/`. Không cần biên dịch hoặc máy chủ API riêng để mở các bài học. Chạy `python -m http.server 3000 --directory dist`, sau đó mở http://localhost:3000/. Không mở trực tiếp bằng đường dẫn `file://`.

Chỉnh HTML, CSS, JavaScript hoặc dữ liệu JSON trong `dist/`. Các ảnh, PDF, PowerPoint và âm thanh được giữ trong `dist/assets/`. Giữ đường dẫn tương đối để website chạy được trong thư mục GitHub Pages.

## Xuất bản trên GitHub Pages

Đưa dự án vào kho công khai `hiennguyenngocle0307/bong-english-garden`, nhánh `main`. Trong **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**. Workflow `.github/workflows/pages.yml` xuất bản nội dung `dist/` khi cập nhật nhánh `main` hoặc chạy thủ công trong tab Actions.

GitHub Pages cung cấp HTTPS cho ghi âm trên trình duyệt. Bé cần cấp quyền microphone khi dùng luyện nói. Nhạc MP3 cần một lần chạm để bắt đầu phát.

## Tiến độ và kết nối AI

Tiến độ lưu trên trình duyệt của thiết bị. Website ở tên miền mới có vùng lưu trữ riêng: vào **Góc của mẹ → Xuất tiến độ** ở trang cũ rồi **Nhập tiến độ** ở trang mới nếu muốn chuyển dữ liệu. Bản sao tiến độ không bao gồm file ghi âm, báo cáo riêng và thông tin liên hệ của mẹ. Giữ trình duyệt cũ cho đến khi kiểm tra dữ liệu cần thiết.

Khóa AI do phụ huynh nhập chỉ dùng trong phiên hiện tại. OpenAI API có phí sử dụng riêng; ứng dụng không tự cấp khóa. Không đưa khóa API, số điện thoại, bài làm riêng hoặc bản sao tiến độ vào kho công khai. Chia sẻ Zalo cá nhân là thao tác do phụ huynh thực hiện.

### Ghi âm, hiện chữ và góp ý không cần khóa

Sách tranh, nhiệm vụ Storyverse, góc luyện nói, bài luyện theo Lesson và Speaking Part 4 nhận chữ trực tiếp qua `SpeechRecognition` / `webkitSpeechRecognition` khi trình duyệt hỗ trợ. Chỉ khởi động nhận dạng sau khi bé bấm ghi âm. Tiếng Anh được nhận đồng thời với bản thu; dừng thu sẽ hiện bản chữ có thể sửa và góp ý cơ bản chạy trên thiết bị. Mỗi bản chữ gắn với đúng trang/lượt/câu/bản thu, không lấy câu mẫu làm lời bé nói. Có xử lý mất mạng, thiếu hỗ trợ, quyền micro, kết quả đến muộn và kết thúc khi đổi hoạt động. Khi nhận dạng thất bại, vẫn giữ bản ghi; có thể dùng micro tiếng Anh trên bàn phím hoặc gõ lại. Chuyển file thu cũ bằng AI và chấm AI nâng cao vẫn là tính năng API tùy chọn.

Nhận dạng của trình duyệt có thể gửi âm thanh tới dịch vụ của nhà cung cấp và cần mạng; không mô tả là nhận dạng hoàn toàn offline. Góp ý nhanh chỉ kiểm tra một số mẫu ngữ pháp đơn giản, hướng dẫn đọc theo mẫu hoặc thêm ý, không chấm toàn bộ ngữ pháp, đọc hiểu hay phát âm, không tạo điểm hoặc thưởng. `verify_free_speech.mjs` kiểm tra cả năm luồng với nhận dạng/DOM/media mô phỏng và xác nhận không có yêu cầu OpenAI hoặc màn hình nhập khóa trên luồng này.

## Kiểm tra

Chạy `npm ci`, sau đó `npm run check` và `node verify_github_pages.mjs`. Một số kiểm tra tài liệu cần Python với PyMuPDF và python-pptx. Các kiểm tra DOM/media mô phỏng không thay thế việc dùng thử trên điện thoại thật.

## Nội dung

Giữ nguyên thông tin nguồn trong các bài học và tài liệu. Nội dung luyện tập do khu vườn biên soạn không phải điểm thi hoặc chứng nhận Cambridge/Oxford. Quyền của tài liệu nguồn thuộc chủ sở hữu tương ứng.

### Hai khung đề, PPT tham chiếu và tạo hình nhân vật

Part 2 Nghe và Parts 2, 4, 5 Đọc–Viết tự chuyển sang hai khung khi chọn Part. Bên trái giữ nguyên mọi trang nguồn của Part; bên phải trích đúng vùng câu hỏi từ PDF, cho gõ/chọn đáp án cỡ lớn. Hai khung cuộn riêng, đồng bộ đáp án, A−/A+ có giới hạn 75–175%. “Trọn đề” luôn mở lại đủ bài; đổi bố cục không khởi động lại audio hay đồng hồ thi. `authoring/build_exam_spread.py` tạo tọa độ vùng câu hỏi và ngân hàng từ từ chính PDF nguồn, không lấy khóa đáp án để hiển thị.

Tủ PPT có phần thêm tệp luôn hiện. PPT/PPTX riêng lưu trong IndexedDB `bong-ppt-reference-v1`, ngoài dữ liệu tiến độ và kho công khai. PPTX được đọc chữ/ảnh để tham chiếu từng slide, có tải nguyên bản; hiệu ứng, bố cục và chỉnh sửa đầy đủ dùng PowerPoint. Tệp .ppt cũ lưu/tải nguyên bản. Bộ đọc có giới hạn dung lượng, số slide, thành phần và tổng giải nén; không chạy macro hoặc liên kết ngoài.

Bông có tạo hình anime với màu da, mắt, bốn kiểu tóc và tủ đồ cũ. Đặt lại diện mạo giữ công trình, xu và đồ đã mua. Hai atlas PNG mới cung cấp sáu chân dung công chúa ở Royal Castle và Doraemon, Nobita, Shizuka, Gian, Suneo, dùng chung trong bản đồ/hội thoại/đội. Đúng câu đố chuyển thẳng tới ba lượt luyện nói; vẫn cần ba bản ghi âm có bằng chứng tệp, đã nghe và chốt để xây, không suy ra điểm nói từ thời lượng.

Kiểm tra mới: `verify_exam_split.mjs`, `verify_ppt_reference.mjs`, `verify_story_avatar.mjs`. DOM, audio và thiết bị lưu trữ được mô phỏng; không thay thế kiểm tra giao diện trên điện thoại thật.

### Sách tranh, ghi nhớ và hoạt động theo bối cảnh

Bản Storybook có 17 sách/104 trang Anh–Việt và 51 câu hỏi ý chính: 15 tập truyện ngắn biên soạn cho các thế giới có sẵn, cộng hai truyện mở Anansi and Wisdom (CC BY 3.0) và Khalai talks to plants (CC BY 4.0). Hai truyện mở dùng nguyên văn tiếng Anh và 16 ảnh JPEG gốc; bản Việt và câu hỏi do khu vườn biên soạn. Ghi công, giấy phép và phần thay đổi hiện trong sách; ledger URL/hash ở `authoring/open-story-sources.json`. Tài liệu Cambridge được liên kết về PDF chính thức để đọc miễn phí, không được mô tả là giấy phép mở.

Mỗi sách có nút lật trang/chuyển nhiệm vụ, nhân vật minh họa, chạm từng từ để nghe/xem nghĩa Việt, gợi ý từ khóa, ba câu hỏi ngắn và ghi âm đọc theo hoặc ẩn chữ kể lại. 325 MP3 cho câu tiếng Anh và trang tiếng Việt được tạo bởi `authoring/build_reader_audio.py`; tô sáng đi theo câu đang phát, không giả lập căn thời gian từng từ cho MP3. Giọng thiết bị đọc từ riêng lẻ và đọc dự phòng; boundary thật chỉ được dùng khi thiết bị cung cấp. Nghe không cần API của phụ huynh. Bản thu thực hành tối đa 180 giây, giữ tại kho ghi âm của thiết bị; không suy điểm nói từ độ dài file. Trang đang đọc, lựa chọn, chữ tự viết và metadata bản thu lưu trong `learning.readers`; tệp âm thanh không đi vào JSON tiến độ.

Các nhiệm vụ xây dựng cũ giữ điều kiện trả lời đúng và ba bản thu có bằng chứng tệp. Câu đúng chuyển thẳng sang nói; nghe hết bản thu chuyển lượt và giữ phản hồi nhân vật ngay cạnh câu tiếp theo. Sách nhiệm vụ dùng đúng câu hỏi nguồn; kết quả được nối lại vào nhiệm vụ để tránh bắt bé trả lời hai lần. Mọi công trình, xu và đồ đã mua được giữ.

Thêm 10 tranh gốc/80 mục từ ở phòng tắm, phòng khách, phòng ngủ, nhà bếp, tiệm đồ chơi, bữa tiệc, thị trấn, mùa thu, mùa đông, bãi biển mùa hè. Bông có thể khám phá, dán nhãn bằng chạm/kéo, gõ và sửa lại từ, nói câu theo tranh. Tọa độ được đo trên hai atlas PNG sinh riêng, không dùng ảnh chụp sách làm vùng nhấp. Bộ 150 cặp/300 thẻ đối nghĩa có 1.200 ví dụ Anh–Việt, nhóm chủ đề, ghép cặp, gõ từ và ghi âm riêng cho từng cặp. Các quan hệ brother/sister được dẫn sang bộ gia đình. Bài Everybody Up có liên kết hoạt động mở rộng theo từ trùng trong bài, không thay nguồn mẫu câu hoặc worksheet gốc.

Khung game bỏ giới hạn/padding của thẻ main chung; cửa sổ sách và nhiệm vụ dùng rộng màn hình, có cuộn riêng phần nội dung. Nút mở rộng ở thanh đầu trang có thể thu menu bên. Không thêm app cài đặt hay service worker cache mới.

Kiểm tra mới: `verify_story_reader.mjs`, `verify_story_reader_media.mjs`, `verify_picture_activities.mjs`. Bao gồm nguồn/giấy phép, âm thanh, tra từ, tô sáng câu, chuyển bước, ghi nhớ, lỗi micro/quyền trễ, phát âm thanh trễ, nhập tiến độ, kéo/chạm và phần thưởng không bị tự cấp bởi bài đọc. Browser preview không sẵn trong môi trường kiểm tra; các phép thử DOM/media là mô phỏng.

### Mức truyện A1, A2, B1 cho trẻ

Mặc định mở A1. A1 dùng câu ngắn, từ cụ thể, câu hỏi trực tiếp và mẫu nói một ý; A2 giữ bản kể hiện có; B1 mở rộng chi tiết và lý do bằng ngôn ngữ cho trẻ. Có ba mức ở 17 sách tranh và 88 nhiệm vụ, gồm 20 bài tiểu sử. Nhãn là mức biên soạn tham khảo, không phải chứng nhận CEFR. Mỗi mức sách giữ riêng trang đã đọc, đáp án, lời tự kể và bản thu; dữ liệu sách cũ vẫn ở A2. Đổi mức không xóa công trình, xu hay đồ đã mua, không cho qua lượt ghi âm và không nhận thưởng thêm.

`authoring/story-reader-levels.json` và `authoring/story-quest-levels.json` là nội dung Anh–Việt đã biên soạn. Chạy `python authoring/build_story_level_content.py`, sau đó `python authoring/build_story_level_audio.py` để kiểm tra và xuất dữ liệu/MP3 theo đúng nội dung khi dịch vụ tạo giọng đọc trực tuyến sẵn sàng. MP3 chỉ được dùng khi hash khớp lời đang hiện; nếu thiếu MP3 hoặc dịch vụ bận, nút nghe sẽ đọc chính nội dung đó bằng giọng tích hợp trên thiết bị, không cần khóa API và không phát nhầm bản khác mức.

Chân dung Doraemon và các bạn có vùng cắt SVG riêng; loại phần bàn tay của nhân vật liền kề trong ảnh ghép, giới hạn tràn và dùng khung vừa ảnh. Bạn đồng hành đổi sang phía còn trống khi Bông đi sát mép trái bản đồ. `verify_story_levels.mjs` kiểm tra dữ liệu, MP3 khớp văn bản, giọng đọc dự phòng, ba lượt nói A1 ngắn, tiến độ theo mức và quy tắc cắt ảnh/bố trí; `verify_github_pages.mjs` kiểm tra URL tài nguyên dưới đường dẫn Pages. DOM/media được mô phỏng.
