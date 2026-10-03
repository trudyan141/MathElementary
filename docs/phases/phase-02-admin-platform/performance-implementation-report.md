# Performance implementation — 01/10/2026

Status: core implemented, headless regression PASS, awaiting Founder manual QA. Founder approved implementation after reviewing the source-based plan. Source baseline: `977a0a3`; Phase1 acceptance remains `266df0a`/Founder DONE. No commit/push/deploy/production DB migration performed by this task.

## Kết quả có evidence

| Hạng mục | Trước | Sau | Giới hạn |
|---|---:|---:|---|
| 147 PNG canonical → lossless derivatives |132,35 MiB|85,19 MiB (−35,6%)|Tổng theo canonical entries; emitted unique84,86MiB; không phải initial download|
| Boot+landing17 ảnh |13,48 MiB|8,00 MiB (−40,7%)|Giữ kích thước, alpha và pixel nhìn thấy; còn network/decode/visual QA|
| Game JS |1chunk2.005,72kB /460,74kB gzip|app≈321,79kB +Phaser1.684,92kB /≈463,52kB gzip tổng|Không giảm cold engine bytes; engine hash giữ nguyên qua các app rebuilds|
| Dashboard SQL |6 query tuần tự|2 statement bounded parallel|Chưa đo Neon latency/EXPLAIN|
| Sync400attempts |400INSERT tuần tự|1multi-row INSERT trong cùng transaction/owner lock|Fixtures PostgreSQL thật chạy in-memory; duplicates idempotent|
| Import400history events |400IDB transactions|2bounded transactions (cap250)|Không biến cloud history thành pending outbox; giữ localStorage fallback|
| Tủ đồ20lần xoay,2phụ kiện |700object allocations (fixture2owned)|80allocations (4actor children/lần)|Không phải FPS; UI/hitbox giữ lại; all-owned fixture cũng80|
| Admin repeated same-owner GET |Fetch mỗi mount|Query dedup+TTL60s; curriculum5phút|Session focus/reconnect revalidate; mutation không auto retry|

Artifact `apps/game/dist/performance-assets.json` ghi từng source/output/dimensions/bytes và pixel verification tại build. MiB=1.048.576bytes; Vite kB thập phân. Build encoder kiểm mọi pixel có alpha>0 và toàn alpha; RGB dưới alpha0 có thể khác nhưng không thay hiển thị. Không resample/trim gameplay sprites hoặc đổi canonical IDs/frames/rig. Originals còn trong public/dist cho backward compatibility, vì vậy tổng dist disk không giảm tương ứng network.

## Thay đổi và ràng buộc bảo toàn chức năng

**Ảnh/build/offline:** build-only derivatives chọn WebP lossless khi nhỏ hơn, otherwise PNG; content hash URL cho ảnh/font/CSS. Phaser4.2.1 CANVAS giữ nguyên. SW cache riêng app shell và persistent blobs; precache boot/landing/font/current JS để giữ offline entry. Shell giữ revision map, migrate art đã từng cache khi format/hash đổi. Fetch thất bại lúc migration làm install thất bại, worker/cache cũ còn nguyên. Activation tiêu chuẩn, không skipWaiting; prune obsolete blobs khi worker cũ hết client. Runtime cache-write quota error không làm mất network response. Private API/POST không đi qua SW cache. Hàm warm forest vẫn chưa bật tự động; không tải toàn kho112MiB khi vào map.

**Admin:** QueryClient chỉ trong Admin layout, scope keys theo user+URL/filter/cursor; session xác thực thật, không fallback giả Admin. 401/403 purge private cache; late old-user errors không hủy session của user mới. GET có AbortSignal, credentials include và no-store. Server-confirmed writes invalidation games/exams/curriculum/documents/dashboard đúng group; finalize refresh game/curriculum. Editor OCR initialize một lần/job, background refresh không đè unsaved form; late mutation response của job khác không ghi vào form hiện tại. Error UI có retry. Existing submit/upload/preview iframe event bridge còn nguyên.

**Pagination/SQL:** Admin UI page25/cap100; cursor giữ microsecond precision và ID tiebreaker. Games summary opt-in bỏ gameplay/validation nặng, full/detail behavior vẫn có; versionId/name camelCase được normalize cho form tạo đề. Families page theo parent trước lấy children, không tách bé cùng nhà; search server across dataset có debounce250ms. Wallet đọc nickname/totalAcorns/totalStars với legacy fallback, giữ canonical zero. Exams preaggregate items/dispatches/assignments trước JOIN, fixture3items/2students/1completed trả đúng1completed. Auth/origin checks và route mutation semantics giữ nguyên. SQL parameterized; chưa thêm speculative indexes.

**Game state:** Inbox bounded memory cache8entries/TTL30s theo parent+child+generation, dedup in-flight, stale snapshot+notify refresh. Switch child/owner, delete/create/adopt/guest reset cache; late response không repopulate scope mới. HTTP error không cache thành empty success; expiry clear snapshot và notify active scene. Completion chỉ invalidate sau server success. Roster pending-aware merge/history/reward/cosmetics logic giữ nguyên. IDB import batch250, server attempts batch400 giữ transaction/owner lock/conflict idempotency, reward mutations không cache/debounce.

**Tủ đồ:** Chỉ rotation giữ actor container và toàn UI tĩnh; dựng lại pedestal/hero/equipped gear với đúng function cosmeticPlacement/layer/order/450px height. Selected/ON-OFF/purchase/undo/resize vẫn dùng redraw cũ để giữ hành vi đã nghiệm thu. Fit files, giá, slot exclusivity, Miu headgear variant, hitboxes và close safeX/safeY không đổi. Không evict textures hoặc pooling đại trà.

**Icons/metadata:** Build tạo ICO16/32/48, favicon32, apple180 và PWA192/512 từ canonical Nene. Maskable content nằm trong safe circle80% diameter; manifest sizes/type khớp actual PNG, không khai PNG type cho WebP. Theme/OGtitle/description/locale đồng bộ identity; Admin/backend noindex/nofollow. Chưa khai canonical/domain/OGimage giả; icon clarity/social thumbnail còn Founder visual review.

## Kiểm tra đã chạy

- `pnpm typecheck`: PASS Game và Web.
- `pnpm build:game`: PASS; visible-pixel/alpha/dimension verification147images, generated SW syntax validation. Vendor warning>500kB vẫn tồn tại; không che warning.
- `pnpm build:web`: PASS production compile, type validation và page generation.
- `pnpm check:phase1`: PASS20checks, bao gồm seed/10templates, answer proofs, retry, ledger, imports, profile races, cosmetics ON/OFF/lost-response,48closetfits, pause/settings/session recovery/offline. Harness import.meta.env mapping được sửa để suite chạy source hiện tại; không thay runtime để né test.
- `pnpm check:performance`: PASS cache TTL/SWR/dedup/invalidation/owner race và real GameApi expiry, actual TanStack Query transport, real SQL routes trên PGlite,123games/31jobs/32exams/12families×3children, microsecond ties, canonical zero, payload omission,400attempts/retry duplicates, IDB transactions/abort fallback. Không kết nối Neon.
- `node scripts/check-offline-cache.cjs`: PASS private API exclusion, boot/font/offline fallback, unchanged-engine reuse, legacy+changed-hash coverage migration, failed-install preserves old coverage, warm retry and obsolete blob cleanup.
- Generated icon ICO header/PNG dimensions/manifest and game asset report được kiểm tra từ production artifacts.
- `git diff --check`: PASS. No PNG canonical/closetFit/catalog/reward price modifications.

Build/test bằng shell/headless, không mở Chrome hoặc browser automation. Các checks chứng minh contract trong fixture, không bảo đảm tuyệt đối mọi tình huống thiết bị/production.

## Founder manual QA trước release

Dùng production preview game, không chỉ Vite dev (SW/build derivatives chỉ ở production). Founder tự mở trên desktop và ít nhất một mobile/tablet; giữ cùng mạng/device để so sánh cold/warm.

1. Loading→landing→login/guest→chọn3heroes→overview6islands→forest path: không thiếu art, đúng hero, scroll/node/close hoạt động, portrait guide/font tiếng Việt đúng.
2. Tủ đồ mỗi hero4góc: thử/undo, mua một lần, ON/OFF, head/back cùng mặc, Miu headgear, đổi item khi xoay/swipe, resize, exit/re-enter; số dư không bị trừ lặp và tiến trình nguyên vẹn.
3. Chơi campaign/practice/retry→summary/journal/inbox;20vòng map→closet→journal→game→map và pause/settings overlays. Theo dõi `?perf=1`, console `window.mathKidsPerformance.snapshot()`; báo median/p95 intervals, texture estimate/root objects, không gọi estimate là device RAM/VRAM. Mode local-only/default off, không chứa hồ sơ hoặc telemetry.
4. Đổi bé/owner trong lúc request; offline→online, đóng mở app, replay/lost-response retry; đúng lịch sử/inbox/wallet từng bé.
5. Lần đầu online→reload offline; update app-only giữ engine/art; update một ảnh đã từng mở rồi offline vẫn đủ ảnh. SW có thể chờ tab cũ đóng theo lifecycle, không forceactivate.
6. Admin login/logout/change account; navigate back same list/filter không duplicate read, query session revalidate khi focus; không hiển thị dữ liệu owner cũ. Games101+, filter+pagination/previous/next; users search ở trang cuối vẫn thấy đúng family3children.
7. Create/hide/delete game, upload/review OCR, finalize/purge, create exam chọn game nhiều trang và publish/dispatch; list counts refresh, OCR edit chưa save không bị refresh đè. Preview iframe/EventBridge vẫn hoạt động.
8. Nene favicon16/32 và PWA/mobile home icon nhìn rõ; khi có domain/social art được duyệt mới kiểm link share/canonical/OG thumbnail thật.

Manual steps chưa chạy trong task này. Chưa xác minh Google/Neon/OCR worker/R2/TTS integration hoặc production CDN headers/device FPS. Chưa push/deploy.

## Gói giữ ở gate profiling/contract, chưa triển khai

- WorldMap view-pack lazy loading: hiện tạo cả overview và path, cần chuyển lifecycle/view consumers và manual scroll/return QA; boot+landing8MiB vẫn chưa đạt<4MB target.
- WOFF2/subsetting/font weight changes: cần đủ tiếng Việt/dấu tổ hợp/font metrics; current hashed TTF vẫn giữ và offline như cũ.
- Resize/trim sprites, lossy backgrounds, texture eviction/atlas/effect pooling, retained UI toàn journal/inbox: cần device/frame/working-set evidence; không tự đổi approved rigs/rendering.
- Delta history/roster remote-read dedup: cần contract/durable merge review và production datasets; existing roster merge/sync policy giữ nguyên.
- SQL indexes: chờ EXPLAIN representative dataset có authorization, không chạy production DB từ task này.
- Social OG composition/absolute URL/canonical: chờ domain/art review riêng; không chặn cache/SQL performance implementation.

Đây là các gate có điều kiện trong plan, không đánh DONE hoặc cam kết giảm RAM/FPS/latency từ file-size numbers. Antigravity tiếp tục từ evidence hiện có, không viết lại gói đã PASS và không tự release trước Founder manual nghiệm thu.

## Configured runtime recheck — 01/10/2026

Founder xác nhận đã cấu hình môi trường và yêu cầu chỉ run/check, không đọc ENV hoặc leak thông tin. Task không mở/in/dump `.env*`, không lấy cookies/token/connection string; ứng dụng/framework dùng cấu hình qua startup bình thường. Log riêng nằm trong thư mục cục bộ permission700, không đính kèm log thô. Không sửa application source, migrate/seed hoặc ghi dữ liệu kiểm thử vào DB thật.

- Game production build, performance tests,20Phase1checks và final monorepo typecheck: PASS.
- Web build đầu bị conflict/stale `.next` khi server Founder cổng3000 đang chạy. Chỉ xóa generated type artifact cho route `(admin)/page.tsx` đã không còn tồn tại; không sửa tsconfig/source. Production build đã PASS với output riêng trong ignored `apps/web/node_modules/.cache/next-config-verification`, temporary TypeScript config;24/24static generation. Lượt build đầu gây xung đột generated chunks với server dev đang chạy; đã khởi động lại server dev trên đúng cổng3000 bằng script hiện có để phục hồi, không đổi source/cấu hình/cookies. Temporary verification server cổng3107 được dừng sau check. Một lần thử runtime harness isolated không resolve được generated chunks; không lấy harness này làm evidence runtime PASS. Live runtime evidence dưới đây đến từ app đang chạy cổng3000.
- GET health200: `oauthConfigured=true`, `databaseConfigured=true`, `databaseConnected=true`. DB SELECT1 thành công. Đây là config+connectivity check, chưa phải OAuth login/callback/MFA acceptance.
- GET catalog200: `source=database`, đủ10Forestlevels; không đi qua seed fallback.
- Anonymous auth session trống; Admin session `authenticated=false`, Admin games và child-profiles401. Admin invalid-origin403 được xác nhận trong smoke checks.
- Game cổng5174 trả HTTP200. Không mở browser tự động.

**Finding cần sửa trước release:** `/api/learning/inbox` lấy `parentId=await parentFor(request)` nhưng không reject anonymous và không kiểm tra child thuộc parent; query assignments chỉ lọc `a.child_id=$1`. Anonymous request với synthetic nonexistent child vẫn200/fallback sample. Không truy vấn ID/hồ sơ thật để chứng minh leak. Cần auth/origin/ownership guard trước mọi fallback và trước query assignments, cùng tests unauth/foreign owner; fallback sample khi query lỗi cũng đang che DB lỗi. User yêu cầu chỉ run/check nên source route chưa sửa. Build/headless PASS không chứng minh gate ownership này PASS; không đánh Phase2 production-ready từ cấu hình đầy đủ.

## Security/deployment fixes — 01/10/2026

Finding inbox ở lượt only-run/check phía trên **đã sửa** theo yêu cầu Founder. Inbox/complete kiểm tra origin, session, owned child/assignment; không trả đề mẫu/success giả khi DB lỗi. Completion kiểm tra pinned first-run coverage, bảo toàn first score, chỉ dùng retry hợp lệ cho all_correct, loại practice; khóa profile/assignment và unique ledger chống cấp lại thưởng. Amount 0 giữ nguyên, config âm/sai bị từ chối; totalStars/totalAcorns và inventory/equippedItems được giữ. Delete profile dọn response/run/reward/assignment trước FK profile; giữ family khác/tombstone.

Game chỉ reconcile server wallet khi owner/child/generation và local edit/pending intents cho phép. Mọi API request dùng configured base hoặc same-origin proxy; exact-origin CORS chặn cả domain Vercel giả tên math, auth whitelist đồng nhất, production cookie HTTPS. Health kiểm tra DB thật theo request; API dynamic/private/no-store.

Verification: typecheck, production Game/Web builds, check:performance, check:exam-security (actual schema trên PGlite) và Phase 1 regression. Fixture có anonymous/foreign child/sibling/forged completion, idempotency, zero rewards, wrong-only retry/practice, immutable first run, invalid config rollback và FK deletion. Không đọc ENV, không ghi DB thật, không browser automation/push/deploy.

**Giới hạn thực tế:** Phase 2.4 chưa nối pinned payload vào gameplay và chưa có route ghi exam run/response. Scene chưa opt-in bị chặn; không có assignment không tạo đề mẫu; completion thiếu persisted proof trả 409. Những phần này là feature còn thiếu, không được gọi full Phase 2 DONE chỉ vì build pass. OAuth/cookie trên domain production, OCR/R2 và UI cần Founder manual QA.

**Final runtime verification:** chạy Next production build thật trên cổng 3107: middleware đã đăng ký từ `src/middleware.ts`; health 200, catalog database 10 levels, anonymous inbox/complete/Admin 401, foreign Vercel preflight 403, same-origin credentialed preflight 204 và private no-store PASS. Đã dừng server kiểm chứng và khôi phục Next dev cổng 3000. Không dùng custom runtime harness hoặc browser.

## Regression fix chuyển scene/view — 01/10/2026

Founder báo production hiện toàn nền trống khi chuyển view. Source xác nhận hai cơ chế: `ScenePlugin.start/restart` queue stop scene cũ trước preload scene mới, trong khi nhiều preload không có display objects; map overview/path còn fade outgoing tới alpha 0 trước khi hiện incoming. Canvas clear `#2b1810` khớp ảnh phản hồi. Đây là source diagnosis; không có network trace hoặc browser profiling chứng minh độ trễ do encoder/WebP/CDN.

`services/sceneHandoff.ts` được cài per-game ở postBoot: copy Canvas một lần mỗi start/restart, vẽ lại snapshot sau render trong thời gian chờ, release ở CREATE (gồm UI retry khi asset lỗi), chuyển readiness khi create redirect, giữ nguyên launch/pause overlays, restore trạng thái pointer/keyboard và giải phóng backing buffer. Tối đa một buffer kích thước canvas, khoảng 7,9–10,5 MiB tại 1920–2560×1080; không copy/readback pixels mỗi gameplay frame. Map reveal incoming ở depth cao hơn trong khi outgoing giữ alpha 1; hide outgoing sau tween, reduced-motion đổi ngay. Không tải toàn kho, không đổi canonical art/hero/cache/ENV.

Regression fixture được nối vào `pnpm check:performance`: cold delay, warm same-tick readiness, resize, failed-asset retry, redirect, input restore, overlays/destroy cleanup, map reveal/reduced-motion. Founder manual QA production còn pending; chưa commit/push/deploy.

Verification trong lượt fix: Game typecheck PASS; `pnpm check:performance` PASS (gồm handoff/map regression); `pnpm check:phase1` PASS; `pnpm build:game` PASS; `git diff --check` PASS. Vite vẫn có warning vendor chunk >500 kB. Không có browser visual evidence hoặc đo giảm network latency. Các file ngoài scope đang được sửa đồng thời (auth/landing/avatar/loading/assets/package/rules) được giữ nguyên; không tính là deliverable của fix này.

## Scene handoff: static Canvas overlay snapshot — 03/10/2026

Founder xác nhận nền xám vẫn xuất hiện sau bản giữ pixel buffer. Đọc luồng renderer cho thấy `clearBeforeRender` chỉ kiểm soát clear toàn Canvas; mỗi camera của scene cũng có thể tô riêng `camera.backgroundColor`. Ngoài ra, khôi phục snapshot vào `prerender` sau resize có thể vẽ khung cũ chồng lên scene đích. Vì vậy, chỉ tắt clear hoặc restore pixel không phải là cơ chế handoff vững chắc.

Handoff hiện copy Canvas đúng một lần vào Canvas snapshot gắn cố định trên vùng hiển thị game (`position: fixed`, `pointer-events: none`) trong lúc scene đích preload. Phaser được để render bình thường phía dưới; overlay DOM giữ cảnh cũ độc lập với camera/background clear. Sau `create`, listener chờ `postrender` đầu tiên rồi gỡ overlay, giải phóng buffer và mở lại pointer/keyboard theo trạng thái ban đầu. Resize, orientation và fullscreen chỉ cập nhật bounding box của overlay; không vẽ snapshot lại. Redirect ở `create` chuyển cùng overlay sang scene đích cuối. Không thêm assets, dependency, ENV hoặc migration.

Regression harness được cập nhật theo cơ chế overlay nhưng không chạy trong lượt này; `pnpm typecheck` và `git diff --check` là các kiểm tra thực hiện. Không mở browser, không đo FPS/network thiết bị và chưa xác nhận bằng manual preview rằng nền xám đã hết; Founder cần kiểm tra đổi view map, map path → gameplay, gameplay → result/replay, resize/fullscreen.

## Unique answer choices across mini-games — 03/10/2026

Ảnh 03S cho thấy generator practice độc lập chọn addend từng hàng, nên nhiều tổng có thể trùng (ví dụ ba thẻ cùng `6`). `randomPictureSums` nay lấy tổng từ tập khả thi không lặp, compiler từ chối tổng trùng và miền chơi lại không đủ số tổng khác nhau. `match_groups` (03R) yêu cầu số lượng mỗi nhóm khác nhau và randomizer chọn không hoàn lại; `select_extreme` (03N) yêu cầu giá trị mọi lựa chọn khác nhau, kể cả distractor, và randomizer lấy mẫu duy nhất. Payload cũ có policy `reuse_value` hoặc tie `any` nhưng các đáp án thực tế đã phân biệt được chuẩn hóa về policy duy nhất; giá trị trùng bị từ chối. Admin UI và OCR instructions không còn cung cấp lựa chọn cho phép đáp án trùng. Runtime revision: `phase2-pinned-v15-unique-answer-options`.

Compiler áp dụng cùng validators cho authored, practice, Admin preview, OCR review và server scoring. Các mechanic khác đã tạo options không lặp trong từng câu (số thẳng, chuỗi, dấu so sánh, hình khớp, count distractors). Chạy Game/Web typecheck; không chạy test suite theo chỉ dẫn hiện hành. Cần cập nhật/kiểm tra dữ liệu catalog đã publish qua Admin/seed rollout như quy trình hiện có; không tự chạy migration, seed DB hoặc deploy.
