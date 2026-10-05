> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3 — Hợp đồng mechanic để review

Lịch sử triển khai/kiểm chứng xem [Nhật ký dự án](../../CHANGELOG.md); không append log vào đặc tả này.

> **Scope/contract hiện hành — 04/10/2026, sau gate 3.A:** đọc [audit source](catalog-source-audit-2026-10-04.md) và [Founder plan](founder-review-plan-2026-10-03.md). Scope 110 curated nodes (17 seed Rừng +93 mới), 17 preset legacy nâng cấp tương thích ngược +18 hồ sơ H1–M3; thử đủ 33 dạng bài; 03M có layout riêng, tổng dự kiến 20 layout. Gameplay toàn catalog (3.B) → Admin manual create/edit/Canvas playtest (3.C) → mapping từng node (3.D) → từng đảo (3.E). Các bảng 64-row/54 concepts, 03M reuse-only, 03D practice-only hoặc gate toàn bộ mapping đảo trước gameplay bên dưới là baseline lịch sử đã được thay thế ở các điểm này; giữ để truy vết. Không lấy số liệu cũ làm scope mới. Các yêu cầu art/input/animation/version không mâu thuẫn vẫn áp dụng.


> Draft 02/10/2026. Screen ID khác mechanic discriminator/authoring preset. Tất cả extension chưa triển khai; kích hoạt sau 03.1/03.2. 03H–03L và 03M không mặc nhiên được duyệt.

## 1. Hợp đồng chung

Một request phải gắn childId/context, regionId/placementId, blueprintId/version, schemaVersion/validatorVersion, question IDs và seed/descriptor nếu practice. Legacy nf_001–nf_010 giữ adapter exact; nf_009 route 03E. Runtime mới phải reject data thiếu/ngoài range/không hỗ trợ; không suy optional field thành legacy khi payload mang version mới.

States chung: loading → ready → input → submitted → validating → correct/incorrect → finite-feedback → result-hold → next/complete. Pause đóng băng input/timers/tween; resume đúng state; resize reflow không đổi math; shutdown hủy voice/owned cues/listeners. Submit một lần mỗi question action; sai có bloop/return, không gợi đúng khi hints OFF. Retry giữ question/version và chỉ IDs sai. Practice generator deterministic có validator và seed version, không LLM runtime.

UI dữ liệu toán không bake: digits/signs sprites; captions Việt ngắn theo requirement setting; cùng font/token được duyệt cho thứ/ngày/cm khi bài cần. Hints không tự bật; âm thanh không là completion dependency. Drag có tap-select/place; không multi-touch bắt buộc. Hitbox ≥64×88, snap <50px theo coordinate space thiết kế và QA kích thước thực.

## 2. Reuse/change tám ID Phase 1

| ID | Baseline phải giữ | Extension tối thiểu đề xuất | Validate / asset / QA trọng yếu |
|---|---|---|---|
| 03 | Tap mỗi token một lần; apples/acorns | Đếm/phân loại mục tiêu nếu có source; không bắt buộc +2/+5/+10 | Target set từ payload; đúng object count; không gom sáng tiết lộ đáp án; canonical counted states |
| 03A | +/− hai số trong 10, prop drop area | Tách/gộp, group/multi-target khi bài cần; thao tác từng vật một | Object ownership/target capacity; conservation of quantity; không hiện subtotal đáp án; taps thay drag |
| 03B | Seed sequence +1/missing; chosen hero jump | Backward/step arithmetic khi nguồn yêu cầu; không coi compiler đã hỗ trợ | Step sequence/intermediate value không âm/ngoài range; landing mới commit; số đủ readable ở mobile |
| 03C | So quantity/sign; balance neutral trước đúng | So biểu thức/số hoặc length compare chỉ khi adapter đúng hình thức | Math derives expected sign; không dùng cân nghiêng để chỉ dài hơn; không cân kg nếu không source |
| 03D | Sorting supplemental practice, chưa Admin-supported | Order numbers/length; classify phải xét 03A multi-target, không ép vào sorting | Comparator đúng; equal values/ambiguous order policy; không mở Admin trước compiler/sandbox support |
| 03E | nf_009 story adapter của compare_balance | Missing operand/result/sign theo discriminated task | Solvability; tập nghiệm duyệt, option coverage; không optional tự do; câu prompt/props biểu diễn cùng phép tính |
| 03F | 4 plane-shape tokens/sockets | Rotation/2-piece compose chỉ khi objective yêu cầu | Exact allowed orientation/symmetry; fit geometry; không tracing gesture bắt buộc; sprite alpha/anchors |
| 03G | Forest boss steps đã pin | Region boss config/obstacle và question adapters được registry hỗ trợ | Step IDs/expected/options; completion proof đủ; award once; không hardcode ba dạng Forest cho tất cả vùng |

Không nâng cấp cả tám trong một lượt. Một change phải có level consumer, source và regression evidence. Tách narrative/art variant khỏi interaction/schema change.

## 3. Candidates mới và acceptance toán

| ID | Task/input proposal | Validator bắt buộc | Asset/geometry | Sai/retry và điều kiện review |
|---|---|---|---|---|
| 03H | Compose tens/ones; bundle/unbundle; select number-grid cell | n = 10×t + u; biểu diễn chuẩn u 0–9 sau normalize; 10 que = 1 chục; grid neighbor theo declared layout | Bó/rời cùng family, digits động, columns không label sai; không render 100 ô quá nhỏ | Return invalid target, không đổi quantity khi sai; gesture vòng tròn chỉ optional; tap bundle thay thế; Soroban ngoài core |
| 03I | Align 0, repeated nonstandard units hoặc đọc cm theo nguồn | Logical length/endpoints/unit scale; pieces liền nhau không overlap/gap; answer đúng unit | Ruler marks chính xác và digits riêng; toàn ruler/object cùng scale transform; cm là model unit, không physical screen cm | Mốc chưa khớp chưa nhận số đo; không flash endpoint đáp án trước submit; displaced-zero trap chờ source/review |
| 03J | Read/set exact hour; drag hour hand hoặc tap hour | Hour canonical 1–12; minute hand tại 12 cho task giờ đúng; angle/hour mapping và wrap đúng | Center pivot, hand touch handle, art face không méo; resize preserves hour | Nearest hour snap theo tolerance; không tự AM/PM/24h/08:00 nếu source không cần; minute hand không drag trong core |
| 03K | Weekday ordering/date lookup/day relation nếu nguồn có | Valid date theo calendar model; leap/month rollover khi task có ngày; 7-day wrap Sunday→Monday | Date/weekday runtime; Vietnamese captions/audio được duyệt; không English labels trong art | Tap tile rồi slot, không bắt buộc xé/swipe; lịch tháng chỉ nếu source chứng minh |
| 03L | Identify cube/cuboid, front/behind/left/right/up/down | Target solid class hoặc relative relation với viewpoint explicit | 2D authored sprites/frames; silhouette không gây nhầm cube/cuboid; occlusion không giấu đáp án | Chọn/place chính xác; không 3D renderer, face counting, physics tower hay mê cung ngoài scope |
| 03M concept | Bus boards/alights through stops | Intermediate counts không âm; passengers/operands conserve; final computed answer | Skin reuse nếu narrative cùng interaction 03A/03B/03E | Không cấp final ID trước reuse/change/new evidence; bus/train/boat skins không tạo ba mechanics |

Mỗi candidate cần positive/negative fixtures, boundary values, duplicate input, touch alternative, pause/rotate/shutdown, mute/hints/reduced-motion, incorrect-only retry, preview context và current selectable heroes/cosmetics. Schema UI chưa được gọi supported trước renderer + server validator + Admin preview gate đều pass.

## 4. Boss composition và generator

Boss 03G mới lấy steps từ compiled child questions, mỗi step giữ mechanic/payload/version và objective reference. Không lấy câu bất kỳ từ toàn Lớp 1 để lấp boss cuối nếu prerequisites chưa học. Subquestion hoàn thành không tự grant level completion; award phải dựa run proof đủ step. Wrong feedback không xóa step đã đúng, retry chỉ sai giữ snapshot.

Practice generator chỉ công bố khi có property checks: constraints theo SGK, mọi bước/answer hợp lệ, options có nghiệm, props đủ đúng quantities/geometry, question text tương ứng data, determinism theo seed + generatorVersion. Không có generator an toàn thì không mở Chơi mới cho template đó; không random tự do rồi tin isValid.

## Delta 03M sau Founder thử — 04/10/2026

[Trạm hai khu và xe tám cửa](03m-bus-stop-interaction.md) là contract hiện hành cho M1/M2/M3 và câu bus trong B10. Thay thế cách xếp NPC nhỏ trên kính/trả khách ra mép trái của bản 3.B đầu. Các contract khác giữ nguyên. Asset missing của lượt này: xe v3 mở tám cửa alpha và trạm gỗ v2; reuse NPC qua portrait frame, canonical UI/glyph/shape và avatar. Prompt sidecar đầy đủ nằm cạnh PNG trong shared registry. Chờ Founder Canvas/touch QA.

## Optional authoring presentation fields — 04/10/2026

Runtime `phase3-v19-template-gallery`: B10 optional `bossActorAssetId` validates against five canonical island bosses, preserves snapshot/scoring/exact10 and replay. Missing field remains valid (preview defaults to lion); no rewrite of saved payload. Admin create/edit exposes Vietnamese names. Clock activityAsset whitelist extends to four food IDs and backpack_dino, preserves three legacy IDs. New J3 default cake3giờ; legacy breakfast rendered with food_breakfast according to activityVi, not a decorative plate. Skin/NPC choices do not change math.

Bus crew/arrival skin arrays and actual assigned seats are scene work state. Original passengers can alight arbitrarily; only passengers still on vehicle carry into the next consecutive route question; arrivals fill released seats. Pool12 yields default7 different species, safe repetition above12. Schema ranges, scoring, compilation/question IDs and Forest seeds stay unchanged. Stop is left; bus departs right fully off-screen. Context/audio/animation rules and pending manual acceptance: [03M](03m-bus-stop-interaction.md), [cast](npc-island-cast.md), [report](reports/phase-3b-manual-handoff-2026-10-04.md).

## L1 extension hiện hành — runtime v20, 04/10/2026

`spatial_blocks` mode `solid` hỗ trợ `solid`: cube/cuboid/cylinder/cone. Optional `solids` là danh sách2–4 ID khác nhau, có khối mục tiêu; compiler validate và runtime render cùng danh sách. Thiếu `solids`: mục tiêu cube/cuboid giữ2 lựa chọn cũ; mục tiêu trụ/nón mở4 loại. Replay khóa domain này trước randomtarget, không tự thu hẹp khi target đổi. Position/build vẫn dùng hộp/mô hình như trước. Trụ/nón chỉ optional manual theo yêu cầu Founder, chưa xác minh nguồn SGK hoặc phân bổ đảo. 17 Forest seeds không đổi.

## Bài thiếu số hai bước trong giỏ — Founder 05/10/2026

Mở rộng cấu hình Admin A03 (Phép cộng thiếu số) và S03 (Phép trừ thiếu số), giữ mặc định một bước. Trường **Số bước của bài thiếu số** cho chọn Một bước/Hai bước. Hai bước dùng cùng màn03EPlus, `adventureVersion:2`, `mode:two_ops`, `activity:missing`, `journeyVersion:2`, `a/b/c/op1/op2/answerSlot`; không thêm catalog client hoặc instance tự publish. Admin chọn độc lập hai dấu ++/--/+-/-+ và đúng một ô trống ở a, b, c hoặc kết quả. Kết quả trung gian và cuối phải là số nguyên0–20; compiler tính đáp án, giữ metadata khi Tạo/Sửa/OCR manual review/preview/lưu. Chuyển về một bước đổi ôc vềb. Không đổi blueprint/revision/placement đã publish của av_005/av_014 hoặc dữ liệu Founder đã test. Khi Founder chọn cấu hình mới và lưu/publish trong Admin, client nhận immutable revision qua flow hiện có.

**Bé chơi:** thấy biểu thức hai phép tính với một ô trống. Một giỏ ở giữa hiện lượng đầu, giữ800ms; từng quả thêm rơi vào giỏ hoặc từng quả lấy ra bay lên và fade350ms. Giữ kết quả bước đầu500ms rồi minh họa bước thứ hai; sau cùng giữ lượng cuối và mở trả lời. Không hiện lời hướng dẫn chứa giá trị của ô trống. Chạm giỏ xem lại cả hai bước; khóa trả lời trong animation, sai sau khi xem xong vẫn được chấm bình thường. Wrong answer/resize giữ trạng thái đã xem; reduced motion hiện lượng cuối trực tiếp. Bước có lượng0 vẫn chuyển hữu hạn; shutdown kiểm board/scene sống.

**Art và parity:** reuse wicker_basket, tree_apple/berry/carrot/life_square_cookie, number_glyphs/math_signs/number_socket/number_tile và background canonical; không asset gap, không trích ảnh mockup. Preview Admin và client cùng ArithmeticAdventureBoard/compiler, practice giữ hai dấu và vị trí thiếu số; validator dùng cùng compileContent. Gallery mô tả A03/S03 cập nhật; visual fingerprint invalidation cho renderer chung. Actual A03/S03 thumbnail generation và Canvas/touch/audio/mobile/resize chưa kiểm, Founder manual QA pending; không tự browser capture.

**Local/Vercel:** không ENV/key/schema/migration/dependency mới; deploy Game/Web theo flow hiện có rồi refresh Admin/client. Trong Admin chọn A03/S03 → Hai bước → nhập ba số, hai dấu và ô trống → preview → lưu revision/publish theo quyền hiện có. Mẫu một bước và revision cũ giữ tương thích.

## Miền số nhập môn S02

S02/nhảy lùi minh họa (`adventureVersion:2`, `activity:stones`) cho phép optional `operandMax` nguyên1–20, nhập bằng **Số lớn nhất trên đường đá** trong Tạo/Sửa/OCR review. Compiler dùng giới hạn này cho a/b; PRNG và exact-domain v3 chỉ trả đề compiler chấp nhận. Đặt10 cho trạm nhập môn Sông:0≤b≤a≤10, có66 biểu thức hợp lệ, bao gồm kết quả0 và bước0. Chỉ đặt `resultMax:10` không giới hạn a/b;20−15=5 vẫn có thể hợp lệ nếu chưa đặt operandMax. Payload thiếu trường giữ miền20, không cập nhật blueprint hoặc descriptor lịch sử. Preview/client dùng cùng compiler/renderer.

### Kéo quà Sông — legacy subtraction opt-in

`drag_drop` với `deliveryContext: river_gift`, `initialCount:a`, `removeCount:b` yêu cầu1≤b≤a≤10. Compiler tạo `<levelId>:gift` (đáp án b, lựa chọn0..a để chấm cả lượng giao sai) và `<levelId>:answer` (a−b); mỗi attempt giữ revision/seed riêng. Form `subtraction` Tạo/Sửa/OCR có Bối cảnh kéo bớt; round-trip giữ mode, chuyển về classic xóa deliveryContext, metadata-only không làm mất dữ liệu. Thiếu mode giữ một câu và miền lịch sử0..10.

Trước xác nhận: từng quả thuộc đúng một nhóm, chuyển hai chiều không giới hạn ở b, drop ngoài trả về vị trí cũ và không chấm; chạm chọn/chạm cả giỏ hoặc kéo, keyboard1..9/0 chuyển quả và Enter xác nhận. Xác nhận sai giữ lượng/đồ, không skip kể cả policy không lặp ngay. Đúng lượng giữ nhóm đã tặng, khóa transfer và chấm số còn lại; sai kết quả giữ hai nhóm. Retry riêng câu còn lại dựng lại b quả đã tặng từ blueprint pinned; redraw/resize giữ session, cancel/pause/shutdown gỡ listener. Replay v3 có55 rank, hai response compiler/API cùng semantics; practiceExpected hỗ trợ cả hai ID.

#### Default đơn giản cho Lớp1 — deliveryVersion2

Founder06/10/2026 thay default hai bước bằng `deliveryContext:river_gift,deliveryVersion:2`: compiler chỉ có `<levelId>:answer` (a−b), session kind remove/moves b. Mỗi tap tự bay hoặc drag sang vùng rổ Vịt, tối đa b; đủ b khóa chuyển và tự hiện options, không có gift response/nút xác nhận/undo/overdelivery. Sai kết quả giữ moved; redraw/resize/retry giữ lượng; đáp án số0 hợp lệ. Sau đúng mới hoàn tất phương trình. Version absent/1 giữ contract hai bước lịch sử ở trên; Admin form giữ payload khi metadata-only, có nút nâng mode explicit tạo revision mới. Exact-space vẫn55 rank nhưng fingerprint phân biệt version2, API/practiceExpected dùng revision pinned.

V2 dùng npc_river_duck_hold_apple_basket: Vịt240px cầm rổ dài, source basket190px, táo80px giữ cùng cỡ trên nguồn/bay/đã nhận. Mỗi chuyến chạm/kéo hạ đúng vị trí đặt theo số đã giao, bay cong hai chặng240ms, thành trước rổ là frame riêng của sprite runtime để che phần dưới quả. Không đổi pose rổ bánh S04 hoặc legacy v1.

Gameplay và hoạt cảnh Lớp1: ưu tiên một thao tác trực quan mỗi lúc, props/nhân vật đúng vai trò và dễ thương, giọng ngắn nói đúng việc cần làm. Không thêm nút xác nhận, bước chấm phụ hay đơn hàng/undo nếu không cần cho kỹ năng toán của màn; xác định riêng lúc minh họa và lúc chọn đáp án. Đây là yêu cầu Founder06/10/2026 từ review trạm2.

### S03 chạm/kéo táo cho Rái Cá — opt-in river_take

`adventureVersion:2,profile:S03,activity:missing,mode:missing_sub,illustrationContext:river_take,answerSlot:b,op1:-,operandMax:10,tokenAsset:tree_apple` giới hạn1≤b≤a≤10. Một câu đáp án b trong `a−□=a−b`, không chấm remainder; compiler từ chối mode/slot/dấu sai, practice fingerprint riêng và55 rank. Tạo/Sửa/OCR manual review có selector minh họa; metadata-only giữ payload, mode classic/revision lịch sử không đổi.

Một rổ nguồn cùng vị trí trước–sau; bé chạm hoặc kéo từng quả, quả bay cong hai chặng240ms vào rổ đang cầm của canonical Rái Cá220px. Rổ nguồn220px, táo80px giữ cùng cỡ nguồn/bay/đã giao; pose riêng npc_river_otter_hold_apple_basket có frame basket_front che phần dưới token, không dùng rổ dưới chân. Trong chuyến bay, nguồn + đã giao + quả bay = a. Chỉ mở thẻ số khi đã chuyển đủ b quả; sai giữ nhóm đã chuyển, redraw/resize giữ ID từng quả trong work.moves, không tự chuyển táo. Reduced motion chuyển ngay khi thao tác, vẫn chờ đủ b mới mở thẻ; flight có deadline hữu hạn và destroy/shutdown hủy callback. Form Tạo/Sửa/OCR nêu rõ chạm hoặc kéo, prompt không còn yêu cầu chạm rổ xem lại. Reuse táo/rổ/Rái Cá canonical, không lấy pixel mockup. Pose cầm rổ táo rộng đã được tạo từ actor canonical; Canvas/mobile/alpha và feedback nhận còn Founder manual gate. Preview Admin và client cùng ArithmeticAdventureBoard, gallery revision tự invalidation; actual WebP/Canvas/mobile QA theo gate.

### S04 câu chuyện Vịt mang bánh — opt-in river_story

`adventureVersion:2,profile:S04,mode:expression_sub,activity:recipe,illustrationContext:river_story,op1:-,operandMax:10,tokenAsset:life_square_cookie` có1 câu với expected full equation `a-b=r`, với r=a−b, miền1≤b≤a≤10. Thẻ đúng, phép cộng a+b, và phép trừ a−result=b phân biệt lượng rời đi; khi b=result thay thẻ trừ thứ ba bằng b±1 để tránh duplicate. Mỗi lần chỉ3 thẻ unique, đáp án theo câu chuyện, không theo tính đúng của đẳng thức nói chung. Session shuffle deterministic giữ retry; exact-space55 rank, fingerprint context riêng, legacy S04/recipe không có context giữ expected biểu thức cũ.

Form chung Tạo/Sửa/OCR manual review có selector **Cách kể chuyện phép trừ**, đặt số/bánh/giới hạn; compiler kiểm profile/mode/context/quantity/token/op, metadata-only không mất mode. Runtime dùng chung finite observer với S03 nhưng khay bánh và canonical Vịt/rổ nhỏ riêng, không dựng rổ kết quả thứ hai. Intro1s, bay300ms/chiếc, mở cards sau hết lượng; reduced motion cuối ngay, chạm khay replay, sai giữ lượng/redraw. Thẻ gỗ320×150, hit tối thiểu theo display ratio, năm glyph46px/symbol38px và spacing52 nằm trong phần giữa; slot430×180. Chạm auto snap hoặc drag/outside-return reuse gesture helper; đúng đi qua feedback chung và hiện đẳng thức, không thêm câu chấm hoặc nút xác nhận. Reuse canonical props/token/NPC/wooden sign; gallery source fingerprint invalidate, không dùng mockup crop. Canvas/mobile/giọng/pose nhận bánh và actual thumbnail theo Founder gate, source tests không thay manual QA.

#### Vịt sở hữu bánh ngay từ đầu — storyVersion2

Default selector đặt `storyVersion:2`, Sửa v1 có nút nâng explicit **Đổi sang Vịt cầm rổ bánh**; payload/revision lịch sử không nâng ngầm. V2 bỏ khay nguồn, reuse `npc_river_duck_hold_basket` với bánh runtime trong rổ đang cầm; giữ a chiếc1s rồi chuyển từng chiếc sang rổ riêng cạnh canonical Rái Cá. Nguồn thuộc Vịt ở trái, người nhận ở phải, còn a−b tại cùng rổ Vịt. Bánh nằm trên layer actor để không bị rổ baked che, default6 có2 hàng3 chiếc50px; miền7–10 dùng2 hàng5 chiếc36px. Chạm rổ để xem lại, giữ gate/options/sai/reduced/finite sequence như v1; expected/domain55 không đổi, fingerprint phân biệt2. Form/preview/client dùng cùng version, gallery invalidation trong lượt sửa. Không asset mới/crop; source tests kiểm actor-owner/layer/count, khả năng đếm/mobile/pose và actual gallery Founder manual QA pending.

#### Hai bạn cùng cầm rổ — storyVersion3

Default mới storyVersion3, form Sửa nâng explicit **Đổi sang hai bạn cầm rổ**; v1/v2 giữ renderer và lịch sử. Vịt/Rái Cá cùng chiều cao560 và baseline, đặt trái/phải ngoài vùng bảng phép tính. Rái Cá dùng canonical action mới `npc_river_otter_hold_basket`, có rổ trống trong pose; không thêm rổ dưới chân. Bánh runtime overlay nằm trên rổ của từng actor; nhận bánh cùng cỡ nguồn, quantity/gate/options/practice55 giữ nguyên, fingerprint riêng3. Asset giữ identity Rái Cá v2, generate độc lập bằng built-in imagegen từ canonical actor/duck-held pose, không mockup crop. Art/Canvas/mobile/actual gallery theo Founder manual gate.

#### NPC nhỏ, bánh dễ đếm — storyVersion4

Vịt/Rái Cá cùng220px (tăng nhẹ từ200), bánh mặc định6 chiếc28px thay18, ba cột và hai hàng; miền7–10 dùng22px/ba cột. Hai rổ cùng cỡ token, flight và settled dùng cùng vị trí hạ xuống. Khi đáp án đúng snap vào slot, ẩn thẻ nhỏ và vẽ đẳng thức trên bảng lớn, tránh hai khung gỗ lồng nhau. Blueprint/history/grade/campaign/placement không đổi; shared runtime Admin/client, gallery live fingerprint invalidates. Không chạy debug/checks khi Founder chưa cho phép; Canvas/mobile/actual WebP pending.

## R01–R08 — hoạt động phép trừ opt-in Admin

`task_variant`, `riverVersion:1`, `profile:R01…R08`, mode tương ứng trong `river-games.ts`. a1…10,b0…a; R08 có `maxQuantity:10|20`, trên10 chỉ cho phép trừ không nhớ (đơn vị a≥đơn vị b). Compiler tính lại result, reject version/mode/range không hợp lệ. Không tự chuyển historical adventure/story.

| Profile | Dữ liệu bổ sung | Response và gate |
|---|---|---|
|R01|Không|Confirm số còn theo lượng lá chọn thật; undo|
|R02|groups2–5 nhóm, mỗi nhóm1–3, sum=a; b phải là subset sum|Confirm a−tổng khúc trong nhóm chọn, không đếm số bè; visual trôi480ms/quay về320ms, hitbox cố định; reduced cập nhật ngay; không star trên phương trình|
|R03|result=a−b là lượng cần giữ|Confirm lượng hái thật b, slot b giấu đáp án|
|R04|secondA/B độc lập trong10|Dấu so sánh hai remainder, chờ cả hai minh họa|
|R05|operatorTarget ±,b>0,result≤10|Dấu theo thêm/bớt, chờ minh họa|
|R06|zeroCase all/none; b=a/0|Số0 hoặc a sau minh họa|
|R07|Không|Chọn cầu theo remainder, chờ minh họa|
|R08|maxQuantity10/20|Chọn đúng lượng b trước khi chọn remainder; undo/chuyển khay giữ state|

Replay PRNG/exact rank cùng miền compiler, finite enumeration; R04 identity chứa cả hai vế, R02 giữ groups, R08 fingerprint chứa maxQuantity. Không ghi correct answer thay cho amount bé thao tác. Wrong giữ state, destroy dọn deadline/timer; reduced motion bỏ chuyển động và mở answer gate. Shared form Tạo/Sửa/OCR, catalog default và gallery live fingerprint cùng runtime preview/client. Asset cây trống `river_apple_tree` để táo là token runtime; mọi template mới vẫn cần Founder Canvas/mobile QA. Chi tiết review/link Admin ở [report](reports/subtraction-river-drafts-2026-10-06.md), evidence ở [nhật ký](../../CHANGELOG.md#subtraction-river-current-handoff).

## M4 — Thuyền cập cảng

`bus_trip`, `profile:M4`, `mode:route`, `transport:boat`; sức chứa5–10, ban đầu0–sức chứa,1–5 bến. Mỗi bến trừ khách xuống rồi cộng khách lên, không âm/vượt sức chứa. Một response cuối bến; chỉ mở lựa chọn khi hoàn tất off+on thao tác, dùng số khách thực tế còn trên boong để chấm. Default7−2+1=6; muốn chỉ trừ đặt on0. M1/M2/M3 không nhận transport và giữ renderer/miền lịch sử. PRNG/exact giữ boat, fingerprint chứa phương tiện khi opt-in; retry dựng state theo revision pinned.

Mẫu riêng có trong gallery/form Tạo–Sửa/OCR; không là reskin ẩn. Reuse canonical NPC nhỏ135px, UI/glyph/avatar; boat/harbor/pier/water-splash là raster độc lập trong shared registry. Bến có glyph số lượng và canonical fruit_transfer_arrow xoay xuống/lên, y470 phía trên vùng NPC để không đè đầu khách. Khách lên/xuống đi qua ba waypoint cầu bến (210ms/chặng), idle bob4px/1400ms, correct departure1150ms với5 splash hữu hạn450ms và audio scene-owned. Không wheel dust trong nhánh boat. Reduced motion bỏ walk/bob/splash, fade nhẹ lúc kết thúc; pause/resume/shutdown quản lý âm thanh. Canvas/art/audio/mobile và WebP gallery hiện hành cần Founder manual QA. Không tự debug nếu thiếu quyền theo AGENTS§27.
