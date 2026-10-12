# Phase 3 — điều hướng hiện hành

Lâu Đài: [plan/gameplay](time-castle-founder-review-2026-10-11.md) và [contract bản đồ/chinh phục](time-castle-map-contract.md). Phần tiếp nối là nghiệm thu [3.F](verification-and-release.md) theo catalog Admin hiện hành của sáu vùng. [Plan nối Núi → Lâu Đài → 3.F](phase3-after-mountain-review-2026-10-11.md) giữ checklist tuyến client. Trạng thái/evidence chỉ ở nhật ký; không đồng nhất publish game với release đảo.


Núi DL03–DL15: [contract phần còn lại](measurement-mountain-remaining-contract.md) chốt các mẫu mới, state/geometry/replay, production art, bộ bản nháp Admin và boss pool; tiến độ chỉ ở nhật ký Núi.

Bản đồ Núi: [contract G1 và concept nền](measurement-mountain-map-contract.md) tách artwork tham khảo khỏi texture runtime, quy định ground band, geometry, storyboard và đối chiếu preview/client/Admin chung.

DL01 Núi: [kế hoạch chi tiết Ván nào dài hơn?](measurement-mountain-dl01-contract.md) mô tả so hai ván không hiện số, nhận đồ đúng tỉ lệ, asset riêng, mẫu Admin/version opt-in và replay; đây là đặc tả review, không là game đã tạo/publish.

DL02 Núi: [contract Cột cờ nào cao hơn?](measurement-mountain-dl02-contract.md) định nghĩa chiều cao từ cùng mặt sàn, vùng chạm toàn cột, cờ chỉ sau đáp án đúng, sân Alpaca và family props mới. Gate concept/art/runtime/Admin/manual theo contract; trạng thái và ID thực tế chỉ ở nhật ký Núi.

Đỉnh Núi Đo Lường: [kế hoạch Founder review](measurement-mountain-founder-review-2026-10-09.md) mô tả15trạm đề xuất, bốn mini game mới MN01–MN04, bộ asset riêng theo bối cảnh, thao tác/animation, audit I1–I3, kế thừa bốn đảo và gate Admin/map/gallery. Giữ đủ đối chiếu 18 ý tưởng cũ; số trạm đề xuất không là catalog live. [Tiến độ Phase 3 và bằng chứng API](../../CHANGELOG.md#measurement-mountain-plan-2026-10-09) chỉ ghi tại nhật ký.

Bộ game thành phố: [contract runtime/authoring Admin](shape-city-games-contract.md), [kế hoạch Founder](shape-city-founder-review-2026-10-07.md), [nhật ký và ID thực tế](../../CHANGELOG.md#shape-city-plan-2026-10-07).

Đọc [lộ trình/owner hiện hành](implementation-plan.md), rồi plan đảo/package đúng việc. Dùng `pnpm docs:log -- --feature subtraction_river` hoặc `--feature addition_village` để tìm tiến độ. Sông 15 là quy mô plan đã chốt; Làng 15 là snapshot Founder từng xác nhận, không cố định số trạm. Khi cần catalog hiện tại, kiểm database hoặc Admin/API live theo [quy trình](../../documentation-policy.md#dữ-liệu-admin-động-và-số-trạm); không suy số hiện tại từ log. Không nạp các plan/archive cũ hoặc suy scope hiện hành từ tổng 64/110/111.

## Package hiện có

## Các tài liệu review và triển khai

Phần Thành Phố Hình Khối: [kế hoạch thiết kế Founder](shape-city-founder-review-2026-10-07.md). Bản này xác minh phạm vi hình/khối lớp1, rà mẫu source và đề xuất 5 mini game mới SC01–SC05; từng màn ghi rõ mẫu reuse/nâng cấp/mới, nhiệm vụ, animation, asset, boss, map và luồng Admin. Quy mô 19 trạm là đề xuất thiết kế, không phải catalog live. Review/publish map tại `/maps/1/shape_city` theo [contract](shape-city-map-contract.md), dùng editor chung với Sông và trạm thật Admin; không dùng fixture19 làm catalog. HK01 theo [contract cổng thành](shape-city-hk01-contract.md), cùng runtime và đầy đủ authoring/default. Trạng thái duyệt, manual gameplay, catalog publish hiện hành và gate bản đồ/client còn thiếu tra [nhật ký feature `shape_city`](../../CHANGELOG.md#shape-city-plan-2026-10-07). Sau khi hoàn tất gói đảo Thành phố, thứ tự kế tiếp là Đỉnh Núi Đo Lường → Lâu Đài Thời Gian → tích hợp 3.F; không dùng proposal cũ thay danh sách Admin.

Mở [kế hoạch review mới 04/10/2026](founder-review-plan-2026-10-03.md) trước. Bản này giải thích kiểm kê game, thứ tự làm, cách xếp 5 đảo và thao tác/animation dự kiến bằng tiếng Việt. [Kịch bản chi tiết 54 màn trước đây](../../CHANGELOG.md#docs-migrated-founder-review-plan) và [bản đồ level](curriculum-level-map.md) được giữ làm tài liệu lịch sử; mapping sẽ được cập nhật theo audit mechanic và scope 111 node.

[Mô tả nâng cấp trò chơi nhỏ bằng tiếng Việt](nang-cap-mini-game-va-cau-hinh-admin.md): từng trò sẽ đổi thế nào, bé thấy gì, người quản trị nhập gì và cách giữ các bài cũ chạy nguyên như trước. Hợp đồng Phase 3 bổ sung yêu cầu giữ nguyên preset ID, blueprint cũ, level/progress Forest, attempts/history/rewards; nâng cấp mới phải tương thích ngược.

Các phần bên dưới và các tệp chuyên môn dành cho người triển khai. [Bản chi tiết kỹ thuật trước khi sửa cách viết](../../CHANGELOG.md#docs-migrated-implementation-technical-notes) được giữ đầy đủ, cùng bảng 64 màn và bản Antigravity gốc. **Chốt mục tiêu theo Founder 04/10/2026:** Phase 3 hiện có scope 111 node (sau chỉ đạo bổ sung một game vào Rừng), dùng nhiều game khác nhau phù hợp từng đảo; không bắt buộc phủ toàn bộ kiến thức lớp 1. Ưu tiên bài đúng toán, vừa sức, dễ chơi và vui. Không thêm mechanic chỉ để lấp khoảng trống SGK; chỉ xác minh nội dung được dùng và nguồn được dẫn. Việc đối chiếu toàn bộ sách không còn là điều kiện triển khai. Bản tiếng Việt là nơi đọc/góp ý chính; các bản trước dùng làm lịch sử.

Áp dụng [plan implementation](../phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026): tối đa 3 slot tiến trình độc lập theo childId; 3 model MVP không đổi; guest localStorage/Google owned DB roster. Hints hand/flash/idle voice mặc định OFF, requirements mặc định ON và hai toggle độc lập. Chạm node → hop → vào gameplay trực tiếp; khung yêu cầu nằm trong gameplay, không nút Chơi/Chơi mới trên path. Chơi lại chỉ xuất hiện sau hoàn thành, tạo biến thể client deterministic theo template constraints, descriptor version/seed lưu theo slot, retry tái dựng cùng đề. Practice không cấp currency/star/unlock/quest, history riêng. Các template Phase 3 phải có generator/validator phiên bản rõ và kiểm chứng range/solvable/answer/prompt/prop trước khi mở Chơi mới; không dùng LLM runtime. Reuse canonical `math_kingdom`, `wardrobe_navigation`, `pause_gear`, `level_requirements_frame` nếu cùng context. Từng screen gap → generate/review → code/run → Founder QA. Build/headless không thay visual/Neon integration.

**Baseline correction cho Phase 3:** 3 selectable MVP heroes và 9 khóa; phone game landscape với rotate-state continuity; hints OFF/requirements ON; audio browser default 02/10 và AUDIO-001 OPEN. Những references 12 avatars/portrait gameplay trong draft cũ chỉ là mở rộng tương lai, không là core generation obligation. Sách in trước 2026 có thể áp dụng theo [thông báo NXB](https://www.nxbgd.vn/bai-viet/nha-xuat-ban-giao-duc-viet-nam-thong-bao-ve-viec-su-dung-sach-giao-khoa-nam-hoc-2026-2027); vẫn phải chứng minh đúng source/lesson/page. Founder xác nhận Phase 2 đã hoàn tất ngày 03/10; một số handoff cũ vẫn ghi `implemented-awaiting-Founder-QA`, cần đối chiếu trạng thái/evidence trong audit 3.A.

## Đọc để triển khai theo deliverable

| Việc | Nguồn chi tiết |
|---|---|
| Review scope/decisions/gates | implementation-plan.md §§1–12 |
| Audit source/compatibility và 33 dạng bài | catalog-source-audit-2026-10-04.md + legacy-source-baseline-2026-10-04.json |
| Khung phân bổ 111 node và mapping theo từng đảo (3.D/3.E) | founder-review-plan-2026-10-03.md §3–4; curriculum-level-map.md là register 64-row lịch sử, cập nhật cho đảo đang làm trước khi code đảo đó |
| Input/math/task/feedback | mechanic-contracts.md + 02-client-ui-animation.md |
| Catalog/version/placement/progress/Admin | content-admin-integration.md |
| Mockup/production art | screen-inventory.md → 03 prompts → asset-reuse-matrix.md → 04 prompts → 05 review |
| Code/QA/release | 06-grade1-scenes.md + verification-and-release.md; evidence điền trong screen-inventory.md |

Review comment trỏ file/heading/dòng/quote; chỉ sửa phần được góp ý và contract phụ thuộc, giữ nguyên các mục khác. Native Antigravity artifact không được giả lập bằng frontmatter RequestFeedback/UserFacing; Codex review hiển thị nội dung có comment theo mục/dòng, approval được gửi lại chat để xử lý.

**Founder review cũ 02/10/2026 — DRAFT lịch sử:** [Phase 3 review plan R1](../../CHANGELOG.md#docs-migrated-founder-review-plan) evaluates the Founder-supplied Antigravity roadmap, preserves its full original as a historical appendix, and proposes curriculum/design gates, per-screen QA, legacy/runtime validation, reuse of `isFastTrackEnabled`, and explicit review of `03M`. This is a review artifact, not approval of new mechanics, progression rules, SGK mapping or implementation. Phase 3.1 remains incomplete; existing accepted decisions retain authority.

Phase 3 mở rộng kho gameplay, Admin và năm đảo. Khung đề xuất lịch sử là **111 node, 35 hồ sơ draft, thử đủ 33 dạng bài**; không tạo 111 layout. Mỗi boss là một node. Baseline 64 (10/12/12/10/10/10) là lịch sử; khung 110 ban đầu ngày 04/10 đã được điều chỉnh sau khi thêm game xe buýt vào Rừng.

## Regions and level counts

**Bảng kế hoạch/snapshot lịch sử, không phải số trạm database hiện tại.** Admin có thể thay đổi placement; không dùng các số dưới đây để báo catalog live hoặc giới hạn map. Phạm vi thiết kế hiện hành đọc owner từng đảo, số thực tế kiểm theo AGENTS §26.

| Order | Region | Core learning scope | Grade 1 textbook themes | Levels | Phase 1/3 treatment |
|---:|---|---|---|---:|---|
| 1 | Rừng Số Học | Count, recognize numbers, compare quantities | Verify in adopted edition | 18 | 17 seed games + boss; thêm xe buýt `nf_018` |
| 2 | Làng Phép Cộng | Luyện tập bổ trợ phép cộng trong phạm vi 20 | Exact textbook alignment not claimed | 19 | 18 placement A02–A06 + BossRun `av_019`; source implemented, Founder QA pending |
| 3 | Dòng Sông Phép Trừ | Phép trừ trong10→đến20 theo Founder chốt05/10 | Verify in adopted edition khi dẫn bài/trang | 15 |14 thường+boss10 câu; Bộ review R01–R08/M2/M3/S04 và boss; gate publish/release theo handoff |
| 4 | Thành Phố Hình Khối | Recognize plane shapes, simple solids and spatial relations | Verify in adopted edition | 19 | Thêm 19 node gồm boss; mapping chốt ở 3.D |
| 5 | Đỉnh Núi Đo Lường | Compare/estimate/measure using units taught in adopted edition | Verify in adopted edition | 18 | Thêm 18 node gồm boss; mapping chốt ở 3.D |
| 6 | Lâu Đài Thời Gian | Read exact-hour times; weekdays/calendar only as taught | Verify in adopted edition | 18 | Thêm 18 node gồm boss; mapping chốt ở 3.D |
| **Total** | **Grade 1** | Nội dung bổ trợ đã chọn | Xác minh nguồn khi dẫn | **111 node (khung lịch sử)** | **18 placement Rừng +93 node ở năm đảo mới** |

The curriculum source remains the Grade 1 *Kết nối tri thức với cuộc sống* textbooks and the learning-outcome decisions already recorded in the Master Plan. Do not invent lesson/page alignment from the short region summary; ghi mục tiêu luyện của từng màn; chỉ ghi dẫn bài/trang khi đã xác minh. Không bắt mỗi kiến thức trong sách có một màn tương ứng.

**Adopted-edition gate for Phase 3.1:** Master Plan §1.3 retains old semester/topic tables for traceability only; they are explicitly marked unverified, including the former “13 topics” and Topic 9/12 assignments. Third-party older copies alone are not source approval; eligible older printings may be used when verified against the applied source and NXB guidance. Verify any exact edition/volume/topic/page claims and uncertain selected tasks. The 64-row game list can be approved without an exhaustive textbook-coverage audit. Do not invent page references, carry forward old topic numbers, or claim full Grade 1 coverage while this remains unresolved.

## Screen and system scope

- **World Map `02` has two separate sequential views:** `world-overview` shows six Grade 1 region landmarks but no level nodes. The player enters an available region, then sees a distinct `region-level-path?regionId=...` map for that region, with a clear return-to-overview action. Source currently has 18 Forest placements and 19 Addition placements. Addition opens when the child has completed the full Forest catalog, including `nf_018` and `nf_010`; it appears second on the top row. The other four landmarks remain gray/locked/inert. The next islands keep their future progression rules pending Founder review.
- **Reusable, extendable path map; region-specific art/data:** Phase 3 reuses shared node and path interaction components, with region-specific route geometry, hop spacing and environment art. Toàn bộ các đảo BẮT BUỘC dùng chung chuẩn Path Node Map đồng nhất (AGENTS §22): bảng tên trạm gỗ (`wooden_sign`) nằm cố định ngay dưới node tròn tại `(0, 80)`, kích thước chuẩn 188×46px, font chữ `'Baloo 2', 'Fredoka'` 17px, tuyệt đối không dời bảng sang bên hông hay phóng to khung bảng trên mobile/desktop. Đường đi/tọa độ/bước nhảy được phép khác theo đảo; dùng `layoutPath(catalog, height, regionId)` với cấu hình vùng, không ép bước ngang 260px cho mọi đảo. Rừng giữ 260px; Làng Cộng dùng 290px và nhịp cao độ riêng. Runtime generates one node per level record and extends the scrollable route with reusable path segments; the viewport/mockup never fixes the total count or endpoint. Phân bổ dự kiến hiện hành 18/19/19/19/18/18 content records, not UI caps. Boss status comes from explicit `isBoss` metadata and appears as a small flag on a normal node; existing curricula can keep boss as the final record without making the renderer infer it from order. Overview and path are separate views; never show level nodes over the six-region overview or create 111 unique pages.
- **Six region environments:** every region needs a distinct, art-directed environment/landmark and map assets. The five locked map landmarks are generated as individual reusable assets in Phase 1, then activated/recolored and expanded with region backgrounds/props in Phase 3. No region is a crop from a flattened map screenshot.
- **Gameplay:** map every level to 14 layout hiện có `03`, `03A–03G`, `03N–03S` and test for missing interaction. Proposed new mechanics are `03H` place value/number grid, `03I` length measurement, `03J` clock, `03K` calendar, `03L` solids/spatial relations, và `03M` xe buýt layout riêng. Audit 3.A đã phân loại khoảng trống; triển khai 18 hồ sơ ở 3.B, review contract/prompt theo từng màn trước mockup/assets.
- **Boss reviews:** one last level per region, counted inside that region's level total. Giữ preset `03G` legacy; dùng BossRun phiên bản theo câu cho boss mới (đúng 10 câu), tái dùng component khi phù hợp but create region-specific boss identity, props, question sequence, and cleared-path animation. A shared template does not imply a shared flattened scene.
- **Result and learning history:** update existing `04`, `04B`, `05`, and `07` to show region/level identity, region completion/badge, correct skill remediation, and six-region progress. Preserve the three reporting levels and the rule that a child/parent cannot edit game content.
- **Admin CMS:** Phase 2 Admin workflows must represent Grade 1 region, topic/skill, mechanic, level sequence, difficulty, publication status, source provenance, and version. Phase 3 adds the complete curated curriculum to that workflow; do not build a player-side content editor.
- **Responsive and input:** all changed/new player screens work on phones/tablets in landscape and desktop, with portrait rotate-state continuity, with touch equivalents and no hover-only actions. Admin pages remain responsive for the actual Admin workflow and embedded playtest.

## Design gates, then repeat asset/review/implementation per screen

Read [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md). Thứ tự hiện hành: 3.A audit → 3.B tất cả gameplay → 3.C Admin/manual QA → 3.D mapping → 3.E từng đảo → 3.F tích hợp. Package 03.1–03.6 dưới đây là trách nhiệm thiết kế/asset/code được áp dụng cho màn đang làm, không yêu cầu hoàn thiện thiết kế năm đảo trước gameplay catalog. Then repeat 03.4 → 03.5 → 03.6 for each screen/view or region variation in dependency order: generate only its missing assets, review, code the screen, run checks/dev server for Founder manual QA, fix/accept before the next screen. Package numbers are responsibilities, not a whole-phase asset-first waterfall. Chốt bài được chọn và cách chơi ở 03.1; không dùng việc phủ toàn bộ sách làm blocker. Các quyết định thiết kế chưa duyệt vẫn cần review.

1. **03.1 — Curriculum, screen inventory, flow, and IDs:** [01-screen-delta-mockups.md](01-screen-delta-mockups.md). Chốt screen-state và flow dùng chung; với từng đảo, chốt mapping node của đảo đó ngay trước khi dựng, không chờ Founder QA toàn catalog. Đồng bộ prerequisite đã duyệt, Master Plan và Full Screen Flow. Output `curriculum-level-map.md` được cập nhật theo đảo và `screen-inventory.md`.
2. **03.2 — Client UI, interaction, and animation contract:** [02-client-ui-animation.md](02-client-ui-animation.md). Turn each approved screen/mechanic storyboard into explicit states, triggers, runtime motion, asset needs, touch equivalents, responsive behavior, and reduced-motion behavior before creating mockups.
3. **03.3 — Generate screen mockups:** [03-mockup-generation-prompts.md](03-mockup-generation-prompts.md). Use copy-ready prompts for each approved Phase 3 layout/state and six region art variants; annotate storyboard motion and review desktop/phone compositions before asset work.
4. **03.4 — Generate production assets from approved mockups:** [04-asset-generation-prompts.md](04-asset-generation-prompts.md). Plan a complete reusable asset manifest/consumers, then generate only gaps for the current screen with prompts/sidecars. Reuse Phase 1/shared IDs/files; backgrounds can be generated anew for actual composition needs. Mockups are visual references only, never crops/runtime assets.
5. **03.5 — Asset review and coverage gate:** [05-asset-review.md](05-asset-review.md). Validate the current screen assets, family consistency, alpha/anchors/frames and mobile variants before its code. Global coverage of all screens/111 nodes is the phase completion gate.
6. **03.6 — Grade 1 implementation:** [06-grade1-scenes.md](06-grade1-scenes.md). Implement and run the current screen/state using its reviewed assets; Founder manually reviews it, fixes/acceptance precede the next screen. Later screens may still have planned assets.

`01-screen-delta-mockups.md` records current assumptions and selected-content/design decisions. `02-client-ui-animation.md` is the motion/interaction contract. `03-mockup-generation-prompts.md` and `04-asset-generation-prompts.md` are the operational, copy-ready generation instructions; update the contract, prompt files, sidecars, and manifest together whenever screen IDs, interactions, animation, mockups, art direction, or asset inventory change.

Each gate is mandatory. No Phase 3 animation contract or mockup generation until 03.1 is complete; no production asset generation until the animation contract is accepted and mockups are reviewed; the current screen enters 03.6 only after its own 03.5 review passes. No requirement to generate/review every region/asset before the first screen code. No autonomous browser/Chrome testing without explicit Founder permission (AGENTS Rule 8).

## Shared continuity and inherited initial loading

- **Asset clarification — Founder 02/10/2026:** Nền đường đi của tất cả đảo phải seamless horizontal infinity để hỗ trợ màn/ordered placements do Admin thêm động; `forest-path-panoramic.png` cũng cần review nối tile khi reuse. Đã đồng bộ [hợp đồng §6](../shared-asset-screen-workflow.md#6-quy-chuẩn-background-bản-đồ-đảo-vô-tận-seamless-horizontal-loop--virtual-culling), [prompt 03.4](04-asset-generation-prompts.md), [review 03.5](05-asset-review.md) và [reuse matrix](asset-reuse-matrix.md). Đây là cập nhật yêu cầu tài liệu; Phase 3 vẫn tạm dừng và PNG/runtime chưa được xác minh trong lượt này.
- Reuse Phase 1 `00C/initial-loading`, canonical avatar frame/UI, Nene/current selectable MVP avatar models/actions, token/reward/prop and same-context backgrounds from the shared registry. New mockup drawings do not authorize duplicate designs. Add family states/region variants only with real consumer needs and lineage.
- All six overview landmarks already planned/delivered in Phase 1 are reuse candidates, including the five initially locked ones. Activation is runtime tint/state; do not regenerate landmark identities just because they become playable.
- `00C` keeps a small bootstrap pack and real progress before landing; region packs load on demand using inherited loading components where needed, not all 111 nodes or all regional art at startup.

## Overall Phase 3 acceptance

- Six regions are visible and playable; all 110 curated nodes are mapped and accessible by the approved progression rules; all six region-end bosses are included in those counts.
- Each level has a clear supplementary learning objective, verified textbook citations when claimed, mechanic/template, question/answer data, Mức 1/2/3 mapping, asset consumers, progression dependency, and Admin publication/version state.
- All new screen IDs/states are in `docs/FULL_SCREEN_FLOW.md`, and every Phase 1 screen impacted by the six-region expansion is updated in both Flow and the build brief.
- Admin can create/import, review, edit, delete/hide, publish, and manage Grade 1 games for all regions; children/parents can only play and review progress.
- Screen layouts, generated assets, animation, audio, touch controls, persistence, and history work across required device sizes; no new screen or region is a static screenshot.
- Grades 2–5 have not been brought into scope.

Founder feedback contract 01/10/2026: reuse Phase 1 completion gate; navigation/next question must await finite feedback callbacks plus visible result hold, never an arbitrary short timeout. Reduced motion skips motion but retains result hold; pause/resize must not strand the gate. Comparison scales start neutral and reveal tilt only after a correct choice. Basket drop areas cover the prop; no subtotal that reveals the answer. Canonical asset geometry and selected character remain shared.




## Gameplay: hai lượt, nghe lại và kéo thả

Game thường mới mặc định hai lượt; boss giữ cấu hình riêng. Chống trùng trên toàn miền biến thể hợp lệ của cấu hình từng mechanic (không giới hạn seed), loa gỗ cạnh bảng đề và thao tác chạm/kéo nhận mép dùng chung runtime Admin preview/client. Xem [hợp đồng gameplay](../../architecture/universal-practice-engine.md) và [nhật ký]( ../../CHANGELOG.md#four-gameplay-bugs-2026-10-05).
