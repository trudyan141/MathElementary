---
name: create-game-assets
description: Production pipeline for planning, prompting, slicing, and validating 2D game art assets for AI game development agents.
---

# 2D Game Asset Production Pipeline (Adapted from gamedev-skills)

This skill governs the systematic generation and delivery of 2D game assets, bridging AI image generation with game engine runtime requirements.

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
