# Kế hoạch sửa CSS & tái thiết kế Admin CMS

> Ngày: 01/10/2026. Trạng thái: đã rà soát source, chờ Founder duyệt triển khai qua Antigravity. Chưa thay đổi runtime hoặc nghiệm thu Phase 2.
> Phạm vi: Web Admin `apps/web`, gồm sáu phân hệ, đăng nhập, các trang con và dialog hiện có.
> Antigravity phải đưa nội dung này vào Interactive Artifact Plan với `RequestFeedback: true`, `UserFacing: true` theo Rule 11. File plan không tự thay thế thẻ tương tác hoặc xác nhận phê duyệt của Founder.

## 1. Mục tiêu và ranh giới

Khôi phục pipeline CSS để utility classes hoạt động, sau đó thống nhất giao diện quản trị tiếng Việt: dễ đọc dữ liệu, dễ biên soạn, rõ trạng thái và thao tác. Giữ nhận diện nâu/kem/hổ phách; dùng Lucide trong Web Admin.

- Giữ Next.js 14.2.13, React 18, **Tailwind v3**, TanStack Query v5 và API contracts hiện có. Không nâng framework/Tailwind v4 trong lượt redesign.
- Bảo toàn Admin session, authorization, origin checks, cache theo tài khoản, cursor pagination, mutation invalidation và form chưa lưu.
- Learners read-only; không sửa ví/sao/inventory/equippedItems/avatar/tiến độ. Hide/delete game không làm mất lịch sử học tập.
- Không sửa game client/Phaser runtime, campaign/exam gameplay, voice, schema hoặc worker để phục vụ redesign. Preview giữ runtime và assets hiện có.
- Không thêm Seed DB button, quản lý lớp, analytics mới, command palette, chart library hoặc trang voice Admin trong task này.
- Không đọc `.env*`/secrets, tự mở browser, migrate/seed production, deploy, commit/push. Founder manual QA theo quy định hiện hành.
- Root CSS/Preflight có ảnh hưởng trang API `/` và login: đưa cả hai vào regression checklist.

## 2. Nguồn chuẩn và audit trước triển khai

Đọc [README Phase 2](README.md), [package Admin](03-admin-cms.md), [screen inventory](screen-inventory.md), [verification](05-verification.md), và các phần Admin liên quan trong MASTER_PLAN/FULL_SCREEN_FLOW. Dùng `phase-workflow-navigator`, `admin-cms-ui-ux`; đọc skill TanStack Query khi sửa lớp query.

Sidecar cần đối chiếu: `mockups/admin_auth_and_dashboard.prompt.md`, `admin_game_builder_and_bank.prompt.md`, `admin_document_pipeline.prompt.md`, `admin_learners_and_exams.prompt.md`. Chúng cung cấp intent thiết kế, có route/chức năng chưa khớp runtime; không dùng làm bằng chứng chức năng đã có hoặc lý do tự mở rộng scope.

| Finding đã kiểm tra | Quyết định |
|---|---|
| Package có Tailwind `^3.4.10`, thiếu Tailwind/PostCSS config và global CSS import | Khôi phục pipeline v3. Inline styles vẫn có; mô tả chính xác là utility classes chưa được biên dịch |
| Runtime dùng `/dashboard`, `/games`, `/documents`…; `(admin)` là route group | Giữ URL runtime, không thêm `/admin`. Sửa link/redirect lệch trong manual builder |
| Shell hardcode Postgres ready; `/api/health` trả `database.connected` | Badge lấy health thật; có checking/degraded/unavailable, không nhấp nháy liên tục |
| Dashboard API có counts và fallback số mẫu khi không có pool | Nhãn đúng count; khi DB unavailable che KPI/audit bằng unavailable, không hiển thị mẫu như production |
| Upload handler đọc fixture; finalize ghi `purged` trong DB nhưng chưa có thao tác xóa R2 thực trong handler | Gắn nhãn luồng thử nghiệm, gate upload thật; không tuyên bố OCR/purge thật hoặc tạo ACK giả |
| Curriculum DTO chỉ có regions/nodes/gameStats | Coverage nội dung theo dữ liệu, giữ verified/unverified; không thêm mastery học viên |
| Web chưa có script lint | Nếu lint là gate, cấu hình script cụ thể; không suy root lint thành Web lint PASS |
| Router/lock yêu cầu `ui-ux-pro-max-skill` nhưng không thấy skill trong kho local; skill Admin mới ghi v3/v4 với cấu hình v3 | Ghi xung đột để Founder chốt trước code; không cài/tuyên bố dùng skill thiếu. Đồng bộ router/lock/skill theo quyết định được duyệt |

Audit UI này không xác nhận MFA, preview isolation, OCR/R2 hoặc production integration đã đạt. Giữ các yêu cầu security của Phase 2; phát hiện thiếu phải ghi issue, không trình bày tính năng là đã sẵn sàng.

## 3. Ma trận màn hình, route, action và API

Sáu mục sidebar không có nghĩa chỉ sửa sáu file. Login hiện là guard trong `AdminQueryProvider`, không có route `/admin/login` độc lập.

| Screen/view | Route runtime | Nội dung/hành động | API/data owner |
|---|---|---|---|
| 13 | Guard ở trang Admin | Google sign-in hiện có, session loading/error/denied/expired theo API, sign-out | `/api/admin/session`, Better Auth |
| 14 | `/dashboard` | KPI đúng nhãn, audit gần đây, shortcuts | `/api/admin/dashboard`, `/api/health` |
| 17B | `/games` | Search/filter/paging, version/status, preview, action lifecycle hiện có | `/api/admin/games`, `/api/admin/games/[id]`, visibility API |
| 16E | `/games/new` | Form mechanic/data, validate, draft/publish hiện có, lỗi trường/submit | games validate + create APIs |
| 16B | `/games/[id]/preview` | Canvas, hero selector và controls thực sự có; loading/error/restart/return | Game detail + bridge hiện có |
| 17 | `/curriculum` | Vùng/topic/skill, coverage nội dung, verified/unverified, form hiện có | `/api/admin/curriculum` |
| 15B/16A overview | `/documents` | Jobs, counts/dispositions, job status và cleanup status tách biệt | `/api/admin/documents` |
| 15A/20A | `/documents/upload` | Fixture mode có nhãn; upload thật gated đến khi integration xác minh; lỗi/submit/return | document upload API |
| 15C/16A/16D | `/documents/[jobId]/review` | Đối chiếu nguồn nếu có, sửa từng câu, dispositions, summary/finalize dialog | job detail, question update, finalize APIs |
| ADM-19 | `/exams` | List/status/version/count, all/selected dispatch dialog | exams + dispatch APIs |
| ADM-19 builder | `/exams/new` | Chọn published revisions, giữ selection qua paging, thứ tự/N items, fields đang hỗ trợ | games summary + exams APIs |
| ADM-18 | `/users` | Gia đình/tối đa ba hồ sơ bé, avatar theo `chosenAvatarId`, paging/search, read-only | `/api/admin/users` |

Không tạo processing/edit/user detail/exam detail routes hay analytics mới chỉ vì spec đề cập. Action chưa có endpoint phải ghi ngoài scope/chưa hỗ trợ, không dựng nút giả. Trước sửa trang, đối chiếu method/payload/response source.

**Route docs:** Cập nhật route thực có ở Admin anchors trong inventory/MASTER_PLAN/FULL_SCREEN_FLOW/sidecar; route chưa có giữ proposed. Giữ IDs và acceptance. Sửa nhận định “chưa có Admin code” đã lỗi thời tại đoạn liên quan, không viết lại tài liệu ngoài phạm vi.

## 4. Design contract

### Visual/layout

- Primary `#5C3D2E`, shell `#FDFBF7`, surface trắng, border stone/slate nhạt, accent `#FF9F1C`. Success emerald, warning amber, error rose, neutral slate; dùng semantic tokens.
- System font tiếng Việt, body 14–16px, heading 24–28px, số KPI tabular. Không thêm tải Google Fonts để hoàn thành task.
- Amber có chữ tối; kiểm contrast WCAG AA. Status có text/icon, không chỉ màu.
- Sidebar khoảng 260px desktop; drawer tablet/mobile; breadcrumb một nơi, content `min-w-0`. KPI grid 1/2/4 cột; table cuộn trong container.
- Review hai cột desktop; màn nhỏ xếp dọc hoặc đổi vùng xem bằng tab. Không ép source/form đến mức không thao tác được.
- Tiêu đề/feedback nghiệp vụ tiếng Việt; bỏ Screen ID và “Phase 2 Live” khỏi sản phẩm, giữ trong docs.
- Lucide cho Web Admin; giữ logo Google/brand chuẩn. Avatar reuse asset đúng profile; không thay bằng nhân vật mẫu. Không thêm Lucide vào game client.
- Không cần ảnh AI trang trí; reuse asset hợp lệ hiện có. Không crop mockup làm runtime asset.

### Components

Tạo `src/components/admin/` theo nhu cầu: shell, `PageHeader`, `MetricCard`, `StatusBadge`, `DataTable`, `FilterToolbar`, `EmptyState`, `LoadingSkeleton`, `ErrorState`, `FormField`, `ConfirmDialog`, `MutationFeedback`. Không kéo nguyên starter repo hoặc thêm TanStack Table/Recharts nếu bảng hiện tại không cần.

Badge mapping riêng cho lifecycle/job/disposition/cleanup/exam; unknown hiển thị neutral “Chưa xác định”. DataTable giữ cursor paging, không bịa tổng trang khi API không có total. Form/dialog primitives hỗ trợ keyboard thực sự, không chỉ đổi style.

### Interaction/data

- Semantic table/form; label từng input; icon button có accessible name; active nav `aria-current`; focus-visible.
- Drawer/dialog có focus trap, Escape phù hợp trạng thái pending, return focus, title/description. Confirm disabled khi đang gửi; lỗi ở ngay dialog.
- Initial loading dùng skeleton; background refresh giữ dữ liệu. Empty chỉ sau successful request; error có retry. Mutation pending/success/failure rõ, không success trước response.
- Giữ 401/403 session/cache behavior. Sign-out dùng Better Auth đang cài, clear cache nhạy cảm/đóng shell; không fake role hoặc thêm password/MFA form khi backend chưa hỗ trợ.
- Search/filter theo capability API, reset cursor khi đổi filter; không tìm riêng trang hiện tại rồi gọi là toàn kho.
- Dirty forms không bị refetch ghi đè; cảnh báo trước navigation mất nội dung. Exam selection/order giữ qua search/paging. QueryClient không tạo lại mỗi render.
- Hide prerequisite 409 giữ trạng thái cũ và giải thích lỗi. Draft/publish/hidden là hành động khác nhau; không dùng toggle publish mọi bản nháp.
- Recipient picker có thể dùng users DTO nếu đủ; giữ selected child IDs qua paging. Broadcast là snapshot cloud profiles theo backend, không phải toàn lớp chưa có model.

### Dữ liệu trung thực và integration gate

- KPI: “Tổng game” (`totalGames`) + published count; “Tài liệu đã nạp” (`totalJobs`); “Tổng bộ đề” (`totalExams`) + “Hồ sơ được giao đề” (`totalDispatches`, count assignment); “Hồ sơ bé” (`totalChildren`). Không suy active/đã nộp/tiến độ/xu hướng.
- Không render 0 như số liệu thật khi pending/error; không dùng trend/sparkline mẫu. Health có thể trả 503 kèm JSON: xử lý status/body, timeout/network/stale; không đọc ENV.
- OCR stepper theo persisted status; không timer/% giả. Fixture banner “Luồng thử nghiệm — chưa xác minh OCR/R2”; chỉ bật fixture flow, gate upload thật đến khi có integration evidence.
- Không có source crop: ghi “Chưa có nguồn đối chiếu”, không tạo ảnh giả. Confidence không tương đương deterministic validation hoặc revision acceptance.
- Finalize demo chỉ báo kết quả DB/test; `purged` hiện có chưa chứng minh xóa R2. Không hiện “Đã xóa vĩnh viễn”/ACK giả. Không xóa yêu cầu all-copy purge khỏi scope Phase 2; chỉ ghi chưa hoàn tất integration.
- Giữ SGK verified/unverified; không hardcode “10 bài SGK”, topic count/mapping. Năm vùng Phase 3 chưa active không trình bày như kho nội dung hoàn chỉnh.

## 5. Các gói triển khai

### A — CSS foundation

1. Kiểm tra source mới nhất, bảo toàn edits hiện có; xử lý xung đột skill và route trong artifact trước code.
2. Thêm devDependencies `postcss`, `autoprefixer`; thêm `lucide-react`, `clsx`, `tailwind-merge` theo nhu cầu. Chọn helper version tương thích Tailwind v3; cập nhật `pnpm-lock.yaml` qua pnpm, không nâng Next/React.
3. Tạo PostCSS/Tailwind config và globals CSS với `@tailwind base/components/utilities`. Scan `./src/**/*.{js,ts,jsx,tsx,mdx}`; thêm shared paths chỉ khi thực sự chứa class.
4. Root CSS import/tokens; tránh class động Tailwind không scan được, dùng literal mapping.
5. Typecheck/build; kiểm CSS output có utilities và stylesheet được build. Founder kiểm API `/` và login sau Preflight.

### B — Components, shell, login, dashboard

Xây primitives, sidebar/drawer/breadcrumb, identity/sign-out/health; restyle guard và dashboard. Bỏ readiness giả, che fallback KPI khi DB unavailable. Sau khi Founder xác nhận cấu hình cần thiết, chạy server bằng script hiện có và báo URL thật. Founder review shell/dashboard trước rollout các nhóm trang còn lại.

### C — Bank, builder, preview, curriculum

Hoàn thiện `/games` → new/preview → return, sửa `/admin/games` links/redirects. Preserve bridge behavior; phát hiện thiếu isolation/origin/revision ghi blocker riêng, không tuyên bố preview production-safe. Curriculum dùng metadata dynamic/verified. Founder review flow.

### D — Documents, review, finalize

Hoàn thiện list/upload/review/dispositions/finalize với fixture banner/integration gate. Chỉ bật controls backend hỗ trợ; summary counts khớp DTO, bảo vệ dirty form. Founder review fixture, không coi là OCR/R2 acceptance.

### E — Users, exams, dispatch

Hoàn thiện read-only family/child list, composer và recipient dialog. Giữ pinned revisions, ordered selection qua paging và dispatch payload. Pending/error/duplicate-click feedback rõ. Founder review.

### F — Regression/handoff

Chạy checks phù hợp, sửa regression do redesign, đồng bộ docs và evidence. Build xác nhận compilation, thẩm mỹ/integration có gate riêng; không nâng toàn Phase 2 thành production-ready.

## 6. File thay đổi và tài liệu

| File/path | Công việc |
|---|---|
| `apps/web/package.json`, `pnpm-lock.yaml` | CSS/icon/helpers; lint script/config nếu đưa vào acceptance |
| `apps/web/postcss.config.js`, `tailwind.config.ts` | Pipeline Tailwind v3 |
| `apps/web/src/app/globals.css`, root `layout.tsx` | Tokens/base/import |
| `apps/web/src/components/admin/*`, `(admin)/layout.tsx` | Components/shell/navigation |
| `apps/web/src/lib/admin-query.tsx` | Restyle guard/error/paging, giữ session/query/cache behavior |
| Page files trong §3 | Trang chính, trang con/dialog và route fixes |
| `README.md`, `SETUP_AND_DEPLOYMENT.md` | Dependencies/scripts/URLs/manual QA/giới hạn integration theo runtime |
| README Phase 2, inventory, Admin anchors/sidecars | Handoff, routes/states và evidence |
| Router/skills-lock/Admin skill | Đồng bộ xung đột theo Founder; sửa mô tả Tailwind thành v3 |

Không đổi API/schema/worker/game runtime mặc định. Nếu cần backend change, nêu file/contract/test trong artifact và xin bổ sung scope trước phần đó; tiếp tục UI độc lập.

Không cần ENV mới cho redesign. Rule 5 yêu cầu đồng bộ `.env.example`, Rule 13 cấm đọc mọi `.env*`: không tự mở/sửa template; ghi “không thay ENV” và để Founder xác nhận cách xử lý nếu template thật sự cần đổi. Không chặn viết CSS/components vì mâu thuẫn này.

## 7. Acceptance checklist

### Source/automated

- [ ] `pnpm --filter @math-for-kids/web typecheck` PASS.
- [ ] `pnpm --filter @math-for-kids/web build` PASS với cấu hình Founder cung cấp; không đọc/in secrets.
- [ ] Lint có script/lệnh cụ thể và PASS nếu cấu hình; nếu chưa có báo chưa chạy, không ghi PASS.
- [ ] CSS output chứa utility đại diện; content paths đủ; không dùng pipeline v4.
- [ ] Routes/links/redirects khớp §3; không còn prefix `/admin` trong runtime links đã sửa.
- [ ] Session/cache isolation/mutation invalidation được giữ; không trình bày dữ liệu mẫu như production.
- [ ] Nếu đổi logic, test có mục tiêu cho health 503/body, session expiry, selection qua paging, pending/conflict. Không viết test mirror markup.
- [ ] Nếu thay auth/query logic, chạy security regression phù hợp hiện có; không chạm game runtime ngoài scope hoặc tự claim phase acceptance từ build.

### Founder manual

- [ ] Desktop 1440/1920, tablet khoảng 768, mobile khoảng 390: sidebar/drawer/header/cards/forms thao tác được; table cuộn trong container.
- [ ] Keyboard Tab/Shift+Tab/focus; Escape/return focus; icon labels và status không chỉ màu.
- [ ] Login states/sign-out/account change không lộ cache cũ; trang API `/` không hỏng.
- [ ] Loading/empty/error/retry/health degraded/network; không readiness/KPI giả.
- [ ] Bank search/filter/paging, create validate/draft/publish, hide conflict, preview/return, curriculum verified states.
- [ ] Fixture review/edit/disposition/finalize giữ dirty form; không nhận nhầm OCR/purge thật.
- [ ] Users read-only/avatar đúng; exam selection qua paging/order/dispatch all-selected và mutation feedback.
- [ ] Không mất chức năng hiện có hoặc thay lịch sử/sao/ví/đồ của bé.

### Handoff

Ghi files, commands/checks thực sự chạy, URL server thực sự mở, phản hồi Founder, issues ngoài scope và trạng thái từng gói. Chưa QA dùng `implemented-awaiting-Founder-QA`, không tự ghi accepted. Không commit/push/deploy. Plan này không phê duyệt/hoàn tất mobile-voice plan hoặc toàn Phase 2.

## 8. Prompt giao Antigravity

> Đọc `docs/phases/phase-02-admin-platform/admin-ui-redesign-plan.md` theo `phase-workflow-navigator`. Đưa plan vào Interactive Artifact với RequestFeedback/UserFacing bật để Founder review. Đây là task khôi phục CSS và redesign Admin hiện có; giữ Tailwind v3, Next.js 14, route không prefix `/admin`, auth/query/API contracts và game client. Chốt xung đột skill trước code. Sau khi Founder duyệt, làm A+B trước, chạy checks/server và báo URL để manual QA, sau đó tiếp tục các gói theo gate. Bao phủ trang con/dialog, dữ liệu thật, fixture/OCR/R2 chưa xác minh có nhãn/gate. Không thêm Seed DB/class analytics/voice; không đọc ENV, tự mở browser hoặc commit/push/deploy. Đồng bộ docs và evidence đúng thực tế.
