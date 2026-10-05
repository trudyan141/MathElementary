> **Sông Phép Trừ — plan review05/10/2026:** [plan Founder](subtraction-river-founder-review-2026-10-05.md), [art/audio](subtraction-river-art-and-audio.md), [handoff Admin/map/API](subtraction-river-delivery.md). Founder đã chốt15 trạm, ba mini game mới + ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật; đã chốt phạm vi số tăng dần trong10→đến20. Chưa triển khai Sông. Làng Cộng hiện15 placement published theo API local;12 là baseline cũ. Map/game tạo và publish trong Admin trước, client hiện snapshot Admin rồi API fresh thay dữ liệu tạm. Các bảng phân bổ lịch sử phía dưới không cấp quyền mở Sông hoặc tạo catalog source riêng.

# Phase 3 — Canonical asset reuse matrix và gap plan

> **Cập nhật runtime Cộng12 trạm04/10/2026:** đã nối source theo yêu cầu làm toàn gói. Xem [bàn giao hiện hành](addition-village-runtime-handoff-2026-10-04.md), shared registry và prompt sidecar cạnh từng PNG; các draft/rejected bên dưới giữ lịch sử. Founder Canvas/art QA và gallery mới pending, không art-approved.

## Inventory Làng Cộng12 trạm — 04/10/2026

Founder xác nhận theo bản mô tả12 trạm; bảng này kiểm consumers toàn đảo để reuse canonical, không mở generation toàn đảo. Gate hiện tại là asset mẫu av_005. Giữ source/frame legacy và mọi asset Rừng. Các gap planned là nhu cầu từ câu chuyện, phải kiểm góc nhìn/file/action cụ thể trước generation màn đó.

| Trạm/ID | Reuse hoặc file đã có | Gap/action và trạng thái |
|---|---|---|
|1 av_001 Qua suối tới vườn|number_stone idle/land/settled, glyph, selected avatar/Nene, forest_stream nếu hợp perspective|Suối vườn/gợn nước: planned, chưa coi forest_stream ghép vào được chỉ từ tên|
|2 av_002 Thu hoạch quả mọng|berry, wicker_basket, arithmetic_orchard_bg; khay mới có thể reuse|Khăn/bụi hợp góc nhìn và action Nene ôm/mang giỏ: planned|
|3 av_005 Giỏ quà của thỏ|tree_apple, wicker_basket, arithmetic_orchard_bg, glyph/socket/sign, avatar/Nene|orchard_supply_tray generated; white_rabbit_orchard_actions đã có draft nhưng alpha/frame chưa đạt, chưa runtime; đơn hàng render giỏ và táo rời, không PNG bake đáp án|
|4 av_009 Bàn bánh của thỏ|life_square_cookie, số/dấu, model thỏ|Khay/hộp bánh, bàn đúng context đồ ăn, thỏ bưng/đặt: planned|
|5 av_010 Giao giỏ cho bạn|basket/apple, NPC canonical phù hợp, sign|Khăn nhận hàng/đơn hình; action nhận/vẫy của đúng NPC: planned|
|6 av_012 Cân quả ở chợ|balance_base/beam/pan, apple, dấu/socket|Kiểm scale/độ sâu giữ hai nhóm mỗi bên không che quả; art gap chỉ khi kiểm không đạt|
|7 av_008 Chuyến táo về chợ|orchard_cart đã có, apple, sign|Khay mười+khay lẻ và bánh xe action riêng: planned, không suy cart PNG có wheel animation|
|8 av_014 Giúp hai giỏ bằng nhau|cân/basket/apple, khay mười từ trạm7 khi đã review|Nơ/receive action và bố trí >10 rõ: planned|
|9 av_015 Xe quả nhận hai chuyến|xe/khay/apple/sign, nền đúng khu|Hai landmark vườn và wheel action: planned; giữ cùng xe và quả xuyên chuyến|
|10 av_016 Trải khăn picnic|basket/apple/khay, canonical rabbit/Nene|Khăn picnic, pose đem/đặt của đúng actor: planned; không dùng pose receive giả bưng|
|11 av_018 Quà cho Sư Tử Vàng|boss_addition_lion, giỏ/khay/apple|Cổng/đèn rời, action nhận/gật: planned; reuse chỉ khi pose đúng cảnh|
|12 av_019 Lễ hội vườn quả|11 board đã nghiệm thu, boss/canonical reward/badge|Cảnh tiệc/actor vẫy và chọn10 vòng phủ7 kiểu: planned, chưa QA|
|02 overview/path reveal|landmark/gray/cloud/lock/sparkle, path tile hiện có|Khóa nứt/vỡ/mảnh khóa, ánh cửa sổ/cổng layer; seamless path QA pending|

Không generate khay mười/cảnh tiệc/khóa trước khi cần gate tương ứng. Review vùng nội dung thật, không lấy bounding box gồm alpha/viền làm vùng đặt chữ/vật. Ảnh gallery sau đổi runtime phải capture thật và QA theo quyền browser của Founder.

> Inventory đọc manifest/file 02/10/2026; **không phải visual art re-approval**. Chưa generate asset Phase 3. Canonical ID tồn tại là reuse candidate; review đúng consumer/state/scale trước dùng. Không overwrite approved revision.

## 1. Consumers toàn phase và gap families

| Consumer | Reuse baseline | Gap conditional | Gate |
|---|---|---|---|
| 00C/bootstrap + region loading | loading_forest_clearing/Nene/loading track/fill; required assets thật | region pack dependencies; không new loader art mặc định | loader/cold/cache/error fixtures |
| 02/world-overview | sáu original landmarks, math_kingdom/cloud_modular/wooden_lock_small/UI/hero frames | availability/reveal runtime; reuse colored and gray revisions | approved progression+composite QA |
| 02/path Forest | panoramic forest + shared nodes/boss flag/hero jump rig | catalog resolver, no new Forest identity mặc định | unchanged Forest regression |
| 02/path 5 new regions | shared nodes/controls/3 hero rig/cosmetics | five environment contexts/layers/repeatable segments theo mockup approved | generate từng current view, không 54 backgrounds |
| 03–03G | shared math/flat-shape/basket/number/Nene/3 heroes | only demanded props/region boss/action config | source+mechanic contract |
| 03H candidate | digits/signs/UI/actor | ten-bundle/unit/grid props if retained | D-04 source/design then current-screen art |
| 03I candidate | UI/actor/math signs | precise ruler/object/units if retained | alpha+anchor+geometry+readability |
| 03J candidate | digits/UI/actor | clock face+independent hands+handle | pivot/frames/snap dimensions |
| 03K candidate | UI/caption style/actor | calendar card/grid+date cells if retained | data labels separate, no English/baked answer |
| 03L candidate | plane shapes/tokens/Nene | cube/cuboid/spatial props if retained | solid silhouette/viewpoint correct |
| 04/04B/05/07 | reward chest/star/acorn/forest badge/cognitive symbols/quest/journal | five badge/boss obstacle states and regions data if needed | reward once; identity preserved |
| 06/08/18/20B–D | wardrobe/wearables/settings/pause/connectivity/audio/session | no redesign default | only affected-consumer regression |
| 03M bus concept | reuse arithmetic component/UI/actor | bus/train/boat art chưa authorized | no asset generation until D-05 approval |

## 2. Canonical shared manifest register

| Asset ID | Family | Canonical manifest path | File tồn tại | Status trong manifest |
|---|---|---|---|
| nene_model_ref | mascot_nene | assets/shared/characters/nene/nene-model-reference.png | yes | art-approved |
| nene_idle | mascot_nene | assets/shared/characters/nene/nene-idle.png | yes | art-approved |
| nene_wave | mascot_nene | assets/shared/characters/nene/nene-wave.png | yes | art-approved |
| nene_blink | mascot_nene | assets/shared/characters/nene/nene-blink-v1.png | yes | art-approved |
| nene_think | mascot_nene | assets/shared/characters/nene/nene-think-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| wooden_sign | ui_diegetic_wood | assets/shared/props/ui/wooden-sign.png | yes | art-approved |
| cta_play_plate | ui_diegetic_wood | assets/shared/props/ui/cta-play-plate.png | yes | art-approved |
| cta_parent_plate | ui_diegetic_wood | assets/shared/props/ui/cta-parent-plate.png | yes | art-approved |
| close_button | ui_diegetic_wood | assets/shared/props/ui/close-button.png | yes | art-approved |
| cta_google_plate | ui_diegetic_wood | assets/shared/props/ui/cta-google-plate.png | yes | art-approved |
| rotate_device_hint | ui_diegetic_wood | assets/shared/props/ui/rotate-device-hint.png | yes | art-approved |
| loading_wood_track | ui_diegetic_wood | assets/shared/props/ui/loading-wood-track.png | yes | art-approved |
| loading_mint_fill | ui_diegetic_wood | assets/shared/props/ui/loading-mint-fill-v1.png | yes | art-approved |
| parchment_modal | ui_diegetic_wood | assets/shared/props/ui/parchment-modal-v1.png | yes | art-approved |
| nene_key | ui_diegetic_wood | assets/shared/props/auth/nene-key-v1.png | yes | art-approved |
| number_glyphs | ui_diegetic_wood | assets/shared/props/ui/number-glyphs-v1.png | yes | art-approved |
| cognitive_branch | ui_diegetic_wood | assets/shared/props/ui/cognitive-branch-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| leaf_particle | fx_common | assets/shared/fx/leaf-particle.png | yes | art-approved |
| star_glint | fx_common | assets/shared/fx/star-glint.png | needs-path-review | planned |
| avatar_frame_default | ui_avatar_frame | assets/shared/props/ui/avatar-frame-default.png | needs-path-review | planned |
| loading_forest_clearing | forest_clearing | assets/shared/backgrounds/forest-clearing/loading-clearing-v1.png | yes | art-approved |
| tree_apple | nature_props | assets/shared/props/nature/tree-apple-v1.png | yes | art-approved |
| apple_counted | nature_props | assets/shared/props/fruit/apple-counted-v1.png | yes | art-approved |
| chibi_bo_superman | hero_characters | assets/shared/characters/heroes/bo/bo-idle.png | yes | art-approved |
| chibi_miu_cat | hero_characters | assets/shared/characters/heroes/miu/miu-idle.png | yes | art-approved |
| chibi_dino | hero_characters | assets/shared/characters/heroes/dino/dino-idle.png | yes | art-approved |
| chibi_bo_superman_celebrate | hero_characters | assets/shared/characters/heroes/bo/bo-celebrate-v1.png | yes | art-approved |
| chibi_miu_cat_celebrate | hero_characters | assets/shared/characters/heroes/miu/miu-celebrate-v1.png | yes | art-approved |
| chibi_dino_celebrate | hero_characters | assets/shared/characters/heroes/dino/dino-celebrate-v1.png | yes | art-approved |
| chibi_bo_superman_jump_land | hero_characters | assets/shared/characters/heroes/bo/bo-jump-land-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_miu_cat_jump_land | hero_characters | assets/shared/characters/heroes/miu/miu-jump-land-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_dino_jump_land | hero_characters | assets/shared/characters/heroes/dino/dino-jump-land-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_bo_superman_encourage | hero_characters | assets/shared/characters/heroes/bo/bo-encourage-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_miu_cat_encourage | hero_characters | assets/shared/characters/heroes/miu/miu-encourage-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_dino_encourage | hero_characters | assets/shared/characters/heroes/dino/dino-encourage-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_bo_superman_closet_turn | hero_characters | assets/shared/characters/heroes/bo/bo-closet-turn-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_miu_cat_closet_turn | hero_characters | assets/shared/characters/heroes/miu/miu-closet-turn-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_dino_closet_turn | hero_characters | assets/shared/characters/heroes/dino/dino-closet-turn-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_bo_superman_blink | hero_characters | assets/shared/characters/heroes/bo/bo-blink-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_bo_superman_greet | hero_characters | assets/shared/characters/heroes/bo/bo-greet-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_miu_cat_blink | hero_characters | assets/shared/characters/heroes/miu/miu-blink-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_miu_cat_greet | hero_characters | assets/shared/characters/heroes/miu/miu-greet-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_dino_blink | hero_characters | assets/shared/characters/heroes/dino/dino-blink-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_dino_greet | hero_characters | assets/shared/characters/heroes/dino/dino-greet-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_miu_cat_closet_headgear | hero_characters | assets/shared/characters/heroes/miu/miu-closet-headgear-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| avatar_card_default | character_select_ui | assets/shared/props/ui/avatar-card-default.png | yes | not-recorded |
| avatar_card_selected | character_select_ui | assets/shared/props/ui/avatar-card-selected.png | yes | not-recorded |
| avatar_card_locked | character_select_ui | assets/shared/props/ui/avatar-card-locked.png | yes | not-recorded |
| name_input_plate | character_select_ui | assets/shared/props/ui/name-input-plate.png | yes | not-recorded |
| name_suggestion_pill | character_select_ui | assets/shared/props/ui/name-suggestion-pill.png | yes | not-recorded |
| cta_green_plate | character_select_ui | assets/shared/props/ui/cta-green-plate.png | yes | not-recorded |
| cloud_modular | map_and_path_props | assets/shared/props/nature/cloud-modular.png | yes | not-recorded |
| wooden_lock_small | map_and_path_props | assets/shared/props/ui/wooden-lock-small.png | yes | not-recorded |
| path_step_node | map_and_path_props | assets/shared/props/ui/path-step-node.png | yes | not-recorded |
| boss_flag_marker | map_and_path_props | assets/shared/props/ui/boss-flag-marker.png | yes | not-recorded |
| hud_avatar_frame | map_and_path_props | assets/shared/props/ui/hud-avatar-frame.png | yes | not-recorded |
| hud_star_plate | map_and_path_props | assets/shared/props/ui/hud-star-plate.png | yes | not-recorded |
| hud_acorn_plate | map_and_path_props | assets/shared/props/ui/hud-acorn-plate.png | yes | not-recorded |
| gold_glow_ring | map_and_path_props | assets/shared/fx/gold-glow-ring.png | yes | not-recorded |
| hud_top_bar | map_and_path_props | assets/shared/props/ui/hud-top-bar.png | yes | not-recorded |
| chibi_star_sparkle | map_and_path_props | assets/shared/fx/chibi-star-sparkle.png | yes | not-recorded |
| chibi_soft_glow | map_and_path_props | assets/shared/fx/chibi-soft-glow.png | yes | not-recorded |
| icon_star | map_and_path_props | assets/shared/props/ui/icon-star.png | yes | existing-art-reused |
| icon_acorn | map_and_path_props | assets/shared/props/ui/icon-acorn.png | yes | existing-art-reused |
| reward_chest_opening | reward_chest | assets/shared/props/reward/chest-opening-v1.png | yes | art-approved |
| forest_badge | reward_chest | assets/shared/props/reward/forest-badge-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| shape_circle | flat_shape_puzzle | assets/shared/props/puzzle/shape-circle-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| shape_square | flat_shape_puzzle | assets/shared/props/puzzle/shape-square-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| shape_triangle | flat_shape_puzzle | assets/shared/props/puzzle/shape-triangle-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| shape_rectangle | flat_shape_puzzle | assets/shared/props/puzzle/shape-rectangle-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| socket_circle | flat_shape_puzzle | assets/shared/props/puzzle/socket-circle-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| puzzle_gate_leaf | flat_shape_puzzle | assets/shared/props/puzzle/puzzle-gate-leaf-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| socket_square | flat_shape_puzzle | assets/shared/props/puzzle/socket-square-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| socket_triangle | flat_shape_puzzle | assets/shared/props/puzzle/socket-triangle-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| socket_rectangle | flat_shape_puzzle | assets/shared/props/puzzle/socket-rectangle-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| balance_base | math_manipulatives | assets/shared/props/math/balance-base-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| balance_beam | math_manipulatives | assets/shared/props/math/balance-beam-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| balance_pan | math_manipulatives | assets/shared/props/math/balance-pan-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| math_signs | math_manipulatives | assets/shared/props/math/math-signs-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| berry | math_manipulatives | assets/shared/props/fruit/berry-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| carrot | math_manipulatives | assets/shared/props/fruit/carrot-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| wicker_basket | math_manipulatives | assets/shared/props/game/wicker-basket-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| number_stone | math_manipulatives | assets/shared/props/game/number-stone-v2.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| forest_stream | math_manipulatives | assets/shared/props/game/forest-stream-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| pear | math_manipulatives | assets/shared/props/fruit/pear-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| number_tile | math_manipulatives | assets/shared/props/game/number-tile-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| number_socket | math_manipulatives | assets/shared/props/game/number-socket-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| forest_log | math_manipulatives | assets/shared/props/game/forest-log-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| mushroom | math_manipulatives | assets/shared/props/game/mushroom-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| sorting_egg | math_manipulatives | assets/shared/props/game/sorting-egg-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| sorting_nest | math_manipulatives | assets/shared/props/game/sorting-nest-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| forest_bridge | math_manipulatives | assets/shared/props/game/forest-bridge-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| white_rabbit_npc | forest_npcs | assets/shared/characters/npc/white-rabbit-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| bear_npc | forest_npcs | assets/shared/characters/npc/bear-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| hedgehog_npc | forest_npcs | assets/shared/characters/npc/hedgehog-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| forest_spirit | forest_boss | assets/shared/characters/boss/forest-spirit-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| quest_mailbox | quest_props | assets/shared/props/quest/mailbox-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| quest_letter | quest_props | assets/shared/props/quest/letter-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| closet_attic | closet_room | assets/shared/backgrounds/closet/attic-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| closet_pedestal | closet_props | assets/shared/props/closet/pedestal-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| hat_straw | closet_wearables | assets/shared/props/closet/hat_straw-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| backpack_dino | closet_wearables | assets/shared/props/closet/backpack_dino-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| angel_wings | closet_wearables | assets/shared/props/closet/angel_wings-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| cat_headband | closet_wearables | assets/shared/props/closet/cat_headband-v2.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| closet_item_tray | closet_wearables | assets/shared/props/closet/closet-item-tray-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| journal_open | journal_book | assets/shared/props/journal/open-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| journal_cover | journal_book | assets/shared/props/journal/cover-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| journal_turn | journal_book | assets/shared/props/journal/turn-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| settings_toggle_track | settings_controls | assets/shared/props/settings/toggle-track-v2.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| settings_toggle_knob | settings_controls | assets/shared/props/settings/toggle-knob-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| audio_speaker | settings_controls | assets/shared/props/settings/audio-speaker-v2.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| motion_leaf | settings_controls | assets/shared/props/settings/motion-leaf-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| family_shield | settings_controls | assets/shared/props/settings/family-shield-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| pause_gear | pause_controls | assets/shared/props/pause/gear-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| pause_leaf_button | pause_controls | assets/shared/props/pause/leaf-button-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| volume_slider_track | pause_controls | assets/shared/props/pause/slider-track-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| courier_bird | connectivity_status | assets/shared/props/status/courier-bird-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| offline_mail | connectivity_status | assets/shared/props/status/offline-mail-v2.png | yes | unused-canonical-reuse |
| sync_state_icons | connectivity_status | assets/shared/props/status/sync-state-icons-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| audio_off | audio_fallback | assets/shared/props/settings/audio-speaker-v2.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| caption_hint_mark | audio_fallback | assets/shared/props/status/hint-mark-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| nene_quiet_help | nene | assets/shared/characters/nene/nene-quiet-help-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| session_key | session_status | assets/shared/props/status/session-key-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_bo_superman_think | mvp_hero_think | assets/shared/characters/heroes/bo/bo-think-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_miu_cat_think | mvp_hero_think | assets/shared/characters/heroes/miu/miu-think-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| chibi_dino_think | mvp_hero_think | assets/shared/characters/heroes/dino/dino-think-v1.png | yes | agent-art-reviewed-awaiting-Founder-QA |
| google_brand | official_branding | brand/google-g.svg | yes (public root) | existing-brand-preserved |
| math_kingdom | world_landmarks_review | assets/shared/props/world/math-kingdom-v1.png | yes | implemented-awaiting-Founder-QA |
| wardrobe_navigation | map_navigation | assets/shared/props/ui/wardrobe-navigation-v1.png | yes | implemented-awaiting-Founder-QA |
| level_requirements_frame | map_navigation | assets/shared/props/ui/level-requirements-frame-v1.png | yes | implemented-awaiting-Founder-QA |

## 3. Sáu landmark và Forest path file register

| Runtime key / ID | Existing canonical file | Existence | Consumer |
|---|---|---|---|
| island_number_forest | assets/phase1/props/nature/island-number-forest.png | yes | 02/world-overview; reuse identity color/gray state |
| island_addition_village | assets/phase1/props/nature/island-addition-village.png | yes | 02/world-overview; reuse identity color/gray state |
| island_subtraction_river | assets/phase1/props/nature/island-subtraction-river.png | yes | 02/world-overview; reuse identity color/gray state |
| island_shape_city | assets/phase1/props/nature/island-shape-city.png | yes | 02/world-overview; reuse identity color/gray state |
| island_measurement_mountain | assets/phase1/props/nature/island-measurement-mountain.png | yes | 02/world-overview; reuse identity color/gray state |
| island_time_castle | assets/phase1/props/nature/island-time-castle.png | yes | 02/world-overview; reuse identity color/gray state |
| 02_forest_path_panoramic_bg | assets/phase1/backgrounds/02/forest-path-panoramic.png | yes | 02/region-level-path/number_forest |

**Infinity review — Founder 02/10/2026:** Forest panoramic và nền path của cả năm đảo còn lại phải tuân thủ [shared workflow §6](../shared-asset-screen-workflow.md#6-quy-chuẩn-background-bản-đồ-đảo-vô-tận-seamless-horizontal-loop--virtual-culling): tile/layer seamless ngang để path mở rộng khi Admin thêm ordered placements. `yes` trong bảng chỉ xác nhận tồn tại file, chưa xác nhận khả năng seamless; cần evidence preview ít nhất 3 tile cùng thông số lặp trước reuse. Không thêm background cho từng màn hay kéo dãn nền theo số node.

## 4. Per-asset handoff contract

Mỗi gap: assetId/familyId/canonical owner/path/revision; consumers screen/state/region/question + selected hero IDs; reuse/extend/new reason; approved mockup role style/layout, model role identity; prompt/job/tool/provenance; alpha/dimensions/frame size/trim/anchor/baseline/pivot; animation keys/timing/stop; responsive scale; review status/evidence. Assets phase-only theo `apps/game/public/assets/phase-03/` và Phase 3 manifest; shared không copy sang phase mới.

Background cùng context reuse; context mới có negative space và parallax layers rời. Object/UI/actor PNG alpha sạch; dynamic numbers/labels/questions/results/lock là runtime components. Không crop/slice/trace mockup. Pose dùng 3 selectable MVP heroes hiện có; 9 catalog identities locked không bắt sinh mọi action cho Phase 3 core. Khi Founder mở thêm, extend matrix rồi QA mọi consumer/cosmetics.

File existence check không xác minh palette/alpha/pose quality hay manifest status. `needs-path-review` nếu path metadata khác layout file phải resolve trước consumer, không regenerate bừa. Required gaps chưa có file remain planned; không gọi art-approved.

Audit thống kê: 130 shared manifest asset records đọc; 2 records cần path review theo path resolver. Thống kê này là file inventory, không nghiệm thu art/runtime.

Hai shared records `star_glint` và `avatar_frame_default` đang planned, chưa có file; không phải approved runtime gap mặc định. Tra family FX/HUD/avatar_card hiện có để chọn canonical equivalent trước generation. `google_brand` tồn tại dưới public/brand, là brand ngoại lệ hiện có của auth, không game icon mới.

## 04/10/2026 — Gameplay trial asset delivery

D-05/03M đã được Founder giữ scope và yêu cầu layout riêng trong chốt04/10; dòng “chưa authorized” ở baseline02/10 bên trên là lịch sử. Runtime3.B dùng bàn luyện/forest clearing chung trước khi làm art từng đảo. Reuse canonical UI/glyphs/geometry/flat shapes/Nene/chosen avatar và NPC thỏ/Nhím; không crop mockup. Bốn gap ban đầu đã generate bằng built-in image_gen, prompt/provenance bên cạnh, registry status agent-inspected-awaiting-Founder-QA:

| AssetId | File chuẩn | Consumer |
|---|---|---|
|phase3_bus|assets/shared/props/phase3/bus-v3.png|03M +boss child bus|
|phase3_bus_stop|assets/shared/props/phase3/bus-stop-v2.png|03M +boss child bus|
|phase3_clock_face|assets/shared/props/phase3/clock-face-v1.png|03J +boss child clock|
|phase3_cube|assets/shared/props/phase3/cube-v1.png|03L +boss child solid/model|
|phase3_cuboid|assets/shared/props/phase3/cuboid-v2.png|03L +boss child solid/position|

Bus v1/v2 retained, canonical bus points v3 after Founder feedback; cuboid v1 retained, canonical points v2; no approved older family overwritten. Raw alpha preserved and inspected, corner alpha0. Soft generator edge/halo still needs actual Canvas review. Detailed report links all consumers and manual art checks; no island backgrounds generated in this gate.

## 03M — Sửa trạm và hành khách theo Founder, 04/10/2026

**Trạng thái:** đã sửa source/asset, chờ Founder thử trực tiếp trong Admin; chưa nghiệm thu Canvas/touch.

- Xe vàng dài có **8 ô hành khách**, một bạn mỗi ô. Cửa xe là lỗ alpha thật: lớp nền trong xe → khuôn mặt NPC → vỏ xe phía trước. Khuôn mặt lớn hơn bản cũ; thân xe/viền cửa che phần dưới, không dán toàn thân lên kính. Các bạn ngồi thuộc container của xe và đi cùng xe lúc rời trạm.
- Trạm gỗ bên trái, xe bên phải có mái, ghế và hai sàn: **màu đào bên trái, mũi tên xuống** là khu trả khách; **màu xanh bên phải, mũi tên sang phải về xe** là khu đón khách. Thêm nhãn Việt ngắn “Xuống”/“Lên” và số lượng yêu cầu để hỗ trợ đọc ký hiệu. Các bạn chờ đứng trên sàn xanh dưới mái trạm.
- Ví dụ M3: xe đến với 7 bạn; bé kéo **bất kỳ 2 bạn trên xe** xuống sàn đào. Sau khi đủ 2 bạn, bé kéo bạn chờ trên sàn xanh vào **ô cửa trống** trên xe. Chạm một bạn là cách hỗ trợ chuyển bạn đó, vẫn phải thực hiện đúng thứ tự xuống trước/lên sau. Bỏ nút tự chuyển toàn bước.
- Đưa bạn xuống sai vùng hoặc đưa bạn lên khi chưa xuống đủ không thay số khách; actor quay về trong 180ms. Chuyển hợp lệ có tween 260ms, state được ghi trước animation; resize giữ những bạn đã chuyển. Reduced motion đổi trạng thái trực tiếp. Xong thao tác mới hiện ba số để bé đếm/chọn; chọn sai giữ trạm để thử lại, chọn đúng xe và các bạn cùng chuyển đi rồi sang câu/trạm kế tiếp.
- Giữ giới hạn schema hiện có 1–5 trạm/sức chứa 5–20. Trên 8 vị trí ghế có nút **Ô trước/Ô tiếp**, mỗi dãy tối đa 8 bạn, không xếp nhiều bạn trong một cửa. Ghế gốc giữ vị trí; bạn mới điền ghế trống. Trạm hiện tối đa 2 bạn chờ trên sàn xanh; nút **Bạn chờ tiếp** đổi nhóm khi cần. Khu xuống giữ 2 bạn gần nhất, nếu đông hơn có nhãn số bạn đã xuống. Không thu nhỏ 20 bạn để nhét vào 8 cửa.
- Admin M1/M2/M3 và câu bus trong B10 dùng cùng renderer/preload; không thay schema/compiler/generator hay 17 blueprint Rừng. Không cần migration/seed/ENV mới.

**Asset chuẩn:** `phase3_bus` trỏ `bus-v3.png` (2172×724, tám cửa alpha); `phase3_bus_stop` trỏ `bus-stop-v2.png` (1426×1103). Tạo độc lập bằng built-in image_gen, prompt/provenance đi kèm; giữ v1/v2. Reuse `white_rabbit_npc`/`hedgehog_npc` với frame runtime `bus_portrait`, không trích pixel từ mockup. Avatar của bé vẫn là chosenAvatarId.

**Founder thử thủ công:** mở `/games/new?template=M3`, bật chơi thử bản nháp, refresh Canvas. Thử kéo hai bạn bất kỳ xuống sàn đào; kéo sai sàn xanh; thử đưa bạn chờ lên sớm; đưa lên ô trống sau khi xuống đủ; chọn sai rồi chọn đúng; quan sát hành khách đi cùng xe. Thử M1 lên 3, M2 xuống 2, lượng 0, xuống hết, 9–20 khách/chuyển dãy, nhiều hơn 2 bạn chờ/chuyển nhóm, resize giữa lượt và câu bus trong B10. Không tự mở browser để kiểm thử.

## Audit bổ sung theo ưu tiên thẩm mỹ/bối cảnh — 04/10/2026

Áp dụng [quy tắc dùng asset đúng bối cảnh](../shared-asset-screen-workflow.md). Gap cần giải quyết trong lượt này: stop v2 mũi tên phải (03M/B10), bụi bánh (03M/B10), nền đường xe (03M/B10), dây buộc (03H/B10), thân thước (03I/B10), bảng lịch (03K/B10), nền góc học cụ (03H–03L/03EPlus/B10). Giữ que gỗ geometry-stick hiện có vì silhouette là que thật; sửa orientation khi dựng que đứng. Giữ clock/cube/cuboid, NPC, flat shapes, canonical UI/glyphs vì đúng vai trò. Tạo từng asset độc lập, không tạo scene UI phẳng. Inventory đã được giải quyết bằng generation/registry/preload/code trong lượt này; trạng thái implemented-awaiting-Founder-QA.
# Bổ sung Founder 04/10 — bàn ăn và đồng hồ J3

J3 bỏ đĩa xanh làm biểu tượng hoạt động. Ba đồng hồ treo trên vùng phía trên bàn, đồ ăn đặt trên mặt bàn phía dưới. Sinh độc lập các sprite bánh kem, ly kem, sô-cô-la và bộ bánh mì/sữa cho cấu hình ăn sáng; dùng đúng hoạt động, không biến bữa sáng thành tiệc bánh. Mẫu mới là ăn bánh; bản ghi cũ ăn sáng vẫn đọc được. Sinh alpha sạch, không lấy pixel từ screenshot. Các NPC có bóng màu quanh silhouette cần làm sạch bằng AI trước đăng ký runtime.

## Cast/đồ ăn hiện hành 04/10

[Catalog NPC/boss](npc-island-cast.md) là owner identity/animation cho10 NPC +5boss. Family `island_npcs` và `island_bosses`; đã gắn12 loại hành khách (10mới+2cũ) vào03M/03GPlus. Boss được chọn riêng qua B10, bốn frame idle/blink/encourage/celebrate. Chỉ preload sheet được chọn, không tạo mới avatar thay chosenAvatarId. Cast đã generate/registry/code, Founder QA pending; câu chuyện và campaign island chưa dựng.

Đồ ăn: `phase3_food_cake`, `phase3_food_icecream`, `phase3_food_chocolate`, `phase3_food_breakfast`; thanh treo `phase3_clock_rack`, consumers03J/03GPlus. J3 mẫu là ăn bánh3giờ, ba mặt đồng hồ treo trên rack phía trên đồ ăn trên bàn. Key đĩa/bánh/táo cũ vẫn compile được; ăn sáng cũ render bộ bánh mì-sữa. Manifest/sidecar cạnh PNG là nguồn filename/frame/prompt exact. Không cắt asset từ screenshot.

[Report§9](reports/phase-3b-manual-handoff-2026-10-04.md#9-rà-soát-mỹ-thuậtbối-cảnh-sau-founder-góp-ý) ghi từng nhóm game đã rà, lý do reuse, asset mới, animation/audio thực tế và manual checklist. Cả26 ID mới và revision trạm trong lượt này đều chờ Founder QA.

## Canonical revisions H/I/K/L — 04/10/2026

H1/H2: `phase3_counting_plate_peach`, `phase3_counting_plate_mint`, `phase3_counting_stick` mới + reuse `phase3_bundle_tie`,10 instance que/bó. I1–I3: `phase3_measure_rod` mới +reuse thước. K: `phase3_calendar_board` v2 +`phase3_calendar_cell` mới. L: cube/cuboid v2 +cylinder/cone v1; reused cùng ID qua L1–L3/B10. H/I/J1/J2/K/L/variants/B10 dùng `phase3_learning_meadow`; garden có bàn chỉ J3 đồ ăn. [11 file/prompt/consumer§11.1](reports/phase-3b-manual-handoff-2026-10-04.md#111-assets-canonical-đã-generate-và-gắn-code). 8 ID mới/3 revision, Founder QA pending.

## Làng Phép Cộng — map slice 04/10/2026

Reuse landmark `island_addition_village`, ảnh grayscale khóa, lock/cloud, HUD, signs, sparkle/glow, actor của bé, Nene, digits/math signs, canonical fruit and boss assets. New environment asset `assets/phase-03/addition-village-path-tile.png` (opaque 1774×887) được sinh độc lập để giữ trail dưới và negative space giữa; sidecar/prompt nằm cạnh file, consumer/path/revision trong `asset-manifest.json`. `WorldMapScene` preload theo vùng, scale giữ aspect ratio theo chiều cao và tái chế 2–3 panel. Gameplay và BossRun đảo Cộng dùng cùng backdrop nhằm giữ identity môi trường, không thêm PNG trùng.

Map tile đã được agent nhìn ở kích thước đầy đủ và có contour nâu kiểu storybook; pixel seam/scroll, readability trên thiết bị và chất lượng khi phủ token/node còn chờ Founder Canvas QA. Boss `av_019` có thêm badge táo vàng isolated RGBA (`assets/phase-03/addition-badge-v1.png`) thay vì dùng nhầm Forest badge; sidecar/prompt riêng, hiển thị ở VictoryScene. Cả hai asset status `generated-awaiting-Founder-QA`; không đánh dấu accepted. Chime ba nốt tạo bằng Web Audio hiện có, không có sound file mới/ENV.
