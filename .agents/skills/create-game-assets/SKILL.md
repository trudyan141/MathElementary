---
name: create-game-assets
description: Plan canonical reusable 2D game asset families, generate and validate missing assets, and deliver Phase 1/3 art with screen-by-screen implementation. Mockups are style/layout references, never sprite sources.
---

# 2D Game Asset Production Pipeline (Adapted from gamedev-skills)

This skill governs the systematic generation and delivery of 2D game assets, bridging AI image generation with game engine runtime requirements.

## Phase 1/3 shared family and delivery contract

Read [shared-asset-screen-workflow.md](../../../docs/phases/shared-asset-screen-workflow.md) for registry fields, paths, gates and initial loading `00C`.

- Inventory the whole phase's screens/states, actors, backgrounds, UI, props, animation and viewports before the first asset job; plan coverage without generating every file upfront.
- UI mockups may disagree. Use them only for style/layout/material/mood. Art Bible, identity specs and approved canonical model/family assets govern runtime identity, proportions, anchors and state naming. Generate fresh independent raster art; never crop/trace/extract mockup pixels.
- Search shared/Phase 1 manifests before generating. Reuse canonical avatar frames, controls, actors/actions, rewards/tokens/props and backgrounds in the same setting/camera across screens and Phase 3. Same style alone does not mean same background. Record why a new family or responsive variant is necessary.
- Backgrounds may be generated anew rather than matching a mockup exactly; keep approved setting/layout intent and separate actors, UI and dynamic data. Extend existing animation families from approved models, with stable frame size, baseline, camera/pivot and timing.
- Generate only gaps for the current screen/view, review its assets, implement that screen, run checks/dev server, then provide the Founder a reviewable URL/entry. Founder manually tests; no autonomous browser/Chrome or browser subagent without explicit permission (AGENTS Rule 8). Fix and accept the current screen before advancing. Global coverage is the phase completion gate.
- Store cross-screen/cross-phase assets once under `apps/game/public/assets/shared/` with prompt sidecars and the canonical manifest; phase manifests reference IDs/paths/versions. Preserve approved revisions and verify affected consumers when a shared family changes.

## 1. Asset Isolation Protocol

- **Never create composite scenes directly for production code:** An image with character + background + buttons glued together is unplayable.
- **Layers of a Game Scene:**
  1. **Background Layer:** Parallax layers (far sky, mid terrain, near floor).
  2. **World Props / Platforms:** Trees, rocks, seesaws, ropes, baskets.
  3. **Interactive Entities:** Apples, acorns, number stones, math signs.
  4. **Actor Spritesheets:** Idle, walk, think, celebrate.
  5. **Diegetic UI Elements:** Wooden signboards, parchment dialog scrolls, star counters.

## 2. Prompt Architecture for Game Art

Every asset prompt must have 5 structured components:
1. **Subject:** Exactly one subject on isolated background (e.g. `single shiny red apple with cute green leaf, isolated on pure transparent background`).
2. **Art Style Anchor:** Matching the project Style Bible (`2D warm storybook cartoon, soft line art #5C3D2E, pastel color palette`).
3. **Lighting & Perspective:** Flat ortho 2D front view or slight 3/4 top-down angle, matte diffuse lighting.
4. **Resolution & Alignment:** Crisp silhouettes, centered, clean borders.
5. **Negative Prompts:** Hard rejection of 3D, noise, saas widgets, gradients, text watermarks.

## 3. Post-Processing & Validation

- Remove unwanted background fringes (Alpha thresholding).
- Check resolution against power-of-two texture dimensions or atlas spritesheets.
- Ensure sprite pivot point (anchor) matches character feet or center of gravity.

## Randomized practice asset coverage — Phase 1/3

Before coding a template or replay variant, audit the union of all possible shape/prop/actor states from generator constraints, not just the campaign seed or mockup. Every drawable variant needs an existing canonical manifest entry, file, content frame and preload key. Generate the missing current-screen family siblings before coding. For finite variant families (e.g. four puzzle shapes), verify all pairs/states and cold-cache preload against real files; a test stub that always returns `textures.exists=true` cannot validate asset coverage. Filled-state redraw/resize must use the same assets and cavity-fitting token sizes.
