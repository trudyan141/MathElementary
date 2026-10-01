# Mobile transitions và giọng Việt — báo cáo triển khai 01/10/2026

> **Cập nhật Founder 02/10/2026:** default browser/Web Speech tùy thiết bị để ưu tiên phản hồi ngay; natural tiếng Việt + phản hồi tức thì vẫn [AUDIO-001 OPEN](open-issues.md#audio-001). Provider chain/số đo bên dưới là lịch sử thử nghiệm, không phải cấu hình release hiện hành hoặc bằng chứng issue đã đóng. Source default Edge OFF/browser ON; chưa kiểm config DB/deployment. UI audio hiện có tiếp tục được làm đẹp theo plan Admin.
Founder chốt làm theo plan. Code đã triển khai; nghiệm thu thiết bị, migration DB thật và host production còn mở. Không đổi trạng thái nghiệm thu các phase đã có.

## Thay đổi và tác dụng

- Map preload/dựng riêng overview và path, chỉ hero đã chọn. Lazy loader giữ view cũ nếu chưa tải đủ, chạm lại để retry; epoch loại callback sau shutdown. Sau 1.2s chỉ prefetch tối đa hai file encoded của view kế bên, không decode và bỏ qua offline/save-data/2G. Không warm toàn bộ kho art khi vào game.
- Năm ảnh đảo xám được chuẩn bị từ canonical sprites, giữ alpha/kích thước; source/hash/transform ghi trong provenance và registry. Loại bộ lọc canvas đồng bộ và bản texture full-color không dùng lúc overview. Giữ view sau khi dựng lần đầu, pause decorative tweens của view ẩn.
- Handoff giữ ảnh canvas cũ trong khi scene kế tải/dựng, bỏ snapshot trước lần render mới, mở input sau frame ấy; giữ các overlay pause riêng. Chosen hero/view/progression không bị đổi. `?perf=1` thêm 30 transition durations, loaderMs và createMs vào diagnostics local (opt-in, gắn lifecycle sau boot).
- Texture budget 96 MiB là estimate width×height×4, không phải đo RAM thiết bị. Chỉ background chứng minh riêng scene được xét LRU; shared sprites/atlases, active/paused/sleeping consumers và destination loading luôn pin. Nếu pinned vượt budget, không xóa art đang dùng để ép xuống con số.
- Worker Python persistent: VieNeu3.8.3 v3 Turbo ONNX fp32, model/codec snapshots immutable; một model instance, warm trước ready, semaphore/concurrency/cache bounded, request dedup, deadline và circuit breaker. Dự phòng edge-tts7.2.7 dùng catalog vi-VN thật. Host/token chỉ server-side; không dùng Google TTS key.
- Game lấy public policy versioned, chuẩn bị audio từ câu hỏi instance thực; cache text/policy/voice settings phía client và provider/model/text/settings phía worker. Chuẩn hóa ký hiệu toán không đọc đáp án ẩn. Chơi lại giữ cơ chế sinh câu mới; không tạo video hay bản thu seed làm lời câu mới.
- WebAudio unlock từ gesture, dedup decode, cache bounded, bỏ kết quả phát muộn của câu cũ. Memory audio 16 câu/12 MiB, decoded8/12 MiB, IndexedDB local16/12 MiB/7 ngày có timeout khi đọc và fallback khi storage lỗi. Offline chỉ dùng audio đã cache hoặc browser đã duyệt/visual help.
- Admin `/settings/voice`: catalog preset, preview VieNeu/Edge/browser, tốc độ/cao độ Edge/browser, deadline, lưu nháp/publish/rollback và lịch sử. PostgreSQL config revisions bất biến, audit trong transaction, chống overwrite đồng thời; admin được ghi, editor xem/nghe. Revision bị retire còn được dùng 15 phút; DB/config lỗi giữ last-known-good ở game.
- CORS cho voice yêu cầu exact origin đã cấu hình, preflight cho ETag và expose provider/revision headers; public synthesis bounded600 ký tự/8192 bytes, rate90/min/IP mỗi instance và worker giới hạn queue. Regression bảo mật cũng phát hiện wildcard preview hostname trước đó; đã bỏ allow-by-prefix cho API, Founder phải cấu hình preview domain rõ ràng. Không ghi log nội dung câu học sinh/token. Không public-cache audio/API.

## Số đo thực tế local

[Benchmark JSON](voice-local-benchmark.json) đo trực tiếp worker trên máy arm64 hiện tại, chưa đi qua Next/Vercel/điện thoại. Voice Trúc Ly, fp32, policy đo total5000ms/primary2200ms:

| Case | Câu mới | Cache trong worker |
| --- | ---: | ---: |
| 1 | 1299.6ms | 0.1ms |
| 2 | 480.2ms | <0.1ms |
| 3 | 668.9ms | <0.1ms |

Load+warm 14.8s, chạy một lần khi start process. Public model artifacts local khoảng608 MiB, không vào bundle. Live HTTP worker cũng trả200 với WAV VieNeu (~597ms cho mẫu ngắn) và MP3 Edge (~3118ms cho cùng mẫu). Đây chỉ là sample, không phải p95/SLA.

Default runtime total6000ms/primary1800ms để dành khoảng4200ms cho Edge sau timeout primary; Admin điều chỉnh được theo benchmark host. Gợi ý3s chuẩn bị audio trước từ đầu câu, không chặn render/đổi màn. Chưa claim “không độ trễ” hay FPS đã đạt trên iPhone/Huawei.

## Kiểm tra

- Typecheck game/web PASS.
- Game production build PASS, Web production build PASS trong source mirror tách biệt (không sao chép ENV, không đụng `.next` của server đang chạy). Warning bundle Phaser >500kB đã tồn tại, chưa bỏ engine/art để che warning.
- `pnpm check:phase1` PASS: sinh bài/practice256 seeds×10 templates, reward/idempotence, avatar continuity, retry, pause, offline cùng các headless contracts trước đó.
- `pnpm check:performance` PASS: scene handoff/first rendered frame, map fade/reduced-motion, caches/outbox/owner isolation, pagination và PostgreSQL insert/aggregate.
- `pnpm check:voice` PASS: cache đúng text/revision, dedup, normalization, last-good config, explicit Vietnamese browser voice; WebAudio unlock/stale response/stop/decode reuse; PostgreSQL draft/publish/rollback/concurrency/retirement/audit; additive rollout trước migration và exact-origin CORS/timeout response body; texture pressure giữ paused/destination/shared; map pack không tải view ẩn.
- `services/voice-worker/.venv/bin/python services/voice-worker/check_worker.py` PASS: primary failure→Edge, exact-text/voice cache identity, dedup/circuit breaker.
- `pnpm check:exam-security` PASS: guard/auth/exam và CORS sau khi bỏ wildcard preview.
- Worker local đang chạy tại127.0.0.1:8000; policy mặc định phục vụ synthesis khi schema voice chưa migrate, custom revisions không bị đổi sang default khi DB lỗi; catalog25 preset VieNeu, Edge vi-VN available. Next synthesis live cũng trả200/VieNeu qua API (~610ms mẫu ngắn); `/api/voice/config` trả503 khi tables voice chưa migrate để không hạ custom policy. Game5174/Web3000 hiện có giữ nguyên, không tự mở browser/test Chrome.

## Gate còn mở

1. **DB thật:** Founder cấu hình và chạy `pnpm db:migrate` để tạo tables voice, rồi mở `/settings/voice`. Agent chưa đọc/nạp `.env*` hay migrate DB thật, theo rule13 của `router/AGENTS.md`. Schema đã kiểm tra bằng PostgreSQL PGlite cô lập.
2. **Production:** chọn host chạy lâu dài, persistent models và HTTPS; Founder gán `VOICE_WORKER_URL`/`VOICE_WORKER_TOKEN` đồng nhất cho Web/worker, exact `GAME_ORIGIN`, redeploy. Local worker không thể được Vercel gọi bằng localhost. Không commit/push/deploy trong lượt này.
3. **Founder manual QA:** iPhone12/HuaweiPad cold/warm và20 vòng overview↔path↔game, tủ đồ, câu mới, chạm nhanh, mute/pause, offline và đổi màn trong lúc TTS đang đợi. Nghe naturalness của Trúc Ly và các preset; giọng browser phụ thuộc thiết bị, không auto đánh giá natural.
4. **A3 có điều kiện:** chưa hạ resolution/logical dimensions hoặc resize art. Chỉ làm sau số đo frame p95/transition/texture trên hai máy và review độ sắc nét. Object pooling chỉ thêm nếu profiler tìm allocation hotspot. Đây là gate theo plan, không coi giả định thành kết quả.

## File chính và hướng dẫn

Runtime: `apps/game/src/services/{voiceClient,voiceStorage,audio,sceneHandoff,performanceProbe,textureBudget,mapPrefetch}.ts`, map/lesson/count/puzzle scenes và `main.ts`; five derivatives + provenance + Phase1 registry.

Web: routes `api/voice`, `api/voice/config`, `api/admin/voice-settings`, preview; `lib/{voice-settings,voice-worker,voice-request}.ts`, schema/middleware; Admin settings page, query/nav/Tailwind/Lucide. Shared contract `packages/shared-types/src/voice.ts`.

Worker: `services/voice-worker/{server,setup_models,benchmark,check_worker}.py`, requirements pinned; requirements/model snapshots trong venv/models ignored. `scripts/check-voice.cjs`, isolated build harness và common-phrase warm script; các headless fixtures cập nhật đúng audio/lifecycle interface.

Đã đồng bộ README, SETUP_AND_DEPLOYMENT, `.env.example` (chỉ append placeholders, không đọc nội dung), MASTER_PLAN, Phase1 asset package và Phase2 plan/README. [Cách chạy local và deploy](../../../SETUP_AND_DEPLOYMENT.md#vietnamese-voice-worker).
