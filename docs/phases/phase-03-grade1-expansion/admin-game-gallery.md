## Invalidation 03D — dãy liên tiếp/ăn mừng, 05/10/2026

03D nay đổi actor pose và nhảy khi hoàn thành; replay v2 và validator dùng số liên tiếp từng đơn vị. Runtime `phase3-v23-consecutive-sorting` giữ cải tiến multi-stone v22. Mẫu trực tiếp `sorting`, fingerprint/runtime toàn Game invalidate revision chung. Không tự capture khi mount/lỗi ảnh; giữ current/backup/pointer, repair/full batch/resume và retention. `pnpm check:template-gallery` chỉ source/mock/temp; actual capture/upload/WebP/R2 và Founder manual QA pending, chưa có quyền browser.

## Invalidation 03D Sắp xếp số — 05/10/2026

Bỏ nhãn số dưới tổ; sửa pinned answer identity theo blueprint, runtime `phase3-v21-sorting-response`. Mẫu bị đổi hình trực tiếp: `sorting`; fingerprint toàn Game/runtime có thể invalidate toàn catalog. Giữ current/backup/repair pointers và batch/resume/retention. Check source/mock storage không chứng minh ảnh R2 thật. Chưa có quyền browser nên chưa capture/upload WebP; Founder manual QA và ảnh mới pending. Chủ động Thử lại ảnh cho `sorting`, hoặc Tạo lại toàn bộ ảnh theo contract hiện hành.

# Bộ chọn mini game có ảnh — Founder 04/10/2026

## Thử lại riêng một ảnh — Founder 05/10/2026

**Kiểm lại sau phản hồi lần ba 05/10:** File picker tại thời điểm bắt đầu đã quay về `retry()` không ID trong khi test JSX của lượt trước vẫn còn; chưa xác định tác nhân ghi lại. Đã khôi phục handler card/spinner/nút tiếp tục và kiểm lại source sau typecheck. Tiến trình Next cổng3000 chạy đúng `apps/web` của workspace. HTTP kiểm các chunk `/games/new/page.js` và Admin layout đang phục vụ xác nhận handler `retry(t.id)`, loading label, repair stage, active ID qua upload và ưu tiên card trước batch đều có trong bundle hiện hành. Kiểm gallery/JSX và Web typecheck PASS. Đây là kiểm source/bundle qua HTTP, không browser/manual Canvas hoặc R2 thật; Founder QA pending. Không đổi ENV/khởi động lại server/commit/push.

**Sửa theo phản hồi test lần hai 05/10:** Picker vẫn nối nút card vào `retry()` không ID; đây là lỗi wiring bị kiểm tra logic bỏ sót, không phải evidence đã hoạt động đúng. Đã nối `retry(t.id)`, thêm nút tiếp tục phần thiếu, giữ active ID từ metadata/font/capture qua upload đến server confirm/error. Card có spinner/nút “Đang chụp…”, ảnh thiếu/lỗi chuyển skeleton và ảnh đã có hiện loading overlay; footer nói `Mẫu <id>` thay `Batch 0/49` khi sửa riêng. Card click ưu tiên hơn batch tự resume; callback/timer batch cũ bị loại theo epoch, không phục hồi batch trong khi sửa card. Kiểm tự động chạy handler JSX thật trong Node, kiểm spinner/aria-busy, client dispatch, repair stage/upload và preemption; không browser/DOM/Canvas thật. Founder manual QA còn pending.

Founder yêu cầu nút **Thử lại ảnh** trên mỗi card chỉ dựng Canvas của mẫu mặc định đó, chụp WebP mới và cập nhật vào thư viện đang có. Yêu cầu này thay giới hạn cũ “chỉ full batch được capture” đối với thao tác chủ động trên card; mở modal/cuộn/mount/lỗi tải ảnh vẫn không tự capture.

- Mọi card có nút Thử lại ảnh, kể cả ảnh đang có để cập nhật sau sửa game. Worker cấp ứng dụng chỉ nhận một template ID, luôn fresh, upload `repair:true` cùng runtime/source/default evidence và generation gốc. Không gọi endpoint rebuild, không đổi active batch hoặc chụp card khác. Bấm card khi full batch đang chạy sẽ tạm dừng worker batch, giữ UUID/file đã lưu rồi ưu tiên đúng card; không tự tiếp tục batch sau sửa card. Đang sửa một card thì đợi nó xong trước khi sửa card khác. Một tab vẫn chỉ có một renderer.
- Backend tạo generation UUID riêng, lưu và đọc lại WebP để xác nhận trước khi cập nhật pointer riêng cho blueprint ở `template-gallery/v1/<revision>/repairs/<key>.json`. URL mới tránh cache immutable của ảnh cũ. Pointer độc lập nên sửa card khác không làm mất cập nhật; lỗi capture/upload hoặc batch đổi giữ pointer/ảnh cũ. Modal đọc lại index/counter sau server confirm và không tự resume phần còn lại ngay sau sửa một card.
- Batch dở dang giữ nguyên UUID và các ảnh đã lưu. **Tiếp tục ảnh thiếu** đọc status backend rồi chỉ render danh sách pending; ảnh sửa riêng của batch hiện hành được tính đã hoàn thành. **Tạo lại toàn bộ ảnh** vẫn tạo generation mới và chụp toàn canonical catalog, thay thế pointer của batch trước khi lựa chọn ảnh hiện hành.
- Cleanup giữ generation của các pointer đang dùng và bản ảnh sửa trước, cùng current/backup, active/fallback và grace24h. Không xóa metadata/tài liệu/asset gốc; không thông báo thành công nếu server chưa lưu/xác nhận.
- Visual fingerprint vẫn là toàn Game. Sửa source chung có thể invalidate cả bộ ảnh; nút card chỉ cập nhật đúng một mẫu ở revision hiện tại, không tự coi ảnh revision cũ của các mẫu khác là hợp lệ. Không thêm ENV/key/service/migration. Local/Vercel dùng cấu hình R2 sẵn có; dev chưa có R2 vẫn lưu disk.

Kiểm `pnpm check:template-gallery`: pointer/URL riêng, bảo toàn card khác/batch, sửa ảnh nhiều lần, server pending/count, resume chỉ phần thiếu, full rebuild và retention. Kiểm mock/temp storage không chứng minh R2/Canvas thật; Founder manual QA pending. Kiểm thủ công: batch lỗi sau một số ảnh → Thử lại card lỗi → chỉ card đó đổi; bấm Tiếp tục ảnh thiếu → giữ số đã lưu; thử lại card đã có → URL/ảnh mới; đóng/mở modal và kiểm counter kho.

## Mã mẫu và mã màn để đối chiếu plan — 04/10/2026

Thẻ và nút mẫu đang chọn hiện rõ **Mã mẫu: A02 / number-line / …**. Thẻ có màn Rừng hiển thị mã và tên đầy đủ, ví dụ `nf_008 — Bước Nhảy Trên Phiến Đá Sỏi`; mẫu Cộng hiển thị các ID placement hiện hành. Tìm kiếm nhận mã mẫu, mã màn, tên màn, tên đảo cùng mô tả; tham chiếu lấy từ seed Rừng và catalog Cộng trong source, không phải dữ liệu publish của từng DB hoặc mapping đề xuất chưa duyệt. BossRun Cộng không bị gán nhầm cho A06 vì payload dự phòng của node boss.

Phân biệt rõ A02 là mẫu **Nhảy tiến trên tia số**, còn nf_008 là màn Rừng dùng mẫu **number-line — Tìm số còn thiếu**. Card nay tự cao theo nội dung, footer nằm ngay sau mô tả/tham chiếu; hàng virtual được đo chiều cao thực tế và cách nhau20px, không ép card500px/hàng520px. Giữ virtualization và ảnh gameplay đã cache. Chỉ đổi thông tin ngoài thumbnail, không đổi scene/default blueprint/asset nên không cần chụp lại ảnh gameplay. Manual kiểm bố cục/tìm kiếm trong trình duyệt còn pending.

## Yêu cầu và flow

Trang tạo game thay danh sách chữ bằng nút mở modal lớn. Modal có ảnh thật của cấu hình mặc định, tên game và mô tả thao tác bằng tiếng Việt; desktop 3–4 cột, màn nhỏ 1–2 cột; tìm theo tên/thao tác/mã và lọc nhóm kiến thức. Chọn một thẻ đóng modal và nạp mẫu vào form; vẫn chỉnh dữ liệu/chơi thử/lưu theo flow hiện có. Không tự lưu hay xuất bản.

## Contract triển khai hiện hành — tự chụp, tự lưu, batch và thông báo server

**Founder 04/10/2026:** Không yêu cầu mở trang xuất ảnh, tải gói/import thủ công hoặc AI mở browser riêng. Canvas ẩn chỉ chạy khi chủ động Thử lại ảnh trên card hoặc batch tạo lại/tiếp tục phần chưa xong; các card chỉ tải WebP đã lưu, không tự chụp khi thiếu ảnh hoặc lỗi index. Nút **Tạo lại toàn bộ ảnh** phải tạo batch phía backend cho toàn bộ catalog, bỏ qua cache cũ; server xác nhận đủ file rồi Web thông báo hoàn tất. Hợp đồng này thay cơ chế chỉ cache local/tạo ảnh theo viewport trong các mục lịch sử bên dưới.

### Luồng mở modal thông thường — chỉ tải file ảnh

1. Đọc `GET /api/admin/games/template-images` trước khi tạo iframe. Backend trả index ảnh đúng source revision, runtime revision và default blueprint hiện tại. Nếu đã đủ ảnh thì không dựng Canvas/iframe và không handshake Game.
2. Ảnh được phục vụ bằng URL versioned WebP 480×270 qua API có Admin auth, HTTP cache **private/immutable**. Grid vẫn virtual và giữ decoded image tối đa80 ảnh khi cuộn.
3. Nếu thiếu ảnh/ảnh lỗi thời/index lỗi: hiển thị rõ thiếu hoặc lỗi và vẫn cho chọn game, **không tạo iframe/Canvas, không fallback IndexedDB rồi capture từng card**. Cuộn, mount card và lỗi tải một WebP cũng không enqueue job render.
4. Nút **Thử lại ảnh** dựng worker chỉ cho mẫu đó; nút **Tạo lại toàn bộ ảnh** hoặc resume backend batch dựng worker cho danh sách batch. Worker batch tự `POST /api/admin/games/template-images` với template ID, visual/runtime revision, default blueprint serialized, WebP và batchId; backend validate/lưu. Không tạo/publish game hay ghi tiến độ bé.
5. Modal hiển thị **Kho WebP: Cloudflare R2 / Ổ đĩa local / Chưa cấu hình · X/Y ảnh đúng phiên bản**. Mở mục này để xem location/prefix backend trả, không chứa key/secret. Đây là số ảnh đọc được từ kho ở revision hiện tại, không chỉ đếm thumbnail callback/cache trình duyệt.
6. Batch hoàn tất được server xác nhận thì modal đọc lại index để dùng URL WebP đã lưu. Các batch/file thuộc revision cũ vẫn nằm trong kho, nhưng không dùng làm ảnh hiện hành khi source/default đã đổi. Backend lưu theo revision toàn Game hiện tại nên các thay đổi source/asset/shared cũng có thể làm bộ ảnh49mẫu trước đó hết hiệu lực; không âm thầm chụp lại.

### Nút tạo lại toàn bộ ảnh và batch

- Nút gọi `POST /api/admin/games/template-images/rebuild`. Backend tạo job có UUID, catalog fingerprint, thời gian tạo, generation trước đó; lưu metadata bền vững và trả toàn bộ template IDs. Không giới hạn theo search/filter hoặc card đang nhìn.
- Canvas worker nằm ở cấp ứng dụng, dùng iframe ẩn hiện có và **fresh=true** để bỏ qua memory/IndexedDB, chụp lại tất cả mẫu mặc định. Mỗi capture upload kèm `batchId`; backend từ chối batch bị thay thế/source/catalog đổi. Chỉ một worker trong tab; không chạy generator modal đồng thời.
- Mỗi batch dùng generation URL riêng; không ghi đè URL immutable của ảnh cũ. Trong lúc chụp vẫn dùng ảnh phiên bản hiện hành đã có, từng ảnh mới được thay sau khi backend lưu thành công.
- Đóng modal hoặc điều hướng trong Admin vẫn tiếp tục chụp và lưu; đóng cả tab/dừng máy thì Canvas dừng. Metadata và các file đã lưu còn nguyên; khi vào Admin/mở thư viện, backend tính danh sách thiếu để worker tiếp tục. Đây là backend điều phối + Canvas của tab làm worker, **không phải worker headless tự chạy khi không còn tab**. Không hứa batch vẫn render khi trình duyệt đóng.
- `GET /api/admin/games/template-images/rebuild/status` trả `running/completed/superseded/idle`, số file thực tế đã lưu, tổng và phần thiếu. Web poll5giây trong batch, kiểm ngay sau upload cuối; server là nguồn xác nhận hoàn tất, không chỉ đếm callback client.
- Chỉ khi server xác nhận `completed` và số file bằng toàn catalog, `GalleryBatchNotification` trong khung Admin hiện **“Server xác nhận: đã tạo lại ảnh cho X/X game.”** Modal đóng vẫn thấy thông báo. Lỗi capture/lưu/status hoặc source đổi phải báo lỗi/thiếu, không báo thành công. Completion đã xác nhận được nhớ trong sessionStorage bằng job ID để hạn chế thông báo lặp.

### Lưu trữ và phiên bản

- Production: reuse private Cloudflare R2 hiện có, prefix riêng `template-gallery/v1/<visualRevision>/<generation>/<sha256(runtime|defaultBlueprint)>.webp`; generation là `auto` hoặc batch UUID. Metadata `active-batch.json` là index batch, không chứa hồ sơ bé/secret.
- Local development chưa cấu hình R2: tự lưu `apps/web/.cache/template-gallery/` (theo working directory của Web), đã gitignore. Không dùng filesystem serverless Vercel làm kho bền vững. Production chưa có R2 thì thông báo rõ, không tự capture/fallback card; nút batch trả lỗi cấu hình thay vì giả vờ lưu.
- Game Vite và backend Web dùng chung `createVisualRevision` trong `apps/game/visual-revision-plugin.mjs`, chỉ hash source/public assets/fonts/shared-types và cấu hình preview allowlist; không đọc ENV. Dev APIs dùng `galleryRevision()` đọc live source, không dùng constant của từng route compile lazy; production server dùng build fingerprint. Browser nhận revision từ backend metadata, không so với compile fingerprint của browser; renderer evidence vẫn phải khớp job/backend trước lưu. Current fingerprint là toàn Game: sửa source/asset có thể làm invalid toàn bộ ảnh; default đổi thì key mẫu tương ứng đổi. Không claim invalidation chỉ riêng từng scene.
- Deploy/restart Web và Game cùng source; backend từ chối capture khác fingerprint/runtime/default. R2 key dùng chung cấu hình hiện có, không thêm biến ENV/service/dependency/migration. Không áp lifecycle xóa tài liệu tạm `phase2/` lên `template-gallery/`.

### Checklist bắt buộc cho AI khi thêm/sửa game

1. Thêm mẫu: cập nhật canonical `GAME_TEMPLATES`/default payload, tên/mô tả/mã tham chiếu như flow hiện có. Không hardcode49 vào batch/notification; lấy số lượng và IDs từ catalog.
2. Sửa scene/mechanic/UI/art/frame/font hoặc default: bảo đảm source nằm trong visual fingerprint hoặc blueprint key. Không dùng mockup/crop/AI mockup làm thumbnail, không giữ ảnh cũ làm đại diện sau revision đổi.
3. Giữ luồng **card chỉ tải index/file WebP; thiếu/lỗi báo rõ, chỉ thao tác Thử lại ảnh chủ động mới tạo Canvas riêng** và nút **backend full batch fresh → server status → notification**. Không quay lại bắt Founder export/import hoặc mở trang/browser riêng để tạo ảnh.
4. Kiểm `pnpm check:template-gallery`, Web/Game typecheck; đồng bộ contract này, phase README, README, SETUP và `.env.example` khi thay kiến trúc/scripts/config. Nếu thêm storage khác phải tài liệu hóa đầy đủ; không tự đọc ENV.
5. Ghi report mẫu/source ảnh hưởng và trạng thái actual image QA. Founder mở modal hoặc bấm tạo lại batch trong ứng dụng để ảnh mới được lưu. Chưa nhìn ảnh/canvas thật hoặc chưa được server xác nhận thì ghi pending; source/mock tests không chứng minh đã capture49ảnh thật.

**Evidence lượt này:** `pnpm check:template-gallery` dùng mock auth/network và temp storage, không browser/ENV; kiểm thư viện đã lưu không dựng Canvas, auto-save, WebP bounds/auth/revision/batch guards, batch toàn catalog bỏ cache và chỉ notification success sau server confirm. Actual49WebP, R2 và trải nghiệm/performance cần Founder kiểm trong ứng dụng; không AI browser test.

## Quy tắc Founder: sửa game thì cập nhật ảnh trong modal

Mọi thay đổi ảnh, bố cục, mechanic/scene/UI, frame nhân vật, font, asset canonical hoặc default preset **bắt buộc cập nhật ảnh đại diện mini game bị ảnh hưởng**. Ưu tiên tự invalidation bằng visual revision rồi capture scene mới. Nếu dùng file snapshot được xuất sẵn sau này, phải chụp/xuất lại và thay manifest/cache key trong cùng lượt sửa, ghi evidence trong report. Không dùng ảnh cũ để mô tả game mới. Không tự browser test: Founder mở modal/manual kiểm ảnh mới khi chưa cấp quyền browser.

## Acceptance còn cần Founder

Modal có49 mẫu; search/filter chọn đúng; ảnh rõ và đúng mẫu (đặc biệt J3/M3/B10/H2); cuộn nhanh không dồn49engine; đóng modal không còn capture; đổi bố cục/asset/mẫu rồi mở lại thấy ảnh mới; ESC/tab/focus/phone hợp lý. Source/typecheck không thay manual performance/Canvas QA.

## Lịch sử triển khai — generator/cache local trước kho chung

- Runtime Web/Game: `phase3-v19-template-gallery`. Vite plugin `apps/game/visual-revision-plugin.mjs` tạo SHA-256 rút gọn24hex từ source Game, public assets (gồm font), shared types và các file cấu hình preview được chỉ định; không đọc ENV. Development theo dõi file để invalidate; production lấy fingerprint khi build. Blueprint mặc định nằm riêng trong cache key nên đổi default cũng có ảnh mới.
- Ảnh480×270 WebP từ Canvas1920×1080 sau font ready và hai lần render thật. Engine bị hủy trước khi báo hoàn tất ảnh. Một iframe generator được tạo khi mở modal; không tạo49 Canvas. Hàng404px (card384px, gap20px, inset8px), overscan một hàng; chỉ enqueue card đang hiện/overscan, ưu tiên mẫu đang chọn. Job chạy khi idle; đóng modal/ẩn trang dừng capture. Preview form tạm dừng trong lúc modal mở.
- Cache IndexedDB + bộ nhớ giới hạn80 ảnh, key gồm Game origin/runtime/visual revision/default blueprint. Không lưu hồ sơ bé hay tiến độ. Lỗi ảnh có nút thử lại và vẫn chọn game được. Nút “Tải lại ảnh” kết nối/thử lại; ảnh cache đúng revision có thể reuse.
- Chọn thẻ nạp form và đóng modal; vẫn validate, preview, sửa và lưu theo flow cũ. 49 mô tả riêng; không tăng số preset hoặc tạo game trong database khi chụp thumbnail.

**Evidence:** Typecheck Game/Web và syntax plugin PASS; chưa chụp/review49 ảnh bằng browser trong phiên AI. Founder mở `/games/new` → “Xem thư viện” để generator chụp các mẫu đang hiện, cuộn để xem các mẫu khác. Manual nghiệm thu ảnh, touch, focus và performance còn pending; không có số đo FPS/device thật.

**Checklist mỗi lần sửa game:** ghi mẫu/scene/asset đổi → giữ fingerprint/default blueprint phản ánh thay đổi → mở modal và kiểm ảnh mới (Founder hoặc người đã được cấp quyền) → ghi evidence/status trong report. Chưa kiểm ảnh mới thì không đánh dấu accepted.

## Sửa theo ảnh Founder — loading & clipping 04/10/2026

Ảnh Founder cho thấy tất cả card còn placeholder và vùng danh sách/modal bị cắt; chưa có browser evidence xác nhận nguyên nhân duy nhất. Source có renderer ngoài viewport đang phụ thuộc requestAnimationFrame và modal giới hạn max-height nhưng body không co theo chiều cao. Đã sửa:

- Thumbnail riêng dùng Phaser timer30Hz (`forceSetTimeOut`) và `autoFocus:false`, vẫn chụp sau hai render thật; không phụ thuộc RAF ngoài viewport và không đổi loop gameplay của bé. Có thông báo stage tải asset/font → render/capture và lỗi runtime/resource.
- Bootstrap timeout10s; handshake12s; job25s. Lỗi kết nối/revision hiển thị Notice trong vùng luôn nhìn thấy, card có trạng thái chưa có ảnh và vẫn chọn được. Retry tạo lại iframe, đọc fingerprint hiện tại. Không để trạng thái loading vô hạn khi bootstrap lỗi.
- Modal flex theo chiều cao tối đa94dvh/900px; header/filter/status cố định, danh sách `min-h-0 flex-1` cuộn riêng, gutter scrollbar. Card384px/hàng404px, padding quanh grid8px để không cắt ring/shadow; ảnh150px không co, mô tả không line-clamp, footer chọn mẫu/thử lại riêng. Skeleton có3khối +thanh, phân biệt card đang tạo với chờ; đếm ảnh đã tải.

**Evidence:** Game/Web typecheck PASS và diff whitespace PASS. Không browser tự test. Founder cần reload Admin, mở lại modal, xem ảnh lần lượt xuất hiện hoặc thông báo lỗi cụ thể; kiểm footer card/modal, cuộn, search/filter và cache freshness. Chưa đánh dấu accepted hoặc đo performance thực tế.


## Phục hồi Canvas ngoài modal — Founder 04/10/2026

Founder phản hồi sau luồng tải ảnh, Canvas form trắng và dừng ở “Đang cập nhật…”. Source có readiness boolean giữ qua việc dừng/reload iframe và STOP/START không chờ Phaser destroy thật; chưa browser evidence để khẳng định một nguyên nhân duy nhất. Đã sửa iframe preview form: mở thư viện thì unmount; đóng/chọn mẫu thì mount mới → handshake → gửi cấu hình. Readiness cũng cập nhật theo lần kết nối/reload source; mỗi request có version riêng, response cũ không cập nhật trạng thái lượt mới. Iframe onLoad reset readiness, có timeout rõ và nút Mở lại Canvas. Trong lúc dựng có skeleton, lỗi không spinner vô hạn.

Preview entry chờ `destroy` thật của instance cũ rồi mới pin nội dung/dựng instance mới; STOP cũ không được xóa pinned context của lượt mới. Timer preview riêng30Hz khi xem tĩnh/60Hz khi chơi thử và tắt autofocus, không đổi loop client của bé. Modal vẫn chỉ một thumbnail renderer; inline renderer không tồn tại đồng thời khi thư viện mở. Mẫu/form không bị mất do remount. Revision runtime giữ `phase3-v19-template-gallery`; visual fingerprint tự đổi theo source nên card sẽ chụp ảnh mới.

**Manual còn pending:** reload Admin → chọn J3/M3 và một game legacy → mở thư viện/chọn card/đóng bằng ESC → Canvas ngoài form tự lên đúng cấu hình; chỉnh số/đổi nhân vật/chơi thử → không trắng hoặc nhận response cũ; mở/đóng nhiều lần; nút Mở lại Canvas phục hồi đúng mẫu. Typecheck Game/Web và whitespace PASS; không AI browser test, không deploy/seed/migration/ENV mới.


## Cache khi cuộn lại — Founder 04/10/2026

Card virtual được gỡ khi ngoài viewport nhưng thumbnail đã tải phải dùng lại khi cuộn về; không chụp scene lại vì card mount. Giữ cache ảnh encoded memory/IndexedDB và tối đa80 DOM image đã decode, theo preset slot + source. Decode xong mới publish, card gắn lại DOM image trong layout effect. IndexedDB hit cũng đi vào memory. Không tạo thêm Canvas cho card. Khi vượt giới hạn hoặc trình duyệt thu hồi bộ nhớ, có thể decode lại từ cache encoded. Đóng/mở modal vẫn kiểm revision trước reuse; runtime hiện `phase3-v20-chibi-manipulatives`. Art/layout/default đổi phải invalidate và chụp mới; không xóa cache vì scroll/filter.

Manual: đợi ảnh → cuộn xuống → cuộn về, ảnh hoàn tất không trở lại skeleton; filter/clear và đóng/mở vẫn reuse đúng phiên bản. Kiểm Canvas form sau đóng. Typecheck PASS; chưa browser/Founder performance QA.

## Đảo Làng Phép Cộng — đổi art/backdrop/badge, 04/10/2026

`WorldMapScene`, `Phase3GamesScene`, `ForestBossRunScene`, `VictoryScene` và các asset PNG của Phase 3 đã đổi/thêm. `visualRevisionPlugin` băm đệ quy `src`, toàn bộ `public/assets` và shared types nên thay đổi này làm cache cũ mất hiệu lực ở dev và build tiếp theo; template/default blueprint vẫn thuộc cache key. Gallery chỉ chụp các game default scene thật, không dùng tile/map snapshot làm thumbnail. Founder cần mở lại `/games/new` → “Xem thư viện” sau khi đồng bộ Web/Game để các card đang xem tự chụp theo revision mới. Ảnh modal mới, gameplay thật và cache freshness chưa được browser/Founder xác nhận; trạng thái pending, không báo đã chụp.

## Mobile shell revision — 04/10/2026

Source shell/main/services và PauseControls thay đổi trong [gói mobile](../mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026). Visual fingerprint tự đổi nên cache49 default template bị invalidation; blueprint giữ nguyên. Preview vẫn không tự fullscreen/install, thumbnail tiếp tục1920×1080. Chưa có quyền browser nên chưa capture/duyệt lại ảnh; Founder mở thư viện để generator chụp mới và kiểm49 mẫu. Không tuyên bố đã chụp ảnh hoặc mobile QA.


## Thu card theo phản hồi Founder — 04/10/2026

Bỏ height500px và flex-grow vùng chọn gây khoảng trắng lớn trước footer. Card cao tự nhiên theo ảnh150px + tên/mô tả/mã màn + footer; không cắt nội dung hoặc thu font. Virtual rows dùng ResizeObserver đo chiều cao thực tế, offsets cộng dồn và overscan1hàng; tính lại khi width/columns/filter/nội dung thay đổi. Card trong hàng căn trên, không bị kéo cao theo card dài nhất. Chỉ sửa UI bao quanh thumbnail, không đổi scene/default/art nên không cần chụp lại ảnh gameplay. Web typecheck PASS; Founder manual bố cục/scroll/resize/mobile pending.


## Sửa theo Founder — batch49ảnh xong nhưng card vẫn capture 04/10/2026

Loại bỏ hoàn toàn generator/fallback khỏi `TemplateGalleryClient`; chỉ `template-gallery-batch.ts` tạo renderer. Mở/scroll/card mount/index lỗi/file lỗi không sinh Canvas. Sau server-confirmed completion, modal đọc lại index và dùng URL WebP. API trả `storageInfo` (mode/location/available/total) và modal hiển thị kho thật cùng số ảnh đúng revision. Kiểm trên filesystem chỉ thấy hai root cache local không tồn tại; chưa kiểm cấu hình/R2 thật và không đọc ENV, do đó không tuyên bố49file thực tế đang nằm ở bucket nào. Global source fingerprint có thể đã đổi sau batch trước; phải xem counter backend để phân biệt ảnh hiện hành với ảnh cũ. `pnpm check:template-gallery` PASS bao phủ cả kho đủ/thiếu/index lỗi đều zero renderer; Founder R2/actual images/manual QA pending.


## R2 có ảnh nhưng batch lệch revision — Founder 04/10/2026

Ảnh Founder xác nhận bucket R2 có WebP ở `template-gallery/v1/dcd028938a96963fab8b3e71/auto/`, trong khi modal tìm prefix `e71c1aac330ffbacf14f922f/`. Vì vậy kho có file nhưng current index có thể0ảnh; không kết luận R2 chưa lưu hoặc yêu cầu nhập lại key. Code cũ còn so fingerprint compile browser với metadata backend khi resume, dễ lỗi sau HMR/lazy route compile dù upload trước đó thành công.

Đã dùng `template-gallery-revision.ts` cho mọi API: local live fingerprint, production build fingerprint. Client chỉ kiểm runtime/schema metadata, không kiểm source bằng browser compile snapshot; ảnh Canvas phải khớp job và backend live fingerprint trước upload. POST pin revision một lần trong request; source thay thật vẫn dừng, giữ ảnh đã lưu, không dùng ảnh stale. Lỗi có mã `GALLERY_REVISION_MISMATCH` tách `GALLERY_STORAGE_WRITE_FAILED`; không in raw provider error/secret. Counter Kho WebP cập nhật từ server batch status, không giữ0sau khi đã lưu file.

`pnpm check:template-gallery` PASS bao phủ live revision thay đổi giữa calls và backend job revision khác browser compile fingerprint vẫn chạy/lưu; Web typecheck được kiểm ở lượt này. Không đọc ENV hoặc thao tác/xóa R2. Founder restart Web/Game local để nhận config, reload Admin rồi resume/tạo lại ảnh theo source hiện tại. Actual batch đủ49/current image/performance vẫn manual pending.

## Dọn kho ảnh tự động — Founder 04/10/2026

- `POST /api/admin/games/template-images/cleanup`: bắt buộc Admin session + same-origin; dùng R2 hiện có hoặc cache local development. Không thêm ENV, không public endpoint và không đọc secrets để debug.
- Web gọi khi mount Admin, sau server xác nhận batch đủ ảnh và mỗi giờ khi Admin đang mở. Đóng hết Admin thì không có scheduler; lần mở tiếp theo tiếp tục dọn. Mỗi request xóa tối đa 1.000 file, client tiếp tục nhiều lượt. Không phụ thuộc background promise sau response của Vercel.
- Chỉ dọn khi có một generation của **revision hiện tại chứa đủ chính xác các key canonical**. Nếu chưa đủ, giữ nguyên ảnh cũ; cần hoàn tất batch hiện tại trước.
- Giữ bộ hiện tại và một bộ dự phòng mới nhất đã kiểm đủ key. Với legacy khác catalog không thể xác nhận đầy đủ từ tên file, bảo toàn một generation gần nhất làm dự phòng thay vì đoán. Bảo vệ active generation và previousGeneration khi active chưa hoàn tất.
- Mọi generation mới ghi trong 24 giờ được giữ để tránh xóa dữ liệu đang được tab khác ghi. Sau thời gian này, các generation dư hoặc bị bỏ dở không nằm trong tập bảo vệ được xóa. Vì vậy kho có thể tạm chứa hơn hai bộ; không áp TTL lên bộ đang dùng hoặc bộ dự phòng. Đổi revision trong lúc kiểm kê hoặc đổi active batch thì hoãn xóa và thử lượt sau.
- Chỉ nhận object đúng `template-gallery/v1/<24hex>/<auto|UUID>/<64hex>.webp`; bỏ qua object lạ và metadata `active-batch.json` nhỏ (mỗi revision một pointer). Không đụng `phase2/`, tài liệu hay asset game gốc. Batch metadata không xóa để giữ trạng thái/resume.
- Server trả số file/dung lượng **được storage xác nhận xóa**, lỗi từng object không được tính thành công. Web có notification kết quả hoặc lỗi, không tự báo đã dọn toàn bộ khi chưa có response. R2 token cần quyền Object Read & Write (gồm delete) trên bucket hiện có; không đưa key ra frontend/log.
- Thêm/sửa game phải giữ nguyên retention và chạy `pnpm check:template-gallery` (exact-key completeness, grace, backup/in-flight, local delete, pagination/partial R2 error, Admin authorization). Không xóa toàn prefix trước khi batch mới đầy đủ.

### Invalidation sau sửa form/game hai phép tính và preview — 04/10/2026

Form 49 mẫu chỉ sửa cách ra đề, không đổi default catalog. Renderer `arithmeticAdventure.ts`, helper `arithmeticJourney.ts`, lời đọc `arithmetic-adventure.ts`, `lessonSession.ts` và `preview-entry.ts` đã đổi: fingerprint source hiện có làm hết hiệu lực bộ ảnh cũ (fingerprint toàn Game, không chỉ A06/S05). Giữ nguyên backend full batch/resume/retention; card không tự tạo ảnh. Chưa chạy Canvas browser hay lưu/chụp WebP thật; Founder manual QA pending, cần dùng nút Tạo lại toàn bộ ảnh để backend xác nhận bộ ảnh mới. `pnpm check:template-gallery` kiểm bằng mock/local temp, không chứng minh R2 hoặc ảnh thực tế.


## 03B — Đá sỏi nhiều ô trống (05/10/2026)

Admin chọn nhiều vị trí “?” trong mẫu `number-line`: ít nhất 1, tối đa tổng số đá trừ 1 (dãy 2–20 số liên tiếp, 0–99). Bé ghép từ trái sang phải; mỗi ô có bộ 3 đáp án, đúng thì giữ số đã ghép và nhân vật nhảy tới trước ô tiếp theo, đủ ô mới kết thúc. Dãy ngắn căn giữa màn; dãy dài giữ kéo/cuộn và tự đưa ô đang làm vào vùng nhìn. Chơi lại version2 giữ số ô trống và thay số/vị trí theo seed; retry giữ ID của từng ô. Mẫu một ô cũ giữ ID `:answer` và đáp án đã cấu hình. Reuse `number_stone`, `forest_stream`, glyph và action của `chosenAvatarId`; không thêm asset hoặc ENV.

Runtime `phase3-v22-multi-stone`; source fingerprint làm mất hiệu lực ảnh gallery cũ, mẫu trực tiếp bị ảnh hưởng `number-line`. Giữ batch/resume/repair/retention. Chưa mở browser/capture/upload ảnh thật: Founder manual QA và WebP mới pending; dùng **Thử lại ảnh** trên card hoặc **Tạo lại toàn bộ ảnh** trong Admin.


### Đồng bộ đá ghép Qua suối tới vườn — Founder 05/10/2026

`arithmeticAdventure.ts` (av_001, các preset A02/S02 và blueprint dùng activity `stones`): đá đích chưa ghép hiện “?” với cùng viền nâu/cỡ hiển thị theo số trên đá. Khi đáp án đúng được chấp nhận, ẩn và khóa đúng thẻ/đá đáp án đã dùng khỏi khay trước animation nhảy; thay “?” bằng số đúng trên đá đích. Hai đáp án còn lại giữ nguyên; sai hoặc thả ngoài không mất đáp án. Luồng feedback chung áp dụng cả drag, chạm chọn–chạm đích, bàn phím và reduced motion. Reuse asset hiện có, không tạo art hoặc thêm ENV.

`pnpm check:addition-village` và `pnpm typecheck` PASS; adapter bổ sung kiểm dấu hỏi trước/sau ghép, đáp án sai giữ khay và chỉ đáp án đúng biến mất. Visual fingerprint tự invalidation ảnh gallery theo source; mẫu A02/S02 bị ảnh hưởng trực tiếp, giữ batch/resume/repair/retention. Chưa có quyền browser nên không capture/upload WebP mới: Founder manual Canvas/mobile và ảnh gallery pending, dùng **Thử lại ảnh** trên card hoặc full batch theo contract.
