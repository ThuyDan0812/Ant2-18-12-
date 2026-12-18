# Ăn't — Gamify what you get to eat (v10)

Ứng dụng web chọn món theo nhóm (mobile-first, song ngữ VI/EN) tích hợp **Supabase Realtime (Presence + Broadcast)**, **QR Code**, **gợi ý món ăn theo độ phổ biến từ người dùng**, và **hiệu ứng âm thanh món ăn kích thích vị giác (Web Audio API)**.

## Điểm mới ở bản v10
- **Phòng chờ Chủ xị (Host Waiting Room)**: Người tham gia thấy rõ ai là Chủ xị (`👑 Chủ xị`), trạng thái ghim vị trí GPS và màn hình chờ trước khi Chủ xị bấm bắt đầu.
- **Gợi ý món theo kết quả người dùng**: Món được chọn nhiều hoặc sống sót cao qua các ván sẽ tự động tăng điểm phổ biến và ưu tiên hiển thị lên đầu danh sách gợi ý (`🔥 Đang hot`, `👑 Top chọn`).
- **Âm thanh kích thích vị giác**: Phát tiếng dầu chiên xèo xèo (món chiên), tiếng nướng than, tiếng húp nước lèo, tiếng lẩu sôi, tiếng cắn giòn ASMR ngay khi thả món và khi chốt Quán quân.
- **Nội dung Gen Z tiếng Việt tự nhiên & chuyên nghiệp**: Toàn bộ flow được viết lại gần gũi, dễ đọc.
- **Tách riêng MVP Analytics cho Dev**: Người dùng chính không thấy bất kỳ nút/popup analytics nào; toàn bộ dữ liệu hành vi được gửi ngầm về Supabase để xem tại trang Dashboard riêng (`ant-analytics-web/`).

## Deploy trang người dùng (`ant-app/`)
1. Ghi đè `index.html`, `styles.css`, `app.js`, `README.md` vào repo GitHub chính (`ThuyDan0812/Ant`), giữ nguyên thư mục `assets/`.
2. Push lên nhánh `main` — GitHub Pages sẽ tự động cập nhật.
