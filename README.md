> **Sông native seamless —05/10/2026:** Founder cho phép script nối mép runtime AI. Tile v5 riêng giữ93,84% pixel v4/source hash, sửa128px mép phải; `pnpm check:region-map-art` PASS mean0/max0. Admin preview/form draft mới chọn v5; saved revision không tự thay, manual Canvas/mobile/gallery pending. Sông vẫn chưa released/publish/15game. Không ENV/key mới. [Handoff](docs/phases/phase-03-grade1-expansion/README.md), [script](scripts/repair-river-tile-seam.py).

> **Sông preview manual QA —05/10/2026:** Admin map có mô phỏng đầu/giữa/hoàn thành tuyến, khung FIT desktop/tablet/mobile và nút tới mép nối; không ghi tiến độ/reward và không tự tạo trạm. Candidate runtime v4 đã thêm, native seam vẫn fail6.1129/max217; chưa publish/mở Sông. Đang chờ Founder cho phép script nối mép kỹ thuật trên runtime tile AI; chưa chỉnh pixel bằng script. Không ENV/key mới. [Handoff](docs/phases/phase-03-grade1-expansion/README.md).

> **Sông map publication —05/10/2026:** Admin có publish UI/API với manual QA, immutable map pointer, draft/published/catalog conflict guard và kiểm native seam/runtime/15 trạm/compiler/boss/prerequisite/deck. `pnpm check:region-map-publication` kiểm transaction mocked. Chưa publish DB thật: cả ba tile candidate native seam fail, runtime đảo chưa released;15 game chưa triển khai. Game/Web typecheck, authoring/snapshot/gallery checks PASS; Canvas/mobile/gallery thật pending. Không ENV/key mới. [Handoff hiện hành](docs/phases/phase-03-grade1-expansion/README.md).

> **Sông API/cache —05/10/2026:** đã thêm read-only `/api/learning/region-map`, published Admin map+placement snapshot nhất quán, và client cache service30s/dedupe/timeout8s/scene guard. `pnpm check:region-map-snapshot` kiểm provenance/expiry/empty replacement/rollback. Sông vẫn chưa released; chưa nối gameplay world-map, chưa publish map hoặc tạo15game. Không ENV/key/migration mới. [Handoff](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md#snapshot-apicache-chuẩn-bị-rollout--05102026).

> **Sông Phép Trừ —05/10/2026:** Founder duyệt concept V3 sông lớn/cầu ngang. Đã thêm Admin Phaser map preview tại `/curriculum/maps/subtraction_river` và entry Game `/map-preview.html`, node/foot-anchor dùng chung với map client, placements Admin thật, pool3 panels/culling/finite retry. Tile runtime độc lập còn **native seam failed**, chưa publish/mở đảo/client consumer. `pnpm check:region-map-art` kiểm PNG chỉ đọc và hiện báo fail đúng gate. [Trạng thái triển khai](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md). Không ENV/key mới; gallery revision invalidated, actual batch/capture/manual Canvas QA pending.

## Sông Phép Trừ — gói đầu Admin map,05/10/2026

Đã bắt đầu plan: Admin có màn **Biên soạn bản đồ Sông** ở `/curriculum/maps/subtraction_river`, API `/api/admin/region-maps/subtraction_river` GET/POST và contract shared cho draft layout/background assetId. Mỗi lần lưu draft tạo immutable revision mới, chặn xung đột phiên sửa; đọc placements live, không sửa nội dung15 game Cộng hoặc phát hành Sông. Chưa có Canvas preview/publish/client map consumer trong gói đầu.

Hai bảng additive `game_region_map_versions`/`game_region_map_heads` có trong schema migration; lần lưu draft đầu qua API Admin provision riêng hai bảng trong transaction, không seed/change games. Không chạy migration/POST live trong lượt này vì shell không có phiên Admin. Founder đăng nhập Admin rồi mở Chương trình & kỹ năng → Sông → Biên soạn bản đồ Sông. Không ENV/key/service mới; local reload Web, Vercel build/deploy Web cùng source theo quy trình sẵn có, giữ key hiện tại. `pnpm check:region-map-authoring`, Web typecheck và `pnpm check:template-gallery` PASS; Canvas/mobile/DB draft thật/gallery còn pending. [Handoff](docs/phases/phase-03-grade1-expansion/README.md), [mockup map để review](docs/phases/phase-03-grade1-expansion/mockups/p3-sr-path-v1.png).

## Tối ưu client mobile — Founder duyệt, 05/10/2026

Runtime hiện hành **`phase3-v24-client-performance`**, giữ gameplay đã nghiệm thu. Màn thưởng pool sồi/tia sáng, counter tại chỗ, sửa scale24–36px, resize chốt tổng thay vì replay, watchdog active-time6giây; handoff phục hồi input40giây. Budget96MiB xử lý cả image Phase3/shared không còn consumer, pin preload cache-hit/live/paused/loading/global animation. Không hạ backing render hoặc đổi art trước số đo. [Báo cáo triển khai](docs/reports/client-performance-implementation-2026-10-05.md).

Script mới `pnpm check:client-performance`; Game/Web typecheck, performance, addition, sorting, celebration/gallery đã kiểm. iPhone12 Canvas/FPS và49ảnh gallery mới còn Founder manual QA. Giữ15published game Cộng tại API hiện hành, không đổi payload/revision/placement;12trạm là baseline đã bàn giao. Không ENV/key/service/dependency/migration mới; không cần lấy hoặc gán key mới ở local/Vercel. Local reload Web/Game/preview; Vercel Founder phát hành đồng bộ hai project cùng source theo quy trình hiện có. Chưa commit/push/deploy hay browser tự test.

## Plan Sông Phép Trừ — Founder review05/10/2026

[Plan chi tiết tiếng Việt](docs/phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md) đã được Founder chốt15 trạm (14 thường+boss10 câu), miền số trong10→đến20, ba mini game mới+ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật dù bé chưa qua màn. Các loại/mode có trong Admin để Founder manual check theo AGENTS§20. Làng Cộng hiện15 published placement theo API local Admin (boss av_019 order15); các mô tả12/19 phía dưới là handoff lịch sử. Yêu cầu Admin tạo/publish map và nội dung trước client, snapshot Admin hiện nhanh rồi API fresh thay dữ liệu tạm. Chỉ tài liệu review; chưa triển khai tính năng/schema/ENV/script mới. [Art/audio](docs/phases/phase-03-grade1-expansion/subtraction-river-art-and-audio.md), [Admin/runtime/API](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md). Cả năm mục review đã chốt; mockup/asset và Founder manual QA còn pending, chưa code/publish Sông; giữ work package hiệu năng iPhone12.

## 03D — ăn mừng và dãy liên tiếp, Founder 05/10/2026

Mỗi lượt xếp hết trứng: đúng avatar `chosenAvatarId` đổi sang pose celebrate, Nene sang wave; cả hai nhảy hai nhịp trước khi gate cho chuyển lượt/kết quả hoặc hoàn thành preview. Animation được quản lý bởi `FeedbackSequence`; resize không hủy gate, reduced motion giữ pose vui và không nhảy, đổi reduced motion giữa feedback không treo completion. Reuse canonical actor assets hiện có.

Admin Tạo/Sửa/OCR dùng số nhỏ nhất (0–99), số lượng2–6 và hướng tăng/giảm; dãy tự sinh liên tiếp từng đơn vị. Ví dụ số nhỏ nhất2,5trứng: `2,3,4,5,6` hoặc `6,5,4,3,2`. Server compiler cũng chặn gap/trùng/sai miền; chỉnh metadata không lách validator. Dãy cũ bị nhảy số phải sửa số nhỏ nhất/số lượng rồi lưu, form báo rõ. Lượt chơi mới v2 chọn ngẫu nhiên điểm bắt đầu trong miền bài, giữ số lượng/hướng và tạo dãy liên tiếp; descriptor v1 lịch sử không đổi generator. Không sửa bài đã lưu/DB tự động.

Runtime `phase3-v23-consecutive-sorting` kế thừa sửa multi-stone v22. Local: Web/Game cùng source, reload Admin và mở lại preview; Vercel: Founder phát hành đồng bộ hai project theo quy trình có sẵn. Không ENV/key/service/dependency/migration mới, không cần lấy hoặc gán thêm key; giữ cấu hình local/Vercel. Đã cập nhật `.env.example` bằng comment, không đọc ENV. Kiểm `node scripts/check-sorting.cjs` bao phủ9.216 replay, validator/server boundary, actual Admin range controls, ba avatar, Nene, gate/resize/reduced motion; Game/Web typecheck và `pnpm check:template-gallery`. Canvas/audio/touch và WebP thực tế pending Founder QA; chưa browser, commit/push/deploy.

Ảnh `sorting` cần tạo lại sau đổi visual/runtime; fingerprint toàn Game invalidate gallery revision chung. Giữ batch/resume/repair/retention hiện hành. Founder dùng Thử lại ảnh cho mẫu này hoặc Tạo lại toàn bộ ảnh; chưa capture/upload ảnh mới do chưa có quyền browser, không claim đã duyệt ảnh/R2.

## Sửa game Sắp xếp số — 05/10/2026

03D lấy `levelId` từ blueprint đã resolve (bao gồm Admin preview), gửi đủ `sequence:<index>` theo đúng ID của game; bỏ bản ghi hoàn thành giả cho ô đầu và chặn đặt lại tổ đã đầy. Lỗi `Incomplete or invalid response` trước đây do preview không truyền levelId, model giữ `nf_008` và gửi ID sai. Giữ đáp án lần đầu khi chấm; xếp sai rồi sửa vẫn được hoàn thành tương tác và được đánh giá theo lần đầu.

Đã bỏ số thứ tự dưới tổ chim, giữ số trên trứng. Tạo/Sửa và OCR review dùng chung cấu hình **Thứ tự bé cần xếp**: Từ bé đến lớn / Từ lớn đến bé; descending dùng `sortVersion:2`, bài legacy giữ ascending. Replay giữ hướng đã chọn. Reuse toàn bộ asset canonical hiện có.

Runtime hiện hành `phase3-v21-sorting-response`; local chạy Web và Game cùng source, reload Admin/khởi động lại chơi thử sau cập nhật. Khi Founder phát hành Vercel, build/deploy cả Web và Game từ cùng source bằng quy trình hiện có. Không thêm ENV/key/service/dependency/migration; không cần lấy hoặc gán key mới ở local/Vercel. PASS: `node scripts/check-sorting.cjs`, Game/Web typecheck, `pnpm check:template-gallery`. `pnpm check:teacher-forms` đã render49 form rồi FAIL assertion A06 ở dòng28 (actual7/expected9), ngoài phạm vi sorting; không sửa test A06 ở lượt này. Canvas/touch/audio và ảnh WebP thực tế chưa kiểm; Founder manual QA pending.

Scene/runtime đổi làm fingerprint gallery hiện hành đổi; giữ batch/resume/retention và ảnh cũ trong storage theo contract. Chưa capture/upload ảnh thật vì chưa có quyền browser; mẫu ảnh `sorting` cần tạo lại bằng **Thử lại ảnh**, hoặc **Tạo lại toàn bộ ảnh** cho toàn revision. Mở modal không tự capture.

> **Runtime 02/10/2026:** Quyền Admin được xác thực trực tiếp qua Google OAuth + `ADMIN_EMAILS` (đã bãi bỏ hoàn toàn cơ chế mã OTP/MFA nội bộ theo chỉ đạo Founder để loại bỏ ma sát). Sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai. [Source/evidence/hạn chế](docs/phases/phase-02-admin-platform/runtime-integration-report.md). Migration, cấu hình dịch vụ và Founder QA còn pending. Browser audio mặc định; AUDIO-001 vẫn OPEN.

## Gallery — thử lại từng card, 05/10/2026

Kiểm lại lần ba: khôi phục handler/spinner picker đã quay về source cũ; HTTP kiểm bundle Admin cổng3000 xác nhận đang phục vụ `retry(t.id)` và worker sửa riêng. Test JSX/gallery và Web typecheck PASS; chưa browser/Canvas/R2 thật, không đổi ENV.

Sửa theo test lần hai: handler card đã truyền ID cụ thể; spinner/aria-busy giữ đến server confirm, footer hiển thị mã mẫu. Bấm card tạm dừng full batch đang resume và giữ tiến độ; muốn resume phần còn lại dùng nút Tiếp tục ảnh thiếu. Kiểm handler JSX thật trong Node và trạng thái worker; Canvas/R2/browser thực tế còn Founder QA pending. Không đổi cấu hình môi trường.

**Thử lại ảnh** chỉ chụp và lưu mẫu mặc định của card đó, cập nhật pointer/URL WebP mới trong kho hiện tại; không tạo full batch hoặc chụp các mẫu khác. Nút có cả trên card đã có ảnh. **Tiếp tục ảnh thiếu** resume UUID batch cũ theo pending từ server, giữ ảnh đã lưu; **Tạo lại toàn bộ ảnh** chủ động tạo generation mới cho toàn catalog. Mở/scroll/card lỗi vẫn không tự capture. Server kiểm file ảnh sửa trước khi cập nhật index; retention bảo vệ ảnh sửa/current/backup. [Contract](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md). Không thêm ENV/key/service/dependency/migration; local và Vercel reuse R2 sẵn có, dev fallback disk như trước. Fingerprint toàn Game vẫn có thể invalidate các mẫu khác khi source đổi. Kiểm gallery mock/temp storage và typecheck; Canvas/R2 thực tế và Founder manual QA pending.


## Phase 3.B — toàn kho game để Founder manual QA, 04/10/2026

Thư viện Admin hiện rõ **Mã mẫu** trên từng thẻ và mẫu đang chọn; hiển thị mã/tên màn Rừng cùng các mã trạm Cộng tham chiếu từ catalog gốc. Có thể tìm `A02`, `nf_008` hoặc `av_001` để đối chiếu plan. A02 là mẫu Nhảy tiến trên tia số; nf_008 là màn Bước Nhảy Trên Phiến Đá Sỏi dùng mẫu number-line. Chi tiết trong [contract gallery](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md). Thay đổi thông tin Admin, không thêm cấu hình môi trường.

Admin có49 lựa chọn:17 preset cũ,18 profile H1–M3,13 bài tăng cường vàboss10 câu B10. Có cấu hình mẫu/manual tại `/games/new` và `/games/[id]/edit`; bật **Chơi thử bản nháp ngay trong form** để thao tác trước khi lưu, hoặc saved preview để thử bài gốc/Chơi mới. Các mode mới opt-in;17 preset Admin cũ giữ nguyên; seed Rừng hiện có thêm bus `nf_018`. Tạo nhanh profile bằng `/games/new?template=M3` (thay mã bằng H1/I2/J2/K2/L3/B10…).

Runtime **`phase3-v19-template-gallery`**: Web và Game cần cùng code revision, refresh Canvas preview sau cập nhật; triển khai production đồng bộ hai project theo hướng dẫn hiện có. Không ENV/key/service/dependency/migration mới; không chạy lại seed Phase2 để upgrade. Asset bus/clock/cube/cuboid nằm trong shared registry, prompt sidecar bên cạnh, generate bằng built-in image_gen. Chưa deploy/commit/push. Typecheck Web/Game PASS; chưa browser/runtime/cloud QA hoặc mở năm đảo.

[Report để thử từng game, cấu hình và33 công thức](docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md). Hiện process Admin3000/Game5174 lắng nghe, chưa xác nhận page render. Nếu server đã tắt, dùng lệnh dev hiện có; không thay giá trị cấu hình môi trường.

## Phase 3.D/E — Làng Phép Cộng, 04/10/2026

Theo yêu cầu Founder, Làng Phép Cộng là đảo kế sau khi hoàn thành 18 placement Rừng (`nf_018` và boss `nf_010` gồm trong đó). World map được xếp trái sang phải/hàng trên xuống: Rừng ở trái trên, Cộng kế bên. Source hiện có 19 placement Cộng, đường đi riêng, boss Sư Tử Vàng 10 lượt, background orchard tile, animation mở đảo một lần, sound cue và catalog/validator cho offline + API fallback. Các đảo sau còn khóa. Founder chưa review Canvas/art/gameplay; không có browser tự động chạy. [Bản bàn giao, mapping 19 trạm và checklist review](docs/phases/phase-03-grade1-expansion/addition-village-delivery.md). Không có ENV, API key, dependency hay migration mới.

### Chặng nền tương thích trước bản bàn giao toàn kho — lịch sử

## Phase 3 — nền tương thích, 04/10/2026

Scope Phase 3 hiện hành: 111 node curated (18 placement Rừng +93 node mới), 35 hồ sơ draft và thử đủ 33 dạng bài. Gameplay/Admin source đã có, Founder QA pending; chưa mở năm đảo. Chặng nền tương thích đã sửa Admin edit, routing story, ID/version ghép hình và fallback validation nhiều câu. Replay mới dùng descriptor v2; descriptor v1 giữ generator cũ.

Game nâng cấp đầu tiên 03O có mode opt-in khoanh hình đã đếm (`markingMode: trace`), reuse asset dây/chốt hiện có. Trong Admin Tạo/Sửa → Thám tử hình ghép → Cách tự đánh dấu khi đếm, chọn khoanh bằng các đỉnh; lưu nháp rồi mở Chơi thử. Mỗi hình khoanh đúng có màu pastel riêng và hình nhỏ trong khay bên phải. Hình mới nổi rõ một giây rồi giữ màu nhẹ. Chạm hình trong khay để làm nổi hình đó trên bảng, chạm lại xem tất cả; vuốt/wheel cuộn khay. Khoanh lại cùng hình bỏ màu/viền và hình nhỏ tương ứng, giữ màu các hình khác. Không hiện số đếm hoặc hình chưa tìm. Bài cũ không có field này giữ cách chơi cũ. Mode đi qua validator/compiler/replay và có thể tắt trong form sửa. Chưa Founder manual QA; quy trình từng màn yêu cầu review màn này trước màn kế tiếp.

Runtime `phase3-v16-legacy-compatible-practice-v2`: Web và Game phải chạy/phát hành cùng code revision rồi refresh Canvas preview. Không chạy lại seed Phase 2 để upgrade vì có thể overwrite v1/placement. Chặng này không cần ENV, key, service, dependency hoặc migration mới; giữ cấu hình local/Vercel hiện tại. Chưa deploy, chưa browser/runtime/cloud QA. Typecheck Web/Game PASS.

Founder manual: mở `/games/[id]/edit` để kiểm sửa tên không đổi dữ kiện 0/steps/options; `/games/[id]/preview` để chơi bài gốc rồi thử Chơi mới cho story/dãy số/ghép hình/boss ba bước. Game giữ draft khi thử. Các run/history/reward Forest cũ được giữ; chưa chuyển boss Forest sang manifest 10 câu. Xem [handoff 3.B](docs/phases/phase-03-grade1-expansion/README.md#gate-3b-đang-triển-khai--chặng-nền-tương-thích-04102026).


# 🌲 Vùng đất toán học

> ⚡ **HƯỚNG DẪN CẤU HÌNH, THIẾT LẬP DB & DEPLOY NHANH:** Xem ngay tài liệu tinh gọn tại 👉 [**SETUP_AND_DEPLOYMENT.md**](SETUP_AND_DEPLOYMENT.md) (Hướng dẫn ENV, kết nối Neon Postgres, chạy local dev và deploy Vercel 2 projects).

**Trạng thái hiện hành — 04/10/2026:**
- **Rừng Số Học:** 18 placements gồm 17 game thường và boss cuối; `nf_018` là game xe buýt 03M ngay trước boss. Pool boss chọn ngẫu nhiên 10 game thường khác nhau, nên có thể chọn xe buýt. Source đã cập nhật; database catalog cần lần seeding kế tiếp để nhận level mới.
- **Phase 3:** scope được cập nhật lên 111 nodes (18 placement Rừng +93 node năm đảo mới).
- **Phase 1:** **DONE 100%**, toàn bộ map/tủ đồ đã fix hoàn tất trên baseline `266df0a`, không còn bug tồn đọng.
- **Phase 2 (Admin Platform, School Ingestion & Client Exam Quest):** **ĐÃ CÓ UI/BACKEND, CHƯA HOÀN TẤT INTEGRATION**. [Audit và issues còn mở](docs/phases/phase-02-admin-platform/open-issues.md).
  + **Gói 2.1 (Screen Delta, Contracts & Mockups):** Đã chốt Screen Inventory (`screen-inventory.md`) và trọn bộ 5 Design Manifest & Prompt Sidecars trong `docs/phases/phase-02-admin-platform/mockups/`.
  + **Gói 2.2 (Resource & Asset Audit & Fixtures):** Đã chốt `asset-resource-matrix.md` và tài liệu fixtures kiểm thử (`fixtures/grade1-sample-exam.json`).
  + **Gói 2.3A (Backend Foundation & Neon Postgres Migration):** Mở rộng 18 bảng schema mới, script seed idempotent `seed-phase2-content.mjs`, module phân quyền `admin-auth.ts`, route `/api/admin/session`.
  + **Gói 2.3B (Manual Bank, Dynamic Catalog, Review Canvas & Curriculum Tree):** Hoàn thành API Dynamic Catalog `/api/learning/catalog`, bộ Game Bank CRUD APIs `/api/admin/games*`, API Cây kỹ năng SGK `/api/admin/curriculum`, trang Kho Game (`/games`), trang Tạo Game (`/games/new`), trang Cây Kỹ Năng SGK Lớp 1 (`/curriculum`), và trang dữ liệu preview (`/games/[id]/preview`). Canvas sandbox pinned revision và server publish gate đã code; QA môi trường thật pending.
  + **Gói 2.3C (AI Ingestion Pipeline, Auto-Mapping, Auto-Pass & Cloudflare R2 Purge):** Hoàn thành API `/api/admin/documents*`, luồng fixture tài liệu, trang Tải lên (`/documents/upload`), trang Split-View Rà soát OCR (`/documents/[jobId]/review`), và chốt duyệt fixture (Screen 16D). Tích hợp **AI Auto-Mapping & Auto-Pass**: Tự động bóc tách ngữ nghĩa toán học, chọn mini-game tối ưu từ Game Catalog, kiểm định tính hợp lệ toán học (Deterministic Validation) và **tự động duyệt thẳng (Auto-pass)** các câu hợp lệ thành blueprint vào Kho Game. Các câu chưa map được hoặc có cảnh báo giữ trạng thái `pending` với thẻ Đỏ nổi bật để Admin xử lý nhanh, hỗ trợ nút **"Duyệt tất cả câu hợp lệ" (Batch Approve)** 1-chạm. Đã tích hợp cấu hình Gemini API Key & Model trực tiếp trong DB/UI mà không cần phụ thuộc biến môi trường cứng.
  + **Gói 2.3D (Learners & Exam Admin):** Hoàn thành trang Quản lý học viên Read-only (`/users`), trang Soạn & Phát đề thi (`/exams`, `/exams/new`) với 2 cơ chế Broadcast All & Targeted Selected, API `/api/admin/exams/[examId]/dispatch`.
  + **Gói 2.4 (Client Exam Quest, Dynamic Map Placements & Level Path Integration):** Nâng cấp Hòm Thư (`RemediationQuestScene.ts` - Màn 05) với Tab Thư Đề Thi, và xây dựng **Trang Exam Level Path chuyên biệt (`ExamLevelPathScene.ts` - Màn 05A)** trên Canvas 2D Phaser 4.2.1. Đã triển khai cơ chế **Định vị Trạm Chơi Động & Cờ Boss trên Bản Đồ Game** (màn xuất bản tự động nối tiếp thành Trạm 11, 12...), kết hợp **Virtual Background Panel Recycling & Viewport Frustum Culling** (chống dãn méo ảnh, bộ nhớ VRAM cố định $O(1)$, duy trì 60 FPS tuyệt đối).
  + **Kiểm thử chất lượng:** Toàn bộ monorepo (`packages/shared-types`, `apps/game`, `apps/web`) đạt **typecheck PASS 100% (0 errors)**. Ready để Founder manual test!

**Cập nhật gameplay sau duyệt plan — 04/10/2026:** Rừng Số Học hiện có 18 placements: 9 seed thường cũ, 7 mini-game `nf_011–nf_017`, game xe buýt `nf_018`, rồi boss `nf_010`. Pool boss gồm 17 game thường và chọn 10 level khác nhau ngẫu nhiên; xe buýt có thể được chọn. Mỗi chu kỳ map thường có 3 lượt; sau lượt đầu và lượt hai, game tự chuyển sang biến thể tiếp theo, không chen màn chúc mừng/rương trung gian. Chu kỳ đầu nhận tổng 3 sồi ở lượt thứ ba. Mỗi chu kỳ chơi lại cũng gồm 3 lượt tự chuyển đề; hoàn tất lượt thứ ba mới trao tổng 1 sồi, không thưởng lẻ từng lượt. Hồ sơ đã hoàn thành seed cũ giữ nguyên để mở map, nhưng cần chu kỳ đầu ba lượt mới để nhận rương 3 sồi. Mỗi câu sai được làm lại ngay, lưu Hộp thư tối đa một lần/câu/lượt; sau 5 lỗi cùng câu, bé chạm biểu tượng gợi ý mới thấy đáp án. Boss chạy 10 mini-game khác nhau được xáo chọn rồi xếp tăng dần độ khó, thưởng lần đầu 30 sồi/3 sao/huy hiệu và replay 10 sồi/1 sao. Màn boss mở đầu có tiêu đề xuống dòng vừa trong khung; boss và số thử thách dùng vật phẩm theo chủ đề (Rừng Số dùng 10 khúc gỗ). Trong các mini-game, boss ở góc phải phía trên, Nene vẫn đồng hành ở góc dưới quen thuộc và không bị che. Huy hiệu Rừng lần đầu bay vào avatar của bé khi thắng. Map thường không hiển thị thanh hay số đếm tiến độ lượt. Admin có thể cấu hình ảnh boss và vật phẩm đếm theo đảo bằng asset ID đã đăng ký trong manifest. Xem [plan review và trạng thái triển khai](docs/phases/phase-01-mvp-client/gameplay-refactor-plan-review.md) và [chi tiết vận hành](SETUP_AND_DEPLOYMENT.md#gameplay-refactor--rừng-số-học-03102026). Source/seed đã cập nhật; DB cần seed Phase 2 trước khi pool catalog Neon nhận xe buýt. Không có ENV mới.

**Admin game builder — 03/10/2026:** `/games/new` và `/games/[id]/edit` dùng bố cục form + Phaser Canvas preview động; chỉnh config thấy ngay mà chưa cần lưu. Draft preview dùng GAME_ORIGIN và session bridge hiện có, khóa thao tác, không ghi đáp án/tiến trình. Lỗi tạo game phân biệt migration thiếu, catalog/seed lệch và xung đột thứ tự. Gameplay rollout vẫn cần migration/seed như hướng dẫn hiện tại; không có biến ENV mới.

**Sửa hiệu năng chuyển scene — 03/10/2026:** Phaser có thể tô lại nền camera ngay cả khi tắt clear toàn Canvas, nên cách giữ pixel buffer trước đó không đảm bảo giữ cảnh cũ. Handoff nay chụp Canvas một lần vào snapshot Canvas DOM tĩnh phủ đúng vùng game; Phaser render scene đích bình thường bên dưới. Snapshot được định vị lại khi resize/fullscreen và gỡ sau frame đầu của scene đích; không vẽ snapshot lặp bằng JavaScript. Xem [ghi chú triển khai](docs/phases/phase-02-admin-platform/performance-implementation-report.md#scene-handoff-overlay-snapshot-03102026). Founder manual QA pending; không thay ENV.

**Boss Rừng — sửa chớp nền khi vào/chuyển lượt:** Nếu đã có boss context, scene điều phối bỏ qua lần gọi catalog bất đồng bộ và chuyển thẳng đến màn giới thiệu hoặc lượt kế tiếp. Chỉ lượt vào boss mới tải catalog; trong lúc chờ, nền rừng và thông báo chuẩn bị được vẽ ngay để không lộ nền nâu. Số lượt còn lại được căn giữa bảng gỗ; bảng nhấc lên và các khúc gỗ được đặt thấp hơn để có khoảng cách. Không thêm biến môi trường. Cần Founder manual QA vì không tự mở trình duyệt.

**Đáp án mini-game không trùng — 03/10/2026:** Bộ sinh lượt chơi lại và compiler kiểm tra đáp án số duy nhất cho thẻ tổng 03S, thẻ số 03R và lựa chọn số/rổ 03N. Mẫu có tổng, số lượng hoặc giá trị lựa chọn trùng bị từ chối trước khi chơi; lượt practice sinh các giá trị khác nhau. Runtime revision `phase2-pinned-v15-unique-answer-options`; Game/Web typecheck PASS, visual/gameplay QA pending.

Khi chạy `pnpm db:seed:phase2`, seed sắp lại 18 trạm Forest canonical trước các placement Admin đã có, giữ nguyên thứ tự tương đối và quan hệ prerequisite của các placement đó.




**Tủ đồ — sửa theo phản hồi 01/10/2026:** Có công tắc bật/tắt đồ đã sở hữu, Mặc vào/Tháo ra và thử/hoàn tác tách khỏi dữ liệu lưu; `unequip` đồng bộ offline/API không mất đồ, tiền hay slot khác. Khay gỗ riêng không còn sao trên đầu; bờm được generate lại dạng vòng ôm đỉnh đầu, frame cánh và các phụ kiện đo theo silhouette thật để tránh clip. Fit dùng điểm neo riêng cho ba hero/bốn góc và override từng cặp, có hợp đồng kiểm đủ matrix trước khi mở thêm đến 12 nhân vật; chín hero còn lại vẫn deferred. Xem [hợp đồng màn 06](docs/phases/phase-01-mvp-client/03-client-ui-animation.md). Kiểm logic: `node scripts/check-closet-loop.cjs`; kiểm PNG/frame: `python3 scripts/check-closet-assets.py` (Pillow). Manual review tại [Tủ đồ](http://localhost:5174/?scene=06); Founder đã xác nhận fix hoàn tất và Phase1 DONE.

Miu có pose cùng nhân vật với đỉnh đầu trống chỉ khi thử/mặc món đội đầu, tránh chồng hai lớp tai; tháo/hoàn tác trở lại ảnh gốc. Asset và prompt riêng đã đăng ký, không đổi `chosenAvatarId`. Typecheck/build, kiểm tủ đồ và 20 silhouette PNG PASS; toàn bộ headless Phase 1 PASS trước bổ sung pose này, Founder đã xác nhận hoàn tất; agent không tự mở browser.

**Review Founder 01/10/2026:** [Plan và tiến độ 12 phản hồi](docs/phases/phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026) đã triển khai để manual review: branding, vương quốc landing, tối đa 3 hồ sơ độc lập, tủ đồ/cài đặt, sửa layout/summary/cờ/sao/mây, khung yêu cầu ON, auto hints OFF và Chơi mới deterministic cho 10 trạm. Ba model MVP/9 khóa giữ nguyên. Client/API/schema đã sửa; OAuth/Neon thật và visual acceptance còn chờ. Không tự mở browser.


> **Scope nhân vật Phase 1 — Founder xác nhận 01/10/2026:** Chỉ `chibi_bo_superman`, `chibi_miu_cat`, `chibi_dino` được chọn. Hoàn thiện asset/action mà các màn thực sự cần cho cả 3; 9 ID còn lại trong catalog 12 nhân vật hiển thị khóa/Sắp ra mắt và chưa generate/unlock ở Phase 1. Catalog identity 12 nhân vật được giữ cho giai đoạn sau. Mọi checklist “đủ 12” dưới đây phải được hiểu theo scope này, không phải điều kiện hoàn tất MVP.

**Cập nhật 01/10/2026 — lượt hoàn thiện client Phase 1:** Đã triển khai 23 mã màn/state, 10 seed Rừng Số Học và thực hành 03D; chỉ 3 nhân vật MVP được chọn, 9 thẻ khóa. Có retry đúng câu sai, nhiệm vụ 60 sồi một lần, tủ đồ mua/mặc bằng số dư thực, nhật ký từ lịch sử, cài đặt gia đình xác minh phiên, pause thật và các state offline/audio/hết phiên. Asset rời có prompt/provenance và canonical IDs dùng lại Phase 3. Các màn mới chờ Founder review gộp tại [game local](http://localhost:5174/); [bảng nghiệm thu và giới hạn tích hợp](docs/phases/phase-01-mvp-client/README.md).


> **Tựa game phiêu lưu toán học 2D Canvas đích thực dành cho trẻ em lớp 1 (5–7 tuổi) và gia đình Việt Nam.**  
> Bám sát chuẩn chương trình SGK thống nhất toàn quốc **"Kết nối tri thức với cuộc sống"** (căn cứ **Quyết định 3588/QĐ-BGDĐT** & Chương trình GDPT 2018).

---

## 📌 1. Giới Thiệu Dự Án & Triết Lý Thiết Kế

**Math for Kids** không phải là một "web app trắc nghiệm số hóa bài tập", mà là một **tựa game 2D đích thực** được thiết kế từ gốc nhằm mang lại niềm vui, sự tự tin và trải nghiệm học toán không áp lực cho trẻ em bước vào Lớp 1:

1. **Định Vị Game Client Đích Thực (Canvas 2D Phaser 4.2.1):**
   - 100% đồ họa phong cách **Chibi Storybook ấm áp**, viền nét vẽ tay màu nâu sô-cô-la `#5C3D2E` (3–4px).
   - **Tuyệt đối không dùng icon HTML/SVG web, font icon (Lucide, FontAwesome...) hay Unicode thô**. Toàn bộ icon (sao, quả sồi, chiếc lá, cành cây, trái tim, nút bấm...) là Game Sprites vẽ tay riêng biệt.
   - Phản hồi xúc giác sống động (**Game Juice**): Squash & Stretch nảy co dãn đàn hồi khi chạm, nam châm hút khi kéo-thả đúng ($< 50\text{px}$), rung nhẹ jiggle và âm thanh _bloop_ dịu êm khi chưa đúng.
2. **Thiết Kế Thân Thiện Tâm Lý Trẻ (Zero-Text UI & Voice First):**
   - Vùng cảm ứng lớn (Hitbox $\ge 64\text{px} \times 88\text{px}$), phù hợp ngón tay nhỏ của trẻ trên màn hình cảm ứng.
   - Không áp lực chữ viết: hướng dẫn của từng câu được đọc thành tiếng ngay khi hiện câu hỏi; cơ chế gợi ý sau 3 giây vẫn hoạt động độc lập. Giọng đọc mặc định browser/Web Speech (tùy thiết bị), tôn trọng cài đặt tắt tiếng/giọng đọc.
   - Bài đếm hình 03Q xáo vị trí đáp án đúng ở từng câu; thường đổi vị trí so với câu trước, đôi lúc mới giữ nguyên vị trí hai câu liên tiếp.
3. **Đánh Giá Năng Lực 3 Mức Độ Dịu Êm & Nút "Làm Lại Câu Sai":**
   - Áp dụng thang 3 mức độ nhận thức của Bộ GD&ĐT nhưng chuyển hóa thành biểu tượng thiên nhiên ấm áp:
     - 🍃 **Mức 1: Chiếc lá** _(Nhận biết nhanh nhạy)_
     - 🪵 **Mức 2: Cành cây** _(Tính toán vững vàng)_
     - ⭐ **Mức 3: Ngôi sao** _(Thử thách thông minh)_
   - Không dùng điểm số % khô khan, không có dấu X đỏ hay âm thanh buzzer phạt.
   - Nút to bản **"LÀM LẠI CÂU SAI"** tại màn kết quả và Sổ nhật ký: **chỉ gom đúng các câu bé làm chưa đúng** trong lượt vừa chơi để ôn luyện tức thì, bảo toàn các câu đã làm đúng. **Khi bé hoàn thành câu làm lại, hệ thống thưởng 5 hạt sồi động viên sự chăm chỉ của bé chứ không phải bằng 0** (không cộng sao để bảo toàn chuẩn đánh giá).
4. **Trải Nghiệm Thống Nhất Trẻ Em & Cha Mẹ:**
   - Bé và cha mẹ cùng dùng chung tài khoản/hồ sơ trên Game Client.
   - Mở **Sổ Nhật Ký Thám Hiểm (Màn 07)** trực tiếp từ avatar nhân vật trên bản đồ để theo dõi tiến độ, thời gian chơi và lời khuyên ấm áp từ Sóc Nene.
   - Không tách dashboard SaaS riêng cho phụ huynh. Phân hệ `apps/web` đảm nhận vai trò Backend API & Authentication (Next.js Route Handlers: `/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts`) tích hợp Better Auth với Google OAuth và cơ sở dữ liệu Neon Postgres từ Phase 1; giao diện Admin CMS Web UI chỉ dành riêng cho quản trị viên ở Phase 2. Bé và phụ huynh tuyệt đối không sửa nội dung game.
5. **Tối Ưu Hóa Hình Ảnh & Hiệu Năng Vận Hành (Performance & Asset Optimization):**
   - **Đã triển khai 01/10/2026, chờ manual QA:** 147 ảnh giữ nguyên kích thước/alpha/pixel nhìn thấy; derivative **132,35 → 85,19 MiB (−35,6%)**, boot+landing **13,48 → 8,00 MiB (−40,7%)**. PNG canonical vẫn nguyên vẹn; build chọn lossless WebP/PNG nhỏ hơn và hash URL, không tải cả hai bản.
   - **Cache & dữ liệu:** Phaser tách chunk tái sử dụng; SW giữ content-addressed assets qua app update và migrate ảnh đã cache khi revision đổi. Admin dùng TanStack Query v5 theo tài khoản, đọc TTL60s/curriculum5phút, mutation server-confirmed; games/documents/exams/families phân trang25, cap100 và stable cursor. Dashboard giảm6→2 query; sync400attempts dùng multi-row SQL, IDB import batch250; inbox cache30s theo tài khoản/bé/generation.
   - **Tủ đồ:** Xoay chỉ dựng lại actor/pedestal/phụ kiện, giữ background/trays/buttons và hitbox; không đổi fit, Miu variant, giá, preview, ON/OFF hay ví. 20 lần xoay:80 object allocations trong fixture hai phụ kiện, baseline700; đây không phải số đo FPS.
   - **Evidence/handoff:** [Báo cáo implementation và checklist manual](docs/phases/phase-02-admin-platform/performance-implementation-report.md), [plan được Founder duyệt](docs/phases/phase-02-admin-platform/performance-optimization-plan.md). `pnpm check:performance` dùng PostgreSQL in-memory, không kết nối DB thật. `?perf=1` bật diagnostics nội bộ; xem `window.mathKidsPerformance.snapshot()` trong console, tắt mặc định.
   - **Release fixes 01/10/2026:** Inbox/complete kiểm tra session và parent–child ownership; phát thưởng theo proof server + ledger một lần, giữ ví/tủ đồ; xóa hồ sơ dọn FK exam. Toàn bộ game API dùng `VITE_API_BASE_URL` hoặc proxy cùng origin; API động/no-store, CORS whitelist chính xác `GAME_ORIGIN`, cookie production HTTPS. `pnpm check:exam-security` dùng schema thật trên PostgreSQL in-memory, không đọc ENV hay sửa DB thật. Phase 2.4 đã có pinned gameplay adapter và API ghi run/response; đề chưa hỗ trợ bị chặn, không chạy nhầm campaign. Xem report trước production test.
   - **Canvas & atlas:** Game dùng `Phaser.CANVAS`, không dùng chỉ số WebGL batching/VRAM làm bằng chứng tối ưu. Atlas tối đa 2048×2048 theo chuẩn dự án; lựa chọn nhóm dựa trên request count/decoded memory, không ép toàn kho vào atlas.
   - **Ngân sách mục tiêu:** Preload mỗi view $< 4\text{MB}$ (mục tiêu $1.5–2.5\text{MB}$); decoded texture working set mục tiêu $\le 100\text{MiB}$. Chỉ release scene-only textures hết consumer, pin shared/active hero/overlay; không xóa shared textures mỗi lần đổi scene.
   - **Đo nghiệm thu:** Mục tiêu 60 FPS và Web CMS LCP $\le 2.5\text{s}$ / INP $\le 200\text{ms}$ cần evidence thiết bị thật; chưa đo trong audit này. Founder manual QA, không tự mở browser test.
6. **Tính Đồng Nhất Nhân Vật Xuyên Suốt & Bộ Sưu Tập 12 Nhân Vật Chibi (Character Continuity Guarantee):**
   - **Trọn bộ 12 hình mẫu Chibi 2D:** Thiết kế sẵn theo chuẩn Phụ lục K (`chibi_bo_superman`, `chibi_miu_cat`, `chibi_dino`, `chibi_tho`, `chibi_gautruc`, `chibi_duahau`, `chibi_caodo`, `chibi_phihanhgia`, `chibi_phuthuy`, `chibi_cuubong`, `chibi_hovan`, `chibi_rongcon`).
   - **Màn 01 3D Carousel & Tùy biến:** Băng chuyền 3D xoay vòng mượt mà, hỗ trợ vuốt chạm cảm ứng, 2 nút mũi tên gỗ chạm khắc to bản (Hitbox $\ge 80\times 80\text{px}$), loại bỏ hoàn toàn vòng tròn bóng xám dưới chân; bảng tên cho phép bé gõ sửa tên tùy thích kèm khay gợi ý nhanh sạch viền 100%.
   - Nhân vật mà bé đã chọn ở Màn 01 (`chosenAvatarId` trong 3 mẫu Chibi MVP chọn được) **BẮT BUỘC PHẢI LÀ NHÂN VẬT ĐỒNG HÀNH VÀ HIỂN THỊ XUYÊN SUỐT TRONG TẤT CẢ CÁC MÀN CHƠI**: từ Bản đồ thế giới, 10 màn chơi mini-game cốt lõi, Màn khen thưởng, Màn làm lại câu sai, Tủ đồ đến Sổ nhật ký.
   - Tuyệt đối **KHÔNG hardcode một nhân vật mẫu (như Bé Bo)** vào các màn chơi khi chạy thực tế. Toàn bộ các Scene Phaser Canvas 4.2.1 nạp động asset sprite tương ứng với `chosenAvatarId` từ hồ sơ `ChildProfile` của bé.
7. **Màn Hình Loading Sách Phép Thuật Diegetic (Zero WebApp UI):**
   - Loại bỏ hoàn toàn hộp thoại chữ nhật và thanh progress bar kiểu web phẳng.
   - Trực quan hóa 100% bằng Game Animation: Sóc Nene đứng nhún nhảy trên trang sách mở phép thuật, các rune số học (`+`, `-`, `=`, `1`, `2`, `3`) bay lượn từ trang giấy, thanh rãnh gỗ sồi hổ phách phát sáng dẫn lối bởi ngôi sao vàng xoay tròn và âm thanh ăn mừng thánh thót khi hoàn tất.
8. **Khử Sạch Viền Trắng Toàn Diện (Zero White Halo Standard):**
   - 100% sprites và props được xử lý qua pipeline bóc tách nền trung tính, cắt lọc Connected Component độc lập (không dính text/label hay sprite lân cận) và khử viền 2-pass unpremultiplication bảo toàn nét vẽ sô-cô-la `#5C3D2E`.
9. **Chuyển Hóa 100% Sang Game Art & Tactile Juice (Zero WebApp Shapes):**
   - **Xóa bỏ hoàn toàn hình học phẳng webapp:** Loại bỏ toàn bộ `this.add.rectangle()` và `this.add.circle()` trắng thô ở Top Bar, Trạm bản đồ, Khung lời thoại, Bộ đếm điểm và Nút quay lại.
   - **Thanh Top Bar Gỗ Cổ Tích:** Bục gỗ sồi ấm áp hổ phách `0xFFF3D6` viền nâu sô-cô-la `#5C3D2E` 4px, ốc vít gỗ trang trí, avatar bé đặt trong huy hiệu gỗ tròn, số Sao/Sồi hiển thị kèm icon 3D Storybook nổi khối.
   - **10 Trạm Chơi Bản Đồ:** Sử dụng đĩa gỗ sồi dậm bước `prop_wood_btn`, số thứ tự nổi khối sắc nét, nhãn tên màn trên dải cuộn giấy da cổ tích `prop_parchment` viền cong, hào quang sao vàng lấp lánh ở trạm hiện tại.
   - **Tranh Nền Chuẩn Mực Từng Màn Chơi:** Tích hợp trọn bộ hình nền Storybook độ phân giải cao trích xuất từ bộ Mockup tổng hợp chuẩn mực (`math_for_kids_mock.png`), giải quyết triệt để lỗi màn hình đen sọc xanh.
   - **Bộ Đếm Giỏ Mây & Đĩa Kê Táo:** Bộ đếm tiến độ chuyển thành giỏ mây đựng quả `basket_apples` nảy giật Squash & Stretch khi nhận quả; táo/sồi được đặt trang trọng trên đĩa gỗ sồi, nảy hạt sao lấp lánh khi chạm.
   - **Hiệu Ứng Tương Tác Sống Động (Game Feel & Juice):** Toàn bộ các nút bấm và trạm chơi đều hỗ trợ hiệu ứng Hover (phóng to $1.08\times – 1.15\times$, nghiêng góc $2^\circ – 3^\circ$, đổi màu sáng nhẹ), Click (Squash & Stretch giật nảy), bụi tiên (Fairy Dust Sparkles) bay lượn và Sóc Nene đổi biểu cảm ăn mừng khi rê chuột.
10. **Quy Chuẩn Kiểm Tra & Tạo Asset Bắt Buộc Trước Khi Code Từng Màn (Mandatory Asset Check & Generation Before Screen Coding):**

- **Đọc kỹ đặc tả trong `docs/`:** Bắt buộc tra cứu `docs/phases/phase-01-mvp-client/02-asset-generation.md` (§8A, §8B), `03-client-ui-animation.md`, `screen-inventory.md` và mở ảnh mockup gốc trong `docs/ui-mockups/<screen_id>.png` để nắm chuẩn bố cục, tỉ lệ và linh hồn mỹ thuật trước khi viết code.
- **Kiểm kê Asset Hiện Có & Tạo Asset Thiếu (Asset Gap Resolution):** Tuyệt đối không nhảy vào code ngay hoặc lấy tạm/chắp vá asset của màn khác. Nếu asset chưa có trong `public/assets/shared/` hoặc `public/assets/phase1/`, bắt buộc phải tạo/generate riêng từng sprite độc lập viền nâu sô-cô-la `#5C3D2E`, tách nền Alpha trong suốt sạch sẽ, đăng ký vào `asset-manifest.json` rồi mới được code scene. Tuyệt đối không crop thô thiển từ mockup làm runtime art.
11. **Quy Chuẩn Lập Kế Hoạch Bằng Antigravity Artifact Plan (Mandatory Interactive Artifact Plan):** Bất kỳ khi nào Founder yêu cầu lên kế hoạch (plan) để review, AI Agent BẮT BUỘC phải tạo ra **Antigravity Interactive Artifact Plan** (với `RequestFeedback: true` và `UserFacing: true`) để hiển thị thẻ Plan tương tác trực tiếp trên giao diện UI của Antigravity IDE. Tại đây, Founder có thể click đọc, để lại inline comment/góp ý trực tiếp vào từng dòng cần sửa và ấn nút duyệt/phản hồi. TUYỆT ĐỐI KHÔNG chỉ nói suông hoặc chỉ output text trong khung chat.
12. **Chuẩn Hóa Ép Màn Hình Ngang & Tràn Viền Toàn Diện (Landscape-Only & Fullscreen Standard):**
    - **Mobile chơi ngay từ link — 04/10/2026:** Xoay ngang rồi bấm Chơi; chỉ yêu cầu fullscreen trong thao tác Chơi hoặc nút toàn màn hình khi browser hỗ trợ. iPhone Safari có trợ giúp tùy chọn **MỞ RỘNG MÀN HÌNH → Ẩn thanh công cụ** trong menu Safari; không cam kết tự ẩn URL, không giành fullscreen lại sau khi thoát. Không mời cài trước khi chơi. Desktop và Admin preview không yêu cầu fullscreen.
    - **Ép xoay ngang 100%:** Game được thiết kế và tối ưu hoàn toàn cho chế độ Landscape. Trên điện thoại/tablet, khi phát hiện màn hình dọc (Portrait), hệ thống hiển thị Orientation Guard Overlay hướng dẫn bé xoay ngang điện thoại với Sóc Nene nhún nhảy và icon xoay hoạt họa CSS.
    - **Tràn viền 100% không vệt đen/kem:** Dynamic Landscape Canvas Width (chiều rộng động từ 1920px đến 2560px theo tỉ lệ thiết bị, chiều cao 1080px) giúp canvas phủ kín 100% không gian màn hình, loại bỏ hoàn toàn góc bo hay bóng đổ.
    - **Bãi bỏ path dọc Màn 02:** Màn 02 (Bản đồ thế giới & Đường đi màn chơi) được chuẩn hóa duy nhất theo bố cục ngang `02_region_level_path.png`; bản path dọc `02_region_level_path_portrait.png` chính thức được bãi bỏ.
    - **Màn hình Loading 00C chuẩn mực:** Đồ họa rừng cổ tích, bảng gỗ, rãnh gỗ và Nene hiển thị đầy đủ ngay từ đầu; thanh mint chạy mượt mà từ 0% đến đủ 100%; Sóc Nene vẫy tay chào bé khi hoàn tất rồi mới chuyển sang Home Landing.
13. **Quy Tắc Vị Trí Nút Thoát / Đóng Đồng Nhất (Global Close Button Placement Consistency Rule):**
    - Nút tròn đóng gỗ Chibi (`close_button`) trên **TẤT CẢ** các màn hình có nó (Màn 00B Đăng nhập, Màn 01 Chọn nhân vật, Màn 02 Bản đồ thế giới & Đường đi, Màn gameplay sau này...) BẮT BUỘC phải đặt cố định ở góc trên bên trái màn hình với tọa độ an toàn chuẩn:
      `safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)))`, `safeY = 110` (kích thước hiển thị `76 × 76px`, hit area $\ge 80 \times 80\text{px}$).
    - TUYỆT ĐỐI KHÔNG tự ý dời nút Close vào giữa màn hình hay gắn lệch vào các component khác, bảo đảm tính nhất quán xuyên suốt toàn bộ trải nghiệm của bé.

---

## 🗂️ 2. Cấu Trúc Monorepo (pnpm Workspace)

```text
MathElementary/
├── apps/
│   ├── game/                  # 🎮 Game Client Canvas 2D (Vite + Phaser 4.2.1 pinned)
│   │   ├── src/               # Gameplay scenes, logic, juice & state
│   │   └── package.json       # Phụ thuộc phaser: 4.2.1
│   └── web/                   # 🖥️ Backend API & Auth (Next.js Route Handlers — Phase 1) & Admin CMS UI [Phase 2]
│       ├── src/               # Auth/profile/history/learning/cosmetics APIs; Admin/OCR/exam pages planned Phase2
│       └── package.json       # Phụ thuộc next: 14.2.13, tailwindcss
├── packages/
│   └── shared-types/          # 📦 Typescript Schemas dùng chung (Game Blueprint, Level, User)
│       └── src/index.ts
├── docs/                      # 📚 Toàn bộ tài liệu quy chuẩn & đặc tả
│   ├── MASTER_PLAN.md         # Kế hoạch tổng thể Master Plan v2.4 (Single Source of Truth)
│   ├── FULL_SCREEN_FLOW.md    # Bản đồ toàn bộ màn hình Game Client & Admin CMS
│   ├── art-bible.md           # Quy chuẩn mỹ thuật 2D Chibi Storybook & Color Tokens
│   ├── skills-lock.md         # Khóa phiên bản kỹ năng Agent & Phaser 4.2.1
│   ├── agent-skill-validation.md # Báo cáo kết quả smoke test các kỹ năng AI
│   ├── seed-levels-phase1.json# 10 màn chơi tạo sẵn Phase 1 (Rừng Số Học)
│   ├── smoke-tests/           # 4 file mẫu kiểm thử độc lập cho các kỹ năng
│   └── ui-mockups/            # 25 ảnh màn cho 23 client IDs + character style/design sheet; chỉ reference
│       ├── golden_ref_nene_turnaround.jpg # Nene 3 góc nhìn (Front, Side, Back)
│       ├── golden_ref_nene_expressions.jpg # Nene 4 biểu cảm (idle, think, celebrate, puzzled)
│       ├── golden_ref_props_discrete.jpg   # 9 props tương tác rời
│       └── golden_ref_dos_and_donts.jpg    # Bảng đối chiếu Đúng vs Sai
├── router/
│   └── AGENTS.md              # Bộ quy tắc điều hướng kỹ năng tự động cho AI Agent
├── scripts/
│   └── validate-seed.cjs      # Script tự động kiểm tra seed data khớp 100% schema
├── package.json               # Monorepo root package.json (pnpm workspace)
├── pnpm-lock.yaml             # Lockfile cố định chính xác toàn bộ dependency
├── AGENTS.md                  # Quy tắc cốt lõi cho AI Workspace
└── README.md                  # Tài liệu hướng dẫn dự án & quy tắc cập nhật
```

---

## ⚙️ 3. Yêu Cầu Môi Trường & Cài Đặt (Prerequisites & Setup)

### 3.1 Yêu cầu hệ thống

- **Node.js:** `>= 18.0.0` (khuyến nghị Node v18.18.2 hoặc LTS mới nhất).
- **Trình quản lý gói:** `pnpm >= 9.0.0` (khóa version `pnpm@9.1.0`).

Kiểm tra phiên bản trong terminal:

```bash
node -v   # v18.x.x trở lên
pnpm -v   # 9.x.x
```

### 3.2 Cài đặt dependencies

Dự án sử dụng monorepo với lockfile đã được ghim cứng. Để cài đặt toàn bộ workspace:

```bash
pnpm install
```

> **Lưu ý:** Tuyệt đối không tự ý chạy `pnpm update` hoặc thay đổi phiên bản `phaser` ngoài version **4.2.1** đã được khóa trong `docs/skills-lock.md`.

---

## 🚀 4. Hướng Dẫn Khởi Chạy & Kiểm Thử (Running & Testing)

### 4.1 Khởi chạy Game Client (`apps/game` — Canvas 2D Phaser 4.2.1)

Phân hệ game chính cho bé và gia đình trải nghiệm:

```bash
pnpm dev:game
```

- **Màn 00A — Home Landing (Cổng vào thế giới game)**: Đã hoàn tất triển khai trên Canvas 2D Phaser 4.2.1 với đầy đủ Parallax layers tách rời (Sky, Clouds, Far Hills, Mid Trees, Ground). Cố định vững chãi 2 cây cổ thụ hai bên (loại bỏ hoàn toàn rung giật khi di chuyển chuột theo phản hồi Founder); thay thế bằng hệ thống 13 trái táo rừng Chibi tương tác sống động (`tree-apple-v1.png` viền nâu sô-cô-la `#5C3D2E`): khi hover chuột thì trái táo rung rinh đung đưa theo cuống, khi click thì có hoạt ảnh rụng rơi tự do xuống đất và nảy nhẹ (Squash & Stretch) kèm âm thanh pop vui nhộn, bé có thể chạm tiếp dưới đất để tâng quả táo lên và táo tự động mọc lại sau 12 giây; nhân vật Nene Mascot tương tác (nhịp thở idle, chớp mắt 110ms mỗi 3.8s, vẫy tay chào khi hover/chạm, giọng đọc tiếng Việt), bảng gỗ cổ tích đu đưa nhẹ, nút BẮT ĐẦU lớn $\ge 64\times 88\text{px}$, nút Gia Đình, nút Audio Fallback (20C) và hỗ trợ Reduced-Motion. Trạng thái hiện tại: `implemented-awaiting-Founder-QA`.
- **Màn 00C — Loading (sửa theo phản hồi Founder 30/09/2026):** Đã generate mới nền khoảng rừng, fill mint và pose Nene chớp mắt theo canonical identity bằng built-in image_gen, lưu trong shared registry kèm prompt gốc; reuse Nene, khung gỗ và lá. `LoadingBootstrapScene` nạp art loading trước, `InitialLoadingScene` vẽ UI rồi tải landing bằng loader thật; file lỗi chặn ready/100% và có thử lại, cache sẵn chuyển ngay không delay giả. Loading reflow dọc/ngang, reduced-motion không tween. Xem riêng ở dev tại [loading preview](http://localhost:5174/?preview=loading): tải thật xong giữ màn ở 100% để Founder xem; production không giữ màn. Asset/code được agent kiểm tra, browser/manual QA chưa nghiệm thu.
- **Màn 00B — Đăng Nhập Google 1-chạm (Google Auth):** Đã hoàn tất triển khai `FamilyAuthScene` trên Canvas 2D Phaser 4.2.1 bám sát mockup `00B_google_auth.png` với khung giấy da cổ tích `parchment_modal`, chìa khóa vàng phép thuật `nene_key` gắn chính xác vào bàn tay của Sóc Nene (paw offset, pivot khuyên tròn), nút đăng nhập Google 3D diegetic Chibi Storybook viền nâu sô-cô-la `#5C3D2E` (`cta-google-plate.png`) chuẩn nút game có độ lún đàn hồi và viền nổi, nút đóng tròn gỗ `close_button`, và nút "Bé Chơi Thử (Ngoại Tuyến)" để bé chơi không cần tài khoản. Trạng thái hiện tại: `implemented-awaiting-Founder-QA`.
- **Màn 01 — Chọn Nhân Vật Chibi & Tạo Hồ Sơ Bé (`CharacterSelectScene`):** Đã hoàn tất triển khai theo đúng quyết định tối ưu hóa của Founder và Art Bible:
  - **3 Nhân vật Chibi cốt lõi:** Bé Bo Siêu Nhân (`chibi_bo_superman`), Bé Miu Tai Mèo (`chibi_miu_cat`), Bé Dino Khủng Long (`chibi_dino`) đứng trên thẻ bài gỗ sồi bo góc viền nâu sô-cô-la `#5C3D2E`, kênh Alpha trong suốt sạch 100%, có hiệu ứng thở nhịp nhàng (idle breathing).
  - **Nhân vật khóa [Sắp Ra Mắt]:** Thẻ bài `avatar_card_locked` phủ màu trầm với ổ khóa phép thuật Chibi viền nâu; khi bé chạm vào có hiệu ứng rung lắc nhẹ và giọng đọc Sóc Nene giải thích thân thiện: *"Bạn nhỏ này đang chuẩn bị quà, sẽ sớm gia nhập cùng chúng mình nhé!"*.
  - **Tương tác chọn:** Thẻ được chọn bật sáng viền hổ phách rực rỡ và ngôi sao vàng `avatar_card_selected`, nhân vật nảy Squash & Stretch, âm thanh pop vui nhộn và giọng đọc tiếng Việt giới thiệu tính cách của nhân vật.
  - **Nhập tên bé & Gợi ý nhanh:** Phiến gỗ `name_input_plate` với con trỏ nhấp nháy, hỗ trợ gõ phím trực tiếp kèm khay 6 viên gợi ý nhanh `name_suggestion_pill` (*"Bo", "Bin", "Bông", "Nhím", "Miu", "Dino"*).
  - **Nút lớn 3D "BẮT ĐẦU KHÁM PHÁ":** Phiến xanh lá 3D `cta_green_plate` bóng bẩy, đàn hồi khi bấm, lưu `chosenAvatarId` và `nickname` vào `localStorage` & API service (bảo đảm Character Continuity Guarantee Rule 6).
  - **Đường dẫn xem thử trực tiếp:** Truy cập [http://localhost:5174/?scene=01](http://localhost:5174/?scene=01) để kiểm thử ngay màn hình chọn nhân vật. Trạng thái: `implemented-awaiting-Founder-QA`.
- **Màn 02 — Bản Đồ Thế Giới & Đường Đi Màn Chơi (`WorldMapScene`):** Đã hoàn tất triển khai 100% Canvas 2D Phaser 4.2.1 với 2 View mượt mà:
  - **View A (`world-overview`):** Bản đồ đại lục 6 hòn đảo Chibi nổi trên mặt biển nước xanh pastel trong vắt `02_world_overview_bg`:
    + **Rừng Số Học (Active):** Hòn đảo Rừng Số Học rực rỡ sắc màu `island_number_forest` bồng bềnh êm ái trên mặt nước; hào quang vàng ấm dịu `chibi_soft_glow` phía sau đảo; đúng **3 ngôi sao Chibi sparkle nhỏ xinh (36–42px) nằm so le tinh tế** xung quanh tán cây nhấp nháy êm dịu thanh thoát (loại bỏ hiệu ứng gai góc to đùng); bảng tên gỗ thanh nhã; nhân vật bé và Sóc Nene đứng vẫy tay chào.
    + **5 Đảo Còn Lại (Locked):** Làng Phép Cộng, Sông Phép Trừ, Phố Hình Khối, Núi Đo Lường, Lâu Đài Thời Gian. File gốc lưu trữ full-color trên đĩa sẵn sàng cho Phase 3; tại runtime áp dụng Canvas CSS Filter `grayscale(100%)` động. Cắm ổ khóa gỗ Chibi `wooden_lock_small` và **3 cụm mây hoạt hình tách rời (`cloud_modular`)**: bình thường lơ lửng bồng bềnh; khi hover chuột các cụm mây **co cụm lại che kín hòn đảo**, khi hover out mây **tản ra xung quanh**; khi click Sóc Nene phát giọng đọc tiếng Việt gợi ý mở khóa.
    + **Hoạt ảnh Di Chuyển Của Nhân Vật (Hero Journey Animation):** Khi bé click vào Rừng Số Học, nhân vật Chibi bé đã chọn (`Bo`, `Miu` hoặc `Dino`) cùng Sóc Nene có hoạt ảnh nảy Squash & Stretch ăn mừng trước khi chuyển cảnh sang View B.
  - **View B (`region-level-path`):** Đường đi 10 trạm chơi Rừng Số Học bám sát `docs/seed-levels-phase1.json`:
    + Tranh phong cảnh con đường rừng trải dài `02_forest_path_panoramic_bg` (2880×1080) cuộn ngang mượt mà bằng kéo ngón tay hoặc chuột (Horizontal Drag / Touch Scroll) có damping lò xo êm ái.
    + 10 Trạm chơi dậm bước `path_step_node` viền nâu sô-cô-la `#5C3D2E` đánh số 1..10, đường nét đứt kết nối các trạm.
    + Trạm 10 cắm lá cờ Boss Thần Rừng Chibi `boss_flag_marker` phấp phới.
    + Trạm hiện tại phát sáng hào quang vàng xoay tròn `chibi_soft_glow`, nhân vật của bé và Sóc Nene đứng nhún nhảy tại trạm. Khi bấm vào trạm hiện tại, nhân vật nảy cao ăn mừng và chuyển cảnh vào bài chơi!
  - **Top HUD Liền Khối Chibi (`hud_top_bar`):** Thanh gỗ Chibi liền khối đặt chính giữa màn hình giữ chuẩn tỉ lệ gốc 2.33:1 không bị kéo dãn; khung avatar lồng chân dung khuôn mặt bé (headshot portrait) với circular mask ôm tròn khuôn mặt; icon sao `icon_star` và icon hạt dẻ `icon_acorn` được tách nền trong suốt 100% (không còn nền gỗ vuông) và căn chính giữa 2 ô rãnh cả chiều ngang lẫn chiều dọc; số lượng 3 & 5 hiển thị nổi khối 3D với font hoạt hình `Baloo 2` to rõ.
  - **Nút Thoát / Đóng Gỗ Tròn (`close_button`):** Cố định tuyệt đối ở góc trên bên trái màn hình (`safeX ~ 90-110`, `safeY = 110`, size `76×76px`), liền kề cụm tiêu đề "VƯƠNG QUỐC LỚP 1" theo đúng quy chuẩn Rule 13, đảm bảo tính đồng nhất 100% với Màn 01 Chọn nhân vật và toàn bộ hệ thống.
  - **Ổ Khóa & Mây Hoạt Hình Trên 5 Đảo Khóa:** Ổ khóa xuất hiện to hơn 1.2 lần (84×94px) với quai khóa trong suốt; khi hover chuột **chỉ rung lắc nhẹ qua lại (loại bỏ hoàn toàn tween scale to đùng)**; 3 cụm mây to bồng bềnh `cloud_modular` nằm bên trên hòn đảo nhưng bên dưới ổ khóa; khi rê chuột vào hòn đảo (hover), **các đám mây đồng loạt co cụm lại chụm vào tâm ổ khóa (ổ khóa nằm ở chính giữa điểm thu)**; khi rê chuột ra (hover out), mây tản đều ra xung quanh.
  - **Khắc phục lỗi cắt mép (Image Clip):** Đã hoàn thiện bo tròn vòm cong tự nhiên cho đỉnh tán cây Sông Phép Trừ và mỏm đá đáy Núi Đo Lường, chấm dứt hoàn toàn hiện tượng mép phẳng lì.
  - **Typography Game Hoạt Hình Thiếu Nhi:** Toàn bộ hệ thống chữ chuyển sang font Google `Baloo 2` kết hợp `Fredoka` tròn béo, stroke viền nâu/trắng dày dặn, tương phản cao, kích thước to rõ, đậm chất game hoạt hình Chibi Storybook.
  - **Đường dẫn xem thử trực tiếp:** Truy cập [http://localhost:5174/?scene=02](http://localhost:5174/?scene=02) để trải nghiệm toàn cảnh bản đồ và [http://localhost:5174/?scene=02&view=path](http://localhost:5174/?scene=02&view=path) để vào thẳng đường đi 10 trạm chơi. Trạng thái: `implemented-awaiting-Founder-QA`.
- Mockup chỉ là style/layout reference, có thể không nhất quán. Runtime reuse canonical asset IDs/files (avatar frame, UI, actors/actions, props/tokens và background cùng context) trong shared registry xuyên Phase 1/3. Background có thể generate mới; theo [`shared-asset-screen-workflow.md`](docs/phases/shared-asset-screen-workflow.md), plan toàn phase rồi lặp missing assets → review → code màn/view → chạy server cho Founder manual QA → sửa/accept, không tạo hết assets trước code. Phase 1 có 23 IDs, gồm `00C` initial loading theo `00C_loading.png`, bootstrap nhỏ và progress thật trước 00A; Phase 3 dùng lại loader. Phase 1 tách đặc tả màn, assets và implementation; toàn bộ phase route nằm ở [`docs/phases/README.md`](docs/phases/README.md). Phase 3 có design gates inventory/flow/animation/mockup rồi lặp prompt assets → review → implementation/Founder QA theo từng màn tại [`docs/phases/phase-03-grade1-expansion/README.md`](docs/phases/phase-03-grade1-expansion/README.md). Dùng `.agents/skills/phase-workflow-navigator/SKILL.md` để đọc đúng tài liệu theo phase/gate, không nạp cả thư mục docs/skills.

Founder trực tiếp manual test màn vừa triển khai; không tự mở Chrome/browser hoặc gọi browser subagent khi chưa có permission rõ ràng (AGENTS Rule 8). Build/typecheck không thay thế nghiệm thu trải nghiệm.

### 4.2 Khởi chạy Backend API & Web Server (`apps/web` — Next.js Route Handlers & CMS)

Khởi chạy máy chủ Next.js cung cấp Backend API & Auth cho Game Client (từ Phase 1) và giao diện Admin CMS (Phase 2):

```bash
pnpm dev:web
```

- Máy chủ Next.js sẽ khởi động tại: `http://localhost:3000` (cung cấp API endpoints `/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts`, Admin Dashboard, CMS & OCR upload).

### 4.2.1 Khởi chạy OCR Worker Xử Lý Đề Thi (`worker:documents`)

Khi nạp đề thi thật (PDF, DOCX, ảnh) trên trang `/documents/upload`, khởi chạy tiến trình worker để tự động bóc tách câu hỏi bằng Gemini AI OCR:

```bash
pnpm --filter @math-for-kids/web worker:documents
```

> 💡 **Cấu hình Gemini AI OCR (Lưu Database):** Admin có thể nhập và đổi `GEMINI_API_KEY` trực tiếp trên UI tại `/documents` hoặc `/documents/upload` để lưu vào DB (ưu tiên cao nhất, không cần restart server). Model mặc định là `gemini-3.5-flash-lite` (chuyển đổi linh hoạt giữa `gemini-2.5-flash`, `gemini-3.8-flash`, `gemini-2.5-pro` qua Dropdown trên UI).
> 💡 **Lưu ý cấu hình Cloudflare R2:** Bucket `math-kids-temp-docs` cần được thêm **CORS Policy** (cho phép `AllowedOrigins: ["http://localhost:3000", ...]` và `AllowedMethods: ["GET", "PUT", "HEAD"]`) để trình duyệt tải trực tiếp tệp lên mà không bị chặn lỗi mạng `Failed to fetch`. Xem chi tiết tại [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md).

### 4.3 Kiểm tra Seed Data 10 màn chơi Phase 1

Để xác nhận tính hợp lệ của toàn bộ 10 bản ghi màn chơi tạo sẵn với TypeScript schema:

```bash
pnpm validate:seed
```

Hoặc:

```bash
node scripts/validate-seed.cjs
```

- Kết quả mong đợi: `✅ ALL 10 PREBUILT LEVELS PASSED SCHEMA VALIDATION!` với đầy đủ phân bổ (4 Mức 1, 4 Mức 2, 2 Mức 3).

### 4.4 Tự Động Hóa Tạo Game Assets Hàng Loạt (`scripts/batch-generate-assets.py`)

Script chuyên dụng hỗ trợ tạo hàng loạt assets game theo đúng Art Bible Chibi Storybook viền nâu `#5C3D2E`, tự động bóc tách nền Alpha trong suốt và đăng ký manifest cho tất cả các màn hình (Phase 1 & Phase 3):

- **Xem danh mục asset các màn:**
  ```bash
  python3 scripts/batch-generate-assets.py --list
  ```
- **Chạy thử nghiệm (Dry Run) kiểm tra prompt & thư mục (không tốn quota):**
  ```bash
  python3 scripts/batch-generate-assets.py --screen 00C --dry-run
  ```
- **Sinh asset thật qua Google Gemini Imagen 3 hoặc OpenAI DALL-E 3:**
  ```bash
  export GEMINI_API_KEY="AIzaSy..."   # Hoặc export OPENAI_API_KEY="sk-..."
  python3 scripts/batch-generate-assets.py --screen 00C
  ```

### 4.5 Kiểm tra Typecheck toàn bộ Monorepo

```bash
pnpm typecheck
```

---

## 🔑 5. Cấu Hình Biến Môi Trường (Environment Variables)

Dự án cung cấp sẵn file mẫu [`.env.example`](.env.example). Tạo file `.env` tại thư mục gốc:

```bash
cp .env.example .env
```

Toàn bộ dịch vụ dưới đây **đều sử dụng gói Miễn Phí (Free Tier)**, không phát sinh chi phí cho phạm vi phát triển hiện tại:

```env
# 1. Google Cloud Text-to-Speech (legacy — runtime mới không dùng)
GOOGLE_CLOUD_PROJECT_ID=your-project-id
VOICE_WORKER_URL=http://127.0.0.1:8000
VOICE_WORKER_TOKEN=
# Google TTS key cũ không cần cho runtime mới

# 2. Xác thực Google OAuth & Better Auth (Cần cho đăng nhập gia đình qua Next.js Route Handlers trong apps/web)
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-your-google-client-secret
BETTER_AUTH_SECRET=your-random-32-character-secret-key
BETTER_AUTH_URL=http://localhost:3000

# 3. Cơ sở dữ liệu Neon Postgres (Lưu attempts, tiến độ, tài khoản — Cần cho Phase 1)
DATABASE_URL=postgres://user:password@ep-xyz-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require

# 4. Cloudflare R2 (Lưu file đề thi tạm thời trong Phase 2 — Phase 1 chưa cần)
R2_ACCOUNT_ID=your-r2-account-id
R2_ACCESS_KEY_ID=your-access-key-id
R2_SECRET_ACCESS_KEY=your-secret-access-key
R2_BUCKET_NAME=math-kids-temp-docs
```

---

### 📖 Hướng Dẫn Từng Bước Lấy Thông Số & Đường Dẫn Đăng Ký (Chi Tiết 100%)

#### 🟢 5.1 Audio mặc định browser — quyết định 02/10/2026

Founder chọn giọng sẵn có của browser/thiết bị để ưu tiên phản hồi ngay, không chờ tổng hợp cloud trên đường phát. Runtime đọc đúng câu hỏi thực tế, kể cả Chơi lại thay số. Chất lượng/giọng tùy browser/OS; không cam kết 0ms, natural hoặc cùng giọng trên mọi máy. **Tiếng Việt natural với phản hồi tức thì chưa giải được:** [AUDIO-001 OPEN](docs/phases/phase-02-admin-platform/open-issues.md#audio-001).

Source default Edge OFF/browser ON; config DB/last-known-good có thể khác, chưa xác minh deployment trong lượt docs này. `/settings/voice` đã restyle theo [plan Admin UI cuối](docs/phases/phase-02-admin-platform/admin-ui-redesign-plan.md), giữ nhãn giới hạn và trạng thái thực từ API. Không tự bật provider/publish config. [Hướng dẫn](SETUP_AND_DEPLOYMENT.md#vietnamese-voice-worker).

---

#### 🟢 5.2 Google OAuth 2.0 & Better Auth Secret (Cần cho Đăng nhập Phụ huynh)

_Cho phép cha mẹ đăng nhập 1-chạm bằng tài khoản Google để đồng bộ tiến trình học tập của con qua Next.js Route Handlers trong `apps/web`._

1. **Truy cập:** [Google Cloud Console - Credentials](https://console.cloud.google.com/apis/credentials) (dùng Google Cloud project của anh).
2. **Thiết lập OAuth consent screen:**
   - Vào **APIs & Services** $\rightarrow$ **OAuth consent screen** $\rightarrow$ Chọn User Type là **External** $\rightarrow$ Bấm **Create**.
   - Điền thông tin cơ bản:
     - **App name:** `Math for Kids`
     - **User support email:** (email Google của bạn)
     - **Developer contact information:** (email của bạn)
   - Bấm **Save and Continue** qua các bước Scopes $\rightarrow$ Bấm **Back to Dashboard**.
3. **Tạo OAuth Client ID:**
   - Vào mục **Credentials** $\rightarrow$ Bấm **"+ CREATE CREDENTIALS"** $\rightarrow$ Chọn **"OAuth client ID"**.
   - **Application type:** Chọn **Web application**.
   - **Name:** `Math for Kids Web Client`.
   - **Authorized JavaScript origins (Nguồn được phép):**
     - `http://localhost:5173` (Game Client Vite)
     - `http://localhost:3000` (Next.js Backend API & Route Handlers)
   - **Authorized redirect URIs (URI chuyển hướng):**
     - `http://localhost:3000/api/auth/callback/google`
   - Bấm **CREATE**.
4. **Lấy Client ID & Secret:**
   - Cửa sổ bật lên hiển thị:
     - **Client ID** (dạng `xxx.apps.googleusercontent.com`) $\rightarrow$ Dán vào `GOOGLE_CLIENT_ID`.
     - **Client Secret** (dạng `GOCSPX-xxx`) $\rightarrow$ Dán vào `GOOGLE_CLIENT_SECRET`.
5. **Tạo `BETTER_AUTH_SECRET`:**
   - Mở terminal và chạy lệnh:
     ```bash
     openssl rand -base64 32
     ```
   - Copy chuỗi kết quả (32 ký tự ngẫu nhiên) dán vào `BETTER_AUTH_SECRET`.
   - Cấu hình `BETTER_AUTH_URL=http://localhost:3000` trỏ vào Next.js Route Handlers trong `apps/web`.

---

#### 🟢 5.3 Cơ Sở Dữ Liệu Neon Postgres (Cần cho Phase 1 — Lưu attempts, sao, tiến độ)

_Serverless Postgres miễn phí vĩnh viễn (Free Tier: 0.5 GiB lưu trữ, không giới hạn số lượng truy vấn, tự động co giãn)._

1. **Truy cập:** [Neon.tech](https://neon.tech/) $\rightarrow$ Bấm **"Sign Up"** (đăng nhập nhanh bằng GitHub hoặc Google).
2. **Khởi tạo Database Project:**
   - Bấm nút **"Create project"**.
   - **Name:** `math-for-kids`.
   - **Region:** Chọn `ap-southeast-1` (Singapore) để có độ trễ mạng thấp nhất tới người dùng Việt Nam.
   - Bấm **"Create Project"**.
3. **Lấy Connection String (`DATABASE_URL`):**
   - Ngay tại trang Dashboard chính, tìm khung **"Connection Details"**.
   - Chọn dropdown: **Connection string** hoặc **Node.js** (đảm bảo đã bật nút `Pooled connection` nếu dùng serverless).
   - Copy chuỗi kết nối đầy đủ dạng:
     ```text
     postgres://neondb_owner:npg_xxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
     ```
   - Dán toàn bộ chuỗi này vào biến `DATABASE_URL`.

---

#### 🟡 5.4 Cloudflare R2 Object Storage (CHỈ CẦN KHI TRIỂN KHAI PHASE 2 — Nạp đề thi)

_Lưu trữ tệp trường học tải lên tạm thời (PDF/DOCX/Ảnh) để AI trích xuất câu hỏi; miễn phí 10 GB lưu trữ và 0đ phí tải ra (Zero egress). **Phase 1 dùng 10 game tạo sẵn nên chưa cần cấu hình ngay**._

1. **Truy cập:** [Cloudflare Dashboard](https://dash.cloudflare.com/) và đăng nhập/đăng ký tài khoản miễn phí.
2. **Tạo R2 Bucket:**
   - Ở thanh điều hướng bên trái, chọn **R2 Object Storage**.
   - Bấm **"Create bucket"** $\rightarrow$ Đặt tên: `math-kids-temp-docs` $\rightarrow$ Bấm **Create Bucket**.
   - Tên này chính là **`R2_BUCKET_NAME`**.
3. **Lấy Account ID (`R2_ACCOUNT_ID`):**
   - Tại trang tổng quan R2, nhìn sang cột bên phải mục **Account Details**, copy chuỗi **Account ID** (32 ký tự hex) dán vào `R2_ACCOUNT_ID`.
4. **Tạo API Token (`R2_ACCESS_KEY_ID` & `R2_SECRET_ACCESS_KEY`):**
   - Tại trang R2, bấm vào liên kết **"Manage R2 API Tokens"** ở cột bên phải.
   - Bấm **"Create API token"**.
   - **Token name:** `math-kids-r2-token`.
   - **Permissions:** Chọn **Object Read & Write**.
   - Bấm **"Create API Token"** ở cuối trang.
   - Cloudflare sẽ hiển thị 1 lần duy nhất:
     - **Access Key ID** $\rightarrow$ Dán vào `R2_ACCESS_KEY_ID`.
     - **Secret Access Key** $\rightarrow$ Dán vào `R2_SECRET_ACCESS_KEY`.

---

## 🗺️ 6. Lộ Trình Triển Khai (Roadmap Overview)

|  Giai Đoạn  | Tên Giai Đoạn                      | Trọng Tâm Triển Khai                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |               Trạng Thái               |
| :---------: | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------: |
| **Phase 0** | **Thiết Kế & Hạ Tầng Skill**       | Khởi tạo Monorepo, khóa `pnpm-lock.yaml`, xác thực schema & seed data, hoàn tất 9/9 Golden References (5 màn cảnh + 4 sheet rời), cấu hình TS sạch 100%, 4 bài smoke test mẫu.                                                                                                                                                                                                                                                                                                            | ✅ **Hoàn tất 100% — Đã qua Cổng R.1** |
| **Phase 1** | **Vertical Slice / Core Game MVP** | 23 client IDs, 10 seed + 03D practice, 3 selectable heroes/9 locked, 3 child profiles; roster/map/gameplay/result/mailbox/closet/journal/settings/offline delivered. Map/closet fixes accepted; existing providers keep recorded configuration/integration evidence riêng. | ✅ **DONE — Founder 01/10/2026** |
| **Phase 2** | **Admin CMS, School Ingestion & Exam Inbox** | Admin CMS (Dashboard /dashboard, Kho Game /games, Cây kỹ năng /curriculum, Pipeline OCR /documents, Học viên /users, Soạn & Phát Đề Thi /exams), Hòm thư Màn 05 Tab Đề Thi, Trang Exam Level Path Màn 05A chuyên biệt, Vercel Monorepo CI/CD tách biệt 2 projects. | 🟡 **UI/runtime đã code; deployment và Founder QA pending** |
| **Phase 3** | **Mở Rộng Trò Chơi Bổ Trợ Toán Lớp 1** | 111 node curated, 35 hồ sơ draft, thử đủ 33 công thức; gameplay toàn catalog → Admin manual QA → mapping → từng đảo. Giữ backward compatibility Forest và asset review/Founder QA từng màn. | ⏳ **3.B đang triển khai** |
| **Phase 4** | **Mở Rộng Lớp 2 Đến Lớp 5**        | Mở rộng 4 hòn đảo Lớp 2–5 trên Bản đồ thế giới; kế thừa Core Game Engine và Pipeline.                                                                                                                                                                                                                                                                                                                                                                                                     |        ⏳ **Kế hoạch dài hạn**         |

> **Lưu ý kiểm thử Phase 1 khi chưa cấu hình `.env` thật:**
>
> - Khi thiếu credentials, game giữ hồ sơ và lịch sử local để chơi thử. API auth trả 503 và API hồ sơ/sync yêu cầu phiên gia đình thật; không trả phiên Google hoặc tiến độ đám mây giả.
> - Game Client chạy bằng `pnpm dev:game`; `pnpm dev:web` cung cấp API. Đồng bộ cần Google OAuth, Better Auth secret và `DATABASE_URL` thật. `pnpm --filter @math-for-kids/web db:migrate` tạo schema Better Auth + game bằng các biến môi trường đã export; chưa chạy migration trên Neon trong workspace này. API dùng cookie cùng origin qua proxy `/api`, kiểm tra quyền sở hữu hồ sơ và ledger thưởng idempotent.
> - Màn đếm/khen thưởng dùng atlas chữ số canonical (1 có đầu xiên/chân, 4 mở, 7 không gạch ngang), đã agent review; Founder visual QA và đối chiếu chuẩn SGK vẫn còn mở. Các màn cũ chưa được thay đồng loạt.

---

## 📜 7. Quy Tắc Bắt Buộc Khi Cập Nhật Dự Án (Documentation Update Rule)

> ⚠️ **BẮT BUỘC CHO TẤT CẢ DEVELOPERS VÀ AI AGENTS (ANTIGRAVITY):**
>
> Bất cứ khi nào có thay đổi, bổ sung hoặc điều chỉnh liên quan đến:
>
> 1. **Cấu trúc thư mục, packages hoặc dependencies** (thêm/sửa script, thêm package, nâng cấp thư viện...).
> 2. **Lệnh khởi chạy, biến môi trường hoặc cách cấu hình dự án (thêm/sửa/xóa biến ENV cho tính năng mới hoặc môi trường chạy)**: BẮT BUỘC cập nhật đồng thời cả `.env.example`, `SETUP_AND_DEPLOYMENT.md` và `README.md`.
> 3. **Phân kỳ tính năng, tiến độ Phase hoặc nghiệm thu các Cổng Quyết Định (Gates)**.
> 4. **Bổ sung màn hình game mới hoặc luồng điều hướng mới**.
> 5. **Đọc tài liệu theo phase/gate:** Bắt đầu từ `phase-workflow-navigator`, `docs/phases/README.md` và package README/file của phase đích; tra các heading/screen IDs liên quan trong Master Plan/Full Screen Flow và chỉ nạp skill chuyên môn cần cho việc đang làm. Không đọc toàn bộ `docs/` và mọi skill mặc định. Giữ đúng scope/approval, kiểm tra nguồn khi có mâu thuẫn và tuân thủ Art Bible khi làm art/game.
> 6. **Cấm Tự Tiện Chạy Trình Duyệt / Chrome Test (No Autonomous Browser Testing):** AI Agent TUYỆT ĐỐI KHÔNG được tự ý mở browser subagent hay Chrome để test tự động khi chưa có sự cho phép rõ ràng từ Founder. Quá trình kiểm thử do Founder tự thao tác manual test trên màn hình thực tế và gửi ảnh phản hồi lỗi/góp ý.
> 7. **Ưu Tiên Tái Sử Dụng & Tạo Mới Bằng AI Khi Thiếu (Zero Mockup Crop Rule):** Kiểm tra kho asset dùng chung trước; nếu chưa có hoặc không gắn vào được thì BẮT BUỘC phải đọc kỹ file `.md` trong `docs/` và tạo mới 100% bằng AI generator (`scripts/batch-generate-assets.py` hoặc AI tool) chuẩn Chibi Storybook viền nâu `#5C3D2E`, zero text, zero lock in sẵn, tách nền Alpha sạch sẽ. TUYỆT ĐỐI KHÔNG ĐƯỢC crop, slice, tách nền hay lấy pixel từ ảnh mockup trong `docs/ui-mockups/*.png` làm runtime asset (tránh dính chữ tiếng Anh, dính khóa in sẵn, vỡ viền).
> 8. **Quy Tắc Bảo Mật Tuyệt Đối & Cấm Đọc File ENV / Dữ Liệu Nhạy Cảm (Absolute Zero ENV & Secret Reading Rule):** AI Agent TUYỆT ĐỐI KHÔNG ĐƯỢC đọc, mở (`view_file`), tìm kiếm (`grep_search`), in ra log (`run_command` với cat, head, tail, echo...) hay trích xuất nội dung từ bất kỳ file biến môi trường nào (`.env`, `.env.local`, `.env.development`, `.env.production`, `.env.test`, `.env.*`) cũng như bất kỳ file nào chứa dữ liệu nhạy cảm (secret keys, API tokens, mật khẩu, certificates, DB connection strings). Bất cứ khi nào cần kiểm tra cấu hình hoặc giá trị biến môi trường, AI Agent BẮT BUỘC PHẢI hỏi Founder và tạo ô input/prompt rõ ràng để Founder tự tay nhập liệu hoặc cung cấp.
>
> 👉 **BẮT BUỘC PHẢI ĐỒNG BỘ VÀ CẬP NHẬT TRỰC TIẾP VÀO CẢ FILE `README.md` VÀ `SETUP_AND_DEPLOYMENT.md` NGAY TRONG LƯỢT THAO TÁC ĐÓ.**  
> Tuyệt đối không để xảy ra tình trạng code đã thay đổi nhưng hướng dẫn cấu hình sai lệch hoặc thiếu biến môi trường.

**Kiểm chứng Region Path 01/10/2026:** TypeScript, production build, 10/10 seed validation và headless interaction checks PASS; HTTP dev entry trả 200. Chưa chạy browser/visual QA tự động.

**Lượt batch 01/10/2026:** `?scene=03C&level=nf_004` / `nf_007` và `?scene=03A&level=nf_005` / `nf_006` trên http://localhost:5174 là entry kiểm tra dev; vẫn áp dụng khóa tiến độ thật. `node scripts/check-lesson-loop.cjs` kiểm tra seed, thao tác bắt buộc, retry, chống lặp và thưởng. Không dùng browser test tự động.

**Audio configuration — 02/10/2026:** browser/Web Speech là default theo Founder, ưu tiên phản hồi ngay; natural tiếng Việt + phản hồi tức thì còn [AUDIO-001 OPEN](docs/phases/phase-02-admin-platform/open-issues.md#audio-001). Edge/cache/config APIs hiện có giữ cho tùy chọn/thử nghiệm; không lấy cache lookup làm latency end-to-end. Không thay ENV/config DB trong lượt docs này; mute/unlock/cancel theo lifecycle được giữ.

**Scope nhân vật được Founder chốt lại 01/10/2026:** 3 selectable MVP (Bo/Miu/Dino), 9 locked future identities; server profile validation and client selection reject locked IDs. 05 mailbox now uses actual incorrect-question history and independent mailbox/letter/3 encouragement poses, linked from map. Quest logic/typecheck pass; accepted remediation now pays 60 acorns with proof-based, idempotent client/server ledgers. All 10 seeded gameplay mechanics and nf_008 supplemental sorting now have implementations and headless checks; historical interim status superseded by Founder Phase1 DONE confirmation 01/10/2026.

**06 closet implementation (01/10/2026):** Independent attic/pedestal, 4 wearable angle families and turn poses for all 3 MVP heroes. Canvas preview/undo, four-angle swipe/keyboard, purchase/equip and per-slot ownership work; prices are central runtime data (hat 30 acorns, Dino bag 60 acorns, wings 6 stars, cat headband 3 stars). Atomic server purchase debits its own balance, preserves progress and rejects unowned/insufficient purchases; offline intents are persisted. Headless closet checks and game typecheck pass. Founder visual fit review and real Neon/auth checks remain pending.

**01 scoped completion (01/10/2026):** 3 selectable canonical heroes + all 9 locked catalog IDs, six cards per page; independent blink/greet strips for each MVP hero preserve approved identity. Nameplates reuse canonical PNG art, model frames keep aspect ratio and feet anchored; duplicate start and stale-page blink callbacks are guarded. `node scripts/check-character-selection.cjs` and game typecheck pass; Founder visual QA pending.

**07 journal implementation (01/10/2026):** Chosen hero, nickname, real currency/badge, actual weekly active duration and first-attempt cognitive-level outcomes; paged original wrong-question retry, no fake chart or mastery percentage. Independent book/cover/page-turn assets; avatar frame reuses canonical selection card. Map avatar opens journal. IndexedDB now separately retains attempts and pending acknowledgements, while owned cloud history has a session-protected read endpoint. Headless journal checks and game typecheck pass; visual/cloud QA pending.

## Kiểm tra regression baseline Phase 1 đã DONE

- `pnpm dev:game`: game tại `http://localhost:5174/`; `pnpm dev:web`: API tại port 3000 (Vite proxy cùng origin). Không tự mở Chrome để test.
- `pnpm typecheck`, `pnpm build:game`, `pnpm check:phase1`: validator 10 seed, các scene/model/reward/auth-gate/queue và service worker production; bài cache cần build trước. Các fixture headless không xác nhận mỹ thuật trên thiết bị.
- `pnpm --filter @math-for-kids/web db:migrate`: tạo schema Better Auth + game trong database đã cấu hình. Cần `.env` thật; không dùng auth giả. Backend giữ ownership, immutable event IDs, reward/quest/purchase một lần và chỉ cấp thưởng với proof từ đáp án.
- `pnpm generate:voice --dry-run` / `pnpm generate:voice`: liệt kê/làm ấm cache các lời đọc cố định qua policy đang publish; không đọc ENV, không tạo video/MP3 câu hỏi seed. `--api-origin=https://api.example.com` chọn server.
- `pnpm voice:setup`, `pnpm voice:start`, `pnpm voice:benchmark`, `pnpm check:voice`, `pnpm prepare:map-assets`: worker, số đo, regression và derivative ảnh đảo xám.
- Production có service worker theo revision: shell và font tiếng Việt local (SIL OFL) được cache; khi vào bản đồ tải nền art dùng chung và action của hero hiện chọn. Chỉ xác nhận pack offline sẵn sàng sau toàn bộ fetch thành công; `/api/*`, cookies và session không cache. Port dev không bật SW; kiểm tra offline PWA trên bản build/preview.
- Điểm review: `?scene=05`, `?scene=06`, `?scene=07`, `?scene=08`; gameplay `?scene=03A/03B/03C/03D/03E/03F/03G&level=nf_xxx` vẫn giữ khóa tiến độ. Pause qua bánh răng/Escape; 20B/20C/20D theo trạng thái thật.

**Founder review implementation 01/10/2026:** ba save slots là ba `childId` độc lập (model có thể trùng); Google roster `/api/child-profiles`, guest `math_kids_profile_roster_v1`, migration backup và queues/history owner scoped. Schema cần migration trên DB được cấu hình bằng `pnpm --filter @math-for-kids/web db:migrate`; lượt này không chạy live DB. `autoHints` mặc định OFF, `showLevelRequirements` ON, toggle theo thiết bị. Chơi mới ở 10 trạm dùng shared deterministic generator/version/seed, retry giữ instance, practice 0 currency/unlock/quest và history riêng; supplemental 03D có random sequence nhưng không assessment giả. Kiểm tra `pnpm check:phase1` bổ sung roster/import/sync và 256 seed × 10 practice templates. Typecheck/game+web builds/headless PASS; server review [game](http://localhost:5174/). [Plan §12](docs/phases/phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026) ghi contract, assets/prompts và giới hạn manual/integration.

**00A visual feedback — 01/10/2026:** Founder yêu cầu bảng/nút nhỏ lại và lâu đài dễ thấy. Reuse toàn bộ asset hiện có, không có gap generation. Bảng 720×400 → 576×320, y210 →170, chữ/word-wrap chỉnh theo bảng. BẮT ĐẦU 380×255 →304×204, nhích xuống y=0.86h; hitbox 304×160 giữ rộng. Lâu đài 0.23w →0.34w (cap 0.68h), giữ tỉ lệ và chân tại endpoint (0.56w,0.735h). Create/resize dùng chung layout constants; tách lâu đài khỏi nút che phía trước. Typecheck/build kiểm tra; visual acceptance chờ Founder manual xem, không tự mở browser.

**Founder correction 01/10/2026 — roster/requirements:** card hồ sơ chừa khoảng trống cho tiêu đề, tên và tiến trình; Back/“Bạn đã lưu” từ Tạo mới quay về roster với `newProfile:false`, không thay dữ liệu. Path không có bảng/nút Chơi/Chơi mới/Luyện tiếp; chạm node mở vào gameplay sau hop. Khung yêu cầu dùng chung nằm trong 03–03G, bật/tắt live. Chơi lại tạo bài luyện mới chỉ sau hoàn thành; retry câu sai giữ nguyên seed. Phase 3 kế thừa. Không có asset gap mới; pending Founder manual review tại [game](http://localhost:5174/).

Kiểm chứng correction: `pnpm typecheck`, `pnpm check:phase1`, `pnpm build:game` và `git diff --check` PASS; game server HTTP 200. Headless đã kiểm Back không đổi roster, direct-entry sau hop, replay seed mới sau completion, requirements toggle live. Bố cục thực tế chờ Founder manual QA, không tự mở browser.

**03F Chơi lại — asset gap fix 01/10/2026:** ô đen viền xanh do generator random tam giác/chữ nhật nhưng trước đó chỉ có socket tròn/vuông. Đã tạo hai PNG alpha `socket_triangle`, `socket_rectangle` bằng built-in image_gen, lưu chung ở `apps/game/public/assets/shared/props/puzzle/` với exact prompt sidecar; cập nhật hai manifests, preload cả bốn sockets, căn kích thước socket/token trong cánh cổng và sau resize. Headless kiểm cold preload/file/render cho 10 gameplay practice scenes và cả 6 cặp/12 thứ tự puzzle. Phase 3 reuse family. Founder manual visual QA tại localhost:5174 vẫn pending.

Kiểm chứng asset replay fix: typecheck, toàn bộ `check:phase1`, game build và whitespace check PASS; hai PNG mới trả HTTP 200 trên server review. Không mở browser; Founder nghiệm thu hình thực tế.

Founder tinh chỉnh roster 01/10/2026: hạ chân actor trong card từ y510 xuống y535 (25px game coordinates), giữ chiều cao 245px để tóc cách mép trên và chân vẫn cách tên. Áp dụng mọi model/hồ sơ và khi redraw/resize; reuse asset, không art gap mới. Chờ Founder manual visual QA.

Founder tinh chỉnh 03 counter 01/10/2026: glyph đếm neo y282, giữa phần thân gỗ của bảng y270 (dây/lá làm tâm texture cao hơn tâm thân bảng). Áp dụng lúc khởi tạo, mỗi lần đếm và resize, không chỉ số 0. Reuse canonical number_glyphs/wooden_sign, không asset gap mới; visual chờ Founder xem.

Founder tinh chỉnh rectangle fit 01/10/2026: khối chữ nhật khi ghép dùng kích thước 174×49px theo lòng ổ thay vì scale chỉ theo chiều cao; hình ở khay dùng cùng tỉ lệ. Tween snap giữ riêng scaleX/scaleY, filled redraw/resize reuse cùng helper. Không tạo asset mới; visual chờ Founder xem.

**Founder correction 01/10/2026 — 03A/03C và completion feedback:** cân 03C (nf004/nf007, campaign/practice) bắt đầu ngang; sai không nghiêng, đúng mới nghiêng về bên lớn hơn, dấu bằng giữ ngang; dịch toàn bộ cụm cân bập bênh xuống 90px (chân đế `y: 630`, thanh đòn `y: 400`, đĩa cân `y: 730`, nút trả lời `y: 850`/ô thả dấu `y: 730` và các phím dấu `y: 925`) để đỉnh cột cân không bị bảng gỗ tiêu đề che lấp và tận dụng khoảng trống thoáng đãng bên dưới. 03A giảm rổ chính 260→190px, tăng quả trong rổ 62→84px; nhận drag release trong toàn thân rổ 360×210 thay vì radius50 quanh quả, operand phép tính vẫn giữ nhưng bỏ mọi running subtotal dưới rổ. Phép trừ dùng rổ nhỏ cạnh tay thỏ để nhận cà rốt, không đặt dưới chân; redraw/resize giữ lượng đã di chuyển. Reuse canonical props/actors, không asset gap mới.


**Founder correction 01/10/2026 — Roster limit & Avatar portrait tuning:**
- **Chặn vào màn tạo nhân vật khi đủ 3 bạn:** `CharacterSelectScene` kiểm tra giới hạn 3 hồ sơ (`savedProfiles.length >= 3`); nếu đã đủ 3 bạn thì tuyệt đối không vào form tạo nhân vật mới, tự động điều hướng sang màn danh sách 3 bạn đã lưu (`drawRoster`). Nút "Thêm bạn chơi" bị làm mờ và hiển thị thông báo "Đã đủ 3 bạn. Xóa một bạn để thêm nhé.".
- **Điều hướng Back từ màn các đảo (WorldMapScene):** Nút Close gỗ Chibi góc trên bên trái khi ở góc nhìn đảo (`world-overview`) điều hướng về `CharacterSelectScene` kèm `{ newProfile: false }`, quay về màn 3 nhân vật đã lưu thay vì tạo mới.
- **Canh chỉnh Avatar Bé Bo trong khung tròn HUD gỗ:** Bổ sung cơ chế tinh chỉnh riêng (`portraitTuning`) theo từng nhân vật trong `WorldMapScene`. Bé Bo (`chibi_bo_superman`) được dịch sang phải `dx: +9px`, dịch lên `dy: -2px` và xoay nhẹ `angle: +2°` để khuôn mặt và ánh mắt nằm ngay ngắn, chính giữa tâm khung tròn gỗ mà hoàn toàn không ảnh hưởng đến tọa độ chuẩn của Bé Miu (`chibi_miu_cat`) và Bé Dino (`chibi_dino`).
- **Canh chỉnh bố cục Sổ nhật ký (`AdventureJournalScene`):** Bảng báo cáo 3 mức độ nhận thức ở trang phải được tái cấu trúc dạng cột rõ ràng (Mức độ nhận thức, Đã đúng, Đã luyện); thời gian học tuần canh chỉnh liền mạch; phần chân trang làm lại câu sai được chuyển đổi sang chuẩn phong cách Thư nhiệm vụ / Hòm thư (`RemediationQuestScene`) tinh gọn: hàng điều hướng gồm nút gỗ `[ Trước ]` và `[ Tiếp ]` (`cta_play_plate` 50px) kẹp giữa là chữ "TRẠM" và số trạm Chibi hiển thị qua `numberDisplay` (không kèm icon hạt sồi/sao gây rối mắt), bên dưới là nút gỗ `[ LÀM LẠI CÂU SAI ]` (58px) dóng chuẩn tâm trang sách; trang trái dùng thuật toán tính khoảng cách động (`drawStatPair`) chừa chính xác 12px giữa icon và các chữ số 2-3 chữ số, cách nhau 66px giữa cụm Sao và Hạt sồi; nút Close đặt đúng tọa độ an toàn Rule 12.
- **Thoát trực tiếp từ màn chơi về Bản đồ (`TapCountScene`, `LessonScene`, `PuzzleGateScene`, `SortingEggsScene`):** Nút tròn đóng gỗ Chibi `(X)` (`close_button`) và phím Escape trong tất cả các màn gameplay nay sẽ trực tiếp thoát về Bản đồ thế giới (`WorldMapScene` với `{ view: 'region-level-path' }`) thay vì bật popup cài đặt/tạm dừng "NGHỈ MỘT CHÚT" (`openPause`). Nút bánh răng cài đặt trên góc phải (`pause_gear`) vẫn hoạt động độc lập cho phụ huynh/bé khi cần tinh chỉnh âm lượng.
- **Canh chỉnh bố cục Cài đặt gia đình (`FamilySettingsScene`):** Tên nhân vật (Bé Bo/Miu/Dino) được dời lên trên đầu nhân vật, thẳng hàng với biểu tượng khiên bảo vệ; 5 nút gạt toggle ở cột phải được thu gọn chiều cao track từ 105px xuống 80px và dãn cách 96px, tạo khoảng hở rõ ràng 16px giữa các nút thay vì dính liền mép nhau; dòng chữ lưu ý "Hành trình thuộc về gia đình. Chỉ cha mẹ đổi quyền vượt cấp." được đưa từ mép viền đáy khung lên nằm ngay ngắn dưới chân nhân vật; nút Close tuân thủ chuẩn Rule 12 ở góc trên bên trái.


03–03G dùng completion gate: chờ các tween hữu hạn của phản hồi kết thúc, tối thiểu 900ms hiển thị phản hồi và thêm 500ms giữ kết quả; reduced motion giữ kết quả 600+200ms không cần đợi tween. Các vòng idle không chặn gate. 03B đợi cả chuỗi nhảy/đáp/dust, 03E đợi FX, 03G đợi log/badge; 03F đợi token settle rồi mở cổng, 03D chỉ mở nút replay sau feedback. Pause giữ nguyên timer/tween; resize trong feedback không hủy tween gây chuyển sớm; bật reduced motion gỡ việc chờ motion an toàn. Không thay đổi score/reward/retry/seed hay chosenAvatarId. Visual acceptance chờ Founder manual QA.

Validation completion/basket/scale correction: `pnpm typecheck`, `pnpm check:phase1`, `pnpm build:game`, whitespace check PASS; thêm regression neutral/wrong tilt, finite callback + hold trước navigation, thả ở mép rổ, không subtotal, resize/reduced-motion/shutdown. Sau static reduced-motion gate adjustment, targeted puzzle checks PASS. Server HTTP 200 tại localhost:5174. Visual pending Founder; không browser automation.

## 🚀 8. Triển Khai Vercel Monorepo (Production Deployment)

Dự án áp dụng mô hình kiến trúc phân tách 2 Vercel Projects độc lập từ cùng 1 Monorepo repository GitHub (`trudyan141/MathElementary`):

| Dự án Vercel | Phân Hệ | Công Nghệ | Vercel Root Directory | Production URL |
| :--- | :--- | :--- | :--- | :--- |
| **`math-elementary-game`** | Game Client (Bé & Gia Đình) | Vite + Phaser 4.2.1 (Static SPA) | `apps/game` | [https://math-elementary-game.vercel.app](https://math-elementary-game.vercel.app) |
| **`math-elementary-web`** | Backend API & Admin CMS | Next.js 14 App Router + Route Handlers | `apps/web` | [https://math-elementary-web.vercel.app](https://math-elementary-web.vercel.app) |

### Lợi ích của kiến trúc tách rời 2 Projects:
1. **Bảo mật tuyệt đối (Zero ENV Leak):** Game Client là Single Page Application tĩnh, hoàn toàn không chứa và không thể truy cập các biến môi trường nhạy cảm (`DATABASE_URL`, `BETTER_AUTH_SECRET`, `R2_SECRET_ACCESS_KEY`).
2. **Hiệu năng & Tối ưu chi phí:** Game Client được phân phối trực tiếp từ Vercel Global Edge CDN, tải cực nhanh, không tiêu tốn tài nguyên Serverless Function. Web/API Serverless chỉ kích hoạt khi có request backend.
3. **Độc lập Build & Deploy:** Sử dụng script lọc thay đổi (`scripts/ignore-build-game.sh` và `scripts/ignore-build-web.sh`), khi commit chỉ chạm vào thư mục game thì Vercel Web sẽ tự động bỏ qua build (và ngược lại), tiết kiệm 100% thời gian chờ và quota build Vercel.

### Cấu hình biến môi trường trên Vercel Dashboard:
- **Project `math-elementary-game`:**
  - `VITE_API_BASE_URL`: URL phân hệ Web; bỏ trống để dùng proxy `/api/*` cùng origin.
- **Project `math-elementary-web`:**
  - `DATABASE_URL`: Connection string Neon Postgres.
  - `BETTER_AUTH_SECRET`: Khóa bí mật Better Auth 32 ký tự.
  - `BETTER_AUTH_URL`: `https://math-elementary-web.vercel.app`.
  - `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: Khóa Google Cloud OAuth.
  - `VOICE_WORKER_URL` & `VOICE_WORKER_TOKEN`: host HTTPS và token riêng của speech worker; Google TTS key không dùng trong runtime mới.
  - `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`: Cloudflare R2 credentials.

**Production API origin:** `GAME_ORIGIN` là danh sách origin game chính xác, phân cách bằng dấu phẩy; không chấp nhận wildcard Vercel. Proxy production cùng origin hiện có trong `apps/game/vercel.json`; `VITE_API_BASE_URL` nếu được cấu hình sẽ gọi trực tiếp backend và cần CORS/cookie tương ứng. Không thêm biến môi trường mới.

**Fix chuyển view 01/10/2026:** Scene start/restart giữ một bản sao Canvas của khung hình cũ trong lúc màn kế tiếp tải asset; chỉ bỏ sau `create`, khôi phục input và giải phóng buffer. Hai view bản đồ reveal view mới trên view cũ còn nguyên nền, hỗ trợ reduced-motion, không fade qua nền trống. `pnpm check:performance` bao gồm regression handoff/map; build production và Founder manual QA vẫn cần trước release. Không thêm/sửa biến môi trường.

**Mobile/voice implementation 01/10/2026:** bản đồ tải/dựng riêng overview/path, chỉ hero đã chọn; 5 ảnh xám derivative giữ alpha/kích thước từ canonical sprites, không xử lý filter canvas lúc create. View ẩn pause decorative tweens. Handoff giữ ảnh cũ và khóa input đến khung hình mới đầu tiên; budget decoded 96 MiB chỉ loại background riêng không còn consumer, pin active/paused/sleeping/loading. `?perf=1` thêm thời gian chuyển màn trong `window.mathKidsPerformance.snapshot()`. Giữ canvas logical1080/Phaser4.2.1; render tier/resize derivatives cần số đo và manual QA. [Báo cáo triển khai](docs/phases/phase-02-admin-platform/mobile-voice-implementation-report.md). Worker thử local: câu mới 0.48–1.30s, cache trong worker <1ms; không phải số đo trên iPhone/Pad hoặc Vercel. Trang Admin cần migration schema voice trên DB do Founder cấu hình.

CORS rollout voice: các preview `math-*.vercel.app`/`admin-math-*.vercel.app` không còn được tin chỉ vì hostname có prefix. Founder thêm domain preview thực vào `GAME_ORIGIN` (comma-separated) khi cần, ở local/Vercel rồi restart/redeploy Web. Voice yêu cầu exact configured origin hoặc same-origin, kể cả preflight. Các API cũ vẫn giữ hai hostname production cố định hiện có; không mở wildcard mới.


**Admin UI/runtime — triển khai 02/10/2026:** UI đã restyle; bốn nhóm AUTH/MFA, Canvas/publish, real OCR/purge và exam run/response đã code. Có migration bổ sung, AWS S3 SDK/tsx và script `pnpm worker:documents`; Node20+, khuyến nghị Node22. Thêm GEMINI_OCR_MODEL, GEMINI_API_KEY dùng server worker; R2_* private storage và GAME_ORIGIN sandbox theo cấu hình hiện có. Founder tự nhập key từ Cloudflare R2/Google AI Studio trên local/worker và Vercel như [SETUP](SETUP_AND_DEPLOYMENT.md). Không đọc ENV, không tự chạy migration/deploy/worker thật. [Báo cáo runtime/evidence](docs/phases/phase-02-admin-platform/runtime-integration-report.md). `pnpm check:phase2` kiểm DB cô lập; Founder manual QA/services integration pending. AUDIO-001 browser default, natural/instant OPEN.


### Bãi bỏ hoàn toàn cơ chế mã OTP/MFA nội bộ — 02/10/2026

Theo chỉ đạo trực tiếp của Founder ngày 02/10/2026, toàn bộ cơ chế đòi hỏi mã xác thực 2 lớp OTP/MFA nội bộ (vốn gây cản trở và lỗi chặn khi lưu bản nháp) đã được bãi bỏ 100%. Quyền hạn quản trị Admin và Editor được bảo đảm trực tiếp và an toàn qua hệ thống đăng nhập Google OAuth kết hợp danh sách trắng email `ADMIN_EMAILS`. Toàn bộ giao diện nút bấm OTP/MFA đã được dỡ bỏ khỏi Header và các Modal; các API ghi dữ liệu không còn chặn thao tác lưu nháp của Admin.

### Sửa lỗi Chơi thử — 02/10/2026

Lỗi truy vấn khiến bước xem game bị chặn trước đó đã được giải quyết triệt để. Start nay chỉ kiểm membership/read và đọc pinned version; không ghi DB. Ticket HMAC 30 phút dùng BETTER_AUTH_SECRET hiện có, gắn đúng user/OAuth session/version/hash/runtime. Thao tác chấp nhận và xuất bản game diễn ra mượt mà không bị gián đoạn.


### Preview lifecycle và Admin colors — 02/10/2026

Sửa lỗi khởi tạo game sau khi API start đã thành công: Phaser chưa inject scene events/load khi scene mới được constructor tạo; preview nay gắn listener trong init hook sau Systems.init. Test headless giữ events undefined trước init để tái hiện đúng lỗi, không tạo EventEmitter sớm như mock cũ. Chưa xác nhận browser render thực tế.

Notice/StatusBadge dùng đầy đủ class literal và safelist: Tailwind không còn loại mất màu severity ghép tên động. Toàn bộ Admin dùng chung lỗi rose đỏ, cảnh báo amber, thành công emerald, thông tin sky; viền trái rõ, icon đúng severity và spacing. Dashboard KPI có 4 accent, table headers nền kem, card/button/field hover đồng bộ. Preview chỉ có một vùng feedback, lỗi dừng trạng thái đang kết nối và timeout, không còn hai thông báo mâu thuẫn.

`pnpm check:admin-style` compile CSS thật và kiểm đủ 8 notice/badge variants + 4 KPI accents. Đã kiểm CSS HTTP của server local có đủ màu; không mở browser. Không thêm ENV; `.env.example` ghi chú script QA, các giá trị giữ nguyên. Game API/safeUUID có thay đổi đồng thời ngoài scope; được giữ nguyên, test loader dùng package shared-types thực.


### Form tạo game dễ hiểu — 02/10/2026

- Picker tìm theo tên/nhóm, cuộn tối đa 320px: hiện 17 mẫu biên soạn thuộc 13 mechanic runtime. Con số trên giao diện được tính trực tiếp từ `GAME_TEMPLATES` (tổng mẫu) và số mechanic duy nhất trong registry; không hardcode. Phase 3 không tự mở.
- Form hiển thị tham số đúng mẫu; compiler server tính đáp án. “Kiểm tra luật và đáp án” kiểm phạm vi, phép tính, lựa chọn và đáp án; không kiểm SGK, không thay chơi thử. Có tooltip và giải thích ba mức tư duy bằng ví dụ; mức này không phải điểm/xếp hạng bé.
- Không bắt nhập mã skill/số chủ đề. Chọn mục tiêu bằng tên từ curriculum lớp 1 của vùng; server lấy mã/chủ đề canonical. Không chọn vẫn lưu nháp/chơi thử được (`unmapped`, topic 0), không gán mặc định giả “đã đối chiếu SGK”. Publish giữ gate mục tiêu verified và preview đúng revision.
- Sau lưu chuyển thẳng sang chơi thử. Tại preview có thể bổ sung/đổi mục tiêu bằng tên: PATCH tạo revision mới, đưa về draft, giữ nguyên revision/proof/exam snapshot cũ; phải chơi thử và xác nhận revision mới. Xung đột active version trả 409, node sai vùng trả 400; ghi API vẫn author + MFA.
- Không thêm ENV hay migration. Giọng đọc browser mặc định, AUDIO-001 natural tiếng Việt + phản hồi tức thì vẫn OPEN. Không tự mở browser; Founder manual kiểm bố cục/chạm/Canvas.


### Theme shadcn và form validation — 02/10/2026

Founder yêu cầu thay toàn bộ theme Admin và cho phép components/dependencies/skill GitHub. Đã rà nguồn đang duy trì: [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin) (15.5k sao tại thời điểm rà), [Kiranism dashboard](https://github.com/Kiranism/next-shadcn-dashboard-starter) (7.1k), [shadcn-ui/ui](https://github.com/shadcn-ui/ui) (125k). Đây là mẫu tham khảo và thư viện upstream; không phải nghiên cứu thống kê toàn thị trường CMS 2026. Các pattern chọn: semantic tokens, light/dark, sidebar compact, data table, Radix keyboard tabs/tooltip, field validation. Giữ Next14/React18/Tailwind3 thay vì bê nguyên starter Next16/Tailwind4 vào source.

- Cài [skill chính thức shadcn](https://github.com/shadcn-ui/ui/tree/d75a96ab781f3d659be1ad287347d5887ce9f2fc/skills/shadcn) bằng skill-installer; có ở `~/.codex/skills/shadcn` và `.agents/skills/shadcn` cho Antigravity. Entry matches commit `d75a96ab`; [manifest hashes](docs/phases/phase-02-admin-platform/shadcn-skill-provenance.json). Upstream MIT license lưu cùng bundle và UI sources. Skill local admin-cms-ui-ux được viết lại thành project adapter, công khai đây là skill tự viết, không giả skill từ repo.
- CLI chính thức nhận diện Tailwind v3/Radix và thêm Button/Card/Tabs/Tooltip/Input/Alert/Badge/Skeleton/Field/Label/Separator vào `apps/web/src/components/ui`. `components.json` lưu aliases. Card/Alert có điều chỉnh theme/adapter; Field responsive classes chuyển từ container-v4 sang breakpoint v3. Dùng component source, không chỉ cài package rồi bỏ đó.
- Thay CSS nền tảng, bật Preflight để loại viền browser outset; bỏ style body warm và selector specificity cao. Theme slate/indigo, Inter Variable bundle local (có Vietnamese), card trắng/viền mảnh, sidebar248px/topbar68px, các trang dùng semantic surface/text/border. Chế độ tối lưu riêng `math-admin-theme` trong localStorage; không đụng game progress/audio. Native modal explicit margin:auto sau reset.
- Thay action buttons toàn Admin, KPI dùng Card, feedback dùng Alert/Badge/Skeleton. Curriculum dựng lại bằng Tabs/Card, cuộn ngang khi hẹp, tìm kỹ năng/chủ đề, technical IDs thu gọn, tỷ lệ xuất bản dùng dữ liệu thật. Tạo game từ kỹ năng truyền nodeId và prefill vùng Rừng Số Học được hỗ trợ.
- React Hook Form + Zod cho metadata tạo game, thêm kỹ năng và tạo đề; inline FieldError/aria-invalid, kiểm whitespace/độ dài/ID/số nguyên/phạm vi. Giữ constraint phần thưởng UI hiện có. Server math compiler/MFA/publish/revision gates giữ nguyên, client schema không thay server validation.
- Không thêm ENV hoặc migration. Dependencies web: Radix primitives, cva/clsx/tailwind-merge, react-hook-form/@hookform/resolvers, @fontsource-variable/inter; Zod hiện có được tái sử dụng. Local và Vercel chỉ install lockfile + build Web/redeploy source khi Founder yêu cầu; không lấy key mới cho theme. `.env.example` chỉ append comment write-only.

Files: globals.css/tailwind.config/components.json/root layout; mọi page dưới `apps/web/src/app/(admin)`, admin ui/mfa/theme-toggle, admin-query; lib utils/admin-form-schemas; UI registry sources và licenses; web package.json/pnpm-lock; check-admin-style/check-phase2; router/skills-lock/project adapter/upstream skill bundle; đồng bộ README/SETUP/phase docs. Source giữ working tree, không commit/push/deploy. Browser manual QA chưa được thực hiện theo Rule 8; không dùng build PASS để khẳng định Founder đã hài lòng thị giác.


### Phase 3 plan review và bộ tài liệu — 02/10/2026

**7 mini-game từ đề toán — đã duyệt, triển khai từng mẫu:** [Plan và handoff](docs/phases/phase-02-admin-platform/seven-new-mini-games-plan.md) giữ MG-03 đủ tam giác/vuông/chữ nhật/ngũ giác và Admin Tạo/Sửa/Chơi thử cho từng game. MG-01 “Số lớn nhất / Rổ nhiều nhất” (`select_extreme`, `03N`) đã có form thông số, runtime Canvas với animation/sound, chấm optionId/ties và practice cùng seed client-server; campaign sync/chốt màn kiểm active published version/placement/prerequisite và ledger thưởng một lần. Reuse art hiện có; không generate sprite mới ở mẫu này. Trạng thái `implemented-awaiting-Founder-QA`, còn kiểm phụ kiện/visual/audio/luồng thật; Theo yêu cầu tiếp tục, MG-02 “Số bé nhất / Rổ ít nhất” cũng đã có Tạo/Sửa/OCR review/preview thật, target min và số 0/rổ rỗng; MG-03 “Thám tử hình ghép” (`count_composite`, `03O`) cũng đã có form/preview đủ tam giác/vuông/chữ nhật/ngũ giác, geometry kiểm toán/multi-target/rectangle policy/retry/practice;3 sprites mới được generate độc lập. MG-01–07 implemented-awaiting-Founder-QA; Founder manual QA còn pending. Xem tại [Admin Tạo game](http://localhost:3000/games/new) → chọn mẫu → Lưu nháp và Chơi thử. `node scripts/check-extreme.cjs` và `node scripts/check-extreme-exam.cjs` (thêm `--minimum` kiểm riêng MG-02) kiểm logic/scene/SQL/bridge không dùng browser hoặc DB thật; Game/Web typecheck/build PASS. Không thêm ENV/dependency/migration; redeploy cả hai projects với revision `phase2-pinned-v4-categories`, chưa deploy ở lượt này.

Đã audit [plan Phase 3](docs/phases/phase-03-grade1-expansion/implementation-plan.md), thêm [64-row curriculum map + 54 kịch bản](docs/phases/phase-03-grade1-expansion/curriculum-level-map.md), [screen inventory](docs/phases/phase-03-grade1-expansion/screen-inventory.md) và các contracts/asset inventory/verification tại [README phase](docs/phases/phase-03-grade1-expansion/README.md). Đây là thay đổi tài liệu draft: chưa mở năm vùng, chưa code/generate/deploy. Theo góp ý Founder 02/10/2026, mục tiêu là trò chơi bổ trợ tạo hứng thú với toán; không yêu cầu phủ toàn bộ SGK. Nội dung được chọn, thứ tự chơi và mechanic candidates còn chờ review 03.1. Không đổi cấu hình môi trường hoặc cách triển khai. Đã bổ sung [mô tả nâng cấp bằng tiếng Việt](docs/phases/phase-03-grade1-expansion/nang-cap-mini-game-va-cau-hinh-admin.md), có cấu hình Admin, hiển thị game và cách giữ bài cũ; các nâng cấp này chưa được code.

Local/Vercel: không có script, dependency, service, migration hay biến ENV mới cho lượt lập plan; không cần key/config mới và `.env.example` không đổi. Giữ cấu hình runtime Phase 1/2 hiện có; không đọc ENV để xác minh. Khi implementation thật bổ sung config, cập nhật README/SETUP/template cùng lượt và Founder tự nhập key. Phone game landscape/rotate-state; 3 hero MVP; hints OFF/requirements ON và audio browser default 02/10 là baseline Phase 3.

**Fix Edit → Chơi thử (02/10/2026):** Sau lưu nội dung/mục tiêu hoặc đổi trạng thái game, Admin làm mới cache chi tiết đúng game và tài khoản, kể cả cache không còn được hiển thị, trước khi chuyển trang. Tránh Chơi thử dùng revision cũ trong TTL 60 giây. Không thêm biến môi trường hoặc migration; production cần build/redeploy Web. Regression headless kiểm tra cache revision và cô lập tài khoản; Founder manual QA còn pending.

Kiểm chứng fix cache: `node scripts/check-admin-edit-cache.cjs` và Web typecheck PASS. `check-performance.cjs` còn lỗi fixture ExamLevelPathScene trước phần Admin cache; chưa xác nhận toàn bộ suite PASS.

**Fix Nene đi cùng Bé ở 03B (02/10/2026):** Đổi biểu cảm khi trả lời/gợi ý giữ tọa độ và parent container của Nene; phản hồi của avatar cũng giữ parent. Dòng suối cuộn không làm Nene lệch ra khỏi màn hình khi nhảy. Không đổi asset/ENV/schema; bản production cần build/redeploy Game. Kiểm tra headless `node scripts/check-lesson-loop.cjs`; Founder visual QA pending.

**Thẻ hồ sơ chơi tiếp — 02/10/2026:** Chỉ hiển thị số màn đã chơi từ `completedLevels.length`, tổng sao và hạt sồi của từng hồ sơ; bỏ mẫu số `/10` hardcode. Không hiển thị tổng số màn/island hoặc giới hạn theo lớp. Không đổi ENV/schema; production cần build/redeploy Game.

**Xóa màn và thứ tự liên tiếp — 02/10/2026:** DELETE Admin gỡ placement, nối prerequisite, dồn `order_index` từ 1 và cập nhật số trạm trong cùng transaction; giữ blueprint/version/history IDs. Khóa thay đổi placement khi tạo/xóa để tránh trùng thứ tự. Kho game hiển thị ordinal liên tiếp theo từng vùng trên toàn danh sách trước filter/pagination, kể cả khoảng trống từ lần xóa cũ. Không cần ENV mới/migration; build/redeploy Web. `node scripts/check-game-placement-delete.cjs` và Web typecheck PASS; Founder manual QA pending.

**Đồng nhất số màn Admin/Game — 02/10/2026:** Hai API dùng chung `ORDERED_PLACEMENTS_CTE` để tính ordinal theo vùng, loại deleted trước khi đánh số và lọc published sau khi đánh số. Game đã xuất bản có cùng số với kho Admin; màn draft/hidden không xuất hiện trên bản đồ nên có thể có khoảng số dành cho chúng. Catalog Game fetch no-store. Không đổi ENV/schema; redeploy Web và Game, tải lại Game để nạp catalog. Kiểm tra `node scripts/check-game-placement-delete.cjs` gồm parity trên khoảng thứ tự cũ/hidden; Founder manual QA pending.

**CMS lớp/kỹ năng 02/10/2026:** Kho game thêm cột Lớp & Kỹ năng và filter lớp → kỹ năng (kết hợp vùng/trạng thái, server lọc trước phân trang). Trang chương trình chia lớp 1–5, form thêm kỹ năng chọn lớp; tạo/sửa game chọn lớp và mục tiêu tương ứng, link từ kỹ năng prefill đúng lớp/vùng. Metadata lớp lưu trên revision, dữ liệu cũ mặc định lớp 1; publish đối chiếu đúng lớp, đổi lớp không có mục tiêu đưa về unmapped. Game hiện chỉ tải lớp 1, không tự mở lớp/đảo mới. Không tự sinh kỹ năng/claim SGK cho lớp 2–5. Cần Founder chạy `pnpm db:migrate` với cấu hình DB hiện có trước deploy Web để thêm `game_blueprint_versions.grade_level` (1–5); migration idempotent, không ENV/key mới, giữ cấu hình local/Vercel hiện có. Chưa chạy DB thật. Web typecheck và tests grade/placement headless; manual QA pending. Bộ check-phase2-integration hiện dừng ở fixture MFA cũ (null.status), không claim toàn suite PASS.

**Luồng tạo/sửa game 02/10:** Lớp → Vùng đất → Kỹ năng. Tạo mới bắt đầu chưa chọn lớp/vùng; đổi lớp xóa vùng/kỹ năng. Lớp 1 giữ sáu vùng canonical; lớp 2–5 chỉ hiện vùng có curriculum node thuộc lớp đó, không tự gán sáu vùng lớp 1. Chưa cấu hình thì không lưu game vào vùng giả. Không ENV/schema mới trong sửa luồng này. Founder manual QA pending.

**Fix chọn lớp ở Kho game — 02/10/2026:** Khởi tạo state vùng trước khi lọc kỹ năng, sửa ReferenceError `region` khi curriculum đã tải và chọn lớp. `node scripts/check-game-bank-render.cjs` kiểm thực thi component với dữ liệu curriculum cho chưa chọn lớp/lớp 1/lớp 2 PASS. Không thay ENV/schema; reload dev hoặc redeploy Web.

**Vùng đất thuộc lớp — 02/10:** `game_region_catalogs.grade_level` xác định lớp của từng island, sáu vùng hiện có mặc định lớp 1. CMS lọc vùng theo lớp ở kho/tạo/sửa/chương trình; đổi lớp reset vùng/kỹ năng. API tạo game/thêm kỹ năng kiểm tra lớp của vùng. Lớp chưa cấu hình island hiện danh sách trống. Chạy `pnpm db:migrate` trước redeploy Web để thêm trường grade cho region; không ENV mới và chưa chạy DB thật.

**Kho game gọn hơn — 02/10:** Bỏ cột mức độ; sửa/chơi thử/ẩn-phát hành/xóa dùng nút icon với tooltip và aria-label. Badge trạng thái không xuống dòng. Giữ xác nhận xóa. Không ENV/schema mới; Web redeploy, Founder visual QA pending.

**Inbox tab art 02/10:** Thay emoji bằng `icon_exam_scroll`/`icon_practice_letter` tạo độc lập bằng built-in image_gen, PNG alpha + prompt trong shared props/quest. Tab 330px, tâm ±210, icon 62px, chữ động 27px. Không ENV/schema mới; redeploy Game. Founder visual QA pending.

**Exam Path art/interaction — 02/10/2026:** 05A dùng nền challenge valley `bg_exam_level_path` tạo mới độc lập bằng built-in image_gen (phase-02/backgrounds/exam-path-v1.png + prompt). Reuse canonical trạm tròn/khóa/sao/biển tên, avatar chosenAvatarId và Nene; path cuộn theo N exam items, culling nodes ngoài viewport, locked node bất hoạt, hover/hop trước openExamItem. Nền fit đồng tỷ lệ trong viewport, không kéo dãn theo chiều dài path. Giữ assignment/version/run/proof/reward flow. Icon tab inbox nhóm icon+chữ cách 12px, căn giữa theo chiều rộng thật. Không ENV/schema mới; redeploy Game; Founder manual QA pending.

Kiểm tra 05A: Game typecheck, `node scripts/check-quest-loop.cjs`, `node scripts/check-exam-path-art.cjs` PASS; regression 12 node/cold assets/3 avatar/culling/khóa. Nền mới đã xem trực tiếp; chưa tự mở browser, Founder visual QA và đề thi thật end-to-end pending.

**05A animation/result correction — 02/10:** Reuse chosen hero jump/land/closet-turn frames; idle thở/nhìn, squash 80ms, hop cung 42px (350–550ms), camera follow, land squash 75ms và sparkle; chờ đáp xong mới mở item. Quay lại từ completedItemIndex đi tới trạm tiếp theo, Nene cùng container/tọa độ; motion epoch chặn callback sau shutdown/resize. Khung hoàn thành title ở vùng trống, avatar giữa, 2/3 nút cùng hàng 230px với tọa độ cân giữa; giữ flow proof/reward/retry. Game typecheck và exam-path-art regression (motion/landing/3 heroes/2–3 buttons) PASS; Founder visual QA pending. Không ENV/schema mới.

**05A vị trí & chúc mừng — 02/10/2026:** Theo plan Founder đã duyệt, Bé/Nene giữ trạm vừa hoàn thành (hoặc vừa chọn khi thoát bài chưa xong); chỉ bấm trạm tiếp theo mới hop/land rồi vào bài. `standingIndex` tách khỏi next unlocked index, vị trí registry scoped parent/child/assignment/mode/run; fallback trạm đã hoàn thành gần nhất. Bảng gỗ fade/scale 300ms, chosen avatar và Nene nhún hai lần, 10 sparkle cùng glow dùng asset canonical; fanfare một lần/lượt và giọng chúc mừng sau 750ms. Overlay chặn map; resize không phát lại, action/shutdown hủy effects/voice; reduced motion chỉ fade. Không đổi proof/điểm/thưởng và không ENV mới. Game typecheck, check-exam-path-art và check-quest-loop PASS; Founder manual QA animation/sound còn pending.

MG-03 kiểm riêng bằng `node scripts/check-composite.cjs`; isolated SQL/bridge được bổ sung trong `check-extreme-exam.cjs`. [Contract03O](docs/phases/phase-02-admin-platform/mockups/03O-count-composite.prompt.md). Không tự OCR graph tùy ý; Founder visual/input/audio/phụ kiện/publish thật còn pending.


**MG-04 — Kiểm kê giỏ quà /03P (02/10/2026):** đã có Tạo/Sửa/OCR review và preview Canvas cho2–3 loại, count/options/range/layout/seed; tự đánh dấu từng vật, chia trang trên điện thoại, trả lời từng ô, retry chỉ nhóm sai, replay seeded đổi count/asset/bố cục. Reuse5 sprites canonical, không generate mới. [Tạo game local](http://localhost:3000/games/new) → Kiểm kê giỏ quà → nhập thông số → Lưu nháp → Chơi thử; Chơi mới thử variant. Checks `node scripts/check-categories.cjs` và `node scripts/check-extreme-exam.cjs` (+--minimum) kiểm compiler/scene/SQL/bridge. Typecheck/build Game+Web và regressions chạy trong lượt này; Founder art/touch/audio/form/publish/assignment thật vẫn pending. MG-01–04 implemented-awaiting-Founder-QA, MG-05–07 planned.

Không thêm/sửa/xóa ENV/key, dependency hoặc migration: giữ key/cấu hìnhlocal và Vercel hiện hành, không cần lấy key mới. Khi phát hành, redeploy **Web+Game** cùng runtime `phase2-pinned-v4-categories`, worker OCR riêng cũng redeploy; acceptance cũ chơi thử/xác nhận lại. Không sửa score/lịch sử đã nộp. Guest-import/stale-offline và rig phụ kiện gameplay limits vẫn mở; Phase1 seed/Phase3 paused giữ nguyên. Chưa commit/push/deploy.


**MG-04 UI sửa theo Founder 02/10/2026:** bản hiện hành là **một rổ chứa toàn bộ vật, ba số chọn trực tiếp**. Hỏi táo rồi cà rốt/loại tiếp theo, giữ nguyên vật và vị trí. Đã bỏ bảng/ô gỗ cạnh/icon trên cùng/marker/paging/arm được mô tả trong handoff đầu. Tạo/Sửa/preview dùng scene03P và form luật mới; scoring/retry/replay/server giữ. Reuse wicker_basket canonical, không generation. Revision hiện `phase2-pinned-v5-category-basket` thayv4; phát hành cần redeploy Web+Game và worker riêng, acceptance cũ chơi thử lại. Không ENV/key/dependency/migration mới, giữ cấu hìnhlocal/Vercel và không cần lấy key mới. Founder visual/audio QA pending; chưa commit/push/deploy. `/games/new` chọn Kiểm kê giỏ quà → Chơi thử; reload preview cũ để nhận runtime mới.


**Review tiếp MG-04 (02/10/2026):** Founder yêu cầu giỏ nhỏ hơn và vật rải lung tung nhưng phải nằm trong giỏ. Basket cao420 thay620; seeded scatter trong ellipse lòng giỏ, góc±12°, giữ khoảng cách giữa các silhouette và không cắt qua miệng rổ. Toàn bộ vật vẫn hiện; vị trí không đổi khi chuyển câu. Reuse art, không ENV/key/dependency/migration mới. Runtime hiện `phase2-pinned-v6-category-scatter`; phát hành redeploy Web+Game/worker riêng đồng bộ, acceptance cũ chơi thử lại. Giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Manual visual/audio QA tiếp tục pending, chưa commit/push/deploy.


**MG-04 review03/10/2026 — tỷ lệ theo ảnh2:** Founder bác tỷ lệ giỏ420/fruit64; sửa sang giỏ190/fruit84 ở bài mẫu đúng mức DragDropScene, không scale nhỏ cả hai. Trộn vị trí có jitter/xoay, cho phép che nhẹ và nhô qua miệng rổ, sort theo y để vẽ sau–trước; vẫn thấy đủ và giữ vị trí qua câu. Bản này thay ràng buộc ellipse/no-overlap ở review trước. Current revision `phase2-pinned-v7-category-pile`, redeploy Web+Game/worker riêng khi phát hành và refresh preview. Không ENV/key/dependency/migration mới; giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Founder visual/audio QA pending; không commit/push/deploy.

**MG-05 — Tìm hình quanh mình / 03Q:** đã thêm mechanic `count_life_shapes` vào Shared, Canvas Phaser, Admin Tạo/Sửa, OCR manual review và preview thật. Bé đếm 4 loại hình (vuông/tròn/chữ nhật/tam giác) từ các vật đặt trên một bảng rồi chọn đáp án số trực tiếp; Admin chỉnh danh sách vật, hình mục tiêu, góc, seed và miền practice. Reuse assets hình cơ bản; tạo độc lập bánh quy, khung tranh, cúc áo và đĩa có alpha/provenance. Revision `phase2-pinned-v9-life-shapes`; typecheck/build được xác minh khi hoàn tất lượt này. Manual Founder QA visual/audio/input/responsive/Admin/OCR/publish/assignment/phụ kiện pending; MG-01–05 chưa accepted, MG-06/07 còn planned. Không thêm ENV/key/dependency/migration; không deploy/commit/push.

**MG-05 tinh chỉnh UI theo Founder:** bỏ icon hình tròn/vuông minh họa phía trên bảng; vật trả lời đúng chỉ phóng 1.5× theo scale gốc rồi thu về (sửa lỗi đặt scale tuyệt đối của Phaser). Revision mới: `phase2-pinned-v9-life-shapes`; cần refresh preview và Founder QA.

### MG-06 — Nối nhóm với số
MG-06 (`match_groups`, screen `03R`) adds an authored mini-game where the child taps an object group and then its matching number card. Admin Create/Edit/OCR review and Canvas preview use the same validated payload; the starter uses canonical apple, carrot, and pear sprites plus the existing connector art. Runtime revision: `phase2-pinned-v10-match-groups`. No new environment key or dependency is required; see [Phase 2 status](docs/phases/phase-02-admin-platform/README.md).


## Rà soát số lượt mở rương trên toàn bản đồ (03/10/2026)

Seed Rừng hiện có 18 placements: 17 mini-game thường có cấu hình 3 lượt và boss riêng; boss là luồng riêng. Runtime và API nay chặn cấu hình mini-game thường dưới 3 lượt (Admin có thể đặt từ 3 trở lên). Bộ đếm được tách theo policy version để các lượt đã lưu từ chính sách cũ không rút ngắn chu kỳ mới. Cột `policy_version` được thêm vào ledger lượt hoàn thành; cần chạy `pnpm db:migrate`, rồi redeploy Web và Game cùng revision. Không thêm ENV/key. Game/Web typecheck PASS; chưa chạy migration trên database thật hoặc kiểm tra trình duyệt.

**MG-03 Thám tử hình ghép — highlight dễ nhìn (03/10/2026):** sau đáp án đúng, từng hình được tô xanh ngọc `#42D4D8` với viền teal đậm `#087984`; giữ khoảng1.3 giây mỗi hình và chuyển tuần tự cách nhau1.45 giây. Reduced motion vẫn lần lượt hiển thị màu nhưng không pulse. Không thêm asset, ENV, dependency hay migration; Game typecheck PASS, Founder manual visual QA pending.

## Phase 2 — bảy mini-game toán

MG-01–07 có implementation trong Admin CMS, Phaser runtime và luồng nội dung tương ứng; xem [plan bảy mini-game](docs/phases/phase-02-admin-platform/seven-new-mini-games-plan.md). MG-07 dùng mechanic `match_picture_sum` / screen 03S. Các màn còn chờ Founder manual QA trước khi phát hành. Thay đổi không thêm biến môi trường, dependency hoặc migration.


**03S nối tổng — sửa ghép cặp (03/10/2026):** mỗi phép tính nay sinh đúng một thẻ kết quả; validator chặn lưu nếu tổng không thuộc miền hoặc không có thẻ tương ứng. Bỏ số nhiễu để số thẻ phải bằng số hàng, tránh danh sách kết quả tràn khỏi màn. Revision `phase2-pinned-v12-picture-sum-parity`; Game/Web typecheck PASS, Founder manual QA pending. Không thêm ENV/dependency/migration.


**03S layout correction (03/10/2026):** moved the equation trays and result-card column right within the wooden board, with shared connector endpoints following their new positions. Runtime revision `phase2-pinned-v14-picture-sum-layout`; Game typecheck and Founder visual QA status are tracked in the Phase 2 handoff. No new environment variables, dependencies, or migrations.


**03S layout follow-up (03/10/2026):** moved equation rows and result cards slightly down, shifted both columns farther right, and kept connector endpoints in sync. Revision `phase2-pinned-v14-picture-sum-layout`; Game typecheck PASS. Founder visual QA pending. No new environment variables, dependencies, or migrations.

### Google Analytics for the Game client

The Phaser client supports GA4 with `VITE_GA_MEASUREMENT_ID` (measurement IDs look like `G-XXXXXXXXXX`). It sends one `game_visit` event when the Game app launches; it does not send screen names, child/profile IDs, answers, level IDs, or query strings. Google Analytics can still collect standard browser/device technical signals; Google Signals and ad personalization are disabled. Get the ID in Google Analytics → Admin → Data streams → Web stream details → Measurement ID; set it in local Game environment configuration and in the Game deployment's Vercel project, then rebuild/redeploy Game. Do not put it in Web or server-only configuration. Disclose GA and the collected data in the site's privacy notice before production use.

## Gameplay fixes from Founder screenshots (03/10/2026)

- In 03N, counted fruit/objects now sit inside each basket instead of floating above it.
- 03Q now renders the randomized answer order stored in its `LessonSession`; it no longer rebuilds the authored fixed-order options at render time.
- 03R and 03S speak each new active group/row prompt when the prompt changes.
- Fixed the canonical `nf_016` bakery seed: its three sums are now distinct, so `validatePictureSums` accepts the level. Existing databases need the normal `pnpm db:seed:phase2` upsert before this corrected seed is served from the catalog.

## Sửa 03M theo Founder — 04/10/2026

Xe tám cửa alpha, portrait lớn nằm sau vỏ xe; trạm có sàn đào xuống/sàn xanh lên. Kéo khách xuống trước, đưa bạn chờ vào cửa trống sau; hành khách chuyển đi cùng xe. [Contract và checklist manual](docs/phases/phase-03-grade1-expansion/03m-bus-stop-interaction.md). Canonical bus v3 +bus-stop v2 dùng cho M1/M2/M3 và B10. Refresh Canvas tại `/games/new?template=M3` để nhận asset/code mới. Giữ runtime content revision `phase3-v19-template-gallery`, không đổi schema/seed/ENV/key/service/dependency/migration. Deploy asset và client code cùng nhau theo quy trình hiện có; chưa deploy hoặc Founder QA.

## Mỹ thuật/cast 3.B — Founder manual review

Trạm03M bên trái, xe bên phải chạy ra mép phải; nền đường, bụi bánh và engine tổng hợp nhỏ có mute/pause/shutdown.10NPC mới làm hành khách đa dạng, giữ mặt qua trạm;5boss riêng mỗi đảo có4pose và bộ chọn trong B10. J3 bỏ đĩa xanh, bày bánh kem/kem/sô-cô-la trên bàn, treo3đồng hồ; mẫu ăn bánh3giờ, ăn sáng cũ dùng bánh mì-sữa. H2/thước/lịch dùng asset đúng ngữ cảnh; jumper theo chosenAvatarId.

[Report manual và audit từng nhóm](docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#9-rà-soát-mỹ-thuậtbối-cảnh-sau-founder-góp-ý), [catalog10NPC/5boss](docs/phases/phase-03-grade1-expansion/npc-island-cast.md). Typecheck/static asset metadata chỉ xác nhận source; chờ Founder art/Canvas/touch QA. Refresh Admin/Game cùng runtime `phase3-v19-template-gallery`; không migration/seed/service/dependency/ENV mới. PNG+prompt trong shared registry đi cùng client deploy theo hướng dẫn hiện có, chưa deploy. Nếu dùng form draft J3 cũ, chọn Nạp lại mẫu để xem mẫu mới; bản lưu không tự đổi dữ liệu.

## Admin chọn mini game có ảnh — 04/10/2026

`/games/new` → **Xem thư viện**: modal49card có ảnh default gameplay thật và mô tả thao tác, search/filter,3–4cột desktop/1–2cột màn nhỏ. Một iframe/Canvas tạo ảnh tuần tự cho vùng đang xem; virtual rows, WebP480×270, IndexedDB/memory80ảnh. Preview form tạm dừng khi modal mở. Source/asset/font/default thay đổi làm mất hiệu lực cache; scene được chụp lại để ảnh theo game hiện tại. [Contract/rule](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md), [manual report§10](docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#10-modal-chọn-game-có-ảnh--quy-tắc-cập-nhật-ảnh).

Runtime `phase3-v19-template-gallery`: đồng bộ Web/Game khi triển khai và build lại Game để lấy visual fingerprint mới; refresh hai ứng dụng. Dùng cấu hình preview/auth sẵn có, không thêm ENV/key/service/dependency/migration/seed. Không cần lấy key mới hay gán biến mới ở local/Vercel. Không deploy/commit/push trong lượt này. Typecheck PASS; Founder manual ảnh/Canvas/performance pending.

### Gallery loading/layout fix — 04/10/2026

Bộ tạo ảnh ngoài viewport dùng timer riêng30Hz, tắt autofocus; vẫn một Canvas và capture scene thật. Modal flex theo chiều cao, danh sách cuộn riêng, card/skeleton/footer mới; lỗi bootstrap/handshake/revision hiển thị rõ thay loading vô hạn. Cache visual fingerprint tự đổi theo source Game; runtime vẫn `phase3-v19-template-gallery`. Reload Web/Game cùng code khi manual xem. Không ENV/key/service/dependency/migration mới; không cần gán biến mới local/Vercel. [Chi tiết và checklist](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md). Typecheck PASS; Founder manual ảnh/layout pending, chưa deploy.

### Inline Canvas resume sau modal — 04/10/2026

Iframe form được gỡ khi mở thư viện và mount/handshake mới khi đóng; giữ dữ liệu form, unique request version bỏ phản hồi cũ. Phaser STOP/START chờ destroy thật, preview dùng timer riêng30Hz tĩnh/60Hz chơi thử, không autofocus. Có skeleton/timeout và Mở lại Canvas. Runtime vẫn `phase3-v19-template-gallery`; reload Admin/Game cùng code để manual kiểm. Không cấu hình/key/service/dependency/migration mới; không thêm biến local/Vercel. [Checklist](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md). Typecheck PASS; Founder Canvas/modal QA pending.

## Runtime hiện hành v20 — art H/I/K/L và cache ảnh modal

Web/Game phải cùng `phase3-v20-chibi-manipulatives`. Build lại Game để đóng gói11 canonical PNG/sidecar/manifest và visual fingerprint mới, cập nhật Web cùng code theo quy trình triển khai sẵn có; refresh cả hai khi manual review. Không ENV/key/service/dependency/migration mới, không cần lấy hoặc gán biến mới local/Vercel. Chưa deploy trong lượt này.

Đĩa/que lớn, que đo mới, lịch giấy,4toy solids và nền bãi cỏ không bàn đã gắn gameplay; trụ/nón optional Admin L1, bản cũ giữ2 loại. Gallery giữ DOM image đã decode (tối đa80) qua virtual scroll bên cạnh memory/IndexedDB; thay art/default vẫn chụp mới. [Report và checklist§11](docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#11-sửa-mỹ-thuật-hikl-và-nền-bài-học--04102026). Game/Web typecheck PASS; Founder Canvas/touch/art/cache manual pending.

### 00A — About tác giả (04/10/2026)

Landing có huy hiệu gỗ tròn bên phải nút **Gia Đình**, chỉ hiện nhân vật tác giả nằm giữa. Modal Canvas giới thiệu cảm hứng làm trò chơi khi con vào lớp Một, chỉ hiện email `trudyan141@gmail.com` và nhân vật Chibi được hư cấu hóa từ ảnh Founder gửi. Nhân vật có các sprite idle/chớp mắt/vẫy tay/nhìn trái/phải; tự vẫy tay chào sau 1 giây khi mở modal và vẫy lại khi được bấm. Nút đóng dùng asset `close_button` ở tọa độ chuẩn. Asset, prompt và manifest ở `apps/game/public/assets/shared/characters/author/` và `apps/game/public/assets/shared/asset-manifest.json`. Founder visual acceptance đang chờ. Không có biến ENV mới.

### Mobile fullscreen và trợ giúp — 04/10/2026

Đã nối luồng được duyệt trong [báo cáo và bàn giao mobile](docs/phases/mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026). Trên mobile, nút **MỞ RỘNG MÀN HÌNH** có ở landing, Gia đình và menu tạm dừng. Hướng dẫn Canvas có hai trang: mở rộng vùng chơi và lưu game tùy chọn. Chỉ người dùng chủ động chọn THÊM GAME mới mở prompt cài; đóng hướng dẫn luôn quay về đúng scene. Không popup cài ở lần mở đầu.

Canvas đo vùng nhìn thực tế, chừa safe area và refresh tọa độ chạm khi URL bar/rotation thay đổi. Trợ giúp đang mở đọc được khi xoay dọc; gameplay vẫn dùng rotate-state. Manifest ưu tiên fullscreen với identity/start URL `/`; icon Apple/192/512 và worker tiếp tục sinh qua build hiện có. Không đổi API/auth/điểm/tiến độ.

Kiểm logic không browser: `node scripts/check-mobile-display.cjs`. Typecheck: `pnpm --filter @math-for-kids/game typecheck`. Không ENV/key/dependency/migration mới; local và Vercel giữ cấu hình hiện có. Founder manual kiểm iPhone/Android, OAuth/Home Screen và thumbnail gallery còn pending; build không xác nhận trải nghiệm trên máy thật.

**Mobile fullscreen — sửa 04/10/2026:** Trang trợ giúp giữ nút TOÀN MÀN HÌNH khi chưa fullscreen/standalone, kể cả Safari thiếu API. Máy hỗ trợ gọi API trực tiếp trong pointerup; iPhone không hỗ trợ chuyển sang hướng dẫn Thêm vào Màn hình chính và nói rõ giới hạn. Đã fullscreen/standalone vẫn có Sao chép link. Không đổi ENV, key hay cấu hình local/Vercel; Founder kiểm Safari iPhone thật pending.


## Ảnh modal hiện hành — tự lưu, batch và notification server (04/10/2026)

Modal **Xem thư viện** đọc index và WebP đã lưu từ backend, đủ ảnh thì không mở generator/iframe. Mẫu thiếu được Canvas ẩn hiện có tự chụp và tự lưu; không có trang xuất ảnh hoặc bước tải/import thủ công. Nút **Tạo lại toàn bộ ảnh** gọi backend tạo batch toàn catalog, bỏ cache và lưu generation mới; đóng modal vẫn tiếp tục, đóng tab thì resume khi vào Admin lần sau. Khung Admin hiện tiến độ và chỉ thông báo hoàn tất khi API server kiểm đủ file WebP đã lưu. Quy tắc này thay luồng chỉ IndexedDB/generator theo viewport ở các ghi chú lịch sử.

Reuse R2 private hiện có; local development chưa có R2 dùng `apps/web/.cache/template-gallery/`, production thiếu R2 chỉ fallback cache trình duyệt và báo batch không khả dụng. Không thêm ENV/key/package/service/migration; xem [setup](SETUP_AND_DEPLOYMENT.md#thư-viện-ảnh-game-tự-lưu-và-batch-04102026). Web/Game cùng source fingerprint/runtime; source/art/default đổi làm ảnh cũ mất hiệu lực. [Contract và checklist AI](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md#contract-triển-khai-hiện-hành--tự-chụp-tự-lưu-batch-và-thông-báo-server).

Kiểm logic không browser/ENV: `pnpm check:template-gallery`. Actual ảnh/R2/Canvas/performance vẫn Founder QA pending; không tuyên bố đã chụp toàn catalog chỉ vì mock check PASS. Không commit/push/deploy.

**Gallery compact cards 04/10/2026:** Card chọn game tự cao theo nội dung, hàng virtual đo chiều cao thực tế thay khung500px. Giữ đầy đủ mô tả/mã màn/cỡ chữ và ảnh đã lưu. Web typecheck PASS; Founder layout/scroll/resize QA pending. Không đổi ENV hay triển khai.

**Gallery WebP-only — Founder 04/10/2026:** Card chỉ tải WebP đã lưu; bỏ fallback vẽ/chụp từng ảnh khi mở/scroll/mount hoặc kho lỗi/thiếu. Chỉ nút tạo lại toàn bộ/resume backend batch chưa xong chạy Canvas. Sau server confirm, đọc lại index; modal hiển thị **Kho WebP** cùng location/prefix và số file đúng phiên bản. R2 dùng prefix `template-gallery/v1/<revision>/<generation>/`; dev chưa có R2 lưu `.cache/template-gallery/` dưới cwd Web. Không thay ENV/key/local/Vercel configuration. Source revision đổi có thể khiến bộ ảnh trước không còn hiện hành; không dùng ảnh cũ hoặc tự capture thay thế. Kiểm logic gallery PASS; actual R2/ảnh/manual QA pending.


## Làng Phép Cộng — compiler/revision dự thảo, 04/10/2026

Tuyến chính giữ12 trạm illustrated v2. Bản v3 chuẩn bị hai đáp án cho hai chuyến, bảo toàn blueprint v2/legacy và lựa chọn boss đủ7 kiểu; chưa kích hoạt renderer/art còn dang dở. Chạy `pnpm check:addition-village` để kiểm12 placement,6000 biến thể,500 boss seed và attempt validator theo revision. Không cần ENV mới, key mới hay thay cấu hình local/Vercel cho gói này. Xem [handoff Phase3](docs/phases/phase-03-grade1-expansion/README.md). Thỏ nhận giỏ vẫn là draft lỗi viền; tích hợp gameplay, ảnh gallery và Founder manual QA còn pending.

**Gallery revision/R2 — sửa 04/10/2026:** R2 có ảnh khác revision không có nghĩa upload thất bại. Local gallery APIs dùng fingerprint live source thay compile snapshot của từng route; browser nhận backend revision, Canvas evidence vẫn validate trước lưu. Production server giữ build fingerprint. Counter kho cập nhật từ server progress; lỗi revision tách lỗi storage. Sau đổi Next config, restart Web/Game local và reload Admin; các file R2 cũ được giữ. Không đổi ENV/key hoặc cần nhập lại cấu hình R2. `pnpm check:template-gallery` PASS; full49current batch/manual QA pending.

### Dọn WebP thư viện game (04/10/2026)

Admin tự gọi backend cleanup khi mở, sau batch hoàn tất và mỗi giờ khi đang mở. Backend giữ bộ hiện tại đủ ảnh + một bộ dự phòng, bảo vệ batch đang chạy và các generation mới trong 24 giờ; chỉ xóa WebP dư đúng prefix `template-gallery/v1/`. Nếu revision hiện tại chưa có bộ đầy đủ thì chưa xóa. Không cần ENV mới; R2 token hiện có cần Object Read & Write trên bucket (bao gồm delete), cấu hình local/Vercel dùng cùng các biến R2 đang có. Đóng Admin không có lịch chạy độc lập; mở lại sẽ tiếp tục. Web báo số ảnh/dung lượng đã xóa từ server. Metadata pointer nhỏ được giữ. Chi tiết tại [contract gallery](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md#dọn-kho-ảnh-tự-động--founder-04102026).

## Form ra đề trực quan cho 49 mẫu — 04/10/2026

`/games/new` và `/games/[id]/edit` dùng cùng form dành cho giáo viên: phép tính xếp theo biểu thức (đáp án tự tính), dropdown tiếng Việt cho hình/bối cảnh hợp lệ, ô chọn trực tiếp cho bảng số/mô hình, hàng nhập cho vật/độ dài/trạm xe và từng câu trong thử thách 10 câu. Không hiện JSON, schema/version, seed, mã asset hay tham số không dùng ở màn hiện tại; các giá trị nội bộ và metadata của bản đã lưu được giữ khi sửa. Trang Edit có đủ ba câu của thử thách cũ; hai trang dùng chung trường dữ liệu.

Sửa lỗi preview của dãy số/cộng/trừ/so sánh/story/boss: `LessonSession` nhận blueprint phải giữ screen mapping từ compiler, không gán screenId rỗng. Preview báo lỗi khởi tạo thay vì xác nhận đang chạy trên màn fallback.

A06/S05 hai phép tính dùng ba vùng ngang riêng: khay lấy thêm bên trái, xe/bàn giữa chứa số hiện tại, giỏ bên phải chỉ nhận vật đã bớt/tặng. Props thu nhỏ giữ tỉ lệ, không đè nhau; dấu tính/bước và lời đọc liên kết thao tác với biểu thức. Giữ blueprint và phiên bản v2/v3 đã lưu; không tự kích hoạt tuyến v3. Reuse canonical assets, không tạo/cắt mockup.

Kiểm tra: `pnpm check:teacher-forms` render cả 49 form trong Node, compile default, kiểm lesson sessions/đáp án, chỉnh biểu thức/token/tuần/trạm/boss và metadata; kiểm 6.094 cấu hình hai phép tính cùng các bước chuyển vật. `pnpm check:template-gallery` và Web/Game typecheck PASS. Không browser/ENV/DB/R2 thật trong kiểm tra. Fingerprint source Game/shared-types tự làm hết hiệu lực bộ ảnh gallery cũ; batch hiện có cần chụp lại đủ canonical catalog. **Ảnh WebP thực tế, Canvas/mobile/touch/voice và Founder manual QA pending.**

Không thêm ENV/key/service/dependency/migration. Local và Vercel dùng cấu hình hiện có; phát hành đồng bộ Web/Game khi được Founder cho phép.


## Làng Phép Cộng12 trạm — runtime v3,04/10/2026

Đã kích hoạt12 trạm gồm11 gameplay tương tác và Boss10 vòng/7 kiểu. Hai chuyến có hai lần điền tổng, giữ vật thể; có ba bối cảnh vườn–chợ–tiệc, map với node số theo Rừng (bỏ icon/landmark theo phản hồi05/10), reveal3giây mây/khóa/cửa, retry theo legacy/v2/v3 và kiểm boss phía server. Các ghi chú compiler/revision dự thảo trước đó là lịch sử. [Bàn giao + checklist Founder](docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md).

Kiểm `pnpm check:addition-village`, Game/Web typecheck và `pnpm check:template-gallery`. Game local `http://localhost:5174`; Admin `http://localhost:3000/games/new`. Gallery49 ảnh tự mất hiệu lực theo fingerprint; Founder dùng **Tạo lại toàn bộ ảnh**, đợi server xác nhận đầy đủ rồi kiểm hình. Chưa tự chụp ảnh/browser test; Canvas/mobile/audio/alpha/perspective/path seam còn manual QA. Không đổi18 blueprint Rừng, không đọc ENV hoặc commit/push/deploy.

Không ENV/key/dependency/migration mới, không phải lấy hoặc gán key mới ở local/Vercel; giữ hướng dẫn cấu hình hiện có. Khi được yêu cầu phát hành, deploy Game cùng shared PNG/manifest và Web/shared compiler cùng revision. Asset PNG giữ nguyên đầu ra image generator; metadata frame không sửa pixel.

Làng Cộng 05/10/2026: av_008/av_015 ghép thân xe và bánh rời theo shared registry để quay bánh sau mỗi chuyến; giữ cart legacy. Bàn bánh có action thỏ bưng/đặt hai khay; nơ và cánh cổng reuse canonical, reduced motion bỏ chuyển động. Không ENV/dependency/migration mới; alpha và Canvas/manual gallery QA vẫn pending, xem bàn giao runtime12 trạm.

Sửa theo ảnh Founder05/10/2026: map Cộng bỏ rổ/xe/cổng trang trí và icon hoạt động trên node; màn đá dành vùng riêng cho phép tính, ghi đáp án trên bệ cuối; màn thu hoạch cho kéo từng quả bất kỳ. Không ENV/dependency/migration mới. Gallery visual revision đổi,49 ảnh cần batch chụp lại; Founder Canvas/manual QA sau fix pending.

Overview theo Founder 05/10/2026: Rừng và Làng Cộng đứng yên; sao xoay/lấp lánh và hào quang động chỉ ở đảo có bé. Bỏ cửa nhỏ overlay khi mở Cộng và sau reveal. Không thêm ENV/key/dependency/migration; local/Vercel dùng cấu hình hiện có. Gallery fingerprint đổi theo source; ảnh mới và Canvas Founder manual QA pending.

## Chơi tiếp đúng vị trí — Founder 05/10/2026

Nút Chơi tiếp tại hồ sơ chọn đúng `childId`, truyền region của hồ sơ và đánh dấu resume cho WorldMap. Resume ưu tiên `currentLevel` đã lưu hơn cache node/scroll; không lấy `world-map-region` chung của phiên hay vị trí hồ sơ khác. Với profile cũ lệch world/level, ID `av_*` xác định Làng Cộng, `nf_*` xác định Rừng. Vị trí đảo/node được lưu vào roster local và đồng bộ profile khi vào/rời đường đi hoặc chọn node; node bị xóa/khóa vẫn fallback an toàn theo catalog. Overview đặt bé/sao ở đảo vừa dừng, không mặc định đảo cao nhất đã mở.

Bỏ rổ trang trí cạnh đá cuối của av_001/A02; không tạo hay sửa ảnh. `node scripts/check-campaign-resume.cjs` kiểm handler Chơi tiếp, hai hồ sơ, cache sai, persist và cold reload bằng adapter đã PASS; Game typecheck, Addition và gallery contract PASS. Canvas và ảnh gameplay/gallery mới chờ Founder manual QA. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.


## 03B — Đá sỏi nhiều ô trống (05/10/2026)

Admin chọn nhiều vị trí “?” trong mẫu `number-line`: ít nhất 1, tối đa tổng số đá trừ 1 (dãy 2–20 số liên tiếp, 0–99). Bé ghép từ trái sang phải; mỗi ô có bộ 3 đáp án, đúng thì giữ số đã ghép và nhân vật nhảy tới trước ô tiếp theo, đủ ô mới kết thúc. Dãy ngắn căn giữa màn; dãy dài giữ kéo/cuộn và tự đưa ô đang làm vào vùng nhìn. Chơi lại version2 giữ số ô trống và thay số/vị trí theo seed; retry giữ ID của từng ô. Mẫu một ô cũ giữ ID `:answer` và đáp án đã cấu hình. Reuse `number_stone`, `forest_stream`, glyph và action của `chosenAvatarId`; không thêm asset hoặc ENV.

Runtime `phase3-v22-multi-stone`; source fingerprint làm mất hiệu lực ảnh gallery cũ, mẫu trực tiếp bị ảnh hưởng `number-line`. Giữ batch/resume/repair/retention. Chưa mở browser/capture/upload ảnh thật: Founder manual QA và WebP mới pending; dùng **Thử lại ảnh** trên card hoặc **Tạo lại toàn bộ ảnh** trong Admin.

## Chuyển đảo bằng bé và Nene — Founder 05/10/2026

Trên overview, chạm đảo đã mở: bé đúng avatar đã chọn và Nene rời đảo đang đứng, cùng nhảy theo cung sang chân đảo đích, đáp nhẹ rồi mới mở đường đi. Chọn lại đảo hiện tại nhảy tại chỗ. Landmark giữ nguyên vị trí, không dùng cả đảo làm đối tượng nhảy/xoay khi đảo đích chưa có nhân vật. Hai actor tạm chuyển vào layer overview để bay giữa hai group; giữ kích thước và identity, gắn về group đích sau khi đáp. Bấm liên tiếp bị chặn trong chuyến nhảy; resize cập nhật điểm đáp, callback cũ sau shutdown không chuyển cảnh. Reduced motion đặt hai nhân vật sang đích và vào đường đi ngay. Reuse sprite canonical hiện có, không cần asset mới.

`node scripts/check-campaign-resume.cjs` kiểm handler thật qua adapter: hai actor cùng nhảy, landmark đứng yên, tap lặp, resize, nhảy tại chỗ, reduced motion và shutdown. Typecheck PASS; Canvas/âm thanh và ảnh gallery thật vẫn chờ Founder manual QA. Source đổi làm visual fingerprint gallery đổi; giữ workflow Thử lại ảnh/Tạo lại toàn bộ ảnh hiện hành. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình sẵn có.

## Thẻ đáp án kéo thả hình vuông — Founder 05/10/2026

Theo hai ảnh Founder, thẻ số kéo vào ô đáp án dùng canonical `number_tile` giống Màn 03E, không dùng nút CTA dài. ArithmeticAdventureBoard áp dụng cho thu hoạch, thiếu số, cân bằng, bánh, hai chuyến, picnic/festival và các biến thể/historical board dùng chung; thẻ đáp án màn nhảy đá giữ hình viên đá (Founder đính chính 05/10/2026). Thẻ số/dấu cao và rộng 145px, chữ nằm giữa; thẻ biểu thức dài dùng ô vuông 235px để đủ nội dung. Không thay đổi đáp án/gesture/chấm điểm. NumberLineScene/03B giữ viên đá ở cả khay đáp án và trên suối (đã khôi phục sau khi áp dụng ô gỗ quá rộng). CompareBalanceScene/03C đổi thẻ dấu thành ô vuông và ô nhận thành `number_socket`. MissingNumberScene/03E đã đúng asset vuông như hình 1. Rà các gesture còn lại: quả/giỏ, trứng, hành khách, hình khối và thẻ lịch là vật thể/nội dung thao tác riêng; không chuyển chúng thành thẻ số. Thẻ nối dây và nút chỉ chạm không thuộc thay đổi kéo số vào ô.

Reuse asset thật trong shared registry, không sinh ảnh mới. Game typecheck và `pnpm check:addition-village` PASS, gồm cold-cache preload và kiểm thẻ đáp án vuông trên các board Arithmetic hiện hành/lịch sử. `pnpm check:template-gallery` FAIL tại `scripts/check-template-gallery.cjs:171`: assertion tìm nút `Thử lại ảnh one` trong picker, ngoài các scene sửa ở lượt này. Chưa sửa picker trong gói này. Visual fingerprint đổi; các mẫu Arithmetic A02–A06/board boss dùng chung và 03B/03C cần ảnh gameplay mới theo gallery contract; ảnh đã invalidate nhưng capture/Founder manual Canvas QA vẫn pending. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.


### Đồng bộ đá ghép Qua suối tới vườn — Founder 05/10/2026

`arithmeticAdventure.ts` (av_001, các preset A02/S02 và blueprint dùng activity `stones`): đá đích chưa ghép hiện “?” với cùng viền nâu/cỡ hiển thị theo số trên đá. Khi đáp án đúng được chấp nhận, ẩn và khóa đúng thẻ/đá đáp án đã dùng khỏi khay trước animation nhảy; thay “?” bằng số đúng trên đá đích. Hai đáp án còn lại giữ nguyên; sai hoặc thả ngoài không mất đáp án. Luồng feedback chung áp dụng cả drag, chạm chọn–chạm đích, bàn phím và reduced motion. Reuse asset hiện có, không tạo art hoặc thêm ENV.

`pnpm check:addition-village` và `pnpm typecheck` PASS; adapter bổ sung kiểm dấu hỏi trước/sau ghép, đáp án sai giữ khay và chỉ đáp án đúng biến mất. Visual fingerprint tự invalidation ảnh gallery theo source; mẫu A02/S02 bị ảnh hưởng trực tiếp, giữ batch/resume/repair/retention. Chưa có quyền browser nên không capture/upload WebP mới: Founder manual Canvas/mobile và ảnh gallery pending, dùng **Thử lại ảnh** trên card hoặc full batch theo contract.

Đính chính theo Founder 05/10/2026: khôi phục đáp án viên đá trong NumberLineScene/03B của Rừng và activity stones/A02 của Làng Cộng, gồm các bản lịch sử dùng chung renderer. Chỉ các màn điền vào ô dùng thẻ gỗ vuông. Reuse number_stone idle, giữ thao tác và các fix phép tính/số trên bệ; không sinh ảnh mới. Game typecheck và check:addition-village PASS, kiểm thêm không có number_tile trong đáp án đá. Gallery contract vẫn FAIL assertion cardRetry tại dòng 171, như trước lượt sửa; ảnh mới và Founder Canvas QA pending. Không ENV/key/dependency/migration mới, local/Vercel giữ cấu hình hiện có.

## Tỉ lệ nhân vật overview — Founder 05/10/2026

Đã bỏ ép sprite bé thành 105×140 và Nene thành 70×70. Overview dùng cùng helper foot-anchor của đường đi cho avatar, scale đều theo chiều cao hiển thị 140px; Nene wave dùng content frame canonical và scale đều theo chiều cao 70px, origin tại chân. Giữ nguyên ảnh gốc, identity, vị trí đứng và cơ chế nhảy giữa đảo; khi đáp scale trở về tỉ lệ gốc. Không sinh/sửa pixel ảnh.

Game typecheck và `node scripts/check-campaign-resume.cjs` PASS; adapter gọi createAvailableIsland thật kiểm scaleX=scaleY cho cả ba avatar và Nene, cùng regression chuyển đảo/resume. Gallery contract vẫn FAIL assertion cardRetry ở dòng171 như trước; visual fingerprint đổi, ảnh gameplay/gallery mới và Founder Canvas QA pending. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình sẵn có.

## Một rổ trước/sau cho av_005 — Founder 05/10/2026

Trạm Giỏ quà của thỏ / activity missing cộng thiếu số hạng giờ chỉ dùng một rổ: ban đầu có số quả đã biết bên trái, dừng khoảng 1 giây; cùng rổ chuyển sang phải rồi thêm từng quả đến kết quả. Mẫu 3 → 4 → 5, bé điền 2 vào `3 + □ = 5`. Bỏ rổ kết quả thứ hai, khay tiếp liệu và NPC đứng cạnh ở board này; không đổi bài balance hoặc trừ thiếu số. Chạm rổ xem lại; redraw khi sai/resize giữ trạng thái cuối. Đáp án chỉ khóa trong diễn biến, sau đó mọi lựa chọn được chấm bình thường; không còn gate buộc số đã kéo tay trùng lựa chọn. Reduced motion bỏ chuyển động, hiện kết quả và mở đáp án. Thoại compiler mô tả rõ cùng một rổ trước/sau và cách xem lại. Reuse PNG canonical, không tạo asset mới.

Game typecheck và check:addition-village PASS; adapter kiểm số ban đầu/kết quả, đúng một rổ, không nhận đáp án giữa animation, mở cả lựa chọn đúng/sai sau animation, redraw không tự lặp intro và chạm replay. Chưa kiểm Canvas/audio thật. Visual fingerprint đổi cho mẫu thiếu số Arithmetic A03/av_005 và consumer legacy dùng chung; ảnh mới chờ Founder manual QA/capture. Gallery contract đang FAIL cardRetry dòng171 đã ghi ở lượt trước; không thay picker trong gói này. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

## Ô nhận phép toán bàn bánh — Founder 05/10/2026

Chỉ activity recipe (màn bàn bánh): ô nhận tăng từ 112px lên 280px, vùng hit cũng 280×280 trước responsive hit expansion; thẻ phép toán vuông 235px vừa vùng nội dung trong khung, có padding. Sau đáp án đúng, hiện phép toán đã chọn ở hàng trên và `= kết quả` ở hàng dưới (ví dụ 1+1 / =2); sai giữ ô trống. Các màn khác giữ kích thước ô nhận 112px. Reuse number_socket, glyph và math_signs; không tạo ảnh mới.

Game typecheck và check:addition-village PASS, có kiểm riêng kích thước recipe/không đổi ô màn khác, sai không điền, đúng hiện biểu thức và số kết quả. Canvas mobile/desktop và ảnh gallery mới chờ Founder manual QA; fingerprint tự invalidate mẫu recipe/A04 và consumer dùng chung. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

## Thu gọn ô bàn bánh — Founder 05/10/2026

Chỉ recipe: thẻ phép toán từ 235 xuống 200px, ô nhận từ 280 xuống 220px và đưa tâm lên y=295. Mép dưới ô nhận ở y=405, trước mép trên hộp mở y=410, giúp thấy nắp hộp giữa bàn. Chữ phép toán giảm từ 48 xuống 40px, dấu từ 40 xuống 34px; bố trí số tại ±48 để có padding. Feedback trong ô vẫn hai hàng: phép toán và kết quả, chữ kết quả 42px. Các màn khác giữ thông số cũ; hitbox vẫn mở rộng theo tỉ lệ canvas, không thu theo ảnh cho nhỏ hơn contract.

Typecheck Game, check:addition-village và check:template-gallery PASS. Adapter kiểm thẻ/ô nhận chỉ recipe thu nhỏ, ô nhận không che nắp hộp và feedback vẫn hiện kết quả. Canvas mobile/desktop và ảnh gallery mới chờ Founder manual QA/capture; visual fingerprint tự đổi. Không asset mới, ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

## Giao giỏ: phép toán đủ và táo trên khay — Founder 05/10/2026

Chỉ activity delivery/av_010 và consumer cùng board: mỗi đơn hiển thị `a + b = ?` từ đầu. Khi giao đúng, thay dấu hỏi bằng tổng, ví dụ `4 + 3 = 7`. Giỏ đến khay rồi fade/co nhẹ biến mất; tách fruit khỏi giỏ, hạ từng quả và thu về 48px để nằm trên bề mặt khay. Trạng thái cuối và redraw/đơn tiếp theo chỉ có táo trên khay, không dựng lại rổ đã giao. Giữ số lượng, hai thứ tự giao, sai không đổi đơn, NPC vẫy và reduced motion (đặt táo thẳng lên khay, bỏ rổ ngay). Reuse asset/frame, không sinh ảnh mới.

Game typecheck, Addition và gallery contract PASS. Adapter kiểm dấu hỏi trước giao, phép toán sau giao, sai không complete, rổ bị hủy, đủ quả đúng vùng khay và redraw giữ trạng thái với cả normal/reduced motion. Canvas/audio thật và ảnh gallery mới pending Founder manual QA; visual fingerprint invalidate mẫu delivery/A04/av_010. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

## So tổng trên đĩa cân và giữ đáp án trong ô — Founder 05/10/2026

Activity compare/av_012: tăng pan từ 175 lên 290px theo đúng tỉ lệ asset, treo đĩa tại cán y=505. Hai nhóm ứng với mỗi biểu thức đặt trong lòng đĩa tại x±58, tối đa 3 quả/hàng, token36px; đặt quả gần mặt đĩa thay vì pile tọa độ giỏ khiến táo nằm trên cán. Kéo dấu đúng thì ô nhận hiện dấu >/< / =; toàn pan group mang cả hai nhóm khi nghiêng. Cân được nới chân để phù hợp đĩa, giữ data/scoring.

Rà các ô nhận: Arithmetic giữ số/biểu thức và nay bổ sung dấu/operator; shared Phase3 token number_socket đánh dấu để phản hồi số/dấu tại đúng tọa độ sau đáp án đúng (grid, ô thiếu toán, so biểu thức), weekday hiện tên ngày trong ô; spatial-position đặt táo tại ô đúng, shape-sort giữ hình trong ô. MissingNumber/03E và CompareBalance/03C vốn điền tại gesture đã được thêm hold; FriendlyBoss ô so sánh cũng hiện dấu. Các ô nhận này giữ feedback ít nhất1100ms qua FeedbackSequence trước next question, kể cả reduced motion; vòng animation còn đang chạy vẫn tham gia gate hữu hạn. Sai không tự điền đáp án đúng. Không đổi backdrop/tokens vật lý khác, không sinh ảnh mới.

Game typecheck, Addition và gallery contract PASS. Adapter kiểm hai nhóm/tổng số quả trong pan, bounds không nằm trên cán, dấu hiện trong ô; handler shared Phase3 kiểm số/operator/dấu và hold trước chuyển lượt. Canvas mobile/desktop, âm thanh và ảnh gallery mới chờ Founder manual QA. Visual fingerprint invalidate các mẫu Arithmetic compare/A05, shared ô toán/grid, 03C/03E/boss và spatial/calendar liên quan; chưa capture ảnh mới. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

## Hai nhóm trên xe và giỏ trước/sau vượt 10 — Founder 05/10/2026

- `av_008` và xe hai chuyến `av_015`: khay 1 giữ số hạng đầu, khay 2 chứa toàn bộ quả kéo thêm. Thả lên khay 1 vẫn snap vào khay 2; không lấp khay 1 theo tổng. Resize/sai giữ hai nhóm, xe vẫn chạy và bánh xe quay sau đúng.
- `av_014`: cùng một giỏ lúc đầu → sau khi thêm, như `av_005`; tổng 11–20, không cân/khay mười/giỏ thứ hai. Chạm xem lại; đáp án đúng hiện trong ô trước lượt mới. Quả xếp hàng trực tiếp, không tạo asset mới.
- Admin `phase3-fields.tsx` đổi tên lựa chọn/mô tả minh họa. Compiler chung đổi lời hướng dẫn. Giữ activity/ID/schema/đề và cách chấm, không migration hoặc biến ENV mới; preview Tạo/Sửa dùng cùng runtime.
- Visual fingerprint tự đổi theo Game/shared source: ảnh cũ trong thư viện mất hiệu lực (fingerprint toàn catalog). Mẫu trực tiếp ảnh hưởng A03 với `missing`/`balance`/xe và A06 xe; Founder dùng Thử lại ảnh hoặc Tạo lại toàn bộ ảnh để lưu ảnh Canvas mới. Chưa chụp Canvas/kiểm ảnh thật trong phiên AI vì không được tự mở browser.
- Verification: Game/Web typecheck, `check:addition-village` (6.000 replay, 500 boss, drop nhầm khay, giữ hai nhóm, giỏ trước/sau vượt 10, reduced-motion và cold-cache), `check:template-gallery` PASS. Canvas/touch/audio/ảnh gallery mới còn pending Founder manual QA.

## Căn ô táo trên xe ở lượt tiếp theo — Founder 05/10/2026

Sửa `cartFruitPoint`/`cartPile`: táo luôn cao 35px, cùng tâm hàng/cột như khay bên phải. Nhóm ban đầu vượt 10 có khay mười bổ sung phía trên cùng nhóm: 11 = 10 ở khay chính + 1 ở khay bổ sung; nhóm kéo thêm vẫn riêng bên phải. Không thu nhỏ táo hoặc nhét ba hàng vào khay hai hàng. Vùng thả nhận cả khay bổ sung. Admin cập nhật mô tả; cấu hình/đáp án/schema giữ nguyên, không thêm ENV hoặc asset. Regression kiểm 11/14/18 quả, tâm ô, kích thước, số lượng và drop nhầm khay. Visual fingerprint tự invalid ảnh cũ; mẫu xe A03/A06 và ảnh mới trong gallery còn pending Founder manual Canvas QA, chưa tự browser capture.

## Hai cách chơi hai bước trong Admin — review Founder 05/10/2026

Giữ `av_015`/A06 mặc định hai lượt cộng làm quen, hai đáp án (`journeyVersion:3`); không đổi node sang biểu thức đầy đủ hoặc đổi revision đã chơi. Thẻ đánh dấu lượt 1/2 reuse `number_tile` gỗ 64px, thay `number_stone`; không sinh art mới. Admin A06 — Biểu thức hai phép tính và S05 — Trừ qua hai bước có trường Cách chơi hai bước: làm quen hai lượt cộng hoặc biểu thức đầy đủ (`journeyVersion:2`). Chế độ đầy đủ cho sửa độc lập cả hai dấu ++/--/+-/-+, kiểm lượng trung gian/kết quả 0–20; chỉ trả lời kết quả cuối. Preview/Tạo/Sửa/OCR dùng cùng form/runtime.

Xe biểu thức đầy đủ chỉ có khay trái và xe, không có rổ phải; phép trừ đưa quả về khay trái. Fruit là con của container đồ đựng, chuyển hệ tọa độ khi snap, nên táo nằm trên xe và chạy cùng xe trong feedback. Không đổi layout picnic/tiệc nhận quà. Compiler lời hướng dẫn tương ứng; gallery mô tả A06/S05 đồng bộ. Tests chạy kéo thật qua input adapter cả bốn dấu, kiểm số quả cuối, parenting/chuyển động xe, kết quả trong ô và marker gỗ. Không biến ENV, asset mới, migration hoặc Git writes. Visual fingerprint toàn Game invalid ảnh cũ; actual Canvas/ảnh A06/S05 mới và touch/audio vẫn pending Founder manual QA, không tự browser capture.

**Verification lượt review mới:** Game/Web typecheck, `check:addition-village`, `check:template-gallery`, `check:teacher-forms` PASS. Form regression kiểm đổi chế độ, sửa hai dấu, lưu payload và giữ metadata; 6.094 hành trình hai phép tính qua model. Canvas/thumbnail thực tế chưa nghiệm thu.

## Đồng bộ 12 trạm Làng Cộng vào Kho game Admin — Founder 05/10/2026

**Chỉ đạo mới thay phương án chỉ nhập nháp:** 12 trạm đang test được chuyển thành revision CMS xuất bản, giữ đúng ID/thứ tự/payload/prompt/đáp án/star thresholds/campaign/boss. Catalog client lấy `GET /api/learning/catalog?regionId=addition_village` từ DB; chuyển đảo/resize/boss dùng catalog này. DB trống/lỗi không trả catalog source Cộng; offline chỉ dùng snapshot Admin đã xuất bản từng tải về. Revision lịch sử legacy/v2/v3 vẫn dùng để chấm/retry các lượt cũ; các revision CMS đã tải được giữ trong cache phiên và local storage.

Bootstrap transaction/advisory lock nhập game thiếu, chỉ promote draft do importer tạo nếu payload/tên/prompt/campaign nguyên vẹn; không ghi đè author edits, hidden/deleted hoặc revision đã xuất bản, không phục hồi placement bị Admin xóa. Tạo placement cho các game mới/promote. Curriculum supplement vẫn unverified, không tuyên bố đối chiếu SGK. Endpoint Kho game sau author guard hoặc lần tải catalog Cộng đầu tiên chạy migration đã được Founder yêu cầu. Sau đó Admin sửa/tạo revision/preview/publish theo flow hiện có, API nạp active published revision; bản draft không lên map.

**Evidence local 05/10:** request HTTP thật đến API trên localhost:3000 trả `source:database`, 12 level `published`, revision `av_<ID>_cms_import_v3`. Đối chiếu cả 12 payload, tên/prompt, thứ tự, đáp án, star thresholds và campaign PASS. Mock migration kiểm promotion draft nguyên vẹn, giữ edited/hidden/deleted/published, không trùng revision/placement và rollback. Không đọc ENV hoặc mở browser. Lệnh regression: `pnpm --filter @math-for-kids/web exec tsx ../../scripts/check-addition-admin-catalog.ts` (đối chiếu response lưu `/tmp/math-addition-catalog.json` từ API thật).

**UI A06 / av_016, av_018 (và lượt boss dùng cảnh này):** bỏ thú bưng giỏ và hai khay trên nguồn bên trái; chỉ rổ lớn chứa đúng lô quả. Kéo nguyên rổ lên bàn, nghiêng/đổ từng quả rồi rổ rỗng trở lại bên trái. Hai nhóm trên bàn giữ đúng toán hạng: 9+3 → khay trái9, khay phải3; quá10 dùng khay phụ cùng phía cho đúng nhóm, không gom tổng thành10+2. Preview Admin và client dùng cùng renderer. Visual fingerprint invalid ảnh cũ; ảnh mới A06 và Canvas/touch/audio thực tế còn pending Founder manual QA.

Local/Vercel reuse DB/auth/storage hiện có, không ENV/key/dependency/schema mới. Deploy/restart Web và Game cùng source, tải lại trang; Kho game lọc Lớp1/Làng Phép Cộng/Đã xuất bản để sửa từng mã `av_...`. Rule mới trong AGENTS§20/router/navigator: mọi lần tạo/sửa game phải kiểm và đồng bộ Admin trước, preview/runtime/gallery cùng lượt. Typecheck và regression không thay nghiệm thu mỹ thuật.

## Sửa kẹt chuyển đảo và tải catalog — Founder 05/10/2026

Nguyên nhân kẹt: path chưa có catalog/actor nhưng `startPathIdle` gọi `heroBody.add/setScale` trước reveal, khiến chuyển đảo dừng tại overview. Guard actor/pathPose giữ đường chuyển view hoạt động cả lúc dữ liệu trống; màn chờ/thử lại không tạo node từ source Cộng.

Client đọc snapshot Admin đã publish (memory/local storage) ngay khi dựng đường đi; cache memory30s, stale snapshot được revalidate nền và callback cập nhật map khi revision mới về. Prefetch catalog Cộng tại overview, dedupe request theo region và timeout8s. Rừng trước đây dựng seed ngay rồi tải API nên có vẻ nhanh hơn; cache publish giúp Cộng tránh phải chờ lại mỗi lần vào. API rỗng thật cập nhật cache rỗng, không phục hồi trạm hidden/deleted từ source. Không ENV/key/schema/dependency mới. Deploy Game cùng Web hiện có, tải lại trang.

Evidence: HTTP API Cộng local200 khoảng0,47s; không phải đo tải PNG/browser. `check-campaign-resume.cjs` kiểm idle lúc chưa có actor, cached-first, single-flight, fresh revision callback và timeout (timer8s rút ngắn trong mock). Typecheck PASS. Founder manual click island/cold cache/ảnh/Canvas pending; gallery visual fingerprint tự invalidation, không tự browser capture.

Kiểm rộng `check:performance` còn lỗi harness scene-handoff cũ thiếu `document.body` (không phải browser/runtime evidence); không tuyên bố toàn suite performance PASS. Không đổi runtime/harness counting không liên quan. Regression riêng catalog/chuyển đảo và gallery PASS.

## Luồng tải đảo và chọn vùng Admin — Founder 05/10/2026

Rừng có game đã xuất bản trong Admin; đường khởi tạo seed MVP trong client là cơ chế dựng nhanh kế thừa, không có nghĩa nội dung Rừng không thuộc Admin. Làng Cộng hiện prefetch catalog tại overview và dựng ngay từ snapshot Admin đã tải (memory/local storage), revalidate nền30s, single-flight theo vùng, timeout8s. Lần đầu không có snapshot cần API một lần; hiển thị chờ/thử lại, không truy cập actor chưa tạo. Đảo mới tuân thủ cùng flow Admin-publish → snapshot → render nhanh → đồng bộ nền theo AGENTS§21, không tạo catalog client độc lập. API trả rỗng phải bỏ trạm, hidden/deleted không phục hồi từ source; giữ revision cũ riêng cho retry.

Lỗi form manual ghi Làng Phép Cộng “chưa mở”: vùng seed còn `is_active=false`; importer trước đây DO NOTHING với vùng có sẵn và early-return khi đủ12 game nên không sửa cờ. Helper sửa cờ vùng Cộng khi có placement xuất bản; migration upsert và API curriculum dùng cùng helper. Không đổi payload/revision hoặc mở các đảo còn lại, không bỏ unlock của bé. Admin refresh form để nạp curriculum mới, chọn Lớp1/Làng Phép Cộng.

Không ENV/key/schema mới, dùng DB hiện có; deploy Web và Game cùng source. HTTP catalog thật sau sửa trả200/12 published; regression metadata hoạt động chỉ khi có published placement, preserve games/revisions PASS. Tạo/Sửa/OCR và ảnh Canvas thật còn Founder manual QA; không mở browser hoặc đọc ENV.

## Sửa treo giữa fade đảo → đường đi — 05/10/2026

Catalog trả về giữa fade trước đây hủy tween của path container, nên callback không ẩn overview và mở input. WorldMap hiện hoãn rebuild catalog đến cuối fade, tách hủy path motion khỏi fade, chốt transition một lần khi resize/stop và phục hồi sau750ms nếu tween bị destroy. Giữ flow snapshot Admin/SWR, không sửa blueprint/gameplay. Regression `node scripts/check-campaign-resume.cjs` kiểm response giữa fade, normal/reduced motion, callback trễ, resize finalizer và deadline. Canvas thực tế pending Founder manual QA. Không ENV/key/dependency/schema mới.

**Map riêng theo đảo — 05/10/2026:** Node/bảng tên/font/hit area đồng nhất; đường đi và bước nhảy được phép khác theo vùng. Làng Phép Cộng dùng bước ngang290px, cao độ riêng và đuôi cuộn300px; vào đảo/resize/revalidate lấy đúng `regionId`. Reuse assets và catalog Admin hiện có; không thêm/sửa ENV hoặc key local/Vercel. Deploy Game theo quy trình hiện có rồi tải lại trang. Kiểm tra bằng `pnpm --filter @math-for-kids/game typecheck`, `pnpm check:addition-village`, `pnpm check:template-gallery`; Founder manual QA path/scroll/hop/resize còn pending.

**Sửa touch giả lập mobile — 05/10/2026:** Phaser mặc định phát hiện touch một lần lúc boot. Bật DevTools mobile sau khi trang khởi động desktop có thể không có touch listeners, trong khi điện thoại thật đã có touch từ boot. `gameConfig.input` bật cả mouse và touch capture từ đầu; canvas dùng `touch-action:none` để browser không chiếm thao tác kéo. Dùng cùng config cho client/preview Admin; không đổi blueprint/revision/placement, ENV, key hay dependencies. Local/Vercel deploy Game theo quy trình hiện có rồi reload một lần để nhận config mới; sau đó đổi desktop/mobile không cần khởi tạo lại input. Founder manual QA kéo hai chiều, chạm node, mouse desktop và điện thoại thật còn pending; không tự browser test/capture.

**Verification touch giả lập:** `node scripts/check-touch-emulation.cjs`, Game typecheck, campaign/map regression và `pnpm check:template-gallery` PASS. Test sử dụng TouchManager thật của Phaser với boot desktop không có touch, rồi gửi touch sau boot; xác nhận listeners/capture và mouse vẫn bật. Không phải browser/manual evidence. Không đổi visual/default game; chưa tạo hoặc duyệt ảnh gallery mới.

## Chuyển vật tự do và mũi tên hướng dẫn — 05/10/2026

Renderer arithmetic dùng chung client/Admin preview cho phép cầm mọi quả trên nguồn của phép cộng hoặc phép trừ, mỗi lần chuyển một vật. Phần số lượt + dấu dưới biểu thức đầy đủ được thay bằng asset Chibi `fruit_transfer_arrow` và đúng `tokenAsset` phía trên: cộng hướng khay → xe/bàn, trừ hướng xe/bàn → khay/giỏ nhận. Các màn cộng kéo từng quả dùng cùng cue; không thay biểu thức, số lượng, đáp án, campaign hay published revision. A06/S05 và các default chuyển vật bị ảnh hưởng cần tạo lại ảnh gallery; fingerprint runtime/manifest tự invalidate. Không ENV/key/schema mới. Canvas/mobile và ảnh mới pending Founder manual QA.

## Review số lượng trên mũi tên — Founder 05/10/2026

A06/S05 chế độ biểu thức đầy đủ (`journeyVersion:2`, gồm ++/--/+-/-+) hiện số lượng của phép tính đang thao tác trước tokenAsset, phía trên mũi tên. Ví dụ2+3+4: giữ3 bên trái dâu trong cả lượt đầu; sau quả thứ3 hạ vào xe, cụm số/dâu/mũi tên fade out180ms rồi hiện cụm4 của lượt sau220ms. Khi hoàn tất lượt cuối, ẩn cue và mở lựa chọn đáp án. Hướng mũi tên vẫn theo cộng/trừ; không hiển thị số bước hoặc giảm số yêu cầu theo từng quả. Reduced motion chuyển trạng thái trực tiếp. Reuse number glyphs, fruit_transfer_arrow và tokenAsset canonical; giữ khoảng cách số/quả, không đè biểu thức/props.

Client và Admin preview dùng chung ArithmeticAdventureBoard; giữ payload/compiler/default/đáp án/revision/placement hiện có (bao gồm av_015 mặc định hai lượt làm quen). Source visual revision invalidate ảnh gallery A06/S05 và các mẫu dùng transferCue; ảnh mới/Canvas/touch/resize còn Founder manual QA pending, không tự browser capture. Không thêm ENV/key/schema/dependency; local/Vercel deploy Game và Web theo flow hiện hành, refresh preview/client.

## Popup chinh phục đảo lần đầu — 05/10/2026

Sửa lỗi báo từ iPhone: boss Admin `review_manifest`/`03GPlus` trước đây không được nhận diện để chúc mừng. Victory nay kiểm placement/policy boss, không phụ thuộc route renderer, và dùng boss actor đúng gameplay. Regression bao phủ nhân vật/hồ sơ thứ hai trong cùng tài khoản, callback cũ và roster/sync độc lập theo `childId`. Không thay revision/payload game hoặc reset tiến độ. Xem phần điều tra trong [hợp đồng popup](docs/phases/phase-03-grade1-expansion/island-clear-celebration.md#sửa-lỗi-founder-test-iphone--05102026); test iPhone thực tế còn pending.

Sau reward boss cuối đảo, Victory hiển thị popup Chibi đúng boss vỗ tay, lời chúc theo tên đảo/lớp, pháo hoa sprite nhẹ và âm vỗ tay/lấp lánh gốc 3.2s. CTA Về bản đồ thế giới mở world-overview để xem unlock/reveal theo progression hiện có. Chỉ firstCompletion, lưu claim theo bé/lớp/đảo; không lặp khi replay, resize, preview hay thay revision. Rừng nf_010 và Cộng av_019 đã nối; bốn đảo chưa triển khai không bị tự mở. API catalog cung cấp gradeLevel metadata, không đổi payload/toán/reward. Asset mới độc lập có prompt/manifest; audio tạo bằng `python3 scripts/generate-island-celebration-sound.py`, không cần dịch vụ/key. Chi tiết: [hợp đồng popup](docs/phases/phase-03-grade1-expansion/island-clear-celebration.md). Tests Node/lifecycle + typecheck + gallery; actual Canvas/audio/mobile/ảnh mới pending Founder.

## Bài thiếu số hai bước trong giỏ — Founder 05/10/2026

Mở rộng cấu hình Admin A03 (Phép cộng thiếu số) và S03 (Phép trừ thiếu số), giữ mặc định một bước. Trường **Số bước của bài thiếu số** cho chọn Một bước/Hai bước. Hai bước dùng cùng màn03EPlus, `adventureVersion:2`, `mode:two_ops`, `activity:missing`, `journeyVersion:2`, `a/b/c/op1/op2/answerSlot`; không thêm catalog client hoặc instance tự publish. Admin chọn độc lập hai dấu ++/--/+-/-+ và đúng một ô trống ở a, b, c hoặc kết quả. Kết quả trung gian và cuối phải là số nguyên0–20; compiler tính đáp án, giữ metadata khi Tạo/Sửa/OCR manual review/preview/lưu. Chuyển về một bước đổi ôc vềb. Không đổi blueprint/revision/placement đã publish của av_005/av_014 hoặc dữ liệu Founder đã test. Khi Founder chọn cấu hình mới và lưu/publish trong Admin, client nhận immutable revision qua flow hiện có.

**Bé chơi:** thấy biểu thức hai phép tính với một ô trống. Một giỏ ở giữa hiện lượng đầu, giữ800ms; từng quả thêm rơi vào giỏ hoặc từng quả lấy ra bay lên và fade350ms. Giữ kết quả bước đầu500ms rồi minh họa bước thứ hai; sau cùng giữ lượng cuối và mở trả lời. Không hiện lời hướng dẫn chứa giá trị của ô trống. Chạm giỏ xem lại cả hai bước; khóa trả lời trong animation, sai sau khi xem xong vẫn được chấm bình thường. Wrong answer/resize giữ trạng thái đã xem; reduced motion hiện lượng cuối trực tiếp. Bước có lượng0 vẫn chuyển hữu hạn; shutdown kiểm board/scene sống.

**Art và parity:** reuse wicker_basket, tree_apple/berry/carrot/life_square_cookie, number_glyphs/math_signs/number_socket/number_tile và background canonical; không asset gap, không trích ảnh mockup. Preview Admin và client cùng ArithmeticAdventureBoard/compiler, practice giữ hai dấu và vị trí thiếu số; validator dùng cùng compileContent. Gallery mô tả A03/S03 cập nhật; visual fingerprint invalidation cho renderer chung. Actual A03/S03 thumbnail generation và Canvas/touch/audio/mobile/resize chưa kiểm, Founder manual QA pending; không tự browser capture.

**Local/Vercel:** không ENV/key/schema/migration/dependency mới; deploy Game/Web theo flow hiện có rồi refresh Admin/client. Trong Admin chọn A03/S03 → Hai bước → nhập ba số, hai dấu và ô trống → preview → lưu revision/publish theo quyền hiện có. Mẫu một bước và revision cũ giữ tương thích.

**Fix bấm đáp án một lần — Founder 05/10/2026:** Thẻ đáp án ArithmeticAdventureBoard trước đây chỉ chọn thẻ khi tap và chờ tap ô trống; gây cảm giác đơ ở9−□+2=7. Thẻ đáp án nay tap một lần gửi vào luồng chấm, giữ canAnswer/animation gate và kéo thả; pointerout hủy tap, release không có press không nộp lại. Thao tác chọn/chuyển quả vẫn giữ riêng. Preview Admin/client cùng runtime; không đổi blueprint/revision/placement/đáp án, ENV/key. Visual fingerprint invalidation; ảnh gallery và Canvas thực tế Founder QA pending, không browser capture. Deploy Game/Web theo flow hiện có, reload preview để nhận code mới.

## Đăng xuất / đổi Google trong game — 05/10/2026

Bản đồ → Cài đặt (bánh răng) → **ĐĂNG XUẤT** → màn Google → chọn tài khoản khác hoặc thêm tài khoản ở Google. POST Better Auth `/api/auth/sign-out` phải xác nhận thành công trước khi chuyển guest; giữ hồ sơ và bài chưa sync theo từng gia đình. Sign-in yêu cầu bộ chọn account; auth request có timeout 12s. Không gộp hai Google vào cùng gia đình. [Handoff và Founder QA](docs/reports/family-account-switch-2026-10-05.md).

Không thêm ENV, key, service, dependency hay migration. Local giữ Vite `/api` proxy; Vercel Game giữ same-origin rewrite hiện có. Dùng cấu hình Google OAuth/Neon/Better Auth đã hướng dẫn, không cần lấy key mới; không đặt secret vào Game. Redeploy Game để nhận thay đổi, Web API `/api/auth/sign-out` đã thuộc Better Auth route hiện có. Kiểm `pnpm check:family-account`, Game typecheck và gallery contract; Google/mobile/logout thật cùng ảnh gallery sau fingerprint mới vẫn Founder manual QA pending.

## iPhone 12: quay lại chọn bạn / vùng màn hình — 05/10/2026

Founder báo quay từ bản đồ về danh sách bạn đã lưu bị đơ. Source có resize handler gọi scene.restart cho mỗi resize, trong khi viewport Safari có thể phát nhiều resize/scroll và ScaleManager.refresh. Đã bỏ restart ở nhánh roster, giữ nguyên sprites trong một container và chỉ cập nhật nền, vị trí nút đóng chuẩn và dịch roster theo tâm khi logical width thay đổi. Không preload/copy snapshot/restart vì resize, không đổi profiles/rewards/Admin content. Regression phát300 resize và width1920→2240→1920 kiểm không restart/không thay container. Đây là khắc phục nguy cơ có evidence source; chưa chứng minh toàn bộ nguyên nhân máy đơ trên iPhone thật.

Full màn hình: game hiện FIT trong vùng visualViewport trừ safe-area để tránh notch/home gesture. Thanh Safari và khoảng trống do tỉ lệ Canvas là hai việc khác nhau; chưa có ảnh mobile/version iOS để xác nhận phần Founder gặp. Manifest/meta đã hỗ trợ Home Screen web app; iPhone mở Safari → Chia sẻ → Thêm vào Màn hình chính → bật Mở dưới dạng ứng dụng web nếu có → mở icon và xoay ngang. Nút MỞ RỘNG MÀN HÌNH hiện có hướng dẫn này. Không ép fullscreen API khi không được browser hỗ trợ, không bỏ safe-area hoặc stretch/crop game tùy tiện. [Apple hướng dẫn](https://support.apple.com/en-lamr/guide/iphone/iphea86e5236/ios). Không sửa scale chung trong lượt này khi thiếu ảnh actual; kiểm thử mobile display capability/viewport hiện có, Founder thực tế pending.

Founder QA: back từ path/overview→danh sách bạn, lặp10 lần, chạm Chơi tiếp/Thêm bạn, xoay và ẩn/hiện thanh Safari; đối chiếu mở Safari vs Home Screen. Nếu còn đơ, cần trace/tình trạng tab trên thiết bị; không kết luận test mock đã sửa toàn bộ máy. Game typecheck/character-selection/mobile-display/gallery kiểm bằng script, ảnh gallery thật pending theo fingerprint source mới. Không ENV mới, không migration, không Git/deploy.

### iPhone12 PWA — bản sửa sau khi Founder làm rõ05/10/2026

Founder đã dùng PWA; viền đen còn xuất hiện và đơ sau chơi lâu→quay chọn bạn. Đã thêm full-bleed visualViewport cho PWA ngang (Safari tab/portrait giữ safe-area cũ), preload roster theo avatar đã lưu và trim unused textures trước preload với explicit keep keys. Giữ FIT/asset identity/dữ liệu; kiểm typecheck, character/mobile/performance/gallery PASS; actual iPhone memory/FPS/nút quanh notch và gallery QA pending. Chi tiết tại `docs/reports/iphone12-character-return-2026-10-05.md`. Không ENV/key/schema/dependency mới; deploy Game cùng source hiện tại, Web/config local/Vercel giữ nguyên. Không claim bản production đã đổi khi chưa deploy.
