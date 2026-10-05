> **Cập nhật thực thi05/10/2026:** Founder đã duyệt và runtime đã tối ưu ở working tree. Xem [báo cáo implementation](client-performance-implementation-2026-10-05.md); các kết luận “chưa sửa/chờ review” phía dưới là snapshot điều tra, không phải trạng thái hiện tại. iPhone FPS/gallery actual QA vẫn pending; P3/P4 chỉ triển khai khi có số đo chứng minh cần.

# Client mobile: vì sao nhận sồi có thể giật và nên sửa thế nào

Ngày 05/10/2026 · Bản điều tra và phương án để Founder review · **Chưa sửa source game**.

Làng Phép Cộng đã được Founder manual test và xác nhận OK. Tài liệu phase đã ghi nghiệm thu đảo này. Vấn đề cần xử lý tiếp là độ mượt của client trên iPhone 12, nhất là đoạn nhận sồi; không cần làm lại nội dung đảo đã duyệt.

**Có những hướng tối ưu rõ ràng trong source. Tôi đề nghị sửa màn thưởng trước, sau đó xử lý lượng ảnh giữ trong bộ nhớ; chỉ giảm độ phân giải render nếu đo trên máy thật cho thấy cần.** Chưa có trace iPhone nên chưa kết luận một nguyên nhân duy nhất hay hứa tăng FPS bao nhiêu.

Codex trong phiên này không có công cụ Antigravity Interactive Artifact Plan native. Đây là tài liệu review tiếng Việt trong editor, có thể góp ý theo đoạn; không phải artifact native và chưa có trạng thái phê duyệt. Handoff để AI làm nằm riêng, Founder không cần đọc để hiểu phương án này.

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

## 2. Những gì source cho thấy

### A. Tia sáng ở rương bị phóng quá kích thước thiết kế

Code yêu cầu tia sáng cao **24–36px**, sau đó đặt scale bằng 0 để nảy lên. Nhưng đích tween lại là **scale 1**, tương đương cao **128px** theo texture thực. Có sáu tia sáng trong lần bung rương.

Đây là sai lệch xác nhận được từ source/ảnh, chưa phải chứng minh nó gây toàn bộ lag. Một tia ở 128px có diện tích bounding box khoảng **13–28 lần** so với cỡ24–36px dự định, nên tăng vùng phải vẽ/blend ngay lúc rương mở. Đề nghị cho tween trở về đúng scale24–36px. Bé vẫn thấy ánh sáng bung lên, rương mở và sồi bay, nhưng hiệu ứng gọn hơn.

### B. Điện thoại vẫn vẽ một Canvas lớn

Client cố định chiều cao canvas logic **1080px**, chiều rộng **1920–2560px** theo tỉ lệ màn hình, rồi thu nhỏ để vừa điện thoại. Mỗi frame tương ứng khoảng **2,07–2,76 triệu pixel** trước các layer; `FIT` giúp vừa màn hình, không tự giảm lượng pixel của canvas logic. Không có cơ sở nói code đang nhân thêm DPR3.

Khả năng việc vẽ nền lớn, rescale ảnh và nhiều lớp trong cùng frame gây áp lực trên Safari cần đo. Nếu đúng, thử backing render thấp hơn trên mobile trong khi giữ tọa độ layout, vùng chạm, cỡ chữ hiển thị và tỉ lệ art. **Không đổi toàn bộ thiết kế từ1080 xuống720 một cách máy móc**, vì nhiều màn dùng tọa độ cố định; không thu nhỏ chữ/hitbox để đổi lấy FPS. Giảm backing size cùng tỉ lệ xuống2/3 thì diện tích lý thuyết còn4/9, nhưng đó không phải lời hứa FPS tăng tương ứng.

### C. Có cơ chế dọn ảnh, nhưng chưa bao phủ ảnh Phase 3

Dự án đã có soft budget96MiB. Tuy nhiên danh sách được phép dọn chỉ nhận một số nền Phase1 và hai key map cũ; ảnh shared, actor và nền Phase3 không trở thành ứng viên dọn. Vì vậy budget có thể bị vượt mà vẫn không có ảnh đủ điều kiện giải phóng.

Một PNG nén nhỏ có thể chiếm nhiều bộ nhớ khi giải mã: sheet rương1254×1254 gần6MiB; atlas chữ số cũng gần6MiB; mỗi pose celebrate avatar gần6MiB. Preload màn thưởng còn khai báo nền Rừng cả khi dùng nền Cộng; boss Cộng khai báo cả nền path dù draw chọn sân tiệc. Đây là cơ hội thu hẹp pack đúng cảnh, đặc biệt lúc cold-load.

Kho shared có201 đường dẫn PNG duy nhất tồn tại, tổng RGBA lý thuyết khoảng964MiB. **Không có nghĩa game đang tải/giữ964MiB cùng lúc.** Con số chỉ cho thấy không thể coi mọi ảnh shared là cần giữ mãi khi dự án lớn dần. Cần đo texture đang resident theo từng chặng chơi và giải phóng nhóm không còn consumer.

### D. Nhiều việc nhỏ trùng vào đoạn nhận sồi

Màn thưởng có tối đa8 sồi đại diện, mỗi sồi dùng ba tween cho phóng, xoay và đường bay. Khi tới đích, code hủy/tạo lại container chữ số, nảy icon, tạo tia sáng và phát pop. Chỉ riêng8 sồi tối đa có24 tween được tạo trong chuỗi; đây là số nhỏ, không đủ để tự kết luận overload.

Đề nghị tái dùng một pool nhỏ cho sồi/tia sáng và giữ container số để đổi frame. Giữ rõ cảm giác sồi đi từ rương vào bộ đếm, tránh tạo/hủy vật thể ngay frame cao điểm. Chỉ gom tween khi đo thấy lợi ích, không làm mất nhịp dễ thương.

### E. Có thể “đơ” vì đang chờ, không chỉ vì FPS thấp

Các nút Tiếp tục/Chơi lại bị giấu đến khi chuỗi nhận sồi hoàn thành. Nếu callback bị gián đoạn thì bé thấy màn đứng và không có nút để đi tiếp. Chuyển scene còn chụp một canvas đầy đủ để giữ khung cũ rồi tạm khóa input tới frame đầu của scene mới; nhánh này chưa có deadline phục hồi tổng.

Resize ở màn thưởng hủy hết tween/timer, dựng lại cảnh và khởi động lại chuỗi nếu chưa kết thúc. Safari có thay đổi viewport khi thanh trình duyệt/xoay máy; cần trace để biết có resize lặp trong lần Founder gặp lag hay không. Không khẳng định mỗi viewport event đều gây rebuild.

Đề nghị giữ một trạng thái chuỗi nhận sồi có completion chỉ chạy một lần, không bắt đầu lại vì resize nhỏ, và có lối phục hồi hữu hạn để hiện đúng tổng/nút khi animation bị ngắt. **Tổng phần thưởng đã ghi theo tiến độ vẫn là nguồn chuẩn**; tối ưu chỉ thay cách trình diễn, không tự trao thêm sồi.

### F. Không nên bắt đầu bằng đổi engine hay thay toàn bộ âm thanh

Engine đã chia vendor chunk; build đã nén lossless PNG sang WebP khi nhỏ hơn và giữ kích thước ảnh. Những phần này hữu ích cho tải trang nhưng chưa giải quyết bộ nhớ giải mã hoặc vẽ từng frame. Pop/fanfare hiện tổng hợp âm bằng WebAudio và có disconnect node; không thấy việc tải MP3/TTS trong vòng bay sồi. Audio vẫn cần so sánh bật/tắt lúc đo, nhưng hiện có ít bằng chứng hơn các điểm trên.

## 3. Thứ tự tôi đề nghị triển khai

| Gói | Bé thấy gì sau sửa | Công việc chính và gate |
|---|---|---|
| 0 — Có baseline đáng tin | Chưa đổi trải nghiệm | Sửa mock test; đo riêng vào màn, mở rương, bay sồi, hiện nút trên iPhone12 bằng cùng bản test. Không dùng typecheck/Lighthouse score thay FPS gameplay |
| 1 — Sửa màn thưởng | Rương vẫn nảy, ánh sáng vừa cỡ, sồi bay vào số, nút hiện ổn định | Sửa scale; pool nhỏ; cập nhật bộ đếm tại chỗ; completion/deadline an toàn; giữ trạng thái khi resize. Founder kiểm normal/reduced motion và0/1/3/30sồi |
| 2 — Giảm ảnh giữ trong RAM | Art và cách chơi giữ nguyên | Pack đúng cảnh; texture ownership theo consumer thật; dọn ảnh không còn dùng, bảo vệ scene đang chạy/pause/loading/preview. Chạy lâu không tích lũy ảnh vô hạn |
| 3 — Render mobile thích ứng, nếu trace cần | Độ mượt tăng mà chữ/nút vẫn dễ đọc | Thử backing size thấp hơn, giữ layout/hitbox; kiểm các màn đã nghiệm thu và desktop. Chỉ giữ phương án khi số đo cải thiện và Founder duyệt chất lượng hình |
| 4 — Các điểm phụ có số đo | Vào game/chuyển màn ổn hơn | Lazy scene loading, audio, lưu lịch sử hoặc offline warming chỉ tối ưu khi trace chỉ đúng nút thắt |

Không cần asset mới cho gói1. Nếu cần derivative giảm kích thước ảnh ở gói2/3, phải chốt cách tạo theo luật art hiện hành, giữ canonical identity/frame/pivot và không xử lý pixel mockup. Không tự giảm toàn bộ asset hay chuyển WebGL, nâng Phaser/dependency.

## 4. Tiêu chí để Founder nhận bản sửa

Mục tiêu đề nghị, **chưa phải kết quả đạt được**: iPhone12 hướng tới60FPS ở đoạn bay sồi (mỗi frame khoảng16,7ms); frame interval P95 không quá25ms và tỉ lệ frame trên50ms dưới1% trong các lượt đo tương đương. Báo cả median/range của ít nhất3 lượt, cold-load tách riêng warm-load; không trộn thời gian tab ẩn/pause vào kết quả.

Founder chơi liên tiếp khoảng15–20phút: nhận sồi thường/replay, boss thưởng30sồi, boss Cộng/popup lần đầu nếu có hồ sơ phù hợp, về map/đổi màn, xoay máy và vào lại sau background. Nút không kẹt, số cuối khớp wallet, không trao quà trùng; đúng avatar; tiếng bật/tắt và reduced motion hoạt động; chữ/nút vẫn dễ đọc/chạm. Texture sau các vòng tương đương cần ổn định thay vì tăng mãi;96MiB là soft target ban đầu, không phải bảo đảm Safari luôn an toàn.

Gói đo sẽ làm để Founder chỉ cần mở/chơi bình thường; AI phân tích dữ liệu không nhạy cảm. Nếu Founder cho phép công cụ browser ở lượt thực thi thì mới dùng; Chrome giả lập chỉ bổ trợ, iPhone/Safari thật quyết định nghiệm thu mobile.

Mọi thay đổi runtime/asset/font/default phải đi cùng preview Admin, kiểm published blueprint/revision/placement có liên quan và gallery invalidation. Khi chưa được phép capture, ảnh mới ghi pending; không tuyên bố đã sửa thumbnail/R2. Không cần thay nội dung câu hỏi chỉ để tối ưu animation.

## 5. Skill bổ sung và nguồn tham khảo

Đã cài [performance của Addy Osmani](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00/skills/performance), commit cố định `afa8da942115f2961fdbfa80807ea0b232ff6c00`, MIT, **2.879 sao** tại GitHub API ngày05/10/2026. Bản Codex cá nhân dùng được từ lượt tiếp theo; bản workspace cũng đã lưu để AI thực thi sau này. Số sao là tín hiệu cộng đồng; repo tự ghi là unofficial và không chuyên Phaser. Dùng cùng profiler nội bộ, không thay luật dự án.

Hướng dùng ảnh đúng kích thước và tránh rescale trong mỗi frame tham khảo [MDN Optimizing canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas); cách xem JavaScript/layout/rendering theo thời gian tham khảo [WebKit Timelines](https://webkit.org/web-inspector/timelines-tab/). Đây là cơ sở thiết kế phép đo; nguyên nhân trong game phải được trace thực xác minh.

[Evidence kích thước ảnh và hash source](client-performance-evidence-2026-10-05.json) · [Handoff riêng cho AI](client-performance-ai-handoff-2026-10-05.md). **Gate tiếp theo: Founder review phương án; chưa triển khai tối ưu trong lượt điều tra này.**
