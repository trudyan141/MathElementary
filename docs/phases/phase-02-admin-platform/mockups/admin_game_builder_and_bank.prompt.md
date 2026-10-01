# Mockup Brief & Prompt Sidecar — Game Builder, Review Canvas & Game Bank

> **Màn hình liên quan:** Screen `16B` (Phaser Review Sandbox), `16C` (Chỉnh sửa thông số), `16E` (Manual Game Builder), `17` (Cây chương trình SGK), `17B` (Quản lý CRUD Kho Game).
> **Phân hệ:** Web Application (`apps/web`) nhúng Phaser 4.2.1 Canvas.

---

## 1. Màn Hình 16E: Form Tạo Game Thủ Công (`/admin/games/new`)

### 1.1. Bố Cục Wizard Từng Bước (Step-by-Step Creation)
- **Bước 1 — Phân Loại Sư Phạm:**
  - Khối lớp: `Lớp 1` (Cố định).
  - Vùng đất (6 Regions): Dropdown chọn 1 trong 6 vùng canonical (`number_forest`, `addition_village`, `subtraction_river`, `shape_city`, `measurement_mountain`, `time_castle`).
  - Chủ đề SGK Kết nối tri thức: Dropdown nạp động theo vùng đất (ví dụ: *Chủ đề 1: Các số từ 0 đến 10*).
  - Kỹ năng mục tiêu (Target Skill): Mã kỹ năng chuẩn (ví dụ: `count_0_5`, `add_within_10`).
  - Mức độ nhận thức chuẩn Bộ GD&ĐT: Chọn 1 trong 3 mức (🌿 Mức 1: Chiếc lá, 🌲 Mức 2: Cành cây, ⭐ Mức 3: Ngôi sao).
- **Bước 2 — Chọn Dạng Mini-Game (Mechanic Template):**
  - 5 thẻ chọn trực quan với hình minh họa dạng bài:
    1. 🍎 *Đếm Chạm (Tap Count):* Bé chạm đếm đồ vật sinh động.
    2. ⚖️ *Cán Cân So Sánh (Compare Balance):* So sánh nặng nhẹ / lớn bé bằng bập bênh.
    3. 📏 *Trục Số Bước Nhảy (Number Line):* Tìm số còn thiếu trên tia số.
    4. 🧺 *Kéo Thả Phân Loại (Drag & Drop):* Kéo vật phẩm vào giỏ hoặc ô trống.
    5. 🧩 *Mảnh Ghép / Xếp Dãy (Sort / Puzzle):* Sắp xếp hình khối hoặc dãy số logic.
- **Bước 3 — Cấu Hình Dữ Liệu Toán Học & Giọng Đọc Nene:**
  - Form nhập thông số thích ứng theo dạng game đã chọn (Dynamic Form Fields).
  - Nhập lời dẫn tiếng Việt của Nene (ví dụ: *"Bé hãy đếm xem trên cây có bao nhiêu quả táo đỏ nhé!"*).
  - Nút **"Kiểm Tra Toán Học (Validate)"** $\rightarrow$ Hệ thống chạy code TypeScript kiểm chứng ngay lập tức.
- **Bước 4 — Xem Trước & Xuất Bản:**
  - Nút *"Chơi Thử Ngay"* (Mở modal Screen 16B).
  - Nút *"Lưu Bản Nháp"* (`status = 'draft'`).
  - Nút *"Duyệt & Xuất Bản"* (`status = 'published'`).

---

## 2. Màn Hình 16B: Màn Hình Review Chơi Thử Trực Tiếp (Phaser Canvas Sandbox)

### 2.1. Bố Cục Modal Nhúng Canvas (Interactive Playtest Modal)
- **Cửa sổ Modal toàn màn hình (hoặc 90% viewport):**
  - Thanh tiêu đề modal: Tên màn chơi, mã phiên bản revision, dạng game, nút thu nhỏ/đóng.
  - **Khung Canvas Phaser 4.2.1 chính:** Tỷ lệ $16:9$ cố định hoặc tự động co giãn, chạy ở 60fps thực tế.
  - **Bảng điều khiển gỡ lỗi dành cho Admin (Admin Debug Bar ở góc dưới):**
    + Chọn nhân vật test: Nút chuyển đổi nhanh giữa 3 bé (*Bé Bo*, *Bé Miu*, *Bé Dino*) để kiểm tra animation.
    + Công tắc âm thanh / giọng đọc: Bật/tắt voiceover để nghe thử câu thoại Nene.
    + Nút *"Tự động giải đúng (Auto-solve)"* để kiểm tra chuyển cảnh thắng cuộc và hiệu ứng pháo hoa.
    + Nút *"Thử trả lời sai"* để kiểm tra phản ứng lắc đầu dịu êm của Nene và nút gợi ý.
- **Giao thức EventBridge an toàn:**
  - Giao tiếp giữa React Web Shell và Phaser Canvas thông qua Typed EventBridge với `previewSessionId`.
  - Môi trường Sandbox: Mọi lượt chơi thử nghiệm diễn ra trên bộ nhớ tạm (Memory-only), tuyệt đối không ghi dữ liệu lượt làm bài vào CSDL người chơi thật.

---

## 3. Màn Hình 16C: Chỉnh Sửa Game / Xóa (`/admin/games/[gameId]/edit`)

### 3.1. Cơ Chế Versioning An Toàn
- Khi Admin mở sửa một game đã xuất bản (`published`):
  - Hệ thống tự động tạo một **Draft Revision mới** (`version = 2`), bản ghi `version = 1` cũ vẫn được giữ nguyên để phục vụ các bé đang chơi hoặc xem lại lịch sử.
  - Khi Admin bấm *"Lưu & Kích Hoạt Version Mới"*, con trỏ hoạt động mới được chuyển sang version 2.
- **Xóa mềm (Soft-delete):**
  - Nút *"Xóa Game"* đi kèm hộp thoại xác nhận. Khi xóa, hệ thống chỉ cập nhật `status = 'deleted'`, không xóa hàng trong DB để bảo toàn lịch sử bảng `game_attempts`.

---

## 4. Màn Hình 17 & 17B: Quản Lý Kho Game Bank & Cây Chương Trình (`/admin/games`, `/admin/curriculum`)

### 4.1. Bảng Kho Game CRUD Đa Chiều (Screen 17B)
- **Thanh công cụ lọc mạnh mẽ:**
  - Lọc theo 6 Vùng Đất canonical (Dropdown: Tất cả, Rừng Số Học, Làng Phép Cộng...).
  - Lọc theo Dạng mini-game (Tap Count, Balance, Number Line...).
  - Lọc theo Trạng thái (`Đã xuất bản`, `Tạm ẩn`, `Bản nháp`, `Đã xóa`).
  - Ô tìm kiếm từ khóa theo tên bài hoặc kỹ năng.
- **Bảng dữ liệu chi tiết:**
  - Cột: ID, Vùng đất, Thứ tự Level Path (nếu có), Tên bài học, Mức độ (Lá/Cành/Sao), Trạng thái, Phiên bản, Hành động.
  - **Nút Công Tắc Bật/Tắt Tạm Ẩn Tức Thì (Instant Hide Toggle):**
    + Gạt công tắc sang xám $\rightarrow$ Game chuyển sang `hidden` ngay lập tức (biến mất khỏi bản đồ bé mà không mất điểm cũ).
    + Gạt sang xanh $\rightarrow$ Xuất bản công khai trở lại.
  - Nút thao tác: *Chơi thử (16B)*, *Chỉnh sửa (16C)*, *Xóa mềm*.

### 4.2. Cây Chương Trình & Kỹ Năng SGK (Screen 17)
- Hiển thị cây phân cấp trực quan theo SGK Kết nối tri thức Lớp 1 (Chủ đề $\rightarrow$ Bài học $\rightarrow$ Màn chơi).
- Cho phép Admin xem điều kiện mở khóa (Prerequisites) giữa các bài học, ngăn chặn việc thiết lập vòng lặp phụ thuộc (circular dependency).

---

## 5. Visual Prompt Cho AI Generator (Tham Khảo Concept)

```
Modern web app interface for an educational game creator and level management platform, 1920x1080 resolution. Top section features a clean structured creation form with dropdown selectors for math topic, region selection cards with cute icons, and interactive formula builder. Central modal overlay shows an embedded 2D canvas game preview featuring a cute chibi superhero boy standing on green grass with red apples on a tree, surrounded by browser dev controls for test playing. Clean layout, warm chocolate accents #5C3D2E, golden amber buttons #FF9F1C, polished card containers, strictly professional desktop UI.
```
