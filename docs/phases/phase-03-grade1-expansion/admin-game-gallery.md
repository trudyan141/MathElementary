# Bộ chọn mini game có ảnh — Founder 04/10/2026

## Yêu cầu và flow

Trang tạo game thay danh sách chữ bằng nút mở modal lớn. Modal có ảnh thật của cấu hình mặc định, tên game và mô tả thao tác bằng tiếng Việt; desktop 3–4 cột, màn nhỏ 1–2 cột; tìm theo tên/thao tác/mã và lọc nhóm kiến thức. Chọn một thẻ đóng modal và nạp mẫu vào form; vẫn chỉnh dữ liệu/chơi thử/lưu theo flow hiện có. Không tự lưu hay xuất bản.

## Contract triển khai

- 49 card dùng cùng GAME_TEMPLATES và default payload của form; từng mô tả phải nói rõ bé làm gì, không lặp câu “có config/preview”. Ảnh là snapshot từ chính Phaser scene, không mockup AI, không dựng một game khác cho thumbnail.
- Chỉ một generator Canvas/iframe xử lý lần lượt các mẫu đang hiện. Grid virtual theo hàng +overscan; ảnh nhỏ WebP cache local, giải phóng engine sau mỗi capture; đóng modal dừng generator. Inline preview tạm dừng khi modal mở, trở lại sau khi chọn/đóng. Không49Canvas đồng thời.
- Snapshot chỉ xem, không input, không voice/answer/progress/reward. Origin/source/session/runtime/job IDs phải khớp; timeout/error không chặn chọn card; retry ảnh được phép. Không thêm service/key/ENV/dependency.
- Cache có runtime revision, **visual revision từ source/asset thật** và default blueprint. Game đổi layout, art, UI/animation frame, font hoặc mẫu cấu hình thì ảnh cũ phải mất hiệu lực và chụp mới; không giữ ảnh manual không có version.

## Quy tắc Founder: sửa game thì cập nhật ảnh trong modal

Mọi thay đổi ảnh, bố cục, mechanic/scene/UI, frame nhân vật, font, asset canonical hoặc default preset **bắt buộc cập nhật ảnh đại diện mini game bị ảnh hưởng**. Ưu tiên tự invalidation bằng visual revision rồi capture scene mới. Nếu dùng file snapshot được xuất sẵn sau này, phải chụp/xuất lại và thay manifest/cache key trong cùng lượt sửa, ghi evidence trong report. Không dùng ảnh cũ để mô tả game mới. Không tự browser test: Founder mở modal/manual kiểm ảnh mới khi chưa cấp quyền browser.

## Acceptance còn cần Founder

Modal có49 mẫu; search/filter chọn đúng; ảnh rõ và đúng mẫu (đặc biệt J3/M3/B10/H2); cuộn nhanh không dồn49engine; đóng modal không còn capture; đổi bố cục/asset/mẫu rồi mở lại thấy ảnh mới; ESC/tab/focus/phone hợp lý. Source/typecheck không thay manual performance/Canvas QA.

## Triển khai hiện hành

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
