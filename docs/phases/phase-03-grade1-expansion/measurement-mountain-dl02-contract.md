# DL02 — Cột cờ nào cao hơn?

Màn thứ hai theo [plan đảo Núi](measurement-mountain-founder-review-2026-10-09.md#dl02--cột-cờ-nào-cao-hơn). Tiếp nối DL01 bằng so chiều cao, không đổi15trạm hoặc bốn trò mới MN01–MN04. Tiến độ, quyền, ID/revision và nghiệm thu chỉ ở [nhật ký Núi](../../CHANGELOG.md#measurement-mountain-plan-2026-10-09). Tài liệu Markdown review trong Codex; môi trường không có công cụ Artifact Plan native.

## Bé giúp Alpaca chọn cột treo cờ

Hai cột gỗ đứng cạnh nhau trên cùng một mặt sàn phẳng trong sân vườn Alpaca. Hai cột cùng chất liệu, bề dày, hình chân đế và đầu cột; chỉ chiều cao khác nhau. Bé nghe/đọc “Con chọn cột cao hơn nhé!” rồi chạm trực tiếp cột. Không hiện số, thước, cm hoặc nhãn A/B. Không đo chiều cao nhân vật hoặc đặt một cột trên bậc cao để tạo đáp án giả.

Lượt đầu đề xuất cao4/7đơn vị dựng hình; đơn vị chỉ ở dữ liệu, không nói đây là cm. Lượt sau đổi cặp và có thể đổi vị trí trái/phải của cột cao. Hai lượt dùng policy chung; retry câu sai giữ dữ kiện. Chơi lại có đề mới hợp lệ, không thêm điểm/thưởng practice. DL02 là nhập môn cùng họ so trực quan, không tính thay một trong bốn mini game mới của đảo.

## Bố cục và hình học

[Concept DL02 V2](../../ui-mockups/phase3/measurement-mountain-dl02-concept-v2.png) và [prompt/reference sidecar](../../ui-mockups/phase3/measurement-mountain-dl02-concept-v2.prompt.md) là tham chiếu sân/cột/Alpaca; phía trên trống cho UI và góc trái dưới cho avatar/Nene động. V1 giữ nguồn; V2 chỉ hạ hai cột để chừa bảng đề. Không dùng ảnh này làm runtime hoặc gallery; tỉ lệ/anchors chuẩn lấy từ dữ liệu dưới đây.

Canvas thiết kế1920×1080; bảng đề/UI/Close dùng canonical chung. Sân vườn miền núi có hoa ở rìa, hiên gỗ thấp phía xa, trung tâm sáng và thoáng. Hai cột đặt tâmx780/1160, chung baseliney870; chiều cao phần cột từ mặt sàn đến đỉnh là65px×giá trị, miền2–8/chênh ít nhất2. Đế được dựng ngang và ngang độ cao; chân đế nằm dưới baseline, không tính vào chiều cao cột. Có thể điều chỉnh framing sau review để giữ endpoint rõ, không thay dữ kiện theo pixel ảnh sinh.

Avatar đã chọn và Nene nằm góc trái dưới, Alpaca phía phải dưới, ngoài vùng cột/bảng đề; không bake nhân vật bé vào nền hoặc hardcode Bo. Trước đáp án chưa có cờ trên bất kỳ cột nào; Alpaca cầm một lá cờ vải mint và không phải nút trả lời. Cờ được gắn sau chọn đúng, không dùng cờ/ánh sáng chỉ sẵn cột cao.

Mỗi cột có vùng chạm bao gồm toàn thân, đầu và chân; mở padding ngang để đạt64px thật sau FIT, chiều cao tối thiểu88px thật. Vùng hai cột không chồng nhau; khi khung quá hẹp, tăng khoảng cách ngang vừa đủ giữ padding, không thay chiều cao/baseline. Tọa độ hit-test phải tính displayOrigin Phaser; kiểm đầu/giữa/chân/mép, pointer ownership, nhả ngoài, pause/resize, double tap. Không scale cột khi hover/press làm đổi chiều cao so sánh; phản hồi chạm dùng viền nhẹ hoặc dịch ngang tối đa4px, không dịch đỉnh/đáy theo trục đo.

## Feedback dễ hiểu

| Trạng thái | Bé nhìn thấy | Kết thúc và input |
|---|---|---|
| Chờ | Hai cột chung baseline, không gợi đáp án | Hint mặc định OFF; loa và yêu cầu dùng tùy chọn chung |
| Chọn sai | Cột vừa chạm rung ngang nhẹ; Nene khuyến khích thử lại | Giữ cùng cặp/camera/baseline, không hiện dóng đáp án |
| Chọn đúng | Hai đường dóng ngang từ đỉnh, baseline rõ; phần cao hơn được nhấn dịu | Khóa đáp án trùng, giữ giải thích khoảng700ms |
| Treo cờ | Cờ rời bay/gắn tại đầu cột đúng, thân cột không đổi kích thước | Alpaca vui/gật theo actor action phù hợp; không kéo tay xuyên cột xa |
| Hoàn tất | Lá cờ nằm tại đỉnh, giữ kết quả khoảng450ms | Finite feedback completion và deadline chung rồi chuyển lượt |
| Reduced motion | Chốt cờ tại đỉnh, không bay/rung | Vẫn giữ giải thích/kết quả đủ thời gian |
| Pause/resize/close | Giữ cặp và phase; bỏ pointer cũ | Không gửi đáp án sau shutdown, không chờ tween vô hạn |

Alpaca đứng đất ở bên phải. Cờ là hiệu ứng thưởng gắn vào cột, không giả Alpaca đang buộc bằng tay ở khoảng cách xa. Nếu chọn animation buộc trực tiếp sau review phải có chuyển động đến cột và frame tay/dây đúng ngữ cảnh; không tái sử dụng pose bê ván DL01 thành pose buộc cờ.

## Kiểm kê asset và phần thiếu

Inventory toàn đảo đã ở plan §7; chỉ tạo phần thiếu cho DL02 sau duyệt concept.

| Asset | Quyết định | Ràng buộc |
|---|---|---|
| Avatar/Nene/UI/Close/loa/feedback | Reuse canonical | Đúng chosenAvatarId và cùng layout chữ/controls |
| npc_mountain_alpaca | Reuse canonical v2 | Lông kem, tai dài, khăn tím; không Goat/boss |
| mountain_garden_bg | Cần nền mới | Sân vườn Núi, nền phẳng/central negative space; không bake cột/cờ/NPC/UI. Dùng lại DL06/07/08/09/10 nếu camera phù hợp |
| mountain_pole | Cần family mới cap/body/base | Thân repeat, đầu/chân cùng scale và anchors top/ground; không xoay/stretch ván thành cột |
| mountain_flag | Cần cờ vải/dây riêng | Vải mint, không chữ/số; anchor gắn vào đầu cột, không boss_flag_marker UI |
| npc_mountain_alpaca_flag_actions | Cần frame cầm cờ/đưa cờ và vui theo identity v2 | Stable feet/pivot, flag là prop rời theo hand anchor; action receive/place DL01 dành bê ván, không dùng làm buộc cờ |

Canonical family `measurement_mountain_garden` dùng mountain_garden_bg/mountain_pole/mountain_flag/npc_mountain_alpaca_flag_actions; cap/body/base lấy frame từ production PNG, thân repeat, không kéo dãn đầu/đế. Nền phase3_learning_garden và mountain_workshop_bg khác vai trò/camera sân Alpaca; không ép reuse chỉ vì có cây/gỗ. Mockup chỉ layout/style, tuyệt đối không cắt thành sprite hoặc ảnh gallery.

## Mẫu Admin và replay dự kiến

Profile công khai `mountain-pole-compare`, mechanic `measure_length`, schemaVersion1/mountainVersion1/mode visual_compare/axis vertical/comparison taller. Trường: heights[4,7], columnOrder a_left, practiceRange{min:2,max:8,minGap:2}; instance/Admin revision phải lưu qua Admin. Form công khai chọn “Cột cờ nào cao hơn?”, heights/order/range và bối cảnh; Tạo/Sửa/OCR phải roundtrip, OCR không suy chiều cao từ pixel/phối cảnh. SGK tùy chọn; normal2lượt, boss riêng.

Miền mặc định15cặp không thứ tự; trái/phải chỉ presentation, không tính đề mới. Compiler trả một expected là giá trị cao hơn, adapter gửi logical height chứ không số thứ tự trái/phải. Preview nháp/saved/client/boss dùng cùng renderer. I1–I3 và mountain-plank-compare giữ nguyên nghĩa. Admin-first: đăng ký mẫu/config/validator/replay/renderer → lưu immutable draft Admin → saved preview/manual → publish theo quyền; không source catalog riêng.

## Runtime và asset anchors

`MountainPoleBoard` được chọn theo profile trong `Phase3GamesScene`, cùng renderer cho draft/saved/client/boss. Đầu cột70px, chân đế80px; phần cột tới đỉnh65px×height. Thân texture repeat rộng48px; đầu/chân giữ cùng scale cho mọi cặp. Input Rectangle(0,0,width,height) đi qua displayOrigin của Container; nhả ngoài/khác pointer/pause/resize không gửi đáp án. Press và wrong chỉ dịch ngang tối đa4px, wrong có deadline490ms trả vị trí. Correct giữ dóng700ms, bay300ms, deadline1010ms chốt cờ và giữ450ms; không phụ thuộc callback tween. Reduced motion giữ kết quả tĩnh.

Prompt đầy đủ và nguồn generator ở sidecar từng PNG trong shared family; canonical actor v2 là reference identity, không lấy pixel concept. Hai pose offer/happy có feet origin riêng để giữ một điểm đứng; prop cờ gắn hand anchor trước đáp án, chuyển tới đầu cột đúng sau đáp án. Registry chứa frame/anchor; audit file ở `reports/measurement-mountain-dl02-art-audit.json` (chỉ kiểm alpha/dimensions/hash, không sửa pixel). PNG RGBA có alpha thật0–254; không coi nền đen/brown của viewer là màu nền baked. Art/Canvas thực tế cần Founder kiểm.

## Gate và tiêu chí bàn giao

1. Review concept hai cột/sân Alpaca và vị trí actor, không mở lại plan đảo đã chốt.
2. Generate độc lập nền/cột/cờ còn thiếu, đăng canonical/shared manifest và prompt/anchors; review art hiện hành.
3. Code vertical comparison cùng input và finite feedback; kiểm toàn miền/pinned replay/legacy/boss-child/real file preload/hit coordinates/gián đoạn.
4. Có quyền Admin hiện hành mới tìm/tạo DL02, lưu revision, chụp default runtime gallery/server-confirm và bàn giao saved preview. Không tự publish hoặc dùng quyền DL01 lượt trước.
5. Founder manual DL02 và góp ý; nghiệm thu trước DL03.

Hoàn thành khi đỉnh/chân hai cột đúng hình học, cờ không lộ đáp án trước chọn, tất cả phần cột nhận tap, mobile vẫn dễ nhìn/chạm, hai lượt khác cặp, wrong/retry giữ đề và correct đủ thời gian hiểu. Source PASS không thay nghiệm thu Canvas/Admin.
