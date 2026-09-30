# Phase 1 — Mockup Log & Manifest

Source: [screen inventory](../screen-inventory.md), [mockup package](../01-screen-mockups.md), [shared workflow](../../shared-asset-screen-workflow.md). Phase 1 now has 23 client IDs, 25 screen refs and one character sheet. Mockups remain style/layout references only; inconsistent component/actor/background drawings do not create duplicate runtime assets.

## New/revised supplied references — 30/09/2026

| ID/view | File in `docs/ui-mockups/` | Actual dimensions | Brief/reference sidecar | Status |
|---|---|---|---|---|
| `00C/initial-loading` | `00C_loading.png` | 2834×1472 landscape | [00C_loading.prompt.md](00C_loading.prompt.md) | Supplied by Founder; scope/animation/loading/QA added to inventory; design/reference baseline cho continuation; production art/runtime QA chưa làm |
| `02/world-overview` | `02_world_map.png` | 2752×1536 landscape | [02_world_map.prompt.md](02_world_map.prompt.md) | Supplied revision; six regions, Forest active and five locked, no nodes; not the obsolete eight-node map |
| `02/region-level-path` | `02_region_level_path.png` | 2752×1536 landscape | [02_region_level_path.prompt.md](02_region_level_path.prompt.md) | Supplied path sample; canonical landscape composition |
| `02/region-level-path` | `02_region_level_path_portrait.png` | 1536×2752 portrait | [02_region_level_path_portrait.prompt.md](02_region_level_path_portrait.prompt.md) | *(Bãi bỏ / Obsolete)*: Không sử dụng do toàn game đã chuẩn hóa ép xoay ngang 100% |

Existing 21 other ID references (`00A`, `00B`, `01`, `03–03G`, `04`, `04B`, `05–08`, `18`, `20B–20D`) and `CS_character_reference_sheet.png` are retained. Sidecars contain the planned layout briefs, not verified original generator prompts for Founder-supplied images. Actual generator/tool/prompt is unrecorded; do not invent provenance.

## Review and runtime distinctions

- Both map views are sequential. Path images show representative scrollable sections, no total/end cap; runtime repeats trail/node components for ordered catalog records and places a small boss flag from `isBoss` metadata.
- English labels, sample child costume/face, avatar frame variations and decorative UI in supplied images do not override runtime Vietnamese/canonical identity/registry rules. No pixel extraction into assets.
- `00C` uses minimal boot assets → real progress → `00A`. Reuse shared Nene/background/wood/progress/FX families when context matches; optional child actor loads by `chosenAvatarId` only when ready.
- **Continuation 30/09/2026:** Founder yêu cầu chuẩn bị Antigravity tiếp tục Phase 1; dùng inventory 23 IDs và supplied references làm design/reference baseline, không chờ duyệt lại toàn inventory. Production art/màn runtime chưa được nghiệm thu. Missing mockup generation is no longer a blocker; historical tool 500/quota errors are not current capability evidence.
- Tiếp tục production: 00A landing trước, 00C loader sau để có scene đích thật (runtime vẫn 00C → 00A); lặp per-screen asset/review/code/Founder manual QA; no global asset pack gate before code and no autonomous browser testing.

## Approved data decision

Keep original `docs/seed-levels-phase1.json`. Runtime Data Adapter maps `nf_009` to `03E — Missing Number` (4 + 5 = 9), never `03A` or `03C`. This documentation update does not implement the adapter.
