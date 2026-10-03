# Screen Contract 03S — Nối tổng bằng hình (MG-07)

**Status:** Implemented-awaiting-Founder-QA. This is a Phaser Canvas 2D gameplay screen contract; OCR and Admin forms must preserve human review for unclear quantities.

## Child interaction

- Show 2–4 equation rows. Each row presents two centered clusters of the same canonical fruit or simple shape, separated by a plus sign.
- The current question row is marked with a visible round joint. The child taps a result card once to connect and answer; tapping the row remains available.
- Result cards form a vertical shuffled column aligned with the equation rows. The curved, thick dark connector and round joints make the match visible.
- The row and card stay at a stable size between questions. Correct/wrong feedback uses the shared lesson flow; it must not scale the fruit tray or rebuild it after each answer.
- Retain the selected avatar, shared close/pause controls, spoken Vietnamese prompt, keyboard support, and reduced-motion behavior from `LessonScene`. Speak the updated active-row prompt each time the game advances to a new equation.

## Content contract

- Mechanic `match_picture_sum`, screen `03S`, runtime revision `phase2-pinned-v14-picture-sum-layout`.
- Each row has a stable `rowId`, addends `a`/`b` in 0–10, and one canonical `tokenAssetId`.
- Totals stay within the authored `sumRange` (0–10). The right side has exactly one result card per left-side equation row; every row is checked for a matching result before save/compile.
- `unique_slot` requires distinct result-card assignments; `reuse_value` permits reuse for equal totals. Client, compiler, attempt API, completion validation, and replay share the same rules.
- Practice uses the authored `practiceRange` and deterministic seed to make a fresh variant. Invalid/infeasible ranges safely keep the authored blueprint.

## Admin and OCR

- Tạo/Sửa forms expose rows, operands, canonical assets, duplicate-total policy, result range, and replay range. Saving rejects an out-of-range or otherwise unmatchable equation with a repair message.
- OCR may suggest this mechanic only where both addends, their represented token, and the operation are explicit and legible. Uncertain quantities or assets stay unmapped for human review.
- Canvas preview uses the same runtime/compiler as gameplay.

## Assets and verification

- Reuse registered fruit/shape sprites, `math_signs`, `number_tile`, `wooden_sign`, rope segment/joint, avatar, and shared effects. No mockup pixels or new assets are runtime content.
- Game/Web typechecks are required before Founder manual visual, touch, audio, responsive, authoring, OCR, and publish QA. Automated browser testing is prohibited by workspace rules.
