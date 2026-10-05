# Làng Phép Cộng — đề xuất làm lại gameplay để Founder duyệt

Lịch sử triển khai/kiểm chứng xem [Nhật ký dự án](../../CHANGELOG.md); không append log vào đặc tả này.

**Phần phương án 12/19 trạm bên dưới là lịch sử.** Số 15 ở phần nguồn chuẩn cũng là snapshot Founder từng xác nhận sau thêm/bỏ game. Admin còn có thể thêm/xóa/ẩn/publish; cần số/thứ tự hiện tại phải kiểm database hoặc Admin/API live theo [quy trình](../../documentation-policy.md#dữ-liệu-admin-động-và-số-trạm), không lấy bảng này làm catalog hiện hành.

## 1. Điều Founder vừa chốt và phương án đề nghị

**Toàn bộ mini game Rừng Số Học được giữ.** Hai màn giỏ táo và tặng cà rốt là chuẩn tham khảo về cách biến phép tính thành hành động: bé nhìn thấy số lượng, tự di chuyển đồ vật, thấy thay đổi và nhận phản ứng của nhân vật. Không bỏ game Rừng, không thay nội dung hay hình ảnh Rừng bằng mẫu mới của Làng Cộng.

Đề nghị **rút Làng Phép Cộng từ 19 xuống 12 trạm: 11 trạm thường + 1 boss**, dùng 7 kiểu tương tác. Bảy trạm lặp được gộp khỏi tuyến chính; bài toán phù hợp được giữ làm biến thể. Mỗi trạm phải có nhiệm vụ trong câu chuyện, vật thể thao tác được và kết quả làm thay đổi cảnh. Số trạm mới là đề xuất để Founder duyệt, chưa phải thay đổi catalog.

Câu chuyện xuyên đảo: **bé và Nene giúp dân làng thu hoạch, mang quả về chợ và chuẩn bị tiệc vườn cho Sư Tử Vàng**. Độ khó đi từ cộng trong 10 → tổng đến 20 → hai lần thêm. Phép tính vẫn hiện ngắn gọn để bé liên hệ ký hiệu với hành động; đồ vật và nhân vật chiếm phần chính của màn hình.

## 2. Source hiện đang làm gì và vì sao chơi lặp

### Cách tra mã trong thư viện Admin

**Mã mẫu mini game** là loại trò chơi dùng để tạo nhiều bài, ví dụ **A02 — Nhảy tiến trên tia số**. **Mã màn** là một bài cụ thể nằm trên đảo, ví dụ **nf_008 — Bước Nhảy Trên Phiến Đá Sỏi** trong Rừng Số Học. Hai mã này không cùng nghĩa: màn `nf_008` hiện dùng mẫu **number-line — Tìm số còn thiếu**, không dùng A02. Plan đề nghị A02 học cách minh họa bằng đá/nhảy của màn đó.

Trong Admin → Xem thư viện, mỗi thẻ có “Mã mẫu”, tên trò và mã màn gốc liên quan. Gõ `A02` để tìm mẫu nhảy cộng; gõ `nf_008` để tìm mẫu phiến đá hiện có ở Rừng; gõ `av_001` để tìm mẫu đang được trạm đó sử dụng. Mapping là catalog hiện hành, chưa áp dụng phương án 12 trạm đang chờ duyệt.

| Mã dùng trong plan | Tên hiển thị / cách tìm trong thư viện |
|---|---|
| A02 | Nhảy tiến trên tia số — mẫu cộng bước tiến cần làm lại. |
| A03 | Phép cộng thiếu số — mẫu cần thêm đồ vật và kéo thẻ vào ô. |
| A04 | Chọn phép tính đúng — mẫu hiện hành để đối chiếu với ghép tranh. |
| A05 | So sánh hai phép tính — mẫu cần minh họa bằng cân/giỏ. |
| A06 | Cộng qua hai bước — mẫu cần hai đợt nhận đồ vật. |
| nf_005 | Gộp Quả Vào Giỏ Thần Kỳ — mẫu `addition`, Kéo thả — phép cộng. |
| nf_006 | Chia Sẻ Cà Rốt Cho Thỏ Trắng — mẫu `subtraction`, Kéo thả — phép trừ. |
| nf_008 | Bước Nhảy Trên Phiến Đá Sỏi — mẫu `number-line`, Tìm số còn thiếu. |
| nf_015 | Chuyến Thư Của Chim Sẻ — mẫu `match-groups`, Nối nhóm với số. |
| nf_016 | Bếp Bánh Của Thỏ Trắng — mẫu `picture-sums`, Nối tổng bằng hình. |
| av_001 | Nhảy qua lối mòn — một màn Làng Phép Cộng hiện dùng mẫu A02. |

Kiểm tra trực tiếp `addition-island.ts`, compiler `phase3-games.ts`, renderer `Phase3GamesScene.ts` và tài liệu bàn giao hiện hành:

| Trạm hiện có | Mini game thực tế | Cách dựng hiện nay | Vấn đề cần sửa |
|---|---|---|---|
| `av_001–004` | A02 — nhảy tiến, `jump_add` | Bốn trạm liên tiếp cùng dãy ô số; bấm nút nhảy từng bước rồi chọn kết quả. | Bước nhảy chưa có mục đích trong cảnh; ô gỗ giống bảng số, ít tương tác với địa hình. |
| `av_005–008` | A03 — cộng thiếu số, `missing_add` | Phép tính với ô trống và các nút đáp án. | Tên nói giỏ quả nhưng không có hoạt động với giỏ; ô trống không nhận kéo thả. Đây là nhóm trong ảnh Founder gửi. |
| `av_009–011` | A04 — chọn phép tính, `expression_add` | Có táo minh họa tĩnh trong hai panel Trước/Sau rồi chọn biểu thức. | Đã có hình táo nhưng chưa thành câu chuyện hay diễn hoạt thêm quả; ba trạm cùng cách chơi. |
| `av_012–014` | A05 — so hai phép cộng, `compare_expression` | Hai phép tính, ô trống và ba dấu. | Không có giỏ/cân thể hiện hai nhóm; bé nhìn ký hiệu là chính. |
| `av_015–018` | A06 — cộng hai bước, `two_add` | Hai câu phép tính nối tiếp, vẫn dùng bố cục chung. | Có tăng số bước toán nhưng cảnh không kể được hai lần thêm; bốn trạm liền nhau rất giống nhau. |
| `av_019` | BossRun Sư Tử Vàng | Chọn 10 level khác ID từ 18 trạm trước. | Khác ID chưa có nghĩa khác trải nghiệm: boss vẫn lặp lại 5 dạng trên. |

**19 placement không tương đương 19 mini game khác nhau.** Catalog Admin hiện ghi 49 lựa chọn, gồm preset/mode/profile; Làng Cộng chỉ chọn 5 profile A02–A06, phần thường đều vào renderer `03EPlus`. Không phải cả 49 lựa chọn đều phù hợp học phép cộng, nhưng source đã có những cơ chế hữu ích ở Rừng mà mapping này chưa tận dụng.

Các nguyên nhân cụ thể:

- Đáp án số được compiler tạo theo `[n-1, n, n+1]`; renderer vẽ nguyên thứ tự. Khi đủ ba lựa chọn, đáp án đúng ở giữa. A04 đặt biểu thức đúng đầu danh sách, nên vị trí đúng cũng cố định. Dấu so sánh có thứ tự cố định nhưng đáp án tùy đề, không kết luận mọi câu đều cùng một ô.
- Dãy trạm được xếp theo nhóm profile liên tục 4/4/3/3/4. Đổi tên hoặc đổi số chưa đủ tạo trải nghiệm mới.
- Nền vườn làng đang dùng cho map lẫn gameplay. Đó là phong cảnh xa; thiếu đạo cụ tiền cảnh để bé thao tác nên phép tính chiếm sân khấu.
- Replay `task_variant` hiện sinh số cộng đầu 1–5, số thêm 1–4, số thứ ba 0–3; bài một bước dễ bị quay về tổng tối đa 9 dù mẫu trạm đã tới 13 hoặc 15. Cần miền số riêng theo trạm để chơi lại vẫn giữ độ khó.
- Bài so sánh hiện dùng hai vế `a+b` và `b+c`; bản mới cần mô tả rõ từng nhóm đồ vật ở cả hai vế, tránh vẽ đạo cụ không khớp phép tính.

## 3. Map hiện tại và cách tổ chức lại

Hiện overview đặt Rừng Số Học rồi Làng Phép Cộng ở hàng trên. Làng Cộng mở sau đủ 18 placement Rừng, hoặc qua quyền vượt cấp của cha mẹ. Chạm đảo vào đường đi riêng; đường đi hiện dựng 19 node theo thứ tự dữ liệu, dùng nền vườn làng lặp ngang, recycling panel và culling node. Đây là cách tổ chức source hiện có, chưa phải xác nhận chất lượng hiển thị trên mọi thiết bị.

Tuyến đề xuất 12 trạm chia ba khu cảnh nối nhau:

| Đoạn đường | Trạm mới | Cảnh và dấu hiệu tiến triển |
|---|---|---|
| Bìa làng và vườn quả | 1–4 | Suối nhỏ, đá bước chân, bụi quả mọng, giỏ của thỏ và bàn bánh. Hoàn thành từng việc mới có giỏ thu hoạch/đồ chuẩn bị bên đường. |
| Chợ vườn | 5–8 | Bàn giao giỏ, cân chợ và quầy táo. Đạo cụ giúp phân biệt các trạm, không chỉ thay tên trên cùng đĩa gỗ trống. |
| Đường tới tiệc | 9–12 | Xe chở quả, hai điểm nhận thêm, bàn picnic và cổng tiệc Sư Tử Vàng. Kết thúc có cảnh dân làng cùng vui. |

Giữ nền đường đi seamless theo chiều ngang và đúng tỉ lệ. Dùng 2–3 panel được tái sử dụng. Theo phản hồi Founder05/10, đường đi không thêm landmark/đạo cụ rổ, xe hay cổng tiệc lên nền map. Không kéo dài một ảnh cho cả đường đi, không tạo 12 nền riêng. Gameplay dùng ba bối cảnh gần tương ứng: bờ suối/vườn, quầy chợ, sân tiệc. Nếu nền hiện có không đủ khoảng trống hoặc sai góc nhìn, tạo variant đúng bối cảnh.

Theo phản hồi Founder05/10, node dùng đĩa gỗ và số cùng kiểu Rừng Số Học, giữ lock/star/boss marker chuẩn; bỏ toàn bộ hình đại diện hoạt động gắn thêm. Chỉ một cặp avatar đã chọn + Nene di chuyển tới node; không đặt thêm một cặp trên mọi trạm. Giữ nút đóng góc trên trái theo tọa độ chuẩn, không bị cảnh hoặc HUD đẩy ra ngoài màn.

## 4. Đối chiếu đủ 19 trạm cũ

Số thứ tự hiển thị mới khác ID lưu dữ liệu. Các ID dưới đây giúp truy lại nguồn; bản nội dung làm lại cần revision mới, không ghi đè bài đã nằm trong lịch sử.

| ID cũ và tên hiện hành | Đề nghị xử lý | Vị trí/nội dung mới |
|---|---|---|
| `av_001` Nhảy qua lối mòn | Làm lại A02 bằng địa hình đá và thao tác đặt đá. | Trạm 1 — Qua suối tới vườn. |
| `av_002` Bước tới vườn dâu | Chuyển sang kéo quả vào giỏ theo mẫu tốt của Rừng. | Trạm 2 — Thu hoạch quả mọng. |
| `av_003` Qua cầu quả táo | Gộp khỏi tuyến chính vì lặp nhảy. | Giữ ý tưởng/đề phù hợp trong biến thể nhảy, không thêm một trạm chỉ đổi số. |
| `av_004` Tới cổng làng | Gộp khỏi tuyến chính. | Cổng là cảnh chuyển khu; bài 9+4 dành cho biến thể mức đến 20, không trộn vào trạm nhập môn. |
| `av_005` Đếm giỏ quả | Làm lại đầy đủ giỏ và thao tác thêm số lượng thiếu. | Trạm 3 — Giỏ quà của thỏ. |
| `av_006` Tìm số còn thiếu | Gộp với trạm 3. | Biến thể thiếu số hạng, cùng mục tiêu đã được minh họa. |
| `av_007` Giúp bạn sóc nhặt quả | Gộp khỏi tuyến chính. | Bài lớn hơn 10 chuyển sang kho biến thể đúng mức của trạm 7–8. |
| `av_008` Lấp đầy giỏ mây | Làm lại kéo quả, khay nhóm mười. | Trạm 7 — Chuyến táo về chợ. |
| `av_009` Chọn phép tính đúng | Dùng cơ chế ghép tranh–phép cộng có sẵn làm nền. | Trạm 4 — Bàn bánh của thỏ. |
| `av_010` Gom quả vào rổ | Chuyển sang ghép giỏ với đơn hàng bằng hình. | Trạm 5 — Giao giỏ cho bạn. |
| `av_011` Quầy hàng tí hon | Gộp với trạm 4–5. | Thành biến thể quầy hàng, không giữ một bản A04 giống nhau. |
| `av_012` So hai giỏ quả | Dùng cân và hai nhóm quả thật. | Trạm 6 — Cân quả ở chợ. |
| `av_013` Giỏ nào nhiều hơn? | Gộp với trạm 6. | Biến thể lớn hơn/nhỏ hơn, không thêm node trùng. |
| `av_014` Cân bằng quầy hàng | Nâng thành chủ động thêm quả để cân bằng. | Trạm 8 — Giúp hai giỏ bằng nhau. |
| `av_015` Gom quả qua hai lượt | Làm lại thành hai chuyến quả vào cùng xe. | Trạm 9 — Xe quả nhận hai chuyến. |
| `av_016` Chuẩn bị tiệc làng | Hai lượt mang tới, giữ khay nhóm mười. | Trạm 10 — Trải khăn picnic. |
| `av_017` Giúp mèo con bán hàng | Gộp với trạm 9–11. | Giữ nhiệm vụ/nhân vật như biến thể nếu có art phù hợp; không sinh NPC chỉ để tăng số trạm. |
| `av_018` Bữa tiệc vườn quả | Hai lần cộng mức cao hơn, có hành động hoàn tất tiệc. | Trạm 11 — Quà cho Sư Tử Vàng. |
| `av_019` Thử thách Sư Tử Vàng | Giữ boss, đổi pool theo trạm mới. | Trạm 12 — Lễ hội vườn quả. |

Tổng đề nghị: giữ/làm lại 12 placement, gộp 7 placement (`003`, `004`, `006`, `007`, `011`, `013`, `017`). Nếu được duyệt, tổng phân bổ Phase 3 hiện ghi 111 sẽ giảm còn 104 khi các đảo khác giữ phân bổ; không bổ sung bảy trạm khác chỉ để bù chỉ tiêu. Số 104 cũng chưa được coi là đã chốt.

## 5. Thiết kế từng trạm để duyệt

Các ví dụ số bên dưới là mẫu minh họa chính xác về toán, không tuyên bố trùng trang SGK. Mỗi trạm chơi lại sẽ sinh đề khác trong cùng miền số và mục tiêu. Tất cả có avatar đúng hồ sơ, Nene, âm hiệu theo vật liệu và trạng thái thử lại nhẹ nhàng.

### Trạm 1 — Qua suối tới vườn (`av_001`)

- **Mini game:** mẫu **A02 — Nhảy tiến trên tia số** làm lại theo cảm giác của **nf_008 — Bước Nhảy Trên Phiến Đá Sỏi** ở Rừng (mẫu **number-line — Tìm số còn thiếu**). Giữ cơ chế cộng bước tiến của A02, không đổi game Rừng.
- **Câu chuyện và thao tác:** bé đang ở đá số 2, cần tiến 3 bước để tới bờ kia. Theo phản hồi Founder 05/10/2026, bỏ chiếc rổ trang trí cạnh bệ cuối. Ba phiến đá đáp án 4/5/6 nằm ở bờ, vị trí được xáo. Bé kéo phiến đá mình chọn vào chỗ đá cuối đang thiếu. Có phương án chạm chọn rồi chạm đích cho bé khó kéo.
- **Flow:** nhìn suối và điểm xuất phát → nghe “Từ số 2, tiến 3 bước nhé” → đặt đá → đúng thì bé và Nene nhảy theo ba cung lên đá 3, 4, 5 để tới bờ kia; phép tính ngắn hoàn tất sau hành động. Không cho nhân vật nhảy sẵn đến kết quả rồi mới hỏi.
- **Assets:** reuse `number_stone` các trạng thái idle/land/settled, chữ số rời, avatar/Nene. Suối/đất vườn phải cùng góc nhìn; dùng `forest_stream` chỉ nếu ghép vào cảnh hợp lý, nếu không tạo đoạn suối vườn riêng.
- **Animation/âm:** chuẩn bị bật chân → bay → đáp, đá nén nhẹ, gợn nước riêng ở chân đá, tiếng bước đá mềm. Sai thì đá về khay, nhân vật vẫn ở điểm an toàn. Mức đầu tổng ≤10; biến thể đến 20 chỉ thuộc mức luyện nâng cao rõ ràng.

### Trạm 2 — Thu hoạch quả mọng (`av_002`)

- **Mini game:** kéo gộp vật thể, kế thừa hành vi `drag_drop` của `nf_005`.
- **Câu chuyện và thao tác:** Nene đã có 4 quả trong giỏ, nhờ bé mang thêm 3 quả từ tấm khăn bên bụi cây. Bé kéo từng quả vào toàn vùng giỏ, rồi kéo thẻ tổng vào bảng nhỏ gắn ở giỏ.
- **Flow:** hai nhóm nhìn rõ → thêm từng quả → đếm lại → điền tổng → Nene mang giỏ tới lối chợ. Không hiện số tổng tự chạy trong lúc còn hỏi bé.
- **Assets:** `berry`, `wicker_basket`, bóng quả, khăn thu hoạch/bụi vườn cùng perspective. Chỉ sinh khăn/bụi mới nếu kho không có vật thể phù hợp.
- **Animation/âm:** quả nâng theo tay, bóng ở dưới, snap vào chỗ trống nhìn thấy, giỏ nhún lúc nhận; Nene ôm/vẫy cạnh giỏ sau khi trả lời đúng. Kéo ra ngoài vùng không tính là sai toán. Mẫu 4+3=7, tổng trong 10.

### Trạm 3 — Giỏ quà của thỏ (`av_005`, gộp `av_006`)

- **Mini game:** A03 thiếu số hạng. Founder 05/10/2026 đổi minh họa sang cùng một rổ trước/sau, rồi bé kéo thẻ số vào ô thiếu.
- **Câu chuyện và thao tác:** cùng một rổ ban đầu có 3 táo bên trái; sau khoảng dừng để quan sát, rổ chuyển sang bên phải và thêm từng táo thành 4 rồi 5. Không hiện rổ kết quả thứ hai hoặc khay quả gây nhầm. Bé đếm số quả vừa tăng và kéo thẻ số 2 vào ô “phần thêm” của `3 + □ = 5`. Chạm rổ để xem lại.
- **Flow:** quan sát lượng ban đầu → cùng rổ thay đổi số lượng → điền số đã thêm. Sai giữ trạng thái cuối để đếm, không bắt kéo thêm quả mới mở đáp án; có thể xem lại diễn biến.
- **Assets:** `tree_apple` (asset này là một quả táo), `wicker_basket`, `white_rabbit_npc`, thẻ số/ô nhận canonical; đơn hàng hình giỏ không bake sẵn số vào PNG.
- **Animation/âm:** giữ rổ ban đầu khoảng 1 giây, di chuyển 600ms, thêm từng táo 350ms kèm tiếng pop; dùng cùng sprite rổ xuyên suốt. Reduced motion hiện trạng thái cuối và cho trả lời ngay. Mẫu 3+2=5 rồi 5+4=9; tổng ≤10.

### Trạm 4 — Bàn bánh của thỏ (`av_009`)

- **Mini game:** ghép tranh–phép cộng, tham khảo `match_picture_sum` ở `nf_016`; thay A04 chung chung bằng cảnh có hai đợt đặt bánh.
- **Câu chuyện và thao tác:** thỏ có khay 2 bánh và đem thêm khay 3 bánh. Bé kéo một thẻ phép cộng trong ba thẻ đã xáo vào bảng công thức bên bàn.
- **Flow:** hai nhóm được đặt lên bàn và giữ khoảng cách đếm rõ → bé chọn phép cộng mô tả hai nhóm → bánh được gom vào hộp picnic sau câu đúng.
- **Assets:** reuse props đúng vai trò của bếp bánh nếu đã có; kiểm registry trước khi chọn. Khay/hộp bánh thiếu phải tạo mới. Dùng số và dấu rời trên thẻ gỗ.
- **Animation/âm:** thỏ bưng/đặt khay bằng pose phù hợp, bánh nảy nhẹ khi đặt, hộp nhận bánh và đóng nắp sau đúng. Không dùng nhân vật idle trượt ngang giả bưng đồ. Sai giữ cả hai nhóm và cho thử lại. Mẫu 2+3, tổng ≤10; đáp án không có hai biểu thức cùng được xem là đúng theo câu hỏi.

### Trạm 5 — Giao giỏ cho bạn (`av_010`)

- **Mini game:** ghép nhóm theo tinh thần `match_groups` ở `nf_015`, bổ sung cặp nhóm cộng cho đơn hàng; đây là biến thể cần code/validator, không giả định renderer cũ đã hỗ trợ ngay.
- **Câu chuyện và thao tác:** hai bạn chờ hai đơn hàng bằng hình: một đơn 2+4 quả, một đơn 3+4 quả. Hai giỏ thành phẩm chứa 6 và 7 quả. Bé kéo từng giỏ đến đúng tấm khăn nhận hàng.
- **Flow:** xem từng đơn đầy đủ `a + b = ?` → quan sát giỏ thật → giao từng giỏ → phép toán hiện `a + b = tổng`; rổ mờ dần biến mất, táo hạ xuống mặt khay và giữ tại đó → người nhận vui khi cả hai đúng. Founder bổ sung 05/10/2026. Giỏ và người nhận đổi vị trí giữa lượt; không luôn ghép thẳng hàng.
- **Assets:** giỏ/fruit token/nhân vật canonical đã phù hợp cảnh, khăn nhận hàng, bảng đơn hàng hình. Giữ 2 đơn ở điện thoại; chỉ tăng lên 3 khi bố cục vẫn đếm được.
- **Animation/âm:** giỏ nâng có bóng, khăn nhún khi nhận, bạn nhận gật đầu/vẫy; sai thì giỏ quay về, đơn đã đúng còn nguyên. Mức tổng ≤10. Không gắn sẵn số tổng trên giỏ nếu nhiệm vụ cần bé tính/đếm.

### Trạm 6 — Cân quả ở chợ (`av_012`, gộp `av_013`)

- **Mini game:** A05 so tổng, dùng minh họa cân của `compare_balance` ở `nf_004/nf_007`.
- **Câu chuyện và thao tác:** mỗi bên cân có hai cụm cùng loại quả, trái 2+3, phải 4+2. Bé kéo dấu vào giá gỗ giữa hai bên sau khi quan sát.
- **Flow:** hai bên được đặt quả → bé tính/đếm → đặt dấu → cân mới nghiêng về bên nhiều hơn. Các quả có kích thước và loại giống nhau để không gây hiểu nhầm về trọng lượng.
- **Assets:** cân canonical, giỏ/khay vừa cân, táo, dấu toán rời, đế gỗ nhận dấu. Mỗi cụm giữ đường phân cách nhẹ để thấy số hạng.
- **Animation/âm:** cân bắt đầu ngang, đúng mới nghiêng, bằng thì giữ ngang; sai không nghiêng để lộ đáp án. Quả rung nhẹ khi cân dừng, Nene chỉ kết quả sau đúng. Có cả >, <, = trong kho đề; tổng mỗi bên ≤10 ở trạm này.

### Trạm 7 — Chuyến táo về chợ (`av_008`)

- **Mini game:** kéo gộp quả mức đến 20; hai khay trên xe minh họa riêng hai số hạng.
- **Câu chuyện và thao tác:** xe có 8 quả ở khay 1, bé mang thêm 5. Bé kéo 5 quả từ khay trái vào xe; cả 5 tự đặt vào khay 2. Ví dụ 6+5 phải thấy khay 1 có 6 và khay 2 có 5, không chia thành 10+1.
- **Flow:** thấy nhóm ban đầu → thêm nhóm mới → đếm cả hai khay → điền tổng → xe đi một đoạn ngắn tới sạp. Thả lên khay 1 cũng tự snap sang đúng vị trí ở khay 2. Không bắt kéo lại quả đã có.
- **Assets:** táo, khay mười ô, khay đan và xe canonical hiện có. Khi biến thể có một nhóm hơn 10, giữ 10 quả đúng 10 ô của khay chính và đặt quả dư vào khay mười bổ sung ngay phía trên cùng nhóm. Táo ở cả hai bên giữ cùng kích thước; không chia 3 hàng hoặc thu nhỏ để nhét 11 quả vào 10 ô.
- **Animation/âm:** quả bay về vị trí thuộc nhóm mới, bánh xe quay sau câu đúng. Sai số/resize giữ nguyên hai nhóm đã chuyển. Tổng 11–20; tối đa 5 vật thể phải kéo trong một lượt.

### Trạm 8 — Giúp hai giỏ bằng nhau (`av_014`)

- **Mini game:** thiếu số hạng, dùng cùng minh họa một giỏ trước/sau như Giỏ quà của thỏ; nâng tổng lên 11–20. Tên/ID trạm giữ để tương thích dữ liệu đã chơi.
- **Câu chuyện và thao tác:** cùng một giỏ lúc đầu có 9 táo, sau đó có 12. Bé quan sát số quả tăng rồi kéo thẻ 3 vào ô của biểu thức 9+□=12.
- **Flow:** giỏ bên trái giữ lượng ban đầu một nhịp → chuyển sang bên phải → thêm từng quả vào chính giỏ đó → bé điền số vừa thêm. Chạm giỏ để xem lại. Thẻ đúng hiện trong ô ít nhất 1,1 giây trước lượt mới; sai vẫn cho bé chọn lại và giữ hình cuối.
- **Assets:** một giỏ đan và táo canonical; quả xếp hàng đếm được, không có cân, giỏ mẫu thứ hai, khay mười hoặc nguồn quả phụ.
- **Animation/âm:** từng quả rơi vào vị trí trong giỏ, pop nhẹ; giảm chuyển động hiện thẳng hình cuối và cho trả lời. Tổng mục tiêu 11–20, phần thiếu 1–5; khác trạm 6 chọn dấu so sánh. Không thêm hoạt động kéo quả hoặc giao giỏ sau khi trả lời.

### Trạm 9 — Xe quả nhận hai chuyến (`av_015`)

- **Mini game:** A06 cộng hai lần, hai hành động liên tiếp trên cùng xe.
- **Câu chuyện và thao tác:** xe có 2 quả, ở vườn thứ nhất nhận thêm 3, ở vườn thứ hai nhận thêm 4. Bé kéo từng lô đến xe và điền tổng ở mỗi trạm.
- **Flow:** 2 quả có sẵn → kéo 3 quả, điền 5 → xe tới điểm thứ hai nhưng giữ nguyên 5 quả → kéo thêm 4, điền 9 → xe về cổng tiệc.
- **Assets:** xe của trạm 7, quả, thẻ số gỗ canonical `number_tile` đánh dấu lượt 1/2 (thay đá), bảng số gắn xe và hai landmark vườn. Không thay cảnh bằng một phương trình mới khiến đồ vật biến mất.
- **Animation/âm:** bánh xe quay khi đi giữa trạm, nhận lô có rung giỏ nhỏ, chim/lá nền thưa. Sai bước hai giữ kết quả và đồ vật bước một. Mẫu 2+3+4=9, tổng ≤10 để học trình tự trước.
- **Admin — Founder 05/10:** mã **A06 — Biểu thức hai phép tính**. Lựa chọn **Cách chơi hai bước**: làm quen `journeyVersion:3` có hai câu cộng; biểu thức đầy đủ `journeyVersion:2` có một câu với `++`, `--`, `+-`, `-+` và hai dấu sửa độc lập. S05 cũng có lựa chọn này. Giữ node `av_015` ở hai lượt làm quen. Biến thể xe đầy đủ chỉ có khay bên trái và xe: khi trừ chuyển quả từ xe về khay trái, không có giỏ bên phải. Quả thuộc container xe nên đi cùng xe. Giữ kiểm lượng trung gian/kết quả 0–20.

### Trạm 10 — Trải khăn picnic (`av_016`)

- **Mini game:** A06 hai lần thêm bằng kéo giỏ nhỏ đổ quả lên khay; khác trạm xe ở thao tác mang cả nhóm và sắp bàn.
- **Câu chuyện và thao tác:** bàn có 5 quả, rổ lớn bên trái có 4 rồi lượt sau có 3. Không có thú bưng rổ hoặc khay phụ bên nguồn; bé kéo nguyên rổ tới bàn; từng quả rơi chậm vừa đủ đếm, sau mỗi chuyến bé điền tổng.
- **Flow:** 5+4=9 → giữ 9 quả → thêm 3 → hai khay riêng9 và3 → điền12. Sau đổ, rổ rỗng trở lại bên trái và vẫn hiện. Lô quả luôn thấy rõ số lượng trước khi kéo, không dùng giỏ che kín nội dung.
- **Assets:** khăn picnic, rổ canonical và khay mười trên bàn; avatar/Nene đứng đúng vai trò, không có pose bưng rổ. Reuse asset hiện có.
- **Animation/âm:** giỏ nghiêng vừa đủ đổ, quả rơi theo từng vị trí đã định và settle, rổ rỗng trở về bên trái sau đổ, avatar/Nene mừng sau đúng. Sai thẻ số trở về khay; số quả không bị reset. Tổng 11–15.

### Trạm 11 — Quà cho Sư Tử Vàng (`av_018`)

- **Mini game:** A06 mức cao hơn, ghép hai giỏ quà vào bàn tiệc và chọn tổng cuối.
- **Câu chuyện và thao tác:** bàn đã có 8 quả; bé nhận thêm 5 từ vườn, rồi 4 từ chợ. Rổ lớn bên trái hiển thị đúng5 rồi4 quả; bé kéo rổ lên bàn theo từng lượt, điền số sau mỗi lần nhận. Không có thú bưng rổ/khay phụ trên nguồn; rổ rỗng trở lại bên trái.
- **Flow:** 8+5=13 → khay trái8/khay phải5 → lượt sau13+4 → khay trái13 (khay phụ cùng phía)/khay phải4 →17 → kéo thẻ 17 lên biển tiệc → cổng tiệc mở. Số lượng của từng lô và tổng đều trong 20.
- **Assets:** reuse toàn bộ bộ tiệc/giỏ/khay và Sư Tử Vàng canonical; cổng/đèn dây là lớp rời, không bake actor vào nền.
- **Animation/âm:** Sư Tử Vàng chào, nhận quà, gật đầu; đèn bật lần lượt sau đúng, Nene/avartar mừng. Tổng biến thể 16–20; không dùng seed replay chung làm tụt về cộng trong 9.

### Trạm 12 — Lễ hội vườn quả (`av_019`)

- **Mini game:** giữ BossRun mười vòng. Chọn 10 trong 11 trạm thường, bao phủ đủ 7 kiểu tương tác khi pool cho phép; tránh hai kiểu giống nhau liền kề. Không chỉ chọn khác level ID rồi coi là đủ đa dạng.
- **Flow:** Sư Tử Vàng mời chuẩn bị lễ hội → mỗi vòng dùng cảnh và thao tác thật đã học → mỗi vòng xong nhận một quả táo trên dây tiến độ → đủ mười mở tiệc và thưởng completion hiện hành.
- **Hai bước cộng trong boss:** tính là một vòng thử thách gồm hai thao tác nối tiếp; tiến độ boss chỉ tăng khi cả vòng hoàn tất. Cần nối dữ liệu và attempt rõ ràng, không làm rơi câu thứ hai hay tăng thành hơn mười vòng.
- **Assets/animation:** reuse cảnh và action đã duyệt, Sư Tử Vàng có chào/động viên/mừng, avatar và Nene đúng identity. Cảnh cuối các bạn vẫy, đèn ấm và lá giấy nhẹ; không chớp sáng mạnh. Reward/replay không nhân đôi phần thưởng hay badge.

## 6. Bảy kiểu chơi và phạm vi sửa kho mini game

| Kiểu chơi đề nghị | Trạm dùng | Cơ sở tái sử dụng | Phần thực sự phải làm |
|---|---|---|---|
| Đặt đá rồi nhảy | 1 | Phiến đá/nhịp nhảy của 03B, logic A02 | Cảnh suối vườn, chọn đá đích bằng kéo thả, nhảy theo số bước. |
| Kéo gộp đồ vật | 2, 7 | `drag_drop` / 03A | Đề/nền vườn, khay mười cho >10, điền tổng bằng kéo thẻ. |
| Thêm phần thiếu | 3, 8 | A03, props 03A/03E | Thêm–lấy lại đồ vật, xác nhận, liên hệ số thêm với ô trống. |
| Ghép tranh với phép cộng | 4 | `match_picture_sum` / 03S | Cảnh hai nhóm bánh và thao tác gắn thẻ, diễn hoạt đúng thứ tự. |
| Giao giỏ theo đơn | 5 | `match_groups` / 03R | Đơn hàng hai nhóm, ghép dựa trên tổng; cần biến thể validator mới. |
| So hai tổng bằng cân | 6 | `compare_balance` / 03C, A05 | Hai cụm mỗi bên, thả dấu, cân phản hồi sau đáp án. |
| Hai chuyến thêm | 9, 10, 11 | A06 | Đồ vật tồn tại xuyên hai bước, xe/giỏ/tiệc và miền khó riêng. |

**Hướng dọn các mẫu thuần phép tính:** A02/A03/A05/A06 được nâng thành các kiểu chơi có bối cảnh trên. A04 có mục tiêu trùng với ghép tranh–phép cộng, đề nghị hợp nhất trải nghiệm tạo mới vào một mẫu tốt; giữ handler/ID cũ cho bài đã lưu. Không duy trì hai thẻ Admin chỉ khác tên mà chơi giống nhau.

S02–S06 cũng dùng nhánh dựng `task_variant`: nhảy lùi, trừ thiếu số, chọn phép trừ, trừ hai bước, chọn dấu. Chúng cần cùng tiêu chuẩn đồ vật thêm/bớt và kéo thả trước khi vào đảo Trừ; S04 có thể dùng bản phép trừ của họ ghép tranh. **Đây là các mẫu Phase 3, không phải lý do xóa `nf_006` hoặc bất kỳ mini game Rừng nào.** Làm xong Làng Cộng trước khi mở gói làm đảo kế.

Các nhóm khác trong 49 lựa chọn chưa được audit trải nghiệm đầy đủ trong lượt này. Không kết luận chúng đẹp/dở hoặc xóa hàng loạt dựa vào số lượng. Tiêu chí gộp là trùng mục tiêu lẫn thao tác; tiêu chí làm lại là còn mục tiêu riêng nhưng thiếu cảnh/đồ vật/feedback. Nếu một ý tưởng mới vẫn không đem lại hành động dễ hiểu sau mẫu review đầu tiên, bỏ khỏi tuyến mới thay vì thêm node cho đủ số.

## 7. Quy tắc áp dụng cho mọi trạm được làm lại

1. **Đáp án xáo ở lớp hiển thị:** số, biểu thức và thẻ kéo không giữ vị trí đáp án đúng cố định. Seed của lượt giữ thứ tự ổn định khi resize/pause/thử lại; lượt mới có thứ tự mới. Không đổi chỗ thẻ ngay lúc bé đang kéo; không dùng quy luật trái–giữa–phải dễ đoán. Câu ghép có đáp án hợp lệ rõ ràng, không hai thẻ cùng giá trị đúng ngoài chủ ý.
2. **Ô trống là nơi nhận thật:** cả ô là dropzone; thẻ nổi lên và có bóng khi kéo; gần mục tiêu thì hút vào. Target chỉ báo “thả được ở đây”, không sáng khác nhau theo thẻ đúng/sai để lộ đáp án trước khi thả. Có chạm chọn–chạm đích tương đương kéo.
3. **Thao tác có ý nghĩa:** cộng là nhận/thêm/gộp; nhảy là vượt đoạn đường; so sánh là nhìn hai nhóm; hai bước là hai đợt nhận có trạng thái tồn tại. Không trang trí quả ở góc rồi giữ bài tính làm toàn bộ gameplay.
4. **Không che số lượng:** quả không chồng kín, không nằm dưới tay/thành giỏ; >10 có nhóm mười và lẻ. Không hiện tổng chạy sẵn khi đang hỏi tổng. Không đòi bé kéo 20 vật thể cho một phép tính.
5. **Đúng/sai có phản hồi hữu hạn:** đúng có snap/settle, nhân vật vui và giữ kết quả đủ xem; sai trả thẻ/đồ vật phù hợp để thử lại, giữ phần đã làm. Không dấu X đỏ/tiếng báo lỗi gắt. Không chờ animation idle vô hạn mới cho câu sau.
6. **Giữ avatar:** dùng `chosenAvatarId`, action thiếu phải hoàn thiện đúng family; không hardcode Miu/Bo. Đổi biểu cảm giữ vị trí/parent/scale, chuyển bước không làm bé biến mất. Một cặp bé/Nene trong một cảnh.
7. **Âm thanh vừa đủ:** tiếng quả chạm giỏ, đá đáp, bánh xe/cân nhẹ và câu tiếng Việt ngắn; nền chim/gió nhỏ. Tôn trọng mute/effects. Gợi ý sau 3 giây chỉ khi `autoHints` bật; mặc định OFF theo quyết định hiện hành. Requirements tiếng Việt ngắn giữ setting riêng.
8. **Chơi lại giữ mục tiêu:** miền số theo trạm (≤10, 11–20, hai bước), không dùng một generator dễ cho tất cả. Retry câu sai giữ đề/seed. Fallback blueprint an toàn; không throw làm đơ scene khi gặp biến thể chưa hỗ trợ.
9. **Touch và khung cảnh:** hitbox tối thiểu theo chuẩn dự án, giỏ nhận trên toàn thân hợp lý; điện thoại không cắt avatar/khay/đáp án. Pause, reduced motion và resize giữ thao tác đang làm. Close giữ vị trí chuẩn.

## 8. Asset cần dùng và phần phải bổ sung

| Family/bối cảnh | Đã xác nhận có trong kho | Khoảng trống cần kiểm và dự kiến bổ sung |
|---|---|---|
| Quả/giỏ | `tree_apple`, `apple_counted`, `berry`, `carrot`, `wicker_basket` | Giỏ hiện có chỉ dùng khi tỉ lệ và góc nhìn hợp. Khay mười, khăn nhận hàng và lớp thành trước/sau nếu cần chứa quả đúng chiều sâu. |
| Đá/suối | `number_stone` v2 có idle/land/settled; `forest_stream` | Biến thể suối sát vườn nếu phối cảnh cũ không hợp. Không biến các panel chữ thành đá bằng đổi màu. |
| Actor | Avatar theo hồ sơ, Nene, `white_rabbit_npc`, boss Sư Tử Vàng | Kiểm action bưng/đặt/nhận/vẫy. Sinh frame thiếu cùng identity, pivot và tỉ lệ; không mặc định ảnh đứng là đủ diễn xuất. |
| Chợ/tiệc | Nền làng hiện có, bộ số/dấu/ô nhận/wooden sign | Xe quả, khay bánh/hộp nếu thiếu, bàn/khăn, cổng và đèn rời; cân lấy đúng canonical đã dùng. |
| Mở đảo | Landmark, ảnh xám, `cloud_modular`, `wooden_lock_small`, sparkle | Frame khóa nứt/vỡ và mảnh khóa độc lập; cổng/cửa sổ sáng phải là layer/frame riêng. |

Mọi asset mới vẽ độc lập bằng AI theo Chibi Storybook, viền `#5C3D2E`, alpha sạch khi là sprite, không chữ hoặc actor bake vào nền. Không cắt ảnh mockup/ảnh chụp của Founder để làm sprite. Trước mỗi màn: kiểm family → chỉ generate phần thiếu → review → gắn vào gameplay. Không tạo toàn bộ tài sản của đảo trước khi có một màn đạt chất lượng.

## 9. Mở đảo: mây tản và khóa vỡ

Đã tìm lại storyboard trong [kế hoạch ngày 03/10](founder-review-plan-2026-10-03.md#storyboard-mở-đảo-mới--đề-xuất-để-review-trước-khi-dựng-từng-đảo): đoạn Làng Cộng nói cổng sáng, cửa sổ ấm lên, avatar vui và camera vào đường mòn. Đoạn đó **chưa ghi rõ khóa vỡ và mây tản**. Runtime hiện chỉ fade/scale landmark 620 ms và xoay/tắt sparkle 780 ms; nhánh reveal không diễn hoạt cloud/lock đang rời đi. Vì vậy source hiện chưa đáp ứng hiệu ứng Founder nhắc.

Đề nghị cập nhật storyboard cụ thể, khoảng 3 giây:

| Thời điểm | Bé thấy và nghe |
|---|---|
| 0–0,35 giây | Camera tập trung đảo Cộng, vẫn thấy mây và khóa; bé/Nene nhìn về phía khóa. |
| 0,35–0,85 giây | Khóa rung hai nhịp, xuất hiện vết nứt rồi tách thành vài mảnh gỗ bo tròn, tan thành hạt sáng; tiếng “cạch” vui, không nổ lớn. |
| 0,65–1,65 giây | Ba cụm mây trôi tách trái/phải/lên, mỏng dần; landmark từ xám sang màu theo vùng vừa lộ ra. |
| 1,4–2,3 giây | Cửa sổ sáng lần lượt, cổng hé mở; chuông ba nốt, bé nhún vui và Nene vẫy. |
| 2,3–3 giây | Giữ đảo rõ ràng, lời mời ngắn; chạm đảo đi vào path bằng nhịp bước qua cổng. Không tự đưa bé vào game đầu. |

Mở từ cha mẹ phải dùng cùng reveal, câu thoại không nói “hoàn thành Rừng” nếu chỉ vượt cấp. Có trạng thái bỏ qua/reduced motion đưa tới cảnh cuối; chỉ ghi đã xem khi hoàn tất hoặc chủ động bỏ qua. Hồ sơ đã xem bản sparkle cũ cần marker phiên bản riêng để thấy reveal mới một lần; không reset tiến độ hoặc thưởng lại. Khi reload giữa animation phải phục hồi an toàn, không khóa input vĩnh viễn.

## 10. Bảo toàn Rừng, lịch sử và catalog

- Tất cả 18 placement Rừng hiện hành, gồm game xe buýt và boss, được giữ. Giữ preset legacy, ID, asset canonical đã dùng, điểm/sao/lịch sử/retry. Tham khảo cách chơi bằng component/biến thể có phạm vi rõ; không sửa blueprint Rừng để phục vụ Làng Cộng.
- Rút tuyến Cộng không xóa records/attempts cũ. Tạo revision nội dung/campaign và mapping điều hướng; hồ sơ đã hoàn thành vẫn giữ quyền mở cùng phần thưởng đã nhận. Các lượt cũ đang dở/retry phải còn resolver cho blueprint gốc; không tự coi đáp án cũ là đáp án phiên bản mới.
- Với node gộp, giữ ID tra cứu lịch sử và đường quay về node còn hoạt động gần nhất. Không tự chuyển bảy completion thành bảy thưởng mới. Boss và API cùng dùng catalog revision mới khi triển khai.
- Mẫu Admin bị hợp nhất chỉ ngừng đề nghị tạo mới sau khi mẫu thay thế được duyệt; bài đã lưu vẫn edit/preview/validate được. Không xóa handler chỉ vì giấu một thẻ khỏi gallery.
- Đổi gameplay/default/asset phải invalidate thumbnail theo visual revision và blueprint. Ảnh mới lấy từ gameplay thật; khi chưa được cấp quyền browser cho gói này, Founder manual mở gallery để chụp/kiểm, trạng thái ảnh mới còn pending.

## 11. Thứ tự làm sau khi duyệt và tiêu chí nhận

1. **Mẫu chuẩn đầu tiên: `av_005` — giỏ quà của thỏ.** Đây là màn Founder vừa phản ánh. Hoàn thiện giỏ, quả, drag/drop, ô nhận số, animation đúng/sai và random đáp án. Founder xem được một màn hoàn chỉnh trước khi nhân rộng.
2. Làm trạm 1 đá/suối và trạm 2 thu hoạch; xác nhận nhân vật/đồ vật đều có vai trò, giữ chất lượng game Rừng làm chuẩn.
3. Làm ghép bánh, giao giỏ, cân và khay mười; hoàn thiện từng tương tác cùng default thumbnail.
4. Làm ba nhiệm vụ hai bước, bảo đảm đồ vật/nhân vật còn nguyên ở lượt hai; nối BossRun 10 vòng.
5. Nối map 12 trạm, chuyển dữ liệu tương thích và reveal mây/khóa; review trọn đảo trước khi làm đảo khác. Tài sản map/reveal có thể chuẩn bị khi không phụ thuộc feedback màn đang xem.

Chấp nhận mỗi màn khi: nhìn cảnh hiểu bé đang giúp ai; thao tác trực tiếp làm thay đổi đồ vật; phép tính đúng với cảnh; vị trí đáp án không cố định; sai vẫn sửa được; lượt tiếp theo giữ avatar và không treo; số lớn vẫn đếm rõ; replay đúng mức khó; âm/hints/reduced motion đúng setting; ảnh gallery đồng bộ. Mẫu chỉ được coi là đã triển khai/chờ QA khi có source và asset thật; chỉ Founder xem mới đánh dấu nghiệm thu hình ảnh/trải nghiệm.

Khi triển khai, kiểm compiler/validator/replay và typecheck, giữ bằng chứng so blueprint Rừng, kiểm hồi quy scene dùng chung. Browser hiện chỉ được Founder cho phép đối với bug xe buýt ở yêu cầu trước; không suy rộng thành quyền tự browser-test gói thiết kế lại này.

## 12. Nội dung đưa Founder duyệt

Đề nghị duyệt phương án **12 trạm / 7 kiểu tương tác**, câu chuyện thu hoạch–chợ–tiệc và mapping ở mục 4–5; thứ tự làm bắt đầu từ giỏ quà `av_005`; storyboard mây tản/khóa vỡ ở mục 9. Nếu Founder muốn giữ 19 vị trí trên map, bảy vị trí bổ sung nên là luyện tập tùy chọn chỉ xuất hiện sau khi 12 trạm chính đã đạt chất lượng, không tự xem là bảy mini game mới.

Lượt này chỉ rà source và viết bản duyệt. Chưa xóa game, đổi catalog, tạo asset mới, sửa gameplay hoặc chụp thumbnail. Các số liệu hiện trạng là từ source, không thay thế một lượt chơi thực tế.

## Nguồn đối chiếu

- [Mapping Addition hiện tại](../../../packages/shared-types/src/addition-island.ts)
- [Compiler, options và practice Phase 3](../../../packages/shared-types/src/phase3-games.ts)
- [Renderer gameplay Phase 3](../../../apps/game/src/scenes/Phase3GamesScene.ts)
- [Map và reveal hiện tại](../../../apps/game/src/scenes/WorldMapScene.ts)
- [Seed Rừng](../../seed-levels-phase1.json)
- [Contract animation Phase 1](../phase-01-mvp-client/03-client-ui-animation.md)
- [Asset registry shared](../../../apps/game/public/assets/shared/asset-manifest.json)
- [Bàn giao Làng Phép Cộng hiện tại](../../CHANGELOG.md#docs-migrated-addition-village-delivery)
- [Contract ảnh gallery](admin-game-gallery.md)

## Nguồn chuẩn và snapshot Làng

Founder từng xác nhận Admin đã tăng Làng lên 15 trạm sau thêm/bỏ game; đây là snapshot, không giới hạn hoặc bảo đảm số hiện tại. Admin có thể thay đổi placement tiếp; cần số chính xác phải kiểm database hoặc Admin/API live đúng lớp/vùng/trạng thái và ghi thời điểm kiểm chứng. Các bảng 12/19 bên trên hoặc snapshot lịch sử không tự ghi đè catalog: khi sửa game phải đọc placement/blueprint/revision Admin hiện hành, giữ game Founder thêm và hidden/deleted. Boss `av_019` không được suy thứ tự từ hậu tố ID. Source-only fallback trong bàn giao cũ đã bị Admin-first thay thế.

### Quyết định trình tự và mở đảo

- Overview sắp các landmark trái sang phải, hàng trên xuống dưới: **Rừng Số Học → Làng Phép Cộng → Sông Phép Trừ** ở hàng trên; ba đảo còn lại ở hàng dưới. Rừng ở góc trên trái, Phép Cộng đứng ngay sau nó trên bản đồ.
- Với hồ sơ thường, Làng Phép Cộng mở khi đã hoàn thành toàn bộ **18 placement Rừng** hiện hành, gồm xe buýt `nf_018` và Boss `nf_010`. Fast-track hiện hành giữ quyền bỏ qua khóa phục vụ thử nghiệm.
- Khi bé quay từ đường Rừng về overview sau điều kiện mở, landmark Phép Cộng chuyển từ xám sang màu. Reveal chạy một lần theo hồ sơ bé và có bản rút gọn khi reduced motion bật. Các đảo khác chưa đổi điều kiện khóa.
- Chạm landmark Phép Cộng đưa bé vào `region-level-path?regionId=addition_village`, một màn riêng không chồng node lên overview. Nút quay lại giữ focus/scroll theo vùng.

### Bối cảnh và animation

- Dùng landmark Làng Phép Cộng canonical đã có trên overview. Đường đi dùng background mới: vườn cây ăn quả, nhà làng, hàng rào hoa, cầu nhỏ và lối đá sáng màu chạy qua phần dưới; giữa màn giữ khoảng trống cho route và bé.
- Runtime giữ tỉ lệ ảnh theo chiều cao viewport, tái dùng hữu hạn các panel nền khi vuốt xa và cắt node ngoài khung nhìn. Không kéo ngang một panel thành cả con đường. Cụm sparkle nhỏ nhấp nháy/bồng bềnh dọc route; reduced motion tắt chuyển động lặp.
- **Reveal khi mở:** ghi cờ đã xem trước khi phát animation; landmark màu hiện ở vị trí cố định, ánh sao ấm mở dần và sparkle bung nhẹ trong khoảng 620–780 ms. Âm ba nốt chuông ngắn đi cùng lời mời tiếng Việt; không thay luật mở khóa hay làm lệch các landmark khác.
- **Chọn đảo:** avatar đúng `chosenAvatarId` nhún/nhảy qua cổng, Nene xoay/vẫy; sau đó overview chuyển sang path riêng. **Di chuyển giữa node:** avatar/Nene nhảy theo route có squash nhẹ hiện hành. **Boss:** `BossRun` dùng Sư Tử Vàng, mười biểu tượng quả táo tiến độ và nền đảo Cộng; các lượt chọn tái dùng game A02–A06.
- Sound cue dùng Web Audio tạo tại chỗ, theo cài đặt mute/effects; không fetch nhạc hoặc thêm ENV. Giọng dẫn vẫn theo voice service, không tự bật speech trong lúc người dùng đang nhập.

### Asset register

- Reuse: `island_addition_village`, ảnh xám khóa cùng landmark, `wooden_sign`, lock/cloud, sparkle/glow, HUD, selected avatar/Nene, số và dấu toán, fruit token, Sư Tử Vàng và apple reward hiện có.
- New: [`addition-village-path-tile.png`](../../../apps/game/public/assets/phase-03/addition-village-path-tile.png), 1774×887 opaque PNG cho path/gameplay/Boss backdrop; [`addition-badge-v1.png`](../../../apps/game/public/assets/phase-03/addition-badge-v1.png), 1292×1217 alpha PNG riêng cho phần thưởng boss. Prompt/provenance nằm ở sidecar cạnh mỗi file.
- Manifest: [`asset-manifest.json`](asset-manifest.json). Ảnh tile đã được agent xem ở kích thước đầy đủ; Founder vẫn cần kiểm tra chỗ nối, độ tương phản node, composition, art và Canvas thực tế. Không ghi status art-approved.

### Đường đi riêng theo đảo — Founder 05/10/2026

Mỗi đảo được có hình dáng path, khoảng cách trạm, nhịp cao độ và bước nhảy riêng để đa dạng theo địa hình. Chỉ component node, bảng tên dưới node `(0,80)`, kích thước, typography, hit area và quy cách mỹ thuật phải đồng nhất theo AGENTS §22. Không ép toàn bộ map dùng bước ngang 260px của Rừng.

Làng Phép Cộng hiện dùng `REGION_PATH_CONFIGS.addition_village`: trạm đầu x=270, bước ngang290px, nhịp y ở canvas cao1080 là `[680,620,710,580,670,590,460,580,470,360,690,580,700]`, lặp theo catalog và co theo chiều cao; đuôi cuộn300px. `layoutPath(catalog,height,regionId)` và `pathWidth(levels,regionId)` cùng chọn cấu hình vùng khi vào đảo, resize hoặc revalidate catalog. Bé vẫn nhảy tới đúng tọa độ node bằng hop component chung, có reduced motion. Giữ catalog/revision/placement Admin hiện hành; sửa đường đi không thay nội dung game hay đáp án.

