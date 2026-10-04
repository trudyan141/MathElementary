# Báo cáo đề xuất: mở game toàn màn hình trên iPhone và Android

Ngày: 04/10/2026. Founder đã duyệt triển khai theo phản hồi ở §11. Trạng thái hiện tại: **source implemented-awaiting-Founder-QA**; xem bàn giao §12. Các phần đề xuất bên dưới giữ để truy vết quyết định.

Phạm vi: cách mở Game Client từ link chia sẻ, fullscreen, PWA và vùng hiển thị an toàn; áp dụng chung Phase 1/3. Báo cáo dựa trên source hiện tại và tài liệu nền tảng, chưa kiểm thử điện thoại hoặc bản production. Không thay đổi gameplay, phạm vi đảo hay trạng thái nghiệm thu.

Môi trường không cung cấp công cụ Antigravity Interactive Artifact Plan native. Đây là tài liệu Markdown để review; không phải artifact có tính năng RequestFeedback/UserFacing native.

## 1. Kết luận cần chốt trước

**Không có giải pháp web phổ quát bảo đảm chỉ mở một link là tự ẩn thanh URL trên mọi iPhone, Android và mọi trình duyệt nhúng.**

Android với trình duyệt hỗ trợ có thể vào fullscreen sau một thao tác bấm Chơi. Với iPhone Safari, không nên xây cam kết sản phẩm dựa trên fullscreen cho toàn bộ Canvas: yêu cầu hỗ trợ API cho phần tử thông thường vẫn đang mở trong WebKit; fullscreen video không thay thế được game tương tác. [Theo dõi chính thức WebKit](https://bugs.webkit.org/show_bug.cgi?id=206854).

**Đề xuất cập nhật theo phản hồi Founder: chơi ngay từ link; xoay ngang; fullscreen khi có hỗ trợ; iPhone Safari có hướng dẫn Ẩn thanh công cụ khi cần.** Không mời cài trước khi được trải nghiệm. Xem §11 về ý tưởng bấm nút rồi xoay ngang và thao tác Safari không cần cài app.

PWA giữ vai trò tùy chọn sau khi đã chơi: thêm biểu tượng một lần rồi mở từ biểu tượng để có cửa sổ web app không có thanh URL. Không cần phát hành app lên store. [Hướng dẫn Apple](https://support.apple.com/en-vn/guide/iphone/iphea86e5236/ios).

Nếu yêu cầu là “không thêm biểu tượng, không cài gì, không thao tác bổ sung mà mọi máy đều không có thanh URL”, yêu cầu đó không khả thi bằng code website hiện nay. Nếu chấp nhận cài app, có thể cân nhắc đóng gói native ở giai đoạn sau.

## 2. Ba ý nghĩa khác nhau của “fullscreen”

| Mục tiêu | Có thể làm gì? | Giới hạn cần hiểu |
|---|---|---|
| Canvas lấp đầy vùng trang web | CSS viewport + Phaser resize | Thanh địa chỉ vẫn thuộc trình duyệt |
| Không còn thanh URL và toolbar trình duyệt | Fullscreen API được chấp nhận, hoặc mở dưới dạng web app từ Màn hình chính | Tab mở từ link và web app là hai ngữ cảnh khác nhau |
| Toàn màn hình, kể cả ẩn đồng hồ/pin/thanh cử chỉ hệ thống | Tùy nền tảng và chế độ hiển thị | Web không được cam kết ẩn mọi thành phần hệ điều hành |

Tiêu chí chính đề xuất: **không có thanh địa chỉ khi mở bằng biểu tượng web app; khi mở bằng browser thì tận dụng fullscreen nếu được hỗ trợ, còn lại vẫn chơi được**. Status bar hoặc home indicator của hệ điều hành cần kiểm máy thật, không đánh đồng chúng với URL bar. WebKit có ghi nhận lỗi status bar trong Home Screen web app theo phiên bản iOS. [Theo dõi WebKit](https://bugs.webkit.org/show_bug.cgi?id=301994).

## 3. Kiểm tra source: dự án đã có gì và thiếu gì?

### Đã có nền tảng PWA, không phải làm lại từ đầu

| Vị trí source | Phát hiện | Ý nghĩa |
|---|---|---|
| `apps/game/public/manifest.webmanifest` | `display: standalone`, `orientation: landscape`, `start_url: /`, `scope: /` | Đã định hướng mở dạng web app; manifest không ép tab browser thành fullscreen |
| `apps/game/index.html` | Meta web-app-capable cho mobile/Apple, `viewport-fit=cover`, `100dvh`, `100dvw` | Có nền tảng hiển thị mobile; CSS không có quyền ẩn chrome trình duyệt |
| `apps/game/asset-optimization-plugin.mjs:74–103` | Build tạo icon 180/192/512, apple-touch-icon và ghi lại manifest | Không kết luận thiếu icon chỉ từ manifest nguồn có ảnh Nene 1024; production output được plugin biến đổi |
| `apps/game/src/services/offline.ts` và `offline-cache-plugin.mjs` | Đăng ký `/sw.js` ở production; worker sinh lúc build, cache shell/assets | Không cần cài thêm thư viện PWA chỉ để có service worker; không có `public/sw.js` là đúng với pipeline này |
| `apps/game/src/main.ts` | Phaser FIT, chiều cao logic 1080, chiều rộng 1920–2560; nghe resize/orientation/fullscreen | Cần giữ cơ chế resize nhất quán, tránh khởi tạo lại game |

### Những điểm nên sửa sau khi duyệt

1. **Fullscreen được đăng ký ở ba điểm:** script trong HTML; `setupMobileFullscreen()` khi nạp module; `setupMobileFullscreen(game)` khi tạo game. Các điểm đều gắn listener global, có thể phát nhiều yêu cầu cho một thao tác.
2. **Thử fullscreen ngay lúc tải và qua timer khi xoay máy:** không phải đường đảm bảo có quyền kích hoạt của người dùng. Tăng số lần thử không bổ sung API mà iPhone thiếu. Fullscreen có điều kiện về hỗ trợ, quyền và user activation theo chuẩn; hướng triển khai ổn định là gọi trực tiếp từ hành động rõ ràng của người chơi. [Fullscreen Standard](https://fullscreen.spec.whatwg.org/).
3. **Có mẹo cuộn `scrollTo(0,1)` rồi về 0**, trong khi trang khóa overflow. Không có bảo đảm ẩn thanh URL; nên bỏ để tránh dao động viewport. Google cũng mô tả cách auto-hide bằng scroll là hack không đáng tin cậy. [Google: Fullscreen experiences](https://web.dev/articles/fullscreen).
4. **`isFullscreen()` chỉ kiểm tra phần tử fullscreen:** chưa nhận diện cửa sổ standalone. Web app có thể đang không có URL bar nhưng `document.fullscreenElement` vẫn rỗng; hai trạng thái cần tách riêng.
5. **Chưa tìm thấy luồng cài đặt trong source đã kiểm:** không có `beforeinstallprompt`, `appinstalled`, `display-mode` hoặc `navigator.standalone` trong `apps/game/src`. Người nhận link chưa được dẫn qua bước quan trọng trên iPhone.
6. **Chưa thấy xử lý `safe-area-inset-*` / `visualViewport` trong source đã tìm:** cần kiểm toán vùng tương tác sát tai thỏ, thanh cử chỉ, và thay đổi chiều cao browser. Đây là rủi ro bố cục, chưa phải kết luận lỗi đã tái hiện trên máy.
7. **Nút Chơi có tween 300ms rồi mới gọi `handleStartGame()`:** nếu bổ sung fullscreen, phải gọi ngay trong `pointerup`, trước tween callback hoặc tác vụ mạng. Không đặt yêu cầu fullscreen vào cuối animation.

Các phát hiện trên xác nhận cấu trúc source local. Chưa biết bản đang deploy có cùng revision, header hoặc cache với source này hay không.

## 4. So sánh phương án

| Phương án | iPhone | Android | Công sức tương đối | Đánh giá |
|---|---|---|---|---|
| Chỉ tăng CSS chiều cao, thêm meta, cuộn để giấu URL | Không bảo đảm | Không bảo đảm | Thấp | Không giải quyết đúng yêu cầu |
| Fullscreen API lúc bấm Chơi | Không bảo đảm fullscreen Canvas trong Safari iPhone | Phù hợp với browser hỗ trợ và cho phép | Thấp–vừa | Nên có cho chơi nhanh |
| Safari Ẩn thanh công cụ | Người dùng thao tác trong menu Safari; không cài app | Không dùng chung menu này | Thấp–vừa | **Trợ giúp đề xuất cho lần chơi đầu trên Safari** |
| PWA/Home Screen web app | Thêm vào Màn hình chính rồi mở biểu tượng | Cài web app hoặc thêm theo menu browser | Vừa, tận dụng phần đã có | Tùy chọn sau khi đã trải nghiệm |
| App đóng gói bằng Capacitor | Cài app iOS | Cài app Android | Cao hơn: hai nền tảng, phân phối, đăng nhập, cập nhật | Chỉ nên làm khi có nhu cầu app rõ ràng |
| Trusted Web Activity | Không giải quyết iPhone | App Android hiển thị nội dung web, có xác minh domain | Vừa–cao | Không phải đáp án chung hai hệ điều hành |

Capacitor cho phép dùng mã web trong ứng dụng iOS/Android; vẫn cần một dự án phát hành app và kiểm tích hợp. TWA là hướng riêng Android, không biến link thành app iPhone. [Capacitor](https://capacitorjs.com/docs), [Chrome TWA](https://developer.chrome.com/docs/android/trusted-web-activity).

Không đề xuất biến Canvas thành video fullscreen: game cần giữ chạm/kéo thả và lớp điều khiển tương tác. Không đề xuất hướng dẫn bật experimental flags hoặc cài cấu hình thiết bị cho phụ huynh.

## 5. Trải nghiệm khi Founder chia sẻ một link

### Android mở bằng Chrome

1. Phụ huynh mở link HTTPS, tới loading 00C rồi landing 00A.
2. Bé bấm Chơi; handler yêu cầu fullscreen ngay, sau đó tiếp tục animation và luồng vào game.
3. Nếu thành công, thanh trình duyệt biến mất. Nếu bị từ chối, game tiếp tục ở vùng hiển thị hiện có; không spinner vô hạn, không crash.
4. Khu vực dành cho phụ huynh có lựa chọn thêm game ra Màn hình chính. Chỉ bật nút cài trực tiếp khi browser đã cung cấp sự kiện cài; nếu chưa có thì hướng dẫn menu.
5. Lần sau mở biểu tượng để vào game. Không coi “người dùng đã chấp nhận prompt” là bằng chứng mọi thiết bị đã mở đúng chế độ; kiểm tra display mode khi launch.

Chrome có điều kiện HTTPS, manifest và mức tương tác trước khi hiện lời mời cài; không hứa prompt xuất hiện ngay lượt truy cập đầu. [Google: tiêu chí cài đặt](https://web.dev/articles/install-criteria).

### iPhone mở bằng Safari

1. Mở link; nếu máy dọc thì nhắc xoay ngang. Không chặn bằng lời mời cài.
2. Bấm **Chơi** để trải nghiệm ngay. Nếu cần thêm diện tích, trợ giúp tùy chọn chỉ cách dùng menu Safari → **Ẩn thanh công cụ**. Không hứa nút Chơi tự ẩn được URL trên iPhone.
3. Sau khi chơi xong một màn hoặc khi phụ huynh chủ động mở trợ giúp, mới có lựa chọn lưu game ra Màn hình chính. Hướng dẫn: mở menu Chia sẻ → Thêm vào Màn hình chính → bật “Mở dưới dạng ứng dụng web” nếu máy có tùy chọn → Thêm → trở về Home và bấm biểu tượng game.
4. Khi mở từ biểu tượng, không hiện lại hướng dẫn cài. Bé xoay ngang và chơi.

Vị trí menu phụ thuộc bố cục Safari. iOS 26 cho phép chọn mở web app khi thêm vào Home; giữ meta/manifest cho tương thích phiên bản cũ. Không tạo nút giả hứa tự cài trên iPhone. [Apple hướng dẫn](https://support.apple.com/en-vn/guide/iphone/iphea86e5236/ios), [WebKit Safari 26](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/).

**Đã thêm biểu tượng không có nghĩa lần sau bấm link trong tin nhắn sẽ tự chuyển sang web app.** Hướng dẫn sử dụng cần nói rõ mở bằng biểu tượng. Đăng nhập hoặc đi sang domain ngoài cũng có thể rời cửa sổ game; phải kiểm đường quay lại.

### Link mở bên trong Zalo, Messenger, Facebook hoặc app khác

Không giả định browser nhúng có đầy đủ fullscreen/cài PWA. Đề xuất hiển thị trợ giúp “Mở bằng Safari/Chrome” và phương án sao chép link khi cần. Tên app trong user agent chỉ là gợi ý; không dùng nó làm điều kiện chặn chơi. Không hứa nút website có thể ép mọi app bên ngoài mở browser mặc định.

Luồng dự phòng: phụ huynh dùng menu của app → mở trình duyệt ngoài; nếu không có, sao chép link sang Safari/Chrome. Sau đó theo luồng tương ứng ở trên. Hành vi từng app phải được Founder kiểm máy thật.

### Người đã mở bằng biểu tượng

Vào game trực tiếp, không lặp prompt cài hoặc ép fullscreen ở mọi lần chạm. Mở khóa âm thanh vẫn đi theo tương tác của bé. Chuyển app, quay lại, đổi hướng màn hình chỉ cập nhật trạng thái/vùng vẽ, không tự reset ván chơi.

## 6. Cách triển khai đề xuất

### Gói A — Hợp nhất fullscreen và nhận diện chế độ mở

- Một service quản lý duy nhất, thiết lập một lần và cleanup khi destroy.
- Phân biệt: tab browser; đang fullscreen qua API; đang mở standalone/fullscreen theo manifest; browser không hỗ trợ hoặc từ chối.
- Kiểm `document.fullscreenEnabled`, hàm thực tế, `matchMedia('(display-mode: standalone)')`, `matchMedia('(display-mode: fullscreen)')`, và `navigator.standalone` làm fallback Apple. Không suy hỗ trợ chỉ từ tên thiết bị.
- Gọi API từ `pointerup` nút Chơi hoặc nút bật lại fullscreen; xử lý promise/rejection. Giữ việc mở khóa audio ngay trong gesture, không chuyển nó ra sau chuỗi await fullscreen.
- Khi người dùng thoát fullscreen, cho tiếp tục chơi và chủ động bật lại; không giành màn hình lại ở mọi lần chạm.
- Desktop giữ hành vi hiện tại. Admin preview không bị tự phóng fullscreen.

### Gói B — Hoàn thiện trải nghiệm PWA

- Giữ pipeline icon hiện có; kiểm manifest và apple-touch-icon trong output thực tế. Chỉ bổ sung asset nếu kiểm thấy thiếu hoặc sai.
- Đề xuất `display: fullscreen` để ưu tiên cho Android, chấp nhận fallback standalone. iPhone vẫn nghiệm thu theo tiêu chí không có URL bar, không dựa vào chuỗi cấu hình để hứa ẩn status bar.
- Xác định `id` ổn định, `start_url`, `scope` trên domain game thực tế; không đổi mù quáng identity PWA đang được người dùng cài.
- Cài đặt và hướng dẫn là state trợ giúp phụ huynh ở landing/family, dùng Canvas/asset canonical Chibi. Không dựng dashboard HTML vào gameplay.
- Ghi nhớ đã đóng hướng dẫn để tránh nhắc liên tục. Không dùng một flag localStorage để khẳng định app đã cài; trạng thái quan trọng là cách cửa sổ hiện tại đang mở.
- Không phụ thuộc service worker mới để ẩn URL. Giữ chiến lược worker đang có, không force activate/reload giữa lượt chơi. Kiểm cache manifest/icon sau khi phát hành.

### Gói C — Responsive, safe area và hướng dẫn khi máy dọc

- Giữ tỉ lệ nhân vật/đồ vật; không stretch Canvas hoặc background để lấp mọi pixel. Nếu aspect ratio nằm ngoài phạm vi thiết kế, ưu tiên đủ nội dung hơn crop đáp án.
- Đọc kích thước vùng hiển thị thực tế, cân nhắc `visualViewport` và gom cập nhật resize vào cùng một luồng. Kiểm pointer mapping sau resize/fullscreen.
- Đưa vùng tai thỏ/home indicator vào tính toán layout. Không tự thay công thức close button toàn dự án; kiểm nút tại tọa độ chuẩn và báo Founder nếu máy cụ thể có xung đột.
- Giữ gameplay ngang và state nhắc xoay. `orientation: landscape` không phải bảo đảm khóa hướng trên mọi browser.
- Overlay portrait hiện có z-index rất cao: trợ giúp cài đặt phải xem được khi máy đang dọc, không bị overlay che. Đề xuất state trợ giúp Canvas dành cho phụ huynh được ưu tiên trước rotate-state; trở về chơi mới yêu cầu xoay ngang.

### Gói D — Phiên đăng nhập và dữ liệu

- Kiểm Google OAuth từ Home Screen app và đường quay lại. Không giả định cookie/localStorage/IndexedDB được chia sẻ hoàn toàn giữa tab browser, browser nhúng và web app.
- Cho trải nghiệm trước; khi người đã chơi chọn thêm biểu tượng, kiểm khả năng giữ/đồng bộ tiến độ khách vào cùng tài khoản. Không cam kết chuyển dữ liệu local tự động hoặc buộc cài trước để tránh bài toán đồng bộ.
- Không cache API/auth riêng tư vào public cache. Giữ offline/đồng bộ hiện có; PWA không tự bảo đảm mọi nội dung đều offline.

## 7. Màn hình, asset và phạm vi tác động

| Màn/view | Đề xuất thay đổi | Điều kiện giữ nguyên |
|---|---|---|
| 00C loading | Nhận kích thước đúng khi browser đổi vùng nhìn | Không đợi cài PWA mới tải hoặc ready giả |
| 00A landing | Bấm Chơi gọi fullscreen đúng gesture; trợ giúp mở toàn màn hình cho phụ huynh | Giữ art/animation canonical |
| 00B đăng nhập | Kiểm đi-về OAuth từ standalone | Không thay provider hoặc tài khoản |
| 01 chọn nhân vật | Kiểm resize và quay lại sau login | Giữ chosenAvatarId, không reset hồ sơ |
| 02 overview/path của tất cả đảo | Cùng viewport/safe area từ shell | Giữ map, progression, virtual panel recycling |
| Toàn bộ gameplay và khen thưởng | Kiểm đáp án, drag, close/pause khi vào/ra fullscreen | Không thay toán, mechanic, replay, điểm hoặc avatar |
| Family/help và portrait-state | Bổ sung hướng dẫn cài, mở browser ngoài, lựa chọn đóng | Phụ huynh đọc hướng dẫn; bé không bị bắt đọc để chơi |
| Admin gallery/preview | Kiểm không bị fullscreen ngoài ý muốn | Nếu layout/render đổi: invalidate và chụp lại thumbnail theo contract |

Không cần làm riêng sáu phiên bản fullscreen cho sáu đảo. Đây là cơ chế dùng chung của vỏ game. Reuse Nene, bảng gỗ, close và các control phù hợp trong shared registry; trước implementation sẽ kiểm asset cho hướng dẫn. Nếu thiếu hình minh họa thao tác điện thoại, lập prompt/generate độc lập theo rule, không crop mockup. Bản báo cáo chưa sinh asset mới.

## 8. Thứ tự làm và tiêu chí nghiệm thu

1. Founder duyệt luồng chơi ngay → xoay ngang → fullscreen nếu hỗ trợ / trợ giúp ẩn toolbar Safari; PWA là tùy chọn sau trải nghiệm. Chốt mức bảo đảm chấp nhận được theo §11.
2. Làm Gói A trước, kiểm logic và kiểm build; tiếp Gói B trên landing/help với assets được review.
3. Hoàn thiện Gói C/D, bàn giao bản HTTPS để Founder kiểm thiết bị. Dev HTTP qua IP LAN không đại diện đầy đủ PWA production.
4. Founder kiểm trên thiết bị thật; sửa lỗi phát hiện, ghi lại model máy, OS/browser, cách mở và revision. Không đánh dấu đạt chỉ bằng typecheck.
5. Đồng bộ tài liệu hướng dẫn rồi mới phát hành theo lệnh Founder. Có thể rollback code UI/fullscreen nhưng phải giữ dữ liệu và tránh xóa bừa cache/IndexedDB của bé.

| Ca kiểm thủ công | Kết quả cần đạt |
|---|---|
| iPhone Safari mở link trực tiếp | Chơi được; hướng dẫn đúng; không tuyên bố đã fullscreen nếu URL còn đó |
| iPhone mở bằng Home Screen | Không URL bar; hướng dẫn không lặp; xoay ngang, notch và close/pause dùng được |
| Android Chrome mở link → Chơi | Fullscreen nếu được cấp; thất bại vẫn tiếp tục chơi |
| Android mở biểu tượng cài | Chạy chế độ app phù hợp; có đường quay về/thoát trong game |
| Zalo/Messenger/Facebook trên mỗi OS được chọn kiểm | Hướng dẫn mở browser ngoài khả dụng, không vòng lặp chuyển hướng |
| Từ chối/đóng lời mời cài | Chơi tiếp, không nhắc mỗi câu hoặc mỗi lần chạm |
| Thoát fullscreen, đổi app, khóa/mở máy, xoay | Ván chơi và điểm không reset; touch không lệch; audio phục hồi theo gesture |
| Đăng nhập Google và mở lại icon | Về đúng hồ sơ; không mất dữ liệu đã đồng bộ |
| Bản đã có worker cũ → cập nhật | Không trộn shell/assets, không reload giữa câu |
| Desktop và Admin preview | Không bị đổi hành vi fullscreen; ảnh gallery cập nhật nếu render bị ảnh hưởng |

Tối thiểu nên có iPhone có tai thỏ/Dynamic Island, một phiên bản iOS cũ còn trong phạm vi hỗ trợ, Android Chrome và máy Samsung nếu có người dùng nhóm này. Phiên bản hỗ trợ cuối cùng chốt theo thiết bị thực tế của Founder; không ghi “mọi máy 100%” khi chưa có ma trận QA.

## 9. File dự kiến sửa và chi phí

| Nhóm | File dự kiến |
|---|---|
| Fullscreen/viewport | `apps/game/src/services/mobileFullscreen.ts`, `apps/game/src/main.ts`, `apps/game/index.html` |
| Hướng dẫn và hành động | `apps/game/src/scenes/HomeLandingScene.ts`, state trợ giúp phụ huynh và service install/display-mode nếu cần |
| PWA output | `apps/game/public/manifest.webmanifest`; chỉ sửa `asset-optimization-plugin.mjs` / `offline-cache-plugin.mjs` khi kiểm thấy cần |
| Quy chuẩn/QA | Screen flow/inventory/package liên quan và gallery visual revision khi có thay đổi render |
| Hướng dẫn vận hành | `README.md`, `SETUP_AND_DEPLOYMENT.md`; đồng bộ ghi chú cấu hình mẫu theo rule khi triển khai |

Ước lượng lập kế hoạch: Gói A khoảng 0,5–1 ngày; B khoảng 1–2 ngày; C/D và sửa lỗi thiết bị khoảng 1–2 ngày. Tổng khoảng **2,5–5 ngày công**, phụ thuộc art trợ giúp và khả năng có máy test; chưa tính chờ Founder review. Đây là ước lượng, không phải cam kết lịch. App native cần lập scope riêng sau thử nghiệm đóng gói, không gộp vào con số này.

Phương án đề xuất không dự kiến cần dịch vụ trả phí, API key, biến ENV hay thư viện mới. Tận dụng host HTTPS và code hiện tại. Lượt implementation phải tuân thủ cập nhật README/SETUP/cấu hình mẫu của repo mà không đọc bí mật; nếu không có ENV mới, ghi rõ điều đó. Lượt báo cáo này không đọc/sửa file ENV và không đổi cấu hình triển khai.

## 10. Những lựa chọn để Founder phản hồi

1. **Phương án:** đề xuất chơi ngay + fullscreen theo khả năng + trợ giúp ẩn toolbar Safari; PWA/native là các lựa chọn bổ sung.
2. **Thao tác trên iPhone:** xoay ngang để chơi; khi cần, người dùng ẩn toolbar bằng menu Safari. PWA chỉ gợi ý sau khi đã trải nghiệm.
3. **Lời nhắc:** lần mở đầu chỉ hướng dẫn xoay; trợ giúp mở rộng vùng chơi là tùy chọn, đóng được. Không chặn bé bằng cài đặt.
4. **Tiêu chí thành công:** không URL bar ở Home Screen app và browser hỗ trợ fullscreen; các máy còn lại không mất nội dung/đáp án và có hướng dẫn đúng. Không cam kết giấu toàn bộ UI hệ điều hành.

**Bàn giao lượt này:** chỉ tạo báo cáo đề xuất này; chưa sửa code, chưa cài dependency, chưa chạy browser/mobile test, chưa commit/push/deploy. Bước tiếp theo là phản hồi của Founder về phương án trước khi triển khai.

## 11. Phản hồi Founder: có thể bấm nút rồi vừa xoay vừa fullscreen không?

**Trả lời trực tiếp: có thể dùng xoay ngang + nút Chơi làm luồng vào game, nhưng thao tác đó không mở khóa Fullscreen API còn thiếu trên iPhone Safari.** Có user gesture và có API được hỗ trợ là hai điều kiện khác nhau. Chuẩn fullscreen có đề cập thay đổi hướng do người dùng, nhưng không bắt một trình duyệt chưa hỗ trợ fullscreen Canvas phải thực hiện. [Fullscreen Standard](https://fullscreen.spec.whatwg.org/), [yêu cầu hỗ trợ iPhone trong WebKit](https://bugs.webkit.org/show_bug.cgi?id=206854).

Không thiết kế chuỗi “bấm khi dọc → đợi xoay → timer gọi fullscreen” làm bảo đảm. Với Android có hỗ trợ, đơn giản hơn là xoay ngang xong rồi bấm Chơi, gọi API trực tiếp trong handler. Nếu API hoặc khóa hướng không được cấp thì vẫn chơi, không mắc kẹt ở màn chờ.

### Cách khác trên Safari không cần thêm vào Màn hình chính

Apple hướng dẫn người dùng mở **menu Trang của Safari → Ẩn thanh công cụ / Hide Toolbar**; một số phiên bản có thêm menu ba chấm. Đây là thao tác của trình duyệt, không phải nút do game tạo. Thanh có thể hiện lại khi chạm dưới màn hình. [Hướng dẫn Apple về điều khiển hiển thị Safari](https://support.apple.com/en-au/guide/iphone/iphb3100d149/ios).

Đề xuất luồng cụ thể:

1. Link mở ở máy dọc: hiện hình hướng dẫn xoay; nếu máy đang khóa xoay thì có trợ giúp ngắn, không bắt game tự đổi hướng vật lý.
2. Máy đã ngang: hiện nút Chơi, vào game ngay; không popup cài đặt.
3. Android hỗ trợ: bấm Chơi yêu cầu fullscreen. Safari iPhone: game dùng vùng nhìn hiện có.
4. Trợ giúp tùy chọn “Mở rộng màn hình” trên iPhone chỉ cách mở menu Safari và ẩn toolbar. Cho bỏ qua; không khóa gameplay chờ thao tác này.
5. Khi viewport thực sự đổi, resize Canvas và cập nhật hitbox; không đánh dấu fullscreen thành công chỉ vì điện thoại đã ngang hoặc chiều cao tăng.
6. Sau màn đầu, có thể gợi ý phụ huynh lưu game nếu thích; không tự bật prompt trong lúc bé trả lời.

### Vuốt để Safari tự thu gọn thanh địa chỉ

Có thể nghiên cứu một vùng hướng dẫn cho phép cuộn thật trước game để Safari tự thu gọn toolbar, nhưng chỉ xem là thử nghiệm. Source hiện khóa overflow; muốn thử phải xử lý khác với thao tác kéo đồ vật trong Canvas. Thanh có thể trở lại, thiết bị có thể vẫn giữ một phần chrome, không có API khóa trạng thái ẩn. Không đưa cách này vào tiêu chí bắt buộc hoặc tuyên bố đã chạy ổn khi chưa Founder kiểm.

**Ưu tiên mới:** làm tốt lần chơi đầu trong browser, kiểm cách Safari ẩn toolbar thủ công; không đặt cài PWA thành điều kiện bắt đầu. Giới hạn còn lại là không thể tự động hóa việc ẩn URL trên mọi iPhone/browser nhúng bằng một nút trong website.

Bổ sung QA: Safari ở ngang → Hide Toolbar → chạm/kéo sát mép → toolbar hiện lại → tiếp tục chơi; thử xoay ngược/dọc/ngang và có khóa xoay. Nếu thao tác ẩn gây mất ổn định ở phiên bản cụ thể, giữ chế độ browser bình thường và nội dung luôn nằm trong vùng nhìn an toàn.

## 12. Bàn giao implementation — 04/10/2026

Founder đã cho phép thực hiện plan sau khi điều chỉnh ưu tiên chơi trước. Source hoàn tất gói mobile; **chưa nghiệm thu trên điện thoại và chưa phát hành**. Giữ nội dung review ở các mục trước, không đánh dấu các ca manual chưa thực hiện là đạt.

### Hành vi hiện có

- Nút Chơi00A mở khóa audio và yêu cầu fullscreen trực tiếp trong pointerup, trước tween300ms. Browser không hỗ trợ/từ chối vẫn tiếp tục vào game. Desktop, iframe và Admin preview bị loại khỏi yêu cầu fullscreen.
- Bỏ script bắt mọi lần chạm trong HTML; bỏ yêu cầu lúc load/xoay và mẹo scrollTo. Service cài một lần, có cleanup; thoát fullscreen không bị ép trở lại bởi lần chạm tiếp theo.
- Nút MỞ RỘNG MÀN HÌNH chỉ hiện trên mobile tại00A,08 và18. Helper Canvas dùng asset chuẩn, hai trang mở rộng/lưu game; tự pause đúng owner và khôi phục input/keyboard/state khi đóng. Nếu mở từ pause menu, đóng help chỉ trở lại pause menu; gameplay tiếp tục nghỉ.
- iPhone: hướng dẫn Safari menu Trang → Ẩn thanh công cụ; không có nút giả tự ẩn Safari. Browser nhúng được gợi ý mở trình duyệt ngoài hoặc sao chép link. Sao chép canonical link gốc, bỏ query auth/session.
- Android: nút fullscreen chủ động trong help; THÊM GAME chỉ khi đã nhận beforeinstallprompt. Không gọi prompt khi tải trang/mở help/mở trang LƯU GAME. Lựa chọn lưu game nằm trong trợ giúp chủ động, không có popup trước khi chơi.
- Standalone và API fullscreen được nhận diện riêng. App đã mở từ biểu tượng không bị nhắc thêm lần nữa; chỉ display mode thực tế quyết định trạng thái, không dùng flag localStorage giả định đã cài.
- CSS shell dành chỗ cho safe-area. Game đo đúng parent box, cập nhật từ visualViewport resize/scroll, resize/orientation/fullscreen/pageshow và gom bằng animation frame. Refresh scale cả khi logical size không đổi để pointer mapping theo CSS bounds mới.
- Helper đang mở có layout dọc và ưu tiên trên rotate overlay. Đóng help trả gameplay về hợp đồng ngang/rotate-state. Không restart lesson để resize. Hình/text/buttons của helper reflow theo hướng; fallback thiếu art có retry và quay lại.
- Manifest ưu tiên fullscreen, id/start_url/scope `/`; giữ pipeline icon180/192/512, worker/cache và API/auth hiện có. Không force worker takeover hoặc reload giữa ván.

### File đã sửa trong gói này

| Nhóm | File |
|---|---|
| Shell | `apps/game/index.html`, `apps/game/src/main.ts` |
| Services | `apps/game/src/services/mobileFullscreen.ts`, mới `mobileViewport.ts` |
| Canvas help | mới `apps/game/src/scenes/MobileDisplayHelpScene.ts`, mới `apps/game/src/ui/mobileDisplayHelp.ts` |
| Consumers | `HomeLandingScene.ts`, `FamilySettingsScene.ts`, `PauseControlsScene.ts` |
| PWA/art registry | `apps/game/public/manifest.webmanifest`, `apps/game/public/assets/shared/asset-manifest.json` (chỉ thêm4 consumer refs) |
| Regression | mới `scripts/check-mobile-display.cjs` |
| Hướng dẫn | README, SETUP_AND_DEPLOYMENT; chỉ append ghi chú không cần biến mới vào `.env.example`, không đọc nội dung ENV |
| Canonical contracts | MASTER_PLAN, FULL_SCREEN_FLOW; Phase1 README/screen inventory/client UI/sidecar00A và08; Phase3 README/admin gallery |

Các sửa đổi khác đã có trong working tree từ công việc trước được giữ; không gộp chúng thành kết quả của gói mobile. Không thêm dependency/key/ENV/migration hay asset PNG mới. Shared helper reuse `parchment_modal`, `close_button`, `cta_play_plate`, `rotate_device_hint`; registry đã cập nhật consumer `mobile-display-help`.

### Evidence và giới hạn kiểm tra

- **PASS:** Game TypeScript `pnpm --filter @math-for-kids/game typecheck`.
- **PASS:** `node scripts/check-mobile-display.cjs`: gọi API trong gesture, không tự fullscreen sau load/touch/xoay/exit, denied/unsupported/synchronous error an toàn, install opt-in/consumed prompt/cleanup, Home Screen detection, desktop/preview/iframe isolation, viewport và help resume đúng owner/input flags. Đây là behavioral test không browser.
- **PASS:** production build với Vite API `build({envFile:false})`, không nạp `.env*`. Vite còn cảnh báo kích thước chunk lớn; gói này không thay chiến lược engine splitting.
- **PASS:** `check-offline-cache.cjs` với worker build: shell/boot/offline fallback, loại API riêng tư, migration/retry/rollback cache.
- **PASS:** manifest build ưu tiên fullscreen/id `/`, icon192/512 có kích thước đúng, HTML có apple-touch-icon và không còn scroll/fullscreen script cũ. Preview local5180 trả200 cho `/`, `/manifest.webmanifest`, `/sw.js`.
- **PASS:** whitespace diff check trên file thuộc gói; asset helper đều có file canonical thật.
- **Chưa chạy qua bằng lệnh chuẩn:** `check-family-settings.cjs` dừng trong harness phụ thuộc trước ca settings do thiếu `structuredClone` trong VM; `check-scene-handoff.cjs` dừng do mock document thiếu `body`. Không sửa các harness cũ trong gói này; không tuyên bố hai check đó PASS. Helper pause/resume đã được kiểm riêng bằng test mobile.
- **Manual pending:** bố cục/độ đọc/drag/close trên iPhone và Android, Safari toolbar, từ app nhắn tin, OAuth đi-về/Home Screen storage, cập nhật worker đang có. Không đọc ENV, không mở browser để test, chưa có evidence FPS hoặc máy thật.

### Gallery và cách Founder xem

Visual revision mới: `9ff2cd6bd072eb33f74abcff` (hash source/assets tại thời điểm bàn giao). Invalidation tự áp dụng cho49 default template; blueprint và thumbnail resolution1920×1080 giữ nguyên. Chưa chụp lại ảnh vì chưa có quyền browser. Founder mở `/games/new` → thư viện chọn game để generator chụp revision mới rồi kiểm ảnh khi cuộn. Không coi invalidation là bằng chứng đã capture/duyệt.

Bản xem thử production local được chuẩn bị ở `http://localhost:5180/`, độc lập với các server5174/5175 đang chạy. Đây là HTTP local để Founder xem UI; cài PWA/Clipboard trên điện thoại cần HTTPS thực tế. Build không nạp ENV nên không xác nhận API/OAuth production; preview giữ proxy API local có sẵn nếu backend3000 đang hoạt động.

Trên điện thoại, vào landing rồi thử **MỞ RỘNG MÀN HÌNH**; trong game mở gear/tạm dừng để xem cùng helper. Kiểm lần lượt: Chơi từ link; Safari ẩn/hiện thanh; helper xoay dọc/đóng; thoát fullscreen và chạm tiếp; kéo đồ vật sau resize; đóng help trở về cùng câu hoặc pause; mở LƯU GAME rồi bỏ qua. Dùng HTTPS đã phát hành sau khi Founder cho phép deploy để kiểm cài/đăng nhập trên máy thật.

**Bước tiếp theo:** Founder manual review mobile/UI và phản hồi; sửa theo ảnh/evidence đó. Chưa commit, push, deploy hoặc đánh dấu QA accepted.

**Sửa vùng chứa chữ 04/10/2026:** About tác giả dành cột chữ 54% rộng bảng, tâm +16%, chừa khoảng cách với actor. MobileDisplayHelpScene dành vùng giấy bên trong (80% rộng, padding dọc 18%), tách header/icon/body/note/buttons và đo body sau wrap để không đè footer/viền. Áp dụng hai trang và message state/resize. Quy tắc được thêm AGENTS/router/game-ui-ux; Founder manual QA pending, không ảnh hưởng gameplay gallery.

**Feedback đọc chữ 04/10/2026:** About dịch cột chữ từ +16% về +13% chiều rộng bảng, giữ cỡ chữ. Hướng dẫn bỏ scale giảm chữ theo độ dài, giữ body 38px landscape/44px portrait giữa các state; mở vùng giấy lên 82%, chỉnh header/icon/footer và rút gọn hướng dẫn Safari giữ đủ ý. Founder manual QA pending.

**Mobile fullscreen — sửa 04/10/2026:** Trang trợ giúp giữ nút TOÀN MÀN HÌNH khi chưa fullscreen/standalone, kể cả Safari thiếu API. Máy hỗ trợ gọi API trực tiếp trong pointerup; iPhone không hỗ trợ chuyển sang hướng dẫn Thêm vào Màn hình chính và nói rõ giới hạn. Đã fullscreen/standalone vẫn có Sao chép link. Không đổi ENV, key hay cấu hình local/Vercel; Founder kiểm Safari iPhone thật pending.
