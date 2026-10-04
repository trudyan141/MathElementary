# 10 bạn cư dân mới của năm đảo — 04/10/2026

Founder yêu cầu khoảng 10 con vật/nhân vật bổ sung, dùng ngay làm hành khách xe buýt và làm cast chung cho chuyện/mini game ở năm đảo sau này. Đây là **NPC**, không thay avatar chosenAvatarId hoặc Nene. Bộ model đứng front view, một sprite riêng mỗi bạn; frame khuôn mặt dùng trên xe, nguyên người dùng ngoài trạm. Action/pose mới sau này phải theo đúng model này; không đổi mặt/phụ kiện qua scene.

| Đảo | Hai bạn | Asset ID | Vai trò kể chuyện gợi ý |
|---|---|---|---|
| Làng Phép Cộng | Mèo Cam, Cún Bưu Tá | npc_village_cat, npc_village_puppy | Mèo có tạp dề mint, góp đồ vào giỏ; Cún mang túi thư, đếm đồ chuyển đến. |
| Sông Phép Trừ | Vịt Vàng, Rái Cá | npc_river_duck, npc_river_otter | Vịt quàng khăn xanh, chia nhóm xuống bến; Rái Cá khăn cam, kể chuyện đồ vật đã lấy đi. |
| Núi Đo Lường | Dê Núi, Alpaca Bông | npc_mountain_goat, npc_mountain_alpaca | Dê đeo ba lô mint, đo đường; Alpaca khăn tím nhạt, so/sắp xếp độ dài. |
| Thành Phố Hình Học | Gấu Trúc, Cánh Cụt | npc_city_panda, npc_city_penguin | Gấu Trúc tạp dề cam, xây đồ chơi khối; Cánh Cụt túi nhỏ mint, tìm hình/vị trí. |
| Lâu Đài Thời Gian | Cú Thông Thái, Rùa Nhỏ | npc_castle_owl, npc_castle_turtle | Cú áo gile mint, kể thời điểm sinh hoạt; Rùa nơ cam, theo thứ/ngày. |

**Trạng thái hiện hành:** 10 NPC đã generate, đăng ký canonical và gắn vào xe; tất cả chờ Founder QA; các cặp trên là model/cast dùng chung, chưa tự tạo màn đảo hay thay chuyện Gấu–Nhím của Rừng. Chưa có story editor chọn NPC ở legacy. Bộ asset được registry hóa để các màn đảo sử dụng sau khi placement được review. Xe dùng cả 10 bạn mới +thỏ/Nhím hiện có; 7 khách đầu có 7 loài khác nhau. Không nhân bản cùng mặt khi pool còn nhân vật khác.

Style: 2D Chibi Storybook, đầu lớn mắt hiền, viền #5C3D2E, pastel ấm, matte; không chữ/logo/UI/phông nền; chân baseline thống nhất. Generate riêng từng PNG alpha bằng built-in image_gen, không crop mockup. Prompt/provenance nằm cạnh PNG trong shared registry. Founder manual QA vẫn cần cho model và khuôn mặt trong cửa xe.

## Năm boss mới dùng chung

| Đảo | Boss | Canonical assetId | Cảm giác / vai trò |
|---|---|---|---|
| Làng Phép Cộng | Sư Tử Bánh Bao | boss_addition_lion | Sư tử vàng hiền, tạp dề mint/mũ bếp; chào bé góp đủ bánh. |
| Sông Phép Trừ | Hải Ly Bến Nước | boss_subtraction_beaver | Hải ly áo mint xanh, khăn đào; cùng bé kiểm đồ còn lại ở bến. |
| Núi Đo Lường | Gấu Tuyết | boss_measurement_yeti | Gấu trắng tròn, mũ mint/khăn tím; cùng bé đo và so độ dài. |
| Thành Phố Hình Học | Rô-bốt Khối Mộc | boss_geometry_robot | Đồ chơi gỗ bo tròn; giúp bé xếp khối và tìm hình. |
| Lâu Đài Thời Gian | Rồng Thời Gian | boss_time_dragon | Rồng mint bụng kem/cánh tím; cùng bé theo giờ và ngày. Không phun lửa. |

### Pose và animation thực tế

Mỗi boss là một sheet **bốn frame thật**, thứ tự idle → blink → encourage → celebrate, 2172×724. Registry dùng một crop rect chung trong bốn cell để giữ scale/anchor; foot origin .5,1. `idle` là đứng chờ; `blink` chớp mắt khoảng210ms mỗi vòng~2.8s. Chọn sai: dừng idle, chuyển sang pose tay động viên; chọn đúng: pose hai tay vui. Crossfade180ms, giữ pose hết phản hồi. Không có animation đánh bé/thua trận đáng sợ; không gọi bốn pose là một walk/dance cycle.

B10 (`review_manifest`) có trường tùy chọn `bossActorAssetId` và dropdown tên Việt trong tạo/edit game. Mẫu mới chọn Sư Tử; payload cũ thiếu trường vẫn đọc được và dùng Sư Tử ở preview, không ghi lại DB. Boss đứng gọn ở góc phải trên vùng chơi, không thay avatar của bé/Nene. Chỉ preload sheet được chọn. Reduced motion giữ pose tĩnh và không blink; pause của scene dừng animation cùng gameplay. Khi sai đúng, pose không đổi đáp án, số câu hoặc điểm. Replay giữ boss đã cấu hình.

Năm boss này đã có asset và preview B10, **chưa được gắn vào năm campaign island chưa dựng**. Khi dựng đảo phải bố trí arena/progress item phù hợp và liên kết boss đúng đảo; mỗi boss10 câu/1node theo scope110. Forest BossRun/Boss Gấu hiện có giữ nguyên.

### File, prompt và provenance

- NPC: `apps/game/public/assets/shared/characters/island-npcs/`. File production512px, bản generate gốc giữ riêng; frame `content` cho nguyên người, `bus_portrait` cho mặt trong cửa xe. Registry family `island_npcs`.
- Boss: `apps/game/public/assets/shared/characters/island-bosses/`, family `island_bosses`; các frame idle/blink/encourage/celebrate. Không dùng cả strip bốn pose như một nhân vật.
- Catalog dùng chung ở `packages/shared-types/src/island-cast.ts`. Tên/ID trong Admin và Canvas cùng nguồn. Prompt exact/provenance/canonical path ở `.prompt.md` cạnh mỗi PNG; built-in image_gen, không crop screenshot/mockup.
- Hiện NPC đứng ngoài trạm có pose tĩnh, chuyển ghế260ms; hành khách ngồi đi cùng container xe. Khi câu chuyện/map sau này thực sự cần đi bộ/cầm đồ/đưa đồ, generate action frames theo model đã chốt trước khi code, không giả walk cycle bằng rung cả sprite.
- Manual: M3 bảy khách khác nhau + qua hai trạm; B10 lần lượt chọn cả năm boss, thử đúng/sai, mute/pause/giảm chuyển động. Art/Canvas/mobile QA pending.
