# Phase 1 — MVP Client

**Goal:** deliver the complete 22-screen/state child-and-family client using 10 prebuilt curated Grade 1 game content entries, reviewed art assets, and the animation/interaction behavior in the build brief. Every screen must work smoothly on phones as well as larger displays.

## Ordered work packages

1. [01 — Screen inventory and mockups](01-screen-mockups.md)
2. [02 — Asset generation and review](02-asset-generation.md)
3. [03 — Client pages, scenes, components, and animation](03-client-ui-animation.md)

Each package has its own input, output, exclusions, and approval gate. Finish and review one before beginning the next. The 22 IDs are screen/state entries, not a claim of 22 separate Phaser scenes.

## Scope

- Client screens: `00A`, `00B`, `01`, `02`, `03`, `03A–03G`, `04`, `04B`, `05`, `06`, `07`, `08`, `18`, `20B`, `20C`, `20D`.
- World Map screen `02` must show all six Grade 1 regions from Phase 1. Rừng Số Học is active and opens the ten seeded levels; the other five are visible as gray/locked, unavailable regions and cannot launch gameplay. Phase 3 activates those same map nodes without replacing the map architecture.
- Preserve the already approved Phase 1 boundaries: child/parent cannot edit game content; the 3 reporting levels remain in MVP; admin document ingestion/CMS is Phase 2; API/auth decisions remain unchanged.
- Map all 10 prebuilt game entries to the gameplay templates in Full Screen Flow before implementation; preserve the distinction between content entries and screen/mechanic templates.
- Mobile is a first-class target, not a desktop layout shrunk to fit: design, generate any needed screen-specific assets, and implement/test all 22 IDs in portrait and landscape phone layouts, plus tablet/desktop. Keep gameplay controls reachable and readable, prevent clipping/overlap, and support touch without hover-only behavior.

The mockup references under `docs/ui-mockups/` are references only. Generated assets and prompts belong to the asset package. Runtime implementation belongs to the third package and must consume approved assets.
