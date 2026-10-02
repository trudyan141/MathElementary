# Phase 3 — Screen/state inventory để review

> Draft 02/10/2026; không runtime/art approval. Inventory có thật trong repo để đóng 03.1 sau source/flow/decisions review. Không 64 layout; baseline Phase 1 23 IDs vẫn accepted.

## 1. Delta của 23 ID Phase 1

| ID | Màn legacy | Treatment Phase 3 | Scope/state | Status |
|---|---|---|---|---|
| 00A | Cổng vào thế giới game *(Home Landing)* | reuse | Giữ layout/runtime/canonical art đã duyệt; regression selected hero/roster/loading/closet/pause khi consumer bị ảnh hưởng | baseline accepted; delta planned |
| 00B | Đăng nhập Google 1-chạm | reuse | Giữ layout/runtime/canonical art đã duyệt; regression selected hero/roster/loading/closet/pause khi consumer bị ảnh hưởng | baseline accepted; delta planned |
| 00C | Loading đầu game | reuse | Giữ layout/runtime/canonical art đã duyệt; regression selected hero/roster/loading/closet/pause khi consumer bị ảnh hưởng | baseline accepted; delta planned |
| 01 | Tạo hồ sơ & Chọn nhân vật | reuse | Giữ layout/runtime/canonical art đã duyệt; regression selected hero/roster/loading/closet/pause khi consumer bị ảnh hưởng | baseline accepted; delta planned |
| 02 | Bản đồ thế giới phiêu lưu *(World Map)* | change/conditional | world-overview/region-level-path/pack-loading; regionId availability và scroll focus theo childId; không node trên overview | baseline accepted; delta planned |
| 03 | Chạm & Đếm *(Tap & Count)* | change/conditional | conditional target/filter data extension nếu source cần | baseline accepted; delta planned |
| 03A | Kéo thả vật thể *(Drag & Drop)* | change/conditional | conditional multi-target/group/steps theo source; no auto subtotals | baseline accepted; delta planned |
| 03B | Trục số bước nhảy *(Number Line)* | change/conditional | conditional arithmetic backward/steps; giữ legacy sequence | baseline accepted; delta planned |
| 03C | Cán cân so sánh *(Compare Balance)* | change/conditional | conditional comparison adapter; neutral trước đúng | baseline accepted; delta planned |
| 03D | Sắp xếp dãy số *(Sorting Eggs)* | change/conditional | practice-only baseline; core/Admin chỉ sau capability approval riêng | baseline accepted; delta planned |
| 03E | Khối số còn thiếu *(Missing Number)* | change/conditional | nf_009 story baseline; conditional missing/sign extension | baseline accepted; delta planned |
| 03F | Cổng xếp hình *(Puzzle Gate)* | change/conditional | canonical shapes/sockets; rotation/compose conditional | baseline accepted; delta planned |
| 03G | Thử thách boss thân thiện *(Boss Review)* | change/conditional | region boss question/obstacle adapters + explicit isBoss | baseline accepted; delta planned |
| 04 | Khen thưởng sau màn chơi *(Victory)* | change/conditional | level-victory/region-complete, badge/reward once | baseline accepted; delta planned |
| 04B | Tổng kết lượt chơi & Nêu kỹ năng | change/conditional | region/version/question outcome; incorrect-only retry snapshot | baseline accepted; delta planned |
| 05 | Hòm thư nhiệm vụ bổ trợ Nene *(Remediation)* | change/conditional | skill/region remediation, phân biệt exam-inbox hiện có | baseline accepted; delta planned |
| 06 | Tủ đồ của bé *(Closet & Hành trang)* | reuse | Giữ layout/runtime/canonical art đã duyệt; regression selected hero/roster/loading/closet/pause khi consumer bị ảnh hưởng | baseline accepted; delta planned |
| 07 | Sổ nhật ký thám hiểm *(Adventure Journal)* | change/conditional | six-region/history/archive/filter, 3 mức không mastery giả | baseline accepted; delta planned |
| 08 | Cấu hình tài khoản gia đình | change/conditional | audit Vượt cấp hiện có; D-02 liên vùng proposal | baseline accepted; delta planned |
| 18 | Tạm dừng & Điều khiển phụ huynh *(Pause)* | reuse | Giữ layout/runtime/canonical art đã duyệt; regression selected hero/roster/loading/closet/pause khi consumer bị ảnh hưởng | baseline accepted; delta planned |
| 20B | Trạng thái mất mạng & Ngoại tuyến | change/conditional | offline region pack/version/cached catalog/missing content | baseline accepted; delta planned |
| 20C | Trạng thái âm thanh lỗi / Mất asset | change/conditional | audio fallback giữ hints OFF; missing required asset blocks playable | baseline accepted; delta planned |
| 20D | Trạng thái phiên đăng nhập hết hạn | change/conditional | expired auth retains owned queue; không sync sang child khác | baseline accepted; delta planned |

## 2. Layout/state mới có điều kiện

| Key | Treatment | Entry/exit | States bắt buộc | Data/asset dependencies | Decision |
|---|---|---|---|---|
| 03H/tens/ones/grid | candidate new/change | region path → approved compiled task → 04/04B → same region path | loading, ready/input, submit/correct/incorrect, retry, finite feedback/hold, pause/resize/exit, offline asset failure | source/objective/range/validator + reviewed family/hero actions | D-04 needs-source; chưa approved ID/layout |
| 03I/ruler/unit measure | candidate new/change | region path → approved compiled task → 04/04B → same region path | loading, ready/input, submit/correct/incorrect, retry, finite feedback/hold, pause/resize/exit, offline asset failure | source/objective/range/validator + reviewed family/hero actions | D-04 needs-source; chưa approved ID/layout |
| 03J/read/set exact hour | candidate new/change | region path → approved compiled task → 04/04B → same region path | loading, ready/input, submit/correct/incorrect, retry, finite feedback/hold, pause/resize/exit, offline asset failure | source/objective/range/validator + reviewed family/hero actions | D-04 needs-source; chưa approved ID/layout |
| 03K/weekday/date tasks | candidate new/change | region path → approved compiled task → 04/04B → same region path | loading, ready/input, submit/correct/incorrect, retry, finite feedback/hold, pause/resize/exit, offline asset failure | source/objective/range/validator + reviewed family/hero actions | D-04 needs-source; chưa approved ID/layout |
| 03L/solid/spatial relation | candidate new/change | region path → approved compiled task → 04/04B → same region path | loading, ready/input, submit/correct/incorrect, retry, finite feedback/hold, pause/resize/exit, offline asset failure | source/objective/range/validator + reviewed family/hero actions | D-04 needs-source; chưa approved ID/layout |
| 03M/bus concept | proposal narrative; ưu tiên reuse | existing arithmetic journey nếu phù hợp | từng stop action/validated count/feedback | source và proof reuse không đáp ứng trước cấp new ID | D-05 proposed; không generation obligation |

## 3. State matrix trọng yếu

| View/component | Data và navigation | Input/feedback/recovery | Responsive/audio |
|---|---|---|---|
| 02/world-overview | six landmarks; locked/available/current/completed; no level nodes; region release+prerequisites | enter available region; locked không mở path; reveal one-shot theo child/event; pause/back/skip cleanup | landscape phone/tablet/desktop; selected hero; canonical close; reduced-motion; audio không block |
| 02/region-level-path | selected regionId, ordered placement records, explicit isBoss; route extends; saved focus/scroll | node touch → chosen hero hop → compiled scene; drag/pan không tap xuyên; return overview | safe area/hitboxes thực; pack demand loading/error/cache; không hardcap 10/12 UI |
| 04/region-complete | verified boss proof, first award vs already-awarded badge | finite celebration/hold rồi actions; no duplicate sync reward | hero/cosmetics và badge dynamic, không baked text |
| 04B/retry | snapshot đúng blueprint/version/question IDs và errors only | correct questions không hỏi lại; invalid/missing snapshot blocked; no-errors không retry giả | requirements setting, muted usable |
| 05/remediation | region/skill/context từ error history, không đổi đề published | scoped reward policy baseline, return đúng entry; inbox/exam song song | canonical mailbox và pose dùng lại |
| 07/journal | 6-region progress từ placements/completion; archive history preserved | switch region/page, empty/offline/history states | không 0–100 mastery bịa; 3 mức được giữ |
| 08/fast-track | ownership/family settings; policy audit trước D-02 | accessibility không completed/reward; regions unreleased vẫn blocked | parent-readable Việt, không thêm toggle không được duyệt |

## 4. Admin/Exam delta trong source Phase 2

Reuse curriculum, manual bank/builder, library/version, core placements và preview theo Phase 2 inventory/URL hiện có; IDs 15A–17B/16E là doc labels, phải map lại route cụ thể trước mockup. 9 authoring presets không là 9 runtime engines. Metadata source/skill/version/prerequisite và capability registry thay form số hạng tự do. Bank publish không auto core node. Preview sandbox/read-only và MFA/publish/source review không bỏ.

Giữ `05/exam-inbox`, `05A`/dedicated Exam Path và exam result/adapters đã code; không route campaign boss/region completion qua exam proof. Admin mobile responsive; game embedded preview theo gameplay landscape. New Admin ID chỉ nếu task không thể dùng existing page.

## 5. Viewport và generation requirements

- Phone landscape 16:9/20:9, tablet ngang, desktop: mockup layout change/new và region environment variants theo approved consumer; touch thay hover/drag.
- Portrait game dùng rotate hint hiện có; xoay về ngang giữ drag/answer/pause/feedback state. Không sinh lại portrait gameplay/path đã bị bỏ trong baseline.
- Close góc trên trái theo global formula, display76×76/hit≥80×88; còn controls≥64×88 và QA screen pixels.
- Chỉ generate approved change/new layouts; reuse baseline snapshots/sidecars cho unchanged. Không 64 UI ảnh, không tự mở 9 avatar khóa.

## 6. Delivery/evidence register (điền khi triển khai)

| Screen/view consumer | Reused/gap assets | Art review | Code/check evidence | URL/entry | Founder viewport/input/comment | Acceptance |
|---|---|---|---|---|---|---|
| 02/world-overview | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 02/region-level-path/number_forest | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 02/region-level-path/addition_village | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 02/region-level-path/subtraction_river | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 02/region-level-path/shape_city | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 02/region-level-path/measurement_mountain | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 02/region-level-path/time_castle | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 03–03G/approved extensions | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 03H–03L/retained candidates | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 04/region-complete | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 04B/region-retry | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 05/remediation | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| 07/six-region-journal | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |
| Admin/curriculum-placement-preview | asset-reuse-matrix, gaps planned | pending for delta | chưa triển khai Phase 3 | chưa có Phase 3 review URL | pending | planned, không accepted |

## 7. Gate 03.1

Curriculum 64 rows + objective coverage/source, final reuse/change/new decisions, prerequisite graph, exact flow và IDs phải Founder review. File inventory được tạo không đóng gate. Mỗi màn chỉ code sau asset review của nó; next screen sau Founder accept; toàn-phase coverage ở cuối.
