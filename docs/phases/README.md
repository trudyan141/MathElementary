# Phase Delivery Map

> **02/10/2026 — Giai đoạn 3 tạm dừng theo Founder:** chờ các chỉnh sửa lớn của trang quản trị giai đoạn 2 hoàn tất. Khi tiếp tục, rà lại mã giai đoạn 2/game rồi cập nhật kế hoạch và tài liệu giai đoạn 3 một lần nữa trước khi triển khai. Xem [chỉ dẫn tiếp tục](phase-03-grade1-expansion/README.md#tạm-dừng--chờ-giai-đoạn-2-sửa-xong).

## Current delivery target: supplementary Grade 1 math game

**Founder 01/10/2026:** Phase1 DONE (map/closet fixed), acceptance baseline 266df0a. Source audit mới tại 977a0a3 đã có Admin/API/Exam scenes; không còn đúng khi nói Phase2 chưa bắt đầu. Xem [Phase2 handoff](phase-02-admin-platform/README.md) và evidence từng gate để xác nhận nghiệm thu. [Performance plan](phase-02-admin-platform/performance-optimization-plan.md) đã được Founder duyệt và triển khai các gói có regression evidence; xem [báo cáo](phase-02-admin-platform/performance-implementation-report.md), còn manual QA; không mở lại Phase1 acceptance.

The active roadmap is Phases 0–3: deliver the Phase 1 player client, the Phase 2 Admin platform for managing Grade 1 games, then the six-region supplementary Grade 1 math game in Phase 3. Phase 4 (Grades 2–5) remains in the Master Plan as future scope, but is deferred; do not create its mockups, assets, or implementation package yet.

This folder is the canonical index for implementation-phase instructions. Each major phase has its own directory. Work packages are gated; the number varies by phase. For client Phase 1/3, design inventory/flow/animation/layout is phase-wide, then asset generation/review/implementation repeat per screen/view. Follow [shared-asset-screen-workflow.md](shared-asset-screen-workflow.md); package numbering does not require a whole-phase asset pack before code. Typical responsibilities:

1. `01-*mockups*` — screen delta, screen inventory, and flow.
2. `02-*mockup-generation*` — prompt catalog, mockup creation, and review.
3. `03-*asset-generation*` — asset-to-animation matrix and mockup-driven generation prompts.
4. `04-*asset-review*` — provenance, visual/technical review, coverage gate.
5. `05-*implementation*` — pages/scenes/components and interaction/animation using approved assets.

For Phase 1/3, do not code the current screen until its own asset review passes; assets of later screens can remain planned. Code/run for Founder manual QA → fix/accept that screen before the next; audit global coverage at phase completion. For other phases, follow their package-specific gates. For phases where no raster art is needed, the asset work package must record that decision and list reused assets/resources rather than generating decorative assets without a use case.

## Major phases

| Major phase | Scope from Master Plan | Screen change finding | Canonical folder |
|---|---|---|---|
| Phase 0 — Foundation | Monorepo, skills, Art Bible, schemas/seed and setup. Recorded as complete. | Foundation only; no new product screen inventory. | [phase-00-foundation](phase-00-foundation/README.md) |
| Phase 1 — MVP Client | Baseline accepted 01/10/2026; approved gameplay expansion now extends Forest to 17 placements, with three-play rewards and a ten-round boss. | Preserve accepted art/runtime; implement the post-acceptance gameplay refactor without reopening unrelated screens. | [phase-01-mvp-client](phase-01-mvp-client/README.md) |
| Phase 2 — Admin Platform | Versioned bank/catalog/Admin MFA/manual/OCR/purge, read-only learners, assigned exams/inbox/dedicated Path. | Existing 13–17B/20A; proposed ADM-18/ADM-19, 05/exam-inbox/05A; gameplay reuse 03–03G, result 04/04B. [Plan](phase-02-admin-platform/implementation-plan.md) draft review; 2.1→2.2→2.3A–D→2.4→2.5. | [phase-02-admin-platform](phase-02-admin-platform/README.md) |
| Phase 3 — Grade 1 Expansion | Six Grade 1 regions, 64 core play levels, region bosses, Admin catalog integration, remediation/progress expansion. | Extends `02` as world overview → enter region → separate region-specific level-path map; updates results/history and Admin curriculum metadata; assesses `03H–03L` mechanic screens as candidates. The package has phase-wide inventory/animation/mockup design gates, then a per-screen asset prompts → review → implementation/run/Founder QA loop; inherits `00C` and shared families; exact 3.1 inventory and curriculum mapping remain mandatory before animation/mockup generation. | [phase-03-grade1-expansion](phase-03-grade1-expansion/README.md) |
| Phase 4 — Grades 2–5 | Future expansion to four grade islands and age-appropriate curricula/mechanics. | Deferred until Grade 1 is playable and Admin-manageable; no active mockup/assets/implementation package. | Deferred — no phase folder yet |

## Phase 3 review update — 02/10/2026

[Plan review](phase-03-grade1-expansion/implementation-plan.md) và bộ docs chi tiết đã bổ sung: 64-row map/54 concept cards, screen inventory, mechanic contracts, content/Admin integration, canonical asset inventory, verification/release. Theo góp ý Founder, game bổ trợ tạo hứng thú, không buộc phủ hết SGK. Gate 03.1 vẫn chờ chọn bài/cách chơi/thứ tự/decisions; chưa code/art generation. Kế thừa 3 selectable heroes, phone landscape/portrait rotate-state, hints OFF/requirements ON và browser audio 02/10. Không force Forest completed hoặc tự thêm 03M/Unlock All/cinematic.

## Scope facts and open mapping

- `docs/MASTER_PLAN.md` §12 is the major-phase scope source; `docs/FULL_SCREEN_FLOW.md` is the screen-ID and navigation source. When they differ, record the mismatch and update both before design proceeds.
- Phase 1 says there are 10 prebuilt games, while the client table currently lists gameplay templates `03` and `03A–03G` (8 mechanic screen types). Mapping is already implemented: nf_009 uses story adapter 03E; 03D is supplemental practice. Preserve this source behavior while generalizing registry for Phase2.
- Phase 2 screen IDs are explicitly enumerated in the Admin CMS table; the upload pipeline creates one reviewed game per extracted question, but those games are data/content instances, not one new UI page per question.
- Master Plan §3.4 defines 64 core play levels: 10/12/12/10/10/10 across six regions. The last level in each region is its boss and is included in the count. This means 64 content instances, not 64 unique UI page designs; Phase 3.1 maps all 64 levels to reusable screen/mechanic templates.
- Phase 2 and Phase 3 require a screen-delta decision first. Reuse existing screen templates where the mechanic/layout is genuinely unchanged; create mockups and screen IDs for genuinely new hubs, mechanic layouts, result states, or flows.
- Phase 1 must be designed and accepted for both desktop and mobile-sized viewports; do not treat responsive scaling alone as proof that mobile UX works. Record any screen-specific mobile composition or assets in Phase 1.1/1.2/1.3.
- Do not add Phase 5+ folders unless the Founder adds a major phase to the Master Plan.

## Artifact and path conventions

- Phase instruction files live only in their phase folder.
- Shared design references stay in `docs/ui-mockups/`. Phase-specific mockups go in `docs/phases/<phase-folder>/mockups/` unless a screen is an approved shared reference.
- Cross-screen/cross-phase canonical families stay once in `apps/game/public/assets/shared/` with its registry; phase consumer manifests reference stable IDs/paths/revisions. Phase-specific runtime assets stay in `apps/game/public/assets/<phase-id>/`; web-only assets stay with `apps/web` as appropriate. Prompt sidecars and manifests stay beside their generated assets or in the phase asset manifest.
- Update `docs/MASTER_PLAN.md`, `docs/FULL_SCREEN_FLOW.md`, this index, and links in `README.md` whenever screen IDs, phase scope, or canonical instruction paths change.
- Preserve completed/approved work. A phase task may replace rejected work only within its explicitly authorized presentation scope; it must not delete unrelated phase work, APIs, schemas, or user data.

## Phase 1/3 execution invariant

Plan all screen/state/animation consumers first, search canonical registry before every job, reuse shared avatar frames/UI/actors/actions/token/props and same-context backgrounds. Mockups only supply style/layout intent and may disagree; new independent background art need not match every mockup detail. Generate only gaps for the current screen, review, code, run dev server for Founder manual review, fix/accept, then advance. No autonomous Chrome/browser/subagent testing without explicit permission (AGENTS Rule 8). `00C_loading.png` is the initial-loading reference in both phases.

**Phase 2 update 03/10/2026:** MG-05 `count_life_shapes`/03Q đã triển khai Tạo/Sửa/OCR manual review/Canvas preview; xem [phase handoff](phase-02-admin-platform/README.md), [plan §15](phase-02-admin-platform/seven-new-mini-games-plan.md#15-tiếp-tục-mg-05--tìm-hình-quanh-mình--03q-03102026), [contract](phase-02-admin-platform/mockups/03Q-count-life-shapes.prompt.md) và [screen flow](../FULL_SCREEN_FLOW.md#phase-2--03q--mg-05-tìm-hình-quanh-mình-03102026). MG-01–07 đều implemented-awaiting-Founder-QA; Founder manual QA vẫn pending. Phase 3 remains paused.
