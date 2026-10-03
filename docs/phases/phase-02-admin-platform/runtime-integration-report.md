# Phase 2 — runtime integration 02/10/2026

Theo yêu cầu Founder triển khai AUTH-001, PREVIEW-001/PUBLISH-001, OCR-001/PURGE-001 và EXAM-001. Đây là source đã code, không chỉ backlog. Chưa chạy migration trên Neon, gọi Gemini/R2 thật, triển khai worker hoặc mở browser. Founder manual QA còn pending; Phase 1 acceptance giữ nguyên.

## AUTH-001 (Cập nhật 02/10/2026: BÃI BỎ HOÀN TOÀN MÃ OTP/MFA NỘI BỘ)

- **Cập nhật quan trọng theo chỉ đạo trực tiếp của Founder ngày 02/10/2026:** Toàn bộ cơ chế đòi hỏi mã xác thực 2 lớp OTP/MFA nội bộ và step-up grant đã được **BÃI BỎ HOÀN TOÀN 100%**. Việc bắt mã OTP cho các tác vụ CMS nội bộ (đặc biệt là lưu bản nháp `author`) gây cản trở và lỗi chặn nghiêm trọng đối với người biên soạn nội dung.
- **Cơ chế xác thực quản trị chuẩn:** Xác thực phân quyền hoàn toàn thông qua Google OAuth kết hợp danh sách trắng email `ADMIN_EMAILS`. Phân quyền `admin` (toàn quyền) và `editor` (soạn thảo/lưu nháp) được kiểm tra trực tiếp qua hàm `hasCapability` mà không yêu cầu thêm bất kỳ mã OTP hay bảng grant trung gian nào. Các API `/api/admin/mfa` và component `MfaPanel` đã được vô hiệu hóa an toàn.

## PREVIEW-001 / PUBLISH-001

`preview.html` là entry riêng dùng cùng Phaser/scenes/asset loader. Parent/iframe kiểm exact origin, source, session, runtimeRevision, versionId, contentHash; timeout/restart và cleanup. GAME_ORIGIN đầu tiên là origin sandbox, không hardcode cổng 5173. Chọn Bo/Miu/Dino bằng canonical hero ID. Sandbox chỉ đăng ký gameplay cần thiết và PauseControls; không nạp roster/event log, voice cloud config, SW hoặc lưu tiến độ/phần thưởng. Constructor/attempt/flush GameApi đã kiểm không chạm localStorage/IndexedDB; render/audio thực tế cần Founder QA.

`content-runtime.ts` dùng chung compiler/scorer cho validation, preview và bài thi. Hỗ trợ 10 seed đã duyệt: count, comparison, story addition, drag addition/subtraction, numberline, shape puzzle và boss steps. Sorting chưa có adapter thi/publish nên fail-closed. Payload/đáp án không hợp lệ bị chặn, không tin deterministicValidation từ client.

Preview start gắn session Admin và revision; accept chỉ khi full answers đúng theo scorer và session còn hạn. Publish yêu cầu cùng version/hash/runtime đã accepted và curriculum region/skill/topic đã verified. Áp dụng ở visibility, OCR approval/finalize, tạo đề (vốn publish ngay) và dispatch. Create game chỉ tạo draft, không nhận publishImmediately để bypass. Sửa câu OCR tạo version mới; đổi mechanic tạo blueprint mới để không làm thay semantics lịch sử. Bản chưa đúng SGK không được xuất bản chỉ vì OCR/compiler PASS.

## OCR-001 / PURGE-001

Upload thật PDF/DOCX/PNG/JPEG ≤10 MiB: SHA256 client → intent lưu job/inventory → private R2 PUT URL 5 phút → confirm owner/magic/size/checksum → DB outbox. Fixture là action riêng, synthetic rõ ràng, không giả nguồn/confidence.

Worker Node dùng Postgres lease 5 phút/SKIP LOCKED, retry tối đa 3 lần, backoff 30s theo attempt, reclaim lease hết hạn. Gemini inline document có schema math-ocr-v1; trả raw text/page/normalized bbox, không tự certify SGK. DOCX qua LibreOffice thành PDF để giữ layout/hình; chạy trên host worker riêng có giới hạn quyền/tài nguyên. Lỗi provider/schema có code thật, không chuyển sang fixture. Review mở source qua authenticated no-store API; ảnh có bbox, PDF đúng page; sửa JSON/skill/topic → lưu draft → preview → approve → finalize.

Finalization enqueue purge, chỉ báo pending. DELETE + HEAD 404 xác minh từng object source/rendered; inventory lưu timestamps/evidence và audit. Đợi presigned PUT hết hạn trước delete để không có upload muộn sau ACK. Rendered key được reserve vào inventory trước PUT. Lỗi xóa không chuyển purged; retry idempotent. TTL 24h cho source abandoned; temp DOCX/PDF dọn finally và sweep 24h. Legacy flag purged không có inventory/evidence được UI ghi chưa xác minh; không tự tuyên bố đã purge.

Không tạo object crop riêng. Provider dùng inline API, không tạo Gemini Files resource do ứng dụng quản lý; purge không tuyên bố xóa retention nội bộ của provider. R2 lifecycle cần làm lớp bảo vệ bổ sung cho prefix phase2; failed queue vẫn cần operator retry và giám sát. Một worker liên tục phải được triển khai riêng, không dựa vào Next.js request/Vercel function để chạy nền.

## EXAM-001

`/api/learning/inbox/[assignmentId]/runs`: read/start/answer kiểm parent-child ownership, assignment withdrawal và pinned items. Một first run/assignment; run key idempotent, response một lần/item, server recompute correct/score; đủ mọi required response mới completed. Completion vẫn 409 khi thiếu proof.

Gameplay adapter nạp đúng blueprint version, dùng chosenAvatarId thật, tách campaign attempt/reward. First không ghi điểm giả từ client. Retry chỉ chọn item sai và carry-forward subquestion đúng (puzzle/boss); server cấm sửa carried answers. Practice không phát thưởng. Điểm first giữ nguyên; policy all_correct hiện hành có thể phát thưởng một lần sau sửa hết câu sai; ledger giữ ví/equippedItems và chống replay/concurrency. Mất mạng lúc submit giữ câu trả lời trong scene, có retry lớn; đổi bé trước ACK bị chặn. Thoát scene khi chưa ACK không tạo proof. Path hiển thị từng nhóm tối đa 8 nodes để đề dài không chồng hitbox.

Dispatch snapshot cloud children, không gồm guest-local, selected recipients phải tồn tại. Key giữ qua retry dialog; replay cùng request trả cùng dispatch/count, key đổi recipients bị 409. Không có hard exam timeout hoặc timer dùng để chấm điểm.

## Kiểm chứng và vận hành

`pnpm check:phase2` chạy route/helper SQL thật trên PGlite, mạng/storage/provider mock, không đọc ENV hoặc kết nối Neon. Bao phủ TOTP/encryption/recovery/replay/session/role, 10 seed/scorer, publish revision mismatch, upload-confirm-worker-review-finalize-purge chain, purge failure/unexpired URL/legacy, dispatch key/origin/role, run/response/retry/carry-forward/reward, memory-only GameApi và migration replay. Mock provider không chứng minh độ chính xác OCR hoặc R2 CORS/IAM thực tế.

Xem README/SETUP để chạy migration và worker với cấu hình Founder tự nhập. Source không đủ bằng chứng đóng nghiệm thu production: cần OAuth MFA thực, sandbox đúng assets trên game origin thật, PDF/DOCX/ảnh khác fixture qua worker và kiểm private R2 source biến mất, thi first/retry/practice/offline/đổi bé. Không tự mở browser theo Rule 8. AUDIO-001 giữ OPEN: browser mặc định, chưa giải natural tiếng Việt + phản hồi tức thì.


### Kết quả checks 02/10/2026

- Web/Game typecheck PASS; Next production build PASS; Vite production build PASS, có preview.html (cảnh báo kích thước Phaser chunk hiện hữu).
- check:phase2 PASS: toàn bộ chuỗi upload/worker/review/preview/approve/finalize/purge; dispatch replay/conflict; retry carry-forward và preservation first score; GameApi preview không đọc/ghi storage; migration replay.
- check:exam-security và check:phase1 PASS. Tests dùng PostgreSQL in-memory, mocked provider/storage; không chứng minh external OCR accuracy/R2 IAM/CORS/LibreOffice hoặc browser UI.
- Chỉ working tree, không commit/push/deploy. HomeLandingScene có thay đổi đồng thời ngoài task này, được giữ nguyên, không ghi nhận là phần thực hiện của task.


### Sửa lỗi Chơi thử trả 503 — 02/10/2026

Founder báo POST `/api/admin/games/nf_001/preview` trả 503 trước khi iframe được tạo. Handler trước gọi gate MFA cho cả start; lỗi truy vấn MFA (ví dụ bảng chưa migration) khiến bước chỉ xem game bị chặn. Start nay chỉ kiểm membership/read và đọc pinned version; không ghi DB và không truy vấn bảng MFA/preview. Ticket HMAC 30 phút dùng BETTER_AUTH_SECRET hiện có, gắn đúng user/OAuth session/version/hash/runtime. Accept mới yêu cầu author + MFA và ghi proof; publish gate giữ nguyên. Không có bypass xuất bản hay cấu hình ENV mới.

Lỗi/loading hiện ngay trong vùng Canvas; lỗi MFA có nút mở Authenticator dialog. Bridge có PING/READY khi iframe load để không mất handshake. Test tái hiện bảng MFA unavailable: start 200 và không tạo row proof, accept vẫn 503/403; ticket giả bị chặn. Headless entry kiểm exact source/origin, Dino, boot/create, completion và stop; không phải kiểm render/browser thật. Game server local `http://localhost:5174/preview.html` trả HTTP 200. Refresh Admin sau cập nhật; nếu đang chạy production `next start` phải build/restart bản mới. Chưa tự chạy migration hoặc mở browser của Founder.


### Preview lifecycle và Admin colors — 02/10/2026

Sửa lỗi khởi tạo game sau khi API start đã thành công: Phaser chưa inject scene events/load khi scene mới được constructor tạo; preview nay gắn listener trong init hook sau Systems.init. Test headless giữ events undefined trước init để tái hiện đúng lỗi, không tạo EventEmitter sớm như mock cũ. Chưa xác nhận browser render thực tế.

Notice/StatusBadge dùng đầy đủ class literal và safelist: Tailwind không còn loại mất màu severity ghép tên động. Toàn bộ Admin dùng chung lỗi rose đỏ, cảnh báo amber, thành công emerald, thông tin sky; viền trái rõ, icon đúng severity và spacing. Dashboard KPI có 4 accent, table headers nền kem, card/button/field hover đồng bộ. Preview chỉ có một vùng feedback, lỗi dừng trạng thái đang kết nối và timeout, không còn hai thông báo mâu thuẫn.

`pnpm check:admin-style` compile CSS thật và kiểm đủ 8 notice/badge variants + 4 KPI accents. Đã kiểm CSS HTTP của server local có đủ màu; không mở browser. Không thêm ENV; `.env.example` ghi chú script QA, các giá trị giữ nguyên. Game API/safeUUID có thay đổi đồng thời ngoài scope; được giữ nguyên, test loader dùng package shared-types thực.


### Form tạo game dễ hiểu — 02/10/2026

- Picker tìm theo tên/nhóm, cuộn tối đa 320px: 9 mẫu biên soạn (đếm, tìm số, so sánh nhóm, chọn dấu, cộng, trừ, kể chuyện, ghép hình, thử thách ba bước). Đây là các biến thể của 6 mechanic runtime, không phải 9 engine mới. Sắp xếp 03D vẫn practice-only, hiện rõ chưa hỗ trợ Admin; Phase 3 không tự mở.
- Form hiển thị tham số đúng mẫu; compiler server tính đáp án. “Kiểm tra luật và đáp án” kiểm phạm vi, phép tính, lựa chọn và đáp án; không kiểm SGK, không thay chơi thử. Có tooltip và giải thích ba mức tư duy bằng ví dụ; mức này không phải điểm/xếp hạng bé.
- Không bắt nhập mã skill/số chủ đề. Chọn mục tiêu bằng tên từ curriculum lớp 1 của vùng; server lấy mã/chủ đề canonical. Không chọn vẫn lưu nháp/chơi thử được (`unmapped`, topic 0), không gán mặc định giả “đã đối chiếu SGK”. Publish giữ gate mục tiêu verified và preview đúng revision.
- Sau lưu chuyển thẳng sang chơi thử. Tại preview có thể bổ sung/đổi mục tiêu bằng tên: PATCH tạo revision mới, đưa về draft, giữ nguyên revision/proof/exam snapshot cũ; phải chơi thử và xác nhận revision mới. Xung đột active version trả 409, node sai vùng trả 400; ghi API vẫn author + MFA.
- Không thêm ENV hay migration. Giọng đọc browser mặc định, AUDIO-001 natural tiếng Việt + phản hồi tức thì vẫn OPEN. Không tự mở browser; Founder manual kiểm bố cục/chạm/Canvas.

Kiểm chứng lượt này: Web typecheck PASS; Next production build trong mirror không ENV PASS; `check:phase2` PASS (9 mẫu compile/score, phép trừ sai và sorting bị chặn, draft không mapping start 200, publish chặn, canonical mapping lấy từ server, clone revision giữ bản cũ và stale edit 409); `check:admin-style` PASS gồm giới hạn picker 320px. Không xác nhận browser render bằng headless test.

Files của thay đổi builder: `apps/web/src/app/(admin)/games/new/page.tsx`, `apps/web/src/app/(admin)/games/[id]/preview/page.tsx`, `apps/web/src/lib/game-builder.ts`, `apps/web/src/lib/content.ts`, `apps/web/src/app/api/admin/games/route.ts`, `apps/web/src/app/api/admin/games/[id]/route.ts`, `apps/web/src/app/api/admin/games/validate/route.ts`, `apps/web/src/app/globals.css`, `scripts/check-phase2-integration.cjs`, `scripts/check-admin-style.cjs`; đồng bộ README, SETUP, `.env.example` (comment write-only), phase README/03-admin-cms và report này. Chỉ sửa working tree, không commit/push.


### Theme shadcn và form validation — 02/10/2026

Founder yêu cầu thay toàn bộ theme Admin và cho phép components/dependencies/skill GitHub. Đã rà nguồn đang duy trì: [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin) (15.5k sao tại thời điểm rà), [Kiranism dashboard](https://github.com/Kiranism/next-shadcn-dashboard-starter) (7.1k), [shadcn-ui/ui](https://github.com/shadcn-ui/ui) (125k). Đây là mẫu tham khảo và thư viện upstream; không phải nghiên cứu thống kê toàn thị trường CMS 2026. Các pattern chọn: semantic tokens, light/dark, sidebar compact, data table, Radix keyboard tabs/tooltip, field validation. Giữ Next14/React18/Tailwind3 thay vì bê nguyên starter Next16/Tailwind4 vào source.

- Cài [skill chính thức shadcn](https://github.com/shadcn-ui/ui/tree/d75a96ab781f3d659be1ad287347d5887ce9f2fc/skills/shadcn) bằng skill-installer; có ở `~/.codex/skills/shadcn` và `.agents/skills/shadcn` cho Antigravity. Entry matches commit `d75a96ab`; [manifest hashes](shadcn-skill-provenance.json). Upstream MIT license lưu cùng bundle và UI sources. Skill local admin-cms-ui-ux được viết lại thành project adapter, công khai đây là skill tự viết, không giả skill từ repo.
- CLI chính thức nhận diện Tailwind v3/Radix và thêm Button/Card/Tabs/Tooltip/Input/Alert/Badge/Skeleton/Field/Label/Separator vào `apps/web/src/components/ui`. `components.json` lưu aliases. Card/Alert có điều chỉnh theme/adapter; Field responsive classes chuyển từ container-v4 sang breakpoint v3. Dùng component source, không chỉ cài package rồi bỏ đó.
- Thay CSS nền tảng, bật Preflight để loại viền browser outset; bỏ style body warm và selector specificity cao. Theme slate/indigo, Inter Variable bundle local (có Vietnamese), card trắng/viền mảnh, sidebar248px/topbar68px, các trang dùng semantic surface/text/border. Chế độ tối lưu riêng `math-admin-theme` trong localStorage; không đụng game progress/audio. Native modal explicit margin:auto sau reset.
- Thay action buttons toàn Admin, KPI dùng Card, feedback dùng Alert/Badge/Skeleton. Curriculum dựng lại bằng Tabs/Card, cuộn ngang khi hẹp, tìm kỹ năng/chủ đề, technical IDs thu gọn, tỷ lệ xuất bản dùng dữ liệu thật. Tạo game từ kỹ năng truyền nodeId và prefill vùng Rừng Số Học được hỗ trợ.
- React Hook Form + Zod cho metadata tạo game, thêm kỹ năng và tạo đề; inline FieldError/aria-invalid, kiểm whitespace/độ dài/ID/số nguyên/phạm vi. Giữ constraint phần thưởng UI hiện có. Server math compiler/MFA/publish/revision gates giữ nguyên, client schema không thay server validation.
- Không thêm ENV hoặc migration. Dependencies web: Radix primitives, cva/clsx/tailwind-merge, react-hook-form/@hookform/resolvers, @fontsource-variable/inter; Zod hiện có được tái sử dụng. Local và Vercel chỉ install lockfile + build Web/redeploy source khi Founder yêu cầu; không lấy key mới cho theme. `.env.example` chỉ append comment write-only.

Files: globals.css/tailwind.config/components.json/root layout; mọi page dưới `apps/web/src/app/(admin)`, admin ui/mfa/theme-toggle, admin-query; lib utils/admin-form-schemas; UI registry sources và licenses; web package.json/pnpm-lock; check-admin-style/check-phase2; router/skills-lock/project adapter/upstream skill bundle; đồng bộ README/SETUP/phase docs. Source giữ working tree, không commit/push/deploy. Browser manual QA chưa được thực hiện theo Rule 8; không dùng build PASS để khẳng định Founder đã hài lòng thị giác.

Kết quả cuối: Web typecheck PASS; Next production build của source cuối trong mirror không ENV PASS; check:phase2 PASS gồm schemas và toàn bộ regression trước; check:admin-style PASS gồm Preflight border-style solid, tokens light/dark, dialog margin:auto, 8 severity variants và bounded picker; quick_validate project adapter PASS. Skill upstream entrypoint đã cmp với commit d75a96ab (match). Chưa mở browser/Chrome hoặc chạy services thật.


**Cập nhật picker 03/10/2026:** đoạn mô tả “9 mẫu” ở lịch sử báo cáo phản ánh đúng registry tại thời điểm trước khi bổ sung mechanic. Registry hiện có 17 template/13 mechanic runtime; nhãn giao diện đọc động hai số này thay vì dùng hằng số.
