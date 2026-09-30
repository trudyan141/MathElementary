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
9. **Asset chuẩn dùng chung & triển khai từng màn (Phase 1/3):** Tuân thủ [shared-asset-screen-workflow.md](docs/phases/shared-asset-screen-workflow.md). Kiểm kê toàn phase trước generation; mockup chỉ tham khảo style/layout, không quyết định phiên bản asset. Khung avatar, UI, actor/animation, token/prop và background cùng context phải reuse canonical `assetId`/file trong shared registry, kể cả qua Phase 3. Generate mới phần còn thiếu (nền có thể vẽ lại), rồi code hoàn chỉnh từng màn/view, chạy server để Founder manual xem, sửa và nghiệm thu trước màn kế tiếp. Không tạo toàn bộ assets của phase rồi mới code. `00C_loading.png` là tham chiếu màn loading đầu game, không phải runtime texture.
10. **Quy Tắc Kiểm Tra & Tạo Asset Bắt Buộc Trước Khi Code Từng Màn (Mandatory Asset Check & Generation Before Screen Coding):**
    - **Đọc kỹ đặc tả docs trước khi chạm vào code:** Trước khi code hoặc sửa bất kỳ màn hình nào, BẮT BUỘC phải tra cứu và đọc kỹ các file đặc tả trong `docs/` liên quan đến màn đó:
      + `docs/phases/phase-01-mvp-client/02-asset-generation.md` (§8A, §8B catalog prompts và file tham chiếu bắt buộc phải mở).
      + `docs/phases/phase-01-mvp-client/03-client-ui-animation.md` (Quy chuẩn tương tác, hoạt ảnh, frame contract).
      + `docs/phases/phase-01-mvp-client/screen-inventory.md` và file sidecar `docs/phases/phase-01-mvp-client/mockups/<screen_id>.prompt.md`.
      + Mở xem trực tiếp ảnh mockup gốc trong `docs/ui-mockups/<screen_id>.png` để nắm trọn vẹn bố cục, tỉ lệ và linh hồn mỹ thuật.
    - **Kiểm kê Asset Hiện Có & Tạo Asset Thiếu (Asset Gap Resolution):**
      + **TUYỆT ĐỐI CẤM** nhảy vào code ngay hoặc lấy tạm/chắp vá bừa bãi asset từ màn khác sang khi chưa chuẩn bị asset riêng của màn đó.
      + Phải kiểm kê danh mục asset mà màn yêu cầu (nền background, props, thanh UI, bảng gỗ, actor/animation, particle FX).
      + Nếu asset chưa tồn tại trong `apps/game/public/assets/shared/` hoặc `apps/game/public/assets/phase1/`: BẮT BUỘC phải tạo/generate riêng từng sprite độc lập viền nâu sô-cô-la `#5C3D2E`, tách nền Alpha trong suốt sạch sẽ, đăng ký đầy đủ vào `asset-manifest.json` rồi MỚI ĐƯỢC PHÉP BẮT ĐẦU VIẾT CODE SCENE.
      + Tuyệt đối không crop thô thiển từ mockup làm runtime art (không để dính text in sẵn, dính số 0%, dính chi tiết đè của nhân vật khác hoặc dính nền lem nhem).
11. **Quy Tắc Lập Kế Hoạch Bằng Antigravity Artifact Plan (Mandatory Interactive Artifact Plan):** Bất kỳ khi nào Founder yêu cầu lên kế hoạch (plan) để review, AI Agent BẮT BUỘC phải tạo ra **Antigravity Interactive Artifact Plan** (với `RequestFeedback: true` và `UserFacing: true`) để hiển thị thẻ Plan tương tác trực tiếp trên giao diện UI của Antigravity IDE. Tại đây, Founder có thể click đọc, để lại inline comment/góp ý trực tiếp vào từng dòng cần sửa và ấn nút duyệt/phản hồi. TUYỆT ĐỐI KHÔNG chỉ nói suông hoặc chỉ output text trong khung chat.
