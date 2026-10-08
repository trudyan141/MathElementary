# Thành Phố Hình Khối — bộ game và luồng authoring Admin

Đặc tả trải nghiệm giữ tại [plan Founder](shape-city-founder-review-2026-10-07.md); [HK01](shape-city-hk01-contract.md) và [map](shape-city-map-contract.md) dùng component chung. Tài liệu này mô tả hợp đồng triển khai, không thay lịch sử duyệt hay chứng nhận phát hành. Evidence và ID/revision thực tế chỉ ghi tại [nhật ký tập trung](../../CHANGELOG.md#shape-city-plan-2026-10-07).

## Tạo và review trong Admin

Quản lý bản đồ → Lớp 1 → Thành Phố Hình Khối → bộ HK01–HK19. Nút lưu tạo phần còn thiếu qua API Kho game có kiểm quyền; mỗi game có blueprint, immutable revision và placement. Đọc trang chỉ tải danh sách đã lưu. Bấm lại không ghi đè chỉnh sửa, tạo bản trùng hoặc khôi phục hidden/deleted; khóa placement trong transaction bảo vệ lần lưu đồng thời. Link Review Canvas/Sửa theo ID thật vẫn dùng được sau tải lại trang.

Liên kết bộ nháp/trạm nằm ở bảng `game_authoring_set_entries`, độc lập với payload toán học đã được compiler chuẩn hóa. POST lưu bộ nháp provision DDL additive trong transaction; GET chỉ đọc, không tạo bảng. Khóa duy nhất theo bộ/trạm và bộ/blueprint giữ thao tác tiếp tục idempotent. Khi tiếp nhận dữ liệu legacy chưa có liên kết, chỉ bind bản v1 khớp chính xác tên/lớp/vùng/mechanic và payload đã compile; nhiều ứng viên phải báo lỗi, không đoán hoặc ghi đè revision. Schema chuẩn cũng có trong `apps/web/src/lib/schema.sql`.

Bộ đề xuất trong `shape-city-draft-set.ts` chỉ phục vụ thao tác authoring Admin. Không được import vào catalog client/API công khai/offline fallback. Không tự publish game/map, đổi release/active, xác nhận SGK hoặc mở đảo khi tạo bản nháp. Mục tiêu kỹ năng cần Founder chọn/đối chiếu theo quy trình chung trước publish.

| Màn | Mẫu Admin | Hợp đồng gameplay |
|---|---|---|
| HK01 | city-gate | Ghép hai biển, dùng model puzzle_gate chung |
| HK02 | SC01 | Chọn đúng cửa sai rồi chọn hình thay; đúng một lỗi, nhà mẫu luôn thấy |
| HK03 | CPost | Nhiều kiện cùng màn; mọi kiện phải vào đúng hòm trước khi hoàn tất |
| HK04 | SC02 | Ghép xe từ geometry slot; mảnh đã dùng không dùng lại, bánh quay/xe chạy sau đúng |
| HK05 | CShelf | Gấu đồ chơi trên/dưới hộp trong kệ |
| HK06 | CTrain | Toa tàu cùng bộ trước/sau toa có ngôi sao; cả hai vị trí luôn sau đầu máy hướng phải |
| HK07 | CFountain | Chậu hoa trái/phải theo góc nhìn bé |
| HK08 | CGift | Đúng một đồ vật có dạng khối được hỏi |
| HK09 | SC03 | Đơn hình ảnh 2–5 khối; thêm/bỏ trên pallet rồi xác nhận toàn đơn |
| HK10 | categories, solidInventoryVersion=1 | Hai loại cube/cuboid, tổng tối đa tám vật cả miền replay; đánh dấu tùy chọn |
| HK11 | composite, family=city-house | Geometry nhà có tam giác mái, vuông thân, chữ nhật cửa; chấm và render cùng sơ đồ |
| HK12 | CRadio | Nghe/chạm hình; caption và nút nghe chung hỗ trợ mute |
| HK13 | life-shapes, shopVersion=1 | Tối đa tám đồ vật, đánh dấu không lộ tổng; nhóm đúng vào giỏ |
| HK14 | CMatch | Khối mẫu và đồ vật thật có mapping cube/cuboid; đúng một lựa chọn |
| HK15 | SC04 | Ba bệ trái/giữa/phải theo hòm thư và ghế, bé kéo trực tiếp gói hàng tới bệ, không có Thỏ Trắng |
| HK16 | CStage | Phía trước/sau sân khấu; depth đúng khi đặt vật sau |
| HK17 | SC05 | Slot có loại khối và quan hệ đỡ acyclic; toàn mẫu/khay thấy cùng màn |
| HK18 | city-missing | Một khe thiếu, chọn trong bốn hình, mở cổng theo model chung |
| HK19 | B10, published_region | Boss chọn mười game khác nhau, có một câu/nhiệm vụ trọn vẹn mỗi game |

Các biến thể CPost/CShelf/CTrain/CFountain/CGift/CMatch/CStage/CRadio kế thừa mục tiêu phân loại/nhận dạng/vị trí của G02/L1/L2/G01 nhưng có profile context versioned riêng, dùng board chung trong Phase3GamesScene. Payload G/L cũ giữ nguyên. Năm luật mới SC01–SC05 có compiler và state riêng; không gọi thay nền là mechanic mới.

Bảng HK01–HK19 là mapping thiết kế/authoring để truy vết, không phải danh sách trạm hiện hành. Sau khi Founder bỏ game hoặc đổi tên/thứ tự/xuất bản, client phải dùng placements và immutable revisions Admin đang publish; không tự tạo lại phần thiếu từ bộ nháp. Mã HK giữ identity thiết kế, số node hiển thị lấy order hiện hành. Xác nhận manual QA và snapshot live chỉ ghi tại nhật ký liên kết phía trên. Game publish độc lập với publication bản đồ và capability release toàn đảo; xem contract map trước khi báo đảo đã mở.

## Bố cục tham chiếu và nhận đồ

SC01 có hai nhà cao430 trong hệ Canvas, nhãn “Nhà mẫu” và “Nhà làm” cỡ32px dùng cùng mặc định label với “Mẫu”/“Con ghép”, font family `"Baloo 2", Nunito, sans-serif` hợp lệ cho Canvas, nằm riêng phía trên tại y240, wrap270 với padding10×6; hai nhà có tâm y530 để dành vùng nhãn; Thỏ Trắng đứng tại (500,835), phía dưới chân nhà y745, ngoài khay lựa chọn và trên lớp nhà; cửa sổ giữ khoảng cách và co đều theo chiều rộng ô, không kéo méo hình. SC02/SC05 ghi “Mẫu” và “Con ghép”; CMatch ghi “Mẫu” trên khối tham chiếu, SC03 ghi “Đơn mẫu”. Không đặt nhãn lên hình hoặc actor.

CMatch giữ khối mẫu tại (0,390), cao155px; đồ vật đúng cao150px bay lên điểm (360,500) trong550ms, tách sang phải và phía dưới mẫu để không chồng hình, kể cả nhịp nảy Back.easeOut. Reduced motion giữ đồ vật tại vị trí lựa chọn như hiện hành. Preview Admin, client và câu boss dùng chung board.

CPost dùng frame open/closed của quest_mailbox thay vì toàn spritesheet. Mỗi loại hình có đúng một hòm; hình nhãn đặt trên hòm. Nhận kiện đúng: kiện bay vào → cửa đóng/crossfade → hold → mở lại khi còn kiện; hòm cuối giữ đóng trước feedback hoàn tất. Khóa thao tác trong chuyển động, deadline850ms và cleanup khi destroy; reduced motion chốt trạng thái hữu hạn. SC04 dùng frame closed cho hòm làm mốc. Khi giao đủ kiện, xe thư cao170px chạy từ x−500 đến250 tại y790 trên mặt đường dưới các hòm trong1400ms, không đè nhãn hình hoặc Thỏ. Reuse phase3_wheel_dust thành sáu nhịp khói/bụi bánh sau và playBusDeparture cho tiếng động cơ; cùng FeedbackSequence hữu hạn. Scene sở hữu âm thanh để pause/resume/sleep/wake/reduced motion/shutdown, xe destroy hoặc kết thúc chuyển động dừng tiếng. Reduced motion đặt xe tại đích, bỏ khói/chạy/động cơ.

SC03/HK09: dây cáp lấy frame riêng từ sprite móc canonical, neo tại chốt đầu cần cẩu và cập nhật chiều dài/góc theo vị trí móc mỗi frame. Móc đứng sẵn trên cảnh; khối hàng là con của móc trong chuỗi hạ xuống kho → nhấc lên → đưa tới ô pallet → thả → thu móc, không tween hai vật độc lập. Pallet hiện khối ngay khi thả, tâm khối cùng tâm mặt gỗ tại y45 tương đối; điểm thả và móc nâng lấy chung offset này. Khối bị hủy khi redraw phải được gỡ khỏi danh sách input/keyboard của board và scene; bước chấm chỉ disable input của đối tượng còn sống để không ngắt trước feedback/thắng. khóa thao tác trong chuyển động, deadline2100ms/idempotent deposit và cleanup khi destroy. Đơn đúng: móc đến pallet rồi móc/pallet cùng nhấc70px, không để pallet bay riêng. Chuông `city_delivery_bell` thay ngón tay cái chỉ trong SC03, pivot trên tay cầm, hit area thích ứng tối thiểu64×88px thực tế; bấm rung trái/phải hữu hạn rồi chấm toàn đơn, khóa bấm lặp, deadline650ms. Tiếng chuông brass tổng hợp cục bộ0.75s dùng SceneSound, tôn trọng mute/effects/pause/resume/sleep/wake/shutdown; reduced motion bỏ rung và chuyển khối tức thì, vẫn kêu nếu chưa mute. Form/default/compiler/đáp án/campaign và immutable blueprint giữ nguyên, preview nháp/đã lưu/client/boss dùng cùng board. Runtime/art fingerprint invalidate gallery SC03 và consumer chung; ảnh thật cần server-confirm theo contract gallery.

HK13/shopVersion1: bảng đồ vật lệch trái, rổ nhỏ nằm riêng bên phải và thấy từ đầu. Chọn đáp án đúng thì chỉ nhóm đồ vật được hỏi bay lên phía trên miệng rổ, rơi xuống và nằm lại nhìn thấy trong lòng rổ; vành trước che phần chân vật, lưng rổ nằm sau vật. Vật thu về tối đa hai hàng trong miệng rổ, giữ kết quả ít nhất650ms sau lần rơi cuối; đồ còn lại giữ tại bảng. Reduced motion đặt vật vào cùng vị trí trong rổ ngay, không làm vật biến mất. Giữ nguyên dữ kiện/chấm/replay.

CTrain dùng canonical `city_train_modular`: đầu máy và toa rời cùng sheet, toa mốc và toa kéo dùng đúng cùng frame/scale260px. Đầu máy x450, toa sao x−140, chỗ trước x140 và chỗ sau x−420, cùng y535: bé lắp toa trước/sau **toa có ngôi sao**, không đặt trước đầu máy. Star gắn trên đúng toa mốc, prompt nói ngôi sao thay cờ không có thật. Toa khay cùng kích thước ở y875; đúng thì ẩn socket, snap và cả đoàn cùng chạy; sai giữ cấu trúc. Relation front/behind, validator/default/form/replay và đáp án giữ nguyên; compiler tạo prompt mới. Revision Admin lịch sử không bị ghi đè; saved payload/preview mới cần đối chiếu và lưu immutable revision qua Admin trước publish.

CStage/HK16 dùng sân khấu canonical scale đều cao500px tại (0,535), ô phía trước tại (300,790), ô phía sau tại (−290,390). Ô sau nhô ra bên trái cánh gà để dễ thấy và chạm; vật đặt sau lấy vị trí từ chính ô đích, nằm dưới lớp sân khấu. Khay vật y875 tách khỏi chân sân khấu. Preview/client/boss dùng chung bố cục; giữ nguyên relation, dữ kiện và chấm điểm.

## Dữ liệu, thao tác và animation

`shape-city-games.ts` là schema/default/validator/semantic replay, không là nguồn game độc lập. `cityVersion:1` phải khớp profile/mode/schemaVersion. Whitelist lớp 1 chỉ bốn hình phẳng và hai khối cube/cuboid. Hình đời sống ánh xạ từ canonical asset, không suy khối cầu từ hình tròn. Tọa độ slot, hình mẫu và kết quả lắp dùng cùng dữ liệu; support chỉ tham chiếu slot trước đó, không vòng lặp hoặc slot trùng tâm.

`ShapeCityBoard` dùng chung ở draft/saved preview, client và câu boss. Kéo–snap có đường chạm tương đương; hitbox tính theo kích thước hiển thị. Giữ state khi resize, giới hạn một chuyển động giao vật đang chạy, có deadline snap. Piece ID vật lý được theo dõi riêng với slot ID để không nhân bản hai bánh hay các khối giống nhau. Bưu điện chỉ giữ một kiện được chọn. Sai giữ mảnh đúng/pallet, trả đồ vị trí về nguồn. Robot chỉ dùng cho boss HK19; các board thường dùng Thỏ Trắng canonical, phản hồi bằng nhịp nảy hữu hạn, riêng SC04/HK15 không có Thỏ hoặc actor chở kiện. Trong trận boss Robot, board city không dựng helper Thỏ ở bất kỳ câu nào (cả BossRun và review_manifest), giữ avatar bé/Nene/Robot. Nhân vật trong cửa sổ là chim đưa thư frame awake, không nhân đôi Nene; avatar lấy từ chosenAvatarId qua LessonScene.

Phản hồi đúng có rèm mở/chủ nhà chào, xe thư chạy, bánh xe quay/xe lăn, toa tàu nối rồi chạy, chậu hoa bật FX, cần trục chở từng khối/pallet di chuyển, gói hàng SC04 di chuyển riêng tới ô đúng, hình ghép/nhóm đếm phản hồi theo dữ kiện. Motion hữu hạn tham gia FeedbackSequence; reduced motion chốt trạng thái thay vì chờ idle loop. Mỹ thuật/layer/timing/độ dễ đọc cần Founder review Canvas trước nghiệm thu.

Replay exact dùng semantic task, bỏ layoutSeed và dấu authoring khỏi identity; rank rebuild/chấm API và client phải đồng nhất. Retry sai giữ revision/đề gốc. City-house thay loại hình cần đếm trong miền đơn câu; payload nhiều loại giữ đủ danh sách hỏi.

## Boss nháp và bằng chứng xuất bản

Boss Robot dùng trình diễn “Con giúp Robot thắp sáng thành phố nhé!”: intro có10bóng đèn tắt (sprite cao tối đa140px, giãn cột/hàng130px, clamp theo viewport), mỗi nhiệm vụ hoàn tất bật thêm một đèn ở marker; số marker là số đèn đã sáng. Sau câu cuối hiện đủ10đèn sáng và lời khen1100ms (600ms reduced motion) rồi vào kết quả hiện có. Reuse canonical nene_newton_bulb và nene_newton_bulb-off phù hợp hình bóng điện, không dùng khúc gỗ hoặc số10 đứng riêng ở intro. Resolver presentation theo actor boss_geometry_robot áp dụng cả revision/campaign cũ kế thừa mặc định forest_log; giữ payload immutable và cách chấm/pool/proof, boss Rừng/Làng/Sông giữ presentation cũ. Thỏ trong nhiệm vụ con được bỏ theo context boss, không xóa asset hay bỏ Thỏ ở màn thường. Không thay cấu hình Admin hoặc tự publish.

Boss nháp có thể review trước khi publish các nguồn: API preview có Admin auth cấp các revision active ở trạng thái draft/published cùng vùng, có placement thường và đúng một câu hoàn chỉnh. Iframe chỉ nhận qua parent origin/session đúng, kiểm lớp/vùng/version/ID duy nhất; giữ snapshots trong memory riêng của boss. Không đưa draft vào public catalog, local storage hoặc quyền chơi của bé.

Khi chưa đủ mười nguồn publish, phiên có `authoringReviewOnly` và nút xác nhận xuất bản bị khóa. Backend accept vẫn dùng validatePublishedBossPreview và kiểm mỗi revision nguồn active/published/placement thường; không nới proof. Khi đủ nguồn publish, chơi thử boss lại bằng pool công khai để có bằng chứng hợp lệ.

## Gallery và kiểm chứng

Thay runtime/art/default làm đổi fingerprint theo cơ chế gallery hiện hành; card chỉ tải WebP server đã xác nhận. Không tự capture khi mount hoặc dùng ảnh mockup thay gameplay. Dùng Thử lại ảnh cho từng mẫu mới hoặc đồng bộ ảnh thiếu/lệch; Founder review ảnh thật và Canvas trước publish. Nền map candidate cần kiểm seam riêng, không suy ảnh gameplay thành nghiệm thu đường đi.

Chạy `pnpm check:shape-city`, `pnpm check:teacher-forms`, `pnpm check:template-gallery`, typecheck Game/Web và build Game. Kiểm source/domain không thay Founder manual desktop/mobile, kéo/chạm đúng–sai, mute/hints/reduced motion/resize, boss mười game và gallery live. Trạng thái thực tế/checks/pending ghi duy nhất trong nhật ký.
