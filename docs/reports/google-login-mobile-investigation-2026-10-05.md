# Điều tra Google login trên mobile — 05/10/2026

## Evidence mới từ Founder: Google Error 400 (05/10/2026)

Ảnh mới hiển thị rõ `redirect_uri_mismatch`. Google đã nhận request OAuth nhưng từ chối callback vì không khớp Authorized redirect URIs của OAuth client đang dùng. Đây là lỗi cấu hình/request trước bước ứng dụng nhận callback và tạo account/profile; chưa phải bằng chứng tài khoản mới bị cấm. Account cũ có session còn hạn có thể vào game mà không trải qua consent mới, nên việc account cũ chơi được không chứng minh callback đã cấu hình đúng.

Chưa có giá trị `redirect_uri` từ Error details hoặc URL game mà Founder đang mở. Vì vậy chưa chốt URI nào thiếu, OAuth client nào đang dùng hay server/client phát URI sai. Probe production trước đó chỉ xác nhận server phát `https://math-lands.vercel.app/api/auth/callback/google`; không kiểm được allowlist trong Google Console hoặc URL request của Founder. Không copy email trong ảnh vào evidence.

Cách xử lý: lấy riêng `redirect_uri` ở Error details → xác nhận đúng origin/API proxy đang dùng → Google Cloud Console / Google Auth Platform / Clients (hoặc APIs & Services / Credentials), chọn đúng OAuth Web application của deployment → Authorized redirect URIs phải chứa URI callback hợp lệ giống tuyệt đối, bao gồm scheme, host, port và path. Không chỉ thêm vào Authorized JavaScript origins; không dùng trang landing `/?auth=callback` thay callback backend. Không xóa URI cũ đang dùng, không đổi/tạo secret chỉ để chữa lỗi này. Nếu URI là IP LAN/preview hoặc sai origin thì sửa flow public origin/địa chỉ truy cập trước, không đăng ký URI lỗi tùy tiện. Source còn đoạn client tự sửa redirect_uri khi origin khác; cần đối chiếu URI thực tế trước khi thay đổi.

Nguồn: [Google OAuth redirect URI matching](https://developers.google.com/identity/protocols/oauth2/web-server). Founder cần gửi riêng URI (không full OAuth URL/code/state/key). Chưa sửa OAuth runtime/Google Console và chưa tuyên bố fix login thật.

## Kết luận hiện tại

Founder xác nhận desktop đăng nhập được; ảnh đính kèm là desktop, không phải ảnh lỗi. Mobile bấm Google hiện popup không kết nối được. Chưa xác nhận popup xuất hiện trước hay sau khi chọn tài khoản, URL mobile và browser.

Chưa có bằng chứng rằng toàn bộ tài khoản mới bị chặn. Source không cấu hình `disableSignUp`, danh sách tài khoản phụ huynh được phép hay giới hạn Google Workspace. Danh sách Admin chỉ cấp quyền quản trị, không phải danh sách người được đăng nhập gia đình. Tài khoản mới chưa có hồ sơ bé được đưa vào màn chọn/tạo nhân vật; API danh sách hồ sơ có thể trả danh sách rỗng. Chưa thực hiện consent và tạo tài khoản Google mới thật, nên không khẳng định luồng này đã PASS production.

## Đã kiểm tra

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

Evidence: [JSON đã loại dữ liệu nhạy cảm](google-login-mobile-investigation-2026-10-05.json).

## Vì sao cùng một popup chưa chỉ ra nguyên nhân

`apps/game/src/services/auth.ts` gom nhiều HTTP lỗi vào câu “Chưa kết nối được”. `FamilyAuthScene` cũng mở popup cho lỗi callback. Do đó câu Founder nhớ có thể thuộc hai giai đoạn khác nhau:

- **Popup ngay khi bấm, chưa vào Google:** kiểm URL game và HTTP request `/api/auth/sign-in/social`; có thể mạng lỗi, origin bị từ chối hoặc API chưa sẵn sàng. Chưa liên quan việc Google tạo user mới.
- **Đã vào Google rồi mới lỗi:** kiểm thông báo Google, callback/state và xử lý lưu account/session. Đây mới là giai đoạn có thể liên quan tài khoản mới.

## Các nhánh cần phân biệt và cách sửa đúng

1. **Mobile mở dev qua địa chỉ LAN như `http://192.168.…:5174`.** Vite cho phép truy cập mạng nhưng server auth chỉ liệt kê localhost và domain Vercel; origin-policy không tự cho phép IP LAN. Vì vậy desktop localhost có thể chạy, mobile IP LAN có thể bị 403 trước khi vào Google. Chưa biết Founder có dùng địa chỉ này. Cách kiểm nhanh là dùng đúng domain HTTPS production trên Safari. Nếu cần OAuth dev mobile, dùng một domain HTTPS dev đã được cho phép rõ ràng và đăng ký callback tương ứng; không tắt origin/state validation hoặc mở wildcard IP tùy ý.

2. **Mobile mở trong browser của Zalo/Facebook/app khác.** Google có thể từ chối embedded browser; cần mở trực tiếp Safari/Chrome. Đây là khả năng, chưa xác nhận browser của Founder. [Google OAuth browser policy](https://developers.google.com/identity/protocols/oauth2/policies).

3. **Callback hoặc cookie không khớp.** Client đang tự đổi `redirect_uri` nếu server trả origin khác. Đây là rủi ro thiết kế vì Better Auth phải dùng callback nhất quán; production probe hiện trả đúng game origin nên nhánh đổi này không chạy. Không đủ cơ sở coi nó là nguyên nhân hiện tại. Khi có bằng chứng mismatch, sửa nơi server xác định public origin/proxy để server phát URI đúng, rồi bỏ việc client sửa URI; giữ URI đăng ký Google, callback và cookie cùng flow. [Better Auth Google](https://better-auth.com/docs/authentication/google), [dynamic base URL](https://better-auth.com/docs/guides/dynamic-base-url).

4. **Tài khoản mới bị Google Console audience/policy chặn hoặc lưu account thất bại.** Chỉ kiểm nhánh này sau khi xác nhận đã tới Google. Không thể đọc Google Console từ source. Google có ngoại lệ cho ứng dụng chỉ xin `openid/email/profile`: không được kết luận chỉ vì “Testing” mà tất cả tài khoản ngoài test users bị chặn. [Google OAuth app states](https://developers.google.com/identity/protocols/oauth2/production-readiness/overview). Nếu consent thành công nhưng callback lỗi, cần mã lỗi đã loại PII/token và trạng thái DB migration; chưa có evidence này.

5. **Chờ mạng vô hạn/thông báo không phân biệt lỗi.** `familyRequest` và `loadFamilyRoster` hiện chưa có timeout riêng; scene chỉ abort khi rời màn. Đây là thiếu sót có thật từ source nhưng không đủ chứng minh popup mobile. Cải thiện phù hợp là deadline hữu hạn, giữ cancel khi shutdown, phân biệt HTTP 403/503/timeout bằng thông báo an toàn; không in raw response/token và không làm mất tiến độ.

Safari chặn cookie bên thứ ba, nhưng bundle production hiện dùng API cùng origin; vì vậy không ưu tiên giả thuyết cross-site chỉ dựa vào thiết bị iPhone. [WebKit cookie policy](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/).

## Thông tin còn thiếu để chốt nguyên nhân

URL game trên mobile; Safari/Chrome hay browser trong app; popup trước khi vào Google hay sau chọn tài khoản. Không cần key/mật khẩu. Nếu thông báo có mã lỗi, Founder có thể gửi lại nguyên câu đã bỏ thông tin cá nhân.

Không sửa runtime hay cấu hình OAuth khi chưa xác định nhánh lỗi. Không tuyên bố đã fix, test Safari thật, test signup mới, deploy hay commit. Báo cáo này không thay đổi nghiệm thu Làng Phép Cộng hoặc kết quả performance trước đó.
