> **Runtime 02/10/2026:** AUTH/MFA, sandbox/publish gate, upload/OCR/purge worker và exam adapter/run/response đã được triển khai theo yêu cầu Founder. [Source/evidence/hạn chế](runtime-integration-report.md); trạng thái cũ nói “chưa có source/chỉ fixture” được thay bởi cập nhật này. Migration, cấu hình dịch vụ và Founder QA còn pending. Browser audio mặc định; AUDIO-001 vẫn OPEN.

# Phase 2 — Admin Platform, School Ingestion & Exam Inbox

## Handoff hiện tại — 02/10/2026

**Audio — quyết định hiện hành 02/10/2026:** Founder giữ default browser/Web Speech tùy thiết bị để ưu tiên phản hồi ngay; tiếng Việt natural đồng thời phản hồi tức thì chưa giải được. [AUDIO-001 OPEN](open-issues.md#audio-001), không chặn UI. Trang `/settings/voice` đã dựng tạm, nằm trong scope làm đẹp; không tự đổi/publish policy DB. Quyết định này thay policy ưu tiên VieNeu/Edge trước đây; source default browser ON/Edge OFF, deployment chưa xác minh.

**Admin UI redesign — triển khai 02/10:** [Báo cáo UI và audit](admin-ui-implementation-report.md), [plan đã triển khai](admin-ui-redesign-plan.md). Đã mở Tailwind scan toàn src, scope CSS Admin, làm lại shell/login, sáu phân hệ/audio/dialog và alias URL cũ. Chờ Founder manual QA. Canvas/publish, real upload/OCR/purge worker, MFA/capability và exam adapter đã code; xem runtime-integration-report.md. Lỗi start preview 503 được sửa bằng read-only ticket; lỗi khởi tạo Phaser sửa bằng init lifecycle hook. Notice/badge colors đã sửa Tailwind class scan trên toàn Admin; acceptance/publish vẫn cần MFA. Xem [issue backlog](open-issues.md), không dùng build PASS để đóng các gate này.

**Mobile/voice — lịch sử triển khai 01/10/2026, policy audio được thay bởi quyết định 02/10 ở trên:** [Plan chuyển màn & voice động](mobile-transition-vietnamese-voice-plan.md) đã được phê duyệt triển khai. Đã code Edge TTS tùy chọn → browser Web Speech fallback, dynamic exact-text/cache, Web Admin `/settings/voice` và giảm tải map views/handoff. [Báo cáo, số đo và phần cần Founder manual QA/deploy](mobile-voice-implementation-report.md). Giữ nguyên trạng thái nghiệm thu phase/gói performance trước đó; không tự chuyển Phase1 DONE hoặc claim mobile đã đạt FPS.

**Founder xác nhận Phase 1 DONE. Phase 2 có source Admin/backend và build/typecheck PASS; chưa nghiệm thu toàn bộ chức năng hoặc production integration.**

- **Gói 2.1 — Screen delta, contracts & mockups:** **HOÀN THÀNH**. Interactive Artifact Plan, Screen Inventory (`screen-inventory.md`), và 5 Design Manifest & Prompt Sidecars trong `mockups/`.
- **Gói 2.2 — Resource/asset audit & fixtures:** **HOÀN THÀNH**. `asset-resource-matrix.md` và fixtures kiểm thử (`fixtures/grade1-sample-exam.json`).
- **Gói 2.3A — Backend Foundation & CSDL:** **HOÀN THÀNH**. Schema 18 bảng mở rộng trong `apps/web/src/lib/schema.sql`, script seed idempotent `seed-phase2-content.mjs`, module `admin-auth.ts` và route `/api/admin/session`.
- **Gói 2.3B — Manual Bank, Catalog & Preview:** **PARTIAL**. Giao diện Admin Shell, Game Bank CRUD, Form Tạo Game Thủ Công (`/games/new`), API `/api/learning/catalog`, Cây kỹ năng SGK (`/curriculum`), và trang dữ liệu preview (`/games/[id]/preview`); Canvas sandbox/acceptance và server publish gate đã code; Founder QA pending.
- **Gói 2.3C — AI Ingestion Pipeline & Cloudflare R2 Purge:** **IMPLEMENTED — integration QA pending**. Trang Tải lên (`/documents/upload`), Split-View Rà soát OCR (`/documents/[jobId]/review`), Chốt duyệt fixture (Screen 16D); OCR/source review thật và verified R2 purge worker đã code; credentials/worker/QA môi trường thật pending.
- **Gói 2.3D — Learners & Exam Admin:** **HOÀN THÀNH**. Trang Quản lý học viên Read-only (`/users`), Soạn & Phát đề thi (`/exams`, `/exams/new`) với cơ chế Broadcast All & Targeted.
- **Gói 2.4 — Player inbox & Exam Path:** UI và owned inbox đã có; **đã có adapter pinned payload và API run/response; Founder QA pending**. Scene chưa opt-in `acceptsExamContext` bị chặn; completion thiếu proof trả 409, không cấp thưởng giả hoặc ghi tiến độ campaign.
- **Gói 2.5 — Verification & Production Readiness:** build/typecheck, Phase 1 regression và fixture security PASS; Founder manual QA/OAuth/cookie/OCR/R2 integration vẫn cần nghiệm thu. Các nhãn HOÀN THÀNH mô tả source deliverables, không chứng minh E2E production; MFA/capabilities còn AUTH-001.

**Release fixes:** Inbox và completion enforce session/origin/ownership; reward một lần theo persisted proof, bảo toàn ví và tủ đồ; xóa hồ sơ dọn exam FK. API URL/proxy, exact-origin CORS, production cookie và dynamic/no-store đã bổ sung. [Report](performance-implementation-report.md) ghi evidence và giới hạn; không suy ra toàn Phase 2 production-ready từ build.

## Scope

**Performance 01/10/2026:** Founder đã duyệt triển khai [plan](performance-optimization-plan.md); runtime tối ưu đã có, typecheck/build Game+Web và headless regression PASS. [Báo cáo kết quả/checklist](performance-implementation-report.md) ghi số đo ảnh/cache/SQL, giới hạn đo và gói còn cần profiling. Chờ Founder manual QA, chưa deploy; không suy ra toàn Phase2 đã nghiệm thu từ build. Phase1 accepted vẫn được giữ.

- Admin-only Grade 1 bank/manual builder/curriculum; upload PDF/DOCX/ảnh → async OCR → source review → same-runtime Phaser preview → whole-document finalize/publish/approved-hidden/discard → purge mọi source copy do ứng dụng quản lý.
- Additive Postgres/versioned catalog cho mọi seed consumer; bank không tự sửa core path. Sáu canonical region IDs; chỉ Forest active. Năm vùng/54 core levels còn lại thuộc Phase 3.
- Read-only learner/family/history support cho tối đa ba cloud profiles/parent; guest vẫn local. Không sửa ví/tiến trình/nhân vật tùy tiện.
- Exam version/dispatch từng childId, inbox thư đề, dedicated Exam Path, first/retry/practice và thưởng chống trùng; giữ remediation/campaign/practice đã hoàn tất.
- Kho đồ DONE: giữ 4 item/giá/slot/ON-OFF/rig/variants và cosmetics API; exam rewards cập nhật cùng wallet có row lock, không ghi đè inventory/equippedItems. Chi tiết impact trong plan §3.5.

## Thứ tự gói

1. [2.1 — Screen/contract design & mockups](01-screen-mockups.md).
2. [2.2 — Resource/asset audit & fixtures](02-assets.md).
3. [2.3 — Backend/Admin](03-admin-cms.md): A migration/auth → B manual bank/catalog/preview → C ingestion → D learners/exam Admin.
4. [2.4 — Player inbox & Exam Path](04-exam-client.md).
5. [2.5 — Verification/Founder acceptance](05-verification.md).

Client views lặp asset gap → review → code/check/run → Founder QA; art view sau có thể còn planned. Web Admin dùng CSS/Tailwind/web icons; canvas giữ canonical Chibi. Không tự mở browser/Chrome/browser subagent. Inspect latest diff trước sửa shared runtime, bảo toàn source DONE và mọi thay đổi ngoài scope.

## Quyết định mới cần review 2.1

Tên schema/API và `ADM-18`/`ADM-19`/`05A`; worker Node + Postgres queue; broadcast snapshot, reward eligibility, no hard timer và abandoned-source TTL là các quyết định của plan 2.1 cần đối chiếu evidence triển khai. Giữ SGK unverified tới khi đối chiếu. Credentials/worker host chỉ chặn integration cần chúng, không chặn design/fixtures. Source hiện đã có resource matrix/fixtures, schema/seed, Admin pages/routes và Exam scenes; danh sách “chưa có routes/migrations/pages/exam scenes” ở handoff cũ đã lỗi thời. Audit performance không xác nhận worker integration, purge, reward hay toàn bộ QA chỉ từ sự tồn tại file/build PASS.

**Fix chuyển view 01/10/2026:** Theo phản hồi PROD, bổ sung Canvas frame handoff qua preload và map reveal không fade qua nền clear. Xem [evidence/giới hạn](performance-implementation-report.md#regression-fix-chuyển-sceneview--01102026). Giữ Phase1 acceptance; chỉ regression fix, Founder manual QA production pending.

Form tạo game cập nhật 02/10: 9 mẫu, picker tìm kiếm có cuộn, mục tiêu bằng tên tùy chọn ở nháp; bổ sung mục tiêu tại preview bằng revision mới. Chi tiết và kiểm chứng ở [runtime report](runtime-integration-report.md#form-tạo-game-dễ-hiểu--02102026).

**Theme 02/10/2026 mới:** Founder thay warm bằng slate/indigo + Inter + light/dark. Đã cài skill upstream/shadcn components và RHF/Zod; [report](runtime-integration-report.md#theme-shadcn-và-form-validation--02102026). Manual visual QA pending, không đảo trạng thái nghiệm thu chức năng.

**Fix Edit → Preview 02/10:** Mutation nay chờ làm mới cache chi tiết game (cả inactive) trước khi điều hướng, tránh giữ activeVersionId cũ trong TTL 60s. Regression cache qua TanStack Query thật; Founder manual QA pending. Không đổi ENV/schema.

Kiểm chứng fix cache: `node scripts/check-admin-edit-cache.cjs` và Web typecheck PASS. `check-performance.cjs` còn lỗi fixture ExamLevelPathScene trước phần Admin cache; chưa xác nhận toàn bộ suite PASS.
