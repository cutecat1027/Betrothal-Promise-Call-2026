// Chỉ cần sửa file này. Đường dẫn có thể là file tương đối hoặc URL HTTPS trực tiếp.
window.CALL_CONFIG = {
  name: "Sylus",
  initial: "S",
  // Ảnh nền cuộc gọi đến/kết thúc. Ví dụ: "images/cover.webp"
  cover: "images/background.png",
  // Nhạc chuông tùy chọn của em (định dạng mp3). Trình duyệt có thể yêu cầu tương tác trước khi phát.
  ringtone: "audio/ringtone.MP3",
  ringtoneVolume: 0.55,
  // Nhạc nền xuyên suốt cuộc gọi
bgm: "audio/bgm.MP3",
bgmVolume: 1.0,
  // "cover" hiển thị đầy khung, có thể cắt cạnh; "contain" hiển thị nguyên khung.
  videoFit: "cover",
  colors: { accent: "#c76574", accept: "#4e9177", decline: "#a33247", background: "#100e13" },
  prompt: "Em sẽ trả lời thế nào?",
  opening: {
    src: "videos/opening.mp4",
    subtitles: [
      // { start: 0, end: 2.5, text: "Nội dung phụ đề mở đầu." }
    ]
  },
  // Tùy chọn: video chờ loop trong lúc người chơi chọn; nếu để trống, giữ hình cuối opening.
  waiting: { src: "", subtitles: [] },
  choices: [
    { text: "Được mà, anh qua đón em nha.", src: "videos/reply-1.mp4", subtitles: [] },
    { text: "Không được rồi.", src: "videos/reply-2.mp4", subtitles: [] },
    { text: "Em cũng không biết nữa.", src: "videos/reply-3.mp4", subtitles: [] }
  ],
  ending: { src: "videos/ending.mp4", subtitles: [] },
  // PHỤ ĐỀ: start và end tính bằng giây kể từ đầu mỗi clip. Dùng \n để xuống dòng.
  // video thật thay file đúng tên phía trên, hoặc sửa src cho khớp với tên file mới.
};
