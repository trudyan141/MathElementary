## Sông — tile v5 đã đạt native seamless,05/10/2026

Founder đã cho phép script nối mép: **“cho phep làm di”**. Đã tạo runtime PNG v5 riêng từ runtime v4 bằng `scripts/repair-river-tile-seam.py`, chỉ sửa128px mép phải,1951 cột/93,84% giữ nguyên pixel; source hash không đổi. Không dùng mockup pixel, không flip panel runtime. `pnpm check:region-map-art` mặc định kiểm v5: **mean0/max0/nativeEdgesIdentical=true**. Candidate v1–v4 giữ nguyên file/status fail và vẫn audit được qua file args. Agent đã xem full tile và [ảnh nối native](reports/subtraction-river-native-seam-v5.png); đây là art diagnostic, không Canvas/gameplay/gallery evidence.

Registry thêm `subtraction_river_path_tile_v5` nativeSeamReady=true; form draft mới đề nghị v5, saved Admin draft/revision không tự đổi. Admin chọn **Tile v5 — mép khớp**, kiểm **Lặp nguyên tile** và **Tới mép nối tiếp theo**, sau đó node/bảng tên/hero/Nene qua mô phỏng tiến độ và resize. Notice phân biệt pixel gate đạt với Founder manual QA còn pending. Client render vẫn pool3/culling/proportional scale.

**Chưa publish/mở Sông:** runtime release capability=false,15 game Sông chưa tạo/publish, client WorldMap consumer chưa nối. Không authenticated DB save/publish, region activation, migration, browser test, git hoặc deploy. Quyền nối mép không thay nghiệm thu Canvas/mobile/gallery. Gate tiếp theo là Founder kiểm map Canvas trước triển khai màn1; plan15 trạm/ba mini game mới/extension/domain trong10→20 giữ nguyên. Các đoạn “chờ cho phép script” phía dưới là lịch sử trước phản hồi này.

## Sông — preview tiến độ/khung thiết bị và tile v4,05/10/2026

Admin map preview thêm **Tiến độ mô phỏng** đầu/giữa/hoàn thành tuyến; glow/dấu hoàn thành/khóa theo mô phỏng riêng, không nhầm lifecycle published với tiến độ thật. Trạm hidden/draft không bị mô phỏng completed/current; không có placement thì không thêm game hay actor giả. Hero mẫu/Nene vẫn cùng canonical foot-anchor, chỉ một cặp tại trạm focus. Thêm khung16:9/4:3/19.5:9/9:16 để kiểm Phaser FIT và nút **Tới mép nối tiếp theo** căn mép tile giữa Canvas, session/version/origin guard giống preview hiện hành. Đây là công cụ manual QA, chưa thay kiểm thiết bị thật và không ghi thưởng/child state.

Runtime candidate v4 giữ cảnh giữa, đơn giản hóa mép bằng image_gen; copy nguyên PNG và lưu sidecar/manifest. Native mean6.1129/max217 vẫn fail, registry false và publish gate giữ đóng. Bốn candidate chưa đạt; không dùng mirror để bỏ qua. Đã hỏi Founder cho phép script nối mép chỉ trên runtime tile AI (không mockup); cần câu trả lời trước khi sửa pixel bằng script. Concept V3 đã duyệt giữ nguyên. Map/content Sông chưa publish, chưa nối client gameplay,15game còn chưa triển khai. Next: sửa seam theo cách được phép → Founder kiểm map Canvas → từng màn Admin/game theo plan.

## Sông — lưu/publish map Admin đã có source,05/10/2026

Đã bổ sung nút **Xuất bản revision map** và `/api/admin/region-maps/subtraction_river/publish`. Server kiểm bản nháp đã lưu, vùng active, runtime/native seam, đủ15 trạm ở lần ra mắt, đúng một boss cuối tuyến, compiler, prerequisite chỉ trỏ về trạm trước, node/bảng tên nằm trên cầu. Manual QA là xác nhận chủ động trên UI; thay form/revision/catalog sẽ bỏ xác nhận. Publish transaction SERIALIZABLE chỉ chuyển published map pointer; compare cả draft/published head và fingerprint placements/game revision, conflict409; không tạo/publish game, reorder, mở vùng hoặc sửa child unlock.

**Chưa publish DB thật/chưa rollout:** runtime capability vẫn false, cả ba tile candidate chưa đạt native seam. Candidate runtime v3 (khác concept V3 đã duyệt) có mean8.4493/max182; preview chọn v1/v2/v3, tất cả nativeSeamReady=false. Không kéo dãn background; không coi mirror preview là seam đạt. API client vẫn released:false/map:null/levels:[]; cache service đã chuẩn bị nhưng chưa nối WorldMapScene. Sông15 game/ba mechanic mới chưa triển khai. Founder Canvas/mobile/gallery manual QA pending.

Checks: `pnpm check:region-map-publication`, authoring/snapshot/gallery, Game/Web typecheck PASS (DB/network mocked; timeout thật). `pnpm check:region-map-art` FAIL đúng gate native seamless. Không browser/ENV read/git/deploy hoặc POST có phiên Admin. Các checkpoint phía dưới là lịch sử, phần chưa có publish ở gói đầu đã được thay bằng source hiện hành này. Gate tiếp theo: hoàn thiện tile seamless và nghiệm thu Canvas map, rồi từng màn/Admin game theo plan đã duyệt.

## Sông — API snapshot và cache đã có source,05/10/2026

Đã thêm public read-only `/api/learning/region-map?regionId=subtraction_river`, published-map/placements transaction nhất quán + fingerprint, và client snapshot service30s/dedupe/8s timeout/scene guard. API Sông vẫn `released:false,map:null,levels:[]`; không publish, không tạo15game hoặc đổi child unlock. Service chưa nối world-map gameplay vì native seam/Canvas/content gates chưa đạt. [Handoff chi tiết](subtraction-river-delivery.md#snapshot-apicache-chuẩn-bị-rollout--05102026).

`pnpm check:region-map-snapshot`, Game/Web typecheck, gallery contract PASS; test DB/network mocked, timeout8s thật. Không ENV/key/schema/migration mới; không browser/POST Admin/git/deploy. Actual Canvas/mobile/gallery và native seamless còn pending. Status chưa phát hành Sông; frontend source authoring/preview đã có, backend read+cache đã chuẩn bị.


**HTTP evidence05/10/2026:** GET local `/api/learning/region-map?regionId=subtraction_river` trả200,`source:database,released:false,map:null,levels:[]`, fingerprint64 ký tự; vùng sai trả400. GET catalog Cộng vẫn source database15 levels. Đây là kiểm read-only API thật, không chứng minh published-map/nonempty branch DB thật; các branch publish/capability/seam trong check vẫn mocked.

## Sông — tiếp sau V3 được duyệt,05/10/2026

V3 concept được Founder duyệt. Admin draft editor đã có **Canvas preview** `/curriculum/maps/subtraction_river` → Game `/map-preview.html`, dùng node/foot-anchor chung WorldMapScene, thực placements Admin, pan/culling/pool3 panels và finite error/retry. Bản nháp mới dùng geometry cầu650/660/650/640; không sửa DB draft cũ/15game Cộng. Chưa POST live/publish/map client/unlock. [Chi tiết/evidence](subtraction-river-delivery.md#triển-khai-tiếp-sau-founder-duyệt-v3--05102026).

Tile runtime được generate riêng từ concept rồi chỉnh mép bằng image_gen; **cả hai native seam chưa đạt**, `pnpm check:region-map-art` báo failure có số đo. Preview cho chọn candidate v1/v2, kiểm lặp nguyên và so sánh phản chiếu; không dùng phản chiếu để nghiệm thu native seamless. Gate kế tiếp là sửa seam và Founder manual map Canvas/mobile, không hỏi duyệt lại V3. Game production build (bao gồm map-preview.html), Game/Web typecheck, map authoring/addition/celebration/gallery regression PASS. Native-seam art audit FAIL, không phải rollout-ready. Actual gallery capture/batch còn pending, không browser tự test.

## Sông Phép Trừ — đã bắt đầu gói Admin map,05/10/2026

Founder cho phép bắt đầu plan sau khi đã chốt đủ năm mục. **Gói nền Admin map đã có source, chưa phát hành Sông:** màn `/curriculum/maps/subtraction_river` (đi từ Chương trình & kỹ năng → tab Sông → Biên soạn bản đồ Sông), API Admin đọc/lưu draft, shared contract/validator và revision bất biến. Mỗi lần lưu tạo revision mới, dùng expectedRevisionId để chặn ghi đè phiên khác; giữ published pointer độc lập. Danh sách trạm từ placement Admin; không seed/source catalog Sông hoặc ghi đè15 game Cộng.

API GET chỉ đọc; POST author-authorized provision hai bảng map mới bằng DDL additive trong transaction khi lưu bản nháp đầu tiên. Schema cũng có trong migration hiện hành. Chưa gọi POST lưu live vì request shell không có phiên Admin (GET thực trả401); chưa chạy migration/đọc ENV. Chưa claim đã tạo map/15game trong DB. Map draft authoring và Canvas preview đã có source; chưa publish/public map snapshot/client consumer/unlock hoặc ba mechanic mới.

- `pnpm check:region-map-authoring`: PASS validator/layout,23nodes dynamic,immutable draft,optimistic conflict/rollback/release,no publish/content mutation,empty authoring. Database mocked, không evidence DB/R2 thật.
- Web `tsc --noEmit --incremental false`: PASS; `pnpm check:template-gallery`: PASS contract tests. API local Cộng vẫn source database,15 published, boss av_019 order15/revision av_019_cms_import_v3. Không sửa gameplay Cộng.
- [Mockup path v1](mockups/p3-sr-path-v1.png) và [sidecar](mockups/p3-sr-path.prompt.md): rejected-by-Founder05/10/2026: không theo hai background runtime Rừng/Cộng; dựng lại sau khi xem các tham chiếu trong art/audio, copy nguyên generator output. Không runtime asset/không thumbnail/crop. Desktop/tablet concept, mobile/Canvas còn pending.

**Concept map mới:** sông lớn + cầu ngang làm tuyến node/di chuyển, thay lối đất men bờ; background-only không có node/UI/nhân vật. Xem [art/prompt cập nhật](subtraction-river-art-and-audio.md). Đã generate [background-only v3](mockups/p3-sr-bridge-background-v3.png), [sidecar](mockups/p3-sr-bridge-background-v3.prompt.md); Founder đã duyệt concept, chưa nghiệm thu runtime tile/layout cầu/Canvas/seam.

**Gate hiện tại:** **V3 đã được Founder duyệt; runtime tile candidates và Admin Canvas preview đã có**; sửa native seam và kiểm manual map trước publish/client rollout. Job nền không có header/title, sao/sồi thưởng, node, bảng tên, UI hoặc nhân vật; các phần này runtime ghép riêng. Theo [shared workflow](../shared-asset-screen-workflow.md), “Generate only gaps for the current screen/view, review its assets, implement that screen…” và gate từng view, không đi tiếp toàn bộ15 gameplay trước manual accept. Có thể manual mở Admin để xem/lưu draft hiện tại; bản draft không mở đảo cho bé. Kế tiếp tile/action gap map → review → Canvas preview chung Admin/client + publish contract/snapshot/SWR → Founder map QA, rồi màn1. Runtime gallery fingerprint thay do shared-types thêm file; ảnh thực cần server batch/repair theo contract, chưa capture/upload/duyệt ảnh mới. Không browser/commit/push/deploy.

## Tối ưu client mobile — Founder duyệt, 05/10/2026

Runtime hiện hành **`phase3-v24-client-performance`**, giữ gameplay đã nghiệm thu. Màn thưởng pool sồi/tia sáng, counter tại chỗ, sửa scale24–36px, resize chốt tổng thay vì replay, watchdog active-time6giây; handoff phục hồi input40giây. Budget96MiB xử lý cả image Phase3/shared không còn consumer, pin preload cache-hit/live/paused/loading/global animation. Không hạ backing render hoặc đổi art trước số đo. [Báo cáo triển khai](../../reports/client-performance-implementation-2026-10-05.md).

Script mới `pnpm check:client-performance`; Game/Web typecheck, performance, addition, sorting, celebration/gallery đã kiểm. iPhone12 Canvas/FPS và49ảnh gallery mới còn Founder manual QA. Giữ15published game Cộng tại API hiện hành, không đổi payload/revision/placement;12trạm là baseline đã bàn giao. Không ENV/key/service/dependency/migration mới; không cần lấy hoặc gán key mới ở local/Vercel. Local reload Web/Game/preview; Vercel Founder phát hành đồng bộ hai project cùng source theo quy trình hiện có. Chưa commit/push/deploy hay browser tự test.

## Founder review Sông Phép Trừ — cập nhật 05/10/2026

Founder xác nhận Làng Cộng hiện **15 trạm Admin**, đã kiểm API local `/api/learning/catalog?regionId=addition_village`: source database,15 published placements, boss av_019 order15/revision av_019_cms_import_v3. Ba trạm bổ sung là Thêm dâu vào xe, Giảm bớt hàng trên xe, Kiểm tra táo trong giỏ; giữ payload/revision/campaign Founder đã tạo. Các đoạn12 trạm bên dưới là lịch sử baseline, không catalog hiện hành hoặc điều kiện unlock mới.

- [Plan Sông tiếng Việt cho Founder](subtraction-river-founder-review-2026-10-05.md): Founder đã duyệt15 trạm (14 thường+boss10 câu),3 mini game mới riêng Sông và3 extension, concept/cast/popup. Progression Cộng vẫn giữ; cha mẹ Google đúng chủ được chủ động mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật. **Miền số tăng dần trong10→đến20 đã chốt**, chưa triển khai Sông.
- [Map/mockup/asset/action/audio](subtraction-river-art-and-audio.md) và [handoff Admin/runtime/cache/API](subtraction-river-delivery.md).
- Yêu cầu mới: **Admin tạo/preview/publish map revision và game placements trước → client snapshot Admin đã publish hiện nhanh → API fresh thay map/catalog tạm**, kể cả danh sách rỗng/hidden/deleted. Map editor/revision là gói mới cần xây, chưa có bằng chứng đã triển khai.
- Chỉ cập nhật tài liệu và đọc API local trong lượt plan; không code/generate/publish/browser/ENV/git mutation. QA Canvas/production còn pending. Work package hiệu năng iPhone12 giữ ưu tiên trước rollout; kế tiếp review mockup chi tiết theo phạm vi số đã chốt; các mục Founder đã chốt không hỏi duyệt lại. Checklist manual Admin đã có§20 và được bổ sung trong contract Admin; chưa tự mở đảo.

## Founder nghiệm thu Làng Phép Cộng — 05/10/2026

Founder xác nhận trong chat rằng **Làng Phép Cộng đã OK và đã manual test**. Ghi nhận gói đảo Cộng của Phase 3 là **accepted-by-Founder**, tuyến 12 trạm (11 thường + boss 10 vòng). Xác nhận này thay các dòng chờ nghiệm thu Làng Cộng trong handoff trước; không phải xác nhận đã hoàn tất toàn bộ sáu đảo, QA toàn catalog Admin, ảnh gallery/R2 hay kiểm seam PNG bằng công cụ. Giữ nguyên ID, published revision/placement và lịch sử đã thống nhất; lượt tài liệu này không sửa nội dung Admin hoặc source gameplay.

Founder đồng thời báo client hơi giật/lag/đơ trên **iPhone 12**, rõ nhất lúc nhận quả sồi sau màn chơi. Đây là work package hiệu năng mới trên baseline đã nghiệm thu. **Ưu tiên điều tra và review phương án tối ưu trước khi tiếp tục đảo kế tiếp**; không tự mở Sông Phép Trừ hay coi hiệu năng mobile đã đạt.

- [Báo cáo và phương án cho Founder](../../reports/client-performance-founder-review-2026-10-05.md).
- [Handoff kỹ thuật riêng cho AI thực thi](../../reports/client-performance-ai-handoff-2026-10-05.md).
- Nghiệm thu dựa trên lời xác nhận của Founder; chưa có trace/FPS/iOS version/URL bản test được gửi trong lượt này. Các checklist chi tiết cũ giữ để truy vết, không được dùng để phủ nhận nghiệm thu của Founder hoặc tự suy thành log đã test từng case.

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

# Phase 3 — Trò chơi bổ trợ Toán lớp 1, sáu vùng đất

## Gallery — thử lại từng card, 05/10/2026

Kiểm lại lần ba: khôi phục handler/spinner picker đã quay về source cũ; HTTP kiểm bundle Admin cổng3000 xác nhận đang phục vụ `retry(t.id)` và worker sửa riêng. Test JSX/gallery và Web typecheck PASS; chưa browser/Canvas/R2 thật, không đổi ENV.

Sửa theo test lần hai: handler card đã truyền ID cụ thể; spinner/aria-busy giữ đến server confirm, footer hiển thị mã mẫu. Bấm card tạm dừng full batch đang resume và giữ tiến độ; muốn resume phần còn lại dùng nút Tiếp tục ảnh thiếu. Kiểm handler JSX thật trong Node và trạng thái worker; Canvas/R2/browser thực tế còn Founder QA pending. Không đổi cấu hình môi trường.

**Thử lại ảnh** chỉ chụp và lưu mẫu mặc định của card đó, cập nhật pointer/URL WebP mới trong kho hiện tại; không tạo full batch hoặc chụp các mẫu khác. Nút có cả trên card đã có ảnh. **Tiếp tục ảnh thiếu** resume UUID batch cũ theo pending từ server, giữ ảnh đã lưu; **Tạo lại toàn bộ ảnh** chủ động tạo generation mới cho toàn catalog. Mở/scroll/card lỗi vẫn không tự capture. Server kiểm file ảnh sửa trước khi cập nhật index; retention bảo vệ ảnh sửa/current/backup. [Contract](admin-game-gallery.md). Không thêm ENV/key/service/dependency/migration; local và Vercel reuse R2 sẵn có, dev fallback disk như trước. Fingerprint toàn Game vẫn có thể invalidate các mẫu khác khi source đổi. Kiểm gallery mock/temp storage và typecheck; Canvas/R2 thực tế và Founder manual QA pending.


## Overview — sửa theo Founder 05/10/2026

Rừng và Làng Cộng không nhấp nhô; chỉ đảo có bé đứng mới có sao xoay/lấp lánh và hào quang động. Bỏ cửa nhỏ overlay cả trong reveal và sau khi mở Cộng. Reuse landmark hiện có, không sinh asset mới; Canvas Founder QA pending. Chi tiết trong [bàn giao runtime](addition-village-runtime-handoff-2026-10-04.md#overview-theo-phản-hồi-founder--05102026).

## Runtime 12 trạm đã nối — tiếp tục 05/10/2026

Theo yêu cầu Founder “làm hết plan, không cần ngừng”, source hiện kích hoạt **addition-illustrated-v3: 11 trạm thường + boss10 vòng**, đã nối các board tương tác, ba bối cảnh, hai đáp án cho mỗi bài hai chuyến, map/node số theo Rừng (đã bỏ icon/landmark theo phản hồi05/10), reveal3giây, versioned retry và validator client/server. Đã bổ sung quay bánh xe mỗi chuyến, thỏ bưng/đặt hai khay, nơ trên giỏ/picnic và hai cánh cổng tiệc. Bản draft/v2/19 trạm bên dưới là lịch sử trước lượt tiếp tục này. [Bàn giao runtime, thay đổi và checklist Founder](addition-village-runtime-handoff-2026-10-04.md) là trạng thái hiện hành. Asset chỉ tạo/sửa bằng image generator; không sửa pixel bằng Sharp. Kiểm toán học/model/typecheck/gallery contract đã chạy; **Canvas/art/touch/audio/thumbnail mới và seam native của path chưa nghiệm thu**. Chưa đóng toàn Phase3.


## Cập nhật tiếp tục Làng Phép Cộng — 04/10/2026

Founder cho phép tiếp tục hoàn thiện đảo và yêu cầu xử lý asset chỉ bằng image generator. Tuyến chính vẫn đúng **12 trạm**. Chưa nghiệm thu gameplay làm lại.

- Sửa 3 lỗi TypeScript của compiler. Chuẩn bị `ADDITION_DRAFT_V3_LEVELS`: mỗi chuyến có một đáp án, chuyến 2 bắt đầu bằng số quả sau chuyến 1. **Không kích hoạt v3 trên tuyến hiện hành:** renderer minh họa chưa nối và action art chưa đạt; `ADDITION_LEVELS` tiếp tục trỏ bản illustrated v2 để tránh phát hành câu v3 với renderer cũ.
- Lưu bản v2 độc lập, resolver nhận rõ legacy/v2/v3; sync có nhánh kiểm blueprint legacy không version. Chưa coi toàn bộ resume/remediation của lịch sử là hoàn tất; cần kiểm tiếp client retry cho ID cũ bị gộp.
- Thuật toán boss dự thảo chọn10 trạm khác nhau, đủ7 kiểu tương tác, tránh kiểu lặp liên tiếp. Đã kiểm500 seed. Chưa có evidence boss Canvas.
- Khay tiếp liệu đã có; sinh thêm `orchard_ten_frame` (đếm trực tiếp đủ10 ô), `orchard_picnic_table`, copy nguyên PNG và thêm sidecar/shared registry. Founder QA pending; chưa nối props này vào renderer.
- Thử sheet thỏ rồi sprite đơn nhận giỏ và generator edit. Sprite đơn giữ identity tốt hơn nhưng còn viền đỏ/vàng ở chân/khe chân. Bản `assets/phase-03/drafts/white-rabbit-receive-draft-v1.png` **không được đăng ký runtime**. Không dùng Sharp chỉnh alpha/căn khung; chỉ đọc metadata để kiểm và copy file nguyên vẹn. Đây là asset gap còn chặn mẫu `av_005`.
- `pnpm check:addition-village`: PASS12 placement,6000 trường hợp replay trong miền số,500 boss seed, validator attempt legacy/v2/v3. Game/Web typecheck và `pnpm check:template-gallery` PASS. Đây là kiểm tĩnh, không chứng minh trải nghiệm Canvas.
- Gallery visual fingerprint hiện hash code/shared-types/public assets nên tự invalidate sau thay đổi. Mẫu A02–A06 liên quan cần ảnh gameplay mới khi renderer được nối; chưa chụp và Founder manual QA pending. Không mở browser, đọc ENV hay commit/push.

**Việc còn lại trước khi hoàn tất:** action thỏ sạch alpha; tích hợp và review `av_005`; triển khai các kiểu còn lại đúng bản review; client lịch sử/retry; reveal mây/khóa; bản đồ landmark; chụp gallery; Founder manual QA từng màn. Không đánh dấu Phase3 hoặc toàn Làng Phép Cộng hoàn tất.


## Founder xác nhận12 trạm — tiếp tục asset,04/10/2026

Founder xác nhận12 trạm trong source là đúng, yêu cầu làm theo [mô tả chi tiết12 trạm](addition-village-gameplay-review-2026-10-04.md). Không hỏi lại12/19. Bài hai chuyến theo mô tả: điền tổng sau mỗi chuyến, giữ vật thể giữa bước. Tiếp tục inventory/generate phần thiếu của mẫu đầu `av_005`, chưa code tiếp trong lượt chuẩn bị này. Nền vườn/xe quả đã sinh ở lượt trước; kiểm canonical giỏ/táo/thỏ/UI. Bổ sung khay táo rỗng và sheet action thỏ; kết quả ghi ở prompt book/manifest/review. Các lỗi source được audit phía dưới còn mở. Xác nhận phạm vi không phải nghiệm thu hình ảnh/runtime.

Kết quả asset lượt này: `orchard_supply_tray` v1 đã copy nguyên file vào shared registry, inspect ảnh và alpha; Founder QA pending. Sheet thỏ bốn pose đã sinh và thử sửa hai lần nhưng vẫn có fringe màu ở mép/baseline chưa đạt; giữ bản draft ở `assets/phase-03/drafts/`, không đăng ký làm texture runtime. Sheet action còn gap trước code. Không sửa source gameplay, không chạy lại typecheck vì source giữ nguyên; các lỗi audit vẫn mở. Manifest JSON parse PASS.

Gate kế tiếp: Founder xem khay/pose draft và phạm vi nối gameplay trước code; actor sheet phải sạch/aligned trước dùng runtime. Phân bổ các đảo/tổng111 trong tài liệu cũ chưa được sửa tự động; việc rút đảo Cộng được xác nhận nhưng không tự thêm7 node bù ở nơi khác.

## Rà soát docs và working tree — 04/10/2026, chờ Founder review trước code tiếp

Theo yêu cầu Founder trong lượt rà soát này: chỉ đọc, đối chiếu và kiểm tra; **chưa sửa source, chưa tiếp tục gameplay hoặc đảo mới**. Các handoff bên dưới được giữ nguyên để truy vết. Trạng thái kiểm tra hôm nay thay thế những dòng `typecheck PASS` trước đó đối với working tree hiện tại; không thay quyết định hoặc tự duyệt phương án thiết kế.

### Hiện trạng xác nhận từ source

| Phần | Đã có trong working tree | Trạng thái thực tế |
|---|---|---|
| 3.A kiểm kê | Audit nguồn và baseline legacy đã có | Đã có tài liệu; số đếm ban đầu là lịch sử |
| 3.B kho mini game/Admin | `GAME_TEMPLATES` có 17 lựa chọn legacy +32 profile Phase 3 =49; main đăng ký sáu scene H–M và hai adapter EPlus/GPlus cùng scene cũ | Có source/compiler/form; chưa đủ bằng chứng nghiệm thu từng trải nghiệm |
| Rừng | Seed có18 placement, gồm `nf_018` xe buýt và boss | Source hiện có; lượt này không sửa game hoặc seed Rừng |
| Làng Cộng lần đầu | Map/path, unlock sau Rừng hoặc fast-track, reward/badge, BossRun theo vùng và API đã có các nhánh tích hợp | Có source; Canvas/art/touch/âm thanh/DB thực còn cần review |
| Làng Cộng làm lại | `addition-island.ts` hiện có12 placement, 11 thường +boss; revision `addition-illustrated-v2`; compiler/generator mới và `ArithmeticAdventureBoard` đã được viết | **Đang dang dở**, không còn đúng với mô tả “chưa sửa source” của bản đề xuất cũ |
| Art cho gameplay làm lại | File và canonical registry của `orchard_cart`, `arithmetic_orchard_bg` đã có | Chờ Founder QA; không suy rằng đã nối runtime từ việc file tồn tại |
| Bốn đảo còn lại | Có landmark, kế hoạch và mechanic dùng chung | Chưa xác nhận có slice hoàn chỉnh gồm catalog/path/gameplay/boss riêng; không tính là đã triển khai đảo |
| 3.F nghiệm thu/release | Có checklist | Chưa hoàn tất; lượt rà soát không kiểm cloud, browser hoặc release |

### Các điểm phải xử lý trước khi coi bản mới chơi được

1. **Typecheck Game và Web cùng FAIL:** `arithmetic-adventure.ts` có3 lỗi tại dòng26,30,36: dữ liệu `orders`, `secondA` vượt kiểu được suy luận và truy cập `base[answerSlot]` không có kiểu hợp lệ. Đã chạy `pnpm --filter @math-for-kids/game typecheck` và `pnpm --filter @math-for-kids/web exec tsc --noEmit --incremental false`. Chưa sửa lỗi trong lượt này.
2. **Renderer mới chưa được nối:** tìm toàn bộ source chỉ thấy định nghĩa `ArithmeticAdventureBoard` và `ARITHMETIC_ART`, chưa có consumer/import. `Phase3GamesScene.variant()` vẫn dựng nhánh cũ, không dispatch theo `adventureVersion:2`. Vì vậy catalog/compiler mới chưa đồng nghĩa màn giỏ kéo thả mới đang chạy; `two_ops`, giỏ giao hàng và so sánh mới có nguy cơ hiển thị không khớp câu được compiler chấm.
3. **Tương thích revision chưa nối hết:** `additionBlueprintForVersion()` có resolver legacy nhưng chưa thấy consumer ngoài định nghĩa; client resolver và validator static đang lấy `ADDITION_LEVELS` mới. Cần kiểm đường resume/retry/sync/complete của19 blueprint cũ, nhất là7 ID không còn trên tuyến, trước khi phát hành bản12 trạm. Đây là rủi ro từ đọc source, chưa khẳng định đã gây mất dữ liệu thực tế.
4. **Reveal chưa đạt storyboard mới:** nhánh mở đảo vẫn fade/scale landmark và sparkle620–780ms; mây/khóa nằm ở nhánh đảo bị khóa. Chưa có diễn hoạt khóa nứt/vỡ và mây tản. Marker đã xem được ghi trước animation, khác đề nghị chỉ ghi khi hoàn tất/bỏ qua.
5. **Hành vi hai lần cộng cần Founder quyết định:** bản review mô tả điền tổng sau mỗi chuyến; compiler/board mới dùng một biểu thức, chỉ điền sau cả hai chuyến. Không tự chọn một cách hoặc coi đây là cùng trải nghiệm.
6. **Tài liệu scope còn lệch:** Master Plan/index/bàn giao vẫn ghi111 node,19 trạm Cộng; source đang12 trạm. Nếu Founder duyệt giữ12 và giữ nguyên số của năm đảo khác thì tổng sẽ104, nhưng104 chưa được duyệt. Không tự thay mục tiêu111 hoặc suy đã phê duyệt12 chỉ vì source có12.
7. **QA còn thiếu:** chưa chứng minh độ đọc trên mobile, vùng chữ/padding, hitbox theo pixel hiển thị, seamless tile, tương thích lịch sử, boss10 vòng hoặc ảnh gallery mới. Có cơ chế visual revision không phải evidence ảnh đã chụp/duyệt.

### Gói tiếp theo đề nghị Founder duyệt

**Ưu tiên hoàn thiện một mẫu `av_005` — Giỏ quà của thỏ, chưa nhân rộng sang đảo Trừ.** Bé thấy giỏ có3 quả và giỏ mẫu cần5, tự thêm/lấy lại quả, kéo thẻ số phần thêm vào ô trống; có chạm chọn–chạm đích, đáp án xáo theo seed ổn định, đúng có phản ứng thỏ/Nene, sai giữ đồ vật để sửa. Avatar theo hồ sơ; hints/requirements/mute/reduced motion theo setting. Chữ giữ dễ đọc, không đè giỏ/nhân vật hoặc co nhỏ cả khối để nhét nội dung.

Sau khi Founder duyệt phạm vi: sửa3 lỗi compiler, nối renderer và asset đúng màn, kiểm compiler/validator/replay và bảo toàn revision cũ; chỉ hoàn thiện mẫu này cùng ảnh gallery tương ứng. Kiểm canonical giỏ/quả/thỏ/ô nhận trước; nếu thiếu frame/action hay props đúng góc nhìn, trình bày asset gap và generate độc lập theo contract, không crop mockup. Chạy kiểm tra tĩnh phù hợp, bàn giao đường vào mẫu để Founder manual xem; sau feedback/acceptance mới nhân rộng các trạm khác. Mây/khóa và đổi mapping toàn tuyến là gói riêng cần duyệt, không kèm ngầm vào sửa giỏ.

Founder review: (a) giữ phương án12 trạm hay19 vị trí; (b) hai chuyến cộng điền sau từng chuyến hay chỉ cuối biểu thức; (c) cho phép bắt đầu gói sửa compiler/tích hợp và mẫu `av_005` nêu trên. Xem đầy đủ câu chuyện, mapping, thao tác và storyboard trong [bản review Làng Cộng](addition-village-gameplay-review-2026-10-04.md); các dòng “chưa triển khai” ở bản đó là snapshot trước source dang dở đang được rà soát, không là hiện trạng hôm nay.

Codex hiện không cung cấp công cụ Antigravity Interactive Artifact Plan native; mục này là tài liệu review tiếng Việt trong editor, không giả lập artifact hoặc cờ duyệt. **Gate hiện tại: Founder review trước mọi code tiếp.**

## Phản hồi chất lượng Làng Phép Cộng — 04/10/2026, chờ duyệt thiết kế lại

Founder yêu cầu lấy minh họa/kéo thả của Rừng làm chuẩn, giữ toàn bộ mini game Rừng, ưu tiên ít trạm có chất lượng. [Bản review chi tiết gameplay Làng Cộng](addition-village-gameplay-review-2026-10-04.md) đối chiếu đủ 19 trạm hiện có, nguyên nhân đáp án cố định, đề xuất 12 trạm/7 kiểu tương tác, assets/animation/flow từng trạm và reveal mây tản–khóa vỡ. Đây là **đề xuất chờ Founder duyệt**, chưa giảm catalog hoặc đổi source gameplay; phân bổ 111 phía dưới là hiện trạng trước đề xuất. Gate tiếp theo: duyệt mapping/cảnh rồi làm mẫu `av_005`, hoàn thiện Làng Cộng trước đảo tiếp theo. Game Rừng và lịch sử được bảo toàn.

## Tiếp tục lập kế hoạch sau Phase 2 — 04/10/2026

**Trình tự Founder điều chỉnh 04/10/2026:** 3.B gameplay đã được triển khai và nối vào Admin nhưng còn chờ Founder test/art QA. Vì Founder chưa có thời gian thử từng game, không đợi nghiệm thu toàn catalog mới dựng đảo. Làm theo từng đảo trọn gói: Làng Phép Cộng trước; hoàn tất mapping 19 node, map/path, mô tả animation mở đảo và animation liên quan, assets, code và bàn giao source; rồi mới sang đảo kế tiếp. Trình tự làm không tự quyết định progression/unlock của trẻ. Plan review tiếng Việt ở [founder-review-plan-2026-10-03.md](founder-review-plan-2026-10-03.md).

**Cập nhật sau yêu cầu Founder cùng ngày:** Phép Cộng là đảo mở kế sau khi hoàn tất đủ 18 placement hiện hành của Rừng (gồm `nf_018` và boss `nf_010`). Overview xếp trái-sang-phải, trên-xuống-dưới: Rừng ở góc trên trái, Làng Phép Cộng kế bên. Source slice Phép Cộng hiện có đủ 19 placement, path riêng, reveal một lần, 5 profile cộng hiện có, BossRun Sư Tử Vàng 10 lượt, background orchard, badge thưởng riêng và âm thanh chime. Source/API/validator đã nối; Founder vẫn cần xem Canvas, đường nối tile và art một lượt. Xem chi tiết [bản bàn giao đảo Phép Cộng](addition-village-delivery.md).

Bản review chính: [Phase 3 — kế hoạch tiếng Việt và brainstorm placement 04/10/2026](founder-review-plan-2026-10-03.md). Founder đã chốt khung 110 node ban đầu; sau bổ sung bus Rừng ngày 04/10, scope hiện hành là 111 node trên sáu đảo, 35 hồ sơ catalog draft, thử 33 công thức và layout riêng 03M. Theo chỉ đạo mới, mapping và implementation đi theo từng đảo, bắt đầu Làng Phép Cộng; mỗi đảo gồm map/path và storyboard animation mở đảo trước khi qua đảo kế. Founder QA catalog còn pending nhưng không chặn source đảo đầu. Các bảng 60/66/71 và 64-row là tư liệu lịch sử, không còn là mục tiêu.

## Gate 3.B — bàn giao toàn kho gameplay, 04/10/2026

Founder đã yêu cầu triển khai toàn bộ gameplay catalog trong 3.B trước; code hiện có nhưng chất lượng vẫn **implemented-awaiting-Founder-QA**. Chỉ đạo mới cho phép tiếp tục 3.D/3.E khi Founder chưa thử từng game/art: bắt đầu từng đảo một, không đánh dấu phần pending là accepted và không publish trial.

**Hiện có 49 lựa chọn Admin:** 17 preset cũ +18 profile H1–M3 +13 bài tăng cường +boss B10. Catalog lõi35 vẫn giữ; 14 lựa chọn bổ sung là form thử nâng cấp/boss, không phải14 hồ sơ lõi mới. Source đăng ký22 scene gameplay, gồm6 H–M và2 adapter `03EPlus`/`03GPlus`; compiler21 mechanic. Đã có gameplay, validator/chấm điểm, practice v2/fallback, form create/edit và mẫu cho các profile này. Count chọn số sau đánh dấu, compare ít hơn và sort giảm dần bật bằng version2 riêng; marking trace03O giữ contract đã duyệt. **Bổ sung 04/10:** seed Rừng thêm `nf_018` dùng 03M; lần seeding DB kế tiếp sẽ nâng catalog Rừng từ17 lên18 placement. Không đổi 17 preset Admin hay schema.

**Đọc report trước khi review gameplay:** [Report 3.B tiếng Việt](reports/phase-3b-manual-handoff-2026-10-04.md). Admin [Tạo game](http://localhost:3000/games/new), bật **Chơi thử bản nháp ngay trong form** hoặc lưu rồi mở saved preview/Chơi mới. Runtime mới nhất được ghi nhận `phase3-v20-chibi-manipulatives`; Web/Game cần đồng bộ. Các asset Phase 3 đã được đăng ký canonical; Founder art/Canvas QA vẫn pending. Không ENV/key/service/dependency/migration mới.

Typecheck Web/Game PASS; đối chiếu tĩnh17 blueprint seed với snapshot không đổi và20 asset key có file thật. Process3000/5174 lắng nghe. Chưa browser/runtime/cloud/mobile QA. L1 match hiện dùng đồ chơi khối mẫu; I2 application hiện chọn độ dài theo yêu cầu; front/behind và màn nhiều token cần Founder xem kỹ. Mapping110, source SGK citations, art riêng từng đảo, pool/ownership/reward boss theo đảo vẫn ở3.D–3.E. C07/C08/C09/C10/C11 phần catalog/DB/publish/region không được xem là đã khép bằng bản gameplay này.

**Trạng thái hiện tại:** source gói 3.D/3.E của **Làng Phép Cộng** đã được nối trong client/API/validator và có tài liệu bàn giao chi tiết. Founder review một lượt toàn đảo vẫn pending; không đánh dấu island accepted trước khi Founder xem Canvas/map/gameplay. Sau lượt review đó, xử lý feedback đảo Cộng rồi mới bắt đầu đảo Trừ. Phần chặng nền bên dưới là lịch sử.

### Handoff chặng nền trước khi Founder cho phép làm toàn bộ kho — lịch sử

## Gate 3.B đang triển khai — chặng nền tương thích 04/10/2026

Đã code chặng đầu, chưa hoàn tất 3.B và chưa nghiệm thu gameplay:

- C01: form sửa giữ số 0, đọc steps boss, giữ payload khi chỉ sửa metadata; bảo toàn trường mở rộng khi sửa field. Mechanic chưa có form bị chặn save thay vì lưu thành count. Chưa thay thế các form legacy bằng form mode mới.
- C02: story `compare_balance` route 03E theo dữ liệu; replay mới dùng descriptor version 2 để tránh nhánh so sánh. Descriptor version 1 và generator legacy vẫn được giữ để tái dựng lượt đã lưu.
- C03: PuzzleGate có contentVersionId, question IDs theo blueprint cloud; retry nhận ID bare/prefixed, giữ ID của thư cũ. Server nhận alias slot đúng mapping, completion đối chiếu câu của đúng practice seed; không sửa history đã lưu.
- C04: generator v2 giữ tập hình allowed/số slot, miền dãy số, dữ liệu và validation boss Admin đồng bộ; normalize kết quả qua compiler, fallback an toàn nếu không sinh được biến thể. Không đổi các recipe seed-specific Forest hoặc boss campaign sang luật 10 câu trong chặng này.
- C10: seed fallback nhận IDs/đáp án nhiều câu của các MG; chưa thay policy catalog DB unavailable/empty.
- Saved Canvas preview: nút Chơi mới dùng generator v2 cho 13 mechanic/17 preset hiện có. Form inline vẫn static; 3.C còn phải hoàn thiện manual catalog/mode mới và form playtest.

Runtime revision: `phase3-v16-legacy-compatible-practice-v2`. Web và Game cần chạy cùng revision, refresh trang preview; production phải phát hành đồng bộ, chưa deploy trong lượt này. Không ENV/service/dependency/migration/asset mới; chỉ reuse scene và asset hiện có. Typecheck Web/Game PASS; chưa chạy runtime test/browser hoặc xác nhận cloud/Founder QA.

Founder manual xem ở `/games/[id]/edit` (sửa tên game có số 0/dữ liệu riêng, kiểm dữ liệu vẫn giữ) và `/games/[id]/preview` (bài gốc rồi Chơi mới, đặc biệt story/dãy số/ghép hình/boss ba bước). Giữ draft khi thử, không publish trial lên tuyến Rừng. Kiểm lại replay/resume descriptor v1 đang lưu và retry thư ghép hình trên Game.

### Game nâng cấp đầu tiên — 03O / G04, chờ Founder QA

`count_composite` có mode opt-in `markingMode: 'trace'`: bé chạm các đỉnh theo vòng rồi chạm lại đỉnh đầu để khoanh hình đã đếm. Mỗi hình khoanh đúng có màu pastel riêng và hình nhỏ tương ứng trong khay bên phải. Hình mới nổi rõ khoảng 1 giây, rồi giữ màu tô nhẹ; chạm hình trong khay để tập trung xem, chạm lại để thấy tất cả. Khay giữ vị trí hình trong toàn sơ đồ để phân biệt ô nhỏ với hình lớn bao quanh; vuốt/wheel cuộn, không hiện số đếm hoặc hình chưa tìm. Khoanh lại cùng hình để bỏ cả màu tô và viền; chạm đỉnh vừa chọn để lùi nét. Không có bộ đếm tự động, không bắt khoanh đủ trước chọn số và không ghi marking thành attempt sai. Viền dùng math_rope_segment/math_rope_joint hiện có; không tạo asset mới. Dữ liệu không có markingMode giữ toàn bộ cách chơi cũ, kể cả nf017.

Admin `/games/new` và `/games/[id]/edit` → **Thám tử hình ghép** → **Cách tự đánh dấu khi đếm** → **Khoanh hình đã đếm bằng các đỉnh**. Form static preview giữ nguyên; lưu nháp rồi dùng `/games/[id]/preview` để thao tác Canvas và thử Chơi mới. Có thể tắt mode về “Quan sát và chọn số” trong form sửa. Validator/compiler/generator/preview giữ mode qua biến thể; đáp án geometry và question IDs không đổi.

Canonical consumers đã kiểm kê: math_rope_segment, math_rope_joint, icon_star, number_tile/glyphs, shape tokens, wooden_sign, loading_forest_clearing, selected avatar/Nene, pause/close và sparkle. Contract cập nhật ở [03O sidecar](../phase-02-admin-platform/mockups/03O-count-composite.prompt.md#phase-3b--g04-đánh-dấu-tự-đếm-04102026). Dùng layout/asset đã có; không thay PNG, không crop mockup.

Manual review: quạt tam giác parts=3 (hình nhỏ và lớn), lưới 2×2 (vuông/hình ghép), pentagon-house; thử khoanh cùng hình hai lần, nét sai, đáp án sai rồi sửa, resize giữa lúc khoanh, bật/tắt reduced motion, chuyển target shape và Chơi mới. Keyboard M chuyển khoanh/chọn đáp án, arrows/Tab chọn đỉnh, Enter/Space chạm, Backspace lùi nét; T vào/ra khay, arrows/Tab chọn hình nhỏ, Enter/Space bật/tắt tập trung. Confirm số 0 khi chọn loại hình không xuất hiện. So lại nf017 chế độ legacy không có thao tác khoanh.

Typecheck Web/Game PASS; chưa runtime/browser/cloud QA. Local đã xác nhận có process lắng nghe ở [Admin](http://localhost:3000/games/new) và [Game](http://localhost:5174/), không mở browser hoặc xác nhận trang đã render. **Gate màn 03O: implemented-awaiting-Founder-QA**. Theo shared workflow/phase-workflow-navigator, nhận feedback và nghiệm thu màn hiện tại trước khi triển khai màn gameplay tiếp theo. Chưa nâng cấp xong toàn bộ 17 preset, chưa dựng H–M hoặc boss mới.

Tiếp theo trong 3.B: tiếp tục pin mechanic/schema/version lịch sử (C07), dựng contract boss theo câu (C05), rồi nâng cấp từng preset và sáu layout H–M theo art/animation/manual QA của từng màn. Chưa tạo placement/đảo ở 3.D–3.E. 35 hồ sơ và 33 dạng bài vẫn là phạm vi chưa hoàn tất; chặng nền không được tính là đã enhance xong 17 game.

## Các tài liệu review và triển khai

Mở [kế hoạch review mới 04/10/2026](founder-review-plan-2026-10-03.md) trước. Bản này giải thích kiểm kê game, thứ tự làm, cách xếp 5 đảo và thao tác/animation dự kiến bằng tiếng Việt. [Kịch bản chi tiết 54 màn trước đây](founder-review-plan.md) và [bản đồ level](curriculum-level-map.md) được giữ làm tài liệu lịch sử; mapping sẽ được cập nhật theo audit mechanic và scope 111 node.

[Mô tả nâng cấp trò chơi nhỏ bằng tiếng Việt](nang-cap-mini-game-va-cau-hinh-admin.md): từng trò sẽ đổi thế nào, bé thấy gì, người quản trị nhập gì và cách giữ các bài cũ chạy nguyên như trước. Hợp đồng Phase 3 bổ sung yêu cầu giữ nguyên preset ID, blueprint cũ, level/progress Forest, attempts/history/rewards; nâng cấp mới phải tương thích ngược.

Các phần bên dưới và các tệp chuyên môn dành cho người triển khai. [Bản chi tiết kỹ thuật trước khi sửa cách viết](implementation-technical-notes.md) được giữ đầy đủ, cùng bảng 64 màn và bản Antigravity gốc. **Chốt mục tiêu theo Founder 04/10/2026:** Phase 3 hiện có scope 111 node (sau chỉ đạo bổ sung một game vào Rừng), dùng nhiều game khác nhau phù hợp từng đảo; không bắt buộc phủ toàn bộ kiến thức lớp 1. Ưu tiên bài đúng toán, vừa sức, dễ chơi và vui. Không thêm mechanic chỉ để lấp khoảng trống SGK; chỉ xác minh nội dung được dùng và nguồn được dẫn. Việc đối chiếu toàn bộ sách không còn là điều kiện triển khai. Bản tiếng Việt là nơi đọc/góp ý chính; các bản trước dùng làm lịch sử.


> **Baseline update 01/10/2026:** Founder xác nhận Phase1 DONE, map/closet fixed, baseline 266df0a. Phase2 [source-grounded plan](../phase-02-admin-platform/implementation-plan.md) có versioned bank/core placement/exam assignment, giữ three profiles/heroes/practice và closet rigs/wallet. Phase3 vẫn chờ riêng curriculum 64-row/edition và Phase2 integration; không mở năm vùng trong Phase2.
## Founder review contract — 01/10/2026 (Phase 1/3)

Áp dụng [plan implementation](../phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026): tối đa 3 slot tiến trình độc lập theo childId; 3 model MVP không đổi; guest localStorage/Google owned DB roster. Hints hand/flash/idle voice mặc định OFF, requirements mặc định ON và hai toggle độc lập. Chạm node → hop → vào gameplay trực tiếp; khung yêu cầu nằm trong gameplay, không nút Chơi/Chơi mới trên path. Chơi lại chỉ xuất hiện sau hoàn thành, tạo biến thể client deterministic theo template constraints, descriptor version/seed lưu theo slot, retry tái dựng cùng đề. Practice không cấp currency/star/unlock/quest, history riêng. Các template Phase 3 phải có generator/validator phiên bản rõ và kiểm chứng range/solvable/answer/prompt/prop trước khi mở Chơi mới; không dùng LLM runtime. Reuse canonical `math_kingdom`, `wardrobe_navigation`, `pause_gear`, `level_requirements_frame` nếu cùng context. Từng screen gap → generate/review → code/run → Founder QA. Build/headless không thay visual/Neon integration.


**Mục tiêu hiện hành:** Sau bổ sung xe buýt Rừng ngày 04/10, cập nhật scope thành **111 node curated** trên sáu đảo: 18 placement Rừng (17 game thường + boss) +93 node ở năm đảo mới; boss đã tính trong số node. Gameplay/Admin source đã có, Founder QA pending. Theo chỉ đạo mới, triển khai từng đảo trọn gói từ Làng Phép Cộng; không chờ QA toàn catalog, nhưng không ghi phần chưa xem là accepted. Lớp 2–5 vẫn thuộc Phase 4.

**Gate 3.A — lịch sử audit 04/10/2026:** [catalog-source-audit-2026-10-04.md](catalog-source-audit-2026-10-04.md) xác minh tại thời điểm audit 17 preset Admin, 14 layout, 13 mechanic, 17 seed Rừng; đích lúc đó là 35 hồ sơ/20 layout và 110 node. Bổ sung `nf_018` sau audit nâng scope map lên111; không đổi catalog Admin. 3.B đã được triển khai trong source; QA runtime/Founder vẫn pending. Theo handoff hiện hành, bắt đầu 3.D/3.E theo từng đảo, trước tiên Làng Phép Cộng.


**Handoff lịch sử — 02/10/2026 và quyết định trình tự cũ 04/10:** baseline 64 level/54 màn và các bảng 64-row/54-card được giữ làm lịch sử truy vết. Phạm vi 110 node/các bảng chi tiết là snapshot lịch sử; scope hiện hành là 111 node sau bổ sung xe buýt Rừng. Catalog draft 35 hồ sơ, 33 công thức, 03M riêng và boss 10 lượt vẫn còn hiệu lực. Riêng trình tự “Founder thử hết catalog rồi mới dựng đảo” đã được Founder thay đổi: nay làm đảo trọn gói từng cái, Cộng trước, sau đó Trừ, Hình, Đo, Thời gian. Overview dự kiến trái sang phải, trên xuống dưới, Rừng ở góc trên trái. Source 3.B đã có; QA còn pending.

**Baseline correction cho Phase 3:** 3 selectable MVP heroes và 9 khóa; phone game landscape với rotate-state continuity; hints OFF/requirements ON; audio browser default 02/10 và AUDIO-001 OPEN. Những references 12 avatars/portrait gameplay trong draft cũ chỉ là mở rộng tương lai, không là core generation obligation. Sách in trước 2026 có thể áp dụng theo [thông báo NXB](https://www.nxbgd.vn/bai-viet/nha-xuat-ban-giao-duc-viet-nam-thong-bao-ve-viec-su-dung-sach-giao-khoa-nam-hoc-2026-2027); vẫn phải chứng minh đúng source/lesson/page. Founder xác nhận Phase 2 đã hoàn tất ngày 03/10; một số handoff cũ vẫn ghi `implemented-awaiting-Founder-QA`, cần đối chiếu trạng thái/evidence trong audit 3.A.

## Đọc để triển khai theo deliverable

| Việc | Nguồn chi tiết |
|---|---|
| Review scope/decisions/gates | implementation-plan.md §§1–12 |
| Audit source/compatibility và 33 dạng bài | catalog-source-audit-2026-10-04.md + legacy-source-baseline-2026-10-04.json |
| Khung phân bổ 111 node và mapping theo từng đảo (3.D/3.E) | founder-review-plan-2026-10-03.md §3–4; curriculum-level-map.md là register 64-row lịch sử, cập nhật cho đảo đang làm trước khi code đảo đó |
| Input/math/task/feedback | mechanic-contracts.md + 02-client-ui-animation.md |
| Catalog/version/placement/progress/Admin | content-admin-integration.md |
| Mockup/production art | screen-inventory.md → 03 prompts → asset-reuse-matrix.md → 04 prompts → 05 review |
| Code/QA/release | 06-grade1-scenes.md + verification-and-release.md; evidence điền trong screen-inventory.md |

Review comment trỏ file/heading/dòng/quote; chỉ sửa phần được góp ý và contract phụ thuộc, giữ nguyên các mục khác. Native Antigravity artifact không được giả lập bằng frontmatter RequestFeedback/UserFacing; Codex review hiển thị nội dung có comment theo mục/dòng, approval được gửi lại chat để xử lý.

**Founder review cũ 02/10/2026 — DRAFT lịch sử:** [Phase 3 review plan R1](founder-review-plan.md) evaluates the Founder-supplied Antigravity roadmap, preserves its full original as a historical appendix, and proposes curriculum/design gates, per-screen QA, legacy/runtime validation, reuse of `isFastTrackEnabled`, and explicit review of `03M`. This is a review artifact, not approval of new mechanics, progression rules, SGK mapping or implementation. Phase 3.1 remains incomplete; existing accepted decisions retain authority.

Phase 3 mở rộng kho gameplay, Admin và năm đảo. Scope hiện hành là **111 node, 35 hồ sơ draft, thử đủ 33 dạng bài**; không tạo 111 layout. Mỗi boss là một node. Baseline 64 (10/12/12/10/10/10) là lịch sử; khung 110 ban đầu ngày 04/10 đã được điều chỉnh sau khi thêm game xe buýt vào Rừng.

## Regions and level counts

| Order | Region | Core learning scope | Grade 1 textbook themes | Levels | Phase 1/3 treatment |
|---:|---|---|---|---:|---|
| 1 | Rừng Số Học | Count, recognize numbers, compare quantities | Verify in adopted edition | 18 | 17 seed games + boss; thêm xe buýt `nf_018` |
| 2 | Làng Phép Cộng | Luyện tập bổ trợ phép cộng trong phạm vi 20 | Exact textbook alignment not claimed | 19 | 18 placement A02–A06 + BossRun `av_019`; source implemented, Founder QA pending |
| 3 | Dòng Sông Phép Trừ | Phép trừ trong10→đến20 theo Founder chốt05/10 | Verify in adopted edition khi dẫn bài/trang | 15 |14 thường+boss10 câu; ba mini game mới+ba extension đã duyệt, chưa triển khai |
| 4 | Thành Phố Hình Khối | Recognize plane shapes, simple solids and spatial relations | Verify in adopted edition | 19 | Thêm 19 node gồm boss; mapping chốt ở 3.D |
| 5 | Đỉnh Núi Đo Lường | Compare/estimate/measure using units taught in adopted edition | Verify in adopted edition | 18 | Thêm 18 node gồm boss; mapping chốt ở 3.D |
| 6 | Lâu Đài Thời Gian | Read exact-hour times; weekdays/calendar only as taught | Verify in adopted edition | 18 | Thêm 18 node gồm boss; mapping chốt ở 3.D |
| **Total** | **Grade 1** | Nội dung bổ trợ đã chọn | Xác minh nguồn khi dẫn | **111 node** | **18 placement Rừng +93 node ở năm đảo mới** |

The curriculum source remains the Grade 1 *Kết nối tri thức với cuộc sống* textbooks and the learning-outcome decisions already recorded in the Master Plan. Do not invent lesson/page alignment from the short region summary; ghi mục tiêu luyện của từng màn; chỉ ghi dẫn bài/trang khi đã xác minh. Không bắt mỗi kiến thức trong sách có một màn tương ứng.

**Adopted-edition gate for Phase 3.1:** Master Plan §1.3 retains old semester/topic tables for traceability only; they are explicitly marked unverified, including the former “13 topics” and Topic 9/12 assignments. Third-party older copies alone are not source approval; eligible older printings may be used when verified against the applied source and NXB guidance. Verify any exact edition/volume/topic/page claims and uncertain selected tasks. The 64-row game list can be approved without an exhaustive textbook-coverage audit. Do not invent page references, carry forward old topic numbers, or claim full Grade 1 coverage while this remains unresolved.

## Screen and system scope

- **World Map `02` has two separate sequential views:** `world-overview` shows six Grade 1 region landmarks but no level nodes. The player enters an available region, then sees a distinct `region-level-path?regionId=...` map for that region, with a clear return-to-overview action. Source currently has 18 Forest placements and 19 Addition placements. Addition opens when the child has completed the full Forest catalog, including `nf_018` and `nf_010`; it appears second on the top row. The other four landmarks remain gray/locked/inert. The next islands keep their future progression rules pending Founder review.
- **Reusable, extendable path map; region-specific art/data:** Phase 3 reuses shared node and path interaction components, with region-specific route geometry, hop spacing and environment art. Toàn bộ các đảo BẮT BUỘC dùng chung chuẩn Path Node Map đồng nhất (AGENTS §22): bảng tên trạm gỗ (`wooden_sign`) nằm cố định ngay dưới node tròn tại `(0, 80)`, kích thước chuẩn 188×46px, font chữ `'Baloo 2', 'Fredoka'` 17px, tuyệt đối không dời bảng sang bên hông hay phóng to khung bảng trên mobile/desktop. Đường đi/tọa độ/bước nhảy được phép khác theo đảo; dùng `layoutPath(catalog, height, regionId)` với cấu hình vùng, không ép bước ngang 260px cho mọi đảo. Rừng giữ 260px; Làng Cộng dùng 290px và nhịp cao độ riêng. Runtime generates one node per level record and extends the scrollable route with reusable path segments; the viewport/mockup never fixes the total count or endpoint. Phân bổ dự kiến hiện hành 18/19/19/19/18/18 content records, not UI caps. Boss status comes from explicit `isBoss` metadata and appears as a small flag on a normal node; existing curricula can keep boss as the final record without making the renderer infer it from order. Overview and path are separate views; never show level nodes over the six-region overview or create 111 unique pages.
- **Six region environments:** every region needs a distinct, art-directed environment/landmark and map assets. The five locked map landmarks are generated as individual reusable assets in Phase 1, then activated/recolored and expanded with region backgrounds/props in Phase 3. No region is a crop from a flattened map screenshot.
- **Gameplay:** map every level to 14 layout hiện có `03`, `03A–03G`, `03N–03S` and test for missing interaction. Proposed new mechanics are `03H` place value/number grid, `03I` length measurement, `03J` clock, `03K` calendar, `03L` solids/spatial relations, và `03M` xe buýt layout riêng. Audit 3.A đã phân loại khoảng trống; triển khai 18 hồ sơ ở 3.B, review contract/prompt theo từng màn trước mockup/assets.
- **Boss reviews:** one last level per region, counted inside that region's level total. Giữ preset `03G` legacy; dùng BossRun phiên bản theo câu cho boss mới (đúng 10 câu), tái dùng component khi phù hợp but create region-specific boss identity, props, question sequence, and cleared-path animation. A shared template does not imply a shared flattened scene.
- **Result and learning history:** update existing `04`, `04B`, `05`, and `07` to show region/level identity, region completion/badge, correct skill remediation, and six-region progress. Preserve the three reporting levels and the rule that a child/parent cannot edit game content.
- **Admin CMS:** Phase 2 Admin workflows must represent Grade 1 region, topic/skill, mechanic, level sequence, difficulty, publication status, source provenance, and version. Phase 3 adds the complete curated curriculum to that workflow; do not build a player-side content editor.
- **Responsive and input:** all changed/new player screens work on phones/tablets in landscape and desktop, with portrait rotate-state continuity, with touch equivalents and no hover-only actions. Admin pages remain responsive for the actual Admin workflow and embedded playtest.

## Design gates, then repeat asset/review/implementation per screen

Read [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md). Thứ tự hiện hành: 3.A audit → 3.B tất cả gameplay → 3.C Admin/manual QA → 3.D mapping → 3.E từng đảo → 3.F tích hợp. Package 03.1–03.6 dưới đây là trách nhiệm thiết kế/asset/code được áp dụng cho màn đang làm, không yêu cầu hoàn thiện thiết kế năm đảo trước gameplay catalog. Then repeat 03.4 → 03.5 → 03.6 for each screen/view or region variation in dependency order: generate only its missing assets, review, code the screen, run checks/dev server for Founder manual QA, fix/accept before the next screen. Package numbers are responsibilities, not a whole-phase asset-first waterfall. Chốt bài được chọn và cách chơi ở 03.1; không dùng việc phủ toàn bộ sách làm blocker. Các quyết định thiết kế chưa duyệt vẫn cần review.

1. **03.1 — Curriculum, screen inventory, flow, and IDs:** [01-screen-delta-mockups.md](01-screen-delta-mockups.md). Chốt screen-state và flow dùng chung; với từng đảo, chốt mapping node của đảo đó ngay trước khi dựng, không chờ Founder QA toàn catalog. Đồng bộ prerequisite đã duyệt, Master Plan và Full Screen Flow. Output `curriculum-level-map.md` được cập nhật theo đảo và `screen-inventory.md`.
2. **03.2 — Client UI, interaction, and animation contract:** [02-client-ui-animation.md](02-client-ui-animation.md). Turn each approved screen/mechanic storyboard into explicit states, triggers, runtime motion, asset needs, touch equivalents, responsive behavior, and reduced-motion behavior before creating mockups.
3. **03.3 — Generate screen mockups:** [03-mockup-generation-prompts.md](03-mockup-generation-prompts.md). Use copy-ready prompts for each approved Phase 3 layout/state and six region art variants; annotate storyboard motion and review desktop/phone compositions before asset work.
4. **03.4 — Generate production assets from approved mockups:** [04-asset-generation-prompts.md](04-asset-generation-prompts.md). Plan a complete reusable asset manifest/consumers, then generate only gaps for the current screen with prompts/sidecars. Reuse Phase 1/shared IDs/files; backgrounds can be generated anew for actual composition needs. Mockups are visual references only, never crops/runtime assets.
5. **03.5 — Asset review and coverage gate:** [05-asset-review.md](05-asset-review.md). Validate the current screen assets, family consistency, alpha/anchors/frames and mobile variants before its code. Global coverage of all screens/111 nodes is the phase completion gate.
6. **03.6 — Grade 1 implementation:** [06-grade1-scenes.md](06-grade1-scenes.md). Implement and run the current screen/state using its reviewed assets; Founder manually reviews it, fixes/acceptance precede the next screen. Later screens may still have planned assets.

`01-screen-delta-mockups.md` records current assumptions and selected-content/design decisions. `02-client-ui-animation.md` is the motion/interaction contract. `03-mockup-generation-prompts.md` and `04-asset-generation-prompts.md` are the operational, copy-ready generation instructions; update the contract, prompt files, sidecars, and manifest together whenever screen IDs, interactions, animation, mockups, art direction, or asset inventory change.

Each gate is mandatory. No Phase 3 animation contract or mockup generation until 03.1 is complete; no production asset generation until the animation contract is accepted and mockups are reviewed; the current screen enters 03.6 only after its own 03.5 review passes. No requirement to generate/review every region/asset before the first screen code. No autonomous browser/Chrome testing without explicit Founder permission (AGENTS Rule 8).

## Shared continuity and inherited initial loading

- **Asset clarification — Founder 02/10/2026:** Nền đường đi của tất cả đảo phải seamless horizontal infinity để hỗ trợ màn/ordered placements do Admin thêm động; `forest-path-panoramic.png` cũng cần review nối tile khi reuse. Đã đồng bộ [hợp đồng §6](../shared-asset-screen-workflow.md#6-quy-chuẩn-background-bản-đồ-đảo-vô-tận-seamless-horizontal-loop--virtual-culling), [prompt 03.4](04-asset-generation-prompts.md), [review 03.5](05-asset-review.md) và [reuse matrix](asset-reuse-matrix.md). Đây là cập nhật yêu cầu tài liệu; Phase 3 vẫn tạm dừng và PNG/runtime chưa được xác minh trong lượt này.
- Reuse Phase 1 `00C/initial-loading`, canonical avatar frame/UI, Nene/current selectable MVP avatar models/actions, token/reward/prop and same-context backgrounds from the shared registry. New mockup drawings do not authorize duplicate designs. Add family states/region variants only with real consumer needs and lineage.
- All six overview landmarks already planned/delivered in Phase 1 are reuse candidates, including the five initially locked ones. Activation is runtime tint/state; do not regenerate landmark identities just because they become playable.
- `00C` keeps a small bootstrap pack and real progress before landing; region packs load on demand using inherited loading components where needed, not all 111 nodes or all regional art at startup.

## Overall Phase 3 acceptance

- Six regions are visible and playable; all 110 curated nodes are mapped and accessible by the approved progression rules; all six region-end bosses are included in those counts.
- Each level has a clear supplementary learning objective, verified textbook citations when claimed, mechanic/template, question/answer data, Mức 1/2/3 mapping, asset consumers, progression dependency, and Admin publication/version state.
- All new screen IDs/states are in `docs/FULL_SCREEN_FLOW.md`, and every Phase 1 screen impacted by the six-region expansion is updated in both Flow and the build brief.
- Admin can create/import, review, edit, delete/hide, publish, and manage Grade 1 games for all regions; children/parents can only play and review progress.
- Screen layouts, generated assets, animation, audio, touch controls, persistence, and history work across required device sizes; no new screen or region is a static screenshot.
- Grades 2–5 have not been brought into scope.

Founder feedback contract 01/10/2026: reuse Phase 1 completion gate; navigation/next question must await finite feedback callbacks plus visible result hold, never an arbitrary short timeout. Reduced motion skips motion but retains result hold; pause/resize must not strand the gate. Comparison scales start neutral and reveal tilt only after a correct choice. Basket drop areas cover the prop; no subtotal that reveals the answer. Canonical asset geometry and selected character remain shared.

## Founder feedback 03M — 04/10/2026

Đã sửa [xe tám cửa, trạm hai khu và tương tác kéo khách](03m-bus-stop-interaction.md). M3 mẫu: kéo 2 bạn bất kỳ xuống sàn đào rồi kéo bạn chờ trên sàn xanh lên ô trống. Portrait nằm sau vỏ xe và đi cùng xe; cấu hình trên 8 khách dùng chuyển dãy. [Report thủ công](reports/phase-3b-manual-handoff-2026-10-04.md#03m--xe-buýt-riêng) đã cập nhật, chờ Founder QA.

## Bổ sung mỹ thuật/cast hiện hành — 04/10/2026

M3: trạm trái, xe phải chạy ra phải; nền đường/bụi bánh/engine nhẹ;10NPC mới tạo7hành khách khác loài, giữ mặt qua trạm. J3: bỏ đĩa xanh, bánh kem/kem/sô-cô-la trên bàn và3đồng hồ treo; ăn sáng cũ dùng bánh mì-sữa. B10: chọn1trong5boss ở Admin, mỗi boss4pose thật, blink/phản hồi; chưa gắn campaign island. H2/I/K thêm dây buộc/thước/lịch đúng bối cảnh; A02/S02 nhảy bằng avatar của bé.

Owner: [cast10NPC/5boss](npc-island-cast.md), [trạm03M](03m-bus-stop-interaction.md), [audit từng game +manual§9](reports/phase-3b-manual-handoff-2026-10-04.md#9-rà-soát-mỹ-thuậtbối-cảnh-sau-founder-góp-ý). Runtime v19 là mốc lịch sử của handoff art/cast; v20 là revision mới nhất ở dưới. 49 preset/35 core giữ nguyên; scope node hiện là111 sau bổ sung bus Rừng. Founder Canvas/touch/art QA pending; theo chỉ đạo mới, pending QA không chặn source/map đảo Cộng.

## Bộ chọn game có ảnh — 04/10/2026

[Contract modal và quy tắc cập nhật ảnh](admin-game-gallery.md), [hướng dẫn manual§10](reports/phase-3b-manual-handoff-2026-10-04.md#10-modal-chọn-game-có-ảnh--quy-tắc-cập-nhật-ảnh). 49 card từ default gameplay thật, virtual rows + một generator/cache. Khi game/art/layout/font/default đổi phải invalidate và chụp lại ảnh. Mốc v19 trong contract là lịch sử; revision mới nhất được ghi tại handoff §11 dưới đây. Founder manual ảnh/Canvas/performance pending; QA được tiếp tục ở checkpoint, không chặn source đảo Cộng theo chỉ đạo mới.

Founder feedback loading/card clipping đã sửa source: thumbnail timer loop, lỗi rõ, modal flex/scroll body, skeleton phân biệt active/queued và footer card. Xem [gallery fix/checklist](admin-game-gallery.md#sửa-theo-ảnh-founder--loading--clipping-04102026); typecheck PASS, manual QA pending.

Canvas ngoài modal nay unmount/remount + handshake, version riêng và chờ engine destroy; có skeleton/timeout/Mở lại Canvas. [Checklist manual](admin-game-gallery.md#phục-hồi-canvas-ngoài-modal--founder-04102026) pending, giữ gate3.B/3.C.

## Handoff hiện hành — chỉnh art và cache ảnh 04/10/2026

Runtime `phase3-v20-chibi-manipulatives`:11 asset được generate/gắn canonical cho đĩa/que đếm, que đo, lịch giấy,4 hình khối và nền bãi cỏ. Bàn chỉ giữ hoạt động ăn uống; dấu trừ nhỏ theo nét cộng. L1 cho Admin thử2–4 khối, cấu hình cũ vẫn2; trụ/nón chưa gán nguồn SGK/map. Modal giữ ảnh đã decode qua virtual scroll, không capture lại vì cuộn. [Chi tiết và checklist§11](reports/phase-3b-manual-handoff-2026-10-04.md#11-sửa-mỹ-thuật-hikl-và-nền-bài-học--04102026). Game/Web typecheck PASS, Founder manual art/Canvas/scroll pending. Gate3.B/3.C giữ nguyên; chưa mở3.D/3.E.

## Mobile shell dùng chung — 04/10/2026

[Luồng link mobile](../mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026) đã triển khai sau Founder duyệt: chơi ngay, fullscreen theo capability, Safari toolbar help tùy chọn, không cài trước chơi. Không thay scope đảo/gameplay. Game typecheck/build và check capability/lifecycle PASS; manual iPhone/Android/auth và ảnh gallery mới pending.


## Gallery — kho ảnh dùng chung, full batch và server notification 04/10/2026

Modal load WebP đã lưu trước, không handshake/dựng Canvas nếu đủ ảnh. Phần thiếu tự chụp ngầm và upload vào R2 hiện có (dev fallback disk). **Tạo lại toàn bộ ảnh** tạo backend batch toàn catalog, fresh capture + generation URL mới; worker cấp ứng dụng sống ngoài modal, resume thiếu sau reload. Backend status kiểm file thực tế và phát completion tới Web bằng polling; notification Admin chỉ báo thành công khi server xác nhận đủ. Không yêu cầu Founder mở trang export/import hoặc browser riêng. [Contract/checklist AI](admin-game-gallery.md#contract-triển-khai-hiện-hành--tự-chụp-tự-lưu-batch-và-thông-báo-server), `pnpm check:template-gallery`. Mock checks PASS; actual ảnh/R2/performance/manual QA pending. Giữ nguyên gate/scope đảo đang thực hiện, không deploy/commit/push.

**Gallery compact cards 04/10/2026:** Card tự cao theo nội dung, bỏ khoảng trống trước footer; virtual rows đo height thật khi resize/filter, giữ đủ mô tả/mã màn và cỡ chữ. Web typecheck PASS; Founder layout/scroll/mobile QA pending. Không đổi ảnh gameplay hoặc cấu hình môi trường.

**Gallery WebP-only — Founder 04/10/2026:** Card chỉ tải WebP đã lưu; bỏ fallback vẽ/chụp từng ảnh khi mở/scroll/mount hoặc kho lỗi/thiếu. Chỉ nút tạo lại toàn bộ/resume backend batch chưa xong chạy Canvas. Sau server confirm, đọc lại index; modal hiển thị **Kho WebP** cùng location/prefix và số file đúng phiên bản. R2 dùng prefix `template-gallery/v1/<revision>/<generation>/`; dev chưa có R2 lưu `.cache/template-gallery/` dưới cwd Web. Không thay ENV/key/local/Vercel configuration. Source revision đổi có thể khiến bộ ảnh trước không còn hiện hành; không dùng ảnh cũ hoặc tự capture thay thế. Kiểm logic gallery PASS; actual R2/ảnh/manual QA pending.

**Gallery revision/R2 — sửa 04/10/2026:** R2 có ảnh khác revision không có nghĩa upload thất bại. Local gallery APIs dùng fingerprint live source thay compile snapshot của từng route; browser nhận backend revision, Canvas evidence vẫn validate trước lưu. Production server giữ build fingerprint. Counter kho cập nhật từ server progress; lỗi revision tách lỗi storage. Sau đổi Next config, restart Web/Game local và reload Admin; các file R2 cũ được giữ. Không đổi ENV/key hoặc cần nhập lại cấu hình R2. `pnpm check:template-gallery` PASS; full49current batch/manual QA pending.

## Form ra đề trực quan cho 49 mẫu — 04/10/2026

`/games/new` và `/games/[id]/edit` dùng cùng form dành cho giáo viên: phép tính xếp theo biểu thức (đáp án tự tính), dropdown tiếng Việt cho hình/bối cảnh hợp lệ, ô chọn trực tiếp cho bảng số/mô hình, hàng nhập cho vật/độ dài/trạm xe và từng câu trong thử thách 10 câu. Không hiện JSON, schema/version, seed, mã asset hay tham số không dùng ở màn hiện tại; các giá trị nội bộ và metadata của bản đã lưu được giữ khi sửa. Trang Edit có đủ ba câu của thử thách cũ; hai trang dùng chung trường dữ liệu.

Sửa lỗi preview của dãy số/cộng/trừ/so sánh/story/boss: `LessonSession` nhận blueprint phải giữ screen mapping từ compiler, không gán screenId rỗng. Preview báo lỗi khởi tạo thay vì xác nhận đang chạy trên màn fallback.

A06/S05 hai phép tính dùng ba vùng ngang riêng: khay lấy thêm bên trái, xe/bàn giữa chứa số hiện tại, giỏ bên phải chỉ nhận vật đã bớt/tặng. Props thu nhỏ giữ tỉ lệ, không đè nhau; dấu tính/bước và lời đọc liên kết thao tác với biểu thức. Giữ blueprint và phiên bản v2/v3 đã lưu; không tự kích hoạt tuyến v3. Reuse canonical assets, không tạo/cắt mockup.

Kiểm tra: `pnpm check:teacher-forms` render cả 49 form trong Node, compile default, kiểm lesson sessions/đáp án, chỉnh biểu thức/token/tuần/trạm/boss và metadata; kiểm 6.094 cấu hình hai phép tính cùng các bước chuyển vật. `pnpm check:template-gallery` và Web/Game typecheck PASS. Không browser/ENV/DB/R2 thật trong kiểm tra. Fingerprint source Game/shared-types tự làm hết hiệu lực bộ ảnh gallery cũ; batch hiện có cần chụp lại đủ canonical catalog. **Ảnh WebP thực tế, Canvas/mobile/touch/voice và Founder manual QA pending.**

Không thêm ENV/key/service/dependency/migration. Local và Vercel dùng cấu hình hiện có; phát hành đồng bộ Web/Game khi được Founder cho phép.

## Chơi tiếp đúng vị trí — Founder 05/10/2026

Nút Chơi tiếp tại hồ sơ chọn đúng `childId`, truyền region của hồ sơ và đánh dấu resume cho WorldMap. Resume ưu tiên `currentLevel` đã lưu hơn cache node/scroll; không lấy `world-map-region` chung của phiên hay vị trí hồ sơ khác. Với profile cũ lệch world/level, ID `av_*` xác định Làng Cộng, `nf_*` xác định Rừng. Vị trí đảo/node được lưu vào roster local và đồng bộ profile khi vào/rời đường đi hoặc chọn node; node bị xóa/khóa vẫn fallback an toàn theo catalog. Overview đặt bé/sao ở đảo vừa dừng, không mặc định đảo cao nhất đã mở.

Bỏ rổ trang trí cạnh đá cuối của av_001/A02; không tạo hay sửa ảnh. `node scripts/check-campaign-resume.cjs` kiểm handler Chơi tiếp, hai hồ sơ, cache sai, persist và cold reload bằng adapter đã PASS; Game typecheck, Addition và gallery contract PASS. Canvas và ảnh gameplay/gallery mới chờ Founder manual QA. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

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

## Race catalog và fade bản đồ — 05/10/2026

Screenshot overview/path chồng alpha: response catalog gọi cancelPathMotion, killTweensOf(pathContainer) destroy tween fade không chạy onComplete/onStop nên khóa input. Hoãn apply catalog tới cuối transition, chỉ giữ response mới nhất; path cancellation không chạm fade đang chạy. Finalizer idempotent kiểm viewEpoch, chốt alpha/visibility và input, resize gọi trước reflow, deadline750ms phục hồi khi tween bị destroy; shutdown bỏ refs chờ. Giữ published snapshot/SWR và mọi blueprint Admin. Test actual WorldMap methods trong Node bao phủ response giữa fade, complete/stop/deadline/resize finalizer/reduced motion/late callback; không browser hoặc ảnh gallery mới. Không sửa UI mini game, Canvas transition manual QA pending.

## Đường đi riêng theo đảo — Founder 05/10/2026

Mỗi đảo được có hình dáng path, khoảng cách trạm, nhịp cao độ và bước nhảy riêng để đa dạng theo địa hình. Chỉ component node, bảng tên dưới node `(0,80)`, kích thước, typography, hit area và quy cách mỹ thuật phải đồng nhất theo AGENTS §22. Không ép toàn bộ map dùng bước ngang 260px của Rừng.

Làng Phép Cộng hiện dùng `REGION_PATH_CONFIGS.addition_village`: trạm đầu x=270, bước ngang290px, nhịp y ở canvas cao1080 là `[680,620,710,580,670,590,460,580,470,360,690,580,700]`, lặp theo catalog và co theo chiều cao; đuôi cuộn300px. `layoutPath(catalog,height,regionId)` và `pathWidth(levels,regionId)` cùng chọn cấu hình vùng khi vào đảo, resize hoặc revalidate catalog. Bé vẫn nhảy tới đúng tọa độ node bằng hop component chung, có reduced motion. Giữ catalog/revision/placement Admin hiện hành; sửa đường đi không thay nội dung game hay đáp án.

Reuse toàn bộ asset hiện có; không ENV, key, schema hoặc migration mới. Founder manual QA hình dáng đường đi, khoảng cách, cuộn cuối tuyến, resize và bước nhảy còn pending. Gallery fingerprint tự invalidation theo source Game; không tự browser capture.

**Verification lượt sửa path 05/10:** Game typecheck, `node scripts/check-campaign-resume.cjs` (vào Cộng đúng tọa độ riêng, resize giữ bước ngang, tail vùng, catalog/fade/resume) và `pnpm check:template-gallery` PASS. `pnpm check:addition-village` qua model/replay/validator/asset bounds rồi FAIL tại harness gameplay `Unknown asset fruit_transfer_arrow` (`scripts/check-addition-village.ts:117`), chưa tới check layout cuối file; không tuyên bố toàn suite PASS. Không đổi payload/default/revision Admin hoặc gameplay preview; không chụp ảnh mới. Canvas/path/thumbnail thực tế còn Founder QA pending.

**Sửa touch giả lập mobile — 05/10/2026:** Phaser mặc định phát hiện touch một lần lúc boot. Bật DevTools mobile sau khi trang khởi động desktop có thể không có touch listeners, trong khi điện thoại thật đã có touch từ boot. `gameConfig.input` bật cả mouse và touch capture từ đầu; canvas dùng `touch-action:none` để browser không chiếm thao tác kéo. Dùng cùng config cho client/preview Admin; không đổi blueprint/revision/placement, ENV, key hay dependencies. Local/Vercel deploy Game theo quy trình hiện có rồi reload một lần để nhận config mới; sau đó đổi desktop/mobile không cần khởi tạo lại input. Founder manual QA kéo hai chiều, chạm node, mouse desktop và điện thoại thật còn pending; không tự browser test/capture.

**Verification touch giả lập:** `node scripts/check-touch-emulation.cjs`, Game typecheck, campaign/map regression và `pnpm check:template-gallery` PASS. Test sử dụng TouchManager thật của Phaser với boot desktop không có touch, rồi gửi touch sau boot; xác nhận listeners/capture và mouse vẫn bật. Không phải browser/manual evidence. Không đổi visual/default game; chưa tạo hoặc duyệt ảnh gallery mới.

## Review chuyển táo bất kỳ, mũi tên và vật — Founder 05/10/2026

S05 “Giảm bớt hàng trên xe” và A06 biểu thức đầy đủ `journeyVersion:2` (++/--/+-/-+) dùng legacyJourney. Trước chỉ quả cuối có gesture; nay mọi quả của nguồn theo phép toán đều có drag/tap-select, khóa trong animation để mỗi lần commit đúng một vật, giữ thứ tự hai bước và chấm kết quả cuối. Xe trừ → khay trái; cộng khay trái → xe. Picnic/festival cùng renderer chỉ hướng bàn → giỏ nhận khi trừ và nguồn → bàn khi cộng. Không đổi immutable Admin payload/ID/version; sửa runtime/asset áp dụng cùng Admin preview, form mô tả A06/S05 đồng bộ. av_015 mặc định vẫn hai lượt làm quen, không ép sang biểu thức tổ hợp.

Cue dưới biểu thức bỏ số bước và mathSign, thay mũi tên + tokenAsset thực tế phía trên (táo/cà rốt/berry/cookie tùy Admin chọn). Màn harvest và lượt cộng thiếu-kết-quả kéo từng vật dùng chung cue. Kiểm kho shared/Phase1 không có mũi tên production phù hợp; generate mới asset canonical fruit_transfer_arrow (PNG RGBA2172×724, content1914×613), viền nâu/wood Chibi, dùng flipX cho hướng trái. Lưu original unchanged, prompt sidecar và manifest; không trích ảnh review/mockup. Normal/reduced motion giữ hướng/vật.

Tests kiểm mỗi quả nguồn đều movable, chọn quả đầu/giữa/cuối, hướng cue ở cả4 tổ hợp dấu, đúng token, không số bước dưới cue, số lượng cuối, accepted socket và fruit chạy cùng xe; kiểm file thật/frame/preload. Runtime visual fingerprint đổi invalidate gallery, trực tiếp A06/S05 và mẫu source-transfer; chưa capture/upload/duyệt ảnh mới do browser QA do Founder làm. Không ENV/key/schema/migration mới.

## Review số lượng trên mũi tên — Founder 05/10/2026

A06/S05 chế độ biểu thức đầy đủ (`journeyVersion:2`, gồm ++/--/+-/-+) hiện số lượng của phép tính đang thao tác trước tokenAsset, phía trên mũi tên. Ví dụ2+3+4: giữ3 bên trái dâu trong cả lượt đầu; sau quả thứ3 hạ vào xe, cụm số/dâu/mũi tên fade out180ms rồi hiện cụm4 của lượt sau220ms. Khi hoàn tất lượt cuối, ẩn cue và mở lựa chọn đáp án. Hướng mũi tên vẫn theo cộng/trừ; không hiển thị số bước hoặc giảm số yêu cầu theo từng quả. Reduced motion chuyển trạng thái trực tiếp. Reuse number glyphs, fruit_transfer_arrow và tokenAsset canonical; giữ khoảng cách số/quả, không đè biểu thức/props.

Client và Admin preview dùng chung ArithmeticAdventureBoard; giữ payload/compiler/default/đáp án/revision/placement hiện có (bao gồm av_015 mặc định hai lượt làm quen). Source visual revision invalidate ảnh gallery A06/S05 và các mẫu dùng transferCue; ảnh mới/Canvas/touch/resize còn Founder manual QA pending, không tự browser capture. Không thêm ENV/key/schema/dependency; local/Vercel deploy Game và Web theo flow hiện hành, refresh preview/client.

**Verification review cue:** Game typecheck, `check:addition-village`, `check:teacher-forms`, `check:template-gallery` PASS. Regression kéo qua cả ++/--/+-/-+ kiểm số cue đúng toán hạng hiện tại, giữ số trong lượt và fade chỉ sau quả cuối của lượt; compiler/đáp án/form metadata giữ parity. Thay đổi renderer chung không tạo revision nội dung Admin mới. Actual Admin preview/client và ảnh gallery A06/S05 chưa kiểm browser, Founder QA pending.

## Popup mừng chinh phục đảo — Founder 05/10/2026

Sửa phản hồi iPhone: điều kiện boss cũ bỏ sót `review_manifest`/`03GPlus` từ Admin. Đã nhận theo placement/policy và giữ actor gameplay đúng; regression Victory qua route mới, riêng từng hồ sơ/nhân vật, roster và sync PASS. Không reset hồ sơ đã pass, không sửa toán/reward/revision. Typecheck/gallery và iPhone first-clear manual QA xem contract popup.

Đã triển khai overlay cuối reward trong VictoryScene dùng chung Rừng/Cộng; cờ firstCompletion và claim child/lớp/region chặn replay/duplicate/resize, đúng boss identity, có hai pose vỗ tay mới, khung Chibi và âm gốc. CTA về overview, giữ reveal/progression đã duyệt. Grade metadata nạp từ Admin/API; không đổi math/revision/reward hay mở đảo chưa có runtime. [Thiết kế và contract triển khai](island-clear-celebration.md) là nguồn cho đảo sau. Regression Node actual Victory/modal, typecheck, gallery và island/campaign checks; Canvas/audio/mobile/ảnh thật pending Founder. Không ENV/key/migration/browser/Git write.

## Bài thiếu số hai bước trong giỏ — Founder 05/10/2026

Mở rộng cấu hình Admin A03 (Phép cộng thiếu số) và S03 (Phép trừ thiếu số), giữ mặc định một bước. Trường **Số bước của bài thiếu số** cho chọn Một bước/Hai bước. Hai bước dùng cùng màn03EPlus, `adventureVersion:2`, `mode:two_ops`, `activity:missing`, `journeyVersion:2`, `a/b/c/op1/op2/answerSlot`; không thêm catalog client hoặc instance tự publish. Admin chọn độc lập hai dấu ++/--/+-/-+ và đúng một ô trống ở a, b, c hoặc kết quả. Kết quả trung gian và cuối phải là số nguyên0–20; compiler tính đáp án, giữ metadata khi Tạo/Sửa/OCR manual review/preview/lưu. Chuyển về một bước đổi ôc vềb. Không đổi blueprint/revision/placement đã publish của av_005/av_014 hoặc dữ liệu Founder đã test. Khi Founder chọn cấu hình mới và lưu/publish trong Admin, client nhận immutable revision qua flow hiện có.

**Bé chơi:** thấy biểu thức hai phép tính với một ô trống. Một giỏ ở giữa hiện lượng đầu, giữ800ms; từng quả thêm rơi vào giỏ hoặc từng quả lấy ra bay lên và fade350ms. Giữ kết quả bước đầu500ms rồi minh họa bước thứ hai; sau cùng giữ lượng cuối và mở trả lời. Không hiện lời hướng dẫn chứa giá trị của ô trống. Chạm giỏ xem lại cả hai bước; khóa trả lời trong animation, sai sau khi xem xong vẫn được chấm bình thường. Wrong answer/resize giữ trạng thái đã xem; reduced motion hiện lượng cuối trực tiếp. Bước có lượng0 vẫn chuyển hữu hạn; shutdown kiểm board/scene sống.

**Art và parity:** reuse wicker_basket, tree_apple/berry/carrot/life_square_cookie, number_glyphs/math_signs/number_socket/number_tile và background canonical; không asset gap, không trích ảnh mockup. Preview Admin và client cùng ArithmeticAdventureBoard/compiler, practice giữ hai dấu và vị trí thiếu số; validator dùng cùng compileContent. Gallery mô tả A03/S03 cập nhật; visual fingerprint invalidation cho renderer chung. Actual A03/S03 thumbnail generation và Canvas/touch/audio/mobile/resize chưa kiểm, Founder manual QA pending; không tự browser capture.

**Local/Vercel:** không ENV/key/schema/migration/dependency mới; deploy Game/Web theo flow hiện có rồi refresh Admin/client. Trong Admin chọn A03/S03 → Hai bước → nhập ba số, hai dấu và ô trống → preview → lưu revision/publish theo quyền hiện có. Mẫu một bước và revision cũ giữ tương thích.

**Verification thiếu số hai bước:** Game/Web typecheck, `check:addition-village`, `check:teacher-forms`, `check:template-gallery` PASS. Renderer regression64 tổ hợp (2 profile ×4 dấu ×4 ô trống ×normal/reduced), một basket/socket, lượng trung gian/cuối, answer gate, wrong scoring, replay/resize và practice; form chọn/lưu metadata/operator/blank và compiler đáp án parity PASS. Chưa kiểm preview/API revision mới hoặc ảnh thực tế; không tạo/publish instance Admin hay thay placement. Founder manual QA pending.

**Fix bấm đáp án một lần — Founder 05/10/2026:** Thẻ đáp án ArithmeticAdventureBoard trước đây chỉ chọn thẻ khi tap và chờ tap ô trống; gây cảm giác đơ ở9−□+2=7. Thẻ đáp án nay tap một lần gửi vào luồng chấm, giữ canAnswer/animation gate và kéo thả; pointerout hủy tap, release không có press không nộp lại. Thao tác chọn/chuyển quả vẫn giữ riêng. Preview Admin/client cùng runtime; không đổi blueprint/revision/placement/đáp án, ENV/key. Visual fingerprint invalidation; ảnh gallery và Canvas thực tế Founder QA pending, không browser capture. Deploy Game/Web theo flow hiện có, reload preview để nhận code mới.

05/10/2026 preview checks: Game/Web typecheck, Game production build, check:region-map-authoring (simulation states/hidden guards), check:region-map-publication và check:template-gallery PASS; DB/mock contract khác với actual Founder Canvas/device/gallery QA pending. Native seam v4 FAIL; chưa sửa pixel bằng script hoặc publish DB.

Verification v5,05/10/2026: seam manifest SHA256 + RGB edges0 PASS; script rerun identical output/source unchanged PASS; Game/Web typecheck, Game production build, authoring/publication/snapshot/gallery checks PASS. HTTP local asset v5=200 image/png; public Sông=200/database/releasedfalse/0levels; Cộng=200/database/15levels. DB/network checks mocked; actual Canvas/mobile/gallery Founder QA pending. Không authenticated save/publish hoặc mở Sông.
