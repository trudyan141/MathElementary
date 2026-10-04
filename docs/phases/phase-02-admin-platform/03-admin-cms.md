> **Runtime 02/10/2026:** Quyền Admin được xác thực trực tiếp qua Google OAuth + `ADMIN_EMAILS`. Toàn bộ cơ chế mã OTP/MFA nội bộ đã BÃI BỎ HOÀN TOÀN theo chỉ đạo của Founder để tối ưu trải nghiệm và loại bỏ lỗi cản trở khi lưu nháp. Sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai. [Source/evidence/hạn chế](runtime-integration-report.md).

# Phase 2.3 — Versioned backend & Admin implementation

## Read first

Approved [plan](implementation-plan.md) §§2–7, [inventory](screen-inventory.md), mockups/resources; source schema/auth/ledger/practice/path/session/closet. Master §§5–9/O. Web UI skill chỉ Admin; canvas theo game skills. Không tự mở browser.

## 2.3A — Migration và authorization

- Additive versioned/checksummed migration, idempotent seed; giữ actual game_* tables/text IDs, Better Auth migrations. Không thực thi conceptual users/children DDL cũ.
- Shared template schema/registry/generator/validator; nf_009 explicit story variant giữ legacy IDs/proofs/practice; 03D capability practice-only tới khi thực sự extended/reviewed.
- Server Admin membership/capabilities, MFA và audited bootstrap; exact API role/MFA/origin/CSRF gates, compatible Google parent sign-in. Không tự nâng Google login thành Admin hay dùng dev dummy credentials production.
- Inspect installed Better Auth implementation trước chọn Admin/MFA plugin/options/migrations; verify OAuth → required second factor, enrollment/recovery/revocation. Không mặc định plugin đã bảo vệ social OAuth. Parent vẫn dùng flow đã hoàn tất.
- Gate: test DB schema/re-run/legacy profiles/attempts/rewards/import/delete, non-admin/MFA denial; không migrate Neon production để demo plan.

### Deliverables & Status (Hoàn thành Gói 2.3A — 01/10/2026)
- [x] **Database Schema mở rộng an toàn (Additive DDL):** Đã bổ sung trọn vẹn các bảng Phase 2 vào `apps/web/src/lib/schema.sql`: `game_region_catalogs`, `game_blueprints`, `game_blueprint_versions`, `game_level_placements`, `game_curriculum_nodes`, `admin_memberships`, `admin_audit_logs`, `admin_ingestion_jobs`, `admin_ingestion_questions`, `admin_job_outbox`, `game_exams`, `game_exam_versions`, `game_exam_items`, `game_exam_dispatches`, `game_exam_assignments`, `game_exam_runs`, `game_exam_responses`, `game_exam_rewards`. Bảng `game_attempts` được mở rộng thêm `run_mode` và `blueprint_version_id`.
- [x] **Idempotent Content Seed Script:** Viết `apps/web/scripts/seed-phase2-content.mjs` nạp 6 vùng canonical và import 10 game Phase 1 thành `version = 1`, `published`, gắn vào đường đi `number_forest`. Bổ sung script `pnpm run db:seed:phase2`.
- [x] **Admin Authentication & Authorization:** Viết `apps/web/src/lib/admin-auth.ts` hỗ trợ xác thực Admin session, kiểm tra Role (`admin`/`editor`), bootstrap email quản trị viên an toàn qua biến môi trường `ADMIN_EMAILS`, và hàm ghi audit log `recordAdminAudit`.
- [x] **API Route kiểm tra phiên Admin:** Hoàn thành `apps/web/src/app/api/admin/session/route.ts`.
- [x] **Kiểm tra kiểu dữ liệu:** `pnpm --filter @math-for-kids/web typecheck` đạt **100% PASS**.
- [x] **Sẵn sàng chuyển sang Gói 2.3B:** Manual bank, Catalog dynamic API & Phaser Review Canvas.


## 2.3B — Manual bank/catalog/preview

- Admin shell/dashboard/bank/curriculum/placements/manual builder, revision conflicts, validation/review/publish/hidden; lifecycle và reviewed state độc lập.
- Same-build Phaser iframe preview với memory-only stores, revision bridge/origin checking; không ghi local player data/production APIs. Publish kiểm revision-matched acceptance ở server.
- Repository/DTO versioned; migrate learning-validation/profile-import/complete-level/shared practice/path/session và mọi gameplay/result/retry/journal/mailbox seed consumer. Giữ v1 generator archive/legacy queue; không dispatch game mới theo hardcode nf ID.
- Hotspots: regionPath/lessonSession/tapCount/puzzleGate, services/api/practiceSession/offline/eventStore, gameplay/result scenes và offline-cache-plugin. Inspect latest diff, preserve DONE map/closet rigs/price/ON-OFF.
- Completion proof phải cùng child/mode/version/instance và authorized run; original retry carry-forward correct slots theo source run, không ghép latest answers từ unrelated runs/exam/practice.
- Gate: seed parity/twice-run/legacy import/offline versions/v1-run-v2-publish/hidden-prerequisite; manual payload chơi đúng, preview no writes; current wallet/cosmetics tests pass.

## 2.3C — OCR/finalization

- R2 signed intent/server bytes validation, conversion worker, persisted job status/retry/cancel; synthetic fixtures trước provider integration.
- Worker Node process riêng, Postgres leases/concurrency/outbox/idempotence/crash recovery; Handler chỉ enqueue/status. Document actual host/startup/env, không giả Vercel request giữ background process.
- Config supported Gemini model, schema/prompt/version; quality per field/page/bbox/missing-data/unsupported review. No inferred data, no auto changing source to fit template.
- Whole-document finalize sau tất cả dispositions + matching previews; publish/approved-hidden/discard + immediate tracked purge R2/render/crops/temp/Google files. Cleanup ACK/failure/retry honest; chưa xóa crop khi chỉ duyệt câu đầu.
- Gate: text PDF/scan/DOCX/image/failures/source meaning/no hallucination, finalize partial reject, purge proof và retry; no fake OCR success.

## 2.3D — Learners và exam Admin

- ADM-18 read-only paginated family/three child/history/wallet/equipped support; optional fullName/PII redacted by default, no local guest claims, no arbitrary balances/unlocks/account takeover.
- ADM-19 draft/publish exam immutable N items, supported revisions, reward eligibility, snapshot all/selected child recipients, idempotent dispatch, explicit withdrawal/results first/retry/practice.
- Assignment/run/response/reward APIs; exam grant ledger + wallet UPDATE trong same transaction/row lock như cosmetics. Preserve inventory/equipped/progress, no base/quest awards, no client-claimed prices/rewards.
- Extend child deletion/tombstones và owner queues; results/paging theo actual outcomes, không fake mastery.
- Gate: audience snapshot/ownership/concurrent dispatch/reward/purchases, archived version progress/reconnect/resume. URLs và test account operator-configured cho Founder manual QA.

## Tracking

README phase ghi từng subgate, actual scripts/migrations/routes/results và config/host limitations. README/.env.example cập nhật khi runtime tạo scripts/env. Giữ Phase 3 five-region content/new mechanics deferred.


### Form tạo game dễ hiểu — 02/10/2026

- Picker tìm theo tên/nhóm, cuộn tối đa 320px: hiện 17 mẫu biên soạn thuộc 13 mechanic runtime. Con số trên giao diện được tính trực tiếp từ `GAME_TEMPLATES` (tổng mẫu) và số mechanic duy nhất trong registry; không hardcode. Phase 3 không tự mở.
- Form hiển thị tham số đúng mẫu; compiler server tính đáp án. “Kiểm tra luật và đáp án” kiểm phạm vi, phép tính, lựa chọn và đáp án; không kiểm SGK, không thay chơi thử. Có tooltip và giải thích ba mức tư duy bằng ví dụ; mức này không phải điểm/xếp hạng bé.
- Không bắt nhập mã skill/số chủ đề. Chọn mục tiêu bằng tên từ curriculum lớp 1 của vùng; server lấy mã/chủ đề canonical. Không chọn vẫn lưu nháp/chơi thử được (`unmapped`, topic 0), không gán mặc định giả “đã đối chiếu SGK”. Publish giữ gate mục tiêu verified và preview đúng revision.
- Sau lưu chuyển thẳng sang chơi thử. Tại preview có thể bổ sung/đổi mục tiêu bằng tên: PATCH tạo revision mới, đưa về draft, giữ nguyên revision/proof/exam snapshot cũ; phải chơi thử và xác nhận revision mới. Xung đột active version trả 409, node sai vùng trả 400; ghi API vẫn author + MFA.
- Không thêm ENV hay migration. Giọng đọc browser mặc định, AUDIO-001 natural tiếng Việt + phản hồi tức thì vẫn OPEN. Không tự mở browser; Founder manual kiểm bố cục/chạm/Canvas.

### Preview Canvas động khi biên soạn — 03/10/2026

- `/games/new` và `/games/[id]/edit` dùng layout form trái, preview Phaser phải trên desktop; breakpoint nhỏ xếp dọc. Preview và lưu lấy cùng dữ liệu form, đi qua cùng compiler server để hiển thị mechanic, prompt và gameplayData.
- Draft gửi qua `PREVIEW_START` theo session nonce/origin đã xác thực; session bootstrap đọc GAME_ORIGIN từ server. Static preview khóa thao tác game và không chấp nhận proof, không lưu local/cloud data. Lỗi compile giữ thông báo và config hợp lệ cuối cùng.
- Lỗi create trả code hữu ích cho schema thiếu, catalog/seed lệch và placement conflict; không gửi SQL detail hoặc secret về trình duyệt. `ADMIN_SCHEMA_OUT_OF_DATE` yêu cầu `pnpm --filter @math-for-kids/web db:migrate`; catalog drift cần migration rồi `pnpm --filter @math-for-kids/web db:seed:phase2` trên môi trường Founder chọn.
- Không thêm ENV, migration hay dependency cho preview. GAME_ORIGIN, migration gameplay và seed hiện có được tái sử dụng. Source check không thay thế Founder manual UI/Canvas QA.


### Theme shadcn và form validation — 02/10/2026

Founder yêu cầu thay toàn bộ theme Admin và cho phép components/dependencies/skill GitHub. Đã rà nguồn đang duy trì: [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin) (15.5k sao tại thời điểm rà), [Kiranism dashboard](https://github.com/Kiranism/next-shadcn-dashboard-starter) (7.1k), [shadcn-ui/ui](https://github.com/shadcn-ui/ui) (125k). Đây là mẫu tham khảo và thư viện upstream; không phải nghiên cứu thống kê toàn thị trường CMS 2026. Các pattern chọn: semantic tokens, light/dark, sidebar compact, data table, Radix keyboard tabs/tooltip, field validation. Giữ Next14/React18/Tailwind3 thay vì bê nguyên starter Next16/Tailwind4 vào source.

- Cài [skill chính thức shadcn](https://github.com/shadcn-ui/ui/tree/d75a96ab781f3d659be1ad287347d5887ce9f2fc/skills/shadcn) bằng skill-installer; có ở `~/.codex/skills/shadcn` và `.agents/skills/shadcn` cho Antigravity. Entry matches commit `d75a96ab`; [manifest hashes](shadcn-skill-provenance.json). Upstream MIT license lưu cùng bundle và UI sources. Skill local admin-cms-ui-ux được viết lại thành project adapter, công khai đây là skill tự viết, không giả skill từ repo.
- CLI chính thức nhận diện Tailwind v3/Radix và thêm Button/Card/Tabs/Tooltip/Input/Alert/Badge/Skeleton/Field/Label/Separator vào `apps/web/src/components/ui`. `components.json` lưu aliases. Card/Alert có điều chỉnh theme/adapter; Field responsive classes chuyển từ container-v4 sang breakpoint v3. Dùng component source, không chỉ cài package rồi bỏ đó.
- Thay CSS nền tảng, bật Preflight để loại viền browser outset; bỏ style body warm và selector specificity cao. Theme slate/indigo, Inter Variable bundle local (có Vietnamese), card trắng/viền mảnh, sidebar248px/topbar68px, các trang dùng semantic surface/text/border. Chế độ tối lưu riêng `math-admin-theme` trong localStorage; không đụng game progress/audio. Native modal explicit margin:auto sau reset.
- Thay action buttons toàn Admin, KPI dùng Card, feedback dùng Alert/Badge/Skeleton. Curriculum dựng lại bằng Tabs/Card, cuộn ngang khi hẹp, tìm kỹ năng/chủ đề, technical IDs thu gọn, tỷ lệ xuất bản dùng dữ liệu thật. Tạo game từ kỹ năng truyền nodeId và prefill vùng Rừng Số Học được hỗ trợ.
- React Hook Form + Zod cho metadata tạo game, thêm kỹ năng và tạo đề; inline FieldError/aria-invalid, kiểm whitespace/độ dài/ID/số nguyên/phạm vi. Giữ constraint phần thưởng UI hiện có. Server math compiler/MFA/publish/revision gates giữ nguyên, client schema không thay server validation.
- Không thêm ENV hoặc migration. Dependencies web: Radix primitives, cva/clsx/tailwind-merge, react-hook-form/@hookform/resolvers, @fontsource-variable/inter; Zod hiện có được tái sử dụng. Local và Vercel chỉ install lockfile + build Web/redeploy source khi Founder yêu cầu; không lấy key mới cho theme. `.env.example` chỉ append comment write-only.

Files: globals.css/tailwind.config/components.json/root layout; mọi page dưới `apps/web/src/app/(admin)`, admin ui/mfa/theme-toggle, admin-query; lib utils/admin-form-schemas; UI registry sources và licenses; web package.json/pnpm-lock; check-admin-style/check-phase2; router/skills-lock/project adapter/upstream skill bundle; đồng bộ README/SETUP/phase docs. Source giữ working tree, không commit/push/deploy. Browser manual QA chưa được thực hiện theo Rule 8; không dùng build PASS để khẳng định Founder đã hài lòng thị giác.

## Form ra đề trực quan cho 49 mẫu — 04/10/2026

`/games/new` và `/games/[id]/edit` dùng cùng form dành cho giáo viên: phép tính xếp theo biểu thức (đáp án tự tính), dropdown tiếng Việt cho hình/bối cảnh hợp lệ, ô chọn trực tiếp cho bảng số/mô hình, hàng nhập cho vật/độ dài/trạm xe và từng câu trong thử thách 10 câu. Không hiện JSON, schema/version, seed, mã asset hay tham số không dùng ở màn hiện tại; các giá trị nội bộ và metadata của bản đã lưu được giữ khi sửa. Trang Edit có đủ ba câu của thử thách cũ; hai trang dùng chung trường dữ liệu.

Sửa lỗi preview của dãy số/cộng/trừ/so sánh/story/boss: `LessonSession` nhận blueprint phải giữ screen mapping từ compiler, không gán screenId rỗng. Preview báo lỗi khởi tạo thay vì xác nhận đang chạy trên màn fallback.

A06/S05 hai phép tính dùng ba vùng ngang riêng: khay lấy thêm bên trái, xe/bàn giữa chứa số hiện tại, giỏ bên phải chỉ nhận vật đã bớt/tặng. Props thu nhỏ giữ tỉ lệ, không đè nhau; dấu tính/bước và lời đọc liên kết thao tác với biểu thức. Giữ blueprint và phiên bản v2/v3 đã lưu; không tự kích hoạt tuyến v3. Reuse canonical assets, không tạo/cắt mockup.

Kiểm tra: `pnpm check:teacher-forms` render cả 49 form trong Node, compile default, kiểm lesson sessions/đáp án, chỉnh biểu thức/token/tuần/trạm/boss và metadata; kiểm 6.094 cấu hình hai phép tính cùng các bước chuyển vật. `pnpm check:template-gallery` và Web/Game typecheck PASS. Không browser/ENV/DB/R2 thật trong kiểm tra. Fingerprint source Game/shared-types tự làm hết hiệu lực bộ ảnh gallery cũ; batch hiện có cần chụp lại đủ canonical catalog. **Ảnh WebP thực tế, Canvas/mobile/touch/voice và Founder manual QA pending.**

Không thêm ENV/key/service/dependency/migration. Local và Vercel dùng cấu hình hiện có; phát hành đồng bộ Web/Game khi được Founder cho phép.
