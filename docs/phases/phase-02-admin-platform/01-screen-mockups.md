# Phase 2.1 — Screen delta, contracts & mockups

## Read first

[README](README.md), [plan](implementation-plan.md), [inventory](screen-inventory.md); Master §§5–9/12/O/R.2B; Full Screen Flow Phase 2; Phase 1 Founder fixes §12 và source paths trong plan §2. Phase 1 DONE theo Founder 01/10/2026, không phải prerequisite còn chờ sửa bug.

## Work

1. Inspect source/diff mới nhất, giữ baseline `266df0a` và approved artwork. Tạo native Interactive Artifact Plan (`RequestFeedback: true`, `UserFacing: true`); Markdown flags không thay thẻ UI. Record comments/status, chưa tự coi draft approved.
2. Review roles/MFA/bootstrap, template registry/schema/capabilities, bank versus placement, immutable versions/runs/offline/legacy, exam scoring/first-retry-practice/reward/recipients, whole-document finalization và purge. Ghi rõ đề xuất mới và quyết định đã duyệt.
3. Giữ Admin 13/14/15A–C/16A–E/17/17B/20A; đề xuất ADM-18 learners, ADM-19 exams tránh trùng client 18/19. Client 05/exam-inbox thay đổi mailbox; 05A là dedicated Exam Path. Gameplay reuse 03–03G; 04/04B là kết quả.
4. Admin mockups/prompt sidecars trong `mockups/`: login MFA/denied/expiry; empty/loading/error; async progress/retry/cancel; source quality/unsupported; draft conflict; preview; finalize remaining questions và cleanup pending/failed/purged; learners và compose/dispatch/results. Synthetic data only.
5. Client mockups inbox/path/result/retry/offline/resume/withdrawn giữ chosenAvatarId, preferences, Vietnamese captions, safe close/feedback; áp game-ui-ux/chibi-art-director/phaser-game-juice. Tủ đồ không cần redesign; dùng snapshot item IDs/rig hiện tại cho Admin thumbnails nếu cần.
6. Đồng bộ IDs/route/transition/capability/mockup coverage vào inventory và FULL_SCREEN_FLOW; Founder review, ghi gate trong README.

## Gate

Review plan/contracts/inventory/mockups trước resources/UI implementation. Source edition thiếu chỉ chặn textbook claims/publish chưa verified. Không code migrations/OCR/API/CMS ở gói này; không mở Phase 3. Không tự mở browser.

## Deliverables & Status (Hoàn thành Gói 2.1 — 01/10/2026)

- [x] **Interactive Artifact Plan đã được Founder duyệt:** Kế hoạch Phase 2 toàn diện, bao gồm cả Admin CMS và Game Client Exam Path.
- [x] **Screen Inventory hoàn chỉnh:** Thống nhất danh mục 15 Admin screens (`13` đến `20A`, `ADM-18`, `ADM-19`) và 2 Client updates (`05/exam-inbox`, `05A/exam-level-path`).
- [x] **Trọn bộ Design Manifest & Prompt Sidecars:** Tạo đầy đủ trong `docs/phases/phase-02-admin-platform/mockups/`:
  + [mockups/README.md](mockups/README.md): Log tổng hợp và quy tắc phân định Web vs Canvas.
  + [mockups/admin_auth_and_dashboard.prompt.md](mockups/admin_auth_and_dashboard.prompt.md): Screen 13 & 14.
  + [mockups/admin_document_pipeline.prompt.md](mockups/admin_document_pipeline.prompt.md): Screen 15A–C, 16A, 16D, 20A.
  + [mockups/admin_game_builder_and_bank.prompt.md](mockups/admin_game_builder_and_bank.prompt.md): Screen 16B, 16C, 16E, 17, 17B.
  + [mockups/admin_learners_and_exams.prompt.md](mockups/admin_learners_and_exams.prompt.md): Screen ADM-18, ADM-19.
  + [mockups/client_exam_quest_experience.prompt.md](mockups/client_exam_quest_experience.prompt.md): Screen 05/exam và 05A Exam Level Path.
- [x] **Sẵn sàng chuyển sang Gói 2.2:** Chuẩn hóa Asset & Resource Matrix.

