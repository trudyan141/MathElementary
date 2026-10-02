# Phase 3 — Hợp đồng mechanic để review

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
