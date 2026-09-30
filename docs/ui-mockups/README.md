# Mockup references — Math for Kids

All images in this folder are **style/layout references**: color, Chibi Storybook rendering, material, hierarchy and mood. Independently generated pictures may disagree on avatar frames, buttons, actors, tokens or backgrounds. They do not define separate runtime asset designs. Do not crop, trace, slice, remove backgrounds or extract their pixels into production sprites/backgrounds.

Runtime authority is Art Bible + Master Plan identity specs + approved canonical models/families. Reuse one approved asset ID/file for the same avatar frame, controls, actor/action, rewards/tokens/props or same-context background across screens and Phase 1/3. Generate new independent layers/assets for missing needs; backgrounds may be recomposed without matching mockup details. Animation uses approved model references, consistent anchors/frame size/baselines and shared actions. Follow [shared asset/screen workflow](../phases/shared-asset-screen-workflow.md).

There are **23 client screen/state IDs**, now including `00C`, represented by **25 screen reference files** (`02` has an overview plus two additional path compositions), and `CS_character_reference_sheet.png`. The character sheet is a design/style reference, not a production sheet or authority over approved models; Appendix K/Nene specs and approved identities govern animation. `19` is a shared feedback system. `summary_board.png` is unnecessary because `04B`/`07` cover it.

## References supplied by Founder — 30/09/2026

| File | Actual dimensions / orientation | Role |
|---|---|---|
| `00C_loading.png` | 2834×1472, landscape | Initial loading style/layout; generate independent background, shared track/fill/actors/FX; real runtime progress |
| `02_world_map.png` | 2752×1536, landscape | Six-region overview: Forest active, five gray/locked, no level nodes |
| `02_region_level_path.png` | 2752×1536, landscape | Separate Forest path viewport sample after entering region (Canonical layout) |
| `02_region_level_path_portrait.png` | 1536×2752, portrait | *(Bãi bỏ / Obsolete)*: Đã bỏ do toàn bộ game chuẩn hóa ép xoay ngang 100% |

Names/layouts/percentages and sample child characters embedded in references are illustrative. Runtime follows Vietnamese UI, `chosenAvatarId`, data-driven node counts/states and explicit `isBoss` flags. Do not regenerate an entire mockup solely to unify component art; use canonical production families instead. File presence records a supplied reference, not runtime acceptance or proof of the generation tool/prompt.

Use [Phase 1 screen inventory](../phases/phase-01-mvp-client/screen-inventory.md), [animation brief](../phases/phase-01-mvp-client/03-client-ui-animation.md) and [asset prompt catalog](../phases/phase-01-mvp-client/02-asset-generation.md). [Phase 3](../phases/phase-03-grade1-expansion/README.md) reuses these canonical assets and `00C`. Read only the current family's relevant mockups after planning whole-phase consumers. Deliver missing assets → review → code → run for Founder manual QA → fix/accept per screen; global coverage is checked at phase completion.
