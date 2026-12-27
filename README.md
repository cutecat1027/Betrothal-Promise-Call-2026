# Sylus · Interactive Video Call

Bản source tĩnh HTML/CSS/JS. Không cần cài đặt thư viện, server, tài khoản hoặc API.

## 1. Thử ngay

Giải nén ZIP, mở index.html bằng Chrome/Edge. Bấm Nhận cuộc gọi.
5 clip demo chỉ có chữ, dài 3 giây mỗi clip, không có hình hay giọng Sylus.
Sau opening, chọn một trong ba câu; clip phản hồi tương ứng sẽ phát,
rồi tự chuyển về ending và kết thúc cuộc gọi. Có thể gọi lại.

## 2. Thay video

Thay file trong thư mục videos/ (định dạng MP4 H.264 + AAC khuyến nghị):

- opening.mp4 — mở đầu chung.
- reply-1.mp4 — phản hồi cho lựa chọn thứ nhất.
- reply-2.mp4 — phản hồi cho lựa chọn thứ hai.
- reply-3.mp4 — phản hồi cho lựa chọn thứ ba.
- ending.mp4 — kết thúc chung.

Nếu đổi tên video, sửa src tương ứng trong config.js. Video dọc 9:16 phù hợp nhất.
Nếu không muốn mất viền ảnh do cắt khung, sửa videoFit: "contain".
Clip chờ khi lựa chọn: thêm waiting.mp4 rồi đổi waiting.src thành "videos/waiting.mp4".
Nếu không có video chờ, app giữ khung hình cuối clip mở đầu.

## 3. Thay lựa chọn, ảnh, nhạc chuông và phụ đề

Mở config.js với VS Code hoặc Notepad. Chỉnh text của ba choices, giữ đúng 3 mục.
Có thể thêm ảnh cover.webp vào images/ và sửa cover: "images/cover.webp".
Có thể thêm ringtone.mp3 vào audio/ và sửa ringtone: "audio/ringtone.mp3".
Trình duyệt có thể chặn nhạc chuông tự phát trước khi người dùng chạm/bấm.
Thay colors để đổi giao diện; chỉnh style.css để đổi kích thước và fonts.

Phụ đề: điền mảng subtitles cho mỗi clip, ví dụ:
```js
subtitles: [
  { start: 0, end: 2.5, text: "Em đang làm gì thế?" },
  { start: 2.5, end: 5, text: "Anh có chuyện muốn nói với em." }
]
```
Mốc thời gian tính bằng giây kể từ đầu từng video. Dùng \n trong nội dung để xuống dòng.
Video có phụ đề sẵn thì cứ để subtitles: [].

## 4. Đưa lên website

GitHub Pages:
1. Tạo repository rồi tải toàn bộ NỘI DUNG thư mục Sylus-Video-Call lên (index.html ở root).
2. Settings > Pages > Deploy from a branch > main > / (root) > Save.
3. Khi GitHub cung cấp URL trang, mở URL để thử video. Video lớn có thể vượt giới hạn GitHub;
   khi đó dùng hosting video có đường dẫn HTTPS trực tiếp và sửa src.

Wix Studio: thêm Embed Code / Embed a Site, nhập URL GitHub Pages.
Nên chỉnh kích thước iframe phù hợp desktop và mobile; ví dụ khung dọc 9:16.
Đừng dán cả folder ZIP vào trường HTML embed. Nếu tự dùng HTML iframe, ví dụ:
```html
<iframe src="https://USERNAME.github.io/REPO/"
  style="border:0;width:100%;height:100%;min-height:500px"
  allow="autoplay; fullscreen" allowfullscreen
  title="Sylus Video Call"></iframe>
```
Thay USERNAME/REPO bằng địa chỉ thật.

## 5. Lưu ý

- Đây là cuộc gọi video giả lập theo nhánh, không gọi mạng hay dùng webcam/micro.
- Độ liền mạch phụ thuộc kết nối và độ lớn clip: nên xuất cùng tỷ lệ, độ phân giải,
  codec và cân bằng âm lượng cả 5 clip, cắt đúng điểm chuyển lời thoại.
- Autoplay, nhạc chuông và preload tuân theo giới hạn của trình duyệt.
- Clip demo là placeholder tự tạo; không bao gồm footage, giọng hay nhạc của game.
