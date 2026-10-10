# Núi Đo Lường — contract DL03–DL15

Owner của bố cục, luật chơi và gate là [plan tiếng Việt](measurement-mountain-founder-review-2026-10-09.md); tài liệu này chốt contract source/authoring cho phần còn lại. Tiến độ, quyền, ID/revision, kết quả kiểm và bàn giao chỉ ghi tại [nhật ký Núi](../../CHANGELOG.md#measurement-mountain-plan-2026-10-09).

## Phạm vi và nhân vật

14 game thường và một boss; DL01/DL02 giữ nguyên nội dung và lịch sử Admin. DL03–DL14 dùng các profile opt-in mới, không sửa nghĩa I1–I3. Game thường hai lượt, replay sinh biến thể đúng miền; liên kết SGK được bỏ trống. Avatar/Nene theo luồng chung, không hardcode avatar. Alpaca Bông là NPC trạm thường thay vai Dê trong bản thiết kế ban đầu; Yeti chỉ thuộc thử thách cuối.

Founder cho triển khai các trạm còn lại trước khi manual check một lượt. Điều đó không bỏ các gate Admin-first, compiler, preview đúng revision, gallery server-confirm, manual QA, publication và release. Quyền browser cần đúng phạm vi của tác vụ; source proposal không được gọi là game đã lưu.

## Mẫu công khai và thao tác

| Trạm | Mẫu Admin | Bé làm gì | Default / điểm xác nhận |
|---|---|---|---|
| DL03 | mountain-align-choice | Chạm cách căn thước đúng trong hai cách đặt cùng một ván | Ván5, lệch2; cách đúng ở trên. Một đáp án top/bottom |
| DL04 | mountain-align-read | Kéo ván về mốc0; có thể chạm ván để căn, rồi chọn số đo | Ván6, lệch2; chưa căn không mở đáp án |
| DL05 / MN01 | mountain-ribbon-cut | Kéo kẹp theo vạch hoặc dùng +/−, rồi bấm kéo an toàn | Tổng10, cắt6; sai giữ kẹp, đúng tách hai phần cùng tổng chiều dài và hiện nơ |
| DL06 | mountain-unit-count | Đếm thanh đo bằng nhau đặt sát nhau dưới ván | Bốn đơn vị; chưa trả lời không ghi tổng tự tăng |
| DL07 / MN02 | mountain-unit-path | Kéo hoặc chạm từng viên để lát từ đầu tới cuối, rồi đếm | Bốn viên có ID riêng, không bản sao/khe/chồng; lát kín mới mở số; Alpaca đi bằng frame chân thật sau đáp án đúng |
| DL08 | mountain-rope-longest | Chạm dây dài nhất, ba dây cùng đầu trái | Dài3/5/7, không ghi số đo cạnh dây |
| DL09 / MN03 | mountain-basket-winch | Thu/thả dây từng nấc và xác nhận giỏ tới bệ | Đích6, ban đầu3; số đo từ anchor tới hook, đáy giỏ cộng riêng chiều cao basket; sai giữ vị trí |
| DL10 | mountain-plank-sort | Chạm/kéo từng thanh theo thứ tự từ ngắn tới dài | Ba thanh3/5/7; giữ prefix đúng; đủ ba thanh gửi một kết quả |
| DL11 | mountain-label-match | Lần lượt đọc thanh đang được đánh dấu, chọn nhãn số | Thanh3/5/7, nhãn7/3/5; nhãn đúng khóa lại, đủ ba nhãn gửi một kết quả |
| DL12 / MN04 | mountain-two-span-bridge | Kéo hai ván vào cầu để đo/gắn; chạm ván đã gắn để bỏ; bấm nối để chốt | Cầu5, ván2/3/4; chỉ một cặp đúng2+3, thứ tự hai ván không đổi đáp án; đúng đóng latch và xe qua |
| DL13 | mountain-bridge-fit | Kéo một ván vào khoảng cầu để đo/gắn vừa hai bờ | Cầu6, ván4/6/8; đúng đưa ván lên cầu rồi xe qua |
| DL14 | mountain-estimate-measure | Đoán trước, mở thước tự căn vật về0 và hiện số để đọc lại | Vật6; đoán không chấm, giữ giá trị đoán riêng với giá trị đọc |
| DL15 | B10, published_region | Giúp Yeti nhận10 cờ và mở trạm ngắm sao bằng10 game nguồn khác nhau | Yeti canonical, mountain_flag, station closed/open và clap apart/together |

DL05/DL07/DL09/DL12 là bốn nhiệm vụ mới, khác các game cũ ở trạng thái thao tác và cách hoàn thành, không chỉ thay skin. Tạo–Sửa/OCR thấy các trường dữ kiện và miền luyện; không bắt Admin sửa JSON. OCR chỉ lấy số ghi rõ, không suy số đo từ ảnh hay tự bật verified SGK.

## Dữ kiện, geometry và replay

Contract `schemaVersion=1`, `mountainVersion=1`, đúng profile/mode. Thước chuẩn0–10, logical unit chung90 cho ván/ruler, winch unit40 theo chiều dọc. Số và tick là dữ kiện runtime, không bake trong PNG. Thanh/body repeat và hai cap giữ tỉ lệ; ribbon repeat giữ chiều dài theo số. Ba vật phải có độ dài khác nhau; nhãn là permutation một-một; cầu hai nhịp có đúng một cặp hai ván khác nhau bằng span. Miền dữ kiện thông thường2–8 hoặc3–8, viên lát3–6; offset1–2 không vượt thước; winch start1–10 và cách đích tối đa3.

Replay hữu hạn được liệt kê, compile và rank/unrank theo task identity. Thứ tự nhãn, hàng/cặp không làm tăng giả số đề. Mọi draft default, saved preview, client và boss child dùng cùng compiler/scoring/renderer. State thao tác lưu theo question ID, giữ khi redraw/resize hoặc sai. Chỉ commit hoàn chỉnh gửi đáp án; đoán, căn, chỉnh dây, đặt viên/nhãn là thao tác chưa chấm. Cơ chế fallback chung cho mechanic tương lai vẫn giữ nguyên.

Hit area Container dùng Rectangle(0,0,width,height) theo origin-normalization Phaser pinned; tối thiểu64×88px ở CSS hiện hành. Một pointer giữ ownership; pointerup trong lúc drag không xóa owner trước dragend; out/pause/sleep/destroy bỏ press. Label matching chỉ một hàng active để tránh các vùng chạm chồng trên mobile. Bridge choices dùng ba hàng chung đầu trái; hero/Nene nằm dưới trái ngoài vùng chọn, không nằm trên vật cần chọn. FIT/scene viewport theo client chung; portrait và thiết bị thật thuộc Founder QA.

Feedback dùng deadline hữu hạn, không chờ tween callback để chuyển câu. Sau đúng giữ cảnh giải thích, rồi frame walk/cart/basket chốt vị trí trước kết thúc. Reduced motion dừng tween, chốt kết quả một lần; không nhân đôi bow/latch/actor. Shutdown bỏ callback qua feedback sequence và hủy pointer/motion. Sai giữ work và rung ngang nhẹ, không làm thay đổi độ dài toán.

### Xếp cầu, gắn nhãn và ghép hai nhịp

DL10 xếp ba ván từ ngắn tới dài thành một cầu ngang y500, có bệ đầu/cuối và silhouette mờ của mặt cầu. Các lựa chọn cùng đầu trái x−650, ba hàng tách nhau ít nhất255 hoặc CSS88px+8; phần đã chọn nối liên tục, không xếp thành cột. Đơn vị chung min(90,1400/tổng) áp dụng cả khay và cầu, không thu nhỏ từng ván sau chọn. Bé chạm hoặc kéo vào đầu cầu đang thiếu; sai giữ prefix đúng. Sau đoạn cuối, ván đi vào chỗ450ms rồi Alpaca canonical walk0–3 chạy1200ms qua cầu, chân tại mặt trên y470. Timeline riêng giữ cảnh tới2200ms và deadline chốt, reduced motion giữ kết quả một lần.

DL11 dùng ba khay ngang y390/615/840 thay bàn không đủ chiều sâu; mỗi hàng có ván, thước0–8 và ô vuông canonical number_socket ở x360/y hàng+5. Hàng chưa gắn đầu tiên là hàng active, ô rõ hơn; hai ô sau vẫn nhìn thấy nhưng chưa nhận tương tác. Ba nhãn ở cột phải x760/y395+250i; chạm nhãn điền hàng active hoặc kéo thả vào đúng ô đó. Nhãn đúng nằm trong ô và biến khỏi khay; sau nhãn cuối vẫn điền ô trước chuyển kết quả. Không gắn số lơ lửng hoặc đặt hàng dưới chân bàn. Không thêm chọn hàng tùy ý; thứ tự trên xuống rõ ràng, dữ kiện/đáp án không đổi.

DL12/DL13 dùng cùng khoảng cầu ngang chính giữa lòng sông: y565, thước dưới660, unit=min(80,440/span), đầu trái=−span×unit/2, đầu phải đối xứng. Bệ hai đầu đặt tại hai bờ, silhouette cầu mờ gợi vùng thả; không bắt đầu tại x80 hay kéo thước vượt bờ chỉ vì giữ max10. Khay ba ván cùng đầu trái−850/y370/620/870 và dùng đúng unit của thước/cầu. Bé kéo ván vào khoảng cầu để thử/gắn (chạm vẫn là hỗ trợ), ngoài vùng trả về; tính vị trí tâm đạo cụ đã gồm grab offset. DL12 ghép tiếp từ cuối prefix, chạm một surface chung xác định đoạn để bỏ, đủ hai ván bấm nối(650,940); sai giữ ván để đổi, đúng đóng joint và xe qua. DL13 drop đúng vị trí gửi số đo của ván để chấm, đúng ván giữ ở cầu và xe qua. Xe chạy trên mặt cầu535, avatar/Nene dưới trái ngoài khay; Alpaca DL12 trên bệ riêng850/850. Không đổi dữ kiện/đáp án/history.

DL14 giữ bước đoán không chấm; sau mở thước, tự căn mép trái ruy-băng về0, hiện ngay các số trả lời, không yêu cầu tìm thao tác căn ngầm. Giá trị đoán giữ độc lập với số đọc để chấm. Bảng đoán330×180: nhãn giữa x0/y−32, glyph giữa x0/y24, không lệch phải; trước đo nằm y610, sau mở thước y745, tách vùng lựa chọn. Các chữ riêng DL09/DL14 dùng font family có dấu nháy `"'Baloo 2', Nunito, sans-serif"` để Canvas nhận đúng font có khoảng trắng/chữ số thay vì fallback nhỏ. DL09 giữ font56 cho hai dòng trong bảng600×220; không thu chữ để nhét khung.

Preview Admin/client/boss dùng cùng renderer. Asset number_socket/khay/bệ/walk canonical phù hợp context được reuse, không cần sprite mới; actual layering/readability/touch/animation desktop/mobile theo Founder QA.

### Tời giỏ: đo dây, không đo giỏ

DL09 giữ đơn vị dọc40, anchor y420, móc y420+marker×40; đáy giỏ ở móc+125, không phải điểm cuối đo. Dây repeat rộng24 thay vì12; vòng trên và móc được đánh dấu vòng tròn tương phản, hai đường dóng kem/nâu nối chính xác0 và vị trí móc về thước. Số đang đọc nổi nền vàng theo marker hiện tại, không highlight đáp án target. Thước dọc rộng120, glyph34 tại x5; cả số10 nằm trong lòng kem, tách vạch bên trái. Không kéo giãn rope/basket hoặc thay logic target để chữa diễn giải.

Bảng gỗ nhỏ bên phải ở(400,425),600×220 ghi hai dòng “Đo từ vòng trên / đến móc giỏ”, font56/wordwrap500, family Baloo 2 có dấu nháy hợp lệ với vùng nội dung riêng; không đặt chữ lên dây, tời, giỏ, vạch hay nút. +/− và nút giao giỏ giữ vị trí/luật hiện hành. Asset canonical rope anchor/hook tăng đồng tỉ lệ45/55 để thấy điểm neo rõ hơn; không cần generate mới. Caption/markers không là input hoặc auto hint, không tự bật giọng/hints. Founder kiểm độ rõ endpoint, chữ trong khung và mobile thực tế theo gate hiện hành.

### Cắt ruy-băng có diễn tiến

DL05 sau đúng: kéo rời nút ở cùng kích thước ban đầu, đi tới vạch cắt trong350ms và lớn lên đồng tỉ lệ; hai frame open/closed crossfade180ms giữ pivot đinh tán, lưỡi kéo đi qua vải. Dải vẫn nguyên đến khi khép lưỡi. Sau đó dựng hai đoạn tại đúng vị trí/độ dài cũ, đoạn dư trượt phải40px trong280ms; kéo đi lên/fade và ẩn sau cắt, kẹp đánh dấu cũng ẩn. Đoạn đúng đi tới vùng nơ trong420ms rồi crossfade200ms thành nơ; đoạn dư ở lại trên bàn. Không hiện nơ cùng lúc bấm hoặc giữ kéo đóng đứng trên kết quả. Chiều dài hai đoạn cộng đúng tổng, không scale vải khi tách/chuyển.

Timeline kể từ đáp án đúng: bắt đầu200ms, tới vạch550ms, tách750ms, kéo đã ẩn1050ms, biến thành nơ1520–1720ms, deadline chốt1750ms; stop2000ms/hold2200ms rồi gate chung mới chuyển màn. Không phụ thuộc callback tween để mở gate. Reduced motion hoặc đổi chế độ giữa bất kỳ bước nào chốt cùng kết quả một lần; resize giữ parent coordinates, shutdown bỏ mọi tác động muộn. Sai giữ nguyên vải, chưa cắt. Reuse production scissors open/closed và ribbon strip/bow, không cần asset mới.

### Bàn đo hai hàng và kéo căn mốc

DL03 đặt cả hai cặp ván/thước trên phần mặt bàn thật, không lấy chân bàn/full alpha bounds làm vùng đặt vật. Bàn canonical giữ tỉ lệ, cao800 tại y280; hai hàng bắt đầu y380, khoảng cách ít nhất250 và đủ hit area CSS88px. Ván ở y hàng−20, thước ở y hàng+60; đáy thước cách mép trước mặt bàn ít nhất8px trong các khung kiểm CSS700/960/1920. Không thay chiều dài đơn vị90 hoặc scale riêng một phương án.

DL04 và DL14 chỉ có vật cần đo và thước; bỏ kẹp vì không gắn với vật, không dựng/nạp kẹp trước hoặc sau căn. Bé kéo trực tiếp vật cần đo. Khi thả, lấy vị trí đạo cụ trong parent từ dragX/dragY của Phaser, giữ offset nơi bé cầm; không lấy vị trí con trỏ làm tâm vật. DL04: mép trái ván gần x−450/y500 được căn. Thả ngoài vùng trả đạo cụ về chỗ cũ, chưa tính sai/chấm đáp án; DL04 căn xong mới mở lựa chọn số; DL14 tự căn khi mở thước và hiện lựa chọn ngay. Chạm không di chuyển vẫn là cách căn hỗ trợ. Kẹp chỉ phục vụ chọn vạch cắt ở DL05, không là đạo cụ căn đo. Kéo rồi trở về chỗ cũ không biến thành chạm tự căn; pointerup trước dragend, pause/resize và event lặp không được gửi hai lần.

## Art production và canonical reuse

Reuse nền xưởng/sân, worktable, plank cap/body, wool cart, Alpaca identity, avatar/Nene, UI/numbers/math signs/completion button khi đúng vai trò. Family `measurement_mountain_activities` chứa ruler blank, ribbon spool/strip/bow, kéo open/closed, clip, viên lát vuôngV2/khay/bệ cỏ, tời body/drum/handle, dây segment/anchor/hook, basket/ledge, joint open/closed, stream background, Alpaca walk0–3, Yeti clap và summit closed/open. PNG độc lập từ image_gen; sidecar exact prompt, source/hash, frames/consumer trong shared và phase manifests. Không có pixel mockup, không dùng concept làm runtime/gallery.

`scripts/register-mountain-art.py <config.json>` chỉ copy nguyên ảnh production và đăng manifest/sidecar, đọc alpha/bounds; không sửa pixel; không rollback canonical mới bằng config phiên bản cũ. Thước/khay dùng cap/body lặp giữ tỉ lệ, viên lát scale đều theo unit. Config/provenance nằm trong reports/measurement-mountain-*-art.json. Sprite family có named frames đăng texture trước dùng; chọn content frame không lấy cả sheet làm một đạo cụ.

## Admin-first và bộ bản nháp

`mountainDraftSet()` ở Web là đề xuất authoring, không được import vào catalog Client/API public/offline. Kho game, bộ lọc Lớp1/Núi hiện nút **Lưu 13 bản nháp Núi**. Mount/query không lưu game; chỉ bấm chủ động POST qua auth/origin/author/compiler hiện hành. Mỗi bước được server xác nhận trước tăng counter. Lỗi dừng ngay đúng trạm, bấm lại resume theo provenance `(authoring_set,station_code)`; placement lock serialize, giữ immutable revision và bản đã sửa/ẩn/xóa. DL01/DL02 bị loại khỏi set. Có game cùng mẫu chưa gắn provenance phải đối chiếu, không tự tạo thêm/ghi đè.

Khối tạo nháp là tác vụ thiết lập tạm: không hiện trong lúc đang kiểm dữ liệu lần đầu; tự ẩn khi server đã xác nhận đủ mã DL03–DL15, mỗi mã có blueprint/revision. Tải lại trang vẫn lấy provenance server và giữ khối ẩn khi đủ, không dùng timer/localStorage hay đếm13 dòng bất kỳ. Trong lúc lưu, thiếu game hoặc có lỗi vẫn hiện tiến độ/resume/lỗi. Bản hidden/deleted đã có provenance cũng tính là đã tạo để không gợi khôi phục hoặc tạo lại. Kho game thông thường vẫn lọc deleted như trước; xem/sửa game từ danh sách chính.

Set `measurement-mountain-approved-2026-10-10`, DL03–DL15, order3–15, normal2/boss1, replay reward0, SGKnone; draft không làm vùng active/released hoặc game published. Sau lưu dùng link saved preview/Sửa từng ID. Publish vẫn cần proof exact revision do Founder chơi thử; snapshot offline chỉ từ Admin published có provenance.

DL15 dùng `bossSourceProfiles` công khai trong form B10: DL01–DL09, DL12, DL13, tổng11 dạng. Chọn10 game khác nhau cùng vùng/lớp, sort difficulty, pin revision trong lượt. DL10/DL11/DL14 không nằm pool theo plan. Form pool counter, selection runtime và preview proof cùng lọc profile. Ít hơn10 game publish phải về thông báo hữu hạn, không fake publication. Draft saved preview được review bằng10 nguồn immutable draft/published của Admin trong memory như Thành phố; pool nháp không vào public/offline, proof xuất bản vẫn resolve từng source published active và reject source bị đổi/ẩn/xóa hoặc dạng ngoài whitelist.

### DL15: cờ không che trạm ngắm sao

Màn giới thiệu và màn hoàn thành dùng chung `mountainSummitLayout`: trạm ở x46%/đáy83% chiều cao, cao min(320,31%height). Hai hàng năm cờ nằm phía trên trạm, hàng cuối cách đỉnh sprite18px; hàng cách nhau chiều cao cờ+22. Khoảng ngang dùng chiều rộng content thật của cờ (1387/819) cộng14, không dùng chiều cao để tính khoảng ngang làm các cờ đè nhau. Số10 nằm riêng bên trái cụm cờ, không nằm trên cửa. Nút “Giúp bạn ấy” dùng cùng stationX=46%width với tâm cửa, giữ y=height−92. Trạm closed/open dùng cùng vùng chứa; hoàn thành hiện “Hoan hô! / Trạm ngắm sao mở rồi!”, Yeti clap canonical và deadline chuyển hiện hành. Không đổi pool10, quyền/điểm, immutable blueprint hay progression. Preview/client coordinator dùng chung; Canvas/mobile thực tế thuộc Founder QA.

## Gallery và bàn giao

Thay runtime/blueprint/registry làm invalid ảnh cũ theo fingerprint chung; không tự capture khi mở/cuộn/modal. Dùng backend batch hoặc Thử lại ảnh riêng mẫu để chụp gameplay default thật, lưu server và reload index. 12 profile mới cần đủ12 ảnh hiện hành; DL15 instance phải kiểm saved preview riêng vì template B10 default là boss tổng hợp. Không dùng PNG art/concept thay thumbnail. Nếu chưa có quyền browser thì actual capture, server status, ID/revision và Canvas QA để pending tại nhật ký.

Chạy `pnpm check:mountain-activities`, `pnpm check:measurement-mountain`, `pnpm check:teacher-forms`, `pnpm check:template-gallery`, typecheck và docs checks. Source checks không thay nghiệm thu: Founder xem từng game ở saved preview, thử đúng/sai, mouse/touch, pause/resize/reduced motion, replay2lượt, đọc chữ/số và actor/prop layering; kiểm boss đủ10 nguồn và mở station. Phát hành map/đảo là gate riêng sau game publish và QA.
