# Sông Phép Trừ — map, mockup, asset/action và âm thanh

05/10/2026 — **Concept/cast/popup và15 trạm/ba mini game mới đã được Founder duyệt; mockup/asset cụ thể vẫn planned/chờ review, miền số tăng dần trong10→đến20 đã chốt**. Owner quyết định: [plan Founder](subtraction-river-founder-review-2026-10-05.md). Đây là inventory/prompt hướng thi công, không asset đã generate hoặc đã art-approved. Đọc [shared workflow](../shared-asset-screen-workflow.md), Art Bible và prompt book Phase3 trước generation. Không crop mockup, không tạo toàn bộ art trước code từng màn.

## 1. Phạm vi và hướng mỹ thuật

15 placement đề xuất:14 thường+boss10 câu. Map path khác Cộng: lối đất men bờ sông, uốn chậm, nước mint/xanh trời, lau sậy và cầu ở hậu cảnh. Gameplay dùng bờ sông gần, bến chia quà, bến Hải Ly; không copy nền vườn hoặc dùng xe quả làm thuyền. Giữ Chibi Storybook đầu lớn, vật liệu matte, pastel ấm, viền #5C3D2E; không3D/plastic/black outline/neon/text bake. Bé chọn avatar nào thì đúng avatar đó trên mọi view.

**Admin sở hữu map:** asset tile/nền được đăng ký canonical, Admin chọn bằng assetId và lưu map draft/immutable revision; preview và publish trước client load. Source không chứa catalog/tọa độ Sông độc lập thay Admin. ID mới bên dưới là proposal, kiểm trùng registry trước tạo; file/version do review quyết định.

## 2. Inventory toàn đảo trước generation

| Family / assetId | Evidence hiện có hoặc gap | Consumers | Quyết định thi công |
|---|---|---|---|
| region_subtraction_river_landmark | PNG Phase1 `props/nature/island-subtraction-river.png`, grayscale derivative đã có | overview locked/available/reveal | Reuse qua canonical alias thực tế; kiểm registry/scale trước code, không sửa identity. |
| close_button, wooden_sign, node/disc/lock/badge/number sprites | Shared registry/node baseline Rừng/Cộng | overview/path/toàn gameplay | Reuse đúng file; không generate UI Sông riêng. |
| selected avatar + Nene action families | Ba selectable avatar baseline và Nene | mọi màn/view/result | Kiểm action idle/hop/celebrate/think cho cả3, chỉ sinh action thiếu giữ identity. |
| npc_river_duck | Shared `characters/island-npcs/npc_river_duck-v2.png` và sidecar |2/4/8/9/11/12 | Model reuse; action receive/wave/hold-net còn phải audit. |
| npc_river_otter | Shared `characters/island-npcs/npc_river_otter-v2.png` và sidecar |2/3/5/7/8/9/10/11/14 | Model reuse; take/carry/boat-guide còn gap. |
| boss_subtraction_beaver | Shared boss four poses idle/blink/encourage/celebrate |11/13/15/popup | Reuse bốn pose cho đúng vai trò; clap/action chuyển gỗ chưa xác nhận có. |
| subtraction_river_path_tile (proposal) | Chưa thấy path tile chuyên dụng trong inventory hiện tại |02/path Sông | Generate một tile ngang seamless, node/actor riêng. |
| river_bank_gameplay_bg (proposal) | Gap nền gần riêng Sông |1–4/12 | Generate sau mockup approved. |
| river_dock_gameplay_bg (proposal) | Gap nền sân bến |5–8 | Generate khi tới màn5; reuse qua8. |
| river_beaver_gameplay_bg (proposal) | Gap bến boss |9–11/13–15 | Generate khi tới màn9; không background boss riêng nếu layout hợp. |
| number_stone, number_tile/glyph/socket | Shared existing |1 và đáp án mọi màn | Reuse; số/câu phép tính runtime, không bake. |
| wicker_basket, tree_apple, berry, life_square_cookie | Shared existing |2–11 tùy loại vật | Reuse khi đúng perspective/scale; apple là một quả, không gọi sprite đó là giỏ đầy. |
| orchard_supply_tray, orchard_ten_frame, cân | Shared existing |2/5–8/11 | Inspect lòng khay/vùng đếm và context; tạo variant bến chỉ nếu cần. |
| river_boat_body, river_cargo_piece, river_dock_tray (proposal) | Gap phù hợp hoạt động thuyền |10/14; kiện có thể reuse11 | Body trống, kiện rời, origin thống nhất; không bake quantity/actor. |
| river_leaf_token, river_hand_net, river_net_selected_overlay (proposal) | Gap mini game mới |12 | Lá riêng một đơn vị, vợt/cán tách khi action cần; overlay không text. |
| river_log_unit, river_raft_body, river_crane_parts (proposal) | Gap mini game mới |13 | Từng thanh một đơn vị; bè trống và cần có pivot thân/cánh; không giả thanh bằng bó bake. |
| river_branch_dock, river_route_marker (proposal) | Gap mini game route-choice |14 | Bến/đơn riêng, đường do runtime từ map gameplay payload; không chứa đáp án số. |
| island celebration panel/fx/audio | Shared panel và `island-clear-v1.wav` có thật |15/popup | Reuse; Hải Ly clap giữ identity, không reuse sheet clap Sư Tử. |
| badge_subtraction_river_earned (proposal/kiểm registry) | Cần kiểm badge family trước sinh |04/07/popup | Tạo chỉ nếu chưa có canonical phù hợp, không trao bằng client tự phát. |

Inventory căn cứ registry và đường dẫn file; **chưa visual inspect từng PNG** trong lượt plan. “Có file” không bảo đảm perspective/alpha/animation hợp cảnh; gate art phải inspect thực tế trước chọn reuse. `assets/phase1/` ở root không tồn tại; kho hiện là `apps/game/public/assets/phase1/`. Tại thời điểm lập inventory ban đầu chưa có folder mockup Phase3; hiện đã có v1 lưu lịch sử nhưng bị Founder loại, chưa có mockup đường Sông được duyệt.

## 3. Các mockup cần review, không phải runtime assets

| View/layout delta | Sidecar dự kiến sau approval | Những gì Founder cần xem |
|---|---|---|
|02/reveal/subtraction_river | mockups/p3-sr-overview-reveal.prompt.md | Trước/sau unlock, focus current, không đảo nhấp nhô/cửa nhỏ, không auto enter. |
|02/path/subtraction_river — background-only concept | mockups/p3-sr-path.prompt.md | Chỉ phong cảnh panorama và đường trống, tham chiếu nền Rừng/Cộng; không header/sao/sồi/node/nhân vật. Node/bảng/close/scroll/avatar kiểm riêng khi runtime ghép component. |
|03EPlus subtraction illustrations | mockups/p3-sr-illustrated-subtraction.prompt.md | Container trước–sau, hai nhóm đã giao/còn, trường result/operand, câu hai bước. |
|03C compare subtraction delta | mockups/p3-sr-compare.prompt.md | Hai khay lượng trừ độc lập, cân ban đầu ngang, sign không che vật. |
|Delivery/matching delta | mockups/p3-sr-match-orders.prompt.md | Hai giỏ và hai đơn không mơ hồ, vùng drop toàn prop, response mỗi cặp. |
|Mini game vớt lá mới | mockups/p3-sr-leaf-removal.prompt.md | Selected/unselected/undo/confirm, lượng nước còn, vùng tap lớn, không timer. |
|Mini game lô gỗ mới | mockups/p3-sr-log-batches.prompt.md | Lô có từng thanh rõ, crane pivot, lựa chọn tổ hợp trước confirm. |
|Mini game nhánh sông mới | mockups/p3-sr-delivery-routes.prompt.md | Ba route/dock, đơn hình+số, kết quả chưa reveal, tuyến boat không giao cắt chữ. |
|Boss/popup Sông | mockups/p3-sr-boss-celebration.prompt.md | Boss10 câu, progress không che đồ, clap/action đúng, CTA về overview. |

Mỗi layout có desktop/tablet landscape và mobile landscape nếu reflow khác, thêm portrait rotate-state kế thừa. Sidecar ghi tọa độ safe-content, chỗ actor/props/answer/requirement, responsive crop, state start/input/correct/wrong/retry/complete, reduced motion và exact file references. Không tạo15 mockup full-screen nếu trùng layout.

## 4. Prompt tạo asset độc lập sau gate duyệt

Các prompt sau là **spec đề nghị**, trước chạy phải thêm approved mockup path, exact canonical reference, kích thước/consumer/version ở sidecar. Nếu mockup chưa approved thì không chạy. Chỉ reference PNG asset thật để giữ identity, không crop/tách pixels mockup.

**Tham chiếu bắt buộc — Founder sửa hướng mỹ thuật 05/10/2026:** Trước khi viết prompt hoặc generate đường Sông, phải mở và xem trực tiếp cả hai background đang dùng trong runtime:

- [Rừng Số Học — forest-path-panoramic.png](../../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.png) — bản PNG nguồn để tham chiếu; client tải [forest-path-panoramic.webp](../../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.webp).
- [Làng Phép Cộng — addition-village-path-tile.png](../../../apps/game/public/assets/phase-03/addition-village-path-tile.png), kèm [sidecar nền Cộng](../../../apps/game/public/assets/phase-03/addition-village-path-tile.prompt.md).

Hai nền là chuẩn trực tiếp về camera panorama ngang, tỷ lệ cảnh, chất liệu gouache/storybook có chi tiết và phân lớp xa–giữa–gần. Rừng/Cộng là chuẩn camera panorama ngang, chất liệu và tỷ lệ phong cảnh, không bắt buộc Sông cũng đi trên đất. Theo góp ý mới của Founder05/10/2026, Sông lấy **con sông lớn làm cảnh chính, cầu chạy ngang làm dải di chuyển phía dưới**. Mặt cầu rộng, trống, có phối cảnh phù hợp để runtime đặt node/bảng tên và cho bé/Nene đi trên cầu; nước nhìn rõ phía sau và dưới cầu. Giữ chiều sâu nhiều lớp, không đổi thành camera gameplay nhìn gần hoặc phóng đại node/nhân vật. Vị trí và độ uốn đường riêng Sông vẫn được phép theo layout Admin; không sao chép nguyên đường Rừng/Cộng. Background không chứa node, bảng tên, chữ, avatar/Nene hay UI; các thành phần ấy dùng component/asset runtime riêng. Landmark Sông ở overview và mockup path cũ không thay thế hai tham chiếu này. Tham khảo để tạo art độc lập, không crop/collage/extract pixel.

**Background-only — Founder 05/10/2026:** Khi yêu cầu là “background/nền map”, kể cả ảnh concept để review, chỉ generate phong cảnh môi trường và dải đường trống. Tuyệt đối không có header/title/banner/khung giấy, chữ/số, sao thưởng, sồi thưởng/counter, HUD, nút đóng/quay lại, node trạm/đĩa tròn/bảng tên/khóa/halo/badge, avatar, Nene, NPC hoặc boss. Không vẽ placeholder cho các phần này. Sao/sồi ở đây là biểu tượng thưởng, không phải lý do bỏ toàn bộ cây cối tự nhiên khỏi cảnh. Chừa khoảng trống bằng bố cục phong cảnh, không vẽ UI vào đó. Runtime ghép các asset/component riêng từ dữ liệu Admin. Prompt background chỉ reference hai nền runtime Rừng/Cộng; không đưa ảnh nhân vật hoặc full-screen UI làm reference cho job này. Mockup tổng hợp màn UI là deliverable riêng, chỉ tạo khi có yêu cầu rõ ràng; không dùng prompt tổng hợp để dựng background và không dùng ảnh tổng hợp làm texture nền.

### P-SR-MAP — tile đường Sông

Vẽ nền2D Chibi Storybook panorama ngang theo camera, tỷ lệ cảnh và chất liệu gouache của hai background runtime đã link phía trên; ghi kích thước tile riêng trong sidecar, không mặc định ép tile thành16:9. Viền nâu chocolate#5C3D2E. Con sông lớn xanh mint/lam là cảnh chính; một cầu gỗ Chibi vững chãi chạy ngang phần dưới, mặt cầu rộng và sạch là dải đặt trạm. Nước rõ sau/dưới cầu; bờ xa, lau thấp, cây và đá bo tròn tạo chiều sâu. Lan can/trụ không lấn khoảng trống dự kiến cho node, bảng tên dưới node và chân actor; không vẽ các phần runtime ấy vào nền. **Horizontal seamless**: trái/phải khớp tuyệt đối cao độ/màu/nước/mặt cầu/nhịp trụ/lan can, phong cảnh lặp không có điểm đầu/cuối. Không avatar/Nene/NPC/boss/node/biển số/khóa/UI/text. Cầu chính là lối đi ngang; không vẽ cầu dựng đứng hoặc hướng vào chiều sâu cắt ngang tuyến. Không vẽ hai đầu cầu trong một tile vì tuyến phải kéo dài theo placements Admin. Không3D/gloss/neon/black outline/watermark. Background không alpha; layered foreground chỉ tách nếu animation thật cần và đã duyệt. Kiểm seam bằng ghép lặp cho QA, không kéo ảnh rộng ra tổng path.

### P-SR-BANK / DOCK / BEAVER — ba nền gần

Canvas1920×1080 phù hợp game landscape, perspective hơi từ trên xuống thống nhất canonical props. BANK: đất rộng tiền cảnh, nước ở trung cảnh, vùng đá nhảy rõ. DOCK: sân bến khô rộng đủ hai khay/cân, gỗ thấp phía sau không che vật. BEAVER: sân bến rộng, mặt nước chứa thuyền gần hoặc bè vừa đếm, khung trời/giấy yêu cầu có safe content. Chừa vùng trên cho paper yêu cầu, dưới cho answer tray, hai góc cho actor đã duyệt. Không props tương tác/NPC/câu trả lời/text/lock/UI bake vào nền. Pastel ấm, chocolate outline, không shadow nặng/3D. Chỉ generate nền hiện tại cần, reuse cho consumers cùng context.

### P-SR-BOAT — boat/cargo/dock family

Thuyền gỗ Chibi rỗng, nhìn hơi từ trên xuống đúng nền, thân thấp không che kiện; silhouette bo tròn, bên trong đủ slot quan sát tới20 đơn vị khi grouped. Một kiện gỗ nhỏ là một sprite rời đơn vị, khay bến rỗng cùng perspective. Từng file transparent alpha sạch, không quantity/glyph/actor/text bake. Origin/pivot/thông số lòng chứa ghi rõ. Không dùng xe quả/cắt thuyền từ mockup; không auto sinh action chèo nếu story không cần.

### P-SR-ACTIONS — Vịt/Rái Cá/Hải Ly

Reference exact model canonical. Sinh action cần cho current screen: Vịt nhận/vẫy/cầm vợt; Rái Cá lấy đồ/carry/guide ở bến; Hải Ly guide crane/clap. Cùng mặt, màu khăn/áo, hình cơ thể; mỗi frame canvas/baseline/scale/pivot giống nhau. Clap đề nghị4–6 frame bàn tay mở→khép→mở, duration nhẹ; sheet idle không gọi là clap. Không bake đồ mà runtime đếm vào actor. Transparent sạch, chống halo, không crop mockup. Frame count chốt theo story/art review, không sinh cả action pack của đảo trước.

### P-SR-LEAF / LOG / ROUTE — family ba mini game mới

LEAF: một lá tròn mềm nhìn mặt trên, một vợt gỗ đan nhẹ với vùng lòng rỗng, pose nhấc có khớp tay/actor nếu cần. LOG: một thanh gỗ bo tròn rõ một đơn vị, bè rỗng, crane phần thân/cánh/dây riêng với pivot đúng. ROUTE: bến giao rỗng/cọc marker trung tính, đơn hàng không chữ số bake; đường/số/quantity do runtime. Mỗi PNG alpha, viền#5C3D2E, matte pastel; tránh các nhóm bake trông không đếm được. Reuse boat/cargo nếu đúng scale/perspective. Các scene keys mới chưa cấp nên sidecar dùng consumer proposal rõ, chuyển sang canonical screen ID sau approval.

## 5. Hợp đồng kỹ thuật art và animation

- Runtime Canvas2D Phaser4.2.1 pinned. Không icon HTML/SVG/font icon; sprite math glyph theo chuẩn dự án, captions Việt theo override Founder.
- PNG/atlas khi hợp family; alpha sạch, sidecar exact prompt/ref/provenance/hash/revision, manifest consumer và trạng thái planned/generated/reviewed/accepted tách rõ.
- Nền tile O(1) panels, giữ tỉ lệ, kiểm mép lặp; water overlay tối đa một effect nhẹ trong viewport, không texture động full-screen.
- Actor preload theo selected avatar/current NPC/boss; ba avatar action coverage, không load9 khóa. Chỉ một idle timer/blink per actor, shutdown dọn timer/tween/audio.
- Chạm/kéo≥64×88px; close theo tọa độ chuẩn; node zone chuẩn. Bảo đảm kích thước chạm thực tế sau FIT qua Founder mobile QA; canvas pixels không tự chứng minh dễ dùng.
- Câu/text trong lòng paper thật, measured wrap+stroke+padding, không đè nhân vật/props, không thu nhỏ cả block theo câu dài. Artwork có content-rect rõ.
- Feedback completion loại idle loops, deadline phục hồi hữu hạn, idempotent; giảm chuyển động không có jump/fireworks, mute không chặn CTA.

## 6. Audio inventory và voice theo instance

| Nhóm | Reuse/gap | Consumer và hạn chế |
|---|---|---|
|tap/wood/snap/correct/soft_retry/stone-step | Tra manifest/loader thực tế trước bổ sung |1–15, không harsh buzzer, một cue/câu. |
|island-clear-v1.wav | File shared có thật | Popup Sông, stop khi scene rời, không voice trùng reward. |
|water-ripple, paddle/boat, wooden-cargo, crane nhẹ | Proposed gaps nếu kho chưa có |1/10/12–14, finite, không audio dài. |
|river ambience | Proposed một loop nhẹ | Path/gameplay khi settings cho phép; chỉ một loop và dừng scene. |
|voice Việt theo template/số runtime | Audit voice cache/provider đang dùng | Không hardcode9−4 trong replay đã sinh8−3; narration hủy khi đổi câu, idle nhắc3s chỉ hints ON. |

Không chọn thêm provider/key/service trong plan này. Nếu thi công cần ENV mới thì cập nhật README/.env.example/SETUP bằng write-only patch theo rule, Founder tự nhập giá trị; tuyệt đối không đọc ENV. Voice generation/caching phải kế thừa policy audio đang có và không block gameplay khi offline.

## 7. Gate kiểm art và evidence

Inventory toàn family → mockup review → current-screen asset gaps generation → alpha/pivot/frame/seam/quantity/content-rect inspect → register canonical → Admin preview/client code → checks/server → Founder manual art/touch/audio/mobile → accept màn rồi màn tiếp. Chụp gallery **gameplay default thật** qua flow backend full batch/resume hoặc Thử lại ảnh được Founder chủ động kích hoạt; persisted WebP/server confirm, không mockup thumbnails. Chưa có quyền browser/capture ở lượt plan, toàn bộ visual/audio/gallery thực tế **pending**.

## Current-screen mockup checkpoint05/10/2026

Đã generate [p3-sr-path-v1.png](mockups/p3-sr-path-v1.png) qua built-in image_gen và copy nguyên PNG; [exact prompt/identity/inspection/state/responsive](mockups/p3-sr-path.prompt.md). **Status rejected-by-Founder05/10/2026: bố cục, tỷ lệ cảnh và chất liệu không theo hai nền runtime Rừng/Cộng. V1 chỉ lưu lịch sử, không làm tham chiếu cho lần dựng lại.** Agent đã xem canonical Bo/Nene/landmark và ảnh output; background runtime chưa generate, seam/mobile/Canvas chưa kiểm. Không đăng ký PNG mockup vào registry runtime hoặc gallery. Không tạo toàn bộ art của15 màn trước khi hoàn chỉnh từng view.

### Concept Sông cập nhật — sông lớn và cầu ngang, Founder05/10/2026

Cảnh chính là con sông lớn; cây cầu chạy ngang phần dưới thay lối đất men bờ. Runtime đặt node trên mặt cầu và cho avatar/Nene di chuyển trên đó, dùng nguyên component node/bảng tên/hit area chuẩn. Mặt cầu phải đủ khoảng trống cho bảng dưới node và chân actor; lan can/trụ không che chúng. Cầu tiếp tục qua hai mép tile, nhịp ván/trụ/lan can và nước nối seamless, không bake hai đầu cầu, node hay nhân vật. Kiểm layout/hop theo mặt cầu bằng Admin preview trước publish; không ép dùng nhịp cao độ draft cũ nếu làm node nằm ngoài cầu. Thay đổi chỉ ở map path, không đổi ba background gameplay gần,15 trạm, kiến thức, mini game hoặc luật mở đảo. Đây là concept theo góp ý; ảnh mới/trạng thái review ghi ở checkpoint background cầu ngang phía dưới, chưa texture runtime/Canvas nghiệm thu.

## Checkpoint background cầu ngang —05/10/2026

Đã tạo [concept background v3](mockups/p3-sr-bridge-background-v3.png) và [sidecar exact prompt/provenance/inspection](mockups/p3-sr-bridge-background-v3.prompt.md). V2 lấy đúng hai background runtime Rừng/Cộng làm references; v3 chỉ chỉnh mặt cầu rộng hơn để chừa vùng node/bảng/actor. PNG2079×756 được copy nguyên từ built-in image_gen. Agent đã xem ảnh: sông lớn/cầu ngang, không header/title/sao/sồi thưởng/node/nhân vật; không có lan can trước che mặt cầu. **Founder-concept-approved05/10/2026**. Runtime tile candidates và Canvas preview đã triển khai ở checkpoint tiếp theo; native seam/art runtime/published map vẫn chưa nghiệm thu. Seam hai mép/3 chu kỳ, mobile và node fit còn pending. Không lấy concept làm runtime texture. V1 bị loại giữ lịch sử; v2 là intermediate, v3 là concept đã được Founder duyệt. Bước tiếp hiện hành: repair runtime tile/seam/canonical → Founder manual preview chung Admin/client → publish revision map/placement, snapshot+API → manual map QA → màn1. Giữ Admin source-of-truth và15 trạm.

## Triển khai tiếp sau Founder duyệt V3 —05/10/2026

**V3 concept đã được Founder duyệt** (“V3 hợp ý tao”), không hỏi duyệt lại concept. Đã generate riêng hai tile runtime candidates; không copy/crop concept làm texture. V1/v2 vẫn chưa đạt native seam: mean RGB mép11.6706/11.5225,max191/122, yêu cầu0; `pnpm check:region-map-art` hiện trả failure đúng gate. Sidecars/manifest giữ revision/provenance/evidence, không đánh dấu art-approved. Không dùng preview phản chiếu để tuyên bố native tile seamless.

Source đã có Admin **Canvas preview bản đồ** tại `/curriculum/maps/subtraction_river`, iframe Game `/map-preview.html`: dùng Phaser Canvas, component node/foot-anchor tách từ WorldMapScene dùng chung, giữ thứ tự/node/bảng/font/hitarea hiện hành. Nhân vật mẫu chọn Bo/Miu/Dino; đây là Admin fixture, không ghi child/reward/progression. Placements lấy đúng query Admin; danh sách rỗng chỉ hiện cầu, không tạo15game giả hoặc fallback Rừng/Cộng. Kéo ngang/wheel, focus trạm, pool3 background panels giữ tỉ lệ + culling; có lặp nguyên tile kiểm seam và phản chiếu để so sánh. Preview dừng/khởi động theo session+origin+request epoch, lỗi asset/timeout hữu hạn và nút mở lại. Chưa publish/client island consumer/unlock.

Default form cho **bản nháp mới** đổi assetId `subtraction_river_path_tile_v1`, cao độ650/660/650/640 để nằm trong mặt cầu; không ghi đè draft DB đã lưu, không tự sửa game/placement hoặc15 trạm Cộng. Form nhập sai cao độ dừng preview và báo lỗi. Lưu draft vẫn phải qua phiên Admin và optimistic revision; chưa gọi POST live do không có phiên Admin trong shell.

Game/Web typecheck, `check:region-map-authoring`, `check:template-gallery`, `check:addition-village` PASS. Kiểm Cộng này bao gồm baseline source12/historical/replay; API local thực vẫn15 source database. HTTP local `/map-preview.html` và PNG trả200, map Admin API401 đúng phân quyền. Không browser/capture hoặc ENV/git/deploy. Build Game/trạng thái cuối ghi ở README hiện hành. Gallery fingerprint đã invalidate do source/art đổi; actual stored images cần backend batch/repair theo contract, chưa chụp/upload hay duyệt ảnh.

**Còn lại ở gate map:** sửa native seam bằng image_gen và kiểm lại; Founder manual Canvas/3chu kỳ/mobile/node-fit tại Admin. Sau map đạt mới nối publish/public snapshot/client region/unlock và các màn, không tuyên bố đã phát hành Sông/15 trạm chỉ từ source preview.

## Sông — tile v5 đã đạt native seamless,05/10/2026

Founder đã cho phép script nối mép: **“cho phep làm di”**. Đã tạo runtime PNG v5 riêng từ runtime v4 bằng `scripts/repair-river-tile-seam.py`, chỉ sửa128px mép phải,1951 cột/93,84% giữ nguyên pixel; source hash không đổi. Không dùng mockup pixel, không flip panel runtime. `pnpm check:region-map-art` mặc định kiểm v5: **mean0/max0/nativeEdgesIdentical=true**. Candidate v1–v4 giữ nguyên file/status fail và vẫn audit được qua file args. Agent đã xem full tile và [ảnh nối native](reports/subtraction-river-native-seam-v5.png); đây là art diagnostic, không Canvas/gameplay/gallery evidence.

Registry thêm `subtraction_river_path_tile_v5` nativeSeamReady=true; form draft mới đề nghị v5, saved Admin draft/revision không tự đổi. Admin chọn **Tile v5 — mép khớp**, kiểm **Lặp nguyên tile** và **Tới mép nối tiếp theo**, sau đó node/bảng tên/hero/Nene qua mô phỏng tiến độ và resize. Notice phân biệt pixel gate đạt với Founder manual QA còn pending. Client render vẫn pool3/culling/proportional scale.

**Chưa publish/mở Sông:** runtime release capability=false,15 game Sông chưa tạo/publish, client WorldMap consumer chưa nối. Không authenticated DB save/publish, region activation, migration, browser test, git hoặc deploy. Quyền nối mép không thay nghiệm thu Canvas/mobile/gallery. Gate tiếp theo là Founder kiểm map Canvas trước triển khai màn1; plan15 trạm/ba mini game mới/extension/domain trong10→20 giữ nguyên. Các đoạn “chờ cho phép script” phía dưới là lịch sử trước phản hồi này.

