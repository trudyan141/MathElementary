# Phase 2 — Admin Platform, School Ingestion & Exam Inbox

## Handoff hiện tại — 02/10/2026

**Audio — quyết định hiện hành 02/10/2026:** Founder giữ default browser/Web Speech tùy thiết bị để ưu tiên phản hồi ngay; tiếng Việt natural đồng thời phản hồi tức thì chưa giải được. [AUDIO-001 OPEN](open-issues.md#audio-001), không chặn UI. Trang `/settings/voice` đã dựng tạm, nằm trong scope làm đẹp; không tự đổi/publish policy DB. Quyết định này thay policy ưu tiên VieNeu/Edge trước đây; source default browser ON/Edge OFF, deployment chưa xác minh.

**Admin UI redesign — bản cuối 02/10:** [Plan sửa CSS và Admin UI](admin-ui-redesign-plan.md) đã đối chiếu source; chờ Founder duyệt qua Antigravity Interactive Artifact. Bao phủ Tailwind v3 hiện có (scan còn hẹp), shell/login, sáu phân hệ, trang audio và trang con/dialog; giữ route runtime không prefix `/admin`, auth/query/API/game client. Fixture upload và purge chưa có integration evidence, không suy thành OCR/R2 production-ready. Chưa sửa runtime/acceptance; sau duyệt làm A+B rồi Founder manual QA. Xung đột skill và `.env.example` được ghi trong plan.

**Mobile/voice — lịch sử triển khai 01/10/2026, policy audio được thay bởi quyết định 02/10 ở trên:** [Plan chuyển màn & voice động](mobile-transition-vietnamese-voice-plan.md) đã được phê duyệt triển khai. Đã code Edge TTS → browser Web Speech 0ms fallback, dynamic exact-text/cache, Web Admin `/settings/voice` và giảm tải map views/handoff. [Báo cáo, số đo và phần cần Founder manual QA/deploy](mobile-voice-implementation-report.md). Giữ nguyên trạng thái nghiệm thu phase/gói performance trước đó; không tự chuyển Phase1 DONE hoặc claim mobile đã đạt FPS.

**Founder xác nhận Phase 1 DONE. Phase 2 có source Admin/backend và build/typecheck PASS; chưa nghiệm thu toàn bộ chức năng hoặc production integration.**

- **Gói 2.1 — Screen delta, contracts & mockups:** **HOÀN THÀNH**. Interactive Artifact Plan, Screen Inventory (`screen-inventory.md`), và 5 Design Manifest & Prompt Sidecars trong `mockups/`.
- **Gói 2.2 — Resource/asset audit & fixtures:** **HOÀN THÀNH**. `asset-resource-matrix.md` và fixtures kiểm thử (`fixtures/grade1-sample-exam.json`).
- **Gói 2.3A — Backend Foundation & CSDL:** **HOÀN THÀNH**. Schema 18 bảng mở rộng trong `apps/web/src/lib/schema.sql`, script seed idempotent `seed-phase2-content.mjs`, module `admin-auth.ts` và route `/api/admin/session`.
- **Gói 2.3B — Manual Bank, Catalog & Preview:** **HOÀN THÀNH**. Giao diện Admin Shell, Game Bank CRUD, Form Tạo Game Thủ Công (`/admin/games/new`), API `/api/learning/catalog`, Cây kỹ năng SGK (`/admin/curriculum`), và Review Canvas Sandbox Phaser 4.2.1 (`/admin/games/[id]/preview`).
- **Gói 2.3C — AI Ingestion Pipeline & Cloudflare R2 Purge:** **HOÀN THÀNH**. Trang Tải lên (`/admin/documents/upload`), Split-View Rà soát OCR (`/admin/documents/[jobId]/review`), Chốt duyệt & Xóa sạch vĩnh viễn tệp nguồn Cloudflare R2 (Screen 16D).
- **Gói 2.3D — Learners & Exam Admin:** **HOÀN THÀNH**. Trang Quản lý học viên Read-only (`/admin/users`), Soạn & Phát đề thi (`/admin/exams`, `/admin/exams/new`) với cơ chế Broadcast All & Targeted.
- **Gói 2.4 — Player inbox & Exam Path:** UI và owned inbox đã có; **chưa hoàn tất gameplay adapter đọc pinned payload và API ghi run/response**. Scene chưa opt-in `acceptsExamContext` bị chặn; completion thiếu proof trả 409, không cấp thưởng giả hoặc ghi tiến độ campaign.
- **Gói 2.5 — Verification & Production Readiness:** build/typecheck, Phase 1 regression và fixture security PASS; Founder manual QA/OAuth/cookie/OCR/R2 integration vẫn cần nghiệm thu. Các nhãn HOÀN THÀNH ở 2.1–2.3 mô tả source deliverables, không chứng minh E2E production.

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
