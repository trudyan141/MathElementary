---
name: phase-workflow-navigator
description: Route Math for Kids tasks to current owner documents, relevant log entries and the required phase gate without loading the full documentation tree.
---

# Phase Workflow Navigator

Use [AGENTS](../../../AGENTS.md) for rules, [router](../../../router/AGENTS.md) for dispatch and [docs index](../../../docs/README.md) for current owners. This skill routes work; it does not store island counts, content catalogs or duplicate gallery/ENV/art contracts.

## Read only the task scope

1. Identify feature, screen/level/asset ID, phase/gate and the requested deliverable.
2. Query `pnpm docs:log -- --feature <feature>` or `--id <ID>`. Prefer the relevant latest entries; include related open tasks/active decisions. Legacy dates/status may be unknown: verify the owner. Use `--metadata` before opening long evidence; expand an excerpt when needed.
3. For phase work, read [phase index](../../../docs/phases/README.md), only the target phase README and the linked current package. Search relevant Master Plan headings/Full Screen Flow IDs rather than reading them wholesale.
4. Load domain skills only when required. For Phase1/3 assets/scenes use [shared workflow](../../../docs/phases/shared-asset-screen-workflow.md); inventory canonical consumers before generation, implement/review each screen before the next.
5. When current station count/order/content matters, follow [AGENTS §26](../../../AGENTS.md#26-số-trạm-đảo-là-dữ-liệu-admin-động--founder-05102026) and verify live Admin/API/database; plan/log counts are snapshots, not the live catalog. See the [Phase 3 command example](../../../docs/documentation-policy.md#ví-dụ-lệnh-kiểm-tra-và-làm-tiếp-phase-3).
6. Compare contradictions with Founder decisions, owner and source/API evidence. Present the exact unresolved conclusion for Founder confirmation; continue authorized independent work. Preserve approved tables/IDs/feedback.

For UI structure, navigation, or layout changes (including small fixes), read the [UX decision and whole-flow review workflow](../../../docs/phases/shared-asset-screen-workflow.md#ux-ui-review-before-and-after-change) before choosing the design. Route to ui-ux-pro-max only for Admin web UX, game-ui-ux for child-facing Canvas, and shadcn for Admin components; component guidance does not replace information hierarchy review. Keep detailed criteria in that owner, and preserve existing runtime/browser permissions.

## Write and hand off

Edit the owner for specifications; log changes/checks/manual QA/pending/next once in CHANGELOG with explicit task metadata. README/index routes, SETUP config guidance, ENV template only actual ENV delta. Follow [documentation policy](../../../docs/documentation-policy.md); run `pnpm check:docs` and `pnpm check:docs-log-policy` after changes. Queries/check:docs automatically rebuild the ignored local index cache from the current branch’s CHANGELOG; do not track or merge the generated index.

Asset version cleanup after Founder selects a replacement follows AGENTS§24 and the shared workflow. Admin games/maps use published immutable revisions, never an independent source fallback. Gallery maintenance reads its current owner; no copied old capture policy in this skill. No autonomous browser, secret reads or Git mutations.
