# Antigravity Workspace Rules — Math for Kids

> **Căn cứ hệ thống:** Đọc chi tiết tại [router/AGENTS.md](router/AGENTS.md) và [docs/skills-lock.md](docs/skills-lock.md).

## Quy Tắc Cốt Lõi Dự Án
1. **Phân hệ Client của Bé & Cha Mẹ (`apps/game`):** 100% Canvas 2D Phaser 4.2.1 pinned, tuân thủ `chibi-art-director` và `phaser-game-juice`.
   - 100% Game Sprites vẽ tay viền nâu sô-cô-la `#5C3D2E`, cấm icon HTML/SVG web.
   - Zero-Text UI, giọng đọc tiếng Việt 3s, Hitbox $\ge 64\text{px} \times 88\text{px}$, Squash & Stretch.
2. **Phân hệ Backend API & Quản trị Admin (`apps/web`):**
   - **Từ Phase 1:** Cung cấp Backend API & Authentication thông qua Next.js Route Handlers (`/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts`) tích hợp Better Auth với Google OAuth và cơ sở dữ liệu Neon Postgres cho Game Client.
   - **Phase 2:** Mở rộng giao diện Web App hiện đại (Admin CMS) cho ban quản trị nạp đề thi, OCR và quản lý kho game.
3. **Phân kỳ Phase 1 (MVP):** 100% game tạo sẵn (10 màn Rừng Số Học), đánh giá 3 Mức độ nhẹ nhàng (*Chiếc lá*, *Cành cây*, *Ngôi sao*), nút **"LÀM LẠI CÂU SAI"**. Bé và phụ huynh không sửa game. Không nạp file/OCR ở Phase 1.
4. **Nguồn SGK:** Duy nhất bộ SGK "Kết nối tri thức với cuộc sống" theo Quyết định 3588/QĐ-BGDĐT.
5. **Quy Tắc Cập Nhật README.md:** Bất kỳ khi nào có thay đổi mới về kiến trúc, tính năng, scripts, cấu hình môi trường hoặc tiến độ Phase, BẮT BUỘC phải đồng bộ và cập nhật trực tiếp vào file `README.md`.
6. **Tính Đồng Nhất Nhân Vật Xuyên Suốt (Character Continuity Guarantee):** Nhân vật xuất hiện trong TẤT CẢ các màn chơi (Bản đồ thế giới, 10 màn gameplay mini-game, Màn khen thưởng, Tủ đồ, Sổ nhật ký, Nhiệm vụ bổ trợ) BẮT BUỘC phải là đúng nhân vật Chibi mà bé đã chọn ở Màn 01 (`chosenAvatarId` trong `ChildProfile`). TUYỆT ĐỐI KHÔNG hardcode nhân vật mẫu (như Bé Bo) vào gameplay lúc chạy; toàn bộ hệ thống scene phải nạp động asset sprite theo nhân vật của bé.
7. **Điều hướng tài liệu theo phase/work package:** Khi bắt đầu task, dùng `.agents/skills/phase-workflow-navigator/SKILL.md`, `router/AGENTS.md`, `docs/phases/README.md`, rồi chỉ đọc README và package file của phase/gate liên quan. Tra cứu đúng heading/screen ID trong `MASTER_PLAN.md` và `FULL_SCREEN_FLOW.md`; không bắt buộc đọc toàn bộ `docs/` hay mọi skill cho mỗi task. Đọc các skill chuyên môn liên quan đến deliverable hiện tại. Không phỏng đoán: kiểm tra mâu thuẫn với nguồn chuẩn, giữ nguyên quyết định/việc đã duyệt, và cập nhật source-of-truth tương ứng. Tác vụ art/game vẫn phải tuân thủ phong cách Chibi Storybook viền nâu sô-cô-la `#5C3D2E` và dùng asset thực tế theo mockup đã duyệt.
8. **Cấm Tự Tiện Chạy Trình Duyệt / Chrome Test (No Autonomous Browser Testing):** AI Agent TUYỆT ĐỐI KHÔNG được tự ý gọi browser subagent hay mở trình duyệt Chrome để test tự động khi chưa được Founder cho phép rõ ràng. Quá trình kiểm thử trải nghiệm game do Founder trực tiếp manual test trên màn hình thực tế và chụp ảnh phản hồi khi có bug hoặc cần tinh chỉnh mỹ thuật.
