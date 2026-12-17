# Vườn Bông trên điện thoại

Mở [trang cài đặt](https://hiennguyenngocle0307.github.io/bong-english-garden/#phone-app) trong Safari trên iOS/iPadOS hoặc Chrome trên Android. Thêm ứng dụng vào màn hình chính rồi mở lại bằng biểu tượng bông hoa. Chọn “Tải bài để học khi mất mạng” và tải gói cơ bản hoặc toàn bộ. Để máy sáng và giữ ứng dụng mở. Bấm lại cùng gói để tiếp tục hoặc lấy tệp mới. Mạng vẫn cần cho dịch vụ trực tuyến và liên kết ngoài. Không dùng chế độ riêng tư khi lưu bài.

Bản APK độc lập cho Android từ 8.0 chứa thư viện khi đóng gói. Dùng Android System WebView cập nhật cho các tính năng web hiện đại. Trình đọc văn bản cần giọng Việt và Anh trên máy. Việc ghi âm cần quyền micro. Tệp tải về lưu qua hộp thoại chọn nơi lưu của hệ thống.

Dữ liệu riêng theo thiết bị và môi trường chạy. Trước khi chuyển máy hoặc đổi bản, xuất tiến độ ở Góc của mẹ. Dữ liệu thành phố, tranh, liên hệ và báo cáo riêng nằm ngoài tệp này. Tránh gỡ ứng dụng hoặc xóa bộ nhớ nếu chưa có bản sao.

## Bảo trì

Sau khi sửa dist, chạy `python3 build_mobile_library.py` để tạo lại danh mục kèm mã băm trước khi phát hành. Chạy `node verify_phone_app.mjs`, `node verify_day.mjs` và `node verify_dom.mjs`. Worker garden-sw.js chỉ đọc các bản sao do người dùng chọn tải. Giữ service-worker.js để thu hồi phiên bản rất cũ.

Để tạo APK mới, tăng versionCode trong mobile/android/AndroidManifest.xml, dùng Bash trên Linux với Java 21, Python 3, Android SDK Platform 35, build-tools 35.0.0 và ECJ 3.39.0. Chạy `bash mobile/android/build.sh` với đường dẫn tuyệt đối trong các biến môi trường sau.

- ANDROID_JAR trỏ tới android.jar của SDK 35
- TOOLS trỏ tới thư mục build-tools/35.0.0
- ECJ trỏ tới ecj.jar
- SIGN_KEY trỏ tới kho khóa PKCS12 của ứng dụng
- PASS_FILE trỏ tới tệp mật khẩu riêng của kho khóa
- OUT trỏ tới tệp APK cần xuất

Giữ kho khóa, mật khẩu và tệp cài đặt bên ngoài kho mã. Bản cập nhật APK cần cùng khóa ký và tên gói vn.bong.garden. Cài đè để giữ dữ liệu. Bản 1.0 cần cài đè APK 1.1 một lần.

## Cập nhật bài học từ bản 1.1

Sau khi tạo lại danh mục, dùng Python 3 với thư viện `cryptography`, đặt SIGN_KEY và PASS_FILE như trên rồi chạy `python3 mobile/android/sign.py`. Đưa `dist/android-release.json`, `dist/offline-index.json` và các tệp đã sửa lên GitHub Pages cùng lúc. Khi mở có mạng, ứng dụng kiểm tra chữ ký bằng chứng chỉ cài đặt, đối chiếu mã băm và tải phần thay đổi so với APK gốc (tối đa 25 MB). Bài mới dùng từ lần khởi động tiếp theo. Khi vượt giới hạn hoặc thay mã Android, phát hành APK mới. Trên web, gói ngoại tuyến đã tải cũng có thể tự làm mới nếu có mạng và không bật tiết kiệm dữ liệu.

Đặt biến FAMILY_CARDS trỏ tới gói riêng `Bong-100-hinh.zip` khi đóng gói APK gia đình. Trên web, nhập gói ZIP hoặc PDF trong Đôi tay kỳ diệu để lưu tranh trên thiết bị. Giữ cả hai tệp ngoài kho công khai.

Kiểm thử tương tác bằng Python Playwright với Chromium. Chạy `python3 -m http.server 8950 --directory dist` và ở cửa sổ khác, chạy `python3 verify_hands.py`. Có thể đặt FAMILY_CARDS để kiểm tra thêm 100 hình gốc và CHROMIUM để chỉ định trình duyệt.

## Phát hành chung từ 1.2

Mỗi khi cập nhật website, phát hành nội dung app cùng đợt. Chạy `bash mobile/prepare-update.sh` sau khi sửa web để tạo danh mục, ký rồi kiểm tra. Đưa cả hai tệp JSON phát hành lên cùng commit với website. Trên máy ký tin cậy, có thể cài bản sao `mobile/pre-commit` vào `.git/hooks/pre-commit` nếu chưa có hook riêng. Hook chỉ chạy khi có thay đổi dist đã chọn, cần chọn đủ các thay đổi trong dist trước. Hook là cài đặt cục bộ. Máy khác cần cấu hình riêng hoặc chạy lệnh trên. Sau khi phát hành kiểm tra bản ký và tệp thay đổi trên Pages.

Nút Cập nhật có trên trang chủ và mục ứng dụng. Android 1.2 tự kiểm tra lúc khởi động hoặc khi quay lại sau 5 phút kể từ lần kiểm tra trước. Bấm Cập nhật để kiểm tra ngay. Khi đã xác thực và tải xong, bấm Mở lại để dùng bản mới. Không tải APK qua nút này. Android 1.1 dùng kiểm tra khi khởi động, cần cài đè 1.2 để có thao tác kiểm tra ngay. Các tệp trong nội dung phát hành phải tương thích danh sách đường dẫn và định dạng trong Lessons.java. Thay đổi ngoài danh mục, xóa hẳn tài nguyên gốc, sửa bridge hoặc thay đổi vượt hạn mức cần APK mới.

## Tủ sách riêng từ 1.4

Trang `school.html#2` mở tuần 2. Web và Android cũ sau khi cập nhật có thể nhập nguyên tệp `Bong-EMG-Tai-lieu-goc.zip` trên thiết bị. Trình đọc kiểm tra từng phần nén trước khi lưu vào IndexedDB riêng của trình duyệt. Không nén lại ZIP. Khi chuyển thiết bị hoặc xóa dữ liệu trình duyệt, cần nhập lại. Các bài tập vẫn mở được khi chưa nhập sách.

Để tạo APK gia đình, đặt thêm biến SCHOOL_PACK trỏ tới ZIP gốc, dùng Python 3.11 trở lên. APK lưu học liệu trong `assets/web/private/school-01.bin` và đọc từng mục qua HTTP Range nội bộ. Không đăng APK này, bộ ảnh hoặc ZIP tài liệu lên kho công khai. Bản web chỉ cần danh mục vị trí và mã kiểm tra, tạo lại bằng `python3 mobile/school_pack.py "$SCHOOL_PACK"`. Khi đổi bộ sách cần giữ tương thích với các bản APK cũ, dùng danh mục riêng cho từng phiên bản.

Bộ đọc PDF dùng pdfjs-dist 4.10.38 của Mozilla, hai bản build minified ESM từ npm đổi đuôi thành .js để WebView phục vụ đúng MIME. Giấy phép Apache 2.0 nằm ở dist/reader/LICENSE.txt. PowerPoint được xem nhanh dưới dạng chữ và ảnh tĩnh. Dùng bản gốc để xem trọn hiệu ứng. Kiểm tra danh mục bằng `node verify_school.mjs`, đặt SCHOOL_PACK để kiểm tra thêm nội dung thật trên máy riêng.
