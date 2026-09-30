# Phase 2 — Admin Platform and School Ingestion

**Goal:** build the Admin-only workflow for Grade 1 school documents, OCR extraction, one-game-per-question review/edit/delete, publishing/hidden states, and the Grade 1 game library. This phase is required for the current delivery target: complete Grade 1 play and Admin management. The parent/child client remains unable to create or edit content.

The Admin catalog contract must include Grade 1 region, SGK topic/skill, level/quest placement, mechanic template, learning objective, source provenance, difficulty/Mức 1/2/3, answer validation, version and publication state. This supports all six regions from the first CMS version so Phase 3 can populate the curriculum without a parallel content system.

## Screen delta found in current plan

The current Full Screen Flow defines these Phase 2 Admin pages/states: `13`, `14`, `15A`, `15B`, `15C`, `16A`, `16B`, `16C`, `16D`, `16E`, `17`, `17B`, and `20A`. These are new relative to the Phase 1 client and need an Admin mockup set. One document (`08_admin_cms_pipeline.jpg`) is referenced by the old flow but is not currently present in `docs/ui-mockups/`; verify the file before use and create a new Phase 2 mockup if missing.

The player-facing Exam Quest flow is described for Phase 2, but the current flow does not clearly decide whether it uses the existing gameplay/result screens or adds dedicated client screen IDs. Resolve and record that screen delta before generating mockups; do not invent IDs or silently omit it.

## Ordered work packages

1. [01 — Screen delta and Admin mockups](01-screen-mockups.md)
2. [02 — Asset/resource audit and generation](02-assets.md)
3. [03 — Admin CMS implementation](03-admin-cms.md)

The screen inventory/approved mockups gate assets; approved assets gate implementation. CMS is a web app. Use the game Chibi art style only where the product spec calls for it; do not force game sprites into ordinary admin data tables/forms.
