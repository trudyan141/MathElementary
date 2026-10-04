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

- Phase 3 scope approved 04/10/2026 is 110 curated nodes across six Grade 1 regions: 17 canonical Forest seeds +93 new; proposed allocation `17/19/19/19/18/18`, finalized after catalog QA. Each boss counts one node. The 64-row register is historical, not the current scope.
- Do not make 110 unique UI screens. Build layouts for distinct interactions and data-driven paths for repeated levels.
- Verify topic numbers, lesson/page mapping, and topic count against the exact adopted 2026–2027 *Kết nối tri thức* edition. Older public copies are not a substitute. Do not retain the Master Plan's 13-topic claim or the current Topic 9/12 assignments as proven until verified against that edition.
- Source audit 3.A confirms 17 Admin presets, 13 compiler mechanics, 14 gameplay layouts `03–03G`, `03N–03S`. Phase 3 builds 18 profiles in six new families `03H` place value, `03I` measurement, `03J` clock, `03K` calendar, `03L` solids/spatial, `03M` bus with its own layout; target 35 draft profiles/20 layouts. Try all 33 formula cases. Preserve legacy version/seed/IDs; implement all gameplay (3.B), then Admin manual QA (3.C), then node mapping (3.D) and each island (3.E). Per-screen design/asset gates remain mandatory.
- Generate mockups only after the screen inventory and flow are approved. Use reviewed mockups as style/layout references and the prompt book for independent assets. Implement each screen after its own asset review; assets for later screens may remain planned. Complete and manually accept that screen before continuing; audit whole-phase coverage at the end. Reuse Phase 1 `00C` initial loading and shared families.
- Keep the existing role boundary: Admin authors and publishes content; child/parent plays and reviews, with retry limited to incorrect questions.

## Finish and hand off

When a task ends, update the owning phase README and canonical docs if scope, status, IDs, or gates changed. Report: what was changed; what was verified; unresolved source/approval blockers; and the next permitted phase package. Never say a phase is ready if its gate is still blocked.

## Current 3.B handoff — 04/10/2026

Founder authorized completing all remaining gameplay before per-screen manual acceptance during the overnight request. Implemented catalog now has49 actual Admin choices (17 legacy +18 new core profiles +13 explicit enhancement choices +B10),22 registered gameplay scene keys,21 compiler mechanics. Core scope35/110 remains unchanged. Read phaseREADME and `reports/phase-3b-manual-handoff-2026-10-04.md`; screens/assets are implemented-awaiting-Founder-QA, not accepted. Next is manual config/QA and fixes, then3.C/3.D; do not open islands or publish trials automatically. Historical foundation handoffs and the20-layout proposal must not override the newer source inventory.


## Admin gallery maintenance — Founder 04/10/2026

When adding/updating any game scene/art/font/default or working on the picker, read [the current gallery contract](../../../docs/phases/phase-03-grade1-expansion/admin-game-gallery.md). Cards only consume persisted WebP files. Missing/stale/index/image errors must never start a renderer. Only explicit/resumable backend full batches use hidden runtime capture and automatic persistence; reload the index after server confirmation and show the storage location/count. Keep the full-catalog fresh rebuild endpoint, durable/resumable batch and app-level notification confirmed by server file counts. Do not introduce manual export/import as the required thumbnail workflow. Run `pnpm check:template-gallery`; report actual image/server/manual QA separately from mocked checks. No autonomous browser test or ENV reading.


## Gallery — Founder 05/10/2026: sửa riêng một card

Yêu cầu mới cho phép **Thử lại ảnh** chủ động trên card dựng Canvas/chụp đúng mẫu đó và tự lưu URL mới vào thư viện hiện hành; không tạo full batch hoặc đổi ảnh card khác. Mở modal/cuộn/mount/lỗi ảnh vẫn không tự capture. **Tiếp tục ảnh thiếu** resume batch cũ từ server pending, giữ các ảnh đã lưu; **Tạo lại toàn bộ ảnh** vẫn fresh toàn catalog. Yêu cầu này thay giới hạn cũ chỉ full batch được capture. Giữ validation revision/runtime/default, server confirm/counter và retention bảo vệ pointer ảnh sửa. Xem contract gallery hiện hành; không browser tự test hoặc đọc ENV.

## Nguồn Admin trước client — Founder 05/10/2026

Game mới phải tạo blueprint/revision trong Admin trước; client lấy revision đã xuất bản và placement từ API. Chỉ đạo mới thay phương án nhập nháp 12 trạm Cộng: chuyển đúng nội dung đang test thành bản CMS xuất bản, không fallback source client. Mọi sửa game/UI/animation/payload phải kiểm mã màn Admin, form/preview/revision/placement và gallery trong cùng lượt; không ghi đè author edits/hidden/deleted, giữ lịch sử. Xem [AGENTS.md §20](../../../AGENTS.md#20-admin-là-nguồn-chuẩn-cho-game-mới--founder-05102026).

## Tải đảo mới — Founder 05/10/2026

Áp dụng AGENTS§21: snapshot Admin đã publish hiện ngay → prefetch/SWR nền, TTL/dedupe/timeout, cold-cache chờ/thử lại không đơ. Đồng bộ cờ vùng active cho Admin Tạo/Sửa/OCR khi Founder mở đảo; không đổi unlock của bé. Không dùng catalog source riêng cho đảo mới.
