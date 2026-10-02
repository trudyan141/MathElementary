# Phase 2 — Asset & Resource Matrix

> **Căn cứ hệ thống:** [02-assets.md](02-assets.md), [screen-inventory.md](screen-inventory.md), [mockups/README.md](mockups/README.md), `docs/art-bible.md`, `docs/phases/shared-asset-screen-workflow.md`.
> **Quy tắc phân định:** 
> 1. Web Admin CMS sử dụng CSS/Tailwind + SVG icons chuẩn (ghi nhận: *No new raster art needed*).
> 2. Document previews/crops là dữ liệu tạm thời phục vụ rà soát, không phải runtime game art.
> 3. Game Client & Review Canvas tuân thủ 100% Canvas 2D Phaser Chibi Storybook viền nâu sô-cô-la `#5C3D2E`. Tái sử dụng tối đa kho asset canonical Phase 1.

---

## 1. Ma Trận Tài Nguyên Web Admin CMS (`apps/web`)

| Phân hệ / Màn hình | Thành phần giao diện | Loại tài nguyên | Phân loại & Quyết định | Ghi chú & Nguồn gốc |
|---|---|---|---|---|
| **13 Đăng nhập & 2FA** | Khung đăng nhập, form email/mật khẩu, ô nhập OTP | CSS + Web Controls | `no-new-raster-art` | Sử dụng Tailwind CSS, font Inter/Nunito, bảo mật Better Auth |
| **14 Dashboard & Queue** | Stat cards, bảng hàng đợi job OCR, thanh tiến độ | CSS + Lucide Icons | `no-new-raster-art` | Biểu tượng SVG Lucide: `FileText`, `CheckCircle`, `Clock`, `AlertTriangle` |
| **15A Upload Tài Liệu** | Vùng kéo thả dropzone, file badge, dung lượng | CSS + Web Controls | `no-new-raster-art` | Tailwind dashed border, icon `UploadCloud` |
| **15B Tiến Trình AI** | Stepper 4 bước, live log stream, status pill | CSS + Web Controls | `no-new-raster-art` | Progress bar Tailwind, icon xoay `Loader2` |
| **15C Rà Soát Split-View** | Khung xem crop ảnh gốc, form số hóa, validation tag | Dynamic Crop + Form | `temporary-processing-data` | Ảnh crop gốc render động từ PDF/ảnh R2, tự động hủy sau khi Finalize |
| **16A Danh Sách Game** | Bảng danh sách câu hỏi, badge mức độ 1/2/3 | Web Table + Badges | `no-new-raster-art` | Badge CSS màu dịu: Xanh lá (Mức 1), Xanh ngọc (Mức 2), Vàng hổ phách (Mức 3) |
| **16C Sửa Thông Số** | Form cấu hình số liệu, toán tử, distractors | Form Inputs | `no-new-raster-art` | Form chuẩn TypeScript validation indicator |
| **16D Finalize & Purge** | Hộp thoại cảnh báo bảo mật, nút xóa vĩnh viễn R2 | Dialog Component | `no-new-raster-art` | Modal xác nhận, thông báo trạng thái `purged` |
| **16E Manual Builder** | Wizard 4 bước, thẻ chọn mini-game | Card Grid + SVG | `no-new-raster-art` | 5 thẻ chọn dạng game với biểu tượng minh họa web |
| **17 Cây Kỹ Năng SGK** | Cây phân cấp chủ đề, ma trận bài học | Tree View Component | `no-new-raster-art` | Tailwind hierarchical tree, biểu tượng nhánh thư mục |
| **17B Game Bank CRUD** | Bộ lọc 6 vùng, thanh tìm kiếm, công tắc Tạm Ẩn | Data Table + Toggle | `no-new-raster-art` | Toggle switch bật/tắt `hidden` tức thì |
| **ADM-18 Quản Lý Users**| Danh sách gia đình, 3 profiles con, lịch sử làm bài | Data Table + Drawer | `no-new-raster-art` | Hiển thị thumbnail avatar tròn bằng texture Chibi đã có từ Phase 1 |
| **ADM-19 Quản Lý Đề Thi**| Soạn bộ đề thi N câu, modal phát đề, bảng kết quả | Form + Dispatch Modal | `no-new-raster-art` | Checkbox chọn học sinh, thẻ sắp xếp thứ tự câu |
| **20A Lỗi Tệp & OCR** | Banner cảnh báo lỗi file mờ, sai định dạng | Alert Banners | `no-new-raster-art` | Callout alerts chuẩn Tailwind (`bg-red-50`, `border-red-200`) |

---

## 2. Ma Trận Asset Game Client & Review Canvas (`apps/game` & Screen `16B`)

| Thành phần Game Art | Canonical Asset ID | Đường dẫn tệp runtime | Quyết định xử lý | Vai trò & Người tiêu thụ |
|---|---|---|---|---|
| **3 Nhân vật Chibi MVP** | `chibi_bo_superman`<br/>`chibi_miu_cat`<br/>`chibi_dino` | `public/assets/shared/avatars/` | `REUSE CANONICAL` | Xuất hiện trên Exam Level Path (`05A`), gameplay và Review Canvas (`16B`). |
| **Bạn đồng hành Nene** | `chibi_nene_idle`<br/>`chibi_nene_cheer`<br/>`chibi_nene_think` | `public/assets/shared/actors/nene/` | `REUSE CANONICAL` | Đồng hành, phát giọng đọc hướng dẫn và động viên trên mọi màn chơi. |
| **Nút đóng an toàn chuẩn** | `close_button` | `public/assets/shared/props/ui/close-button.png` | `REUSE CANONICAL` | Đặt góc trên bên trái an toàn (`safeX=90-220`, `safeY=110`, $76 \times 76\text{px}$). |
| **Thẻ & Node Level Path** | `path_node_circle`<br/>`path_node_active`<br/>`path_node_locked` | `public/assets/phase1/props/ui/` | `REUSE CANONICAL` | Các node tròn đính số $1..N$ trên con đường Exam Level Path. |
| **Biểu tượng Phần thưởng** | `icon_star`<br/>`icon_acorn`<br/>`icon_leaf` | `public/assets/shared/tokens/` | `REUSE CANONICAL` | Điểm số, sao vàng, quả sồi và 3 mức độ nhận thức dịu êm. |
| **Hiệu ứng Pháo hoa FX** | `chibi_star_sparkle`<br/>`fx_confetti_burst` | `public/assets/shared/fx/` | `REUSE CANONICAL` | Bùng nổ khen thưởng khi hoàn thành đề thi và chạm vạch đích. |
| **Thư Đề Thi (Cuộn giấy)** | `exam_quest_scroll` | `public/assets/shared/props/ui/exam-quest-scroll.png` | `NEW ART GAP` | Biểu tượng cuộn giấy cổ có dấu triện sáp đỏ trên thẻ Hòm Thư (`05`). |
| **Cảnh quan Exam Path** | `bg_exam_level_path` | `public/assets/phase-02/backgrounds/exam-path-v1.png` | `GENERATED — Founder QA pending` | Thung lũng thử thách hoàng hôn/cầu treo theo yêu cầu Founder 02/10; 05A dùng nền viewport và path cuộn, reuse node/lock/star canonical. |
| **Cổng Vinh Danh Đích** | `exam_graduation_arch`| `public/assets/phase-02/props/graduation-arch.png` | `NEW ART GAP` | Cổng đích cuối con đường Exam Path để trao thưởng và kết thúc đề. |
| **Huy hiệu Đề Thi** | `badge_exam_master` | `public/assets/shared/tokens/badge-exam-master.png` | `NEW ART GAP` | Huy hiệu thưởng dành riêng cho các đề thi trường học đặc biệt. |

---

## 3. Quy Chuẩn Kỹ Thuật Asset Mới (Asset Gap Standards)

1. **Phong cách:** 100% Chibi Storybook viền nâu sô-cô-la `#5C3D2E` (3–4px nét vẽ tay ấm áp).
2. **Kênh màu & Trong suốt:** WebP / PNG-32 có kênh Alpha trong suốt, sạch viền 100% (Zero White Halo).
3. **Kích thước Native:**
   - `exam_quest_scroll`: $128 \times 128\text{px}$ (hiển thị $64 \times 64\text{px}$).
   - `exam_graduation_arch`: $480 \times 420\text{px}$ (đặt tại điểm cuối đường path).
   - `bg_exam_level_path`: $1920 \times 1080\text{px}$ (tỷ lệ $16:9$, chia 2 lớp Parallax mỏng nhẹ).
   - `badge_exam_master`: $120 \times 120\text{px}$ (token huy hiệu thưởng).
4. **Quy tắc lặp per-view:** Chỉ sinh các asset gap này khi bắt đầu bước vào triển khai client view tương ứng ở Gói 2.4, không sinh trước toàn bộ để tránh lãng phí.
