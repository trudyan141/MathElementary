# Phase 1 — MVP Client

Đọc/tìm tiến độ mới nhất tại [Nhật ký dự án](../../CHANGELOG.md) trước khi bắt đầu task. File này chỉ định tuyến/đặc tả; không append log.
## Design gate, then screen-by-screen delivery

1. [01 — Whole-phase screen inventory and mockup references](01-screen-mockups.md): settle scope/flow/layout and the asset-to-screen/animation plan for all 23 IDs before generation.
2. For **each screen/view**, repeat [02 — Generate/review missing assets](02-asset-generation.md) → [03 — Implement that screen and run it for Founder QA](03-client-ui-animation.md) → feedback/fix/accept, then advance to the next dependency.
3. At phase completion, audit full asset/animation/12-selectable-avatar/responsive and end-to-end coverage. No whole-phase asset pack is required before the first screen's code.

Follow [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md). Plan canonical families across the whole phase; generate only what the first/current consumer needs. Founder manually tests game experience; no autonomous Chrome/browser testing without explicit permission (AGENTS Rule 8).

## Scope

- Client IDs: `00A`, `00B`, **`00C`**, `01`, `02`, `03`, `03A–03G`, `04`, `04B`, `05`, `06`, `07`, `08`, `18`, `20B`, `20C`, `20D`. `19` is shared feedback, not a separate screen.
- Initial entry: bootstrap pack → `00C/initial-loading` → `00A`; auth/profile routing remains at landing. Loading uses real progress, separate track/fill/actors, Nene-only until profile/selected avatar assets are ready, and safe error/retry. Phase 3 reuses the loader/components.
- `02/world-overview`: six Grade 1 regions, only Forest active; enter → separate scrollable `02/region-level-path`. Runtime uses ordered level data, repeatable trail/node components and explicit `isBoss` flag, without a fixed node-count/endpoint. Forest now has 18 placements; Phase 3 reuses the template for each region.
- Preserve child/parent read-only content, three reporting levels, Phase 2-only CMS/upload/OCR and existing API/auth architecture. Map all 10 seeds to the reusable mechanics.
- Landscape phone, tablet and desktop are acceptance targets; portrait shows the orientation guard per the newer Founder decision. No hover-only interaction. Generate variants only where existing family art cannot safely reframe.
- Mockups, including the character sheet, communicate style/layout; canonical identity specs and approved models/families govern runtime. Reuse avatar frames, controls, actors/actions, rewards/tokens/props and same-context backgrounds by shared IDs/files across Phase 1/3. Backgrounds may be generated anew for actual composition/animation needs.


<a id="current-delivery-and-final-review--01102026"></a>

Tham chiếu lịch sử: tìm đúng feature/ID bằng `pnpm docs:log -- --history`; owner hiện hành ở [docs index](../../README.md).

<a id="gameplay-refactor-status-03102026"></a>

Tham chiếu lịch sử: tìm đúng feature/ID bằng `pnpm docs:log -- --history`; owner hiện hành ở [docs index](../../README.md).

- [Bàn giao easter egg Nene Newton ở 00A](../../CHANGELOG.md#log-nene-newton-2026-10-05).

## Family nhân vật mở rộng

Model và action của catalog 12 bạn theo [character-asset-family.md](character-asset-family.md); dùng canonical shared IDs, PNG/WebP Alpha và prompt sidecars. Catalog12bạn chọn được theo Founder12/10; continuity dùng shared IDs. Fit phụ kiện9bạn mới và Founder Canvas QA theo gate riêng; không coi file art là nghiệm thu Canvas.
