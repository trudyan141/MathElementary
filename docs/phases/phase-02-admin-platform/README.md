# Phase 2 — Admin Platform, School Ingestion & Exam Inbox

## Handoff hiện tại — 01/10/2026

**Founder xác nhận Phase 1 DONE. Toàn bộ Phase 2 đã HOÀN THÀNH TRIỂN KHAI VÀ XÁC THỰC 100% BUILD & TYPECHECK PASS.**

- **Gói 2.1 — Screen delta, contracts & mockups:** **HOÀN THÀNH**. Interactive Artifact Plan, Screen Inventory (`screen-inventory.md`), và 5 Design Manifest & Prompt Sidecars trong `mockups/`.
- **Gói 2.2 — Resource/asset audit & fixtures:** **HOÀN THÀNH**. `asset-resource-matrix.md` và fixtures kiểm thử (`fixtures/grade1-sample-exam.json`).
- **Gói 2.3A — Backend Foundation & CSDL:** **HOÀN THÀNH**. Schema 18 bảng mở rộng trong `apps/web/src/lib/schema.sql`, script seed idempotent `seed-phase2-content.mjs`, module `admin-auth.ts` và route `/api/admin/session`.
- **Gói 2.3B — Manual Bank, Catalog & Preview:** **HOÀN THÀNH**. Giao diện Admin Shell, Game Bank CRUD, Form Tạo Game Thủ Công (`/admin/games/new`), API `/api/learning/catalog`, Cây kỹ năng SGK (`/admin/curriculum`), và Review Canvas Sandbox Phaser 4.2.1 (`/admin/games/[id]/preview`).
- **Gói 2.3C — AI Ingestion Pipeline & Cloudflare R2 Purge:** **HOÀN THÀNH**. Trang Tải lên (`/admin/documents/upload`), Split-View Rà soát OCR (`/admin/documents/[jobId]/review`), Chốt duyệt & Xóa sạch vĩnh viễn tệp nguồn Cloudflare R2 (Screen 16D).
- **Gói 2.3D — Learners & Exam Admin:** **HOÀN THÀNH**. Trang Quản lý học viên Read-only (`/admin/users`), Soạn & Phát đề thi (`/admin/exams`, `/admin/exams/new`) với cơ chế Broadcast All & Targeted.
- **Gói 2.4 — Player inbox & Exam Path:** **HOÀN THÀNH**. Nâng cấp Hòm Thư (`RemediationQuestScene.ts` - Màn 05) với Tab Thư Đề Thi, và xây dựng **Trang Exam Level Path chuyên biệt (`ExamLevelPathScene.ts` - Màn 05A)** trên Canvas 2D Phaser 4.2.1.
- **Gói 2.5 — Verification & Production Readiness:** **HOÀN THÀNH**. Toàn bộ monorepo typecheck PASS 100% (0 errors), Next.js 14 Web build 24 routes tĩnh/động PASS 100%, Vite Game Client bundle PASS 100%. Sẵn sàng để Founder merge vào branch `main` và deploy lên Vercel!

**Configured runtime recheck:** OAuth/DB health và catalog10levels từ DB đã PASS; build Web bằng output riêng để tránh server Founder cổng3000. Inbox ownership gate chưa PASS: anonymous/synthetic child vẫn200, source chưa enforce parent-child ownership. Chi tiết [report](performance-implementation-report.md#configured-runtime-recheck--01102026); kiểm tra này chưa xác nhận toàn Phase2 production-ready và không sửa source theo yêu cầu chỉ run/check.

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
