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
