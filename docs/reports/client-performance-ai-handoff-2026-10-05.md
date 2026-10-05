> **Cập nhật thực thi05/10/2026:** Founder đã duyệt và runtime đã tối ưu ở working tree. Xem [báo cáo implementation](client-performance-implementation-2026-10-05.md); các kết luận “chưa sửa/chờ review” phía dưới là snapshot điều tra, không phải trạng thái hiện tại. iPhone FPS/gallery actual QA vẫn pending; P3/P4 chỉ triển khai khi có số đo chứng minh cần.

# Client performance — execution handoff for AI

2026-10-05 · Investigation complete, implementation **proposed / awaiting Founder review**.

Read [Founder report](client-performance-founder-review-2026-10-05.md) for scope, presentation changes and proposed budgets. Addition Village is accepted-by-Founder; preserve approved gameplay and published content. This handoff does not authorize browser automation, publishing Admin content, Git mutation or deployment. No native Antigravity plan tool exists in this session; review is a normal Markdown document.

## Evidence and limitations

[Evidence JSON](client-performance-evidence-2026-10-05.json) pins relevant source hashes and PNG dimensions. Sources are working-tree files, not a git revision. No ENV/DB/browser/profile data read; no device trace collected. Estimated RGBA bytes = PNG IHDR width × height ×4. Values omit duplicate decoded copies, text canvases, frame snapshots, browser internals and memory compression. They do not describe simultaneously resident assets.

- 201 unique existing PNG paths from shared manifest: about964.03MiB estimated decoded total (inventory only).
- Forest Victory preload for Bo:44.61MiB estimated declared images. Cached assets do not add this amount on every entry. Addition preload also declares Forest clearing and path; boss adds festival/lion/NPC sheets while draw uses festival.
- `pnpm --filter @math-for-kids/game typecheck`: PASS.
- `pnpm check:template-gallery`: PASS, fixtures/mock R2/temp local storage; no real capture/upload.
- `pnpm check:performance`: FAIL in `scripts/check-scene-handoff.cjs:43`, `sceneHandoff.hold()` uses `document.body.appendChild`; harness defines `body` but omits `document.body`. The remaining suite has NOT run. Don't weaken production handoff or silence assertions to make it green. First fix mock integration under approved implementation scope, then rerun; report any further failure honestly.
- No production Vite build or Safari/Chrome trace was run in this investigation. Bundle/format behavior below comes from source, not current deployed artifacts.

## Skills/provenance

Read `.agents/skills/game-performance-profiler/SKILL.md`, `.agents/skills/web-performance/SKILL.md`, its `references/MEASUREMENT.md`, applicable tween/scene/loading/scale skills, plus game-juice/art rules when editing. Upstream snapshot/installation is in `docs/skills-lock.md` and `.agents/skills/web-performance/provenance.json`. Installed by official skill-installer using direct download, not git. Upstream Markdown retained unchanged, MIT LICENSE included. Folder alias `web-performance`, frontmatter name `performance`; personal copy `/Users/trunglk/.codex/skills/web-performance` available on next turn.

Upstream browser-first recommendations do not override project prohibition. Do not run Lighthouse CLI, PageSpeed synthetic browser, headless browser or CUA tests without explicit Founder authorization. Canvas findings need Safari/iPhone evidence; web content CWV budgets are not automatically game pass/fail criteria. Existing local profiler advice such as GPU ceiling/atlas POT and global killAll needs engine/consumer verification, not blind application to Canvas2D.

## Source findings: confidence in code versus performance cause

| Location | Confirmed behavior | Performance hypothesis / verification |
|---|---|---|
| `apps/game/src/scenes/VictoryScene.ts`, `burstChestSparkles` | `art(...,24–36)` records desired size then `setScale(0)` and tween scaleX/Y1;128×128 texture,6images | Fix intended scale; compare raster/paint cost. Definite visual-size mismatch, unmeasured causal share |
| `flyReward`, `updateRewardCount`, `punchTargetAcorn` | ≤8sồi;3tweens/item,95msstagger,460msflight;destroy/recreate number container per arrival | Small allocation burst, may contribute GC but24total tween creations are not by themselves overload; pool then measure |
| `onResize` | killAll/removeAllEvents/destroy children; redraw and replay unfinished sequence | Correlate actual resize with restart and input delay; viewport events do not always imply logical resize |
| `finishSequence`, `draw` | buttons hidden until sequence completion; reward scene does not write wallet in animation callbacks | Preserve completion exactly once; add finite visual fallback without re-awarding/persisting rewards |
| `services/mobileViewport.ts`, `main.ts` | logical H1080,W1920–2560,Canvas renderer,FIT | High backing pixel load; inspect actual canvas dimensions on device. No evidence DPR3 multiplication. Keep logical layout if experimenting with lower backing resolution |
| `services/textureBudget.ts` | soft96MiB; exclusive set recognizes old Phase1 URLs/two map keys; shared and Phase3 not eligible | Resident textures can exceed budget; measure actual keys/owners. Shared here does not mean every file loaded |
| `services/sceneHandoff.ts` | copy full canvas once, DOM snapshot, input lock until create+postrender; releases backing memory on normal completion | Potential one-shot copy spike and missing deadline on abnormal transition. No per-frame snapshot copying; do not claim such a loop exists |
| `asset-optimization-plugin.mjs`, `vite.config.ts` | lossless WebP conditional, unchanged dimensions/frames; phaser engine chunk already split; scene imports remain eager | Network optimization already exists; decoded memory unaffected by compression. Lazy registration can reduce startup only; don't sell it as a proven reward fix |
| `services/api.ts`, `pushAttempt` | serializes entire history to localStorage per attempt, flush uses async network/IDB | Long-session storage cost needs timestamp/size correlation; preserve durability, owner/generation/idempotent rewards before changes |
| `services/audio.ts` | pop/fanfare synth oscillators locally, disconnect on ended | Low priority until trace/audio-on-off test; no reward-loop MP3 fetch found |
| `offline-cache-plugin.mjs`, `services/offline.ts` | WARM_FOREST handler collects broad shared art; no current source call site of warmOfflinePack found beyond definition | Dormant possible loading risk, not proven active load during acorn animation. Don't optimize based on an assumed running warmer |

## Execution packages after review

### P0: restore evidence path and record a real baseline

Fix missing DOM stub in existing handoff test; retain tests for snapshot/input/redirect/retry/cleanup. Extend existing `performanceProbe.ts` rather than creating another profiler. Current probe is opt-in `?perf=1`, rolling600intervals,30transitions, loader/create timings, approximate textures/root object count; it does not segment reward phases or count nested objects/tweens, and global P95 can hide a short stall. Check whether lazy-added scenes are instrumented if scene registration changes.

Propose bounded, local-only phase windows: gameplay-complete→handoff, loader, create, chest, flight, counter, controls-ready. Collect raw frame intervals or bounded histograms, counts for >33/50/100ms, active tweens/timers/objects, top resident texture dimensions, logical/backing/CSS size, resize count, pointer-lock duration and completion reason. Exclude hidden/paused intervals, avoid busy per-frame allocations/logging. Diagnostics may include scene/stage identifiers but no child ID/answers/API payload/token and no telemetry endpoint.

Use iPhone12 with recorded iOS/browser/URL/release hash, Safari tab versus standalone PWA, battery saver/thermal/zoom/network. Compare at least3same-condition warm runs, cold separately, short flight window separately from whole session, and15–20minute repeated journeys. Existing probe is available now but has not been used on a device here. Founder manual QA; remote Safari Web Inspector requires approved access. Desktop Chrome CPU throttle is supplementary, not evidence of Safari equivalence.

### P1: reward visuals and lifecycle

Save intended scale before setting particles to zero. Bounded pool≤8sồi and6burst sparkles plus bounded arrival particles; reset visibility/alpha/rotation/scale on reuse. Stable number container, change digit frame(s) instead of rebuilding per arrival; avoid duplicate count updates and competing punch tweens. Retain current duration/Bezier style unless Founder report is adjusted for visible timing change. Do not overbuild a global particle engine for≤8objects.

Represent sequence with an epoch/stage and idempotent completion; late callbacks after resize/shutdown must be inert. Preserve counts through resize without restarting reward/audio; finite deadline advances to final verified display/usable controls even if a tween is destroyed. Respect pause/document.hidden by suspending active-time deadlines or explicit safe-finalize policy; deadline must not award/claim celebration while tab hidden. Reduced motion remains separate accessibility preference, not an automatic low-FPS flag. Ensure reward finalization and island-celebration firstCompletion/claim markers stay separate; tests for no duplicate voice/modal/wallet.

Repair abnormal handoff cleanup with finite recovery and target epoch check; protect original input-enabled state, loader retry, nested redirect, shutdown/destruction and first postrender. Scene ownership must account for in-flight snapshot/loader before freeing texture.

### P2: texture residency and pack size

Remove unnecessary preload keys only after checking draw/create guards and all mode consumers: Forest/Addition, ordinary/boss, first/replay, celebration panel and chosen avatar. Build a consumer-aware registry with stable keys independent of production hashed URLs. Protect active/paused/sleeping/loading scenes, dynamically loaded textures, nested containers, animation definitions/current frames, modal/preview consumers and texture sources referenced through fallback paths. Eviction must remove/invalidate dependent frame/animation references safely; reload should restore them. Never remove a shared texture merely because the outgoing scene shuts down.

Cold load/back-and-forth cache budget must balance memory and reload latency. Verify resuming paused scenes and transition snapshots. Current96MiB stays a soft initial target; reserve Canvas/text/snapshot overhead and report estimate versus Safari memory measurement. Derivative resizing is a separate art-policy choice: no pixel edit/generation in this investigation, no independent duplicate canonical IDs. Any proposed derivative needs frame/pivot/content-coordinate mapping, alpha/quality verification and approved creation method.

### P3: backing render scale only if raster cost dominates

Inspect installed Phaser4.2.1 source/config support before choosing implementation. Do not assert a resolution config that does not exist or use a CSS shrink as a raster optimization. Keep logical1080layout, camera/pointer transform and text sizes; vary backing surface in a reversible experiment (e.g.2/3scale) only where supported. Consider bounded pre-scaled runtime caches only if measured benefit exceeds memory cost. Prevent canvas reallocations each visualViewport tick and quality oscillation. Test normal/reduced motion, portrait help/landscape, safe close coordinates, text padding/stroke/mobile readability and preview thumbnail dimensions. No switch to WebGL/AUTO or engine upgrade.

P4 lazy scenes/audio/storage/offline only with trace-localized need; keep CMS published revision as the sole current content source.

## Validation and invariants

Use actual runtime logic tests for scale target, pool bounds/reset, 0/1/3/30reward final counts, resize during star/chest/flight/count/reveal, pause/resume/reduced change, destroyed tween/audio failure, epoch and bounded recovery. Browser visual/performance verification requires explicit authorization or Founder manual execution. Do not build tests that merely assert strings in the proposed implementation.

Re-run Game typecheck and `pnpm check:performance` after fixture repair; `node scripts/check-island-celebration.cjs` for modal/firstCompletion changes; `pnpm check:template-gallery` for every visual/runtime change; addition/sorting/campaign checks when their shared dependencies are touched. Broaden only on failures/new risks. Published Admin IDs av_001,002,005,009,010,012,008,014,015,016,018,019 remain; runtime finding is not permission to create/publish new content revisions. Before implementation, inspect authorized Admin payload/default/compiler/form/preview/revision/placement and record actual affected revision IDs; no API/DB access or parity evidence has been collected here. Shared Victory affects Forest as well as Addition, while gameplay/gallery dependencies can broaden invalidation.

No gallery capture occurred. Any later source/asset/font/default change must invalidate the live server fingerprint and use existing full batch/resume or explicit card repair with server confirm. No on-mount capture, no R2 deletion/debug by reading ENV, no false claims of new images. Preserve retention/pointers. Update README/SETUP and environment template per project rule on runtime/config changes without reading `.env*`; no runtime/config change was made in this investigation.

Deliver before/after metrics with comparable conditions, source/release identity, affected Admin/game/gallery revisions, QA pending and rollback scope. Proposed budgets in Founder report are for review, not pre-existing guarantees. Acceptance of Addition Village is preserved regardless of this separate performance package; don't reclassify it as awaiting gameplay approval.
