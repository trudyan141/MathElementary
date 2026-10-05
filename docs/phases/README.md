# Điều hướng phase/work package

Rules và owner tại [docs index](../README.md). Tìm tiến độ theo feature/ID bằng `pnpm docs:log`; không append task log vào README. Thứ tự phase/gate không thay luật mở đảo của từng bé.

| Phase | Owner | Phạm vi đọc |
|---|---|---|
| 0 — Foundation | [README](phase-00-foundation/README.md) | Setup/seed/skill baseline khi bị tác động |
| 1 — MVP Client | [README](phase-01-mvp-client/README.md) | Client accepted baseline và extension Rừng; 10 seed không giới hạn placement Admin |
| 2 — Admin | [README](phase-02-admin-platform/README.md) | Bank/blueprint/compiler/OCR/publish/exam/preview; đúng package task |
| 3 — Grade1 | [README](phase-03-grade1-expansion/README.md) | [Lộ trình hiện hành](phase-03-grade1-expansion/implementation-plan.md), plan đảo cụ thể |
| 4 — Grades2–5 | MASTER_PLAN future scope | Chưa có package triển khai; không tự tạo assets/code |

## Gates Client Phase1/3

Inventory/flow → mockup/style review → canonical asset gap → art review → code/run/Founder manual QA → sửa/accept → màn tiếp theo. Không generate toàn phase trước code. [Shared workflow](shared-asset-screen-workflow.md) là nguồn chi tiết; mockup không là runtime texture. Package design/art/code đúng phase README; MASTER/FLOW chỉ đọc heading/ID liên quan.

## Scope và trạng thái

Plan Sông chốt 15 trạm; Làng 15 là lần Founder xác nhận tại một thời điểm, không phải số cố định hiện hành. Số trạm Admin thay đổi khi thêm/xóa/ẩn/publish; cần số chính xác thì kiểm database hoặc Admin/API live theo [quy trình](../documentation-policy.md#dữ-liệu-admin-động-và-số-trạm). Rừng và đảo chưa làm có plan/placement riêng. Bảng phân bổ 64/110/111 hoặc snapshot Làng 12/19 là lịch sử, không tự suy catalog hiện hành từ chúng. Khi task tác động content, kiểm Admin/API theo ID/revision và source owner. Tiến độ/pause/QA và bước tiếp theo chỉ đọc log mới liên quan.
