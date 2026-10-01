# Phase 2 — Admin Platform, School Ingestion & Exam Inbox

## Handoff hiện tại — 01/10/2026

**Founder xác nhận Phase 1 DONE, map/kho đồ đã fix và không còn bug được báo.** Source baseline: `266df0a` (`update source phase 1 done`). Phase 2 kế thừa baseline này.

- **Gói 2.1 — Screen delta, contracts & mockups:** **HOÀN THÀNH**. Interactive Artifact Plan đã được Founder duyệt; Screen Inventory (`screen-inventory.md`) đã đồng bộ; Trọn bộ Mockup Briefs & Prompt Sidecars đã tạo trong `mockups/`.
- **Gói 2.2 — Resource/asset audit & fixtures:** **HOÀN THÀNH**. Đã chốt `asset-resource-matrix.md` và trọn bộ fixtures kiểm thử (`fixtures/README.md`, `fixtures/grade1-sample-exam.json`).
- **Gói 2.3A — Backend Foundation & CSDL:** **HOÀN THÀNH**. Schema mở rộng an toàn trong `apps/web/src/lib/schema.sql`, script seed idempotent `seed-phase2-content.mjs`, module `admin-auth.ts` và route `/api/admin/session` đạt 100% typecheck.
- **Next allowed work:** Bắt đầu **Gói 2.3B — Manual Bank, Catalog & Preview** ([03-admin-cms.md](03-admin-cms.md)). Xây dựng giao diện Admin Shell, Game Bank CRUD, Form Tạo Game Thủ Công (Manual Game Builder), API `/api/learning/catalog`, và khung Phaser Review Canvas Sandbox (`16B`).

## Scope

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

Tên schema/API và `ADM-18`/`ADM-19`/`05A`; worker Node + Postgres queue; broadcast snapshot, reward eligibility, no hard timer và abandoned-source TTL. Giữ SGK unverified tới khi đối chiếu. Credentials/worker host chỉ chặn integration cần chúng, không chặn design/fixtures. Artifact đã có: plan/inventory draft. Chưa có: mockups, resource matrix/approved gaps, routes/migrations/pages/worker/exam scenes, QA evidence.
