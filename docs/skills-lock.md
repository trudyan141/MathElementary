# Skills Lockfile — Math for Kids

> **Căn cứ đồng bộ:** [MASTER_PLAN.md](MASTER_PLAN.md) (Mục §M, §N, §12) và [FULL_SCREEN_FLOW.md](FULL_SCREEN_FLOW.md) (Mục §3, §4).
> **Nguyên tắc cốt lõi:** Phân định rạch ròi giữa **Game Client 2D Canvas của Bé & Cha Mẹ** (Phase 1 MVP) và **Admin CMS Web App của Quản Trị Viên** (Phase 2). Mọi kỹ năng sử dụng trong dự án đều phải tuân thủ nghiêm ngặt bảng khóa phiên bản và quy tắc điều hướng dưới đây.

---

> Cập nhật Admin 02/10/2026: Founder yêu cầu thay theme và cho phép dùng thư viện/skill GitHub: skill chính thức [shadcn/ui](../.agents/skills/shadcn/SKILL.md) là nguồn component/theme; giữ Next14/React18/Tailwind3, dùng Radix + React Hook Form/Zod. Local admin-cms-ui-ux được viết lại thành project adapter; màu warm đã bị Founder thay, không coi skill local là upstream.

## 1. Bảng Khóa Phiên Bản Kỹ Năng (Skills Lockfile Matrix)

| Skill Name | Nguồn Gốc / Kho GitHub | Đường Dẫn Workspace | Phiên Bản / Commit | Giấy Phép | Phân Kỳ Áp Dụng | Phạm Vi & Mục Đích Sử Dụng | Quy Tắc Quyết Quyền (Precedence) |
|---|---|---|---|:---:|:---:|---|---|
| **`chibi-art-director`** | Nội bộ dự án *(Internal)* | `.agents/skills/chibi-art-director` | v1.0.0 *(Đã chốt 29/09/2026)* | Project MIT | **Phase 1 (MVP) & Xuyên suốt** | Nguồn chân lý tối cao về phong cách mỹ thuật 2D Chibi Storybook tỷ lệ 1:2, bảng màu ấm Pastel, viền sô-cô-la ấm `#5C3D2E`, chặn triệt để giao diện dashboard và "AI look". | **ƯU TIÊN CAO NHẤT (Highest Priority)** cho toàn bộ tác vụ tạo ảnh, sprite, avatar và cảnh vật 2D. |
| **`phaser-game-juice`** | Nội bộ dự án *(Internal)* | `.agents/skills/phaser-game-juice` | v1.0.0 *(Đã chốt 29/09/2026)* | Project MIT | **Phase 1 (MVP) & Xuyên suốt** | Nguồn chân lý về cảm giác chơi (Game Feel): Touch Hitbox $\ge 64\text{px} \times 88\text{px}$, tween Squash & Stretch nảy co dãn đàn hồi, nam châm snap $< 50\text{px}$, rung lắc nhẹ jiggle, hạt sáng sparkle và Voice Timer tiếng Việt 3s. | **ƯU TIÊN CAO NHẤT (Highest Priority)** cho toàn bộ gameplay Canvas 2D Phaser 4.2.1. |
| **`create-game-assets`** | Adapted từ [`gamedev-skills/awesome-gamedev-agent-skills`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | `.agents/skills/create-game-assets` | Upstream SHA `3727d02`; local workflow revision 30/09/2026 | MIT | **Phase 1 & Phase 3, xuyên suốt** | Canonical shared family registry, mockup chỉ style/layout, delivery từng màn asset/review/code/Founder QA; quy trình kỹ thuật bóc tách layer (nền Parallax, vật thể token, props gỗ/đá), chuẩn hóa transparent PNG và đóng gói spritesheet JSON cho Phaser 4.2.1. | **Thứ cấp sau `chibi-art-director`** (Tuân thủ Style Bible nội bộ). |
| **`game-ui-ux`** | Adapted từ [`gamedev-skills/awesome-gamedev-agent-skills`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | `.agents/skills/game-ui-ux` | Commit SHA `3727d02` *(Đã xác minh 29/09/2026)* | MIT | **Phase 1 (MVP) & Xuyên suốt** | Thiết kế UI/UX dạng thế giới sống động (Diegetic UI): nút biển gỗ, phiến đá, chiếc lá; giao diện Zero-Text UI không áp lực chữ cho trẻ 5–7 tuổi. | **Thứ cấp sau `phaser-game-juice`** (Đảm bảo quy chuẩn Touch Hitbox & Game Juice). |
| **Phaser runtime skill set** (`animations`, `sprites-and-images`, `loading-assets`, `input-keyboard-mouse-touch`, `tweens`, `particles`, `scenes`, `scale-and-responsive`) | [`phaserjs/phaser/skills`](https://github.com/phaserjs/phaser/tree/02d8931b626d9764c133cbb3fbf99966c03c757c/skills) | `.agents/skills/<skill-name>` (các thư mục đã cài) | Revision `02d8931b626d9764c133cbb3fbf99966c03c757c` | Theo license/attribution upstream | **Phase 1 & Phase 3**, nạp đúng skill theo task | Tài liệu tham khảo Phaser cho sprite/atlas, animation, pointer/touch, tween, particle, scene lifecycle, asset loading và responsive scale. | **Thứ cấp cho kỹ thuật/API**; tuân theo Phaser 4.2.1 và các quy tắc sản phẩm `phaser-game-juice`, `game-ui-ux` cùng animation contract của phase. |
| **`phase-workflow-navigator`** | Nội bộ dự án *(Internal)* | `.agents/skills/phase-workflow-navigator` | v1.1.0 *(workflow cập nhật 30/09/2026)* | Project MIT | **Mọi phase có work package nhiều bước** | Điều hướng phase/design gate và vòng asset/review/code/Founder QA từng màn; canonical asset reuse và loading 00C; progressive disclosure để tránh bỏ sót nguồn chuẩn nhưng không nạp toàn bộ Markdown và skills vào mọi task. | **Thứ cấp cho workflow**; không thay Master Plan, Full Screen Flow hoặc skill chuyên môn của deliverable. |
| **`shadcn`** | Chính thức [shadcn-ui/ui](https://github.com/shadcn-ui/ui/tree/d75a96ab781f3d659be1ad287347d5887ce9f2fc/skills/shadcn) | `.agents/skills/shadcn` | Snapshot 02/10/2026, entrypoint matches `d75a96ab`; [file hashes](phases/phase-02-admin-platform/shadcn-skill-provenance.json) | MIT | **Phase 2 Admin only** | Official CLI/components/composition/theming/forms; Radix + semantic light/dark tokens | Nguồn chính cho components; project adapter `admin-cms-ui-ux` giữ contracts sản phẩm. |
| **`ui-ux-pro-max-skill`** | [`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Tùy chọn; chưa cài local, không phải gate Phase 2 | Release `v2.1.0` (Commit SHA `9b2a1f4`) *(Đã xác minh)* | MIT | **CHỈ DÙNG TRONG PHASE 2** | Bộ design intelligence UI/UX web Next.js + Tailwind CSS dành riêng cho **Admin CMS** (Bảng điều khiển, nạp tài liệu, rà soát OCR, quản lý kho game). | **NGHIÊM CẤM 100% trong Canvas Game Client** (`apps/game` dành cho bé và cha mẹ). |

---

## 2. Ma Trận Điều Hướng Agent (Router & Workspace Precedence Matrix)

Khi AI Agent thực thi bất kỳ tác vụ nào trong workspace, bắt buộc phải kích hoạt đúng bộ kỹ năng theo ngữ cảnh:

```mermaid
flowchart TD
  REQ["Yêu cầu công việc (Task Prompt)"] --> CHECK{"Phạm vi tác vụ là gì?"}
  
  CHECK -- "Tạo Art / Sprites / Asset 2D" --> ART["Kích hoạt: chibi-art-director (Chính)<br/>+ create-game-assets (Quy trình đóng gói)"]
  CHECK -- "Dựng Cảnh Gameplay / Phaser Canvas" --> GAME["Kích hoạt: phaser-game-juice (Chính)<br/>+ game-ui-ux (Diegetic UI Props)"]
  CHECK -- "Animation / Input / Tween / Asset / Responsive Phaser" --> PHASER["Nạp đúng skill kỹ thuật Phaser<br/>animations · input · tweens · particles · scenes · sprites · loading · scale"]
  CHECK -- "Xây dựng Admin CMS Web [Phase 2]" --> WEB["Kích hoạt: shadcn upstream + project adapter (Chỉ apps/web)"]
  CHECK -- "Phase/gate nhiều tài liệu" --> ROUTE["Kích hoạt: phase-workflow-navigator<br/>phase README + package hiện tại + relevant anchors"]
  
  ART --> OUT1["Asset PNG trong suốt, viền sô-cô-la #5C3D2E, đúng tỷ lệ Chibi 1:2"]
  GAME --> OUT2["Scene Phaser 4.2.1, Hitbox >= 64x88px, Squash & Stretch, 0% icon HTML"]
  PHASER --> OUT4["Sprite/animation/component lifecycle đúng Phaser 4.2.1; dùng skill theo phần đang làm"]
  WEB --> OUT3["Trang quản trị Next.js hiện đại, bảng kiểm duyệt OCR [Phase 2]"]
```

### Các Quy Tắc Điều Hướng Bắt Buộc:
1. **Khi Sinh Ảnh & Asset 2D (`apps/game`):**
   - **Bắt buộc:** Áp dụng 100% Style Bible của `chibi-art-director` (tỷ lệ Chibi 1:2, viền sô-cô-la `#5C3D2E` 3–4px, bảng màu ấm Pastel).
   - **Bắt buộc:** Luôn đính kèm danh sách *Negative Prompts chống AI look* (không 3D, không specular bóng nhựa, không viền đen cứng, không dashboard UI).
   - **Quy trình:** Dùng `create-game-assets` để sinh asset rời trên nền trong suốt (transparent PNG) và đóng gói TexturePacker JSON; không sinh nguyên cả màn hình game tĩnh.

2. **Khi Lập Trình Gameplay & Tương Tác Phaser 4.2.1 (`apps/game`):**
   - **Bắt buộc:** Áp dụng `phaser-game-juice` cho mọi tương tác: Touch Hitbox tối thiểu **$64\text{px} \times 88\text{px}$**, tween Squash & Stretch `Back.easeOut`, nam châm hút tự động $< 50\text{px}$, hạt sáng sparkle khi đúng, rung nhẹ 8px và âm thanh bloop khi chưa đúng.
   - **Bắt buộc:** Tích hợp Voice Timer tiếng Việt tự động phát hướng dẫn Nene sau **3.0 giây** bé dừng tay.
   - **Bắt buộc:** Áp dụng `game-ui-ux` cho toàn bộ HUD: nút bấm là Game Sprites (biển gỗ, cành cây, phiến đá, quả sồi), Zero-Text UI, font chữ display bo tròn nét mập có stroke viền sô-cô-la.

3. **Khi Xây Dựng Phân Hệ Quản Trị Admin CMS (`apps/web` — [Phase 2]):**
   - **Bắt buộc:** Dùng `shadcn` upstream đã cài trong `.agents/skills/shadcn` cho components/theme `apps/web`, kết hợp navigator và TanStack Query. `admin-cms-ui-ux` local là project adapter; theme slate/indigo và nguồn upstream thay bảng màu warm cũ. `ui-ux-pro-max-skill` là tham khảo tùy chọn, chưa cài local, không chặn triển khai. Không dùng các skill web trong Canvas game.
   - **Ngoại lệ:** Riêng khu vực màn hình Review chơi thử trong CMS (Màn 16B) nhúng khung Canvas Phaser 4.2.1 thì vẫn phải tuân thủ `phaser-game-juice`.

---

## 3. Ranh Giới Nghiêm Ngặt & Các Điều Cấm Kỵ (Hard Boundaries)

- ❌ **CẤM HOÀN TOÀN ICON HTML/SVG WEB TRONG GAME CLIENT:** Tuyệt đối không dùng Unicode thô (`★`, `✖`), icon HTML/SVG web, font icon (Lucide, FontAwesome, Material Icons...) trong `apps/game`. Mọi icon (sao, quả sồi, lá, cành cây, trái tim, nút bấm...) đều là **Game Sprites được vẽ riêng**.
- ❌ **CẤM DÙNG UI-UX-PRO-MAX CHO CLIENT GAME:** Kỹ năng `ui-ux-pro-max-skill` chỉ dùng cho Admin CMS trong Phase 2, nghiêm cấm can thiệp vào Canvas Game Client của bé và cha mẹ.
- ❌ **CẤM GỌI API PHASER 3 TRONG PHASER 4:** Phiên bản engine đã chốt chính thức là **Phaser 4.2.1**. Tuyệt đối không copy paste các đoạn code cũ của Phaser 3 bị lỗi thời vào project.
- ❌ **ĐỒNG BỘ CHƯƠNG TRÌNH SGK:** Toàn bộ nội dung học tập phải bám sát đúng bộ SGK **Kết nối tri thức với cuộc sống** được chọn thống nhất toàn quốc từ năm học 2026–2027 theo **Quyết định 3588/QĐ-BGDĐT**. Dùng topic/lesson/page IDs của đúng ấn bản áp dụng; không hardcode số lượng/chủ đề hoặc mapping Topic 9/12 cho đến khi Phase 3.1 đối chiếu sách thật.

---

## 4. Ghi Chú Rà Soát & Thẩm Định Kỹ Thuật (Verified 29/09/2026)

- **`Yuki001/game-dev-skills`:** Đã rà soát. Chọn lọc quy tắc chống AI look và pipeline trích xuất asset rời; loại bỏ toàn bộ phần 3D/Shaders không phù hợp với 2D Canvas.
- **`gamedev-skills/awesome-gamedev-agent-skills`:** Đã thẩm định. 4 kỹ năng chuẩn hóa (`chibi-art-director`, `phaser-game-juice`, `create-game-assets`, `game-ui-ux`) đã được sao chép và cấu hình hoàn chỉnh tại thư mục `.agents/skills/` trong workspace.
- **Engine Framework Version:** Đã chốt chính thức **Phaser 4.2.1** (nguồn chính thức: https://phaser.io/download/archive), khóa cứng trong `package.json` (`"phaser": "4.2.1"`, tuyệt đối không dùng `^` hay `~`).
- **Trạng thái sẵn sàng:** Toàn bộ hệ thống kỹ năng đã khớp 100% với [MASTER_PLAN.md](MASTER_PLAN.md) và [FULL_SCREEN_FLOW.md](FULL_SCREEN_FLOW.md), mốc lịch sử trước implementation; Phase0/1 nay DONE theo Founder 01/10/2026, Phase2 plan review tiếp theo.

## 5. Local workflow revision — 30/09/2026

Founder yêu cầu Phase 1/3 dùng mockups chỉ tham khảo style/layout, asset chuẩn reuse xuyên màn/phase và delivery từng màn. Đã cập nhật trực tiếp `create-game-assets`, `chibi-art-director` và `phase-workflow-navigator`; không cài thêm skill/plugin/dependency. Upstream SHAs vẫn là provenance của bản adapted, không mô tả file local bất biến. Hợp đồng chi tiết: [shared-asset-screen-workflow.md](phases/shared-asset-screen-workflow.md). Inventory/registry toàn phase trước generation; gap asset → review → code/run/Founder manual QA → sửa/accept; coverage tổng ở cuối. Không cấp quyền tự mở Chrome/browser/subagent.

## Founder art context rule — 04/10/2026

For all mini games and level scenes, canonical reuse is permitted only when the asset fits role, perspective, scale, layers, motion logic and the desired cute/beautiful style. Generate missing appropriate art rather than sacrificing scene logic/aesthetics. Actual action animation requires matching generated frames when needed, not an invented walk/dance from whole-sprite shaking. Read [shared workflow](phases/shared-asset-screen-workflow.md) and current [NPC/boss cast](phases/phase-03-grade1-expansion/npc-island-cast.md) before extending scenes. Founder manual QA still owns acceptance.

## Workflow revision — modal mini game có ảnh, 04/10/2026

Áp dụng [admin-game-gallery.md](phases/phase-03-grade1-expansion/admin-game-gallery.md): ảnh từ Phaser scene thật, một generator tuần tự, virtual rows và cache có visual revision/default blueprint. Sửa game/asset/layout/animation/font/mẫu phải làm mất hiệu lực ảnh cũ, chụp lại trong cùng lượt sửa và ghi evidence/manual QA pending. Nếu dùng ảnh xuất sẵn phải xuất lại file/manifest/cache key. Không cấp quyền browser tự test. Admin dùng shadcn; tối ưu ảnh dùng game-performance-profiler, không đưa UI web vào Canvas của bé.

## Performance audit — 05/10/2026

Đã cài upstream `performance` từ [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/performance) bằng skill-installer, commit `afa8da942115f2961fdbfa80807ea0b232ff6c00`, MIT, 2.879 sao từ GitHub API ngày 05/10/2026. Bản workspace: [.agents/skills/web-performance/SKILL.md](../.agents/skills/web-performance/SKILL.md); bản Codex cá nhân cùng snapshot tại `~/.codex/skills/web-performance`. Frontmatter upstream vẫn là `name: performance`; tên thư mục phân biệt với profiler nội bộ. [Provenance/hashes](../.agents/skills/web-performance/provenance.json). Đây là bộ tham khảo cộng đồng, không phải skill chính thức của Google; số sao không chứng minh tối ưu phù hợp Phaser.

Áp dụng `game-performance-profiler` cho Canvas/texture/tween, upstream cho phương pháp đo/loading/runtime. Không đưa DOM/SVG/React/SEO recommendation vào gameplay. Browser, secret và Git theo AGENTS; trace cần Founder cho phép rõ ràng, không dùng Lighthouse CLI để lách browser rule. Kết luận source là giả thuyết về tác động hiệu năng, không phải FPS đo. Budget96MiB hiện là cơ chế soft eviction, không là RAM cap hoặc mức Safari được bảo đảm an toàn. Không nâng engine/dependency hay đổi architecture qua việc cài skill.
