# Gate 3.A — Kiểm kê source và hợp đồng nâng cấp game

Ngày audit: **04/10/2026**. Phạm vi: source trong repository; không truy vấn database, không chạy game, không kiểm thử trình duyệt. Gate này hoàn tất việc kiểm kê và phân loại công việc, **chưa xác nhận gameplay/animation đã chạy đúng hoặc đã được Founder nghiệm thu**.

Bản trải nghiệm để Founder đọc: [kế hoạch tiếng Việt](founder-review-plan-2026-10-03.md), đặc biệt §2.4 về thao tác/animation của 35 hồ sơ và §4 về các đảo. Tài liệu này bổ sung bằng chứng source, mapping 33 dạng bài và các điều kiện kỹ thuật để nâng cấp an toàn. [Snapshot legacy](legacy-source-baseline-2026-10-04.json) giữ blueprint seed, danh mục preset và dấu kiểm SHA256 để đối chiếu khi triển khai.

## 1. Kết luận để Founder nắm phạm vi

| Đối tượng | Source hiện tại | Đích Phase 3 | Cách hiểu |
|---|---:|---:|---|
| Preset trong Admin | 17 | Giữ/nâng cấp đủ 17 | Không thay game đã tạo bằng luật mới một cách ngầm định. |
| Hồ sơ cách chơi | 17 preset nền | **35 hồ sơ draft** = 17 nền + 18 mới | 18 hồ sơ mới chia thành H1–M3; nhiều hồ sơ có thể dùng chung layout. Các mode nâng cấp legacy vẫn phải có ví dụ chơi được. |
| Layout gameplay | **14** | **20 dự kiến** = 14 + 6 nhóm 03H–03M | Xe buýt 03M có layout riêng. Con số 20 là phương án triển khai từ audit, chưa phải 20 layout đã có trong source. |
| Mechanic compiler | **13** | Thêm discriminator theo contract mới | Không cộng preset hay layout để suy ra số mechanic. `story` hiện là adapter của `compare_balance`. |
| Dạng bài cần thử | 33 brainstorm | **Thử đủ 33** | 3 dạng có nền trực tiếp; 14 cần nâng cấp legacy; 16 cần layout mới. Đây là phân loại khoảng trống chức năng, không phải số game hay số node. |
| Node sáu đảo | 17 seed Rừng xác minh được | **110** = 17 Rừng + 93 mới | Phân bổ dự kiến 17/19/19/19/18/18; chốt placement từng node sau Founder thử catalog. |
| Boss | Forest chọn 10 level mỗi run | Đúng **10 câu được chấm** mỗi boss mới | Một level có thể chứa nhiều câu; phải bổ sung boss theo câu có version. Không đổi run/lịch sử Forest cũ. |

Không kiểm database nên **17 là số placement canonical trong seed**, không phải cam kết database chỉ có 17 màn. Màn Admin đã tạo phải được bảo toàn; không xóa hoặc di chuyển chúng chỉ để ép tổng database bằng 110. Tổng 110 là tuyến nội dung curated đang lập kế hoạch.

Runtime compiler hiện tại: `phase2-pinned-v15-unique-answer-options`. Bảy MG-01–07 đã nằm trong 17 preset; không cộng thêm lần nữa. BossRun là bộ điều phối campaign, không phải layout gameplay thứ 15.

## 2. Kiểm kê 17 preset cũ — từng cái cần nâng cấp gì

Nguồn: `apps/web/src/lib/game-builder.ts`, `packages/shared-types/src/content-runtime.ts`, `packages/shared-types/src/practice.ts`, các validator mechanic trong `packages/shared-types/src/` và scene tương ứng trong `apps/game/src/scenes/`. Cột nâng cấp là phạm vi cần làm, không mô tả tính năng đã hiện hữu.

| # | Preset / mechanic / layout | Luật source đã xác minh | Nâng cấp cần thử và điều kiện giữ game cũ |
|---:|---|---|---|
| 1 | `count` / `tap_count` / 03 | Đếm 1–10; apple/acorn canonical; một đáp án. | Cải thiện đánh dấu chạm/feedback; nếu thêm vật nhiễu phải có mode riêng và tập mục tiêu rõ. Không đổi targetCount/spawn của bản cũ. |
| 2 | `largest` / `select_extreme` / 03N | Số 0–99, 3–6 lựa chọn; nhóm 0–10, 3–4 nhóm. | Đa dạng biểu diễn/distractor và phản hồi trung tính. Source v15 buộc giá trị khác nhau; không tự bật đồng hạng trên blueprint cũ. |
| 3 | `smallest` / `select_extreme` / 03N | Như trên, tìm min; nhóm có thể bằng 0. | Giữ số 0 khi sửa form; cấu hình rổ trống rõ. Nếu thử đồng hạng cần validator, scoring và version riêng. |
| 4 | `number-line` / `number_line` / 03B | Dãy 2–20 phần tử, 0–99, tăng đúng 1, một ô null. Không có phép nhảy cộng/trừ hoặc dãy giảm. | Thêm mode liền trước/sau, nhảy tiến/lùi; không diễn giải sequence cũ thành bước nhảy. Replay phải giữ miền số của mode. |
| 5 | `compare-side` / `compare_balance` / 03C | Hai lượng 0–10; chọn bên nhiều hơn; lượng bằng nhau không hợp lệ ở mode này. | Thêm câu ít hơn/bằng nếu cần bằng mode riêng; giữ correctSide cũ và cân trung tính trước input. |
| 6 | `compare-sign` / `compare_balance` / 03C | So hai số 0–10 bằng >, <, =. | Thêm số với phép tính, hai phép tính; đáp án tính từ biểu thức. Không đổi số cũ thành biểu thức ngầm định. |
| 7 | `addition` / `drag_drop` / 03A | Một phép cộng; toán hạng/kết quả 0–10. | Thử hai chặng và ô thiếu; có state từng bước, không hiện tổng trước đáp án. Giữ luật một bước mặc định. |
| 8 | `subtraction` / `drag_drop` / 03A | Một phép trừ; lượng đầu/bớt/kết quả 0–10. | Hai lần bớt, kết hợp có giới hạn; trạng thái không âm. Giữ dữ kiện/removeCount và luật cũ. |
| 9 | `story` / adapter `compare_balance` / 03E | `bearPears`, `hedgehogPears`, narrative; hiện chỉ cộng hai lượng, tổng 0–10. | Sửa routing/replay story trước; thêm chọn phép tính, thiếu toán hạng/kết quả, chọn toán tử. Dữ liệu Gấu/Nhím cũ vẫn đọc được; avatar người chơi nạp theo chosenAvatarId. |
| 10 | `categories` / `count_by_category` / 03P | 2–3 loại fruit khác nhau, mỗi loại 0–10; grouped/mixed; mỗi nhóm một câu. | Thêm ví dụ bố cục/độ nhiễu; giữ thứ tự question và layoutSeed khi retry. Replay không đổi loại nếu trái mục tiêu authored. |
| 11 | `match-groups` / `match_groups` / 03R | 2–4 nhóm; lượng 0–10 khác nhau; one question/group. | Cải thiện nối/snap; muốn hai nhóm chung đáp án phải là mode mới. Source hiện normalize `unique_slot`, không hỗ trợ reuse_value thực sự. |
| 12 | `life-shapes` / `count_life_shapes` / 03Q | 4–12 vật từ sáu asset chuẩn; nhận dạng hình phẳng, target 1–4 loại. | Mở rộng cảnh/vật nếu asset có class đã duyệt; không gán khối 3D cho luật hình phẳng. |
| 13 | `picture-sums` / `match_picture_sum` / 03S | 2–4 hàng, a/b/kết quả 0–10; tổng các hàng khác nhau. | Thử biểu diễn khác và phản hồi nối; giữ rowId/đáp án. Tổng trùng cần mode/scoring mới, source không hỗ trợ dù có enum reuse. |
| 14 | `composite` / `count_composite` / 03O | Các mẫu hữu hạn triangle-fan, square-grid, rectangle-grid, pentagon-house; hình/tổng do geometry validator tính. | Thêm chạm đánh dấu từng hình để tránh đếm trùng. Scene hiện chỉ chọn đáp án, highlight sau đúng; chưa có thao tác đánh dấu trước đáp án. |
| 15 | `shapes` / `puzzle_gate` / 03F | Hình phẳng circle/square/triangle/rectangle, ghép 1–4 slot; một câu/slot. | Thử phân loại/ghép tên qua giọng đọc, lắp hình. Giữ allowedShapes khi replay; sửa questionId/contentVersionId campaign trước. |
| 16 | `boss` / `boss_review` / 03G | Preset mini-boss 1–3 bước count/add/compare; archived nf010 có ba bước được compiler đặc cách. | Giữ preset này độc lập; boss campaign 10 câu dùng bộ điều phối phiên bản mới. Không đổi steps/reward của game Admin cũ. |
| 17 | `sorting` / `sort` / 03D | Compiler nhận 2–10 số khác nhau 0–99 và chấm tăng dần; form tạo dãy liên tiếp 2–6. | Thêm dãy tự nhập/giảm dần; hiện payload.order không được compiler dùng. Không coi giảm dần là tính năng đã có. |

**Form cũ không đảm bảo round-trip lossless:** nhiều `Number(value) || fallback` biến 0 hợp lệ thành số mặc định; extract không phục hồi đầy đủ boss.steps/options/dãy sort tự chọn/các trường mở rộng. `inferTemplateId` chưa nhận biết mechanic mới sẽ fallback sang count. Vì vậy nâng cấp không được chỉ sửa scene rồi để form cũ ghi đè dữ liệu.

## 3. Baseline 17 màn Rừng phải bảo toàn

Nguồn định danh/payload đầy đủ: `docs/seed-levels-phase1.json`, `apps/game/src/models/regionPath.ts`, [snapshot](legacy-source-baseline-2026-10-04.json). Q là số câu trong blueprint thường, không phải số lượt lặp theo gameplay policy.

| Node | levelId | Dữ kiện canonical | Layout / Q |
|---:|---|---|---|
| 1 | nf_001 | Đếm 4 táo | 03 / 1 |
| 2 | nf_002 | Đếm 7 hạt sồi | 03 / 1 |
| 3 | nf_003 | Ghép circle, square | 03F / 2 |
| 4 | nf_004 | 5 dâu và 3 cà rốt, chọn nhiều hơn | 03C / 1 |
| 5 | nf_005 | 3 + 2 táo | 03A / 1 |
| 6 | nf_006 | 6 − 2 cà rốt | 03A / 1 |
| 7 | nf_007 | 6 < 8 | 03C / 1 |
| 8 | nf_008 | [4,5,null,7], chọn 6 | 03B / 1 |
| 9 | nf_009 | Gấu 4, Nhím 5; tổng 9 | 03E / 1 |
| 10 | nf_011 | Đếm táo 3, cà rốt 2 | 03P / 2 |
| 11 | nf_012 | Sáu vật; đếm square và circle | 03Q / 2 |
| 12 | nf_013 | Chọn nhóm nhiều nhất: 2,5,3 | 03N / 1 |
| 13 | nf_014 | Chọn nhóm ít nhất: 4,1,3 | 03N / 1 |
| 14 | nf_015 | Nối nhóm 5,3,1 | 03R / 3 |
| 15 | nf_016 | Nối tổng 2+3,1+2,2+2 | 03S / 3 |
| 16 | nf_017 | triangle-fan 3 phần, tổng 6 tam giác | 03O / 1 |
| 17 | nf_010 | Boss campaign chọn 10 level; archived payload ba bước giữ tương thích | BossRun / số câu phụ thuộc level được chọn |

Số 0 ở bảng chỉ số thứ tự ID không quyết định độ khó/node: nf010 vẫn ở node 17. Giữ levelId, thứ tự hiện hành, prerequisite, content version đã chơi, trạng thái hoàn tất, descriptor practice, phần thưởng và huy hiệu. Không chạy lại seed Phase 2 để nâng cấp: script hiện có thể ghi lại version 1, active_version_id và thứ tự placement.

## 4. 18 hồ sơ mới và sáu layout cần xây

Các nhóm sau **chưa có scene/compiler/form tương ứng trong source hiện tại**. Ba hồ sơ mỗi nhóm là scope đã chốt thử; flow/animation chi tiết giữ trong plan §2.4. Discriminator dưới đây chỉ là tên kỹ thuật đề xuất cho 3.B, chưa phải enum hiện hữu.

| Layout | Hồ sơ | Tương tác cần có | Vì sao không chỉ thêm dữ liệu vào layout cũ |
|---|---|---|---|
| 03H — `place_value` | H1 dựng số; H2 bó/tách chục; H3 bảng số | Kéo bó/que vào hai khay; đổi 10 đơn vị với 1 chục; chọn ô bảng số. | 03A chưa có hai cột chục/đơn vị, exchange hoặc tọa độ bảng số. |
| 03I — `length_measure` | I1 căn 0/đọc cm; I2 so/xếp/ứng dụng; I3 ước lượng | Căn đầu vật với thước, đọc vạch, xếp theo độ dài, khóa ước lượng trước khi lộ thước. | Dãy số/đếm không kiểm tra điểm đầu, tỷ lệ vật và đơn vị đo. |
| 03J — `clock_hour` | J1 đọc giờ; J2 đặt kim; J3 ghép hoạt động | Kim xoay quanh tâm, snap giờ; kim phút ở 12; ghép đồng hồ với hoạt động. | 03F không có góc kim, giờ tương đương hay luật clock. |
| 03K — `calendar_task` | K1 thứ; K2 tìm ngày; K3 trước/sau ngày mốc | Thẻ thứ, bảng lịch có dữ liệu cố định, chạm ô ngày đúng. | sort chỉ chấm số tăng; không biết chu kỳ tuần hay cấu trúc tháng. |
| 03L — `solid_space` | L1 khối/vật; L2 vị trí; L3 xếp vào bóng | Sprite khối phối cảnh, quan hệ theo vật mốc/góc nhìn, snap vào vị trí. | 03F/03Q đang nhận hình phẳng; không có solid class hoặc reference frame. |
| 03M — `bus_stops` | M1 lên; M2 xuống; M3 nhiều trạm | Xe dừng, khách lên/xuống, lưu lượng ở mỗi trạm, trả lời rồi mới chạy tiếp. | Cần state hành trình và animation xe riêng; tái dùng toán cộng/trừ không thay yêu cầu layout riêng. |

Nếu mỗi nhóm có một discriminator thì compiler dự kiến có 19 mechanic; đây là kiến trúc đề xuất, không phải quyết định phải dùng đúng sáu tên này. Admin có thể dùng thẻ game + bộ chọn mode, nhưng **mọi hồ sơ và mode đã làm phải nhập tay, sửa, preview, chơi thử được**. Không chốt số lựa chọn Admin bằng cách cộng một lựa chọn/layout.

## 5. Mapping đủ 33 công thức — không loại trước Founder test

Mã A/S/G/I/T là mã truy vết audit; thứ tự nội dung giữ theo §2.3 của plan. “Có nền” nghĩa source đã hỗ trợ luật cốt lõi, không xác nhận toàn bộ storyboard/animation. “Nâng cấp” và “Mới” đều phải có ví dụ runnable ở 3.B rồi nhập/chơi từ Admin ở 3.C. Dạng chia chung engine vẫn có case cấu hình riêng; không xóa dạng vì trùng trước khi Founder thử.

| ID | Dạng bài | Nền/profile đích | Phân loại | Ví dụ hành vi cần chứng minh |
|---|---|---|---|---|
| A01 | Cộng trực tiếp bằng vật | addition / 03A | Có nền | Gộp 3 và 2 vật, chọn 5; thao tác không lộ tổng. |
| A02 | Nhảy tiến trên trục số | number-line / 03B mode jump | Nâng cấp | Từ 4 nhảy 2 bước đến 6; khác bài điền dãy +1. |
| A03 | Điền số còn thiếu trong phép cộng | story / 03E mode gap | Nâng cấp | 3 + ? = 5; ô thiếu có vị trí rõ. |
| A04 | Chọn phép tính theo tranh/chuyện | story / 03E mode expression | Nâng cấp | Hai nhóm 2 và 3; chọn 2+3 trong các phép tính. |
| A05 | So sánh phép cộng | compare-sign / 03C expression | Nâng cấp | 2+3 so với 4; chọn >. |
| A06 | Cộng hai chặng | addition / 03A chain; M3 ứng dụng | Nâng cấp | 2+1 rồi +2, lưu bước trung gian, tổng 5. |
| S01 | Bớt trực tiếp bằng vật | subtraction / 03A | Có nền | Có 6, bớt 2, chọn 4. |
| S02 | Nhảy lùi trên trục số | number-line / 03B mode jump | Nâng cấp | Từ 7 lùi 3 đến 4; mốc dừng không âm. |
| S03 | Điền số thiếu trong phép trừ | story / 03E mode gap | Nâng cấp | 6−?=4 hoặc ?−2=4, một vị trí thiếu. |
| S04 | Chọn phép tính trước/sau | story / 03E expression | Nâng cấp | Tranh 5 vật trước, 3 sau; chọn 5−2. |
| S05 | Trừ hai chặng hoặc cộng-trừ | subtraction / 03A chain; M3 | Nâng cấp | 8−2−1=5; từng bước đúng mới chuyển tiếp. |
| S06 | Điền toán tử | story / 03E operator | Nâng cấp | 3 ? 2 = 5; chọn +; distractor không tạo đa đáp án. |
| G01 | Nhận dạng/ghép tên hình | shapes / 03F mode label | Nâng cấp | Giọng đọc yêu cầu hình tròn, chọn đúng hình. |
| G02 | Phân loại hình | shapes / 03F bins | Nâng cấp | Kéo hình vào rổ loại tương ứng, không đổi luật slot cũ. |
| G03 | Đếm hình ghép | composite / 03O | Có nền | Mẫu triangle-fan đã chứng nhận geometry. |
| G04 | Đánh dấu để đếm không trùng | composite / 03O mark | Nâng cấp | Chạm polygon đánh dấu trước chọn tổng; có hoàn tác. |
| G05 | Nhận dạng khối | 03L-L1 | Mới | Chọn lập phương/hộp chữ nhật, không chấm như hình phẳng. |
| G06 | Ghép vật thật với khối | 03L-L1 | Mới | Ghép hộp quà với khối tương ứng; asset có nhãn class. |
| G07 | Ghép/lắp rồi đếm hình | 03F assembly + 03O adapter | Nâng cấp | Lắp hình vào điểm snap, câu đếm dựa hình đã lắp hợp lệ. |
| I01 | So dài/ngắn khi căn đầu | 03I-I2 | Mới | Hai vật cùng điểm đầu, chọn dài hơn. |
| I02 | Đặt đúng vạch 0 | 03I-I1 | Mới | Kéo đầu vật về 0 trước khi trả lời số đo. |
| I03 | Đọc độ dài cm | 03I-I1 | Mới | Điểm cuối ở vạch 5, chọn 5 cm. |
| I04 | Nối vật với số đo | 03I-I2 | Mới | Nối ba vật với thẻ số đo duy nhất. |
| I05 | Xếp độ dài | 03I-I2 | Mới | Xếp ba vật ngắn đến dài; scoring theo độ dài thật. |
| I06 | Bài ứng dụng đo | 03I-I2 | Mới | Đo hai vật rồi chọn vật dài/ngắn hơn theo yêu cầu. |
| I07 | Ước lượng rồi kiểm chứng | 03I-I3 | Mới | Chọn ước lượng trước, sau đó đặt thước để xem lại. |
| T01 | Đọc giờ đúng | 03J-J1 | Mới | Kim phút 12, kim giờ 3; chọn 3 giờ. |
| T02 | Đặt kim theo giờ | 03J-J2 | Mới | Kéo kim giờ tới 7; xoay quanh tâm, không xoay cả mặt. |
| T03 | Ghép giờ với hoạt động | 03J-J3 | Mới | Ghép giờ đã cho với hoạt động, không suy từ đồng hồ thiết bị. |
| T04 | Xếp thứ trong tuần | 03K-K1 | Mới | Kéo các thẻ theo thứ tự trong đoạn tuần đã cho. |
| T05 | Điền thứ còn thiếu | 03K-K1 | Mới | Dãy thứ có một chỗ trống; voice hỗ trợ chữ. |
| T06 | Hôm qua/hôm nay/ngày mai | 03K-K3 | Mới | Từ ngày mốc cố định, chọn ngày trước/sau kể cả qua tuần. |
| T07 | Tra lịch | 03K-K2 | Mới | Tìm thứ/ngày trong lịch authored hợp lệ, không tự theo ngày thực. |

Tổng: A 6 + S 6 + G 7 + I 7 + T 7 = **33**. Phân loại: **3 có nền + 14 nâng cấp + 16 mới**. H1–H3 và M1–M3 vẫn thuộc 18 hồ sơ mới dù không phải một dòng riêng trong 33 công thức đề kiểm tra. Không cộng 33 vào 35 hoặc 110.

Các đề bốn mốc kiểm tra trong plan chỉ gợi ý dạng bài, không thay nguồn kiến thức Kết nối tri thức. Audit này không bổ sung tuyên bố bài/trang SGK hoặc nguồn đề mới chưa xác minh. Miền số mở rộng phải được ghi vào mode và review nội dung; không lấy việc compiler nhận 0–99 làm bằng chứng mọi bài 0–99 phù hợp đảo.

## 6. Hợp đồng tương thích ngược bắt buộc

1. **Nâng cấp opt-in:** blueprint thiếu `mode`/schemaVersion tiếp tục dùng luật legacy. Mode/schema mới phải explicit, validator/server/scene/generator cùng hiểu. Không tái diễn giải field cũ. Đổi mechanic lớn thì tạo blueprint/version mới, không sửa ngầm blueprint đã chơi.
2. **Định danh bất biến:** giữ levelId, questionId, group/row/slot IDs, thứ tự/prerequisite Rừng, contentVersionId, source/reference, avatar lựa chọn. Có adapter rõ cho questionId legacy; không đổi khóa history vì đổi scene.
3. **Sửa form không mất dữ liệu:** load→save game cũ phải giữ mọi trường có ý nghĩa, kể cả 0, steps, options, order, objectType, spawnPositions. Trường chưa hỗ trợ phải được giữ hoặc cảnh báo/read-only; không fallback count rồi lưu đè.
4. **Pin đúng phiên bản:** version payload, mechanic/schema, runtime compiler, đáp án, generator và descriptor phải đồng bộ. Không lấy mechanic hiện tại của blueprint để compile một version lịch sử đã khác mechanic. Resume/retry dùng snapshot/version lúc bắt đầu, không active version mới.
5. **Replay có version:** giữ cách diễn giải descriptor version 1 và seed của các game đã lưu; generator mode mới có version/discriminator phù hợp. Unsupported mechanic fallback trả blueprint nguyên bản, không throw làm đơ Canvas. Source hiện đã có fallback unknown mechanic; cần giữ và mở rộng coverage, không viết lại thành lỗi.
6. **Không thay phần thưởng/progress:** ordinary campaign, practice, replay boss, wallet/badge theo policy hiện hành. Sandbox Admin không ghi attempt/progress/reward thật. Không biến draft catalog thành node published trước Founder QA.
7. **Migration bổ sung:** giữ version cũ và placement Admin; migration Phase 3 có kiểm tra xung đột và ghi thêm có kiểm soát. Không dùng lại script seed Phase 2 như migration upgrade vì script có nhánh overwrite v1/active version/order.
8. **Asset/scene:** kiểm kê canonical shared registry trước khi làm mỗi game. Reuse assetId cùng context; thiếu mới tạo theo prompt/rule Chibi. Không crop mockup. Mỗi màn có art/animation contract, asset review và Founder manual QA trước màn tiếp theo; không đợi dựng toàn bộ asset của năm đảo rồi mới code gameplay.

### 6.1 Boss đúng 10 câu mà không phá Forest

Source `bossRun.ts` chọn 10 **level** không phải 10 **question**. Pool seed 16 màn thường có 11 màn một câu, 3 màn hai câu, 2 màn ba câu. Chọn 10 level có thể tạo **10–17 câu được chấm**; đây là suy luận từ cấu trúc seed và control flow, chưa chạy runtime. Admin thêm màn có thể thay giới hạn này. Summary hiện lấy số round làm totalQuestions nên không chứng minh số câu thực tế.

Đích kỹ thuật: boss phiên bản mới giữ manifest đúng 10 câu `(levelId, contentVersionId, questionId, generatorVersion, seed, difficultyRank)`, snapshot dữ kiện/đáp án, chạy câu cụ thể thay vì toàn bộ level nhiều câu. Server kiểm manifest, region, đủ 10 câu, thứ tự khó và chống ghi thưởng hai lần. Đảm bảo retry/resume đúng câu; có thể thay layout giữa câu bằng contract điều phối chung.

**Forest legacy vẫn đọc/chạy run cũ theo policy cũ.** Muốn đưa Forest sang đúng 10 câu cũng phải tạo boss version mới sau Founder thử, không đổi active run/lịch sử hoặc archived payload nf010. Năm boss mới dùng contract theo câu ngay từ đầu. Chuỗi 10 câu trong mỗi đảo chỉ dùng kỹ năng bé đã luyện ở đảo đó; vẫn tính một node.

## 7. Các vấn đề source cần xử lý trước khi nghiệm thu catalog

Đây là phát hiện qua đọc source; không gọi là bug đã tái hiện trên browser/database. Ưu tiên “trước catalog QA” nghĩa cần xử lý ở 3.B/3.C, không cho phép gate audit này sửa runtime ngoài phạm vi.

| Mã | Phát hiện / bằng chứng | Ảnh hưởng và nơi xử lý |
|---|---|---|
| C01 | `game-builder.ts`: `Number(...) || fallback`, extract thiếu boss.steps/fields; unknown infer→count. | Có thể đổi game cũ khi edit/save. 3.B giữ payload, 3.C form lossless và unsupported read-only. |
| C02 | `regionPath.ts`: chỉ nf009 route 03E, story Admin mechanic compare_balance route 03C; `practice.ts`: nhánh compare chung trước story. | Story preview/published/replay khác nhau. 3.B thống nhất discriminator/adapter legacy, renderer và generator. |
| C03 | `PuzzleGateScene.ts` phát bare slotId, thiếu contentVersionId; compiler dùng levelId:slotId; preview có normalization riêng. | Campaign cloud có nguy cơ reject attempt dù preview hợp lệ. 3.B chuẩn hóa ID/version có adapter legacy; không đổi dữ liệu history. |
| C04 | `practice.ts`: number_line/sort miền 0–10 trong khi compiler tới 99; puzzle chọn hình ngoài allowedShapes; generic boss cập nhật validation nhưng không authored steps. | Replay có thể lệch mục tiêu hoặc compile/scene/scoring. 3.B kiểm generator từng preset/range và version. |
| C05 | `bossRun.ts`, `ForestBossRunScene.ts`: chọn whole level; summary đếm rounds. | Chưa đảm bảo boss đúng 10 câu. 3.B xây contract theo câu; 3.E tích hợp boss từng đảo. |
| C06 | `DraftGamePreview.tsx`/`preview-entry.ts`: form gửi staticPreview, pointerEvents none, input disabled. Saved preview chơi được; practiceSeed chỉ whitelist sáu mechanic mới. | Không gọi form hiện tại là interactive playtest. 3.C cho trial đủ legacy/new modes cùng runtime và seed, sandbox không thưởng. |
| C07 | `content.ts`: compile dùng blueprint mechanic hiện tại, worldId compiler là Forest; catalog join active version. | Pin version lịch sử chưa đủ nếu thay mechanic; context đảo mới chưa đồng bộ. 3.B version contract; 3.C save/load; 3.E region context. |
| C08 | Create API luôn tạo draft placement; publish có nhánh miễn preview cho prebuilt/already-published. | Cần bank/trial workflow, không làm phình tuyến curated hoặc bỏ QA version mới. 3.C tách draft trial/placement và kiểm proof đúng version/hash/revision. |
| C09 | `extreme-campaign.ts` publishedMapLevel hiện giới hạn number_forest; completion boss kiểm level/rank nhưng chưa có region check theo manifest mới. | Chưa thể chỉ đổi world overview rồi mở đảo. 3.E mở region có kiểm validation, provenance và boss ownership. |
| C10 | Catalog Forest fallback seed khi DB lỗi hoặc không có row; fallback validation seed chưa đủ IDs nhóm/hàng/hình của MG mới. | Không coi offline path là bằng chứng cloud dùng đúng version. 3.B/3.E phân biệt unavailable/empty và giữ fallback Forest đã duyệt, hoàn thiện validation nhiều câu. |
| C11 | Seed Phase 2 có ON CONFLICT overwrite blueprint/version1/placement. | Không chạy lại để upgrade Phase 3. 3.C/3.E dùng migration bổ sung và giữ Admin-created data. |
| C12 | Source world-overview đặt Forest dưới trái; path/catalog client còn Forest mặc định. | 3.E đổi tọa độ theo hàng độ khó (F/A/S rồi Shapes/Measurement/Time), stable IDs; path loop/culling vẫn áp dụng mọi đảo. |

### Điểm đã có cần giữ

- Compiler server/preview chung có validator đáp án, practice cho các MG mới, revision và sandbox handshake.
- Unknown mechanic ở cuối practice generator đã fallback trả level; không cần phát minh fallback mới gây thay đổi behavior cũ.
- Version payload cũ còn trong bank; preview sandbox có session/origin/hash/revision guards và không ghi thưởng thật.
- Path lấy catalog động và node theo levelId; không phải tạo 110 scene hoặc kéo dãn background theo số node.
- v15 chủ ý buộc đáp án duy nhất cho extreme/matching/picture-sums. Các tài liệu nói policy reuse/tie đã chạy phải đọc theo source hiện tại; muốn mở thêm phải có mode riêng.

## 8. Handoff sau gate 3.A

**Đã hoàn tất ở mức audit:** kiểm kê 17 preset/14 layout/13 mechanic; đóng băng 17 seed và source hash; map đủ 33 công thức; phân 18 hồ sơ mới; ghi contract tương thích ngược và các khoảng trống Admin/boss/region. Cập nhật scope 110 trong nguồn kế hoạch hiện hành; bảng 64-row lịch sử không trở thành mapping 110 bằng cách tự nối thêm hàng.

Đối chiếu tĩnh cuối gate: 49 file source/seed trong snapshot có SHA256 không đổi; đủ 33 mã công thức duy nhất, phân loại 3/14/16; đủ 17 levelId Rừng đúng thứ tự; các liên kết file trong audit, handoff và bản Founder review tồn tại. Đây là kiểm tra tính nhất quán tài liệu, không thay kiểm thử runtime/database hoặc Founder manual QA.

**Gate tiếp theo 3.B:** đầu tiên xử lý contract legacy ảnh hưởng chung (C01–C05/C07/C10), sau đó nâng cấp đủ 17 preset và dựng H–M theo từng màn. Mỗi preset/mode có blueprint ví dụ, validator/server scoring, generator/version/fallback, runtime interaction và feedback hữu hạn. Asset cần thiếu được kiểm kê/generate theo từng màn, avatar theo chosenAvatarId. Chưa dựng năm đảo hoặc publish trial lên path.

**3.C:** tất cả game/mode từ 3.B cấu hình manual/create/edit/Canvas playtest trong Admin; Founder thử đủ 35 hồ sơ và 33 case. Chỉ sau phản hồi này mới điều chỉnh/gộp catalog hoặc loại dạng không phù hợp. **3.D:** viết mapping chi tiết 110 node dựa game thật, khó tăng dần, rồi **3.E** dựng từng đảo và **3.F** tích hợp/nghiệm thu.

Gate 3.A không phải bằng chứng backward compatibility đã vượt kiểm thử. Checklist round-trip/seed/version/retry/progress/cloud/animation sẽ được kiểm chứng khi triển khai và Founder manual QA; không tự chạy browser.
