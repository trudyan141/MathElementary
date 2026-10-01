---
Title: Performance audit & optimization — Canvas Game + Admin CMS
Status: approved-implemented-core-awaiting-manual-QA
RequestFeedback: true
UserFacing: true
AuditDate: 2026-10-01
SourceBaseline: 977a0a3
---

# Kế hoạch tối ưu hiệu năng dựa trên source và ảnh thực tế

**Founder đã duyệt triển khai:** “lam đi nhưng phải dảm bảo ko làm hư hỏng, sai mất các chức năng đang có nhé”. Các gói cache/ảnh/Admin Query/SQL/history/closet rotation/icons đã triển khai và chạy regression. [Báo cáo implementation](performance-implementation-report.md) là evidence hiện tại; các phần dưới là phạm vi plan gốc và gate, không mặc định mọi proposal đều đã làm. Phase1 vẫn DONE; chờ manual QA gói tối ưu, chưa deploy.

**Handoff Antigravity:** dùng implementation report để đối chiếu source và chạy checklist. Frontmatter Markdown không tạo thẻ Plan native; phiên Codex không có API artifact Antigravity. Không yêu cầu Founder duyệt lại cùng phạm vi đã duyệt; nếu đề xuất resize/trim/eviction/delta contract mới, trình artifact riêng cùng evidence.

## 1. Kết luận và ràng buộc

TanStack Query phù hợp cho server state của Web Admin, nhưng còn các cơ hội lớn hơn ở ảnh, tải đúng view, phiên bản cache assets, decoded texture memory, SQL/payload, đồng bộ history và allocation khi tương tác Canvas. Favicon/social metadata nghiệm thu riêng, không phải bằng chứng cải thiện FPS.

Giữ Phaser **4.2.1**, `Phaser.CANVAS`, cờ build tắt WebGL; canonical assetId, chosenAvatarId, rig/anchor tủ đồ, ví sao/sồi, outbox/idempotency và gameplay đã nghiệm thu. Không nâng engine/Next/Vite cùng gói. Không tự mở browser/Chrome/browser subagent. Founder manual QA các thay đổi nhìn thấy được.

## 2. Baseline đã đo

Ảnh/font dùng **MiB = 1.048.576 bytes**; build Vite dùng kB thập phân. Tổng kho không đồng nghĩa bytes tải lần đầu hoặc RAM đang dùng.

| Hạng mục | Kết quả 01/10/2026 | Ý nghĩa |
|---|---:|---|
| PNG trong `apps/game/public` | 147 file, **132,35 MiB** | Shared 111,66; Phase1 20,69 MiB |
| Toàn bộ public | **133,85 MiB** | Vite copy cả kho, chưa phải network waterfall |
| 00C boot art | 8 ảnh, **6,11 MiB** | Chưa gồm JS/font/HTML/orientation guard |
| Hợp boot+landing, loại URL trùng | 17 ảnh, **13,48 MiB** | RGBA estimate **76,44 MiB**, chưa gồm Canvas/text/engine |
| Mọi PNG nếu cùng decode RGBA | **699,42 MiB** | `width × height × 4`, không phải RAM/VRAM đo trực tiếp |
| Assets được SW collector chấp nhận | 140 URL, **123,29 MiB** | Có SVG; fonts tính riêng |
| Tập WARM_FOREST theo hero | Bo129/112,19 MiB; Miu130/112,75; Dino129/112,02 | **Tập tiềm năng**; hiện warmOfflinePack chỉ import, chưa có caller trong scenes |
| PNG ngoài SW collector | 8 file, **9,06 MiB** | Candidate audit references/status, chưa đủ bằng chứng xóa |
| Exact duplicate | 1 nhóm, 0,67 MiB dư | Nene model-reference = idle; model-reference không được warm |
| Fonts | 7 TTF, **1,248 MiB** | Hai Baloo khoảng 0,797 MiB |
| Voice MP3 | **0 file** | Không có audio binary để nén ở baseline này |
| `pnpm build:game` | **2.005,72 kB JS / 460,74 kB gzip** | Một chunk index-ChQyDHgo.js, build PASS; warning >500 kB |

Phương pháp: PNG IHDR/stat, SHA-256 duplicates, alpha bbox bằng Pillow cho một số UI/actor; áp dụng đúng collector/filter của `offline-cache-plugin.mjs`; đối chiếu LOADING_BOOT_ASSETS/LANDING_ASSETS và build. Đã xem production ảnh nền panoramic, không lấy pixel mockup.

**Chưa đo:** API/SQL latency trên Neon, CDN bytes/headers, decode time, device cold/warm start, frame time, heap/native image memory, cache eviction/Core Web Vitals. Không có cơ sở cam kết giảm 90% DB, tải nhanh 3 lần, 0ms hoặc 60 FPS trên mọi máy. Audit này không xác nhận toàn bộ Phase2 đã production-ready chỉ từ build.

| Production ảnh trong `apps/game/public/` | Dimensions | MiB | Cần giữ |
|---|---:|---:|---|
| assets/phase1/backgrounds/02/forest-path-panoramic.png | 2880×1080 | 4,82 | Scroll geometry; không ép về1920 |
| assets/phase1/backgrounds/02/forest-path.png | 1920×1080 | 3,56 | Kiểm consumer trước exclude |
| assets/phase1/backgrounds/01/meadow-hill.png | 1920×1080 | 2,74 | Màn chọn hero |
| assets/shared/characters/boss/forest-spirit-v1.png | 2172×724 | 2,08 | Sheet/frame metadata |
| assets/shared/props/game/wicker-basket-v1.png | 1536×1024 | 1,97 | Prop hiển thị nhỏ hơn native |
| assets/shared/backgrounds/forest-clearing/loading-clearing-v1.png | 1672×941 | 1,86 | Boot path |
| assets/shared/props/closet/pedestal-v1.png | 1536×1024 | 1,85 | Placement đã nghiệm thu |
| assets/shared/props/journal/open-v1.png | 1536×1024 | 1,80 | Frames/scale |

CTA plate1264×848 có alpha bbox khoảng66% diện tích; Nene idle1024×1024 khoảng56%. Content frame chỉ chọn vùng vẽ, không giảm memory ảnh decode. Không crop/resize hàng loạt từ con số này.

## 3. Sửa những điểm thiếu/sai trong plan cũ

1. Query quản lý fetch, `queryFn` vẫn cần transport/check HTTP errors/cancellation. Giữ useEffect cho iframe/EventBridge/lifecycle. Có11 Admin pages+1 layout; games/new và documents/upload chủ yếu fetch lúc submit, không phải tất cả đều effect-fetch.
2. Không optimistic tạo/phát đề, finalize OCR/purge hay reward. Chỉ cân nhắc toggle visibility có rollback/concurrency guard; thao tác còn lại pending rồi server-confirmed.
3. TTL không tự thành SWR: cần trả snapshot cùng owner, dedup in-flight, refresh nền, notify scene, mutation invalidation và late-response guards. Hàm thật là `fetchInboxExams()`/`loadFamilyRoster()`; chưa có các GameApi `getInboxQuests/getChildProfiles/getCatalog` nêu trong plan cũ.
4. Vendor split không giảm tổng engine cần tải cold start. SW hiện precache mọi JS/CSS output; scene dynamic import vẫn tải sớm nếu không đổi precache policy. Cache không bảo đảm vĩnh viễn/0ms.
5. Một hash SW chung lấy bytes mọi registered art+bundle; đổi code cũng đổi tên cache, activation xóa cache cũ. Assets URL không hash: không gán immutable cho toàn `/assets/**`. [Cache API không tự áp dụng HTTP cache headers](https://developer.mozilla.org/en-US/docs/Web/API/Cache).
6. Game là Canvas: WebP cùng dimensions không tự giảm decoded RGBA; atlas không mặc nhiên giảm Canvas draw như WebGL batching. Không xóa shared textures mỗi scene shutdown.
7. SEO không chứng minh performance. Không hardcode domain chưa xác minh; Google không dùng meta keywords cho indexing/ranking. [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/special-tags).
8. Bước review không bao gồm push/deploy. Production release chỉ làm theo yêu cầu Founder sau implementation và nghiệm thu.

## 4. Gói P0 — Đo và bảo vệ baseline

Trước sửa: chốt commit/working tree, giữ changes của Founder; lưu bytes raw/gzip theo chunk, scene pack/font/payload. Measurement mode tắt mặc định: launch→boot→landing→map, loader time, texture dimensions/count, objects/timers/listeners, API duration/bytes. Không log token/profile/raw OCR source hoặc bật analytics service bên ngoài.

Founder manual đo cùng mạng trên một mobile/tablet đại diện và desktop, ít nhất5 lượt/scenario: clear-cache cold, warm reload, update app-only, update1 ảnh, đổi bé, offline→online. Đo production build local/preview vì dev không chạy SW hiện tại. Báo median/p95 khi đủ mẫu, không giả định từ file size.

Loading đang giữ tối thiểu1500ms, chào500ms rồi fade/chuyển320ms: khoảng**2,32s** chủ ý sau scene create, không quy hết cho network. Giữ UX; thay duration cần review riêng.

**Gate:** baseline đủ so sánh, không browser automation. Không điền FPS/latency chưa đo vào checklist.

## 5. Gói P1-A — Ảnh, font và tải đúng view

**Files:** [loadingAssets.ts](../../../apps/game/src/scenes/loadingAssets.ts), [gameplayArt.ts](../../../apps/game/src/ui/gameplayArt.ts), [WorldMapScene.ts](../../../apps/game/src/scenes/WorldMapScene.ts), manifests, fonts.css/index.html và derivative tooling sau duyệt.

- Pilot lossless WebP alpha/lossless PNG optimization, giữ dimensions/frame/anchor; chọn bản nhỏ hơn theo bytes/decode đo thực tế. Xuất từ production canonical originals, giữ originals/provenance. Runtime chọn một format, không tải PNG+WebP đồng thời. Không mặc định giảm40–60%.
- Làm boot/landing trước, rồi map, closet/journal/props. Lossy background chỉ sau visual review màu/viền/gradient; không regenerate art/composition. Nền panoramic2880×1080 có chủ đích cho scroll.
- Resize/trim chỉ sau thống kê max rendered size **mọi consumer**. Migrate frame rect/origin/anchor/animation/fit cùng revision, tự kiểm bounds. Sheet4 góc/Miu variant không resize độc lập; không lấy pixel từ mockup.
- WorldMap preload hiện nạp cả overview6 đảo và panoramic path. Chia pack theo view, pin shell/UI/chosen hero chung; path tải khi mở đường đi, prefetch giới hạn sau view đầu ổn định. Giữ nguyên6 đảo overview.
- Reference graph gồm canonical registry, hardcoded loaders, HTML/PWA, dynamic hero keys. Rà8 PNG ngoài collector và duplicate/model references; exclude khỏi **distribution** sau xác minh, không xóa originals/docs chỉ vì rg không thấy literal.
- Thử WOFF2/subset đầy đủ tiếng Việt/dấu tổ hợp/digits/punctuation, giữ license/metrics. Gộp weight chỉ khi kết quả tương đương. SW hiện chỉ collect .ttf/.css, cần hỗ trợ .woff2 nếu đổi. Bỏ ép font không dùng khi audit chứng minh; chờ đúng Canvas fonts thiết yếu với timeout/fallback, tránh chữ đổi metrics.
- Orientation guard tránh tải rotate hint lớn ở landscape, giữ hướng dẫn portrait nhanh; không tạo thêm HTML game UI.

**Gate:** bytes trước/sau pilot, alpha/frame/fit checks, Founder duyệt từng màn. Mục tiêu cuối vẫn preload mỗi view<4MB theo Master Plan; nếu chưa đạt ghi residual, không âm thầm hạ chất lượng. WebP cùng size không phải bằng chứng giảm RAM.

## 6. Gói P1-B — SW asset revision, vendor và offline packs

**Files:** [offline-cache-plugin.mjs](../../../apps/game/offline-cache-plugin.mjs), [offline.ts](../../../apps/game/src/services/offline.ts), [vite.config.ts](../../../apps/game/vite.config.ts), [main.ts](../../../apps/game/src/main.ts), [vercel.json](../../../apps/game/vercel.json), asset resolver/registry.

- AssetId ổn định, distribution URL theo content hash/revision. Cùng bytes giữ URL. Tách shell release khỏi asset entries để app-only update không xóa art cache. Kiểm tất cả hardcoded loaders/manifest/PWA consumers, không tạo canonical source thứ hai.
- Cache-first hashed static; HTML/SW/manifest/asset map revalidate. Cache Storage quản lý revision/retention riêng, không trông chờ Cache-Control invalidation hộ. APIs/session ngoài static SW cache. [PWA caching strategies](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching).
- Shell+manifest+chunks+art phải coherent. Không prune release đang dùng bởi active/offline tabs; có policy activation/update prompt và cleanup khi hết consumer. Quota/fetch errors báo pack chưa ready. Không thêm skipWaiting tùy tiện.
- Warm theo core dependencies/scene/chosen hero; boot không kéo closet/journal/art vùng tương lai. Warm nền sau view đầu, concurrency khởi điểm2 và nhường scene loader. Hiện chưa có caller: **không bật lại tập112MiB cũ**. “Offline ready” phải đủ10 core levels và dependencies đã cam kết, không chỉ vài backgrounds. Packs phụ tải khi cần.
- Manual chunk Phaser vendor bằng Vite5/Rollup đang dùng; giữ pin/Canvas flags. Hai build chỉ khác một dòng app phải giữ vendor hash nếu graph không đổi; report total raw+gzip. Lợi ích là bytes update, cold vẫn cần engine.
- Dynamic scene imports chỉ làm tiếp nếu parse/launch profiling chứng minh cần: register trước mọi scene.start kể cả overlays/recovery/dev previews, không precache tất cả lazy chunks lúc install. Core offline pack tải đủ code có chủ đích. Dừng vendor split nếu split scene không có lợi.
- Kiểm CDN headers tại domain thật sau release được phép: immutable chỉ hashed JS/art/font, fixed filenames revalidate. Vercel config hiện chưa khai báo headers; không khẳng định production đã đúng. Giữ SPA rewrite/API routing đang dùng.

**Gate:** app-only update không tải unchanged art/vendor vì xóa cache; one-art update không warm lại toàn kho; cold/warm/offline/update nhiều tab PASS; bytes cache bounded theo packs/version. Không hứa cache mãi mãi. Baseline Vite5.4.21, không copy option chỉ có ở Vite mới.

## 7. Gói P1-C — TanStack Query v5 cho Admin

**Files:** apps/web package, provider trong Admin route group, API client/query-key factory và `(admin)/**`.

Provider ổn định qua Admin navigation, một QueryClient/browser session. Không biến root server layout thành client hoặc dùng singleton SSR chia sẻ giữa users; nếu SSR/hydration thêm sau thì scope mỗi request. Không đưa React Query vào game Phaser.

Keys gồm user/session identity+filters/page/IDs/version, ví dụ `['admin',userId,'games',{regionId,status,cursor}]`. Cancel+clear khi logout/owner change/401; enabled sau auth. [Query key dependencies](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys).

| Data | staleTime đề xuất | Refresh |
|---|---:|---|
| Dashboard/game/exam/user lists |30–60s|Mutation invalidate + manual refresh|
| Curriculum/reference |5 phút|Invalidate khi edit|
| OCR job đang chạy |0–5s|Poll3–5s khi visible, stop terminal|
| Review questions |Theo job version|Refresh không overwrite dirty form|
| Session/permissions |Policy riêng|Revalidate login/focus/reconnect, server luôn kiểm quyền|

GcTime khởi điểm10phút, bounded pages; không persist private cache localStorage. List có thể tắt focus-refetch, auth/job policy riêng. Read transient retry tối đa1; không retry401/403/validation. Đây là cấu hình đề xuất, cần điều chỉnh theo tần suất đổi dữ liệu. [staleTime/gcTime/refetch defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults).

Transport vẫn fetch, consume AbortSignal, check response.ok và throw HTTP errors. Filter đổi không để response cũ ghi filter mới. [Query cancellation](https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation).

Triển khai Dashboard/Games → Documents/Review → Exams/Users/Curriculum. Giữ form-local state và iframe effects. Cache render ngay nếu có, refresh nền giữ rows; cold/error có trạng thái rõ. Search khi bổ sung mới debounce, dropdown không delay vô ích. Polling chỉ theo backend status thực.

Mutation success update detail từ server + invalidate đúng lists/dashboard. Toggle visibility optimistic nếu cancel/snapshot/rollback/version conflict đầy đủ; tạo/phát đề/upload/finalize/purge pending→server-confirmed, disable double-submit, retry:false khi chưa có idempotency. [Optimistic rollback](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates).

**Gate:** dashboard→games→dashboard trong TTL không lặp GET cùng key/owner; concurrent same-key một request; filter race/owner switch/401 PASS; không cache fake success. Admin layout hiện fallback user mẫu khi unauthenticated: phải phân biệt fixture/dev với authenticated owner, không cache như session thật.

## 8. Gói P1-D — SQL và payload mỗi request

**Files:** API Admin dashboard/games/users/documents/exams, schema/contracts/types và consumers.

1. Dashboard6 pool.query nối tiếp: gộp KPIs một statement/subqueries+logs riêng hoặc bounded parallel phù hợp. Auth trước; không tăng pool max5 vô cớ. Đo round trips/latency; client cache không loại cold Neon startup.
2. Games list trả gameplay_payload/validation và LIMIT100 nhưng không paginate. Summary projection, detail payload khi preview/edit; cursor stable sort/tiebreaker+nextCursor để không silently mất game101.
3. Users/documents/exams full list: page mặc định25/cap100 phía SQL trước aggregate. Users page theo family/parent rồi lấy children/attempt aggregates trang đó, không tách family. Virtualize full dataset không thay server pagination.
4. Exams join items×dispatches×assignments trước aggregate: COUNT(completed) có thể bị nhân theo items. Pre-aggregate từng relation rồi join hoặc count distinct assignment phù hợp. Fixture3items/1dispatch/2assignments/1completed phải trả completed=1.
5. Index theo EXPLAIN dataset đại diện: đã có attempts(child_id,happened_at), profiles(parent_id), blueprints region/status, assignments child/status. Không duplicate indexes. Audit logs sort created_at toàn hệ thống không được bảo đảm tối ưu bởi index user-first. Không tự EXPLAIN ANALYZE production.
6. Users hiện đọc JSON name/acorns/stars nhưng runtime dùng nickname/totalAcorns/totalStars: sửa contract mapping trước cache để không giữ KPI sai. Private API không public CDN cache; server cache thêm sau phải rõ owner/invalidation, không hứa Map serverless thống nhất.

**Gate:** >100games, nhiều family/job/exam không mất rows; summary payload nhỏ; aggregate đúng; query-count/bytes/EXPLAIN trước/sau. API shape pagination/projection và UI cùng migration, không cam kết giữ100% API shape.

## 9. Gói P2-A — Game read cache/history/sync

**Files:** [api.ts](../../../apps/game/src/services/api.ts), [eventStore.ts](../../../apps/game/src/services/eventStore.ts), auth/profile lifecycle, inbox/journal scenes, game-store/history/sync routes.

- Read cache nhỏ/dedup cho fetchInboxExams key(parentId,childId,sessionGeneration), TTL30–60s/bounded entries. Snapshot render ngay, refresh notify scene active; unsubscribe shutdown, guard cả scene-entry/profile generation. Error không cache [] như “không có đề”: phân biệt empty/offline/expired.
- Roster có local durable store/pending-aware merge. Không wrap loadFamilyRoster rồi bỏ tác dụng generation/reconciliation; dedup pure remote read cùng owner, luôn merge policy. Invalidate create/delete/import/login/logout; pending wallet/inventory/completedLevels không bị snapshot stale ghi đè. Inbox invalidate sau complete xác nhận; không cache reward mutation.
- Catalog API đã có nhưng regionPath đang đọc seed FOREST_CATALOG. Không thêm fetch chỉ để chứng minh cache; dynamic catalog cần contract/version riêng, cache region+revision khi có consumer thật.
- History GET full events; loadCloudHistory tạo một IDB transaction/event và serialize full localStorage. Ưu tiên putMany theo batch, dedup import, history index/group child, memo journalSnapshot theo history revision. Không filter/sort toàn history mỗi redraw nếu revision không đổi.
- Delta history sau contract review: server ingestion cursor tăng đơn điệu, không dùng riêng timestamp chơi vì offline events đến muộn. First sync page đủ history trước cloudHistoryReady; merge eventId/preserve pending. Không truncate remediation history hoặc throttle fallback writes trước IDB commit xác nhận.
- saveEvents hiện tối đa400 INSERT tuần tự/batch. Bounded multi-row INSERT ON CONFLICT DO NOTHING+returning đếm inserted/duplicates; giữ owner row lock/transaction semantics. Game đã dedup flush/cap400: giữ nguyên. Reward/cosmetics giữ tuần tự; không debounce sync trước khi durable event/proof gating được chứng minh.

**Gate:** request đang chạy khi đổi owner/bé, offline→online,400events+duplicates, late offline events, restart/storage failures không mất tiến trình; ledger/cosmetics đúng. Gói rủi ro cao hơn Query lists, làm sau P1.

## 10. Gói P2-B — Texture lifetime/allocation Canvas

**Files:** shared asset ownership, ClosetScene/AdventureJournal/RemediationQuest/ExamLevelPath và effects có measured hotspot.

- Texture manager global chưa có scene eviction rõ: tracking owners/refs, pin shared UI/active hero/overlay; release inactive scene-only packs khi vượt budget. Shutdown không mặc nhiên hết consumers. Cache disk/SW và decoded RAM báo riêng.
- Closet redraw hiện kill all tweens/destroy all children rồi tạo lại mỗi xoay/chọn/ON-OFF/hoàn tác. Giữ static bg/trays/buttons; update actor frame/gear layers/selection/wallet/toggle cần đổi, resize relayout. **Không đổi luật mua/mặc/tháo/preview hay fit đã fix.**
- Journal/inbox/exam path full redraw: retained components chỉ sau đo allocations/frame. Text update khi value đổi; loading %/crop skip khi không đổi nếu profiling cần. Không refactor tất cả scenes một lượt.
- Chỉ pool effects bị tạo/destroy dày, pool bounded/shutdown release; không bỏ juice/voice3s/reduced-motion/hitbox để lấy FPS.
- Atlas≤2048 pilot nhóm nhỏ reuse nếu giảm request/management; đo padding/decoded memory. Không kỳ vọng Canvas được WebGL batching hoặc ép tải props không cần.

**Gate:**20vòng map→closet→journal→game→map, overlays/resize/3heroes không tăng dần live objects/timers/listeners/working set. Manual frame-time evidence. Closet đủ3heroes×4góc×4item=48fits, Miu headgear variant, thử/hoàn tác/ON-OFF/ví offline; close safeX/safeY và hitboxes giữ nguyên. Target≤100MiB decoded texture working set, không gọi là VRAM đo được trong Canvas.

## 11. Gói P3 — Favicon/PWA/social metadata

Reuse production canonical Nene, không pixel mockup. ICO16/32/48, favicon PNG, apple-touch180, PWA192/512 và maskable safe-zone phù hợp; không khai nhiều sizes cho một file không đúng. OG image bố cục social review riêng, không preload như runtime.

Brand từ shared branding; title/description/OG/Twitter/theme đồng bộ HTML/manifest. Canonical/absolute OG URL theo deployment domain thật, không mặc định math-elementary-game.vercel.app. Collector bổ sung icons nếu offline shell cam kết. Admin/private indexing policy riêng, không lộ nội dung cá nhân; không meta keywords làm tiêu chí SEO.

**Gate:**Founder nhìn icon nhỏ rõ, URL share thật đúng thumbnail; declared sizes khớp files; không tăng startup bằng preload OG. Đây không phải FPS gate.

## 12. Nghiệm thu, thứ tự và handoff

| Mục tiêu | Evidence | Hiện tại |
|---|---|---|
|Giảm startup art|Cùng packs bytes/network trước-sau + visual QA|13,48→8,00MiB lossless; còn manual network/visual|
|Giảm app-update bytes|2builds + SW/HTTP unchanged resources không tải lại|Persistent hashed cache + changed/legacy migration tests PASS|
|Giảm repeat Admin reads|GET counts cùng owner/key/TTL|TanStack Query v5; dedup/invalidation tests PASS|
|Giảm cold request cost|Payload bytes/SQL counts/EXPLAIN/latency cùng dataset|SQL fixtures PASS; dashboard6→2; chưa Neon EXPLAIN/latency|
|Giữ memory bounded|Texture dimensions/objects+device memory/frame|Closet rotation80 vs700 allocations fixture; còn device profiling|
|Giữ ledger/history đúng|Owner-race/SQL/pagination/IDB/idempotency tests|Owner races, SQL123games/400attempts, IDB250batch và Phase1 checks PASS|

Sau từng gói: typecheck/build app bị ảnh hưởng. Cuối: pnpm typecheck, build:game, build:web, check:phase1, validate:seed và checks ledger/closet/profile có thật. Game/Web hiện không có lint script riêng: root pnpm lint không tự chứng minh ESLint đã chạy. Test meaningful cache races/invalidation, SW revisions/quota, frame bounds, aggregates/pagination, batching/durability; không test chỉ mirror implementation.

Không tự dùng DB production, migrate/seed/push/deploy để đo. Implementation đã PASS typecheck, build Game/Web, Phase1 và performance checks; chưa device QA/production integration. Xem report, không lấy audit snapshot cũ làm trạng thái hiện tại.

> **Prompt cho Antigravity:** Đọc implementation report, plan và router/AGENTS trước khi tiếp tục. Gói an toàn đã được Founder duyệt và triển khai; giữ Phase1 accepted, không rewrite lại Query/SW/SQL hoặc tự deploy. Chạy các kiểm tra đã ghi, hỗ trợ Founder manual QA bằng production preview. Resize/trim, view-pack refactor, texture eviction, font metrics, atlas và delta-history vẫn cần profiling/contract evidence trước khi làm; trình native Interactive Artifact Plan cho phạm vi thay đổi mới. Không browser automation/production DB/migrate/push/deploy tự động.
