# Nhật ký dự án

<a id="lg-tv-edge-tts-fallback-2026-10-17"></a>
<!-- log-meta: {"taskId":"lg-tv-edge-tts-fallback-2026-10-17","features":["speech","audio","edge_tts","lg_tv"],"ids":["AUDIO-001","apps/game","apps/web"],"eventDate":"2026-10-17","updatedAt":"2026-10-17","status":"in_progress","decisionStatus":"active","owner":"SETUP_AND_DEPLOYMENT.md"} -->

## LG TV — giọng nữ Natural đa ngôn ngữ khi browser không đọc được — 17/10/2026

Founder báo Speech của browser LG TV không chạy và yêu cầu Edge TTS fallback giọng nữ Natural đa ngôn ngữ. Đọc navigator/router/owner/phase1/audio skill và đối chiếu browserTts/audio/VoiceClient/API/worker đã có. Giữ browser ưu tiên; thiếu API/constructor/giọng Việt trả fallback ngay; engine lỗi hoặc không start1,5s/stall sau start thì chuyển fallback một lần, stop/mute/đổi câu/màn gỡ timer và bỏ narration cũ. Bỏ retry local bất đồng bộ sau lỗi để không chồng hai giọng. `browserFallback:true` dùng server-selected `en-US-AvaMultilingualNeural` rate-5%, pitch0, không bị policy secondary OFF cũ chặn; không publish/sửa DB policy. Cache có revision/text/policy/fallback voice version, dedupe và giới hạn cũ. Client mute/voice0/gesture unlock/manual-question priority giữ nguyên. Không đổi blueprint/default toán, immutable revision hay placement.

**Kết nối thật:** server client cũ trả HTTP403. Đối chiếu upstream `rany2/edge-tts` commit `bd44c1d1aaebdc1db7f47456ee12431b42ec7cac`, port GECv2 sang TS, version2/MUID/timestamp/SSML volume; lưu source gốc và LGPLv3/GPLv3 license cạnh module `apps/web/src/lib/edge-tts/`. Không cần Python/API key runtime. Thêm byte cap4MiB, abort listener cleanup, đóng kết nối đang handshake an toàn, reject audio chưa turn.end. Terminal gọi trực tiếp Edge synth câu “Xin chào bé! Hello!” bằng Ava nhận14112byte MP3; không phải nghe/kiểm phát tiếng trên TV. Không tự mở browser, đọc ENV thật, kết nối DB hay Git mutation.

**Files:** `browserTts.ts`, `audio.ts`, `voiceClient.ts`, shared `voice.ts`, `/api/voice/route.ts`, `voice-worker.ts`, `edge-tts-client.ts`, module/source/license GECv2; `scripts/check-voice.cjs` và fixture `scripts/fixtures/edge-gec-v2.json`. README/SETUP/MASTER_PLAN và owner AUDIO-001 cập nhật contract; `.env.example` giữ nguyên.

**Kiểm chứng:** `pnpm check:voice` PASS GECv2 parity5vectors từ Python upstream (có biên5phút), thiếu giọng/engine im lặng/success/error/watchdog-stop cleanup, API fallback khi secondaryOFF/chọn đúng giọng nữ, cache/dedupe, stop/stale playback/volume0/mute/manual replay, CORS và revision/audit PostgreSQL in-memory. `pnpm typecheck` Game/Web và `pnpm check:template-gallery` PASS; gallery báo2targets đổi transitive fingerprint, giữ URL cũ. Audio-only không đổi layout/art; chưa tạo/lưu ảnh gallery thật hoặc kiểm production. `pnpm check:docs`, `pnpm check:docs-log-policy` và `git diff --check` PASS. Kiểm terminal câu Việt/Anh dài hơn với rate-5% nhận23040byte MP3; pre-aborted request reject đúng.

**Bàn giao/pending:** cần triển khai đồng bộ Web+Game; Founder manual LG TV kiểm click/remote unlock, câu tiếng Việt/Anh, nghe lại, đổi màn khi đang tải, mute/volume0, mất mạng. Hosting/network có chi phí tùy môi trường, Edge không SLA; không cam kết phản hồi tức thì hoặc offline cho câu mới. AUDIO-001 về natural + tức thì vẫn OPEN. Không commit/push/deploy, không tự publish content/Admin policy. Manual TV và gallery server-confirm theo quyền Founder còn pending.

<a id="vercel-deployment-size-optimization-2026-10-17"></a>
<!-- log-meta: {"taskId":"vercel-deployment-size-optimization-2026-10-17","features":["deployment","vercel_optimization","serverless"],"ids":["apps/web","apps/game"],"eventDate":"2026-10-17","updatedAt":"2026-10-17","status":"closed","decisionStatus":"active","owner":"SETUP_AND_DEPLOYMENT.md"} -->

## Tối ưu dung lượng deploy Vercel và chặn Serverless Functions phình to — 17/10/2026

**Founder yêu cầu tối ưu dung lượng deploy:** Thêm cấu hình `outputFileTracingExcludes` để chặn Next.js không đóng gói `docs/`, `tests/`, `scripts/` và `.local/` vào Vercel Serverless Functions, xử lý cho cả 2 source Game và Admin.

1. **Phân hệ Admin & Backend API (`apps/web` - Next.js 14):** Cập nhật `experimental.outputFileTracingExcludes` trong `apps/web/next.config.mjs` cho route glob `'*'` bao phủ các thư mục `docs/**`, `tests/**`, `scripts/**`, `.local/**` cùng các tiền tố monorepo `../../`. Kiểm chứng `next build`: toàn bộ 74 file `*.nft.json` không còn bất kỳ file nào từ các thư mục loại trừ (trước đó có 6 file `docs/` bị gom vết). Các file JSON runtime được Webpack nhúng trực tiếp vào bundle JS.
2. **Phân hệ Game Client (`apps/game` - Vite + Phaser 4.2.1):** Ứng dụng là Single Page Application tĩnh 100% Canvas, Vite đóng gói trực tiếp ra `dist/` và triển khai trên Edge CDN (như cấu hình trong `apps/game/vercel.json`), hoàn toàn không tạo hoặc tiêu thụ quota Serverless Functions Storage trên Vercel.

Files: `apps/web/next.config.mjs`, `SETUP_AND_DEPLOYMENT.md`, `docs/CHANGELOG.md`. Kiểm chứng: Web/Game typecheck PASS, `next build` PASS (0 files docs/scripts/tests/.local trong trace), `pnpm check:docs` và `pnpm check:docs-log-policy` PASS. Không browser/Git mutation/ENV read.

<a id="world-map-navigation-unlock-2026-10-12"></a>
<!-- log-meta: {"taskId":"world-map-navigation-unlock-2026-10-12","features":["world_map","island_unlock"],"ids":["02","addition_village","subtraction_river","shape_city","measurement_mountain","time_castle"],"eventDate":"2026-10-12","updatedAt":"2026-10-17","status":"open","decisionStatus":"active","owner":"docs/FULL_SCREEN_FLOW.md"} -->

## Hòm thư bị cắt sau resize và bấm mở tất cả đảo — 12/10/2026

**Founder báo17/10: mở sau5bấm, bấm vào không nhảy rồi tự khóa.** Source xác nhận `hopToIsland` bỏ mất ý định click khi optimistic đang lưu; `tapPublishedIsland` rollback ngay khi POST lỗi/timeout mà không read-back, có thể bỏ lỡ grant server đã commit. Không đọc live API/DB nên chưa xác định mã lỗi request thực tế của ảnh Founder. Sửa API client đọc lại quyền khi network/5xx/response lỗi, retry tối đa một lần cùng5tapIds/dedupe (2POST+2GET tối đa, từng request8giây); thất bại hữu hạn giữ gesture còn hạn để một bấm retry, không kéo dài60giây gốc. WorldMap giữ đúng đảo bé vừa chọn khi chờ lưu, confirm tự hop một lần; thất bại/đổi scene/bé/chọn đảo khác dọn intent. Read-back không tạo lại reveal của đảo đang optimistic; giữ parent-off, auth/release/backend entry, prerequisites trạm và reward. Áp dụng chung5đảo; guest lưu local và release validation như cũ. UX dùng `game-ui-ux`, `phaser-game-juice`, `scenes`: tiếp tục ý định vào chơi qua hop/reveal canonical, không thêm nút hoặc đổi hình/layout. Đối chiếu locked/available→hop→path, guest/account/store row-lock/policy/read-back; không đổi Admin blueprint/revision/placement hoặc gameplay/default/art/font, nên không phát sinh ảnh gameplay mới cần capture.

Files17/10: `apps/game/src/services/api.ts`, `apps/game/src/scenes/WorldMapScene.ts`, `scripts/check-island-easter-egg.cjs`, owner FULL_SCREEN_FLOW, README, SETUP và log này. Regression offline mới: response mất sau commit chỉ1POST,503retry cùng IDs, persistent failure kết thúc rồi1bấm retry, parent-off trong recovery không retry, click lúc pending được giữ/confirm hop một lần và lỗi hủy intent. Game typecheck, `pnpm check:island-easter-egg`, `pnpm check:family-account`, `pnpm check:docs`, `pnpm check:docs-log-policy`, `pnpm check:template-gallery` (200templates/2changed targets, offline/mock) và `git diff --check` PASS. Gallery fingerprint tự phản ánh dependency source; chưa capture/upload/kiểm ảnh runtime, Founder QA pending. Founder manual Canvas/API thật pending:5bấm→bấm vào ngay, network chậm/mất response/reload và nhiều đảo; không suy mock PASS thành runtime acceptance. Không browser/ENV read/Git mutation/deploy hoặc live Admin/API/DB write.

**Founder cho browser test17/10, tiếp tục cùng task:** Chrome bản Vercel tái hiện Làng đổi màu sau5bấm rồi khóa lại; Network xác nhận GET `/api/learning/map-availability?gradeLevel=1` canceled ở8.00s, không phải POST account trong lần này. Vì vậy bản sửa account ở trên chưa bao phủ nhánh guest. Thêm guest retry availability một lần khi lỗi/timeout, giữ kiểm fresh/cache30s; giảm round trips tuần tự trong `apps/web/src/lib/map-management.ts` bằng đọc metadata và các vùng độc lập song song, Promise.all giữ thứ tự ban đầu/đủ validation. Source chưa chứng minh latency production sau deploy. `game-performance-profiler` phần network dùng cho thay đổi này. Game/Web typecheck, island-easter-egg (thêm guest false→fresh retry) và map-management PASS.

Browser local lúc đầu proxy3000 trỏ nhầm dự án khác gây404; giữ server dự án kia, chạy Math Web3002 và Vite5174 với proxy override chỉ trong process, không sửa config/ENV. Hồ sơ localhost có quyền Vượt cấp sẵn nên không dùng làm evidence Easter egg. Mở phiên riêng127.0.0.1:5174, tạo hồ sơ khách mới qua UI; xác nhận5bấm Làng→bấm vào→nhân vật/Nene nhảy→đường đi Làng, các trạm sau còn khóa. Chưa xác nhận gameplay trạm đầu/reload/giả lập mạng chậm, chưa kiểm đầy đủ5đảo/account; sau Founder “continue”, browser tool báo local browser use disabled trong Work settings, dừng browser ngay. Không claim end-to-end PASS hoặc hết lỗi production. Không có screenshot file xuất được trước khi browser bị tắt; evidence quan sát ở tool outputs của chat. Không đọc ENV/secret, không commit/push/deploy, không sửa content/revision/placement Admin; tạo hồ sơ test và mở grant guest local qua UI được scope browser test cho phép. Dev servers Math3002/5174 còn chạy phục vụ tiếp tục kiểm; bản Vercel chưa nhận code mới.

**Founder mở Núi/Lâu Đài gặp ô đen viền xanh:** source overview preload chỉ có4texture màu; worldRegions/available renderer đã gọi đủ6nên hai đảo cuối dùng missing texture. Sửa queueMapAssets lấy cùng worldRegions để nạp đủ6màu+5gray vào required list trước create/normal unlock/optimistic reveal, reuse nguyên PNG canonical `island-measurement-mountain.png` và `island-time-castle.png` trong phase1 props/nature. File lỗi vẫn theo flow retry asset hiện hành, không dựng placeholder lên map. Không đổi pixel/mechanic/gameplay default/gallery blueprint hoặc Admin content/revision/placement. Skill loading-assets áp dụng preload lifecycle; kiểm image inventory thực tế và actual queueMapAssets regression cho mỗi worldRegions colored key, gray key, path tồn tại và PNG header. `pnpm check:island-easter-egg` PASS; Game typecheck, `pnpm check:docs`, `pnpm check:docs-log-policy` và `pnpm check:template-gallery` cũng PASS. Founder manual Canvas6đảo/normal+optimistic/reload pending; không browser/ENV/API/DB/Git mutation.

**Founder yêu cầu optimistic update sau ảnh Network spam availability:** bản kiểm lại trước gây chờ từng bấm; đổi theo chỉ đạo sang đếm local ngay,4bấm không API, bấm5mở tạm canonical reveal và một batch5tapIds cho tài khoản. Availability memory30s/in-flight dedupe dùng chung; guest chỉ xác minh ở lần5và dùng cache hợp lệ. Bỏ queue request toàn overview, đảo khác đếm độc lập khi request trước pending. Optimistic grant chỉ trong WorldMap scene, không persist profile hoặc bypass regionPath/backend; cửa vào gameplay chờ xác nhận. Server từ chối/timeout/parent-off → kết thúc reveal, khóa lại, dọn pending và voice; confirm không replay reveal đã acknowledge. Guest/account không tự hoàn thành trạm/trao thưởng. Endpoint tương thích tapId đơn + tapIds1–5unique, batch được dedupe và ghi trong một transaction/profile row lock; auth/release/ownership giữ nguyên. Không ENV/schema/migration/content/placement/asset/gallery default mới; cần Web+Game cùng phiên bản. Thêm sửa api.ts, game-store.ts, island-unlock route cùng runtime và tests/owner/README/SETUP. Skill game-performance-profiler phần cache/dedupe dùng cho quyết định này. Regression actual service:0requests4taps,1request5th,callback trước response/no durable grant/dedupe pending, cached availability1request cho concurrent calls và trong30s; API batch/reject duplicates; actual scene rollback và confirmation không mở hai lần. `pnpm check:island-easter-egg`, `pnpm typecheck` (Game/Web), `pnpm check:family-account`, `pnpm check:template-gallery`, `pnpm check:docs` và `pnpm check:docs-log-policy` PASS. Founder browser/network/Canvas thật pending; không tự mở browser hoặc POST/live write.

**Founder mở Phố rồi không mở tiếp Núi:** Founder cho phép read-only API local trong lượt này. GET http://localhost:3000/api/learning/map-availability?gradeLevel=1 xác nhận City/Núi available=true; GET /api/learning/region-map?regionId=measurement_mountain trả source=database/released=true,14regular+1boss, map revision `5f3be49f-1321-491c-b76a-ccb2f7cfcc20`, catalog revision `d3353ee61b2503c4e80c40d7cdc291c11870e5398b33296e359deddb11410706` ngày12/10/2026. Chỉ metadata/counts từ API published, không đọc ENV/profile/secret hoặc sửa Admin. Núi hiện có release hợp lệ; chưa đọc cache browser nên không khẳng định cache thực tế của Founder. Source có nhánh giữ snapshot closed suốt scene và không refresh khi bấm. Sửa WorldMap kiểm fresh snapshot+availability nếu chưa playable/availability=false; RegionMapSnapshotClient thêm waitForFresh cho gesture, giữ stale-while-revalidate30s/dedupe8s cho consumers khác. Lỗi mạng đọc readiness phát lời nhắc thử lại, không popup tác giả do lỗi request. Regression actual scene/policy mở Phố→Núi→Lâu Đài, snapshot Núi cũ closed/availabilityfalse được thay bằng fresh published; giữ grant trước. Cache regression kiểm waitForFresh không trả closed cache và chờ publication mới. `pnpm check:island-easter-egg`, `pnpm check:region-map-snapshot`, Game typecheck, docs và docs-log-policy PASS; Founder Canvas chuỗi mở đảo thực tế pending. Không browser/POST/API mutation/DB/ENV/Git mutation.

**Founder kiểm lại: nghe âm thanh cả chục bấm nhưng đảo không mở.** Kiểm source/event thấy pointerdown rung cả islandGroup bằng posX chụp lúc create; handleResize đã chuyển group tới vị trí mới nhưng lần nhấn tiếp kéo nó về vị trí cũ, khiến hit target rời con trỏ → pointerout xóa pressedPointerId → pointerup không được đếm. Âm thanh down vẫn phát. Bản sửa trước kiểm policy/API và tap method nên chưa bao phủ lỗi nhận input này. Sửa feedback chỉ rung lockSprite, release trả khóa về tâm; landmark/hit target không di chuyển. Bổ sung regression gọi đúng handler đăng ký của createLockedGrayscaleIsland: tạo width2560, resize1920,10lần down/up ở cả5đảo phải đếm đủ10, target đứng yên; up đơn lẻ không đếm, pointerout thật vẫn hủy. `pnpm check:island-easter-egg` PASS với regression mới; Game typecheck, `pnpm check:docs`, `pnpm check:docs-log-policy` và `pnpm check:template-gallery` đều PASS. Không suy regression adapter thành browser QA; Founder Canvas thực tế vẫn pending.

Founder gửi ảnh full browser: hòm thư bị cắt bên phải và yêu cầu cơ chế bấm nhanh mở đảo áp dụng tất cả đảo. Source: HUD tạo theo width ban đầu nhưng handleResize chỉ căn top bar/close; nhóm hòm thư/Tủ đồ/Cài đặt không được căn lại. Sửa thành container chung neo width−150 trong cả overview/path, giữ asset/kích thước và flow tới nhiệm vụ/tủ đồ/cài đặt. UX giữ hành động phụ ở mép phải, không thay bố cục đảo hay tác vụ chọn vùng.

Phạm vi đối chiếu: WorldMap locked handler → GameApi guest/account → shared policy → POST island-unlock/store → reveal và regionPath/backend quyền đã dùng chung. Handler cũ quyết định playable trước snapshot và bỏ qua bấm Làng nếu cached catalog thiếu boss. Sửa mọi landmark dùng một luồng tuần tự, chờ snapshot authored ban đầu trước kiểm readiness; tránh mất bấm khi loading và guest local saves đè nhau. Làng/Sông/Phố/Núi/Lâu Đài dùng5bấm/60giây; giữ release/published readiness, cha mẹ OFF, quyền childId, progression trạm, reward/history. Đảo chưa phát hành giữ popup tác giả theo contract; không tự release hoặc sửa dữ liệu Admin.

Files: WorldMapScene.ts, scripts/check-island-easter-egg.cjs, FULL_SCREEN_FLOW.md, README.md, SETUP_AND_DEPLOYMENT.md và mục log này. Không đổi blueprint/default/mechanic/gameplay art/font hoặc gallery template; không có ID/revision Admin bị sửa. Không đổi ENV/asset. Regression mở rộng actual API mock cho cả5đảo: cấp đúng một lần, đóng release không mở; actual scene chờ snapshot và resize2560→1920. Kiểm chứng: `pnpm check:island-easter-egg`, Game typecheck, `pnpm check:template-gallery` (200 templates, offline/mock), `pnpm check:docs` và `pnpm check:docs-log-policy` PASS. Gallery chỉ kiểm contract; không capture/upload ảnh runtime. Founder manual Canvas/API thật pending: resize/full browser hòm thư và hai nút, bấm nhanh từng đảo/guest/account/lúc tải, animation/reduced motion/mute, quay lại overview/path và cha mẹ OFF. Không browser/ENV read/live API/DB/Admin/Git mutation.

<a id="missing-hero-assets-2026-10-12"></a>
<!-- log-meta: {"taskId":"missing-hero-assets-2026-10-12","features":["character_select","asset","hero_animation"],"ids":["01","chibi_tho","chibi_gautruc","chibi_duahau","chibi_caodo","chibi_phihanhgia","chibi_phuthuy","chibi_cuubong","chibi_hovan","chibi_rongcon"],"eventDate":"2026-10-12","updatedAt":"2026-10-12","status":"open","decisionStatus":"active","owner":"docs/phases/phase-01-mvp-client/character-asset-family.md"} -->

## Bổ sung bộ ảnh/action cho chín bạn Chibi còn thiếu —12/10/2026

Founder gửi ảnh trang2 chọn bạn và yêu cầu generate đủ nhân vật còn thiếu, rồi xác nhận đủ các tư thế/animation như3bạn hiện có. Đối chiếu navigator/router/index/Phase1/ArtBible/MasterPhụlụcK/mockupsidecar/sharedworkflow/registry và sourceCharacterSelect/gameplayArt/avatars. Xem trực tiếp modelBo/Miu/Dino và character reference sheet; sheet chỉ style reference, không lấy pixel. Dùng chibi-art-director/create-game-assets/imagegen; giữ3identityapproved, tạo9identityriêng qua built-inimage_gen không APIkey/ENVread/browser/Gitmutation.

Phạm vi8asset/14namedframes mỗi bạn: idle; blinkopen/closed; greetraise/wave; think; encourage; celebrate; jumpland; closetturnfront/right/back/left. Registryhero_characters, canonicalchibiIDs giữ nguyên; mỗiPNG có WebPlosslessalpha/promptsidecar/sourcegenerator/contentframes/anchor. Ba selectableMVP và server/clientvalidation giữ nguyên; tác vụ gồm sản xuấtart và tích hợp ảnh vào thẻ khóa01; chưa mở quyền chọn/cấu hình phụ kiện hoặc claim mọi consumer đã tích hợp. Founder art/Canvas/mobile/reducedmotion/closetfit pending. Registry dependency có thể invalidate gallery theo fingerprint chung; không capture ảnh thật ở lượt này, server-confirm/Founder QA pending. Không sửa gameplay/default hoặc immutable revision toán.

Tiếp tục sau máy đơ: kiểm kê file thực tế cho thấy9model đã lưu; Thỏ/Cáo Đỏ/Phi Hành Gia đã đủ action, sáu bạn còn lại thiếu42asset. Đã dùng built-in image_gen tạo atlas production từ model riêng cho Gấu Trúc/Dưa Hấu/Phù Thủy/Cừu Bông/Hổ Vằn/Rồng Con, sửa alpha Cừu Bông và generate lại profile phải của Phù Thủy, rồi đóng gói42strip/pose PNG+WebP lossless+prompt+registry. Atlas là ảnh production độc lập, không mockup; alpha noise<8 được xóa khi đóng gói, giữ tỉ lệ và padding384px/baseline376px. Đã xem atlas và bảng tổng hợp file qua view_image; Founder art/Canvas QA vẫn pending.

Phạm vi tích hợp: model cả9bạn vào thẻ khóa màn01 bằng canonical derivative `_selection`; nhãn SẮP RA MẮT, chạm khóa không đổi chosenAvatarId,3selectable/servervalidation giữ nguyên. Bố cục hai trang×6thẻ/nút đóng/roster/input/timing của3bạn cũ giữ nguyên. Thẻ mới dùng khung default sạch thay khung có ổ khóa in giữa để actor không đè khóa; actor cao tối đa184px/rộng160px, chân y62, có khoảng cách với bảng tên. Giới hạn preload thêm chỉ9WebP384px:871984bytes tổng, decoded3.38MiB; không tải72asset action ở màn01, roster không tải derivative mới. Registry có72asset/126namedframes cho9bạn (8asset/14frames mỗi bạn), cộng9derivative chọn bạn. Action chín bạn chưa mở vào gameplay/map/tủ đồ và chưa có fit phụ kiện; không claim mọi consumer đã nối.

Kiểm offline: đủ file PNG/WebP/prompt, alpha, dimensions≤2048, frame bounds và frame không rỗng PASS; character-selection regression (khóa không đổi ID, hai trang,300resize không restart, blink/greet lifecycle, roster chỉ preload hồ sơ) PASS; Game typecheck/build PASS (Vite còn warning chunk>500kB); check:template-gallery PASS (mock/local, không browser/live API/DB/R2). Evidence art: `output/hero-assets/actions-review.png`, `output/hero-assets/12-heroes-review.png`. Dev server hiện có tại http://localhost:5174/ để Founder mở màn chọn bạn; agent không mở browser. Gallery fingerprint sẽ phản ánh registry mới; ảnh thật/server-confirm batch và Founder manual QA pending. Docs checks PASS:502Markdown paths/anchors,345unique log anchors; không ENV/Git mutation/deploy, không sửa content/revision Admin.


**Founder12/10 — mở chọn/vào chơi12bạn sau phản hồi ảnh:** ảnh cho thấy nhánh locked vẫn chặn chạm, badge/tên giữBo. Founder yêu cầu bạn mới chọn và vào chơi được, thay scope chỉ thẻ khóa ở trên. Nguyên nhân source: `locked:true` ở CharacterSelect và `SELECTABLE_AVATAR_IDS` chỉ3ID ở shared validator; thêm ID mà không sửa preload WorldMap sẽ vẫn thiếu texture. Đã đưa12identity/name/title vào `AVATAR_CATALOG`, mở chung client/API/profile import+validation/gameplay HERO_IDS; scene lấy catalog chung, blink/greet/badge/tên và Bắt đầu dùng đúngID qua hai trang. Không thêm field/schema/đặc quyền, giữ3slot độc lập và profile/progress cũ. API child-profile/child-profiles vốn import cùng validator; cần chạy/deploy Web và Game cùng source mới, chưa kiểm Neon/Google live.

Consumer audit: CharacterSelect/create+roster; shared profiles/client API/server routes; WorldMap và footAnchoredMapActor; Lesson/TapCount/DragDrop/NumberLine/Puzzle/Phase3/Sorting; Victory/SummaryRetry/Journal/Quest/Settings; Admin game/map preview; offline service worker. WorldMap bỏ hardcode3idle, preload canonical chosenID/action và trả requiredkeys đúng; helper mới crop theo contentframe giữ chân không lệch. Map preview dùng shared validator/loader, không sửa placement/blueprint/Admin immutable revision. Offline worker derive12modelpath từ registry, collectWebP và warm đúng family; không warm gameplay của các bạn khác. Tủ đồ vẫn safety-gate khi thiếu fit riêng, báo phụ kiện đang chuẩn bị; chưa generate/claim fit đồ9bạn.

Ngân sách màn tạo hồ sơ:24derivative blink/greet WebP256px/12bạn, tổng2522134bytes/decoded12MiB; không preload bulk think/celebrate/turn/jump của cảcatalog. Bộ static `_selection` trước đó giữ nguồn/registry nhưng không còn dùng ở thẻ runtime. Originalmodel/action giữ để gameplay đúngidentity. Registry/prompt ghi derivative/provenance/consumer; ảnhgallery invalidation theo dependencies, `check:template-gallery`PASS nhưng ảnh thật/FounderQA pending.

Kiểm: `check-character-selection`PASS cho12ID create→savedroster→coldmap, cảhai trang chọn được, invalidID không chọn, đầyđủ compactcoldfiles và blink/greet lifecycle/300resize; counting-loop và lesson-loop mở rộng12hero với kết quả/jump continuity, phase1 headless suite PASS; Game/Web typecheck PASS; offlinecache PASS với9family mới/selectionWebP/unknownID và giữ privateAPI/caches. Gamebuild PASS (chunk warning>500kB như trước); docs/logpolicy PASS. Founder manual chọn từngbạn→Bắt đầu→map→gameplay→khen thưởng→Back và device/artQA pending; không browser/ENVread/Gitmutation/deploy.


<a id="shared-completion-bell-2026-10-12"></a>
<!-- log-meta: {"taskId":"shared-completion-bell-2026-10-12","features":["completion_control","gameplay","template_gallery"],"ids":["completion_button","city_delivery_bell","TG02","03A","03EPlus","03J","03K"],"eventDate":"2026-10-12","updatedAt":"2026-10-12","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/mechanic-contracts.md"} -->

## Thay nút bàn tay bằng chuông dùng chung —12/10/2026

Founder gửi ảnh nút bàn tay và yêu cầu đổi toàn bộ game sang chuông có animation/sound khi bấm làm xong. Đọc navigator/router/owner/shared UX workflow và inventory completionControl, Núi/Sông/Phase3/Lâu Đài/03A cùng chuông cần cẩu City đã có; dùng game-ui-ux/phaser-game-juice/tweens. Xem PNG bell thực tế và sidecar trước reuse; không generate/crop/mockup/browser/ENV/Git mutation. Canonical city_delivery_bell phù hợp vai trò/pivot/alpha; completion_button giữ key nhưng alias sang cùng file/frame bell. Asset thumb v2/prompt obsolete không còn registry consumer được loại, không xóa chuông City hoặc blueprint/revision toán.

Helper chung cung cấp press squash, lắc quanh cán450ms và tiếng brass `playDeliveryBell`, đúng pointer release và enabled guard, chống bấm lặp; deadline480ms settle,900ms sound cleanup; mute/effects/reduced motion/pause/resume/shutdown/destroy xử lý độc lập, không tạo completion gate chặn Canvas. Callback chấm giữ thời điểm/một lần theo cơ chế trước. Nối Núi từng tạo thumb trực tiếp qua helper; giữ kéo/giỏ/khớp cầu vì đó là thao tác đạo cụ khác. Sông/03A/Phase3/Lâu Đài dùng helper và guard thực; chuông cần cẩu City đã có animation/sound giữ luồng hiện hành. Không tự thêm nút mới vào game vốn chọn đáp án/auto-complete.

**Kiểm chứng:** `pnpm typecheck` Game/Web PASS; `pnpm check:completion-bell` PASS pointer identity/cancel/disabled/doubleclick, callback một lần, swing/deadline, pause/resume/shutdown/destroy sound cleanup, reduced motion và CSS hit floor/canonical alias. `pnpm check:time-castle` PASS418biến thể; `pnpm check:mountain-activities` PASS246semanticvariants/738boardfixtures/13Adminproposals; `pnpm check:addition-village` PASS replay/boss/revision,110giftinput và các regression Sông/renderer. Fixture headless được cập nhật dependency mocks/chuông pivot/lifecycle để không nạp Phaser browser thật, không nới gate gameplay. `pnpm check:template-gallery`, `pnpm check:docs`, `pnpm check:docs-log-policy`, `git diff --check` PASS. `pnpm build:game` PASS, cảnh báo chunk>500kB hiện hành; không đo FPS hoặc tuyên bố live audio QA.

Preview Admin/client/boss/gallery dùng cùng runtime/registry. Dependency transitive của completionControl/audio/registry invalidate ảnh dùng nút cũ; source scene chung có thể đánh dấu các mẫu liên quan stale theo fingerprint bảo thủ. Chưa có quyền browser/Admin ở lượt này: không tìm/lưu blueprint head hoặc capture/ghi ảnh mới, ID/revision thực và gallery server-confirm pending; không gọi nguồn PASS là Founder nghiệm thu. README/SETUP/contract/script cập nhật, ENV template giữ nguyên.

<a id="time-castle-plan-2026-10-11"></a>
<!-- log-meta: {"taskId":"time-castle-plan-2026-10-11","features":["time_castle","planning","phase3","authoring","gameplay","template_gallery"],"ids":["TG01","TG02","TG03","TG04","TG05","TG06","TG07","TG08","TG09","TG10","TG11","TG12","TG13","TC-N1","TC-N2"],"eventDate":"2026-10-11","updatedAt":"2026-10-12","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/time-castle-founder-review-2026-10-11.md"} -->

## Kế hoạch đảo cuối Lâu Đài Thời Gian và đóng Phase 3 — 11/10/2026

Founder yêu cầu rà Phase3 sau publish Núi rồi tiếp plan cho xong đảo cuối. Dùng navigator/router/index/owner, game-ui-ux/chibi-art-director/phaser-game-juice; đọc đúng bảng18ýtưởng Thời Gian, plan Núi, cast/shared workflow, mechanic/Admin/celebration/replay và source Phase3GamesScene/phase3-games/region-map/WorldMap. Không mở browser/đọc ENV/secret/Git mutation hoặc tạo game/release/deploy. Không có công cụ Antigravity Artifact Plan native (metadata tool tìm không có capability); tạo tài liệu review tiếng Việt thật trong workspace, không giả flags/native artifact.

**Snapshot API local đọc để rà trạng thái, không debug — 11/10/2026 khoảng06:20 Asia/Ho_Chi_Minh:** GET localhost:3000 `/api/learning/map-availability?gradeLevel=1` trả Rừng/Làng/Sông/City/Núi available=true, LâuĐài=false. GET catalog Núi source=database có15placements (14thường/1boss), region-map Núi released=true/map revision `5f3be49f-1321-491c-b76a-ccb2f7cfcc20`, background `measurement_mountain_path_tile_v2`, catalog revision `d3353ee61b2503c4e80c40d7cdc291c11870e5398b33296e359deddb11410706`,15levels/1boss. Kết quả này cập nhật snapshot false của lần kiểm trước trong nhật ký Núi; source authored/capability và WorldMap generic đã có Núi. Không làm lại G5 đã có hoặc yêu cầu duyệt lại gameplay đã chốt. Local API không là evidence production/Founder full client journey hoặc ảnh gallery mới.

GET `/api/learning/catalog?regionId=time_castle&gradeLevel=1` source=database0placements; region-map source=database released=false/map=null/levels0, catalog revision `a8412ef5cbe3ad1387ec766570c58a450760310437df09c2c03b13669014cdb3`. Không suy public map null/catalog0 thành Admin không có draft/head; cần tìm Admin trước authoring khi có quyền hiện hành. Không đếm lại các đảo đã chốt chỉ để ép tổng64/110/111. Snapshot ID/order/immutable15Núi giữ nguyên ở bảng nhật ký Núi trước; lượt này chỉ đối chiếu count/maprelease, không xác nhận lại từng payload/phiên bản15game.

**Bản thiết kế đề xuất, chưa Founder chốt:**13trạm gồm12thường+boss; TC-N1 lắp hai kim (J2 cũ chỉ xoay kim giờ trên đồng hồ có sẵn), TC-N2 lịch hẹn joint2actor/3ngày (K cũ chọn thứ/slot/lookup/relative, chưa board hai hẹn). TG11 là variant TC-N2 không tính game mới thứba; TG12 vé đúng cả thứ/giờ là composite cần public authoring. Giữ đủ18ýtưởng nguồn qua bảng đối chiếu, không xóa plan cũ hoặc biến13 thành livecatalog. Mỗi TG mô tả default/task/input/state đúng-sai/action/assets/replay/Admin; ghép kim phải chấm role+angle/minute12, joint board phải chấm mapping toàn bộ, không scalar bỏ bước. UX chọn2kim/3thẻ/2hẹn vừa sức, giữ dữ kiện/lựa chọn cùng màn, không timeline đếm ngược hoặc tăng luật vì novelty. Cú/Rùa/Rồng canonical, gap action đúng context; inventory toàn đảo nhưng generation/code/FounderQA từng màn, không crop mockup.

**Phạm vi plan/consumer:** overview/path → shared snapshot/release/prerequisite/Vượt cấp; gameplay TG01–12 → default/compiler/form Tạo–Sửa/OCR/draft/saved/client/boss/replay; TG13 →10game published khác nhau/full source questions/pinnedhistory/proof/celebration; UI/art/default →gallery fingerprint/CanvasWebP/serverconfirm;3.F →six-island progression/history/offline/roster/reward/mobile/audio/performance và catalog3.C còn pending. Reuse helper/components năm đảo, không sourcecatalog/permissiontoggle riêng; boss là1placement,10game không phải10câu đơn. Giữ rewards/campaign đã chốt, preview không write, lời chúc hoàn tất sáu đảo phải kiểm allcompletion khi Vượt cấp.

Owner mới `time-castle-founder-review-2026-10-11.md`; update implementation/phaseREADME/docsREADME, plan tiếp nối Núi (giữ toàn checklist và ứng viên cũ), MASTER/FLOW routes, README và SETUP cùng lượt; không sửa ENV template. Tiến độ/evidence/duyệt chỉ ghi tại đây. Gate tiếp: Founder chốt13trạm/hai game mới/window3/cast →contract/mapconceptG1 →production/TG01/Admin draft/manual rồi từngtrạm →boss/maprelease →3.F. Browser/Adminwrite/capture/publish cần đúng quyền hiện hành; code/files độc lập được tiếp khi có chỉ đạo, không xin lại quyết định đã duyệt.

**Kiểm chứng:** `pnpm check:docs` PASS (413 Markdown paths/anchors,19source mappings), `pnpm check:docs-log-policy` PASS (413files/343stable anchors, không đọc ENV thật). Chỉ đổi docs nên không chạy lại gameplay/typecheck/build. `open_in_codex` gửi file plan vào panel, kết quả queued; không khẳng định editor đã visible. Chưa tạo concept/asset/runtime/template/game draft/revision/placement LâuĐài hoặc actualgallery; Founder review bản kế hoạch và các gate thực tế còn pending. Suite check:phase2 fail fixture/auth từ lượt Núi giữ là việc cần đối chiếu/xử lý trước release3.F, không debug hoặc sửa auth trong task plan.

**Triển khai cả bộ nháp theo chỉ đạo Founder:** Founder yêu cầu làm toàn bộ game vào bản nháp để test một lần; ghi đè trình tự nghiệm thu từng màn trong đợt TG01–TG13, giữ các gate chất lượng/map/release/3.F riêng. Cập nhật đúng mục gate/thứ tự trong plan tiếng Việt; bảo toàn13 trạm,18ý tưởng, bảng asset/game mới và nội dung còn lại. Dùng thêm skills asset/game/input/sprites/tweens/imagegen/shadcn/ui-ux-pro-max; đọc implementation Mountain board/draft-set/preview/gallery thay vì tạo catalog client độc lập. Không browser, Git mutation, ENV/secret hoặc publish.

**Source đã có:**12public profiles `castle-*` với castleVersion1; TG02 chấm role+hai góc/kim phút12, TG06 cả permutation, TG10/TG11 cả mapping Cú/Rùa, TG12 cả thứ+giờ. Renderer Canvas dùng chung cho preview/client/gallery, chạm/kéo/snap/confirm và reduced motion/finite feedback; giữ selected avatar. Work giữ qua redraw/pause/resize và validated client storage theo child/level/revision/practice/boss/data TTL24h, pinned preview không lưu work trẻ. Gợi ý đọc tiếng Việt thay encoding nội bộ. Canonical AI assets mới: castle_workshop_bg/castle_garden_bg/castle_clock_hands/castle_time_gear; sidecar prompt đầy đủ, không pixel edit/crop mockup. Các output hand/owl/tower có halo bị loại, không đưa vào registry; action pose/clap và tháp mở/đóng hoàn chỉnh giữ gap của gate mỹ thuật/release, không gọi sprite đứng là action đã đạt.

**Admin scaffolding:** action Lưu13 bản nháp ở Kho game/Lớp1/time_castle; proposal normal2/boss1, optional SGK, publishImmediately=false; provenance riêng/idempotent, giữ game đã sửa/ẩn/xóa, chặn trùng không rõ ID, timeout15s mỗi POST và số đã server-confirm. Form Tạo/Sửa/OCR có mode/default/config công khai; compiler tự tính đáp án. TG13 B10 published_region pool12profile, Rồng canonical/bánh răng, preview review nhận nguồn nháp cùng lớp/vùng và immutable revision trong memory; action accept vẫn đòi10nguồn published/proof đúng revision. Không đổi nguồn client/cache/release/progression của5đảo đã nghiệm thu. Runtime revision `phase3-v46-time-castle-drafts` + transitive code/asset/default fingerprint invalidate ảnh cũ; không có capture thật trong lượt này.

**Kiểm chứng source:** `pnpm check:time-castle` PASS418biến thể, score đúng/sai, rank/at roundtrip, negative schemas,12giờ/wraptuần, placement/displacement/incomplete state/restore,13proposal deterministic, authoring boundary, normal2/boss1 và proof immutable nguồn boss. `pnpm typecheck` toàn repo PASS; `pnpm check:teacher-forms` PASS100forms/các regression cũ; `pnpm check:template-gallery` PASS backend batch/resume/retention/upload/mock R2 và boot preview, không là evidence live ảnh; `pnpm check:practice-exact` PASS624956normal tasks/regression/exact/reload/history; `pnpm build:game` PASS (cảnh báo chunk>500kB còn hiện; không đo FPS). `pnpm check:docs` và `pnpm check:docs-log-policy` PASS417Markdown/343anchor; `git diff --check` PASS (read-only). Không có script lint hiện hành trong package Web. README/SETUP/contractmechanic/Admin và script check:time-castle được cập nhật cùng lượt; ENV template giữ nguyên.

**Bàn giao còn pending:** Đã hỏi quyền browser/Admin bằng câu hỏi async theo Rule8, chưa có trả lời; không mở/điều khiển tab. Vì vậy mới có source/proposal, **chưa lưu thực13draft, chưa có blueprintId/versionId/placement Admin để báo**, chưa tìm/đối chiếu draft có sẵn, chưa có ảnh gallery server-confirm và Founder manual QA. Cần quyền dùng tab Admin hiện hành để tìm nguồn cũ, bấm lưu13, ghi ID/revision/status đúng server rồi giao Founder test một lần; không tự submit bài/chơi thay hoặc publish. Tháp/action/clap/bối cảnh chi tiết và các diễn tiến sau đáp án theo storyboard chưa nghiệm thu; không gọi toàn plan mỹ thuật hoặc Phase3 đã hoàn tất. Suite authfixture check:phase2 từ bước Núi vẫn pending trước release3.F, không debug/sửa auth trong đợt này.

**Founder sửa TG02 —12/10/2026:** ảnh cung cấp cho thấy hai kim đã lắp nhưng ô Kim giờ/Kim phút không có active cue; drag vào ô không đổi activeHand. Kế thừa canonical calendar cell/icon_star và bố cục/input chung, chỉ sửa assemble selection và helper xoay. Thả/chạm gắn kim chọn ngay ô nhận, clear lựa chọn tray; chạm ô đã có kim đổi điều khiển. Ô active nền mint+sao riêng bên trái thân kim (không chạm nhãn), mặt đồng hồ có sao nhỏ cạnh thân kim tương ứng, theo góc khi drag và kim active trên layer phía trước. Không dựa chỉ vào màu, không dùng animation loop/hint/đáp án để biểu diễn selected. +1/drag/arrow dùng cùng helper activeHand; ô trống không đổi góc ẩn. Lựa chọn giữ theo work/pause/resize/restore. Kiểm source PASS: typecheck Game/Web; check:time-castle418biến thể và case chuyển chọn/drop/move kim giữa ô/ô trống/restore/điều khiển chỉ một kim; check:template-gallery (mock, không capture thật); check:docs/check:docs-log-policy và diff whitespace. Không thêm asset/đổi default/dữ kiện/policy/revision math; tác động runtime chung template `castle-clock-assemble`/TG02 và nguồn boss dùng cùng board, template scene dependencies transitively invalidate gallery. Chưa có quyền tab Admin ở lượt này, không tự mở browser/capture; ID/revision/payload hiện hành và ảnh server-confirm chưa đối chiếu, Founder manual QA pending. README/SETUP và contract cập nhật; không sửa phần plan khác/ENV/Git.

**Founder sửa lịch/vé theo3ảnh —12/10/2026:** ảnh1 ô khuyết vẫn trống trong feedback, không thấy thứ đã chọn; ảnh2 top chỉ hôm nay không có nơi điền ngày đích; ảnh3 nhãn vé chạm đường phân cách xanh/kem. TG05/week_gap và TG07/TG08 relative có target “?”, riêng mốc Hôm nay ở relative. Tap hoặc drag thẻ thứ → bay320ms tới target → hiện đúng tên thứ bé chọn → callback chấm; wrong cũng giữ lựa chọn trong feedback, không auto điền đáp án. Thả ngoài không attempt, pointer riêng, khóa chọn khi bay, deadline650ms/idempotent; pause/resume theo scene, reduced motion finish ngay, destroy/resize/shutdown hủy flight và không chấm callback stale. Keyboard1–3 dùng cùng flight; nhãn TG12 căn giữa header xanh tại−225, giữ font38/padding, phần clock riêng. Reuse calendar_cell/text/sprites, không art generation hoặc đổi math/default/reward/blueprint revision. Thay đúng TG05/07/08/12 trong plan, giữ toàn nội dung không liên quan. Preview/client/gallery dùng chung TimeCastleBoard nên dependency fingerprint invalidate ảnh mẫu liên quan và conservatively cả scene family/boss dùng chung; actual capture và ID/revision Admin/manual QA vẫn pending vì không có quyền browser lượt này. Kiểm PASS: typecheck Game/Web, check:time-castle418biến thể và renderer fixture tap/drag/hiện lựa chọn trước chấm/drop ngoài/chống lặp/deadline/reduced/cancel/headerbounds, check:template-gallery (mock), check:docs/check:docs-log-policy và diff whitespace. README/SETUP/contract đồng bộ, không ENV/Git mutation.

**Founder sửa TG09/TG10/TG11 theo2ảnh —12/10/2026:** Lookup bỏ sao trên ngày đích và thay tên thứ ngày đó bằng “?”, giữ số ngày. Chạm/kéo thẻ thứ dùng flight hiện hành; landing theo tọa độ label−45 để thẻ bay vào đúng dấu hỏi, cập nhật tên lựa chọn rồi chấm, không lộ tên thứ đáp án trước submit. Direct/next appointments dùng cùng helper card330×235 với header60/body175 và ordinal32px tại tâm header−87.5, padding14; tên thứ y0 riêng. Reuse hai frame header/body từ PNG runtime calendar_cell canonical, không mockup/pixel edits/generation; content frame cũ giữ nguyên cho mọi consumer khác. Shared manifest/frame + board code invalidate gallery qua dependency live; ảnh/server-confirm và ID/revision Admin/Founder device QA pending, không browser/ENV/Git mutation. Giữ compiler/default/order/policy/immutable history; sửa chỉ mục TG09/TG10–11 trong plan, không xóa bảng khác. Kiểm PASS: typecheck Game/Web, check:time-castle418biến thể + renderer lookup ẩn thứ/giữ ngày/không sao/tap/drag/landing/deadline/reduced/cancel và cả2mode hẹn có ordinal padded trong header; check:template-gallery (mock), check:docs/check:docs-log-policy/diff whitespace. README/SETUP/contract/sidecar đồng bộ.

**Founder sửa hướng thời gian/header ô kim theo2ảnh —12/10/2026:** TG08 đặt Hôm qua x−235, Hôm nay x235; TG07 giữ Hôm nay trái/Ngày mai phải. Label/target/drag/flight dùng cùng container nên callback gắn đúng ô sau đổi hướng. TG02 tái dùng helper headedCard với frame header/body runtime đã có: width280/header72/body148/tổng220, label Kim giờ/Kim phút32px tại tâm header−74, padding8px trở lên theo bounds source, hình kim/socket/sao selected ở body. Giữ hai center475/705, slotdrop và selection/clock math/reward/default. Appointment header60/body175 qua cùng helper giữ layout đã sửa ở lượt trước. Không generate, không đổi asset file/ENV/Git/browser; chỉ source helper/layout chung preview/client/boss/gallery, fingerprint invalidation theo dependency. Admin ID/revision/head và ảnh gallery server-confirm/device QA vẫn pending; không đổi immutable revision toán chỉ vì layout. Kiểm PASS: typecheck Game/Web, check:time-castle418biến thể + renderer kiểm thứ tự trái/phải và flight vào đúng target, text Kim giờ/Kim phút padded trong header; check:template-gallery (mock), check:docs/check:docs-log-policy và diff whitespace. Plan sửa đúng TG02/TG08, contract/README/SETUP đồng bộ.

**Founder tách Cú khỏi Rồng trên mọi game nguồn —12/10/2026:** ảnh boss cho thấy Cú hướng dẫn x735/foot625 nằm cùng vùng với Rồng/progress marker bên phải. Đối chiếu TimeCastleBoard, drawBossRoundMarker và avatar/Nene: chuyển canonical guide của10board thường sang lề trái x−795/foot690, giữ cao250 và identity. Áp dụng cùng renderer normal/draft/saved/client/boss; Rùa hướng dẫn bài bữa sáng dùng cùng reserved margin, còn Cú/Rùa tương tác ở2game hẹn vẫn theo ô task, không đổi đáp án/slot. Vùng phải giữ Rồng/props, vùng giữa giữ clock/cards, avatar/Nene ởfoot1040; không chữa bằng đổi z-order/hideboss hoặc thu NPC nhỏ. Fixture dùng content frame thật kiểm width/edge/answercard/avatar và boss reserved area ở landscape/portrait3viewports, đầy đủ10profile guide. Không asset mới/revision math/default/policy/order, không browser/ENV/Git mutation; shared source transitive fingerprint invalidate gallery các mẫu liên quan, actual gallery/Admin IDs/revisions/device QA pending. Kiểm PASS: typecheck Game/Web, check:time-castle418biến thể + renderer10guide/contentbounds/portrait/landscape, check:template-gallery (mock), check:docs/check:docs-log-policy và diff whitespace. Owner cast/contract/README/SETUP cập nhật, giữ toàn mục plan khác.


**Đóng phần triển khai/release Lâu Đài theo Founder —12/10/2026:** Founder xác nhận đã manual test toàn bộ game và tự xuất bản, giao tiếp tục hoàn tất Phase3; cấp quyền thao tác Admin/map/gallery trong lượt này. Giữ nguyên13blueprint/revision hiện hành, không tạo lại bộ nháp, không sửa payload/gameplay đã duyệt. Public catalogs source=database xác nhận Rừng19/Làng15/Sông14/City17/Núi15/LâuĐài13, tổng93placements/6boss; đây là snapshot thời điểm kiểm, không invariant số trạm. Founder chọn giữ nền mới, không cần hai mép trùng100%: `repeatApproved:true`, `nativeSeamReady:false`, không Python/image pixel edit hay giả seam certificate.

Nối LâuĐài vào AUTHORED_MAP_REGIONS/capability/editor/preset/WorldMap và snapshot/historycache chung; predecessor Núi, giữ Vượt cấp chung/child/release và authoritative empty. Admin có nút Lưu bản nháp ở tất cả authored maps. Nền runtime AI2079×756 với prompt/provenance; node/bảng tên/trail/pool2–3panels/culling dùng helper đã nghiệm thu, không sourcecontentcatalog. Rồng clap AI1774×887, open/closed660×852/cùng baseline; shared popup hữu hạn. Lời chúc hoàn tấtVươngQuốc chỉ khi hồ sơ có boss published đủsáuvùng; fasttrack/login/trạm thường không tính. Thiếu snapshot dùng lời chúc đảo, không falsecomplete. Popup Rồng/device journey cần Founder xem riêng, không mở lại game accepted.

**Admin/API thực:** `/maps/1/time_castle` lưu và xuất bản thành công, UI “Đang phát hành ·12game thường ·1boss”/“Đã xuất bản bản đồ”. Map revision `a659f9bf-7dd4-4f67-9022-a6deb891c780`, catalog revision `0fe81686ce32010a55b26c5d692a714bae51ffd0a5d4055e6a5ef643e5b3a9ab`, background `time_castle_path_tile_v1`; public region-map `released:true`,13levels. Availability cảsáuvùngtrue. Capture Admin `/tmp/math-phase3-evidence/castle-map-published.png`; API evidence `/tmp/math-phase3-evidence/published-map.json`. Local/Neon hiện hành không chứng minh Vercel deploy hoặc realclient/device journey.

**ID/revision Founder đã xuất bản, chỉ đối chiếu read-only:**
| Thứ tự | Blueprint ID | Immutable revision | Version |
|---|---|---|---|
| 1 | `gm_1791793745651_p1g9a` | `gm_1791793745651_p1g9a_79aa02df-d471-40d7-9eea-0071233a36ff` | 2 |
| 2 | `gm_1791793747063_9xrpo` | `gm_1791793747063_9xrpo_2d51bb9c-f4be-45c8-801d-ec14878947aa` | 3 |
| 3 | `gm_1791793748310_m3akz` | `gm_1791793748310_m3akz_8ab8a0a0-02a2-4ff5-b1d9-4aad0aacf4e2` | 2 |
| 4 | `gm_1791793749535_kwmw7` | `gm_1791793749535_kwmw7_1fbcfa70-77c2-4a65-b64b-2d4ac641b8b6` | 2 |
| 5 | `gm_1791793750995_f9680` | `gm_1791793750995_f9680_7fda78d3-cff1-4b59-84cf-d5fefd6fa3b9` | 2 |
| 6 | `gm_1791793752220_31h8t` | `gm_1791793752220_31h8t_4349942a-04a1-4bbe-8446-aaf5db41c931` | 2 |
| 7 | `gm_1791793753452_kmxaj` | `gm_1791793753452_kmxaj_a51814fa-c88e-4fc3-ba87-46ec74db2e0f` | 2 |
| 8 | `gm_1791793754683_ydt18` | `gm_1791793754683_ydt18_04fa5e77-6252-457e-8deb-f07ce6483700` | 2 |
| 9 | `gm_1791793755923_83j2t` | `gm_1791793755923_83j2t_d0aced91-b1d0-4306-9fc6-4b0e6a58eefd` | 2 |
| 10 | `gm_1791793757156_1xorm` | `gm_1791793757156_1xorm_961df27b-c0cd-4881-8ef9-a7a9eef5765d` | 2 |
| 11 | `gm_1791793758394_6sl1b` | `gm_1791793758394_6sl1b_a604e62b-863d-46be-ac5f-700f06845343` | 2 |
| 12 | `gm_1791793759640_trs01` | `gm_1791793759640_trs01_45768029-7ceb-4d47-a03f-a8053c3a569f` | 3 |
| 13 | `gm_1791793760878_qdz5h` | `gm_1791793760878_qdz5h_647ca254-4587-4f53-bbc4-3480fb95d220` | 2 |

**Gallery thật:** explicit Tạo lại toàn bộ ảnh, rồi Tiếp tục ảnh thiếu khi source đổi/timeout; giữ ảnh/pointer đã lưu. Server/index cuối xác nhận CloudflareR2 100/100ảnh,100fresh,0stale,0missing;12castleprofiles cóảnhđúngrevision, visual revision cuối `8c969ae57a05531732e35d55` (lượt trước `3094deca2433fe9c452501f4` bị thay source/asset workspace làm stale, đã đồng bộ lại). Capture `/tmp/math-phase3-evidence/gallery-complete.png`. Founder cấp debug riêng worker gallery; đọc trạng thái/log theo phạm vi, khôngENV/cookiesecret hoặc chơiauto. Batch bị ngắt khi sourcehotreload và một request12s timeout; resume chuẩn hoàn tất; sau thay đổiworkspace một lượt đồng bộ tiếp bị request12s timeout. Theo quyềndebugworker, tăng deadline batch/upload/status lên30s cùngindex, vẫnbounded/abort/catch/finally vàresume từserver, khôngblindretrywrite/khôngxóaR2. Capture25s/ready12s/decode4s giữriêng. Check:template-gallery/typecheck PASS sau sửa; reload/resume server xác nhận lại100/100fresh vào lượt cuối,0stale/0missing. Ảnh đã lưu/serverconfirm không thay manual thẩm mỹ.

**Founder cấp debug hai gate:** validator seed cũ hardcode10 nhưng file18, giữ10ID/đáp án/phân bổ lịch sử rồi compile/score các seed mở rộng, uniqueID/count/order/bosscuối. Fixture Phase2 bỏ expectationMFA403 theo quyết địnhFounder02/10 đã bãiOTP; kiểm membership/editorcapabilities, exactpreview/hash/runtime/proof, OCR vàexam/reward không nới bảo mật. Phát hiện/sửa sản phẩm: levelAccess unknownID trảlocked; mapAvailability fieldinitializer ởpreview khôngđụngstorage; OCR compilerPASS chỉ chuẩn bịdraft/pending, khôngautoapprove/publish, chỉ gánhead banđầu chưa cóactiveversion để khôngoverwritechỉnhAdmin. Preview/exactaccept vẫn bắtbuộc. Phase1fixtures cập nhật catalog/campaign sốlượt thực, quàpolicy, firsterrorhistory và wrong-onlyremediation; không sửaapprovedgame để chiềuassertion30/3 cũ. README/SETUP/contract cập nhật, ENVtemplate giữnguyên, khôngGitmutation/deploy.

**Kiểm chứng source:** typecheck Game/Web, build:game, check:time-castle418variants/calendar/guidebounds, check:template-gallery(mock), check:client-performance, check:family-account, check:teacher-forms, check:optional-curriculum, check:map-management/region-map-authoring/publication/snapshot và island-celebration PASS. Castle publicationfixture kiểmapproval≠seam,active/finalboss/hidden; snapshot kiểmpublishedhead/Adminclose/empty. Kingdomfixture kiểm5/6regions,0boss/nonboss vàpreview/practice guards. Lượt cuối `pnpm check:phase1`, `pnpm check:phase2`, `pnpm check:exam-security`, `pnpm check:performance`, `pnpm check:docs`, `pnpm check:docs-log-policy` và `git diff --check` PASS. Performance GETfixture bổ sung dependency authoringSet mới cho request khôngfilter, không nới runtime. Phase1 gồm BossRuncontinuation hiện hành, cơ chếcampaign theo sốlượt revision, latestcorrectcompletion/carrywrong-onlyquest, pointer geometry/flight/lifecycle và offlinefilethực. Build cảnhbáochunk>500kB hiệnhành; khôngclaimFPS/audio/deviceQA.

**Gate3.F còn thực tế:** Founder map–boss–Rồngpopup–overview/reload/mobile/rotate/pause/reduced-motion/audio và cấu hình/live deployment chưa cóevidence tronglượt này. Không tuyênbốtoànPhase3accepted/PROD chỉ từsource vàlocalpublish; khôngyêucầutestlạibộ13game đãchốt. Ownerverification thayfixed64rowbằngcatalogAdminđộng; contractmap riêng giữspec, progress/evidence ghi duynhất tạimụcnày.

<a id="measurement-mountain-plan-2026-10-09"></a>
<!-- log-meta: {"taskId":"measurement-mountain-plan-2026-10-09","features":["measurement_mountain","planning","phase3"],"ids":["DL01","DL02","DL15","I1","I2","I3","MN01","MN02","MN03","MN04"],"eventDate":"2026-10-09","updatedAt":"2026-10-11","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/measurement-mountain-founder-review-2026-10-09.md"} -->

## Kiểm lại Phase 3 và lập plan Đỉnh Núi Đo Lường — 09/10/2026

Founder yêu cầu kiểm tiến độ và lập plan đảo tiếp theo từ docs/kinh nghiệm bốn đảo. Đối chiếu navigator/router/index/owner, gate Thành phố cuối log09/10, source I1–I3/compiler/form/practice-space, WorldMap/regionPath/node/style/bounds/snapshot/publication/campaign/celebration và shared registry. Dùng game-ui-ux/chibi-art-director/phaser-game-juice; xem trực tiếp hai PNG thân thước/que để phân biệt art trang trí với geometry runtime, không sửa ảnh hoặc generate.

**Tiến độ có căn cứ:** 3.A audit và nền3.B gameplay/Admin đã có source; 3.C manual catalog toàn bộ chưa có evidence nghiệm thu trọn kho. Bốn đảo Rừng/Làng/Sông/Thành phố có tuyến publish và available theo API local dưới đây. Thành phố đã được Founder xác nhận test/publish game, publish map và chốt chuyển Núi ngày09/10 tại task shape-city-plan; không mở lại gate đã được chốt hoặc yêu cầu test lại toàn game trước khi lập plan. 3.D/3.E tiếp sang thiết kế Núi; Núi/Lâu đài chưa có game trong catalog publish và chưa available. Không kết luận không có draft Admin vì API client không trả draft. Sau hai đảo còn lại là3.F: QA xuyên suốt/client/boss/celebration/mobile/audio/reduced motion, gallery server-confirm, history/offline/progression và rollout. Các phần này chưa có evidence mới trong lượt kiểm này; không gọi Phase3 đã hoàn tất hoặc đổi snapshot lịch sử thành current.

**Kiểm live phục vụ trạng thái, không debug:** ngày09/10/2026,05:14–05:16, Asia/Ho_Chi_Minh; base local http://localhost:3000. GET `/api/learning/catalog?regionId=<region>` trả source=database cho sáu vùng; chỉ đếm placement published lớp1, boss là một trạm, không đếm bản nháp/mẫu thư viện. GET `/api/learning/map-availability?gradeLevel=1` xác nhận Rừng/Làng/Sông/City available=true, Núi/Lâu đài=false. Tổng snapshot là65trạm đang publish ở bốn đảo, không so ép về64/110/111. Không tự phục hồi game bị Founder bỏ.

| Vùng | Trạm thường | Boss | Tổng publish | Available |
|---|---:|---:|---:|---|
| number_forest |18|1|19|true|
| addition_village |14|1|15|true|
| subtraction_river |13|1|14|true|
| shape_city |16|1|17|true|
| measurement_mountain |0|0|0|false|
| time_castle |0|0|0|false|

GET `/api/learning/region-map` xác nhận Sông released=true, revision `631bc02b-b008-49aa-a110-a6807220d649`, catalogRevision `566e43c745337b19f1fa6344ab59b8ee5f3f551048005b6f8a97e705fd2617c9`; City released=true, revision `740bf70d-6cac-45a1-85eb-2673a531a9f2`, catalogRevision `d20829946776f76c47ac84d96f4ac9335bdfd83db6d89db1979227250a78f381`. Núi/Lâu đài released=false/map=null/levels=[]; API này chỉ có runtime capability cho Sông/City trong source hiện hành, nên kết quả false của Rừng/Làng không được suy thành đảo đóng: dùng map-availability đúng flow legacy. Không suy map=null thành DB không có draft/map head.

**ID/order/immutable revision tại lần kiểm catalog:** bảng dưới giữ provenance snapshot, không làm catalog nguồn độc lập. Nội dung hidden/deleted/draft không nằm bộ lọc.

| Vùng | Order | Level ID | contentVersionId | Boss |
|---|---:|---|---|---|
| number_forest | 1 | `nf_001` | `nf_001_v1` | no |
| number_forest | 2 | `nf_002` | `nf_002_v1` | no |
| number_forest | 3 | `nf_003` | `nf_003_v1` | no |
| number_forest | 4 | `nf_004` | `nf_004_v1` | no |
| number_forest | 5 | `nf_005` | `nf_005_v1` | no |
| number_forest | 6 | `nf_006` | `nf_006_v1` | no |
| number_forest | 7 | `nf_007` | `nf_007_v1` | no |
| number_forest | 8 | `nf_008` | `nf_008_v1` | no |
| number_forest | 9 | `nf_009` | `nf_009_v1` | no |
| number_forest | 10 | `nf_011` | `nf_011_v1` | no |
| number_forest | 11 | `nf_012` | `nf_012_v1` | no |
| number_forest | 12 | `nf_013` | `nf_013_v1` | no |
| number_forest | 13 | `nf_014` | `nf_014_v1` | no |
| number_forest | 14 | `nf_015` | `nf_015_v1` | no |
| number_forest | 15 | `nf_016` | `nf_016_v1` | no |
| number_forest | 16 | `nf_017` | `nf_017_v1` | no |
| number_forest | 17 | `nf_018` | `nf_018_v1` | no |
| number_forest | 18 | `gm_1791143232059_lx25t` | `gm_1791143232059_lx25t_f68e8ed2-2e46-4df1-bf96-78d16f25afa2` | no |
| number_forest | 19 | `nf_010` | `nf_010_v1` | yes |
| addition_village | 1 | `av_001` | `av_001_cms_import_v3` | no |
| addition_village | 2 | `av_002` | `av_002_cms_import_v3` | no |
| addition_village | 3 | `av_005` | `av_005_cms_import_v3` | no |
| addition_village | 4 | `av_009` | `av_009_cms_import_v3` | no |
| addition_village | 5 | `av_010` | `av_010_cms_import_v3` | no |
| addition_village | 6 | `av_012` | `av_012_cms_import_v3` | no |
| addition_village | 7 | `av_008` | `av_008_cms_import_v3` | no |
| addition_village | 8 | `av_014` | `av_014_cms_import_v3` | no |
| addition_village | 9 | `av_015` | `av_015_cms_import_v3` | no |
| addition_village | 10 | `av_016` | `av_016_cms_import_v3` | no |
| addition_village | 11 | `av_018` | `av_018_cms_import_v3` | no |
| addition_village | 12 | `gm_1791164087332_80h4j` | `gm_1791164087332_80h4j_v1` | no |
| addition_village | 13 | `gm_1791153491366_3qe0k` | `gm_1791153491366_3qe0k_v1` | no |
| addition_village | 14 | `gm_1791165091400_l4bal` | `gm_1791165091400_l4bal_v1` | no |
| addition_village | 15 | `av_019` | `av_019_cms_import_v3` | yes |
| subtraction_river | 1 | `gm_1791219651623_eimto` | `gm_1791219651623_eimto_v1` | no |
| subtraction_river | 2 | `gm_1791230445412_qpemc` | `gm_1791230445412_qpemc_v2` | no |
| subtraction_river | 3 | `gm_1791230485938_6exiw` | `gm_1791230485938_6exiw_v2` | no |
| subtraction_river | 4 | `gm_1791220748940_qw86l` | `gm_1791220748940_qw86l_v2` | no |
| subtraction_river | 5 | `gm_1791226130078_gmiph` | `gm_1791226130078_gmiph_v1` | no |
| subtraction_river | 6 | `gm_1791230211855_04bpn` | `gm_1791230211855_04bpn_v2` | no |
| subtraction_river | 7 | `gm_1791227619931_g0jtl` | `gm_1791227619931_g0jtl_v4` | no |
| subtraction_river | 8 | `gm_1791238787759_50ake` | `gm_1791238787759_50ake_v3` | no |
| subtraction_river | 9 | `gm_1791230176002_c7enr` | `gm_1791230176002_c7enr_v3` | no |
| subtraction_river | 10 | `gm_1791230370007_0m247` | `gm_1791230370007_0m247_v2` | no |
| subtraction_river | 11 | `gm_1791230429454_sydd0` | `gm_1791230429454_sydd0_v2` | no |
| subtraction_river | 12 | `gm_1791302359725_rsob3` | `gm_1791302359725_rsob3_v5` | no |
| subtraction_river | 13 | `gm_1791230493091_xaa95` | `gm_1791230493091_xaa95_v1` | no |
| subtraction_river | 14 | `gm_1791231218376_athx1` | `gm_1791231218376_athx1_v2` | yes |
| shape_city | 1 | `gm_1791422745662_ys8um` | `gm_1791422745662_ys8um_4a3be9ed-3a46-4a52-b744-ec83c0d1274c` | no |
| shape_city | 2 | `gm_1791422746540_zbhtl` | `gm_1791422746540_zbhtl_0292db4f-1b45-4826-b9cc-07d30f46c67d` | no |
| shape_city | 3 | `gm_1791422747359_pp7iy` | `gm_1791422747359_pp7iy_0918c1bf-9cc2-4586-b3ed-c816007b0cb1` | no |
| shape_city | 4 | `gm_1791422748188_84i1n` | `gm_1791422748188_84i1n_326ad2ca-de67-41d3-9d47-b808591e4488` | no |
| shape_city | 5 | `gm_1791422749104_nbfx9` | `gm_1791422749104_nbfx9_ba3a5dfc-77cc-4e1b-b9c2-52f6ff8115b9` | no |
| shape_city | 6 | `gm_1791422749987_td77s` | `gm_1791422749987_td77s_c3c1d6d8-9d27-4465-8879-aa86959ca59a` | no |
| shape_city | 7 | `gm_1791422750789_o4fld` | `gm_1791422750789_o4fld_7cf2f121-c102-4716-a89d-d1e13af4a944` | no |
| shape_city | 8 | `gm_1791422751611_lc8yy` | `gm_1791422751611_lc8yy_532bfeb2-ce71-4f83-8c86-60f08c198ae6` | no |
| shape_city | 9 | `gm_1791422752409_6yeht` | `gm_1791422752409_6yeht_77c1e891-7479-4066-8e08-f6d1be5d0281` | no |
| shape_city | 10 | `gm_1791422753209_iyw0m` | `gm_1791422753209_iyw0m_3323f88d-990d-4de7-9218-a3ae723ffeba` | no |
| shape_city | 11 | `gm_1791422754002_ys0hj` | `gm_1791422754002_ys0hj_2c609d32-ad96-4ee0-894a-74fbc83e8386` | no |
| shape_city | 12 | `gm_1791422755682_rjbgr` | `gm_1791422755682_rjbgr_d3c1d3d6-af8c-4127-8f84-84a784a21a55` | no |
| shape_city | 13 | `gm_1791422756472_mzwmy` | `gm_1791422756472_mzwmy_f35194f1-0e30-44a7-9f4e-779970a69e4d` | no |
| shape_city | 14 | `gm_1791422757264_wvd3g` | `gm_1791422757264_wvd3g_94b176b9-5b52-40bb-b067-fa4be8095df4` | no |
| shape_city | 15 | `gm_1791422758050_0hyfi` | `gm_1791422758050_0hyfi_355fc18b-cb17-4df6-8419-0e19eb863c62` | no |
| shape_city | 16 | `gm_1791422758883_bw0dd` | `gm_1791422758883_bw0dd_9b76d41e-bec5-4ca5-bc56-86aece6954b5` | no |
| shape_city | 17 | `gm_1791422760499_h3cjx` | `gm_1791422760499_h3cjx_1a796d3e-2b14-4a89-9cc4-f784ab839bb5` | yes |

**Plan review:** tạo owner tiếng Việt `measurement-mountain-founder-review-2026-10-09.md`: đề xuất15trạm=14thường+Gấu Tuyết10nguồn; từng màn có chuyện/thao tác/đúng–sai/animation/asset và reuse/change/new. Bảo toàn đủ18ý tưởng lịch sử qua bảng đối chiếu, chưa thay scope đã duyệt. Gộp bài lặp, thêm đo đơn vị bằng thanh/ứng dụng ván vừa cầu; ước lượng có mẫu đơn vị và tách dự đoán khỏi kết quả đo cuối. Audit rõ I2match là chọn một vật, chưa ghép ba nhãn; I2sort đang đổi scale vật khi đặt; I3 hiện xác nhận giá trị đoán, chưa chọn kết quả khác sau kiểm chứng. Đây là đối chiếu source cho thiết kế, không tự tái hiện/debug lỗi. Đề xuất nâng opt-in/version tương thích, không sửa source/game hiện hành.

Căn cứ UX: dữ kiện/thước/khay cùng màn, endpoint và graduation do geometry chung, số/cm trong lòng thước, hình/vật/cỡ đọc nhất quán sau FIT; không thêm mechanic chỉ để phủ SGK. Giữ character continuity, node/path/extent, Admin-first/form/OCR/compiler/preview/revision/placement, provenance bộ authoring, snapshot/callback/fade/deadline, quyền cha mẹ chung/Easter egg và retirement lời nhắn tác giả khi đảo phát hành. Nền City được Founder chấp thuận riêng không tự mở ngoại lệ seam cho Núi. Boss/clap/progression/Victory và gallery/server-confirm nằm trong scope từ đầu, không bỏ tới cuối. Mặc định gate từng màn; ngoại lệ gom nháp Thành phố không suy sang Núi. Ba lựa chọn review:15hay18trạm; giữ/hoãn nội dung mở rộng; bàn giao từng màn hay bộ nháp.

**Files:** plan mới; docs/README, phaseREADME, implementation-plan nối owner; README/root và MASTER_PLAN bỏ dòng tiến độ3.B/Làng lỗi thời, dẫn nhật ký/lộ trình thay đếm111như live; SETUP dẫn quy trình review/gate, không đưa mode/URL dự kiến thành tính năng đã có. Mọi evidence/tiến độ trong đúng mục này. Không sửa .env.example, không đọc ENV/secret, không browser/tab/Canvas, không Git mutation/deploy. Chỉ gọi GET public hiện hành, không POST/PUT/PATCH/DELETE hay truy vấn DB trực tiếp; catalog Làng có helper provision legacy trong implementation GET, không có evidence từ response để kết luận helper đã/không ghi dữ liệu. Không dùng quyền browser lượt trước; không ghi game/revision/placement Núi. Không có công cụ Artifact Plan native; mở Markdown review trong editor Codex, không giả frontmatter RequestFeedback/UserFacing.

**Kiểm chứng tài liệu:** `pnpm check:docs` PASS374 Markdown paths/anchors và19coverage mappings; `pnpm check:docs-log-policy` PASS374files/342anchors; `git diff --check` PASS. Tài liệu review324dòng được gửi mở bằng open_in_codex (tool trả queued); không tuyên bố editor đang visible. Không chạy gameplay/diagnostic tests hoặc claim Canvas/generation/gallery live QA. **Gate tiếp:** Founder review/chốt plan; sau đó mapping/flow/storyboard/mockup → map → từng trò theo cách bàn giao được chốt. Plan approval không tự cấp quyền browser/debug/publish/deploy.


**Founder góp ý bản sắc/game mới/art — 09/10/2026:** yêu cầu mỗi đảo bắt buộc có mini game mới, đặc sắc riêng để tránh nhàm chán; cho phép điều chỉnh số trạm và làm lại asset cũ không hợp context, ưu tiên dễ hiểu/dễ thương/đẹp mắt cho bé lớp1. Kiểm Rule18 và shared workflow đã có mỹ thuật/context-before-reuse, nhưng chưa ghi bắt buộc mỗi đảo có trò mới. Bổ sung ngay tại AGENTS Rule18 (tối thiểu một nhiệm vụ/luật mới, đổi số/tên/nền/skin không tính), làm rõ Rule10 “không có asset phù hợp” bao gồm đồ cũ không fit; shared workflow thêm bảng đối chiếu nhiệm vụ/khác biệt/source/asset/Admin/acceptance. Không nhân bản rule sang router hoặc tạo yêu cầu tự sửa đảo đã nghiệm thu.

Chỉnh đúng phạm vi plan trên cùng file: giữ15trạm, bốn default mới MN01 Cắt ruy-băng cùng Alpaca→DL05, MN02 Lát đường cho Dê Núi→DL07, MN03 Tời giỏ dâu→DL09, MN04 Ghép cầu hai nhịp→DL12. Từng trò có mục tiêu, input chạm/kéo dễ, state/commit, đúng–sai/reduced motion, số lượng nhỏ, phản hồi có sản phẩm, Admin fields/default/compiler/scoring/exact replay/proof và khác biệt I1–I3/River/City. MN03 tách length dây tới hook khỏi offset đáy giỏ/hiên; MN04 chọn hai trong ba đoạn, đúng một cặp, accept đảo thứ tự, không tự lấy tổng làm proof bỏ qua chọn sai vật. Giữ pool boss10nguồn nguyên gameplay, không cắt thao tác để ép atomic. Đây là đề xuất cần review, không suy Founder đã duyệt chi tiết tên/game/mode hoặc số15.

Art riêng: bảng19family/job-group dự kiến gồm path tile, ba background gameplay, thước Núi ngang/dọc, bộ cắt/vải/nơ, tile/khay/ground/hoa, tời/rope/giỏ3layer/hiên, ván/cap/joint/xe len, cột/cờ/nhãn, Dê bước/Alpaca thắt nơ–đỡ giỏ và Gấu clap/trạm đỉnh. Canonical identity/UI giữ, không bắt props mới dùng thước/que/cầu/giỏ cũ sai fit. Asset IDs là planned, chưa đăng ký manifest/generate, chưa kiểm visual/alpha/Canvas. Inventory source/registry và search file được đọc; không gọi đây là art đã hoàn thiện.

Bảo toàn thông tin: giữ toàn bộ map/snapshot/access/celebration/gallery/gate/QA và bảng đối chiếu18ý tưởng; bốn mô tả DL05/07/09/12 cũ được giữ nguyên dưới variation nhập môn, không xóa hoặc tóm tắt mất luật. Thêm §4bốntrò/nhịp chơi, §6.1contract và §7.1–7.2asset/context/UX review; sửa các cross-reference/default/acceptance bị ảnh hưởng. README/SETUP/docs index/phaseREADME/implementation-plan dẫn owner mới và rule; tiến độ chỉ ở mục này. Native Antigravity không có, giữ Markdown review cùng editor Codex.

Phạm vi lượt góp ý chỉ docs/rules/plan: không tạo game/immutable revision/placement Admin, không generate PNG, không code runtime, không gọi API/DB/browser/debug, không ENV/secret/Git mutation/deploy. Quyền bổ sung luật và lập plan không tự là quyền publish hoặc nghiệm thu game/art. Checks tài liệu sau sửa: `pnpm check:docs` PASS374Markdown paths/anchors/19coverage mappings; `pnpm check:docs-log-policy` PASS374files/342anchors; `git diff --check` PASS. Đã gửi mở lại cùng file plan tại mục bốn trò mới bằng editor Codex (queued); không browser. Kết quả này chỉ kiểm tài liệu, không là evidence runtime/art/Admin/gameplay; feedback Founder tiếp tục cập nhật cùng mục này.


**Founder “ok làm đi” — bắt đầu G1 ngày09/10/2026:** nhận duyệt triển khai theo plan15trạm/bốn trò MN01–MN04, mặc định map→màn đầu→từng trò. Không hỏi lại G0; quyền này không tự cấp browser/debug/Admin publish. Tách G1 thành concept/storyboard review→art runtime độc lập→editor chung→Founder manual acceptance, theo gate package/shared workflow. Chưa vượt gate hình cụ thể để code cả đảo.

**G1 design và art concept:** đọc lại source node/style/preview/WorldMap/editor/publication/preset/bounds và contract City; tìm vùng hiện hành chỉ Sông/City, xác định điểm mở rộng registry/metadata/snapshot/pending theo vùng cho bước code. Viết `measurement-mountain-map-contract.md`: geometry đề xuất firstX300/spacing320/heights640,720,660,740,680,620,700,650/tail320/hop50; ground band50–84%, storyboard trigger/motion/data/completion/interruption/reduced motion, input/resize/error/empty/snapshot/publish, inventory reused/new/not-needed và tiêu chí acceptance. Link đúng owner/index/phaseREADME/roadmap/inventory/README/SETUP; giữ các phần plan không liên quan và toàn variation cũ. Không thêm enum/capability runtime/preset có thể mở đảo sớm.

Đã xem trực tiếp hai nền Rừng PNG2079×756 và Làng PNG1774×887, dùng làm style/camera reference cho built-in imagegen. Job gốc `exec-9aa49d72-b791-46ea-9533-824fa135b10b.png` đẹp nhưng dải đường hẹp, chưa dùng; job edit `exec-2a7b2bf9-91bd-4b56-858b-51653116bd27.png` chỉ mở rộng đường và dời flora ra rìa. Output cuối1672×941, opaque background, SHA256 `f0e569b65546b96e0c33ce7a163923497ac2712637836bba792afea5bcd746d0`; đã copy nguyên file vào `docs/phases/phase-03-grade1-expansion/mockups/p3_02_path_measurement_mountain.png`, kèm sidecar giữ hai prompt và reference roles. Xem ảnh bằng view_image, không browser. Vùng đất trống quan sát đủ lớn cho review bố cục, không thấy chữ/UI/actor/node bake. Chưa chứng nhận ground band Canvas, alpha/runtime seam, font/hitbox/mobile hoặc Founder art acceptance. Chỉ giữ concept cuối trong repo; output trung gian ở default generator, không đưa vào runtime.

Concept chỉ tham khảo: **không dùng pixel của ảnh này làm nền production**, không đăng ký shared/phase manifest hoặc gallery. Sau Founder duyệt hướng hình, generate texture mới hoàn toàn độc lập và kiểm seam/ground band trước code. City repeatApproved không áp sang Núi. Không tạo asset minigame cả đảo, chưa tạo/cập nhật game/immutable revision/placement Admin, chưa code/editor runtime, chưa mở đảo. Không API/DB/browser/Canvas/debug/ENV/Git mutation/deploy. **Gate kế tiếp:** Founder review concept cụ thể tại contract G1; sau đó art production và map editor, chưa chuyển DL01 hoặc MN01–MN04 trước acceptance map.

**Kiểm chứng G1 concept/docs:** `pnpm check:docs` PASS376Markdown paths/anchors/19coverage mappings; `pnpm check:docs-log-policy` PASS376files/342anchors; `git diff --check` PASS. Không có thay đổi source runtime nên không chạy gameplay/typecheck/domain diagnostic tests. Các checks này chỉ xác nhận tài liệu, không thay nghiệm thu hình/Canvas/Admin. Bàn giao contract và concept trong editor Codex, trạng thái hiển thị theo tool; Founder review hình đang pending.

**Founder “tiếp đi” — tiếp G1:** chấp thuận hướng concept đã trình, tiếp tạo art runtime độc lập và editor review. Không hỏi lại concept/G0. Phạm vi source trước sửa:

| Hạng mục | Nguồn chuẩn / consumer | Thay đổi / giữ nguyên | Kiểm dự kiến |
|---|---|---|---|
| Capability review | region-map/presets → Admin list/detail/editor/API GET → Canvas bridge | Thêm capability authoring/review Núi, tách khỏi runtime released; giữ AUTHORED_MAP_REGIONS/client của hai đảo đã phát hành | Typecheck, contract read/draft/CAS/release mock |
| Art và geometry | shared registry + phase manifest + MAP_PREVIEW_ASSETS → editor/Canvas | Nền runtime AI độc lập, không pixel concept; ground band/layout riêng, readiness false nếu seam chưa đạt | Xem file ảnh, native edge audit/hash; Founder Canvas pending |
| Node/path/bounds | pathNode/PATH_TRAIL_STYLE/mapPathScrollLimit → preview, runtime cũ giữ | Chung component/curve/native panel/culling; không lấy panel làm extent | Empty/short/long/reorder/layout contract |
| Preview minh họa | region-map-preview → Admin button/message → iframe only | Guide opt-in có nhãn, không dữ kiện toán/blueprint/API publish, trạm thật từ Admin vẫn giữ riêng | Guide isolation/source scope và progress simulation |
| Save/publish/quyền | immutable map draft/CAS/auth → editor explicit action | Cho lưu draft chưa released bằng cơ chế chung; giữ publish/release/child gates, không tự ghi Admin/DB | Mock write boundary; actual Admin pending |
| Gallery | live visual fingerprint source/art → ảnh lưu server | Invalidation tự nhiên theo code/asset, không đổi contract capture/retention hoặc chụp giả | check:template-gallery; ảnh actual pending |

UX trước sửa: Founder vào Quản lý bản đồ để xem/sửa một nền mới; giữ list→detail→Back chung, tác vụ chính ở giai đoạn này là xem Canvas/lưu bản nháp, publish có lý do chặn rõ. Dùng ui-ux-pro-max query “disabled action explanation draft preview” (ux, Disabled States) và shadcn/component hiện có; không thêm page/design-system hoặc quyền/toggle theo tên đảo. Source PASS không thay xem UX thực tế.

**G1 source/art bàn giao — 09/10/2026:** tạo production background độc lập bằng built-in image_gen, chỉ reference runtime Rừng/Làng; không đưa concept/mockup vào input, không CPU edit/crop/mirror. Job đầu `exec-547c1b52-0538-4c4b-81a1-15777ff8ba6a.png` có dải đường hẹp; edit độc lập `exec-163803ec-9bcc-4007-abbf-6bc0d304a97f.png` mở rộng vùng đất. File cuối1672×941 đã copy nguyên vào shared/backgrounds/measurement-mountain/measurement-mountain-path-tile-v1.png, SHA256 `ed8795cb233e417d9dfa1dfabefa4695e8e1282ab526d6ef4ff9c21cba38e0a4`; sidecar giữ cả hai prompt/tool/reference role, shared registry owner và phase manifest tham chiếu. Chỉ giữ candidate cuối trong repo, job đầu ở default generator. Agent đã xem ảnh bằng view_image: phong cảnh/nền riêng, không UI/actor/node/text bake; art Founder/Canvas pending.

**Seam chưa đạt:** checker PNG read-only trên job đầu mean12.1994/max179 và job cuối mean12.1396/max156, nativeEdgesIdentical=false (exit1 đúng với kiểm seam). Giữ nativeSeamReady=false/repeatApproved=false và candidate chỉ trong MAP_PREVIEW_ASSETS, không đưa vào registry release-ready; không tuyên bố seamless từ prompt. Ground band bảo thủ54–84%, preset heights660/720/680/740/700/650/710/670 (first300/spacing320/tail320/hop50 giữ); điều chỉnh đúng theo mặt đất art mới để node/sign không đè rìa cỏ, không thay node/style. Mép nối cần tiếp tục xử lý/review trước publication; không kế thừa ngoại lệ City hoặc tự xin bỏ chuẩn. Đây là kiểm art của feature mới, không tái hiện/chẩn đoán bug runtime.

**Editor review:** thêm MAP_AUTHORING_REGIONS/MapAuthoringRegionId/name/ground metadata chung, giữ AUTHORED_MAP_REGIONS và REGION_MAP_RUNTIME_RELEASED chỉ Sông/City. Admin list trả authoringAvailable riêng, detail Núi vào RegionMapEditor tại `/maps/1/measurement_mountain`; GET trả reviewConfig/readiness/delivery đọc-only, giữ layout draft và candidate canonical, không save/provision/activate. Authoring-only có Lưu bản nháp (Admin/editor, POST immutable config + expectedRevisionId/CAS), không ghi published pointer/game/region/child. Nút xuất bản bị khóa cả capability/asset/nội dung; backend release vẫn từ chối Núi. Giữ controls/publish orchestration Sông/City; không thêm nút save vào hai đảo đó. Chưa nối WorldMap/snapshot playable/predecessor/reveal cho Núi — thuộc gate sau, không thêm field/quyền gia đình riêng.

**Preview:** chung createPathNode/PATH_TRAIL_STYLE/curve và MAP_GROUND_BANDS, scale native theo chiều cao, pool3panels/culling, extent từ node cuối+tail, không mirror. Tuyến mặc định dùng placements Admin thực, empty maxScroll0. Authoring-only tuyến rỗng có nút chủ động Xem15trạm minh họa/Về tuyến Admin; guide prefix layout-guide và nhãn rõ, chỉ tạo ở Canvas entry, không gửi/lưu thành game/blueprint/revision hoặc trộn trạm thật. Counts và payload publication luôn lấy data Admin riêng. Giữ preview avatar selector và FIT1920×1080 hiện hành; thay aspect iframe không là evidence Canvas resize/mobile. Manual kéo/focus/tên/avatar/mép lặp/phone/rotate/reload và UX thực tế pending.

**Kiểm source:** pnpm typecheck PASS game/web; check:map-management PASS gồm authoring Núi nhưng release bị từ chối trước write; check:region-map-authoring PASS immutable Mountain draft/CAS và không ghi game/active/published pointer, guide fresh15/1boss/nhãn và finite empty/short/long bounds; check:region-map-publication PASS gate/CAS/compiler/prerequisite; check:region-map-snapshot PASS gồm Núi active/storage vẫn released=false/mapnull/levels[] và read-only, các cache/TTL/timeout/guard hồi quy. Tất cả DB/network ở checks là mock; không evidence live DB/Admin publish. check:template-gallery PASS (catalog/targets số trong fixture của check, không số ảnh live); global live visual fingerprint tự invalid source/art mới. Chưa chụp/upload/server-confirm ảnh actual vì không có quyền browser, không dùng concept thay gallery. check:docs PASS377Markdown/19coverage; check:docs-log-policy PASS377files/342anchors; git diff --check PASS.

**Bàn giao và giới hạn:** README/SETUP/contract/inventory nối entry thật ở source và hướng dẫn guide/save/gates; tiến độ chỉ tại mục này. Đã kiểm process listener local3000 và5174 có sẵn để reuse, không khởi chạy server trùng hoặc mở browser/tab. Không gọi API/DB live, chưa xác minh số trạm/revision hiện hành và không khẳng định Núi không có draft. Không Admin write/publish, ENV/secret, Git mutation/deploy hoặc debug. G1 ở mức implemented-awaiting-Founder-QA với seam pending, chưa accepted. Founder mở Admin→Quản lý bản đồ→Lớp1→Núi để xem candidate và guide; sửa/accept map theo gate rồi mới DL01, không chuyển sang generate toàn bộ trò MN01–MN04.

Files của lượt tiếp G1: `apps/game/public/assets/shared/asset-manifest.json`, `apps/game/public/assets/shared/backgrounds/measurement-mountain/measurement-mountain-path-tile-v1.png` và `.prompt.md`, `apps/game/src/map-preview-entry.ts`, `apps/game/src/scenes/RegionMapPreviewScene.ts`; `apps/web/src/app/api/admin/region-maps/[regionId]/route.ts`, `apps/web/src/components/admin/{map-management,region-map-editor,region-map-preview}.tsx`, `apps/web/src/lib/{map-management,region-map-publication}.ts`; `packages/shared-types/src/{region-map,region-map-presets,region-map-preview}.ts`; `scripts/check-{map-management,region-map-authoring,region-map-snapshot}.ts`; `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/CHANGELOG.md`, `docs/phases/phase-03-grade1-expansion/{measurement-mountain-map-contract.md,asset-manifest.json,screen-inventory.md}`. Những thay đổi plan/rule/index/concept trước đó được giữ nguyên trong working tree, không commit/push.

**Founder “continue” và quyền hậu xử lý — 09/10/2026:** tiếp G1, không suy thành nghiệm thu Canvas/browser. Founder trả lời đúng phương pháp sửa mép: “nếu chỉ lệch 1 tí thôi ko cần sửa lệch nhiều thì dùng python sửa dải mép”. Đã xem ảnh nối native V1 (320px mỗi mép, nguyên hướng) tại `reports/measurement-mountain-native-seam-v1.png`: vết cắt thấy ở cỏ/hàng rào và đổi sắc mặt đất; không chỉ một vài pixel số học. Edge audit từng band: trời mean2.993/max28, núi13.827/74, meadow33.4/156, ground4.726/25, foreground16.321/86. Quyết định dùng đúng quyền Python sửa dải mép, không xin lại duyệt plan hoặc dùng CLI imagegen/ENV.

**V2 art:** script mới `scripts/repair-measurement-mountain-tile-seam.py` chỉ nhận nguồn AI runtime V1 đúng SHA256/modeRGB1672×941, local reflection + smoothstep trong128px mép phải (core24), giữ1544cột/92.34%chiều rộng byte-identical. Không input pixel mockup, không sửa phần giữa hoặc mirror panel runtime. V1 giữ hash `ed8795cb233e417d9dfa1dfabefa4695e8e1282ab526d6ef4ff9c21cba38e0a4`; V2 mới tại shared/backgrounds/measurement-mountain/measurement-mountain-path-tile-v2.png, SHA256 `6648790eebd89f3dc0f9357be20d1a0ca17c109647bfb247b3413815ce9df652`. Script từ chối overwrite file khác và assert nguồn không đổi/interior giữ nguyên. Native art checker V2 PASS mean0/max0/identical=true; Agent xem strip nối `reports/measurement-mountain-native-seam-v2.png` bằng view_image, vết cắt giảm rõ. Strip là evidence art tĩnh, không screenshot Canvas/gallery và không phải Founder acceptance. Không generate thêm asset game nào.

Shared registry thêm V2 preferred/lineage/sidecar/ground band, phase manifest tham chiếu; giữ toàn V1/provenance. Registry readiness chung nhận nativeSeamReady=true cho V2, repeatApproved=false; không mượn ngoại lệ City. Preset review dùng V2, GET chỉ đề xuất canonical replacement và giữ geometry, không save/đổi revision Admin. Runtime Núi/AUTHORED_MAP_REGIONS/mapImplemented chưa mở, nội dung/manual QA còn gate; seam PASS không tự publish/release hoặc làm đảo playable.

**Preview viewport chung:** trước sửa selector chỉ đổi iframe, logical Canvas1920×1080 cố định. `map-preview-entry.ts` nay reuse getResponsiveGameDimensions của client (cao1080/rộng1920–2560), boot theo parent box, resize/orientation có RAF dedupe và destroy cleanup. RegionMapPreviewScene cập nhật camera, bỏ drag, tính lại mapPathScrollLimit từ trạm rồi clamp/redraw/cull; không thay tile scale/node/sign/style hoặc lấy panel làm extent. Bridge trả logical size để Admin thấy rõ Canvas/FIT; khung dọc giữ gameplay ngang theo client, không thêm portrait gameplay. Áp dụng editor chung Sông/City/Núi/legacy preview, không tạo nhánh riêng theo tên Núi. Source/check chỉ chứng minh contract, actual CSS/font/touch vẫn Founder manual QA.

**Kiểm source/feature:** game và web typecheck PASS; check:map-management PASS V2 seam-ready nhưng Núi chưa implemented/release bị chặn trước mutation; check:region-map-authoring PASS mock draft/CAS/guide/bounds và shared dimensions desktop1920×1080, wide phone2340×1080, tablet1920×1080, portrait giữ landscape2340×1080, cap2560×1080. check:region-map-publication PASS gate/CAS/compiler/prerequisite; không live Admin/API/DB và không debug runtime. check:region-map-snapshot PASS (mock DB/network/timeout8s thật trong harness); check:template-gallery PASS200templates/2changed-targets trong fixture, không phải số ảnh live. Source/art thay đổi đã invalidate live visual fingerprint; capture/upload/server-confirm ảnh actual và Founder QA vẫn pending, không tự chụp hoặc dùng strip art làm gallery. check:docs PASS378Markdown/19coverage; check:docs-log-policy PASS378files/342anchors; git diff --check PASS. Các kiểm này không xác nhận Canvas thật, Admin revision/placement hoặc storage live.

**File bàn giao bổ sung:** V2PNG/sidecar/shared+phase manifest; `scripts/repair-measurement-mountain-tile-seam.py`; hai ảnh nối static reports; `map-preview-entry.ts`, `RegionMapPreviewScene.ts`, `region-map-preview.tsx`, `region-map.ts`, `region-map-presets.ts`, hai check authoring/management; README/SETUP/contract/inventory và mục log này. Những thay đổi trước giữ nguyên. Entry Founder: Admin `/maps/1/measurement_mountain`, reload cấu hình để nhận đề xuất V2, dùng guide opt-in nếu không có trạm. Save là thao tác explicit của Admin theo CAS. G1 chờ manual review map/resize/phone; chưa vượt sang code/art DL01 theo create-game-assets/shared workflow. Không browser/ENV/secret/Git mutation/deploy; không tự chạy server mới.

**Founder “ok tiep plan di” — 09/10/2026:** tiếp thiết kế chi tiết DL01 theo plan đảo đã chốt, không hỏi lại G0/15trạm/bốn MN01–MN04 và không suy câu này thành evidence manual Canvas G1/browser/Admin publish. Dùng navigator/router/index/phase owner, game-ui-ux/chibi-art-director/phaser-game-juice và UX workflow trước quyết định layout. Đọc I2 compiler/default/renderer, practice identity và inventory; xem file Dê canonical/que legacy bằng view_image (không browser). Dê hiện chỉ front idle tay thả, que legacy đầu bo tròn; chưa có đủ table/plank/cargo/action đúng cảnh để reuse thẳng.

**Plan DL01:** tạo `measurement-mountain-dl01-contract.md` bằng tiếng Việt,148dòng: mục tiêu một chạm chọn ván dài hơn, hai ván cùng đầu trái/vật liệu/bề dày, không số/cm/thước trước đáp án; layout hai hàng/table/actor/xe tách vùng; giữ length/endpoint khi press/sai. Storyboard loading/ready/wrong/correct/dóng-hold/nhận đồ/hold/reduced motion/pause/resize/close, finite completion và shared session. Nhận ván trên giá xe giữ chiều dài thật (không thu nhỏ ván), tay Dê phải có action/anchor đúng; chốt thứ tự cap/body/layer/cargo plane trước art. Đây là thông số thiết kế, không evidence runtime hoặc font/touch đã đọc được.

Mẫu Admin đề xuất `mountain-plank-compare`/mountainVersion1/visual_compare, cùng mechanic measure_length nhưng hiển thị/config riêng trong Kho game; không giả I2 đang hiện số đã đạt so trực quan, không đổi I1–I3. Compiler một nhiệm vụ, đáp án logical length không hàng; default3/6, miền2–10/chênh≥2 có28cặp không thứ tự, đảo hàng không tính thêm nội dung mới. Hai lượt policy chung, retry pin revision/seed, practice/boss/scoring/no reward con; default/form/OCR/extract/compiler/practice/proof/preview/client/gallery là một lát cắt. Tên field/profile còn là đề xuất, không gọi API đã hỗ trợ hoặc ID/revision Admin thật.

Art gap riêng DL01: gameplay workshop không bake bàn/xe/actor, bàn xưởng và lớp mép, ván cap/body/endpoints, xe có giá đỡ/bánh/layer, Dê đỡ/đặt theo identity canonical; UI/avatar/Nene/idle reuse. Không tạo art tời/kéo/giỏ/cầu/Gấu hoặc cả đảo trong lượt plan. Liên kết từ mục DL01 trong plan chính và làm rõ đúng các consumer family workshop/table/cart phụ thuộc; giữ toàn mô tả gốc,18ý tưởng cũ,15trạm và bốn trò mới. Docs index/phaseREADME/screen inventory/flow03I/mechanic owner/README/SETUP dẫn cùng contract. Không thêm log vào các file đặc tả.

Công cụ native Antigravity Artifact Plan không có (discovery không có tool tương ứng); dùng Markdown review trong editor Codex, không giả RequestFeedback/UserFacing. Mục9 dành góp ý hẹp về bố cục/nhận đồ; không mở lại quyết định đã duyệt. Phạm vi chỉ docs/source audit để lập plan, không sửa runtime/generatePNG/API/DB/browser/ENV/Git mutation hoặc tạo/publish Admin instance. G1 manual evidence vẫn pending trong log trước; kế hoạch DL01 có thể chuẩn bị độc lập, bước production/code theo gate/per-screen và quyền hiện hành.

Files lượt plan: `docs/phases/phase-03-grade1-expansion/measurement-mountain-dl01-contract.md`, plan đảo/phaseREADME/screen-inventory/mechanic-contracts, `docs/README.md`, `docs/FULL_SCREEN_FLOW.md`, README/SETUP và mục nhật ký này. Kiểm tài liệu: pnpm check:docs PASS379Markdown paths/anchors/19coverage mappings; pnpm check:docs-log-policy PASS379files/342anchors; git diff --check PASS. Gửi mở contract DL01 bằng open_in_codex, tool trả queued; không khẳng định editor đang visible. Không chạy typecheck/gameplay/diagnostic tests vì chỉ thay tài liệu, không gọi source PASS thành nghiệm thu. Bàn giao Founder review đúng mục DL01; phản hồi tiếp cập nhật cùng file/mục log, giữ các phần còn lại.

**Founder nghiệm thu G1 và cho tiếp DL01 — 09/10/2026:** Founder trả lời “Đã xem, bản đồ đạt — tiếp tục triển khai DL01”. Chốt G1 manual review theo xác nhận này, không hỏi lại bản đồ hoặc G0; đây không là quyền browser mới, publish/map release hoặc nghiệm thu các trường hợp thiết bị chưa được Founder mô tả. Không sửa published pointer hoặc tự mở đảo.

**DL01 concept để review trước production:** dùng built-in image_gen, canonical Dê làm reference identity; sinh concept mới độc lập, sau đó sửa riêng bố cục bằng image_gen. Bản đầu có Dê đứng trên xe/bàn quá lớn nên không chọn. V2 lưu tại `docs/ui-mockups/phase3/measurement-mountain-dl01-concept-v2.png` cùng sidecar đầy đủ prompt gốc/sửa. Agent nhìn ảnh output: Dê đứng đất cạnh xe trống, bàn gọn hơn, vùng trái dưới dành avatar động/Nene; hai ván rõ, không số đo. Concept vẫn chỉ tham chiếu, tỉ lệ/Close/anchor và chiều dài chính xác lấy contract/source, không lấy pixel ảnh sinh làm dữ kiện toán. Không crop runtime, không đăng gallery, không coi đây là Canvas screenshot. Quy trình phase03.3/03.5 yêu cầu review mockup trước production; đã đưa Founder câu hỏi chốt đúng bố cục DL01, không mở lại quyết định đảo. Chưa tạo production props/action/code/profile/instance Admin; chưa có ID/revision DL01 thật. Giữ toàn nội dung plan và working tree trước.

Owner DL01/README/SETUP liên kết concept và ranh giới reference/runtime; tiến độ chỉ ghi tại mục log này. Không browser/ENV/secret/Git mutation/deploy hoặc API/DB write. Kiểm tài liệu PASS: check:docs380Markdown/19coverage; check:docs-log-policy380files/342anchors; git diff --check. Không chạy gameplay/typecheck vì lượt này chỉ thay concept/tài liệu, không sửa runtime.

**Góp ý NPC DL01:** Founder muốn bỏ Dê nếu là boss hoặc đổi con vật ở trạm thường. Đối chiếu plan: Gấu Tuyết là boss DL15, Dê/Alpaca là cư dân. Chọn đổi riêng DL01 sang Alpaca Bông canonical, giữ boss chỉ cuối và Dê ở DL07/các trạm đã định; không đổi toàn cast hay thứ tự. Image_gen sửa đúng NPC từ concept V2 sang V3, Alpaca đứng đất khăn tím/tai dài/no horns/no backpack, giữ bàn/ván/xe/cảnh. Agent xem output; lưu V3 cùng prompt/reference sidecar, giữ V2 provenance. Cập nhật đúng DL01 trong contract/plan/inventory và link README/SETUP; thay family action sang npc_mountain_alpaca_actions planned, chưa có file action runtime. Không sửa các trạm khác. Concept V3 chờ Founder review, không coi góp ý V2 là nghiệm thu hình mới hoặc production/gameplay. Không browser/ENV/Admin write/Git mutation; chưa triển khai runtime/DL01 instance.

**Founder “ok tiep tuc di” sau concept Alpaca V3 — 09/10/2026:** chốt hướng DL01/V3 để tiếp production/source, không hỏi lại G0/G1/cast hoặc tạo cả đảo. Không suy thành quyền mở/điều khiển browser; quyền Admin migration lượt trước không dùng lại. Bốn trò mới MN01–MN04 và các màn sau giữ plan, chưa chuyển DL02.

**Production art DL01:** built-in image_gen tạo độc lập năm file: mountain_workshop_bg (RGB1672×941), mountain_worktable (RGBA1776×886), mountain_plank (RGBA2172×724), mountain_wool_cart (RGBA1902×827), npc_mountain_alpaca_actions (RGBA1774×887). Không tham chiếu pixel concept cho production, chỉ action dùng canonical Alpaca v2 làm identity reference. Table sửa bằng image_gen để mặt sâu đủ hai hàng; action sửa bằng image_gen để tay đỡ ngang hơn; không Python sửa ảnh. Copy nguyên output vào shared/backgrounds/props/characters, đăng family measurement_mountain_workshop + phase references + sidecars đầy đủ prompt gốc/sửa. Bản nháp generator giữ tại nguồn, không overwrite asset approved. Agent nhìn output; Pillow chỉ đọc để kiểm hash/mode/alpha extrema0..255/corner0/frame bounds, không edit pixel. Evidence: `reports/measurement-mountain-dl01-art-audit-2026-10-09.json`. Đây là static audit, không chứng minh khớp tay/layer/mobile Canvas hoặc Founder art acceptance.

Ván dùng left/body/right frames từ dedicated production PNG, cap cùng scale và thân TileSprite repeat, endpoint theo72px/đơn vị, thickness68; không stretch toàn ván hoặc crop mockup. Xe DL01 là rack mở, cargo nằm trên giá và không cần vành che; front/cargo len/wheel action cho MN04 chưa generate. Alpaca hai frames receive/place có cùng862pxheight/pivot và support anchors, không hiển thị nguyên sheet. UI/chosenAvatarId/Nene/idle reuse canonical. Props/cảnh của các trạm sau chưa tạo.

**Source vertical slice:** thêm `mountain-games.ts`, public profile mountain-plank-compare / measure_length / mountainVersion1 / visual_compare / horizontal / longer; default3/6, rowOrder và practiceRange2–10/minGap2. Compiler validate exact pair/version/mode/range, một đáp án logical length lớn hơn; I1–I3 giữ nghĩa. Phase3 dispatch opt-in trước legacy, practice PRNG và exactPracticeSpace28cặp semantic; seed đổi hàng cosmetic, revision/rank/seed tái lập, no source instance/catalog. Admin GAME_TEMPLATES/description/category Đo lường, Tạo–Sửa/OCR controls cho hai lengths/order/range/context và roundtrip extensions; OCR prompt cấm suy chiều dài từ pixel/phối cảnh, thiếu dữ kiện giữ null/manual. Default policy chung version2/playsRequired2, SGK tùy chọn; không tự đặt verified hoặc sửa reward/policy đảo khác.

`MountainPlankBoard` nối shared Phase3GamesScene cho draft/saved/client/boss: correct giữ dóng700ms, receive/pose/place/carriage rồi hold450ms, deadline1330ms chốt cargo nếu tween bị destroy, feedback đăng tới1780ms; reduced motion không bay nhưng giữ hold; pause/sleep/resize hủy pointer cũ, shutdown bỏ callbacks/motions. Sai chỉ rung dọc vật đã chọn; không generic shake ngang hoặc scaleX. Khoảng hàng tăng theo88px/FIT để hit không overlap; bàn theo hai hàng, caption option lớn32/48px wrap/tính chiều cao theo lòng giấy. Hero động/Nene đặt ngoài hàng ván/cargo. Helper chrome chung giữ background/Close/pause/caption/speaker vị trí khi resize trong feedback. Không sửa gameplay các đảo cũ hoặc dùng Bo hardcode.

**Revision/gallery:** runtime chuyển `phase3-v34-mountain-plank-compare`; shared renderer/default/assets đi qua live fingerprint/transitive dependency đã có, invalidation trong cùng lượt. Các consumer LessonScene/Phase3 scene dùng code chung chịu fingerprint mới; không giả chỉ một card không bị ảnh hưởng. Không capture/upload/batch/browser, chưa server-confirm WebP mới, không dùng concept/static art thay ảnh gallery. Giữ ảnh cũ/retention, không xóa storage.

**Kiểm và bàn giao source:** thêm `pnpm check:measurement-mountain` kiểm28cặp/56row layouts, compiler/scoring/pinned replay, negative/version/range, legacy I1–I3, boss-child parity, registry PNG/frame bounds, renderer tap/cancel/double tap/pause/resize, phone hit separation, vertical-only wrong, cargo giữscale/deadline/reduced/shutdown. Teacher forms kiểm explicit DL01 Create/Edit/OCR extract/metadata; các checks mock không thay Canvas/API live. Typecheck game/web, check:measurement-mountain, teacher-forms75, gameplay-bugs và template-gallery200fixture/2changed-targets PASS ở lượt source; kiểm cuối sau cập nhật docs/runtime ghi tiếp tại đây.

Files source: packages/shared-types/src/{mountain-games,phase3-games,practice-space,content-runtime}.ts; apps/game/src/ui/{mountainPlankGame,levelRequirements}.ts, scenes/{LessonScene,Phase3GamesScene}.ts; apps/web/src/components/admin/phase3-fields.tsx, lib/{game-builder,game-template-presentation,document-worker}.ts; script check-measurement-mountain.cjs/check-teacher-forms.cjs/package.json; năm PNG/prompt/shared+phase manifest; contract/plan/inventory/mechanic/prompts/README/SETUP/log. Tiến độ chỉ mục này, spec source cập nhật đúng owner; giữ toàn working tree trước, không ENV/Git mutation/deploy.

**Admin-first còn chờ quyền hiện hành:** chưa có ID/revision/placement DL01 thật; chưa dùng browser hoặc gọi DB/API để tạo content. Server local3000/5174 đang listen, reuse không mở browser/chạy server trùng. Bước tiếp là dùng tab Admin hiện có, tìm DL01/profile trong vùng Núi trước để tránh tạo trùng/ghi đè, lưu immutable draft default nếu chưa có và bàn giao saved preview đúng revision; không publish/map release/placement hoặc tự chơi/test Canvas từ quyền authoring. Capture gallery chỉ theo action được cho phép; Founder manual art/gameplay/điện thoại là gate DL01 trước DL02.

**Founder cấp quyền và thực hiện Admin — 09/10/2026:** Founder trả lời “Cho phép lưu nháp và cập nhật ảnh mẫu DL01”. Dùng đúng tab Admin hiện có; bộ lọc Lớp1/Núi/tất cả trạng thái không có game trước khi tạo. Mẫu mountain-plank-compare chọn được trong thư viện75mẫu; form default3/6, A trên/B dưới, practice2–10/gap2, normal policy2lượt; chọn mức Nhận biết, Lớp1, vùng Núi chưa phát hành và thứ tự1, không liên kết SGK. Validator Admin báo một câu hợp lệ. Lưu tên “DL01 — Ván nào dài hơn?” thành **gm_1791521841452_31j3n / v1**, saved preview hiện **Bản nháp**, chưa xác nhận/chơi thử/publish. Không tạo placement published hoặc mở đảo. Bằng chứng: `reports/measurement-mountain-dl01-saved-admin-2026-10-09.png`; preview `http://localhost:3000/games/gm_1791521841452_31j3n/preview`. Đây là evidence lưu revision qua UI; chưa xác nhận API client/published parity hoặc nghiệm thu gameplay.

**Gallery live riêng DL01:** action Thử lại ảnh mountain-plank-compare lần đầu timeout12s; lần sau backend lưu WebP, reload modal vẫn hiện đúng ảnh và “Ảnh đúng phiên bản”, timestamp11:59:03 ngày09/10/2026. Server index từ62/75ảnh/0current/13missing thành63/75ảnh/1current/62old/12missing; chỉ card DL01 được cập nhật, không full batch hoặc xóa ảnh khác. Screenshot thực tế: `reports/measurement-mountain-dl01-gallery-admin-2026-10-09.png`. Gallery default chụp từ Canvas runtime, không mockup; không tự chơi thử. Thao tác mở “Chi tiết phiên bản ảnh” bị bubble chọn mẫu/đóng modal, chưa sửa trong scope này; không thu được fingerprint/URL từ disclosure, không invent hash hoặc kết luận các card khác đã đồng bộ. Toast Unauthorized Admin Access và trạng thái DB tạm thời xuất hiện trước khi validator/save/gallery thành công; không đọc ENV/token hoặc thay auth. Founder manual kiểm hình, độ đọc mobile, đúng/sai/animation/pause/resize/replay vẫn pending trước DL02.

**Kiểm cuối source/docs:** typecheck game/web, check:measurement-mountain, check:teacher-forms75mẫu, check:gameplay-bugs, check:template-gallery200fixture/2changed-targets PASS; check:docs386Markdown/19coverage, check:docs-log-policy386files/342anchors và git diff --check PASS. Các kiểm source/mock không thay manual QA hoặc published API evidence. README/SETUP/spec/registry đã đồng bộ; không sửa ENV template, không Git mutation/deploy.

**Founder báo hitbox DL01 không click được — 09/10/2026:** ảnh Founder cho thấy hai ván trên bàn, yêu cầu sửa mouse hover/click. Đối chiếu skill input, Phaser4.2.1 InputManager.pointWithinHitArea và Container.displayOrigin, helper RiverBoard và wiring shared Phase3GamesScene: ván vẽ localx0..woodWidth/y±34, nhưng rectangle cũ(0,−hitHeight/2,hitWidth,hitHeight) bị Phaser cộng nửa Container nên lệch trái/lên; mép phải/dưới gỗ không hit. Sửa rectangle thành(woodWidth/2,0,hitWidth,hitHeight), padding ngang cân quanh gỗ, padding dọc theo hàng; giữ cursor, vị trí/hình ảnh/ván, feedback, 2lượt, dữ kiện và hủy pointer hiện hành. Đây là sửa input geometry, không thiết kế lại bố cục hoặc art. Căn cứ UX: bé chạm trực tiếp tấm ván nhìn thấy, toàn mặt gỗ phải nhận thao tác; padding không chạm hàng còn lại. Preview nháp/saved/client/boss dùng cùng renderer; **gm_1791521841452_31j3n/v1** theo evidence lượt lưu, chưa kiểm Admin live lại hoặc viết revision/placement.

Bộ kiểm cũ Rectangle.Contains luôn true và gọi handlers trực tiếp nên bỏ sót lỗi tọa độ. Bổ sung actual Rectangle/Contains và function origin-normalization lấy từ source Phaser pinned, Container displayOrigin getter; kiểm đầu/giữa/cuối × mép trên/giữa/dưới cho28cặp×2thứ tự×3CSSwidth700/960/1920, click mouse mép phải/dưới sau press4px, miss ngoài padding/khác hàng và negative tái hiện rectangle cũ. Check measurement-mountain, game/web typecheck, template-gallery200mock/2changedtargets PASS. Sửa mountainPlankGame.ts, check-measurement-mountain.cjs, owner DL01, README/SETUP/log; không ENV/Git mutation/browser. Renderer dependency tự invalidate fingerprint ảnh DL01 trong cùng lượt; WebP chụp trước fix không còn current, capture/server-confirm mới và Founder manual mouse/touch/mobile pending do quyền Admin/capture lượt trước không suy sang task mới theo AGENTS§8. Không tuyên bố đã chụp ảnh mới hoặc nghiệm thu thực tế.

**Founder nghiệm thu/xuất bản DL01 và cho tiếp — 09/10/2026:** Founder nói “ok tao đã manual test và đã xuất bản làm tiếp đi” sau sửa hitbox. Ghi DL01 manual accepted/published theo xác nhận Founder, không hỏi lại G2. ID/v1 gần nhất là gm_1791521841452_31j3n; không tự khẳng định published pointer/placement/API client hoặc toàn bộ viewport/case nếu chưa được mô tả, không suy DL01 published thành đảo released. Ảnh gallery sau sửa input chưa có evidence mới; lời xác nhận xuất bản không chứng minh đã recapture. Quyền browser DL01 trước không dùng cho DL02, không tự mở/tab/Admin hoặc publish.

**Tiếp DL02 đúng G3:** đọc plan DL02, owner phase/shared workflow và đối chiếu DL01 input/replay/renderer với legacy measure_length; dùng navigator/create-game-assets/chibi-art-director/game-ui-ux/imagegen. Thêm contract riêng so cột cao, same baseline/width/base, no number/ruler, cờ chỉ sau đáp án; proposal4/7, vertical/taller, range2–8/gap2 (21cặp), columnOrder và Admin public form/replay. Chưa thêm profile source/content instance. Inventory toàn đảo giữ, gap hiện tại garden/pole/flag: workshop/table/plank và boss flag UI khác vai trò, không ép reuse. Alpaca v2/UI/avatar/Nene canonical reuse; receive/place DL01 không giả buộc cờ. Concept generate độc lập với canonical Alpaca identity reference; production rời chỉ sau concept review. Giữ bốn MN/15trạm/các đoạn plan khác. Owner/README/SETUP/index nối contract; không ENV/Git mutation/browser/DB write. G3 đang ở concept/art gate, không đã triển khai DL02.

**Concept DL02 review:** built-in image_gen từ canonical Alpaca v2 (đã nhìn), V1 độc lập sân vườn/cột/flag, V2 edit chỉ giảm chiều cao hai cột để chừa upper UI safe area; giữ baseline/identity/background. Copy nguyên PNG và sidecar prompt gốc/sửa tại `docs/ui-mockups/phase3/measurement-mountain-dl02-concept-v{1,2}.*`, nguồn exec-8da70635… và exec-e932bc8a… giữ ở generated_images. Agent nhìn ảnh V2: hai đế ngang nhau, không cờ mounted/số/thước, Alpaca cầm cờ bên phải, trái dưới trống. Art tham khảo không chứng minh math ratio/input/Canvas; runtime dựng từ values. Contract bổ sung flag action family mới vì pose cầm cờ không hợp receive/place ván. Inventory/prompts/phaseREADME/index/README/SETUP dẫn đúng owner, không generation cả đảo hoặc sửa source/profile Admin trước duyệt concept. Gate tiếp: Founder chốt DL02 V2 → asset rời/code → quyền Admin DL02/draft/gallery → manual QA; không hỏi lại DL01 đã accepted.

**Kiểm tài liệu DL02:** check:docs389Markdown/19coverage, check:docs-log-policy389files/342anchors và git diff --check PASS. Open_in_codex gửi contract review (queued), không khẳng định editor visible. Lượt này chỉ docs/concept, không thay source runtime nên không chạy lại gameplay/typecheck. Chưa có production assets/profile/immutable DL02 hoặc gallery; Founder concept gate đang chờ.

**Founder chốt DL02 và triển khai production — 09/10/2026:** “chốt làm đi” và “continue” cho tiếp conceptV2 → asset/source; không hỏi lại hướng sân/cột/Alpaca. Sửa số miền kế hoạch21cặp thành15cặp thực (2–8/gap≥2), trái/phải không tính đề mới; kiểm exact rank/task identity toàn miền. Không đổi các phần plan đảo khác, normal2lượt/SGKoptional, DL01/v1 và I1–I3 giữ nghĩa.

**DL02 source/Admin template:** public mountain-pole-compare/measure_length có default4/7, vertical/taller, columnOrder và practiceRange; compiler/validator/scoring/replay exact+pinned, form Tạo–Sửa/OCR roundtrip và description thư viện. OCR không đo chiều cao từ pixel; boss child cùng compiler/renderer. MountainPoleBoard nối Phase3GamesScene theo profile, shared draft/saved/client; không tạo instance/catalog riêng hoặc placement source. Hai cột same baseline870, height65×value, cap/body/base giữ tỉ lệ, thân repeat. Hitbox centered Container tính origin-normalization thực Phaser; full cap/shaft/base/mép, pointer ownership/out/pause/resize/double tap. Wrong chỉ ngang4px, deadline490; correct dóng700/flight300/deadline1010/hold450, không phụ thuộc tween callback; reduced/shutdown hữu hạn. chosenAvatarId/Nene dùng canonical flow.

**Asset độc lập DL02:** family measurement_mountain_garden gồm background v1, pole v2, flag v1, Alpaca flag actions v1; production PNG + frames/anchors/sha256 + sidecar exact prompts + phase manifest. Built-in image_gen nguồn exec-54567e12…/2c4f2bfa…/de56bcd3…/12ba759e…; polev2 edit riêng matte outline từ independentpolev1, giữ nguồn. Hai actor poses dùng canonicalAlpacav2 identity, empty hands/flag prop rời, feet anchors ổn định. Agent đã nhìn output, read-only Pillow audit alpha/dimensions/frame bounds; RGBA0–254, brown RGB phần ngoài đa sốalpha0, không Python sửa pixel/cropmockup. Audit và prompt set tại reports/measurement-mountain-dl02-{art-audit,prompts}.json; script register-dl02-art.py chỉ đăng manifest/sidecar/audit, không đổi ảnh. Founder art/Canvas/mobile QA pending.

**Kiểm source DL02:** typecheck PASS game/web; check:measurement-mountain PASS DL01 28pairs/56layouts +DL02 15pairs/30layouts×4CSSwidths(320/700/960/1920), real pinned Phaser hit-test/scoring/replay/legacy/boss/deadline/reduced/shutdown; check:teacher-forms PASS76forms và regression; check:template-gallery PASS200templates/2changedtargets cùng upload/revision/retention mock. Runtime revision phase3-v35-mountain-pole-compare làm invalid ảnh ảnh hưởng qua fingerprint runtime/blueprint/art; không tuyên bố ảnh đã chụp hoặc server cập nhật. check:gameplay-bugs PASS pointer/replay/task bag/migration policy/regression; check:docs PASS393Markdown/19coverage; check:docs-log-policy PASS393files/342anchors; git diff --check PASS. DL02 resize cập nhật hitbox và khoảng cách đủ padding ở khung320px; reduced-motion giữa feedback dừng motion ngay.

**Gate Admin DL02:** chưa có quyền browser tác vụ hiện tại; không mở/điều khiển tab, không đọc ENV hoặc gọi DB/API tạo content. Chưa có immutable ID/revision/placement DL02, chưa capture/server confirm gallery. Tiếp theo xin scope cụ thể tab Admin hiện có: tìm tránh trùng, lưu draft default, Thử lại ảnh riêng mẫu và bàn giao saved preview; không tự publish/placement/release hoặc tự chơi thử. Founder manual nghiệm thu DL02 trước DL03; DL01 manual/published theo xác nhận Founder đã giữ.

**DL02 Admin-first bàn giao — 09/10/2026:** Founder “tiep tuc di” sau đề xuất bước lưu nháp/cập nhật riêng ảnh mẫu; tiếp đúng scope authoring trên tab Admin628202783 hiện có, không tự chơi thử/publish/release. Kho Núi trước tạo có duy nhất DL01 gm_1791521841452_31j3n/v2 trạng thái đã xuất bản (UI live evidence bổ sung xác nhận Founder trước); chưa thấy DL02 trùng. Chọn public mountain-pole-compare trong thư viện76mẫu, tạo DL02 — Cột cờ nào cao hơn?, lớp1/Núi/order2/normal2lượt, nhận biết; không liên kết SGK, replayRewardacorns0 tại form. Compiler Admin báo hợp lệ1câu. Lưu immutable game **gm_1791533228069_qr02w/v1**, sau đó sửa riêng questionPromptVi từ câu tự sinh dài thành “Con chọn cột cao hơn nhé!” và lưu **v2**, v1 giữ lịch sử. Form Sửa đọc lại heights4/7, a_left, range2–8/gap2, vùng/lớp/order2, SGKnone đúng; preview cuối chọnv2/Bản nháp và prompt ngắn đúng. Campaign2lượt/reward0 được kiểm trước save ở form, chưa đọc payload/API độc lập; không khẳng định published placement/client revision hoặc đảo released. Không bấm Chơi thử/Xác nhận/Xuất bản; Founder manual gameplay/hitbox/animation/replay/mobile là gate tiếp trước DL03.

**Gallery DL02 thật:** chủ động Thử lại ảnh riêng mountain-pole-compare → server notification “Server đã lưu ảnh mới … các card khác được giữ nguyên”; modal báo Ảnh đúng phiên bản, timestamp15:05:09 ngày09/10/2026. Counter server63/76ảnh/0current/13missing →64/76ảnh/1current/63old/12missing; reload trang/mở lại modal vẫn tải đúng ảnh đã lưu, không capture lại hoặc full batch. Agent nhìn ảnh default runtime trên card: sân/2cột/Alpaca/cờ riêng/avatar/Nene/bảng đề, không mockup. Không coi thumbnail là nghiệm thu interaction. Evidence `reports/measurement-mountain-dl02-gallery-admin-2026-10-09.png` (status), `reports/measurement-mountain-dl02-gallery-runtime-2026-10-09.png` (runtime card), `reports/measurement-mountain-dl02-saved-preview-2026-10-09.png` (v2 draft/SGKnone/prompt). Bàn giao tab preview `/games/gm_1791533228069_qr02w/preview`, giữ sẵn cho Founder. Chưa recapture DL01 hoặc đồng bộ các card khác, không xóa storage/đọc ENV/Git mutation. Lượt này chỉ Admin content/gallery và nhật ký, source checks trước giữ; check:docs PASS393Markdown/19coverage, check:docs-log-policy PASS393files/342anchors và git diff --check PASS sau cập nhật.


**Founder cho làm hết phần còn lại trước manual QA — 10/10/2026:** “tiếp tục cho hết tat ca cac game cái đảo này đi tao di ăn tí tối tao check lai” cho scope DL03–DL15 không phải đợi nghiệm thu từng trạm mới code; giữ DL01 published và DL02 draftv2, không tự publish/release. Đọc navigator/router/owner plan/shared workflow, đối chiếu DL01/DL02 và compiler/form/preview/replay/boss/gallery; dùng create-game-assets/chibi/game-ui-ux/juice/input/imagegen/animations và ui-ux-pro-max/shadcn cho Admin. NPC thường thống nhất Alpaca Bông (thay Dê trong phần thiết kế đang triển khai), avatar/Nene canonical; boss Yeti giữ. Các phần toán/15trạm/bốn MN và đối chiếu lịch sử giữ nguyên, contract DL03–DL15 bổ sung trong owner/index/README/SETUP, không changelog rải rác hoặc ENV edits.

**Runtime và authoring phần còn lại:** 12 public mountain activity profiles / measure_length / mountainVersion1 trong shared types, explicit default/form Tạo–Sửa/OCR/description, compiler/scoring và exact replay246semantic variants; không đổi I1–I3/DL01/DL02. MountainActivityBoard cùng Phase3GamesScene dùng shared runtime saved/default/client/boss; MountainWork theo questionID giữ alignment/marker/tiles/prefix/matches/guess khi sai/redraw/resize. Căn rồi đọc; cắt theo marker và giữ hai phần bằng tổng; unique-ID lát kín rồi đếm, frame walk thật; tời anchor→hook với basket offset/target ledge riêng, rope repeat; sort/match một whole-turn commit và giữ phần đúng; unique bridge pair không phụ thuộc thứ tự, joint đóng/cart qua; estimate độc lập ungraded guess. Hit area theo origin-normalization thực Phaser, CSS64×88, pointer owner/dragend/out/pause/sleep/destroy, deadline/reduced/resize và idempotent reward. Correct feedback chưa là Founder acceptance. Điều chỉnh hai cột chọn cầu, rowactive matching, hero/Nene upper-left ở màn có trayleft để tránh chồng; props giữ aspect, ribbonframe sửa metadata nativey284–402 sau read-only audit, không sửa PNG. Legacy renderer/campaign/revision lịch sử giữ nguyên.

**Art mới:** 16canonical asset keys với17production PNG (giữ tileV1/V2) từ built-in image_gen, exact prompt/source/sha256/frames/consumer + sidecar + shared family measurement_mountain_activities/phase manifest. Ruler horizontal blank; ribbon spool/strip/bow; safety scissors open/closed và clip; unit tile/tray/groundanchors; winch body/drum/handle, measure rope segment/anchor/hook, berrybasket/ledge; bridgejoint open/closed, streambackground; canonicalAlpaca walk0–3, canonicalYeti clap apart/together, summit closed/open. Agent nhìn output/file và Pillow read-only alpha/bounds; không pixel mockup/cropmockup/Python sửa ảnh. `register-mountain-art.py` chỉ copy/register/read audit; configs measurement-mountain-*-art.json và remaining-art-audit.json trong reports. Workshop/garden/plank/cart/UI/numbers/math/completion/cast phù hợp reusecanonical. Founder mỹ thuật/layering/actualCanvas/mobile QA pending.

**Admin set/Boss source:** Web-only mountainDraftSet proposal13trạm DL03–DL15, không import client catalog/offline; Kho game filterLớp1/Núi có nút chủ động Lưu13bảnnháp. POST hiện hành giữauth/origin/author/compiler/immutable, placementlock và provenanceidempotent chung; mount không save, counter chỉ server-confirm, resume giữ edited/hidden/deleted, cùngmẫu chưaprovenance phải đối chiếu/không tự ghiđè; loạiDL01/DL02, normal2/boss1/replayreward0/SGKnone/order3–15. GETauthoringset không bootstrapLàng. DL15 B10 published_region/Yeti/11sourceprofiles DL01–09,12,13; controls công khai thêm/bỏ nguồn, poolcounter/runtime/previewproof cùngfilter. Yeti/flag/summit/clap nối chung BossRunScene; flags sáng dần và stationopen sau10rounds. Draftreview lấy immutable Admin pool trong memory nhưCity, không public/offline; publishproof vẫn chỉ10publishedactive sources, reject loại ngoàiwhitelist/hidden/stale. Không tạo ngoại lệ unlock theo tên đảo hoặc mở release; map/client availability Núi vẫn gate riêng.

**Kiểm chứng source 10/10:** typecheck game/web PASS; check:mountain-activities PASS246variants,738boards ởCSS700/960/1920 với real pinnedPhaser edge hit/CSSfloor/viewport bounds/distinctinput/preload/frame/finitecoordinates, dragowner/pause/feedback/reduced/shutdown và13deterministic Adminproposals/11-sourceboss proof; check:measurement-mountain PASSDL01 28pairs/56layouts +DL02 15pairs/30layouts/legacy/boss/input; check:teacher-forms PASS88forms + regressions; check:gameplay-bugs PASS input/replay/policy; check:shape-city-authoring PASSPGlite additive provenance/idempotency/FK; check:template-gallery PASS200fixturetemplates/2changedtargets + guards/retention (mock, không số kho live). check:docs PASS410Markdown/19coverage, check:docs-log-policy PASS410files/342anchors; gitdiff--check PASS. Runtime revision phase3-v36-mountain-activities và shared manifest invalidate visual fingerprint; chưa capture/upload/serverconfirm12mẫu mới hoặc DL15savedpreview. Các checks không là nghiệm thu gameplay thật/API/DB/R2.

**Chốt art/tactile/regression cùng lượt:** viên látV1 quá dài so với vai trò ô lát, generate độc lập squareV2 (exec-3dba8782…), giữPNG/sidecarV1 và chuyển canonical mountain_unit_tile→V2/version2. Uniform scale theo unit, support/walkfeet tính từ tileheight thật; thước/khay cap/body/right repeat, không épdãn prop. Register script giữversionmới khi chạy configcũ, không rollbackV2. Press squash/stretch chỉ lớp visual của nút, hitcontainer không scale và vật đang đo không biến dạng. Chạy lại mountain-activities/typecheck sau thay đổi. check:subtraction-boss lầnđầu phát hiệnharness cũstub bossPresentation={}, sửaharness dùnghelperthật và rerun PASSrouting/pinned10rounds/reward/proof; không thay auth/publish hoặcgameSông. Actual browser/Admin vẫnchưa có quyền/chưa test.

**Bàn giao và phần bị giới hạn quyền:** đã hỏi qua asyncinput quyền dùng tab Admin hiện có cho DL03–DL15/lưudraft/cập nhật ảnh mẫu, chưa có câu trả lời ở lượt này. AGENTS§8 yêu cầu quyền browser đúng tác vụ, quyền DL02 cũ không dùng lại; không mở/điều khiển/truy cập bất kỳ browser/localhost/Admin/tab, không tự chơi thử, không gọiliveAPI/DB để lách authoring. Vì vậy **chưa có ID/revision Admin DL03–DL15, chưa lưu13draft, chưa ảnh gallery/serverconfirm hoặc manualQA/publish/placementclient/release**; không gọi cảđảo hoàn tất. Dev servers hiệnlisten3000/5174 theo lsof (không browserrequest), source sẵn hotreload. Khi Founder cấp quyền hiện tại: kiểm Kho Núi tránhtrùng→lưu/resume13draft→đọcID/revision/policy→savedpreview→captureảnhqua luồngAdmin→Foundermanualtest/publish→đối chiếuAPI/placement/maprelease. Không commit/push/deploy/Gitmutation/ENV/secret.

**Kiểm chốt sang 11/10/2026:** bản cuối uniformtileV2/capbodyrepeat/pressvisual/cutreward không chồng nơ với controls; check:mountain-activities PASS246variants/738boards/13proposals, typecheck game/web PASS, gallery guards/mock PASS, docs PASS411Markdown/19coverage và logpolicy PASS411files/342anchors, diffcheck PASS. Source/dev server sẵn, không có answer cấp quyền browser/Admin mới; phần live13draft/ID/revision/gallery/QA/publish/release vẫn pending như trên.

**Sửa theo hai ảnh Founder 11/10 — DL03/DL04:** ảnh phản hồi cho thấy hàng thước dưới rơi khỏi mặt bàn; source xác nhận worktable580/y380 và hàng y760. Tăng bàn canonical đồng tỉ lệ800/y280, đưa hai hàng lên380 và380+gap (gap≥250, đủ CSSfloor), đo containment theo mép trước nativey526 thay vì full bounds/chân. NPC được xếp trước mặt bàn để bàn lớn không che Alpaca; phép đo/ván không bị NPC che. Không generate/sửa pixel hoặc đổi asset DL01. DL04 kẹp trước chỉ là nút chạm; thêm drag thật (DL14 dùng chung), kẹp snap về mốc0 sau căn. Dragend trước lấy pointerworld làm tâm ván, mất offset cầm; dùng vị trí container cập nhật từ Phaser dragX/Y, trả sai về vị trí cũ, giữ tap khi không di chuyển, ghi nhận movement suốt drag để không tự căn khi kéo ra rồi quay về. Pointerup trước dragend vẫn giữ owner; pause/resize/destroy/event lặp không commit hai lần. Runtime preview/default/saved/client/boss cùng MountainActivityBoard; compiler/default/dữ kiện và immutable content không đổi. Revision visual phase3-v37-mountain-table-drag invalidates gallery cho toàn bộ consumer runtime; actual capture/server-confirm và Founder Canvas QA còn pending, không tự browser/Admin/API/DB. ID/revision DL03/DL04 chưa được đối chiếu live; không tuyên bố đã update/lưu/publish Admin. Phạm vi UX: hai phương án cùng mặt bàn, thao tác chính kéo ván/kẹp, chạm hỗ trợ giữ nguyên, chỉ mở đáp án sau căn; DL05/07/10 shared drag dùng vị trí vật nhất quán, các đảo đã nghiệm thu không đổi renderer. Kiểm chứng: check:mountain-activities PASS246semantic variants/738boards/13proposals, thêm containment hai hàng trên mặt bàn native, grab-offset hai đầu/giữa CSS700/960/1920, clipdrag ở DL04/DL14, tap qua zero-distance drag, thả sai theo x/y, kéo về home không biến thành tap, marker cắt theo tâm clip, owner/pause/duplicate và NPC foreground. Typecheck game/web PASS; check:template-gallery PASS200fixturetemplates/2changedtargets/guards/retention mock (không kho live); docs PASS411Markdown/19coverage và logpolicy PASS411files/342anchors; gitdiff--check PASS. Founder manual preview/gameplay và gallery thật pending theo quyền browser hiện hành.

**Founder bỏ móc căn đo 11/10:** ảnh mới cho thấy móc không gắn vào ván, gây sai logic hình ảnh. Bỏ hoàn toàn mount/preload/interaction kẹp ở DL04 và bước đo DL14, trước và sau căn; bé kéo trực tiếp vật về mốc0, giữ offset cầm/snap/chạm hỗ trợ/chọn số sau căn. Kẹp chọn vạch DL05 vẫn giữ đúng vai trò; không xóa canonical asset đang dùng hoặc sửa immutable dữ kiện Admin. Runtime phase3-v38-mountain-align-no-clip invalidate gallery cùng lượt, owner/plan/README/SETUP cập nhật đúng phạm vi; ảnh thật/server-confirm, ID/revision live và Founder QA vẫn pending theo quyền browser hiện hành. Bổ sung kiểm không preload/render kẹp ở hai mẫu và kéo vật vẫn căn được, giữ regression marker cắt. Kiểm chứng: check:mountain-activities PASS246variants/738boards/13proposals (no-clip trước/sau căn + drag vật + marker cắt); typecheck game/web PASS; check:template-gallery PASS200fixtures/guards/retention mock. Kiểm docs/log-policy và diffcheck trong lượt bàn giao; chưa browser/manual/capture.

**Ẩn setup đã hoàn tất — Founder 11/10:** ảnh Founder cho thấy server xác nhận13/13 nhưng bảng tạo nháp vẫn chiếm UI, DL03 draft `gm_1791651111889_lw0yc_v1`, DL04 published `gm_1791651113048_pvm2u`/revision `4995d71e-0563-4b50-8276-07ec4914a41` (đọc từ ảnh, không live API). Sửa MountainDraftSet tự return null khi đủ chính xác DL03–DL15 có blueprint/revision và không busy/error; pending query không flash khối. Reload kiểm server provenance, không local flag/timer; thiếu/lỗi vẫn hiện progress/resume, xem/sửa ở Kho game chính. GET authoring-set bao gồm deleted có provenance để thao tác xóa chủ động không làm setup sống lại; GET Kho game thường vẫn loại deleted, không restore/write trên mount, không thay auth/immutable/public catalog. UX căn cứ ảnh và skill ui-ux-pro-max query feedback: setup chỉ nổi khi còn việc, danh sách game là điểm thao tác chính; không thêm một bảng/thông báo thành công cố định khác. Owner/README/SETUP cập nhật; không sửa gameplay/gallery/ENV/Git. Founder browser QA pending, không tự mở browser. Kiểm chứng: typecheck Web PASS; mountain-authoring PASS13proposals/11-sourceboss proof, không live; docs PASS411Markdown/19coverage, logpolicy PASS411files/342anchors; gitdiff--check PASS. Rà source mọi mã phải có blueprint/revision, pending/partial/busy/error giữ đúng nhánh; không chạy browser test hoặc suy source PASS thành manual UX.

**DL05 — animation cắt theo ảnh Founder 11/10:** source cũ ở một callback reward hủy dải, tạo hai đoạn đã lệch, dựng kéo đóng/nơ ngay nên nhảy hình và giữ kéo trên kết quả. Dùng skill tweens/animations cùng feedback gate hiện hành, reuse production open/closed (pivot native)/strip/bow, không image generation/pixel sửa. Kéo bắt đầu cùng kích thước/vị trí nút, đi tới vạch và lớn dần, crossfade khép lưỡi rồi mới tách nguyên vị trí/độ dài. Đoạn dư trượt40px và nằm trên bàn; kéo đi lên/fade/ẩn, kẹp đánh dấu ẩn; đoạn đúng di chuyển/crossfade thành nơ sau đó. Timeline200→550→750→1050→1520–1720, final1750, stop2000/hold2200 và gate hold chung; deadline/finalizer idempotent cho reduced/resize/shutdown, sai không cắt. Renderer preview/saved/client/boss chung, immutable dữ kiện/đáp án không đổi. Runtime phase3-v39-mountain-cut-sequence invalidate gallery; actual capture/server-confirm, ID/revision DL05 live và Founder Canvas QA pending; không browser/ENV/Gitmutation/API authoring. Thêm fake-clock source verification theo từng bước, conservative lengths, kéo biến mất/đoạn dư còn lại, reduced ở6thời điểm, sai/shutdown; Kiểm chứng: mountain-activities PASS246variants/738boards/13proposals; clock-driven kiểm đúng thứ tự arrival→closure→split→tool exit→bow, bảo toàn độ dài/vị trí ban đầu, đoạn dư còn lại, reduced6stages/wrong/shutdown. Typecheck game/web PASS; gallery check lần đầu có GALLERY_INDEX_BUSY ở10concurrent mock writes khi chạy cùng các checks, chạy lại riêng PASS200fixtures/guards/retention, không sửa storage ngoài scope hoặc gọiliveR2. Docs PASS411Markdown/19coverage, logpolicy PASS411files/342anchors và diffcheck PASS. Files: mountainActivityGame.ts, content-runtime.ts, check-mountain-renderer.cjs, contract/plan Núi, README/SETUP và mục log này. Actual Canvas/gameplay/gallery QA vẫn pending.

**DL09 — làm rõ điểm đo theo ảnh Founder 11/10:** ảnh cho thấy dây/mốc nhỏ và dễ hiểu là đáy giỏ phải tới số6. Đối chiếu contract/renderer: đáp án đo anchor→hook, basket offset125 đúng nhưng thiếu chỉ dẫn nhìn thấy. Tăng rope repeat12→24 giữ aspect/length; anchor45/hook55, hai endpoint có vòng tương phản và đường dóng cream/brown về thước tại y420/y420+marker×40; số hiện tại highlight, không highlight target. Ruler cross-width120/glyph34x5 bảo đảm cả10 trong lòng kem, tick tách trái. Caption gỗ canonical(400,425)600×220, hai dòng Đo từ vòng trên / đến móc giỏ font56 wrap500 nằm trong vùng riêng, không che dây/giỏ/tời/nút; không auto-hint/voice hoặc đổi immutable prompt/dữ kiện/scoring. Preview/default/saved/client/boss dùng cùng renderer; không generate/sửa pixel. Runtime phase3-v40-mountain-rope-endpoints invalidate gallery; ID/revision DL09 live, actual image/server-confirm và Founder readability/Canvas/mobile QA pending, không browser/ENV/Git. Bổ sung checks marker0/1/3/6/10: guide đúng endpoint, không ở đáy giỏ, ropewidth24/basketoffset125 và digits trong lòng. Kiểm chứng: mountain-activities PASS246variants/738boards/13proposals, gồm marker0/1/3/6/10 và guide không đo đáy giỏ/digits không tràn; typecheck game/web PASS, Game rerun sau typography PASS; gallery guards/mock PASS200fixtures/2targets; docs PASS411Markdown/19coverage, logpolicy PASS411files/342anchors, diffcheck PASS. Chưa xem bản chạy, không suy font/geometry source thành Founder readability acceptance.

**DL10/DL11/DL12 — sửa theo4ảnh Founder11/10:** DL10 đổi kết quả từ cột dọc lơ lửng sang cầu ngang y500 có bệ/ghost; khay3hàng cùng đầu trái, unit chung min90/1400÷total giữ trước/sau. Đoạn cuối450ms vào slot rồi Alpaca walk canonical1200ms qua cầu; owner prefix/sai giữ nguyên, gate2000/2200 không stop sớm walker. Sửa delay walk tính từ lúc reward (không cộng700 hai lần), DL07 giữ timing620ms. DL11 bỏ bàn thiếu diện tích, dùng3khay y390/615/840, number_socket canonicalx360 từng hàng; hàng active đầu chưa điền rõ hơn, nhãn cột phải x760 chạm hoặc drag vào ô theo trên xuống, final reward điền nhãn cuối/ẩn card trước chuyển; compiler/data không đổi. DL12 cầu xuống565/ruler660, khay3ván xleft−850/y370/620/870, scaleunit chung giới hạn cả cặp sai không tràn; input ghép dùng một surface tính đoạn qua tap coordinate, không paddingoverlap ván ngắn. Joint/nútx650y940, Alpaca bệ riêng850/850, avatar/Nene lowerleft; xe trên565 chừa toàn thân khỏi bảng đề. Shared runtime default/saved/client/boss, không Admin mutation hoặc đổi immutable math/history. Canonical socket/tray/ground/walk reuse đúng context; runtime phase3-v41-mountain-sort-label-bridge invalidate gallery. Asset/geometry source không là actual gallery hoặc Founder acceptance; browser/AdminID/API/capture/serverconfirm/mobileQA pending, không tựbrowser/ENV/Git. Bổ sung populated variants CSS700: distinctinputs/bounds, sorted bridge continuity/finalpiece/Alpaca endpoint, labeldrag3slots/finalfill, equalleftedges và tapremove exactsegment. Owner/plan/README/SETUP sửa đúng chỗ, giữ các phần khác. Kiểm chứng PASS: pnpm check:mountain-activities (246 biến thể/738 boards/13 proposals), pnpm typecheck, pnpm check:template-gallery (200 templates/2 changed targets, mock/storage guards; không live capture), pnpm check:docs, pnpm check:docs-log-policy và git diff --check. Founder manual Canvas/mobile và ảnh gallery thật còn pending.

**DL09/DL12/DL13/DL14 — bốn ảnh Founder 11/10:** Sửa font family Baloo2 thiếu dấu nháy (Canvas shorthand có khoảng trắng/chữ số không hợp lệ, source font56 không chứng minh font thực dùng); caption56 và bảng đoán330×180 với nhãn/glyph giữa, tách trước/sau đo. Hai cầu chung geometry giữa sông unit=min80/440÷span, y565/thước660, bệ đối xứng; ba ván cùng đầu trái−850, rows370/620/870 và cùng scale với cầu. Thêm drop DL12 vào đầu tiếp theo, DL13 đo/gắn và submit ván thả đúng vị trí; ngoài vùng trả về không chấm, tap hỗ trợ giữ, DL12 đủ hai vẫn bấm nối. Prompt hướng dẫn kéo công khai cùng runtime. DL14 action mở thước tự aligned và mở lựa chọn luôn, giữ đoán độc lập/immutable scoring, saved work đo cũ cũng không phải tìm click căn. Nguồn MountainActivityBoard/model/task, consumer chung Phase3GamesScene client/preview/boss; không sửa Admin blueprint/placement hoặc lịch sử math, không gọi source PASS là live parity. Canonical stream/plank/ruler/bệ phù hợp được reuse; không generate/crop. Revision phase3-v42-mountain-stream-drag-readable invalid gallery. Tests thêm tất cả biến thể hai cầu: ruler giữa sông, ba ván cùng đầu, đúng/outside drop; đo mở số ngay, guess centre và font quoted. ID/revision Admin hiện hành, ảnh gallery mới/serverconfirm, Canvas/mobile/resize thực tế còn Founder QA pending; không browser/ENV/Git mutation. Kiểm chứng PASS: pnpm check:mountain-activities (246 variants/738 boards/13 proposals), pnpm typecheck, pnpm check:template-gallery (200 templates, mock/storage guards; không live upload), pnpm check:docs và pnpm check:docs-log-policy.

**DL15 — cờ che cửa và màn hoàn thành, Founder11/10:** Từ screenshot đối chiếu ForestBossRunScene showChallenge(false/true) và bossRoundMarker/published preview: cờ đặt46%height, cửa bắt đầu khoảng43%height nên hai hàng che cửa, số10 cũng nằm trên cửa. Thêm helper mountainSummitLayout dùng chung intro/completion: trạm đáy83%/hmin320 hoặc31%, hai hàng cờ trên đỉnh trạm cách18, spacing theo content aspect1387/819 +14, số10 bên trái riêng. Hoàn thành đổi title thành Hoan hô/trạm mở; Yeti clap/deadline/ten rounds/pinned/rewards/avatar và các đảo khác giữ. Runtime phase3-v43-mountain-summit-clear invalidate gallery; không sửa Admin ID/revision/placement/history. Owner/plan/README/SETUP cập nhật targeted. Test source4viewports kiểm title/cờ/trạm/count không chồng, regression coordinator tiếp vòng/preview10nguồn. Không browser/ENV/Git mutation; actual Canvas closed/open/completion, live ID/revision và gallery capture/serverconfirm pending Founder QA. Kiểm: node scripts/check-boss-continuation.cjs và pnpm check:subtraction-boss PASS; pnpm typecheck, pnpm check:template-gallery (200 templates/mock, không live capture), pnpm check:docs, pnpm check:docs-log-policy và git diff --check đều PASS.

**DL15 — căn nút với cửa, Founder11/10:** Nút Giúp bạn ấy dùng summit.stationX (46%width) thay width/2, thẳng tâm cửa; y/hitbox/action và các boss khác giữ nguyên. Runtime phase3-v44-mountain-summit-button-aligned invalidate gallery; owner cập nhật. Không browser/Admin mutation/ENV/Git mutation; Canvas và ảnh mới pending Founder. Game typecheck, check:template-gallery (mock; không live capture), check:docs, check:docs-log-policy và git diff --check PASS.

**Kiểm Phase3 / cập nhật plan sau Founder xác nhận game đã ổn và publish —11/10:** Ghi nhận Founder manual gameplay đã ổn/xuất bản; không yêu cầu review lại cả bộ. Public GET local localhost:3000 catalog Núi source=database xác nhận 15 placements published (14 thường/1boss). region-map200/source database released=false/map=null/levels=[]; availability200: Rừng/Làng/Sông/City true, Núi/LâuĐài false; catalog LâuĐài200/source database0. Không mở browser hoặc đọc ENV. Chỉ kiểm local, không kết luận production.

Source xác định còn G5: AUTHORED_MAP_REGIONS chỉSông/City, REGION_MAP_RUNTIME_RELEASED chưaNúi, mapImplemented chưaNúi, WorldMap mapSnapshot chỉriver/city. Renderer game/preview/boss đã có chung Phase3GamesScene nhưng tuyến overview/path client chưaNúi. Null map bị capability gate nên không suy published head Admin chưa tồn tại; cần đối chiếu authenticated map head/revision khi triển khai. V2 nativeSeamReady=true đủ background readiness theo helper, giữ duyệt bản đồ Founder trước đây, không generate lại. Thứ tự kế tiếp nối map/snapshot/cache/API/access/celebration/reward/gallery và Founder client QA → LâuĐài plan riêng với mini game mới →3.F sáu đảo. Không tự release/publish/deploy hoặc thay placements trong lượt kiểm. Tạo plan review tiếng Việt phase3-after-mountain-review-2026-10-11.md vì không có công cụ Artifact Plan native; update implementation owner/index/README/SETUP, giữ plan cũ và nội dung đã duyệt.

Snapshot revision published tại lần kiểm (không làm catalog fallback):

| Order | ID | Immutable version | Loại |
|---|---|---|---|
| 1 | gm_1791521841452_31j3n | gm_1791521841452_31j3n_b17d5dd9-e930-4409-9fa4-1c40050f15f5 | thường |
| 2 | gm_1791533228069_qr02w | gm_1791533228069_qr02w_e4f6b1c2-4680-4a68-90a9-4294529e05fc | thường |
| 3 | gm_1791651111889_lw0yc | gm_1791651111889_lw0yc_v1 | thường |
| 4 | gm_1791651113048_pvm2u | gm_1791651113048_pvm2u_4995d71e-0563-4b50-8276-070ec4914a41 | thường |
| 5 | gm_1791651114162_hm74w | gm_1791651114162_hm74w_0623a1c3-11e5-4752-8e63-911777d8479a | thường |
| 6 | gm_1791651115450_l6j6a | gm_1791651115450_l6j6a_1946b44f-6142-4a50-8621-1d7763a316b8 | thường |
| 7 | gm_1791651116581_33wkz | gm_1791651116581_33wkz_d7bbb700-1cb8-4a8b-a8e1-6774d7d2d6b4 | thường |
| 8 | gm_1791651118095_in6mh | gm_1791651118095_in6mh_947dc453-c3f5-4c1a-bdad-d9f67510ba90 | thường |
| 9 | gm_1791651119248_3ha6u | gm_1791651119248_3ha6u_c97ba4b0-b78e-47e2-b7b5-4ed915074a01 | thường |
| 10 | gm_1791651120467_hf3ru | gm_1791651120467_hf3ru_de876105-37a5-4720-8797-7e9ffadffc51 | thường |
| 11 | gm_1791651121581_5o59n | gm_1791651121581_5o59n_26f4cc93-8bf3-4fc1-ac96-33157cb28de5 | thường |
| 12 | gm_1791651122723_6yx0n | gm_1791651122723_6yx0n_a5370ba1-930b-4a78-97b8-1b4a7df79a0c | thường |
| 13 | gm_1791651123844_rq6kf | gm_1791651123844_rq6kf_1a7204a4-e01b-41c3-8a8f-1362f37b95af | thường |
| 14 | gm_1791651125106_5b6p8 | gm_1791651125106_5b6p8_06b33229-43a8-4291-b223-c348c3923b8f | thường |
| 15 | gm_1791651126213_vhtbk | gm_1791651126213_vhtbk_b01b2345-fd73-4ad7-a583-4e875f41acfe | boss |

pnpm check:docs (412 paths), pnpm check:docs-log-policy và git diff --check PASS; current map head/ID, actual client journey, gallery mới/serverconfirm và production pending.

**G5 — triển khai tích hợp Núi theo Founder11/10:** Mở capability authored/runtime/mapImplemented cho Núi, vẫn kiểm active/published head/open/ready và không tự promote draft. WorldMap bỏ snapshot/request/availability táchriver/city sang dictionary keyed authored regions; prefetch/cache/revalidate/reveal và pending fade áp dụng cả Núi, background V2/culling/node chung giữ. MAP_PREDECESSORS Núi=City, server/client quyền dùng chung; catalog Núi DB-only/authoritative empty, history persisted có version/provenance, publishedMapLevel SQL nhận Núi để practice/score/retry resolve revision. Celebration canonical Yeti clap apart/together trong modal chung; không thay chosenAvatar/rewards/pool/content/placement hoặc cha mẹ toggle. Runtime v45 invalidate gallery. Source/runtime review-client chung, không đổi blueprint immutable hoặc DB release/map pointer.

API public sau sửa vẫn released=false/available=false, chưa thấy mapRevision; authenticated GET Admin map trả yêu cầu đăng nhập. Không đọc cookie/ENV hoặc tựbrowser. Chưa chứng minh vì thiếu head, inactive hay Admin closed; cần Founder đối chiếu/publish map và mở qua Admin. Không gọi source xong là đảo released. Checklist cụ thể tại plan review: Admin map → game entry bình thường → hồ sơ quaCity/Vượt cấp → Núi path/game2lượt → boss10 → celebration/reward1lần → reload/mobile/pause; LâuĐài còn khóa. Test source thêm snapshot published/missing/closed Núi, ba request vùng đồng thời chờ fade/epoch, server quyền/prerequisite/completion Núi và Yeti modal frames. PASS: pnpm typecheck, check:region-map-snapshot, check:region-map-publication, check:map-management, check:region-map-authoring, check:region-map-art, check:island-easter-egg, check:template-gallery (mock/static), node scripts/check-island-celebration.cjs, node scripts/check-campaign-resume.cjs, check:docs, check:docs-log-policy và git diff --check. Campaign-resume fixture bổ sung forestLevels thực cho path tồn tại để đúng guard không persist khi path rỗng; không đổi guard/runtime để làm test qua. Bộ rộng check:phase2 FAIL tại dòng44: fixture kỳ vọng adminDenied trướcMFA trả403 nhưng source admin-auth112–124 đã bỏ MFA và trảnull; không sửa auth hoặc tuyên bố suite này PASS. Actual gallery/serverconfirm/clientjourney và live map revision pending; gửi Founder ô trạng thái Admin publish/open vì cần phiên Admin hiện hành, không tựbrowser/cookie.

<a id="shape-city-house-label-size-2026-10-08"></a>
<!-- log-meta: {"taskId":"shape-city-house-label-size-2026-10-08","features":["shape_city","gallery"],"ids":["HK02","SC01","city_window"],"eventDate":"2026-10-08","updatedAt":"2026-10-08","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/shape-city-games-contract.md"} -->

## HK02 — Cỡ nhãn nhà theo ảnh tham chiếu — 08/10/2026

Founder yêu cầu chữ ở hình2 bằng kích thước nhãn ở hình1. Đối chiếu ShapeCityBoard.windows với assembly: bỏ override100px, dùng mặc định32px cho cả “Nhà mẫu”/“Nhà làm”, cùng font/stroke/padding và wrap270 của “Mẫu”/“Con ghép”. Giữ vị trí y240, nhà/actor/khay và tương tác; nhãn là thông tin phụ, không chiếm ưu tiên của hình cần so sánh. Runtime chung Phase3GamesScene áp dụng draft/saved preview, client và boss; form Tạo/Sửa/OCR/default/compiler/validator/payload không đổi. Contract/README/SETUP đồng bộ.

HK02 theo lịch sử bộ nháp là gm_1791422746540_zbhtl/v1; chưa xác minh ID/revision đang mở bằng Admin/API, không sửa immutable content/placement hoặc publish. Source nằm trong live visual fingerprint chung nên ảnh gallery cũ bị invalid toàn bộ theo contract; capture WebP mới/server confirm và Founder manual Canvas/mobile/resize/độ dễ đọc pending do chưa có quyền browser lượt này. Không browser/ENV/Git mutation/deploy.

Kiểm chứng: Game typecheck PASS; check:template-gallery PASS200 templates (offline/mock, không live API/DB/R2); check:docs PASS371 paths/anchors; check:docs-log-policy PASS371 Markdown/341 anchors. Các checks không thay nghiệm thu Canvas hoặc ảnh mới server-confirm.

<a id="shape-city-stage-size-2026-10-08"></a>
<!-- log-meta: {"taskId":"shape-city-stage-size-2026-10-08","features":["shape_city","gallery"],"ids":["HK16","CStage","city_stage"],"eventDate":"2026-10-08","updatedAt":"2026-10-08","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/shape-city-games-contract.md"} -->

## HK16 — Tăng kích thước sân khấu — 08/10/2026

Founder gửi ảnh yêu cầu sân khấu to hơn. Áp dụng navigator/Chibi/game-ui-ux/tweens đã đọc trong phiên; đọc contract/sidecar canonical và đối chiếu position city_shelf/fountain/delivery cùng feedback dock. Căn cứ UX: sân khấu là vật mốc chính để bé phân biệt trước/sau; tăng chiều cao320→500 (+56.25%), scale đều không kéo méo. Giữ tâm(0,535), dời ô trước(180,690)→(300,790), ô sau(−150,430)→(−290,390); khay y875 giữ cách chân sân khấu. Dock sau lấy chính tọa độ target+10y thay hardcode cũ, giữ lớp phía sau cánh gà và đường kéo/chạm tương đương.

Phạm vi nguồn/consumers: ShapeCityBoard position/feedback → draft/saved Admin preview, client và boss chung runtime; city_stage canonical reuse → không đổi file art; form Tạo/Sửa/OCR/default/compiler/validator/relation/chấm/replay → giữ payload. Owner/README/SETUP đồng bộ. Ảnh không xác định immutable ID/revision đang mở; chưa xác minh Admin live ở lượt này; không ghi đè immutable revision/publish/placement. Source thay đổi làm fingerprint dependency/visual revision hết hiệu lực theo gallery hiện hành; ảnh WebP mới/server confirm pending vì chưa có quyền browser. Chưa kiểm Canvas/mobile/resize/đúng–sai/reduced motion thực tế. Không browser, runtime debug/log, API/DB, ENV, Git mutation hoặc deploy.

Kiểm chứng: Game typecheck PASS; check:template-gallery PASS200 templates (offline/mock, không live storage/API/DB); check:docs PASS371paths/anchors; check:docs-log-policy PASS371files/340anchors. Không thay Founder manual QA hoặc ảnh gallery server-confirm.


<a id="shape-city-basket-drop-2026-10-08"></a>
<!-- log-meta: {"taskId":"shape-city-basket-drop-2026-10-08","features":["shape_city","gallery"],"ids":["HK13","03Q","life-shapes"],"eventDate":"2026-10-08","updatedAt":"2026-10-08","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/shape-city-games-contract.md"} -->

## HK13 — Đồ vật rơi và nằm trong miệng rổ — 08/10/2026

Founder phản hồi bằng ảnh: animation giống bay ra sau rổ; yêu cầu thấy vật rơi và nằm trong miệng rổ. Đọc source xác định vật depth0 ở dưới rổ depth5, đích dùng alpha0. Căn cứ UX: bé cần thấy nhóm hình vừa đếm được thu vào rổ, không biến mất. Đối chiếu riverGames catcher/caught/basket_front để dùng cùng nguyên tắc lưng → vật → vành trước; không đổi dữ kiện, đáp án hoặc game khác.

Phạm vi nguồn/consumers: CountLifeShapesScene shopVersion1 → preview draft/saved, client pinned và gallery cùng scene; form Tạo/Sửa/OCR/compiler/default → giữ payload; canonical wicker_basket → thêm frame basket_front từ sprite runtime có sẵn (không crop mockup, không generate mới); FeedbackSequence → giữ gate/cancel chung. Quỹ đạo nâng lên trên miệng rồi rơi Bounce, thu nhỏ đều hai chiều, tối đa hai hàng; vật alpha1 depth6 nằm giữa rổ depth5 và vành depth7. Hold650ms sau vật cuối; reduced motion đặt ngay vào cùng lòng rổ, onStop và applyReducedMotion chốt vị trí nếu tắt chuyển động giữa chừng (killAll không bảo đảm phát onStop). Đồ nhiễu giữ nguyên. README/SETUP và owner đồng bộ.

Ảnh Founder không xác định immutable ID/revision đang mở. HK13 trong bộ nháp đã ghi lịch sử là gm_1791422755682_rjbgr/v1; chưa truy cập Admin/API để xác nhận đây là bản đang xem, không sửa dữ kiện/revision/placement hoặc publish. Source/manifest thay đổi invalidate dependency fingerprint + visual revision cho life-shapes/shopVersion1; giữ flow batch/repair/server-confirm hiện hành. Chưa capture WebP mới hoặc xác minh server, Founder manual gameplay/gallery/resize/reduced motion pending do chưa có quyền browser lượt này. Không browser, runtime debug/log, API/DB, ENV, Git mutation hoặc deploy.

Kiểm chứng: Game typecheck PASS; check:template-gallery PASS200 templates (offline/mocked storage, không live R2/API/DB); check:docs PASS371 paths/anchors; check:docs-log-policy PASS371files/339anchors. Sau bổ sung chốt vị trí khi đổi reduced motion đã chạy lại Game typecheck và gallery check PASS. Các checks không thay nghiệm thu Canvas hoặc ảnh gallery thực tế.



<a id="published-island-easter-egg-2026-10-07"></a>
<!-- log-meta: {"taskId":"published-island-easter-egg-2026-10-07","features":["world_map","island_unlock","family_permission"],"ids":["02","08","addition_village","subtraction_river"],"eventDate":"2026-10-07","updatedAt":"2026-10-07","status":"open","decisionStatus":"active","owner":"docs/FULL_SCREEN_FLOW.md"} -->

## Mở đảo đã xuất bản bằng5bấm/60giây, cha mẹ ưu tiên cao hơn —07/10/2026

Founder xác nhận **chỉ đảo đã xuất bản**, không trạm; bổ sung bắt buộc animation mở đảo giống hoàn toàn cách mở thường. Mục tiêu UX: Easter egg cho phép vào đúng đảo khi chưa đủ prerequisite, dùng lại locked landmark và animation canonical, không thêm nút hoặc form riêng đảo. Công tắc cha mẹ hiển thị bật cả khi có grant bằng bấm để tắt trực tiếp; khi tắt xóa grant/counter, chặn click về sau cho tới cha mẹ bật. Progress/reward không đổi, normal progression vẫn có hiệu lực.

Đối chiếu nguồn/consumers trước sửa: WorldMap locked/available landmarks + additionReveal (giữ cùng renderer/gray/lock-pieces/cloud/chime/voice); FamilySettings toggle + Google ownership; GameApi profile/roster/sync; regionPath direct-entry; child-profile/game-store + complete-level/river-access. Chỉ thêm cơ chế gesture chung `islandEasterEgg` trong JSON profile (revision/parentOverride/grants/tap windows), không khôi phục `earlyUnlockedRegions` hoặc toggle riêng Sông. Backend endpoint đếm server time/dedupe tapId, kiểm released/published/owner/origin; serialize tap/parent update cùng profile row lock. Guest đếm local sau kiểm release mới; account chỉ áp dụng server-confirm, timeout8s/scene-child generation guard.

GameApi merge quyền theo revision để stale grant/sync/roster không phục hồi quyền; metadata sync bỏ field quyền, parent POST có intent riêng chặn legacy sync giả công tắc. WorldMap refresh vào/focus/30s online, pending permission apply riêng catalog, khóa lại path bị revoke; không tuyên bố remote revoke tức thì trên thiết bị offline. Addition/River dùng pending reveal theo childId/region, cùng `additionReveal`; chờ overview visible/hết fade-hop, pending giữ qua rời scene. Không mở trạm, không viết completed/reward, không sửa Admin content/revision/placement/release. Source gallery fingerprint theo dependency hiện hành; không capture/live WebP hoặc claim gallery server-confirm.

Files: `packages/shared-types/src/island-easter-egg.ts` mới + index; `apps/game/src/services/api.ts`, `models/regionPath.ts`, `scenes/WorldMapScene.ts`, `scenes/FamilySettingsScene.ts`; Web `lib/game-store.ts`, `lib/river-access.ts`, API child-profile + learning/complete-level + learning/island-unlock mới; `scripts/check-island-easter-egg.cjs` + package script. Owner FULL_SCREEN_FLOW/content-admin-integration/subtraction-river-delivery, README/SETUP và mục log này đồng bộ. Không thêm ENV/schema/migration/asset mới, không browser/ENV read/Git mutation/deploy/live API/DB/Admin writes.

Tiêu chí và evidence: regression actual pure policy/store/client/route + adapter offline kiểm5/60giây và60,001ms expiry, target/child isolation, duplicate, profile row lock, parent-off/stale-response, auth/release/river readiness, custom Admin IDs/direct-entry và trạm2 không bị mở, guest local, canonical reveal và wait hidden/fade. Kiểm chứng: `pnpm check:island-easter-egg` PASS (bao gồm completion API giữ prerequisites/no-award sau revoke và roster stale không có pending); `pnpm check:family-account` PASS; Game/Web typecheck PASS; `pnpm check:template-gallery` PASS200templates (mock/static, không browser/live API/DB/R2); `pnpm check:docs` PASS348paths/anchors và `pnpm check:docs-log-policy` PASS348files/338anchors. Founder manual Canvas/API thật pending:5bấm Làng/Sông trên bé chưa đủ tiến độ, hiệu ứng giống normal đầy đủ, tắt/bật công tắc và khóa lại sau reload, hai bé/mất mạng/resize/mute/reduced; snapshot/publication/immutable revision thực tế không được suy từ test mock. Chưa commit/push/deploy.


<a id="author-island-easter-egg-2026-10-07"></a>
<!-- log-meta: {"taskId":"author-island-easter-egg-2026-10-07","features":["world_map","author_easter_egg"],"ids":["02","shape_city","measurement_mountain","time_castle"],"eventDate":"2026-10-07","updatedAt":"2026-10-07","status":"open","decisionStatus":"active","owner":"docs/FULL_SCREEN_FLOW.md"} -->

## Easter egg tác giả cúi chào tại ba đảo chưa triển khai — 07/10/2026

**Founder phản hồi animation phải loop:** sửa tween pose thành `repeat:-1`, nghỉ650ms giữa các vòng cúi/đứng; loop sống đến close/Escape/shutdown, cleanup hiện có remove tween. Reduced motion giữ pose cúi tĩnh; giọng nói không lặp theo animation. Đồng bộ flow/sidecar/README/SETUP; không đổi asset, gameplay hoặc Admin revision. Game typecheck, `pnpm check:docs` và `pnpm check:docs-log-policy` PASS; Founder manual kiểm loop thực tế pending.

Founder yêu cầu bấm đảo chưa mở ba lần → tác giả landing cúi đầu xin lỗi kiểu Nhật, bong bóng sát đầu với câu “Tôi hết tokens làm tiếp rồi các bạn chịu khó chờ đợi 1 tí nhé.” Căn cứ UX: bé đang thử vào vùng chưa triển khai; giữ phản hồi mây/ổ khóa hai lần đầu, lần ba thêm bất ngờ vui, không tự mở đảo. Đếm riêng từng đảo, lặp mỗi ba lần trong scene; không tính Làng/Sông khóa vì progression. Overlay chặn click xuyên, đóng chủ động nút gỗ safeX/110/hit88 hoặc Escape, chữ36px giữ nguyên cỡ và đo wrap để mở body, reduced motion pose cúi tĩnh.

Phạm vi/đối chiếu: `WorldMapScene` locked handler và About dialog `HomeLandingScene` là nguồn runtime/identity; tác giả chỉ guest NPC, không thay chosenAvatarId. Reuse canonical idle/close; ImageGen tạo độc lập pose cúi và bubble mint (không crop ảnh3/mockup), alpha và bounds đã kiểm file; đăng ký manifest + prompt sidecar. Thêm `ui/authorEasterEgg.ts` quản lý counter/overlay/finite bow/resize/cleanup; sửa WorldMap preload optional/trigger/lifecycle. Landing, quyền mở đảo, Admin blueprint/revision/placement và gameplay preview không thay đổi. Shared manifest tham gia gallery fingerprint hiện hành; không chụp hoặc tuyên bố đã lưu ảnh mới. Đồng bộ owner flow, README và SETUP. Không sửa ENV, không browser/API/DB/Admin/Git mutation.

Tiêu chí hoàn thành source: chỉ ba đảo tương lai/counter tách riêng; không double popup hoặc click xuyên; không chặn map khi asset optional lỗi; đóng/resize/shutdown an toàn; thông điệp đúng và actor canonical. Kiểm chứng: Game typecheck PASS; kiểm alpha thật bow970×1621/content108,64,781,1489 và bubble2172×724/content34,89,2104,557. `pnpm check:docs` PASS348 paths/anchors; `pnpm check:docs-log-policy` PASS348 Markdown files; `pnpm check:template-gallery` PASS200 templates (mock/static, không browser/live API/DB/R2). Dev server hiện có đang listen5174; Founder xem overview tại `http://localhost:5174/?scene=02`. Chờ Founder manual Canvas desktop/mobile: đủ ba lần/từng đảo, cúi/đứng lại, đọc rõ/không tràn, tail sát đầu, resize, muted/reduced motion, close/Escape rồi chơi tiếp. Không coi source/typecheck là nghiệm thu mỹ thuật. Chưa deploy/commit/push.

<a id="shape-city-plan-2026-10-07"></a>
<!-- log-meta: {"taskId":"shape-city-plan-2026-10-07","features":["shape_city","planning","phase3"],"ids":["HK01","HK19"],"eventDate":"2026-10-07","updatedAt":"2026-10-09","status":"closed","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/shape-city-founder-review-2026-10-07.md"} -->

## Kế hoạch Thành Phố Hình Khối để Founder duyệt — 07/10/2026

Founder xác nhận chuyển tiếp sau Sông Phép Trừ, yêu cầu lên plan phần tiếp theo Phase3 rồi đưa duyệt trước khi làm. Tiếp đúng thứ tự hiện hành là Thành Phố Hình Khối; không suy thành quyền code/art/publish/deploy trong lượt này. Sông được Founder coi là hoàn tất để chuyển phần tiếp theo; không suy xác nhận này thành evidence deploy PROD/schema/catalog live.

Đọc navigator/router/phase owner, query feature shape_city (chưa có mục), đối chiếu bảng 18 thường+boss cũ, MASTER_PLAN/FULL_SCREEN_FLOW, game-ui-ux, shared workflow và source profiles G01/G02/G07/L1–L3/manifest canonical. Tạo plan tiếng Việt 19 trạm đề xuất với câu chuyện thành phố đồ chơi/Robot, từng thao tác và animation/asset, storyboard overview/path, boss10 nhiệm vụ publish-compatible, vỗ tay thật, Admin-first/gallery/release/cache và điểm Founder chốt. Giữ ý tưởng cũ; HK12 đề xuất đổi đọc-nối tên sang nghe/chạm, HK06/HK16 làm rõ hai kiểu trước/sau để xin duyệt. Không khẳng định số game Admin hiện tại, SGK đã đối chiếu hoặc asset đã visual QA.

Căn cứ UX: bé nhận một nhiệm vụ trực quan, toàn dữ kiện trên màn, tăng khó bằng phân biệt/quan hệ thay vì slide/vật nhỏ; map nối năm cụm cảnh nhưng reuse màu/component/bounds chung. Admin vẫn manager chọn lớp → map → detail review/publish-close, không wizard tọa độ hoặc công tắc mở riêng đảo. Inventory toàn đảo trước, generation/code/Founder review tuần tự từng màn. Robot action/vỗ tay và kết quả được đưa vào scope ngay từ đầu để tránh thiếu ở cuối.

Chỉ sửa plan mới, route phase README/implementation-plan/docs index và mục log này. Không code, asset generation, ENV/Git mutation, browser/debug/API/DB/Admin writes. Không có công cụ Antigravity native; mở tài liệu review trong editor Codex, không giả lập RequestFeedback/UserFacing. Founder duyệt plan, sau đó thực hiện scope đã chốt; manual/runtime/gallery/release evidence thuộc lượt triển khai sau. `pnpm check:docs` và `pnpm check:docs-log-policy` PASS (345 Markdown paths/files); đây là kiểm tài liệu, không kiểm gameplay hoặc dữ liệu live.

**Founder yêu cầu kiểm lại kiến thức và bổ sung game mới:** tra web nguồn tài liệu tập huấn Toán1 KNTT (API iSeeBooks, bảng chương trình hình phẳng/khối) và mục lục SGK Toán2 trên thư viện số NXBGDVN: lớp1 có4 hình phẳng,2 khối cube/cuboid và vị trí gồm ở giữa; trụ/cầu ở Toán2 Bài46, nón không thuộc danh sách khối lớp1 đã tra. Source L1 hỗ trợ cube/cuboid/cylinder/cone; không có sphere trong domain/form/manifest được rà. Không suy thành đã xác minh trang/ấn bản hoặc trạng thái SGK verified Admin. Search có nội dung nguồn; một số lần mở full PDF/trang bị giới hạn kích thước/403/502, không coi toàn tài liệu đã được đọc hoặc bản in 2026 đã audit. Nguồn và giới hạn ghi trong plan.

Rà trực tiếp game-builder/phase3-fields/phase3-games/Phase3GamesScene và 03F/03O/03P/03Q: G07 là chuỗi ô rồi đếm, chưa ghép silhouette; L1 match dùng sprite khối, chưa đồ đời sống; L2 cố định táo/hộp6 hướng thiếu ở giữa; L3 có mobile chuyển hàng; 03P chỉ5 nông sản, 03Q không có object marks hiện hành. Bổ sung audit source và mapping từng HK01–HK19, không khẳng định instance live đã publish. Đề xuất5 game mới có luật/state/scoring/Admin/replay/asset/boss riêng: SC01 Robot soi lỗi→HK02, SC02 Xưởng ghép tranh→HK04, SC03 Đơn hàng cần trục→HK09, SC04 Robot giao hàng theo mốc→HK15, SC05 Kiến trúc sư nhí→HK17. Các màn còn lại ghi rõ reuse hay nâng cấp mode/schema; giữ toàn bộ map/release/animation/asset/gate/acceptance ngoài phạm vi góp ý. HK15 có ở giữa; SC05 bỏ đổi hàng và hiện trọn mô hình/khay. Plan vẫn chờ duyệt, chưa code/generate/publish/ghi Admin; không browser/ENV/Git/debug/runtime test. `pnpm check:docs` và `pnpm check:docs-log-policy` PASS bản cập nhật (345 Markdown paths/files); kiểm tài liệu không thay manual QA/runtime hoặc xác minh catalog live.

**Founder duyệt “ok làm đi”:** bắt đầu triển khai theo gate map → nghiệm thu → HK01 → từng màn. Tạo nền độc lập AI `shape_city_path_tile_v1` (1774×887), đăng ký family/shared sidecar, không crop mockup. Map detail Lớp1/shape_city mở review Canvas cùng node/font/path palette và helper bounds/culling; tuyến cong nhịp cao độ riêng, chỉ3panel giữ tỉ lệ. Admin có hai mode: bố cục19vị trí minh họa theo plan (fixture chỉ Admin, ID design-hk/version design-only, không persist/catalog/publish); trạm thật đọc endpoint Admin, empty/lỗi không fallback. Không khẳng định số game live, không mở release/active/parent capability hoặc tạo revision/placement.

Nền V1 candidate nativeSeamReady=false, preview mirror tạm; chưa xác minh seam nguyên hướng. Không coi có review là hoàn tất map client/gameplay hoặc đủ phát hành. Chưa tạo HK01–HK19/SC01–SC05 trong Admin, chưa thay đổi form/compiler/default gameplay, chưa kiểm gallery/Canvas ảnh thật hoặc dữ liệu PROD. Sửa source preview/shared registry làm fingerprint hiện hành invalidation theo cơ chế dependency; actual WebP/server-confirm và Founder manual desktop/mobile còn pending. Không browser/debug/API/DB/ENV/Git mutation; chưa deploy. Rule của create-game-assets: “Fix and accept the current screen before advancing.” Founder xem map hiện tại rồi tiếp HK01, không tự đi hết các màn trước nghiệm thu. README/SETUP/phase owner và contract mới đồng bộ entry/data/render/release gates; Kiểm chứng static: typecheck Game và Web PASS; `pnpm check:docs` PASS347 Markdown paths/anchors; `pnpm check:docs-log-policy` PASS347 files/336anchors. Không chạy test chẩn đoán/gallery/runtime hoặc truy cập browser/API/DB theo AGENTS§8/§27. Source review không thay Founder nghiệm thu Canvas, native seam hoặc server-confirm gallery.

**Founder08/10 yêu cầu tiếp plan:** triển khai HK01 theo chỉ đạo tiếp tục, không suy đây là Founder nghiệm thu mỹ thuật/seam map. Phạm vi đối chiếu: 03F/PuzzleGateRound/compiler/practice-space→giữ luật/chấm/history; form Tạo–Sửa/OCR/default→đăng ký city-gate và roundtrip, mặc định tròn–tam giác; preview/client/pinned→cùngscene, city preview mở cổng trước completion không ghi thưởng; map detail→link soạn đúng vùng, không release; asset/gallery→reuse bốn shape/socket + leaf + avatar/UI/FX, tạo khung cổng độc lập và thêm manifest/sidecar; README/SETUP/owner→entry/gate hiện hành. Chưa xác minh ID/revision/placement/catalog live, không suy19fixture là dữ liệu Admin.

Source HK01 có hai miếng hiện trọn trong khay, touch drag hoặc tap→slot, bóng sprite nhẹ, snap/sparkle/Nene và gate open hữu hạn qua FeedbackSequence, reduced motion/keyboard/resize/shutdown giữ chung. New template có presentation/version validator, compiler derive answers, extract từ targetSlots và preserve metadata, default helper dùng chung form/gallery, OCR nhận intent cổng rõ hình và không tự verified. Pool bốn hình lớp1 với hai slot cho exact replay6cặp; campaign mặc định tròn–tam giác. Cánh gỗ canonical phù hợp cổng timber front-view; khung kem/mái đất nung mới AI1536×1024alpha, không crop mockup. Nền plaza city reuse không lặp ở gameplay, không tự chứng minh seam map. Authoring vùng inactive được chọn soạn draft bằng flow chung; backend release/proof/auth không đổi, không tạo toggle riêng đảo.

Files chính: PuzzleGateScene.ts; shared content-runtime.ts; game-builder/game-template-presentation/legacy-teacher-fields; games/new và shape-city-map-review; asset manifest/frame/sidecar; teacher-form check chỉ bổ sung renderer03Falias đúng routing; contractHK01/plan/phaseREADME/README/SETUP. Chưa browser/debug/API/DB/ENV/Git mutation hoặc deploy; chưa tạo immutable draft/placement Admin, chưa capture gallery/server confirm, chưa mở HK02. Kiểm chứng offline và gate lưu Admin ghi tiếp bên dưới.

**Kiểm offline08/10:** Game/Web typecheck PASS; gallery regression PASS (mock auth/storage/network, không live R2/DB/API); teacher-forms PASS60mẫu, thêm HK01 default/extract/preserve/OCR, guard context/version/hai slot, real PuzzleGateRound sai không fill, duplicate không chấm lại và sáu cặp exact replay hoàn tất. Loader test bổ sung fileName để phân biệt .ts generic với .tsx, không đổi runtime do lỗi fixture. Docs PASS350paths/anchors và log-policy PASS350files/338anchors. Đây là regression feature offline, không tái hiện/debug lỗi runtime. Đã hỏi quyền tab Admin riêng để lưu draft theo§8, chờ phản hồi; chưa tạo ID/revision, chưa manual Canvas/capture hoặc publish.

Asset frame inspection offline: PNG1536×1024 có alpha, alphaMin0/max254, điểm trong lòng cổng alpha0; không sửa pixel bằng script. Port inventory thấy listeners3000/5174, không mở tab hoặc HTTP probe. Founder entry `/games/new?template=city-gate&region=shape_city`; saved draft/provenance, gallery WebP/server-confirm, gameplay/mobile/mute/reduced và native seam map vẫn pending. Không dùng card mockup hay ảnh asset thay screenshot gameplay.

**Founder08/10 yêu cầu hoàn thành toàn bộ game vào bản nháp rồi review cùng lượt:** chỉ đạo này thay gate dừng từng màn trong phạm vi HK01–HK19, không cấp quyền publish/release/deploy. Đã triển khai năm luật mới SC01–SC05, tám profile bối cảnh thành phố, HK18 cổng một hình thiếu và nâng cấp ba bộ đếm/ghép hình theo plan. Form/default/compiler/OCR review, saved/draft preview và client cùng runtime; proposal bộ nháp chỉ nằm phía Admin. Schema giới hạn bốn hình phẳng, cube/cuboid; không thêm trụ/nón/cầu vào kiến thức lớp1. Có drag/chạm tương đương, giữ mảnh vật lý không nhân bản, support order, một kiện được chọn, sai giữ phần đúng, snap/feedback có deadline và reduced motion. Replay exact bỏ layout/authoring khỏi identity; 53 biến thể ngữ nghĩa. Boss review chọn mười nguồn khác nhau từ 16 nhiệm vụ atomic tương thích; draft pool có Admin auth/memory riêng, không đưa draft vào public catalog và không bỏ proof nguồn publish.

**Admin thực tế:** dùng trang Admin local3001 đã đăng nhập, nút lưu bộ nháp qua API chuẩn tạo đủ19 immutable v1 cùng placements (18 thường + Robot). Sau reload UI xác nhận19/19. Không chơi Canvas tự động, không bấm xác nhận phiên bản/xuất bản, không đổi release/quyền mở đảo hoặc verified SGK. localhost3000 thuộc dự án khác nên không dùng. ID/revision đã lưu:

| Màn | Blueprint | Revision |
|---|---|---|
| HK01 | `gm_1791422745662_ys8um` | `gm_1791422745662_ys8um_v1` |
| HK02 | `gm_1791422746540_zbhtl` | `gm_1791422746540_zbhtl_v1` |
| HK03 | `gm_1791422747359_pp7iy` | `gm_1791422747359_pp7iy_v1` |
| HK04 | `gm_1791422748188_84i1n` | `gm_1791422748188_84i1n_v1` |
| HK05 | `gm_1791422749104_nbfx9` | `gm_1791422749104_nbfx9_v1` |
| HK06 | `gm_1791422749987_td77s` | `gm_1791422749987_td77s_v1` |
| HK07 | `gm_1791422750789_o4fld` | `gm_1791422750789_o4fld_v1` |
| HK08 | `gm_1791422751611_lc8yy` | `gm_1791422751611_lc8yy_v1` |
| HK09 | `gm_1791422752409_6yeht` | `gm_1791422752409_6yeht_v1` |
| HK10 | `gm_1791422753209_iyw0m` | `gm_1791422753209_iyw0m_v1` |
| HK11 | `gm_1791422754002_ys0hj` | `gm_1791422754002_ys0hj_v1` |
| HK12 | `gm_1791422754847_ltrcy` | `gm_1791422754847_ltrcy_v1` |
| HK13 | `gm_1791422755682_rjbgr` | `gm_1791422755682_rjbgr_v1` |
| HK14 | `gm_1791422756472_mzwmy` | `gm_1791422756472_mzwmy_v1` |
| HK15 | `gm_1791422757264_wvd3g` | `gm_1791422757264_wvd3g_v1` |
| HK16 | `gm_1791422758050_0hyfi` | `gm_1791422758050_0hyfi_v1` |
| HK17 | `gm_1791422758883_bw0dd` | `gm_1791422758883_bw0dd_v1` |
| HK18 | `gm_1791422759665_h7gh4` | `gm_1791422759665_h7gh4_v1` |
| HK19 | `gm_1791422760499_h3cjx` | `gm_1791422760499_h3cjx_v1` |

**Sửa lỗi liên kết bộ nháp khi tải lại:** ban đầu ba validator categories/composite/life-shapes loại metadata authoring khỏi payload, nên UI chỉ nhận16 dù19 bản đã lưu. Nguyên nhân là dùng nhãn trong payload toán học làm provenance. Đã tách bảng `game_authoring_set_entries` additive, GET chỉ đọc, POST explicit transaction provision/bind; unique/FK/idempotence và exact legacy payload comparison giữ nguyên cả19ID/v1, không tạo trùng/ghi đè hoặc phục hồi hidden/deleted. Source route/schema/helper/component, contract/README/SETUP đồng bộ.

**Art và verification:** đăng ký17 prop thành phố canonical cùng sidecars từ AI độc lập, reuse UI/avatar/Robot/shape/solid/FX đã có; không crop mockup. Một số prop còn viền wash/halo cần Founder review mỹ thuật; chưa chứng nhận alpha sạch hay mỹ thuật đạt. Nền map V1 native seam và Robot action/vỗ tay hoàn chỉnh vẫn là gate phát hành riêng, không suy việc lưu draft thành hoàn tất đảo. Game/Web typecheck PASS; teacher-forms PASS74 mẫu; shape-city domain PASS19 proposal/16 boss sources/53 variants; exact practice focused fixture PASS542 tasks và solver/API parity; PostgreSQL PGlite provenance PASS additive/idempotence/FK/no-reassignment. Game build PASS (cảnh báo chunk lớn hiện hữu); sau sửa nhỏ carrier Robot typecheck lại PASS. Gallery regression PASS200 fixture templates (mock storage/network), không phải ảnh live. Runtime revision phase3-v26-shape-city-drafts invalidate fingerprint. Gallery live qua nút Thử lại ảnh: server/UI xác nhận SC01 và SC02 ảnh đúng phiên bản (kho61/74 xem được,2fresh,59cũ,13thiếu). SC03 lần đầu báo THUMBNAIL_RESOURCE_FAILED, thử lại báo GALLERY_REQUEST_TIMEOUT quá12giây. Chưa chẩn đoán nguyên nhân runtime/network hoặc tự đọc logs/ENV; ảnh các mẫu còn lại và SC03 pending, không claim gallery hoàn tất. Docs/log-policy PASS368Markdown paths/files sau cập nhật; check:shape-city và check:shape-city-authoring PASS. Founder manual Canvas desktop/mobile, đúng–sai/replay/resize/audio/reduced motion, boss10game, gallery/art và SGK còn pending. Proof19draft sau reload: `/tmp/math-shape-city-19-admin-drafts.jpg`, không là gameplay screenshot. Không đọc ENV/secret, không Git mutation/PROD deploy.

**Founder08/10 sửa mỹ thuật cửa cổng:** ảnh manual cho thấy cánh gỗ Rừng có vòm cao/tỉ lệ và vật liệu không đồng bộ khung kem–đất nung. Nguyên nhân lựa chọn reuse chỉ dựa vai trò cửa/front view, chưa kiểm silhouette lòng vòm và palette cả bộ; quyết định này không đạt yêu cầu context/fit§18. Tạo mới AI bộ hai cánh mint–kem/đất nung trên một canvas1536×1024, không crop mockup; split runtime frame x768, uniform scale/registration và mask lòng vòm, frame đứng yên khi hai cánh mở. Thay cho city_gate/city_missing ở cùng PuzzleGateScene preview/client/boss; giữ leaf Rừng cho các consumer cũ. Blueprint/đáp án/campaign/ID/v1 HK01 gm_1791422745662_ys8um_v1 và HK18 gm_1791422759665_h7gh4_v1 không đổi; đây là đổi renderer/art, không tự tạo revision toán học. Không truy cập Admin trong lượt này, không claim parity payload live hiện tại hoặc placement mới. Registry/sidecar/contract/README/SETUP đồng bộ; runtime phase3-v27-city-gate-matched-doors invalidate gallery city-gate/city-missing và consumer puzzle_gate. Generated alpha còn wash ngoài silhouette nên mask che ở runtime; không tuyên bố alpha sạch hay fit đã nghiệm thu. Không browser/ENV/Git mutation/debug/runtime probe. Founder manual đóng–mở/kéo–snap/replay/resize và cập nhật ảnh gameplay gallery/server-confirm pending vì lượt hiện tại chưa cấp browser. Kiểm static: Game typecheck PASS; gallery regression PASS200fixture (không live storage); docs/log-policy PASS369paths/files. PNG mới xác nhận1536×1024 bằng metadata ảnh; không sửa pixel bằng script.

**Founder08/10 review bốn ảnh thành phố:** sửa theo screenshot HK02/03/04/13 và rà board thành phố cùng kiểu. Dùng game-ui-ux/tweens và shared workflow: giữ thao tác/chấm/blueprint, đổi thứ bậc tham chiếu, actor và phản hồi nhận đồ. Phạm vi: ShapeCityBoard→preview/client/câu boss: thay toàn actor Robot thường (kể cả carrier) bằng white_rabbit_npc, giữ Robot ở boss marker/run; SC01 nhà430px/nhãn Nhà mẫu–Nhà làm, chim courier_bird frame awake trong cửa; SC02/SC05 thêm Mẫu–Con ghép, CMatch Mẫu, SC03 Đơn mẫu. Nene bạn đồng hành ở góc giữ nguyên, không dùng Nene làm chủ nhà. CPost nguyên nhân ảnh đôi là art() nhận cả sprite sheet quest_mailbox; sửa framedArt open/closed, một hòm/loại, hình phía trên, nhận kiện→đóng/hold/mở lại (cuối giữ đóng), khóa hữu hạn/deadline850ms/reduced/destroy guard; SC04 hòm mốc cũng chọn closed frame. CountLifeShapesScene/shopVersion1→preview/client: rổ có từ đầu bên phải, bảng lệch trái, nhóm đúng bay ra khỏi bảng vào rổ rồi ẩn, reduced chốt ngay; đáp án/dữ kiện giữ nguyên.

Reuse canonical Thỏ/chim/frame mailbox/rổ, không generation hoặc crop. Registry consumer/contract/README/SETUP đồng bộ; runtime phase3-v28-city-npc-layout-mail invalidate ảnh của13city profiles và life-shapes/shopVersion1, các consumer chung gallery cần refresh. Các ID đã lưu tham chiếu ở bảng trên; không truy cập Admin/database trong lượt này, không tạo revision/placement/publish và không khẳng định payload live đã đối chiếu. Tên nội dung Admin cũ có chữ Robot chưa tự ghi đè; actor runtime đã thay, tên trong revision Admin cần Founder chỉnh/duyệt khi review. Founder manual đóng–mở hòm/nhãn/house size/rổ/replay/mobile/resize và ảnh gallery gameplay/server-confirm pending (không có quyền browser lượt này). Không debug/runtime probe/ENV/Git mutation. Kiểm static: Game typecheck PASS; check:template-gallery PASS200fixture (mock storage/network, không ảnh live); docs/log-policy PASS369paths/files. Source audit không còn boss_geometry_robot/nene_wave trong ShapeCityBoard; các lần dùng quest_mailbox tại board đều chọn frame cụ thể.

**Founder08/10 tăng chữ và tách Thỏ tại HK02:** căn cứ screenshot, hai nhãn Nhà mẫu/Nhà làm quá nhỏ, Thỏ gần chân nhà. Sửa riêng city_window trong ShapeCityBoard: nhãn32→64px, wrap320/padding10×6, giữ tâm y235; helper(500,740)→(500,795), đưa lên trên lớp nhà, giữ khoảng hở chân nhà và tách ngang khay hình. Các label/actor của mode khác giữ nguyên. Preview Admin/client/câu boss dùng cùng board; SC01/HK02 tham chiếu gm_1791422746540_zbhtl_v1, không đổi blueprint/đáp án/immutable revision/placement. Không truy cập Admin/API để khẳng định parity payload live; không tự publish. Runtime phase3-v29-city-window-readable-labels và fingerprint source invalidate gallery; ảnh gameplay mới/server confirm và Founder manual đọc chữ/Thỏ/resize/mobile pending vì không có quyền browser. Contract/README/SETUP đồng bộ; không ENV/Git mutation/debug. Kiểm static: Game typecheck PASS; check:template-gallery PASS200fixture (mock, không live API/DB/R2); check:docs và check:docs-log-policy PASS369paths/files. Không coi checks là đã nghiệm thu hình ảnh thực tế.

**Founder08/10 xe thư chạy dưới đường:** screenshot HK03 cho thấy xe90px chạy y330 đè nhãn/hòm thư. Sửa CPost tại ShapeCityBoard chung preview/client/boss: xe170px tại y790, chạy x−500→250 trong1400ms sau khi giao đủ; sáu nhịp phase3_wheel_dust tại bánh sau, cùng engine playBusDeparture đã dùng xe buýt. Đối chiếu departBus/SceneSound/FeedbackSequence, scene sở hữu engine nên pause/resume/sleep/wake/reduced/shutdown giữ lifecycle; xe destroy/onComplete/onStop dừng tiếng. Reduced motion giữ xe ở đích, bỏ chuyển động/khói/engine. Không đổi dữ kiện/chấm/khay/hòm/Thỏ hoặc các mode khác; reuse canonical asset, không generation. HK03 tham chiếu gm_1791422747359_pp7iy_v1, không sửa immutable blueprint/revision/placement; không truy cập Admin/API hoặc claim parity live. Runtime phase3-v30-city-post-road-departure invalidate gallery qua fingerprint; chụp ảnh gameplay/server-confirm và Founder manual vị trí/khói/tiếng/mute/pause/resize/mobile pending vì chưa có quyền browser. Contract/README/SETUP đồng bộ; không ENV/Git mutation/debug. Kiểm static: Game typecheck PASS; check:template-gallery PASS200fixture (mock, không live API/DB/R2); docs/log-policy PASS369paths/files. Founder manual Canvas/audio và gallery live vẫn pending.

**Founder08/10 nhãn vẫn nhỏ, yêu cầu lớn hơn bảng đề:** screenshot mới vẫn cho thấy Nhà mẫu/Nhà làm nhỏ. Source helper khai báo font family Baloo 2 không quote thành phần có chữ số; sửa thành `"Baloo 2", Nunito, sans-serif` để chuỗi font Canvas hợp lệ, không chỉ tăng con số px. Không tự tái hiện hoặc khẳng định trạng thái Canvas live. Đặt hai nhãn100px tại y240/wrap500/padding10×6 (bảng đề source24/22px), tương ứng mục tiêu khoảng10lần chữ nhỏ trong ảnh; nhà xuống tâm y530/đáy745, Thỏ xuống835 để giữ khoảng hở. Không nhân literal64×10=640px vì vượt vùng mỗi nhà và che nhiệm vụ. Helper font sửa áp dụng cả label khác cùng board (giữ size32), preview/client/boss cùng runtime; dữ kiện/đáp án/immutable revision/placement không đổi. HK02 tham chiếu gm_1791422746540_zbhtl_v1; không Admin/API live hoặc publish. Runtime phase3-v31-city-label-font-fix invalidate gallery; actual screenshot/server confirm và Founder QA đọc chữ/không đè bảng–mái nhà/resize/mobile pending theo quyền browser. Contract/README/SETUP đồng bộ; không ENV/Git mutation/debug. Kiểm static: Game typecheck PASS; check:template-gallery PASS200fixture (mock, không live); docs/log-policy PASS369paths/files. Chưa kiểm Canvas thực tế hoặc chụp lại ảnh gallery.

**Founder08/10 CMatch/HK14 dời đồ vật đúng khỏi mẫu:** ảnh Founder cho thấy hộp khăn giấy sau animation chồng khối hộp chữ nhật. Đổi điểm dừng từ (180,390) sang (360,570), giữ bay lên550ms/Back.easeOut và kích thước, chấm/replay/blueprint, reduced motion giữ lựa chọn như cũ. Căn cứ UX: mẫu đứng riêng phía trên; kết quả đúng nằm dưới lệch phải, cách hình mẫu cả khi tween nảy. ShapeCityBoard dùng chung preview Admin/client/boss; HK14 đã lưu `gm_1791422756472_mzwmy` / `gm_1791422756472_mzwmy_v1`, không ghi Admin hoặc thay immutable revision. Source renderer đổi làm invalidation fingerprint gallery theo dependency hiện hành; CMatch/consumer boss cần ảnh mới, Founder manual Canvas và capture/server-confirm pending vì lượt này chưa có quyền browser. Contract/README/SETUP đồng bộ; không ENV/Git mutation hoặc runtime debug. Kiểm chứng: Game typecheck PASS; check:template-gallery PASS200templates/2changed targets (offline mock, không live API/DB/R2/ảnh); docs/log-policy PASS369paths/files. Chưa kiểm Canvas thực tế hoặc chụp ảnh gallery mới. Founder phản hồi ảnh tiếp theo: điểm y570 còn chạm nơ hộp quà. Nâng thêm70px Canvas lên (360,500), giữ x360 và animation; khoảng trống phía dưới tăng, mẫu vẫn tách bên trái. Kiểm lại Game typecheck PASS; gallery PASS200templates/2changed targets (offline mock); docs/log-policy PASS371paths/files. Canvas/ảnh gallery server-confirm tiếp tục pending.


**Founder08/10 HK09 sửa móc và thêm chuông giao hàng:** từ screenshot Chở gạch xây phố, móc/cargo đang tween độc lập và không có dây. Phạm vi SC03→ShapeCityBoard dùng chung draft/saved preview/client/boss; giữ form/default/compiler/đơn/chấm/campaign/blueprint, chỉ sửa runtime/art/audio. Dây dùng frame cable từ asset móc thật (không crop mockup, không dùng math_rope_segment vì thực tế là que gỗ), nối chốt đầu cần tới móc mỗi frame; hàng là child của móc, chuỗi hạ/nhấc/di chuyển/thả/thu, pallet cập nhật tại drop và deadline2100ms chốt đúng một lần. Feedback đúng nối móc trước khi nâng pallet, bỏ tween scale pallet gây lệch neo. Chuông AI độc lập nền alpha `city_delivery_bell`/sidecar/manifest, content frame loại padding alpha thấp; thay thumb riêng SC03, rung hai phía/squash hữu hạn trước submit/deadline650ms, khóa bấm lặp. Sound brass PCM0.75s tại audio service qua SceneSound, pause/resume/sleep/wake/mute/effects/shutdown; reduced bỏ rung/di chuyển nhưng giữ tiếng nếu bật. Căn cứ UX: chuông đúng lời hướng dẫn, giữ nguyên vị trí giao hàng và tách khỏi kho/Thỏ, dây không bay rời; mỹ thuật/độ dễ bấm cần Founder kiểm Canvas.

HK09 tham chiếu ID đã lưu `gm_1791422752409_6yeht` / `gm_1791422752409_6yeht_v1`; không truy cập Admin/API/DB trong lượt này hoặc xác nhận payload live/publish mới. Source form/compiler/default giữ nguyên; runtime `phase3-v32-city-crane-bell` và manifest/source fingerprint invalidate SC03/consumer boss, không tự chụp ảnh hoặc đổi ảnh lưu. README/SETUP/contract đồng bộ; không ENV/Git mutation/browser/runtime debug. Kiểm chứng: Game typecheck PASS; check:template-gallery PASS200templates/2changed targets (offline mock, không browser/live API/DB/R2); check:docs và check:docs-log-policy PASS370Markdown paths/files. Không chạy test chẩn đoán hoặc tự tái hiện runtime. Founder manual Canvas desktop/mobile: dây–móc–khối liên tục, drop/lift, đủ/sai đơn, bấm lặp, remove khối, pause/resize/mute/effects/reduced/thoát; ảnh gallery gameplay mới/server-confirm và parity live còn pending theo quyền browser hiện hành.

**Founder08/10 sửa tàu HK06:** screenshot cho thấy city_train là đoàn tàu gộp, city_wagon là xe hàng khác tỉ lệ, socket front nằm trước đầu máy; prompt nói cờ nhưng ảnh là sao. Áp dụng navigator/game-ui-ux/art/asset generation/ImageGen và đối chiếu position/feedback/compiler/default/replay. Generate độc lập canonical city_train_modular từ style production city_train (không crop mockup), hai frame engine/coach2087×754 alpha. Toa kéo và toa mốc dùng cùng frame260px; engine x450, toa sao−140, front140, behind−420/y535, toa khayy875. Cả hai vị trí sau engine; đúng ẩn sockets và snap/cùng chạy, sai trả khay. CTrain giữ front/behind/form/default/semantic replay/chấm; compiler prompt đổi toa hàng→toa tàu, cờ→ngôi sao. Preview/client/boss dùng cùng renderer; không thay profile khác. Registry/sidecar/contract/README/SETUP đồng bộ; runtime phase3-v33-city-modular-train invalidate gallery.

HK06 đã lưu tham chiếu gm_1791422749987_td77s_v1; lượt này không có quyền browser, không truy cập Admin/API/database, không ghi đè immutable revision hoặc claim saved payload live đồng bộ. Lưu revision mới cho prompt/đối chiếu form Tạo–Sửa/OCR/saved preview/publish/placement và ảnh gallery gameplay/server confirm pending thao tác Admin được phép. Founder manual cả front/behind, cỡ toa/coupler/baseline/alpha, drag/tap/replay/resize/mobile/boss pending. Kiểm file ảnh bằng view_image; candidate còn viền halo nhỏ nên chưa coi art/alpha đã nghiệm thu. Không ENV/Git mutation/debug/runtime probe. Kiểm static: Game typecheck PASS; teacher-forms PASS74mẫu; template-gallery PASS200fixture (mock, không live); docs/log-policy PASS371paths/files. Không thay Founder Canvas/alpha/thiết bị hoặc Admin revision/gallery live QA.


**Founder08/10 HK09 căn khối giữa mặt gỗ và sửa chuông chưa báo thắng:** theo hai screenshot mới, dời tâm khối pallet từ y−15 sang y45 trùng tâm mặt gỗ; điểm thả và móc nâng cùng dùng CRANE_PALLET_LOAD_Y, giữ chấm vector/đề/campaign và chuông. Đọc source thấy redraw hủy các container khối cũ nhưng vẫn giữ chúng trong options; LessonScene.answer gọi disableInteractive trên chúng, trong Phaser API này truy cập scene.sys khi scene đã bị destroy/unset, có thể ngắt sau session.answer trước feedback/finish. Sửa ShapeCityBoard gỡ interactive khi destroy, registration city tại Phase3GamesScene gỡ options khi destroy, LessonScene lọc option còn active/scene trước disable. Áp dụng cùng preview nháp/saved/client/boss, không tự tái hiện hoặc khẳng định đã kiểm runtime. ID/revision HK09 giữ gm_1791422752409_6yeht/gm_1791422752409_6yeht_v1; không Admin/API/DB/ENV/Git/browser. Source fingerprint invalidation gallery SC03/consumer chung; actual ảnh/server-confirm và Founder manual đúng/sai sau thêm/bỏ khối, resize, reduced/pause và báo thắng pending. README/SETUP/contract đồng bộ. Kiểm chứng: Game typecheck PASS; check:template-gallery PASS200templates/2changed targets (offline mock, không live API/DB/R2); docs/log-policy PASS371Markdown paths/files. Không chạy chẩn đoán/tái hiện runtime; Founder QA báo thắng và ảnh gallery mới còn pending.


**Founder08/10 HK15 bỏ Thỏ khỏi gói hàng:** theo screenshot và yêu cầu chỉ drag gói hàng, sửa riêng city_delivery/SC04 trong ShapeCityBoard: không dựng helper ban đầu và bỏ child carrier Thỏ trên kiện; gói hàng vẫn kéo/chạm tới bệ, feedback đúng chỉ di chuyển kiện. Giữ avatar chọn của bé/Nene, hòm thư/ghế/ba ô, dữ kiện/đáp án/replay/campaign/form/compiler; các màn khác giữ actor cũ. Chung draft/saved preview/client/boss; HK15 tham chiếu gm_1791422757264_wvd3g/gm_1791422757264_wvd3g_v1 theo bảng đã lưu, không Admin/API/DB/publish. Sửa shapeCityGames.ts, contract, README/SETUP và log; fingerprint source invalidate gallery SC04/consumer chung, không tự capture. Founder manual Canvas/kéo đúng–sai/resize và ảnh gallery/server-confirm pending; không browser/debug/ENV/Git mutation. Kiểm chứng: Game typecheck PASS; check:template-gallery PASS200templates/2changed targets (offline mock, không browser/live API/DB/R2); docs/log-policy PASS371Markdown paths/files.


**Founder08/10 boss Robot bỏ Thỏ và đổi khúc gỗ thành đèn:** Founder yêu cầu bỏ Thỏ trong các câu boss, sau đó phản hồi intro vẫn10khúc gỗ. Lượt đề xuất đèn trước chỉ là ý tưởng, chưa implementation; lượt này sửa source thực tế. Căn cứ source: bossPresentation kế thừa progressItem forest_log/name khúc gỗ từ policy Rừng. Resolver nhận actor boss_geometry_robot và dùng canonical nene_newton_bulb/on–off (reuse bóng điện phù hợp bối cảnh Robot, không generate/crop), preload cả hai frame ở intro và LessonScene marker. Intro đổi hướng dẫn,10đèn tắt, bỏ số10 đứng riêng; marker bật completed đèn, counter số đã sáng. Sau câu10, hiện10đèn sáng/lời khen/chime hữu hạn1100ms hoặc600ms reduced rồi vào luồng Victory hiện có, không chấm/trao thưởng hai lần. ShapeCityBoard nhận hideHelper từ bossContext hoặc review_manifest; không dựng/feedback Thỏ trong cả saved/draft BossRun và B10 runtime, giữ avatar/Nene/Robot, helper màn thường và SC04 không Thỏ như trước.

Phạm vi files: bossRoundMarker.ts, ForestBossRunScene.ts, Phase3GamesScene.ts, shapeCityGames.ts, manifest consumer hai bulb, contract/plan đoạn trình diễn, README/SETUP/log. HK19 tham chiếu gm_1791422760499_h3cjx/gm_1791422760499_h3cjx_v1; runtime presentation tương thích revision cũ, không thay immutable blueprint/campaign/pool/chấm/proof/publish hoặc Admin/API/DB. Không tự mở browser/debug/ENV/Git; fingerprint dependency invalidate gallery B10/city consumer, ảnh gameplay/server-confirm còn pending. Founder manual intro không gỗ, các câu không Thỏ, đèn tiến độ/câu cuối, resize/mute/reduced/thoát và saved/draft/client còn pending. Kiểm chứng: Game typecheck PASS; docs/log-policy PASS371Markdown paths/files; check:template-gallery lần đầu GALLERY_INDEX_BUSY ở fixture concurrency, chạy lại PASS200templates/2changed targets (offline mock, không browser/live API/DB/R2). Không chẩn đoán runtime hoặc tuyên bố ảnh live đã cập nhật.


**Founder08/10 tăng đèn intro Robot:** screenshot cho thấy bóng có padding alpha nên hiển thị nhỏ. Sửa riêng layout lighting trong ForestBossRunScene: sprite76→tối đa140px, spacing92→130px và hàng92→130px, clamp theo width/height; áp dụng cả intro đèn tắt và màn cuối10đèn sáng, không đổi marker góc hoặc boss khác. Giữ asset canonical, dữ kiện/chấm/pool/campaign/immutable revision HK19; không Admin/API/DB/publish. Contract/README/SETUP đồng bộ. Source fingerprint invalidate gallery B10; actual ảnh/server-confirm và Founder Canvas viewport/mobile pending, không browser/debug/ENV/Git mutation. Kiểm chứng: Game typecheck PASS; gallery offline PASS200templates/2changed targets; docs/log-policy PASS371Markdown paths/files. Chưa kiểm Canvas hoặc ảnh live.


**Đối chiếu hiện hành 08/10/2026 23:31 (Asia/Ho_Chi_Minh) — Founder đã manual test và xuất bản:** Founder xác nhận đã thử tất cả game Thành phố còn giữ và đã xuất bản hết, đồng thời bỏ một số game. Xác nhận này thay trạng thái chờ Founder manual gameplay/publish trong các đoạn lịch sử phía trên và các task sửa HK02/HK13/HK16; giữ nguyên evidence cũ, không suy thành nghiệm thu gallery/R2, map seamless, tích hợp đảo client hoặc deploy PROD. Các task sửa còn mở chỉ giữ phần gallery/kiểm chứng ngoài phạm vi xác nhận này.

Đọc trực tiếp `GET http://localhost:3000/api/learning/catalog?regionId=shape_city` trong lượt hiện tại: `source=database`, vùng `shape_city`, lớp1, lifecycle published và placements theo display_order. Kết quả **17 trạm = 16 thường + 1 boss cuối tuyến**, order1–17 liên tục, ID không trùng; revision hiện hành như bảng dưới. Đây là API client publish, không phải kiểm toàn bộ nội dung/draft Admin. Port3000 hiện trả đúng payload/ID Math for Kids; note3000 thuộc dự án khác ở lần lưu nháp là lịch sử, không áp dụng cho lần kiểm này.

So bộ19nháp trước đây, **HK12/CRadio** (`gm_1791422754847_ltrcy`, nghe/chạm hình) và **HK18/city-missing** (`gm_1791422759665_h7gh4`, cổng thiếu hình) không còn trong tuyến publish. API không chứng minh trạng thái xóa/ẩn/bỏ placement riêng của hai blueprint; ghi đúng là đã bỏ khỏi tuyến theo Founder, không khôi phục hoặc ép về19. HK13→trạm12, HK14→13, HK15→14, HK16→15, HK17→16, HK19→boss17. HK16 hiện tên “Sân khấu”; giữ tên Admin.

| Trạm hiện tại | Mã thiết kế cũ | Tên Admin | Blueprint | Immutable revision hiện hành | Version | Loại |
|---:|---|---|---|---|---:|---|
| 1 | HK01 | Biển báo cổng thành | `gm_1791422745662_ys8um` | `gm_1791422745662_ys8um_4a3be9ed-3a46-4a52-b744-ec83c0d1274c` | 2 | Thường |
| 2 | HK02 | Cửa sổ nhà bánh — Robot soi lỗi | `gm_1791422746540_zbhtl` | `gm_1791422746540_zbhtl_0292db4f-1b45-4826-b9cc-07d30f46c67d` | 2 | Thường |
| 3 | HK03 | Bưu điện phân hình | `gm_1791422747359_pp7iy` | `gm_1791422747359_pp7iy_0918c1bf-9cc2-4586-b3ed-c816007b0cb1` | 2 | Thường |
| 4 | HK04 | Chiếc xe từ các hình | `gm_1791422748188_84i1n` | `gm_1791422748188_84i1n_326ad2ca-de67-41d3-9d47-b808591e4488` | 2 | Thường |
| 5 | HK05 | Kệ đồ trên và dưới | `gm_1791422749104_nbfx9` | `gm_1791422749104_nbfx9_ba3a5dfc-77cc-4e1b-b9c2-52f6ff8115b9` | 4 | Thường |
| 6 | HK06 | Chuyến tàu trước và sau | `gm_1791422749987_td77s` | `gm_1791422749987_td77s_c3c1d6d8-9d27-4465-8879-aa86959ca59a` | 2 | Thường |
| 7 | HK07 | Hai bên đài phun nước | `gm_1791422750789_o4fld` | `gm_1791422750789_o4fld_7cf2f121-c102-4716-a89d-d1e13af4a944` | 2 | Thường |
| 8 | HK08 | Quà vuông của robot | `gm_1791422751611_lc8yy` | `gm_1791422751611_lc8yy_532bfeb2-ce71-4f83-8c86-60f08c198ae6` | 2 | Thường |
| 9 | HK09 | Chở gạch xây phố | `gm_1791422752409_6yeht` | `gm_1791422752409_6yeht_77c1e891-7479-4066-8e08-f6d1be5d0281` | 3 | Thường |
| 10 | HK10 | Kiểm kê kho đồ chơi | `gm_1791422753209_iyw0m` | `gm_1791422753209_iyw0m_3323f88d-990d-4de7-9218-a3ae723ffeba` | 2 | Thường |
| 11 | HK11 | Bức tranh khu phố | `gm_1791422754002_ys0hj` | `gm_1791422754002_ys0hj_2c609d32-ad96-4ee0-894a-74fbc83e8386` | 2 | Thường |
| 12 | HK13 | Cửa hàng đồ vật cùng hình | `gm_1791422755682_rjbgr` | `gm_1791422755682_rjbgr_d3c1d3d6-af8c-4127-8f84-84a784a21a55` | 2 | Thường |
| 13 | HK14 | Ghép khối với đồ thật | `gm_1791422756472_mzwmy` | `gm_1791422756472_mzwmy_f35194f1-0e30-44a7-9f4e-779970a69e4d` | 2 | Thường |
| 14 | HK15 | Giao hàng theo mốc | `gm_1791422757264_wvd3g` | `gm_1791422757264_wvd3g_94b176b9-5b52-40bb-b067-fa4be8095df4` | 2 | Thường |
| 15 | HK16 | Sân khấu | `gm_1791422758050_0hyfi` | `gm_1791422758050_0hyfi_355fc18b-cb17-4df6-8419-0e19eb863c62` | 2 | Thường |
| 16 | HK17 | Xưởng xây mô hình | `gm_1791422758883_bw0dd` | `gm_1791422758883_bw0dd_9b76d41e-bec5-4ca5-bc56-86aece6954b5` | 2 | Thường |
| 17 | HK19 | Robot khai trương | `gm_1791422760499_h3cjx` | `gm_1791422760499_h3cjx_1a796d3e-2b14-4a89-9cc4-f784ab839bb5` | 2 | Boss |

**Gate bản đồ còn thiếu, không nhầm với game đã publish:** cùng lượt đọc `GET http://localhost:3000/api/learning/region-map?regionId=shape_city` trả `source=database`, grade1, `released=false`, `map=null`, `levels=[]`, catalogRevisionId `741d8b2657ac828b15a4d1eb372a4c6cccde54ef7400fe97c7079f47033ca91b`. Source `map-management.ts::mapImplemented` mới gồm Rừng/Làng/Sông; `published-region-map.ts::REGION_MAP_RUNTIME_RELEASED` chỉ có Sông. Vì API gate capability trước khi đọc map head, **chưa kết luận database không có map revision đã publish**; xác nhận được là chưa phục vụ map Thành phố cho client. Registry `shape_city_path_tile_v1` chưa khai báo nativeSeamReady; review preset không thay gate seamless.

**Việc kế tiếp:** hoàn tất vertical slice Thành phố trước Núi: đối chiếu flow map Sông đã hoàn thành → dùng đúng17placements/revisions Admin, không fixture19; hoàn thiện nền native seamless và map immutable publication/capability chung; nối overview/path, snapshot prefetch/cache/revalidate, node/path style/bounds/culling, avatar, boss10nguồn đủ điều kiện và celebration/progression chung. Giữ dữ kiện/revision đã Founder test và game đã bỏ. Chuẩn bị Founder manual map/client/hoàn tất đảo và gallery gameplay/server-confirm còn thiếu. Sau gate Thành phố mới lập bản review tiếng Việt riêng cho **Đỉnh Núi Đo Lường** từ ý tưởng18trạm lịch sử, audit mẫu/asset/Admin và chốt số/game thực tế; tiếp theo Lâu Đài Thời Gian rồi3.F. Lượt này chỉ kiểm/cập nhật tài liệu và đề xuất thứ tự, chưa code/map publish hoặc triển khai Núi.

Không browser/tab/Canvas test, không đọc ENV/secret, không ghi API/DB, không Git mutation/deploy. Chỉ hai GET phục vụ kiểm trạng thái được Founder yêu cầu; không debug/reproduce/runtime log. Kiểm chứng: `pnpm check:docs` PASS371 Markdown paths/anchors,19coverage mappings; `pnpm check:docs-log-policy` PASS371files/341anchors. Đây là kiểm tài liệu và hai API read-only, không thay manual Canvas/map/gallery.


**Founder yêu cầu “làm tiếp” — triển khai map/client Thành phố:** tiếp vertical slice đảo hiện hành, chưa chuyển Núi. Tiêu chí: snapshot Admin nguyên ID/revision, không khôi phục HK12/HK18; preview/client chung node/style/layout/extent; tuyến rỗng/ngắn, refresh/resize clamp đúng; ba panels tỉ lệ nguyên, native seam có gate; loading/transition deadline và scene epoch; release độc lập quyền Vượt cấp/progression; completion/retry/boss/celebration giữ lịch sử. Không suy manual gameplay thành manual map QA hoặc quyền browser.

| Hạng mục | Chuẩn/consumers | Phạm vi làm/giữ | Kiểm |
|---|---|---|---|
| Authoring và điều hướng | map-management, RegionMapEditor, routes/store/publication Sông | dùng chung editor/release/CAS cho Thành phố, lấy trạm thật làm mặc định; giữ role/auth/history và back link | Web typecheck, map contract offline; UX Canvas Founder pending |
| Client overview/path | WorldMapScene, regionPath, RegionMapSnapshotClient | snapshot theo vùng; Sông làm chuẩn; Thành phố nhịp riêng, palette/node/extent chung | Game typecheck, snapshot/map regressions; Founder device pending |
| Backend quyền/chấm | river-access, complete-level, extreme-campaign, island-unlock | dùng chung release và predecessor; Thành phố sau boss Sông hoặc quyền chung | contract offline; không tạo toggle đảo |
| Art/feedback | shared registry, city tile, islandCelebration | inventory reuse avatar/node/UI/Robot; nền mới nếu thiếu seam; vỗ tay Robot cần frame thật | file/frame QA và gallery invalidation; actual capture pending |
| Docs | map contract, README, SETUP | cập nhật behavior tại owner, evidence chỉ mục này | docs/log-policy |

Căn cứ UX: Admin vào detail để kiểm tuyến thật và publish map, nên dùng cùng editor Sông thay mặc định fixture19; tránh yêu cầu tự suy game đã publish từ bảng nháp. Bé đi từ overview vào path được mở theo release/quyền chung; quay lại giữ focus, không làm mới thưởng. Các trạng thái lỗi/rỗng phải cho thử lại/thoát hữu hạn. Áp dụng game-ui-ux/phaser-game-juice/scenes/scale-and-responsive, art/asset/imagegen; Admin áp dụng ui-ux-pro-max/shadcn cho cấu trúc và component hiện có.


**Implementation map/client — 08/10/2026:** dùng chung AUTHORED_MAP_REGIONS/MAP_PREDECESSORS cho Sông/Thành phố; source capability Thành phố có nhưng map release vẫn bị gate native seam/active/published/CAS/compiler/boss. RegionMapEditor chung theo region/name, detail lấy placements thật thay fixture19; compatibility ShapeCityMapReview trỏ editor chung. GET giữ geometry draft; background candidate được preview bằng đề xuất canonical, hiện Notice và chỉ explicit publish mới lưu revision mới. Manager/public availability đối chiếu public snapshot, không chỉ đếm game. Publication giữ immutable history và chỉ update map head, không tạo/publish/reorder game. Gate City kiểm ít nhất10 nguồn atomic một nhiệm vụ.

WorldMapScene giữ river snapshot tương thích và thêm City snapshot/request riêng, predecessor theo region; overview prefetch, enter/revalidate/focus/resize dùng authored config, path palette/node/extent chung, panels native không flip/culling. Pending snapshots Map theo region, không đè nhau khi chuyển view; callback guard epoch/child/request và shutdown clear. Current catalog authoritative empty/closed; game revision City persist riêng phục vụ retry/history. Backend publishedMapLevel nhận shape_city; completion kiểm hasAuthoredRegionAccess, snapshot/release chung và predecessor Sông; gesture5bấm dùng cùng flow, không toggle/quyền riêng hoặc tự cấp completed/thưởng. Giữ hasRiverAccess wrapper cho caller cũ.

**Art thực tế:** kiểm inventory canonical V1/Robot/UI/avatar/node trước generation. Nền AI độc lập sibling `shape_city_path_tile_v2`1774×887 tại shared, không đổi V1/gameplay hiện có, không crop mockup. Đã xem file; audit tĩnh mép mean11.7121/max148, nativeEdgesIdentical=false; giữ nativeSeamReady=false và gate chặn publish, không gọi prompt là chứng nhận seam. Hỏi Founder cho phép script sửa margin xuất sibling mới vì quyền script trước chỉ áp Sông; câu hỏi còn pending. Chưa xử lý pixel hoặc giả gate PASS. Robot clap AI mới dựa identity production canonical, alpha1774×887; frame open(200,20,600,850)/closed(958,20,600,850), alpha bbox baseline858, hai bàn tay tách/chạm thật. Shared registry/phase manifest/sidecar, islandCelebration resolver dùng pipeline180ms/reduced closed. Agent đã xem file, Founder visual QA pending.

**Phạm vi file:** shared-types `region-map.ts`, `region-map-presets.ts`; Game `WorldMapScene.ts`, `RegionMapPreviewScene.ts`, `regionPath.ts`, `islandCelebration.ts`, `services/api.ts`; shared asset-manifest + hai PNG/sidecar mới; Web `published-region-map.ts`, `region-map-publication.ts`, `map-management.ts`, `region-map-store.ts`, `river-access.ts`, `extreme-campaign.ts`; routes Admin region-maps và learning catalog/complete-level/island-unlock; Admin region-map-editor/map-management/shape-city-map-review. Regression `check-map-management.ts`, `check-region-map-publication.ts`, `check-region-map-snapshot.ts`, `check-island-easter-egg.cjs`. Spec map/celebration/FULL_SCREEN_FLOW, phase README/asset-manifest, root README/SETUP đồng bộ; ENV template giữ nguyên.

**Kiểm chứng và pending:** Game/Web typecheck PASS; map-management PASS; region-map-authoring PASS (empty/short/long/resize/order/shrink/immutable CAS); region-map-publication PASS gồm fixture17 City bỏ HK12/HK18, candidate blocked, atomic sources, map-pointer-only mutation; region-map-snapshot PASS gồm City closed/candidate/authoritative removed/revision; island-easter-egg PASS gồm City release-before-award/predecessor/reveal và hai snapshot deferred không đè/epoch guard; template-gallery PASS200templates/2changed targets (offline mock, không ảnh/live R2/API/DB). Trong lúc thêm fixture, một replace nhầm biến scoringRegion tại fixture Làng gây ReferenceError; đã sửa fixture và chạy lại PASS, không lỗi runtime game được suy ra hoặc debug. `node scripts/check-island-celebration.cjs` PASS; Game production build PASS25.37s (cảnh báo chunk>500kB hiện hữu, không deploy); docs/log-policy PASS373Markdown/341anchors. Web typecheck đã chạy lại sau sửa route/editor PASS. GET catalog read-only cuối lượt tiếp tục database17trạm16thường+1boss; ID/revision/order/boss parity với audit đầu lượt giữ nguyên. Không ghi live dữ liệu.

Source/asset thay đổi làm fingerprint gallery invalidation; actual WebP gameplay/capture/server-confirm và Founder map/client/celebration/desktop-mobile/reduced/mute/resize còn pending. Chưa gọi browser/tab, chưa ghi live Admin/DB/API, chưa claim map revision/publish mới hoặc mở đảo thật, không ENV/secret/Git mutation/deploy. Không cần tạo lại17game hoặc tăng số về19. Bước kế tiếp phụ thuộc: Founder lựa chọn xử lý seam → kỹ thuật native edge audit → Founder manual map qua `/maps/1/shape_city` và publish bằng editor chung → client vertical-slice QA; chưa chuyển Núi.

**Founder cho phép release nền hiện tại — 09/10/2026:** “không cần sát rạt 100% release đi”. Quyết định này thay yêu cầu sửa margin/chờ seam tuyệt đối của lượt trước; không cần script xử lý ảnh. Registry City V2 giữ `nativeSeamReady:false`, thêm `repeatApproved:true`; helper chung `isMapBackgroundReady` dùng cùng policy tại publication, public snapshot và đề xuất nền Admin. Không bỏ gate role/auth/CAS/content/prerequisite hoặc phục hồi HK12/HK18. Không sửa pixel, blueprint hoặc revision game đã manual test. Kiểm API local sau thay source vẫn `source=database,released=false,map=null,levels=[]`; chưa có bằng chứng map đã publish. Cần thao tác publish bằng phiên Admin; quyền browser lượt này đang hỏi riêng theo AGENTS§8. Không truy cập browser/ENV/Git hoặc ghi DB trong lúc chờ. Kiểm chứng lượt này PASS: typecheck Web/Game, region-map-publication và region-map-snapshot (bao gồm nền không khớp tuyệt đối được Founder chấp thuận, nền chưa được duyệt vẫn chặn), template-gallery200templates/2changed targets bằng mock, check:docs373Markdown/19mappings và check:docs-log-policy. Không tuyên bố ảnh gallery thật hoặc release DB thành công.

**Sửa UX xuất bản theo ảnh Founder — 09/10/2026:** ảnh Kho game cho thấy các trạm đã publish; ảnh detail có cảnh báo vùng inactive, nút publish disabled và StateAction “Review để xuất bản” link về chính detail. Đối chiếu source Sông/Thành phố dùng chung: readiness bị active flag chặn, Canvas running là khóa phụ, map-head và release-control có hai action tách rời. Dùng navigator/ui-ux-pro-max (kết quả redundant entry chỉ phù hợp nguyên tắc tránh lặp, không suy thành yêu cầu bỏ auth) và shadcn existing Button/Notice. Tác vụ Founder là đưa tuyến đã test vào game: một action chính ở cuối preview, không thêm vòng duyệt. Phạm vi: editor Sông/City và compatibility wrapper → gộp enable/save/promote/open; detail → bỏ StateAction trùng khi chưa phát hành, giữ Close khi available; list → link “Mở bản đồ”; GET review → forecast active=true nhưng publication API vẫn kiểm active thật; backend auth/CAS/immutable history/game placements/progress → giữ nguyên; Canvas/gallery renderer → không đổi. Bỏ khóa Canvas-running khỏi nút, không coi Canvas load là manual review; nút explicit vẫn gửi manualQaConfirmed theo contract hiện hành. Lỗi bất kỳ bước dừng bước sau, refresh heads/control để retry không tạo/publish game lại. Local busy bao phủ cả chuỗi, disabled đúng role/content/busy/current published; trạng thái/gợi ý rút gọn. Kiểm chứng PASS: Web typecheck; regression orchestration mới `check-map-publication-client.ts` kiểm thứ tự enable/save/publish/open, CAS payload, reopen không promote lại, update không đổi release, lỗi từng bước chặn bước sau; map-management, region-map-publication, check:docs373Markdown/19mappings và check:docs-log-policy373files/341anchors. Chưa browser hoặc ghi live Admin; UX bản chạy sau sửa và actual release vẫn pending.

**Chốt gói triển khai/phát hành Thành Phố — 09/10/2026:** Founder xác nhận “tao xuất bản map rồi”, trước đó xác nhận đã manual test và publish toàn bộ game giữ lại; chấp thuận dùng nền hiện tại không cần mép khớp tuyệt đối. GET read-only local `/api/learning/region-map?regionId=shape_city` xác nhận source=database, released=true, mapRevisionId `740bf70d-6cac-45a1-85eb-2673a531a9f2`, background `shape_city_path_tile_v2`, catalogRevisionId `d20829946776f76c47ac84d96f4ac9335bdfd83db6d89db1979227250a78f381`,17trạm=16thường+1boss; Robot cuối order17 level `gm_1791422760499_h3cjx`, version `gm_1791422760499_h3cjx_1a796d3e-2b14-4a89-9cc4-f784ab839bb5`. Gỡ blocker publication của các snapshot trước và đóng task gói triển khai/phát hành theo phạm vi Founder; được chuyển Đỉnh Núi Đo Lường, sau đó Lâu Đài Thời Gian và tích hợp3.F. Không coi toàn Phase3 đã hoàn tất. Không tự mở browser, sửa Admin/DB hoặc deploy. Chưa có evidence mới cho lượt chơi xuyên suốt client→boss→celebration→quay lại, thiết bị/mobile hoặc ảnh gallery server-confirm; giữ rõ các phần kiểm tích hợp này để theo dõi, không tuyên bố đã QA hoặc dùng chúng yêu cầu Founder test lại toàn bộ game trước khi bắt đầu đảo kế tiếp.

<a id="gallery-stale-images-investigation-2026-10-07"></a>
<!-- log-meta: {"taskId":"gallery-stale-images-investigation-2026-10-07","features":["gallery","admin","performance"],"ids":["count","largest"],"eventDate":"2026-10-07","updatedAt":"2026-10-07","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/admin-game-gallery.md"} -->

## Điều tra thư viện không hiện ảnh cũ và giải pháp đồng bộ phần lệch — 07/10/2026

Founder gửi screenshot thư viện 59 mẫu, 1 ảnh có sẵn nhưng kho báo 0/59 đúng phiên bản và batch dừng ở largest; yêu cầu giải thích cách load R2, giữ ảnh cũ khi compare lệch, báo đúng mẫu và cập nhật riêng/nhóm để mở rộng 100–200 game. Lượt này đọc source/tài liệu và đề xuất giải pháp, chưa sửa runtime hoặc triển khai migration.

Source xác nhận GET index chỉ đọc `galleryRevision()` hiện tại, không tìm visual revision trước; `createVisualRevision` hash toàn Game source/assets/shared-types và cấu hình preview. Key ảnh hash runtime + blueprint, nên đổi default/runtime cũng mất đường tìm ảnh qua key hiện tại. Batch metadata scoped theo visual revision và toàn catalog fingerprint: default/catalog đổi thì candidate bị bỏ/status superseded, continue chỉ đọc batch hiện tại. Frontend chặn cả index khi runtime khác và bỏ từng ảnh khi blueprint khác. Worker dừng toàn batch ngay khi một template capture/upload lỗi. Có sẵn handler repair riêng `retry(t.id)` nhưng chưa có job cập nhật nhóm stale/missing. Counter card từ state URL, counter kho từ index/status không cùng thời điểm, nên screenshot 1 so với 0 không chứng minh R2 mất file hay ghi thất bại. Repair discovery hiện list/get pointer rồi list generation từng repair, tăng request theo số ảnh sửa.

Owner bổ sung thiết kế đề xuất: index ổn định theo templateId với metadata Postgres và WebP immutable R2, displaySrc/freshness/reasons riêng, dependency fingerprint từng mẫu và global fingerprint giữ làm upload guard; hiển thị ảnh cũ có nhãn, đồng bộ một/nhóm, batch target ID bền vững/retry hữu hạn/tiếp tục mẫu khác, migration legacy bảo toàn ảnh và retention bảo vệ pointer. Hash legacy không đủ đảo ngược ID khi runtime/default cũ thiếu lịch sử; không hứa khôi phục mọi ảnh bằng filename.

Chỉ sửa owner và mục log này; không đổi README/SETUP vì chưa đổi kiến trúc runtime, không ENV/Git mutation/browser/API/DB/R2 hoặc test chẩn đoán. Bằng chứng là source và screenshot Founder, không live R2. Chưa xác minh object thực có trong prefix cũ, nguyên nhân capture largest, exact ID cần đồng bộ hay ảnh Canvas/server confirm. Triển khai, migration, checks phù hợp và Founder manual QA còn pending; không tuyên bố đã sửa lỗi.

Founder hỏi lại nguyên nhân không load ảnh hiện tại: đối chiếu source xác nhận banner `Chưa chụp được mẫu largest` xuất phát từ callback capture failure trước upload, không phải thông báo GET WebP từ R2 hoặc guard revision mismatch. `template-thumbnail-client.ts` bỏ `message.code/error` khi nhận PREVIEW_ERROR; lỗi compiler, timeout25s, decode4s cũng chỉ trả template ID. `preview-entry.ts` đã có mã lỗi asset/init/runtime/resource/capture, nhưng tầng gallery gom về một thông báo nên screenshot không phân biệt được nguyên nhân gốc của largest. Chưa có bằng chứng runtime để kết luận lỗi nào xảy ra; lần báo cáo trước chỉ xác định cơ chế bỏ ảnh cũ và dừng batch, không phải đã chẩn đoán đầy đủ lần lỗi hiện tại.

**Founder yêu cầu hiện mã lỗi trực tiếp trên Admin; đã sửa source:** `template-thumbnail-client.ts` truyền ThumbnailFailure có code/message/stage; giữ PREVIEW_ERROR, phân biệt blueprint/ảnh response không hợp lệ, capture25s, decode4s/decode failed, connect/ready timeout và revision. `template-gallery-batch.ts` hiện mã mẫu/bước/code/message, giữ backend code + HTTP status của upload/index/config/status, ngăn poll đang chờ ghi đè lỗi sau khi dừng. `template-gallery-client.ts` giữ mã lỗi index/timeout và báo mã mẫu khi WebP không load; không suy HTTP/R2 từ img.onerror. Helper mới `template-gallery-error.ts` giới hạn code/message và định dạng lỗi, không lấy session/response body thô. API `template-images/route.ts` thêm mã auth/key/index và phân biệt file404 với storage503. README/SETUP/owner đồng bộ hướng dẫn. Không thay Game source, scene/default/art, fingerprint, storage pointer/retention hoặc job scope; giải pháp index ảnh cũ/đồng bộ nhóm bên trên vẫn chưa triển khai.

**Kiểm chứng/giới hạn:** đã đọc lại source các nhánh sửa; chưa chạy typecheck, `pnpm check:template-gallery`, docs checks hoặc test chẩn đoán theo AGENTS§27; không browser/API/R2/ENV/Git mutation. Chưa biết mã lỗi thật của largest ở runtime, chưa tuyên bố lỗi capture đã được giải quyết. Founder reload Admin và thử riêng card để xem thông báo mới; kiểm thực tế còn pending.

**Founder gửi lỗi thật `SCENE_CONTENT_UNAVAILABLE` của largest:** source xác định preview thường đang gọi `previewBootData(undefined)` trong `preview-entry.ts`, không seed `levelId` của blueprint đã pin. Template largest có ID `template-largest`; `SelectExtremeScene` có default `mg_extreme`. `LessonScene.init` nhận data không có levelId nên tìm `mg_extreme`; `pinnedBlueprint(levelId)` chỉ trả blueprint khi ID khớp nên từ chối `template-largest`. Không có `mg_extreme` trong nguồn seed/catalog source đã tra, nhánh guard mapped phát đúng “Con quay lại chọn hành trình nhé.” Hero preview hợp lệ trong SELECTABLE_AVATAR_IDS. Đây là lỗi truyền context khởi động preview, trước asset/capture/upload, không phải evidence R2 lỗi. Đề xuất seed levelId đúng blueprint cho boot đầu của preview thường, giữ boot context và context mới khi restart của BossRun; cùng kiểm các renderer LessonScene khác. Chưa sửa runtime trong lượt trả lời câu hỏi này, không test/browser/live catalog. Phần thông báo “giữ ảnh cũ” là retention waiting, không nguyên nhân scene init.

**Founder yêu cầu brainstorm, gộp cách fix vào giải pháp trước rồi report để duyệt:** cập nhật trực tiếp section giải pháp trong owner, giữ toàn bộ nội dung đề xuất trước và contract/lịch sử bên ngoài. Bổ sung hai vấn đề độc lập, root cause/context fix, phương án đã cân nhắc, tác động preview thường/saved/boss/restart, rollout năm bước, ví dụ200 mẫu/20 target, bảng nghiệm thu, scope duyệt và quyền checks/migration/browser. Đề xuất sửa boot đầu đúng levelId thay vì bỏ guard hoặc tăng timeout, Postgres index + R2 WebP, dependency fingerprint từng mẫu, giữ ảnh cũ có nhãn, batch phần lệch chịu lỗi riêng và retention/backfill an toàn. Native Antigravity Artifact Plan không có trong môi trường; dùng bản review tiếng Việt trong editor, không giả lập artifact flags. Lượt review chỉ đổi owner + mục log này; không sửa runtime, không chạy checks/test/browser/API/DB/R2/ENV/Git mutation. Chờ Founder duyệt gói và xác định quyền thực thi checks/migration theo phạm vi; manual QA vẫn pending.


**Founder duyệt “Ok làm đi”, sau đó cấp “Cho phép checks offline”:** triển khai gói source gallery v2 và regression offline; không mở browser/tab, không gọi API/DB/R2 thật, không đọc ENV thật, không commit/push. Các đoạn “chưa triển khai” phía trên là checkpoint trước khi duyệt, được giữ nguyên làm lịch sử.

**Kết quả source:** preview thường seed đúng `compiled.blueprint.levelId` ở boot đầu; restart/BossRun vẫn dùng context hiện tại. Gallery dùng metadata ổn định theo templateId (Postgres hiện có; dev không DB dùng JSON atomic + lock), WebP immutable R2 và current/backup xuyên revision. Fingerprint blueprint/runtime/transitive renderer/shared code/art variants/font/capture theo consumer; renderer chưa biết dùng global fallback, global/live revision vẫn guard ghi. API index giữ displaySrc legacy/stale khi fingerprint/runtime/default lệch; card có lý do, version/thời gian, lỗi target, lọc cần đồng bộ, tải lại file/index, sửa riêng và đồng bộ nhóm. Group gồm stale/missing/failed và lỗi tải do thao tác chủ động; full/resume giữ semantics riêng. Commit readback + CAS bảo vệ hai tab/job đến muộn, trả card/counts server ngay. Worker một renderer retry scene lỗi một lần, lưu failed code/message/stage rồi tiếp tục mẫu khác; source/auth/storage lỗi chung dừng có thông báo. Status HEAD tối đa8, kiểm file trước success, cache confirmation60s có invalidation; file mất giữ backup, giảm freshness. Cleanup bảo vệ exact current/backup/in-flight/grace24h, hoãn khi thiếu canonical fresh/file hoặc legacy unmapped.

**Backfill/migration:** additive ba bảng `admin_gallery_images/jobs/state`; lệnh riêng `pnpm db:migrate:gallery` chuẩn bị và parse-check, regular schema cũng cập nhật. Backfill một lần scan namespace v1, nhóm hash nhận diện chắc chắn qua revision, validate WebP, tối đa8 read đồng thời, giữ hai pointer mới nhất; dry-run/apply endpoint có auth và chạy lại không overwrite. Key cũ khác runtime/default không ánh xạ chắc chắn giữ unmapped và hoãn cleanup, không hứa khôi phục mọi ảnh. Không thêm ENV/dependency/service, không sửa .env.example hoặc nội dung/revision/placement game.

**File trong phạm vi lượt triển khai:** `apps/game/src/preview-entry.ts`; mới `apps/game/template-visual-dependencies.mjs` và `.d.mts`; Web `next.config.mjs`, `src/types/template-gallery.d.ts`, `src/lib/schema.sql`; mới `src/lib/template-gallery-fingerprint.ts`, `template-gallery-store.ts`, `template-gallery-library.ts`; sửa `template-gallery-client.ts`, `template-gallery-batch.ts`, `template-gallery-cleanup.ts`, `template-image-storage.ts`, `template-thumbnail-client.ts`, `components/admin/game-template-picker.tsx`; API `template-images/route.ts`, `rebuild/route.ts`, `rebuild/status/route.ts`, mới `backfill/route.ts`; mới `scripts/migrations/gallery-library-v2.sql`, `scripts/migrate-gallery.mjs`; scripts package root/Web, `scripts/check-template-gallery.cjs`; owner gallery, README, SETUP, FULL_SCREEN_FLOW và mục log này. Helper lỗi từ checkpoint trước được giữ. Workspace còn thay đổi task khác; không nhận chúng là thay đổi của lượt này và không reset.

**Kiểm offline:** `pnpm check:template-gallery` PASS: fixture200 mẫu/2 stale tạo đúng2target; giữ URL legacy, dry-run không mutate, repair không đổi card khác, CAS reject tab/job cũ, fail/resume giữ success, missing file không complete và hiện backup; local concurrency10 writer; schema/query/read/write/rollback Postgres in-memory PGlite; upload/auth/revision/size/404vs503; retention exact pointer/partial/grace/unmapped; mocked R2 pagination/partial delete; client mở/cuộn/reload không Canvas; worker retry/advance/partial server confirmation; handler JSX thật card/group/full/resume/spinner; dependency walker actual bỏ scene/art không dùng và nhận art dùng; actual LessonScene tái hiện lỗi mg_extreme, expression bootstrap hiện hành nhận template-largest và guard hết lỗi; boss restart giữ context vòng mới. Typecheck Web/Game PASS. `pnpm check:subtraction-boss` PASS cho context/reused rounds/pinned isolation/revision proofs/preview side effects. Tính fingerprint59 mẫu source hiện hành bằng TS offline thành công, không renderer unknown; không suy coverage art/Canvas thật từ con số này. Checks docs và log-policy PASS, chỉ đọc template an toàn theo allowlist.

**Còn pending trước nghiệm thu live:** operator thực thi migration additive vào đúng môi trường, rollout Web/Game cùng source, backfill inventory/URL/file R2 thật; Founder manual preview largest/smallest/saved/boss restart, ảnh WebP mới, card/group/resume ngoài modal và resize/mobile. Chưa chụp/upload/delete ảnh R2 thật, chưa xác nhận gallery đang chạy đúng trên màn hình, chưa publish nội dung hoặc commit/push. Phần source/checks hoàn tất, migration/ảnh/manual QA chưa được coi hoàn tất; permission hiện tại chỉ checks offline theo AGENTS§27 và browser giữ cấm theo§8.


**Founder yêu cầu “chạy đi làm xong hết đi” — áp dụng môi trường đang cấu hình:** chạy `pnpm db:migrate:gallery` thành công; query information_schema xác nhận đủ ba bảng gallery. Chỉ migration additive và metadata gallery, không sửa nội dung/revision/placement hoặc Git. Database dùng cấu hình ứng dụng hiện có qua loader, không mở/in/trích ENV/connection string hoặc credential; output migration được lọc an toàn.

**Điều tra và backfill R2 thật:** inventory ban đầu chỉ map1 mẫu hiện tại,60object unmapped. Đối chiếu source Git read-only (`content-runtime.ts` commit `bae7e7d`) xác nhận runtime trước là `phase3-v24-client-performance`, trong working tree đổi v25. Tính đúng hash v24 + blueprint hiện tại khớp60object của59mẫu; không suy ID từ filename hoặc đoán tên. Bổ sung allowlist runtime lịch sử có provenance và `rescan` cho backfill endpoint/helper: giữ runtime của từng ảnh, không overwrite record hiện có, không đánh dấu fresh. Regression dry-run/rescan v24 PASS, giữ nguyên pointer count. Dry-run thật báo58mẫu bổ sung,59mẫu map,0unmapped; apply bổ sung58pointer. Index thật sau backfill **59/59 available,0fresh,59stale,0missing,0unmapped**; HEAD R2 tối đa8 đồng thời xác nhận59current file tồn tại, missing list rỗng. Không chụp/upload/delete WebP mới trong bước này. Mục pending migration/backfill phía trên đã được giải quyết cho môi trường cấu hình, không dùng làm trạng thái hiện tại.

**Rollout/checks:** Web local cổng3000 và Game cổng5174 đang chạy source workspace; HTTP Game module xác nhận bootstrap preview có levelId mới. Typecheck Web và `pnpm check:template-gallery` chạy lại PASS sau resolver; HTTP bundle Admin trả200, có group sync/per-card repair/storedFingerprint; API gallery không phiên trả401 đúng guard. Docs và log-policy checks PASS. Script kiểm DB/R2 dùng tạm đã xóa. Không triển khai production Vercel từ workspace đang có task khác; không commit/push. Đã hỏi quyền dùng tab Admin/chụp thử largest/đồng bộ nhóm vì AGENTS§8 yêu cầu browser rõ ràng; chưa có phản hồi ở checkpoint này nên không mở browser/tab hoặc tuyên bố đã kiểm Canvas/chụp ảnh mới. Ảnh cũ đã nối đủ để đọc ngay; cập nhật ảnh hiện hành và manual QA vẫn là gate riêng.

**Founder báo sync batch409 ngày07/10:** screenshot cho thấy59/59ảnh xem được,4fresh/55stale và upload trả `GALLERY_REVISION_MISMATCH` ở guard gộp visual/runtime/blueprint. Chưa đủ evidence xác định dimension thực sự lệch; không kết luận lỗi ghi/mất ảnh R2 hoặc khẳng định cache là nguyên nhân. Source có rủi ro worker dựng default từ bundle Admin trong khi upload so default backend; evidence lấy revision mutable lúc deliver, Game cũng gửi revision mutable sau HMR. Đã cho job/status cấp blueprint theo target, worker chụp payload backend và giữ revision lúc bắt đầu; Game giữ capture revision cho các event ngoài READY. API trả ID/mismatches/visual revision nhận–mong đợi, worker giữ ID trong lỗi HTTP. Khi lệch upload hoặc revision job, kết nối lại/resume cùng job tối đa một lần, repair chỉ lấy lại card; persistent mismatch dừng rõ và giữ progress/ảnh cũ, không bỏ guard, không tạo full batch. File sửa: template-gallery-library/batch/thumbnail-client, upload route, preview-entry, check-template-gallery, owner/README/SETUP và mục log này. Quyền checks offline gallery đã cấp được giữ; không browser/API/DB/R2/ENV/Git mutation. Kiểm offline PASS: gallery regression bao gồm job blueprint backend khi default Admin cũ, ba dimension mismatch và ID, pointer giữ nguyên khi reject, evidence revision không đổi theo prefix sau capture,409resume đúng job một lần rồi dừng persistent mismatch có ID/HTTP. Typecheck Web/Game PASS; docs/link/log-policy PASS. Fixture VM được chỉnh chia sẻ Error constructor để kiểm diagnostic xuyên module đúng realm. Chưa mở tab/chạy Canvas/upload thật sau sửa; Founder reload Admin và Tiếp tục ảnh thiếu, không cần full batch. Vì đổi capture bootstrap, gallery fingerprint tự invalidation theo consumer; ảnh WebP thực tế/manual QA còn pending. Không tuyên bố đã xác minh batch trên tab Founder.

<a id="river-published-boss-pool-2026-10-06"></a>
<!-- log-meta: {"taskId":"river-published-boss-pool-2026-10-06","features":["subtraction_river","boss","content_admin"],"ids":["B10","gm_1791231218376_athx1"],"eventDate":"2026-10-06","updatedAt":"2026-10-07","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/content-admin-integration.md"} -->

## Boss Hải Ly lấy 10 game Sông đã xuất bản —06/10/2026

**Yêu cầu/quyền:** Founder yêu cầu thay10 bản game cũ trong boss bằng random10 game đã published ở Sông; cấp quyền browser riêng lượt này để sửa/lưu Admin. Không gameplay browser test, ENV, Git mutation hoặc deploy.

**Source:** B10 thêm lựa chọn published_region trong form chung và panel tên/phiên bản từ catalog API. Compiler route mode mới BossRun, missing/manual giữ03GPlus. Coordinator chọn10 game đầy đủ khác nhau cùng world, bỏ nested boss, pin snapshot/revision/seed theo lượt, giữ continuation/ranking/proof/rewards hiện hành. Renderer con thực tế bao phủ cả Quà cho Vịt drag_drop, thuyền, R01leafVersion3, R02raftVersion2, R03harvestVersion2, R04–06observationVersion2, Đèn senR09. Actor mode mới theo bossActorAssetId đã chọn, gỗ/nền vịnh canonical. Preview dùng cùng coordinator, callbacks pinned qua10 vòng và context memory, không persist run/profile/reward. compileVersion giữ worldId/grade/contentVersionId/campaign; draft Sửa giữ worldId. Catalog DB Sông empty được tôn trọng, không seed fallback. Visual fingerprint tự invalidates, chưa có WebP/server confirm mới.

**Admin evidence:** boss ID gm_1791231218376_athx1; form nạp v1 lịch sử có R01/R02/R03/R04/R05/R06 bản cũ, R07, khayR08, busM2, S02. Chọn nguồn Ngẫu nhiên10 game published; panel server-backed báo13 game: Lùi về bến cỏv1, Cổng chọn dấuv2, Bến vắngv2, Quà cho VịtVàngv2, Rái Cá mang quảv1, Bèv2, Kể chuyệnv4, Thuyềnv3, Láv3, Thu hoạchv2, Hai bếnv2, Đèn senv5, Chọn cầuv1. Đây là snapshot lúc authoring, không số cố định. Save & Chơi thử ngay server thành công, saved preview tại /games/gm_1791231218376_athx1/preview hiện **v2 — Hải Ly giữ bến / Bản nháp**, v1 còn trong selector. Revision ID theo contract PUT gm_1791231218376_athx1_v2; UI xác nhận versionNumber2, không trực tiếp probe DB. Giữ tên/actor Hải Ly, Lớp1/Sông, thứ tự14, mục tiêu hiện Topic4; không thay placement hay các source games. Không bấm Chơi thử/Xác nhận/Xuất bản.

**Checks:** Game/Web typecheck PASS sau sửa type narrowing actor payload string; node scripts/check-subtraction-boss.cjs PASS: legacy/new routing, invalid mode,10 distinct/current revisions, same-world/nested boss exclusion, varied sample groups, source update không đổi snapshots, resume theo childId và preview không persist. pnpm check:template-gallery chạy nhưng FAIL trước assertions vì script loader không resolve ./use-saved-admin-filters trong game-template-picker; không mở rộng debug/sửa lỗi ngoài task. pnpm check:docs và pnpm check:docs-log-policy PASS. Screenshot saved preview v2 nháp: /tmp/math-river-boss-v2-admin.jpg.

**Files:** packages/shared-types/src/phase3-games.ts; apps/game/src/models/bossRun.ts/regionPath.ts; services/pinnedRuntime.ts; scenes/ForestBossRunScene.ts; ui/bossRoundMarker.ts; preview-entry.ts; apps/web/src/components/admin/phase3-fields.tsx/published-boss-pool.tsx/draft-game-preview.tsx; app/(admin)/games/[id]/edit/page.tsx; lib/content.ts; api/learning/catalog/route.ts; scripts/check-subtraction-boss.cjs; package.json; README.md/SETUP_AND_DEPLOYMENT.md và owner/nhật ký. Không ENV delta.

**Sửa freeze preview theo Founder07/10/2026:** Founder báo chơi boss v2 bị đơ, xác định game Lùi về bến cỏ. Không có quyền browser mới; đọc source/Phaser pinned và sửa đúng luồng, không mở browser/API/DB/ENV/Git. Bằng chứng source: ScenePlugin.start queue stop theo key của plugin gọi; callback preview trước đó giữ `this` của coordinator đã dừng, nên start boss không stop child settled và child phủ scene sau. Đổi finishPinned truyền active child scene, callback start qua finishedScene.scene; thêm bootstrap helper chỉ seed init đầu, giữ context truyền mỗi restart. Không thay toán/profile/asset/layout Lùi S02 hoặc pool/rewards.

Tìm thêm blocker xuất bản trong cùng flow: endpoint accept gọi scoreContent của boss10questions lịch sử nhưng Canvas gửi answers của10game thật. Thêm bossRounds provenance (ID/revision/answers mỗi game), UI truyền proof, server nạp current published/active normal placements và compileVersion/score mọi câu, guard10unique/sameworld-grade/IDs/version/tổnganswers. Preview cập nhật đáp án đã sửa đúng thay vì giữ lần sai đầu; các mode exam giữ nguyên. Runtime bumped phase3-v25-boss-preview-flow để hai phía handshake đồng bộ. Payload immutable v2 giữ nguyên, không tự tạo v3/publish hoặc bypass gate. Nếu nguồn đổi giữa lượt, accept yêu cầu chơi lại kho hiện hành.

Regression mở rộng scripts/check-subtraction-boss.cjs dùng actual ForestBossRunScene.runCurrentRound + finishPinned và boot helper:10 vòng tái dùng renderer, plugin của child phải stop chính child, giữ intro/context/answers, chỉ một root completion sau vòng10, memory-only; proof hợp lệ gồm game nhiều câu, thiếu/trùng/nguồn draft/khácđảo/saiđápán/tổnganswers bị reject; preview correction giữ đáp án cuối. PASS kiểm offline sau patch. Files bổ sung: apps/game/src/services/previewSceneBoot.ts, packages/shared-types/src/boss-preview.ts/content-runtime.ts; API admin games/[id]/preview và saved preview page; chỉnh files coordinator/pinned/preview-entry/test cùng owner/README/SETUP. Kết quả07/10: typecheck Game PASS; Web PASS sau chỉnh relative import helper; check:docs và check:docs-log-policy PASS. Check:template-gallery vẫn FAIL trước assertions do script thiếu module ./use-saved-admin-filters như lượt trước; không mở rộng sửa/debug gallery. Visual revision tự invalidated theo source/runtime, chưa chụp hoặc server confirm ảnh mới; Founder Canvas QA pending.


**Màn thưởng Sông theo phản hồi Founder07/10:** Ảnh kết thúc10game chỉ có banner vì nhánh preview coordinator tách riêng khỏi VictoryScene; Rừng/Làng live đã dùng sao tuần tự, chest4frames14fps, sparkle/acorn flights, avatar/Nene hop và sound. Thay banner preview bằng cùng VictoryScene, result minh họa từ policy, firstCompletion=false; dùng nền river_lotus_bay_bg và boss_subtraction_beaver frame celebrate theo cấu hình boss. Victory nhận boss qua placement/policy, bao phủ review_manifest và BossRun; nền thưởng Sông áp dụng cùng preview/client. Không generate/crop asset, không đổi payload immutable gm_1791231218376_athx1_v2 hay publish/placement. Preview CTA/Close chỉ leavePinned, retry asset giữ previewOnly, không ghi thưởng/profile/map focus hoặc first-clear marker; popup chinh phục thật vẫn chỉ chạy sau completion hợp lệ bên client. Files sửa ForestBossRunScene.ts, VictoryScene.ts, script regression, owner content-admin-integration/island-clear-celebration và README/SETUP. Regression actual coordinator/Victory init/actions PASS: route shared rewards, canonical river/beaver, no celebration claim/navigation/storage write; luồng10round/proof trước đó PASS. Game/Web typecheck PASS. Gallery check vẫn FAIL ở loader thiếu use-saved-admin-filters trước assertions; fingerprint source invalidates ảnh cũ, chưa capture/server-confirm WebP. Không quyền browser lượt này nên chưa kiểm Canvas art/animation/text/mobile/reduced thật; chưa deploy. check:docs và check:docs-log-policy PASS.

**Founder xác nhận07/10:** “tao xuất bản luôn rồi”; tiếp đó chọn “Hoàn tất và mở Sông trước”. Ghi nhận boss đã publish theo lời Founder, chưa kiểm độc lập ID immutable revision/placement/API live; không giữ kết luận v2 chắc chắn còn nháp. Tiếp nối §15 plan Sông, bảo toàn §§1–14: ưu tiên client path Admin snapshot, progression/quyền cha mẹ/release, Hải Ly clap/popup, gallery/parity rồi bàn giao; chưa sang Thành Phố Hình Khối. Đối chiếu source thấy runtime gate subtraction_river=false, WorldMapScene có landmark nhưng chưa nối Sông path snapshot; islandCelebration có beaver pose nhưng chưa clapAsset riêng. Không suy publish boss thành mở đảo. Lượt này bổ sung plan/source-reading, không code/runtime/API/browser/DB/ENV/Git hoặc debug. Native Artifact Plan unavailable, mở tài liệu review tiếng Việt trong Codex. README/SETUP thêm đường dẫn bước tiếp. check:docs và check:docs-log-policy PASS.

**Pending:** kiểm map/game/boss published live và API nhận đúng revision, triển khai client path/progression/parent mở sớm/release, Hải Ly clap và gallery thực; Founder Canvas/mobile/mute/reduced/thoát/resume/parity. Boss publish theo Founder chưa là bằng chứng map released/unlock theo childId; chưa triển khai Game lên môi trường public.


Đây là file duy nhất ghi lịch sử tiến độ, thay đổi, kiểm chứng và bàn giao. Trước task mới, tìm mục liên quan trong file này rồi đọc spec hiện hành ở tài liệu owner. Không coi ghi nhận cũ là trạng thái hiện tại. Không ghi secret hoặc nội dung ENV thật.

## Cách đọc và ghi

Mỗi thay đổi ghi một lần: ngày, phạm vi, việc đã làm, evidence/checks thực tế, phần QA còn pending và bước kế tiếp. Gộp cùng task, sửa mục đang làm; kiểm trùng trước khi thêm. README/SETUP/plan/contract giữ hướng dẫn và đặc tả hiện hành, chỉ liên kết tới nhật ký; provenance/prompt/asset hash vẫn ở sidecar/manifest.

<a id="curriculum-verification-switch-2026-10-06"></a>
<!-- log-meta: {"taskId":"curriculum-verification-switch-2026-10-06","features":["curriculum","admin","content_admin"],"ids":[],"eventDate":"2026-10-06","updatedAt":"2026-10-06","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/content-admin-integration.md"} -->

## Công tắc đối chiếu SGK cho kỹ năng có sẵn —06/10/2026

Founder yêu cầu bật/tắt đối chiếu trực tiếp trên kỹ năng có sẵn, thay thao tác nhập lại bằng form Thêm kỹ năng. Thêm controlled switch tại từng dòng curriculum: accessible switch/label riêng theo skill, hit44×44, keyboard button native, pending khóa chống gửi trùng, thông báo server-confirm hoặc lỗi theo dòng; không optimistic đổi cờ trước lưu. Admin role publish được đổi, editor disabled. API PATCH nhận nodeId/regionId/gradeLevel/isVerified boolean strict, origin/session/publish guard cả bật/tắt; UPDATE đúng node/lớp/vùng,404 nếu thiếu,400 malformed,503 storage unavailable, không upsert hoặc sửa tên/topic/skill/game/revision. Mutation cache invalidation hiện có và response cập nhật cache theo owner làm badge/counter đồng bộ. Tắt cờ không tự unpublish game đã live; gate publish server hiện hành giữ nguyên.

Files: apps/web/src/app/(admin)/curriculum/page.tsx; apps/web/src/app/api/admin/curriculum/route.ts; apps/web/src/components/ui/switch.tsx mới (không thêm dependency); content-admin-integration.md; README.md; SETUP_AND_DEPLOYMENT.md; nhật ký này. Không thay ENV/schema/game/asset/gallery, không tự đánh dấu bất cứ skill thật đã đối chiếu; chỉ làm UI/API source. pnpm --filter @math-for-kids/web typecheck PASS. Không browser/Admin/API/DB/live-write/test chẩn đoán; quyền Admin chỉ lượt tạo draft trước không dùng lại. Founder manual bật/tắt/lỗi server/editor/mobile/reload/badge-counter và publication gate thực tế pending. pnpm check:docs và pnpm check:docs-log-policy PASS (343 Markdown files/paths, metadata index rebuilt). Không commit/push/deploy.

<a id="river-within20-replacement-review-2026-10-06"></a>
<!-- log-meta: {"taskId":"river-within20-replacement-review-2026-10-06","features":["subtraction_river","planning","gameplay"],"ids":["R08","gm_1791231116120_mi8iv"],"eventDate":"2026-10-06","updatedAt":"2026-10-06","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md"} -->

## Review thay khay phân trang trong20 và báo cáo Sông —06/10/2026

Founder chỉ yêu cầu plan/report, không code. Ảnh14−3 chỉ hiện10 quả trên khay đang xem và có mũi tên chuyển khay; Founder yêu cầu bỏ mini game này, đề xuất mẫu Sông hấp dẫn, nhiều animation và nhìn đủ lượng không thêm thao tác. Bổ sung đúng §14 của plan Founder hiện có, giữ nguyên các phần trước: bốn lựa chọn Đàn vịt về tổ/Đèn hoa sen về bến/Hải Ly xây cầu/Thuyền giao kiện, mô tả flow/thao tác/đúng-sai/reduced/layout một view/asset reuse và gap/gate Admin-first/gỡ khỏi lựa chọn mới giữ lịch sử. Khuyến nghị B về độ mới, A về trực quan; mặc định giữ skill trừ không nhớ của14−3, không tự mở qua10. Không có tool Antigravity Artifact Plan native trong môi trường; dùng tài liệu review tiếng Việt mở trong Codex, không giả lập RequestFeedback/UserFacing.

Báo cáo căn cứ source `apps/web/src/lib/published-region-map.ts:8`: REGION_MAP_RUNTIME_RELEASED.subtraction_river=false; readPublishedRegionMap chỉ đọc map/placements khi region active và runtime released. Source hiện chưa phát hành đảo cho bé; region Admin active và publish từng game không đồng nghĩa mở khóa client. Tile v5 có nativeSeamReady=true trong registry, nhật ký ghi Founder đã duyệt nền; editor/version/snapshot/cache và nhiều shared gameplay runtime đã có. Evidence Admin gần nhất trong subtraction-river-current-handoff ghi14 trạm nhìn thấy, R05v2/R06v2/R04v2 là draft, R02v2 được Founder publish, các trạm1–3 đã có published trước đó; đây là snapshot lịch sử, không phải catalog live lượt này. Mẫu R08 có ID gm_1791231116120_mi8iv_v1 ở lần tạo ban đầu; thứ tự13 chưa xác minh lại. Không mở browser/Admin, không GET API/DB, không xác minh deployed build hoặc unlock một childId cụ thể; tổng published/draft hiện tại chưa xác minh. Không báo 15/16/14 là số trạm live cố định.

Gate còn lại theo owner/handoff: Founder chọn/duyệt mẫu thay và polish/QA các nháp, skill SGK trong20, parity/forms/compiler/replay checks sau các edits gần đây, gallery WebP thật/server confirmation, boss10 câu/action clap/popup, map published/current placements và runtime release/progression/parent unlock QA. Không có phần trăm hoàn thành đủ căn cứ. Chỉ sửa plan và mục nhật ký này; không code/generate/publish/gỡ game/đổi release/ENV/Git mutation. Không chạy tests/typecheck/docs checks trong lượt chỉ plan/report và theo giới hạn checks gần nhất; nội dung/source đọc để lập báo cáo không phải evidence Canvas. Chờ Founder duyệt lựa chọn, quyền triển khai/publish và manual QA ở gate tương ứng.

**Founder chọn B để làm thử:** yêu cầu “B–Đèn sen làm thử cái này xem” cho phép dựng mẫu thử, chưa cho phép publish/thay trạm hoặc mở browser. Đã hỏi quyền Admin tạo nháp qua input riêng; chưa nhận câu trả lời trong lượt này nên không gọi browser/Admin/API/DB. Cập nhật §14.9 của plan, giữ toàn bộ lựa chọn/chi tiết các phần khác.

**Source mẫu R09:** thêm profile Đèn hoa sen về bến/task_variant/river_lotus_lanterns, default14−3/maxQuantity20. Form Tạo–Sửa/OCR có miền10/20 và a/b; compiler một response a−b, ba số duy nhất/xáo theo a+b, reject trừ nhớ khi a>10. riverDomain/randomRiver và exact practice dùng chung compiler với profile/mode/maxQuantity để tách fingerprint khỏi R08; không tạo catalog/campaign instance source độc lập. RiverBoard/Phase3GamesScene có backdrop riêng, đèn xếp4×5 ở vịnh/bến, tối đa20 nhìn cùng view; hold1100ms, pulse300ms, drift cong1250ms/stagger≤750ms, splash/âm nước, giữ b đèn ở bến và a−b ở vịnh; thẻ số y970 chỉ mở sau hoạt cảnh. Work giữ selected/illustrated, wrong không reset, reduced chốt tĩnh, finite4200ms deadline/scene-owned cleanup; đúng điền socket/nảy đèn và sparkle dưới token, không sao trên bảng. Đây là source implementation, chưa Canvas verified. Chưa có petal-opening frames/đom đóm như concept đầy đủ, chưa thay R08/historical boss.

**Art:** built-in image_gen tạo2 file độc lập vào shared, không crop ảnh/mockup: river_lotus_lantern PNG RGBA1254×1254/content(12,78,1230,1132), corner alpha0; river_lotus_bay_bg RGB1672×941, vịnh rộng chiều vàng/bến phải không bake đèn/UI/actor. Agent xem file local qua view_image; chưa Founder art acceptance. Manifest ghi source/prompt/consumers/version/review-required. Reuse glyph/UI/avatar/Nene/splash/sparkle; lotus pearl có highlight cần Founder style góp ý. Không dùng Python chỉnh raster; Python chỉ copy/đọc dimensions/alpha/ghi registry. Python hệ thống thiếu PIL nên chuyển bundled runtime có sẵn, không install.

**Files:** packages/shared-types/src/river-games.ts; apps/game/src/ui/riverGames.ts; apps/game/src/scenes/Phase3GamesScene.ts; apps/web/src/components/admin/phase3-fields.tsx; apps/web/src/lib/game-template-presentation.ts; shared asset-manifest.json + props/phase3/lotus-lantern-v1.png/.prompt.md + backgrounds/phase3/lotus-bay-v1.png/.prompt.md; plan/contract/art owner, README.md/SETUP_AND_DEPLOYMENT.md và mục nhật ký này. Chỉ working tree; không ENV/Git mutation/deploy/publish.

**Pending bắt buộc:** chưa có ID/immutable revision/placement Admin R09 vì quyền browser đang hỏi; không tuyên bố source template là game đã lưu Admin. Cần quyền tạo draft, kiểm skill sub_no_borrow_20/provenance, server validate/lưu rồi Founder thử. Source/default/manifest thay đổi nằm trong visual fingerprint gallery; chưa chạy check:template-gallery, chưa lưu ảnh WebP/server confirm. Typecheck/parity/replay/regression/docs checks chưa chạy theo giới hạn kiểm/chẩn đoán gần nhất; không tự tái hiện lỗi hoặc gameplay test. Founder Canvas/mobile/count/caption/mute/reduced/resize/answer feedback và đẹp asset còn pending. Runtime release Sông giữ false; gỡ khay/thay placement/publish chỉ sau review và chỉ đạo tương ứng.

**Admin draft hoàn tất sau quyền chỉ lượt này:** Founder xác nhận “ok chi trong lươt này” cho mở/thao tác Admin tạo nháp; không suy thành quyền lượt sau, gameplay/debug/publish. Dùng tab Kho game local đang đăng nhập, mở Tạo game mới → thư viện59 mẫu → R09 Đèn hoa sen về bến (card chưa có ảnh) → default14/3/Trong20, tên Đèn hoa sen về bến, Cành cây, Lớp1/Sông, skill Phép trừ không nhớ trong phạm vi20 từ metadata Admin có sẵn (gắn node chưa đối chiếu SGK), station order15 là placement nháp tạm ở cuối, normal campaign2plays/3sồi0sao lần đầu/1sồi0sao replay giữ defaults. Không sửa khay13/boss14 hoặc thứ tự các game cũ. Nút kiểm luật server hiển thị “Luật và đáp án hoàn toàn hợp lệ (1 câu hỏi). Sẵn sàng lưu bản nháp!”. Lưu bản nháp & Chơi thử ngay điều hướng thành công tới saved preview **gm_1791302359725_rsob3**, UI **v1 — Đèn hoa sen về bến / Bản nháp**. URL `http://localhost:3000/games/gm_1791302359725_rsob3/preview`. Không bấm Chơi thử/Khởi động lại, Xác nhận phiên bản hoặc Xuất bản; gameplay Founder manual pending. V1 là version UI được xác nhận, internal immutable revisionId/placementId không hiển thị riêng tại saved preview nên không báo như đã đọc trực tiếp.

UI kho trước tạo hiển thị14 dòng Lớp1/Sông/tất cả kỹ năng/tất cả trạng thái:1–12 đã xuất bản,13 Khay quả v1 nháp,14 Hải Ly boss v1 nháp. Đây là evidence UI thời điểm authoring, không kiểm deployed unlock hoặc API client. Form R09 có Trong10/20,a/b nhìn thấy, server validate1 câu và lưu thật; parity compiler/runtime mới chưa kiểm actual Canvas. Screenshot `/tmp/math-lotus-admin-draft-v1.jpg` chứng minh saved preview title/v1/draft, không là thumbnail gameplay. Giữ tab saved preview làm deliverable để Founder thử. Browser task kết thúc sau lưu/evidence; quyền chỉ lượt này hết khi trả lời. Gallery WebP/capture-upload/server storage confirmation, gameplay/mobile/reduced/mute/resize/parity/replay/typecheck/regression/docs checks vẫn pending; không tự debug/API/DB/ENV/Git/deploy/release hoặc gỡ mẫu cũ. Phần Admin draft pending ở đoạn trước đã hoàn tất bằng evidence này, các gate khác vẫn giữ.

<a id="admin-saved-filters-2026-10-06"></a>
<!-- log-meta: {"taskId":"admin-saved-filters-2026-10-06","features":["admin","content_admin","gallery"],"ids":[],"eventDate":"2026-10-06","updatedAt":"2026-10-07","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/content-admin-integration.md"} -->

## Ghi nhớ filter/search Admin — 06/10/2026

Founder yêu cầu giữ bộ lọc và search nếu có. Thêm hook `apps/web/src/components/admin/use-saved-admin-filters.ts` dùng localStorage namespace v1 theo userId/view, restore sau mount và persist ngay trong interaction; invalid JSON/storage bị chặn dùng defaults, không lưu credential/content/cursor. Kho `apps/web/src/app/(admin)/games/page.tsx` đổi sang shared state grade/region/skill/status, reset phụ thuộc atomic, chờ restore khi hiển thị bảng; metadata thành công mới bỏ lựa chọn hết hiệu lực. Giữ filter khi về từ edit/preview/reload và bấm Làm mới. Kho chưa có search nên không dựng search giả; picker `game-template-picker.tsx` nhớ search/category hiện hữu qua đóng/mở và điều hướng Tạo/Sửa/OCR, validate category theo catalog.

README/SETUP/owner bổ sung hướng dẫn, không sửa ENV hay gallery capture/cache contract. Không thay revision/placement/publish/live content. Không chạy debug/tests/typecheck/gallery/docs checks hoặc browser/API/DB verification theo AGENTS§27. Founder manual: đổi filter, vào edit/quay về, reload, mở lại picker, đổi tài khoản, metadata đổi/storage bị chặn còn pending; không tuyên bố đã nghiệm thu. Chỉ chỉnh working tree, không Git mutation.

<a id="admin-edit-station-order-2026-10-06"></a>
<!-- log-meta: {"taskId":"admin-edit-station-order-2026-10-06","features":["admin","content_admin","placement"],"ids":[],"eventDate":"2026-10-06","updatedAt":"2026-10-06","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/content-admin-integration.md"} -->

## Thêm thứ tự trạm vào form Sửa — 06/10/2026

Founder báo form sửa Thuyền thiếu thứ tự và yêu cầu mọi màn sửa được thứ tự. Sửa form chung `apps/web/src/app/(admin)/games/[id]/edit/page.tsx`: trường Thứ tự trạm trên bản đồ có label/help, nạp pathOrder/placementId từ GET; đánh dấu dirty, validate số nguyên≥1, gửi orderIndex khi đổi; blank/unchanged không sửa placement. Áp mọi mechanic/core/normal/boss đã có placement, không một nhánh riêng M4. Bank chưa gắn được hướng dẫn gắn trước, không tự thêm node.

GET `api/admin/games/[id]` dùng ORDERED_PLACEMENTS_CTE để trả ordinal đúng lớp/vùng như Kho/Game. PUT validate order, giữ origin/session/author; lock placement trước blueprint trong transaction cùng content revision. Helper game-placement chuyển vị trí theo peers cùng lớp/vùng, clamp cuối, tránh UNIQUE bằng slot âm tạm rồi chốt số dương; giữ placementId/blueprintId/isBoss/prerequisite/history, các lớp khác giữ thứ tự tương đối. Reject nhiều placement hoặc đổi lớp/vùng cùng reorder với thông báo rõ. Không thay catalog source, tự publish/đổi game live/thao tác Git/ENV. README/SETUP/owner bổ sung hướng dẫn.

Chưa chạy debug, tests, typecheck hoặc browser/API/DB verification theo chỉ đạo Founder mới AGENTS§27. Chưa sửa placement live để thử chức năng. Founder manual form/save/order/catalog còn pending; không tuyên bố server parity/regression PASS hoặc đã thay thứ tự Thuyền thật. Checks docs/log-policy cũng pending. Chỉ chỉnh working tree theo yêu cầu.

<a id="changelog-index-merge-repair-2026-10-06"></a>
<!-- log-meta: {"taskId":"changelog-index-merge-repair-2026-10-06","features":["documentation"],"ids":[],"eventDate":"2026-10-06","updatedAt":"2026-10-06","status":"closed","decisionStatus":"unknown","owner":"docs/documentation-policy.md"} -->

## Sửa index sau merge main vào develop — 06/10/2026

Founder yêu cầu compare nhanh main/develop và xử lý changelog-index trước, tìm giải pháp giảm conflict khi chuyển feature/bugfix. Checkout develop sạch khi bắt đầu; Git không có unmerged entries, nhưng index trong commit develop29b2015 chứa conflict markers và JSON parse lỗi dòng4. Main0ce3b31 index hợp lệ236 entries; develop chứa toàn bộ main và có2 commit riêng. CHANGELOG develop giữ nội dung Sông mới hơn; không lấy index main đè lên dữ liệu develop. Helper sinh lại index từ CHANGELOG hiện hành, loại conflict markers, giữ source-of-truth. Không sửa source gameplay hoặc merge/commit/push/stage.

Kiểm `pnpm docs:log -- --check`, `pnpm check:docs-log-reader`, `pnpm check:docs`, `pnpm check:docs-log-policy` và `git diff --check` PASS sau rebuild. Bàn giao working tree CHANGELOG + index. Founder đồng ý áp dụng cache index không track sau khi làm rõ cách tự sinh trên từng nhánh. Đã thêm ignore, bỏ index khỏi Git tracking bằng git rm --cached (giữ cache trên máy); check:docs tự rebuild rồi strict verify, query giữ auto rebuild, --check giữ strict read-only. README/SETUP/policy/navigator đồng bộ hướng dẫn. Regression bổ sung missing/corrupt/merge markers, đổi nhánh hai chiều/line ranges và invalid source vẫn fail. Không commit/push hoặc đổi nhánh/merge. Khi còn nhánh cũ track index, cần đưa thay đổi bỏ tracking này sang nhánh đó; việc merge lần chuyển đổi có thể báo modify/delete, giải quyết bằng giữ trạng thái untracked rồi sinh cache lại. Sau khi cả nhánh nhận thay đổi, index không còn là đầu vào Git merge. Feature/bugfix dùng branch và worktree riêng; conflict nội dung cùng dòng vẫn cần giải quyết có chủ đích. Kiểm triển khai PASS: docs-log-reader, docs, docs-log-policy; chạy actual check:docs với cache bị xóa (mô phỏng clean checkout), stale và conflict-markers đều tự repair rồi --check strict PASS. git check-ignore xác nhận cache ignored; diff --check working/staged PASS. Chỉ deletion khỏi tracking đang staged do git rm --cached; các sửa file còn working tree, chưa commit/push.

<a id="boss-grey-screen-2026-10-06"></a>
<!-- log-meta: {"taskId":"boss-grey-screen-2026-10-06","features":["gameplay_bugfix","addition_village","number_forest","practice"],"ids":["av_019","BossRun"],"eventDate":"2026-10-06","updatedAt":"2026-10-06","status":"open","decisionStatus":"none","owner":"docs/architecture/universal-practice-engine.md"} -->

## Boss Làng màn xám khi chuyển vòng/vào lại — 06/10/2026

Founder báo iPhone12 đang chơi boss Làng thì màn xám, không thao tác; mở lại boss vẫn lỗi, màn khác bình thường. Xác định lỗi source tái hiện bằng lifecycle Phaser4.2.1: ForestBossRunScene có saved context introSeen chuyển runCurrentRound ngay trong create; requestPractice kiểm isActive() trong CREATING=false, tự cancel mà không callback/chuyển scene. Coordinator không vẽ nền ở nhánh này nên Canvas trống. Saved context không có activeRun tiếp tục đi vào cùng nhánh khi reload. Đây là lỗi đã tái hiện bằng harness, chưa có trace thiết bị thật để loại trừ nguyên nhân khác trên iPhone.

Sửa shared practiceSession: CREATING chờ sự kiện create sau RUNNING; shutdown/thay request/cancel dọn listener để không chạy callback cũ. RUNNING giữ hành vi trực tiếp; paused/history-yield giữ cơ chế cũ. Không xóa profile/boss progress, không đổi payload/compiler/campaign, không tạo revision Admin mới vì sửa lifecycle runtime. Thay import Phaser type thành runtime để dùng constant chuẩn; test adapter dùng CREATING4 khớp engine cài đặt. Regression mới gọi actual boss coordinator/service cho Làng/Rừng, continuation sau vòng hoàn thành và readBossRun từ storage, giữ completed/pinned revision, once/shutdown/replacement và failure callback.

API công khai local `/api/learning/catalog?regionId=addition_village` đọc06/10 xác nhận boss av_019, immutable revision av_019_cms_import_v3, mechanic task_variant, rounds10/plays1. Không ghi Admin/API/DB hoặc đọc ENV. Fix dùng chung service gameplay, không đổi layout/art/default hay nội dung nên không invalidate ảnh gallery hoặc publish lại blueprint; form/compiler/preview cùng runtime giữ nguyên.

Kiểm chứng: `node scripts/check-boss-continuation.cjs`, `pnpm typecheck`, `pnpm check:addition-village`, `pnpm check:gameplay-bugs`, `pnpm check:template-gallery` PASS. `node scripts/check-practice.cjs` và `pnpm build:game` PASS. `pnpm check:docs`, `pnpm check:docs-log-policy` và `git diff --check` PASS; docs index đã rebuild. Founder manual iPhone12 chuyển hết các vòng, vào lại phiên đang chơi và hoàn thành boss/reward còn pending. Chỉ sửa working tree, chưa commit/push/deploy; cần triển khai bản Game sửa rồi Founder xác nhận trên thiết bị.

<a id="log-nene-newton-2026-10-05"></a>
<!-- log-meta: {"taskId":"log-nene-newton-2026-10-05","features":["landing","nene_newton","asset"],"ids":["00A","left_inner"],"eventDate":"2026-10-05","updatedAt":"2026-10-05","status":"open","decisionStatus":"active","owner":"docs/phases/phase-01-mvp-client/mockups/00A_home_landing.prompt.md"} -->

## Nene Newton — tích hợp preview đã duyệt, 05/10/2026

Founder duyệt tích hợp sau preview v3, nhấn mạnh kích thước phải bằng quả trên cây. HomeLandingScene chỉ nối `left_inner` vào NeneNewtonEffect; pure timeline và preloaded PNG/paw/FX/audio nằm trong shared registry, có prompt provenance. Giữ đối tượng táo gốc và kích thước lúc click, container riêng scale=1; vị trí theo tay, foreground paws thể hiện nắm và nâng. Vòng sao/đuôi cloud theo đầu, âm thanh dùng sceneSound chung; cancel khi resize/shutdown, pause theo scene/tab, hỗ trợ reduced-motion. Các quả khác giữ hành vi cũ.

Founder phản hồi hitbox hụt mép và Nene action nhỏ: thay hitbox default bằng rectangle bao thân quả, padding 24px/min88×104 và origin compensation; tạo sau setSize. Tăng canvas action294→350px, giữ baseline chân và vị trí táo trên cây; quả giữ kích thước cũ. Bổ sung domain check mép artwork +20px padding ở ba cỡ quả và action350px. Typecheck/domain PASS; Canvas visual/manual còn pending.

Founder yêu cầu tăng thêm một chút sau lần chỉnh350px: action350→370px (+5,7%), giữ baseline và kích thước táo độc lập. Typecheck/domain kiểm lại PASS; manual visual pending.

Kiểm chứng: game typecheck và build PASS. Domain test kiểm mọi frame ở 1920×1080, 1280×720, 932×430: display dimensions/texture/frame/origin không đổi, không teleport lúc click, cleanup và reduced-motion; PASS. Kiểm regression island-celebration PASS; asset PNG/audio phục vụ qua Vite HTTP 200. Không tự mở browser; Founder manual Canvas QA còn pending tại http://localhost:5174/. Landing không phải gameplay template nên không thay gallery cards. Bước kế tiếp: Founder xem trong game và phản hồi nếu cần chỉnh tư thế/nhịp.

<a id="four-gameplay-bugs-2026-10-05"></a>
<!-- log-meta: {"taskId":"four-gameplay-bugs-2026-10-05","features":["two_play_migration","curriculum","content_admin","gameplay_bugfix","practice","addition_village","number_forest","map_input","voice","drag_drop","gallery"],"ids":["02","03D"],"eventDate":"2026-10-05","updatedAt":"2026-10-09","status":"open","decisionStatus":"active","owner":"docs/phases/phase-03-grade1-expansion/four-gameplay-bugs-founder-review-2026-10-05.md"} -->

## Plan 4 lỗi lượt chơi, bấm trạm, nghe lại và kéo thả — Founder 05/10/2026

Founder yêu cầu plan trước khi làm: kiểm trạm Rừng/Làng để lượt tiếp không trùng, giảm 3→2 và default Admin 2; sửa đôi khi bấm trạm không vào (nghi bé/Nene che); thêm nút nghe lại; tổ chim/drag nhận mép và tap có animation tự bay như xe buýt. [Plan review tiếng Việt](phases/phase-03-grade1-expansion/four-gameplay-bugs-founder-review-2026-10-05.md) có trải nghiệm, evidence source, audit live/revision, chống trùng hữu hạn, chuyển tiến độ, asset reuse, gate và QA/docs. Môi trường không có Antigravity artifact native; mở Markdown trong editor, không giả lập artifact flags.

**Founder duyệt cả năm quyết định và yêu cầu làm ngay:** game thường ba lượt → hai/default hai, boss giữ riêng; không trùng khi còn đề trong miền hỗ trợ, hết miền mở vòng tránh đề vừa chơi và báo miền một đề; loa gỗ riêng/giữ mute; một đích chạm vật, nhiều đích chọn vật rồi đích; giữ lượt xác minh/completed/reward/history và publish sau preview/parity/chuyển tiến độ.

**Triển khai source:** default/validator Tạo–Sửa/OCR hai lượt; shared finite task bag theo chữ ký dữ kiện thay seed-only, history theo bé/trạm qua revision, memory fallback; map hit resolver thống nhất down/up, không phụ thuộc actor che, HUD/drag/locked guard và handoff deadline; canonical `audio_speaker` reuse sau kiểm asset (không generation), prompt hiện tại/hidden caption/mute/debounce/idle hint; hitbox edge-overlap và tap-flight có cancellation/reduced motion cho tổ chim, puzzle, single-target drag, ArithmeticAdventure và xe buýt. Retry/chấm giữ immutable revision cho cả hai vùng. Published revision thiếu policy vẫn giữ legacy3 cho tới khi publish revision mới; default2 chỉ dùng cho game mới. API/policy profile reconcile giữ ledger version2, 1/3→1/2 và 2/3→completed, guard thưởng lần đầu. Admin có audit + authenticated transaction clone policy-only revision, kiểm fingerprint/compiler/parity/publish contract và không đổi placement/history.

**Audit live đọc API local nguồn database:** Rừng19 placements =18 thường+1boss; Làng15 =14 thường+1boss. 32 trạm thường (18 explicit3 ở Rừng; Làng3 explicit3 và11 missing legacy default3), không có số lượt đặc biệt khác3. Boss nf_010/av_019 giữ plays1. Tổng này là evidence tại lần đọc, không là số cố định; apply luôn audit lại live. Audit lấy mẫu 2.048 seed của lần đầu chưa đủ yêu cầu; **đã được thay bằng miền đầy đủ ở lượt hoàn thiện bên dưới**, không còn là giới hạn engine hiện hành. Lịch sử guest đầy storage chỉ giữ memory tới reload.

| ID audit | Revision trước rollout | Phạm vi |
|---|---|---|
| nf_001 | nf_001_v1 | 3 → 2 |
| nf_002 | nf_002_v1 | 3 → 2 |
| nf_003 | nf_003_v1 | 3 → 2 |
| nf_004 | nf_004_v1 | 3 → 2 |
| nf_005 | nf_005_v1 | 3 → 2 |
| nf_006 | nf_006_v1 | 3 → 2 |
| nf_007 | nf_007_v1 | 3 → 2 |
| nf_008 | nf_008_v1 | 3 → 2 |
| nf_009 | nf_009_v1 | 3 → 2 |
| nf_011 | nf_011_v1 | 3 → 2 |
| nf_012 | nf_012_v1 | 3 → 2 |
| nf_013 | nf_013_v1 | 3 → 2 |
| nf_014 | nf_014_v1 | 3 → 2 |
| nf_015 | nf_015_v1 | 3 → 2 |
| nf_016 | nf_016_v1 | 3 → 2 |
| nf_017 | nf_017_v1 | 3 → 2 |
| nf_018 | nf_018_v1 | 3 → 2 |
| gm_1791143232059_lx25t | gm_1791143232059_lx25t_f68e8ed2-2e46-4df1-bf96-78d16f25afa2 | 3 → 2 |
| nf_010 | nf_010_v1 | Boss giữ riêng |
| av_001 | av_001_cms_import_v3 | 3 → 2 |
| av_002 | av_002_cms_import_v3 | 3 → 2 |
| av_005 | av_005_cms_import_v3 | 3 → 2 |
| av_009 | av_009_cms_import_v3 | 3 → 2 |
| av_010 | av_010_cms_import_v3 | 3 → 2 |
| av_012 | av_012_cms_import_v3 | 3 → 2 |
| av_008 | av_008_cms_import_v3 | 3 → 2 |
| av_014 | av_014_cms_import_v3 | 3 → 2 |
| av_015 | av_015_cms_import_v3 | 3 → 2 |
| av_016 | av_016_cms_import_v3 | 3 → 2 |
| av_018 | av_018_cms_import_v3 | 3 → 2 |
| gm_1791164087332_80h4j | gm_1791164087332_80h4j_v1 | 3 → 2 |
| gm_1791153491366_3qe0k | gm_1791153491366_3qe0k_v1 | 3 → 2 |
| gm_1791165091400_l4bal | gm_1791165091400_l4bal_v1 | 3 → 2 |
| av_019 | av_019_cms_import_v3 | Boss giữ riêng |

**Kiểm chứng:** `pnpm check:gameplay-bugs` PASS (bag/exhaustion/revision/fallback, semantic dedup, hitbox scaled/nearest không auto-solve, map actor/HUD/drag, loa current prompt/hidden/debounce/lifecycle, flight deadline/once/cancel/reduced, PostgreSQL policy-only immutable migration/conflict/idempotency/guards và 1/3/2/3/owner/no duplicate reward). `node scripts/check-sorting.cjs`, `pnpm check:addition-village`, `node scripts/check-admin-replay.cjs`, `pnpm check:teacher-forms`, `pnpm check:template-gallery` PASS. Web typecheck PASS; `node scripts/check-practice.cjs` PASS (2.560 seed, scene practice-only zero currency, legacy summary/retry và cold asset audit). Các fixture được cập nhật theo animation bất đồng bộ và contract practice hiện hành. `pnpm check:docs`, `pnpm check:docs-log-policy` và `git diff --check` PASS; index đã rebuild.

**Rollout còn pending, không tuyên bố đã hoàn thành live:** API ghi Admin trả401 khi không có phiên, chưa có new revision ID/publish thật hoặc xác nhận API hai lượt. Đã hỏi Founder chọn cho phép thao tác phiên Admin qua UI (không browser test) hoặc tự áp dụng nút đã chuẩn bị; chưa nhận phản hồi. Không đọc ENV/cookie/token hay bypass auth. Preview Canvas, desktop/mobile, nghe lại/mute và ảnh gallery thực tế vẫn Founder QA pending; source fingerprint đã invalidate ảnh cũ nhưng chưa capture/upload ảnh mới. Global typecheck gặp5 implicit-any ở file `neneNewton.ts` thuộc công việc khác đang có trong workspace, giữ nguyên không sửa. `pnpm check:voice` PASS, gồm current replay/mute/voice-zero/idle priority và voice config/deadline/cache/publish lifecycle. Fixture texture claims được cập nhật theo contract LRU hiện hành (asset shared không còn consumer được phép evict), không sửa production texture service.

**Founder yêu cầu hoàn thiện một lần phần chống trùng, không giảm yêu cầu:** thay sampled catalog bằng `practice-space.ts` đầy đủ theo cấu hình từng mechanic; rank/unrank BigInt, tổ hợp/hoán vị/đếm nhánh và tích miền boss. Chữ ký bỏ biến cosmetic/unused; boss chỉ tính câu con được chọn. Descriptor v3 giữ decimal rank + immutable revision; v1/v2 không đổi để retry/chấm lịch sử. Permutation prefix lưu gọn, giữ đề đã dùng qua revision, chỉ mở vòng khi thật sự hết miền và tránh đề vừa chơi ở đầu vòng. Scene dùng `requestPractice`, tìm lịch sử trả quyền render mỗi128 ứng viên và hủy callback khi rời scene; miền lớn chọn cực trị đã hết và bị thu hẹp có kiểm bao phủ trực tiếp. Admin validate đếm miền chính xác và báo cấu hình một đề. API kiểm rank/revision, không nhận run trộn đề. Không đổi completed/thưởng/cấu hình số lượt hoặc ghi live trong lượt này.

**Tình trạng khi Founder yêu cầu dừng:** phần exact-domain đã có trong working tree, thay seed sampling bằng rank/BigInt và lịch sử hoán vị gọn. Đã mở thêm các biên compiler cho phép mà PRNG cũ bỏ qua (0, toán hạng lớn, toàn sức chứa xe buýt, ngày/tuần đầy đủ). Miền hiện tại đếm được **640.902 đề của32 trạm thường** từ catalog database Rừng19/Làng15, ID/revision bảng trên giữ nguyên. Audit liệt kê các miền này đã đi hết, nhưng lần đó bộ test tổng dừng vì fixture oracle dùng sai profile; fixture đã sửa. Khi gửi lệnh dừng, tiến trình kiểm đã kết thúc trước đó với exit0: **full audit640.902 đề PASS**. Không chạy tiếp sau yêu cầu stop. Bộ oracle/profile chạy riêng sau sửa fixture PASS (33 profiles, biên toán hạng/xe buýt, miền1.192.052.400, vượt2.048, compact history/revision/cycles/single/future). Sau đó có tinh chỉnh chữ ký câu đếm hình trong boss; bộ oracle/profile riêng sau tinh chỉnh cũng đã kết thúc PASS; full audit trước tinh chỉnh PASS, tinh chỉnh chỉ ảnh hưởng câu boss đếm hình. `pnpm typecheck`, `pnpm check:gameplay-bugs`, `pnpm check:addition-village`, `node scripts/check-practice.cjs`, `node scripts/check-admin-replay.cjs` đã PASS trước tinh chỉnh cuối; không tuyên bố typecheck lại sau đó. Typecheck Nene của task khác hiện đã được sửa, không nhận là thay đổi bugfix này.

**Founder yêu cầu stop do thời gian/phức tạp:** đã dừng công việc; khi thu hồi tiến trình kiểm, các tiến trình đã kết thúc PASS; chưa nghiệm thu phần chống trùng cuối, chưa publish/deploy, chưa new revision hai lượt hoặc ảnh gallery thật. Giữ nguyên working tree để review/tiếp tục khi Founder yêu cầu; không commit/push hoặc hoàn nguyên thay đổi. Manual Canvas/mobile, Admin rollout và typecheck sau tinh chỉnh cuối còn pending. Bản đầu16.914 đề từng PASS thuộc phạm vi hẹp hơn, không dùng làm bằng chứng cho toàn miền hiện tại.

**File chính của task:** shared `gameplay-policy.ts`, `practice.ts`, `practice-space.ts`, `practice-variety.ts`, `remediation.ts`; game models `regionPath.ts`, `journal.ts`, `sortingPractice.ts`, services `api.ts`, `audio.ts`, `practiceSession.ts`, scenes WorldMap/Lesson/TapCount/PuzzleGate/SortingEggs/Phase3Games, shared UI `levelRequirements.ts`, `placeGesture.ts`, `dropGeometry.ts`, `flyToTarget.ts`, `arithmeticAdventure.ts`; Web forms games/new, games list, validate/complete-level routes, `game-store.ts`, `extreme-campaign.ts`, migration service/route/control, `learning-validation.ts`; scene campaign/Victory/ForestBossRun request lifecycle; `scripts/check-practice-exact.cjs`, `package.json` và regression scripts tương ứng. `HomeLandingScene.ts`, `loadingAssets.ts`, Nene Newton code/art/audio là thay đổi khác trong working tree, không đưa vào phạm vi bugfix này.

Owner spec cập nhật [practice engine](architecture/universal-practice-engine.md); root README/SETUP và Phase3 README thêm hướng dẫn, plan Founder review giữ nguyên nội dung đã duyệt. `.env.example` không đổi; không browser test/Git mutation. Bước tiếp theo: authenticated Admin preview/publish, kiểm catalog/profile/revision và server batch gallery, Founder manual QA. Chỉ ghi evidence mới tại mục này.

**09/10/2026 — Founder tiếp tục yêu cầu mọi trạm2 lượt và SGK tùy chọn:** phạm vi mới mọi trạm thường lớp1 ở mọi đảo, bao gồm cấu hình lượt riêng khác2; boss giữ riêng. Sau khi xem lỗi nút Áp dụng, Founder xác nhận đây là game hỗ trợ học, không cần bám sát SGK; mapping/đối chiếu trở thành tùy chọn cho Tạo/Sửa/OCR/preview/publish. Quyết định này thay gate SGK bắt buộc và giới hạn Rừng/Làng trong nội dung lịch sử phía trên; không thay compiler toán học, proof chơi thử đúng revision, quyền/origin, immutable history hoặc release/progression.

| Hạng mục / nguồn chuẩn | Nơi dùng và thay đổi | Tiêu chí / cách kiểm |
|---|---|---|
| Số lượt / practice engine | Migration UI/API/service mọi vùng; profile reconcile mọi đảo; defaults client/Admin đã2 | Đề/đáp án/reward/extension/placement/history giữ nguyên; fingerprint/CAS, lỗi rollback toàn bộ, rerun không tạo revision thừa; 1/3→1/2, verified2/3→completed không thưởng lặp |
| SGK tùy chọn / content-admin-integration | requirePublishable, Tạo/Sửa, preview PATCH, OCR review và thông tin curriculum/Kho | Không mapping hoặc node chưa verified vẫn publish sau proof; node sai lớp/vùng vẫn lỗi; bỏ liên kết tạo revision mới, giữ lớp/audio/history; không tự verified |
| UI/UX Admin / shared workflow | Migration độc lập bộ lọc, preflight chỉ rõ ID/revision/lỗi, giữ audit khi apply lỗi; OCR chọn đảo riêng và Không liên kết SGK | Nút chỉ áp dụng khi preflight đạt; thông báo có cách Kiểm tra lại, aria alert/status; source review toàn luồng, Canvas/browser/mobile thực tế pending |
| Quy tắc cho task sau / AGENTS§4 và owner | MASTER_PLAN, Phase2 CMS/README, Phase3 integration, practice engine, plan liên quan, root README/SETUP | Không quay lại gate SGK bắt buộc từ tài liệu lịch sử; chỉ khai báo SGK đã xác minh; không thêm ENV |

**Nguyên nhân đã xác định từ source:** migration cũ gọi requirePublishable để tái kiểm curriculum của bài đã published, trong khi inspect không preflight gate này; một node chưa verified làm transaction rollback và báo chung không có ID. Cũ chỉ query Rừng/Làng. Sửa policy-only clone đúng active published revision, giữ mọi field policy hiện có, compile/parity; inspection có blocker và transaction đọc kết quả trước COMMIT. requirePublishable nay bỏ gate SGK theo chỉ đạo mới, vẫn compile và yêu cầu proof đúng revision/runtime theo flow hiện hành. Không tự bật curriculum verified.

**Audit API công khai local trong lượt này (không browser/cookie/ENV):** `/api/learning/catalog` source database: Rừng19=18 thường3+1boss; Làng15=14 thường legacy3+1boss; Sông14=13 thường2+1boss; Thành phố17=16 thường2+1boss; Núi0. Tổng65 placements,61 trạm thường;32 cần chuyển,29 đã2,4boss giữ riêng. IDs/revision32 trạm cần chuyển trùng bảng audit lịch sử bên trên tại lần đọc này. Đây là snapshot kiểm tra, apply luôn inspect fingerprint mới; chưa có authenticated mutation hoặc revision mới thật trong lượt này.

**Đã kiểm / pending:** `pnpm check:gameplay-bugs`, `pnpm check:optional-curriculum`, `pnpm check:teacher-forms`, `pnpm check:template-gallery` (mock200 mẫu), `pnpm typecheck`, `pnpm check:docs`, `pnpm check:docs-log-policy` và `git diff --check` PASS. Migration/SGK optional dùng PostgreSQL in-memory, không DB/R2 thật. Review source bổ sung giữ mapping cũ khi curriculum chưa tải hoặc node cũ không còn trong danh sách; chỉ lựa chọn Không liên kết mới xóa mapping. Rollout32 revision cần phiên Admin author/publish, rồi xác nhận API nhận2; đã gửi lựa chọn cho phép thao tác tab Admin hoặc Founder tự bấm nút. Founder nhắc lại yêu cầu2 màn/lượt trong một trạm; kiểm lại API công khai: Rừng18/Làng14 vẫn3, Sông13/Thành phố16 đã2. GET Admin migration không có phiên trả401; chưa có quyền browser rõ ràng để áp dụng, không bypass auth. Browser chỉ thao tác khi Founder cấp quyền rõ ràng ở task hiện tại theo AGENTS§8. Manual form/Canvas/mobile và ảnh gallery thực tế vẫn pending; không tuyên bố đã publish/chụp ảnh. Không đọc ENV/session secret, không Git mutation hoặc deploy. Bộ check-phase2-integration cũ có fixture MFA lỗi đã biết ở owner Phase2; cập nhật đúng assertion SGK để không giữ gate cũ, không nhận full suite đã PASS.

**09/10/2026 08:31 (Asia/Ho_Chi_Minh) — Đã áp dụng2 lượt vào catalog thật sau Founder cho phép tab Admin:** dùng đúng tab `/games` đang đăng nhập, không lấy cookie/token/ENV. Bấm Kiểm tra nhận65 placements/32 cần chuyển, không blocker; bấm Áp dụng2 lượt cho32 trạm thường. UI server-confirm **đã lưu và xuất bản32 revision**, còn0 trạm cần chuyển. Không còn lỗi gate SGK ở thao tác này. Đây là thao tác authoring đã được cho phép, không browser test gameplay.

**Đối chiếu API sau publish:** bốn GET public catalog tại localhost:3000 đều200/source database, **61/61 trạm thường playsRequired=2**: Rừng18/18, Làng14/14 (32 revision mới có hậu tố `_two_plays_`); Sông13/13 và Thành phố16/16 đã2 giữ revision hiện hành. Bốn boss vẫn plays1: nf_010/nf_010_v1, av_019/av_019_cms_import_v3, gm_1791231218376_athx1/gm_1791231218376_athx1_v2 và gm_1791422760499_h3cjx/gm_1791422760499_h3cjx_1a796d3e-2b14-4a89-9cc4-f784ab839bb5. [Snapshot ID/revision/order/policy sau chuyển](phases/phase-03-grade1-expansion/reports/two-play-migration-catalog-2026-10-09.json) lưu capturedAt01:31:01Z; [ảnh xác nhận Admin](phases/phase-03-grade1-expansion/reports/two-play-migration-admin-2026-10-09.png). Không đổi placement/payload/đáp án/reward; transaction giữ immutable history/policy version2, source parity và các regression đã ghi ở trên. Không đọc/chỉnh hồ sơ thật nên chuyển tiến độ người dùng thật chưa manual QA; profile reconcile đã có tests verified1/3,2/3/no duplicate reward. Client nhận revision mới sau tải lại bản đồ/revalidate snapshot.

**Bàn giao hiện hành:** rollout số lượt đã hoàn tất trên backend mà Admin local đang dùng; không suy ra đã deploy mọi môi trường. Manual Canvas/game/mobile, form SGK tùy chọn và ảnh gallery thực tế vẫn pending Founder; UI hiện có thông báo gallery chưa đủ ảnh đúng revision, giữ ảnh cũ. Không mở game/capture batch ảnh ngoài phạm vi quyền thao tác migration; không Git commit/push/deploy. Bước pending32 revision trong các đoạn trước là lịch sử trước lần áp dụng này.

<a id="dynamic-island-catalog-workflow-2026-10-05"></a>
<!-- log-meta: {"taskId":"dynamic-island-catalog-workflow-2026-10-05","features":["documentation","addition_village"],"ids":[],"eventDate":"2026-10-05","updatedAt":"2026-10-05","status":"closed","decisionStatus":"active","owner":"docs/documentation-policy.md"} -->

## Số trạm Admin động và ví dụ luồng tiếp Phase 3 — 05/10/2026

Founder làm rõ 19→12→15 do thêm/bỏ game và thay đổi trong Admin; số log/plan chỉ tham khảo. Đã thêm AGENTS §26, owner policy về kiểm database/Admin/API live đúng lớp/vùng/trạng thái/revision, phân biệt số placement publish với tổng nội dung biên tập và snapshot. Cập nhật tuyến navigator/router/index, nhãn Làng/phase/plan tương ứng; bảo toàn bảng lịch sử, không chỉnh nội dung game. Owner policy có ví dụ tiếng Việt và Mermaid cho lệnh “kiểm tra và làm tiếp Phase 3”, giao bình thường rồi AI đọc theo task/gate, kiểm nguồn, thực hiện và Founder manual QA.

Chưa truy vấn database/live Admin trong task docs; không khẳng định số trạm hiện tại. Yêu cầu này là cập nhật quy trình và ví dụ, không phải resume Phase3. Không browser/ENV thật/Git mutation hoặc gameplay/publish. `pnpm check:docs`, `pnpm check:docs-log-policy`, `pnpm check:docs-log-reader` PASS; checker docs đã mở rộng kiểm rule 26, README/SETUP dẫn đúng quy trình. Không thêm Markdown mới hoặc thay ENV.

<a id="documentation-reorganization-2026-10-05"></a>
<!-- log-meta: {"taskId": "documentation-reorganization-2026-10-05", "features": ["documentation"], "ids": [], "eventDate": "2026-10-05", "updatedAt": "2026-10-05", "status": "closed", "decisionStatus": "active", "owner": "docs/documentation-policy.md"} -->

## Tái tổ chức docs — Founder duyệt triển khai, 05/10/2026

Founder đồng ý toàn plan, gộp/xóa 8 stub + 7 nguồn, và index/helper đọc log. Phase3 tạm dừng; không publish Admin hoặc tiếp tục gameplay. Ảnh/prompt kho cũ phải audit rồi trình danh sách cụ thể để Founder xác nhận.

Owner/route: docs README, router, navigator, policy, lockfile; nguồn cũ giữ lịch sử có nhãn. Đã gộp nguồn Phase3/Làng/performance, giữ heading/body/ID và mapping/hash; 8 report chuyển hướng và 7 nguồn dư được loại sau kiểm coverage. Lộ trình 64/110/111 là lịch sử, Làng/Sông 15 theo Founder; chưa xác minh lại live Admin/API trong task docs.

Helper/index: tự sinh metadata/hash/range, tìm feature/ID, giới hạn excerpt, legacy chưa rõ ngày/status không suy là hiện hành; open/active liên quan không bị limit/since bỏ. Index stale/corrupt được kiểm và rebuild; helper không đọc ENV thật hoặc browser. Helper regression/docs freshness/links/coverage PASS. Metadata index sinh tự động, helper chỉ trả phần khớp; không coi bản lịch sử unknown là trạng thái hiện tại.

Audit 293 ảnh/220 prompt phát hiện 23 version cũ. Founder xác nhận 13 cặp cụ thể: đã chuyển reference/prompt còn cần, kiểm registry current path, backup/hash rồi dọn 13 ảnh +13 prompt; giữ 4 tile Sông đang có registry/revision dependency và 6 sheet NPC cần đối chiếu lineage/future. [Cleanup manifest](asset-version-cleanup-manifest.json), [audit CSV](asset-version-cleanup-review-2026-10-05.csv). Markdown trước triển khai349, sau gộp docs336, sau cleanup323 (207 prompt); không mất skill/license/future plans. `pnpm check:docs`, `check:docs-log-policy`, `check:docs-log-reader`, `check:template-gallery` và `check:region-map-art` PASS; native seam V5 vẫn0. Gallery fingerprint tự invalidate do public asset inventory đổi, ảnh thật/R2/Canvas chưa được chụp hoặc QA trong task này. Không ENV thật/Git mutation/deploy/DB publish. Bước tiếp chỉ khi Founder yêu cầu: resume Phase3 từ đúng handoff, hoặc audit sâu 10 dependency giữ lại; không tự xóa chúng. [Plan](documentation-reorganization-founder-review-2026-10-05.md), [migration map](documentation-migration-map.json).

<a id="subtraction-river-current-handoff"></a>
<!-- log-meta: {"taskId": "subtraction-river-current-handoff", "features": ["subtraction_river"], "ids": ["sr_001", "sr_002", "sr_003", "sr_004", "gm_1791219651623_eimto", "gm_1791220748940_qw86l", "gm_1791226130078_gmiph", "gm_1791227619931_g0jtl"], "eventDate": "2026-10-05", "updatedAt": "2026-10-07", "status": "open", "decisionStatus": "active", "owner": "docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md"} -->

**07/10/2026 — Bổ sung Hải Ly vỗ tay, bàn giao Founder deploy PROD:** Founder yêu cầu thêm ngay phần clap còn thiếu, báo đã thấy game hiện và tự deploy sau khi bổ sung; không yêu cầu AI tiếp tục probe PROD hoặc deploy. Tạo asset mới bằng built-in image_gen tham chiếu canonical boss_subtraction_beaver (không mockup): áo teal hai nút vàng, khăn cam, lông nâu/bụng kem/đuôi bè giữ identity; sheet1774×887 có open/closed637×831, baseline chung. PNG gốc copy nguyên, sidecar lưu exact prompt/provenance; không sửa boss gameplay asset cũ. Registry key boss_subtraction_beaver_clap; islandCelebrationFor map đúng actor từ review_manifest/campaign; Victory preload và popup dùng pipeline chung, nhịp180ms/repeat15 hữu hạn, reduced pose closed tĩnh. Giữ firstCompletion/childId/reward/history/seen; không reset marker để chúc mừng hồi tố. Không sửa blueprint/placement/revision nội dung Admin vì chỉ thay visual của popup thưởng dùng chung.

Files: asset PNG + prompt sidecar + shared asset-manifest; models/islandCelebration.ts; scripts/check-island-celebration.cjs; celebration/delivery owner, README/SETUP và log này. Test mở rộng cả3 boss Rừng/Làng/Sông, frame đổi thật/pose reduced, review actor và campaign identity, once/child, wrapping/CTA/input, resize/audio/teardown. Check-island-celebration, Game/Web typecheck, template-gallery mock200mẫu, docs/log-policy PASS. Kiểm PNG thật RGBA/alpha, equal bounds/baseline và toàn pixel alpha>16 nằm trong frame PASS. Build Game/Web PASS trong bản sao không ENV thật; chỉ cảnh báo chunk size/cache/Node đã biết, không compile error. Gallery live visual fingerprint tự invalidation theo source/manifest; popup không xuất hiện trong default mini-game thumbnail, không đổi default hoặc chụp ảnh bằng browser. Gallery PROD current/index chưa xác minh độc lập; Founder báo game hiện, không suy ra số trạm/revision/ảnh live từ thông báo đó.

Phần clap source/art đã hoàn tất, thay gate thiếu clap ở các ghi chú lịch sử phía dưới. Founder manual mới cho animation/âm thanh sau deploy còn pending; manual Sông trước đó vẫn giữ. Không mở browser, đọc ENV, thao tác Git/DB/API/publish hoặc deploy trong lượt này. Bàn giao để Founder deploy Web trước Game cùng source; không thêm ENV hay yêu cầu migration nội dung cho thay đổi clap.

**07/10/2026 — Rà soát trước release PROD sau Founder manual Sông:** Founder xác nhận đã manual test phần Sông xong trong chat; ghi nhận sign-off này cho bản local đã xem, không tự suy thiết bị/ID/revision hoặc PROD đã nghiệm thu. Source audit phát hiện lỗi tương thích sau bỏ quyền riêng: saveFamilyProfile/syncProfileWithBackend serialize nguyên profile, khiến cache/response cũ còn earlyUnlockedRegions bị POST API từ chối. Đổi cả hai request thành allowlist trường hồ sơ; giữ childId/avatar/nickname/fullName/Vượt cấp, không gửi tiến độ/thưởng/quyền cũ. Regression account dùng hồ sơ cũ chứng minh cả hai write bỏ trường cũ và save Vượt cấp thành công; không đổi blueprint/revision/gameplay/art.

Sửa harness lỗi thời: teacher-forms bỏ count58 cứng, kiểm unique ID và toàn59 form, kiểm mode R02 mới + historical group; addition-village cập nhật Canvas/mock helpers, completion gesture cần press-release, canonical held-apple assets, S03 interactive transfers với flight2×240ms, kích thước NPC220 với tolerance, legacy river fixtures và lotus deadline. Không đổi runtime để khớp test cũ. Files: services/api.ts, scripts/check-family-account.cjs/check-teacher-forms.cjs/check-addition-village.ts; owner delivery/README/SETUP và nhật ký.

Build Game/Web PASS trong bản sao source tách biệt, không chứa ENV thật, dùng dependencies đã cài; lần đầu thiếu seed JSON do bản sao bỏ docs, bổ sung docs rồi cả hai build PASS. Không phải build xác minh ENV PROD. Game cảnh báo chunk>500kB, Web cảnh báo cache big-string/Node experimental; không lỗi compile. Typecheck Game/Web, family-account, teacher-forms, subtraction-boss, region-map-publication/snapshot/authoring, map-management, practice-exact (624956 normal tasks), island-celebration và template-gallery mock PASS. check:addition-village cuối cùng PASS: S03 tương tác110 case, gift/story/held basket và9 miền exact; generic river fixtures giữ historical modes rõ ràng và thêm current lotus normal/reduced/deadline, boss fixture10 câu không tăng thành11 khi thêm R09. Không coi fixture historical là coverage mọi mode mới. check:docs/check:docs-log-policy PASS.

**Điểm chưa chốt release:** (1) Hải Ly chưa có clapAsset/frame vỗ tay canonical; islandCelebrationFor chỉ map clap cho Rừng/Sư Tử, modal Sông dùng fallback celebrate. Đây là thiếu mỹ thuật so với AGENTS§23/delivery dù chơi được; không coi test celebration Rừng/Làng PASS là đã có Hải Ly clap. (2) Chưa xác minh schema/map-head/placements/immutable revisions/release/gallery/config auth-origin ở PROD. Ba GET công khai không cookie tới admin-math-lands.vercel.app (map-availability Lớp1, region-map/catalog Sông) thất bại URLError từ môi trường kiểm, không đọc được số trạm/revision thật; không kết luận API PROD hỏng từ lỗi kết nối này. Không đọc ENV, gọi Admin mutation/migration/seed, mở browser, Git hoặc deploy. Cần release Web trước Game cùng bộ source, giữ dữ liệu/history; nếu DB PROD riêng phải chuyển nội dung đã duyệt bằng flow Admin có provenance. Owner thêm checklist môi trường và rollback. Smoke PROD/recheck lưu Vượt cấp với hồ sơ cũ sau fix vẫn cần kiểm thực tế.

**07/10/2026 — Bỏ cấu hình “Mở Sông cho bé” theo Founder:** Không có yêu cầu trực tiếp thêm công tắc riêng. AI diễn giải quá mức “Hoàn tất và mở Sông trước” và phản ánh “mở khóa gia đình rồi mà Sông chưa mở”, đồng thời biến định hướng quyền mở sớm chung thành ngoại lệ chỉ Sông. Đây là lỗi quyết định thiết kế/tích hợp, không phải yêu cầu Founder sai. Gỡ row FamilySettings và lựa chọn CharacterSelect, field/type/validator/payload API và nhánh quyền riêng WorldMap/regionPath/backend river-access; giữ Vượt cấp chung, progression, auth owner/childId và release/published-map/pool gate. Trường cũ inert, bỏ khi lưu hồ sơ thông thường; POST trường cũ bị từ chối để không báo thành công giả, không tự chuyển thành Vượt cấp hoặc sửa completed/thưởng. Không migration/DB/API/browser thật. UX từ source: Cài đặt gia đình còn một quyền Vượt cấp, các hàng được reflow; tạo nhân vật không thêm lựa chọn tên đảo. Các chỉ dẫn cũ về earlyUnlockedRegions bên dưới là lịch sử đã bị quyết định này thay thế. Files: FamilySettingsScene/CharacterSelectScene/WorldMapScene, regionPath, services/api, shared-types index/profiles, river-access/game-store, hai child-profile API; AGENTS§21, shared workflow, delivery/Founder plan/FULL_SCREEN_FLOW, README/SETUP. Game/Web typecheck, check:family-account, check:subtraction-boss, check:template-gallery (mock,200 mẫu), check:docs và check:docs-log-policy PASS. Gallery không đổi mẫu mini game vì chỉ sửa settings/tạo hồ sơ/quyền; không chụp ảnh mới. Founder Canvas/thiết bị và tài khoản thực tế pending. Bổ sung quy trình: đối chiếu policy chung trước thêm config; tên đảo là phạm vi xử lý, không tự suy toggle/quyền riêng.

**07/10/2026 — Manager chung theo lớp và sửa reveal mở bằng gia đình:** Sidebar `/maps` → chọn lớp1–5 → card map/trạng thái/publish-close → detail `/maps/<grade>/<region>`. Metadata/counts từ Admin DB theo lớp; Rừng/Làng/Sông1 có capability, chưa triển khai hoặc lớp chưa đăng ký không giả map/publish. Legacy preview dùng canonical nền/layout client và validator readonly preset riêng ở cả Web/frame (không áp validator mặt cầu Sông hoặc prefix mới lên asset/layout Rừng cũ); Sông giữ editor immutable/CAS. Release control additive riêng, Admin-auth/audit/CAS/grade scope/compiler/boss, close giữ history/published pointer/game/profile; API catalog/map và client availability tôn trọng đóng, không seed-resurrect. Nguyên nhân thiếu reveal Sông: nhánh `revealRiverIsland` chỉ fade+sparkle, ghi seen trước hoàn tất, không gọi reveal mây/khóa đã có của Làng. Thay bằng shared additionReveal cấu hình gray/name Sông, marker v2 child+grade+region ghi sau complete, chờ overview/fade, queue catalog/availability tới hết reveal; reduced/mute/shutdown giữ contract. Không thao tác browser/DB/API thật/publish/deploy. Files: map-management/control libs/API/list/detail/sidebar, region-map GET/editor/preview, public availability/catalog/map reader, schema.sql, shared presets, regionPath, gameApi, WorldMapScene, RegionMapPreviewScene/additionReveal, regression scripts/package command và docs liên quan. Game/Web typecheck, check:map-management (cả publish hợp lệ, close, wrong grade, future capability, CAS và preset preview), region-map-publication/snapshot (Admin close override) và template-gallery mock PASS; shared reveal lifecycle (thêm identity Sông/complete/shutdown/reduced) PASS trong addition suite, suite đầy đủ bị chặn ở DragDropScene test mock thiếu game.canvas, ngoài phạm vi map. check:docs/check:docs-log-policy PASS. Founder Admin/live publish-close, actual thumbnails và Canvas/device/reveal QA pending.

**07/10/2026 — Ghi quy trình tránh lặp lỗi path/bounds theo Founder:** Owner shared workflow bổ sung7 bước: nguồn chuẩn + implementation đảo đã nghiệm thu → bảng phần chung/phần được khác → tiêu chí trước sửa → shared helper/component → kiểm biên/hồi quy → Founder QA/report đúng bằng chứng → cập nhật owner/log. Có ma trận empty/short/long, input/focus/seam, resize/catalog và preview/client. AGENTS§22, router và docs index dẫn trực tiếp quy trình để tuyến đọc ngắn không bỏ bước đối chiếu. Chỉ sửa docs/rules, không gameplay/Admin/API/publish/ENV/Git/browser. Files: `docs/phases/shared-asset-screen-workflow.md`, `AGENTS.md`, `router/AGENTS.md`, `docs/README.md` và nhật ký này. check:docs và check:docs-log-policy PASS.

**07/10/2026 — Sửa preview kéo quá trạm cuối và phân tích lỗi triển khai:** RegionMapPreviewScene dùng `max(panelWidth*3,lastStationX+tailBuffer)-viewport`, nhầm phạm vi kiểm seam với tuyến review; WorldMapScene đã clamp theo extent trạm. Thay bằng shared mapPathExtent/mapPathScrollLimit, regionPath client dùng cùng extent. Thêm regression tuyến0/1/14/23, viewport540/1080/1920/2560, clamp far-drag và shrink/reorder. Nguyên nhân path màu sai: tự thêm palette3 lớp ở riverMapTrail thay vì đối chiếu connector Rừng/Làng; nguyên nhân scroll: preview/canonical runtime dùng công thức riêng và thiếu kiểm cuối tuyến. Không có bằng chứng docs bị mất vì tối ưu đọc; thiếu bước đối chiếu implementation và UX acceptance. Bổ sung AGENTS§22/shared workflow để bắt buộc đối chiếu style/bounds, phân biệt nền lặp với quyền kéo. Files: shared region-map, regionPath, RegionMapPreviewScene, authoring check và owner/docs. Game typecheck, check:region-map-authoring, check:template-gallery (mock), check:docs và check:docs-log-policy PASS; không browser/live publish, Canvas QA pending Founder.

**07/10/2026 — Founder chốt màu path đồng nhất:** Bỏ ba lớp đường kem/vàng sáng của Sông; connector Sông preview/client lấy cùng `PATH_TRAIL_STYLE` (nâu #9A5B3A, alpha0.7, width7) với Rừng/Làng. WorldMapScene cũng đọc constant để tránh lệch các đảo; giữ tọa độ/cao độ/độ cong khác nhau. Bổ sung AGENTS§22 và shared workflow quy tắc màu/nét canonical, không ép background cùng màu. Files: `pathTrailStyle.ts`, `riverMapTrail.ts`, `WorldMapScene.ts`, `RegionMapPreviewScene.ts`, AGENTS, shared workflow, delivery contract, README/SETUP. Game typecheck, check:docs và check:docs-log-policy PASS; Founder manual Canvas/thiết bị pending, không browser/publish revision/live API trong lượt sửa màu.

**07/10/2026 — Founder yêu cầu Bản đồ đảo riêng, review/publish và tuyến cao thấp:** Sidebar có Bản đồ đảo `/maps/subtraction_river`, bỏ link map khỏi SGK, URL cũ redirect. Thay editor tọa độ/mã nền/lưu nháp bằng Canvas review và một nút xuất bản; GET trả preset/review gate, nút chủ động save immutable draft rồi publish với CAS/fingerprint và xác nhận review. Giữ lịch sử/revision Admin; không đổi map published thật trong lượt source. Preset V5 nhịp600–720px, đường nối cong kem/viền nâu dùng helper chung WorldMapScene/RegionMapPreviewScene, node/bảng tên/actor canonical giữ nguyên, preview trail cull viewport và cleanup. Typecheck Game/Web, check:region-map-publication PASS; check:region-map-authoring cập nhật expected geometry theo preset mới và kiểm biên độ. Gallery check bị chặn lúc load module `./template-gallery-error` trong harness, chưa chạy assertions; không sửa ngoài phạm vi. Founder Canvas/mobile/gallery QA và publish revision thật còn pending, chưa có browser quyền lượt này. Files: map editor/preview, Admin layout/curriculum/maps routes, region-map GET, shared region-map preset, riverMapTrail, hai scene map, authoring check, README/SETUP và hai contract Admin/Sông.

**07/10/2026 — Làm rõ thao tác xuất bản bản đồ trong Admin:** Bảng đầu trang hiển thị map đã publish, số game thường/boss và snapshot server từ cùng `readPublishedRegionMap` của client API; lỗi reader báo chưa đọc được, không suy ra chưa publish. Thêm điều hướng Lưu → Xem thử → Xuất bản, đưa preview trước xác nhận QA, sửa thông báo chưa xuất bản cố định và lỗi nạp cấu hình mặc định khiến nút lưu bị khóa khi chưa có draft. Giữ xuất bản chủ động của Admin, compiler/CAS/manual QA; không gọi API/DB thật hoặc đổi published pointer trong lượt source. Files: `apps/web/src/components/admin/region-map-editor.tsx`, `apps/web/src/app/api/admin/region-maps/[regionId]/route.ts`, contract Admin, README/SETUP và nhật ký này. Web typecheck PASS; kiểm UI/Canvas và trạng thái Admin thật pending Founder manual, chưa xác nhận snapshot trên trình duyệt bé.

## Trạng thái Sông hiện hành

**Tiếp tục source theo Founder07/10:** Founder yêu cầu làm tiếp bằng source/files, hoàn tất/mở Sông trước. Không mở browser/API/DB thật/ENV/Git. Nối WorldMapScene với shared RegionMapSnapshotClient theo apiUrl, prefetch overview/cold cache/revalidate, epoch/child/request/region/revision guard; queued apply chờ fade/hop và resize dựng authored layout. Native V5 pool2–3/culling không mirror/kéo dãn; dùng node/avatar canonical, empty/closed không hồi sinh Rừng, load error có retry/Close và không ghi focus tuyến trống. Current catalog regionPath tách theo vùng, historical revisions Sông được lưu để retry; isLevelUnlocked theo catalog thứ tự không phụ thuộc fallback geometry. Bật capability source Sông cho map publish; giữ manual QA/CAS/map-head/compiler/seam/boss/prerequisite guards, bỏ count15 cứng và thay bằng pool>=10 thường + một boss cuối. Không publish map hoặc content thật; ID/revision/placements hiện hành chưa xác minh live.

Thêm earlyUnlockedRegions optional vào ChildProfile/profiles, tạo/Sửa hồ sơ API/backend lưu JSON không migration. Tạo nhân vật chỉ offer lựa chọn mở Sông khi fresh matching owner session và map/pool released; Cài đặt gia đình toggle riêng kiểm lại session, server confirm, không auto-enable hoặc ghi completed/reward. Backend kiểm map/pool trước nhận quyền, complete-level kiểm island access trước award; resolver publishedMapLevel thêm subtraction_river cho sync/chấm/retry/boss. Giữ Vượt cấp và tiến độ từng trạm, không mở đảo chưa làm. Victory tiếp tục dùng catalog vùng hiện hành và có fallback overview khi không còn trạm, không lấy ADDITION source làm tuyến mới. Pose Hải Ly celebrate/popup shared có sẵn; clap asset thật riêng vẫn pending, không generate mới lượt source.

Files: apps/game/src/scenes/WorldMapScene.ts/CharacterSelectScene.ts/FamilySettingsScene.ts/ForestBossRunScene.ts/VictoryScene.ts; models/regionPath.ts; services/regionMapSnapshot.ts/api.ts/apiUrl.ts; preview-entry.ts; shared-types index.ts/profiles.ts; Web lib/published-region-map.ts/region-map-publication.ts/extreme-campaign.ts/game-store.ts/river-access.ts mới; API child-profile/child-profiles/learning complete-level; scripts/check-region-map-publication.ts/check-region-map-snapshot.ts; delivery/plan §15/FULL_SCREEN_FLOW/README/SETUP. .env.example giữ nguyên.

Kiểm thực hiện trong lượt triển khai: Game/Web typecheck PASS; check:subtraction-boss PASS sau nối catalog vùng/Victory, giữ luồng10game/proof/preview isolation. Check region-map-publication PASS với dynamic11/14/19, minimum pool, pointer-only/CAS/rollback/manualQA; region-map-snapshot PASS provenance/TTL/dedupe/empty/closed/scene epoch/8s timeout. Chỉ fixtures và DB/network mock, không API/DB/Canvas thật hoặc debug/runtime tracing. Required check:template-gallery FAIL ở lỗi loader use-saved-admin-filters có sẵn; không mở rộng sửa gallery. Visual fingerprint thay theo source; capture/server-confirm WebP và Founder Canvas/mobile/mute/reduced/progression/quyền nhiều bé/parent/API parity pending. check:docs và check:docs-log-policy PASS.

**Bàn giao tiếp:** kiểm/publish map Admin thật và xác nhận API snapshot/revision/placements; Founder manual path/node/hop/tạo hồ sơ/settings/hoàn thành boss; hoàn thiện asset Hải Ly clap và gallery. Source capability đã bật không có nghĩa đảo live đã mở; không deploy/commit/push và không xác nhận map publish dựa vào lời Founder publish boss.


Founder đã xác nhận hình v5 OK và yêu cầu bước tiếp. Duyệt hình nền không tự nghiệm thu scroll/node/resize/Canvas toàn map. Pixel native seam v5 đạt; Admin editor/preview/publication source và snapshot/cache đã có. Sông có trạm1, trạm2 v2 và trạm3 v1 published sau Founder manual accept, trạm4 draft; map/release cho bé còn gate15 trạm/boss và QA. Founder yêu cầu tiếp tục Phase3 và đã cho phép UI Admin; giữ nguyên tuyến Cộng hiện hành.


**Tiếp tục 05/10/2026 — audit source và prerequisite trạm1:** source có S02/default/form Tạo–Sửa dùng chung, compiler và ArithmeticAdventureBoard nhảy lùi đúng; không sửa renderer theo nhận định thiếu hướng nhảy ban đầu. Map v5, editor/preview, immutable map publication và cache/snapshot đã có; `REGION_MAP_RUNTIME_RELEASED.subtraction_river=false`. Ba mechanic mới Sông chưa có capability/instance được xác minh; các đảo Hình/Đo/Thời gian vẫn là bước triển khai sau, không suy từ template thành đảo đã chơi được.

**Live lúc23:52 +07:00 ngày05/10/2026:** GET local `http://localhost:3000/api/learning/catalog?gradeLevel=1&regionId=<region>` trả `source:database`, lọc tuyến published hiện hành. Rừng19: nf_001–nf_009 thứ tự1–9; nf_011–nf_018 thứ tự10–17; gm_1791143232059_lx25t thứ tự18; nf_010 boss thứ tự19. Revision nf_* giữ `<ID>_v1`; gm_1791143232059_lx25t_f68e8ed2-2e46-4df1-bf96-78d16f25afa2. Làng15: av_001,av_002,av_005,av_009,av_010,av_012,av_008,av_014,av_015,av_016,av_018 thứ tự1–11, revision `<ID>_cms_import_v3`; gm_1791164087332_80h4j,gm_1791153491366_3qe0k,gm_1791165091400_l4bal thứ tự12–14, revision `<ID>_v1`; av_019 boss thứ tự15, revision av_019_cms_import_v3. Sông0 published, `levels:[]`. Đây là snapshot thời điểm đọc, không xác nhận tổng bản nháp trong Kho Admin. GET `/api/admin/session` trả authenticated=false; không đọc ENV/cookie/token hoặc bypass auth.

**Đã làm:** bổ sung regression S02 tại `scripts/check-addition-village.ts`:66 biểu thức0≤b≤a≤10 × normal/reduced=132 lượt, parity compiler server/visual, prompt đúng số bước, hướng trái và số trên đá, số bước hữu hạn, remainder0, sai giữ khay/vị trí, đúng thay dấu hỏi/ẩn đúng đáp án và reject lượng âm. Fixture là kiểm capability, không là catalog/blueprint client độc lập. README/SETUP bổ sung hướng dẫn check. Sau khi có quyền UI, bổ sung optional operandMax cho stones, trường form S02 và exact-domain fingerprint khi opt-in; thiếu trường giữ miền lịch sử. Mẫu S02 bị tác động compiler/config, gallery fingerprint tự invalidation; ảnh WebP hiện hành và art/Canvas vẫn cần Founder QA, chưa capture/upload ảnh mới.

**Kiểm chứng:** `pnpm typecheck`, `pnpm check:addition-village` (gồm S02 mới), `pnpm check:template-gallery`, `pnpm check:region-map-publication`, `pnpm check:region-map-snapshot` PASS. Map/API tests dùng mock, không chứng minh publish thật/Canvas/60FPS. Các kiểm sau thay đổi xem phần hoàn tất bên dưới.

**Hoàn tất bản nháp Admin sau Founder cấp quyền UI (rạng sáng06/10/2026):** bộ lọc Kho Lớp1/Sông/tất cả trạng thái không có game. Form Sông bị disabled do is_active=false. Bổ sung helper `enableRiverAuthoring`, PATCH explicit action dưới guard origin/session/author và audit, nút editor map chỉ mở vùng biên soạn. Đã bấm qua phiên Admin, server confirm vùng active; gate client release=false giữ nguyên. Form mới nhận Sông selectable, cấu hình S027−3=4, operandMax10, cognitive1/leaf, station1, plays2 và campaign defaults hiện hành; gắn skill trừ trong10 từ metadata Admin sẵn có (không tự xác minh lại trích dẫn SGK). Nút kiểm luật server báo1 câu hợp lệ, sau lưu chuyển tới preview **gm_1791219651623_eimto**, immutable revision **gm_1791219651623_eimto_v1**, trạng thái **draft**. ID sr_001 là ID proposal; dùng ID cấp từ Kho, không tạo catalog riêng. Ảnh evidence giao diện draft lưu `/tmp/math-phase3-sr001-draft.jpg`, không là thumbnail gameplay. Chưa bấm Chơi thử/Xác nhận phiên bản/Xuất bản; quyền UI dùng để tạo draft, không tự nghiệm thu Canvas.

**Kiểm sau thay đổi:** typecheck, teacher-forms, template-gallery, region-map-authoring PASS. Exact-domain PASS với624.956 đề thường trong baseline seed (không phải full live catalog), tất cả profiles/oracle/historical; kiểm riêng66 rank S02 trong10 bằng rebuild/chấm API, reject a11/limit0/21/fraction/string, legacy S02 vẫn231 đề. Addition/S02 regression, `pnpm check:docs`, `pnpm check:docs-log-policy` và `git diff --check` PASS. Helper activation tests kiểm phạm vi Sông/lớp1, idempotency/missing-region và không sửa map/game/placement/progress; không suy mock thành live write, live activation đã server-confirm trong UI.

**Placement/server evidence:** sau lưu và bấm Tải dữ liệu server ở editor map, bảng có1 dòng draft:order1,gm_1791219651623_eimto,revision gm_1791219651623_eimto_v1,x280/y650. Đây là placement nháp, không phải trạm published.

**File thay đổi:** runtime/contracts: `packages/shared-types/src/arithmetic-adventure.ts`, `packages/shared-types/src/practice-space.ts`; Admin: `apps/web/src/lib/region-map-store.ts`, `apps/web/src/app/api/admin/region-maps/[regionId]/route.ts`, `apps/web/src/components/admin/region-map-editor.tsx`, `apps/web/src/components/admin/phase3-fields.tsx`; regression: `scripts/check-addition-village.ts`, `scripts/check-practice-exact.cjs`, `scripts/check-region-map-authoring.ts`; docs: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/mechanic-contracts.md`, `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md`, nhật ký này và `docs/changelog-index.json` tự sinh.

**Founder duyệt và yêu cầu xuất bản06/10/2026:** Founder báo đã manual test OK và chỉ đạo “xuất bản rồi làm tiếp”. Preview trạm1 đã có trạng thái hoàn thành lượt thử; bấm Xác nhận phiên bản → server báo đã xác nhận đúng phiên bản, sau đó Xuất bản → UI **Đã xuất bản**. API learning catalog Sông trả source database,totalLevels1, order1, published **gm_1791219651623_eimto_v1**, payload S027−3,operandMax10,campaign plays2/reward3acorns và skill giữ nguyên. Không sửa blueprint/revision cũ. Screenshot evidence `/tmp/math-phase3-sr001-published.jpg`. Gate release=false/map publish chưa mở; acceptance gameplay trạm1 không tự suy thành toàn art/mobile/map/gallery đã nghiệm thu.

**Tiếp trạm2 — capability và Admin draft:** mẫu `subtraction` trong gallery có selector **Bối cảnh kéo bớt → Quà cho Vịt Vàng — xác nhận lượng giao**, dùng chung Tạo/Sửa/OCR. Opt-in `deliveryContext:river_gift` giới hạn1≤b≤a≤10; compiler chấm hai response gift:b và answer:a−b. Session/DragDropScene cho kéo hoặc chạm chọn/chạm giỏ, lấy lại trước confirm, drop ngoài không chấm; confirm sai giữ đồ/không skip, đúng mới khóa transfer và chọn số còn lại, sai remainder giữ hai nhóm. Retry riêng remainder tái dựng b quả đã tặng từ payload pinned; redraw/session và listener cleanup/cancel; normal motion220ms hữu hạn/reduced tĩnh. Legacy Thỏ/cà rốt, một câu và domain66 giữ nguyên. Practice v3 domain55 + practiceExpected hỗ trợ hai ID; fixture không là catalog client.

**Live draft/server trạm2:** qua phiên UI Admin, tạo **gm_1791220748940_qw86l**, revision **gm_1791220748940_qw86l_v1**, tên Quà cho Vịt Vàng, drag_drop,deliveryContext:river_gift,initialCount8,removeCount3,expected5, cognitive1/leaf, Lớp1/Sông/order2,skill sub_within_10_drill,campaign defaults plays2. Kiểm luật server báo **2 câu hợp lệ**, lưu xong vào saved preview; chưa bấm chơi/xác nhận/publish. Sau Tải dữ liệu server ở editor, có order1 published x280/y650 và order2 draft x580/y660, đúng hai revision trên. Không có placement ID riêng hiển thị để ghi thêm. Screenshot UI `/tmp/math-phase3-sr002-draft.jpg`, không phải gameplay thumbnail. URL review `http://localhost:3000/games/gm_1791220748940_qw86l/preview`.

**Kiểm trạm2:** teacher-forms PASS gồm round-trip selector/payload, chuyển classic xóa mode,55 cặp lượng giao/overdelivery/undo/confirm/remainder0/wrong retention/retry; addition-village PASS thêm110 actual renderer/handler cases normal/reduced: tap→giỏ, drag return/drop ngoài, confirm, cleanup, redraw và real canonical asset files; không là browser Canvas QA. Exact-practice PASS tất cả55 rank rebuild/compiler/API chấm hai response; baseline624.956 tasks và historical/domain66 còn PASS. Typecheck, docs, docs-log-policy và git diff --check PASS sau hoàn tất; default selector classic giữ metadata-only edit không đổi nội dung cũ. Gallery checks PASS; visual fingerprint invalidation tự động do scene/shared-types thay đổi, WebP hiện hành0/49 ở UI; chưa chạy capture/upload hoặc xác minh ảnh/R2 thật.

**File bổ sung trong lượt publish/tiếp trạm2:** `apps/game/src/scenes/DragDropScene.ts`, `apps/game/src/models/lessonSession.ts`, `apps/web/src/lib/game-builder.ts`, `apps/web/src/components/admin/legacy-teacher-fields.tsx`, `packages/shared-types/src/content-runtime.ts`, `packages/shared-types/src/practice.ts`, `packages/shared-types/src/practice-space.ts`, `scripts/check-addition-village.ts`, `scripts/check-teacher-forms.cjs`, `scripts/check-practice-exact.cjs`, README/SETUP, mechanic-contracts/subtraction-river-delivery và log/index. Không ENV/commit/push.

**Founder sửa gameplay06/10/2026:** ảnh manual cho thấy hai rổ lớn/Rái Cá/nút dấu bằng gây khó hiểu. Founder yêu cầu một rổ8 táo và Vịt cầm rổ nhỏ; drag hoặc click auto tặng3, rồi hiện đáp án. Đây là chỉ đạo thay flow trạm2, không thay các trạm khác. Đã bỏ thao tác chọn-quả/chọn-giỏ kép, xác nhận lượng giao, overdelivery/undo và response gift khỏi default mới; chỉ còn chạm một táo auto bay hoặc drag, đủ b tự hiện thẻ số còn lại, đúng mới hoàn tất phương trình. Giữ hai nhóm sau sai và giới hạn1≤b≤a≤10, gồm0 còn lại; legacy deliveryVersion absent/1 giữ nguyên hai câu qua revision lịch sử. Default/form mới deliveryVersion2 và nút chuyển mode explicit khi Sửa bản cũ; fingerprint practice phân biệt version2.

**Art theo yêu cầu cụ thể:** generate pose `npc_river_duck_hold_basket` từ model canonical duck v2 bằng built-in image_gen, cánh cầm rổ đan nhỏ trống dưới khăn/không bake quả. Không trích screenshot/mockup; bỏ Rái Cá và rổ nhận lớn khỏi consumer v2, reuse táo/rổ nguồn/avatar/Nene. File `apps/game/public/assets/shared/characters/island-npcs/npc-river-duck-hold-basket-v1.png`, sidecar cùng tên .prompt.md, đăng ký shared manifest; RGBA1024×1536/content frame44,1,935,1520. Alpha inspect mẫu ngoài silhouette corners/sides=0; tool preview RGB vẫn thấy backing nhưng alpha thực ngoài subject trong suốt. Asset/action mới agent-inspected, Founder Canvas QA pending; nền gameplay baseline chưa đổi sang bờ sông. Prompt và hai lượt generate/cleanup lưu sidecar, source cuối exec-275fe589-3bd1-4769-889a-eeedbda79db0.png.

**Live revision Admin sau sửa:** mở Sửa gm_1791220748940_qw86l, kiểm8/3, bấm chuyển cách tặng đơn giản, câu ngắn “Con tặng Vịt3 quả táo nhé.”, gắn đúng Bài4 skill trừ trong10; Lưu & Chơi thử → server saved preview chọn **v2**, vẫn draft và có v1 lịch sử. Refresh editor map server xác nhận order2,x580/y660, **gm_1791220748940_qw86l_v2**, draft. Không bấm Chơi thử/Xác nhận/Xuất bản v2. UI evidence `/tmp/math-sr002-simple-v2-admin.jpg`. Client hiện hành chưa nhận draft v2; khi Founder manual accept rồi publish mới có revision đó trong API published. Preview/client dùng cùng scene/compiler.

**Kiểm sửa đơn giản:** typecheck PASS; teacher-forms PASS thêm55 cặp một đáp án, tối đa b transfer/sai giữ lượng; renderer/helper adapter PASS110 normal/reduced cases actual placeGesture tap-auto/outside cancel/b limit/options tự hiện/wrong-redraw/cleanup và file canonical thật. Exact-practice PASS55 rank v2 compiler/API grading, phân biệt domain fingerprint v1/v2, giữ historical55 hai-câu/domain classic66 và baseline624.956. Gallery check PASS; source/art/live fingerprint invalidate ảnh cũ trong cùng lượt, ảnh gameplay v2/capture-upload/R2 actual còn pending, không dùng screenshot Admin làm thumbnail. Docs/check-log/diff check PASS sau sửa; không đọc ENV/commit/push.

**File sửa lượt này:** DragDropScene/LessonSession, game-builder/legacy-teacher-fields, content-runtime/practice-space, shared asset-manifest và pose/sidecar mới; regressions addition-village/teacher-forms/practice-exact; README/SETUP, contract/delivery và chỉ section Trạm2 của plan Founder. Những phần plan khác giữ nguyên.

**Founder duyệt v2 và yêu cầu publish/tiếp06/10/2026:** Founder báo “ok rồi public và làm tiếp”. Saved preview v2 có lượt thử hoàn tất; Xác nhận phiên bản server-confirm đúng revision, Xuất bản → UI **Đã xuất bản**. GET learning catalog Sông source database trả2 published: order1 gm_1791219651623_eimto_v1 và order2 **gm_1791220748940_qw86l_v2**, payload8/3/river_gift/deliveryVersion2. Evidence `/tmp/math-sr002-v2-published.jpg`; không đổi v1 lịch sử, không publish map/release đảo. Duyệt gameplay v2 không tự suy toàn art/mobile/gallery đã kiểm.

**Tiếp trạm3 — capability và bản nháp Admin:** selector S03 Một bước **Cách minh họa phép trừ → Rái Cá mang táo đi — xem rồi chọn số** trong form chung Tạo/Sửa/OCR review; opt-in illustrationContext:river_take,missing_sub/slotb/op−/operandMax10. Một rổ7 giữ1s rồi3 quả bay từng quả300ms vào rổ nhỏ cạnh canonical Rái Cá, còn4; mở thẻ chọn b trong7−□=4. Chạm rổ xem lại, sai giữ cảnh cuối; reduced motion hiện cuối ngay, redraw không tự phát lại, quantity conservation và deadline hữu hạn. Preview/client cùng ArithmeticAdventureBoard/compiler,55 cặp1≤b≤a≤10, legacy không đổi. Reuse assets, không generation/crop; actor còn pose tĩnh/rổ giao riêng, animation mang/đưa giỏ và Vịt gật/vẫy của plan còn art/manual gate; nền baseline giữ hiện hành.

**Server evidence trạm3:** tạo **gm_1791226130078_gmiph**, immutable revision **gm_1791226130078_gmiph_v1**, tên Rái Cá đã mang mấy quả?, S03/context river_take,a7/b3/result4/slotb/operandMax10, cognitive1/leaf, Lớp1/Sông/order3, skill sub_within_10_drill,campaign defaults plays2. Server kiểm luật1 câu hợp lệ, lưu sang saved preview v1/draft. Editor Tải dữ liệu server xác nhận3 dòng: trạm1 và2 published, trạm3 draft x880/y650, đúng ID/revision; không có placement ID riêng hiển thị. Evidence `/tmp/math-sr003-draft.jpg`. Không chơi Canvas, xác nhận hoặc publish trạm3.

**Kiểm trạm3:** typecheck/teacher-forms PASS: selector/compiler55 cặp, reject phạm vi11/lượng0/slot sai. Addition-village PASS110 actual renderer normal/reduced: intro1s, b chuyến hữu hạn, source+recipient+flight=a, answer gate, zero remainder, redraw retention và cold-cache draw keys. Exact-practice PASS55 rank/compiler/API missing-b grading cùng baseline624.956 và historical; gallery PASS contract. Source/shared-types fingerprint invalidate S03 trong cùng lượt; ảnh gallery0/49 hiện tại chưa capture/upload, Canvas/mobile/audio/animation/art và R2 actual Founder manual QA pending. Typecheck, docs, docs-log-policy và git diff --check PASS sau hoàn tất.

**File bổ sung trạm3:** arithmeticAdventure, phase3-fields, arithmetic-adventure/practice-space; regressions teacher-forms/addition-village/practice-exact; README/SETUP, mechanic-contracts/subtraction-river-delivery và nhật ký này. Không ENV thật/Git mutation/deploy.

**Founder duyệt trạm3/publish và tiếp06/10/2026:** Founder báo “tốt hãy publish và làm tiếp”, tiếp tục chỉ đạo “continue”. Preview v1 có lượt thử hoàn thành; bấm Xác nhận phiên bản server-confirm, Xuất bản → **Đã xuất bản**. Learning API source database trả3 published đúng order1/2/3, trạm3 **gm_1791226130078_gmiph_v1** giữ7/3/result4/slotb/river_take/operandMax10. Evidence `/tmp/math-sr003-published.jpg`. Không đổi revision lịch sử hoặc map/release. Approval gameplay không suy các pose tương lai/gallery/mobile đều hoàn tất.

**Tiếp trạm4 — S04 river_story:** thêm selector **Cách kể chuyện phép trừ → Vịt mang bánh đi — ghép phép trừ** cho Tạo/Sửa/OCR manual review, profile S04/expression_sub/recipe/op−/cookie/operandMax10. Một khay6 bánh giữ1s rồi2 chiếc bay300ms/chiếc sang rổ nhỏ cạnh canonical Vịt, còn4; mở3 thẻ đẳng thức `6−2=4`, `6+2=8`, `6−4=2`. Chạm auto snap hoặc drag lên bảng, ngoài vùng trả thẻ; sai giữ dữ kiện, chạm khay xem lại, reduced final ngay, redraw giữ đã quan sát. Thẻ xáo deterministic qua session hiện có; không thêm response/nút xác nhận. Bằng nhau b=result dùng distractor b±1, bảo đảm3 lựa chọn unique/55 rank; legacy S04 expected biểu thức không đổi. Reuse observer/canonical khay+bánh/rổ/Vịt/wooden_sign, không generation/crop. Cookies60px nằm một hàng trong contentArea của khay280px; năm glyph đặt giữa thẻ320×150, slot430×180. Nền baseline/pose tĩnh và feedback chung hiện hành; pose nhận/gật/vẫy riêng còn art gate.

**Live draft trạm4:** qua Admin tạo **gm_1791227619931_g0jtl**, immutable **gm_1791227619931_g0jtl_v1**, Kể chuyện ở bến,a6/b2/result4/river_story, cognitive1/leaf, Lớp1/Sông/order4, skill sub_within_10_drill,campaign defaults plays2. Server kiểm luật1 câu hợp lệ, lưu sang saved preview v1/draft; chưa bấm Chơi thử/Xác nhận/Xuất bản. Editor Tải dữ liệu server có4 dòng, trạm1–3 published và trạm4 draft,x1180/y640, đúng revision; không hiển thị placement ID riêng. URL `http://localhost:3000/games/gm_1791227619931_g0jtl/preview`, UI evidence `/tmp/math-sr004-draft.jpg`, không là gameplay thumbnail.

**Kiểm trạm4:** teacher-forms PASS55 cặp/config round-trip/unique equations/wrong retention/legacy; addition-village PASS110 actual renderer normal/reduced (count conservation/source+recipient+flight=a, cards gate,5 glyph,zero/equal b-result/redraw), giữ regressions S03/trạm2/Cộng. Exact-practice PASS55 rank/compiler/API full-equation grading và baseline624.956/historical. Typecheck/gallery PASS; docs/log-policy/diff check PASS sau hoàn tất. Source/shared-types tự invalidate S04/gallery trong cùng lượt; UI0/49 actual images, chưa capture/upload/confirm R2. Không tự chơi Canvas/browser test, không ENV thật/Git mutation/deploy.

**File trạm4:** arithmeticAdventure/phase3-fields, arithmetic-adventure/practice-space; teacher-forms/addition-village/practice-exact; README/SETUP, mechanic-contracts/subtraction-river-delivery và nhật ký. Admin blueprint/revision/placement được lưu thật; fixture không là client catalog độc lập.

**Founder sửa minh họa sở hữu bánh06/10/2026:** ảnh trạm4 v1 cho thấy bánh trên khay tách rời Vịt, Founder yêu cầu Vịt cầm rổ có6 bánh trước rồi mới tặng2. Bổ sung storyVersion2: bỏ khay nguồn/Vịt nhận ở phải, canonical Vịt cầm rổ ở trái có đủa bánh runtime; giữ1s rồi từng bánh bay300ms sang rổ của Rái Cá bên phải, rổ Vịt còn a−b. Chạm rổ xem lại, prompt nói tặng bạn/chạm rổ, cards gate/sai giữ lượng/reduced/redraw giữ semantics. Reuse npc_river_duck_hold_basket/wicker_basket/cookie/npc_river_otter, không generation/crop; default6 hai hàng3 bánh50px, nguồn đặt trái ngoài bảng phương trình và layer trên actor. Các version v1/thiếu version vẫn khay và prompt cũ, compiler expected/55 domain giữ nguyên nhưng fingerprint phân biệt2. Form selector default2 và nút nâng version explicit, metadata-only không đổi historical mode. Chỉ sửa section Trạm4 trong plan.

**Admin revision sau sửa:** Sửa gm_1791227619931_g0jtl kiểm6/2/4/S04/recipe/cookie/Lớp1/Sông/skill đúng; bấm **Đổi sang Vịt cầm rổ bánh**, giọng metadata “Con xem Vịt tặng bánh rồi chọn phép trừ nhé.”, Lưu & Chơi thử → server saved preview chọn **gm_1791227619931_g0jtl_v2**, draft; v1 vẫn lịch sử. Editor Tải dữ liệu server xác nhận order4,x1180/y640,revision v2,draft. Evidence `/tmp/math-sr004-held-v2-admin.jpg`. Không bấm Chơi thử/Xác nhận/Publish v2; client published catalog chưa nhận trạm4.

**Kiểm sửa v2:** typecheck/teacher-forms/gallery PASS. Addition-village PASS thêm110 normal/reduced actual renderer: source thuộc owner/đúng draw layer, không load khay, a initial/b flight/count conservation, mở thẻ sau quan sát, sai/redraw giữ final; baseline v1/S03/trạm2/Cộng còn PASS. Exact-domain v2 PASS55 rank/API và fingerprint lịch sử riêng, baseline624.956/historical PASS; docs/log-policy/diff sau sửa PASS. Source/version visual invalidation gallery trong cùng lượt, actual Canvas/mobile/readability/âm thanh/ảnh WebP/R2 chưa kiểm; không tự browser test hoặc ENV/Git mutation/deploy.

**File sửa v2:** arithmeticAdventure/phase3-fields/arithmetic-adventure/practice-space; teacher-forms/addition-village/practice-exact; README/SETUP/contract và sectionTrạm4 của plan, nhật ký này. Asset mới không cần vì canonical pose cầm rổ đã phù hợp vai trò.

**Founder sửa hai actor06/10/2026:** screenshot v2 cho thấy Vịt lớn hơn Rái Cá và rổ nhận nằm dưới chân; Founder yêu cầu hai bạn bằng nhau, Rái Cá cầm rổ. Bổ sung storyVersion3: cùng chiều cao560/baseline, Vịt trái−430/Rái Cá phải430, cả hai cầm rổ baked-empty; cookie runtime trên layer riêng, nhận cùng cỡ nguồn, không render wicker basket dưới chân. Rổ nhận anchor theo pose riêng y580, rổ Vịt y620; expected a−b=r/options/quan sát/gate/count/replay55 giữ nguyên, fingerprint3 riêng. Version1/2 và trạm2/3 không đổi renderer/content; default form3 + nút nâng explicit **Đổi sang hai bạn cầm rổ**, chỉ sectionTrạm4 plan được sửa.

**Art mới:** thiếu pose phù hợp trong shared registry; dùng skills create-game-assets/imagegen, built-in generator từ canonical npc_river_otter v2 và duck-held basket (style/action reference), không screenshot/mockup pixel. Asset **npc_river_otter_hold_basket**, file `apps/game/public/assets/shared/characters/island-npcs/npc-river-otter-hold-basket-v1.png`, sidecar cùng tên, manifest consumer03EPlus/S04/river_story-v3; RGBA1024×1536/content bbox0,30,1023,1442, corners/sides alpha0 sau cleanup bằng imagegen. Giữ brown/cream/bandana/eyes/whiskers/tail/feet identity và hai paws giữ rổ trống, không bake bánh. Final generated exec-b623f9f4-c6e7-4ed3-950e-b6f4938c524d.png, initial exec-0d9df88d-8678-4e13-ad8e-a9a66dfe9d50.png. Copy nguyên file, Python chỉ đọc alpha/metadata, không sửa/crop; art agent-inspected, Founder QA pending.

**Admin sau sửa:** Sửa gm_1791227619931_g0jtl kiểm đúng6/2/4/cookie/S04/recipe/Lớp1/Sông/skill hiện hành, nâng explicit storyVersion3, Lưu & Chơi thử server-confirm saved preview **gm_1791227619931_g0jtl_v3**, draft và giữ v1/v2 lịch sử. Evidence `/tmp/math-sr004-paired-v3-admin.jpg`. Không tự chơi/xác nhận/publish; client published catalog chưa nhận trạm4. Editor Tải dữ liệu server xác nhận order4,x1180/y640,revision v3,draft.

**Kiểm v3:** typecheck/teacher-forms/template-gallery PASS; renderer thêm110 normal/reduced case kiểm preload đúng pose thật, equal-height/baseline/draw layer, không floor basket, quantity conservation/gate/zero/wrong-redraw retention, regression v1/v2/S03/trạm2/Cộng. Exact-practice PASS55 rank/API/fingerprint3 riêng và baseline624.956/historical; docs/log-policy/diff cuối lượt PASS. Visual/gallery invalidation cùng lượt qua source/asset/version; actual WebP/R2/Canvas/mobile/readability/âm thanh chưa capture/test, Founder manual QA pending. Không ENV thật/Git mutation/deploy.

**File v3:** thêm asset/sidecar và manifest; arithmeticAdventure/phase3-fields/arithmetic-adventure/practice-space, regressions teacher-forms/addition-village/practice-exact; README/SETUP/contracts, sectionTrạm4 plan và nhật ký này.

**Pending/gate hiện hành:** Founder manual trạm4 **v3** saved preview: hai bạn cùng cỡ/cùng hàng, Rái Cá cầm rổ nhận2 bánh, Vịt6→4; placement/actor/props không đè nhau, chạm/kéo thẻ/sai/xem lại/readability/resize/mobile/reduced/audio. Chỉ publish revision bạn duyệt rồi advance trạm5. Actual gallery/bờ sông và map/release15trạm+boss còn gate; screenshot Admin không là gameplay thumbnail.



**Founder yêu cầu batch bản nháp06/10/2026:** NPC thường nhỏ ngang bé/Nene, chỉ boss lớn; game trừ cần đa dạng, không lặp tặng quà. Scope mới cho phép dựng toàn bộ draft để manual góp ý từng game, thay gate triển khai lần lượt trong lượt này, không cho phép publish. S04 storyVersion4 cùng hai pose cầm rổ cao200px, bánh18/13, giữ1s intro/b flights/replay55; v1–v3 không đổi nghĩa/fingerprint. Admin saved `gm_1791227619931_g0jtl_v4` draft.

**Capability/art/form:** thêm8 mẫu R01–R08 trong57 template Admin: chọn lá/nhóm bè/hái tìm lượng bớt/so sánh hai remainder/chọn dấu theo hành động/số không/chọn cầu/khay10ô. Shared compiler và finite exact/PRNG domain; response thao tác thật, undo/sai giữ state, observation có finite deadline/gate/reduced cleanup; lá/táo hiện đủ tối đa10 trong hai hàng khi physical ratio≥.4, khung nhỏ mới phân trang. R08 optional maxQuantity20 chỉ non-borrow trên10;14−6 reject,14−3=11. Tạo/Sửa/OCR fields visible, B10 chọn được cả8, cùng preview/client. AI generate canonical `river_apple_tree` RGBA1254px, alpha bbox36/43/1202/1211, sidecar/manifest review-required; không crop mockup hoặc chỉnh raster. Gallery live revision invalidate source/default/asset mới, actual saved WebP còn pending. Boss Sông Hải Ly320px, canonical gameplay/campaign thống nhất. Form create sửa late response ghi đè order và lấy max từ Admin draft/published đúng grade/region.

**Admin server-confirm:** tạo11 game mới v1 draft và placement, tổng15 trạm (3 published cũ+12 draft gồmS04v4). Thứ tự thực tế từ editor server:1 Lùi(v1),2 Quà(v2),3 Rái(v1),4 Bè `gm_1791230211855_04bpn_v1`,5 Kể(v4),6 Xe một bến `gm_1791229971545_uo2ks_v1`,7 Lá `gm_1791230176002_c7enr_v1`,8 Hái `gm_1791230370007_0m247_v1`,9 Hai bến `gm_1791230429454_sydd0_v1`,10 Dấu `gm_1791230445412_qpemc_v1`,11 Số0 `gm_1791230485938_6exiw_v1`,12 Cầu `gm_1791230493091_xaa95_v1`,13 Khay14−3 `gm_1791231116120_mi8iv_v1`,14 Xe8−3+2 `gm_1791231153715_a4uea_v1`,15 Hải Ly `gm_1791231218376_athx1_v1` Boss10. Bè đã bị chèn4 do late-order bug trước fix nên4–7 lệch dự kiến; không xóa/tạo lại ID/revision để che lỗi. Report ghi đúng current order. Node Admin `curr_sr_sub_no_borrow_20` skill `sub_no_borrow_20` chủ đề8 được lưu **chưa đối chiếu**, Khay dùng node riêng, không gắn sai skill trong10. Boss explicit R01–R08/M2/S02, operands≤10,1 lượt/10câu,30sồi3sao đầu/10sồi1sao replay. Source capability không tự publish hoặc tạo catalog client. Public GET vẫn3 published database revisions như trước.

**Kiểm chứng:** `pnpm typecheck`, `pnpm check:teacher-forms`57, `pnpm check:addition-village`8 finite domains+16 normal/reduced actual Node renderers và220 paired v3/v4 cases, `pnpm check:practice-exact`624956 baseline/tasks +full R08nonborrow20 rank/API và55S04v4 historical fingerprints, `pnpm check:template-gallery` PASS. Gallery ảnh current chưa đủ, không capture/duyệt; không gameplay browser test/ENV thật/Git mutation. Authoring UI dùng phiên Founder đã cho phép, không bấm Chơi thử/Xác nhận/Xuất bản thay Founder. Evidence screenshot Admin `/tmp/math-river-15-admin-drafts.png`, vùng table `/tmp/math-river-admin-drafts-table.png` chứng minh placement/revision/draft, không là gameplay thumbnail. [Report review chi tiết](phases/phase-03-grade1-expansion/reports/subtraction-river-drafts-2026-10-06.md) liên kết từng preview và ghi hạn chế: chọn cầu chưa có hero chạy qua, lá/bè chọn mờ cần polish, mobile/touch/audio/gallery/SGK edition/map/release/bossclap còn FounderQA/gate. README/SETUP/contracts/owner/đoạnS04plan được cập nhật, giữ phần không liên quan.

**Founder polish Bè gỗ06/10/2026:** screenshot R02 được nhận xét game dùng được nhưng thiếu animation và star dưới phép tính thừa. Runtime bè có visual container riêng: chọn trôi85px/55px, nghiêng4°, mờ0.3 trong480ms; bỏ chọn quay về320ms. Hitbox/container bến cố định, lượng nhóm/confirm/replay không đổi; thao tác nhanh hủy tween cũ, reduced cập nhật ngay, destroy dọn tween. Chỉ R02 bỏ icon_star completion trên bảng; feedback nhân vật và điền remainder giữ nguyên. Đối chiếu Admin `gm_1791230211855_04bpn_v1` draft, form bốn nhóm2/b4/Lớp1/Sông/skill trong10; runtime edit cùng saved preview/client và R02 boss family, không đổi payload/revision/placement, không publish. Gallery live fingerprint invalidate; ảnh WebP thật và Founder mobile/animation QA pending. Sửa `riverGames.ts`, `Phase3GamesScene.ts`, regression nhóm/trôi/undo/reduced, report/contract/README/SETUP. Typecheck, check:addition-village và check:template-gallery PASS; không tự gameplay browser test/ENV/Git mutation.

**Founder thu nhỏ Quà cho Vịt06/10/2026:** ảnh trạm2 cho thấy Vịt/rổ còn quá lớn. `DragDropScene.renderSimpleGift` Vịt430→200px (Nene160), giữ chân tại baseline cũ bằng center705; rổ nguồn330→240, center685, táo nguồn95→80 giữ khoảng cách105/100 và hitbox gesture190; rổ nhận neo+37 theo pose200, táo nhận22/17 bước18/12 và hàng14. Dữ kiện8−3=5/chạm tự bay/kéo drop/đủb mở lựa chọn/chấm/replay/retry giữ nguyên. Admin read-only form `gm_1791220748940_qw86l` xác nhận8/3/5/deliveryVersion2/grade1/Sông; revision published v2 không tạo mới vì chỉ runtime visual. Shared preview/client áp cùng scene, gallery live revision invalidate. Typecheck, check:addition-village110 normal/reduced gift scenarios và check:template-gallery PASS; actual Canvas/mobile/gallery mới còn FounderQA. Report/handoff/README/SETUP cập nhật chuẩn NPC160–200px, boss được lớn; không sửa ENV/publish/Git hay tự gameplay browser test.

**Founder thêm Thuyền cập cảng06/10/2026:** yêu cầu làm game khác dựa trên xe buýt, bến cảng/thuyền và hiệu ứng nước. Thêm M4 vào canonical gallery (58 mẫu), default7−2+1=6/transport boat/route/sức chứa10; form Tạo–Sửa/OCR có số khách/bến, compiler reject transport lệch profile và sức chứa>10, PRNG/exact giữ boat và domain opt-in. Shared Phase3 runtime có nền harbor, cầu bến, thuyền; reuse NPC135px, glyph/UI/avatar. Generate độc lập4 gap raster bằng image_gen (boat/harbor/pier/splash), đã inspect alpha/content frame và lưu file/prompt/shared manifest, không crop mockup. Khách đi3 waypoint210ms/chặng, bob4px, departure1150ms/5 splash450ms thay dust; audio water/còi/engine scene-owned, pause/resume/shutdown/mute/effects, reduced tĩnh. Xe buýt và historical revisions giữ nguyên.

**Admin/server:** tạo qua UI đã được cho phép, server kiểm luật1 câu hợp lệ rồi lưu **gm_1791238787759_50ake**, immutable **gm_1791238787759_50ake_v1**, grade1/Sông/skill sub_within_10_drill, cognitive2/cành cây, normal2plays/reward3acorns0stars/replay1acorn. Saved preview hiển thị v1/Bản nháp; không bấm Chơi thử/Xác nhận/Xuất bản. Map editor database hiển thị16 placements: thuyền order15,x4480/y650,draft; boss gm_1791231218376_athx1_v1 order16,x4780/y640,draft. Existing order1–14 và published1–3 giữ nguyên; không publish map/release. Screenshot UI `/tmp/math-harbor-admin-draft.png`, không là gameplay thumbnail. Report bổ sung link/controls/thao tác/điểm review, README/SETUP/contract cập nhật.

**Kiểm trước chỉ đạo mới:** typecheck, teacher-forms58 (M4 visible edit/range/transport/50 PRNG cases), addition-village (actual gangway/departure/reduced/sound ownership), template-gallery PASS. Exact-practice run đầy đủ624956 baseline và profiles PASS; regression M4 exact506-domain/rank/API mới bổ sung sau lần run này chưa chạy, ghi pending. Gallery source/default/asset fingerprint invalidate, thư viện đang báo ảnh chưa đầy đủ; không capture/duyệt WebP mới. Canvas/mobile/âm thanh/bố cục thực tế còn Founder QA.

**Rule mới Founder06/10/2026:** Founder yêu cầu “ko được debug nếu tao chưa cho phép”. Thêm AGENTS§27: không suy quyền làm tiếp/đọc source/authoring thành quyền debug, không tự tái hiện/trace/log/DevTools/test chẩn đoán hoặc thăm dò API/DB để lần lỗi; phải có chỉ đạo rõ ràng và đúng phạm vi. Từ chỉ đạo này dừng chẩn đoán/kiểm thử bổ sung; không chạy test M4 exact vừa thêm hoặc checks docs sau chỉnh tài liệu, giữ pending. Không tự gameplay browser test/ENV/Git mutation. Quyền tạo nháp/Admin không bị dùng làm quyền debug.

**Founder thêm mũi tên bến cảng06/10/2026:** ảnh feedback cho thấy chỉ có số lượng và chữ Xuống/Lên chưa rõ. M4 reuse canonical fruit_transfer_arrow xoay90° xuống tại khu Xuống,−90° lên tại khu Lên; số lượng đặt cạnh mũi tên trên hàngy470, tách khỏi NPCy610. Hiển thị cả số0 khi cấu hình không có lượt lên/xuống. Preload BOAT_ART và manifest consumers03M/Admin/M4 cập nhật; shared saved preview/client của gm_1791238787759_50ake_v1 áp runtime mới, dữ kiện/immutable revision/placement không đổi, không publish. Source/manifest invalidates gallery; WebP và Founder manual QA pending. Không debug hoặc chạy checks sau rule mới§27; sửa trực tiếp theo feedback và cập nhật contract/report.

**Founder góp ý rổ/táo và bánh/bảng06/10/2026:** S03 gm_1791226130078_gmiph_v1: source basket300→220px, táo80px giữ cùng cỡ nguồn/flight/đã giao; actor220px cầm rổ rộng mới npc_river_otter_hold_apple_basket, AI-generated từ canonical identity, PNG/prompt/shared manifest và frame basket_front từ chính runtime sprite (không mockup crop). Bay cong240+240ms, hạ vào tọa độ settled và thành trước che phần dưới quả; bỏ rổ dưới chân. S04 gm_1791227619931_g0jtl_v4: NPC200→220px, default cookie18→28px, ba cột/hai hàng và recipient giữ cùng cỡ; đáp án đúng ẩn thẻ nhỏ để chỉ còn biểu thức trên bảng lớn. Sửa ArithmeticAdventureBoard/preload và cập nhật report/contract/README/SETUP; preview/client cùng runtime, không thay dữ kiện/immutable revision/placement, không publish. Source/asset live fingerprint invalidate gallery; ảnh mới/server storage confirm và Founder Canvas/mobile/âm thanh/alpha/đếm/parity/regression còn pending. Không tự debug, test/typecheck, browser, API/DB hoặc đọc ENV; sửa theo ảnh và chỉ xem art được tạo, giữ lịch sử/source khác.

**Founder phản hồi rổ Vịt và S03 dừng dựng cảnh06/10/2026:** trạm2 gm_1791220748940_qw86l_v2 dùng pose mới npc_river_duck_hold_apple_basket240px/rổ nguồn190px; generate từ identity Vịt canonical và pose rổ dài Rái Cá, lưu PNG/prompt/shared manifest. Táo nhận22/17→80px, cùng cỡ nguồn/bay/settled; flight nhận optional landing/arc để tap/drag hạ từng vị trí, frame basket_front của sprite runtime che phần dưới quả. Giữ pose rổ bánh S04 và delivery v1. Trạm3 gm_1791226130078_gmiph_v1: sửa tham chiếu removed đã bị xóa trong show() thành delivered (lỗi source từ lượt trước làm dừng dựng cảnh, chưa tái hiện runtime); theo yêu cầu mới thêm hit/drag/tap từng táo S03, b committed transfers mở answer cards, work.moves giữ ID/quantity khi redraw/sai/resize, không auto lấy táo hoặc chạm rổ replay. Form Tạo–Sửa/OCR/prompt chung mô tả tương tác, không đổi phép tính/response IDs/chấm/practice/reward. Sửa DragDropScene/ArithmeticAdventureBoard, flyToTarget/placeGesture extension optional giữ callers cũ, Admin fields/shared compiler prompt; docs owner/report/README/SETUP cập nhật. Không đọc lại Admin/API/DB, không tạo/publish revision hoặc sửa placement; ID/revision nêu từ evidence trước, parity/regression/Canvas/mobile/alpha thực tế pending. Gallery source/asset/shared-types live fingerprint invalidate cả S03 và gift; không tự capture hoặc xác nhận WebP/R2. Không chạy debug/test/typecheck/browser theo AGENTS§27, chỉ source edits/asset authoring từ phản hồi Founder.

**Founder sửa R02 ghép từng khúc và khoảng dấu/socket06/10/2026:** RiverBoard R01–R08 bước glyph75→105, khoảng equals44/socket90 theo frame≈26px; R04 chốt tọa độ điền hai vế theo bước mới, R05 tách equals/kết quả. ArithmeticAdventure two_ops120→130, single/generic đang có khoảng riêng giữ nguyên. R02 thêm raftVersion2 opt-in/default/form Tạo–Sửa/OCR: từng khúc đơn vị trên bờ dưới sông, mặc định8 thành2 hàng4; tap chuyển320ms vào một bè, tap lại shore ghost undo; chọn0…a, không subset group/cap b. Nút canonical gỗ+bè+mũi tên ở giữa phía trên sông, thả drift650ms rồi chấm a−selected.size; chọn8 trả0, sai giữ lượng và đưa bè về, reduced instant/timer1100/shutdown cancel. Reuse forest_log/cta_play_plate/fruit_transfer_arrow/phase3_bundle_tie; không generation/mockup crop. Compiler/domain/PRNG/exact fingerprint raftVersion2 riêng, groups v1/absent/historical giữ nguyên.

**Admin authoring trong quyền đã có:** form gm_1791230211855_04bpn hiển thị draftv1/order4/a8/b4; chọn mode mới và giọng metadata “Con ghép gỗ trên bờ thành bè rồi thả xuống sông nhé!”, Lưu & Chơi thử ngay chuyển đến saved preview **gm_1791230211855_04bpn_v2**, trạng thái Bản nháp, v1 vẫn chọn được. Không bấm Chơi thử/Xác nhận/Xuất bản, không đổi thứ tự/placement hoặc phát thưởng. Evidence UI `/tmp/math-raft-v2-admin-saved.png` không phải gameplay thumbnail. Shared source/compiler/preview/client cùng runtime; parity/regression chưa chạy. Gallery default R02/source/blueprint fingerprint invalidate R01–R08 và two_ops; ảnh WebP/batch/server storage confirm/Founder Canvas/mobile/đếm/undo/thả hết còn pending. Không tự debug/test/typecheck/browser gameplay/API/DB/ENV; chỉ source editing và authoring UI theo quyền trước. Files riverGames/arithmeticAdventure/river-games/practice-space/phase3-fields, report/contract/README/SETUP và nhật ký cập nhật; không Git mutation.

**Founder yêu cầu bè thật/nút hoàn thành/đường cong06/10/2026:** thay composition forest_log đứng+nơ/wood arrow bằng asset AI độc lập river_raft (8 gỗ thẳng, hai dây thừng, không lá/nơ) và completion_button (đĩa gỗ/dấu tích mint, không text/equal). PNG/shared manifest/prompt provenance lưu canonical; left/middle/right là frames của chính prop runtime để lặp đúng1–10 selected units,42×140px, không lấy pixel mockup; selected amount/shore undo/chấm/thả hết giữ nguyên. Shared completionControl dùng cho RiverBoard confirm R01–R03, gift legacy và Phase3 các nút Xác nhận (gồm Cộng); math equals trong phương trình không đổi, không thêm confirm cho câu vốn chọn trực tiếp. Preload Game/DragDrop/Phase3 và Admin fields/compiler prompt/session prompt nêu nút hoàn thành.

**Chuyển động dùng chung:** riverMotion author centerline theo art forest_stream nativecontent(0,215,2172,339), nội suy waypoint smoothstep và transform cùng background; R02 từx0→900 trong1900ms, angle theo tiếp tuyến/fade cuối, sai reset riverPoint(0). R06/R07 observer đưa vật vào nước rồi dùng cùng helper, không diagonal xuyên bờ. Finite duration+350 deadline, reduced instant, destroy/shutdown hủy timer/tween/listener; observer cancel các flight khi kết thúc. R02 vẫn gm_1791230211855_04bpn_v2/Bản nháp từ lần lưu trước, source visual runtime dùng chung preview/client; không author/publish revision mới vì a/b/config/placement/response IDs giữ nguyên. Không tự duyệt Canvas/art.

**Files/handoff:** riverGames, riverMotion mới, completionControl mới, Phase3GamesScene, DragDropScene, river-games, lessonSession, phase3-fields, shared assets/manifest/prompt, contract/report/README/SETUP. Gallery source/asset/shared-types fingerprint invalidates R01–R03/R06/R07 và shared confirm consumers; actual WebP/batch/server storage confirmation và Founder Canvas/alpha/mobile/count/module/curve/audio/input QA pending. Không chạy debug/test/typecheck/gallery checks/browser/API/DB/ENV hoặc Git mutation; chỉ source/art authoring theo ảnh góp ý, chưa tái hiện gameplay.

**Founder yêu cầu ráp lại khi sai và đổi dấu check R0206/10/2026:** RiverBoard raftVersion2 feedback sai clear Work.selected, hủy tween bè, tháo mọi module, reset riverPoint(0)/alpha/angle và phục hồi alpha/removed của toàn bộ khúc trên bờ; bé ráp lại từ đầu, không tự chọn đúng và giữ session outcome/lịch sử sai. Generate launch_raft_button độc lập bằng image_gen: nút gỗ bàn tay đẩy bè buộc dây ra nước, không dấu tích/equal/chữ; reference chính river_raft runtime, không crop mockup. PNG/prompt/shared manifest/content frame canonical; completionControl nhận assetKey theo bối cảnh, preload RIVER_ART dùng nút mới riêng R02 v2. Đường trôi cong hiện hành giữ nguyên; control shared khác/lịch sử giữ nguyên. Áp cùng preview/client của draft gm_1791230211855_04bpn_v2, không đổi blueprint/data/revision/placement hoặc publish. Source/art fingerprint invalidate gallery; actual WebP/server confirm và Founder manual Canvas/mobile/input/ráp lại/alpha pending. Không debug, test/typecheck/lint/gallery check/browser/API/DB/ENV hoặc Git mutation theo quy tắc Founder. Files riverGames/completionControl/shared manifest/PNG/prompt, mechanic contract/report/README/SETUP và nhật ký cập nhật.

**Founder chốt ý nghĩa nút hoàn thành dùng chung06/10/2026:** yêu cầu không dùng hình bè riêng vì cần thay nút dấu bằng ở các mini game Sông khác. Generate completion_button v2 độc lập: bàn tay kem giơ ngón cái trong viền hoa gỗ/lá xanh, không dấu tích/equal/chữ/vật theo gameplay; xem art và đăng ký PNG/prompt/content frame/version2.0.0 canonical. RiverBoard R02 v2 bỏ launch_raft_button và dùng cùng completionControl như R01/R03/legacy R02; helper chỉ dùng canonical completion_button, consumer Phase3 confirm và gift legacy cũng nhận cùng hình mới. Không thêm bước xác nhận cho game vốn chọn đáp án trực tiếp; math equals trong biểu thức giữ glyph. Giữ reset sai tháo bè/trả tất cả khúc về bờ và đường trôi cong. Asset bè/nút check cũ không còn runtime reference cho vai trò completion, file/prompt chờ Founder nghiệm thu v2 rồi dọn theo Rule24, không coi duyệt ý nghĩa là duyệt art runtime. Không đổi immutable blueprint/revision/data/placement; R02 gm_1791230211855_04bpn_v2 vẫn nháp theo evidence trước. Preview/client cùng source, gallery source/manifest/asset fingerprint invalidated các shared-confirm consumers; actual WebP/server confirm/Canvas/mobile/alpha/input/parity/regression pending. Không chạy debug/test/typecheck/lint/gallery checks/browser/API/DB/ENV/Git mutation. Files riverGames/completionControl/shared manifest/new PNG/prompt, contract/report/README/SETUP và log cập nhật.

**Founder duyệt nút chung, tự publish bè và làm lại cây lá06/10/2026:** Founder yêu cầu publish R02; thao tác UI Xác nhận phiên bản trên gm_1791230211855_04bpn_v2 bị Admin từ chối “Preview response chưa đúng”, nút Xuất bản vẫn disabled. Không bypass gate/debug; Founder trả lời “ok vậy để tao tự xuất bản”, dừng publish theo steering. Danh sách Admin tại lúc lưu lá vẫn hiển thị bè v2/Bản nháp; chưa xác nhận đã publish. Nút completion_button v2 được Founder duyệt ý nghĩa/runtime theo ảnh; dọn PNG/prompt check v1 và launch_raft_button cũ không còn consumer/manifest theo Rule24, giữ generated originals ngoài runtime.

**R01 cây trên đảo:** source read HomeLandingScene cơ chế hover/rơi để tham khảo thao tác, không lấy/crop pixel landing/mockup. Generate river_leaf_island bare tree trên đảo cỏ/cát nhỏ, không lá in sẵn; lưu PNG/prompt/provenance/shared manifest và content frame. Runtime gắn đúng a leaf_particle lên tips cây theo frame; cây450px ở(-470,505), bảng phép tính chuyển phải(260,295), leaf60px và hitbox quy đổi. Tap từng lá ghi selected rồi sway/fall550ms vào centerline, riverMotion trôi2100ms/fade cuối; cho tap nhiều lá đồng thời, không cap b. Completion bàn tay chung tại(230,875), chấm a−selected.size khi flight kết thúc, deadline3400ms/lá. Sai cancel flow/timer/tween, trả tất cả lá về cây/clear selected, giữ attempt history; reduced instant, resize giữ lượng, destroy/shutdown cleanup. LeafVersion2 opt-in/default, compiler validate1/2/prompt, PRNG/exact fingerprint riêng; absent/1 giữ kiểu hàng lịch sử. Form Tạo/Sửa/OCR có lựa chọn/tóm tắt, R02 field đổi dấu tích→bàn tay.

**Admin authoring:** mở form gm_1791230176002_c7enr/order7/a7/b3, chọn Cây trên đảo, giọng “Con chạm lá trên cây cho rơi xuống sông, rồi chạm bàn tay hoàn thành nhé!”, Lưu thay đổi thành công về kho, danh sách xác nhận **v2/Bản nháp**; immutable gm_1791230176002_c7enr_v2, giữ order7/grade1/Sông/skill, không publish hoặc sửa trạm khác. Saved preview hiển thị v2/Bản nháp, v1 còn trong dropdown; evidence `/tmp/math-leaf-v2-admin-saved.png` là trạng thái Admin, không phải gameplay thumbnail. Preview Admin/client chung source/compiler; giữ history v1. Gallery live asset/source/shared-types/default blueprint fingerprint invalidation; actual WebP/server confirm pending. Không click chơi thử/Canvas hoặc chạy debug/test/typecheck/lint/domain/gallery/browser gameplay/API/DB/ENV/Git mutation; parity/regression/Canvas/mobile/alpha/đếm/fall/curve/audio/input/reduced thực tế chờ Founder manual QA. Files riverGames, river-games, practice-space, phase3-fields, shared assets/manifest/prompt, mechanic-contract/report/README/SETUP và nhật ký cập nhật.

**Founder làm rõ cây xanh và component riêng06/10/2026:** yêu cầu cây phải có tán xanh đầy đủ như landing, sau đó gắn lá/quả đếm riêng; không dùng cây trơ cành. Reuse river_apple_tree canopy xanh canonical, leaf_particle/tree_apple/pear/berry đã kiểm kê và xem art. Generate riêng river_tree_island_base nền đảo cỏ/cát oval thấp, không scene/tree/vật đếm baked; lưu PNG/prompt/provenance/content frame/shared manifest. Runtime R01 leafVersion2 cây450 tại(-470,505)/island90 tại(-470,735), mười slot theo tán, leaf64/fruit70; tính tâm theo cuống dưới lá/cuống trên quả để gắn vào tán. Tán xanh giữ cố định, chỉ a component đếm rơi; cùng sway550/riverMotion2100/confirm/wrong reset/reduced/lifecycle hiện hành. Cây trơ cành cũ không còn preload/consumer, status superseded-awaiting-green-tree-Founder-QA, dọn sau khi bản thay thế được nghiệm thu theo Rule24.

**Config/authoring:** RIVER_TREE_TOKENS định nghĩa leaf_particle/táo/lê/dâu với tên/đơn vị; treeTokenAssetId có form Tạo–Sửa/OCR “Vật đếm trên cây”, compiler whitelist, legacy v1 chỉ lá, absent fallback lá, default R01 v2 lá. Prompt gọi đúng vật/lượng, PRNG/exact fingerprint gồm asset chọn, preload bao phủ mọi variant. Admin gm_1791230176002_c7enr chọn Lá vàng, metadata giọng chung không hardcode loại quả, lưu thành **gm_1791230176002_c7enr_v3/Bản nháp**, a7/b3/order7/SGK giữ nguyên, v1/v2 lịch sử giữ. Không tạo trạm độc lập/client catalog hoặc publish màn lá; preview/client shared renderer/compiler. Kho Admin cùng lượt hiển thị R02 gm_1791230211855_04bpn_v2 **Đã xuất bản**, Founder tự publish theo steering trước, không phải agent đã publish. Client API placement/revision parity chưa kiểm. Saved preview xác nhận v3/Bản nháp và dropdown v1/v2 lịch sử; evidence `/tmp/math-green-tree-v3-admin-saved.png` chỉ trạng thái authoring Admin, không gameplay/gallery thumbnail.

**Handoff:** riverGames, river-games/practice-space, phase3-fields, shared manifest/base PNG/prompt, mechanic contract/report/README/SETUP. Gallery source/shared-types/asset/default fingerprint invalidate R01/consumer dùng chung; actual images/server confirmation pending. Không tự debug/test/typecheck/lint/domain/gallery check/browser gameplay/API/DB/ENV/Git mutation; Canvas/mobile/canopy attachments/đếm cả1–10/bốn vật/click/fall/curve/audio/reduced/resize/regression Founder manual QA pending.

**Founder chỉnh sao/bàn tay và thu hoạch Nene06/10/2026:** bỏ ngôi sao feedback đúng trên bảng phép tính của toàn bộ runtime Phase3 thuộc world `subtraction_river`; các phần thưởng cuối màn và glyph dấu bằng toán học giữ nguyên. Rà source các renderer RiverBoard/ArithmeticAdventure/DragDrop/NumberLine: thao tác xác nhận Sông dùng canonical `completionControl`/bàn tay, không thêm bước xác nhận cho câu chọn đáp án trực tiếp. R03 `harvestVersion:2` treo đủ táo trên tán xanh canonical, cho chạm mọi quả kể cả hái hết; Nene canonical cầm rổ di chuyển hứng theo hàng đợi, táo rơi và rổ nhún nhẹ, chỉ chấm lượng đã hái khi bấm bàn tay sau các chuyển động. Sai trả toàn bộ táo lên cây và làm rỗng rổ để ráp thao tác lại, giữ attempt history; đúng điền số trừ vào ô khuyết. Reduced motion/resize dùng trạng thái selected và deadline hữu hạn, Nene mặc định ẩn khi có catcher; đổi pose giữ visibility để tránh nhân vật trùng.

**Admin authoring đã lưu:** game `gm_1791230370007_0m247`, immutable draft `gm_1791230370007_0m247_v2`, trạm8/Lớp1/Sông/sub_within_10_drill, dữ kiện7−□=4 (b3) giữ nguyên. Form Tạo/Sửa/OCR có lựa chọn “Táo trên tán — Nene hứng vào rổ” và nhánh lịch sử1; default/compiler/practice fingerprint cùng version2, không ghi đè revision cũ. Admin UI xác nhận danh sách v2/Bản nháp sau lưu. R01 `gm_1791230176002_c7enr_v3` nhận sửa sao qua shared runtime, không đổi blueprint; R02v2 đã published bởi Founder theo danh sách Admin. Không tự publish các nháp; Founder manual review/xuất bản.

**Files/evidence/gate:** Phase3GamesScene, LessonScene, riverGames, river-games, practice-space, phase3-fields, shared manifest frame `nene_carry_basket/basket_front` từ prop runtime có sẵn (không crop mockup); contracts/report/README/SETUP đồng bộ. Gallery source/default/shared-types/manifest fingerprint đổi, ảnh WebP thực và server batch/counter confirmation pending. Không chạy debug/test/lint/typecheck/gallery checks, không chơi Canvas/browser test, không API/DB/ENV/Git mutation; runtime/parity/mobile/input/audio và ảnh gallery do Founder manual QA pending. Proof trang Admin lưu tại `/tmp/math-harvest-v2-admin-saved.png`, chỉ chứng minh bản nháp, không phải ảnh gameplay/gallery.

**Founder còn thấy sao trên R03 —06/10/2026:** ảnh feedback7−3=4 cho thấy sao ở cạnh trái bảng. Source vẫn có nhánh tạo `icon_star` tại(0,345) trong Phase3GamesScene.afterAnswer, lần trước chỉ gate bằng worldId. Bỏ hoàn toàn nhánh sao trang trí feedback đúng của renderer Phase3, không phụ thuộc metadata vùng/profile của preview; giữ sao chỉ mục nhiệm vụ/count/calendar, map badge và phần thưởng cuối màn vốn khác vai trò. Rà RiverBoard/ArithmeticAdventure/FeedbackSequence source không có nhánh tạo sao feedback bảng khác. Không kết luận payload preview có worldId nào khi chưa đọc Admin; chỉ loại bỏ điều kiện có thể bỏ lọt. Không đổi dữ kiện/immutable revision/placement; R01v3/R03v2 và các game dùng shared renderer nhận cùng runtime. Source fingerprint gallery thay đổi; ảnh mới/server confirm và Founder Canvas QA pending. Files Phase3GamesScene, mechanic-contracts, README, SETUP; không browser gameplay/debug/test/typecheck/lint/gallery checks/API/DB/ENV/Git mutation.

**Founder bốn màn R04–R07 —06/10/2026:** R04 không hiện kết quả hai bên, giữ ? trong socket; dịch hai khay/đặt vật ở lòng khay và hạ ô so sánh riêng785, lựa chọn dấu960. Loại vật canonical lá vàng/táo/lê/dâu có TeacherSelect và validator; không tạo asset mới. R05 observationVersion2 táo tự rụng từ các pin tán xanh vào rổ Nene, queue hứng hữu hạn trước khi hiện chọn dấu; R06 version2 cây xanh trên đảo tự thả lá/rơi/trôi theo riverMotion trước chọn số. Reduced motion chốt trạng thái, lifecycle cleanup/timer hữu hạn; sai giữ cảnh quan sát để chọn lại, không trả cây đầy trái với biểu thức. R07 chọn đúng cầu: bỏ nhãn số, phóng2.5/dịch giữa sông850ms, chờ cùng FeedbackSequence; reduced ráp tĩnh. Ngôi sao feedback bảng đã bỏ ở shared Phase3 từ lượt trước, không tạo thêm.

**Admin evidence:** authoring trên phiên Admin đã được phép; form cấu hình mới và Lưu thay đổi xác nhận danh sách: `gm_1791230445412_qpemc_v2` nháp/trạm2, `gm_1791230485938_6exiw_v2` nháp/trạm3, `gm_1791230429454_sydd0_v2` nháp/trạm11; a/b/secondA/secondB/operator/zeroCase giữ nguyên payload đang có. Reorder Admin tự dịch trạm khác, không dùng catalog source để gắn tuyến. R07 `gm_1791230493091_xaa95_v1` nháp/trạm12 giữ dữ kiện/version, shared runtime animation đổi; không publish. Danh sách hiện hành thấy14 trạm, hai game bus lịch sử không thấy nên không phục hồi. Proof authoring `/tmp/math-river-order-2-3.png` và `/tmp/math-river-four-drafts.png`, không phải thumbnail/ảnh gameplay nghiệm thu.

**Files/gates:** riverGames, Phase3GamesScene, river-games, practice-space, phase3-fields; mechanic-contracts/report/README/SETUP đồng bộ. Defaults/config/compiler/practice context có observationVersion2; shared scene áp dụng preview và client. Gallery runtime/default/shared-types fingerprint invalidates R04–R07 và consumers shared helpers; ảnh WebP/batch/server confirmation, parity/regression/Canvas/mobile/audio/input/count/cầu/padding ? do Founder manual QA pending. Không chạy debug/test/typecheck/lint/check:template-gallery/browser gameplay/API/DB/ENV hoặc Git mutation.

**Sông source đang chờ Admin —06/10/2026:** sửa R05 autoplay bằng update driver750ms/queue/ready idempotent/deadline theo số táo, phục hồi sau resize. R01leafVersion3 và R03harvestVersion3/compiler/default/Admin form/numberAnswerCards đã code ba số duy nhất một đúng, click bay380ms/drop nhận socket/chấm số chọn, giữ chạm cây; không dùng bàn tay. Mở form Admin trước khi Founder yêu cầu dừng nhưng chưa lưu version3 thành công; R01v3/R03v2 hiện hành chưa chuyển config. Dừng toàn browser theo chỉ đạo mới, immutable drafts cập nhật/manual Canvas/gallery/parity pending; không tuyên bố đã fix thực tế. Source riverGames/river-games/phase3-fields/practice context có version, owner mechanic/README/SETUP. Không test/debug/deploy.

**Founder vẫn thấy like ở cây —06/10/2026:** ảnh cho thấy R01leafVersion2/R03harvestVersion2 đang lưu vẫn đi nhánh bàn tay; code trước chỉ bật thẻ ởversion3, Admin chưa chuyển do Founder dừng browser. Sửa visual runtime dùng ba thẻ cho cảversion2/3, không thay dữ kiện/expected hoặc accepted domain của immutable version2. Renderer tạo ba số duy nhất, đúng một expected, xoay vị trí theo a+b; click/drop cùng helper bay380ms vào socket, sai flow cây/rổ hiện hành. Compiler lời hướng dẫn của câyversion2 không nhắc bàn tay, Admin label mô tả đúng. R01 `gm_1791230176002_c7enr_v3`, R03 `gm_1791230370007_0m247_v2` nhận UI qua cùng runtime preview/client; không tạo/lưu/publish revision mới, không thao tác Admin. Files riverGames/river-games/phase3-fields/contract/README/SETUP; fingerprint/gallery thực/Founder Canvas/mobile/parity pending, không browser/test/debug/check/Git mutation.

**Founder phản hồi sidebar và quản lý phạm vi feature07/10/2026:** screenshot còn “Bản đồ đảo”; tại lúc đọc, layout source đã là “Quản lý bản đồ” nhưng RegionMapEditor còn title cũ. Chưa đọc bundle/runtime hoặc browser cho phản hồi này nên không kết luận cache/bản deploy cũ, cũng không nhận đổi label sidebar trước đó là thay đổi mới của lượt này. Sửa nguồn dùng chung `admin-map-navigation.ts` (label/root/detail URL), nối layout (desktop/mobile/breadcrumb cùng items), MapManagement list/detail/back/card link và RegionMapEditor title. Hai URL Sông legacy redirect thẳng tới detail canonical; next.config thêm compatibility `/admin/maps/*` như các mục Admin khác. README/SETUP bỏ hướng dẫn chính sang curriculum/manual draft đã lỗi thời; owner Admin ghi nguồn nav chung. Không đổi API key, payload, DB, map publish/revision, path renderer hoặc quyền chơi.

| Phạm vi phản hồi | Nguồn/consumer đã đối chiếu source | Kết quả |
|---|---|---|
| Sidebar/active/breadcrumb/mobile | layout + ADMIN_MAP_NAVIGATION | Cùng tên Quản lý bản đồ và root /maps |
| List/detail/back/card entry | MapManagement/RegionMapEditor + adminMapDetailHref | Cùng tên/canonical URL; bỏ title Bản đồ đảo |
| Route cũ và Admin prefix | hai legacy pages + next.config | Redirect direct detail; /admin/maps có alias tương đương |
| Map/path/preview/client | workflow đối chiếu nguồn chuẩn + owner Admin/path hiện hành | Giữ renderer/payload/revision; không nhận đã sửa path trong lượt label này |
| Hướng dẫn và quy trình | README/SETUP/content-admin-integration/shared workflow | Sửa hướng dẫn cũ; thêm bảng scope trước code và closure từng consumer |

Nguyên nhân quy trình của bỏ sót: chốt theo màn/file đang sửa, chưa có danh sách nơi dùng và điều kiện hoàn thành xuyên lớp; label/URL/hướng dẫn bị lặp nên cập nhật không đồng bộ. Shared workflow bổ sung phạm vi feature: điểm vào/route, UI/runtime, dữ liệu/phát hành/cache, ảnh/docs; mỗi dòng ghi nguồn chuẩn, tất cả consumer, thay đổi/giữ/không áp dụng, bằng chứng hoặc pending. Feature mới nối đủ entry→form→API→preview/client→publish/cache/gallery; sửa feature truy ngược consumer và giữ history/compatibility. Không thêm vòng xin duyệt cho source đã giao, không suy typecheck thành runtime QA.

File lượt này: mới `apps/web/src/lib/admin-map-navigation.ts`; sửa layout, map-management, region-map-editor, hai redirect pages, next.config, README, SETUP, owner Admin, shared workflow và mục log này. Chỉ đối chiếu source/tên/route, không chạy test/typecheck/debug/API/browser cho phản hồi map/sidebar vì quyền checks trước thuộc gallery; không ENV/Git mutation. Bản sidebar đang hiển thị screenshot và runtime/manual QA còn chưa xác minh; không tuyên bố đã kiểm màn hình thật.

**Founder sửa thứ tự sidebar07/10:** Tổng quan phải là điểm đầu, trước Quản lý bản đồ. Layout đang lấy thứ tự nhóm từ lần xuất hiện đầu trong items; map item đứng trước dashboard làm cả nhóm Nội dung game lên đầu. Đã đưa dashboard lên trước map item trong nguồn dùng chung; desktop/sidebar mobile dùng cùng navigation nên cùng thứ tự. Đọc skill ui-ux-pro-max và tra hướng dẫn navigation consistency; đây là lỗi xếp thứ tự khi triển khai, không phải chỉ dẫn của skill. Owner Admin ghi rõ thứ tự chuẩn. Chỉ sửa layout/owner/log, không test/debug/browser/API/ENV/Git mutation; kiểm màn hình thật chưa thực hiện.

**Founder yêu cầu lưu thiếu sót UX vào workflow để các lượt sau đọc07/10:** bổ sung section `ux-ui-review-before-and-after-change` trong owner shared workflow hiện có, không tạo doc/skill mới hoặc hardcode vị trí menu. Nội dung phân biệt đọc skill UX trước quyết định với dùng shadcn cho component; thiết kế thứ bậc theo người dùng/tác vụ, xem toàn luồng và ảnh hưởng tới phần cũ, kiểm layout/thứ tự focus thực sự suy ra từ grouping/array/Set/CSS/responsive, rồi đánh giá lại trước bàn giao. Quy mô ghi nhận theo thay đổi, không ép thêm plan/vòng duyệt hoặc chạy mọi test. Tách source/typecheck với evidence UX thực tế, không suy screenshot lệch do cache khi chưa kiểm. Router thêm tuyến UX/UI, navigator thêm conditional link tới đúng section và docs index thêm điểm đọc; giữ nội dung chi tiết một owner. Sử dụng skill-creator cho cập nhật định tuyến navigator nhỏ, không sửa ui-ux-pro-max/shadcn, không thêm quyền browser/debug.

File lượt docs: `docs/phases/shared-asset-screen-workflow.md`, `router/AGENTS.md`, `.agents/skills/phase-workflow-navigator/SKILL.md`, `docs/README.md` và mục log này. Chỉ đổi workflow/định tuyến tài liệu; không runtime/UI/DB/R2/ENV/Git mutation. Kiểm tài liệu tĩnh: `pnpm check:docs` và `pnpm check:docs-log-policy` PASS. Validator `skill-creator/scripts/quick_validate.py` chưa chạy được vì cả Python hệ thống và runtime bundled thiếu module `yaml`; frontmatter skill không thay đổi. Đã đối chiếu skills-lock để giữ ui-ux-pro-max chỉ cho Admin web, game-ui-ux cho Canvas của bé. Không coi kiểm tài liệu là test UX trên browser.

<a id="embedded-browser-orientation-2026-10-06"></a>
<!-- log-meta: {"taskId":"embedded-browser-orientation-2026-10-06","features":["mobile_orientation"],"ids":[],"eventDate":"2026-10-06","status":"open","decisionStatus":"active","owner":"SETUP_AND_DEPLOYMENT.md"} -->
### Xoay ngang khi mở từ chat —06/10/2026

Founder manual báo Zalo/Discord không xoay ngang. Đọc source mobileFullscreen/index: requestFullscreen hiện không thử orientation lock, portrait overlay chỉ hướng dẫn tắt khóa xoay. Thêm best-effort landscape lock sau explicit fullscreen/standalone action, feature detection/catch; không await lock để tránh kẹt input, không tự fullscreen lúc tải trang. Bổ sung Discord trong UA heuristic (không coi là phát hiện đầy đủ mọi webview), thêm hướng dẫn parent mở menu→trình duyệt→Safari/Chrome ngay portrait overlay. Host app có thể khóa viewport và website không thể bảo đảm ép xoay; MDN ScreenOrientation.lock nêu giới hạn mobile/fullscreen. README/SETUP đồng bộ. Files index.html/mobileFullscreen; không đổi ENV/blueprint/gallery gameplay. Không browser/test/debug/production/UA-device verification, không deploy/Git mutation; Founder Zalo/Discord/Android/iOS manual QA pending.

<a id="social-share-image-2026-10-06"></a>
<!-- log-meta: {"taskId":"social-share-image-2026-10-06","features":["social_share","documentation"],"ids":[],"eventDate":"2026-10-06","status":"open","decisionStatus":"active","owner":"SETUP_AND_DEPLOYMENT.md"} -->
### Ảnh preview khi chia sẻ link —06/10/2026

Founder gửi ảnh Discord/chat link math-lands chỉ có title/description, yêu cầu thêm ảnh. Source index game có OG title/description nhưng thiếu og:image; thêm URL public tuyệt đối, secure_url/type/dimensions/alt/site/url và Twitter summary_large_image/title/description/image. Reuse toàn canonical loading-clearing-v1.png1672×941, copy public/social/math-lands-share-v1.png; không mockup crop hoặc browser capture. README/SETUP ghi public path/domain/version/cache/deploy. Không ENV mới. Chưa deploy, chưa kiểm crawler/HTTP/production/browser; không chạy debug/test/check/Git mutation. Founder yêu cầu dừng browser: dừng và siết AGENTS§8, không mở lại/điều khiển browser cả authoring/localhost/preview nếu chưa cho phép tác vụ hiện tại, quyền Admin cũ không suy thành quyền lượt mới.

**Founder chọn ảnh landing —06/10/2026:** thay social ảnh rừng bị chê bằng nguyên PNG screenshot landing Founder gửi `codex-clipboard-f8df7889-7939-47ac-9d90-59e9c20bd8f5.png`, copy `public/social/math-lands-share-v2.png`; không chỉnh/crop/generate, không dùng screenshot làm runtime sprite. OG/Twitter URL đổi tênv2/alt/dimensions từ header PNG; xóa socialv1 đã bị Founder từ chối, giữ ảnh canonical rừng nguồn nguyên vẹn. README/SETUP đồng bộ. Chưa deploy/crawler/cache production check; không mở browser/test.

<a id="docs-review-feedback-2026-10-05"></a>
<!-- log-meta: {"taskId": "docs-review-feedback-2026-10-05", "features": ["documentation", "asset"], "ids": [], "eventDate": "2026-10-05", "status": "closed", "decisionStatus": "superseded", "owner": "AGENTS.md"} -->

## Review tối ưu docs — rules version asset và đọc log, 05/10/2026

Founder yêu cầu giữ bản asset mới nhất sau khi chốt và đọc nhật ký có chọn lọc. Đã cập nhật plan review §2.1/§5.1 và CSV baseline; bổ sung AGENTS§24/§25 cùng owner `shared-asset-screen-workflow.md`/`documentation-policy.md`. Bản asset thay thế phải chuyển consumer rồi dọn ảnh/prompt cũ; consumer bất biến chưa chuyển an toàn cần Founder xác nhận phương án/ngoại lệ. Log cũ không đọc mặc định, vẫn tra pending/decision/revision liên quan. Đề xuất metadata index + helper, chưa tạo script/index. [Plan review](documentation-reorganization-founder-review-2026-10-05.md).

Chưa xóa/gộp docs hoặc ảnh, chưa thực hiện toàn plan, chưa tiếp tục Phase3/publish Admin. Kiểm tĩnh nội dung/link và bảo toàn phần không được góp ý PASS; `node scripts/check-doc-log-policy.cjs` PASS (349 Markdown, 222 anchor duy nhất). Đối chiếu hash CSV: chỉ bốn file baseline rule/policy/log dự kiến đổi, mọi file baseline còn tồn tại. Không browser/ENV thật/Git mutation. Bước tiếp theo là Founder review plan, rồi đối chiếu danh sách cụ thể theo gate đã đề xuất.

## Lịch sử được tập trung

Các snapshot dưới đây giữ dữ kiện từng thời điểm; câu “pending/chưa triển khai/chưa cho phép” cũ có thể đã được thay bởi mục mới hơn.

<a id="log-0001"></a>

### Các cập nhật trước tiêu đề chính

Nguồn: `README.md`

> **Sông native seamless —05/10/2026:** Founder cho phép script nối mép runtime AI. Tile v5 riêng giữ93,84% pixel v4/source hash, sửa128px mép phải; `pnpm check:region-map-art` PASS mean0/max0. Admin preview/form draft mới chọn v5; saved revision không tự thay, manual Canvas/mobile/gallery pending. Sông vẫn chưa released/publish/15game. Không ENV/key mới. [Handoff](phases/phase-03-grade1-expansion/README.md), [script](../scripts/repair-river-tile-seam.py).

> **Sông preview manual QA —05/10/2026:** Admin map có mô phỏng đầu/giữa/hoàn thành tuyến, khung FIT desktop/tablet/mobile và nút tới mép nối; không ghi tiến độ/reward và không tự tạo trạm. Candidate runtime v4 đã thêm, native seam vẫn fail6.1129/max217; chưa publish/mở Sông. Đang chờ Founder cho phép script nối mép kỹ thuật trên runtime tile AI; chưa chỉnh pixel bằng script. Không ENV/key mới. [Handoff](phases/phase-03-grade1-expansion/README.md).

> **Sông map publication —05/10/2026:** Admin có publish UI/API với manual QA, immutable map pointer, draft/published/catalog conflict guard và kiểm native seam/runtime/15 trạm/compiler/boss/prerequisite/deck. `pnpm check:region-map-publication` kiểm transaction mocked. Chưa publish DB thật: cả ba tile candidate native seam fail, runtime đảo chưa released;15 game chưa triển khai. Game/Web typecheck, authoring/snapshot/gallery checks PASS; Canvas/mobile/gallery thật pending. Không ENV/key mới. [Handoff hiện hành](phases/phase-03-grade1-expansion/README.md).

> **Sông API/cache —05/10/2026:** đã thêm read-only `/api/learning/region-map`, published Admin map+placement snapshot nhất quán, và client cache service30s/dedupe/timeout8s/scene guard. `pnpm check:region-map-snapshot` kiểm provenance/expiry/empty replacement/rollback. Sông vẫn chưa released; chưa nối gameplay world-map, chưa publish map hoặc tạo15game. Không ENV/key/migration mới. [Handoff](phases/phase-03-grade1-expansion/subtraction-river-delivery.md#snapshot-apicache-chuẩn-bị-rollout--05102026).

> **Sông Phép Trừ —05/10/2026:** Founder duyệt concept V3 sông lớn/cầu ngang. Đã thêm Admin Phaser map preview tại `/curriculum/maps/subtraction_river` và entry Game `/map-preview.html`, node/foot-anchor dùng chung với map client, placements Admin thật, pool3 panels/culling/finite retry. Tile runtime độc lập còn **native seam failed**, chưa publish/mở đảo/client consumer. `pnpm check:region-map-art` kiểm PNG chỉ đọc và hiện báo fail đúng gate. [Trạng thái triển khai](phases/phase-03-grade1-expansion/subtraction-river-delivery.md). Không ENV/key mới; gallery revision invalidated, actual batch/capture/manual Canvas QA pending.

#### Sông Phép Trừ — gói đầu Admin map,05/10/2026

Đã bắt đầu plan: Admin có màn **Biên soạn bản đồ Sông** ở `/curriculum/maps/subtraction_river`, API `/api/admin/region-maps/subtraction_river` GET/POST và contract shared cho draft layout/background assetId. Mỗi lần lưu draft tạo immutable revision mới, chặn xung đột phiên sửa; đọc placements live, không sửa nội dung15 game Cộng hoặc phát hành Sông. Chưa có Canvas preview/publish/client map consumer trong gói đầu.

Hai bảng additive `game_region_map_versions`/`game_region_map_heads` có trong schema migration; lần lưu draft đầu qua API Admin provision riêng hai bảng trong transaction, không seed/change games. Không chạy migration/POST live trong lượt này vì shell không có phiên Admin. Founder đăng nhập Admin rồi mở Chương trình & kỹ năng → Sông → Biên soạn bản đồ Sông. Không ENV/key/service mới; local reload Web, Vercel build/deploy Web cùng source theo quy trình sẵn có, giữ key hiện tại. `pnpm check:region-map-authoring`, Web typecheck và `pnpm check:template-gallery` PASS; Canvas/mobile/DB draft thật/gallery còn pending. [Handoff](phases/phase-03-grade1-expansion/README.md), [mockup map để review](phases/phase-03-grade1-expansion/mockups/p3-sr-path-v1.png).

#### Tối ưu client mobile — Founder duyệt, 05/10/2026

Runtime hiện hành **`phase3-v24-client-performance`**, giữ gameplay đã nghiệm thu. Màn thưởng pool sồi/tia sáng, counter tại chỗ, sửa scale24–36px, resize chốt tổng thay vì replay, watchdog active-time6giây; handoff phục hồi input40giây. Budget96MiB xử lý cả image Phase3/shared không còn consumer, pin preload cache-hit/live/paused/loading/global animation. Không hạ backing render hoặc đổi art trước số đo. [Báo cáo triển khai](CHANGELOG.md#log-0084).

Script mới `pnpm check:client-performance`; Game/Web typecheck, performance, addition, sorting, celebration/gallery đã kiểm. iPhone12 Canvas/FPS và49ảnh gallery mới còn Founder manual QA. Giữ15published game Cộng tại API hiện hành, không đổi payload/revision/placement;12trạm là baseline đã bàn giao. Không ENV/key/service/dependency/migration mới; không cần lấy hoặc gán key mới ở local/Vercel. Local reload Web/Game/preview; Vercel Founder phát hành đồng bộ hai project cùng source theo quy trình hiện có. Chưa commit/push/deploy hay browser tự test.

#### Plan Sông Phép Trừ — Founder review05/10/2026

[Plan chi tiết tiếng Việt](phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md) đã được Founder chốt15 trạm (14 thường+boss10 câu), miền số trong10→đến20, ba mini game mới+ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật dù bé chưa qua màn. Các loại/mode có trong Admin để Founder manual check theo AGENTS§20. Làng Cộng hiện15 published placement theo API local Admin (boss av_019 order15); các mô tả12/19 phía dưới là handoff lịch sử. Yêu cầu Admin tạo/publish map và nội dung trước client, snapshot Admin hiện nhanh rồi API fresh thay dữ liệu tạm. Chỉ tài liệu review; chưa triển khai tính năng/schema/ENV/script mới. [Art/audio](phases/phase-03-grade1-expansion/subtraction-river-art-and-audio.md), [Admin/runtime/API](phases/phase-03-grade1-expansion/subtraction-river-delivery.md). Cả năm mục review đã chốt; mockup/asset và Founder manual QA còn pending, chưa code/publish Sông; giữ work package hiệu năng iPhone12.

#### 03D — ăn mừng và dãy liên tiếp, Founder 05/10/2026

Mỗi lượt xếp hết trứng: đúng avatar `chosenAvatarId` đổi sang pose celebrate, Nene sang wave; cả hai nhảy hai nhịp trước khi gate cho chuyển lượt/kết quả hoặc hoàn thành preview. Animation được quản lý bởi `FeedbackSequence`; resize không hủy gate, reduced motion giữ pose vui và không nhảy, đổi reduced motion giữa feedback không treo completion. Reuse canonical actor assets hiện có.

Admin Tạo/Sửa/OCR dùng số nhỏ nhất (0–99), số lượng2–6 và hướng tăng/giảm; dãy tự sinh liên tiếp từng đơn vị. Ví dụ số nhỏ nhất2,5trứng: `2,3,4,5,6` hoặc `6,5,4,3,2`. Server compiler cũng chặn gap/trùng/sai miền; chỉnh metadata không lách validator. Dãy cũ bị nhảy số phải sửa số nhỏ nhất/số lượng rồi lưu, form báo rõ. Lượt chơi mới v2 chọn ngẫu nhiên điểm bắt đầu trong miền bài, giữ số lượng/hướng và tạo dãy liên tiếp; descriptor v1 lịch sử không đổi generator. Không sửa bài đã lưu/DB tự động.

Runtime `phase3-v23-consecutive-sorting` kế thừa sửa multi-stone v22. Local: Web/Game cùng source, reload Admin và mở lại preview; Vercel: Founder phát hành đồng bộ hai project theo quy trình có sẵn. Không ENV/key/service/dependency/migration mới, không cần lấy hoặc gán thêm key; giữ cấu hình local/Vercel. Đã cập nhật `.env.example` bằng comment, không đọc ENV. Kiểm `node scripts/check-sorting.cjs` bao phủ9.216 replay, validator/server boundary, actual Admin range controls, ba avatar, Nene, gate/resize/reduced motion; Game/Web typecheck và `pnpm check:template-gallery`. Canvas/audio/touch và WebP thực tế pending Founder QA; chưa browser, commit/push/deploy.

Ảnh `sorting` cần tạo lại sau đổi visual/runtime; fingerprint toàn Game invalidate gallery revision chung. Giữ batch/resume/repair/retention hiện hành. Founder dùng Thử lại ảnh cho mẫu này hoặc Tạo lại toàn bộ ảnh; chưa capture/upload ảnh mới do chưa có quyền browser, không claim đã duyệt ảnh/R2.

#### Sửa game Sắp xếp số — 05/10/2026

03D lấy `levelId` từ blueprint đã resolve (bao gồm Admin preview), gửi đủ `sequence:<index>` theo đúng ID của game; bỏ bản ghi hoàn thành giả cho ô đầu và chặn đặt lại tổ đã đầy. Lỗi `Incomplete or invalid response` trước đây do preview không truyền levelId, model giữ `nf_008` và gửi ID sai. Giữ đáp án lần đầu khi chấm; xếp sai rồi sửa vẫn được hoàn thành tương tác và được đánh giá theo lần đầu.

Đã bỏ số thứ tự dưới tổ chim, giữ số trên trứng. Tạo/Sửa và OCR review dùng chung cấu hình **Thứ tự bé cần xếp**: Từ bé đến lớn / Từ lớn đến bé; descending dùng `sortVersion:2`, bài legacy giữ ascending. Replay giữ hướng đã chọn. Reuse toàn bộ asset canonical hiện có.

Runtime hiện hành `phase3-v21-sorting-response`; local chạy Web và Game cùng source, reload Admin/khởi động lại chơi thử sau cập nhật. Khi Founder phát hành Vercel, build/deploy cả Web và Game từ cùng source bằng quy trình hiện có. Không thêm ENV/key/service/dependency/migration; không cần lấy hoặc gán key mới ở local/Vercel. PASS: `node scripts/check-sorting.cjs`, Game/Web typecheck, `pnpm check:template-gallery`. `pnpm check:teacher-forms` đã render49 form rồi FAIL assertion A06 ở dòng28 (actual7/expected9), ngoài phạm vi sorting; không sửa test A06 ở lượt này. Canvas/touch/audio và ảnh WebP thực tế chưa kiểm; Founder manual QA pending.

Scene/runtime đổi làm fingerprint gallery hiện hành đổi; giữ batch/resume/retention và ảnh cũ trong storage theo contract. Chưa capture/upload ảnh thật vì chưa có quyền browser; mẫu ảnh `sorting` cần tạo lại bằng **Thử lại ảnh**, hoặc **Tạo lại toàn bộ ảnh** cho toàn revision. Mở modal không tự capture.

> **Runtime 02/10/2026:** Quyền Admin được xác thực trực tiếp qua Google OAuth + `ADMIN_EMAILS` (đã bãi bỏ hoàn toàn cơ chế mã OTP/MFA nội bộ theo chỉ đạo Founder để loại bỏ ma sát). Sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai. [Source/evidence/hạn chế](CHANGELOG.md#log-0078). Migration, cấu hình dịch vụ và Founder QA còn pending. Browser audio mặc định; AUDIO-001 vẫn OPEN.

#### Gallery — thử lại từng card, 05/10/2026

Kiểm lại lần ba: khôi phục handler/spinner picker đã quay về source cũ; HTTP kiểm bundle Admin cổng3000 xác nhận đang phục vụ `retry(t.id)` và worker sửa riêng. Test JSX/gallery và Web typecheck PASS; chưa browser/Canvas/R2 thật, không đổi ENV.

Sửa theo test lần hai: handler card đã truyền ID cụ thể; spinner/aria-busy giữ đến server confirm, footer hiển thị mã mẫu. Bấm card tạm dừng full batch đang resume và giữ tiến độ; muốn resume phần còn lại dùng nút Tiếp tục ảnh thiếu. Kiểm handler JSX thật trong Node và trạng thái worker; Canvas/R2/browser thực tế còn Founder QA pending. Không đổi cấu hình môi trường.

**Thử lại ảnh** chỉ chụp và lưu mẫu mặc định của card đó, cập nhật pointer/URL WebP mới trong kho hiện tại; không tạo full batch hoặc chụp các mẫu khác. Nút có cả trên card đã có ảnh. **Tiếp tục ảnh thiếu** resume UUID batch cũ theo pending từ server, giữ ảnh đã lưu; **Tạo lại toàn bộ ảnh** chủ động tạo generation mới cho toàn catalog. Mở/scroll/card lỗi vẫn không tự capture. Server kiểm file ảnh sửa trước khi cập nhật index; retention bảo vệ ảnh sửa/current/backup. [Contract](phases/phase-03-grade1-expansion/admin-game-gallery.md). Không thêm ENV/key/service/dependency/migration; local và Vercel reuse R2 sẵn có, dev fallback disk như trước. Fingerprint toàn Game vẫn có thể invalidate các mẫu khác khi source đổi. Kiểm gallery mock/temp storage và typecheck; Canvas/R2 thực tế và Founder manual QA pending.

#### Phase 3.B — toàn kho game để Founder manual QA, 04/10/2026

Thư viện Admin hiện rõ **Mã mẫu** trên từng thẻ và mẫu đang chọn; hiển thị mã/tên màn Rừng cùng các mã trạm Cộng tham chiếu từ catalog gốc. Có thể tìm `A02`, `nf_008` hoặc `av_001` để đối chiếu plan. A02 là mẫu Nhảy tiến trên tia số; nf_008 là màn Bước Nhảy Trên Phiến Đá Sỏi dùng mẫu number-line. Chi tiết trong [contract gallery](phases/phase-03-grade1-expansion/admin-game-gallery.md). Thay đổi thông tin Admin, không thêm cấu hình môi trường.

Admin có49 lựa chọn:17 preset cũ,18 profile H1–M3,13 bài tăng cường vàboss10 câu B10. Có cấu hình mẫu/manual tại `/games/new` và `/games/[id]/edit`; bật **Chơi thử bản nháp ngay trong form** để thao tác trước khi lưu, hoặc saved preview để thử bài gốc/Chơi mới. Các mode mới opt-in;17 preset Admin cũ giữ nguyên; seed Rừng hiện có thêm bus `nf_018`. Tạo nhanh profile bằng `/games/new?template=M3` (thay mã bằng H1/I2/J2/K2/L3/B10…).

Runtime **`phase3-v19-template-gallery`**: Web và Game cần cùng code revision, refresh Canvas preview sau cập nhật; triển khai production đồng bộ hai project theo hướng dẫn hiện có. Không ENV/key/service/dependency/migration mới; không chạy lại seed Phase2 để upgrade. Asset bus/clock/cube/cuboid nằm trong shared registry, prompt sidecar bên cạnh, generate bằng built-in image_gen. Chưa deploy/commit/push. Typecheck Web/Game PASS; chưa browser/runtime/cloud QA hoặc mở năm đảo.

[Report để thử từng game, cấu hình và33 công thức](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md). Hiện process Admin3000/Game5174 lắng nghe, chưa xác nhận page render. Nếu server đã tắt, dùng lệnh dev hiện có; không thay giá trị cấu hình môi trường.

#### Phase 3.D/E — Làng Phép Cộng, 04/10/2026

Theo yêu cầu Founder, Làng Phép Cộng là đảo kế sau khi hoàn thành 18 placement Rừng (`nf_018` và boss `nf_010` gồm trong đó). World map được xếp trái sang phải/hàng trên xuống: Rừng ở trái trên, Cộng kế bên. Source hiện có 19 placement Cộng, đường đi riêng, boss Sư Tử Vàng 10 lượt, background orchard tile, animation mở đảo một lần, sound cue và catalog/validator cho offline + API fallback. Các đảo sau còn khóa. Founder chưa review Canvas/art/gameplay; không có browser tự động chạy. [Bản bàn giao, mapping 19 trạm và checklist review](CHANGELOG.md#docs-migrated-addition-village-delivery). Không có ENV, API key, dependency hay migration mới.

##### Chặng nền tương thích trước bản bàn giao toàn kho — lịch sử

#### Phase 3 — nền tương thích, 04/10/2026

Scope Phase 3 hiện hành: 111 node curated (18 placement Rừng +93 node mới), 35 hồ sơ draft và thử đủ 33 dạng bài. Gameplay/Admin source đã có, Founder QA pending; chưa mở năm đảo. Chặng nền tương thích đã sửa Admin edit, routing story, ID/version ghép hình và fallback validation nhiều câu. Replay mới dùng descriptor v2; descriptor v1 giữ generator cũ.

Game nâng cấp đầu tiên 03O có mode opt-in khoanh hình đã đếm (`markingMode: trace`), reuse asset dây/chốt hiện có. Trong Admin Tạo/Sửa → Thám tử hình ghép → Cách tự đánh dấu khi đếm, chọn khoanh bằng các đỉnh; lưu nháp rồi mở Chơi thử. Mỗi hình khoanh đúng có màu pastel riêng và hình nhỏ trong khay bên phải. Hình mới nổi rõ một giây rồi giữ màu nhẹ. Chạm hình trong khay để làm nổi hình đó trên bảng, chạm lại xem tất cả; vuốt/wheel cuộn khay. Khoanh lại cùng hình bỏ màu/viền và hình nhỏ tương ứng, giữ màu các hình khác. Không hiện số đếm hoặc hình chưa tìm. Bài cũ không có field này giữ cách chơi cũ. Mode đi qua validator/compiler/replay và có thể tắt trong form sửa. Chưa Founder manual QA; quy trình từng màn yêu cầu review màn này trước màn kế tiếp.

Runtime `phase3-v16-legacy-compatible-practice-v2`: Web và Game phải chạy/phát hành cùng code revision rồi refresh Canvas preview. Không chạy lại seed Phase 2 để upgrade vì có thể overwrite v1/placement. Chặng này không cần ENV, key, service, dependency hoặc migration mới; giữ cấu hình local/Vercel hiện tại. Chưa deploy, chưa browser/runtime/cloud QA. Typecheck Web/Game PASS.

Founder manual: mở `/games/[id]/edit` để kiểm sửa tên không đổi dữ kiện 0/steps/options; `/games/[id]/preview` để chơi bài gốc rồi thử Chơi mới cho story/dãy số/ghép hình/boss ba bước. Game giữ draft khi thử. Các run/history/reward Forest cũ được giữ; chưa chuyển boss Forest sang manifest 10 câu. Xem [handoff 3.B](CHANGELOG.md#log-0106).

<a id="log-0002"></a>

### Bãi bỏ hoàn toàn cơ chế mã OTP/MFA nội bộ — 02/10/2026

Nguồn: `README.md`

##### Bãi bỏ hoàn toàn cơ chế mã OTP/MFA nội bộ — 02/10/2026

Theo chỉ đạo trực tiếp của Founder ngày 02/10/2026, toàn bộ cơ chế đòi hỏi mã xác thực 2 lớp OTP/MFA nội bộ (vốn gây cản trở và lỗi chặn khi lưu bản nháp) đã được bãi bỏ 100%. Quyền hạn quản trị Admin và Editor được bảo đảm trực tiếp và an toàn qua hệ thống đăng nhập Google OAuth kết hợp danh sách trắng email `ADMIN_EMAILS`. Toàn bộ giao diện nút bấm OTP/MFA đã được dỡ bỏ khỏi Header và các Modal; các API ghi dữ liệu không còn chặn thao tác lưu nháp của Admin.

<a id="log-0003"></a>

### Sửa lỗi Chơi thử — 02/10/2026

Nguồn: `README.md`

##### Sửa lỗi Chơi thử — 02/10/2026

Lỗi truy vấn khiến bước xem game bị chặn trước đó đã được giải quyết triệt để. Start nay chỉ kiểm membership/read và đọc pinned version; không ghi DB. Ticket HMAC 30 phút dùng BETTER_AUTH_SECRET hiện có, gắn đúng user/OAuth session/version/hash/runtime. Thao tác chấp nhận và xuất bản game diễn ra mượt mà không bị gián đoạn.

<a id="log-0004"></a>

### Preview lifecycle và Admin colors — 02/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`

##### Preview lifecycle và Admin colors — 02/10/2026

Sửa lỗi khởi tạo game sau khi API start đã thành công: Phaser chưa inject scene events/load khi scene mới được constructor tạo; preview nay gắn listener trong init hook sau Systems.init. Test headless giữ events undefined trước init để tái hiện đúng lỗi, không tạo EventEmitter sớm như mock cũ. Chưa xác nhận browser render thực tế.

Notice/StatusBadge dùng đầy đủ class literal và safelist: Tailwind không còn loại mất màu severity ghép tên động. Toàn bộ Admin dùng chung lỗi rose đỏ, cảnh báo amber, thành công emerald, thông tin sky; viền trái rõ, icon đúng severity và spacing. Dashboard KPI có 4 accent, table headers nền kem, card/button/field hover đồng bộ. Preview chỉ có một vùng feedback, lỗi dừng trạng thái đang kết nối và timeout, không còn hai thông báo mâu thuẫn.

`pnpm check:admin-style` compile CSS thật và kiểm đủ 8 notice/badge variants + 4 KPI accents. Đã kiểm CSS HTTP của server local có đủ màu; không mở browser. Không thêm ENV; `.env.example` ghi chú script QA, các giá trị giữ nguyên. Game API/safeUUID có thay đổi đồng thời ngoài scope; được giữ nguyên, test loader dùng package shared-types thực.

<a id="log-0005"></a>

### Form tạo game dễ hiểu — 02/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`

##### Form tạo game dễ hiểu — 02/10/2026

- Picker tìm theo tên/nhóm, cuộn tối đa 320px: hiện 17 mẫu biên soạn thuộc 13 mechanic runtime. Con số trên giao diện được tính trực tiếp từ `GAME_TEMPLATES` (tổng mẫu) và số mechanic duy nhất trong registry; không hardcode. Phase 3 không tự mở.
- Form hiển thị tham số đúng mẫu; compiler server tính đáp án. “Kiểm tra luật và đáp án” kiểm phạm vi, phép tính, lựa chọn và đáp án; không kiểm SGK, không thay chơi thử. Có tooltip và giải thích ba mức tư duy bằng ví dụ; mức này không phải điểm/xếp hạng bé.
- Không bắt nhập mã skill/số chủ đề. Chọn mục tiêu bằng tên từ curriculum lớp 1 của vùng; server lấy mã/chủ đề canonical. Không chọn vẫn lưu nháp/chơi thử được (`unmapped`, topic 0), không gán mặc định giả “đã đối chiếu SGK”. Publish giữ gate mục tiêu verified và preview đúng revision.
- Sau lưu chuyển thẳng sang chơi thử. Tại preview có thể bổ sung/đổi mục tiêu bằng tên: PATCH tạo revision mới, đưa về draft, giữ nguyên revision/proof/exam snapshot cũ; phải chơi thử và xác nhận revision mới. Xung đột active version trả 409, node sai vùng trả 400; ghi API vẫn author + MFA.
- Không thêm ENV hay migration. Giọng đọc browser mặc định, AUDIO-001 natural tiếng Việt + phản hồi tức thì vẫn OPEN. Không tự mở browser; Founder manual kiểm bố cục/chạm/Canvas.

<a id="log-0006"></a>

### Theme shadcn và form validation — 02/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`

##### Theme shadcn và form validation — 02/10/2026

Founder yêu cầu thay toàn bộ theme Admin và cho phép components/dependencies/skill GitHub. Đã rà nguồn đang duy trì: [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin) (15.5k sao tại thời điểm rà), [Kiranism dashboard](https://github.com/Kiranism/next-shadcn-dashboard-starter) (7.1k), [shadcn-ui/ui](https://github.com/shadcn-ui/ui) (125k). Đây là mẫu tham khảo và thư viện upstream; không phải nghiên cứu thống kê toàn thị trường CMS 2026. Các pattern chọn: semantic tokens, light/dark, sidebar compact, data table, Radix keyboard tabs/tooltip, field validation. Giữ Next14/React18/Tailwind3 thay vì bê nguyên starter Next16/Tailwind4 vào source.

- Cài [skill chính thức shadcn](https://github.com/shadcn-ui/ui/tree/d75a96ab781f3d659be1ad287347d5887ce9f2fc/skills/shadcn) bằng skill-installer; có ở `~/.codex/skills/shadcn` và `.agents/skills/shadcn` cho Antigravity. Entry matches commit `d75a96ab`; [manifest hashes](phases/phase-02-admin-platform/shadcn-skill-provenance.json). Upstream MIT license lưu cùng bundle và UI sources. Skill local admin-cms-ui-ux được viết lại thành project adapter, công khai đây là skill tự viết, không giả skill từ repo.
- CLI chính thức nhận diện Tailwind v3/Radix và thêm Button/Card/Tabs/Tooltip/Input/Alert/Badge/Skeleton/Field/Label/Separator vào `apps/web/src/components/ui`. `components.json` lưu aliases. Card/Alert có điều chỉnh theme/adapter; Field responsive classes chuyển từ container-v4 sang breakpoint v3. Dùng component source, không chỉ cài package rồi bỏ đó.
- Thay CSS nền tảng, bật Preflight để loại viền browser outset; bỏ style body warm và selector specificity cao. Theme slate/indigo, Inter Variable bundle local (có Vietnamese), card trắng/viền mảnh, sidebar248px/topbar68px, các trang dùng semantic surface/text/border. Chế độ tối lưu riêng `math-admin-theme` trong localStorage; không đụng game progress/audio. Native modal explicit margin:auto sau reset.
- Thay action buttons toàn Admin, KPI dùng Card, feedback dùng Alert/Badge/Skeleton. Curriculum dựng lại bằng Tabs/Card, cuộn ngang khi hẹp, tìm kỹ năng/chủ đề, technical IDs thu gọn, tỷ lệ xuất bản dùng dữ liệu thật. Tạo game từ kỹ năng truyền nodeId và prefill vùng Rừng Số Học được hỗ trợ.
- React Hook Form + Zod cho metadata tạo game, thêm kỹ năng và tạo đề; inline FieldError/aria-invalid, kiểm whitespace/độ dài/ID/số nguyên/phạm vi. Giữ constraint phần thưởng UI hiện có. Server math compiler/MFA/publish/revision gates giữ nguyên, client schema không thay server validation.
- Không thêm ENV hoặc migration. Dependencies web: Radix primitives, cva/clsx/tailwind-merge, react-hook-form/@hookform/resolvers, @fontsource-variable/inter; Zod hiện có được tái sử dụng. Local và Vercel chỉ install lockfile + build Web/redeploy source khi Founder yêu cầu; không lấy key mới cho theme. `.env.example` chỉ append comment write-only.

Files: globals.css/tailwind.config/components.json/root layout; mọi page dưới `apps/web/src/app/(admin)`, admin ui/mfa/theme-toggle, admin-query; lib utils/admin-form-schemas; UI registry sources và licenses; web package.json/pnpm-lock; check-admin-style/check-phase2; router/skills-lock/project adapter/upstream skill bundle; đồng bộ README/SETUP/phase docs. Source giữ working tree, không commit/push/deploy. Browser manual QA chưa được thực hiện theo Rule 8; không dùng build PASS để khẳng định Founder đã hài lòng thị giác.

<a id="log-0007"></a>

### Phase 3 plan review và bộ tài liệu — 02/10/2026

Nguồn: `README.md`

##### Phase 3 plan review và bộ tài liệu — 02/10/2026

**7 mini-game từ đề toán — đã duyệt, triển khai từng mẫu:** [Plan và handoff](phases/phase-02-admin-platform/seven-new-mini-games-plan.md) giữ MG-03 đủ tam giác/vuông/chữ nhật/ngũ giác và Admin Tạo/Sửa/Chơi thử cho từng game. MG-01 “Số lớn nhất / Rổ nhiều nhất” (`select_extreme`, `03N`) đã có form thông số, runtime Canvas với animation/sound, chấm optionId/ties và practice cùng seed client-server; campaign sync/chốt màn kiểm active published version/placement/prerequisite và ledger thưởng một lần. Reuse art hiện có; không generate sprite mới ở mẫu này. Trạng thái `implemented-awaiting-Founder-QA`, còn kiểm phụ kiện/visual/audio/luồng thật; Theo yêu cầu tiếp tục, MG-02 “Số bé nhất / Rổ ít nhất” cũng đã có Tạo/Sửa/OCR review/preview thật, target min và số 0/rổ rỗng; MG-03 “Thám tử hình ghép” (`count_composite`, `03O`) cũng đã có form/preview đủ tam giác/vuông/chữ nhật/ngũ giác, geometry kiểm toán/multi-target/rectangle policy/retry/practice;3 sprites mới được generate độc lập. MG-01–07 implemented-awaiting-Founder-QA; Founder manual QA còn pending. Xem tại [Admin Tạo game](http://localhost:3000/games/new) → chọn mẫu → Lưu nháp và Chơi thử. `node scripts/check-extreme.cjs` và `node scripts/check-extreme-exam.cjs` (thêm `--minimum` kiểm riêng MG-02) kiểm logic/scene/SQL/bridge không dùng browser hoặc DB thật; Game/Web typecheck/build PASS. Không thêm ENV/dependency/migration; redeploy cả hai projects với revision `phase2-pinned-v4-categories`, chưa deploy ở lượt này.

Đã audit [plan Phase 3](CHANGELOG.md#docs-migrated-implementation-plan-2026-10-02), thêm [64-row curriculum map + 54 kịch bản](phases/phase-03-grade1-expansion/curriculum-level-map.md), [screen inventory](phases/phase-03-grade1-expansion/screen-inventory.md) và các contracts/asset inventory/verification tại [README phase](phases/phase-03-grade1-expansion/README.md). Đây là thay đổi tài liệu draft: chưa mở năm vùng, chưa code/generate/deploy. Theo góp ý Founder 02/10/2026, mục tiêu là trò chơi bổ trợ tạo hứng thú với toán; không yêu cầu phủ toàn bộ SGK. Nội dung được chọn, thứ tự chơi và mechanic candidates còn chờ review 03.1. Không đổi cấu hình môi trường hoặc cách triển khai. Đã bổ sung [mô tả nâng cấp bằng tiếng Việt](phases/phase-03-grade1-expansion/nang-cap-mini-game-va-cau-hinh-admin.md), có cấu hình Admin, hiển thị game và cách giữ bài cũ; các nâng cấp này chưa được code.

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

MG-03 kiểm riêng bằng `node scripts/check-composite.cjs`; isolated SQL/bridge được bổ sung trong `check-extreme-exam.cjs`. [Contract03O](phases/phase-02-admin-platform/mockups/03O-count-composite.prompt.md). Không tự OCR graph tùy ý; Founder visual/input/audio/phụ kiện/publish thật còn pending.

**MG-04 — Kiểm kê giỏ quà /03P (02/10/2026):** đã có Tạo/Sửa/OCR review và preview Canvas cho2–3 loại, count/options/range/layout/seed; tự đánh dấu từng vật, chia trang trên điện thoại, trả lời từng ô, retry chỉ nhóm sai, replay seeded đổi count/asset/bố cục. Reuse5 sprites canonical, không generate mới. [Tạo game local](http://localhost:3000/games/new) → Kiểm kê giỏ quà → nhập thông số → Lưu nháp → Chơi thử; Chơi mới thử variant. Checks `node scripts/check-categories.cjs` và `node scripts/check-extreme-exam.cjs` (+--minimum) kiểm compiler/scene/SQL/bridge. Typecheck/build Game+Web và regressions chạy trong lượt này; Founder art/touch/audio/form/publish/assignment thật vẫn pending. MG-01–04 implemented-awaiting-Founder-QA, MG-05–07 planned.

Không thêm/sửa/xóa ENV/key, dependency hoặc migration: giữ key/cấu hìnhlocal và Vercel hiện hành, không cần lấy key mới. Khi phát hành, redeploy **Web+Game** cùng runtime `phase2-pinned-v4-categories`, worker OCR riêng cũng redeploy; acceptance cũ chơi thử/xác nhận lại. Không sửa score/lịch sử đã nộp. Guest-import/stale-offline và rig phụ kiện gameplay limits vẫn mở; Phase1 seed/Phase3 paused giữ nguyên. Chưa commit/push/deploy.

**MG-04 UI sửa theo Founder 02/10/2026:** bản hiện hành là **một rổ chứa toàn bộ vật, ba số chọn trực tiếp**. Hỏi táo rồi cà rốt/loại tiếp theo, giữ nguyên vật và vị trí. Đã bỏ bảng/ô gỗ cạnh/icon trên cùng/marker/paging/arm được mô tả trong handoff đầu. Tạo/Sửa/preview dùng scene03P và form luật mới; scoring/retry/replay/server giữ. Reuse wicker_basket canonical, không generation. Revision hiện `phase2-pinned-v5-category-basket` thayv4; phát hành cần redeploy Web+Game và worker riêng, acceptance cũ chơi thử lại. Không ENV/key/dependency/migration mới, giữ cấu hìnhlocal/Vercel và không cần lấy key mới. Founder visual/audio QA pending; chưa commit/push/deploy. `/games/new` chọn Kiểm kê giỏ quà → Chơi thử; reload preview cũ để nhận runtime mới.

**Review tiếp MG-04 (02/10/2026):** Founder yêu cầu giỏ nhỏ hơn và vật rải lung tung nhưng phải nằm trong giỏ. Basket cao420 thay620; seeded scatter trong ellipse lòng giỏ, góc±12°, giữ khoảng cách giữa các silhouette và không cắt qua miệng rổ. Toàn bộ vật vẫn hiện; vị trí không đổi khi chuyển câu. Reuse art, không ENV/key/dependency/migration mới. Runtime hiện `phase2-pinned-v6-category-scatter`; phát hành redeploy Web+Game/worker riêng đồng bộ, acceptance cũ chơi thử lại. Giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Manual visual/audio QA tiếp tục pending, chưa commit/push/deploy.

**MG-04 review03/10/2026 — tỷ lệ theo ảnh2:** Founder bác tỷ lệ giỏ420/fruit64; sửa sang giỏ190/fruit84 ở bài mẫu đúng mức DragDropScene, không scale nhỏ cả hai. Trộn vị trí có jitter/xoay, cho phép che nhẹ và nhô qua miệng rổ, sort theo y để vẽ sau–trước; vẫn thấy đủ và giữ vị trí qua câu. Bản này thay ràng buộc ellipse/no-overlap ở review trước. Current revision `phase2-pinned-v7-category-pile`, redeploy Web+Game/worker riêng khi phát hành và refresh preview. Không ENV/key/dependency/migration mới; giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Founder visual/audio QA pending; không commit/push/deploy.

**MG-05 — Tìm hình quanh mình / 03Q:** đã thêm mechanic `count_life_shapes` vào Shared, Canvas Phaser, Admin Tạo/Sửa, OCR manual review và preview thật. Bé đếm 4 loại hình (vuông/tròn/chữ nhật/tam giác) từ các vật đặt trên một bảng rồi chọn đáp án số trực tiếp; Admin chỉnh danh sách vật, hình mục tiêu, góc, seed và miền practice. Reuse assets hình cơ bản; tạo độc lập bánh quy, khung tranh, cúc áo và đĩa có alpha/provenance. Revision `phase2-pinned-v9-life-shapes`; typecheck/build được xác minh khi hoàn tất lượt này. Manual Founder QA visual/audio/input/responsive/Admin/OCR/publish/assignment/phụ kiện pending; MG-01–05 chưa accepted, MG-06/07 còn planned. Không thêm ENV/key/dependency/migration; không deploy/commit/push.

**MG-05 tinh chỉnh UI theo Founder:** bỏ icon hình tròn/vuông minh họa phía trên bảng; vật trả lời đúng chỉ phóng 1.5× theo scale gốc rồi thu về (sửa lỗi đặt scale tuyệt đối của Phaser). Revision mới: `phase2-pinned-v9-life-shapes`; cần refresh preview và Founder QA.

<a id="log-0008"></a>

### Rà soát số lượt mở rương trên toàn bản đồ (03/10/2026)

Nguồn: `README.md`

#### Rà soát số lượt mở rương trên toàn bản đồ (03/10/2026)

Seed Rừng hiện có 18 placements: 17 mini-game thường có cấu hình 3 lượt và boss riêng; boss là luồng riêng. Runtime và API nay chặn cấu hình mini-game thường dưới 3 lượt (Admin có thể đặt từ 3 trở lên). Bộ đếm được tách theo policy version để các lượt đã lưu từ chính sách cũ không rút ngắn chu kỳ mới. Cột `policy_version` được thêm vào ledger lượt hoàn thành; cần chạy `pnpm db:migrate`, rồi redeploy Web và Game cùng revision. Không thêm ENV/key. Game/Web typecheck PASS; chưa chạy migration trên database thật hoặc kiểm tra trình duyệt.

**MG-03 Thám tử hình ghép — highlight dễ nhìn (03/10/2026):** sau đáp án đúng, từng hình được tô xanh ngọc `#42D4D8` với viền teal đậm `#087984`; giữ khoảng1.3 giây mỗi hình và chuyển tuần tự cách nhau1.45 giây. Reduced motion vẫn lần lượt hiển thị màu nhưng không pulse. Không thêm asset, ENV, dependency hay migration; Game typecheck PASS, Founder manual visual QA pending.

<a id="log-0009"></a>

### Phase 2 — bảy mini-game toán

Nguồn: `README.md`

#### Phase 2 — bảy mini-game toán

MG-01–07 có implementation trong Admin CMS, Phaser runtime và luồng nội dung tương ứng; xem [plan bảy mini-game](phases/phase-02-admin-platform/seven-new-mini-games-plan.md). MG-07 dùng mechanic `match_picture_sum` / screen 03S. Các màn còn chờ Founder manual QA trước khi phát hành. Thay đổi không thêm biến môi trường, dependency hoặc migration.

**03S nối tổng — sửa ghép cặp (03/10/2026):** mỗi phép tính nay sinh đúng một thẻ kết quả; validator chặn lưu nếu tổng không thuộc miền hoặc không có thẻ tương ứng. Bỏ số nhiễu để số thẻ phải bằng số hàng, tránh danh sách kết quả tràn khỏi màn. Revision `phase2-pinned-v12-picture-sum-parity`; Game/Web typecheck PASS, Founder manual QA pending. Không thêm ENV/dependency/migration.

**03S layout correction (03/10/2026):** moved the equation trays and result-card column right within the wooden board, with shared connector endpoints following their new positions. Runtime revision `phase2-pinned-v14-picture-sum-layout`; Game typecheck and Founder visual QA status are tracked in the Phase 2 handoff. No new environment variables, dependencies, or migrations.

**03S layout follow-up (03/10/2026):** moved equation rows and result cards slightly down, shifted both columns farther right, and kept connector endpoints in sync. Revision `phase2-pinned-v14-picture-sum-layout`; Game typecheck PASS. Founder visual QA pending. No new environment variables, dependencies, or migrations.

##### Google Analytics for the Game client

The Phaser client supports GA4 with `VITE_GA_MEASUREMENT_ID` (measurement IDs look like `G-XXXXXXXXXX`). It sends one `game_visit` event when the Game app launches; it does not send screen names, child/profile IDs, answers, level IDs, or query strings. Google Analytics can still collect standard browser/device technical signals; Google Signals and ad personalization are disabled. Get the ID in Google Analytics → Admin → Data streams → Web stream details → Measurement ID; set it in local Game environment configuration and in the Game deployment's Vercel project, then rebuild/redeploy Game. Do not put it in Web or server-only configuration. Disclose GA and the collected data in the site's privacy notice before production use.

<a id="log-0010"></a>

### Gameplay fixes from Founder screenshots (03/10/2026)

Nguồn: `README.md`

#### Gameplay fixes from Founder screenshots (03/10/2026)

- In 03N, counted fruit/objects now sit inside each basket instead of floating above it.
- 03Q now renders the randomized answer order stored in its `LessonSession`; it no longer rebuilds the authored fixed-order options at render time.
- 03R and 03S speak each new active group/row prompt when the prompt changes.
- Fixed the canonical `nf_016` bakery seed: its three sums are now distinct, so `validatePictureSums` accepts the level. Existing databases need the normal `pnpm db:seed:phase2` upsert before this corrected seed is served from the catalog.

<a id="log-0011"></a>

### Sửa 03M theo Founder — 04/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`

#### Sửa 03M theo Founder — 04/10/2026

Xe tám cửa alpha, portrait lớn nằm sau vỏ xe; trạm có sàn đào xuống/sàn xanh lên. Kéo khách xuống trước, đưa bạn chờ vào cửa trống sau; hành khách chuyển đi cùng xe. [Contract và checklist manual](phases/phase-03-grade1-expansion/03m-bus-stop-interaction.md). Canonical bus v3 +bus-stop v2 dùng cho M1/M2/M3 và B10. Refresh Canvas tại `/games/new?template=M3` để nhận asset/code mới. Giữ runtime content revision `phase3-v19-template-gallery`, không đổi schema/seed/ENV/key/service/dependency/migration. Deploy asset và client code cùng nhau theo quy trình hiện có; chưa deploy hoặc Founder QA.

<a id="log-0012"></a>

### Mỹ thuật/cast 3.B — Founder manual review

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`

#### Mỹ thuật/cast 3.B — Founder manual review

Trạm03M bên trái, xe bên phải chạy ra mép phải; nền đường, bụi bánh và engine tổng hợp nhỏ có mute/pause/shutdown.10NPC mới làm hành khách đa dạng, giữ mặt qua trạm;5boss riêng mỗi đảo có4pose và bộ chọn trong B10. J3 bỏ đĩa xanh, bày bánh kem/kem/sô-cô-la trên bàn, treo3đồng hồ; mẫu ăn bánh3giờ, ăn sáng cũ dùng bánh mì-sữa. H2/thước/lịch dùng asset đúng ngữ cảnh; jumper theo chosenAvatarId.

[Report manual và audit từng nhóm](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#9-rà-soát-mỹ-thuậtbối-cảnh-sau-founder-góp-ý), [catalog10NPC/5boss](phases/phase-03-grade1-expansion/npc-island-cast.md). Typecheck/static asset metadata chỉ xác nhận source; chờ Founder art/Canvas/touch QA. Refresh Admin/Game cùng runtime `phase3-v19-template-gallery`; không migration/seed/service/dependency/ENV mới. PNG+prompt trong shared registry đi cùng client deploy theo hướng dẫn hiện có, chưa deploy. Nếu dùng form draft J3 cũ, chọn Nạp lại mẫu để xem mẫu mới; bản lưu không tự đổi dữ liệu.

<a id="log-0013"></a>

### Admin chọn mini game có ảnh — 04/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`

#### Admin chọn mini game có ảnh — 04/10/2026

`/games/new` → **Xem thư viện**: modal49card có ảnh default gameplay thật và mô tả thao tác, search/filter,3–4cột desktop/1–2cột màn nhỏ. Một iframe/Canvas tạo ảnh tuần tự cho vùng đang xem; virtual rows, WebP480×270, IndexedDB/memory80ảnh. Preview form tạm dừng khi modal mở. Source/asset/font/default thay đổi làm mất hiệu lực cache; scene được chụp lại để ảnh theo game hiện tại. [Contract/rule](phases/phase-03-grade1-expansion/admin-game-gallery.md), [manual report§10](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#10-modal-chọn-game-có-ảnh--quy-tắc-cập-nhật-ảnh).

Runtime `phase3-v19-template-gallery`: đồng bộ Web/Game khi triển khai và build lại Game để lấy visual fingerprint mới; refresh hai ứng dụng. Dùng cấu hình preview/auth sẵn có, không thêm ENV/key/service/dependency/migration/seed. Không cần lấy key mới hay gán biến mới ở local/Vercel. Không deploy/commit/push trong lượt này. Typecheck PASS; Founder manual ảnh/Canvas/performance pending.

##### Gallery loading/layout fix — 04/10/2026

Bộ tạo ảnh ngoài viewport dùng timer riêng30Hz, tắt autofocus; vẫn một Canvas và capture scene thật. Modal flex theo chiều cao, danh sách cuộn riêng, card/skeleton/footer mới; lỗi bootstrap/handshake/revision hiển thị rõ thay loading vô hạn. Cache visual fingerprint tự đổi theo source Game; runtime vẫn `phase3-v19-template-gallery`. Reload Web/Game cùng code khi manual xem. Không ENV/key/service/dependency/migration mới; không cần gán biến mới local/Vercel. [Chi tiết và checklist](phases/phase-03-grade1-expansion/admin-game-gallery.md). Typecheck PASS; Founder manual ảnh/layout pending, chưa deploy.

##### Inline Canvas resume sau modal — 04/10/2026

Iframe form được gỡ khi mở thư viện và mount/handshake mới khi đóng; giữ dữ liệu form, unique request version bỏ phản hồi cũ. Phaser STOP/START chờ destroy thật, preview dùng timer riêng30Hz tĩnh/60Hz chơi thử, không autofocus. Có skeleton/timeout và Mở lại Canvas. Runtime vẫn `phase3-v19-template-gallery`; reload Admin/Game cùng code để manual kiểm. Không cấu hình/key/service/dependency/migration mới; không thêm biến local/Vercel. [Checklist](phases/phase-03-grade1-expansion/admin-game-gallery.md). Typecheck PASS; Founder Canvas/modal QA pending.

<a id="log-0014"></a>

### Runtime hiện hành v20 — art H/I/K/L và cache ảnh modal

Nguồn: `README.md`

#### Runtime hiện hành v20 — art H/I/K/L và cache ảnh modal

Web/Game phải cùng `phase3-v20-chibi-manipulatives`. Build lại Game để đóng gói11 canonical PNG/sidecar/manifest và visual fingerprint mới, cập nhật Web cùng code theo quy trình triển khai sẵn có; refresh cả hai khi manual review. Không ENV/key/service/dependency/migration mới, không cần lấy hoặc gán biến mới local/Vercel. Chưa deploy trong lượt này.

Đĩa/que lớn, que đo mới, lịch giấy,4toy solids và nền bãi cỏ không bàn đã gắn gameplay; trụ/nón optional Admin L1, bản cũ giữ2 loại. Gallery giữ DOM image đã decode (tối đa80) qua virtual scroll bên cạnh memory/IndexedDB; thay art/default vẫn chụp mới. [Report và checklist§11](CHANGELOG.md#log-0210). Game/Web typecheck PASS; Founder Canvas/touch/art/cache manual pending.

##### 00A — About tác giả (04/10/2026)

Landing có huy hiệu gỗ tròn bên phải nút **Gia Đình**, chỉ hiện nhân vật tác giả nằm giữa. Modal Canvas giới thiệu cảm hứng làm trò chơi khi con vào lớp Một, chỉ hiện email `trudyan141@gmail.com` và nhân vật Chibi được hư cấu hóa từ ảnh Founder gửi. Nhân vật có các sprite idle/chớp mắt/vẫy tay/nhìn trái/phải; tự vẫy tay chào sau 1 giây khi mở modal và vẫy lại khi được bấm. Nút đóng dùng asset `close_button` ở tọa độ chuẩn. Asset, prompt và manifest ở `apps/game/public/assets/shared/characters/author/` và `apps/game/public/assets/shared/asset-manifest.json`. Founder visual acceptance đang chờ. Không có biến ENV mới.

##### Mobile fullscreen và trợ giúp — 04/10/2026

Đã nối luồng được duyệt trong [báo cáo và bàn giao mobile](phases/mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026). Trên mobile, nút **MỞ RỘNG MÀN HÌNH** có ở landing, Gia đình và menu tạm dừng. Hướng dẫn Canvas có hai trang: mở rộng vùng chơi và lưu game tùy chọn. Chỉ người dùng chủ động chọn THÊM GAME mới mở prompt cài; đóng hướng dẫn luôn quay về đúng scene. Không popup cài ở lần mở đầu.

Canvas đo vùng nhìn thực tế, chừa safe area và refresh tọa độ chạm khi URL bar/rotation thay đổi. Trợ giúp đang mở đọc được khi xoay dọc; gameplay vẫn dùng rotate-state. Manifest ưu tiên fullscreen với identity/start URL `/`; icon Apple/192/512 và worker tiếp tục sinh qua build hiện có. Không đổi API/auth/điểm/tiến độ.

Kiểm logic không browser: `node scripts/check-mobile-display.cjs`. Typecheck: `pnpm --filter @math-for-kids/game typecheck`. Không ENV/key/dependency/migration mới; local và Vercel giữ cấu hình hiện có. Founder manual kiểm iPhone/Android, OAuth/Home Screen và thumbnail gallery còn pending; build không xác nhận trải nghiệm trên máy thật.

**Mobile fullscreen — sửa 04/10/2026:** Trang trợ giúp giữ nút TOÀN MÀN HÌNH khi chưa fullscreen/standalone, kể cả Safari thiếu API. Máy hỗ trợ gọi API trực tiếp trong pointerup; iPhone không hỗ trợ chuyển sang hướng dẫn Thêm vào Màn hình chính và nói rõ giới hạn. Đã fullscreen/standalone vẫn có Sao chép link. Không đổi ENV, key hay cấu hình local/Vercel; Founder kiểm Safari iPhone thật pending.

<a id="log-0015"></a>

### Ảnh modal hiện hành — tự lưu, batch và notification server (04/10/2026)

Nguồn: `README.md`

#### Ảnh modal hiện hành — tự lưu, batch và notification server (04/10/2026)

Modal **Xem thư viện** đọc index và WebP đã lưu từ backend, đủ ảnh thì không mở generator/iframe. Mẫu thiếu được Canvas ẩn hiện có tự chụp và tự lưu; không có trang xuất ảnh hoặc bước tải/import thủ công. Nút **Tạo lại toàn bộ ảnh** gọi backend tạo batch toàn catalog, bỏ cache và lưu generation mới; đóng modal vẫn tiếp tục, đóng tab thì resume khi vào Admin lần sau. Khung Admin hiện tiến độ và chỉ thông báo hoàn tất khi API server kiểm đủ file WebP đã lưu. Quy tắc này thay luồng chỉ IndexedDB/generator theo viewport ở các ghi chú lịch sử.

Reuse R2 private hiện có; local development chưa có R2 dùng `apps/web/.cache/template-gallery/`, production thiếu R2 chỉ fallback cache trình duyệt và báo batch không khả dụng. Không thêm ENV/key/package/service/migration; xem [setup](CHANGELOG.md#log-0070). Web/Game cùng source fingerprint/runtime; source/art/default đổi làm ảnh cũ mất hiệu lực. [Contract và checklist AI](phases/phase-03-grade1-expansion/admin-game-gallery.md#contract-triển-khai-hiện-hành--tự-chụp-tự-lưu-batch-và-thông-báo-server).

Kiểm logic không browser/ENV: `pnpm check:template-gallery`. Actual ảnh/R2/Canvas/performance vẫn Founder QA pending; không tuyên bố đã chụp toàn catalog chỉ vì mock check PASS. Không commit/push/deploy.

**Gallery compact cards 04/10/2026:** Card chọn game tự cao theo nội dung, hàng virtual đo chiều cao thực tế thay khung500px. Giữ đầy đủ mô tả/mã màn/cỡ chữ và ảnh đã lưu. Web typecheck PASS; Founder layout/scroll/resize QA pending. Không đổi ENV hay triển khai.

**Gallery WebP-only — Founder 04/10/2026:** Card chỉ tải WebP đã lưu; bỏ fallback vẽ/chụp từng ảnh khi mở/scroll/mount hoặc kho lỗi/thiếu. Chỉ nút tạo lại toàn bộ/resume backend batch chưa xong chạy Canvas. Sau server confirm, đọc lại index; modal hiển thị **Kho WebP** cùng location/prefix và số file đúng phiên bản. R2 dùng prefix `template-gallery/v1/<revision>/<generation>/`; dev chưa có R2 lưu `.cache/template-gallery/` dưới cwd Web. Không thay ENV/key/local/Vercel configuration. Source revision đổi có thể khiến bộ ảnh trước không còn hiện hành; không dùng ảnh cũ hoặc tự capture thay thế. Kiểm logic gallery PASS; actual R2/ảnh/manual QA pending.

<a id="log-0016"></a>

### Làng Phép Cộng — compiler/revision dự thảo, 04/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`

#### Làng Phép Cộng — compiler/revision dự thảo, 04/10/2026

Tuyến chính giữ12 trạm illustrated v2. Bản v3 chuẩn bị hai đáp án cho hai chuyến, bảo toàn blueprint v2/legacy và lựa chọn boss đủ7 kiểu; chưa kích hoạt renderer/art còn dang dở. Chạy `pnpm check:addition-village` để kiểm12 placement,6000 biến thể,500 boss seed và attempt validator theo revision. Không cần ENV mới, key mới hay thay cấu hình local/Vercel cho gói này. Xem [handoff Phase3](phases/phase-03-grade1-expansion/README.md). Thỏ nhận giỏ vẫn là draft lỗi viền; tích hợp gameplay, ảnh gallery và Founder manual QA còn pending.

**Gallery revision/R2 — sửa 04/10/2026:** R2 có ảnh khác revision không có nghĩa upload thất bại. Local gallery APIs dùng fingerprint live source thay compile snapshot của từng route; browser nhận backend revision, Canvas evidence vẫn validate trước lưu. Production server giữ build fingerprint. Counter kho cập nhật từ server progress; lỗi revision tách lỗi storage. Sau đổi Next config, restart Web/Game local và reload Admin; các file R2 cũ được giữ. Không đổi ENV/key hoặc cần nhập lại cấu hình R2. `pnpm check:template-gallery` PASS; full49current batch/manual QA pending.

##### Dọn WebP thư viện game (04/10/2026)

Admin tự gọi backend cleanup khi mở, sau batch hoàn tất và mỗi giờ khi đang mở. Backend giữ bộ hiện tại đủ ảnh + một bộ dự phòng, bảo vệ batch đang chạy và các generation mới trong 24 giờ; chỉ xóa WebP dư đúng prefix `template-gallery/v1/`. Nếu revision hiện tại chưa có bộ đầy đủ thì chưa xóa. Không cần ENV mới; R2 token hiện có cần Object Read & Write trên bucket (bao gồm delete), cấu hình local/Vercel dùng cùng các biến R2 đang có. Đóng Admin không có lịch chạy độc lập; mở lại sẽ tiếp tục. Web báo số ảnh/dung lượng đã xóa từ server. Metadata pointer nhỏ được giữ. Chi tiết tại [contract gallery](phases/phase-03-grade1-expansion/admin-game-gallery.md#dọn-kho-ảnh-tự-động--founder-04102026).

<a id="log-0017"></a>

### Form ra đề trực quan cho 49 mẫu — 04/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`

#### Form ra đề trực quan cho 49 mẫu — 04/10/2026

`/games/new` và `/games/[id]/edit` dùng cùng form dành cho giáo viên: phép tính xếp theo biểu thức (đáp án tự tính), dropdown tiếng Việt cho hình/bối cảnh hợp lệ, ô chọn trực tiếp cho bảng số/mô hình, hàng nhập cho vật/độ dài/trạm xe và từng câu trong thử thách 10 câu. Không hiện JSON, schema/version, seed, mã asset hay tham số không dùng ở màn hiện tại; các giá trị nội bộ và metadata của bản đã lưu được giữ khi sửa. Trang Edit có đủ ba câu của thử thách cũ; hai trang dùng chung trường dữ liệu.

Sửa lỗi preview của dãy số/cộng/trừ/so sánh/story/boss: `LessonSession` nhận blueprint phải giữ screen mapping từ compiler, không gán screenId rỗng. Preview báo lỗi khởi tạo thay vì xác nhận đang chạy trên màn fallback.

A06/S05 hai phép tính dùng ba vùng ngang riêng: khay lấy thêm bên trái, xe/bàn giữa chứa số hiện tại, giỏ bên phải chỉ nhận vật đã bớt/tặng. Props thu nhỏ giữ tỉ lệ, không đè nhau; dấu tính/bước và lời đọc liên kết thao tác với biểu thức. Giữ blueprint và phiên bản v2/v3 đã lưu; không tự kích hoạt tuyến v3. Reuse canonical assets, không tạo/cắt mockup.

Kiểm tra: `pnpm check:teacher-forms` render cả 49 form trong Node, compile default, kiểm lesson sessions/đáp án, chỉnh biểu thức/token/tuần/trạm/boss và metadata; kiểm 6.094 cấu hình hai phép tính cùng các bước chuyển vật. `pnpm check:template-gallery` và Web/Game typecheck PASS. Không browser/ENV/DB/R2 thật trong kiểm tra. Fingerprint source Game/shared-types tự làm hết hiệu lực bộ ảnh gallery cũ; batch hiện có cần chụp lại đủ canonical catalog. **Ảnh WebP thực tế, Canvas/mobile/touch/voice và Founder manual QA pending.**

Không thêm ENV/key/service/dependency/migration. Local và Vercel dùng cấu hình hiện có; phát hành đồng bộ Web/Game khi được Founder cho phép.

<a id="log-0018"></a>

### Làng Phép Cộng12 trạm — runtime v3,04/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`

#### Làng Phép Cộng12 trạm — runtime v3,04/10/2026

Đã kích hoạt12 trạm gồm11 gameplay tương tác và Boss10 vòng/7 kiểu. Hai chuyến có hai lần điền tổng, giữ vật thể; có ba bối cảnh vườn–chợ–tiệc, map với node số theo Rừng (bỏ icon/landmark theo phản hồi05/10), reveal3giây mây/khóa/cửa, retry theo legacy/v2/v3 và kiểm boss phía server. Các ghi chú compiler/revision dự thảo trước đó là lịch sử. [Bàn giao + checklist Founder](CHANGELOG.md#docs-migrated-addition-village-runtime-handoff-2026-10-04).

Kiểm `pnpm check:addition-village`, Game/Web typecheck và `pnpm check:template-gallery`. Game local `http://localhost:5174`; Admin `http://localhost:3000/games/new`. Gallery49 ảnh tự mất hiệu lực theo fingerprint; Founder dùng **Tạo lại toàn bộ ảnh**, đợi server xác nhận đầy đủ rồi kiểm hình. Chưa tự chụp ảnh/browser test; Canvas/mobile/audio/alpha/perspective/path seam còn manual QA. Không đổi18 blueprint Rừng, không đọc ENV hoặc commit/push/deploy.

Không ENV/key/dependency/migration mới, không phải lấy hoặc gán key mới ở local/Vercel; giữ hướng dẫn cấu hình hiện có. Khi được yêu cầu phát hành, deploy Game cùng shared PNG/manifest và Web/shared compiler cùng revision. Asset PNG giữ nguyên đầu ra image generator; metadata frame không sửa pixel.

Làng Cộng 05/10/2026: av_008/av_015 ghép thân xe và bánh rời theo shared registry để quay bánh sau mỗi chuyến; giữ cart legacy. Bàn bánh có action thỏ bưng/đặt hai khay; nơ và cánh cổng reuse canonical, reduced motion bỏ chuyển động. Không ENV/dependency/migration mới; alpha và Canvas/manual gallery QA vẫn pending, xem bàn giao runtime12 trạm.

Sửa theo ảnh Founder05/10/2026: map Cộng bỏ rổ/xe/cổng trang trí và icon hoạt động trên node; màn đá dành vùng riêng cho phép tính, ghi đáp án trên bệ cuối; màn thu hoạch cho kéo từng quả bất kỳ. Không ENV/dependency/migration mới. Gallery visual revision đổi,49 ảnh cần batch chụp lại; Founder Canvas/manual QA sau fix pending.

Overview theo Founder 05/10/2026: Rừng và Làng Cộng đứng yên; sao xoay/lấp lánh và hào quang động chỉ ở đảo có bé. Bỏ cửa nhỏ overlay khi mở Cộng và sau reveal. Không thêm ENV/key/dependency/migration; local/Vercel dùng cấu hình hiện có. Gallery fingerprint đổi theo source; ảnh mới và Canvas Founder manual QA pending.

<a id="log-0019"></a>

### Chơi tiếp đúng vị trí — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Chơi tiếp đúng vị trí — Founder 05/10/2026

Nút Chơi tiếp tại hồ sơ chọn đúng `childId`, truyền region của hồ sơ và đánh dấu resume cho WorldMap. Resume ưu tiên `currentLevel` đã lưu hơn cache node/scroll; không lấy `world-map-region` chung của phiên hay vị trí hồ sơ khác. Với profile cũ lệch world/level, ID `av_*` xác định Làng Cộng, `nf_*` xác định Rừng. Vị trí đảo/node được lưu vào roster local và đồng bộ profile khi vào/rời đường đi hoặc chọn node; node bị xóa/khóa vẫn fallback an toàn theo catalog. Overview đặt bé/sao ở đảo vừa dừng, không mặc định đảo cao nhất đã mở.

Bỏ rổ trang trí cạnh đá cuối của av_001/A02; không tạo hay sửa ảnh. `node scripts/check-campaign-resume.cjs` kiểm handler Chơi tiếp, hai hồ sơ, cache sai, persist và cold reload bằng adapter đã PASS; Game typecheck, Addition và gallery contract PASS. Canvas và ảnh gameplay/gallery mới chờ Founder manual QA. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

<a id="log-0020"></a>

### 03B — Đá sỏi nhiều ô trống (05/10/2026)

Nguồn: `README.md`

#### 03B — Đá sỏi nhiều ô trống (05/10/2026)

Admin chọn nhiều vị trí “?” trong mẫu `number-line`: ít nhất 1, tối đa tổng số đá trừ 1 (dãy 2–20 số liên tiếp, 0–99). Bé ghép từ trái sang phải; mỗi ô có bộ 3 đáp án, đúng thì giữ số đã ghép và nhân vật nhảy tới trước ô tiếp theo, đủ ô mới kết thúc. Dãy ngắn căn giữa màn; dãy dài giữ kéo/cuộn và tự đưa ô đang làm vào vùng nhìn. Chơi lại version2 giữ số ô trống và thay số/vị trí theo seed; retry giữ ID của từng ô. Mẫu một ô cũ giữ ID `:answer` và đáp án đã cấu hình. Reuse `number_stone`, `forest_stream`, glyph và action của `chosenAvatarId`; không thêm asset hoặc ENV.

Runtime `phase3-v22-multi-stone`; source fingerprint làm mất hiệu lực ảnh gallery cũ, mẫu trực tiếp bị ảnh hưởng `number-line`. Giữ batch/resume/repair/retention. Chưa mở browser/capture/upload ảnh thật: Founder manual QA và WebP mới pending; dùng **Thử lại ảnh** trên card hoặc **Tạo lại toàn bộ ảnh** trong Admin.

<a id="log-0021"></a>

### Chuyển đảo bằng bé và Nene — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Chuyển đảo bằng bé và Nene — Founder 05/10/2026

Trên overview, chạm đảo đã mở: bé đúng avatar đã chọn và Nene rời đảo đang đứng, cùng nhảy theo cung sang chân đảo đích, đáp nhẹ rồi mới mở đường đi. Chọn lại đảo hiện tại nhảy tại chỗ. Landmark giữ nguyên vị trí, không dùng cả đảo làm đối tượng nhảy/xoay khi đảo đích chưa có nhân vật. Hai actor tạm chuyển vào layer overview để bay giữa hai group; giữ kích thước và identity, gắn về group đích sau khi đáp. Bấm liên tiếp bị chặn trong chuyến nhảy; resize cập nhật điểm đáp, callback cũ sau shutdown không chuyển cảnh. Reduced motion đặt hai nhân vật sang đích và vào đường đi ngay. Reuse sprite canonical hiện có, không cần asset mới.

`node scripts/check-campaign-resume.cjs` kiểm handler thật qua adapter: hai actor cùng nhảy, landmark đứng yên, tap lặp, resize, nhảy tại chỗ, reduced motion và shutdown. Typecheck PASS; Canvas/âm thanh và ảnh gallery thật vẫn chờ Founder manual QA. Source đổi làm visual fingerprint gallery đổi; giữ workflow Thử lại ảnh/Tạo lại toàn bộ ảnh hiện hành. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình sẵn có.

<a id="log-0022"></a>

### Thẻ đáp án kéo thả hình vuông — Founder 05/10/2026

Nguồn: `README.md`, `docs/phases/phase-03-grade1-expansion/README.md`

#### Thẻ đáp án kéo thả hình vuông — Founder 05/10/2026

Theo hai ảnh Founder, thẻ số kéo vào ô đáp án dùng canonical `number_tile` giống Màn 03E, không dùng nút CTA dài. ArithmeticAdventureBoard áp dụng cho thu hoạch, thiếu số, cân bằng, bánh, hai chuyến, picnic/festival và các biến thể/historical board dùng chung; thẻ đáp án màn nhảy đá giữ hình viên đá (Founder đính chính 05/10/2026). Thẻ số/dấu cao và rộng 145px, chữ nằm giữa; thẻ biểu thức dài dùng ô vuông 235px để đủ nội dung. Không thay đổi đáp án/gesture/chấm điểm. NumberLineScene/03B giữ viên đá ở cả khay đáp án và trên suối (đã khôi phục sau khi áp dụng ô gỗ quá rộng). CompareBalanceScene/03C đổi thẻ dấu thành ô vuông và ô nhận thành `number_socket`. MissingNumberScene/03E đã đúng asset vuông như hình 1. Rà các gesture còn lại: quả/giỏ, trứng, hành khách, hình khối và thẻ lịch là vật thể/nội dung thao tác riêng; không chuyển chúng thành thẻ số. Thẻ nối dây và nút chỉ chạm không thuộc thay đổi kéo số vào ô.

Reuse asset thật trong shared registry, không sinh ảnh mới. Game typecheck và `pnpm check:addition-village` PASS, gồm cold-cache preload và kiểm thẻ đáp án vuông trên các board Arithmetic hiện hành/lịch sử. `pnpm check:template-gallery` FAIL tại `scripts/check-template-gallery.cjs:171`: assertion tìm nút `Thử lại ảnh one` trong picker, ngoài các scene sửa ở lượt này. Chưa sửa picker trong gói này. Visual fingerprint đổi; các mẫu Arithmetic A02–A06/board boss dùng chung và 03B/03C cần ảnh gameplay mới theo gallery contract; ảnh đã invalidate nhưng capture/Founder manual Canvas QA vẫn pending. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

##### Đồng bộ đá ghép Qua suối tới vườn — Founder 05/10/2026

`arithmeticAdventure.ts` (av_001, các preset A02/S02 và blueprint dùng activity `stones`): đá đích chưa ghép hiện “?” với cùng viền nâu/cỡ hiển thị theo số trên đá. Khi đáp án đúng được chấp nhận, ẩn và khóa đúng thẻ/đá đáp án đã dùng khỏi khay trước animation nhảy; thay “?” bằng số đúng trên đá đích. Hai đáp án còn lại giữ nguyên; sai hoặc thả ngoài không mất đáp án. Luồng feedback chung áp dụng cả drag, chạm chọn–chạm đích, bàn phím và reduced motion. Reuse asset hiện có, không tạo art hoặc thêm ENV.

`pnpm check:addition-village` và `pnpm typecheck` PASS; adapter bổ sung kiểm dấu hỏi trước/sau ghép, đáp án sai giữ khay và chỉ đáp án đúng biến mất. Visual fingerprint tự invalidation ảnh gallery theo source; mẫu A02/S02 bị ảnh hưởng trực tiếp, giữ batch/resume/repair/retention. Chưa có quyền browser nên không capture/upload WebP mới: Founder manual Canvas/mobile và ảnh gallery pending, dùng **Thử lại ảnh** trên card hoặc full batch theo contract.

Đính chính theo Founder 05/10/2026: khôi phục đáp án viên đá trong NumberLineScene/03B của Rừng và activity stones/A02 của Làng Cộng, gồm các bản lịch sử dùng chung renderer. Chỉ các màn điền vào ô dùng thẻ gỗ vuông. Reuse number_stone idle, giữ thao tác và các fix phép tính/số trên bệ; không sinh ảnh mới. Game typecheck và check:addition-village PASS, kiểm thêm không có number_tile trong đáp án đá. Gallery contract vẫn FAIL assertion cardRetry tại dòng 171, như trước lượt sửa; ảnh mới và Founder Canvas QA pending. Không ENV/key/dependency/migration mới, local/Vercel giữ cấu hình hiện có.

<a id="log-0023"></a>

### Tỉ lệ nhân vật overview — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Tỉ lệ nhân vật overview — Founder 05/10/2026

Đã bỏ ép sprite bé thành 105×140 và Nene thành 70×70. Overview dùng cùng helper foot-anchor của đường đi cho avatar, scale đều theo chiều cao hiển thị 140px; Nene wave dùng content frame canonical và scale đều theo chiều cao 70px, origin tại chân. Giữ nguyên ảnh gốc, identity, vị trí đứng và cơ chế nhảy giữa đảo; khi đáp scale trở về tỉ lệ gốc. Không sinh/sửa pixel ảnh.

Game typecheck và `node scripts/check-campaign-resume.cjs` PASS; adapter gọi createAvailableIsland thật kiểm scaleX=scaleY cho cả ba avatar và Nene, cùng regression chuyển đảo/resume. Gallery contract vẫn FAIL assertion cardRetry ở dòng171 như trước; visual fingerprint đổi, ảnh gameplay/gallery mới và Founder Canvas QA pending. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình sẵn có.

<a id="log-0024"></a>

### Một rổ trước/sau cho av_005 — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Một rổ trước/sau cho av_005 — Founder 05/10/2026

Trạm Giỏ quà của thỏ / activity missing cộng thiếu số hạng giờ chỉ dùng một rổ: ban đầu có số quả đã biết bên trái, dừng khoảng 1 giây; cùng rổ chuyển sang phải rồi thêm từng quả đến kết quả. Mẫu 3 → 4 → 5, bé điền 2 vào `3 + □ = 5`. Bỏ rổ kết quả thứ hai, khay tiếp liệu và NPC đứng cạnh ở board này; không đổi bài balance hoặc trừ thiếu số. Chạm rổ xem lại; redraw khi sai/resize giữ trạng thái cuối. Đáp án chỉ khóa trong diễn biến, sau đó mọi lựa chọn được chấm bình thường; không còn gate buộc số đã kéo tay trùng lựa chọn. Reduced motion bỏ chuyển động, hiện kết quả và mở đáp án. Thoại compiler mô tả rõ cùng một rổ trước/sau và cách xem lại. Reuse PNG canonical, không tạo asset mới.

Game typecheck và check:addition-village PASS; adapter kiểm số ban đầu/kết quả, đúng một rổ, không nhận đáp án giữa animation, mở cả lựa chọn đúng/sai sau animation, redraw không tự lặp intro và chạm replay. Chưa kiểm Canvas/audio thật. Visual fingerprint đổi cho mẫu thiếu số Arithmetic A03/av_005 và consumer legacy dùng chung; ảnh mới chờ Founder manual QA/capture. Gallery contract đang FAIL cardRetry dòng171 đã ghi ở lượt trước; không thay picker trong gói này. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

<a id="log-0025"></a>

### Ô nhận phép toán bàn bánh — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Ô nhận phép toán bàn bánh — Founder 05/10/2026

Chỉ activity recipe (màn bàn bánh): ô nhận tăng từ 112px lên 280px, vùng hit cũng 280×280 trước responsive hit expansion; thẻ phép toán vuông 235px vừa vùng nội dung trong khung, có padding. Sau đáp án đúng, hiện phép toán đã chọn ở hàng trên và `= kết quả` ở hàng dưới (ví dụ 1+1 / =2); sai giữ ô trống. Các màn khác giữ kích thước ô nhận 112px. Reuse number_socket, glyph và math_signs; không tạo ảnh mới.

Game typecheck và check:addition-village PASS, có kiểm riêng kích thước recipe/không đổi ô màn khác, sai không điền, đúng hiện biểu thức và số kết quả. Canvas mobile/desktop và ảnh gallery mới chờ Founder manual QA; fingerprint tự invalidate mẫu recipe/A04 và consumer dùng chung. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

<a id="log-0026"></a>

### Thu gọn ô bàn bánh — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Thu gọn ô bàn bánh — Founder 05/10/2026

Chỉ recipe: thẻ phép toán từ 235 xuống 200px, ô nhận từ 280 xuống 220px và đưa tâm lên y=295. Mép dưới ô nhận ở y=405, trước mép trên hộp mở y=410, giúp thấy nắp hộp giữa bàn. Chữ phép toán giảm từ 48 xuống 40px, dấu từ 40 xuống 34px; bố trí số tại ±48 để có padding. Feedback trong ô vẫn hai hàng: phép toán và kết quả, chữ kết quả 42px. Các màn khác giữ thông số cũ; hitbox vẫn mở rộng theo tỉ lệ canvas, không thu theo ảnh cho nhỏ hơn contract.

Typecheck Game, check:addition-village và check:template-gallery PASS. Adapter kiểm thẻ/ô nhận chỉ recipe thu nhỏ, ô nhận không che nắp hộp và feedback vẫn hiện kết quả. Canvas mobile/desktop và ảnh gallery mới chờ Founder manual QA/capture; visual fingerprint tự đổi. Không asset mới, ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

<a id="log-0027"></a>

### Giao giỏ: phép toán đủ và táo trên khay — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Giao giỏ: phép toán đủ và táo trên khay — Founder 05/10/2026

Chỉ activity delivery/av_010 và consumer cùng board: mỗi đơn hiển thị `a + b = ?` từ đầu. Khi giao đúng, thay dấu hỏi bằng tổng, ví dụ `4 + 3 = 7`. Giỏ đến khay rồi fade/co nhẹ biến mất; tách fruit khỏi giỏ, hạ từng quả và thu về 48px để nằm trên bề mặt khay. Trạng thái cuối và redraw/đơn tiếp theo chỉ có táo trên khay, không dựng lại rổ đã giao. Giữ số lượng, hai thứ tự giao, sai không đổi đơn, NPC vẫy và reduced motion (đặt táo thẳng lên khay, bỏ rổ ngay). Reuse asset/frame, không sinh ảnh mới.

Game typecheck, Addition và gallery contract PASS. Adapter kiểm dấu hỏi trước giao, phép toán sau giao, sai không complete, rổ bị hủy, đủ quả đúng vùng khay và redraw giữ trạng thái với cả normal/reduced motion. Canvas/audio thật và ảnh gallery mới pending Founder manual QA; visual fingerprint invalidate mẫu delivery/A04/av_010. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

<a id="log-0028"></a>

### So tổng trên đĩa cân và giữ đáp án trong ô — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### So tổng trên đĩa cân và giữ đáp án trong ô — Founder 05/10/2026

Activity compare/av_012: tăng pan từ 175 lên 290px theo đúng tỉ lệ asset, treo đĩa tại cán y=505. Hai nhóm ứng với mỗi biểu thức đặt trong lòng đĩa tại x±58, tối đa 3 quả/hàng, token36px; đặt quả gần mặt đĩa thay vì pile tọa độ giỏ khiến táo nằm trên cán. Kéo dấu đúng thì ô nhận hiện dấu >/< / =; toàn pan group mang cả hai nhóm khi nghiêng. Cân được nới chân để phù hợp đĩa, giữ data/scoring.

Rà các ô nhận: Arithmetic giữ số/biểu thức và nay bổ sung dấu/operator; shared Phase3 token number_socket đánh dấu để phản hồi số/dấu tại đúng tọa độ sau đáp án đúng (grid, ô thiếu toán, so biểu thức), weekday hiện tên ngày trong ô; spatial-position đặt táo tại ô đúng, shape-sort giữ hình trong ô. MissingNumber/03E và CompareBalance/03C vốn điền tại gesture đã được thêm hold; FriendlyBoss ô so sánh cũng hiện dấu. Các ô nhận này giữ feedback ít nhất1100ms qua FeedbackSequence trước next question, kể cả reduced motion; vòng animation còn đang chạy vẫn tham gia gate hữu hạn. Sai không tự điền đáp án đúng. Không đổi backdrop/tokens vật lý khác, không sinh ảnh mới.

Game typecheck, Addition và gallery contract PASS. Adapter kiểm hai nhóm/tổng số quả trong pan, bounds không nằm trên cán, dấu hiện trong ô; handler shared Phase3 kiểm số/operator/dấu và hold trước chuyển lượt. Canvas mobile/desktop, âm thanh và ảnh gallery mới chờ Founder manual QA. Visual fingerprint invalidate các mẫu Arithmetic compare/A05, shared ô toán/grid, 03C/03E/boss và spatial/calendar liên quan; chưa capture ảnh mới. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

<a id="log-0029"></a>

### Hai nhóm trên xe và giỏ trước/sau vượt 10 — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Hai nhóm trên xe và giỏ trước/sau vượt 10 — Founder 05/10/2026

- `av_008` và xe hai chuyến `av_015`: khay 1 giữ số hạng đầu, khay 2 chứa toàn bộ quả kéo thêm. Thả lên khay 1 vẫn snap vào khay 2; không lấp khay 1 theo tổng. Resize/sai giữ hai nhóm, xe vẫn chạy và bánh xe quay sau đúng.
- `av_014`: cùng một giỏ lúc đầu → sau khi thêm, như `av_005`; tổng 11–20, không cân/khay mười/giỏ thứ hai. Chạm xem lại; đáp án đúng hiện trong ô trước lượt mới. Quả xếp hàng trực tiếp, không tạo asset mới.
- Admin `phase3-fields.tsx` đổi tên lựa chọn/mô tả minh họa. Compiler chung đổi lời hướng dẫn. Giữ activity/ID/schema/đề và cách chấm, không migration hoặc biến ENV mới; preview Tạo/Sửa dùng cùng runtime.
- Visual fingerprint tự đổi theo Game/shared source: ảnh cũ trong thư viện mất hiệu lực (fingerprint toàn catalog). Mẫu trực tiếp ảnh hưởng A03 với `missing`/`balance`/xe và A06 xe; Founder dùng Thử lại ảnh hoặc Tạo lại toàn bộ ảnh để lưu ảnh Canvas mới. Chưa chụp Canvas/kiểm ảnh thật trong phiên AI vì không được tự mở browser.
- Verification: Game/Web typecheck, `check:addition-village` (6.000 replay, 500 boss, drop nhầm khay, giữ hai nhóm, giỏ trước/sau vượt 10, reduced-motion và cold-cache), `check:template-gallery` PASS. Canvas/touch/audio/ảnh gallery mới còn pending Founder manual QA.

<a id="log-0030"></a>

### Căn ô táo trên xe ở lượt tiếp theo — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Căn ô táo trên xe ở lượt tiếp theo — Founder 05/10/2026

Sửa `cartFruitPoint`/`cartPile`: táo luôn cao 35px, cùng tâm hàng/cột như khay bên phải. Nhóm ban đầu vượt 10 có khay mười bổ sung phía trên cùng nhóm: 11 = 10 ở khay chính + 1 ở khay bổ sung; nhóm kéo thêm vẫn riêng bên phải. Không thu nhỏ táo hoặc nhét ba hàng vào khay hai hàng. Vùng thả nhận cả khay bổ sung. Admin cập nhật mô tả; cấu hình/đáp án/schema giữ nguyên, không thêm ENV hoặc asset. Regression kiểm 11/14/18 quả, tâm ô, kích thước, số lượng và drop nhầm khay. Visual fingerprint tự invalid ảnh cũ; mẫu xe A03/A06 và ảnh mới trong gallery còn pending Founder manual Canvas QA, chưa tự browser capture.

<a id="log-0031"></a>

### Hai cách chơi hai bước trong Admin — review Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Hai cách chơi hai bước trong Admin — review Founder 05/10/2026

Giữ `av_015`/A06 mặc định hai lượt cộng làm quen, hai đáp án (`journeyVersion:3`); không đổi node sang biểu thức đầy đủ hoặc đổi revision đã chơi. Thẻ đánh dấu lượt 1/2 reuse `number_tile` gỗ 64px, thay `number_stone`; không sinh art mới. Admin A06 — Biểu thức hai phép tính và S05 — Trừ qua hai bước có trường Cách chơi hai bước: làm quen hai lượt cộng hoặc biểu thức đầy đủ (`journeyVersion:2`). Chế độ đầy đủ cho sửa độc lập cả hai dấu ++/--/+-/-+, kiểm lượng trung gian/kết quả 0–20; chỉ trả lời kết quả cuối. Preview/Tạo/Sửa/OCR dùng cùng form/runtime.

Xe biểu thức đầy đủ chỉ có khay trái và xe, không có rổ phải; phép trừ đưa quả về khay trái. Fruit là con của container đồ đựng, chuyển hệ tọa độ khi snap, nên táo nằm trên xe và chạy cùng xe trong feedback. Không đổi layout picnic/tiệc nhận quà. Compiler lời hướng dẫn tương ứng; gallery mô tả A06/S05 đồng bộ. Tests chạy kéo thật qua input adapter cả bốn dấu, kiểm số quả cuối, parenting/chuyển động xe, kết quả trong ô và marker gỗ. Không biến ENV, asset mới, migration hoặc Git writes. Visual fingerprint toàn Game invalid ảnh cũ; actual Canvas/ảnh A06/S05 mới và touch/audio vẫn pending Founder manual QA, không tự browser capture.

**Verification lượt review mới:** Game/Web typecheck, `check:addition-village`, `check:template-gallery`, `check:teacher-forms` PASS. Form regression kiểm đổi chế độ, sửa hai dấu, lưu payload và giữ metadata; 6.094 hành trình hai phép tính qua model. Canvas/thumbnail thực tế chưa nghiệm thu.

<a id="log-0032"></a>

### Đồng bộ 12 trạm Làng Cộng vào Kho game Admin — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-02-admin-platform/README.md`, `docs/phases/phase-03-grade1-expansion/README.md`

#### Đồng bộ 12 trạm Làng Cộng vào Kho game Admin — Founder 05/10/2026

**Chỉ đạo mới thay phương án chỉ nhập nháp:** 12 trạm đang test được chuyển thành revision CMS xuất bản, giữ đúng ID/thứ tự/payload/prompt/đáp án/star thresholds/campaign/boss. Catalog client lấy `GET /api/learning/catalog?regionId=addition_village` từ DB; chuyển đảo/resize/boss dùng catalog này. DB trống/lỗi không trả catalog source Cộng; offline chỉ dùng snapshot Admin đã xuất bản từng tải về. Revision lịch sử legacy/v2/v3 vẫn dùng để chấm/retry các lượt cũ; các revision CMS đã tải được giữ trong cache phiên và local storage.

Bootstrap transaction/advisory lock nhập game thiếu, chỉ promote draft do importer tạo nếu payload/tên/prompt/campaign nguyên vẹn; không ghi đè author edits, hidden/deleted hoặc revision đã xuất bản, không phục hồi placement bị Admin xóa. Tạo placement cho các game mới/promote. Curriculum supplement vẫn unverified, không tuyên bố đối chiếu SGK. Endpoint Kho game sau author guard hoặc lần tải catalog Cộng đầu tiên chạy migration đã được Founder yêu cầu. Sau đó Admin sửa/tạo revision/preview/publish theo flow hiện có, API nạp active published revision; bản draft không lên map.

**Evidence local 05/10:** request HTTP thật đến API trên localhost:3000 trả `source:database`, 12 level `published`, revision `av_<ID>_cms_import_v3`. Đối chiếu cả 12 payload, tên/prompt, thứ tự, đáp án, star thresholds và campaign PASS. Mock migration kiểm promotion draft nguyên vẹn, giữ edited/hidden/deleted/published, không trùng revision/placement và rollback. Không đọc ENV hoặc mở browser. Lệnh regression: `pnpm --filter @math-for-kids/web exec tsx ../../scripts/check-addition-admin-catalog.ts` (đối chiếu response lưu `/tmp/math-addition-catalog.json` từ API thật).

**UI A06 / av_016, av_018 (và lượt boss dùng cảnh này):** bỏ thú bưng giỏ và hai khay trên nguồn bên trái; chỉ rổ lớn chứa đúng lô quả. Kéo nguyên rổ lên bàn, nghiêng/đổ từng quả rồi rổ rỗng trở lại bên trái. Hai nhóm trên bàn giữ đúng toán hạng: 9+3 → khay trái9, khay phải3; quá10 dùng khay phụ cùng phía cho đúng nhóm, không gom tổng thành10+2. Preview Admin và client dùng cùng renderer. Visual fingerprint invalid ảnh cũ; ảnh mới A06 và Canvas/touch/audio thực tế còn pending Founder manual QA.

Local/Vercel reuse DB/auth/storage hiện có, không ENV/key/dependency/schema mới. Deploy/restart Web và Game cùng source, tải lại trang; Kho game lọc Lớp1/Làng Phép Cộng/Đã xuất bản để sửa từng mã `av_...`. Rule mới trong AGENTS§20/router/navigator: mọi lần tạo/sửa game phải kiểm và đồng bộ Admin trước, preview/runtime/gallery cùng lượt. Typecheck và regression không thay nghiệm thu mỹ thuật.

<a id="log-0033"></a>

### Sửa kẹt chuyển đảo và tải catalog — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-03-grade1-expansion/README.md`

#### Sửa kẹt chuyển đảo và tải catalog — Founder 05/10/2026

Nguyên nhân kẹt: path chưa có catalog/actor nhưng `startPathIdle` gọi `heroBody.add/setScale` trước reveal, khiến chuyển đảo dừng tại overview. Guard actor/pathPose giữ đường chuyển view hoạt động cả lúc dữ liệu trống; màn chờ/thử lại không tạo node từ source Cộng.

Client đọc snapshot Admin đã publish (memory/local storage) ngay khi dựng đường đi; cache memory30s, stale snapshot được revalidate nền và callback cập nhật map khi revision mới về. Prefetch catalog Cộng tại overview, dedupe request theo region và timeout8s. Rừng trước đây dựng seed ngay rồi tải API nên có vẻ nhanh hơn; cache publish giúp Cộng tránh phải chờ lại mỗi lần vào. API rỗng thật cập nhật cache rỗng, không phục hồi trạm hidden/deleted từ source. Không ENV/key/schema/dependency mới. Deploy Game cùng Web hiện có, tải lại trang.

Evidence: HTTP API Cộng local200 khoảng0,47s; không phải đo tải PNG/browser. `check-campaign-resume.cjs` kiểm idle lúc chưa có actor, cached-first, single-flight, fresh revision callback và timeout (timer8s rút ngắn trong mock). Typecheck PASS. Founder manual click island/cold cache/ảnh/Canvas pending; gallery visual fingerprint tự invalidation, không tự browser capture.

Kiểm rộng `check:performance` còn lỗi harness scene-handoff cũ thiếu `document.body` (không phải browser/runtime evidence); không tuyên bố toàn suite performance PASS. Không đổi runtime/harness counting không liên quan. Regression riêng catalog/chuyển đảo và gallery PASS.

<a id="log-0034"></a>

### Luồng tải đảo và chọn vùng Admin — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-02-admin-platform/README.md`, `docs/phases/phase-03-grade1-expansion/README.md`

#### Luồng tải đảo và chọn vùng Admin — Founder 05/10/2026

Rừng có game đã xuất bản trong Admin; đường khởi tạo seed MVP trong client là cơ chế dựng nhanh kế thừa, không có nghĩa nội dung Rừng không thuộc Admin. Làng Cộng hiện prefetch catalog tại overview và dựng ngay từ snapshot Admin đã tải (memory/local storage), revalidate nền30s, single-flight theo vùng, timeout8s. Lần đầu không có snapshot cần API một lần; hiển thị chờ/thử lại, không truy cập actor chưa tạo. Đảo mới tuân thủ cùng flow Admin-publish → snapshot → render nhanh → đồng bộ nền theo AGENTS§21, không tạo catalog client độc lập. API trả rỗng phải bỏ trạm, hidden/deleted không phục hồi từ source; giữ revision cũ riêng cho retry.

Lỗi form manual ghi Làng Phép Cộng “chưa mở”: vùng seed còn `is_active=false`; importer trước đây DO NOTHING với vùng có sẵn và early-return khi đủ12 game nên không sửa cờ. Helper sửa cờ vùng Cộng khi có placement xuất bản; migration upsert và API curriculum dùng cùng helper. Không đổi payload/revision hoặc mở các đảo còn lại, không bỏ unlock của bé. Admin refresh form để nạp curriculum mới, chọn Lớp1/Làng Phép Cộng.

Không ENV/key/schema mới, dùng DB hiện có; deploy Web và Game cùng source. HTTP catalog thật sau sửa trả200/12 published; regression metadata hoạt động chỉ khi có published placement, preserve games/revisions PASS. Tạo/Sửa/OCR và ảnh Canvas thật còn Founder manual QA; không mở browser hoặc đọc ENV.

<a id="log-0035"></a>

### Sửa treo giữa fade đảo → đường đi — 05/10/2026

Nguồn: `README.md`

#### Sửa treo giữa fade đảo → đường đi — 05/10/2026

Catalog trả về giữa fade trước đây hủy tween của path container, nên callback không ẩn overview và mở input. WorldMap hiện hoãn rebuild catalog đến cuối fade, tách hủy path motion khỏi fade, chốt transition một lần khi resize/stop và phục hồi sau750ms nếu tween bị destroy. Giữ flow snapshot Admin/SWR, không sửa blueprint/gameplay. Regression `node scripts/check-campaign-resume.cjs` kiểm response giữa fade, normal/reduced motion, callback trễ, resize finalizer và deadline. Canvas thực tế pending Founder manual QA. Không ENV/key/dependency/schema mới.

**Map riêng theo đảo — 05/10/2026:** Node/bảng tên/font/hit area đồng nhất; đường đi và bước nhảy được phép khác theo vùng. Làng Phép Cộng dùng bước ngang290px, cao độ riêng và đuôi cuộn300px; vào đảo/resize/revalidate lấy đúng `regionId`. Reuse assets và catalog Admin hiện có; không thêm/sửa ENV hoặc key local/Vercel. Deploy Game theo quy trình hiện có rồi tải lại trang. Kiểm tra bằng `pnpm --filter @math-for-kids/game typecheck`, `pnpm check:addition-village`, `pnpm check:template-gallery`; Founder manual QA path/scroll/hop/resize còn pending.

**Sửa touch giả lập mobile — 05/10/2026:** Phaser mặc định phát hiện touch một lần lúc boot. Bật DevTools mobile sau khi trang khởi động desktop có thể không có touch listeners, trong khi điện thoại thật đã có touch từ boot. `gameConfig.input` bật cả mouse và touch capture từ đầu; canvas dùng `touch-action:none` để browser không chiếm thao tác kéo. Dùng cùng config cho client/preview Admin; không đổi blueprint/revision/placement, ENV, key hay dependencies. Local/Vercel deploy Game theo quy trình hiện có rồi reload một lần để nhận config mới; sau đó đổi desktop/mobile không cần khởi tạo lại input. Founder manual QA kéo hai chiều, chạm node, mouse desktop và điện thoại thật còn pending; không tự browser test/capture.

**Verification touch giả lập:** `node scripts/check-touch-emulation.cjs`, Game typecheck, campaign/map regression và `pnpm check:template-gallery` PASS. Test sử dụng TouchManager thật của Phaser với boot desktop không có touch, rồi gửi touch sau boot; xác nhận listeners/capture và mouse vẫn bật. Không phải browser/manual evidence. Không đổi visual/default game; chưa tạo hoặc duyệt ảnh gallery mới.

<a id="log-0036"></a>

### Chuyển vật tự do và mũi tên hướng dẫn — 05/10/2026

Nguồn: `README.md`

#### Chuyển vật tự do và mũi tên hướng dẫn — 05/10/2026

Renderer arithmetic dùng chung client/Admin preview cho phép cầm mọi quả trên nguồn của phép cộng hoặc phép trừ, mỗi lần chuyển một vật. Phần số lượt + dấu dưới biểu thức đầy đủ được thay bằng asset Chibi `fruit_transfer_arrow` và đúng `tokenAsset` phía trên: cộng hướng khay → xe/bàn, trừ hướng xe/bàn → khay/giỏ nhận. Các màn cộng kéo từng quả dùng cùng cue; không thay biểu thức, số lượng, đáp án, campaign hay published revision. A06/S05 và các default chuyển vật bị ảnh hưởng cần tạo lại ảnh gallery; fingerprint runtime/manifest tự invalidate. Không ENV/key/schema mới. Canvas/mobile và ảnh mới pending Founder manual QA.

<a id="log-0037"></a>

### Review số lượng trên mũi tên — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`

#### Review số lượng trên mũi tên — Founder 05/10/2026

A06/S05 chế độ biểu thức đầy đủ (`journeyVersion:2`, gồm ++/--/+-/-+) hiện số lượng của phép tính đang thao tác trước tokenAsset, phía trên mũi tên. Ví dụ2+3+4: giữ3 bên trái dâu trong cả lượt đầu; sau quả thứ3 hạ vào xe, cụm số/dâu/mũi tên fade out180ms rồi hiện cụm4 của lượt sau220ms. Khi hoàn tất lượt cuối, ẩn cue và mở lựa chọn đáp án. Hướng mũi tên vẫn theo cộng/trừ; không hiển thị số bước hoặc giảm số yêu cầu theo từng quả. Reduced motion chuyển trạng thái trực tiếp. Reuse number glyphs, fruit_transfer_arrow và tokenAsset canonical; giữ khoảng cách số/quả, không đè biểu thức/props.

Client và Admin preview dùng chung ArithmeticAdventureBoard; giữ payload/compiler/default/đáp án/revision/placement hiện có (bao gồm av_015 mặc định hai lượt làm quen). Source visual revision invalidate ảnh gallery A06/S05 và các mẫu dùng transferCue; ảnh mới/Canvas/touch/resize còn Founder manual QA pending, không tự browser capture. Không thêm ENV/key/schema/dependency; local/Vercel deploy Game và Web theo flow hiện hành, refresh preview/client.

<a id="log-0038"></a>

### Popup chinh phục đảo lần đầu — 05/10/2026

Nguồn: `README.md`

#### Popup chinh phục đảo lần đầu — 05/10/2026

Sửa lỗi báo từ iPhone: boss Admin `review_manifest`/`03GPlus` trước đây không được nhận diện để chúc mừng. Victory nay kiểm placement/policy boss, không phụ thuộc route renderer, và dùng boss actor đúng gameplay. Regression bao phủ nhân vật/hồ sơ thứ hai trong cùng tài khoản, callback cũ và roster/sync độc lập theo `childId`. Không thay revision/payload game hoặc reset tiến độ. Xem phần điều tra trong [hợp đồng popup](phases/phase-03-grade1-expansion/island-clear-celebration.md#sửa-lỗi-founder-test-iphone--05102026); test iPhone thực tế còn pending.

Sau reward boss cuối đảo, Victory hiển thị popup Chibi đúng boss vỗ tay, lời chúc theo tên đảo/lớp, pháo hoa sprite nhẹ và âm vỗ tay/lấp lánh gốc 3.2s. CTA Về bản đồ thế giới mở world-overview để xem unlock/reveal theo progression hiện có. Chỉ firstCompletion, lưu claim theo bé/lớp/đảo; không lặp khi replay, resize, preview hay thay revision. Rừng nf_010 và Cộng av_019 đã nối; bốn đảo chưa triển khai không bị tự mở. API catalog cung cấp gradeLevel metadata, không đổi payload/toán/reward. Asset mới độc lập có prompt/manifest; audio tạo bằng `python3 scripts/generate-island-celebration-sound.py`, không cần dịch vụ/key. Chi tiết: [hợp đồng popup](phases/phase-03-grade1-expansion/island-clear-celebration.md). Tests Node/lifecycle + typecheck + gallery; actual Canvas/audio/mobile/ảnh mới pending Founder.

<a id="log-0039"></a>

### Bài thiếu số hai bước trong giỏ — Founder 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`

#### Bài thiếu số hai bước trong giỏ — Founder 05/10/2026

Mở rộng cấu hình Admin A03 (Phép cộng thiếu số) và S03 (Phép trừ thiếu số), giữ mặc định một bước. Trường **Số bước của bài thiếu số** cho chọn Một bước/Hai bước. Hai bước dùng cùng màn03EPlus, `adventureVersion:2`, `mode:two_ops`, `activity:missing`, `journeyVersion:2`, `a/b/c/op1/op2/answerSlot`; không thêm catalog client hoặc instance tự publish. Admin chọn độc lập hai dấu ++/--/+-/-+ và đúng một ô trống ở a, b, c hoặc kết quả. Kết quả trung gian và cuối phải là số nguyên0–20; compiler tính đáp án, giữ metadata khi Tạo/Sửa/OCR manual review/preview/lưu. Chuyển về một bước đổi ôc vềb. Không đổi blueprint/revision/placement đã publish của av_005/av_014 hoặc dữ liệu Founder đã test. Khi Founder chọn cấu hình mới và lưu/publish trong Admin, client nhận immutable revision qua flow hiện có.

**Bé chơi:** thấy biểu thức hai phép tính với một ô trống. Một giỏ ở giữa hiện lượng đầu, giữ800ms; từng quả thêm rơi vào giỏ hoặc từng quả lấy ra bay lên và fade350ms. Giữ kết quả bước đầu500ms rồi minh họa bước thứ hai; sau cùng giữ lượng cuối và mở trả lời. Không hiện lời hướng dẫn chứa giá trị của ô trống. Chạm giỏ xem lại cả hai bước; khóa trả lời trong animation, sai sau khi xem xong vẫn được chấm bình thường. Wrong answer/resize giữ trạng thái đã xem; reduced motion hiện lượng cuối trực tiếp. Bước có lượng0 vẫn chuyển hữu hạn; shutdown kiểm board/scene sống.

**Art và parity:** reuse wicker_basket, tree_apple/berry/carrot/life_square_cookie, number_glyphs/math_signs/number_socket/number_tile và background canonical; không asset gap, không trích ảnh mockup. Preview Admin và client cùng ArithmeticAdventureBoard/compiler, practice giữ hai dấu và vị trí thiếu số; validator dùng cùng compileContent. Gallery mô tả A03/S03 cập nhật; visual fingerprint invalidation cho renderer chung. Actual A03/S03 thumbnail generation và Canvas/touch/audio/mobile/resize chưa kiểm, Founder manual QA pending; không tự browser capture.

**Local/Vercel:** không ENV/key/schema/migration/dependency mới; deploy Game/Web theo flow hiện có rồi refresh Admin/client. Trong Admin chọn A03/S03 → Hai bước → nhập ba số, hai dấu và ô trống → preview → lưu revision/publish theo quyền hiện có. Mẫu một bước và revision cũ giữ tương thích.

**Fix bấm đáp án một lần — Founder 05/10/2026:** Thẻ đáp án ArithmeticAdventureBoard trước đây chỉ chọn thẻ khi tap và chờ tap ô trống; gây cảm giác đơ ở9−□+2=7. Thẻ đáp án nay tap một lần gửi vào luồng chấm, giữ canAnswer/animation gate và kéo thả; pointerout hủy tap, release không có press không nộp lại. Thao tác chọn/chuyển quả vẫn giữ riêng. Preview Admin/client cùng runtime; không đổi blueprint/revision/placement/đáp án, ENV/key. Visual fingerprint invalidation; ảnh gallery và Canvas thực tế Founder QA pending, không browser capture. Deploy Game/Web theo flow hiện có, reload preview để nhận code mới.

<a id="log-0040"></a>

### Đăng xuất / đổi Google trong game — 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`

#### Đăng xuất / đổi Google trong game — 05/10/2026

Bản đồ → Cài đặt (bánh răng) → **ĐĂNG XUẤT** → màn Google → chọn tài khoản khác hoặc thêm tài khoản ở Google. POST Better Auth `/api/auth/sign-out` phải xác nhận thành công trước khi chuyển guest; giữ hồ sơ và bài chưa sync theo từng gia đình. Sign-in yêu cầu bộ chọn account; auth request có timeout 12s. Không gộp hai Google vào cùng gia đình. [Handoff và Founder QA](CHANGELOG.md#log-0080).

Không thêm ENV, key, service, dependency hay migration. Local giữ Vite `/api` proxy; Vercel Game giữ same-origin rewrite hiện có. Dùng cấu hình Google OAuth/Neon/Better Auth đã hướng dẫn, không cần lấy key mới; không đặt secret vào Game. Redeploy Game để nhận thay đổi, Web API `/api/auth/sign-out` đã thuộc Better Auth route hiện có. Kiểm `pnpm check:family-account`, Game typecheck và gallery contract; Google/mobile/logout thật cùng ảnh gallery sau fingerprint mới vẫn Founder manual QA pending.

<a id="log-0041"></a>
<!-- log-meta: {"taskId":"log-0041","features":["character_select","mobile","performance","scene_handoff"],"ids":["01","02"],"eventDate":"2026-10-05","updatedAt":"2026-10-08","status":"open","decisionStatus":"active","owner":"docs/architecture/client-performance.md"} -->

### iPhone 12: quay lại chọn bạn / vùng màn hình — 05/10/2026

Nguồn: `README.md`, `SETUP_AND_DEPLOYMENT.md`, `docs/phases/phase-01-mvp-client/README.md`

#### iPhone 12: quay lại chọn bạn / vùng màn hình — 05/10/2026

Founder báo quay từ bản đồ về danh sách bạn đã lưu bị đơ. Source có resize handler gọi scene.restart cho mỗi resize, trong khi viewport Safari có thể phát nhiều resize/scroll và ScaleManager.refresh. Đã bỏ restart ở nhánh roster, giữ nguyên sprites trong một container và chỉ cập nhật nền, vị trí nút đóng chuẩn và dịch roster theo tâm khi logical width thay đổi. Không preload/copy snapshot/restart vì resize, không đổi profiles/rewards/Admin content. Regression phát300 resize và width1920→2240→1920 kiểm không restart/không thay container. Đây là khắc phục nguy cơ có evidence source; chưa chứng minh toàn bộ nguyên nhân máy đơ trên iPhone thật.

Full màn hình: game hiện FIT trong vùng visualViewport trừ safe-area để tránh notch/home gesture. Thanh Safari và khoảng trống do tỉ lệ Canvas là hai việc khác nhau; chưa có ảnh mobile/version iOS để xác nhận phần Founder gặp. Manifest/meta đã hỗ trợ Home Screen web app; iPhone mở Safari → Chia sẻ → Thêm vào Màn hình chính → bật Mở dưới dạng ứng dụng web nếu có → mở icon và xoay ngang. Nút MỞ RỘNG MÀN HÌNH hiện có hướng dẫn này. Không ép fullscreen API khi không được browser hỗ trợ, không bỏ safe-area hoặc stretch/crop game tùy tiện. [Apple hướng dẫn](https://support.apple.com/en-lamr/guide/iphone/iphea86e5236/ios). Không sửa scale chung trong lượt này khi thiếu ảnh actual; kiểm thử mobile display capability/viewport hiện có, Founder thực tế pending.

Founder QA: back từ path/overview→danh sách bạn, lặp10 lần, chạm Chơi tiếp/Thêm bạn, xoay và ẩn/hiện thanh Safari; đối chiếu mở Safari vs Home Screen. Nếu còn đơ, cần trace/tình trạng tab trên thiết bị; không kết luận test mock đã sửa toàn bộ máy. Game typecheck/character-selection/mobile-display/gallery kiểm bằng script, ảnh gallery thật pending theo fingerprint source mới. Không ENV mới, không migration, không Git/deploy.

##### iPhone12 PWA — bản sửa sau khi Founder làm rõ05/10/2026

Founder đã dùng PWA; viền đen còn xuất hiện và đơ sau chơi lâu→quay chọn bạn. Đã thêm full-bleed visualViewport cho PWA ngang (Safari tab/portrait giữ safe-area cũ), preload roster theo avatar đã lưu và trim unused textures trước preload với explicit keep keys. Giữ FIT/asset identity/dữ liệu; kiểm typecheck, character/mobile/performance/gallery PASS; actual iPhone memory/FPS/nút quanh notch và gallery QA pending. Chi tiết tại `docs/reports/iphone12-character-return-2026-10-05.md`. Không ENV/key/schema/dependency mới; deploy Game cùng source hiện tại, Web/config local/Vercel giữ nguyên. Không claim bản production đã đổi khi chưa deploy.

##### Mobile Back mất toàn bộ touch — Founder08/10/2026

Founder báo màn “Cùng bạn chơi tiếp” hiện nhưng không chạm được, nghi lớp phủ thay vì máy nóng. Đối chiếu WorldMap Back pointerdown → sceneHandoff khóa InputManager → CharacterSelect roster, DOM snapshot `pointer-events:none`, Phaser4.2.1 TouchManager/InputManager/Pointer. Bằng chứng source và regression actual dependency: ngón tay nhấn Back chiếm pointer touch duy nhất; touchend/cancel trong preload bị TouchManager bỏ qua vì manager disabled; bật lại manager không giải phóng pointer active, nên touchstart mới không có slot. Đây là lỗi input có thể tái hiện offline; chưa xác nhận trên thiết bị Founder hoặc loại trừ mọi nguyên nhân khác.

Sửa helper chung `restoreInput` trong `apps/game/src/services/sceneHandoff.ts`: reset tất cả Pointer trước khi trả cờ input/keyboard ban đầu ở first render, recovery timeout và target destroy. Không reset mỗi frame, không click xuyên cảnh; giữ snapshot/deadline/nested redirect/overlay launch và layout/hitbox/nút/roster/progress đã nghiệm thu. Consumer là toàn bộ scene start/restart, bao gồm Back WorldMap→CharacterSelect và tạo bạn→roster. Không sửa blueprint/Admin/revision/ảnh gameplay; gallery không có thay đổi hình ảnh. Docs contract ở client-performance/Phase1 UI, README/SETUP cùng lượt.

`scripts/check-scene-handoff.cjs` dùng actual pinned Phaser touch allocation/end/reset và TouchManager listeners với DOM/event adapters offline. Trước sửa FAIL tại pointer active sau handoff; sau sửa kiểm60 vòng Back+thả/cancel trong lock qua normal render/timeout/destroy, đa chạm, giữ tay qua first render không kích hoạt màn mới, next tap nhận down/up, không reset gesture bình thường và giữ explicit input disabled. PASS: Game typecheck; `pnpm check:performance` (gồm handoff/map và PostgreSQL in-memory, không DB thật); `node scripts/check-character-selection.cjs`; `node scripts/check-mobile-display.cjs`; `pnpm check:docs`348paths/anchors; `pnpm check:docs-log-policy`348files/338anchors. Không browser/ENV read/Git mutation/deploy. Founder manual QA pending sau cập nhật Game: lặp Back→Chơi tiếp/Thêm bạn trên Safari/PWA, giữ/thả tay khi chuyển, xoay màn và tải asset chậm. Chưa coi regression offline là nghiệm thu mobile thực tế.

<a id="log-0042"></a>

### Ghi nhận runtime/kiểm chứng

Nguồn: `README.md`

**Cập nhật gameplay sau duyệt plan — 04/10/2026:** Rừng Số Học hiện có 18 placements: 9 seed thường cũ, 7 mini-game `nf_011–nf_017`, game xe buýt `nf_018`, rồi boss `nf_010`. Pool boss gồm 17 game thường và chọn 10 level khác nhau ngẫu nhiên; xe buýt có thể được chọn. Mỗi chu kỳ map thường có 3 lượt; sau lượt đầu và lượt hai, game tự chuyển sang biến thể tiếp theo, không chen màn chúc mừng/rương trung gian. Chu kỳ đầu nhận tổng 3 sồi ở lượt thứ ba. Mỗi chu kỳ chơi lại cũng gồm 3 lượt tự chuyển đề; hoàn tất lượt thứ ba mới trao tổng 1 sồi, không thưởng lẻ từng lượt. Hồ sơ đã hoàn thành seed cũ giữ nguyên để mở map, nhưng cần chu kỳ đầu ba lượt mới để nhận rương 3 sồi. Mỗi câu sai được làm lại ngay, lưu Hộp thư tối đa một lần/câu/lượt; sau 5 lỗi cùng câu, bé chạm biểu tượng gợi ý mới thấy đáp án. Boss chạy 10 mini-game khác nhau được xáo chọn rồi xếp tăng dần độ khó, thưởng lần đầu 30 sồi/3 sao/huy hiệu và replay 10 sồi/1 sao. Màn boss mở đầu có tiêu đề xuống dòng vừa trong khung; boss và số thử thách dùng vật phẩm theo chủ đề (Rừng Số dùng 10 khúc gỗ). Trong các mini-game, boss ở góc phải phía trên, Nene vẫn đồng hành ở góc dưới quen thuộc và không bị che. Huy hiệu Rừng lần đầu bay vào avatar của bé khi thắng. Map thường không hiển thị thanh hay số đếm tiến độ lượt. Admin có thể cấu hình ảnh boss và vật phẩm đếm theo đảo bằng asset ID đã đăng ký trong manifest. Xem [plan review và trạng thái triển khai](phases/phase-01-mvp-client/gameplay-refactor-plan-review.md) và [chi tiết vận hành](CHANGELOG.md#log-0065). Source/seed đã cập nhật; DB cần seed Phase 2 trước khi pool catalog Neon nhận xe buýt. Không có ENV mới.

<a id="log-0043"></a>

### Ghi nhận runtime/kiểm chứng

Nguồn: `README.md`

**Cập nhật 01/10/2026 — lượt hoàn thiện client Phase 1:** Đã triển khai 23 mã màn/state, 10 seed Rừng Số Học và thực hành 03D; chỉ 3 nhân vật MVP được chọn, 9 thẻ khóa. Có retry đúng câu sai, nhiệm vụ 60 sồi một lần, tủ đồ mua/mặc bằng số dư thực, nhật ký từ lịch sử, cài đặt gia đình xác minh phiên, pause thật và các state offline/audio/hết phiên. Asset rời có prompt/provenance và canonical IDs dùng lại Phase 3. Các màn mới chờ Founder review gộp tại [game local](http://localhost:5174/); [bảng nghiệm thu và giới hạn tích hợp](phases/phase-01-mvp-client/README.md).

<a id="log-0044"></a>

### Ghi nhận runtime/kiểm chứng

Nguồn: `README.md`

**Kiểm chứng Region Path 01/10/2026:** TypeScript, production build, 10/10 seed validation và headless interaction checks PASS; HTTP dev entry trả 200. Chưa chạy browser/visual QA tự động.

<a id="log-0045"></a>

### Ghi nhận runtime/kiểm chứng

Nguồn: `README.md`

**Lượt batch 01/10/2026:** `?scene=03C&level=nf_004` / `nf_007` và `?scene=03A&level=nf_005` / `nf_006` trên http://localhost:5174 là entry kiểm tra dev; vẫn áp dụng khóa tiến độ thật. `node scripts/check-lesson-loop.cjs` kiểm tra seed, thao tác bắt buộc, retry, chống lặp và thưởng. Không dùng browser test tự động.

<a id="log-0046"></a>

### Ghi nhận runtime/kiểm chứng

Nguồn: `README.md`

**Audio configuration — 02/10/2026:** browser/Web Speech là default theo Founder, ưu tiên phản hồi ngay; natural tiếng Việt + phản hồi tức thì còn [AUDIO-001 OPEN](phases/phase-02-admin-platform/open-issues.md#audio-001). Edge/cache/config APIs hiện có giữ cho tùy chọn/thử nghiệm; không lấy cache lookup làm latency end-to-end. Không thay ENV/config DB trong lượt docs này; mute/unlock/cancel theo lifecycle được giữ.

<a id="log-0047"></a>

### Các cập nhật trước tiêu đề chính

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Sông tile v5: nối mép theo Founder cho phép —05/10/2026

Không ENV/key/service/schema/migration mới; không cần lấy/gán key local/Vercel. Script offline `scripts/repair-river-tile-seam.py` dùng bundled Python/Pillow/numpy được tìm qua load_workspace_dependencies, không cài dependency production hoặc gọi API. Script source-scoped runtime v4 →v5, giữ source, không mockup pixel. `pnpm check:region-map-art` mặc định kiểm v5 canonical đề nghị; candidate cũ kiểm qua file argument và vẫn fail.

Reload Web/Game cùng source hiện có → Admin `/curriculum/maps/subtraction_river` → Tile v5 — mép khớp → Lặp nguyên tile/Tới mép nối. Default form mới chọn v5; draft đã lưu chỉ đổi khi Admin chọn và lưu revision chủ động. Pixel gate PASS, Founder Canvas/mobile/gallery còn pending. Runtime island capability vẫn false nên không publish map/content hoặc mở Sông tự động. Không authenticated DB POST/git/deploy trong lượt này. Khi Founder chỉ đạo deploy, Web/Game cần cùng source; reuse ENV đang có, không thêm key.

#### Preview map Sông: kiểm tiến độ và mép nối —05/10/2026

Web/Game reload cùng source; mở Admin `/curriculum/maps/subtraction_river`, chọn candidate tile, tiến độ mô phỏng và tỉ lệ khung. Nút Tới mép nối căn biên tile để Founder kiểm cảnh; Canvas chỉ dùng placements thật, không child/reward writes. Khung preview FIT không chứng minh mobile QA đạt. Candidate v4 cũng native seam failed, publish vẫn disabled; hỏi Founder script nối mép riêng runtime AI, chưa thực hiện pixel processing khi chưa được cho phép.

Không ENV/key/service/schema/migration mới, không cần lấy/gán key mới local/Vercel. Khi Founder chỉ đạo deploy, Web/Game cùng source, giữ cấu hình hiện có. Source typecheck/authoring/publication/gallery checks và Game build kiểm như pipeline hiện có; actual Canvas/mobile/gallery pending, không browser/POST authenticated/deploy tự động.

#### Xuất bản map Sông —05/10/2026

Không ENV/key/service/migration mới ở gói publish; dùng cấu hình Google/Better Auth/Neon/Game origin hiện có. Không cần lấy hoặc gán key mới cho local hay Vercel. Reload Web và Game cùng source; Admin mở `/curriculum/maps/subtraction_river`. Save draft giữ revision bất biến; publish endpoint thêm `/publish`, chỉ Admin có quyền publish. Preview ba tile candidate, danh sách điều kiện còn thiếu và xác nhận manual QA hiển thị ngay trên editor. Hiện gate runtime/native seam còn fail nên chưa thể publish; không bypass bằng mirror hoặc mở vùng tự động.

`pnpm check:region-map-publication` dùng mocked DB kiểm SERIALIZABLE/map pointer only/CAS/rollback, không ghi DB thật. Typecheck Game/Web và authoring/snapshot/gallery checks PASS; `pnpm check:region-map-art` còn FAIL. Không POST authenticated/production deploy trong lượt này. Khi triển khai/deploy được Founder chỉ đạo, Web và Game cần cùng source và entry map-preview hiện có; giữ ENV đang dùng. Không15game/client rollout, Canvas/mobile/gallery và DB publish thật còn pending. Các gói phía dưới là lịch sử.

#### Region map snapshot API —05/10/2026

Không biến ENV/key/schema/migration mới; dùng auth/database/Game origin hiện có, không cần lấy/gán key mới tại local hoặc Vercel. Deploy Web/Game cùng source khi Founder triển khai; không tự deploy. GET `/api/learning/region-map?regionId=subtraction_river` chỉ đọc published Admin map và placements nhất quán, không chạy seed/DDL/activate. Khi capability/asset chưa đạt hoặc chưa published, trả `released:false,map:null,levels:[]` có fingerprint; DB unavailable trả503, vùng sai400/không có404. Không dùng empty success để che lỗi DB.

Client service đã có source nhưng chưa nối WorldMapScene; chỉ snapshot Admin valid30s, request dedupe và timeout8s, fresh empty/closed thay dữ liệu cũ. `pnpm check:region-map-snapshot` test mock DB/network và deadline8s thật; Game/Web typecheck, gallery contract theo pipeline hiện hành. Sông vẫn đóng, không đổi15trạm Cộng; native seam/Founder Canvas QA/publish/client rollout và15 game còn gate tiếp theo. Actual gallery capture/batch do flow backend hiện có, manual QA pending. Không yêu cầu nhập/đọc ENV ở lượt này.

#### Admin preview cầu Sông —05/10/2026

Không biến môi trường/key/service mới; dùng Google/Better Auth/Neon và Game origin đang cấu hình. Không cần lấy/gán key mới ở local/Vercel. Không đổi các giá trị ENV hiện hành. Web và Game cần chạy/deploy cùng source để Admin iframe dùng `/map-preview.html`; Vite build đã thêm entry này. Local Web3000,Game5174: đăng nhập Admin → Chương trình & kỹ năng → Sông → Biên soạn bản đồ → Canvas preview. Chọn nhân vật mẫu, kéo ngang và so sánh lặp nguyên/phản chiếu. Placements trống giữ nền rỗng, không nạp game đảo khác. Preview không ghi thưởng hoặc tự mở Sông.

`pnpm check:region-map-art` chỉ decode hai PNG candidate, không chỉnh ảnh/ENV/DB; hiện báo native seam chưa đạt, **không publish map** cho đến repair/asset/Canvas gate. `pnpm check:region-map-authoring`,Game/Web typecheck,`pnpm check:template-gallery`,`pnpm check:addition-village` kiểm regression source; gallery thật/mobile/Canvas Founder manual. Không migration mới ở lượt preview, không POST authoring live, không deploy tự động. Bản nháp đã lưu trước giữ nguyên; chỉnh geometry chỉ khi Admin chủ động lưu revision mới. Frame asset và node reuse; snapshot/public map API/client island rollout vẫn chưa triển khai.

#### Gói Admin map Sông Phép Trừ —05/10/2026

Gói đầu bổ sung draft editor `/curriculum/maps/subtraction_river` và Admin-authenticated GET/POST `/api/admin/region-maps/subtraction_river`; chưa có publish/Canvas preview hoặc mở Sông cho bé. Shared validator chặn layout/range/region sai; save immutable draft + optimistic revision conflict, không sửa blueprint/placement đã publish.

**Local:** dùng Web dev script hiện có; reload Admin đang chạy, đăng nhập tài khoản có quyền author, vào Chương trình & kỹ năng → Sông → Biên soạn bản đồ Sông. Lưu bản nháp mới tạo hai bảng riêng qua transaction nếu chưa có; GET không chạy DDL. Có thể dùng migration hiện có khi Founder chủ động bảo trì DB: schema.sql đã thêm `game_region_map_versions` và `game_region_map_heads`. Không seed lại Cộng/Sông, không cấp published pointer;15 game Cộng/revision/history giữ nguyên. Nếu chưa có session API trả401, nếu phiên khác sửa map save trả409 và giữ form cho reload chủ động. Chưa chạy migration/save DB thật trong lượt triển khai source này.

**Vercel:** build/deploy Web từ source mới bằng quy trình hiện hành; Game chưa consume map draft nên không coi deploy Web là mở đảo. DB role hiện hành cần CREATE TABLE cho provisioning đầu, hoặc Founder chạy migration trong quy trình DB có sẵn trước khi lưu. Không thêm ENV/API key/provider/service: giữ Better Auth/Google/Neon/R2/Game Origin hiện có, **không cần lấy key hoặc gán biến mới** ở local/Vercel. Không in/đọc ENV để debug; lỗi storage/DB/auth hiển thị đúng cấp.

**Kiểm:** `pnpm check:region-map-authoring` (mock DB, immutable drafts/layout/concurrency), Web typecheck, `pnpm check:template-gallery`. Canvas/default thumbnails/DB save thật và Founder QA pending; không gọi mocked checks là production evidence. Mockup path v1 đang chờ Founder review, không runtime texture và không gallery image.

#### Tối ưu client mobile — Founder duyệt, 05/10/2026

#### 03D — ăn mừng và dãy liên tiếp, Founder 05/10/2026

#### Sửa game Sắp xếp số — 05/10/2026

<a id="log-0048"></a>

### Gallery — thử lại từng card, 05/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Gallery — thử lại từng card, 05/10/2026

<a id="log-0049"></a>

### Admin — đối chiếu mã mini game, 04/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Admin — đối chiếu mã mini game, 04/10/2026

Tại Tạo/Sửa game → Xem thư viện, mỗi thẻ ghi Mã mẫu và các màn gốc liên quan; tìm bằng `A02`, `nf_008`, `av_001` hoặc tên màn. Tham chiếu tự lấy từ catalog trong source, không truy vấn dữ liệu riêng của hồ sơ. Cập nhật Web rồi tải lại trang để nhận phần hiển thị/tìm kiếm mới; không cần seed, migration, cấu hình/key mới ở local hoặc Vercel. Ảnh gameplay giữ cache vì thay đổi này chỉ thêm thông tin bên ngoài ảnh, không sửa game.

<a id="log-0050"></a>

### Rừng Số Học — thêm game xe buýt, 04/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Rừng Số Học — thêm game xe buýt, 04/10/2026

Seed nguồn nay có 18 placements: 17 game thường (trong đó `nf_018` dùng renderer 03M) và boss `nf_010`. Boss chọn 10 game thường ngẫu nhiên, không lặp level; xe buýt có thể lọt vào danh sách. Để DB đang có catalog 17 level nhìn thấy trò mới, chạy lại lệnh seed hiện có `pnpm --filter @math-for-kids/web db:seed:phase2` trên môi trường đã cấu hình và được phép cập nhật. Lệnh này đồng bộ các seed canonical Forest lên vị trí 1–18 và cập nhật tổng số level; không có ENV hay key mới. Bản seed fallback đã nhận level mới ngay từ source.

<a id="log-0051"></a>

### Phase 3.D/E — Làng Phép Cộng, 04/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Phase 3.D/E — Làng Phép Cộng, 04/10/2026

Game Client có source cho 19 placement `addition_village`, path map riêng và catalog fallback offline/API. Với profile thường, đảo Cộng mở sau khi hoàn tất đủ 18 placement Rừng; boss Sư Tử Vàng ở node cuối dùng 10 game Addition distinct. World map hiển thị Rừng ở góc trên trái, Cộng đứng thứ hai trên hàng đầu. Khi hoàn tất path render cần build/deploy đồng bộ Web + Game theo quy trình hiện tại. Không có ENV/key/dependency/migration hoặc lệnh seed production mới; catalog Addition fallback đến từ source. Chi tiết mapping, asset và Founder checklist: [bàn giao Làng Phép Cộng](CHANGELOG.md#docs-migrated-addition-village-delivery). Founder manual Canvas/art/audio review vẫn pending; không có browser test tự động.

<a id="log-0052"></a>

### Phase 3.B — toàn kho game để Founder manual QA, 04/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Phase 3.B — toàn kho game để Founder manual QA, 04/10/2026

Admin có49 lựa chọn:17 preset cũ,18 profile H1–M3,13 bài tăng cường vàboss10 câu B10. Có cấu hình mẫu/manual tại `/games/new` và `/games/[id]/edit`; bật **Chơi thử bản nháp ngay trong form** để thao tác trước khi lưu, hoặc saved preview để thử bài gốc/Chơi mới. Các mode mới opt-in;17 preset Admin giữ nguyên. Seed nguồn Rừng có thêm `nf_018` xe buýt. Tạo nhanh profile bằng `/games/new?template=M3` (thay mã bằng H1/I2/J2/K2/L3/B10…).

[Report để thử từng game, cấu hình và33 công thức](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md). Hiện process Admin3000/Game5174 lắng nghe, chưa xác nhận page render. Nếu server đã tắt, dùng lệnh dev hiện có; không thay giá trị cấu hình môi trường. Sau manual QA mới sửa/chốt catalog rồi mapping111 và dựng từng đảo.

##### Chặng nền tương thích trước bản bàn giao toàn kho — lịch sử

<a id="log-0053"></a>

### Phase 3 — nền tương thích, 04/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Phase 3 — nền tương thích, 04/10/2026

Scope Phase 3 hiện hành: 111 node curated (18 placement Rừng +93 mới), catalog draft 35 hồ sơ, thử đủ 33 dạng bài. Gameplay/Admin source đã có, Founder QA pending; chưa mở năm đảo. Chặng nền tương thích giữ số 0/payload cũ, routing story, ID/version ghép hình và fallback validation nhiều câu. Replay mới dùng descriptor v2; các descriptor v1 giữ generator cũ.

> Tài liệu này được chia thành **2 PHẦN ĐỘC LẬP**:
>
> - **[PHẦN A]**: Hướng dẫn cấu hình & chạy dưới máy tính của bạn (**LOCAL**).
> - **[PHẦN B]**: Hướng dẫn cấu hình biến môi trường & deploy lên đám mây (**VERCEL**).

---

<a id="log-0054"></a>

### Cập nhật build/performance — 01/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Cập nhật build/performance — 01/10/2026

- `pnpm install` lấy TanStack Query v5 (Admin runtime), Sharp0.33.5 (build game), PGlite0.3.14 (tests in-memory). Native Sharp cần Node≥18.17 hoặc Node20+. Không cần DB thật để chạy `pnpm check:performance`.
- `pnpm build:game` xuất lossless derivatives hash URL, pixel/alpha/dimension verification, `performance-assets.json`, ICO16/32/48, PNG180/192/512 và manifest. Không sửa PNG canonical. Encode cache ở `apps/game/node_modules/.cache/lossless-assets-v1`; xóa cache chỉ khiến build encode lại.
- Originals vẫn được copy vào dist để giữ backward compatibility; disk artifact lớn hơn, runtime chỉ yêu cầu derivative được chọn. Không dùng tổng dist size làm bytes cold load.
- `apps/game/vercel.json` immutable chỉ hashed media/JS; shell/SW/manifest/favicon revalidate. SW giữ engine/art giữa app updates, migrate art đã dùng khi hash đổi, không cache API/private responses. Không thêm skipWaiting; tab cũ giữ worker cũ đến lifecycle activation chuẩn.
- Kiểm tra bằng `pnpm typecheck`, `pnpm build:game`, `pnpm build:web`, `pnpm check:phase1`, `pnpm check:performance`. Offline tests cần build game trước. Game preview production: `pnpm --filter @math-for-kids/game preview`; Founder tự mở browser theo quy tắc dự án.
- Thêm `?perf=1` để bật local diagnostics; console `window.mathKidsPerformance.snapshot()` trả median/p95 interval600frames, texture byte estimate và root objects/active scene. Không đo GPU RAM, không gửi telemetry, không chứa dữ liệu hồ sơ; reload bỏ perf param sẽ tắt.
- Icons tái sử dụng canonical Nene; social title/description/theme đồng bộ. Canonical/absolute OG URL và thumbnail social hoàn chỉnh cần domain/art được Founder xác nhận, chưa khai domain giả. Backend/Admin metadata noindex/nofollow.
- [Báo cáo kết quả và manual QA](CHANGELOG.md#log-0079). Chưa push/deploy/migrate DB trong task này.

<a id="log-0055"></a>

### API/auth release fixes — 01/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### API/auth release fixes — 01/10/2026

- Mọi request game dùng `VITE_API_BASE_URL` khi có; bỏ trống dùng `/api/*` proxy cùng origin (Vite local hoặc Vercel game rewrite). Không có backend URL mặc định trong client helper. Không thêm ENV mới và không đọc/sửa file ENV trong lượt này.
- `GAME_ORIGIN` trên backend chứa các origin game chính xác, phân cách dấu phẩy; cấu hình preview origin cụ thể nếu cần. API chỉ reflect origin đã chấp nhận, credentials=true; không whitelist mọi domain có tên math trên Vercel. Auth dùng cùng whitelist.
- Production cookie HttpOnly/Secure/SameSite=None cho HTTPS; direct cross-site API vẫn phụ thuộc chính sách cookie trình duyệt. Founder kiểm tra Google login/session thật trên domain deploy; proxy cùng origin hiện có giúp tránh direct cross-site transport khi client không đặt API base.
- Health kiểm tra DB theo request và trả 503 nếu thiếu auth/DB hoặc DB lỗi; private API dynamic/no-store. Không in credentials hoặc raw DB errors.
- `pnpm check:exam-security` chạy toàn schema trên PostgreSQL in-memory, kiểm tra quyền/reward/FK cleanup/CORS, không cần ENV và không sửa DB thật. Cùng chạy typecheck, build Game/Web, check:phase1 và check:performance. Dừng Next dev trước build cùng `.next`, restart sau build để tránh chunk lỗi.
- Trước cập nhật runtime 02/10, Phase 2.4 chưa có gameplay adapter/run ingestion: đề bị chặn và completion thiếu proof trả 409. Production test Phase 1/Admin không đồng nghĩa nghiệm thu full exam flow; xem report và package 2.4.

##### Kiểm tra bản sửa chuyển view — 01/10/2026

Chạy `pnpm --filter @math-for-kids/game typecheck`, `pnpm check:performance`, `pnpm check:phase1` và `pnpm build:game`. Bản sửa giữ khung hình Canvas khi scene kế tiếp preload, và giữ nền map cũ tới khi view mới hiện đầy đủ; không cần key hoặc cấu hình ENV mới ở local/Vercel. Sau khi Founder duyệt và phát hành bằng quy trình hiện có, manual test production/preview: landing → đăng nhập/guest → chọn bé → map overview ↔ forest path → tủ đồ/sổ nhật ký/gameplay → quay lại; thử cold/warm cache, mạng chậm, lỗi ảnh/retry, resize và reduced-motion. Khung hình cũ có thể đứng yên trong lúc tải thật nhưng không hiện màu clear của Canvas; màn retry vẫn phải thao tác được. Service worker cập nhật theo lifecycle hiện có, không force activate.

##### Sửa nền xám khi chuyển scene — 03/10/2026

Canvas renderer có thể tô nền camera riêng trong mỗi render, nên tắt `clearBeforeRender` không giữ được khung hình cũ ở mọi scene. Handoff nay chụp frame hiện tại một lần vào Canvas DOM tĩnh, phủ đúng vùng game trong lúc destination preload và frame đầu được vẽ; sau đó gỡ snapshot và trả input. Resize/fullscreen chỉ cập nhật vị trí/kích thước CSS snapshot, không vẽ lại ảnh. Không thêm ENV hay migration. `pnpm typecheck` PASS; Founder cần kiểm tra cold/warm transition, map path → mini-game và resize trên game preview.

##### Đáp án số duy nhất trong mini-game — 03/10/2026

Compiler/runtime từ revision `phase2-pinned-v15-unique-answer-options` từ chối tổng trùng 03S, số nhóm trùng 03R và giá trị thẻ/rổ trùng 03N; các lượt practice sinh bộ giá trị không lặp. Dữ liệu policy cũ `reuse_value`/`any` được chuẩn hóa thành policy duy nhất khi các giá trị thực tế đã khác nhau; payload có đáp án lặp bị từ chối trước publish/play. Admin/OCR không cho chọn policy cho phép trùng. Không có ENV/schema/migration mới. Game/Web typecheck PASS; manual QA preview/Admin còn pending.

##### Cập nhật Mobile Fullscreen Ẩn URL Bar — 01/10/2026

- **Đã được thay thế ngày 04/10/2026:** `mobileFullscreen.ts` chỉ gọi Fullscreen API từ nút Chơi/nút toàn màn hình. Đã bỏ cuộn giấu URL và bắt mọi lần chạm. iPhone Safari dùng hướng dẫn tùy chọn Ẩn thanh công cụ; không bảo đảm fullscreen Canvas bằng JavaScript.
- **Desktop Client:** Hoàn toàn bỏ qua, giữ nguyên hiển thị cửa sổ chuẩn của trình duyệt máy tính, không ép toàn màn hình.
- **Không yêu cầu biến ENV:** Tính năng hoạt động hoàn toàn ở tầng Client runtime của Game, không yêu cầu thêm biến môi trường mới nào.

<a id="vietnamese-voice-worker"></a>

<a id="log-0056"></a>

### Admin UI và kiểm tra Phase 2 — 02/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

##### Admin UI và kiểm tra Phase 2 — 02/10/2026

- Vào `/dashboard`; routes không có prefix `/admin`. Alias URL cũ đã redirect, gồm `/admin/games/nf_002/preview` → `/games/nf_002/preview`. Restart Web nếu cấu hình redirect chưa reload.
- Không thêm/sửa ENV, dependency hoặc schema trong lượt UI này. Không cần migrate chỉ để xem UI; OAuth/Neon cho chức năng thật vẫn do Founder cấu hình theo hướng dẫn trên.
- Tại thời điểm lượt UI trước, preview chỉ đọc nội dung/revision và upload chỉ dùng fixture; cập nhật runtime bên dưới đã triển khai hai luồng. Không dùng tài liệu thật hoặc coi flag DB `purged` là xác nhận xóa R2.
- [Báo cáo/checklist manual QA](CHANGELOG.md#log-0077), [backlog có evidence và điều kiện đóng](phases/phase-02-admin-platform/open-issues.md). MFA/capability, server publish gate, OCR/R2 và exam adapter phải hoàn tất trước nghiệm thu các chức năng tương ứng.

<a id="log-0057"></a>

### Phase 2 runtime — MFA, Canvas, tài liệu thật và bài thi (02/10/2026)

Nguồn: `SETUP_AND_DEPLOYMENT.md`

##### Phase 2 runtime — MFA, Canvas, tài liệu thật và bài thi (02/10/2026)

Source đã triển khai cả bốn nhóm. Xem [báo cáo](CHANGELOG.md#log-0078). Node **20+** cho AWS SDK; dùng Node 22 trên worker/Web. Không cần thêm provider TTS cho các luồng này; browser audio giữ default.

1. Founder cấu hình local `.env.local` hoặc root ENV theo env-loader hiện có: DATABASE_URL từ Neon console; BETTER_AUTH_SECRET ổn định; ADMIN_EMAILS email Google verified; GAME_ORIGIN là game origin thật, local `http://localhost:5174` (nếu nhiều origin, sandbox dùng giá trị đầu). Vercel Web đặt các giá trị tương ứng trong Settings → Environment Variables và redeploy; game giữ VITE_API_BASE_URL trỏ Web HTTPS như hướng dẫn trước.
2. Backup và kiểm schema dữ liệu cũ trước `pnpm db:migrate`: migration thêm MFA/preview/source inventory/outbox leases/run proof và unique indexes. Nếu dữ liệu cũ có duplicate first run hoặc duplicate response run/item, index phải báo lỗi; operator audit và xử lý bản trùng, không tự xóa lịch sử. Không chạy seed để giả SGK verified hoặc preview acceptance.
3. Tạo private bucket R2 tại Cloudflare dashboard; token chỉ read/write/delete bucket cần thiết. Nhập R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME trên Web Vercel **và host worker**. Bucket CORS cho exact Admin origins (`http://localhost:3000` và domain Web triển khai), method PUT, allowed headers Content-Type; GET source đi qua Web auth nên không public bucket. Thêm lifecycle object expiry phù hợp prefix `phase2/` làm bảo vệ nguồn abandoned, không coi lifecycle là evidence đã xóa. Không đặt keys trong game/VITE_*.
4. Tạo API key Gemini trong Google AI Studio, chọn model hỗ trợ document/image theo quyền/quota hiện hành của dự án. Founder nhập **GEMINI_API_KEY** và **GEMINI_OCR_MODEL** (tên model không gồm `models/`) trên host worker. `.env.example` đã append placeholders, không đọc ENV có sẵn. Nếu Web/worker cùng môi trường cấu hình, gán cả hai trong Vercel cũng được, nhưng OCR chạy ở worker riêng. Không hardcode model hoặc lấy key từ file của Founder.
5. Host worker riêng có Node22, dependencies và LibreOffice (`soffice` trên PATH), quyền ghi thư mục temp. Dùng container/process account hạn chế quyền, giới hạn CPU/RAM và restart policy; thư mục temp riêng để không chia sẻ dữ liệu tài liệu với service khác. Khởi chạy `pnpm worker:documents`; giữ process liên tục. Vercel Web không tự tạo worker. Theo dõi DB outbox failed/retries/cleanup_status; sửa nguyên nhân rồi retry trên UI. Worker dọn nguồn bỏ dở sau 24h và temp; Gemini inline không tạo Files API resource, purge chỉ bao phủ copies ứng dụng quản lý.
6. **Quyền Quản trị Admin (Bãi bỏ hoàn toàn MFA/OTP nội bộ theo chỉ đạo Founder 02/10/2026):** Admin đăng nhập qua Google OAuth (`ADMIN_EMAILS`). Toàn bộ cơ chế đòi hỏi mã OTP/MFA nội bộ và dialog Authenticator đã được dỡ bỏ 100% để loại bỏ ma sát thao tác và lỗi chặn lưu nháp. Quyền truy cập được bảo vệ an toàn trực tiếp qua Google OAuth và danh sách whitelist email. Editor biên soạn nhưng không publish/delete/dispatch/settings.
7. Game draft → chọn đúng revision/hero → chơi thử Canvas → chấp nhận → publish. `/admin/games/.../preview` redirect canonical `/games/.../preview`; game deploy phải phục vụ `preview.html` từ build mới, không rewrite URL này thành index thường. Source chưa đối chiếu SGK giữ unverified và publish bị chặn.
8. Upload thật → chờ worker → review source/bbox/page → sửa JSON và skill/topic → lưu draft → preview → approve → finalize. UI báo cleanup pending đến khi DELETE+HEAD404 toàn inventory; chờ URL PUT 5 phút hết hạn. Legacy `purged` không có evidence vẫn chưa xác minh. DOCX lỗi conversion/provider có thể retry hoặc cancel/purge, không đổi sang fixture.
9. Tạo đề chỉ dùng revisions đã đủ gate; dispatch giữ key khi retry. Game nhận assignment pinned, first/retry/practice có run/response server, completion thiếu proof 409. Retry giữ điểm first; policy all_correct thưởng một lần sau sửa hết câu sai theo contract đã có. Không hard timeout.

Kiểm source không cần credentials: `pnpm check:phase2`, `pnpm check:exam-security`, `pnpm check:phase1`, Web/Game typecheck. Build đã kiểm ở source mirrors không ENV, không đụng `.next` đang chạy; game tạo `preview.html`. Provider/R2/LibreOffice thật, MFA OAuth và Canvas tương tác vẫn cần Founder manual QA theo Rule 8; không suy tests mock thành production acceptance. Chưa tự chạy migration/deploy/worker trên cấu hình thật.

<a id="log-0058"></a>

### Sửa lỗi Chơi thử trả 503 — 02/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

##### Sửa lỗi Chơi thử trả 503 — 02/10/2026

Founder báo POST `/api/admin/games/nf_001/preview` trả 503 trước khi iframe được tạo. Handler trước gọi gate MFA cho cả start; lỗi truy vấn MFA (ví dụ bảng chưa migration) khiến bước chỉ xem game bị chặn. Start nay chỉ kiểm membership/read và đọc pinned version; không ghi DB và không truy vấn bảng MFA/preview. Ticket HMAC 30 phút dùng BETTER_AUTH_SECRET hiện có, gắn đúng user/OAuth session/version/hash/runtime. Accept mới yêu cầu author + MFA và ghi proof; publish gate giữ nguyên. Không có bypass xuất bản hay cấu hình ENV mới.

Lỗi/loading hiện ngay trong vùng Canvas; lỗi MFA có nút mở Authenticator dialog. Bridge có PING/READY khi iframe load để không mất handshake. Test tái hiện bảng MFA unavailable: start 200 và không tạo row proof, accept vẫn 503/403; ticket giả bị chặn. Headless entry kiểm exact source/origin, Dino, boot/create, completion và stop; không phải kiểm render/browser thật. Game server local `http://localhost:5174/preview.html` trả HTTP 200. Refresh Admin sau cập nhật; nếu đang chạy production `next start` phải build/restart bản mới. Chưa tự chạy migration hoặc mở browser của Founder.

<a id="log-0059"></a>

### Phase 3 plan review và bộ tài liệu — 02/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

##### Phase 3 plan review và bộ tài liệu — 02/10/2026

<a id="log-0060"></a>

### MG-01 — Số lớn nhất / Rổ nhiều nhất (02/10/2026)

Nguồn: `SETUP_AND_DEPLOYMENT.md`

##### MG-01 — Số lớn nhất / Rổ nhiều nhất (02/10/2026)

Founder đã duyệt [plan 7 mini-game](phases/phase-02-admin-platform/seven-new-mini-games-plan.md). Mẫu đầu tiên chạy `select_extreme` / `03N`, reuse canonical art. Admin Tạo/Sửa có form dãy số 3–6 thẻ (0–99) hoặc 3–4 rổ (0–10), loại vật, giá trị, miền chơi mới và đồng hạng. Lưu nháp → Chơi thử dùng đúng version trong Canvas; nút thử biến thể không dùng làm proof xuất bản bài gốc.

- Local: giữ cấu hình hiện tại, `pnpm dev:game` (5174) và `pnpm dev:web` (3000); vào `/games/new` bằng Admin đã có quyền. Chọn lớp/vùng → mẫu “Số lớn nhất / Rổ nhiều nhất” → nhập/validate → Lưu nháp và Chơi thử. Bài rổ mẫu 2/5/3; thử cả đúng/sai, đổi sang thẻ số, khởi động lại/chơi mới. Profile và wallet trong sandbox tách khỏi hồ sơ bé. Không cần key hoặc ENV mới; không đọc ENV để chạy các headless checks.
- Checks: `node scripts/check-extreme.cjs`, `node scripts/check-extreme-exam.cjs`, `node scripts/check-practice.cjs`, `node scripts/check-lesson-loop.cjs`, `pnpm check:exam-security`; typecheck/build Game+Web. SQL tests dùng PGlite isolated; auth/ticket interfaces fixture và Phaser lifecycle stub, không chứng minh manual QA. Fixture MFA của `check:phase2` và hex colors của `check:admin-style` vẫn chưa tương thích, xem handoff plan.
- Vercel: giữ các biến đã cấu hình và cấu hình origin hiện hành, không thêm/sửa/xóa ENV cho MG-01, không cần migration riêng. Redeploy **Web và Game** để runtime revision `phase2-pinned-v4-categories` khớp, refresh preview/cached client; draft chưa có acceptance đúng revision phải chơi thử và xác nhận lại trước publish theo gate hiện có. Không sửa response/điểm của lượt đã nộp. Nếu dùng OCR worker riêng, redeploy worker để nhận schema/max heuristic mới.
- Campaign MG-01: catalog mang contentVersionId; sync/completion kiểm active published version, placement/prerequisite và ledger thưởng một lần. Practice không thưởng/unlock lặp. Stale/hidden/deleted revision bị reject; queued offline event không được chấm theo đề mới. Guest import vẫn chỉ pipeline seed, màn Admin động chưa thuộc phạm vi import; xử lý trước release full guest/offline.
- Manual gate: MG-01 `implemented-awaiting-Founder-QA`; Founder kiểm form, art/input/audio/replay và publish/đề thi thật trước MG-02. Phụ kiện trên pose think/celebrate/encourage còn thiếu rig được duyệt; giữ equippedItems, không gắn anchors closet_turn lên pose khác để giả pass. Không tự mở browser và chưa deploy production.

<a id="log-0061"></a>

### MG-02 — Số bé nhất / Rổ ít nhất (02/10/2026)

Nguồn: `SETUP_AND_DEPLOYMENT.md`

##### MG-02 — Số bé nhất / Rổ ít nhất (02/10/2026)

Theo yêu cầu tiếp tục của Founder, mẫu min dùng cùng 03N đã có lựa chọn Tạo/Sửa/OCR review/preview. Local `/games/new` chọn “Số bé nhất / Rổ ít nhất”: rổ 2/5/3 chọn 2; để luyện rổ rỗng, đặt miền min=0, nhập 3/0/0 và đồng hạng any. Lưu nháp → Chơi thử → Chơi mới. `node scripts/check-extreme-exam.cjs --minimum` kiểm riêng SQL/preview/exam/campaign min; `check-extreme.cjs` kiểm số 0, rổ rỗng và feedback. Không thêm/sửa/xóa ENV hoặc key, không migration/dependency mới. Giữ local/Vercel hiện hành, redeploy Web/Game cùng revision `phase2-pinned-v4-categories`; worker OCR riêng cần redeploy để nhận target min. MG-01/MG-02 chưa nghiệm thu giao diện/âm thanh/phụ kiện hoặc production, các giới hạn mục MG-01 giữ nguyên.

<a id="log-0062"></a>

### MG-03 — Thám tử hình ghép / 03O (02/10/2026)

Nguồn: `SETUP_AND_DEPLOYMENT.md`

##### MG-03 — Thám tử hình ghép / 03O (02/10/2026)

Admin `/games/new` → “Thám tử hình ghép”. Form chọn quạt/lưới/nhà ngũ giác, số phần/hàng/cột,1–4 loại hình, quy ước tính vuông vào chữ nhật, góc xoay và permutation đáp án. Mẫu quạt3 phần có6 tam giác; lưới2×2 có5 vuông và9/4 chữ nhật; nhà biến thể3 có4 ngũ giác. Lưu nháp → chơi thử → thử biến thể; multi-target phải trả lời đủ mọi câu con. Edit giữ authored version cũ. OCR sơ đồ thiếu graph cần Admin biên soạn khớp family, không tự lấy ảnh đề hoặc đoán đáp án.

Ba asset mới được built-in image_gen tạo độc lập trong `apps/game/public/assets/shared/props/geometry/`, không cần API key generation mới. Không thêm/sửa/xóa ENV, dependency hoặc migration. Giữ cấu hìnhlocal/Vercel hiện hành; redeploy **Web+Game** cùng `phase2-pinned-v4-categories` (thayv2 cho MG-01/MG-02), worker OCR riêng cũng redeploy guard manual mới. Preview acceptance cũ phải chơi thử/xác nhận lại theo revision mới, không sửa điểm/lịch sử đã nộp. Checks: `node scripts/check-composite.cjs`, `node scripts/check-extreme-exam.cjs` (+`--minimum`), typecheck/build Game/Web và regressions practice/lesson/exam-security. Không mở browser tự động hoặc chạy DB migration thật; MG-01–03 vẫn pending Founder manual QA, guest-import/offline stale và rig gameplay limits vẫn mở.

**MG-05 / 03Q — Tìm hình quanh mình:** bổ sung `count_life_shapes` cho Shared + Phaser scene + Admin Tạo/Sửa/OCR review/preview. Không phát sinh biến ENV hoặc secret mới; dùng nguyên cấu hình local/Vercel hiện có. Khi phát hành, redeploy Web, Game và OCR worker tách biệt (nếu đang dùng worker riêng) cùng revision `phase2-pinned-v9-life-shapes`; preview cũ cần refresh/chơi lại để nhận runtime mới. Đây là hướng dẫn triển khai khi được duyệt, không có deployment nào được thực hiện trong lượt này.

**MG-05 tinh chỉnh:** runtime mới `phase2-pinned-v9-life-shapes` bỏ icon hình minh họa và giới hạn pulse vật đúng ở 1.5× scale gốc. Khi phát hành, đồng bộ revision mới cho Web, Game và OCR worker tách riêng; preview cũ cần refresh. Không thêm ENV/key.

<a id="log-0063"></a>

### MG-06 match-groups runtime

Nguồn: `SETUP_AND_DEPLOYMENT.md`

##### MG-06 match-groups runtime
The `match_groups` mechanic (`03R`) is enabled in Admin authoring, Canvas preview, and the Game client under runtime revision `phase2-pinned-v10-match-groups`. It reuses the existing shared fruit and connector assets and needs no new environment variables, credentials, dependencies, or database migration. Build and deploy the Web and Game applications with the same runtime revision; local setup remains the existing `pnpm` workspace setup.

**MG-03 visual feedback update (03/10/2026):** correct answers now fill each counted polygon in bright teal with a dark outline, showing one shape for about 1.3 seconds before advancing. Reduced-motion mode keeps the clear sequential color display without pulsing. No assets, environment variables, dependencies, or migrations were added. Deploy the Game from the current revision; Founder visual QA remains pending.

<a id="log-0064"></a>

### Phase 2 mini-game update (03/10/2026)

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Phase 2 mini-game update (03/10/2026)

MG-01–07 implementations are documented in [the seven mini-game plan](phases/phase-02-admin-platform/seven-new-mini-games-plan.md). MG-07 (`match_picture_sum`, screen 03S) reuses existing assets and services. No new environment variables, keys, dependencies, or database migrations are required; keep the existing local/Vercel configuration. Founder manual QA remains pending before release.

<a id="log-0065"></a>

### Gameplay refactor — Rừng Số Học (03/10/2026)

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Gameplay refactor — Rừng Số Học (03/10/2026)

The current Forest catalog has 18 placements: `nf_001`–`nf_009` original ordinary seeds, seven stations `nf_011`–`nf_017`, bus `nf_018`, and `nf_010` as the final boss. The 17 ordinary games form the random boss pool; the boss picks 10 distinct levels, so the bus may be selected. All 17 ordinary games (the nine original ordinary seeds, seven prior stations, and the bus) grant no partial reward; the initial cycle has three plays and automatically starts the next generated variant after plays one and two. Its third play opens the chest and grants 3 acorns. After that, each replay cycle also has three automatically chained plays; only play three grants 1 acorn for the whole replay cycle. Previously completed seed history and map unlocks remain; the new three-play reward cycle starts with new runs. A wrong answer repeats the same question; the first wrong answer for that question/run is retained for the mailbox. After five wrong attempts on a question, the child can tap the hint icon to reveal the answer. No numeric progress bar/counter is shown.

The boss selects ten distinct, playable, published ordinary games from the current forest map, including Admin-published games, then sorts them by map difficulty. First clear grants 30 acorns, 3 stars, and the forest badge; a completed replay grants 10 acorns and 1 star, with no additional badge. Boss selection and its active practice blueprint are persisted locally so returning to the boss continues the same selection. The boss introduction wraps its title inside the sign and shows the configured boss portrait plus the required number of themed objects (ten logs in the Forest). In each mini-game, the boss and remaining objects stay in the upper-right area while Nene remains visible in her lower companion position without overlap. The first-clear forest badge flies from the chest to the selected child avatar.

Admin game creation now stores a versioned `campaign_config` with each blueprint revision. The form defaults to three plays per ordinary cycle, 3 acorns/0 stars for the initial cycle, 1 acorn after each three-play replay cycle, immediate retry, one mailbox retry, and the five-error tapped hint; boss games use the boss preset. Admin can edit the policy and set the boss portrait asset ID, themed counter asset ID, and Vietnamese item name for each island before saving. These IDs must refer to assets registered in the shared manifest. The runtime catalog and server completion endpoint read that saved revision.

**Database rollout:** this change adds `game_level_run_completions` with its `policy_version` counter scope, `game_campaign_cycle_rewards`, `game_campaign_replay_cycles`, and `game_blueprint_versions.campaign_config` in `apps/web/src/lib/schema.sql`. Ordinary forest games enforce at least three completed plays regardless of stale Admin config; policy version 2 starts a fresh three-play cycle so runs from the previous reward policy cannot open the chest early. Admin may configure ordinary games for 3–10 plays; the boss remains separate. Before deploying Web, back up the configured database and run `pnpm db:migrate` using the project’s existing database setup. Then run `pnpm db:seed:phase2` to publish the 18 canonical forest placements into the database-backed catalog. The seed moves Forest placements to temporary unique orders inside its transaction, inserts the canonical path, and places prior Admin-authored entries after it while preserving their order and prerequisite links. Deploy Web and Game from the same source revision. No new environment variables or keys are introduced, so `.env.example` is unchanged. Database migration/seed and production deployment were not run in this task; complete them through the normal Founder release process. Typecheck passed; visual and gameplay QA still requires Founder manual review. See [the detailed plan and implementation record](phases/phase-01-mvp-client/gameplay-refactor-plan-review.md).

**03S picture-sum correction (03/10/2026):** result cards are generated one per equation row, with no extra distractor cards. Authoring submission validates the total range and one-to-one matchability; revise invalid rows before saving. Runtime revision: `phase2-pinned-v12-picture-sum-parity`. No new environment variables, dependencies, or migrations. Founder manual visual/touch QA remains pending.

**03S layout correction (03/10/2026):** the equation and result columns now sit farther inside the wooden board, and connector endpoints use the same updated coordinates. Runtime revision `phase2-pinned-v14-picture-sum-layout`. No environment configuration changes, new dependencies, or migrations. Refresh preview before Founder visual QA.

**03S layout follow-up (03/10/2026):** both content columns move down and farther right inside the board; connector endpoints follow the same responsive coordinates. Refresh the preview for revision `phase2-pinned-v14-picture-sum-layout`. No new environment variables, dependencies, or migrations. Founder manual visual QA remains pending.

<a id="log-0066"></a>

### Admin builder: live Canvas preview and create errors (03/10/2026)

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Admin builder: live Canvas preview and create errors (03/10/2026)

The manual game builder now shows the Phaser preview next to the form on `/games/new` and `/games/[id]/edit`. Draft changes update the in-memory preview without saving. It uses the existing server-side `GAME_ORIGIN` value and Admin session; no additional local or Vercel environment variable or key is required. Keep the configured Game origin available from the Web Admin host, then restart local services or redeploy Web/Game together when shipping source changes.

If create returns `ADMIN_SCHEMA_OUT_OF_DATE`, apply the existing Phase 2 migration with `pnpm --filter @math-for-kids/web db:migrate` using the database already configured for that environment. If it returns `ADMIN_CATALOG_OUT_OF_SYNC`, apply the migration and then `pnpm --filter @math-for-kids/web db:seed:phase2`. For local setup, use the existing Neon connection configuration from the project's setup steps; for Vercel, run rollout against the intended database from the authorized deployment environment. These steps were not run against a live database as part of this source change.

<a id="log-0067"></a>

### Cập nhật dữ liệu gameplay sau sửa lỗi 03S

Nguồn: `SETUP_AND_DEPLOYMENT.md`

##### Cập nhật dữ liệu gameplay sau sửa lỗi 03S

Các sửa giao diện/đọc lời nhắc 03N, 03Q, 03R và 03S không cần ENV mới. Để cập nhật dữ liệu màn 15 “Bếp Bánh Của Thỏ Trắng” trên catalog database đã seed trước đó, chạy `pnpm --filter @math-for-kids/web db:seed:phase2` với kết nối database của môi trường cần cập nhật, rồi deploy lại Game/Web cùng revision.

<a id="log-0068"></a>

### Runtime hiện hành v20 — art H/I/K/L và cache ảnh modal

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Runtime hiện hành v20 — art H/I/K/L và cache ảnh modal

<a id="log-0069"></a>

### 00A About tác giả — 04/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### 00A About tác giả — 04/10/2026

Huy hiệu gỗ tròn không chữ, có nhân vật nằm giữa, đặt cạnh **Gia Đình** trên landing; khi bấm mở modal Canvas có nhân vật Chibi tương tác, lời giới thiệu và chỉ hiện email `trudyan141@gmail.com`. Nhân vật tự vẫy tay chào sau 1 giây khi modal mở và cũng vẫy lại khi được bấm. Tính năng dùng asset/manifest đã đóng gói cùng Game Client; **không cần key hoặc biến ENV mới** ở máy local hay Vercel. Triển khai theo luồng build/deploy game đang dùng. Sau khi cập nhật, Founder kiểm tra thủ công landing, mở/đóng modal, animation blink/wave/nhìn con trỏ, email, thu phóng và reduced-motion. Visual acceptance hiện đang chờ Founder.

##### Triển khai mobile chơi ngay từ link — 04/10/2026

- Giữ nguyên host Game/API và Google OAuth hiện có. Không thêm ENV, key, dịch vụ, migration hoặc package; không cần lấy key hay gán biến mới trên local/Vercel. Không đổi callback đăng nhập trong gói này.
- Local chạy Game như hiện tại. Build phát hành giữ pipeline Vite + asset optimization + worker, manifest `/manifest.webmanifest`, worker `/sw.js` và icon Apple/192/512 phải trả file đúng. Manifest có `id: /`, `start_url: /`, `scope: /`, `display: fullscreen`; đây là ưu tiên cho app đã cài, không ép tab browser fullscreen. Identity `/` giữ tương đương start URL trước đó.
- Trong lượt AI này dùng API Vite `build({envFile:false})` để kiểm build mà không đọc `.env*`; bản này không xác nhận cấu hình OAuth/API production. Khi Founder phát hành bằng cấu hình hiện có, dùng domain HTTPS thực tế. HTTP qua IP LAN không đại diện cho cài PWA, Clipboard hoặc service worker trên điện thoại.
- Không force worker mới chiếm quyền giữa lượt chơi. Sau deploy được Founder cho phép, đóng các cửa sổ game cũ rồi mở lại để kiểm bản mới; không yêu cầu xóa IndexedDB/localStorage của bé. Không cache `/api/*` hay cookie đăng nhập.
- Nút **MỞ RỘNG MÀN HÌNH** ở landing/Gia đình/tạm dừng; xoay dọc khi trợ giúp đang mở vẫn đọc được. iPhone Safari: menu Trang → Ẩn thanh công cụ (một số phiên bản qua ba chấm). Zalo/Messenger: mở browser ngoài theo menu ứng dụng hoặc dùng sao chép link. Không tự chuyển browser.
- **LƯU GAME** là lựa chọn chủ động, không chặn chơi. Android chỉ hiện THÊM GAME khi có install event; nếu chưa có thì hướng dẫn menu. iPhone hướng dẫn Chia sẻ → Thêm vào Màn hình chính → mở biểu tượng, không giả lập nút tự cài. Đăng nhập lại bằng cùng tài khoản nếu khác ngữ cảnh lưu trữ; QA đồng bộ còn pending.
- Founder manual: mở link → xoay → Chơi; thoát fullscreen rồi chạm không bị ép lại; Safari ẩn/hiện toolbar; kéo thả không lệch; help đóng về cùng câu; auth quay về đúng hồ sơ; app cũ/new worker; gallery ảnh mới. Chi tiết và kết quả check ở [bàn giao](phases/mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026).

<a id="log-0070"></a>

### Thư viện ảnh game tự lưu và batch (04/10/2026)

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Thư viện ảnh game tự lưu và batch (04/10/2026)

- Không cần export/import ảnh thủ công. Web đọc `/api/admin/games/template-images`; Canvas ẩn tự chụp phần thiếu và upload. Nút **Tạo lại toàn bộ ảnh** gọi `/api/admin/games/template-images/rebuild`, backend lưu job và nhận WebP từng mẫu. `/rebuild/status` kiểm file đã lưu; notification trong khung Admin hiện server-confirmed completion, kể cả modal đóng.
- Reuse private R2 bucket đã dùng cho documents. Nếu chưa có: Founder tự tạo bucket tại Cloudflare R2, tạo API token có quyền đọc/ghi bucket, lấy Account ID ở dashboard; tự gán `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME` vào cấu hình local Web và Web Vercel (Preview/Production phù hợp) theo phần R2 hiện có, rồi restart/redeploy Web. Không thêm biến mới và không đưa key vào Game/VITE_*. AI không đọc `.env*` hoặc in giá trị key. Gallery upload qua Web backend, không cần CORS upload từ browser trực tiếp sang R2.
- Prefix ảnh `template-gallery/v1/` tách khỏi tài liệu `phase2/`. Không đặt lifecycle xóa tài liệu tạm lên toàn bucket làm mất gallery. Mỗi source revision/generation có URL riêng; image response có Admin auth, `private, max-age=31536000, immutable`; index/job/status có `no-store`.
- Development chưa có R2 tự lưu thư mục `.cache/template-gallery/` dưới cwd Web (thông thường `apps/web/.cache/template-gallery/`), đã gitignore. Vercel production không dùng disk tạm làm lưu trữ bền vững: thiếu R2 thì modal dùng IndexedDB/cache, nút rebuild báo chưa có kho chung.
- Next Web và Vite Game dùng chung source fingerprint; restart server Web sau sửa Next config, restart Game nếu cần. Khi phát hành, build/deploy cả hai từ cùng source/runtime. Không migration/seed/dependency mới. Lần đầu sau cập nhật revision phải capture ảnh mới; đây là render thật trong tab ứng dụng, không worker headless chạy độc lập khi tab đóng.
- Batch tiếp tục khi modal đóng và khi điều hướng trong Admin; đóng toàn tab thì dừng Canvas, vào Admin lại resume phần thiếu từ server. Không cần giữ modal mở và không cần mở browser riêng. Chỉ server xác nhận đủ file thì hiện thông báo **đã tạo lại ảnh cho X/X game**; lỗi/thiếu không báo thành công.
- Kiểm source: `pnpm check:template-gallery`, Web/Game typecheck. Founder manual: mở thư viện lần đầu để tự lưu → mở lại không chụp nếu đủ ảnh → tạo lại toàn bộ khi đang filter vẫn đủ catalog → đóng modal vẫn có tiến độ/notification → reload tab resume → sửa source/default rồi thấy ảnh mới → lỗi R2 không spinner vô hạn. Actual R2/ảnh/performance pending cho tới kiểm thực tế.

Chi tiết và quy tắc AI thêm/sửa game: [hợp đồng gallery](phases/phase-03-grade1-expansion/admin-game-gallery.md#contract-triển-khai-hiện-hành--tự-chụp-tự-lưu-batch-và-thông-báo-server).

**Gallery compact cards 04/10/2026:** Reload Admin để nhận card tự cao theo nội dung và virtual row đo height thực tế. Không thay ENV/key/service/migration, không cần gán biến mới local/Vercel hoặc tạo lại thumbnail vì gameplay không đổi. Web typecheck PASS; Founder kiểm layout/scroll/resize/mobile pending.

<a id="log-0071"></a>

### 03B — Đá sỏi nhiều ô trống (05/10/2026)

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### 03B — Đá sỏi nhiều ô trống (05/10/2026)

Triển khai đồng bộ Web/Game/worker để runtime kiểm tra và preview khớp revision; không cần key mới, không cần đổi biến local/Vercel hay migration. Local Game đang có server ở http://localhost:5174; mở Admin → mẫu Tìm số còn thiếu → chọn nhiều ô → preview để kiểm drag/tap, resize, ít/nhiều đá và reduced motion.

<a id="log-0072"></a>

### Thẻ đáp án kéo thả hình vuông — Founder 05/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Thẻ đáp án kéo thả hình vuông — Founder 05/10/2026

##### Đồng bộ đá ghép Qua suối tới vườn — Founder 05/10/2026

Build/deploy Game và Web đồng bộ visual revision để gallery nhận source mới; không cần key mới, không đổi cấu hình local/Vercel.

<a id="log-0073"></a>

### Hotfix fade bản đồ — 05/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Hotfix fade bản đồ — 05/10/2026

Cập nhật Game cùng source hiện hành; local reload Game để bỏ scene đang kẹt từ code cũ. Catalog đồng bộ đợi fade xong mới rebuild trạm; resize chốt fade, deadline750ms phục hồi input nếu tween bị destroy. Không thay dữ liệu Admin/revision hay thêm ENV/key/schema; local/Vercel giữ cấu hình hiện có, không cần lấy/gán key mới. Kiểm `node scripts/check-campaign-resume.cjs` và `pnpm typecheck`; Founder manual kiểm chuyển đảo qua đường đi, quay lại và resize.

<a id="log-0074"></a>

### Asset mũi tên chuyển vật — 05/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Asset mũi tên chuyển vật — 05/10/2026

Phát hành source Game/Web cùng asset `apps/game/public/assets/shared/props/game/fruit-transfer-arrow-v1.png` và manifest; Admin preview nạp cùng renderer như client. Local reload Game/Admin; Vercel dùng quy trình build hiện có. Không lấy/gán thêm key, không ENV/dependency/schema/migration mới. Sau cập nhật, A06/S05 và mẫu chuyển vật có ảnh cũ cần Thử lại ảnh/Tạo lại toàn bộ ảnh theo contract server. Regression: check:addition-village, check:teacher-forms, check:template-gallery và typecheck. Actual Canvas/touch/ảnh mới pending Founder; không tự browser capture.

<a id="log-0075"></a>

### Popup chinh phục đảo — 05/10/2026

Nguồn: `SETUP_AND_DEPLOYMENT.md`

#### Popup chinh phục đảo — 05/10/2026

Bản sửa iPhone cùng ngày nhận boss theo placement/policy Admin, bao gồm `review_manifest`/`03GPlus`. Cần cập nhật bundle game để thiết bị nhận fix; không cần thay ENV, migration, dữ liệu/revision Admin hoặc xóa cache tiến độ. Chạy thêm `node scripts/check-profile-roster.cjs` và `node scripts/check-profile-sync.cjs` để kiểm tách hồ sơ. Kiểm manual trên một bạn chưa hoàn thành boss; một bạn khác trong cùng tài khoản đã pass không được làm mất popup của bạn này. Hồ sơ đã hoàn thành từ trước vẫn không chúc lại khi replay.

Build Game/Web cùng source, đưa ba PNG panel/forest-clap/lion-clap, shared manifest và shared/audio/sfx/island-clear-v1.wav vào deployment Game. API catalog thêm gradeLevel từ cột Admin hiện có, không migration. Không ENV/key/dependency/service mới: local và Vercel giữ cấu hình hiện hành, không cần lấy/gán thêm key. Local reload Game sau cập nhật.

Kiểm `node scripts/check-island-celebration.cjs`, `pnpm typecheck`, `pnpm check:addition-village`, `node scripts/check-campaign-resume.cjs`, `pnpm check:template-gallery`. Milestone claim ở local storage theo child/lớp/region và firstCompletion lấy từ tiến độ; không xóa lịch sử bé hoặc marker để kiểm replay. Founder dùng hồ sơ mới/chưa hoàn thành boss để manual kiểm lần đầu, rồi replay để kiểm không hiện nữa. Gallery runtime fingerprint invalidates khi source/manifest đổi; tạo lại ảnh theo contract server, chưa capture trong phiên AI. Audio bị chặn/tắt không ngăn CTA.

<a id="log-0076"></a>

### Mobile transitions và giọng Việt — báo cáo triển khai 01/10/2026

Nguồn: `docs/phases/phase-02-admin-platform/mobile-voice-implementation-report.md`

### Mobile transitions và giọng Việt — báo cáo triển khai 01/10/2026

> **Cập nhật Founder 02/10/2026:** default browser/Web Speech tùy thiết bị để ưu tiên phản hồi ngay; natural tiếng Việt + phản hồi tức thì vẫn [AUDIO-001 OPEN](phases/phase-02-admin-platform/open-issues.md#audio-001). Provider chain/số đo bên dưới là lịch sử thử nghiệm, không phải cấu hình release hiện hành hoặc bằng chứng issue đã đóng. Source default Edge OFF/browser ON; chưa kiểm config DB/deployment. UI audio hiện có tiếp tục được làm đẹp theo plan Admin.
Founder chốt làm theo plan. Code đã triển khai; nghiệm thu thiết bị, migration DB thật và host production còn mở. Không đổi trạng thái nghiệm thu các phase đã có.

#### Thay đổi và tác dụng

- Map preload/dựng riêng overview và path, chỉ hero đã chọn. Lazy loader giữ view cũ nếu chưa tải đủ, chạm lại để retry; epoch loại callback sau shutdown. Sau 1.2s chỉ prefetch tối đa hai file encoded của view kế bên, không decode và bỏ qua offline/save-data/2G. Không warm toàn bộ kho art khi vào game.
- Năm ảnh đảo xám được chuẩn bị từ canonical sprites, giữ alpha/kích thước; source/hash/transform ghi trong provenance và registry. Loại bộ lọc canvas đồng bộ và bản texture full-color không dùng lúc overview. Giữ view sau khi dựng lần đầu, pause decorative tweens của view ẩn.
- Handoff giữ ảnh canvas cũ trong khi scene kế tải/dựng, bỏ snapshot trước lần render mới, mở input sau frame ấy; giữ các overlay pause riêng. Chosen hero/view/progression không bị đổi. `?perf=1` thêm 30 transition durations, loaderMs và createMs vào diagnostics local (opt-in, gắn lifecycle sau boot).
- Texture budget 96 MiB là estimate width×height×4, không phải đo RAM thiết bị. Chỉ background chứng minh riêng scene được xét LRU; shared sprites/atlases, active/paused/sleeping consumers và destination loading luôn pin. Nếu pinned vượt budget, không xóa art đang dùng để ép xuống con số.
- Worker Python persistent: VieNeu3.8.3 v3 Turbo ONNX fp32, model/codec snapshots immutable; một model instance, warm trước ready, semaphore/concurrency/cache bounded, request dedup, deadline và circuit breaker. Dự phòng edge-tts7.2.7 dùng catalog vi-VN thật. Host/token chỉ server-side; không dùng Google TTS key.
- Game lấy public policy versioned, chuẩn bị audio từ câu hỏi instance thực; cache text/policy/voice settings phía client và provider/model/text/settings phía worker. Chuẩn hóa ký hiệu toán không đọc đáp án ẩn. Chơi lại giữ cơ chế sinh câu mới; không tạo video hay bản thu seed làm lời câu mới.
- WebAudio unlock từ gesture, dedup decode, cache bounded, bỏ kết quả phát muộn của câu cũ. Memory audio 16 câu/12 MiB, decoded8/12 MiB, IndexedDB local16/12 MiB/7 ngày có timeout khi đọc và fallback khi storage lỗi. Offline chỉ dùng audio đã cache hoặc browser đã duyệt/visual help.
- Admin `/settings/voice`: catalog preset, preview VieNeu/Edge/browser, tốc độ/cao độ Edge/browser, deadline, lưu nháp/publish/rollback và lịch sử. PostgreSQL config revisions bất biến, audit trong transaction, chống overwrite đồng thời; admin được ghi, editor xem/nghe. Revision bị retire còn được dùng 15 phút; DB/config lỗi giữ last-known-good ở game.
- CORS cho voice yêu cầu exact origin đã cấu hình, preflight cho ETag và expose provider/revision headers; public synthesis bounded600 ký tự/8192 bytes, rate90/min/IP mỗi instance và worker giới hạn queue. Regression bảo mật cũng phát hiện wildcard preview hostname trước đó; đã bỏ allow-by-prefix cho API, Founder phải cấu hình preview domain rõ ràng. Không ghi log nội dung câu học sinh/token. Không public-cache audio/API.

#### Số đo thực tế local

`voice-local-benchmark.json` (artifact được report lịch sử nhắc tới, hiện không có trong repo) đo trực tiếp worker trên máy arm64 hiện tại, chưa đi qua Next/Vercel/điện thoại. Voice Trúc Ly, fp32, policy đo total5000ms/primary2200ms:

| Case | Câu mới | Cache trong worker |
| --- | ---: | ---: |
| 1 | 1299.6ms | 0.1ms |
| 2 | 480.2ms | <0.1ms |
| 3 | 668.9ms | <0.1ms |

Load+warm 14.8s, chạy một lần khi start process. Public model artifacts local khoảng608 MiB, không vào bundle. Live HTTP worker cũng trả200 với WAV VieNeu (~597ms cho mẫu ngắn) và MP3 Edge (~3118ms cho cùng mẫu). Đây chỉ là sample, không phải p95/SLA.

Default runtime total6000ms/primary1800ms để dành khoảng4200ms cho Edge sau timeout primary; Admin điều chỉnh được theo benchmark host. Gợi ý3s chuẩn bị audio trước từ đầu câu, không chặn render/đổi màn. Chưa claim “không độ trễ” hay FPS đã đạt trên iPhone/Huawei.

#### Kiểm tra

- Typecheck game/web PASS.
- Game production build PASS, Web production build PASS trong source mirror tách biệt (không sao chép ENV, không đụng `.next` của server đang chạy). Warning bundle Phaser >500kB đã tồn tại, chưa bỏ engine/art để che warning.
- `pnpm check:phase1` PASS: sinh bài/practice256 seeds×10 templates, reward/idempotence, avatar continuity, retry, pause, offline cùng các headless contracts trước đó.
- `pnpm check:performance` PASS: scene handoff/first rendered frame, map fade/reduced-motion, caches/outbox/owner isolation, pagination và PostgreSQL insert/aggregate.
- `pnpm check:voice` PASS: cache đúng text/revision, dedup, normalization, last-good config, explicit Vietnamese browser voice; WebAudio unlock/stale response/stop/decode reuse; PostgreSQL draft/publish/rollback/concurrency/retirement/audit; additive rollout trước migration và exact-origin CORS/timeout response body; texture pressure giữ paused/destination/shared; map pack không tải view ẩn.
- `services/voice-worker/.venv/bin/python services/voice-worker/check_worker.py` PASS: primary failure→Edge, exact-text/voice cache identity, dedup/circuit breaker.
- `pnpm check:exam-security` PASS: guard/auth/exam và CORS sau khi bỏ wildcard preview.
- Worker local đang chạy tại127.0.0.1:8000; policy mặc định phục vụ synthesis khi schema voice chưa migrate, custom revisions không bị đổi sang default khi DB lỗi; catalog25 preset VieNeu, Edge vi-VN available. Next synthesis live cũng trả200/VieNeu qua API (~610ms mẫu ngắn); `/api/voice/config` trả503 khi tables voice chưa migrate để không hạ custom policy. Game5174/Web3000 hiện có giữ nguyên, không tự mở browser/test Chrome.

#### Gate còn mở

1. **DB thật:** Founder cấu hình và chạy `pnpm db:migrate` để tạo tables voice, rồi mở `/settings/voice`. Agent chưa đọc/nạp `.env*` hay migrate DB thật, theo rule13 của `router/AGENTS.md`. Schema đã kiểm tra bằng PostgreSQL PGlite cô lập.
2. **Production:** chọn host chạy lâu dài, persistent models và HTTPS; Founder gán `VOICE_WORKER_URL`/`VOICE_WORKER_TOKEN` đồng nhất cho Web/worker, exact `GAME_ORIGIN`, redeploy. Local worker không thể được Vercel gọi bằng localhost. Không commit/push/deploy trong lượt này.
3. **Founder manual QA:** iPhone12/HuaweiPad cold/warm và20 vòng overview↔path↔game, tủ đồ, câu mới, chạm nhanh, mute/pause, offline và đổi màn trong lúc TTS đang đợi. Nghe naturalness của Trúc Ly và các preset; giọng browser phụ thuộc thiết bị, không auto đánh giá natural.
4. **A3 có điều kiện:** chưa hạ resolution/logical dimensions hoặc resize art. Chỉ làm sau số đo frame p95/transition/texture trên hai máy và review độ sắc nét. Object pooling chỉ thêm nếu profiler tìm allocation hotspot. Đây là gate theo plan, không coi giả định thành kết quả.

#### File chính và hướng dẫn

Runtime: `apps/game/src/services/{voiceClient,voiceStorage,audio,sceneHandoff,performanceProbe,textureBudget,mapPrefetch}.ts`, map/lesson/count/puzzle scenes và `main.ts`; five derivatives + provenance + Phase1 registry.

Web: routes `api/voice`, `api/voice/config`, `api/admin/voice-settings`, preview; `lib/{voice-settings,voice-worker,voice-request}.ts`, schema/middleware; Admin settings page, query/nav/Tailwind/Lucide. Shared contract `packages/shared-types/src/voice.ts`.

Worker: `services/voice-worker/{server,setup_models,benchmark,check_worker}.py`, requirements pinned; requirements/model snapshots trong venv/models ignored. `scripts/check-voice.cjs`, isolated build harness và common-phrase warm script; các headless fixtures cập nhật đúng audio/lifecycle interface.

Đã đồng bộ README, SETUP_AND_DEPLOYMENT, `.env.example` (chỉ append placeholders, không đọc nội dung), MASTER_PLAN, Phase1 asset package và Phase2 plan/README. [Cách chạy local và deploy](../SETUP_AND_DEPLOYMENT.md#vietnamese-voice-worker).

<a id="log-0077"></a>

### Admin UI — triển khai và audit Phase 2

Nguồn: `docs/phases/phase-02-admin-platform/admin-ui-implementation-report.md`

> **Theme superseded 02/10/2026:** Warm palette trong báo cáo cũ đã bị Founder bác bỏ và thay bởi shadcn slate/indigo/light-dark. Xem [runtime report](CHANGELOG.md#log-0078) để dùng đúng source, skill và checks hiện hành.

> **Cập nhật sau audit UI:** Founder đã yêu cầu triển khai cả bốn nhóm runtime; source hiện đã làm tại [runtime-integration-report.md](CHANGELOG.md#log-0078). Các đoạn “chưa tích hợp” dưới đây mô tả thời điểm kết thúc lượt UI trước, không còn là hiện trạng source. Deployment/manual QA vẫn pending, AUDIO-001 vẫn OPEN.

### Admin UI — triển khai và audit Phase 2

Cập nhật 02/10/2026 theo yêu cầu Founder triển khai [plan](phases/phase-02-admin-platform/admin-ui-redesign-plan.md), rồi rà soát Phase 2. Trạng thái: code UI đã hoàn tất; Founder manual QA pending, integration còn OPEN. Phase 1 acceptance giữ nguyên.

#### Thay đổi đã làm

- Tailwind v3 scan toàn src, tokens nâu/kem/hổ phách, Preflight OFF; scoped base styles và components ở Admin, không nâng framework/dependency.
- Shell sidebar desktop/drawer mobile, breadcrumb, Google login/session states, sign-out và clear cache theo tài khoản. Health CSDL lấy API thật; dashboard ẩn số mẫu khi không xác minh được kết nối.
- Kho game dùng filter/paging từ API, trạng thái/version thật, delete dialog và pending/error. Builder lưu draft, xóa validation khi sửa form; không cho publish mới trước khi server/sandbox đủ điều kiện.
- Curriculum giữ verified/unverified; learner read-only, avatar đúng ID có asset và fallback không giả nhân vật. Bo/Miu/Dino copy nguyên canonical PNG, SHA256/source trong `apps/web/public/assets/avatars/provenance.json`, không crop mockup/generate mới.
- Tài liệu gắn nhãn fixture, gate upload thật, review không tự ghi đè draft, chốt duyệt có summary/dialog và guard câu pending/dirty; không claim OCR/confidence/purge R2 thật.
- Exam builder giữ lựa chọn qua paging, thêm sắp thứ tự pinned versions; dialog dispatch nói đúng phạm vi cloud profiles. Không thay exam gameplay/reward contracts.
- Voice restyle và hiển thị active policy thực; browser default theo Founder, giữ draft/conflict/history, không publish config DB. AUDIO-001 natural + instant vẫn OPEN.
- URL thực không prefix `/admin`; sửa links và thêm redirect cho bookmarks cũ. Trang preview đọc DTO blueprint/versions và active revision; bỏ iframe/bridge không có receiver, hiển thị sandbox chưa khả dụng.

#### Lỗi chơi thử trong ảnh Founder

`/admin/games/nf_002/preview` trước đây không phải route App Router vì `(admin)` chỉ là route group. Alias nay trả 307 về `/games/nf_002/preview`, route canonical trả 200 ở kiểm HTTP production độc lập.

Tuy nhiên source game chưa có receiver, preview session hoặc services sandbox. Trang trước đó gửi postMessage tới game thường ở cổng sai và không chứng minh isolation. Lượt UI không tạo gameplay adapter; Canvas chơi thử vẫn chưa hoạt động. [PREVIEW-001](phases/phase-02-admin-platform/open-issues.md#preview-001) ghi phạm vi cần code và điều kiện nghiệm thu, phụ thuộc [PUBLISH-001](phases/phase-02-admin-platform/open-issues.md#publish-001).

#### Kiểm chứng

- Web typecheck PASS; production build Next.js PASS, toàn bộ routes Admin có trong route manifest. CSS output có components/tokens và responsive utilities cho shell, grids/dialog.
- Build chạy source mirror tạm, symlink dependencies hiện có, có seed JSON public; bỏ env-loader chỉ trong mirror và truyền environment whitelist không credentials. Không đọc `.env*`, không kết nối DB thật hoặc ảnh hưởng `.next` đang chạy của Founder. Đây chưa phải build/deploy có cấu hình production thật.
- HTTP production mirror: old preview/dashboard 307 đúng canonical; canonical dashboard/preview/builder/upload/voice 200; session API không cấu hình trả trạng thái unauthenticated. Không chứng minh OAuth hoặc thao tác DB thật.
- `node scripts/check-exam-security.cjs` PASS trên PGlite: ownership/origin/session, completion proof/idempotency/concurrency và bảo toàn wallet/equipped, profile deletion. Bộ kiểm này không bao phủ MFA/Admin write gates hoặc sandbox/OCR/R2.
- Không có Web lint script cấu hình riêng; không tuyên bố standalone lint PASS. Không mở browser tự động, không git commit/push/deploy/migration. Không thêm/sửa ENV; `.env.example` không đọc/chỉnh theo Rule 13.

#### Audit còn lại và thứ tự đề nghị

1. AUTH-001: capability matrix và MFA/step-up cho API ghi.
2. PREVIEW-001 + PUBLISH-001: sandbox đúng revision và server gate mọi đường publish.
3. OCR-001 + PURGE-001: pipeline tệp thật/worker và xóa source có evidence, không chỉ flag DB.
4. EXAM-001: adapter gameplay + run/response proof; giữ completion fail-closed.
5. AUDIO-001: nghiên cứu natural/instant riêng; browser default giữ hiện tại.

Chi tiết source, hạn chế và tiêu chí đóng nằm trong [open-issues.md](phases/phase-02-admin-platform/open-issues.md). Đây là issue backlog, không phải xác nhận đã giải các thiếu hụt backend/game.

#### Founder manual QA

- Desktop/tablet/mobile: sidebar/drawer, bảng cuộn trong vùng, review hai cột → một cột, labels/contrast/focus và modal Escape/return focus.
- Login/session expired/denied, health degraded, 401/403, logout và đổi account không lộ cache cũ.
- Filter/cursor; draft/validate, unknown status, delete/hide prerequisite 409 và mutation thất bại không báo thành công.
- Form chưa lưu khi reload/link; browser Back/Forward chưa có blocker, UI-QA-001 ghi giới hạn cần review.
- Fixture upload/review/finalize, câu pending/dirty/finalized; exam selection/order/dispatch cloud đúng DTO.
- Voice nghe trên thiết bị mục tiêu, no voice/mute/stop và active policy; không coi preview Admin là bằng chứng quality máy bé.

Sau QA, ghi feedback vào issue/docs tương ứng; chỉ đóng integration có evidence riêng. Không nâng toàn Phase 2 thành DONE từ giao diện hoặc build PASS.

<a id="log-0078"></a>

### Phase 2 — runtime integration 02/10/2026

Nguồn: `docs/phases/phase-02-admin-platform/runtime-integration-report.md`

### Phase 2 — runtime integration 02/10/2026

Theo yêu cầu Founder triển khai AUTH-001, PREVIEW-001/PUBLISH-001, OCR-001/PURGE-001 và EXAM-001. Đây là source đã code, không chỉ backlog. Chưa chạy migration trên Neon, gọi Gemini/R2 thật, triển khai worker hoặc mở browser. Founder manual QA còn pending; Phase 1 acceptance giữ nguyên.

#### AUTH-001 (Cập nhật 02/10/2026: BÃI BỎ HOÀN TOÀN MÃ OTP/MFA NỘI BỘ)

- **Cập nhật quan trọng theo chỉ đạo trực tiếp của Founder ngày 02/10/2026:** Toàn bộ cơ chế đòi hỏi mã xác thực 2 lớp OTP/MFA nội bộ và step-up grant đã được **BÃI BỎ HOÀN TOÀN 100%**. Việc bắt mã OTP cho các tác vụ CMS nội bộ (đặc biệt là lưu bản nháp `author`) gây cản trở và lỗi chặn nghiêm trọng đối với người biên soạn nội dung.
- **Cơ chế xác thực quản trị chuẩn:** Xác thực phân quyền hoàn toàn thông qua Google OAuth kết hợp danh sách trắng email `ADMIN_EMAILS`. Phân quyền `admin` (toàn quyền) và `editor` (soạn thảo/lưu nháp) được kiểm tra trực tiếp qua hàm `hasCapability` mà không yêu cầu thêm bất kỳ mã OTP hay bảng grant trung gian nào. Các API `/api/admin/mfa` và component `MfaPanel` đã được vô hiệu hóa an toàn.

#### PREVIEW-001 / PUBLISH-001

`preview.html` là entry riêng dùng cùng Phaser/scenes/asset loader. Parent/iframe kiểm exact origin, source, session, runtimeRevision, versionId, contentHash; timeout/restart và cleanup. GAME_ORIGIN đầu tiên là origin sandbox, không hardcode cổng 5173. Chọn Bo/Miu/Dino bằng canonical hero ID. Sandbox chỉ đăng ký gameplay cần thiết và PauseControls; không nạp roster/event log, voice cloud config, SW hoặc lưu tiến độ/phần thưởng. Constructor/attempt/flush GameApi đã kiểm không chạm localStorage/IndexedDB; render/audio thực tế cần Founder QA.

`content-runtime.ts` dùng chung compiler/scorer cho validation, preview và bài thi. Hỗ trợ 10 seed đã duyệt: count, comparison, story addition, drag addition/subtraction, numberline, shape puzzle và boss steps. Sorting chưa có adapter thi/publish nên fail-closed. Payload/đáp án không hợp lệ bị chặn, không tin deterministicValidation từ client.

Preview start gắn session Admin và revision; accept chỉ khi full answers đúng theo scorer và session còn hạn. Publish yêu cầu cùng version/hash/runtime đã accepted và curriculum region/skill/topic đã verified. Áp dụng ở visibility, OCR approval/finalize, tạo đề (vốn publish ngay) và dispatch. Create game chỉ tạo draft, không nhận publishImmediately để bypass. Sửa câu OCR tạo version mới; đổi mechanic tạo blueprint mới để không làm thay semantics lịch sử. Bản chưa đúng SGK không được xuất bản chỉ vì OCR/compiler PASS.

#### OCR-001 / PURGE-001

Upload thật PDF/DOCX/PNG/JPEG ≤10 MiB: SHA256 client → intent lưu job/inventory → private R2 PUT URL 5 phút → confirm owner/magic/size/checksum → DB outbox. Fixture là action riêng, synthetic rõ ràng, không giả nguồn/confidence.

Worker Node dùng Postgres lease 5 phút/SKIP LOCKED, retry tối đa 3 lần, backoff 30s theo attempt, reclaim lease hết hạn. Gemini inline document có schema math-ocr-v1; trả raw text/page/normalized bbox, không tự certify SGK. DOCX qua LibreOffice thành PDF để giữ layout/hình; chạy trên host worker riêng có giới hạn quyền/tài nguyên. Lỗi provider/schema có code thật, không chuyển sang fixture. Review mở source qua authenticated no-store API; ảnh có bbox, PDF đúng page; sửa JSON/skill/topic → lưu draft → preview → approve → finalize.

Finalization enqueue purge, chỉ báo pending. DELETE + HEAD 404 xác minh từng object source/rendered; inventory lưu timestamps/evidence và audit. Đợi presigned PUT hết hạn trước delete để không có upload muộn sau ACK. Rendered key được reserve vào inventory trước PUT. Lỗi xóa không chuyển purged; retry idempotent. TTL 24h cho source abandoned; temp DOCX/PDF dọn finally và sweep 24h. Legacy flag purged không có inventory/evidence được UI ghi chưa xác minh; không tự tuyên bố đã purge.

Không tạo object crop riêng. Provider dùng inline API, không tạo Gemini Files resource do ứng dụng quản lý; purge không tuyên bố xóa retention nội bộ của provider. R2 lifecycle cần làm lớp bảo vệ bổ sung cho prefix phase2; failed queue vẫn cần operator retry và giám sát. Một worker liên tục phải được triển khai riêng, không dựa vào Next.js request/Vercel function để chạy nền.

#### EXAM-001

`/api/learning/inbox/[assignmentId]/runs`: read/start/answer kiểm parent-child ownership, assignment withdrawal và pinned items. Một first run/assignment; run key idempotent, response một lần/item, server recompute correct/score; đủ mọi required response mới completed. Completion vẫn 409 khi thiếu proof.

Gameplay adapter nạp đúng blueprint version, dùng chosenAvatarId thật, tách campaign attempt/reward. First không ghi điểm giả từ client. Retry chỉ chọn item sai và carry-forward subquestion đúng (puzzle/boss); server cấm sửa carried answers. Practice không phát thưởng. Điểm first giữ nguyên; policy all_correct hiện hành có thể phát thưởng một lần sau sửa hết câu sai; ledger giữ ví/equippedItems và chống replay/concurrency. Mất mạng lúc submit giữ câu trả lời trong scene, có retry lớn; đổi bé trước ACK bị chặn. Thoát scene khi chưa ACK không tạo proof. Path hiển thị từng nhóm tối đa 8 nodes để đề dài không chồng hitbox.

Dispatch snapshot cloud children, không gồm guest-local, selected recipients phải tồn tại. Key giữ qua retry dialog; replay cùng request trả cùng dispatch/count, key đổi recipients bị 409. Không có hard exam timeout hoặc timer dùng để chấm điểm.

#### Kiểm chứng và vận hành

`pnpm check:phase2` chạy route/helper SQL thật trên PGlite, mạng/storage/provider mock, không đọc ENV hoặc kết nối Neon. Bao phủ TOTP/encryption/recovery/replay/session/role, 10 seed/scorer, publish revision mismatch, upload-confirm-worker-review-finalize-purge chain, purge failure/unexpired URL/legacy, dispatch key/origin/role, run/response/retry/carry-forward/reward, memory-only GameApi và migration replay. Mock provider không chứng minh độ chính xác OCR hoặc R2 CORS/IAM thực tế.

Xem README/SETUP để chạy migration và worker với cấu hình Founder tự nhập. Source không đủ bằng chứng đóng nghiệm thu production: cần OAuth MFA thực, sandbox đúng assets trên game origin thật, PDF/DOCX/ảnh khác fixture qua worker và kiểm private R2 source biến mất, thi first/retry/practice/offline/đổi bé. Không tự mở browser theo Rule 8. AUDIO-001 giữ OPEN: browser mặc định, chưa giải natural tiếng Việt + phản hồi tức thì.

##### Kết quả checks 02/10/2026

- Web/Game typecheck PASS; Next production build PASS; Vite production build PASS, có preview.html (cảnh báo kích thước Phaser chunk hiện hữu).
- check:phase2 PASS: toàn bộ chuỗi upload/worker/review/preview/approve/finalize/purge; dispatch replay/conflict; retry carry-forward và preservation first score; GameApi preview không đọc/ghi storage; migration replay.
- check:exam-security và check:phase1 PASS. Tests dùng PostgreSQL in-memory, mocked provider/storage; không chứng minh external OCR accuracy/R2 IAM/CORS/LibreOffice hoặc browser UI.
- Chỉ working tree, không commit/push/deploy. HomeLandingScene có thay đổi đồng thời ngoài task này, được giữ nguyên, không ghi nhận là phần thực hiện của task.

##### Sửa lỗi Chơi thử trả 503 — 02/10/2026

##### Preview lifecycle và Admin colors — 02/10/2026

##### Form tạo game dễ hiểu — 02/10/2026

- Picker tìm theo tên/nhóm, cuộn tối đa 320px: 9 mẫu biên soạn (đếm, tìm số, so sánh nhóm, chọn dấu, cộng, trừ, kể chuyện, ghép hình, thử thách ba bước). Đây là các biến thể của 6 mechanic runtime, không phải 9 engine mới. Sắp xếp 03D vẫn practice-only, hiện rõ chưa hỗ trợ Admin; Phase 3 không tự mở.
- Form hiển thị tham số đúng mẫu; compiler server tính đáp án. “Kiểm tra luật và đáp án” kiểm phạm vi, phép tính, lựa chọn và đáp án; không kiểm SGK, không thay chơi thử. Có tooltip và giải thích ba mức tư duy bằng ví dụ; mức này không phải điểm/xếp hạng bé.
- Không bắt nhập mã skill/số chủ đề. Chọn mục tiêu bằng tên từ curriculum lớp 1 của vùng; server lấy mã/chủ đề canonical. Không chọn vẫn lưu nháp/chơi thử được (`unmapped`, topic 0), không gán mặc định giả “đã đối chiếu SGK”. Publish giữ gate mục tiêu verified và preview đúng revision.
- Sau lưu chuyển thẳng sang chơi thử. Tại preview có thể bổ sung/đổi mục tiêu bằng tên: PATCH tạo revision mới, đưa về draft, giữ nguyên revision/proof/exam snapshot cũ; phải chơi thử và xác nhận revision mới. Xung đột active version trả 409, node sai vùng trả 400; ghi API vẫn author + MFA.
- Không thêm ENV hay migration. Giọng đọc browser mặc định, AUDIO-001 natural tiếng Việt + phản hồi tức thì vẫn OPEN. Không tự mở browser; Founder manual kiểm bố cục/chạm/Canvas.

Kiểm chứng lượt này: Web typecheck PASS; Next production build trong mirror không ENV PASS; `check:phase2` PASS (9 mẫu compile/score, phép trừ sai và sorting bị chặn, draft không mapping start 200, publish chặn, canonical mapping lấy từ server, clone revision giữ bản cũ và stale edit 409); `check:admin-style` PASS gồm giới hạn picker 320px. Không xác nhận browser render bằng headless test.

Files của thay đổi builder: `apps/web/src/app/(admin)/games/new/page.tsx`, `apps/web/src/app/(admin)/games/[id]/preview/page.tsx`, `apps/web/src/lib/game-builder.ts`, `apps/web/src/lib/content.ts`, `apps/web/src/app/api/admin/games/route.ts`, `apps/web/src/app/api/admin/games/[id]/route.ts`, `apps/web/src/app/api/admin/games/validate/route.ts`, `apps/web/src/app/globals.css`, `scripts/check-phase2-integration.cjs`, `scripts/check-admin-style.cjs`; đồng bộ README, SETUP, `.env.example` (comment write-only), phase README/03-admin-cms và report này. Chỉ sửa working tree, không commit/push.

##### Theme shadcn và form validation — 02/10/2026

Kết quả cuối: Web typecheck PASS; Next production build của source cuối trong mirror không ENV PASS; check:phase2 PASS gồm schemas và toàn bộ regression trước; check:admin-style PASS gồm Preflight border-style solid, tokens light/dark, dialog margin:auto, 8 severity variants và bounded picker; quick_validate project adapter PASS. Skill upstream entrypoint đã cmp với commit d75a96ab (match). Chưa mở browser/Chrome hoặc chạy services thật.

**Cập nhật picker 03/10/2026:** đoạn mô tả “9 mẫu” ở lịch sử báo cáo phản ánh đúng registry tại thời điểm trước khi bổ sung mechanic. Registry hiện có 17 template/13 mechanic runtime; nhãn giao diện đọc động hai số này thay vì dùng hằng số.

<a id="log-0079"></a>

### Performance implementation — 01/10/2026

Nguồn: `docs/phases/phase-02-admin-platform/performance-implementation-report.md`

### Performance implementation — 01/10/2026

Status: core implemented, headless regression PASS, awaiting Founder manual QA. Founder approved implementation after reviewing the source-based plan. Source baseline: `977a0a3`; Phase1 acceptance remains `266df0a`/Founder DONE. No commit/push/deploy/production DB migration performed by this task.

#### Kết quả có evidence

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

#### Thay đổi và ràng buộc bảo toàn chức năng

**Ảnh/build/offline:** build-only derivatives chọn WebP lossless khi nhỏ hơn, otherwise PNG; content hash URL cho ảnh/font/CSS. Phaser4.2.1 CANVAS giữ nguyên. SW cache riêng app shell và persistent blobs; precache boot/landing/font/current JS để giữ offline entry. Shell giữ revision map, migrate art đã từng cache khi format/hash đổi. Fetch thất bại lúc migration làm install thất bại, worker/cache cũ còn nguyên. Activation tiêu chuẩn, không skipWaiting; prune obsolete blobs khi worker cũ hết client. Runtime cache-write quota error không làm mất network response. Private API/POST không đi qua SW cache. Hàm warm forest vẫn chưa bật tự động; không tải toàn kho112MiB khi vào map.

**Admin:** QueryClient chỉ trong Admin layout, scope keys theo user+URL/filter/cursor; session xác thực thật, không fallback giả Admin. 401/403 purge private cache; late old-user errors không hủy session của user mới. GET có AbortSignal, credentials include và no-store. Server-confirmed writes invalidation games/exams/curriculum/documents/dashboard đúng group; finalize refresh game/curriculum. Editor OCR initialize một lần/job, background refresh không đè unsaved form; late mutation response của job khác không ghi vào form hiện tại. Error UI có retry. Existing submit/upload/preview iframe event bridge còn nguyên.

**Pagination/SQL:** Admin UI page25/cap100; cursor giữ microsecond precision và ID tiebreaker. Games summary opt-in bỏ gameplay/validation nặng, full/detail behavior vẫn có; versionId/name camelCase được normalize cho form tạo đề. Families page theo parent trước lấy children, không tách bé cùng nhà; search server across dataset có debounce250ms. Wallet đọc nickname/totalAcorns/totalStars với legacy fallback, giữ canonical zero. Exams preaggregate items/dispatches/assignments trước JOIN, fixture3items/2students/1completed trả đúng1completed. Auth/origin checks và route mutation semantics giữ nguyên. SQL parameterized; chưa thêm speculative indexes.

**Game state:** Inbox bounded memory cache8entries/TTL30s theo parent+child+generation, dedup in-flight, stale snapshot+notify refresh. Switch child/owner, delete/create/adopt/guest reset cache; late response không repopulate scope mới. HTTP error không cache thành empty success; expiry clear snapshot và notify active scene. Completion chỉ invalidate sau server success. Roster pending-aware merge/history/reward/cosmetics logic giữ nguyên. IDB import batch250, server attempts batch400 giữ transaction/owner lock/conflict idempotency, reward mutations không cache/debounce.

**Tủ đồ:** Chỉ rotation giữ actor container và toàn UI tĩnh; dựng lại pedestal/hero/equipped gear với đúng function cosmeticPlacement/layer/order/450px height. Selected/ON-OFF/purchase/undo/resize vẫn dùng redraw cũ để giữ hành vi đã nghiệm thu. Fit files, giá, slot exclusivity, Miu headgear variant, hitboxes và close safeX/safeY không đổi. Không evict textures hoặc pooling đại trà.

**Icons/metadata:** Build tạo ICO16/32/48, favicon32, apple180 và PWA192/512 từ canonical Nene. Maskable content nằm trong safe circle80% diameter; manifest sizes/type khớp actual PNG, không khai PNG type cho WebP. Theme/OGtitle/description/locale đồng bộ identity; Admin/backend noindex/nofollow. Chưa khai canonical/domain/OGimage giả; icon clarity/social thumbnail còn Founder visual review.

#### Kiểm tra đã chạy

- `pnpm typecheck`: PASS Game và Web.
- `pnpm build:game`: PASS; visible-pixel/alpha/dimension verification147images, generated SW syntax validation. Vendor warning>500kB vẫn tồn tại; không che warning.
- `pnpm build:web`: PASS production compile, type validation và page generation.
- `pnpm check:phase1`: PASS20checks, bao gồm seed/10templates, answer proofs, retry, ledger, imports, profile races, cosmetics ON/OFF/lost-response,48closetfits, pause/settings/session recovery/offline. Harness import.meta.env mapping được sửa để suite chạy source hiện tại; không thay runtime để né test.
- `pnpm check:performance`: PASS cache TTL/SWR/dedup/invalidation/owner race và real GameApi expiry, actual TanStack Query transport, real SQL routes trên PGlite,123games/31jobs/32exams/12families×3children, microsecond ties, canonical zero, payload omission,400attempts/retry duplicates, IDB transactions/abort fallback. Không kết nối Neon.
- `node scripts/check-offline-cache.cjs`: PASS private API exclusion, boot/font/offline fallback, unchanged-engine reuse, legacy+changed-hash coverage migration, failed-install preserves old coverage, warm retry and obsolete blob cleanup.
- Generated icon ICO header/PNG dimensions/manifest and game asset report được kiểm tra từ production artifacts.
- `git diff --check`: PASS. No PNG canonical/closetFit/catalog/reward price modifications.

Build/test bằng shell/headless, không mở Chrome hoặc browser automation. Các checks chứng minh contract trong fixture, không bảo đảm tuyệt đối mọi tình huống thiết bị/production.

#### Founder manual QA trước release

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

#### Gói giữ ở gate profiling/contract, chưa triển khai

- WorldMap view-pack lazy loading: hiện tạo cả overview và path, cần chuyển lifecycle/view consumers và manual scroll/return QA; boot+landing8MiB vẫn chưa đạt<4MB target.
- WOFF2/subsetting/font weight changes: cần đủ tiếng Việt/dấu tổ hợp/font metrics; current hashed TTF vẫn giữ và offline như cũ.
- Resize/trim sprites, lossy backgrounds, texture eviction/atlas/effect pooling, retained UI toàn journal/inbox: cần device/frame/working-set evidence; không tự đổi approved rigs/rendering.
- Delta history/roster remote-read dedup: cần contract/durable merge review và production datasets; existing roster merge/sync policy giữ nguyên.
- SQL indexes: chờ EXPLAIN representative dataset có authorization, không chạy production DB từ task này.
- Social OG composition/absolute URL/canonical: chờ domain/art review riêng; không chặn cache/SQL performance implementation.

Đây là các gate có điều kiện trong plan, không đánh DONE hoặc cam kết giảm RAM/FPS/latency từ file-size numbers. Antigravity tiếp tục từ evidence hiện có, không viết lại gói đã PASS và không tự release trước Founder manual nghiệm thu.

#### Configured runtime recheck — 01/10/2026

Founder xác nhận đã cấu hình môi trường và yêu cầu chỉ run/check, không đọc ENV hoặc leak thông tin. Task không mở/in/dump `.env*`, không lấy cookies/token/connection string; ứng dụng/framework dùng cấu hình qua startup bình thường. Log riêng nằm trong thư mục cục bộ permission700, không đính kèm log thô. Không sửa application source, migrate/seed hoặc ghi dữ liệu kiểm thử vào DB thật.

- Game production build, performance tests,20Phase1checks và final monorepo typecheck: PASS.
- Web build đầu bị conflict/stale `.next` khi server Founder cổng3000 đang chạy. Chỉ xóa generated type artifact cho route `(admin)/page.tsx` đã không còn tồn tại; không sửa tsconfig/source. Production build đã PASS với output riêng trong ignored `apps/web/node_modules/.cache/next-config-verification`, temporary TypeScript config;24/24static generation. Lượt build đầu gây xung đột generated chunks với server dev đang chạy; đã khởi động lại server dev trên đúng cổng3000 bằng script hiện có để phục hồi, không đổi source/cấu hình/cookies. Temporary verification server cổng3107 được dừng sau check. Một lần thử runtime harness isolated không resolve được generated chunks; không lấy harness này làm evidence runtime PASS. Live runtime evidence dưới đây đến từ app đang chạy cổng3000.
- GET health200: `oauthConfigured=true`, `databaseConfigured=true`, `databaseConnected=true`. DB SELECT1 thành công. Đây là config+connectivity check, chưa phải OAuth login/callback/MFA acceptance.
- GET catalog200: `source=database`, đủ10Forestlevels; không đi qua seed fallback.
- Anonymous auth session trống; Admin session `authenticated=false`, Admin games và child-profiles401. Admin invalid-origin403 được xác nhận trong smoke checks.
- Game cổng5174 trả HTTP200. Không mở browser tự động.

**Finding cần sửa trước release:** `/api/learning/inbox` lấy `parentId=await parentFor(request)` nhưng không reject anonymous và không kiểm tra child thuộc parent; query assignments chỉ lọc `a.child_id=$1`. Anonymous request với synthetic nonexistent child vẫn200/fallback sample. Không truy vấn ID/hồ sơ thật để chứng minh leak. Cần auth/origin/ownership guard trước mọi fallback và trước query assignments, cùng tests unauth/foreign owner; fallback sample khi query lỗi cũng đang che DB lỗi. User yêu cầu chỉ run/check nên source route chưa sửa. Build/headless PASS không chứng minh gate ownership này PASS; không đánh Phase2 production-ready từ cấu hình đầy đủ.

#### Security/deployment fixes — 01/10/2026

Finding inbox ở lượt only-run/check phía trên **đã sửa** theo yêu cầu Founder. Inbox/complete kiểm tra origin, session, owned child/assignment; không trả đề mẫu/success giả khi DB lỗi. Completion kiểm tra pinned first-run coverage, bảo toàn first score, chỉ dùng retry hợp lệ cho all_correct, loại practice; khóa profile/assignment và unique ledger chống cấp lại thưởng. Amount 0 giữ nguyên, config âm/sai bị từ chối; totalStars/totalAcorns và inventory/equippedItems được giữ. Delete profile dọn response/run/reward/assignment trước FK profile; giữ family khác/tombstone.

Game chỉ reconcile server wallet khi owner/child/generation và local edit/pending intents cho phép. Mọi API request dùng configured base hoặc same-origin proxy; exact-origin CORS chặn cả domain Vercel giả tên math, auth whitelist đồng nhất, production cookie HTTPS. Health kiểm tra DB thật theo request; API dynamic/private/no-store.

Verification: typecheck, production Game/Web builds, check:performance, check:exam-security (actual schema trên PGlite) và Phase 1 regression. Fixture có anonymous/foreign child/sibling/forged completion, idempotency, zero rewards, wrong-only retry/practice, immutable first run, invalid config rollback và FK deletion. Không đọc ENV, không ghi DB thật, không browser automation/push/deploy.

**Giới hạn thực tế:** Phase 2.4 chưa nối pinned payload vào gameplay và chưa có route ghi exam run/response. Scene chưa opt-in bị chặn; không có assignment không tạo đề mẫu; completion thiếu persisted proof trả 409. Những phần này là feature còn thiếu, không được gọi full Phase 2 DONE chỉ vì build pass. OAuth/cookie trên domain production, OCR/R2 và UI cần Founder manual QA.

**Final runtime verification:** chạy Next production build thật trên cổng 3107: middleware đã đăng ký từ `src/middleware.ts`; health 200, catalog database 10 levels, anonymous inbox/complete/Admin 401, foreign Vercel preflight 403, same-origin credentialed preflight 204 và private no-store PASS. Đã dừng server kiểm chứng và khôi phục Next dev cổng 3000. Không dùng custom runtime harness hoặc browser.

#### Regression fix chuyển scene/view — 01/10/2026

Founder báo production hiện toàn nền trống khi chuyển view. Source xác nhận hai cơ chế: `ScenePlugin.start/restart` queue stop scene cũ trước preload scene mới, trong khi nhiều preload không có display objects; map overview/path còn fade outgoing tới alpha 0 trước khi hiện incoming. Canvas clear `#2b1810` khớp ảnh phản hồi. Đây là source diagnosis; không có network trace hoặc browser profiling chứng minh độ trễ do encoder/WebP/CDN.

`services/sceneHandoff.ts` được cài per-game ở postBoot: copy Canvas một lần mỗi start/restart, vẽ lại snapshot sau render trong thời gian chờ, release ở CREATE (gồm UI retry khi asset lỗi), chuyển readiness khi create redirect, giữ nguyên launch/pause overlays, restore trạng thái pointer/keyboard và giải phóng backing buffer. Tối đa một buffer kích thước canvas, khoảng 7,9–10,5 MiB tại 1920–2560×1080; không copy/readback pixels mỗi gameplay frame. Map reveal incoming ở depth cao hơn trong khi outgoing giữ alpha 1; hide outgoing sau tween, reduced-motion đổi ngay. Không tải toàn kho, không đổi canonical art/hero/cache/ENV.

Regression fixture được nối vào `pnpm check:performance`: cold delay, warm same-tick readiness, resize, failed-asset retry, redirect, input restore, overlays/destroy cleanup, map reveal/reduced-motion. Founder manual QA production còn pending; chưa commit/push/deploy.

Verification trong lượt fix: Game typecheck PASS; `pnpm check:performance` PASS (gồm handoff/map regression); `pnpm check:phase1` PASS; `pnpm build:game` PASS; `git diff --check` PASS. Vite vẫn có warning vendor chunk >500 kB. Không có browser visual evidence hoặc đo giảm network latency. Các file ngoài scope đang được sửa đồng thời (auth/landing/avatar/loading/assets/package/rules) được giữ nguyên; không tính là deliverable của fix này.

#### Scene handoff: static Canvas overlay snapshot — 03/10/2026

Founder xác nhận nền xám vẫn xuất hiện sau bản giữ pixel buffer. Đọc luồng renderer cho thấy `clearBeforeRender` chỉ kiểm soát clear toàn Canvas; mỗi camera của scene cũng có thể tô riêng `camera.backgroundColor`. Ngoài ra, khôi phục snapshot vào `prerender` sau resize có thể vẽ khung cũ chồng lên scene đích. Vì vậy, chỉ tắt clear hoặc restore pixel không phải là cơ chế handoff vững chắc.

Handoff hiện copy Canvas đúng một lần vào Canvas snapshot gắn cố định trên vùng hiển thị game (`position: fixed`, `pointer-events: none`) trong lúc scene đích preload. Phaser được để render bình thường phía dưới; overlay DOM giữ cảnh cũ độc lập với camera/background clear. Sau `create`, listener chờ `postrender` đầu tiên rồi gỡ overlay, giải phóng buffer và mở lại pointer/keyboard theo trạng thái ban đầu. Resize, orientation và fullscreen chỉ cập nhật bounding box của overlay; không vẽ snapshot lại. Redirect ở `create` chuyển cùng overlay sang scene đích cuối. Không thêm assets, dependency, ENV hoặc migration.

Regression harness được cập nhật theo cơ chế overlay nhưng không chạy trong lượt này; `pnpm typecheck` và `git diff --check` là các kiểm tra thực hiện. Không mở browser, không đo FPS/network thiết bị và chưa xác nhận bằng manual preview rằng nền xám đã hết; Founder cần kiểm tra đổi view map, map path → gameplay, gameplay → result/replay, resize/fullscreen.

#### Unique answer choices across mini-games — 03/10/2026

Ảnh 03S cho thấy generator practice độc lập chọn addend từng hàng, nên nhiều tổng có thể trùng (ví dụ ba thẻ cùng `6`). `randomPictureSums` nay lấy tổng từ tập khả thi không lặp, compiler từ chối tổng trùng và miền chơi lại không đủ số tổng khác nhau. `match_groups` (03R) yêu cầu số lượng mỗi nhóm khác nhau và randomizer chọn không hoàn lại; `select_extreme` (03N) yêu cầu giá trị mọi lựa chọn khác nhau, kể cả distractor, và randomizer lấy mẫu duy nhất. Payload cũ có policy `reuse_value` hoặc tie `any` nhưng các đáp án thực tế đã phân biệt được chuẩn hóa về policy duy nhất; giá trị trùng bị từ chối. Admin UI và OCR instructions không còn cung cấp lựa chọn cho phép đáp án trùng. Runtime revision: `phase2-pinned-v15-unique-answer-options`.

Compiler áp dụng cùng validators cho authored, practice, Admin preview, OCR review và server scoring. Các mechanic khác đã tạo options không lặp trong từng câu (số thẳng, chuỗi, dấu so sánh, hình khớp, count distractors). Chạy Game/Web typecheck; không chạy test suite theo chỉ dẫn hiện hành. Cần cập nhật/kiểm tra dữ liệu catalog đã publish qua Admin/seed rollout như quy trình hiện có; không tự chạy migration, seed DB hoặc deploy.

<a id="log-0080"></a>

### Đăng xuất và đổi Google trong game — 05/10/2026

Nguồn: `docs/reports/family-account-switch-2026-10-05.md`

### Đăng xuất và đổi Google trong game — 05/10/2026

#### Cách sử dụng

Từ bản đồ, mở nút bánh răng **Cài đặt**. Khi đang dùng tài khoản gia đình, chọn **ĐĂNG XUẤT**. Game đóng phiên hiện tại qua Better Auth rồi quay về màn đăng nhập. Chọn **Tiếp tục với Google** để mở bộ chọn tài khoản; có thể chọn Google khác hoặc dùng thao tác thêm tài khoản của Google.

Đây là đổi tài khoản gia đình đang sử dụng trên thiết bị. Các hồ sơ bé của từng gia đình vẫn riêng biệt, không gộp hai Google vào cùng gia đình. Không xóa account Google, hồ sơ bé hoặc tiến độ. Không đăng xuất khỏi Google trên toàn bộ trình duyệt hay các thiết bị khác.

**Quản lý bạn chơi** vẫn mở các hồ sơ bé thuộc gia đình hiện tại. Khách chưa đăng nhập vẫn có **CHA MẸ ĐĂNG NHẬP**. Việc đổi Google không thêm hồ sơ bé tự động; account mới dùng luồng chọn/tạo nhân vật hiện có.

#### Những gì đã sửa

- `FamilySettingsScene`: nút gỗ đăng xuất, khóa thao tác lặp/rời màn trong lúc chờ; quay về 00B sau server confirm, xóa session/profile của tài khoản cũ khỏi scene registry. Vẫn có đường đăng xuất nếu kiểm tra session lỗi hoặc hết hạn nhưng máy đang giữ hồ sơ cloud. Giữ nút đóng chuẩn góc trên trái.
- `auth.ts`: POST `/api/auth/sign-out` với cookie và yêu cầu `success:true`; Google sign-in gửi `additionalParams.prompt=select_account`. Request auth có deadline 12 giây, giữ abort khi shutdown và phân biệt 403/503/timeout. Không thay callback, origin allowlist hay secret.
- `api.ts`: chuyển về guest scope và lưu trạng thái active guest, giữ nguyên toàn bộ roster các gia đình, attempts/history/completion/cosmetic pending. Generation hiện có chặn response cloud cũ áp vào account mới; dữ liệu chưa sync tiếp tục thuộc bé cũ.
- Cài đặt reuse `parchment_modal`, `cta_play_plate`, hero và controls canonical. Không tạo asset mới, không sửa gameplay/default/blueprint/revision Admin. Nút trợ giúp mobile chuyển xuống footer để hit area không đè nút tài khoản; message wrap trong cột phải, giữ cỡ chữ.

Nếu logout bị từ chối, lỗi mạng, timeout hay response không xác nhận success, giữ account local và báo chưa đăng xuất. Không xóa queue để làm thông báo giả thành công. Khi mạng hoạt động lại, đăng nhập gia đình cũ để gửi tiếp bài chưa đồng bộ. Tiến độ chưa sync chưa được khẳng định đã lên cloud.

#### Kiểm tra

- `pnpm check:family-account`: PASS logout confirm/error/200-false, duplicate click, chặn Back trong lúc chờ, scope guest/A/B, giữ hồ sơ và queue, Google account chooser, callback stale, auth deadline/cancel.
- `node scripts/check-family-settings.cjs`: PASS quyền parent, fast-track thất bại không mở khóa, save một lần và cleanup.
- `node scripts/check-profile-roster.cjs`, `check-profile-sync.cjs`, `check-profile-import.cjs`: PASS scope/profiles, chống response cũ, import ownership và queue.
- Game typecheck và `pnpm check:template-gallery`: PASS. Không dùng test mock để tuyên bố logout Google/session thật đã PASS.

Gallery visual fingerprint tự thay đổi vì hash source client; dù không đổi gameplay/art/default, giữ cơ chế invalidation toàn ứng dụng hiện có. Không tạo/publish revision nội dung Admin mới. Ảnh thư viện thật/batch sau fingerprint mới và Founder manual QA pending; không tự capture.

#### Founder manual QA còn lại

1. Google A → Cài đặt → Đăng xuất → về 00B, Google CTA hoạt động; reload không tự nhận lại A.
2. Google B hoặc account mới → chỉ thấy hồ sơ B/luồng tạo bé; thêm account ở bộ chọn Google hoạt động.
3. Quay lại A → giữ sao/sồi/hồ sơ; bài chưa sync vẫn thuộc bé A.
4. Mất mạng khi logout → báo lỗi trong thời hạn hữu hạn, có thể thử lại; không báo logout thành công.
5. Desktop/mobile, resize, reduced motion: chữ trong vùng giấy, nút không đè nhau, dễ đọc và chạm; Google consent/cookie thật do Founder kiểm.

Chưa browser test, chưa đọc ENV, chưa commit/push/deploy. Không coi thay đổi này đã sửa lỗi popup Google trên mobile đã báo trước đó; cần URL/browser và thời điểm popup để chốt nguyên nhân riêng.

Tài liệu tham chiếu: [Better Auth session management](https://better-auth.com/docs/concepts/session-management), [Google provider/account selection](https://better-auth.com/docs/authentication/google). Schema `/sign-out` và `additionalParams` được đối chiếu với Better Auth cài trong repo.

#### File đã sửa trong lượt tài khoản

Runtime: `apps/game/src/scenes/FamilySettingsScene.ts`, `apps/game/src/services/auth.ts`, `apps/game/src/services/api.ts`. Regression/script: `scripts/check-family-account.cjs`, `package.json`. Docs: báo cáo này, `README.md`, `SETUP_AND_DEPLOYMENT.md`, `.env.example` (chỉ append comment), Phase1 README/screen-inventory/sidecar08 và `FULL_SCREEN_FLOW.md`. Những thay đổi performance trước đó được giữ nguyên.

<a id="log-0081"></a>

### Điều tra Google login trên mobile — 05/10/2026

Nguồn: `docs/reports/google-login-mobile-investigation-2026-10-05.md`

### Điều tra Google login trên mobile — 05/10/2026

#### Evidence mới từ Founder: Google Error 400 (05/10/2026)

Ảnh mới hiển thị rõ `redirect_uri_mismatch`. Google đã nhận request OAuth nhưng từ chối callback vì không khớp Authorized redirect URIs của OAuth client đang dùng. Đây là lỗi cấu hình/request trước bước ứng dụng nhận callback và tạo account/profile; chưa phải bằng chứng tài khoản mới bị cấm. Account cũ có session còn hạn có thể vào game mà không trải qua consent mới, nên việc account cũ chơi được không chứng minh callback đã cấu hình đúng.

Chưa có giá trị `redirect_uri` từ Error details hoặc URL game mà Founder đang mở. Vì vậy chưa chốt URI nào thiếu, OAuth client nào đang dùng hay server/client phát URI sai. Probe production trước đó chỉ xác nhận server phát `https://math-lands.vercel.app/api/auth/callback/google`; không kiểm được allowlist trong Google Console hoặc URL request của Founder. Không copy email trong ảnh vào evidence.

Cách xử lý: lấy riêng `redirect_uri` ở Error details → xác nhận đúng origin/API proxy đang dùng → Google Cloud Console / Google Auth Platform / Clients (hoặc APIs & Services / Credentials), chọn đúng OAuth Web application của deployment → Authorized redirect URIs phải chứa URI callback hợp lệ giống tuyệt đối, bao gồm scheme, host, port và path. Không chỉ thêm vào Authorized JavaScript origins; không dùng trang landing `/?auth=callback` thay callback backend. Không xóa URI cũ đang dùng, không đổi/tạo secret chỉ để chữa lỗi này. Nếu URI là IP LAN/preview hoặc sai origin thì sửa flow public origin/địa chỉ truy cập trước, không đăng ký URI lỗi tùy tiện. Source còn đoạn client tự sửa redirect_uri khi origin khác; cần đối chiếu URI thực tế trước khi thay đổi.

Nguồn: [Google OAuth redirect URI matching](https://developers.google.com/identity/protocols/oauth2/web-server). Founder cần gửi riêng URI (không full OAuth URL/code/state/key). Chưa sửa OAuth runtime/Google Console và chưa tuyên bố fix login thật.

#### Kết luận hiện tại

Founder xác nhận desktop đăng nhập được; ảnh đính kèm là desktop, không phải ảnh lỗi. Mobile bấm Google hiện popup không kết nối được. Chưa xác nhận popup xuất hiện trước hay sau khi chọn tài khoản, URL mobile và browser.

Chưa có bằng chứng rằng toàn bộ tài khoản mới bị chặn. Source không cấu hình `disableSignUp`, danh sách tài khoản phụ huynh được phép hay giới hạn Google Workspace. Danh sách Admin chỉ cấp quyền quản trị, không phải danh sách người được đăng nhập gia đình. Tài khoản mới chưa có hồ sơ bé được đưa vào màn chọn/tạo nhân vật; API danh sách hồ sơ có thể trả danh sách rỗng. Chưa thực hiện consent và tạo tài khoản Google mới thật, nên không khẳng định luồng này đã PASS production.

#### Đã kiểm tra

HTTP tới `https://math-lands.vercel.app`:

| Phép kiểm | Kết quả |
|---|---|
| Anonymous `/api/auth/get-session` | 200, `null`, đúng khi chưa đăng nhập |
| `/api/health` | 200 |
| POST mở Google với User-Agent desktop Chrome | 200, URL Google, có phát cookie state |
| POST mở Google với User-Agent iPhone Safari | 200, URL Google, có phát cookie state |
| Callback do server phát cho cả hai | `https://math-lands.vercel.app/api/auth/callback/google` |
| API base trong bundle production | Rỗng, gọi `/api` cùng domain game qua rewrite |

User-Agent iPhone trong HTTP **không mô phỏng chính sách cookie của Safari**. Các phép kiểm chỉ xác nhận server mở OAuth hoạt động tại thời điểm kiểm, không chứng minh login/callback/cookie hay signup thật trên điện thoại. Không lưu cookie/state/client ID/token, không đọc ENV, không mở browser. Hai POST chỉ khởi tạo phiên OAuth tạm, không đi tiếp tới Google hay tạo tài khoản.

Evidence: [JSON đã loại dữ liệu nhạy cảm](reports/google-login-mobile-investigation-2026-10-05.json).

#### Vì sao cùng một popup chưa chỉ ra nguyên nhân

`apps/game/src/services/auth.ts` gom nhiều HTTP lỗi vào câu “Chưa kết nối được”. `FamilyAuthScene` cũng mở popup cho lỗi callback. Do đó câu Founder nhớ có thể thuộc hai giai đoạn khác nhau:

- **Popup ngay khi bấm, chưa vào Google:** kiểm URL game và HTTP request `/api/auth/sign-in/social`; có thể mạng lỗi, origin bị từ chối hoặc API chưa sẵn sàng. Chưa liên quan việc Google tạo user mới.
- **Đã vào Google rồi mới lỗi:** kiểm thông báo Google, callback/state và xử lý lưu account/session. Đây mới là giai đoạn có thể liên quan tài khoản mới.

#### Các nhánh cần phân biệt và cách sửa đúng

1. **Mobile mở dev qua địa chỉ LAN như `http://192.168.…:5174`.** Vite cho phép truy cập mạng nhưng server auth chỉ liệt kê localhost và domain Vercel; origin-policy không tự cho phép IP LAN. Vì vậy desktop localhost có thể chạy, mobile IP LAN có thể bị 403 trước khi vào Google. Chưa biết Founder có dùng địa chỉ này. Cách kiểm nhanh là dùng đúng domain HTTPS production trên Safari. Nếu cần OAuth dev mobile, dùng một domain HTTPS dev đã được cho phép rõ ràng và đăng ký callback tương ứng; không tắt origin/state validation hoặc mở wildcard IP tùy ý.

2. **Mobile mở trong browser của Zalo/Facebook/app khác.** Google có thể từ chối embedded browser; cần mở trực tiếp Safari/Chrome. Đây là khả năng, chưa xác nhận browser của Founder. [Google OAuth browser policy](https://developers.google.com/identity/protocols/oauth2/policies).

3. **Callback hoặc cookie không khớp.** Client đang tự đổi `redirect_uri` nếu server trả origin khác. Đây là rủi ro thiết kế vì Better Auth phải dùng callback nhất quán; production probe hiện trả đúng game origin nên nhánh đổi này không chạy. Không đủ cơ sở coi nó là nguyên nhân hiện tại. Khi có bằng chứng mismatch, sửa nơi server xác định public origin/proxy để server phát URI đúng, rồi bỏ việc client sửa URI; giữ URI đăng ký Google, callback và cookie cùng flow. [Better Auth Google](https://better-auth.com/docs/authentication/google), [dynamic base URL](https://better-auth.com/docs/guides/dynamic-base-url).

4. **Tài khoản mới bị Google Console audience/policy chặn hoặc lưu account thất bại.** Chỉ kiểm nhánh này sau khi xác nhận đã tới Google. Không thể đọc Google Console từ source. Google có ngoại lệ cho ứng dụng chỉ xin `openid/email/profile`: không được kết luận chỉ vì “Testing” mà tất cả tài khoản ngoài test users bị chặn. [Google OAuth app states](https://developers.google.com/identity/protocols/oauth2/production-readiness/overview). Nếu consent thành công nhưng callback lỗi, cần mã lỗi đã loại PII/token và trạng thái DB migration; chưa có evidence này.

5. **Chờ mạng vô hạn/thông báo không phân biệt lỗi.** `familyRequest` và `loadFamilyRoster` hiện chưa có timeout riêng; scene chỉ abort khi rời màn. Đây là thiếu sót có thật từ source nhưng không đủ chứng minh popup mobile. Cải thiện phù hợp là deadline hữu hạn, giữ cancel khi shutdown, phân biệt HTTP 403/503/timeout bằng thông báo an toàn; không in raw response/token và không làm mất tiến độ.

Safari chặn cookie bên thứ ba, nhưng bundle production hiện dùng API cùng origin; vì vậy không ưu tiên giả thuyết cross-site chỉ dựa vào thiết bị iPhone. [WebKit cookie policy](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/).

#### Thông tin còn thiếu để chốt nguyên nhân

URL game trên mobile; Safari/Chrome hay browser trong app; popup trước khi vào Google hay sau chọn tài khoản. Không cần key/mật khẩu. Nếu thông báo có mã lỗi, Founder có thể gửi lại nguyên câu đã bỏ thông tin cá nhân.

Không sửa runtime hay cấu hình OAuth khi chưa xác định nhánh lỗi. Không tuyên bố đã fix, test Safari thật, test signup mới, deploy hay commit. Báo cáo này không thay đổi nghiệm thu Làng Phép Cộng hoặc kết quả performance trước đó.

<a id="log-0082"></a>

### iPhone 12 — quay lại nhân vật và màn hình

Nguồn: `docs/reports/iphone12-character-return-2026-10-05.md`

### iPhone 12 — quay lại nhân vật và màn hình

#### iPhone 12: quay lại chọn bạn / vùng màn hình — 05/10/2026

#### Founder làm rõ và bản sửa tiếp theo — PWA / chơi lâu rồi quay về

Founder đã cài PWA, vẫn có viền đen2–5mm; đơ xảy ra sau khi chơi một lúc rồi quay về danh sách bạn. Nhận định trước về thanh Safari không áp dụng cho trường hợp này. Sửa resize ban đầu giữ nguyên nhưng không được coi là nguyên nhân duy nhất.

**Bằng chứng source và thay đổi:** CSS game-container trừ safe-area cả4 phía, để nền màu tối lộ quanh Canvas. Đã bổ sung class `game-pwa-landscape` khi standalone và ngang: Canvas dùng toàn visualViewport, artwork đi tới mép; Safari tab và portrait giữ hành vi cũ. Giữ Phaser FIT, không kéo méo assets hoặc crop nội dung. Kích thước world responsive vẫn có giới hạn1920–2560, nên chưa cam kết mọi tỉ lệ/mọi iOS đều hết toàn bộ viền. Close giữ tọa độ chuẩn project; nút/notch/home indicator cần Founder kiểm thực tế.

Màn danh sách trước đây preload cả blink/greet của3hero, idle cả3hero và bộ form tạo mới. Nay roster chỉ tải blink của avatar thuộc các hồ sơ đã lưu cùng4UI/background và CTA cần dùng; form tạo mới giữ đủ bộ asset cũ. Trước queue preload, khai báo cache-hit cần giữ rồi trim texture của scene đã dừng qua budget hiện có. Trước đây trim chỉ sau render/handoff, không giảm peak trong lúc load. Trim mới bảo vệ explicit keys kể cả scene đang ở bước INIT/preload, scene active/paused/sleeping/loading, sprites lồng container và global animation sources. Budget vẫn96MiB soft, không phải bảo đảm resident RAM; không xóa data/profile/queue.

Kiểm tra PASS: Game typecheck, character-selection (roster asset audit,300resize không restart, width round-trip, chọn/tạo/identity), client-performance (trim trước preload giữ declared texture, không evict paused/global-animation), mobile-display (standalone-landscape class và portrait reset), template-gallery. Không đo RAM/FPS trên iPhone, không khẳng định tái hiện lỗi hệ điều hành hoặc fix triệt để toàn bộ máy.

Runtime files: CharacterSelectScene.ts, textureBudget.ts, mobileViewport.ts, index.html. Test files: check-character-selection.cjs, check-client-performance.cjs, check-mobile-display.cjs; counting-loop fixture list từ bản sửa trước được giữ. Không sửa blueprint/default/content version Admin; fingerprint toàn runtime tự đổi, ảnh gallery thật chưa capture/QA.

Founder QA trên bản Game mới: mở PWA ngang, kiểm viền/nút close/nút chơi tiếp gần notch/home; chơi ít nhất10–15phút hoặc đi qua nhiều màn/reward rồi Back→chọn bạn→Chơi tiếp, lặp5–10lần và xoay máy. Nếu còn đơ, ghi màn cuối, thời gian chơi, iOS/version và ảnh trạng thái; trace thiết bị thật là bước tiếp theo, không xóa PWA/local data để thử vì còn queue chưa sync. Chưa commit/push/deploy; cần triển khai bản Game này trước khi đánh giá fix production.

<a id="log-0083"></a>

### Log tiến độ đã chuyển khỏi .env.example —05/10/2026

Nguồn: `docs/reports/env-example-progress-archive-2026-10-05.md`

### Log tiến độ đã chuyển khỏi .env.example —05/10/2026

Founder yêu cầu .env.example chỉ chứa khai báo biến và hướng dẫn ENV. Các comment tiến độ lịch sử dưới đây được giữ để truy vết, không phải trạng thái hiện hành. Các biến/value không được sao chép vào báo cáo này; tiến độ hiện hành xem README phase tương ứng. Không dùng báo cáo này để tái thêm log vào ENV template.

```text
# Read-only Admin preview tickets reuse BETTER_AUTH_SECRET; no separate preview secret required.
# Admin style QA: pnpm check:admin-style compiles semantic colors without ENV or browser.
# Admin builder: optional draft curriculum mapping + versioned goal edits; no new ENV (2026-10-02).
# Admin shadcn theme/RHF/Zod/Inter uses no new ENV or provider keys (2026-10-02).
# MG-01 select_extreme (2026-10-02): no new environment variables.
# Redeploy Web + Game together for phase2-pinned-v2-extreme; reuse existing origin settings.
# MG-02 (2026-10-02): no new environment variables; redeploy Web/Game and OCR worker for min authoring.
# MG-03 (2026-10-02): no new environment variables or keys. Redeploy Web/Game together at phase2-pinned-v3-composite; redeploy separate OCR worker.
# MG-04 count_by_category/03P reuses canonical assets; no new ENV or key.
# Release Web+Game+separate OCR worker together: phase2-pinned-v4-categories.
# MG-04 basket UI revision: phase2-pinned-v5-category-basket. No new ENV/key.
# MG-04 smaller basket/scatter: phase2-pinned-v6-category-scatter. No new ENV.
# MG-04 reference-sized basket/pile: phase2-pinned-v7-category-pile. No new ENV/key.
# MG-05 count_life_shapes/03Q uses existing assets/runtime; no new ENV or key.
# MG-05 visual refinement revision phase2-pinned-v9-life-shapes; no new ENV/key.
# MG-06 match_groups reuses existing assets and runtime configuration; no additional environment variable is required.
# MG-07 picture-sum mini-game: no additional environment variables required.
# Admin draft Canvas preview reuses the existing server-side GAME_ORIGIN above; no new environment variable is required.
# Gameplay question instructions use the existing device voice; no additional environment variables are required.
# 03Q answer choices are randomized in the client; no additional environment variables are required.
# Gameplay fixes 03N/03Q/03R/03S use existing runtime settings; no additional environment variables are required.
# Forest Boss scene transitions and round-marker layout require no additional environment variables.
# Phase 3 compatibility foundation (2026-10-04): no new environment variables.
# Deploy Web and Game together for phase3-v16-legacy-compatible-practice-v2.
# Keep existing local/Vercel configuration; do not rerun Phase 2 seed as an upgrade.
# 03O trace marking: valid traced shapes now reuse result fill/outline. No ENV changes.
# 03O colored marks + found-shape tray reuse existing assets. No new ENV, keys or migration.
# Phase 3.B catalog gameplay (2026-10-04): 49 Admin choices, H-M assets, interactive draft preview.
# Runtime phase3-v17-catalog-35; deploy matching Web/Game code. No new environment variables or credentials.
# 2026-10-04: 03M bus v3 + two-zone stop; no new ENV/key/config.
# 2026-10-04 Phase 3 context/cast/J3: phase3-v18-island-cast; shared PNG assets and Web Audio use existing configuration; no new environment variables.
# 2026-10-04 Admin template gallery: phase3-v19-template-gallery; existing preview configuration; no new environment variables.
# 2026-10-04 Gallery loading/layout fix: existing preview configuration; no new environment variables.
# 2026-10-04 Inline Canvas resume: existing preview configuration; no new environment variables.
# Phase3 v20: canonical manipulatives/paper calendar/solids/meadow and decoded gallery cache.
# No new environment variables or keys; refresh matching Web/Game builds.
# Landing page About author uses bundled Canvas sprites and does not require new environment variables.
# The Forest bus game reuses the existing 03M renderer; it adds no environment variables.
# Phase 3 Làng Phép Cộng uses the existing Game/API configuration; no new environment variables.
# Mobile display 2026-10-04: no new ENV/key. Keep existing local/Vercel configuration.
# HTTPS is required for production PWA/install/clipboard; fullscreen remains browser-dependent.
# Admin gallery (2026-10-04): automatic hidden Canvas capture + shared WebP storage.
# Reuses existing R2_ACCOUNT_ID / R2_ACCESS_KEY_ID / R2_SECRET_ACCESS_KEY / R2_BUCKET_NAME.
# No new environment variables. Development without R2 uses ignored .cache/template-gallery/.
# Production shared/rebuild storage requires existing R2 settings; no serverless disk fallback.
# See SETUP_AND_DEPLOYMENT.md: game gallery automatic storage and server-confirmed batch status.
# Gallery compact cards (2026-10-04): content-sized cards / measured virtual rows; no ENV changes.
# Gallery WebP-only cards (2026-10-04): capture only in full batch; storage location/count exposed by API; no ENV changes.
# Addition Village compiler/revision checks (2026-10-04): no new environment variables or keys.
# Run pnpm check:addition-village; staged illustrated v3 runtime and Founder QA remain pending.
# Gallery revision fix (2026-10-04): dev backend uses live source fingerprint; no R2 ENV changes.
# Gallery cleanup: no additional ENV. Existing bucket-scoped R2 token must allow object read/write/delete.
# Retention runs on Admin mount, after complete batch, and hourly while Admin is open.
# 04/10/2026: Teacher forms for all 49 templates reuse existing configuration.
# No new environment variables or keys. Run pnpm check:teacher-forms and
# pnpm check:template-gallery; deploy Web/Game together after Founder approval.
# Addition Village illustrated v3 (12 stations, 2026-10-04): no new ENV/key.
# Deploy Game assets and Web/shared compiler together; existing local/Vercel setup unchanged.
# Addition cart layered animation (2026-10-05): no new environment variables.
# Addition map/stone/harvest fixes (2026-10-05): no new environment variables.
# Gallery 2026-10-05: per-card repair and resume reuse existing R2/local storage; no new ENV variables.
# 2026-10-05: Sorting asc/desc and canonical preview answer IDs (phase3-v21-sorting-response).
# No new environment variables or keys. Local/Vercel reuse existing configuration; update Web + Game together.
# World overview stationary islands/current-island sparkle fix (2026-10-05): no new environment variables.
# Per-child island/node resume and stone basket removal (2026-10-05): no new environment variables.
# 03B multi-stone (2026-10-05): no new environment variables or keys required.
# Paired child/Nene island-hop fix (2026-10-05): no new environment variables.
# Square numeric drag-answer cards (2026-10-05): no new environment variables.
# Stones destination marker/consumed choice fix (2026-10-05): no ENV changes required.
# Restore canonical stone answer artwork (2026-10-05): no new environment variables.
# Preserve overview avatar/Nene aspect ratio (2026-10-05): no new environment variables.
# Single-basket before/after missing-addend illustration (2026-10-05): no new environment variables.
# 2026-10-05: phase3-v23-consecutive-sorting: consecutive asc/desc range + completion celebration.
# No additional ENV/key/migration. Local/Vercel keep existing configuration; update Web and Game together.
# Recipe-only enlarged answer socket/result feedback (2026-10-05): no new environment variables.
# Recipe-only compact answer frames (2026-10-05): no new environment variables.
# Delivery complete equation and tray-settling fruit feedback (2026-10-05): no new environment variables.
# Pan-surface grouping and accepted socket feedback (2026-10-05): no new environment variables.
# 2026-10-05: Cart operand trays and one-basket missing-add illustration reuse current runtime; no new environment variables.
# 2026-10-05: Cart overflow cell alignment reuses canonical ten-frame assets; no environment changes.
# 2026-10-05: Admin two-step mode selector, wood progress plates and cart child fruit use existing runtime; no environment changes.
# 2026-10-05: Admin imports missing Addition drafts through its authenticated existing pool; no new environment variables or keys.
# 2026-10-05: Addition Village uses published Admin DB revisions; no new environment variables.
# 2026-10-05: published catalog cache/prefetch and request timeout require no new ENV.
# 2026-10-05: Admin Addition-region activation and published snapshot island flow use existing configuration.
# 2026-10-05: map fade/catalog race hotfix uses existing configuration; no new ENV or keys.
# 2026-10-05: shared fruit-transfer-arrow asset and arbitrary fruit drag use existing ENV; no new key/configuration.
# 2026-10-05: island-clear popup uses bundled PNG/WAV and existing Admin grade metadata; no new ENV/key/service.
# 2026-10-05: runtime phase3-v24-client-performance; no new environment variables.
# Reuse existing local/Vercel values; deploy Web and Game together.
# Local diagnostics: ?perf=1 (disabled by default); pnpm check:client-performance.
# 05/10/2026: Game Settings now supports family sign-out and Google account selection.
# No new ENV/key/service/migration; reuse existing local proxy and Vercel same-origin API rewrite.
# Auth requests timeout after 12s; validation: pnpm check:family-account.
# 2026-10-05: Admin river-map draft editor uses existing Google/Better Auth/Neon configuration.
# No new environment variables or keys. Map schema is additive; first authorized draft save provisions map tables only.
# Publishing the river/runtime map remains gated on art/Canvas review; no new client fallback catalog.
# 2026-10-05: Admin map Canvas preview uses existing Game origin/auth/database configuration.
# No new variables or keys. Deploy Web+Game from matching source to include /map-preview.html.
# River native-seam/Canvas review is pending; preview does not publish or unlock the island.
# 2026-10-05: Published region-map snapshot API/cache use existing DB/auth/Game origin.
# No new variables/keys/schema. River rollout remains disabled until art/content/manual QA gates pass.
# 2026-10-05: Admin region-map publication UI/API and runtime tile candidate v3.
# No new environment variables or keys; reuse existing Admin/DB/Game origin configuration.
# 2026-10-05: Admin map progress/device/seam preview controls and AI runtime tile v4.
# No new environment variables, keys, or services.
# 2026-10-05: Founder-authorized offline runtime tile seam repair (v4 to v5).
# No new environment variables or keys; bundled Python/Pillow/numpy only, no network API.
# 05/10/2026: Character saved-profile resize no longer restarts the scene. No new ENV/key/migration.
# Existing Safari/Home Screen display help retained; deploy Game source and manual-test iPhone return flow.
# 05/10/2026: PWA landscape full-bleed; scoped roster preload and texture trim before loading.
# No new ENV/key/schema/dependency; Game deploy and actual iPhone memory/notch QA required.
```

<a id="log-0084"></a>

### Bản tối ưu client đã triển khai — 05/10/2026

Nguồn: `docs/reports/client-performance-implementation-2026-10-05.md`

### Bản tối ưu client đã triển khai — 05/10/2026

Founder đã duyệt thực hiện [báo cáo điều tra](architecture/client-performance.md#doc-moved-client-performance-founder-review-2026-10-05). Đã sửa runtime trong working tree, ưu tiên đoạn nhận sồi và bộ nhớ ảnh. **Chưa có số đo trước/sau trên iPhone12; độ mượt thực tế và ảnh gallery mới vẫn cần Founder manual QA.** Làng Phép Cộng giữ nghiệm thu trước đó.

#### Thay đổi bé sẽ thấy

- Tia sáng bung rương trở về cỡ24–36px, thay vì bị phóng tới128px. Rương, đường bay sồi, tiếng pop và nhân vật đã chọn giữ cách trình diễn chính.
- Sồi/tia sáng tái dùng pool tối đa8/10sprite; bộ đếm đổi frame chữ số tại chỗ, nhân vật đổi pose trên đối tượng sẵn có. Không tạo/hủy lại các image/container này trong đoạn bay và chốt số.
- Khi viewport đổi giữa animation, chốt tổng thưởng/nút sau khi dựng lại thay vì phát lại cả chuỗi. Timer và tween cũ bị chặn theo epoch; phần trình diễn không ghi thêm quà vào ví.
- Nếu animation không phát completion, watchdog6giây **thời gian scene hoạt động** chốt đúng tổng và hiện nút. Tab ẩn/pause không tiêu deadline; resize khi ẩn/pause được hoãn. Retry UI khi thiếu asset không đi vào watchdog màn thưởng. Nút đã visible không phụ thuộc fade hoàn tất mới dùng được.
- Chuyển scene có deadline40giây (dài hơn loader retry15giây×2): giải phóng snapshot và phục hồi trạng thái input ban đầu khi handoff bất thường. Đây là phục hồi khóa input, không tự chữa lỗi tải tài nguyên hay tự phát thưởng. Hidden/paused/sleeping giữ deadline chờ; timeout cũ không tác động redirect mới.

#### Giảm sức ép ảnh

Pack Victory chọn đúng một nền đang vẽ, bỏ `leaf_particle` không dùng. Boss Cộng không nạp nền Rừng/path chỉ để hiện sân tiệc. Với pack Rừng/BéBo, ước lượng RGBA khai báo giảm **44,61→40,61MiB**; Cộng thường bỏ thêm khoảng6MiB nền Rừng, boss Cộng bỏ thêm khoảng12MiB hai nền không dùng. Con số dựa trên kích thước PNG, không phải RAM thiết bị hoặc mức tiết kiệm mỗi lần chuyển cảnh vì texture có thể đã cache.

Soft budget96MiB nay có thể dọn image Phase3 và shared không còn consumer, nhận diện qua key ổn định thay vì URL dev. Cache-hit preload cũng khai báo nhu cầu để không xóa ảnh scene sẽ cần ở bước sau. Bảo vệ active/paused/sleeping/loading, ảnh trong container lồng nhau và texture mà animation global còn giữ frame. Không dọn atlas/canvas từ loader không phải image; animation global có thể khiến budget vẫn vượt, nên96MiB vẫn là soft budget. Dọn sau khung handoff đầu, không xóa ảnh đang dùng hoặc quét mỗi frame.

Giữ Canvas2D/Phaser4.2.1 và layout1080; **chưa áp dụng render thấp hơn, derivative art, lazy scene/audio/storage thay đổi**. Các gói này chỉ có ích khi trace xác nhận nút thắt tương ứng và Founder kiểm chất lượng art/chữ. Không phát sinh asset, service, dependency hay ENV mới.

#### Kiểm chứng và Admin

PASS trong Node/kiểm tra tĩnh:

- Game và Web typecheck.
- `pnpm check:client-performance`:0/1/3/30/60sồi cho cả3avatar; cỡ tia sáng/pool/counter ổn định; completion/resize/stale timer và tween; hidden/reduced-motion/deadline/missing assets; không ghi wallet; texture cache-hit/paused/animation ownership; diagnostics không trộn thời gian hidden/pause.
- `pnpm check:performance`: cache/SWR/owner/reconcile, handoff/timeout/redirect/input, immutable exam guard, API pagination/summary và ghi400attempts bằng PostgreSQL in-memory, event store. Sửa fixture DOM/schema/imports/gates để khớp runtime hiện hành; counting assertions lịch sử không còn tự chạy khi import harness. Bài counting standalone cũ không được tuyên bố PASS.
- `pnpm check:addition-village`:12baseline placements, legacy/v2/v3,6000replay,500bossseed, board/actions/resize/gates,18Rừng/576replay, safe fallback. Đây là fixture baseline12, không phải số game Admin hiện có.
- `node scripts/check-sorting.cjs`:9216replay, cả3avatar, form Tạo/Sửa/OCR và gate. Chuyển từ cắt source harness sang require module có guard.
- `node scripts/check-island-celebration.cjs` và `pnpm check:template-gallery`.

Đọc API published trước/sau thực hiện xác nhận **15game Cộng**, source `database`, cùng payload/đáp án/campaign/thứ tự/revision.12ID baseline dùng `av_*_cms_import_v3`;3ID Founder/Admin bổ sung: `gm_1791164087332_80h4j_v1`, `gm_1791153491366_3qe0k_v1`, `gm_1791165091400_l4bal_v1`. Giữ tất cả, không publish/ghi lại hoặc xóa bài. [Evidence parity](reports/client-performance-published-parity-2026-10-05.json) lưu hash từng game và toàn catalog. Không đọc ENV hoặc thao tác DB trực tiếp.

Đã thực thi builder/default dùng bởi Admin gallery để kiểm49canonical blueprint và lưu [hash mẫu](reports/client-performance-admin-defaults-2026-10-05.json). Không đổi form/compiler/payload câu hỏi. Interactive preview dùng chung gameConfig/runtime; thumbnail worker giữ nhánh1920×1080 và không khởi chạy budget/probe postBoot. Không browser preview thực tế ở lượt này.

Runtime mới **`phase3-v24-client-performance`**. Source fingerprint và gallery key bao gồm runtime/blueprint nên49ảnh canonical bị invalidate trong cùng lượt. [Evidence fingerprint hiện hành](reports/client-performance-gallery-revision-2026-10-05.json). Giữ full batch/resume/repair/server-confirm và retention; chưa capture/upload ảnh mới hoặc kiểm fileR2. Founder chạy **Tạo lại toàn bộ ảnh** theo flow hiện có rồi manual kiểm; không cần xuất/import thủ công. Backend status mới là bằng chứng batch hoàn tất.

#### Cách Founder kiểm iPhone

Reload Game và Admin preview để nhận runtime mới. Dùng cùng URL/bản đang test, Safari/iOS và điều kiện pin/nhiệt độ; thử nhận sồi thường, replay, boss30sồi, xoay màn hình giữa chuỗi và về lại sau background. Chơi15–20phút để kiểm ảnh không mất khi đi/về và không thấy kẹt nút; tổng ví phải khớp trước/sau.

Thêm `?perf=1` vào URL game khi cần diagnostics local. Console `window.mathKidsPerformance.snapshot()` có riêng stages sao/rương/bay, median/P95 và số frame>33/50/100ms; canvas backing/CSS, resize count, texture estimate/top10 và active tweens. Dữ liệu chỉ ở bộ nhớ phiên, mặc định tắt, không có profile/đáp án/telemetry. AI phân tích số đo khi có dữ liệu; không dùng các PASS của Node làm bằng chứng60FPS.

Không tự mở browser, commit/push hoặc deploy. Chưa có production build trong lượt này; local cần cảWeb/Game cùng source, Vercel cần Founder phát hành đồng bộ hai project theo quy trình sẵn có. Không key mới cần lấy/gán ở local/Vercel. README/SETUP đã cập nhật; `.env.example` chỉ được append comment, không đọc giá trị.

#### File đã sửa

Runtime: `apps/game/src/scenes/VictoryScene.ts`, `apps/game/src/ui/gameplayArt.ts`, `apps/game/src/scenes/loadingAssets.ts`, `apps/game/src/services/textureBudget.ts`, `sceneHandoff.ts`, `performanceProbe.ts`, `packages/shared-types/src/content-runtime.ts`.

Checks/scripts: `package.json`, `scripts/check-client-performance.cjs` (mới), `check-counting-loop.cjs`, `check-scene-handoff.cjs`, `check-performance.cjs`, `check-island-celebration.cjs`, `check-sorting.cjs`.

Tài liệu: `README.md`, `SETUP_AND_DEPLOYMENT.md`, comment append `.env.example`, phase3README, báo cáo Founder/handoff và các evidence mới trong `docs/reports/`. Các evidence điều tra trước giữ nguyên để so sánh/truy vết.

<a id="log-0085"></a>

### Phase 3 review update — 04/10/2026

Nguồn: `docs/phases/README.md`

#### Phase 3 review update — 04/10/2026

[Bản plan review](phases/phase-03-grade1-expansion/founder-review-plan-2026-10-03.md) ghi nhận khung 110 node ban đầu; chỉ đạo xe buýt Rừng ngày 04/10 nâng scope lên 111. Catalog draft 35 hồ sơ, thử đủ 33 công thức, layout riêng 03M và boss 10 câu. Quyết định sau đó đổi thứ tự: gameplay/Admin source đã có nhưng QA pending; làm từng đảo trọn gói từ Làng Phép Cộng, gồm mapping, map/path, storyboard animation mở đảo, asset và implementation; hoàn tất một đảo rồi mới sang đảo khác. Các plan 60/66/71 và 64-row cũ chỉ giữ để truy vết. [Gate 3.A audit](phases/phase-03-grade1-expansion/catalog-source-audit-2026-10-04.md) ghi source ban đầu: 17 preset, 14 layout, 13 mechanic. Kế thừa ba nhân vật MVP, gameplay landscape có rotate-state, hints OFF/requirements ON và browser audio 02/10; không force hoàn thành Rừng, không thêm Unlock All.

<a id="log-0086"></a>

### Sông — tile v5 đã đạt native seamless,05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/screen-inventory.md`, `docs/phases/phase-03-grade1-expansion/subtraction-river-art-and-audio.md`

#### Sông — tile v5 đã đạt native seamless,05/10/2026

Founder đã cho phép script nối mép: **“cho phep làm di”**. Đã tạo runtime PNG v5 riêng từ runtime v4 bằng `scripts/repair-river-tile-seam.py`, chỉ sửa128px mép phải,1951 cột/93,84% giữ nguyên pixel; source hash không đổi. Không dùng mockup pixel, không flip panel runtime. `pnpm check:region-map-art` mặc định kiểm v5: **mean0/max0/nativeEdgesIdentical=true**. Candidate v1–v4 giữ nguyên file/status fail và vẫn audit được qua file args. Agent đã xem full tile và [ảnh nối native](phases/phase-03-grade1-expansion/reports/subtraction-river-native-seam-v5.png); đây là art diagnostic, không Canvas/gameplay/gallery evidence.

Registry thêm `subtraction_river_path_tile_v5` nativeSeamReady=true; form draft mới đề nghị v5, saved Admin draft/revision không tự đổi. Admin chọn **Tile v5 — mép khớp**, kiểm **Lặp nguyên tile** và **Tới mép nối tiếp theo**, sau đó node/bảng tên/hero/Nene qua mô phỏng tiến độ và resize. Notice phân biệt pixel gate đạt với Founder manual QA còn pending. Client render vẫn pool3/culling/proportional scale.

**Chưa publish/mở Sông:** runtime release capability=false,15 game Sông chưa tạo/publish, client WorldMap consumer chưa nối. Không authenticated DB save/publish, region activation, migration, browser test, git hoặc deploy. Quyền nối mép không thay nghiệm thu Canvas/mobile/gallery. Gate tiếp theo là Founder kiểm map Canvas trước triển khai màn1; plan15 trạm/ba mini game mới/extension/domain trong10→20 giữ nguyên. Các đoạn “chờ cho phép script” phía dưới là lịch sử trước phản hồi này.

<a id="log-0087"></a>

### Sông — preview tiến độ/khung thiết bị và tile v4,05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/05-asset-review.md`, `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/screen-inventory.md`

#### Sông — preview tiến độ/khung thiết bị và tile v4,05/10/2026

Admin map preview thêm **Tiến độ mô phỏng** đầu/giữa/hoàn thành tuyến; glow/dấu hoàn thành/khóa theo mô phỏng riêng, không nhầm lifecycle published với tiến độ thật. Trạm hidden/draft không bị mô phỏng completed/current; không có placement thì không thêm game hay actor giả. Hero mẫu/Nene vẫn cùng canonical foot-anchor, chỉ một cặp tại trạm focus. Thêm khung16:9/4:3/19.5:9/9:16 để kiểm Phaser FIT và nút **Tới mép nối tiếp theo** căn mép tile giữa Canvas, session/version/origin guard giống preview hiện hành. Đây là công cụ manual QA, chưa thay kiểm thiết bị thật và không ghi thưởng/child state.

Runtime candidate v4 giữ cảnh giữa, đơn giản hóa mép bằng image_gen; copy nguyên PNG và lưu sidecar/manifest. Native mean6.1129/max217 vẫn fail, registry false và publish gate giữ đóng. Bốn candidate chưa đạt; không dùng mirror để bỏ qua. Đã hỏi Founder cho phép script nối mép chỉ trên runtime tile AI (không mockup); cần câu trả lời trước khi sửa pixel bằng script. Concept V3 đã duyệt giữ nguyên. Map/content Sông chưa publish, chưa nối client gameplay,15game còn chưa triển khai. Next: sửa seam theo cách được phép → Founder kiểm map Canvas → từng màn Admin/game theo plan.

<a id="log-0088"></a>

### Sông — lưu/publish map Admin đã có source,05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Sông — lưu/publish map Admin đã có source,05/10/2026

Đã bổ sung nút **Xuất bản revision map** và `/api/admin/region-maps/subtraction_river/publish`. Server kiểm bản nháp đã lưu, vùng active, runtime/native seam, đủ15 trạm ở lần ra mắt, đúng một boss cuối tuyến, compiler, prerequisite chỉ trỏ về trạm trước, node/bảng tên nằm trên cầu. Manual QA là xác nhận chủ động trên UI; thay form/revision/catalog sẽ bỏ xác nhận. Publish transaction SERIALIZABLE chỉ chuyển published map pointer; compare cả draft/published head và fingerprint placements/game revision, conflict409; không tạo/publish game, reorder, mở vùng hoặc sửa child unlock.

**Chưa publish DB thật/chưa rollout:** runtime capability vẫn false, cả ba tile candidate chưa đạt native seam. Candidate runtime v3 (khác concept V3 đã duyệt) có mean8.4493/max182; preview chọn v1/v2/v3, tất cả nativeSeamReady=false. Không kéo dãn background; không coi mirror preview là seam đạt. API client vẫn released:false/map:null/levels:[]; cache service đã chuẩn bị nhưng chưa nối WorldMapScene. Sông15 game/ba mechanic mới chưa triển khai. Founder Canvas/mobile/gallery manual QA pending.

Checks: `pnpm check:region-map-publication`, authoring/snapshot/gallery, Game/Web typecheck PASS (DB/network mocked; timeout thật). `pnpm check:region-map-art` FAIL đúng gate native seamless. Không browser/ENV read/git/deploy hoặc POST có phiên Admin. Các checkpoint phía dưới là lịch sử, phần chưa có publish ở gói đầu đã được thay bằng source hiện hành này. Gate tiếp theo: hoàn thiện tile seamless và nghiệm thu Canvas map, rồi từng màn/Admin game theo plan đã duyệt.

<a id="log-0089"></a>

### Sông — API snapshot và cache đã có source,05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Sông — API snapshot và cache đã có source,05/10/2026

Đã thêm public read-only `/api/learning/region-map?regionId=subtraction_river`, published-map/placements transaction nhất quán + fingerprint, và client snapshot service30s/dedupe/8s timeout/scene guard. API Sông vẫn `released:false,map:null,levels:[]`; không publish, không tạo15game hoặc đổi child unlock. Service chưa nối world-map gameplay vì native seam/Canvas/content gates chưa đạt. [Handoff chi tiết](phases/phase-03-grade1-expansion/subtraction-river-delivery.md#snapshot-apicache-chuẩn-bị-rollout--05102026).

`pnpm check:region-map-snapshot`, Game/Web typecheck, gallery contract PASS; test DB/network mocked, timeout8s thật. Không ENV/key/schema/migration mới; không browser/POST Admin/git/deploy. Actual Canvas/mobile/gallery và native seamless còn pending. Status chưa phát hành Sông; frontend source authoring/preview đã có, backend read+cache đã chuẩn bị.

**HTTP evidence05/10/2026:** GET local `/api/learning/region-map?regionId=subtraction_river` trả200,`source:database,released:false,map:null,levels:[]`, fingerprint64 ký tự; vùng sai trả400. GET catalog Cộng vẫn source database15 levels. Đây là kiểm read-only API thật, không chứng minh published-map/nonempty branch DB thật; các branch publish/capability/seam trong check vẫn mocked.

<a id="log-0090"></a>

### Sông — tiếp sau V3 được duyệt,05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Sông — tiếp sau V3 được duyệt,05/10/2026

V3 concept được Founder duyệt. Admin draft editor đã có **Canvas preview** `/curriculum/maps/subtraction_river` → Game `/map-preview.html`, dùng node/foot-anchor chung WorldMapScene, thực placements Admin, pan/culling/pool3 panels và finite error/retry. Bản nháp mới dùng geometry cầu650/660/650/640; không sửa DB draft cũ/15game Cộng. Chưa POST live/publish/map client/unlock. [Chi tiết/evidence](phases/phase-03-grade1-expansion/subtraction-river-delivery.md#triển-khai-tiếp-sau-founder-duyệt-v3--05102026).

Tile runtime được generate riêng từ concept rồi chỉnh mép bằng image_gen; **cả hai native seam chưa đạt**, `pnpm check:region-map-art` báo failure có số đo. Preview cho chọn candidate v1/v2, kiểm lặp nguyên và so sánh phản chiếu; không dùng phản chiếu để nghiệm thu native seamless. Gate kế tiếp là sửa seam và Founder manual map Canvas/mobile, không hỏi duyệt lại V3. Game production build (bao gồm map-preview.html), Game/Web typecheck, map authoring/addition/celebration/gallery regression PASS. Native-seam art audit FAIL, không phải rollout-ready. Actual gallery capture/batch còn pending, không browser tự test.

<a id="log-0091"></a>

### Sông Phép Trừ — đã bắt đầu gói Admin map,05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Sông Phép Trừ — đã bắt đầu gói Admin map,05/10/2026

Founder cho phép bắt đầu plan sau khi đã chốt đủ năm mục. **Gói nền Admin map đã có source, chưa phát hành Sông:** màn `/curriculum/maps/subtraction_river` (đi từ Chương trình & kỹ năng → tab Sông → Biên soạn bản đồ Sông), API Admin đọc/lưu draft, shared contract/validator và revision bất biến. Mỗi lần lưu tạo revision mới, dùng expectedRevisionId để chặn ghi đè phiên khác; giữ published pointer độc lập. Danh sách trạm từ placement Admin; không seed/source catalog Sông hoặc ghi đè15 game Cộng.

API GET chỉ đọc; POST author-authorized provision hai bảng map mới bằng DDL additive trong transaction khi lưu bản nháp đầu tiên. Schema cũng có trong migration hiện hành. Chưa gọi POST lưu live vì request shell không có phiên Admin (GET thực trả401); chưa chạy migration/đọc ENV. Chưa claim đã tạo map/15game trong DB. Map draft authoring và Canvas preview đã có source; chưa publish/public map snapshot/client consumer/unlock hoặc ba mechanic mới.

- `pnpm check:region-map-authoring`: PASS validator/layout,23nodes dynamic,immutable draft,optimistic conflict/rollback/release,no publish/content mutation,empty authoring. Database mocked, không evidence DB/R2 thật.
- Web `tsc --noEmit --incremental false`: PASS; `pnpm check:template-gallery`: PASS contract tests. API local Cộng vẫn source database,15 published, boss av_019 order15/revision av_019_cms_import_v3. Không sửa gameplay Cộng.
- [Mockup path v1](phases/phase-03-grade1-expansion/mockups/p3-sr-path-v1.png) và [sidecar](phases/phase-03-grade1-expansion/mockups/p3-sr-path.prompt.md): rejected-by-Founder05/10/2026: không theo hai background runtime Rừng/Cộng; dựng lại sau khi xem các tham chiếu trong art/audio, copy nguyên generator output. Không runtime asset/không thumbnail/crop. Desktop/tablet concept, mobile/Canvas còn pending.

**Concept map mới:** sông lớn + cầu ngang làm tuyến node/di chuyển, thay lối đất men bờ; background-only không có node/UI/nhân vật. Xem [art/prompt cập nhật](phases/phase-03-grade1-expansion/subtraction-river-art-and-audio.md). Đã generate [background-only v3](phases/phase-03-grade1-expansion/mockups/p3-sr-bridge-background-v3.png), [sidecar](phases/phase-03-grade1-expansion/mockups/p3-sr-bridge-background-v3.prompt.md); Founder đã duyệt concept, chưa nghiệm thu runtime tile/layout cầu/Canvas/seam.

**Gate hiện tại:** **V3 đã được Founder duyệt; runtime tile candidates và Admin Canvas preview đã có**; sửa native seam và kiểm manual map trước publish/client rollout. Job nền không có header/title, sao/sồi thưởng, node, bảng tên, UI hoặc nhân vật; các phần này runtime ghép riêng. Theo [shared workflow](phases/shared-asset-screen-workflow.md), “Generate only gaps for the current screen/view, review its assets, implement that screen…” và gate từng view, không đi tiếp toàn bộ15 gameplay trước manual accept. Có thể manual mở Admin để xem/lưu draft hiện tại; bản draft không mở đảo cho bé. Kế tiếp tile/action gap map → review → Canvas preview chung Admin/client + publish contract/snapshot/SWR → Founder map QA, rồi màn1. Runtime gallery fingerprint thay do shared-types thêm file; ảnh thực cần server batch/repair theo contract, chưa capture/upload/duyệt ảnh mới. Không browser/commit/push/deploy.

<a id="log-0092"></a>

### Tối ưu client mobile — Founder duyệt, 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Tối ưu client mobile — Founder duyệt, 05/10/2026

<a id="log-0093"></a>

### Founder review Sông Phép Trừ — cập nhật 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Founder review Sông Phép Trừ — cập nhật 05/10/2026

Founder xác nhận Làng Cộng hiện **15 trạm Admin**, đã kiểm API local `/api/learning/catalog?regionId=addition_village`: source database,15 published placements, boss av_019 order15/revision av_019_cms_import_v3. Ba trạm bổ sung là Thêm dâu vào xe, Giảm bớt hàng trên xe, Kiểm tra táo trong giỏ; giữ payload/revision/campaign Founder đã tạo. Các đoạn12 trạm bên dưới là lịch sử baseline, không catalog hiện hành hoặc điều kiện unlock mới.

- [Plan Sông tiếng Việt cho Founder](phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md): Founder đã duyệt15 trạm (14 thường+boss10 câu),3 mini game mới riêng Sông và3 extension, concept/cast/popup. Progression Cộng vẫn giữ; cha mẹ Google đúng chủ được chủ động mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật. **Miền số tăng dần trong10→đến20 đã chốt**, chưa triển khai Sông.
- [Map/mockup/asset/action/audio](phases/phase-03-grade1-expansion/subtraction-river-art-and-audio.md) và [handoff Admin/runtime/cache/API](phases/phase-03-grade1-expansion/subtraction-river-delivery.md).
- Yêu cầu mới: **Admin tạo/preview/publish map revision và game placements trước → client snapshot Admin đã publish hiện nhanh → API fresh thay map/catalog tạm**, kể cả danh sách rỗng/hidden/deleted. Map editor/revision là gói mới cần xây, chưa có bằng chứng đã triển khai.
- Chỉ cập nhật tài liệu và đọc API local trong lượt plan; không code/generate/publish/browser/ENV/git mutation. QA Canvas/production còn pending. Work package hiệu năng iPhone12 giữ ưu tiên trước rollout; kế tiếp review mockup chi tiết theo phạm vi số đã chốt; các mục Founder đã chốt không hỏi duyệt lại. Checklist manual Admin đã có§20 và được bổ sung trong contract Admin; chưa tự mở đảo.

<a id="log-0094"></a>

### Founder nghiệm thu Làng Phép Cộng — 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`, `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Founder nghiệm thu Làng Phép Cộng — 05/10/2026

Founder xác nhận trong chat rằng **Làng Phép Cộng đã OK và đã manual test**. Ghi nhận gói đảo Cộng của Phase 3 là **accepted-by-Founder**, tuyến 12 trạm (11 thường + boss 10 vòng). Xác nhận này thay các dòng chờ nghiệm thu Làng Cộng trong handoff trước; không phải xác nhận đã hoàn tất toàn bộ sáu đảo, QA toàn catalog Admin, ảnh gallery/R2 hay kiểm seam PNG bằng công cụ. Giữ nguyên ID, published revision/placement và lịch sử đã thống nhất; lượt tài liệu này không sửa nội dung Admin hoặc source gameplay.

Founder đồng thời báo client hơi giật/lag/đơ trên **iPhone 12**, rõ nhất lúc nhận quả sồi sau màn chơi. Đây là work package hiệu năng mới trên baseline đã nghiệm thu. **Ưu tiên điều tra và review phương án tối ưu trước khi tiếp tục đảo kế tiếp**; không tự mở Sông Phép Trừ hay coi hiệu năng mobile đã đạt.

- [Báo cáo và phương án cho Founder](architecture/client-performance.md#doc-moved-client-performance-founder-review-2026-10-05).
- [Handoff kỹ thuật riêng cho AI thực thi](architecture/client-performance.md#doc-moved-client-performance-ai-handoff-2026-10-05).
- Nghiệm thu dựa trên lời xác nhận của Founder; chưa có trace/FPS/iOS version/URL bản test được gửi trong lượt này. Các checklist chi tiết cũ giữ để truy vết, không được dùng để phủ nhận nghiệm thu của Founder hoặc tự suy thành log đã test từng case.

<a id="log-0095"></a>

### 03D — ăn mừng và dãy liên tiếp, Founder 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### 03D — ăn mừng và dãy liên tiếp, Founder 05/10/2026

<a id="log-0096"></a>

### Sửa game Sắp xếp số — 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Sửa game Sắp xếp số — 05/10/2026

<a id="log-0097"></a>

### Gallery — thử lại từng card, 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Gallery — thử lại từng card, 05/10/2026

<a id="log-0098"></a>

### Overview — sửa theo Founder 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Overview — sửa theo Founder 05/10/2026

Rừng và Làng Cộng không nhấp nhô; chỉ đảo có bé đứng mới có sao xoay/lấp lánh và hào quang động. Bỏ cửa nhỏ overlay cả trong reveal và sau khi mở Cộng. Reuse landmark hiện có, không sinh asset mới; Canvas Founder QA pending. Chi tiết trong [bàn giao runtime](CHANGELOG.md#log-0187).

<a id="log-0099"></a>

### Runtime 12 trạm đã nối — tiếp tục 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Runtime 12 trạm đã nối — tiếp tục 05/10/2026

Theo yêu cầu Founder “làm hết plan, không cần ngừng”, source hiện kích hoạt **addition-illustrated-v3: 11 trạm thường + boss10 vòng**, đã nối các board tương tác, ba bối cảnh, hai đáp án cho mỗi bài hai chuyến, map/node số theo Rừng (đã bỏ icon/landmark theo phản hồi05/10), reveal3giây, versioned retry và validator client/server. Đã bổ sung quay bánh xe mỗi chuyến, thỏ bưng/đặt hai khay, nơ trên giỏ/picnic và hai cánh cổng tiệc. Bản draft/v2/19 trạm bên dưới là lịch sử trước lượt tiếp tục này. [Bàn giao runtime, thay đổi và checklist Founder](CHANGELOG.md#docs-migrated-addition-village-runtime-handoff-2026-10-04) là trạng thái hiện hành. Asset chỉ tạo/sửa bằng image generator; không sửa pixel bằng Sharp. Kiểm toán học/model/typecheck/gallery contract đã chạy; **Canvas/art/touch/audio/thumbnail mới và seam native của path chưa nghiệm thu**. Chưa đóng toàn Phase3.

<a id="log-0100"></a>

### Cập nhật tiếp tục Làng Phép Cộng — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Cập nhật tiếp tục Làng Phép Cộng — 04/10/2026

Founder cho phép tiếp tục hoàn thiện đảo và yêu cầu xử lý asset chỉ bằng image generator. Tuyến chính vẫn đúng **12 trạm**. Chưa nghiệm thu gameplay làm lại.

- Sửa 3 lỗi TypeScript của compiler. Chuẩn bị `ADDITION_DRAFT_V3_LEVELS`: mỗi chuyến có một đáp án, chuyến 2 bắt đầu bằng số quả sau chuyến 1. **Không kích hoạt v3 trên tuyến hiện hành:** renderer minh họa chưa nối và action art chưa đạt; `ADDITION_LEVELS` tiếp tục trỏ bản illustrated v2 để tránh phát hành câu v3 với renderer cũ.
- Lưu bản v2 độc lập, resolver nhận rõ legacy/v2/v3; sync có nhánh kiểm blueprint legacy không version. Chưa coi toàn bộ resume/remediation của lịch sử là hoàn tất; cần kiểm tiếp client retry cho ID cũ bị gộp.
- Thuật toán boss dự thảo chọn10 trạm khác nhau, đủ7 kiểu tương tác, tránh kiểu lặp liên tiếp. Đã kiểm500 seed. Chưa có evidence boss Canvas.
- Khay tiếp liệu đã có; sinh thêm `orchard_ten_frame` (đếm trực tiếp đủ10 ô), `orchard_picnic_table`, copy nguyên PNG và thêm sidecar/shared registry. Founder QA pending; chưa nối props này vào renderer.
- Thử sheet thỏ rồi sprite đơn nhận giỏ và generator edit. Sprite đơn giữ identity tốt hơn nhưng còn viền đỏ/vàng ở chân/khe chân. Bản `assets/phase-03/drafts/white-rabbit-receive-draft-v1.png` **không được đăng ký runtime**. Không dùng Sharp chỉnh alpha/căn khung; chỉ đọc metadata để kiểm và copy file nguyên vẹn. Đây là asset gap còn chặn mẫu `av_005`.
- `pnpm check:addition-village`: PASS12 placement,6000 trường hợp replay trong miền số,500 boss seed, validator attempt legacy/v2/v3. Game/Web typecheck và `pnpm check:template-gallery` PASS. Đây là kiểm tĩnh, không chứng minh trải nghiệm Canvas.
- Gallery visual fingerprint hiện hash code/shared-types/public assets nên tự invalidate sau thay đổi. Mẫu A02–A06 liên quan cần ảnh gameplay mới khi renderer được nối; chưa chụp và Founder manual QA pending. Không mở browser, đọc ENV hay commit/push.

**Việc còn lại trước khi hoàn tất:** action thỏ sạch alpha; tích hợp và review `av_005`; triển khai các kiểu còn lại đúng bản review; client lịch sử/retry; reveal mây/khóa; bản đồ landmark; chụp gallery; Founder manual QA từng màn. Không đánh dấu Phase3 hoặc toàn Làng Phép Cộng hoàn tất.

<a id="log-0101"></a>

### Founder xác nhận12 trạm — tiếp tục asset,04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Founder xác nhận12 trạm — tiếp tục asset,04/10/2026

Founder xác nhận12 trạm trong source là đúng, yêu cầu làm theo [mô tả chi tiết12 trạm](phases/phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md). Không hỏi lại12/19. Bài hai chuyến theo mô tả: điền tổng sau mỗi chuyến, giữ vật thể giữa bước. Tiếp tục inventory/generate phần thiếu của mẫu đầu `av_005`, chưa code tiếp trong lượt chuẩn bị này. Nền vườn/xe quả đã sinh ở lượt trước; kiểm canonical giỏ/táo/thỏ/UI. Bổ sung khay táo rỗng và sheet action thỏ; kết quả ghi ở prompt book/manifest/review. Các lỗi source được audit phía dưới còn mở. Xác nhận phạm vi không phải nghiệm thu hình ảnh/runtime.

Kết quả asset lượt này: `orchard_supply_tray` v1 đã copy nguyên file vào shared registry, inspect ảnh và alpha; Founder QA pending. Sheet thỏ bốn pose đã sinh và thử sửa hai lần nhưng vẫn có fringe màu ở mép/baseline chưa đạt; giữ bản draft ở `assets/phase-03/drafts/`, không đăng ký làm texture runtime. Sheet action còn gap trước code. Không sửa source gameplay, không chạy lại typecheck vì source giữ nguyên; các lỗi audit vẫn mở. Manifest JSON parse PASS.

Gate kế tiếp: Founder xem khay/pose draft và phạm vi nối gameplay trước code; actor sheet phải sạch/aligned trước dùng runtime. Phân bổ các đảo/tổng111 trong tài liệu cũ chưa được sửa tự động; việc rút đảo Cộng được xác nhận nhưng không tự thêm7 node bù ở nơi khác.

<a id="log-0102"></a>

### Rà soát docs và working tree — 04/10/2026, chờ Founder review trước code tiếp

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Rà soát docs và working tree — 04/10/2026, chờ Founder review trước code tiếp

Theo yêu cầu Founder trong lượt rà soát này: chỉ đọc, đối chiếu và kiểm tra; **chưa sửa source, chưa tiếp tục gameplay hoặc đảo mới**. Các handoff bên dưới được giữ nguyên để truy vết. Trạng thái kiểm tra hôm nay thay thế những dòng `typecheck PASS` trước đó đối với working tree hiện tại; không thay quyết định hoặc tự duyệt phương án thiết kế.

##### Hiện trạng xác nhận từ source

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

##### Các điểm phải xử lý trước khi coi bản mới chơi được

1. **Typecheck Game và Web cùng FAIL:** `arithmetic-adventure.ts` có3 lỗi tại dòng26,30,36: dữ liệu `orders`, `secondA` vượt kiểu được suy luận và truy cập `base[answerSlot]` không có kiểu hợp lệ. Đã chạy `pnpm --filter @math-for-kids/game typecheck` và `pnpm --filter @math-for-kids/web exec tsc --noEmit --incremental false`. Chưa sửa lỗi trong lượt này.
2. **Renderer mới chưa được nối:** tìm toàn bộ source chỉ thấy định nghĩa `ArithmeticAdventureBoard` và `ARITHMETIC_ART`, chưa có consumer/import. `Phase3GamesScene.variant()` vẫn dựng nhánh cũ, không dispatch theo `adventureVersion:2`. Vì vậy catalog/compiler mới chưa đồng nghĩa màn giỏ kéo thả mới đang chạy; `two_ops`, giỏ giao hàng và so sánh mới có nguy cơ hiển thị không khớp câu được compiler chấm.
3. **Tương thích revision chưa nối hết:** `additionBlueprintForVersion()` có resolver legacy nhưng chưa thấy consumer ngoài định nghĩa; client resolver và validator static đang lấy `ADDITION_LEVELS` mới. Cần kiểm đường resume/retry/sync/complete của19 blueprint cũ, nhất là7 ID không còn trên tuyến, trước khi phát hành bản12 trạm. Đây là rủi ro từ đọc source, chưa khẳng định đã gây mất dữ liệu thực tế.
4. **Reveal chưa đạt storyboard mới:** nhánh mở đảo vẫn fade/scale landmark và sparkle620–780ms; mây/khóa nằm ở nhánh đảo bị khóa. Chưa có diễn hoạt khóa nứt/vỡ và mây tản. Marker đã xem được ghi trước animation, khác đề nghị chỉ ghi khi hoàn tất/bỏ qua.
5. **Hành vi hai lần cộng cần Founder quyết định:** bản review mô tả điền tổng sau mỗi chuyến; compiler/board mới dùng một biểu thức, chỉ điền sau cả hai chuyến. Không tự chọn một cách hoặc coi đây là cùng trải nghiệm.
6. **Tài liệu scope còn lệch:** Master Plan/index/bàn giao vẫn ghi111 node,19 trạm Cộng; source đang12 trạm. Nếu Founder duyệt giữ12 và giữ nguyên số của năm đảo khác thì tổng sẽ104, nhưng104 chưa được duyệt. Không tự thay mục tiêu111 hoặc suy đã phê duyệt12 chỉ vì source có12.
7. **QA còn thiếu:** chưa chứng minh độ đọc trên mobile, vùng chữ/padding, hitbox theo pixel hiển thị, seamless tile, tương thích lịch sử, boss10 vòng hoặc ảnh gallery mới. Có cơ chế visual revision không phải evidence ảnh đã chụp/duyệt.

##### Gói tiếp theo đề nghị Founder duyệt

**Ưu tiên hoàn thiện một mẫu `av_005` — Giỏ quà của thỏ, chưa nhân rộng sang đảo Trừ.** Bé thấy giỏ có3 quả và giỏ mẫu cần5, tự thêm/lấy lại quả, kéo thẻ số phần thêm vào ô trống; có chạm chọn–chạm đích, đáp án xáo theo seed ổn định, đúng có phản ứng thỏ/Nene, sai giữ đồ vật để sửa. Avatar theo hồ sơ; hints/requirements/mute/reduced motion theo setting. Chữ giữ dễ đọc, không đè giỏ/nhân vật hoặc co nhỏ cả khối để nhét nội dung.

Sau khi Founder duyệt phạm vi: sửa3 lỗi compiler, nối renderer và asset đúng màn, kiểm compiler/validator/replay và bảo toàn revision cũ; chỉ hoàn thiện mẫu này cùng ảnh gallery tương ứng. Kiểm canonical giỏ/quả/thỏ/ô nhận trước; nếu thiếu frame/action hay props đúng góc nhìn, trình bày asset gap và generate độc lập theo contract, không crop mockup. Chạy kiểm tra tĩnh phù hợp, bàn giao đường vào mẫu để Founder manual xem; sau feedback/acceptance mới nhân rộng các trạm khác. Mây/khóa và đổi mapping toàn tuyến là gói riêng cần duyệt, không kèm ngầm vào sửa giỏ.

Founder review: (a) giữ phương án12 trạm hay19 vị trí; (b) hai chuyến cộng điền sau từng chuyến hay chỉ cuối biểu thức; (c) cho phép bắt đầu gói sửa compiler/tích hợp và mẫu `av_005` nêu trên. Xem đầy đủ câu chuyện, mapping, thao tác và storyboard trong [bản review Làng Cộng](phases/phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md); các dòng “chưa triển khai” ở bản đó là snapshot trước source dang dở đang được rà soát, không là hiện trạng hôm nay.

Codex hiện không cung cấp công cụ Antigravity Interactive Artifact Plan native; mục này là tài liệu review tiếng Việt trong editor, không giả lập artifact hoặc cờ duyệt. **Gate hiện tại: Founder review trước mọi code tiếp.**

<a id="log-0103"></a>

### Phản hồi chất lượng Làng Phép Cộng — 04/10/2026, chờ duyệt thiết kế lại

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Phản hồi chất lượng Làng Phép Cộng — 04/10/2026, chờ duyệt thiết kế lại

Founder yêu cầu lấy minh họa/kéo thả của Rừng làm chuẩn, giữ toàn bộ mini game Rừng, ưu tiên ít trạm có chất lượng. [Bản review chi tiết gameplay Làng Cộng](phases/phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md) đối chiếu đủ 19 trạm hiện có, nguyên nhân đáp án cố định, đề xuất 12 trạm/7 kiểu tương tác, assets/animation/flow từng trạm và reveal mây tản–khóa vỡ. Đây là **đề xuất chờ Founder duyệt**, chưa giảm catalog hoặc đổi source gameplay; phân bổ 111 phía dưới là hiện trạng trước đề xuất. Gate tiếp theo: duyệt mapping/cảnh rồi làm mẫu `av_005`, hoàn thiện Làng Cộng trước đảo tiếp theo. Game Rừng và lịch sử được bảo toàn.

<a id="log-0104"></a>

### Tiếp tục lập kế hoạch sau Phase 2 — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Tiếp tục lập kế hoạch sau Phase 2 — 04/10/2026

**Trình tự Founder điều chỉnh 04/10/2026:** 3.B gameplay đã được triển khai và nối vào Admin nhưng còn chờ Founder test/art QA. Vì Founder chưa có thời gian thử từng game, không đợi nghiệm thu toàn catalog mới dựng đảo. Làm theo từng đảo trọn gói: Làng Phép Cộng trước; hoàn tất mapping 19 node, map/path, mô tả animation mở đảo và animation liên quan, assets, code và bàn giao source; rồi mới sang đảo kế tiếp. Trình tự làm không tự quyết định progression/unlock của trẻ. Plan review tiếng Việt ở [founder-review-plan-2026-10-03.md](phases/phase-03-grade1-expansion/founder-review-plan-2026-10-03.md).

**Cập nhật sau yêu cầu Founder cùng ngày:** Phép Cộng là đảo mở kế sau khi hoàn tất đủ 18 placement hiện hành của Rừng (gồm `nf_018` và boss `nf_010`). Overview xếp trái-sang-phải, trên-xuống-dưới: Rừng ở góc trên trái, Làng Phép Cộng kế bên. Source slice Phép Cộng hiện có đủ 19 placement, path riêng, reveal một lần, 5 profile cộng hiện có, BossRun Sư Tử Vàng 10 lượt, background orchard, badge thưởng riêng và âm thanh chime. Source/API/validator đã nối; Founder vẫn cần xem Canvas, đường nối tile và art một lượt. Xem chi tiết [bản bàn giao đảo Phép Cộng](CHANGELOG.md#docs-migrated-addition-village-delivery).

Bản review chính: [Phase 3 — kế hoạch tiếng Việt và brainstorm placement 04/10/2026](phases/phase-03-grade1-expansion/founder-review-plan-2026-10-03.md). Founder đã chốt khung 110 node ban đầu; sau bổ sung bus Rừng ngày 04/10, scope hiện hành là 111 node trên sáu đảo, 35 hồ sơ catalog draft, thử 33 công thức và layout riêng 03M. Theo chỉ đạo mới, mapping và implementation đi theo từng đảo, bắt đầu Làng Phép Cộng; mỗi đảo gồm map/path và storyboard animation mở đảo trước khi qua đảo kế. Founder QA catalog còn pending nhưng không chặn source đảo đầu. Các bảng 60/66/71 và 64-row là tư liệu lịch sử, không còn là mục tiêu.

<a id="log-0105"></a>

### Gate 3.B — bàn giao toàn kho gameplay, 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Gate 3.B — bàn giao toàn kho gameplay, 04/10/2026

Founder đã yêu cầu triển khai toàn bộ gameplay catalog trong 3.B trước; code hiện có nhưng chất lượng vẫn **implemented-awaiting-Founder-QA**. Chỉ đạo mới cho phép tiếp tục 3.D/3.E khi Founder chưa thử từng game/art: bắt đầu từng đảo một, không đánh dấu phần pending là accepted và không publish trial.

**Hiện có 49 lựa chọn Admin:** 17 preset cũ +18 profile H1–M3 +13 bài tăng cường +boss B10. Catalog lõi35 vẫn giữ; 14 lựa chọn bổ sung là form thử nâng cấp/boss, không phải14 hồ sơ lõi mới. Source đăng ký22 scene gameplay, gồm6 H–M và2 adapter `03EPlus`/`03GPlus`; compiler21 mechanic. Đã có gameplay, validator/chấm điểm, practice v2/fallback, form create/edit và mẫu cho các profile này. Count chọn số sau đánh dấu, compare ít hơn và sort giảm dần bật bằng version2 riêng; marking trace03O giữ contract đã duyệt. **Bổ sung 04/10:** seed Rừng thêm `nf_018` dùng 03M; lần seeding DB kế tiếp sẽ nâng catalog Rừng từ17 lên18 placement. Không đổi 17 preset Admin hay schema.

**Đọc report trước khi review gameplay:** [Report 3.B tiếng Việt](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md). Admin [Tạo game](http://localhost:3000/games/new), bật **Chơi thử bản nháp ngay trong form** hoặc lưu rồi mở saved preview/Chơi mới. Runtime mới nhất được ghi nhận `phase3-v20-chibi-manipulatives`; Web/Game cần đồng bộ. Các asset Phase 3 đã được đăng ký canonical; Founder art/Canvas QA vẫn pending. Không ENV/key/service/dependency/migration mới.

Typecheck Web/Game PASS; đối chiếu tĩnh17 blueprint seed với snapshot không đổi và20 asset key có file thật. Process3000/5174 lắng nghe. Chưa browser/runtime/cloud/mobile QA. L1 match hiện dùng đồ chơi khối mẫu; I2 application hiện chọn độ dài theo yêu cầu; front/behind và màn nhiều token cần Founder xem kỹ. Mapping110, source SGK citations, art riêng từng đảo, pool/ownership/reward boss theo đảo vẫn ở3.D–3.E. C07/C08/C09/C10/C11 phần catalog/DB/publish/region không được xem là đã khép bằng bản gameplay này.

**Trạng thái hiện tại:** source gói 3.D/3.E của **Làng Phép Cộng** đã được nối trong client/API/validator và có tài liệu bàn giao chi tiết. Founder review một lượt toàn đảo vẫn pending; không đánh dấu island accepted trước khi Founder xem Canvas/map/gameplay. Sau lượt review đó, xử lý feedback đảo Cộng rồi mới bắt đầu đảo Trừ. Phần chặng nền bên dưới là lịch sử.

##### Handoff chặng nền trước khi Founder cho phép làm toàn bộ kho — lịch sử

<a id="log-0106"></a>

### Gate 3.B đang triển khai — chặng nền tương thích 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Gate 3.B đang triển khai — chặng nền tương thích 04/10/2026

Đã code chặng đầu, chưa hoàn tất 3.B và chưa nghiệm thu gameplay:

- C01: form sửa giữ số 0, đọc steps boss, giữ payload khi chỉ sửa metadata; bảo toàn trường mở rộng khi sửa field. Mechanic chưa có form bị chặn save thay vì lưu thành count. Chưa thay thế các form legacy bằng form mode mới.
- C02: story `compare_balance` route 03E theo dữ liệu; replay mới dùng descriptor version 2 để tránh nhánh so sánh. Descriptor version 1 và generator legacy vẫn được giữ để tái dựng lượt đã lưu.
- C03: PuzzleGate có contentVersionId, question IDs theo blueprint cloud; retry nhận ID bare/prefixed, giữ ID của thư cũ. Server nhận alias slot đúng mapping, completion đối chiếu câu của đúng practice seed; không sửa history đã lưu.
- C04: generator v2 giữ tập hình allowed/số slot, miền dãy số, dữ liệu và validation boss Admin đồng bộ; normalize kết quả qua compiler, fallback an toàn nếu không sinh được biến thể. Không đổi các recipe seed-specific Forest hoặc boss campaign sang luật 10 câu trong chặng này.
- C10: seed fallback nhận IDs/đáp án nhiều câu của các MG; chưa thay policy catalog DB unavailable/empty.
- Saved Canvas preview: nút Chơi mới dùng generator v2 cho 13 mechanic/17 preset hiện có. Form inline vẫn static; 3.C còn phải hoàn thiện manual catalog/mode mới và form playtest.

Runtime revision: `phase3-v16-legacy-compatible-practice-v2`. Web và Game cần chạy cùng revision, refresh trang preview; production phải phát hành đồng bộ, chưa deploy trong lượt này. Không ENV/service/dependency/migration/asset mới; chỉ reuse scene và asset hiện có. Typecheck Web/Game PASS; chưa chạy runtime test/browser hoặc xác nhận cloud/Founder QA.

Founder manual xem ở `/games/[id]/edit` (sửa tên game có số 0/dữ liệu riêng, kiểm dữ liệu vẫn giữ) và `/games/[id]/preview` (bài gốc rồi Chơi mới, đặc biệt story/dãy số/ghép hình/boss ba bước). Giữ draft khi thử, không publish trial lên tuyến Rừng. Kiểm lại replay/resume descriptor v1 đang lưu và retry thư ghép hình trên Game.

##### Game nâng cấp đầu tiên — 03O / G04, chờ Founder QA

`count_composite` có mode opt-in `markingMode: 'trace'`: bé chạm các đỉnh theo vòng rồi chạm lại đỉnh đầu để khoanh hình đã đếm. Mỗi hình khoanh đúng có màu pastel riêng và hình nhỏ tương ứng trong khay bên phải. Hình mới nổi rõ khoảng 1 giây, rồi giữ màu tô nhẹ; chạm hình trong khay để tập trung xem, chạm lại để thấy tất cả. Khay giữ vị trí hình trong toàn sơ đồ để phân biệt ô nhỏ với hình lớn bao quanh; vuốt/wheel cuộn, không hiện số đếm hoặc hình chưa tìm. Khoanh lại cùng hình để bỏ cả màu tô và viền; chạm đỉnh vừa chọn để lùi nét. Không có bộ đếm tự động, không bắt khoanh đủ trước chọn số và không ghi marking thành attempt sai. Viền dùng math_rope_segment/math_rope_joint hiện có; không tạo asset mới. Dữ liệu không có markingMode giữ toàn bộ cách chơi cũ, kể cả nf017.

Admin `/games/new` và `/games/[id]/edit` → **Thám tử hình ghép** → **Cách tự đánh dấu khi đếm** → **Khoanh hình đã đếm bằng các đỉnh**. Form static preview giữ nguyên; lưu nháp rồi dùng `/games/[id]/preview` để thao tác Canvas và thử Chơi mới. Có thể tắt mode về “Quan sát và chọn số” trong form sửa. Validator/compiler/generator/preview giữ mode qua biến thể; đáp án geometry và question IDs không đổi.

Canonical consumers đã kiểm kê: math_rope_segment, math_rope_joint, icon_star, number_tile/glyphs, shape tokens, wooden_sign, loading_forest_clearing, selected avatar/Nene, pause/close và sparkle. Contract cập nhật ở [03O sidecar](phases/phase-02-admin-platform/mockups/03O-count-composite.prompt.md#phase-3b--g04-đánh-dấu-tự-đếm-04102026). Dùng layout/asset đã có; không thay PNG, không crop mockup.

Manual review: quạt tam giác parts=3 (hình nhỏ và lớn), lưới 2×2 (vuông/hình ghép), pentagon-house; thử khoanh cùng hình hai lần, nét sai, đáp án sai rồi sửa, resize giữa lúc khoanh, bật/tắt reduced motion, chuyển target shape và Chơi mới. Keyboard M chuyển khoanh/chọn đáp án, arrows/Tab chọn đỉnh, Enter/Space chạm, Backspace lùi nét; T vào/ra khay, arrows/Tab chọn hình nhỏ, Enter/Space bật/tắt tập trung. Confirm số 0 khi chọn loại hình không xuất hiện. So lại nf017 chế độ legacy không có thao tác khoanh.

Typecheck Web/Game PASS; chưa runtime/browser/cloud QA. Local đã xác nhận có process lắng nghe ở [Admin](http://localhost:3000/games/new) và [Game](http://localhost:5174/), không mở browser hoặc xác nhận trang đã render. **Gate màn 03O: implemented-awaiting-Founder-QA**. Theo shared workflow/phase-workflow-navigator, nhận feedback và nghiệm thu màn hiện tại trước khi triển khai màn gameplay tiếp theo. Chưa nâng cấp xong toàn bộ 17 preset, chưa dựng H–M hoặc boss mới.

Tiếp theo trong 3.B: tiếp tục pin mechanic/schema/version lịch sử (C07), dựng contract boss theo câu (C05), rồi nâng cấp từng preset và sáu layout H–M theo art/animation/manual QA của từng màn. Chưa tạo placement/đảo ở 3.D–3.E. 35 hồ sơ và 33 dạng bài vẫn là phạm vi chưa hoàn tất; chặng nền không được tính là đã enhance xong 17 game.

<a id="log-0107"></a>

### Founder feedback 03M — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Founder feedback 03M — 04/10/2026

Đã sửa [xe tám cửa, trạm hai khu và tương tác kéo khách](phases/phase-03-grade1-expansion/03m-bus-stop-interaction.md). M3 mẫu: kéo 2 bạn bất kỳ xuống sàn đào rồi kéo bạn chờ trên sàn xanh lên ô trống. Portrait nằm sau vỏ xe và đi cùng xe; cấu hình trên 8 khách dùng chuyển dãy. [Report thủ công](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#03m--xe-buýt-riêng) đã cập nhật, chờ Founder QA.

<a id="log-0108"></a>

### Bổ sung mỹ thuật/cast hiện hành — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Bổ sung mỹ thuật/cast hiện hành — 04/10/2026

M3: trạm trái, xe phải chạy ra phải; nền đường/bụi bánh/engine nhẹ;10NPC mới tạo7hành khách khác loài, giữ mặt qua trạm. J3: bỏ đĩa xanh, bánh kem/kem/sô-cô-la trên bàn và3đồng hồ treo; ăn sáng cũ dùng bánh mì-sữa. B10: chọn1trong5boss ở Admin, mỗi boss4pose thật, blink/phản hồi; chưa gắn campaign island. H2/I/K thêm dây buộc/thước/lịch đúng bối cảnh; A02/S02 nhảy bằng avatar của bé.

Owner: [cast10NPC/5boss](phases/phase-03-grade1-expansion/npc-island-cast.md), [trạm03M](phases/phase-03-grade1-expansion/03m-bus-stop-interaction.md), [audit từng game +manual§9](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#9-rà-soát-mỹ-thuậtbối-cảnh-sau-founder-góp-ý). Runtime v19 là mốc lịch sử của handoff art/cast; v20 là revision mới nhất ở dưới. 49 preset/35 core giữ nguyên; scope node hiện là111 sau bổ sung bus Rừng. Founder Canvas/touch/art QA pending; theo chỉ đạo mới, pending QA không chặn source/map đảo Cộng.

<a id="log-0109"></a>

### Bộ chọn game có ảnh — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Bộ chọn game có ảnh — 04/10/2026

[Contract modal và quy tắc cập nhật ảnh](phases/phase-03-grade1-expansion/admin-game-gallery.md), [hướng dẫn manual§10](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#10-modal-chọn-game-có-ảnh--quy-tắc-cập-nhật-ảnh). 49 card từ default gameplay thật, virtual rows + một generator/cache. Khi game/art/layout/font/default đổi phải invalidate và chụp lại ảnh. Mốc v19 trong contract là lịch sử; revision mới nhất được ghi tại handoff §11 dưới đây. Founder manual ảnh/Canvas/performance pending; QA được tiếp tục ở checkpoint, không chặn source đảo Cộng theo chỉ đạo mới.

Founder feedback loading/card clipping đã sửa source: thumbnail timer loop, lỗi rõ, modal flex/scroll body, skeleton phân biệt active/queued và footer card. Xem [gallery fix/checklist](CHANGELOG.md#log-0178); typecheck PASS, manual QA pending.

Canvas ngoài modal nay unmount/remount + handshake, version riêng và chờ engine destroy; có skeleton/timeout/Mở lại Canvas. [Checklist manual](CHANGELOG.md#log-0179) pending, giữ gate3.B/3.C.

<a id="log-0110"></a>

### Handoff hiện hành — chỉnh art và cache ảnh 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Handoff hiện hành — chỉnh art và cache ảnh 04/10/2026

Runtime `phase3-v20-chibi-manipulatives`:11 asset được generate/gắn canonical cho đĩa/que đếm, que đo, lịch giấy,4 hình khối và nền bãi cỏ. Bàn chỉ giữ hoạt động ăn uống; dấu trừ nhỏ theo nét cộng. L1 cho Admin thử2–4 khối, cấu hình cũ vẫn2; trụ/nón chưa gán nguồn SGK/map. Modal giữ ảnh đã decode qua virtual scroll, không capture lại vì cuộn. [Chi tiết và checklist§11](CHANGELOG.md#log-0210). Game/Web typecheck PASS, Founder manual art/Canvas/scroll pending. Gate3.B/3.C giữ nguyên; chưa mở3.D/3.E.

<a id="log-0111"></a>

### Mobile shell dùng chung — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Mobile shell dùng chung — 04/10/2026

[Luồng link mobile](phases/mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026) đã triển khai sau Founder duyệt: chơi ngay, fullscreen theo capability, Safari toolbar help tùy chọn, không cài trước chơi. Không thay scope đảo/gameplay. Game typecheck/build và check capability/lifecycle PASS; manual iPhone/Android/auth và ảnh gallery mới pending.

<a id="log-0112"></a>

### Gallery — kho ảnh dùng chung, full batch và server notification 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Gallery — kho ảnh dùng chung, full batch và server notification 04/10/2026

Modal load WebP đã lưu trước, không handshake/dựng Canvas nếu đủ ảnh. Phần thiếu tự chụp ngầm và upload vào R2 hiện có (dev fallback disk). **Tạo lại toàn bộ ảnh** tạo backend batch toàn catalog, fresh capture + generation URL mới; worker cấp ứng dụng sống ngoài modal, resume thiếu sau reload. Backend status kiểm file thực tế và phát completion tới Web bằng polling; notification Admin chỉ báo thành công khi server xác nhận đủ. Không yêu cầu Founder mở trang export/import hoặc browser riêng. [Contract/checklist AI](phases/phase-03-grade1-expansion/admin-game-gallery.md#contract-triển-khai-hiện-hành--tự-chụp-tự-lưu-batch-và-thông-báo-server), `pnpm check:template-gallery`. Mock checks PASS; actual ảnh/R2/performance/manual QA pending. Giữ nguyên gate/scope đảo đang thực hiện, không deploy/commit/push.

**Gallery compact cards 04/10/2026:** Card tự cao theo nội dung, bỏ khoảng trống trước footer; virtual rows đo height thật khi resize/filter, giữ đủ mô tả/mã màn và cỡ chữ. Web typecheck PASS; Founder layout/scroll/mobile QA pending. Không đổi ảnh gameplay hoặc cấu hình môi trường.

<a id="log-0113"></a>

### Race catalog và fade bản đồ — 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Race catalog và fade bản đồ — 05/10/2026

Screenshot overview/path chồng alpha: response catalog gọi cancelPathMotion, killTweensOf(pathContainer) destroy tween fade không chạy onComplete/onStop nên khóa input. Hoãn apply catalog tới cuối transition, chỉ giữ response mới nhất; path cancellation không chạm fade đang chạy. Finalizer idempotent kiểm viewEpoch, chốt alpha/visibility và input, resize gọi trước reflow, deadline750ms phục hồi khi tween bị destroy; shutdown bỏ refs chờ. Giữ published snapshot/SWR và mọi blueprint Admin. Test actual WorldMap methods trong Node bao phủ response giữa fade, complete/stop/deadline/resize finalizer/reduced motion/late callback; không browser hoặc ảnh gallery mới. Không sửa UI mini game, Canvas transition manual QA pending.

<a id="log-0114"></a>

### Đường đi riêng theo đảo — Founder 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Đường đi riêng theo đảo — Founder 05/10/2026

Mỗi đảo được có hình dáng path, khoảng cách trạm, nhịp cao độ và bước nhảy riêng để đa dạng theo địa hình. Chỉ component node, bảng tên dưới node `(0,80)`, kích thước, typography, hit area và quy cách mỹ thuật phải đồng nhất theo AGENTS §22. Không ép toàn bộ map dùng bước ngang 260px của Rừng.

Làng Phép Cộng hiện dùng `REGION_PATH_CONFIGS.addition_village`: trạm đầu x=270, bước ngang290px, nhịp y ở canvas cao1080 là `[680,620,710,580,670,590,460,580,470,360,690,580,700]`, lặp theo catalog và co theo chiều cao; đuôi cuộn300px. `layoutPath(catalog,height,regionId)` và `pathWidth(levels,regionId)` cùng chọn cấu hình vùng khi vào đảo, resize hoặc revalidate catalog. Bé vẫn nhảy tới đúng tọa độ node bằng hop component chung, có reduced motion. Giữ catalog/revision/placement Admin hiện hành; sửa đường đi không thay nội dung game hay đáp án.

Reuse toàn bộ asset hiện có; không ENV, key, schema hoặc migration mới. Founder manual QA hình dáng đường đi, khoảng cách, cuộn cuối tuyến, resize và bước nhảy còn pending. Gallery fingerprint tự invalidation theo source Game; không tự browser capture.

**Verification lượt sửa path 05/10:** Game typecheck, `node scripts/check-campaign-resume.cjs` (vào Cộng đúng tọa độ riêng, resize giữ bước ngang, tail vùng, catalog/fade/resume) và `pnpm check:template-gallery` PASS. `pnpm check:addition-village` qua model/replay/validator/asset bounds rồi FAIL tại harness gameplay `Unknown asset fruit_transfer_arrow` (`scripts/check-addition-village.ts:117`), chưa tới check layout cuối file; không tuyên bố toàn suite PASS. Không đổi payload/default/revision Admin hoặc gameplay preview; không chụp ảnh mới. Canvas/path/thumbnail thực tế còn Founder QA pending.

<a id="log-0115"></a>

### Review chuyển táo bất kỳ, mũi tên và vật — Founder 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Review chuyển táo bất kỳ, mũi tên và vật — Founder 05/10/2026

S05 “Giảm bớt hàng trên xe” và A06 biểu thức đầy đủ `journeyVersion:2` (++/--/+-/-+) dùng legacyJourney. Trước chỉ quả cuối có gesture; nay mọi quả của nguồn theo phép toán đều có drag/tap-select, khóa trong animation để mỗi lần commit đúng một vật, giữ thứ tự hai bước và chấm kết quả cuối. Xe trừ → khay trái; cộng khay trái → xe. Picnic/festival cùng renderer chỉ hướng bàn → giỏ nhận khi trừ và nguồn → bàn khi cộng. Không đổi immutable Admin payload/ID/version; sửa runtime/asset áp dụng cùng Admin preview, form mô tả A06/S05 đồng bộ. av_015 mặc định vẫn hai lượt làm quen, không ép sang biểu thức tổ hợp.

Cue dưới biểu thức bỏ số bước và mathSign, thay mũi tên + tokenAsset thực tế phía trên (táo/cà rốt/berry/cookie tùy Admin chọn). Màn harvest và lượt cộng thiếu-kết-quả kéo từng vật dùng chung cue. Kiểm kho shared/Phase1 không có mũi tên production phù hợp; generate mới asset canonical fruit_transfer_arrow (PNG RGBA2172×724, content1914×613), viền nâu/wood Chibi, dùng flipX cho hướng trái. Lưu original unchanged, prompt sidecar và manifest; không trích ảnh review/mockup. Normal/reduced motion giữ hướng/vật.

Tests kiểm mỗi quả nguồn đều movable, chọn quả đầu/giữa/cuối, hướng cue ở cả4 tổ hợp dấu, đúng token, không số bước dưới cue, số lượng cuối, accepted socket và fruit chạy cùng xe; kiểm file thật/frame/preload. Runtime visual fingerprint đổi invalidate gallery, trực tiếp A06/S05 và mẫu source-transfer; chưa capture/upload/duyệt ảnh mới do browser QA do Founder làm. Không ENV/key/schema/migration mới.

<a id="log-0116"></a>

### Review số lượng trên mũi tên — Founder 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Review số lượng trên mũi tên — Founder 05/10/2026

**Verification review cue:** Game typecheck, `check:addition-village`, `check:teacher-forms`, `check:template-gallery` PASS. Regression kéo qua cả ++/--/+-/-+ kiểm số cue đúng toán hạng hiện tại, giữ số trong lượt và fade chỉ sau quả cuối của lượt; compiler/đáp án/form metadata giữ parity. Thay đổi renderer chung không tạo revision nội dung Admin mới. Actual Admin preview/client và ảnh gallery A06/S05 chưa kiểm browser, Founder QA pending.

<a id="log-0117"></a>

### Popup mừng chinh phục đảo — Founder 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Popup mừng chinh phục đảo — Founder 05/10/2026

Sửa phản hồi iPhone: điều kiện boss cũ bỏ sót `review_manifest`/`03GPlus` từ Admin. Đã nhận theo placement/policy và giữ actor gameplay đúng; regression Victory qua route mới, riêng từng hồ sơ/nhân vật, roster và sync PASS. Không reset hồ sơ đã pass, không sửa toán/reward/revision. Typecheck/gallery và iPhone first-clear manual QA xem contract popup.

Đã triển khai overlay cuối reward trong VictoryScene dùng chung Rừng/Cộng; cờ firstCompletion và claim child/lớp/region chặn replay/duplicate/resize, đúng boss identity, có hai pose vỗ tay mới, khung Chibi và âm gốc. CTA về overview, giữ reveal/progression đã duyệt. Grade metadata nạp từ Admin/API; không đổi math/revision/reward hay mở đảo chưa có runtime. [Thiết kế và contract triển khai](phases/phase-03-grade1-expansion/island-clear-celebration.md) là nguồn cho đảo sau. Regression Node actual Victory/modal, typecheck, gallery và island/campaign checks; Canvas/audio/mobile/ảnh thật pending Founder. Không ENV/key/migration/browser/Git write.

<a id="log-0118"></a>

### Bài thiếu số hai bước trong giỏ — Founder 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

#### Bài thiếu số hai bước trong giỏ — Founder 05/10/2026

**Verification thiếu số hai bước:** Game/Web typecheck, `check:addition-village`, `check:teacher-forms`, `check:template-gallery` PASS. Renderer regression64 tổ hợp (2 profile ×4 dấu ×4 ô trống ×normal/reduced), một basket/socket, lượng trung gian/cuối, answer gate, wrong scoring, replay/resize và practice; form chọn/lưu metadata/operator/blank và compiler đáp án parity PASS. Chưa kiểm preview/API revision mới hoặc ảnh thực tế; không tạo/publish instance Admin hay thay placement. Founder manual QA pending.

05/10/2026 preview checks: Game/Web typecheck, Game production build, check:region-map-authoring (simulation states/hidden guards), check:region-map-publication và check:template-gallery PASS; DB/mock contract khác với actual Founder Canvas/device/gallery QA pending. Native seam v4 FAIL; chưa sửa pixel bằng script hoặc publish DB.

Verification v5,05/10/2026: seam manifest SHA256 + RGB edges0 PASS; script rerun identical output/source unchanged PASS; Game/Web typecheck, Game production build, authoring/publication/snapshot/gallery checks PASS. HTTP local asset v5=200 image/png; public Sông=200/database/releasedfalse/0levels; Cộng=200/database/15levels. DB/network checks mocked; actual Canvas/mobile/gallery Founder QA pending. Không authenticated save/publish hoặc mở Sông.

<a id="log-0119"></a>

### Handoff hiện tại — 02/10/2026

Nguồn: `docs/phases/phase-02-admin-platform/README.md`

#### Handoff hiện tại — 02/10/2026

**Gameplay integration 03/10/2026:** MG-01–07 đã được tích hợp vào Forest campaign theo [gameplay refactor plan](phases/phase-01-mvp-client/gameplay-refactor-plan-review.md). Admin `/games/new` lưu defaults/chỉnh sửa `campaignConfig` theo blueprint revision; `learning/catalog` đưa config về Phaser; schema thêm run-completion ledger và campaign config JSONB. `seed-phase2-content.mjs` đồng bộ 17 Forest placements. Source typecheck PASS; trước release cần `pnpm db:migrate`, `pnpm db:seed:phase2`, deploy đồng bộ Web/Game và Founder manual QA. Không có ENV mới; migration/seed/production chưa chạy.

**Builder Canvas preview + create error diagnostics (03/10/2026):** `/games/new` và `/games/[id]/edit` nay hiển thị Phaser Canvas cạnh form, cập nhật từ config nháp đã compile phía server và khóa input chơi; preview và save dùng cùng dữ liệu form và cùng compiler. Preview session lấy GAME_ORIGIN từ API có session Admin; không ghi draft, answer, progress hay publish. Create API nay phân biệt mã lỗi schema migration thiếu (`ADMIN_SCHEMA_OUT_OF_DATE`), catalog/seed lệch và xung đột placement thay vì trả mỗi “Failed to create game”. Không đọc ENV, chạy migration, seed, browser hoặc DB thật trong lượt này. Lỗi trong ảnh có khả năng liên quan rollout gameplay mới vì schema/config mới yêu cầu migration và seed; nguyên nhân môi trường chỉ được xác nhận khi retry bằng backend đã cập nhật và đọc mã lỗi trả về. Web typecheck/build và Founder manual Canvas QA cần hoàn tất trước nghiệm thu.

> **Handoff đã cập nhật 03/10/2026:** trạng thái MG-01–07 trong các ghi chú lịch sử bên dưới được thay bằng mục mới nhất [báo cáo hoàn tất plan](phases/phase-02-admin-platform/seven-new-mini-games-plan.md#18-rà-soát-hoàn-tất-plan-7-mini-game-03102026). Cả bảy mẫu đã có triển khai source và đang `implemented-awaiting-Founder-QA`; typecheck không thay thế nghiệm thu.

**Audio — quyết định hiện hành 02/10/2026:** Founder giữ default browser/Web Speech tùy thiết bị để ưu tiên phản hồi ngay; tiếng Việt natural đồng thời phản hồi tức thì chưa giải được. [AUDIO-001 OPEN](phases/phase-02-admin-platform/open-issues.md#audio-001), không chặn UI. Trang `/settings/voice` đã dựng tạm, nằm trong scope làm đẹp; không tự đổi/publish policy DB. Quyết định này thay policy ưu tiên VieNeu/Edge trước đây; source default browser ON/Edge OFF, deployment chưa xác minh.

**Admin UI redesign — triển khai 02/10:** [Báo cáo UI và audit](CHANGELOG.md#log-0077), [plan đã triển khai](phases/phase-02-admin-platform/admin-ui-redesign-plan.md). Đã mở Tailwind scan toàn src, scope CSS Admin, làm lại shell/login, sáu phân hệ/audio/dialog và alias URL cũ. Chờ Founder manual QA. Canvas/publish, real upload/OCR/purge worker, MFA/capability và exam adapter đã code; xem runtime-integration-report.md. Lỗi start preview 503 được sửa bằng read-only ticket; lỗi khởi tạo Phaser sửa bằng init lifecycle hook. Notice/badge colors đã sửa Tailwind class scan trên toàn Admin; acceptance/publish vẫn cần MFA. Xem [issue backlog](phases/phase-02-admin-platform/open-issues.md), không dùng build PASS để đóng các gate này.

**Mobile/voice — lịch sử triển khai 01/10/2026, policy audio được thay bởi quyết định 02/10 ở trên:** [Plan chuyển màn & voice động](phases/phase-02-admin-platform/mobile-transition-vietnamese-voice-plan.md) đã được phê duyệt triển khai. Đã code Edge TTS tùy chọn → browser Web Speech fallback, dynamic exact-text/cache, Web Admin `/settings/voice` và giảm tải map views/handoff. [Báo cáo, số đo và phần cần Founder manual QA/deploy](CHANGELOG.md#log-0076). Giữ nguyên trạng thái nghiệm thu phase/gói performance trước đó; không tự chuyển Phase1 DONE hoặc claim mobile đã đạt FPS.

**Founder xác nhận Phase 1 DONE. Phase 2 có source Admin/backend và build/typecheck PASS; chưa nghiệm thu toàn bộ chức năng hoặc production integration.**

- **Gói 2.1 — Screen delta, contracts & mockups:** **HOÀN THÀNH**. Interactive Artifact Plan, Screen Inventory (`screen-inventory.md`), và 5 Design Manifest & Prompt Sidecars trong `mockups/`.
- **Gói 2.2 — Resource/asset audit & fixtures:** **HOÀN THÀNH**. `asset-resource-matrix.md` và fixtures kiểm thử (`fixtures/grade1-sample-exam.json`).
- **Gói 2.3A — Backend Foundation & CSDL:** **HOÀN THÀNH**. Schema 18 bảng mở rộng trong `apps/web/src/lib/schema.sql`, script seed idempotent `seed-phase2-content.mjs`, module `admin-auth.ts` và route `/api/admin/session`.
- **Gói 2.3B — Manual Bank, Catalog & Preview:** **PARTIAL**. Giao diện Admin Shell, Game Bank CRUD, Form Tạo Game Thủ Công (`/games/new`), API `/api/learning/catalog`, Cây kỹ năng SGK (`/curriculum`), và trang dữ liệu preview (`/games/[id]/preview`); Canvas sandbox/acceptance và server publish gate đã code; Founder QA pending.
- **Gói 2.3C — AI Ingestion Pipeline & Cloudflare R2 Purge:** **IMPLEMENTED — integration QA pending**. Trang Tải lên (`/documents/upload`), Split-View Rà soát OCR (`/documents/[jobId]/review`), Chốt duyệt fixture (Screen 16D); OCR/source review thật và verified R2 purge worker đã code; credentials/worker/QA môi trường thật pending.
- **Gói 2.3D — Learners & Exam Admin:** **HOÀN THÀNH**. Trang Quản lý học viên Read-only (`/users`), Soạn & Phát đề thi (`/exams`, `/exams/new`) với cơ chế Broadcast All & Targeted.
- **Gói 2.4 — Player inbox & Exam Path:** UI và owned inbox đã có; **đã có adapter pinned payload và API run/response; Founder QA pending**. Scene chưa opt-in `acceptsExamContext` bị chặn; completion thiếu proof trả 409, không cấp thưởng giả hoặc ghi tiến độ campaign.
- **Gói 2.5 — Verification & Production Readiness:** build/typecheck, Phase 1 regression và fixture security PASS; Founder manual QA/OAuth/cookie/OCR/R2 integration vẫn cần nghiệm thu. Các nhãn HOÀN THÀNH mô tả source deliverables, không chứng minh E2E production; MFA/capabilities còn AUTH-001.

**Release fixes:** Inbox và completion enforce session/origin/ownership; reward một lần theo persisted proof, bảo toàn ví và tủ đồ; xóa hồ sơ dọn exam FK. API URL/proxy, exact-origin CORS, production cookie và dynamic/no-store đã bổ sung. [Report](CHANGELOG.md#log-0079) ghi evidence và giới hạn; không suy ra toàn Phase 2 production-ready từ build.

<a id="log-0120"></a>

### Current status — Founder acceptance 01/10/2026

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### Current status — Founder acceptance 01/10/2026

**Baseline Phase 1 accepted 01/10/2026. Gameplay expansion authorized 03/10/2026, bus added 04/10/2026:** sau nghiệm thu baseline, Founder duyệt refactor gameplay Rừng Số Học. Seed hiện có 18 placements (`nf_001–nf_009`, `nf_011–nf_017`, `nf_018` xe buýt, `nf_010` boss cuối); mọi game thường dùng chu kỳ 3 lượt/3 sồi/0 sao. Xem [implementation plan and status](phases/phase-01-mvp-client/gameplay-refactor-plan-review.md). Không mở lại các phần map/tủ đồ đã accepted.

**00A feature delta 04/10/2026:** Theo yêu cầu mới, landing có huy hiệu Tác giả và modal giới thiệu dùng Chibi chuyển động. Implementation đã xong, nhưng visual/gameplay acceptance của phần delta đang chờ Founder; các màn khác vẫn giữ baseline accepted.

**00A sửa chữ modal 04/10/2026:** Đã hạ khối tiêu đề/lời giới thiệu/email vào vùng mặt gỗ, đo chiều cao và thu vừa khung cả khi resize. Giữ nguyên nội dung/asset; Founder manual QA pending. Chi tiết tại [sidecar 00A](phases/phase-01-mvp-client/mockups/00A_home_landing.prompt.md).

**00A sửa click đóng modal 04/10/2026:** Chuyển hitbox từ image đã scale sang container 100×100 bao phủ toàn icon 76×76, giữ vị trí chuẩn và pointerup. Game typecheck PASS; Founder manual kiểm tâm/mép icon và sau resize pending. Không ảnh hưởng gameplay gallery; xem [sidecar 00A](phases/phase-01-mvp-client/mockups/00A_home_landing.prompt.md).

Closet contract: 4 SKUs/giá/slots/explicit ON-OFF và ordered retry, 48 hero/angle/item fits, canonical cat_headband v2, same-identity Miu headgear OFF restore. Check closet-loop và learning-ledger chạy lại PASS trong lượt rà 01/10; no browser opened. [Phase2 closet impact](phases/phase-02-admin-platform/implementation-plan.md#35-kho-đồ-impact-audit-từ-source-done) bảo vệ cùng wallet/inventory/equipment khi grant exam.

**Evidence rule:** DONE là xác nhận sản phẩm từ Founder; không biến thành log OAuth/Neon/TTS/service/device tests chưa chạy ở task docs. Nhật ký tiến trình/pending dưới đây giữ để truy vết và đã được mốc DONE này thay thế; không dùng chúng làm gate hiện hành. Next phase: [Phase2 plan](phases/phase-02-admin-platform/README.md), draft artifact/contracts review 2.1.

**Gameplay refactor status 03/10/2026:** Seven story-led mini-games are integrated into the ordered forest seed. The initial cycle has three plays and grants 3 acorns after play three; each later replay cycle has three plays and grants 1 acorn after play three. Plays one and two automatically open the next variant without an intermediate result/chest screen. Wrong answers stay on the same question, attempts feed one mailbox entry per question/run, and the answer hint is tappable after the configured fifth miss. A new boss run picks ten distinct forest levels and orders them by difficulty. Admin blueprint revisions carry editable `campaignConfig`; migration is pending. Code typecheck passed; Founder manual gameplay/UI QA and database migration are pending.

**Boss presentation update:** Boss entry now introduces the configured island boss and shows the number of required rounds as themed objects (10 forest logs for the Forest Spirit). The matching boss and remaining logs stay visible in each round. The first forest-boss badge flies from the reward chest into the selected child avatar. Founder manual visual/gameplay QA is pending.

**Bổ sung xe buýt vào Rừng — 04/10/2026:** Founder yêu cầu đặt `nf_018` dùng game xe buýt nhiều trạm `03M` sau `nf_017` và ngay trước `nf_010`. Rừng có 18 placements (17 game thường + boss); lượt boss chọn ngẫu nhiên 10 game thường nên có thể lấy xe buýt. Seed dùng preset tuyến M3 và tái sử dụng renderer, sinh biến thể, reward, asset và BossRun đang có. DB catalog cần refresh; không thêm màn, asset, ENV hay schema. Xem phần bổ sung theo ngày trong [gameplay-refactor-plan-review.md](phases/phase-01-mvp-client/gameplay-refactor-plan-review.md).

**Transition + answer uniqueness follow-up (03/10/2026):** the first snapshot-buffer fix did not prevent the renderer's per-camera background fill. Scene handoff now uses a static Canvas snapshot overlay above the game canvas until the destination's first rendered frame; resize/fullscreen only repositions the overlay. Number-bearing options are unique for 03N/03R/03S, including regenerated practice rounds. See [Phase 2 current implementation notes](phases/phase-02-admin-platform/README.md).

**Review Founder 01/10/2026:** [Plan và tiến độ 12 phản hồi](phases/phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026) đã triển khai để manual review: branding, vương quốc landing, tối đa 3 hồ sơ độc lập, tủ đồ/cài đặt, sửa layout/summary/cờ/sao/mây, khung yêu cầu ON, auto hints OFF và Chơi mới deterministic cho 10 trạm. Ba model MVP/9 khóa giữ nguyên. Client/API/schema đã sửa; OAuth/Neon thật và visual acceptance còn chờ. Không tự mở browser.

> **Scope nhân vật Phase 1 — Founder xác nhận 01/10/2026:** Chỉ `chibi_bo_superman`, `chibi_miu_cat`, `chibi_dino` được chọn. Hoàn thiện asset/action mà các màn thực sự cần cho cả 3; 9 ID còn lại trong catalog 12 nhân vật hiển thị khóa/Sắp ra mắt và chưa generate/unlock ở Phase 1. Catalog identity 12 nhân vật được giữ cho giai đoạn sau. Mọi checklist “đủ 12” dưới đây phải được hiểu theo scope này, không phải điều kiện hoàn tất MVP.

**Accepted baseline:** complete **23 client screen/state IDs**, including `00C`, with 10 prebuilt Grade 1 entries. The approved post-acceptance gameplay expansion adds seven map stations and boss orchestration without redesigning unrelated screens. IDs are not a count of separate Phaser scenes; `02` has two sequential views.

<a id="log-0121"></a>

### Region Level Path — 01/10/2026

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

##### Region Level Path — 01/10/2026

Founder yêu cầu review/sửa plan và thực hiện tương tác node/actor. Xem [plan đã chỉnh, asset audit và giới hạn gameplay](phases/phase-01-mvp-client/02-region-path-interaction-plan.md). Grounding, token hop, node access/focus, tap-vuốt, resize/back/shutdown và reduced-motion đã triển khai. Kiểm tra hành vi qua `node scripts/check-region-path.cjs`; manual review tại `http://localhost:5174/?scene=02_path`. Trạng thái: `implemented-awaiting-Founder-QA`. Gameplay 03 đã được nối tiếp trong mốc dưới đây; các mechanic khác và bộ pose 3 hero MVP vẫn chưa hoàn tất; không xem node selection là chơi xong hoặc là progress unlock.

<a id="log-0122"></a>

### Counting loop 03 → 04 — 01/10/2026

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### Counting loop 03 → 04 — 01/10/2026

- **Accepted by Founder 01/10/2026:** `nf_001` counts exactly four apples; `nf_002` counts seven acorns. Each token counts once, number sprites/voice update, hint after 3 seconds, then actual result → stars/chest/reward → path or replay. Locked URL entry does not unlock levels.
- **Assets before code:** audited mockups/spec/shared registry; generated only missing counted apple, ten-digit atlas, three canonical celebrate poses and four-frame chest atlas. Independent originals, exact prompts, alpha/content frames and foot anchors registered in shared storage. Interior forest, UI, Nene, apple/acorn/FX reuse canonical IDs across 03/04 and Phase 3. No mockup pixels used.
- **Character continuity:** runtime uses `chosenAvatarId` for all three currently selectable heroes. Celebration returns to that hero's idle; Nene returns to idle. Action coverage for the 3 MVP heroes remains open; 9 other catalog identities stay locked and deferred.
- **Reward policy for this mechanic:** all-correct counting gives 3 stars and 30 acorns on first completion, following Master Plan all-correct and inventory 04. Active duration/hints are recorded; this counting loop does not penalize slow counting. Existing seed timing thresholds are retained, not claimed as implemented grading. Replay records an attempt but awards zero additional acorns/stars. This guard is client-side, not a production server reward ledger.
- **Checks:** game TypeScript/build, region-path regression and `node scripts/check-counting-loop.cjs` PASS. Fixtures cover duplicate taps, both seeds, all three heroes, reward replay, locked entry, actual result and return focus. HTTP dev entry returns 200. No browser/visual QA performed.
- **Review:** [four apples](http://localhost:5174/?scene=03&level=nf_001), or enter the first node from [Region Path](http://localhost:5174/?scene=02_path). After completion, continue to the second node (seven acorns); direct locked URLs stay locked. Check touch/voice/resize/reduced-motion and chest alignment manually.
- **Historical next gate at this earlier milestone:** combined review/service integration; superseded by Founder Phase1 DONE. Current next work Phase2 2.1 review; nine future avatars remain locked.

<a id="log-0123"></a>

### Puzzle gate 03F → 04 / 04B — 01/10/2026

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### Puzzle gate 03F → 04 / 04B — 01/10/2026

- 03/04 counting accepted by Founder; continuation authorized. [03F delivery contract](phases/phase-01-mvp-client/03F-puzzle-gate-delivery.md) records asset audit and seed mapping.
- **03F baseline accepted; shared pause/hint extension awaiting combined QA:** nf_003 uses four separate shape choices and two seed-defined sockets. Drag with one pointer, under-50px fit, select-then-tap and 1–4 / arrows / Enter alternative; explicit focus, matched shapes, sparse sparkles, Nene wave/think. Wrong/no-target returns gently. Both leaves reuse one mirrored canonical sprite and open independently.
- **04B implemented for the puzzle adapter:** real first-answer outcomes for this run, three cognitive rows (other levels show unplayed), illustrated wrong slots, retry only those IDs, correct slots prefilled. Wrong-run summary gives no completion/reward; clean retry yields normal 04 with first completion reward, while retry question completions grant 5 acorns to motivate diligence (no duplicate stars/unlock). Summary validates child/hero/blueprint/queue, no mock result. Other mechanics' summary adapters remain outstanding.
- Generated eight canonical originals with exact prompt sidecars: gate, four shape tokens, two sockets, Nene think; then generated only 04B's missing branch symbol after 03F code. Forest/hero/plates/parchment/leaf/star/FX reused; no mockup extraction. Assets and frame metadata registered for Phase 3 reuse.
- Typecheck and `node scripts/check-puzzle-loop.cjs` PASS (also runs counting regression); headless tests cover locks, invalid mapping/queues, wrong-only retry, all three heroes, single pointer, outside drops, duplicates, resize model retention, replay idempotence and reduced-motion. No browser testing; visual/voice/touch experience still needs Founder QA.
- [Review nf_003](http://localhost:5174/?scene=03F&level=nf_003), respecting progress locks: finish both counting nodes first. Deliberately put triangle into a socket, resolve targets, then check 04B retry only the wrong slot. Server remains port 5174. Next seeded dependency after review: **03C / nf_004**, shared later by nf_007.
- Remaining phase scope stays open; 3 MVP hero action coverage, recorded TTS, production auth/persistence and the full 23-ID acceptance matrix are not completed by this gate.

<a id="log-0124"></a>

### Founder batch continuation — 01/10/2026

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### Founder batch continuation — 01/10/2026

Founder accepted 03F/04B and explicitly requested one continuous pass through remaining Phase 1, reviewing the combined result afterward. This session overrides the intermediate manual-acceptance stop: retain per-screen spec → asset audit/generate/review → code/run/check, then advance without waiting for each review. New screens remain implemented-awaiting-Founder-QA until final manual review. No autonomous browser permission granted. Existing approved art/identity remains canonical.

##### Batch progress — 01/10/2026

- 03C: shared balance parts, berry/carrot/math signs mới; scene nf_004/nf_007, result/retry chung. Headless checks và game build PASS; Founder visual QA gom cuối lượt.
- 03A: shared basket + white rabbit NPC mới, reuse apple/carrot/math signs; nf_005/nf_006 drag hoặc tap-place, chỉ mở trả lời khi thao tác đủ. Headless checks PASS.
- 03B: đang tạo stone landing strip + jump/land cho ba hero đã có. Các hero còn lại/action coverage vẫn chưa hoàn tất.
- API: phiên gia đình thật, Postgres profile/event/reward ledger; thêm db:migrate. Chưa có credentials thật để xác minh Google/Neon. Client đang bổ sung history/IndexedDB và completion sync.
- Mâu thuẫn catalog 03G đã sửa: Phase 1 nf_010 là Thần Rừng Cổ Thụ theo inventory; Gấu là NPC 03E.

- 03B implemented: nf_008, independent stream, stone v2 (v1 rejected for realistic texture), chosen-hero jump/land; headless and build PASS.
- 03E implemented: nf_009 original seed unchanged, adapter supplies 4+5 pears story, shared bear/hedgehog/pear/tile/socket, real result/retry; headless PASS.
- 03G current asset gap job: leaf-bearded tree spirit atlas, log, mushroom, forest badge.
- `node scripts/check-learning-ledger.cjs` PASS for ten seed proofs, child ownership checks, wrong-only retry and legacy event history excluded from reward proof. Real Postgres/OAuth remains unverified without configuration.

<a id="log-0125"></a>

### 05 — Real-history mailbox, 01/10/2026

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### 05 — Real-history mailbox, 01/10/2026

Independent mailbox/letter frames and encourage poses for all 3 MVP heroes are registered and integrated. Map mailbox opens 05; actual first-attempt failures become letters routing to original seed/question IDs. Same-run correction retains the letter; a fresh clean retry clears it. Empty mailbox and nf_008 nonreward sorting practice are real states. `node scripts/check-quest-loop.cjs` and game typecheck pass, no browser test. Accepted quest rewards 60 acorns once per actual failed-question letter: first clear includes base 30 plus bonus 30, an already-cleared level gives quest 60 and no new stars. Local ledger and server proof/key uniqueness prevent duplicate payout. Next asset consumer: 06 closet, then journal/settings/pause/status and the 3-hero action coverage audit.

**06 closet implementation (01/10/2026):** Independent attic/pedestal, 4 wearable angle families and turn poses for all 3 MVP heroes. Canvas preview/undo, four-angle swipe/keyboard, purchase/equip and per-slot ownership work; prices are central runtime data (hat 30 acorns, Dino bag 60 acorns, wings 6 stars, cat headband 3 stars). Atomic server purchase debits its own balance, preserves progress and rejects unowned/insufficient purchases; offline intents are persisted. Headless closet checks and game typecheck pass. Founder visual fit review and real Neon/auth checks remain pending.

**06 Founder feedback correction (01/10/2026):** Owned items now have ON/OFF switches and Mặc vào/Tháo ra; explicit `unequip` propagates local/offline/server without spending balances or removing ownership. Shared registry holds per-hero/per-angle head/back sockets, item pivots/frame/layer/width ratio and pair overrides (including Miu side headband); unknown rig fails safely instead of using Bo. Repaired complete production silhouette frames for wings/hat/bag; replaced long hoop headband with independent shallow-arch `cat_headband-v2.png`, canonical ID retained and v1 preserved. New independently generated `closet_item_tray` normal/mint-selected states replace stretched avatar cards and baked top star. Existing room/pedestal/currency/controls reused. `check-closet-loop.cjs` covers 48 fits, cold-load, slots, preview, balances, ordered offline ON/OFF and lost-response retries; `check-closet-assets.py` checks 16 complete silhouettes/no neighbor bleed and RGBA tray. Static production composites were inspected and fit adjusted; no browser opened. Review [06](http://localhost:5174/?scene=06), all three heroes/four angles, touch toggles and reduced-motion. **Implemented-awaiting-Founder-QA**; 9 deferred identities require their own accepted fit/art matrix before unlock, not claimed ready for all 12. See the [06 contract](phases/phase-01-mvp-client/03-client-ui-animation.md).

Miu fit follow-up: same-identity `chibi_miu_cat_closet_headgear` supplies four bare-crown poses only while trying/wearing head items, preventing native baked ears from doubling the new headband or poking through hats. OFF/undo restores default Miu; selected ID is unchanged. Exact edit prompt/provenance saved beside PNG; tests cover variant cold load, four-angle item fits, default restoration and complete alpha frames. Final game typecheck/build and closet/PNG checks PASS; Phase 1 headless suite also PASS before this additive variant, real browser/Neon/auth QA pending.

**01 scoped completion (01/10/2026):** 3 selectable canonical heroes + all 9 locked catalog IDs, six cards per page; independent blink/greet strips for each MVP hero preserve approved identity. Nameplates reuse canonical PNG art, model frames keep aspect ratio and feet anchored; duplicate start and stale-page blink callbacks are guarded. `node scripts/check-character-selection.cjs` and game typecheck pass; Founder visual QA pending.

**07 journal implementation (01/10/2026):** Chosen hero, nickname, real currency/badge, actual weekly active duration and first-attempt cognitive-level outcomes; paged original wrong-question retry, no fake chart or mastery percentage. Independent book/cover/page-turn assets; avatar frame reuses canonical selection card. Map avatar opens journal. IndexedDB now separately retains attempts and pending acknowledgements, while owned cloud history has a session-protected read endpoint. Headless journal checks and game typecheck pass; visual/cloud QA pending.

<a id="log-0126"></a>

### Delivered baseline — Founder accepted 01/10/2026

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### Delivered baseline — Founder accepted 01/10/2026

All 23 IDs are registered; Founder subsequently confirmed Phase1 DONE and map/closet fixed. Source/headless evidence is retained; no browser was opened by the agent. Below table now distinguishes product acceptance from historical service checks.

| Screen / state | Runtime delivered | Validation / review |
|---|---|---|
| 00A / 00C | Approved landing/loading, Nene blink; loading required-file retry retained | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 00B | Real Better Auth Google session/profile, guest mode | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 01 | Bo/Miu/Dino only, nine named locked cards; six-card pages, selected hero blink/greet | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 02 | Separate overview and scrollable forest path, chosen hero, canonical look/turn and jump poses; mailbox, closet, journal, family entries | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 03 / 03A–03C / 03E–03G | All ten seed levels mapped to actual interactions; selected hero think/celebrate/gentle feedback, no fake answer outcomes | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 03D | Ascending egg practice from nf_008.fullSequence | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 04 / 04B | Actual reward and three gentle cognitive levels; retry only actual incorrect question IDs | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 05 | Actual failed letters, exact-question retry, one accepted quest pays 60 acorns | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 06 | Independent attic/pedestal, all three heroes/four-angle sockets, four wearables, wooden trays, preview/undo, actual purchase/equip/unequip | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 07 | Chosen hero, real week duration, first outcomes at three cognitive levels, paged wrong-question groups | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 08 | Fresh matching parent session before Fast-track; failed save keeps prior setting; local audio/reduced-motion preferences | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 18 | Owning gameplay scene/input paused; three volume sliders, reduced motion, resume, confirmed exit | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 20B | Nonblocking courier + local/sync/done states from actual queue/API/network | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 20C | Speaker-off indicator; canonical Nene quiet-help and static hand hint after 3s; required-asset safe retry | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 20D | Corner key notice, parent recovery modal; cancel/renew resumes paused child and retains ledger | Accepted by Founder 01/10/2026; prior source/headless evidence retained |

Canonical reuse: 08 toggle track/knob/speaker/motion leaf reused by 18; attic context reused by 06/07/08; avatar card/nameplate, forest clearing, buttons, math symbols, reward icons and Nene reused by IDs. Hero `encourage` also supplies gentle try-again and 04B; `closet_turn` left/right supplies map look, `jump_land` supplies map/03B hops. Nine deferred identities have no generated runtime action pack. Standalone envelope variants are unused; 20B reuses the letter-tray frame. Audio on/off now share one canonical two-state atlas across 08/18/20C. Production alpha metadata was inspected; RGB outside silhouettes is transparent.

PWA: production revision cache stores shell, bundled game/seed code and licensed local fonts. Entering 02 warms reusable production art plus selected hero actions; never bulk-load all art during 00C. `offlinePack.ready` is true only when all requested files are cached. APIs/auth remain network-only. Full ten-level offline travel needs the warm pack completed while online; missing required art keeps its safe retry screen. Guest and offline attempts persist through IndexedDB + localStorage; acknowledged events remain in history, unacknowledged events remain queued.

OAuth: a valid refreshed session resumes the paused scene without navigation. Starting Google OAuth navigates to the provider; this retains the local profile, awards and event queue, then callback hydration resumes sync. This provider step is not an in-canvas Google login. No real OAuth/Neon/Cloud TTS success is claimed until configured. Existing runtime voice uses Web Speech and static visual help; recorded MP3 delivery is still pending its key.

| Device review | State | What Founder checks |
|---|---|---|
| Phone landscape 667×375 / 932×430 | Manual pending | Readability/hitboxes, no overlap, drag/tap, book/closet fit, menu sliders |
| Phone portrait | Manual pending | Orientation guard; rotate restores ongoing session |
| Tablet landscape | Manual pending | Full flow, chosen hero, reduced motion, page/pose transitions |
| Desktop 1366×768 / 1920×1080 | Manual pending | Mouse/keyboard, all ten levels, wrong-only retry, rewards once |

Regression entry is `http://localhost:5174/`; map has all new family destinations. Dev links 05/06/07/08 are convenient; game deep links retain actual prerequisites. Configure `.env`, migrate and verify the real parent/owned-child lifecycle after visual review; run `pnpm typecheck`, `pnpm build:game`, `pnpm check:phase1`. Phase 3 continues reusing these canonical IDs under the existing shared-asset workflow after this gate is accepted.

**00A visual feedback — 01/10/2026:** Founder yêu cầu bảng/nút nhỏ lại và lâu đài dễ thấy. Reuse toàn bộ asset hiện có, không có gap generation. Bảng 720×400 → 576×320, y210 →170, chữ/word-wrap chỉnh theo bảng. BẮT ĐẦU 380×255 →304×204, nhích xuống y=0.86h; hitbox 304×160 giữ rộng. Lâu đài 0.23w →0.34w (cap 0.68h), giữ tỉ lệ và chân tại endpoint (0.56w,0.735h). Create/resize dùng chung layout constants; tách lâu đài khỏi nút che phía trước. Typecheck/build kiểm tra; visual acceptance chờ Founder manual xem, không tự mở browser.

**Founder correction 01/10/2026 — roster/requirements:** card hồ sơ chừa khoảng trống cho tiêu đề, tên và tiến trình; Back/“Bạn đã lưu” từ Tạo mới quay về roster với `newProfile:false`, không thay dữ liệu. Path không có bảng/nút Chơi/Chơi mới/Luyện tiếp; chạm node mở vào gameplay sau hop. Khung yêu cầu dùng chung nằm trong 03–03G, bật/tắt live. Chơi lại tạo bài luyện mới chỉ sau hoàn thành; retry câu sai giữ nguyên seed, làm lại đúng được thưởng 5 hạt sồi động viên sự chăm chỉ của bé. Phase 3 kế thừa. Không có asset gap mới; pending Founder manual review tại [game](http://localhost:5174/).

Kiểm chứng correction: `pnpm typecheck`, `pnpm check:phase1`, `pnpm build:game` và `git diff --check` PASS; game server HTTP 200. Headless đã kiểm Back không đổi roster, direct-entry sau hop, replay seed mới sau completion, requirements toggle live. Bố cục thực tế chờ Founder manual QA, không tự mở browser.

**03F Chơi lại — asset gap fix 01/10/2026:** ô đen viền xanh do generator random tam giác/chữ nhật nhưng trước đó chỉ có socket tròn/vuông. Đã tạo hai PNG alpha `socket_triangle`, `socket_rectangle` bằng built-in image_gen, lưu chung ở `apps/game/public/assets/shared/props/puzzle/` với exact prompt sidecar; cập nhật hai manifests, preload cả bốn sockets, căn kích thước socket/token trong cánh cổng và sau resize. Headless kiểm cold preload/file/render cho 10 gameplay practice scenes và cả 6 cặp/12 thứ tự puzzle. Phase 3 reuse family. Founder manual visual QA tại localhost:5174 vẫn pending.

Kiểm chứng asset replay fix: typecheck, toàn bộ `check:phase1`, game build và whitespace check PASS; hai PNG mới trả HTTP 200 trên server review. Không mở browser; Founder nghiệm thu hình thực tế.

Founder tinh chỉnh roster 01/10/2026: hạ chân actor trong card từ y510 xuống y535 (25px game coordinates), giữ chiều cao 245px để tóc cách mép trên và chân vẫn cách tên. Áp dụng mọi model/hồ sơ và khi redraw/resize; reuse asset, không art gap mới. Chờ Founder manual visual QA.

Founder tinh chỉnh 03 counter 01/10/2026: glyph đếm neo y282, giữa phần thân gỗ của bảng y270 (dây/lá làm tâm texture cao hơn tâm thân bảng). Áp dụng lúc khởi tạo, mỗi lần đếm và resize, không chỉ số 0. Reuse canonical number_glyphs/wooden_sign, không asset gap mới; visual chờ Founder xem.

Founder tinh chỉnh rectangle fit 01/10/2026: khối chữ nhật khi ghép dùng kích thước 174×49px theo lòng ổ thay vì scale chỉ theo chiều cao; hình ở khay dùng cùng tỉ lệ. Tween snap giữ riêng scaleX/scaleY, filled redraw/resize reuse cùng helper. Không tạo asset mới; visual chờ Founder xem.

**Founder correction 01/10/2026 — 03A/03C và completion feedback:** cân 03C (nf004/nf007, campaign/practice) bắt đầu ngang; sai không nghiêng, đúng mới nghiêng về bên lớn hơn, dấu bằng giữ ngang. 03A giảm rổ chính 260→190px, tăng quả trong rổ 62→84px; nhận drag release trong toàn thân rổ 360×210 thay vì radius50 quanh quả, operand phép tính vẫn giữ nhưng bỏ mọi running subtotal dưới rổ. Phép trừ dùng rổ nhỏ cạnh tay thỏ để nhận cà rốt, không đặt dưới chân; redraw/resize giữ lượng đã di chuyển. Reuse canonical props/actors, không asset gap mới.

03–03G dùng completion gate: chờ các tween hữu hạn của phản hồi kết thúc, tối thiểu 900ms hiển thị phản hồi và thêm 500ms giữ kết quả; reduced motion giữ kết quả 600+200ms không cần đợi tween. Các vòng idle không chặn gate. 03B đợi cả chuỗi nhảy/đáp/dust, 03E đợi FX, 03G đợi log/badge; 03F đợi token settle rồi mở cổng, 03D chỉ mở nút replay sau feedback. Pause giữ nguyên timer/tween; resize trong feedback không hủy tween gây chuyển sớm; bật reduced motion gỡ việc chờ motion an toàn. Không thay đổi score/reward/retry/seed hay chosenAvatarId. Visual acceptance chờ Founder manual QA.

Validation completion/basket/scale correction: `pnpm typecheck`, `pnpm check:phase1`, `pnpm build:game`, whitespace check PASS; thêm regression neutral/wrong tilt, finite callback + hold trước navigation, thả ở mép rổ, không subtotal, resize/reduced-motion/shutdown. Sau static reduced-motion gate adjustment, targeted puzzle checks PASS. Server HTTP 200 tại localhost:5174. Visual pending Founder; không browser automation.

**Regression 03B — 02/10/2026:** Sửa mất Nene khi nhảy trên dãy dài: đổi pose giữ parent/tọa độ trong stream container, cả khi hint/answer. Game typecheck và lesson-loop (12 phiến đá cuộn) PASS; Founder manual visual QA pending, không đổi nghiệm thu Phase 1.

**Game analytics (03/10/2026):** the Phaser client sends one GA4 `game_visit` event on app launch when `VITE_GA_MEASUREMENT_ID` is configured. It sends no screen/gameplay events, profile/name, answers, level IDs, or query strings. Google Signals/ad personalization stay off. Preview sandboxes do not send analytics. Disclose GA and standard browser/device signals in the public privacy notice before production use; local/Vercel setup is documented in the root setup guide.

<a id="log-0127"></a>

### Mobile shell sau nghiệm thu baseline — 04/10/2026

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### Mobile shell sau nghiệm thu baseline — 04/10/2026

Theo [plan đã duyệt và bàn giao](phases/mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026), đã nối fullscreen từ Chơi, helper Canvas tùy chọn ở00A/08/18 và viewport safe area. Không mời cài trước chơi. Source implemented-awaiting-Founder-QA; kiểm device/OAuth/Home Screen pending, không mở lại nghiệm thu art/gameplay khác.

**00A phản hồi cỡ chữ 04/10/2026:** Tăng bảng lên tối đa 1200×720 (94% rộng/90% cao viewport), mở rộng cột chữ 64%, tăng cỡ tiêu đề/nội dung/email và giảm khoảng trống giữa đoạn. Vùng chữ từ −29% đến +40% chiều cao bảng; vẫn đo để giữ trong mặt gỗ khi resize. Typecheck và Founder manual QA được báo riêng; ảnh gameplay gallery không bị ảnh hưởng.

**Sửa vùng chứa chữ 04/10/2026:** About tác giả dành cột chữ 54% rộng bảng, tâm +16%, chừa khoảng cách với actor. MobileDisplayHelpScene dành vùng giấy bên trong (80% rộng, padding dọc 18%), tách header/icon/body/note/buttons và đo body sau wrap để không đè footer/viền. Áp dụng hai trang và message state/resize. Quy tắc được thêm AGENTS/router/game-ui-ux; Founder manual QA pending, không ảnh hưởng gameplay gallery.

**Feedback đọc chữ 04/10/2026:** About dịch cột chữ từ +16% về +13% chiều rộng bảng, giữ cỡ chữ. Hướng dẫn bỏ scale giảm chữ theo độ dài, giữ body 38px landscape/44px portrait giữa các state; mở vùng giấy lên 82%, chỉnh header/icon/footer và rút gọn hướng dẫn Safari giữ đủ ý. Founder manual QA pending.

<a id="log-0128"></a>

### 03B — Đá sỏi nhiều ô trống (05/10/2026)

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### 03B — Đá sỏi nhiều ô trống (05/10/2026)

Kiểm tra lượt 05/10: `pnpm typecheck`, `pnpm build:game`, `pnpm check:template-gallery` và `pnpm --filter @math-for-kids/web exec tsx ../../scripts/check-number-line.ts` PASS. Kiểm tra mới bao phủ 1/2/3/19 ô thiếu, save/edit roundtrip, trả lời sai giữ ô hiện tại, retry từng ID, 40 seed mỗi cấu hình, biên 0/99 và legacy `nf_008:answer`. `check-practice.cjs` bị chặn tại VM harness thiếu `structuredClone`; `check:teacher-forms` dừng ở assertion A06 (7 != 9), ngoài number-line. Không sửa các phần đó trong task này.

File gameplay/model: `apps/game/src/scenes/NumberLineScene.ts`, `apps/game/src/scenes/LessonScene.ts` (cho subclass truy cập busy guard), `apps/game/src/models/lessonSession.ts`. Shared: `packages/shared-types/src/content-runtime.ts`, `practice.ts`. Admin: `apps/web/src/lib/game-builder.ts`, `apps/web/src/components/admin/legacy-teacher-fields.tsx`. Regression: `scripts/check-number-line.ts`. Docs đồng bộ: root `README.md`, `SETUP_AND_DEPLOYMENT.md`, `.env.example` (chỉ append comment không đọc ENV), README Phase1, `03-client-ui-animation.md`, sidecar03B và contract gallery. Founder QA Canvas/mobile/drag/tap/reduced motion/WebP mới pending.

<a id="log-0129"></a>

### 04 — mừng vượt Rừng lần đầu, 05/10/2026

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### 04 — mừng vượt Rừng lần đầu, 05/10/2026

Sau thưởng nf_010, popup Thần Rừng vỗ tay chúc mừng vượt Rừng Số Học, kêu gọi khám phá Vương Quốc Lớp1; nút Về bản đồ thế giới xem Làng Phép Cộng mở theo tiến độ. Reuse Victory reward, không đổi thưởng/10 rounds. Popup chỉ first clear của từng bé, replay/preview/resize không lặp. Contract shared Phase1/3: [island-clear-celebration.md](phases/phase-03-grade1-expansion/island-clear-celebration.md). Actual Canvas/audio QA pending.

<a id="log-0130"></a>

### 08 / 00B — Đăng xuất và đổi Google 05/10/2026

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### 08 / 00B — Đăng xuất và đổi Google 05/10/2026

Founder yêu cầu bổ sung đường đăng xuất/đăng nhập Google khác. Đã triển khai Cài đặt → ĐĂNG XUẤT → 00B → Google chọn account; không gộp gia đình, không xóa hồ sơ/queue. Reuse canonical panel/buttons/hero, không sửa game Admin. Xem [handoff và kiểm thử](CHANGELOG.md#log-0080). Implementation kiểm bằng regression/typecheck; logout/cookie thật, bố cục mobile và ảnh gallery theo fingerprint mới chờ Founder manual QA. Không thay acceptance baseline/đảo.

<a id="log-0131"></a>

### Review and runtime distinctions

Nguồn: `docs/phases/phase-01-mvp-client/mockups/README.md`

#### Review and runtime distinctions

- Both map views are sequential. Path images show representative scrollable sections, no total/end cap; runtime repeats trail/node components for ordered catalog records and places a small boss flag from `isBoss` metadata.
- English labels, sample child costume/face, avatar frame variations and decorative UI in supplied images do not override runtime Vietnamese/canonical identity/registry rules. No pixel extraction into assets.
- `00C` uses minimal boot assets → real progress → `00A`. Reuse shared Nene/background/wood/progress/FX families when context matches; optional child actor loads by `chosenAvatarId` only when ready.
- **Continuation 30/09/2026:** Founder yêu cầu chuẩn bị Antigravity tiếp tục Phase 1; dùng inventory 23 IDs và supplied references làm design/reference baseline, không chờ duyệt lại toàn inventory. Production art/màn runtime chưa được nghiệm thu. Missing mockup generation is no longer a blocker; historical tool 500/quota errors are not current capability evidence.
- Tiếp tục production: 00A landing trước, 00C loader sau để có scene đích thật (runtime vẫn 00C → 00A); lặp per-screen asset/review/code/Founder manual QA; no global asset pack gate before code and no autonomous browser testing.

<a id="log-0132"></a>

### 3.B manual catalog delivery — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/content-admin-integration.md`

#### 3.B manual catalog delivery — 04/10/2026

Create/Edit share Phase3Fields and canonical defaults for18 H–M +13 enhancement choices +B10. Actual GAME_TEMPLATES49 choices; legacy17 IDs unchanged. Primitive fields have Vietnamese labels and enum selectors; arrays/manifests have editable JSON with semantic validation. Invalid input stops the old draft Canvas; no silent payload fallback. `/games/new?template=H1` selects a known preset. Inline interactive toggle plays a pinned draft without rewards; saved preview still owns acceptance of exact version/hash/revision, and supports practice v2 for21 mechanics. Existing immutable-mechanic API remains; change to a different mechanic creates a separate blueprint.

New authoring needs no ENV/migration/dependency. Keep local/Vercel keys from existing setup; deploy matching Web/Game revision phase3-v17-catalog-35. Draft placement behavior/source verification/publish exceptions and non-Forest availability remain3.C/3.E work; gameplay delivery has not changed those policies. [Vietnamese handoff/report](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md).

<a id="log-0133"></a>

### Chọn preset bằng ảnh — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/content-admin-integration.md`

#### Chọn preset bằng ảnh — 04/10/2026

Form Tạo game dùng modal49card, ảnh từ default Phaser scene và mô tả thao tác cụ thể. Virtual rows, một generator Canvas và cache có visual revision/default blueprint; inline preview tạm dừng khi modal mở. Chọn mẫu vẫn đi cùng flow config/validate/preview/save cũ. Không thumbnail job nào được ghi nội dung/attempt/reward. Sửa game hoặc asset/layout/font/default phải invalidate và chụp mới trong cùng lượt sửa; ảnh xuất sẵn phải xuất lại và đổi manifest/cache key. [Owner contract](phases/phase-03-grade1-expansion/admin-game-gallery.md). Manual QA pending.

<a id="log-0134"></a>

### Admin L1 và gallery cache — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/content-admin-integration.md`

#### Admin L1 và gallery cache — 04/10/2026

Runtime `phase3-v20-chibi-manipulatives`, Web/Game đồng bộ. L1 thêm chọn khối mục tiêu trụ/nón và checkbox2–4 khối hiện; compiler chặn thiếu target/trùng/ngoài domain. Dữ liệu cũ không có `solids` vẫn2 loại, replay không làm hỏng domain được chọn. 49preset không tăng, chưa tự publish/map SGK. Gallery giữ ảnh DOM decoded qua virtual scroll, encoded memory/IDB; invalidate theo source/art/default, không theo mount. [Report§11](CHANGELOG.md#log-0210), Founder QA pending.

<a id="log-0135"></a>

### Sông — tile runtime/preview sau V3 approved,05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/05-asset-review.md`

#### Sông — tile runtime/preview sau V3 approved,05/10/2026

V3 concept Founder-approved, không nghiệm thu thay tile runtime. Hai PNG độc lập có sidecars/manifest và native seam audit; v1mean11.6706/max191,v2mean11.5225/max122, không đạt identical0. Không art-approved/publish; chưa Canvas3chu kỳ/mobile/node-fit. Admin Canvas preview source-implemented-awaiting-Founder-QA, dùng component node/actor-anchor chung client, placements thật và pool3/culling. `check:region-map-art` FAIL là gate art hiện hành, không đổi thành PASS vì preview phản chiếu. `check:region-map-authoring`,Game/Web typecheck,Game production build,addition/celebration/gallery regression PASS; HTTP preview/asset200,Admin map401 và Cộng15 source database. Actual gallery WebP chưa capture/review. [Handoff](phases/phase-03-grade1-expansion/subtraction-river-delivery.md#triển-khai-tiếp-sau-founder-duyệt-v3--05102026).

<a id="log-0136"></a>

### Sông — tile v5 đã đạt native seamless,05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/05-asset-review.md`, `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md`

#### Sông — tile v5 đã đạt native seamless,05/10/2026

<a id="log-0137"></a>

### Runtime 12 trạm đã nối — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/addition-village-delivery.md`

#### Runtime 12 trạm đã nối — 04/10/2026

Theo yêu cầu Founder “làm hết plan, không cần ngừng”, source hiện kích hoạt **addition-illustrated-v3: 11 trạm thường + boss10 vòng**, đã nối các board tương tác, ba bối cảnh, hai đáp án cho mỗi bài hai chuyến, map/icon/landmark, reveal3giây, versioned retry và validator client/server. Bản draft/v2/19 trạm bên dưới là lịch sử trước lượt tiếp tục này. [Bàn giao runtime, thay đổi và checklist Founder](CHANGELOG.md#docs-migrated-addition-village-runtime-handoff-2026-10-04) là trạng thái hiện hành. Asset chỉ tạo/sửa bằng image generator; không sửa pixel bằng Sharp. Kiểm toán học/model/typecheck/gallery contract đã chạy; **Canvas/art/touch/audio/thumbnail mới và seam native của path chưa nghiệm thu**. Chưa đóng toàn Phase3.

**Trạng thái:** source island đã được triển khai để Founder review một lượt; chưa có browser/manual Canvas review, chưa nghiệm thu art, touch hoặc âm thanh. Không có mockup được dùng làm runtime asset. Bản đồ có 19 placement và BossRun ở node cuối.

**Phản hồi Founder 04/10 — cần làm lại gameplay:** các màn Cộng thiếu thao tác/minh họa theo chuẩn Rừng; ô trống cần kéo thả, đáp án phải xáo vị trí, có thể gộp bớt trạm lặp. [Đề xuất review mới](phases/phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md) ghi đủ mapping cũ → mới, 12 trạm đề nghị, flow/art/animation và reveal mây tản–khóa vỡ. Chưa duyệt hoặc triển khai đề xuất; nội dung bên dưới được giữ làm bằng chứng source hiện hành, không phải nghiệm thu trải nghiệm. Toàn bộ game Rừng phải giữ.

<a id="log-0138"></a>

### Invalidation 03D — dãy liên tiếp/ăn mừng, 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### Invalidation 03D — dãy liên tiếp/ăn mừng, 05/10/2026

03D nay đổi actor pose và nhảy khi hoàn thành; replay v2 và validator dùng số liên tiếp từng đơn vị. Runtime `phase3-v23-consecutive-sorting` giữ cải tiến multi-stone v22. Mẫu trực tiếp `sorting`, fingerprint/runtime toàn Game invalidate revision chung. Không tự capture khi mount/lỗi ảnh; giữ current/backup/pointer, repair/full batch/resume và retention. `pnpm check:template-gallery` chỉ source/mock/temp; actual capture/upload/WebP/R2 và Founder manual QA pending, chưa có quyền browser.

<a id="log-0139"></a>

### Invalidation 03D Sắp xếp số — 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### Invalidation 03D Sắp xếp số — 05/10/2026

Bỏ nhãn số dưới tổ; sửa pinned answer identity theo blueprint, runtime `phase3-v21-sorting-response`. Mẫu bị đổi hình trực tiếp: `sorting`; fingerprint toàn Game/runtime có thể invalidate toàn catalog. Giữ current/backup/repair pointers và batch/resume/retention. Check source/mock storage không chứng minh ảnh R2 thật. Chưa có quyền browser nên chưa capture/upload WebP; Founder manual QA và ảnh mới pending. Chủ động Thử lại ảnh cho `sorting`, hoặc Tạo lại toàn bộ ảnh theo contract hiện hành.

<a id="log-0140"></a>

### Invalidation sau sửa form/game hai phép tính và preview — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

##### Invalidation sau sửa form/game hai phép tính và preview — 04/10/2026

Form 49 mẫu chỉ sửa cách ra đề, không đổi default catalog. Renderer `arithmeticAdventure.ts`, helper `arithmeticJourney.ts`, lời đọc `arithmetic-adventure.ts`, `lessonSession.ts` và `preview-entry.ts` đã đổi: fingerprint source hiện có làm hết hiệu lực bộ ảnh cũ (fingerprint toàn Game, không chỉ A06/S05). Giữ nguyên backend full batch/resume/retention; card không tự tạo ảnh. Chưa chạy Canvas browser hay lưu/chụp WebP thật; Founder manual QA pending, cần dùng nút Tạo lại toàn bộ ảnh để backend xác nhận bộ ảnh mới. `pnpm check:template-gallery` kiểm bằng mock/local temp, không chứng minh R2 hoặc ảnh thực tế.

<a id="log-0141"></a>

### Runtime 12 trạm đã nối — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md`

#### Runtime 12 trạm đã nối — 04/10/2026

Theo yêu cầu Founder “làm hết plan, không cần ngừng”, source hiện kích hoạt **addition-illustrated-v3: 11 trạm thường + boss10 vòng**, đã nối các board tương tác, ba bối cảnh, hai đáp án cho mỗi bài hai chuyến, map với node số chung kiểu Rừng (Founder sửa05/10: bỏ icon/landmark rổ/xe), reveal3giây, versioned retry và validator client/server. Bản draft/v2/19 trạm bên dưới là lịch sử trước lượt tiếp tục này. [Bàn giao runtime, thay đổi và checklist Founder](CHANGELOG.md#docs-migrated-addition-village-runtime-handoff-2026-10-04) là trạng thái hiện hành. Asset chỉ tạo/sửa bằng image generator; không sửa pixel bằng Sharp. Kiểm toán học/model/typecheck/gallery contract đã chạy; **Canvas/art/touch/audio/thumbnail mới và seam native của path chưa nghiệm thu**. Chưa đóng toàn Phase3.

Ngày 04/10/2026. **Cập nhật Founder trong lượt tiếp tục: xác nhận12 trạm mới là đúng và yêu cầu làm theo mô tả chi tiết này; tiếp tục từ kiểm kê/generate asset.** Bắt đầu mẫu `av_005` theo mục11, bàn giao asset để review trước code tiếp. Các đoạn “đề nghị/chờ duyệt/chưa sửa” phía dưới giữ làm lịch sử đề xuất; source đã có catalog12 trạm/compiler và board dang dở, chưa có bản gameplay mới hoàn chỉnh. Xem [audit và handoff hiện tại](phases/phase-03-grade1-expansion/README.md). Không đánh dấu art/runtime accepted từ xác nhận phạm vi.

Môi trường Codex hiện không có công cụ Antigravity Interactive Artifact Plan native. Đây là tài liệu review tiếng Việt mở trong editor, không giả lập artifact hay gắn cờ đã được duyệt.

<a id="log-0142"></a>

### Payload/API map bản đề xuất lịch sử — endpoint đã được bổ sung ở checkpoint cuối

Nguồn: `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md`

##### Payload/API map bản đề xuất lịch sử — endpoint đã được bổ sung ở checkpoint cuối

```json
{
  "regionId": "subtraction_river",
  "gradeLevel": 1,
  "mapRevisionId": "<immutable-admin-map-revision>",
  "catalogRevisionId": "<published-placement-snapshot>",
  "source": "database",
  "publishedAt": "<timestamp>",
  "released": true,
  "backgroundAssetId": "subtraction_river_path_tile",
  "layout": {"preset": "river_bank", "referenceHeight": 1080},
  "placements": [
    {"placementId": "<id>", "levelId": "<admin-blueprint-id>", "contentVersionId": "<immutable-revision>", "order": 1, "isBoss": false}
  ]
}
```

**Đã chọn endpoint `/api/learning/region-map`** cho map+placements; contract triển khai tại `packages/shared-types/src/region-map-snapshot.ts`, trạng thái/gate ở checkpoint cuối. Payload phía trên giữ lịch sử đề xuất, không phải shape API hiện hành. Cần trả map+placements cùng revision, full blueprint default/runtime hoặc các reference có batch resolve hữu hạn, không request một lần cho từng node. Store version/publish quyền Admin-authenticated như content hiện hành; public API chỉ published released content, draft preview dùng quyền Admin. Điều này có thể cần schema/migration/API/editor mới; chưa làm trong lượt plan, phải cập nhật README/.env.example/SETUP lúc triển khai theo rule.

<a id="log-0143"></a>

### Bắt đầu triển khai G1/G2 —05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md`

#### Bắt đầu triển khai G1/G2 —05/10/2026

Đã có shared `region-map.ts`, draft store/API, Admin page/form và schema additive; không gọi là map published/client integration. [Phase README](CHANGELOG.md#log-0091) giữ trạng thái/evidence/gate hiện tại. API GET shell401 là kiểm phân quyền, chưa DB draft live. Chưa migrate/publish/source catalog/thi công gameplay. `pnpm check:region-map-authoring` + Web typecheck + gallery PASS. Mockup path v1 rejected-by-Founder05/10/2026: không theo hai background runtime Rừng/Cộng; dựng lại sau khi xem các tham chiếu trong art/audio; tiếp theo dựng lại background-only concept theo hai nền runtime (không header/title, sao/sồi thưởng, node hoặc nhân vật), rồi generate tile độc lập sau review, không crop ảnh mockup. Giữ15 game Cộng source database hiện hành.

##### Concept Sông cập nhật — sông lớn và cầu ngang, Founder05/10/2026

Cảnh chính là con sông lớn; cây cầu chạy ngang phần dưới thay lối đất men bờ. Runtime đặt node trên mặt cầu và cho avatar/Nene di chuyển trên đó, dùng nguyên component node/bảng tên/hit area chuẩn. Mặt cầu phải đủ khoảng trống cho bảng dưới node và chân actor; lan can/trụ không che chúng. Cầu tiếp tục qua hai mép tile, nhịp ván/trụ/lan can và nước nối seamless, không bake hai đầu cầu, node hay nhân vật. Kiểm layout/hop theo mặt cầu bằng Admin preview trước publish; không ép dùng nhịp cao độ draft cũ nếu làm node nằm ngoài cầu. Thay đổi chỉ ở map path, không đổi ba background gameplay gần,15 trạm, kiến thức, mini game hoặc luật mở đảo. Đây là concept theo góp ý; ảnh mới/trạng thái review ghi ở checkpoint background cầu ngang phía dưới, chưa texture runtime/Canvas nghiệm thu.

<a id="log-0144"></a>

### Checkpoint background cầu ngang —05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/screen-inventory.md`, `docs/phases/phase-03-grade1-expansion/subtraction-river-art-and-audio.md`, `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md`

#### Checkpoint background cầu ngang —05/10/2026

Đã tạo [concept background v3](phases/phase-03-grade1-expansion/mockups/p3-sr-bridge-background-v3.png) và [sidecar exact prompt/provenance/inspection](phases/phase-03-grade1-expansion/mockups/p3-sr-bridge-background-v3.prompt.md). V2 lấy đúng hai background runtime Rừng/Cộng làm references; v3 chỉ chỉnh mặt cầu rộng hơn để chừa vùng node/bảng/actor. PNG2079×756 được copy nguyên từ built-in image_gen. Agent đã xem ảnh: sông lớn/cầu ngang, không header/title/sao/sồi thưởng/node/nhân vật; không có lan can trước che mặt cầu. **Founder-concept-approved05/10/2026**. Runtime tile candidates và Canvas preview đã triển khai ở checkpoint tiếp theo; native seam/art runtime/published map vẫn chưa nghiệm thu. Seam hai mép/3 chu kỳ, mobile và node fit còn pending. Không lấy concept làm runtime texture. V1 bị loại giữ lịch sử; v2 là intermediate, v3 là concept đã được Founder duyệt. Bước tiếp hiện hành: repair runtime tile/seam/canonical → Founder manual preview chung Admin/client → publish revision map/placement, snapshot+API → manual map QA → màn1. Giữ Admin source-of-truth và15 trạm.

<a id="log-0145"></a>

### Triển khai tiếp sau Founder duyệt V3 —05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md`

#### Triển khai tiếp sau Founder duyệt V3 —05/10/2026

**V3 concept đã được Founder duyệt** (“V3 hợp ý tao”), không hỏi duyệt lại concept. Đã generate riêng hai tile runtime candidates; không copy/crop concept làm texture. V1/v2 vẫn chưa đạt native seam: mean RGB mép11.6706/11.5225,max191/122, yêu cầu0; `pnpm check:region-map-art` hiện trả failure đúng gate. Sidecars/manifest giữ revision/provenance/evidence, không đánh dấu art-approved. Không dùng preview phản chiếu để tuyên bố native tile seamless.

Source đã có Admin **Canvas preview bản đồ** tại `/curriculum/maps/subtraction_river`, iframe Game `/map-preview.html`: dùng Phaser Canvas, component node/foot-anchor tách từ WorldMapScene dùng chung, giữ thứ tự/node/bảng/font/hitarea hiện hành. Nhân vật mẫu chọn Bo/Miu/Dino; đây là Admin fixture, không ghi child/reward/progression. Placements lấy đúng query Admin; danh sách rỗng chỉ hiện cầu, không tạo15game giả hoặc fallback Rừng/Cộng. Kéo ngang/wheel, focus trạm, pool3 background panels giữ tỉ lệ + culling; có chọn tile candidate v1/v2, lặp nguyên tile kiểm seam và phản chiếu để so sánh. Preview dừng/khởi động theo session+origin+request epoch, lỗi asset/timeout hữu hạn và nút mở lại. Chưa publish/client island consumer/unlock.

Default form cho **bản nháp mới** đổi assetId `subtraction_river_path_tile_v1`, cao độ650/660/650/640 để nằm trong mặt cầu; không ghi đè draft DB đã lưu, không tự sửa game/placement hoặc15 trạm Cộng. Form nhập sai cao độ dừng preview và báo lỗi. Lưu draft vẫn phải qua phiên Admin và optimistic revision; chưa gọi POST live do không có phiên Admin trong shell.

Game/Web typecheck, `check:region-map-authoring`, `check:template-gallery`, `check:addition-village` PASS. Kiểm Cộng này bao gồm baseline source12/historical/replay; API local thực vẫn15 source database. HTTP local `/map-preview.html` và PNG trả200, map Admin API401 đúng phân quyền. Không browser/capture hoặc ENV/git/deploy. Game production build PASS, có entry map-preview.html; celebration regression PASS. Gallery fingerprint đã invalidate do source/art đổi; actual stored images cần backend batch/repair theo contract, chưa chụp/upload hay duyệt ảnh.

**Còn lại ở gate map:** sửa native seam bằng image_gen và kiểm lại; Founder manual Canvas/3chu kỳ/mobile/node-fit tại Admin. Sau map đạt mới nối publish/public snapshot/client region/unlock và các màn, không tuyên bố đã phát hành Sông/15 trạm chỉ từ source preview.

<a id="log-0146"></a>

### Snapshot API/cache chuẩn bị rollout —05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md`

#### Snapshot API/cache chuẩn bị rollout —05/10/2026

Tiếp theo request “tiếp plan đi tới đâu rồi”, đã thêm **GET `/api/learning/region-map?regionId=subtraction_river`** và service đọc published map pointer + placements published trong cùng transaction `REPEATABLE READ READ ONLY`. GET không provision schema/seed/activate/publish; fingerprint catalog hash theo region/lớp/map revision và toàn payload hiện hành. Chỉ đọc `published_revision_id`, không dùng draft; hidden/deleted bị lọc, thành công rỗng vẫn là nguồn chuẩn. Asset native seam và runtime release capability đều phải đạt; Sông hiện `released:false,map:null,levels:[]`, không tự mở đảo vì vùng Admin active. HTTP/error DB khác với empty success; không trả source seeds khi lỗi.

Shared snapshot contract giữ lớp/vùng/map revision/placement ID/contentVersionId/thứ tự/boss, payload/campaign/prerequisite và provenance `source:database`. Client `RegionMapSnapshotClient` đã có source: memory/local snapshot30s, kiểm expiry/provenance/identity, dedupe theo vùng, timeout8s kể cả fetch không chịu abort, fresh empty/unreleased thay snapshot cũ; scene guard và clear epoch chặn callback/request cũ. Lỗi/malformed response không ghi đè cache hợp lệ; cache quá hạn không được fallback vô hạn. **Service chưa nối vào WorldMapScene/overview/gameApi gameplay**, để giữ đảo đóng cho đến art/content/manual gate. Public API không thay luật progression/quyền cha mẹ.

`pnpm check:region-map-snapshot` PASS gồm mock DB/network, actual8s timeout/abort, stable fingerprint, read-only transactions, published-vs-draft, capability/seam/active gates, empty replacement, malformed/TTL/dedupe/scene-shutdown/clear. Game/Web typecheck và `pnpm check:template-gallery` PASS. HTTP local/map/counter evidence ghi ở phase README; chưa POST Admin/publish/ghi DB, không browser/ENV/git/deploy. Không schema/migration/env/key mới. Source shared-types làm gallery fingerprint invalidate; actual batch/image QA còn pending theo contract.

**Tình trạng đảo:** đã có Admin authoring + Canvas preview và backend snapshot/cache nền tảng; chưa có publish thao tác map, chưa có map client playable, chưa tạo15game trong DB/chưa có ba mechanic mới. Hai tile native seam vẫn fail. Kế tiếp hoàn thiện tile/seam và Founder manual map QA → publish contract/client consumer/progression → tạo từng game trong Admin, preview/publish và client chơi đúng revision; không đi qua gate bằng source catalog riêng.

<a id="log-0147"></a>

### Sông — lưu/publish map Admin đã có source,05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md`

#### Sông — lưu/publish map Admin đã có source,05/10/2026

Evidence HTTP local cuối gói publish: GET region-map Sông200 source database/releasedfalse/mapnull/levels0; catalog Cộng200 database15; POST map publish không session401 (không ghi). Game production build PASS, có entry map-preview; cảnh báo chunk size hiện hữu. Không browser test hoặc dữ liệu auth/ENV.

<a id="log-0148"></a>

### Sông — preview tiến độ/khung thiết bị và tile v4,05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md`

#### Sông — preview tiến độ/khung thiết bị và tile v4,05/10/2026

<a id="log-0149"></a>

### Runtime 12 trạm đã nối — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/screen-inventory.md`

#### Runtime 12 trạm đã nối — 04/10/2026

> **Cập nhật Founder04/10/2026 — Làng Cộng12 trạm:** Founder xác nhận theo [mô tả12 trạm mới](phases/phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md). Source catalog12 đã có nhưng renderer/compiler đang dang dở; gate hiện tại inventory/generate asset mẫu av_005, Founder review trước code tiếp. Mốc19 Cộng/111 toàn phase phía dưới là snapshot trước thay đổi này, không dùng để tạo thêm7 trạm. Các đảo khác tiếp tục chốt mapping khi tới gói của đảo đó.

> **Handoff sequencing 04/10/2026:** gameplay renderer `03H–03M` đã có trong source nhưng Founder QA còn pending. Chỉ đạo hiện hành là làm từng đảo trọn gói, không đợi QA toàn catalog: **Làng Phép Cộng trước**, rồi Trừ → Hình khối → Đo lường → Thời gian. Với mỗi đảo, chốt mapping riêng, overview/landmark và path, storyboard animation mở/đi vào đảo cùng animation liên quan, mockup/asset review và implementation trước khi mở đảo kế. Thứ tự sản xuất không tự định nghĩa quy tắc unlock. Chưa Founder xem thì status vẫn pending.

> Draft 02/10/2026; không runtime/art approval. Inventory có thật trong repo để đóng 03.1 sau source/flow/decisions review. Không 64 layout; baseline Phase 1 23 IDs vẫn accepted.

<a id="log-0150"></a>

### Runtime entry 3.B — 03O/G04, 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/screen-inventory.md`

#### Runtime entry 3.B — 03O/G04, 04/10/2026

| ID/mode | Input và feedback | Canonical asset / generation | Implementation / QA |
|---|---|---|---|
| 03O / markingMode trace | Chạm đỉnh khép vòng đúng có màu riêng và hình nhỏ trong khay; chạm khay bật/tắt tập trung, vuốt/wheel cuộn; retap vòng bỏ màu/viền và hình nhỏ; không số đếm, điểm chỉ theo đáp án. Touch 64×88 px thực, keyboard M/arrows/Enter/Backspace; pause/resize giữ dữ liệu marks, câu mới xóa. | math_rope_segment/math_rope_joint/icon_star và layout/actor/UI của 03O hiện có; không PNG mới, không crop mockup. | Validator/compiler/generator, Canvas scene, shared Admin Tạo/Sửa và saved preview đã code. Typecheck PASS; Founder manual visual/runtime/cloud QA pending. |

Scope 110 hiện hành theo README; register 64-row cũ ở các mục trên giữ lịch sử. [Handoff](CHANGELOG.md#log-0106), [contract](phases/phase-02-admin-platform/mockups/03O-count-composite.prompt.md). Chưa tính entry này là đã hoàn tất cả catalog hoặc nghiệm thu art/UX mới.

<a id="log-0151"></a>

### Handoff runtime 3.B — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/screen-inventory.md`

#### Handoff runtime 3.B — 04/10/2026

| Screen/adapter | Consumers | Evidence | Status |
|---|---|---|---|
|03H|H1/H2/H3|phase3-games.ts +Phase3GamesScene +Admin presets/form|implemented-awaiting-Founder-QA|
|03I|I1/I2/I3, gồm5 task I2|same contract; rope/joint/tiles reused|implemented-awaiting-Founder-QA|
|03J|J1/J2/J3|clock face generated; dynamic digits/hands; J3 rack +four food assets, no green plate|implemented-awaiting-Founder-QA|
|03K|K1/K2/K3|fixed week/month, compact calendar week paging|implemented-awaiting-Founder-QA|
|03L|L1/L2/L3|cube/cuboid generated; fixed viewpoint/3×3 model|implemented-awaiting-Founder-QA|
|03M|M1/M2/M3|bus v3 eight alpha windows +two-zone stop; arbitrary passenger alighting, empty-seat boarding, paged seats/queue, per-stop scoring; stop left/bus right,10newNPC, road/dust/engine|implemented-awaiting-Founder-QA|
|03EPlus|13 enhancement presets +count version2|adapter board, no mutation of legacy rendering|implemented-awaiting-Founder-QA|
|03GPlus|B10|exact10 compiled questions, supports snapshot child profile question; select5boss /4pose frames each|implemented-awaiting-Founder-QA|

Typecheck Web/Game PASS; static20 asset keys exist,17 Forest seed blueprints unchanged. No browser/runtime/cloud QA. [Manual report](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md). Founder requested implementation across remaining3.B without waiting for each screen acceptance. Core catalog35, real Admin49 choices,22 gameplay scene keys; map110 untouched.

<a id="log-0152"></a>

### Correction hiện hành 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/screen-inventory.md`

#### Correction hiện hành 04/10/2026

03H đĩa gốm/que lớn;03I que đo mới;03K lịch giấy thật;03L toy solids gồm trụ/nón optional Admin L1;03EPlus/03GPlus và các bài không ăn uống dùng bãi cỏ không bàn. J3 đồ ăn giữ bàn,03M đường xe giữ riêng. Không tăng preset/layout vì thêm loại khối. Runtime v20, Founder art/Canvas QA pending. [Chi tiết§11](CHANGELOG.md#log-0210).

<a id="log-0153"></a>

### Sông Phép Trừ — checkpoint bắt đầu05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/screen-inventory.md`

#### Sông Phép Trừ — checkpoint bắt đầu05/10/2026

| View/package | Evidence | Status |
|---|---|---|
| Admin `/curriculum/maps/subtraction_river` | Form draft/layout từ placements, immutable-save API/auth/conflict/shared validator/schema; Web typecheck vàcheck:region-map-authoring PASS | source-implemented-awaiting-Founder-Admin-QA; chưa lưu DB thật/publish/Canvas preview |
|02/path/subtraction_river | [mockup v1](phases/phase-03-grade1-expansion/mockups/p3-sr-path-v1.png), [sidecar](phases/phase-03-grade1-expansion/mockups/p3-sr-path.prompt.md), canonical actor reference inspected | rejected-by-Founder05/10/2026: không theo hai background runtime Rừng/Cộng; dựng lại sau khi xem các tham chiếu trong art/audio; runtime tile/preview/client chưa triển khai |

Không coi map source draft editor là accepted view, không tự mở Sông cho bé. Mockup chỉ tham khảo layout, không sprite source. Next: Dựng lại background-only concept (không UI/node/nhân vật) theo hai nền runtime → Founder review nền → tile/action gaps → Canvas shared preview/client/map publish contract → manual map QA → màn1.

##### Concept Sông cập nhật — sông lớn và cầu ngang, Founder05/10/2026

<a id="log-0154"></a>

### Triển khai tiếp sau Founder duyệt V3 —05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/screen-inventory.md`, `docs/phases/phase-03-grade1-expansion/subtraction-river-art-and-audio.md`

#### Triển khai tiếp sau Founder duyệt V3 —05/10/2026

Source đã có Admin **Canvas preview bản đồ** tại `/curriculum/maps/subtraction_river`, iframe Game `/map-preview.html`: dùng Phaser Canvas, component node/foot-anchor tách từ WorldMapScene dùng chung, giữ thứ tự/node/bảng/font/hitarea hiện hành. Nhân vật mẫu chọn Bo/Miu/Dino; đây là Admin fixture, không ghi child/reward/progression. Placements lấy đúng query Admin; danh sách rỗng chỉ hiện cầu, không tạo15game giả hoặc fallback Rừng/Cộng. Kéo ngang/wheel, focus trạm, pool3 background panels giữ tỉ lệ + culling; có lặp nguyên tile kiểm seam và phản chiếu để so sánh. Preview dừng/khởi động theo session+origin+request epoch, lỗi asset/timeout hữu hạn và nút mở lại. Chưa publish/client island consumer/unlock.

Game/Web typecheck, `check:region-map-authoring`, `check:template-gallery`, `check:addition-village` PASS. Kiểm Cộng này bao gồm baseline source12/historical/replay; API local thực vẫn15 source database. HTTP local `/map-preview.html` và PNG trả200, map Admin API401 đúng phân quyền. Không browser/capture hoặc ENV/git/deploy. Build Game/trạng thái cuối ghi ở README hiện hành. Gallery fingerprint đã invalidate do source/art đổi; actual stored images cần backend batch/repair theo contract, chưa chụp/upload hay duyệt ảnh.

<a id="log-0155"></a>

### Snapshot API/cache chuẩn bị rollout —05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/screen-inventory.md`

#### Snapshot API/cache chuẩn bị rollout —05/10/2026

##### Checkpoint publish map source —05/10/2026

Admin editor có publish UI/API, manual-QA attestation, draft/published/catalog CAS, native seam/runtime/15-station/boss/compiler/prior prerequisite/deck gates; transaction chỉ chuyển immutable map pointer. Candidate runtime v3 đã thêm preview/registry/sidecar, native edge mean8.4493/max182 còn fail. Concept V3 vẫn approved. `check:region-map-publication`, authoring/snapshot/gallery,typecheck Game/Web và Game build PASS; publish unauth401, public Sông200 closed/0 và Cộng200 database15. Chưa authenticated save/publish DB thật, chưa client world-map consumer/15games, chưa Canvas/mobile/gallery Founder QA.

<a id="log-0156"></a>

### Current-screen mockup checkpoint05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/subtraction-river-art-and-audio.md`

#### Current-screen mockup checkpoint05/10/2026

Đã generate [p3-sr-path-v1.png](phases/phase-03-grade1-expansion/mockups/p3-sr-path-v1.png) qua built-in image_gen và copy nguyên PNG; [exact prompt/identity/inspection/state/responsive](phases/phase-03-grade1-expansion/mockups/p3-sr-path.prompt.md). **Status rejected-by-Founder05/10/2026: bố cục, tỷ lệ cảnh và chất liệu không theo hai nền runtime Rừng/Cộng. V1 chỉ lưu lịch sử, không làm tham chiếu cho lần dựng lại.** Agent đã xem canonical Bo/Nene/landmark và ảnh output; background runtime chưa generate, seam/mobile/Canvas chưa kiểm. Không đăng ký PNG mockup vào registry runtime hoặc gallery. Không tạo toàn bộ art của15 màn trước khi hoàn chỉnh từng view.

##### Concept Sông cập nhật — sông lớn và cầu ngang, Founder05/10/2026

<a id="log-0157"></a>

### Snapshot bàn giao trước nghiệm thu

Nguồn: `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Snapshot bàn giao trước nghiệm thu

Founder đã xác nhận **12 trạm** theo bản [review chi tiết](phases/phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md), sau đó yêu cầu làm hết gói và không dừng ở gate từng màn. Source hiện kích hoạt `addition-illustrated-v3`; 11 trạm thường và boss đã nối gameplay, map, replay, retry, validator và asset thật. Các đoạn draft/v2/19 trạm trong bàn giao trước là lịch sử, không phải catalog hiện hành. **Chưa nghiệm thu Canvas, art, âm thanh, touch hay ảnh gallery.** Không đánh dấu toàn Phase 3 hoàn tất.

Asset được tạo/sửa bằng image generator, copy nguyên PNG; chỉ đọc metadata/alpha và khai báo frame, không dùng Sharp sửa pixel, không lấy pixel mockup. Thỏ nhận giỏ đã có action riêng. Nene mang giỏ và mèo/cún vẫy có pose mới; các lần sửa contour vẫn phải kiểm viền trên nền thật, không tuyên bố alpha hoàn hảo hoặc art-approved. Kiểm raw PNG còn271 pixel màu ở biên alpha thấp của Nene (alpha tối đa2) và500 của mèo/cún (tối đa5); không có biên đỏ/vàng vượt alpha16. Đây vẫn là gap làm sạch alpha bằng generator, không đánh dấu đạt sạch100%.

<a id="log-0158"></a>

### Tiếp tục 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Tiếp tục 05/10/2026

- av_008/av_015 dùng thân xe và hai bánh rời cùng family; bánh quay trong lượt xe đi sau đáp án đúng, kể cả giữa hai chuyến. Reduced motion bỏ chuyển động. Bản cart cũ giữ nguyên cho consumer legacy. Hai draft edit cart còn halo nên loại; bản thân xe mới sinh độc lập. Frame/assembly anchors được ghi registry, PNG nguyên bản.
- av_009 có action thỏ bước/bưng khay riêng, hai khay đi lần lượt từ tay lên bàn, bánh nhún khi đặt; khóa trả lời trong intro và giữ cờ đã trình bày qua sai/resize. Hộp bánh vẫn gom/đóng sau đúng.
- av_014 nhận nơ trên hai giỏ rồi Nene nhận giỏ; av_016 đặt nơ sau mỗi chuyến. Reuse `phase3_bundle_tie` thật. av_018 mở hai cánh gỗ `puzzle_gate_leaf` canonical sau chuyến cuối, đèn lên lần lượt; gate/reduced-motion đã kiểm model. Consumer/phase reuse đồng bộ registry.
- Thử sửa viền Nene/mèo/cún thêm một lượt bằng generator:307/515 pixel biên màu, không tốt hơn271/500 của bản runtime, nên không thay. Thân xe v2 còn372 pixel biên màu (alpha tối đa10), bánh426 (tối đa8), pose thỏ bưng khay543 (tối đa3), không có biên màu vượt alpha16. Các PNG mới vẫn còn residue alpha thấp; xem số liệu `edgeValidation` trong registry. Gap alpha100% vẫn mở.
- Rebuild map gỡ handler cũ trước đăng ký lại, hủy motion trước refresh catalog, bỏ reference text đã destroy; đá settled chuẩn hóa lại scale. Đồng bộ status12 trạm lên index phase, Master Plan và Full Screen Flow, giữ allocation111 cũ như lịch sử chưa tái chốt.

<a id="log-0159"></a>

### Sửa theo ba ảnh Founder —05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Sửa theo ba ảnh Founder —05/10/2026

- Map: bỏ rổ/xe/cổng trang trí và icon hoạt động trên node; giữ node đĩa gỗ/số theo Rừng. Không đổi12 trạm hay tiến độ.
- av_001/A02: phép tính ở hàng riêng y=230, avatar cao 200px/Nene 160px và quỹ đạo nhảy 60px giữ khoảng hở; đáp án đúng được ghi lên bệ cuối trước khi nhảy, số nằm dưới chân và giữ khi frame đổi idle/land/settled. Board tự căn lại theo chiều cao canvas để phép tính nằm dưới khung hướng dẫn và hàng đáp án còn trong màn hình; kiểm tra hình học ở chiều cao 480, 540, 720 và 1080px đã PASS, Founder manual QA vẫn pending.
- av_002 và các board chuyển quả: mọi quả nguồn đều drag/chạm được; bỏ gate chỉ một quả đầu. Thả ngoài không đổi số lượng, chuyển đủ mới mở thẻ tổng. Kiểm hành vi đảo thứ tự và cả reduced/normal motion; chưa có lượt Canvas sau fix của Founder.
- Visual revision hiện hành làm mất hiệu lực49 ảnh gallery; capture mới vẫn pending và dùng batch hiện có.

<a id="log-0160"></a>

### Review mới — nguồn xuất bản Admin và giỏ picnic/tiệc 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Review mới — nguồn xuất bản Admin và giỏ picnic/tiệc 05/10/2026

Theo chỉ đạo mới, 12 trạm client lấy revision CMS xuất bản từ DB; đã kiểm API thật đủ12 và parity payload/đáp án/campaign/thứ tự. Phương án chỉ nhập nháp trước đây bị thay thế. Giữ immutable lịch sử/author edits/hidden/deleted, offline dùng snapshot Admin đã tải. Chi tiết migration, rules và deploy tại README phase, mục Đồng bộ12 trạm.

A06 av_016/av_018: rổ lớn bên trái chứa đúng số quả, không thú bưng rổ hoặc khay nguồn. Kéo cả rổ lên bàn, từng quả snap vào nhóm thứ hai; rổ rỗng về lại vị trí đầu và vẫn hiện. Khay bàn giữ hai toán hạng, ví dụ9 và3; nhóm trên10 dùng khay phụ cùng phía. Lượt boss dùng cùng board. Preview Admin chung runtime, thêm mô tả form; ảnh gallery bị invalidate theo visual fingerprint, ảnh mới và Canvas/touch/audio pending Founder manual.

<a id="log-0161"></a>

### Correction hiện hành H/I/K/L và bối cảnh — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/02-client-ui-animation.md`

#### Correction hiện hành H/I/K/L và bối cảnh — 04/10/2026

H1/H2 dùng đĩa gốm và que canonical, bó dựng đúng10 que; tách bó fade dây/bung que280ms, reduced motion giữ kết quả tĩnh. I dùng que đo mới với geometry theo cm. K dùng trang/thẻ lịch giấy, số/chữ runtime; L dùng4 toy solids,2–4 lựa chọn cho L1. Bãi cỏ không bàn cho hoạt động số/đo/lịch/khối; bàn chỉ cho J3 đồ ăn/đồ uống, xe giữ đường. Dấu trừ normalize cùng nét dấu cộng. [Thao tác, art và manual§11](CHANGELOG.md#log-0210); trạng thái implemented-awaiting-Founder-QA.

<a id="log-0162"></a>

### 3.B runtime delivery — 04/10/2026, chờ Founder QA

Nguồn: `docs/phases/phase-03-grade1-expansion/mechanic-contracts.md`

#### 3.B runtime delivery — 04/10/2026, chờ Founder QA

Nguồn mới: `packages/shared-types/src/phase3-games.ts` (profile/default/schema/semantics/questions/PRNG recipes), `Phase3GamesScene.ts` (runtime), `phase3-fields.tsx` (authoring), [report tiếng Việt](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md) (cách thử/cấu hình/giới hạn). Các đề xuất/baseline bên trên giữ lịch sử; contract chạy thật ở source và report này. Founder cho phép triển khai liên tiếp trước manual QA trong lúc đi ngủ.

- 18 H1–M3 có schemaVersion1 và profile/mode khớp mechanic. Sáu screen03H–03M, bus layout riêng. Range target0–99, arithmetic0–20, giờ1–12, tháng28–31 ngày, bus1–5 trạm/capacity≤20; không chứng nhận SGK mapping.
- 13 preset tăng cường A02–A06/S02–S06/G01/G02/G07 dùng task_variant, scene `03EPlus` (adapter bảng luyện). Boss B10 dùng review_manifest, scene `03GPlus`; 10 phần tử phải biên dịch thành đúng10 câu. Snapshot câu từ profile con có questionIndex; không tham chiếu live mutable game. Forest whole-level BossRun giữ riêng.
- IDs mới `levelId:p3:suffix`. Core questions dùng cùng compiler trên server/client/scoring. Retry seed/IDs giữ nguyên; completed outcomes tạo slots đã đặt; invalid/future recipes fallback blueprint gốc. PRNG v2 cho new families; descriptorv1 giữ recipe cũ. Exam practice của họ mới cũng rebuild bằng v2 từ runId; six existing matching/counting recipes giữ v1.
- Count answer mode bật bằng countVersion2/countModechoose; ít hơn bật compareVersion2/sideTargetmin; giảm dần bật sortVersion2/orderdesc. Không diễn giải field opaque legacy thành mode mới nếu thiếu version opt-in. Composite trace giữ optional markingMode đã duyệt.
- L3 cells canonical sorted; model answer là tập vị trí. G07 answer là chuỗi mảnh, sau đó có một câu đếm số mảnh; không đánh đồng với đếm hình ghép lớn ở03O. Operator b>0 tránh hai dấu đúng; operatorTarget +/− explicit. A06/S05 hai câu nên boss phải chọn câu con nếu dùng chúng.
- Work state theo question ID, không theo render object: resize dựng lại không mất thao tác. Drag có threshold8px physical và suppress tap để không cộng thêm vật khi thả sai. Tap là phương án tương đương cho dựng/đo/xếp/ghép. Hit area mở rộng theo display ratio; overlap/phone layout vẫn cần manual QA.
- Feedback kết thúc qua FeedbackSequence; không advance từ idle loop. Bus wrong giữ trạm/khách; đúng mới rời trạm. Estimate khóa số trước lộ thước, dùng cùng tỷ lệ vật trước/sau; đúng/sai được chấm trên số đã khóa. Không cấp thưởng trong pinned draft preview.

Source implementation không phải bằng chứng cloud/animation/mobile đã pass; acceptance theo report và Founder feedback.

<a id="log-0163"></a>

### Current 3.B handoff — 04/10/2026

Nguồn: `.agents/skills/phase-workflow-navigator/SKILL.md`

#### Current 3.B handoff — 04/10/2026

Founder authorized completing all remaining gameplay before per-screen manual acceptance during the overnight request. Implemented catalog now has49 actual Admin choices (17 legacy +18 new core profiles +13 explicit enhancement choices +B10),22 registered gameplay scene keys,21 compiler mechanics. Core scope35/110 remains unchanged. Read phaseREADME and `reports/phase-3b-manual-handoff-2026-10-04.md`; screens/assets are implemented-awaiting-Founder-QA, not accepted. Next is manual config/QA and fixes, then3.C/3.D; do not open islands or publish trials automatically. Historical foundation handoffs and the20-layout proposal must not override the newer source inventory.

<a id="log-0164"></a>

### Founder review runtime update — 01/10/2026

Nguồn: `docs/MASTER_PLAN.md`

#### Founder review runtime update — 01/10/2026

Source chi tiết: [Phase 1 review implementation](phases/phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026). Tên Vùng đất toán học; 01 là roster Tiếp tục/Tạo mới/xóa tối đa 3 childId độc lập, giữ 3 model MVP + 9 khóa. Google DB roster ownership, guest localStorage legacy migration. 02 node hop → vào gameplay trực tiếp; bảng yêu cầu ở trong 03–03G, không nút trên path; Chơi lại tạo bài luyện mới chỉ sau hoàn thành; sao không đè nhãn, boss flag chân tại node. Cài đặt thay Gia đình; wardrobe PNG riêng. autoHints OFF mặc định toàn game, requirements ON; bật/tắt độc lập, mute không bật hints. Practice generator shared deterministic version/seed/template, 0 sao/sồi/unlock/quest, retry đúng instance, history riêng; Phase 3 mở rộng constraints và reuse assets theo từng màn. Các yêu cầu chữ Việt hỗ trợ khi tắt tiếng override Zero-Text tuyệt đối. Phase 1 đã được Founder xác nhận DONE; service test evidence chỉ ghi khi thực sự chạy.

> **Tên sản phẩm — Founder 01/10/2026:** UI dùng **Vùng đất toán học**, mô tả **Cùng Nene khám phá vùng đất toán tiểu học**; áp dụng cả initial loading 00C, landing, lời chào, tên tab/PWA và web UI. Tên cũ trong hình mockup hoặc lịch sử tài liệu không quyết định chữ runtime.

> **Implementation 01/10/2026:** 23 client IDs, 10 Forest seeds + 03D practice, roster ba slot/ba selectable heroes, mailbox/journal/settings/offline và closet ON/OFF/fit/Miu variant đã giao; Founder xác nhận DONE. Xem [Phase 1 handoff](phases/phase-01-mvp-client/README.md). Phase 2 bổ sung catalog/Admin/OCR/exam mà giữ nguyên wallet/practice/character continuity.

> **Master Product, Game Design & Technical Plan**
> Grade 1 First | 2D Cute Animated Chibi Game | Parent-Led Learning | AI-Assisted Content Pipeline | National Curriculum 2026
>
> **Phiên bản:** 2.4 | **Ngày cập nhật:** 1 Tháng 10, 2026
>
> **Nguồn gốc tài liệu:** Chuyển đổi từ `Math for Kids - Master Plan v2.4.docx`. Nội dung nguồn giữ phần lịch sử; cập nhật source/Founder 01/10/2026 có hiệu lực cao hơn các trạng thái cũ. Các phần đánh dấu **[v2.3]** là nội dung gốc; phần **[BỔ SUNG v2.4]** là nội dung cụ thể hóa/bổ sung đã được Founder phê duyệt và chốt chính thức ngày 29/09/2026 (Kiến trúc Next.js Route Handlers trong `apps/web` từ Phase 1, Better Auth + Google OAuth + Neon Postgres, 10 game tạo sẵn Phase 1, Admin CMS Phase 2, Thang 3 mức độ nhận thức, Quyền hạn không sửa game, Bộ SGK Kết nối tri thức theo Quyết định 3588/QĐ-BGDĐT và Tính đồng nhất nhân vật xuyên suốt).
>
> **⚠️ Trạng thái:** Phase 0 đã hoàn tất 100% (nghiệm thu đạt Cổng R.1 trọn vẹn). Tài liệu đã thống nhất toàn diện, sẵn sàng bước vào triển khai Phase 1 theo đúng quy trình.

---

<a id="log-0165"></a>

### Handoff Admin UI và audit — 02/10/2026

Nguồn: `docs/MASTER_PLAN.md`

##### Handoff Admin UI và audit — 02/10/2026

Founder đã yêu cầu triển khai plan redesign. [Báo cáo](CHANGELOG.md#log-0077) ghi UI, build/HTTP evidence và manual QA pending. [Issues](phases/phase-02-admin-platform/open-issues.md): Canvas sandbox, server publish gate, MFA/capabilities, OCR/R2 thật và exam adapter chưa hoàn tất; browser audio default giữ hiện tại, natural/instant còn OPEN. Các đặc tả acceptance ở trên vẫn là mục tiêu, không suy source UI thành production-ready.

<a id="log-0166"></a>

### Phase 2 supplementary mini-games — MG-05 progress (03/10/2026)

Nguồn: `docs/MASTER_PLAN.md`

#### Phase 2 supplementary mini-games — MG-05 progress (03/10/2026)

Founder đã duyệt triển khai lần lượt 7 mini-game; MG-05 nay được code thành mechanic `count_life_shapes` trên screen ID 03Q, không thêm seed Phase 1. Bé đếm đồ vật theo một shape-class vuông/tròn/chữ nhật/tam giác trên bảng và chọn số trực tiếp. Admin Tạo/Sửa và OCR review giữ manual confirmation khi ảnh không rõ; preview dùng Canvas runtime thật. Tham khảo [plan đã duyệt](phases/phase-02-admin-platform/seven-new-mini-games-plan.md#15-tiếp-tục-mg-05--tìm-hình-quanh-mình--03q-03102026) và [contract 03Q](phases/phase-02-admin-platform/mockups/03Q-count-life-shapes.prompt.md). MG-01–07 implemented-awaiting-Founder-QA; Founder manual QA còn pending. Không tự suy phase acceptance từ build; trạng thái “Phase 3 paused” ở ghi chú này là lịch sử và đã được thay bởi 3.B source cùng kế hoạch island-by-island ngày 04/10.

**MG-06 / 03R tiến độ (03/10/2026):** `match_groups` đã triển khai ở Phaser scene, Admin Tạo/Sửa/OCR review và preview Canvas; nhóm vật + thẻ số, tap-to-connect, policy trùng số, practice seed và server validation. Reuse canonical fruit/connectors, chưa tạo asset mới. Runtime `phase2-pinned-v10-match-groups`; Founder manual QA/build/deploy còn pending. Xem [plan §16](phases/phase-02-admin-platform/seven-new-mini-games-plan.md#16-triển-khai-mg-06--nối-nhóm-với-số--03r-03102026) và [contract](phases/phase-02-admin-platform/mockups/03R-match-groups.prompt.md).

**MG-07 / 03S tiến độ (03/10/2026):** `match_picture_sum` đã tích hợp schema/compiler/scoring/practice replay, Phaser scene, Admin Tạo/Sửa/OCR review/Canvas preview, attempt và completion validation. Chạm thẻ tổng một lần để nối; policy xử lý tổng trùng. Reuse canonical fruit/shapes/plus/rope/number cards; OCR giữ human review với nội dung mờ. Runtime `phase2-pinned-v14-picture-sum-layout`; Founder manual QA còn pending. Xem [plan §17](phases/phase-02-admin-platform/seven-new-mini-games-plan.md#17-triển-khai-mg-07--nối-tổng-bằng-hình--03s-03102026) và [contract](phases/phase-02-admin-platform/mockups/03S-picture-sums.prompt.md). MG-01–07 implemented-awaiting-Founder-QA; Phase 3 vẫn paused.

<a id="log-0167"></a>

### Handoff mỹ thuật/cast và thư viện mini game — 04/10/2026

Nguồn: `docs/MASTER_PLAN.md`

#### Handoff mỹ thuật/cast và thư viện mini game — 04/10/2026

Phase3.B bổ sung10NPC/5boss canonical, props theo bối cảnh và modal49preset có snapshot thật; không đổi35core/110node hay17blueprint Rừng. Rule: sửa game/art/layout/frame/font/default phải invalidate và chụp lại ảnh modal cùng lượt sửa. [Cast](phases/phase-03-grade1-expansion/npc-island-cast.md), [modal](phases/phase-03-grade1-expansion/admin-game-gallery.md), [report manual](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md). Gameplay/Admin source và typecheck hoàn tất, actual Canvas/ảnh/performance chưa Founder nghiệm thu; chưa làm placement/map5đảo hoặc release.

<a id="log-0168"></a>

### Founder review runtime update — 01/10/2026

Nguồn: `docs/FULL_SCREEN_FLOW.md`

#### Founder review runtime update — 01/10/2026

Source chi tiết: [Phase 1 review implementation](phases/phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026). Tên Vùng đất toán học; 01 là roster Tiếp tục/Tạo mới/xóa tối đa 3 childId độc lập, giữ 3 model MVP + 9 khóa. Google DB roster ownership, guest localStorage legacy migration. 02 node hop → vào gameplay trực tiếp; bảng yêu cầu ở trong 03–03G, không nút trên path; Chơi lại tạo bài luyện mới chỉ sau hoàn thành; sao không đè nhãn, boss flag chân tại node. Cài đặt thay Gia đình; wardrobe PNG riêng. autoHints OFF mặc định toàn game, requirements ON; bật/tắt độc lập, mute không bật hints. Practice generator shared deterministic version/seed/template, 0 sao/sồi/unlock/quest, retry đúng instance, history riêng; Phase 3 mở rộng constraints và reuse assets theo từng màn. Các yêu cầu chữ Việt hỗ trợ khi tắt tiếng override Zero-Text tuyệt đối. Code/headless ready review; visual acceptance và OAuth/Neon thật chưa được xác nhận.

> **Implementation 01/10/2026:** 23 client screen/state IDs and ten Forest seeds implemented under the approved 3-hero MVP scope; new screens await combined Founder QA. Real Google OAuth/Neon/Cloud TTS remain configuration/integration gates. See [Phase 1 current delivery](phases/phase-01-mvp-client/README.md#current-delivery-and-final-review--01102026). Pause preserves the active scene; Google provider navigation retains local profile/rewards/event queue.

> **Căn cứ:** `MASTER_PLAN.md` (Phiên bản cập nhật đặc tả ngày 29/09/2026 trước khi code).
> **Phân quyền & Ranh giới trải nghiệm cốt lõi:**
> - **Kiến Trúc Phân Hệ `apps/web` (Backend Route Handlers Phase 1 vs Admin CMS Phase 2):**
>   + **Từ Phase 1 (MVP):** `apps/web` đảm nhận vai trò **Backend API & Authentication** thông qua **Next.js Route Handlers** (`/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts`), tích hợp **Better Auth** với Google OAuth và kết nối cơ sở dữ liệu **Neon Postgres**. Game Client (`apps/game`) gọi các Route Handlers này để xác thực và đồng bộ tiến độ an toàn.
>   + **Phase 2 (Content Platform & School Ingestion):** Giao diện web người dùng **Admin CMS** (Next.js + Tailwind) mới được kích hoạt dành riêng cho ban quản trị tải tài liệu đề thi DOCX/PDF, giám sát OCR, tạo game mới, xem review Canvas và chỉnh sửa/xóa/ẩn game.
> - **Game Client Trẻ Em & Gia Đình (`apps/game` — Phase 1 MVP):** Là một **TỰA GAME 2D ĐÍCH THỰC** 100% Canvas Phaser 4.2.1, **TUYỆT ĐỐI KHÔNG PHẢI là một web app giả game**. Vận hành hoàn toàn bằng **10 màn chơi tạo sẵn (Pre-built curated games)** của Rừng Số Học bám sát bộ SGK **"Kết nối tri thức với cuộc sống"** (theo Quyết định 3588/QĐ-BGDĐT), gán sẵn nhãn chuẩn 3 Mức độ nhận thức của Bộ GD&ĐT (*Mức 1: Chiếc lá*, *Mức 2: Cành cây*, *Mức 3: Ngôi sao*); hoàn toàn không có chức năng tải tài liệu đề thi trong Phase 1. Mọi icon (sao, quả sồi, lá, cành cây, nút gỗ...), nút bấm và font chữ hiển thị đều **PHẢI ĐƯỢC THIẾT KẾ RIÊNG** theo phong cách Chibi Storybook viền nâu sô-cô-la ấm `#5C3D2E`; **nghiêm cấm 100% việc lấy icon từ HTML/SVG web hay font icon (Lucide, FontAwesome...)**.
> - **Quyền hạn Người chơi (Bé & Cha mẹ là một thể thống nhất):** Dùng chung tài khoản và hồ sơ nhân vật trên client. Bé trực tiếp tương tác chơi các game đã được tạo sẵn/duyệt sẵn. Cha mẹ cùng bé mở **Hồ sơ nhân vật & Sổ nhật ký thám hiểm (Màn 07)** từ icon Avatar/Huy hiệu trên bản đồ để xem tiến độ, thành tích sao/quả sồi, câu đúng/sai theo 3 mức độ nhận thức (Chiếc lá, Cành cây, Ngôi sao), bấm nút **"LÀM LẠI CÂU SAI"** và nhận gợi ý của Nene. **Bé và phụ huynh TUYỆT ĐỐI KHÔNG được chỉnh sửa nội dung hay tham số của game**. Sau khi AI/Nene nhận xét êm dịu, bé chỉ có thể làm lại đúng các câu đã trả lời chưa đúng. Cha mẹ không nạp tài liệu, không quản lý kho game.
> - **Tính Đồng Nhất Nhân Vật Xuyên Suốt (Character Continuity Guarantee):** Nhân vật mà bé đã chọn ở Màn 01 (`chosenAvatarId` trong 12 mẫu Chibi) **BẮT BUỘC** là nhân vật hiển thị và trực tiếp tương tác xuyên suốt trong **TẤT CẢ các màn hình game client** (Màn 02 Bản đồ thế giới, Màn 03 đến 03G Gameplay 10 màn chơi, Màn 04 Khen thưởng, Màn 04B Tổng kết lượt chơi, Màn 05 Nhiệm vụ bổ trợ Nene, Màn 06 Tủ đồ, Màn 07 Sổ nhật ký). Các ảnh mockup chỉ thể hiện nhân vật mẫu minh họa (như Bé Bo); khi lập trình runtime Phaser 4.2.1, engine phải nạp động Sprite nhân vật dựa trên `chosenAvatarId` từ `ChildProfile` của bé. Tuyệt đối không hardcode nhân vật cố định.
> - **Shared assets & screen delivery Phase 1/3:** Theo [shared workflow](phases/shared-asset-screen-workflow.md), kiểm kê consumers toàn phase trước generation; mockups chỉ style/layout, approved canonical models/families quyết định runtime. Reuse khung avatar/UI/actors/actions/token/props/nền cùng context xuyên phase. Lặp gap asset → review → code màn/view → chạy server cho Founder manual QA → sửa/accept; coverage toàn phase ở cuối, không tạo hết asset trước code.
> - **Quy tắc hình ảnh:** Các mã màn hình tham chiếu đến ảnh trong `ui-mockups/` nếu đã có. Các màn chưa có ảnh được mô tả rõ đặc tả wireframe và đánh dấu **Chưa có ảnh**.

> **Phạm vi giao hàng hiện tại:** Hoàn tất Phases 1–3 để có trải nghiệm chơi và quản trị nội dung Lớp 1 đầy đủ; Lớp 2–5 (Phase 4) để sau. Xem [Phase Delivery Map](phases/README.md) để biết gói mockup → assets → implementation cho từng phase. Phase 1 có yêu cầu responsive bắt buộc cho điện thoại, tablet và desktop; mọi màn phải hỗ trợ touch, không phụ thuộc hover.

##### Roadmap screen delta — màn mới theo phase

| Phase | Màn/trạng thái mới hoặc thay đổi đã biết | Điểm cần chốt trước mockup |
|---|---|---|
| 1 — MVP Client | 23 mã client hiện có: `00A`, `00B`, `00C`, `01`, `02`, `03`, `03A–03G`, `04`, `04B`, `05–08`, `18`, `20B–20D`. | Baseline 10 game seed đã được mở rộng thành 17 game thường + boss; bus `nf_018` tái dùng layout 03M. Thiết kế responsive từng màn cho phone portrait/landscape, tablet và desktop. |
| 2 — Admin Platform | Existing Admin 13–17B/20A; proposed ADM-18 learners, ADM-19 exams; change 05/exam-inbox and new 05A dedicated Exam Path. | Gameplay reuse 03–03G; 04/04B exam results. Review IDs/contracts/mockups in 2.1; bank/version/assignment tách core placement, no collision with client 18/19. |
| 3 — Grade 1 Expansion | Làm năm đảo mới tuần tự, mỗi đảo gồm mapping riêng, map/path, animation mở đảo, asset và gameplay integration trước khi sang đảo tiếp; bắt đầu Làng Phép Cộng. Giữ 18 placement Rừng, gồm game xe buýt. | 111 curated nodes; draft catalog 35 hồ sơ, thử đủ 33 dạng bài; 03H–03M đã có gameplay source, Founder QA pending. Boss mới đúng 10 câu, một node. Không chờ QA toàn catalog để bắt đầu đảo đầu; thứ tự sản xuất không đặt luật unlock. |
| 4 — Grades 2–5 | Mở rộng bốn đảo/khối lớp và curriculum. | Được hoãn cho tới khi Lớp 1 chơi được và Admin quản trị được; hiện không nằm trong phạm vi làm mockup/assets/code. |

**Đếm gameplay hiện tại:** 10 seed đã map vào 03–03G; 03D supplemental practice không thêm core seed thứ 11. Đây là content count và screen template count khác nhau. nf_009 dùng 03E story adapter; template/variant registry Phase2 phải giữ compatibility, không giả có enum missing_number hoặc mọi bài cột dọc đã hỗ trợ.

---

<a id="log-0169"></a>

### Phase 3.B — runtime catalog delivery 04/10/2026 (manual QA pending)

Nguồn: `docs/FULL_SCREEN_FLOW.md`

#### Phase 3.B — runtime catalog delivery 04/10/2026 (manual QA pending)

[Report Founder tiếng Việt](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md) mô tả đủ thao tác/config. H1–M3 đã có renderer03H–03M. `03EPlus` là adapter luyện các dạng tăng cường số/hình và count opt-in; `03GPlus` là adapter manifest boss10 câu, giữ03G/Forest BossRun cũ. Source đăng ký22 scene, catalog49 lựa chọn Admin, core35 hồ sơ giữ phạm vi đã duyệt.

Create/Edit →chọn profile/config →Canvas tĩnh hoặc bật Chơi thử bản nháp →lưu draft →saved preview (bài gốc/Chơi mới) →Founder QA. Thay config/nhân vật hoặc bật/tắt interactive khởi động lại trial; invalid JSON/contract dừng Canvas cũ để không chơi nhầm cấu hình. Pinned trial không progress/reward. Retry/replay/result dùng flow hiện có với question IDs mới và PRNGv2.

Chưa mở năm đảo, đổi world map hoặc tạo110 placements; mapping/ownership/pool boss theo đảo ở3.D–3.E. Founder đã cho phép làm toàn kho trước per-screen acceptance trong lượt này; không coi code là đã được nghiệm thu.

##### 03M — Founder sửa thao tác trạm, 04/10/2026

[Contract hiện hành](phases/phase-03-grade1-expansion/03m-bus-stop-interaction.md): xe tám cửa, một portrait mỗi ghế nằm sau vỏ xe; trạm hai sàn đào/xanh với mũi tên xuống/về xe. Kéo đủ số bạn bất kỳ xuống sàn đào, sau đó đưa bạn chờ trên sàn xanh lên cửa trống. Xong mới chọn số, đúng xe chở cả hành khách sang trạm kế. Chuyển dãy ghế/nhóm chờ khi số khách lớn; schema/blueprint và boss Forest giữ nguyên. Awaiting Founder QA.

##### 03J/03M/B10 — Founder bối cảnh/cast delta 04/10/2026

J3: nghe hoạt động +giờ → xem đồ ăn thật trên bàn, ba đồng hồ treo phía trên trên thanh gỗ → chọn đồng hồ → phản hồi → câu/kết quả tiếp. Mẫu mới ăn bánh3giờ; ăn sáng cũ hiện bánh mì/sữa; đĩa xanh loại khỏi scene. Kim và đáp án vẫn sinh từ payload.

M3: trạm trái/xe phải → xuống đủ → lên từng bạn chờ → chọn số → đúng xe tăng tốc ra phải với bụi bánh/engine nhẹ → trạm tiếp. Hành khách đi cùng xe và giữ identity qua trạm. Reduced motion dùng fade, không bụi/travel; pause/mute/shutdown dừng engine.

B10 tạo/edit có chọn boss riêng trong5boss mới; trong trial boss đứng chờ/chớp mắt, sai động viên/đúng ăn mừng bằng4pose đã generate, giảm chuyển động tĩnh. Trạng thái câu/điểm không phụ thuộc skin. [Cast](phases/phase-03-grade1-expansion/npc-island-cast.md), [report audit](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#9-rà-soát-mỹ-thuậtbối-cảnh-sau-founder-góp-ý). Chưa tạo arena/map/campaign5đảo; scope110 và Forest BossRun riêng giữ nguyên.

<a id="log-0170"></a>

### Phase3 art correction hiện hành — 04/10/2026

Nguồn: `docs/FULL_SCREEN_FLOW.md`

#### Phase3 art correction hiện hành — 04/10/2026

03H đĩa/que10;03I que đo;03K lịch giấy;03L4toy solids (trụ/nón optional L1 manual); nền bãi cỏ không bàn cho bài không ăn uống; dấu trừ cùng tỷ lệ nét dấu cộng. Gallery dùng lại ảnh đã decode khi virtual scroll; art/layout/default đổi vẫn chụp mới. Runtime `phase3-v20-chibi-manipulatives`,49preset/35core/110node giữ nguyên. [Thao tác và checklist](CHANGELOG.md#log-0210), Founder QA pending.

<a id="log-0171"></a>

### Kết quả gate 3.A — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/founder-review-plan-2026-10-03.md`

##### Kết quả gate 3.A — 04/10/2026

**Gate 3.A hoàn tất — audit source 04/10/2026:** [catalog-source-audit-2026-10-04.md](phases/phase-03-grade1-expansion/catalog-source-audit-2026-10-04.md). Xác minh 17 preset Admin, 14 layout, 13 mechanic, 17 seed Rừng; mapping đủ 33 dạng bài (3 có nền/14 nâng cấp/16 mới). Đích catalog 35 hồ sơ, 20 layout dự kiến gồm 03H–03M; scope 110 node. Khi ghi audit, 3.B chưa triển khai. Handoff hiện tại thay thế câu “gate tiếp theo là 3.B”: gameplay 3.B nay đã có source nhưng QA pending; theo chỉ đạo Founder mới, bắt đầu 3.D/3.E theo từng đảo, trước tiên Làng Phép Cộng.

Các điểm phải xử lý ở 3.B/3.C: edit/save giữ số 0 và payload cũ; story thống nhất routing/replay; questionId/version ghép hình; generator đúng miền số; boss theo câu có phiên bản. Forest legacy không bị thay run/policy/lịch sử. Xem audit §7 để biết bằng chứng và gate phụ trách.

<a id="log-0172"></a>

### Tiếp tục generator-only —04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/05-asset-review.md`

#### Tiếp tục generator-only —04/10/2026

Founder không cho phép Sharp cleanup/căn khung, chỉ dùng image generator. Khay mười ô và bàn picnic đã sinh, copy nguyên file và thêm shared/phase manifest cùng sidecar; chưa tích hợp, Founder QA pending. Sprite thỏ đơn nhận giỏ và generator edit giữ identity tốt hơn sheet nhưng còn viền đỏ/vàng ở chân/khe chân; giữ draft, không đăng ký runtime. Không sửa pixel bằng Sharp. Kiểm compiler/replay/attempt/boss và typecheck được thực hiện độc lập; chưa nối renderer hoặc chụp gallery. Handoff hiện hành ở README thay thế các câu trạng thái cũ phía dưới.

<a id="log-0173"></a>

### av_005 — asset preparation04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/05-asset-review.md`

#### av_005 — asset preparation04/10/2026

Founder xác nhận bản12 trạm và yêu cầu tiếp tục bước asset. Đã xem PNG canonical `wicker_basket`, `white_rabbit_npc`, `arithmetic_orchard_bg`; giữ nguyên các file này. Nền có khoảng trống giữa cảnh, giỏ có góc nhìn từ trên đủ nhìn lòng; tính hợp lệ sau đặt táo/actor và cỡ đọc trên mobile vẫn cần Canvas QA. Chưa nghiệm thu scene.

`orchard_supply_tray` v1 đã generate độc lập và copy nguyên PNG1536×1024 vào shared props/game; RGBA,866211 pixel alpha0, frame alpha>16 `(15,254,1505,519)`. Lòng khay trống, thấp, không bake fruit/số; content area dự kiến ghi sidecar, chưa coi placement runtime đạt. Sheet thỏ lần1 có bốn pose đúng ý nhưng baseline/grid và viền đỏ/vàng chưa sạch: giữ original ở generated_images làm evidence, không đăng ký bản lỗi làm runtime; đang yêu cầu image_gen sửa đúng layout/alpha edge.

Sau ba output: sheet thỏ vẫn không đạt alpha edge/baseline, giữ draft có sidecar/evidence và không đăng ký runtime. Cleanup lần2 có707 pixel đỏ alpha>16 so309 của lần1; lần3 đổi nét vẫn còn fringe nên không chọn. Đây là asset gap chưa khép, không đánh dấu agent-art-reviewed hoặc accepted.

Không browser, không gallery capture, không code tiếp. Kết quả cuối và frame metadata cập nhật sau inspect; trạng thái Founder art/touch/animation QA pending.

<a id="log-0174"></a>

### Cast/context review evidence — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/05-asset-review.md`

#### Cast/context review evidence — 04/10/2026

[Report§9](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md#9-rà-soát-mỹ-thuậtbối-cảnh-sau-founder-góp-ý) is the current context/art audit.26 canonical IDs added +stop revision2; inspect manifest dimensions/alpha/frame bounds and exact sidecars.10 NPC fullbody/portrait frames,5 boss four-pose sheets, food/rack and bus/manipulative context props integrated. Agent visual inspection is not Founder acceptance. Raw RGB outside an alpha-zero pixel may appear dark/brown in an image viewer; actual PNG transparency must be checked from alpha. No raster alpha stripping or mockup cropping.

Founder first tests J3/M3/B10, thenH2/A02/S02 and full family checklist. Source checks cannot prove scene composition, pause/touch/audio or device smoothness. Review remains implemented-awaiting-Founder-QA.

<a id="log-0175"></a>

### Agent review 11 assets chỉnh H/I/K/L — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/05-asset-review.md`

#### Agent review 11 assets chỉnh H/I/K/L — 04/10/2026

Đã inspect11 output generation độc lập, copy nguyên ảnh vào canonical registry, đo content frame từ alpha>16;10 props transparent,1 background opaque. Sidecar lưu prompt/source/dimensions/consumer;3 revision giữ file cũ. [Bảng và checklist§11](CHANGELOG.md#log-0210). Source/typecheck/static metadata PASS không thay Founder manual: review số que10, độ lớn, đĩa, cỡ/calendar6hàng,4solid/touch, nền không bàn và thumbnail. Status agent-inspected-awaiting-Founder-QA; không accepted.

<a id="log-0176"></a>

### Runtime tile candidate v3 và gate xuất bản —05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/05-asset-review.md`

#### Runtime tile candidate v3 và gate xuất bản —05/10/2026

Candidate v3 image_gen sửa riêng mép v2, copy nguyên PNG2079×756, sidecar trong `apps/game/public/assets/phase-03/subtraction-river-path-tile-v3.prompt.md`. Native mean8.4493/max182 vẫn fail, registry false. Đây không phải concept V3 đã duyệt; không dùng mockup làm texture. Admin preview chọn cả ba candidate, publish từ chối đến khi native seamless/runtime/15 trạm/compiler/boss và manual QA đạt. Source kiểm publication PASS mock DB, actual publication/Canvas/gallery chưa kiểm.

<a id="log-0177"></a>

### Lịch sử triển khai — generator/cache local trước kho chung

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### Lịch sử triển khai — generator/cache local trước kho chung

- Runtime Web/Game: `phase3-v19-template-gallery`. Vite plugin `apps/game/visual-revision-plugin.mjs` tạo SHA-256 rút gọn24hex từ source Game, public assets (gồm font), shared types và các file cấu hình preview được chỉ định; không đọc ENV. Development theo dõi file để invalidate; production lấy fingerprint khi build. Blueprint mặc định nằm riêng trong cache key nên đổi default cũng có ảnh mới.
- Ảnh480×270 WebP từ Canvas1920×1080 sau font ready và hai lần render thật. Engine bị hủy trước khi báo hoàn tất ảnh. Một iframe generator được tạo khi mở modal; không tạo49 Canvas. Hàng404px (card384px, gap20px, inset8px), overscan một hàng; chỉ enqueue card đang hiện/overscan, ưu tiên mẫu đang chọn. Job chạy khi idle; đóng modal/ẩn trang dừng capture. Preview form tạm dừng trong lúc modal mở.
- Cache IndexedDB + bộ nhớ giới hạn80 ảnh, key gồm Game origin/runtime/visual revision/default blueprint. Không lưu hồ sơ bé hay tiến độ. Lỗi ảnh có nút thử lại và vẫn chọn game được. Nút “Tải lại ảnh” kết nối/thử lại; ảnh cache đúng revision có thể reuse.
- Chọn thẻ nạp form và đóng modal; vẫn validate, preview, sửa và lưu theo flow cũ. 49 mô tả riêng; không tăng số preset hoặc tạo game trong database khi chụp thumbnail.

**Evidence:** Typecheck Game/Web và syntax plugin PASS; chưa chụp/review49 ảnh bằng browser trong phiên AI. Founder mở `/games/new` → “Xem thư viện” để generator chụp các mẫu đang hiện, cuộn để xem các mẫu khác. Manual nghiệm thu ảnh, touch, focus và performance còn pending; không có số đo FPS/device thật.

**Checklist mỗi lần sửa game:** ghi mẫu/scene/asset đổi → giữ fingerprint/default blueprint phản ánh thay đổi → mở modal và kiểm ảnh mới (Founder hoặc người đã được cấp quyền) → ghi evidence/status trong report. Chưa kiểm ảnh mới thì không đánh dấu accepted.

<a id="log-0178"></a>

### Sửa theo ảnh Founder — loading & clipping 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### Sửa theo ảnh Founder — loading & clipping 04/10/2026

Ảnh Founder cho thấy tất cả card còn placeholder và vùng danh sách/modal bị cắt; chưa có browser evidence xác nhận nguyên nhân duy nhất. Source có renderer ngoài viewport đang phụ thuộc requestAnimationFrame và modal giới hạn max-height nhưng body không co theo chiều cao. Đã sửa:

- Thumbnail riêng dùng Phaser timer30Hz (`forceSetTimeOut`) và `autoFocus:false`, vẫn chụp sau hai render thật; không phụ thuộc RAF ngoài viewport và không đổi loop gameplay của bé. Có thông báo stage tải asset/font → render/capture và lỗi runtime/resource.
- Bootstrap timeout10s; handshake12s; job25s. Lỗi kết nối/revision hiển thị Notice trong vùng luôn nhìn thấy, card có trạng thái chưa có ảnh và vẫn chọn được. Retry tạo lại iframe, đọc fingerprint hiện tại. Không để trạng thái loading vô hạn khi bootstrap lỗi.
- Modal flex theo chiều cao tối đa94dvh/900px; header/filter/status cố định, danh sách `min-h-0 flex-1` cuộn riêng, gutter scrollbar. Card384px/hàng404px, padding quanh grid8px để không cắt ring/shadow; ảnh150px không co, mô tả không line-clamp, footer chọn mẫu/thử lại riêng. Skeleton có3khối +thanh, phân biệt card đang tạo với chờ; đếm ảnh đã tải.

**Evidence:** Game/Web typecheck PASS và diff whitespace PASS. Không browser tự test. Founder cần reload Admin, mở lại modal, xem ảnh lần lượt xuất hiện hoặc thông báo lỗi cụ thể; kiểm footer card/modal, cuộn, search/filter và cache freshness. Chưa đánh dấu accepted hoặc đo performance thực tế.

<a id="log-0179"></a>

### Phục hồi Canvas ngoài modal — Founder 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### Phục hồi Canvas ngoài modal — Founder 04/10/2026

Founder phản hồi sau luồng tải ảnh, Canvas form trắng và dừng ở “Đang cập nhật…”. Source có readiness boolean giữ qua việc dừng/reload iframe và STOP/START không chờ Phaser destroy thật; chưa browser evidence để khẳng định một nguyên nhân duy nhất. Đã sửa iframe preview form: mở thư viện thì unmount; đóng/chọn mẫu thì mount mới → handshake → gửi cấu hình. Readiness cũng cập nhật theo lần kết nối/reload source; mỗi request có version riêng, response cũ không cập nhật trạng thái lượt mới. Iframe onLoad reset readiness, có timeout rõ và nút Mở lại Canvas. Trong lúc dựng có skeleton, lỗi không spinner vô hạn.

Preview entry chờ `destroy` thật của instance cũ rồi mới pin nội dung/dựng instance mới; STOP cũ không được xóa pinned context của lượt mới. Timer preview riêng30Hz khi xem tĩnh/60Hz khi chơi thử và tắt autofocus, không đổi loop client của bé. Modal vẫn chỉ một thumbnail renderer; inline renderer không tồn tại đồng thời khi thư viện mở. Mẫu/form không bị mất do remount. Revision runtime giữ `phase3-v19-template-gallery`; visual fingerprint tự đổi theo source nên card sẽ chụp ảnh mới.

**Manual còn pending:** reload Admin → chọn J3/M3 và một game legacy → mở thư viện/chọn card/đóng bằng ESC → Canvas ngoài form tự lên đúng cấu hình; chỉnh số/đổi nhân vật/chơi thử → không trắng hoặc nhận response cũ; mở/đóng nhiều lần; nút Mở lại Canvas phục hồi đúng mẫu. Typecheck Game/Web và whitespace PASS; không AI browser test, không deploy/seed/migration/ENV mới.

<a id="log-0180"></a>

### Cache khi cuộn lại — Founder 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### Cache khi cuộn lại — Founder 04/10/2026

Card virtual được gỡ khi ngoài viewport nhưng thumbnail đã tải phải dùng lại khi cuộn về; không chụp scene lại vì card mount. Giữ cache ảnh encoded memory/IndexedDB và tối đa80 DOM image đã decode, theo preset slot + source. Decode xong mới publish, card gắn lại DOM image trong layout effect. IndexedDB hit cũng đi vào memory. Không tạo thêm Canvas cho card. Khi vượt giới hạn hoặc trình duyệt thu hồi bộ nhớ, có thể decode lại từ cache encoded. Đóng/mở modal vẫn kiểm revision trước reuse; runtime hiện `phase3-v20-chibi-manipulatives`. Art/layout/default đổi phải invalidate và chụp mới; không xóa cache vì scroll/filter.

Manual: đợi ảnh → cuộn xuống → cuộn về, ảnh hoàn tất không trở lại skeleton; filter/clear và đóng/mở vẫn reuse đúng phiên bản. Kiểm Canvas form sau đóng. Typecheck PASS; chưa browser/Founder performance QA.

<a id="log-0181"></a>

### Đảo Làng Phép Cộng — đổi art/backdrop/badge, 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### Đảo Làng Phép Cộng — đổi art/backdrop/badge, 04/10/2026

`WorldMapScene`, `Phase3GamesScene`, `ForestBossRunScene`, `VictoryScene` và các asset PNG của Phase 3 đã đổi/thêm. `visualRevisionPlugin` băm đệ quy `src`, toàn bộ `public/assets` và shared types nên thay đổi này làm cache cũ mất hiệu lực ở dev và build tiếp theo; template/default blueprint vẫn thuộc cache key. Gallery chỉ chụp các game default scene thật, không dùng tile/map snapshot làm thumbnail. Founder cần mở lại `/games/new` → “Xem thư viện” sau khi đồng bộ Web/Game để các card đang xem tự chụp theo revision mới. Ảnh modal mới, gameplay thật và cache freshness chưa được browser/Founder xác nhận; trạng thái pending, không báo đã chụp.

<a id="log-0182"></a>

### Mobile shell revision — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### Mobile shell revision — 04/10/2026

Source shell/main/services và PauseControls thay đổi trong [gói mobile](phases/mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026). Visual fingerprint tự đổi nên cache49 default template bị invalidation; blueprint giữ nguyên. Preview vẫn không tự fullscreen/install, thumbnail tiếp tục1920×1080. Chưa có quyền browser nên chưa capture/duyệt lại ảnh; Founder mở thư viện để generator chụp mới và kiểm49 mẫu. Không tuyên bố đã chụp ảnh hoặc mobile QA.

<a id="log-0183"></a>

### Thu card theo phản hồi Founder — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### Thu card theo phản hồi Founder — 04/10/2026

Bỏ height500px và flex-grow vùng chọn gây khoảng trắng lớn trước footer. Card cao tự nhiên theo ảnh150px + tên/mô tả/mã màn + footer; không cắt nội dung hoặc thu font. Virtual rows dùng ResizeObserver đo chiều cao thực tế, offsets cộng dồn và overscan1hàng; tính lại khi width/columns/filter/nội dung thay đổi. Card trong hàng căn trên, không bị kéo cao theo card dài nhất. Chỉ sửa UI bao quanh thumbnail, không đổi scene/default/art nên không cần chụp lại ảnh gameplay. Web typecheck PASS; Founder manual bố cục/scroll/resize/mobile pending.

<a id="log-0184"></a>

### Sửa theo Founder — batch49ảnh xong nhưng card vẫn capture 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### Sửa theo Founder — batch49ảnh xong nhưng card vẫn capture 04/10/2026

Loại bỏ hoàn toàn generator/fallback khỏi `TemplateGalleryClient`; chỉ `template-gallery-batch.ts` tạo renderer. Mở/scroll/card mount/index lỗi/file lỗi không sinh Canvas. Sau server-confirmed completion, modal đọc lại index và dùng URL WebP. API trả `storageInfo` (mode/location/available/total) và modal hiển thị kho thật cùng số ảnh đúng revision. Kiểm trên filesystem chỉ thấy hai root cache local không tồn tại; chưa kiểm cấu hình/R2 thật và không đọc ENV, do đó không tuyên bố49file thực tế đang nằm ở bucket nào. Global source fingerprint có thể đã đổi sau batch trước; phải xem counter backend để phân biệt ảnh hiện hành với ảnh cũ. `pnpm check:template-gallery` PASS bao phủ cả kho đủ/thiếu/index lỗi đều zero renderer; Founder R2/actual images/manual QA pending.

<a id="log-0185"></a>

### R2 có ảnh nhưng batch lệch revision — Founder 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### R2 có ảnh nhưng batch lệch revision — Founder 04/10/2026

Ảnh Founder xác nhận bucket R2 có WebP ở `template-gallery/v1/dcd028938a96963fab8b3e71/auto/`, trong khi modal tìm prefix `e71c1aac330ffbacf14f922f/`. Vì vậy kho có file nhưng current index có thể0ảnh; không kết luận R2 chưa lưu hoặc yêu cầu nhập lại key. Code cũ còn so fingerprint compile browser với metadata backend khi resume, dễ lỗi sau HMR/lazy route compile dù upload trước đó thành công.

Đã dùng `template-gallery-revision.ts` cho mọi API: local live fingerprint, production build fingerprint. Client chỉ kiểm runtime/schema metadata, không kiểm source bằng browser compile snapshot; ảnh Canvas phải khớp job và backend live fingerprint trước upload. POST pin revision một lần trong request; source thay thật vẫn dừng, giữ ảnh đã lưu, không dùng ảnh stale. Lỗi có mã `GALLERY_REVISION_MISMATCH` tách `GALLERY_STORAGE_WRITE_FAILED`; không in raw provider error/secret. Counter Kho WebP cập nhật từ server batch status, không giữ0sau khi đã lưu file.

`pnpm check:template-gallery` PASS bao phủ live revision thay đổi giữa calls và backend job revision khác browser compile fingerprint vẫn chạy/lưu; Web typecheck được kiểm ở lượt này. Không đọc ENV hoặc thao tác/xóa R2. Founder restart Web/Game local để nhận config, reload Admin rồi resume/tạo lại ảnh theo source hiện tại. Actual batch đủ49/current image/performance vẫn manual pending.

<a id="log-0186"></a>

### 03B — Đá sỏi nhiều ô trống (05/10/2026)

Nguồn: `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`

#### 03B — Đá sỏi nhiều ô trống (05/10/2026)

##### Đồng bộ đá ghép Qua suối tới vườn — Founder 05/10/2026

<a id="log-0187"></a>

### Overview theo phản hồi Founder — 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Overview theo phản hồi Founder — 05/10/2026

Cả Rừng và Làng Cộng đứng yên, bỏ tween nhấp nhô lặp của đảo và avatar/Nene trên overview. Chỉ đảo có nhân vật của bé có sao lấp lánh xoay và hào quang động (đảo theo vị trí đã lưu của hồ sơ; không mặc định Cộng khi đã mở). Bỏ layer `addition_house_door` trong reveal và trạng thái đã mở; giữ khóa/mây, chuyển xám sang màu, âm thanh và marker mở đảo một lần. Không tạo asset mới. Typecheck và lifecycle reveal kiểm bằng adapter; Canvas Founder manual QA pending.

<a id="log-0188"></a>

### Kiểm tra và giới hạn

Nguồn: `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Kiểm tra và giới hạn

- `pnpm check:addition-village`: kiểm 12 ID đúng thứ tự; legacy/v2/v3; 6.000 biến thể trong miền số; 500 boss seed; attempt validator; giữ bước khi sai/carry giữa chuyến; hai thứ tự giao hàng; retry lịch sử; shuffle ổn định; guard đặt đá; registry/atlas bounds; draw-key cold-cache của board thực; 18 seed Rừng/576 replay; fallback mechanic lạ; lifecycle reveal ack/cancel; boss model/server contract; quay bánh/xe đi cả hai chuyến, reduced motion, cổng chỉ mở ở cuối và intro hai khay không lặp khi redraw.
- Các kiểm tra source/model và gallery contract dưới đây đã PASS; HTTP Game, module renderer và trang Admin trả200. Đây không phải evidence Canvas.
- `pnpm --filter @math-for-kids/game typecheck` và `pnpm --filter @math-for-kids/web typecheck`.
- `pnpm check:template-gallery`: persistence/full batch/status server/revision/auth/storage guards; không chụp ảnh thật.
- Mô hình/adapter headless không thay thế Phaser Canvas, browser, mobile, audio hoặc DB thật. Không tự mở browser; không đọc `.env*`; không commit/push/deploy. Không ENV/key/dependency/migration mới.

Server dev hiện có: [Game](http://localhost:5174), [Admin](http://localhost:3000/games/new). Refresh Game/Workspace Web để nhận source và visual revision mới. Deploy khi Founder yêu cầu cần đưa cả Game/shared assets và Web/shared compiler lên cùng bản theo hướng dẫn hiện có; không key mới cần cấp.

<a id="log-0189"></a>

### Thẻ đáp án kéo thả hình vuông — Founder 05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`

#### Thẻ đáp án kéo thả hình vuông — Founder 05/10/2026

##### Đồng bộ đá ghép Qua suối tới vườn — Founder 05/10/2026

Kiểm gallery lượt này: `pnpm check:template-gallery` FAIL tại `scripts/check-template-gallery.cjs:171` (`assert(cardRetry)`, adapter không tìm thấy nút Thử lại ảnh one). Task này không sửa picker/batch; lỗi kiểm gallery còn mở. File gameplay sửa: `apps/game/src/ui/arithmeticAdventure.ts`; kiểm hành vi sửa: `scripts/check-addition-village.ts`; docs đồng bộ README/setup/example/handoff/contract như trên.

<a id="log-0190"></a>

### Historical initial delivery status (superseded by DONE)

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### Historical initial delivery status (superseded by DONE)

- **Current artifacts:** [screen-inventory.md](phases/phase-01-mvp-client/screen-inventory.md), 4-viewport matrix, seed mapping, mockup sidecars in [mockups/](phases/phase-01-mvp-client/mockups). The three map images and `00C_loading.png` are now present; loading expands the prior 22-ID inventory to 23.
- **Approved seed decision:** keep original seed JSON; runtime Data Adapter maps `nf_009` to `03E — Missing Number`, never `03A` or `03C`.
- **Prior gate — 00A baseline & 00C ACCEPTED BY FOUNDER (30/09/2026); 00A About delta awaiting Founder QA (04/10/2026):**
  - **Asset Delivery:** Đã hoàn thành bộ asset độc lập chuẩn phong cách Chibi Storybook viền nâu `#5C3D2E` cho 00A & 00C (Sky, Clouds, Far Hills, Mid Trees có táo đỏ, Ground, Nene mascot model/idle/wave, Wooden sign plate, CTA play plate, CTA parent plate, Leaf particle) được bóc tách nền alpha trong suốt lưu tại `apps/game/public/assets/shared/` và `apps/game/public/assets/phase1/` kèm sidecar prompt đầy đủ.
  - **Implementation 00A (Home Landing):** Parallax đa tầng, Nene mascot thở idle, chớp mắt 110ms mỗi 3.8s bằng `nene_blink` shared với 00C (không chớp khi vẫy tay/reduced-motion; resize/shutdown hủy blink) & vẫy tay chào khi hover/chạm kèm âm thanh pop và giọng đọc tiếng Việt, bảng gỗ đong đưa con lắc, nút BẮT ĐẦU to bản ($\ge 64\times 88\text{px}$) có Squash & Stretch `Back.easeOut`, nút Gia Đình, nút Audio Fallback (20C) bật/tắt âm thanh trực quan, và hỗ trợ Reduced-Motion.
  - **00C rework theo phản hồi Founder (30/09/2026):** Bản cũ dựng UI sau preload và ghép layer 00A, không được nghiệm thu. Đã tạo riêng `loading_forest_clearing`, `loading_mint_fill` và pose `nene_blink` theo đúng canonical idle identity bằng built-in image_gen; source PNG/provenance/alpha/frame dimensions lưu trong shared manifest, không copy ảnh mockup. Camera rừng bên trong khác cảnh đồi landing nên có family riêng; Nene/sign/track/leaf/CTA reuse đúng file chuẩn.
  - **Implementation 00C:** `LoadingBootstrapScene` nạp art 00C → `InitialLoadingScene.create()` vẽ UI/actor → bắt đầu loader landing khi scene đang chạy → chỉ ready/100% khi đủ required textures → 00A. File thiếu giữ scene, retry chỉ gap; cache sẵn không delay giả. Reflow dọc/ngang trong loading, restore canvas landing trước transition; Nene có pose chớp mắt riêng 110ms; reduced-motion tĩnh. Chưa có selected-avatar assets nên Nene-only, không hardcode bé mẫu.
  - **00C art review:** Agent xem ảnh gốc, kiểm tra style/isolation/alpha và frame/padding; source ảnh không chỉnh/crop, named texture frames chỉ bỏ padding của sprite production, default frames dùng ở 00A không đổi. Runtime/viewport vẫn chờ Founder manual QA.
  - **00C checks:** Typecheck/build PASS; fixture headless kiểm tra cold/cache, UI trước download, lỗi chặn ready/100%, retry chỉ file thiếu, preview/reduced-motion, bounds dọc/ngang và boot pack lỗi. Đây là kiểm tra logic với Phaser stub, không thay thế chạy/xem browser. HTTP dev server 5174 trả 200.
  - **00C review entry:** [http://localhost:5174/?preview=loading](http://localhost:5174/?preview=loading) là dev-only: tải required assets thật, sau ready giữ màn ở 100% để xem bố cục. Luồng game thường/production không hold. Test luồng thật tại `/`; Founder kiểm tra thêm cold/cached/slow network, asset lỗi/retry, offline và hai hướng màn hình.
  - **Bug Fixes:**
    - Khắc phục triệt để lỗi modal bật mở liên tục (bổ sung backdrop overlay chặn click xuyên thấu, cờ `isDialogOpen` và chuyển nút đóng sang sự kiện `pointerup`).
    - Khắc phục lỗi clipping chữ BẮT ĐẦU (bổ sung padding rộng rãi cho Text Object của Phaser để không bị cắt cụt dấu `Ắ`, `Ầ` và viền nét sô-cô-la).
  - **Verification:** Typecheck sạch 100% (`tsc --noEmit`), build production pass (`pnpm build:game` thành công trong 5.16s), seed validator pass 10/10 màn.
  - **Dev Server URL:** Đang chạy tại `http://localhost:5174/` sẵn sàng cho Founder Manual QA (tuân thủ nghiêm ngặt Rule 8: không tự động mở trình duyệt).
  - **Trạng thái:** `00A & 00C accepted` (Founder xác nhận hai trang đầu ổn và yêu cầu tiếp tục toàn Phase 1).
- **Current handoff:** Phase1 DONE theo Founder 01/10/2026; preserve baseline and approved models/assets. Historic screen logs below do not reopen acceptance. Phase2 plan/contracts/mockups review is next.

<a id="log-0191"></a>

### Historical delivery log — superseded by DONE confirmation

Nguồn: `docs/phases/phase-01-mvp-client/README.md`

#### Historical delivery log — superseded by DONE confirmation

<a id="log-0192"></a>

### Verification and gate

Nguồn: `docs/phases/phase-01-mvp-client/03F-puzzle-gate-delivery.md`

#### Verification and gate

Implemented 03F and dependent 04B puzzle summary/retry. Typecheck and headless puzzle/counting regression PASS; Founder visual/touch/audio QA pending. Review entry will be `http://localhost:5174/?scene=03F&level=nf_003`; this respects existing progress locks. Enter from unlocked third node after both counting levels, or use existing family Fast Track setting. Do not auto-unlock via preview URL.

Nene think/encourage pose was generated from its canonical idle reference before scene code. Target scope is the current seed circle/square pair; extra target socket types require their own registered assets before a future consumer. Original PNGs remain untouched; alpha content frames only normalize padding. Generated gate exterior has transparent alpha despite invisible RGB; visible contour inspected.

<a id="log-0193"></a>

### Kiểm chứng triển khai

Nguồn: `docs/MASTER_PLAN.md`

> **Founder nghiệm thu Làng Phép Cộng — 05/10/2026:** Founder xác nhận đảo Cộng đã OK và đã manual test; gói đảo 12 trạm (11 thường + boss 10 vòng) là **accepted-by-Founder**. Các dòng QA pending của đảo Cộng ở snapshot cũ được thay bằng xác nhận này; không suy toàn Phase 3/sáu đảo, gallery/R2 hoặc kiểm seam native đã hoàn tất. Giữ catalog/revision/placement đã duyệt. Client đã triển khai tối ưu nhận sồi/texture/handoff theo Founder duyệt, runtime `phase3-v24-client-performance`; xem [báo cáo implementation](CHANGELOG.md#log-0084). Các checks đã PASS; iPhone12 FPS/Canvas và49ảnh gallery mới còn Founder manual QA. Giữ15published game Cộng hiện tại (12baseline +3Admin bổ sung), không đổi payload/revision/placement; chưa mở đảo mới hoặc deploy.

<a id="log-0194"></a>

### Kiểm chứng triển khai

Nguồn: `docs/MASTER_PLAN.md`

> **Trạng thái hiện hành — Founder xác nhận 01/10/2026:** Phase 1 **DONE**, map/kho đồ đã fix, không còn bug được báo; source baseline `266df0a`. Phase 2 dùng [plan từ source](phases/phase-02-admin-platform/implementation-plan.md) và [inventory](phases/phase-02-admin-platform/screen-inventory.md); draft cần native artifact/mockup review, chưa code. Pending/ready-to-start ở mốc cũ là lịch sử và không chặn Phase 2. Xác nhận DONE không được diễn giải thành log service integration do agent chạy trong task docs.

<a id="log-0195"></a>

### Kiểm chứng triển khai

Nguồn: `docs/FULL_SCREEN_FLOW.md`

> **Founder nghiệm thu Làng Phép Cộng — 05/10/2026:** Founder xác nhận đảo Cộng đã OK và đã manual test; gói đảo 12 trạm (11 thường + boss 10 vòng) là **accepted-by-Founder**. Các dòng QA pending của đảo Cộng ở snapshot cũ được thay bằng xác nhận này; không suy toàn Phase 3/sáu đảo, gallery/R2 hoặc kiểm seam native đã hoàn tất. Giữ catalog/revision/placement đã duyệt. Client đã triển khai tối ưu nhận sồi/texture/handoff theo Founder duyệt, runtime `phase3-v24-client-performance`; xem [báo cáo implementation](CHANGELOG.md#log-0084). Các checks đã PASS; iPhone12 FPS/Canvas và49ảnh gallery mới còn Founder manual QA. Giữ15published game Cộng hiện tại (12baseline +3Admin bổ sung), không đổi payload/revision/placement; chưa mở đảo mới hoặc deploy.
> **Cập nhật gameplay 04/10/2026 (hiệu lực cao hơn các đoạn Phase 1 lịch sử bên dưới):** Forest map hiện có 18 placements: chín trạm seed thường `nf_001–nf_009`, bảy trạm `nf_011–nf_017`, game xe buýt `nf_018` ngay trước boss, và boss `nf_010` ở cuối. 17 game thường nằm trong pool boss: mỗi phiên chọn ngẫu nhiên 10 level khác nhau, có thể gồm xe buýt, rồi sắp theo độ khó. Chu kỳ map thường đầu tiên gồm ba lượt; chỉ lượt thứ ba trả 3 sồi, 0 sao. Mỗi chu kỳ replay cũng gồm ba lượt; chỉ lượt thứ ba trả tổng cộng 1 sồi/chu kỳ. Hai lượt đầu của từng chu kỳ tự chuyển sang câu/đề tiếp theo, không hiện màn rương trung gian. Sai thì làm lại chính câu đó; Hộp thư lưu một lần/câu/lượt; sau năm lỗi mới hiện icon để bấm xem đáp án. Không có thanh/con số tiến độ. Boss điều phối 10 mini-game rừng khác nhau, tăng dần độ khó; lần đầu 30 sồi/3 sao/huy hiệu, replay 10 sồi/1 sao. [Kế hoạch và tình trạng implementation](phases/phase-01-mvp-client/gameplay-refactor-plan-review.md).
> **Trạng thái 01/10/2026:** Founder xác nhận Phase1 **DONE**, map/closet đã fix. Phase2 plan từ baseline `266df0a` là draft review; catalog/Admin/OCR/exam chưa code. ID mới ADM-18/ADM-19/05A là đề xuất review 2.1, tránh client 18/19. [Plan](phases/phase-02-admin-platform/implementation-plan.md), [inventory](phases/phase-02-admin-platform/screen-inventory.md).

<a id="log-0196"></a>

### Kiểm chứng triển khai

Nguồn: `docs/phases/README.md`

> **05/10/2026 — Sông Phép Trừ đang lên plan review:** Làng Cộng hiện15 placement published (API local database xác nhận, boss av_019 order15),12 là baseline trước khi Founder thêm game. [Plan Sông cho Founder](phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md) đã được Founder chốt15 trạm/3 mini game mới+3 extension/concept/cast/popup và quyền cha mẹ Google mở đảo đã publish từ lúc tạo nhân vật; miền số tăng dần trong10→đến20 đã chốt, Admin-first cả map/revision và game/placement; snapshot Admin hiện nhanh rồi API fresh thay dữ liệu tạm. Chưa code/publish Sông; mockup/asset chi tiết và Founder QA còn pending; giữ gate hiệu năng iPhone12 trước rollout. Tổng node Phase3 cần chốt lại theo catalog từng đảo, không lấy111 lịch sử ép số màn mới.

<a id="log-0197"></a>

### Kiểm chứng triển khai

Nguồn: `docs/phases/README.md`

<a id="log-0198"></a>

### Kiểm chứng triển khai

Nguồn: `docs/phases/README.md`

<a id="log-0199"></a>

### Kiểm chứng triển khai

Nguồn: `docs/phases/README.md`

> **04/10/2026 — Phase 3 scope/sequencing Founder đã chốt:** 111 map nodes tổng (18 Rừng +93 năm đảo mới), draft catalog 35 hồ sơ (17 preset legacy nâng cấp tương thích ngược +18 mới), thử đủ 33 công thức, layout riêng cho 03M, boss 10 câu mỗi đảo. Gameplay/Admin 3.B đã có source, Founder QA pending. Chỉ đạo mới: không chờ thử toàn catalog; làm từng đảo trọn gói, bắt đầu Làng Phép Cộng — mapping của đảo, map/path, storyboard animation mở đảo và gameplay, assets, implementation — rồi mới làm đảo tiếp theo. Overview xếp trái sang phải rồi trên xuống dưới, Rừng ở góc trên trái. Xem [plan review](phases/phase-03-grade1-expansion/founder-review-plan-2026-10-03.md) và [handoff](phases/phase-03-grade1-expansion/README.md).

<a id="log-0200"></a>

### Kiểm chứng triển khai

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

> **Baseline update 01/10/2026:** Founder xác nhận Phase1 DONE, map/closet fixed, baseline 266df0a. Phase2 [source-grounded plan](phases/phase-02-admin-platform/implementation-plan.md) có versioned bank/core placement/exam assignment, giữ three profiles/heroes/practice và closet rigs/wallet. Phase3 vẫn chờ riêng curriculum 64-row/edition và Phase2 integration; không mở năm vùng trong Phase2.
#### Founder review contract — 01/10/2026 (Phase 1/3)

<a id="log-0201"></a>

### Kiểm chứng triển khai

Nguồn: `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md`

05/10/2026 — **Cả năm mục Founder review đã chốt:**15 trạm, ba mini game+ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo từ lúc tạo hồ sơ đã chốt; miền số tăng dần trong10→đến20 đã chốt. Chưa source change/migration/publish/asset generation. Owner trải nghiệm/scope: [plan Founder](phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md); owner art: [art/audio](phases/phase-03-grade1-expansion/subtraction-river-art-and-audio.md). Giữ Làng Cộng đã nghiệm thu và mọi chỉnh sửa Admin, không bootstrap lại baseline source.

<a id="log-0202"></a>

### Kiểm chứng triển khai

Nguồn: `docs/phases/phase-02-admin-platform/04-exam-client.md`, `docs/phases/phase-02-admin-platform/05-verification.md`, `docs/phases/phase-02-admin-platform/README.md`, `docs/phases/phase-02-admin-platform/admin-ui-redesign-plan.md`, `docs/phases/phase-02-admin-platform/screen-inventory.md`

> **Runtime 02/10/2026:** AUTH/MFA, sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai theo yêu cầu Founder. [Source/evidence/hạn chế](CHANGELOG.md#log-0078); trạng thái cũ nói “chưa có source/chỉ fixture” được thay bởi cập nhật này. Migration, cấu hình dịch vụ và Founder QA còn pending. Browser audio mặc định; AUDIO-001 vẫn OPEN.

<a id="log-0203"></a>

### Kiểm chứng triển khai

Nguồn: `docs/phases/phase-02-admin-platform/03-admin-cms.md`

> **Runtime 02/10/2026:** Quyền Admin được xác thực trực tiếp qua Google OAuth + `ADMIN_EMAILS`. Toàn bộ cơ chế mã OTP/MFA nội bộ đã BÃI BỎ HOÀN TOÀN theo chỉ đạo của Founder để tối ưu trải nghiệm và loại bỏ lỗi cản trở khi lưu nháp. Sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai. [Source/evidence/hạn chế](CHANGELOG.md#log-0078).

<a id="log-0204"></a>

### Output đã generate/gắn canonical — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/04-asset-generation-prompts.md`

### Output đã generate/gắn canonical — 04/10/2026

11 output hoàn tất; prompt nguyên văn/provenance trong sidecar cạnh PNG. Không crop mockup, không sửa ảnh bằng Python.

| ID | Runtime file trong shared | Consumer |
|---|---|---|
| `phase3_counting_plate_peach` | `props/phase3/counting-plate-peach-v1.png` | 03H, 03GPlus |
| `phase3_counting_plate_mint` | `props/phase3/counting-plate-mint-v1.png` | 03H, 03GPlus |
| `phase3_counting_stick` | `props/phase3/counting-stick-v1.png` | 03H, 03GPlus |
| `phase3_measure_rod` | `props/phase3/measure-rod-v1.png` | 03I, 03GPlus |
| `phase3_calendar_board` | `props/phase3/calendar-board-v2.png` | 03K, 03GPlus |
| `phase3_calendar_cell` | `props/phase3/calendar-cell-v1.png` | 03K, 03GPlus |
| `phase3_cube` | `props/phase3/cube-v2.png` | 03L, 03GPlus |
| `phase3_cuboid` | `props/phase3/cuboid-v2.png` | 03L, 03GPlus |
| `phase3_cylinder` | `props/phase3/cylinder-v1.png` | 03L, 03GPlus |
| `phase3_cone` | `props/phase3/cone-v1.png` | 03L, 03GPlus |
| `phase3_learning_meadow` | `backgrounds/phase3/learning-meadow-v1.png` | 03H, 03I, 03J, 03K, 03L, 03EPlus, 03GPlus |

Agent inspect/frame/alpha và typecheck PASS; Founder art/Canvas QA pending. Canonical lịch/cube/cuboid v2 giữ v1 cũ.

<a id="log-0205"></a>

### Asset/action hiện tại av_005 — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/02-client-ui-animation.md`

## Asset/action hiện tại av_005 — 04/10/2026

Founder xác nhận theo mô tả12 trạm mới. Mẫu đầu Giỏ quà của thỏ: reuse nền/giỏ/táo/UI/selected avatar/Nene; chuẩn bị `orchard_supply_tray` và `white_rabbit_orchard_actions` trước code. Thỏ có pose idle nhìn giỏ, blink, đưa tay nhận, vui ôm quanh giỏ runtime rời. Idle/blink không chặn input; đúng chuyển receive→happy hữu hạn, reduced motion giữ pose cuối; sai giữ vật thể và trả thẻ, không lộ số cần thêm. Frame/baseline đo từ output, không giả định sheet đạt đều. Chưa nối runtime/QA. Bài hai chuyến av_015/016/018 theo bản12 trạm: điền tổng sau từng chuyến và giữ đồ vật xuyên bước; compiler dang dở không thay contract này.

<a id="log-0206"></a>

### Implemented trial interaction delta — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/02-client-ui-animation.md`

## Implemented trial interaction delta — 04/10/2026

[Report3.B](phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md) distinguishes actual motion from the earlier storyboard. H2 split now fades the generated tie120ms and spreads ten rods280ms; bind remains a state change (not a multi-frame rope wrap); clock snaps to exact-hour steps around fixed pivot; new task boards use shared correct/wrong feedback and result hold; bus passenger tap/drag moves260ms, helper step is immediate, bus departure waits for a correct answer's feedback. Shape/model/length/week provide drag and tap alternatives. Estimate locks its chosen number before revealing ruler and keeps the same object scale. Scene work maps persist manipulation state across redraw/resize. No claim of visual/mobile acceptance: these simplified trial motions are for Founder testing and subsequent tuning.

<a id="log-0207"></a>

### 04/10/2026 — Gameplay trial asset delivery

Nguồn: `docs/phases/phase-03-grade1-expansion/asset-reuse-matrix.md`

## 04/10/2026 — Gameplay trial asset delivery

D-05/03M đã được Founder giữ scope và yêu cầu layout riêng trong chốt04/10; dòng “chưa authorized” ở baseline02/10 bên trên là lịch sử. Runtime3.B dùng bàn luyện/forest clearing chung trước khi làm art từng đảo. Reuse canonical UI/glyphs/geometry/flat shapes/Nene/chosen avatar và NPC thỏ/Nhím; không crop mockup. Bốn gap ban đầu đã generate bằng built-in image_gen, prompt/provenance bên cạnh, registry status agent-inspected-awaiting-Founder-QA:

| AssetId | File chuẩn | Consumer |
|---|---|---|
|phase3_bus|assets/shared/props/phase3/bus-v3.png|03M +boss child bus|
|phase3_bus_stop|assets/shared/props/phase3/bus-stop-v2.png|03M +boss child bus|
|phase3_clock_face|assets/shared/props/phase3/clock-face-v1.png|03J +boss child clock|
|phase3_cube|assets/shared/props/phase3/cube-v1.png|03L +boss child solid/model|
|phase3_cuboid|assets/shared/props/phase3/cuboid-v2.png|03L +boss child solid/position|

Bus v1/v2 retained, canonical bus points v3 after Founder feedback; cuboid v1 retained, canonical points v2; no approved older family overwritten. Raw alpha preserved and inspected, corner alpha0. Soft generator edge/halo still needs actual Canvas review. Detailed report links all consumers and manual art checks; no island backgrounds generated in this gate.

<a id="log-0208"></a>

### Canonical revisions H/I/K/L — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/asset-reuse-matrix.md`

## Canonical revisions H/I/K/L — 04/10/2026

H1/H2: `phase3_counting_plate_peach`, `phase3_counting_plate_mint`, `phase3_counting_stick` mới + reuse `phase3_bundle_tie`,10 instance que/bó. I1–I3: `phase3_measure_rod` mới +reuse thước. K: `phase3_calendar_board` v2 +`phase3_calendar_cell` mới. L: cube/cuboid v2 +cylinder/cone v1; reused cùng ID qua L1–L3/B10. H/I/J1/J2/K/L/variants/B10 dùng `phase3_learning_meadow`; garden có bàn chỉ J3 đồ ăn. [11 file/prompt/consumer§11.1](CHANGELOG.md#log-0210). 8 ID mới/3 revision, Founder QA pending.

<a id="log-0209"></a>

### Làng Phép Cộng — map slice 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/asset-reuse-matrix.md`

## Làng Phép Cộng — map slice 04/10/2026

Reuse landmark `island_addition_village`, ảnh grayscale khóa, lock/cloud, HUD, signs, sparkle/glow, actor của bé, Nene, digits/math signs, canonical fruit and boss assets. New environment asset `assets/phase-03/addition-village-path-tile.png` (opaque 1774×887) được sinh độc lập để giữ trail dưới và negative space giữa; sidecar/prompt nằm cạnh file, consumer/path/revision trong `asset-manifest.json`. `WorldMapScene` preload theo vùng, scale giữ aspect ratio theo chiều cao và tái chế 2–3 panel. Gameplay và BossRun đảo Cộng dùng cùng backdrop nhằm giữ identity môi trường, không thêm PNG trùng.

Map tile đã được agent nhìn ở kích thước đầy đủ và có contour nâu kiểu storybook; pixel seam/scroll, readability trên thiết bị và chất lượng khi phủ token/node còn chờ Founder Canvas QA. Boss `av_019` có thêm badge táo vàng isolated RGBA (`assets/phase-03/addition-badge-v1.png`) thay vì dùng nhầm Forest badge; sidecar/prompt riêng, hiển thị ở VictoryScene. Cả hai asset status `generated-awaiting-Founder-QA`; không đánh dấu accepted. Chime ba nốt tạo bằng Web Audio hiện có, không có sound file mới/ENV.

<a id="log-0210"></a>

### 11. Sửa mỹ thuật H/I/K/L và nền bài học — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md`

## 11. Sửa mỹ thuật H/I/K/L và nền bài học — 04/10/2026

**Runtime hiện hành: `phase3-v20-chibi-manipulatives`.** Các ghi nhận v19 ở trên là lịch sử trước lượt sửa này. Cần đồng bộ Web và Game. 49 lựa chọn Admin, 35 hồ sơ lõi, 110 node dự kiến và dữ liệu 17 màn Rừng giữ nguyên; chưa triển khai map năm đảo.

- **H1:** hai đĩa gốm đào/xanh bạc hà có lòng kem trống thay hai bảng gỗ. Bó nguồn cao230px, que đơn cùng mẫu; mỗi bó dựng từ đúng10 que độc lập, dây buộc bạc hà dùng chung. Bé kéo/chạm bó vào đĩa chục, que vào đĩa đơn vị; vẫn có bớt và xác nhận. Các bó được xếp hàng để số lớn đến99 không tràn đĩa.
- **H2:** que rời cùng mẫu với H1, lớn hơn; kéo đủ10 que vào đĩa rồi buộc. Khi tách, dây mờ đi,10 que bung sang hai bên và giữ kết quả để đếm; reduced motion hiển thị ngay trạng thái cuối. Bó không phải ảnh vẽ sẵn có thể sai số que.
- **I1–I3:** que đo gỗ mật ong mới, đầu tròn, viền nâu rõ; chiều dài hiển thị vẫn tính từ số cm trong đề. Vật đo dày hơn để dễ nhìn, kéo căn đầu tại vạch0 như trước; không vẽ vạch hoặc đáp án trong bitmap.
- **K1–K3:** tờ lịch giấy có gáy vòng, đầu trang bạc hà, mép giấy cong; ô ngày/thẻ thứ là giấy nhỏ thay bảng/nút gỗ. Chữ, thứ và số ngày là nội dung runtime. Bố trí tháng tối đa6 hàng, màn nhỏ vẫn chuyển từng tuần/thẻ; không biến trò lịch thành tranh có số cố định.
- **L1–L3:** lập phương/hộp chữ nhật thay bằng đồ chơi khối pastel có mặt và chiều sâu rõ; thêm trụ và nón. Trong L1, Admin chọn khối mục tiêu và2–4 loại xuất hiện, có nhận dạng/ghép mẫu. Cấu hình cũ không có `solids` vẫn chỉ lập phương/hộp chữ nhật. Replay giữ tập khối Admin chọn. Trụ/nón là lựa chọn mở rộng để thử manual, chưa gán SGK hoặc placement đảo khi chưa xác minh nguồn.
- **Phép tính:** dấu trừ dùng tỷ lệ chiều cao nét so với dấu cộng từ cùng atlas, hết tình trạng kéo cả nét ngang lên chiều cao của dấu cộng. Thay hiển thị không đổi đáp án/blueprint.
- **Bối cảnh:** nền bãi cỏ mới không có bàn dùng H/I/K/L, J1/J2, bài tăng cường A/S/G và câu tương ứng trong B10. Bàn giữ cho J3 có đồ ăn/đồ uống; hoạt động cặp sách dùng bãi cỏ. Xe buýt giữ đường/trạm riêng. Không thêm bàn chỉ vì asset có sẵn.

### 11.1. Assets canonical đã generate và gắn code

11 ảnh độc lập:8 ID mới,3 revision của lịch/lập phương/hộp chữ nhật; tất cả thuộc shared registry, viền nâu chibi. 10 props có alpha, nền bãi cỏ opaque. Phiên bản cũ còn giữ, không trích pixel mockup. Prompt chính xác, source generator, kích thước/frame và consumer trong sidecar `.prompt.md` cạnh mỗi PNG và `apps/game/public/assets/shared/asset-manifest.json`.

| Canonical ID | File dưới `apps/game/public/assets/shared/` | Consumer |
|---|---|---|
| `phase3_counting_plate_peach` | `props/phase3/counting-plate-peach-v1.png` | 03H, 03GPlus |
| `phase3_counting_plate_mint` | `props/phase3/counting-plate-mint-v1.png` | 03H, 03GPlus |
| `phase3_counting_stick` | `props/phase3/counting-stick-v1.png` | 03H, 03GPlus |
| `phase3_measure_rod` | `props/phase3/measure-rod-v1.png` | 03I, 03GPlus |
| `phase3_calendar_board` | `props/phase3/calendar-board-v2.png` | 03K, 03GPlus |
| `phase3_calendar_cell` | `props/phase3/calendar-cell-v1.png` | 03K, 03GPlus |
| `phase3_cube` | `props/phase3/cube-v2.png` | 03L, 03GPlus |
| `phase3_cuboid` | `props/phase3/cuboid-v2.png` | 03L, 03GPlus |
| `phase3_cylinder` | `props/phase3/cylinder-v1.png` | 03L, 03GPlus |
| `phase3_cone` | `props/phase3/cone-v1.png` | 03L, 03GPlus |
| `phase3_learning_meadow` | `backgrounds/phase3/learning-meadow-v1.png` | 03H, 03I, 03J, 03K, 03L, 03EPlus, 03GPlus |

### 11.2. Ảnh modal khi cuộn về

Source giữ ảnh encoded trong bộ nhớ/IndexedDB, nhưng card virtual có thể tạo lại thẻ `<img>` và trình duyệt phải decode/paint lại. Chưa có browser evidence để kết luận đây là nguyên nhân duy nhất trên máy Founder. Đã bổ sung cache tối đa80 ảnh DOM đã decode; decode xong mới báo card có ảnh. Khi card trở lại vùng nhìn, gắn lại cùng ảnh trong layout effect, không tạo ảnh mới hoặc chụp lại scene vì cuộn. Các preset có slot riêng kể cả thumbnail giống nhau. Cache IndexedDB đọc thành công cũng đi vào memory cache. Khi vượt giới hạn/bộ nhớ bị trình duyệt thu hồi, ảnh có thể cần decode lại; không giữ49Canvas.

Source/asset/blueprint đổi vẫn invalidate đúng quy tắc ảnh mới. Lần đầu sau cập nhật art này có thể chụp lại; sau đó cuộn đi rồi về dùng cache. Đóng modal dừng renderer, cache ảnh tồn tại; mở lại đối chiếu revision hiện tại trước khi dùng cache.

### 11.3. Hướng dẫn review

Reload Admin và Game cùng phiên bản mới. Mở `/games/new?template=H1`, H2, I1/I2/I3, K1/K2/K3, L1/L2/L3, A03/S03 và J3; bật chơi thử khi cần thao tác. H1 thử23 và99, H2 bó/tách, lịch thử31 ngày với ngày1 là chủ nhật, L1 chọn cả4 khối rồi Chơi mới. Xem cỡ que/đĩa, mép lịch, vùng kéo và character trên màn nhỏ. Bài số không có bàn; J3 đồ ăn vẫn có bàn.

Trong modal: đợi một nhóm ảnh tải xong → cuộn xuống vài hàng → cuộn về → ảnh đã tải phải hiện lại không có skeleton/chụp mới. Search/filter rồi trở lại; đóng/mở thư viện; chọn mẫu và xem Canvas ngoài modal phục hồi. Sau lần đổi art, kiểm ảnh mới đúng scene.

**Evidence:** Game/Web typecheck PASS;11 file/prompt/registry/frame/alpha kiểm tra static. Chưa AI browser test, chưa Founder nghiệm thu Canvas/touch/art/performance; không deploy/seed/migration/Git mutation. Không ENV/key/service/dependency mới.

<a id="log-0211"></a>

### Gallery auto persistence và full batch server — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md`

## Gallery auto persistence và full batch server — 04/10/2026

Thay đổi toàn catalog hiện hành: modal load WebP từ backend trước; capture thiếu ngầm và tự lưu. Nút tạo lại toàn bộ gọi backend tạo batch bỏ cache, generation riêng; tiếp tục ngoài modal và resume sau tab đóng. Backend file counts xác nhận completed rồi notification trong Admin, không lấy callback client làm completion. Reuse R2/dev disk, không thêm ENV/dependency/migration. [Contract](phases/phase-03-grade1-expansion/admin-game-gallery.md#contract-triển-khai-hiện-hành--tự-chụp-tự-lưu-batch-và-thông-báo-server).

Evidence: `pnpm check:template-gallery` PASS với mock auth/network và temp storage, bao phủ auth/revision/batch guards, stored library không dựng Canvas, auto-save, fresh batch, server-completion-only notification và modal unsubscribe không dừng worker. Không AI browser test; chưa chụp/review ảnh49mẫu thật, chưa xác minh R2 thật/performance. Founder manual pending theo checklist contract. Web typecheck còn3lỗi ở shared `arithmetic-adventure.ts` của công việc đang chạy trong workspace; không có lỗi TypeScript gallery sau sửa.

### Gallery cleanup

Đã thêm cleanup API + Admin triggers/notification. Retention bảo vệ current đủ canonical keys, backup, active/fallback và grace 24h; DeleteObjects kiểm từng ack. `pnpm check:template-gallery` và Web typecheck PASS. R2 deletion thật/notification UI còn Founder manual QA pending; không mở browser hoặc đọc ENV. Mở lại Admin để backend chạy cleanup bằng session hiện có; thiếu bộ hiện tại đầy đủ thì cần hoàn tất batch trước.

<a id="log-0212"></a>

### Rà soát form 49 mẫu và hai lỗi Founder — 04/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md`

## Rà soát form 49 mẫu và hai lỗi Founder — 04/10/2026

| Mẫu | Tên | Giáo viên chỉnh trực tiếp |
|---|---|---|
| `count` | Chạm để đếm | Số lượng, đồ vật, cách trả lời |
| `largest` | Số lớn nhất / Rổ nhiều nhất | Rổ/thẻ, đồ vật, từng giá trị và phạm vi luyện tập |
| `smallest` | Số bé nhất / Rổ ít nhất | Rổ/thẻ, đồ vật, từng giá trị và phạm vi luyện tập |
| `number-line` | Tìm số còn thiếu | Số đầu, số ô; chạm ô muốn để trống |
| `compare-side` | So sánh hai nhóm đồ vật | Hai số lượng, chọn nhóm nhiều/ít hơn |
| `compare-sign` | Chọn dấu lớn, bé hoặc bằng | Hai số và dấu bé cần điền |
| `addition` | Kéo thả — phép cộng | Biểu thức cộng ngang, đáp án tự tính |
| `subtraction` | Kéo thả — phép trừ | Biểu thức trừ ngang, đáp án tự tính |
| `story` | Toán qua câu chuyện | Hai số trong câu chuyện và tổng tự tính |
| `categories` | Kiểm kê giỏ quà | Từng loại vật, số lượng, từng thẻ đáp án, bố cục |
| `match-groups` | Nối nhóm với số | Thêm/xóa nhóm, chọn vật và số lượng |
| `life-shapes` | Tìm hình quanh mình | Từng đồ vật/hướng xoay, hình cần đếm |
| `picture-sums` | Nối tổng bằng hình | Từng phép cộng ngang, chọn hình, thêm/xóa hàng |
| `composite` | Thám tử hình ghép | Mẫu sơ đồ, hàng/cột/phần, checkbox loại hình, cách đánh dấu/xoay |
| `shapes` | Ghép hình vào ô | Checkbox hình cần ghép |
| `boss` | Thử thách ba bước | Đếm nấm, phép cộng, so sánh — đủ ba câu ở cả Create/Edit |
| `sorting` | Sắp xếp số | Nhập riêng từng quả trứng, thêm/xóa, tăng/giảm |
| `H1` | Dựng số chục–đơn vị | Số cần dựng; diễn giải chục/đơn vị |
| `H2` | Bó / tách chục | Gom bó / tách bó |
| `H3` | Bảng số còn thiếu | Số đầu/hàng/cột, chạm ô trống |
| `I1` | Căn vạch 0 và đo cm | Độ dài và thước (cm) |
| `I2` | So sánh / xếp độ dài | Loại bài, từng độ dài, thêm/xóa vật, độ dài mục tiêu nếu cần |
| `I3` | Ước lượng rồi đo | Độ dài ước lượng/đo và thước |
| `J1` | Đọc giờ đúng | Giờ đúng |
| `J2` | Đặt kim giờ | Giờ cần đặt |
| `J3` | Ghép hoạt động với giờ | Giờ, dropdown hình hoạt động, tên đọc cho bé |
| `K1` | Dải thứ trong tuần | Loại bài tuần, dropdown tên thứ |
| `K2` | Tìm ngày trên lịch | Loại bài lịch, số ngày, thứ ngày 1; ngày hoặc thứ/tuần (tuần nhập từ 1) |
| `K3` | Hôm qua và ngày mai | Hôm qua/ngày mai, trả lời thứ/ngày, ngày mốc/lịch |
| `L1` | Nhận dạng hình khối | Loại nhận biết, khối mục tiêu, checkbox khối lựa chọn |
| `L2` | Đặt vật theo vị trí | Dropdown vị trí quả táo so với hộp |
| `L3` | Xây mô hình khối | Chạm 9 ô đặt/bỏ khối |
| `M1` | Xe buýt đón khách | Khách ban đầu/sức chứa, từng trạm lên xe |
| `M2` | Xe buýt trả khách | Khách ban đầu/sức chứa, từng trạm xuống xe |
| `M3` | Xe buýt nhiều trạm | Thêm/xóa trạm, từng số lên/xuống |
| `A02` | Nhảy tiến trên tia số | Phép cộng, dấu tính, đá số |
| `A03` | Phép cộng thiếu số | Biểu thức/ô bé điền, bối cảnh/giỏ/xe và đồ vật; hai đơn nếu chọn giao quà |
| `A04` | Chọn phép tính đúng | Phép tính theo tranh, đồ vật |
| `A05` | So sánh hai phép tính | Hai phép tính cạnh nhau, chọn đồ vật |
| `A06` | Biểu thức hai phép tính | Ba số và hai dấu theo biểu thức, ô bé điền, đồ đựng và đồ vật |
| `S02` | Nhảy lùi trên tia số | Phép trừ, dấu tính, đá số |
| `S03` | Phép trừ thiếu số | Biểu thức/ô bé điền, bối cảnh và đồ vật |
| `S04` | Chọn phép trừ theo tranh | Phép tính theo tranh, đồ vật |
| `S05` | Trừ qua hai bước | Ba số và hai dấu theo biểu thức, ô bé điền, đồ đựng và đồ vật |
| `S06` | Chọn dấu cộng hoặc trừ | Hai số, kết quả tự tính, dropdown dấu đúng |
| `G01` | Nghe tên và chọn hình | Checkbox hình trong khay, hình cần tìm |
| `G02` | Phân loại hình vào khay | Checkbox loại hình cần phân loại |
| `G07` | Ghép tranh rồi đếm hình | Các hình trong khay và từng mảnh tranh có thứ tự |
| `B10` | Boss đúng 10 câu | Nhân vật, 10 nhóm câu chọn dạng bài + form riêng; chọn câu con nếu dạng bài sinh nhiều câu |

### File thay đổi trong lượt form/preview này

- `apps/web/src/components/admin/teacher-controls.tsx`
- `apps/web/src/components/admin/legacy-teacher-fields.tsx`
- `apps/web/src/components/admin/phase3-fields.tsx`
- `apps/web/src/components/admin/category-fields.tsx`
- `apps/web/src/components/admin/composite-fields.tsx`
- `apps/web/src/components/admin/extreme-fields.tsx`
- `apps/web/src/components/admin/life-shape-fields.tsx`
- `apps/web/src/components/admin/match-groups-fields.tsx`
- `apps/web/src/components/admin/picture-sums-fields.tsx`
- `apps/web/src/components/admin/game-template-picker.tsx`
- `apps/web/src/app/(admin)/games/new/page.tsx`
- `apps/web/src/app/(admin)/games/[id]/edit/page.tsx`
- `apps/game/src/ui/arithmeticAdventure.ts`
- `apps/game/src/ui/arithmeticJourney.ts`
- `apps/game/src/models/lessonSession.ts`
- `apps/game/src/preview-entry.ts`
- `packages/shared-types/src/arithmetic-adventure.ts`
- `scripts/check-teacher-forms.cjs`
- `package.json`
- `README.md`
- `SETUP_AND_DEPLOYMENT.md`
- `.env.example`
- `docs/phases/phase-03-grade1-expansion/README.md`
- `docs/phases/phase-02-admin-platform/03-admin-cms.md`
- `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`
- `docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md`

Kiểm tra bổ sung `pnpm check:admin-style` chưa pass: assertion cũ đòi background `#fff1f2`, CSS hiện dùng semantic token `hsl(var(--error-subtle))`. Lượt này không sửa stylesheet hoặc assertion đó; lỗi đối chiếu màu này không nằm trong kiểm tra 49 form/gameplay. Không tuyên bố toàn bộ suite pass. `.env.example` chỉ được append ghi chú, không mở/đọc nội dung ENV. Không commit/push/deploy hoặc sửa dữ liệu thật.

HTTP local: `/games/new` trên port 3000 và `/preview.html` trên port 5174 trả 200. Đây là kiểm endpoint, không phải kiểm Canvas bằng trình duyệt. H2 hiển thị mặc định hai que thừa đúng runtime; không ghi lại seed hoặc default catalog.

<a id="log-0213"></a>

### Ghi nhận tiến độ và kiểm chứng

Nguồn: `README.md`

**Trạng thái hiện hành — 04/10/2026:**
- **Rừng Số Học:** 18 placements gồm 17 game thường và boss cuối; `nf_018` là game xe buýt 03M ngay trước boss. Pool boss chọn ngẫu nhiên 10 game thường khác nhau, nên có thể chọn xe buýt. Source đã cập nhật; database catalog cần lần seeding kế tiếp để nhận level mới.
- **Phase 3:** scope được cập nhật lên 111 nodes (18 placement Rừng +93 node năm đảo mới).
- **Phase 1:** **DONE 100%**, toàn bộ map/tủ đồ đã fix hoàn tất trên baseline `266df0a`, không còn bug tồn đọng.
- **Phase 2 (Admin Platform, School Ingestion & Client Exam Quest):** **ĐÃ CÓ UI/BACKEND, CHƯA HOÀN TẤT INTEGRATION**. [Audit và issues còn mở](phases/phase-02-admin-platform/open-issues.md).
  + **Gói 2.1 (Screen Delta, Contracts & Mockups):** Đã chốt Screen Inventory (`screen-inventory.md`) và trọn bộ 5 Design Manifest & Prompt Sidecars trong `docs/phases/phase-02-admin-platform/mockups/`.
  + **Gói 2.2 (Resource & Asset Audit & Fixtures):** Đã chốt `asset-resource-matrix.md` và tài liệu fixtures kiểm thử (`fixtures/grade1-sample-exam.json`).
  + **Gói 2.3A (Backend Foundation & Neon Postgres Migration):** Mở rộng 18 bảng schema mới, script seed idempotent `seed-phase2-content.mjs`, module phân quyền `admin-auth.ts`, route `/api/admin/session`.
  + **Gói 2.3B (Manual Bank, Dynamic Catalog, Review Canvas & Curriculum Tree):** Hoàn thành API Dynamic Catalog `/api/learning/catalog`, bộ Game Bank CRUD APIs `/api/admin/games*`, API Cây kỹ năng SGK `/api/admin/curriculum`, trang Kho Game (`/games`), trang Tạo Game (`/games/new`), trang Cây Kỹ Năng SGK Lớp 1 (`/curriculum`), và trang dữ liệu preview (`/games/[id]/preview`). Canvas sandbox pinned revision và server publish gate đã code; QA môi trường thật pending.
  + **Gói 2.3C (AI Ingestion Pipeline, Auto-Mapping, Auto-Pass & Cloudflare R2 Purge):** Hoàn thành API `/api/admin/documents*`, luồng fixture tài liệu, trang Tải lên (`/documents/upload`), trang Split-View Rà soát OCR (`/documents/[jobId]/review`), và chốt duyệt fixture (Screen 16D). Tích hợp **AI Auto-Mapping & Auto-Pass**: Tự động bóc tách ngữ nghĩa toán học, chọn mini-game tối ưu từ Game Catalog, kiểm định tính hợp lệ toán học (Deterministic Validation) và **tự động duyệt thẳng (Auto-pass)** các câu hợp lệ thành blueprint vào Kho Game. Các câu chưa map được hoặc có cảnh báo giữ trạng thái `pending` với thẻ Đỏ nổi bật để Admin xử lý nhanh, hỗ trợ nút **"Duyệt tất cả câu hợp lệ" (Batch Approve)** 1-chạm. Đã tích hợp cấu hình Gemini API Key & Model trực tiếp trong DB/UI mà không cần phụ thuộc biến môi trường cứng.
  + **Gói 2.3D (Learners & Exam Admin):** Hoàn thành trang Quản lý học viên Read-only (`/users`), trang Soạn & Phát đề thi (`/exams`, `/exams/new`) với 2 cơ chế Broadcast All & Targeted Selected, API `/api/admin/exams/[examId]/dispatch`.
  + **Gói 2.4 (Client Exam Quest, Dynamic Map Placements & Level Path Integration):** Nâng cấp Hòm Thư (`RemediationQuestScene.ts` - Màn 05) với Tab Thư Đề Thi, và xây dựng **Trang Exam Level Path chuyên biệt (`ExamLevelPathScene.ts` - Màn 05A)** trên Canvas 2D Phaser 4.2.1. Đã triển khai cơ chế **Định vị Trạm Chơi Động & Cờ Boss trên Bản Đồ Game** (màn xuất bản tự động nối tiếp thành Trạm 11, 12...), kết hợp **Virtual Background Panel Recycling & Viewport Frustum Culling** (chống dãn méo ảnh, bộ nhớ VRAM cố định $O(1)$, duy trì 60 FPS tuyệt đối).
  + **Kiểm thử chất lượng:** Toàn bộ monorepo (`packages/shared-types`, `apps/game`, `apps/web`) đạt **typecheck PASS 100% (0 errors)**. Ready để Founder manual test!

<a id="log-0214"></a>

### Ghi nhận tiến độ và kiểm chứng

Nguồn: `README.md`

**Admin game builder — 03/10/2026:** `/games/new` và `/games/[id]/edit` dùng bố cục form + Phaser Canvas preview động; chỉnh config thấy ngay mà chưa cần lưu. Draft preview dùng GAME_ORIGIN và session bridge hiện có, khóa thao tác, không ghi đáp án/tiến trình. Lỗi tạo game phân biệt migration thiếu, catalog/seed lệch và xung đột thứ tự. Gameplay rollout vẫn cần migration/seed như hướng dẫn hiện tại; không có biến ENV mới.

<a id="log-0215"></a>

### Ghi nhận tiến độ và kiểm chứng

Nguồn: `docs/phases/phase-03-grade1-expansion/04-asset-generation-prompts.md`

Status: asset/source inspected, code integrated, Founder art/Canvas QA pending. New island story backgrounds, boss arena/progress props and needed story action frames must still follow per-screen gap/design/generation/manual review; this cast delivery does not accept five island screens.

<a id="log-0216"></a>

### Ghi nhận tiến độ và kiểm chứng

Nguồn: `docs/phases/phase-03-grade1-expansion/npc-island-cast.md`

**Trạng thái hiện hành:** 10 NPC đã generate, đăng ký canonical và gắn vào xe; tất cả chờ Founder QA; các cặp trên là model/cast dùng chung, chưa tự tạo màn đảo hay thay chuyện Gấu–Nhím của Rừng. Chưa có story editor chọn NPC ở legacy. Bộ asset được registry hóa để các màn đảo sử dụng sau khi placement được review. Xe dùng cả 10 bạn mới +thỏ/Nhím hiện có; 7 khách đầu có 7 loài khác nhau. Không nhân bản cùng mặt khi pool còn nhân vật khác.

<a id="log-0217"></a>

### Catalog Admin Cộng — evidence local05/10/2026

Nguồn: `docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md`

Kiểm HTTP local ngày05/10: `/api/learning/catalog?regionId=addition_village` trả `source: database`,15 levels tất cả published, boss `av_019` order15/revision `av_019_cms_import_v3`. Đây là endpoint client lấy nội dung Admin xuất bản, không đọc ENV/DB trực tiếp. Chưa kiểm production hoặc Admin UI/Canvas.

| Order | ID | Revision | Ghi nhận |
|---|---|---|---|
|1–11 | av_001,av_002,av_005,av_009,av_010,av_012,av_008,av_014,av_015,av_016,av_018 | từng ID + `_cms_import_v3` | Baseline illustrated nhập CMS, giữ nguyên. |
|12 | gm_1791164087332_80h4j | gm_1791164087332_80h4j_v1 | Thêm dâu vào xe: A06/two_ops/cart,2+3+4,berry,journeyVersion2. |
|13 | gm_1791153491366_3qe0k | gm_1791153491366_3qe0k_v1 | Giảm bớt hàng trên xe: S05/two_ops/cart,9−2−3,tree_apple,không journeyVersion trong payload. |
|14 | gm_1791165091400_l4bal | gm_1791165091400_l4bal_v1 | Kiểm tra táo trong giỏ: S03/two_ops/missing,b thiếu,9−4 rồi op2+,journeyVersion2. |
|15 | av_019 | av_019_cms_import_v3 | Boss10 rounds, actor boss_addition_lion,playsRequired1. |

Ba game gm_* có campaignConfig playsRequired3, reward/replay khác boss. Giữ **đúng config Admin**, không áp rule12 nguồn cũ hoặc coi tất cả replay là practice-only zero reward. Trạm13/14 là nguồn tham khảo phép trừ thật đã có trong Admin; phải kiểm compiler/runtime/parity trong gate triển khai, không sửa lại payload Founder trong lượt plan.


<a id="log-0218"></a>

### Ghi nhận scope/handoff lịch sử

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

**Mục tiêu hiện hành:** Sau bổ sung xe buýt Rừng ngày 04/10, cập nhật scope thành **111 node curated** trên sáu đảo: 18 placement Rừng (17 game thường + boss) +93 node ở năm đảo mới; boss đã tính trong số node. Gameplay/Admin source đã có, Founder QA pending. Theo chỉ đạo mới, triển khai từng đảo trọn gói từ Làng Phép Cộng; không chờ QA toàn catalog, nhưng không ghi phần chưa xem là accepted. Lớp 2–5 vẫn thuộc Phase 4.

<a id="log-0219"></a>

### Ghi nhận scope/handoff lịch sử

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

**Gate 3.A — lịch sử audit 04/10/2026:** [catalog-source-audit-2026-10-04.md](phases/phase-03-grade1-expansion/catalog-source-audit-2026-10-04.md) xác minh tại thời điểm audit 17 preset Admin, 14 layout, 13 mechanic, 17 seed Rừng; đích lúc đó là 35 hồ sơ/20 layout và 110 node. Bổ sung `nf_018` sau audit nâng scope map lên111; không đổi catalog Admin. 3.B đã được triển khai trong source; QA runtime/Founder vẫn pending. Theo handoff hiện hành, bắt đầu 3.D/3.E theo từng đảo, trước tiên Làng Phép Cộng.

<a id="log-0220"></a>

### Ghi nhận scope/handoff lịch sử

Nguồn: `docs/phases/phase-03-grade1-expansion/README.md`

**Handoff lịch sử — 02/10/2026 và quyết định trình tự cũ 04/10:** baseline 64 level/54 màn và các bảng 64-row/54-card được giữ làm lịch sử truy vết. Phạm vi 110 node/các bảng chi tiết là snapshot lịch sử; scope hiện hành là 111 node sau bổ sung xe buýt Rừng. Catalog draft 35 hồ sơ, 33 công thức, 03M riêng và boss 10 lượt vẫn còn hiệu lực. Riêng trình tự “Founder thử hết catalog rồi mới dựng đảo” đã được Founder thay đổi: nay làm đảo trọn gói từng cái, Cộng trước, sau đó Trừ, Hình, Đo, Thời gian. Overview dự kiến trái sang phải, trên xuống dưới, Rừng ở góc trên trái. Source 3.B đã có; QA còn pending.

<a id="docs-migrated-addition-village-delivery"></a>
<!-- log-meta: {"taskId": "docs-migrated-addition-village-delivery", "features": ["addition_village"], "ids": [], "eventDate": "2026-10-04", "status": "historical", "decisionStatus": "superseded", "owner": "docs/phases/phase-03-grade1-expansion/implementation-plan.md"} -->

## Snapshot lịch sử: docs/phases/phase-03-grade1-expansion/addition-village-delivery.md

Nguồn: `docs/phases/phase-03-grade1-expansion/addition-village-delivery.md`; nhập 05/10/2026. Không dùng scope/state cũ làm chỉ đạo hiện hành.

<!-- preserved-source: docs/phases/phase-03-grade1-expansion/addition-village-delivery.md -->
<a id="doc-moved-0414d5df-bàn-giao-source--làng-phép-cộng"></a>
# Bàn giao source — Làng Phép Cộng

Lịch sử triển khai/kiểm chứng xem [Nhật ký dự án](CHANGELOG.md); không append log vào đặc tả này.

<a id="doc-moved-0414d5df-sửa-phản-hồi-mở-map-từ-cài-đặt-cha-mẹ--04102026"></a>
## Sửa phản hồi mở map từ cài đặt cha mẹ — 04/10/2026

- Khi cha mẹ bật Vượt cấp từ HUD trên bản đồ, nút quay lại đưa về overview để nhìn thấy Làng Phép Cộng vừa mở. Cờ reveal chờ được lưu theo hồ sơ bé; lần vào overview tiếp theo phát reveal một lần rồi xóa cờ chờ.
- Overview chỉ đặt một cặp `chosenAvatarId` + Nene trên đảo đích hiện hành. Trước đây mỗi đảo đang mở đều tự thêm một cặp, nên khi mở Phép Cộng bản đồ hiện hai bé và hai Nene.
- Canvas/manual QA cho reveal và bố cục nhân vật vẫn chờ Founder kiểm tra; không xem ảnh đính kèm là nghiệm thu.

<a id="doc-moved-0414d5df-quyết-định-trình-tự-và-mở-đảo"></a>
## Quyết định trình tự và mở đảo

- Overview sắp các landmark trái sang phải, hàng trên xuống dưới: **Rừng Số Học → Làng Phép Cộng → Sông Phép Trừ** ở hàng trên; ba đảo còn lại ở hàng dưới. Rừng ở góc trên trái, Phép Cộng đứng ngay sau nó trên bản đồ.
- Với hồ sơ thường, Làng Phép Cộng mở khi đã hoàn thành toàn bộ **18 placement Rừng** hiện hành, gồm xe buýt `nf_018` và Boss `nf_010`. Fast-track hiện hành giữ quyền bỏ qua khóa phục vụ thử nghiệm.
- Khi bé quay từ đường Rừng về overview sau điều kiện mở, landmark Phép Cộng chuyển từ xám sang màu. Reveal chạy một lần theo hồ sơ bé và có bản rút gọn khi reduced motion bật. Các đảo khác chưa đổi điều kiện khóa.
- Chạm landmark Phép Cộng đưa bé vào `region-level-path?regionId=addition_village`, một màn riêng không chồng node lên overview. Nút quay lại giữ focus/scroll theo vùng.

<a id="doc-moved-0414d5df-19-placement-của-làng-phép-cộng"></a>
## 19 placement của Làng Phép Cộng

Các nội dung là bài luyện bổ trợ phép cộng đến 20, dùng các profile A02–A06 đã có. Tên câu chuyện/đạo cụ không tuyên bố trùng trang SGK cụ thể.

| Node | Profile | Trạm trên đường đi | Cách chơi |
|---|---|---|---|
| `av_001–av_004` | A02 | Nhảy qua lối mòn · Bước tới vườn dâu · Qua cầu quả táo · Tới cổng làng | Nhảy tiến trên tia số với số đầu/bước khác nhau. |
| `av_005–av_008` | A03 | Đếm giỏ quả · Tìm số còn thiếu · Giúp bạn sóc nhặt quả · Lấp đầy giỏ mây | Tìm tổng hoặc số hạng còn thiếu trong phép cộng. |
| `av_009–av_011` | A04 | Chọn phép tính đúng · Gom quả vào rổ · Quầy hàng tí hon | Chọn biểu thức cộng khớp câu chuyện. |
| `av_012–av_014` | A05 | So hai giỏ quả · Giỏ nào nhiều hơn? · Cân bằng quầy hàng | So sánh hai phép cộng bằng `>`, `<`, `=`. |
| `av_015–av_018` | A06 | Gom quả qua hai lượt · Chuẩn bị tiệc làng · Giúp mèo con bán hàng · Bữa tiệc vườn quả | Tính lần lượt hai bước cộng, kết quả trong phạm vi 20. |
| `av_019` | BossRun | Thử thách Sư Tử Vàng | Mười lượt chọn ngẫu nhiên, 10 game khác nhau từ 18 trạm trước; identity Sư Tử Vàng, thưởng completion một lần. |

Mỗi trạm dùng số thứ tự placement, tên bảng gỗ, trạng thái khóa/đang mở/đã qua, nhân vật đã chọn và Nene. Lượt chơi vẫn đi qua validator/attempt/reward hiện có. Replay tạo practice blueprint với seed; fallback không làm gãy scene.

<a id="doc-moved-0414d5df-bối-cảnh-và-animation"></a>
## Bối cảnh và animation

- Dùng landmark Làng Phép Cộng canonical đã có trên overview. Đường đi dùng background mới: vườn cây ăn quả, nhà làng, hàng rào hoa, cầu nhỏ và lối đá sáng màu chạy qua phần dưới; giữa màn giữ khoảng trống cho route và bé.
- Runtime giữ tỉ lệ ảnh theo chiều cao viewport, tái dùng hữu hạn các panel nền khi vuốt xa và cắt node ngoài khung nhìn. Không kéo ngang một panel thành cả con đường. Cụm sparkle nhỏ nhấp nháy/bồng bềnh dọc route; reduced motion tắt chuyển động lặp.
- **Reveal khi mở:** ghi cờ đã xem trước khi phát animation; landmark màu hiện ở vị trí cố định, ánh sao ấm mở dần và sparkle bung nhẹ trong khoảng 620–780 ms. Âm ba nốt chuông ngắn đi cùng lời mời tiếng Việt; không thay luật mở khóa hay làm lệch các landmark khác.
- **Chọn đảo:** avatar đúng `chosenAvatarId` nhún/nhảy qua cổng, Nene xoay/vẫy; sau đó overview chuyển sang path riêng. **Di chuyển giữa node:** avatar/Nene nhảy theo route có squash nhẹ hiện hành. **Boss:** `BossRun` dùng Sư Tử Vàng, mười biểu tượng quả táo tiến độ và nền đảo Cộng; các lượt chọn tái dùng game A02–A06.
- Sound cue dùng Web Audio tạo tại chỗ, theo cài đặt mute/effects; không fetch nhạc hoặc thêm ENV. Giọng dẫn vẫn theo voice service, không tự bật speech trong lúc người dùng đang nhập.

<a id="doc-moved-0414d5df-asset-register"></a>
## Asset register

- Reuse: `island_addition_village`, ảnh xám khóa cùng landmark, `wooden_sign`, lock/cloud, sparkle/glow, HUD, selected avatar/Nene, số và dấu toán, fruit token, Sư Tử Vàng và apple reward hiện có.
- New: [`addition-village-path-tile.png`](../apps/game/public/assets/phase-03/addition-village-path-tile.png), 1774×887 opaque PNG cho path/gameplay/Boss backdrop; [`addition-badge-v1.png`](../apps/game/public/assets/phase-03/addition-badge-v1.png), 1292×1217 alpha PNG riêng cho phần thưởng boss. Prompt/provenance nằm ở sidecar cạnh mỗi file.
- Manifest: [`asset-manifest.json`](phases/phase-03-grade1-expansion/asset-manifest.json). Ảnh tile đã được agent xem ở kích thước đầy đủ; Founder vẫn cần kiểm tra chỗ nối, độ tương phản node, composition, art và Canvas thực tế. Không ghi status art-approved.

<a id="doc-moved-0414d5df-điểm-đã-nối-trong-source"></a>
## Điểm đã nối trong source

- `WorldMapScene`: thứ tự landmark mới, trạng thái mở Phép Cộng, reveal lưu một lần, enter/return theo vùng, catalog/focus riêng, path background, recycling/culling, actor animation.
- `regionPath`: catalog offline 18 Rừng / 19 Cộng, blueprint resolver Addition và điều kiện kiểm tra unlock.
- Shared content: 19 blueprint tĩnh cho offline mode, dùng chung compiler A02–A06 và practice generator.
- Game/API: catalog fallback region Cộng; complete-level validator nhận blueprint static; server kiểm completion Rừng và thứ tự placement Cộng; BossRun truy vấn đúng region; Addition reward có badge ID riêng và VictoryScene hiển thị badge vườn quả.
- Gameplay backdrop cho level thuộc `addition_village`; chime mở đảo qua sound service.
- Visual revision thay đổi theo source + toàn bộ assets; ảnh cũ trong modal game mất hiệu lực. Chụp thumbnail thật mới chưa được browser/Founder review và đang pending.

<a id="doc-moved-0414d5df-một-lượt-review-founder-cần-làm"></a>
## Một lượt review Founder cần làm

1. Từ profile thường hoàn thành đủ 18 trạm Rừng, quay ra world overview: kiểm tra vị trí sáu đảo, Cộng chuyển màu/reveal một lần và âm chuông; refresh/re-enter để chắc reveal không lặp.
2. Chạm Cộng: xem seamless tile ở cạnh nối khi cuộn xa, đường đá không méo, node không bị crop, touch/pan không mở nhầm node, badge Boss nằm ở `av_019`.
3. Chơi nhanh một mẫu A02, A03, A04, A05, A06; kiểm câu dễ đọc, số/đáp án/đạo cụ phù hợp và avatar đúng nhân vật bé chọn.
4. Mở thử Boss Sư Tử Vàng: 10 lượt, không trùng game nếu còn đủ lựa chọn, actor/ảnh táo/bối cảnh đúng chủ đề; thử mute/effects và reduced motion.
5. Gửi ảnh/video hoặc comment theo node/art/motion; giữ checklist art/runtime/UX ở `pending` cho đến khi xử lý xong.

**Chưa làm trong gói này:** sửa blueprint 17 game Forest theo góp ý sau manual QA; tạo mockup ảnh màn hình; thay đổi luật mở các đảo Trừ/Hình/Đo/Thời gian; nạp 19 placement Addition vào database production. Catalog runtime fallback chạy được khi database trống, còn publish DB là thao tác tích hợp riêng.

<a id="doc-moved-0414d5df-đường-đi-riêng-theo-đảo--founder-05102026"></a>
## Đường đi riêng theo đảo — Founder 05/10/2026

Mỗi đảo được có hình dáng path, khoảng cách trạm, nhịp cao độ và bước nhảy riêng để đa dạng theo địa hình. Chỉ component node, bảng tên dưới node `(0,80)`, kích thước, typography, hit area và quy cách mỹ thuật phải đồng nhất theo AGENTS §22. Không ép toàn bộ map dùng bước ngang 260px của Rừng.

Làng Phép Cộng hiện dùng `REGION_PATH_CONFIGS.addition_village`: trạm đầu x=270, bước ngang290px, nhịp y ở canvas cao1080 là `[680,620,710,580,670,590,460,580,470,360,690,580,700]`, lặp theo catalog và co theo chiều cao; đuôi cuộn300px. `layoutPath(catalog,height,regionId)` và `pathWidth(levels,regionId)` cùng chọn cấu hình vùng khi vào đảo, resize hoặc revalidate catalog. Bé vẫn nhảy tới đúng tọa độ node bằng hop component chung, có reduced motion. Giữ catalog/revision/placement Admin hiện hành; sửa đường đi không thay nội dung game hay đáp án.

Reuse toàn bộ asset hiện có; không ENV, key, schema hoặc migration mới. Founder manual QA hình dáng đường đi, khoảng cách, cuộn cuối tuyến, resize và bước nhảy còn pending. Gallery fingerprint tự invalidation theo source Game; không tự browser capture.
<!-- /preserved-source: docs/phases/phase-03-grade1-expansion/addition-village-delivery.md -->

<a id="docs-migrated-addition-village-runtime-handoff-2026-10-04"></a>
<!-- log-meta: {"taskId": "docs-migrated-addition-village-runtime-handoff-2026-10-04", "features": ["addition_village"], "ids": [], "eventDate": "2026-10-04", "status": "historical", "decisionStatus": "superseded", "owner": "docs/phases/phase-03-grade1-expansion/implementation-plan.md"} -->

## Snapshot lịch sử: docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md

Nguồn: `docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md`; nhập 05/10/2026. Không dùng scope/state cũ làm chỉ đạo hiện hành.

<!-- preserved-source: docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md -->
<a id="doc-moved-6071d0be-làng-phép-cộng--runtime-12-trạm-founder-đã-nghiệm-thu"></a>
# Làng Phép Cộng — runtime 12 trạm, Founder đã nghiệm thu

Lịch sử triển khai/kiểm chứng xem [Nhật ký dự án](CHANGELOG.md); không append log vào đặc tả này.

<a id="doc-moved-6071d0be-bé-sẽ-chơi-gì"></a>
## Bé sẽ chơi gì

| Thứ tự / ID | Thao tác và phản hồi đã nối | Câu mặc định |
|---|---|---|
| 1 / av_001 | Kéo đá hoặc chạm chọn–chạm đích. Đúng mới nhảy lần lượt; đá dùng idle/land/settled. | 2 + 3 = 5 |
| 2 / av_002 | Mang từng quả mọng vào giỏ rồi kéo thẻ tổng. Sai giữ quả đã thêm. | 4 + 3 = 7 |
| 3 / av_005 | Tự thêm táo cho bằng giỏ mẫu, lấy lại để sửa, kéo thẻ phần thêm; thỏ nhận giỏ. | 3 + 2 = 5 |
| 4 / av_009 | Kéo thẻ phép cộng cho hai khay bánh; đúng bánh vào hộp rồi đóng nắp. | 2 + 3 |
| 5 / av_010 | Giao hai giỏ thành phẩm tới hai đơn; giao đơn nào trước cũng được. Vị trí giỏ/người nhận thay theo lượt, đơn đúng còn nguyên, bạn vẫy nhận. | 2 + 4 và 3 + 4 |
| 6 / av_012 | Đếm hai cụm mỗi bên cân rồi kéo dấu; cân ban đầu ngang, chỉ nghiêng sau đúng. | 2 + 3 < 4 + 2 |
| 7 / av_008 | Xe có 8 quả, chỉ chuyển 5 quả thêm; khay mười và lẻ thể hiện số lượng. Đúng bánh quay và xe đi tới chợ. | 8 + 5 = 13 |
| 8 / av_014 | Thêm/lấy lại táo cho bằng giỏ 12; xác nhận phần thêm. Khay nhóm mười giữ quả đếm được; đúng buộc nơ và Nene nhận giỏ. | 9 + 3 = 12 |
| 9 / av_015 | Hai chuyến trên cùng xe, **điền tổng sau mỗi chuyến**. Chuyến sau bắt đầu bằng số đã nhận; bánh quay khi xe đi giữa điểm. | 2 + 3 = 5; 5 + 4 = 9 |
| 10 / av_016 | Kéo cả giỏ tới bàn; quả đổ lần lượt vào vị trí. Thỏ ở lượt đầu, Nene mang giỏ ở lượt sau. | 5 + 4 = 9; 9 + 3 = 12 |
| 11 / av_018 | Hai giỏ quà vào bàn tiệc; khay mười/lẻ, Sư Tử Vàng mừng, đèn lên và hai cánh cổng mở sau lượt cuối. | 8 + 5 = 13; 13 + 4 = 17 |
| 12 / av_019 | 10 vòng khác trạm từ pool 11, đủ 7 kiểu, không lặp kiểu liền nhau. Một bài hai chuyến vẫn là **một vòng**, chỉ xong cả hai mới tăng tiến độ. Kết thúc có lion/mèo/cún và đúng avatar/Nene. | Pool theo revision v3 |

Vườn/suối, chợ và sân tiệc có ba background riêng, giữ sân trống để thao tác. Props/token/UI canonical reuse; asset mới chỉ bổ sung chỗ thiếu. Source giữ identity avatar hồ sơ, setting mute/hints/reduced motion và close trên trái. Theo phản hồi05/10, các quả chuyển riêng lẻ đều kéo/chạm được theo thứ tự bất kỳ; không còn bắt chọn quả đầu mới có phản hồi. Ở giỏ thiếu số có thể lấy lại quả vừa thêm, rồi tiếp tục sửa.

<a id="doc-moved-6071d0be-map-và-mở-đảo"></a>
## Map và mở đảo

- 12 node dùng đĩa gỗ115px và số cùng kiểu Rừng, giữ lock/star/boss marker, không gắn icon hoạt động; bảng tên có padding, word-wrap, chiều cao theo text, không scale nhỏ cả khối để nhét chữ. Cỡ chữ theo display ratio đạt tối thiểu14px thiết kế; màn nhỏ chuyển bảng tên sang cạnh node, tăng khoảng cách/tail đường đi và rebuild theo resize. Culling tính cả chiều dài bảng; khả năng đọc thực tế vẫn pending thiết bị thật. Một cặp avatar/Nene đi trên path. Đã bỏ cả ba landmark rổ/xe/cổng khỏi map theo phản hồi Founder05/10.
- Background giữ tỉ lệ chiều cao, tái dùng 2–3 panel; node ngoài viewport tắt render/input. **Ảnh path hiện vẫn dùng alternating mirror ở runtime để ghép biên; chưa chứng minh file PNG native khớp 100% hai mép theo yêu cầu seamless. Founder cần xem chỗ nối và art; chưa gọi seamless/art accepted.**
- Reveal ~3 giây: khóa rung/tách, mây tản, xám sang màu, cửa sổ ấm, avatar/Nene vui. Bỏ layer cửa nhỏ theo phản hồi Founder 05/10/2026. Thoại trung tính dùng được khi cha mẹ vượt cấp.
- Marker theo child và phiên bản v3 chỉ ghi khi xong hoặc bé chạm đảo bỏ qua. Shutdown/đóng giữa chừng không ack; vào lại chạy lại. Reduced motion vào trạng thái cuối. Không tự vào game đầu.
- Hồ sơ đã có completion Cộng được giữ quyền mở; bảy ID gộp không bị xóa khỏi lịch sử và không sinh quà mới.

<a id="doc-moved-6071d0be-bảo-toàn-dữ-liệu-và-admin"></a>
## Bảo toàn dữ liệu và Admin

Legacy 19 trạm, illustrated v2 và v3 là ba nguồn blueprint riêng. Attempt, practice descriptor, result, mailbox quest và resolver giữ content revision; unknown revision bị từ chối. Retry ID gộp dùng blueprint cũ; replay ID gộp tạo biến thể an toàn theo nguồn cũ. Summary/Victory/Close quay đúng vùng Cộng. Boss resume giữ snapshot, và rời boss giải phóng snapshot khỏi resolver hiện hành.

Server sync/completion giải theo revision, không dùng đáp án v3 để xác nhận event v2. Boss mới dùng cùng điều kiện 10 ID/7 family/không lặp liền nhau ở server; boss cũ giữ policy cũ. Completion nhiều lượt resolve từng run để giữ lượt đang dở qua revision. Không đổi seed 18 trạm Rừng hoặc xóa bài Admin đã lưu.

Default tạo mới A02–A06 dùng board minh họa; A06 mới có hai đáp án/two-stop, chỉ hai lần cộng. Bài saved thiếu `journeyVersion:3` giữ one-expression cũ. Mô tả gallery cập nhật theo thao tác thật. Visual fingerprint bao gồm source, shared-types, asset/font/default nên **toàn bộ 49 ảnh** cũ mất hiệu lực; backend batch hiện hành giữ luồng tạo/lưu/resume. **Ảnh gameplay mới chưa được chụp** vì chưa có quyền browser cho gói này. Founder dùng nút **Tạo lại toàn bộ ảnh** trong modal chọn game để batch Canvas thật tạo/lưu ảnh rồi kiểm status đủ49 từ server.

<a id="doc-moved-6071d0be-checklist-của-snapshot-trước-nghiệm-thu--giữ-lịch-sử"></a>
## Checklist của snapshot trước nghiệm thu — giữ lịch sử

1. Hồ sơ thường đủ18 Rừng và hồ sơ Vượt cấp: reveal, thoại trung tính, chạm bỏ qua, đóng/reload giữa reveal, marker một lần theo child, đổi reduced motion giữa animation.
2. Chọn từng avatar: vào đủ11 trạm + boss, đúng identity, close/back đúng vùng, không nhân đôi Nene, unlock/focus/scroll giữ theo hồ sơ.
3. Mỗi trạm: kéo thả/chạm–chạm, thả ngoài không tính sai toán, sai giữ thao tác, lấy lại táo, pause/resume/resize, hints/mute, thử lại nhiều lần không đơ. Trạm5 giao đơn2 trước; trạm9–11 kiểm số sau cả hai chuyến.
4. Desktop/mobile, portrait/landscape: chữ đọc thoải mái trong phần gỗ thật, padding không đè decoration; fruit/khay/actor/đáp án không chồng/cắt; hitbox không giành thao tác; alpha edge và phối cảnh đúng.
5. Boss10 vòng đủfamily, bài2chuyến chỉ tăng1 vòng; quà/badge không nhân đôi; quay lại tiếp tục lượt đã lưu; thử lịch sử/remediation legacy/v2 kể cả7 ID gộp.
6. Gallery: batch49 ảnh, thông báo đủ file từserver; default A02–A06 thật, không ảnhmockup, không ảnh cũ lẫn revision. Map kiểm riêng seam/mirror và hiệu năng thực tế.

**Các nhóm file chỉnh trong gói:** shared compiler/campaign/revision/practice/remediation; Game adventure renderer/LessonSession/map/reveal/boss/retry/result/journal; Web sync/completion/preset/description; shared PNG/prompt/manifest; script kiểm; README/SETUP và docs phase. Bản diff trong working tree để Founder review, không có thao tác Git ghi lịch sử trong lượt này.

<!-- /preserved-source: docs/phases/phase-03-grade1-expansion/addition-village-runtime-handoff-2026-10-04.md -->

<a id="docs-migrated-founder-review-plan"></a>
<!-- log-meta: {"taskId": "docs-migrated-founder-review-plan", "features": ["phase3"], "ids": [], "eventDate": "2026-10-02", "status": "historical", "decisionStatus": "superseded", "owner": "docs/phases/phase-03-grade1-expansion/implementation-plan.md"} -->

## Snapshot lịch sử: docs/phases/phase-03-grade1-expansion/founder-review-plan.md

Nguồn: `docs/phases/phase-03-grade1-expansion/founder-review-plan.md`; nhập 05/10/2026. Không dùng scope/state cũ làm chỉ đạo hiện hành.

<!-- preserved-source: docs/phases/phase-03-grade1-expansion/founder-review-plan.md -->
<a id="doc-moved-1cd55522-phase-3--lộ-trình-hoàn-thiện-toán-lớp-1-để-founder-review"></a>
# Phase 3 — Lộ trình hoàn thiện Toán lớp 1 để Founder review

Ngày: 02/10/2026 · Bản R1 · Trạng thái: DRAFT, chưa cho phép triển khai Phase 3.

Bản này đánh giá và thay thế phần chỉ đạo triển khai của plan Antigravity được Founder gửi. Giữ 6 vùng và 64 content instances đã duyệt; mọi đề xuất mới cần review. Phụ lục cuối lưu nguyên văn bản đầu vào để không mất bảng màn chơi, sơ đồ hay ý tưởng. Không có thay đổi runtime, ENV, deployment hoặc Git trong lượt lập plan này.

<a id="doc-moved-1cd55522-p01--kết-luận-và-những-điểm-phải-sửa"></a>
## P01 — Kết luận và những điểm phải sửa

Khung tổng thể hợp lý: 6 vùng, 10 màn Phase 1 + 54 màn bổ sung, boss thân thiện nằm trong số đếm, dùng blueprint thay vì 64 scene, bảo toàn save, tải asset theo vùng và Founder manual QA. Chưa đủ điều kiện bắt đầu Chặng 1 như bản cũ đề nghị.

| Điểm trong bản cũ | Đánh giá | Điều chỉnh R1 |
|---|---|---|
| Đã bao phủ 100% SGK; gán Bài 3–42 cho các màn | Chưa có đối chiếu ấn bản được chọn | Giữ ý tưởng, đánh dấu lesson IDs chưa xác minh; bắt buộc ma trận 64 dòng + coverage theo learning outcome |
| Tất cả 14 mechanic đều phải nâng cấp | Mở scope trước khi chứng minh nhu cầu | 8 template hiện có + 5 ứng viên 03H–03L; 03M là đề xuất riêng, ưu tiên skin/composition nếu đủ |
| Bắt đầu bằng unlock/cinematic/settings | Bỏ qua thiết kế/curriculum gates | Hoàn tất 03.1 → 03.2 → 03.3 trước production assets/code |
| Thêm unlockAllIslands | Trùng chức năng vượt cấp có trong code | Reuse isFastTrackEnabled, xác định phạm vi theo childId và quyền phụ huynh |
| Gán completed: true cho Đảo 1 ở mọi save cũ | Làm sai tiến độ học tập | Tính từ bằng chứng hoàn thành thật; không cấp sao/huy hiệu giả |
| Mọi field mới đều optional | Không đủ để bảo đảm tính hợp lệ | Adapter legacy có defaults; V2 dùng schema theo mechanic, required fields và validator rõ |
| 12 màn + Boss, 10 màn + Boss | Dễ cộng thành 70 màn | 12 hoặc 10 màn đã gồm boss; tổng cố định 64 |
| QA sau lô 24–30 màn | Trái workflow từng màn/view | Art review → code/check/run → Founder QA → sửa/accept rồi mới màn kế |
| Gantt 03–31/10 | Chưa có estimate asset, tích hợp và thời gian Founder review | Lộ trình theo gate; chỉ chốt lịch sau inventory và đo một lát cắt đầu tiên |

<a id="doc-moved-1cd55522-p02--phạm-vi-và-baseline-phải-bảo-toàn"></a>
## P02 — Phạm vi và baseline phải bảo toàn

| Vùng | Core levels | Boss đã tính bên trong | Hướng kiến thức cần xác minh |
|---|---:|---:|---|
| Rừng Số Học | 10 | 1 | Đối chiếu 10 seed hiện có với outcome sách |
| Làng Phép Cộng | 12 | 1 | Cộng, biểu diễn số/chục–đơn vị theo sách |
| Dòng Sông Phép Trừ | 12 | 1 | Trừ và tình huống cộng–trừ theo sách |
| Thành Phố Hình Khối | 10 | 1 | Hình phẳng/khối/vị trí theo sách |
| Đỉnh Núi Đo Lường | 10 | 1 | So sánh/đơn vị/đo theo sách |
| Lâu Đài Thời Gian | 10 | 1 | Giờ đúng/thứ/ngày/lịch theo sách |
| Tổng | 64 | 6 | 58 thường + 6 boss; 54 màn bổ sung đã gồm 5 boss |

Phase 1 DONE theo Founder 01/10, không mở lại acceptance. Phase 2 đã có source Admin/API/preview/exam, nhưng còn manual/integration QA; không viết lại CMS từ đầu và không coi source/build PASS là production-ready.

Giữ tối đa 3 hồ sơ độc lập, 3 model MVP đang chọn được và 9 model khóa; Phase 3 không tự mở roster avatar. Mỗi màn phải có action đúng cho mọi chosenAvatarId đang được hỗ trợ; có đầy đủ registry/lineage của catalog, không dùng một bé mẫu thay các bé. Nene vẫn là linh vật riêng, không thay thế nhân vật của bé.

Giữ ví/tủ đồ, lịch sử, core campaign, practice và exam tách biệt. Practice không cấp sao/sồi/unlock/quest. Chơi mới dùng descriptor version/seed deterministic và validator, không gọi LLM runtime; retry phải dựng lại đúng instance sai. Hints mặc định OFF, requirements ON, hai toggle độc lập. Lời hướng dẫn Việt và phần yêu cầu hiện theo hợp đồng đã duyệt; không diễn giải Zero-Text thành xóa nội dung toán học hoặc trợ giúp khi mute.

<a id="doc-moved-1cd55522-p03--curriculum-gate-chứng-minh-64-màn-bao-phủ-kiến-thức"></a>
## P03 — Curriculum gate: chứng minh 64 màn bao phủ kiến thức

Gate 03.1 hiện chưa hoàn thành. Cần đúng nguồn SGK KNTT 2026–2027 được dự án chọn: thông tin ấn bản/tập, mục lục, bài và trang. Không lấy bản cũ trên mạng làm bằng chứng thay thế, không suy ra số bài từ thứ tự đảo, không kế thừa claim 13 chủ đề hay Topic 9/12 chưa kiểm chứng.

Hai chiều bắt buộc: mỗi level → nguồn/outcome; mỗi outcome bắt buộc → ít nhất một level hoặc câu hỏi có kiểm chứng. 64 level không tự chứng minh coverage. Một level có thể chứa nhiều câu; phân bổ nội dung trong 64 slot phải được review nếu thiếu outcome.

Mỗi dòng curriculum-level-map cần: levelId ổn định; region/order/isBoss; edition/tập/topic/bài/trang và trạng thái xác minh; objective/skill; prerequisite; template; blueprint và answer validator; Mức 1/2/3; question IDs; reward/retry; asset consumers; duration dự kiến; Admin version/publication. Giữ nguyên nf_001–nf_010 và dữ liệu lịch sử.

Mọi số Bài trong 54 ý tưởng của bản gửi hiện là UNVERIFIED. Không xuất bản nội dung chỉ dựa trên chúng. Có thể chuẩn bị inventory và thiết kế tương tác tạm, nhưng gate curriculum phải qua trước khi chốt animation/mockup và code.

| Nội dung cần cân nhắc trong bản cũ | Xử lý trước khi chốt |
|---|---|
| Đếm +2/+5/+10, Soroban, đếm mặt khối, tangram, maze | Chỉ đưa vào core nếu có outcome đúng sách; còn lại giữ trong backlog ý tưởng |
| Cộng/trừ chuỗi và nhiều ô/dấu | Chứng minh scope; validator chấp nhận mọi nghiệm hợp lệ, không ép một cách giải duy nhất |
| kg trong Cân Cân Bằng Bí Ẩn | Không mặc định coi kg là kiến thức lớp 1; dùng token đồng nhất không gắn kg nếu chưa có nguồn |
| Thước lệch vạch 0, lịch tháng | Giữ là đề xuất mở rộng, chưa đưa vào core khi chưa có lesson chứng minh |
| Boss cuối nói ôn toàn bộ lớp 1 nhưng chỉ hỏi giờ/lịch | Boss vùng ôn đúng skill vùng; nếu tuyên bố tổng ôn, cần question/skill matrix riêng nằm trong số đếm |

<a id="doc-moved-1cd55522-p04--cơ-chế-gameplay-làm-đúng-phần-cần-dùng"></a>
## P04 — Cơ chế gameplay: làm đúng phần cần dùng

| ID | Hướng R1 | Gate/điểm kiểm chứng |
|---|---|---|
| 03 | Reuse tap-count; lọc/skip-count chỉ nếu cần | Không dùng animation để che số lượng hoặc tự lộ đáp án |
| 03A | Extend thêm/bớt/tách–gộp và target được duyệt | Đếm inventory thật; drag + tap-place; basket hit area phủ prop |
| 03B | Extend nhảy tiến/lùi/chuỗi có bounds | Kiểm tra mọi intermediate value; cập nhật số tại landing; touch tương đương |
| 03C | So sánh dữ liệu/số đo đã duyệt | Cân khởi đầu trung tính; chỉ nghiêng xác nhận sau trả lời đúng; không cần physics engine mới |
| 03D | Sort theo số/hình/độ dài nếu có consumer | Slot/order/duplicates và thao tác chạm phải xác định rõ |
| 03E | Điền số/dấu/multi-slot nếu source yêu cầu | Validator toán học, multi-solution, constraints và feedback từng slot |
| 03F | Reuse ghép hình; rotation là tùy chọn có lý do | Nút xoay/chạm thay gesture phức tạp; không hỏi tên hình ngoài scope |
| 03G | Reuse boss runner và câu hỏi region | Boss là wrapper gọi mechanic/validator chung; không làm 6 engine boss |
| 03H | Ứng viên chục–đơn vị/bảng số | 1 bó = 10 đơn vị; cột chục hiển thị 1 khi bó một chục, tổng 10 |
| 03I | Ứng viên đo độ dài | Unit geometry chính xác; zero anchor; endpoint; zoom không đổi kết quả |
| 03J | Ứng viên xem/chỉnh giờ đúng | Pivot/snap đúng; kim phút ở 12 trong mode giờ đúng; tap chọn giờ thay kéo |
| 03K | Ứng viên thứ/ngày/lịch | Dữ liệu lịch cố định, đúng thứ/ngày; không lệ thuộc ngày thiết bị; wrap Chủ nhật → Thứ hai |
| 03L | Ứng viên khối/vị trí không gian | Khối sprite/frame 2D, mốc trước/sau/trái/phải rõ; không thêm 3D/physics stacking để gây ngẫu nhiên |
| 03M | Chưa duyệt: Chuyến Xe Buýt | Ưu tiên cấu hình tình huống của 03A/03B/03E; chỉ scene mới khi inventory chứng minh không reuse được |

Số mechanic cuối là kết quả 03.1, không phải KPI phải đủ 14. Mỗi feature ghi consumer thật; không nâng cấp hàng loạt mechanic không dùng.

<a id="doc-moved-1cd55522-p05--map-mở-khóa-và-animation"></a>
## P05 — Map, mở khóa và animation

Giữ 02/world-overview → 02/region-level-path?regionId → node hop → gameplay. Overview chỉ landmark 6 vùng, không node level. Path sinh node/đoạn đường từ catalog; không hardcode 10/12 node ceiling. Boss flag trên node thường đọc isBoss, không suy từ last index. Trở về đúng vùng và vị trí cuộn.

Luồng tuần tự 1 → 2 → 3 → 4 → 5 → 6 là đề xuất trong bản cũ, cần chốt với prerequisite học tập ở 03.1; tài liệu flow hiện không coi thứ tự đảo là bằng chứng sư phạm. Tách availability của content (published, tương thích runtime, assets sẵn) khỏi quyền mở theo tiến độ. Vượt cấp chỉ bỏ prerequisite đã định, không hiện game unpublished hoặc content chưa chạy được, không đánh dấu completed.

Reuse isFastTrackEnabled: phụ huynh đã xác thực, server kiểm tra ownership, lưu theo childId; đổi setting không làm mất completion. Không thêm field song song khi chưa quyết định migration. Guests không tự đổi setting đặc quyền. Bật vượt cấp không cấp huy hiệu/sao. Chốt behavior cho bật/tắt, hồ sơ chưa chơi, đang chơi, offline và thiếu catalog.

Unlock event lưu từ hoàn thành thật và cập nhật idempotent; không ép number_forest completed cho người chơi cũ. Không để cinematic là nơi duy nhất commit progression. Seen-state theo childId/region/unlock version để không phát lại sau refresh/sync trùng. Resize/pause/exit không strand input; audio lỗi không khóa route.

Mặc định giữ preset region.unlock 350–550ms của 03.2. Bản cinematic 3.5s là tùy chọn đề xuất, chưa thay preset đã có. Nếu duyệt: camera→mây→khóa→sắc màu→settle; cho skip, giới hạn particles, không shake mạnh, không chặn thoát. Reduced motion đổi tĩnh/fade ngắn, vẫn giữ xác nhận kết quả. Không dùng hẹn giờ tùy tiện thay callback hoàn thành + result hold.

Close dùng canonical close_button ở safeX = round(max(90,min(220,(width-1920)*0.15+90))), safeY=110; 76×76 và hit area ít nhất 80×80 theo rule riêng. Các tương tác gameplay theo target ≥64×88, safe area và kích thước thao tác thực tế trên điện thoại phải được review.

<a id="doc-moved-1cd55522-p06--dataruntimeadmin-và-bảo-toàn-save"></a>
## P06 — Data/runtime/Admin và bảo toàn save

Audit source cho thấy PrebuiltLevelBlueprint.worldId chỉ nhận number_forest; compileContent cũng gán vùng đó, nhiều validator chặn ngoài 0–10. InteractionType, mechanic registry, practice generator, server scoring và Admin form phải được audit cùng nhau. Đây là công việc nền tảng trước khi cho phép catalog 6 vùng, không chỉ sửa scene.

Giữ reader V1 và 10 seed nguyên ID; normalize V1 sang runtime contract có version. V2 là schema có discriminant theo mechanic/version, fields bắt buộc cho mode mới; optional/default chỉ khi legacy hoặc feature thực sự tùy chọn. Payload không hợp lệ bị từ chối tại publish/load, không rơi âm thầm vào legacy branch. UI preview, runtime, generator và server validation dùng cùng semantics/revision.

Contract cần có regionId/levelId/order/isBoss, source revision, blueprintVersion, mechanic/template version, generator/validator version, published revision, assetPack revision và attempt snapshot. Migration có fixtures guest/Google/3 child slots, preserve completedLevels/wallet/inventory/history. Không rename ID hoặc overwrite lịch sử để vừa schema mới. Rollback dừng mở content mới, vẫn đọc được attempts đã tạo, không reset save.

Admin tích hợp sớm ở lát cắt đầu: draft → schema/answer/source validation → Phaser sandbox cùng renderer → review/acceptance hiện hành → publish → owned catalog → bé chơi → attempt/history. Preview không ghi tiến độ hoặc rewards của bé. Các claim live preview tức thì phải dựa trên renderer đã hỗ trợ mode và lifecycle resize/dispose, không chỉ form nhận số.

Only Admin author/publish. Hidden/deleted revision không xuất hiện cho lượt chơi mới; snapshot lượt đang chơi, retry, history và rewards vẫn có thể đọc. Chốt catalog version, cache/offline policy, khả năng tiếp tục revision đã pinned và xử lý revision không có trong cache. Kế thừa Phase 2 MFA/permission/publish contracts; production gate còn pending phải có evidence trước release.

Rewards idempotent theo contract event/run đang dùng và source revision; sync lặp/refresh/offline reconnect không cấp đôi. Campaign, exam và practice có provenance riêng; hoàn thành exam không tự mở campaign. Mức 1/2/3 là báo cáo nhẹ nhàng, không tự thêm mastery %, phạt thời gian hoặc currency mới.

<a id="doc-moved-1cd55522-p07--lộ-trình-gate-và-bàn-giao-từng-màn"></a>
## P07 — Lộ trình gate và bàn giao từng màn

| Gate/chặng | Việc cần hoàn tất | Bằng chứng để qua gate |
|---|---|---|
| G0 — Baseline & dependency audit | Đọc trạng thái Phase 1/2; audit registry/limits/save/QA pending | Danh sách reuse/gap và production dependencies, không sửa baseline đã duyệt |
| G1 — 03.1 curriculum/inventory | 64-row matrix; outcome coverage; prerequisite; screen/state reuse/change/new; quyết định 03H–03M | Founder review mapping + inventory; nguồn SGK đã xác minh; update source-of-truth phần được duyệt |
| G2 — 03.2 interaction/animation | States/input/feedback/cleanup/resize/pause/mute/reduced-motion và asset consumers | Contract từng screen/view rõ, không còn chuyển cảnh bằng timeout tùy tiện |
| G3 — 03.3 mockups | Layout cho interaction khác nhau + region variants/phone compositions | Mockup/sidecar đã review; inventory asset family toàn phase |
| G4 — Runtime contract + lát cắt đầu | V1/V2 adapters/validators/catalog; 1 level cộng từ Admin tới play/result/history | Headless contract/save tests + Founder xem screen theo loop; preview/publish cùng semantics |
| G5 — Map từng view | 02 overview, path generic, variation vùng đầu, unlock policy | Asset gap→review→code/run→Founder QA từng view; sau acceptance mới view kế |
| G6 — Số học từng màn | Làng Phép Cộng 12 gồm boss, Dòng Sông Phép Trừ 12 gồm boss; 03H theo mapping | Mỗi screen/variation accepted; các content instances được kiểm tra toán/QA, không đợi cả lô 24 |
| G7 — Hình/đo/thời gian | 10+10+10 đã gồm boss; chỉ mechanic mới được duyệt | Repeat 03.4→03.5→03.6 từng screen/view/region variation; content validator tất cả rows |
| G8 — Report & integration | 04/04B/05/07 sáu vùng, retry đúng câu, pinned history/publication/cache | Core/practice/exam/parent/Admin không ghi chéo; QA/report evidence |
| G9 — Release gate | Coverage 64, 6 boss, regression, responsive/performance/offline/Admin integration | Founder acceptance và mọi blocker release đã đóng; chưa có evidence thì pending |

Thứ tự kỹ thuật này là đề xuất review cho các chi tiết triển khai, không bỏ qua package 03.1–03.3. Shared primitives có thể chuẩn bị khi màn hiện tại chờ QA, nhưng không coi màn pending là accepted hoặc tiến qua màn phụ thuộc chưa duyệt.

Mỗi vòng bàn giao phải ghi screen/view, level consumers, asset IDs/revisions, art approval, checks, URL/entry/test data, viewport/input Founder xem, feedback, acceptance và màn tiếp theo. Các trạng thái: planned → generated-draft → art-approved → implemented-awaiting-Founder-QA → accepted.

Không cam kết ngày 31/10. Sau G1 biết số layout/gap; sau G3 biết số asset/action; sau lát cắt đầu đo effort thật rồi Founder chốt lịch. Công thức estimate: contract/data + screens/assets + content QA + integration/regression + vòng feedback. Phân biệt effort triển khai và thời gian chờ nguồn/QA; không cộng ngày cố định khi gate còn chặn.

<a id="doc-moved-1cd55522-p08--art-hiệu-năng-và-kiểm-chứng"></a>
## P08 — Art, hiệu năng và kiểm chứng

Inventory consumers toàn phase trước generation; reuse canonical shared/phase1 frames, UI, actor/action, token/props, landmark và cùng-context backgrounds. Generate chỉ gap màn đang làm bằng AI theo prompt đã duyệt; foreground transparent sạch, background theo context, viền #5C3D2E. Không crop/slice/trace mockup. Shared asset revision phải review tất cả consumer bị ảnh hưởng. Mỗi vùng có environment identity, không một nền mới cho từng level.

Reuse 00C loader, bootstrap nhỏ; load pack theo vùng/mechanic và avatar đã chọn. Registry/refcounts đảm bảo unload region texture không xóa UI/avatar còn dùng; cleanup tween/emitter/listener/audio khi scene shutdown. Lỗi required asset phải retry/fallback đúng contract, không ready giả. Cache version tránh blueprint mới đi cùng asset cũ.

Headless kiểm tra có ý nghĩa: V1 fixtures nf_001–nf_010; arithmetic intermediate bounds/non-regrouping constraints; multi-answer; place-value units; ruler geometry; clock snap; weekday/date; schema round-trip; versioned practice + wrong-only retry; reward duplicate/offline queue/ownership; published catalog filtering. Build/typecheck phù hợp cùng contract tests; không tạo test chỉ mirror code.

Founder manual QA: phone portrait/landscape, tablet, desktop; touch/mouse, mute/audio fallback, hints OFF/ON, requirements, reduced motion, pause/resize, drag cancel, cached/cold/offline/error/reconnect, đổi childId/guest/Google. Không tự mở browser/Chrome hoặc browser subagent. Cung cấp server/link/đường vào để Founder xem; build PASS không thay nghiệm thu visual hoặc Neon/OAuth thật.

Đo bundle/bootstrap, texture bytes/draw calls/peak memory và thời gian chuyển vùng trên thiết bị đại diện. Ghi baseline và budget trước optimization; không tự hứa FPS hay giới hạn RAM chưa đo. Quay nhiều lần giữa vùng để kiểm tra leak và cache, không chỉ lượt mở đầu.

<a id="doc-moved-1cd55522-p09--chỉnh-cụ-thể-54-ý-tưởng-màn-chơi"></a>
## P09 — Chỉnh cụ thể 54 ý tưởng màn chơi

Giữ tên, bối cảnh, thao tác và animation các ý tưởng gốc trong P10 để đối chiếu; toàn bộ lesson numbers ở đó chưa được duyệt. Các sửa dưới đây có ưu tiên hơn mô tả gốc khi chốt spec.

| Vùng/màn | Sửa hoặc làm rõ R1 |
|---|---|
| Cộng 01–06 | Tách hành động kéo/đếm khỏi bước trả lời; mục tiêu/đáp án rõ, số 0 thao tác hợp lệ; subtotal không lộ đáp án trước validation |
| Cộng 07 | Chuỗi 3+2+1 phải có lesson evidence; xác định từng bước được phép và final answer |
| Cộng 08 | Một bó chục: hàng chục = 1, hàng đơn vị = 0, tổng = 10; thay khoanh tự do bằng tap/drag bó dễ thao tác |
| Cộng 09–10 | 34 = 3 chục + 4 đơn vị; 20+30 = 50; bounds phù hợp scope được xác minh |
| Cộng 11 | 32+14=46; cột chục/đơn vị snap đúng; không chỉ tô màu để phân biệt; mode không nhớ phải validate từng cột |
| Cộng 12 | Boss gồm trong 12; question skills đúng chương đã map, cấp huy hiệu một lần |
| Trừ 01–06 | Inventory bớt thật, không đếm vật đã rời target; mọi intermediate không âm; zero valid; chuỗi chỉ khi sách yêu cầu |
| Trừ 07 | 4+2−1=5; ưu tiên bus skin/composition, không mặc định tạo 03M; đánh giá progression ở câu cuối, không cấp thưởng mỗi trạm |
| Trừ 08 | Bỏ kg nếu chưa có nguồn; 7=5+2 thể hiện bằng token đồng nhất; cân không lộ nghiệm trước lựa chọn |
| Trừ 09–10 | 50−20=30; 45−23=22; validate hàng và scope không mượn, không đổi expected sau animation |
| Trừ 11–12 | Với multi-slot phải accept mọi dấu/giá trị làm phương trình đúng theo constraints; boss đã nằm trong 12 |
| Hình 01–04 | Tránh traffic-rule knowledge chen vào bài toán; hình thang chỉ là prop nếu chưa thuộc outcome; rotate không bắt buộc thao tác đa ngón |
| Hình 05–07 | Cố định viewpoint: trái/phải của ai; nhân vật quay mặt thế nào; tránh ảnh mirrored làm đổi nghiệm; mốc trước/sau rõ |
| Hình 08–09 | Sprite/frame 2D diễn góc nhìn; không bắt đếm mặt hay physics tower nếu chưa có outcome; thay bao diêm bằng hộp đồ chơi phù hợp bối cảnh |
| Hình 10 | Ôn shape/space đã map, boss nằm trong 10 và không reward trùng |
| Đo 01–04 | Đầu đo có cùng origin khi so; đơn vị quy ước có chiều dài bằng nhau và đặt liên tiếp không gap/overlap; gọi đúng đơn vị, không nhầm ước lượng với đo |
| Đo 05–06 | Thước/vật là hình học world-space theo đơn vị ảo; cm trong bài không cam kết centimet thật trên mọi màn hình; không sáng endpoint đúng trước khi bé trả lời |
| Đo 07–08 | 6cm<9cm, 5cm+3cm=8cm; unit/candidate/validator nhất quán; không thay đổi scale làm sai độ dài |
| Đo 09 | Ước lượng cần reference vật/đơn vị; không dùng ảnh chiếc lá thiếu tỷ lệ để đòi một đáp án cm chính xác |
| Đo 10 | Nội dung boss hỏi đúng kỹ năng đo; cầu/vực chỉ bối cảnh nhẹ, không hình ảnh nguy hiểm đe dọa |
| Giờ 01–04 | Kim giờ/kim phút rõ hình dạng + màu; giờ đúng kim phút 12; morning/afternoon/night dùng tranh/voice nếu lesson cần |
| Giờ 05–08 | Giữ chữ Thứ/ngày cần thiết theo requirements; date/weekday data hợp lệ; hôm qua/ngày mai qua boundary tuần; xé lịch có nút chạm thay swipe |
| Giờ 09 | Cảnh đi học/ăn/ngủ dùng chosenAvatarId; 8h/11h/9h tối có context rõ, không hỏi 21h nếu chưa thuộc scope |
| Giờ 10 | Gọi là boss thời gian; vương miện cuối khóa chỉ khi điều kiện hoàn tất core 6 vùng thật, không cấp do fast-track vào riêng boss này |

Mỗi màn còn phải bổ sung Mức 1/2/3, distractors, validator, prerequisite, duration, prompt/voice/hint, wrong-only retry, reward, Admin revision và asset consumers ở ma trận 64 dòng. Bảng ý tưởng 54 màn chưa thay thế ma trận đó.

<a id="doc-moved-1cd55522-p10--quyết-định-founder-review-và-nguồn-đối-chiếu"></a>
## P10 — Quyết định Founder review và nguồn đối chiếu

Review trước tiên: (1) hướng gate 03.1–03.3 và loop từng màn; (2) unlock prerequisite theo sách hay giữ tuần tự 6 đảo; (3) 03M reuse bus skin hay có lý do scene riêng; (4) giữ unlock reveal ngắn hay thêm cinematic optional; (5) xử lý SGK nguồn còn thiếu. Duyệt hướng plan không đồng nghĩa xác minh mapping SGK hoặc nghiệm thu runtime.

Nguồn đối chiếu: README Phase 3/current handoff; 01-screen-delta-mockups; 02-client-ui-animation; 06-grade1-scenes; shared-asset-screen-workflow; FULL_SCREEN_FLOW phần Phase 3; README Phase 2 02/10; shared-types/index.ts, content-runtime.ts; FamilySettingsScene.ts và WorldMapScene.ts. Không đọc ENV hoặc secrets.

Sau review chỉ sửa mục được comment, giữ toàn bộ bảng/sơ đồ/chi tiết còn lại. Khi quyết định được duyệt mới cập nhật đúng owner: MASTER_PLAN scope, FULL_SCREEN_FLOW states, package contracts/prompts/manifest. Khi thực sự đổi feature/architecture/scripts/ENV phải đồng bộ README, SETUP_AND_DEPLOYMENT và .env.example theo quy tắc dự án; lượt này chỉ tạo tài liệu review.

Phụ lục tiếp theo là nguyên văn plan gửi, lưu làm lịch sử và backlog ý tưởng. Các khẳng định “100%”, ngày Gantt, gán bài học, optional fields, completed mặc định và mechanic mới trong phụ lục không có giá trị duyệt; áp dụng phần R1 ở trên.


<a id="doc-moved-1cd55522-a00--phụ-lục-nguyên-văn-antigravity-lịch-sử-chưa-duyệt"></a>
## A00 — Phụ lục nguyên văn Antigravity (lịch sử, chưa duyệt)

<a id="doc-moved-1cd55522-bản-kế-hoạch-tổng-thể--bảng-đặc-tả-toàn-diện-phase-3"></a>
# BẢN KẾ HOẠCH TỔNG THỂ & BẢNG ĐẶC TẢ TOÀN DIỆN PHASE 3
*(Toàn Bộ Toán Lớp 1 — 6 Vùng Đất — 64 Màn Chơi — SGK Kết Nối Tri Thức Với Cuộc Sống)*

---

<a id="doc-moved-1cd55522-mục-lục"></a>
## MỤC LỤC
1. [Tổng Quan Phase 3 (100% Tiếng Việt)](CHANGELOG.md#doc-moved-1cd55522-phần-1-tổng-quan-phase-3-100-tiếng-việt)
2. [Quy Chuẩn Mở Khóa Đảo & Chuỗi Animation Điện Ảnh](CHANGELOG.md#doc-moved-1cd55522-phần-2-quy-chuẩn-mở-khóa-đảo--chuỗi-animation-điện-ảnh)
3. [Thiết Kế Nâng Cấp Đột Phá Toàn Bộ 14 Mini-Game (8 Cũ + 6 Mới)](CHANGELOG.md#doc-moved-1cd55522-phần-3-thiết-kế-nâng-cấp-đột-phá-toàn-bộ-14-mini-game)
4. [Sơ Đồ Cấu Hình Linh Hoạt Trên Admin CMS](CHANGELOG.md#doc-moved-1cd55522-phần-4-sơ-đồ-cấu-hình-linh-hoạt-trên-admin-cms)
5. [Bảng Đặc Tả Chi Tiết 100% Từng Màn Chơi Của 5 Hòn Đảo (54 Màn)](CHANGELOG.md#doc-moved-1cd55522-phần-5-bảng-đặc-tả-chi-tiết-100-từng-màn-chơi-trong-5-hòn-đảo-mới)
6. [Nguyên Tắc Bảo Toàn & Tương Thích Ngược 100% (Zero Regression)](CHANGELOG.md#doc-moved-1cd55522-phần-6-nguyên-tắc-bảo-toàn--tương-thích-ngược-100-zero-regression)
7. [Lộ Trình Triển Khai Thực Chiến 4 Chặng (Gantt Chart)](CHANGELOG.md#doc-moved-1cd55522-phần-7-lộ-trình-triển-khai-thực-chiến-4-chặng)
8. [Ma Trận Rủi Ro & Kiểm Soát Chất Lượng](CHANGELOG.md#doc-moved-1cd55522-phần-8-ma-trận-rủi-ro--kiểm-soát-chất-lượng)

---

<a id="doc-moved-1cd55522-phần-1-tổng-quan-phase-3-100-tiếng-việt"></a>
## PHẦN 1: TỔNG QUAN PHASE 3 (100% TIẾNG VIỆT)

<a id="doc-moved-1cd55522-11-mục-tiêu-cốt-lõi"></a>
### 1.1. Mục Tiêu Cốt Lõi
- **Phase 1** là bản MVP (1 vùng đất duy nhất: *Rừng Số Học* với 10 màn chơi cơ bản).
- **Phase 2** là nền tảng *Admin CMS & Quản trị đề thi*.
- **Phase 3** là bước nhảy vọt hoàn thiện **toàn bộ chương trình môn Toán Lớp 1** theo bộ sách giáo khoa chuẩn *"Kết nối tri thức với cuộc sống"* (Quyết định 3588/QĐ-BGDĐT).

<a id="doc-moved-1cd55522-12-quy-mô-6-vùng-đất--64-màn-chơi"></a>
### 1.2. Quy Mô 6 Vùng Đất & 64 Màn Chơi
Game không tạo 64 giao diện riêng lẻ mà dùng hệ thống **Bộ khung cơ chế (Mechanic Templates)** nạp dữ liệu câu hỏi động (**Blueprints**) từ cơ sở dữ liệu.
Tổng cộng toàn bộ Lớp 1 gồm **64 màn chơi** chia làm 6 vùng đất (6 hòn đảo):

| STT | Tên Vùng Đất (Đảo) | Phạm vi kiến thức SGK Lớp 1 | Số màn chơi | Trạng thái hiện tại |
|:---:|---|---|:---:|---|
| **1** | **Rừng Số Học** | Đếm, nhận biết số, so sánh số lượng (0 đến 10) | **10 màn** | Đã hoàn thành ở Phase 1 (MVP) |
| **2** | **Làng Phép Cộng** | Khái niệm cộng, cộng trong phạm vi 10, cộng không nhớ trong phạm vi 100 | **12 màn** | Đang khóa (grayscale), làm ở Phase 3 |
| **3** | **Dòng Sông Phép Trừ** | Khái niệm trừ, trừ trong phạm vi 10, trừ không nhớ trong phạm vi 100 | **12 màn** | Đang khóa (grayscale), làm ở Phase 3 |
| **4** | **Thành Phố Hình Khối** | Nhận biết hình phẳng, khối lập phương, khối hộp chữ nhật, định hướng không gian | **10 màn** | Đang khóa (grayscale), làm ở Phase 3 |
| **5** | **Đỉnh Núi Đo Lường** | So sánh dài/ngắn, cao/thấp, đo độ dài bằng thước kẻ vạch 0 cm | **10 màn** | Đang khóa (grayscale), làm ở Phase 3 |
| **6** | **Lâu Đài Thời Gian** | Xem đồng hồ giờ đúng, các ngày trong tuần, đọc tờ lịch tháng | **10 màn** | Đang khóa (grayscale), làm ở Phase 3 |
| **Tổng** | **Toàn Bộ Lớp 1** | **Bao phủ 100% chương trình Toán Lớp 1 chuẩn** | **64 màn** | **10 màn cũ + 54 màn mới cần làm** |

> [!NOTE]
> Màn cuối cùng của mỗi vùng chính là **Màn Boss Review** (ví dụ: màn số 10 của Rừng, màn số 12 của Làng Phép Cộng...). Màn Boss được tính trực tiếp trong tổng 64 màn, hợp tác thân thiện, giải cứu chướng ngại vật, không bạo lực.

---

<a id="doc-moved-1cd55522-phần-2-quy-chuẩn-mở-khóa-đảo--chuỗi-animation-điện-ảnh"></a>
## PHẦN 2: QUY CHUẨN MỞ KHÓA ĐẢO & CHUỖI ANIMATION ĐIỆN ẢNH

<a id="doc-moved-1cd55522-21-điều-kiện-mở-khóa-đảo"></a>
### 2.1. Điều Kiện Mở Khóa Đảo
- **Mặc định (Sư phạm SGK):** Mở tuần tự từng đảo sau khi đánh bại Boss cuối của đảo trước:  
  **Rừng Số Học $\rightarrow$ Làng Phép Cộng $\rightarrow$ Dòng Sông Phép Trừ $\rightarrow$ Thành Phố Hình Khối $\rightarrow$ Đỉnh Núi Đo Lường $\rightarrow$ Lâu Đài Thời Gian**.
- **Lối tắt Phụ huynh / Giáo viên (Settings):** Đăng nhập Google, vào màn Cài đặt gạt bật công tắc **"Mở khóa toàn bộ các đảo" (Unlock All Islands)**.

<a id="doc-moved-1cd55522-22-kịch-bản-animation-mở-khóa-điện-ảnh-cinematic-island-unlock"></a>
### 2.2. Kịch Bản Animation Mở Khóa Điện Ảnh (Cinematic Island Unlock)
Khi quay về màn `WorldMapScene`, nếu phát hiện có đảo mới được mở khóa từ trạng thái xám khóa:
1. **Lia Camera & Tan Mây (0.0s – 0.8s):** Camera lia êm đến hòn đảo mới mở; mây trắng trôi dạt sang hai bên và tan biến dần (`fade-out`).
2. **Bung Chốt Khóa & Nổ Bụi Sáng (0.8s – 1.6s):** Ổ khóa gỗ Chibi rung lắc dữ dội (`shake`), chốt khóa bật mở "tách!" rồi vỡ tan thành mưa hạt bụi vàng lấp lánh (Particle burst 450ms).
3. **Hồi Sinh Sắc Màu (1.6s – 2.6s):** Hòn đảo chuyển mượt từ đen trắng (grayscale) sang màu sắc tươi sáng, rực rỡ đầy sinh khí.
4. **Đảo Nhún Nảy (Squash & Stretch) & Kèn Khải Hoàn (2.6s – 3.5s):** Toàn bộ hòn đảo nhún nhẹ rồi nảy bổng lên, pháo hoa hoa lá bừng nở cùng âm thanh kèn khải hoàn tưng bừng.

```mermaid
sequenceDiagram
    autonumber
    actor Founder as Bé / Phụ Huynh
    participant Settings as Cài Đặt / Boss Màn Chơi
    participant Map as Màn Hình World Map (02)
    participant Audio as Âm Thanh & Game Juice

    Founder->>Settings: Đánh bại Boss đảo HOẶC Gạt bật "Mở khóa toàn bộ đảo"
    Settings-->>Map: Lưu cờ: justUnlockedWorldIds = ['addition_village', ...]
    Founder->>Map: Quay trở về Bản Đồ Thế Giới
    Map->>Map: Khóa tạm tương tác (Camera lia êm đến đảo mới mở)
    Map->>Audio: Phát âm thanh huyền bí, mây mù tan dần (drift & fade out)
    Map->>Map: Ổ khóa gỗ rung bần bật, chốt bung mở, vỡ tan thành hạt bụi sao vàng
    Map->>Map: Hòn đảo từ grayscale biến đổi màu sắc rực rỡ (Tween Desaturate -> Vibrant Color)
    Map->>Audio: Đảo nhún nảy (Squash & Stretch), pháo hoa bung nở, kèn khải hoàn "Tadaaa!"
    Map->>Map: Mở khóa tương tác cho bé bấm vào khám phá đảo mới!
```

---

<a id="doc-moved-1cd55522-phần-3-thiết-kế-nâng-cấp-đột-phá-toàn-bộ-14-mini-game"></a>
## PHẦN 3: THIẾT KẾ NÂNG CẤP ĐỘT PHÁ TOÀN BỘ 14 MINI-GAME

<a id="doc-moved-1cd55522-sơ-đồ-tổng-quan-nâng-cấp-14-mini-game"></a>
### Sơ Đồ Tổng Quan Nâng Cấp 14 Mini-Game
```mermaid
mindmap
  root((Nâng Cấp 14 Mini-Game))
    8 Game Cũ Phase 1
      03 Chạm & Đếm: Đếm cách quãng + Đếm lọc phân loại
      03A Kéo Thả: Đa vật thể + Đa nguồn sang đích + Tách gộp
      03B Trục Số: Bước lớn + Nhảy lùi - + Chuỗi bước a + b - c
      03C Cân Thăng Bằng: Biểu thức vs số + Damping physics
      03D Sắp Xếp: 2 chiều tăng/giảm + Chèn số dạt chỗ
      03E Điền Số: Điền dấu + - + Dãy số logic + Đa nghiệm
      03F Ghép Hình: Xoay hình 90/180 + Tangram 2 mảnh
      03G Boss Review: 3 giai đoạn biến hóa + Boss tương tác
    6 Game Mới Phase 3
      03H Bó Chục: Tháo/Buộc que tính + Bảng 100 số +10 -10
      03I Đo Độ Dài: Thước di chuyển tự do + Bẫy lệch vạch 0
      03J Đồng Hồ: Xoay kim + Đồng bộ cơ/số + Chu kỳ ngày đêm
      03K Lịch Tuần: Bánh xe thời gian + Xé lịch ngày
      03L Hình Khối: Xoay 2.5D đếm mặt + Xây tháp vật lý
      03M Xe Buýt: Phép tính kết hợp trực quan lên/xuống xe
```

<a id="doc-moved-1cd55522-chi-tiết-nâng-cấp-từng-mini-game"></a>
### Chi Tiết Nâng Cấp Từng Mini-Game:

<a id="doc-moved-1cd55522-nhóm-i-nâng-cấp-8-mini-game-cốt-lõi-từ-phase-1"></a>
#### Nhóm I: Nâng Cấp 8 Mini-Game Cốt Lõi Từ Phase 1
1. **`03` Chạm & Đếm (`Tap & Count`):** Thêm chế độ đếm cách quãng (`+2, +5, +10`), đếm phân loại lọc đối tượng mục tiêu; âm thanh chuông Arpeggio cao độ tăng dần; hiệu ứng lốc xoáy hạt sáng gom đồ vật.
2. **`03A` Kéo Thả Đa Năng (`Multi-target Drag & Drop`):** Hỗ trợ kéo đa vật thể; đa nguồn sang đa đích (phân loại vào nhiều giỏ); mô hình Tách & Gộp số lượng (Number Bonds) trực quan.
3. **`03B` Trục Số Thần Kỳ (`Advanced Number Line`):** Nhảy bước lớn (`+2, +5, +10`); nhảy lùi phép trừ (`-`); chuỗi bước nhảy kết hợp (`a + b - c`); trục số bí ẩn ẩn bớt số ở phiến đá rêu xanh.
4. **`03C` Cân Thăng Bằng & So Sánh (`Algebraic Balance Scale`):** So sánh biểu thức với số (`3 + 2 < 6`); cân 2 vế biểu thức (`4 + 1 = 3 + 2`); mô phỏng vật lý đòn cân nghiêng thật (damping physics) rung rinh trước khi thăng bằng.
5. **`03D` Sắp Xếp Thứ Tự (`Dynamic Sorting`):** Hỗ trợ 2 chiều Tăng dần và Giảm dần; sắp xếp theo chiều cao, độ dài; tính năng chèn số tự dạt sang hai bên nhường chỗ (`magnetic slot displacement`).
6. **`03E` Điền Chỗ Trống (`Missing Elements`):** Điền dấu phép tính (`+` hoặc `-`); điền nhiều ô trống; dãy số quy luật logic; hỗ trợ đa nghiệm đúng (chấp nhận cả `1+5`, `2+4`, `3+3`).
7. **`03F` Cổng Hình Học Ghép Hình (`Tangram & Puzzle Gate`):** Xoay hình tự do 90/180 độ; ghép 2 hình tam giác thành 1 hình vuông lớn; quẹt tay vẽ viền hình phát sáng trước khi ráp.
8. **`03G` Thử Thách Boss Thân Thiện (`Multi-phase Boss`):** Trận Boss 3 giai đoạn biến hóa (Đếm nhanh $\rightarrow$ Tính nhẩm $\rightarrow$ Giải cứu chướng ngại vật); môi trường giải phóng từng phần; Boss có biểu cảm tương tác nhào lộn/gãi đầu đa dạng.

<a id="doc-moved-1cd55522-nhóm-ii-nâng-cấp-6-mini-game-mới--mở-rộng-trong-phase-3"></a>
#### Nhóm II: Nâng Cấp 6 Mini-Game Mới & Mở Rộng Trong Phase 3
9. **`03H` Bó Chục & Bảng Số Đến 100 (`Place Value Workshop`):** Tương tác tháo bó que tính xòe ra thành 10 que và buộc bó que thắt nơ đỏ; bảng 100 số ma thuật (lướt xuống `+10`, lướt lên `-10`); bàn tính Soroban Chibi.
10. **`03I` Đo Độ Dài Thước Kẻ (`Length Measurement`):** Cây thước kẻ di chuyển tự do để ướm vào vật; thử thách bẫy thước đặt lệch vạch 0 cm (`7 - 2 = 5cm`); đo bằng đơn vị tự ước lượng (in dấu gang tay liên tiếp).
11. **`03J` Đồng Hồ Xoay Kim Giờ Đúng (`Interactive Clock`):** Hai chiều tương tác (xoay kim cơ hoặc đọc giờ chọn thẻ); đồng bộ đồng hồ kim cơ với bảng điện tử số (`08:00`); mô phỏng chu kỳ ngày nắng / đêm sao lấp lánh qua khung cửa sổ.
12. **`03K` Lịch & Thứ Trong Tuần (`Calendar Wheel & Tear-off`):** Bánh xe 7 ngày trong tuần xoay tròn thể hiện tính chu kỳ; quẹt tay xé tờ lịch cũ nghe tiếng rách giấy "xoẹt" chân thực; bài toán quan hệ Hôm qua - Hôm nay - Ngày mai.
13. **`03L` Hình Khối & Định Hướng Không Gian (`Solids & Space`):** Xoay khối 2.5D quanh trục đứng để nhìn các mặt vuông vức; trò chơi xếp tháp cân bằng vật lý (khối hộp xếp vững, quả bóng lăn tuột khúc khích); mê cung định hướng bước đi.
14. **`03M` Chuyến Xe Buýt Kỳ Thú (`Mixed Math Bus Journey`):** Xe buýt Chibi chạy qua các trạm dừng: đón thêm bạn (`+`), trả bạn xuống (`-`), chốt lại phép tính kết hợp; Admin có thể đổi skin thành Đoàn tàu hỏa hoặc Thuyền buồm.

---

<a id="doc-moved-1cd55522-phần-4-sơ-đồ-cấu-hình-linh-hoạt-trên-admin-cms"></a>
## PHẦN 4: SƠ ĐỒ CẤU HÌNH LINH HOẠT TRÊN ADMIN CMS

```mermaid
graph TD
    A["Admin Tạo Câu Hỏi Mới"] --> B{"Chọn Dạng Phép Tính"}
    B -->|Đơn giản| C["2 Số Hạng: a + b hoặc a - b"]
    B -->|Nhiều bước| D["Chuỗi Số Hạng: a + b + c hoặc a - b - c"]
    B -->|Kết Hợp| E["Trộn Lẫn: a + b - c hoặc a - b + c"]
    
    C --> F["Chọn Mini-game Hiển Thị"]
    D --> F
    E --> F
    
    F --> G["03A Kéo thả đa năng (Đa nguồn/Đích)"]
    F --> H["03B Trục số nhảy tiến/lùi"]
    F --> I["03E Điền số khuyết/Điền dấu"]
    F --> J["03M Xe buýt trực quan kết hợp"]
    
    G --> K["Live Preview Trực Tiếp Trên Admin Web"]
    H --> K
    I --> K
    J --> K
```

* **Trình tạo số hạng động (Dynamic Operands Builder):**
  - Nút bấm `[+ Thêm số hạng]`: Cho phép bài toán có 2, 3, hay 4 số hạng.
  - Dropdown chọn toán tử độc lập (`+` hoặc `-`).
* **Tùy chọn kéo thả linh hoạt:** 1 đến 20 vật kéo, 1 đến 4 giỏ đích, chế độ kéo tự do hay theo thứ tự.
* **Xem trước tức thì (Real-time Live Preview):** Admin chỉnh số đến đâu, màn hình preview Phaser bên cạnh chạy thử bài toán y hệt trên máy của bé.

---

<a id="doc-moved-1cd55522-phần-5-bảng-đặc-tả-chi-tiết-100-từng-màn-chơi-trong-5-hòn-đảo-mới"></a>
## PHẦN 5: BẢNG ĐẶC TẢ CHI TIẾT 100% TỪNG MÀN CHƠI TRONG 5 HÒN ĐẢO MỚI

---

<a id="doc-moved-1cd55522-đảo-2-làng-phép-cộng-12-màn-chơi"></a>
### ĐẢO 2: LÀNG PHÉP CỘNG (12 Màn Chơi)
> **Bối cảnh:** Ngôi làng cổ tích ấm áp của muôn loài, nơi các con vật cùng nhau gom góp mùa màng, bắc cầu gỗ và xây tổ ấm.  
> **Trọng tâm SGK:** Phép cộng trong phạm vi 10, khái niệm gộp số, các số đến 100 và cộng không nhớ trong phạm vi 100.

| STT | Tên Màn Chơi | Bài học SGK | Mini-game (Mechanic) | Cách bé chơi & Thao tác tương tác | Animation & Phản hồi Game Feel |
|:---:|---|---|:---:|---|---|
| **01** | Gom Táo Đa Giỏ | Bài 7: Khái niệm cộng, dấu `+`, `=` | `03A` Drag & Drop (Nâng cấp) | 2 giỏ táo (2 quả và 1 quả). Bé kéo cả 2 nhóm vào giỏ lớn tạo thành 3 quả. Phép tính `2 + 1 = 3` hiện rõ trên tấm gỗ. | Hiệu ứng nhấc bổng (`dragLift`), thả vào giỏ nghe tiếng "bụp", giỏ nhún nhẹ (Squash & Stretch). Phép tính bừng sáng. |
| **02** | Thu Hoạch Cà Rốt Cùng Thỏ | Bài 8: Cộng trong phạm vi 5 | `03A` Drag & Drop | Thỏ mẹ nhổ 3 củ cà rốt, thỏ con nhổ 2 củ. Bé kéo cà rốt gom vào bao tải. Bên dưới có 3 quả trứng ghi kết quả (3, 4, 5). Bé chạm số 5. | Củ cà rốt lắc lư vui mắt. Chạm đúng số 5, số phóng to nhẹ, bạn Thỏ nhảy cẫng ăn mừng. |
| **03** | Bước Nhảy Tiến Bờ Suối | Bài 9: Cộng bằng cách đếm thêm | `03B` Number Line | Nhân vật Chibi đứng ở viên đá số 4. Đề bài: "Bé nhảy thêm 2 bước". Bé bấm mũi tên tiến `+1` hai lần. | Nhân vật nhún người lấy đà rồi nhảy cóc sang viên đá số 5 rồi 6 (`avatar.jumpStep`). Viên đá lún nhẹ dưới chân. |
| **04** | Điền Số Cầu Gỗ Hoa Rơi | Bài 10: Bảng cộng trong phạm vi 6 | `03E` Missing Number | Cây cầu gỗ bị khuyết một thanh ghi số: `4 + ? = 6`. Ba chú chim mang theo các con số 1, 2, 3 bay phía trên. Bé kéo số 2 thả vào chỗ trống. | Kéo số 2 vào ô trống, thanh gỗ hít chặt (`snap`), hoa bên bờ suối nở rộ, chim hót ríu rít. |
| **05** | Đàn Vịt Bơi Hồ Vui Vẻ | Bài 11: Cộng trong phạm vi 10 | `03A` Drag Objects | Có 5 chú vịt vàng đang bơi, 3 chú vịt trắng bơi lại gần. Bé chạm đếm từng chú vịt rồi kéo con số 8 đặt vào ô kết quả. | Vịt bơi quẫy nước tạo gợn sóng lấp lánh. Đếm đến đâu vịt kêu "cạp" và phát âm tiếng Việt đến đó. |
| **06** | Giỏ Trống Kì Diệu | Bài 12: Số 0 trong phép cộng | `03A` Drag Objects | Đĩa có 4 quả cam, đĩa bên cạnh rỗng (0 quả). Đề bài: `4 + 0 = ?`. Bé chọn kết quả bằng cách chạm vào đĩa cam. | Nene mỉm cười giải thích: "Thêm 0 quả nghĩa là vẫn nguyên 4 quả nhé!". Không có lỗi phạt khi bé suy nghĩ lâu. |
| **07** | Nhảy Cóc 3 Nhịp Bờ Kè | Bài 11: Chuỗi cộng nhiều số | **`03B` Chained Math (NÂNG CẤP)** | Phép tính chuỗi: `3 + 2 + 1 = ?`. Nhân vật đứng ở vạch 3, nhảy tiếp 2 bước tới 5, nhảy thêm 1 bước cán đích số 6. | Mỗi lần hạ chân có tiếng nhạc chuông tăng dần cao độ Đồ - Rê - Mi cực kỳ thích thú. |
| **08** | Xưởng Bó Que Tính | Bài 21: Số có hai chữ số (Chục - Đơn vị) | **`03H` Place Value (MỚI)** | 10 que tính rời trên bàn. Bé dùng tay khoanh tròn để gộp 10 que thành 1 bó chục. Bảng số nhảy `10` vào cột CHỤC. | Dây nơ thắt lại quanh 10 que phát tiếng "ting" lấp lánh, biến thành 1 bó que mộc có nơ đỏ xinh xắn. |
| **09** | Lắp Ráp Bảng Số Hai Chữ Số | Bài 22: Nhận biết số đến 50 | **`03H` Place Value (MỚI)** | Đề bài yêu cầu tạo số 34. Bé kéo 3 bó chục vào ngăn bên trái và 4 que rời vào ngăn bên phải. Bảng gỗ số nhảy `34`. | Mỗi bó chục đặt vào nghe tiếng gõ gỗ chắc nịch. Khi đủ 34, bảng số rung rinh vui sướng, Nene vỗ tay khen ngợi. |
| **10** | Chở Hàng Bó Chục Cùng Gấu | Bài 25: Cộng các số tròn chục | **`03H` Place Value (MỚI)** | Xe bò chở 2 bó chục (20). Thêm 3 bó chục nữa (30). Đề bài: `20 + 30 = ?`. Bé kéo các bó chục lên xe và chọn số 50. | Xe bò nặng xuống nhún lò xo êm ái. Xe lăn bánh tí tách về làng khi bé chọn đúng số 50. |
| **11** | Ghép Nối Phép Tính Đôi | Bài 27: Cộng dạng `32 + 14` (không nhớ) | `03E` Missing Number | Cột tính dọc: Hàng đơn vị `2 + 4 = 6`, hàng chục `3 + 1 = 4`. Bé kéo thả lần lượt số 6 và 4 vào cột phép tính. | Số hàng đơn vị rơi đúng chỗ phát ánh sáng vàng, số hàng chục rơi vào phát ánh sáng xanh, kết quả 46 hiện rõ. |
| **12** | **BOSS: Trưởng Làng Gấu Bác Học** | **Ôn tập chương Phép Cộng** | **`03G` Friendly Boss** | Cây cầu vào làng bị sập 3 nhịp. Bác Gấu mời bé giải 3 câu hỏi cộng tổng hợp (có cả chuỗi cộng 3 số) để nối lại nhịp cầu. | Sau mỗi câu đúng, Bác Gấu và bé đẩy phiến gỗ vào mố cầu. Nhịp cầu hoàn thành, pháo hoa nổ tung, bé nhận **Huy hiệu Làng Phép Cộng**. |

---

<a id="doc-moved-1cd55522-đảo-3-dòng-sông-phép-trừ-12-màn-chơi"></a>
### ĐẢO 3: DÒNG SÔNG PHÉP TRỪ (12 Màn Chơi)
> **Bối cảnh:** Dòng sông uốn lượn hiền hòa, với các bến đò, bè gỗ tre và những bạn rùa, bạn cá heo bơi lội.  
> **Trọng tâm SGK:** Phép trừ trong phạm vi 10, trừ chuỗi nhiều số, kết hợp cộng trừ và trừ không nhớ trong phạm vi 100.

| STT | Tên Màn Chơi | Bài học SGK | Mini-game (Mechanic) | Cách bé chơi & Thao tác tương tác | Animation & Phản hồi Game Feel |
|:---:|---|---|:---:|---|---|
| **01** | Bớt Quả Tặng Bạn Sóc | Bài 13: Khái niệm trừ, dấu `-` | `03A` Drag & Drop (Nâng cấp) | Trên đĩa có 5 quả óc chó. Đề bài: "Bé bớt 2 quả cho bạn Sóc". Bé kéo 2 quả từ đĩa thả sang túi của bạn Sóc. | Quả kéo ra có vệt sáng nhẹ, bạn Sóc nhận quả ôm vào lòng mỉm cười. Bảng gỗ hiện phép tính `5 - 2 = 3`. |
| **02** | Thuyền Lá Tách Bến | Bài 14: Trừ trong phạm vi 5 | `03A` Drag Objects | Có 4 chiếc thuyền lá bên bờ sông. Bé chạm đẩy 1 chiếc thuyền trôi ra xa. Hỏi còn lại mấy thuyền ở bến? Bé bấm chọn số 3. | Chiếc thuyền lá xoay nhẹ xuôi theo dòng nước. Nước gợn sóng lăn tăn, âm thanh róc rách trong trẻo. |
| **03** | Nhảy Lùi Bậc Đá Về Nhà | Bài 15: Trừ bằng cách đếm lùi | `03B` Number Line | Bé đang ở phiến đá số 7. Đề bài: `7 - 3`. Bé bấm phím mũi tên lùi để nhân vật nhảy lùi 3 bước về viên đá số 4. | Nhân vật quay người nhảy lùi nhịp nhàng. Mỗi bước hạ chân có tiếng "bõm" văng nhẹ hạt nước long lanh. |
| **04** | Trừ Đi Tất Cả | Bài 16: Trừ đi 0 và trừ chính nó | `03E` Missing Number | Trên cành có 3 chú chim. Cả 3 chú cùng bay đi (`3 - 3 = ?`). Đề bài hỏi còn lại mấy chú chim? Bé chọn số 0. | 3 chú chim vỗ cánh bay vút lên bầu trời để lại vệt mây nhỏ. Cành cây đung đưa nhẹ, số 0 lấp lánh xuất hiện. |
| **05** | Thả Cá Về Sông | Bài 17: Bảng trừ trong phạm vi 10 | `03A` Drag Objects | Trong xô có 8 chú cá nhỏ. Bé thả 3 chú cá bơi về dòng sông xanh. Phép tính hiện `8 - 3 = ?`. Bé chọn số 5. | Cá bơi lội tung tăng trong làn nước mát, quẫy đuôi tạo bọt bong bóng nước tròn xoe vỡ tan kêu "tách". |
| **06** | Nhảy Lùi Chuỗi Bờ Suối | Bài 17: Trừ chuỗi nhiều số | **`03B` Chained Math (NÂNG CẤP)** | Phép tính chuỗi: `9 - 2 - 3 = ?`. Bé ở vạch 9, nhảy lùi 2 bước về 7, rồi nhảy lùi tiếp 3 bước về đích số 4. | Âm thanh đếm lùi trầm bổng, mỗi bước lùi làm một bông hoa súng trên mặt nước khép cánh êm đềm. |
| **07** | **Chuyến Xe Buýt Kỳ Thú** | **Bài 18: Kết hợp Cộng và Trừ** | **`03M` Bus Journey (MỚI)** | **Đề bài: `4 + 2 - 1 = ?`. Trạm 1: Đón 2 bạn lên xe buýt (4 + 2 = 6). Trạm 2: Trả 1 bạn xuống xe (6 - 1 = 5). Bé nhập kết quả 5.** | **Xe buýt Chibi chạy xình xịch, còi bíp bíp vui nhộn. Các bạn nhỏ lên xe vẫy tay, xuống xe cúi chào cực kỳ đáng yêu!** |
| **08** | Cân Cân Bằng Bí Ẩn | Bài 18: Mối liên hệ cộng và trừ | `03C` Compare Balance | Đĩa trái có quả dưa 7kg. Đĩa phải có túi 5kg và một ô trống `?kg`. Bé kéo túi 2kg đặt vào để cân thăng bằng (`7 - 5 = 2`). | Đòn cân nghiêng dần về vị trí nằm ngang hoàn hảo, chuông gió reo leng keng vui nhộn. |
| **09** | Kho Gỗ Bó Chục Cất Đi | Bài 28: Trừ các số tròn chục | **`03H` Place Value (MỚI)** | Bến sông có 5 bó que chục (50 que). Bác Hải Ly chuyển đi 2 bó chục để xây đập (`50 - 20 = ?`). Bé kéo 2 bó cất vào kho. | Hải Ly nhận bó gỗ kéo đi nhịp nhàng, 3 bó chục còn lại trên bến sáng lên cùng con số 30 rõ nét. |
| **10** | Sửa Bè Cứu Hộ | Bài 31: Trừ hai số có 2 chữ số (`45 - 23`) | `03E` Missing Number | Tấm gỗ trên bè bị hỏng mang phép tính `45 - 23`. Bé kéo số 2 vào hàng chục và số 2 vào hàng đơn vị để ra kết quả 22. | Tấm gỗ đóng chặt vào bè, phát âm thanh gõ búa "cộc cộc" chắc chắn, bè gỗ tiếp tục lướt đi êm ả. |
| **11** | Chọn Dấu Đổi Chiều | Bài 32: Điền dấu `+` hoặc `-` | `03E` Missing Number | Chuỗi phép tính: `7 [+] 2 [-] 3 = 6`. Bé kéo thẻ dấu `+` và thẻ dấu `-` vào đúng các ô trống tương ứng. | Chọn đúng dấu, các viên ngọc trên cầu vồng sáng bừng từ trái qua phải theo nhịp điệu của phép tính. |
| **12** | **BOSS: Cá Heo Bác Học Dòng Sông** | **Ôn tập chương Phép Trừ & Tính Chuỗi** | **`03G` Friendly Boss** | Rác cành khô chắn ngang dòng sông. Cá Heo cần bé giải 3 bài toán trừ và bài toán kết hợp cộng trừ để phun vòi rồng dọn sạch. | Cá Heo bật nhảy xoay vòng trên không trung, vòi rồng nước cuốn sạch chướng ngại vật. Bé nhận **Huy hiệu Dòng Sông Phép Trừ**. |

---

<a id="doc-moved-1cd55522-đảo-4-thành-phố-hình-khối-10-màn-chơi"></a>
### ĐẢO 4: THÀNH PHỐ HÌNH KHỐI (10 Màn Chơi)
> **Bối cảnh:** Thành phố đồ chơi xếp hình rực rỡ, nhà cửa xây từ các khối gỗ vuông, mái nhà tam giác, cửa sổ tròn và tháp chuông trụ.  
> **Trọng tâm SGK:** Hình phẳng, khối lập phương, khối hộp chữ nhật và định hướng vị trí không gian.

| STT | Tên Màn Chơi | Bài học SGK | Mini-game (Mechanic) | Cách bé chơi & Thao tác tương tác | Animation & Phản hồi Game Feel |
|:---:|---|---|:---:|---|---|
| **01** | Biển Báo Giao Thông | Bài 3: Nhận biết Hình tròn và Tam giác | `03F` Puzzle Gate | Bé kéo biển báo hình tròn và tam giác gắn vào đúng khe hình trên cột đèn. | Biển báo hít nam châm vào cột (`magnetSnap`), đèn tín hiệu phát sáng nhấp nháy vui vẻ. |
| **02** | Cửa Sổ Ngôi Nhà Mơ Ước | Bài 4: Nhận biết Hình vuông và Chữ nhật | `03F` Puzzle Gate | Khung cửa khuyết hình vuông và chữ nhật. Bé chọn khung cửa gỗ thích hợp thả vào tường nhà. | Khung cửa vừa khít phát tiếng "cạch" gỗ, cánh cửa mở ra có chú mèo con thò đầu vẫy tay chào bé. |
| **03** | Băng Chuyền Phân Loại | Bài 5: Phân loại hình phẳng | `03D` Sorting (Nâng cấp) | Băng chuyền chạy các hình phẳng. Bé kéo hình tròn vào rổ tròn, hình vuông vào rổ vuông, chữ nhật vào rổ chữ nhật. | Đồ vật thả vào rổ có độ nảy nhẹ, rổ lắc lư, ngôi sao khen thưởng bay lên. |
| **04** | Ghép Thuyền Buồm Ra Khơi | Bài 6: Ghép hình sáng tạo | `03F` Puzzle Gate | Ghép thuyền buồm từ 1 hình thang chữ nhật (thân thuyền) và 2 hình tam giác (cánh buồm lớn và nhỏ). | Từng mảnh ráp khít khao, cánh buồm căng gió và chiếc thuyền lướt nhẹ trên thảm cỏ xanh. |
| **05** | Mèo Trốn Tìm: Trên - Dưới | Bài 19: Định hướng Trên - Dưới | **`03L` Solids & Space (MỚI)** | Đề bài: "Đặt quả bóng ở DƯỚI gầm bàn và chú mèo nằm TRÊN mặt bàn". Bé kéo vật vào bóng mờ. | Bóng mờ phát sáng nhẹ dẫn hướng. Thả chú mèo lên bàn, mèo kêu "meo" cuộn tròn ngủ tít mắt. |
| **06** | Xếp Hàng Khám Phá: Trước - Sau | Bài 20: Định hướng Trước - Sau | **`03L` Solids & Space (MỚI)** | Nene đứng giữa: "Đặt bạn Gấu ở PHÍA TRƯỚC, bạn Thỏ ở PHÍA SAU Nene". Bé kéo các bạn vào vị trí. | Nhân vật xoay người nhìn nhau thân thiện, nắm tay nhau thành hàng ngay ngắn thẳng tắp. |
| **07** | Bàn Tay Nhỏ: Trái - Phải | Bài 20: Định hướng Trái - Phải | **`03L` Solids & Space (MỚI)** | Bé nhìn theo góc nhìn nhân vật: Đặt quả táo vào tay PHẢI, bông hoa vào tay TRÁI của bạn nhỏ. | Nhân vật xòe hai tay đỡ lấy đồ vật, mắt chớp chớp mỉm cười tán thưởng bé làm đúng. |
| **08** | Khối Xúc Xắc Kỳ Diệu | Bài 23: Khối lập phương | **`03L` Solids & Space (MỚI)** | Trên bàn có nhiều đồ vật. Bé chạm chọn tất cả các vật có dạng Khối Lập Phương (xúc xắc, hộp rubik). | Vật chọn đúng phóng to và xoay 1 vòng quanh trục 2.5D để lộ các mặt vuông vức sạch sẽ, viền nâu sô-cô-la rõ ràng. |
| **09** | Hộp Quà Gạch Xây Dựng | Bài 24: Khối hộp chữ nhật | **`03L` Solids & Space (MỚI)** | Bác Thợ Xây cần các viên gạch xây nhà và bao diêm (dạng Khối Hộp Chữ Nhật). Bé kéo các khối xếp chồng lên nhau. | Viên gạch xếp chồng ngay ngắn không bị đổ, tiếng gõ gạch "lách cách" vui tai đượm màu sắc tuổi thơ. |
| **10** | **BOSS: Kiến Trúc Sư Cú Vèo** | **Ôn tập Hình Khối & Không Gian** | **`03G` Friendly Boss** | Bác Cú Vèo cần hoàn thành đỉnh tháp thành phố bằng cách vượt qua 3 thử thách ghép khối và định hướng không gian. | Các khối hình bay vào ráp thành tòa lâu đài đồ chơi lộng lẫy, pháo hoa giấy tung bay, trao **Huy hiệu Thành Phố Hình Khối**. |

---

<a id="doc-moved-1cd55522-đảo-5-đỉnh-núi-đo-lường-10-màn-chơi"></a>
### ĐẢO 5: ĐỈNH NÚI ĐO LƯỜNG (10 Màn Chơi)
> **Bối cảnh:** Vùng núi đồi xanh mát, có các bậc đá thoai thoải, cây cổ thụ cao vút, dây leo và các cây thước đo bằng gỗ khắc vạch tỉ mỉ.  
> **Trọng tâm SGK:** So sánh dài/ngắn, cao/thấp, đơn vị đo tự quy ước và đo độ dài bằng thước kẻ cm.

| STT | Tên Màn Chơi | Bài học SGK | Mini-game (Mechanic) | Cách bé chơi & Thao tác tương tác | Animation & Phản hồi Game Feel |
|:---:|---|---|:---:|---|---|
| **01** | So Bút Chì Màu | Bài 33: Dài hơn - Ngắn hơn | `03C` Compare Balance | Có 2 chiếc bút chì: bút xanh và bút đỏ cùng chung vạch gốc. Đề bài: "Bút chì nào DÀI HƠN?". Bé chạm vào bút xanh. | Bút chì được chạm khẽ nhấc lên, một đường gióng đứt nét màu xanh hiện ra chứng minh độ dài vượt trội rõ ràng. |
| **02** | Bạn Nào Cao Hơn? | Bài 33: Cao hơn - Thấp hơn | `03C` Compare | Chú Hươu Cao Cổ và bạn Ngựa Vằn đứng cạnh nhau trên thảm cỏ phẳng. Đề bài: "Ai CAO HƠN?". Bé chạm chọn chú Hươu. | Chú Hươu cúi đầu chào bé, thanh thước đo chiều cao nhảy số từ chân lên đỉnh đầu phát tiếng piano reo vui. |
| **03** | Đếm Gang Tay Thợ Mộc | Bài 34: Đo độ dài bằng đơn vị tự ước lượng | **`03I` Length Measure (MỚI)** | Đo chiều dài mặt bàn bằng gang tay của bé. Bé chạm liên tiếp để in từng dấu gang tay nối đuôi nhau (đủ 4 gang tay). | Mỗi lần chạm, bàn tay in xuống phát tiếng "bộp", hiện số đếm 1, 2, 3, 4 theo nhịp điệu. |
| **04** | Làm Quen Cây Thước cm | Bài 34: Thước đo có vạch chia xăng-ti-mét | **`03I` Length Measure (MỚI)** | Thước kẻ gỗ có vạch từ 0 đến 10 cm. Nene chỉ vào vạch số 0: "Mọi phép đo đều bắt đầu từ vạch số 0 nhé!". Bé chạm vạch 0. | Vạch số 0 bừng sáng tia nắng lấp lánh, thước kẻ rung nhẹ báo hiệu sẵn sàng đo đạc. |
| **05** | Đo Cục Tẩy Bút Sáp | Bài 35: Thực hành đo độ dài đồ vật | **`03I` Length Measure (MỚI)** | Bé kéo cục tẩy đặt đầu trái TRÙNG VẠCH SỐ 0 của thước. Đọc xem đầu phải chạm vạch mấy (số 4). Bé chọn: `4 cm`. | Khi đầu tẩy chạm vạch 0 có hiệu ứng hít từ tính (`snap`), vạch số 4 sáng đèn nhấp nháy dẫn lối mắt bé. |
| **06** | Bút Dạ Bảng Dài Mấy cm? | Bài 35: Đo vật dài từ 5cm đến 10cm | **`03I` Length Measure (MỚI)** | Bút dạ đặt sẵn trên thước từ vạch 0 đến 8 cm. Đề bài hỏi độ dài chiếc bút? Bé nhập hoặc chạm chọn `8 cm`. | Thước kẻ rung rinh, con số 8 cm nhảy múa bay lên đính vào sổ tay khám phá của bé. |
| **07** | Đố Ai Dài Hơn? | Bài 36: So sánh độ dài qua số đo cm | `03C` Compare | Dải ruy băng hồng dài 6 cm, dải ruy băng tím dài 9 cm. Đề bài: `6 cm [?] 9 cm`. Bé kéo dấu `<` thả vào giữa. | Dấu `<` gắn vào giữa, hai dải ruy băng uốn lượn như dải lụa bay múa trong gió núi. |
| **08** | Ghép Đoạn Dây Leo | Bài 36: Tính toán với số đo cm | `03E` Missing Number | Nối dây leo 5 cm với đoạn 3 cm. Phép tính: `5 cm + 3 cm = ? cm`. Bé chọn số 8 thả vào ô kết quả. | Hai đoạn dây leo xoắn vào nhau dài thêm thành 8 cm, hoa rừng nở li ti thơm ngát dọc thân dây. |
| **09** | Thử Tài Ước Lượng | Bài 37: Ước lượng độ dài | **`03I` Length Measure (MỚI)** | Chiếc lá rừng: "Dài khoảng 5 cm hay 15 cm?". Bé ước lượng chọn 5 cm, sau đó thước kẻ tự ướm vào kiểm tra. | Thước kẻ trượt nhẹ vào dưới chiếc lá kiểm chứng, bé reo vui khi thấy mắt nhìn ước lượng của mình hoàn toàn chuẩn xác. |
| **10** | **BOSS: Đại Bàng Đỉnh Núi** | **Ôn tập Đo Lường** | **`03G` Friendly Boss** | Vách đá lên đỉnh núi bị đứt dây cầu treo. Bác Đại Bàng nhờ bé đo chính xác chiều dài các tấm ván để bắc cầu vượt qua vực sâu. | Từng tấm ván đo chuẩn được Đại Bàng tha xuống lắp vào cầu treo, ánh hoàng hôn đỉnh núi rực rỡ, trao **Huy hiệu Đỉnh Núi Đo Lường**. |

---

<a id="doc-moved-1cd55522-đảo-6-lâu-đài-thời-gian-10-màn-chơi"></a>
### ĐẢO 6: LÂU ĐÀI THỜI GIAN (10 Màn Chơi)
> **Bối cảnh:** Lâu đài nguy nga lung linh ánh trăng sao, có tháp đồng hồ quả lắc khổng lồ bằng gỗ và thư viện sách chứa các tờ lịch thần kỳ.  
> **Trọng tâm SGK:** Mặt đồng hồ kim, xem giờ đúng (giờ chẵn), các ngày trong tuần và đọc tờ lịch ngày.

| STT | Tên Màn Chơi | Bài học SGK | Mini-game (Mechanic) | Cách bé chơi & Thao tác tương tác | Animation & Phản hồi Game Feel |
|:---:|---|---|:---:|---|---|
| **01** | Mặt Đồng Hồ Cổ | Bài 38: Làm quen với đồng hồ kim | **`03J` Clock (MỚI)** | Đồng hồ gỗ tròn có kim ngắn (chỉ giờ) màu đỏ và kim dài (chỉ phút) màu xanh. Bé chạm kim ngắn để phân biệt kim giờ và kim phút. | Kim được chạm sáng lấp lánh, quả lắc đồng hồ bên dưới đung đưa nhịp nhàng "tích... tắc...". |
| **02** | Buổi Sáng Của Bé | Bài 38: Xem giờ đúng ban ngày | **`03J` Clock (MỚI)** | Tranh bé thức dậy tập thể dục: Kim phút chỉ số 12, kim giờ chỉ số 7. Đề bài: "Bé thức dậy lúc mấy giờ?". Bé chọn `7 giờ`. | Chú gà trống trên mái lâu đài gáy "ò ó o", mặt trời mọc rạng rỡ tỏa tia nắng ấm áp khi bé chọn đúng 7 giờ. |
| **03** | Giờ Tan Trường Vui Vẻ | Bài 39: Xem giờ đúng buổi chiều | **`03J` Clock (MỚI)** | Tranh tan học: Kim phút chỉ số 12, kim giờ chỉ số 4. Đề bài: "Bé tan học lúc mấy giờ?". Bé chạm chọn `4 giờ`. | Tiếng chuông lâu đài reo vang "bính boong", các bạn nhỏ ùa ra sân trường vẫy tay rạng rỡ. |
| **04** | Xoay Kim Đi Ngủ | Bài 39: Thực hành chỉnh kim đồng hồ | **`03J` Clock (MỚI)** | "Đã 9 giờ tối rồi, bé hãy xoay kim giờ đến số 9 nhé!". Bé đặt ngón tay lên kim giờ kéo xoay quanh tâm đồng hồ tới số 9. | Kim giờ xoay êm ru quanh trục, chạm số 9 có cảm giác khấc nhẹ (`snap`), bầu trời chuyển sao đêm lung linh, Nene ngáp ngủ đáng yêu. |
| **05** | Cầu Vồng Trong Tuần | Bài 40: Các ngày trong tuần | **`03K` Calendar (MỚI)** | 7 dải ruy băng mang tên Thứ Hai đến Chủ Nhật. Bé chạm lần lượt từng ngày để nghe Nene phát âm chuẩn tiếng Việt. | Chạm đến đâu dải ruy băng uốn lượn phát nốt nhạc Đồ-Rê-Mi-Pha-Sol-La-Si tương ứng cực kỳ vui tai. |
| **06** | Chú Sâu Xếp Hàng Thứ Ngày | Bài 40: Thứ tự các ngày trong tuần | **`03K` Calendar (MỚI)** | Đốt số 1 là Thứ Hai, đốt số 2 là Thứ Ba. Đốt số 3 để trống `?`. Bé kéo thẻ `Thứ Tư` gắn vào đốt số 3. | Chú sâu ngộ nghĩnh cử động uốn éo bò về phía trước, cười toe toét khi các đốt thứ ngày được xếp đúng trật tự. |
| **07** | Hôm Qua - Hôm Nay - Ngày Mai | Bài 41: Nhận biết quan hệ thời gian | **`03K` Calendar (MỚI)** | Tờ lịch ghi: "Hôm nay là Thứ Năm". Đề bài: "Vậy ngày mai là Thứ mấy?". Bé chọn `Thứ Sáu`. | Tờ lịch hôm nay khẽ lật mép sang phải để lộ tờ lịch ngày mai rực rỡ nắng vàng, hoa hồng khoe sắc. |
| **08** | Lật Tờ Lịch Bóc Thần Kỳ | Bài 41: Đọc tờ lịch ngày | **`03K` Calendar (MỚI)** | Tờ lịch lốc: Số ở giữa ghi ngày 15, chữ dưới ghi Thứ Bảy. Bé chạm vào từng vị trí để trả lời: "Ngày bao nhiêu?" và "Thứ mấy?". | Bé quẹt tay nhẹ lên góc, tờ lịch cũ bay lượn ra ngoài như chiếc lá vàng rơi, để lộ trang lịch mới tinh thơm mùi mực in. |
| **09** | Thời Gian Biểu Của Bé | Bài 42: Kết hợp đồng hồ và hoạt động | `03D` Sort / **`03J` Clock** | 3 bức tranh sinh hoạt (Đi học 8h, Ăn trưa 11h, Ngủ 9h tối). Bé kéo nối từng tranh vào chiếc đồng hồ chỉ đúng giờ. | Đường dây nối sáng lên như dây đèn led lễ hội, kết nối chặt chẽ giữa toán học và đời sống thực tế của trẻ. |
| **10** | **BOSS: Pháp Sư Thời Gian** | **Ôn tập Thời Gian & Toàn Bộ Lớp 1** | **`03G` Friendly Boss** | Cỗ máy thời gian trung tâm lâu đài bị kẹt bánh răng. Pháp sư mời bé giải 3 câu đố cuối cùng về giờ và lịch để nhận vương miện. | Bánh răng khổng lồ quay đều tăm tắp, pháo hoa rực rỡ vương quốc, Nene đội **Vương Miện Trạng Nguyên Toán Lớp 1** cho bé! |

---

<a id="doc-moved-1cd55522-phần-6-nguyên-tắc-bảo-toàn--tương-thích-ngược-100-zero-regression"></a>
## PHẦN 6: NGUYÊN TẮC BẢO TOÀN & TƯƠNG THÍCH NGƯỢC 100% (ZERO REGRESSION)

Để việc nâng cấp toàn bộ 14 mini-game **tuyệt đối không gây ảnh hưởng hay làm gãy 10 màn chơi hiện có của Phase 1**, dự án áp dụng 4 nguyên tắc kỹ thuật bất khả xâm phạm:

```mermaid
graph TD
    subgraph SCHEMA["1. Blueprint Schema Versioning"]
        V1["Schema V1 (Phase 1 Seed: nf_001 - nf_010)<br/>Dữ liệu nguyên bản, không đổi cấu trúc"]
        V2["Schema V2 (Phase 3 Nâng Cấp)<br/>Các trường mới đều là OPTIONAL có default fallback"]
    end
    
    subgraph ENGINE["2. Phaser Scene Adapter"]
        C["Scene tiếp nhận GameplayData"] --> COND{"Có cấu hình V2 mới?"}
        COND -->|Không có / Màn cũ V1| LEGACY["Chạy chế độ Fallback Nguyên Bản Phase 1 (100% Giữ Nguyên)"]
        COND -->|Có cấu hình V2| ADV["Kích hoạt tính năng Nâng Cấp Mới"]
    end
    
    V1 --> C
    V2 --> C
```

1. **Phân Phiên Bản Schema & Trường Tùy Chọn (Schema Versioning & Optional Fields):**
   - Tất cả các thuộc tính mới phục vụ nâng cấp (như `operands`, `chainedSteps`, `skipStep`, `rotationEnabled`, `multiTargets`...) **BẮT BUỘC là `optional` (có dấu `?`)** trong TypeScript & Zod Schema.
   - Các trường gốc của Phase 1 (`targetCount`, `objectType`, `spawnPositions`, `expectedAnswer`...) được giữ nguyên vẹn 100%, không bị xóa hay đổi tên.
   - Khi load 10 màn chơi cũ (`nf_001` đến `nf_010`), hệ thống tự động gán fallback mặc định chuẩn Phase 1:
     ```typescript
     const step = gameplayData.skipStep ?? 1; // Mặc định đếm 1 như cũ
     const isCategorized = gameplayData.isCategorized ?? false; // Mặc định không lọc như cũ
     ```

2. **Kiến Trúc Adapter Trong Phaser Scenes (Zero Breakage):**
   - Không đập đi viết lại các Scene hiện tại.
   - Các Scene cũ (`TapCountScene`, `DragDropScene`, `NumberLineScene`, `CompareBalanceScene`, `SortingEggsScene`, `MissingNumberScene`, `PuzzleGateScene`, `FriendlyBossScene`) bổ sung nhánh rẽ an toàn:
     ```typescript
     if (gameplayData.newFeature) {
       this.runAdvancedFeature();
     } else {
       this.runLegacyFlow(); // Giữ nguyên 100% logic, tween, sound Phase 1
     }
     ```

3. **Bảo Toàn Tuyệt Đối Dữ Liệu Của Bé (State & Save Files):**
   - Lịch sử làm bài (`attemptHistory`), số sao tích lũy, số quả sồi vàng và dữ liệu offline trong IndexedDB / LocalStorage / Postgres Neon không bị reset hoặc lỗi đọc dữ liệu.
   - Đảo 1 (`number_forest`) luôn được giữ trạng thái `completed: true` để người chơi cũ chuyển tiếp mượt mà sang mở khóa Đảo 2.

4. **Cổng Kiểm Thử Hồi Quy Bắt Buộc (Mandatory Regression Gate):**
   - Trước khi release bất kỳ tính năng nâng cấp nào, bắt buộc chạy lại trọn vẹn 10 màn chơi của `number_forest` từ `nf_001` đến `nf_010` để bảo đảm: **Không lỗi console, không lệch tọa độ hiển thị, không mất tiếng âm thanh và không sai lệch validation điểm số.**

---

<a id="doc-moved-1cd55522-phần-7-lộ-trình-triển-khai-thực-chiến-4-chặng"></a>
## PHẦN 7: LỘ TRÌNH TRIỂN KHAI THỰC CHIẾN 4 CHẶNG

```mermaid
gantt
    title Lộ trình Triển khai Phase 3 Chia Nhỏ & Nâng Cấp
    dateFormat  YYYY-MM-DD
    section Chặng 1
    Cài đặt Logic Mở Khóa Đảo, Animation & Toggle Settings :2026-10-03, 3d
    section Chặng 2 (Sub-phase 3A)
    Nâng cấp Engine 03A, 03B, 03E, 03M (Không gãy bản cũ) :2026-10-06, 3d
    Đảo 2 Làng Phép Cộng (12 màn + Boss)                 :2026-10-09, 4d
    Đảo 3 Dòng Sông Phép Trừ (12 màn + Boss)               :2026-10-13, 4d
    section Chặng 3 (Sub-phase 3B & 3C)
    Đảo 4 Thành Phố Hình Khối (10 màn + Boss - Cơ chế 03L):2026-10-17, 4d
    Đảo 5 Đỉnh Núi Đo Lường (10 màn + Boss - Cơ chế 03I)  :2026-10-21, 4d
    Đảo 6 Lâu Đài Thời Gian (10 màn + Boss - Cơ chế 03J, 03K):2026-10-25, 4d
    section Chặng 4 (Sub-phase 3D)
    Tích hợp Admin CMS, Nhật Ký & Nghiệm Thu Lớp 1        :2026-10-29, 3d
```

<a id="doc-moved-1cd55522-1-chặng-1-nền-tảng-mở-khóa--animation-điện-ảnh"></a>
### 1. Chặng 1: Nền tảng Mở Khóa & Animation Điện Ảnh
- Cập nhật logic `WorldMapScene.ts`: Đọc danh sách hoàn thành các đảo từ save file/DB. Khóa 5 đảo mới, chỉ mở tuần tự khi đảo trước hoàn thành.
- Cài đặt chuỗi Cinematic Island Unlock (mây tan, ổ khóa rung bung chốt vỡ hạt sáng, đảo đổi từ grayscale sang rực rỡ sắc màu, hiệu ứng squash & stretch nảy sinh khí).
- Cập nhật `FamilySettingsScene.ts`: Thêm công tắc phụ huynh (khi login Google): "Mở khóa toàn bộ các đảo" (`unlockAllIslands: boolean`).

<a id="doc-moved-1cd55522-2-chặng-2-nâng-cấp-engine--triển-khai-số-học-đảo-2--đảo-3--tổng-24-màn"></a>
### 2. Chặng 2: Nâng Cấp Engine & Triển Khai Số Học (Đảo 2 & Đảo 3 — Tổng 24 Màn)
- Cập nhật engine cho `03A` (đa vật thể/đa đích), `03B` (bước lớn/nhảy lùi/chuỗi phép tính), `03E` (điền dấu/đa ô trống), và dựng `03M` (xe buýt kỳ thú) với kiến trúc Adapter bảo toàn 100% Phase 1.
- Lắp ráp 12 màn Làng Phép Cộng + Boss Bác Gấu.
- Lắp ráp 12 màn Dòng Sông Phép Trừ + Boss Cá Heo.
- Founder manual test nghiệm thu 24 màn.

<a id="doc-moved-1cd55522-3-chặng-3-triển-khai-hình-khối-đo-lường--thời-gian-đảo-4-5-6--tổng-30-màn"></a>
### 3. Chặng 3: Triển Khai Hình Khối, Đo Lường & Thời Gian (Đảo 4, 5, 6 — Tổng 30 Màn)
- Đảo 4 Thành Phố Hình Khối: Ráp cơ chế mới `03L` (khối lập phương, hộp chữ nhật, định hướng) + `03F` tangram xoay hình.
- Đảo 5 Đỉnh Núi Đo Lường: Ráp cơ chế mới `03I` (thước kẻ cm vạch 0).
- Đảo 6 Lâu Đài Thời Gian: Ráp cơ chế mới `03J` (kim đồng hồ giờ đúng) và `03K` (lịch thứ ngày tuần).
- Founder manual test nghiệm thu 30 màn.

<a id="doc-moved-1cd55522-4-chặng-4-tích-hợp-admin-cms-nhật-ký--nghiệm-thu-lớp-1"></a>
### 4. Chặng 4: Tích Hợp Admin CMS, Nhật Ký & Nghiệm Thu Lớp 1
- Mở rộng Nhật ký hành trình `07` hiển thị trọn vẹn 6 huy hiệu vùng đất và tỷ lệ sao toàn khóa Lớp 1.
- Đồng bộ vào Admin CMS để ban quản trị xem trước và quản lý 64 màn.
- Kiểm thử hồi quy toàn diện bảo đảm 10 màn Phase 1 và 54 màn Phase 3 vận hành mượt mà.

---

<a id="doc-moved-1cd55522-phần-8-ma-trận-rủi-ro--kiểm-soát-chất-lượng"></a>
## PHẦN 8: MA TRẬN RỦI RO & KIỂM SOÁT CHẤT LƯỢNG

| Rủi ro tiềm ẩn | Mức độ | Biện pháp phòng ngừa & kiểm soát |
|---|:---:|---|
| **Hỏng hóc 10 màn cũ của Phase 1** khi nâng cấp | Cực cao | Áp dụng Adapter Pattern + Schema Versioning (tất cả trường mới là optional). Chạy regression test 10 màn `nf_001`–`nf_010` trước khi push. |
| **Lạc trôi phong cách vẽ (Art Inconsistency)** giữa các đảo | Cao | Tuân thủ tuyệt đối `docs/art-bible.md` và kỹ năng `chibi-art-director`: Viền nâu sô-cô-la `#5C3D2E`, bảng màu pastel ấm áp, tách nền Alpha sạch 100%, không crop ảnh từ mockup. |
| **Hiệu năng game bị chậm trên điện thoại khi nạp 6 đảo** | Trung bình | Kế thừa cơ chế tải lười (Lazy load/On-demand asset pack): Mở vào đảo nào thì chỉ tải asset của đảo đó, không tải toàn bộ 6 đảo vào RAM lúc mở game ban đầu (`00C_loading`). |
| **Vi phạm quy tắc tự ý test trình duyệt** | Nghiêm ngặt | Tuyệt đối tuân thủ Rule 8: AI chỉ chuẩn bị sẵn môi trường/server và link test, toàn bộ quá trình trải nghiệm và cảm nhận game do Founder tự tay kiểm thử trên thiết bị thực tế. |

---

<a id="doc-moved-1cd55522-phần-9-hành-động-tiếp-theo"></a>
## PHẦN 9: HÀNH ĐỘNG TIẾP THEO

Bản kế hoạch hiện tại đã **HỘI TỤ ĐẦY ĐỦ 100% DỮ LIỆU TỪ TẤT CẢ CÁC BẢN THẢO TRƯỚC**:
- Có đầy đủ bảng chi tiết 54 màn chơi của 5 hòn đảo.
- Có đầy đủ sơ đồ chuỗi animation mở khóa điện ảnh.
- Có đầy đủ thiết kế nâng cấp 100% cả 14 mini-game kèm Mindmap và Admin Flowchart.
- Có đầy đủ nguyên tắc kỹ thuật tương thích ngược 100% để bảo vệ Phase 1.
- Có lộ trình Gantt Chart 4 chặng rõ ràng.

Kính mời Founder duyệt bản kế hoạch toàn diện này để chúng ta bắt đầu triển khai ngay Chặng 1!
<!-- /preserved-source: docs/phases/phase-03-grade1-expansion/founder-review-plan.md -->

Nguồn Antigravity trùng phụ lục A00: `docs/phases/phase-03-grade1-expansion/antigravity-source-plan.md`. > **ARCHIVE — bản Founder gửi ngày 02/10/2026, chưa duyệt, không dùng làm lệnh triển khai.** Nội dung gốc phía dưới được giữ nguyên để truy vết. Kết luận/điều chỉnh tại [owner](CHANGELOG.md#docs-migrated-implementation-plan-2026-10-02); các claim SGK và completion trong bản gốc chưa hợp lệ.

<a id="docs-migrated-implementation-technical-notes"></a>
<!-- log-meta: {"taskId": "docs-migrated-implementation-technical-notes", "features": ["phase3"], "ids": [], "eventDate": "2026-10-02", "status": "historical", "decisionStatus": "superseded", "owner": "docs/phases/phase-03-grade1-expansion/implementation-plan.md"} -->

## Snapshot lịch sử: docs/phases/phase-03-grade1-expansion/implementation-technical-notes.md

Nguồn: `docs/phases/phase-03-grade1-expansion/implementation-technical-notes.md`; nhập 05/10/2026. Không dùng scope/state cũ làm chỉ đạo hiện hành.

<!-- preserved-source: docs/phases/phase-03-grade1-expansion/implementation-technical-notes.md -->
> Bản chi tiết dành cho người triển khai, lưu nguyên văn trước khi viết lại bản duyệt bằng tiếng Việt. Đây vẫn là bản đề xuất, chưa được duyệt. Bản Founder đọc và góp ý: [implementation-plan.md](CHANGELOG.md#docs-migrated-implementation-plan-2026-10-02).

> Lưu bản cũ để đối chiếu. Góp ý Founder 02/10/2026 đã bỏ yêu cầu phủ toàn bộ SGK; mục tiêu và điều kiện hiện hành xem [kế hoạch tiếng Việt](CHANGELOG.md#doc-moved-e1874d71-5-mục-tiêu-là-giúp-bé-thích-học-toán). Những điều kiện cũ về phủ toàn chương trình bên dưới không còn áp dụng.

<a id="doc-moved-fd7945af-phase-3--kế-hoạch-hoàn-thiện-lớp-1-để-founder-review"></a>
# Phase 3 — Kế hoạch hoàn thiện Lớp 1 để Founder review

> Bản review 02/10/2026 — **draft, chưa duyệt triển khai**. Phạm vi: sáu vùng, 64 level gồm sáu boss; 10 seed Phase 1 giữ nguyên, thêm 54 level. Review plan không đồng nghĩa nghiệm thu curriculum, asset hay runtime. Không có thay đổi code, cấu hình, migration hoặc deployment trong lượt lập tài liệu này.

<a id="doc-moved-fd7945af-1-kết-luận-về-plan-antigravity"></a>
## 1. Kết luận về plan Antigravity

Plan có hướng tốt: mechanic dùng chung, môi trường riêng từng vùng, boss thân thiện, preview Admin và bảo toàn lịch sử. Tuy nhiên **chưa nên triển khai theo bản gốc**. Các khẳng định SGK chưa có nguồn; một số đề xuất bị viết thành quyết định; cách tương thích ngược và thứ tự làm việc chưa bảo vệ đúng dữ liệu/source hiện có.

Bản gốc được giữ đầy đủ tại [antigravity-source-plan.md](CHANGELOG.md#docs-migrated-founder-review-plan). Bảng 54 ý tưởng và animation được giữ trong [curriculum-level-map.md](phases/phase-03-grade1-expansion/curriculum-level-map.md), gắn trạng thái đề xuất và ghi điều chỉnh riêng, không xóa ý tưởng âm thầm.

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

<a id="doc-moved-fd7945af-2-baseline-phải-giữ-nguyên"></a>
## 2. Baseline phải giữ nguyên

Phase 1 DONE theo Founder 01/10/2026; không mở lại nghiệm thu cũ. Phase 2 đã có Admin/API, pinned content runtime, MFA/publish gates, preview và exam source, nhưng migration/dịch vụ thật/Founder QA còn pending theo [README Phase 2](phases/phase-02-admin-platform/README.md). Không coi Phase 2 là chưa bắt đầu, cũng không coi đã production-ready.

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

<a id="doc-moved-fd7945af-3-source-audit-phần-phải-mở-rộng-thật"></a>
## 3. Source audit: phần phải mở rộng thật

| Source kiểm tra 02/10 | Hiện trạng | Hạng mục Phase 3 |
|---|---|---|
| `apps/game/src/models/regionPath.ts` | FOREST_CATALOG lấy seed; nf_009 → 03E; path layout kéo dài theo data | Region catalog/placement resolver; giữ nf_009 và 03D practice behavior |
| `apps/game/src/scenes/WorldMapScene.ts` | Hai view đã có; isActive Forest cố định; path background/selected request còn Forest-specific | Data-bound availability/regionId/art packs; save scroll/focus theo childId + regionId |
| `packages/shared-types/src/index.ts` | Prebuilt blueprint worldId literal Forest | Giữ legacy type; thêm contract phiên bản mới sau schema design, không cast ép payload |
| `packages/shared-types/src/content-runtime.ts` | Compiler có phạm vi 0–10, +/− hai số, sequence +1; return worldId Forest | Versioned validators và context mới cho phạm vi được SGK duyệt; shared Admin/client/server semantics |
| `apps/web/src/app/api/learning/catalog/route.ts` | API đã có; trả order/isBoss/prerequisiteId/version; join active version; Forest seed fallback | Không tạo API catalog thứ hai; audit placement identity/version pinning, empty/error/fallback/hidden semantics |
| `apps/web/src/lib/admin-form-schemas.ts` | Đã có curriculum form | Mở metadata source/skill/placement + supported schema controls; không form 4 số hạng tự do |
| Shared/Phase 1 manifests | Đã có actor/UI/tokens và sáu landmark identities | [Asset reuse matrix](phases/phase-03-grade1-expansion/asset-reuse-matrix.md); generate chỉ gap của consumer hiện tại |

Đây là bằng chứng đọc source, không chứng minh behavior trên production. Kiểm lại source trước lúc triển khai vì Phase 2 đang thay đổi.

<a id="doc-moved-fd7945af-4-sgk-và-coverage-làm-đủ-thật-không-chỉ-đủ-số-màn"></a>
## 4. SGK và coverage: làm đủ thật, không chỉ đủ số màn

Nguồn duy nhất là Toán 1 Kết nối tri thức được áp dụng cho năm học 2026–2027. [Thông báo NXB 29/04/2026](https://www.nxbgd.vn/bai-viet/nha-xuat-ban-giao-duc-viet-nam-thong-bao-ve-viec-su-dung-sach-giao-khoa-nam-hoc-2026-2027) cho phép tiếp tục dùng sách in trước 2026, trừ danh mục chỉnh sửa nêu trong thông báo. **Không mặc định một bản in cũ là vô hiệu hoặc phải có sách in mới 2026.** Phải xác nhận đúng tên sách/tác giả/tập/edition và tình trạng áp dụng, đọc mục lục và bài/trang thật. [Quyết định 3588](https://xaydungchinhsach.chinhphu.vn/quyet-dinh-so-3588-qd-bgddt-ve-bo-sach-giao-khoa-giao-duc-pho-thong-su-dung-thong-nhat-toan-quoc-119251227145448874.htm) xác định bộ sách, không xác nhận các số bài trong plan.

Quy trình 03.1: lưu source record → trích danh sách mục tiêu → gắn một hoặc nhiều objective vào từng level/subquestion → kiểm prerequisites → curriculum reviewer/Founder duyệt. Phải có ma trận **mọi objective của sách → level/question** và chiều ngược **mọi câu hỏi → source**. “Có 64 dòng” chưa chứng minh phủ toàn chương trình.

Nếu thiếu mục tiêu: trước tiên phân bổ lại 54 draft và subquestions; giữ 10 seed đã duyệt. Nếu cần thay seed hoặc đổi 64/định mức vùng, đưa proposal riêng để Founder duyệt; không tự đổi scope. Mọi claim chưa có trang nguồn vẫn `needs-source`, kể cả 10 seed legacy; trạng thái này không phủ nhận nghiệm thu Phase 1.

<a id="doc-moved-fd7945af-5-catalog-64-level-và-tiến-độ"></a>
## 5. Catalog 64 level và tiến độ

| Region ID hiện có | Vùng | Số level | Boss trong số đếm |
|---|---|---:|---:|
| number_forest | Rừng Số Học | 10 | nf_010 |
| addition_village | Làng Phép Cộng | 12 | Dòng 12 |
| subtraction_river | Dòng Sông Phép Trừ | 12 | Dòng 12 |
| shape_city | Thành Phố Hình Khối | 10 | Dòng 10 |
| measurement_mountain | Đỉnh Núi Đo Lường | 10 | Dòng 10 |
| time_castle | Lâu Đài Thời Gian | 10 | Dòng 10 |

[Curriculum map](phases/phase-03-grade1-expansion/curriculum-level-map.md) giữ 10 ID seed; 54 ID còn lại là **planning key**, chưa là DB ID. Registry implementation phải nối planning key → placementId → blueprintId/version; không dùng order hoặc array index làm định danh lịch sử.

Region availability = content đã release + capability mechanic/assets + prerequisite theo progress thật. Level availability thêm prerequisites nội vùng. Không mở vùng khi mới có landmark hoặc đã publish một draft bank item. Boss metadata explicit; không suy boss từ index trong renderer. Boss không yêu cầu tốc độ và không thay 3 mức đánh giá bằng hạng thắng/thua.

**Đề xuất cần duyệt:** prerequisite graph giữa vùng, thay cho giả định dây chuyền sáu đảo. Tên vùng là bối cảnh; bó chục/số đến 100 đặt ở Làng Phép Cộng chỉ là proposal allocation, không làm sai lesson order. Nếu một bài cộng cần place value, đặt cạnh prerequisite cụ thể, không chỉ “đã xong đảo trước”.

Vượt cấp ở `08` đã có: audit scope, ownership và server semantics trước mở rộng. Fast-track có thể làm node accessible theo policy đã duyệt, **không** đặt completed, không cấp thưởng/huy hiệu giả, không mở content chưa phát hành. “Unlock All Islands” liên vùng là D-02 cần review, không tự thêm toggle mới.

<a id="doc-moved-fd7945af-6-screen-và-mechanic"></a>
## 6. Screen và mechanic

Chi tiết tại [screen-inventory.md](phases/phase-03-grade1-expansion/screen-inventory.md) và [mechanic-contracts.md](phases/phase-03-grade1-expansion/mechanic-contracts.md). `02/world-overview` chỉ sáu vùng; chọn vùng mới vào `02/region-level-path`. Một path engine với art/data từng vùng và node từ records; không 64 scene.

Tám ID Phase 1 không tương đương tám Admin engine. 03D practice-only; nf_009 story → 03E; compiler Phase 2 phải được mở đúng contract, không đổi tên mechanic để lọt validator. 03H–03L còn candidates đến khi learning tasks chứng minh cần. Xe buýt có thể là narrative skin cho existing step-based arithmetic; chỉ cấp `03M` khi reuse không đáp ứng thao tác thật và Founder duyệt ID/flow/prompt/assets mới.

Minimum core: thao tác rõ một tay, tap-select/tap-place thay drag; số/toán đúng trước animation. Không nâng cấp toàn bộ mechanic chỉ để thêm hiệu ứng. `03I` đo trong đơn vị của bài, không suy cm vật lý từ pixel màn hình. `03J` giờ đúng, không tự dạy phút. `03K` thứ/ngày Việt có biểu diễn runtime được duyệt, không bake text vào background. `03L` 2D silhouette/position chuẩn, không engine 3D hay physics tháp ngoài core.

<a id="doc-moved-fd7945af-7-ux-animation-và-asset-delivery"></a>
## 7. UX, animation và asset delivery

Kế thừa [02-client-ui-animation.md](phases/phase-03-grade1-expansion/02-client-ui-animation.md); tách trigger/input, state, finite completion, pose/frame/tween, duration, cleanup, reduced-motion và canonical assetId. Các idle hand/flash/voice không được bật khi autoHints OFF. Cân khởi đầu trung tính; đúng mới nghiêng. Không highlight đáp án đúng/số đo endpoint hoặc hiện subtotal trước submit nếu đó là điều cần bé tìm.

Unlock mặc định dùng reveal ngắn theo contract 350–550ms. Ý tưởng cinematic 3.5s được giữ là D-03, chỉ làm khi duyệt storyboard; có skip/reduced-motion, queue bounded khi nhiều vùng mở, input/back/pause cleanup, persistent “seen” theo childId + event. Progress commit không phụ thuộc animation; reload/skip không cấp thưởng lại. Canvas 2D dùng approved grayscale/color layers/derivatives với crossfade, không giả định tween desaturation/shader không có.

Kiểm kê consumers cả phase rồi **chỉ sinh asset gap của màn hiện tại**. Reuse sáu landmark, UI/khung/close/pause/requirements/digits/math signs, ba actor/rig, Nene, reward, prop và nền cùng context. Mỗi vùng mới có environment identity, không một nền cho mỗi level. Quy trình screen: spec → asset gap → AI generation độc lập → review manifest/alpha/anchor → code → checks/dev server → Founder manual QA → sửa → accept. Mockup không phải sprite source.

<a id="doc-moved-fd7945af-8-schema-admin-và-bảo-toàn-dữ-liệu"></a>
## 8. Schema, Admin và bảo toàn dữ liệu

[content-admin-integration.md](phases/phase-03-grade1-expansion/content-admin-integration.md) là hợp đồng thiết kế chi tiết. Bản mới giữ API/Auth/DB/CMS Phase 2, versioned content và placement. Không tạo backend hay CMS mới. Không publish mechanic chưa hỗ trợ; renderer/validator version không hiểu phải blocked, không chạy fallback legacy.

Giữ progress/attempt history/wallet/equipped/child slot và offline queue thực tế; migration additive, thử fixtures snapshot trước/sau. In-flight attempt pin blueprint/version/question IDs và practice seed; active version mới không đổi đề khi resume/retry. Hide/delete không xóa reward/history và không để prerequisite graph mắc kẹt; core placement removal cần replace/archive policy được review. Duplicate sync, hai thiết bị, mất phản hồi request và replay không được cấp lại completion/badge reward.

Admin builder chỉ lộ cấu hình được registry hỗ trợ; ranges/operators/options đúng nguồn và version validator. Preview cùng runtime/client data, sandbox không ghi profile/wallet; source review và preview acceptance/publish gates của Phase 2 vẫn bắt buộc. Bank publish **không tự gắn vào core path**; core placement/version được duyệt riêng.

<a id="doc-moved-fd7945af-9-work-packages-và-thứ-tự-triển-khai"></a>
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

<a id="doc-moved-fd7945af-10-nghiệm-thu-và-release"></a>
## 10. Nghiệm thu và release

Theo [verification-and-release.md](phases/phase-03-grade1-expansion/verification-and-release.md): checks deterministic/non-browser → integration được cấu hình bởi Founder → manual touch/audio/art/game feel → release rehearsal. Bộ check Phase 1/Phase 2 hiện có là baseline, không tự viết lại để khớp implementation mới. Không tự Chrome/browser test.

DoD: 64 approved placements, đủ sáu boss; mọi objective đã map vào source và câu hỏi; sáu vùng chơi được theo prerequisite; selected avatar/cosmetics/slots/wallet giữ nguyên; retry/practice/exam/campaign riêng; Admin preview/publish/hide/version đúng; offline/idempotence/history hoạt động; assets provenance và motion states đủ; phone landscape/tablet/desktop và rotate continuity được Founder xem. Không thiếu source, placeholder hay QA pending mới ghi Phase 3 DONE.

Rollback: ngừng release pack/placements mới theo server catalog policy được duyệt, giữ history/attempt snapshots và ví; không khóa progress đã ghi, không xóa bảng hay reset client save. Runtime rollback phải còn đọc schema mới hoặc chặn resume với bảo toàn dữ liệu, không cast/fallback. Không deploy hay git mutation khi Founder chưa yêu cầu.

<a id="doc-moved-fd7945af-11-quyết-định-cần-founder-review"></a>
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

<a id="doc-moved-fd7945af-12-tài-liệu-thực-thi-và-cập-nhật-theo-comment"></a>
## 12. Tài liệu thực thi và cập nhật theo comment

- [README phase](phases/phase-03-grade1-expansion/README.md): gate/handoff và thứ tự đọc.
- [Curriculum 64-row](phases/phase-03-grade1-expansion/curriculum-level-map.md): seed truth, 54 concepts, nguồn và câu hỏi proposal.
- [Screen inventory](phases/phase-03-grade1-expansion/screen-inventory.md): reuse/change/new và review trạng thái.
- [Mechanic contracts](phases/phase-03-grade1-expansion/mechanic-contracts.md): input/math/schema/feedback/remediation.
- [Content/Admin integration](phases/phase-03-grade1-expansion/content-admin-integration.md): placement/version/ownership/progress.
- [Asset reuse matrix](phases/phase-03-grade1-expansion/asset-reuse-matrix.md): canonical inventory và gaps.
- [Verification/release](phases/phase-03-grade1-expansion/verification-and-release.md): cases/evidence/gates.
- Packages 01–06 giữ prompt/style chuyên môn hiện có; bổ sung liên kết và sửa đúng mâu thuẫn Phase 3, không viết lại/thu gọn nội dung đã có.

Comment phải trỏ file + heading hoặc dòng + đoạn trích. Chỉ cập nhật đoạn được góp ý và các contract phụ thuộc thật; giữ 54 kịch bản, bảng và phần không liên quan. Ghi điều chỉnh và trạng thái quyết định, không ghi approval giả. Nội dung review được gửi lại chat bằng nút “Gửi góp ý”; lưu comment local/widget không tự bắt đầu một lượt sửa docs.
<!-- /preserved-source: docs/phases/phase-03-grade1-expansion/implementation-technical-notes.md -->

<a id="docs-migrated-implementation-plan-2026-10-02"></a>
<!-- log-meta: {"taskId": "docs-migrated-implementation-plan-2026-10-02", "features": ["phase3"], "ids": [], "eventDate": "2026-10-02", "status": "historical", "decisionStatus": "superseded", "owner": "docs/phases/phase-03-grade1-expansion/implementation-plan.md"} -->

## Snapshot lịch sử: docs/phases/phase-03-grade1-expansion/implementation-plan.md

Nguồn: `docs/phases/phase-03-grade1-expansion/implementation-plan.md`; nhập 05/10/2026. Không dùng scope/state cũ làm chỉ đạo hiện hành.

<!-- preserved-source: docs/phases/phase-03-grade1-expansion/implementation-plan.md -->
<a id="doc-moved-e1874d71-kế-hoạch-giai-đoạn-3--hoàn-thiện-trò-chơi-toán-lớp-1"></a>
# Kế hoạch giai đoạn 3 — Hoàn thiện trò chơi Toán lớp 1

> **TẠM DỪNG GIAI ĐOẠN 3 — theo yêu cầu ngày 02/10/2026.** Trang quản trị giai đoạn 2 đang có nhiều chỉnh sửa lớn. Giữ bản này để tham khảo, tạm ngừng lập và mở rộng kế hoạch giai đoạn 3. Sau khi giai đoạn 2 sửa xong, phải rà lại mã thực tế và cập nhật kế hoạch cùng tài liệu liên quan trước khi tiếp tục; những mô tả về game và quản trị dưới đây chưa được xem là đã khớp với bản giai đoạn 2 sau sửa.

> **Bản tiếng Việt để bạn đọc và duyệt — cập nhật 02/10/2026.** Đây là kế hoạch đề xuất, chưa bắt đầu làm trò chơi mới. Theo góp ý của bạn, mục tiêu là bổ trợ việc học và tạo hứng thú với toán; không yêu cầu dạy hết chương trình lớp 1. Những quyết định khác đã duyệt vẫn giữ nguyên.

<a id="doc-moved-e1874d71-1-làm-xong-giai-đoạn-này-bé-sẽ-có-gì"></a>
## 1. Làm xong giai đoạn này, bé sẽ có gì?

Bé có một thế giới gồm **6 vùng đất và 64 màn chơi**. Rừng Số Học giữ 10 màn đã có. Năm vùng còn lại bổ sung 54 màn về phép cộng, phép trừ, hình khối, đo lường và thời gian.

Mỗi vùng có cảnh riêng, đồ vật riêng và một thử thách cuối vùng. Ví dụ, ở Làng Phép Cộng, bé gom quả và giúp bác Gấu sửa cầu; ở Đỉnh Núi Đo Lường, bé đặt thước để đo đồ vật; ở Lâu Đài Thời Gian, bé đọc giờ và sắp xếp các ngày trong tuần. Ưu tiên bài vừa sức, có thao tác dễ hiểu và câu chuyện khiến bé muốn chơi tiếp.

Bé vẫn chơi bằng nhân vật mình đã chọn, mặc những món đồ đã mua và giữ nguyên số sao, quả sồi, lịch sử học tập. Cha mẹ xem được bé đã đi đến đâu và câu nào cần làm lại. Người quản trị dùng trang quản trị đang có để chuẩn bị, kiểm tra và đưa nội dung vào trò chơi.

| Vùng đất | Số màn | Việc bé dự kiến làm | Công việc cần thực hiện |
|---|---:|---|---|
| Rừng Số Học | 10 | Chơi các màn đã có: đếm, nhận biết hình, so sánh, cộng, trừ và thử thách cuối vùng | Giữ nguyên trải nghiệm đã duyệt; kiểm tra khi bổ sung vùng mới |
| Làng Phép Cộng | 12 | Gom nhóm đồ vật, tìm số còn thiếu, làm quen chục và đơn vị, tính phép cộng theo sách | Làm cảnh làng và 12 màn, gồm thử thách cuối vùng |
| Dòng Sông Phép Trừ | 12 | Bớt đồ vật, nhảy lùi, tìm phần còn lại, giải tình huống cộng và trừ theo sách | Làm cảnh sông và 12 màn, gồm thử thách cuối vùng |
| Thành Phố Hình Khối | 10 | Ghép hình, phân loại đồ vật, nhận biết khối, đặt vật đúng vị trí | Làm cảnh thành phố và 10 màn, gồm thử thách cuối vùng |
| Đỉnh Núi Đo Lường | 10 | So dài và ngắn, cao và thấp, đặt thước đúng chỗ, đọc số đo | Làm cảnh núi và 10 màn, gồm thử thách cuối vùng |
| Lâu Đài Thời Gian | 10 | Đọc và chỉnh giờ đúng, nhận biết thứ và ngày theo sách | Làm cảnh lâu đài và 10 màn, gồm thử thách cuối vùng |
| **Tổng** | **64** | **10 màn đang có và 54 màn bổ sung** | **6 thử thách cuối vùng đã nằm trong số 64** |

**Ví dụ về cách đếm:** Làng Phép Cộng có 11 màn thường và 1 thử thách cuối vùng, tổng là 12. Không làm thêm một màn thứ 13 rồi gọi đó là thử thách cuối vùng.

Giai đoạn này tập trung vào lớp 1. Lớp 2–5 và việc mở thêm 9 nhân vật đang khóa chưa được đưa vào kế hoạch thực hiện.

<a id="doc-moved-e1874d71-2-bé-sẽ-đi-qua-các-màn-như-thế-nào"></a>
## 2. Bé sẽ đi qua các màn như thế nào?

Bé mở trò chơi, chọn hồ sơ và nhìn thấy bản đồ có sáu vùng đất. Khi chạm vào một vùng đã mở, bé đi vào **đường đi riêng của vùng đó**. Trên đường có những điểm dừng tương ứng với các màn chơi.

Bé chạm điểm dừng được phép chơi. Nhân vật của bé nhảy đến đó rồi vào bài ngay. Bản đồ không có thêm nút “Chơi” hoặc “Chơi mới” để bé phải bấm lần nữa. Yêu cầu của bài nằm ngay trong màn chơi.

Trong bài, bé làm một việc cụ thể: gom quả vào giỏ, kéo hình vào khe, chọn dấu, đặt thước hoặc chỉnh kim đồng hồ. Trả lời đúng thì đồ vật và nhân vật phản hồi vui vẻ. Trả lời chưa đúng thì trò chơi phản hồi nhẹ nhàng, cho bé thử lại, không dùng tiếng báo lỗi gay gắt hay dấu phạt làm bé sợ.

Sau bài, bé thấy phần khen thưởng hoặc bảng kết quả. Nút **“LÀM LẠI CÂU SAI”** chỉ đưa bé đến những câu đã làm sai. Chẳng hạn, bài có 5 câu và bé sai câu 2, câu 4 thì chỉ làm lại hai câu ấy, với đúng đề đã gặp.

Sau thử thách cuối vùng, bé nhận huy hiệu của vùng và được giới thiệu bước tiếp theo theo điều kiện đã duyệt. Quay lại bản đồ phải giữ đúng vùng, điểm dừng và vị trí bé đang xem.

**Hai bản đồ xuất hiện lần lượt:** bản đồ toàn thế giới chỉ có sáu vùng đất; đường đi trong một vùng mới có các điểm chơi. Không đặt cả 64 điểm chơi lên bản đồ toàn thế giới. Đường đi dài đến đâu phụ thuộc số màn thực tế, không bị giới hạn bởi số điểm có trong một ảnh minh họa.

<a id="doc-moved-e1874d71-3-những-gì-đã-có-phải-được-giữ-nguyên"></a>
## 3. Những gì đã có phải được giữ nguyên

Giai đoạn 1 đã được bạn xác nhận hoàn thành. Giai đoạn 2 đã có trang quản trị và nhiều chức năng, nhưng một số phần vẫn cần kiểm tra với dịch vụ thật và được bạn chơi thử. Giai đoạn 3 sẽ nối tiếp những phần đó.

| Việc đang có | Cách giữ trong giai đoạn 3 |
|---|---|
| Tối đa 3 hồ sơ của bé | Mỗi hồ sơ giữ tiến độ riêng; chơi bằng hồ sơ nào thì ghi kết quả cho hồ sơ đó |
| 3 nhân vật được chọn, 9 nhân vật khóa | Giữ nguyên; chưa tự mở thêm. Nếu mở thêm sau này, phải chuẩn bị đủ dáng và trang phục cho nhân vật ấy |
| Nhân vật bé đã chọn | Xuất hiện đúng trên bản đồ, trong bài, lúc nhận thưởng, trong tủ đồ và nhật ký; không đổi thành nhân vật mẫu |
| Sao, quả sồi, tủ đồ và 4 món đồ đang có | Giữ số dư, đồ đã mua và đồ đang mặc; không ghi đè khi thêm vùng |
| Gợi ý tự động đang tắt | Vẫn tắt. Chỉ khi bật gợi ý mới có bàn tay chỉ, đồ vật nhấp sáng hoặc lời nhắc sau 3 giây |
| Khung yêu cầu bài đang bật | Vẫn bật và có thể tắt riêng; tắt tiếng không tự bật gợi ý |
| Giọng đọc hiện tại | Giữ giọng đọc của trình duyệt; chất lượng tiếng Việt và tốc độ phản hồi vẫn cần cải thiện, chưa coi là đã giải quyết |
| Điện thoại chơi ngang | Giữ cách chơi ngang. Khi cầm dọc hiện hướng dẫn xoay; xoay lại không mất câu đang làm |
| Nút đóng ở góc trên trái | Giữ cùng vị trí và vùng chạm rộng; thông số chính xác lưu trong tài liệu cho người lập trình |
| Luyện thêm sau khi hoàn thành | Có thể tạo bài luyện khác, nhưng không tăng tiến độ, sao hoặc quả sồi của hành trình chính |
| Làm lại câu sai và nhiệm vụ bổ trợ | Giữ đúng đề và cách thưởng đã duyệt; không áp quy tắc “không thưởng” của bài luyện thêm lên mọi loại làm lại |
| Hòm thư và đường làm đề được giao | Giữ riêng với hành trình sáu vùng; làm đề được giao không tự hoàn thành một vùng |

Bé cần nhìn thấy kết quả và phản hồi xong rồi mới sang câu tiếp theo. Tắt chuyển động vẫn phải giữ kết quả đủ lâu để nhìn. Tạm dừng, đổi kích thước hoặc xoay màn hình không được làm trò chơi nhảy câu quá sớm hay đứng lại mãi.

<a id="doc-moved-e1874d71-4-phần-nào-trong-kế-hoạch-cũ-cần-sửa"></a>
## 4. Phần nào trong kế hoạch cũ cần sửa?

| Ý tưởng hoặc cách viết trong bản cũ | Vì sao cần sửa? | Cách làm trong bản này |
|---|---|---|
| Nói trò chơi phải dạy đủ toàn bộ lớp 1 | Vượt mục tiêu bổ trợ việc học và tạo hứng thú | Chọn bài vui, đúng toán, phù hợp với bé; không bắt phủ hết sách |
| Cho mọi người chơi cũ là đã hoàn thành Rừng | Bé đang chơi dở sẽ bị ghi sai tiến độ | Bé học đến đâu giữ đến đó; chỉ mở tiếp khi có kết quả hoàn thành thật |
| Bắt buộc đi hết sáu vùng theo một hàng | Có thể bắt học những phần chưa cần trước một bài đơn giản | Xác định bài nào cần biết gì trước rồi chốt thứ tự mở vùng |
| Thêm công tắc mở tất cả vùng như đã được duyệt | Đang có Vượt cấp; chưa rõ cần mở rộng đến đâu | Dùng tiếp chức năng hiện có; duyệt riêng phạm vi mở rộng |
| Nâng cấp mọi cách chơi và làm thêm sáu kiểu mới | Chưa chứng minh bài học cần từng kiểu chơi | Dùng cách chơi đang có khi phù hợp; chỉ bổ sung thao tác thiếu |
| Bó 10 que rồi ghi 10 vào ô hàng chục | Một bó là **1 chục**, không phải 10 chục | Hiện 1 ở hàng chục, 0 ở hàng đơn vị; số tạo được là 10 |
| Bắt buộc cân ki-lô-gam, bàn tính, đếm mặt khối, bẫy đặt thước lệch | Có thể ngoài sách hoặc quá khó | Chỉ đưa vào khi sách và cách dạy phù hợp; giữ ý tưởng để xem xét sau |
| Cho rằng thêm các mục tùy chọn là đủ giữ bài cũ an toàn | Bài thiếu dữ kiện vẫn có thể bị chấm sai | Bài cũ giữ cách đọc cũ; bài mới phải đủ dữ kiện và được kiểm tra |
| Viết “12 màn + thử thách cuối vùng” | Dễ cộng thừa số màn | 12 màn đã gồm thử thách cuối vùng |
| Chốt ngày hoàn thành rồi bắt đầu bằng viết chức năng mở đảo | Chưa tính đối chiếu sách, vẽ và chờ bạn duyệt | Làm theo từng bước; chốt lịch sau khi biết đủ công việc |
| Nói chắc chắn “không có lỗi” sau khi chạy kiểm tra | Chưa chứng minh cảm giác chơi, âm thanh và dữ liệu thật | Báo rõ phần đã kiểm tra và phần bạn còn cần chơi thử |

<a id="doc-moved-e1874d71-5-mục-tiêu-là-giúp-bé-thích-học-toán"></a>
## 5. Mục tiêu là giúp bé thích học toán

**Đây là trò chơi bổ trợ việc học, giúp bé hứng thú với toán.** Không cần dạy hết sách giáo khoa hay chứng minh 64 màn bao quát toàn bộ kiến thức lớp 1.

Mỗi màn chỉ cần cho bé luyện một việc rõ ràng, vừa sức và vui: gom táo để cộng, cho thỏ cà rốt để trừ, ghép hình để làm quen hình học. Có thể dùng lại cách chơi với số lượng và câu chuyện khác; không cần nghĩ ra một kiểu chơi mới cho từng bài trong sách.

Khi chọn nội dung, ưu tiên **đúng toán, dễ hiểu, dễ thao tác và khiến bé muốn chơi tiếp**. Sách Toán 1 “Kết nối tri thức với cuộc sống” vẫn là tài liệu tham khảo để chọn mức phù hợp. Chỗ nào chưa chắc thì kiểm tra riêng chỗ đó; chỉ ghi số bài hoặc trang khi đã xác minh, không phải đối chiếu toàn bộ sách mới được triển khai.

Sáu vùng và 64 màn vẫn là khung kế hoạch hiện tại. Không thêm màn hay cách chơi chỉ để lấp phần kiến thức chưa có. Các ý tưởng khó hoặc rườm rà được giữ để xem xét, không buộc đưa vào trò chơi. Các điều kiện duyệt hình và chơi thử từng màn vẫn giữ như trước.

<a id="doc-moved-e1874d71-6-những-cách-chơi-sẽ-dùng"></a>
## 6. Những cách chơi sẽ dùng

[Xem mô tả cụ thể từng nâng cấp, cách hiện bên game, cấu hình bên quản trị và giữ bài cũ](phases/phase-03-grade1-expansion/nang-cap-mini-game-va-cau-hinh-admin.md).

<a id="doc-moved-e1874d71-61-dùng-tiếp-các-cách-chơi-đang-có"></a>
### 6.1. Dùng tiếp các cách chơi đang có

| Cách chơi | Bé làm gì? | Chỉ bổ sung khi bài học cần |
|---|---|---|
| Chạm và đếm | Chạm từng quả, từng đồ vật để đếm | Đếm một nhóm được yêu cầu giữa nhiều nhóm |
| Kéo và thả | Gom quả vào giỏ, bớt quả sang túi, đặt vật vào nơi đúng | Nhiều giỏ hoặc tách một nhóm thành các phần |
| Nhảy trên trục số | Nhân vật nhảy qua các viên đá có số | Nhảy lùi hoặc đi qua nhiều bước tính theo sách |
| So sánh | Chọn bên nhiều hơn hoặc chọn dấu phù hợp | So sánh biểu thức hoặc số đo nếu bài nguồn yêu cầu |
| Sắp xếp | Đưa số hoặc đồ vật về đúng thứ tự | Hiện dùng cho luyện thêm; đưa vào bài chính hoặc trang quản trị cần làm và kiểm tra thêm |
| Điền chỗ trống | Chọn số hoặc dấu còn thiếu | Nhiều ô trống khi cần; nhận đủ các cách trả lời đúng nếu bài có nhiều cách giải |
| Ghép hình | Đặt hình vào khe vừa với hình đó | Xoay hoặc ghép nhiều mảnh nếu sách yêu cầu; có nút chạm dễ dùng |
| Thử thách cuối vùng | Giúp nhân vật giải quyết trở ngại qua các câu đã học | Mỗi vùng có nhân vật, câu hỏi và trở ngại riêng; không phải sáu trò đánh nhau |

Câu chuyện giúp bác Gấu trong Rừng vẫn dùng cách điền số đã duyệt. Không đổi cách chơi ấy vì tên lưu trong dữ liệu trông giống bài so sánh. Không làm mới mọi cách chơi chỉ để thêm hiệu ứng.

<a id="doc-moved-e1874d71-62-năm-cách-chơi-đang-đề-xuất-bổ-sung"></a>
### 6.2. Năm cách chơi đang đề xuất bổ sung

| Cách chơi | Hình dung trên màn hình | Bé làm gì và điều cần đúng |
|---|---|---|
| Bó chục và đơn vị | Bàn có bó que, que rời và hai ngăn chục, đơn vị | Tạo số 34 bằng 3 bó và 4 que; gom 10 que thành 1 bó; có cách chạm thay khoanh tay phức tạp |
| Đo độ dài | Đồ vật cạnh thước hoặc đơn vị đo được dạy trong sách | Căn đầu vật vào vạch 0, đọc đầu còn lại; hình thước và đồ vật cùng tỉ lệ |
| Đồng hồ | Mặt đồng hồ có hai kim rõ ràng | Chọn giờ hoặc kéo kim giờ; bài giờ đúng giữ kim phút ở số 12; có cách chạm thay kéo |
| Thứ và ngày | Các thẻ thứ hoặc tờ lịch phù hợp bài học | Xếp thứ, tìm ngày, trả lời hôm qua và ngày mai; thứ và ngày phải khớp nhau |
| Hình khối và vị trí | Đồ vật dạng khối, cảnh có mốc như bàn hoặc nhân vật | Chọn khối, đặt vật trên, dưới, trước, sau, trái, phải; nói rõ nhìn theo hướng nào |

Cả năm cách chơi là đề xuất để chọn theo trải nghiệm của bé. Ưu tiên cách chơi đang có; chỉ làm thêm khi giúp bé hiểu và chơi vui hơn. Không tự thêm dạy phút, lịch tháng, dựng khối ba chiều hoặc xếp tháp bằng mô phỏng vật lý vào phần bắt buộc.

<a id="doc-moved-e1874d71-63-ý-tưởng-chuyến-xe-buýt"></a>
### 6.3. Ý tưởng chuyến xe buýt

Xe đang có 4 bạn, đón thêm 2 bạn rồi cho 1 bạn xuống. Bé tìm số còn lại: **4 + 2 − 1 = 5**. Xe đi từng trạm, hành khách lên và xuống nhìn thấy được.

Giữ ý tưởng này để bạn xem xét. Trước hết thử dùng cách gom và bớt đồ vật hoặc tính từng bước đang có. Chỉ làm thành cách chơi riêng nếu những cách đó không thể hiện được thao tác cần thiết. Đổi xe thành tàu hoặc thuyền là đổi bối cảnh, không mặc nhiên tạo thêm nhiều cách chơi mới.

<a id="doc-moved-e1874d71-7-hình-ảnh-chuyển-động-và-âm-thanh-sẽ-làm-ra-sao"></a>
## 7. Hình ảnh, chuyển động và âm thanh sẽ làm ra sao?

Giữ phong cách truyện tranh Chibi đang có: nhân vật đầu lớn, dáng nhỏ, màu ấm, viền nâu sô-cô-la. Trò chơi dùng hình vẽ riêng, không đưa biểu tượng trang web vào màn chơi. Phần bên trong trò chơi tiếp tục dùng công nghệ vẽ 2D Phaser 4.2.1 đang có.

Sáu hình vùng đất trên bản đồ đã có thì dùng lại. Khung nhân vật, nút đóng, nút tạm dừng, giỏ quả, chữ số, dấu toán, sao, quả sồi và nhân vật dùng lại khi phù hợp. Chỉ vẽ thêm phần thực sự thiếu như cảnh bên trong lâu đài, kim đồng hồ hay huy hiệu vùng mới.

**Ví dụ:** ba bài đều gom táo thì dùng cùng quả táo và giỏ chuẩn, thay số lượng và tình huống. Không vẽ ba phiên bản quả táo khác nhau vì ba ảnh phác thảo khác nhau. Mỗi vùng cần cảnh riêng, nhưng không cần một tranh nền riêng cho từng màn.

Ảnh phác thảo dùng để duyệt bố cục và phong cách. Hình đưa vào trò chơi phải được tạo riêng, có nền trong suốt khi cần, để nhân vật và đồ vật di chuyển độc lập. Không cắt quả, nút hoặc nhân vật từ ảnh phác thảo đưa vào trò chơi. Chữ, số, câu hỏi, đáp án và ổ khóa đặt riêng, không in cố định vào tranh nền.

| Tình huống | Bé sẽ thấy và nghe gì? |
|---|---|
| Chạm hoặc kéo đồ vật | Đồ vật nhấc nhẹ lên, nút hoặc giỏ nhún ngắn; vùng chạm rộng cho ngón tay bé |
| Đặt đúng | Vật vào vị trí gọn, tiếng xác nhận vui, phản hồi ngắn của nhân vật |
| Đặt sai | Vật quay về nhẹ, tiếng phản hồi êm; không tự chỉ đáp án khi gợi ý tắt |
| Đo hoặc so sánh | Không làm sáng sẵn vạch đáp án, không nghiêng cân trước để lộ bên đúng |
| Kết thúc câu | Phản hồi xong, giữ kết quả đủ nhìn rồi mới chuyển tiếp |
| Tắt tiếng hoặc giảm chuyển động | Bé vẫn hiểu yêu cầu, thấy kết quả và tiếp tục được |
| Vào vùng mới | Chỉ tải hình cần cho vùng đó; có tiến độ tải thật và cách thử lại nếu lỗi |

**Mở vùng mới:** trước mắt đề xuất chuyển từ vùng khóa sang vùng có màu bằng chuyển động ngắn, khoảng nửa giây. Ý tưởng dài 3,5 giây gồm mây tản, khóa mở, vùng đổi màu rồi nhún lên vẫn được giữ để bạn chọn. Nếu chọn cách dài phải có bỏ qua và giảm chuyển động. Việc đã mở vùng được lưu dù bé bỏ qua hiệu ứng; không phát lại hoặc thưởng lại mỗi lần mở trò chơi.

Chuyển động phải dùng đúng dáng của nhân vật bé chọn. Không gọi rung cả một ảnh đứng yên là đã đủ hoạt ảnh nhân vật. Những dáng mới thật sự cần sẽ được chuẩn bị và kiểm tra với các nhân vật hiện được chọn.

<a id="doc-moved-e1874d71-8-điều-kiện-mở-vùng-và-cách-giữ-kết-quả-của-bé"></a>
## 8. Điều kiện mở vùng và cách giữ kết quả của bé

Một vùng chỉ chơi được khi **có bài được duyệt, đủ hình và cách chơi, đồng thời bé đã học phần cần biết trước**. Có một hình lâu đài đẹp trên bản đồ chưa có nghĩa vùng Thời Gian đã sẵn sàng mở.

Trong từng vùng, các màn mở lần lượt theo thứ tự duyệt. Thứ tự giữa vùng dựa vào kiến thức. Bài cộng cần biết chục và đơn vị thì phải có phần học đó trước. Nhưng không mặc định bé phải học hết cộng và trừ mới được nhận biết hình tròn.

Chức năng **Vượt cấp** đang có sẽ được kiểm tra trước khi mở rộng. Nếu bạn duyệt mở đường chơi sớm, bé được vào bài theo phạm vi đó; không tự có sao, huy hiệu hoặc kết quả “đã hoàn thành”. Vùng chưa được làm và nghiệm thu vẫn chưa mở.

| Tình huống | Trò chơi phải xử lý thế nào? |
|---|---|
| Bé cũ đang làm màn 6 của Rừng | Giữ tiến độ đó, không tự đánh dấu xong Rừng |
| Bé đang làm bài thì người quản trị sửa bài | Bé tiếp tục đúng đề đang làm; lần chơi mới dùng bản mới theo quy định duyệt |
| Bé làm lại câu sai sau vài ngày | Dựng lại đúng câu, đúng số và đáp án của lần đã sai |
| Người quản trị ẩn hoặc bỏ bài | Kết quả, phần thưởng cũ vẫn còn; giải quyết đường mở bài tiếp, không để bé mắc kẹt |
| Bé mất mạng | Chỉ chơi bài và hình đã lưu đủ; nếu thiếu thì báo nhẹ và thử lại khi có mạng |
| Kết quả gửi lại do mạng chập chờn | Ghi một lần, thưởng một lần |
| Cùng hồ sơ chơi trên hai thiết bị | Không thưởng trùng, mất đồ hay ghi sang hồ sơ khác |
| Phiên đăng nhập hết hạn | Giữ câu và kết quả chưa gửi; đăng nhập đúng gia đình mới đồng bộ |

Mỗi màn và mỗi câu có mã riêng ở phần kỹ thuật, để đổi thứ tự không làm lẫn lịch sử. Bé và cha mẹ không phải nhìn hoặc hiểu những mã này. Làm bài luyện thêm, bài thử của quản trị hay đề được giao không tự ghi thành hoàn thành một màn của hành trình chính.

<a id="doc-moved-e1874d71-9-người-quản-trị-chuẩn-bị-bài-như-thế-nào"></a>
## 9. Người quản trị chuẩn bị bài như thế nào?

Dùng tiếp trang quản trị đang có. Người quản trị chọn vùng, nội dung học, nguồn sách, cách chơi và câu hỏi; hệ thống kiểm tra bài đủ dữ kiện và đáp án đúng.

Sau đó người quản trị chơi thử đúng cách bé sẽ chơi. Bản chơi thử không ghi sao, quả sồi hoặc tiến độ vào hồ sơ bé. Khi bài được duyệt mới cho phép đưa ra sử dụng.

**Duyệt bài vào kho chưa tự tạo điểm trên đường chơi.** Người quản trị duyệt bài “2 + 3” vào kho. Muốn bài xuất hiện ở điểm số 4 của Làng Phép Cộng thì phải duyệt riêng vị trí và điều kiện mở bài đó. Kho có thể thêm bài mà hành trình 64 màn không tự thay đổi.

Người quản trị chỉ chọn được cách chơi hệ thống thật sự hỗ trợ. Không cho thêm tùy ý bốn số hạng, nhiều giỏ hoặc xoay hình khi trò chơi và phần chấm chưa làm được. Bài thiếu dữ kiện hoặc cách chơi chưa hỗ trợ bị chặn, không giả vờ chạy như bài cũ khác.

Giữ các bước kiểm tra quyền quản trị, xác minh đăng nhập, duyệt tài liệu và đưa bài ra sử dụng của giai đoạn 2. Bé và cha mẹ chỉ chơi, xem kết quả; không tạo, sửa hoặc xuất bản bài.

<a id="doc-moved-e1874d71-10-sẽ-làm-từng-bước-ra-sao-bạn-được-xem-gì"></a>
## 10. Sẽ làm từng bước ra sao, bạn được xem gì?

| Bước | Công việc sẽ làm | Bạn được xem và duyệt | Xong khi nào? |
|---|---|---|---|
| **1. Chọn bài và cách chơi** | Rà các ý tưởng đang có, chọn bài vui và vừa sức, kiểm phép toán; chốt thứ tự chơi và phần cần làm thêm | Bảng màn chơi, bé làm gì và cách chơi đề xuất | Bài đúng toán, dễ hiểu; bạn duyệt cách chia màn, không cần phủ hết sách |
| **2. Chốt cách bé chơi** | Viết bé thấy gì, chạm đâu, đúng và sai phản hồi thế nào, khi nào chuyển câu | Mô tả kiểu chơi và đường chuyển giữa màn | Không còn thao tác mơ hồ; chạm dễ, không lộ đáp án trước |
| **3. Duyệt hình phác thảo** | Phác bản đồ, đường đi, cảnh năm vùng và cách chơi mới cần làm | Hình phác thảo và các trạng thái cần thấy | Bạn duyệt bố cục, mỹ thuật và cách hiện trên điện thoại ngang |
| **4. Chuẩn bị hình một màn** | Kiểm hình đã có, vẽ phần thiếu, kiểm dáng nhân vật | Hình sẽ dùng trong màn đang làm | Đủ hình, đúng phong cách; không đồ tạm hoặc cắt từ phác thảo |
| **5. Làm màn chạy thật** | Lắp hình, thao tác, câu hỏi, âm thanh, kết quả và lưu tiến độ | Đường dẫn để bạn mở, chơi thử | Bạn xem và góp ý; sửa xong, bạn xác nhận rồi mới qua màn tiếp |
| **6. Kiểm tra toàn bộ** | Đi hết sáu vùng, kiểm nội dung, lịch sử, thưởng, mất mạng và quản trị | Kết quả kiểm tra và việc còn thiếu | Đủ 64 màn và các phần cần kiểm; bạn nghiệm thu cả giai đoạn |

Ba bước đầu chuẩn bị cho toàn giai đoạn. Sau đó lặp bước 4 và 5 cho **từng màn hình hoặc cảnh cần làm**, theo thứ tự phụ thuộc. Không vẽ hết hình năm vùng rồi mới bắt đầu viết trò chơi.

Sau khi duyệt thiết kế, trước hết mở rộng phần dùng chung và chứng minh 10 màn Rừng vẫn hoạt động. Tiếp theo làm bản đồ chọn vùng, đường đi vùng đầu tiên, cách chơi vùng đó cần, nội dung và thử thách cuối vùng, rồi khen thưởng, làm lại và nhật ký. Kiểm tra cả việc chuẩn bị bài trên trang quản trị. Bạn duyệt trọn trải nghiệm vùng đó rồi tiếp tục vùng kế tiếp.

**Phần bên trong trò chơi cần sửa:** đường đi và nhiều phần đọc bài còn gắn với Rừng; phần kiểm tra phép tính chủ yếu giới hạn 0–10; bản đồ mới chỉ mở Rừng. Phải bổ sung khả năng chọn đúng vùng, đọc đúng bài và chấm đúng phạm vi duyệt. Chỉ đổi hình hoặc vài con số chưa đủ. Chi tiết cho người lập trình lưu trong tài liệu kỹ thuật.

Chưa hứa ngày hoàn thành khi chưa biết cảnh cần vẽ, cách chơi cần làm và thời gian bạn chơi thử. Sau khi chốt nội dung và phác thảo sẽ ước lượng riêng thời gian làm bài, vẽ cảnh, chuẩn bị dáng nhân vật, lập trình, sửa góp ý và kiểm tra. Nội dung nào chưa chắc thì kiểm tra riêng trước khi dùng; không lấy việc đối chiếu toàn bộ sách làm điều kiện bắt đầu.

<a id="doc-moved-e1874d71-11-bạn-cần-quyết-những-điểm-nào"></a>
## 11. Bạn cần quyết những điểm nào?

| Mục | Việc cần quyết | Đề xuất hiện tại | Tình trạng |
|---|---|---|---|
| D-01 | Thứ tự mở vùng; chục và đơn vị nằm ở đâu | Từ dễ đến khó, dựa phần bé cần biết trước; không bắt buộc sáu vùng thành một hàng | Chờ bạn duyệt |
| D-02 | Có mở rộng Vượt cấp sang mọi vùng không? | Dùng chức năng hiện có; vào bài sớm không làm giả tiến độ hoặc thưởng | Chờ bạn duyệt phạm vi |
| D-03 | Hiệu ứng mở vùng ngắn hay 3,5 giây? | Trước mắt hiệu ứng ngắn; chuỗi dài khi bạn muốn, có bỏ qua | Chờ bạn chọn |
| D-04 | Có cần làm riêng bó chục, thước, đồng hồ, lịch và khối? | Chỉ làm thêm khi có bài phù hợp và giúp bé chơi dễ hiểu, vui hơn | Chờ xem lại cách chơi và bạn chọn |
| D-05 | Xe buýt có là cách chơi riêng không? | Trước hết dùng cách thêm, bớt đồ vật hoặc tính từng bước | Đề xuất thêm; không buộc làm trước phần chính |
| D-06 | Các ý tưởng nâng cao trong bản cũ | Chưa bắt buộc cân ki-lô-gam, bàn tính, đếm mặt khối, thước lệch 0, bốn số hạng hoặc đếm cách quãng | Chờ nguồn và bạn duyệt nếu cần |
| D-07 | Có mở thêm 9 nhân vật không? | Giữ 3 nhân vật đang chọn được; chưa mở thêm | Giữ quyết định hiện có |
| D-08 | Cách đọc và góp ý kế hoạch | Dùng bản tiếng Việt này, góp ý đúng đoạn hoặc từng dòng bảng | Màn đọc và góp ý trong Codex; thẻ riêng của Antigravity cần công cụ tương ứng |

Bạn duyệt **bài và cách chơi dự kiến**, rồi tiếp tục duyệt hình và chơi thử từng màn theo các bước trên. Không cần hoàn tất đối chiếu toàn bộ sách trước khi làm; câu nào chưa chắc thì kiểm tra riêng trước khi đưa vào trò chơi.

<a id="doc-moved-e1874d71-khi-nào-mới-gọi-là-làm-xong"></a>
### Khi nào mới gọi là làm xong?

- Đủ sáu vùng và 64 màn theo kế hoạch, sáu thử thách cuối vùng nằm trong số đó; bài đúng toán, vừa sức, dễ hiểu và được bạn duyệt trải nghiệm. Không yêu cầu phủ toàn bộ sách.
- Bé vào đúng vùng và bài, làm lại đúng câu sai, xem đúng lịch sử; luyện thêm và đề được giao vẫn riêng với hành trình chính.
- Nhân vật, trang phục, ba hồ sơ, sao và quả sồi giữ đúng; không thưởng trùng khi mất mạng hoặc gửi lại kết quả.
- Người quản trị chuẩn bị, chơi thử, duyệt, sửa và ẩn bài được; không làm sai kết quả cũ của bé.
- Bạn đã thử phần thay đổi trên điện thoại ngang, máy tính bảng, máy tính; kiểm chạm, tiếng Việt, tắt tiếng, tắt gợi ý, giảm chuyển động, tạm dừng và xoay máy.
- Đủ hình, chuyển động, không đồ tạm hoặc phần quan trọng bạn chưa xem. Máy chạy kiểm tra thành công không thay việc bạn duyệt trải nghiệm.

Nếu bản mới có vấn đề, cần ngừng đưa nội dung mới ra chơi nhưng giữ kết quả, ví và tủ đồ. Không xóa dữ liệu hoặc đưa bé về đầu. Bản cũ cũng phải đọc được dữ liệu đã ghi hoặc báo an toàn, không hiểu nhầm thành đề khác. Đưa lên sử dụng thật và thao tác lưu, đẩy mã lên kho chỉ làm theo yêu cầu riêng của bạn.

<a id="doc-moved-e1874d71-12-cách-đọc-tài-liệu-và-sửa-theo-góp-ý"></a>
## 12. Cách đọc tài liệu và sửa theo góp ý

**Bạn chỉ cần đọc bản này để duyệt:** phần 1–12 giải thích mục tiêu, cách chơi, trình tự làm và điểm cần chọn. Phần 13 giữ đủ 54 kịch bản bổ sung để hình dung từng vùng.

Người lập trình vẫn có đầy đủ chi tiết về câu hỏi, cách chấm, hình dùng chung, dữ liệu, quản trị và kiểm tra. Tên tệp và mã kỹ thuật không cần xuất hiện trong phần bạn đọc. [Chỉ dẫn tài liệu cho người triển khai](phases/phase-03-grade1-expansion/README.md) dẫn đến từng phần chuyên môn; [bản chi tiết kỹ thuật trước khi sửa cách viết](CHANGELOG.md#docs-migrated-implementation-technical-notes) và [bản Antigravity gốc](CHANGELOG.md#docs-migrated-founder-review-plan) giữ nguyên để không mất thông tin.

Bạn góp ý vào một đoạn hoặc dòng bảng. Sau khi gửi, chỉ sửa nội dung được góp ý và phần thực sự liên quan; không bỏ bảng, rút mất kịch bản hoặc đổi quyết định khác. Ghi rõ “đề xuất”, “chờ kiểm tra sách”, “chờ bạn duyệt” hoặc “đã được bạn duyệt”. Viết xong tài liệu không có nghĩa được phép làm trò chơi.

<a id="doc-moved-e1874d71-13-đủ-54-màn-bổ-sung-để-bạn-hình-dung"></a>
## 13. Đủ 54 màn bổ sung để bạn hình dung

**Toàn bộ kịch bản dưới đây là đề xuất, chưa phải bài đã được duyệt theo sách.** Các phép tính minh họa giữ từ bản cũ để dễ hình dung. Số bài và trang sách chỉ chốt sau khi đối chiếu; không dùng tên màn để suy ra bài nguồn.

Mọi màn đều dùng đúng nhân vật bé chọn. Có cách chạm thay kéo khi cần. Bé chưa trả lời thì không tự làm sáng đáp án. Làm sai được thử lại nhẹ nhàng; làm lại giữ đúng câu đã sai. Thử thách cuối vùng giúp nhân vật giải quyết việc khó, không đánh nhau; huy hiệu chỉ được nhận một lần.

Những chi tiết chuyển động trong bảng cần được bạn duyệt cùng hình phác thảo; không bắt buộc làm mọi hiệu ứng chỉ vì bản cũ nêu ra.

<a id="doc-moved-e1874d71-131-làng-phép-cộng--12-màn"></a>
### 13.1. Làng Phép Cộng — 12 màn

Ngôi làng ấm áp có vườn quả, ruộng rau và cây cầu gỗ. Bé giúp các bạn gom đồ vật và xây lại cầu.

| Màn | Tên màn | Bé thấy gì và chơi thế nào? | Phản hồi dự kiến | Điều cần xem lại |
|---:|---|---|---|---|
| 01 | Gom Táo Đa Giỏ | 2 giỏ táo (2 quả và 1 quả). Bé kéo cả 2 nhóm vào giỏ lớn tạo thành 3 quả. Phép tính 2 + 1 = 3 hiện rõ trên tấm gỗ. | Hiệu ứng nhấc bổng (nhấc lên khi kéo), thả vào giỏ nghe tiếng "bụp", giỏ nhún nhẹ (nhún và nảy). Phép tính bừng sáng. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 02 | Thu Hoạch Cà Rốt Cùng Thỏ | Thỏ mẹ nhổ 3 củ cà rốt, thỏ con nhổ 2 củ. Bé kéo cà rốt gom vào bao tải. Bên dưới có 3 quả trứng ghi kết quả (3, 4, 5). Bé chạm số 5. | Củ cà rốt lắc lư vui mắt. Chạm đúng số 5, số phóng to nhẹ, bạn Thỏ nhảy cẫng ăn mừng. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 03 | Bước Nhảy Tiến Bờ Suối | Nhân vật Chibi đứng ở viên đá số 4. Đề bài: "Bé nhảy thêm 2 bước". Bé bấm mũi tên tiến +1 hai lần. | Nhân vật nhún người lấy đà rồi nhảy cóc sang viên đá số 5 rồi 6 (nhân vật lấy đà, nhảy rồi hạ chân). Viên đá lún nhẹ dưới chân. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 04 | Điền Số Cầu Gỗ Hoa Rơi | Cây cầu gỗ bị khuyết một thanh ghi số: 4 + ? = 6. Ba chú chim mang theo các con số 1, 2, 3 bay phía trên. Bé kéo số 2 thả vào chỗ trống. | Kéo số 2 vào ô trống, thanh gỗ hít chặt (tự khớp vào chỗ), hoa bên bờ suối nở rộ, chim hót ríu rít. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 05 | Đàn Vịt Bơi Hồ Vui Vẻ | Có 5 chú vịt vàng đang bơi, 3 chú vịt trắng bơi lại gần. Bé chạm đếm từng chú vịt rồi kéo con số 8 đặt vào ô kết quả. | Vịt bơi quẫy nước tạo gợn sóng lấp lánh. Đếm đến đâu vịt kêu "cạp" và phát âm tiếng Việt đến đó. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 06 | Giỏ Trống Kì Diệu | Đĩa có 4 quả cam, đĩa bên cạnh rỗng (0 quả). Đề bài: 4 + 0 = ?. Bé chọn kết quả bằng cách chạm vào đĩa cam. | Nene mỉm cười giải thích: "Thêm 0 quả nghĩa là vẫn nguyên 4 quả nhé!". Không có lỗi phạt khi bé suy nghĩ lâu. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 07 | Nhảy Cóc 3 Nhịp Bờ Kè | Phép tính chuỗi: 3 + 2 + 1 = ?. Nhân vật đứng ở vạch 3, nhảy tiếp 2 bước tới 5, nhảy thêm 1 bước cán đích số 6. | Mỗi lần hạ chân có tiếng nhạc chuông tăng dần cao độ Đồ - Rê - Mi cực kỳ thích thú. | Phép cộng nhiều bước chỉ giữ nếu đúng bài học trong sách. |
| 08 | Xưởng Bó Que Tính | Trên bàn có 10 que rời. Bé gom thành một bó chục. Khi hoàn tất, hàng chục hiện 1, hàng đơn vị hiện 0 và số tạo được là 10. | Dây nơ thắt lại quanh 10 que phát tiếng "ting" lấp lánh, biến thành 1 bó que mộc có nơ đỏ xinh xắn. | Sửa cách hiện số: một bó là 1 chục, cột chục hiện 1, cột đơn vị hiện 0. Có cách chạm để bó que, không bắt bé khoanh tay. |
| 09 | Lắp Ráp Bảng Số Hai Chữ Số | Đề bài yêu cầu tạo số 34. Bé kéo 3 bó chục vào ngăn bên trái và 4 que rời vào ngăn bên phải. Bảng gỗ số nhảy 34. | Mỗi bó chục đặt vào nghe tiếng gõ gỗ chắc nịch. Khi đủ 34, bảng số rung rinh vui sướng, Nene vỗ tay khen ngợi. | Chốt lại phạm vi số và chục, đơn vị theo bài nguồn trước khi làm. |
| 10 | Chở Hàng Bó Chục Cùng Gấu | Xe bò chở 2 bó chục (20). Thêm 3 bó chục nữa (30). Đề bài: 20 + 30 = ?. Bé kéo các bó chục lên xe và chọn số 50. | Xe bò nặng xuống nhún lò xo êm ái. Xe lăn bánh tí tách về làng khi bé chọn đúng số 50. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 11 | Ghép Nối Phép Tính Đôi | Cột tính dọc: Hàng đơn vị 2 + 4 = 6, hàng chục 3 + 1 = 4. Bé kéo thả lần lượt số 6 và 4 vào cột phép tính. | Số hàng đơn vị rơi đúng chỗ phát ánh sáng vàng, số hàng chục rơi vào phát ánh sáng xanh, kết quả 46 hiện rõ. | Phép cộng không nhớ và cách đặt tính cần đối chiếu sách. |
| 12 | Thử thách cuối vùng: Trưởng Làng Gấu Bác Học | Cây cầu vào làng bị sập 3 nhịp. Bác Gấu mời bé giải 3 câu hỏi cộng tổng hợp (có cả chuỗi cộng 3 số) để nối lại nhịp cầu. | Sau mỗi câu đúng, Bác Gấu và bé đẩy phiến gỗ vào mố cầu. Nhịp cầu hoàn thành, pháo hoa nổ tung, bé nhận Huy hiệu Làng Phép Cộng. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |

<a id="doc-moved-e1874d71-132-dòng-sông-phép-trừ--12-màn"></a>
### 13.2. Dòng Sông Phép Trừ — 12 màn

Dòng sông có bến thuyền, bè gỗ và những bạn vật dưới nước. Bé chia sẻ đồ vật, thả cá và giúp làm thông dòng sông.

| Màn | Tên màn | Bé thấy gì và chơi thế nào? | Phản hồi dự kiến | Điều cần xem lại |
|---:|---|---|---|---|
| 01 | Bớt Quả Tặng Bạn Sóc | Trên đĩa có 5 quả óc chó. Đề bài: "Bé bớt 2 quả cho bạn Sóc". Bé kéo 2 quả từ đĩa thả sang túi của bạn Sóc. | Quả kéo ra có vệt sáng nhẹ, bạn Sóc nhận quả ôm vào lòng mỉm cười. Bảng gỗ hiện phép tính 5 - 2 = 3. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 02 | Thuyền Lá Tách Bến | Có 4 chiếc thuyền lá bên bờ sông. Bé chạm đẩy 1 chiếc thuyền trôi ra xa. Hỏi còn lại mấy thuyền ở bến? Bé bấm chọn số 3. | Chiếc thuyền lá xoay nhẹ xuôi theo dòng nước. Nước gợn sóng lăn tăn, âm thanh róc rách trong trẻo. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 03 | Nhảy Lùi Bậc Đá Về Nhà | Bé đang ở phiến đá số 7. Đề bài: 7 - 3. Bé bấm phím mũi tên lùi để nhân vật nhảy lùi 3 bước về viên đá số 4. | Nhân vật quay người nhảy lùi nhịp nhàng. Mỗi bước hạ chân có tiếng "bõm" văng nhẹ hạt nước long lanh. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 04 | Trừ Đi Tất Cả | Trên cành có 3 chú chim. Cả 3 chú cùng bay đi (3 - 3 = ?). Đề bài hỏi còn lại mấy chú chim? Bé chọn số 0. | 3 chú chim vỗ cánh bay vút lên bầu trời để lại vệt mây nhỏ. Cành cây đung đưa nhẹ, số 0 lấp lánh xuất hiện. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 05 | Thả Cá Về Sông | Trong xô có 8 chú cá nhỏ. Bé thả 3 chú cá bơi về dòng sông xanh. Phép tính hiện 8 - 3 = ?. Bé chọn số 5. | Cá bơi lội tung tăng trong làn nước mát, quẫy đuôi tạo bọt bong bóng nước tròn xoe vỡ tan kêu "tách". | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 06 | Nhảy Lùi Chuỗi Bờ Suối | Phép tính chuỗi: 9 - 2 - 3 = ?. Bé ở vạch 9, nhảy lùi 2 bước về 7, rồi nhảy lùi tiếp 3 bước về đích số 4. | Âm thanh đếm lùi trầm bổng, mỗi bước lùi làm một bông hoa súng trên mặt nước khép cánh êm đềm. | Phép trừ nhiều bước chỉ giữ nếu đúng bài học trong sách. |
| 07 | Chuyến Xe Buýt Kỳ Thú | Đề bài: 4 + 2 - 1 = ?. Trạm 1: Đón 2 bạn lên xe buýt (4 + 2 = 6). Trạm 2: Trả 1 bạn xuống xe (6 - 1 = 5). Bé nhập kết quả 5. | Xe buýt Chibi chạy xình xịch, còi bíp bíp vui nhộn. Các bạn nhỏ lên xe vẫy tay, xuống xe cúi chào cực kỳ đáng yêu! | Giữ ý tưởng xe buýt. Trước hết dùng lại cách thêm và bớt hoặc tính từng bước; chưa duyệt một cách chơi riêng. |
| 08 | Cân Cân Bằng Bí Ẩn | Đĩa trái có quả dưa 7kg. Đĩa phải có túi 5kg và một ô trống ?kg. Bé kéo túi 2kg đặt vào để cân thăng bằng (7 - 5 = 2). | Đòn cân nghiêng dần về vị trí nằm ngang hoàn hảo, chuông gió reo leng keng vui nhộn. | Bản cũ dùng ki-lô-gam. Chưa đưa đơn vị này vào bài chính khi chưa có nguồn; xem cách dùng số lượng hoặc thẻ số. Cân không nghiêng sẵn để lộ đáp án. |
| 09 | Kho Gỗ Bó Chục Cất Đi | Bến sông có 5 bó que chục (50 que). Bác Hải Ly chuyển đi 2 bó chục để xây đập (50 - 20 = ?). Bé kéo 2 bó cất vào kho. | Hải Ly nhận bó gỗ kéo đi nhịp nhàng, 3 bó chục còn lại trên bến sáng lên cùng con số 30 rõ nét. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 10 | Sửa Bè Cứu Hộ | Tấm gỗ trên bè bị hỏng mang phép tính 45 - 23. Bé kéo số 2 vào hàng chục và số 2 vào hàng đơn vị để ra kết quả 22. | Tấm gỗ đóng chặt vào bè, phát âm thanh gõ búa "cộc cộc" chắc chắn, bè gỗ tiếp tục lướt đi êm ả. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 11 | Chọn Dấu Đổi Chiều | Chuỗi phép tính: 7 [+] 2 [-] 3 = 6. Bé kéo thẻ dấu + và thẻ dấu - vào đúng các ô trống tương ứng. | Chọn đúng dấu, các viên ngọc trên cầu vồng sáng bừng từ trái qua phải theo nhịp điệu của phép tính. | Cần kiểm tra phạm vi bài nhiều bước và nhận đủ cách điền dấu đúng. |
| 12 | Thử thách cuối vùng: Cá Heo Bác Học Dòng Sông | Rác cành khô chắn ngang dòng sông. Cá Heo cần bé giải 3 bài toán trừ và bài toán kết hợp cộng trừ để phun vòi rồng dọn sạch. | Cá Heo bật nhảy xoay vòng trên không trung, vòi rồng nước cuốn sạch chướng ngại vật. Bé nhận Huy hiệu Dòng Sông Phép Trừ. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |

<a id="doc-moved-e1874d71-133-thành-phố-hình-khối--10-màn"></a>
### 13.3. Thành Phố Hình Khối — 10 màn

Thành phố đồ chơi có nhà, cửa sổ và tháp làm từ hình, khối. Bé chọn, ghép và đặt đồ vật đúng chỗ.

| Màn | Tên màn | Bé thấy gì và chơi thế nào? | Phản hồi dự kiến | Điều cần xem lại |
|---:|---|---|---|---|
| 01 | Biển Báo Giao Thông | Bé kéo biển báo hình tròn và tam giác gắn vào đúng khe hình trên cột đèn. | Biển báo hít nam châm vào cột (tự khớp vào đúng khe), đèn tín hiệu phát sáng nhấp nháy vui vẻ. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 02 | Cửa Sổ Ngôi Nhà Mơ Ước | Khung cửa khuyết hình vuông và chữ nhật. Bé chọn khung cửa gỗ thích hợp thả vào tường nhà. | Khung cửa vừa khít phát tiếng "cạch" gỗ, cánh cửa mở ra có chú mèo con thò đầu vẫy tay chào bé. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 03 | Băng Chuyền Phân Loại | Băng chuyền chạy các hình phẳng. Bé kéo hình tròn vào rổ tròn, hình vuông vào rổ vuông, chữ nhật vào rổ chữ nhật. | Đồ vật thả vào rổ có độ nảy nhẹ, rổ lắc lư, ngôi sao khen thưởng bay lên. | Đây là phân loại theo nhóm, cần chọn cách kéo vào nhiều rổ phù hợp; không tự coi như trò sắp thứ tự đã có. |
| 04 | Ghép Thuyền Buồm Ra Khơi | Ghép thuyền buồm từ 1 hình thang chữ nhật (thân thuyền) và 2 hình tam giác (cánh buồm lớn và nhỏ). | Từng mảnh ráp khít khao, cánh buồm căng gió và chiếc thuyền lướt nhẹ trên thảm cỏ xanh. | Hình thang trong bản cũ phải có bài nguồn. Không vẽ thêm hình mới chỉ để dựng chiếc thuyền. |
| 05 | Mèo Trốn Tìm: Trên - Dưới | Đề bài: "Đặt quả bóng ở DƯỚI gầm bàn và chú mèo nằm TRÊN mặt bàn". Bé kéo vật vào bóng mờ. | Bóng mờ phát sáng nhẹ dẫn hướng. Thả chú mèo lên bàn, mèo kêu "meo" cuộn tròn ngủ tít mắt. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 06 | Xếp Hàng Khám Phá: Trước - Sau | Nene đứng giữa: "Đặt bạn Gấu ở PHÍA TRƯỚC, bạn Thỏ ở PHÍA SAU Nene". Bé kéo các bạn vào vị trí. | Nhân vật xoay người nhìn nhau thân thiện, nắm tay nhau thành hàng ngay ngắn thẳng tắp. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 07 | Bàn Tay Nhỏ: Trái - Phải | Bé nhìn theo góc nhìn nhân vật: Đặt quả táo vào tay PHẢI, bông hoa vào tay TRÁI của bạn nhỏ. | Nhân vật xòe hai tay đỡ lấy đồ vật, mắt chớp chớp mỉm cười tán thưởng bé làm đúng. | Nói rõ trái và phải theo nhân vật hay theo người nhìn; không đổi bên vì lật ảnh. |
| 08 | Khối Xúc Xắc Kỳ Diệu | Trên bàn có nhiều đồ vật. Bé chạm chọn tất cả các vật có dạng Khối Lập Phương (xúc xắc, hộp rubik). | Vật chọn đúng phóng to và xoay 1 vòng quanh trục bằng các hình vẽ thể hiện nhiều góc để lộ các mặt vuông vức sạch sẽ, viền nâu sô-cô-la rõ ràng. | Nhận diện khối là mục tiêu cần đối chiếu. Hiệu ứng xoay chỉ dùng hình vẽ phù hợp; chưa bắt bé đếm mặt khối. |
| 09 | Hộp Quà Gạch Xây Dựng | Bác Thợ Xây cần các viên gạch xây nhà và bao diêm (dạng Khối Hộp Chữ Nhật). Bé kéo các khối xếp chồng lên nhau. | Viên gạch xếp chồng ngay ngắn không bị đổ, tiếng gõ gạch "lách cách" vui tai đượm màu sắc tuổi thơ. | Không biến bài nhận diện hộp chữ nhật thành thử thách xếp tháp có thể đổ ngẫu nhiên. |
| 10 | Thử thách cuối vùng: Kiến Trúc Sư Cú Vèo | Bác Cú Vèo cần hoàn thành đỉnh tháp thành phố bằng cách vượt qua 3 thử thách ghép khối và định hướng không gian. | Các khối hình bay vào ráp thành tòa lâu đài đồ chơi lộng lẫy, pháo hoa giấy tung bay, trao Huy hiệu Thành Phố Hình Khối. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |

<a id="doc-moved-e1874d71-134-đỉnh-núi-đo-lường--10-màn"></a>
### 13.4. Đỉnh Núi Đo Lường — 10 màn

Đường núi có bậc đá, cây cao và những đồ vật cần đo. Bé so sánh, đặt thước và giúp nối cầu.

| Màn | Tên màn | Bé thấy gì và chơi thế nào? | Phản hồi dự kiến | Điều cần xem lại |
|---:|---|---|---|---|
| 01 | So Bút Chì Màu | Có 2 chiếc bút chì: bút xanh và bút đỏ cùng chung vạch gốc. Đề bài: "Bút chì nào DÀI HƠN?". Bé chạm vào bút xanh. | Bút chì được chạm khẽ nhấc lên, một đường gióng đứt nét màu xanh hiện ra chứng minh độ dài vượt trội rõ ràng. | Hai bút cùng mốc đầu để so đúng độ dài; không dùng độ nghiêng của cân thay chiều dài. |
| 02 | Bạn Nào Cao Hơn? | Chú Hươu Cao Cổ và bạn Ngựa Vằn đứng cạnh nhau trên thảm cỏ phẳng. Đề bài: "Ai CAO HƠN?". Bé chạm chọn chú Hươu. | Chú Hươu cúi đầu chào bé, thanh thước đo chiều cao nhảy số từ chân lên đỉnh đầu phát tiếng piano reo vui. | Hai bạn đứng trên cùng mặt đất; không thêm số đo chiều cao nếu bài không yêu cầu. |
| 03 | Đếm Gang Tay Thợ Mộc | Đo chiều dài mặt bàn bằng gang tay của bé. Bé chạm liên tiếp để in từng dấu gang tay nối đuôi nhau (đủ 4 gang tay). | Mỗi lần chạm, bàn tay in xuống phát tiếng "bộp", hiện số đếm 1, 2, 3, 4 theo nhịp điệu. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 04 | Làm Quen Cây Thước cm | Thước kẻ gỗ có vạch từ 0 đến 10 cm. Nene chỉ vào vạch số 0: "Mọi phép đo đều bắt đầu từ vạch số 0 nhé!". Bé chạm vạch 0. | Vạch số 0 bừng sáng tia nắng lấp lánh, thước kẻ rung nhẹ báo hiệu sẵn sàng đo đạc. | Có thể chỉ vạch 0 trong bài làm quen; sang bài kiểm tra thì không tự chỉ đáp án. |
| 05 | Đo Cục Tẩy Bút Sáp | Bé kéo cục tẩy đặt đầu trái TRÙNG VẠCH SỐ 0 của thước. Đọc xem đầu phải chạm vạch mấy (số 4). Bé chọn: 4 cm. | Khi đầu tẩy chạm vạch 0 có hiệu ứng hít từ tính (tự khớp vào chỗ), vạch số 4 sáng đèn nhấp nháy dẫn lối mắt bé. | Bé phải tự đọc số đo. Không làm sáng vạch 4 trước khi bé trả lời; có cách chạm đặt vật thay kéo. |
| 06 | Bút Dạ Bảng Dài Mấy cm? | Bút dạ đặt sẵn trên thước từ vạch 0 đến 8 cm. Đề bài hỏi độ dài chiếc bút? Bé nhập hoặc chạm chọn 8 cm. | Thước kẻ rung rinh, con số 8 cm nhảy múa bay lên đính vào sổ tay khám phá của bé. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 07 | Đố Ai Dài Hơn? | Dải ruy băng hồng dài 6 cm, dải ruy băng tím dài 9 cm. Đề bài: 6 cm [?] 9 cm. Bé kéo dấu < thả vào giữa. | Dấu < gắn vào giữa, hai dải ruy băng uốn lượn như dải lụa bay múa trong gió núi. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 08 | Ghép Đoạn Dây Leo | Nối dây leo 5 cm với đoạn 3 cm. Phép tính: 5 cm + 3 cm = ? cm. Bé chọn số 8 thả vào ô kết quả. | Hai đoạn dây leo xoắn vào nhau dài thêm thành 8 cm, hoa rừng nở li ti thơm ngát dọc thân dây. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 09 | Thử Tài Ước Lượng | Chiếc lá rừng: "Dài khoảng 5 cm hay 15 cm?". Bé ước lượng chọn 5 cm, sau đó thước kẻ tự ướm vào kiểm tra. | Thước kẻ trượt nhẹ vào dưới chiếc lá kiểm chứng, bé reo vui khi thấy mắt nhìn ước lượng của mình hoàn toàn chuẩn xác. | Phải có mốc tham chiếu để ước lượng. Không lấy kích thước ảnh trên điện thoại làm số xăng-ti-mét ngoài đời. |
| 10 | Thử thách cuối vùng: Đại Bàng Đỉnh Núi | Vách đá lên đỉnh núi bị đứt dây cầu treo. Bác Đại Bàng nhờ bé đo chính xác chiều dài các tấm ván để bắc cầu vượt qua vực sâu. | Từng tấm ván đo chuẩn được Đại Bàng tha xuống lắp vào cầu treo, ánh hoàng hôn đỉnh núi rực rỡ, trao Huy hiệu Đỉnh Núi Đo Lường. | Cảnh cầu hỏng giữ nhẹ nhàng, không gây sợ độ cao hoặc phạt khi đo sai. |

<a id="doc-moved-e1874d71-135-lâu-đài-thời-gian--10-màn"></a>
### 13.5. Lâu Đài Thời Gian — 10 màn

Lâu đài có tháp đồng hồ và tờ lịch. Bé đọc giờ, chỉnh kim và tìm đúng thứ, ngày.

| Màn | Tên màn | Bé thấy gì và chơi thế nào? | Phản hồi dự kiến | Điều cần xem lại |
|---:|---|---|---|---|
| 01 | Mặt Đồng Hồ Cổ | Đồng hồ gỗ tròn có kim ngắn (chỉ giờ) màu đỏ và kim dài (chỉ phút) màu xanh. Bé chạm kim ngắn để phân biệt kim giờ và kim phút. | Kim được chạm sáng lấp lánh, quả lắc đồng hồ bên dưới đung đưa nhịp nhàng "tích... tắc...". | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 02 | Buổi Sáng Của Bé | Tranh bé thức dậy tập thể dục: Kim phút chỉ số 12, kim giờ chỉ số 7. Đề bài: "Bé thức dậy lúc mấy giờ?". Bé chọn 7 giờ. | Chú gà trống trên mái lâu đài gáy "ò ó o", mặt trời mọc rạng rỡ tỏa tia nắng ấm áp khi bé chọn đúng 7 giờ. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 03 | Giờ Tan Trường Vui Vẻ | Tranh tan học: Kim phút chỉ số 12, kim giờ chỉ số 4. Đề bài: "Bé tan học lúc mấy giờ?". Bé chạm chọn 4 giờ. | Tiếng chuông lâu đài reo vang "bính boong", các bạn nhỏ ùa ra sân trường vẫy tay rạng rỡ. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 04 | Xoay Kim Đi Ngủ | "Đã 9 giờ tối rồi, bé hãy xoay kim giờ đến số 9 nhé!". Bé đặt ngón tay lên kim giờ kéo xoay quanh tâm đồng hồ tới số 9. | Kim giờ xoay êm ru quanh trục, chạm số 9 có cảm giác khấc nhẹ (tự khớp vào chỗ), bầu trời chuyển sao đêm lung linh, Nene ngáp ngủ đáng yêu. | Kim phút ở số 12; có thể chạm số 9 thay kéo kim. Xoay và đặt kim cần chính xác. |
| 05 | Cầu Vồng Trong Tuần | 7 dải ruy băng mang tên Thứ Hai đến Chủ Nhật. Bé chạm lần lượt từng ngày để nghe Nene phát âm chuẩn tiếng Việt. | Chạm đến đâu dải ruy băng uốn lượn phát nốt nhạc Đồ-Rê-Mi-Pha-Sol-La-Si tương ứng cực kỳ vui tai. | Tên thứ hiện bằng chữ tiếng Việt riêng và giọng đọc; không in vào hình nền. Gợi ý tự động vẫn theo lựa chọn bật hoặc tắt. |
| 06 | Chú Sâu Xếp Hàng Thứ Ngày | Đốt số 1 là Thứ Hai, đốt số 2 là Thứ Ba. Đốt số 3 để trống ?. Bé kéo thẻ Thứ Tư gắn vào đốt số 3. | Chú sâu ngộ nghĩnh cử động uốn éo bò về phía trước, cười toe toét khi các đốt thứ ngày được xếp đúng trật tự. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 07 | Hôm Qua - Hôm Nay - Ngày Mai | Tờ lịch ghi: "Hôm nay là Thứ Năm". Đề bài: "Vậy ngày mai là Thứ mấy?". Bé chọn Thứ Sáu. | Tờ lịch hôm nay khẽ lật mép sang phải để lộ tờ lịch ngày mai rực rỡ nắng vàng, hoa hồng khoe sắc. | Đối chiếu bài nguồn, mức độ và số câu; duyệt bố cục trước khi làm. |
| 08 | Lật Tờ Lịch Bóc Thần Kỳ | Tờ lịch lốc: Số ở giữa ghi ngày 15, chữ dưới ghi Thứ Bảy. Bé chạm vào từng vị trí để trả lời: "Ngày bao nhiêu?" và "Thứ mấy?". | Bé quẹt tay nhẹ lên góc, tờ lịch cũ bay lượn ra ngoài như chiếc lá vàng rơi, để lộ trang lịch mới tinh thơm mùi mực in. | Lịch ngày hay lịch tháng phải đúng bài nguồn; có cách chạm thay động tác xé hoặc vuốt. |
| 09 | Thời Gian Biểu Của Bé | 3 bức tranh sinh hoạt (Đi học 8h, Ăn trưa 11h, Ngủ 9h tối). Bé kéo nối từng tranh vào chiếc đồng hồ chỉ đúng giờ. | Đường dây nối sáng lên như dây đèn đèn lễ hội, kết nối chặt chẽ giữa toán học và đời sống thực tế của trẻ. | Phân biệt 9 giờ tối với 9 giờ sáng bằng bối cảnh; chưa tự thêm cách đổi sang giờ 24 tiếng. |
| 10 | Thử thách cuối vùng: Pháp Sư Thời Gian | Cỗ máy thời gian trung tâm lâu đài bị kẹt bánh răng. Pháp sư mời bé giải 3 câu đố cuối cùng về giờ và lịch để nhận vương miện. | Bánh răng khổng lồ quay đều tăm tắp, pháo hoa rực rỡ vương quốc, Nene đội Vương Miện Trạng Nguyên Toán Lớp 1 cho bé! | Thử thách này đang hỏi giờ và lịch. Muốn nói ôn toàn bộ lớp 1 phải có thêm câu bao quát các phần đã học, được duyệt trong tổng số màn. |
<!-- /preserved-source: docs/phases/phase-03-grade1-expansion/implementation-plan.md -->

<a id="docs-history-router-AGENTS"></a>
<!-- log-meta: {"taskId": "docs-history-router-AGENTS", "features": ["documentation"], "ids": [], "eventDate": "2026-10-05", "status": "historical", "decisionStatus": "superseded", "owner": "AGENTS.md"} -->

## Bản rules/route trước tái tổ chức: router/AGENTS.md

Nguồn lịch sử, không dùng thay rules hiện hành.

<!-- preserved-source: router/AGENTS.md -->
# Antigravity Agent Router & Workspace Rules — Math for Kids

> **Căn cứ pháp lý & kỹ thuật:** [MASTER_PLAN.md](MASTER_PLAN.md) (§M, §N, §12) và [skills-lock.md](skills-lock.md).
> **Quy tắc hiệu lực:** Bắt buộc áp dụng cho toàn bộ các Agent, Subagent và phiên làm việc Antigravity trong kho mã nguồn Math for Kids.

---

## 1. Bản Đồ Điều Hướng Kỹ Năng Tự Động (Agent Router Dispatch)

Khi nhận nhiệm vụ từ người dùng, Agent phải tự động kích hoạt bộ kỹ năng tương ứng theo đúng ma trận dưới đây:

| Ngữ Cảnh Nhiệm Vụ                       | Kỹ Năng Chính (Primary)                              | Kỹ Năng Bổ Trợ (Secondary)                                                                                                                                                                                      |                    Thư Mục Tác Vụ                     | Quy Chuẩn Bắt Buộc                                                                                                                                                                                                                                                                             |
| --------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tạo Art / Sprite / Texture 2D**       | `.agents/skills/chibi-art-director`                  | `.agents/skills/create-game-assets`                                                                                                                                                                             | `apps/game/public/assets/shared/` + asset riêng phase | Chibi 1:2, viền sô-cô-la `#5C3D2E` 3–4px, bảng màu ấm Pastel, xuất PNG trong suốt, đóng gói Spritesheet. Negative prompts chống AI look.                                                                                                                                                       |
| **Lập trình Gameplay & Cảnh Phaser**    | `.agents/skills/phaser-game-juice`                   | `.agents/skills/game-ui-ux` + chỉ skill kỹ thuật Phaser cần thiết (`animations`, `sprites-and-images`, `loading-assets`, `input-keyboard-mouse-touch`, `tweens`, `particles`, `scenes`, `scale-and-responsive`) |                   `apps/game/src/`                    | Phaser 4.2.1 pinned. Hitbox $\ge 64\text{px} \times 88\text{px}$, Squash & Stretch tween `Back.easeOut`, nam châm snap $< 50\text{px}$, Voice timer tiếng Việt 3s, Zero-Text UI. Kỹ thuật skill giải thích API; animation contract/art/game-feel project vẫn quyết định hành vi và chất lượng. |
| **Xây dựng Admin CMS Web [Phase 2]**    | `shadcn` (upstream, local bundle)                       | —                                                                                                                                                                                                               |                      `apps/web/`                      | Next.js + Tailwind CSS + shadcn/Radix, slate/indigo theo Founder 02/10/2026. Chỉ dùng cho bảng điều khiển quản trị, rà soát OCR đề thi. **NGHIÊM CẤM DÙNG TRONG CANVAS GAME**.                                                                                                                                                                      |
| **Nội dung Sư phạm & Toán Học**         | `MASTER_PLAN.md` (§1.3, §4.2) + ấn bản SGK được chọn | `packages/curriculum-engine`                                                                                                                                                                                    |                      `packages/`                      | Bám đúng topic/lesson của ấn bản Kết nối tri thức áp dụng theo Quyết định 3588; xác minh topic count và mapping từ sách, không hardcode claim 13 nếu chưa đối chiếu; giữ chuẩn 3 Mức độ đã duyệt.                                                                                              |
| **Điều hướng phase/tài liệu nhiều gói** | `.agents/skills/phase-workflow-navigator`            | README phase đích + package hiện tại                                                                                                                                                                            |                   Phase folder đích                   | Chỉ tải tài liệu/skill cần cho phase và gate; giữ handoff/gate nhất quán; không đọc toàn bộ docs theo mặc định.                                                                                                                                                                                |

---

## 2. Ranh Giới Kỹ Thuật Bất Biến (Strict Hard Boundaries)

1. **Khóa cứng Engine:** Duy nhất **Phaser 4.2.1** (`"phaser": "4.2.1"`). Tuyệt đối không dùng cú pháp cũ của Phaser 3.
2. **Game Client là Game Đích Thực:** `apps/game` chạy 100% trên Canvas 2D Phaser 4.2.1.
   - ❌ **CẤM:** Không dùng icon HTML/SVG web, không dùng font icon (Lucide, FontAwesome...), không dùng Unicode thô (`★`, `✖`).
   - ✅ **BẮT BUỘC:** 100% icon, nút bấm, chữ số đều là **Game Sprites được vẽ riêng** theo Style Chibi Storybook viền nâu sô-cô-la `#5C3D2E`.
3. **Phân kỳ Phase 1 vs Phase 2:**
   - **Phase 1 (MVP):** 100% vận hành bằng **10 màn chơi cốt lõi tạo sẵn** của Rừng Số Học (seed data). Trẻ em và cha mẹ cùng mở Sổ Nhật Ký trong game client Canvas; bé và phụ huynh không có quyền sửa nội dung game. Phân hệ `apps/web` cung cấp Backend API & Authentication (Next.js Route Handlers: `/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts` + Better Auth + Neon Postgres). Không có tính năng nạp file (PDF/DOCX/ảnh), không có CMS quản trị lúc chạy.
   - **Phase 2:** Giao diện Admin CMS Web UI (`apps/web`) dành riêng cho Quản trị viên nạp đề thi trường học, duyệt/xuất bản game và xóa file nguồn Cloudflare R2 ngay sau khi duyệt.
4. **Bảo toàn điểm số:** Ẩn hoặc sửa màn chơi ở Phase 2 tuyệt đối không được làm thay đổi điểm số, sao và lịch sử học tập của các bé đã chơi xong.
5. **Quy Tắc Docs / Nhật Ký Tập Trung / ENV Template:** Trước task mới phải đọc/tìm mục liên quan trong `docs/CHANGELOG.md`, đối chiếu spec hiện hành. Tiến độ, thay đổi, kiểm chứng, bàn giao và lần duyệt ghi duy nhất tại đó; gộp task và bỏ mục trùng, không append changelog vào Markdown khác. Khi đổi kiến trúc, tính năng hoặc scripts, cập nhật `README.md` và `SETUP_AND_DEPLOYMENT.md` trong cùng lượt. **Chỉ sửa `.env.example` khi thực sự thêm/sửa/xóa biến ENV hoặc hướng dẫn cấu hình của biến đó** (vai trò, required/optional, placeholder an toàn, cách lấy/gán local/Vercel). Không có thay đổi ENV thì giữ nguyên `.env.example`, kể cả không append câu “không có ENV mới”. CẤM dùng file này làm changelog, log ngày/revision, tiến độ task, kết quả test, trạng thái art/QA/publish/deploy hoặc ghi chú scene/game. Những thông tin đó chỉ ghi một lần tại `docs/CHANGELOG.md`; README phase/package/report chỉ chứa đặc tả/hướng dẫn và liên kết tới nhật ký; `.env.example` chỉ chứa biến mẫu và note trực tiếp về ENV, không secret thật.
6. **Tính Đồng Nhất Nhân Vật Xuyên Suốt (Character Continuity Guarantee):** Nhân vật xuất hiện trong TẤT CẢ các màn chơi (Bản đồ thế giới, 10 màn gameplay mini-game, Màn khen thưởng, Tủ đồ, Sổ nhật ký, Nhiệm vụ bổ trợ) BẮT BUỘC phải là đúng nhân vật Chibi mà bé đã chọn ở Màn 01 (`chosenAvatarId` trong `ChildProfile`). TUYỆT ĐỐI KHÔNG hardcode nhân vật mẫu (như Bé Bo) vào gameplay lúc chạy; toàn bộ hệ thống scene phải nạp động asset sprite theo nhân vật của bé.
7. **Đọc tài liệu có định tuyến:** Bắt đầu bằng `phase-workflow-navigator`, `docs/phases/README.md`, và README/package của phase đích; đọc các heading/screen IDs liên quan trong Master Plan/Full Screen Flow cùng các skill chuyên môn cần thiết. Không cần nạp toàn bộ docs/skills cho từng task. Không phỏng đoán hoặc thay đổi quyết định đã duyệt; tra cứu owner source khi có mâu thuẫn. Tác vụ art/game vẫn phải tuân thủ phong cách Chibi Storybook `#5C3D2E`, mockup đã duyệt và asset generation rules.
8. **Cấm Tự Tiện Chạy Trình Duyệt / Chrome Test (No Autonomous Browser Testing):** AI Agent TUYỆT ĐỐI KHÔNG được tự ý gọi browser subagent hay mở trình duyệt Chrome để test tự động khi chưa được Founder cho phép rõ ràng. Quá trình kiểm thử trải nghiệm game do Founder trực tiếp manual test trên màn hình thực tế và chụp ảnh phản hồi khi có bug hoặc cần tinh chỉnh mỹ thuật.
9. **Shared asset & từng màn Phase 1/3:** Đọc [hợp đồng dùng chung](phases/shared-asset-screen-workflow.md). Inventory toàn phase và canonical family registry trước generation; reuse đúng file/ID cho avatar frame, controls, actors/animation, token/props và nền cùng context. Mockup chỉ style/layout reference; background có thể generate mới. Lặp asset gap → review → code màn/view → chạy server → Founder manual QA → sửa/accept trước màn tiếp theo. Gate coverage toàn phase đặt cuối, không chặn code màn đầu vì asset màn sau chưa sinh. Loading đầu game là `00C`, dùng chung xuyên Phase 1/3.
10. **Quy Tắc Kiểm Tra & Tạo Asset Bắt Buộc Trước Khi Code Từng Màn (Mandatory Asset Check & Generation Before Screen Coding):**
    - **Đọc kỹ đặc tả docs trước khi chạm vào code:** Trước khi code hoặc sửa bất kỳ màn hình nào, BẮT BUỘC phải tra cứu và đọc kỹ các file đặc tả trong `docs/` liên quan đến màn đó:
      - `docs/phases/phase-01-mvp-client/02-asset-generation.md` (§8A, §8B catalog prompts và file tham chiếu bắt buộc phải mở).
      - `docs/phases/phase-01-mvp-client/03-client-ui-animation.md` (Quy chuẩn tương tác, hoạt ảnh, frame contract).
      - `docs/phases/phase-01-mvp-client/screen-inventory.md` và file sidecar `docs/phases/phase-01-mvp-client/mockups/<screen_id>.prompt.md`.
      - Mở xem trực tiếp ảnh mockup gốc trong `docs/ui-mockups/<screen_id>.png` để nắm trọn vẹn bố cục, tỉ lệ và linh hồn mỹ thuật.
    - **Kiểm kê Asset Hiện Có & Tạo Asset Thiếu (Asset Gap Resolution):**
      - **TUYỆT ĐỐI CẤM** nhảy vào code ngay hoặc lấy tạm/chắp vá bừa bãi asset từ màn khác sang khi chưa chuẩn bị asset riêng của màn đó.
      - Phải kiểm kê danh mục asset mà màn yêu cầu (nền background, props, thanh UI, bảng gỗ, actor/animation, particle FX).
      - Nếu asset chưa tồn tại trong `apps/game/public/assets/shared/` hoặc `apps/game/public/assets/phase1/`: BẮT BUỘC phải tạo/generate riêng từng sprite độc lập viền nâu sô-cô-la `#5C3D2E`, tách nền Alpha trong suốt sạch sẽ, đăng ký đầy đủ vào `asset-manifest.json` rồi MỚI ĐƯỢC PHÉP BẮT ĐẦU VIẾT CODE SCENE.
      - Tuyệt đối không crop thô thiển từ mockup làm runtime art (không để dính text in sẵn, dính số 0%, dính chi tiết đè của nhân vật khác hoặc dính nền lem nhem).
11. **Quy Tắc Lập Kế Hoạch Bằng Antigravity Artifact Plan (Mandatory Interactive Artifact Plan):** Bất kỳ khi nào Founder yêu cầu lên kế hoạch để review, AI Agent BẮT BUỘC tạo **Antigravity Interactive Artifact Plan** với `RequestFeedback: true` và `UserFacing: true` để Founder đọc, góp ý theo dòng và phản hồi/duyệt. Nội dung plan review phải viết bằng **tiếng Việt rõ ràng, chi tiết, dễ hiểu cho Founder**: giải thích mục tiêu, quy mô, từng đảo/từng màn, thao tác của bé, trạng thái/animation/feedback, asset cần dùng, gate/thứ tự thực hiện, các lựa chọn còn mở và câu hỏi cần Founder quyết định; không chỉ đưa mã scene, thuật ngữ kỹ thuật hoặc bảng tóm tắt để Founder tự suy ra. Tài liệu kỹ thuật riêng cho AI/code được phép đi kèm, phải liên kết và nhất quán với bản tiếng Việt, không thay thế bản Founder review. Khi môi trường không cung cấp công cụ tạo Artifact Plan native, KHÔNG giả lập frontmatter/thẻ hoặc tuyên bố đã tạo artifact: tạo tài liệu review tiếng Việt có cấu trúc và nói rõ giới hạn công cụ.
12. **Quy Tắc Vị Trí Nút Thoát / Đóng Đồng Nhất (Global Close Button Placement Consistency Rule):** Nút tròn đóng gỗ Chibi (`close_button`) trên TẤT CẢ các màn hình có nó (Màn 00B Đăng nhập, Màn 01 Chọn nhân vật, Màn 02 Bản đồ thế giới & Đường đi, Màn gameplay sau này...) BẮT BUỘC phải đặt cố định ở góc trên bên trái màn hình với tọa độ an toàn chuẩn:
    `safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)))`, `safeY = 110` (kích thước hiển thị `76 × 76px`, hit area $\ge 80 \times 80\text{px}$).
    TUYỆT ĐỐI KHÔNG tự ý dời nút Close vào giữa màn hình hay gắn lệch vào các component khác, bảo đảm tính nhất quán xuyên suốt toàn bộ trải nghiệm của bé.
13. **Quy Tắc Bảo Mật Tuyệt Đối & Cấm Đọc File ENV / Dữ Liệu Nhạy Cảm (Absolute Zero ENV & Secret Reading Rule):**
    - **Cấm Đọc ENV Thật / Secret; ngoại lệ template:** `.env.example` là template cấu hình được version-control, được đọc/sửa có mục tiêu theo Rule5; giữ placeholder an toàn, không in giá trị nhạy cảm hoặc sao chép từ ENV thật. Ngoại lệ này không mở quyền đọc `.env`, `.env.local` hoặc bất kỳ `.env.*` thực tế/secret nào.
    - **Cấm Tuyệt Đối Đọc File `.env*`:** AI Agent TUYỆT ĐỐI KHÔNG ĐƯỢC đọc, mở (`view_file`), tìm kiếm (`grep_search`), in ra log (`run_command` với cat, head, tail, echo...) hay trích xuất nội dung từ bất kỳ file biến môi trường nào (`.env`, `.env.local`, `.env.development`, `.env.production`, `.env.test`, `.env.*`) cũng như bất kỳ file nào chứa dữ liệu nhạy cảm (secret keys, API tokens, mật khẩu, certificates, DB connection strings).
    - **Hỏi & Yêu Cầu Founder Nhập Liệu Khi Cần:** Bất cứ khi nào cần kiểm tra cấu hình, giá trị biến môi trường để chạy hoặc kiểm thử, AI Agent BẮT BUỘC PHẢI hỏi Founder và tạo ô input/prompt rõ ràng để Founder tự tay nhập liệu hoặc cung cấp. TUYỆT ĐỐI KHÔNG tự ý mở đọc các file `.env*` dưới mọi hình thức.
14. **Quy Tắc Cấm Tự Ý Thao Tác Git Khi Chưa Được Duyệt (Zero Autonomous Git Operations Rule):**
    - **Cấm Tuyệt Đối Tự Ý Thao Tác Git:** AI Agent TUYỆT ĐỐI KHÔNG ĐƯỢC tự ý chạy bất kỳ lệnh git nào làm thay đổi trạng thái/lịch sử repository (bao gồm `git commit`, `git push`, `git rebase`, `git reset`, `git cherry-pick`, `git merge`...) khi CHƯA ĐƯỢC FOUNDER CHO PHÉP HOẶC YÊU CẦU RÕ RÀNG.
    - **Chỉ Dừng Ở Mức Chỉnh Sửa File (Working Tree):** AI Agent chỉ chỉnh sửa nội dung file theo yêu cầu. Sau khi sửa và kiểm tra linter/typecheck, Agent phải báo cáo rõ ràng các file đã sửa cho Founder và CHỜ FOUNDER DUYỆT (Approve) mới được phép thực hiện commit hay push theo lệnh của Founder.
15. **Quy Tắc Bảo Toàn Thông Tin Khi Sửa Plan Theo Comment (Strict Plan Integrity & Targeted Comment Updates Rule):**
    - **Chỉ Sửa Đúng Chỗ Được Góp Ý:** Khi Founder để lại inline comment hoặc góp ý vào một nội dung/đoạn cụ thể trên Artifact Plan, AI Agent BẮT BUỘC chỉ được chỉnh sửa, làm rõ và cập nhật đúng các vị trí, hạng mục mà Founder yêu cầu.
    - **Cấm Tuyệt Đối Làm Mất Thông Tin Các Phần Khác:** TUYỆT ĐỐI KHÔNG ĐƯỢC xóa bớt, tóm tắt sơ sài, làm thất lạc hay làm mất bất kỳ bảng biểu, sơ đồ, kịch bản, dữ liệu chi tiết nào ở các phần khác không liên quan đến comment.
    - **Bảo Toàn 100% Lịch Sử & Giá Trị Đã Thống Nhất:** Mọi bản cập nhật plan mới phải giữ trọn vẹn toàn bộ công sức và thông tin chi tiết từ các bản thảo trước đó, bảo đảm tính liên tục và hoàn chỉnh tuyệt đối của kế hoạch.

## Founder bổ sung 04/10 — bối cảnh, mỹ thuật và cast

Khi dựng/sửa mini game hoặc màn đảo, phải áp dụng [quy tắc đúng bối cảnh/thẩm mỹ](phases/shared-asset-screen-workflow.md): asset cũ chỉ dùng nếu hợp vai trò, tỉ lệ/perspective/layer và hướng chuyển động. Nếu reuse làm cảnh vô lý hoặc xấu, generate asset mới phù hợp, ưu tiên đẹp/dễ thương/thu hút bé. NPC/boss có action thì đánh giá nhu cầu frame thật theo cảnh; giữ model canonical, sinh action còn thiếu, không giả đi bộ bằng rung toàn sprite. [Catalog10NPC/5boss](phases/phase-03-grade1-expansion/npc-island-cast.md) là nguồn identity; không thay avatar chosenAvatarId. Manual acceptance, không browser tự test.

## Founder bổ sung 04/10 — ảnh modal phải theo game hiện tại

Mọi sửa art/layout/scene/mechanic/UI/frame/animation/font/default preset phải invalidate cache và chụp lại ảnh đại diện modal trong cùng lượt sửa. Dùng snapshot từ gameplay thật; ảnh xuất sẵn phải được xuất lại và đổi manifest/cache key. Report ghi mẫu bị ảnh hưởng cùng evidence hoặc Founder manual QA pending. [Contract](phases/phase-03-grade1-expansion/admin-game-gallery.md), [shared workflow](phases/shared-asset-screen-workflow.md). Không tự browser test/chụp khi chưa được cấp quyền.

## Quy tắc vùng chứa chữ — Founder 04/10/2026

Mọi text mới hoặc được sửa phải nằm hoàn toàn trong vùng nội dung thực tế của background/image khung chứa, có padding rõ ràng; không lấy toàn bộ bounding box ảnh (gồm viền, dây, lá, alpha) làm vùng chữ. Chữ không được chạm/đè nhân vật, icon, vật trang trí, nút hay chữ khác; phải dự phòng khoảng cách và vùng riêng cho từng thành phần. Đo chiều cao sau word-wrap, tính cả stroke/padding và kiểm tra lại khi resize, portrait/landscape, desktop/mobile, nội dung dài hoặc trạng thái thông báo thay đổi. Ưu tiên mở rộng vùng hợp lệ và reflow để giữ cỡ chữ dễ đọc; không che/cắt nội dung hoặc thu chữ quá nhỏ chỉ để vừa khung. Founder manual QA theo quy tắc browser hiện hành; chưa kiểm thực tế thì ghi pending.

**Quy tắc cỡ chữ dễ đọc — Founder 04/10/2026:** Chữ phải đủ lớn để đọc thoải mái ở kích thước hiển thị thực tế, đặc biệt trên mobile sau Phaser FIT; cỡ px trong canvas không phải bằng chứng dễ đọc. Cùng màn/vai trò phải giữ cỡ chữ nhất quán giữa trạng thái ngắn và dài. Không tự scale nhỏ toàn khối khi nội dung dài: ưu tiên reflow, giảm khoảng trống, mở vùng hợp lệ, diễn đạt gọn vẫn đủ ý hoặc chia trang/cuộn có điều khiển. Kiểm tra đồng thời khả năng đọc, nằm trong khung và khoảng cách với các vật; Founder manual QA pending nếu chưa kiểm thiết bị thật.

## Ảnh thư viện game — tự lưu và batch server (Founder 04/10/2026)

Card trong modal chỉ tải WebP đã lưu từ backend. Thiếu/lỗi thời/index/file lỗi phải báo rõ, không tự tạo Canvas hoặc chụp từng ảnh; chỉ backend full batch (nút tạo lại hoặc resume batch chưa xong) dùng Canvas ẩn để chụp gameplay thật và tự upload. Sau server confirm, reload index và hiển thị kho lưu/số ảnh hiện hành. Không yêu cầu Founder mở trang xuất ảnh hoặc tải/import gói thủ công. Nút **Tạo lại toàn bộ ảnh** tạo backend batch toàn bộ canonical catalog, bỏ cache và lưu generation mới; Canvas worker cấp ứng dụng tiếp tục khi modal đóng, resume phần thiếu khi tab mở lại. Backend status phải kiểm đủ file đã lưu và Web hiện notification hoàn tất ngoài modal; không thông báo success chỉ từ callback client. Thêm/sửa game/art/font/default phải bảo đảm revision/blueprint invalidation, giữ luồng batch và chạy `pnpm check:template-gallery`; actual images chưa kiểm thì ghi Founder QA pending. Hợp đồng đầy đủ: [admin-game-gallery.md](phases/phase-03-grade1-expansion/admin-game-gallery.md#contract-triển-khai-hiện-hành--tự-chụp-tự-lưu-batch-và-thông-báo-server). Không tự browser test hoặc đọc ENV.

**Gallery revision/R2 04/10/2026:** Dev APIs phải lấy live fingerprint thống nhất từ `template-gallery-revision.ts`; không so backend job với fingerprint compile browser để gate resume. Validate runtime/default và Canvas evidence khi upload. Phân biệt lỗi revision với lỗi storage; R2 có ảnh prefix cũ không phải mất ảnh/ENV sai. Giữ ảnh đã lưu, cập nhật counter từ server status, không xóa R2 hoặc đọc ENV để debug.

**Gallery retention — Founder 04/10/2026:** Giữ cơ chế cleanup Admin-authenticated khi mount Admin, sau batch đầy đủ và mỗi giờ Admin đang mở. Không xóa trước khi có generation revision hiện tại đủ chính xác canonical keys; giữ current + backup, bảo vệ active/fallback và generation mới 24h. Chỉ xóa WebP đúng `template-gallery/v1/`, không xóa tài liệu/asset gốc/metadata pointer. Storage partial error phải báo đúng, thông báo counts từ server; không tuyên bố đã xóa R2 thật chỉ dựa trên test mock. Contract gallery là source-of-truth; chạy `pnpm check:template-gallery` khi sửa.


## Gallery — Founder 05/10/2026: sửa riêng một card

Yêu cầu mới cho phép **Thử lại ảnh** chủ động trên card dựng Canvas/chụp đúng mẫu đó và tự lưu URL mới vào thư viện hiện hành; không tạo full batch hoặc đổi ảnh card khác. Mở modal/cuộn/mount/lỗi ảnh vẫn không tự capture. **Tiếp tục ảnh thiếu** resume batch cũ từ server pending, giữ các ảnh đã lưu; **Tạo lại toàn bộ ảnh** vẫn fresh toàn catalog. Yêu cầu này thay giới hạn cũ chỉ full batch được capture. Giữ validation revision/runtime/default, server confirm/counter và retention bảo vệ pointer ảnh sửa. Xem contract gallery hiện hành; không browser tự test hoặc đọc ENV.

## Nguồn Admin trước client — Founder 05/10/2026

Game mới phải tạo blueprint/revision trong Admin trước; client lấy revision đã xuất bản và placement từ API. Chỉ đạo mới thay phương án nhập nháp 12 trạm Cộng: chuyển đúng nội dung đang test thành bản CMS xuất bản, không fallback source client. Mọi sửa game/UI/animation/payload phải kiểm mã màn Admin, form/preview/revision/placement và gallery trong cùng lượt; không ghi đè author edits/hidden/deleted, giữ lịch sử. Xem [AGENTS.md §20](../AGENTS.md#20-admin-là-nguồn-chuẩn-cho-game-mới--founder-05102026).

## Tải đảo mới — Founder 05/10/2026

Áp dụng AGENTS§21: snapshot Admin đã publish hiện ngay → prefetch/SWR nền, TTL/dedupe/timeout, cold-cache chờ/thử lại không đơ. Đồng bộ cờ vùng active cho Admin Tạo/Sửa/OCR khi Founder mở đảo; không đổi unlock của bé. Không dùng catalog source riêng cho đảo mới.

## 22. Node đồng nhất, đường đi đa dạng theo từng đảo — Founder 05/10/2026

Toàn bộ các hòn đảo trong game (Rừng Số Học, Làng Phép Cộng, Sông Phép Trừ...) BẮT BUỘC phải dùng chung cấu trúc component node, bố cục bên trong node và quy cách mỹ thuật; hình dáng đường đi, tọa độ trạm và bước nhảy được phép khác nhau theo từng đảo để tạo sự đa dạng:
- Bảng tên gỗ của trạm chơi (`wooden_sign`) BẮT BUỘC đặt cố định **ngay bên dưới** node tròn tại tọa độ tương đối `(x = 0, y = 80)`. TUYỆT ĐỐI CẤM dời sang bên hông hay đặt lệch trên bất kỳ thiết bị nào (kể cả mobile iPhone hay desktop).
- Kích thước bảng tên chuẩn Chibi: rộng 188px, cao 46px (hoặc `Math.max(46, label.height + 12)`). TUYỆT ĐỐI CẤM phóng to khung bảng to đùng (130px) làm thô giao diện.
- Font chữ chuẩn: `'Baloo 2', 'Fredoka', sans-serif`, cỡ 17px, màu `#FFF8EE`, viền `#5C3D2E` 3px, wordWrap 174, căn giữa `(0.5, 0.5)`. Container: `[glow, disc, numberText, plate, label, badge, lock, hit]`.
- **Đường đi & Bước nhảy riêng theo đảo:** Mỗi map được có hình dáng path, khoảng cách ngang, nhịp cao độ và quỹ đạo/bước nhảy phù hợp địa hình riêng. Không ép mọi đảo dùng bước ngang 260px hay đường đi của Rừng. Runtime hiện dùng `layoutPath(catalog, height, regionId)` và `REGION_PATH_CONFIGS`: Rừng giữ bước ngang 260px; Làng Phép Cộng dùng 290px và nhịp cao độ riêng. Có thể bổ sung layout riêng khi cần, nhưng phải giữ nguyên chuẩn node/bảng tên/font/hit area và các cơ chế scroll, culling, focus, chuyển view an toàn. Xem chi tiết tại [AGENTS.md §22](../AGENTS.md#22-node-đồng-nhất-đường-đi-đa-dạng-theo-từng-đảo--founder-05102026).


## Review Sông và manual Admin — Founder05/10/2026

Founder chốt15 trạm Sông, ba mini game mới+ba extension và concept/cast/popup; miền số tăng dần trong10→đến20 đã chốt. Rule Admin-first đã cóAGENTS§20: bổ sung mẫu/mode nhìn thấy trong thư viện/config Tạo–Sửa/OCR và preview cùng runtime để Founder manual check trước publish; evidence IDs/revisions/parity/gallery/QA. Xem [contract Admin](phases/phase-03-grade1-expansion/content-admin-integration.md#sông-phép-trừ--founder-duyệt-mini-game-và-manual-admin-05102026).

Cha mẹ Google đúng chủ được chọn mở đảo đã hoàn thiện/released/publish ngay trong flow tạo nhân vật dù bé chưa qua màn, quyền riêng từng childId/backend validate; không auto-enable vì login, không reward/completed giả, guest/sai chủ không đổi quyền. Normal progression vẫn giữ, chưa rollout vẫn khóa. Chỉ update docs ở lượt review; không suy approval này thành runtime đã triển khai/QA.
<!-- /preserved-source: router/AGENTS.md -->


<a id="docs-history-docs-skills-lock"></a>
<!-- log-meta: {"taskId": "docs-history-docs-skills-lock", "features": ["documentation"], "ids": [], "eventDate": "2026-10-05", "status": "historical", "decisionStatus": "superseded", "owner": "AGENTS.md"} -->

## Bản rules/route trước tái tổ chức: docs/skills-lock.md

Nguồn lịch sử, không dùng thay rules hiện hành.

<!-- preserved-source: docs/skills-lock.md -->
# Skills Lockfile — Math for Kids

> **Căn cứ đồng bộ:** [MASTER_PLAN.md](MASTER_PLAN.md) (Mục §M, §N, §12) và [FULL_SCREEN_FLOW.md](FULL_SCREEN_FLOW.md) (Mục §3, §4).
> **Nguyên tắc cốt lõi:** Phân định rạch ròi giữa **Game Client 2D Canvas của Bé & Cha Mẹ** (Phase 1 MVP) và **Admin CMS Web App của Quản Trị Viên** (Phase 2). Mọi kỹ năng sử dụng trong dự án đều phải tuân thủ nghiêm ngặt bảng khóa phiên bản và quy tắc điều hướng dưới đây.

---

> Cập nhật Admin 02/10/2026: Founder yêu cầu thay theme và cho phép dùng thư viện/skill GitHub: skill chính thức [shadcn/ui](../.agents/skills/shadcn/SKILL.md) là nguồn component/theme; giữ Next14/React18/Tailwind3, dùng Radix + React Hook Form/Zod. Local admin-cms-ui-ux được viết lại thành project adapter; màu warm đã bị Founder thay, không coi skill local là upstream.

## 1. Bảng Khóa Phiên Bản Kỹ Năng (Skills Lockfile Matrix)

| Skill Name | Nguồn Gốc / Kho GitHub | Đường Dẫn Workspace | Phiên Bản / Commit | Giấy Phép | Phân Kỳ Áp Dụng | Phạm Vi & Mục Đích Sử Dụng | Quy Tắc Quyết Quyền (Precedence) |
|---|---|---|---|:---:|:---:|---|---|
| **`chibi-art-director`** | Nội bộ dự án *(Internal)* | `.agents/skills/chibi-art-director` | v1.0.0 *(Đã chốt 29/09/2026)* | Project MIT | **Phase 1 (MVP) & Xuyên suốt** | Nguồn chân lý tối cao về phong cách mỹ thuật 2D Chibi Storybook tỷ lệ 1:2, bảng màu ấm Pastel, viền sô-cô-la ấm `#5C3D2E`, chặn triệt để giao diện dashboard và "AI look". | **ƯU TIÊN CAO NHẤT (Highest Priority)** cho toàn bộ tác vụ tạo ảnh, sprite, avatar và cảnh vật 2D. |
| **`phaser-game-juice`** | Nội bộ dự án *(Internal)* | `.agents/skills/phaser-game-juice` | v1.0.0 *(Đã chốt 29/09/2026)* | Project MIT | **Phase 1 (MVP) & Xuyên suốt** | Nguồn chân lý về cảm giác chơi (Game Feel): Touch Hitbox $\ge 64\text{px} \times 88\text{px}$, tween Squash & Stretch nảy co dãn đàn hồi, nam châm snap $< 50\text{px}$, rung lắc nhẹ jiggle, hạt sáng sparkle và Voice Timer tiếng Việt 3s. | **ƯU TIÊN CAO NHẤT (Highest Priority)** cho toàn bộ gameplay Canvas 2D Phaser 4.2.1. |
| **`create-game-assets`** | Adapted từ [`gamedev-skills/awesome-gamedev-agent-skills`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | `.agents/skills/create-game-assets` | Upstream SHA `3727d02`; local workflow revision 30/09/2026 | MIT | **Phase 1 & Phase 3, xuyên suốt** | Canonical shared family registry, mockup chỉ style/layout, delivery từng màn asset/review/code/Founder QA; quy trình kỹ thuật bóc tách layer (nền Parallax, vật thể token, props gỗ/đá), chuẩn hóa transparent PNG và đóng gói spritesheet JSON cho Phaser 4.2.1. | **Thứ cấp sau `chibi-art-director`** (Tuân thủ Style Bible nội bộ). |
| **`game-ui-ux`** | Adapted từ [`gamedev-skills/awesome-gamedev-agent-skills`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | `.agents/skills/game-ui-ux` | Commit SHA `3727d02` *(Đã xác minh 29/09/2026)* | MIT | **Phase 1 (MVP) & Xuyên suốt** | Thiết kế UI/UX dạng thế giới sống động (Diegetic UI): nút biển gỗ, phiến đá, chiếc lá; giao diện Zero-Text UI không áp lực chữ cho trẻ 5–7 tuổi. | **Thứ cấp sau `phaser-game-juice`** (Đảm bảo quy chuẩn Touch Hitbox & Game Juice). |
| **Phaser runtime skill set** (`animations`, `sprites-and-images`, `loading-assets`, `input-keyboard-mouse-touch`, `tweens`, `particles`, `scenes`, `scale-and-responsive`) | [`phaserjs/phaser/skills`](https://github.com/phaserjs/phaser/tree/02d8931b626d9764c133cbb3fbf99966c03c757c/skills) | `.agents/skills/<skill-name>` (các thư mục đã cài) | Revision `02d8931b626d9764c133cbb3fbf99966c03c757c` | Theo license/attribution upstream | **Phase 1 & Phase 3**, nạp đúng skill theo task | Tài liệu tham khảo Phaser cho sprite/atlas, animation, pointer/touch, tween, particle, scene lifecycle, asset loading và responsive scale. | **Thứ cấp cho kỹ thuật/API**; tuân theo Phaser 4.2.1 và các quy tắc sản phẩm `phaser-game-juice`, `game-ui-ux` cùng animation contract của phase. |
| **`phase-workflow-navigator`** | Nội bộ dự án *(Internal)* | `.agents/skills/phase-workflow-navigator` | v1.1.0 *(workflow cập nhật 30/09/2026)* | Project MIT | **Mọi phase có work package nhiều bước** | Điều hướng phase/design gate và vòng asset/review/code/Founder QA từng màn; canonical asset reuse và loading 00C; progressive disclosure để tránh bỏ sót nguồn chuẩn nhưng không nạp toàn bộ Markdown và skills vào mọi task. | **Thứ cấp cho workflow**; không thay Master Plan, Full Screen Flow hoặc skill chuyên môn của deliverable. |
| **`shadcn`** | Chính thức [shadcn-ui/ui](https://github.com/shadcn-ui/ui/tree/d75a96ab781f3d659be1ad287347d5887ce9f2fc/skills/shadcn) | `.agents/skills/shadcn` | Snapshot 02/10/2026, entrypoint matches `d75a96ab`; [file hashes](phases/phase-02-admin-platform/shadcn-skill-provenance.json) | MIT | **Phase 2 Admin only** | Official CLI/components/composition/theming/forms; Radix + semantic light/dark tokens | Nguồn chính cho components; project adapter `admin-cms-ui-ux` giữ contracts sản phẩm. |
| **`ui-ux-pro-max-skill`** | [`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Tùy chọn; chưa cài local, không phải gate Phase 2 | Release `v2.1.0` (Commit SHA `9b2a1f4`) *(Đã xác minh)* | MIT | **CHỈ DÙNG TRONG PHASE 2** | Bộ design intelligence UI/UX web Next.js + Tailwind CSS dành riêng cho **Admin CMS** (Bảng điều khiển, nạp tài liệu, rà soát OCR, quản lý kho game). | **NGHIÊM CẤM 100% trong Canvas Game Client** (`apps/game` dành cho bé và cha mẹ). |

---

## 2. Ma Trận Điều Hướng Agent (Router & Workspace Precedence Matrix)

Khi AI Agent thực thi bất kỳ tác vụ nào trong workspace, bắt buộc phải kích hoạt đúng bộ kỹ năng theo ngữ cảnh:

```mermaid
flowchart TD
  REQ["Yêu cầu công việc (Task Prompt)"] --> CHECK{"Phạm vi tác vụ là gì?"}
  
  CHECK -- "Tạo Art / Sprites / Asset 2D" --> ART["Kích hoạt: chibi-art-director (Chính)<br/>+ create-game-assets (Quy trình đóng gói)"]
  CHECK -- "Dựng Cảnh Gameplay / Phaser Canvas" --> GAME["Kích hoạt: phaser-game-juice (Chính)<br/>+ game-ui-ux (Diegetic UI Props)"]
  CHECK -- "Animation / Input / Tween / Asset / Responsive Phaser" --> PHASER["Nạp đúng skill kỹ thuật Phaser<br/>animations · input · tweens · particles · scenes · sprites · loading · scale"]
  CHECK -- "Xây dựng Admin CMS Web [Phase 2]" --> WEB["Kích hoạt: shadcn upstream + project adapter (Chỉ apps/web)"]
  CHECK -- "Phase/gate nhiều tài liệu" --> ROUTE["Kích hoạt: phase-workflow-navigator<br/>phase README + package hiện tại + relevant anchors"]
  
  ART --> OUT1["Asset PNG trong suốt, viền sô-cô-la #5C3D2E, đúng tỷ lệ Chibi 1:2"]
  GAME --> OUT2["Scene Phaser 4.2.1, Hitbox >= 64x88px, Squash & Stretch, 0% icon HTML"]
  PHASER --> OUT4["Sprite/animation/component lifecycle đúng Phaser 4.2.1; dùng skill theo phần đang làm"]
  WEB --> OUT3["Trang quản trị Next.js hiện đại, bảng kiểm duyệt OCR [Phase 2]"]
```

### Các Quy Tắc Điều Hướng Bắt Buộc:
1. **Khi Sinh Ảnh & Asset 2D (`apps/game`):**
   - **Bắt buộc:** Áp dụng 100% Style Bible của `chibi-art-director` (tỷ lệ Chibi 1:2, viền sô-cô-la `#5C3D2E` 3–4px, bảng màu ấm Pastel).
   - **Bắt buộc:** Luôn đính kèm danh sách *Negative Prompts chống AI look* (không 3D, không specular bóng nhựa, không viền đen cứng, không dashboard UI).
   - **Quy trình:** Dùng `create-game-assets` để sinh asset rời trên nền trong suốt (transparent PNG) và đóng gói TexturePacker JSON; không sinh nguyên cả màn hình game tĩnh.

2. **Khi Lập Trình Gameplay & Tương Tác Phaser 4.2.1 (`apps/game`):**
   - **Bắt buộc:** Áp dụng `phaser-game-juice` cho mọi tương tác: Touch Hitbox tối thiểu **$64\text{px} \times 88\text{px}$**, tween Squash & Stretch `Back.easeOut`, nam châm hút tự động $< 50\text{px}$, hạt sáng sparkle khi đúng, rung nhẹ 8px và âm thanh bloop khi chưa đúng.
   - **Bắt buộc:** Tích hợp Voice Timer tiếng Việt tự động phát hướng dẫn Nene sau **3.0 giây** bé dừng tay.
   - **Bắt buộc:** Áp dụng `game-ui-ux` cho toàn bộ HUD: nút bấm là Game Sprites (biển gỗ, cành cây, phiến đá, quả sồi), Zero-Text UI, font chữ display bo tròn nét mập có stroke viền sô-cô-la.

3. **Khi Xây Dựng Phân Hệ Quản Trị Admin CMS (`apps/web` — [Phase 2]):**
   - **Bắt buộc:** Dùng `shadcn` upstream đã cài trong `.agents/skills/shadcn` cho components/theme `apps/web`, kết hợp navigator và TanStack Query. `admin-cms-ui-ux` local là project adapter; theme slate/indigo và nguồn upstream thay bảng màu warm cũ. `ui-ux-pro-max-skill` là tham khảo tùy chọn, chưa cài local, không chặn triển khai. Không dùng các skill web trong Canvas game.
   - **Ngoại lệ:** Riêng khu vực màn hình Review chơi thử trong CMS (Màn 16B) nhúng khung Canvas Phaser 4.2.1 thì vẫn phải tuân thủ `phaser-game-juice`.

---

## 3. Ranh Giới Nghiêm Ngặt & Các Điều Cấm Kỵ (Hard Boundaries)

- ❌ **CẤM HOÀN TOÀN ICON HTML/SVG WEB TRONG GAME CLIENT:** Tuyệt đối không dùng Unicode thô (`★`, `✖`), icon HTML/SVG web, font icon (Lucide, FontAwesome, Material Icons...) trong `apps/game`. Mọi icon (sao, quả sồi, lá, cành cây, trái tim, nút bấm...) đều là **Game Sprites được vẽ riêng**.
- ❌ **CẤM DÙNG UI-UX-PRO-MAX CHO CLIENT GAME:** Kỹ năng `ui-ux-pro-max-skill` chỉ dùng cho Admin CMS trong Phase 2, nghiêm cấm can thiệp vào Canvas Game Client của bé và cha mẹ.
- ❌ **CẤM GỌI API PHASER 3 TRONG PHASER 4:** Phiên bản engine đã chốt chính thức là **Phaser 4.2.1**. Tuyệt đối không copy paste các đoạn code cũ của Phaser 3 bị lỗi thời vào project.
- ❌ **ĐỒNG BỘ CHƯƠNG TRÌNH SGK:** Toàn bộ nội dung học tập phải bám sát đúng bộ SGK **Kết nối tri thức với cuộc sống** được chọn thống nhất toàn quốc từ năm học 2026–2027 theo **Quyết định 3588/QĐ-BGDĐT**. Dùng topic/lesson/page IDs của đúng ấn bản áp dụng; không hardcode số lượng/chủ đề hoặc mapping Topic 9/12 cho đến khi Phase 3.1 đối chiếu sách thật.

---

## 4. Ghi Chú Rà Soát & Thẩm Định Kỹ Thuật (Verified 29/09/2026)

- **`Yuki001/game-dev-skills`:** Đã rà soát. Chọn lọc quy tắc chống AI look và pipeline trích xuất asset rời; loại bỏ toàn bộ phần 3D/Shaders không phù hợp với 2D Canvas.
- **`gamedev-skills/awesome-gamedev-agent-skills`:** Đã thẩm định. 4 kỹ năng chuẩn hóa (`chibi-art-director`, `phaser-game-juice`, `create-game-assets`, `game-ui-ux`) đã được sao chép và cấu hình hoàn chỉnh tại thư mục `.agents/skills/` trong workspace.
- **Engine Framework Version:** Đã chốt chính thức **Phaser 4.2.1** (nguồn chính thức: https://phaser.io/download/archive), khóa cứng trong `package.json` (`"phaser": "4.2.1"`, tuyệt đối không dùng `^` hay `~`).
- **Trạng thái sẵn sàng:** Toàn bộ hệ thống kỹ năng đã khớp 100% với [MASTER_PLAN.md](MASTER_PLAN.md) và [FULL_SCREEN_FLOW.md](FULL_SCREEN_FLOW.md), mốc lịch sử trước implementation; Phase0/1 nay DONE theo Founder 01/10/2026, Phase2 plan review tiếp theo.

## 5. Local workflow revision — 30/09/2026

Founder yêu cầu Phase 1/3 dùng mockups chỉ tham khảo style/layout, asset chuẩn reuse xuyên màn/phase và delivery từng màn. Đã cập nhật trực tiếp `create-game-assets`, `chibi-art-director` và `phase-workflow-navigator`; không cài thêm skill/plugin/dependency. Upstream SHAs vẫn là provenance của bản adapted, không mô tả file local bất biến. Hợp đồng chi tiết: [shared-asset-screen-workflow.md](phases/shared-asset-screen-workflow.md). Inventory/registry toàn phase trước generation; gap asset → review → code/run/Founder manual QA → sửa/accept; coverage tổng ở cuối. Không cấp quyền tự mở Chrome/browser/subagent.

## Founder art context rule — 04/10/2026

For all mini games and level scenes, canonical reuse is permitted only when the asset fits role, perspective, scale, layers, motion logic and the desired cute/beautiful style. Generate missing appropriate art rather than sacrificing scene logic/aesthetics. Actual action animation requires matching generated frames when needed, not an invented walk/dance from whole-sprite shaking. Read [shared workflow](phases/shared-asset-screen-workflow.md) and current [NPC/boss cast](phases/phase-03-grade1-expansion/npc-island-cast.md) before extending scenes. Founder manual QA still owns acceptance.

## Workflow revision — modal mini game có ảnh, 04/10/2026

Áp dụng [admin-game-gallery.md](phases/phase-03-grade1-expansion/admin-game-gallery.md): ảnh từ Phaser scene thật, một generator tuần tự, virtual rows và cache có visual revision/default blueprint. Sửa game/asset/layout/animation/font/mẫu phải làm mất hiệu lực ảnh cũ, chụp lại trong cùng lượt sửa và ghi evidence/manual QA pending. Nếu dùng ảnh xuất sẵn phải xuất lại file/manifest/cache key. Không cấp quyền browser tự test. Admin dùng shadcn; tối ưu ảnh dùng game-performance-profiler, không đưa UI web vào Canvas của bé.

## Performance audit — 05/10/2026

Đã cài upstream `performance` từ [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/performance) bằng skill-installer, commit `afa8da942115f2961fdbfa80807ea0b232ff6c00`, MIT, 2.879 sao từ GitHub API ngày 05/10/2026. Bản workspace: [.agents/skills/web-performance/SKILL.md](../.agents/skills/web-performance/SKILL.md); bản Codex cá nhân cùng snapshot tại `~/.codex/skills/web-performance`. Frontmatter upstream vẫn là `name: performance`; tên thư mục phân biệt với profiler nội bộ. [Provenance/hashes](../.agents/skills/web-performance/provenance.json). Đây là bộ tham khảo cộng đồng, không phải skill chính thức của Google; số sao không chứng minh tối ưu phù hợp Phaser.

Áp dụng `game-performance-profiler` cho Canvas/texture/tween, upstream cho phương pháp đo/loading/runtime. Không đưa DOM/SVG/React/SEO recommendation vào gameplay. Browser, secret và Git theo AGENTS; trace cần Founder cho phép rõ ràng, không dùng Lighthouse CLI để lách browser rule. Kết luận source là giả thuyết về tác động hiệu năng, không phải FPS đo. Budget96MiB hiện là cơ chế soft eviction, không là RAM cap hoặc mức Safari được bảo đảm an toàn. Không nâng engine/dependency hay đổi architecture qua việc cài skill.

## ENV template policy —Founder05/10/2026

[AGENTS§5](../AGENTS.md) và [router§2.5](CHANGELOG.md#docs-history-router-AGENTS) là rule hiện hành: `.env.example` chỉ chứa biến mẫu/note cấu hình trực tiếp, chỉ đổi khi có ENV delta. Không task log/changelog/no-new-ENV; handoff/changelog/test evidence chỉ ở `docs/CHANGELOG.md`; đọc/tìm nhật ký trước task, dedupe và liên kết từ README/package. Ngoại lệ kiểm template không cho phép đọc ENV thật hoặc secret.
<!-- /preserved-source: docs/skills-lock.md -->


<a id="docs-history-phase-workflow-navigator-SKILL"></a>
<!-- log-meta: {"taskId": "docs-history-phase-workflow-navigator-SKILL", "features": ["documentation"], "ids": [], "eventDate": "2026-10-05", "status": "historical", "decisionStatus": "superseded", "owner": "AGENTS.md"} -->

## Bản rules/route trước tái tổ chức: .agents/skills/phase-workflow-navigator/SKILL.md

Nguồn lịch sử, không dùng thay rules hiện hành.

<!-- preserved-source: .agents/skills/phase-workflow-navigator/SKILL.md -->
---
name: phase-workflow-navigator
description: Navigate Math for Kids phase documentation and hand off multi-step work without loading every project Markdown file. Use for Antigravity/Codex tasks spanning phase plans, screen flows, mockups, assets, implementation, or review gates.
---

# Phase Workflow Navigator

Use this skill to find the smallest authoritative set of project documents for the requested phase and work package, keep scope/decisions consistent, and leave a clear handoff for the next agent. It does not replace curriculum, art, game-feel, Phaser, or implementation skills.

This workspace skill is stored in Antigravity's project skill directory, `.agents/skills/`. Antigravity discovers `SKILL.md` bundles from this location; see [official Antigravity Skills documentation](https://antigravity.google/docs/skills). For a multi-document phase task, invoke `/phase-workflow-navigator` or ask the agent to use this skill by name; if the IDE does not surface it after files change, reload the agent context before assuming the project skill is unavailable.

## Start with the route, not the whole docs tree

1. Read/search `docs/CHANGELOG.md` for the relevant latest work package before planning. This is the only project progress/test/handoff log; use owner docs for current specifications.
2. Identify the requested **major phase**, **work package**, and **deliverable** from the user request. The current Grade 1 target is Phases 1–3; Phase 4 is deferred.
2. Read `router/AGENTS.md` and `docs/phases/README.md` for project boundaries and phase routing.
3. Read only the target phase's `README.md` and the linked work-package file(s) for the current gate. For Phase 1/3, also read [shared-asset-screen-workflow.md](phases/shared-asset-screen-workflow.md). Phase 3 design is `01-screen-delta-mockups.md` → `02-client-ui-animation.md` → `03-mockup-generation-prompts.md`; then repeat `04-asset-generation-prompts.md` → `05-asset-review.md` → `06-grade1-scenes.md` for each screen/view. Package numbering does not require generating the whole phase's assets before code.
4. Consult only the relevant Master Plan sections and Full Screen Flow IDs. Use `rg -n` on headings/IDs first; do not load either large file wholesale unless the task explicitly audits the whole document.
5. Read a domain skill only when needed for that work: art generation uses `chibi-art-director` + `create-game-assets`; child UI uses `game-ui-ux`; Phaser mechanics use the relevant Phaser skills. Do not read every skill directory by default.

## Maintain a compact, reliable source of truth

- Master Plan is the project scope/architecture source; Full Screen Flow is the screen ID, state, and navigation source; phase README is the work-package order/gate; each package file owns its detailed instructions and prompts.
- If two sources conflict, record the exact conflict and update the owning source(s) before downstream work. Do not silently invent a third interpretation.
- Preserve already approved decisions, existing unrelated work, and user changes. Modify only the requested phase/deliverable unless a mismatch requires a linked canonical document update.
- Distinguish known decisions from proposals, assumptions, and unresolved blockers. A candidate mechanic, screen, endpoint, curriculum claim, or asset is not approved merely because a prompt mentions it.
- Keep the current handoff once in `docs/CHANGELOG.md`; link to it from the target phase README: current gate, completed artifacts, open decisions/blockers, and next allowed package. Do not create a second summary/status file unless the user asks for one.
- Before advancing a gate, verify links, screen/asset IDs, consumers, responsive states, and the acceptance criteria from the package. Keep generated mockups as references; production assets must be separate files with prompts/provenance.
- Plan whole-phase asset consumers first; mockup inconsistencies never justify duplicate canonical frames, UI, actors/actions, props or backgrounds in the same context. Reuse shared IDs/files across Phase 1/3; extend families only for actual missing needs.
- Track the current screen's asset review, implementation, checks/server URL, Founder manual QA and next screen. No autonomous browser testing without explicit permission. `implemented-awaiting-Founder-QA` is not accepted. Whole-phase coverage is checked at completion, not before the first screen's code.

## Phase 3 invariants

- Phase 3 scope approved 04/10/2026 is 110 curated nodes across six Grade 1 regions: 17 canonical Forest seeds +93 new; proposed allocation `17/19/19/19/18/18`, finalized after catalog QA. Each boss counts one node. The 64-row register is historical, not the current scope.
- Do not make 110 unique UI screens. Build layouts for distinct interactions and data-driven paths for repeated levels.
- Verify topic numbers, lesson/page mapping, and topic count against the exact adopted 2026–2027 *Kết nối tri thức* edition. Older public copies are not a substitute. Do not retain the Master Plan's 13-topic claim or the current Topic 9/12 assignments as proven until verified against that edition.
- Source audit 3.A confirms 17 Admin presets, 13 compiler mechanics, 14 gameplay layouts `03–03G`, `03N–03S`. Phase 3 builds 18 profiles in six new families `03H` place value, `03I` measurement, `03J` clock, `03K` calendar, `03L` solids/spatial, `03M` bus with its own layout; target 35 draft profiles/20 layouts. Try all 33 formula cases. Preserve legacy version/seed/IDs; implement all gameplay (3.B), then Admin manual QA (3.C), then node mapping (3.D) and each island (3.E). Per-screen design/asset gates remain mandatory.
- Generate mockups only after the screen inventory and flow are approved. Use reviewed mockups as style/layout references and the prompt book for independent assets. Implement each screen after its own asset review; assets for later screens may remain planned. Complete and manually accept that screen before continuing; audit whole-phase coverage at the end. Reuse Phase 1 `00C` initial loading and shared families.
- Keep the existing role boundary: Admin authors and publishes content; child/parent plays and reviews, with retry limited to incorrect questions.

## Finish and hand off

When a task ends, record progress/checks/handoff only once in `docs/CHANGELOG.md`. Update owner specifications when behavior or scope changes; phase README routes to the log and does not duplicate status history. Report: what was changed; what was verified; unresolved source/approval blockers; and the next permitted phase package. Never say a phase is ready if its gate is still blocked.

## Admin gallery maintenance — Founder 04/10/2026

When adding/updating any game scene/art/font/default or working on the picker, read [the current gallery contract](phases/phase-03-grade1-expansion/admin-game-gallery.md). Cards only consume persisted WebP files. Missing/stale/index/image errors must never start a renderer. Only explicit/resumable backend full batches use hidden runtime capture and automatic persistence; reload the index after server confirmation and show the storage location/count. Keep the full-catalog fresh rebuild endpoint, durable/resumable batch and app-level notification confirmed by server file counts. Do not introduce manual export/import as the required thumbnail workflow. Run `pnpm check:template-gallery`; report actual image/server/manual QA separately from mocked checks. No autonomous browser test or ENV reading.


## Gallery — Founder 05/10/2026: sửa riêng một card

Yêu cầu mới cho phép **Thử lại ảnh** chủ động trên card dựng Canvas/chụp đúng mẫu đó và tự lưu URL mới vào thư viện hiện hành; không tạo full batch hoặc đổi ảnh card khác. Mở modal/cuộn/mount/lỗi ảnh vẫn không tự capture. **Tiếp tục ảnh thiếu** resume batch cũ từ server pending, giữ các ảnh đã lưu; **Tạo lại toàn bộ ảnh** vẫn fresh toàn catalog. Yêu cầu này thay giới hạn cũ chỉ full batch được capture. Giữ validation revision/runtime/default, server confirm/counter và retention bảo vệ pointer ảnh sửa. Xem contract gallery hiện hành; không browser tự test hoặc đọc ENV.

## Nguồn Admin trước client — Founder 05/10/2026

Game mới phải tạo blueprint/revision trong Admin trước; client lấy revision đã xuất bản và placement từ API. Chỉ đạo mới thay phương án nhập nháp 12 trạm Cộng: chuyển đúng nội dung đang test thành bản CMS xuất bản, không fallback source client. Mọi sửa game/UI/animation/payload phải kiểm mã màn Admin, form/preview/revision/placement và gallery trong cùng lượt; không ghi đè author edits/hidden/deleted, giữ lịch sử. Xem [AGENTS.md §20](../AGENTS.md#20-admin-là-nguồn-chuẩn-cho-game-mới--founder-05102026).

## Tải đảo mới — Founder 05/10/2026

Áp dụng AGENTS§21: snapshot Admin đã publish hiện ngay → prefetch/SWR nền, TTL/dedupe/timeout, cold-cache chờ/thử lại không đơ. Đồng bộ cờ vùng active cho Admin Tạo/Sửa/OCR khi Founder mở đảo; không đổi unlock của bé. Không dùng catalog source riêng cho đảo mới.

## ENV template là cấu hình, không phải handoff —Founder05/10/2026

Tuân thủ AGENTS§5: feature/script/architecture handoff vào `docs/CHANGELOG.md` (một mục cho task, bỏ trùng); README/package/root README/SETUP chỉ cập nhật hướng dẫn và đặc tả hiện hành. Chỉ sửa `.env.example` nếu biến hoặc note cấu hình ENV đổi thật; không append ngày/revision/progress/checks/no-new-ENV/art/QA/rollout. Template example được kiểm có mục tiêu; không đọc ENV thật/secret. Khi không có ENV delta, giữ file nguyên vẹn.
<!-- /preserved-source: .agents/skills/phase-workflow-navigator/SKILL.md -->
