# Phase 2 — Admin Platform, School Ingestion & Exam Inbox

Đọc/tìm tiến độ mới nhất tại [Nhật ký dự án](../../CHANGELOG.md) trước khi bắt đầu task. File này chỉ định tuyến/đặc tả; không append log.
## Scope

**Performance 01/10/2026:** Founder đã duyệt triển khai [plan](performance-optimization-plan.md); runtime tối ưu đã có, typecheck/build Game+Web và headless regression PASS. [Báo cáo kết quả/checklist](../../CHANGELOG.md#log-0079) ghi số đo ảnh/cache/SQL, giới hạn đo và gói còn cần profiling. Chờ Founder manual QA, chưa deploy; không suy ra toàn Phase2 đã nghiệm thu từ build. Phase1 accepted vẫn được giữ.

- Admin-only Grade 1 bank/manual builder/curriculum; upload PDF/DOCX/ảnh → async OCR → source review → same-runtime Phaser preview → whole-document finalize/publish/approved-hidden/discard → purge mọi source copy do ứng dụng quản lý.
- Additive Postgres/versioned catalog cho mọi seed consumer; bank không tự sửa core path. Sáu canonical region IDs; chỉ Forest active. Năm vùng/54 core levels còn lại thuộc Phase 3.
- Read-only learner/family/history support cho tối đa ba cloud profiles/parent; guest vẫn local. Không sửa ví/tiến trình/nhân vật tùy tiện.
- Exam version/dispatch từng childId, inbox thư đề, dedicated Exam Path, first/retry/practice và thưởng chống trùng; giữ remediation/campaign/practice đã hoàn tất.
- Kho đồ DONE: giữ 4 item/giá/slot/ON-OFF/rig/variants và cosmetics API; exam rewards cập nhật cùng wallet có row lock, không ghi đè inventory/equippedItems. Chi tiết impact trong plan §3.5.

## Thứ tự gói

1. [2.1 — Screen/contract design & mockups](01-screen-mockups.md).
2. [2.2 — Resource/asset audit & fixtures](02-assets.md).
3. [2.3 — Backend/Admin](03-admin-cms.md): A migration/auth → B manual bank/catalog/preview → C ingestion → D learners/exam Admin.
4. [2.4 — Player inbox & Exam Path](04-exam-client.md).
5. [2.5 — Verification/Founder acceptance](05-verification.md).

Client views lặp asset gap → review → code/check/run → Founder QA; art view sau có thể còn planned. Web Admin dùng CSS/Tailwind/web icons; canvas giữ canonical Chibi. Không tự mở browser/Chrome/browser subagent. Inspect latest diff trước sửa shared runtime, bảo toàn source DONE và mọi thay đổi ngoài scope.

## Quyết định mới cần review 2.1

Tên schema/API và `ADM-18`/`ADM-19`/`05A`; worker Node + Postgres queue; broadcast snapshot, reward eligibility, no hard timer và abandoned-source TTL là các quyết định của plan 2.1 cần đối chiếu evidence triển khai. Giữ SGK unverified tới khi đối chiếu. Credentials/worker host chỉ chặn integration cần chúng, không chặn design/fixtures. Source hiện đã có resource matrix/fixtures, schema/seed, Admin pages/routes và Exam scenes; danh sách “chưa có routes/migrations/pages/exam scenes” ở handoff cũ đã lỗi thời. Audit performance không xác nhận worker integration, purge, reward hay toàn bộ QA chỉ từ sự tồn tại file/build PASS.

**Fix chuyển view 01/10/2026:** Theo phản hồi PROD, bổ sung Canvas frame handoff qua preload và map reveal không fade qua nền clear. Xem [evidence/giới hạn](../../CHANGELOG.md#log-0079). Giữ Phase1 acceptance; chỉ regression fix, Founder manual QA production pending.

Form tạo game cập nhật 03/10: picker tìm kiếm có cuộn; hiện 17 mẫu biên soạn trên 13 mechanic runtime, hai số lấy động từ `GAME_TEMPLATES` để luôn theo registry; mục tiêu bằng tên tùy chọn ở nháp và preview. Chi tiết và kiểm chứng ở [runtime report](../../CHANGELOG.md#log-0078).

**Theme 02/10/2026 mới:** Founder thay warm bằng slate/indigo + Inter + light/dark. Đã cài skill upstream/shadcn components và RHF/Zod; [report](../../CHANGELOG.md#log-0078). Manual visual QA pending, không đảo trạng thái nghiệm thu chức năng.

**Fix Edit → Preview 02/10:** Mutation nay chờ làm mới cache chi tiết game (cả inactive) trước khi điều hướng, tránh giữ activeVersionId cũ trong TTL 60s. Regression cache qua TanStack Query thật; Founder manual QA pending. Không đổi ENV/schema.

Kiểm chứng fix cache: `node scripts/check-admin-edit-cache.cjs` và Web typecheck PASS. `check-performance.cjs` còn lỗi fixture ExamLevelPathScene trước phần Admin cache; chưa xác nhận toàn bộ suite PASS.

**Xóa màn và thứ tự liên tiếp — 02/10/2026:** DELETE Admin gỡ placement, nối prerequisite, dồn `order_index` từ 1 và cập nhật số trạm trong cùng transaction; giữ blueprint/version/history IDs. Khóa thay đổi placement khi tạo/xóa để tránh trùng thứ tự. Kho game hiển thị ordinal liên tiếp theo từng vùng trên toàn danh sách trước filter/pagination, kể cả khoảng trống từ lần xóa cũ. Không cần ENV mới/migration; build/redeploy Web. `node scripts/check-game-placement-delete.cjs` và Web typecheck PASS; Founder manual QA pending.

**Đồng nhất số màn Admin/Game — 02/10/2026:** Hai API dùng chung `ORDERED_PLACEMENTS_CTE` để tính ordinal theo vùng, loại deleted trước khi đánh số và lọc published sau khi đánh số. Game đã xuất bản có cùng số với kho Admin; màn draft/hidden không xuất hiện trên bản đồ nên có thể có khoảng số dành cho chúng. Catalog Game fetch no-store. Không đổi ENV/schema; redeploy Web và Game, tải lại Game để nạp catalog. Kiểm tra `node scripts/check-game-placement-delete.cjs` gồm parity trên khoảng thứ tự cũ/hidden; Founder manual QA pending.

**CMS lớp/kỹ năng 02/10/2026:** Kho game thêm cột Lớp & Kỹ năng và filter lớp → kỹ năng (kết hợp vùng/trạng thái, server lọc trước phân trang). Trang chương trình chia lớp 1–5, form thêm kỹ năng chọn lớp; tạo/sửa game chọn lớp và mục tiêu tương ứng, link từ kỹ năng prefill đúng lớp/vùng. Metadata lớp lưu trên revision, dữ liệu cũ mặc định lớp 1; mapping nếu chọn phải đúng lớp/vùng, đổi lớp không có mục tiêu đưa về unmapped. SGK là tham chiếu tùy chọn, không chặn publish khi thiếu/chưa verified; xem [contract hiện hành](../phase-03-grade1-expansion/content-admin-integration.md#tham-chiếu-sgk-tùy-chọn). Game hiện chỉ tải lớp 1, không tự mở lớp/đảo mới. Không tự sinh kỹ năng/claim SGK cho lớp 2–5. Cần Founder chạy `pnpm db:migrate` với cấu hình DB hiện có trước deploy Web để thêm `game_blueprint_versions.grade_level` (1–5); migration idempotent, không ENV/key mới, giữ cấu hình local/Vercel hiện có. Chưa chạy DB thật. Web typecheck và tests grade/placement headless; manual QA pending. Bộ check-phase2-integration hiện dừng ở fixture MFA cũ (null.status), không claim toàn suite PASS.

**Luồng tạo/sửa game 02/10:** Lớp → Vùng đất → Kỹ năng. Tạo mới bắt đầu chưa chọn lớp/vùng; đổi lớp xóa vùng/kỹ năng. Lớp 1 giữ sáu vùng canonical; lớp 2–5 chỉ hiện vùng có curriculum node thuộc lớp đó, không tự gán sáu vùng lớp 1. Chưa cấu hình thì không lưu game vào vùng giả. Không ENV/schema mới trong sửa luồng này. Founder manual QA pending.

**Fix chọn lớp ở Kho game — 02/10/2026:** Khởi tạo state vùng trước khi lọc kỹ năng, sửa ReferenceError `region` khi curriculum đã tải và chọn lớp. `node scripts/check-game-bank-render.cjs` kiểm thực thi component với dữ liệu curriculum cho chưa chọn lớp/lớp 1/lớp 2 PASS. Không thay ENV/schema; reload dev hoặc redeploy Web.

**Vùng đất thuộc lớp — 02/10:** `game_region_catalogs.grade_level` xác định lớp của từng island, sáu vùng hiện có mặc định lớp 1. CMS lọc vùng theo lớp ở kho/tạo/sửa/chương trình; đổi lớp reset vùng/kỹ năng. API tạo game/thêm kỹ năng kiểm tra lớp của vùng. Lớp chưa cấu hình island hiện danh sách trống. Chạy `pnpm db:migrate` trước redeploy Web để thêm trường grade cho region; không ENV mới và chưa chạy DB thật.

**Kho game gọn hơn — 02/10:** Bỏ cột mức độ; sửa/chơi thử/ẩn-phát hành/xóa dùng nút icon với tooltip và aria-label. Badge trạng thái không xuống dòng. Giữ xác nhận xóa. Không ENV/schema mới; Web redeploy, Founder visual QA pending.

**Inbox tab art 02/10:** Thay emoji bằng `icon_exam_scroll`/`icon_practice_letter` tạo độc lập bằng built-in image_gen, PNG alpha + prompt trong shared props/quest. Tab 330px, tâm ±210, icon 62px, chữ động 27px. Không ENV/schema mới; redeploy Game. Founder visual QA pending.

**Exam Path art/interaction — 02/10/2026:** 05A dùng nền challenge valley `bg_exam_level_path` tạo mới độc lập bằng built-in image_gen (phase-02/backgrounds/exam-path-v1.png + prompt). Reuse canonical trạm tròn/khóa/sao/biển tên, avatar chosenAvatarId và Nene; path cuộn theo N exam items, culling nodes ngoài viewport, locked node bất hoạt, hover/hop trước openExamItem. Nền fit đồng tỷ lệ trong viewport, không kéo dãn theo chiều dài path. Giữ assignment/version/run/proof/reward flow. Icon tab inbox nhóm icon+chữ cách 12px, căn giữa theo chiều rộng thật. Không ENV/schema mới; redeploy Game; Founder manual QA pending.

Kiểm tra 05A: Game typecheck, `node scripts/check-quest-loop.cjs`, `node scripts/check-exam-path-art.cjs` PASS; regression 12 node/cold assets/3 avatar/culling/khóa. Nền mới đã xem trực tiếp; chưa tự mở browser, Founder visual QA và đề thi thật end-to-end pending.

**05A animation/result correction — 02/10:** Reuse chosen hero jump/land/closet-turn frames; idle thở/nhìn, squash 80ms, hop cung 42px (350–550ms), camera follow, land squash 75ms và sparkle; chờ đáp xong mới mở item. Quay lại từ completedItemIndex đi tới trạm tiếp theo, Nene cùng container/tọa độ; motion epoch chặn callback sau shutdown/resize. Khung hoàn thành title ở vùng trống, avatar giữa, 2/3 nút cùng hàng 230px với tọa độ cân giữa; giữ flow proof/reward/retry. Game typecheck và exam-path-art regression (motion/landing/3 heroes/2–3 buttons) PASS; Founder visual QA pending. Không ENV/schema mới.

**05A vị trí & chúc mừng — 02/10/2026:** Theo plan Founder đã duyệt, Bé/Nene giữ trạm vừa hoàn thành (hoặc vừa chọn khi thoát bài chưa xong); chỉ bấm trạm tiếp theo mới hop/land rồi vào bài. `standingIndex` tách khỏi next unlocked index, vị trí registry scoped parent/child/assignment/mode/run; fallback trạm đã hoàn thành gần nhất. Bảng gỗ fade/scale 300ms, chosen avatar và Nene nhún hai lần, 10 sparkle cùng glow dùng asset canonical; fanfare một lần/lượt và giọng chúc mừng sau 750ms. Overlay chặn map; resize không phát lại, action/shutdown hủy effects/voice; reduced motion chỉ fade. Không đổi proof/điểm/thưởng và không ENV mới. Game typecheck, check-exam-path-art và check-quest-loop PASS; Founder manual QA animation/sound còn pending.

**MG-04 — Kiểm kê giỏ quà /03P (02/10/2026):** đã có Tạo/Sửa/OCR review và preview Canvas cho2–3 loại, count/options/range/layout/seed; tự đánh dấu từng vật, chia trang trên điện thoại, trả lời từng ô, retry chỉ nhóm sai, replay seeded đổi count/asset/bố cục. Reuse5 sprites canonical, không generate mới. [Tạo game local](http://localhost:3000/games/new) → Kiểm kê giỏ quà → nhập thông số → Lưu nháp → Chơi thử; Chơi mới thử variant. Checks `node scripts/check-categories.cjs` và `node scripts/check-extreme-exam.cjs` (+--minimum) kiểm compiler/scene/SQL/bridge. Typecheck/build Game+Web và regressions chạy trong lượt này; Founder art/touch/audio/form/publish/assignment thật vẫn pending. MG-01–04 implemented-awaiting-Founder-QA, MG-05–07 planned.

Không thêm/sửa/xóa ENV/key, dependency hoặc migration: giữ key/cấu hìnhlocal và Vercel hiện hành, không cần lấy key mới. Khi phát hành, redeploy **Web+Game** cùng runtime `phase2-pinned-v4-categories`, worker OCR riêng cũng redeploy; acceptance cũ chơi thử/xác nhận lại. Không sửa score/lịch sử đã nộp. Guest-import/stale-offline và rig phụ kiện gameplay limits vẫn mở; Phase1 seed/Phase3 paused giữ nguyên. Chưa commit/push/deploy.

**MG-04 UI sửa theo Founder 02/10/2026:** bản hiện hành là **một rổ chứa toàn bộ vật, ba số chọn trực tiếp**. Hỏi táo rồi cà rốt/loại tiếp theo, giữ nguyên vật và vị trí. Đã bỏ bảng/ô gỗ cạnh/icon trên cùng/marker/paging/arm được mô tả trong handoff đầu. Tạo/Sửa/preview dùng scene03P và form luật mới; scoring/retry/replay/server giữ. Reuse wicker_basket canonical, không generation. Revision hiện `phase2-pinned-v5-category-basket` thayv4; phát hành cần redeploy Web+Game và worker riêng, acceptance cũ chơi thử lại. Không ENV/key/dependency/migration mới, giữ cấu hìnhlocal/Vercel và không cần lấy key mới. Founder visual/audio QA pending; chưa commit/push/deploy. `/games/new` chọn Kiểm kê giỏ quà → Chơi thử; reload preview cũ để nhận runtime mới.

**Review tiếp MG-04 (02/10/2026):** Founder yêu cầu giỏ nhỏ hơn và vật rải lung tung nhưng phải nằm trong giỏ. Basket cao420 thay620; seeded scatter trong ellipse lòng giỏ, góc±12°, giữ khoảng cách giữa các silhouette và không cắt qua miệng rổ. Toàn bộ vật vẫn hiện; vị trí không đổi khi chuyển câu. Reuse art, không ENV/key/dependency/migration mới. Runtime hiện `phase2-pinned-v6-category-scatter`; phát hành redeploy Web+Game/worker riêng đồng bộ, acceptance cũ chơi thử lại. Giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Manual visual/audio QA tiếp tục pending, chưa commit/push/deploy.

**MG-04 review03/10/2026 — tỷ lệ theo ảnh2:** Founder bác tỷ lệ giỏ420/fruit64; sửa sang giỏ190/fruit84 ở bài mẫu đúng mức DragDropScene, không scale nhỏ cả hai. Trộn vị trí có jitter/xoay, cho phép che nhẹ và nhô qua miệng rổ, sort theo y để vẽ sau–trước; vẫn thấy đủ và giữ vị trí qua câu. Bản này thay ràng buộc ellipse/no-overlap ở review trước. Current revision `phase2-pinned-v7-category-pile`, redeploy Web+Game/worker riêng khi phát hành và refresh preview. Không ENV/key/dependency/migration mới; giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Founder visual/audio QA pending; không commit/push/deploy.

**Tiếp tục MG-05 / 03Q (03/10/2026):** đã triển khai “Tìm hình quanh mình” (`count_life_shapes`) theo [plan §15](seven-new-mini-games-plan.md#15-tiếp-tục-mg-05--tìm-hình-quanh-mình--03q-03102026) và [contract 03Q](mockups/03Q-count-life-shapes.prompt.md). Tạo/Sửa/OCR manual review/preview dùng payload đã validate; Canvas hỏi đếm hình vuông/tròn/chữ nhật/tam giác trên một bảng chứa đồ vật và chọn số trực tiếp. 4 sprites độc lập có alpha/provenance, reuse shape/UI assets. Revision `phase2-pinned-v9-life-shapes`, không thêm ENV/key/dependency/migration; giữ local/Vercel, không cần key mới. MG-01–05 `implemented-awaiting-Founder-QA`; MG-06/07 vẫn planned. Chờ Founder xem preview, manual QA visual/audio/input/responsive/Admin/OCR/publish/assignment/phụ kiện; chưa deploy/commit/push. `/games/new` → Tìm hình quanh mình → Lưu nháp → Chơi thử.

**MG-05 chỉnh theo Founder:** bỏ icon hình mục tiêu phía trên; hiệu ứng đúng scale từng vật theo 1.5× scale gốc hiện hành và hoàn nguyên. Revision `phase2-pinned-v9-life-shapes`; cập nhật preview cần Founder manual QA, không thay đổi trạng thái nghiệm thu MG-01–05.

**Tiếp tục MG-06 / 03R (03/10/2026):** đã triển khai “Nối nhóm với số” (`match_groups`) theo plan §16 và [contract 03R](mockups/03R-match-groups.prompt.md). Nhóm đang hỏi được đánh dấu sẵn; bé có thể chạm thẻ số một lần để nối/trả lời. Chạm khay vẫn được hỗ trợ. Dây nối và phản hồi thành công/thử lại. Tạo/Sửa/OCR review/preview dùng cùng payload và luật xử lý số trùng; replay random theo miền. Reuse trái cây, dây/chốt và UI canonical; không tạo asset mới. Revision `phase2-pinned-v10-match-groups`; Game/Web typecheck PASS. Build/endpoint cần kiểm trong lượt; Founder manual QA hình ảnh, thao tác, âm thanh, responsive, CMS/OCR và publish pending. MG-01–07 implemented-awaiting-Founder-QA. Không thêm ENV/key/dependency/migration, không commit/push/deploy.

**03R visual correction 03/10/2026:** Founder yêu cầu số xếp thành một cột dọc xáo trộn ngang hàng với các khay, trái cây căn giữa và nằm gọn trong khay; dây nối cong, đậm màu đen/nâu và dày gần bằng chốt. Đã cập nhật scene và contract; vẫn cần Founder manual QA hình ảnh.

**03R follow-up visual correction 03/10/2026:** Founder chỉ ra avatar đang che trái dâu ở khay cuối và yêu cầu dịch khay sang trái. Đã dịch cụm khay 1% viewport, giữ lề an toàn; giảm/kéo avatar về góc trái để không che nội dung. Typecheck và manual QA cần xác nhận trên preview.

**03R layout/input correction 03/10/2026:** ảnh mới cho thấy khay vẫn nằm quá trái và cột số quá phải trong bảng. Đã chuyển khay phải, thẻ số trái; thêm chốt tròn báo hàng được chọn và thẻ số đang nối. Game typecheck PASS; Founder visual/touch QA pending.

**03R stable tray feedback 03/10/2026:** bỏ redraw toàn scene khi chọn hàng và bỏ scale khay ở phản hồi đúng; chỉ chấm tròn được pulse nên kích thước khay giữ nguyên trong thao tác.

**03R persistent-tray fix 03/10/2026:** nguyên nhân redraw còn lại là callback sau mỗi câu trong `LessonScene` xóa toàn bộ child rồi gọi `draw()`. Đã thêm hook chuyển câu và override 03R để giữ nguyên khay/thẻ, chỉ cập nhật prompt, chấm và trạng thái tương tác tại chỗ; resize viewport vẫn dựng lại theo kích thước mới. Game typecheck PASS; cần Founder xác nhận preview.

**03R one-tap answer 03/10/2026:** hàng trong câu hỏi active sẵn và giữ chấm tròn; chạm thẻ số một lần sẽ nối/trả lời, không còn chặn thao tác nếu chưa chạm khay trước. Game typecheck PASS; Founder manual UX QA pending.

**MG-06 build/preview verification:** final Game and Web typecheck/build PASS; `http://localhost:3000/games/new` and `http://localhost:5174/preview.html` return HTTP 200. Founder must reload and manually inspect the game preview; these HTTP/build checks do not replace visual, audio, touch or publishing QA.

**Tiếp tục MG-07 / 03S (03/10/2026):** đã triển khai “Nối tổng bằng hình” (`match_picture_sum`) theo plan §17 và [contract 03S](mockups/03S-picture-sums.prompt.md). Phaser scene giữ hàng/phương trình ổn định qua câu; hàng active hiện chốt và chạm thẻ tổng một lần để nối/trả lời. Schema/compiler/scoring/replay, Tạo/Sửa/OCR review/Canvas preview và server attempt/completion được tích hợp; OCR để manual review khi số/token không rõ. Reuse canonical fruit/shape/plus/result card/rope/actor assets, registry cập nhật consumer 03S. Runtime `phase2-pinned-v14-picture-sum-layout`; không ENV/key/dependency/migration mới. MG-01–07 `implemented-awaiting-Founder-QA`; Founder manual QA visual/touch/audio/responsive/Admin/OCR/publish pending. Không commit/push/deploy.

**Picker count correction (03/10/2026):** nhãn cũ ghi cứng 9 dù registry đã có thêm mẫu. `/games/new` hiện hiển thị động số template và số mechanic runtime duy nhất từ `GAME_TEMPLATES`; registry hiện chứa 17 template/13 mechanic. Khi thêm/bỏ template, hai số tự cập nhật. Web typecheck PASS; Founder visual QA pending.

**03S correction theo ảnh Founder (03/10/2026):** nguyên nhân là số nhiễu làm thẻ bên phải nhiều hơn hàng phép tính, khiến cột thẻ tràn xuống ngoài viewport. Đã bỏ distractors; sinh chính xác 1 thẻ tổng/hàng, xáo vị trí trong cột. `validatePictureSums` kiểm giới hạn tổng và khả năng ghép trước khi lưu/compile, trả lỗi tiếng Việt yêu cầu sửa phép tính hoặc miền tổng. Runtime revision `phase2-pinned-v14-picture-sum-layout`; Game/Web typecheck PASS; Founder manual visual/touch QA pending.

**03S visual correction theo ảnh Founder (03/10/2026):** dịch toàn bộ cột khay phép tính sang phải để không lấn khỏi mép trong bảng gỗ; cột số cũng dịch phải nhẹ. Điểm đầu/cuối dây nối dùng cùng vị trí mới. Runtime `phase2-pinned-v14-picture-sum-layout`; Game typecheck PASS; Founder cần refresh và kiểm tra thủ công trên preview.

**03S vị trí theo ảnh Founder tiếp (03/10/2026):** hạ hàng đầu xuống thêm và dịch cả khay phép tính lẫn cột kết quả sang phải trong lòng bảng; điểm dây được tính theo vị trí mới. Runtime `phase2-pinned-v14-picture-sum-layout`; Game typecheck PASS, Founder cần refresh preview và xác nhận bằng mắt.

**Gameplay follow-up từ ảnh Founder (03/10/2026):** 03N đặt vật đếm trong lòng rổ; 03R/03S đọc lại prompt khi chuyển nhóm/hàng. 03S seed `nf_016` có hai phép tính cùng tổng 5, trái với `validatePictureSums` yêu cầu tổng riêng biệt và gây thông báo “Hành trình chưa sẵn sàng.” Đã đổi hàng thứ hai thành `1 + 2 = 3`; chạy lại `pnpm db:seed:phase2` để upsert version seed vào database trước khi triển khai dữ liệu này. Game typecheck và Founder manual QA còn cần xác nhận.

**Founder correction — đáp án không trùng (03/10/2026):** ảnh cho thấy lỗi còn lại nằm ở randomizer 03S: mỗi hàng chọn hai số độc lập nên ba phép tính có thể cùng tổng 6. Practice 03S hiện lấy các tổng duy nhất không hoàn lại và validator/compiler từ chối phép tính có tổng trùng hoặc miền practice thiếu đủ tổng. Cùng quy tắc áp dụng cho mọi lựa chọn nhìn thấy dạng số: 03R không cho trùng số lượng giữa nhóm, 03N không cho trùng giá trị giữa thẻ/rổ và đáp án cực trị luôn duy nhất. Dữ liệu tương thích cũ có chính sách `reuse_value`/`any` được chuẩn hóa khi giá trị thực tế đã phân biệt; giá trị trùng bị chặn khi tạo/sửa/OCR/publish/compile. Admin/OCR không đưa policy cho phép trùng nữa. Runtime revision `phase2-pinned-v15-unique-answer-options`; Game/Web typecheck PASS, chưa chạy test/browser, Founder manual QA và đồng bộ catalog publish còn pending.

**Founder correction — nền xám chuyển cảnh (03/10/2026):** tắt clear buffer không chặn được camera tự tô nền. Handoff đã chuyển sang snapshot Canvas DOM tĩnh đặt trên vùng game trong lúc preload; resize/fullscreen cập nhật khung CSS, không copy/vẽ lại snapshot từng frame; gỡ sau frame đầu scene đích và restore input. Đây là cơ chế thay thế ghi chú giữ pixel buffer cũ. Game/Web typecheck PASS; Founder cần manual xác nhận map path → gameplay và các chuyển cảnh khác.


