# Khu vườn tiếng Anh của Bông

Webapp học tiếng Anh trên trình duyệt: Everybody Up, Starters, Movers, Flyers, bài tập tương tác, luyện nghe, luyện nói, luyện viết và thế giới công chúa.

Storyverse nằm tại `#story-world`: 9 thế giới kể chuyện song ngữ, 44 nhiệm vụ xây dựng và 132 câu hỏi luyện nói mới. Lâu đài hoa hồng có 12 công trình; bốn truyện công chúa và bốn hành trình Doraemon bổ sung nhiệm vụ, kiến thức và kể chuyện. Bé chọn nhân vật trai/gái, phối 40 món trang phục/phụ kiện, đặt tên và mời tối đa 3 trong 16 bạn đã mở khóa chạy cùng.

Mỗi nhiệm vụ cần đọc truyện, trả lời đúng câu đố và ghi 3 bản thu dài 3–120 giây, nghe lại rồi chốt trước khi nhận công trình/xu. Các bản thu rỗng, quá ngắn hoặc im lặng (khi thiết bị đo được hoạt động micro) không được nhận. Hoàn thành chỉ ghi nhận hoạt động luyện nói; không tự suy đoán phát âm hoặc nội dung âm thanh. Góp ý AI là tùy chọn dùng API của phụ huynh, dựa trên bản chữ được kiểm tra. Truyện là bản kể lại/sáng tạo cho hoạt động học; nhân vật Doraemon xuất hiện trong hành trình học tưởng tượng.

Bản thu giữ trong IndexedDB của thiết bị; file tiến độ JSON chứa thông tin nhiệm vụ và trang phục, không chứa dữ liệu âm thanh. Có nút tải từng bản thu về máy. Công trình đã xây vẫn được giữ khi nhập tiến độ sang máy khác; nhiệm vụ đang làm cần đủ bản thu thực trên thiết bị để nhận thưởng.

Địa chỉ GitHub Pages: https://hiennguyenngocle0307.github.io/bong-english-garden/

## Mở và chỉnh sửa

Toàn bộ ứng dụng nằm trong `dist/`. Không cần biên dịch hoặc máy chủ API riêng để mở các bài học. Chạy `python -m http.server 3000 --directory dist`, sau đó mở http://localhost:3000/. Không mở trực tiếp bằng đường dẫn `file://`.

Chỉnh HTML, CSS, JavaScript hoặc dữ liệu JSON trong `dist/`. Các ảnh, PDF, PowerPoint và âm thanh được giữ trong `dist/assets/`. Giữ đường dẫn tương đối để website chạy được trong thư mục GitHub Pages.

## Xuất bản trên GitHub Pages

Đưa dự án vào kho công khai `hiennguyenngocle0307/bong-english-garden`, nhánh `main`. Trong **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**. Workflow `.github/workflows/pages.yml` xuất bản nội dung `dist/` khi cập nhật nhánh `main` hoặc chạy thủ công trong tab Actions.

GitHub Pages cung cấp HTTPS cho ghi âm trên trình duyệt. Bé cần cấp quyền microphone khi dùng luyện nói. YouTube có thể yêu cầu bấm phát trước khi nghe nhạc.

## Tiến độ và kết nối AI

Tiến độ lưu trên trình duyệt của thiết bị. Website ở tên miền mới có vùng lưu trữ riêng: vào **Góc của mẹ → Xuất tiến độ** ở trang cũ rồi **Nhập tiến độ** ở trang mới nếu muốn chuyển dữ liệu. Bản sao tiến độ không bao gồm file ghi âm, báo cáo riêng và thông tin liên hệ của mẹ. Giữ trình duyệt cũ cho đến khi kiểm tra dữ liệu cần thiết.

Khóa AI do phụ huynh nhập chỉ dùng trong phiên hiện tại. OpenAI API có phí sử dụng riêng; ứng dụng không tự cấp khóa. Không đưa khóa API, số điện thoại, bài làm riêng hoặc bản sao tiến độ vào kho công khai. Chia sẻ Zalo cá nhân là thao tác do phụ huynh thực hiện.

## Kiểm tra

Chạy `npm ci`, sau đó `npm run check` và `node verify_github_pages.mjs`. Một số kiểm tra tài liệu cần Python với PyMuPDF và python-pptx. Các kiểm tra DOM/media mô phỏng không thay thế việc dùng thử trên điện thoại thật.

## Nội dung

Giữ nguyên thông tin nguồn trong các bài học và tài liệu. Nội dung luyện tập do khu vườn biên soạn không phải điểm thi hoặc chứng nhận Cambridge/Oxford. Quyền của tài liệu nguồn thuộc chủ sở hữu tương ứng.
