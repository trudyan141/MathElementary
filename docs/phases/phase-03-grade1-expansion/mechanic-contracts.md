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

DL01 Núi theo [contract so trực quan hai ván](measurement-mountain-dl01-contract.md): `measure_length`/`mountain-plank-compare`, mountainVersion1, visual_compare, trục horizontal, comparison longer, đúng hai lengths trong practiceRange2–10/chênh≥2 và rowOrder a_first/b_first. Compiler chỉ tạo một response logical length lớn hơn, không hàng/thước/cm; replay mặc định28cặp semantic, đảo hàng chỉ cosmetic. Default/form Tạo–Sửa/OCR, compiler, shared renderer, practice/boss adapter và gallery dùng cùng payload; I1–I3 không đổi. Mẫu source không phải instance Admin đã lưu/publish; ID/revision/parity thực tế và Founder QA theo nhật ký.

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
|R02|raftVersion2: a1–10,b0–a; từng khúc độc lập, groups không quyết định lượng. Absent/1 giữ groups2–5 nhóm, mỗi nhóm1–3, sum=a/subset b lịch sử|V2: khúc trên bờ, chọn0…a ghép một bè; thả chấm a−selected.size kể cả sai. Không star; V1 giữ chọn nhóm/trôi480ms/undo320ms|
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

### R02 ghép một bè từ từng khúc — raftVersion2

Mẫu mới R02 dùng raftVersion2. Từng khúc trên bờ dưới dòng sông, mặc định8 khúc thành hai hàng4. Chạm khúc đưa vào một bè duy nhất trên nước; chạm lại khúc mờ trên bờ để trả về. Tất cả1…a khúc đều được ghép, không ép nhóm2 hoặc giới hạn ở b. Nút completion_button với bàn tay giơ ngón cái trong viền hoa gỗ ở giữa phía trên sông thay dấu bằng; bè dùng asset river_raft AI-generated và các frame gỗ buộc dây, không dùng forest_log xoay/nơ. Thả bè trôi1900ms theo centerline cong của forest_stream rồi chấm số còn thật a−selected.size. Chọn0 cũng gửi số còn a; chọn hết gửi0, không tự sửa về đáp án của đề. Sai tháo toàn bộ bè, xóa selected và trả tất cả khúc về bờ để bé ráp lại từ đầu; giữ lượt sai trong lịch sử chấm; giảm chuyển động chấm ngay, không drift. Flight đưa khúc320ms; riverMotion dùng waypoint native của frame forest_stream và nội suy smoothstep, translate/scale cùng art; chốt timer duration+350ms/shutdown/destroy cancel, xoay nhẹ theo tiếp tuyến, fade chỉ cuối đường trôi. Work.selected giữ ID đơn vị qua resize/redraw.

Tạo/Sửa/OCR có Cách ghép bè và hai trường lượng ban đầu/lượng cần bớt. V1/absent giữ renderer groups/subset và fingerprint lịch sử; V2 không ràng buộc subset, PRNG/exact dùng miền a1–10,b0–a với fingerprint phiên bản riêng. Shared RiverBoard/compileRiver dùng chung preview/client; gallery default R02 đổi, ảnh thực tế theo batch/repair hiện hành. Founder manual Canvas/input/mobile/âm thanh pending, không tự debug/check theo§27.

### Khoảng cách dấu bằng và socket Sông

RiverBoard R01–R08 đặt glyph theo bước105px thay75px, giữ socket90px và dấu44px: mép dấu bằng cách ô trống khoảng26px theo frame canonical (không tính alpha ngoài frame). R04 cập nhật cả tọa độ kết quả hai vế theo bước mới, R05 tách dấu bằng/kết quả. Biểu thức hai bước ArithmeticAdventure dùng bước130px thay120px; một bước155px và generic Phase3 equations vốn có khoảng riêng giữ nguyên. Không giảm cỡ chữ/ô để giải quyết khoảng cách; Founder manual FIT/mobile/long numbers pending.

### Nút hoàn thành canonical và chuyển động theo dòng sông

completion_button PNG độc lập: đĩa gỗ viền hoa, bàn tay kem giơ ngón cái lớn, không chữ/sao/dấu bằng; helper completionControl giữ hit64×88px theo display ratio và squash/stretch. Các confirm của RiverBoard R01/R02/R03, river-gift v1 và Phase3 button có nhãn Xác nhận dùng cùng control; gồm các confirm mini game Cộng hiện có qua Phase3 runtime. Mathematical = trong biểu thức vẫn giữ glyph. Dạng chọn đáp án trực tiếp không thêm bước xác nhận.

river_raft là sprite mới8 khúc gỗ sạch/thẳng buộc hai dây thừng, không lá/nơ. Frame left/middle/right lấy từ prop AI runtime này, không mockup; lặp đúng selected.size1–10 và chỉ hai cạnh ngoài có nút dây. Mỗi module hiển thị42×140px để rõ số khúc và vừa lòng sông; shore vẫn là từng đơn vị hit riêng. Sửa visual áp lên cùng draft R02 raftVersion2, không sửa a/b/response/reward/placement/revision lịch sử.

riverMotion sở hữu centerline trong tọa độ asset forest_stream content(0,215,2172,339); waypoint y theo lòng sông đã xem từ art, runtime scale/translate không hardcode chéo màn hình. R02 thả từ x0 đến900 trong1900ms, uốn qua các đoạn cong, xoay nhẹ và fade cuối; R06/R07 observer cho vật từ bờ vào nước rồi trôi theo cùng helper, không dùng đường chéo vượt bờ. Reduced motion cập nhật cuối ngay; duration deadline và hủy timer/tween/listener khi destroy/shutdown, wrong R02 v2 reset bè về riverPoint(0), tháo module và phục hồi toàn bộ gỗ trên bờ. Vị trí centerline/art/module/input/audio trên Canvas/mobile chưa được Founder nghiệm thu, không chạy debug/test/check khi chưa cho phép. Gallery source/asset fingerprints invalidated; actual WebP pending.

R02 raftVersion2 dùng cùng completion_button như các confirm còn lại: bàn tay giơ ngón cái trong viền hoa gỗ, không hình bè/dấu tích/chữ/dấu bằng. Helper completionControl dùng một canonical key, giữ hitbox và squash/stretch. Feedback sai clear Work.selected, hủy tween bè, tháo module, khôi phục alpha/removed của mọi khúc trên bờ; không reset session outcome hoặc tự chọn đáp án đúng. Giữ draft gm_1791230211855_04bpn_v2 và dữ kiện/placement. Founder manual QA/input/ảnh gallery pending.

### R01 cây lá trên đảo — leafVersion2

Cây xanh canonical river_apple_tree trên river_tree_island_base trong sông phía trái. Tán xanh là trang trí cố định như landing, không tính vào đề; runtime gắn đúng a vật đếm riêng (a1–10) trên tán. treeTokenAssetId chọn leaf_particle (lá vàng), tree_apple, pear hoặc berry; absent mặc định lá vàng. Vị trí pin theo tán, tâm sprite lệch theo cuống: lá gắn từ cuống dưới, quả treo từ cuống trên. Không lấy tâm sprite làm điểm gắn khiến vật lơ lửng. Bảng phép tính dịch phải để không đè cây. Chạm một lá: ghi ID vào selected, lá lượn nhẹ rơi550ms xuống centerline nước rồi trôi2100ms theo riverMotion/fade cuối. Bé có thể chạm nhiều lá trong lúc lá khác trôi; không ràng buộc chọn b. Nút completion_button bàn tay giơ ngón cái gửi a−selected.size sau khi các lá đã trôi xong, deadline hữu hạn3400ms/lá; không thay glyph equals trong biểu thức. Sai clear selected, hủy flight/timer, phục hồi toàn bộ vật lên cây để làm lại; giữ attempt history. Reduced motion cập nhật ngay, resize giữ selected và lượng còn lại, destroy/shutdown hủy flight/timer/listener. Không thêm UI trang hoặc lá mờ dưới đất cho kiểu mới.

Default R01 dùng leafVersion2; form Tạo/Sửa/OCR có lựa chọn cây trên đảo hoặc kiểu hàng lịch sử (absent/1), cùng danh sách Vật đếm trên cây cho v2. Compiler validate version1/2/token whitelist, lời đề gọi đúng đơn vị lá/quả; PRNG/domain giữ phạm vi1–10 và fingerprint tách leafVersion/treeTokenAssetId. Saved draft R01 giữ7−3=4/order7 theo Admin; không publish trước Founder manual review. Đảo nền độc lập AI; cây xanh và bốn vật tái dùng canonical, không crop mockup/landing. Preload bao phủ pear/berry/tree_apple/leaf_particle và base; dùng forest_stream/completion_button/riverMotion. Canvas/input/mobile/audio/alpha/đếm/curve/gallery/parity/regression pending, không tự debug/test.

### R03 thu hoạch trên tán — harvestVersion2

Cây xanh river_apple_tree với đúng a táo tree_apple treo riêng trên tán (1–10), bố cục theo pin giống R01. Nene220px dùng pose canonical nene_carry_basket di chuyển dưới quả220ms, táo70px rơi550ms vào miệng rổ; nhận quả squash/stretch130ms và tiếng pop, các quả đã hứng nằm trong rổ dưới frame basket_front của chính sprite runtime. Không crop mockup/landing; không generate pose trùng. Nene góc mặc định ẩn trong lúc catcher hiện; đổi pose hint/feedback giữ visibility, redraw/resize đặt lại theo renderer.

Bé được chạm0…a quả kể cả hái hết hoặc thừa, không auto-pick/cap b. Hàng đợi hứng từng quả bảo đảm Nene không chạy nhiều hướng cùng lúc; confirm bàn tay chung chỉ chấm selected.size khi hàng đợi hoàn tất. Deadline1500ms mỗi quả; reduced cập nhật ngay. Sai hủy tween/timer/queue, đưa toàn bộ táo về tán, xóa lượng đã hái và khôi phục rổ rỗng; lịch sử attempt giữ nguyên. Đúng điền b vào ô khuyết7−□=4, không thêm ngôi sao trên bảng. Default/admin v2, absent/1 giữ kiểu hàng lịch sử; form Tạo/Sửa/OCR có Cách thu hoạch, compiler validate1/2/prompt và PRNG/exact fingerprint tách harvestVersion.

### Feedback hoàn tất của Sông

Không gắn icon_star khen đúng lên bảng phép tính cho mọi profile/trò thuộc world subtraction_river (bao gồm boss dùng chung Phase3 runtime); giữ cơ chế chấm/âm thanh/điền đáp án và phần thưởng cuối màn. Các thao tác confirm dùng completionControl/completion_button bàn tay, giữ glyph bằng trong biểu thức/chọn dấu so sánh. Không thêm bước confirm cho trò vốn chọn đáp án trực tiếp. Source review các renderer R01–R08/Phase3/ArithmeticAdventure/DragDrop/NumberLine; Canvas/gallery và regression thực tế pending theo quy tắc không tự debug/test.

Founder chỉnh feedback06/10/2026: renderer Phase3 không tạo ngôi sao khen đúng trang trí tại bảng phép tính ở bất kỳ vùng/profile nào; quy tắc áp dụng cả preview dùng metadata vùng khác. Không gate bằng worldId. Giữ glyph toán học, các ký hiệu nhiệm vụ có ý nghĩa và phần thưởng cuối màn.

## R04–R07 quan sát và ráp cầu — Founder06/10/2026

R04 giữ kết quả cả hai biểu thức dưới dạng ? cả trước và sau khi minh họa. Hai khay chứa vật đếm, hàng vật ở lòng khay, ô so sánh nằm riêng phía dưới với khoảng hở; Admin chọn lá vàng/táo/lê/dâu qua treeTokenAssetId. Bé nhìn lượng còn lại hoặc tự tính rồi chọn dấu. Không hiện trước số kết quả.

R05 observationVersion2 phép trừ dùng cây xanh/canopy pins và Nene cầm rổ của R03: tự rụng đúng b táo, khóa chọn dấu đến khi hứng xong, không cần bé chạm táo. Phép cộng lịch sử vẫn giữ minh họa thêm quả. R06 observationVersion2 dùng cây xanh trên đảo và cơ chế rơi/trôi cong của R01 nhưng tự thả b lá; sau hoạt cảnh bé chọn số còn lại. Giữ hai tình huống zeroCase all/none. Config version hiện trong Tạo/Sửa/OCR; revision lịch sử không ghi đè. Đúng/sai tự tính bằng compiler, replay giữ version/context. Sai bài quan sát giữ cảnh đã minh họa để chọn lại, không làm đầy cây trái với biểu thức.

R07 chọn cầu đúng: cầu được chọn rời hàng đáp án, bỏ nhãn số, phóng 2.5 lần và dịch đến giữa sông, feedback sequence chờ tween850ms trước chuyển câu. Reduced motion ráp tĩnh cùng vị trí, không có sao khen đúng trên bảng. Các animation/source/default đổi phải invalidate ảnh gallery; actual Canvas/mobile/gallery QA theo Founder.

## R01/R03 ba thẻ số — Founder06/10/2026

`leafVersion:3` và `harvestVersion:3` giữ cây/đếm/chạm/thả/hứng và thay nút bàn tay bằng ba đáp án số khác nhau, một đáp án đúng. R01 hỏi kết quả a−b; R03 hỏi b trong a−□=result. Chạm hoặc kéo thẻ vào socket: bay380ms rồi chấm số được chọn, không chấm trực tiếp lượng thao tác như version2. Thao tác cây là minh họa hỗ trợ, không tự điền đáp án trước khi chọn. Sai trả cây/rổ về ban đầu theo flow luyện lại hiện hành. Ba thẻ vẫn đủ tại biên0/1/10 bằng distractor khác trong0–10; compiler/PRNG/default/Admin form có version3, lịch sử1/2 giữ nguyên. Drop nhận vùng socket theo tọa độ board transform; thả ngoài trả thẻ về hàng; chặn submit khi vật/thẻ đang bay, cleanup và deadline700ms hữu hạn.

R05 tự rụng táo: khởi động hàng đợi trên scene update sau750ms, tập trung một ready idempotent; khi resize/render lại đã chọn vật nhưng callback cũ bị hủy, phục hồi cảnh/rổ và mở lựa chọn. Deadline tối đa theo lượng táo chốt cảnh/mở lựa chọn, không khóa vô hạn; rời board/shutdown bỏ update listener. Đây là sửa source theo ảnh bug; Canvas thực pending.

Founder sửa tiếp06/10/2026: cả leafVersion2/3 và harvestVersion2/3 dùng ba thẻ số thay nút like. Cấu hình version2 đang lưu ở Admin nhận UI này trực tiếp; compiler giữ nguyên dữ kiện/expected/accepted numeric domain lịch sử, renderer chọn ba giá trị duy nhất gồm expected và hai distractor0–10, đổi vị trí bằng dữ kiện, lời đề không nhắc bàn tay. Version1 hàng lịch sử giữ riêng. Không cần mở browser để đổi Admin chỉ nhằm bật UI này.


## Đèn hoa sen về bến — R09

Canonical profile R09 / task_variant / river_lotus_lanterns / riverVersion1. Admin default14−3, maxQuantity20; form Tạo–Sửa/OCR có miền10/20 và a/b. Shared compileRiver chấm một response a−b; đúng ba số khác nhau, một đáp án đúng, xáo xác định theo a+b. Miền a1…max, b0…a; khi a>10 reject a%10<b%10, giữ trừ không nhớ và không tự bật qua10. riverDomain/randomRiver/exact practice dùng cùng compiler; profile/mode/maxQuantity phân biệt fingerprint với khay R08, historical R08 giữ nguyên.

Shared RiverBoard/Phase3GamesScene render cùng preview/client. Vịnh trái bốn nhóm5 tại x−570…−130/y500…800; bến phải x130…570 cùng nhịp. Tất cả a sprites hiện từ đầu, b tự chuyển sang bến bằng cong nước riêng1250ms với stagger tối đa750ms; giữ đèn đã giao nhìn thấy, không biến mất. Caption riêng trên bảng gỗ, phép tính y295, thẻ số y970. Không pagination/chạm token/confirm phụ. Opening pulse300ms, hold1100ms, ready deadline4200ms; reduced chốt sau hold; work.selected/illustrated giữ lượng qua redraw và sai. Shutdown/destroy hủy update/timer/tween; sai giữ nhóm, đúng điền socket và đèn bến nảy nhẹ, sparkle hữu hạn dưới khu token, không sao trên bảng. Không diễn đạt pulse thành petal frame animation; thêm frame/đom đóm chỉ sau review polish.

Asset families: river_lotus_lantern/river_lotus_bay_bg là generation độc lập; reuse wooden_sign/number_tile/socket/glyph/avatar/Nene, splash/chibi_star_sparkle. Canonical registry/prompt của từng asset ở shared. Không source-only campaign, không tự publish/release Sông. Mẫu thử và ID/revision Admin/evidence/QA tra [nhật ký](../../CHANGELOG.md#river-within20-replacement-review-2026-10-06). Khi được duyệt thay R08, kiểm live placements và boss/historical consumers trước gỡ mẫu chọn mới. Gallery invalidation dùng source/default/asset/blueprint fingerprint hiện hành; WebP từ runtime thật và server confirm theo contract gallery.

### B10 nguồn published_region

B10 mode riêng `bossSelection: published_region` route BossRun để chơi10 game khác nhau đã published cùng đảo, giữ toàn bộ câu của từng game và immutable snapshots theo lượt. Đây là10 game (có thể hơn10 câu), khác mode missing/manual03GPlus ra đúng10 câu cũ. Không dùng questions cũ cho render mode mới; legacy payload giữ nguyên để lịch sử tiếp tục hợp lệ. [Contract pool/authoring/preview](content-admin-integration.md#boss-sông-chọn-10-game-đã-xuất-bản).

## Lâu Đài — castleVersion1

Opt-in `schemaVersion:1, castleVersion:1`, public profile bắt đầu `castle-`; J1–J3/K1–K3 lịch sử giữ nguyên. Mọi profile có một nhiệm vụ được chấm toàn bộ bằng cùng compiler, không scalar bỏ bước. Nhóm clock_hour có read/assemble/set/activity/ticket; nhóm calendar_day có week_gap/week_sort/tomorrow/yesterday/lookup/appointment_direct/appointment_next. Mode/profile/family/version phải khớp; form không thể chọn nhánh ẩn.

- Giờ tròn1–12, minute đúng ở12, miền luyện tập practiceHourMin/Max1–12. Assemble chấm `hourHand=short|minuteHand=long|hour=<1..12>|minute=12`, bao gồm cả vai trò và hai góc; đủ hai kim mới submit. Đặt giờ và lắp kim dùng kéo mặt số hoặc bước +1/arrow keys/Enter, snap từatan2, góc0 là12. Kim thực tế luôn lấy từ sprite canonical hai frame với pivot riêng. Sau thả/chạm gắn kim, chọn ngay ô nhận; chạm ô đã có kim để đổi kim đang chỉnh. Chỉ ô đang chọn có nền mint và sao bên trái hình kim; sao cùng kiểu cạnh thân kim trên mặt số di chuyển theo góc. Dấu này chỉ báo điều khiển, không báo đáp án đúng. Ô kim dùng header xanh72px/body148px, width280px: nhãn32px tại tâm header y−74 với padding, hình kim và selected ở body; hit area cao220px, vị trí ô giữ nguyên. Ô trống không nhận điều khiển xoay/+1/arrow; giữ lựa chọn qua redraw/resize/pause/restore.
- Thứ0 là thứ hai,6 là chủ nhật; windowStart0–6 cho đoạn ba ngày liên tiếp modulo7. Week_gap có gapIndex0–2. Ô khuyết hiển thị “?”; chạm/kéo thẻ thứ để bay vào ô rồi hiện tên thứ đã chọn trước khi chấm. Tomorrow/yesterday có ô Hôm nay riêng và ô “?” Ngày mai/Hôm qua cùng luồng đặt thẻ; hôm qua bên trái hôm nay, hôm nay bên trái ngày mai. Target và flight/drag đi theo cùng tọa độ, không chỉ đổi nhãn. Bay320ms với deadline650ms, khóa chọn khi bay, thả ngoài trả thẻ về, reduced motion chốt ngay; destroy/resize hủy callback cũ, không chấm stale. Cả đúng/sai giữ tên thứ bé chọn trong feedback. Week_sort chấm cả permutation3thứ có mốc đầu được đọc trong prompt. Hôm qua/ngày mai wrap một ngày, không dùng lịch thiết bị.
- Lookup: firstWeekday0–6, daysInMonth28–31, day2..daysInMonth−1. Hiện đủ ba ô ngày−1/ngày/ngày+1 với thứ tự tính từ ngày1; ô ngày đích giữ số ngày nhưng ẩn tên thứ bằng “?”, không gắn sao. Chạm/kéo thẻ thứ dùng cùng flight320ms/deadline650ms đến vị trí “?”, hiện tên đã chọn trước chấm; không tự suy lịch Gregorian/tháng/năm khi không có nguồn.
- Appointment_direct: hai thứ khác nhau thuộc window3; appointment_next: anchorIndex0/1 cho Cú, Rùa ngày kế sau. Actor identity thứ tự cố định Cú rồi Rùa; response `npc_castle_owl=<weekday>|npc_castle_turtle=<weekday>`. Hai bạn cùng chấm một lần, đủ hai mapping mới submit. Direct và next dùng cùng ô330×235: header60px, body175px, ordinal32px căn giữa header tại y−87.5, padding14px; tên thứ riêng ở y0. Tap bạn→ô hoặc kéo/thả; chiếm ô trả bạn cũ về khay, không mất token và không tự chọn đúng.
- Ticket response `<weekday>:<hour>`; ba vé gồm đúng cả cặp, đúng giờ/sai thứ, đúng thứ/sai giờ. Tên thứ trên vé nằm giữa header xanh (y−225 trên vé cao540), không chạm đường phân cách hoặc đồng hồ. Clock activity chỉ dùng bữa sáng canonical và tên ngắn60 ký tự; điều kiện giờ trong miền được kiểm compiler.

Exact replay dùng miền semantic hữu hạn: clock12 (bữa sáng4), gap21, sort7, relative7 mỗi hướng, lookup7×(daysInMonth−2), direct42, next14, ticket84 ở miền giờ mặc định. Tray order/pose ban đầu không làm tăng số nhiệm vụ. Rank/at dựng lại payload và đáp án; phiên bản chưa hỗ trợ tiếp tục fallback chung an toàn.

Work trong scene giữ role/angle/permutation/mapping khi redraw/resize/pause. Work client khôi phục có fingerprint child/level/revision/practice/boss-run/data, TTL24h, validate toàn state, lưu lỗi không làm gãy scene; clear khi đúng. Preview/exam pinned không ghi work vào storage trẻ. Gợi ý sau nhiều lần sai dùng tên thứ/ngày/giờ tiếng Việt, không hiển thị encoding nội bộ. Companion dùng chosenAvatarId, Cú/Rùa canonical; NPC hướng dẫn đứng trong lề trái của mọi board Lâu Đài (x−795, chân y690, cao250), tách khỏi avatar/Nene phía dưới và bảng bài ở giữa. Khu phải dành cho Rồng/tiến độ boss; giữ cùng vị trí NPC ở game thường, preview và game nguồn boss. Cú/Rùa trong hai trò hẹn là token nhiệm vụ, vẫn nằm theo ô bé chọn; bộ template renderer dùng cùng background/prop trong preview/client/gallery. Các gate release và evidence nằm tại [nhật ký](../../CHANGELOG.md#time-castle-plan-2026-10-11).

## Chuông hoàn thành dùng chung

Mọi vị trí dùng `completion_button` thay hình ngón cái bằng chuông canonical `city_delivery_bell`; giữ role key và callback chấm hiện hành. `completionControl` cung cấp hitbox tối thiểu64×88 theo tỉ lệ hiển thị, press squash, một tiếng chuông brass nhẹ và lắc quanh cán450ms khi release đúng pointer. Không nhận release ngoài nút, khác pointer, khi chưa đủ work/đang chuyển vật/busy hoặc lần bấm lặp trong khi rung. Chấm bài gọi một lần ngay khi bấm hợp lệ; rung không là gate mới hoặc dependency navigation. Timer480ms chốt góc0 nếu tween bị hủy, sound dừng sau900ms; pause/sleep dừng sound và hủy press, resume/wake tiếp tục, shutdown/destroy gỡ listeners/timers/tween/sound. Mute/effects và reduced motion giữ cơ chế chung; reduced motion bỏ lắc, vẫn có tiếng chuông nếu được bật.

Helper dùng trong Lâu Đài, Sông, Phase3 và trạm Núi đang dùng nút bàn tay; chuông cần cẩu Thành Phố giữ thao tác ringing đã có. Đạo cụ thao tác thật (kéo, giỏ, khớp cầu) không tự đổi thành nút chuông. Mẫu client/Admin preview/gallery dùng cùng asset/renderer và fingerprint; hình cũ phải được tạo lại bằng action gallery hiện hành, không tự capture khi mở modal. Blueprint/revision toán, dữ kiện, policy và điều kiện hoàn thành giữ nguyên. Evidence/manual QA ở [nhật ký chuông](../../CHANGELOG.md#shared-completion-bell-2026-10-12).
