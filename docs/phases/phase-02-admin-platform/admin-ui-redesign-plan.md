> **Theme superseded 02/10/2026:** Founder bác bỏ warm/cream/amber Admin, cho phép thư viện/skill GitHub. Theme hiện hành là slate/indigo, Inter Variable, light/dark; shadcn new-york/Radix trên stack Next14/React18/Tailwind3. [Implementation/evidence](runtime-integration-report.md#theme-shadcn-và-form-validation--02102026). Chỉ bảng màu và component/style được thay; gate nghiệp vụ giữ nguyên.

> **Runtime 02/10/2026:** AUTH/MFA, sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai theo yêu cầu Founder. [Source/evidence/hạn chế](runtime-integration-report.md); trạng thái cũ nói “chưa có source/chỉ fixture” được thay bởi cập nhật này. Migration, cấu hình dịch vụ và Founder QA còn pending. Browser audio mặc định; AUDIO-001 vẫn OPEN.

# Kế hoạch sửa CSS & tái thiết kế Admin CMS

> Cập nhật: 02/10/2026. Trạng thái: Founder đã yêu cầu triển khai; UI đã code 02/10/2026, chờ manual QA. Xem [báo cáo triển khai](admin-ui-implementation-report.md) và [issues còn mở](open-issues.md). Chưa nghiệm thu toàn Phase 2.
> Phạm vi: Web Admin `apps/web`, gồm sáu phân hệ nghiệp vụ, trang cấu hình audio hiện có, đăng nhập, các trang con và dialog.
> Antigravity phải đưa nội dung này vào Interactive Artifact Plan với `RequestFeedback: true`, `UserFacing: true` theo Rule 11. File plan không tự thay thế thẻ tương tác hoặc xác nhận phê duyệt của Founder.

## 1. Mục tiêu và ranh giới

Hoàn thiện pipeline CSS hiện có để utility classes hoạt động trên toàn Admin, sau đó thống nhất giao diện quản trị tiếng Việt: dễ đọc dữ liệu, dễ biên soạn, rõ trạng thái và thao tác. Giữ nhận diện nâu/kem/hổ phách; dùng Lucide trong Web Admin.

- Giữ Next.js 14.2.13, React 18, **Tailwind v3**, TanStack Query v5 và API contracts hiện có. Không nâng framework/Tailwind v4 trong lượt redesign.
- Bảo toàn Admin session, authorization, origin checks, cache theo tài khoản, cursor pagination, mutation invalidation và form chưa lưu.
- Learners read-only; không sửa ví/sao/inventory/equippedItems/avatar/tiến độ. Hide/delete game không làm mất lịch sử học tập.
- Không sửa game client/Phaser runtime, campaign/exam gameplay, voice, schema hoặc worker để phục vụ redesign. Preview chỉ hiển thị dữ liệu tới khi có sandbox thật; không mount game thường và nhận định đã isolated.
- Không thêm Seed DB button, quản lý lớp, analytics mới, command palette hoặc chart library. Trang `/settings/voice` đã có: làm đẹp UI hiện có, không thêm provider hoặc giải bài toán TTS trong task này.
- Không đọc `.env*`/secrets, tự mở browser, migrate/seed production, deploy, commit/push. Founder manual QA theo quy định hiện hành.
- Root CSS/Preflight có ảnh hưởng trang API `/` và login: đưa cả hai vào regression checklist.

## 2. Nguồn chuẩn và audit trước triển khai

Đọc [README Phase 2](README.md), [package Admin](03-admin-cms.md), [screen inventory](screen-inventory.md), [verification](05-verification.md), và các phần Admin liên quan trong MASTER_PLAN/FULL_SCREEN_FLOW. Dùng `phase-workflow-navigator`, `admin-cms-ui-ux`; đọc skill TanStack Query khi sửa lớp query.

Sidecar cần đối chiếu: `mockups/admin_auth_and_dashboard.prompt.md`, `admin_game_builder_and_bank.prompt.md`, `admin_document_pipeline.prompt.md`, `admin_learners_and_exams.prompt.md`. Chúng cung cấp intent thiết kế, có route/chức năng chưa khớp runtime; không dùng làm bằng chứng chức năng đã có hoặc lý do tự mở rộng scope.

| Finding đã kiểm tra | Quyết định |
|---|---|
| Source 02/10 đã có Tailwind v3/PostCSS/global CSS import/Lucide; content chỉ scan `settings/voice`, Preflight đang OFF | Mở scan toàn `src`, hoàn thiện tokens/components; chỉnh file hiện có, không dựng lại pipeline hoặc cài dependency trùng. Giữ Preflight OFF trong lượt này, base styles scope Admin để bảo toàn trang API |
| Runtime dùng `/dashboard`, `/games`, `/documents`…; `(admin)` là route group | Giữ URL runtime, không thêm `/admin`. Sửa link/redirect lệch trong manual builder |
| Shell hardcode Postgres ready; `/api/health` trả `database.connected` | Badge lấy health thật; có checking/degraded/unavailable, không nhấp nháy liên tục |
| Dashboard API có counts và fallback số mẫu khi không có pool | Nhãn đúng count; khi DB unavailable che KPI/audit bằng unavailable, không hiển thị mẫu như production |
| Upload handler đọc fixture; finalize ghi `purged` trong DB nhưng chưa có thao tác xóa R2 thực trong handler | Gắn nhãn luồng thử nghiệm, gate upload thật; không tuyên bố OCR/purge thật hoặc tạo ACK giả |
| Curriculum DTO chỉ có regions/nodes/gameStats | Coverage nội dung theo dữ liệu, giữ verified/unverified; không thêm mastery học viên |
| Web chưa có script lint | Nếu lint là gate, cấu hình script cụ thể; không suy root lint thành Web lint PASS |
| Router/lock yêu cầu `ui-ux-pro-max-skill` nhưng chưa thấy local; skill Admin mới ghi v3/v4 với cấu hình v3 | Quyết định triển khai theo yêu cầu Founder: dùng `admin-cms-ui-ux` local + navigator, đồng bộ router/lock theo phạm vi Admin; không cài skill mới. Sửa mô tả kỹ thuật thành v3 |

Audit UI này không xác nhận MFA, preview isolation, OCR/R2 hoặc production integration đã đạt. Giữ các yêu cầu security của Phase 2; phát hiện thiếu phải ghi issue, không trình bày tính năng là đã sẵn sàng.

### Quyết định audio hiện hành — Founder 02/10/2026

Default dùng Web Speech/giọng sẵn có của browser/thiết bị, ưu tiên gọi đọc ngay theo tương tác, không chờ cloud synth/cache/network trên đường phát. Giọng và chất lượng phụ thuộc browser/OS, không ép preset cloud hoặc yêu cầu naturalness mới cho fallback. Không hứa 0ms tuyệt đối hoặc cùng giọng trên mọi máy. Không có giọng Việt/API phát được thì giữ visual help và feedback audio-unavailable hiện có.

Source default đã có `secondary.enabled=false`, `browser.enabled=true`; nhánh cloud-off gọi browser trực tiếp. Config đã publish/last-known-good có thể khác: chưa đọc DB hoặc kiểm bản deploy. Lượt UI giữ nguyên audio runtime/settings, không tự publish policy mới hoặc thay config DB.

[Issue AUDIO-001](open-issues.md#audio-001): chưa giải được tiếng Việt natural cùng phản hồi tức thì trên thiết bị mục tiêu. **OPEN**, không chặn redesign và không đóng khi UI đẹp/build PASS. VieNeu/Edge là hướng thử trước đây, chưa phải policy release mới được cam kết.

## 3. Ma trận màn hình, route, action và API

Sáu mục sidebar không có nghĩa chỉ sửa sáu file. Login hiện là guard trong `AdminQueryProvider`, không có route `/admin/login` độc lập.

| Screen/view | Route runtime | Nội dung/hành động | API/data owner |
|---|---|---|---|
| 13 | Guard ở trang Admin | Google sign-in hiện có, session loading/error/denied/expired theo API, sign-out | `/api/admin/session`, Better Auth |
| 14 | `/dashboard` | KPI đúng nhãn, audit gần đây, shortcuts | `/api/admin/dashboard`, `/api/health` |
| 17B | `/games` | Filter region/status/paging theo API, version/status, preview, action lifecycle hiện có | `/api/admin/games`, `/api/admin/games/[id]`, visibility API |
| 16E | `/games/new` | Form mechanic/data, validate, lưu draft; publish mới gated PUBLISH-001, lỗi submit | games validate + create APIs |
| 16B | `/games/[id]/preview` | Đọc active revision/payload; trạng thái sandbox chưa khả dụng PREVIEW-001, return/retry | Game detail + bridge hiện có |
| 17 | `/curriculum` | Vùng/topic/skill, coverage nội dung, verified/unverified, form hiện có | `/api/admin/curriculum` |
| 15B/16A overview | `/documents` | Jobs, counts/dispositions, job status và cleanup status tách biệt | `/api/admin/documents` |
| 15A/20A | `/documents/upload` | Fixture mode có nhãn; upload thật gated đến khi integration xác minh; lỗi/submit/return | document upload API |
| 15C/16A/16D | `/documents/[jobId]/review` | Đối chiếu nguồn nếu có, sửa từng câu, dispositions, summary/finalize dialog | job detail, question update, finalize APIs |
| ADM-19 | `/exams` | List/status/version/count, all/selected dispatch dialog | exams + dispatch APIs |
| ADM-19 builder | `/exams/new` | Chọn published revisions, giữ selection qua paging, thứ tự/N items, fields đang hỗ trợ | games summary + exams APIs |
| Audio settings hiện có | `/settings/voice` | Restyle status/preview/forms/history/actions đang hỗ trợ, giữ draft/dirty/conflict behavior; ghi browser default và issue OPEN | `/api/admin/voice-settings`, preview API và browser trên máy Admin |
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

### Trang cấu hình audio hiện có

- Đưa `/settings/voice` vào nhóm Cấu hình của sidebar; cùng shell, tokens, fields, feedback/dialog và responsive như các trang khác.
- Nêu rõ default browser theo quyết định Founder; riêng active revision lấy API và nhãn provider thực, không suy source default thành cấu hình đã publish. Nếu khác default, ghi khác biệt; không tự publish để ép đồng nhất.
- Bỏ các tuyên bố “0ms”, “100% miễn phí/0đ server vĩnh viễn”, “natural đã giải quyết” và “mọi máy cùng giọng”. Dùng mô tả “ưu tiên phản hồi nhanh; giọng tùy browser/thiết bị”.
- Giữ controls Edge/config hiện có trong khu vực tùy chọn/thử nghiệm, không tự bật cloud. Preview browser chỉ phản ánh máy Admin; không coi là bằng chứng iPhone/Pad. Giữ chức năng đang có nhưng không tạo nghe thử giả hoặc success giả.
- Browser default không phụ thuộc một danh sách giọng đã duyệt; UI có thể hiển thị voices thực có. Không đổi runtime selector trong task UI. Khi API chưa lưu được browser-only config, ghi issue hiện có, không fake save hoặc sửa backend âm thầm.
- Banner giới hạn ngắn: “Giọng đọc mặc định tùy thiết bị. Giọng Việt tự nhiên với phản hồi tức thì đang được nghiên cứu.” Không đưa chi tiết kỹ thuật provider/token vào flow của bé.

### Dữ liệu trung thực và integration gate

- KPI: “Tổng game” (`totalGames`) + published count; “Tài liệu đã nạp” (`totalJobs`); “Tổng bộ đề” (`totalExams`) + “Hồ sơ được giao đề” (`totalDispatches`, count assignment); “Hồ sơ bé” (`totalChildren`). Không suy active/đã nộp/tiến độ/xu hướng.
- Không render 0 như số liệu thật khi pending/error; không dùng trend/sparkline mẫu. Health có thể trả 503 kèm JSON: xử lý status/body, timeout/network/stale; không đọc ENV.
- OCR stepper theo persisted status; không timer/% giả. Fixture banner “Luồng thử nghiệm — chưa xác minh OCR/R2”; chỉ bật fixture flow, gate upload thật đến khi có integration evidence.
- Không có source crop: ghi “Chưa có nguồn đối chiếu”, không tạo ảnh giả. Confidence không tương đương deterministic validation hoặc revision acceptance.
- Finalize demo chỉ báo kết quả DB/test; `purged` hiện có chưa chứng minh xóa R2. Không hiện “Đã xóa vĩnh viễn”/ACK giả. Không xóa yêu cầu all-copy purge khỏi scope Phase 2; chỉ ghi chưa hoàn tất integration.
- Giữ SGK verified/unverified; không hardcode “10 bài SGK”, topic count/mapping. Năm vùng Phase 3 chưa active không trình bày như kho nội dung hoàn chỉnh.

## 5. Các gói triển khai

### A — CSS foundation

1. Kiểm tra source mới nhất, bảo toàn edits hiện có; dùng quyết định skill/route đã được Founder xác nhận cùng bản cuối.
2. Giữ PostCSS/autoprefixer/Lucide đã có; chỉ thêm `clsx`/`tailwind-merge` nếu cần và tương thích Tailwind v3. Cập nhật lockfile khi dependencies thật sự đổi, không nâng Next/React.
3. Chỉnh PostCSS/Tailwind/globals hiện có. Mở content scan `./src/**/*.{js,ts,jsx,tsx,mdx}`; thêm shared paths khi có class. Giữ Preflight OFF, base/token styles scope Admin; tránh CSS `.voice-settings button` hiện có đè utility màu/trạng thái mới.
4. Root CSS import/tokens; tránh class động Tailwind không scan được, dùng literal mapping.
5. Typecheck/build; kiểm CSS output có utilities và stylesheet được build. Founder kiểm API `/` và login sau Preflight.

### B — Components, shell, login, dashboard

Xây primitives, sidebar/drawer/breadcrumb, identity/sign-out/health; restyle guard, dashboard và trang audio hiện có theo §4; thêm banner AUDIO-001. Bỏ readiness giả, che fallback KPI khi DB unavailable. Sau khi Founder xác nhận cấu hình cần thiết, chạy server bằng script hiện có và báo URL thật. Founder review shell/dashboard trước rollout các nhóm trang còn lại.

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
- [ ] `/settings/voice` đẹp/responsive, state từ API thật, dirty/preview/save feedback đúng; không tự bật/publish cloud, không claim 0ms/natural; AUDIO-001 còn OPEN.
- [ ] Loading/empty/error/retry/health degraded/network; không readiness/KPI giả.
- [ ] Bank search/filter/paging, create validate/draft/publish, hide conflict, preview/return, curriculum verified states.
- [ ] Fixture review/edit/disposition/finalize giữ dirty form; không nhận nhầm OCR/purge thật.
- [ ] Users read-only/avatar đúng; exam selection qua paging/order/dispatch all-selected và mutation feedback.
- [ ] Không mất chức năng hiện có hoặc thay lịch sử/sao/ví/đồ của bé.

### Handoff

Ghi files, commands/checks thực sự chạy, URL server thực sự mở, phản hồi Founder, issues ngoài scope và trạng thái từng gói. Chưa QA dùng `implemented-awaiting-Founder-QA`, không tự ghi accepted. Không commit/push/deploy. Plan này không phê duyệt/hoàn tất mobile-voice plan hoặc toàn Phase 2.

## 8. Prompt giao Antigravity

> Đọc `docs/phases/phase-02-admin-platform/admin-ui-redesign-plan.md` theo `phase-workflow-navigator`. Đưa plan vào Interactive Artifact với RequestFeedback/UserFacing bật để Founder review. Đây là task khôi phục CSS và redesign Admin hiện có; giữ Tailwind v3, Next.js 14, route không prefix `/admin`, auth/query/API contracts và game client. Dùng `admin-cms-ui-ux` local theo quyết định Founder xác nhận cùng plan, đồng bộ router/lock mà không cài skill mới. Sau khi Founder duyệt, làm A+B trước, chạy checks/server và báo URL để manual QA, sau đó tiếp tục các gói theo gate. Bao phủ trang con/dialog và `/settings/voice` hiện có; browser audio default theo Founder 02/10, natural + phản hồi tức thì vẫn là AUDIO-001 OPEN. Chỉ restyle audio UI, không thay runtime/provider hoặc publish config DB. Dữ liệu thật, fixture/OCR/R2 chưa xác minh có nhãn/gate. Không thêm Seed DB/class analytics/provider; không đọc ENV, tự mở browser hoặc commit/push/deploy. Đồng bộ docs và evidence đúng thực tế.

## 9. Rà soát cuối và điểm Founder xác nhận

- Route: giữ URL runtime; stack: Next14/Tailwind3; CSS: mở scan, giữ Preflight OFF; scope: sáu phân hệ + audio settings hiện có + login/subpages/dialog.
- Audio: browser default, chất lượng tùy thiết bị; natural tức thì là issue OPEN, không chặn UI. Không thay DB policy/voice runtime.
- Skill: dùng local `admin-cms-ui-ux` và đồng bộ router/lock thay yêu cầu skill chưa cài. Đây là điểm xác nhận tài liệu trong lần duyệt bản cuối, không cần thêm package.
- Không còn câu hỏi sản phẩm bắt buộc để hoàn thiện bản này. Founder xác nhận bản cuối là căn cứ cho Antigravity code A+B; các đợt manual QA giữ theo §5/§7. Integration OCR/R2/audio natural còn mở riêng.
- Chưa đổi ENV: cập nhật README/SETUP theo quyết định; giữ nguyên `.env.example` do Rule13, ghi rõ không có biến mới. Không cản task UI.
