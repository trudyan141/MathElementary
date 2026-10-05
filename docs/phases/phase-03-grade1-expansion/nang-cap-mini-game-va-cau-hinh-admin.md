# Nâng cấp trò chơi nhỏ — Bé chơi thế nào, quản trị cấu hình gì, bài cũ được giữ ra sao?

> **TẠM DỪNG GIAI ĐOẠN 3 — theo yêu cầu ngày 02/10/2026.** Trang quản trị giai đoạn 2 đang có nhiều chỉnh sửa lớn. Giữ bản này để tham khảo, tạm ngừng lập và mở rộng kế hoạch giai đoạn 3. Sau khi giai đoạn 2 sửa xong, phải rà lại mã thực tế và cập nhật kế hoạch cùng tài liệu liên quan trước khi tiếp tục; những mô tả về game và quản trị dưới đây chưa được xem là đã khớp với bản giai đoạn 2 sau sửa.

> Bản tiếng Việt để đọc và góp ý, ngày 02/10/2026. Đây là mô tả đề xuất, chưa phải chức năng đã làm. Mục tiêu là bổ trợ bé học toán và tạo hứng thú; không bắt buộc dạy hết sách giáo khoa.

## 1. Nâng cấp ở đây nghĩa là gì?

Dùng tiếp những cách chơi đã có, thêm lựa chọn để tạo bài đa dạng hơn. Ví dụ, cùng trò gom táo vào giỏ, bài cũ là **3 + 2**; bài mới có thể cho bé chia 5 quả vào hai giỏ hoặc giúp xe đón và trả khách. Không phải làm lại toàn bộ trò chơi, cũng không cần một kiểu chơi mới cho từng màn.

**Bài cũ tiếp tục dùng cách chơi và cách chấm cũ.** Chỉ bài được tạo bằng mẫu nâng cấp mới dùng khả năng mới. Việc nâng cấp phần mềm không tự sửa các bài đã tạo, các đề đã giao hoặc kết quả của bé.

Sáu vùng và 64 màn vẫn là khung của kế hoạch. Phần dưới mô tả các lựa chọn có thể dùng; chỉ làm lựa chọn thật sự cần cho bài được chọn và được bạn duyệt.

## 2. Hiện tại đang có gì?

Đã kiểm tra phần tạo bài trên trang quản trị và phần đọc, kiểm tra, chấm bài dùng chung trong mã nguồn.

| Cách chơi hiện có | Bé đang làm gì? | Trang quản trị hiện cấu hình được gì? |
|---|---|---|
| Chạm để đếm | Chạm từng quả táo hoặc quả sồi | Loại quả, số lượng từ 1 đến 10 |
| Kéo thả cộng hoặc trừ | Thêm hoặc bớt đồ vật, chọn số kết quả | Số ban đầu, số thêm hoặc bớt; kết quả trong 0–10 |
| Tìm số còn thiếu | Tìm một ô trống trong dãy tăng từng đơn vị | Số bắt đầu, độ dài 2–8, vị trí ô trống |
| So sánh | Chọn nhóm nhiều hơn hoặc chọn dấu lớn, bé, bằng | Hai lượng hoặc hai số trong 0–10 |
| Sắp xếp số | Đưa số về thứ tự trong bài luyện thêm | Chưa cho tạo và xuất bản từ trang quản trị |
| Toán qua câu chuyện | Nghe chuyện Gấu và Nhím, tìm tổng số quả lê | Số quả của hai bạn; tổng trong 0–10 |
| Ghép hình | Kéo hình tròn, vuông, tam giác, chữ nhật vào khe | Chọn các hình cần ghép |
| Thử thách cuối vùng | Làm các bước đếm nấm, cộng và so sánh | Mẫu ba bước hiện có; chưa ghép tùy ý mọi kiểu chơi |

Các giới hạn này đang có thật. Việc ghi đề xuất phía dưới không làm các lựa chọn mới xuất hiện ngay trong trang quản trị.

## 3. Người quản trị sẽ tạo bài mới như thế nào?

Giữ trang **Tạo màn game cho bé** và **Kho game** đang có. Bổ sung lựa chọn ngay ở nơi chọn cách chơi; không bắt người quản trị nhập mã kỹ thuật hoặc tự sửa dữ liệu thô.

1. **Chọn vùng, tên bài và mức phù hợp.** Ví dụ: Làng Phép Cộng, “Chia táo cho hai bạn”, mức Cành cây. Mức này mô tả cách suy nghĩ của bài, không phải xếp hạng bé.
2. **Chọn mẫu chơi.** Mẫu đang có vẫn dùng bình thường. Mẫu nâng cấp được ghi tên dễ hiểu như “Chia đồ vật vào hai giỏ”. Mẫu chưa làm xong không được chọn để xuất bản.
3. **Điền thông số của mẫu.** Chọn số lượng, đồ vật, yêu cầu, chế độ trả lời. Chỉ hiện những ô mẫu đó cần; không hiện tất cả lựa chọn của mọi trò cùng lúc.
4. **Kiểm tra luật và đáp án.** Hệ thống tự tính đáp án và báo lỗi cụ thể, chẳng hạn “Có 5 quả nhưng hai giỏ đang yêu cầu tổng cộng 6 quả”. Người quản trị không nhập một đáp án tùy ý để bỏ qua kiểm tra.
5. **Lưu bản nháp và chơi thử.** Chơi trên màn game thật, thấy đúng cảnh, số lượng, nhân vật và thao tác bé sẽ gặp. Chơi thử không ghi tiến độ hay phần thưởng vào hồ sơ bé. Sửa thông số thì phải kiểm và chơi thử lại bản vừa sửa.
6. **Duyệt và đưa bài vào kho.** Giữ các điều kiện xuất bản đang áp dụng của trang quản trị. Chọn mục tiêu học bằng tên dễ hiểu; không tự gán một mục tiêu giả đã được kiểm tra.
7. **Đưa lên đường chơi nếu cần.** Chọn vị trí trong vùng và điều kiện mở. Đưa bài vào kho không tự thêm một điểm trên bản đồ hoặc thay bài đang có ở điểm đó.

**Ví dụ màn cấu hình bài mới:**

| Ô người quản trị nhìn thấy | Giá trị ví dụ | Bé thấy gì trong game? |
|---|---|---|
| Cách chơi | Chia đồ vật vào hai giỏ | Hai giỏ đặt cạnh hai bạn |
| Đồ vật | Táo | 5 quả táo dùng hình chuẩn đang có |
| Tổng số đồ vật | 5 | Bé chuyển từng quả vào giỏ |
| Yêu cầu giỏ thứ nhất | 2 quả | Yêu cầu bằng hình và lời đọc ngắn |
| Yêu cầu giỏ thứ hai | 3 quả | Giỏ còn lại nhận 3 quả |
| Cách trả lời | Chia đủ rồi xác nhận | Chưa chia đúng thì được sửa lại |
| Câu yêu cầu | “Chia 2 quả cho Thỏ, 3 quả cho Gấu” | Khung yêu cầu hiện nếu đang bật; lời đọc theo cài đặt |

Đây là cấu hình **số lượng cụ thể**, chưa phải yêu cầu làm công cụ tự sinh hàng loạt bài. Khả năng tạo bài luyện khác chỉ mở sau khi có cách sinh và kiểm đáp án an toàn cho mẫu đó.

## 4. Từng trò đang có sẽ được nâng cấp cụ thể ra sao?

### 4.1. Chạm để đếm — thêm lựa chọn đếm đúng loại đồ vật

**Ví dụ:** trên sân có 4 quả táo và 2 quả sồi; bé chỉ cần đếm táo.

- **Bên game:** các loại quả nhìn khác nhau rõ. Bé chạm táo thì quả phản hồi và được tính một lần; chạm quả sồi thì phản hồi nhẹ, không cộng vào số táo. Không làm sáng sẵn cả nhóm táo để lộ đáp án. Không phạt bằng âm thanh gay gắt.
- **Bên quản trị:** chọn “Đếm một loại trong nhiều loại”, loại cần đếm, số lượng từng loại và câu yêu cầu. Hệ thống tính đáp án từ số đồ vật thuộc loại cần đếm. Chỉ cho số lượng vừa với bố cục đã duyệt, không mở tùy ý 100 đồ vật trên màn hình.
- **Bài cũ:** vẫn chỉ đếm táo hoặc quả sồi như hiện tại; không tự thêm đồ vật gây nhiễu.

**Chưa cần làm:** đếm cách quãng 2, 5, 10 hoặc nhiều quy tắc cùng lúc.

### 4.2. Kéo thả cộng, trừ — thêm chia nhóm và nhiều nơi nhận

**Ví dụ:** chia 5 quả táo vào hai giỏ, một giỏ 2 quả và một giỏ 3 quả.

- **Bên game:** có một nơi lấy quả và hai nơi nhận rõ ràng. Bé kéo từng quả hoặc chạm quả rồi chạm giỏ. Quả chỉ ở một nơi; chuyển quả sang giỏ khác không nhân đôi hoặc làm mất quả. Có thể lấy ra để sửa. Không hiện tổng phụ làm lộ đáp án trước khi bé trả lời.
- **Bên quản trị:** chọn cộng, trừ hoặc chia nhóm. Với chia nhóm, nhập tổng số quả và số cần ở từng giỏ. Tổng của các giỏ phải bằng số quả được phát. Khi mới triển khai chỉ hỗ trợ hai giỏ; chỉ mở thêm giỏ sau khi bố cục và cách chấm đã làm xong.
- **Bài cũ:** vẫn dùng một phép cộng hoặc trừ hai số, cùng cách kéo thả và đáp án hiện tại. Không tự đổi thành bài chia nhóm.

Nếu sau này chọn bài “chia 5 quả theo bất kỳ cách nào vào hai giỏ”, phải ghi rõ có cho giỏ trống không và chấp nhận các cách chia hợp lệ. Không dùng quy tắc một đáp án duy nhất của ví dụ 2 và 3 để chấm bài mở.

### 4.3. Dãy số và bước nhảy — thêm nhảy lùi và tính một bước

**Ví dụ:** nhân vật đứng ở số 7, bé cho nhảy lùi 3 bước để tới số 4.

- **Bên game:** nhân vật bé chọn đứng đúng điểm bắt đầu. Bé chọn kết quả hoặc thao tác bước nhảy theo chế độ bài; nhân vật nhảy qua các điểm rồi dừng ở kết quả. Chiều tiến và lùi được thể hiện rõ. Dãy số dài thì chia thành đoạn dễ nhìn hoặc cuộn, không thu nhỏ chữ số để nhét hết lên màn hình.
- **Bên quản trị:** chọn “Tìm số còn thiếu” hoặc “Nhảy tiến/lùi”. Mẫu nhảy nhập số bắt đầu, chiều nhảy, số bước và cách trả lời. Hệ thống tự tính điểm đến, không cho bước trung gian âm hoặc ngoài phạm vi được hỗ trợ.
- **Bài cũ:** dãy tăng từng đơn vị với đúng một ô trống vẫn giữ nguyên. Không đọc một dãy cũ thành bài nhảy lùi.

**Chưa cần làm:** nhảy nhiều phép tính liên tiếp. Chỉ bổ sung khi có màn cụ thể cần và bé vẫn hiểu được thao tác.

### 4.4. So sánh — thêm so sánh kết quả phép tính

**Ví dụ:** chọn dấu cho **3 + 2 … 6**.

- **Bên game:** hai bên thể hiện đúng hai giá trị cần so sánh; bên có phép tính thể hiện nhóm đồ vật hoặc phép tính rõ ràng. Bé chọn dấu. Nếu dùng cân, cân bắt đầu ngang và chỉ phản hồi sau câu trả lời đúng; không nghiêng trước để chỉ đáp án.
- **Bên quản trị:** mỗi bên chọn “Một số” hoặc “Một phép tính”, rồi nhập các số và phép cộng/trừ được hỗ trợ. Hệ thống tính hai bên trước khi xác định dấu. Không chỉ đổi chữ hiển thị trong khi phần chấm vẫn dùng số cũ.
- **Bài cũ:** hai nhóm và hai số trong 0–10 vẫn dùng quy tắc cũ. Chuyện Gấu và Nhím hiện đang dùng cùng mã lưu với so sánh nhưng đi vào màn kể chuyện; phải giữ đúng đường này.

So dài/ngắn dùng hình đồ vật phù hợp, không dùng cân nặng để biểu diễn độ dài. Không tự thêm cân ki-lô-gam.

### 4.5. Sắp xếp — cho tạo bài trên trang quản trị khi đã hỗ trợ đầy đủ

**Ví dụ:** đưa 2, 5, 3 vào thứ tự 2, 3, 5.

- **Bên game:** các thẻ số và chỗ đặt đủ lớn; kéo thả hoặc chạm chọn thẻ rồi chọn chỗ. Bé có thể đổi vị trí trước khi xác nhận. Bài dài được giới hạn số thẻ, không nhồi quá nhiều.
- **Bên quản trị:** nhập danh sách số và chọn tăng dần hoặc giảm dần. Ban đầu dùng các số khác nhau để yêu cầu rõ; nếu hỗ trợ số trùng thì phần chấm phải chấp nhận đổi chỗ những thẻ bằng nhau.
- **Bài cũ:** bài sắp xếp trong luyện thêm vẫn là luyện thêm, giữ cách lưu và cách thưởng đã duyệt. Việc có thêm mẫu tạo bài không biến các lượt luyện cũ thành màn chính.

Hiện mẫu này đang bị tắt trên trang quản trị. Chỉ mở sau khi tạo bài, kiểm tra, chơi thử và chấm phía máy chủ cùng hỗ trợ; không chỉ bỏ trạng thái tắt ở nút chọn.

### 4.6. Câu chuyện và điền số — thêm chỗ trống ở thành phần phép tính

**Ví dụ:** **3 + ? = 5**, bé chọn 2 để giúp bác Gấu sửa cầu.

- **Bên game:** khung phép tính có một vị trí còn thiếu. Bé chọn thẻ số; đồ vật và câu chuyện cùng thể hiện bài toán đó. Chọn đúng thì cầu được sửa hoặc nhân vật vượt qua trở ngại.
- **Bên quản trị:** chọn phép cộng/trừ và vị trí cần tìm: số đầu, số thêm/bớt hoặc kết quả. Nhập các số đã biết; hệ thống tìm số thiếu và chuẩn bị lựa chọn hợp lệ. Bài không có đáp án trong phạm vi được hỗ trợ sẽ bị báo lỗi.
- **Bài cũ:** chuyện cộng quả lê của Gấu và Nhím giữ đúng nội dung và cách chấm. Không đổi nhãn “câu chuyện” rồi áp mọi quy tắc điền số mới vào bài cũ.

Giai đoạn đầu chỉ một ô trống. Nhiều ô trống, điền dấu và bài có nhiều đáp án là lựa chọn sau, cần cách chấm riêng trước khi mở.

### 4.7. Ghép hình — thêm xoay hoặc ghép hai mảnh khi cần

**Ví dụ:** xoay một tam giác để đặt vào khe; hoặc ghép hai mảnh đã chọn thành hình mẫu.

- **Bên game:** hình mẫu và mảnh ghép nhìn rõ. Khi cần xoay có nút chạm dễ dùng, không bắt bé xoay bằng hai ngón tay. Hình khớp thì vào vị trí gọn; hình chưa khớp quay về nhẹ.
- **Bên quản trị:** chọn “Ghép vào khe”, “Ghép có xoay” hoặc “Ghép hai mảnh”. Chọn bộ hình chuẩn và góc xoay cho phép; không yêu cầu người quản trị tự vẽ đường viền hoặc nhập tọa độ. Mẫu hai mảnh chỉ dùng các bộ ghép đã được chuẩn bị và kiểm tra.
- **Bài cũ:** bốn hình phẳng và khe hiện có giữ nguyên; không tự bật xoay. Hình vuông có các góc xoay tương đương phải được chấm đúng, không ép một hướng tùy ý.

Đổi câu hỏi thành nhận biết khối lập phương hoặc khối hộp là dạng bài khác, không coi nó tự chạy được bằng mẫu ghép hình phẳng.

### 4.8. Thử thách cuối vùng — ghép các câu đã chơi trong vùng

**Ví dụ:** bác Gấu cần sửa cầu; bé làm ba câu cộng/chia nhóm đã quen để sửa từng đoạn cầu.

- **Bên game:** mỗi câu giải quyết một phần trở ngại. Có thể dùng lại cách chơi của câu thường; thay câu chuyện và đồ vật theo vùng. Sai được thử lại nhẹ nhàng, không mất phần đã làm đúng. Không làm thành cảnh đánh nhau hoặc gây sợ.
- **Bên quản trị:** chọn câu hoặc kiểu câu hệ thống đã hỗ trợ, thứ tự câu, câu chuyện và huy hiệu vùng. Hệ thống kiểm từng câu. Số bước chỉ được chọn trong giới hạn bố cục và cách chấm đã duyệt; trước mắt ưu tiên chuỗi ngắn như ba bước.
- **Bài cũ:** thử thách Rừng giữ nguyên các bước, cách chấm và thưởng. Không sửa dữ liệu cũ để biến nó thành thử thách cho mọi vùng.

Chỉ khi hoàn thành cả thử thách mới ghi hoàn thành màn; không thưởng hoàn thành vùng sau từng câu. Huy hiệu chỉ cấp một lần. Làm lại chỉ gồm những câu đã sai trong đúng lượt cũ. Thử thách ôn những việc bé đã chơi, không chứng nhận bé nắm trọn lớp 1.

## 5. Những cách chơi mới có thể chọn thêm

Không buộc làm tất cả. Mỗi lựa chọn chỉ đưa vào thực hiện khi có bài phù hợp và bạn thấy nó giúp bé chơi vui, dễ hiểu hơn.

| Lựa chọn | Bé thấy và làm gì? | Người quản trị cấu hình gì? | Kiểm tra quan trọng |
|---|---|---|---|
| Chục và đơn vị | Bó que và que rời; tạo số 34 bằng 3 bó, 4 que | Số cần tạo; chọn tạo số hoặc gom 10 que thành bó | 10 que thành **1 chục**; một bó không được ghi là 10 ở ô chục |
| Đo độ dài | Thước cạnh đồ vật; căn đầu vật vào 0 rồi đọc số đo | Đồ vật trong bộ chuẩn, độ dài theo đơn vị bài, chọn căn thước hoặc đọc số | Thước và vật cùng tỉ lệ; không coi 1 cm trong tranh là 1 cm thật trên mọi màn hình |
| Đồng hồ | Mặt đồng hồ, kim phút ở 12; chọn hoặc chỉnh giờ | Giờ từ 1 đến 12; chọn đọc giờ hoặc đặt giờ | Giữ hai kim đúng; có cách chạm thay kéo; trước mắt chỉ giờ đúng |
| Thứ và ngày | Thẻ thứ hoặc tờ lịch; xếp thứ, chọn hôm qua/ngày mai | Loại bài, thứ/ngày mốc; nếu có lịch thì chọn tháng/năm thật | Chủ nhật sang thứ hai đúng; ngày và thứ phải khớp; chỉ làm lịch tháng khi thật sự cần |
| Hình khối và vị trí | Chọn đồ vật dạng khối; đặt vật trên/dưới/trước/sau một mốc | Bộ đồ vật, khối cần chọn hoặc vị trí yêu cầu, mốc nhìn | Hình không gây nhầm; nói rõ trái/phải theo hướng nhìn nào; dùng tranh 2D |

**Chuyến xe buýt:** xe có 4 bạn, đón 2, trả 1; bé tìm 5 bạn còn lại. Có thể dùng cách thêm/bớt đồ vật hoặc tính từng bước, đổi quả thành hành khách. Trước hết coi đây là câu chuyện cho cách chơi phù hợp, chưa buộc làm một trò riêng.

## 6. Giữ tương thích với các trò và bài cũ như thế nào?

### 6.1. Phân biệt rõ bài đang có và bài nâng cấp

Mỗi bài mới có một dấu nhận biết **định dạng nâng cấp** trong dữ liệu bên trong. Người quản trị chọn mẫu bằng tên; hệ thống tự ghi dấu này, không bắt người quản trị tự chọn số phiên bản kỹ thuật.

| Bài được mở | Hệ thống xử lý thế nào? | Điều cần giữ |
|---|---|---|
| Bài cũ chưa có dấu định dạng mới | Đọc bằng cách đọc cũ, chấm theo quy tắc cũ | Không đòi bài cũ phải có giỏ thứ hai, chiều nhảy hoặc các thông số mới |
| Bài nâng cấp có định dạng được hỗ trợ | Đọc đúng mẫu mới, kiểm đủ thông số rồi cho chơi | Mẫu, câu hỏi, số lượng, thao tác và cách chấm phải khớp |
| Bài nâng cấp thiếu dữ kiện | Báo lỗi ở trang quản trị; bên game cho quay lại an toàn | Không đoán dữ kiện để chạy một bài khác |
| Bài có định dạng mới mà bản game chưa hỗ trợ | Chưa cho chơi; yêu cầu tải bản phù hợp hoặc báo bài chưa sẵn sàng | Không giả vờ đọc thành bài cũ |
| Bài cũ vốn hỏng hoặc có kiểu chưa được hỗ trợ | Báo đúng lỗi hiện có | Tương thích ngược không có nghĩa bỏ kiểm tra và chấp nhận dữ liệu sai |

**Ví dụ:** bài cũ “3 + 2” không có mục “số giỏ”. Nó vẫn chạy một phép cộng như trước. Bài mới “chia vào hai giỏ” phải có đủ hai số cần chia; thiếu một số thì bị chặn, không tự chuyển thành phép cộng 3 + 2.

### 6.2. Không tự chuyển các bài cũ sang cách chơi mới

- Không sửa hàng loạt dữ liệu các bài đã tạo chỉ vì phần mềm có thêm mẫu chơi.
- Không đổi mã của 10 màn Rừng, mã câu hỏi, vị trí đường chơi hoặc số phiên bản cũ.
- Không đổi cách hiểu các dữ liệu cũ; đặc biệt giữ câu chuyện Gấu và Nhím đi vào màn kể chuyện, giữ sắp xếp cũ ở luyện thêm và giữ thử thách Rừng.
- Không tăng giới hạn mặc định của bài cũ từ 0–10 thành 0–100 rồi làm thay đổi bài luyện sinh từ mẫu đó. Phạm vi lớn hơn phải là lựa chọn được kiểm tra của mẫu mới; lượng đồ vật trên màn hình vẫn vừa sức và dễ chạm.

Nếu người quản trị muốn dùng một bài cũ làm mẫu cho cách chơi mới, chọn **“Tạo bản sao để nâng cấp”**. Đây là nút đề xuất cần bổ sung. Bài sao chép là bản nháp riêng, có mã mới, không ghi đè bài gốc và chưa xuất hiện trên đường chơi. Người quản trị điền phần mới, kiểm, chơi thử và duyệt riêng.

Nút sửa thông thường của bài cũ vẫn dùng mẫu cũ. Nếu người quản trị chủ động sửa, giữ lịch sử phiên bản; đó là chỉnh sửa có chủ ý, không phải nâng cấp hàng loạt. Việc thay bản đang phát hành phải có kiểm tra và chơi thử bản mới.

### 6.3. Giữ đúng đề bé đã bắt đầu và các câu cần làm lại

Khi bắt đầu một lượt, lưu đúng bản bài và các câu của lượt ấy. Trong lúc bé đang chơi, người quản trị sửa bài hoặc phát hành bản khác thì lượt đang chơi vẫn dùng bản đã bắt đầu.

Ví dụ, bé đã sai câu **3 + 2**. Sau đó người quản trị tạo bài mới **4 + 2**. Khi bấm “LÀM LẠI CÂU SAI”, bé vẫn gặp **3 + 2**, không bị chuyển sang câu mới.

Quy tắc này áp dụng cho bài trên đường chơi, đề đã giao, lượt đang chơi dở và hàng chờ kết quả lúc mất mạng. Kết quả cũ phải giữ được nội dung đã làm và cách chấm của bản cũ. Không lấy nội dung mới nhất thay cho câu trong lịch sử.

### 6.4. Không làm thay đổi hồ sơ, thưởng và tiến độ

Ba hồ sơ vẫn độc lập. Nhân vật, trang phục, sao, quả sồi, đồ đã mua và lịch sử của mỗi bé giữ nguyên. Thêm vùng không tự đánh dấu Rừng đã hoàn thành. Gửi lại kết quả sau mất mạng không cấp thưởng lần nữa.

Giữ các luật thưởng đã duyệt cho bài chính, làm lại, nhiệm vụ bổ trợ, luyện thêm và đề được giao. Chơi thử bên quản trị không ghi thưởng hoặc tiến độ của bé.

### 6.5. Nếu cần tạm dừng cách chơi mới

Có thể tạm ngừng phát hành hoặc mở bài nâng cấp đang lỗi, trong khi bài cũ vẫn chơi được. Giữ dữ liệu và lịch sử, không xóa lượt chơi. Bản game cũ gặp dữ liệu mới không hiểu thì dừng an toàn, không tự chấm bằng quy tắc cũ. Chỉ quay lại bản phần mềm cũ khi đã kiểm tra nó đọc được dữ liệu cần giữ.

## 7. Một ví dụ đầy đủ từ cấu hình đến chơi

**Trước nâng cấp:** Kho game có bài A, “Gom táo”, cấu hình 3 quả ban đầu, thêm 2 quả, kết quả 5. Bé Mai đã chơi và có sao. Bài A tiếp tục hoạt động và giữ kết quả ấy.

**Tạo bài mới:** người quản trị chọn mẫu “Chia đồ vật vào hai giỏ”, đặt tên bài B “Chia táo cho hai bạn”, nhập tổng 5, giỏ Thỏ 2, giỏ Gấu 3. Hệ thống tính tổng, kiểm hai giỏ và lưu bản nháp riêng.

**Chơi thử:** trong cảnh Làng Phép Cộng, thấy 5 quả táo, hai giỏ và đúng nhân vật đang chọn để xem thử. Kéo hoặc chạm để chia. Chia 2 và 3 thì đúng; chia 1 và 4 thì phản hồi nhẹ và cho sửa. Không ghi sao cho Mai từ lượt xem thử này.

**Đưa ra chơi:** sau duyệt, bài B vào kho. Muốn nó là điểm số 4 của Làng Phép Cộng thì duyệt thêm vị trí ấy. Bài A và đề đã giao chứa bài A vẫn giữ nguyên. Không tự thay bài A bằng B vì hai bài cùng dùng táo.

## 8. Làm theo thứ tự nào để kiểm soát việc nâng cấp?

1. Chọn một nâng cấp có màn thật sự cần, ví dụ chia đồ vật vào hai giỏ. Chưa làm đồng loạt tất cả lựa chọn trong tài liệu này.
2. Chuẩn bị cách đọc và chấm riêng cho mẫu mới; giữ cách đọc bài cũ. Kiểm với dữ liệu của 10 màn Rừng và các mẫu bài cũ trên trang quản trị.
3. Làm màn game của mẫu mới bằng hình dùng chung, bổ sung phần còn thiếu; làm form cấu hình và phần chơi thử tương ứng.
4. Kiểm một bài mới từ tạo nháp đến chơi thử, duyệt vào kho và đưa vào đúng vị trí. Chỉ hiện mẫu để xuất bản khi game, máy chủ và trang quản trị đều đã hỗ trợ.
5. Bạn chơi thử trên màn hình thực tế, góp ý và xác nhận. Sau đó mới tiếp tục nâng cấp khác.

## 9. Kiểm tra thế nào để biết bài cũ vẫn an toàn?

| Tình huống cần thử | Kết quả cần thấy |
|---|---|
| Mở lại 10 màn Rừng sau nâng cấp | Đúng màn, dữ kiện, thao tác, nhân vật và luật thưởng đã duyệt |
| Mở bài cũ từ kho quản trị hoặc đề đã giao | Đọc đúng định dạng cũ, không yêu cầu thông số mới |
| Tạo bản sao để nâng cấp | Bài gốc không đổi; bản sao là nháp riêng |
| Bé đang chơi thì bài có bản mới | Lượt đang chơi và phần chấm giữ đúng bản ban đầu |
| Làm lại sau khi bài đã sửa | Đúng những câu đã sai, đúng dữ kiện cũ |
| Lượt cũ có kết quả chờ gửi lúc mất mạng | Gửi đúng bản bài, đúng hồ sơ, không thưởng trùng |
| Đổi giữa ba hồ sơ | Mỗi hồ sơ giữ nhân vật, tiến độ, ví và đồ của mình |
| Bản game chưa biết mẫu nâng cấp | Báo chưa sẵn sàng; không chấm nhầm thành trò cũ |
| Tắt gợi ý, tắt tiếng, giảm chuyển động, xoay máy | Bài vẫn hiểu được, không lộ đáp án, không mất câu hoặc nhảy sớm |

Kiểm bằng mã cho việc đọc/chấm/lưu dữ liệu; bạn chơi thử để duyệt cảm giác chơi và hình ảnh. Không gọi kiểm tra bằng mã thành công là đã nghiệm thu trải nghiệm.

## 10. Tài liệu liên quan cho người thực hiện

Tệp này là nơi đọc mô tả nâng cấp bằng tiếng Việt. Các mã và chi tiết triển khai được tra riêng khi viết chức năng:

- [Kế hoạch giai đoạn 3](../../CHANGELOG.md#docs-migrated-implementation-plan-2026-10-02): mục tiêu, 64 màn và các bước bạn được xem để duyệt.
- [Chi tiết thao tác và cách chấm](mechanic-contracts.md): từng kiểu chơi, phản hồi, hình học và điều kiện nhận đáp án.
- [Chi tiết quản trị và dữ liệu](content-admin-integration.md): phiên bản bài, vị trí đường chơi, lượt chơi, lưu kết quả và phát hành.
- [Bảng màn chơi](curriculum-level-map.md): danh sách 64 màn và 54 kịch bản bổ sung.
- [Kiểm tra và nghiệm thu](verification-and-release.md): các tình huống cần kiểm khi triển khai.

Nguồn mã đã đối chiếu: `apps/web/src/lib/game-builder.ts`, `apps/web/src/app/(admin)/games/new/page.tsx`, `packages/shared-types/src/content-runtime.ts`, `apps/game/src/services/pinnedRuntime.ts` và API chi tiết bài tại `apps/web/src/app/api/admin/games/[id]/route.ts`. Các khả năng nâng cấp, dấu định dạng mới và nút tạo bản sao trong tài liệu này vẫn là đề xuất, chưa được bổ sung vào mã nguồn.
