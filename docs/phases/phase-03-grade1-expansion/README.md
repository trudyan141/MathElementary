# Phase 3 — Complete and Admin-Manageable Grade 1

> **Baseline update 01/10/2026:** Founder xác nhận Phase1 DONE, map/closet fixed, baseline 266df0a. Phase2 [source-grounded plan](../phase-02-admin-platform/implementation-plan.md) có versioned bank/core placement/exam assignment, giữ three profiles/heroes/practice và closet rigs/wallet. Phase3 vẫn chờ riêng curriculum 64-row/edition và Phase2 integration; không mở năm vùng trong Phase2.
## Founder review contract — 01/10/2026 (Phase 1/3)

Áp dụng [plan implementation](../phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026): tối đa 3 slot tiến trình độc lập theo childId; 3 model MVP không đổi; guest localStorage/Google owned DB roster. Hints hand/flash/idle voice mặc định OFF, requirements mặc định ON và hai toggle độc lập. Chạm node → hop → vào gameplay trực tiếp; khung yêu cầu nằm trong gameplay, không nút Chơi/Chơi mới trên path. Chơi lại chỉ xuất hiện sau hoàn thành, tạo biến thể client deterministic theo template constraints, descriptor version/seed lưu theo slot, retry tái dựng cùng đề. Practice không cấp currency/star/unlock/quest, history riêng. Các template Phase 3 phải có generator/validator phiên bản rõ và kiểm chứng range/solvable/answer/prompt/prop trước khi mở Chơi mới; không dùng LLM runtime. Reuse canonical `math_kingdom`, `wardrobe_navigation`, `pause_gear`, `level_requirements_frame` nếu cùng context. Từng screen gap → generate/review → code/run → Founder QA. Build/headless không thay visual/Neon integration.


**Current target:** after Phase 1 delivers the core client/map and Phase 2 delivers the Admin CMS, complete all 64 core Grade 1 play levels across six regions and make all six regions playable and manageable through Admin. Grades 2–5 remain deferred to Phase 4.

**Current handoff:** Phase 3 architecture, player/Admin flow, screen-state register, client animation contract, mockup prompt book, and mockup-driven asset prompt book are now documented. Phase 3.1 is **not complete**: create the 64-row curriculum map and final `screen-inventory.md` from the exact adopted 2026–2027 KNTT edition, verify topic count/topic IDs, and approve the `03H–03L` mechanic reuse/change/new decisions before animation-contract approval or mockup generation. Do not skip to asset generation or implementation.

Phase 3 is a substantial curriculum, world-map, art, gameplay, data, and Admin integration phase. It is not a request to create 64 unique UI pages. The Master Plan's counts are **64 playable level/content instances**: 10 + 12 + 12 + 10 + 10 + 10. The final level in each region's count is its boss review; bosses are included in 64, not extra levels. Each level is a dynamic blueprint using a reviewed mechanic template. Phase 3 must still inventory every new screen/state and cannot be implemented by copying Phase 1 without analysis.

## Regions and level counts

| Order | Region | Core learning scope | Grade 1 textbook themes | Levels | Phase 1/3 treatment |
|---:|---|---|---|---:|---|
| 1 | Rừng Số Học | Count, recognize numbers, compare quantities | Verify in adopted edition | 10 | Phase 1 playable; refine in Phase 3 only if curriculum/mapping requires it |
| 2 | Làng Phép Cộng | Addition within the range taught by the adopted edition | Verify in adopted edition | 12 | Locked in Phase 1; activate and add 12 mapped levels in Phase 3 |
| 3 | Dòng Sông Phép Trừ | Subtraction within the range taught by the adopted edition | Verify in adopted edition | 12 | Locked in Phase 1; activate and add 12 mapped levels in Phase 3 |
| 4 | Thành Phố Hình Khối | Recognize plane shapes, simple solids and spatial relations | Verify in adopted edition | 10 | Locked in Phase 1; activate and add 10 mapped levels in Phase 3 |
| 5 | Đỉnh Núi Đo Lường | Compare/estimate/measure using units taught in adopted edition | Verify in adopted edition | 10 | Locked in Phase 1; activate and add 10 mapped levels in Phase 3 |
| 6 | Lâu Đài Thời Gian | Read exact-hour times; weekdays/calendar only as taught | Verify in adopted edition | 10 | Locked in Phase 1; activate and add 10 mapped levels in Phase 3 |
| **Total** | **Grade 1** | Full planned curriculum | Topics listed above | **64 levels** | **10 Phase 1 levels + 54 Phase 3 levels** |

The curriculum source remains the Grade 1 *Kết nối tri thức với cuộc sống* textbooks and the learning-outcome decisions already recorded in the Master Plan. Do not invent lesson/page alignment from the short region summary; record textbook volume, lesson/topic, page or source reference for every level in the 64-row curriculum matrix.

**Adopted-edition gate for Phase 3.1:** Master Plan §1.3 retains old semester/topic tables for traceability only; they are explicitly marked unverified, including the former “13 topics” and Topic 9/12 assignments. Publicly indexed older Kết nối tri thức books show a different structure and are not a safe substitute for the adopted edition. Record edition/volume and verify each region/outcome/level from the actual 2026–2027 source before approving the 64-row matrix. Do not invent page references, carry forward old topic numbers, or claim full Grade 1 coverage while this remains unresolved.

## Screen and system scope

- **World Map `02` has two separate sequential views:** `world-overview` shows six Grade 1 region landmarks but no level nodes. The player enters an available region, then sees a distinct `region-level-path?regionId=...` map for that region, with a clear return-to-overview action. Phase 1 currently has 10 Forest level records; the other five landmarks remain gray/locked/inert. Phase 3 repeats the same enter-region → region-path flow for each region opened by approved progression.
- **Reusable, extendable path map; region-specific art/data:** Phase 3 reuses one path interaction/layout template, with region-specific environment art. Runtime generates one node per level record and extends the scrollable route with reusable path segments; the viewport/mockup never fixes the total count or endpoint. Existing Grade 1 allocation remains 10/12/12/10/10/10 content records, not UI caps. Boss status comes from explicit `isBoss` metadata and appears as a small flag on a normal node; existing curricula can keep boss as the final record without making the renderer infer it from order. Overview and path are separate views; never show level nodes over the six-region overview or create 64 unique pages.
- **Six region environments:** every region needs a distinct, art-directed environment/landmark and map assets. The five locked map landmarks are generated as individual reusable assets in Phase 1, then activated/recolored and expanded with region backgrounds/props in Phase 3. No region is a crop from a flattened map screenshot.
- **Gameplay:** map every level to Phase 1 templates `03`, `03A–03G` and test for missing interaction. Proposed new mechanics are `03H` place value/number grid, `03I` length measurement, `03J` clock, `03K` calendar, and `03L` solids/spatial relations. They are layout candidates until each adopted SGK lesson and current template have been compared in Phase 3.1; update Full Screen Flow and prompts before mockups/assets.
- **Boss reviews:** one last level per region, counted inside that region's level total. Reuse the `03G` boss-review flow/components when suitable but create region-specific boss identity, props, question sequence, and cleared-path animation. A shared template does not imply a shared flattened scene.
- **Result and learning history:** update existing `04`, `04B`, `05`, and `07` to show region/level identity, region completion/badge, correct skill remediation, and six-region progress. Preserve the three reporting levels and the rule that a child/parent cannot edit game content.
- **Admin CMS:** Phase 2 Admin workflows must represent Grade 1 region, topic/skill, mechanic, level sequence, difficulty, publication status, source provenance, and version. Phase 3 adds the complete curated curriculum to that workflow; do not build a player-side content editor.
- **Responsive and input:** all changed/new player screens work on phones (portrait and landscape), tablets, and desktop, with touch equivalents and no hover-only actions. Admin pages remain responsive for the actual Admin workflow and embedded playtest.

## Design gates, then repeat asset/review/implementation per screen

Read [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md). Complete the whole-phase design gates 03.1–03.3 first. Then repeat 03.4 → 03.5 → 03.6 for each screen/view or region variation in dependency order: generate only its missing assets, review, code the screen, run checks/dev server for Founder manual QA, fix/accept before the next screen. Package numbers are responsibilities, not a whole-phase asset-first waterfall. Preserve the adopted-edition/curriculum blocker; this workflow change does not approve Phase 3.1.

1. **03.1 — Curriculum, screen inventory, flow, and IDs:** [01-screen-delta-mockups.md](01-screen-delta-mockups.md). Reconcile all curriculum outcomes and 64 levels, enumerate every reused/changed/new screen-state, settle prerequisites, update Master Plan and Full Screen Flow. Output `curriculum-level-map.md` and `screen-inventory.md`.
2. **03.2 — Client UI, interaction, and animation contract:** [02-client-ui-animation.md](02-client-ui-animation.md). Turn each approved screen/mechanic storyboard into explicit states, triggers, runtime motion, asset needs, touch equivalents, responsive behavior, and reduced-motion behavior before creating mockups.
3. **03.3 — Generate screen mockups:** [03-mockup-generation-prompts.md](03-mockup-generation-prompts.md). Use copy-ready prompts for each approved Phase 3 layout/state and six region art variants; annotate storyboard motion and review desktop/phone compositions before asset work.
4. **03.4 — Generate production assets from approved mockups:** [04-asset-generation-prompts.md](04-asset-generation-prompts.md). Plan a complete reusable asset manifest/consumers, then generate only gaps for the current screen with prompts/sidecars. Reuse Phase 1/shared IDs/files; backgrounds can be generated anew for actual composition needs. Mockups are visual references only, never crops/runtime assets.
5. **03.5 — Asset review and coverage gate:** [05-asset-review.md](05-asset-review.md). Validate the current screen assets, family consistency, alpha/anchors/frames and mobile variants before its code. Global coverage of all screens/64 rows is the phase completion gate.
6. **03.6 — Grade 1 implementation:** [06-grade1-scenes.md](06-grade1-scenes.md). Implement and run the current screen/state using its reviewed assets; Founder manually reviews it, fixes/acceptance precede the next screen. Later screens may still have planned assets.

`01-screen-delta-mockups.md` records current assumptions and the curriculum coverage blocker. `02-client-ui-animation.md` is the motion/interaction contract. `03-mockup-generation-prompts.md` and `04-asset-generation-prompts.md` are the operational, copy-ready generation instructions; update the contract, prompt files, sidecars, and manifest together whenever screen IDs, interactions, animation, mockups, art direction, or asset inventory change.

Each gate is mandatory. No Phase 3 animation contract or mockup generation until 03.1 is complete; no production asset generation until the animation contract is accepted and mockups are reviewed; the current screen enters 03.6 only after its own 03.5 review passes. No requirement to generate/review every region/asset before the first screen code. No autonomous browser/Chrome testing without explicit Founder permission (AGENTS Rule 8).

## Shared continuity and inherited initial loading

- Reuse Phase 1 `00C/initial-loading`, canonical avatar frame/UI, Nene/12-avatar models/actions, token/reward/prop and same-context backgrounds from the shared registry. New mockup drawings do not authorize duplicate designs. Add family states/region variants only with real consumer needs and lineage.
- All six overview landmarks already planned/delivered in Phase 1 are reuse candidates, including the five initially locked ones. Activation is runtime tint/state; do not regenerate landmark identities just because they become playable.
- `00C` keeps a small bootstrap pack and real progress before landing; region packs load on demand using inherited loading components where needed, not all 64 levels or all regional art at startup.

## Overall Phase 3 acceptance

- Six regions are visible and playable; all 64 core levels are mapped and accessible by the approved progression rules; all six region-end bosses are included in those counts.
- Each level has a traceable learning objective, textbook reference, mechanic/template, question/answer data, Mức 1/2/3 mapping, asset consumers, progression dependency, and Admin publication/version state.
- All new screen IDs/states are in `docs/FULL_SCREEN_FLOW.md`, and every Phase 1 screen impacted by the six-region expansion is updated in both Flow and the build brief.
- Admin can create/import, review, edit, delete/hide, publish, and manage Grade 1 games for all regions; children/parents can only play and review progress.
- Screen layouts, generated assets, animation, audio, touch controls, persistence, and history work across required device sizes; no new screen or region is a static screenshot.
- Grades 2–5 have not been brought into scope.

Founder feedback contract 01/10/2026: reuse Phase 1 completion gate; navigation/next question must await finite feedback callbacks plus visible result hold, never an arbitrary short timeout. Reduced motion skips motion but retains result hold; pause/resize must not strand the gate. Comparison scales start neutral and reveal tilt only after a correct choice. Basket drop areas cover the prop; no subtotal that reveals the answer. Canonical asset geometry and selected character remain shared.
