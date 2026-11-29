# Khu vườn tiếng Anh của Bông

Webapp học tiếng Anh trên trình duyệt: Everybody Up, Starters, Movers, Flyers, bài tập tương tác, luyện nghe, luyện nói, luyện viết và thế giới công chúa.

Storyverse tại `#story-world` có ba khu riêng: Fairy Tales, Doraemon và Thành phố 20 cuộc đời. Tổng cộng 13 hành trình, 76 nhiệm vụ, 228 câu hỏi luyện nói mới. Cổ tích có lâu đài hoa hồng, Elsa, Pocahontas (nhân vật hoạt hình trong truyện sáng tạo, tách khỏi tiểu sử thật) và ngôi nhà công chúa có thể phối màu. Doraemon có bốn chuyến riêng về khủng long, biển, vũ trụ, Băng Hà.

Thành phố tiểu sử có 20 nhân vật, cho phép chọn người để gặp theo ý bé. Mỗi người có câu chuyện ngắn song ngữ, câu đố, lượt tập phỏng vấn, lời đáp biên soạn và nguồn kiến thức. Nhân vật là mô phỏng học tập, lời đáp không phải lời trích thật. Dữ liệu có Marie Curie, Edison, Musk, Jobs, Gates, Einstein, Newton, Ada Lovelace, Katherine Johnson, Alan Turing, Tesla, Leonardo, Jane Goodall, Wangari Maathai, Mandela, Helen Keller, Pasteur, Fleming, Nguyễn Ngọc Ký và Sally Ride.

Giao diện hội thoại nằm trên bản đồ cùng nhân vật kiểu khối. Mẫu câu và ô sửa lời có thể mở khi cần. Mỗi nhiệm vụ cần giải câu đố và chốt 3 bản thu dài 3–120 giây. Nút “Nghe & dùng bản thu” nghe lại rồi chuyển lượt; không nhảy qua lượt chưa hoàn thành. Bản thu rỗng, quá ngắn hoặc im lặng (khi đo được micro) không nhận. Đây là ghi nhận luyện nói, không tự chấm phát âm. AI tùy chọn dùng khóa API của phụ huynh và bản chữ được kiểm tra.

Bé đổi nhân vật trai/gái, phối trang phục, đặt tên bạn có sẵn, tự tạo thêm tối đa 12 bạn với hình dáng và màu riêng. Mỗi khu có đội riêng, tối đa 3 bạn chạy cùng; các bạn tự tạo có thể đồng hành ở cả ba khu. Tiến độ và đồ sở hữu từ phiên bản cũ được giữ khi chuyển dữ liệu.

Bản thu ở IndexedDB của thiết bị; JSON tiến độ không chứa âm thanh. Có nút tải từng bản thu. Công trình đã xây được giữ khi nhập tiến độ sang máy khác; nhiệm vụ đang làm cần bản thu thực trên thiết bị để nhận thưởng.

Nhạc chỉ phát MP3 có sẵn trong `dist/assets/music/`, không tải trình phát YouTube. Sáu bản không lời của Kevin MacLeod gồm Monkeys Spinning Monkeys, Carefree, Fluffing a Duck, Life of Riley, Pixelland và Sneaky Snitch. Ghi nguồn và CC BY 4.0 ở trình phát và `assets/music/CREDITS.txt`. Nút tải sẵn lưu riêng file MP3 trong Cache Storage, không tạo app-shell hoặc service worker. Nhạc tự tạm dừng khi ghi âm/nghe đề/làm thi. Việc phát tự động phụ thuộc cử chỉ người dùng theo quy định trình duyệt.

Chạy `python build_story_expansion.py` để tái tạo toàn bộ nội dung kể chuyện, bao gồm dữ liệu gốc và phần mở rộng.

Địa chỉ GitHub Pages: https://hiennguyenngocle0307.github.io/bong-english-garden/

## Mở và chỉnh sửa

Toàn bộ ứng dụng nằm trong `dist/`. Không cần biên dịch hoặc máy chủ API riêng để mở các bài học. Chạy `python -m http.server 3000 --directory dist`, sau đó mở http://localhost:3000/. Không mở trực tiếp bằng đường dẫn `file://`.

Chỉnh HTML, CSS, JavaScript hoặc dữ liệu JSON trong `dist/`. Các ảnh, PDF, PowerPoint và âm thanh được giữ trong `dist/assets/`. Giữ đường dẫn tương đối để website chạy được trong thư mục GitHub Pages.

## Xuất bản trên GitHub Pages

Đưa dự án vào kho công khai `hiennguyenngocle0307/bong-english-garden`, nhánh `main`. Trong **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**. Workflow `.github/workflows/pages.yml` xuất bản nội dung `dist/` khi cập nhật nhánh `main` hoặc chạy thủ công trong tab Actions.

GitHub Pages cung cấp HTTPS cho ghi âm trên trình duyệt. Bé cần cấp quyền microphone khi dùng luyện nói. Nhạc MP3 cần một lần chạm để bắt đầu phát.

## Tiến độ và kết nối AI

Tiến độ lưu trên trình duyệt của thiết bị. Website ở tên miền mới có vùng lưu trữ riêng: vào **Góc của mẹ → Xuất tiến độ** ở trang cũ rồi **Nhập tiến độ** ở trang mới nếu muốn chuyển dữ liệu. Bản sao tiến độ không bao gồm file ghi âm, báo cáo riêng và thông tin liên hệ của mẹ. Giữ trình duyệt cũ cho đến khi kiểm tra dữ liệu cần thiết.

Khóa AI do phụ huynh nhập chỉ dùng trong phiên hiện tại. OpenAI API có phí sử dụng riêng; ứng dụng không tự cấp khóa. Không đưa khóa API, số điện thoại, bài làm riêng hoặc bản sao tiến độ vào kho công khai. Chia sẻ Zalo cá nhân là thao tác do phụ huynh thực hiện.

## Kiểm tra

Chạy `npm ci`, sau đó `npm run check` và `node verify_github_pages.mjs`. Một số kiểm tra tài liệu cần Python với PyMuPDF và python-pptx. Các kiểm tra DOM/media mô phỏng không thay thế việc dùng thử trên điện thoại thật.

## Nội dung

Giữ nguyên thông tin nguồn trong các bài học và tài liệu. Nội dung luyện tập do khu vườn biên soạn không phải điểm thi hoặc chứng nhận Cambridge/Oxford. Quyền của tài liệu nguồn thuộc chủ sở hữu tương ứng.
