# Phase 3.5 — Per-Screen Asset Review and Final Coverage

> 05/10/2026 — Action mới đã tích hợp nhưng chưa nghiệm thu: thân xe v2/bánh rời/thỏ bưng khay; canonical cánh cổng/nơ reuse. Nene/mèo/cún repair mới307/515 pixel màu không tốt hơn bản runtime271/500 nên loại. Thân xe v2/bánh/pose thỏ còn372/426/543 pixel màu alpha tối đa10/8/3 (không vượt16); gap alpha100% mở, không sửa bằng Sharp. Xem raw PNG, prompt/provenance, registry và checklist trong bàn giao.

> **Cập nhật runtime Cộng12 trạm04/10/2026:** đã nối source theo yêu cầu làm toàn gói. Xem [bàn giao hiện hành](addition-village-runtime-handoff-2026-10-04.md), shared registry và prompt sidecar cạnh từng PNG; các draft/rejected bên dưới giữ lịch sử. Founder Canvas/art QA và gallery mới pending, không art-approved.

## Tiếp tục generator-only —04/10/2026

Founder không cho phép Sharp cleanup/căn khung, chỉ dùng image generator. Khay mười ô và bàn picnic đã sinh, copy nguyên file và thêm shared/phase manifest cùng sidecar; chưa tích hợp, Founder QA pending. Sprite thỏ đơn nhận giỏ và generator edit giữ identity tốt hơn sheet nhưng còn viền đỏ/vàng ở chân/khe chân; giữ draft, không đăng ký runtime. Không sửa pixel bằng Sharp. Kiểm compiler/replay/attempt/boss và typecheck được thực hiện độc lập; chưa nối renderer hoặc chụp gallery. Handoff hiện hành ở README thay thế các câu trạng thái cũ phía dưới.


## av_005 — asset preparation04/10/2026

Founder xác nhận bản12 trạm và yêu cầu tiếp tục bước asset. Đã xem PNG canonical `wicker_basket`, `white_rabbit_npc`, `arithmetic_orchard_bg`; giữ nguyên các file này. Nền có khoảng trống giữa cảnh, giỏ có góc nhìn từ trên đủ nhìn lòng; tính hợp lệ sau đặt táo/actor và cỡ đọc trên mobile vẫn cần Canvas QA. Chưa nghiệm thu scene.

`orchard_supply_tray` v1 đã generate độc lập và copy nguyên PNG1536×1024 vào shared props/game; RGBA,866211 pixel alpha0, frame alpha>16 `(15,254,1505,519)`. Lòng khay trống, thấp, không bake fruit/số; content area dự kiến ghi sidecar, chưa coi placement runtime đạt. Sheet thỏ lần1 có bốn pose đúng ý nhưng baseline/grid và viền đỏ/vàng chưa sạch: giữ original ở generated_images làm evidence, không đăng ký bản lỗi làm runtime; đang yêu cầu image_gen sửa đúng layout/alpha edge.

Sau ba output: sheet thỏ vẫn không đạt alpha edge/baseline, giữ draft có sidecar/evidence và không đăng ký runtime. Cleanup lần2 có707 pixel đỏ alpha>16 so309 của lần1; lần3 đổi nét vẫn còn fringe nên không chọn. Đây là asset gap chưa khép, không đánh dấu agent-art-reviewed hoặc accepted.

Không browser, không gallery capture, không code tiếp. Kết quả cuối và frame metadata cập nhật sau inspect; trạng thái Founder art/touch/animation QA pending.

## Cập nhật review 02/10/2026 — áp dụng cho package này

**Chốt mục tiêu theo Founder 02/10/2026:** Trò chơi bổ trợ bé học toán và tạo hứng thú; không bắt buộc phủ toàn bộ kiến thức lớp 1. Giữ sáu vùng/64 màn, ưu tiên bài đúng toán, vừa sức, dễ chơi và vui. Không thêm mechanic chỉ để lấp khoảng trống SGK; chỉ xác minh nội dung được dùng và các dẫn nguồn thực sự được nêu. Việc đối chiếu toàn bộ sách không còn là điều kiện triển khai. Các bước duyệt thiết kế, asset và Founder chơi thử vẫn giữ.

Đọc [implementation-plan.md](implementation-plan.md), [curriculum-level-map.md](curriculum-level-map.md), [screen-inventory.md](screen-inventory.md), [mechanic-contracts.md](mechanic-contracts.md), [content-admin-integration.md](content-admin-integration.md), [asset-reuse-matrix.md](asset-reuse-matrix.md) và [verification-and-release.md](verification-and-release.md) theo deliverable. Đây là draft review, không approval. 64 dòng/54 concept đã có, nhưng nội dung được chọn/thứ tự chơi/candidate mechanics chưa duyệt; 03.1 chưa complete.

Baseline thực tế: 3 avatar MVP selectable, 9 khóa; action coverage cho selectable set, không tự mở 12. Phone game landscape, portrait là rotate hint/continuity; không generate gameplay portrait mới. autoHints OFF, requirements ON độc lập; voice 3s chỉ khi hints ON; audio default browser theo Founder 02/10, AUDIO-001 OPEN. 03D practice-only, nf_009→03E; Admin bank publish không auto core placement. Xe buýt 03M và cinematic unlock 3.5s còn proposal; core reveal theo contract hiện có. Bản in trước 2026 có thể được áp dụng theo thông báo NXB; xác minh đúng source/bài/trang, không fabricate.


## Read first

- Phase 3.1 approved `curriculum-level-map.md` and `screen-inventory.md`; Phase 3.2 approved animation contract; Phase 3.3 approved mockups.
- Phase 1 approved asset manifest/catalog, especially Nene/current selectable MVP avatar identities (nine catalog avatars remain locked), map assets, mechanics, results, and responsive guidance.
- `docs/art-bible.md`, `docs/ui-mockups/README.md`, `.agents/skills/chibi-art-director/SKILL.md`, `.agents/skills/create-game-assets/SKILL.md`, and relevant Phaser sprite/animation/loader skills.
- Approved [`03-mockup-generation-prompts.md`](03-mockup-generation-prompts.md) outputs/manifest, [`02-client-ui-animation.md`](02-client-ui-animation.md), and [`04-asset-generation-prompts.md`](04-asset-generation-prompts.md); the latter is the canonical source for actual generation prompts.

Apply [shared workflow](../shared-asset-screen-workflow.md). This review runs per screen/view after 03.4, before that screen’s 03.6 code, then repeats. Global coverage belongs to phase completion.

## Asset review rules

1. Create an asset-to-region/screen/animation matrix before generation. Every new screen, state, region landmark, boss action, or mechanic motion must map to an asset, existing approved asset, or explicit Phaser component animation.
2. Phase 1 must already contain individual landmarks for all six regions. Phase 1 forest is colored/active; the five future regions are gray/locked through a runtime grayscale/tint/lock treatment. In Phase 3, reuse these identities and replace/overlay the locked treatment with reviewed active palettes/props. Never crop landmarks from a full map mockup.
3. For the current consumer, confirm the required regional environment assets exist; at phase completion confirm all five distinct packs exist for Village, River, Shape City, Measurement Mountain, and Time Castle. Each must have layered, reusable backgrounds (far scenery, midground, foreground frame/foliage) so actors, paths, UI, and particles remain separate. Forest assets are reused unless a documented defect/change is approved.
4. Generate region props as independent assets: addition village props; subtraction river/bridges; plane/solid shape families and sockets; comparison/measurement objects and non-standard handspan units; analog clock hands/faces and weekday/calendar props. Generate only props justified by the 64-row blueprint/mocks.
5. Reuse existing actor models and animation identities. Generate region-specific boss models/poses if the boss character changes; generate asset poses for the 3 currently selectable MVP avatars only for new animation states that are actually needed. Keep actor appearance consistent.
6. Each of six boss reviews needs a unique regional context and obstacle-cleared/reward asset states. Reuse the `03G` boss scene if screen inventory approves, but do not reuse one flattened generic boss image for every region.
7. For proposed mechanics `03H–03L` (place value, measurement, clock, calendar, solids/spatial), generate assets only after Phase 3.1 maps each mechanic to the adopted edition and approves its layout. Tens bundles, unit counters, number-grid markers, clock hands, calendar cells, ruler/units, solids and target areas remain separately rendered and data-driven; do not bake live question/answer values into images.
8. Use a region asset only where it materially helps its visual identity or mechanic. Share common UI, reward and actor assets. Never create 64 copies of the same prop/background; represent differences with level data unless the approved matrix requires new art.
9. For every asset, save original generation prompt, actual reference image paths and their roles, tool/model, output dimensions, alpha status, palette/identity notes, anchors/pivots, responsive consumers, animation keys/frames, screen and level consumers, revision and approval state in a prompt sidecar/manifest. Preserve prior approved asset versions.
10. For mobile, generate a separate asset variant only when the approved portrait/landscape layout requires materially different composition or safe framing. Keep same identity/anchor/palette and record why one shared asset cannot serve both orientations.

## Per-screen gate → code/run/Founder QA

- Resolve the current screen’s canonical ID/path/revision, actors/actions, background/props/UI/FX and animation/responsive mappings. Reuse inherited `00C` loader and approved shared families; do not generate a new avatar frame/background because its mockup differs.
- Review missing/generated additions against family siblings: alpha, camera/scale/anchors/baseline/frame timing, identity/palette, mobile readability and actual component bounds.
- For every island `region-level-path`, including reused `forest-path-panoramic.png`, enforce [shared infinity contract §6](../shared-asset-screen-workflow.md#6-quy-chuẩn-background-bản-đồ-đảo-vô-tận-seamless-horizontal-loop--virtual-culling): review at least 3 horizontal tile repeats per layer and composited, with matching terrain/horizon/color/alpha and no baked endpoint/boss/nodes. Record tile dimensions, repeat axis, anchors and evidence. Implementation/Founder QA must cover more than 2–3 tile cycles and additional ordered placements without new background files or width stretching; use panel recycling/culling. Existing file or a “seamless” prompt alone is not passing evidence.
- Art acceptance for the current screen permits its 03.6 implementation while future assets stay planned. Run checks/dev server and provide URL/entry for Founder manual test (no autonomous browser testing without explicit permission). Fix/accept the current screen before advancing.
- Missing assets for this screen require 03.4 prompt/mapping fixes and repeat review; no mockup crops or placeholders. Shared asset revisions must recheck all affected implemented consumers.

## Phase completion deliverables and gate

- Phase 3 `asset-manifest.json` mapping every screen/region/level mechanic and animation to new or reused assets.
- Five region art packs plus all confirmed mechanic/boss/feedback additions, with individual prompts and provenance.
- Active and locked map variants/states for all six regions; demonstrated reuse of Phase 1 landmark identity.
- Preview sheets/atlases and alpha/anchor/frame review for every generated animated asset.
- Coverage report: all 64 level rows refer to reviewed asset IDs or declared shared assets; every storyboard motion has valid art or an explicit component animation plan.
- Full asset coverage and per-screen Founder manual QA records before declaring Phase 3 complete; not before the first 03.6 screen implementation.

Do not implement a screen using missing/unreviewed required assets or substitute mockup crops/placeholders. Assets needed only by later screens do not block the current one. If an asset is absent, revise its prompt in `04-asset-generation-prompts.md` and its animation mapping in `02-client-ui-animation.md`, generate it, and repeat this review gate.

## Cast/context review evidence — 04/10/2026

[Report§9](reports/phase-3b-manual-handoff-2026-10-04.md#9-rà-soát-mỹ-thuậtbối-cảnh-sau-founder-góp-ý) is the current context/art audit.26 canonical IDs added +stop revision2; inspect manifest dimensions/alpha/frame bounds and exact sidecars.10 NPC fullbody/portrait frames,5 boss four-pose sheets, food/rack and bus/manipulative context props integrated. Agent visual inspection is not Founder acceptance. Raw RGB outside an alpha-zero pixel may appear dark/brown in an image viewer; actual PNG transparency must be checked from alpha. No raster alpha stripping or mockup cropping.

Founder first tests J3/M3/B10, thenH2/A02/S02 and full family checklist. Source checks cannot prove scene composition, pause/touch/audio or device smoothness. Review remains implemented-awaiting-Founder-QA.

## Agent review 11 assets chỉnh H/I/K/L — 04/10/2026

Đã inspect11 output generation độc lập, copy nguyên ảnh vào canonical registry, đo content frame từ alpha>16;10 props transparent,1 background opaque. Sidecar lưu prompt/source/dimensions/consumer;3 revision giữ file cũ. [Bảng và checklist§11](reports/phase-3b-manual-handoff-2026-10-04.md#11-sửa-mỹ-thuật-hikl-và-nền-bài-học--04102026). Source/typecheck/static metadata PASS không thay Founder manual: review số que10, độ lớn, đĩa, cỡ/calendar6hàng,4solid/touch, nền không bàn và thumbnail. Status agent-inspected-awaiting-Founder-QA; không accepted.
