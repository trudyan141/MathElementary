# DL01 — Ván nào dài hơn? — Kế hoạch chi tiết để Founder review

Màn đầu của [Đỉnh Núi Đo Lường](measurement-mountain-founder-review-2026-10-09.md), giúp bé làm quen bằng một thao tác chạm. Bản này làm rõ DL01, không thay số trạm, thứ tự hoặc bốn trò mới MN01–MN04 đã có trong plan đảo. Quyền triển khai, tiến độ, ID/revision Admin, kiểm chứng và nghiệm thu chỉ ghi tại [nhật ký](../../CHANGELOG.md#measurement-mountain-plan-2026-10-09).

Môi trường không có công cụ Antigravity Interactive Artifact Plan native. Đây là tài liệu review tiếng Việt trong editor Codex, có thể góp ý theo heading/dòng; không giả lập RequestFeedback/UserFacing hoặc gọi Markdown là artifact native.

## 1. Bé giúp Alpaca Bông chuẩn bị ván

Alpaca là cư dân hỗ trợ của trạm này. Boss Gấu Tuyết dành riêng DL15; các trạm khác giữ NPC theo kịch bản riêng, không đồng loạt đổi sang Alpaca.

Alpaca Bông chuẩn bị sửa một chiếc cầu nhỏ. Trên bàn có **hai tấm ván cùng màu, cùng độ dày, cùng đầu trái**, nhưng dài khác nhau. Bé nghe hoặc đọc câu ngắn **“Con chọn ván dài hơn nhé!”**, rồi chạm trực tiếp một tấm ván. Không cần kéo, đếm, đọc số hay biết xăng-ti-mét ở màn này.

Ví dụ mở đầu: ván trên dài3đơn vị nội bộ, ván dưới dài6đơn vị. Các số này chỉ dùng dựng hình/chấm, **không hiện trên ván, thẻ đáp án hoặc bảng đề**. Mục tiêu là quan sát phần đầu bên phải nhô ra xa hơn khi hai đầu trái đã thẳng hàng.

Chọn đúng: hiện dóng hai đầu để bé hiểu vì sao, giữ đủ thời gian nhìn, rồi Alpaca nhận ván và đặt lên xe. Chọn nhầm: chỉ tấm vừa chạm nhún/rung nhẹ, Alpaca chờ bé thử lại; cả hai ván và vị trí đầu trái giữ nguyên. Không làm gãy ván, mất đồ hoặc trừ thời gian.

Mặc định hai lượt theo policy game thường hiện hành. Lượt tiếp đổi cặp chiều dài và có thể đảo ván dài lên trên; không giữ đáp án cố định ở hàng dưới. Sau đủ lượt, dùng màn kết quả chung. Trong boss, một nguồn DL01 chạy nhiệm vụ đã compile của nguồn đó, không tự nhân thành hai vòng boss.

## 2. Bố cục để bé hiểu ngay

[Concept DL01 V3](../../ui-mockups/phase3/measurement-mountain-dl01-concept-v3.png) minh họa sân xưởng, hai ván và Alpaca đứng cạnh xe trống; [prompt tạo/sửa](../../ui-mockups/phase3/measurement-mountain-dl01-concept-v3.prompt.md). Vùng trái dưới dành cho avatar động/Nene nên concept không bake hai nhân vật này. Đây chỉ là tham chiếu bố cục/mỹ thuật, không ảnh gameplay/gallery hoặc nguồn pixel runtime. Kích thước ván, căn đầu trái, vị trí Close và điểm nhận đồ phải dùng contract dưới đây; không lấy tỉ lệ xấp xỉ trong ảnh sinh làm dữ kiện toán.

Điểm nhìn chính là hai ván trên mặt bàn sáng màu. Nền là sân xưởng núi ngoài trời: cỏ mint, tuyết kem xa và nhà gỗ mật ong; đồ len/cờ chỉ ở rìa. Avatar đã chọn và Nene đứng bên trái; Alpaca và xe đứng phía phải, không che hai đầu ván. Không dùng nền bản đồ có đường/node làm sân gameplay.

| Vùng ở Canvas tham chiếu1920×1080 | Nội dung và điều cần giữ |
|---|---|
| Góc trái trên | Close theo safeX chuẩn/safeY110; không gắn vào bàn hoặc bảng đề |
| Phía trên giữa | Khung yêu cầu canonical và loa ngoài vùng chữ; câu ngắn, cỡ chữ nhất quán, không có nút Chơi thêm |
| Giữa màn | Bàn thấp có mặt trống; cùng đầu trái ván x480. Renderer đặt hàng đầu y430, hàng sau cách ít nhất175px và tăng theo vùng chạm thực tế sau FIT; bàn mở theo khoảng hai hàng, không đổi chiều dài ván |
| Bên trái dưới | Avatar đúng chosenAvatarId và Nene, ngoài vùng hit của ván |
| Bên phải dưới | Alpaca, xe có giá đỡ ván, khoảng trống cho animation nhận đồ; xe không chứa sẵn ván đáp án |
| Rìa/đằng xa | Hoa, cờ và phong cảnh nhỏ; không đặt vật dài thứ ba cạnh lựa chọn |

Các tọa độ là khung dựng đề xuất, không phải chứng nhận đã vừa mọi thiết bị. Bàn/board bám layout chung, không scale riêng từng ván khi đổi viewport. Tablet giữ FIT theo game; điện thoại ngang dùng logical viewport chung; dọc giữ trạng thái và rotate flow hiện có, không dựng màn chơi dọc mới.

Ván dày68px trong hệ tham chiếu, mỗi hàng có vùng nhận cao ít nhất160px và phủ toàn thân ván, đồng thời tính tối thiểu64×88px theo display ratio. Khoảng hàng lấy max(175,88/ratio+20) để hai vùng nhận không chồng nhau. Kiểm thêm kích thước chạm/độ đọc sau FIT trên thiết bị thật; số px Canvas tự nó không chứng minh dễ dùng. Caption DL01 dùng option chữ lớn của helper chung: tên32px, yêu cầu48px, wrap theo lòng giấy và tăng chiều cao khung; không thu nhỏ chữ khi dài.

Không thêm nút xác nhận: chạm ván là đáp án của nhiệm vụ đơn giản này. Chuột và cảm ứng cùng hành vi; không bắt hover, không làm sáng riêng đáp án trước khi bé chọn. Khi tự gợi ý được bật, chỉ nhắc lại yêu cầu hoặc làm rõ cả hai vùng tương tác; mặc định autoHints OFF, requirements ON, hai cài đặt độc lập. Tắt tiếng vẫn hiểu được bằng câu yêu cầu ngắn và hình rõ.

## 3. Hình học và lời giải nhìn thấy được

- Dùng chung x0 và unitPx cho cả hai ván; đầu phải = x0 + chiều dài × unitPx. Ví dụ unitPx72 cho miền2–10 thì ván dài nhất720px, vẫn nằm trong mặt bàn. Cap trái/phải có anchors tại mép gỗ thật, không tính bóng/alpha làm chiều dài.
- Hai ván cùng vật liệu, bề dày, perspective và hướng ngang; không tạo phối cảnh chéo khiến ván xa bị thu nhỏ. Thân ván repeat/nine-slice có cap cố định, không kéo bè thớ gỗ/đầu ván hoặc dùng que legacy bị stretch làm production.
- Dữ kiện nội bộ là đơn vị tỉ lệ để dựng hình, không ghi “cm” và không diễn giải pixels thành kích thước thật. Không có thước/vạch chia ở DL01.
- Khi pressed/sai, phản hồi ở bóng hoặc trục dọc; giữ chiều dài và đầu trái. Không lắc ngang hoặc scaleX khiến mốc so sánh thay đổi trong lúc bé nhìn.
- Chỉ sau đáp án đúng mới hiện dóng mốc trái và hai endpoint bên phải; có thể tô nhẹ phần nhô ra của ván dài. Không vẽ số đo, dấu > hoặc một thước tự đọc hộ bé.
- Giữ hình so sánh đã xác nhận khoảng700ms trước nhận đồ. Nếu ván rời bàn, silhouette giải thích mờ có thể ở lại cùng vị trí trong feedback, không nhận input và không thành lựa chọn thứ ba.

Ván lên xe vẫn giữ độ dài đã nhìn, không thu nhỏ riêng để vừa thùng. Xe có **giá đỡ ván ngang**, cho phép hai đầu ván nhô ra tự nhiên. Với giá tâm x1510 và ván tối đa720px, hai đầu ở x1150–1870, chừa mép phải50px ở khung tham chiếu. Sau art review phải kiểm lại cargo plane, tay Alpaca và layer thực; nếu không vừa thì đổi vị trí/kích thước giá đỡ, không sửa tỉ lệ ván hoặc cho vật xuyên NPC.

## 4. Kịch bản trạng thái và animation

| Trạng thái / trigger | Bé nhìn thấy và thao tác | Kết thúc / trường hợp gián đoạn |
|---|---|---|
| Tải đúng revision và asset | Shared loading; thiếu file có thử lại/quay lại hữu hạn | Không dựng ván bằng placeholder sai context rồi cho bé chơi |
| Ready | Hai ván nằm yên, Alpaca nhìn bàn; bé chạm ván | Voice/idle loop không khóa input; mỗi pointer chỉ gửi một đáp án |
| Chạm | Nhún dọc/bóng khoảng100–140ms, chiều dài không đổi | Trạng thái chấm khóa thao tác trùng trong khoảng hữu hạn |
| Chọn nhầm | Rung dọc dịu ±4px khoảng240ms, lời “Con thử lại nhé” | Giữ cặp ván/vị trí/thứ tự, trả input; không lộ mốc ván đúng hoặc tự chọn hộ |
| Chọn đúng | Dóng đầu/cuối xuất hiện khoảng180ms, chime đúng một lần; giữ hình so sánh khoảng700ms | Chưa chuyển lượt hoặc nhấc ván trước khi bé nhìn lời giải |
| Nhận đồ | Alpaca đổi frame đưa tay/đỡ/đặt, ván đi theo điểm tay tới giá đỡ xe trong khoảng450–650ms | Frame và prop neo cùng geometry; không rung pose idle rồi gọi là bê ván; không cần thêm walk ở màn này |
| Đặt xong | Ván nằm đúng trên giá, Alpaca gật/nhún vui; hold khoảng450ms | Feedback completion gọi đúng một lần rồi giao lượt cho session chung |
| Reduced motion | Không rung/bay, chốt lần lượt trạng thái dóng và ván trên giá | Vẫn giữ thời gian nhìn kết quả; không chuyển câu ngay hoặc gọi completion hai lần |
| Pause/resize/rotate | Dừng thao tác, giữ đáp án/cặp ván và phase nhận đồ; reflow theo cùng board transform | Resume đúng phase hoặc chốt trạng thái cuối an toàn, không mất/nhân đôi ván; pointer cũ không phát đáp án |
| Close/shutdown | Trở lại luồng chung, hủy các callback/tween/timer/listener của màn | Callback cũ không dựng lượt mới hoặc gửi chấm/thưởng sau khi scene đã rời |

Các thời gian là mục tiêu cảm giác, không thay completion callback/deadline của feedback gate chung. Idle breathing đứng ngoài gate. Âm thanh tôn trọng mute và không là điều kiện kết thúc. Mini game chỉ gửi kết quả, không tự cấp tiền/sao hoặc mở đảo.

## 5. Asset cần làm cho đúng cảnh

Căn cứ gồm shared registry, kho Phase1/Phase3, source I2 và artwork Alpaca canonical/que đo legacy. Alpaca hiện có là front idle, tay thả; que legacy có đầu bo tròn như thanh đếm, không có cap/anchor dùng cho ván xưởng. Reuse identity và UI, không ép hai file đó thành action bê ván hoặc bộ ván cầu.

| Family / ID dự kiến | Reuse hay tạo mới | Tiêu chí / consumer sau này |
|---|---|---|
| UI, avatar, Nene, voice/feedback | Reuse canonical đang dùng | Avatar lấy động; không bake actor/UI vào nền hoặc thay Bo cho tất cả hồ sơ |
| npc_mountain_alpaca | Reuse identity/idle canonical | Giữ mặt, tai dài, lông kem xoăn và khăn tím nhạt; không regenerate thành nhân vật khác |
| mountain_workshop_bg | Tạo nền gameplay mới, thuộc family đã planned | Sân xưởng có trung tâm trống; không bake bàn, xe, NPC, ván, số hoặc UI. Dùng tiếp DL03/04/05/11 nếu đúng camera |
| mountain_worktable | Bàn thấp gỗ mật ong, mặt trống/mép trước rõ, canonical content frame | Bàn đủ hai hàng ván; ván DL01 nằm trên mặt và bay khỏi bàn, không cần lớp che riêng. Kẹp/layer cắt chỉ thêm ở MN01 khi có consumer |
| mountain_plank | Tạo family cap trái/body/cap phải + anchors | Cùng bề dày/chất liệu ở mọi độ dài; DL01/04/10/11/12/13 và MN04; không tạo bảy hình ván khác phong cách |
| mountain_wool_cart | Xe trống có thân/giá đỡ ngang/bánh, cargo anchor trên đỉnh giá | DL01 ván nằm trên giá mở, không có vành che endpoints; cargo len/lớp trước và action bánh cho MN04 chỉ thêm theo consumer. Xe vườn cây cũ khác cargo plane, không tự reuse |
| npc_mountain_alpaca_actions | Tạo action đỡ/đặt ván theo model canonical | Cùng baseline/pivot, tay có anchor đo được, frame thật cùng tỷ lệ. Chưa cần bộ walk4–6frame cho DL01 |

Canonical IDs của DL01 nằm trong family `measurement_mountain_workshop` tại shared registry, phase manifest chỉ tham chiếu; mỗi file có prompt/provenance. Production art generate độc lập bằng AI; Chibi Storybook matte, viền #5C3D2E, alpha cho props/actors. Mockup chỉ tham khảo bố cục, không cấp pixel runtime. Ván dùng left/body/right texture frames từ **production asset chuyên dụng**, thân repeat và cap cùng scale, tuyệt đối không từ mockup. Alpaca action dùng hai frame receive/place cùng canvas/pivot và support anchors, không dùng nguyên sheet làm sprite. Trạng thái art/Canvas QA chỉ tra nhật ký.

Không làm thước, tời, giỏ dâu, kéo, cầu hoặc Gấu clap ở bước DL01. Chỉ dựng đủ family đang có consumer trên màn này; đồ cho MN01–MN04 vẫn làm theo thứ tự plan đảo.

## 6. Mẫu Admin và dữ kiện mặc định

Trong Kho game, mẫu phải có tên dễ hiểu **“Ván nào dài hơn?”**, nằm nhóm Đo lường, lớp1/vùng Núi. Đây là chế độ so trực quan của họ đo, **không tính thay cho bốn trò mới MN01–MN04** và không dùng mẫu cân số lượng. Preview nháp, saved preview, client và boss dùng cùng renderer.

| Trường người quản trị nhìn thấy | Default / cách kiểm |
|---|---|
| Cách chơi | Chọn ván dài hơn; trục ngang, hai vật, không có lựa chọn đọc số/cm ở mẫu DL01 |
| Chiều dài ván A / B | 3 / 6 đơn vị hình; giải thích đây là tỉ lệ dựng hình, không nhãn hiện cho bé |
| Vị trí hai ván | A trên/B dưới ở default; tùy chọn đảo theo seed. Xem trước luôn tái lập đúng lựa chọn |
| Miền luyện tập | 2–10, chênh ít nhất2; từ chối bằng nhau, ngoài miền hoặc miền không có cặp hợp lệ |
| Bối cảnh | Xưởng Núi/ván/xe canonical allowlist, không ô nhập URL hoặc key tự do |
| Lượt chơi và campaign | Dùng policy chung hai lượt/game thường, metadata kỹ năng và campaign hiện hành; không tạo quyền riêng theo đảo |
| Nội dung hướng dẫn | Câu ngắn “Con chọn ván dài hơn nhé!”; text và voice cùng nghĩa |

Tạo/Sửa/OCR review đều phải chọn và roundtrip đúng mẫu/version/config. OCR không tự đo chiều dài từ ảnh phối cảnh: thiếu dữ kiện hoặc chưa rõ cách chơi thì yêu cầu bổ sung trên form. Không tự đánh dấu nguồn SGK verified; trích nguồn cụ thể chỉ khi đã đối chiếu được.

Luồng bàn giao: đăng ký profile/default/form/compiler/renderer → mẫu chọn được trong Admin → lưu instance DL01 thành immutable revision → saved preview → Founder manual → publish revision/placement theo phạm vi được duyệt. ID/revision/placement thật ghi nhật ký, không dùng DL01 như ID đã tồn tại trong DB. Soạn game ở vùng inactive phải theo authoring workflow chung, không bật release để chữa lỗi form chọn vùng.

## 7. Ghi chú triển khai để AI/code không làm lệch plan

Schema opt-in DL01 dưới đây là contract dùng chung cho builder/compiler/renderer và replay; không phải instance hoặc revision Admin. Khả năng sử dụng thực tế, ID/revision, preview và publish theo nhật ký.

```json
{
  "schemaVersion": 1,
  "profile": "mountain-plank-compare",
  "mountainVersion": 1,
  "mode": "visual_compare",
  "axis": "horizontal",
  "comparison": "longer",
  "lengths": [3, 6],
  "rowOrder": "a_first",
  "practiceRange": {"min": 2, "max": 10, "minGap": 2}
}
```

- mechanicType giữ `measure_length`, renderer host03I. Profile mới phải đăng ký công khai; dispatcher xử lý version opt-in trước validator legacy. Không sửa nghĩa I1/I2/I3 hoặc thêm trường không có tác dụng chỉ để form trông đủ.
- Compiler chỉ nhận đúng hai chiều dài nguyên khác nhau, đúng trục/mục tiêu của mẫu; compile một nhiệm vụ, expected là chiều dài lớn hơn. Bé chạm object thì adapter gửi logical length của object, không gửi vị trí hàng. Số chỉ ở dữ liệu/chấm; không gọi numberDisplay/choose số của I2 legacy trong chế độ này.
- Source: `mountain-games.ts` giữ schema/default/validator và miền cặp; dispatcher `phase3-games.ts` xử lý opt-in trước legacy. `mountainPlankGame.ts` là renderer chung preview/client/boss, không gọi numberDisplay hoặc nhánh I2 có số/thanh stretch.
- Hitbox ván phải nhận toàn bộ gỗ từ đầu trái đến đầu phải và cả hai mép trên/dưới. Phaser Container cộng displayOrigin khi hit-test; rectangle input dùng `(woodWidth/2, 0, hitWidth, hitHeight)` để vùng thực tế nằm từ `−padding` đến `woodWidth+padding`, giữa hàng ván. Kiểm bằng InputManager/Rectangle.Contains của Phaser pinned, không chỉ gọi pointer handler; padding touch hai hàng không chồng nhau và press dọc4px vẫn nhận nhả chuột.
- Replay exact space mặc định có28cặp không thứ tự: 2≤a<b≤10, b−a≥2. Đảo hàng chỉ là presentation, không được tính thành bài toán mới để chống trùng. Seed/revision pin cùng session; retry tái lập nguyên cặp/hàng, practice không cấp thưởng. Miền tùy chỉnh được kiểm hữu hạn; hết miền/unknown mechanic fallback an toàn theo engine chung, không throw làm đơ Canvas.
- Boss nhận một response cuối và toàn feedback của nhiệm vụ. Chỉ vào pool khi compiler/proof/parser/practice descriptor hỗ trợ cùng payload; không cắt action nhận đồ hoặc bỏ qua version để ép đủ10nguồn.
- Các consumer cần nối: profile/default → builder fields/extract/OCR → compiler/validator → practice-space/generator → shared preview/client renderer → boss proof → gallery fingerprint/default capture. ID/blueprint instance vẫn do Admin tạo, không source catalog riêng.

## 8. Thứ tự làm và tiêu chí bàn giao

1. **Thiết kế DL01:** chốt bố cục hai hàng/câu hướng dẫn/nhận ván trên xe; chỉ điều chỉnh các mục Founder góp ý. Native công cụ review không có thì giữ cùng tài liệu Markdown này.
2. **Art màn này:** kiểm kho một lần nữa theo consumer; tạo concept/layout nếu cần review hình, sau đó generate các gap production độc lập. Kiểm endpoints/alpha/cargo plane/action tay Alpaca trên default và ván dài nhất; không làm art cả đảo.
3. **Một lát cắt hoàn chỉnh:** nối schema/default/form/OCR/compiler/replay/renderer/boss adapter và mẫu Admin. Source tests phù hợp, không browser tự test hoặc đọc ENV.
4. **Lưu và review Admin:** tạo immutable draft theo quy trình Admin, cho Founder saved preview đúng revision. Vùng biên soạn và phát hành tách biệt; không tự ghi DB, publish game/map hoặc placement chỉ từ source PASS.
5. **Gallery:** invalidate ảnh theo visual revision và blueprint; dùng batch/per-card action đã có để chụp gameplay default thật, tự lưu/server-confirm. Không dùng concept hoặc ảnh crop làm card. Chưa có quyền thao tác browser thì ghi actual capture/QA pending.
6. **Nghiệm thu DL01 rồi DL02:** kiểm cả mouse/touch, điện thoại ngang/tablet/desktop, dọc/resize/pause giữa feedback, muted/reduced motion. G1 Canvas acceptance và quyền thao tác Admin/browser giữ riêng; tiếp kế hoạch DL01 không tự thành bằng chứng đã test map.

| Kiểm | Điều kiện hoàn thành |
|---|---|
| Tính dễ hiểu | Hai ván cùng đầu trái/chất liệu, không số đo trước đáp án; bé nhận ra vùng chạm mà không phải đọc đoạn dài |
| Default và miền | 3/6 đúng hình/chấm; A dài hơn/B dài hơn, 2/4 và 8/10 vẫn rõ; bằng nhau/ngoài miền bị từ chối |
| Sai/đúng | Sai giữ dữ kiện, đúng hiện lời giải trước nhận đồ; double tap không chấm hoặc chuyển lượt hai lần |
| Art/layer | Ván không méo/thu nhỏ, tay Alpaca đúng điểm cầm, giá đỡ đủ, không xuyên NPC hoặc tràn viewport |
| Session | Hai lượt thường khác cặp hợp lệ; retry giữ đúng revision/seed; practice/boss không cấp thưởng con |
| Gián đoạn | Pause/resize/close/reduced motion có kết thúc hữu hạn, không clone/mất ván hoặc callback sau shutdown |
| Admin/parity | Mẫu chọn được; Tạo/Sửa/OCR extract giữ config; draft/saved/client/boss cùng runtime và payload |
| Hồi quy | I1/I2/I3 và nội dung Rừng/Làng/Sông/City giữ nguyên nghĩa; không chuyển legacy sang mode Núi tự động |
| Evidence | ID/revision/placement, checks và actual gallery/Founder QA ghi đúng mức ở nhật ký; source PASS không thành nghiệm thu Canvas |

## 9. Góp ý tập trung cho Founder

Phương án mặc định là **hai ván nằm trên bàn, chạm một lần, Alpaca đặt ván đúng lên xe có giá đỡ**. Founder có thể góp ý mức nổi của ván, vẻ dễ thương của sân xưởng hoặc cách Alpaca nhận đồ; không cần duyệt lại15trạm, bốn trò mới, Admin-first hoặc quy chuẩn nhân vật. Nếu đổi cách nhận đồ thì chỉ sửa storyboard/cargo/action liên quan, giữ nguyên luật so độ dài, replay và các màn khác.
