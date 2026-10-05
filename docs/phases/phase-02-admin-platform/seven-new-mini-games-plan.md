# Plan bổ sung 7 mini-game từ dạng bài trong đề toán

**Ngày:** 02/10/2026. **Trạng thái cập nhật 03/10/2026:** Founder đã duyệt triển khai; MG-01–07 đã có implementation source, tất cả còn chờ Founder manual QA. Lịch sử tiến độ chi tiết nằm tại các mục 10–17.

**Cập nhật góp ý Founder 02/10/2026:** MG-03 mở rộng thành đếm hình ghép (tam giác, vuông, chữ nhật, ngũ giác), không bó hẹp tam giác. Mỗi mini-game phải được bổ sung đồng thời vào lựa chọn Tạo game của Web Admin, có form thông số theo mẫu và chơi thử bằng runtime thật như các mini-game hiện có. Phạm vi góp ý đã được giữ nguyên trong plan được duyệt. Xem trạng thái triển khai ở mục 10.

**Phạm vi:** mở rộng thư viện mini-game dùng cho Admin tạo thủ công, nhập đề/OCR, chơi thử và đề thi của bé trong Phase 2; Phase 3 tái dùng sau này. Giữ Phase 1 đã nghiệm thu và trạng thái Phase 3 đang tạm dừng. Không tự thêm 7 trạm vào 10 seed, không tự đổi phân bổ 64 level.

**Artifact review:** yêu cầu bàn giao Antigravity là `RequestFeedback: true`, `UserFacing: true`. Phiên Codex này không có API tạo thẻ Antigravity Interactive Artifact Plan; file này là bản review được mở trong editor, chưa phải thẻ Plan native có nút duyệt/inline feedback. Không coi việc lưu file hoặc metadata là đã tạo thẻ native.

## 1. Kết luận phân tích và phạm vi cần duyệt

Đề xuất **7 mẫu game cho Admin, dùng 6 họ cơ chế**. Lớn nhất/bé nhất là hai mẫu riêng, cùng engine và asset, khác mục tiêu. Mỗi mẫu có nhiều câu/biến thể dữ liệu; không cần tạo một scene hoặc background cho từng câu.

| Mã plan tạm | Mini-game | Nguồn yêu cầu | Tương tác chính | Cách thể hiện |
|---|---|---|---|---|
| MG-01 | Rổ nhiều nhất / Số lớn nhất | Ý tưởng Founder | Chạm một đáp án | 3–4 rổ hoặc 3–6 thẻ số |
| MG-02 | Rổ ít nhất / Số bé nhất | Ý tưởng Founder | Chạm một đáp án | Cùng bố cục MG-01, đổi mục tiêu |
| MG-03 | Thám tử hình ghép | Hình 1 + góp ý Founder | Chọn số lượng theo loại hình | Đếm tam giác, vuông, chữ nhật, ngũ giác; gồm hình nhỏ và hình ghép lớn |
| MG-04 | Kiểm kê giỏ quà | Hình 2 | Chọn số cho từng loại đồ vật | Hai ô trả lời độc lập, ví dụ táo và cà rốt |
| MG-05 | Tìm hình quanh mình | Hình 3 | Chọn số cho từng hình dạng | Đồ vật có mặt hình tròn/vuông rõ ràng |
| MG-06 | Nối nhóm với số | Hình 4 | Chạm nhóm → chạm số; hỗ trợ kéo nối | 2–4 nhóm đồ vật, cột số xáo trộn |
| MG-07 | Nối tổng bằng hình | Hình 5 | Chạm phép cộng → chạm kết quả; hỗ trợ kéo nối | Hai nhóm token mỗi hàng và dấu cộng |

Ảnh đề chỉ mô tả yêu cầu toán; không dùng pixel, crop, trace hoặc tách ảnh thành asset. Dùng art hiện có hoặc generate độc lập theo Chibi Storybook. Tên MG là mã trong plan. Đã cấp `03N` cho engine cực trị dùng chung MG-01/02 sau khi kiểm tra: `03H–03L` dành cho đề xuất Phase 3, `03M` là proposal cinematic. Các họ còn lại chưa cấp ID runtime.

### Những thiếu hụt đã đối chiếu source

- `TapCountScene` hiện chạm từng vật để đếm; chưa có trả lời nhiều nhóm độc lập hay đếm theo hình dạng.
- `CompareBalanceScene` và compiler hiện so sánh hai phía hoặc chọn dấu; chưa có tìm cực trị trong nhiều rổ/dãy số.
- `SortingEggsScene` sắp xếp dãy; không thay thế được bài chỉ chọn số lớn nhất/bé nhất, vì đổi thao tác và mục tiêu.
- `PuzzleGateScene` ghép hình vào ô; chưa đếm hình ghép hoặc nhận diện hình dạng của đồ vật.
- `DragDropScene` cộng/trừ một tình huống; chưa nối nhiều phép cộng hình ảnh với nhiều kết quả.
- `game-builder.ts` và `content-runtime.ts` còn danh sách dạng hữu hạn. OCR trong `document-worker.ts` chỉ mô tả một số dạng cũ; thêm scene đơn lẻ chưa đủ để Admin nhập/tạo/chấm các bài mới.
- Có sẵn `soundService`, bảng yêu cầu, glyph số, `FeedbackSequence`, retry, practice và pinned preview/exam. Ưu tiên mở rộng chúng.

### Nguyên tắc giữ đúng nghĩa đề

Chuyển đồ vật sang táo/cà rốt chỉ khi giữ nguyên số lượng, phép tính, phân nhóm và mục tiêu. Đề hỏi **số lớn nhất** phải giữ chế độ thẻ số, không tự đổi thành đếm rổ. Đề hỏi **con vật** phải dùng con vật, không thay bằng quả. Đề hỏi bánh/thìa có thể dùng art mới cho bánh/thìa; bản táo/cà rốt là bài luyện tương đương do Admin chủ động chọn. Với hình ghép, phải giữ cấu trúc đoạn thẳng/giao điểm; nếu chưa chuyển được chính xác thì để chờ biên soạn, không tự biến thành bài ghép hình.

Mức Chiếc lá/Cành cây/Ngôi sao do nội dung và Admin duyệt quyết định, không gán cả một mechanic cố định vào một mức. Chỉ gắn topic/bài/trang SGK khi có nguồn Kết nối tri thức thực tế đã đối chiếu. Năm ảnh này không tự chứng minh xuất xứ hoặc mapping SGK.

## 2. Đặc tả 7 mini-game

### MG-01 — Rổ nhiều nhất / Số lớn nhất

**Cảnh:** sân thu hoạch trong rừng; avatar đã chọn và Nene ở hai góc dưới. Hàng 3–4 rổ cùng kích thước, bên trong là các sprite rời, nhìn thấy và đếm được toàn bộ.

- Chế độ rổ: ví dụ 2, 5, 3 củ cà rốt. Nene hỏi “Con chọn rổ có nhiều cà rốt nhất nhé.” Bé click/tap cả rổ có 5 củ.
- Chế độ số: ví dụ 3, 8, 1, 6 trên thẻ gỗ. Bé chạm 8. Hỗ trợ số 0–99 theo cấu hình; chế độ vật đếm ưu tiên 0–10, mặc định 1–10.
- Không ghi tổng dưới mỗi rổ trước khi trả lời, không thay đổi kích thước quả theo số lượng, không dùng chiều cao đống quả làm dấu hiệu đáp án. Đồ vật không chồng che nhau; chọn cả rổ bằng hitbox lớn.
- Mỗi câu mặc định có một cực đại duy nhất. Nếu đề thật có nhiều số cực đại bằng nhau, compiler nhận tập đáp án hợp lệ; chọn bất kỳ một vị trí đúng nếu đề yêu cầu “chọn một”. Nếu yêu cầu chọn tất cả thì không ép vào chế độ single-choice này.
- Đúng: rổ/thẻ nảy nhẹ, sparkle ở viền; sau khi chốt mới nhấn mạnh nhóm nhiều nhất; avatar ăn mừng, Nene vẫy, chime.
- Sai: chỉ rổ vừa chọn lắc nhẹ và bloop; không bật sáng rổ đúng khi gợi ý đang tắt. Ghi nhận câu sai để làm lại.
- Chơi mới: đổi bộ số/số lượng và vị trí đáp án, giữ mục tiêu max, miền số và asset hợp lệ; dùng seed chung client/server.

### MG-02 — Rổ ít nhất / Số bé nhất

**Cảnh và assets:** dùng chính family MG-01, không generate một bộ rổ/nền mới.

- Ví dụ 6, 2, 4 quả táo; bé chọn rổ có 2 quả. Chế độ số ví dụ 9, 0, 7, 4 → chọn 0.
- Yêu cầu luôn nói rõ “ít nhất” hoặc “bé nhất”. Không dùng kích thước rổ/quả để biểu diễn giá trị.
- Có thể có rổ rỗng để luyện số 0 khi Admin bật phạm vi có 0; trong một câu tất cả rổ phải dùng cùng loại vật để không lẫn câu hỏi so sánh loại trái cây.
- Feedback đúng/sai giống MG-01; khác ở lời hướng dẫn và dữ liệu mục tiêu min.
- Chơi mới giữ min, độc nhất cực tiểu ở bài mặc định; hỗ trợ đồng hạng của đề thật tương tự max. Kiểm tra riêng lỗi đọc nhầm max/min.

### MG-03 — Thám tử hình ghép

**Điểm quan trọng của hình 1:** đỉnh chung nối đến bốn điểm trên đáy, tạo **6 tam giác**, không phải chỉ 3 miếng nhỏ: 3 nhỏ + 2 ghép hai miếng + 1 lớn.

**Cảnh:** khung gỗ chứa sơ đồ hình học sạch; đường sô-cô-la, không trang trí chen vào đoạn cần đếm. Admin chọn loại hình cần tìm: **tam giác, hình vuông, hình chữ nhật hoặc ngũ giác**. Bé quan sát rồi chọn số lượng; ví dụ sơ đồ trong hình 1 hỏi tam giác có thể có thẻ 4/5/6. Đây là một engine đếm hình ghép theo cấu hình, không tạo bốn mini-game riêng.

- Đếm cả hình ghép, không chỉ đếm token rời. Câu hỏi và icon mục tiêu đổi đúng cấu hình: “Trong hình có bao nhiêu hình vuông?”, “Trong hình có bao nhiêu ngũ giác?”… Mặc định mỗi câu hỏi một loại; Admin có thể chọn nhiều loại để tạo các ô trả lời độc lập và retry riêng từng ô.
- **Tam giác:** family quạt 1–3 phần cho 1/3/6; n phần có n(n+1)/2 tam giác. Công thức này chỉ áp dụng family đỉnh chung/đáy thẳng, không dùng cho các sơ đồ khác.
- **Hình vuông:** family lưới ô vuông, gồm ô nhỏ và vuông ghép lớn. Ví dụ lưới 2×2 có 5 hình vuông. Có biến thể xoay cả sơ đồ trong mặt phẳng; không scale lệch hai trục biến vuông thành chữ nhật.
- **Hình chữ nhật:** family lưới/khung chữ nhật có các đường chia. Ví dụ lưới 2×2 có 9 hình chữ nhật nếu tính cả hình vuông, hoặc 4 hình chữ nhật không vuông. Form bắt buộc chọn quy ước `includeSquares` theo đúng đề; lời yêu cầu/giải thích phải nói rõ quy ước khi sơ đồ có cả hai loại, không tự áp dụng ngầm.
- **Ngũ giác:** family sơ đồ ngũ giác nhỏ/ghép lớn được kiểm toán sẵn, có thể chứa hình gây nhiễu. Đếm đa giác đơn có đúng 5 đỉnh sau khi gộp các điểm cùng nằm trên một cạnh thẳng; không yêu cầu phải đều, không đếm đường bao tự cắt. Mỗi mẫu có danh sách ngũ giác hợp lệ và đáp án kiểm chứng, không lấy số nét làm số cạnh.
- **Scope nghiệm thu MG-03 gồm đủ bốn loại trên.** Registry thiết kế mở rộng thêm loại hình/family sau này mà giữ cùng scene, form và compiler; loại chưa hỗ trợ phải báo rõ, không tự đổi sang tam giác.
- Muốn hỗ trợ sơ đồ khác từ đề: Admin chọn/dựng mẫu có vertices/segments và duyệt tập polygon hợp lệ; đồ thị tùy ý chưa có validator được đánh dấu cần biên soạn. Cạnh của hình ghép có thể gồm nhiều đoạn thẳng liên tục; loại bỏ polygon trùng, suy biến, cạnh thiếu hoặc tự cắt. Tọa độ/giao điểm phải nhất quán giữa render và compiler.
- Đúng: sau chốt đáp án, lần lượt làm nổi viền các hình hợp lệ từ nhỏ đến ghép lớn của **đúng loại đang hỏi**; không phát nhiều chime chồng nhau. Sai: thẻ chọn lắc, Nene suy nghĩ; giải thích trước retry chỉ khi người chơi yêu cầu gợi ý hoặc policy đã bật.
- Asset mới: đoạn dây/que thẳng và đầu nối tối giản, generate rời; icon ngũ giác thiếu phải generate theo family puzzle. Runtime đặt/xoay các đoạn theo tọa độ toán học, không nhờ AI vẽ nguyên sơ đồ quyết định đáp án. Highlight dùng lại segment có tint/alpha, không kéo dãn sprite hình để quyết định hình học.
- Sinh đề đổi family được duyệt, tham số cấu trúc, bố cục và thứ tự phương án; giữ targetShapes và quy ước hình chữ nhật của blueprint. Biến thể phải bảo toàn góc/độ dài tương ứng với loại hình, không thay đổi tỉ lệ tùy ý. Mỗi sơ đồ được kiểm toán trước render; nếu đủ biến thể đổi cấu trúc so với lượt trước.

### MG-04 — Kiểm kê giỏ quà

**Hình 2:** có 3 bánh và 2 thìa; cần hai câu trả lời, không chỉ một tổng là 5.

**Cảnh (Founder sửa sau manual review 02/10/2026):** một rổ ở giữa chứa toàn bộ các loại vật, không che nhau. Ví dụ game mẫu: 3 táo + 2 cà rốt. Bên dưới chỉ có ba thẻ số. Không còn bảng gỗ, ô điền bên cạnh hoặc icon nhỏ trên rổ.

- Mỗi lượt hỏi một loại: “Trong rổ có mấy quả táo?” → bé chọn số trực tiếp → hỏi tiếp cà rốt. Toàn bộ vật luôn hiện cùng lúc và giữ vị trí qua các câu; không đổi trang, không cần chạm ô trước.
- Vật tĩnh để bé quan sát và tự đếm, không là nút, không marker hoặc tổng chạy. Chỉ ba thẻ số tương tác. objectId vẫn ổn định trong dữ liệu.
- Mỗi nhóm là một câu con có ID ổn định. Cả hai được trả lời mới kết thúc item; giữ nguyên câu đã đúng khi “Làm lại câu sai”. Không bỏ mất nhóm thứ hai sau lần chọn đầu.
- Đúng: thẻ số pop và nhóm tương ứng bật nhẹ rồi đứng yên; sai: thẻ số vừa chọn wobble/bloop. Hoàn thành tất cả → chime tổng và avatar celebrate.
- Sinh đề đổi count từng nhóm, loại vật trong whitelist, bố trí và distractor; giữ số nhóm và khoảng đếm. Không sinh vật không có texture.
- Nếu cần giữ nguyên ngữ nghĩa bánh/thìa: generate hai sprite độc lập `cake_slice`, `spoon`; không lấy art từ ảnh đề. Hai sprite này chưa cần cho bản trái cây đầu tiên.

### MG-05 — Tìm hình quanh mình

**Hình 3:** đếm đồ vật có hình vuông và hình tròn trong một tập hỗn hợp. Đây là nhận diện hình dạng trong đời sống, không phải ghép token thuần hình.

**Cảnh:** góc đồ chơi/bàn picnic trong rừng, có bánh quy vuông, khung tranh vuông, cúc áo tròn, đĩa tròn… Dùng các mặt nhìn gần trực diện để hình học rõ ràng.

- Hai ô đáp án kèm icon hình vuông/tròn. Bé đếm các đồ vật rồi chọn số cho từng ô như MG-04.
- Quy ước **đếm mỗi đồ vật chính một lần**. Cửa sổ bốn ô không tự tính thành năm hình vuông; họa tiết bên trong không được đếm. Không dùng đồ vật trang trí ở background như đáp án.
- Hình vuông xoay vẫn là vuông; tránh góc nhìn phối cảnh khiến vuông thành hình thang. Không dùng hình tròn bị ép thành ellipse. Màu không quyết định loại hình.
- Đồ vật gán `shapeClass` và objectId được biên soạn/duyệt; compiler tính count từ danh sách này, không tin AI nhìn pixel để chấm.
- Phiên bản đầu vuông/tròn + vật gây nhiễu chữ nhật/tam giác; sau này mở rộng targetShapes theo bài đã duyệt. Không dùng màu và silhouette đồng thời để tiết lộ nhóm đúng từ đầu.
- Feedback từng ô như MG-04; sau kết quả đúng có thể outline đồ vật thuộc nhóm. Nếu chạm vật để tự đánh dấu, vật giữ nguyên vị trí/hình dạng; không bay về khay khiến bài dễ bằng đáp án tự lộ.
- Asset mới tối thiểu: hai đồ vật vuông + hai đồ vật tròn có silhouette rõ. Tái dùng bốn shape token để làm biểu tượng yêu cầu và vật gây nhiễu phù hợp.
- Sinh đề đổi số lượng, vị trí, xoay mặt phẳng nhẹ và phối hợp đồ vật đã có; targetShapes giữ theo blueprint. Geometry/art phải qua review trước khi dùng.

### MG-06 — Nối nhóm với số

**Hình 4:** 5 ong → 5, 3 cừu → 3, 1 heo → 1. Trọng tâm là ghép lượng với chữ số, cột đáp án không theo thứ tự hàng.

**Cảnh:** các khay trái cây/nhóm con vật bên trái, thẻ số gỗ bên phải. Mẫu reuse đầu tiên: 5 táo, 3 cà rốt, 1 lê.

- Cách chơi mặc định thân thiện điện thoại: chạm một nhóm, nhóm có viền chọn; chạm một thẻ số để nối. Có thể kéo từ điểm nối nguồn đến thẻ đích; không bắt bé vẽ đường chính xác.
- Điểm nối/hitbox gắn vào cả hàng và cả thẻ; khoảng snap dưới 50px theo tọa độ logical có kiểm tra responsive. Mỗi hàng chỉ một kết nối; nguồn đang chọn có thể bỏ chọn/đổi trước chốt.
- Dây nối mềm dùng segment sprite tái sử dụng; đường không che đồ vật/chữ số. Đường đi tự bố trí, giữ endpoint bám khay/thẻ khi resize. Không cần asset cho mọi đường cong có thể có.
- Đúng: dây vào chốt, thẻ bật nhẹ + sparkle, pop/chime. Sai: dây tạm rút lại, bloop, hàng còn trạng thái cần làm lại; không đổi thành kết nối đúng tự động.
- Mỗi hàng ghi đáp án độc lập; một item hoàn tất khi đã trả lời các hàng của lượt. Retry chỉ hàng sai, không đổi số lượng hoặc xáo lại bài cũ.
- Mặc định 2–4 nhóm có count khác nhau; nếu đề thật có count trùng thì dùng thẻ đích riêng theo slotId hoặc cho phép dùng lại thẻ số theo policy rõ ràng. Không bị buộc bài sai do khóa thẻ cùng giá trị.
- Chơi mới đổi count và xáo thẻ số theo seed; trên phone giảm hàng hiển thị trong một lượt nếu không đủ hitbox, không bỏ câu khỏi dữ liệu.
- Con vật là theme mở rộng: nếu nhập đề hỏi con vật, generate ong/cừu/heo rời theo Chibi. Reuse con vật hiện có chỉ khi đúng loài/pose phù hợp và manifest xác nhận; không mặc định actor Gấu/Nhím là sprite con vật của đề.

### MG-07 — Nối tổng bằng hình

**Hình 5:** các tổng đúng lần lượt **7, 5, 2, 8**. Một hàng là hai nhóm hình cộng lại, không phải nối theo màu.

**Cảnh:** bàn ghép quà rừng; mỗi hàng có nhóm trái + dấu cộng sprite + nhóm phải. Cột kết quả xáo trộn; avatar/Nene không che vật.

- Mẫu 2 táo + 5 táo → 7; 4 hình vuông + 1 hình vuông → 5. Bé chạm hàng rồi chạm kết quả; kéo nối là cách phụ, reuse engine MG-06.
- Giữ cả chế độ token đồ vật và token hình học. Nếu đề là lục giác thì không tự đổi thành tam giác: generate `shape_hexagon` hoặc Admin chủ động đổi sang bài luyện tương đương.
- Tổng mặc định trong 0–10, 2–4 hàng; có số 0 chỉ khi bài cấu hình dạy 0. Cần phân biệt rõ hai nhóm bằng khoảng trống; dấu cộng không nằm lẫn với token đếm.
- Không in tổng hoặc chuyển thành phép tính chữ số trước khi bé trả lời. Sau chốt đúng có thể gộp từng token thành một nhóm để giải thích; đếm đủ token, không tạo thêm/bớt trong animation.
- Chấm từng hàng bằng a+b phía server; distractor xáo trộn và có đáp án, hỗ trợ tổng trùng theo policy slot/value như MG-06. Không suy đáp án từ màu.
- Đúng: nối dây, hai nhóm tiến gần nhau rồi nảy nhẹ, sparkle/chime. Sai: chỉ dây/thẻ vừa chọn rút/lắc, bloop; nhóm token giữ số lượng ban đầu.
- Chơi mới đổi a/b trong miền được duyệt, thứ tự hàng/thẻ và asset hợp lệ; giữ phép cộng, số hàng và kiểu trình bày. Phạm vi >10 để mở sau khi có layout/hitbox được duyệt.

## 3. Inventory asset và kế hoạch generate

Đã tra shared/Phase 1 manifest và file thật; đã mở trực tiếp rổ, cà rốt và shape vuông để kiểm tra khả năng ghép. **File tồn tại không đồng nghĩa từng consumer mới đã được nghiệm thu.** Nhiều entry đang là `agent-art-reviewed-awaiting-Founder-QA`; giữ nguyên nhãn đó. Asset mới/reuse vẫn qua review ở màn sử dụng.

| Family/assetId đã có | Canonical file (dưới `apps/game/public/`) | Consumer | Quyết định |
|---|---|---|---|
| `wicker_basket` | `assets/shared/props/game/wicker-basket-v1.png` | MG-01/02 | Reuse, kiểm tra alpha/miệng rổ/đếm đủ quả khi đặt chồng |
| `tree_apple`, `carrot`, `berry`, `pear`, `mushroom` | `assets/shared/props/nature/tree-apple-v1.png`, `props/fruit/{carrot,berry,pear}-v1.png`, `props/game/mushroom-v1.png` dưới shared | MG-01/02/04/06/07 | Reuse theo whitelist; objectType dữ liệu phải map texture đúng |
| `number_tile`, `number_socket`, `number_glyphs` | `assets/shared/props/game/number-{tile,socket}-v1.png`; `assets/shared/props/ui/number-glyphs-v1.png` + frames JSON | Cả 7 mẫu | Reuse thẻ/ô/glyph, không bake số vào asset mới |
| `shape_circle/square/triangle/rectangle` | `assets/shared/props/puzzle/shape-*-v1.png` | MG-03/05/07 | Reuse token/icon mục tiêu; không coi token rời là sơ đồ hình ghép |
| `wooden_sign`, close/pause hiện có | `assets/shared/props/ui/wooden-sign.png` và mapping manifest hiện hành | Cả 7 mẫu | Reuse UI chuẩn, không tạo dashboard/card HTML |
| `loading_forest_clearing` | Lấy path canonical từ loader/shared registry | Các game bối cảnh rừng phù hợp | Reuse nếu giữ vùng thao tác trống; không mặc định cần 7 nền mới |
| Nene idle/wave/think/quiet_help, chosen hero và celebrate | Family character hiện có, resolver theo `chosenAvatarId` | Cả 7 mẫu | Reuse đủ 3 avatar selectable và cosmetics; không hardcode Bo |
| `chibi_star_sparkle`, `leaf_particle` | `assets/shared/fx/chibi-star-sparkle.png`, `leaf-particle.png` | Feedback | Reuse, pool/cap số lượng, cleanup khi đổi scene |

### Gap chắc chắn về chức năng — kiểm kê lại trước job

| AssetId đề xuất (chưa đăng ký runtime) | Số sprite | Dùng cho | Lý do và thời điểm |
|---|---:|---|---|
| `math_rope_segment`, `math_rope_joint` | 2 | MG-03/06/07 | Registry chưa thấy family phù hợp; sơ đồ/dây nối lắp bằng toán học; generate ở consumer đầu tiên |
| `shape_pentagon` | 1 | MG-03 | Icon mục tiêu ngũ giác, đúng 5 cạnh/đỉnh, mở rộng family puzzle; dùng lại cho consumer khác khi cần |
| `shape_object_square_cookie`, `shape_object_square_frame` | 2 | MG-05 | Có shape token nhưng thiếu đồ vật đời sống vuông rõ |
| `shape_object_round_button`, `shape_object_round_plate` | 2 | MG-05 | Có shape token nhưng thiếu đồ vật đời sống tròn rõ |

**Dự kiến tối thiểu 7 sprite mới** cho bản mặc định sau góp ý MG-03 (6 sprite trước + icon ngũ giác). Đếm này là dự toán, giảm nếu inventory sâu tìm được canonical family tương đương. Các sơ đồ tam giác/vuông/chữ nhật/ngũ giác dùng chung đoạn dây/chốt và dữ liệu hình học, không generate một ảnh cho mỗi đề. Không tạo nguyên background hoặc avatar mới chỉ để phân biệt game.

**Gap theo độ trung thành với đề:** `cake_slice`, `spoon` (2, MG-04); `animal_bee`, `animal_sheep`, `animal_pig` (3, MG-06); `shape_hexagon` (1, MG-07). Tối đa 6 sprite thêm cho các ví dụ này nếu phải giữ chính xác đối tượng. Khi Admin chọn loại chưa có, UI báo chưa hỗ trợ/generate-review trước publish, không lấy ảnh OCR làm texture và không load khóa asset tùy ý.

### Prompt base và chủ thể cho từng job

Prompt chung: “Một sprite 2D độc lập, Chibi Storybook đồng bộ family đã duyệt, viền nâu sô-cô-la #5C3D2E 3–4px, pastel ấm, matte, tối đa hai lớp bóng, camera trực diện, silhouette sạch, căn giữa với padding an toàn, PNG alpha thật, không chữ/số/đáp án/ổ khóa, không nhân vật hoặc nền dính chung.” Chọn canvas đủ nét rồi xuất runtime-size theo budget dự án; ghi kích thước/contentFrame/anchor trong registry. Background nếu thật sự cần thì opaque, layer riêng.

| Chủ thể | Yêu cầu riêng |
|---|---|
| Đoạn dây/que | Một đoạn thẳng nằm ngang, bề dày đều, hai đầu nối được không hở; tránh nút thắt/trang trí gây hiểu nhầm đỉnh |
| Đầu nối | Một chốt nhỏ tròn mềm, cùng chất liệu với đoạn dây; không giống token đếm trong sơ đồ |
| Bánh quy vuông | Bốn cạnh bằng, góc rõ, nhìn trực diện, không nghiêng phối cảnh; họa tiết không tạo hình nhỏ cần đếm |
| Khung tranh vuông | Silhouette vuông rõ, một đồ vật duy nhất, không lưới/ô vuông phụ; lòng khung đơn giản |
| Cúc áo tròn | Silhouette tròn chuẩn; lỗ nhỏ không bị hiểu là các vật đếm riêng |
| Đĩa tròn | Góc nhìn thẳng từ trên xuống, tròn chuẩn, không ellipse, nền alpha sạch |
| Bánh/thìa nếu cần | Từng sprite riêng, bánh không ghi số, thìa đủ to khi thu nhỏ; giữ silhouette dễ nhận biết |
| Ong/cừu/heo nếu cần | Một con/sprite, Chibi 1:2, không cụm nhiều con; cánh/sừng/chân không bị cắt |
| Lục giác nếu cần | Sáu cạnh/góc rõ, cùng family puzzle, không chữ/số và không méo sau scale |
| Ngũ giác cho MG-03 | Đúng năm cạnh/góc, silhouette sạch, cùng family puzzle, không chữ/số; chỉ làm icon mục tiêu, sơ đồ đếm vẫn dựng từ geometry |

Negative prompt chung: 3D, photorealistic, shiny plastic, neon, black outlines, harsh shadows, dashboard, web icon, text, English words, watermark, baked counts, opaque background, clipped edges, duplicated objects, perspective distortion. Prompt sidecar, generator/job/provenance và preview alpha bắt buộc. Không ghi asset đã generated/art-approved trước khi thật sự làm.

## 4. Contract animation, âm thanh và thao tác

Áp dụng `chibi-art-director`, `create-game-assets`, `game-ui-ux`, `phaser-game-juice`. Baseline mới hơn trong docs: **autoHints OFF**, **showLevelRequirements ON**, browser voice default. Quy tắc 3 giây chỉ chạy khi bật gợi ý; không mute→tự bật hint. Bảng yêu cầu Việt ngắn hỗ trợ chơi tắt tiếng, không có nút lẫn trong bảng.

| Trạng thái | Hình ảnh/animation | Âm thanh |
|---|---|---|
| Chờ thao tác | Avatar/Nene idle dùng family sẵn; đồ vật giữ vị trí ổn định để đếm | Không đọc lặp vô hạn |
| Hover/focus/chọn nguồn nối | Viền ấm, scale nhẹ; nguồn đang chọn phân biệt rõ không cần chỉ bằng màu | Pop nhỏ khi chọn, tránh spam hover |
| Chạm/nhấn | Squash 1.15×0.85, khoảng 120ms, yoyo `Back.easeOut` | `playPop()` |
| Đúng | Snap/nảy, sparkle có giới hạn, đúng hero celebrate/Nene wave, giữ kết quả dễ nhìn | `playCorrectChime()`, lời khen Việt khi bật voice |
| Chưa đúng | Lắc khoảng 8px, 80ms × vài nhịp; dây tạm rút lại, Nene think | `playSoftRetry()`, khích lệ dịu; không buzzer/X đỏ |
| Hoàn thành item/game | Dùng `FeedbackSequence` cho hiệu ứng hữu hạn + result hold trước chuyển | Fanfare đúng một lần theo flow hiện có |
| Gợi ý khi bật | Sau 3s idle, Nene/cue gợi cách quan sát; không đáp án tự điền | `speakPrompt()` đọc yêu cầu thực tế của blueprint |
| Mute/reduced-motion | Đủ viền chọn và trạng thái tĩnh; bỏ shake/scale/particle mạnh | Tôn trọng effects/voice/music và audio unlock |

Không tạo MP3 riêng cho mọi hoán vị số. Reuse `audio.ts` và voiceClient; prompt đổi theo đề practice, tránh đọc câu cũ. Tiếng Việt/độ trễ tùy browser theo AUDIO-001 còn OPEN; không hứa một giọng giống nhau trên mọi máy. Voice không được là điều kiện để hoàn tất game. Pause/hidden/shutdown dừng audio và timer; thao tác nhanh không chồng lời.

Hitbox đáp án/nhóm tối thiểu 64×88px theo contract; close 76×76, hit area ≥80×80, `safeX = round(max(90,min(220,(width-1920)*0.15+90)))`, `safeY=110`. Kiểm tra kích thước chạm thực sau canvas scaling; phone landscape phải reflow số hàng/rổ/thẻ khi cần, không chỉ thu nhỏ toàn màn. Portrait dùng rotate-state hiện có. Không hover-only, có touch và keyboard focus/confirm.

Lifecycle: khóa submit trong lúc chốt một đáp án, chống double-tap/multi-touch, pause không làm mất kết nối, resize dựng lại từ model và giữ câu đã trả lời; hủy callbacks/tween/particle khi leave. Finite feedback mới tham gia gate chuyển màn, idle loop không tham gia. Không chuyển scene trước khi giải thích/khen thưởng đủ nhìn; reduced-motion không để gate kẹt.

## 5. Dữ liệu, Admin/OCR và chấm điểm dùng chung

### Contract đề xuất

| Họ mechanicType đề xuất | Mẫu Admin | Dữ liệu chính |
|---|---|---|
| `select_extreme` | Lớn nhất, Bé nhất | `target: max/min`, `presentation: numbers/groups`, các optionId + value hoặc group/count/objectAssetId, range/tiePolicy |
| `count_composite_shapes` | Đếm hình ghép | targetShapes (triangle/square/rectangle/pentagon), familyId, tham số mẫu/lưới, geometry/template revision, includeSquares, options theo target; compiler dựng vertices/segments và tập polygon hợp lệ |
| `count_by_category` | Đếm từng loại | objects có objectId/categoryId/assetId; targetCategories, answer options cho từng groupId |
| `count_by_shape` | Đếm đồ vật theo hình | objects có objectId/assetId/shapeClass, targetShapes; đếm top-level object |
| `match_quantity` | Nối nhóm với số | groups có groupId/count/assetId; answer slotId/value; reuse policy nếu trùng |
| `match_picture_sum` | Nối tổng bằng hình | rows có rowId/a/b/tokenAssetId; answer slotId/value, sumRange/reuse policy |

Tất cả dùng asset whitelist canonical, không URL/texture tùy ý từ OCR. `deterministicValidation` tính lại từ input hợp lệ ở compiler server; không tin `isValid`, expectedAnswer hoặc score do client/AI gửi. Lớn/bé gửi optionId để phân biệt vị trí trùng; nối gửi slotId và kiểm giá trị/mapping phía server.

Mỗi ô/hàng là questionId ổn định `levelId:group:<id>` hoặc `levelId:row:<id>`. Một câu gốc nhiều ý vẫn là **một exam item**, gồm nhiều subquestion; không tạo thưởng riêng cho từng dây nối. Ghi lần trả lời đầu cho từng câu con, kể cả sai; retry dùng queue chỉ câu sai và giữ seed/geometry/content version, không âm thầm sửa attempt đầu thành đúng. Giải thích/chạm tự đếm không phải submit. Hợp nhất cơ chế hoàn thành với preview/campaign/exam để chỉ gửi final proof sau khi đủ subquestion và feedback.

### Web Admin — lựa chọn, form thông số và chơi thử bắt buộc cho cả 7 mẫu

**Mỗi mini-game hoàn tất phải xuất hiện ngay trong bộ chọn dạng game ở trang Tạo game, kèm form phía dưới thay đổi theo mẫu đã chọn và nút Chơi thử như các game hiện có.** Đây là deliverable cùng lượt với game, không để phần Admin thành công việc bổ sung về sau. Có 7 lựa chọn dễ hiểu cho Admin dù bên trong dùng 6 họ mechanic; MG-01 và MG-02 là hai lựa chọn riêng.

Form dùng component/theme Web Admin hiện hành; runtime chơi thử là Canvas Phaser thật. Các field dưới đây bổ sung cho field chung đang có (tên, lời yêu cầu tiếng Việt, vùng/mục tiêu học tập, mức độ và metadata theo workflow hiện hành), không thay đổi yêu cầu lưu nháp/publish đã thống nhất.

| Lựa chọn Tạo game | Thông số cần có ở form phía dưới |
|---|---|
| MG-01 — Lớn nhất / Nhiều nhất | Chế độ dãy số hoặc rổ; thêm/xóa thẻ hoặc rổ; giá trị từng số/số lượng từng rổ; loại vật canonical khi dùng rổ; phạm vi chơi mới; quy tắc đồng hạng. Mục tiêu max tự khóa theo mẫu. |
| MG-02 — Bé nhất / Ít nhất | Các field tương tự MG-01; tùy chọn cho phép 0/rổ rỗng; mục tiêu min tự khóa theo mẫu. |
| MG-03 — Đếm hình ghép | Chọn loại cần đếm (tam giác/vuông/chữ nhật/ngũ giác, một hoặc nhiều loại); chọn family sơ đồ; tham số riêng của family như số phần quạt hoặc số hàng/cột lưới; mẫu ngũ giác đã kiểm toán; quy ước tính hình vuông vào chữ nhật; phương án số cho từng loại; phạm vi biến thể. Hiển thị sơ đồ và đáp án compiler tính để Admin kiểm tra, không yêu cầu Admin tự nhập expectedAnswer tùy ý. |
| MG-04 — Đếm từng loại đồ vật | Thêm/xóa nhóm; chọn loại vật có asset; số lượng mỗi nhóm; phương án số theo nhóm; bố cục trong miền hợp lệ; cấu hình phạm vi sinh đề. |
| MG-05 — Đếm đồ vật theo hình dạng | Loại hình cần hỏi; chọn đồ vật canonical kèm shapeClass được duyệt; số lượng mỗi loại/vật gây nhiễu; phương án số cho từng loại; vị trí/xoay hợp lệ và phạm vi biến thể. |
| MG-06 — Nối nhóm với số | Thêm/xóa nhóm, loại vật/số lượng từng nhóm; danh sách thẻ số; xáo thẻ; policy dùng lại thẻ hoặc slot riêng khi count trùng; giới hạn số nhóm/phạm vi chơi mới. |
| MG-07 — Nối tổng bằng hình | Thêm/xóa hàng, số lượng hai vế a/b từng hàng, loại token (đồ vật/hình); danh sách kết quả/distractor; tổng tối đa; policy tổng trùng; xáo hàng/thẻ và phạm vi chơi mới. |

- Có giá trị mẫu hợp lệ khi chọn từng game để Admin chơi thử ngay; thêm/xóa hàng/nhóm có giới hạn và lỗi tiếng Việt ngay tại field. Đáp án được compiler tính từ thông số, không phải nguồn chân lý do Admin hoặc OCR gõ vào.
- **Chơi thử dùng đúng draft/form revision hiện tại:** validate → lưu/tạo revision nháp theo cơ chế hiện có → lấy preview ticket → vào cùng scene/blueprint/asset/animation/sound/chấm điểm như game của bé. Không chỉ hiển thị ảnh tĩnh, mockup hoặc JSON. Nếu form thay đổi, lần chơi thử tiếp theo phải lấy thông số mới; acceptance của revision cũ không tự áp cho revision mới.
- Cho phép Admin thao tác đúng/sai, hoàn thành, thử lại và xem biến thể chơi mới trong sandbox; không ghi tiến độ, thưởng hoặc attempt của hồ sơ bé. Dùng hero preview resolver hiện có, không hardcode một hero vào runtime gameplay.
- Trang Sửa game mở lại đủ thông số đã lưu và đúng mẫu, giữ thứ tự/ID nhóm/hàng/geometry; từ Kho game tiếp tục Chơi thử được như mẫu cũ. Khi mẫu chưa có đủ capability/asset thì không cho publish nội dung không chạy được.
- MG-03 phải có mẫu tạo/chơi thử hợp lệ cho cả bốn loại hình; schematic preview trong form phục vụ biên soạn, còn nút Chơi thử phải mở gameplay tương tác thật. OCR đi vào cùng cấu trúc form để Admin xem/sửa trước khi duyệt.
- **Điều kiện xong từng mẫu:** lựa chọn Tạo game + form + lưu/sửa payload + server validation + chơi thử thật + game client cùng được kiểm tra; không ghi “mini-game hoàn tất” chỉ vì scene đã chạy riêng.

### Điểm tích hợp phải cập nhật khi được duyệt

1. **Shared:** `packages/shared-types/src/index.ts` mở rộng mechanic/interaction union; `content-runtime.ts` validate payload, compile questions/expected và score; thay mapping câu con nhất quán giữa campaign/practice/exam. Không tạo compiler thứ hai.
2. **Game:** registry scene/lazy loading, `models/regionPath.ts`, `models/lessonSession.ts`, resolver asset, round model mới và `services/pinnedRuntime.ts`. Audit fallback `screens[mechanic] || '03'`: mechanic đã publish phải route đúng, unknown không giả chạy TapCount. Preview và exam chỉ khai báo capability sau khi template hoạt động.
3. **Admin:** `apps/web/src/lib/game-builder.ts`, form new/edit, infer/extract payload, `game-store.ts`/validate/preview acceptance. Bổ sung đủ 7 lựa chọn và form thông số ở mục Web Admin ngay cùng lượt hoàn thiện từng game; Chơi thử đúng draft hiện tại bằng runtime thật. Tách field theo template, không nhồi 6 họ vào BuilderValues cũ. “Sửa game” phải round-trip giữ groups/options/geometry/targetShapes/includeSquares; infer unknown không mặc định count.
4. **OCR:** `document-worker.ts`, heuristic và schema payload/source review. Nhận dạng từ khóa max/min trước “dãy số”, đếm theo hình trước bài ghép hình. Bài hình ảnh phải nhận counts/categories/operands từ trang ảnh với evidence/confidence; không suy từ mỗi rawText. Chưa chắc → payload null/chờ Admin, không default 5 táo hoặc 2 hình.
5. **Server:** `learning-validation.ts`, version compiler/exam validation, question ID coverage. Không trust count/expected gửi từ browser. Audit SQL CHECK/allowlist mechanic; chỉ migration nếu thật sự có constraint cần mở rộng. Content/runtime revision mới làm preview acceptance cũ cần review theo policy hiện có, không sửa lịch sử lượt đã hoàn thành.
6. **Tài liệu:** sau duyệt mới đồng bộ Master Plan/FULL_SCREEN_FLOW/screen inventory/package prompts/manifest với ID chính thức. Khi implementation thêm tính năng/scripts/config, đồng bộ README, SETUP và template môi trường cùng lượt theo quy tắc; không đọc `.env*`. Bản plan này không thêm ENV, service, dependency hay migration.

### Sinh đề chơi lại và giữ bài gốc

`practice.ts` mở rộng theo mechanicType cho đủ 6 họ, áp dụng seed gốc và game Admin. Client/server tái dựng giống nhau từ version + seed + base blueprint; không random bằng Math.random riêng trên client. Bảo toàn constraints/số câu con/target, không làm thay đổi mục tiêu toán. Nếu đủ không gian đề thì tránh lặp nguyên bài trước; dùng số lần thử hữu hạn, không vòng lặp vô tận. Dạng chưa có randomizer trả về base blueprint an toàn như hiện tại, không throw chỉ vì mechanic mới.

Source hiện đã có unknown-mechanic fallback `return level`, nhưng descriptor/source không hợp lệ vẫn có throw ở đầu `practiceBlueprint`. Audit caller để lỗi dữ liệu chuyển về UI recovery/back an toàn, không đưa exception ra lifecycle Canvas. Chấm/publish payload sai vẫn phải reject server, không vì “zero-freeze” mà chấm đúng giả. Đối chiếu path `pinnedBlueprint()` vì đang compile pinned gameplayData; practice phải lấy đúng blueprint biến thể và server biết seed/version, không chơi câu mới mà chấm đáp án cũ.

“Làm lại câu sai” giữ đúng instance; “Chơi mới” mới đổi seed. Practice không sửa campaign progress, không cấp thưởng/unlock lặp và không sửa phiên đề thi đã nộp. Thưởng exam giữ ownership/idempotency/proof như hiện có.

## 6. Thứ tự thực hiện sau khi duyệt

| Bước | Công việc | Kết quả review được |
|---|---|---|
| A | Chốt 7 mẫu, tie/reuse policy, phạm vi số, tên/ID và asset-to-consumer matrix; đồng bộ docs owner | Screen/flow/animation contract, layout reference cho trạng thái chính và mobile |
| B | Shared compiler/registry/round model tối thiểu cho MG-01; reuse art đã có, review gap riêng | Admin tạo mẫu Lớn nhất, preview và game thật hoạt động |
| C | Founder manual xem MG-01 → sửa/accept; MG-02 reuse engine nhưng review riêng lời dẫn/min/0 | Hai mẫu cực trị accepted riêng |
| D | MG-04 reuse trái cây + multi-answer; Founder review xong mới qua MG-05 | Đếm nhóm hoạt động, retry từng nhóm đúng |
| E | Generate/review gap đồ vật đời sống của MG-05, code đầy đủ → Founder QA | Đếm theo hình accepted |
| F | Generate/review family dây/chốt thiếu; MG-06 code → Founder QA | Tap-tap/drag nối nhóm với số accepted |
| G | MG-07 reuse engine dây nối + sums, shape token; generate lục giác nếu cần → Founder QA | Cộng hình nối đúng, duplicate totals không deadlock |
| H | MG-03 reuse dây/chốt, generate icon ngũ giác còn thiếu; thêm geometry/templates cho tam giác/vuông/chữ nhật/ngũ giác và form/preview Admin → Founder QA | Cả bốn loại tạo/sửa/chơi thử được, đếm hình nhỏ/ghép lớn và giải thích đúng; quy ước chữ nhật rõ |
| I | Audit đủ 7 mẫu, OCR thật, round-trip edit, replay/retry/version/scoring và docs | Báo cáo checks + evidence Founder; chỉ release capability đã hoàn tất |

Mỗi màn lặp: **asset gap → generate riêng phần thiếu → art review → code hoàn chỉnh → checks/dev server → Founder manual xem → sửa → nghiệm thu**. Không generate hết asset của 7 game rồi mới code. Khi chưa nghiệm thu ghi `implemented-awaiting-Founder-QA`, không ghi DONE. Chuẩn bị dữ liệu/kiểm toán độc lập được tiến hành trong lúc chờ, nhưng không vượt gate màn kế tiếp.

Trong mỗi bước B–H, “code hoàn chỉnh” bao gồm **scene + compiler/validation + lựa chọn Tạo game + form thông số + lưu/sửa + Chơi thử trong Web Admin**. Founder review qua đường Tạo game → nhập thông số → Chơi thử, đồng thời kiểm tra đường vào client/exam; không dồn toàn bộ phần Admin sang bước I.

Generate runtime assets chỉ sau khi plan/layout cần thiết được duyệt. Nếu muốn thêm animal/cake theme ngay từ đầu thì đẩy đúng gap vào consumer tương ứng, không thay theme trái cây và mất nội dung plan khác. Không tự mở Chrome hoặc browser test; không commit/push.

## 7. Kiểm chứng và điều kiện nghiệm thu

### Checks tự động cần có khi triển khai

- Compiler/scorer: max/min 0, số hai chữ số, tie; nhiều group; duplicate slot/value; cộng 0/tổng 10/tổng trùng; reject ngoài phạm vi, thiếu option, ID trùng, unknown asset/geometry, giả expected.
- Geometry MG-03: quạt 1/2/3 phần → 1/3/6 tam giác; lưới 2×2 → 5 vuông, 9 chữ nhật gồm vuông hoặc 4 chữ nhật không vuông theo policy; ngũ giác có đủ mẫu riêng/ghép lớn với đáp án đã kiểm toán. Tập polygon không trùng; loại điểm thẳng hàng dư, hình suy biến/tự cắt/cạnh thiếu; nhận diện vuông/chữ nhật vẫn đúng khi xoay, không méo hình khi sinh đề; sơ đồ unsupported không tự suy.
- PRNG: nhiều seed × tất cả template, đúng constraints/asset coverage, cùng seed đúng cùng câu/đáp án client-server; retry giữ nguyên; bounded generation/fallback an toàn. Không claim phải đổi cấu trúc khi chỉ có một biến thể hợp lệ.
- Multi-answer/feedback: không kết thúc sau hàng đầu; đủ item proof, retry chỉ sai; double tap không submit hai lần; failure save có recovery; finite feedback không chờ idle loop; pause/resize/shutdown không callback cũ/treo Canvas.
- Preview/exam/version: đúng scene capability, cold texture files/frames/preload thực, cùng payload/answers; persisted original version giữ lịch sử; practice chấm blueprint mới, reward một lần, isolation childId.
- OCR fixtures đủ 5 dạng ảnh và hai cực trị; câu có ảnh nhưng rawText thiếu số phải cần review; edit/infer/serialize giữ payload, không biến mọi bài “dãy số” thành number_line.
- Admin cho cả 7 lựa chọn: form đúng mẫu/field, default hợp lệ, đổi thông số → preview đúng revision mới, lưu/sửa round-trip, lỗi nhập rõ và không mất dữ liệu. MG-03 kiểm đủ tam giác/vuông/chữ nhật/ngũ giác và includeSquares; sandbox completion/replay không ghi thưởng/tiến độ bé. Manual kiểm form/Canvas thực tế vẫn do Founder thực hiện.
- Chạy typecheck/build Game+Web và regression hiện có cho practice, lesson loop, exam security/content/closet; bổ sung test hành vi có ý nghĩa vào suite phù hợp. Lượt lập plan chưa chạy các checks này vì chưa đổi runtime.

### Founder manual QA từng mẫu

Touch/mouse/keyboard, phone landscape/tablet/desktop; portrait rotate-state; đồ vật không bị che hoặc quá nhỏ; ba avatar + phụ kiện giữ đúng; prompt thực tế/mute/audio blocked/reduced-motion; đúng/sai/retry/chơi mới; nối không nhầm hàng/đáp án; close/pause/về đúng path; chờ feedback đủ nhìn. Với MG-05 cần xem trực tiếp art để xác nhận nhận diện hình đúng. Với MG-03 kiểm đủ bốn loại tam giác/vuông/chữ nhật/ngũ giác, nhìn rõ hình ghép lớn và quy ước tính hình vuông vào chữ nhật. Với Web Admin, chọn từng mẫu ở Tạo game, điền form, lưu/sửa rồi Chơi thử đúng thông số như các mini-game hiện có.

Mỗi mẫu nghiệm thu khi tạo/sửa/preview/publish được từ Admin, vào game/đề thi đúng mechanic, chấm server đúng, animation/sound hoạt động, replay sinh biến thể hợp lệ, retry chỉ câu sai và Founder đã xác nhận trải nghiệm. Build PASS không tự đóng manual QA.

## 8. Nội dung đề xuất Founder duyệt

- [x] Duyệt đúng 7 mẫu ở mục 1, hai cực trị có cả rổ và dãy số, dùng 6 họ engine.
- [x] MG-03 theo góp ý Founder phải hỗ trợ tam giác/vuông/chữ nhật/ngũ giác trong cùng engine/form; không nghiệm thu phiên bản chỉ có tam giác.
- [x] Mỗi game có ngay lựa chọn Tạo game, form thông số riêng và Chơi thử thật trong Web Admin trước khi ghi hoàn tất.
- [x] Duyệt tap chọn là chính; game nối có tap-tap + kéo nối tùy ý.
- [x] Duyệt reuse trái cây cho bài mẫu; khi nhập đề thật phải giữ đối tượng/mục tiêu hoặc Admin xác nhận bài chuyển thể.
- [x] Duyệt generate tối thiểu 7 sprite gap (đã thêm icon ngũ giác); 6 sprite bánh/thìa/con vật/lục giác chỉ khi consumer cần.
- [x] Duyệt lộ trình từng màn ở mục 6; không sửa 10 seed hoặc tự mở Phase 3.

Nếu Founder góp ý một mục, chỉ chỉnh đúng mục đó; bảo toàn bảng, đặc tả và quyết định của các phần khác. Approval của plan chưa phải bằng chứng manual acceptance hoặc production release.

## 9. Nguồn đã dùng để lập plan

- [Router và workspace rules](../../../router/AGENTS.md), [phase delivery map](../README.md), [shared asset workflow](../shared-asset-screen-workflow.md).
- [Phase 1 inventory](../phase-01-mvp-client/screen-inventory.md), [asset prompts §8A/8B](../phase-01-mvp-client/02-asset-generation.md), [animation/runtime contract](../phase-01-mvp-client/03-client-ui-animation.md).
- [Phase 2 handoff](README.md), [resource package](02-assets.md), [exam package](04-exam-client.md); Master Plan §3.5 và flow/inventory gameplay hiện hành.
- Source: `packages/shared-types/src/{index,content-runtime,practice}.ts`; `apps/web/src/lib/{game-builder,document-worker,learning-validation}.ts`; `apps/game/src/models/{regionPath,lessonSession}.ts`, `services/{audio,pinnedRuntime}.ts`, `ui/feedbackSequence.ts`, scenes hiện có và shared/Phase1 asset manifests.

**Lịch sử lượt lập plan:** chỉ thêm plan và link điều hướng; chưa code/generate trong lượt đó. Lượt triển khai theo approval được ghi riêng dưới đây.


## 10. Triển khai sau approval — MG-01 / 03N, 02/10/2026

**Gate hiện tại: `implemented-awaiting-Founder-QA`.** Approval “ok duyệt bắt đầu làm theo plan” cho phép triển khai; chưa thay thế việc xem và nghiệm thu từng màn ở mục 6. Mẫu kế tiếp là MG-02 sau khi MG-01 được nghiệm thu. Không tự mở Phase 3.

- **Game:** `SelectExtremeScene` (key `Gameplay03NScene`), chạm số lớn nhất hoặc rổ nhiều nhất; reuse toàn bộ rổ/fruit/glyph/background/actors/FX canonical. Có squash 120ms, sparkle/chime, wobble/bloop dịu, actor pose đúng chosenAvatarId, hints/preference, close/pause, reduced motion và keyboard. Không cần generate sprite mới cho MG-01.
- **Admin:** lựa chọn “Số lớn nhất / Rổ nhiều nhất” tại Tạo game, form thêm/xóa 3–6 thẻ hoặc 3–4 rổ, loại vật, từng giá trị, miền chơi mới và tie policy. Sửa game giữ payload/ID, compiler tự tính đáp án. Lưu nháp rồi chơi thử cùng scene thật; từ preview có khởi động lại bài gốc và thử biến thể. Acceptance biến thể không thay acceptance của bài gốc.
- **Scoring/replay:** compiler và server nhận optionId; hỗ trợ chọn một đáp án đồng hạng. Practice dùng seed từ persisted runId cho client/server, giữ miền số/asset/metadata; retry giữ bài gốc; preview/practice exam không cấp thưởng hoặc sửa profile. Runtime revision `phase2-pinned-v2-extreme`; bản nháp chưa có proof của revision này cần chơi thử lại trước publish theo policy hiện hành.
- **Campaign:** catalog/payload/attempt mang `contentVersionId`; API sync/chốt màn MG-01 kiểm active published Grade1 version, placement và các trạm published trước đó, tính đúng/sai từ compiler và ledger thưởng một lần. Practice MG-01 không thưởng/unlock lại (10 seed giữ 5 sồi cũ). Stale/hidden/deleted version bị reject thay vì chấm đề mới; offline event cũ giữ nguyên nhưng cần xử lý khi Admin đổi revision. Guest-to-account import còn dùng pipeline seed, chưa mở cho màn Admin động; đây là giới hạn integration cần giải quyết trước release, không claim full guest/offline QA.
- **OCR:** dãy số lớn nhất đọc đủ 3–6 số mới được ánh xạ. Bài hình chưa đọc đủ quantity giữ pending/manual; có nút chuyển sang form thông số mẫu do Admin chủ động biên soạn. Không tự tạo skill/topic SGK.
- **Contract và asset consumers:** [03N layout/state sidecar](mockups/03N-select-extreme.prompt.md), [screen inventory](screen-inventory.md); shared manifest bổ sung consumer 03N, giữ status/provenance/file của từng asset.
- **Kiểm tra:** Game/Web typecheck và production build PASS. `check-extreme.cjs`, `check-extreme-exam.cjs`, `check-practice.cjs`, `check-lesson-loop.cjs`, `check-exam-security.cjs` PASS. Test MG-01 gồm 256 seeds/bộ cấu hình, ties, cold assets/3 heroes, hitbox responsive, pointer/keyboard/reduced motion, Admin create/edit/detail/preview SQL, campaign sync/completion/prerequisites/once-only reward, exam/retry/practice và bridge seed. Auth/ticket interfaces của test Admin là fixture; bridge dùng Phaser lifecycle stub, chưa thay manual QA. Fixture sorting trong lesson-loop đã đổi từ bài nf_008 có ô null sang blueprint sort hợp lệ; giữ toàn bộ assertion.
- **Regression còn đỏ ngoài MG-01:** `check-phase2-integration.cjs` dừng ở fixture MFA (null.status, dòng 44); `check-admin-style.cjs` còn kỳ vọng màu hex cũ thay vì semantic token CSS. Không ghi toàn bộ Phase 2 PASS; không đổi production auth/theme để vượt fixture.
- **Manual QA còn thiếu:** kiểm form thật, ba avatar, phone landscape/tablet/desktop, portrait rotate-state, audio/mute/hints, đúng/sai/replay/close/pause và publish/đề thi thật. Rig phụ kiện hiện chỉ có anchors cho `closet_turn`; chưa có anchors được duyệt cho pose think/celebrate/encourage. MG-01 giữ equippedItems/identity như LessonScene hiện hành; phần hiển thị phụ kiện trên các pose này chưa đạt tiêu chí plan, phải xác nhận/gắn rig đúng trong vòng sửa QA, không suy tọa độ từ ảnh pose khác.

**URL và cách xem:** server hiện chạy tại Web `http://localhost:3000/games/new`, Game `http://localhost:5174/preview.html` (preview cần ticket, không mở URL Game trực tiếp). Đăng nhập Admin → chọn lớp/vùng → chọn mẫu MG-01 → để mẫu rổ 2/5/3 hoặc đổi chế độ dãy số → Validate → Lưu nháp và Chơi thử. Khi hoàn thành dùng “Chơi mới — thử biến thể”; dùng “Chơi thử / Khởi động lại” để trở lại bài gốc trước xác nhận. HTTP cả hai entry trả 200; chưa tự mở browser.

**Deployment:** không thêm ENV, dependency hoặc migration cho MG-01. Khi deploy, redeploy cả Web và Game để compiler/runtime revision khớp; giữ cấu hình local/Vercel hiện hành. README, SETUP và template môi trường đã đồng bộ trong lượt này.


### Danh sách file của lượt triển khai

Chỉ thay working tree; chưa commit/push/deploy. `.env.example` chỉ được append comment bằng write-only, không đọc nội dung. Dev Web được restart sau build do Next build/dev dùng chung cache `.next`; entry Web và Game đã kiểm lại HTTP200.

**Shared compiler và replay**

- [packages/shared-types/src/content-runtime.ts](</Users/trunglk/Documents/trung-github/MathElementary/packages/shared-types/src/content-runtime.ts>)
- [packages/shared-types/src/index.ts](</Users/trunglk/Documents/trung-github/MathElementary/packages/shared-types/src/index.ts>)
- [packages/shared-types/src/practice.ts](</Users/trunglk/Documents/trung-github/MathElementary/packages/shared-types/src/practice.ts>)
- [packages/shared-types/src/extreme-practice-content.ts](</Users/trunglk/Documents/trung-github/MathElementary/packages/shared-types/src/extreme-practice-content.ts>)
- [packages/shared-types/src/select-extreme.ts](</Users/trunglk/Documents/trung-github/MathElementary/packages/shared-types/src/select-extreme.ts>)

**Game client và registry**

- [apps/game/public/assets/shared/asset-manifest.json](</Users/trunglk/Documents/trung-github/MathElementary/apps/game/public/assets/shared/asset-manifest.json>)
- [apps/game/src/main.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/game/src/main.ts>)
- [apps/game/src/models/lessonSession.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/game/src/models/lessonSession.ts>)
- [apps/game/src/models/regionPath.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/game/src/models/regionPath.ts>)
- [apps/game/src/preview-entry.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/game/src/preview-entry.ts>)
- [apps/game/src/scenes/LessonScene.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/game/src/scenes/LessonScene.ts>)
- [apps/game/src/scenes/SummaryRetryScene.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/game/src/scenes/SummaryRetryScene.ts>)
- [apps/game/src/services/examRuntime.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/game/src/services/examRuntime.ts>)
- [apps/game/src/models/extremeLayout.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/game/src/models/extremeLayout.ts>)
- [apps/game/src/scenes/SelectExtremeScene.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/game/src/scenes/SelectExtremeScene.ts>)

**Web Admin/API**

- [apps/web/src/app/(admin)/documents/[jobId]/review/page.tsx](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/app/(admin)/documents/[jobId]/review/page.tsx>)
- [apps/web/src/app/(admin)/games/[id]/edit/page.tsx](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/app/(admin)/games/[id]/edit/page.tsx>)
- [apps/web/src/app/(admin)/games/[id]/preview/page.tsx](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/app/(admin)/games/[id]/preview/page.tsx>)
- [apps/web/src/app/(admin)/games/new/page.tsx](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/app/(admin)/games/new/page.tsx>)
- [apps/web/src/app/api/learning/catalog/route.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/app/api/learning/catalog/route.ts>)
- [apps/web/src/app/api/learning/complete-level/route.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/app/api/learning/complete-level/route.ts>)
- [apps/web/src/app/api/learning/sync-attempts/route.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/app/api/learning/sync-attempts/route.ts>)
- [apps/web/src/lib/content.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/lib/content.ts>)
- [apps/web/src/lib/document-worker.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/lib/document-worker.ts>)
- [apps/web/src/lib/exam-store.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/lib/exam-store.ts>)
- [apps/web/src/lib/game-builder.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/lib/game-builder.ts>)
- [apps/web/src/lib/learning-validation.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/lib/learning-validation.ts>)
- [apps/web/src/components/admin/extreme-fields.tsx](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/components/admin/extreme-fields.tsx>)
- [apps/web/src/lib/extreme-builder.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/lib/extreme-builder.ts>)
- [apps/web/src/lib/extreme-campaign.ts](</Users/trunglk/Documents/trung-github/MathElementary/apps/web/src/lib/extreme-campaign.ts>)

**Regression checks**

- [scripts/check-lesson-loop.cjs](</Users/trunglk/Documents/trung-github/MathElementary/scripts/check-lesson-loop.cjs>)
- [scripts/check-extreme-exam.cjs](</Users/trunglk/Documents/trung-github/MathElementary/scripts/check-extreme-exam.cjs>)
- [scripts/check-extreme.cjs](</Users/trunglk/Documents/trung-github/MathElementary/scripts/check-extreme.cjs>)

**Tài liệu/template môi trường**

- [README.md](</Users/trunglk/Documents/trung-github/MathElementary/README.md>)
- [SETUP_AND_DEPLOYMENT.md](</Users/trunglk/Documents/trung-github/MathElementary/SETUP_AND_DEPLOYMENT.md>)
- [docs/FULL_SCREEN_FLOW.md](</Users/trunglk/Documents/trung-github/MathElementary/docs/FULL_SCREEN_FLOW.md>)
- [docs/MASTER_PLAN.md](</Users/trunglk/Documents/trung-github/MathElementary/docs/MASTER_PLAN.md>)
- [docs/phases/phase-02-admin-platform/README.md](</Users/trunglk/Documents/trung-github/MathElementary/docs/phases/phase-02-admin-platform/README.md>)
- [docs/phases/phase-02-admin-platform/screen-inventory.md](</Users/trunglk/Documents/trung-github/MathElementary/docs/phases/phase-02-admin-platform/screen-inventory.md>)
- [docs/phases/phase-02-admin-platform/seven-new-mini-games-plan.md](</Users/trunglk/Documents/trung-github/MathElementary/docs/phases/phase-02-admin-platform/seven-new-mini-games-plan.md>)
- [docs/phases/phase-02-admin-platform/mockups/03N-select-extreme.prompt.md](</Users/trunglk/Documents/trung-github/MathElementary/docs/phases/phase-02-admin-platform/mockups/03N-select-extreme.prompt.md>)
- [.env.example](</Users/trunglk/Documents/trung-github/MathElementary/.env.example>)


## 11. Tiếp tục theo yêu cầu Founder — MG-02 / 03N, 02/10/2026

Founder yêu cầu “tiếp tục làm tiếp đi”: chuyển sang MG-02, giữ MG-01 chưa nghiệm thu. Đây là cập nhật tiếp nối mục 10, không xóa lịch sử gate hoặc tự đánh dấu acceptance. MG-01 và MG-02 đều `implemented-awaiting-Founder-QA`; MG-03–07 vẫn planned.

- **Admin:** thêm mẫu “Số bé nhất / Rổ ít nhất”; form Tạo/Sửa/OCR review nhận đúng target min, labels và prompt bé nhất/ít nhất. Template khóa max/min; builder không để trạng thái max từ mẫu khác lọt vào mẫu min. Edit giữ IDs/thứ tự/ties/domain. Miền min=0 cho phép số 0/rổ rỗng; lỗi miền hoặc đồng hạng unique chặn lưu. Preview dùng scene 03N và cùng cơ chế khởi động lại/thử biến thể; biến thể không làm proof bài gốc.
- **Game:** reuse scene/asset family MG-01, không generate art trùng. Compiler/chấm/replay đã hỗ trợ min; test riêng chọn cực tiểu, cực đại là đáp án sai, hai rổ rỗng đồng hạng và số 0. Giữ input animation/pop, feedback chime/sparkle hoặc wobble/retry sound, reduced motion, chosenAvatarId và lifecycle recovery.
- **OCR:** chỉ map min khi đọc đủ dãy 3–6 số; hỗ trợ bé/nhỏ/ít nhất. Câu vừa hỏi max vừa hỏi min hoặc thiếu số lượng hình giữ manual review; không sinh ngẫu nhiên đáp án từ ảnh thiếu dữ liệu. Worker schema hỗ trợ target max/min. Không tự gán xác nhận SGK.
- **Checks:** `node scripts/check-extreme.cjs` PASS; `node scripts/check-extreme-exam.cjs` và `--minimum` PASS: real SQL/Admin version round-trip, preview, campaign/prerequisites/ledger, exam/retry/practice và bridge; auth/ticket/Phaser interfaces vẫn fixture. Game/Web typecheck và production build PASS; practice regression PASS. các regression MFA/style cũ và gap guest-import/phụ kiện/visual/audio trong mục 10 vẫn mở.
- **File bổ sung/sửa ở lượt MG-02:** `apps/web/src/lib/{game-builder,extreme-builder,document-worker}.ts`, `apps/web/src/components/admin/extreme-fields.tsx`, ba page Tạo/Sửa/OCR review, `scripts/check-extreme{,-exam}.cjs`; cập nhật source-of-truth README/SETUP/MASTER_PLAN/FULL_SCREEN_FLOW, phase README/inventory/03N sidecar/plan và comment template môi trường. Không sửa seed/migration/dependency/runtime revision.
- **Server:** Web `/games/new` và Game `/preview.html` HTTP 200 sau build; không mở browser.
- **Xem:** `/games/new` → “Số bé nhất / Rổ ít nhất” → rổ mẫu 2/5/3 (đáp án 2), hoặc đổi thẻ số; đặt min=0 rồi nhập 3/0/0 với tiePolicy any → Lưu nháp và Chơi thử. Thử chọn 3 sai, chọn một rổ 0 đúng, rồi “Chơi mới”.
- **Triển khai:** không ENV/key mới; giữ local/Vercel hiện hành, redeploy Web/Game và worker OCR nếu chạy riêng. Chưa deploy hoặc tạo dữ liệu thật. MG-03 là màn kế tiếp, phạm vi đủ bốn loại hình như plan, không suy nghiệm thu MG-01/MG-02 từ test PASS.


## 12. Tiếp tục theo yêu cầu Founder — MG-03 / 03O, 02/10/2026

Founder yêu cầu “tiếp tục đi”: triển khai **Thám tử hình ghép** đủ tam giác/vuông/chữ nhật/ngũ giác. Giữ các mục10/11 là lịch sử, không đánh dấu MG-01/MG-02 accepted. MG-01–03 `implemented-awaiting-Founder-QA`; MG-04–07 planned. [Contract bố cục/state/geometry/asset](mockups/03O-count-composite.prompt.md).

- **Shared:** thêm `composite-shapes.ts`, compiler count_composite/03O và stable IDs theo từng targetShape. Quạt1/2/3 cho1/3/6; grid2×2 cho5 vuông,9/4 chữ nhật theo includeSquares; nhà ngũ giác có1/2/4 hình với0/1/2 đường chia. Duyệt simple cycles từ vertices/segments, dedupe/reduce collinear/area/crossing/classify; render dùng đúng coordinates. Form chỉ hỗ trợ bốn family hữu hạn (grid1–2 hàng/1–3 cột, rotation0/90/180/270). Graph bất kỳ từ ảnh chưa hỗ trợ, không tự đổi thành tam giác.
- **Game:** CountCompositeScene / Gameplay03OScene dùng LessonScene, icon mục tiêu, diagram trên bảng gỗ, ba thẻ số chọn bằng pointer/keyboard. Chạm pop/squash, đúng pulse/sparkle + lần lượt tô vùng xanh ngọc có viền teal đậm cho từng polygon nhỏ đến lớn; giữ mỗi hình rõ khoảng1.3 giây trước khi chuyển; sai wobble/bloop và không lộ outlines. Debounce đến hết FeedbackSequence; reduced-motion static reveal/hold, resize/shutdown/recovery an toàn, chosenAvatarId và preference hiện hành. Gap phụ kiện gameplay mục10 vẫn mở.
- **Assets:** reuse nền/bảng/thẻ số/3shape/actors/FX/audio canonical. Generate mới độc lập bằng built-in image_gen đúng3 sprite đã dự toán: math_rope_segment, math_rope_joint, shape_pentagon (file trong shared/props/geometry/); xem trực tiếp, kiểm alpha và content frame, có prompt/provenance/consumer03O. Raw PNG giữ nguyên, frame có safe margin để bỏ noise alpha thấp ngoài sprite. Không crop mockup/ảnh đề; không tạo thêm avatar/background. Founder visual QA pending.
- **Admin:** mẫu “Thám tử hình ghép” trong Tạo/Sửa, form family/parameters/multiple targets/includeSquares/rotation/option order và đáp án compiler. Lưu version/Validate/preview dùng scene thật; Edit giữ version cũ. OCR chỉ hỗ trợ manual biên soạn khi đếm hình trong ảnh, không đoán graph hoặc biến thành ghép hình/đếm táo. Nút dùng mẫu có warning khớp đề gốc. Form nhiều target tạo câu con riêng, không chỉ một tổng.
- **Practice/retry/exam/campaign:** practice đổi cấu trúc trong family đã chọn + xoay + phương án, giữ target/policy; shared runId hash đảm bảo client/server khớp. Retry giữ câu đúng trong carryForward, làm lại đúng câu sai. Preview biến thể không là proof gốc. Campaign checks version/placement/prerequisites và đủ mọi questionId; ledger một lần, practice/completed replay không farm reward. Guest import/offline stale limits mục10 còn mở.
- **Checks:** typecheck Game/Web PASS; check-composite (256 seeds/config, bốn loại, policies/rotations, cold assets/3heroes, pointer/keyboard/finite feedback/retry/reduced-motion/resize/recovery, campaign rewards) PASS. check-extreme và check-extreme-exam (+--minimum) PASS, bổ sung actual SQL Admin multi-target version/preview/exam retry/practice/campaign proof; bridge03N/03O PASS. check-practice/check-lesson-loop/check-exam-security PASS. Auth/ticket và Phaser interfaces vẫn fixture; không browser/DB thật. Production build Game/Web PASS; Web /games/new và Game /preview.html HTTP200 sau restart, không mở browser. Regression MFA/style cũ chưa đóng.
- **File nhóm:** shared composite/compiler/types/practice + persisted-run variant helper; client CountCompositeScene/main/lessonSession/regionPath/LessonScene/preview bridge; Admin CompositeFields/composite-builder/template builder/Tạo/Sửa/OCR review/preview; campaign version resolver/sync/learning validation; worker manual guard; scripts geometry và isolated SQL/bridge; shared registry/3PNG/3prompt; source-of-truth docs và comment .env.example. Không sửa10 seed/schema/dependency hoặc commit/push/deploy.
- **Xem:** Admin `/games/new` → “Thám tử hình ghép” → mẫu quạt3 phần → chọn6. Thử lưới2×2 và mục tiêu vuông/chữ nhật, bật/tắt tính vuông →5 và9/4; nhà ngũ giác biến thể3 →4. Lưu nháp → chơi thử; thử câu sai, nhiều target và chơi mới.
- **Deployment:** revision mới `phase2-pinned-v3-composite` thayv2 cho tất cả mẫu; redeploy Web/Game cùng revision và worker nếu chạy riêng. Không ENV/key/migration mới, giữ cấu hìnhlocal/Vercel. Preview acceptance revision cũ phải chơi thử/xác nhận lại; không đổi điểm/lịch sử đã nộp. MG-04 là màn tiếp theo theo plan, không suy accepted từ headless checks.


## 13. Handoff MG-04 — 02/10/2026

Founder yêu cầu tiếp tục sau MG-03; giữ nguyên các mục đã duyệt và lịch sử MG-01–03. Đã triển khai MG-04 `count_by_category` / 03P. Trạng thái `implemented-awaiting-Founder-QA`, chưa accepted. MG-05–07 planned, Phase1 DONE/10 seed giữ nguyên, Phase3 paused.

- Shared compiler: whitelist5 asset,2–3 nhóm với stableID, count/options/range/layout/seed validation, đáp án từng nhóm; replay deterministic thay count/asset/layout/options, ít nhất một count khác, unknown fallback an toàn.
- Canvas: dấu từng vật độc lập, không điền tổng; page3/10 vật theo displayScale, xem đủ trang rồi chạm ô/chọn số. Pointercancel/debounce, keyboard, resize giữ marks/seen, animation/sound/reduced-motion/preferences và hero continuity theo base. Retry chỉ nhóm sai, carryForward giữ nhóm đúng.
- Admin Tạo/Sửa/OCR manual có form đầy đủ và preview thật. OCR số lượng chưa chắc/asset chưa có giữ raw/manual; không đổi bài thành đếm tổng, không suy SGK. Preview Chơi mới tách acceptance version gốc.
- Server: campaign active version/placement/prerequisite/đủ câu/ledger một lần; exam đủ response, retry carryForward, practice persisted-run seed và immutable first score. Isolated DB, không publish/migrate DB thật.
- Asset audit: reuse táo/cà rốt/dâu/lê/nấm và shared actor/UI/FX/background; không generate hoặc crop ảnh. [Contract03P](mockups/03P-count-category.prompt.md) ghi layout/input/payload/QA.
- Kiểm tra: `node scripts/check-categories.cjs` (256 seeds/config, compiler/OCR, marks/paging/real hit areas,3heroes/5cold sprites/retry/reduced-motion/rewards); `node scripts/check-extreme-exam.cjs` (+--minimum) thêm Admin version/preview/exam/campaign/bridge03P. Headless/SQL PASS không thay thế manual QA; build/typecheck được ghi trong báo cáo lượt này. MFA/style regression cũ và phụ kiện rig gameplay còn mở.
- Deployment: revision `phase2-pinned-v4-categories` thayv3; redeploy Web+Game và worker riêng khi phát hành, acceptance cũ cần xác nhận lại. Không ENV/key/dependency/migration mới. MG-01–04 vẫn chờ Founder QA art/audio/input/Admin/publish/assignment thật. Chưa commit/push/deploy.

**Evidence chốt MG-04:** typecheck/build Game+Web PASS; categories/composite/extreme/exam-SQL (--minimum)/practice/lesson/exam-security/admin-edit-cache PASS. Web đã restart sau build, Game /preview.html HTTP200; không mở browser hoặc nghiệm thu manual. Các regression MFA/style cũ chưa sửa.


**Files MG-04 thêm/sửa trong lượt này (working tree, không commit):**

- Shared: `packages/shared-types/src/count-category.ts`, `content-runtime.ts`, `index.ts`, `practice.ts`, `extreme-practice-content.ts`.
- Game: `apps/game/src/scenes/CountCategoryScene.ts`, `models/categoryLayout.ts`, `main.ts`, `models/lessonSession.ts`, `models/regionPath.ts`, `scenes/LessonScene.ts`, `preview-entry.ts`, `public/assets/shared/asset-manifest.json`.
- Admin: `apps/web/src/components/admin/category-fields.tsx`, `src/lib/category-builder.ts`, `game-builder.ts`, `document-worker.ts`, `src/app/(admin)/games/new/page.tsx`, `games/[id]/edit/page.tsx`, `games/[id]/preview/page.tsx`, `documents/[jobId]/review/page.tsx`.
- Server: `apps/web/src/lib/extreme-campaign.ts`, `learning-validation.ts`, `src/app/api/learning/sync-attempts/route.ts`.
- Checks: `scripts/check-categories.cjs`, `check-extreme-exam.cjs`.
- Docs: README/SETUP_AND_DEPLOYMENT, `.env.example` chỉ append comment (không đọc), phaseREADME/inventory/plan/03P sidecar, MASTER_PLAN/FULL_SCREEN_FLOW. Web /games/new HTTP200 sau restart; Game /preview.html HTTP200.


## 14. Sửa MG-04 theo ảnh Founder — 02/10/2026

Founder không nghiệm thu UI §13: vật lệch khỏi bảng, ô gỗ bên phải và icon nhỏ trên cùng làm cách chơi khó hiểu. Bản §13 giữ lại như lịch sử, **layout/paging/markers/arm của bản đó đã bỏ**, contract03P và đặc tả MG-04 ở trên là bản hiện hành.

Thay bằng một wicker_basket canonical lớn ở giữa, chứa toàn bộ vật cùng lúc (0–30,2–3 loại), không chồng hoặc đổi vị trí khi chuyển câu. Ba số phía dưới chọn ngay; câu ngắn “Trong rổ có mấy quả táo? Con chọn số nhé.” rồi đến cà rốt/loại tiếp theo. Bỏ bảng, field/pager, icon trạng thái, marker vật, seen-page gate và Enter arm. Giữ subquestionIDs/retry/practice/scoring/rewards/actor/preferences/feedback lifecycle, sửa feedback đúng theo nhóm và sai theo thẻ số. Form Admin mô tả đúng luật mới. Không generate asset, không đổi schema/ENV/key; reuse wicker_basket qua registry.

Revision hiện `phase2-pinned-v5-category-basket`, cần Web+Game/worker riêng cùng phiên bản khi phát hành; acceptance cũ chơi thử lại. Checks mới xác nhận direct input, hiện đủ30 vật trên phone, positions ổn định qua hai câu, không overlay/field/pager/markers; shared seed và SQL regression vẫn giữ. Founder manual visual/audio QA tiếp tục pending; chưa commit/push/deploy. Files: CountCategoryScene/categoryLayout/count-category/content-runtime/category-fields/shared manifest/check-categories và các tài liệu liên quan.

**Evidence bản sửa rổ:** typecheck/build Game+Web PASS, check-categories (tổng0–30,4display widths, direct input, stable positions,256 seeds/config, avatars/retry/rewards) PASS; check-extreme-exam actual isolated Admin/preview/exam/campaign/bridge PASS. Game preview HTTP200; Web restart sau build. Không browser/manual nghiệm thu tự động.


**Review tiếp MG-04 (02/10/2026):** Founder yêu cầu giỏ nhỏ hơn và vật rải lung tung nhưng phải nằm trong giỏ. Basket cao420 thay620; seeded scatter trong ellipse lòng giỏ, góc±12°, giữ khoảng cách giữa các silhouette và không cắt qua miệng rổ. Toàn bộ vật vẫn hiện; vị trí không đổi khi chuyển câu. Reuse art, không ENV/key/dependency/migration mới. Runtime hiện `phase2-pinned-v6-category-scatter`; phát hành redeploy Web+Game/worker riêng đồng bộ, acceptance cũ chơi thử lại. Giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Manual visual/audio QA tiếp tục pending, chưa commit/push/deploy.

**Evidence scatter:** check-categories PASS (mọi tổng0–30,32 seeds×4 viewport; ellipse envelope/no-overlap/determinism/đổi câu), typecheck và build Game/Web PASS. Sửa categoryLayout, CountCategoryScene, runtime revision, check-categories và tài liệu/ENV example comment; không đọc ENV. Web restart sau build, Founder visual QA pending.


**MG-04 review03/10/2026 — tỷ lệ theo ảnh2:** Founder bác tỷ lệ giỏ420/fruit64; sửa sang giỏ190/fruit84 ở bài mẫu đúng mức DragDropScene, không scale nhỏ cả hai. Trộn vị trí có jitter/xoay, cho phép che nhẹ và nhô qua miệng rổ, sort theo y để vẽ sau–trước; vẫn thấy đủ và giữ vị trí qua câu. Bản này thay ràng buộc ellipse/no-overlap ở review trước. Current revision `phase2-pinned-v7-category-pile`, redeploy Web+Game/worker riêng khi phát hành và refresh preview. Không ENV/key/dependency/migration mới; giữ cấu hìnhlocal/Vercel, không cần lấy key mới. Founder visual/audio QA pending; không commit/push/deploy.

## 15. Tiếp tục MG-05 — Tìm hình quanh mình / 03Q (03/10/2026)

Founder tiếp tục triển khai sau MG-04. Giữ nguyên nội dung và lịch sử các mục trước; chỉ thêm tiến độ cho MG-05. MG-05 `count_life_shapes`/03Q đã tích hợp vào Shared, runtime Phaser, form Admin Tạo/Sửa, OCR review thủ công và preview thật. Trạng thái `implemented-awaiting-Founder-QA`; MG-06/07 còn planned. MG-01–05 vẫn cần Founder manual QA, không đổi sang accepted.

- **Luật chơi:** một bảng gỗ chứa 4–12 vật phẩm; bé đếm loại hình được hỏi (vuông/tròn/chữ nhật/tam giác) rồi chạm một trong ba thẻ số lớn. Có thể hỏi nhiều hình theo từng câu; vật và vị trí được giữ xuyên câu, hình mục tiêu và câu tiếng Việt đổi rõ ràng. Vật xếp rải nhẹ/xoay nhẹ, không chồng che gây hiểu nhầm. Không yêu cầu kéo nối, tự đánh dấu hay phân loại vật bằng phỏng đoán.
- **Nội dung/đáp án:** payload chứa objectId, canonical assetId, shapeClass, rotation, targetShapes, layoutSeed và practiceRange. Compiler đếm theo lớp hình được khai báo, validation khóa asset với shape class; mỗi câu có options và đáp án duy nhất. Replay dùng PRNG trong miền hợp lệ và phải thay đổi ít nhất một count mục tiêu. Retry/campaign/exam giữ version/proof/carry-forward/reward ledger hiện hữu; replay practice không farm thưởng; unknown mechanic fallback không throw.
- **Tạo/Sửa/OCR:** Admin có danh sách vật, chọn vật canonical/hình, số câu mục tiêu, xoay bố cục, seed và miền replay; câu hướng dẫn tự sinh và preview bằng scene gameplay thật. Edit round-trip payload object (không prompt string). OCR chỉ nhận diện ý bài; nếu không rõ đồ vật/shape class thì giữ nguyên raw source để biên tập viên xác nhận, không auto-convert thành count. Không thêm DB schema/migration/API/ENV/key/dependency.
- **Canvas:** `CountLifeShapesScene` dùng Phaser 4.2.1, LessonScene và dynamic `chosenAvatarId`. Một icon hình lớn cùng câu hướng dẫn làm rõ mục tiêu; 3 thẻ số có hitbox tối thiểu 64×88 theo scale, touch/keyboard, press pop/squash, đáp án sai wobble/bloop, đáp án đúng highlight nhóm vật tương ứng và sparkle/chime, finite feedback, close/pause/recovery/reduced-motion theo base scene. Kiểm tra manual kích thước hitbox/viewport, nghe tiếng Việt và xác nhận không có vật che đáp án.
- **Assets:** reuse shape circle/square/rectangle/triangle, number tile, board, characters, FX/audio từ registry. Tạo độc lập 4 sprite có alpha/provenance/prompt: bánh quy vuông, khung tranh vuông, cúc áo tròn, đĩa tròn. Không crop hình đề/mockup. Agent đã kiểm alpha và content frame; visual/style chờ Founder review.
- **Tệp chính:** Shared `count-life-shapes.ts`, runtime/index/practice; Game `CountLifeShapesScene.ts` và registration/main/manifest; Admin `life-shape-builder.ts`, `life-shape-fields.tsx`, builder, Tạo/Sửa/OCR/preview; OCR worker/manual-review guards; docs 03Q sidecar/screen inventory/flow.
- **Kiểm tra trong lượt:** typecheck đã phát hiện và đang sửa nhánh Edit dùng nhầm `lifePrompt` làm gameplay payload; tiếp theo chạy lại typecheck và production builds Game/Web, không chạy browser. Founder visual, audio, touch, portrait/landscape, OCR manual-review, publish/assignment và phụ kiện vẫn phải QA trực tiếp. Nếu build/server verified thì cập nhật evidence rõ ràng, không suy ra acceptance từ compile.
- **Revision/release:** `phase2-pinned-v9-life-shapes`, thay v7 cho runtime có MG-01–05; khi phát hành phải triển khai Web + Game và worker OCR riêng nếu chạy tách, rồi Founder chơi lại preview trên revision mới. Không deploy/commit/push trong lượt này. Cấu hình local/Vercel giữ nguyên; không cần key mới.

### MG-05 visual refinement — theo ảnh Founder

Bỏ sprite hình mục tiêu đặt phía trên bảng; câu hỏi tiếng Việt và giọng đọc đã nêu rõ hình cần đếm. Khi trả lời đúng, chỉ các vật thuộc hình mục tiêu được phóng lên tối đa 1.5× scale nền đã áp dụng cho từng sprite rồi thu về; không gán scale tuyệt đối làm mất scale asset. Thẻ số giữ hiệu ứng nhấn nhẹ riêng. Runtime revision `phase2-pinned-v9-life-shapes`; Founder visual QA vẫn pending, refresh preview để kiểm tra thay đổi này.

## 16. Triển khai MG-06 — Nối nhóm với số / 03R (03/10/2026)

**Mechanic/runtime:** `match_groups`, scene `03R`, revision `phase2-pinned-v10-match-groups`. Mỗi lượt hiển thị các hàng đồ vật và thẻ số đã xáo vị trí; nhóm đang hỏi được đánh dấu active sẵn. Bé có thể chạm thẻ số một lần để nối/trả lời; chạm khay vẫn được hỗ trợ nhưng không bắt buộc chọn riêng. Dây và chốt hiện ra, đúng thì rung/pulse nhẹ, âm thanh thành công và sang nhóm kế tiếp; sai dùng âm thanh retry, dây chưa được giữ. Chạm/keyboard hoạt động qua hit target lớn. Nene đọc câu hỏi tiếng Việt; avatar gameplay lấy động từ `chosenAvatarId` của hồ sơ.

**Founder visual correction 03/10/2026:** mỗi thẻ số nằm trong một cột dọc đã xáo vị trí và ngang hàng với khay trái cây tương ứng. Căn giữa trái cây cả khi khay chỉ có một hàng; không để vật tràn khỏi lòng khay. Dây nối vẽ đậm màu đen/nâu, dày gần bằng chốt và cong nhẹ, thay nét trắng mảnh.

**Founder follow-up 03/10/2026:** dịch cụm khay trái 1% chiều rộng viewport, giữ lề an toàn, đồng thời đặt avatar nhỏ hơn về góc trái để không che trái cây trong khay cuối.

**Founder layout/input correction 03/10/2026:** ảnh tiếp theo cho thấy khay phải dịch thêm vào phải trong bảng gỗ, còn thẻ số cần dịch vào trái. Chọn hàng/thẻ sẽ hiện chốt tròn để làm rõ điểm đang được chọn và điểm nối.

**Founder feedback 03/10/2026:** kích thước khay không được đổi khi chọn hàng hay trả lời; selection chỉ cập nhật chấm tròn tại chỗ, không redraw scene hay scale khay.

**Founder follow-up 03/10/2026:** callback chung sau mỗi câu từng xóa toàn scene rồi dựng lại, khiến khay xuất hiện lần hai. 03R nay giữ nguyên khay/thẻ giữa các câu, chỉ cập nhật prompt/chấm/trạng thái thẻ; chỉ viewport resize mới vẽ lại layout.

**Founder UX correction 03/10/2026:** active sẵn hàng hiện tại bằng chấm tròn bền vững; bé chạm một thẻ số là nối/trả lời, không phải chọn khay trước.

**Dữ liệu và kiểm tra:** `groups[{groupId,assetId,count}]` (2–4 nhóm; count 0–10), `reusePolicy` (`unique_slot` yêu cầu ghép đủ các thẻ riêng, không dùng lại; `reuse_value` cho phép dùng lại số trùng), `layoutSeed` và `practiceRange`. Compiler tự sinh question ID/đáp án; server xác thực từng answer và từ chối hoàn thành khi chính sách thẻ riêng bị vi phạm. Replay sinh count/seed mới trong miền đã cấu hình. OCR giữ nội dung nguồn để admin xác minh thủ công; không tự suy đoán số lượng nhìn không rõ.

**Admin/asset:** Template Nối nhóm với số có trong Tạo/Sửa, và form được dùng trong OCR review; form cho thêm/bớt nhóm, chọn asset, số lượng, luật số trùng, miền replay và seed. Chơi thử gọi Canvas runtime thật. Starter táo 5, cà rốt 3, lê 1; tái sử dụng `tree_apple`, `carrot`, `pear`, `math_rope_segment`, `math_rope_joint`, number tile, nền và mascot canonical. Không tạo asset mới. Asset manifest gắn consumer 03R; animals ở hình đề minh họa chưa nằm trong nhóm asset hỗ trợ và không được giả vờ là asset đã duyệt.

**QA/trạng thái:** Game/Web typecheck cần PASS; production build và preview endpoints cần xác minh. Founder vẫn cần xem bằng mắt, thử thao tác/chạm/âm thanh/responsive, CMS/OCR và publish trên đúng bản preview. Trạng thái `implemented-awaiting-Founder-QA`, chưa deploy/commit/push. MG-07 còn planned. Không phát sinh ENV/key/dependency/migration.

**MG-06 verification update:** Web/Game typecheck and production build PASS; `/games/new` and `/preview.html` return HTTP 200 locally. Browser gameplay/manual art/audio/touch/responsive and CMS publish checks remain Founder-owned. No tests were added or run.

## 17. Triển khai MG-07 — Nối tổng bằng hình / 03S (03/10/2026)

**Mechanic/runtime:** `match_picture_sum`, scene `03S`, runtime `phase2-pinned-v14-picture-sum-layout`. Mỗi câu hiển thị hai cụm cùng loại hình/vật có số lượng `a` và `b`, dấu cộng, và một thẻ tổng; một hàng được đánh dấu active để bé chạm kết quả một lần nối/trả lời. Các hàng và thẻ tạo thành hai cột cân đối; chốt tròn và dây cong dày màu sẫm minh họa kết nối. Giữ bố cục/hình cùng kích thước qua câu hỏi kế tiếp.

**Schema/scoring/replay:** `rows[{rowId,a,b,tokenAssetId}]` (2–4 hàng, mỗi số 0–10), `sumRange`, `reusePolicy` (`unique_slot` hoặc `reuse_value`), `layoutSeed`, `practiceRange`. Số thẻ kết quả sinh đúng bằng số hàng; validator bảo đảm mỗi tổng đều có thẻ bên phải và chặn submit với hướng dẫn sửa nếu không khớp. Shared compiler/question IDs, client LessonSession, API attempt/completion validation, campaign, preview và retry dùng cùng mechanic. Replay sinh hai số mới theo miền cấu hình; payload infeasible giữ an toàn bản gốc. Unique-slot completion từ chối dùng cùng result card nhiều lần.

**Admin/OCR/assets:** Template Nối tổng bằng hình có form Tạo/Sửa và được đưa vào OCR review; người duyệt xác nhận số lượng và loại token. OCR chỉ đề xuất mapping khi hai số hạng, dấu cộng và token canonical đọc rõ; phần không chắc giữ manual review. Canvas preview gọi scene thật. Tái dùng asset trái cây/hình, math plus, number tile, wooden sign, rope segment/joint, actor/effects; registry gắn consumer 03S. Không sinh/crop asset hay thêm ENV/dependency/migration.

**Verification/status:** Game/Web typecheck cần PASS; Founder vẫn cần manual visual/touch/audio/responsive/Admin/OCR/publish QA theo Rule 8. Trạng thái `implemented-awaiting-Founder-QA`; không commit/push/deploy.


## 18. Rà soát hoàn tất plan 7 mini-game — 03/10/2026

Mục này là trạng thái hiện hành, bổ sung chứ không xóa các handoff lịch sử ở §10–17. Source MG-01 đến MG-07 đã có mechanic, scene/runtime, lựa chọn và form Tạo/Sửa/OCR review, preview tương tác, chấm/retry/replay theo phạm vi riêng từng mẫu. Chúng đều ở trạng thái **`implemented-awaiting-Founder-QA`**, chưa được nghiệm thu hoặc phát hành. Kiểm tra `pnpm --filter @math-for-kids/game typecheck` và `pnpm --filter @math-for-kids/web typecheck` đều PASS trong lượt rà soát này; không chạy test/build/browser.

**Bản sửa layout MG-07 mới nhất:** khu vực phép tính được hạ thấp thêm và đẩy sang phải trong bảng; cột thẻ kết quả cũng nằm về phía phải để tận dụng phần gỗ trống. Mọi hàng trái và thẻ kết quả vẫn giữ trong vùng bảng, giữ số thẻ bằng số hàng, và tọa độ đầu nối dây bám cùng vị trí hiển thị. Đây là cập nhật theo phản hồi Founder sau runtime `phase2-pinned-v14-picture-sum-layout`; cần kiểm tra trực quan ở preview hiện hành trước khi nghiệm thu.

Trạng thái gameplay/refactor mới nhất nằm ở §19 dưới đây; các chi tiết canvas/asset của §1–18 vẫn là record QA từng mechanic.

## 19. Tích hợp gameplay refactor — 03/10/2026

MG-01–07 đã được đặt thành bảy trạm `nf_011–nf_017` sau các seed thường cũ và trước `nf_010` boss. Seed/catalog/database seeding hiện quản lý 17 placements; boss được ánh xạ sang `GameplayBossRunScene` thay cho mini-game ba bước cũ. Boss chọn mười seed level khác nhau, random rồi xếp theo `order`/độ khó; mỗi child run dùng practice blueprint, lưu context để khi quay lại giữ lại bộ level/blueprint đang chơi.

`packages/shared-types/src/gameplay-policy.ts` định nghĩa defaults có version. `campaignConfig` đi theo `PrebuiltLevelBlueprint`, seed JSON, database version, Admin create form, preview/runtime catalog và completion endpoint. Game thường chỉ trả 3 sồi sau chu kỳ đầu đủ ba lượt, không sao; mỗi chu kỳ replay cũng cần ba lượt và chỉ trả tổng 1 sồi sau lượt thứ ba. Boss first clear 30 sồi/3 sao/huy hiệu; replay 10 sồi/1 sao. Schema migration thêm `campaign_config`, `game_level_run_completions` và ledger chu kỳ replay; trước deploy cần chạy `pnpm db:migrate`, sau đó `pnpm db:seed:phase2` để đồng bộ placements. Không thêm ENV/key/dependency.

`LessonScene` giữ câu hiện tại sau câu sai, tăng `attemptNumber` và tạo event ID riêng; remediation grouping giữ attempt sai đầu tiên một lần/câu/lượt. Icon hint hiện khi đạt ngưỡng cấu hình và chỉ lộ đáp án khi chạm. Admin form mới cho sửa lượt, thưởng, replay, retry, hint, boss rounds và các flags boss trước khi lưu.

Game/Web typecheck PASS. Không chạy browser/manual tests, không chạy DB migration/seed, và không deploy; Founder manual gameplay/art/audio/responsive/Admin QA còn chờ. Rùa/cú là ví dụ câu chuyện, không tạo asset mới vì gameplay dùng art đã có.

<a id="18-rà-soát-hoàn-tất-plan-7-mini-game-03102026"></a>

Tham chiếu lịch sử: tìm đúng feature/ID bằng `pnpm docs:log -- --history`; owner hiện hành ở [docs index](../../README.md).
