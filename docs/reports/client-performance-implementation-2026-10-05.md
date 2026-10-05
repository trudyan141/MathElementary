# Bản tối ưu client đã triển khai — 05/10/2026

Founder đã duyệt thực hiện [báo cáo điều tra](client-performance-founder-review-2026-10-05.md). Đã sửa runtime trong working tree, ưu tiên đoạn nhận sồi và bộ nhớ ảnh. **Chưa có số đo trước/sau trên iPhone12; độ mượt thực tế và ảnh gallery mới vẫn cần Founder manual QA.** Làng Phép Cộng giữ nghiệm thu trước đó.

## Thay đổi bé sẽ thấy

- Tia sáng bung rương trở về cỡ24–36px, thay vì bị phóng tới128px. Rương, đường bay sồi, tiếng pop và nhân vật đã chọn giữ cách trình diễn chính.
- Sồi/tia sáng tái dùng pool tối đa8/10sprite; bộ đếm đổi frame chữ số tại chỗ, nhân vật đổi pose trên đối tượng sẵn có. Không tạo/hủy lại các image/container này trong đoạn bay và chốt số.
- Khi viewport đổi giữa animation, chốt tổng thưởng/nút sau khi dựng lại thay vì phát lại cả chuỗi. Timer và tween cũ bị chặn theo epoch; phần trình diễn không ghi thêm quà vào ví.
- Nếu animation không phát completion, watchdog6giây **thời gian scene hoạt động** chốt đúng tổng và hiện nút. Tab ẩn/pause không tiêu deadline; resize khi ẩn/pause được hoãn. Retry UI khi thiếu asset không đi vào watchdog màn thưởng. Nút đã visible không phụ thuộc fade hoàn tất mới dùng được.
- Chuyển scene có deadline40giây (dài hơn loader retry15giây×2): giải phóng snapshot và phục hồi trạng thái input ban đầu khi handoff bất thường. Đây là phục hồi khóa input, không tự chữa lỗi tải tài nguyên hay tự phát thưởng. Hidden/paused/sleeping giữ deadline chờ; timeout cũ không tác động redirect mới.

## Giảm sức ép ảnh

Pack Victory chọn đúng một nền đang vẽ, bỏ `leaf_particle` không dùng. Boss Cộng không nạp nền Rừng/path chỉ để hiện sân tiệc. Với pack Rừng/BéBo, ước lượng RGBA khai báo giảm **44,61→40,61MiB**; Cộng thường bỏ thêm khoảng6MiB nền Rừng, boss Cộng bỏ thêm khoảng12MiB hai nền không dùng. Con số dựa trên kích thước PNG, không phải RAM thiết bị hoặc mức tiết kiệm mỗi lần chuyển cảnh vì texture có thể đã cache.

Soft budget96MiB nay có thể dọn image Phase3 và shared không còn consumer, nhận diện qua key ổn định thay vì URL dev. Cache-hit preload cũng khai báo nhu cầu để không xóa ảnh scene sẽ cần ở bước sau. Bảo vệ active/paused/sleeping/loading, ảnh trong container lồng nhau và texture mà animation global còn giữ frame. Không dọn atlas/canvas từ loader không phải image; animation global có thể khiến budget vẫn vượt, nên96MiB vẫn là soft budget. Dọn sau khung handoff đầu, không xóa ảnh đang dùng hoặc quét mỗi frame.

Giữ Canvas2D/Phaser4.2.1 và layout1080; **chưa áp dụng render thấp hơn, derivative art, lazy scene/audio/storage thay đổi**. Các gói này chỉ có ích khi trace xác nhận nút thắt tương ứng và Founder kiểm chất lượng art/chữ. Không phát sinh asset, service, dependency hay ENV mới.

## Kiểm chứng và Admin

PASS trong Node/kiểm tra tĩnh:

- Game và Web typecheck.
- `pnpm check:client-performance`:0/1/3/30/60sồi cho cả3avatar; cỡ tia sáng/pool/counter ổn định; completion/resize/stale timer và tween; hidden/reduced-motion/deadline/missing assets; không ghi wallet; texture cache-hit/paused/animation ownership; diagnostics không trộn thời gian hidden/pause.
- `pnpm check:performance`: cache/SWR/owner/reconcile, handoff/timeout/redirect/input, immutable exam guard, API pagination/summary và ghi400attempts bằng PostgreSQL in-memory, event store. Sửa fixture DOM/schema/imports/gates để khớp runtime hiện hành; counting assertions lịch sử không còn tự chạy khi import harness. Bài counting standalone cũ không được tuyên bố PASS.
- `pnpm check:addition-village`:12baseline placements, legacy/v2/v3,6000replay,500bossseed, board/actions/resize/gates,18Rừng/576replay, safe fallback. Đây là fixture baseline12, không phải số game Admin hiện có.
- `node scripts/check-sorting.cjs`:9216replay, cả3avatar, form Tạo/Sửa/OCR và gate. Chuyển từ cắt source harness sang require module có guard.
- `node scripts/check-island-celebration.cjs` và `pnpm check:template-gallery`.

Đọc API published trước/sau thực hiện xác nhận **15game Cộng**, source `database`, cùng payload/đáp án/campaign/thứ tự/revision.12ID baseline dùng `av_*_cms_import_v3`;3ID Founder/Admin bổ sung: `gm_1791164087332_80h4j_v1`, `gm_1791153491366_3qe0k_v1`, `gm_1791165091400_l4bal_v1`. Giữ tất cả, không publish/ghi lại hoặc xóa bài. [Evidence parity](client-performance-published-parity-2026-10-05.json) lưu hash từng game và toàn catalog. Không đọc ENV hoặc thao tác DB trực tiếp.

Đã thực thi builder/default dùng bởi Admin gallery để kiểm49canonical blueprint và lưu [hash mẫu](client-performance-admin-defaults-2026-10-05.json). Không đổi form/compiler/payload câu hỏi. Interactive preview dùng chung gameConfig/runtime; thumbnail worker giữ nhánh1920×1080 và không khởi chạy budget/probe postBoot. Không browser preview thực tế ở lượt này.

Runtime mới **`phase3-v24-client-performance`**. Source fingerprint và gallery key bao gồm runtime/blueprint nên49ảnh canonical bị invalidate trong cùng lượt. [Evidence fingerprint hiện hành](client-performance-gallery-revision-2026-10-05.json). Giữ full batch/resume/repair/server-confirm và retention; chưa capture/upload ảnh mới hoặc kiểm fileR2. Founder chạy **Tạo lại toàn bộ ảnh** theo flow hiện có rồi manual kiểm; không cần xuất/import thủ công. Backend status mới là bằng chứng batch hoàn tất.

## Cách Founder kiểm iPhone

Reload Game và Admin preview để nhận runtime mới. Dùng cùng URL/bản đang test, Safari/iOS và điều kiện pin/nhiệt độ; thử nhận sồi thường, replay, boss30sồi, xoay màn hình giữa chuỗi và về lại sau background. Chơi15–20phút để kiểm ảnh không mất khi đi/về và không thấy kẹt nút; tổng ví phải khớp trước/sau.

Thêm `?perf=1` vào URL game khi cần diagnostics local. Console `window.mathKidsPerformance.snapshot()` có riêng stages sao/rương/bay, median/P95 và số frame>33/50/100ms; canvas backing/CSS, resize count, texture estimate/top10 và active tweens. Dữ liệu chỉ ở bộ nhớ phiên, mặc định tắt, không có profile/đáp án/telemetry. AI phân tích số đo khi có dữ liệu; không dùng các PASS của Node làm bằng chứng60FPS.

Không tự mở browser, commit/push hoặc deploy. Chưa có production build trong lượt này; local cần cảWeb/Game cùng source, Vercel cần Founder phát hành đồng bộ hai project theo quy trình sẵn có. Không key mới cần lấy/gán ở local/Vercel. README/SETUP đã cập nhật; `.env.example` chỉ được append comment, không đọc giá trị.

## File đã sửa

Runtime: `apps/game/src/scenes/VictoryScene.ts`, `apps/game/src/ui/gameplayArt.ts`, `apps/game/src/scenes/loadingAssets.ts`, `apps/game/src/services/textureBudget.ts`, `sceneHandoff.ts`, `performanceProbe.ts`, `packages/shared-types/src/content-runtime.ts`.

Checks/scripts: `package.json`, `scripts/check-client-performance.cjs` (mới), `check-counting-loop.cjs`, `check-scene-handoff.cjs`, `check-performance.cjs`, `check-island-celebration.cjs`, `check-sorting.cjs`.

Tài liệu: `README.md`, `SETUP_AND_DEPLOYMENT.md`, comment append `.env.example`, phase3README, báo cáo Founder/handoff và các evidence mới trong `docs/reports/`. Các evidence điều tra trước giữ nguyên để so sánh/truy vết.
