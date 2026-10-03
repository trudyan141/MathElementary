# Phase 2 — Mockup Log & Design Manifest

> **Căn cứ hệ thống:** [screen-inventory.md](../screen-inventory.md), [01-screen-mockups.md](../01-screen-mockups.md), [implementation-plan.md](../implementation-plan.md), `docs/FULL_SCREEN_FLOW.md`.
> **Quy tắc cốt lõi:** Mockup chỉ là tài liệu tham khảo layout, hierarchy, responsive, visual affordance và UX flow. Không bao giờ trích xuất pixel/crop ảnh mockup thành runtime assets. Giao diện Web Admin CMS sử dụng Tailwind CSS + web controls tiêu chuẩn; giao diện Game Client và Review Canvas sử dụng 100% Canvas 2D Phaser Chibi Storybook viền nâu `#5C3D2E`.

---

## 1. Danh Mục Màn Hình & Prompt Sidecars (Phase 2)

| Screen ID | Nhóm / Tên Màn Hình | Vai Trò & Phân Hệ | File Đặc Tả / Sidecar | Trạng Thái Thiết Kế |
|---|---|---|---|---|
| **13** | Đăng nhập Quản trị & 2FA | Admin Web (`apps/web`) | [admin_auth_and_dashboard.prompt.md](admin_auth_and_dashboard.prompt.md) | Chốt đặc tả layout; MFA step-up & audit log |
| **14** | Dashboard & AI Job Queue | Admin Web (`apps/web`) | [admin_auth_and_dashboard.prompt.md](admin_auth_and_dashboard.prompt.md) | Chốt đặc tả bảng điều khiển, job progress, cleanup alerts |
| **15A** | Upload Tài Liệu R2 | Admin Web (`apps/web`) | [admin_document_pipeline.prompt.md](admin_document_pipeline.prompt.md) | Chốt đặc tả kéo thả PDF/DOCX/Ảnh, kiểm tra magic bytes |
| **15B** | Tiến trình AI OCR & Bóc tách | Admin Web (`apps/web`) | [admin_document_pipeline.prompt.md](admin_document_pipeline.prompt.md) | Chốt tiến trình ngầm, render trang, bounding box |
| **15C** | Rà Soát OCR Split-View | Admin Web (`apps/web`) | [admin_document_pipeline.prompt.md](admin_document_pipeline.prompt.md) | Chốt giao diện đối chiếu: ảnh crop gốc vs form số hóa & validation |
| **16A** | Danh Sách Game Tạo Từ Đề | Admin Web (`apps/web`) | [admin_document_pipeline.prompt.md](admin_document_pipeline.prompt.md) | Bảng $N$ câu hỏi độc lập, trạng thái từng câu, per-question disposition |
| **16B** | Review Chơi Thử Canvas | Admin Web + Canvas | [admin_game_builder_and_bank.prompt.md](admin_game_builder_and_bank.prompt.md) | Nhúng Canvas Phaser 4.2.1 thật với EventBridge 2 chiều, memory-only |
| **16C** | Chỉnh Sửa Game / Xóa | Admin Web (`apps/web`) | [admin_game_builder_and_bank.prompt.md](admin_game_builder_and_bank.prompt.md) | Form chỉnh sửa tham số, re-validate TypeScript, lưu revision nháp |
| **16D** | Duyệt & Xóa Vĩnh Viễn R2 | Admin Web Action | [admin_document_pipeline.prompt.md](admin_document_pipeline.prompt.md) | Hộp thoại chốt toàn bộ tài liệu $\rightarrow$ commit DB $\rightarrow$ purge R2 |
| **16E** | Tạo Game Thủ Công (Builder) | Admin Web (`apps/web`) | [admin_game_builder_and_bank.prompt.md](admin_game_builder_and_bank.prompt.md) | Form tạo câu hỏi theo 5 mechanic SGK Lớp 1 gắn vào 6 vùng |
| **17** | Cây Chương Trình & Kỹ Năng | Admin Web (`apps/web`) | [admin_game_builder_and_bank.prompt.md](admin_game_builder_and_bank.prompt.md) | Ma trận bài học SGK Kết nối tri thức Lớp 1, quan hệ prerequisite |
| **17B** | Quản Lý CRUD Kho Game Bank | Admin Web (`apps/web`) | [admin_game_builder_and_bank.prompt.md](admin_game_builder_and_bank.prompt.md) | Bảng kho game: Lọc 6 vùng, mechanic, bật/tắt Tạm Ẩn, soft-delete |
| **ADM-18** | Quản Lý Người Học & Hồ Sơ | Admin Web (`apps/web`) | [admin_learners_and_exams.prompt.md](admin_learners_and_exams.prompt.md) | Tra cứu tài khoản cha mẹ, 3 profiles bé, lịch sử làm bài, bảo vệ PII |
| **ADM-19** | Quản Lý & Phát Đề Thi | Admin Web (`apps/web`) | [admin_learners_and_exams.prompt.md](admin_learners_and_exams.prompt.md) | Soạn bộ đề thi N câu, phát đề Broadcast All hoặc Chọn lọc từng bé |
| **20A** | Trạng Thái Lỗi Tệp & OCR | Admin Web Error | [admin_document_pipeline.prompt.md](admin_document_pipeline.prompt.md) | Cảnh báo tệp hỏng, mã hóa, scan quá mờ kèm hướng dẫn tải lại |
| **05/exam**| Hòm Thư — Tab Đề Thi | Game Client (`apps/game`)| [client_exam_quest_experience.prompt.md](client_exam_quest_experience.prompt.md) | Phân loại Thư Đề Thi (cuộn giấy dấu triện đỏ), trạng thái & nút làm lại |
| **05A** | Trang Exam Level Path | Game Client (`apps/game`)| [client_exam_quest_experience.prompt.md](client_exam_quest_experience.prompt.md) | Trang Level Path chuyên biệt: con đường $N$ node câu hỏi, bé chạm làm từng câu, cổng vinh danh |

---

## 2. Các Nguyên Tắc Phân Định Giao Diện Web vs Game Client

1. **Phân hệ Web Admin CMS (`apps/web`):**
   - Thiết kế web ứng dụng tiêu chuẩn theo phong cách quản trị hiện đại, thanh thoát, thân thiện với biên tập viên giáo dục.
   - Bảng màu: Nền trắng `#FFFFFF`, viền xám ấm `#E5E7EB`, điểm nhấn cam gạch `#FF9F1C` và nâu gỗ `#5C3D2E` để đồng bộ nhận diện thương hiệu.
   - Sử dụng font chữ tiêu chuẩn web (Inter/Nunito/Roboto), biểu tượng SVG sắc nét (Lucide Icons), không lạm dụng hình game chibi vào các bảng số liệu hay form nhập liệu.
2. **Phân hệ Game Client (`apps/game`) & Khung Review Canvas (`16B`):**
   - 100% Canvas 2D Phaser 4.2.1 pinned, tuân thủ `chibi-art-director` và `phaser-game-juice`.
   - Nét vẽ tay viền nâu sô-cô-la `#5C3D2E`, zero-text UI cho bé, hitbox $\ge 64\text{px} \times 88\text{px}$, hiệu ứng Squash & Stretch.
   - Nhân vật xuất hiện bắt buộc là đúng nhân vật Chibi bé đã chọn (`chosenAvatarId`: Bé Bo, Bé Miu, Bé Dino).
   - Nút đóng an toàn chuẩn toàn cầu: `safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)))`, `safeY = 110`.

| **03Q** | **MG-05 — Tìm hình quanh mình** | Admin 16E/16C/15C + Canvas 16B | [03Q-count-life-shapes.prompt.md](03Q-count-life-shapes.prompt.md) | Implemented-awaiting-Founder-QA; đếm vật đời sống theo hình và preview cùng runtime |
| **03R** | **MG-06 — Nối nhóm với số** | Admin 16E/16C/15C + Canvas 16B | [03R-match-groups.prompt.md](03R-match-groups.prompt.md) | Implemented-awaiting-Founder-QA; chạm nhóm rồi thẻ số để nối, cùng payload/runtime |
| **03S** | **MG-07 — Nối tổng bằng hình** | Admin 16E/16C/15C + Canvas 16B | [03S-picture-sums.prompt.md](03S-picture-sums.prompt.md) | Implemented-awaiting-Founder-QA; đếm hai cụm, chạm thẻ tổng để nối |
