> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3.6 — Grade 1 Content, Scenes, and Animation

Lịch sử triển khai/kiểm chứng xem [Nhật ký dự án](../../CHANGELOG.md); không append log vào đặc tả này.

> **Scope/sequence hiện hành 04/10/2026:** gate 3.A source audit đã xong; đang 3.B gameplay/legacy compatibility, sau đó 3.C Admin manual QA, 3.D mapping 110 node, 3.E từng đảo và 3.F tích hợp. Các số 64/54, 03D practice-only, 03M proposal và map-first bên dưới là baseline lịch sử đã được thay thế tại các điểm này. Giữ đầy đủ yêu cầu per-screen art/asset/Founder QA. Source baseline 17 preset/14 layout/13 mechanic; đích 35 hồ sơ draft, thử đủ 33 công thức, H–M sáu layout mới gồm bus riêng. Xem [audit](catalog-source-audit-2026-10-04.md) và [handoff hiện hành](../../CHANGELOG.md#log-0106).


## Cập nhật review 02/10/2026 — áp dụng cho package này

**Chốt mục tiêu theo Founder 02/10/2026:** Trò chơi bổ trợ bé học toán và tạo hứng thú; không bắt buộc phủ toàn bộ kiến thức lớp 1. Giữ sáu vùng/64 màn, ưu tiên bài đúng toán, vừa sức, dễ chơi và vui. Không thêm mechanic chỉ để lấp khoảng trống SGK; chỉ xác minh nội dung được dùng và các dẫn nguồn thực sự được nêu. Việc đối chiếu toàn bộ sách không còn là điều kiện triển khai. Các bước duyệt thiết kế, asset và Founder chơi thử vẫn giữ.

Đọc [implementation-plan.md](../../CHANGELOG.md#docs-migrated-implementation-plan-2026-10-02), [curriculum-level-map.md](curriculum-level-map.md), [screen-inventory.md](screen-inventory.md), [mechanic-contracts.md](mechanic-contracts.md), [content-admin-integration.md](content-admin-integration.md), [asset-reuse-matrix.md](asset-reuse-matrix.md) và [verification-and-release.md](verification-and-release.md) theo deliverable. Đây là draft review, không approval. 64 dòng/54 concept đã có, nhưng nội dung được chọn/thứ tự chơi/candidate mechanics chưa duyệt; 03.1 chưa complete.

Baseline thực tế: 3 avatar MVP selectable, 9 khóa; action coverage cho selectable set, không tự mở 12. Phone game landscape, portrait là rotate hint/continuity; không generate gameplay portrait mới. autoHints OFF, requirements ON độc lập; voice 3s chỉ khi hints ON; audio default browser theo Founder 02/10, AUDIO-001 OPEN. 03D practice-only, nf_009→03E; Admin bank publish không auto core placement. Xe buýt 03M và cinematic unlock 3.5s còn proposal; core reveal theo contract hiện có. Bản in trước 2026 có thể được áp dụng theo thông báo NXB; xác minh đúng source/bài/trang, không fabricate.

**Update 04/10 theo yêu cầu Founder:** source hiện có 18 placement Rừng và đảo Cộng 19 placement; overview đặt Cộng ở vị trí kế Rừng và mở Cộng sau khi xong đủ Rừng. Đảo gồm five profile A02–A06, BossRun Sư Tử Vàng 10 lượt, background/path riêng, badge táo thưởng, sound chime, reveal một lần/reduced-motion. Detailed state/source QA ở [bàn giao đảo](../../CHANGELOG.md#docs-migrated-addition-village-delivery). Game/Web typecheck PASS; Founder Canvas/art/modal-thumbnail QA pending; không browser tự động.


## Read first

- Approved Phase 3.1 `curriculum-level-map.md`, `screen-inventory.md`, Phase 3.2 animation contract, Phase 3.3 mockups, and updated `docs/FULL_SCREEN_FLOW.md`.
- Whole-phase consumer plan, reviewed assets for the current screen from 03.4/03.5, and Phase 1/shared canonical manifests. Later screen assets may still be planned.
- `docs/MASTER_PLAN.md` Grade 1 region scope, Phase 2 Admin contract, and Phase 1 scene/component/responsive requirements.
- Relevant skills: `game-ui-ux`, `chibi-art-director`, `create-game-assets`, Phaser `scenes`, `sprites-and-images`, `loading-assets`, `animations`, `input-keyboard-mouse-touch`, `tweens`, `particles`, and `scale-and-responsive`.

## Delivery loop — one screen/view at a time

Follow [shared workflow](../shared-asset-screen-workflow.md). For each item/view below, reuse shared canonical IDs/files, generate only its missing assets with 03.4, pass its 03.5 review, then code it completely. Run appropriate checks and dev server; provide URL/entry/state for Founder manual review. Fix/accept it before moving on, recording asset IDs/revisions, checks, viewports/inputs reviewed and feedback in screen inventory/handoff. No autonomous browser/Chrome/browser subagent testing without explicit Founder permission. Whole-phase coverage is the completion gate.

Inherit Phase 1 `00C` initial loading, real progress/failure/cache/profile handling and minimal bootstrap pack; new regional packs load on demand. Same avatar frame/UI/models/actions/token/props/rewards/backgrounds in the same context reuse approved families even if mockups differ. Generate new background layers or justified variants where necessary, not one per level.

## Implementation dependency order

1. **Extend map `02` one view at a time (review/run/accept overview, then path/each region variation):** implement two mutually exclusive sequential views: `world-overview` (six region landmarks, no level nodes) → enter transition → `region-level-path?regionId=...` (a separate map view for the selected region, with its own environment and ordered level data). Generate one ordinary node per level record, repeat modular path segments to fit the route, and scroll/pan the content; do not hard-code 10/12 nodes, total count, or a terminal endpoint in the renderer. Phase 1 currently has 10 Forest records and Phase 3 currently has 10/12 per region, but those are catalog contents, not UI limits. A boss marker is a small flag shown only for the record with `isBoss: true`; current curriculum may place that record last, but do not infer the marker from array index or use a separate oversized node. The path view has a back-to-overview control. Locked landmarks remain inert; state styling, pan/scroll and transitions work on touch and mouse.
2. **Build reusable level progression:** generate one ordinary node per ordered region-level record; repeat route segments and scroll/pan based on the actual catalog length, without a fixed node-count or endpoint limit. Bind locked/current/available/completed state and progress to data; add a separate small flag only when normalized level metadata has `isBoss: true`. Current 10/12/12/10/10/10 counts remain the curriculum scope, not renderer limits. Unlock levels sequentially inside each region and apply only the approved inter-region prerequisite rule. Preserve progress/scroll position through existing APIs/offline queue and virtualize offscreen node objects for very long paths if required. Do not hardcode 64 separate scenes.
3. **Implement curriculum data:** create/validate all 64 reviewed blueprints from the approved matrix. Map each of the existing 10 Phase 1 seeds to the first ten forest levels. Keep prompt values/answers, hints, Mức 1/2/3, objective, progression and locale data separate from layout/assets.
4. **Reuse and extend mechanics:** first route each level through `03`, `03A–03G`. Treat `03H` place value/number grid, `03I` length measurement, `03J` clock, `03K` calendar, and `03L` solids/spatial relations as candidates only. Add/change/reuse each only after Phase 3.1 maps actual adopted lessons and proves the interaction need. Each approved mechanic accepts data/configuration, validates answers deterministically, exposes correctness/retry events, supports pause/resize/touch, and can be previewed in Admin.
5. **Implement region bosses:** current curriculum design assigns the boss to the final level in each region's content count; store boss identity explicitly as `isBoss: true`. Configure region-specific boss/obstacle/art/questions/reward while reusing common boss logic where appropriate. The path renderer marks the flagged ordinary node with a small flag and does not infer boss from position. On success, grant the badge/reward once, unlock the next approved progression state, and show the region-completion animation; prevent duplicated rewards on retry/offline sync.
6. **Update shared results/history:** `04` displays actual level reward and region badge; `04B` summarizes correct/incorrect skills with Mức 1/2/3 and retries only wrong questions; `05` builds remediation from the selected errors; `07` reports progress across all six regions and preserves attempt history. Keep copy age-appropriate and player editing forbidden.
7. **Connect Admin publication:** Grade 1 games created/imported by Admin carry region/topic/learning outcome/mechanic/level source/version/status. Only published, approved core placements with released runtime capability are available to new campaign play; hidden/deleted items disappear from new selection while attempts, stars, and rewards remain historically visible. Edits create an appropriate version and must not mutate completed attempt snapshots.
8. **Implement motion/audio:** every new region screen, level node, mechanic, boss, completion and error/success response follows its screen storyboard and consumes reviewed assets. Use concise, non-punitive correct/try-again feedback; reduced-motion and mute/audio-fallback states remain functional.
9. **Responsive pass:** implement and review phone landscape plus portrait rotate-state, tablet landscape plus rotate-state continuity and desktop for each changed/new state. Keep touch targets large and visible, preserve safe areas, avoid clipped text, and never require hover. Background/foreground composition and map navigation adapt deliberately; don't only scale the desktop canvas.

## Grade 1 progression/data invariants

- Exactly 64 core level entries per approved scope: 10 forest, 12 addition village, 12 subtraction river, 10 shape city, 10 measurement mountain, 10 time castle. Six boss levels are the final level in each region and are included in these counts.
- Region completion and level unlocks are idempotent across refresh/offline retry. Never award the same level/boss reward twice for duplicate `attemptId` sync.
- The child can play and retry; parent/child can inspect reports; only Admin creates/edits/deletes/hides/publishes content.
- The same `chosenAvatarId`, Nene identity, reward style and UI components persist across all six regions.
- Admin preview runs the same blueprint/mechanic renderer as child play, while preview actions never write a real child's progress/rewards.

## Deliverables and acceptance gate

- Fully playable six-region map and approved progression flow with all 64 levels present and traceable to `curriculum-level-map.md`.
- Complete Grade 1 play loop across all approved mechanics, boss reviews, results, wrong-answer remediation, persistence/offline sync and Admin preview/publication.
- At phase completion, no missing/placeholder assets; manifest resolves every required asset and animation key. Per-screen code began after its own art review, without waiting for unrelated future packs.
- Per-screen Founder QA/acceptance evidence and regression checks for affected shared-asset consumers; `implemented-awaiting-Founder-QA` is not accepted.
- Responsive review evidence for every changed/new screen across required viewports and touch/mouse interaction.
- Curriculum mapping/answer validation review, Admin role/access review, historical data/reward preservation review, and full-flow review from new account through completion of each region.
- Update Master Plan, Full Screen Flow, screen inventory, content/asset manifests, and README links when approved screens, data fields, or decisions change.

Do not expand Grades 2–5 in this package. Phase 3 completion means the agreed six-region supplementary game is delivered, not certification of full Grade 1 knowledge; required regions, Admin workflows, content rows, bosses, results, responsive views and flows still need acceptance.

## Handoff gameplay after overnight request — 04/10/2026

Founder authorized completing all remaining3.B gameplay before manual review. [Report](reports/phase-3b-manual-handoff-2026-10-04.md) is the current implementation handoff:49 Admin choices,35 core profiles,22 scene keys,18 H–M modes and33 exercise routes available to try. New gameplay/shared schema/Admin source and canonical assets delivered; Web/Game typecheck pass. All screens remain implemented-awaiting-Founder-QA. Current next action is Founder manual config/QA and fixes; do not infer approval to build islands, publish trials or allocate110 nodes from this delivery.

## Đường đi riêng theo đảo — Founder 05/10/2026

Mỗi đảo được có hình dáng path, khoảng cách trạm, nhịp cao độ và bước nhảy riêng để đa dạng theo địa hình. Chỉ component node, bảng tên dưới node `(0,80)`, kích thước, typography, hit area và quy cách mỹ thuật phải đồng nhất theo AGENTS §22. Không ép toàn bộ map dùng bước ngang 260px của Rừng.

Làng Phép Cộng hiện dùng `REGION_PATH_CONFIGS.addition_village`: trạm đầu x=270, bước ngang290px, nhịp y ở canvas cao1080 là `[680,620,710,580,670,590,460,580,470,360,690,580,700]`, lặp theo catalog và co theo chiều cao; đuôi cuộn300px. `layoutPath(catalog,height,regionId)` và `pathWidth(levels,regionId)` cùng chọn cấu hình vùng khi vào đảo, resize hoặc revalidate catalog. Bé vẫn nhảy tới đúng tọa độ node bằng hop component chung, có reduced motion. Giữ catalog/revision/placement Admin hiện hành; sửa đường đi không thay nội dung game hay đáp án.

Reuse toàn bộ asset hiện có; không ENV, key, schema hoặc migration mới. Founder manual QA hình dáng đường đi, khoảng cách, cuộn cuối tuyến, resize và bước nhảy còn pending. Gallery fingerprint tự invalidation theo source Game; không tự browser capture.
