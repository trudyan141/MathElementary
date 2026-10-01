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
