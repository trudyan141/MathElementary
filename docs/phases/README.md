> **05/10/2026 — Sông Phép Trừ đang lên plan review:** Làng Cộng hiện15 placement published (API local database xác nhận, boss av_019 order15),12 là baseline trước khi Founder thêm game. [Plan Sông cho Founder](phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md) đã được Founder chốt15 trạm/3 mini game mới+3 extension/concept/cast/popup và quyền cha mẹ Google mở đảo đã publish từ lúc tạo nhân vật; miền số tăng dần trong10→đến20 đã chốt, Admin-first cả map/revision và game/placement; snapshot Admin hiện nhanh rồi API fresh thay dữ liệu tạm. Chưa code/publish Sông; mockup/asset chi tiết và Founder QA còn pending; giữ gate hiệu năng iPhone12 trước rollout. Tổng node Phase3 cần chốt lại theo catalog từng đảo, không lấy111 lịch sử ép số màn mới.

# Phase Delivery Map

> **Founder nghiệm thu Làng Phép Cộng — 05/10/2026:** Founder xác nhận đảo Cộng đã OK và đã manual test; gói đảo 12 trạm (11 thường + boss 10 vòng) là **accepted-by-Founder**. Các dòng QA pending của đảo Cộng ở snapshot cũ được thay bằng xác nhận này; không suy toàn Phase 3/sáu đảo, gallery/R2 hoặc kiểm seam native đã hoàn tất. Giữ catalog/revision/placement đã duyệt. Client đã triển khai tối ưu nhận sồi/texture/handoff theo Founder duyệt, runtime `phase3-v24-client-performance`; xem [báo cáo implementation](../reports/client-performance-implementation-2026-10-05.md). Các checks đã PASS; iPhone12 FPS/Canvas và49ảnh gallery mới còn Founder manual QA. Giữ15published game Cộng hiện tại (12baseline +3Admin bổ sung), không đổi payload/revision/placement; chưa mở đảo mới hoặc deploy.

> **Cập nhật Founder04/10/2026 — Làng Cộng12 trạm:** Founder xác nhận theo [mô tả12 trạm mới](phase-03-grade1-expansion/addition-village-gameplay-review-2026-10-04.md). Source catalog12 đã có nhưng renderer/compiler đang dang dở; gate hiện tại inventory/generate asset mẫu av_005, Founder review trước code tiếp. Mốc19 Cộng/111 toàn phase phía dưới là snapshot trước thay đổi này, không dùng để tạo thêm7 trạm. Các đảo khác tiếp tục chốt mapping khi tới gói của đảo đó.

> **04/10/2026 — Phase 3 scope/sequencing Founder đã chốt:** 111 map nodes tổng (18 Rừng +93 năm đảo mới), draft catalog 35 hồ sơ (17 preset legacy nâng cấp tương thích ngược +18 mới), thử đủ 33 công thức, layout riêng cho 03M, boss 10 câu mỗi đảo. Gameplay/Admin 3.B đã có source, Founder QA pending. Chỉ đạo mới: không chờ thử toàn catalog; làm từng đảo trọn gói, bắt đầu Làng Phép Cộng — mapping của đảo, map/path, storyboard animation mở đảo và gameplay, assets, implementation — rồi mới làm đảo tiếp theo. Overview xếp trái sang phải rồi trên xuống dưới, Rừng ở góc trên trái. Xem [plan review](phase-03-grade1-expansion/founder-review-plan-2026-10-03.md) và [handoff](phase-03-grade1-expansion/README.md).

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
| Phase 1 — MVP Client | Baseline accepted 01/10/2026; approved gameplay expansion now extends Forest to 18 placements (17 ordinary games + boss), including bus `nf_018`, with three-play rewards and a ten-round boss. | Preserve accepted art/runtime; implement the post-acceptance gameplay refactor without reopening unrelated screens. | [phase-01-mvp-client](phase-01-mvp-client/README.md) |
| Phase 2 — Admin Platform | Versioned bank/catalog/Admin MFA/manual/OCR/purge, read-only learners, assigned exams/inbox/dedicated Path. | Existing 13–17B/20A; proposed ADM-18/ADM-19, 05/exam-inbox/05A; gameplay reuse 03–03G, result 04/04B. [Plan](phase-02-admin-platform/implementation-plan.md) draft review; 2.1→2.2→2.3A–D→2.4→2.5. | [phase-02-admin-platform](phase-02-admin-platform/README.md) |
| Phase 3 — Grade 1 Expansion | Founder-approved scope: 110 map nodes across six Grade 1 regions (17 existing Forest +93 new), 35 draft play profiles, all 33 brainstorm formulas, region bosses and Admin catalog. | Addition Village (12 stations) accepted by Founder manual test 05/10/2026. Prioritize the iPhone 12 client performance investigation/review before the next island. Other island slices and whole-catalog acceptance remain pending; preserve the sequential island workflow. Boss is one node with 10 questions. Work order does not define child unlock rules. | [phase-03-grade1-expansion](phase-03-grade1-expansion/README.md) |
| Phase 4 — Grades 2–5 | Future expansion to four grade islands and age-appropriate curricula/mechanics. | Deferred until Grade 1 is playable and Admin-manageable; no active mockup/assets/implementation package. | Deferred — no phase folder yet |

## Phase 3 review update — 04/10/2026

[Bản plan review](phase-03-grade1-expansion/founder-review-plan-2026-10-03.md) ghi nhận khung 110 node ban đầu; chỉ đạo xe buýt Rừng ngày 04/10 nâng scope lên 111. Catalog draft 35 hồ sơ, thử đủ 33 công thức, layout riêng 03M và boss 10 câu. Quyết định sau đó đổi thứ tự: gameplay/Admin source đã có nhưng QA pending; làm từng đảo trọn gói từ Làng Phép Cộng, gồm mapping, map/path, storyboard animation mở đảo, asset và implementation; hoàn tất một đảo rồi mới sang đảo khác. Các plan 60/66/71 và 64-row cũ chỉ giữ để truy vết. [Gate 3.A audit](phase-03-grade1-expansion/catalog-source-audit-2026-10-04.md) ghi source ban đầu: 17 preset, 14 layout, 13 mechanic. Kế thừa ba nhân vật MVP, gameplay landscape có rotate-state, hints OFF/requirements ON và browser audio 02/10; không force hoàn thành Rừng, không thêm Unlock All.

## Scope facts and open mapping

- `docs/MASTER_PLAN.md` §12 is the major-phase scope source; `docs/FULL_SCREEN_FLOW.md` is the screen-ID and navigation source. When they differ, record the mismatch and update both before design proceeds.
- Phase 1 says there are 10 prebuilt games, while the client table currently lists gameplay templates `03` and `03A–03G` (8 mechanic screen types). Mapping is already implemented: nf_009 uses story adapter 03E; 03D is supplemental practice. Preserve this source behavior while generalizing registry for Phase2.
- Phase 2 screen IDs are explicitly enumerated in the Admin CMS table; the upload pipeline creates one reviewed game per extracted question, but those games are data/content instances, not one new UI page per question.
- Master Plan §3.4 hiện định nghĩa scope 111 curated nodes sau khi thêm bus `nf_018` vào Rừng (18 placement Rừng +93 node mới; phân bổ 18/19/19/19/18/18). Baseline 64-row giữ lịch sử; register node được cập nhật cho đảo đang làm trước implementation, không dùng register cũ để giới hạn gameplay.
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

**Phase 2 update 03/10/2026:** MG-05 `count_life_shapes`/03Q đã triển khai Tạo/Sửa/OCR manual review/Canvas preview; xem [phase handoff](phase-02-admin-platform/README.md), [plan §15](phase-02-admin-platform/seven-new-mini-games-plan.md#15-tiếp-tục-mg-05--tìm-hình-quanh-mình--03q-03102026), [contract](phase-02-admin-platform/mockups/03Q-count-life-shapes.prompt.md) và [screen flow](../FULL_SCREEN_FLOW.md#phase-2--03q--mg-05-tìm-hình-quanh-mình-03102026). MG-01–07 đều implemented-awaiting-Founder-QA; Founder manual QA vẫn pending. Phase 3 scope đã được Founder chốt ngày 04/10; 3.A audit source hoàn tất, gate kế tiếp 3.B gameplay catalog, rồi Admin manual test trước mọi work package đảo.
