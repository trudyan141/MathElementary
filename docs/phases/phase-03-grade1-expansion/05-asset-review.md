# Phase 3.5 — Asset Review, Manifest, and Coverage Gate

## Read first

- Phase 3.1 approved `curriculum-level-map.md` and `screen-inventory.md`; Phase 3.2 approved animation contract; Phase 3.3 approved mockups.
- Phase 1 approved asset manifest/catalog, especially Nene/12-avatar identities, map assets, mechanics, results, and responsive guidance.
- `docs/art-bible.md`, `docs/ui-mockups/README.md`, `.agents/skills/chibi-art-director/SKILL.md`, `.agents/skills/create-game-assets/SKILL.md`, and relevant Phaser sprite/animation/loader skills.
- Approved [`03-mockup-generation-prompts.md`](03-mockup-generation-prompts.md) outputs/manifest, [`02-client-ui-animation.md`](02-client-ui-animation.md), and [`04-asset-generation-prompts.md`](04-asset-generation-prompts.md); the latter is the canonical source for actual generation prompts.

## Asset review rules

1. Create an asset-to-region/screen/animation matrix before generation. Every new screen, state, region landmark, boss action, or mechanic motion must map to an asset, existing approved asset, or explicit Phaser component animation.
2. Phase 1 must already contain individual landmarks for all six regions. Phase 1 forest is colored/active; the five future regions are gray/locked through a runtime grayscale/tint/lock treatment. In Phase 3, reuse these identities and replace/overlay the locked treatment with reviewed active palettes/props. Never crop landmarks from a full map mockup.
3. Confirm five distinct regional environment packs exist for Village, River, Shape City, Measurement Mountain, and Time Castle. Each must have layered, reusable backgrounds (far scenery, midground, foreground frame/foliage) so actors, paths, UI, and particles remain separate. Forest assets are reused unless a documented defect/change is approved.
4. Generate region props as independent assets: addition village props; subtraction river/bridges; plane/solid shape families and sockets; comparison/measurement objects and non-standard handspan units; analog clock hands/faces and weekday/calendar props. Generate only props justified by the 64-row blueprint/mocks.
5. Reuse existing actor models and animation identities. Generate region-specific boss models/poses if the boss character changes; generate asset poses for all 12 selectable avatars only for new animation states that are actually needed. Keep actor appearance consistent.
6. Each of six boss reviews needs a unique regional context and obstacle-cleared/reward asset states. Reuse the `03G` boss scene if screen inventory approves, but do not reuse one flattened generic boss image for every region.
7. For proposed mechanics `03H–03L` (place value, measurement, clock, calendar, solids/spatial), generate assets only after Phase 3.1 maps each mechanic to the adopted edition and approves its layout. Tens bundles, unit counters, number-grid markers, clock hands, calendar cells, ruler/units, solids and target areas remain separately rendered and data-driven; do not bake live question/answer values into images.
8. Use a region asset only where it materially helps its visual identity or mechanic. Share common UI, reward and actor assets. Never create 64 copies of the same prop/background; represent differences with level data unless the approved matrix requires new art.
9. For every asset, save original generation prompt, actual reference image paths and their roles, tool/model, output dimensions, alpha status, palette/identity notes, anchors/pivots, responsive consumers, animation keys/frames, screen and level consumers, revision and approval state in a prompt sidecar/manifest. Preserve prior approved asset versions.
10. For mobile, generate a separate asset variant only when the approved portrait/landscape layout requires materially different composition or safe framing. Keep same identity/anchor/palette and record why one shared asset cannot serve both orientations.

## Deliverables and gate

- Phase 3 `asset-manifest.json` mapping every screen/region/level mechanic and animation to new or reused assets.
- Five region art packs plus all confirmed mechanic/boss/feedback additions, with individual prompts and provenance.
- Active and locked map variants/states for all six regions; demonstrated reuse of Phase 1 landmark identity.
- Preview sheets/atlases and alpha/anchor/frame review for every generated animated asset.
- Coverage report: all 64 level rows refer to reviewed asset IDs or declared shared assets; every storyboard motion has valid art or an explicit component animation plan.
- Founder review of the complete asset set before Phase 3.6 implementation.

Do not start implementation or substitute mockup crops/placeholders while required assets are missing. If an asset is absent, revise its prompt in `04-asset-generation-prompts.md` and its animation mapping in `02-client-ui-animation.md`, generate it, and repeat this review gate.
