# Bộ chọn mini game có ảnh — Founder 04/10/2026

Lịch sử triển khai/kiểm chứng xem [Nhật ký dự án](../../CHANGELOG.md); không append log vào đặc tả này.

## Mã lỗi trong thư viện Admin

Thông báo lỗi hiển thị mã mẫu khi có, bước thất bại, mã lỗi và nội dung tiếng Việt. Lỗi HTTP đọc index, cấu hình preview hoặc upload phải giữ `code`/`error` của backend cùng HTTP status. Không hiển thị body thô, session ID, credential hoặc stack nội bộ storage.

`PREVIEW_ERROR` từ Game truyền mã lỗi và thông báo có giới hạn độ dài qua worker tới Notice/footer của thư viện và notification Admin. Các lỗi client có mã riêng: `THUMBNAIL_BLUEPRINT_FAILED`, `THUMBNAIL_CAPTURE_TIMEOUT` (25 giây), `THUMBNAIL_DECODE_TIMEOUT` (4 giây), `THUMBNAIL_DECODE_FAILED`, `THUMBNAIL_RESPONSE_INVALID`; kết nối preview có `PREVIEW_CONNECT_TIMEOUT` (10 giây), `PREVIEW_READY_TIMEOUT` (12 giây) và mã lệch runtime/revision. Ví dụ: `Mẫu largest · Dựng/chụp ảnh Game · ASSET_LOAD_FAILED: Không tải được hình của trò chơi…`. Không suy thêm asset, stack hoặc nguyên nhân Game chưa cung cấp.

API file phân biệt `GALLERY_IMAGE_NOT_FOUND` (404) với `GALLERY_STORAGE_READ_FAILED` (503); đọc index có `GALLERY_STORAGE_INDEX_FAILED`, upload giữ `GALLERY_STORAGE_WRITE_FAILED`/`GALLERY_REVISION_MISMATCH` và HTTP status. Sự kiện `img.onerror` chỉ báo `GALLERY_IMAGE_LOAD_FAILED` kèm mã mẫu: sự kiện không cung cấp HTTP status, không đoán file mất hay storage lỗi và không tự fetch/chụp thêm. Poll đã khởi chạy trước khi worker lỗi không được ghi đè thông báo sau khi batch dừng.

Thay đổi thông báo Admin không đổi scene/default/art hoặc fingerprint ảnh; capture vẫn chỉ chạy theo card/batch/resume hiện hành.

## Giải pháp giữ ảnh cũ và đồng bộ phần lệch — yêu cầu Founder 07/10/2026

Phần này là contract gallery v2 đã được Founder duyệt: giữ ảnh đã lưu khi compare không khớp, chỉ rõ mẫu bị ảnh hưởng và cập nhật riêng hoặc theo nhóm. Contract này thay giới hạn cũ không hiển thị ảnh revision trước; ảnh cũ có nhãn rõ và không được tính là ảnh đã đồng bộ. Các phần lịch sử phía dưới giữ để tra cứu; trạng thái triển khai/kiểm chứng/rollout chỉ ghi trong [nhật ký task](../../CHANGELOG.md#gallery-stale-images-investigation-2026-10-07).

### Phạm vi Founder duyệt

Mục tiêu là Admin mở thư viện vẫn nhìn được những ảnh đã lưu, biết chính xác mẫu nào cần cập nhật và cập nhật riêng phần đó. Đồng thời sửa lỗi khiến `largest` chưa mở được để chụp. Giải pháp áp dụng chung cho thư viện ở Tạo/Sửa/OCR và preview dùng cùng renderer; không thay dữ kiện, đáp án, revision nội dung hoặc placement game đã lưu. Số mẫu lấy động từ catalog; 59 trong screenshot là bằng chứng ở thời điểm Founder gửi, còn100–200 là quy mô cần hỗ trợ.

Có hai vấn đề độc lập phải xử lý trong cùng giải pháp:

| Vấn đề | Nguyên nhân trong source | Kết quả cần đạt |
|---|---|---|
| Không chụp được `largest` | Preview đã giữ blueprint `template-largest`, nhưng khởi động scene không truyền mã này; scene tìm mã mặc định `mg_extreme` nên không nhận blueprint | Khởi động đúng nội dung mặc định của mẫu; cùng logic cho preview và thumbnail |
| Ảnh cũ biến mất khi source/default đổi | Index chỉ tìm fingerprint toàn Game hiện tại, frontend chỉ nhận blueprint khớp; batch bị ràng buộc toàn catalog | Vẫn hiện ảnh gần nhất của đúng mẫu, có cảnh báo và danh sách cần đồng bộ |

Mã lỗi đã thêm ở lượt trước hỗ trợ phân biệt lỗi. Nó không tự sửa context preview hoặc thay cách tìm ảnh R2. Screenshot mới xác nhận Game đã báo `SCENE_CONTENT_UNAVAILABLE`; nguyên nhân thiếu levelId được đối chiếu từ source, chưa coi là đã sửa hay đã nghiệm thu Canvas.

### Sửa lỗi khởi động preview trước khi đồng bộ ảnh

**Đường đi của lỗi:** `templateBlueprint(largest)` tạo nội dung có mã `template-largest`; preview compile và pin nội dung này. `preview-entry.ts` hiện chỉ seed context khi là BossRun, còn preview thường dùng `previewBootData(undefined)`. `LessonScene.init` không nhận levelId nên dùng default `mg_extreme` của `SelectExtremeScene`. `pinnedBlueprint('mg_extreme')` từ chối blueprint mang ID `template-largest`; scene phát câu “Con quay lại chọn hành trình nhé.” Đây là lỗi trước bước tải/chụp/upload, không xử lý bằng sửa quyền R2 hoặc tăng timeout.

**Cách sửa đề xuất:** lần khởi động đầu của preview thường phải nhận `levelId` đúng từ blueprint đã compile/pin; giữ nguyên campaign/boss context cần thiết. BossRun tiếp tục seed context riêng của boss. Những lần restart sau dùng context hiện tại do scene truyền vào, không gắn lại dữ liệu vòng đầu làm boss quay lại câu trước. Không thay mã template hoặc gán tất cả mẫu về `mg_extreme`; không bỏ guard kiểm ID/screen/hero hoặc điều kiện bảo vệ phiên chơi thật.

Kiểm phạm vi toàn bộ mẫu dùng `LessonScene`, gồm `largest`, `smallest` và các mechanic liên quan; danh sách ảnh hưởng lấy từ mapping compiler và renderer thực tế, không đoán chỉ hai card. Preview form, saved preview và worker ảnh phải mở đúng blueprint/revision đang được yêu cầu. Scene vốn tự đọc pinned context như `count` vẫn giữ behavior hiện tại. Nếu gặp lỗi nội dung khác, giữ error code/mã mẫu/bước thay vì gộp thành lỗi tải R2.

Sau khi sửa preview source, fingerprint hiện tại có thể đổi toàn Game. Vì vậy **không yêu cầu chụp lại toàn catalog ngay để chữa lỗi này**: giữ ảnh cũ, nối index mới và xác định consumer bị ảnh hưởng; trước khi có fingerprint từng mẫu, đánh dấu trạng thái cần kiểm một cách bảo thủ, không giả vờ những ảnh đó đã đúng phiên bản. Chụp riêng `largest` để xác nhận đường sửa, rồi cập nhật các mẫu thực sự cần. Không đổi blueprint nội dung chỉ để sửa lỗi khởi động renderer.

### Các lựa chọn đã cân nhắc

| Lựa chọn | Lợi ích và giới hạn | Đề xuất |
|---|---|---|
| Truyền levelId đúng vào lần boot đầu | Sửa đúng nơi mất context, giữ guard của scene và lifecycle boss/restart | Chọn |
| Mọi scene tự bỏ qua levelId để lấy pinned blueprint bất kỳ | Có thể làm hết lỗi trước mắt nhưng mở rộng thay đổi vào scene dùng chung, dễ che nhầm nội dung/context | Không chọn |
| Tăng timeout hoặc chụp lại toàn bộ | Không chữa việc tìm sai ID; vẫn dừng ở largest và tốn công khi kho lớn | Không chọn |
| Index metadata trong Postgres hiện có, WebP ở R2 | Đọc danh sách theo mẫu trong một truy vấn, update/job theo transaction; cần migration và rollout | Chọn cho giải pháp100–200 mẫu |
| Một manifest R2 toàn kho ghi lại sau mỗi ảnh | Ít thay đổi DB, nhưng dễ ghi đè cập nhật giữa các tab nếu thiếu điều kiện cạnh tranh | Không chọn làm index chính |
| Quét toàn prefix R2 mỗi lần mở modal | Có thể dò ảnh legacy nhưng chi phí tăng theo toàn lịch sử, khó báo nguyên nhân lệch | Chỉ dùng một lần cho chuyển đổi/bảo trì |

### Trải nghiệm Admin

- Mở thư viện chỉ đọc index và tải WebP của các card đang hiện. Có ảnh gần nhất của đúng mã mẫu thì vẫn hiện dù khác revision; gắn nhãn **Ảnh cũ — cần đồng bộ**. Không dựng Canvas vì mở modal, cuộn hoặc lỗi tải.
- Tách các trạng thái: đúng phiên bản, có ảnh cũ, chưa có ảnh, file lỗi và chưa kiểm được trạng thái kho. Không biến lỗi network/auth/storage thành kết luận thiếu ảnh hay buộc chụp lại.
- Header hiển thị số ảnh xem được, số đúng phiên bản, số ảnh cũ, số thiếu và số lỗi riêng. Mỗi card có mã mẫu, nguyên nhân chênh lệch, thời điểm ảnh gần nhất và nút **Đồng bộ ảnh này**. Lỗi tải có **Tải lại ảnh đã lưu** trước khi cần chụp mới.
- Có bộ lọc **Cần đồng bộ** và nút **Đồng bộ ảnh lệch/thiếu** cho toàn thư viện, không phụ thuộc search/filter hiện tại. Chỉ xếp hàng các ID server xác định cần cập nhật; nút tạo lại toàn bộ vẫn là lựa chọn chủ động riêng.
- Khi cập nhật, giữ ảnh cũ trong card; chỉ thay URL sau server xác nhận lưu/đọc lại file và cập nhật pointer thành công. Capture/upload lỗi giữ ảnh cũ và báo đúng mẫu, không đổi card khác.

### Index ổn định theo mã mẫu

Không dùng fingerprint toàn Game làm nơi duy nhất để tìm ảnh. Giữ WebP immutable ở object key versioned hiện có; bổ sung index theo `templateId` độc lập build để trỏ đến ảnh gần nhất và ảnh dự phòng của đúng mẫu.

Metadata cần có `templateId`, object key/revision/generation, runtime lúc chụp, blueprint hoặc hash có provenance, fingerprint hình ảnh riêng mẫu, thời điểm lưu, kích thước và trạng thái xác nhận file. Fingerprint mong đợi và fingerprint ảnh đã lưu là hai trường riêng. API trả `displaySrc`, `freshness`, `reasons` và thông tin phiên bản; frontend cho phép hiển thị `displaySrc` cũ đã được server ánh xạ đúng ID, không bắt blueprint cũ bằng blueprint mới để được xem.

Đề xuất lưu bản ghi metadata trong Postgres Admin để đọc cả catalog bằng một truy vấn và cập nhật pointer từng mẫu bằng transaction/điều kiện phiên bản. WebP vẫn ở R2 private qua API Admin có auth. Đây là thay đổi schema cần migration khi triển khai, không phải migration đã chạy. Job/status phải dùng cùng index, không mỗi lần mở modal tải hàng trăm repair JSON rồi list từng generation. Fingerprint dependency được cache ngắn1 giây, index API dùng `no-store`; phân biệt trạng thái chưa revalidate với file đã xác nhận mất; không quét toàn lịch sử R2 cho mỗi lần mở.

### Xác định mẫu nào thực sự cần cập nhật

- Giữ fingerprint toàn Game để kiểm Canvas và backend cùng bản triển khai khi **ghi ảnh mới**. Lệch Game/Admin thì chặn capture/upload và hướng dẫn reload/đồng bộ triển khai, vẫn cho đọc ảnh cũ.
- Thêm fingerprint theo mẫu từ default blueprint, renderer/scene, dependency chuyển tiếp, font, asset thực dùng và cấu hình capture. Asset chọn động phải có khai báo dependency; boss ghép nhiều game phải bao phủ renderer con. Không chỉ hash file scene hoặc bỏ qua shared helper.
- Đổi default một mẫu chỉ đánh dấu mẫu đó; đổi asset/renderer dùng chung đánh dấu các consumer; đổi font hoặc khung chung có thể ảnh hưởng toàn bộ. Thêm một mẫu không làm mất ảnh mẫu khác hoặc hủy tiến độ batch không liên quan.
- Lưu danh sách/hash dependency để báo cụ thể **cấu hình mẫu đổi**, **scene/layout đổi**, **asset/font đổi**, **runtime đổi**. Nếu dependency chưa biết, báo **chưa xác định phạm vi thay đổi**, bảo thủ đánh dấu cần kiểm/cập nhật nhưng vẫn hiện ảnh cũ; không giả vờ suy ra ID hoặc nguyên nhân chi tiết từ một global hash.

### Batch phần lệch và lỗi riêng từng mẫu

Job bền vững lưu tập target ID và fingerprint mong đợi từng mẫu, trạng thái pending/success/failed và lỗi riêng. Resume chỉ phần chưa thành công; mẫu đã lưu giữ nguyên dù catalog có thêm mẫu mới. Thay đổi target giữa chừng phải revalidate mẫu đó, không âm thầm upload ảnh sai hoặc xóa tiến độ các mẫu khác.

Chỉ một Canvas renderer trong tab. Lỗi capture của một mẫu được retry hữu hạn rồi đánh dấu failed và tiếp tục mẫu khác; hết hàng đợi báo số thành công/thất bại và danh sách ID để sửa riêng. Lỗi toàn hệ thống như hết phiên Admin, Canvas/backend khác build hoặc storage không khả dụng thì dừng job hữu hạn và báo nguyên nhân chung. Server xác nhận trạng thái/file trước thông báo hoàn tất; client callback không là nguồn xác nhận. Khi tab đóng, giữ job/file để resume khi tab mở lại, không hứa Canvas vẫn chạy khi trình duyệt đóng.

### Chuyển ảnh v1 hiện có và bảo vệ kho

Thực hiện kiểm kê metadata/object gallery bằng thao tác bảo trì có phạm vi một lần, ánh xạ ảnh v1 vào index mới và giữ URL/object cũ. Nếu runtime và blueprint không đổi, filename hash hiện có có thể đối chiếu để tìm ảnh qua các visual revision. Khi runtime/default cũ đã đổi, cần blueprint/runtime lịch sử hoặc metadata có ID để tính/đối chiếu key; tên file hash đơn thuần không thể đảo ngược thành mã mẫu. Ảnh không ánh xạ chắc chắn phải giữ trong kho, báo chưa xác định và chỉ chụp mẫu thật sự chưa có ảnh nhận diện được, không gán nhầm ảnh.

Cleanup phải bảo vệ tất cả pointer hiện hành/dự phòng, ảnh cũ đang hiển thị và job đang chạy, giữ grace24h/current+backup. Chuyển sang index mới phải nối retention trước khi bật cleanup; không xóa prefix R2 để khắc phục compare. Các ảnh legacy chưa ánh xạ được được bảo toàn trong giai đoạn chuyển đổi.

Tiêu chí kiểm khi triển khai: đổi một mẫu không làm trắng các card khác; thêm mẫu giữ ảnh/job cũ; source đổi vẫn xem ảnh cũ với cảnh báo; sửa một/nhóm không chụp ID ngoài target; một mẫu lỗi không chặn phần còn lại; reload/resume giữ file; auth/storage/missing có thông báo riêng; counter từ server; retention không xóa ảnh được index tham chiếu. Bao phủ catalog100–200 mẫu bằng fixture và Founder manual QA theo quyền browser hiện hành.

### Thứ tự triển khai và điểm bàn giao

1. **Sửa context preview:** truyền đúng ID ở boot đầu, bảo toàn restart và BossRun. Chuẩn bị regression cho `template-largest` khác default `mg_extreme`, các scene dùng chung và boss đổi vòng. Gate là context/ID đúng trước khi bắt đầu sửa ảnh; không lấy ảnh do scene lỗi làm thumbnail hợp lệ.
2. **Index bền vững và chuyển ảnh cũ:** bổ sung schema metadata/index/job cần thiết và script chuyển đổi có thể chạy lại an toàn. Kiểm kê thử trước khi ghi để biết ảnh nào ánh xạ được, ảnh nào chưa chắc. Bảo vệ object/pointer legacy trong retention trước rollout; đưa API/frontend đọc ảnh qua index ổn định. Không xóa ảnh để ép thư viện mới.
3. **So phiên bản theo từng mẫu:** lập mapping code/asset/font/capture tới consumer, lưu dependency evidence và lý do stale. Có fallback bảo thủ khi thiếu mapping; thay đổi ngoài phạm vi hình ảnh không tự bắt toàn catalog chụp lại.
4. **Card và batch phần cần đồng bộ:** giữ ảnh cũ có nhãn; thêm tải lại file, đồng bộ riêng, lọc và đồng bộ nhóm. Job server giữ target/tiến độ; lỗi riêng tiếp tục mẫu khác, lỗi chung dừng có nguyên nhân, ảnh mới chỉ thay sau server confirm.
5. **Nghiệm thu và rollout:** kiểm offline theo quyền đã cấp, rồi Founder kiểm thực tế preview/card/batch/R2. Cập nhật owner/README/SETUP, ghi ID/file/job/QA vào nhật ký; không tuyên bố hoàn tất live chỉ vì source hoặc fixture đúng.

Các bước2–4 được triển khai như một thay đổi nhất quán: chỉ bật flow gallery mới khi index, freshness, job và retention tương thích; không bật nửa chừng khiến cleanup xóa ảnh đang fallback. Đọc file v1 tiếp tục được giữ trong chuyển đổi. Migration/index phải có unique key theo mẫu, update có điều kiện để job/tab cũ không ghi đè ảnh mới, và latest/backup pointer được server xác nhận. Nếu DB lỗi hoặc index chưa chuyển xong, giữ ảnh đã biết trong giao diện và báo trạng thái kho chưa xác minh; không tự mở batch.

**Ví dụ để Founder review, không phải số liệu kho thật:** thư viện200 mẫu có180ảnh đúng,15ảnh cũ và5mẫu chưa có. Mở modal thấy195ảnh và5ô thiếu; không tự chụp. “Đồng bộ ảnh lệch/thiếu” chỉ có20target. Nếu largest lỗi trong nhóm này, hiện mã lỗi của nó và tiếp tục19mẫu khác; tổng kết số đã lưu/thất bại từ server, không báo “hoàn tất toàn bộ” khi còn lỗi. Sửa lại riêng largest chỉ đổi card đó. Nếu đổi font chung ảnh hưởng200mẫu, cả200được đánh dấu cần đồng bộ nhưng ảnh cũ vẫn hiện.

### Tiêu chí nghiệm thu cụ thể

| Tình huống | Điều phải kiểm |
|---|---|
| Chụp largest lần đầu | Scene nhận `template-largest`, đúng03N/hero và dữ kiện; không rơi về `mg_extreme`, server nhận WebP đúng mẫu |
| Preview thường và saved preview | Đúng levelId/revision yêu cầu, không phụ thuộc tiến độ của bé trong tab Admin, không ghi thưởng/progress |
| Boss khởi động/chuyển vòng/restart | Vòng mới dùng context hiện tại, không bị boot seed kéo về vòng đầu; ảnh boss đúng cấu hình mặc định |
| Mở modal, cuộn, API lỗi | Chỉ tải ảnh/index; không tạo Canvas hoặc enqueue capture mới |
| Đổi một default/thêm một mẫu | Card khác giữ ảnh và tiến độ job; chỉ target thật sự bị ảnh hưởng cần cập nhật |
| Sửa asset/font dùng chung | Đánh dấu đúng consumer và lý do; consumer chưa biết báo phạm vi chưa xác định, không gán nhãn fresh giả |
| Một mẫu capture lỗi | Lưu code/message/bước/ID, retry hữu hạn, tiếp tục mẫu khác và cho sửa riêng sau đó |
| Hết phiên/lệch build/R2 không khả dụng | Dừng job có nguyên nhân chung; giữ ảnh và file đã lưu, không báo success |
| Tab đóng rồi mở lại | Resume từ trạng thái server, không chụp lại target đã thành công; job cũ không ghi đè pointer mới |
| Migration và cleanup | Không gán nhầm ảnh legacy, không xóa ảnh đang hiển thị/backup/in-flight; grace24h và scoped gallery delete giữ nguyên |
| Catalog100–200 mẫu | Index không quét toàn lịch sử hay tải N repair JSON mỗi lần mở; grid tải theo viewport; chỉ một renderer cho target cần cập nhật |

Kiểm source/fixture dự kiến dùng `pnpm check:template-gallery`, typecheck Web/Game và regression context preview/boss liên quan; thêm assertion đúng nguyên nhân lỗi này thay vì chỉ kiểm chuỗi source hoặc tăng timeout. Runtime Admin, ảnh thực/R2, resize và trải nghiệm gallery do Founder manual QA hoặc quyền tác vụ cụ thể. Theo AGENTS§27/§8, duyệt thiết kế không tự cấp quyền debug, browser/API/DB thăm dò. Migration và chuyển metadata là công việc phải xác định phạm vi thực thi trước khi chạy; không đọc ENV/secret.

### Phạm vi triển khai đã duyệt

Gói đã duyệt gồm: sửa boot preview; giữ ảnh cũ có nhãn; index metadata Postgres + WebP R2; fingerprint từng mẫu; đồng bộ một/nhóm và batch chịu lỗi riêng; chuyển ảnh legacy an toàn và cập nhật retention. Đây là gói chức năng gallery, không sửa/publish dữ kiện game hoặc placement. Lựa chọn mặc định đề xuất là chỉ chụp theo thao tác chủ động và resume job đã được yêu cầu; không tự tạo job mới vì ảnh stale. Quyền chạy checks offline đã cấp; thực thi migration/backfill thật cần xác định phạm vi riêng; quyền browser vẫn theo yêu cầu riêng hiện hành.

Môi trường hiện không có công cụ Antigravity Interactive Artifact Plan native; bản review được trình bằng tài liệu tiếng Việt trong editor, không giả lập `RequestFeedback`/`UserFacing` hoặc tuyên bố đã tạo artifact native.

## Contract API và metadata v2

- `admin_gallery_images`: một row theo `template_id`, current/backup WebP immutable, blueprint/runtime/fingerprint và version của pointer. `admin_gallery_jobs` giữ target ID/fingerprint/trạng thái/lỗi; `admin_gallery_state` trỏ active job và trạng thái backfill. Update dùng transaction + advisory lock; CAS từ pointer version chặn tab/job cũ ghi đè. Dev không có Postgres dùng file JSON atomic + lock trong `.cache/template-gallery`, production yêu cầu Postgres hiện có.
- `GET /api/admin/games/template-images`: trả card `displaySrc`, backup, freshness/reasons, thời gian/revision ảnh, fingerprint lưu/hiện tại, lỗi target và counts. Không gate đọc ảnh bằng runtime/blueprint/fingerprint hiện tại; URLs v1 cũ vẫn có auth. Không có schema báo `GALLERY_SCHEMA_REQUIRED`; đọc index thất bại giữ ảnh đang hiển thị và không capture.
- `POST .../rebuild`: `mode=all|changed|repair|resume`. `changed` chọn ảnh stale/missing, target failed và ID lỗi tải do thao tác chủ động trên UI gửi; repair không thay active batch. Full fresh chọn toàn canonical catalog. Resume revalidate target dở dang/đổi fingerprint, giữ success còn đúng và không tự thêm mẫu mới vào job cũ.
- Job/status trả `blueprints` mặc định từ backend theo target ID; worker dùng đúng payload đó để chụp, không tự dựng default từ bundle Admin có thể cũ. Evidence giữ visual revision tại lúc bắt đầu capture; Game không gắn revision HMR mới vào ảnh đang chụp. Lỗi409 trả ID và `mismatches` phân biệt visualRevision/runtimeRevision/blueprint, kèm revision Game/backend khi lệch. Worker kết nối lại và resume cùng job tối đa một lần khi upload/revision lệch; giữ target success, không tạo full batch. Repair chỉ lấy lại target của card đó; còn lệch thì dừng và báo chi tiết để đồng bộ Web/Game. Không bỏ validation hoặc coi ảnh cũ thành fresh.
- Upload kiểm global visual revision/live runtime/default blueprint/480×270 WebP/fingerprint, lưu generation UUID immutable, đọc lại bytes rồi CAS metadata. Commit một card trả URL/card/counts server để UI cập nhật ngay; không chờ hết batch mới tăng counter. Upload đến muộn của target đã success không được ghi đè pointer mới.
- `GET .../rebuild/status` kiểm các file target trước khi xác nhận hoàn tất, tối đa8 HEAD đồng thời; confirmation cache60 giây được bỏ khi có update/resume. Thiếu file thành `GALLERY_FILE_MISSING`; storage outage trả lỗi và không success. POST status lưu lỗi từng target. Một worker/tab retry scene lỗi một lần, ghi failed rồi chuyển mẫu kế tiếp; notification ngoài modal dựa server confirm.
- Fingerprint từng mẫu gồm blueprint/runtime/code graph scene dùng chung/art và variants/font/cấu hình capture. Code graph đi từ renderer cùng bootstrap preview; BossRun/03GPlus bảo thủ chứa các child renderer. Shared renderer/asset/font đổi có thể ảnh hưởng nhiều mẫu; consumer chưa biết dùng fallback global, không hứa mọi thay đổi chỉ stale một card. Revision toàn Game vẫn là guard upload, không gate ảnh đọc hoặc resume bằng fingerprint compile của browser.
- Backfill một lần khi đọc index đầu tiên: inventory đúng namespace gallery, đối chiếu hash runtime/default còn nhận diện được qua mọi visual prefix, kiểm WebP và giữ hai ảnh gần nhất. `POST .../backfill` với `mode=dry-run|apply` phục vụ kiểm kê operator, cho rescan cả index đã import nhưng không ghi đè pointer hiện có. Legacy resolver có allowlist runtime `phase3-v24-client-performance` được xác nhận từ `content-runtime.ts` tại commit `bae7e7d`; chỉ ánh xạ khi runtime lịch sử + blueprint serialize khớp chính xác filename hash, giữ runtime provenance của ảnh và vẫn đánh dấu stale. Không thử đoán ID hoặc gán fingerprint fresh từ ảnh cũ. Hash không ánh xạ chắc chắn giữ nguyên và báo unmapped; cleanup hoãn khi còn unmapped. Không yêu cầu xuất/import gói ảnh thủ công.
- Retention kiểm đủ fingerprint canonical **và file hiện hành tồn tại**, giữ mọi current/backup pointer xuyên revision, active pending và grace24h; chỉ xóa WebP owned namespace. Trước delete recheck version metadata. Không xóa tài liệu/asset gốc/metadata lịch sử.

Hướng dẫn migration/rollout ở [SETUP](../../../SETUP_AND_DEPLOYMENT.md#gallery-v2--migration-và-sử-dụng). Không coi checks fixture là evidence ảnh/R2 thật.

## Thử lại riêng một ảnh — Founder 05/10/2026

Phần này giữ baseline v1 để tra cứu; các giới hạn fingerprint toàn Game/không hiện revision cũ/không migration đã được thay bởi [contract v2](#contract-api-và-metadata-v2).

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

Yêu cầu batch/upload/status dùng deadline30giây như đọc index; hết hạn giữ pointer/ảnh cũ và cho resume từ server. Không gửi lại mutation mù khi chưa biết server đã lưu; capture/handshake/decode giữ deadline riêng ở trên.
