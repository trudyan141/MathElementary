> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3.2 — Client UI, Interaction, and Animation Contract

> 05/10/2026 — Runtime av_008/av_015 quay hai bánh sprite rời trong mỗi lượt xe đi; av_009 thỏ carry-tray mang hai khay lần lượt trước tương tác, không lặp intro sau sai/resize; av_014/av_016 đặt nơ canonical; av_018 mở hai cánh sau tổng cuối. Motion hữu hạn, reduced motion vào trạng thái tĩnh. Model/typecheck đã kiểm; Canvas/mobile/audio pending. Chi tiết và asset family ở bàn giao hiện hành.

> **Cập nhật runtime Cộng12 trạm04/10/2026:** đã nối source theo yêu cầu làm toàn gói. Xem [bàn giao hiện hành](addition-village-runtime-handoff-2026-10-04.md), shared registry và prompt sidecar cạnh từng PNG; các draft/rejected bên dưới giữ lịch sử. Founder Canvas/art QA và gallery mới pending, không art-approved.

## Asset/action hiện tại av_005 — 04/10/2026

Founder xác nhận theo mô tả12 trạm mới. Mẫu đầu Giỏ quà của thỏ: reuse nền/giỏ/táo/UI/selected avatar/Nene; chuẩn bị `orchard_supply_tray` và `white_rabbit_orchard_actions` trước code. Thỏ có pose idle nhìn giỏ, blink, đưa tay nhận, vui ôm quanh giỏ runtime rời. Idle/blink không chặn input; đúng chuyển receive→happy hữu hạn, reduced motion giữ pose cuối; sai giữ vật thể và trả thẻ, không lộ số cần thêm. Frame/baseline đo từ output, không giả định sheet đạt đều. Chưa nối runtime/QA. Bài hai chuyến av_015/016/018 theo bản12 trạm: điền tổng sau từng chuyến và giữ đồ vật xuyên bước; compiler dang dở không thay contract này.

## Cập nhật review 02/10/2026 — áp dụng cho package này

**Chốt mục tiêu theo Founder 04/10/2026:** Trò chơi bổ trợ bé học toán và tạo hứng thú; không bắt buộc phủ toàn bộ kiến thức lớp 1. Scope hiện hành là 110 map nodes trên sáu vùng (17 Rừng giữ nguyên +93 mới), ưu tiên bài đúng toán, vừa sức, dễ chơi và vui. Không thêm mechanic chỉ để lấp khoảng trống SGK; chỉ xác minh nội dung được dùng và dẫn nguồn được nêu. Founder yêu cầu làm từng đảo trọn gói từ Làng Phép Cộng, gồm map/path và mô tả animation khi đảo được mở lần đầu. Các trạng thái QA chưa làm vẫn phải ghi pending.

Đọc [implementation-plan.md](implementation-plan.md), [curriculum-level-map.md](curriculum-level-map.md), [screen-inventory.md](screen-inventory.md), [mechanic-contracts.md](mechanic-contracts.md), [content-admin-integration.md](content-admin-integration.md), [asset-reuse-matrix.md](asset-reuse-matrix.md) và [verification-and-release.md](verification-and-release.md) theo deliverable. Đây là draft review, không approval. 64 dòng/54 concept đã có, nhưng nội dung được chọn/thứ tự chơi/candidate mechanics chưa duyệt; 03.1 chưa complete.

Baseline thực tế: 3 avatar MVP selectable, 9 khóa; action coverage cho selectable set, không tự mở 12. Phone game landscape, portrait là rotate hint/continuity; không generate gameplay portrait mới. autoHints OFF, requirements ON độc lập; voice 3s chỉ khi hints ON; audio default browser theo Founder 02/10, AUDIO-001 OPEN. 03D practice-only, nf_009→03E. 03M đã có gameplay layout riêng. Mọi cảnh mở đảo mới cần storyboard theo đảo; reveal chỉ chạy theo region eligibility/event được duyệt, không mặc định hoàn thành Rừng hay tự mở khóa tất cả. Bản in trước 2026 có thể được áp dụng theo thông báo NXB; xác minh đúng source/bài/trang, không fabricate.

## Founder review contract — 01/10/2026 (Phase 1/3)

Áp dụng [plan implementation](../phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026): tối đa 3 slot tiến trình độc lập theo childId; 3 model MVP không đổi; guest localStorage/Google owned DB roster. Hints hand/flash/idle voice mặc định OFF, requirements mặc định ON và hai toggle độc lập. Chạm node → hop → vào gameplay trực tiếp; khung yêu cầu nằm trong gameplay, không nút Chơi/Chơi mới trên path. Chơi lại chỉ xuất hiện sau hoàn thành, tạo biến thể client deterministic theo template constraints, descriptor version/seed lưu theo slot, retry tái dựng cùng đề. Practice không cấp currency/star/unlock/quest, history riêng. Các template Phase 3 phải có generator/validator phiên bản rõ và kiểm chứng range/solvable/answer/prompt/prop trước khi mở Chơi mới; không dùng LLM runtime. Reuse canonical `math_kingdom`, `wardrobe_navigation`, `pause_gear`, `level_requirements_frame` nếu cùng context. Từng screen gap → generate/review → code/run → Founder QA. Build/headless không thay visual/Neon integration.


## Purpose and authority

This is the Phase 3 counterpart to [`Phase 1 03-client-ui-animation.md`](../phase-01-mvp-client/03-client-ui-animation.md). It defines how Phase 3 game screens, reusable components, interaction states, and animation must behave before mockup, asset, and implementation work proceeds.

Read this after the Phase 3.1 outputs in [`01-screen-delta-mockups.md`](01-screen-delta-mockups.md) are accepted. `docs/FULL_SCREEN_FLOW.md` owns screen IDs and navigation; `screen-inventory.md` owns each Phase 3 reuse/change/new decision; the approved 64-row curriculum map owns learning tasks and mechanics. This file owns motion, interaction, actor-state, and animation-asset requirements. If those sources conflict, resolve the conflict in the owning document before downstream work.

This contract applies to the child/family Phaser client. Admin CMS screens keep their existing web interaction conventions; an embedded Admin preview must render the same game animation contract as child play.

## Non-negotiable animation rules

Follow [shared workflow](../shared-asset-screen-workflow.md): inventory all consumers before generation, reuse canonical IDs/files across Phase 1/3, and deliver gap assets/review/code/Founder QA per screen. Mockup inconsistencies never override approved actor/frame/UI/prop/background families.

- Do not treat a level as a unique screen. Reuse one mechanic layout and its components across level data; parameterize questions, answers, values, region art, rewards, and progress.
- A screen mockup is a layout/style reference only. Never crop, slice, trace, or translate a flattened mockup to fake an animated actor, prop, or interface.
- Separate the scene background, parallax/environment layers, actors, gameplay objects, controls, labels, feedback, and particles. Any independently animated or interactive foreground element must be a distinct approved asset, sprite/frame, rig, or code-rendered component.
- Use sprite/rig pose changes for character actions. Never call a static full-character image “animated” by shaking, rotating, or scaling the whole image. Use tweens for suitable component motion and actual data state changes.
- All content remains dynamic: question text, numbers, answers, labels, quantities, stars, scores, progress, and dates are runtime data, never baked into art.
- Desktop mouse hover and pointer-near responses are optional enhancements. Every important action has equivalent touch feedback and is usable without hover. Respect keyboard focus where a control can receive it.
- Motion is brief, readable, non-punitive, and consistent with the Chibi Storybook art direction. Avoid persistent glow borders, constant pulsing, excessive shake, rapid flashes, and decorative movement that competes with the math task.
- `prefers-reduced-motion` and the in-game reduced-motion setting must replace large movement/particles with short fades, static state changes, or other low-motion cues. Mute/audio fallback must not block an action or state transition.

## Required motion record

For every animated component/state in `screen-inventory.md` or the Phase 3 animation matrix, record:

| Field | Required value |
|---|---|
| Screen/state and component ID | Stable IDs from Full Screen Flow/screen inventory; do not invent a page per level |
| Trigger/input | Entry, idle timer, pointer-near, hover/focus, press/touch, drag, answer validation, completion, pause/resume, unlock, or exit |
| From → to | Named visual/interaction states and exact state change |
| Runtime method | Sprite/atlas animation key, rig pose, Phaser tween, particle, or static state; identify the owner scene/component |
| Timing | Duration, easing, delay/stagger, repeat/yoyo, and stop/cleanup condition; use a documented reusable preset when shared |
| Data relationship | Which validated game value/state drives it; math-affecting movement must not be decorative-only |
| Asset mapping | Approved existing asset ID or required new asset ID/prompt; name frame/pose/pivot/anchor where relevant |
| Input equivalence | Mouse, keyboard focus if relevant, and touch feedback; specify what replaces hover on mobile |
| Accessibility/responsive | Reduced-motion equivalent, minimum readable size, safe area and portrait/landscape behavior |
| Review evidence | Mockup/sidecar, runtime scene, and acceptance state to inspect |

Do not hand off prose such as “make it lively.” Every motion row must resolve to an asset or an explicit runtime component behavior and have a trigger, completion, interruption, and reduced-motion rule.

## Shared motion presets

Use these as initial tuning values for Phase 3. Keep a shared preset/key so all regions feel like one game; tune against actual Phaser 4.2.1 runtime and Founder visual review. A mechanic may override a value only when its motion needs different timing for clear math feedback.

| Preset/key | Initial timing and behavior |
|---|---|
| `ui.hover` / `ui.focus` | 120–160 ms ease to a small local lift/scale or material change; return over 140–180 ms. No layout shift or detached text. Focus remains visibly identifiable without pulsing. |
| `ui.press` | 70–100 ms press-down, 110–150 ms release/settle. Touch uses the same short tactile response on pointer down/up. |
| `object.dragLift` / `object.return` | 90–130 ms lift/scale on drag start; invalid return 170–240 ms with a soft ease. Pointer position controls the dragged object while held. |
| `object.snap` | 140–210 ms to the validated target, slight settle only; never animate a wrong placement into the target. |
| `count.change` | 180–260 ms number transition per accepted count; spoken audio remains interruptible and does not delay the next tap. |
| `avatar.jumpStep` | 70–110 ms anticipation + 180–280 ms jump/landing, then 80–130 ms settle. Position/value updates only at the validated landing event. |
| `correct.confirm` | 140–220 ms squash/snap + 180–300 ms settle; particle burst, if approved, lasts at most 450 ms and does not obscure the answer. |
| `incorrect.return` | 160–240 ms gentle return/reversal; optional local hint lasts 250–450 ms, then stops. No repeated shake loop. |
| `region.unlock` | One-shot reveal of 350–550 ms, with badge/landmark transition tied to saved unlock state; do not replay after reload. |
| `reward.reveal` | Reveal stars/badges one at a time with 120–180 ms stagger; actor celebration lasts about 500–850 ms then settles to idle. |
| `scene.transition` | 180–280 ms fade or approved storybook transition; cancel/finish cleanly if interrupted by pause or navigation. |
| `environment.ambient` | Slow non-interactive loop, typically 4–12 s per cycle with low displacement/contrast; pause with the scene and reduce or stop when reduced motion is enabled. |

These are maximum/starting windows, not a demand to animate every control. Prefer a still state when motion adds no feedback or clarity.

## Shared component and transition contracts

| Component family | Required behavior |
|---|---|
| Initial loading `00C` | Inherit Phase 1 minimal bootstrap pack, true progress→ready→00A, cache/failure/retry/profile handling and reduced-motion. Reuse Nene/UI/background families; new region pack loading uses the same component without hardcoded sample avatar or whole-phase preload. |
| Region landmark and availability | Locked landmarks are inert in Phase 1. In Phase 3, an eligible region changes from locked to available/current/completed using the approved progression event; reveal with a short opacity/scale settle or approved sprite state. Do not show hover affordance before availability. Never encode progression by permanently replacing the source art. |
| Level path nodes | Locked, available, current and completed are data-bound states of one common node component. Boss is not a separate node skin/state: an independent small flag is attached only when the normalized level record has `isBoss: true`. Current node may get a quiet attention cue; completed node displays its earned state; locked nodes stay inert. Pointer/focus/touch feedback affects only that node component, with no layout shift. Selecting an available node confirms selection, moves the chosen avatar/token to the node if storyboarded, then transitions to its gameplay scene. |
| Region path/environment | Reuse shared node/interaction components with region-specific route geometry and hop spacing; use repeatable path segments, generating one node per ordered level record and extending/scrolling for any catalog length. Keep the route readable across segment joins; use virtualized/offscreen rendering for very long catalogs if needed. Swap region environment/art by region data. Ambient parallax, water, wind, foliage, or weather is slow, low contrast, pausable, and reduced-motion aware. Do not animate decorative layers over question/answer hit areas. |
| Nene and chosen child avatar | Preserve the selected avatar ID and approved character identity across all regions. Actors may idle/blink/gesture/encourage/celebrate where storyboarded. Generate a missing pose/frame/rig state from the approved actor model; do not substitute a different avatar or fake a pose with the flattened mockup. |
| Shared controls | Hover/focus raises or compresses the button slightly without separating it from its frame; press/touch gives a quick down/up tactile response; disabled controls remain still and visibly unavailable. Touch uses pointer-down/up feedback without requiring hover. Labels stay centered inside the component at all supported sizes. |
| Correct / try-again feedback | Correct: brief squash-and-stretch or snap, positive audio if enabled, and a small controlled particle/reward cue. Incorrect: gently reverse/return the invalid object, show a visual hint, preserve the child's progress, and avoid punitive red X/buzzer. Correctness comes from deterministic validation, not animation completion. |
| Scene transitions | Use short, consistent fades, wipes through a storybook prop, or avatar/path movement where the storyboard names it. Stop loops, tweens, timers, input listeners, and emitters on scene shutdown; restore the prior scene state on pause/resume. |
| Results and rewards | Reveal stars/badges in a short ordered sequence; actors use a distinct happy pose/animation; controls become available after the reveal or at an explicit storyboard time. Reduced motion shows the final earned state immediately or with a short fade. Reward amounts come from validated attempt data. |

## Phase 3 screen and mechanic animation storyboard

The rows below are the minimum motion scope. Phase 3.1 may record a mechanic as `reuse`, `change`, or `new`; implement only the approved outcome. If an existing Phase 1 storyboard already specifies the same interaction, inherit it and add only Phase 3 region/data differences. Source already contains gameplay renderers for `03H–03M`; map integration and island-specific QA remain open. Specific textbook citations still require verification.

| Screen/mechanic | Entry / idle | Player input and response | Success / retry / exit |
|---|---|---|---|
| `02 / world-overview` | Show exactly the region landmarks for the grade, never level nodes/path. Use restrained ambient cloud/environment drift; chosen avatar and Nene idle (breath/blink), with a brief glance/wave when pointer approaches. Locked landmarks remain still and visually locked, with no hover, pulse, glow, or click affordance. | Only an eligible region gets a small local hover/focus/touch response that does not shift the background or neighboring landmarks. Selecting it animates the avatar/Nene through its gate (or a short transition) and opens that region's separate path view; this view cannot open a level blueprint. | Back from path returns to overview. Newly eligible regions may get one subdued unlock reveal; completed state gets its earned badge. Reduced-motion and touch equivalents are required. |
| `02 / newly available region reveal` | Start from an actual region eligibility event; show the existing six-landmark overview and the newly available landmark, without showing level nodes yet. Use the selected child avatar. | Each new island gets its own brief themed reveal from the Founder review plan (Addition: village gate/lights; Subtraction: stepping-stone crossing; Shapes: pieces fit the city gate; Measurement: anchored path/ruler cue; Time: clock tower/castle gate). Then transition into that island's separate path. Keep map geometry stable and do not imply an unapproved unlock rule. | Record reveal completion so reload/sync does not replay it as a new reward. Reduced-motion goes directly to the final available state; touch can skip after the state change is recorded. Reuse the reveal component where possible and supply only island-specific art/motion deltas. |
| `02 / Addition unlock — current Founder direction 04/10/2026` | Eligibility is all 18 current Forest placements (`nf_018` and `nf_010` included); admin fast-track continues to bypass for test profiles. | On the next overview, color the canonical Addition landmark, briefly bloom its local glow/sparkle (620–780 ms), play the soft three-note Addition chime and a short Vietnamese Nene invitation. Then enter the separate Addition path on tap. The overview landmark order is Forest, Addition, Subtraction across row one. | Persist the one-shot reveal per child before motion/audio; use reduced-motion final state; leave all other locked regions inert. This is the approved progression for the first new island only. Implementation details and review steps: [Addition delivery](addition-village-delivery.md). |
| `02 / region-level-path?regionId=...` | After region entry, draw a separate scrollable route from that region's ordered level data; repeat trail segments as needed, with no fixed node count or endpoint. Chosen avatar/Nene idle near the current node. Only the current/available node may use a very subtle slow cue; locked nodes remain inert. Boss appears as a small flag on a normal node only when its record has `isBoss: true`. | Available-node hover/focus/touch lifts or compresses the node locally without moving other nodes. Selecting an unlocked level animates the avatar/token in a short step/hop to that exact node, then opens its mapped mechanic. Scroll/pan must not misfire a selection; preserve position and smoothly follow/reveal a selected node. Controls such as mailbox/backpack/avatar have separate local feedback, independent of the route. | Returning from play updates saved progress and returns to the same region path/position; boss marker follows its data record. Back returns to world overview; no duplicate reward animation after reload/sync. Support reduced-motion and touch. |
| `03` Tap & Count | Countable objects have stable idle poses; Nene/avatar may glance toward the active group. | One touched object compresses once, is marked counted, and the displayed count steps to the new validated value with the Vietnamese spoken count if audio is available. Prevent double count from one pointer gesture. | Completion confirms the final count, then routes through the approved result flow. Wrong/repeated taps receive a gentle local cue without resetting correct objects. |
| `03A` Drag Objects | Source objects and target basket/area remain visually distinct. | Dragged item follows pointer/touch with stable anchor. Valid drop snaps into/out of the target and the grouped quantity/equation updates from blueprint data; invalid drop returns gently to origin. | Correct group completion triggers a short confirmation and enables next prompt; retry retains the same task. |
| `03B` Number Line | Current position and allowed direction are clear before movement. | Each accepted step moves the chosen avatar/token exactly one node, with a short anticipation/jump/landing and stone compression. Update position/value on landing, not on animation start. | Correct endpoint celebrates briefly; invalid direction/landing gives a kind hint and returns to the last valid node. |
| `03C` Compare Balance | Scale begins at the angle implied by the two actual quantities. | Adding/removing a piece changes the corresponding pan/see-saw angle based on validated quantity/weight mapping; dragged comparison sign snaps to a target only after release. No purely decorative “balance” that contradicts the numbers. | Correct relation settles at its true balance/tilt and gives a brief success cue; wrong sign returns gently and keeps objects in place. |
| `03D` Sort | Each sortable item is distinct and has a stable source slot. | Drag/reorder animates neighboring items into their new order; target slots snap when released. Support touch drag and clear selected-item state. | Correct order opens the path/bridge once; incorrect order shows the first needed comparison cue without shuffling already-correct items unnecessarily. |
| `03E` Missing Number | Empty slot and candidate number objects are visually distinct; equation values are data-driven. | Candidate follows pointer/touch and snaps into the blank slot; update the equation only after validation. | Correct placement completes the item/bridge state; wrong placement returns to the candidate tray with a gentle hint. |
| `03F` Puzzle Gate | Shape sockets and pieces use stable, mathematically accurate silhouettes. | Selected piece lifts slightly; valid placement magnetically aligns to socket and settles into it. Invalid placement returns to its source without rotating into a misleading shape. | Correct set opens the gate with a short environment transition. Keep each shape and target separately rendered. |
| `03G` Friendly Boss | Boss and obstacle use approved regional identity; boss welcomes and presents one review prompt at a time. | A correct answer visibly clears one obstacle segment and increments review progress; an incorrect answer makes the boss encourage/restate, never attack or punish. | When all required prompts validate, clear the path, celebrate, award the region badge once, then show approved `04`/region-complete route. Retry must not duplicate the badge. |
| `03H` Place Value & Number Grid — proposed | Show bundles of ten and single units separately; number-grid cells are data/config-driven. | Manipulating bundles/units or selecting the approved grid location changes the displayed composition/position directly. Use separate asset/frame states for bundles and counters; numbers remain live text. | Validate the composed value/grid position; correct state settles representation, incorrect state reverses only invalid action. Implement only if Phase 3.1 approves this mechanic/layout. |
| `03I` Length Measurement — proposed | Measurement object, tool and start/zero anchor are visible before action. | Estimate then align object/tool using exact pivot/scale; measurement value follows actual geometry/taught unit. Touch drag has a generous handle without obscuring the zero mark. | Correct endpoint/reading locks briefly at the true measure; incorrect alignment shows start/end hint and permits retry. Implement only if approved by Phase 3.1. |
| `03J` Clock — proposed | Clock hands start in a known data state; target time is runtime content. | Only approved hand(s) move around the exact center pivot and snap to valid positions. Render the target/selected time from data; do not animate incorrect intermediate states as correct. | Validate the resulting time after release; wrong hand position receives a subtle return/hint. Implement only if the mapped lesson requires this interaction. |
| `03K` Calendar — proposed | Weekday strip/grid shows only labels and date range approved by lesson mapping. | A selected day/date cell gives local pressed/selected feedback; reorder/navigation motion moves cells only when the specific task requires it. | Correct selection/order confirms the requested date/day; wrong choice gets a kind cue. Do not animate a calendar if the task is a simple static recognition item mapped to an existing template. |
| `03L` Solids & Spatial Relations — proposed | Show only approved solids and clear spatial reference objects. | Selection/lift/place updates the object position in a stable 2D composition; depth cues must not alter the solid's identity or obscure front/behind/left/right relationships. | Correct placement snaps into the requested position; wrong placement returns smoothly and highlights the relevant relation. Implement only if approved by Phase 3.1. |
| `04` Level victory / region complete | Use the Phase 1 victory component system and dynamic reward data. | Reveal earned stars/badge in order; actor animation uses a real celebrate/jump state. Primary and secondary buttons remain attached/aligned to their component frames. | Continue returns to the correct region path/next prerequisite. Replay after completion generates validated deterministic practice without campaign rewards; incorrect-question retry keeps the original version/seed. Region boss completion has its own badge reveal but may reuse the same layout. |
| `04B` Summary / retry | Settle into a calm report state with correct/incorrect counts and Mức 1/2/3 from attempt data. | Retry button includes only wrong questions; selecting it assembles a queue without editing the published blueprint. No-errors state has no misleading retry action. | Completion returns to the mapped level path and history. No scary/error animation for a low result. |
| `05` Remediation quest | Envelope/quest prop may have one arrival cue; then show the linked region/skill and sequence. | Use the approved mechanic component for each recorded incorrect question; animate only the selected object/action and keep question order/data from the retry queue. | Completion marks the remediation attempt and returns to summary/path; do not invent replacement questions or alter the source game. |
| `07` Adventure journal | Page opening/section switch uses a short paper/page motion or fade; progress graph/badges settle once from data. | Tab, page, filter, or region selection changes only the selected component. Avoid animated chart values that imply unsupported growth or mastery. | Retry action routes to recorded errors only. Offline/loading/empty variants settle into truthful data states. |

## Asset and mockup handoff

1. In Phase 3.1, map every approved screen/mechanic storyboard state to `animation_key`, a shared component preset, and asset IDs. Keep the screen inventory as the index; do not create one file per animation.
2. In Phase 3.3 mockups, annotate the states that materially change composition/affordance, initial/final pose, transition direction, mobile equivalent, and reduced-motion variant. Do not ask an image generator to output a fake animation strip unless the asset prompt calls for a discrete actor/effect asset.
3. In Phase 3.4 asset prompts, create only missing actor poses, sprite frames, region-specific animated props, or particle art. Reuse approved Nene/current selectable MVP avatar identity assets; record exact reference roles. Component motion that is well expressed as a Phaser tween should remain code, not trigger unnecessary image generation.
4. In Phase 3.5 review, audit every `animation_key` against asset ID/frame or the named runtime component and verify anchors/frame sizes, mobile readability, loop/stop rules, and reduced-motion behavior.
5. In Phase 3.6 implementation, preserve the approved contract. If implementation reveals a missing/contradictory motion requirement, update this file, relevant mockup sidecar, asset prompt/manifest, and screen inventory before changing behavior.

For each asset-backed motion, the sidecar/manifest must include screen IDs, region/level consumers, animation key, frame count or pose state, frame dimensions, anchor/pivot, loop/duration, input trigger, responsive consumers, prompt/reference provenance, and review status. Do not list a whole UI mockup as an asset.

## Skills to apply by task

Antigravity should invoke the project skill routing described in `phase-workflow-navigator`, then read only the skills that match the current task:

| Task | Required project/Phaser skills |
|---|---|
| Style, actor identity, new art/pose/sprite | `chibi-art-director`, `create-game-assets`; use `game-ui-ux` for diegetic controls/layout |
| Load/background/atlas/sprite component | `sprites-and-images`, `loading-assets` |
| Character sprite frames and animation states/events | `animations`, `sprites-and-images`; use `scenes` for transition/lifecycle ownership |
| Pointer-near, hover, focus, touch, drag/drop | `input-keyboard-mouse-touch`, `phaser-game-juice`; include equivalent mobile interaction |
| Button/component transitions, parallax, object motion | `tweens`, `sprites-and-images`, `phaser-game-juice` |
| Confetti/sparkle/environment particles | `particles`; only where a particle effect is approved by storyboard |
| Scene entry/exit, pause/resume, cleanup | `scenes`, `animations`, `tweens` |
| Phone/tablet/desktop and orientation changes | `scale-and-responsive`, `input-keyboard-mouse-touch` |

All Phaser code/examples must match pinned Phaser 4.2.1 in the repository. Do not add runtime dependencies or new community skills just to create motion; use existing project and Phaser skills first. If an exact art-generation capability is unavailable, list the missing asset/prompt and mark that animation blocked; do not substitute a mockup crop or static-image shake.

## Acceptance gate

Before the current screen enters Phase 3.6 (design contract is phase-wide; asset approval is screen-specific):

- Every approved Phase 3 client screen/state and mechanic has a storyboard row or an explicit inherited Phase 1 behavior reference.
- Every motion names its trigger, from/to state, runtime technique, data effect, completion/interruption, input equivalence, reduced-motion rule, and asset/component mapping.
- `03H–03L` are implemented only when screen inventory confirms them as `change` or `new`; rejected candidates have no production mockup or asset obligation.
- Mockup sidecars and asset manifest match this contract; no animation depends on cropping/transforming a full-screen mockup.
- Mouse, keyboard focus where relevant, and touch paths are defined; game remains usable without hover.
- Actor identity is stable for any currently selectable MVP avatar across the six regions; missing required poses are explicitly generated or rigged and reviewed.
- Region unlock/boss badge/reward events are idempotent; reload/offline replay cannot replay or duplicate earned progress incorrectly.
- Phone landscape plus portrait rotate-state, tablet, and desktop layouts keep text, hit areas, selected objects, and important animation within safe areas; reduced-motion and audio fallback are defined.
- Founder review accepts the complete animation contract before mockup generation; asset review then implementation/Founder manual QA repeat for each screen. Whole-phase coverage is checked at completion; no autonomous browser testing without explicit permission.

Founder feedback contract 01/10/2026: reuse Phase 1 completion gate; navigation/next question must await finite feedback callbacks plus visible result hold, never an arbitrary short timeout. Reduced motion skips motion but retains result hold; pause/resize must not strand the gate. Comparison scales start neutral and reveal tilt only after a correct choice. Basket drop areas cover the prop; no subtotal that reveals the answer. Canonical asset geometry and selected character remain shared.

## Implemented trial interaction delta — 04/10/2026

[Report3.B](reports/phase-3b-manual-handoff-2026-10-04.md) distinguishes actual motion from the earlier storyboard. H2 split now fades the generated tie120ms and spreads ten rods280ms; bind remains a state change (not a multi-frame rope wrap); clock snaps to exact-hour steps around fixed pivot; new task boards use shared correct/wrong feedback and result hold; bus passenger tap/drag moves260ms, helper step is immediate, bus departure waits for a correct answer's feedback. Shape/model/length/week provide drag and tap alternatives. Estimate locks its chosen number before revealing ruler and keeps the same object scale. Scene work maps persist manipulation state across redraw/resize. No claim of visual/mobile acceptance: these simplified trial motions are for Founder testing and subsequent tuning.

## Delta 03M sau Founder thử — 04/10/2026

[Trạm hai khu và xe tám cửa](03m-bus-stop-interaction.md) là contract hiện hành cho M1/M2/M3 và câu bus trong B10. Thay thế cách xếp NPC nhỏ trên kính/trả khách ra mép trái của bản 3.B đầu. Các contract khác giữ nguyên. Asset missing của lượt này: xe v3 mở tám cửa alpha và trạm gỗ v1; reuse NPC qua portrait frame, canonical UI/glyph/shape và avatar. Prompt sidecar đầy đủ nằm cạnh PNG trong shared registry. Chờ Founder Canvas/touch QA.

## Context animation/cast delta — 04/10/2026

Bus stop left / right-facing bus right; departure350ms after result onset then1150ms to right off-screen. Wheel dust:4 finite bursts ×2puffs,450ms fade each. Owned quiet synthesized engine pauses/resumes/stops with scene/audio preferences; reduced motion removes travel/dust/engine. Board/alight keeps260ms motion and persistent passenger skins; no generated walking cycle yet.

A02/S02 uses selected hero actual pose with280ms one-step hop,140ms up/down; commit work before tween, resize recovers position. J3 food on table and clocks attached to wooden rack; never wobble clocks/food indefinitely. Clock tick only on hour change, wood/paper/step cues quiet and finite.

[Five boss sheets](npc-island-cast.md) have4 genuine generated poses each; idle/blink loop is outside feedback gate, wrong→encourage/right→celebrate crossfade180ms, reduced motion static. Stable shared frame rect/foot anchor. Do not call translation or whole-sprite bob a walk/dance cycle; generate missing action frames for later island story if action requires them. Manual smoothness/audio/scale remains pending.

## Correction hiện hành H/I/K/L và bối cảnh — 04/10/2026

H1/H2 dùng đĩa gốm và que canonical, bó dựng đúng10 que; tách bó fade dây/bung que280ms, reduced motion giữ kết quả tĩnh. I dùng que đo mới với geometry theo cm. K dùng trang/thẻ lịch giấy, số/chữ runtime; L dùng4 toy solids,2–4 lựa chọn cho L1. Bãi cỏ không bàn cho hoạt động số/đo/lịch/khối; bàn chỉ cho J3 đồ ăn/đồ uống, xe giữ đường. Dấu trừ normalize cùng nét dấu cộng. [Thao tác, art và manual§11](reports/phase-3b-manual-handoff-2026-10-04.md#11-sửa-mỹ-thuật-hikl-và-nền-bài-học--04102026); trạng thái implemented-awaiting-Founder-QA.

## Review số lượng trên mũi tên — Founder 05/10/2026

A06/S05 chế độ biểu thức đầy đủ (`journeyVersion:2`, gồm ++/--/+-/-+) hiện số lượng của phép tính đang thao tác trước tokenAsset, phía trên mũi tên. Ví dụ2+3+4: giữ3 bên trái dâu trong cả lượt đầu; sau quả thứ3 hạ vào xe, cụm số/dâu/mũi tên fade out180ms rồi hiện cụm4 của lượt sau220ms. Khi hoàn tất lượt cuối, ẩn cue và mở lựa chọn đáp án. Hướng mũi tên vẫn theo cộng/trừ; không hiển thị số bước hoặc giảm số yêu cầu theo từng quả. Reduced motion chuyển trạng thái trực tiếp. Reuse number glyphs, fruit_transfer_arrow và tokenAsset canonical; giữ khoảng cách số/quả, không đè biểu thức/props.

Client và Admin preview dùng chung ArithmeticAdventureBoard; giữ payload/compiler/default/đáp án/revision/placement hiện có (bao gồm av_015 mặc định hai lượt làm quen). Source visual revision invalidate ảnh gallery A06/S05 và các mẫu dùng transferCue; ảnh mới/Canvas/touch/resize còn Founder manual QA pending, không tự browser capture. Không thêm ENV/key/schema/dependency; local/Vercel deploy Game và Web theo flow hiện hành, refresh preview/client.

## Bài thiếu số hai bước trong giỏ — Founder 05/10/2026

Mở rộng cấu hình Admin A03 (Phép cộng thiếu số) và S03 (Phép trừ thiếu số), giữ mặc định một bước. Trường **Số bước của bài thiếu số** cho chọn Một bước/Hai bước. Hai bước dùng cùng màn03EPlus, `adventureVersion:2`, `mode:two_ops`, `activity:missing`, `journeyVersion:2`, `a/b/c/op1/op2/answerSlot`; không thêm catalog client hoặc instance tự publish. Admin chọn độc lập hai dấu ++/--/+-/-+ và đúng một ô trống ở a, b, c hoặc kết quả. Kết quả trung gian và cuối phải là số nguyên0–20; compiler tính đáp án, giữ metadata khi Tạo/Sửa/OCR manual review/preview/lưu. Chuyển về một bước đổi ôc vềb. Không đổi blueprint/revision/placement đã publish của av_005/av_014 hoặc dữ liệu Founder đã test. Khi Founder chọn cấu hình mới và lưu/publish trong Admin, client nhận immutable revision qua flow hiện có.

**Bé chơi:** thấy biểu thức hai phép tính với một ô trống. Một giỏ ở giữa hiện lượng đầu, giữ800ms; từng quả thêm rơi vào giỏ hoặc từng quả lấy ra bay lên và fade350ms. Giữ kết quả bước đầu500ms rồi minh họa bước thứ hai; sau cùng giữ lượng cuối và mở trả lời. Không hiện lời hướng dẫn chứa giá trị của ô trống. Chạm giỏ xem lại cả hai bước; khóa trả lời trong animation, sai sau khi xem xong vẫn được chấm bình thường. Wrong answer/resize giữ trạng thái đã xem; reduced motion hiện lượng cuối trực tiếp. Bước có lượng0 vẫn chuyển hữu hạn; shutdown kiểm board/scene sống.

**Art và parity:** reuse wicker_basket, tree_apple/berry/carrot/life_square_cookie, number_glyphs/math_signs/number_socket/number_tile và background canonical; không asset gap, không trích ảnh mockup. Preview Admin và client cùng ArithmeticAdventureBoard/compiler, practice giữ hai dấu và vị trí thiếu số; validator dùng cùng compileContent. Gallery mô tả A03/S03 cập nhật; visual fingerprint invalidation cho renderer chung. Actual A03/S03 thumbnail generation và Canvas/touch/audio/mobile/resize chưa kiểm, Founder manual QA pending; không tự browser capture.

**Local/Vercel:** không ENV/key/schema/migration/dependency mới; deploy Game/Web theo flow hiện có rồi refresh Admin/client. Trong Admin chọn A03/S03 → Hai bước → nhập ba số, hai dấu và ô trống → preview → lưu revision/publish theo quyền hiện có. Mẫu một bước và revision cũ giữ tương thích.
