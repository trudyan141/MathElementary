# Phase 1 — MVP Client

**Goal:** deliver the complete **23 client screen/state IDs**, including new `00C` initial loading, with 10 prebuilt Grade 1 content entries, reviewed reusable art and real interaction/animation on phones, tablets and desktop. IDs are not a count of separate Phaser scenes; `02` has two sequential views.

## Design gate, then screen-by-screen delivery

1. [01 — Whole-phase screen inventory and mockup references](01-screen-mockups.md): settle scope/flow/layout and the asset-to-screen/animation plan for all 23 IDs before generation.
2. For **each screen/view**, repeat [02 — Generate/review missing assets](02-asset-generation.md) → [03 — Implement that screen and run it for Founder QA](03-client-ui-animation.md) → feedback/fix/accept, then advance to the next dependency.
3. At phase completion, audit full asset/animation/12-avatar/responsive and end-to-end coverage. No whole-phase asset pack is required before the first screen's code.

Follow [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md). Plan canonical families across the whole phase; generate only what the first/current consumer needs. Founder manually tests game experience; no autonomous Chrome/browser testing without explicit permission (AGENTS Rule 8).

## Scope

- Client IDs: `00A`, `00B`, **`00C`**, `01`, `02`, `03`, `03A–03G`, `04`, `04B`, `05`, `06`, `07`, `08`, `18`, `20B`, `20C`, `20D`. `19` is shared feedback, not a separate screen.
- Initial entry: bootstrap pack → `00C/initial-loading` → `00A`; auth/profile routing remains at landing. Loading uses real progress, separate track/fill/actors, Nene-only until profile/selected avatar assets are ready, and safe error/retry. Phase 3 reuses the loader/components.
- `02/world-overview`: six Grade 1 regions, only Forest active; enter → separate scrollable `02/region-level-path`. Runtime uses ordered level data, repeatable trail/node components and explicit `isBoss` flag, without a fixed node-count/endpoint. Phase 1 has 10 Forest entries; Phase 3 reuses the template for each region.
- Preserve child/parent read-only content, three reporting levels, Phase 2-only CMS/upload/OCR and existing API/auth architecture. Map all 10 seeds to the reusable mechanics.
- Landscape phone, tablet and desktop are acceptance targets; portrait shows the orientation guard per the newer Founder decision. No hover-only interaction. Generate variants only where existing family art cannot safely reframe.
- Mockups, including the character sheet, communicate style/layout; canonical identity specs and approved models/families govern runtime. Reuse avatar frames, controls, actors/actions, rewards/tokens/props and same-context backgrounds by shared IDs/files across Phase 1/3. Backgrounds may be generated anew for actual composition/animation needs.

## Current Status & Review Gate

- **Current artifacts:** [screen-inventory.md](screen-inventory.md), 4-viewport matrix, seed mapping, mockup sidecars in [mockups/](mockups/). The three map images and `00C_loading.png` are now present; loading expands the prior 22-ID inventory to 23.
- **Approved seed decision:** keep original seed JSON; runtime Data Adapter maps `nf_009` to `03E — Missing Number`, never `03A` or `03C`.
- **Current gate — 00A & 00C ACCEPTED BY FOUNDER (30/09/2026):**
  - **Asset Delivery:** Đã hoàn thành bộ asset độc lập chuẩn phong cách Chibi Storybook viền nâu `#5C3D2E` cho 00A & 00C (Sky, Clouds, Far Hills, Mid Trees có táo đỏ, Ground, Nene mascot model/idle/wave, Wooden sign plate, CTA play plate, CTA parent plate, Leaf particle) được bóc tách nền alpha trong suốt lưu tại `apps/game/public/assets/shared/` và `apps/game/public/assets/phase1/` kèm sidecar prompt đầy đủ.
  - **Implementation 00A (Home Landing):** Parallax đa tầng, Nene mascot thở idle, chớp mắt 110ms mỗi 3.8s bằng `nene_blink` shared với 00C (không chớp khi vẫy tay/reduced-motion; resize/shutdown hủy blink) & vẫy tay chào khi hover/chạm kèm âm thanh pop và giọng đọc tiếng Việt, bảng gỗ đong đưa con lắc, nút BẮT ĐẦU to bản ($\ge 64\times 88\text{px}$) có Squash & Stretch `Back.easeOut`, nút Gia Đình, nút Audio Fallback (20C) bật/tắt âm thanh trực quan, và hỗ trợ Reduced-Motion.
  - **00C rework theo phản hồi Founder (30/09/2026):** Bản cũ dựng UI sau preload và ghép layer 00A, không được nghiệm thu. Đã tạo riêng `loading_forest_clearing`, `loading_mint_fill` và pose `nene_blink` theo đúng canonical idle identity bằng built-in image_gen; source PNG/provenance/alpha/frame dimensions lưu trong shared manifest, không copy ảnh mockup. Camera rừng bên trong khác cảnh đồi landing nên có family riêng; Nene/sign/track/leaf/CTA reuse đúng file chuẩn.
  - **Implementation 00C:** `LoadingBootstrapScene` nạp art 00C → `InitialLoadingScene.create()` vẽ UI/actor → bắt đầu loader landing khi scene đang chạy → chỉ ready/100% khi đủ required textures → 00A. File thiếu giữ scene, retry chỉ gap; cache sẵn không delay giả. Reflow dọc/ngang trong loading, restore canvas landing trước transition; Nene có pose chớp mắt riêng 110ms; reduced-motion tĩnh. Chưa có selected-avatar assets nên Nene-only, không hardcode bé mẫu.
  - **00C art review:** Agent xem ảnh gốc, kiểm tra style/isolation/alpha và frame/padding; source ảnh không chỉnh/crop, named texture frames chỉ bỏ padding của sprite production, default frames dùng ở 00A không đổi. Runtime/viewport vẫn chờ Founder manual QA.
  - **00C checks:** Typecheck/build PASS; fixture headless kiểm tra cold/cache, UI trước download, lỗi chặn ready/100%, retry chỉ file thiếu, preview/reduced-motion, bounds dọc/ngang và boot pack lỗi. Đây là kiểm tra logic với Phaser stub, không thay thế chạy/xem browser. HTTP dev server 5174 trả 200.
  - **00C review entry:** [http://localhost:5174/?preview=loading](http://localhost:5174/?preview=loading) là dev-only: tải required assets thật, sau ready giữ màn ở 100% để xem bố cục. Luồng game thường/production không hold. Test luồng thật tại `/`; Founder kiểm tra thêm cold/cached/slow network, asset lỗi/retry, offline và hai hướng màn hình.
  - **Bug Fixes:**
    - Khắc phục triệt để lỗi modal bật mở liên tục (bổ sung backdrop overlay chặn click xuyên thấu, cờ `isDialogOpen` và chuyển nút đóng sang sự kiện `pointerup`).
    - Khắc phục lỗi clipping chữ BẮT ĐẦU (bổ sung padding rộng rãi cho Text Object của Phaser để không bị cắt cụt dấu `Ắ`, `Ầ` và viền nét sô-cô-la).
  - **Verification:** Typecheck sạch 100% (`tsc --noEmit`), build production pass (`pnpm build:game` thành công trong 5.16s), seed validator pass 10/10 màn.
  - **Dev Server URL:** Đang chạy tại `http://localhost:5174/` sẵn sàng cho Founder Manual QA (tuân thủ nghiêm ngặt Rule 8: không tự động mở trình duyệt).
  - **Trạng thái:** `00A & 00C accepted` (Founder xác nhận hai trang đầu ổn và yêu cầu tiếp tục toàn Phase 1).
- **Current handoff:** 00B/01/02 already have implementations; 03 counting and dependent 04 result passed Founder review on 01/10/2026. 03F and its dependent 04B puzzle retry adapter are now implemented for review. See loop status below; do not restart completed loading/landing work.

## Region Level Path — 01/10/2026

Founder yêu cầu review/sửa plan và thực hiện tương tác node/actor. Xem [plan đã chỉnh, asset audit và giới hạn gameplay](02-region-path-interaction-plan.md). Grounding, token hop, node access/focus, tap-vuốt, resize/back/shutdown và reduced-motion đã triển khai. Kiểm tra hành vi qua `node scripts/check-region-path.cjs`; manual review tại `http://localhost:5174/?scene=02_path`. Trạng thái: `implemented-awaiting-Founder-QA`. Gameplay 03 đã được nối tiếp trong mốc dưới đây; các mechanic khác và bộ pose 12 hero vẫn chưa hoàn tất; không xem node selection là chơi xong hoặc là progress unlock.

**Kiểm chứng Region Path 01/10/2026:** TypeScript, production build, 10/10 seed validation và headless interaction checks PASS; HTTP dev entry trả 200. Chưa chạy browser/visual QA tự động.


## Counting loop 03 → 04 — 01/10/2026

- **Accepted by Founder 01/10/2026:** `nf_001` counts exactly four apples; `nf_002` counts seven acorns. Each token counts once, number sprites/voice update, hint after 3 seconds, then actual result → stars/chest/reward → path or replay. Locked URL entry does not unlock levels.
- **Assets before code:** audited mockups/spec/shared registry; generated only missing counted apple, ten-digit atlas, three canonical celebrate poses and four-frame chest atlas. Independent originals, exact prompts, alpha/content frames and foot anchors registered in shared storage. Interior forest, UI, Nene, apple/acorn/FX reuse canonical IDs across 03/04 and Phase 3. No mockup pixels used.
- **Character continuity:** runtime uses `chosenAvatarId` for all three currently selectable heroes. Celebration returns to that hero's idle; Nene returns to idle. Twelve-avatar coverage and full idle/walk/think/action spritesheets remain open.
- **Reward policy for this mechanic:** all-correct counting gives 3 stars and 30 acorns on first completion, following Master Plan all-correct and inventory 04. Active duration/hints are recorded; this counting loop does not penalize slow counting. Existing seed timing thresholds are retained, not claimed as implemented grading. Replay records an attempt but awards zero additional acorns/stars. This guard is client-side, not a production server reward ledger.
- **Checks:** game TypeScript/build, region-path regression and `node scripts/check-counting-loop.cjs` PASS. Fixtures cover duplicate taps, both seeds, all three heroes, reward replay, locked entry, actual result and return focus. HTTP dev entry returns 200. No browser/visual QA performed.
- **Review:** [four apples](http://localhost:5174/?scene=03&level=nf_001), or enter the first node from [Region Path](http://localhost:5174/?scene=02_path). After completion, continue to the second node (seven acorns); direct locked URLs stay locked. Check touch/voice/resize/reduced-motion and chest alignment manually.
- **Next dependency (Founder authorized continuing on 01/10/2026):** `03F` puzzle gate for `nf_003`, then remaining seed mechanics `03C/03A/03B/03E/03G`; `03D` is the unseeded template. 04B adapters for other mechanics, remediation, closet/journal/family/pause/fallback states, 12 heroes, real auth/Neon persistence and generated Vietnamese audio remain Phase 1 work. Phase 1 is incomplete.


## Puzzle gate 03F → 04 / 04B — 01/10/2026

- 03/04 counting accepted by Founder; continuation authorized. [03F delivery contract](03F-puzzle-gate-delivery.md) records asset audit and seed mapping.
- **03F implemented-awaiting-Founder-QA:** nf_003 uses four separate shape choices and two seed-defined sockets. Drag with one pointer, under-50px fit, select-then-tap and 1–4 / arrows / Enter alternative; explicit focus, matched shapes, sparse sparkles, Nene wave/think. Wrong/no-target returns gently. Both leaves reuse one mirrored canonical sprite and open independently.
- **04B implemented for the puzzle adapter:** real first-answer outcomes for this run, three cognitive rows (other levels show unplayed), illustrated wrong slots, retry only those IDs, correct slots prefilled. Wrong-run summary gives no completion/reward; clean retry yields normal 04, first completion only. Summary validates child/hero/blueprint/queue, no mock result. Other mechanics' summary adapters remain outstanding.
- Generated eight canonical originals with exact prompt sidecars: gate, four shape tokens, two sockets, Nene think; then generated only 04B's missing branch symbol after 03F code. Forest/hero/plates/parchment/leaf/star/FX reused; no mockup extraction. Assets and frame metadata registered for Phase 3 reuse.
- Typecheck and `node scripts/check-puzzle-loop.cjs` PASS (also runs counting regression); headless tests cover locks, invalid mapping/queues, wrong-only retry, all three heroes, single pointer, outside drops, duplicates, resize model retention, replay idempotence and reduced-motion. No browser testing; visual/voice/touch experience still needs Founder QA.
- [Review nf_003](http://localhost:5174/?scene=03F&level=nf_003), respecting progress locks: finish both counting nodes first. Deliberately put triangle into a socket, resolve targets, then check 04B retry only the wrong slot. Server remains port 5174. Next seeded dependency after review: **03C / nf_004**, shared later by nf_007.
- Remaining phase scope stays open; 12 hero action coverage, recorded TTS, production auth/persistence and the full 23-ID acceptance matrix are not completed by this gate.
