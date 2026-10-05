> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3 — Hợp đồng mechanic để review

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

## 3.B runtime delivery — 04/10/2026, chờ Founder QA

Nguồn mới: `packages/shared-types/src/phase3-games.ts` (profile/default/schema/semantics/questions/PRNG recipes), `Phase3GamesScene.ts` (runtime), `phase3-fields.tsx` (authoring), [report tiếng Việt](reports/phase-3b-manual-handoff-2026-10-04.md) (cách thử/cấu hình/giới hạn). Các đề xuất/baseline bên trên giữ lịch sử; contract chạy thật ở source và report này. Founder cho phép triển khai liên tiếp trước manual QA trong lúc đi ngủ.

- 18 H1–M3 có schemaVersion1 và profile/mode khớp mechanic. Sáu screen03H–03M, bus layout riêng. Range target0–99, arithmetic0–20, giờ1–12, tháng28–31 ngày, bus1–5 trạm/capacity≤20; không chứng nhận SGK mapping.
- 13 preset tăng cường A02–A06/S02–S06/G01/G02/G07 dùng task_variant, scene `03EPlus` (adapter bảng luyện). Boss B10 dùng review_manifest, scene `03GPlus`; 10 phần tử phải biên dịch thành đúng10 câu. Snapshot câu từ profile con có questionIndex; không tham chiếu live mutable game. Forest whole-level BossRun giữ riêng.
- IDs mới `levelId:p3:suffix`. Core questions dùng cùng compiler trên server/client/scoring. Retry seed/IDs giữ nguyên; completed outcomes tạo slots đã đặt; invalid/future recipes fallback blueprint gốc. PRNG v2 cho new families; descriptorv1 giữ recipe cũ. Exam practice của họ mới cũng rebuild bằng v2 từ runId; six existing matching/counting recipes giữ v1.
- Count answer mode bật bằng countVersion2/countModechoose; ít hơn bật compareVersion2/sideTargetmin; giảm dần bật sortVersion2/orderdesc. Không diễn giải field opaque legacy thành mode mới nếu thiếu version opt-in. Composite trace giữ optional markingMode đã duyệt.
- L3 cells canonical sorted; model answer là tập vị trí. G07 answer là chuỗi mảnh, sau đó có một câu đếm số mảnh; không đánh đồng với đếm hình ghép lớn ở03O. Operator b>0 tránh hai dấu đúng; operatorTarget +/− explicit. A06/S05 hai câu nên boss phải chọn câu con nếu dùng chúng.
- Work state theo question ID, không theo render object: resize dựng lại không mất thao tác. Drag có threshold8px physical và suppress tap để không cộng thêm vật khi thả sai. Tap là phương án tương đương cho dựng/đo/xếp/ghép. Hit area mở rộng theo display ratio; overlap/phone layout vẫn cần manual QA.
- Feedback kết thúc qua FeedbackSequence; không advance từ idle loop. Bus wrong giữ trạm/khách; đúng mới rời trạm. Estimate khóa số trước lộ thước, dùng cùng tỷ lệ vật trước/sau; đúng/sai được chấm trên số đã khóa. Không cấp thưởng trong pinned draft preview.

Source implementation không phải bằng chứng cloud/animation/mobile đã pass; acceptance theo report và Founder feedback.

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
