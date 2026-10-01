# Mockup Brief & Prompt Sidecar — Admin Document Ingestion Pipeline

> **Màn hình liên quan:** Screen `15A` (Upload R2), `15B` (Tiến trình AI), `15C` (Rà soát OCR Split-View), `16A` (Danh sách game tạo từ đề), `16D` (Duyệt xuất bản & Xóa R2), `20A` (Trạng thái lỗi tệp).
> **Phân hệ:** Web Application (`apps/web` — Next.js 14 App Router + Tailwind CSS).

---

## 1. Màn Hình 15A & 20A: Nạp Tài Liệu Trường Học & Bắt Lỗi Tệp (`/admin/documents/upload`)

### 1.1. Bố Cục Vùng Kéo Thả (Dropzone Area)
- **Vùng tải file:** Khung chữ nhật bo góc với viền nét đứt màu xám ấm, có icon đám mây tải lên và dòng chữ:
  *"Kéo và thả file đề thi hoặc click để chọn từ máy tính"*.
  - Định dạng hỗ trợ: `PDF`, `DOCX`, `PNG`, `JPG`.
  - Dung lượng tối đa: `15MB`. Giới hạn trang đề xuất: tối đa 10 trang/tài liệu.
- **Tùy chọn thiết lập ngữ cảnh ban đầu (Context Pre-selection):**
  - Khối lớp: Mặc định cố định `Lớp 1` (khóa không cho chọn lớp khác trong Phase 2).
  - Tên bộ đề thi / tài liệu gợi nhớ: Ví dụ *"Đề Khảo Sát Toán Lớp 1 — TH Chu Văn An"*.
  - Tùy chọn nguồn: *"Trường học"*, *"Phiếu bài tập tuần"*, *"Đề kiểm tra định kỳ"*.
- **Tiến trình upload trực tiếp:**
  - Client gọi API nhận Presigned URL $\rightarrow$ Tải trực tiếp lên Cloudflare R2 private bucket $\rightarrow$ Server kiểm tra hash và magic bytes thực tế.
- **Trạng thái lỗi Screen 20A:**
  - Hiển thị banner đỏ cảnh báo chi tiết:
    + ❌ *"Tệp có mật khẩu bảo vệ (Password-protected). Vui lòng bỏ mật khẩu trước khi tải lên"*.
    + ❌ *"Tệp hỏng hoặc sai định dạng magic bytes (File corruption detected)"*.
    + ❌ *"Ảnh scan quá mờ (DPI < 150 hoặc độ tương phản quá thấp). Vui lòng chụp lại rõ nét hơn để AI đọc chính xác"*.
    + ❌ *"Tệp vượt quá 15MB. Vui lòng nén nhỏ hoặc tách trang"*.

---

## 2. Màn Hình 15B: Tiến Trình AI Bóc Tách OCR Ngầm (`/admin/documents/[jobId]/processing`)

### 2.1. Bố Cục Trạng Thái Xử Lý (Job Stepper & Live Log)
- **Thanh tiến trình 4 giai đoạn:**
  1. 📄 *Render trang & kiểm tra bố cục:* Worker Node render PDF/ảnh thành từng trang độ phân giải cao.
  2. 🤖 *Gemini Vision OCR trích xuất:* Trích xuất văn bản tiếng Việt, công thức, số học, cắt tọa độ bounding box.
  3. 🧩 *Phân loại dạng mini-game:* Phân vào 5 dạng SGK Kết nối tri thức Lớp 1.
  4. ⚙️ *Kiểm tra toán học độc lập (Validation Engine):* Code TypeScript chạy kiểm chứng logic phép tính.
- **Hiển thị tiến độ real-time:**
  - Phần trăm hoàn thành (ví dụ: *Đã xử lý 4/5 trang — 80%*).
  - Nút *"Hủy bỏ tác vụ"* (nếu Admin muốn dừng job giữa chừng).

---

## 3. Màn Hình 15C: Rà Soát OCR Split-View (Giao Diện Đối Chiếu Song Song)

### 3.1. Bố Cục Đối Chiếu Song Song (Split-Screen Interface)
- **Cột Trái (50% bề ngang) — Ảnh Crop Câu Hỏi Gốc (Source Document Crop):**
  - Khung xem ảnh sắc nét trích xuất từ tài liệu đề thi gốc tại đúng tọa độ bounding box.
  - Công cụ thu phóng (Zoom in/out), xoay ảnh, xem toàn trang gốc để đối chiếu khi cần.
  - Tag hiển thị số trang: *"Trang 2 / Câu 4"*.
- **Cột Phải (50% bề ngang) — Dữ Liệu Số Hóa & Form Chỉnh Sửa:**
  - **Điểm tin cậy AI (Confidence Score):** Hiển thị thanh đo (ví dụ: *95% - Rất cao* hoặc *72% - Cần rà soát kỹ*).
  - **Dạng Game Đề Xuất (Suggested Mechanic):** Dropdown (Kéo thả, Cán cân, Đếm số, Trục số...).
  - **Đề bài & Lời dẫn tiếng Việt:** Ô nhập text có thể sửa trực tiếp.
  - **Số liệu & Đáp án:**
    + Ô nhập số hạng $a, b$, phép tính, đáp án đúng.
    + 3 đáp án gây nhiễu (distractors).
  - **Kết quả Kiểm tra Toán học (Deterministic Validation Indicator):**
    - 🟢 *Đạt 100%:* "Phép tính 3 + 4 = 7 hợp lệ, nằm trong phạm vi 10, nghiệm duy nhất".
    - 🔴 *Lỗi logic:* "Đáp án không khớp với phép tính đề bài. Vui lòng kiểm tra lại".
- **Hành động cho từng câu (Per-question Disposition):**
  - Nút 🟢 **"Chấp Thuận (Approve)"** $\rightarrow$ Đưa vào danh sách sẵn sàng xuất bản.
  - Nút 🟡 **"Lưu Tạm Ẩn (Approve as Hidden)"** $\rightarrow$ Duyệt nhưng tạm ẩn trên bản đồ.
  - Nút 🔴 **"Loại Bỏ (Discard)"** $\rightarrow$ Bỏ qua câu hỏi này nếu đề quá mờ hoặc không thể game hóa.

---

## 4. Màn Hình 16A & 16D: Danh Sách Game Tạo Từ Đề & Hộp Thoại Chốt Duyệt (Finalize & Purge)

### 4.1. Bảng Tổng Hợp $N$ Câu Hỏi (Screen 16A)
- Danh sách thẻ thu gọn của tất cả câu hỏi được bóc tách từ tài liệu.
- Hiển thị tóm tắt: Câu số, Dạng game, Đáp án, Mức độ nhận thức (1: Lá, 2: Cành, 3: Sao), Trạng thái duyệt.
- Nút bấm nhanh mở Canvas chơi thử (Screen 16B).

### 4.2. Hộp Thoại Chốt Duyệt Toàn Bộ & Xóa Vĩnh Viễn Tệp R2 (Screen 16D)
- **Điều kiện kích hoạt:** Nút *"CHỐT DUYỆT TÀI LIỆU & XUẤT BẢN"* chỉ sáng lên khi **TẤT CẢ các câu hỏi đã được Admin xử lý** (không còn câu nào ở trạng thái pending).
- **Hộp thoại cảnh báo bảo mật quyền riêng tư học đường:**
  - Tiêu đề: *"Xác Nhận Xuất Bản & Xóa Sạch Tệp Nguồn"*
  - Nội dung: *"Hệ thống sẽ lưu $N$ bài học vào Cơ sở dữ liệu và **LẬP TỨC XÓA VĨNH VIỄN** tệp tài liệu gốc cùng toàn bộ ảnh trang/crop trên Cloudflare R2 để bảo mật dữ liệu học sinh."*
  - Nút xác nhận: *"Xác Nhận & Xóa Nguồn Ngay"* (Màu xanh đậm).
  - Hiển thị trạng thái xóa: `Đang xóa R2...` $\rightarrow$ `Đã xóa vĩnh viễn (Purged) kèm mã ACK`.

---

## 5. Visual Prompt Cho AI Generator (Tham Khảo Concept)

```
Split-screen desktop UI for OCR review in an educational web application, 1920x1080 resolution. Left half displays a high-resolution zoomed document crop of a primary school Vietnamese math exam question showing illustrations of apples and numbers. Right half shows an editable structured web form with digitized question text, math formula inputs, cognitive difficulty badges (Leaf, Branch, Star), validation status badge showing green checkmark '100% Deterministic Validated', and action buttons (Approve, Hide, Discard). Modern Tailwind CSS style, crisp typography, clean cards, slate and amber accents, highly functional edtech admin workflow.
```
