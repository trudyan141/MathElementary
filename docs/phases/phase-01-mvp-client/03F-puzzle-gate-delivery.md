# 03F — Puzzle Gate delivery

> **Latest acceptance 01/10/2026:** Founder xác nhận Phase1 DONE, map/closet fixed, baseline 266df0a. Implementation/QA pending trong nhật ký cũ ở file này đã được xác nhận đó thay thế; contracts/provenance vẫn có hiệu lực. Source/provider test evidence giữ riêng, không claim agent đã chạy cloud/browser. Next work [Phase2](../phase-02-admin-platform/README.md).

## Approved content and asset audit — 01/10/2026

Founder passed 03/04 review and authorized continuing Phase 1. Next seeded dependency is nf_003. Original seed stays unchanged: circle/square required; triangle/rectangle distractors. Mockup four sockets do not override seed. Read inventory 03F, animation contract 03F, generation §8A/8B, Full Screen Flow 03F and Master Plan §4.3.

Reuse same interior forest camera `loading_forest_clearing`, actual chosen Bo/Miu/Dino, Nene, close button, UI plates, stars and sparse sparkles. Generate missing `puzzle_gate_leaf` (mirrored for right door), four independent flat-shape tokens and two socket overlays, register before scene code. No copied mockup pixels. All new props are shared Phase 1/3; no new background family needed.

## Interaction contract

- Pointer-owned single drag, large logical hit targets, bounded token travel. Drop only near a target (less than 50 logical pixels from fit); correct geometry comes from deterministic slot mapping. Filled targets reject duplicates. Wrong/no-target drops return token to tray; only a wrong drop on a real target records a wrong answer. Wrong feedback is a gentle wobble/soft sound and Vietnamese cue, never red X/buzzer.
- Keyboard/tap alternative: select a token then tap a slot. Same validation as drag. If dragging, pointer-up must not also activate tap placement.
- Three-second hint points to next unfilled shape/slot without changing answer. Reduced-motion keeps explicit static state.
- Resize/back/shutdown cancels active drag and owned timers/listeners; model retains filled targets during resize. Async completion settles once, no reward on early exit.
- All first-try target answers correct → doors open → actual 04 result, first-completion reward only. Any target first answered incorrectly → 04B summary with only those slot question IDs. Retry pre-fills previously correct slots; completing retry questions awards 5 acorns to encourage diligence (no duplicate stars/unlock).
- Track per-slot attempts, actual selected hero, active duration and hints. No seed mutation, no timer penalties added. Client completion guard remains local; production persistence is separate outstanding work.

## Verification and gate

Implemented 03F and dependent 04B puzzle summary/retry. Typecheck and headless puzzle/counting regression PASS; Founder visual/touch/audio QA pending. Review entry will be `http://localhost:5174/?scene=03F&level=nf_003`; this respects existing progress locks. Enter from unlocked third node after both counting levels, or use existing family Fast Track setting. Do not auto-unlock via preview URL.

Nene think/encourage pose was generated from its canonical idle reference before scene code. Target scope is the current seed circle/square pair; extra target socket types require their own registered assets before a future consumer. Original PNGs remain untouched; alpha content frames only normalize padding. Generated gate exterior has transparent alpha despite invisible RGB; visible contour inspected.

## Saved production originals and exact prompts

All jobs used built-in `image_gen`; originals copied unchanged and named frames exclude alpha padding.

| Asset ID | Saved PNG | Exact prompt sidecar |
|---|---|---|
| `puzzle_gate_leaf` | `apps/game/public/assets/shared/props/puzzle/puzzle-gate-leaf-v1.png` | `apps/game/public/assets/shared/props/puzzle/puzzle-gate-leaf-v1.prompt.md` |
| `shape_circle` | `apps/game/public/assets/shared/props/puzzle/shape-circle-v1.png` | `apps/game/public/assets/shared/props/puzzle/shape-circle-v1.prompt.md` |
| `shape_square` | `apps/game/public/assets/shared/props/puzzle/shape-square-v1.png` | `apps/game/public/assets/shared/props/puzzle/shape-square-v1.prompt.md` |
| `shape_triangle` | `apps/game/public/assets/shared/props/puzzle/shape-triangle-v1.png` | `apps/game/public/assets/shared/props/puzzle/shape-triangle-v1.prompt.md` |
| `shape_rectangle` | `apps/game/public/assets/shared/props/puzzle/shape-rectangle-v1.png` | `apps/game/public/assets/shared/props/puzzle/shape-rectangle-v1.prompt.md` |
| `socket_circle` | `apps/game/public/assets/shared/props/puzzle/socket-circle-v1.png` | `apps/game/public/assets/shared/props/puzzle/socket-circle-v1.prompt.md` |
| `socket_square` | `apps/game/public/assets/shared/props/puzzle/socket-square-v1.png` | `apps/game/public/assets/shared/props/puzzle/socket-square-v1.prompt.md` |
| `nene_think` | `apps/game/public/assets/shared/characters/nene/nene-think-v1.png` | `apps/game/public/assets/shared/characters/nene/nene-think-v1.prompt.md` |
| `cognitive_branch` | `apps/game/public/assets/shared/props/ui/cognitive-branch-v1.png` | `apps/game/public/assets/shared/props/ui/cognitive-branch-v1.prompt.md` |

Production build PASS (25 modules), TypeScript PASS, puzzle/counting and Region Path headless regression PASS. Strict snap boundary, select-then-tap and shutdown listener/hint cleanup checked. HTTP preview 200. Phaser bundle size warning remains; not a build error. No browser/manual visual QA performed by agent.
