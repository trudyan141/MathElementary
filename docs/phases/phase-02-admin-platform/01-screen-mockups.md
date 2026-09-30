# Phase 2.1 — Screen Delta and Admin Mockups

## Read first

- `docs/MASTER_PLAN.md` Phase 2 row, §§5–7, Phase 2 security/privacy requirements.
- `docs/FULL_SCREEN_FLOW.md` Admin table and Admin CMS flow.
- This phase README and the Phase Delivery Map.

## Work

1. Confirm the current Admin IDs `13`, `14`, `15A–15C`, `16A–16E`, `17`, `17B`, `20A` against requirements. Split a table page into subviews only when the spec requires a distinct user task/state; record IDs and route/state relationships.
2. Decide whether the Phase 2 player Exam Quest reuses the Phase 1 game/results screens or adds explicit client screen/state IDs. Update `FULL_SCREEN_FLOW.md` and the screen delta before drawing.
3. Create screen-specific Admin mockups under `docs/phases/phase-02-admin-platform/mockups/`. Include document upload, asynchronous processing/progress, OCR review, one review per extracted game, edit/delete, playtest, publish/hide, and library management states. Show Grade 1 region/topic/level/mechanic/source fields and filters required for all six regions, so Phase 3 fits the existing CMS.
4. Mark `apps/web` Admin pages separately from embedded Phaser review. Design upload/OCR/error/privacy states from the Admin workflow; do not reuse child-facing page assumptions.

## Deliverables and gate

- Reviewed `screen-inventory.md` with every Phase 2 page/state and transitions.
- Screen mockups and prompt/reference records for all newly identified page states.
- Updated Full Screen Flow IDs/links and a delta against Phase 1.
- Founder review before Phase 2.2 asset work.

No OCR/backend/CMS code in this work package.
