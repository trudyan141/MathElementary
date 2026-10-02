# Phase 3 — Trò chơi bổ trợ Toán lớp 1, sáu vùng đất

## Tạm dừng — chờ giai đoạn 2 sửa xong

**Chỉ đạo mới nhất của Founder ngày 02/10/2026:** tạm ngừng lên kế hoạch giai đoạn 3 vì trang quản trị giai đoạn 2 đang có nhiều thay đổi lớn. Giữ nguyên các bản thảo và ý tưởng đã viết; chưa tiếp tục mở rộng kế hoạch, tạo hình hoặc triển khai giai đoạn 3.

Khi quay lại sau khi giai đoạn 2 sửa xong, việc đầu tiên là **rà mã thực tế rồi cập nhật tài liệu**, gồm:

1. Kiểm tra cách tạo/sửa bài, các mẫu chơi, thông số cấu hình, chơi thử và đưa bài ra sử dụng trên trang quản trị.
2. Kiểm tra cách game đọc và chấm bài, lấy nội dung theo vùng, giữ phiên bản của lượt đang chơi và làm lại câu sai.
3. Kiểm tra những thay đổi ảnh hưởng bài cũ, đề đã giao, lịch sử, tiến độ và phần thưởng; xác định phần đã có để tái dùng, phần thật sự còn thiếu.
4. Cập nhật kế hoạch tiếng Việt, mô tả nâng cấp trò chơi/quản trị, bảng màn và các tài liệu chi tiết liên quan; đồng bộ Master Plan, Full Screen Flow và hướng dẫn dự án nếu bị ảnh hưởng.
5. Trình lại bản đã cập nhật để Founder đọc và góp ý trước khi triển khai giai đoạn 3.

Các kết luận từ lần rà mã trước chỉ là mốc tham khảo. Không lấy bản thảo hiện tại làm căn cứ khẳng định trang quản trị sau sửa vẫn hoạt động như cũ. Giữ mục tiêu đã thống nhất: trò chơi bổ trợ tạo hứng thú, không bắt buộc phủ hết SGK; bảo toàn quyết định đã duyệt và thông tin không liên quan.

## Bản để bạn đọc và duyệt — cập nhật cách viết 02/10/2026

Mở [kế hoạch tiếng Việt](implementation-plan.md). Bản này giải thích bé sẽ chơi gì, từng bước sẽ làm gì và bạn sẽ được xem gì để duyệt. Đã đưa đủ 54 kịch bản bổ sung vào phần 13, không cần đọc các mã hay thuật ngữ lập trình để hình dung.

[Mô tả nâng cấp trò chơi nhỏ bằng tiếng Việt](nang-cap-mini-game-va-cau-hinh-admin.md): từng trò sẽ đổi thế nào, bé thấy gì, người quản trị nhập gì và cách giữ các bài cũ chạy nguyên như trước.

Các phần bên dưới và các tệp chuyên môn dành cho người triển khai. [Bản chi tiết kỹ thuật trước khi sửa cách viết](implementation-technical-notes.md) được giữ đầy đủ, cùng bảng 64 màn và bản Antigravity gốc. **Chốt mục tiêu theo Founder 02/10/2026:** Trò chơi bổ trợ bé học toán và tạo hứng thú; không bắt buộc phủ toàn bộ kiến thức lớp 1. Giữ sáu vùng/64 màn, ưu tiên bài đúng toán, vừa sức, dễ chơi và vui. Không thêm mechanic chỉ để lấp khoảng trống SGK; chỉ xác minh nội dung được dùng và các dẫn nguồn thực sự được nêu. Việc đối chiếu toàn bộ sách không còn là điều kiện triển khai. Các bước duyệt thiết kế, asset và Founder chơi thử vẫn giữ. Bản tiếng Việt là nơi đọc và góp ý chính; các bản trước dùng để đối chiếu khi cần.


> **Baseline update 01/10/2026:** Founder xác nhận Phase1 DONE, map/closet fixed, baseline 266df0a. Phase2 [source-grounded plan](../phase-02-admin-platform/implementation-plan.md) có versioned bank/core placement/exam assignment, giữ three profiles/heroes/practice và closet rigs/wallet. Phase3 vẫn chờ riêng curriculum 64-row/edition và Phase2 integration; không mở năm vùng trong Phase2.
## Founder review contract — 01/10/2026 (Phase 1/3)

Áp dụng [plan implementation](../phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026): tối đa 3 slot tiến trình độc lập theo childId; 3 model MVP không đổi; guest localStorage/Google owned DB roster. Hints hand/flash/idle voice mặc định OFF, requirements mặc định ON và hai toggle độc lập. Chạm node → hop → vào gameplay trực tiếp; khung yêu cầu nằm trong gameplay, không nút Chơi/Chơi mới trên path. Chơi lại chỉ xuất hiện sau hoàn thành, tạo biến thể client deterministic theo template constraints, descriptor version/seed lưu theo slot, retry tái dựng cùng đề. Practice không cấp currency/star/unlock/quest, history riêng. Các template Phase 3 phải có generator/validator phiên bản rõ và kiểm chứng range/solvable/answer/prompt/prop trước khi mở Chơi mới; không dùng LLM runtime. Reuse canonical `math_kingdom`, `wardrobe_navigation`, `pause_gear`, `level_requirements_frame` nếu cùng context. Từng screen gap → generate/review → code/run → Founder QA. Build/headless không thay visual/Neon integration.


**Current target:** after Phase 1 delivers the core client/map and Phase 2 delivers the Admin CMS, complete all 64 core Grade 1 play levels across six regions and make all six regions playable and manageable through Admin. Grades 2–5 remain deferred to Phase 4.

**Current handoff — 02/10/2026:** [Plan review](implementation-plan.md) đã đối chiếu bản Antigravity với source Phase 1/2. Đã tạo [64-row curriculum register + 54 detail cards](curriculum-level-map.md), [screen inventory](screen-inventory.md), [mechanic contracts](mechanic-contracts.md), [content/Admin integration](content-admin-integration.md), [asset inventory](asset-reuse-matrix.md) và [verification/release](verification-and-release.md); [bản gốc](antigravity-source-plan.md) giữ nguyên để truy vết. Tất cả là **draft review**, chưa code/generate/deploy. **03.1 chưa complete:** nội dung được chọn đúng toán/vừa sức, final ranges/payloads, thứ tự chơi và 03H–03L reuse/change/new còn pending. 03M/cinematic/Unlock All là proposals, không tự thêm vào approved scope. **Tình trạng hiện hành: tạm dừng.** Sau khi Phase 2 sửa xong, rà lại mã và đồng bộ các bản thảo theo mục tạm dừng ở đầu tài liệu; chưa tiếp tục các bước 03.1–03.6.

**Baseline correction cho Phase 3:** 3 selectable MVP heroes và 9 khóa; phone game landscape với rotate-state continuity; hints OFF/requirements ON; audio browser default 02/10 và AUDIO-001 OPEN. Những references 12 avatars/portrait gameplay trong draft cũ chỉ là mở rộng tương lai, không là core generation obligation. Sách in trước 2026 có thể áp dụng theo [thông báo NXB](https://www.nxbgd.vn/bai-viet/nha-xuat-ban-giao-duc-viet-nam-thong-bao-ve-viec-su-dung-sach-giao-khoa-nam-hoc-2026-2027); vẫn phải chứng minh đúng source/lesson/page. Phase 2 hiện có source/runtime integration đang QA, không phải chưa bắt đầu.

## Đọc để triển khai theo deliverable

| Việc | Nguồn chi tiết |
|---|---|
| Review scope/decisions/gates | implementation-plan.md §§1–12 |
| Nội dung 64 level/54 concepts | curriculum-level-map.md + 01-screen-delta-mockups.md |
| Input/math/task/feedback | mechanic-contracts.md + 02-client-ui-animation.md |
| Catalog/version/placement/progress/Admin | content-admin-integration.md |
| Mockup/production art | screen-inventory.md → 03 prompts → asset-reuse-matrix.md → 04 prompts → 05 review |
| Code/QA/release | 06-grade1-scenes.md + verification-and-release.md; evidence điền trong screen-inventory.md |

Review comment trỏ file/heading/dòng/quote; chỉ sửa phần được góp ý và contract phụ thuộc, giữ nguyên các mục khác. Native Antigravity artifact không được giả lập bằng frontmatter RequestFeedback/UserFacing; Codex review hiển thị nội dung có comment theo mục/dòng, approval được gửi lại chat để xử lý.

**Founder review 02/10/2026 — DRAFT:** [Phase 3 review plan R1](founder-review-plan.md) evaluates the Founder-supplied Antigravity roadmap, preserves its full original as a historical appendix, and proposes curriculum/design gates, per-screen QA, legacy/runtime validation, reuse of `isFastTrackEnabled`, and explicit review of `03M`. This is a review artifact, not approval of new mechanics, progression rules, SGK mapping or implementation. Phase 3.1 remains incomplete; existing accepted decisions retain authority.

Phase 3 is a substantial curriculum, world-map, art, gameplay, data, and Admin integration phase. It is not a request to create 64 unique UI pages. The Master Plan's counts are **64 playable level/content instances**: 10 + 12 + 12 + 10 + 10 + 10. The final level in each region's count is its boss review; bosses are included in 64, not extra levels. Each level is a dynamic blueprint using a reviewed mechanic template. Phase 3 must still inventory every new screen/state and cannot be implemented by copying Phase 1 without analysis.

## Regions and level counts

| Order | Region | Core learning scope | Grade 1 textbook themes | Levels | Phase 1/3 treatment |
|---:|---|---|---|---:|---|
| 1 | Rừng Số Học | Count, recognize numbers, compare quantities | Verify in adopted edition | 10 | Phase 1 playable; refine in Phase 3 only if curriculum/mapping requires it |
| 2 | Làng Phép Cộng | Addition within the range taught by the adopted edition | Verify in adopted edition | 12 | Locked in Phase 1; activate and add 12 mapped levels in Phase 3 |
| 3 | Dòng Sông Phép Trừ | Subtraction within the range taught by the adopted edition | Verify in adopted edition | 12 | Locked in Phase 1; activate and add 12 mapped levels in Phase 3 |
| 4 | Thành Phố Hình Khối | Recognize plane shapes, simple solids and spatial relations | Verify in adopted edition | 10 | Locked in Phase 1; activate and add 10 mapped levels in Phase 3 |
| 5 | Đỉnh Núi Đo Lường | Compare/estimate/measure using units taught in adopted edition | Verify in adopted edition | 10 | Locked in Phase 1; activate and add 10 mapped levels in Phase 3 |
| 6 | Lâu Đài Thời Gian | Read exact-hour times; weekdays/calendar only as taught | Verify in adopted edition | 10 | Locked in Phase 1; activate and add 10 mapped levels in Phase 3 |
| **Total** | **Grade 1** | Nội dung bổ trợ đã chọn | Topics listed above | **64 levels** | **10 Phase 1 levels + 54 Phase 3 levels** |

The curriculum source remains the Grade 1 *Kết nối tri thức với cuộc sống* textbooks and the learning-outcome decisions already recorded in the Master Plan. Do not invent lesson/page alignment from the short region summary; ghi mục tiêu luyện của từng màn; chỉ ghi dẫn bài/trang khi đã xác minh. Không bắt mỗi kiến thức trong sách có một màn tương ứng.

**Adopted-edition gate for Phase 3.1:** Master Plan §1.3 retains old semester/topic tables for traceability only; they are explicitly marked unverified, including the former “13 topics” and Topic 9/12 assignments. Third-party older copies alone are not source approval; eligible older printings may be used when verified against the applied source and NXB guidance. Verify any exact edition/volume/topic/page claims and uncertain selected tasks. The 64-row game list can be approved without an exhaustive textbook-coverage audit. Do not invent page references, carry forward old topic numbers, or claim full Grade 1 coverage while this remains unresolved.

## Screen and system scope

- **World Map `02` has two separate sequential views:** `world-overview` shows six Grade 1 region landmarks but no level nodes. The player enters an available region, then sees a distinct `region-level-path?regionId=...` map for that region, with a clear return-to-overview action. Phase 1 currently has 10 Forest level records; the other five landmarks remain gray/locked/inert. Phase 3 repeats the same enter-region → region-path flow for each region opened by approved progression.
- **Reusable, extendable path map; region-specific art/data:** Phase 3 reuses one path interaction/layout template, with region-specific environment art. Runtime generates one node per level record and extends the scrollable route with reusable path segments; the viewport/mockup never fixes the total count or endpoint. Existing Grade 1 allocation remains 10/12/12/10/10/10 content records, not UI caps. Boss status comes from explicit `isBoss` metadata and appears as a small flag on a normal node; existing curricula can keep boss as the final record without making the renderer infer it from order. Overview and path are separate views; never show level nodes over the six-region overview or create 64 unique pages.
- **Six region environments:** every region needs a distinct, art-directed environment/landmark and map assets. The five locked map landmarks are generated as individual reusable assets in Phase 1, then activated/recolored and expanded with region backgrounds/props in Phase 3. No region is a crop from a flattened map screenshot.
- **Gameplay:** map every level to Phase 1 templates `03`, `03A–03G` and test for missing interaction. Proposed new mechanics are `03H` place value/number grid, `03I` length measurement, `03J` clock, `03K` calendar, and `03L` solids/spatial relations. They are layout candidates until each adopted SGK lesson and current template have been compared in Phase 3.1; update Full Screen Flow and prompts before mockups/assets.
- **Boss reviews:** one last level per region, counted inside that region's level total. Reuse the `03G` boss-review flow/components when suitable but create region-specific boss identity, props, question sequence, and cleared-path animation. A shared template does not imply a shared flattened scene.
- **Result and learning history:** update existing `04`, `04B`, `05`, and `07` to show region/level identity, region completion/badge, correct skill remediation, and six-region progress. Preserve the three reporting levels and the rule that a child/parent cannot edit game content.
- **Admin CMS:** Phase 2 Admin workflows must represent Grade 1 region, topic/skill, mechanic, level sequence, difficulty, publication status, source provenance, and version. Phase 3 adds the complete curated curriculum to that workflow; do not build a player-side content editor.
- **Responsive and input:** all changed/new player screens work on phones/tablets in landscape and desktop, with portrait rotate-state continuity, with touch equivalents and no hover-only actions. Admin pages remain responsive for the actual Admin workflow and embedded playtest.

## Design gates, then repeat asset/review/implementation per screen

Read [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md). Complete the whole-phase design gates 03.1–03.3 first. Then repeat 03.4 → 03.5 → 03.6 for each screen/view or region variation in dependency order: generate only its missing assets, review, code the screen, run checks/dev server for Founder manual QA, fix/accept before the next screen. Package numbers are responsibilities, not a whole-phase asset-first waterfall. Chốt bài được chọn và cách chơi ở 03.1; không dùng việc phủ toàn bộ sách làm blocker. Các quyết định thiết kế chưa duyệt vẫn cần review.

1. **03.1 — Curriculum, screen inventory, flow, and IDs:** [01-screen-delta-mockups.md](01-screen-delta-mockups.md). Review the selected learning tasks and 64 levels, enumerate every reused/changed/new screen-state, settle prerequisites, update Master Plan and Full Screen Flow. Output `curriculum-level-map.md` and `screen-inventory.md`.
2. **03.2 — Client UI, interaction, and animation contract:** [02-client-ui-animation.md](02-client-ui-animation.md). Turn each approved screen/mechanic storyboard into explicit states, triggers, runtime motion, asset needs, touch equivalents, responsive behavior, and reduced-motion behavior before creating mockups.
3. **03.3 — Generate screen mockups:** [03-mockup-generation-prompts.md](03-mockup-generation-prompts.md). Use copy-ready prompts for each approved Phase 3 layout/state and six region art variants; annotate storyboard motion and review desktop/phone compositions before asset work.
4. **03.4 — Generate production assets from approved mockups:** [04-asset-generation-prompts.md](04-asset-generation-prompts.md). Plan a complete reusable asset manifest/consumers, then generate only gaps for the current screen with prompts/sidecars. Reuse Phase 1/shared IDs/files; backgrounds can be generated anew for actual composition needs. Mockups are visual references only, never crops/runtime assets.
5. **03.5 — Asset review and coverage gate:** [05-asset-review.md](05-asset-review.md). Validate the current screen assets, family consistency, alpha/anchors/frames and mobile variants before its code. Global coverage of all screens/64 rows is the phase completion gate.
6. **03.6 — Grade 1 implementation:** [06-grade1-scenes.md](06-grade1-scenes.md). Implement and run the current screen/state using its reviewed assets; Founder manually reviews it, fixes/acceptance precede the next screen. Later screens may still have planned assets.

`01-screen-delta-mockups.md` records current assumptions and selected-content/design decisions. `02-client-ui-animation.md` is the motion/interaction contract. `03-mockup-generation-prompts.md` and `04-asset-generation-prompts.md` are the operational, copy-ready generation instructions; update the contract, prompt files, sidecars, and manifest together whenever screen IDs, interactions, animation, mockups, art direction, or asset inventory change.

Each gate is mandatory. No Phase 3 animation contract or mockup generation until 03.1 is complete; no production asset generation until the animation contract is accepted and mockups are reviewed; the current screen enters 03.6 only after its own 03.5 review passes. No requirement to generate/review every region/asset before the first screen code. No autonomous browser/Chrome testing without explicit Founder permission (AGENTS Rule 8).

## Shared continuity and inherited initial loading

- **Asset clarification — Founder 02/10/2026:** Nền đường đi của tất cả đảo phải seamless horizontal infinity để hỗ trợ màn/ordered placements do Admin thêm động; `forest-path-panoramic.png` cũng cần review nối tile khi reuse. Đã đồng bộ [hợp đồng §6](../shared-asset-screen-workflow.md#6-quy-chuẩn-background-bản-đồ-đảo-vô-tận-seamless-horizontal-loop--virtual-culling), [prompt 03.4](04-asset-generation-prompts.md), [review 03.5](05-asset-review.md) và [reuse matrix](asset-reuse-matrix.md). Đây là cập nhật yêu cầu tài liệu; Phase 3 vẫn tạm dừng và PNG/runtime chưa được xác minh trong lượt này.
- Reuse Phase 1 `00C/initial-loading`, canonical avatar frame/UI, Nene/current selectable MVP avatar models/actions, token/reward/prop and same-context backgrounds from the shared registry. New mockup drawings do not authorize duplicate designs. Add family states/region variants only with real consumer needs and lineage.
- All six overview landmarks already planned/delivered in Phase 1 are reuse candidates, including the five initially locked ones. Activation is runtime tint/state; do not regenerate landmark identities just because they become playable.
- `00C` keeps a small bootstrap pack and real progress before landing; region packs load on demand using inherited loading components where needed, not all 64 levels or all regional art at startup.

## Overall Phase 3 acceptance

- Six regions are visible and playable; all 64 core levels are mapped and accessible by the approved progression rules; all six region-end bosses are included in those counts.
- Each level has a clear supplementary learning objective, verified textbook citations when claimed, mechanic/template, question/answer data, Mức 1/2/3 mapping, asset consumers, progression dependency, and Admin publication/version state.
- All new screen IDs/states are in `docs/FULL_SCREEN_FLOW.md`, and every Phase 1 screen impacted by the six-region expansion is updated in both Flow and the build brief.
- Admin can create/import, review, edit, delete/hide, publish, and manage Grade 1 games for all regions; children/parents can only play and review progress.
- Screen layouts, generated assets, animation, audio, touch controls, persistence, and history work across required device sizes; no new screen or region is a static screenshot.
- Grades 2–5 have not been brought into scope.

Founder feedback contract 01/10/2026: reuse Phase 1 completion gate; navigation/next question must await finite feedback callbacks plus visible result hold, never an arbitrary short timeout. Reduced motion skips motion but retains result hold; pause/resize must not strand the gate. Comparison scales start neutral and reveal tilt only after a correct choice. Basket drop areas cover the prop; no subtotal that reveals the answer. Canonical asset geometry and selected character remain shared.
