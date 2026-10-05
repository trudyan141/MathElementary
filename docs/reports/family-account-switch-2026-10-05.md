# Đăng xuất và đổi Google trong game — 05/10/2026

## Cách sử dụng

Từ bản đồ, mở nút bánh răng **Cài đặt**. Khi đang dùng tài khoản gia đình, chọn **ĐĂNG XUẤT**. Game đóng phiên hiện tại qua Better Auth rồi quay về màn đăng nhập. Chọn **Tiếp tục với Google** để mở bộ chọn tài khoản; có thể chọn Google khác hoặc dùng thao tác thêm tài khoản của Google.

Đây là đổi tài khoản gia đình đang sử dụng trên thiết bị. Các hồ sơ bé của từng gia đình vẫn riêng biệt, không gộp hai Google vào cùng gia đình. Không xóa account Google, hồ sơ bé hoặc tiến độ. Không đăng xuất khỏi Google trên toàn bộ trình duyệt hay các thiết bị khác.

**Quản lý bạn chơi** vẫn mở các hồ sơ bé thuộc gia đình hiện tại. Khách chưa đăng nhập vẫn có **CHA MẸ ĐĂNG NHẬP**. Việc đổi Google không thêm hồ sơ bé tự động; account mới dùng luồng chọn/tạo nhân vật hiện có.

## Những gì đã sửa

- `FamilySettingsScene`: nút gỗ đăng xuất, khóa thao tác lặp/rời màn trong lúc chờ; quay về 00B sau server confirm, xóa session/profile của tài khoản cũ khỏi scene registry. Vẫn có đường đăng xuất nếu kiểm tra session lỗi hoặc hết hạn nhưng máy đang giữ hồ sơ cloud. Giữ nút đóng chuẩn góc trên trái.
- `auth.ts`: POST `/api/auth/sign-out` với cookie và yêu cầu `success:true`; Google sign-in gửi `additionalParams.prompt=select_account`. Request auth có deadline 12 giây, giữ abort khi shutdown và phân biệt 403/503/timeout. Không thay callback, origin allowlist hay secret.
- `api.ts`: chuyển về guest scope và lưu trạng thái active guest, giữ nguyên toàn bộ roster các gia đình, attempts/history/completion/cosmetic pending. Generation hiện có chặn response cloud cũ áp vào account mới; dữ liệu chưa sync tiếp tục thuộc bé cũ.
- Cài đặt reuse `parchment_modal`, `cta_play_plate`, hero và controls canonical. Không tạo asset mới, không sửa gameplay/default/blueprint/revision Admin. Nút trợ giúp mobile chuyển xuống footer để hit area không đè nút tài khoản; message wrap trong cột phải, giữ cỡ chữ.

Nếu logout bị từ chối, lỗi mạng, timeout hay response không xác nhận success, giữ account local và báo chưa đăng xuất. Không xóa queue để làm thông báo giả thành công. Khi mạng hoạt động lại, đăng nhập gia đình cũ để gửi tiếp bài chưa đồng bộ. Tiến độ chưa sync chưa được khẳng định đã lên cloud.

## Kiểm tra

- `pnpm check:family-account`: PASS logout confirm/error/200-false, duplicate click, chặn Back trong lúc chờ, scope guest/A/B, giữ hồ sơ và queue, Google account chooser, callback stale, auth deadline/cancel.
- `node scripts/check-family-settings.cjs`: PASS quyền parent, fast-track thất bại không mở khóa, save một lần và cleanup.
- `node scripts/check-profile-roster.cjs`, `check-profile-sync.cjs`, `check-profile-import.cjs`: PASS scope/profiles, chống response cũ, import ownership và queue.
- Game typecheck và `pnpm check:template-gallery`: PASS. Không dùng test mock để tuyên bố logout Google/session thật đã PASS.

Gallery visual fingerprint tự thay đổi vì hash source client; dù không đổi gameplay/art/default, giữ cơ chế invalidation toàn ứng dụng hiện có. Không tạo/publish revision nội dung Admin mới. Ảnh thư viện thật/batch sau fingerprint mới và Founder manual QA pending; không tự capture.

## Founder manual QA còn lại

1. Google A → Cài đặt → Đăng xuất → về 00B, Google CTA hoạt động; reload không tự nhận lại A.
2. Google B hoặc account mới → chỉ thấy hồ sơ B/luồng tạo bé; thêm account ở bộ chọn Google hoạt động.
3. Quay lại A → giữ sao/sồi/hồ sơ; bài chưa sync vẫn thuộc bé A.
4. Mất mạng khi logout → báo lỗi trong thời hạn hữu hạn, có thể thử lại; không báo logout thành công.
5. Desktop/mobile, resize, reduced motion: chữ trong vùng giấy, nút không đè nhau, dễ đọc và chạm; Google consent/cookie thật do Founder kiểm.

Chưa browser test, chưa đọc ENV, chưa commit/push/deploy. Không coi thay đổi này đã sửa lỗi popup Google trên mobile đã báo trước đó; cần URL/browser và thời điểm popup để chốt nguyên nhân riêng.

Tài liệu tham chiếu: [Better Auth session management](https://better-auth.com/docs/concepts/session-management), [Google provider/account selection](https://better-auth.com/docs/authentication/google). Schema `/sign-out` và `additionalParams` được đối chiếu với Better Auth cài trong repo.

## File đã sửa trong lượt tài khoản

Runtime: `apps/game/src/scenes/FamilySettingsScene.ts`, `apps/game/src/services/auth.ts`, `apps/game/src/services/api.ts`. Regression/script: `scripts/check-family-account.cjs`, `package.json`. Docs: báo cáo này, `README.md`, `SETUP_AND_DEPLOYMENT.md`, `.env.example` (chỉ append comment), Phase1 README/screen-inventory/sidecar08 và `FULL_SCREEN_FLOW.md`. Những thay đổi performance trước đó được giữ nguyên.
