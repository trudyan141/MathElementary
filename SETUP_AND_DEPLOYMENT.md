Gallery batch/upload/status có deadline30giây, resume từ trạng thái server khi hết hạn; không mất ảnh đã lưu. Capture/handshake có deadline riêng theo [contract gallery](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md).

Kiểm gate hồi quy dùng catalog/seed mở rộng và campaign theo revision; OCR hợp lệ lưu nháp/pending, Admin xác nhận preview đúng revision rồi mới xuất bản. Preview không đọc bộ nhớ hồ sơ/map của bé; ID trạm thiếu trong catalog được khóa. Chạy `pnpm check:phase1` và `pnpm check:phase2` cùng các check domain khi sửa luồng này.

Lâu Đài dùng [contract map/chinh phục sáu đảo](docs/phases/phase-03-grade1-expansion/time-castle-map-contract.md): Admin lưu nháp/xuất bản map qua pipeline chung, client đọc snapshot published; popup Rồng có hai frame vỗ tay và chỉ chúc hoàn tất Vương Quốc khi đủ boss sáu vùng của đúng hồ sơ. Gate cuối theo [3.F](docs/phases/phase-03-grade1-expansion/verification-and-release.md), evidence tại [nhật ký](docs/CHANGELOG.md#time-castle-plan-2026-10-11).

Founder kiểm vị trí NPC Lâu Đài ở game thường và các nguồn boss, desktop/mobile/rotate: Cú (Rùa ở bài bữa sáng) đứng lề trái, không đè Rồng/bánh răng bên phải, avatar/Nene phía dưới, thẻ chọn hoặc đồng hồ giữa màn. Hai bài hẹn giữ actor theo ô bài. `pnpm check:time-castle` kiểm bounds source; gallery ảnh mới/device QA pending.

Manual QA TG09: ngày đích chỉ hiện “?” cho thứ, giữ số ngày; tap/drag bay đúng dấu hỏi rồi hiện lựa chọn. TG10 và Hẹn Rùa ngày mai TG11: số1–2–3 nằm trong header xanh lớn hơn, không chạm tên thứ. Chạy `pnpm check:time-castle`; gallery ảnh thật vẫn qua action được phép.

Manual QA TG05/TG07/TG08: Hôm qua bên trái Hôm nay, Ngày mai bên phải; chạm/kéo thẻ thứ → thẻ bay vào ô “?” → hiện thứ vừa chọn rồi chấm; thả ngoài không ghi attempt, pause/resize/reduced motion không chấm hai lần. TG12: tên thứ ở giữa header xanh, không chạm đồng hồ/đường viền. `pnpm check:time-castle` bao gồm fixture renderer cho luồng này; ảnh gallery và đọc rõ trên thiết bị cần Founder QA.

Khi sửa nút hoàn thành dùng chung, chạy `pnpm check:completion-bell`, `pnpm check:time-castle`, `pnpm check:mountain-activities`, `pnpm check:addition-village`, `pnpm check:template-gallery` và typecheck. Founder manual kiểm chuông ở các game trước đây dùng bàn tay: chạm/rung/tiếng chuông, mute, reduced motion, pause/thoát; cập nhật ảnh mẫu qua action gallery được phép. [Contract chuông](docs/phases/phase-03-grade1-expansion/mechanic-contracts.md#chuông-hoàn-thành-dùng-chung).

Khi manual kiểm TG02, kiểm nhãn Kim giờ/Kim phút nằm trọn header xanh72px, tách khỏi hình kim; lắp hai kim rồi đổi chọn Kim giờ/Kim phút: dấu chọn ở ô và mặt số phải khớp; thử kéo, +1, phím mũi tên, pause/resize và đổi lại kim. Ô trống không chỉnh góc ẩn. Preview Admin và client dùng cùng renderer; ảnh mẫu cần Thử lại ảnh/Tạo lại theo contract gallery sau đổi source. [Contract Thời gian](docs/phases/phase-03-grade1-expansion/mechanic-contracts.md#lâu-đài--castleversion1).

Núi dùng authored snapshot chung Sông/City, prerequisite boss City hoặc Vượt cấp chung; capability không tự xuất bản/mở map Admin. [Các bước Founder kiểm client](docs/phases/phase-03-grade1-expansion/phase3-after-mountain-review-2026-10-11.md#founder-kiểm-tuyến-client-như-thế-nào).

Lâu Đài dùng cùng pipeline authored map/snapshot/Admin với Sông/City/Núi, không thêm cấu hình ENV hay quyền riêng theo đảo. [Plan đảo cuối](docs/phases/phase-03-grade1-expansion/time-castle-founder-review-2026-10-11.md) mô tả authoring/default/replay/gallery đến release/3.F. Kho game → Lớp1 → Lâu Đài → **Lưu 13 bản nháp Lâu Đài** lưu bộ TG01–TG13 để Founder test chung; **Xem game đã lưu** mở đúng revision Admin. Boss nháp dùng pool nguồn nháp để review, điều kiện publish vẫn cần10 nguồn published. Chạy `pnpm check:time-castle`, `pnpm typecheck`, `pnpm check:teacher-forms`, `pnpm check:template-gallery` và `pnpm build:game` khi sửa bộ này; [checklist tuyến Núi](docs/phases/phase-03-grade1-expansion/phase3-after-mountain-review-2026-10-11.md) giữ phần kiểm client. Dùng snapshot API/revision để phân biệt publish game, map release và deploy; không dùng preview làm bằng chứng đã release.

Boss Núi DL15 dùng bố cục chung cho giới thiệu và hoàn thành: hai hàng cờ phía trên cửa, số10 riêng bên trái, trạm đóng/mở không bị che; nút Giúp bạn ấy thẳng tâm cửa. [Contract Núi](docs/phases/phase-03-grade1-expansion/measurement-mountain-remaining-contract.md#dl15-cờ-không-che-trạm-ngắm-sao).

Núi DL09/DL14 dùng font Canvas hợp lệ và số đoán căn giữa bảng; DL12/DL13 đặt cầu ngang lòng sông, ba ván cùng đầu trái và kéo thả để đo/gắn. DL14 mở thước tự căn về0 và hiện đáp án ngay. Contract tại [Núi DL03–DL15](docs/phases/phase-03-grade1-expansion/measurement-mountain-remaining-contract.md).

Bộ game thành phố dùng Thỏ Trắng ở màn thường, Robot chỉ ở boss; boss Robot dùng10đèn bật dần (đèn intro lớn, cao tối đa140px) thay khúc gỗ và không có Thỏ trong các câu chơi; SC01 có nhãn Nhà mẫu/Nhà làm cỡ32px đồng nhất với Mẫu/Con ghép với khai báo font Canvas hợp lệ và Thỏ Trắng đứng tách khỏi chân nhà; hình tham chiếu có nhãn Mẫu, đồ vật ghép đúng bay lên lệch phải và dưới mẫu để tách hai hình, hòm thư dùng frame mở/đóng, xe thư lớn chạy dưới mặt đường kèm khói và động cơ có sẵn và rổ cửa hàng nằm ngoài bảng. HK13 cho vật bay lên rồi rơi vào lòng rổ, nằm lại giữa lưng rổ và vành trước; reduced motion giữ cùng kết quả tĩnh. SC03/HK09 dùng dây neo liên tục từ đầu cần cẩu tới móc, khối gạch đi cùng móc và nằm giữa mặt gỗ khi thả, nút chuông giao hàng rung/kêu khi bấm (tôn trọng mute/reduced motion). SC04/HK15 chỉ kéo gói hàng vào ô, không gắn Thỏ Trắng lên kiện. Preview/Admin và client dùng chung renderer; xem [contract bố cục](docs/phases/phase-03-grade1-expansion/shape-city-games-contract.md#bố-cục-tham-chiếu-và-nhận-đồ). HK16 dùng sân khấu lớn cao500px, ô trước/sau dời theo sân khấu và vật sau giữ đúng lớp che. HK06 dùng đầu máy/toa rời đồng bộ, đặt trước/sau toa có ngôi sao trong dãy phía sau đầu máy.

DL03–DL15: đọc [contract DL03–DL15](docs/phases/phase-03-grade1-expansion/measurement-mountain-remaining-contract.md), chọn Lớp1/Núi trong Kho game và bấm **Lưu 13 bản nháp Núi** để tạo/resume qua Admin. Giữ DL01/DL02; review saved revision trước publish. Chạy `pnpm check:mountain-activities` cùng teacher forms, measurement, gallery, typecheck/docs. Đăng ảnh production nguyên file bằng `scripts/register-mountain-art.py <config.json>`; script chỉ đọc alpha/bounds/copy/register, không chỉnh pixel. Bộ proposal không là catalog client. DL03 dùng bàn lớn giữ tỉ lệ chứa hai hàng; DL04/DL14 chỉ kéo trực tiếp vật cần đo theo vị trí vật và offset cầm; không có kẹp rời. Bộ kiểm bao phủ mép mặt bàn thật, kéo từ hai đầu/giữa, thả sai và chạm thay thế; cần Founder kiểm Canvas và cập nhật ảnh gallery qua luồng Admin. Khối tạo nháp Núi tự ẩn khi server xác nhận đủ DL03–DL15, kể cả sau reload; phần thiếu/lỗi vẫn hiện để tiếp tục. Game đã lưu được xem/sửa ở danh sách Kho game. DL05 có chuỗi kéo tới vạch–khép–tách vải–rời cảnh, đoạn dư giữ trên bàn; reduced motion chốt cùng kết quả và feedback chờ xong mới chuyển màn. DL09 đánh dấu vòng trên/móc và dóng sang thước, có caption riêng; chỉ đo dây, không tính chiều cao giỏ. DL10 xếp cầu ngang cho Alpaca chạy, DL11 có ô nhận nhãn và kéo/chạm theo hàng trên xuống, DL12 tách khay ba ván cùng đầu trái khỏi cầu/xe dưới bảng đề; kiểm cả trạng thái đã đặt vật.

# 🛠️ Hướng Dẫn Cấu Hình: Chạy Cục Bộ (Local) & Triển Khai Vercel

DL01 Núi dùng [contract Ván nào dài hơn?](docs/phases/phase-03-grade1-expansion/measurement-mountain-dl01-contract.md), profile `mountain-plank-compare`/mountainVersion1/mode visual_compare và runtime `phase3-v34-mountain-plank-compare`. Chạy `pnpm check:measurement-mountain`, `pnpm check:teacher-forms`, typecheck và gallery check trước bàn giao. Trong Admin chọn mẫu **Ván nào dài hơn?** thuộc **Đo lường**, cấu hình hai chiều dài, thứ tự và miền luyện; SGK tùy chọn, policy thường hai lượt. Lưu immutable draft và saved preview trước placement; không tạo instance source hoặc ghi DB ngoài Admin. ID/revision và manual QA tra nhật ký Núi.

Runtime/source/art/default mới làm mất hiệu lực ảnh gallery cũ theo fingerprint chung; dùng flow batch/per-card đang có để chụp gameplay thật, upload/server-confirm. Không dùng PNG concept/asset làm card hoặc coi check mock là ảnh đã lưu; cần quyền browser hiện hành trước thao tác Admin/capture. Núi vẫn phải qua gate publish/release chung sau khi đủ nội dung, không bật release chỉ để preview DL01.

Khi dựng DL01, dùng [concept V3](docs/ui-mockups/phase3/measurement-mountain-dl01-concept-v3.png) để tham khảo bố cục, đọc [prompt sidecar](docs/ui-mockups/phase3/measurement-mountain-dl01-concept-v3.prompt.md) để phân biệt reference identity và mockup. Giữ geometry theo contract, không đo dữ kiện toán hoặc cắt sprite từ ảnh concept.

Khi sửa vùng chạm DL01, chạy `pnpm check:measurement-mountain` để kiểm tọa độ qua hit-test của Phaser pinned; kiểm gọi pointer handler đơn thuần không chứng minh hitbox khớp hình. Preview nháp/saved/client dùng cùng renderer; thay renderer làm invalid ảnh gallery, actual capture và manual QA theo quyền browser hiện hành.

DL02 tuân thủ [contract sân Alpaca/cột cờ](docs/phases/phase-03-grade1-expansion/measurement-mountain-dl02-contract.md): review concept rồi generate asset thiếu và triển khai public template/preview/replay. So chiều cao phải giữ chung baseline và tỉ lệ thật; không stretch NPC hoặc dùng flag marker UI làm đạo cụ. Lưu game qua Admin-first theo quyền của tác vụ DL02, không suy từ quyền DL01. Chọn mẫu `mountain-pole-compare`, default heights[4,7]/a_left, range2–8/gap2; form và OCR dùng logical height, không đo pixel. Chạy `pnpm check:measurement-mountain`, `pnpm check:teacher-forms`, typecheck và `pnpm check:template-gallery`; gallery revision lấy runtime/blueprint/assets chung, ảnh thực cần capture/server confirm.

G1 Núi: vào Admin → Quản lý bản đồ → Lớp1 → `/maps/1/measurement_mountain`, dùng editor chung để review nền/trạm và lưu bản nháp theo CAS. Nếu tuyến Admin rỗng, chủ động bấm **Xem 15 trạm minh họa**, rồi **Về tuyến Admin** để phân biệt dữ liệu thật; guide không được lưu thành game. Save chỉ ghi map draft, không mở vùng/game/client hoặc đổi published pointer. Preset review dùng nền V2 nối mép native, giữ V1 và mọi revision cũ. Preview dùng kích thước Canvas chung của client (cao1080/rộng1920–2560), FIT theo khung và tính lại giới hạn kéo khi resize; khung dọc giữ gameplay ngang. Publication giữ runtime/art/nội dung/manual QA gate; chưa phát hành thì client vẫn giữ trạng thái đảo chưa triển khai. [Contract bản đồ](docs/phases/phase-03-grade1-expansion/measurement-mountain-map-contract.md) mô tả art runtime độc lập, source capability, công cụ sửa mép có scope và hợp đồng viewport preview FIT; [trạng thái/QA](docs/CHANGELOG.md#measurement-mountain-plan-2026-10-09) chỉ ở nhật ký.

Khi triển khai đảo tiếp theo, dùng [plan Đỉnh Núi Đo Lường](docs/phases/phase-03-grade1-expansion/measurement-mountain-founder-review-2026-10-09.md) để chốt scope trước; plan gồm bốn mẫu mới MN01–MN04 và bộ props/action riêng, tiếp nối editor/map publication và runtime chung của Sông/Thành phố. Mỗi mẫu mới cần default/form/compiler/preview/gallery đúng runtime; kiểm asset theo bối cảnh và tạo mới khi đồ cũ không phù hợp theo [shared workflow](docs/phases/shared-asset-screen-workflow.md#thiết-kế-bản-sắc-và-mini-game-mới-của-từng-đảo). Tạo draft vùng inactive không mở quyền chơi; game revision, map release và quyền childId là các gate riêng. Không dùng các URL/mode đề xuất trong plan như tính năng đã triển khai. Evidence và phần còn chờ ở [nhật ký](docs/CHANGELOG.md#measurement-mountain-plan-2026-10-09).

Bộ game Thành Phố Hình Khối được review tại Admin → Quản lý bản đồ → Lớp 1 → `/maps/1/shape_city`: mapping HK01–HK19 giữ provenance của bộ thiết kế; game hiện hành có link Review Canvas/Sửa theo immutable revision Admin. Nút lưu chỉ tạo bản nháp còn thiếu, không xuất bản hoặc mở đảo. Boss nháp có pool review riêng; xác nhận xuất bản vẫn yêu cầu mười nguồn published. Xem [contract bộ game](docs/phases/phase-03-grade1-expansion/shape-city-games-contract.md) và [evidence/pending](docs/CHANGELOG.md#shape-city-plan-2026-10-07). Kiểm offline `pnpm check:shape-city`; Founder manual Canvas/gallery trước publish. Liên kết bộ/trạm dùng bảng `game_authoring_set_entries` trong schema chuẩn; POST lưu nháp provision additive có transaction, GET không chạy DDL. Kiểm riêng provenance bằng `pnpm check:shape-city-authoring`.



HK01/HK18 dùng bộ cánh cửa mint–kem đồng bộ khung thành phố, tách hai frame từ một sprite; runtime chung preview/client, không dùng cánh Rừng. Chi tiết căn khớp và gate review tại [contract HK01](docs/phases/phase-03-grade1-expansion/shape-city-hk01-contract.md).

HK01 dùng mẫu **Biển báo cổng thành** (`city-gate`) trong Kho game: `/games/new?template=city-gate&region=shape_city`. Form/default/gallery dùng chung cấu hình; preview và client dùng `Gameplay03FScene`, hai miếng thấy cùng màn, ghép đủ thì cổng mở. Vùng chưa phát hành có thể soạn draft; lưu draft không mở đảo. Tạo/Sửa/OCR giữ version/mapping; cần saved preview/Founder acceptance và gallery server-confirm trước publish. Xem [contract HK01](docs/phases/phase-03-grade1-expansion/shape-city-hk01-contract.md) và [nhật ký](docs/CHANGELOG.md#shape-city-plan-2026-10-07).
Kiểm tra touch chuyển màn Game bằng `node scripts/check-scene-handoff.cjs` hoặc `pnpm check:performance` (offline, không browser/DB thật). Sau build/triển khai Game, Founder kiểm trên mobile: bản đồ → Back → **Cùng bạn chơi tiếp**, thả tay trong lúc tải rồi chạm **Chơi tiếp/Thêm bạn**, lặp nhiều lần và thử giữ tay qua lúc màn mới hiện. Handoff phải trả touch sau first render, timeout hoặc destroy theo [contract](docs/architecture/client-performance.md#hợp-đồng-touch-khi-chuyển-scene); evidence và phần manual còn chờ ở [nhật ký](docs/CHANGELOG.md#log-0041).


Thành Phố Hình Khối: Admin → Quản lý bản đồ → Lớp1 → `/maps/1/shape_city` dùng cùng editor review/publish map với Sông, lấy placements/revisions Admin hiện hành thay fixture19. Một nút Xuất bản tự mở vùng biên tập nếu cần, lưu immutable draft, promote qua CAS và mở phát hành; Canvas xem trước không khóa hành động. Khi đã phát hành có nút Đóng bản đồ; không tạo lại game đã bỏ. Client dùng snapshot30s/revalidate8s, node/path/bounds chung và panel native2–3; quyền vào sau boss Sông hoặc Vượt cấp/Easter egg chung, backend completion kiểm cùng release/quyền. Gate nền dùng chứng nhận native seam hoặc chấp thuận lặp của Founder theo asset; City V2 được dùng dù mép chưa trùng tuyệt đối, không đổi chứng nhận pixel. Robot chinh phục dùng `boss_geometry_robot_clap` hai frame thật180ms hữu hạn, reduced motion giữ closed. Xem [contract map](docs/phases/phase-03-grade1-expansion/shape-city-map-contract.md), [plan](docs/phases/phase-03-grade1-expansion/shape-city-founder-review-2026-10-07.md) và [evidence/pending](docs/CHANGELOG.md#shape-city-plan-2026-10-07).
Khi truy lỗi thư viện mini game, reload Admin sau khi cập nhật Web rồi đọc mã mẫu, bước, error code và HTTP status trong thông báo. `ASSET_LOAD_FAILED` là mã Game gửi; `THUMBNAIL_CAPTURE_TIMEOUT` là quá25 giây, `THUMBNAIL_DECODE_TIMEOUT` là quá4 giây; `GALLERY_STORAGE_WRITE_FAILED` chỉ lỗi backend lưu ảnh, còn `GALLERY_REVISION_MISMATCH` chỉ lệch phiên bản. `GALLERY_IMAGE_LOAD_FAILED` từ thẻ ảnh không cung cấp HTTP status nên chưa đủ kết luận lỗi R2. Lỗi409 gallery hiện mã mẫu và phần lệch visualRevision/runtimeRevision/blueprint; batch lấy blueprint từ backend và kết nối lại/resume một lần. Nếu vẫn lệch, cập nhật Web/Game cùng source, reload Admin rồi chọn Tiếp tục ảnh thiếu; giữ ảnh đã lưu, không cần tạo lại toàn bộ. Không cần ENV mới hoặc chụp lại toàn bộ chỉ để nhận thông báo lỗi. [Contract](docs/phases/phase-03-grade1-expansion/admin-game-gallery.md#mã-lỗi-trong-thư-viện-admin).

Sông trong client dùng map revision/placements Admin qua snapshot30s, revalidate8s và panel nền V5 lặp nguyên hướng. Runtime capability source đã hỗ trợ Sông; để bé vào cần **map đã xuất bản**, ít nhất10 game thường và một boss, cùng tiến độ hoàn thành boss Làng Cộng hoặc quyền cha mẹ. Quyền cha mẹ dùng **Vượt cấp** chung theo childId; không có công tắc riêng cho Sông. Vượt cấp chỉ áp dụng đảo đã triển khai và phát hành, không tạo completed/thưởng. Admin → **Quản lý bản đồ** (`/maps`) → chọn lớp → chọn đảo → review Canvas → **Xuất bản bản đồ Sông**. Không cần chỉnh tọa độ/mã nền hoặc lưu nháp thủ công: riêng Sông nút xuất bản tự lưu preset V5 với tuyến cao thấp và đường nối cong cùng style nâu của Rừng/Làng (`PATH_TRAIL_STYLE`), rồi promote immutable revision qua CAS. Không cần tạo lại game đã publish. Manager hiển thị trạng thái và nút Xuất bản/Đóng theo capability của từng lớp/đảo; đóng giữ game/revision/tiến độ. Explicit state mutation provision bảng additive `game_map_release_controls` (schema.sql cũng có), không cần ENV mới. Client đọc `/api/learning/map-availability`; catalog/region-map tôn trọng close. Kiểm `pnpm check:map-management`. Sông mở bằng gia đình dùng cùng tan mây/bể khóa3s của Làng, seen theo childId/lớp/đảo và chỉ ghi sau hoàn tất. Preview/client dừng kéo ở trạm cuối + đệm nhỏ; nền lặp không kéo vô tận. Trạng thái đầu trang đọc server; không thay thế kiểm tải trên thiết bị bé. [Contract](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md#hợp-đồng-client-path-và-mở-sông) · [Evidence/pending](docs/CHANGELOG.md#subtraction-river-current-handoff).

Kế hoạch hoàn tất và mở Sông cho bé: [plan Sông §15](docs/phases/phase-03-grade1-expansion/subtraction-river-founder-review-2026-10-05.md#15-hoàn-tất-sông-và-mở-cho-bé-trước-đảo-tiếp-theo). Nối path từ map/placements Admin, progression và quyền cha mẹ, popup Hải Ly và gallery trước bàn giao; publish game không tự bật runtime release.

Trước release PROD Sông, theo [checklist chuyển môi trường](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md#checklist-chuyển-sông-lên-prod): deploy Web trước Game, kiểm schema và map/game/revision ở database PROD, giữ history và kiểm gallery hiện hành. Lưu cài đặt gia đình chỉ gửi trường API hợp lệ để hồ sơ cache cũ không gửi lại quyền riêng đã bỏ. Popup chinh phục Sông preload `boss_subtraction_beaver_clap` từ shared registry, đổi hai frame vỗ tay bằng nhịp chung180ms hữu hạn; reduced motion dùng pose tĩnh.

Boss Sông: sửa mẫu B10 → chọn nguồn **Ngẫu nhiên 10 game đã xuất bản trong Sông Phép Trừ** → kiểm danh sách nguồn/phiên bản (cần ít nhất10 placement thường) → lưu revision mới → Founder chơi thử/xác nhận → xuất bản. Game và Web phải triển khai cùng source; đổi mode trong Admin không tự triển khai runtime Game. Chạy `pnpm check:subtraction-boss`, typecheck Game/Web và check gallery; Founder kiểm Canvas/chuyển vòng/tiếp tục lượt trước publish. [Contract](docs/phases/phase-03-grade1-expansion/content-admin-integration.md#boss-sông-chọn-10-game-đã-xuất-bản); evidence và pending chỉ tại [nhật ký](docs/CHANGELOG.md#river-published-boss-pool-2026-10-06).

Sau khi cập nhật Web/Game cùng runtime `phase3-v25-boss-preview-flow`, tải lại trang chơi thử boss rồi bấm **Chơi thử / Khởi động lại**. Preview chuyển vòng từ game con đang chạy; xác nhận chấm đúng10 game nguồn và toàn bộ câu của từng game. Kiểm offline gồm luồng10 vòng và proof publish bằng `pnpm check:subtraction-boss`; không cần sửa dữ kiện hoặc tạo lại v2 chỉ để nhận bản sửa runtime.

Boss Sông kết thúc chơi thử bằng `VictoryScene` chung: sao lần lượt hiện, rương mở, hạt sồi bay về bộ đếm, avatar đã chọn/Nene và Hải Ly canonical nhún mừng trên nền vịnh. Reduced motion dùng trình bày tĩnh của màn thưởng. Preview chỉ minh họa quà theo campaign policy, không ghi thưởng/tiến độ hoặc lời chúc chinh phục lần đầu; nút đóng trở về trang preview. Lượt chơi thật tiếp tục dùng kết quả đã ghi và gate chinh phục đảo hiện hành. Không cần tạo revision nội dung mới khi chỉ cập nhật runtime trình bày.

Trang **Chương trình & kỹ năng** có công tắc **Đã đối chiếu SGK** cho kỹ năng có sẵn: Admin có quyền xuất bản bật/tắt và lưu ngay, không cần nhập lại mã hoặc tạo kỹ năng khác. Bật sau khi kiểm ấn bản SGK; tắt chặn lần publish tiếp theo và không tự ẩn game đã xuất bản. [Contract](docs/phases/phase-03-grade1-expansion/content-admin-integration.md#đối-chiếu-sgk-cho-kỹ-năng-có-sẵn) · [Nhật ký](docs/CHANGELOG.md#curriculum-verification-switch-2026-10-06).


Đèn hoa sen về bến (R09) là mẫu task_variant cấu hình trong Kho game: default14−3, miền10/20 trừ không nhớ, quan sát toàn bộ đèn trong một view rồi chọn số còn ở vịnh. Tạo/Sửa/OCR và preview/client dùng cùng compiler/runtime; lưu nháp và Founder thử trước khi xuất bản/thay placement. [Contract R09](docs/phases/phase-03-grade1-expansion/mechanic-contracts.md#đèn-hoa-sen-về-bến--r09), [nhật ký](docs/CHANGELOG.md#river-within20-replacement-review-2026-10-06).


Boss Rừng/Làng tiếp tục phiên đã lưu: yêu cầu tạo câu trong lifecycle `create()` chờ sự kiện Phaser `create` (scene đã RUNNING), có hủy khi shutdown hoặc thay yêu cầu. Kiểm tra hồi quy offline bằng `node scripts/check-boss-continuation.cjs`; sau triển khai Game, kiểm thủ công trên iPhone việc chuyển vòng và tắt/mở lại boss. Chi tiết tại [nhật ký](docs/CHANGELOG.md#boss-grey-screen-2026-10-06).

[Nhật ký dự án duy nhất](docs/CHANGELOG.md) · [Quy tắc tài liệu](docs/documentation-policy.md)
# 💻 PHẦN A: CẤU HÌNH & CHẠY DƯỚI MÁY CỤC BỘ (LOCAL)

Phần này hướng dẫn bạn cài đặt, tạo database và chạy cả 2 phân hệ Game và Web trên máy tính của bạn.

**Chuyển lượt Boss Rừng:** Scene điều phối dùng catalog đã lưu trong boss context khi chuyển giữa các vòng; lượt vào boss mới hiện nền rừng kèm thông báo chuẩn bị trong lúc catalog được tải. Bộ chỉnh vị trí số lượt và bảng gỗ nằm trong Game Client. Không cần thêm ENV hay cấu hình triển khai. Founder kiểm tra giao diện thủ công sau khi chạy game local.

**Đọc hướng dẫn trong game:** Mỗi câu hỏi đọc lời hướng dẫn tiếng Việt ngay khi xuất hiện để bé Lớp 1 chưa biết chữ vẫn chơi được. Âm thanh dùng cấu hình giọng đọc hiện có trên thiết bị; không cần thêm biến môi trường, API key hay thiết lập Vercel.

Ở bài đếm hình 03Q, vị trí ba lựa chọn số được xáo lại theo từng câu. Game thường chuyển đáp án đúng sang vị trí khác câu trước; đôi lúc đáp án có thể ở lại cùng vị trí hai câu liên tiếp. Cơ chế này không cần cấu hình thêm.

---

#
Bộ model/action của12bạn Chibi theo [character-asset-family.md](docs/phases/phase-01-mvp-client/character-asset-family.md). Cả12bạn chọn được theo catalog client/server chung, lưu hồ sơ và vào bản đồ/gameplay bằng đúng `chosenAvatarId`. Màn tạo hồ sơ chỉ preload24strip blink/greet WebP256px; roster chỉ tải blink của hồ sơ đang có. Build/deploy Game và Web cùng revision để API nhận9ID mới; không migration/ENV mới. Phụ kiện tủ đồ9bạn mới chờ fit riêng, màn hiện thông báo an toàn; không gắn đồ/nhân vật thay thế. Source checks không thay Founder Canvas/device QA.

## Bước A1: Cài Đặt Dependencies (Monorepo)

Mở terminal tại thư mục gốc `MathElementary/`:

```bash
pnpm install
```

---

### Bước A2: Thiết Lập Database Neon Postgres Cho Local

Hệ thống sử dụng cơ sở dữ liệu **Neon Postgres** (Gói miễn phí vĩnh viễn Free Tier).

1. Truy cập [https://neon.tech](https://neon.tech) $\rightarrow$ Đăng nhập $\rightarrow$ Bấm **"Create project"**.
2. Đặt tên: `math-for-kids` $\rightarrow$ Region chọn: `ap-southeast-1 (Singapore)` $\rightarrow$ Bấm **Create Project**.
3. Sao chép chuỗi kết nối **Connection String** tại khung _Connection Details_:
   ```text
   postgres://neondb_owner:npg_xxxxxxxxxxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```

---

### Bước A3: Tạo File Biến Môi Trường (ENV) Cho Local & Hướng Dẫn Lấy Từng Key

Tạo file `apps/web/.env.local` (chỉ dùng cho phân hệ Web khi chạy ở máy bạn):

```env
# ==============================================================================
# 1. KẾT NỐI DATABASE NEON (BẮT BUỘC)
# 👉 Cách lấy: Copy Connection String tại trang dashboard https://neon.tech (đã tạo ở Bước A2)
# ==============================================================================
DATABASE_URL="postgres://neondb_owner:npg_xxxxxxxxxxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"

# ==============================================================================
# 2. KHÓA PHIÊN BẢO MẬT BETTER AUTH (BẮT BUỘC)
# 👉 Cách lấy: Chạy lệnh `openssl rand -base64 32` trong terminal để sinh ngẫu nhiên,
#    hoặc điền chuỗi bất kỳ dài từ 32 ký tự trở lên.
# ==============================================================================
BETTER_AUTH_SECRET="math_kids_secret_key_local_development_12345"

# ==============================================================================
# 3. URL MÁY CHỦ WEB LOCAL (BẮT BUỘC)
# 👉 Giữ nguyên: http://localhost:3000
# ==============================================================================
BETTER_AUTH_URL="http://localhost:3000"

# ==============================================================================
# 4. DOMAIN GAME CLIENT CHO PHÉP GỌI API CORS (BẮT BUỘC)
# 👉 Giữ nguyên: http://localhost:5174 (Cho phép Game gọi API sang Web không bị chặn)
# ==============================================================================
GAME_ORIGIN="http://localhost:5174"

# ==============================================================================
# 5. GOOGLE OAUTH CLIENT ID & SECRET (TÙY CHỌN - ĐĂNG NHẬP PHỤ HUYNH)
# 👉 Cách lấy ngay trên màn hình Google Cloud Console (APIs & Services > Credentials):
#    - CÁCH 1 (Tạo mới): Bấm nút "+ Create credentials" ở trên cùng > Chọn "OAuth client ID"
#      > Application type: "Web application" > Name: "Math for Kids"
#      > Authorized JavaScript origins: Thêm:
#        http://localhost:3000
#        http://localhost:5174
#        https://math-lands.vercel.app
#        https://admin-math-lands.vercel.app
#      > Authorized redirect URIs: Thêm:
#        http://localhost:3000/api/auth/callback/google
#        http://localhost:5174/api/auth/callback/google
#        https://math-lands.vercel.app/api/auth/callback/google
#        https://admin-math-lands.vercel.app/api/auth/callback/google
#      > Bấm "Create" > Copy "Client ID" dán vào GOOGLE_CLIENT_ID và "Client Secret" dán vào GOOGLE_CLIENT_SECRET.
#    - CÁCH 2 (Dùng Client có sẵn):
#      > Bấm biểu tượng bút chì (Edit) ở dòng Client OAuth
#      > Thêm các origins & redirect URIs như trên > Bấm Save > Copy Client ID & Secret dán vào dưới đây.
# ==============================================================================
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# ==============================================================================
# 6. GOOGLE CLOUD TEXT-TO-SPEECH (LEGACY - RUNTIME KHÔNG DÙNG)
# 👉 Cách lấy: Tại Google Cloud Console > APIs & Services > Library > Tìm "Cloud Text-to-Speech API"
#    > Bấm "ENABLE" > Vào Credentials > "+ Create credentials" > "API key" > Copy dán vào đây.
#    Default hiện tại dùng browser/Web Speech tùy thiết bị; chưa giải natural tiếng Việt + phản hồi tức thì.
# ==============================================================================
GOOGLE_CLOUD_API_KEY=""

# ==============================================================================
# 7. CLOUDFLARE R2 OBJECT STORAGE (NẠP TÀI LIỆU & ĐỀ THI OCR PHASE 2)
# 👉 Cách lấy: Tại https://dash.cloudflare.com/ > R2 Object Storage > Tạo bucket "math-kids-temp-docs"
#    > Manage R2 API Tokens > Tạo Token Object Read & Write > Copy Access Key & Secret dán vào đây.
# ==============================================================================
R2_ACCOUNT_ID=""
R2_ACCESS_KEY_ID=""
R2_SECRET_ACCESS_KEY=""
R2_BUCKET_NAME="math-kids-temp-docs"

# ==============================================================================
# 8. GOOGLE GEMINI AI OCR (BÓC TÁCH CÂU HỎI TỪ ĐỀ THI PDF/DOCX/ẢNH)
# 👉 Cách lấy: Tại https://aistudio.google.com/ > Get API key > Tạo API Key miễn phí.
#    💡 MỚI: Admin có thể nhập và lưu trực tiếp API Key vào Database ngay trên giao diện Web (/documents),
#    không bắt buộc phải khai báo biến ENV hay khởi động lại máy chủ!
#    Biến ENV dưới đây đóng vai trò giá trị fallback dự phòng khi chưa cấu hình trong DB.
#    Model khuyến nghị: "gemini-3.5-flash-lite" (mặc định), "gemini-2.5-flash", hoặc "gemini-3.8-flash".
# ==============================================================================
GEMINI_API_KEY=""
GEMINI_OCR_MODEL="gemini-3.5-flash-lite"
```

> ⚠️ **BẮT BUỘC CẤU HÌNH CORS CHO CLOUDFLARE R2 BUCKET (TRÁNH LỖI "Failed to fetch"):**
> Khi trình duyệt Web (`http://localhost:3000` hoặc domain Vercel) tải trực tiếp file PDF/Ảnh lên R2, trình duyệt sẽ gửi preflight request (`OPTIONS`). Nếu Bucket chưa bật CORS, trình duyệt sẽ chặn kết nối và báo lỗi `TypeError: Failed to fetch`.
>
> **👉 Cách cấu hình CORS trong 30 giây:**
> 1. Truy cập [Cloudflare Dashboard](https://dash.cloudflare.com/) > chọn **R2 Object Storage** > bấm vào bucket `math-kids-temp-docs`.
> 2. Chọn tab **Settings** > cuộn xuống mục **CORS Policy** > bấm **Add CORS Policy**.
> 3. Dán đoạn JSON sau vào:
>    ```json
>    [
>      {
>        "AllowedOrigins": [
>          "http://localhost:3000",
>          "http://localhost:5174",
>          "https://admin-math-lands.vercel.app",
>          "https://math-lands.vercel.app"
>        ],
>        "AllowedMethods": [
>          "GET",
>          "PUT",
>          "HEAD"
>        ],
>        "AllowedHeaders": [
>          "*"
>        ],
>        "ExposeHeaders": [
>          "ETag"
>        ],
>        "MaxAgeSeconds": 3600
>      }
>    ]
>    ```
> 4. Bấm **Save**. Cấu hình sẽ có hiệu lực ngay lập tức!

> 💡 **Phân hệ Game (`apps/game`):** Mặc định khi chạy local, Game Client tự động kết nối API qua proxy nội bộ `http://localhost:3000`, **bạn không cần tạo bất kỳ file ENV nào cho game khi chạy local!**

---

### Bước A4: Chạy Migration & Nạp Dữ Liệu Mẫu

Đứng tại thư mục gốc `MathElementary/`, chạy 2 lệnh sau:

```bash
# 1. Tạo toàn bộ bảng Auth, Game, Hồ sơ học viên và Đề thi trên Neon DB:
pnpm db:migrate

# 2. Nạp sẵn 10 câu hỏi mẫu kho game, 6 chủ đề SGK Lớp 1 và đề thi thử:
pnpm db:seed:phase2
```

---

### Bước A4.1: Cấp Quyền Quản Trị Viên (Admin) Thủ Công Trên Neon Postgres

Sau khi hệ thống Web khởi chạy, bạn cần cấp quyền Quản trị viên (Admin) cho tài khoản Google của mình để truy cập được Cổng Quản Trị Sư Phạm (`/dashboard`):

1. **Đăng nhập Google lần đầu:** Mở trình duyệt vào trang `http://localhost:3000/dashboard` (hoặc domain web trên Vercel) $\rightarrow$ Bấm nút **"Đăng nhập bằng Google"** để đăng nhập bằng tài khoản Google của bạn.
2. **Mở SQL Editor trên Neon:** Truy cập [https://console.neon.tech](https://console.neon.tech) $\rightarrow$ Chọn project database của bạn $\rightarrow$ Bấm vào mục **SQL Editor** ở thanh menu bên trái.
3. **Xem tài khoản vừa đăng nhập:**
   ```sql
   SELECT id, email, name FROM "user";
   ```
4. **Gán quyền Admin vĩnh viễn:** Chạy câu lệnh sau (thay `'email-google-cua-ban@gmail.com'` bằng email tài khoản Google của bạn):
   ```sql
   INSERT INTO admin_memberships (user_id, role, mfa_enabled)
   SELECT id, 'admin', false 
   FROM "user" 
   WHERE email = 'email-google-cua-ban@gmail.com'
   ON CONFLICT (user_id) DO UPDATE SET role = 'admin';
   ```
5. **Kiểm tra và truy cập:** F5 lại trang `/dashboard`, toàn bộ giao diện Quản Trị Sư Phạm sẽ mở ra!

---

### Bước A5: Lệnh Khởi Chạy Local Cho Cả 2 Phần

Bạn có thể mở 2 tab terminal riêng biệt:

#### 🎮 Tab 1: Chạy Game Client (Bé & Gia Đình)

```bash
pnpm dev:game
```

- 👉 Mở trình duyệt truy cập: **[http://localhost:5174](http://localhost:5174)**

#### 🖥️ Tab 2: Chạy Web Server Backend & Admin CMS

```bash
pnpm dev:web
```

- 👉 Mở trình duyệt truy cập:
  - Cổng Admin Dashboard: **[http://localhost:3000/dashboard](http://localhost:3000/dashboard)**
  - Kho Game: **[http://localhost:3000/games](http://localhost:3000/games)**
  - Nạp đề thi AI OCR: **[http://localhost:3000/documents/upload](http://localhost:3000/documents/upload)**
  - Soạn & Phát đề thi: **[http://localhost:3000/exams](http://localhost:3000/exams)**
  - Cây kỹ năng SGK: **[http://localhost:3000/curriculum](http://localhost:3000/curriculum)**

#### 🤖 Tab 3: Chạy Worker OCR Xử Lý Đề Thi (Tùy chọn - Khi nạp file thật)

```bash
pnpm --filter @math-for-kids/web worker:documents
```

- 👉 Tiến trình worker này sẽ lắng nghe hàng đợi `admin_job_outbox`, tự động đọc tệp từ Cloudflare R2, gửi qua Gemini AI OCR bóc tách câu hỏi, **tự động ánh xạ ngữ nghĩa (AI Auto-Mapping) vào mini-game tối ưu từ Game Catalog, kiểm định tính hợp lệ toán học (Deterministic Validation), và lưu câu biên dịch hợp lệ thành blueprint nháp vào Kho Game; câu vẫn `pending` để Admin chơi thử/xác nhận đúng revision trước duyệt và xuất bản**. Các câu chưa ánh xạ được hoặc có cảnh báo sẽ ở trạng thái `pending` (hiển thị màu Đỏ cảnh báo nổi bật trên giao diện review) để Admin rà soát hoặc dùng nút **"Duyệt tất cả câu hợp lệ" (Batch Approve)** 1-chạm.

---

---

# ☁️ PHẦN B: CẤU HÌNH & DEPLOY LÊN VERCEL

Phần này hướng dẫn bạn cấu hình Vercel Dashboard, gán biến môi trường (ENV) cho từng Project và deploy lên môi trường Production.

---

### Bước B1: Hiểu Kiến Trúc 2 Projects Trên Vercel

Trên cùng 1 GitHub repository `trudyan141/MathElementary`, trên Vercel được tạo thành **2 Projects độc lập**:

| Tên Project Trên Vercel    | Phân Hệ Nguồn       | Thư Mục Root | Nhiệm Vụ                                  | URL Thực Tế                                                                        |
| :------------------------- | :------------------ | :----------- | :---------------------------------------- | :--------------------------------------------------------------------------------- |
| **`math-lands`** (hoặc `math-elementary-game`) | Game Client         | `apps/game`  | Chạy file tĩnh Phaser 4.2.1 trên Edge CDN | [https://math-lands.vercel.app](https://math-lands.vercel.app) |
| **`admin-math-lands`** (hoặc `math-elementary-web`)  | Backend & Admin CMS | `apps/web`   | Chạy Next.js 14 Serverless API & DB       | [https://admin-math-lands.vercel.app](https://admin-math-lands.vercel.app)   |

---

### Bước B2: Gán Biến Môi Trường (ENV) Vào Vercel

Đăng nhập vào [https://vercel.com/dashboard](https://vercel.com/dashboard):

#### 1️⃣ Cấu hình cho Project Game (`math-lands`):

1. Bấm chọn project **`math-lands`** (hoặc `math-elementary-game`).
2. Vào **Settings** $\rightarrow$ **Environment Variables**.
3. Thêm duy nhất 1 biến môi trường:
   - **Key:** `VITE_API_BASE_URL`
   - **Value:** `https://admin-math-lands.vercel.app`
   - Tích chọn cả 3 ô: _Production_, _Preview_, _Development_.
   - Bấm **Save**.

---

#### 2️⃣ Cấu hình cho Project Web (`admin-math-lands`):

1. Bấm chọn project **`admin-math-lands`** (hoặc `math-elementary-web`).
2. Vào **Settings** $\rightarrow$ **Environment Variables**.
3. Thêm lần lượt các biến sau:

| Key (Tên biến)         | Value (Giá trị điền)                                                     | Hướng Dẫn & Ý Nghĩa                                                                                                              |
| :--------------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`         | `postgres://neondb_owner:npg_...@ep-...neon.tech/neondb?sslmode=require` | Chuỗi kết nối Neon Postgres (từ Bước A2)                                                                                         |
| `BETTER_AUTH_SECRET`   | `rQz68q...chuoi_32_ky_tu_ngau_nhien`                                     | Khóa bảo mật Better Auth (tạo bằng `openssl rand -base64 32`)                                                                    |
| `BETTER_AUTH_URL`      | `https://admin-math-lands.vercel.app`                                 | **BẮT BUỘC:** URL domain chính thức của Web Backend trên Vercel                                                                                        |
| `GAME_ORIGIN`          | `https://math-lands.vercel.app`                                | **BẮT BUỘC:** Cho phép Game Client gọi API sang Web mà không bị chặn CORS                                                        |
| `GOOGLE_CLIENT_ID`     | `xxx.apps.googleusercontent.com`                                         | (Nếu có) Khóa Google OAuth (Lấy theo hướng dẫn ở Bước A3, nhớ thêm cả `https://math-lands.vercel.app` và `https://admin-math-lands.vercel.app` vào Authorized URIs) |
| `GOOGLE_CLIENT_SECRET` | `GOCSPX-xxx`                                                             | (Nếu có) Khóa Google OAuth Secret                                                                                                |
| `GOOGLE_CLOUD_API_KEY` | `AIzaSy...`                                                              | Legacy; runtime mới không dùng Google TTS                                                                                        |
| `R2_ACCOUNT_ID`        | `xxx`                                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |
| `R2_ACCESS_KEY_ID`     | `xxx`                                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |
| `R2_SECRET_ACCESS_KEY` | `xxx`                                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |
| `R2_BUCKET_NAME`       | `math-kids-temp-docs`                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |

_(Tích chọn cả 3 môi trường: Production, Preview, Development rồi bấm Save)._

---

### Bước B3: Cách Xử Lý Các Lỗi Deploy Thường Gặp Trên Vercel

#### 1️⃣ Lỗi `● Blocked` (Commit Author Authorization):

Nếu thấy bản build trên Vercel hiển thị màu đỏ `● Blocked`:

> _"The deployment was blocked because the commit author doesn’t have permission to create deployments for this project."_

👉 **Cách khắc phục vĩnh viễn (Chỉ mất 10 giây):**

1. Trên Vercel, vào project **`math-elementary-web`** (và **`math-elementary-game`**) $\rightarrow$ chọn tab **Settings** $\rightarrow$ chọn mục **Git** ở cột bên trái.
2. Cuộn xuống phần **Commit Author Authorization**, gạt công tắc chuyển sang **OFF** (Tắt).
3. Hoặc đảm bảo `git config user.email` ở máy local trùng với email tài khoản Vercel của bạn.

#### 2️⃣ Lỗi `● Error` với exit code 127: `bash: ../../scripts/ignore-build-web.sh: No such file or directory`:

Lỗi này xảy ra do trong cài đặt Vercel, ô **Ignored Build Step** đang bị gõ nhầm 2 cấp thư mục (`../../`). Vì Root Directory của Web đã là `apps/web` nên thư mục gốc của repo chỉ cách đúng 1 cấp `../`.

👉 **Cách khắc phục:**

1. Vào Vercel $\rightarrow$ Project **`math-elementary-web`** $\rightarrow$ chọn tab **Settings** $\rightarrow$ chọn mục **Git**.
2. Cuộn xuống phần **Ignored Build Step**:
   - **Cách 1 (Khuyên dùng):** Chọn chuyển về **"Default"** (hoặc xóa trống ô lệnh) $\rightarrow$ Bấm **Save**. Vercel sẽ tự động build mỗi khi push code.
   - **Cách 2:** Đổi đường dẫn thành:
     ```bash
     bash ../scripts/ignore-build-web.sh
     ```
     (Chỉ dùng 1 dấu `../`, không dùng `../../`).
3. Làm tương tự cho project **`math-elementary-game`** (nếu có dùng thì điền `bash ../scripts/ignore-build-game.sh` hoặc để `Default`).

#### 3️⃣ Tối ưu dung lượng Serverless Functions (Functions Storage) cho Next.js:

Để tránh Vercel Serverless Functions bị phình to do `@vercel/nft` vô tình gom toàn bộ tài liệu Markdown, test và scripts vào bundle Lambda khi build:
- Cấu hình `experimental.outputFileTracingExcludes` trong `apps/web/next.config.mjs` đã chặn triệt để các thư mục `docs/`, `tests/`, `scripts/`, `.local/` (cả đường dẫn cục bộ lẫn monorepo root `../../`).
- Phân hệ Game (`apps/game`) dùng Vite đóng gói 100% tĩnh (`dist/`) phục vụ trên Edge CDN, không có Serverless Functions nên không phát sinh chi phí Functions Storage.

---

### Bước B4: Cách Deploy Lên Vercel

#### Cách 1: Tự động qua Git Push (Cách chuẩn nhất)

Bất cứ khi nào bạn sửa code và push lên nhánh `main`:

```bash
git add .
git commit -m "feat: cap nhat tinh nang"
git push origin main
```

Vercel sẽ tự động bắt sự kiện và cập nhật cả 2 trang web trong vòng 30 giây.

#### Cách 2: Deploy thủ công bằng lệnh Vercel CLI (Nếu muốn đẩy trực tiếp từ máy)

- **Deploy Game Client:**

  ```bash
  cd apps/game
  pnpm build
  npx -y vercel deploy dist --prod --yes
  ```

- **Deploy Web Server:**
  ```bash
  cd apps/web
  npx -y vercel deploy --prod --yes
  ```

---

### 🌐 Bảng Tra Cứu Link Production:

- 🎮 **Game Client (Dành cho bé & cha mẹ):** [https://math-elementary-game.vercel.app](https://math-elementary-game.vercel.app)
- 🖥️ **Admin CMS & Backend API (Dành cho ban quản trị):** [https://math-elementary-web.vercel.app/dashboard](https://math-elementary-web.vercel.app/dashboard)

---

## 📜 Quy Tắc Duy Trì Cấu Hình (Mandatory Maintenance Rule)

> ⚠️ **BẮT BUỘC ĐỐI VỚI MỌI DEVELOPER VÀ AI AGENT:**
> Khi cấu hình ENV thay đổi, đồng bộ hướng dẫn ở README/SETUP và biến/note tương ứng trong `.env.example`. Khi chỉ đổi feature/script, chỉ sửa hướng dẫn hiện hành; tiến độ/checks/QA ghi tại `docs/CHANGELOG.md`, không append log vào các hướng dẫn hoặc ENV template.
> Mỗi biến mới phải ghi chú rõ: Ý nghĩa, cách lấy key (bấm nút nào trên giao diện dịch vụ), mẫu giá trị cho Local và mẫu giá trị cho Vercel.

<a id="vietnamese-voice-worker"></a>

## Audio browser và fallback Edge TTS cho TV

Dùng Web Speech/giọng có sẵn của browser/thiết bị để ưu tiên phản hồi ngay, không chờ cloud synth trên đường phát. Giọng/khả năng đọc phụ thuộc browser/OS và quyền phát; không bảo đảm natural, offline, 0ms hoặc cùng giọng mọi máy. Thiếu Speech API/constructor hoặc giọng Việt → gọi ngay backend; lỗi tổng hợp hoặc không phát `onstart` trong 1,5s → chuyển sang Edge TTS. Có watchdog hữu hạn sau khi bắt đầu để phục hồi engine kẹt. Backend dùng giọng nữ Natural đa ngôn ngữ `en-US-AvaMultilingualNeural`, trả MP3 cho WebAudio đã unlock từ thao tác người dùng. Nếu mạng/provider/decode lỗi, giữ visual help và không chặn gameplay.

**Vấn đề chưa giải:** [AUDIO-001 — natural tiếng Việt + phản hồi tức thì](docs/phases/phase-02-admin-platform/open-issues.md#audio-001), trạng thái OPEN. Các thử nghiệm VieNeu/Edge/cache trước đây không chứng minh đáp ứng cả hai yêu cầu trên thiết bị mục tiêu.

### Trang Admin `/settings/voice`

Trang đã được restyle theo [plan Admin UI cuối](docs/phases/phase-02-admin-platform/admin-ui-redesign-plan.md). Bỏ claim 0ms/miễn phí vĩnh viễn, hiển thị active revision/provider thật từ API, giữ preview/draft/history và ghi limitation của thao tác chưa hỗ trợ. Nghe browser ở máy Admin không bảo đảm giọng trên máy bé; không tự publish hoặc bật Edge khi redesign.

### Local và Vercel

- Triển khai đồng bộ **Web và Game**. `secondary.enabled=false` vẫn tắt cloud tùy chọn, nhưng request `browserFallback:true` được phép dùng giọng nữ cố định do server chọn, độc lập policy cloud cũ; không publish lại cấu hình DB. API giữ origin whitelist/rate limit/giới hạn600ký tự/revision; kết nối upstream có timeout8s và giới hạn4MiB.
- Giao thức Edge theo [upstream](https://github.com/rany2/edge-tts/tree/bd44c1d1aaebdc1db7f47456ee12431b42ec7cac): GECv2/MUID, Node.js `ws`; không cần Python hoặc API key mới. Port GECv2 và license LGPL/GPL nằm trong `apps/web/src/lib/edge-tts/`; giữ attribution/license khi phân phối. Hosting/băng thông không mặc nhiên miễn phí, Edge không có SLA.
- Cache audio riêng giữ revision/text/policy và fallback version, dedupe; stop/mute/chuyển câu/màn loại playback cũ. Chạy `pnpm check:voice`, `pnpm typecheck`; Founder kiểm TV LG bằng remote: chạm đầu để unlock, nghe lại, đổi câu/màn khi đang tải, mute, mất mạng.
- Không cần thêm TTS key cho browser default. OAuth/Neon và cấu hình vận hành Admin hiện có vẫn theo hướng dẫn tương ứng; không xóa biến/worker hay tuyên bố production tự sẵn sàng.
- Founder manual kiểm trên browser/thiết bị mục tiêu, mute/gesture unlock, câu mới/rapid count/pause/scene change; agent không tự mở browser.

## Google Analytics for the Phaser Game client

1. In Google Analytics open **Admin → Data streams → Web stream details** and copy the **Measurement ID** (`G-...`). It is a public client identifier, not a secret.
2. For local Game builds, add `VITE_GA_MEASUREMENT_ID=G-...` to the Game's Vite environment configuration (for example, `apps/game/.env.local`). Restart Vite after changing it. The repository's `.env.example` contains the variable name without a real ID.
3. In Vercel, add `VITE_GA_MEASUREMENT_ID` to the **Game frontend project** for the desired environments, then redeploy that project so Vite embeds it in the static build. Do not add it to the Web/server project.
4. The Game sends one `game_visit` event automatically when the app launches. No screen/gameplay events are sent.

The Game sends only `game_visit` on app launch. It does not send screen IDs, child names, profile IDs, answers, level IDs, or URL query strings; Google Signals and ad personalization are disabled. Google Analytics may still collect its standard browser/device technical signals, so disclose both the visit counter and technical data in the public privacy notice before production use. Preview sandboxes do not send analytics.



## Chạy Admin map preview và kiểm tài liệu

Chạy Web/Game bằng scripts hiện có và cùng source; đăng nhập Admin → Quản lý bản đồ (`/maps`) → Lớp1 → Sông (`/maps/1/subtraction_river`). URL curriculum cũ redirect thẳng sang detail mới. Review preset canonical, kéo xem tuyến và khung FIT; nút Xuất bản tự lưu immutable revision khi cấu hình đổi rồi publish chỉ khi mọi gate server và manual QA đạt. Không seed lại game đảo khác để cập nhật map. Dùng Google/Better Auth/Neon/Game origin đã được cấu hình theo các mục trên.

Khi sửa docs/rules, chạy `pnpm check:docs-log-policy`. Kết quả test và lịch sử triển khai chỉ ghi tại [nhật ký](docs/CHANGELOG.md); file này giữ hướng dẫn vận hành hiện hành.

`pnpm check:addition-village` kiểm prerequisite S02 của trạm đầu Sông: phép trừ trong 10, parity compiler server/preview, nhảy lùi, kết quả 0, giữ đáp án khi sai và feedback thường/giảm chuyển động. Trong editor map Sông, dùng **Mở Sông để biên soạn game** bằng quyền author để cho phép chọn vùng trong Tạo/Sửa/OCR; thao tác này chỉ cập nhật metadata biên soạn. Khi tạo S02, đặt **Số lớn nhất trên đường đá** =10 cho chặng nhập môn; trường `operandMax` giới hạn số đầu và số bước khi sinh đề, payload cũ thiếu trường giữ miền20. Game và map vẫn cần preview/xuất bản/gate release riêng theo [hợp đồng Sông](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md).

## Công cụ tra cứu và kiểm tài liệu

Chạy từ root với Node theo engines và pnpm đã cài: `pnpm docs:log -- --feature documentation` hoặc `--id sr_001`. Dùng `--limit 3 --max-lines 60` giới hạn kết quả/đoạn; `--metadata` chỉ xem metadata; `--history` mở snapshot lịch sử, `--since YYYY-MM-DD` lọc ngày. Open task/active decision liên quan vẫn được xét ngoài limit/ngày. Legacy date/status chưa xác minh phải kiểm owner. Index là cache được ignore, không lưu trong Git. Query hoặc `pnpm check:docs` tự sinh lại khi thiếu/lỗi thời/hỏng; clean checkout CI và chuyển nhánh không cần lệnh rebuild riêng. Sau merge nội dung CHANGELOG, chạy `pnpm check:docs`; không merge JSON index. `pnpm docs:log -- --check` là kiểm nghiêm không rebuild, `--build` là tùy chọn chủ động. `pnpm check:docs-log-reader` kiểm hành vi helper. Công cụ chỉ xử lý CHANGELOG và index, không cần ENV, API key, DB hoặc deployment mới. [Docs index](docs/README.md).

Quy trình AI đọc theo task và ví dụ tiếp Phase 3: [documentation policy](docs/documentation-policy.md#ví-dụ-lệnh-kiểm-tra-và-làm-tiếp-phase-3). `pnpm check:docs` kiểm rules AGENTS 1–26; khi cần số trạm hiện tại phải đối chiếu nguồn Admin/database, không lấy log/plan làm catalog live.


## SGK tham chiếu tùy chọn

Game hỗ trợ học toán, không bắt buộc bám sát/phủ đủ SGK. Tạo/Sửa/OCR/preview cho chọn **Không liên kết SGK** hoặc kỹ năng chưa đối chiếu; cả hai vẫn xuất bản được theo kiểm tra toán học/đáp án và chơi thử đúng revision. Công tắc Đã đối chiếu chỉ là metadata, không tự bật để bỏ chặn. Khi khai báo SGK, chỉ ghi nguồn Kết nối tri thức/bài/trang đã xác minh. Bỏ liên kết cũ tạo revision mới, giữ history/lớp/placement; không cần migration dữ liệu hoặc biến cấu hình mới. Kiểm `pnpm check:optional-curriculum`; [contract](docs/phases/phase-03-grade1-expansion/content-admin-integration.md#tham-chiếu-sgk-tùy-chọn) · [nhật ký](docs/CHANGELOG.md#four-gameplay-bugs-2026-10-05).

## Gameplay: hai lượt, nghe lại và kéo thả

Game thường mới mặc định hai lượt; boss giữ cấu hình riêng. Chống trùng trên toàn miền biến thể hợp lệ của cấu hình từng mechanic (không giới hạn seed), loa gỗ cạnh bảng đề và thao tác chạm/kéo nhận mép dùng chung runtime Admin preview/client. Xem [hợp đồng gameplay](docs/architecture/universal-practice-engine.md) và [nhật ký]( docs/CHANGELOG.md#four-gameplay-bugs-2026-10-05).

Trong Admin `/games`, dùng **Kiểm tra chuyển toàn bộ trạm lớp 1 sang 2 lượt**, xem đảo/ID/revision và lỗi preflight nếu có, rồi **Áp dụng 2 lượt cho … trạm thường** bằng phiên có quyền author/publish. Phạm vi mọi đảo lớp1 độc lập bộ lọc; boss giữ riêng, trạm đã2 không tạo revision thừa. Bài đã publish chỉ đổi số lượt kế thừa publication, giữ nội dung/SGK/reward; SGK là tham chiếu tùy chọn cho cả nội dung mới/sửa, không chặn publish. Catalog thay đổi đồng thời yêu cầu kiểm tra lại; lỗi ghi rollback cả batch. Không seed/reset database để chuyển số lượt. Sau server confirm, kiểm API catalog/profile và tạo lại batch ảnh thư viện hiện hành. `pnpm check:gameplay-bugs` kiểm migration/tiến độ mọi đảo bằng PostgreSQL in-memory; không thực hiện publish live.

Kiểm miền đầy đủ offline: `pnpm check:practice-exact`. Để kiểm cả catalog published hiện hành, lưu JSON từ API công khai `/api/learning/catalog?regionId=number_forest` và `/api/learning/catalog?regionId=addition_village`, rồi chạy `node scripts/check-practice-exact.cjs /đường/dẫn/rừng.json /đường/dẫn/làng.json`. Không cần browser, phiên Admin hay đọc ENV; lệnh chỉ kiểm dữ liệu, không publish. Triển khai Game và Web từ cùng phiên bản shared-types để API nhận descriptor v3 có rank; không sửa descriptor v1/v2 hoặc immutable revision lịch sử.

## Kiểm tra easter egg Nene trên landing

Chạy `pnpm dev:game`, mở URL Vite được terminal báo và chạm quả táo ngay trên đầu Nene. Kiểm động tác tay chạm quả trước khi nâng, quả nằm giữa hai tay, vòng sao/chấm suy nghĩ giữa đầu và kích thước táo bằng lúc trên cây. Thử bấm mép trái/phải/dưới quả (cả khi đang đung đưa), đối chiếu kích thước Nene trước và trong hoạt cảnh (canvas action 370px, chân giữ baseline idle). Kiểm thêm mute, reduced-motion, resize và rời landing giữa chuỗi. `pnpm check:nene-newton` kiểm invariant kích thước/asset và cleanup bằng fixture; quan sát Canvas vẫn cần kiểm thủ công.

### Biên soạn trạm kéo quà Sông

Trong Kho game chọn `subtraction`, đổi **Bối cảnh kéo bớt → Quà cho Vịt Vàng — chạm táo để tặng**, cấu hình số đầu/số tặng trong10 (cả hai≥1, số tặng≤số đầu), gắn Lớp1/Sông/kỹ năng/thứ tự. Mode mới deliveryVersion2 phải compile thành1 câu; khi sửa bản cũ bấm **Đổi sang cách tặng đơn giản** trước lưu revision mới. Lưu nháp và Founder chơi thử: chạm quả để tự đưa sang hoặc kéo vào rổ dài Vịt đang cầm; tặng đủ số yêu cầu tự hiện các thẻ chọn số còn lại, không có xác nhận lượng giao. Chỉ xác nhận/publish đúng immutable revision sau manual QA. Kiểm source với `pnpm typecheck`, `pnpm check:teacher-forms`, `pnpm check:addition-village`, `pnpm check:practice-exact`, `pnpm check:template-gallery`. Nền gần/pose nhận quà cần qua gate art của Sông; mode không tự mở đảo hoặc tạo catalog client.

Trong Kho game chọn S03 → Một bước → **Cách minh họa phép trừ: Tặng táo cho Rái Cá — chạm hoặc kéo**. Nhập Số đầu7/Số thứ hai3 cho `7−□=4`; selector đặt ô thiếu b, giới hạn10 và táo. Gắn Lớp1/Sông/kỹ năng/thứ tự, kiểm luật phải có1 câu; lưu nháp rồi Founder chơi thử trước xác nhận/publish. Bé chạm/kéo táo sang rổ Rái Cá rồi chọn số đã chuyển khi đủ lượng; không tự chuyển táo. Giữ mode cũ cho các revision lịch sử; không tự chuyển game đã xuất bản.

Trong Kho game chọn S04 → **Cách kể chuyện phép trừ: Vịt mang bánh đi — ghép phép trừ**. Nhập Số đầu6/Số thứ hai2, selector đặt phép trừ/bánh quy/giới hạn10. Mode mới storyVersion4 (NPC cùng chiều cao220px): Vịt cầm rổ6 bánh rồi tặng2 chiếc sang rổ Rái Cá rồi chọn hoặc kéo thẻ `6−2=4` lên bảng; chạm rổ Vịt để xem lại. Khi sửa story v1, bấm **Đổi sang NPC nhỏ cầm rổ** để nâng explicit; gắn Lớp1/Sông/kỹ năng/thứ tự, kiểm1 câu, lưu nháp và Founder manual check trước xác nhận/publish. Replay cũng giữ ba thẻ khác nhau, có đáp án số0; recipe lịch sử không đổi. Gallery live revision invalidate khi runtime đổi, actual images theo luồng batch/repair Admin.

### Bộ mini game phép trừ đa dạng trong Admin

Thư viện có58 mẫu, gồm R01–R08: lá chọn bớt, bè theo nhóm, hái để còn lượng mục tiêu, so sánh hai bến, chọn dấu theo hành động, số không, chọn cầu và khay mười ô. Form Tạo/Sửa/OCR dùng chung cấu hình/compiler và Canvas runtime; số lượng/nhóm/hành động/miền số đều hiện trong form. R08 cho chọn trong10 hoặc20, chỉ sinh phép trừ không nhớ trên10; kỹ năng mới phải đối chiếu SGK trước publish. Có thể dùng M2/M3 cho khách xuống/lên xe, M4 **Thuyền cập cảng** cho khách qua cầu bến/thuyền đung đưa/sóng nước khi rời bến, và B10 cho đúng10 câu tổng hợp. Instance phải lưu trong Kho Admin, không thêm catalog client riêng. Form nối tiếp tính từ cả placements draft/published và giữ thứ tự người biên soạn đã nhập.

Mở [report review từng game](docs/phases/phase-03-grade1-expansion/reports/subtraction-river-drafts-2026-10-06.md) để xem hành động, đề mẫu, link saved preview và các điểm Founder cần manual kiểm. Gate publish/map/release vẫn theo [handoff Sông](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md). Kiểm source: `pnpm typecheck`, `pnpm check:teacher-forms`, `pnpm check:addition-village`, `pnpm check:practice-exact`, `pnpm check:template-gallery`; lịch sử kiểm chứng ở [nhật ký](docs/CHANGELOG.md#subtraction-river-current-handoff).

R02 mới dùng raftVersion2: từng khúc trên bờ, chạm ghép một bè (cho phép0 đến toàn bộ), chạm lại để hoàn tác và bấm nút hoàn thành bàn tay giơ ngón cái trên sông để chấm số còn; sai thì tháo bè, trả toàn bộ khúc về bờ để ráp lại; giữ chế độ nhóm v1 trong lịch sử. RiverBoard R01–R08 tăng khoảng dấu/ô kết quả, không thu nhỏ chữ/socket. Feedback đúng R02 chỉ điền kết quả, không thêm ngôi sao trên bảng phép tính. Quà cho Vịt Vàng deliveryVersion2 dùng Vịt240px/rổ nguồn190px, pose rổ dài mới và táo80px cùng cỡ khi nhận; giữ thao tác chạm/kéo và dữ kiện. Blueprint/revision Admin và đáp án không đổi.

### Mẫu thuyền cập cảng

Kho game → thư viện → M4. Nhập số khách ban đầu (0–10), sức chứa (5–10), từng bến có khách xuống/lên; khách xuống trước rồi khách lên, chấm số còn lại sau cả hai hành động. Đặt số lên bằng0 để tạo bài chỉ trừ. Có thể thêm tối đa5 bến. Form Tạo/Sửa/OCR và saved preview dùng cùng compiler/runtime; replay giữ phương tiện thuyền. Mẫu mặc định7−2+1=6, không xuất bản trước Founder manual review. Âm thanh nước/còi thuyền được tổng hợp cục bộ, tôn trọng effects/mute; giảm chuyển động bỏ đung đưa/đi cầu/sóng. Lệnh test/debug chỉ chạy theo quyền Founder tại AGENTS§27; chưa có quyền thì ghi pending.

### Đổi thứ tự màn trong Admin

Kho game → Chỉnh sửa màn chơi → **Thứ tự trạm trên bản đồ**. Form chung nạp thứ tự placement từ backend cho mọi loại màn đã gắn vào bản đồ. Nhập số nguyên từ1; khi lưu, màn chuyển tới vị trí đó trong cùng lớp/vùng, các màn liên quan dời theo, số vượt cuối tuyến được đưa về cuối. Để trống hoặc giữ số hiện tại thì không đổi placement. API khóa placement trong transaction, tránh trùng thứ tự; giữ ID màn/placement, boss và lịch sử revision. Game chưa có placement cần gắn vào bản đồ trước; đổi thứ tự và chuyển lớp/vùng là hai thao tác riêng. Kiểm chứng/manual QA xem [nhật ký](docs/CHANGELOG.md#admin-edit-station-order-2026-10-06); không tự debug khi chưa được Founder cho phép.

### Ghi nhớ bộ lọc Admin

Kho game tự lưu lớp, vùng, kỹ năng và trạng thái theo tài khoản Admin trên trình duyệt hiện tại. Quay lại từ Edit/Preview, tải lại hoặc mở lại trình duyệt khôi phục lựa chọn; Làm mới chỉ tải dữ liệu, không xóa bộ lọc. Đổi lớp xóa vùng/kỹ năng phụ thuộc, đổi vùng xóa kỹ năng; lựa chọn không còn trong curriculum được bỏ khi metadata tải thành công. Thư viện chọn mini game trong Tạo/Sửa/OCR cũng nhớ nội dung tìm kiếm và nhóm kiến thức. Không lưu cursor phân trang, nội dung game hoặc thông tin phiên đăng nhập; trình duyệt chặn storage vẫn lọc bình thường nhưng không nhớ qua lần mở. Kiểm chứng và manual QA xem [nhật ký](docs/CHANGELOG.md#admin-saved-filters-2026-10-06).

Tinh chỉnh S03/S04: reload Game/Web cùng phiên bản source; S03 dùng pose Rái Cá cầm rổ táo rộng mới, source basket220px và táo80px không thu nhỏ khi bay/nhận. S04 v4 dùng bánh28px ở mẫu6 chiếc và ẩn thẻ gỗ nhỏ khi ghép đúng. Không đổi payload/revision/placement hoặc tự publish. Founder manual xem hai saved preview, sau đó cập nhật ảnh gallery theo batch/repair hiện hành; chưa tự kiểm/debug theo AGENTS§27.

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


## Xem Easter egg tác giả trên bản đồ

Chạy game theo lệnh dev hiện có, vào overview Màn02 và bấm cùng một trong ba đảo khóa Phố Hình Khối/Núi Đo Lường/Lâu Đài Thời Gian ba lần. Popup dùng asset shared qua Vite, dịch vụ giọng đọc và thiết lập reduced motion hiện hành; không cần bước cấu hình riêng. Kiểm desktop/mobile: lời nhắn nằm trong bong bóng sát đầu, cúi chào/đứng lại lặp liên tục khi popup mở và dừng khi đóng, resize không tràn chữ, đóng bằng nút gỗ hoặc Escape rồi bản đồ nhận input lại. [Đặc tả flow](docs/FULL_SCREEN_FLOW.md#màn-02-overview--easter-egg-tác-giả-tại-đảo-chưa-triển-khai), [kiểm chứng và manual QA](docs/CHANGELOG.md#author-island-easter-egg-2026-10-07).

## Kiểm cơ chế mở đảo bằng bấm

Chỉ dùng đảo đã triển khai/xuất bản nhưng hồ sơ chưa đủ tiến độ. Áp dụng chung Làng/Sông/Phố/Núi/Lâu Đài; 4bấm đầu đếm local không gửi API; bấm5chạy mở tạm và gửi một batch xác nhận nền, lỗi mạng/5xx đọc lại profile để nhận grant đã commit và retry tối đa một lần cùng tapIds nếu chưa xác nhận, mỗi POST/GET timeout8giây (tối đa4request khi lỗi, luồng thành công vẫn1POST). Chỉ rollback sau recovery thất bại hoặc server từ chối/parent-off. Bấm vào đảo lúc chờ lưu phải tự nhảy sau xác nhận, không cần bấm lại; recovery không chạy lại reveal đã xem. Sau lỗi vẫn có thể retry bằng một bấm trong cửa sổ60giây gốc. Guest retry availability một lần khi lỗi/timeout; backend đọc các vùng và metadata độc lập song song, giữ thứ tự và đủ kiểm release/publish. Availability cache30giây và dedupe; kiểm Network không còn request mỗi bấm, request đảo khác không xếp hàng theo đảo trước. Khi manual kiểm resize/fullscreen, xác nhận hòm thư/Tủ đồ/Cài đặt vẫn nằm trọn bên phải ở overview và đường đi; sau đó bấm5lần từng đảo khóa, đảo không nhảy khỏi con trỏ khi nhấn và quyền mở được lưu. Overview phải preload đủ6landmark màu/5gray, dùng PNG canonical phase1; khi mở Núi/Lâu Đài không được hiện missing texture xanh đen. Kiểm chuỗi Phố→Núi→Lâu Đài không reload, cả khi snapshot cũ từng trả chưa phát hành; trạng thái khóa phải revalidate server trước quyết định. Bấm cùng đảo5lần/60giây trên overview, animation mở thông thường chạy trước response; chỉ vào gameplay sau API lưu thành công; trạm2 vẫn khóa nếu chưa xong trạm1. Đảo chưa làm hoặc Admin đóng không mở. Vào Cài đặt gia đình bằng Google đúng chủ: công tắc Vượt cấp bật khi có grant bằng bấm; tắt để thu hồi/chặn click, bật để dùng Vượt cấp chung. Đóng/mở game không tự phục hồi grant bị tắt. Kiểm hai bé, cửa sổ60giây, bấm trùng/retry, server lỗi/mất phiên, reduced motion/mute, resize/fade và trở lại overview.

API `/api/learning/island-unlock` dùng auth/origin/pool hiện có; metadata quyền/counter được lưu trong JSON profile, không cần migration hoặc bước cấu hình mới. Batch dùng tapIds tối đa5phần tử; endpoint vẫn nhận tapId đơn cũ. Client và Web cần cùng bản mới; POST cha mẹ có `fastTrackIntent:'parent'`, client cũ gửi quyền trong sync metadata cần tải lại. Chạy `pnpm check:island-easter-egg`, `pnpm check:family-account`, typecheck Game/Web và docs checks. [Đặc tả](docs/FULL_SCREEN_FLOW.md#màn-02-overview--mở-đảo-bằng-5-lần-bấm-trong-một-phút), [evidence/QA](docs/CHANGELOG.md#published-island-easter-egg-2026-10-07).

## Gallery v2 — migration và sử dụng

Deploy Web/Game từ cùng source. Trước bật Web mới, operator chạy `pnpm db:migrate:gallery` trên database đã cấu hình của môi trường cần triển khai. Đây là migration additive ba bảng metadata; không sửa/publish game, không xóa R2 và không thay ENV. `pnpm db:migrate` đầy đủ cũng chứa schema gallery; dùng lệnh gallery riêng để giới hạn phạm vi. Thiếu migration, API báo `GALLERY_SCHEMA_REQUIRED`, không tự chạy DDL trong request. Không chạy migration thật bằng checks offline.

Có thể kiểm kê trước bằng POST Admin-authenticated `/api/admin/games/template-images/backfill` với `{"mode":"dry-run"}` rồi `{"mode":"apply"}`; index lần đầu tự nhận diện ảnh legacy một lần nếu chưa import. Chỉ ánh xạ hash runtime/blueprint còn nhận diện chắc chắn, giữ URL prefix cũ và current/backup. Resolver có runtime lịch sử v24 được xác nhận từ source; rescan qua backfill endpoint bổ sung mẫu chưa có pointer và cập nhật unmapped, không ghi đè card đã lưu hoặc gán nhãn fresh cho ảnh legacy. `unmapped` cần đối chiếu metadata/blueprint lịch sử, không xóa hoặc gán nhầm file; không phải bằng chứng ENV/R2 sai. Với schema sẵn, các lần mở sau đọc index Postgres, không list toàn lịch sử R2.

Trong thư viện: **Chỉ mẫu cần đồng bộ** lọc card; **Đồng bộ ảnh này** chụp đúng một mẫu; **Đồng bộ ảnh lệch/thiếu** tạo job các mẫu stale/missing/failed hoặc lỗi tải được chọn bởi thao tác này; **Tiếp tục ảnh thiếu** resume target chưa thành công/đã đổi trong job cũ; **Tạo lại toàn bộ ảnh** tạo fresh job toàn catalog. **Tải lại ảnh đã lưu/Tải lại danh sách** chỉ tải file/index. Card giữ ảnh cũ trong lúc chụp và chỉ thay sau server lưu/đọc lại/CAS thành công. Mở modal/cuộn không capture.

Nếu `SCENE_CONTENT_UNAVAILABLE` của largest vẫn xuất hiện, reload bản Game/Web mới: bootstrap preview phải seed `template-largest` thay default `mg_extreme`. Đọc mã mẫu/bước/code ở Notice và card; lỗi riêng retry hữu hạn rồi batch tiếp tục. Lệch deployment/auth/storage là lỗi chung dừng có thông báo, không ép sync lại từ đầu. Counter lấy từ commit/status server; hoàn tất chỉ khi server kiểm file, không từ callback Canvas.

Checks được phép theo AGENTS§27: `pnpm check:template-gallery`, `pnpm check:subtraction-boss`, typecheck Game/Web và checks docs. Fixture dùng local temp, PostgreSQL in-memory và mocked R2/network, không truy cập môi trường thật. Migration, backfill/R2 thật và Founder kiểm preview largest/smallest/boss/card/resume/resize là các gate riêng; trạng thái/evidence ở [nhật ký](docs/CHANGELOG.md#gallery-stale-images-investigation-2026-10-07).
