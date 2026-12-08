# Học tiếng Anh cùng Thám tử nhí

Trang web học tiếng Anh cho bé 8 tuổi. Mỗi tuần một thư mục `tuan-XX/` gồm 7 "video bài giảng" tương tác
(giọng đọc Việt/Anh, phụ đề, tự dừng sau mỗi phần ngữ pháp để bé làm bài, báo cáo cho phụ huynh).

## Cấu trúc
- `index.html` + `weeks.js` – trang chủ, danh sách các tuần
- `assets/` – giao diện và trình phát dùng chung
- `tuan-01/` – Tuần 01 (Unit 1 – How we live): `days.js` nội dung, `KE_HOACH.md` kế hoạch dạy

## Thêm tuần mới
1. Tạo thư mục `tuan-XX/` (chép `index.html`, `lesson.html` từ tuần trước, viết `days.js` mới)
2. Thêm một dòng vào `weeks.js`

GitHub Pages: Settings › Pages › Deploy from branch › `main` / `(root)`.
