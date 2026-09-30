# Phase 2.3 — Admin CMS Pages and Workflow

## Read first

- Approved Phase 2 screen inventory, mockups, and asset/resource manifest.
- `docs/MASTER_PLAN.md` Phase 2; `docs/FULL_SCREEN_FLOW.md`; current API/auth decisions and schemas.
- Relevant security, privacy, upload-validation, OCR, and game-review requirements.

## Work

1. Implement Admin-only web routes/pages in `apps/web` for the reviewed screen inventory; preserve the Phase 1 game client and API/auth behavior.
2. Implement the workflow in order: admin sign-in/authorization → document upload/validation → job status → OCR review → one editable/reviewable game per extracted question → playtest → edit/delete → publish/hidden → game library.
3. Keep extracted content deterministic/reviewable. Admin owns game creation and editing. Parent/child client never receives CMS edit controls.
4. Integrate Phaser review only as specified; keep CMS web controls distinct from in-game UI.
5. Implement retention/deletion, audit, permissions, error handling, and source-document cleanup per the approved Master Plan. Do not infer that an OCR job or game instance requires a new page if the approved screen delta says it is a state within an existing page.

## Completion gate

Review every Phase 2 screen/state and full upload-to-publish/hidden flow. Report actual routes, persistence behavior, security checks, screen IDs, and outstanding constraints. Do not change Phase 1 UI or add unapproved product scope.
