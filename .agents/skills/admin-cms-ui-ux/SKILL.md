---
name: admin-cms-ui-ux
description: Master guide and best practices for modern Admin CMS & Dashboard UI/UX in Next.js App Router, Tailwind CSS, Lucide Icons, and data-dense enterprise/pedagogical design patterns. Inspired by satnaing/shadcn-admin (10k+ stars) and next-shadcn-dashboard-starter (6k+ stars).
---

# Admin CMS & Dashboard UI/UX Standard for Math for Kids

Chuyên biệt cho phân hệ quản trị sư phạm & ban biên tập SGK (`apps/web`), đảm bảo giao diện hiện đại, trực quan, tin cậy cao và chuẩn mực quốc tế dựa trên kinh nghiệm từ các repo mã nguồn mở phổ biến nhất trên GitHub (**satnaing/shadcn-admin** ~10k stars, **next-shadcn-dashboard-starter** ~6k stars).

---

## 1. Triết Lý Thiết Kế: Sư Phạm Sạch Sẽ (Warm Pedagogical Enterprise)

Khác với các dashboard SaaS lạnh lẽo màu xám đen, cổng Quản Trị Sư Phạm Toán Lớp 1 kết hợp giữa **tính nghiêm túc, chính xác của hệ thống giáo dục** và **sự ấm áp, thân thiện của giáo dục tiểu học**:

- **Bảng màu chủ đạo (Semantic Palette):**
  - **Primary & Headings:** Nâu sô-cô-la ấm `#5C3D2E` (đồng bộ nhận diện thương hiệu Math for Kids).
  - **Background Shell:** Kem nhẹ `#FDFBF7` và `#F9FAFB` (dịu mắt khi làm việc thời gian dài biên soạn đề thi).
  - **Surface / Cards:** Trắng tinh khiết `#FFFFFF` viền mỏng `#E5E7EB` với subtle drop-shadow (`shadow-sm` / `shadow`).
  - **Brand Accent:** Hổ phách rực rỡ `#FF9F1C` / Amber-500 và Xanh lá sư phạm Emerald-600 (tượng trưng cho Rừng Số Học & SGK Kết Nối Tri Thức).
  - **Status Accents:**
    - Hoàn thành / Xuất bản: Emerald (`bg-emerald-50 text-emerald-700 border-emerald-200`)
    - Chờ duyệt / Pipeline OCR: Amber (`bg-amber-50 text-amber-700 border-amber-200`)
    - Lỗi / Từ chối: Rose (`bg-rose-50 text-rose-700 border-rose-200`)
    - Lưu nháp / Chưa nạp: Slate (`bg-slate-100 text-slate-700 border-slate-200`)

---

## 2. Nền Tảng Kỹ Thuật (Tech Stack Foundation)

Hệ thống Admin CMS yêu cầu thiết lập đầy đủ 4 trụ cột cơ bản:

1. **Tailwind CSS v3/v4:**
   - Bắt buộc có `tailwind.config.ts`, `postcss.config.js`, và `postcss` + `autoprefixer` trong `devDependencies`.
   - File `globals.css` nạp đầy đủ `@tailwind base;`, `@tailwind components;`, `@tailwind utilities;`.
   - Root layout (`app/layout.tsx`) bắt buộc import `globals.css`.
2. **Iconography chuyên nghiệp:**
   - Dùng **Lucide React** (`lucide-react`) thay thế hoàn toàn cho emoji tự do.
   - Các icon chuẩn: `LayoutDashboard`, `Gamepad2`, `GitFork`, `FileSpreadsheet`, `Mail`, `Users`, `CheckCircle2`, `Clock`, `AlertTriangle`, `UploadCloud`, `Search`, `SlidersHorizontal`, `RefreshCw`.
3. **Data-Fetching & Mutation Feedback:**
   - Tận dụng `@tanstack/react-query` v5 (`useAdminQuery`, `useAdminMutation`) đã cấu hình.
   - Có Skeleton placeholder khi đang tải dữ liệu (`animate-pulse`).
   - Có Empty State tinh tế khi danh sách rỗng (hình minh họa + lời kêu gọi hành động rõ ràng).
   - Có Toast thông báo khi cập nhật dữ liệu thành công hoặc gặp lỗi.

---

## 3. Kiến Trúc Bố Cục (Layout Architecture)

Cấu trúc chuẩn của Admin Shell (`apps/web/src/app/(admin)/layout.tsx`):

```
+-------------------------------------------------------------------------+
| [🌲 Logo + Tên Cổng]      [Breadcrumb]       [Quick Search] [User / DB] | <- Header (Sticky)
+-------------------+-----------------------------------------------------+
| 📊 Tổng Quan      |                                                     |
| 🎮 Kho Game       |  [Page Title + Badges]           [Action Buttons]  |
| 🌲 Cây Kỹ Năng    | --------------------------------------------------- |
| 📁 Pipeline OCR   |  [KPI Metric Cards Grid (1x4 hoặc 1x3)]             |
| 📮 Đề Thi         | --------------------------------------------------- |
| 👥 Học Viên       |  [Filter Bar: Search, Select Status, Date Range]   |
|                   |  [Data Table / Cards Grid with Pagination]          |
|                   |                                                     |
| [User Card Bottom]|                                                     |
+-------------------+-----------------------------------------------------+
```

- **Sidebar Cố Định:**
  - Chiều rộng `260px` trên Desktop, thu gọn hoặc có drawer mở trên Tablet/Mobile.
  - Active Link có indicator vạch màu bên trái hoặc nền highlight bo góc (`rounded-lg bg-amber-50 text-amber-950 font-semibold`).
  - Phân nhóm menu rõ ràng (Tổng quan, Nội dung sư phạm, Dữ liệu học viên, Cấu hình).
- **Header Thanh Lịch:**
  - Hiển thị đường dẫn Breadcrumb động theo route hiện tại.
  - Trạng thái kết nối Database Postgres & API Health dạng Badge tròn nhấp nháy xanh.
  - Profile menu với Avatar hiển thị chữ cái đầu, vai trò (`Admin / Editor`) và nút Đăng xuất / Quay lại.

---

## 4. Thư Viện Thành Phần UI Chuẩn Mực (Component Guidelines)

### A. Metric Stat Card (KPI Card)
- **Cấu trúc:** Icon trong nền tròn nhạt bo tròn + Tiêu đề nhỏ (uppercase/slate-500) + Con số lớn ấn tượng (`text-2xl font-bold text-stone-900`) + Chỉ số phụ / xu hướng (ví dụ: `+12% so với tuần trước` hoặc `10/10 đã xuất bản`).
- **Hover Effect:** Hiệu ứng nâng nhẹ `transition-all hover:shadow-md hover:border-amber-300`.

### B. Bảng Dữ Liệu Chuyên Nghiệp (Data Table)
- **Header:** Nền `bg-stone-50/80`, chữ `text-xs font-semibold uppercase text-stone-500`, padding cân đối `px-4 py-3`.
- **Row:** `hover:bg-amber-50/40 transition-colors`, đường phân cách `border-b border-stone-100`.
- **Badges:** Bo tròn mềm `rounded-full px-2.5 py-0.5 text-xs font-medium border`.
- **Action Buttons:** Nút thao tác nhỏ gọn (Xem, Sửa, Phân bổ, Xuất bản) với icon rõ ràng và tooltip giải thích.

### C. Bộ Lọc & Tìm Kiếm (Filter & Search Toolbar)
- Ô input tìm kiếm tích hợp icon kính lúp bên trong (`pl-9 text-sm`).
- Dropdown chọn Trạng thái (Tất cả, Đã duyệt, Đang xử lý, Nháp).
- Nút "Làm Mới Dữ Liệu" gọi trực tiếp `query.refetch()` với icon xoay khi đang fetch.

### D. Pipeline / Stepper trực quan (Cho Quản lý Đề Thi & OCR)
- Hiển thị tiến trình rõ ràng 4 giai đoạn: `Tải Lên -> Đang OCR -> Chờ Kiểm Định -> Đã Đóng Gói Vào Game`.
- Thẻ công việc dạng Kanban hoặc Timeline trực quan.

---

## 5. Quy Tắc Tránh Lỗi Phổ Biến (Anti-patterns to Avoid)

1. **Tuyệt đối không dùng inline style chắp vá:** Mọi styling phải thông qua các class tiện ích của Tailwind CSS hoặc CSS variables nhất quán.
2. **Không dùng emoji làm icon chính:** Emoji trông thiếu chuyên nghiệp và render khác nhau giữa iOS/Android/Windows/macOS. Sử dụng `lucide-react` để icon sắc nét, đồng bộ kích thước `h-4 w-4` hoặc `h-5 w-5`.
3. **Không để màn hình vỡ layout khi co dãn:** Áp dụng responsive grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` cho các khối cards, bọc `overflow-x-auto` cho các bảng biểu dữ liệu.
4. **Không để giao diện im lìm khi đang submit dữ liệu:** Mọi nút bấm thực thi (Upload, Publish, Seed DB) phải có trạng thái loading spinner (`animate-spin`) và disable click trùng lặp.
