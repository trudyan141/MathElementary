# Bộ chọn mini game có ảnh — Founder 04/10/2026

Lịch sử triển khai/kiểm chứng xem [Nhật ký dự án](../../CHANGELOG.md); không append log vào đặc tả này.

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

## Dọn kho ảnh tự động — Founder 04/10/2026

- `POST /api/admin/games/template-images/cleanup`: bắt buộc Admin session + same-origin; dùng R2 hiện có hoặc cache local development. Không thêm ENV, không public endpoint và không đọc secrets để debug.
- Web gọi khi mount Admin, sau server xác nhận batch đủ ảnh và mỗi giờ khi Admin đang mở. Đóng hết Admin thì không có scheduler; lần mở tiếp theo tiếp tục dọn. Mỗi request xóa tối đa 1.000 file, client tiếp tục nhiều lượt. Không phụ thuộc background promise sau response của Vercel.
- Chỉ dọn khi có một generation của **revision hiện tại chứa đủ chính xác các key canonical**. Nếu chưa đủ, giữ nguyên ảnh cũ; cần hoàn tất batch hiện tại trước.
- Giữ bộ hiện tại và một bộ dự phòng mới nhất đã kiểm đủ key. Với legacy khác catalog không thể xác nhận đầy đủ từ tên file, bảo toàn một generation gần nhất làm dự phòng thay vì đoán. Bảo vệ active generation và previousGeneration khi active chưa hoàn tất.
- Mọi generation mới ghi trong 24 giờ được giữ để tránh xóa dữ liệu đang được tab khác ghi. Sau thời gian này, các generation dư hoặc bị bỏ dở không nằm trong tập bảo vệ được xóa. Vì vậy kho có thể tạm chứa hơn hai bộ; không áp TTL lên bộ đang dùng hoặc bộ dự phòng. Đổi revision trong lúc kiểm kê hoặc đổi active batch thì hoãn xóa và thử lượt sau.
- Chỉ nhận object đúng `template-gallery/v1/<24hex>/<auto|UUID>/<64hex>.webp`; bỏ qua object lạ và metadata `active-batch.json` nhỏ (mỗi revision một pointer). Không đụng `phase2/`, tài liệu hay asset game gốc. Batch metadata không xóa để giữ trạng thái/resume.
- Server trả số file/dung lượng **được storage xác nhận xóa**, lỗi từng object không được tính thành công. Web có notification kết quả hoặc lỗi, không tự báo đã dọn toàn bộ khi chưa có response. R2 token cần quyền Object Read & Write (gồm delete) trên bucket hiện có; không đưa key ra frontend/log.
- Thêm/sửa game phải giữ nguyên retention và chạy `pnpm check:template-gallery` (exact-key completeness, grace, backup/in-flight, local delete, pagination/partial R2 error, Admin authorization). Không xóa toàn prefix trước khi batch mới đầy đủ.

