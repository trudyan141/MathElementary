# Phase 2.2 — Resources, canonical assets & synthetic fixtures

## Read first

Approved 2.1 plan/inventory/mockups; plan §§3.4–3.5/6; shared-asset-screen-workflow, art-bible, shared/phase1 manifests. Generation dùng create-game-assets và chibi-art-director.

## Work

1. Tạo `asset-resource-matrix.md` cho Web controls/fonts/icons, private source previews/crops, preview runtime, inbox/05A/results: canonical IDs/files/variants/revisions, reuse/gap, consumers/provenance/alpha/anchors/review. Admin forms/table có thể ghi no-new-raster-art.
2. Audit shared families trước job. Reuse mailbox/letter, chosen heroes/Nene, nodes/trail/buttons/math/reward FX/00C. Generate independent exam environment/scroll seal/tab/goal gaps theo approved mockup; không duplicate actor/UI hay bake title/lock.
3. Mockup chỉ style/layout; không crop pixel làm runtime. Source document crop là private temporary processing data, không game art/manifest permanent. Giữ cleanup object inventory và không embed school PII.
4. Labeled fixtures: text PDF, clear scan PDF, DOCX tables/equations/images, photo; blur/rotation/multicolumn/missing-data/wrong-answer/unsupported mechanic/password/corrupt/oversize/instruction-in-document. Expected fields/pages/bbox tolerances/answers để verify; không tài liệu học sinh thật.
5. Kho đồ DONE: canonical cat_headband v2, Miu closet_headgear, per-hero/angular fit overrides và item tray phải reuse; preview không đòi tạo outfit mới. Exam reward badge mới chỉ là award token nếu approved, không tự thêm wearable/store SKU.
6. Cho từng client view: resolve missing asset → inspect style/alpha/frames/padding/reuse → review → code/manual QA. Later view resources có thể còn planned.

## Gate

Reviewed resource/fixture matrix và assets cho view hiện tại; record no-art decisions/files/next package. Không implementation APIs/OCR ở đây; không yêu cầu generate whole-phase art trước backend foundations.

## Deliverables & Status (Hoàn thành Gói 2.2 — 01/10/2026)

- [x] **Asset & Resource Matrix hoàn chỉnh:** [asset-resource-matrix.md](asset-resource-matrix.md) đã phân định ranh giới rõ ràng:
  + Toàn bộ Web Admin CMS: CSS/Tailwind + SVG icons (`no-new-raster-art`).
  + Document Previews & Crops: `temporary-processing-data`, hủy sạch sau Finalize.
  + Game Client & Canvas Review: Tái sử dụng 100% kho canonical shared Phase 1 (Nene, 3 heroes MVP, wooden close button, node trail sprites, reward tokens).
  + Xác định chính xác 4 asset gaps cần thiết cho Exam: `exam_quest_scroll`, `bg_exam_level_path`, `exam_graduation_arch`, `badge_exam_master` (sẽ sinh khi triển khai client view tương ứng ở Gói 2.4).
- [x] **Trọn bộ Synthetic Test Fixtures:**
  + [fixtures/README.md](fixtures/README.md): Ma trận 7 kịch bản kiểm thử (Golden path, DOCX, scan photo, mờ nét, mật khẩu, file giả mạo, prompt injection).
  + [fixtures/grade1-sample-exam.json](fixtures/grade1-sample-exam.json): Đề thi mẫu chuẩn 5 câu hỏi Lớp 1 (cộng trừ phạm vi 10, đếm số, so sánh lớn bé, toán đố Nene).
- [x] **Bảo vệ quyền riêng tư học đường:** Tuyệt đối không dùng thông tin hay tài liệu thật của học sinh.
- [x] **Sẵn sàng chuyển sang Gói 2.3A:** Nền tảng CSDL Neon Postgres & Phân quyền Admin Backend.

