---
name: phase-workflow-navigator
description: Navigate Math for Kids phase documentation and hand off multi-step work without loading every project Markdown file. Use for Antigravity/Codex tasks spanning phase plans, screen flows, mockups, assets, implementation, or review gates.
---

# Phase Workflow Navigator

Use this skill to find the smallest authoritative set of project documents for the requested phase and work package, keep scope/decisions consistent, and leave a clear handoff for the next agent. It does not replace curriculum, art, game-feel, Phaser, or implementation skills.

This workspace skill is stored in Antigravity's project skill directory, `.agents/skills/`. Antigravity discovers `SKILL.md` bundles from this location; see [official Antigravity Skills documentation](https://antigravity.google/docs/skills). For a multi-document phase task, invoke `/phase-workflow-navigator` or ask the agent to use this skill by name; if the IDE does not surface it after files change, reload the agent context before assuming the project skill is unavailable.

## Start with the route, not the whole docs tree

1. Identify the requested **major phase**, **work package**, and **deliverable** from the user request. The current Grade 1 target is Phases 1–3; Phase 4 is deferred.
2. Read `router/AGENTS.md` and `docs/phases/README.md` for project boundaries and phase routing.
3. Read only the target phase's `README.md` and the linked work-package file(s) for the current gate. For Phase 1/3, also read [shared-asset-screen-workflow.md](../../../docs/phases/shared-asset-screen-workflow.md). Phase 3 design is `01-screen-delta-mockups.md` → `02-client-ui-animation.md` → `03-mockup-generation-prompts.md`; then repeat `04-asset-generation-prompts.md` → `05-asset-review.md` → `06-grade1-scenes.md` for each screen/view. Package numbering does not require generating the whole phase's assets before code.
4. Consult only the relevant Master Plan sections and Full Screen Flow IDs. Use `rg -n` on headings/IDs first; do not load either large file wholesale unless the task explicitly audits the whole document.
5. Read a domain skill only when needed for that work: art generation uses `chibi-art-director` + `create-game-assets`; child UI uses `game-ui-ux`; Phaser mechanics use the relevant Phaser skills. Do not read every skill directory by default.

## Maintain a compact, reliable source of truth

- Master Plan is the project scope/architecture source; Full Screen Flow is the screen ID, state, and navigation source; phase README is the work-package order/gate; each package file owns its detailed instructions and prompts.
- If two sources conflict, record the exact conflict and update the owning source(s) before downstream work. Do not silently invent a third interpretation.
- Preserve already approved decisions, existing unrelated work, and user changes. Modify only the requested phase/deliverable unless a mismatch requires a linked canonical document update.
- Distinguish known decisions from proposals, assumptions, and unresolved blockers. A candidate mechanic, screen, endpoint, curriculum claim, or asset is not approved merely because a prompt mentions it.
- Keep the current handoff concise in the target phase README: current gate, completed artifacts, open decisions/blockers, and next allowed package. Do not create a second summary/status file unless the user asks for one.
- Before advancing a gate, verify links, screen/asset IDs, consumers, responsive states, and the acceptance criteria from the package. Keep generated mockups as references; production assets must be separate files with prompts/provenance.
- Plan whole-phase asset consumers first; mockup inconsistencies never justify duplicate canonical frames, UI, actors/actions, props or backgrounds in the same context. Reuse shared IDs/files across Phase 1/3; extend families only for actual missing needs.
- Track the current screen's asset review, implementation, checks/server URL, Founder manual QA and next screen. No autonomous browser testing without explicit permission. `implemented-awaiting-Founder-QA` is not accepted. Whole-phase coverage is checked at completion, not before the first screen's code.

## Phase 3 invariants

- Phase 3 means six Grade 1 regions and 64 content/level instances in the approved `10/12/12/10/10/10` allocation; the final boss is already counted in each region.
- Do not make 64 unique UI screens. Build layouts for distinct interactions and data-driven paths for repeated levels.
- Verify topic numbers, lesson/page mapping, and topic count against the exact adopted 2026–2027 *Kết nối tri thức* edition. Older public copies are not a substitute. Do not retain the Master Plan's 13-topic claim or the current Topic 9/12 assignments as proven until verified against that edition.
- Current Phase 1 mechanics are `03–03G`. Proposed Phase 3 interaction gaps are `03H` place value/number grid, `03I` length measurement, `03J` clock, `03K` calendar, and `03L` solids/spatial relations. Phase 3.1 must map each to actual lessons and decide `reuse`, `change`, or `new` before mockups/assets.
- Generate mockups only after the screen inventory and flow are approved. Use reviewed mockups as style/layout references and the prompt book for independent assets. Implement each screen after its own asset review; assets for later screens may remain planned. Complete and manually accept that screen before continuing; audit whole-phase coverage at the end. Reuse Phase 1 `00C` initial loading and shared families.
- Keep the existing role boundary: Admin authors and publishes content; child/parent plays and reviews, with retry limited to incorrect questions.

## Finish and hand off

When a task ends, update the owning phase README and canonical docs if scope, status, IDs, or gates changed. Report: what was changed; what was verified; unresolved source/approval blockers; and the next permitted phase package. Never say a phase is ready if its gate is still blocked.
