> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3 — Curriculum level map: 64 dòng planning

> Draft 02/10/2026 — **64 dòng không đồng nghĩa curriculum approved**. 10 seed đã accepted về runtime; các bài mới cần kiểm đúng toán và phù hợp độ tuổi; không yêu cầu bao quát toàn bộ SGK. 54 planning keys chưa là DB ID. Boss đã nằm trong tổng, không thêm sáu level.

> **Authority update 04/10/2026:** bảng 64 dòng là lịch sử planning. Rừng hiện có 18 placement (sau khi thêm `nf_018`); scope tổng là 111 node. Các dòng `av_001–av_019` dưới đây hiện trỏ tới source slice 19 placement của Làng Phép Cộng; bản mô tả/bé thao tác có trong [addition-village-delivery.md](../../CHANGELOG.md#docs-migrated-addition-village-delivery). Luyện cộng đến 20 là bài bổ trợ, không khẳng định khớp bài/trang SGK. Founder cần xem manual để accepted.

## 1. Nội dung được chọn và dẫn nguồn

Nguồn SGK cần: tên/tác giả/tập, edition/ISBN hoặc trang bìa/xuất bản, bằng chứng được sử dụng 2026–2027, URL/file source, topic/lesson/page chính xác, trích objective ngắn, reviewer/date. `needs-source` không được chuyển approved từ tên bài trong plan Antigravity. Sách in trước 2026 có thể hợp lệ theo [thông báo NXB](https://www.nxbgd.vn/bai-viet/nha-xuat-ban-giao-duc-viet-nam-thong-bao-ve-viec-su-dung-sach-giao-khoa-nam-hoc-2026-2027); vẫn phải đọc đúng nội dung áp dụng.

Theo góp ý Founder 02/10/2026, bảng này là danh sách trò chơi bổ trợ, không phải bảng chứng minh đủ chương trình. Với mỗi màn, ghi bé luyện gì, phép toán/cách chấm đúng, mức vừa sức và cách chơi dễ hiểu. SGK Kết nối tri thức là nguồn tham khảo; xác minh bài/trang nếu nêu dẫn nguồn cụ thể hoặc nội dung chưa chắc. Không buộc mọi mục tiêu SGK có màn tương ứng. `needs-source` ghi việc dẫn nguồn chưa xác minh, không tự làm mất nghiệm thu Phase 1 hoặc chặn toàn phase; riêng nội dung chưa chắc phải làm rõ trước khi dùng. 03.1 cần Founder duyệt danh sách màn/cách chơi/thứ tự, không cần phủ hết sách.

## 2. Register đủ 64 dòng

| Planning key | Region ID | Order | Boss | Tên level | Mechanic ID đề xuất/legacy | Mức đề xuất/legacy | Trạng thái nguồn |
|---|---|---:|---|---|---|---:|---|
| nf_001 | number_forest | 1 | false | Đếm Táo Ngọt Cùng Nene | 03 | 1 | legacy-preserve; needs-source |
| nf_002 | number_forest | 2 | false | Thu Hoạch Quả Sồi Vàng | 03 | 1 | legacy-preserve; needs-source |
| nf_003 | number_forest | 3 | false | Khu Vườn Hình Phẳng Kỳ Diệu | 03F | 1 | legacy-preserve; needs-source |
| nf_004 | number_forest | 4 | false | Bên Nào Nhiều Quả Hơn? | 03C | 1 | legacy-preserve; needs-source |
| nf_005 | number_forest | 5 | false | Gộp Quả Vào Giỏ Thần Kỳ | 03A | 2 | legacy-preserve; needs-source |
| nf_006 | number_forest | 6 | false | Chia Sẻ Cà Rốt Cho Thỏ Trắng | 03A | 2 | legacy-preserve; needs-source |
| nf_007 | number_forest | 7 | false | Cán Cân Bập Bênh Thăng Bằng | 03C | 2 | legacy-preserve; needs-source |
| nf_008 | number_forest | 8 | false | Bước Nhảy Trên Phiến Đá Sỏi | 03B | 2 | legacy-preserve; needs-source |
| nf_009 | number_forest | 9 | false | Câu Đố Giúp Bác Gấu Nâu | 03E | 3 | legacy-preserve; needs-source |
| nf_010 | number_forest | 10 | true | Thử Thách Boss Thần Rừng Cổ Thụ | 03G | 3 | legacy-preserve; needs-source |
| av_001 | addition_village | 1 | false | Nhảy qua lối mòn | A02 / 03EPlus | 1 | source implemented; Founder QA pending |
| av_002 | addition_village | 2 | false | Bước tới vườn dâu | A02 / 03EPlus | 1 | source implemented; Founder QA pending |
| av_003 | addition_village | 3 | false | Qua cầu quả táo | A02 / 03EPlus | 1 | source implemented; Founder QA pending |
| av_004 | addition_village | 4 | false | Tới cổng làng | A02 / 03EPlus | 1 | source implemented; Founder QA pending |
| av_005 | addition_village | 5 | false | Đếm giỏ quả | A03 / 03EPlus | 1 | source implemented; Founder QA pending |
| av_006 | addition_village | 6 | false | Tìm số còn thiếu | A03 / 03EPlus | 1 | source implemented; Founder QA pending |
| av_007 | addition_village | 7 | false | Giúp bạn sóc nhặt quả | A03 / 03EPlus | 1 | source implemented; Founder QA pending |
| av_008 | addition_village | 8 | false | Lấp đầy giỏ mây | A03 / 03EPlus | 1 | source implemented; Founder QA pending |
| av_009 | addition_village | 9 | false | Chọn phép tính đúng | A04 / 03EPlus | 2 | source implemented; Founder QA pending |
| av_010 | addition_village | 10 | false | Gom quả vào rổ | A04 / 03EPlus | 2 | source implemented; Founder QA pending |
| av_011 | addition_village | 11 | false | Quầy hàng tí hon | A04 / 03EPlus | 2 | source implemented; Founder QA pending |
| av_012 | addition_village | 12 | false | So hai giỏ quả | A05 / 03EPlus | 2 | source implemented; Founder QA pending |
| av_013 | addition_village | 13 | false | Giỏ nào nhiều hơn? | A05 / 03EPlus | 2 | source implemented; Founder QA pending |
| av_014 | addition_village | 14 | false | Cân bằng quầy hàng | A05 / 03EPlus | 2 | source implemented; Founder QA pending |
| av_015 | addition_village | 15 | false | Gom quả qua hai lượt | A06 / 03EPlus | 3 | source implemented; Founder QA pending |
| av_016 | addition_village | 16 | false | Chuẩn bị tiệc làng | A06 / 03EPlus | 3 | source implemented; Founder QA pending |
| av_017 | addition_village | 17 | false | Giúp mèo con bán hàng | A06 / 03EPlus | 3 | source implemented; Founder QA pending |
| av_018 | addition_village | 18 | false | Bữa tiệc vườn quả | A06 / 03EPlus | 3 | source implemented; Founder QA pending |
| av_019 | addition_village | 19 | true | Thử thách Sư Tử Vàng | BossRun / 10 lượt A02–A06 | 3 | source implemented; Founder QA pending |
| sr_001 | subtraction_river | 1 | false | Bớt Quả Tặng Bạn Sóc | 03A | 1 | draft; needs-source |
| sr_002 | subtraction_river | 2 | false | Thuyền Lá Tách Bến | 03A | 1 | draft; needs-source |
| sr_003 | subtraction_river | 3 | false | Nhảy Lùi Bậc Đá Về Nhà | 03B | 1 | draft; needs-source |
| sr_004 | subtraction_river | 4 | false | Trừ Đi Tất Cả | 03E | 2 | draft; needs-source |
| sr_005 | subtraction_river | 5 | false | Thả Cá Về Sông | 03A | 2 | draft; needs-source |
| sr_006 | subtraction_river | 6 | false | Nhảy Lùi Chuỗi Bờ Suối | 03B | 2 | draft; needs-source |
| sr_007 | subtraction_river | 7 | false | Chuyến Xe Buýt Kỳ Thú | 03M | 2 | draft; needs-source |
| sr_008 | subtraction_river | 8 | false | Cân Cân Bằng Bí Ẩn | 03C | 2 | draft; needs-source |
| sr_009 | subtraction_river | 9 | false | Kho Gỗ Bó Chục Cất Đi | 03H | 2 | draft; needs-source |
| sr_010 | subtraction_river | 10 | false | Sửa Bè Cứu Hộ | 03E | 2 | draft; needs-source |
| sr_011 | subtraction_river | 11 | false | Chọn Dấu Đổi Chiều | 03E | 2 | draft; needs-source |
| sr_012 | subtraction_river | 12 | true | BOSS: Cá Heo Bác Học Dòng Sông | 03G | 3 | draft; needs-source |
| sc_001 | shape_city | 1 | false | Biển Báo Giao Thông | 03F | 1 | draft; needs-source |
| sc_002 | shape_city | 2 | false | Cửa Sổ Ngôi Nhà Mơ Ước | 03F | 1 | draft; needs-source |
| sc_003 | shape_city | 3 | false | Băng Chuyền Phân Loại | 03D | 1 | draft; needs-source |
| sc_004 | shape_city | 4 | false | Ghép Thuyền Buồm Ra Khơi | 03F | 2 | draft; needs-source |
| sc_005 | shape_city | 5 | false | Mèo Trốn Tìm: Trên - Dưới | 03L | 2 | draft; needs-source |
| sc_006 | shape_city | 6 | false | Xếp Hàng Khám Phá: Trước - Sau | 03L | 2 | draft; needs-source |
| sc_007 | shape_city | 7 | false | Bàn Tay Nhỏ: Trái - Phải | 03L | 2 | draft; needs-source |
| sc_008 | shape_city | 8 | false | Khối Xúc Xắc Kỳ Diệu | 03L | 2 | draft; needs-source |
| sc_009 | shape_city | 9 | false | Hộp Quà Gạch Xây Dựng | 03L | 2 | draft; needs-source |
| sc_010 | shape_city | 10 | true | BOSS: Kiến Trúc Sư Cú Vèo | 03G | 3 | draft; needs-source |
| mm_001 | measurement_mountain | 1 | false | So Bút Chì Màu | 03C | 1 | draft; needs-source |
| mm_002 | measurement_mountain | 2 | false | Bạn Nào Cao Hơn? | 03C | 1 | draft; needs-source |
| mm_003 | measurement_mountain | 3 | false | Đếm Gang Tay Thợ Mộc | 03I | 1 | draft; needs-source |
| mm_004 | measurement_mountain | 4 | false | Làm Quen Cây Thước cm | 03I | 2 | draft; needs-source |
| mm_005 | measurement_mountain | 5 | false | Đo Cục Tẩy Bút Sáp | 03I | 2 | draft; needs-source |
| mm_006 | measurement_mountain | 6 | false | Bút Dạ Bảng Dài Mấy cm? | 03I | 2 | draft; needs-source |
| mm_007 | measurement_mountain | 7 | false | Đố Ai Dài Hơn? | 03C | 2 | draft; needs-source |
| mm_008 | measurement_mountain | 8 | false | Ghép Đoạn Dây Leo | 03E | 2 | draft; needs-source |
| mm_009 | measurement_mountain | 9 | false | Thử Tài Ước Lượng | 03I | 2 | draft; needs-source |
| mm_010 | measurement_mountain | 10 | true | BOSS: Đại Bàng Đỉnh Núi | 03G | 3 | draft; needs-source |
| tc_001 | time_castle | 1 | false | Mặt Đồng Hồ Cổ | 03J | 1 | draft; needs-source |
| tc_002 | time_castle | 2 | false | Buổi Sáng Của Bé | 03J | 1 | draft; needs-source |
| tc_003 | time_castle | 3 | false | Giờ Tan Trường Vui Vẻ | 03J | 1 | draft; needs-source |
| tc_004 | time_castle | 4 | false | Xoay Kim Đi Ngủ | 03J | 2 | draft; needs-source |
| tc_005 | time_castle | 5 | false | Cầu Vồng Trong Tuần | 03K | 2 | draft; needs-source |
| tc_006 | time_castle | 6 | false | Chú Sâu Xếp Hàng Thứ Ngày | 03K | 2 | draft; needs-source |
| tc_007 | time_castle | 7 | false | Hôm Qua - Hôm Nay - Ngày Mai | 03K | 2 | draft; needs-source |
| tc_008 | time_castle | 8 | false | Lật Tờ Lịch Bóc Thần Kỳ | 03K | 2 | draft; needs-source |
| tc_009 | time_castle | 9 | false | Thời Gian Biểu Của Bé | 03D / 03J | 2 | draft; needs-source |
| tc_010 | time_castle | 10 | true | BOSS: Pháp Sư Thời Gian | 03G | 3 | draft; needs-source |

## 3. Mười seed: giữ source và route

| ID | Objective legacy | Runtime | Prerequisite | Provenance |
|---|---|---|---|---|
| nf_001 | count_0_5 | 03; tap_count | entry Forest | docs/seed-levels-phase1.json, exact payload/validation giữ nguyên; SGK needs-source |
| nf_002 | count_6_10 | 03; tap_count | nf_001 | docs/seed-levels-phase1.json, exact payload/validation giữ nguyên; SGK needs-source |
| nf_003 | identify_flat_shapes | 03F; puzzle_gate | nf_002 | docs/seed-levels-phase1.json, exact payload/validation giữ nguyên; SGK needs-source |
| nf_004 | compare_quantities_visual | 03C; compare_balance | nf_003 | docs/seed-levels-phase1.json, exact payload/validation giữ nguyên; SGK needs-source |
| nf_005 | addition_concept_combine | 03A; drag_drop | nf_004 | docs/seed-levels-phase1.json, exact payload/validation giữ nguyên; SGK needs-source |
| nf_006 | subtraction_concept_remove | 03A; drag_drop | nf_005 | docs/seed-levels-phase1.json, exact payload/validation giữ nguyên; SGK needs-source |
| nf_007 | compare_signs | 03C; compare_balance | nf_006 | docs/seed-levels-phase1.json, exact payload/validation giữ nguyên; SGK needs-source |
| nf_008 | number_sequence_missing | 03B; number_line | nf_007 | docs/seed-levels-phase1.json, exact payload/validation giữ nguyên; SGK needs-source |
| nf_009 | word_problem_reasoning | 03E; compare_balance | nf_008 | docs/seed-levels-phase1.json, exact payload/validation giữ nguyên; SGK needs-source |
| nf_010 | forest_boss_mastery | 03G; boss_review | nf_009 | docs/seed-levels-phase1.json, exact payload/validation giữ nguyên; SGK needs-source |

Không đổi seed/order/expectedAnswer/prompt hoặc completions đã lưu để làm giống allocation “chỉ số học” của vùng. Seed thực tế có cả hình/phép cộng/trừ/boss; đây là spiral intro được giữ. Practice 03D không phải level thứ 11; nf_009 story phải giữ 03E.

## 4. Card chi tiết cho 54 concepts

Kịch bản/animation gốc dưới đây được giữ để review, **không là spec đã duyệt**. Số bài gốc là claim cần đối chiếu, không là citation. Mức mặc định trong register là proposal theo task, cần phân tích nhận biết/thông hiểu/vận dụng, không đồng nhất mức với vị trí hay độ khó. Một level có nhiều subquestions với Mức riêng khi cần.

### av_001 — Gom Táo Đa Giỏ

- Vùng/order/boss: `addition_village` / 1 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 7: Khái niệm cộng, dấu `+`, `=`. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03A` Drag & Drop (Nâng cấp); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: region entry, D-01 prerequisite graph chưa chốt; phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: 2 giỏ táo (2 quả và 1 quả). Bé kéo cả 2 nhóm vào giỏ lớn tạo thành 3 quả. Phép tính `2 + 1 = 3` hiện rõ trên tấm gỗ.
- Animation concept gốc: Hiệu ứng nhấc bổng (`dragLift`), thả vào giỏ nghe tiếng "bụp", giỏ nhún nhẹ (Squash & Stretch). Phép tính bừng sáng.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### av_002 — Thu Hoạch Cà Rốt Cùng Thỏ

- Vùng/order/boss: `addition_village` / 2 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 8: Cộng trong phạm vi 5. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03A` Drag & Drop; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: av_001 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Thỏ mẹ nhổ 3 củ cà rốt, thỏ con nhổ 2 củ. Bé kéo cà rốt gom vào bao tải. Bên dưới có 3 quả trứng ghi kết quả (3, 4, 5). Bé chạm số 5.
- Animation concept gốc: Củ cà rốt lắc lư vui mắt. Chạm đúng số 5, số phóng to nhẹ, bạn Thỏ nhảy cẫng ăn mừng.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### av_003 — Bước Nhảy Tiến Bờ Suối

- Vùng/order/boss: `addition_village` / 3 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 9: Cộng bằng cách đếm thêm. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03B` Number Line; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: av_002 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Nhân vật Chibi đứng ở viên đá số 4. Đề bài: "Bé nhảy thêm 2 bước". Bé bấm mũi tên tiến `+1` hai lần.
- Animation concept gốc: Nhân vật nhún người lấy đà rồi nhảy cóc sang viên đá số 5 rồi 6 (`avatar.jumpStep`). Viên đá lún nhẹ dưới chân.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### av_004 — Điền Số Cầu Gỗ Hoa Rơi

- Vùng/order/boss: `addition_village` / 4 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 10: Bảng cộng trong phạm vi 6. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03E` Missing Number; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: av_003 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Cây cầu gỗ bị khuyết một thanh ghi số: `4 + ? = 6`. Ba chú chim mang theo các con số 1, 2, 3 bay phía trên. Bé kéo số 2 thả vào chỗ trống.
- Animation concept gốc: Kéo số 2 vào ô trống, thanh gỗ hít chặt (`snap`), hoa bên bờ suối nở rộ, chim hót ríu rít.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### av_005 — Đàn Vịt Bơi Hồ Vui Vẻ

- Vùng/order/boss: `addition_village` / 5 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 11: Cộng trong phạm vi 10. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03A` Drag Objects; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: av_004 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Có 5 chú vịt vàng đang bơi, 3 chú vịt trắng bơi lại gần. Bé chạm đếm từng chú vịt rồi kéo con số 8 đặt vào ô kết quả.
- Animation concept gốc: Vịt bơi quẫy nước tạo gợn sóng lấp lánh. Đếm đến đâu vịt kêu "cạp" và phát âm tiếng Việt đến đó.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### av_006 — Giỏ Trống Kì Diệu

- Vùng/order/boss: `addition_village` / 6 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 12: Số 0 trong phép cộng. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03A` Drag Objects; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: av_005 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Đĩa có 4 quả cam, đĩa bên cạnh rỗng (0 quả). Đề bài: `4 + 0 = ?`. Bé chọn kết quả bằng cách chạm vào đĩa cam.
- Animation concept gốc: Nene mỉm cười giải thích: "Thêm 0 quả nghĩa là vẫn nguyên 4 quả nhé!". Không có lỗi phạt khi bé suy nghĩ lâu.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### av_007 — Nhảy Cóc 3 Nhịp Bờ Kè

- Vùng/order/boss: `addition_village` / 7 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 11: Chuỗi cộng nhiều số. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03B` Chained Math (NÂNG CẤP); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: av_006 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Phép tính chuỗi: `3 + 2 + 1 = ?`. Nhân vật đứng ở vạch 3, nhảy tiếp 2 bước tới 5, nhảy thêm 1 bước cán đích số 6.
- Animation concept gốc: Mỗi lần hạ chân có tiếng nhạc chuông tăng dần cao độ Đồ - Rê - Mi cực kỳ thích thú.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### av_008 — Xưởng Bó Que Tính

- Vùng/order/boss: `addition_village` / 8 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 21: Số có hai chữ số (Chục - Đơn vị). **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03H` Place Value (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: av_007 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: 10 que tính rời trên bàn. Bé dùng tay khoanh tròn để gộp 10 que thành 1 bó chục. Bảng số nhảy `10` vào cột CHỤC.
- Animation concept gốc: Dây nơ thắt lại quanh 10 que phát tiếng "ting" lấp lánh, biến thành 1 bó que mộc có nơ đỏ xinh xắn.
- Điều chỉnh bắt buộc: Một bó 10 que là **1 chục**, cột chục 1 và đơn vị 0, tổng 10. Không đưa 10 vào cột chục. Tap bundle thay khoanh vòng bắt buộc.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### av_009 — Lắp Ráp Bảng Số Hai Chữ Số

- Vùng/order/boss: `addition_village` / 9 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 22: Nhận biết số đến 50. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03H` Place Value (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: av_008 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Đề bài yêu cầu tạo số 34. Bé kéo 3 bó chục vào ngăn bên trái và 4 que rời vào ngăn bên phải. Bảng gỗ số nhảy `34`.
- Animation concept gốc: Mỗi bó chục đặt vào nghe tiếng gõ gỗ chắc nịch. Khi đủ 34, bảng số rung rinh vui sướng, Nene vỗ tay khen ngợi.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### av_010 — Chở Hàng Bó Chục Cùng Gấu

- Vùng/order/boss: `addition_village` / 10 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 25: Cộng các số tròn chục. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03H` Place Value (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: av_009 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Xe bò chở 2 bó chục (20). Thêm 3 bó chục nữa (30). Đề bài: `20 + 30 = ?`. Bé kéo các bó chục lên xe và chọn số 50.
- Animation concept gốc: Xe bò nặng xuống nhún lò xo êm ái. Xe lăn bánh tí tách về làng khi bé chọn đúng số 50.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### av_011 — Ghép Nối Phép Tính Đôi

- Vùng/order/boss: `addition_village` / 11 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 27: Cộng dạng `32 + 14` (không nhớ). **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03E` Missing Number; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: av_010 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Cột tính dọc: Hàng đơn vị `2 + 4 = 6`, hàng chục `3 + 1 = 4`. Bé kéo thả lần lượt số 6 và 4 vào cột phép tính.
- Animation concept gốc: Số hàng đơn vị rơi đúng chỗ phát ánh sáng vàng, số hàng chục rơi vào phát ánh sáng xanh, kết quả 46 hiện rõ.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### av_012 — BOSS: Trưởng Làng Gấu Bác Học

- Vùng/order/boss: `addition_village` / 12 / true; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Ôn tập chương Phép Cộng. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03G` Friendly Boss; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: av_011 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Cây cầu vào làng bị sập 3 nhịp. Bác Gấu mời bé giải 3 câu hỏi cộng tổng hợp (có cả chuỗi cộng 3 số) để nối lại nhịp cầu.
- Animation concept gốc: Sau mỗi câu đúng, Bác Gấu và bé đẩy phiến gỗ vào mố cầu. Nhịp cầu hoàn thành, pháo hoa nổ tung, bé nhận Huy hiệu Làng Phép Cộng.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_001 — Bớt Quả Tặng Bạn Sóc

- Vùng/order/boss: `subtraction_river` / 1 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 13: Khái niệm trừ, dấu `-`. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03A` Drag & Drop (Nâng cấp); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: region entry, D-01 prerequisite graph chưa chốt; phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Trên đĩa có 5 quả óc chó. Đề bài: "Bé bớt 2 quả cho bạn Sóc". Bé kéo 2 quả từ đĩa thả sang túi của bạn Sóc.
- Animation concept gốc: Quả kéo ra có vệt sáng nhẹ, bạn Sóc nhận quả ôm vào lòng mỉm cười. Bảng gỗ hiện phép tính `5 - 2 = 3`.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_002 — Thuyền Lá Tách Bến

- Vùng/order/boss: `subtraction_river` / 2 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 14: Trừ trong phạm vi 5. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03A` Drag Objects; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sr_001 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Có 4 chiếc thuyền lá bên bờ sông. Bé chạm đẩy 1 chiếc thuyền trôi ra xa. Hỏi còn lại mấy thuyền ở bến? Bé bấm chọn số 3.
- Animation concept gốc: Chiếc thuyền lá xoay nhẹ xuôi theo dòng nước. Nước gợn sóng lăn tăn, âm thanh róc rách trong trẻo.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_003 — Nhảy Lùi Bậc Đá Về Nhà

- Vùng/order/boss: `subtraction_river` / 3 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 15: Trừ bằng cách đếm lùi. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03B` Number Line; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sr_002 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Bé đang ở phiến đá số 7. Đề bài: `7 - 3`. Bé bấm phím mũi tên lùi để nhân vật nhảy lùi 3 bước về viên đá số 4.
- Animation concept gốc: Nhân vật quay người nhảy lùi nhịp nhàng. Mỗi bước hạ chân có tiếng "bõm" văng nhẹ hạt nước long lanh.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_004 — Trừ Đi Tất Cả

- Vùng/order/boss: `subtraction_river` / 4 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 16: Trừ đi 0 và trừ chính nó. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03E` Missing Number; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sr_003 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Trên cành có 3 chú chim. Cả 3 chú cùng bay đi (`3 - 3 = ?`). Đề bài hỏi còn lại mấy chú chim? Bé chọn số 0.
- Animation concept gốc: 3 chú chim vỗ cánh bay vút lên bầu trời để lại vệt mây nhỏ. Cành cây đung đưa nhẹ, số 0 lấp lánh xuất hiện.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_005 — Thả Cá Về Sông

- Vùng/order/boss: `subtraction_river` / 5 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 17: Bảng trừ trong phạm vi 10. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03A` Drag Objects; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sr_004 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Trong xô có 8 chú cá nhỏ. Bé thả 3 chú cá bơi về dòng sông xanh. Phép tính hiện `8 - 3 = ?`. Bé chọn số 5.
- Animation concept gốc: Cá bơi lội tung tăng trong làn nước mát, quẫy đuôi tạo bọt bong bóng nước tròn xoe vỡ tan kêu "tách".
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_006 — Nhảy Lùi Chuỗi Bờ Suối

- Vùng/order/boss: `subtraction_river` / 6 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 17: Trừ chuỗi nhiều số. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03B` Chained Math (NÂNG CẤP); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sr_005 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Phép tính chuỗi: `9 - 2 - 3 = ?`. Bé ở vạch 9, nhảy lùi 2 bước về 7, rồi nhảy lùi tiếp 3 bước về đích số 4.
- Animation concept gốc: Âm thanh đếm lùi trầm bổng, mỗi bước lùi làm một bông hoa súng trên mặt nước khép cánh êm đềm.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_007 — Chuyến Xe Buýt Kỳ Thú

- Vùng/order/boss: `subtraction_river` / 7 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 18: Kết hợp Cộng và Trừ. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03M` Bus Journey (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sr_006 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Đề bài: `4 + 2 - 1 = ?`. Trạm 1: Đón 2 bạn lên xe buýt (4 + 2 = 6). Trạm 2: Trả 1 bạn xuống xe (6 - 1 = 5). Bé nhập kết quả 5.
- Animation concept gốc: Xe buýt Chibi chạy xình xịch, còi bíp bíp vui nhộn. Các bạn nhỏ lên xe vẫy tay, xuống xe cúi chào cực kỳ đáng yêu!
- Điều chỉnh bắt buộc: Xe buýt là concept narrative. Ưu tiên step arithmetic adapter 03A/03B/03E; 03M chưa là screen ID được duyệt.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_008 — Cân Cân Bằng Bí Ẩn

- Vùng/order/boss: `subtraction_river` / 8 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 18: Mối liên hệ cộng và trừ. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03C` Compare Balance; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sr_007 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Đĩa trái có quả dưa 7kg. Đĩa phải có túi 5kg và một ô trống `?kg`. Bé kéo túi 2kg đặt vào để cân thăng bằng (`7 - 5 = 2`).
- Animation concept gốc: Đòn cân nghiêng dần về vị trí nằm ngang hoàn hảo, chuông gió reo leng keng vui nhộn.
- Điều chỉnh bắt buộc: Bỏ kg khỏi core proposal đến khi có bài nguồn. Có thể biểu diễn số lượng/cân số bằng canonical tokens; cân trung tính trước submit đúng.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_009 — Kho Gỗ Bó Chục Cất Đi

- Vùng/order/boss: `subtraction_river` / 9 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 28: Trừ các số tròn chục. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03H` Place Value (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sr_008 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Bến sông có 5 bó que chục (50 que). Bác Hải Ly chuyển đi 2 bó chục để xây đập (`50 - 20 = ?`). Bé kéo 2 bó cất vào kho.
- Animation concept gốc: Hải Ly nhận bó gỗ kéo đi nhịp nhàng, 3 bó chục còn lại trên bến sáng lên cùng con số 30 rõ nét.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_010 — Sửa Bè Cứu Hộ

- Vùng/order/boss: `subtraction_river` / 10 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 31: Trừ hai số có 2 chữ số (`45 - 23`). **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03E` Missing Number; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sr_009 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Tấm gỗ trên bè bị hỏng mang phép tính `45 - 23`. Bé kéo số 2 vào hàng chục và số 2 vào hàng đơn vị để ra kết quả 22.
- Animation concept gốc: Tấm gỗ đóng chặt vào bè, phát âm thanh gõ búa "cộc cộc" chắc chắn, bè gỗ tiếp tục lướt đi êm ả.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_011 — Chọn Dấu Đổi Chiều

- Vùng/order/boss: `subtraction_river` / 11 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 32: Điền dấu `+` hoặc `-`. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03E` Missing Number; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sr_010 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Chuỗi phép tính: `7 [+] 2 [-] 3 = 6`. Bé kéo thẻ dấu `+` và thẻ dấu `-` vào đúng các ô trống tương ứng.
- Animation concept gốc: Chọn đúng dấu, các viên ngọc trên cầu vồng sáng bừng từ trái qua phải theo nhịp điệu của phép tính.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sr_012 — BOSS: Cá Heo Bác Học Dòng Sông

- Vùng/order/boss: `subtraction_river` / 12 / true; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Ôn tập chương Phép Trừ & Tính Chuỗi. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03G` Friendly Boss; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sr_011 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Rác cành khô chắn ngang dòng sông. Cá Heo cần bé giải 3 bài toán trừ và bài toán kết hợp cộng trừ để phun vòi rồng dọn sạch.
- Animation concept gốc: Cá Heo bật nhảy xoay vòng trên không trung, vòi rồng nước cuốn sạch chướng ngại vật. Bé nhận Huy hiệu Dòng Sông Phép Trừ.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sc_001 — Biển Báo Giao Thông

- Vùng/order/boss: `shape_city` / 1 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 3: Nhận biết Hình tròn và Tam giác. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03F` Puzzle Gate; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: region entry, D-01 prerequisite graph chưa chốt; phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Bé kéo biển báo hình tròn và tam giác gắn vào đúng khe hình trên cột đèn.
- Animation concept gốc: Biển báo hít nam châm vào cột (`magnetSnap`), đèn tín hiệu phát sáng nhấp nháy vui vẻ.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sc_002 — Cửa Sổ Ngôi Nhà Mơ Ước

- Vùng/order/boss: `shape_city` / 2 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 4: Nhận biết Hình vuông và Chữ nhật. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03F` Puzzle Gate; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sc_001 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Khung cửa khuyết hình vuông và chữ nhật. Bé chọn khung cửa gỗ thích hợp thả vào tường nhà.
- Animation concept gốc: Khung cửa vừa khít phát tiếng "cạch" gỗ, cánh cửa mở ra có chú mèo con thò đầu vẫy tay chào bé.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sc_003 — Băng Chuyền Phân Loại

- Vùng/order/boss: `shape_city` / 3 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 5: Phân loại hình phẳng. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03D` Sorting (Nâng cấp); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sc_002 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Băng chuyền chạy các hình phẳng. Bé kéo hình tròn vào rổ tròn, hình vuông vào rổ vuông, chữ nhật vào rổ chữ nhật.
- Animation concept gốc: Đồ vật thả vào rổ có độ nảy nhẹ, rổ lắc lư, ngôi sao khen thưởng bay lên.
- Điều chỉnh bắt buộc: Phân loại multi-target khác sắp thứ tự; xét 03A trước. 03D hiện practice-only, không tự mở Admin/core route.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sc_004 — Ghép Thuyền Buồm Ra Khơi

- Vùng/order/boss: `shape_city` / 4 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 6: Ghép hình sáng tạo. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03F` Puzzle Gate; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sc_003 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Ghép thuyền buồm từ 1 hình thang chữ nhật (thân thuyền) và 2 hình tam giác (cánh buồm lớn và nhỏ).
- Animation concept gốc: Từng mảnh ráp khít khao, cánh buồm căng gió và chiếc thuyền lướt nhẹ trên thảm cỏ xanh.
- Điều chỉnh bắt buộc: Hình thang không thuộc token baseline; chỉ thêm khi source/objective chứng minh. Không generate shape ngoài scope theo narrative.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sc_005 — Mèo Trốn Tìm: Trên - Dưới

- Vùng/order/boss: `shape_city` / 5 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 19: Định hướng Trên - Dưới. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03L` Solids & Space (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sc_004 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Đề bài: "Đặt quả bóng ở DƯỚI gầm bàn và chú mèo nằm TRÊN mặt bàn". Bé kéo vật vào bóng mờ.
- Animation concept gốc: Bóng mờ phát sáng nhẹ dẫn hướng. Thả chú mèo lên bàn, mèo kêu "meo" cuộn tròn ngủ tít mắt.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sc_006 — Xếp Hàng Khám Phá: Trước - Sau

- Vùng/order/boss: `shape_city` / 6 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 20: Định hướng Trước - Sau. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03L` Solids & Space (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sc_005 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Nene đứng giữa: "Đặt bạn Gấu ở PHÍA TRƯỚC, bạn Thỏ ở PHÍA SAU Nene". Bé kéo các bạn vào vị trí.
- Animation concept gốc: Nhân vật xoay người nhìn nhau thân thiện, nắm tay nhau thành hàng ngay ngắn thẳng tắp.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sc_007 — Bàn Tay Nhỏ: Trái - Phải

- Vùng/order/boss: `shape_city` / 7 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 20: Định hướng Trái - Phải. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03L` Solids & Space (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sc_006 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Bé nhìn theo góc nhìn nhân vật: Đặt quả táo vào tay PHẢI, bông hoa vào tay TRÁI của bạn nhỏ.
- Animation concept gốc: Nhân vật xòe hai tay đỡ lấy đồ vật, mắt chớp chớp mỉm cười tán thưởng bé làm đúng.
- Điều chỉnh bắt buộc: Phải ghi viewpoint của nhân vật/observer, không đảo trái-phải vì mirror art; selected child hero không thay generic child.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sc_008 — Khối Xúc Xắc Kỳ Diệu

- Vùng/order/boss: `shape_city` / 8 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 23: Khối lập phương. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03L` Solids & Space (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sc_007 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Trên bàn có nhiều đồ vật. Bé chạm chọn tất cả các vật có dạng Khối Lập Phương (xúc xắc, hộp rubik).
- Animation concept gốc: Vật chọn đúng phóng to và xoay 1 vòng quanh trục 2.5D để lộ các mặt vuông vức sạch sẽ, viền nâu sô-cô-la rõ ràng.
- Điều chỉnh bắt buộc: 2.5D/đếm mặt không bắt buộc core. Dùng 2D authored solid sprites chuẩn; không thêm 3D engine.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sc_009 — Hộp Quà Gạch Xây Dựng

- Vùng/order/boss: `shape_city` / 9 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 24: Khối hộp chữ nhật. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03L` Solids & Space (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sc_008 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Bác Thợ Xây cần các viên gạch xây nhà và bao diêm (dạng Khối Hộp Chữ Nhật). Bé kéo các khối xếp chồng lên nhau.
- Animation concept gốc: Viên gạch xếp chồng ngay ngắn không bị đổ, tiếng gõ gạch "lách cách" vui tai đượm màu sắc tuổi thơ.
- Điều chỉnh bắt buộc: Nhận diện hộp chữ nhật là task candidate; xếp tháp physics không là tiêu chí học/chấm core.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### sc_010 — BOSS: Kiến Trúc Sư Cú Vèo

- Vùng/order/boss: `shape_city` / 10 / true; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Ôn tập Hình Khối & Không Gian. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03G` Friendly Boss; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: sc_009 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Bác Cú Vèo cần hoàn thành đỉnh tháp thành phố bằng cách vượt qua 3 thử thách ghép khối và định hướng không gian.
- Animation concept gốc: Các khối hình bay vào ráp thành tòa lâu đài đồ chơi lộng lẫy, pháo hoa giấy tung bay, trao Huy hiệu Thành Phố Hình Khối.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### mm_001 — So Bút Chì Màu

- Vùng/order/boss: `measurement_mountain` / 1 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 33: Dài hơn - Ngắn hơn. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03C` Compare Balance; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: region entry, D-01 prerequisite graph chưa chốt; phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Có 2 chiếc bút chì: bút xanh và bút đỏ cùng chung vạch gốc. Đề bài: "Bút chì nào DÀI HƠN?". Bé chạm vào bút xanh.
- Animation concept gốc: Bút chì được chạm khẽ nhấc lên, một đường gióng đứt nét màu xanh hiện ra chứng minh độ dài vượt trội rõ ràng.
- Điều chỉnh bắt buộc: So chiều dài dùng cùng origin/geometry, không dùng cân trọng lượng thay chiều dài.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### mm_002 — Bạn Nào Cao Hơn?

- Vùng/order/boss: `measurement_mountain` / 2 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 33: Cao hơn - Thấp hơn. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03C` Compare; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: mm_001 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Chú Hươu Cao Cổ và bạn Ngựa Vằn đứng cạnh nhau trên thảm cỏ phẳng. Đề bài: "Ai CAO HƠN?". Bé chạm chọn chú Hươu.
- Animation concept gốc: Chú Hươu cúi đầu chào bé, thanh thước đo chiều cao nhảy số từ chân lên đỉnh đầu phát tiếng piano reo vui.
- Điều chỉnh bắt buộc: So chiều cao từ baseline chân chung; không cần digits chiều cao/cm chưa có source.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### mm_003 — Đếm Gang Tay Thợ Mộc

- Vùng/order/boss: `measurement_mountain` / 3 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 34: Đo độ dài bằng đơn vị tự ước lượng. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03I` Length Measure (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: mm_002 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Đo chiều dài mặt bàn bằng gang tay của bé. Bé chạm liên tiếp để in từng dấu gang tay nối đuôi nhau (đủ 4 gang tay).
- Animation concept gốc: Mỗi lần chạm, bàn tay in xuống phát tiếng "bộp", hiện số đếm 1, 2, 3, 4 theo nhịp điệu.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### mm_004 — Làm Quen Cây Thước cm

- Vùng/order/boss: `measurement_mountain` / 4 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 34: Thước đo có vạch chia xăng-ti-mét. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03I` Length Measure (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: mm_003 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Thước kẻ gỗ có vạch từ 0 đến 10 cm. Nene chỉ vào vạch số 0: "Mọi phép đo đều bắt đầu từ vạch số 0 nhé!". Bé chạm vạch 0.
- Animation concept gốc: Vạch số 0 bừng sáng tia nắng lấp lánh, thước kẻ rung nhẹ báo hiệu sẵn sàng đo đạc.
- Điều chỉnh bắt buộc: Vạch 0 có thể cue trong bài làm quen, nhưng bài assessment không tự flash answer.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### mm_005 — Đo Cục Tẩy Bút Sáp

- Vùng/order/boss: `measurement_mountain` / 5 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 35: Thực hành đo độ dài đồ vật. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03I` Length Measure (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: mm_004 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Bé kéo cục tẩy đặt đầu trái TRÙNG VẠCH SỐ 0 của thước. Đọc xem đầu phải chạm vạch mấy (số 4). Bé chọn: `4 cm`.
- Animation concept gốc: Khi đầu tẩy chạm vạch 0 có hiệu ứng hít từ tính (`snap`), vạch số 4 sáng đèn nhấp nháy dẫn lối mắt bé.
- Điều chỉnh bắt buộc: Không highlight vạch 4 trước bé submit nếu số đo là đáp án. Đầu vật/ruler transform cùng scale; tap-place thay drag.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### mm_006 — Bút Dạ Bảng Dài Mấy cm?

- Vùng/order/boss: `measurement_mountain` / 6 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 35: Đo vật dài từ 5cm đến 10cm. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03I` Length Measure (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: mm_005 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Bút dạ đặt sẵn trên thước từ vạch 0 đến 8 cm. Đề bài hỏi độ dài chiếc bút? Bé nhập hoặc chạm chọn `8 cm`.
- Animation concept gốc: Thước kẻ rung rinh, con số 8 cm nhảy múa bay lên đính vào sổ tay khám phá của bé.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### mm_007 — Đố Ai Dài Hơn?

- Vùng/order/boss: `measurement_mountain` / 7 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 36: So sánh độ dài qua số đo cm. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03C` Compare; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: mm_006 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Dải ruy băng hồng dài 6 cm, dải ruy băng tím dài 9 cm. Đề bài: `6 cm [?] 9 cm`. Bé kéo dấu `<` thả vào giữa.
- Animation concept gốc: Dấu `<` gắn vào giữa, hai dải ruy băng uốn lượn như dải lụa bay múa trong gió núi.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### mm_008 — Ghép Đoạn Dây Leo

- Vùng/order/boss: `measurement_mountain` / 8 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 36: Tính toán với số đo cm. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03E` Missing Number; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: mm_007 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Nối dây leo 5 cm với đoạn 3 cm. Phép tính: `5 cm + 3 cm = ? cm`. Bé chọn số 8 thả vào ô kết quả.
- Animation concept gốc: Hai đoạn dây leo xoắn vào nhau dài thêm thành 8 cm, hoa rừng nở li ti thơm ngát dọc thân dây.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### mm_009 — Thử Tài Ước Lượng

- Vùng/order/boss: `measurement_mountain` / 9 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 37: Ước lượng độ dài. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03I` Length Measure (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: mm_008 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Chiếc lá rừng: "Dài khoảng 5 cm hay 15 cm?". Bé ước lượng chọn 5 cm, sau đó thước kẻ tự ướm vào kiểm tra.
- Animation concept gốc: Thước kẻ trượt nhẹ vào dưới chiếc lá kiểm chứng, bé reo vui khi thấy mắt nhìn ước lượng của mình hoàn toàn chuẩn xác.
- Điều chỉnh bắt buộc: Không suy cm vật lý từ hình trên screen; task ước lượng cần reference/unit context được source duyệt.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### mm_010 — BOSS: Đại Bàng Đỉnh Núi

- Vùng/order/boss: `measurement_mountain` / 10 / true; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Ôn tập Đo Lường. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03G` Friendly Boss; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: mm_009 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Vách đá lên đỉnh núi bị đứt dây cầu treo. Bác Đại Bàng nhờ bé đo chính xác chiều dài các tấm ván để bắc cầu vượt qua vực sâu.
- Animation concept gốc: Từng tấm ván đo chuẩn được Đại Bàng tha xuống lắp vào cầu treo, ánh hoàng hôn đỉnh núi rực rỡ, trao Huy hiệu Đỉnh Núi Đo Lường.
- Điều chỉnh bắt buộc: Cầu qua vực là narrative review, tránh hình nguy hiểm/đe dọa; không phạt sai hoặc timer.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### tc_001 — Mặt Đồng Hồ Cổ

- Vùng/order/boss: `time_castle` / 1 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 38: Làm quen với đồng hồ kim. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03J` Clock (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: region entry, D-01 prerequisite graph chưa chốt; phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Đồng hồ gỗ tròn có kim ngắn (chỉ giờ) màu đỏ và kim dài (chỉ phút) màu xanh. Bé chạm kim ngắn để phân biệt kim giờ và kim phút.
- Animation concept gốc: Kim được chạm sáng lấp lánh, quả lắc đồng hồ bên dưới đung đưa nhịp nhàng "tích... tắc...".
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### tc_002 — Buổi Sáng Của Bé

- Vùng/order/boss: `time_castle` / 2 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 38: Xem giờ đúng ban ngày. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03J` Clock (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: tc_001 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Tranh bé thức dậy tập thể dục: Kim phút chỉ số 12, kim giờ chỉ số 7. Đề bài: "Bé thức dậy lúc mấy giờ?". Bé chọn `7 giờ`.
- Animation concept gốc: Chú gà trống trên mái lâu đài gáy "ò ó o", mặt trời mọc rạng rỡ tỏa tia nắng ấm áp khi bé chọn đúng 7 giờ.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### tc_003 — Giờ Tan Trường Vui Vẻ

- Vùng/order/boss: `time_castle` / 3 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 39: Xem giờ đúng buổi chiều. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03J` Clock (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: tc_002 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Tranh tan học: Kim phút chỉ số 12, kim giờ chỉ số 4. Đề bài: "Bé tan học lúc mấy giờ?". Bé chạm chọn `4 giờ`.
- Animation concept gốc: Tiếng chuông lâu đài reo vang "bính boong", các bạn nhỏ ùa ra sân trường vẫy tay rạng rỡ.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### tc_004 — Xoay Kim Đi Ngủ

- Vùng/order/boss: `time_castle` / 4 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 39: Thực hành chỉnh kim đồng hồ. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03J` Clock (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: tc_003 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: "Đã 9 giờ tối rồi, bé hãy xoay kim giờ đến số 9 nhé!". Bé đặt ngón tay lên kim giờ kéo xoay quanh tâm đồng hồ tới số 9.
- Animation concept gốc: Kim giờ xoay êm ru quanh trục, chạm số 9 có cảm giác khấc nhẹ (`snap`), bầu trời chuyển sao đêm lung linh, Nene ngáp ngủ đáng yêu.
- Điều chỉnh bắt buộc: Core set giờ đúng: phút giữ 12; drag hour handle hoặc tap 9, pivot/snap chuẩn. Ngày/đêm chỉ context nguồn.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### tc_005 — Cầu Vồng Trong Tuần

- Vùng/order/boss: `time_castle` / 5 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 40: Các ngày trong tuần. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03K` Calendar (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: tc_004 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: 7 dải ruy băng mang tên Thứ Hai đến Chủ Nhật. Bé chạm lần lượt từng ngày để nghe Nene phát âm chuẩn tiếng Việt.
- Animation concept gốc: Chạm đến đâu dải ruy băng uốn lượn phát nốt nhạc Đồ-Rê-Mi-Pha-Sol-La-Si tương ứng cực kỳ vui tai.
- Điều chỉnh bắt buộc: Tên thứ runtime Việt và audio; không bake chữ vào ruy băng; hint/idle theo autoHints setting.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### tc_006 — Chú Sâu Xếp Hàng Thứ Ngày

- Vùng/order/boss: `time_castle` / 6 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 40: Thứ tự các ngày trong tuần. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03K` Calendar (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: tc_005 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Đốt số 1 là Thứ Hai, đốt số 2 là Thứ Ba. Đốt số 3 để trống `?`. Bé kéo thẻ `Thứ Tư` gắn vào đốt số 3.
- Animation concept gốc: Chú sâu ngộ nghĩnh cử động uốn éo bò về phía trước, cười toe toét khi các đốt thứ ngày được xếp đúng trật tự.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### tc_007 — Hôm Qua - Hôm Nay - Ngày Mai

- Vùng/order/boss: `time_castle` / 7 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 41: Nhận biết quan hệ thời gian. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03K` Calendar (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: tc_006 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Tờ lịch ghi: "Hôm nay là Thứ Năm". Đề bài: "Vậy ngày mai là Thứ mấy?". Bé chọn `Thứ Sáu`.
- Animation concept gốc: Tờ lịch hôm nay khẽ lật mép sang phải để lộ tờ lịch ngày mai rực rỡ nắng vàng, hoa hồng khoe sắc.
- Điều chỉnh bắt buộc: Câu hỏi/props/answer phải compiled deterministic; hints không tự bật, không reveal answer trước submit; chỉ finite feedback + result hold mới chuyển câu. Chỉ thêm extension khi source và interaction proof cần.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### tc_008 — Lật Tờ Lịch Bóc Thần Kỳ

- Vùng/order/boss: `time_castle` / 8 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 41: Đọc tờ lịch ngày. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03K` Calendar (MỚI); quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: tc_007 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Tờ lịch lốc: Số ở giữa ghi ngày 15, chữ dưới ghi Thứ Bảy. Bé chạm vào từng vị trí để trả lời: "Ngày bao nhiêu?" và "Thứ mấy?".
- Animation concept gốc: Bé quẹt tay nhẹ lên góc, tờ lịch cũ bay lượn ra ngoài như chiếc lá vàng rơi, để lộ trang lịch mới tinh thơm mùi mực in.
- Điều chỉnh bắt buộc: Tờ lịch ngày hay tháng phải theo source; swipe tear optional, có tap alternative; không date vô hiệu.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### tc_009 — Thời Gian Biểu Của Bé

- Vùng/order/boss: `time_castle` / 9 / false; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Bài 42: Kết hợp đồng hồ và hoạt động. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03D` Sort / `03J` Clock; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: tc_008 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: 3 bức tranh sinh hoạt (Đi học 8h, Ăn trưa 11h, Ngủ 9h tối). Bé kéo nối từng tranh vào chiếc đồng hồ chỉ đúng giờ.
- Animation concept gốc: Đường dây nối sáng lên như dây đèn led lễ hội, kết nối chặt chẽ giữa toán học và đời sống thực tế của trẻ.
- Điều chỉnh bắt buộc: 9 giờ tối khác 9 giờ sáng; phải có day context được duyệt, không tự ép 24h/digital conversion.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

### tc_010 — BOSS: Pháp Sư Thời Gian

- Vùng/order/boss: `time_castle` / 10 / true; planning key chưa là blueprintId/placementId.
- Mục tiêu concept và claim bản gốc: Ôn tập Thời Gian & Toàn Bộ Lớp 1. **Bài/trang/tập/edition: needs-source**; chưa tạo approved skill/source ID.
- Mechanic concept gốc: `03G` Friendly Boss; quyết định reuse/change/new theo mechanic-contracts và D-04/05.
- Prerequisite: tc_009 (đề xuất tuần tự nội vùng); phạm vi số/step/carry/borrow/dates/units phải chốt theo source trước payload.
- Cách chơi / question concept gốc: Cỗ máy thời gian trung tâm lâu đài bị kẹt bánh răng. Pháp sư mời bé giải 3 câu đố cuối cùng về giờ và lịch để nhận vương miện.
- Animation concept gốc: Bánh răng khổng lồ quay đều tăm tắp, pháo hoa rực rỡ vương quốc, Nene đội Vương Miện Trạng Nguyên Toán Lớp 1 cho bé!
- Điều chỉnh bắt buộc: Tên vương miện/badge là proposal; boss chỉ đánh giá objective/prerequisite đã học, không claim toàn chương trình khi coverage pending.
- Blueprint/validation: task discriminator + payload/range theo source; tính đáp án từ quantities/geometry/date/hour, options gồm nghiệm; draft examples không được tin isValid. Boss compile từng step và pin question IDs.
- Asset consumers: tra canonical shared/Phase 1 theo asset-reuse-matrix; environment của vùng + prop/task approved; không generate theo mỗi level. Mọi actor child dùng chosenAvatarId và rig hiện có.
- Kết quả/retry: first-answer outcomes lưu theo question/version; 04B chỉ queue câu sai của snapshot; practice context không campaign reward. Boss badge/region completion once theo server proof.
- Thời lượng: mục tiêu khoảng 2–3 phút không hard timer; số câu/step xác định sau source và manual QA.
- Admin: draft + source-review → validator/preview acceptance → publish version → approved core placement; chưa có DB/version ID hoặc publication proof.
- Review/status: content needs-source; mechanic/assets/runtime/QA planned; người duyệt và evidence chưa có.

## 5. Gate và phần còn thiếu

Cần chốt nội dung được chọn, skills/ranges/payload/question/answer/options cho từng row, Mức mapping, thứ tự chơi, planning→DB/version mapping, asset consumers và Admin preview/release evidence. Mục tiêu là đúng toán, vừa sức, dễ chơi và tạo hứng thú. Không fabricate bài/trang để điền ô; kiểm dẫn nguồn khi có claim cụ thể. Có thể điều chỉnh 54 concepts vì trải nghiệm của bé, không buộc phân bổ lại để phủ sách; mọi thay đổi 10 seed hoặc tổng/định mức vùng cần proposal riêng.
