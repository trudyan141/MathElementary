# Mockup Brief & Prompt Sidecar — Learners Management & Exam Quests

> **Màn hình liên quan:** Screen `ADM-18` (Quản Lý Người Học & Hồ Sơ Gia Đình), Screen `ADM-19` (Quản Lý & Phát Đề Thi).
> **Phân hệ:** Web Application (`apps/web` — Next.js 14 App Router + Tailwind CSS).

---

## 1. Màn Hình ADM-18: Quản Lý Người Học & Hồ Sơ Gia Đình (`/admin/users`)

### 1.1. Bố Cục Danh Sách Gia Đình & Người Học
- **Thanh tìm kiếm & lọc:**
  - Tìm theo Email phụ huynh (Google OAuth account) hoặc User ID.
  - Lọc theo ngày đăng ký, trạng thái hoạt động.
- **Bảng danh sách tài khoản gia đình:**
  - Cột: Mã gia đình (`parent_id`), Email phụ huynh, Số lượng hồ sơ bé đang có (1, 2 hoặc 3 bé), Ngày tham gia, Lần hoạt động gần nhất, Hành động xem chi tiết.
- **Khung Xem Chi Tiết Gia Đình (Family Detail Drawer / Modal):**
  - **Khu vực hiển thị tối đa 3 hồ sơ bé (Child Profiles):**
    + Thẻ riêng biệt cho từng bé:
      - Avatar Chibi hình vẽ tròn trĩnh (`chosenAvatarId`: Bé Bo, Bé Miu, Bé Dino).
      - Biệt danh (`nickname`) & Tên đầy đủ (nếu có).
      - Cấp độ hiện tại, số màn chơi đã vượt qua trong Rừng Số Học.
      - Số sao vàng ⭐ & Số quả sồi tích lũy.
      - Trang phục/phụ kiện tủ đồ đang sở hữu và đang mặc (Nón, Balo, Cánh, Bờm...).
  - **Nhật ký lượt làm bài của bé (Attempts Log):**
    + Bảng danh sách các câu bé đã làm: Tên bài, Thời gian làm, Đúng/Sai, Mức độ nhận thức (1: Lá, 2: Cành, 3: Sao).
    + Biểu đồ nhỏ phân tích điểm mạnh/điểm yếu của bé theo 3 mức độ nhận thức.
  - **Bảo vệ quyền riêng tư học sinh (Strict PII Protection):**
    + Màn hình quản trị này là **Read-Only (Chỉ đọc)** để phục vụ công tác sư phạm và hỗ trợ kỹ thuật khi phụ huynh yêu cầu.
    + Không hiển thị mật khẩu, không chỉnh sửa tùy tiện số dư sao/sồi hay avatar của bé.

---

## 2. Màn Hình ADM-19: Quản Lý & Phát Đề Thi — Exam Quests (`/admin/exams`)

### 2.1. Bố Cục Soạn & Quản Trị Bộ Đề Thi (Exam Builder)
- **Tạo bộ đề thi mới (`/admin/exams/new`):**
  - **Thông tin chung:**
    + Tên đề thi (tiếng Việt): Ví dụ *"Đề Khảo Sát Năng Lực Giữa Kỳ 1 — Toán Lớp 1"*.
    + Lời nhắn gửi từ thầy cô/bạn Nene: Ví dụ *"Chúc các bạn nhỏ làm bài thật vui và tự tin nhé!"*.
    + Khối lớp: `Lớp 1`.
  - **Chọn $N$ câu hỏi vào đề thi (Item Selector):**
    + Chọn các câu hỏi từ kho Game Bank đã xuất bản hoặc từ tài liệu vừa bóc tách OCR.
    + Kéo thả sắp xếp thứ tự câu (Câu 1 $\rightarrow$ Câu 2 $\rightarrow$ ... $\rightarrow$ Câu $N$).
    + Hiển thị tóm tắt: Đề thi gồm $N$ câu, phân bổ theo 3 mức độ (ví dụ: 3 câu Mức 1, 4 câu Mức 2, 3 câu Mức 3).
  - **Cấu hình phần thưởng hoàn thành (Reward Configuration):**
    + Thưởng sao vàng: Ví dụ 3 sao ⭐ khi hoàn thành.
    + Thưởng quả sồi: Ví dụ 50 quả sồi vàng.
    + Huy hiệu danh dự độc quyền: Huy hiệu Chibi *"Thám Hiểm Nhí Xuất Sắc"*.
    + Tùy chọn đồng hồ cát tham khảo: Bật/tắt gợi ý thời gian (không phạt hết giờ).

### 2.2. Cơ Chế Phát Đề Thi Vào Hòm Thư (Exam Dispatch Modal)
- **Hộp thoại phát hành đề thi (Dispatch Dialog):**
  - Tùy chọn 1: 📮 **Phát cho toàn bộ học sinh (Broadcast to All Grade 1):**
    + Hệ thống tự động snapshot danh sách toàn bộ học sinh Lớp 1 trên cloud tại thời điểm phát đề và tạo thư tương ứng.
  - Tùy chọn 2: 🎯 **Phát chọn lọc cho từng học sinh cụ thể (Targeted Assignment):**
    + Bảng danh sách học sinh kèm ô tick chọn checkbox (hoặc tìm kiếm theo tên bé).
    + Dành cho giáo viên/admin muốn giao đề ôn tập riêng cho một nhóm học sinh cần rèn luyện thêm.
  - **Nút "PHÁT ĐỀ VÀO HÒM THƯ NGAY":** Hệ thống tạo bản ghi `game_exam_assignments` với `dispatch_key` chống trùng lặp.

### 2.3. Bảng Điểm & Báo Cáo Kết Quả Thi (Exam Results Dashboard)
- Hiển thị thống kê tổng quan của bộ đề thi:
  + Tỷ lệ học sinh đã mở đề / Đang làm / Đã nộp bài.
  + Điểm số trung bình và tỷ lệ đạt 3 sao.
  + Danh sách chi tiết từng học sinh: Tên bé, Ngày nộp bài, Điểm số, Thời gian hoàn thành.
  + **Ma trận câu hỏi khó:** Liệt kê các câu hỏi có tỷ lệ học sinh làm sai nhiều nhất để đội ngũ sư phạm đánh giá lại đề bài.

---

## 3. Visual Prompt Cho AI Generator (Tham Khảo Concept)

```
Modern educational admin interface for managing student exams and assignments, desktop viewport 1920x1080. Left side shows an exam composer with ordered question cards displaying primary school math illustrations, point values, and difficulty tags. Right side has an assignment dispatch panel with toggle options for 'Broadcast to All Grade 1 Students' and 'Select Specific Students' with a search input and student avatar list. Bottom area features an analytics dashboard with completion rate progress bars and average score gauges. Clean Tailwind CSS layout, elegant typography, warm wood accents #5C3D2E and amber badges #FF9F1C, professional SaaS style.
```
