# Antigravity Agent Router & Workspace Rules — Math for Kids

> **Căn cứ pháp lý & kỹ thuật:** [MASTER_PLAN.md](../docs/MASTER_PLAN.md) (§M, §N, §12) và [skills-lock.md](../docs/skills-lock.md).
> **Quy tắc hiệu lực:** Bắt buộc áp dụng cho toàn bộ các Agent, Subagent và phiên làm việc Antigravity trong kho mã nguồn Math for Kids.

---

## 1. Bản Đồ Điều Hướng Kỹ Năng Tự Động (Agent Router Dispatch)

Khi nhận nhiệm vụ từ người dùng, Agent phải tự động kích hoạt bộ kỹ năng tương ứng theo đúng ma trận dưới đây:

| Ngữ Cảnh Nhiệm Vụ | Kỹ Năng Chính (Primary) | Kỹ Năng Bổ Trợ (Secondary) | Thư Mục Tác Vụ | Quy Chuẩn Bắt Buộc |
|---|---|---|:---:|---|
| **Tạo Art / Sprite / Texture 2D** | `.agents/skills/chibi-art-director` | `.agents/skills/create-game-assets` | `apps/game/assets/` | Chibi 1:2, viền sô-cô-la `#5C3D2E` 3–4px, bảng màu ấm Pastel, xuất PNG trong suốt, đóng gói Spritesheet. Negative prompts chống AI look. |
| **Lập trình Gameplay & Cảnh Phaser** | `.agents/skills/phaser-game-juice` | `.agents/skills/game-ui-ux` + chỉ skill kỹ thuật Phaser cần thiết (`animations`, `sprites-and-images`, `loading-assets`, `input-keyboard-mouse-touch`, `tweens`, `particles`, `scenes`, `scale-and-responsive`) | `apps/game/src/` | Phaser 4.2.1 pinned. Hitbox $\ge 64\text{px} \times 88\text{px}$, Squash & Stretch tween `Back.easeOut`, nam châm snap $< 50\text{px}$, Voice timer tiếng Việt 3s, Zero-Text UI. Kỹ thuật skill giải thích API; animation contract/art/game-feel project vẫn quyết định hành vi và chất lượng. |
| **Xây dựng Admin CMS Web [Phase 2]** | `ui-ux-pro-max-skill` (v2.1.0) | — | `apps/web/` | Next.js + Tailwind CSS. Chỉ dùng cho bảng điều khiển quản trị, rà soát OCR đề thi. **NGHIÊM CẤM DÙNG TRONG CANVAS GAME**. |
| **Nội dung Sư phạm & Toán Học** | `MASTER_PLAN.md` (§1.3, §4.2) + ấn bản SGK được chọn | `packages/curriculum-engine` | `packages/` | Bám đúng topic/lesson của ấn bản Kết nối tri thức áp dụng theo Quyết định 3588; xác minh topic count và mapping từ sách, không hardcode claim 13 nếu chưa đối chiếu; giữ chuẩn 3 Mức độ đã duyệt. |
| **Điều hướng phase/tài liệu nhiều gói** | `.agents/skills/phase-workflow-navigator` | README phase đích + package hiện tại | Phase folder đích | Chỉ tải tài liệu/skill cần cho phase và gate; giữ handoff/gate nhất quán; không đọc toàn bộ docs theo mặc định. |

---

## 2. Ranh Giới Kỹ Thuật Bất Biến (Strict Hard Boundaries)

1. **Khóa cứng Engine:** Duy nhất **Phaser 4.2.1** (`"phaser": "4.2.1"`). Tuyệt đối không dùng cú pháp cũ của Phaser 3.
2. **Game Client là Game Đích Thực:** `apps/game` chạy 100% trên Canvas 2D Phaser 4.2.1.
   - ❌ **CẤM:** Không dùng icon HTML/SVG web, không dùng font icon (Lucide, FontAwesome...), không dùng Unicode thô (`★`, `✖`).
   - ✅ **BẮT BUỘC:** 100% icon, nút bấm, chữ số đều là **Game Sprites được vẽ riêng** theo Style Chibi Storybook viền nâu sô-cô-la `#5C3D2E`.
3. **Phân kỳ Phase 1 vs Phase 2:**
   - **Phase 1 (MVP):** 100% vận hành bằng **10 màn chơi cốt lõi tạo sẵn** của Rừng Số Học (seed data). Trẻ em và cha mẹ cùng mở Sổ Nhật Ký trong game client Canvas; bé và phụ huynh không có quyền sửa nội dung game. Phân hệ `apps/web` cung cấp Backend API & Authentication (Next.js Route Handlers: `/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts` + Better Auth + Neon Postgres). Không có tính năng nạp file (PDF/DOCX/ảnh), không có CMS quản trị lúc chạy.
   - **Phase 2:** Giao diện Admin CMS Web UI (`apps/web`) dành riêng cho Quản trị viên nạp đề thi trường học, duyệt/xuất bản game và xóa file nguồn Cloudflare R2 ngay sau khi duyệt.
4. **Bảo toàn điểm số:** Ẩn hoặc sửa màn chơi ở Phase 2 tuyệt đối không được làm thay đổi điểm số, sao và lịch sử học tập của các bé đã chơi xong.
5. **Quy tắc Cập nhật README.md:** Bất kỳ khi nào có thay đổi mới về kiến trúc, tính năng, scripts, cấu hình môi trường hoặc tiến độ Phase, BẮT BUỘC phải đồng bộ và cập nhật trực tiếp vào file `README.md`.
6. **Tính Đồng Nhất Nhân Vật Xuyên Suốt (Character Continuity Guarantee):** Nhân vật xuất hiện trong TẤT CẢ các màn chơi (Bản đồ thế giới, 10 màn gameplay mini-game, Màn khen thưởng, Tủ đồ, Sổ nhật ký, Nhiệm vụ bổ trợ) BẮT BUỘC phải là đúng nhân vật Chibi mà bé đã chọn ở Màn 01 (`chosenAvatarId` trong `ChildProfile`). TUYỆT ĐỐI KHÔNG hardcode nhân vật mẫu (như Bé Bo) vào gameplay lúc chạy; toàn bộ hệ thống scene phải nạp động asset sprite theo nhân vật của bé.
7. **Đọc tài liệu có định tuyến:** Bắt đầu bằng `phase-workflow-navigator`, `docs/phases/README.md`, và README/package của phase đích; đọc các heading/screen IDs liên quan trong Master Plan/Full Screen Flow cùng các skill chuyên môn cần thiết. Không cần nạp toàn bộ docs/skills cho từng task. Không phỏng đoán hoặc thay đổi quyết định đã duyệt; tra cứu owner source khi có mâu thuẫn. Tác vụ art/game vẫn phải tuân thủ phong cách Chibi Storybook `#5C3D2E`, mockup đã duyệt và asset generation rules.
8. **Cấm Tự Tiện Chạy Trình Duyệt / Chrome Test (No Autonomous Browser Testing):** AI Agent TUYỆT ĐỐI KHÔNG được tự ý gọi browser subagent hay mở trình duyệt Chrome để test tự động khi chưa được Founder cho phép rõ ràng. Quá trình kiểm thử trải nghiệm game do Founder trực tiếp manual test trên màn hình thực tế và chụp ảnh phản hồi khi có bug hoặc cần tinh chỉnh mỹ thuật.
