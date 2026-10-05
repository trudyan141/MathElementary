# Phase 1 — MVP Client

## Current status — Founder acceptance 01/10/2026

**Baseline Phase 1 accepted 01/10/2026. Gameplay expansion authorized 03/10/2026, bus added 04/10/2026:** sau nghiệm thu baseline, Founder duyệt refactor gameplay Rừng Số Học. Seed hiện có 18 placements (`nf_001–nf_009`, `nf_011–nf_017`, `nf_018` xe buýt, `nf_010` boss cuối); mọi game thường dùng chu kỳ 3 lượt/3 sồi/0 sao. Xem [implementation plan and status](gameplay-refactor-plan-review.md). Không mở lại các phần map/tủ đồ đã accepted.

**00A feature delta 04/10/2026:** Theo yêu cầu mới, landing có huy hiệu Tác giả và modal giới thiệu dùng Chibi chuyển động. Implementation đã xong, nhưng visual/gameplay acceptance của phần delta đang chờ Founder; các màn khác vẫn giữ baseline accepted.

**00A sửa chữ modal 04/10/2026:** Đã hạ khối tiêu đề/lời giới thiệu/email vào vùng mặt gỗ, đo chiều cao và thu vừa khung cả khi resize. Giữ nguyên nội dung/asset; Founder manual QA pending. Chi tiết tại [sidecar 00A](mockups/00A_home_landing.prompt.md).

**00A sửa click đóng modal 04/10/2026:** Chuyển hitbox từ image đã scale sang container 100×100 bao phủ toàn icon 76×76, giữ vị trí chuẩn và pointerup. Game typecheck PASS; Founder manual kiểm tâm/mép icon và sau resize pending. Không ảnh hưởng gameplay gallery; xem [sidecar 00A](mockups/00A_home_landing.prompt.md).

Closet contract: 4 SKUs/giá/slots/explicit ON-OFF và ordered retry, 48 hero/angle/item fits, canonical cat_headband v2, same-identity Miu headgear OFF restore. Check closet-loop và learning-ledger chạy lại PASS trong lượt rà 01/10; no browser opened. [Phase2 closet impact](../phase-02-admin-platform/implementation-plan.md#35-kho-đồ-impact-audit-từ-source-done) bảo vệ cùng wallet/inventory/equipment khi grant exam.

**Evidence rule:** DONE là xác nhận sản phẩm từ Founder; không biến thành log OAuth/Neon/TTS/service/device tests chưa chạy ở task docs. Nhật ký tiến trình/pending dưới đây giữ để truy vết và đã được mốc DONE này thay thế; không dùng chúng làm gate hiện hành. Next phase: [Phase2 plan](../phase-02-admin-platform/README.md), draft artifact/contracts review 2.1.

**Gameplay refactor status 03/10/2026:** Seven story-led mini-games are integrated into the ordered forest seed. The initial cycle has three plays and grants 3 acorns after play three; each later replay cycle has three plays and grants 1 acorn after play three. Plays one and two automatically open the next variant without an intermediate result/chest screen. Wrong answers stay on the same question, attempts feed one mailbox entry per question/run, and the answer hint is tappable after the configured fifth miss. A new boss run picks ten distinct forest levels and orders them by difficulty. Admin blueprint revisions carry editable `campaignConfig`; migration is pending. Code typecheck passed; Founder manual gameplay/UI QA and database migration are pending.

**Boss presentation update:** Boss entry now introduces the configured island boss and shows the number of required rounds as themed objects (10 forest logs for the Forest Spirit). The matching boss and remaining logs stay visible in each round. The first forest-boss badge flies from the reward chest into the selected child avatar. Founder manual visual/gameplay QA is pending.

**Bổ sung xe buýt vào Rừng — 04/10/2026:** Founder yêu cầu đặt `nf_018` dùng game xe buýt nhiều trạm `03M` sau `nf_017` và ngay trước `nf_010`. Rừng có 18 placements (17 game thường + boss); lượt boss chọn ngẫu nhiên 10 game thường nên có thể lấy xe buýt. Seed dùng preset tuyến M3 và tái sử dụng renderer, sinh biến thể, reward, asset và BossRun đang có. DB catalog cần refresh; không thêm màn, asset, ENV hay schema. Xem phần bổ sung theo ngày trong [gameplay-refactor-plan-review.md](gameplay-refactor-plan-review.md).

**Transition + answer uniqueness follow-up (03/10/2026):** the first snapshot-buffer fix did not prevent the renderer's per-camera background fill. Scene handoff now uses a static Canvas snapshot overlay above the game canvas until the destination's first rendered frame; resize/fullscreen only repositions the overlay. Number-bearing options are unique for 03N/03R/03S, including regenerated practice rounds. See [Phase 2 current implementation notes](../phase-02-admin-platform/README.md).


**Review Founder 01/10/2026:** [Plan và tiến độ 12 phản hồi](phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026) đã triển khai để manual review: branding, vương quốc landing, tối đa 3 hồ sơ độc lập, tủ đồ/cài đặt, sửa layout/summary/cờ/sao/mây, khung yêu cầu ON, auto hints OFF và Chơi mới deterministic cho 10 trạm. Ba model MVP/9 khóa giữ nguyên. Client/API/schema đã sửa; OAuth/Neon thật và visual acceptance còn chờ. Không tự mở browser.


> **Scope nhân vật Phase 1 — Founder xác nhận 01/10/2026:** Chỉ `chibi_bo_superman`, `chibi_miu_cat`, `chibi_dino` được chọn. Hoàn thiện asset/action mà các màn thực sự cần cho cả 3; 9 ID còn lại trong catalog 12 nhân vật hiển thị khóa/Sắp ra mắt và chưa generate/unlock ở Phase 1. Catalog identity 12 nhân vật được giữ cho giai đoạn sau. Mọi checklist “đủ 12” dưới đây phải được hiểu theo scope này, không phải điều kiện hoàn tất MVP.

**Accepted baseline:** complete **23 client screen/state IDs**, including `00C`, with 10 prebuilt Grade 1 entries. The approved post-acceptance gameplay expansion adds seven map stations and boss orchestration without redesigning unrelated screens. IDs are not a count of separate Phaser scenes; `02` has two sequential views.

## Design gate, then screen-by-screen delivery

1. [01 — Whole-phase screen inventory and mockup references](01-screen-mockups.md): settle scope/flow/layout and the asset-to-screen/animation plan for all 23 IDs before generation.
2. For **each screen/view**, repeat [02 — Generate/review missing assets](02-asset-generation.md) → [03 — Implement that screen and run it for Founder QA](03-client-ui-animation.md) → feedback/fix/accept, then advance to the next dependency.
3. At phase completion, audit full asset/animation/3-selectable-avatar/9-locked/responsive and end-to-end coverage. No whole-phase asset pack is required before the first screen's code.

Follow [shared-asset-screen-workflow.md](../shared-asset-screen-workflow.md). Plan canonical families across the whole phase; generate only what the first/current consumer needs. Founder manually tests game experience; no autonomous Chrome/browser testing without explicit permission (AGENTS Rule 8).

## Scope

- Client IDs: `00A`, `00B`, **`00C`**, `01`, `02`, `03`, `03A–03G`, `04`, `04B`, `05`, `06`, `07`, `08`, `18`, `20B`, `20C`, `20D`. `19` is shared feedback, not a separate screen.
- Initial entry: bootstrap pack → `00C/initial-loading` → `00A`; auth/profile routing remains at landing. Loading uses real progress, separate track/fill/actors, Nene-only until profile/selected avatar assets are ready, and safe error/retry. Phase 3 reuses the loader/components.
- `02/world-overview`: six Grade 1 regions, only Forest active; enter → separate scrollable `02/region-level-path`. Runtime uses ordered level data, repeatable trail/node components and explicit `isBoss` flag, without a fixed node-count/endpoint. Forest now has 18 placements; Phase 3 reuses the template for each region.
- Preserve child/parent read-only content, three reporting levels, Phase 2-only CMS/upload/OCR and existing API/auth architecture. Map all 10 seeds to the reusable mechanics.
- Landscape phone, tablet and desktop are acceptance targets; portrait shows the orientation guard per the newer Founder decision. No hover-only interaction. Generate variants only where existing family art cannot safely reframe.
- Mockups, including the character sheet, communicate style/layout; canonical identity specs and approved models/families govern runtime. Reuse avatar frames, controls, actors/actions, rewards/tokens/props and same-context backgrounds by shared IDs/files across Phase 1/3. Backgrounds may be generated anew for actual composition/animation needs.

## Historical initial delivery status (superseded by DONE)

- **Current artifacts:** [screen-inventory.md](screen-inventory.md), 4-viewport matrix, seed mapping, mockup sidecars in [mockups/](mockups/). The three map images and `00C_loading.png` are now present; loading expands the prior 22-ID inventory to 23.
- **Approved seed decision:** keep original seed JSON; runtime Data Adapter maps `nf_009` to `03E — Missing Number`, never `03A` or `03C`.
- **Prior gate — 00A baseline & 00C ACCEPTED BY FOUNDER (30/09/2026); 00A About delta awaiting Founder QA (04/10/2026):**
  - **Asset Delivery:** Đã hoàn thành bộ asset độc lập chuẩn phong cách Chibi Storybook viền nâu `#5C3D2E` cho 00A & 00C (Sky, Clouds, Far Hills, Mid Trees có táo đỏ, Ground, Nene mascot model/idle/wave, Wooden sign plate, CTA play plate, CTA parent plate, Leaf particle) được bóc tách nền alpha trong suốt lưu tại `apps/game/public/assets/shared/` và `apps/game/public/assets/phase1/` kèm sidecar prompt đầy đủ.
  - **Implementation 00A (Home Landing):** Parallax đa tầng, Nene mascot thở idle, chớp mắt 110ms mỗi 3.8s bằng `nene_blink` shared với 00C (không chớp khi vẫy tay/reduced-motion; resize/shutdown hủy blink) & vẫy tay chào khi hover/chạm kèm âm thanh pop và giọng đọc tiếng Việt, bảng gỗ đong đưa con lắc, nút BẮT ĐẦU to bản ($\ge 64\times 88\text{px}$) có Squash & Stretch `Back.easeOut`, nút Gia Đình, nút Audio Fallback (20C) bật/tắt âm thanh trực quan, và hỗ trợ Reduced-Motion.
  - **00C rework theo phản hồi Founder (30/09/2026):** Bản cũ dựng UI sau preload và ghép layer 00A, không được nghiệm thu. Đã tạo riêng `loading_forest_clearing`, `loading_mint_fill` và pose `nene_blink` theo đúng canonical idle identity bằng built-in image_gen; source PNG/provenance/alpha/frame dimensions lưu trong shared manifest, không copy ảnh mockup. Camera rừng bên trong khác cảnh đồi landing nên có family riêng; Nene/sign/track/leaf/CTA reuse đúng file chuẩn.
  - **Implementation 00C:** `LoadingBootstrapScene` nạp art 00C → `InitialLoadingScene.create()` vẽ UI/actor → bắt đầu loader landing khi scene đang chạy → chỉ ready/100% khi đủ required textures → 00A. File thiếu giữ scene, retry chỉ gap; cache sẵn không delay giả. Reflow dọc/ngang trong loading, restore canvas landing trước transition; Nene có pose chớp mắt riêng 110ms; reduced-motion tĩnh. Chưa có selected-avatar assets nên Nene-only, không hardcode bé mẫu.
  - **00C art review:** Agent xem ảnh gốc, kiểm tra style/isolation/alpha và frame/padding; source ảnh không chỉnh/crop, named texture frames chỉ bỏ padding của sprite production, default frames dùng ở 00A không đổi. Runtime/viewport vẫn chờ Founder manual QA.
  - **00C checks:** Typecheck/build PASS; fixture headless kiểm tra cold/cache, UI trước download, lỗi chặn ready/100%, retry chỉ file thiếu, preview/reduced-motion, bounds dọc/ngang và boot pack lỗi. Đây là kiểm tra logic với Phaser stub, không thay thế chạy/xem browser. HTTP dev server 5174 trả 200.
  - **00C review entry:** [http://localhost:5174/?preview=loading](http://localhost:5174/?preview=loading) là dev-only: tải required assets thật, sau ready giữ màn ở 100% để xem bố cục. Luồng game thường/production không hold. Test luồng thật tại `/`; Founder kiểm tra thêm cold/cached/slow network, asset lỗi/retry, offline và hai hướng màn hình.
  - **Bug Fixes:**
    - Khắc phục triệt để lỗi modal bật mở liên tục (bổ sung backdrop overlay chặn click xuyên thấu, cờ `isDialogOpen` và chuyển nút đóng sang sự kiện `pointerup`).
    - Khắc phục lỗi clipping chữ BẮT ĐẦU (bổ sung padding rộng rãi cho Text Object của Phaser để không bị cắt cụt dấu `Ắ`, `Ầ` và viền nét sô-cô-la).
  - **Verification:** Typecheck sạch 100% (`tsc --noEmit`), build production pass (`pnpm build:game` thành công trong 5.16s), seed validator pass 10/10 màn.
  - **Dev Server URL:** Đang chạy tại `http://localhost:5174/` sẵn sàng cho Founder Manual QA (tuân thủ nghiêm ngặt Rule 8: không tự động mở trình duyệt).
  - **Trạng thái:** `00A & 00C accepted` (Founder xác nhận hai trang đầu ổn và yêu cầu tiếp tục toàn Phase 1).
- **Current handoff:** Phase1 DONE theo Founder 01/10/2026; preserve baseline and approved models/assets. Historic screen logs below do not reopen acceptance. Phase2 plan/contracts/mockups review is next.

## Historical delivery log — superseded by DONE confirmation

### Region Level Path — 01/10/2026

Founder yêu cầu review/sửa plan và thực hiện tương tác node/actor. Xem [plan đã chỉnh, asset audit và giới hạn gameplay](02-region-path-interaction-plan.md). Grounding, token hop, node access/focus, tap-vuốt, resize/back/shutdown và reduced-motion đã triển khai. Kiểm tra hành vi qua `node scripts/check-region-path.cjs`; manual review tại `http://localhost:5174/?scene=02_path`. Trạng thái: `implemented-awaiting-Founder-QA`. Gameplay 03 đã được nối tiếp trong mốc dưới đây; các mechanic khác và bộ pose 3 hero MVP vẫn chưa hoàn tất; không xem node selection là chơi xong hoặc là progress unlock.

**Kiểm chứng Region Path 01/10/2026:** TypeScript, production build, 10/10 seed validation và headless interaction checks PASS; HTTP dev entry trả 200. Chưa chạy browser/visual QA tự động.


## Counting loop 03 → 04 — 01/10/2026

- **Accepted by Founder 01/10/2026:** `nf_001` counts exactly four apples; `nf_002` counts seven acorns. Each token counts once, number sprites/voice update, hint after 3 seconds, then actual result → stars/chest/reward → path or replay. Locked URL entry does not unlock levels.
- **Assets before code:** audited mockups/spec/shared registry; generated only missing counted apple, ten-digit atlas, three canonical celebrate poses and four-frame chest atlas. Independent originals, exact prompts, alpha/content frames and foot anchors registered in shared storage. Interior forest, UI, Nene, apple/acorn/FX reuse canonical IDs across 03/04 and Phase 3. No mockup pixels used.
- **Character continuity:** runtime uses `chosenAvatarId` for all three currently selectable heroes. Celebration returns to that hero's idle; Nene returns to idle. Action coverage for the 3 MVP heroes remains open; 9 other catalog identities stay locked and deferred.
- **Reward policy for this mechanic:** all-correct counting gives 3 stars and 30 acorns on first completion, following Master Plan all-correct and inventory 04. Active duration/hints are recorded; this counting loop does not penalize slow counting. Existing seed timing thresholds are retained, not claimed as implemented grading. Replay records an attempt but awards zero additional acorns/stars. This guard is client-side, not a production server reward ledger.
- **Checks:** game TypeScript/build, region-path regression and `node scripts/check-counting-loop.cjs` PASS. Fixtures cover duplicate taps, both seeds, all three heroes, reward replay, locked entry, actual result and return focus. HTTP dev entry returns 200. No browser/visual QA performed.
- **Review:** [four apples](http://localhost:5174/?scene=03&level=nf_001), or enter the first node from [Region Path](http://localhost:5174/?scene=02_path). After completion, continue to the second node (seven acorns); direct locked URLs stay locked. Check touch/voice/resize/reduced-motion and chest alignment manually.
- **Historical next gate at this earlier milestone:** combined review/service integration; superseded by Founder Phase1 DONE. Current next work Phase2 2.1 review; nine future avatars remain locked.


## Puzzle gate 03F → 04 / 04B — 01/10/2026

- 03/04 counting accepted by Founder; continuation authorized. [03F delivery contract](03F-puzzle-gate-delivery.md) records asset audit and seed mapping.
- **03F baseline accepted; shared pause/hint extension awaiting combined QA:** nf_003 uses four separate shape choices and two seed-defined sockets. Drag with one pointer, under-50px fit, select-then-tap and 1–4 / arrows / Enter alternative; explicit focus, matched shapes, sparse sparkles, Nene wave/think. Wrong/no-target returns gently. Both leaves reuse one mirrored canonical sprite and open independently.
- **04B implemented for the puzzle adapter:** real first-answer outcomes for this run, three cognitive rows (other levels show unplayed), illustrated wrong slots, retry only those IDs, correct slots prefilled. Wrong-run summary gives no completion/reward; clean retry yields normal 04 with first completion reward, while retry question completions grant 5 acorns to motivate diligence (no duplicate stars/unlock). Summary validates child/hero/blueprint/queue, no mock result. Other mechanics' summary adapters remain outstanding.
- Generated eight canonical originals with exact prompt sidecars: gate, four shape tokens, two sockets, Nene think; then generated only 04B's missing branch symbol after 03F code. Forest/hero/plates/parchment/leaf/star/FX reused; no mockup extraction. Assets and frame metadata registered for Phase 3 reuse.
- Typecheck and `node scripts/check-puzzle-loop.cjs` PASS (also runs counting regression); headless tests cover locks, invalid mapping/queues, wrong-only retry, all three heroes, single pointer, outside drops, duplicates, resize model retention, replay idempotence and reduced-motion. No browser testing; visual/voice/touch experience still needs Founder QA.
- [Review nf_003](http://localhost:5174/?scene=03F&level=nf_003), respecting progress locks: finish both counting nodes first. Deliberately put triangle into a socket, resolve targets, then check 04B retry only the wrong slot. Server remains port 5174. Next seeded dependency after review: **03C / nf_004**, shared later by nf_007.
- Remaining phase scope stays open; 3 MVP hero action coverage, recorded TTS, production auth/persistence and the full 23-ID acceptance matrix are not completed by this gate.

## Founder batch continuation — 01/10/2026

Founder accepted 03F/04B and explicitly requested one continuous pass through remaining Phase 1, reviewing the combined result afterward. This session overrides the intermediate manual-acceptance stop: retain per-screen spec → asset audit/generate/review → code/run/check, then advance without waiting for each review. New screens remain implemented-awaiting-Founder-QA until final manual review. No autonomous browser permission granted. Existing approved art/identity remains canonical.

### Batch progress — 01/10/2026

- 03C: shared balance parts, berry/carrot/math signs mới; scene nf_004/nf_007, result/retry chung. Headless checks và game build PASS; Founder visual QA gom cuối lượt.
- 03A: shared basket + white rabbit NPC mới, reuse apple/carrot/math signs; nf_005/nf_006 drag hoặc tap-place, chỉ mở trả lời khi thao tác đủ. Headless checks PASS.
- 03B: đang tạo stone landing strip + jump/land cho ba hero đã có. Các hero còn lại/action coverage vẫn chưa hoàn tất.
- API: phiên gia đình thật, Postgres profile/event/reward ledger; thêm db:migrate. Chưa có credentials thật để xác minh Google/Neon. Client đang bổ sung history/IndexedDB và completion sync.
- Mâu thuẫn catalog 03G đã sửa: Phase 1 nf_010 là Thần Rừng Cổ Thụ theo inventory; Gấu là NPC 03E.

- 03B implemented: nf_008, independent stream, stone v2 (v1 rejected for realistic texture), chosen-hero jump/land; headless and build PASS.
- 03E implemented: nf_009 original seed unchanged, adapter supplies 4+5 pears story, shared bear/hedgehog/pear/tile/socket, real result/retry; headless PASS.
- 03G current asset gap job: leaf-bearded tree spirit atlas, log, mushroom, forest badge.
- `node scripts/check-learning-ledger.cjs` PASS for ten seed proofs, child ownership checks, wrong-only retry and legacy event history excluded from reward proof. Real Postgres/OAuth remains unverified without configuration.

## 05 — Real-history mailbox, 01/10/2026

Independent mailbox/letter frames and encourage poses for all 3 MVP heroes are registered and integrated. Map mailbox opens 05; actual first-attempt failures become letters routing to original seed/question IDs. Same-run correction retains the letter; a fresh clean retry clears it. Empty mailbox and nf_008 nonreward sorting practice are real states. `node scripts/check-quest-loop.cjs` and game typecheck pass, no browser test. Accepted quest rewards 60 acorns once per actual failed-question letter: first clear includes base 30 plus bonus 30, an already-cleared level gives quest 60 and no new stars. Local ledger and server proof/key uniqueness prevent duplicate payout. Next asset consumer: 06 closet, then journal/settings/pause/status and the 3-hero action coverage audit.

**06 closet implementation (01/10/2026):** Independent attic/pedestal, 4 wearable angle families and turn poses for all 3 MVP heroes. Canvas preview/undo, four-angle swipe/keyboard, purchase/equip and per-slot ownership work; prices are central runtime data (hat 30 acorns, Dino bag 60 acorns, wings 6 stars, cat headband 3 stars). Atomic server purchase debits its own balance, preserves progress and rejects unowned/insufficient purchases; offline intents are persisted. Headless closet checks and game typecheck pass. Founder visual fit review and real Neon/auth checks remain pending.

**06 Founder feedback correction (01/10/2026):** Owned items now have ON/OFF switches and Mặc vào/Tháo ra; explicit `unequip` propagates local/offline/server without spending balances or removing ownership. Shared registry holds per-hero/per-angle head/back sockets, item pivots/frame/layer/width ratio and pair overrides (including Miu side headband); unknown rig fails safely instead of using Bo. Repaired complete production silhouette frames for wings/hat/bag; replaced long hoop headband with independent shallow-arch `cat_headband-v2.png`, canonical ID retained and v1 preserved. New independently generated `closet_item_tray` normal/mint-selected states replace stretched avatar cards and baked top star. Existing room/pedestal/currency/controls reused. `check-closet-loop.cjs` covers 48 fits, cold-load, slots, preview, balances, ordered offline ON/OFF and lost-response retries; `check-closet-assets.py` checks 16 complete silhouettes/no neighbor bleed and RGBA tray. Static production composites were inspected and fit adjusted; no browser opened. Review [06](http://localhost:5174/?scene=06), all three heroes/four angles, touch toggles and reduced-motion. **Implemented-awaiting-Founder-QA**; 9 deferred identities require their own accepted fit/art matrix before unlock, not claimed ready for all 12. See the [06 contract](03-client-ui-animation.md).

Miu fit follow-up: same-identity `chibi_miu_cat_closet_headgear` supplies four bare-crown poses only while trying/wearing head items, preventing native baked ears from doubling the new headband or poking through hats. OFF/undo restores default Miu; selected ID is unchanged. Exact edit prompt/provenance saved beside PNG; tests cover variant cold load, four-angle item fits, default restoration and complete alpha frames. Final game typecheck/build and closet/PNG checks PASS; Phase 1 headless suite also PASS before this additive variant, real browser/Neon/auth QA pending.

**01 scoped completion (01/10/2026):** 3 selectable canonical heroes + all 9 locked catalog IDs, six cards per page; independent blink/greet strips for each MVP hero preserve approved identity. Nameplates reuse canonical PNG art, model frames keep aspect ratio and feet anchored; duplicate start and stale-page blink callbacks are guarded. `node scripts/check-character-selection.cjs` and game typecheck pass; Founder visual QA pending.

**07 journal implementation (01/10/2026):** Chosen hero, nickname, real currency/badge, actual weekly active duration and first-attempt cognitive-level outcomes; paged original wrong-question retry, no fake chart or mastery percentage. Independent book/cover/page-turn assets; avatar frame reuses canonical selection card. Map avatar opens journal. IndexedDB now separately retains attempts and pending acknowledgements, while owned cloud history has a session-protected read endpoint. Headless journal checks and game typecheck pass; visual/cloud QA pending.

## Delivered baseline — Founder accepted 01/10/2026

All 23 IDs are registered; Founder subsequently confirmed Phase1 DONE and map/closet fixed. Source/headless evidence is retained; no browser was opened by the agent. Below table now distinguishes product acceptance from historical service checks.

| Screen / state | Runtime delivered | Validation / review |
|---|---|---|
| 00A / 00C | Approved landing/loading, Nene blink; loading required-file retry retained | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 00B | Real Better Auth Google session/profile, guest mode | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 01 | Bo/Miu/Dino only, nine named locked cards; six-card pages, selected hero blink/greet | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 02 | Separate overview and scrollable forest path, chosen hero, canonical look/turn and jump poses; mailbox, closet, journal, family entries | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 03 / 03A–03C / 03E–03G | All ten seed levels mapped to actual interactions; selected hero think/celebrate/gentle feedback, no fake answer outcomes | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 03D | Ascending egg practice from nf_008.fullSequence | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 04 / 04B | Actual reward and three gentle cognitive levels; retry only actual incorrect question IDs | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 05 | Actual failed letters, exact-question retry, one accepted quest pays 60 acorns | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 06 | Independent attic/pedestal, all three heroes/four-angle sockets, four wearables, wooden trays, preview/undo, actual purchase/equip/unequip | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 07 | Chosen hero, real week duration, first outcomes at three cognitive levels, paged wrong-question groups | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 08 | Fresh matching parent session before Fast-track; failed save keeps prior setting; local audio/reduced-motion preferences | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 18 | Owning gameplay scene/input paused; three volume sliders, reduced motion, resume, confirmed exit | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 20B | Nonblocking courier + local/sync/done states from actual queue/API/network | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 20C | Speaker-off indicator; canonical Nene quiet-help and static hand hint after 3s; required-asset safe retry | Accepted by Founder 01/10/2026; prior source/headless evidence retained |
| 20D | Corner key notice, parent recovery modal; cancel/renew resumes paused child and retains ledger | Accepted by Founder 01/10/2026; prior source/headless evidence retained |

Canonical reuse: 08 toggle track/knob/speaker/motion leaf reused by 18; attic context reused by 06/07/08; avatar card/nameplate, forest clearing, buttons, math symbols, reward icons and Nene reused by IDs. Hero `encourage` also supplies gentle try-again and 04B; `closet_turn` left/right supplies map look, `jump_land` supplies map/03B hops. Nine deferred identities have no generated runtime action pack. Standalone envelope variants are unused; 20B reuses the letter-tray frame. Audio on/off now share one canonical two-state atlas across 08/18/20C. Production alpha metadata was inspected; RGB outside silhouettes is transparent.

PWA: production revision cache stores shell, bundled game/seed code and licensed local fonts. Entering 02 warms reusable production art plus selected hero actions; never bulk-load all art during 00C. `offlinePack.ready` is true only when all requested files are cached. APIs/auth remain network-only. Full ten-level offline travel needs the warm pack completed while online; missing required art keeps its safe retry screen. Guest and offline attempts persist through IndexedDB + localStorage; acknowledged events remain in history, unacknowledged events remain queued.

OAuth: a valid refreshed session resumes the paused scene without navigation. Starting Google OAuth navigates to the provider; this retains the local profile, awards and event queue, then callback hydration resumes sync. This provider step is not an in-canvas Google login. No real OAuth/Neon/Cloud TTS success is claimed until configured. Existing runtime voice uses Web Speech and static visual help; recorded MP3 delivery is still pending its key.

| Device review | State | What Founder checks |
|---|---|---|
| Phone landscape 667×375 / 932×430 | Manual pending | Readability/hitboxes, no overlap, drag/tap, book/closet fit, menu sliders |
| Phone portrait | Manual pending | Orientation guard; rotate restores ongoing session |
| Tablet landscape | Manual pending | Full flow, chosen hero, reduced motion, page/pose transitions |
| Desktop 1366×768 / 1920×1080 | Manual pending | Mouse/keyboard, all ten levels, wrong-only retry, rewards once |

Regression entry is `http://localhost:5174/`; map has all new family destinations. Dev links 05/06/07/08 are convenient; game deep links retain actual prerequisites. Configure `.env`, migrate and verify the real parent/owned-child lifecycle after visual review; run `pnpm typecheck`, `pnpm build:game`, `pnpm check:phase1`. Phase 3 continues reusing these canonical IDs under the existing shared-asset workflow after this gate is accepted.

**00A visual feedback — 01/10/2026:** Founder yêu cầu bảng/nút nhỏ lại và lâu đài dễ thấy. Reuse toàn bộ asset hiện có, không có gap generation. Bảng 720×400 → 576×320, y210 →170, chữ/word-wrap chỉnh theo bảng. BẮT ĐẦU 380×255 →304×204, nhích xuống y=0.86h; hitbox 304×160 giữ rộng. Lâu đài 0.23w →0.34w (cap 0.68h), giữ tỉ lệ và chân tại endpoint (0.56w,0.735h). Create/resize dùng chung layout constants; tách lâu đài khỏi nút che phía trước. Typecheck/build kiểm tra; visual acceptance chờ Founder manual xem, không tự mở browser.

**Founder correction 01/10/2026 — roster/requirements:** card hồ sơ chừa khoảng trống cho tiêu đề, tên và tiến trình; Back/“Bạn đã lưu” từ Tạo mới quay về roster với `newProfile:false`, không thay dữ liệu. Path không có bảng/nút Chơi/Chơi mới/Luyện tiếp; chạm node mở vào gameplay sau hop. Khung yêu cầu dùng chung nằm trong 03–03G, bật/tắt live. Chơi lại tạo bài luyện mới chỉ sau hoàn thành; retry câu sai giữ nguyên seed, làm lại đúng được thưởng 5 hạt sồi động viên sự chăm chỉ của bé. Phase 3 kế thừa. Không có asset gap mới; pending Founder manual review tại [game](http://localhost:5174/).

Kiểm chứng correction: `pnpm typecheck`, `pnpm check:phase1`, `pnpm build:game` và `git diff --check` PASS; game server HTTP 200. Headless đã kiểm Back không đổi roster, direct-entry sau hop, replay seed mới sau completion, requirements toggle live. Bố cục thực tế chờ Founder manual QA, không tự mở browser.

**03F Chơi lại — asset gap fix 01/10/2026:** ô đen viền xanh do generator random tam giác/chữ nhật nhưng trước đó chỉ có socket tròn/vuông. Đã tạo hai PNG alpha `socket_triangle`, `socket_rectangle` bằng built-in image_gen, lưu chung ở `apps/game/public/assets/shared/props/puzzle/` với exact prompt sidecar; cập nhật hai manifests, preload cả bốn sockets, căn kích thước socket/token trong cánh cổng và sau resize. Headless kiểm cold preload/file/render cho 10 gameplay practice scenes và cả 6 cặp/12 thứ tự puzzle. Phase 3 reuse family. Founder manual visual QA tại localhost:5174 vẫn pending.

Kiểm chứng asset replay fix: typecheck, toàn bộ `check:phase1`, game build và whitespace check PASS; hai PNG mới trả HTTP 200 trên server review. Không mở browser; Founder nghiệm thu hình thực tế.

Founder tinh chỉnh roster 01/10/2026: hạ chân actor trong card từ y510 xuống y535 (25px game coordinates), giữ chiều cao 245px để tóc cách mép trên và chân vẫn cách tên. Áp dụng mọi model/hồ sơ và khi redraw/resize; reuse asset, không art gap mới. Chờ Founder manual visual QA.

Founder tinh chỉnh 03 counter 01/10/2026: glyph đếm neo y282, giữa phần thân gỗ của bảng y270 (dây/lá làm tâm texture cao hơn tâm thân bảng). Áp dụng lúc khởi tạo, mỗi lần đếm và resize, không chỉ số 0. Reuse canonical number_glyphs/wooden_sign, không asset gap mới; visual chờ Founder xem.

Founder tinh chỉnh rectangle fit 01/10/2026: khối chữ nhật khi ghép dùng kích thước 174×49px theo lòng ổ thay vì scale chỉ theo chiều cao; hình ở khay dùng cùng tỉ lệ. Tween snap giữ riêng scaleX/scaleY, filled redraw/resize reuse cùng helper. Không tạo asset mới; visual chờ Founder xem.

**Founder correction 01/10/2026 — 03A/03C và completion feedback:** cân 03C (nf004/nf007, campaign/practice) bắt đầu ngang; sai không nghiêng, đúng mới nghiêng về bên lớn hơn, dấu bằng giữ ngang. 03A giảm rổ chính 260→190px, tăng quả trong rổ 62→84px; nhận drag release trong toàn thân rổ 360×210 thay vì radius50 quanh quả, operand phép tính vẫn giữ nhưng bỏ mọi running subtotal dưới rổ. Phép trừ dùng rổ nhỏ cạnh tay thỏ để nhận cà rốt, không đặt dưới chân; redraw/resize giữ lượng đã di chuyển. Reuse canonical props/actors, không asset gap mới.

03–03G dùng completion gate: chờ các tween hữu hạn của phản hồi kết thúc, tối thiểu 900ms hiển thị phản hồi và thêm 500ms giữ kết quả; reduced motion giữ kết quả 600+200ms không cần đợi tween. Các vòng idle không chặn gate. 03B đợi cả chuỗi nhảy/đáp/dust, 03E đợi FX, 03G đợi log/badge; 03F đợi token settle rồi mở cổng, 03D chỉ mở nút replay sau feedback. Pause giữ nguyên timer/tween; resize trong feedback không hủy tween gây chuyển sớm; bật reduced motion gỡ việc chờ motion an toàn. Không thay đổi score/reward/retry/seed hay chosenAvatarId. Visual acceptance chờ Founder manual QA.

Validation completion/basket/scale correction: `pnpm typecheck`, `pnpm check:phase1`, `pnpm build:game`, whitespace check PASS; thêm regression neutral/wrong tilt, finite callback + hold trước navigation, thả ở mép rổ, không subtotal, resize/reduced-motion/shutdown. Sau static reduced-motion gate adjustment, targeted puzzle checks PASS. Server HTTP 200 tại localhost:5174. Visual pending Founder; không browser automation.

**Regression 03B — 02/10/2026:** Sửa mất Nene khi nhảy trên dãy dài: đổi pose giữ parent/tọa độ trong stream container, cả khi hint/answer. Game typecheck và lesson-loop (12 phiến đá cuộn) PASS; Founder manual visual QA pending, không đổi nghiệm thu Phase 1.

**Game analytics (03/10/2026):** the Phaser client sends one GA4 `game_visit` event on app launch when `VITE_GA_MEASUREMENT_ID` is configured. It sends no screen/gameplay events, profile/name, answers, level IDs, or query strings. Google Signals/ad personalization stay off. Preview sandboxes do not send analytics. Disclose GA and standard browser/device signals in the public privacy notice before production use; local/Vercel setup is documented in the root setup guide.

## Mobile shell sau nghiệm thu baseline — 04/10/2026

Theo [plan đã duyệt và bàn giao](../mobile-fullscreen-review-2026-10-04.md#12-bàn-giao-implementation--04102026), đã nối fullscreen từ Chơi, helper Canvas tùy chọn ở00A/08/18 và viewport safe area. Không mời cài trước chơi. Source implemented-awaiting-Founder-QA; kiểm device/OAuth/Home Screen pending, không mở lại nghiệm thu art/gameplay khác.

**00A phản hồi cỡ chữ 04/10/2026:** Tăng bảng lên tối đa 1200×720 (94% rộng/90% cao viewport), mở rộng cột chữ 64%, tăng cỡ tiêu đề/nội dung/email và giảm khoảng trống giữa đoạn. Vùng chữ từ −29% đến +40% chiều cao bảng; vẫn đo để giữ trong mặt gỗ khi resize. Typecheck và Founder manual QA được báo riêng; ảnh gameplay gallery không bị ảnh hưởng.

**Sửa vùng chứa chữ 04/10/2026:** About tác giả dành cột chữ 54% rộng bảng, tâm +16%, chừa khoảng cách với actor. MobileDisplayHelpScene dành vùng giấy bên trong (80% rộng, padding dọc 18%), tách header/icon/body/note/buttons và đo body sau wrap để không đè footer/viền. Áp dụng hai trang và message state/resize. Quy tắc được thêm AGENTS/router/game-ui-ux; Founder manual QA pending, không ảnh hưởng gameplay gallery.

**Feedback đọc chữ 04/10/2026:** About dịch cột chữ từ +16% về +13% chiều rộng bảng, giữ cỡ chữ. Hướng dẫn bỏ scale giảm chữ theo độ dài, giữ body 38px landscape/44px portrait giữa các state; mở vùng giấy lên 82%, chỉnh header/icon/footer và rút gọn hướng dẫn Safari giữ đủ ý. Founder manual QA pending.

**Mobile fullscreen — sửa 04/10/2026:** Trang trợ giúp giữ nút TOÀN MÀN HÌNH khi chưa fullscreen/standalone, kể cả Safari thiếu API. Máy hỗ trợ gọi API trực tiếp trong pointerup; iPhone không hỗ trợ chuyển sang hướng dẫn Thêm vào Màn hình chính và nói rõ giới hạn. Đã fullscreen/standalone vẫn có Sao chép link. Không đổi ENV, key hay cấu hình local/Vercel; Founder kiểm Safari iPhone thật pending.


## 03B — Đá sỏi nhiều ô trống (05/10/2026)

Admin chọn nhiều vị trí “?” trong mẫu `number-line`: ít nhất 1, tối đa tổng số đá trừ 1 (dãy 2–20 số liên tiếp, 0–99). Bé ghép từ trái sang phải; mỗi ô có bộ 3 đáp án, đúng thì giữ số đã ghép và nhân vật nhảy tới trước ô tiếp theo, đủ ô mới kết thúc. Dãy ngắn căn giữa màn; dãy dài giữ kéo/cuộn và tự đưa ô đang làm vào vùng nhìn. Chơi lại version2 giữ số ô trống và thay số/vị trí theo seed; retry giữ ID của từng ô. Mẫu một ô cũ giữ ID `:answer` và đáp án đã cấu hình. Reuse `number_stone`, `forest_stream`, glyph và action của `chosenAvatarId`; không thêm asset hoặc ENV.

Runtime `phase3-v22-multi-stone`; source fingerprint làm mất hiệu lực ảnh gallery cũ, mẫu trực tiếp bị ảnh hưởng `number-line`. Giữ batch/resume/repair/retention. Chưa mở browser/capture/upload ảnh thật: Founder manual QA và WebP mới pending; dùng **Thử lại ảnh** trên card hoặc **Tạo lại toàn bộ ảnh** trong Admin.

Kiểm tra lượt 05/10: `pnpm typecheck`, `pnpm build:game`, `pnpm check:template-gallery` và `pnpm --filter @math-for-kids/web exec tsx ../../scripts/check-number-line.ts` PASS. Kiểm tra mới bao phủ 1/2/3/19 ô thiếu, save/edit roundtrip, trả lời sai giữ ô hiện tại, retry từng ID, 40 seed mỗi cấu hình, biên 0/99 và legacy `nf_008:answer`. `check-practice.cjs` bị chặn tại VM harness thiếu `structuredClone`; `check:teacher-forms` dừng ở assertion A06 (7 != 9), ngoài number-line. Không sửa các phần đó trong task này.

File gameplay/model: `apps/game/src/scenes/NumberLineScene.ts`, `apps/game/src/scenes/LessonScene.ts` (cho subclass truy cập busy guard), `apps/game/src/models/lessonSession.ts`. Shared: `packages/shared-types/src/content-runtime.ts`, `practice.ts`. Admin: `apps/web/src/lib/game-builder.ts`, `apps/web/src/components/admin/legacy-teacher-fields.tsx`. Regression: `scripts/check-number-line.ts`. Docs đồng bộ: root `README.md`, `SETUP_AND_DEPLOYMENT.md`, `.env.example` (chỉ append comment không đọc ENV), README Phase1, `03-client-ui-animation.md`, sidecar03B và contract gallery. Founder QA Canvas/mobile/drag/tap/reduced motion/WebP mới pending.

## 04 — mừng vượt Rừng lần đầu, 05/10/2026

Sau thưởng nf_010, popup Thần Rừng vỗ tay chúc mừng vượt Rừng Số Học, kêu gọi khám phá Vương Quốc Lớp1; nút Về bản đồ thế giới xem Làng Phép Cộng mở theo tiến độ. Reuse Victory reward, không đổi thưởng/10 rounds. Popup chỉ first clear của từng bé, replay/preview/resize không lặp. Contract shared Phase1/3: [island-clear-celebration.md](../phase-03-grade1-expansion/island-clear-celebration.md). Actual Canvas/audio QA pending.

## 08 / 00B — Đăng xuất và đổi Google 05/10/2026

Founder yêu cầu bổ sung đường đăng xuất/đăng nhập Google khác. Đã triển khai Cài đặt → ĐĂNG XUẤT → 00B → Google chọn account; không gộp gia đình, không xóa hồ sơ/queue. Reuse canonical panel/buttons/hero, không sửa game Admin. Xem [handoff và kiểm thử](../../reports/family-account-switch-2026-10-05.md). Implementation kiểm bằng regression/typecheck; logout/cookie thật, bố cục mobile và ảnh gallery theo fingerprint mới chờ Founder manual QA. Không thay acceptance baseline/đảo.

## iPhone 12: quay lại chọn bạn / vùng màn hình — 05/10/2026

Founder báo quay từ bản đồ về danh sách bạn đã lưu bị đơ. Source có resize handler gọi scene.restart cho mỗi resize, trong khi viewport Safari có thể phát nhiều resize/scroll và ScaleManager.refresh. Đã bỏ restart ở nhánh roster, giữ nguyên sprites trong một container và chỉ cập nhật nền, vị trí nút đóng chuẩn và dịch roster theo tâm khi logical width thay đổi. Không preload/copy snapshot/restart vì resize, không đổi profiles/rewards/Admin content. Regression phát300 resize và width1920→2240→1920 kiểm không restart/không thay container. Đây là khắc phục nguy cơ có evidence source; chưa chứng minh toàn bộ nguyên nhân máy đơ trên iPhone thật.

Full màn hình: game hiện FIT trong vùng visualViewport trừ safe-area để tránh notch/home gesture. Thanh Safari và khoảng trống do tỉ lệ Canvas là hai việc khác nhau; chưa có ảnh mobile/version iOS để xác nhận phần Founder gặp. Manifest/meta đã hỗ trợ Home Screen web app; iPhone mở Safari → Chia sẻ → Thêm vào Màn hình chính → bật Mở dưới dạng ứng dụng web nếu có → mở icon và xoay ngang. Nút MỞ RỘNG MÀN HÌNH hiện có hướng dẫn này. Không ép fullscreen API khi không được browser hỗ trợ, không bỏ safe-area hoặc stretch/crop game tùy tiện. [Apple hướng dẫn](https://support.apple.com/en-lamr/guide/iphone/iphea86e5236/ios). Không sửa scale chung trong lượt này khi thiếu ảnh actual; kiểm thử mobile display capability/viewport hiện có, Founder thực tế pending.

Founder QA: back từ path/overview→danh sách bạn, lặp10 lần, chạm Chơi tiếp/Thêm bạn, xoay và ẩn/hiện thanh Safari; đối chiếu mở Safari vs Home Screen. Nếu còn đơ, cần trace/tình trạng tab trên thiết bị; không kết luận test mock đã sửa toàn bộ máy. Game typecheck/character-selection/mobile-display/gallery kiểm bằng script, ảnh gallery thật pending theo fingerprint source mới. Không ENV mới, không migration, không Git/deploy.

### iPhone12 PWA — bản sửa sau khi Founder làm rõ05/10/2026

Founder đã dùng PWA; viền đen còn xuất hiện và đơ sau chơi lâu→quay chọn bạn. Đã thêm full-bleed visualViewport cho PWA ngang (Safari tab/portrait giữ safe-area cũ), preload roster theo avatar đã lưu và trim unused textures trước preload với explicit keep keys. Giữ FIT/asset identity/dữ liệu; kiểm typecheck, character/mobile/performance/gallery PASS; actual iPhone memory/FPS/nút quanh notch và gallery QA pending. Chi tiết tại `docs/reports/iphone12-character-return-2026-10-05.md`. Không ENV/key/schema/dependency mới; deploy Game cùng source hiện tại, Web/config local/Vercel giữ nguyên. Không claim bản production đã đổi khi chưa deploy.
