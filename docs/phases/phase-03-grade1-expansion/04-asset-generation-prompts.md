> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3.4 — Production Asset Prompt Book (Shared Families, Per Screen)

## DL02 Núi — sân Alpaca và cột cờ

Đọc [contract DL02](measurement-mountain-dl02-contract.md#kiểm-kê-asset-và-phần-thiếu) và [concept/prompt V2](../../ui-mockups/phase3/measurement-mountain-dl02-concept-v2.prompt.md). Family canonical `measurement_mountain_garden`: mountain_garden_bg, mountain_pole(cap/body/base/ground+top anchors), mountain_flag(dây/attachment), npc_mountain_alpaca_flag_actions(hand/feet anchors, identity v2). Tạo độc lập sau gate concept, props/action alpha, nền không bake cột/NPC/UI; không xoay ván hoặc dùng boss UI marker làm cờ. Prompt production/registry nằm cạnh PNG runtime trong shared family, không giả đã có asset từ concept; các consumer DL06–10 kiểm fit trước reuse.

## DL01 Núi — sân xưởng Alpaca Bông

Đọc [contract DL01](measurement-mountain-dl01-contract.md#5-asset-cần-làm-cho-đúng-cảnh), canonical family `measurement_mountain_workshop` trong shared registry và [phase manifest](asset-manifest.json). Copy-ready prompt nằm cạnh từng production PNG: `mountain-workshop-bg-v1.prompt.md`, `mountain-worktable-v1.prompt.md`, `mountain-plank-v1.prompt.md`, `mountain-wool-cart-v1.prompt.md`, `npc-mountain-alpaca-actions-v1.prompt.md`. Giữ nguyên ảnh AI và alpha; ván cap/body dùng texture frames từ production file, Alpaca dùng receive/place/support anchors. Bối cảnh không bake actor/UI/đồ chơi vào nền. Không sinh đồ của các trạm sau hoặc crop concept làm runtime; trạng thái review/art/Canvas chỉ ở nhật ký Núi.

> 05/10/2026 — Bổ sung action: `orchard_cart_body` v2 + `orchard_cart_wheel` cho av_008/av_015; `white_rabbit_carry_tray` cho av_009. Prompt chính xác ở sidecar shared cùng tên. PNG copy nguyên từ generator. Reuse `puzzle_gate_leaf` cho cổng tiệc và `phase3_bundle_tie` cho nơ, không generate trùng canonical. Hai draft body edit còn halo đã loại; alpha residue của bản chọn ghi edgeValidation, chưa art-approved.

> **Cập nhật runtime Cộng12 trạm04/10/2026:** đã nối source theo yêu cầu làm toàn gói. Xem [bàn giao hiện hành](../../CHANGELOG.md#docs-migrated-addition-village-runtime-handoff-2026-10-04), shared registry và prompt sidecar cạnh từng PNG; các draft/rejected bên dưới giữ lịch sử. Founder Canvas/art QA và gallery mới pending, không art-approved.

## Làng Cộng12 trạm — asset gap mẫu av_005, Founder xác nhận04/10/2026

Theo [mô tả12 trạm](addition-village-gameplay-review-2026-10-04.md), Founder xác nhận tiếp tục phương án này. Generate phần thiếu của mẫu Giỏ quà của thỏ trước khi code tiếp. Reuse `arithmetic_orchard_bg`, `wicker_basket`, `tree_apple`, number glyph/socket, selected avatar/Nene. Đã xem PNG canonical nền/giỏ/thỏ. Không thay ảnh cũ hoặc dùng mockup pixels. Hai asset mới dưới đây còn chờ visual QA; chỉ đăng ký file được kiểm thực tế.

- `orchard_supply_tray` v1: một khay gỗ nông rỗng, góc nhìn hơi từ trên xuống phù hợp giỏ canonical, lòng khay rộng đặt5 táo runtime có khoảng cách, thành thấp không che số lượng. Chibi Storybook, nét nâu `#5C3D2E`, matte pastel, transparent alpha, tâm khay rõ. Không quả/số/chữ/ô đáp án bake sẵn, không3D/bóng nhựa/viền đen. Dùng av_005; reuse cho av_002 nếu góc nhìn phù hợp.
- `white_rabbit_orchard_actions` v1: sheet2×2 cùng model `white_rabbit_npc` canonical, mỗi ô cùng kích thước/baseline/pivot chân và chiều cao, alpha sạch. Trái trên idle nhìn giỏ, phải trên blink, trái dưới hai tay đưa ra nhận giỏ, phải dưới vui hai tay ôm quanh khoảng trống đặt giỏ runtime. Không bake giỏ/quả vào actor, không thêm áo hoặc đổi khuôn mặt/lông/tai. Khung nhận/vui là pose riêng thật, không gọi tween ảnh đứng là action. Chibi Storybook pastel viền `#5C3D2E`, không text/grid/3D/black outline. Ref là PNG actor canonical thực tế; không phải mockup. av_005 dùng trước; màn sau chỉ reuse nếu đúng hành động.

Các asset cho cân/khay mười/bánh/picnic/cổng/khóa vỡ còn planned; không generate toàn đảo trước nghiệm thu mẫu đầu. Không tự mở browser hoặc chụp gallery; ảnh default runtime mới chỉ thực hiện sau code và có quyền/manual QA.

## Cập nhật review 02/10/2026 — áp dụng cho package này

**Chốt mục tiêu theo Founder 02/10/2026:** Trò chơi bổ trợ bé học toán và tạo hứng thú; không bắt buộc phủ toàn bộ kiến thức lớp 1. Giữ sáu vùng/64 màn, ưu tiên bài đúng toán, vừa sức, dễ chơi và vui. Không thêm mechanic chỉ để lấp khoảng trống SGK; chỉ xác minh nội dung được dùng và các dẫn nguồn thực sự được nêu. Việc đối chiếu toàn bộ sách không còn là điều kiện triển khai. Các bước duyệt thiết kế, asset và Founder chơi thử vẫn giữ.

Đọc [implementation-plan.md](../../CHANGELOG.md#docs-migrated-implementation-plan-2026-10-02), [curriculum-level-map.md](curriculum-level-map.md), [screen-inventory.md](screen-inventory.md), [mechanic-contracts.md](mechanic-contracts.md), [content-admin-integration.md](content-admin-integration.md), [asset-reuse-matrix.md](asset-reuse-matrix.md) và [verification-and-release.md](verification-and-release.md) theo deliverable. Đây là draft review, không approval. 64 dòng/54 concept đã có, nhưng nội dung được chọn/thứ tự chơi/candidate mechanics chưa duyệt; 03.1 chưa complete.

Baseline thực tế: 3 avatar MVP selectable, 9 khóa; action coverage cho selectable set, không tự mở 12. Phone game landscape, portrait là rotate hint/continuity; không generate gameplay portrait mới. autoHints OFF, requirements ON độc lập; voice 3s chỉ khi hints ON; audio default browser theo Founder 02/10, AUDIO-001 OPEN. 03D practice-only, nf_009→03E; Admin bank publish không auto core placement. Xe buýt 03M và cinematic unlock 3.5s còn proposal; core reveal theo contract hiện có. Bản in trước 2026 có thể được áp dụng theo thông báo NXB; xác minh đúng source/bài/trang, không fabricate.

This file is the canonical prompt source for Phase 3 art. Use it only after Phase 3.1 screens/flow, Phase 3.2 animation contract, and Phase 3.3 mockups are approved. If a mockup, screen ID, animation or consumer changes, update the animation contract, prompt, and manifest before generating replacement art.

Apply [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md). Inventory the whole phase before generation; then use this book → 03.5 review → 03.6 implementation/run/Founder QA for each screen/view/region variation. No whole-phase asset-first gate.

## Required project context and reference map

Before every generation batch, read:

1. `docs/art-bible.md` for canonical palette, material, silhouette, outline, texture and style constraints.
2. Master Plan Appendix K/Nene identity specs and approved canonical model references; `docs/ui-mockups/CS_character_reference_sheet.png` is a design/style reference, not authority over approved assets.
3. Approved Phase 1 identity and shared assets from `apps/game/public/assets/` and their prompt sidecars/manifests. Reuse by ID; do not regenerate the same identity because it appears in a new region.
4. Approved Phase 3 mockups and sidecars under `docs/phases/phase-03-grade1-expansion/mockups/`. The exact mockup path and UI role must be written into every new asset sidecar.
5. `docs/FULL_SCREEN_FLOW.md`, Phase 3 `screen-inventory.md`, `curriculum-level-map.md`, and `mockup-manifest.md` for consumers, states, responsive crop/safe areas and level rules.

### What each reference is allowed to do

| Reference | Use it for | Never use it for |
|---|---|---|
| Art Bible | Style, palette, outline, texture, shape language | Inventing characters or screen layout |
| Character sheet / ui-mockups | Design/style/layout references; identity proposals checked against specs/models | Cropping sprites or overriding approved canonical identities/families |
| Approved UI mockup | Position, visual scale, negative space, interaction context, color/material fit | Runtime background; extracting/cropping buttons, characters, props, effects, text or panels |
| Phase 1 approved asset | Reuse continuity, proportions, existing animation identity | Unreviewed recolor/remix that changes identity |
| SGK/curriculum matrix | Learning object, geometry and age-appropriate learning context | Decorative text baked into an image; unsupported claims |

**Production rule:** every animated or interactive visual must be its own reusable image/sprite/atlas frame or explicit code-rendered component. Never fake Nene movement by translating a flattened UI mockup, and never use a full-screen mockup as the scene background. Background art may be generated anew as layered parallax planes, not necessarily matching mockup details. Share layers where context/camera matches; record justified variants. Avatar frames, buttons, Nene/hero actions, tokens/props and reward art reuse canonical IDs/files across Phase 1/3 even if mockup drawings differ.

## Universal prompt prefix — append to every asset job

> Generate a production-ready, original 2D game asset for *Math for Kids*, strictly following `docs/art-bible.md`. Preserve the exact approved identity of Nene/each avatar by using that actor’s approved model reference and canonical shared asset ID, with Master Plan identity specs. UI mockups/character sheet are design/style/layout references only and cannot override approved families. Use the approved mockup `[EXACT MOCKUP PATH]` only to understand scale, palette and screen placement; do not copy, crop, trace, collage, or reproduce its pixels or any embedded text. This is an independent runtime asset, not a screenshot. Separate the requested subject cleanly from every other object. No text, watermark, UI, border, shadow cut-off, extra limb, extra character, invented costume, or scene elements unless the asset brief explicitly requests them. Match the asset's declared canvas size, transparent/opaque requirement, anchor/pivot, safe padding and view direction. Output a clean alpha PNG when requested and preserve crisp readable silhouettes at the intended mobile display size.

Replace the placeholders with the asset row's details. Generate only 1–3 related assets per batch; inspect consistency and revise before continuing.

## Asset groups and copy-ready prompt blocks

Generate only entries marked required in the approved `asset-manifest.json`. Do not generate speculative art for unapproved `03H–03L` candidates.

### Minimum known Phase 3 asset inventory

These are asset families already implied by the six-region map/flow. In Phase 3.1/3.3, expand each required family into exact file IDs and mark it `reuse`, `generate`, or `not-needed` with evidence. The five rows marked as new-region art are required unless the approved mockup/art review explicitly proves that a layer is unnecessary. The exact mechanic props/actor frames depend on the approved 64-row matrix and Phase 3.2 animation contract; they cannot be guessed from region names.

| Region | Landmark asset ID | Far layer ID | Midground IDs | Foreground IDs | Boss context / reward IDs |
|---|---|---|---|---|---|
| Rừng Số Học | `region_forest_landmark` — reuse approved Phase 1 identity | `region_forest_bg_far` — reuse unless approved defect | `region_forest_bg_mid` — reuse/extend only as needed | `region_forest_fg_*` — reuse/extend only as needed | `boss_forest_*`, `badge_forest_earned` — reuse approved asset or generate only missing states |
| Làng Phép Cộng | `region_addition_village_landmark` — reuse Phase 1 canonical ID | `region_addition_village_bg_far` | `region_addition_village_bg_mid`, `region_addition_village_landmark_props_*` | `region_addition_village_fg_*` | `boss_addition_village_*`, `badge_addition_village_earned` |
| Dòng Sông Phép Trừ | `region_subtraction_river_landmark` — reuse Phase 1 canonical ID | `region_subtraction_river_bg_far` | `region_subtraction_river_bg_mid`, `region_subtraction_river_landmark_props_*` | `region_subtraction_river_fg_*` | `boss_subtraction_river_*`, `badge_subtraction_river_earned` |
| Thành Phố Hình Khối | `region_shape_city_landmark` — reuse Phase 1 canonical ID | `region_shape_city_bg_far` | `region_shape_city_bg_mid`, `region_shape_city_landmark_props_*` | `region_shape_city_fg_*` | `boss_shape_city_*`, `badge_shape_city_earned` |
| Đỉnh Núi Đo Lường | `region_measurement_mountain_landmark` — reuse Phase 1 canonical ID | `region_measurement_mountain_bg_far` | `region_measurement_mountain_bg_mid`, `region_measurement_mountain_landmark_props_*` | `region_measurement_mountain_fg_*` | `boss_measurement_mountain_*`, `badge_measurement_mountain_earned` |
| Lâu Đài Thời Gian | `region_time_castle_landmark` — reuse Phase 1 canonical ID | `region_time_castle_bg_far` | `region_time_castle_bg_mid`, `region_time_castle_landmark_props_*` | `region_time_castle_fg_*` | `boss_time_castle_*`, `badge_time_castle_earned` |

Apply prompt blocks A1/A2/A3/B/E/F to these IDs, filling each prompt with the exact approved mockup path and sidecar details. Keep each landmark separately rendered so map active/locked state remains a runtime state. Boss context IDs can map to shared `03G` data if approved; do not create extra boss UI layouts solely for unique region art. Each `*_props_*` suffix is named from an actual approved screen/level consumer, not invented decor.

### Map `02` asset families — two separate maps, in sequence

`02/world-overview` and `02/region-level-path?regionId=...` are two distinct compositions shown one after the other. Generate and review their mockups independently before generating runtime art. The overview has six region landmarks and **zero level nodes**. Only after entering an available region does the client show that region's separate scrollable path. A path mockup is only a representative viewport slice; it does not lock the total node count or route length. Never create a single composite map, place path nodes over the world overview, or use either mockup image as a runtime asset.

| Consumer view | Required runtime asset IDs/families | Runtime-owned content |
|---|---|---|
| `02/world-overview` | `map_world_overview_bg_far`, `map_world_overview_bg_mid`, `map_world_overview_fg_*`; six independent `region_[id]_landmark` assets (reuse all six accepted Phase 1 landmark identities; generate only proven missing/approved revisions); optional `map_enter_region_portal` if approved | Region names, locked/available/current/completed states, lock marks, badges, progress and entry hit areas. No level node/number is baked into the overview. |
| `02/region-level-path?regionId=...` | Per-region `region_[id]_path_bg_far/mid/fg_*`; reusable `map_path_segment_*` with compatible endpoints/anchors; shared `map_level_node_{locked,available,current,completed}` components; separate `map_boss_flag`; actor enter/walk poses only if approved shared frames/code tween do not cover the storyboard | Runtime creates node count/order/number/state/title/stars/progress, current marker and Nene from the ordered level catalog. It repeats path segments and scrolls/pans as content grows. Current 10/12 counts remain curriculum data. Boss status comes only from `isBoss: true` and adds a flag to a standard node; do not infer it from array position or make a special oversized node. |

**Tham chiếu bắt buộc — Founder sửa hướng mỹ thuật 05/10/2026:** Trước khi viết prompt hoặc generate đường Sông, phải mở và xem trực tiếp cả hai background đang dùng trong runtime:

- [Rừng Số Học — forest-path-panoramic.png](../../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.png) — bản PNG nguồn để tham chiếu; client tải [forest-path-panoramic.webp](../../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.webp).
- [Làng Phép Cộng — addition-village-path-tile.png](../../../apps/game/public/assets/phase-03/addition-village-path-tile.png), kèm [sidecar nền Cộng](../../../apps/game/public/assets/phase-03/addition-village-path-tile.prompt.md).

Hai nền là chuẩn trực tiếp về camera panorama ngang, tỷ lệ cảnh, chất liệu gouache/storybook có chi tiết và phân lớp xa–giữa–gần. Rừng/Cộng là chuẩn camera panorama ngang, chất liệu và tỷ lệ phong cảnh, không bắt buộc Sông cũng đi trên đất. Theo góp ý mới của Founder05/10/2026, Sông lấy **con sông lớn làm cảnh chính, cầu chạy ngang làm dải di chuyển phía dưới**. Mặt cầu rộng, trống, có phối cảnh phù hợp để runtime đặt node/bảng tên và cho bé/Nene đi trên cầu; nước nhìn rõ phía sau và dưới cầu. Giữ chiều sâu nhiều lớp, không đổi thành camera gameplay nhìn gần hoặc phóng đại node/nhân vật. Vị trí và độ uốn đường riêng Sông vẫn được phép theo layout Admin; không sao chép nguyên đường Rừng/Cộng. Background không chứa node, bảng tên, chữ, avatar/Nene hay UI; các thành phần ấy dùng component/asset runtime riêng. Landmark Sông ở overview và mockup path cũ không thay thế hai tham chiếu này. Tham khảo để tạo art độc lập, không crop/collage/extract pixel.

**Per-region environment rule:** one reusable path interaction/layout system, with separate environment art for each region that needs a distinct setting. Do not generate 64 map images or one background per level. Generate only assets referenced by approved mockups, animation contract and `asset-manifest.json`; reuse approved Forest/shared assets where they pass review. On phone, create an additional background composition only when an approved phone-landscape safe-area composition cannot be safely reframed; keep nodes and controls as responsive runtime components.

#### Copy-ready prompt — six-region world-overview background

> Create new, layered runtime environment art for `02/world-overview`, using the approved `docs/ui-mockups/02_world_map.png` strictly for composition/style reference and `docs/art-bible.md` for art direction. This screen is the six-region overview only. Produce matching far, mid and foreground layers with stable canvas and parallax anchors. Leave six clear landmark slots. Do not draw any region landmark, level path, level node, number, character, text, lock, badge, progress, button, UI panel or animation effect; these are separate runtime elements. Do not copy, crop, trace, collage, repaint over or extract pixels from the mockup. Export each layer as a separate file with the manifest dimensions, opaque/alpha setting and safe margins. Do not make a flattened screenshot.

#### Copy-ready prompt — one independent region landmark

> Create one standalone transparent runtime landmark asset `region_[id]_landmark` for `[REGION]`, intended for the six-region `02/world-overview`. Use `docs/art-bible.md`, the character/style reference and the approved `docs/ui-mockups/02_world_map.png` only for visual style, approximate scale and placement. Create a fresh illustration; do not crop, trace or extract the landmark from the mockup. Make the silhouette recognizable at phone-thumbnail size and match the other five landmark assets' canvas, anchor, outline weight and perspective. No text, level nodes, lock, badge, character, background or baked active/disabled state; runtime handles progression tint and interaction. Generate one asset for this region only.

**Background-only — Founder 05/10/2026:** Khi yêu cầu là “background/nền map”, kể cả ảnh concept để review, chỉ generate phong cảnh môi trường và dải đường trống. Tuyệt đối không có header/title/banner/khung giấy, chữ/số, sao thưởng, sồi thưởng/counter, HUD, nút đóng/quay lại, node trạm/đĩa tròn/bảng tên/khóa/halo/badge, avatar, Nene, NPC hoặc boss. Không vẽ placeholder cho các phần này. Sao/sồi ở đây là biểu tượng thưởng, không phải lý do bỏ toàn bộ cây cối tự nhiên khỏi cảnh. Chừa khoảng trống bằng bố cục phong cảnh, không vẽ UI vào đó. Runtime ghép các asset/component riêng từ dữ liệu Admin. Prompt background chỉ reference hai nền runtime Rừng/Cộng; không đưa ảnh nhân vật hoặc full-screen UI làm reference cho job này. Mockup tổng hợp màn UI là deliverable riêng, chỉ tạo khi có yêu cầu rõ ràng; không dùng prompt tổng hợp để dựng background và không dùng ảnh tổng hợp làm texture nền.

#### Copy-ready prompt — region-level-path environment only

**Mandatory infinity contract — Founder 02/10/2026:** Apply [shared workflow §6](../shared-asset-screen-workflow.md#6-quy-chuẩn-background-bản-đồ-đảo-vô-tận-seamless-horizontal-loop--virtual-culling) to all six island paths, including reused `02_forest_path_panoramic_bg` / `forest-path-panoramic.png`. Every tiled environment layer must repeat horizontally as Admin-managed ordered placements grow; the initial 10/12 counts are content data, not background limits. Bank publication alone does not add a core placement. Review at least three adjacent repeats before reuse/approval; record tile size, horizontal repeat axis, anchors/join points and review evidence in sidecars/manifests. Runtime uses proportional scaling, 2–3 recycled panels and node viewport culling, never stretching one image to the total path width.

> Append to every region-path environment prompt, including A1/A2/A3 below when their consumer is `region-level-path`: Create an infinitely repeatable seamless horizontal tile at `[MANIFEST TILE WIDTH×HEIGHT]` (Forest panoramic: 2880×1080). The left and right edges of each tiled far/mid/foreground layer must match in terrain, horizon, color and alpha. No baked start/end, boss arena, nodes, characters or UI. Admin can extend ordered path placements without regenerating or stretching this art. Keep modular trail endpoints aligned horizontally. Standalone props remain separate transparent assets.

> Create independent runtime assets for `02/region-level-path?regionId=[REGION_ID]`, shown only after entering that region from `02/world-overview`. Use the approved path mockup `[EXACT REGION MOCKUP]` only for composition/style and `docs/art-bible.md` for visual direction. Generate fresh matching environment layers for `[REGION]`, plus a modular `map_path_segment` family whose horizontal left/right connection points, scale, perspective and anchors align seamlessly when code repeats segments. The runtime route must extend to fit the region's ordered level records and scroll without a baked endpoint or hard-coded 10/12-node ceiling. Do not draw the six-region overview, characters, level nodes, numbers, labels, progress or controls into environment layers. Do not generate node components or boss flags in this environment job. Reuse the canonical node/flag assets in runtime; an actual missing component requires its own separately scoped asset job. Node count/order/state and boss assignment are data-driven. No screenshot, mockup extraction, collage or flattened path-map image.

Every output's prompt sidecar must list the exact view consumer (`world-overview` or `region-level-path` plus `regionId`), approved mockup path used as reference, reusable asset ID, dimensions/alpha/anchor, how the path segment joins/repeats, responsive use, animation key if any, and the runtime data intentionally left unbaked.

Also create manifest rows (reuse or generate, never leave implicit) for: shared Nene animation states used in Phase 3 storyboards; each currently selectable MVP avatar identity for every missing shared player animation state that must be shown in Phase 3; shared progress/node states; each distinct prop/interaction/effect confirmed by the mechanic matrix; region completion/reward art; and any approved phone-specific background composition. Existing approved assets count as coverage only when their identity, resolution, alpha and animation state pass review for the new consumer.

### A. Five regional environment packs

Forest is existing accepted art unless the 03.1/03.3 review records a defect. Generate distinct environment gaps for the other five regions only when each current screen/region variation needs them; do not finish five packs before starting code. For each pack, take the corresponding approved region-level path mockup as layout reference, then run separate prompts for its layers:

**A1 — Far background layer**

> Asset ID `[region]_bg_far`. Paint only the distant environment for `[REGION + VISUAL IDENTITY FROM APPROVED MOCKUP]`: sky, distant silhouettes, far hills/buildings/water as needed. Wide landscape scene plate `[WIDTH×HEIGHT]`, no characters, path nodes, foreground plants, UI, labels, signs or focal props. Leave the central play area low contrast and readable for runtime overlays. Create matching phone-safe composition only if the asset matrix says a shared landscape plate cannot be reframed safely. Opaque background.

**A2 — Midground/environment landmarks**

> Asset ID `[region]_bg_mid` plus separately listed landmarks `[LANDMARK IDS]`. Create the middle-depth environment and landmark identity for `[REGION]`. Keep landmarks separate from background plate when they need independent active/locked state, parallax, unlock reveal or animation. Do not include level nodes, signs with words, character, UI, questions, answers or reward. State target is `[world-map/region-path]`; match the approved mockup `[PATH]` in approximate placement and scale. Deliver each independently reusable landmark with transparent background and consistent anchor/pivot.

**A3 — Foreground frame/foliage**

> Asset IDs `[region]_fg_*`. Create only the named foreground props/foliage (for example bridge rail, river reeds, village fence, mountain flowers, castle vines) as individually separable transparent assets. Preserve open space around touch controls and text slots shown in `[APPROVED MOCKUP PATH]`. Make optional wind-sway parts separable at their natural hinge/pivot; never bake characters, screen controls or particles into this layer.

Region visual briefs from approved identities (do not exceed the curriculum/art bible):

- Addition Village: welcoming village wood/stone, grouping/joining motifs, distinct from subtraction river.
- Subtraction River: flowing water, stepping stones/bridge and safe “taking away” visual cues.
- Shape City: playful geometric architecture with accurate plane-shape/solid silhouettes.
- Measurement Mountain: trail, height/length references and measurement props only where approved curriculum requires them.
- Time Castle: storybook clock tower and weekday/calendar motifs; no incorrect clock faces or baked time labels.

### B. Region landmarks and unlock/complete states

> Asset ID `[region]_landmark`. Create one standalone transparent landmark matching `[APPROVED WORLD OVERVIEW MOCKUP PATH]`, with a clear silhouette at map-thumbnail scale, no text and no embedded lock. Runtime owns availability tint/overlay. If approval calls for a separate unlock animation, create named states `locked-neutral`, `unlock-reveal`, and `active`; keep art identical in geometry/anchor and document whether state is a sprite frame or a Phaser tint/tween. Do not create hover-glow borders unless the mockup and interaction spec explicitly approve them.

Reuse all six Phase 1 canonical landmark identities by existing IDs/files. Generate a missing/approved revised identity only once, then reuse where viewpoint/context fits; do not create one duplicate per screen or regenerate five locked landmarks merely for activation.

### C. Region-specific props and mechanic objects

For each prop ID confirmed by `asset-manifest.json`, use this format:

> Asset ID `[PROP ID]`; mechanic/screen `[SCREEN ID]`; consumer levels `[LEVEL IDS OR DATA FAMILY]`. Draw one independent, cleanly silhouetted `[OBJECT]` in the approved Chibi Storybook style, at `[SOURCE PIXEL SIZE]`, transparent background, centered on anchor `[ANCHOR]`, with padding `[PADDING]`. Its gameplay role is `[ROLE]`; state variants needed are `[idle/selected/dragged/correct/incorrect/disabled etc.]`. Every state must preserve identical scale, viewpoint, outline weight and pivot so Phaser can swap frames without jumping. The object must communicate `[LEARNING CONCEPT]` accurately, remain legible at `[MOBILE DISPLAY SIZE]`, and contain no baked number, answer, word, equation or decorative extra. Create only states named in the screen storyboard.

Family coverage to check against the 64-row matrix: addition group/join pieces; subtraction removable counters/containers; compare weights/scale pieces; sorting eggs/nests; missing-number stones; place-value tens bundles, unit counters and number-grid markers (`03H`); shape/solid silhouettes and sockets (`03L`); measurement objects/accurate ruler or taught units (`03I`); analog clock face and independent hand(s) (`03J`); weekday/calendar tiles/grid (`03K`). Do not duplicate apples/acorns/shapes that are already approved and reusable. Every family remains conditional on the adopted-textbook lesson matrix and final screen inventory.

### D. Nene and child-avatar animation assets

Check current approved actor assets first. Generate additional poses only if an approved storyboard has no available frame/rig/component state for it.

**D1 — Nene state/pose**

> Asset ID `nene_[STATE]`; use the approved canonical Nene model/asset identity. Create Nene in `[POSE / EXPRESSION]` for `[SCREEN + ANIMATION KEY]`: `[breathing/blink/wave/curious look/encouragement/celebration/sad-but-kind retry/etc.]`. Keep body proportions, face markings, outfit and silhouette identical to approved base. Full body visible, paws/tail not cropped; neutral camera and same scale/lighting as existing poses. Transparent background. If frames are needed, output a consistent sprite sheet with `[FRAME COUNT]` ordered frames, identical cell size and fixed foot/center anchors; no motion blur between frames. The pose should read clearly at mobile game size and must not alter the character identity.

**D2 — Current selectable MVP child avatars (3; nine catalog identities remain locked)**

> Generate the approved animation state `[STATE]` for each of the 3 currently selectable MVP avatar IDs in Master Plan Appendix K, referencing that avatar’s approved shared model, as separate transparent files for the selectable set with the same frame size, baseline, pivot, camera, light, pose timing and animation key. Do not make one combined sheet or near-duplicate generic children. Preserve each avatar's distinct face, hair/ears, skin/fur, clothing and palette exactly; the selected player identity persists through every region. Only generate this state if the storyboard/asset matrix shows no reusable approved equivalent.

Keep a per-avatar identity checklist in the output sidecar. If a new pose is impossible to keep consistent via image generation, propose a cutout rig/bone animation plan and mark it for manual review; never silently substitute another avatar.

### E. Boss and obstacle assets

> Asset ID `[region]_boss_[character-or-obstacle]_[state]`. Create the approved friendly non-threatening region boss or obstacle state `[idle / asks / encourages / obstacle-cleared / celebrates]` for `[REGION]`. Follow the approved region mockup `[PATH]` and matching identity sheet if present. The boss collaborates with the child; no attack, weapon, fear, angry teeth, danger pose or failure punishment. Keep boss character, obstacle and reward badge as separate transparent assets with fixed anchors. Create one pose/state per requested file or a stable-cell sprite sheet; do not flatten boss + background + question + controls.

### F. Region badges and rewards

> Asset ID `[region]_badge_[state]`. Create a small collectible badge for `[REGION ACHIEVEMENT]`, matching the shared reward family and the approved region-complete mockup `[PATH]`. Transparent background, centered, readable at `[DISPLAY SIZE]`, no words or baked quantity. State variants only `[locked/earned]` if the matrix needs separate art; otherwise supply earned art and let runtime render lock/alpha state. Keep star/acorn reward amounts dynamic and separate.

### G. Feedback, particles and environmental animation

Generate distinct particles or frame assets only where code-rendered Phaser effects cannot meet the storyboard's art direction. Do not bake screen-sized glitter/glows into a component.

> Asset ID `[effect ID]` for `[correct/incorrect/region-unlock/star-reveal/leaf-fall/wind-sway/etc.]`. Create a small, tile/particle-friendly transparent element or ordered animation frames, following the Art Bible. Specify frame count, duration target, origin/pivot, intended scale range and whether it loops. The effect must be brief, low-flash, non-blocking, and have a reduced-motion alternative. For leaf fall, create separate leaf silhouettes/variants, not a full-screen falling-leaf image. For wind, create separable foliage parts or document that Phaser tween is preferred. Avoid bright outline glows, constant pulsing and visual noise.

### H. UI components that changed in Phase 3

> Asset ID `[component ID]` for screen `[ID/state]`, approved mockup `[PATH]`. Create only the named diegetic game component (for example a region-node frame, progress marker, region badge holder, journal divider) on transparent background. No text, icon set, complete button stack, or screenshot. Provide default/selected/completed/disabled states only as listed in the manifest; all states share exact dimensions and anchors. Keep component bounds and safe area aligned with the mockup annotation.

### I. Responsive-only variants

> Asset ID `[base ID]_phone_landscape` or `[base ID]_tablet_landscape`; portrait gameplay variants are out of scope unless separately approved. This is a responsive composition of the same approved source asset, not a new identity. Preserve characters, outline, palette, scale hierarchy and anchor; reposition/recompose only the background or nonessential decor to respect the phone viewport `[SIZE/SAFE AREA]`. Keep the play area and all approved controls unobstructed. Explain why the shared source asset cannot be safely reframed. Do not output a screenshot/UI mockup as the asset.

## Mandatory prompt sidecar for every generated output

Save a `.prompt.md` beside each image (or a row in the canonical prompt catalog pointing to the same per-asset record) with:

```yaml
asset_id: ""
family_id: ""
scope: "shared | region | screen"
canonical_revision: ""
reuse_or_variant_reason: ""
file: ""
asset_group: ""
phase_consumers: ["phase-01", "phase-03"]
screen_ids: []
region_ids: []
level_consumers: []
animation_keys: []
mockup_reference_paths: []
reference_roles: {}
source_prompt: ""
generator_tool_model: ""
source_dimensions: ""
runtime_dimensions: ""
alpha: true
anchor_pivot: ""
frames_and_timing: ""
responsive_variants: []
identity_palette_notes: ""
review_status: "draft"
revision: 1
```

## Output location and per-screen generation order

- Shared assets (including region art reused across Phase 1/3): `apps/game/public/assets/shared/<group>/<asset-id>.<ext>` and its canonical `asset-manifest.json`. Phase 3 manifest references canonical ID/path/revision; never copy or rename an existing Phase 1 asset into a parallel phase pack. Job names/examples above map to the existing ID rather than minting aliases.
- Phase 3-only assets: `apps/game/public/assets/phase-03/<group>/<asset-id>.<ext>`; sidecars beside outputs, catalog sources in `asset-prompts/` if used.
- Phase 3 consumer manifest: `docs/phases/phase-03-grade1-expansion/asset-manifest.json`; review artifacts in `asset-review/`.
- Plan all region/screen/animation/64-level consumers and reuse/extend/new choices first. Inherit `00C` loader and Phase 1 canonical avatar frames/UI/models/actions/token/reward/props/backgrounds.
- For the **current screen/view/region variation**, create only missing identity/action/environment/prop/FX; review 1–3 related assets per batch against approved siblings/models. Same-context backgrounds are shared and can be newly composed without copying mockup details. Do not generate every region pack before code.
- Run 03.5 for that screen's assets, then 03.6 code/checks/dev server → Founder manual review → fixes/acceptance. No autonomous browser/Chrome/subagent test without explicit permission (AGENTS Rule 8). Only then move to the next screen. Track statuses in screen inventory/phase handoff; later consumers remain planned.

## Current-screen asset gate; phase completion coverage

Before coding a screen, prove its required asset IDs/files/revisions and storyboard motion frames/components resolve and have passed art/alpha/anchor/identity/responsive review. Missing assets of later screens do not block it. No mockup screenshots/crops/placeholders count as art coverage.

At **phase completion**, audit every approved screen/state/animation, all 64 content rows, six region environments and current selectable MVP avatar actions, justified mobile variants and per-screen Founder QA evidence. Whole-phase asset coverage is not a prerequisite for the first screen code. All generated files retain prompts/provenance and review status; changing a shared family requires checking affected implemented consumers.

## 3.B delivered prop prompts — 04/10/2026

H–M gameplay trial uses existing canonical geometry sticks/joints, glyphs, flat shapes, buttons, actors and forest clearing. The four missing reusable props were generated through built-in image_gen: phase3_bus (empty pastel yellow side-view bus), phase3_clock_face (empty front cream dial/wood rim; runtime owns marks/hands), phase3_cube (mint cube, three equal faces), phase3_cuboid (peach rectangular prism). Independent transparent sprites, no mockup crop. Exact production paths, prompt sidecars, lineage, active v1/v2 content frames and statuses are in shared asset-manifest.json and asset-reuse-matrix.md. Agent image inspection only; Founder art QA pending. Do not generate replacements for these families merely because island mockups use a different drawing.

## Delta 03M sau Founder thử — 04/10/2026

[Trạm hai khu và xe tám cửa](03m-bus-stop-interaction.md) là contract hiện hành cho M1/M2/M3 và câu bus trong B10. Thay thế cách xếp NPC nhỏ trên kính/trả khách ra mép trái của bản 3.B đầu. Các contract khác giữ nguyên. Asset missing của lượt này: xe v3 mở tám cửa alpha và trạm gỗ v1; reuse NPC qua portrait frame, canonical UI/glyph/shape và avatar. Prompt sidecar đầy đủ nằm cạnh PNG trong shared registry. Chờ Founder Canvas/touch QA.

## Founder context/cast generation — 04/10/2026

Reuse correctness is governed by [shared workflow](../shared-asset-screen-workflow.md). All new production art below was independently generated using built-in image_gen, with exact prompts/provenance in PNG sidecars; never derive sprites from UI mockups/screenshots. Registry currently points to the active revisions; previous files retained.

- `phase3_bus_stop` v2: right boarding arrow for stop at left / bus at right. `phase3_bus_road`, `phase3_wheel_dust` for logically correct departure.
- `phase3_learning_garden`, `phase3_bundle_tie`, `phase3_ruler_body`, `phase3_calendar_board` for classroom manipulatives (H–L/adapters); existing rods/cubes/flat shapes appropriate and reused.
- `phase3_food_cake`, `phase3_food_icecream`, `phase3_food_chocolate`, `phase3_food_breakfast`, `phase3_clock_rack`: J3 three clocks on rack above a real table meal. Old breakfast payload still valid; new trial default is afternoon cake.
- [10 NPC +5boss canonical cast and actual pose timing](npc-island-cast.md). Registry `island_npcs` / `island_bosses`, source specs in `packages/shared-types/src/island-cast.ts`. NPC production resizing preserves ratio/alpha; original generated files kept. Boss4poses are runtime texture frames from actual generated character sheets, not mockup crops.

## Founder art correction — 04/10/2026

Thay hai board gỗ H1/H2 bằng dĩa sứ đào/mint có lòng trống lớn; que đếm cùng một mẫu đẹp, bó đúng mười sprite que +dây mint, tăng kích thước đủ đếm. Que đo mới có mép thẳng/đầu tròn/không số. Lịch dùng trang giấy thật và ô giấy, không board/thẻ gỗ. Tạo lại cube/cuboid, bổ sung cylinder/cone theo yêu cầu, optional Admin không tự map curriculum. Nền meadow không bàn cho bài số/phép tính/đo/lịch/khối; giữ bàn cho hoạt động ăn/uống thực sự. Asset độc lập, alpha rõ, zero text; giữ canonical avatar, seed legacy và audit registry.11 jobs:2dĩa +queđếm +queđo +lịch +ôlịch +4khối +meadow; exact prompts ghi sidecar khi delivery. Founder đã yêu cầu replacement; ảnh modal phải invalidate/capture mới.

### Concept Sông cập nhật — sông lớn và cầu ngang, Founder05/10/2026

Cảnh chính là con sông lớn; cây cầu chạy ngang phần dưới thay lối đất men bờ. Runtime đặt node trên mặt cầu và cho avatar/Nene di chuyển trên đó, dùng nguyên component node/bảng tên/hit area chuẩn. Mặt cầu phải đủ khoảng trống cho bảng dưới node và chân actor; lan can/trụ không che chúng. Cầu tiếp tục qua hai mép tile, nhịp ván/trụ/lan can và nước nối seamless, không bake hai đầu cầu, node hay nhân vật. Kiểm layout/hop theo mặt cầu bằng Admin preview trước publish; không ép dùng nhịp cao độ draft cũ nếu làm node nằm ngoài cầu. Thay đổi chỉ ở map path, không đổi ba background gameplay gần,15 trạm, kiến thức, mini game hoặc luật mở đảo. Đây là concept theo góp ý, chưa có ảnh mới/texture runtime/Canvas nghiệm thu.
