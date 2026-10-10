> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3.3 — Copy-ready UI Mockup Generation Prompts

DL02 Núi dùng [contract cột cờ](measurement-mountain-dl02-contract.md), [concept V2](../../ui-mockups/phase3/measurement-mountain-dl02-concept-v2.png) và [prompt gốc/sửa](../../ui-mockups/phase3/measurement-mountain-dl02-concept-v2.prompt.md). Hai cột chung chân đế, upper safe area trống cho bảng đề, góc trái dưới dành avatar/Nene động. Concept chỉ bố cục/identity, không runtime/gallery; geometry do dữ liệu dựng chính xác.

DL01 Núi dùng [contract riêng](measurement-mountain-dl01-contract.md), [concept Alpaca V3](../../ui-mockups/phase3/measurement-mountain-dl01-concept-v3.png) và [prompt/reference sidecar](../../ui-mockups/phase3/measurement-mountain-dl01-concept-v3.prompt.md). Mockup chỉ tham khảo bố cục; production phải generate rời, không crop ảnh hoặc dùng làm gallery. Các trạm khác giữ prompt đã chốt.

## Cập nhật review 02/10/2026 — áp dụng cho package này

**Chốt mục tiêu theo Founder 02/10/2026:** Trò chơi bổ trợ bé học toán và tạo hứng thú; không bắt buộc phủ toàn bộ kiến thức lớp 1. Giữ sáu vùng/64 màn, ưu tiên bài đúng toán, vừa sức, dễ chơi và vui. Không thêm mechanic chỉ để lấp khoảng trống SGK; chỉ xác minh nội dung được dùng và các dẫn nguồn thực sự được nêu. Việc đối chiếu toàn bộ sách không còn là điều kiện triển khai. Các bước duyệt thiết kế, asset và Founder chơi thử vẫn giữ.

Đọc [implementation-plan.md](../../CHANGELOG.md#docs-migrated-implementation-plan-2026-10-02), [curriculum-level-map.md](curriculum-level-map.md), [screen-inventory.md](screen-inventory.md), [mechanic-contracts.md](mechanic-contracts.md), [content-admin-integration.md](content-admin-integration.md), [asset-reuse-matrix.md](asset-reuse-matrix.md) và [verification-and-release.md](verification-and-release.md) theo deliverable. Đây là draft review, không approval. 64 dòng/54 concept đã có, nhưng nội dung được chọn/thứ tự chơi/candidate mechanics chưa duyệt; 03.1 chưa complete.

Baseline thực tế: 3 avatar MVP selectable, 9 khóa; action coverage cho selectable set, không tự mở 12. Phone game landscape, portrait là rotate hint/continuity; không generate gameplay portrait mới. autoHints OFF, requirements ON độc lập; voice 3s chỉ khi hints ON; audio default browser theo Founder 02/10, AUDIO-001 OPEN. 03D practice-only, nf_009→03E; Admin bank publish không auto core placement. Xe buýt 03M và cinematic unlock 3.5s còn proposal; core reveal theo contract hiện có. Bản in trước 2026 có thể được áp dụng theo thông báo NXB; xác minh đúng source/bài/trang, không fabricate.


Use this package only after 03.1 has approved `curriculum-level-map.md`, `screen-inventory.md`, progression rules, and Full Screen Flow, and 03.2 has approved `02-client-ui-animation.md`. These are operational prompts, not a request for Antigravity to invent screens or motion.

## Inputs and reference roles

Read these project files directly:

- `docs/art-bible.md` — canonical illustration style, palette, linework and material rules.
- `docs/ui-mockups/CS_character_reference_sheet.png` — character design/style/proportion reference; specs and approved models govern runtime identity.
- `docs/ui-mockups/00A_home_landing.png` — current storybook world/style reference only.
- Approved Phase 1 `docs/ui-mockups/02_world_map.png` — six-region world overview only; never use an obsolete map version.
- Phase 1 `docs/ui-mockups/00C_loading.png` — inherited initial-loading style/layout only; reuse actual Phase 1 canonical loader assets, no new mockup needed if layout/behavior is unchanged.
- Approved Phase 1 `docs/ui-mockups/02_region_level_path.png` — Forest path-map reference after entering the region; use its interaction structure, not its pixels, for Phase 3 path variants.
- The Phase 1 mockup for each reused mechanic/result: `03_tap_and_count.png`, `03A_drag_and_drop.png`, `03B_number_line.png`, `03C_compare_balance.jpg`, `03D_sorting_eggs.png`, `03E_missing_number.png`, `03F_puzzle_gate.png`, `03G_friendly_boss.png`, `04_victory_screen.png`, `04B_summary_retry.png`, `05_remediation_quest.png`, and `07_adventure_journal.png`.
- `docs/FULL_SCREEN_FLOW.md` and the approved Phase 3 `screen-inventory.md` — screen IDs, states and transitions; never override these with visual invention.

**Reference distinction:** all images under ui-mockups are design/style/layout references. Identity specs and approved canonical model/family assets govern runtime continuity; the character sheet cannot override those assets. Art Bible governs style; UI mockups show composition and interaction intent. Different avatar frames/buttons/actors/backgrounds across mockups do not imply separate production assets. Backgrounds may be generated anew, and same-context layers/components are shared. Follow [shared workflow](../shared-asset-screen-workflow.md). Do not extract, crop, trace, paste, or use a screenshot as an image layer. The generated mockup is a new visual design/reference, not a shipped background or sprite.

## Global prompt prefix

Paste this prefix before each prompt below:

> Create a polished, original 2D chibi storybook game UI concept for *Math for Kids*, following `docs/art-bible.md`. Use the supplied character sheet for design/style guidance, warm chocolate-brown outlines, soft texture and palette; preserve Nene/each avatar identity from project specs and approved canonical models/families, not inconsistent UI drawings. The supplied UI images are layout/style references only: do not crop, trace, collage, or reproduce their pixels. This is a real game screen, not a web dashboard, not a poster, and not a full-screen illustration with controls baked into the background. Keep background, foreground set dressing, characters, gameplay objects, UI panels, labels, and controls visually separable in the composition. Avoid decorative text effects that float outside their sign/button. Vietnamese labels must be short, legible and inside their intended panel; prefer blank data slots for dynamic questions, answers, scores and names. Keep interactive objects visibly distinct and large enough for a child's finger. Show warm storybook materials and purposeful negative space. Deliver the requested screen only, no presentation mockup, device frame, watermark, extra screens, or invented features.

## Output/viewport rule for every prompt

For each approved layout, create desktop/tablet landscape 16:9 at 1920×1080 and a phone-landscape composition only when safe area/touch layout materially differs (16:9 or 20:9). Inherit the existing portrait rotate-device state; do not generate portrait gameplay/path layouts. Do not crop a mockup into production art. Add a companion text sidecar with prompt, screen ID/state, viewport, interaction annotations, dynamic-data placeholders, transition in/out, motion/reduced-motion notes, and exact referenced-file paths. Put approved outputs under `docs/phases/phase-03-grade1-expansion/mockups/`.

## Copy-ready prompts by screen/layout

### P3-M01 — `02/world-overview` six-region world map

> Design the Phase 3 world overview for Grade 1 with exactly six distinct lands: Rừng Số Học, Làng Phép Cộng, Dòng Sông Phép Trừ, Thành Phố Hình Khối, Đỉnh Núi Đo Lường, and Lâu Đài Thời Gian. Use the approved revised Phase 1 `02_world_map.png` as composition/style guidance; do not refer to the obsolete map composition. This view is only the world overview: show region landmarks and no level nodes/path. Make the forest the first/current land; show region state through clear, storybook-native landmark treatment, not floating text. The screen must support locked, available, current, and completed states as runtime variations. For Phase 1 compatibility, include a variant with only the forest active and the other five landmarks desaturated and visibly locked, with no button-like hover affordance. For Phase 3, show availability driven by progression; do not imply that all five regions unlock at once. Keep a clear enter affordance on available regions. Do not draw level cards or a region path on this overview.

Outputs: `p3_02_world_overview_phase1` and `p3_02_world_overview_phase3` in both approved viewport classes.

### P3-M02 — `02/region-level-path` separate map after entering a region; six art variants

**Tham chiếu bắt buộc — Founder sửa hướng mỹ thuật 05/10/2026:** Trước khi viết prompt hoặc generate đường Sông, phải mở và xem trực tiếp cả hai background đang dùng trong runtime:

- [Rừng Số Học — forest-path-panoramic.png](../../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.png) — bản PNG nguồn để tham chiếu; client tải [forest-path-panoramic.webp](../../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.webp).
- [Làng Phép Cộng — addition-village-path-tile.png](../../../apps/game/public/assets/phase-03/addition-village-path-tile.png), kèm [sidecar nền Cộng](../../../apps/game/public/assets/phase-03/addition-village-path-tile.prompt.md).

Hai nền là chuẩn trực tiếp về camera panorama ngang, tỷ lệ cảnh, chất liệu gouache/storybook có chi tiết và phân lớp xa–giữa–gần. Rừng/Cộng là chuẩn camera panorama ngang, chất liệu và tỷ lệ phong cảnh, không bắt buộc Sông cũng đi trên đất. Theo góp ý mới của Founder05/10/2026, Sông lấy **con sông lớn làm cảnh chính, cầu chạy ngang làm dải di chuyển phía dưới**. Mặt cầu rộng, trống, có phối cảnh phù hợp để runtime đặt node/bảng tên và cho bé/Nene đi trên cầu; nước nhìn rõ phía sau và dưới cầu. Giữ chiều sâu nhiều lớp, không đổi thành camera gameplay nhìn gần hoặc phóng đại node/nhân vật. Vị trí và độ uốn đường riêng Sông vẫn được phép theo layout Admin; không sao chép nguyên đường Rừng/Cộng. Background không chứa node, bảng tên, chữ, avatar/Nene hay UI; các thành phần ấy dùng component/asset runtime riêng. Landmark Sông ở overview và mockup path cũ không thay thế hai tham chiếu này. Tham khảo để tạo art độc lập, không crop/collage/extract pixel.

Generate one new composition for each region, while preserving the same navigation/component structure:

- `p3_02_path_forest` — forest identity; retain approved Phase 1 art where it is already accepted.
- `p3_02_path_addition_village` — warm village, joining/grouping motifs, no math answers baked into props.
- `p3_02_path_subtraction_river` — river/bridge environment with visual “taking away” cues, distinct from addition.
- `p3_02_path_shape_city` — friendly geometric city, plane shapes and solids readable by silhouette.
- `p3_02_path_measurement_mountain` — mountain/trail landmarks with honest length/height comparison cues.
- `p3_02_path_time_castle` — clock-tower/castle environment with clear time/calendar landmarks.

Deliverable phải ghi rõ **background-only** hay **full-screen UI mockup** trước khi chọn prompt. Sông ở gate hiện tại cần **background-only concept**, không phải mockup tổng hợp có node/nhân vật/HUD.

**Background-only — Founder 05/10/2026:** Khi yêu cầu là “background/nền map”, kể cả ảnh concept để review, chỉ generate phong cảnh môi trường và dải đường trống. Tuyệt đối không có header/title/banner/khung giấy, chữ/số, sao thưởng, sồi thưởng/counter, HUD, nút đóng/quay lại, node trạm/đĩa tròn/bảng tên/khóa/halo/badge, avatar, Nene, NPC hoặc boss. Không vẽ placeholder cho các phần này. Sao/sồi ở đây là biểu tượng thưởng, không phải lý do bỏ toàn bộ cây cối tự nhiên khỏi cảnh. Chừa khoảng trống bằng bố cục phong cảnh, không vẽ UI vào đó. Runtime ghép các asset/component riêng từ dữ liệu Admin. Prompt background chỉ reference hai nền runtime Rừng/Cộng; không đưa ảnh nhân vật hoặc full-screen UI làm reference cho job này. Mockup tổng hợp màn UI là deliverable riêng, chỉ tạo khi có yêu cầu rõ ràng; không dùng prompt tổng hợp để dựng background và không dùng ảnh tổng hợp làm texture nền.

Prompt tổng hợp dưới đây **chỉ dành cho yêu cầu full-screen UI mockup rõ ràng**, không áp dụng cho background-only:

> Show a separate region-level path map that appears only after the child enters the selected land from `02/world-overview`; it must not include the six-region overview. This image is one representative viewport slice, not a complete map: show a winding route that continues past the viewport edges, with no drawn start/end boundary, final-node composition, fixed total, or hard-coded list length. The runtime generates one ordinary node per ordered region-level record, adds repeatable path segments as needed, and scrolls/pans the full content. The current Addition Village API has 15 published placements and the approved Subtraction River plan has 15 stations; historical 10/12 allocations elsewhere are not current catalog limits. Counts and order come from Admin data, not UI/image limits. Show `locked`, `available`, `current`, and `completed` as illustrative runtime states without baking numbers, stars, labels or progress. If an example boss is shown, use a small flag attached to an ordinary node and mark the concept `isBoss: true`; do not make a giant special platform, do not fix the flag to node 10 or the route endpoint. Existing curriculum may keep boss as its final record, but code and art state must follow explicit metadata. Include a back-to-world control, selected avatar/Nene as separate actors, safe dynamic HUD space, and a subtle scroll-continuation cue. Create phone-landscape composition with touch-safe nodes/controls when it materially differs from tablet/desktop; inherit portrait rotate-state only.

### P3-M03 — approved new mechanic screens only

Run this prompt once per candidate that Phase 3.1 approves as a genuinely new layout. Never produce all candidates automatically.

> Create the new gameplay screen `[SCREEN ID + MECHANIC NAME FROM APPROVED INVENTORY]`. Its learning task and exact action are `[QUOTE THE APPROVED LEVEL/MECHANIC MATRIX]`. Show the full interaction area, selected child avatar, Nene support, question/data placeholder, controls, pause affordance, progress and feedback positions. Include visual states for idle/start, input, correct, incorrect-with-kind-hint, retry and completed. Keep the mathematical objects separately understandable and touch targets generous. Use only the screen's confirmed data and approved assets; do not invent question content, extra mechanics, scoring rules, or results. Show phone-landscape composition if the layout changes; portrait inherits rotate-state only. If the approved inventory maps this learning task to an existing 03–03G layout, do not generate a new screen.

The following five specific prompts give the initial interaction design for known Phase 3 gaps. Run one only if Phase 3.1 maps a real adopted-edition lesson to it and marks the layout `new`; otherwise record the reuse decision and do not generate that mockup.

### P3-M03H — Place value & number grid

> Design `03H — Bó chục và bảng số` for the exact two-digit-number/place-value objective copied from the adopted-edition level matrix. Represent bundles of ten and single units as distinct manipulable objects. A child action must visibly change the bundles/units and the linked two-digit numeral; if the objective is a number grid, the grid must have an age-appropriate number of visible cells and a clear selected path without embedding a fixed answer. Show idle/start, pick/place or grid selection, correct, gentle incorrect/reverse, retry and completed states. Nene points or encourages without covering the math object. Keep all numbers/questions as data slots. Do not show a carrying/regrouping method unless the cited lesson requires it.

### P3-M03I — Length measurement

> Design `03I — Đo độ dài` for the exact compare/estimate/measure objective in the adopted-edition matrix. Show a familiar object, a measurement tool/unit actually taught by that lesson, a clear zero/start marker, correct endpoint alignment, and a data-driven result slot. The child can estimate, then align/measure using large touch targets; no floating ruler or hidden origin. Show start, estimate, align/drag, correct, incorrect-with-kind-correction, retry and complete states. Keep object lengths and ruler tick spacing geometrically honest. Do not add centimeters or non-standard handspan units unless the cited lesson uses them.

### P3-M03J — Clock

> Design `03J — Đồng hồ` for the adopted lesson's exact time-reading objective. Show a large clean analog clock, a separately rendered hour hand with its pivot at the center, and only the additional hand/labels required by the textbook objective. Demonstrate asking for a data-driven exact-hour time, setting/reading the hand, a deterministic snap to the correct hour, calm incorrect feedback, retry and completed state. Do not teach minute precision if the mapped lesson only teaches exact hours. Avoid tiny minute labels or touch targets hidden beneath the hand.

### P3-M03K — Calendar

> Design `03K — Lịch và thứ trong tuần` for the exact calendar/weekday objective in the adopted-edition matrix. Use a simple, age-readable weekday strip or calendar grid that matches only the date range/operations taught. Show ordering days, selecting a requested day/date, and a dynamic prompt slot. Include idle, selection, correct, gentle incorrect, retry and complete states. Keep the calendar interaction separate from the analog clock screen: the child selects/navigates calendar cells, not clock hands. Do not invent month/date calculations beyond the mapped lesson.

### P3-M03L — Solids and spatial relations

> Design `03L — Hình khối và định hướng` for the exact simple-solid or position/direction objective in the adopted-edition matrix. Show distinct, mathematically recognizable solids (only those taught), separate from flat shapes, and an interaction such as selecting, placing, matching a view, or moving an object into the requested spatial position. Show idle, selected/dragged, correct snap, gentle incorrect return, retry and completed states. Keep front/behind/left/right/above/below cues unambiguous and consistent with the prompt. Do not use perspective distortion, hidden surfaces or arbitrary 3D rotation that changes how a Grade 1 child reads the object.

### P3-M04 — boss review and region variants

> Create the approved shared boss-review layout for `[REGION]`, using that region's own friendly character/obstacle/landmark and the approved chosen child avatar plus Nene. This is a gentle cooperative review, never combat or threat. Show the boss intro, one active question/action, progress across the review, calm incorrect hint, obstacle-clear moment and region badge/result handoff. Keep the interaction layout shared across regions unless `screen-inventory.md` explicitly approves a different layout. Generate a separate region composition for each of the six bosses only when the approved art/scene matrix calls for a genuinely distinct boss identity or environment; do not make six unrelated UI systems. The boss is the last already-counted node of the region. Dynamic question text and reward quantities remain runtime data.

### P3-M05 — `04/level-victory` and `04/region-complete`

> Show two related success states using the approved victory component system: (A) a normal level reward that returns to the correct region path, and (B) a region boss completion where the earned region badge reveals once, the child avatar and Nene celebrate, and the next route follows the approved prerequisite. Do not imply a new screen ID for B unless inventory approved it. Keep stars/reward/data separate from illustration. Use celebratory motion notes that describe staged star reveal, gentle bob/ringing, character happy pose, short confetti arc and reduced-motion equivalent; no constant glow or excessive flashes. Keep primary/secondary controls readable and inside their panels.

### P3-M06 — `04B/summary-retry`

> Extend the existing summary screen with selected region, level, skill feedback and the approved Mức 1/2/3 reporting. Show only incorrect questions inside the retry collection, while correctly answered questions remain in the positive summary. Design the no-errors state separately: celebrate and offer continue, with no empty or misleading retry button. Include a calm encouraging Nene/child pose, clear “Làm lại câu sai” and “Về đường chơi” actions, a scroll-safe mobile composition, and data placeholders for counts and names. Child/parent can review and retry but cannot edit question/game content.

### P3-M07 — `05/remediation` region/skill task

> Show the remediation quest launched from an actual recorded incorrect-answer queue. Make the linked region and skill recognizable and provide a short sequence indicator. Use an existing mechanic layout with the exact wrong questions only; do not invent new questions or alter the published blueprint. Show empty/completed/loading variants in the sidecar, not as separate page designs unless inventory says otherwise. Nene and the selected child avatar encourage without shame. Keep the return route explicit and preserve touch-readable controls.

### P3-M08 — `07/six-region-journal`

> Extend the existing adventure journal to six regions. Show an overview of region progress/badges, one detailed region history state with learning levels 1/2/3, and an empty/loading/offline state annotation. Preserve the storybook journal identity and existing child profile/avatar. Use clear data placeholders and short labels, no percentage-only judgement or competitive ranking. The retry action opens only recorded incorrect questions. Show phone-landscape section navigation that does not clip or become a tiny desktop dashboard; portrait uses the inherited rotate-state.

### P3-M09 — Admin metadata annotations on existing CMS layouts

> Annotate the existing Admin CMS screens `[16E / 17 / 17B AS APPLICABLE]` to include the approved Grade 1 region, topic/skill, level order, prerequisite, mechanic template, source reference, version and publication status. Keep Admin as the only role that creates/edits/deletes/hides/publishes game content. Show how a published item enters the corresponding player path only through approved core placement and released runtime capability and how hidden/deleted items leave new play while historical records stay intact. This is an annotation/redesign of existing Phase 2 CMS screens, not a second CMS. Do not invent fields or alter existing Phase 2 upload/review/security rules.

### P3-M10 — additional screens found in 03.1

If the approved `screen-inventory.md` contains any additional `new` layout not covered above, duplicate this prompt once for that exact screen:

> Design exactly screen `[ID]`, named `[NAME]`, for role `[ROLE]`, with entry `[ENTRY]`, exit `[EXIT]`, and states `[APPROVED STATES]` copied from `screen-inventory.md`. Its job is `[APPROVED USER GOAL]`. Follow the Art Bible and global prompt prefix. Show all states that change layout/affordance, plus desktop/tablet and phone compositions where materially different. Mark every reusable component, dynamic-data slot, touch target, motion cue, reduced-motion alternative, and asset need in the sidecar. Do not add unapproved screens or features.

## Required mockup manifest and gate

Create `mockup-manifest.md` listing each approved screen/state, prompt ID, exact output filename, viewport, source references, review status, and downstream asset consumers. Coverage must match `screen-inventory.md` 1:1 for all `change`/`new` layouts; a shared state can use an annotated state sheet if composition stays the same. Do not proceed to asset generation until Founder review accepts the design manifest/mockups. After that, repeat 03.4 → 03.5 → 03.6 per screen; do not require the whole-phase asset pack before code. Asset output follows approved canonical families rather than inconsistent mockup drawings.

### Concept Sông cập nhật — sông lớn và cầu ngang, Founder05/10/2026

Cảnh chính là con sông lớn; cây cầu chạy ngang phần dưới thay lối đất men bờ. Runtime đặt node trên mặt cầu và cho avatar/Nene di chuyển trên đó, dùng nguyên component node/bảng tên/hit area chuẩn. Mặt cầu phải đủ khoảng trống cho bảng dưới node và chân actor; lan can/trụ không che chúng. Cầu tiếp tục qua hai mép tile, nhịp ván/trụ/lan can và nước nối seamless, không bake hai đầu cầu, node hay nhân vật. Kiểm layout/hop theo mặt cầu bằng Admin preview trước publish; không ép dùng nhịp cao độ draft cũ nếu làm node nằm ngoài cầu. Thay đổi chỉ ở map path, không đổi ba background gameplay gần,15 trạm, kiến thức, mini game hoặc luật mở đảo. Đây là concept theo góp ý, chưa có ảnh mới/texture runtime/Canvas nghiệm thu.
