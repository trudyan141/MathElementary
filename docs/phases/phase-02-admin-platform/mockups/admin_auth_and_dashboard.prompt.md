# Mockup Brief & Prompt Sidecar — Admin Auth & Dashboard

> **Màn hình liên quan:** Screen `13` (Đăng nhập Quản trị & 2FA), Screen `14` (Bảng điều khiển & Hàng đợi Job AI).
> **Phân hệ:** Web Application (`apps/web` — Next.js 14 App Router + Tailwind CSS).

---

## 1. Màn Hình 13: Đăng Nhập Quản Trị Viên & Xác Thực 2FA (`/admin/login`)

### 1.1. Bố Cục & Trải Nghiệm (Layout & UX)
- **Căn giữa khung nhìn:** Card đăng nhập đặt chính giữa màn hình trên nền họa tiết chấm nhẹ hoặc màu be sáng nhạt (`#FDFBF7`), tạo cảm giác tin cậy và chuyên nghiệp.
- **Tiêu đề & Thương hiệu:**
  - Logo Rừng Số Học & biểu tượng chìa khóa bảo mật.
  - Tiêu đề: *"Cổng Quản Trị Hệ Thống Toán Tiểu Học — Lớp 1"*.
  - Dòng phụ: *"Dành riêng cho Ban Biên Tập & Quản Trị Viên Sư Phạm"*.
- **Form Đăng nhập:**
  - Trường Email quản trị viên & Mật khẩu chuẩn Better Auth.
  - Nút Đăng nhập màu cam đất `#FF9F1C` viền nâu `#5C3D2E` đậm chất nhận diện thương hiệu.
  - **Bước Xác thực hai yếu tố (MFA Step-Up):** Khi nhập đúng mật khẩu, hệ thống chuyển sang nhập mã TOTP 6 số (Google Authenticator / Authy) hoặc mã khôi phục dự phòng.
- **Xử lý trạng thái lỗi:**
  - Cảnh báo đăng nhập sai: *"Email hoặc mật khẩu không chính xác"*.
  - Cảnh báo quyền hạn: *"Tài khoản của bạn không có quyền Quản trị viên (Admin Role Required)"*.
  - Cảnh báo khóa tạm thời: *"Đăng nhập sai quá 5 lần. Vui lòng thử lại sau 15 phút"*.
- **Bảo mật:** Ghi nhận toàn bộ phiên đăng nhập vào bảng `admin_audit_logs` (IP, User Agent, Timestamp, Kết quả).

---

## 2. Màn Hình 14: Bảng Điều Khiển & Hàng Đợi Job AI (`/admin/dashboard`)

### 2.1. Bố Cục Tổng Thể (Admin Shell Layout)
- **Thanh bên điều hướng (Sidebar bên trái):**
  - Brand header: Biểu tượng sóc Nene nhỏ xinh & dòng chữ *"Toán Tiểu Học CMS"*.
  - Menu Items:
    + 📊 **Tổng Quan** (`/admin/dashboard` — Active).
    + 📁 **Nạp Đề Thi (AI OCR)** (`/admin/documents/upload`).
    + ➕ **Tạo Game Thủ Công** (`/admin/games/new`).
    + 🎮 **Kho Game Lớp 1** (`/admin/games`).
    + 📚 **Cây Kỹ Năng SGK** (`/admin/curriculum`).
    + 👥 **Quản Lý Người Học** (`/admin/users`).
    + 📮 **Quản Lý Đề Thi (Exam)** (`/admin/exams`).
  - Footer sidebar: Tên tài khoản Admin đang đăng nhập, nút Đăng xuất.
- **Thanh trạng thái trên cùng (Topbar):**
  - Breadcrumbs chỉ đường.
  - Chuông thông báo tác vụ nền (Background Worker Status).
  - Trạng thái kết nối CSDL Neon Postgres (Chấm xanh: Sẵn sàng).

### 2.2. Khu Vực Nội Dung Chính (Dashboard Content)
- **Hàng 4 Thẻ Chỉ Số Tổng Quan (Stat Cards):**
  1. 📘 **Tổng số Game đã xuất bản:** *10/10 màn Rừng Số Học* (kèm tag: *Phase 1 Seeded*).
  2. 📝 **Đề thi trường học đã nạp:** Số lượng tài liệu đã bóc tách thành công.
  3. ⏳ **Hàng đợi Job OCR đang chạy:** Số lượng tác vụ đang xử lý ngầm trong worker.
  4. ⚠️ **Game đang chờ duyệt (Pending Review):** Số câu hỏi bóc tách cần Admin rà soát.
- **Bảng Tiến Trình Job Xử Lý AI (AI Ingestion Jobs Queue):**
  - Cột: Mã Job, Tên tệp gốc, Số trang, Tiến độ (0% $\rightarrow$ 100%), Trạng thái (`Đang xử lý`, `Cần rà soát`, `Lỗi scan`, `Hoàn thành`), Thời gian tạo, Hành động.
  - Nút bấm nhanh: *"Vào Rà Soát"* (đưa sang Screen 15C).
- **Khu Vực Cảnh Báo Dọn Dẹp (Cleanup Outbox Alert):**
  - Hiển thị thông báo trạng thái xóa vĩnh viễn tệp nguồn Cloudflare R2 sau khi chốt duyệt bài (bảo đảm tuân thủ quyền riêng tư học đường).

---

## 3. Visual Prompt Cho AI Generator (Tham Khảo Concept)

```
Modern clean web application admin dashboard for an educational math platform, desktop viewport 1920x1080. Left navigation sidebar in warm slate with subtle forest green and amber accents. Top status bar showing system health and user profile. Main area has four metric cards at the top displaying game counts, pending reviews, active OCR ingestion jobs, and exam dispatches. Below is an active data table showing asynchronous OCR processing queues with progress bars, status tags in soft green, amber and red, and action buttons. Clean typography with Inter font, generous whitespace, subtle 1px border cards, Tailwind-inspired aesthetic, strictly professional web UI, no childish clutter on the admin dashboard.
```
