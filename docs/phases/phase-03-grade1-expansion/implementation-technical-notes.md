> Bản chi tiết dành cho người triển khai, lưu nguyên văn trước khi viết lại bản duyệt bằng tiếng Việt. Đây vẫn là bản đề xuất, chưa được duyệt. Bản Founder đọc và góp ý: [implementation-plan.md](implementation-plan.md).

> Lưu bản cũ để đối chiếu. Góp ý Founder 02/10/2026 đã bỏ yêu cầu phủ toàn bộ SGK; mục tiêu và điều kiện hiện hành xem [kế hoạch tiếng Việt](implementation-plan.md#5-mục-tiêu-là-giúp-bé-thích-học-toán). Những điều kiện cũ về phủ toàn chương trình bên dưới không còn áp dụng.

# Phase 3 — Kế hoạch hoàn thiện Lớp 1 để Founder review

> Bản review 02/10/2026 — **draft, chưa duyệt triển khai**. Phạm vi: sáu vùng, 64 level gồm sáu boss; 10 seed Phase 1 giữ nguyên, thêm 54 level. Review plan không đồng nghĩa nghiệm thu curriculum, asset hay runtime. Không có thay đổi code, cấu hình, migration hoặc deployment trong lượt lập tài liệu này.

## 1. Kết luận về plan Antigravity

Plan có hướng tốt: mechanic dùng chung, môi trường riêng từng vùng, boss thân thiện, preview Admin và bảo toàn lịch sử. Tuy nhiên **chưa nên triển khai theo bản gốc**. Các khẳng định SGK chưa có nguồn; một số đề xuất bị viết thành quyết định; cách tương thích ngược và thứ tự làm việc chưa bảo vệ đúng dữ liệu/source hiện có.

Bản gốc được giữ đầy đủ tại [antigravity-source-plan.md](antigravity-source-plan.md). Bảng 54 ý tưởng và animation được giữ trong [curriculum-level-map.md](curriculum-level-map.md), gắn trạng thái đề xuất và ghi điều chỉnh riêng, không xóa ý tưởng âm thầm.

| Vấn đề trong bản gốc | Tác động | Điều chỉnh trong plan review |
|---|---|---|
| Khẳng định bài 7–42 và bao phủ 100% SGK nhưng không có tập/trang/edition | Có thể dạy sai hoặc bỏ sót mục tiêu | 64 dòng planning; từng nguồn chưa chứng minh ghi `needs-source`; thêm đối chiếu mục tiêu → level để phát hiện thiếu kiến thức |
| Ép `number_forest.completed = true` cho người chơi cũ | Bé chưa hoàn thành vẫn được mở khóa, báo cáo sai | Giữ tiến độ thật từng childId; chỉ boss/completion proof hợp lệ mới được mở prerequisite |
| Mọi field mới đều optional + fallback | Payload hỏng có thể bị hiểu thành bài cũ và chấm sai | Legacy adapter riêng; payload phiên bản mới có discriminator và field bắt buộc theo mechanic; reject cấu hình không hiểu |
| Mặc định sáu đảo phải mở nối tiếp | Thứ tự địa điểm chưa chắc là prerequisite sư phạm | Nội vùng tuần tự; cạnh giữa vùng cần mapping/Founder duyệt; không khóa Hình Khối sau toàn bộ cộng/trừ nếu sách không yêu cầu |
| `03M` và bật Unlock All Islands được coi là đã chốt | Tăng scope và tạo lối ghi thưởng không kiểm soát | `03M` chỉ concept, ưu tiên reuse 03A/03B/03E; Vượt cấp hiện có phải audit trước khi mở rộng liên vùng |
| “14 mini-game” và nâng cấp toàn bộ 8 game | ID màn, biến thể biên soạn và engine bị lẫn | 8 ID gameplay Phase 1; 03D practice-only; 03E adapter story; 03H–03L candidates; không ấn định số engine mới |
| Bó 10 que rồi đưa `10` vào cột chục | Sai giá trị hàng: một bó là 1 chục, biểu diễn số 10 | Cột chục hiện 1, đơn vị 0; tổng 10; validator kiểm representation ↔ value |
| Cân “kg”, Soroban, đếm mặt khối, 2.5D, bẫy đo lệch 0, 4 số hạng | Có thể vượt chương trình hoặc làm tăng độ khó không cần thiết | Tách khỏi core đến khi nguồn chứng minh; dùng 2D sprites, tween/pose được duyệt; không thêm engine 3D |
| Tự nêu “12 màn + Boss” trong lịch | Có thể thành 70 level | Boss là dòng 12/10 của vùng, tổng đúng 64 |
| Gantt ngày cố định và bắt đầu bằng code unlock | Bỏ design gates, chưa đo asset/source/QA effort | Lịch theo dependency/gate; ước lượng sau khi scope/asset gaps được duyệt |
| “100% zero regression” chỉ dựa chạy lại 10 màn | Không chứng minh sync/history/profile/Admin an toàn | Regression fixtures + integration môi trường thật + Founder QA; báo rõ phần chưa kiểm chứng |

## 2. Baseline phải giữ nguyên

Phase 1 DONE theo Founder 01/10/2026; không mở lại nghiệm thu cũ. Phase 2 đã có Admin/API, pinned content runtime, MFA/publish gates, preview và exam source, nhưng migration/dịch vụ thật/Founder QA còn pending theo [README Phase 2](../phase-02-admin-platform/README.md). Không coi Phase 2 là chưa bắt đầu, cũng không coi đã production-ready.

- Phaser **4.2.1 pinned**, game Canvas 2D; art Chibi Storybook `#5C3D2E`; reuse canonical file/ID, không crop mockup.
- Tối đa **3 hồ sơ** độc lập theo childId; **3 avatar MVP** được chọn; 9 avatar còn lại khóa. Phase 3 không tự mở thêm nhân vật. Khi có quyết định mở thêm, đủ pose/rig/cosmetics mọi consumer là gate riêng.
- `chosenAvatarId` xuyên map/gameplay/result/journal/closet; không hardcode Bé Bo, không thay texture của một avatar rồi đổi tên.
- `autoHints` mặc định OFF; `showLevelRequirements` ON và độc lập. Timer 3s chỉ hoạt động khi hints bật. Mute không tự bật hint. Browser/Web Speech là audio default theo Founder 02/10; AUDIO-001 vẫn OPEN, không tự đổi sang Google/Edge/VieNeu.
- Điện thoại chơi **ngang** theo inventory/source hiện hành. Dọc hiển thị hướng dẫn xoay; xoay lại giữ trạng thái. Không yêu cầu sinh lại gameplay portrait chưa được duyệt. Admin vẫn responsive web.
- Node mở → avatar hop → gameplay trực tiếp. Path không có nút Chơi/Chơi mới. Requirements ở trong gameplay.
- Retry chỉ câu sai, giữ đúng đề/version/seed. Chơi lại sau hoàn thành sinh practice deterministic, không cộng sao/sồi/unlock/quest campaign; history tách rõ context. Giữ reward/remediation đã duyệt, không áp “không thưởng” lên mọi retry.
- Giữ ví/tủ đồ/4 item/rig và exam inbox/path; preview không ghi dữ liệu của bé; campaign/practice/exam không dùng chung completion proof.
- Close dùng `safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)))`, `safeY = 110`, display 76×76; hit area ít nhất 80×88 để thỏa cả close tối thiểu 80×80 và gameplay 64×88. Safe-area/layout phải kiểm trên thiết bị thật.
- Navigation đợi finite feedback callback + result hold; reduced-motion vẫn giữ result hold; pause/resize/shutdown không kẹt, không timeout ngắn cắt phản hồi.

## 3. Source audit: phần phải mở rộng thật

| Source kiểm tra 02/10 | Hiện trạng | Hạng mục Phase 3 |
|---|---|---|
| `apps/game/src/models/regionPath.ts` | FOREST_CATALOG lấy seed; nf_009 → 03E; path layout kéo dài theo data | Region catalog/placement resolver; giữ nf_009 và 03D practice behavior |
| `apps/game/src/scenes/WorldMapScene.ts` | Hai view đã có; isActive Forest cố định; path background/selected request còn Forest-specific | Data-bound availability/regionId/art packs; save scroll/focus theo childId + regionId |
| `packages/shared-types/src/index.ts` | Prebuilt blueprint worldId literal Forest | Giữ legacy type; thêm contract phiên bản mới sau schema design, không cast ép payload |
| `packages/shared-types/src/content-runtime.ts` | Compiler có phạm vi 0–10, +/− hai số, sequence +1; return worldId Forest | Versioned validators và context mới cho phạm vi được SGK duyệt; shared Admin/client/server semantics |
| `apps/web/src/app/api/learning/catalog/route.ts` | API đã có; trả order/isBoss/prerequisiteId/version; join active version; Forest seed fallback | Không tạo API catalog thứ hai; audit placement identity/version pinning, empty/error/fallback/hidden semantics |
| `apps/web/src/lib/admin-form-schemas.ts` | Đã có curriculum form | Mở metadata source/skill/placement + supported schema controls; không form 4 số hạng tự do |
| Shared/Phase 1 manifests | Đã có actor/UI/tokens và sáu landmark identities | [Asset reuse matrix](asset-reuse-matrix.md); generate chỉ gap của consumer hiện tại |

Đây là bằng chứng đọc source, không chứng minh behavior trên production. Kiểm lại source trước lúc triển khai vì Phase 2 đang thay đổi.

## 4. SGK và coverage: làm đủ thật, không chỉ đủ số màn

Nguồn duy nhất là Toán 1 Kết nối tri thức được áp dụng cho năm học 2026–2027. [Thông báo NXB 29/04/2026](https://www.nxbgd.vn/bai-viet/nha-xuat-ban-giao-duc-viet-nam-thong-bao-ve-viec-su-dung-sach-giao-khoa-nam-hoc-2026-2027) cho phép tiếp tục dùng sách in trước 2026, trừ danh mục chỉnh sửa nêu trong thông báo. **Không mặc định một bản in cũ là vô hiệu hoặc phải có sách in mới 2026.** Phải xác nhận đúng tên sách/tác giả/tập/edition và tình trạng áp dụng, đọc mục lục và bài/trang thật. [Quyết định 3588](https://xaydungchinhsach.chinhphu.vn/quyet-dinh-so-3588-qd-bgddt-ve-bo-sach-giao-khoa-giao-duc-pho-thong-su-dung-thong-nhat-toan-quoc-119251227145448874.htm) xác định bộ sách, không xác nhận các số bài trong plan.

Quy trình 03.1: lưu source record → trích danh sách mục tiêu → gắn một hoặc nhiều objective vào từng level/subquestion → kiểm prerequisites → curriculum reviewer/Founder duyệt. Phải có ma trận **mọi objective của sách → level/question** và chiều ngược **mọi câu hỏi → source**. “Có 64 dòng” chưa chứng minh phủ toàn chương trình.

Nếu thiếu mục tiêu: trước tiên phân bổ lại 54 draft và subquestions; giữ 10 seed đã duyệt. Nếu cần thay seed hoặc đổi 64/định mức vùng, đưa proposal riêng để Founder duyệt; không tự đổi scope. Mọi claim chưa có trang nguồn vẫn `needs-source`, kể cả 10 seed legacy; trạng thái này không phủ nhận nghiệm thu Phase 1.

## 5. Catalog 64 level và tiến độ

| Region ID hiện có | Vùng | Số level | Boss trong số đếm |
|---|---|---:|---:|
| number_forest | Rừng Số Học | 10 | nf_010 |
| addition_village | Làng Phép Cộng | 12 | Dòng 12 |
| subtraction_river | Dòng Sông Phép Trừ | 12 | Dòng 12 |
| shape_city | Thành Phố Hình Khối | 10 | Dòng 10 |
| measurement_mountain | Đỉnh Núi Đo Lường | 10 | Dòng 10 |
| time_castle | Lâu Đài Thời Gian | 10 | Dòng 10 |

[Curriculum map](curriculum-level-map.md) giữ 10 ID seed; 54 ID còn lại là **planning key**, chưa là DB ID. Registry implementation phải nối planning key → placementId → blueprintId/version; không dùng order hoặc array index làm định danh lịch sử.

Region availability = content đã release + capability mechanic/assets + prerequisite theo progress thật. Level availability thêm prerequisites nội vùng. Không mở vùng khi mới có landmark hoặc đã publish một draft bank item. Boss metadata explicit; không suy boss từ index trong renderer. Boss không yêu cầu tốc độ và không thay 3 mức đánh giá bằng hạng thắng/thua.

**Đề xuất cần duyệt:** prerequisite graph giữa vùng, thay cho giả định dây chuyền sáu đảo. Tên vùng là bối cảnh; bó chục/số đến 100 đặt ở Làng Phép Cộng chỉ là proposal allocation, không làm sai lesson order. Nếu một bài cộng cần place value, đặt cạnh prerequisite cụ thể, không chỉ “đã xong đảo trước”.

Vượt cấp ở `08` đã có: audit scope, ownership và server semantics trước mở rộng. Fast-track có thể làm node accessible theo policy đã duyệt, **không** đặt completed, không cấp thưởng/huy hiệu giả, không mở content chưa phát hành. “Unlock All Islands” liên vùng là D-02 cần review, không tự thêm toggle mới.

## 6. Screen và mechanic

Chi tiết tại [screen-inventory.md](screen-inventory.md) và [mechanic-contracts.md](mechanic-contracts.md). `02/world-overview` chỉ sáu vùng; chọn vùng mới vào `02/region-level-path`. Một path engine với art/data từng vùng và node từ records; không 64 scene.

Tám ID Phase 1 không tương đương tám Admin engine. 03D practice-only; nf_009 story → 03E; compiler Phase 2 phải được mở đúng contract, không đổi tên mechanic để lọt validator. 03H–03L còn candidates đến khi learning tasks chứng minh cần. Xe buýt có thể là narrative skin cho existing step-based arithmetic; chỉ cấp `03M` khi reuse không đáp ứng thao tác thật và Founder duyệt ID/flow/prompt/assets mới.

Minimum core: thao tác rõ một tay, tap-select/tap-place thay drag; số/toán đúng trước animation. Không nâng cấp toàn bộ mechanic chỉ để thêm hiệu ứng. `03I` đo trong đơn vị của bài, không suy cm vật lý từ pixel màn hình. `03J` giờ đúng, không tự dạy phút. `03K` thứ/ngày Việt có biểu diễn runtime được duyệt, không bake text vào background. `03L` 2D silhouette/position chuẩn, không engine 3D hay physics tháp ngoài core.

## 7. UX, animation và asset delivery

Kế thừa [02-client-ui-animation.md](02-client-ui-animation.md); tách trigger/input, state, finite completion, pose/frame/tween, duration, cleanup, reduced-motion và canonical assetId. Các idle hand/flash/voice không được bật khi autoHints OFF. Cân khởi đầu trung tính; đúng mới nghiêng. Không highlight đáp án đúng/số đo endpoint hoặc hiện subtotal trước submit nếu đó là điều cần bé tìm.

Unlock mặc định dùng reveal ngắn theo contract 350–550ms. Ý tưởng cinematic 3.5s được giữ là D-03, chỉ làm khi duyệt storyboard; có skip/reduced-motion, queue bounded khi nhiều vùng mở, input/back/pause cleanup, persistent “seen” theo childId + event. Progress commit không phụ thuộc animation; reload/skip không cấp thưởng lại. Canvas 2D dùng approved grayscale/color layers/derivatives với crossfade, không giả định tween desaturation/shader không có.

Kiểm kê consumers cả phase rồi **chỉ sinh asset gap của màn hiện tại**. Reuse sáu landmark, UI/khung/close/pause/requirements/digits/math signs, ba actor/rig, Nene, reward, prop và nền cùng context. Mỗi vùng mới có environment identity, không một nền cho mỗi level. Quy trình screen: spec → asset gap → AI generation độc lập → review manifest/alpha/anchor → code → checks/dev server → Founder manual QA → sửa → accept. Mockup không phải sprite source.

## 8. Schema, Admin và bảo toàn dữ liệu

[content-admin-integration.md](content-admin-integration.md) là hợp đồng thiết kế chi tiết. Bản mới giữ API/Auth/DB/CMS Phase 2, versioned content và placement. Không tạo backend hay CMS mới. Không publish mechanic chưa hỗ trợ; renderer/validator version không hiểu phải blocked, không chạy fallback legacy.

Giữ progress/attempt history/wallet/equipped/child slot và offline queue thực tế; migration additive, thử fixtures snapshot trước/sau. In-flight attempt pin blueprint/version/question IDs và practice seed; active version mới không đổi đề khi resume/retry. Hide/delete không xóa reward/history và không để prerequisite graph mắc kẹt; core placement removal cần replace/archive policy được review. Duplicate sync, hai thiết bị, mất phản hồi request và replay không được cấp lại completion/badge reward.

Admin builder chỉ lộ cấu hình được registry hỗ trợ; ranges/operators/options đúng nguồn và version validator. Preview cùng runtime/client data, sandbox không ghi profile/wallet; source review và preview acceptance/publish gates của Phase 2 vẫn bắt buộc. Bank publish **không tự gắn vào core path**; core placement/version được duyệt riêng.

## 9. Work packages và thứ tự triển khai

| Gate | Việc làm | Đầu ra | Điều kiện qua |
|---|---|---|---|
| 03.1 | Xác minh sách, 64-row map, objective coverage, prerequisite, source audit, screen delta | Curriculum map + source records + approved inventory/ID/decisions | Không source giả; giải quyết D-01/02/04; curriculum/Founder duyệt |
| 03.2 | Chốt thao tác/payload/states/animation/mobile landscape/audio | 02 contract + mechanic/contracts + schema plan | Mechanics/capability và flow khớp 03.1 |
| 03.3 | Mockup change/new, region contexts và trạng thái cần review | Prompt/sidecar + mockup manifest + Founder review | Không 64 ảnh; không phát sinh identity mới từ mockup |
| 03.4/05/06 | Lặp asset → review → code/run/Founder QA từng view | Per-screen assets/runtime/evidence | Màn hiện tại accepted trước màn tiếp theo; assets màn sau có thể planned |
| Final | Audit coverage, regression/integration, manual QA, release rehearsal | verification-and-release + 64 content/publish proof | Không gán hoàn tất từ build; Founder nghiệm thu |

Thứ tự sau design approval: data/schema/validator foundation không đổi scene → `02/world-overview` availability → path resolver/region variation đầu tiên → mechanic cần cho vùng đó → nội dung/boss của vùng → 04/04B/05/07 region-aware → Admin preview/placement/publish cùng capability → QA trọn vùng → vùng kế tiếp theo prerequisites. Shared foundation phải chứng minh giữ Forest trước khi mở vùng mới. Mỗi view thay đổi vẫn qua art gate và QA; không tạo screen placeholder để coi playable.

Không hứa lịch ngày 03–27/10 từ bảng chưa có asset gaps. Sau 03.1/03.3 ghi effort riêng cho data, UI, actor poses, environment, backend, integration, QA và rework; Founder quyết lịch. Công việc docs độc lập có thể tiến hành khi SGK/integration chưa đủ; code/art generation theo gates tương ứng.

## 10. Nghiệm thu và release

Theo [verification-and-release.md](verification-and-release.md): checks deterministic/non-browser → integration được cấu hình bởi Founder → manual touch/audio/art/game feel → release rehearsal. Bộ check Phase 1/Phase 2 hiện có là baseline, không tự viết lại để khớp implementation mới. Không tự Chrome/browser test.

DoD: 64 approved placements, đủ sáu boss; mọi objective đã map vào source và câu hỏi; sáu vùng chơi được theo prerequisite; selected avatar/cosmetics/slots/wallet giữ nguyên; retry/practice/exam/campaign riêng; Admin preview/publish/hide/version đúng; offline/idempotence/history hoạt động; assets provenance và motion states đủ; phone landscape/tablet/desktop và rotate continuity được Founder xem. Không thiếu source, placeholder hay QA pending mới ghi Phase 3 DONE.

Rollback: ngừng release pack/placements mới theo server catalog policy được duyệt, giữ history/attempt snapshots và ví; không khóa progress đã ghi, không xóa bảng hay reset client save. Runtime rollback phải còn đọc schema mới hoặc chặn resume với bảo toàn dữ liệu, không cast/fallback. Không deploy hay git mutation khi Founder chưa yêu cầu.

## 11. Quyết định cần Founder review

| ID | Quyết định | Khuyến nghị | Trạng thái |
|---|---|---|---|
| D-01 | Prerequisite giữa vùng và placement của số đến 100 | Graph theo objective thật; không mặc định dây chuyền sáu đảo | proposed |
| D-02 | Mở rộng Vượt cấp thành mở mọi vùng | Audit toggle hiện có; accessible không đồng nghĩa completed/reward | proposed |
| D-03 | Cinematic unlock 3.5s | Core reveal ngắn; cinematic optional sau QA/skip/motion budget | proposed |
| D-04 | Chốt candidates 03H–03L | Dựa source và thao tác; reuse/change/new từng candidate | needs-source |
| D-05 | Xe buýt 03M | Narrative variant trước; chưa thêm scene ID | proposed, không chặn core |
| D-06 | Cân kg/Soroban/2.5D/4 số hạng/đo lệch 0/đếm cách quãng | Hoãn khỏi core nếu không có bài nguồn và review độ tuổi | proposed, không chặn core |
| D-07 | 9 avatar khóa | Giữ khóa và 3 model MVP; mở thêm là gate riêng | giữ baseline |
| D-08 | Công cụ review | Inline comment theo mục/dòng trong Codex; native Antigravity artifact cần IDE/tool tương ứng | capability limitation |

Đang review, chưa có quyết định nào ở bảng này được suy thành đã duyệt. Founder có thể duyệt kế hoạch làm 03.1 trong khi SGK rows vẫn pending; điều đó không mở gate mockup/assets/code.

## 12. Tài liệu thực thi và cập nhật theo comment

- [README phase](README.md): gate/handoff và thứ tự đọc.
- [Curriculum 64-row](curriculum-level-map.md): seed truth, 54 concepts, nguồn và câu hỏi proposal.
- [Screen inventory](screen-inventory.md): reuse/change/new và review trạng thái.
- [Mechanic contracts](mechanic-contracts.md): input/math/schema/feedback/remediation.
- [Content/Admin integration](content-admin-integration.md): placement/version/ownership/progress.
- [Asset reuse matrix](asset-reuse-matrix.md): canonical inventory và gaps.
- [Verification/release](verification-and-release.md): cases/evidence/gates.
- Packages 01–06 giữ prompt/style chuyên môn hiện có; bổ sung liên kết và sửa đúng mâu thuẫn Phase 3, không viết lại/thu gọn nội dung đã có.

Comment phải trỏ file + heading hoặc dòng + đoạn trích. Chỉ cập nhật đoạn được góp ý và các contract phụ thuộc thật; giữ 54 kịch bản, bảng và phần không liên quan. Ghi điều chỉnh và trạng thái quyết định, không ghi approval giả. Nội dung review được gửi lại chat bằng nút “Gửi góp ý”; lưu comment local/widget không tự bắt đầu một lượt sửa docs.
