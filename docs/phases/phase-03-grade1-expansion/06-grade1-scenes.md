# Phase 3.6 — Grade 1 Content, Scenes, and Animation

## Read first

- Approved Phase 3.1 `curriculum-level-map.md`, `screen-inventory.md`, Phase 3.2 animation contract, Phase 3.3 mockups, and updated `docs/FULL_SCREEN_FLOW.md`.
- Approved Phase 3.4 asset manifest/packs and Phase 1 shared asset manifest.
- `docs/MASTER_PLAN.md` Grade 1 region scope, Phase 2 Admin contract, and Phase 1 scene/component/responsive requirements.
- Relevant skills: `game-ui-ux`, `chibi-art-director`, `create-game-assets`, Phaser `scenes`, `sprites-and-images`, `loading-assets`, `animations`, `input-keyboard-mouse-touch`, `tweens`, `particles`, and `scale-and-responsive`.

## Implementation order

1. **Extend map `02`:** support `world-overview` and `region-level-path` states. Render all six region landmarks from data. Phase 1's locked state uses five visibly gray, noninteractive regions; Phase 3 activates them without replacing the shared map scene. Region state, active/completed/locked styling, panning/scrolling, and return-to-map transitions work on touch and mouse.
2. **Build reusable level progression:** load 10/12/12/10/10/10 level nodes from region data; show locked/current/available/completed/boss state and progress. Unlock levels sequentially inside each region and apply only the approved inter-region prerequisite rule. Persist attempts/progress through existing APIs/offline queue. Do not hardcode 64 separate scenes.
3. **Implement curriculum data:** create/validate all 64 reviewed blueprints from the approved matrix. Map each of the existing 10 Phase 1 seeds to the first ten forest levels. Keep prompt values/answers, hints, Mức 1/2/3, objective, progression and locale data separate from layout/assets.
4. **Reuse and extend mechanics:** first route each level through `03`, `03A–03G`. Treat `03H` place value/number grid, `03I` length measurement, `03J` clock, `03K` calendar, and `03L` solids/spatial relations as candidates only. Add/change/reuse each only after Phase 3.1 maps actual adopted lessons and proves the interaction need. Each approved mechanic accepts data/configuration, validates answers deterministically, exposes correctness/retry events, supports pause/resize/touch, and can be previewed in Admin.
5. **Implement region bosses:** last level in each region's existing count uses the boss flow. Configure region-specific boss/obstacle/art/questions/reward while reusing common boss logic where appropriate. On success, grant the badge/reward once, unlock the next approved progression state, and show the region-completion animation; prevent duplicated rewards on retry/offline sync.
6. **Update shared results/history:** `04` displays actual level reward and region badge; `04B` summarizes correct/incorrect skills with Mức 1/2/3 and retries only wrong questions; `05` builds remediation from the selected errors; `07` reports progress across all six regions and preserves attempt history. Keep copy age-appropriate and player editing forbidden.
7. **Connect Admin publication:** Grade 1 games created/imported by Admin carry region/topic/learning outcome/mechanic/level source/version/status. Only published items are available to new play; hidden/deleted items disappear from new selection while attempts, stars, and rewards remain historically visible. Edits create an appropriate version and must not mutate completed attempt snapshots.
8. **Implement motion/audio:** every new region screen, level node, mechanic, boss, completion and error/success response follows its screen storyboard and consumes reviewed assets. Use concise, non-punitive correct/try-again feedback; reduced-motion and mute/audio-fallback states remain functional.
9. **Responsive pass:** implement and review phone portrait/landscape, tablet portrait/landscape and desktop for each changed/new state. Keep touch targets large and visible, preserve safe areas, avoid clipped text, and never require hover. Background/foreground composition and map navigation adapt deliberately; don't only scale the desktop canvas.

## Grade 1 progression/data invariants

- Exactly 64 core level entries per approved scope: 10 forest, 12 addition village, 12 subtraction river, 10 shape city, 10 measurement mountain, 10 time castle. Six boss levels are the final level in each region and are included in these counts.
- Region completion and level unlocks are idempotent across refresh/offline retry. Never award the same level/boss reward twice for duplicate `attemptId` sync.
- The child can play and retry; parent/child can inspect reports; only Admin creates/edits/deletes/hides/publishes content.
- The same `chosenAvatarId`, Nene identity, reward style and UI components persist across all six regions.
- Admin preview runs the same blueprint/mechanic renderer as child play, while preview actions never write a real child's progress/rewards.

## Deliverables and acceptance gate

- Fully playable six-region map and approved progression flow with all 64 levels present and traceable to `curriculum-level-map.md`.
- Complete Grade 1 play loop across all approved mechanics, boss reviews, results, wrong-answer remediation, persistence/offline sync and Admin preview/publication.
- No missing/placeholder assets; manifest resolves every required asset and animation key.
- Responsive review evidence for every changed/new screen across required viewports and touch/mouse interaction.
- Curriculum mapping/answer validation review, Admin role/access review, historical data/reward preservation review, and full-flow review from new account through completion of each region.
- Update Master Plan, Full Screen Flow, screen inventory, content/asset manifests, and README links when approved screens, data fields, or decisions change.

Do not expand Grades 2–5 in this package or declare Grade 1 complete while any required region, Admin workflow, content row, boss, result, responsive viewport, or flow is incomplete.
