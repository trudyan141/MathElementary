Gallery batch/upload/status có deadline30giây, resume từ trạng thái server khi hết hạn; không mất ảnh đã lưu. Capture/handshake có deadline riêng theo [contract gallery](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md).

Kiểm gate hồi quy dùng catalog/seed mở rộng và campaign theo revision; OCR hợp lệ lưu nháp/pending, Admin xác nhận preview đúng revision rồi mới xuất bản. Preview không đọc bộ nhớ hồ sơ/map của bé; ID trạm thiếu trong catalog được khóa. Chạy `pnpm check:phase1` và `pnpm check:phase2` cùng các check domain khi sửa luồng này.

Lâu Đài dùng [contract map/chinh phục sáu đảo](docs/phases/phase-03-grade1-expansion/time-castle-map-contract.md): Admin lưu nháp/xuất bản map qua pipeline chung, client đọc snapshot published; popup Rồng có hai frame vỗ tay và chỉ chúc hoàn tất Vương Quốc khi đủ boss sáu vùng của đúng hồ sơ. Gate cuối theo [3.F](docs/phases/phase-03-grade1-expansion/verification-and-release.md), evidence tại [nhật ký](docs/CHANGELOG.md#time-castle-plan-2026-10-11).

NPC hướng dẫn Lâu Đài đứng ở lề trái trong mọi game thường/nguồn boss; lề phải dành cho Rồng và tiến độ. Token Cú/Rùa ở các bài hẹn vẫn theo ô chọn. [Contract Lâu Đài](docs/phases/phase-03-grade1-expansion/mechanic-contracts.md#lâu-đài--castleversion1).

TG09 ẩn tên thứ của ngày đích bằng “?”, giữ số ngày và cho thẻ bay vào khi chạm/kéo. TG10/TG11 dùng chung header xanh cao hơn, số1–2–3 căn giữa. [Contract lịch/hẹn](docs/phases/phase-03-grade1-expansion/mechanic-contracts.md#lâu-đài--castleversion1).

Bài Hôm qua đặt ô đích bên trái Hôm nay. Các bài thứ còn thiếu/hôm qua/ngày mai cho chạm hoặc kéo thẻ vào ô “?”, hiện rõ thứ đã chọn trước khi chấm; vé ngày–giờ đặt tên thứ trong header xanh. [Contract lịch Lâu Đài](docs/phases/phase-03-grade1-expansion/mechanic-contracts.md#lâu-đài--castleversion1).

Nút làm xong trong các game dùng chuông Chibi chung: bấm rung chuông và phát tiếng chuông, rồi chấm theo luật của trò. [Contract chuông](docs/phases/phase-03-grade1-expansion/mechanic-contracts.md#chuông-hoàn-thành-dùng-chung).

TG02 lắp đồng hồ: nhãn Kim giờ/Kim phút nằm trong header xanh cao hơn; thả kim chọn ngay ô nhận; chạm Kim giờ/Kim phút để đổi điều khiển. Ô mint và dấu sao trên ô/mặt số chỉ kim đang chỉnh; kéo mặt số hoặc +1 chỉ đổi kim đó. [Contract Thời gian](docs/phases/phase-03-grade1-expansion/mechanic-contracts.md#lâu-đài--castleversion1).

Núi dùng authored snapshot chung Sông/City, prerequisite boss City hoặc Vượt cấp chung; capability không tự xuất bản/mở map Admin. [Các bước Founder kiểm client](docs/phases/phase-03-grade1-expansion/phase3-after-mountain-review-2026-10-11.md#founder-kiểm-tuyến-client-như-thế-nào).

Lộ trình sau Núi: [plan đảo cuối Lâu Đài Thời Gian](docs/phases/phase-03-grade1-expansion/time-castle-founder-review-2026-10-11.md) đề xuất12trạm thường+1boss, hai họ trò mới lắp hai kim/lịch hẹn; có action lưu cả bộ TG01–TG13 ở Kho game → Lớp1 → Lâu Đài để Founder test chung trước publish; sau đó nghiệm thu sáu đảo3.F. [Checklist tiếp nối](docs/phases/phase-03-grade1-expansion/phase3-after-mountain-review-2026-10-11.md); publish game, publish map, release client và deploy là các bước riêng.

Boss Núi DL15 dùng bố cục chung cho giới thiệu và hoàn thành: hai hàng cờ phía trên cửa, số10 riêng bên trái, trạm đóng/mở không bị che; nút Giúp bạn ấy thẳng tâm cửa. [Contract Núi](docs/phases/phase-03-grade1-expansion/measurement-mountain-remaining-contract.md#dl15-cờ-không-che-trạm-ngắm-sao).

Núi DL09/DL14 dùng font Canvas hợp lệ và số đoán căn giữa bảng; DL12/DL13 đặt cầu ngang lòng sông, ba ván cùng đầu trái và kéo thả để đo/gắn. DL14 mở thước tự căn về0 và hiện đáp án ngay. Contract tại [Núi DL03–DL15](docs/phases/phase-03-grade1-expansion/measurement-mountain-remaining-contract.md).

Bộ game thành phố dùng Thỏ Trắng ở màn thường, Robot chỉ ở boss; boss Robot dùng10đèn bật dần (đèn intro lớn, cao tối đa140px) thay khúc gỗ và không có Thỏ trong các câu chơi; SC01 có nhãn Nhà mẫu/Nhà làm cỡ32px đồng nhất với Mẫu/Con ghép với khai báo font Canvas hợp lệ và Thỏ Trắng đứng tách khỏi chân nhà; hình tham chiếu có nhãn Mẫu, đồ vật ghép đúng bay lên lệch phải và dưới mẫu để tách hai hình, hòm thư dùng frame mở/đóng, xe thư lớn chạy dưới mặt đường kèm khói và động cơ có sẵn và rổ cửa hàng nằm ngoài bảng. HK13 cho vật bay lên rồi rơi vào lòng rổ, nằm lại giữa lưng rổ và vành trước; reduced motion giữ cùng kết quả tĩnh. SC03/HK09 dùng dây neo liên tục từ đầu cần cẩu tới móc, khối gạch đi cùng móc và nằm giữa mặt gỗ khi thả, nút chuông giao hàng rung/kêu khi bấm (tôn trọng mute/reduced motion). SC04/HK15 chỉ kéo gói hàng vào ô, không gắn Thỏ Trắng lên kiện. Preview/Admin và client dùng chung renderer; xem [contract bố cục](docs/phases/phase-03-grade1-expansion/shape-city-games-contract.md#bố-cục-tham-chiếu-và-nhận-đồ). HK16 dùng sân khấu lớn cao500px, ô trước/sau dời theo sân khấu và vật sau giữ đúng lớp che. HK06 dùng đầu máy/toa rời đồng bộ, đặt trước/sau toa có ngôi sao trong dãy phía sau đầu máy.

Các trạm còn lại của Núi theo [contract DL03–DL15](docs/phases/phase-03-grade1-expansion/measurement-mountain-remaining-contract.md): 12 mẫu tương tác công khai, bộ authoring 13 bản nháp trong Kho game và Yeti chọn10 nguồn published. `pnpm check:mountain-activities` kiểm compiler/replay, state thao tác, hit-test/asset/preload và proposal Admin; game instance/revision/gallery/QA theo nhật ký Núi. DL03 dùng bàn lớn giữ tỉ lệ chứa hai hàng; DL04/DL14 chỉ kéo trực tiếp vật cần đo theo vị trí vật và offset cầm; không có kẹp rời. Bộ kiểm bao phủ mép mặt bàn thật, kéo từ hai đầu/giữa, thả sai và chạm thay thế; cần Founder kiểm Canvas và cập nhật ảnh gallery qua luồng Admin. Khối tạo nháp Núi tự ẩn khi server xác nhận đủ DL03–DL15, kể cả sau reload; phần thiếu/lỗi vẫn hiện để tiếp tục. Game đã lưu được xem/sửa ở danh sách Kho game. DL05 có chuỗi kéo tới vạch–khép–tách vải–rời cảnh, đoạn dư giữ trên bàn; reduced motion chốt cùng kết quả và feedback chờ xong mới chuyển màn. DL09 đánh dấu vòng trên/móc và dóng sang thước, có caption riêng; chỉ đo dây, không tính chiều cao giỏ. DL10 xếp cầu ngang cho Alpaca chạy, DL11 có ô nhận nhãn và kéo/chạm theo hàng trên xuống, DL12 tách khay ba ván cùng đầu trái khỏi cầu/xe dưới bảng đề; kiểm cả trạng thái đã đặt vật.

# 🌲 Vùng đất toán học

Màn đầu Núi theo [contract DL01 — Ván nào dài hơn?](docs/phases/phase-03-grade1-expansion/measurement-mountain-dl01-contract.md): profile `mountain-plank-compare` trong Kho mẫu, form Tạo–Sửa/OCR, compiler/replay và renderer preview/client chung; hai ván cùng đầu trái, không số đo, Alpaca nhận ván lên xe. Shared family chứa nền xưởng/bàn/ván/xe/action rời; `pnpm check:measurement-mountain` kiểm28cặp/56bố cục và source parity. Giữ policy hai lượt,15trạm/bốn trò mới MN01–MN04 và I1–I3; instance Admin/publish/gallery/manual QA theo [nhật ký Núi](docs/CHANGELOG.md#measurement-mountain-plan-2026-10-09).

[Concept DL01 V3](docs/ui-mockups/phase3/measurement-mountain-dl01-concept-v3.png) là tham chiếu bố cục sân xưởng; asset runtime phải generate rời, không crop concept hoặc dùng làm ảnh Kho game.

Hitbox DL01 căn theo toàn bộ tấm ván và origin-normalization của Phaser Container; bộ kiểm đo điểm đầu/giữa/cuối, mép trên/dưới ở ba kích thước hiển thị, cùng thao tác mouse/touch và hủy pointer.

Màn tiếp theo theo [contract DL02 — Cột cờ nào cao hơn?](docs/phases/phase-03-grade1-expansion/measurement-mountain-dl02-contract.md): so hai cột chung mặt sàn, không số đo; chọn đúng mới treo cờ. Concept là tham khảo; nền sân/cột/cờ phải là asset rời có geometry/anchors, không lấy pixel mockup. Tiến độ và gate thực tế tra nhật ký Núi. Profile `mountain-pole-compare` có form Tạo–Sửa/OCR, compiler, replay15cặp/30bố cục và renderer chung; shared family sân/cột/cờ/action Alpaca có prompt và anchors. `pnpm check:measurement-mountain` kiểm cả DL01/DL02, gồm hit-test Phaser thực và deadline phần thưởng. Instance DL02 phải lưu Admin trước publish/placement.

Bản đồ Núi Đo Lường dùng editor chung tại Admin → Quản lý bản đồ → Lớp1 → `/maps/1/measurement_mountain`: xem trạm Admin hoặc chủ động bật15node minh họa khi tuyến rỗng; lưu immutable draft/CAS không mở đảo. Capability review tách runtime/release; nền canonical V2 có chứng nhận nối mép, nhưng runtime/nội dung và manual QA vẫn là gate publish. Preview dùng cùng logical viewport1920–2560×1080 của client, FIT theo khung; đổi kích thước sẽ clamp lại tuyến. [Contract G1](docs/phases/phase-03-grade1-expansion/measurement-mountain-map-contract.md) giữ concept tham khảo và art runtime độc lập, không dùng ảnh concept cho gameplay/gallery. Client playable/snapshot Núi thuộc gate phát hành sau; [tiến độ và QA](docs/CHANGELOG.md#measurement-mountain-plan-2026-10-09) ở nhật ký.

Bộ game Thành Phố Hình Khối được review tại Admin → Quản lý bản đồ → Lớp 1 → `/maps/1/shape_city`: mapping HK01–HK19 giữ provenance của bộ thiết kế; game hiện hành có link Review Canvas/Sửa theo immutable revision Admin. Nút lưu chỉ tạo bản nháp còn thiếu, không xuất bản hoặc mở đảo. Boss nháp có pool review riêng; xác nhận xuất bản vẫn yêu cầu mười nguồn published. Xem [contract bộ game](docs/phases/phase-03-grade1-expansion/shape-city-games-contract.md) và [evidence/pending](docs/CHANGELOG.md#shape-city-plan-2026-10-07). Kiểm offline `pnpm check:shape-city`; Founder manual Canvas/gallery trước publish. Liên kết bộ/trạm dùng bảng `game_authoring_set_entries` trong schema chuẩn; POST lưu nháp provision additive có transaction, GET không chạy DDL. Kiểm riêng provenance bằng `pnpm check:shape-city-authoring`.



HK01/HK18 dùng bộ cánh cửa mint–kem đồng bộ khung thành phố, tách hai frame từ một sprite; runtime chung preview/client, không dùng cánh Rừng. Chi tiết căn khớp và gate review tại [contract HK01](docs/phases/phase-03-grade1-expansion/shape-city-hk01-contract.md).

HK01 dùng mẫu **Biển báo cổng thành** (`city-gate`) trong Kho game: `/games/new?template=city-gate&region=shape_city`. Form/default/gallery dùng chung cấu hình; preview và client dùng `Gameplay03FScene`, hai miếng thấy cùng màn, ghép đủ thì cổng mở. Vùng chưa phát hành có thể soạn draft; lưu draft không mở đảo. Tạo/Sửa/OCR giữ version/mapping; cần saved preview/Founder acceptance và gallery server-confirm trước publish. Xem [contract HK01](docs/phases/phase-03-grade1-expansion/shape-city-hk01-contract.md) và [nhật ký](docs/CHANGELOG.md#shape-city-plan-2026-10-07).

Thành Phố Hình Khối: Admin → Quản lý bản đồ → Lớp1 → `/maps/1/shape_city` dùng cùng editor review/publish map với Sông, lấy placements/revisions Admin hiện hành thay fixture19. Một nút Xuất bản tự mở vùng biên tập nếu cần, lưu immutable draft, promote qua CAS và mở phát hành; Canvas xem trước không khóa hành động. Khi đã phát hành có nút Đóng bản đồ; không tạo lại game đã bỏ. Client dùng snapshot30s/revalidate8s, node/path/bounds chung và panel native2–3; quyền vào sau boss Sông hoặc Vượt cấp/Easter egg chung, backend completion kiểm cùng release/quyền. Gate nền dùng chứng nhận native seam hoặc chấp thuận lặp của Founder theo asset; City V2 được dùng dù mép chưa trùng tuyệt đối, không đổi chứng nhận pixel. Robot chinh phục dùng `boss_geometry_robot_clap` hai frame thật180ms hữu hạn, reduced motion giữ closed. Xem [contract map](docs/phases/phase-03-grade1-expansion/shape-city-map-contract.md), [plan](docs/phases/phase-03-grade1-expansion/shape-city-founder-review-2026-10-07.md) và [evidence/pending](docs/CHANGELOG.md#shape-city-plan-2026-10-07).
Thư viện ảnh Admin giữ ảnh gần nhất theo mã mẫu khi phiên bản lệch, có lý do/mã lỗi và cho đồng bộ riêng card hoặc nhóm ảnh lệch/thiếu. Metadata Postgres, WebP immutable R2, batch chịu lỗi từng mẫu và server xác nhận file; job cấp cấu hình chụp từ backend, lệch phiên bản kết nối lại/resume tối đa một lần và báo đúng mẫu/phần lệch; cần migration gallery v2 trước rollout. [Contract gallery](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md#contract-api-và-metadata-v2), [hướng dẫn migration](SETUP_AND_DEPLOYMENT.md#gallery-v2--migration-và-sử-dụng).

Sông trong client dùng map revision/placements Admin qua snapshot30s, revalidate8s và panel nền V5 lặp nguyên hướng. Runtime capability source đã hỗ trợ Sông; để bé vào cần **map đã xuất bản**, ít nhất10 game thường và một boss, cùng tiến độ hoàn thành boss Làng Cộng hoặc quyền cha mẹ. Quyền cha mẹ dùng **Vượt cấp** chung theo childId; không có công tắc riêng cho Sông. Vượt cấp chỉ áp dụng đảo đã triển khai và phát hành, không tạo completed/thưởng. Admin → **Quản lý bản đồ** (`/maps`) → chọn lớp → chọn đảo → review Canvas → **Xuất bản bản đồ Sông**. Không cần chỉnh tọa độ/mã nền hoặc lưu nháp thủ công: riêng Sông nút xuất bản tự lưu preset V5 với tuyến cao thấp và đường nối cong cùng style nâu của Rừng/Làng (`PATH_TRAIL_STYLE`), rồi promote immutable revision qua CAS. Không cần tạo lại game đã publish. Manager hiển thị trạng thái và nút Xuất bản/Đóng theo capability của từng lớp/đảo; đóng giữ game/revision/tiến độ. Explicit state mutation provision bảng additive `game_map_release_controls` (schema.sql cũng có), không cần ENV mới. Client đọc `/api/learning/map-availability`; catalog/region-map tôn trọng close. Kiểm `pnpm check:map-management`. Sông mở bằng gia đình dùng cùng tan mây/bể khóa3s của Làng, seen theo childId/lớp/đảo và chỉ ghi sau hoàn tất. Preview/client dừng kéo ở trạm cuối + đệm nhỏ; nền lặp không kéo vô tận. Trạng thái đầu trang đọc server; không thay thế kiểm tải trên thiết bị bé. [Contract](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md#hợp-đồng-client-path-và-mở-sông) · [Evidence/pending](docs/CHANGELOG.md#subtraction-river-current-handoff).

Kế hoạch hoàn tất và mở Sông cho bé: [plan Sông §15](docs/phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md#15-hoàn-tất-sông-và-mở-cho-bé-trước-đảo-tiếp-theo). Nối path từ map/placements Admin, progression và quyền cha mẹ, popup Hải Ly và gallery trước bàn giao; publish game không tự bật runtime release.

Trước release PROD Sông, theo [checklist chuyển môi trường](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md#checklist-chuyển-sông-lên-prod): deploy Web trước Game, kiểm schema và map/game/revision ở database PROD, giữ history và kiểm gallery hiện hành. Lưu cài đặt gia đình chỉ gửi trường API hợp lệ để hồ sơ cache cũ không gửi lại quyền riêng đã bỏ. Popup chinh phục Sông preload `boss_subtraction_beaver_clap` từ shared registry, đổi hai frame vỗ tay bằng nhịp chung180ms hữu hạn; reduced motion dùng pose tĩnh.

Boss Hải Ly giữ bến có lựa chọn **Ngẫu nhiên 10 game đã xuất bản trong Sông Phép Trừ** trong form Tạo/Sửa B10. Mỗi lượt lấy 10 game khác nhau từ catalog placement Admin hiện hành, dùng toàn bộ runtime của game và pin revision đến hết lượt; không chạy 10 cấu hình chép cũ. Kiểm offline bằng `pnpm check:subtraction-boss`. [Contract](docs/phases/phase-03-grade1-expansion/content-admin-integration.md#boss-sông-chọn-10-game-đã-xuất-bản) · [Nhật ký](docs/CHANGELOG.md#river-published-boss-pool-2026-10-06).

Sau khi cập nhật Web/Game cùng runtime `phase3-v25-boss-preview-flow`, tải lại trang chơi thử boss rồi bấm **Chơi thử / Khởi động lại**. Preview chuyển vòng từ game con đang chạy; xác nhận chấm đúng10 game nguồn và toàn bộ câu của từng game. Kiểm offline gồm luồng10 vòng và proof publish bằng `pnpm check:subtraction-boss`; không cần sửa dữ kiện hoặc tạo lại v2 chỉ để nhận bản sửa runtime.

Boss Sông kết thúc chơi thử bằng `VictoryScene` chung: sao lần lượt hiện, rương mở, hạt sồi bay về bộ đếm, avatar đã chọn/Nene và Hải Ly canonical nhún mừng trên nền vịnh. Reduced motion dùng trình bày tĩnh của màn thưởng. Preview chỉ minh họa quà theo campaign policy, không ghi thưởng/tiến độ hoặc lời chúc chinh phục lần đầu; nút đóng trở về trang preview. Lượt chơi thật tiếp tục dùng kết quả đã ghi và gate chinh phục đảo hiện hành. Không cần tạo revision nội dung mới khi chỉ cập nhật runtime trình bày.

Trang **Chương trình & kỹ năng** có công tắc **Đã đối chiếu SGK** cho kỹ năng có sẵn: Admin có quyền xuất bản bật/tắt và lưu ngay, không cần nhập lại mã hoặc tạo kỹ năng khác. Bật sau khi kiểm ấn bản SGK; tắt chặn lần publish tiếp theo và không tự ẩn game đã xuất bản. [Contract](docs/phases/phase-03-grade1-expansion/content-admin-integration.md#đối-chiếu-sgk-cho-kỹ-năng-có-sẵn) · [Nhật ký](docs/CHANGELOG.md#curriculum-verification-switch-2026-10-06).


Đèn hoa sen về bến (R09) là mẫu task_variant cấu hình trong Kho game: default14−3, miền10/20 trừ không nhớ, quan sát toàn bộ đèn trong một view rồi chọn số còn ở vịnh. Tạo/Sửa/OCR và preview/client dùng cùng compiler/runtime; lưu nháp và Founder thử trước khi xuất bản/thay placement. [Contract R09](docs/phases/phase-03-grade1-expansion/mechanic-contracts.md#đèn-hoa-sen-về-bến--r09), [nhật ký](docs/CHANGELOG.md#river-within20-replacement-review-2026-10-06).


Boss Rừng/Làng tiếp tục phiên đã lưu: yêu cầu tạo câu trong lifecycle `create()` chờ sự kiện Phaser `create` (scene đã RUNNING), có hủy khi shutdown hoặc thay yêu cầu. Kiểm tra hồi quy offline bằng `node scripts/check-boss-continuation.cjs`; sau triển khai Game, kiểm thủ công trên iPhone việc chuyển vòng và tắt/mở lại boss. Chi tiết tại [nhật ký](docs/CHANGELOG.md#boss-grey-screen-2026-10-06).

[Nhật ký dự án duy nhất](docs/CHANGELOG.md) · [Quy tắc tài liệu](docs/documentation-policy.md)
> ⚡ **HƯỚNG DẪN CẤU HÌNH, THIẾT LẬP DB & DEPLOY NHANH:** Xem ngay tài liệu tinh gọn tại 👉 [**SETUP_AND_DEPLOYMENT.md**](SETUP_AND_DEPLOYMENT.md) (Hướng dẫn ENV, kết nối Neon Postgres, chạy local dev và deploy Vercel 2 projects).

**Sửa hiệu năng chuyển scene — 03/10/2026:** Phaser có thể tô lại nền camera ngay cả khi tắt clear toàn Canvas, nên cách giữ pixel buffer trước đó không đảm bảo giữ cảnh cũ. Handoff nay chụp Canvas một lần vào snapshot Canvas DOM tĩnh phủ đúng vùng game; Phaser render scene đích bình thường bên dưới. Snapshot được định vị lại khi resize/fullscreen và gỡ sau frame đầu của scene đích; không vẽ snapshot lặp bằng JavaScript. Xem [ghi chú triển khai](docs/CHANGELOG.md#log-0079). Founder manual QA pending; không thay ENV.

**Boss Rừng — sửa chớp nền khi vào/chuyển lượt:** Nếu đã có boss context, scene điều phối bỏ qua lần gọi catalog bất đồng bộ và chuyển thẳng đến màn giới thiệu hoặc lượt kế tiếp. Chỉ lượt vào boss mới tải catalog; trong lúc chờ, nền rừng và thông báo chuẩn bị được vẽ ngay để không lộ nền nâu. Số lượt còn lại được căn giữa bảng gỗ; bảng nhấc lên và các khúc gỗ được đặt thấp hơn để có khoảng cách. Không thêm biến môi trường. Cần Founder manual QA vì không tự mở trình duyệt.

**Đáp án mini-game không trùng — 03/10/2026:** Bộ sinh lượt chơi lại và compiler kiểm tra đáp án số duy nhất cho thẻ tổng 03S, thẻ số 03R và lựa chọn số/rổ 03N. Mẫu có tổng, số lượng hoặc giá trị lựa chọn trùng bị từ chối trước khi chơi; lượt practice sinh các giá trị khác nhau. Runtime revision `phase2-pinned-v15-unique-answer-options`; Game/Web typecheck PASS, visual/gameplay QA pending.

Khi chạy `pnpm db:seed:phase2`, seed sắp lại 18 trạm Forest canonical trước các placement Admin đã có, giữ nguyên thứ tự tương đối và quan hệ prerequisite của các placement đó.

**Tủ đồ — sửa theo phản hồi 01/10/2026:** Có công tắc bật/tắt đồ đã sở hữu, Mặc vào/Tháo ra và thử/hoàn tác tách khỏi dữ liệu lưu; `unequip` đồng bộ offline/API không mất đồ, tiền hay slot khác. Khay gỗ riêng không còn sao trên đầu; bờm được generate lại dạng vòng ôm đỉnh đầu, frame cánh và các phụ kiện đo theo silhouette thật để tránh clip. Fit dùng điểm neo riêng cho ba hero/bốn góc và override từng cặp, có hợp đồng kiểm đủ matrix trước khi mở thêm đến 12 nhân vật; chín hero còn lại vẫn deferred. Xem [hợp đồng màn 06](docs/phases/phase-01-mvp-client/03-client-ui-animation.md). Kiểm logic: `node scripts/check-closet-loop.cjs`; kiểm PNG/frame: `python3 scripts/check-closet-assets.py` (Pillow). Manual review tại [Tủ đồ](http://localhost:5174/?scene=06); Founder đã xác nhận fix hoàn tất và Phase1 DONE.

Miu có pose cùng nhân vật với đỉnh đầu trống chỉ khi thử/mặc món đội đầu, tránh chồng hai lớp tai; tháo/hoàn tác trở lại ảnh gốc. Asset và prompt riêng đã đăng ký, không đổi `chosenAvatarId`. Typecheck/build, kiểm tủ đồ và 20 silhouette PNG PASS; toàn bộ headless Phase 1 PASS trước bổ sung pose này, Founder đã xác nhận hoàn tất; agent không tự mở browser.

**Review Founder 01/10/2026:** [Plan và tiến độ 12 phản hồi](docs/phases/phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026) đã triển khai để manual review: branding, vương quốc landing, tối đa 3 hồ sơ độc lập, tủ đồ/cài đặt, sửa layout/summary/cờ/sao/mây, khung yêu cầu ON, auto hints OFF và Chơi mới deterministic cho 10 trạm. Ba model MVP/9 khóa giữ nguyên. Client/API/schema đã sửa; OAuth/Neon thật và visual acceptance còn chờ. Không tự mở browser.

> **Scope nhân vật Phase 1 — Founder xác nhận 01/10/2026:** Chỉ `chibi_bo_superman`, `chibi_miu_cat`, `chibi_dino` được chọn. Hoàn thiện asset/action mà các màn thực sự cần cho cả 3; 9 ID còn lại trong catalog 12 nhân vật hiển thị khóa/Sắp ra mắt và chưa generate/unlock ở Phase 1. Catalog identity 12 nhân vật được giữ cho giai đoạn sau. Mọi checklist “đủ 12” dưới đây phải được hiểu theo scope này, không phải điều kiện hoàn tất MVP.

> **Tựa game phiêu lưu toán học 2D Canvas đích thực dành cho trẻ em lớp 1 (5–7 tuổi) và gia đình Việt Nam.**  
> Game hỗ trợ học toán vui vẻ; tham chiếu SGK **"Kết nối tri thức với cuộc sống"** là tùy chọn, không bắt buộc bám sát hay phủ đủ chương trình.

---


Bộ model/action của12bạn Chibi theo [character-asset-family.md](docs/phases/phase-01-mvp-client/character-asset-family.md). Cả12bạn chọn được theo catalog client/server chung, lưu hồ sơ và vào bản đồ/gameplay bằng đúng `chosenAvatarId`. Màn tạo hồ sơ chỉ preload24strip blink/greet WebP256px; roster chỉ tải blink của hồ sơ đang có. Build/deploy Game và Web cùng revision để API nhận9ID mới; không migration/ENV mới. Phụ kiện tủ đồ9bạn mới chờ fit riêng, màn hiện thông báo an toàn; không gắn đồ/nhân vật thay thế. Source checks không thay Founder Canvas/device QA.

## 📌 1. Giới Thiệu Dự Án & Triết Lý Thiết Kế

**Math for Kids** không phải là một "web app trắc nghiệm số hóa bài tập", mà là một **tựa game 2D đích thực** được thiết kế từ gốc nhằm mang lại niềm vui, sự tự tin và trải nghiệm học toán không áp lực cho trẻ em bước vào Lớp 1:

1. **Định Vị Game Client Đích Thực (Canvas 2D Phaser 4.2.1):**
   - 100% đồ họa phong cách **Chibi Storybook ấm áp**, viền nét vẽ tay màu nâu sô-cô-la `#5C3D2E` (3–4px).
   - **Tuyệt đối không dùng icon HTML/SVG web, font icon (Lucide, FontAwesome...) hay Unicode thô**. Toàn bộ icon (sao, quả sồi, chiếc lá, cành cây, trái tim, nút bấm...) là Game Sprites vẽ tay riêng biệt.
   - Phản hồi xúc giác sống động (**Game Juice**): Squash & Stretch nảy co dãn đàn hồi khi chạm, nam châm hút khi kéo-thả đúng ($< 50\text{px}$), rung nhẹ jiggle và âm thanh _bloop_ dịu êm khi chưa đúng.
2. **Thiết Kế Thân Thiện Tâm Lý Trẻ (Zero-Text UI & Voice First):**
   - Vùng cảm ứng lớn (Hitbox $\ge 64\text{px} \times 88\text{px}$), phù hợp ngón tay nhỏ của trẻ trên màn hình cảm ứng.
   - Không áp lực chữ viết: hướng dẫn của từng câu được đọc thành tiếng ngay khi hiện câu hỏi; cơ chế gợi ý sau 3 giây vẫn hoạt động độc lập. Giọng đọc ưu tiên browser/Web Speech; thiếu API/giọng Việt, báo lỗi hoặc không bắt đầu sau 1,5s thì dùng Edge TTS giọng nữ Ava Natural đa ngôn ngữ từ backend. Tôn trọng tắt tiếng/giọng đọc.
   - Bài đếm hình 03Q xáo vị trí đáp án đúng ở từng câu; thường đổi vị trí so với câu trước, đôi lúc mới giữ nguyên vị trí hai câu liên tiếp.
3. **Đánh Giá Năng Lực 3 Mức Độ Dịu Êm & Nút "Làm Lại Câu Sai":**
   - Áp dụng thang 3 mức độ nhận thức của Bộ GD&ĐT nhưng chuyển hóa thành biểu tượng thiên nhiên ấm áp:
     - 🍃 **Mức 1: Chiếc lá** _(Nhận biết nhanh nhạy)_
     - 🪵 **Mức 2: Cành cây** _(Tính toán vững vàng)_
     - ⭐ **Mức 3: Ngôi sao** _(Thử thách thông minh)_
   - Không dùng điểm số % khô khan, không có dấu X đỏ hay âm thanh buzzer phạt.
   - Nút to bản **"LÀM LẠI CÂU SAI"** tại màn kết quả và Sổ nhật ký: **chỉ gom đúng các câu bé làm chưa đúng** trong lượt vừa chơi để ôn luyện tức thì, bảo toàn các câu đã làm đúng. **Khi bé hoàn thành câu làm lại, hệ thống thưởng 5 hạt sồi động viên sự chăm chỉ của bé chứ không phải bằng 0** (không cộng sao để bảo toàn chuẩn đánh giá).
4. **Trải Nghiệm Thống Nhất Trẻ Em & Cha Mẹ:**
   - Bé và cha mẹ cùng dùng chung tài khoản/hồ sơ trên Game Client.
   - Mở **Sổ Nhật Ký Thám Hiểm (Màn 07)** trực tiếp từ avatar nhân vật trên bản đồ để theo dõi tiến độ, thời gian chơi và lời khuyên ấm áp từ Sóc Nene.
   - Không tách dashboard SaaS riêng cho phụ huynh. Phân hệ `apps/web` đảm nhận vai trò Backend API & Authentication (Next.js Route Handlers: `/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts`) tích hợp Better Auth với Google OAuth và cơ sở dữ liệu Neon Postgres từ Phase 1; giao diện Admin CMS Web UI chỉ dành riêng cho quản trị viên ở Phase 2. Bé và phụ huynh tuyệt đối không sửa nội dung game.
5. **Tối Ưu Hóa Hình Ảnh & Hiệu Năng Vận Hành (Performance & Asset Optimization):**
   - **Đã triển khai 01/10/2026, chờ manual QA:** 147 ảnh giữ nguyên kích thước/alpha/pixel nhìn thấy; derivative **132,35 → 85,19 MiB (−35,6%)**, boot+landing **13,48 → 8,00 MiB (−40,7%)**. PNG canonical vẫn nguyên vẹn; build chọn lossless WebP/PNG nhỏ hơn và hash URL, không tải cả hai bản.
   - **Cache & dữ liệu:** Phaser tách chunk tái sử dụng; SW giữ content-addressed assets qua app update và migrate ảnh đã cache khi revision đổi. Admin dùng TanStack Query v5 theo tài khoản, đọc TTL60s/curriculum5phút, mutation server-confirmed; games/documents/exams/families phân trang25, cap100 và stable cursor. Dashboard giảm6→2 query; sync400attempts dùng multi-row SQL, IDB import batch250; inbox cache30s theo tài khoản/bé/generation.
   - **Tủ đồ:** Xoay chỉ dựng lại actor/pedestal/phụ kiện, giữ background/trays/buttons và hitbox; không đổi fit, Miu variant, giá, preview, ON/OFF hay ví. 20 lần xoay:80 object allocations trong fixture hai phụ kiện, baseline700; đây không phải số đo FPS.
   - **Evidence/handoff:** [Báo cáo implementation và checklist manual](docs/CHANGELOG.md#log-0079), [plan được Founder duyệt](docs/phases/phase-02-admin-platform/performance-optimization-plan.md). `pnpm check:performance` dùng PostgreSQL in-memory, không kết nối DB thật. `?perf=1` bật diagnostics nội bộ; xem `window.mathKidsPerformance.snapshot()` trong console, tắt mặc định.
   - **Release fixes 01/10/2026:** Inbox/complete kiểm tra session và parent–child ownership; phát thưởng theo proof server + ledger một lần, giữ ví/tủ đồ; xóa hồ sơ dọn FK exam. Toàn bộ game API dùng `VITE_API_BASE_URL` hoặc proxy cùng origin; API động/no-store, CORS whitelist chính xác `GAME_ORIGIN`, cookie production HTTPS. `pnpm check:exam-security` dùng schema thật trên PostgreSQL in-memory, không đọc ENV hay sửa DB thật. Phase 2.4 đã có pinned gameplay adapter và API ghi run/response; đề chưa hỗ trợ bị chặn, không chạy nhầm campaign. Xem report trước production test.
   - **Canvas & atlas:** Game dùng `Phaser.CANVAS`, không dùng chỉ số WebGL batching/VRAM làm bằng chứng tối ưu. Atlas tối đa 2048×2048 theo chuẩn dự án; lựa chọn nhóm dựa trên request count/decoded memory, không ép toàn kho vào atlas.
   - **Ngân sách mục tiêu:** Preload mỗi view $< 4\text{MB}$ (mục tiêu $1.5–2.5\text{MB}$); decoded texture working set mục tiêu $\le 100\text{MiB}$. Chỉ release scene-only textures hết consumer, pin shared/active hero/overlay; không xóa shared textures mỗi lần đổi scene.
   - **Đo nghiệm thu:** Mục tiêu 60 FPS và Web CMS LCP $\le 2.5\text{s}$ / INP $\le 200\text{ms}$ cần evidence thiết bị thật; chưa đo trong audit này. Founder manual QA, không tự mở browser test.
6. **Tính Đồng Nhất Nhân Vật Xuyên Suốt & Bộ Sưu Tập 12 Nhân Vật Chibi (Character Continuity Guarantee):**
   - **Trọn bộ 12 hình mẫu Chibi 2D:** Thiết kế sẵn theo chuẩn Phụ lục K (`chibi_bo_superman`, `chibi_miu_cat`, `chibi_dino`, `chibi_tho`, `chibi_gautruc`, `chibi_duahau`, `chibi_caodo`, `chibi_phihanhgia`, `chibi_phuthuy`, `chibi_cuubong`, `chibi_hovan`, `chibi_rongcon`).
   - **Màn 01 3D Carousel & Tùy biến:** Băng chuyền 3D xoay vòng mượt mà, hỗ trợ vuốt chạm cảm ứng, 2 nút mũi tên gỗ chạm khắc to bản (Hitbox $\ge 80\times 80\text{px}$), loại bỏ hoàn toàn vòng tròn bóng xám dưới chân; bảng tên cho phép bé gõ sửa tên tùy thích kèm khay gợi ý nhanh sạch viền 100%.
   - Nhân vật mà bé đã chọn ở Màn 01 (`chosenAvatarId` trong 3 mẫu Chibi MVP chọn được) **BẮT BUỘC PHẢI LÀ NHÂN VẬT ĐỒNG HÀNH VÀ HIỂN THỊ XUYÊN SUỐT TRONG TẤT CẢ CÁC MÀN CHƠI**: từ Bản đồ thế giới, 10 màn chơi mini-game cốt lõi, Màn khen thưởng, Màn làm lại câu sai, Tủ đồ đến Sổ nhật ký.
   - Tuyệt đối **KHÔNG hardcode một nhân vật mẫu (như Bé Bo)** vào các màn chơi khi chạy thực tế. Toàn bộ các Scene Phaser Canvas 4.2.1 nạp động asset sprite tương ứng với `chosenAvatarId` từ hồ sơ `ChildProfile` của bé.
7. **Màn Hình Loading Sách Phép Thuật Diegetic (Zero WebApp UI):**
   - Loại bỏ hoàn toàn hộp thoại chữ nhật và thanh progress bar kiểu web phẳng.
   - Trực quan hóa 100% bằng Game Animation: Sóc Nene đứng nhún nhảy trên trang sách mở phép thuật, các rune số học (`+`, `-`, `=`, `1`, `2`, `3`) bay lượn từ trang giấy, thanh rãnh gỗ sồi hổ phách phát sáng dẫn lối bởi ngôi sao vàng xoay tròn và âm thanh ăn mừng thánh thót khi hoàn tất.
8. **Khử Sạch Viền Trắng Toàn Diện (Zero White Halo Standard):**
   - 100% sprites và props được xử lý qua pipeline bóc tách nền trung tính, cắt lọc Connected Component độc lập (không dính text/label hay sprite lân cận) và khử viền 2-pass unpremultiplication bảo toàn nét vẽ sô-cô-la `#5C3D2E`.
9. **Chuyển Hóa 100% Sang Game Art & Tactile Juice (Zero WebApp Shapes):**
   - **Xóa bỏ hoàn toàn hình học phẳng webapp:** Loại bỏ toàn bộ `this.add.rectangle()` và `this.add.circle()` trắng thô ở Top Bar, Trạm bản đồ, Khung lời thoại, Bộ đếm điểm và Nút quay lại.
   - **Thanh Top Bar Gỗ Cổ Tích:** Bục gỗ sồi ấm áp hổ phách `0xFFF3D6` viền nâu sô-cô-la `#5C3D2E` 4px, ốc vít gỗ trang trí, avatar bé đặt trong huy hiệu gỗ tròn, số Sao/Sồi hiển thị kèm icon 3D Storybook nổi khối.
   - **10 Trạm Chơi Bản Đồ:** Sử dụng đĩa gỗ sồi dậm bước `prop_wood_btn`, số thứ tự nổi khối sắc nét, nhãn tên màn trên dải cuộn giấy da cổ tích `prop_parchment` viền cong, hào quang sao vàng lấp lánh ở trạm hiện tại.
   - **Tranh Nền Chuẩn Mực Từng Màn Chơi:** Tích hợp trọn bộ hình nền Storybook độ phân giải cao trích xuất từ bộ Mockup tổng hợp chuẩn mực (`math_for_kids_mock.png`), giải quyết triệt để lỗi màn hình đen sọc xanh.
   - **Bộ Đếm Giỏ Mây & Đĩa Kê Táo:** Bộ đếm tiến độ chuyển thành giỏ mây đựng quả `basket_apples` nảy giật Squash & Stretch khi nhận quả; táo/sồi được đặt trang trọng trên đĩa gỗ sồi, nảy hạt sao lấp lánh khi chạm.
   - **Hiệu Ứng Tương Tác Sống Động (Game Feel & Juice):** Toàn bộ các nút bấm và trạm chơi đều hỗ trợ hiệu ứng Hover (phóng to $1.08\times – 1.15\times$, nghiêng góc $2^\circ – 3^\circ$, đổi màu sáng nhẹ), Click (Squash & Stretch giật nảy), bụi tiên (Fairy Dust Sparkles) bay lượn và Sóc Nene đổi biểu cảm ăn mừng khi rê chuột.
10. **Quy Chuẩn Kiểm Tra & Tạo Asset Bắt Buộc Trước Khi Code Từng Màn (Mandatory Asset Check & Generation Before Screen Coding):**

- **Đọc kỹ đặc tả trong `docs/`:** Bắt buộc tra cứu `docs/phases/phase-01-mvp-client/02-asset-generation.md` (§8A, §8B), `03-client-ui-animation.md`, `screen-inventory.md` và mở ảnh mockup gốc trong `docs/ui-mockups/<screen_id>.png` để nắm chuẩn bố cục, tỉ lệ và linh hồn mỹ thuật trước khi viết code.
- **Kiểm kê Asset Hiện Có & Tạo Asset Thiếu (Asset Gap Resolution):** Tuyệt đối không nhảy vào code ngay hoặc lấy tạm/chắp vá asset của màn khác. Nếu asset chưa có trong `public/assets/shared/` hoặc `public/assets/phase1/`, bắt buộc phải tạo/generate riêng từng sprite độc lập viền nâu sô-cô-la `#5C3D2E`, tách nền Alpha trong suốt sạch sẽ, đăng ký vào `asset-manifest.json` rồi mới được code scene. Tuyệt đối không crop thô thiển từ mockup làm runtime art.
11. **Quy Chuẩn Lập Kế Hoạch Bằng Antigravity Artifact Plan (Mandatory Interactive Artifact Plan):** Bất kỳ khi nào Founder yêu cầu lên kế hoạch (plan) để review, AI Agent BẮT BUỘC phải tạo ra **Antigravity Interactive Artifact Plan** (với `RequestFeedback: true` và `UserFacing: true`) để hiển thị thẻ Plan tương tác trực tiếp trên giao diện UI của Antigravity IDE. Tại đây, Founder có thể click đọc, để lại inline comment/góp ý trực tiếp vào từng dòng cần sửa và ấn nút duyệt/phản hồi. TUYỆT ĐỐI KHÔNG chỉ nói suông hoặc chỉ output text trong khung chat.
12. **Chuẩn Hóa Ép Màn Hình Ngang & Tràn Viền Toàn Diện (Landscape-Only & Fullscreen Standard):**
    - **Mobile chơi ngay từ link — 04/10/2026:** Xoay ngang rồi bấm Chơi; chỉ yêu cầu fullscreen trong thao tác Chơi hoặc nút toàn màn hình khi browser hỗ trợ. iPhone Safari có trợ giúp tùy chọn **MỞ RỘNG MÀN HÌNH → Ẩn thanh công cụ** trong menu Safari; không cam kết tự ẩn URL, không giành fullscreen lại sau khi thoát. Không mời cài trước khi chơi. Desktop và Admin preview không yêu cầu fullscreen.
    - **Ép xoay ngang 100%:** Game được thiết kế và tối ưu hoàn toàn cho chế độ Landscape. Trên điện thoại/tablet, khi phát hiện màn hình dọc (Portrait), hệ thống hiển thị Orientation Guard Overlay hướng dẫn bé xoay ngang điện thoại với Sóc Nene nhún nhảy và icon xoay hoạt họa CSS.
    - **Tràn viền 100% không vệt đen/kem:** Dynamic Landscape Canvas Width (chiều rộng động từ 1920px đến 2560px theo tỉ lệ thiết bị, chiều cao 1080px) giúp canvas phủ kín 100% không gian màn hình, loại bỏ hoàn toàn góc bo hay bóng đổ.
    - **Bãi bỏ path dọc Màn 02:** Màn 02 (Bản đồ thế giới & Đường đi màn chơi) được chuẩn hóa duy nhất theo bố cục ngang `02_region_level_path.png`; bản path dọc `02_region_level_path_portrait.png` chính thức được bãi bỏ.
    - **Màn hình Loading 00C chuẩn mực:** Đồ họa rừng cổ tích, bảng gỗ, rãnh gỗ và Nene hiển thị đầy đủ ngay từ đầu; thanh mint chạy mượt mà từ 0% đến đủ 100%; Sóc Nene vẫy tay chào bé khi hoàn tất rồi mới chuyển sang Home Landing.
13. **Quy Tắc Vị Trí Nút Thoát / Đóng Đồng Nhất (Global Close Button Placement Consistency Rule):**
    - Nút tròn đóng gỗ Chibi (`close_button`) trên **TẤT CẢ** các màn hình có nó (Màn 00B Đăng nhập, Màn 01 Chọn nhân vật, Màn 02 Bản đồ thế giới & Đường đi, Màn gameplay sau này...) BẮT BUỘC phải đặt cố định ở góc trên bên trái màn hình với tọa độ an toàn chuẩn:
      `safeX = Math.round(Math.max(90, Math.min(220, (width - 1920) * 0.15 + 90)))`, `safeY = 110` (kích thước hiển thị `76 × 76px`, hit area $\ge 80 \times 80\text{px}$).
    - TUYỆT ĐỐI KHÔNG tự ý dời nút Close vào giữa màn hình hay gắn lệch vào các component khác, bảo đảm tính nhất quán xuyên suốt toàn bộ trải nghiệm của bé.

---

## 🗂️ 2. Cấu Trúc Monorepo (pnpm Workspace)

```text
MathElementary/
├── apps/
│   ├── game/                  # 🎮 Game Client Canvas 2D (Vite + Phaser 4.2.1 pinned)
│   │   ├── src/               # Gameplay scenes, logic, juice & state
│   │   └── package.json       # Phụ thuộc phaser: 4.2.1
│   └── web/                   # 🖥️ Backend API & Auth (Next.js Route Handlers — Phase 1) & Admin CMS UI [Phase 2]
│       ├── src/               # Auth/profile/history/learning/cosmetics APIs; Admin/OCR/exam pages planned Phase2
│       └── package.json       # Phụ thuộc next: 14.2.13, tailwindcss
├── packages/
│   └── shared-types/          # 📦 Typescript Schemas dùng chung (Game Blueprint, Level, User)
│       └── src/index.ts
├── docs/                      # 📚 Toàn bộ tài liệu quy chuẩn & đặc tả
│   ├── MASTER_PLAN.md         # Kế hoạch tổng thể Master Plan v2.4 (Single Source of Truth)
│   ├── FULL_SCREEN_FLOW.md    # Bản đồ toàn bộ màn hình Game Client & Admin CMS
│   ├── art-bible.md           # Quy chuẩn mỹ thuật 2D Chibi Storybook & Color Tokens
│   ├── skills-lock.md         # Khóa phiên bản kỹ năng Agent & Phaser 4.2.1
│   ├── agent-skill-validation.md # Báo cáo kết quả smoke test các kỹ năng AI
│   ├── seed-levels-phase1.json# 10 màn chơi tạo sẵn Phase 1 (Rừng Số Học)
│   ├── smoke-tests/           # 4 file mẫu kiểm thử độc lập cho các kỹ năng
│   └── ui-mockups/            # 25 ảnh màn cho 23 client IDs + character style/design sheet; chỉ reference
│       ├── golden_ref_nene_turnaround.jpg # Nene 3 góc nhìn (Front, Side, Back)
│       ├── golden_ref_nene_expressions.jpg # Nene 4 biểu cảm (idle, think, celebrate, puzzled)
│       ├── golden_ref_props_discrete.jpg   # 9 props tương tác rời
│       └── golden_ref_dos_and_donts.jpg    # Bảng đối chiếu Đúng vs Sai
├── router/
│   └── AGENTS.md              # Bộ quy tắc điều hướng kỹ năng tự động cho AI Agent
├── scripts/
│   └── validate-seed.cjs      # Script tự động kiểm tra seed data khớp 100% schema
├── package.json               # Monorepo root package.json (pnpm workspace)
├── pnpm-lock.yaml             # Lockfile cố định chính xác toàn bộ dependency
├── AGENTS.md                  # Quy tắc cốt lõi cho AI Workspace
└── README.md                  # Tài liệu hướng dẫn dự án & quy tắc cập nhật
```

---

## ⚙️ 3. Yêu Cầu Môi Trường & Cài Đặt (Prerequisites & Setup)

### 3.1 Yêu cầu hệ thống

- **Node.js:** `>= 18.0.0` (khuyến nghị Node v18.18.2 hoặc LTS mới nhất).
- **Trình quản lý gói:** `pnpm >= 9.0.0` (khóa version `pnpm@9.1.0`).

Kiểm tra phiên bản trong terminal:

```bash
node -v   # v18.x.x trở lên
pnpm -v   # 9.x.x
```

### 3.2 Cài đặt dependencies

Dự án sử dụng monorepo với lockfile đã được ghim cứng. Để cài đặt toàn bộ workspace:

```bash
pnpm install
```

> **Lưu ý:** Tuyệt đối không tự ý chạy `pnpm update` hoặc thay đổi phiên bản `phaser` ngoài version **4.2.1** đã được khóa trong `docs/skills-lock.md`.

---

## 🚀 4. Hướng Dẫn Khởi Chạy & Kiểm Thử (Running & Testing)

### 4.1 Khởi chạy Game Client (`apps/game` — Canvas 2D Phaser 4.2.1)

Phân hệ game chính cho bé và gia đình trải nghiệm:

```bash
pnpm dev:game
```

- **Màn 00A — Home Landing (Cổng vào thế giới game)**: Đã hoàn tất triển khai trên Canvas 2D Phaser 4.2.1 với đầy đủ Parallax layers tách rời (Sky, Clouds, Far Hills, Mid Trees, Ground). Cố định vững chãi 2 cây cổ thụ hai bên (loại bỏ hoàn toàn rung giật khi di chuyển chuột theo phản hồi Founder); thay thế bằng hệ thống 13 trái táo rừng Chibi tương tác sống động (`tree-apple-v1.png` viền nâu sô-cô-la `#5C3D2E`): khi hover chuột thì trái táo rung rinh đung đưa theo cuống, khi click thì có hoạt ảnh rụng rơi tự do xuống đất và nảy nhẹ (Squash & Stretch) kèm âm thanh pop vui nhộn, bé có thể chạm tiếp dưới đất để tâng quả táo lên và táo tự động mọc lại sau 12 giây; riêng quả `left_inner` trên đầu Nene kích hoạt easter egg Newton (rơi trúng đầu, bật lệch, vòng sao, cúi nhặt bằng tay và ý tưởng trong khung đám mây), giữ đúng kích thước quả trên cây xuyên suốt, vùng bấm bao thân quả với padding 24px và Nene action 370px căn chân với idle; nhân vật Nene Mascot tương tác (nhịp thở idle, chớp mắt 110ms mỗi 3.8s, vẫy tay chào khi hover/chạm, giọng đọc tiếng Việt), bảng gỗ cổ tích đu đưa nhẹ, nút BẮT ĐẦU lớn $\ge 64\times 88\text{px}$, nút Gia Đình, nút Audio Fallback (20C) và hỗ trợ Reduced-Motion. Trạng thái hiện tại: `implemented-awaiting-Founder-QA`.
- **Màn 00C — Loading (sửa theo phản hồi Founder 30/09/2026):** Đã generate mới nền khoảng rừng, fill mint và pose Nene chớp mắt theo canonical identity bằng built-in image_gen, lưu trong shared registry kèm prompt gốc; reuse Nene, khung gỗ và lá. `LoadingBootstrapScene` nạp art loading trước, `InitialLoadingScene` vẽ UI rồi tải landing bằng loader thật; file lỗi chặn ready/100% và có thử lại, cache sẵn chuyển ngay không delay giả. Loading reflow dọc/ngang, reduced-motion không tween. Xem riêng ở dev tại [loading preview](http://localhost:5174/?preview=loading): tải thật xong giữ màn ở 100% để Founder xem; production không giữ màn. Asset/code được agent kiểm tra, browser/manual QA chưa nghiệm thu.
- **Màn 00B — Đăng Nhập Google 1-chạm (Google Auth):** Đã hoàn tất triển khai `FamilyAuthScene` trên Canvas 2D Phaser 4.2.1 bám sát mockup `00B_google_auth.png` với khung giấy da cổ tích `parchment_modal`, chìa khóa vàng phép thuật `nene_key` gắn chính xác vào bàn tay của Sóc Nene (paw offset, pivot khuyên tròn), nút đăng nhập Google 3D diegetic Chibi Storybook viền nâu sô-cô-la `#5C3D2E` (`cta-google-plate.png`) chuẩn nút game có độ lún đàn hồi và viền nổi, nút đóng tròn gỗ `close_button`, và nút "Bé Chơi Thử (Ngoại Tuyến)" để bé chơi không cần tài khoản. Trạng thái hiện tại: `implemented-awaiting-Founder-QA`.
- **Màn 01 — Chọn Nhân Vật Chibi & Tạo Hồ Sơ Bé (`CharacterSelectScene`):** Đã hoàn tất triển khai theo đúng quyết định tối ưu hóa của Founder và Art Bible:
  - **3 Nhân vật Chibi cốt lõi:** Bé Bo Siêu Nhân (`chibi_bo_superman`), Bé Miu Tai Mèo (`chibi_miu_cat`), Bé Dino Khủng Long (`chibi_dino`) đứng trên thẻ bài gỗ sồi bo góc viền nâu sô-cô-la `#5C3D2E`, kênh Alpha trong suốt sạch 100%, có hiệu ứng thở nhịp nhàng (idle breathing).
  - **Nhân vật khóa [Sắp Ra Mắt]:** Thẻ bài `avatar_card_locked` phủ màu trầm với ổ khóa phép thuật Chibi viền nâu; khi bé chạm vào có hiệu ứng rung lắc nhẹ và giọng đọc Sóc Nene giải thích thân thiện: *"Bạn nhỏ này đang chuẩn bị quà, sẽ sớm gia nhập cùng chúng mình nhé!"*.
  - **Tương tác chọn:** Thẻ được chọn bật sáng viền hổ phách rực rỡ và ngôi sao vàng `avatar_card_selected`, nhân vật nảy Squash & Stretch, âm thanh pop vui nhộn và giọng đọc tiếng Việt giới thiệu tính cách của nhân vật.
  - **Nhập tên bé & Gợi ý nhanh:** Phiến gỗ `name_input_plate` với con trỏ nhấp nháy, hỗ trợ gõ phím trực tiếp kèm khay 6 viên gợi ý nhanh `name_suggestion_pill` (*"Bo", "Bin", "Bông", "Nhím", "Miu", "Dino"*).
  - **Nút lớn 3D "BẮT ĐẦU KHÁM PHÁ":** Phiến xanh lá 3D `cta_green_plate` bóng bẩy, đàn hồi khi bấm, lưu `chosenAvatarId` và `nickname` vào `localStorage` & API service (bảo đảm Character Continuity Guarantee Rule 6).
  - **Đường dẫn xem thử trực tiếp:** Truy cập [http://localhost:5174/?scene=01](http://localhost:5174/?scene=01) để kiểm thử ngay màn hình chọn nhân vật. Trạng thái: `implemented-awaiting-Founder-QA`.
- **Màn 02 — Bản Đồ Thế Giới & Đường Đi Màn Chơi (`WorldMapScene`):** Đã hoàn tất triển khai 100% Canvas 2D Phaser 4.2.1 với 2 View mượt mà:
  - **View A (`world-overview`):** Bản đồ đại lục 6 hòn đảo Chibi nổi trên mặt biển nước xanh pastel trong vắt `02_world_overview_bg`:
    + **Easter egg tác giả:** Bấm cùng một đảo chưa triển khai (Phố Hình Khối, Núi Đo Lường, Lâu Đài Thời Gian) ba lần để gặp tác giả landing cúi chào xin lỗi lặp liên tục đến khi đóng popup và lời nhắn chờ làm tiếp. Đóng bằng nút gỗ góc trái hoặc Escape; [flow và quy tắc hiển thị](docs/FULL_SCREEN_FLOW.md#màn-02-overview--easter-egg-tác-giả-tại-đảo-chưa-triển-khai).
    + Overview preload đủ6landmark màu và5ảnh khóa từ danh sách đảo chung, gồm Núi/Lâu Đài, trước mọi animation mở đảo.
    + Hòm thư/Tủ đồ/Cài đặt căn lại theo mép phải khi resize/fullscreen ở cả overview và đường đi.
    + **Mở đảo bằng bấm:** Áp dụng chung Làng/Sông/Phố/Núi/Lâu Đài; đếm bấm ngay,4bấm đầu không gọi API, bấm5mở hình ảnh tạm và gửi một batch xác nhận nền. Lỗi mạng/5xx đọc lại quyền đã lưu rồi retry tối đa một lần với cùng tapIds; mỗi request có timeout8giây. Chỉ khóa lại khi vẫn không xác nhận được hoặc server từ chối. Bấm vào đảo lúc đang lưu được giữ để tự nhảy sau xác nhận; retry thủ công trong60giây chỉ cần một bấm. Quyền vào gameplay chờ server confirm. Guest retry availability một lần khi lỗi/timeout; backend đọc các vùng và metadata độc lập song song, giữ thứ tự và đủ kiểm release/publish. Availability cache30giây/dedupe, không fetch từng bấm. Vùng bấm đứng yên, chỉ ổ khóa rung khi nhấn để không mất bấm sau resize. Đảo đang khóa kiểm lại snapshot/availability từ server trước đếm, hỗ trợ mở tiếp nhiều đảo không reload. Với đảo đã xuất bản còn khóa do tiến độ, bấm5lần trong60giây để vào đúng đảo, kèm cùng animation mở khóa thông thường. Không mở từng trạm. Cha mẹ tắt Vượt cấp sẽ thu hồi/chặn Easter egg cho bé; [flow và ưu tiên quyền](docs/FULL_SCREEN_FLOW.md#màn-02-overview--mở-đảo-bằng-5-lần-bấm-trong-một-phút).
    + **Rừng Số Học (Active):** Hòn đảo Rừng Số Học rực rỡ sắc màu `island_number_forest` bồng bềnh êm ái trên mặt nước; hào quang vàng ấm dịu `chibi_soft_glow` phía sau đảo; đúng **3 ngôi sao Chibi sparkle nhỏ xinh (36–42px) nằm so le tinh tế** xung quanh tán cây nhấp nháy êm dịu thanh thoát (loại bỏ hiệu ứng gai góc to đùng); bảng tên gỗ thanh nhã; nhân vật bé và Sóc Nene đứng vẫy tay chào.
    + **5 Đảo Còn Lại (Locked):** Làng Phép Cộng, Sông Phép Trừ, Phố Hình Khối, Núi Đo Lường, Lâu Đài Thời Gian. File gốc lưu trữ full-color trên đĩa sẵn sàng cho Phase 3; tại runtime áp dụng Canvas CSS Filter `grayscale(100%)` động. Cắm ổ khóa gỗ Chibi `wooden_lock_small` và **3 cụm mây hoạt hình tách rời (`cloud_modular`)**: bình thường lơ lửng bồng bềnh; khi hover chuột các cụm mây **co cụm lại che kín hòn đảo**, khi hover out mây **tản ra xung quanh**; khi click Sóc Nene phát giọng đọc tiếng Việt gợi ý mở khóa.
    + **Hoạt ảnh Di Chuyển Của Nhân Vật (Hero Journey Animation):** Khi bé click vào Rừng Số Học, nhân vật Chibi bé đã chọn (`Bo`, `Miu` hoặc `Dino`) cùng Sóc Nene có hoạt ảnh nảy Squash & Stretch ăn mừng trước khi chuyển cảnh sang View B.
  - **View B (`region-level-path`):** Đường đi 10 trạm chơi Rừng Số Học bám sát `docs/seed-levels-phase1.json`:
    + Tranh phong cảnh con đường rừng trải dài `02_forest_path_panoramic_bg` (2880×1080) cuộn ngang mượt mà bằng kéo ngón tay hoặc chuột (Horizontal Drag / Touch Scroll) có damping lò xo êm ái.
    + 10 Trạm chơi dậm bước `path_step_node` viền nâu sô-cô-la `#5C3D2E` đánh số 1..10, đường nét đứt kết nối các trạm.
    + Trạm 10 cắm lá cờ Boss Thần Rừng Chibi `boss_flag_marker` phấp phới.
    + Trạm hiện tại phát sáng hào quang vàng xoay tròn `chibi_soft_glow`, nhân vật của bé và Sóc Nene đứng nhún nhảy tại trạm. Khi bấm vào trạm hiện tại, nhân vật nảy cao ăn mừng và chuyển cảnh vào bài chơi!
  - **Top HUD Liền Khối Chibi (`hud_top_bar`):** Thanh gỗ Chibi liền khối đặt chính giữa màn hình giữ chuẩn tỉ lệ gốc 2.33:1 không bị kéo dãn; khung avatar lồng chân dung khuôn mặt bé (headshot portrait) với circular mask ôm tròn khuôn mặt; icon sao `icon_star` và icon hạt dẻ `icon_acorn` được tách nền trong suốt 100% (không còn nền gỗ vuông) và căn chính giữa 2 ô rãnh cả chiều ngang lẫn chiều dọc; số lượng 3 & 5 hiển thị nổi khối 3D với font hoạt hình `Baloo 2` to rõ.
  - **Nút Thoát / Đóng Gỗ Tròn (`close_button`):** Cố định tuyệt đối ở góc trên bên trái màn hình (`safeX ~ 90-110`, `safeY = 110`, size `76×76px`), liền kề cụm tiêu đề "VƯƠNG QUỐC LỚP 1" theo đúng quy chuẩn Rule 13, đảm bảo tính đồng nhất 100% với Màn 01 Chọn nhân vật và toàn bộ hệ thống.
  - **Ổ Khóa & Mây Hoạt Hình Trên 5 Đảo Khóa:** Ổ khóa xuất hiện to hơn 1.2 lần (84×94px) với quai khóa trong suốt; khi hover chuột **chỉ rung lắc nhẹ qua lại (loại bỏ hoàn toàn tween scale to đùng)**; 3 cụm mây to bồng bềnh `cloud_modular` nằm bên trên hòn đảo nhưng bên dưới ổ khóa; khi rê chuột vào hòn đảo (hover), **các đám mây đồng loạt co cụm lại chụm vào tâm ổ khóa (ổ khóa nằm ở chính giữa điểm thu)**; khi rê chuột ra (hover out), mây tản đều ra xung quanh.
  - **Khắc phục lỗi cắt mép (Image Clip):** Đã hoàn thiện bo tròn vòm cong tự nhiên cho đỉnh tán cây Sông Phép Trừ và mỏm đá đáy Núi Đo Lường, chấm dứt hoàn toàn hiện tượng mép phẳng lì.
  - **Typography Game Hoạt Hình Thiếu Nhi:** Toàn bộ hệ thống chữ chuyển sang font Google `Baloo 2` kết hợp `Fredoka` tròn béo, stroke viền nâu/trắng dày dặn, tương phản cao, kích thước to rõ, đậm chất game hoạt hình Chibi Storybook.
  - **Đường dẫn xem thử trực tiếp:** Truy cập [http://localhost:5174/?scene=02](http://localhost:5174/?scene=02) để trải nghiệm toàn cảnh bản đồ và [http://localhost:5174/?scene=02&view=path](http://localhost:5174/?scene=02&view=path) để vào thẳng đường đi 10 trạm chơi. Trạng thái: `implemented-awaiting-Founder-QA`.
- Mockup chỉ là style/layout reference, có thể không nhất quán. Runtime reuse canonical asset IDs/files (avatar frame, UI, actors/actions, props/tokens và background cùng context) trong shared registry xuyên Phase 1/3. Background có thể generate mới; theo [`shared-asset-screen-workflow.md`](docs/phases/shared-asset-screen-workflow.md), plan toàn phase rồi lặp missing assets → review → code màn/view → chạy server cho Founder manual QA → sửa/accept, không tạo hết assets trước code. Phase 1 có 23 IDs, gồm `00C` initial loading theo `00C_loading.png`, bootstrap nhỏ và progress thật trước 00A; Phase 3 dùng lại loader. Phase 1 tách đặc tả màn, assets và implementation; toàn bộ phase route nằm ở [`docs/phases/README.md`](docs/phases/README.md). Phase 3 có design gates inventory/flow/animation/mockup rồi lặp prompt assets → review → implementation/Founder QA theo từng màn tại [`docs/phases/phase-03-grade1-expansion/README.md`](docs/phases/phase-03-grade1-expansion/README.md). Dùng `.agents/skills/phase-workflow-navigator/SKILL.md` để đọc đúng tài liệu theo phase/gate, không nạp cả thư mục docs/skills.

Founder trực tiếp manual test màn vừa triển khai; không tự mở Chrome/browser hoặc gọi browser subagent khi chưa có permission rõ ràng (AGENTS Rule 8). Build/typecheck không thay thế nghiệm thu trải nghiệm.

### 4.2 Khởi chạy Backend API & Web Server (`apps/web` — Next.js Route Handlers & CMS)

Khởi chạy máy chủ Next.js cung cấp Backend API & Auth cho Game Client (từ Phase 1) và giao diện Admin CMS (Phase 2):

```bash
pnpm dev:web
```

- Máy chủ Next.js sẽ khởi động tại: `http://localhost:3000` (cung cấp API endpoints `/api/auth/*`, `/api/child-profile`, `/api/learning/sync-attempts`, Admin Dashboard, CMS & OCR upload).

### 4.2.1 Khởi chạy OCR Worker Xử Lý Đề Thi (`worker:documents`)

Khi nạp đề thi thật (PDF, DOCX, ảnh) trên trang `/documents/upload`, khởi chạy tiến trình worker để tự động bóc tách câu hỏi bằng Gemini AI OCR:

```bash
pnpm --filter @math-for-kids/web worker:documents
```

> 💡 **Cấu hình Gemini AI OCR (Lưu Database):** Admin có thể nhập và đổi `GEMINI_API_KEY` trực tiếp trên UI tại `/documents` hoặc `/documents/upload` để lưu vào DB (ưu tiên cao nhất, không cần restart server). Model mặc định là `gemini-3.5-flash-lite` (chuyển đổi linh hoạt giữa `gemini-2.5-flash`, `gemini-3.8-flash`, `gemini-2.5-pro` qua Dropdown trên UI).
> 💡 **Lưu ý cấu hình Cloudflare R2:** Bucket `math-kids-temp-docs` cần được thêm **CORS Policy** (cho phép `AllowedOrigins: ["http://localhost:3000", ...]` và `AllowedMethods: ["GET", "PUT", "HEAD"]`) để trình duyệt tải trực tiếp tệp lên mà không bị chặn lỗi mạng `Failed to fetch`. Xem chi tiết tại [SETUP_AND_DEPLOYMENT.md](SETUP_AND_DEPLOYMENT.md).

### 4.3 Kiểm tra Seed Data 10 màn chơi Phase 1

Để xác nhận tính hợp lệ của toàn bộ 10 bản ghi màn chơi tạo sẵn với TypeScript schema:

```bash
pnpm validate:seed
```

Hoặc:

```bash
node scripts/validate-seed.cjs
```

- Kết quả mong đợi: `✅ ALL 10 PREBUILT LEVELS PASSED SCHEMA VALIDATION!` với đầy đủ phân bổ (4 Mức 1, 4 Mức 2, 2 Mức 3).

### 4.4 Tự Động Hóa Tạo Game Assets Hàng Loạt (`scripts/batch-generate-assets.py`)

Script chuyên dụng hỗ trợ tạo hàng loạt assets game theo đúng Art Bible Chibi Storybook viền nâu `#5C3D2E`, tự động bóc tách nền Alpha trong suốt và đăng ký manifest cho tất cả các màn hình (Phase 1 & Phase 3):

- **Xem danh mục asset các màn:**
  ```bash
  python3 scripts/batch-generate-assets.py --list
  ```
- **Chạy thử nghiệm (Dry Run) kiểm tra prompt & thư mục (không tốn quota):**
  ```bash
  python3 scripts/batch-generate-assets.py --screen 00C --dry-run
  ```
- **Sinh asset thật qua Google Gemini Imagen 3 hoặc OpenAI DALL-E 3:**
  ```bash
  export GEMINI_API_KEY="AIzaSy..."   # Hoặc export OPENAI_API_KEY="sk-..."
  python3 scripts/batch-generate-assets.py --screen 00C
  ```

### 4.5 Kiểm tra Typecheck toàn bộ Monorepo

```bash
pnpm typecheck
```

---

## 🔑 5. Cấu Hình Biến Môi Trường (Environment Variables)

Dự án cung cấp sẵn file mẫu [`.env.example`](.env.example). Tạo file `.env` tại thư mục gốc:

```bash
cp .env.example .env
```

Toàn bộ dịch vụ dưới đây **đều sử dụng gói Miễn Phí (Free Tier)**, không phát sinh chi phí cho phạm vi phát triển hiện tại:

```env
# 1. Google Cloud Text-to-Speech (legacy — runtime mới không dùng)
GOOGLE_CLOUD_PROJECT_ID=your-project-id
VOICE_WORKER_URL=http://127.0.0.1:8000
VOICE_WORKER_TOKEN=
# Google TTS key cũ không cần cho runtime mới

# 2. Xác thực Google OAuth & Better Auth (Cần cho đăng nhập gia đình qua Next.js Route Handlers trong apps/web)
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-your-google-client-secret
BETTER_AUTH_SECRET=your-random-32-character-secret-key
BETTER_AUTH_URL=http://localhost:3000

# 3. Cơ sở dữ liệu Neon Postgres (Lưu attempts, tiến độ, tài khoản — Cần cho Phase 1)
DATABASE_URL=postgres://user:password@ep-xyz-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require

# 4. Cloudflare R2 (Lưu file đề thi tạm thời trong Phase 2 — Phase 1 chưa cần)
R2_ACCOUNT_ID=your-r2-account-id
R2_ACCESS_KEY_ID=your-access-key-id
R2_SECRET_ACCESS_KEY=your-secret-access-key
R2_BUCKET_NAME=math-kids-temp-docs
```

---

### 📖 Hướng Dẫn Từng Bước Lấy Thông Số & Đường Dẫn Đăng Ký (Chi Tiết 100%)

#### 🟢 5.1 Audio mặc định browser — quyết định 02/10/2026

Founder chọn giọng sẵn có của browser/thiết bị để ưu tiên phản hồi ngay, không chờ tổng hợp cloud trên đường phát. Runtime đọc đúng câu hỏi thực tế, kể cả Chơi lại thay số. Chất lượng/giọng tùy browser/OS; không cam kết 0ms, natural hoặc cùng giọng trên mọi máy. **Tiếng Việt natural với phản hồi tức thì chưa giải được:** [AUDIO-001 OPEN](docs/phases/phase-02-admin-platform/open-issues.md#audio-001).

Browser là đường đọc ưu tiên. Fallback thiết bị qua `/api/voice` dùng nữ `en-US-AvaMultilingualNeural`, độc lập với công tắc cloud tùy chọn trong policy Admin; không sửa/publish policy DB. Backend Node.js dùng giao thức tương thích [rany2/edge-tts](https://github.com/rany2/edge-tts), trả MP3, không cần Python/API key; cần mạng và hosting backend. Cache riêng phân biệt revision/policy/fallback voice version; đổi câu/màn/mute hủy playback cũ. `/settings/voice` đã restyle theo [plan Admin UI cuối](docs/phases/phase-02-admin-platform/admin-ui-redesign-plan.md), giữ nhãn giới hạn và trạng thái thực từ API. Không tự bật provider/publish config. [Hướng dẫn](SETUP_AND_DEPLOYMENT.md#vietnamese-voice-worker).

---

#### 🟢 5.2 Google OAuth 2.0 & Better Auth Secret (Cần cho Đăng nhập Phụ huynh)

_Cho phép cha mẹ đăng nhập 1-chạm bằng tài khoản Google để đồng bộ tiến trình học tập của con qua Next.js Route Handlers trong `apps/web`._

1. **Truy cập:** [Google Cloud Console - Credentials](https://console.cloud.google.com/apis/credentials) (dùng Google Cloud project của anh).
2. **Thiết lập OAuth consent screen:**
   - Vào **APIs & Services** $\rightarrow$ **OAuth consent screen** $\rightarrow$ Chọn User Type là **External** $\rightarrow$ Bấm **Create**.
   - Điền thông tin cơ bản:
     - **App name:** `Math for Kids`
     - **User support email:** (email Google của bạn)
     - **Developer contact information:** (email của bạn)
   - Bấm **Save and Continue** qua các bước Scopes $\rightarrow$ Bấm **Back to Dashboard**.
3. **Tạo OAuth Client ID:**
   - Vào mục **Credentials** $\rightarrow$ Bấm **"+ CREATE CREDENTIALS"** $\rightarrow$ Chọn **"OAuth client ID"**.
   - **Application type:** Chọn **Web application**.
   - **Name:** `Math for Kids Web Client`.
   - **Authorized JavaScript origins (Nguồn được phép):**
     - `http://localhost:5173` (Game Client Vite)
     - `http://localhost:3000` (Next.js Backend API & Route Handlers)
   - **Authorized redirect URIs (URI chuyển hướng):**
     - `http://localhost:3000/api/auth/callback/google`
   - Bấm **CREATE**.
4. **Lấy Client ID & Secret:**
   - Cửa sổ bật lên hiển thị:
     - **Client ID** (dạng `xxx.apps.googleusercontent.com`) $\rightarrow$ Dán vào `GOOGLE_CLIENT_ID`.
     - **Client Secret** (dạng `GOCSPX-xxx`) $\rightarrow$ Dán vào `GOOGLE_CLIENT_SECRET`.
5. **Tạo `BETTER_AUTH_SECRET`:**
   - Mở terminal và chạy lệnh:
     ```bash
     openssl rand -base64 32
     ```
   - Copy chuỗi kết quả (32 ký tự ngẫu nhiên) dán vào `BETTER_AUTH_SECRET`.
   - Cấu hình `BETTER_AUTH_URL=http://localhost:3000` trỏ vào Next.js Route Handlers trong `apps/web`.

---

#### 🟢 5.3 Cơ Sở Dữ Liệu Neon Postgres (Cần cho Phase 1 — Lưu attempts, sao, tiến độ)

_Serverless Postgres miễn phí vĩnh viễn (Free Tier: 0.5 GiB lưu trữ, không giới hạn số lượng truy vấn, tự động co giãn)._

1. **Truy cập:** [Neon.tech](https://neon.tech/) $\rightarrow$ Bấm **"Sign Up"** (đăng nhập nhanh bằng GitHub hoặc Google).
2. **Khởi tạo Database Project:**
   - Bấm nút **"Create project"**.
   - **Name:** `math-for-kids`.
   - **Region:** Chọn `ap-southeast-1` (Singapore) để có độ trễ mạng thấp nhất tới người dùng Việt Nam.
   - Bấm **"Create Project"**.
3. **Lấy Connection String (`DATABASE_URL`):**
   - Ngay tại trang Dashboard chính, tìm khung **"Connection Details"**.
   - Chọn dropdown: **Connection string** hoặc **Node.js** (đảm bảo đã bật nút `Pooled connection` nếu dùng serverless).
   - Copy chuỗi kết nối đầy đủ dạng:
     ```text
     postgres://neondb_owner:npg_xxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
     ```
   - Dán toàn bộ chuỗi này vào biến `DATABASE_URL`.

---

#### 🟡 5.4 Cloudflare R2 Object Storage (CHỈ CẦN KHI TRIỂN KHAI PHASE 2 — Nạp đề thi)

_Lưu trữ tệp trường học tải lên tạm thời (PDF/DOCX/Ảnh) để AI trích xuất câu hỏi; miễn phí 10 GB lưu trữ và 0đ phí tải ra (Zero egress). **Phase 1 dùng 10 game tạo sẵn nên chưa cần cấu hình ngay**._

1. **Truy cập:** [Cloudflare Dashboard](https://dash.cloudflare.com/) và đăng nhập/đăng ký tài khoản miễn phí.
2. **Tạo R2 Bucket:**
   - Ở thanh điều hướng bên trái, chọn **R2 Object Storage**.
   - Bấm **"Create bucket"** $\rightarrow$ Đặt tên: `math-kids-temp-docs` $\rightarrow$ Bấm **Create Bucket**.
   - Tên này chính là **`R2_BUCKET_NAME`**.
3. **Lấy Account ID (`R2_ACCOUNT_ID`):**
   - Tại trang tổng quan R2, nhìn sang cột bên phải mục **Account Details**, copy chuỗi **Account ID** (32 ký tự hex) dán vào `R2_ACCOUNT_ID`.
4. **Tạo API Token (`R2_ACCESS_KEY_ID` & `R2_SECRET_ACCESS_KEY`):**
   - Tại trang R2, bấm vào liên kết **"Manage R2 API Tokens"** ở cột bên phải.
   - Bấm **"Create API token"**.
   - **Token name:** `math-kids-r2-token`.
   - **Permissions:** Chọn **Object Read & Write**.
   - Bấm **"Create API Token"** ở cuối trang.
   - Cloudflare sẽ hiển thị 1 lần duy nhất:
     - **Access Key ID** $\rightarrow$ Dán vào `R2_ACCESS_KEY_ID`.
     - **Secret Access Key** $\rightarrow$ Dán vào `R2_SECRET_ACCESS_KEY`.

---

## 🗺️ 6. Lộ Trình Triển Khai (Roadmap Overview)

|  Giai Đoạn  | Tên Giai Đoạn                      | Trọng Tâm Triển Khai                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |               Trạng Thái               |
| :---------: | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------: |
| **Phase 0** | **Thiết Kế & Hạ Tầng Skill**       | Khởi tạo Monorepo, khóa `pnpm-lock.yaml`, xác thực schema & seed data, hoàn tất 9/9 Golden References (5 màn cảnh + 4 sheet rời), cấu hình TS sạch 100%, 4 bài smoke test mẫu.                                                                                                                                                                                                                                                                                                            | ✅ **Hoàn tất 100% — Đã qua Cổng R.1** |
| **Phase 1** | **Vertical Slice / Core Game MVP** | 23 client IDs, 10 seed + 03D practice, 3 selectable heroes/9 locked, 3 child profiles; roster/map/gameplay/result/mailbox/closet/journal/settings/offline delivered. Map/closet fixes accepted; existing providers keep recorded configuration/integration evidence riêng. | ✅ **DONE — Founder 01/10/2026** |
| **Phase 2** | **Admin CMS, School Ingestion & Exam Inbox** | Admin CMS (Dashboard /dashboard, Kho Game /games, Cây kỹ năng /curriculum, Pipeline OCR /documents, Học viên /users, Soạn & Phát Đề Thi /exams), Hòm thư Màn 05 Tab Đề Thi, Trang Exam Level Path Màn 05A chuyên biệt, Vercel Monorepo CI/CD tách biệt 2 projects. | 🟡 **UI/runtime đã code; deployment và Founder QA pending** |
| **Phase 3** | **Mở Rộng Trò Chơi Bổ Trợ Toán Lớp 1** | Sáu đảo dùng catalog/revision Admin động; mỗi đảo có mini game mới và bản sắc riêng theo [Rule18](AGENTS.md), art phù hợp bối cảnh, giữ tương thích Forest và Founder QA. Phân bổ 111 là khung lịch sử, không là tổng live. [Lộ trình và owner](docs/phases/phase-03-grade1-expansion/implementation-plan.md); [plan Núi để review](docs/phases/phase-03-grade1-expansion/measurement-mountain-founder-review-2026-10-09.md). | [Tiến độ và bằng chứng hiện hành](docs/CHANGELOG.md#measurement-mountain-plan-2026-10-09) |
| **Phase 4** | **Mở Rộng Lớp 2 Đến Lớp 5**        | Mở rộng 4 hòn đảo Lớp 2–5 trên Bản đồ thế giới; kế thừa Core Game Engine và Pipeline.                                                                                                                                                                                                                                                                                                                                                                                                     |        ⏳ **Kế hoạch dài hạn**         |

> **Lưu ý kiểm thử Phase 1 khi chưa cấu hình `.env` thật:**
>
> - Khi thiếu credentials, game giữ hồ sơ và lịch sử local để chơi thử. API auth trả 503 và API hồ sơ/sync yêu cầu phiên gia đình thật; không trả phiên Google hoặc tiến độ đám mây giả.
> - Game Client chạy bằng `pnpm dev:game`; `pnpm dev:web` cung cấp API. Đồng bộ cần Google OAuth, Better Auth secret và `DATABASE_URL` thật. `pnpm --filter @math-for-kids/web db:migrate` tạo schema Better Auth + game bằng các biến môi trường đã export; chưa chạy migration trên Neon trong workspace này. API dùng cookie cùng origin qua proxy `/api`, kiểm tra quyền sở hữu hồ sơ và ledger thưởng idempotent.
> - Màn đếm/khen thưởng dùng atlas chữ số canonical (1 có đầu xiên/chân, 4 mở, 7 không gạch ngang), đã agent review; Founder visual QA và đối chiếu chuẩn SGK vẫn còn mở. Các màn cũ chưa được thay đồng loạt.

---

## 📜 7. Quy Tắc Bắt Buộc Khi Cập Nhật Dự Án (Documentation Update Rule)

> ⚠️ **BẮT BUỘC CHO TẤT CẢ DEVELOPERS VÀ AI AGENTS (ANTIGRAVITY):**
>
> Bất cứ khi nào có thay đổi, bổ sung hoặc điều chỉnh liên quan đến:
>
> 1. **Cấu trúc thư mục, packages hoặc dependencies** (thêm/sửa script, thêm package, nâng cấp thư viện...).
> 2. **Lệnh khởi chạy/cấu hình:** cập nhật hướng dẫn hiện hành trong README và SETUP. Chỉ cập nhật `.env.example` khi biến hoặc note cấu hình ENV thực sự đổi; không append log/no-new-ENV.
> 3. **Tiến độ/test/bàn giao/nghiệm thu:** chỉ ghi một lần tại `docs/CHANGELOG.md`, bỏ bản trùng; phase README định tuyến và liên kết tới mục liên quan.
> 4. **Bổ sung màn hình game mới hoặc luồng điều hướng mới**.
> 5. **Đọc tài liệu theo phase/gate:** Bắt đầu từ `phase-workflow-navigator`, `docs/phases/README.md` và package README/file của phase đích; tra các heading/screen IDs liên quan trong Master Plan/Full Screen Flow và chỉ nạp skill chuyên môn cần cho việc đang làm. Không đọc toàn bộ `docs/` và mọi skill mặc định. Giữ đúng scope/approval, kiểm tra nguồn khi có mâu thuẫn và tuân thủ Art Bible khi làm art/game.
> 6. **Cấm Tự Tiện Chạy Trình Duyệt / Chrome Test (No Autonomous Browser Testing):** AI Agent TUYỆT ĐỐI KHÔNG được tự ý mở browser subagent hay Chrome để test tự động khi chưa có sự cho phép rõ ràng từ Founder. Quá trình kiểm thử do Founder tự thao tác manual test trên màn hình thực tế và gửi ảnh phản hồi lỗi/góp ý.
> 7. **Ưu Tiên Tái Sử Dụng & Tạo Mới Bằng AI Khi Thiếu (Zero Mockup Crop Rule):** Kiểm tra kho asset dùng chung trước; nếu chưa có hoặc không gắn vào được thì BẮT BUỘC phải đọc kỹ file `.md` trong `docs/` và tạo mới 100% bằng AI generator (`scripts/batch-generate-assets.py` hoặc AI tool) chuẩn Chibi Storybook viền nâu `#5C3D2E`, zero text, zero lock in sẵn, tách nền Alpha sạch sẽ. TUYỆT ĐỐI KHÔNG ĐƯỢC crop, slice, tách nền hay lấy pixel từ ảnh mockup trong `docs/ui-mockups/*.png` làm runtime asset (tránh dính chữ tiếng Anh, dính khóa in sẵn, vỡ viền).
> 8. **Quy Tắc Bảo Mật Tuyệt Đối & Cấm Đọc File ENV / Dữ Liệu Nhạy Cảm (Absolute Zero ENV & Secret Reading Rule):** AI Agent TUYỆT ĐỐI KHÔNG ĐƯỢC đọc, mở (`view_file`), tìm kiếm (`grep_search`), in ra log (`run_command` với cat, head, tail, echo...) hay trích xuất nội dung từ ENV thật (ngoại lệ `.env.example` template an toàn theo quy tắc tài liệu), bao gồm bất kỳ file biến môi trường thực tế nào (`.env`, `.env.local`, `.env.development`, `.env.production`, `.env.test`, `.env.*`) cũng như bất kỳ file nào chứa dữ liệu nhạy cảm (secret keys, API tokens, mật khẩu, certificates, DB connection strings). Bất cứ khi nào cần kiểm tra cấu hình hoặc giá trị biến môi trường, AI Agent BẮT BUỘC PHẢI hỏi Founder và tạo ô input/prompt rõ ràng để Founder tự tay nhập liệu hoặc cung cấp.
>
> 👉 **BẮT BUỘC PHẢI ĐỒNG BỘ VÀ CẬP NHẬT TRỰC TIẾP VÀO CẢ FILE `README.md` VÀ `SETUP_AND_DEPLOYMENT.md` NGAY TRONG LƯỢT THAO TÁC ĐÓ.**  
> Tuyệt đối không để xảy ra tình trạng code đã thay đổi nhưng hướng dẫn cấu hình sai lệch hoặc thiếu biến môi trường.

**Scope nhân vật được Founder chốt lại 01/10/2026:** 3 selectable MVP (Bo/Miu/Dino), 9 locked future identities; server profile validation and client selection reject locked IDs. 05 mailbox now uses actual incorrect-question history and independent mailbox/letter/3 encouragement poses, linked from map. Quest logic/typecheck pass; accepted remediation now pays 60 acorns with proof-based, idempotent client/server ledgers. All 10 seeded gameplay mechanics and nf_008 supplemental sorting now have implementations and headless checks; historical interim status superseded by Founder Phase1 DONE confirmation 01/10/2026.

**06 closet implementation (01/10/2026):** Independent attic/pedestal, 4 wearable angle families and turn poses for all 3 MVP heroes. Canvas preview/undo, four-angle swipe/keyboard, purchase/equip and per-slot ownership work; prices are central runtime data (hat 30 acorns, Dino bag 60 acorns, wings 6 stars, cat headband 3 stars). Atomic server purchase debits its own balance, preserves progress and rejects unowned/insufficient purchases; offline intents are persisted. Headless closet checks and game typecheck pass. Founder visual fit review and real Neon/auth checks remain pending.

**01 scoped completion (01/10/2026):** 3 selectable canonical heroes + all 9 locked catalog IDs, six cards per page; independent blink/greet strips for each MVP hero preserve approved identity. Nameplates reuse canonical PNG art, model frames keep aspect ratio and feet anchored; duplicate start and stale-page blink callbacks are guarded. `node scripts/check-character-selection.cjs` and game typecheck pass; Founder visual QA pending.

**07 journal implementation (01/10/2026):** Chosen hero, nickname, real currency/badge, actual weekly active duration and first-attempt cognitive-level outcomes; paged original wrong-question retry, no fake chart or mastery percentage. Independent book/cover/page-turn assets; avatar frame reuses canonical selection card. Map avatar opens journal. IndexedDB now separately retains attempts and pending acknowledgements, while owned cloud history has a session-protected read endpoint. Headless journal checks and game typecheck pass; visual/cloud QA pending.

## Kiểm tra regression baseline Phase 1 đã DONE

- `pnpm dev:game`: game tại `http://localhost:5174/`; `pnpm dev:web`: API tại port 3000 (Vite proxy cùng origin). Không tự mở Chrome để test.
- `pnpm typecheck`, `pnpm build:game`, `pnpm check:phase1`: validator 10 seed, các scene/model/reward/auth-gate/queue và service worker production; bài cache cần build trước. Các fixture headless không xác nhận mỹ thuật trên thiết bị.
- `pnpm --filter @math-for-kids/web db:migrate`: tạo schema Better Auth + game trong database đã cấu hình. Cần `.env` thật; không dùng auth giả. Backend giữ ownership, immutable event IDs, reward/quest/purchase một lần và chỉ cấp thưởng với proof từ đáp án.
- `pnpm generate:voice --dry-run` / `pnpm generate:voice`: liệt kê/làm ấm cache các lời đọc cố định qua policy đang publish; không đọc ENV, không tạo video/MP3 câu hỏi seed. `--api-origin=https://api.example.com` chọn server.
- `pnpm voice:setup`, `pnpm voice:start`, `pnpm voice:benchmark`, `pnpm check:voice`, `pnpm prepare:map-assets`: worker, số đo, regression và derivative ảnh đảo xám.
- Production có service worker theo revision: shell và font tiếng Việt local (SIL OFL) được cache; khi vào bản đồ tải nền art dùng chung và action của hero hiện chọn. Chỉ xác nhận pack offline sẵn sàng sau toàn bộ fetch thành công; `/api/*`, cookies và session không cache. Port dev không bật SW; kiểm tra offline PWA trên bản build/preview.
- Điểm review: `?scene=05`, `?scene=06`, `?scene=07`, `?scene=08`; gameplay `?scene=03A/03B/03C/03D/03E/03F/03G&level=nf_xxx` vẫn giữ khóa tiến độ. Pause qua bánh răng/Escape; 20B/20C/20D theo trạng thái thật.

**Founder review implementation 01/10/2026:** ba save slots là ba `childId` độc lập (model có thể trùng); Google roster `/api/child-profiles`, guest `math_kids_profile_roster_v1`, migration backup và queues/history owner scoped. Schema cần migration trên DB được cấu hình bằng `pnpm --filter @math-for-kids/web db:migrate`; lượt này không chạy live DB. `autoHints` mặc định OFF, `showLevelRequirements` ON, toggle theo thiết bị. Chơi mới ở 10 trạm dùng shared deterministic generator/version/seed, retry giữ instance, practice 0 currency/unlock/quest và history riêng; supplemental 03D có random sequence nhưng không assessment giả. Kiểm tra `pnpm check:phase1` bổ sung roster/import/sync và 256 seed × 10 practice templates. Typecheck/game+web builds/headless PASS; server review [game](http://localhost:5174/). [Plan §12](docs/phases/phase-01-mvp-client/phase-01-founder-review-fixes-plan.md#12-implementation-và-điểm-review--01102026) ghi contract, assets/prompts và giới hạn manual/integration.

**00A visual feedback — 01/10/2026:** Founder yêu cầu bảng/nút nhỏ lại và lâu đài dễ thấy. Reuse toàn bộ asset hiện có, không có gap generation. Bảng 720×400 → 576×320, y210 →170, chữ/word-wrap chỉnh theo bảng. BẮT ĐẦU 380×255 →304×204, nhích xuống y=0.86h; hitbox 304×160 giữ rộng. Lâu đài 0.23w →0.34w (cap 0.68h), giữ tỉ lệ và chân tại endpoint (0.56w,0.735h). Create/resize dùng chung layout constants; tách lâu đài khỏi nút che phía trước. Typecheck/build kiểm tra; visual acceptance chờ Founder manual xem, không tự mở browser.

**Founder correction 01/10/2026 — roster/requirements:** card hồ sơ chừa khoảng trống cho tiêu đề, tên và tiến trình; Back/“Bạn đã lưu” từ Tạo mới quay về roster với `newProfile:false`, không thay dữ liệu. Path không có bảng/nút Chơi/Chơi mới/Luyện tiếp; chạm node mở vào gameplay sau hop. Khung yêu cầu dùng chung nằm trong 03–03G, bật/tắt live. Chơi lại tạo bài luyện mới chỉ sau hoàn thành; retry câu sai giữ nguyên seed. Phase 3 kế thừa. Không có asset gap mới; pending Founder manual review tại [game](http://localhost:5174/).

Kiểm chứng correction: `pnpm typecheck`, `pnpm check:phase1`, `pnpm build:game` và `git diff --check` PASS; game server HTTP 200. Headless đã kiểm Back không đổi roster, direct-entry sau hop, replay seed mới sau completion, requirements toggle live. Bố cục thực tế chờ Founder manual QA, không tự mở browser.

**03F Chơi lại — asset gap fix 01/10/2026:** ô đen viền xanh do generator random tam giác/chữ nhật nhưng trước đó chỉ có socket tròn/vuông. Đã tạo hai PNG alpha `socket_triangle`, `socket_rectangle` bằng built-in image_gen, lưu chung ở `apps/game/public/assets/shared/props/puzzle/` với exact prompt sidecar; cập nhật hai manifests, preload cả bốn sockets, căn kích thước socket/token trong cánh cổng và sau resize. Headless kiểm cold preload/file/render cho 10 gameplay practice scenes và cả 6 cặp/12 thứ tự puzzle. Phase 3 reuse family. Founder manual visual QA tại localhost:5174 vẫn pending.

Kiểm chứng asset replay fix: typecheck, toàn bộ `check:phase1`, game build và whitespace check PASS; hai PNG mới trả HTTP 200 trên server review. Không mở browser; Founder nghiệm thu hình thực tế.

Founder tinh chỉnh roster 01/10/2026: hạ chân actor trong card từ y510 xuống y535 (25px game coordinates), giữ chiều cao 245px để tóc cách mép trên và chân vẫn cách tên. Áp dụng mọi model/hồ sơ và khi redraw/resize; reuse asset, không art gap mới. Chờ Founder manual visual QA.

Founder tinh chỉnh 03 counter 01/10/2026: glyph đếm neo y282, giữa phần thân gỗ của bảng y270 (dây/lá làm tâm texture cao hơn tâm thân bảng). Áp dụng lúc khởi tạo, mỗi lần đếm và resize, không chỉ số 0. Reuse canonical number_glyphs/wooden_sign, không asset gap mới; visual chờ Founder xem.

Founder tinh chỉnh rectangle fit 01/10/2026: khối chữ nhật khi ghép dùng kích thước 174×49px theo lòng ổ thay vì scale chỉ theo chiều cao; hình ở khay dùng cùng tỉ lệ. Tween snap giữ riêng scaleX/scaleY, filled redraw/resize reuse cùng helper. Không tạo asset mới; visual chờ Founder xem.

**Founder correction 01/10/2026 — 03A/03C và completion feedback:** cân 03C (nf004/nf007, campaign/practice) bắt đầu ngang; sai không nghiêng, đúng mới nghiêng về bên lớn hơn, dấu bằng giữ ngang; dịch toàn bộ cụm cân bập bênh xuống 90px (chân đế `y: 630`, thanh đòn `y: 400`, đĩa cân `y: 730`, nút trả lời `y: 850`/ô thả dấu `y: 730` và các phím dấu `y: 925`) để đỉnh cột cân không bị bảng gỗ tiêu đề che lấp và tận dụng khoảng trống thoáng đãng bên dưới. 03A giảm rổ chính 260→190px, tăng quả trong rổ 62→84px; nhận drag release trong toàn thân rổ 360×210 thay vì radius50 quanh quả, operand phép tính vẫn giữ nhưng bỏ mọi running subtotal dưới rổ. Phép trừ dùng rổ nhỏ cạnh tay thỏ để nhận cà rốt, không đặt dưới chân; redraw/resize giữ lượng đã di chuyển. Reuse canonical props/actors, không asset gap mới.

**Founder correction 01/10/2026 — Roster limit & Avatar portrait tuning:**
- **Chặn vào màn tạo nhân vật khi đủ 3 bạn:** `CharacterSelectScene` kiểm tra giới hạn 3 hồ sơ (`savedProfiles.length >= 3`); nếu đã đủ 3 bạn thì tuyệt đối không vào form tạo nhân vật mới, tự động điều hướng sang màn danh sách 3 bạn đã lưu (`drawRoster`). Nút "Thêm bạn chơi" bị làm mờ và hiển thị thông báo "Đã đủ 3 bạn. Xóa một bạn để thêm nhé.".
- **Điều hướng Back từ màn các đảo (WorldMapScene):** Nút Close gỗ Chibi góc trên bên trái khi ở góc nhìn đảo (`world-overview`) điều hướng về `CharacterSelectScene` kèm `{ newProfile: false }`, quay về màn 3 nhân vật đã lưu thay vì tạo mới.
- **Canh chỉnh Avatar Bé Bo trong khung tròn HUD gỗ:** Bổ sung cơ chế tinh chỉnh riêng (`portraitTuning`) theo từng nhân vật trong `WorldMapScene`. Bé Bo (`chibi_bo_superman`) được dịch sang phải `dx: +9px`, dịch lên `dy: -2px` và xoay nhẹ `angle: +2°` để khuôn mặt và ánh mắt nằm ngay ngắn, chính giữa tâm khung tròn gỗ mà hoàn toàn không ảnh hưởng đến tọa độ chuẩn của Bé Miu (`chibi_miu_cat`) và Bé Dino (`chibi_dino`).
- **Canh chỉnh bố cục Sổ nhật ký (`AdventureJournalScene`):** Bảng báo cáo 3 mức độ nhận thức ở trang phải được tái cấu trúc dạng cột rõ ràng (Mức độ nhận thức, Đã đúng, Đã luyện); thời gian học tuần canh chỉnh liền mạch; phần chân trang làm lại câu sai được chuyển đổi sang chuẩn phong cách Thư nhiệm vụ / Hòm thư (`RemediationQuestScene`) tinh gọn: hàng điều hướng gồm nút gỗ `[ Trước ]` và `[ Tiếp ]` (`cta_play_plate` 50px) kẹp giữa là chữ "TRẠM" và số trạm Chibi hiển thị qua `numberDisplay` (không kèm icon hạt sồi/sao gây rối mắt), bên dưới là nút gỗ `[ LÀM LẠI CÂU SAI ]` (58px) dóng chuẩn tâm trang sách; trang trái dùng thuật toán tính khoảng cách động (`drawStatPair`) chừa chính xác 12px giữa icon và các chữ số 2-3 chữ số, cách nhau 66px giữa cụm Sao và Hạt sồi; nút Close đặt đúng tọa độ an toàn Rule 12.
- **Thoát trực tiếp từ màn chơi về Bản đồ (`TapCountScene`, `LessonScene`, `PuzzleGateScene`, `SortingEggsScene`):** Nút tròn đóng gỗ Chibi `(X)` (`close_button`) và phím Escape trong tất cả các màn gameplay nay sẽ trực tiếp thoát về Bản đồ thế giới (`WorldMapScene` với `{ view: 'region-level-path' }`) thay vì bật popup cài đặt/tạm dừng "NGHỈ MỘT CHÚT" (`openPause`). Nút bánh răng cài đặt trên góc phải (`pause_gear`) vẫn hoạt động độc lập cho phụ huynh/bé khi cần tinh chỉnh âm lượng.
- **Canh chỉnh bố cục Cài đặt gia đình (`FamilySettingsScene`):** Tên nhân vật (Bé Bo/Miu/Dino) được dời lên trên đầu nhân vật, thẳng hàng với biểu tượng khiên bảo vệ; 5 nút gạt toggle ở cột phải được thu gọn chiều cao track từ 105px xuống 80px và dãn cách 96px, tạo khoảng hở rõ ràng 16px giữa các nút thay vì dính liền mép nhau; dòng chữ lưu ý "Hành trình thuộc về gia đình. Chỉ cha mẹ đổi quyền vượt cấp." được đưa từ mép viền đáy khung lên nằm ngay ngắn dưới chân nhân vật; nút Close tuân thủ chuẩn Rule 12 ở góc trên bên trái.

03–03G dùng completion gate: chờ các tween hữu hạn của phản hồi kết thúc, tối thiểu 900ms hiển thị phản hồi và thêm 500ms giữ kết quả; reduced motion giữ kết quả 600+200ms không cần đợi tween. Các vòng idle không chặn gate. 03B đợi cả chuỗi nhảy/đáp/dust, 03E đợi FX, 03G đợi log/badge; 03F đợi token settle rồi mở cổng, 03D chỉ mở nút replay sau feedback. Pause giữ nguyên timer/tween; resize trong feedback không hủy tween gây chuyển sớm; bật reduced motion gỡ việc chờ motion an toàn. Không thay đổi score/reward/retry/seed hay chosenAvatarId. Visual acceptance chờ Founder manual QA.

Validation completion/basket/scale correction: `pnpm typecheck`, `pnpm check:phase1`, `pnpm build:game`, whitespace check PASS; thêm regression neutral/wrong tilt, finite callback + hold trước navigation, thả ở mép rổ, không subtotal, resize/reduced-motion/shutdown. Sau static reduced-motion gate adjustment, targeted puzzle checks PASS. Server HTTP 200 tại localhost:5174. Visual pending Founder; không browser automation.

## 🚀 8. Triển Khai Vercel Monorepo (Production Deployment)

Dự án áp dụng mô hình kiến trúc phân tách 2 Vercel Projects độc lập từ cùng 1 Monorepo repository GitHub (`trudyan141/MathElementary`):

| Dự án Vercel | Phân Hệ | Công Nghệ | Vercel Root Directory | Production URL |
| :--- | :--- | :--- | :--- | :--- |
| **`math-elementary-game`** | Game Client (Bé & Gia Đình) | Vite + Phaser 4.2.1 (Static SPA) | `apps/game` | [https://math-elementary-game.vercel.app](https://math-elementary-game.vercel.app) |
| **`math-elementary-web`** | Backend API & Admin CMS | Next.js 14 App Router + Route Handlers | `apps/web` | [https://math-elementary-web.vercel.app](https://math-elementary-web.vercel.app) |

### Lợi ích của kiến trúc tách rời 2 Projects:
1. **Bảo mật tuyệt đối (Zero ENV Leak):** Game Client là Single Page Application tĩnh, hoàn toàn không chứa và không thể truy cập các biến môi trường nhạy cảm (`DATABASE_URL`, `BETTER_AUTH_SECRET`, `R2_SECRET_ACCESS_KEY`).
2. **Hiệu năng & Tối ưu chi phí:** Game Client được phân phối trực tiếp từ Vercel Global Edge CDN, tải cực nhanh, không tiêu tốn tài nguyên Serverless Function. Web/API Serverless chỉ kích hoạt khi có request backend.
3. **Độc lập Build & Deploy:** Sử dụng script lọc thay đổi (`scripts/ignore-build-game.sh` và `scripts/ignore-build-web.sh`), khi commit chỉ chạm vào thư mục game thì Vercel Web sẽ tự động bỏ qua build (và ngược lại), tiết kiệm 100% thời gian chờ và quota build Vercel.

### Cấu hình biến môi trường trên Vercel Dashboard:
- **Project `math-elementary-game`:**
  - `VITE_API_BASE_URL`: URL phân hệ Web; bỏ trống để dùng proxy `/api/*` cùng origin.
- **Project `math-elementary-web`:**
  - `DATABASE_URL`: Connection string Neon Postgres.
  - `BETTER_AUTH_SECRET`: Khóa bí mật Better Auth 32 ký tự.
  - `BETTER_AUTH_URL`: `https://math-elementary-web.vercel.app`.
  - `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: Khóa Google Cloud OAuth.
  - `VOICE_WORKER_URL` & `VOICE_WORKER_TOKEN`: host HTTPS và token riêng của speech worker; Google TTS key không dùng trong runtime mới.
  - `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`: Cloudflare R2 credentials.

**Production API origin:** `GAME_ORIGIN` là danh sách origin game chính xác, phân cách bằng dấu phẩy; không chấp nhận wildcard Vercel. Proxy production cùng origin hiện có trong `apps/game/vercel.json`; `VITE_API_BASE_URL` nếu được cấu hình sẽ gọi trực tiếp backend và cần CORS/cookie tương ứng. Không thêm biến môi trường mới.

**Chuyển scene/view:** Scene start/restart giữ một bản sao Canvas của khung hình cũ trong lúc màn kế tiếp tải asset; bỏ sau `create` + first render, reset trạng thái nhấn Pointer cũ rồi khôi phục input và giải phóng buffer. Quy tắc này áp dụng cả timeout/destroy để Back trên mobile không giữ slot touch đã thả trong lúc tải. Hai view bản đồ reveal view mới trên view cũ còn nguyên nền, hỗ trợ reduced-motion, không fade qua nền trống. `pnpm check:performance` bao gồm regression handoff/map; build production và Founder manual QA vẫn cần trước release. [Contract touch](docs/architecture/client-performance.md#hợp-đồng-touch-khi-chuyển-scene) · [Evidence mobile Back](docs/CHANGELOG.md#log-0041).

**Mobile/voice implementation 01/10/2026:** bản đồ tải/dựng riêng overview/path, chỉ hero đã chọn; 5 ảnh xám derivative giữ alpha/kích thước từ canonical sprites, không xử lý filter canvas lúc create. View ẩn pause decorative tweens. Handoff giữ ảnh cũ và khóa input đến khung hình mới đầu tiên; budget decoded 96 MiB chỉ loại background riêng không còn consumer, pin active/paused/sleeping/loading. `?perf=1` thêm thời gian chuyển màn trong `window.mathKidsPerformance.snapshot()`. Giữ canvas logical1080/Phaser4.2.1; render tier/resize derivatives cần số đo và manual QA. [Báo cáo triển khai](docs/CHANGELOG.md#log-0076). Worker thử local: câu mới 0.48–1.30s, cache trong worker <1ms; không phải số đo trên iPhone/Pad hoặc Vercel. Trang Admin cần migration schema voice trên DB do Founder cấu hình.

CORS rollout voice: các preview `math-*.vercel.app`/`admin-math-*.vercel.app` không còn được tin chỉ vì hostname có prefix. Founder thêm domain preview thực vào `GAME_ORIGIN` (comma-separated) khi cần, ở local/Vercel rồi restart/redeploy Web. Voice yêu cầu exact configured origin hoặc same-origin, kể cả preflight. Các API cũ vẫn giữ hai hostname production cố định hiện có; không mở wildcard mới.

**Admin UI/runtime — triển khai 02/10/2026:** UI đã restyle; bốn nhóm AUTH/MFA, Canvas/publish, real OCR/purge và exam run/response đã code. Có migration bổ sung, AWS S3 SDK/tsx và script `pnpm worker:documents`; Node20+, khuyến nghị Node22. Thêm GEMINI_OCR_MODEL, GEMINI_API_KEY dùng server worker; R2_* private storage và GAME_ORIGIN sandbox theo cấu hình hiện có. Founder tự nhập key từ Cloudflare R2/Google AI Studio trên local/worker và Vercel như [SETUP](SETUP_AND_DEPLOYMENT.md). Không đọc ENV, không tự chạy migration/deploy/worker thật. [Báo cáo runtime/evidence](docs/CHANGELOG.md#log-0078). `pnpm check:phase2` kiểm DB cô lập; Founder manual QA/services integration pending. AUDIO-001 browser default, natural/instant OPEN.

### MG-06 — Nối nhóm với số
MG-06 (`match_groups`, screen `03R`) adds an authored mini-game where the child taps an object group and then its matching number card. Admin Create/Edit/OCR review and Canvas preview use the same validated payload; the starter uses canonical apple, carrot, and pear sprites plus the existing connector art. Runtime revision: `phase2-pinned-v10-match-groups`. No new environment key or dependency is required; see [Phase 2 status](docs/phases/phase-02-admin-platform/README.md).



## Tài liệu và chức năng Admin bản đồ

Admin → **Quản lý bản đồ** (`/maps`) → Lớp1 → Sông tại `/maps/1/subtraction_river`; URL `/curriculum/maps/subtraction_river` cũ chỉ redirect. Review preset đường đi và placements từ Kho game; nút xuất bản tự lưu immutable revision khi cần. Preview dùng Phaser Canvas, khung FIT và canonical node/hero/Nene cùng layout/path/bounds của client. Publish kiểm revision/fingerprint, runtime/asset/compiler/boss/prerequisite và manual QA; client chỉ nhận snapshot Admin đã publish. Hướng dẫn chi tiết ở [contract map](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md). Trạng thái triển khai/duyệt xem [nhật ký](docs/CHANGELOG.md).

`pnpm check:docs-log-policy` kiểm nơi ghi log, link/anchor nhật ký và comment tiến độ trong ENV template. Đây là check tĩnh, không đọc ENV thật hoặc mở browser.

`pnpm check:addition-village` kiểm prerequisite S02 của trạm đầu Sông: phép trừ trong 10, parity compiler server/preview, nhảy lùi, kết quả 0, giữ đáp án khi sai và feedback thường/giảm chuyển động. Trong editor map Sông, dùng **Mở Sông để biên soạn game** bằng quyền author để cho phép chọn vùng trong Tạo/Sửa/OCR; thao tác này chỉ cập nhật metadata biên soạn. Khi tạo S02, đặt **Số lớn nhất trên đường đá** =10 cho chặng nhập môn; trường `operandMax` giới hạn số đầu và số bước khi sinh đề, payload cũ thiếu trường giữ miền20. Game và map vẫn cần preview/xuất bản/gate release riêng theo [hợp đồng Sông](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md).

## Tra cứu tài liệu theo task

[Docs index](docs/README.md) dẫn tới owner; `pnpm docs:log -- --feature <feature>` hoặc `--id <ID>` đọc đúng log liên quan, `--metadata` xem vị trí trước khi mở evidence dài. Index là cache local/CI không lưu trong Git; query trên và `pnpm check:docs` tự sinh/cập nhật theo CHANGELOG của nhánh hiện tại rồi kiểm tài liệu; `pnpm check:docs-log-reader` kiểm query. Không đọc toàn nhật ký/prompt/skill mặc định. Hướng dẫn chi tiết tại [documentation policy](docs/documentation-policy.md).

Quy trình AI đọc theo task và ví dụ tiếp Phase 3: [documentation policy](docs/documentation-policy.md#ví-dụ-lệnh-kiểm-tra-và-làm-tiếp-phase-3). `pnpm check:docs` kiểm rules AGENTS 1–26; khi cần số trạm hiện tại phải đối chiếu nguồn Admin/database, không lấy log/plan làm catalog live.


## SGK tham chiếu tùy chọn

Game hỗ trợ học toán, không bắt buộc bám sát/phủ đủ SGK. Tạo/Sửa/OCR/preview cho chọn **Không liên kết SGK** hoặc kỹ năng chưa đối chiếu; cả hai vẫn xuất bản được theo kiểm tra toán học/đáp án và chơi thử đúng revision. Công tắc Đã đối chiếu chỉ là metadata, không tự bật để bỏ chặn. Khi khai báo SGK, chỉ ghi nguồn Kết nối tri thức/bài/trang đã xác minh. Bỏ liên kết cũ tạo revision mới, giữ history/lớp/placement; không cần migration dữ liệu hoặc biến cấu hình mới. Kiểm `pnpm check:optional-curriculum`; [contract](docs/phases/phase-03-grade1-expansion/content-admin-integration.md#tham-chiếu-sgk-tùy-chọn) · [nhật ký](docs/CHANGELOG.md#four-gameplay-bugs-2026-10-05).

## Gameplay: hai lượt, nghe lại và kéo thả

Game thường mới mặc định hai lượt; boss giữ cấu hình riêng. Chống trùng trên toàn miền biến thể hợp lệ của cấu hình từng mechanic (không giới hạn seed), loa gỗ cạnh bảng đề và thao tác chạm/kéo nhận mép dùng chung runtime Admin preview/client. Xem [hợp đồng gameplay](docs/architecture/universal-practice-engine.md) và [nhật ký]( docs/CHANGELOG.md#four-gameplay-bugs-2026-10-05).

Trong Admin `/games`, dùng **Kiểm tra chuyển toàn bộ trạm lớp 1 sang 2 lượt**, xem đảo/ID/revision và lỗi preflight nếu có, rồi **Áp dụng 2 lượt cho … trạm thường** bằng phiên có quyền author/publish. Phạm vi mọi đảo lớp1 độc lập bộ lọc; boss giữ riêng, trạm đã2 không tạo revision thừa. Bài đã publish chỉ đổi số lượt kế thừa publication, giữ nội dung/SGK/reward; SGK là tham chiếu tùy chọn cho cả nội dung mới/sửa, không chặn publish. Catalog thay đổi đồng thời yêu cầu kiểm tra lại; lỗi ghi rollback cả batch. Không seed/reset database để chuyển số lượt. Sau server confirm, kiểm API catalog/profile và tạo lại batch ảnh thư viện hiện hành. `pnpm check:gameplay-bugs` kiểm migration/tiến độ mọi đảo bằng PostgreSQL in-memory; không thực hiện publish live.

Kiểm miền đầy đủ: `pnpm check:practice-exact`; descriptor v3 giữ rank/revision, v1/v2 tiếp tục chấm/retry nguyên đề lịch sử.

### Phép trừ kéo quà trong Admin

Mẫu `subtraction` có trường **Bối cảnh kéo bớt**: giữ Thỏ/cà rốt cho nội dung cũ hoặc chọn **Quà cho Vịt Vàng** (`deliveryContext: river_gift`). Mode mới `deliveryVersion:2` chỉ chấm số còn lại: chạm táo để tự bay hoặc kéo vào rổ dài Vịt đang cầm, đủ b quả tự hiện đáp án; replay exact-domain gồm55 cặp1≤b≤a≤10. Revision lịch sử thiếu version/1 giữ hai bước để retry không đổi nghĩa. Form Tạo/Sửa/OCR dùng chung payload, preview và client dùng chung DragDropScene. Kiểm bằng `pnpm check:teacher-forms`, `pnpm check:addition-village` và `pnpm check:practice-exact`; art/Canvas và publication theo gate Sông ở [handoff](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md).

Mẫu S03 một bước có **Cách minh họa phép trừ → Tặng táo cho Rái Cá — chạm hoặc kéo** (`illustrationContext:river_take`). Một rổ thay đổi từ a còn a−b; táo80px bay cong sang rổ Rái Cá đang cầm (NPC220px/rổ nguồn220px), sau đó bé chọn số đã lấy trong `a−□=a−b`. Chạm/kéo từng quả, sai giữ lượng đã chuyển; compiler giới hạn1≤b≤a≤10 và chấm b, replay có55 cặp. Preview/client dùng chung runtime; chạm/kéo từng quả bay480ms, reduced motion chuyển ngay theo thao tác; đủ b quả mới mở lựa chọn. Kiểm bằng các lệnh teacher-forms/addition-village/practice-exact/gallery ở trên; nghiệm thu Canvas theo từng trạm Admin.

Mẫu S04 có **Cách kể chuyện phép trừ → Vịt mang bánh đi — ghép phép trừ** (`illustrationContext:river_story`). Mode mới `storyVersion:3`: Vịt và Rái Cá cùng chiều cao, cùng cầm rổ trên tay; Vịt có a bánh, tặng b chiếc sang rổ Rái Cá; rồi chạm/kéo một thẻ đẳng thức khớp câu chuyện vào bảng gỗ. Compiler có3 thẻ khác nhau, một đáp án theo hành động; miền1≤b≤a≤10/replay55 cặp, v2 giữ một bạn cầm rổ, v1/thiếu version giữ khay lịch sử, recipe cũ không opt-in giữ nguyên. Runtime preview/client chung, thẻ xáo deterministic theo session; dùng các checks S03 ở trên và gate manual từng trạm.

### Bộ mini game phép trừ đa dạng trong Admin

Thư viện có58 mẫu, gồm R01–R08: lá chọn bớt, bè theo nhóm, hái để còn lượng mục tiêu, so sánh hai bến, chọn dấu theo hành động, số không, chọn cầu và khay mười ô. Form Tạo/Sửa/OCR dùng chung cấu hình/compiler và Canvas runtime; số lượng/nhóm/hành động/miền số đều hiện trong form. R08 cho chọn trong10 hoặc20, chỉ sinh phép trừ không nhớ trên10; kỹ năng mới phải đối chiếu SGK trước publish. Có thể dùng M2/M3 cho khách xuống/lên xe, M4 **Thuyền cập cảng** cho khách qua cầu bến/thuyền đung đưa/sóng nước khi rời bến, và B10 cho đúng10 câu tổng hợp. Instance phải lưu trong Kho Admin, không thêm catalog client riêng. Form nối tiếp tính từ cả placements draft/published và giữ thứ tự người biên soạn đã nhập.

Mở [report review từng game](docs/phases/phase-03-grade1-expansion/reports/subtraction-river-drafts-2026-10-06.md) để xem hành động, đề mẫu, link saved preview và các điểm Founder cần manual kiểm. Gate publish/map/release vẫn theo [handoff Sông](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md). Kiểm source: `pnpm typecheck`, `pnpm check:teacher-forms`, `pnpm check:addition-village`, `pnpm check:practice-exact`, `pnpm check:template-gallery`; lịch sử kiểm chứng ở [nhật ký](docs/CHANGELOG.md#subtraction-river-current-handoff).

R02 mới dùng raftVersion2: từng khúc trên bờ, chạm ghép một bè (cho phép0 đến toàn bộ), chạm lại để hoàn tác và bấm nút hoàn thành bàn tay giơ ngón cái trên sông để chấm số còn; sai thì tháo bè, trả toàn bộ khúc về bờ để ráp lại; giữ chế độ nhóm v1 trong lịch sử. RiverBoard R01–R08 tăng khoảng dấu/ô kết quả, không thu nhỏ chữ/socket. Feedback đúng R02 chỉ điền kết quả, không thêm ngôi sao trên bảng phép tính. Quà cho Vịt Vàng deliveryVersion2 dùng Vịt240px/rổ nguồn190px, pose rổ dài mới và táo80px cùng cỡ khi nhận; giữ thao tác chạm/kéo và dữ kiện. Blueprint/revision Admin và đáp án không đổi.

### Đổi thứ tự màn trong Admin

Kho game → Chỉnh sửa màn chơi → **Thứ tự trạm trên bản đồ**. Form chung nạp thứ tự placement từ backend cho mọi loại màn đã gắn vào bản đồ. Nhập số nguyên từ1; khi lưu, màn chuyển tới vị trí đó trong cùng lớp/vùng, các màn liên quan dời theo, số vượt cuối tuyến được đưa về cuối. Để trống hoặc giữ số hiện tại thì không đổi placement. API khóa placement trong transaction, tránh trùng thứ tự; giữ ID màn/placement, boss và lịch sử revision. Game chưa có placement cần gắn vào bản đồ trước; đổi thứ tự và chuyển lớp/vùng là hai thao tác riêng. Kiểm chứng/manual QA xem [nhật ký](docs/CHANGELOG.md#admin-edit-station-order-2026-10-06); không tự debug khi chưa được Founder cho phép.

### Ghi nhớ bộ lọc Admin

Kho game tự lưu lớp, vùng, kỹ năng và trạng thái theo tài khoản Admin trên trình duyệt hiện tại. Quay lại từ Edit/Preview, tải lại hoặc mở lại trình duyệt khôi phục lựa chọn; Làm mới chỉ tải dữ liệu, không xóa bộ lọc. Đổi lớp xóa vùng/kỹ năng phụ thuộc, đổi vùng xóa kỹ năng; lựa chọn không còn trong curriculum được bỏ khi metadata tải thành công. Thư viện chọn mini game trong Tạo/Sửa/OCR cũng nhớ nội dung tìm kiếm và nhóm kiến thức. Không lưu cursor phân trang, nội dung game hoặc thông tin phiên đăng nhập; trình duyệt chặn storage vẫn lọc bình thường nhưng không nhớ qua lần mở. Kiểm chứng và manual QA xem [nhật ký](docs/CHANGELOG.md#admin-saved-filters-2026-10-06).

S04 storyVersion4 giữ NPC nhỏ220px, bánh mặc định28px và cùng cỡ giữa hai rổ. Ghép đúng chỉ hiển thị biểu thức trên bảng lớn, ẩn khung thẻ nhỏ. S03/S04 cùng runtime trong preview Admin và client; gallery invalidation theo source/asset. Founder manual QA và ảnh WebP mới còn pending; không tự debug/check khi chưa được phép.

Trong Admin Sửa R02 chọn **Cách ghép bè → Chạm từng khúc trên bờ — ghép một bè**, nhập lượng ban đầu/lượng bớt rồi lưu nháp immutable. Dữ kiện mặc định8−4 không ngăn bé thả đủ8: khi đó chấm số còn0 và cho sửa. Source và immutable draft cùng runtime; Founder manual review trước xác nhận/publish. Checks/Canvas/gallery thực tế pending theo quy tắc không tự debug.

Control xác nhận chung dùng completion_button (bàn tay giơ ngón cái trong viền hoa gỗ), qua completionControl cho RiverBoard, Phase3 confirm mini game cộng/trừ và river-gift legacy; giữ dấu bằng trong biểu thức. R02 v2 dùng sprite river_raft buộc dây, frame modular đúng1–10 khúc và completion_button dùng chung, không gắn hình bè; feedback sai phục hồi toàn bộ gỗ để ráp lại, giữ lịch sử lượt sai. riverMotion cho bè/vật trôi đi theo centerline của forest_stream, cùng phép scale/translate của asset; R02/R06/R07 dùng chung, reduced motion/hủy lifecycle hữu hạn. Reload Game/Web cùng phiên bản; bản nháp R02 v2 giữ nguyên dữ kiện. Founder manual QA/ảnh gallery mới pending, không tự debug/test.

R01 leafVersion2: cây xanh canonical trên đảo nhỏ bên trái sông; tán xanh cố định, a vật đếm riêng gắn trên tán. Admin chọn lá vàng/táo/lê/dâu bằng treeTokenAssetId, lời đề và sprite đồng bộ; chạm vật rơi/trôi theo riverMotion, hoàn thành bằng bàn tay dùng chung, sai trả toàn bộ vật lên cây. Form Tạo/Sửa/OCR chọn kiểu mới hoặc lịch sử, compiler/PRNG giữ dữ kiện1–10 và version; xem [contract Sông](docs/phases/phase-03-grade1-expansion/mechanic-contracts.md). Founder manual QA pending theo quy tắc không tự debug/test.

R03 harvestVersion2: táo treo trên tán xanh, Nene cầm rổ đi tới hứng từng quả; cho hái0…a, bàn tay xác nhận lượng thật sau queue, sai phục hồi toàn bộ táo/rổ rỗng. Tạo/Sửa/OCR chọn cách mới hoặc lịch sử; compiler/PRNG fingerprint giữ version. Runtime Sông không gắn ngôi sao khen đúng trên bảng phép tính; giữ glyph bằng trong biểu thức và phần thưởng cuối màn. Xem [contract Sông](docs/phases/phase-03-grade1-expansion/mechanic-contracts.md), Founder manual QA pending.

Feedback đúng của renderer gameplay Phase3 không thêm sao trang trí lên bảng phép tính, áp dụng thống nhất cho preview và client, độc lập metadata vùng.

Sông R04 hỗ trợ vật đếm lá/táo/lê/dâu trong khay và giấu kết quả bằng ?; R05/R06 có `observationVersion:2` cho cây tự rụng táo/lá trước khi chọn dấu/số. R07 ráp cầu đúng vào sông. Cấu hình có trong Admin; preview/client dùng cùng runtime.

R01 `leafVersion:3` và R03 `harvestVersion:3` thay bàn tay bằng ba thẻ số kéo/chạm vào ô biểu thức; compiler/Admin/practice giữ version lịch sử. R05 tự rụng chạy theo scene update với ready/deadline phục hồi hữu hạn.

Ảnh chia sẻ của game: metadata Open Graph/Twitter nằm trong `apps/game/index.html`, dùng URL public tuyệt đối `https://math-lands.vercel.app/social/math-lands-share-v2.png`. File PNG tĩnh trong `apps/game/public/social/` được đưa vào Vite dist; dùng nguyên ảnh landing page thực tế Founder cung cấp, không crop/chỉnh sửa; ảnh chỉ dùng social preview, không làm sprite gameplay. Đổi domain thì cập nhật URL metadata; đổi art thì tăng tên version để tránh cache ảnh cũ. Cần deploy game để link production nhận metadata mới; tin nhắn đã gửi có thể giữ cache của nền tảng.

Mobile mở từ Zalo/Discord: ứng dụng chủ có thể giữ viewport dọc. Màn hướng dẫn xoay có chỉ dẫn mở bằng Safari/Chrome. Sau thao tác toàn màn hình rõ ràng, runtime thử `screen.orientation.lock("landscape")` nếu hỗ trợ; lỗi bị từ chối không chặn game và không được coi là đã xoay vật lý. Website không vượt được khóa orientation của host; không tự yêu cầu fullscreen lúc tải trang.

Các cấu hình cây R01/R03 version2 đã lưu cũng hiện ba thẻ số kéo/chạm, thay nút like; giữ dữ kiện và đáp án compiler, không cần đổi cấu hình Admin để nhận UI này.
