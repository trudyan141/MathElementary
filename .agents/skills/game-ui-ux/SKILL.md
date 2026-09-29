---
name: game-ui-ux
description: Best practices for kid-friendly, diegetic, and non-dashboard game UI/UX design.
---

# Game UI/UX Design System for Math for Kids

## 1. Zero-Text UI Principle for Early Childhood (5-7 Years Old)

Children in Grade 1 are still learning to read. Any interface requiring reading text to understand what to do is an instant failure.

- **Primary affordance:** Visual cues (glowing objects, wobbling items, pointing arrows).
- **Secondary affordance:** Audio voiceovers in natural Vietnamese triggered on hover or after 3.0s idle.
- **Iconography over labels:** Use pictures of stars, coins, acorns, apples, and smiling mascots instead of text descriptions like "Score", "Inventory", "Points".

## 2. Diegetic UI vs Screen-Space Overlay

- **Diegetic UI:** Interface elements that exist naturally in the game world:
  - Level selection = stepping stones across a river or signposts on a forest trail.
  - Options/Settings = a wooden wind chime or birdhouse hanging from a tree branch.
  - Quest notifications / Remediation alerts = a message scroll delivered by a carrier pigeon or mascot Nene opening a magic hollow tree mailbox.
- **HUD (Heads-Up Display) minimalism:** Keep only vital tokens (Stars, Acorns) tucked discreetly into natural leafy corners.

## 3. Feedback States

Every interactive component MUST have distinct, unmistakable visual states:
- `DEFAULT`: Resting idle state with subtle breathing animation.
- `HOVER / FOCUS`: 10% scale up, soft golden outline glow.
- `PRESSED / DRAGGING`: Squash effect (scaleX 1.1, scaleY 0.9), drops a subtle shadow beneath.
- `SNAP SUCCESS`: Golden starburst particles, happy chiming sound.
- `MISMATCH`: Gentle wobble, friendly inquiry from mascot.
