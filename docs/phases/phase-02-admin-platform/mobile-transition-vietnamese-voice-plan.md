---
Title: Chuyển màn mượt trên mobile và giọng Việt thống nhất theo câu hỏi thật
Status: approved-implementation-awaiting-device-QA
RequestFeedback: true
UserFacing: true
AuditDate: 2026-10-01
VoicePolicy: Founder-browser-default-natural-latency-open-2026-10-02
---

# Plan xử lý chuyển màn mobile và giọng đọc tiếng Việt

> **Quyết định mới 02/10/2026 có ưu tiên hơn các mục voice cũ bên dưới:** dùng browser/Web Speech mặc định theo thiết bị, ưu tiên phản hồi ngay; chưa giải được natural tiếng Việt + phản hồi tức thì. [AUDIO-001 OPEN](open-issues.md#audio-001). VieNeu/Edge chain và benchmark bên dưới giữ làm lịch sử nghiên cứu, không phải policy hiện hành hoặc SLA. `/settings/voice` đã có UI tạm và sẽ được restyle theo [plan Admin cuối](admin-ui-redesign-plan.md). Không thay trạng thái nghiệm thu chuyển màn; lượt này chỉ cập nhật docs.

**Founder đồng ý policy giọng ngày 01/10/2026:** tầng1 **pnnbao97/VieNeu-TTS v3 Turbo**, tầng2 **rany2/edge-tts**, tầng3 **giọng browser tiếng Việt tự nhiên nếu thiết bị có giọng phù hợp**. Voice động đọc câu hỏi thực tế sau mỗi lần sinh bài; cache audio theo nội dung/provider/giọng và phát qua audio service đã unlock. Không dùng video hoặc lời đọc seed cũ cho câu hỏi mới. Founder đã chốt “chốt plan làm luôn đi” ngày 01/10/2026; triển khai theo policy này.

**Đã được phê duyệt triển khai:** trang “Cấu hình giọng đọc” trong Web Admin cho phép chọn giọng và policy dùng chung; game lấy cấu hình đã publish qua API, không hardcode tên người đọc. Ưu tiên sửa tải/dựng scene cùng gói voice, giữ baseline đã nghiệm thu.

Founder báo **iPhone 12 thường và Huawei Pad bị đơ khi chuyển màn**. Mẫu Huawei, trình duyệt/OS, local hay deploy và cặp màn cụ thể chưa xác định. Phần audit dưới đây ghi baseline trước khi Founder chốt làm: tại thời điểm audit chưa sửa runtime/cài model/gọi TTS; không đọc ENV. Hiện đã triển khai và đo worker local theo báo cáo cuối tài liệu; vẫn chưa đo FPS/network/giọng trên hai máy. Phase 1 DONE và các tối ưu trước vẫn là baseline được giữ.

**Artifact review:** file có `RequestFeedback: true`, `UserFacing: true`, được mở trong Codex để đọc. Phiên này không có API tạo Antigravity Interactive Artifact Plan; Markdown frontmatter không tự tạo thẻ Plan native. Khi tiếp tục trong Antigravity phải đăng ký file này thành native artifact theo AGENTS Rule 11, không gọi bản Markdown là thẻ native.

## 1. Những gì đã xác minh

| Bằng chứng trong source hiện tại | Tác động có thể gây ra |
|---|---|
| `WorldMapScene.preload()` nạp overview, panoramic path, 6 đảo, cả 3 hero idle; `create()` dựng cả overview và path rồi ẩn một view | Lần vào map phải tải/decode/dựng những thứ chưa dùng; cần tách pack và lifecycle theo view |
| `createGrayscaleTexture()` tạo 5 Canvas qua filter khi lần đầu vào map | Công việc đồng bộ trên main thread và thêm backing buffers; đã có guard chống tạo lại nên không kết luận cứ vào map là tạo lại |
| 24 ảnh literal trong map tương đương **47,83 MiB RGBA**; 5 Canvas xám thêm **10,57 MiB** | Chỉ ước tính `width × height × 4`; chưa gồm `loadShared`, ảnh scene trước, text Canvas, snapshot, audio hay overhead; không gọi đây là RAM máy đo được |
| TextureManager dùng chung; source game không có policy `textures.remove()`/eviction | Texture đã mở có thể tích lũy qua nhiều màn; cache mạng không giải phóng ảnh decode |
| Canvas logic 1920–2560 ×1080 dù ở điện thoại | Khoảng 2,07–2,76 triệu pixel/frame; khả năng tăng render/compositing cost. Chưa chứng minh đây là nguyên nhân chính của chuyển màn |
| `sceneHandoff.ts` copy một snapshot khi chuyển, vẽ nó mỗi frame khi chờ CREATE, tạm khóa input | Tránh nền trống nhưng không làm preload/create nhanh hơn; có thể tạo cảm giác đứng hình trong lúc chờ. Không bỏ cơ chế này trước khi có thay thế |
| WebP lossless và vendor split đã triển khai | Giảm bytes và tải lại vendor; giữ dimensions nên không giảm RGBA. Không làm lại gói đã có evidence |
| `voice-manifest.json` rỗng; kho audio có **0 binary** | Bản workspace dùng Web Speech fallback, không có file giọng Google sẵn |
| Baseline trước triển khai: Google chỉ được gọi bởi script generate cũ; game không gọi Google. Script hiện đã đổi sang warm worker common phrases | Thêm ENV vào app không tự sinh file và rebuild. Không khẳng định deployment giống workspace nếu chưa kiểm tra release |
| Script voice chỉ có seed prompts + vài câu, lookup bằng toàn chuỗi | Không bao phủ lời chào/intro/số đếm và **câu hỏi Chơi lại thay số**; kể cả chạy generator vẫn còn fallback |
| `speakPrompt()` tạo `new Audio(path)` mỗi lần, không preload/decode cache; fallback không chọn cụ thể voice Việt | Chờ fetch/decode lại hoặc phụ thuộc danh sách giọng/engine từng máy; khó thống nhất tiếng đọc |
| Mỗi yêu cầu mới pause/cancel yêu cầu trước; scene shutdown cũng stopVoice | Chạm đếm nhanh hoặc chuyển màn có thể cắt lời; cần quản lý priority/cancel theo run/question |

Đo PNG bằng IHDR/stat, chỉ đọc ảnh runtime và JSON không nhạy cảm. Hiện có149PNG, tổng RGBA nếu tất cả cùng decode là704,78MiB, **không phải working set**. Artifact build có sẵn ghi85,95MiB encoded so với133,68MiB originals; không phải bytes tải một màn. Không chạy lại build hay script voice có env loader trong audit này.

Các điểm nguồn: [map](../../../apps/game/src/scenes/WorldMapScene.ts), [handoff](../../../apps/game/src/services/sceneHandoff.ts), [audio](../../../apps/game/src/services/audio.ts), [generator](../../../scripts/generate-voice.mjs), [câu hỏi Chơi lại](../../../packages/shared-types/src/practice.ts), [lesson prompts](../../../apps/game/src/models/lessonSession.ts), [report tối ưu trước](performance-implementation-report.md).

## 2. Repo đã tìm và lựa chọn đề xuất

| Repo | Điểm phù hợp | Giới hạn / quyết định |
|---|---|---|
| [pnnbao97/VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) | Tiếng Việt, preset voices, CPU ONNX/GPU, streaming; code Apache-2.0 | **Ưu tiên v3 Turbo open source**. v4 là dịch vụ proprietary theo README. Phải nghe mẫu và benchmark phiên bản pin trước khi chốt |
| [rany2/edge-tts](https://github.com/rany2/edge-tts) | Không cần API key, dùng Microsoft online TTS; [wrapper Việt](https://github.com/trucuit/edge-tts-vietnamese) ghi HoaiMy/NamMinh | **Founder chọn tầng2 dự phòng.** Có mạng và phụ thuộc endpoint bên ngoài; không có cam kết ổn định miễn phí dài hạn. Library chủ yếu LGPLv3 theo [LICENSE](https://github.com/rany2/edge-tts/blob/master/LICENSE) |
| [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl) | Local TTS; [voice vi_VN/vais1000](https://huggingface.co/rhasspy/piper-voices/blob/main/vi/vi_VN/vais1000/medium/MODEL_CARD) có1speaker,22.050Hz, medium | Engine GPL-3.0, dataset voice ghi CC-BY-4.0. Chỉ giữ lịch sử khảo sát; **không thêm tầng4**, không nằm trong chain Founder đã chọn |

[Model card v3 Turbo](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo#usage-rights--licensing-faq) công bố weights/preset assets Apache-2.0 và cho phép audio thương mại. Giữ notices theo bản pin và dependencies; dùng preset đã công bố để thử giọng Nene.

[Benchmark tác giả](https://github.com/pnnbao97/VieNeu-TTS/blob/main/docs/streaming.md) công bố first audio khoảng105–115ms trên RTX3060, CPU desktop fp32 khoảng260–400ms; **đó là số đo upstream**, chưa phải latency trên mạng/máy của project. Không hứa chạm là đọc trong115ms. Pin repo commit, SDK, weights revision, voice ID và normalizer sau thử; danh sách preset khác giữa README và model-card revisions, không dùng tên/default trôi nổi.

“Free” ở đây là không trả phí license/model và không cần Google TTS key. Máy tính chạy model, điện/băng thông/storage và host luôn bật vẫn có chi phí. Có thể dùng máy sẵn có để thử/local; không có bằng chứng một free cloud host luôn chạy đủ nhanh cho production. **Nếu không có host TTS luôn sẵn sàng, chưa thể cam kết voice động offline hoặc độ trễ thấp cho câu chưa cache.**

### Policy ba tầng đã chốt

| Thứ tự | Xử lý câu hỏi mới | Điều kiện chuyển tầng |
|---|---|---|
| 1 — VieNeu v3 Turbo | Dùng exact-content cache của giọng đã chọn; chưa có thì tổng hợp câu mới ở worker | Model/provider unavailable, lỗi/queue quá tải hoặc quá thời hạn chuẩn bị đã cấu hình |
| 2 — edge-tts | Dùng exact-content cache của giọng Edge đã chọn; chưa có thì synthesize cùng câu qua adapter server | Offline, endpoint lỗi/rate-limit, audio không hợp lệ hoặc hết deadline còn lại |
| 3 — Web Speech | Chọn voice vi/vi-VN có trên máy và được policy chất lượng chấp nhận, đọc đúng câu hiện tại | Không có giọng phù hợp hoặc không phát được thì visual help; không ép dùng giọng robot/ngoại ngữ |

**Không có file sẵn không đồng nghĩa VieNeu không đọc được:** cache miss vẫn thử tạo lời mới ở tầng1. Chuẩn bị sớm khi có blueprint; nếu không kịp cần đọc thì đi tầng2 theo deadline, tránh chờ model quá lâu. Backend orchestration quản lý dedup/deadline/circuit breaker cho hai provider server; browser tầng3 do game xử lý. Offline bỏ qua network synthesis, có thể dùng exact-content audio của tầng1/2 đã cache rồi mới browser phù hợp.

Một deadline tổng cho yêu cầu, chia ngân sách mỗi tầng trong Admin; không cộng ba timeout dài. Khi provider đã lỗi nhiều lần, circuit breaker bỏ qua tạm rồi health-check phục hồi. Không retry vòng lặp hoặc chạy hai provider vô hạn. Ghi provider/voice thực tế trong metadata để biết tầng nào phục vụ, giữ cache key tách từng provider. Fallback xong có thể prepare bản VieNeu nền cho lần sau nếu còn nhu cầu, không thay audio giữa câu đang phát. Response tới muộn chỉ lưu cache hợp lệ, không phát lặp khi fallback đã bắt đầu hoặc run/question đã đổi.

Lỗi autoplay/`NotAllowedError`, mute, pause, câu đã hết hiệu lực **không phải lỗi engine**: chuyển VieNeu→Edge→browser không sửa được quyền phát; xử lý unlock/stop đúng lifecycle thay vì gọi thêm provider.

Giọng tầng2/3 có thể khác người đọc tầng1. Thống nhất nghĩa là một cấu hình và một policy chung toàn project; không cam kết cả ba engine có cùng âm sắc. Founder nghe thử giọng dự phòng với cùng bộ câu trước nghiệm thu.

## 3. Gói A — Sửa đơ khi chuyển màn

Thứ tự A0→A1→A2; chỉ mở A3 nếu số đo còn chỉ ra render bottleneck.

### A0. Đo đúng đoạn bị đơ

Mở rộng probe local opt-in hiện có: ghi mốc tap/start, queue, preload complete, create begin/end, **first rendered frame**, input enabled và audio request/start. Phân tách intentional hop/feedback/fade durations khỏi fetch, decode, create và snapshot-copy. CREATE chưa phải đã hiển thị frame đầu.

Thu long-task nếu browser hỗ trợ, texture count/dimensions/RGBA estimate, nested objects/tweens/timers; dữ liệu đủ đo nhưng không log profile, nickname, answers, tokens hoặc ENV. Dùng production preview để thấy derivatives/SW, không suy luận từ Vite dev. Giữ probe mặc định OFF.

### A1. Chỉ tải/dựng view đang dùng

- Tách map shell/HUD/chosen hero, overview pack và forest-path pack. Đi thẳng về path không dựng/tải đảo overview; mở overview mới lấy đúng pack. View ẩn dừng decorative tweens. Sáu đảo vẫn đủ khi xem overview.
- Preload có giới hạn cho **đích gần nhất**: level được chạm, map khi sắp quay về, current hero; concurrency khởi điểm2, không tải toàn kho lúc boot. Prefetch chạy sau frame ổn định và nhường loader/drag/transition.
- Sinh grayscale derivatives trong build từ canonical production art, giữ màu/alpha/layout để Founder so sánh; không tạo5full-size Canvas lúc vào map. Derivative này xử lý ảnh có sẵn, không generate/crop mockup.
- Giữ snapshot handoff đến first-frame-ready; đo copy/postrender trước khi tối ưu. Trong lúc tải thật, cho trạng thái loading Canvas có chuyển động nhẹ khi main thread rảnh và đường retry/return phù hợp, tránh kéo dài khóa input do lifecycle lỗi. Chống double tap/stale transition; giữ run/selected hero/current view.

### A2. Texture và dựng UI có giới hạn

Tạo reference graph/pin cho shared UI/chosen hero/active+paused scenes và destination đang tải. Chỉ loại texture riêng scene khi hết consumer, không xóa texture scene pause/modal cần. LRU budget thử theo số đo; giữ blobs network/SW để tải lại, tránh load-evict liên tục khi map↔game.

Pilot derivatives nhỏ hơn cho sprite hiển thị bé: đo max display ở tất cả consumers, migrate frame/origin/anchors/closet fits theo revision. Preserve source originals; không resize sheet riêng lẻ hoặc cắt mockup. Ưu tiên ảnh map/UI nếu số đo chứng minh, rồi mới mở rộng. Giữ text/UI khi chỉ đổi giá trị; không pooling toàn project khi chưa thấy allocation gây đơ.

### A3. Render tier có điều kiện

Nếu sau A1/A2 vẫn có render stall, thử tier thấp hơn cho backing Canvas mobile và giảm decorative effects. Giữ hệ tọa độ gameplay/layout1080, mapping pointer, chữ và close button/hitboxes. **Không đổi thẳng logical height xuống720** vì scene có nhiều tọa độ cố định. Phaser4.2.1 local Canvas/Scale source phải được đối chiếu để chọn cách hỗ trợ được; chưa coi `resolution: 0.67` là config có sẵn. Nếu không thể tách an toàn, giữ1080 và tối ưu ảnh/composition. Founder xem độ nét trước khi bật mặc định. Không đổi sang WebGL/nâng Phaser.

## 4. Gói B — Giọng Việt theo đúng câu mới, chung toàn project

### B0. Thử giọng và tốc độ trước khi tích hợp

Chạy VieNeu ngoài client trên máy thử, pin phiên bản và model revision. Lấy2–3preset giọng Việt phù hợp trẻ nhỏ cho Founder nghe cùng20câu: chào, số0–10, cộng/trừ, so sánh, dấu?, hình, câu Chơi lại có số khác, và boss nhiều bước. Đo cold model load, warm first audio, full generation,1/2/4concurrent requests và lỗi. Chọn **một preset Nene** dùng cả gameplay và Admin preview, không để default khác máy.

### B1. Một hợp đồng voice, nội dung lấy từ runtime

Đề xuất `VoiceRequest { textVi, locale, voiceId, runId, questionId, priority }` và service `prepare()`/`play()`/`cancelScope()` dùng chung. Generator vẫn tạo câu/đáp án deterministic như hiện tại; TTS chỉ đọc **prompt đã tạo**, không nhờ AI viết lại câu hoặc giải toán.

Luồng Chơi lại: tạo PracticeDescriptor mới → dựng blueprint/questions → lấy `questionPromptVi`/`LessonQuestion.prompt` thực tế → chuẩn hóa cách đọc số/dấu toán → prepare voice nền → render/play theo lời hiện tại. Nếu seed thay đổi nhưng lời hỏi giống hệt, có thể reuse audio theo text; nếu số/nội dung khác thì key phải khác. Run/question token kiểm tra response trễ, không phát audio của lượt cũ. Boss chuẩn bị đúng từng bước, không đọc phần đáp án phía sau dấu bằng. Số đếm khi chạm phải đọc đúng current count.

Cache key hash của **normalized text + locale + provider + engine/model revision + voice ID + supported speech settings + normalizer version**; không key bằng levelId. `runId/questionId` dùng để chống stale, không ép cùng audio phải nhân bản theo run. Lời chào/feedback cố định có thể tạo trước; không thay câu hỏi mới bằng clip seed cũ. Nickname/tên tự nhập không cho vào shared public cache; cân nhắc lời chào chung hoặc private transient scope. Cache lookup theo active policy, không dùng giọng/config cũ chỉ vì text giống.

Đặt request qua backend cùng origin (`/api/voice` là endpoint đề xuất), backend điều phối VieNeu worker và edge-tts adapter theo policy ba tầng; client không nhận secret/key/worker credentials. Cache hit trả audio đã mã hóa/URL cùng manifest metadata; cache miss dedup nội dung và queue bounded trên worker. Prewarm model ngoài request path, timeout/retry có giới hạn, ưu tiên câu hiện tại hơn prefetch câu sau. Guest access vẫn được phép cho prompts hợp lệ, có giới hạn nội dung/rate để tránh endpoint tổng hợp tùy ý. Published Admin prompts có thể synthesize khi publish, nhưng practice vẫn dựa câu runtime.

Worker Python/ONNX lâu dài đặt riêng trên máy/host có đủ RAM, Next route chỉ proxy/cache control; không nhét model vào Vite bundle hoặc khởi động model cho mỗi Next request. Dùng storage audio tách khỏi bucket nguồn OCR có purge. R2/CDN là lựa chọn sau review, không tự lấy cấu hình hiện tại hoặc tạo dịch vụ.

### B2. Phát ổn trên iPhone/Huawei

Mở khóa/resume AudioContext đồng bộ trong lần chạm Bắt đầu hoặc nút loa hiện có; xử lý suspend/interrupted/tab hide/show, resume theo gesture nếu cần. Một audio backend chung cho voice, cache decoded audio của **màn hiện tại + ít câu tiếp theo**, không decode toàn kho. Nếu WebAudio không hỗ trợ, thử media element tái sử dụng đã unlock; `NotAllowedError` hiển thị trạng thái cần chạm loa, không vô hạn fallback.

Tách priority lời hỏi, feedback, số đếm, chào. Loại yêu cầu đã lỗi thời, cancel đúng khi pause/shutdown/mute/đổi bé; rapid counting chỉ giữ số mới nhất phù hợp. Không gọi speechSynthesis.cancel liên tục làm cắt câu quan trọng ngoài scope. Bảo toàn slider music/effects/voice và Reduced Motion.

Audio cache miss không khóa gameplay/chuyển màn. Prepare ngay lúc có blueprint và trước3s nếu autoHints ON. Voice tới muộn chỉ được đọc nếu câu vẫn hiện hành; đã trả lời/chuyển màn thì bỏ. Fixed audio dùng MP3 đã encode; upstream VieNeu streaming server chỉ hỗ trợ PCM/WAV, **không giả định trả MP3**. Thử streaming sau buffered playback; nếu cần thì PCM→AudioWorklet/ring buffer hoặc encode phía worker, xác minh Safari/Huawei, không gán rawPCM/SSE URL vào `new Audio()`.

[WebKit autoplay guidance](https://webkit.org/blog/7734/auto-play-policy-changes-for-macos/) giải thích audio cần user gesture và permission gắn với element; [Web Audio guidance](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices) hướng dẫn unlock qua interaction. Đây là cơ sở thiết kế; lỗi cụ thể trên máy Founder vẫn phải đo.

### B3. Offline và giọng fallback

Giữ ưu tiên cùng giọng đã cache theo policy ba tầng. Câu mới chưa có audio khi offline không thể gọi VieNeu hoặc Edge: tầng3 chỉ dùng Web Speech **tiếng Việt phù hợp, natural đã được nghe/chấp nhận nếu có**; không có thì visual help đúng câu. Fallback có thể khác giọng. Không đọc clip câu cũ, không thay seed/đáp án để khớp audio.

Nếu cần cùng giọng cả khi offline: khảo sát enumerating các prompt variants hữu hạn của generator hiện tại, generate/cache theo **toàn câu đầy đủ** với budget cụ thể. Pack variants là coverage audio cho câu runtime, không video/fixed seed; không nối số từ nhiều clip làm giảm naturalness trừ khi Founder nghe chấp nhận. Phase3/OCR arbitrary content không mặc định hữu hạn. Không chạy model trên iPhone12/Huawei mặc định vì tải model/compute có thể khiến game giật hơn.

Đích kiến trúc đã chốt là VieNeu→Edge→browser phù hợp, Google TTS không thêm vào chain. Chuyển release sang chain mới sau thử giọng/độ phủ/device QA; giữ build cũ để rollback. Runtime Google TTS ENV không liên quan Google OAuth, không xóa biến OAuth của đăng nhập.

### B4. Trang Web Admin “Cấu hình giọng đọc” — đề xuất

**Có thể và nên cấu hình từ Admin.** Hiện Admin Shell chưa có trang voice; đây là deliverable mới đang trình review, không phải tính năng đã tồn tại. Dự kiến route `/settings/voice` trong route group `(admin)` hiện dùng `/dashboard`, `/games`, `/users` ở URL thực. Không tự suy ra prefix `/admin` chỉ từ tên group. Dùng Admin UI/Query/session-MFA guard đang có, không đưa web form vào Canvas game.

Phân biệt **provider/engine** (VieNeu, Edge, browser), **model revision** (v3Turbo pin) và **voice ID/preset** (người/âm sắc đọc). Tên tác giả repo không phải người sẽ đọc mọi câu. VieNeu lấy preset catalog từ worker bản pin; Edge lấy danh sách qua adapter tương đương `--list-voices`, lọc vi-VN. Hiển thị tên public, provider, voice ID, vùng/gender nếu catalog có, preview cùng câu mẫu và provenance/license link. Không suy đoán danh tính pháp lý hay gender/vùng khi không có metadata.

| Nhóm cấu hình | Điều Admin có thể chọn | Điều giữ trong code/hạ tầng |
|---|---|---|
| Giọng chính | Preset VieNeu đang khả dụng, nghe thử, bật/tắt provider | Adapter VieNeu, model/runtime dependencies pin và allowlist supported providers |
| Giọng tầng2 | Preset Edge vi-VN, ví dụ HoaiMy/NamMinh khi catalog xác nhận, nghe thử | Adapter Edge phía server, không gọi endpoint provider trực tiếp trong game |
| Tầng3 browser | Cho phép fallback, preferred approved voice names/URIs theo platform, rate/pitch giới hạn, chỉ dùng voice đã chấp nhận | `getVoices()`/`voiceschanged`, lựa chọn giọng thực sự tồn tại trên thiết bị, unlock và lifecycle |
| Tốc độ/âm sắc | Controls riêng theo capability của từng provider, preview kết quả | Không gửi slider unsupported: VieNeu `speed/instructions` streaming được upstream ghi ignored; rate/pitch browser/Edge không mặc định tương đương VieNeu |
| Reliability | Deadline tổng/ngân sách tầng có bounds, trạng thái provider, policy offline | Circuit breaker, validation, cache format/normalizer, chống stale, giới hạn request |

Trang có **Nghe thử / Lưu nháp / Áp dụng / Khôi phục cấu hình trước**, trạng thái đang chạy và fallback thực tế. Thử nháp không đổi giọng tất cả game. Publish ghi một cấu hình versioned trong Postgres, validate voice IDs/capabilities, optimistic concurrency chống hai Admin ghi đè và audit thay đổi không chứa secret. Chỉ Admin có quyền ghi; parent/bé chỉ giữ volume/mute hiện có.

API đề xuất: Admin read/write/preview/catalog ở `/api/admin/voice-settings` và routes con, player read-only `/api/voice/config` trả **public subset** (revision/policy/voice references), synthesis ở `/api/voice`. Backend lấy lựa chọn từ published config, không tin client gửi arbitrary provider/worker URL. Credentials/worker endpoints giữ server-only deployment config, UI không hiển thị key/ENV và không cho nhập repo/URL tùy ý để tải/chạy code.

Luồng áp dụng: Admin publish revision → game revalidate config ở boot/foreground/ranh giới câu hoặc màn với TTL/ETag → request mới dùng revision đó. Không fetch config mỗi frame/tap, không khóa launch vì config network lỗi. Trong một câu đã prepare/phát, pin revision để không đổi giọng giữa câu; chuyển revision ở câu/màn sau. Worker/backend hỗ trợ active revision và revision cũ trong khoảng chuyển tiếp. Cache/audio cũ không ghi đè bản giọng mới; rollback có thể reuse đúng cache key cũ. Offline dùng last-known-good config + audio đúng policy đã cache; first-load failure dùng một safe default config cố định trong code.

**Browser naturalness có giới hạn:** [getVoices](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices) chỉ liệt kê giọng máy hiện tại; [SpeechSynthesisVoice](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice) không có thuộc tính chấm điểm naturalness. `localService`, tên chứa “Neural” hoặc rate/pitch không chứng minh giọng tự nhiên. Preview browser ở máy Admin chỉ kiểm máy đó, không bảo đảm iPhone/Huawei có cùng giọng. Chỉ ưu tiên các voice đã nghe thử trên platform mục tiêu và thực sự xuất hiện; không có voice đã chấp nhận thì visual fallback. Giọng browser có thể dùng dịch vụ mạng, nên `vi-VN` không đồng nghĩa offline-ready.

Đổi preset/timeout trong các providers đã tích hợp thì **không cần rebuild game**. Thêm engine mới, cập nhật model chưa hỗ trợ, adapter hoặc format audio mới vẫn cần triển khai code/worker. “Repo nào” trong Admin nghĩa là chọn provider đã được tích hợp/kiểm tra, không cài mọi GitHub repo từ UI.

## 5. Thứ tự giao và tiêu chí review

| Gói | Deliverable sau khi được duyệt | Gate |
|---|---|---|
| A0 + B0 | Trace chuyển màn và mẫu giọng/benchmark | Đủ bằng chứng trên iPhone12/Huawei + Founder chọn giọng |
| A1 | Map pack/view lazy, prefetch bounded, grayscale build derivatives | Path/overview/return/retry/selected hero đúng; không nền trống/đúp thao tác |
| B1–B2 | Unified voice + dynamic prompts/cache + unlock | Chơi lại đổi số đọc đúng, boss đọc đúng bước, cancel/no stale; không block gameplay |
| B4 | Trang Admin voice/catalog/preview/draft/publish/rollback và player config versioned | Đổi giọng không rebuild game, không đổi giữa câu, config lỗi dùng last-known-good, không lộ secret |
| A2 | Texture budget và pilot derivatives/UI retention | Memory plateau, đúng frame/rig/equipment/paused scene |
| B3 + A3 nếu cần | Offline policy/coverage và optional mobile tier | Founder review giọng/độ nét; ghi rõ những câu chưa voice-ready |

**Mục tiêu đề xuất để đo, chưa phải kết quả:** warm transition ready p95≤300ms sau animation chủ ý; frame render/create đoạn chuyển không stall>100ms; tiến tới60FPS theo Master Plan. Voice đã prepare/unlock p95≤150ms từ play→first sound; dynamic cache miss warm-worker end-to-end p95≤1s là mục tiêu thử, thất bại phải điều chỉnh host/preparation, không báo đạt từ benchmark tác giả. Không hứa cold download theo một thời gian cứng khi chưa biết mạng.

Founder manual mỗi máy ít nhất5lượt/cặp cold/warm,20vòng map→game→kết quả→map, map→closet→journal→map. Kiểm replay20seed khác, retry giữ câu sai,3heroes, pause/resume, mute/sliders, rotation/background tab, offline/online, audio response trễ, cache update/SW version và asset lỗi. Texture estimate/timer/object count phải plateau sau warm, không tăng vô hạn. Huawei cần thêm model/browser/OS để tái lập.

Regression sau implementation: `pnpm typecheck`, `pnpm build:game`, `pnpm build:web` khi sửa backend, `pnpm check:phase1`, `pnpm check:performance`, offline suite và tests có ý nghĩa cho voice cache key/changing-seed/stale-cancel/unlock/timeout. Thêm VieNeu fail→Edge, cả hai fail→browser phù hợp/visual, không failover vì mute/autoplay, deadline tổng, stale response sau fallback, Admin auth/publish conflict/rollback/config revision và unsupported provider/voice. Không dùng fixture để tuyên bố device FPS hoặc E2E TTS production. Founder tự browser/manual QA theo Rule8.

## 6. Files dự kiến và điều kiện duyệt

Tối ưu: `main.ts`, `performanceProbe.ts`, `sceneHandoff.ts`, `loadingAssets.ts`, `WorldMapScene.ts`, view-pack/texture ownership service, asset build plugin/SW và manifests liên quan. Voice: `audio.ts`, shared voice contract/catalog/normalizer, `generate-voice.mjs` hoặc worker adapters VieNeu/Edge thay thế, backend orchestration/config routes/worker, lesson/tap/puzzle/boss consumers, Admin preview cùng contract. B4 thêm settings/voice page + sidebar, versioned settings migration/store và Admin Query keys theo identity.

Sau khi approved implementation thay kiến trúc/provider/scripts/ENV: đồng bộ trực tiếp **README.md, SETUP_AND_DEPLOYMENT.md, .env.example**, cùng Master Plan phần TTS/performance và phase handoff. Mọi placeholder ENV mới chỉ ghi tên/cách Founder nhập local/Vercel/worker; không đọc `.env*` hiện có. Draft này chưa thay cấu hình thực thi nên chưa sửa ENV/template/docs mô tả hệ thống đang chạy.

**Đã chốt riêng:** Founder chọn VieNeu v3Turbo→edge-tts→browser natural nếu có; câu mới đọc đúng nội dung mới. **Đang trình review trước implementation:** A0–A2, B0–B2 và trang config B4, dynamic prompt contract, cache/unlock và pilot art derivatives. A3 và pack offline mở rộng B3 phụ thuộc số đo. Không cần quyết định mua host ngay để chạy B0 local; production voice động cần Founder chốt máy/host luôn bật sau benchmark. Không commit/push/deploy hoặc mở browser tự động từ approval plan.

**Trạng thái cuối audit:** plan đã cập nhật lựa chọn voice/fallback Founder đồng ý; trang cấu hình được bổ sung ở mức đề xuất để review. Chưa triển khai runtime hoặc trang Web; chờ lệnh thực hiện.

## Kết quả triển khai

Xem [báo cáo thực hiện và các gate còn mở](mobile-voice-implementation-report.md). A3 render tier/resize chỉ triển khai khi số đo thiết bị chứng minh cần; giữ logical1080 hiện tại. Migration DB thật, host production và nghiệm thu thiết bị do Founder cấu hình/manual test.
