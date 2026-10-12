# Chúc mừng lần đầu chinh phục đảo

Yêu cầu Founder 05/10/2026: sau khi bé vượt qua boss cuối đảo lần đầu, hiện một lời chúc mừng đặc biệt và đưa bé về bản đồ thế giới để tiếp tục hành trình. Đây là lớp popup Canvas trong `VictoryScene`, không phải mini game mới và không thay dữ kiện, đáp án, quà hay revision nội dung Admin.

## Trải nghiệm của bé

1. Giữ trình tự nhận sao, mở rương và nhận quà đang có. Sau đó nền tối nhẹ, bảng gỗ màu mật ong với lòng giấy kem hiện giữa màn hình.
2. Boss đúng với màn vừa chơi đứng bên trái, vỗ tay bằng hai tư thế vẽ riêng. Bên phải có “HOAN HÔ CON!” và lời chúc: “Con đã chinh phục **Tên đảo**! Cùng tiếp tục hành trình khám phá tất cả các hòn đảo của **Vương Quốc Lớp N** nhé!”. Chữ được dựng trong Canvas, không in vào asset.
3. Ba đợt pháo hoa ngôi sao nhỏ xuất hiện quanh bảng, ngoài vùng chữ. Tiếng vỗ tay và chuông lấp lánh nhẹ kéo dài 3,2 giây; lời đọc bắt đầu sau âm thanh để dễ nghe. Không dùng tiếng nổ lớn.
4. Nút gỗ “Về bản đồ thế giới” đóng popup và mở `WorldMapScene` với `view: world-overview`. Luồng mở đảo hiện có kiểm tra tiến độ của bé và diễn cảnh mở đảo tiếp theo. Popup không tự mở một đảo chưa được triển khai hoặc chưa đủ điều kiện.

Popup chặn thao tác xuống màn thưởng. Bố cục giữ đúng tỉ lệ bảng và boss, đo chiều cao chữ sau wrap, đặt nút dưới nội dung với khoảng cách riêng. Hit area của nút bù theo kích thước hiển thị. Resize dựng lại bảng nhưng không phát lại âm thanh hoặc ghi nhận lần chúc mừng mới; lời đọc chưa bắt đầu vẫn được tiếp tục. Reduced motion giữ tư thế chúc mừng và sao tĩnh; thiết lập tắt tiếng/âm lượng hiệu ứng được tôn trọng. Timer, tween và âm thanh được dọn khi đóng/chuyển màn; âm thanh tạm dừng theo scene.

### Màn thưởng Sông và xem thử boss

Boss Sông kết thúc chơi thử bằng `VictoryScene` chung: sao lần lượt hiện, rương mở, hạt sồi bay về bộ đếm, avatar đã chọn/Nene và Hải Ly canonical nhún mừng trên nền vịnh. Reduced motion dùng trình bày tĩnh của màn thưởng. Preview chỉ minh họa quà theo campaign policy, không ghi thưởng/tiến độ hoặc lời chúc chinh phục lần đầu; nút đóng trở về trang preview. Lượt chơi thật tiếp tục dùng kết quả đã ghi và gate chinh phục đảo hiện hành. Không cần tạo revision nội dung mới khi chỉ cập nhật runtime trình bày.

Lớp1 hoàn tất đủ sáu boss published dùng lời chúc hoàn thành Vương Quốc; bằng chứng lấy completedLevels của đúng bé và snapshot catalog Admin của từng vùng. Thiếu snapshot hoặc chỉ mở sớm đảo dùng lời chúc đảo thông thường. Xem [contract Lâu Đài](time-castle-map-contract.md).

## Điều kiện chỉ một lần

- Kết quả phải thuộc bé đang hoạt động, là boss của vùng, `firstCompletion` từ luồng tiến độ hiện hành và hoàn thành đúng tất cả câu của lượt boss.
- Không hiện cho trạm thường, Admin preview, bài luyện độc lập, nhiệm vụ sửa sai hoặc lượt chơi lại sau khi đã hoàn thành boss.
- Chỉ ghi nhận sau khi popup đã dựng. Khóa `math_island_celebration_v1:<childId>:<grade>:<regionId>` lưu trong local storage và bộ nhớ để tránh hiện lại từ cached result/resize. Tiến độ hoàn thành đã có là điều kiện chính khi chơi lại, kể cả khi cache popup bị mất.
- Đổi revision, sửa game trong Admin hoặc publish lại không reset lời chúc của bé. Các hồ sơ đã hoàn thành boss trước tính năng này không bị chúc lại khi replay.
- Tên vùng theo registry đảo; lớp lấy từ `gradeLevel` của blueprint xuất bản. API catalog truyền cột `grade_level` sẵn có; blueprint Rừng lịch sử không có lớp dùng lớp 1. Không thêm ENV hoặc migration.

### Sửa lỗi Founder test iPhone — 05/10/2026

Nguyên nhân xác nhận trong source: Victory trước đây nhận boss qua route `BossRun` hoặc mechanic `boss_review`. Boss Admin dạng `review_manifest` đi route `03GPlus` nên bị bỏ qua dù là placement boss và `firstCompletion` đúng. Đã đổi sang nhận diện bằng placement xuất bản/campaign boss policy (giữ boss legacy), không phụ thuộc renderer. Một bài `review_manifest` thường không có placement/policy boss vẫn không được chúc mừng. Nhân vật popup lấy đúng `bossActorAssetId` mà renderer review sử dụng trước fallback campaign/regional boss.

Tiến độ, kết quả, campaign runs và khóa popup đều tách theo hồ sơ `childId`, không gộp theo tài khoản cha mẹ hoặc loại hình avatar. Chọn bạn chơi thứ hai đã lưu là hồ sơ khác, được chúc riêng dù bạn thứ nhất đã pass; hai hồ sơ cùng hình avatar cũng độc lập. Đổi trang phục/hình avatar trong cùng hồ sơ giữ hành trình cũ. Kiểm tra roster/sync xác nhận response trễ không nhập dữ liệu của bạn trước vào bạn đang chơi. Không xóa/reset tiến độ thật hoặc phát thưởng lại để chữa popup. Các lần đã hoàn thành trước bản sửa vẫn tuân thủ chính sách không chúc hồi tố khi replay; iPhone thực tế cần Founder xác nhận bằng lượt firstCompletion chưa hoàn thành.

## Asset chuẩn và âm thanh

| Canonical asset ID | File | Vai trò |
| --- | --- | --- |
| `island_celebration_panel` | `apps/game/public/assets/shared/props/ui/island-celebration-panel-v1.png` | Bảng gỗ, lá, hoa và lòng giấy kem trống |
| `forest_spirit_clap` | `apps/game/public/assets/shared/characters/boss/forest-spirit-clap-v1.png` | Thần Rừng, frame `open` / `closed` |
| `boss_addition_lion_clap` | `apps/game/public/assets/shared/characters/island-bosses/boss-addition-lion-clap-v1.png` | Sư Tử Vàng đội mũ đầu bếp, frame `open` / `closed` |
| `boss_subtraction_beaver_clap` | `apps/game/public/assets/shared/characters/island-bosses/boss-subtraction-beaver-clap-v1.png` | Hải Ly áo xanh khăn cam; frame `open` / `closed`, cùng637×831 và baseline |
| `boss_geometry_robot_clap` | `apps/game/public/assets/shared/characters/island-bosses/boss-geometry-robot-clap-v1.png` | Robot Khối Mộc; open / closed cùng600×850, baseline alpha858; frame thật khép/mở hai bàn tay |
| `boss_time_dragon_clap` | `apps/game/public/assets/shared/characters/island-bosses/boss-time-dragon-clap-v1.png` | Rồng xanh mint; open/closed660×852 cùng baseline |
| `chibi_star_sparkle` | Shared registry hiện có | Pháo hoa ngôi sao, reuse canonical sprite |
| `island_clear_applause` | `apps/game/public/assets/shared/audio/sfx/island-clear-v1.wav` | Vỗ tay và chuông lấp lánh, 3,2 giây |

Các PNG được AI generator tạo mới độc lập, alpha trong suốt, không lấy pixel từ mockup. Prompt/provenance nằm ở sidecar `.prompt.md`; frame/bounds đăng ký trong `asset-manifest.json`. WAV được tổng hợp nguyên bản bằng `scripts/generate-island-celebration-sound.py`, stereo 44,1 kHz PCM16, đỉnh âm lượng 0,32; không dùng bản ghi tải từ bên ngoài, không cần dịch vụ hoặc key. Manifest âm thanh ở `celebration-sound-manifest.json`.

## Áp dụng cho đảo mới và Admin

Rừng Số Học, Làng Phép Cộng và Sông Phép Trừ dùng hai tư thế vỗ tay thật. Registry tên/boss bao phủ sáu đảo hiện có, nhưng không có nghĩa các đảo còn lại đã mở. Khi triển khai đảo mới:

1. Tạo/publish boss và placement qua Admin đúng quy tắc nguồn chuẩn; giữ lớp/vùng và `campaignConfig.boss.actorAssetId` đúng boss đã đăng ký.
2. Đăng ký asset và tư thế vỗ tay canonical của boss trước nghiệm thu. Fallback tư thế chúc mừng chỉ bảo vệ runtime khi chưa có animation, không thay yêu cầu mỹ thuật khi mở đảo mới.
3. Dùng chung `islandCelebrationFor` và `IslandCelebrationModal`; không thêm popup hoặc cờ theo từng mã màn hardcode. Kiểm tra thứ tự trạm cuối, prerequisite, world overview và luồng unlock hiện có.
4. Preview không ghi tiến độ hay cờ đã chúc mừng. Sửa runtime/art/default phải kiểm preview cùng runtime client và invalidation gallery theo contract hiện hành. Không tạo instance nội dung riêng trong source client.
5. Kiểm cả bé mới, bé khác, replay, resize, reduced motion, mute và đổi lớp. Không xóa lịch sử bé thật để thử lần đầu.

## Kiểm tra và trạng thái nghiệm thu

Đã kiểm tra tự động bằng `node scripts/check-island-celebration.cjs`: điều kiện lần đầu/child/grade/island, không lặp, preview, chuỗi Victory → world overview, resize, cleanup, wrap/hit area theo các viewport mô phỏng và định dạng WAV. Kiểm tra typecheck, regression Làng Cộng/campaign và `pnpm check:template-gallery` dùng các lệnh trong README.

**Founder manual QA còn pending:** chưa tự mở browser theo quy tắc dự án. Cần chơi boss lần đầu bằng hồ sơ chưa hoàn thành, nghe âm thanh thật, kiểm độ dễ đọc trên desktop/mobile, tư thế vỗ tay, pháo hoa và cảnh mở đảo; sau đó replay để xác nhận không lặp. Asset đã được agent xem trực tiếp nhưng chưa được Founder duyệt trong gameplay. Gallery live fingerprint bao gồm source runtime và shared registry mới; ảnh thư viện thật cần được backend batch/Thử lại ảnh tạo theo contract gallery, chưa tuyên bố đã chụp hoặc duyệt ảnh.
