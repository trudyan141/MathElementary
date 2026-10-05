> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3.1 — Curriculum Inventory, Screen Delta, Flow, and Mockups

> **Scope/contract hiện hành — Founder điều chỉnh 04/10/2026:** đọc [audit source](catalog-source-audit-2026-10-04.md) và [Founder plan](founder-review-plan-2026-10-03.md). Scope 110 curated nodes (17 seed Rừng +93 mới), 17 preset legacy nâng cấp tương thích ngược +18 hồ sơ H1–M3; thử đủ 33 dạng bài; 03M có layout riêng, tổng dự kiến 20 layout. Gameplay/Admin 3.B đã có source nhưng Founder QA còn pending. Không chờ nghiệm thu toàn catalog trước khi dựng đảo: làm từng đảo trọn gói, bắt đầu Làng Phép Cộng; chốt mapping đảo, map/path, storyboard animation mở đảo và animation liên quan, mockup/asset review, implementation và handoff trước khi sang đảo tiếp. Founder QA được theo dõi ở 3.C/checkpoint và chưa xem thì không đánh dấu accepted. Việc làm đảo theo thứ tự này không tự áp đặt unlock/progression cho trẻ. Các bảng 64-row/54 concepts và baseline khác giữ để truy vết, không lấy làm scope mới.


## Cập nhật review 02/10/2026 — áp dụng cho package này

**Chốt mục tiêu theo Founder 02/10/2026:** Trò chơi bổ trợ bé học toán và tạo hứng thú; không bắt buộc phủ toàn bộ kiến thức lớp 1. Giữ sáu vùng/64 màn, ưu tiên bài đúng toán, vừa sức, dễ chơi và vui. Không thêm mechanic chỉ để lấp khoảng trống SGK; chỉ xác minh nội dung được dùng và các dẫn nguồn thực sự được nêu. Việc đối chiếu toàn bộ sách không còn là điều kiện triển khai. Các bước duyệt thiết kế, asset và Founder chơi thử vẫn giữ.

Đọc [implementation-plan.md](../../CHANGELOG.md#docs-migrated-implementation-plan-2026-10-02), [curriculum-level-map.md](curriculum-level-map.md), [screen-inventory.md](screen-inventory.md), [mechanic-contracts.md](mechanic-contracts.md), [content-admin-integration.md](content-admin-integration.md), [asset-reuse-matrix.md](asset-reuse-matrix.md) và [verification-and-release.md](verification-and-release.md) theo deliverable. Đây là draft review, không approval. 64 dòng/54 concept đã có, nhưng nội dung được chọn/thứ tự chơi/candidate mechanics chưa duyệt; 03.1 chưa complete.

Baseline thực tế: 3 avatar MVP selectable, 9 khóa; action coverage cho selectable set, không tự mở 12. Phone game landscape, portrait là rotate hint/continuity; không generate gameplay portrait mới. autoHints OFF, requirements ON độc lập; voice 3s chỉ khi hints ON; audio default browser theo Founder 02/10, AUDIO-001 OPEN. 03D practice-only, nf_009→03E; Admin bank publish không auto core placement. Xe buýt 03M và cinematic unlock 3.5s còn proposal; core reveal theo contract hiện có. Bản in trước 2026 có thể được áp dụng theo thông báo NXB; xác minh đúng source/bài/trang, không fabricate.


This is the required analysis/design package for Phase 3. It must be completed before asset generation. It updates the Phase 1 map and every client/Admin screen affected by the six-region curriculum.

## Read first

- `docs/MASTER_PLAN.md` §§3.4, 3.5, 6, 7, 12, and Appendix R; use the six-region level counts as approved scope.
- `docs/FULL_SCREEN_FLOW.md`, including Phase 1 screen inventory, Admin CMS screens, and this phase's screen-delta table.
- `docs/phases/phase-01-mvp-client/README.md` and all three Phase 1 work packages, especially the `02` map storyboard and responsive requirements.
- Grade 1 *Kết nối tri thức với cuộc sống* volumes/pages and the project's current seed/content definitions. Cite the actual source for each learning objective; do not fabricate textbook page references.
- `.agents/skills/game-ui-ux/SKILL.md`, `.agents/skills/chibi-art-director/SKILL.md`, and `.agents/skills/create-game-assets/SKILL.md`.
- `02-client-ui-animation.md` for the required behavior/motion contract, then `03-mockup-generation-prompts.md` for the operational prompt for every approved Phase 3 layout and state.

## A. Build the complete 64-level curriculum map

Create `curriculum-level-map.md` with exactly 64 rows, grouped by region and using these counts:

| Region | Count | Required curriculum range |
|---|---:|---|
| Rừng Số Học | 10 | Preserve actual ten seed objectives, including shapes/arithmetic/story/boss; topic/lesson verified from applied source |
| Làng Phép Cộng | 12 | Addition concept, within 10 and any mapped two-digit/non-regrouping scope; source topic/lesson must be verified |
| Dòng Sông Phép Trừ | 12 | Subtraction concept, within 10 and any mapped two-digit/non-regrouping scope; source topic/lesson must be verified |
| Thành Phố Hình Khối | 10 | Plane shapes, simple solids and spatial relations; source topic/lesson must be verified |
| Đỉnh Núi Đo Lường | 10 | Compare length/height, estimate and measure using textbook-specified units/tools; source topic/lesson must be verified |
| Lâu Đài Thời Gian | 10 | Read exact-hour times, weekdays and calendar tasks; source topic/lesson must be verified |

Each row must record: stable content ID; region and level order; core/boss type; exact learning objective; adopted SGK edition/volume/topic/lesson/page or authoritative source citation; prerequisites; question/answer blueprint and validation rule; Mức 1/2/3; mechanic template (`03`, `03A–03G`, or justified new template `03H–03L`); required reusable props/actor states; difficulty progression; success/retry/remediation behavior; estimated play duration; Admin create/edit/publish/version fields. Do not write all question text into mockup images. Dynamic values, labels, answers, and progression are runtime data.

The last level within each region's existing count is its boss review. Boss levels are already included in the 64; do not add six more levels. Map the existing ten Phase 1 seeds to the first ten Rừng Số Học rows; identify where data/content updates are needed without changing approved behavior silently.

**Edition and coverage gate:** Master Plan §1.3 retains old semester/topic tables only for traceability and marks them unverified; the former measurement-to-Topic-9, time-to-Topic-12, and 13-topic claims are not approved facts. [The official notice for Decision 3588](https://xaydungchinhsach.chinhphu.vn/quyet-dinh-so-3588-qd-bgddt-ve-bo-sach-giao-khoa-giao-duc-pho-thong-su-dung-thong-nhat-toan-quoc-119251227145448874.htm) confirms which book is selected nationwide for 2026–2027, but does not itself list the Grade 1 topic structure. A [publicly indexed older Toán 1 copy](https://sgkvn.com/lop-1-1/ket-noi-tri-thuc-voi-cuoc-song-3/toan-1-tap-hai-38.html) shows a different topic structure (for example, topic 9 is time/clock/calendar and topic 12 is absent); a third-party copy alone does not validate the applied source. [NXB notice 29/04/2026](https://www.nxbgd.vn/bai-viet/nha-xuat-ban-giao-duc-viet-nam-thong-bao-ve-viec-su-dung-sach-giao-khoa-nam-hoc-2026-2027) allows reuse of older printings outside its revised-title list; verify the exact eligible Toán 1 source rather than requiring a new 2026 printing. For content actually selected, check mathematical correctness and age suitability; verify volume/topic/lesson/page whenever making a specific textbook claim. Full textbook coverage is not required to approve the 64-row game list. Never copy older-edition topic numbers into the new matrix or assume the legacy 13-topic claim is correct without this source check. Check the scope of selected arithmetic, measurement, time and shape tasks as needed; uncertain tasks must be clarified before use. Do not require an exhaustive objective-to-level worksheet or add mechanics to fill textbook gaps.

## B. Screen/state delta against Phase 1 and Phase 2

Create `screen-inventory.md` with every reused, changed, and new screen/state. At minimum evaluate these impacts:

| Existing ID/system | Phase 3 effect to assess | Required result |
|---|---|---|
| `00C` Initial loading | Inherit Phase 1 boot/loading components and canonical art | Reuse loader, true progress and failure/cache/profile handling; load new region packs on demand, no new initial-loading image/family without a documented need. |
| `02` World Map | Six regions and stateful region/level navigation | Keep one map screen/engine if appropriate, but make two distinct sequential views: `world-overview` → enter an available region → `region-level-path?regionId=...`. Overview contains six region landmarks and no level nodes. Path view contains a scrollable route generated from the selected region's ordered level records, with reusable node and path-segment components. Phase 1 currently has 10 Forest records; Phase 3 currently allocates 10/12 records per region, but the renderer has no fixed count/endpoint. A node is marked boss only by `isBoss: true`, with a small flag marker. |
| `03`, `03A–03G` | Existing Phase 1 mechanics | Map all 64 levels to templates and identify gaps; these eight mechanics alone do not establish coverage for the Grade 1 extended curriculum. |
| `03H` Place Value & Number Grid (proposed) | Tens/ones, two-digit numbers, number-grid tasks | Add if the adopted level matrix includes these outcomes and no existing mechanic adequately represents bundles of ten, units and number-grid navigation. |
| `03I` Length Measurement (proposed) | Estimate, compare, align object to ruler/units, read length | Add if measurement tasks require accurate endpoint/zero alignment and unit reading beyond balance comparison. |
| `03J` Clock (proposed) | Set/read exact hour using a movable hour hand | Add if the curriculum matrix includes clock tasks. Keep hour/minute hand rules faithful to the cited lessons. |
| `03K` Calendar (proposed) | Weekday ordering, date lookup, yesterday/today/tomorrow where taught | Separate from clock mechanics because input model differs; add if present in the adopted book. |
| `03L` Solids & Spatial Relations (proposed) | Identify simple solids and reason about position/direction | Add if the matrix includes spatial relations/solid recognition that flat-shape Puzzle Gate cannot express. |
| `03G` Friendly Boss | Six region-end boss reviews | Determine whether one reusable boss scene can serve all regions via boss/obstacle/question data and region-specific assets. Add a new screen/state only if layout/interaction changes. |
| `04`, `04B`, `05`, `07` | Region completion, badges, remediation, six-region progress | Record exact deltas: region/level name, region badge, reward/progress, retry queue and history. Retain Mức 1/2/3 and child/parent read-only content permissions. |
| Phase 2 Admin `15A–17B` and `16E` | Grade 1 content authoring and library management | Ensure region/topic/mechanic/level order/source/version fields exist; assess whether new Admin states/pages are needed. Admin can review/edit/publish individual game content for any of the six regions. |
| Responsive/touch behavior | More region art, level nodes, and new mechanics | Define phone landscape plus portrait rotate-state, tablet, and desktop composition for every changed/new screen; touch must work without hover. |

Do not assume 64 unique page layouts. A level is a content instance, not automatically a new screen. Conversely, do not assume all Phase 3 work is only data: each region needs its own art direction, environment assets, map appearance, level-node treatment, interactions and animation; new mechanic layouts require screen IDs/mockups. If a genuinely separate region hub is needed after comparing it with the `02` level-path state, assign a new ID and document the reason rather than hiding it as an unspecified overlay.

The paragraph above reflects the original design proposal. After the 04/10/2026 catalog audit and implementation, source now contains renderers `03H–03M`; do not treat those IDs as still awaiting a yes/no implementation decision. This package now owns the per-island screen/map delta, learning tasks actually placed in that island, and any needed changes to the existing renderer contract. New or materially changed screens still require their own flow/animation contract and mockup before new asset/code work.

## C. Define the player and Admin flows

Document and diagram these end-to-end journeys in `FULL_SCREEN_FLOW.md`:

1. First entry in Phase 1: Bootstrap → `00C/initial-loading` → Landing → auth/profile → map showing six Grade 1 regions → choose Rừng Số Học → its scrollable level path, generated from the 10 current seed records → gameplay → victory or summary/retry → return to the same region path and position.
2. Phase 1 locked region behavior: the five unfinished regions are gray, visibly locked and unavailable; they do not respond like playable regions, do not open gameplay, and do not show an active hover/click affordance. Gentle background scenery may animate; locked nodes themselves remain still. Screen-reader/accessibility labels and optional parent explanation must report “chưa mở” without implying a broken button.
3. Phase 3 progression: `02/world-overview` → choose and enter a region made available by approved curriculum progression → short transition → its separate `02/region-level-path?regionId=...` → sequential levels → region boss as last counted level → badge/region-complete result → return to overview with saved progress. Define whether region entry is available immediately or depends on prior boss/prerequisite; derive it from the learning prerequisite map and record the chosen rule in Master Plan before code. The overview and path are two sequential views, never one combined map.
4. Incorrect-answer flow: result and retry queue contain only incorrect questions; maintain region, level, skill, Mức 1/2/3, and attempt history.
5. Admin flow: import/manual-create → attach Grade 1 region/topic/objective/mechanic/source → per-game review/playtest → edit/delete/publish/hide → approved core placement and released capability make that item appear in its region path; hidden/deleted items are excluded from new play but historical attempts/rewards remain.

## D. Screen storyboard and required states

The mockup and implementation inventory must cover these visual/interaction states, even when several states share one screen ID:

| Screen/state | Required visual states | Interaction/animation to show in mockup notes |
|---|---|---|
| `02/world-overview` | Six regions only: active/current/completed/locked; no level nodes | Phase 1: locked landmarks stay still and cannot be entered; subtle environment motion only. Entering the available region triggers a short transition to a different path-map composition. Phase 3 activation: brief desaturation-to-color reveal when progression unlocks a region, then normal enter feedback. Avoid constant glow. |
| `02/region-level-path?regionId=...` | Extendable, scrollable path for the entered region; node states locked/current/available/completed and optional boss flag; mobile landscape plus portrait rotate-state | Load selected region art and ordered level data after enter. Generate one ordinary node per record and extend the trail with reusable segments; no fixed count/end. `isBoss: true` adds a small flag to that node. Current node gets a quiet cue; completed nodes show earned state; locked nodes remain inert; selecting a level loads its blueprint. |
| Addition levels (`03A` or approved new template) | Start state, grouped quantities, drag/selection, correct, incorrect/retry, complete | Show groups joining and count changing; correct action merges/snaps; incorrect action returns safely with a hint; numbers/answers stay dynamic. |
| Subtraction levels (`03A`/`03B` or approved template) | Start state, quantity removal, answer, retry, complete | Show objects leaving a group or backward movement with count updating; incorrect move reverses gently; art must make “bớt đi” visibly different from addition. |
| Shape levels (`03D`/`03F` or approved `03L`) | Plane-shape/solid recognition, select/drag/fit/position, correct/retry, complete | Shape silhouettes and solids remain identifiable/touchable; correct fit has a clean snap/opening; spatial relation is represented by object position, not a misleading 3D illusion. |
| Place-value/two-digit levels (`03E` or approved `03H`) | Tens/ones, number-grid navigation, number composition, correct/retry/complete | Bundles of ten and single units remain visually distinct; movement updates both representation and dynamic number. |
| Measurement levels (`03C` or approved `03I`) | Compare, estimate, align/place unit, read result, retry/complete | Show start/end anchors and repeated non-standard units or ruler only when the cited textbook objective requires it; geometry must be honest and answers data-driven. |
| Clock levels (approved `03J`) | Clock face, set/read exact hour, correct/retry/complete | Movable hand pivots at the clock center; hand state corresponds deterministically to the target hour; touch target does not obscure labels. |
| Calendar levels (approved `03K`) | Weekday ordering/date lookup/calendar navigation, correct/retry/complete | Calendar cells and weekday sequence are data-driven; only show month/date complexity included in the cited lesson. |
| Boss level (last node in every region) | Friendly intro, active multi-question state, obstacle progress, wrong-answer hint, clear/reward, retry/exit | Boss never attacks/scares the child. Correct answers visibly resolve the region obstacle; wrong answers preserve progress and invite retry; region badge is awarded exactly once. |
| `04`/region complete | Normal level win vs region-end win; reward/badge state | Region completion has a distinct short celebration; badge reveals once, avatar/Nene celebrate, then the child can return to map or continue by approved prerequisite. |
| `04B`/`05`/`07` region-aware | Mixed region history, retry queue, six-region progress, empty/loading/offline states | Counters use stored data; retry contains only incorrect questions; progress survives hidden/deleted content and sync. |

For every storyboard record enter/idle/focus-or-hover/press/touch/drag/correct/incorrect/complete/exit, required asset IDs, data binding, audio cue, reduced-motion behavior and mobile composition. Each animation must map to a sprite/pose/frame or a named Phaser component tween/state change, not remain prose-only.

## E. Mockup work

After this inventory and motion contract are approved, use [03-mockup-generation-prompts.md](03-mockup-generation-prompts.md) as the required prompt catalog. The instructions below define its coverage and review gate; they are not a substitute for its copy-ready prompts.

- Review `docs/ui-mockups/02_world_map.png` as the six-region `world-overview` only. If it fails the approved Phase 1 state, create a revised mockup and update its manifest. Keep five regions locked and show no level nodes/path. Require landscape path mockups and inherited portrait rotate-state references under `docs/ui-mockups/`; each is a representative scrollable slice, with continued trail at the viewport edges, no fixed count/endpoint, and one flag example on an ordinary boss node. Do not draw all 64 level cards on the overview or combine both map views in one image.
- Create Phase 3 mockups under `docs/phases/phase-03-grade1-expansion/mockups/` for each genuinely new layout/state: map with six implemented regions; region-specific level path states; any approved `03H–03L` mechanic; boss variation only if it changes composition; region-complete/victory state; Admin changes only if the existing CMS layout cannot represent the data.
- The five newly active regions each need a mockup/reference state showing environment palette/material/landmarks. Use the same map/level-path component structure while varying region art and props.
- For each mockup provide a prompt/source sidecar, exact IDs/states, viewport, data placeholders, interaction annotations, animation callouts, transition in/out, and links to referenced assets. Text, numbers, question content, and results remain live data, never embedded as image text.
- Include phone landscape plus portrait rotate-state, tablet and desktop variants when layout materially changes. Show safe areas, scroll/pan behavior, node touch sizes and selected/locked/completed/current states.

## Deliverables and gate

- `curriculum-level-map.md`: exactly 64 traceable play-level rows (10/12/12/10/10/10); existing 10 seeds mapped to Rừng Số Học; six boss levels included.
- `screen-inventory.md`: all existing IDs marked reuse/change/new; exact player/Admin screen-state delta and rationale; candidate mechanics resolved.
- Updated Master Plan + Full Screen Flow with approved counts, map states, progression rules, IDs, and navigation diagrams.
- Reviewed mockups and prompt/source notes for all genuinely changed/new layouts, including the six-region overview and landscape path viewport samples and inherited portrait rotate-state references. Path mockups must show continuation/scroll and cannot define total count or endpoint; boss is a data-driven flag.
- `mockup-manifest.md` mapping every changed/new screen layout and required region variant 1:1 to an approved prompt, image, viewport and downstream asset consumer.
- Mobile/tablet/desktop screen matrix and interaction-state matrix.
- Content correctness review against cited Grade 1 source and founder review of the complete screen/curriculum delta.

**Gate:** do not approve Phase 3.2 animation-contract work or Phase 3.3 mockup generation until the 64-row mapping, flow, IDs, region progression, and candidate mechanic decisions are approved. Do not start Phase 3.4 asset generation until the animation contract and all required mockups are complete and approved. If a selected task is uncertain or its prerequisite rule is missing, record and resolve that gap before using it; do not invent textbook citations. Missing page references alone do not block the whole phase when no exact textbook claim is made.

## Delivery handoff after the design gate

Before the first Phase 3 asset job, map whole-phase screen/animation/64-level consumers to canonical shared/Phase 1 IDs (`reuse/extend-family/new`) using [shared workflow](../shared-asset-screen-workflow.md). UI references only convey style/layout; approved assets define runtime components/identity. Assets for later screens remain planned. Repeat 03.4 → 03.5 → 03.6 per screen/view/region variation; generate gap → review → code → run server for Founder manual QA → fix/accept. Whole-phase asset/flow coverage is the completion gate.
