# Phase 1.1 — Screen Inventory and Mockups

## Read first

- `docs/MASTER_PLAN.md` — Phase 1 scope and decisions.
- `docs/FULL_SCREEN_FLOW.md` — authoritative screen IDs, states, and navigation.
- `docs/phases/phase-01-mvp-client/README.md`.
- Existing image references in `docs/ui-mockups/` and its README.

## Work

1. Build a screen inventory for all 23 client screen/state IDs. Record primary user, entry/exit transitions, viewport, data shown, interactive elements, and whether a separate mockup is required or an existing approved reference already covers it. For each screen, specify phone portrait, phone landscape, tablet, and desktop behavior; include safe areas, minimum readable type, scrolling policy, and touch target placement.
2. Compare every screen with the current reference images. Phase 1 has 23 screen IDs and 24 active screen reference files, including `20C_audio_or_asset_fallback.png`. Do not generate duplicate images just to fill a count. Specifically inspect `02_world_map.png`: it must be the `world-overview` mockup showing all six Grade 1 regions, with Rừng Số Học active and the other five gray/locked and unavailable. If it does not, generate a replacement at the canonical path. Screen 02 uses the canonical landscape path mockup `02_region_level_path.png` (bản portrait `02_region_level_path_portrait.png` đã bãi bỏ do game chuẩn hóa ép xoay ngang 100%). This is a representative scrollable path slice, not a complete map with exactly 10 nodes.
3. Generate/update a mockup only where the screen has no valid reference, the flow/spec changed, or the current reference cannot communicate the required state. Keep the 20C reference and all other approved sources intact.
4. For each generated mockup, create a screen-specific image in `docs/phases/phase-01-mvp-client/mockups/` with the canonical screen ID in its filename, plus a short prompt sidecar or mockup log. Where portrait and landscape require materially different composition, provide both variants and label them clearly.
5. Mockups communicate layout, Chibi style, palette, materials, and hierarchy. They are not runtime assets and must never be cropped, traced, sliced, background-removed, or otherwise repurposed into sprites/components. Runtime art is generated separately from the approved prompts and asset manifest.

## Required Phase 1 mockups for the two sequential map views

Screen ID `02` has one world overview and a separate region-level map view. These are **two separate compositions in sequence**, not one image with six regions and level nodes shown together. The child first enters an available region from the overview; only then does the selected region's path map appear. In Phase 3, entering any of the six regions opens its own path map using the same interaction template and that region's art/data.

Founder has supplied the revised overview, the landscape path composition and `00C_loading.png`. The obsolete eight-node overview and portrait path composition are no longer active files. The following descriptions/prompts remain the layout brief for revisions only when needed:

1. Review `docs/ui-mockups/02_world_map.png` with the **world overview**: exactly six distinct Grade 1 regions visible; Rừng Số Học is the only colored/open region in Phase 1; the other five are visibly desaturated/locked and inert. Do not show Forest level nodes or path fragments on this view. Other-grade islands may remain distant locked decoration only if they do not obscure or confuse the six Grade 1 regions.
2. Review `docs/ui-mockups/02_region_level_path.png` as the canonical composition of the **Forest region path view** (landscape), shown only after entering Rừng Số Học. It depicts only a representative scrollable section of the route. The route continues beyond the viewport, has no depicted final node or total count, and can extend based on any number of region level records. Use repeated node/path components; numbers, progress, and current state are runtime data. A boss appears as a small flag on the ordinary node whose data has `isBoss: true`; do not hard-code it to node 10 or use a giant boss-specific node. Do not show the other five Grade 1 region overview landmarks on this view. (Note: `02_region_level_path_portrait.png` has been retired due to whole-game landscape orientation enforcement).

### Copy-ready prompt — `02/world-overview`

> Create a fresh, polished 2D Chibi Storybook game mockup for the `02/world-overview` view of *Math for Kids*. Read `docs/art-bible.md` and use `docs/ui-mockups/00A_home_landing.png`, `docs/ui-mockups/01_character_select.png`, and `docs/ui-mockups/CS_character_reference_sheet.png` only for their stated style, palette, material, or character-identity roles. The current `docs/ui-mockups/02_world_map.png` is a six-region style/layout reference; preserve approved flow, not its exact pixels, English labels or sample character design. Draw a new world composition from scratch. Show exactly these six Grade 1 lands, with clear distinct silhouettes/landmarks and legible concise names: Rừng Số Học, Làng Phép Cộng, Dòng Sông Phép Trừ, Thành Phố Hình Khối, Đỉnh Núi Đo Lường, and Lâu Đài Thời Gian. Phase 1 state: Rừng Số Học is the only colored, open, enterable region; the other five Grade 1 regions are gray/desaturated, visibly locked and noninteractive. The selected child avatar and Nene may appear at the Forest entrance. This is the overview only: do not draw level nodes, level numbers, a level path, or a second map inside it. Leave a clear enter affordance on the open Forest landmark and room for family navigation controls. Keep the game composition diegetic, warm, readable on a phone, with no web dashboard, device frame, watermark, or baked interactive hover/animation effects. Output a clean original mockup image, not a runtime asset.

### Copy-ready prompt — `02/region-level-path?regionId=number_forest`

> Use the copy-ready prompt in `mockups/02_region_level_path.prompt.md` for the canonical landscape path composition. Do not fall back to a full-map, exact-10-node picture.

## Deliverables and gate

- `screen-inventory.md` mapping 23 IDs to mockup path/status and transitions.
- Any new/revised mockup with prompt, source/reference list, date, and review status.
- The `02/world-overview` mockup plus landscape `02/region-level-path` mockup, with prompt sidecars. Verify the overview has six Grade 1 lands and no nodes; verify the path image is a representative scrollable slice with no fixed total/end and a data-driven boss flag before Founder review.
- A concise delta report listing unchanged refs, revised refs, missing states, and screens intentionally using a shared mockup.
- Responsive screen matrix covering all 23 IDs and the four viewport classes above, including any mobile-specific mockup/asset requirements.
- **Continuation gate (30/09/2026):** Founder yêu cầu handoff để tiếp tục Phase 1 với inventory 23 IDs và reference baseline hiện có. Package 01 đủ để bắt đầu production; không giữ một gate “chờ duyệt lại toàn inventory”. Asset/code/runtime của từng màn vẫn cần review/QA thật. Repeat asset/review/code/Founder QA per screen using [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md); no whole-phase asset-first gate.
- Register canonical family consumers for the whole phase: avatar frame, controls, actors/actions, tokens/props and same-context backgrounds. Mockup discrepancies do not create duplicate asset obligations.
- `00C_loading.png` is initial-loading style/layout reference: bootstrap → `00C` → `00A`; loading background/track/fill/actors/FX generated separately, real progress and no hardcoded sample avatar. Cover all four viewport classes.

Do not generate runtime assets, implement UI, or modify unrelated code in this work package.
