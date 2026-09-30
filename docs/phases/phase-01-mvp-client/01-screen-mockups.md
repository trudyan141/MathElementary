# Phase 1.1 — Screen Inventory and Mockups

## Read first

- `docs/MASTER_PLAN.md` — Phase 1 scope and decisions.
- `docs/FULL_SCREEN_FLOW.md` — authoritative screen IDs, states, and navigation.
- `docs/phases/phase-01-mvp-client/README.md`.
- Existing image references in `docs/ui-mockups/` and its README.

## Work

1. Build a screen inventory for all 22 client screen/state IDs. Record primary user, entry/exit transitions, viewport, data shown, interactive elements, and whether a separate mockup is required or an existing approved reference already covers it. For each screen, specify phone portrait, phone landscape, tablet, and desktop behavior; include safe areas, minimum readable type, scrolling policy, and touch target placement.
2. Compare every screen with the current reference images. Phase 1 currently has 22 screen references, including `20C_audio_or_asset_fallback.png`. Do not generate duplicate images just to fill a count. Specifically inspect `02_world_map.png`: if it does not visibly show all six Grade 1 regions, revise/create a Phase 1 map mockup showing Rừng Số Học active and the other five gray/locked and unavailable.
3. Generate/update a mockup only where the screen has no valid reference, the flow/spec changed, or the current reference cannot communicate the required state. Keep the 20C reference and all other approved sources intact.
4. For each generated mockup, create a screen-specific image in `docs/phases/phase-01-mvp-client/mockups/` with the canonical screen ID in its filename, plus a short prompt sidecar or mockup log. Where portrait and landscape require materially different composition, provide both variants and label them clearly.
5. Mockups communicate layout, Chibi style, palette, materials, and hierarchy. They are not runtime assets and must never be cropped/traced into sprites.

## Deliverables and gate

- `screen-inventory.md` mapping 22 IDs to mockup path/status and transitions.
- Any new/revised mockup with prompt, source/reference list, date, and review status.
- A concise delta report listing unchanged refs, revised refs, missing states, and screens intentionally using a shared mockup.
- Responsive screen matrix covering all 22 IDs and the four viewport classes above, including any mobile-specific mockup/asset requirements.
- Founder review of screen scope/layout before Phase 1.2 begins.

Do not generate runtime assets, implement UI, or modify unrelated code in this work package.
