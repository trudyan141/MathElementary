# Hiệu năng client — phương án và hợp đồng kiểm chứng

Owner cho tối ưu reward/texture/transition/mobile. Founder đã cho phép triển khai phương án; source đã có tối ưu, nhưng FPS/Canvas/gallery trên máy thật phải kiểm theo evidence mới nhất trong [CHANGELOG](../CHANGELOG.md). Các snapshot điều tra dưới đây giữ đủ nội dung/giới hạn, không dùng câu “chưa sửa” cũ làm trạng thái hiện tại. Không tự browser/đọc ENV thật/đổi engine.

## Tuyến đọc

Founder đọc phần tiếng Việt; AI đọc gói P0–P4 đúng task. Dùng `pnpm docs:log -- --feature performance` để tìm tiến độ/QA mới. Giữ JSON evidence ở `docs/reports/`, không xóa dữ liệu kiểm chứng.

## Hợp đồng touch khi chuyển scene

`sceneHandoff` giữ snapshot không nhận pointer và khóa InputManager tới `create` + first `postrender`. Khi trả quyền thao tác, reset mọi Phaser Pointer trước khi khôi phục cờ pointer/keyboard ban đầu; dùng cùng helper cho normal completion, timeout và target destroy. Không reset trong mỗi frame hoặc giữa gesture chơi bình thường. Chuyển scene bằng Back trên pointerdown không được giữ touch active nếu ngón tay thả/cancel trong lúc tải, hoặc chuyển thao tác thả của màn cũ thành click màn mới. `node scripts/check-scene-handoff.cjs` dùng logic touch allocation/end/reset từ dependency Phaser pinned, không mở browser. Evidence và Founder mobile QA ở [nhật ký](../CHANGELOG.md#log-0041).


<a id="doc-moved-client-performance-ai-handoff-2026-10-05"></a>

## Nguồn hợp nhất: client-performance-ai-handoff-2026-10-05.md

<!-- preserved-source: docs/reports/client-performance-ai-handoff-2026-10-05.md -->
> **Cập nhật thực thi05/10/2026:** Founder đã duyệt và runtime đã tối ưu ở working tree. Xem [báo cáo implementation](../CHANGELOG.md#log-0084); các kết luận “chưa sửa/chờ review” phía dưới là snapshot điều tra, không phải trạng thái hiện tại. iPhone FPS/gallery actual QA vẫn pending; P3/P4 chỉ triển khai khi có số đo chứng minh cần.

<a id="doc-moved-6f5ae521-client-performance--execution-handoff-for-ai"></a>
# Client performance — execution handoff for AI

2026-10-05 · Investigation complete, implementation **proposed / awaiting Founder review**.

Read [Founder report](client-performance.md#doc-moved-client-performance-founder-review-2026-10-05) for scope, presentation changes and proposed budgets. Addition Village is accepted-by-Founder; preserve approved gameplay and published content. This handoff does not authorize browser automation, publishing Admin content, Git mutation or deployment. No native Antigravity plan tool exists in this session; review is a normal Markdown document.

<a id="doc-moved-6f5ae521-evidence-and-limitations"></a>
## Evidence and limitations

[Evidence JSON](../reports/client-performance-evidence-2026-10-05.json) pins relevant source hashes and PNG dimensions. Sources are working-tree files, not a git revision. No ENV/DB/browser/profile data read; no device trace collected. Estimated RGBA bytes = PNG IHDR width × height ×4. Values omit duplicate decoded copies, text canvases, frame snapshots, browser internals and memory compression. They do not describe simultaneously resident assets.

- 201 unique existing PNG paths from shared manifest: about964.03MiB estimated decoded total (inventory only).
- Forest Victory preload for Bo:44.61MiB estimated declared images. Cached assets do not add this amount on every entry. Addition preload also declares Forest clearing and path; boss adds festival/lion/NPC sheets while draw uses festival.
- `pnpm --filter @math-for-kids/game typecheck`: PASS.
- `pnpm check:template-gallery`: PASS, fixtures/mock R2/temp local storage; no real capture/upload.
- `pnpm check:performance`: FAIL in `scripts/check-scene-handoff.cjs:43`, `sceneHandoff.hold()` uses `document.body.appendChild`; harness defines `body` but omits `document.body`. The remaining suite has NOT run. Don't weaken production handoff or silence assertions to make it green. First fix mock integration under approved implementation scope, then rerun; report any further failure honestly.
- No production Vite build or Safari/Chrome trace was run in this investigation. Bundle/format behavior below comes from source, not current deployed artifacts.

<a id="doc-moved-6f5ae521-skillsprovenance"></a>
## Skills/provenance

Read `.agents/skills/game-performance-profiler/SKILL.md`, `.agents/skills/web-performance/SKILL.md`, its `references/MEASUREMENT.md`, applicable tween/scene/loading/scale skills, plus game-juice/art rules when editing. Upstream snapshot/installation is in `docs/skills-lock.md` and `.agents/skills/web-performance/provenance.json`. Installed by official skill-installer using direct download, not git. Upstream Markdown retained unchanged, MIT LICENSE included. Folder alias `web-performance`, frontmatter name `performance`; personal copy `/Users/trunglk/.codex/skills/web-performance` available on next turn.

Upstream browser-first recommendations do not override project prohibition. Do not run Lighthouse CLI, PageSpeed synthetic browser, headless browser or CUA tests without explicit Founder authorization. Canvas findings need Safari/iPhone evidence; web content CWV budgets are not automatically game pass/fail criteria. Existing local profiler advice such as GPU ceiling/atlas POT and global killAll needs engine/consumer verification, not blind application to Canvas2D.

<a id="doc-moved-6f5ae521-source-findings-confidence-in-code-versus-performance-cause"></a>
## Source findings: confidence in code versus performance cause

| Location | Confirmed behavior | Performance hypothesis / verification |
|---|---|---|
| `apps/game/src/scenes/VictoryScene.ts`, `burstChestSparkles` | `art(...,24–36)` records desired size then `setScale(0)` and tween scaleX/Y1;128×128 texture,6images | Fix intended scale; compare raster/paint cost. Definite visual-size mismatch, unmeasured causal share |
| `flyReward`, `updateRewardCount`, `punchTargetAcorn` | ≤8sồi;3tweens/item,95msstagger,460msflight;destroy/recreate number container per arrival | Small allocation burst, may contribute GC but24total tween creations are not by themselves overload; pool then measure |
| `onResize` | killAll/removeAllEvents/destroy children; redraw and replay unfinished sequence | Correlate actual resize with restart and input delay; viewport events do not always imply logical resize |
| `finishSequence`, `draw` | buttons hidden until sequence completion; reward scene does not write wallet in animation callbacks | Preserve completion exactly once; add finite visual fallback without re-awarding/persisting rewards |
| `services/mobileViewport.ts`, `main.ts` | logical H1080,W1920–2560,Canvas renderer,FIT | High backing pixel load; inspect actual canvas dimensions on device. No evidence DPR3 multiplication. Keep logical layout if experimenting with lower backing resolution |
| `services/textureBudget.ts` | soft96MiB; exclusive set recognizes old Phase1 URLs/two map keys; shared and Phase3 not eligible | Resident textures can exceed budget; measure actual keys/owners. Shared here does not mean every file loaded |
| `services/sceneHandoff.ts` | copy full canvas once, DOM snapshot, input lock until create+postrender; releases backing memory on normal completion | Potential one-shot copy spike and missing deadline on abnormal transition. No per-frame snapshot copying; do not claim such a loop exists |
| `asset-optimization-plugin.mjs`, `vite.config.ts` | lossless WebP conditional, unchanged dimensions/frames; phaser engine chunk already split; scene imports remain eager | Network optimization already exists; decoded memory unaffected by compression. Lazy registration can reduce startup only; don't sell it as a proven reward fix |
| `services/api.ts`, `pushAttempt` | serializes entire history to localStorage per attempt, flush uses async network/IDB | Long-session storage cost needs timestamp/size correlation; preserve durability, owner/generation/idempotent rewards before changes |
| `services/audio.ts` | pop/fanfare synth oscillators locally, disconnect on ended | Low priority until trace/audio-on-off test; no reward-loop MP3 fetch found |
| `offline-cache-plugin.mjs`, `services/offline.ts` | WARM_FOREST handler collects broad shared art; no current source call site of warmOfflinePack found beyond definition | Dormant possible loading risk, not proven active load during acorn animation. Don't optimize based on an assumed running warmer |

<a id="doc-moved-6f5ae521-execution-packages-after-review"></a>
## Execution packages after review

<a id="doc-moved-6f5ae521-p0-restore-evidence-path-and-record-a-real-baseline"></a>
### P0: restore evidence path and record a real baseline

Fix missing DOM stub in existing handoff test; retain tests for snapshot/input/redirect/retry/cleanup. Extend existing `performanceProbe.ts` rather than creating another profiler. Current probe is opt-in `?perf=1`, rolling600intervals,30transitions, loader/create timings, approximate textures/root object count; it does not segment reward phases or count nested objects/tweens, and global P95 can hide a short stall. Check whether lazy-added scenes are instrumented if scene registration changes.

Propose bounded, local-only phase windows: gameplay-complete→handoff, loader, create, chest, flight, counter, controls-ready. Collect raw frame intervals or bounded histograms, counts for >33/50/100ms, active tweens/timers/objects, top resident texture dimensions, logical/backing/CSS size, resize count, pointer-lock duration and completion reason. Exclude hidden/paused intervals, avoid busy per-frame allocations/logging. Diagnostics may include scene/stage identifiers but no child ID/answers/API payload/token and no telemetry endpoint.

Use iPhone12 with recorded iOS/browser/URL/release hash, Safari tab versus standalone PWA, battery saver/thermal/zoom/network. Compare at least3same-condition warm runs, cold separately, short flight window separately from whole session, and15–20minute repeated journeys. Existing probe is available now but has not been used on a device here. Founder manual QA; remote Safari Web Inspector requires approved access. Desktop Chrome CPU throttle is supplementary, not evidence of Safari equivalence.

<a id="doc-moved-6f5ae521-p1-reward-visuals-and-lifecycle"></a>
### P1: reward visuals and lifecycle

Save intended scale before setting particles to zero. Bounded pool≤8sồi and6burst sparkles plus bounded arrival particles; reset visibility/alpha/rotation/scale on reuse. Stable number container, change digit frame(s) instead of rebuilding per arrival; avoid duplicate count updates and competing punch tweens. Retain current duration/Bezier style unless Founder report is adjusted for visible timing change. Do not overbuild a global particle engine for≤8objects.

Represent sequence with an epoch/stage and idempotent completion; late callbacks after resize/shutdown must be inert. Preserve counts through resize without restarting reward/audio; finite deadline advances to final verified display/usable controls even if a tween is destroyed. Respect pause/document.hidden by suspending active-time deadlines or explicit safe-finalize policy; deadline must not award/claim celebration while tab hidden. Reduced motion remains separate accessibility preference, not an automatic low-FPS flag. Ensure reward finalization and island-celebration firstCompletion/claim markers stay separate; tests for no duplicate voice/modal/wallet.

Repair abnormal handoff cleanup with finite recovery and target epoch check; protect original input-enabled state, loader retry, nested redirect, shutdown/destruction and first postrender. Scene ownership must account for in-flight snapshot/loader before freeing texture.

<a id="doc-moved-6f5ae521-p2-texture-residency-and-pack-size"></a>
### P2: texture residency and pack size

Remove unnecessary preload keys only after checking draw/create guards and all mode consumers: Forest/Addition, ordinary/boss, first/replay, celebration panel and chosen avatar. Build a consumer-aware registry with stable keys independent of production hashed URLs. Protect active/paused/sleeping/loading scenes, dynamically loaded textures, nested containers, animation definitions/current frames, modal/preview consumers and texture sources referenced through fallback paths. Eviction must remove/invalidate dependent frame/animation references safely; reload should restore them. Never remove a shared texture merely because the outgoing scene shuts down.

Cold load/back-and-forth cache budget must balance memory and reload latency. Verify resuming paused scenes and transition snapshots. Current96MiB stays a soft initial target; reserve Canvas/text/snapshot overhead and report estimate versus Safari memory measurement. Derivative resizing is a separate art-policy choice: no pixel edit/generation in this investigation, no independent duplicate canonical IDs. Any proposed derivative needs frame/pivot/content-coordinate mapping, alpha/quality verification and approved creation method.

<a id="doc-moved-6f5ae521-p3-backing-render-scale-only-if-raster-cost-dominates"></a>
### P3: backing render scale only if raster cost dominates

Inspect installed Phaser4.2.1 source/config support before choosing implementation. Do not assert a resolution config that does not exist or use a CSS shrink as a raster optimization. Keep logical1080layout, camera/pointer transform and text sizes; vary backing surface in a reversible experiment (e.g.2/3scale) only where supported. Consider bounded pre-scaled runtime caches only if measured benefit exceeds memory cost. Prevent canvas reallocations each visualViewport tick and quality oscillation. Test normal/reduced motion, portrait help/landscape, safe close coordinates, text padding/stroke/mobile readability and preview thumbnail dimensions. No switch to WebGL/AUTO or engine upgrade.

P4 lazy scenes/audio/storage/offline only with trace-localized need; keep CMS published revision as the sole current content source.

<a id="doc-moved-6f5ae521-validation-and-invariants"></a>
## Validation and invariants

Use actual runtime logic tests for scale target, pool bounds/reset, 0/1/3/30reward final counts, resize during star/chest/flight/count/reveal, pause/resume/reduced change, destroyed tween/audio failure, epoch and bounded recovery. Browser visual/performance verification requires explicit authorization or Founder manual execution. Do not build tests that merely assert strings in the proposed implementation.

Re-run Game typecheck and `pnpm check:performance` after fixture repair; `node scripts/check-island-celebration.cjs` for modal/firstCompletion changes; `pnpm check:template-gallery` for every visual/runtime change; addition/sorting/campaign checks when their shared dependencies are touched. Broaden only on failures/new risks. Published Admin IDs av_001,002,005,009,010,012,008,014,015,016,018,019 remain; runtime finding is not permission to create/publish new content revisions. Before implementation, inspect authorized Admin payload/default/compiler/form/preview/revision/placement and record actual affected revision IDs; no API/DB access or parity evidence has been collected here. Shared Victory affects Forest as well as Addition, while gameplay/gallery dependencies can broaden invalidation.

No gallery capture occurred. Any later source/asset/font/default change must invalidate the live server fingerprint and use existing full batch/resume or explicit card repair with server confirm. No on-mount capture, no R2 deletion/debug by reading ENV, no false claims of new images. Preserve retention/pointers. Update README/SETUP and environment template per project rule on runtime/config changes without reading `.env*`; no runtime/config change was made in this investigation.

Deliver before/after metrics with comparable conditions, source/release identity, affected Admin/game/gallery revisions, QA pending and rollback scope. Proposed budgets in Founder report are for review, not pre-existing guarantees. Acceptance of Addition Village is preserved regardless of this separate performance package; don't reclassify it as awaiting gameplay approval.
<!-- /preserved-source: docs/reports/client-performance-ai-handoff-2026-10-05.md -->

<a id="doc-moved-client-performance-founder-review-2026-10-05"></a>

## Nguồn hợp nhất: client-performance-founder-review-2026-10-05.md

<!-- preserved-source: docs/reports/client-performance-founder-review-2026-10-05.md -->
> **Cập nhật thực thi05/10/2026:** Founder đã duyệt và runtime đã tối ưu ở working tree. Xem [báo cáo implementation](../CHANGELOG.md#log-0084); các kết luận “chưa sửa/chờ review” phía dưới là snapshot điều tra, không phải trạng thái hiện tại. iPhone FPS/gallery actual QA vẫn pending; P3/P4 chỉ triển khai khi có số đo chứng minh cần.

<a id="doc-moved-908e5553-client-mobile-vì-sao-nhận-sồi-có-thể-giật-và-nên-sửa-thế-nào"></a>
# Client mobile: vì sao nhận sồi có thể giật và nên sửa thế nào

Ngày 05/10/2026 · Bản điều tra và phương án để Founder review · **Chưa sửa source game**.

Làng Phép Cộng đã được Founder manual test và xác nhận OK. Tài liệu phase đã ghi nghiệm thu đảo này. Vấn đề cần xử lý tiếp là độ mượt của client trên iPhone 12, nhất là đoạn nhận sồi; không cần làm lại nội dung đảo đã duyệt.

**Có những hướng tối ưu rõ ràng trong source. Tôi đề nghị sửa màn thưởng trước, sau đó xử lý lượng ảnh giữ trong bộ nhớ; chỉ giảm độ phân giải render nếu đo trên máy thật cho thấy cần.** Chưa có trace iPhone nên chưa kết luận một nguyên nhân duy nhất hay hứa tăng FPS bao nhiêu.

Codex trong phiên này không có công cụ Antigravity Interactive Artifact Plan native. Đây là tài liệu review tiếng Việt trong editor, có thể góp ý theo đoạn; không phải artifact native và chưa có trạng thái phê duyệt. Handoff để AI làm nằm riêng, Founder không cần đọc để hiểu phương án này.

<a id="doc-moved-908e5553-1-điều-gì-đã-kiểm-điều-gì-chưa"></a>
## 1. Điều gì đã kiểm, điều gì chưa

| Bằng chứng | Kết quả | Có thể kết luận gì |
|---|---|---|
| Founder chơi thật | Báo iPhone 12 hơi giật/lag/đơ, đặc biệt nhận sồi | Có vấn đề trải nghiệm cần ưu tiên |
| Đọc source màn thưởng, render, texture, chuyển cảnh, audio, lưu tiến độ | Có các điểm nghi vấn và một lỗi scale tia sáng cụ thể | Xác định được chỗ sửa/đo; chưa chứng minh mức tốn thời gian trên iPhone |
| Đọc kích thước PNG thật | Bộ ảnh khai báo cho màn thưởng Rừng với Bé Bo khoảng **44,6MiB** nếu giải mã RGBA | Ước lượng dung lượng ảnh, không phải RAM Safari đo hoặc lượng bộ nhớ tăng thêm khi vào màn |
| Game typecheck | PASS | Source hợp lệ về kiểu dữ liệu |
| `pnpm check:template-gallery` | PASS | Contract gallery qua kiểm mock/temp storage; không chứng minh ảnh thật đã chụp/lưu R2 |
| `pnpm check:performance` | FAIL ngay ở test chuyển cảnh | Bộ kiểm chưa chạy hết: mock DOM thiếu `document.body`; chưa kết luận runtime thật bị cùng lỗi |
| FPS/trace Safari, nhiệt độ máy, cold/warm cache | Chưa đo | Chưa có baseline hoặc kết quả trước/sau tối ưu |

Không mở browser, không chạy Lighthouse/Chrome tự động, không đọc ENV, không sửa DB/Admin, không commit/push. Kiểm nghiệm trên iPhone vẫn pending theo quy tắc browser của dự án. Chưa biết URL/bản production hay dev, phiên bản iOS/browser và chế độ tiết kiệm pin lúc Founder thử; các thông tin đó cần ghi khi đo để so sánh công bằng.

<a id="doc-moved-908e5553-2-những-gì-source-cho-thấy"></a>
## 2. Những gì source cho thấy

<a id="doc-moved-908e5553-a-tia-sáng-ở-rương-bị-phóng-quá-kích-thước-thiết-kế"></a>
### A. Tia sáng ở rương bị phóng quá kích thước thiết kế

Code yêu cầu tia sáng cao **24–36px**, sau đó đặt scale bằng 0 để nảy lên. Nhưng đích tween lại là **scale 1**, tương đương cao **128px** theo texture thực. Có sáu tia sáng trong lần bung rương.

Đây là sai lệch xác nhận được từ source/ảnh, chưa phải chứng minh nó gây toàn bộ lag. Một tia ở 128px có diện tích bounding box khoảng **13–28 lần** so với cỡ24–36px dự định, nên tăng vùng phải vẽ/blend ngay lúc rương mở. Đề nghị cho tween trở về đúng scale24–36px. Bé vẫn thấy ánh sáng bung lên, rương mở và sồi bay, nhưng hiệu ứng gọn hơn.

<a id="doc-moved-908e5553-b-điện-thoại-vẫn-vẽ-một-canvas-lớn"></a>
### B. Điện thoại vẫn vẽ một Canvas lớn

Client cố định chiều cao canvas logic **1080px**, chiều rộng **1920–2560px** theo tỉ lệ màn hình, rồi thu nhỏ để vừa điện thoại. Mỗi frame tương ứng khoảng **2,07–2,76 triệu pixel** trước các layer; `FIT` giúp vừa màn hình, không tự giảm lượng pixel của canvas logic. Không có cơ sở nói code đang nhân thêm DPR3.

Khả năng việc vẽ nền lớn, rescale ảnh và nhiều lớp trong cùng frame gây áp lực trên Safari cần đo. Nếu đúng, thử backing render thấp hơn trên mobile trong khi giữ tọa độ layout, vùng chạm, cỡ chữ hiển thị và tỉ lệ art. **Không đổi toàn bộ thiết kế từ1080 xuống720 một cách máy móc**, vì nhiều màn dùng tọa độ cố định; không thu nhỏ chữ/hitbox để đổi lấy FPS. Giảm backing size cùng tỉ lệ xuống2/3 thì diện tích lý thuyết còn4/9, nhưng đó không phải lời hứa FPS tăng tương ứng.

<a id="doc-moved-908e5553-c-có-cơ-chế-dọn-ảnh-nhưng-chưa-bao-phủ-ảnh-phase-3"></a>
### C. Có cơ chế dọn ảnh, nhưng chưa bao phủ ảnh Phase 3

Dự án đã có soft budget96MiB. Tuy nhiên danh sách được phép dọn chỉ nhận một số nền Phase1 và hai key map cũ; ảnh shared, actor và nền Phase3 không trở thành ứng viên dọn. Vì vậy budget có thể bị vượt mà vẫn không có ảnh đủ điều kiện giải phóng.

Một PNG nén nhỏ có thể chiếm nhiều bộ nhớ khi giải mã: sheet rương1254×1254 gần6MiB; atlas chữ số cũng gần6MiB; mỗi pose celebrate avatar gần6MiB. Preload màn thưởng còn khai báo nền Rừng cả khi dùng nền Cộng; boss Cộng khai báo cả nền path dù draw chọn sân tiệc. Đây là cơ hội thu hẹp pack đúng cảnh, đặc biệt lúc cold-load.

Kho shared có201 đường dẫn PNG duy nhất tồn tại, tổng RGBA lý thuyết khoảng964MiB. **Không có nghĩa game đang tải/giữ964MiB cùng lúc.** Con số chỉ cho thấy không thể coi mọi ảnh shared là cần giữ mãi khi dự án lớn dần. Cần đo texture đang resident theo từng chặng chơi và giải phóng nhóm không còn consumer.

<a id="doc-moved-908e5553-d-nhiều-việc-nhỏ-trùng-vào-đoạn-nhận-sồi"></a>
### D. Nhiều việc nhỏ trùng vào đoạn nhận sồi

Màn thưởng có tối đa8 sồi đại diện, mỗi sồi dùng ba tween cho phóng, xoay và đường bay. Khi tới đích, code hủy/tạo lại container chữ số, nảy icon, tạo tia sáng và phát pop. Chỉ riêng8 sồi tối đa có24 tween được tạo trong chuỗi; đây là số nhỏ, không đủ để tự kết luận overload.

Đề nghị tái dùng một pool nhỏ cho sồi/tia sáng và giữ container số để đổi frame. Giữ rõ cảm giác sồi đi từ rương vào bộ đếm, tránh tạo/hủy vật thể ngay frame cao điểm. Chỉ gom tween khi đo thấy lợi ích, không làm mất nhịp dễ thương.

<a id="doc-moved-908e5553-e-có-thể-đơ-vì-đang-chờ-không-chỉ-vì-fps-thấp"></a>
### E. Có thể “đơ” vì đang chờ, không chỉ vì FPS thấp

Các nút Tiếp tục/Chơi lại bị giấu đến khi chuỗi nhận sồi hoàn thành. Nếu callback bị gián đoạn thì bé thấy màn đứng và không có nút để đi tiếp. Chuyển scene còn chụp một canvas đầy đủ để giữ khung cũ rồi tạm khóa input tới frame đầu của scene mới; nhánh này chưa có deadline phục hồi tổng.

Resize ở màn thưởng hủy hết tween/timer, dựng lại cảnh và khởi động lại chuỗi nếu chưa kết thúc. Safari có thay đổi viewport khi thanh trình duyệt/xoay máy; cần trace để biết có resize lặp trong lần Founder gặp lag hay không. Không khẳng định mỗi viewport event đều gây rebuild.

Đề nghị giữ một trạng thái chuỗi nhận sồi có completion chỉ chạy một lần, không bắt đầu lại vì resize nhỏ, và có lối phục hồi hữu hạn để hiện đúng tổng/nút khi animation bị ngắt. **Tổng phần thưởng đã ghi theo tiến độ vẫn là nguồn chuẩn**; tối ưu chỉ thay cách trình diễn, không tự trao thêm sồi.

<a id="doc-moved-908e5553-f-không-nên-bắt-đầu-bằng-đổi-engine-hay-thay-toàn-bộ-âm-thanh"></a>
### F. Không nên bắt đầu bằng đổi engine hay thay toàn bộ âm thanh

Engine đã chia vendor chunk; build đã nén lossless PNG sang WebP khi nhỏ hơn và giữ kích thước ảnh. Những phần này hữu ích cho tải trang nhưng chưa giải quyết bộ nhớ giải mã hoặc vẽ từng frame. Pop/fanfare hiện tổng hợp âm bằng WebAudio và có disconnect node; không thấy việc tải MP3/TTS trong vòng bay sồi. Audio vẫn cần so sánh bật/tắt lúc đo, nhưng hiện có ít bằng chứng hơn các điểm trên.

<a id="doc-moved-908e5553-3-thứ-tự-tôi-đề-nghị-triển-khai"></a>
## 3. Thứ tự tôi đề nghị triển khai

| Gói | Bé thấy gì sau sửa | Công việc chính và gate |
|---|---|---|
| 0 — Có baseline đáng tin | Chưa đổi trải nghiệm | Sửa mock test; đo riêng vào màn, mở rương, bay sồi, hiện nút trên iPhone12 bằng cùng bản test. Không dùng typecheck/Lighthouse score thay FPS gameplay |
| 1 — Sửa màn thưởng | Rương vẫn nảy, ánh sáng vừa cỡ, sồi bay vào số, nút hiện ổn định | Sửa scale; pool nhỏ; cập nhật bộ đếm tại chỗ; completion/deadline an toàn; giữ trạng thái khi resize. Founder kiểm normal/reduced motion và0/1/3/30sồi |
| 2 — Giảm ảnh giữ trong RAM | Art và cách chơi giữ nguyên | Pack đúng cảnh; texture ownership theo consumer thật; dọn ảnh không còn dùng, bảo vệ scene đang chạy/pause/loading/preview. Chạy lâu không tích lũy ảnh vô hạn |
| 3 — Render mobile thích ứng, nếu trace cần | Độ mượt tăng mà chữ/nút vẫn dễ đọc | Thử backing size thấp hơn, giữ layout/hitbox; kiểm các màn đã nghiệm thu và desktop. Chỉ giữ phương án khi số đo cải thiện và Founder duyệt chất lượng hình |
| 4 — Các điểm phụ có số đo | Vào game/chuyển màn ổn hơn | Lazy scene loading, audio, lưu lịch sử hoặc offline warming chỉ tối ưu khi trace chỉ đúng nút thắt |

Không cần asset mới cho gói1. Nếu cần derivative giảm kích thước ảnh ở gói2/3, phải chốt cách tạo theo luật art hiện hành, giữ canonical identity/frame/pivot và không xử lý pixel mockup. Không tự giảm toàn bộ asset hay chuyển WebGL, nâng Phaser/dependency.

<a id="doc-moved-908e5553-4-tiêu-chí-để-founder-nhận-bản-sửa"></a>
## 4. Tiêu chí để Founder nhận bản sửa

Mục tiêu đề nghị, **chưa phải kết quả đạt được**: iPhone12 hướng tới60FPS ở đoạn bay sồi (mỗi frame khoảng16,7ms); frame interval P95 không quá25ms và tỉ lệ frame trên50ms dưới1% trong các lượt đo tương đương. Báo cả median/range của ít nhất3 lượt, cold-load tách riêng warm-load; không trộn thời gian tab ẩn/pause vào kết quả.

Founder chơi liên tiếp khoảng15–20phút: nhận sồi thường/replay, boss thưởng30sồi, boss Cộng/popup lần đầu nếu có hồ sơ phù hợp, về map/đổi màn, xoay máy và vào lại sau background. Nút không kẹt, số cuối khớp wallet, không trao quà trùng; đúng avatar; tiếng bật/tắt và reduced motion hoạt động; chữ/nút vẫn dễ đọc/chạm. Texture sau các vòng tương đương cần ổn định thay vì tăng mãi;96MiB là soft target ban đầu, không phải bảo đảm Safari luôn an toàn.

Gói đo sẽ làm để Founder chỉ cần mở/chơi bình thường; AI phân tích dữ liệu không nhạy cảm. Nếu Founder cho phép công cụ browser ở lượt thực thi thì mới dùng; Chrome giả lập chỉ bổ trợ, iPhone/Safari thật quyết định nghiệm thu mobile.

Mọi thay đổi runtime/asset/font/default phải đi cùng preview Admin, kiểm published blueprint/revision/placement có liên quan và gallery invalidation. Khi chưa được phép capture, ảnh mới ghi pending; không tuyên bố đã sửa thumbnail/R2. Không cần thay nội dung câu hỏi chỉ để tối ưu animation.

<a id="doc-moved-908e5553-5-skill-bổ-sung-và-nguồn-tham-khảo"></a>
## 5. Skill bổ sung và nguồn tham khảo

Đã cài [performance của Addy Osmani](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/performance), commit cố định `afa8da942115f2961fdbfa80807ea0b232ff6c00`, MIT, **2.879 sao** tại GitHub API ngày05/10/2026. Bản Codex cá nhân dùng được từ lượt tiếp theo; bản workspace cũng đã lưu để AI thực thi sau này. Số sao là tín hiệu cộng đồng; repo tự ghi là unofficial và không chuyên Phaser. Dùng cùng profiler nội bộ, không thay luật dự án.

Hướng dùng ảnh đúng kích thước và tránh rescale trong mỗi frame tham khảo [MDN Optimizing canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas); cách xem JavaScript/layout/rendering theo thời gian tham khảo [WebKit Timelines](https://webkit.org/web-inspector/timelines-tab/). Đây là cơ sở thiết kế phép đo; nguyên nhân trong game phải được trace thực xác minh.

[Evidence kích thước ảnh và hash source](../reports/client-performance-evidence-2026-10-05.json) · [Handoff riêng cho AI](client-performance.md#doc-moved-client-performance-ai-handoff-2026-10-05). **Gate tiếp theo: Founder review phương án; chưa triển khai tối ưu trong lượt điều tra này.**
<!-- /preserved-source: docs/reports/client-performance-founder-review-2026-10-05.md -->
