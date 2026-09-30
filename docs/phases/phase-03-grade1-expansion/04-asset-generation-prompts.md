# Phase 3.4 — Production Asset Prompt Book (Mockup-Driven)

This file is the canonical prompt source for Phase 3 art. Use it only after Phase 3.1 screens/flow, Phase 3.2 animation contract, and Phase 3.3 mockups are approved. If a mockup, screen ID, animation or consumer changes, update the animation contract, prompt, and manifest before generating replacement art.

## Required project context and reference map

Before every generation batch, read:

1. `docs/art-bible.md` for canonical palette, material, silhouette, outline, texture and style constraints.
2. `docs/ui-mockups/CS_character_reference_sheet.png` for Nene and the 12 child-avatar identities.
3. Approved Phase 1 identity and shared assets from `apps/game/public/assets/` and their prompt sidecars/manifests. Reuse by ID; do not regenerate the same identity because it appears in a new region.
4. Approved Phase 3 mockups and sidecars under `docs/phases/phase-03-grade1-expansion/mockups/`. The exact mockup path and UI role must be written into every new asset sidecar.
5. `docs/FULL_SCREEN_FLOW.md`, Phase 3 `screen-inventory.md`, `curriculum-level-map.md`, and `mockup-manifest.md` for consumers, states, responsive crop/safe areas and level rules.

### What each reference is allowed to do

| Reference | Use it for | Never use it for |
|---|---|---|
| Art Bible | Style, palette, outline, texture, shape language | Inventing characters or screen layout |
| Character sheet | Exact identities, species, face/body proportions, outfit motifs | Cropping a character sprite from the sheet |
| Approved UI mockup | Position, visual scale, negative space, interaction context, color/material fit | Runtime background; extracting/cropping buttons, characters, props, effects, text or panels |
| Phase 1 approved asset | Reuse continuity, proportions, existing animation identity | Unreviewed recolor/remix that changes identity |
| SGK/curriculum matrix | Learning object, geometry and age-appropriate learning context | Decorative text baked into an image; unsupported claims |

**Production rule:** every animated or interactive visual must be its own reusable image/sprite/atlas frame or explicit code-rendered component. Never fake Nene movement by translating a flattened UI mockup, and never use a full-screen mockup as the scene background. Background art may be layered parallax planes, but the mockup remains only a guide.

## Universal prompt prefix — append to every asset job

> Generate a production-ready, original 2D game asset for *Math for Kids*, strictly following `docs/art-bible.md`. Preserve the exact identity/style of Nene and the 12 child avatars by referencing `docs/ui-mockups/CS_character_reference_sheet.png` and approved shared asset IDs. Use the approved mockup `[EXACT MOCKUP PATH]` only to understand scale, palette and screen placement; do not copy, crop, trace, collage, or reproduce its pixels or any embedded text. This is an independent runtime asset, not a screenshot. Separate the requested subject cleanly from every other object. No text, watermark, UI, border, shadow cut-off, extra limb, extra character, invented costume, or scene elements unless the asset brief explicitly requests them. Match the asset's declared canvas size, transparent/opaque requirement, anchor/pivot, safe padding and view direction. Output a clean alpha PNG when requested and preserve crisp readable silhouettes at the intended mobile display size.

Replace the placeholders with the asset row's details. Generate only 1–3 related assets per batch; inspect consistency and revise before continuing.

## Asset groups and copy-ready prompt blocks

Generate only entries marked required in the approved `asset-manifest.json`. Do not generate speculative art for unapproved `03H–03L` candidates.

### Minimum known Phase 3 asset inventory

These are asset families already implied by the six-region map/flow. In Phase 3.1/3.3, expand each required family into exact file IDs and mark it `reuse`, `generate`, or `not-needed` with evidence. The five rows marked as new-region art are required unless the approved mockup/art review explicitly proves that a layer is unnecessary. The exact mechanic props/actor frames depend on the approved 64-row matrix and Phase 3.2 animation contract; they cannot be guessed from region names.

| Region | Landmark asset ID | Far layer ID | Midground IDs | Foreground IDs | Boss context / reward IDs |
|---|---|---|---|---|---|
| Rừng Số Học | `region_forest_landmark` — reuse approved Phase 1 identity | `region_forest_bg_far` — reuse unless approved defect | `region_forest_bg_mid` — reuse/extend only as needed | `region_forest_fg_*` — reuse/extend only as needed | `boss_forest_*`, `badge_forest_earned` — reuse approved asset or generate only missing states |
| Làng Phép Cộng | `region_addition_village_landmark` | `region_addition_village_bg_far` | `region_addition_village_bg_mid`, `region_addition_village_landmark_props_*` | `region_addition_village_fg_*` | `boss_addition_village_*`, `badge_addition_village_earned` |
| Dòng Sông Phép Trừ | `region_subtraction_river_landmark` | `region_subtraction_river_bg_far` | `region_subtraction_river_bg_mid`, `region_subtraction_river_landmark_props_*` | `region_subtraction_river_fg_*` | `boss_subtraction_river_*`, `badge_subtraction_river_earned` |
| Thành Phố Hình Khối | `region_shape_city_landmark` | `region_shape_city_bg_far` | `region_shape_city_bg_mid`, `region_shape_city_landmark_props_*` | `region_shape_city_fg_*` | `boss_shape_city_*`, `badge_shape_city_earned` |
| Đỉnh Núi Đo Lường | `region_measurement_mountain_landmark` | `region_measurement_mountain_bg_far` | `region_measurement_mountain_bg_mid`, `region_measurement_mountain_landmark_props_*` | `region_measurement_mountain_fg_*` | `boss_measurement_mountain_*`, `badge_measurement_mountain_earned` |
| Lâu Đài Thời Gian | `region_time_castle_landmark` | `region_time_castle_bg_far` | `region_time_castle_bg_mid`, `region_time_castle_landmark_props_*` | `region_time_castle_fg_*` | `boss_time_castle_*`, `badge_time_castle_earned` |

Apply prompt blocks A1/A2/A3/B/E/F to these IDs, filling each prompt with the exact approved mockup path and sidecar details. Keep each landmark separately rendered so map active/locked state remains a runtime state. Boss context IDs can map to shared `03G` data if approved; do not create extra boss UI layouts solely for unique region art. Each `*_props_*` suffix is named from an actual approved screen/level consumer, not invented decor.

Also create manifest rows (reuse or generate, never leave implicit) for: shared Nene animation states used in Phase 3 storyboards; each of the 12 avatar identities for every missing shared player animation state that must be shown in Phase 3; shared progress/node states; each distinct prop/interaction/effect confirmed by the mechanic matrix; region completion/reward art; and any approved phone-specific background composition. Existing approved assets count as coverage only when their identity, resolution, alpha and animation state pass review for the new consumer.

### A. Five regional environment packs

Forest is existing accepted art unless the 03.1/03.3 review records a defect. Generate distinct packs for the other five regions. For each pack, take the corresponding approved region-level path mockup as layout reference, then run separate prompts for its layers:

**A1 — Far background layer**

> Asset ID `[region]_bg_far`. Paint only the distant environment for `[REGION + VISUAL IDENTITY FROM APPROVED MOCKUP]`: sky, distant silhouettes, far hills/buildings/water as needed. Wide landscape scene plate `[WIDTH×HEIGHT]`, no characters, path nodes, foreground plants, UI, labels, signs or focal props. Leave the central play area low contrast and readable for runtime overlays. Create matching phone-safe composition only if the asset matrix says a shared landscape plate cannot be reframed safely. Opaque background.

**A2 — Midground/environment landmarks**

> Asset ID `[region]_bg_mid` plus separately listed landmarks `[LANDMARK IDS]`. Create the middle-depth environment and landmark identity for `[REGION]`. Keep landmarks separate from background plate when they need independent active/locked state, parallax, unlock reveal or animation. Do not include level nodes, signs with words, character, UI, questions, answers or reward. State target is `[world-map/region-path]`; match the approved mockup `[PATH]` in approximate placement and scale. Deliver each independently reusable landmark with transparent background and consistent anchor/pivot.

**A3 — Foreground frame/foliage**

> Asset IDs `[region]_fg_*`. Create only the named foreground props/foliage (for example bridge rail, river reeds, village fence, mountain flowers, castle vines) as individually separable transparent assets. Preserve open space around touch controls and text slots shown in `[APPROVED MOCKUP PATH]`. Make optional wind-sway parts separable at their natural hinge/pivot; never bake characters, screen controls or particles into this layer.

Region visual briefs from approved identities (do not exceed the curriculum/art bible):

- Addition Village: welcoming village wood/stone, grouping/joining motifs, distinct from subtraction river.
- Subtraction River: flowing water, stepping stones/bridge and safe “taking away” visual cues.
- Shape City: playful geometric architecture with accurate plane-shape/solid silhouettes.
- Measurement Mountain: trail, height/length references and measurement props only where approved curriculum requires them.
- Time Castle: storybook clock tower and weekday/calendar motifs; no incorrect clock faces or baked time labels.

### B. Region landmarks and unlock/complete states

> Asset ID `[region]_landmark`. Create one standalone transparent landmark matching `[APPROVED WORLD OVERVIEW MOCKUP PATH]`, with a clear silhouette at map-thumbnail scale, no text and no embedded lock. Runtime owns availability tint/overlay. If approval calls for a separate unlock animation, create named states `locked-neutral`, `unlock-reveal`, and `active`; keep art identical in geometry/anchor and document whether state is a sprite frame or a Phaser tint/tween. Do not create hover-glow borders unless the mockup and interaction spec explicitly approve them.

Generate landmark identities once and reuse across map and level path; do not create one duplicate per screen.

### C. Region-specific props and mechanic objects

For each prop ID confirmed by `asset-manifest.json`, use this format:

> Asset ID `[PROP ID]`; mechanic/screen `[SCREEN ID]`; consumer levels `[LEVEL IDS OR DATA FAMILY]`. Draw one independent, cleanly silhouetted `[OBJECT]` in the approved Chibi Storybook style, at `[SOURCE PIXEL SIZE]`, transparent background, centered on anchor `[ANCHOR]`, with padding `[PADDING]`. Its gameplay role is `[ROLE]`; state variants needed are `[idle/selected/dragged/correct/incorrect/disabled etc.]`. Every state must preserve identical scale, viewpoint, outline weight and pivot so Phaser can swap frames without jumping. The object must communicate `[LEARNING CONCEPT]` accurately, remain legible at `[MOBILE DISPLAY SIZE]`, and contain no baked number, answer, word, equation or decorative extra. Create only states named in the screen storyboard.

Family coverage to check against the 64-row matrix: addition group/join pieces; subtraction removable counters/containers; compare weights/scale pieces; sorting eggs/nests; missing-number stones; place-value tens bundles, unit counters and number-grid markers (`03H`); shape/solid silhouettes and sockets (`03L`); measurement objects/accurate ruler or taught units (`03I`); analog clock face and independent hand(s) (`03J`); weekday/calendar tiles/grid (`03K`). Do not duplicate apples/acorns/shapes that are already approved and reusable. Every family remains conditional on the adopted-textbook lesson matrix and final screen inventory.

### D. Nene and child-avatar animation assets

Check current approved actor assets first. Generate additional poses only if an approved storyboard has no available frame/rig/component state for it.

**D1 — Nene state/pose**

> Asset ID `nene_[STATE]`; use the canonical Nene design from the character sheet. Create Nene in `[POSE / EXPRESSION]` for `[SCREEN + ANIMATION KEY]`: `[breathing/blink/wave/curious look/encouragement/celebration/sad-but-kind retry/etc.]`. Keep body proportions, face markings, outfit and silhouette identical to approved base. Full body visible, paws/tail not cropped; neutral camera and same scale/lighting as existing poses. Transparent background. If frames are needed, output a consistent sprite sheet with `[FRAME COUNT]` ordered frames, identical cell size and fixed foot/center anchors; no motion blur between frames. The pose should read clearly at mobile game size and must not alter the character identity.

**D2 — 12 selected child avatars**

> Generate the approved animation state `[STATE]` for each of the 12 individually named child avatar identities in `CS_character_reference_sheet.png`, as 12 separate transparent files with the same frame size, baseline, pivot, camera, light, pose timing and animation key. Do not make one combined sheet or near-duplicate generic children. Preserve each avatar's distinct face, hair/ears, skin/fur, clothing and palette exactly; the selected player identity persists through every region. Only generate this state if the storyboard/asset matrix shows no reusable approved equivalent.

Keep a per-avatar identity checklist in the output sidecar. If a new pose is impossible to keep consistent via image generation, propose a cutout rig/bone animation plan and mark it for manual review; never silently substitute another avatar.

### E. Boss and obstacle assets

> Asset ID `[region]_boss_[character-or-obstacle]_[state]`. Create the approved friendly non-threatening region boss or obstacle state `[idle / asks / encourages / obstacle-cleared / celebrates]` for `[REGION]`. Follow the approved region mockup `[PATH]` and matching identity sheet if present. The boss collaborates with the child; no attack, weapon, fear, angry teeth, danger pose or failure punishment. Keep boss character, obstacle and reward badge as separate transparent assets with fixed anchors. Create one pose/state per requested file or a stable-cell sprite sheet; do not flatten boss + background + question + controls.

### F. Region badges and rewards

> Asset ID `[region]_badge_[state]`. Create a small collectible badge for `[REGION ACHIEVEMENT]`, matching the shared reward family and the approved region-complete mockup `[PATH]`. Transparent background, centered, readable at `[DISPLAY SIZE]`, no words or baked quantity. State variants only `[locked/earned]` if the matrix needs separate art; otherwise supply earned art and let runtime render lock/alpha state. Keep star/acorn reward amounts dynamic and separate.

### G. Feedback, particles and environmental animation

Generate distinct particles or frame assets only where code-rendered Phaser effects cannot meet the storyboard's art direction. Do not bake screen-sized glitter/glows into a component.

> Asset ID `[effect ID]` for `[correct/incorrect/region-unlock/star-reveal/leaf-fall/wind-sway/etc.]`. Create a small, tile/particle-friendly transparent element or ordered animation frames, following the Art Bible. Specify frame count, duration target, origin/pivot, intended scale range and whether it loops. The effect must be brief, low-flash, non-blocking, and have a reduced-motion alternative. For leaf fall, create separate leaf silhouettes/variants, not a full-screen falling-leaf image. For wind, create separable foliage parts or document that Phaser tween is preferred. Avoid bright outline glows, constant pulsing and visual noise.

### H. UI components that changed in Phase 3

> Asset ID `[component ID]` for screen `[ID/state]`, approved mockup `[PATH]`. Create only the named diegetic game component (for example a region-node frame, progress marker, region badge holder, journal divider) on transparent background. No text, icon set, complete button stack, or screenshot. Provide default/selected/completed/disabled states only as listed in the manifest; all states share exact dimensions and anchors. Keep component bounds and safe area aligned with the mockup annotation.

### I. Responsive-only variants

> Asset ID `[base ID]_portrait` or `[base ID]_landscape`. This is a responsive composition of the same approved source asset, not a new identity. Preserve characters, outline, palette, scale hierarchy and anchor; reposition/recompose only the background or nonessential decor to respect the phone viewport `[SIZE/SAFE AREA]`. Keep the play area and all approved controls unobstructed. Explain why the shared source asset cannot be safely reframed. Do not output a screenshot/UI mockup as the asset.

## Mandatory prompt sidecar for every generated output

Save a `.prompt.md` beside each image (or a row in the canonical prompt catalog pointing to the same per-asset record) with:

```yaml
asset_id: ""
file: ""
asset_group: ""
phase: "phase-03"
screen_ids: []
region_ids: []
level_consumers: []
animation_keys: []
mockup_reference_paths: []
reference_roles: {}
source_prompt: ""
generator_tool_model: ""
source_dimensions: ""
runtime_dimensions: ""
alpha: true
anchor_pivot: ""
frames_and_timing: ""
responsive_variants: []
identity_palette_notes: ""
review_status: "draft"
revision: 1
```

## Output location, naming and generation order

- Generated client files: `apps/game/public/assets/phase-03/<group>/<asset-id>.<ext>`.
- Prompts/sidecars: canonical source in `docs/phases/phase-03-grade1-expansion/asset-prompts/`; mirror source prompt beside output or link it by stable asset ID.
- Manifest: `docs/phases/phase-03-grade1-expansion/asset-manifest.json`.
- Review sheets: `docs/phases/phase-03-grade1-expansion/asset-review/`.
- Generate in dependency order: (1) shared character/region identity gaps, (2) five region backgrounds/landmarks, (3) gameplay props, (4) boss/badge/result poses, (5) particles/variants. Generate only after mockup acceptance.
- For each batch of 1–3 assets, compare against the character sheet, Art Bible and approved mockup, then record approval/revision before starting next batch.
- Keep 64 content rows data-driven; never produce 64 copies of a prop, answer card or scene where one reusable asset and blueprint data suffice.

## Asset coverage gate

Before coding, generate a report proving: every changed/new screen state in `screen-inventory.md` has an asset or explicit code animation; every animation in every approved storyboard has sprite/pose/frame or Phaser component mapping; all 64 curriculum rows reference approved shared/new asset IDs; each of six regions has the required landmarks/environment; all mobile-specific compositions are justified; no mockup screenshots are used as runtime assets; all generated items have prompts/sidecars and review status `approved`.
