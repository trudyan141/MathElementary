> **Theme superseded 02/10/2026:** Warm palette trong báo cáo cũ đã bị Founder bác bỏ và thay bởi shadcn slate/indigo/light-dark. Xem [runtime report](runtime-integration-report.md#theme-shadcn-và-form-validation--02102026) để dùng đúng source, skill và checks hiện hành.

> **Cập nhật sau audit UI:** Founder đã yêu cầu triển khai cả bốn nhóm runtime; source hiện đã làm tại [runtime-integration-report.md](runtime-integration-report.md). Các đoạn “chưa tích hợp” dưới đây mô tả thời điểm kết thúc lượt UI trước, không còn là hiện trạng source. Deployment/manual QA vẫn pending, AUDIO-001 vẫn OPEN.

# Admin UI — triển khai và audit Phase 2

Cập nhật 02/10/2026 theo yêu cầu Founder triển khai [plan](admin-ui-redesign-plan.md), rồi rà soát Phase 2. Trạng thái: code UI đã hoàn tất; Founder manual QA pending, integration còn OPEN. Phase 1 acceptance giữ nguyên.

## Thay đổi đã làm

- Tailwind v3 scan toàn src, tokens nâu/kem/hổ phách, Preflight OFF; scoped base styles và components ở Admin, không nâng framework/dependency.
- Shell sidebar desktop/drawer mobile, breadcrumb, Google login/session states, sign-out và clear cache theo tài khoản. Health CSDL lấy API thật; dashboard ẩn số mẫu khi không xác minh được kết nối.
- Kho game dùng filter/paging từ API, trạng thái/version thật, delete dialog và pending/error. Builder lưu draft, xóa validation khi sửa form; không cho publish mới trước khi server/sandbox đủ điều kiện.
- Curriculum giữ verified/unverified; learner read-only, avatar đúng ID có asset và fallback không giả nhân vật. Bo/Miu/Dino copy nguyên canonical PNG, SHA256/source trong `apps/web/public/assets/avatars/provenance.json`, không crop mockup/generate mới.
- Tài liệu gắn nhãn fixture, gate upload thật, review không tự ghi đè draft, chốt duyệt có summary/dialog và guard câu pending/dirty; không claim OCR/confidence/purge R2 thật.
- Exam builder giữ lựa chọn qua paging, thêm sắp thứ tự pinned versions; dialog dispatch nói đúng phạm vi cloud profiles. Không thay exam gameplay/reward contracts.
- Voice restyle và hiển thị active policy thực; browser default theo Founder, giữ draft/conflict/history, không publish config DB. AUDIO-001 natural + instant vẫn OPEN.
- URL thực không prefix `/admin`; sửa links và thêm redirect cho bookmarks cũ. Trang preview đọc DTO blueprint/versions và active revision; bỏ iframe/bridge không có receiver, hiển thị sandbox chưa khả dụng.

## Lỗi chơi thử trong ảnh Founder

`/admin/games/nf_002/preview` trước đây không phải route App Router vì `(admin)` chỉ là route group. Alias nay trả 307 về `/games/nf_002/preview`, route canonical trả 200 ở kiểm HTTP production độc lập.

Tuy nhiên source game chưa có receiver, preview session hoặc services sandbox. Trang trước đó gửi postMessage tới game thường ở cổng sai và không chứng minh isolation. Lượt UI không tạo gameplay adapter; Canvas chơi thử vẫn chưa hoạt động. [PREVIEW-001](open-issues.md#preview-001) ghi phạm vi cần code và điều kiện nghiệm thu, phụ thuộc [PUBLISH-001](open-issues.md#publish-001).

## Kiểm chứng

- Web typecheck PASS; production build Next.js PASS, toàn bộ routes Admin có trong route manifest. CSS output có components/tokens và responsive utilities cho shell, grids/dialog.
- Build chạy source mirror tạm, symlink dependencies hiện có, có seed JSON public; bỏ env-loader chỉ trong mirror và truyền environment whitelist không credentials. Không đọc `.env*`, không kết nối DB thật hoặc ảnh hưởng `.next` đang chạy của Founder. Đây chưa phải build/deploy có cấu hình production thật.
- HTTP production mirror: old preview/dashboard 307 đúng canonical; canonical dashboard/preview/builder/upload/voice 200; session API không cấu hình trả trạng thái unauthenticated. Không chứng minh OAuth hoặc thao tác DB thật.
- `node scripts/check-exam-security.cjs` PASS trên PGlite: ownership/origin/session, completion proof/idempotency/concurrency và bảo toàn wallet/equipped, profile deletion. Bộ kiểm này không bao phủ MFA/Admin write gates hoặc sandbox/OCR/R2.
- Không có Web lint script cấu hình riêng; không tuyên bố standalone lint PASS. Không mở browser tự động, không git commit/push/deploy/migration. Không thêm/sửa ENV; `.env.example` không đọc/chỉnh theo Rule 13.

## Audit còn lại và thứ tự đề nghị

1. AUTH-001: capability matrix và MFA/step-up cho API ghi.
2. PREVIEW-001 + PUBLISH-001: sandbox đúng revision và server gate mọi đường publish.
3. OCR-001 + PURGE-001: pipeline tệp thật/worker và xóa source có evidence, không chỉ flag DB.
4. EXAM-001: adapter gameplay + run/response proof; giữ completion fail-closed.
5. AUDIO-001: nghiên cứu natural/instant riêng; browser default giữ hiện tại.

Chi tiết source, hạn chế và tiêu chí đóng nằm trong [open-issues.md](open-issues.md). Đây là issue backlog, không phải xác nhận đã giải các thiếu hụt backend/game.

## Founder manual QA

- Desktop/tablet/mobile: sidebar/drawer, bảng cuộn trong vùng, review hai cột → một cột, labels/contrast/focus và modal Escape/return focus.
- Login/session expired/denied, health degraded, 401/403, logout và đổi account không lộ cache cũ.
- Filter/cursor; draft/validate, unknown status, delete/hide prerequisite 409 và mutation thất bại không báo thành công.
- Form chưa lưu khi reload/link; browser Back/Forward chưa có blocker, UI-QA-001 ghi giới hạn cần review.
- Fixture upload/review/finalize, câu pending/dirty/finalized; exam selection/order/dispatch cloud đúng DTO.
- Voice nghe trên thiết bị mục tiêu, no voice/mute/stop và active policy; không coi preview Admin là bằng chứng quality máy bé.

Sau QA, ghi feedback vào issue/docs tương ứng; chỉ đóng integration có evidence riêng. Không nâng toàn Phase 2 thành DONE từ giao diện hoặc build PASS.
