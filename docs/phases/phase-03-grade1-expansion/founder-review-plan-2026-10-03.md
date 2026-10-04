# Phase 3 — Bản kế hoạch tiếng Việt để Founder góp ý

**Cập nhật:** 04/10/2026 — điều chỉnh trình tự theo Founder.  
**Trạng thái:** Founder đã chốt phạm vi catalog, **110 node**, thử đủ 33 công thức, layout riêng 03M và boss 10 câu. Phần gameplay 3.B đã được code và nối Admin; Founder chưa có thời gian thử từng game/rà art, nên các mục đó giữ trạng thái draft/chờ QA và không được ghi là nghiệm thu. Theo chỉ đạo mới, tiếp tục 3.D/3.E theo từng đảo, bắt đầu từ Làng Phép Cộng; hoàn tất nội dung, bản đồ và mô tả animation của một đảo rồi mới sang đảo kế tiếp.  
**Phạm vi:** giữ nguyên 17 placement Rừng và 93 placement cho năm đảo mới (boss nằm trong số node). Kế hoạch mới không bắt Founder duyệt toàn bộ catalog trước khi bắt đầu dựng đảo. Founder QA được ghi nhận theo từng đảo hoặc đợt review; trạng thái chưa xem vẫn là `implemented-awaiting-Founder-QA`. Các quyết định nội dung, tương thích blueprint và chất lượng mỹ thuật vẫn phải được xử lý trước khi tuyên bố phát hành.

> **Chỉ đạo Founder 04/10/2026 — thứ tự triển khai hiện hành:** làm tuần tự từng vùng theo vertical slice. Bắt đầu **Làng Phép Cộng**: chốt 19 node của đảo này, thiết kế world overview/đường đi/map riêng, ghi storyboard animation khi mở đảo và animation trong map/gameplay có liên quan, kiểm kê và hoàn thiện asset, code và bàn giao đảo ở trạng thái có thể review. Chỉ sau khi hoàn tất gói source/map của Làng Phép Cộng mới chuyển sang Dòng Sông Phép Trừ, rồi Thành Phố Hình Khối, Đỉnh Núi Đo Lường và Lâu Đài Thời Gian. Thứ tự này là thứ tự làm, không tự áp đặt luật mở khóa/progression cho bé. Rừng Số Học giữ nguyên 17 placement đã có.

> Tài liệu này dành cho Founder review: dùng tiếng Việt thông thường, giải thích điều bé nhìn thấy, thao tác và phản hồi hoạt ảnh. Các chi tiết schema, generator, renderer, kiểm thử và tài sản được để trong các tài liệu kỹ thuật liên kết. Các tên bài/chủ đề SGK trong bảng màn cũ là ý tưởng cần xác minh; chưa xem như mapping SGK đã duyệt.

> **Cập nhật hiện hành sau chỉ đạo Founder 04/10:** các con số 110 node/17 placement Rừng và ý “chưa quyết luật mở đảo” bên dưới là snapshot lịch sử. `nf_018` nâng Rừng hiện tại lên 18 placement; mục tiêu Phase 3 hiện là 111 node. Founder xác nhận làm đảo Phép Cộng tiếp theo sau khi hoàn tất Rừng; vì vậy hồ sơ thường mở Cộng khi xong toàn bộ 18 placement Rừng. Overview xếp Rừng góc trên trái, Cộng kế bên. Gói source/19 placement Cộng và chi tiết reveal hiện hành ở [bàn giao đảo Phép Cộng](addition-village-delivery.md). Các lựa chọn nội dung/curriculum còn lại vẫn là draft và chờ Founder review.

## 1. Tóm tắt phạm vi đã chốt và phần cần audit tiếp

1. Catalog nền là **17 preset hiện có**, bao gồm MG-01–07; cần nâng cấp khi cần nhưng giữ nguyên cách chạy của blueprint cũ. Có thêm **18 hồ sơ game ứng viên**, tạo catalog draft 35 hồ sơ trước khi audit gộp trùng/tách mode. Founder đã đồng ý thử toàn bộ 33 công thức (§2.3); 33 công thức là dạng màn cần ánh xạ, không đồng nghĩa 33 preset hay 33 layout.
2. **Trình tự cũ “hoàn thiện và Founder thử toàn bộ catalog rồi mới dựng đảo” đã được Founder điều chỉnh.** Source 3.B và Admin hiện là nền gameplay dùng thử, còn QA pending. Tiếp tục 3.D/3.E theo từng đảo; Founder có thể review theo checkpoint/đợt, không cần chờ thử hết từng preset mới bắt đầu Làng Phép Cộng.
3. 03M xe buýt có layout riêng trong kế hoạch. Năm đảo mới chỉ dùng những game hợp chủ đề; mỗi đảo có nhiều biến thể/gameplay phù hợp và độ khó tăng dần. Mỗi boss là một node với đúng 10 câu tăng dần.
4. Mức map được chọn là **110 node**: 17 placement Rừng giữ nguyên +93 placement cho năm đảo mới; boss đã nằm trong tổng node. Phân bổ đề xuất là Cộng 19, Trừ 19, Hình khối 19, Đo lường 18, Thời gian 18. Đây là mở rộng so với baseline 64 trong Master Plan; sau audit 3.A cập nhật nguồn chuẩn và các tài liệu đếm màn liên quan.
5. Chia Phase 3 thành các chặng có thể review/ nghiệm thu riêng. Mỗi màn mới cần asset Chibi phù hợp thì kiểm kho canonical trước; chỉ tạo phần thiếu theo docs, không dùng ảnh crop từ mockup.

## 2. Kiểm kê mini game hiện tại — căn cứ source đọc ngày 04/10/2026

Phải phân biệt **màn/layout chạy trong game**, **lựa chọn cấu hình Admin**, và **ý tưởng tương lai**:

| Phạm vi | Số lượng hiện thấy | Ý nghĩa |
|---|---:|---|
| Layout gameplay trong source | 14 layout: `03`, `03A–03G`, `03N–03S` | Tám layout cũ `03–03G` và sáu layout mới `03N–03S`. `03M` chưa có source; `03H–03L` là đề xuất Phase 3. |
| BossRun hiện hành | 1 flow điều phối, không phải mechanic/layout mới trong 14 layout | Source Forest chọn 10 level khác nhau và xếp theo difficulty. Điều đó hiện chứng minh 10 boss round/level, chưa chứng minh luôn đúng 10 câu hỏi nếu một level có nhiều câu. `03G` vẫn là layout boss 3 bước cũ; Phase 2 handoff nói campaign boss dùng BossRun. |
| Thư viện sau khi làm đủ mechanic Phase 3 | Chưa chốt; có thể vượt 19 layout | 14 layout đang có + các mechanic/layout Phase 3 được audit xác nhận là cần. Một layout có thể phục vụ nhiều dạng đề và nhiều cấu hình game; một dạng đề cũng có thể thành nhiều biến thể gameplay mà không cần scene riêng. Không lấy tổng layout làm giới hạn số game hoặc số màn. |
| Lựa chọn ở Admin Game Builder | 17 mẫu | Bao gồm hai lựa chọn lớn nhất/bé nhất, dù cả hai dùng cùng họ scene. Danh sách chính thức đọc từ `GAME_TEMPLATES`. |
| Mechanic type trong dữ liệu | 13 loại | Các loại hiện có gồm đếm, so sánh, kéo thả, xếp thứ tự, ghép hình, boss và sáu cơ chế MG-01–07 đã bổ sung. |
| MG-01–07 | 7 mẫu biên soạn, 6 layout mới `03N–03S` | Đã được tích hợp vào Game Builder/runtime theo Phase 2 handoff; đang `implemented-awaiting-Founder-QA`, chưa được coi là nghiệm thu. |
| Đề xuất Phase 3 `03H–03L` | 5 layout ứng viên | Chục–đơn vị, đo độ dài, đồng hồ, lịch, hình khối/không gian. Chưa có source và chưa duyệt mapping. |
| Đề xuất `03M` | 1 nhóm game ứng viên, 3 mode brainstorm | Chuyến xe buýt cộng-trừ nhiều trạm; Founder muốn giữ nếu tái dùng flow hiện có được. Chưa có source; audit mới quyết định có cần layout riêng. |

### 2.1 Thư viện source cần được kiểm tra lại đầu Phase 3

| Layout/code hiện có | Bé làm gì | Đề xuất rà soát nâng cấp |
|---|---|---|
| `03` — Chạm để đếm | Chạm từng vật rồi chọn/hoàn thành số lượng | Rà soát phân biệt vật, đếm không bỏ/sót, nhóm vật và phạm vi dữ liệu. Dùng cho bài đếm; không biến mọi dạng đếm thành scene mới. |
| `03A` — Kéo thả/cộng trừ | Kéo vật hoặc nhóm vật để thêm, bớt, gom | Rà soát cấu hình nhiều vùng nhận, phản hồi khi thả sai, giới hạn phép tính theo dữ liệu đã duyệt. Chỉ mở rộng nếu đảo cần thao tác đó. |
| `03B` — Trục số | Chọn bước tiến/lùi trên các số | Rà soát chuỗi nhiều bước và biểu diễn tiến/lùi; không đưa bước nhảy hay miền số ngoài chương trình đã chọn. |
| `03C` — So sánh/cân bằng | So nhóm/số hoặc đặt vào cân | Rà soát so sánh dài-ngắn/cao-thấp và quan hệ số; đo lường chính xác có thể cần `03I` thay vì ép cân thành thước đo. |
| `03D` — Sắp xếp | Kéo phần tử vào thứ tự | Rà soát hỗ trợ thứ tự loại vật, dãy số và thứ trong tuần nếu đúng thao tác; không gộp các bài có luật chấm khác nhau. |
| `03E` — Missing number/story adapter | Điền số hoặc giải tình huống dữ liệu | Xác nhận routing, prompt và payload thực tế theo từng blueprint; không xem tên scene cũ là bằng chứng mọi dạng câu chuyện đã hỗ trợ. |
| `03F` — Ghép hình/cổng | Kéo hình vào ô tương ứng | Rà soát ghép hình phẳng; không dùng thay cho đếm hình ghép, nhận diện khối 3D hoặc quan hệ vị trí nếu thao tác khác. |
| `03G` — Boss review cũ | Hoàn thành một chuỗi boss theo blueprint cũ | Phân biệt với BossRun hiện tại: không mặc định `03G` là flow boss 10 lượt cho campaign. Rà soát khả năng tái dùng nội dung/feedback, giữ nguyên campaign boss đang chạy. |
| `03N` — Chọn lớn nhất/bé nhất | Chọn một số hoặc nhóm cực đại/cực tiểu | MG-01/02 đã có; QA luật hòa, số 0, cách trình bày thẻ số/nhóm đồ vật và editor Admin. |
| `03O` — Đếm hình ghép | Đếm hình theo loại trong sơ đồ | MG-03 đã có; QA hình nhỏ/hình ghép, geometry và câu trả lời, không đổi pixel đề thành asset. |
| `03P` — Đếm theo nhóm | Đếm từng loại đồ vật | MG-04 đã có; QA vật không che nhau, đánh dấu từng vật và bố cục điện thoại. |
| `03Q` — Tìm hình trong đồ vật | Đếm đồ vật theo hình dạng | MG-05 đã có; QA phân loại theo hình nhìn thấy và asset đúng đối tượng. |
| `03R` — Nối nhóm với số | Nối/chạm nhóm và số lượng tương ứng | MG-06 đã có; QA trùng số, nối một-một, hỗ trợ touch. |
| `03S` — Nối tổng bằng hình | Tính tổng hai nhóm hình rồi nối kết quả | MG-07 đã có; QA tổng trùng, distractor, phạm vi phép tính và diễn giải sau trả lời. |

### 2.2 Các nâng cấp đã bàn trước đây cần đưa vào bảng audit

Các ý dưới đây lấy từ [tài liệu nâng cấp mini game và cấu hình Admin](nang-cap-mini-game-va-cau-hinh-admin.md). Chúng là backlog để đối chiếu với code và nhu cầu 100–120 node tổng; không có nghĩa phải làm lại nếu source đã đáp ứng hoặc không có placement nào cần.

| Game/nhóm | Nâng cấp đã đề xuất | Điều kiện giữ bài cũ |
|---|---|---|
| Chạm để đếm | Cho đếm đúng một loại giữa nhiều loại vật; vật khác phản hồi nhưng không cộng vào số cần đếm. | Bài cũ vẫn chỉ đếm đúng loại vật đã cấu hình. |
| Kéo thả cộng/trừ | Có thể chia nhóm vào hai giỏ; từng vật chỉ ở một nơi và có thể chuyển để sửa. | Blueprint cộng/trừ cũ không tự đổi sang bài chia nhóm. |
| Trục số | Chọn riêng chế độ tìm số còn thiếu hoặc nhảy tiến/lùi theo số bước. | Dãy cũ vẫn tăng một đơn vị và chỉ có một ô trống. |
| So sánh | So sánh một số với một phép tính hoặc hai phép tính rồi chọn dấu. | So sánh nhóm/số và chuyện Gấu–Nhím giữ đường chấm hiện tại. |
| Sắp xếp | Bật tạo bài Admin sau khi editor, preview và chấm phía máy chủ cùng hỗ trợ tăng/giảm. | Không biến practice cũ thành placement/campaign. |
| Câu chuyện/điền số | Cho một ô thiếu ở số đầu, số thêm/bớt hoặc kết quả của phép tính. | Chuyện cũ không tự đổi luật; chưa làm nhiều ô trống hoặc bài nhiều đáp án. |
| Ghép hình | Thêm chế độ xoay hoặc bộ ghép hai mảnh đã chuẩn bị nếu có màn cần. | Ghép hình phẳng hiện có vẫn giữ nguyên và không tự bật xoay. |
| Boss từng đảo | Chọn chuỗi ngắn câu đã được hỗ trợ, theo chủ đề đảo; sai thì làm lại câu sai theo flow hiện hành. | Boss Rừng, lịch sử, thưởng và tiến độ cũ giữ nguyên; không claim ôn hết lớp 1. |

Các lựa chọn mới **chục–đơn vị, đo độ dài, đồng hồ, lịch, hình khối/không gian và chuyến xe buýt** cần so với tám nâng cấp trên và các `03N–03S`. Founder đã chọn **layout riêng cho 03M** để thử flow xe nhiều trạm, trạng thái khách lên/xuống và bảng số khách giữa các trạm; vẫn tái sử dụng generator/validator cộng-trừ và asset chung khi hợp lý.

### 2.3 Brainstorm theo dạng câu hỏi trong đề kiểm tra lớp 1

Phần này đổi căn cứ brainstorm theo góp ý Founder: xem đề mẫu của **bốn mốc kiểm tra** để nhận diện dạng câu, rồi hỏi mỗi dạng có thể biến thành thao tác game nào. Đề tìm thấy là đề của nhiều trường/năm học và cấu trúc không hoàn toàn đồng nhất; đây là nguồn gợi ý dạng bài, không phải tuyên bố mọi trường đều kiểm tra cùng nội dung hoặc cùng thời điểm. Chưa chép nguyên đề hay đáp án vào game. Mỗi dạng khi triển khai sẽ được viết lại thành bài luyện ngắn, có dữ liệu riêng và độ khó tăng dần.

| Mốc đề mẫu đã rà | Dạng câu nhìn thấy trong đề | Cơ hội chuyển thành gameplay |
|---|---|---|
| Giữa kỳ I | Điền số vào dãy; đọc/viết số; xếp số tăng/giảm; chọn lớn nhất/bé nhất; so sánh số hoặc biểu thức; tính cộng; điền số còn thiếu; đếm hình tam giác/vuông; viết phép tính theo tranh. | Trục số có ô trống; kéo số vào đường đua; chọn kho báu lớn nhất; đặt dấu lên cân; kéo vật giữa hai giỏ rồi chọn tổng; lắp miếng số thiếu; chạm đánh dấu từng hình; chọn phép tính khớp tranh. |
| Cuối kỳ I | Đọc/viết và so sánh số; tính cộng-trừ, phép tính nhiều bước; điền số trong phép tính; chọn phép tính đúng; nối hình với tên; nhận dạng/đếm khối; viết phép tính theo hình. | Xếp thẻ số; kéo đáp án vào phép tính; đi theo chuỗi trạm tính; sửa phép tính sai bằng cách đổi một thẻ; nối vật với hình; tìm khối trong đống đồ vật; dựng phép tính bằng nhóm đồ vật. |
| Giữa kỳ II | Đọc/viết, sắp xếp số hai chữ số; số liền trước/liền sau; số gồm chục và đơn vị; phép cộng-trừ; điền số thiếu; so sánh; chọn đường đi/đích đúng; bài toán bằng lời hoặc tranh. | Tách bó chục và que đơn vị; điền toa tàu số; nhảy tới số liền trước/sau; chọn vật để hoàn thành phép tính; so sánh hai kết quả; lái xe theo đáp án; chọn thao tác thay đổi nhóm vật theo câu chuyện. |
| Cuối kỳ II | Cộng-trừ và so sánh biểu thức; điền dấu hoặc số; giải toán thực tế và viết phép tính; đếm hình phẳng/hình ghép; nhận biết hình/khối; đọc độ dài theo cm; xem giờ đúng; xác định thứ/ngày trên lịch. | Chia chuyến giao hàng theo phép tính; chọn dấu làm biểu thức đúng; lắp hình rồi đếm hình con; ghép khối với đồ vật; căn vật về vạch 0 và chọn số đo; chỉnh kim tới giờ; lật lịch tìm hôm qua/ngày mai hoặc ngày được hỏi. |

#### Bộ 33 công thức màn để thử khi dựng lại đường đảo

Các mục dưới đây là **33 công thức bài chơi theo chủ đề đảo** (6 + 6 + 7 + 7 + 7), không phải 33 scene hoặc 33 lựa chọn Admin đã được xác nhận. Chúng cho thấy năm nội dung có thể sinh nhiều placement khác nhau bằng cách đổi thao tác, biểu diễn, số bước, lượng dữ kiện và ngữ cảnh. Dạng trực tiếp trong đề được ưu tiên; “mở rộng” nghĩa là đề gợi được mục tiêu nhưng cách chơi tương tác là thiết kế mới cần founder review.

| Đảo | Công thức màn ứng viên | Căn cứ dạng đề / thao tác của bé |
|---|---|---|
| Làng Phép Cộng (6) | 1) Gộp hai nhóm vật; 2) nhảy tiến trên trục số; 3) tìm số hạng còn thiếu; 4) chọn phép cộng khớp tranh/câu chuyện; 5) so sánh hai phép tính hoặc phép tính với số; 6) tính chuỗi cộng hai bước. | Hai nhóm nhập làm một; chạm từng bước tới đích; kéo thẻ vào ô trống; chọn biểu thức kể đúng điều thấy; đặt dấu `> < =`; hoàn thành mỗi chặng mới mở chặng kế. Các dạng gốc xuất hiện trong đề giữa/cuối kỳ I và II. |
| Dòng Sông Phép Trừ (6) | 1) Bớt vật và tìm phần còn; 2) nhảy lùi; 3) tìm số bị trừ/số trừ/kết quả còn thiếu; 4) chọn phép tính đúng với tranh trước-sau; 5) tính chuỗi trừ hai bước; 6) chọn dấu `+`/`−` để biểu thức đạt đích. | Kéo vật ra khỏi nhóm; lùi từng bến; lắp một thẻ số thiếu; đối chiếu hai khung tranh; xử lý từng chặng; thử dấu để hoàn tất biểu thức. Dạng chọn dấu và phép tính nhiều bước thấy trong đề cuối kỳ; chuyển sang thao tác game là đề xuất. |
| Thành phố Hình Khối (7) | 1) Nối hình phẳng với tên; 2) phân loại hình vào rổ; 3) đếm hình trong tranh ghép; 4) đánh dấu từng hình để chống đếm lặp; 5) nhận dạng khối lập phương/khối hộp chữ nhật; 6) tìm đồ vật giống khối mẫu; 7) lắp hình theo bóng rồi đếm hình tạo thành. | Nối/đặt miếng đúng; kéo hình vào vùng; chạm từng hình con; ghép khối vào công trình; chọn vật thể đại diện; lắp rồi kiểm tra đáp án. Nối tên, đếm hình và nhận dạng khối có trong đề; lắp bóng hình là biến thể gameplay cần duyệt. |
| Đỉnh Núi Đo Lường (7) | 1) So hai vật đặt cùng điểm đầu; 2) căn thước tại vạch 0; 3) đọc vạch cuối và chọn độ dài cm; 4) ghép vật với số đo; 5) sắp xếp vật theo số đo; 6) đo rồi giải bài toán chọn vật dài/ngắn hơn; 7) ước lượng trước rồi đo kiểm chứng. | Kéo vật về vạch 0; chạm vạch đo; chọn số/đơn vị; nối nhãn với vật; sắp hàng; dùng số đo để tìm đáp án. Đọc/đo độ dài có căn cứ từ đề giữa/cuối kỳ II; ước lượng rồi kiểm chứng là phần mở rộng. |
| Lâu Đài Thời Gian (7) | 1) Đọc giờ đúng; 2) xoay kim giờ tới giờ được yêu cầu; 3) ghép đồng hồ với hoạt động/trạm; 4) xếp bảy ngày trong tuần; 5) điền thứ còn thiếu; 6) xác định hôm qua/hôm nay/ngày mai; 7) tìm ngày/thứ trên tờ lịch. | Chọn đồng hồ đúng; kéo kim giờ; nối thời điểm với bối cảnh; xếp thẻ ngày; kéo ngày vào lịch tuần; lật lịch một ngày; tìm ô lịch theo manh mối. Đề cuối kỳ II có dạng xem đồng hồ/ngày trong tuần/lịch; chỉnh kim và các thao tác tuần tự là biến thể đề xuất. |

**Kết luận brainstorm để đưa vào bước tính map:** có thể bắt đầu với khoảng **33 công thức màn theo 5 đảo**, trước khi tách độ khó và biến thể dữ liệu. Đây là cơ sở để mở rộng kho trò chơi vượt xa 5 mechanic mới; nó chưa xác nhận một con số placement cụ thể. Không mặc định 33 công thức đồng nghĩa 33 node hoặc phải tăng màn máy móc. Sau kiểm kê source, mỗi công thức sẽ được gắn một nhãn: dùng layout có sẵn; cần nâng cấp layout; cần mechanic mới; và phải có ví dụ chơi được cho đủ 33 công thức. Chỉ gộp engine/mode dùng chung; không loại công thức trước Founder thử ở 3.C. Chỉ công thức có thao tác/biểu diễn riêng và chỗ đứng hợp lý trong tiến trình độ khó mới được giữ làm placement riêng. Admin choice count sẽ đếm theo form/variant thực sự cấu hình được sau audit, không đếm theo số công thức hoặc layout.

**Nguồn đề mẫu đã xem:** [65 đề giữa kỳ I Toán lớp 1](https://thuviendethi.com/tuyen-tap-65-de-kiem-tra-giua-hoc-ki-i-toan-lop-1-33475/); [đề cuối kỳ I lớp 1 kèm dạng bài và ma trận](https://hoatieu.vn/bo-de-thi-hoc-ki-1-mon-toan-lop-1-218159); [một đề giữa kỳ II lớp 1](https://www.scribd.com/document/854129031/%C4%90%E1%BB%80-KI%E1%BB%82M-TRA-GI%E1%BB%AEA-H%E1%BB%8CC-KI-II-TOAN-L%E1%BB%9AP-1); [ma trận và đề cuối kỳ II của Phòng GD&ĐT Hà Đông](https://c1lehongphong.phuonghadong.edu.vn/laws/detail/KE-HOACH-KIEM-TRA-CUOI-HK2-NAM-HOC-2024-2025-29/?download=1&id=2); [ma trận cuối kỳ II có đồng hồ và thứ trong tuần](https://dethi.org/de-kiem-tra-cuoi-hoc-ky-ii-mon-toan-lop-1-ket-noi-tri-thuc-voi-cuoc-song-nam-hoc-2021-2022-2741/). Các trang tổng hợp/Scribd là bản đăng lại đề, nên khi biến thành nội dung chính thức cần kiểm tra đề gốc/đáp án và nguồn trường nếu có.

### 2.4 Danh mục game sau nâng cấp — tổng kho để Founder review

Số lượng phải tách thành ba lớp để khỏi gọi nhầm “game”:

| Lớp đếm | Hiện trạng / đề xuất |
|---|---|
| **Lựa chọn mẫu trong Admin** | Source `GAME_TEMPLATES` hiện có **17 preset**. Trong đó 10 preset cũ và 7 preset MG-01–07 được bổ sung ở Phase 2; bảy preset Phase 2 đã có source nhưng còn `implemented-awaiting-Founder-QA`, chưa xem là nghiệm thu. |
| **Layout tương tác trong Game Client** | Bảng inventory hiện xác định **14 layout** (`03–03G`, `03N–03S`). Một layout có thể phục vụ nhiều preset/mode; `BossRun` campaign là flow điều phối riêng. |
| **Catalog Phase 3 đã chốt làm phạm vi draft** | Nâng cấp 17 preset hiện có và làm thêm **18 hồ sơ dạng chơi** thuộc 6 nhóm `03H–03M`: catalog draft **35 hồ sơ**. Có thể gộp các mode cùng engine vào một preset có bộ chọn chế độ; vì vậy lựa chọn Admin cuối sẽ được kiểm kê sau audit form/runtime. Nếu nâng cấp legacy cần preset riêng, cập nhật số minh bạch. Audit 3.A đề xuất 20 layout (14 hiện có +6 nhóm mới gồm 03M riêng); 35 hồ sơ không có nghĩa 35 layout. |

Con số 35 là catalog hồ sơ chơi đã được Founder chọn làm phạm vi draft, không phải 35 scene mới. Nó trả lời “Phase 3 dự định có những cách chơi nào”; 3.A sẽ xác minh từng cái chạy/biên soạn được ra sao. `03M` có **layout riêng** cho flow xe nhiều trạm và trạng thái số khách trung gian; có thể tái dùng generator, validator hoặc asset cộng-trừ/câu chuyện nếu hợp.

#### 17 preset đang có: giữ trò chơi, nâng cấp cách ra đề và phản hồi

Các mô tả dưới đây là trải nghiệm đích đề xuất sau nâng cấp; chưa khẳng định từng chi tiết đã có trong code. Với từng preset, giữ luật cũ và blueprint đã publish, rồi bổ sung mode mới tường minh khi cần. Câu đúng/sai dùng feedback chung ở §2.6; mỗi lượt chỉ đi tiếp sau animation hữu hạn và khoảng giữ đáp án đủ nhìn.

| # | Preset đang có trong Admin | Flow và thao tác sau nâng cấp đề xuất | Animation/feedback khi chơi |
|---:|---|---|---|
| 1 | **Chạm để đếm** (`count`, `03`) | Bé nghe/nhìn yêu cầu, chạm từng vật mục tiêu một lần, rồi chọn thẻ số tổng. Có thể thêm mode đếm một loại vật lẫn giữa đồ gây nhiễu nếu asset/blueprint đánh dấu loại rõ. | Vật được chạm nảy nhẹ và hiện vòng đánh dấu; bộ đếm không lộ đáp án tự động. Chọn đúng thì nhóm mục tiêu cùng nhún và phát sparkle; chạm sai thì vật lắc nhẹ, không biến mất. |
| 2 | **Số lớn nhất / Rổ nhiều nhất** (`largest`, `03N`) | Bé so một dãy thẻ số hoặc các rổ đồ vật rồi chạm lựa chọn lớn/nhiều nhất. Giữ hai cách biểu diễn trong cùng preset, có policy đồng hạng rõ. | Các thẻ/rổ vào trạng thái chờ trung tính; khi chọn đúng, lựa chọn thắng phóng nhẹ và dải sáng chạy qua; các phương án khác giữ nguyên để bé tự đối chiếu. |
| 3 | **Số bé nhất / Rổ ít nhất** (`smallest`, `03N`) | Cùng flow preset 2 nhưng tìm bé/ít nhất; mode rổ cho phép rổ trống nếu blueprint bật. | Chọn đúng thì rổ nhỏ nhất co/nảy một nhịp hoặc số nhỏ nhất sáng; không lật ngược thang cân trước câu trả lời. |
| 4 | **Tìm số còn thiếu** (`number-line`, `03B`) | Bé quan sát dãy/trục, chạm hoặc kéo số vào một ô trống; sau audit có thể chọn dãy tiến, lùi, số liền trước/sau hoặc bước nhiều chặng bằng cấu hình riêng. | Thẻ số snap vào đúng ô; avatar bước tới đúng mốc sau khi trả lời. Mỗi lần nhảy dừng rõ ở mốc trung gian; không chạy qua đáp án trước khi bé chọn. |
| 5 | **So sánh hai nhóm đồ vật** (`compare-side`, `03C`) | Hai nhóm hiện cạnh nhau; bé chạm bên nhiều/ít/bằng theo câu yêu cầu. Bài cân bằng chỉ dùng khi biểu diễn số lượng thật sự phù hợp. | Cân giữ ngang trước đáp án; sau chọn đúng mới nghiêng/đứng cân theo quan hệ. Nhóm được chọn sáng nhẹ nhưng không tự đếm thành số nếu điều đó làm lộ đáp án. |
| 6 | **Chọn dấu lớn, bé hoặc bằng** (`compare-sign`, `03C`) | Bé đọc hai số hoặc hai biểu thức rồi kéo/chạm `>`, `<`, `=` vào giữa. Sau nâng cấp có thể so số với phép tính hoặc hai phép tính, mỗi lượt chỉ một quan hệ chính. | Dấu snap vào rãnh; hai biển số bật sáng lần lượt rồi mũi tên/cân minh họa chiều đúng sau xác nhận. Sai thì dấu quay lại khay với wobble mềm. |
| 7 | **Kéo thả — phép cộng** (`addition`, `03A`) | Bé kéo vật từ nhóm được thêm vào giỏ đích, hoặc gộp hai nhóm; sau đó chọn tổng. Có thể thêm hai chặng/ô thiếu riêng khi compiler hỗ trợ. | Vật theo đường cong vào giỏ, giỏ lún/nảy đúng một lần mỗi vật; không hiện subtotal liên tục. Đủ vật rồi mới mời chọn tổng; đúng thì giỏ đầy rung vui. |
| 8 | **Kéo thả — phép trừ** (`subtraction`, `03A`) | Bé kéo số vật cần bớt ra khỏi nhóm ban đầu vào vùng đi/giỏ phụ, rồi chọn lượng còn lại. Có thể thêm mode hai lần bớt, không trộn thành luật mặc định. | Mỗi vật rời nhóm một lần và giữ quyền sở hữu rõ; khay còn lại không tự đổi số. Sau đáp án đúng, lối đi mở/chiếc bè rời bến; sai thì vật quay về chỗ trước thao tác. |
| 9 | **Toán qua câu chuyện** (`story`, adapter `03E`) | Nene đọc một tình huống tiếng Việt ngắn; bé dùng tranh/vật, chọn phép tính hoặc điền đúng một số thiếu. Không hardcode Gấu/Nhím/Bo; nhân vật runtime theo `chosenAvatarId`. | Props thay đổi đúng theo hành động kể sau khi bé trả lời; avatar lắng nghe rồi phản ứng. Chuyển từng bước bằng callback hữu hạn, không tua cảnh để hé tổng trước. |
| 10 | **Kiểm kê giỏ quà** (`categories`, `03P`) | Một giỏ có nhiều loại vật; bé đếm từng nhóm mục tiêu theo thứ tự câu hỏi, chọn một trong các thẻ số lớn. | Khi đúng, chỉ nhóm đang được hỏi nhấn sáng/lớn lên theo feedback hiện hành; bố cục vật giữ ổn định giữa câu. Khi sai, thẻ số rung mềm, vật không xáo lại. |
| 11 | **Nối nhóm với số** (`match-groups`, `03R`) | Mỗi hàng nhóm vật có sẵn trạng thái được hỏi; bé chạm thẻ số để nối. Có thể chạm khay hoặc thẻ theo contract hiện tại, không bắt buộc thao tác hai bước nếu preset cho phép một chạm. | Dây/chốt cong hiện một lần ở hàng đang trả lời; khi đúng, pulse ngắn và sang hàng kế. Không xóa rồi dựng lại toàn bảng giữa câu; sai thì dây không lưu. |
| 12 | **Tìm hình quanh mình** (`life-shapes`, `03Q`) | Bé nghe tên hình cần tìm trong các đồ vật được duyệt, đếm số vật đúng hình rồi chọn thẻ số. Mỗi asset phải có shapeClass đã kiểm soát; không yêu cầu bé đoán từ ảnh đề OCR. | Sau đáp án đúng, chỉ vật đúng hình phóng nhẹ tối đa theo contract, rồi trả về; không vẽ icon mục tiêu nếu câu chữ/giọng đã nêu rõ. Sai thì thẻ rung dịu, bố cục giữ nguyên. |
| 13 | **Nối tổng bằng hình** (`picture-sums`, `03S`) | Bé xem từng hàng hai nhóm hình với dấu cộng, tính tổng rồi chạm thẻ kết quả ở cột bên. Tổng trùng phải có policy thẻ dùng lại/slot riêng. | Chốt tròn sáng ở hàng đang hỏi; khi trả lời mới vẽ dây nối cong dày màu nâu/đen. Khay/hàng không đổi kích thước khi chọn; đúng thì hai nhóm nhích lại gần nhau. |
| 14 | **Thám tử hình ghép** (`composite`, `03O`) | Bé nhìn sơ đồ hình học sạch, lần lượt đếm loại hình được yêu cầu; câu có thể hỏi hình nhỏ hoặc hình lớn theo blueprint đã kiểm toán. | Bé khoanh đúng hình thì tô một màu riêng và thêm hình nhỏ trong khay; hình nhỏ giữ vị trí trong toàn sơ đồ. Chạm hình nhỏ để làm nổi hình đó trên bảng, chạm lại xem tất cả; vuốt khay khi có nhiều hình. Không hiện trước hình chưa tìm hoặc tổng đáp án. Đúng thì các hình thuộc loại được tô viền theo lượt, không tự highlight trước. |
| 15 | **Ghép hình vào ô** (`shapes`, `03F`) | Bé kéo hình phẳng tới ô bóng tương ứng; mode xoay/chắp hai mảnh chỉ bật nếu được duyệt và có bộ hình xác định. | Hình đi theo ngón tay, snap khi gần ô; đúng thì khe sáng và cổng mở. Sai thì hình trở về vị trí gốc theo đường ngắn, không méo hình để vừa ô. |
| 16 | **Thử thách ba bước** (`boss`, `03G`) | Preset boss cũ tiếp tục chạy blueprint ba bước của nó. Không đổi nhãn thành boss campaign mười câu; boss đảo dùng `BossRun` riêng và pool 10 câu đúng contract. | Mỗi bước đúng mở một vật cản; bước đúng trước đó không bị tháo khi sai bước sau. Hoạt ảnh hoàn tất chỉ chạy khi đủ điều kiện clear. |
| 17 | **Sắp xếp số** (`sorting`, `03D`) | Bé kéo số vào thứ tự tăng/giảm theo lựa chọn blueprint. Có thể tái dùng flow để xếp chiều dài/ngày trong tuần nếu Admin có đúng mode và luật so sánh; không mặc định đổi preset. | Thẻ snap vào vị trí, hàng lân cận dịch chỗ có kiểm soát; sai thì thẻ quay lại ô xuất phát, không xáo toàn bộ dãy. Khi đúng hết, đường chạy sáng từ đầu tới cuối. |

#### 18 hồ sơ game mới ứng viên: ba dạng chơi trong mỗi nhóm 03H–03M

Đây là các hồ sơ để làm rõ kho nội dung Phase 3, không phải 18 layout mới. “Dạng đề” là căn cứ có thể nhìn thấy trong các đề đã rà; cách tương tác, animation và một số dạng mở rộng bên dưới là đề xuất thiết kế. Mọi số, đơn vị, thời lượng và mức độ cuối cùng tiếp tục theo phạm vi game lớp 1 Founder duyệt.

| Nhóm/preset ứng viên | Ba hồ sơ game dự kiến (18 tổng) | Flow thao tác của bé | Animation riêng của nhóm |
|---|---|---|---|
| **03H — Bó chục & hàng đơn vị** | H1 Ghép bó chục với que đơn vị để dựng số; H2 bó đủ 10 que hoặc tách bó thành 10 que; H3 tìm số/vị trí còn thiếu trong bảng số/chuỗi chục-đơn vị. | Bé nhận thẻ mục tiêu → kéo bó và que vào khay chục/đơn vị hoặc chạm ô bảng → xem lại số tạo thành → xác nhận. Chỉ dùng thao tác bảng số khi đề mục tiêu thật sự là đọc thứ tự/vị trí. | Que trượt thẳng vào bó; dây buộc quấn quanh chục khi đủ 10 sau trả lời; bó mở thành que khi chọn mode tách. Cột chục/đơn vị sáng lần lượt; tổng không cập nhật trước bước xác nhận. |
| **03I — Đo độ dài** | I1 Căn vật tại vạch 0 rồi đọc cm; I2 so sánh/xếp vật theo thước hoặc số đo; I3 ước lượng rồi kéo thước vào kiểm tra. | Bé đặt vật/thước đúng điểm đầu → chạm vạch cuối hoặc chọn số đo → ở mode nhiều vật, kéo xếp theo số đo → mode ước lượng khóa đáp án trước khi lộ thước kiểm chứng. | Thước trượt vào và dừng đúng vạch 0; đầu cuối vật có chấm mốc rõ; vạch sáng sau khi bé chọn. Không kéo dãn sprite/đổi tỷ lệ trong lúc giải thích; ở mode ước lượng chỉ hiện thước sau khi khóa đáp án. |
| **03J — Đồng hồ giờ đúng** | J1 Đọc đồng hồ giờ đúng; J2 kéo/chạm kim giờ để đặt giờ đúng; J3 nối mặt đồng hồ với hoạt động/trạm trong ngày. | Bé chọn một trong các mặt đồng hồ hoặc chạm/drag tay cầm kim tới số được yêu cầu; mode nối thì chạm hoạt động rồi mặt đồng hồ. Mặc định kim phút nằm số 12; không thêm phút, AM/PM hay 24 giờ. | Kim xoay quanh đúng tâm và snap vào số; mặt đồng hồ không xoay theo kim. Chuông gõ một nhịp sau xác nhận; hoạt động khớp thì hiện vignette vui, không dùng hình nền để lộ đáp án. |
| **03K — Lịch và thứ trong tuần** | K1 Xếp/điền thứ còn thiếu; K2 tìm thứ/ngày theo lịch; K3 hôm qua-hôm nay-ngày mai từ một ngày mốc. | Bé kéo thẻ thứ vào tuần hoặc chạm ô lịch đúng; ở K3, chọn ngày kề trước/sau dựa vào lịch cố định. Không phụ thuộc ngày thật của thiết bị; chỉ tạo lịch tháng nếu nguồn bài đã duyệt hỗ trợ. | Thẻ trượt vào đúng chỗ, dải tuần cuộn một nhịp; tờ lịch lật đúng một trang/ngày khi bé xác nhận. Ngày mốc luôn được đánh dấu trước câu, không lật qua các ngày đáp án một cách tự động. |
| **03L — Hình khối & vị trí** | L1 Nhận dạng/ghép đồ vật với khối lập phương hoặc hộp chữ nhật; L2 đặt vật trái/phải/trên/dưới/trước/sau theo góc nhìn rõ; L3 xếp khối vào chỗ/bóng dựng sẵn. | Bé chọn hoặc kéo khối 2D vẽ phối cảnh vào bóng/ô; ở vị trí, câu chỉ rõ vật mốc và hướng nhìn; ở L3, đặt khối lên điểm snap cố định. Không có physics 3D hoặc góc nhìn đổi bất ngờ. | Khối nghiêng một góc nhỏ để thấy mặt nhận dạng; bóng vị trí nhấp nhẹ; khối snap thẳng vào chỗ và công trình lớn lên một nấc. Sai thì trở lại vị trí ban đầu, không làm sập phần đã đúng. |
| **03M — Chuyến xe buýt nhiều trạm** | M1 Khách lên xe — tìm tổng mới; M2 khách xuống xe — tìm số còn; M3 hai/trên hai trạm, theo dõi số khách trung gian rồi tìm lượng cuối/ô trống. | Xe dừng ở trạm → bé kéo/chạm số khách lên hoặc xuống theo câu kể → chọn số còn trên xe → chỉ sau đúng xe mới chạy trạm tiếp theo. Bảng khách ở mỗi trạm giữ lại để so sánh; biến thể nhiều chặng cần giới hạn số bước và không có số âm. | Xe chạy vào rồi dừng hẳn trước input; hành khách vào/ra theo từng lượt đếm, không nhảy số tức thời; bánh xe quay chỉ khi feedback trước đã kết thúc. Câu sai xe đứng yên và khách giữ trạng thái để bé sửa; hoàn tất tuyến thì xe tới bến, còi/chime nhẹ. |

**Tổng hợp phạm vi đã chốt:** source có 17 preset Admin/14 layout. Catalog draft gồm 35 hồ sơ chơi (17 hiện có cần nâng cấp tương thích ngược +18 mới); nhiều mode có thể gộp nên số lựa chọn Admin cuối sẽ được audit đếm theo form/variant chạy thật. Audit 3.A đề xuất sáu layout mới H–M, tổng 20 layout; 03M có layout riêng. Bản cập nhật kế hoạch này chưa triển khai game.

### 2.5 Flow chung, animation chung và quy tắc khi một game chạy

1. **Vào màn:** trên path, bé chạm node đang mở; avatar đã chọn đi tới node rồi vào Canvas game. Khung yêu cầu ngắn bằng tiếng Việt hiện trong gameplay và được đọc bằng giọng Việt; không có nút “Chơi” riêng trên path. Asset/avatar theo `chosenAvatarId`.
2. **Hiện câu:** props/hình/số đã ở trạng thái trung tính; câu hỏi nêu đúng thao tác. Hint bàn tay/nháy/voice idle mặc định tắt; requirements panel mặc định bật và hai tùy chọn tách biệt. Chỉ animation idle rất nhẹ khi đang chờ.
3. **Bé thao tác:** chạm mục tiêu, kéo thả, nối, sắp xếp hoặc chỉnh kim tùy profile. Khi nhấn, sprite squash nhẹ và bóng rơi dưới vật kéo; hitbox tối thiểu 64×88 px (ưu tiên 80×80 px). Drag snap khi gần điểm đích; object không tự đổi số lượng/trật tự để gợi đáp án.
4. **Trả lời đúng:** số liệu chỉ được xác nhận sau input. Chạy một feedback đúng có điểm đầu/cuối rõ: nảy/snap → hiệu ứng chủ đề của trò chơi → Nene/avatar dùng đúng pose → âm thanh vui nhẹ. Giữ kết quả đủ lâu để bé nhìn; sau đó mới chuyển câu hoặc báo hoàn thành.
5. **Trả lời sai:** chặn chuyển câu; vật/thẻ wobble mềm hoặc quay lại vị trí trước, phát âm thanh retry dịu; câu và phần đã làm đúng vẫn giữ. Chỉ dùng hint nếu gia đình bật; retry giữ nguyên câu/seed theo policy.
6. **Hoàn tất game thường:** cảnh trong đảo mở một đoạn đường/prop nhỏ, node chuyển completed và trả bé về đúng vị trí map; completion/reward theo policy hiện hành. Chơi lại sau hoàn tất dùng flow practice đã duyệt, không tự ghi campaign progress.
7. **Boss mỗi đảo:** một node path; bên trong có đúng 10 câu được chấm. Mỗi câu đúng hoàn tất một phần vật cản; câu sai chỉ cho làm lại câu đó, không reset câu đúng. Câu thứ 10 kết thúc animation toàn đảo và trao huy hiệu theo policy được duyệt.

Animation chung là proposal dựa trên UX đã chấp thuận; animation riêng nằm ở hai bảng catalog ngay trên. Tất cả feedback phải hữu hạn; reduced-motion bỏ chuyển động nhưng vẫn giữ khoảng cho bé xem kết quả; pause/resize không làm mất state; không dùng hiệu ứng trước câu trả lời để tiết lộ đáp án.

### 2.6 Tiêu chí để nói một game đã “nâng cấp xong”

- Luật toán và đáp án được kiểm tra từ blueprint; sinh lại đề có seed, kiểm tra miền số và không sinh đề vô nghiệm.
- Bé dùng được chạm/kéo trên thiết bị cảm ứng; vùng chạm đủ lớn; lỗi được phản hồi nhẹ, chỉ ra bước cần xem lại và làm lại câu sai theo luật hiện hành.
- Animation không làm thay đổi dữ kiện toán: không tự thêm/bớt đồ vật, không lộ đáp án trước khi bé trả lời, không dùng âm thanh để thay hướng dẫn cần thiết.
- Scene dùng avatar bé đã chọn (`chosenAvatarId`), style Chibi Storybook viền nâu `#5C3D2E`, zero-text ngoài chữ/số gameplay đã được duyệt. Hints mặc định tắt, yêu cầu bài mặc định hiện.
- Admin có mẫu cấu hình dễ hiểu bằng tiếng Việt, validate đúng, preview cùng runtime Canvas thật, sửa/lưu nháp/publish. Không cần lập trình để nhập nội dung manual.
- Game cũ, phiên bản đã publish, lịch sử, điểm và câu đang chơi giữ nguyên. Nâng cấp scene không tự đổi blueprint hay placement đã tồn tại.

## 3. Thứ tự triển khai Phase 3 đề xuất

| Chặng | Việc làm | Kết quả review được |
|---|---|---|
| **3.A — Audit catalog và bảo toàn tương thích ngược** | Đối chiếu đủ 17 preset Admin, 14 layout source, 17 placement Rừng, BossRun, blueprint/version, trang tạo/sửa game và 33 công thức. Lập bảng từng preset: giữ nguyên/ nâng cấp/ mode mới; chỉ ra ID, payload, mechanic và hành vi cũ cần giữ. Xác nhận 03M là layout riêng. | Bảng coverage 17 preset +18 hồ sơ ứng viên =35 hồ sơ draft; ánh xạ 33 công thức → profile/layout; danh sách contract tương thích ngược và khoảng trống cần làm. Chưa thay đổi hành vi game cũ. |
| **3.B — Nền gameplay và Admin (đã code, QA pending)** | Giữ 17 preset cũ tương thích; dùng 18 profile H1–M3 và các mode tăng cường/boss đã có trong source làm nền cho các đảo. Founder chưa thử từng game hoặc rà art; không biến việc này thành điều kiện để bắt đầu 3.D/3.E theo chỉ đạo mới. Ghi rõ lỗi/giới hạn phát hiện trong lúc tích hợp từng đảo và sửa khi cần. | Catalog runtime có thể cấu hình/preview; mọi nội dung chưa Founder kiểm vẫn mang nhãn draft/chờ QA. Không tuyên bố 33 công thức đã được Founder nghiệm thu chỉ vì đã có đường thử trong source. |
| **3.C — QA catalog/Admin theo checkpoint, không chặn đảo đầu** | Duy trì checklist cho 49 lựa chọn, các flow create/edit/preview/replay và modal ảnh. Có thể gom thành các đợt Founder review khi họ có thời gian; đồng thời rà đúng profile nào được dùng trong đảo đang làm. Không bắt Founder test hết catalog trước khi dựng Làng Phép Cộng. | Danh sách rõ mục nào đã kiểm, chưa kiểm, lỗi và cách xử lý. Chỉ những gì đã xem mới được ghi accepted; các mục khác tiếp tục pending đến QA/release cuối. |
| **3.D — Khung phân bổ và bản đồ tổng thể** | Giữ tổng 110 node: Rừng 17; Cộng 19; Trừ 19; Hình 19; Đo 18; Thời gian 18. Chốt thứ tự làm năm đảo mới và nguyên tắc dùng chung của world overview, path renderer, node, boss flag, save/progression. Không cần hoàn tất chi tiết toàn bộ 93 placement cùng lúc. Rừng giữ nguyên. | Bản đồ overview sáu vùng và khung phân bổ được cập nhật; xác định mỗi đảo sẽ được chốt mapping riêng ngay trước khi xây đảo đó. Thứ tự làm không đồng nghĩa bắt buộc thứ tự mở khóa trong gameplay. |
| **3.E — Làm từng đảo trọn gói, tuần tự** | Với mỗi đảo mới, lặp một vertical slice hoàn chỉnh trước khi chuyển đảo: **(a)** chốt placement và mục tiêu của riêng đảo đó; **(b)** thiết kế map overview/landmark và path cuộn riêng, thứ tự node, trạng thái khóa/mở/boss; **(c)** viết storyboard animation cho khoảnh khắc đảo được mở/đi vào, chuyển cảnh vào path, node/đường đi, gameplay, boss và phản hồi hoàn tất; **(d)** lập mockup, asset consumers, tái sử dụng/generate asset riêng và review; **(e)** code map, gameplay integration và flow liên quan; **(f)** ghi bằng chứng, QA pending/accepted và lỗi cần sửa. Làm theo thứ tự Cộng → Trừ → Hình khối → Đo lường → Thời gian. | Mỗi đảo có mapping node riêng, map/path/cảnh quan, mô tả animation rõ ràng, assets và source đã hoàn thiện trước khi mở work package đảo kế tiếp. Không yêu cầu Founder duyệt từng preset lẻ trước đảo đầu; không ghi nhận đảo là accepted khi Founder chưa QA. |

#### Storyboard mở đảo mới — đề xuất để review trước khi dựng từng đảo

Các ý dưới đây là hướng chuyển động cần được cụ thể hóa trong screen inventory và animation contract của đảo đang làm. Đây không phải video/cinematic dài: animation ngắn, có trigger rõ, không tiết lộ đáp án, không chạy lại khi tải lại/đồng bộ; reduced-motion chuyển thẳng tới trạng thái cuối. Việc Founder duyệt từng storyboard được ghi riêng, không ngầm coi bản mô tả này là art approval.

| Đảo mới | Bé thấy gì khi đảo được mở lần đầu | Chuyển động/feedback dự kiến | Yêu cầu nối vào map |
|---|---|---|---|
| **Làng Phép Cộng** | Cổng làng sáng lên, con đường từ overview dẫn tới landmark làng. | Ánh đèn/cửa sổ lần lượt ấm lên; avatar bé phản ứng vui nhẹ; cổng mở và camera chuyển vào đầu đường mòn. | Sau reveal, hiện path riêng của Làng Cộng tại node đầu phù hợp với progression; đường đi seamless, không kéo dãn nền. |
| **Dòng Sông Phép Trừ** | Cảnh sông và bến hiện rõ, một lối qua sông được hé mở. | Các phiến đá/bè nổi lần lượt ổn định thành lối đi; nước chuyển động nền nhẹ, không làm xê dịch mốc/node. | Chuyển cảnh kết thúc ở path riêng bên bờ sông; tương tác node không bị nhận nhầm thành kéo map. |
| **Thành Phố Hình Khối** | Cổng thành/biển hiệu hình học nhận diện được từ overview. | Các mảnh hình lớn lắp vào khung cổng đúng vị trí rồi cổng mở; không biến hình sai silhouette toán học. | Các node đầu thành phố hiện sau khi reveal xong; boss landmark vẫn là node thường có cờ boss. |
| **Đỉnh Núi Đo Lường** | Đường lên núi và điểm đo đầu tiên được hé lộ. | Cầu gỗ/thước mốc trượt ra và dừng đúng điểm neo; cờ đích rung nhẹ, không làm thay đổi tỷ lệ cảnh. | Reveal chuyển sang path dốc theo panel; nền seamless và các props không bị kéo bè ngang. |
| **Lâu Đài Thời Gian** | Tháp đồng hồ và đường vào lâu đài xuất hiện. | Kim đồng hồ quay nhẹ tới mốc giờ được chọn cho cảnh rồi dừng; cổng mở theo một nhịp, lịch/props không tự nhảy ngày để gợi đáp án. | Path riêng hiện sau cổng; lần quay lại map giữ trạng thái đã mở, không phát lại reveal như phần thưởng mới. |

Thứ tự làm đảo không đồng nghĩa tự mở khóa theo thứ tự này. Runtime chỉ phát reveal theo sự kiện region eligibility/progression đã được duyệt; nếu chưa có event mới thì overview thể hiện trạng thái vùng theo dữ liệu hiện tại, không tự bật/ép hoàn thành Rừng.

**Điểm còn mở để Founder review trong lúc làm từng đảo:** chọn/điều chỉnh storyboard reveal riêng của đảo đó; chốt chi tiết 19 placement của Làng Phép Cộng dựa trên các profile gameplay hiện có; và xác nhận điều kiện progression nào làm một landmark chuyển sang `available`. Việc progression chưa chốt không cản việc dựng bản đồ/art ở trạng thái draft, nhưng animation trigger không được tự tạo luật mở khóa.
| **3.F — Tích hợp và nghiệm thu toàn phase** | Sau khi hoàn thành source của từng đảo, kiểm tổng 110 node, liên kết overview/path, boss đúng 10 câu, tương thích 17 node Rừng, history/retry/reward/avatar, responsive, loading/texture/audio và Admin. Gom các mục Founder chưa có thời gian QA thành checklist review cuối hoặc các checkpoint đã hẹn. | Báo cáo coverage 35 hồ sơ draft/33 công thức/110 node, status từng đảo, source evidence, Founder QA còn pending và lỗi tồn. Chỉ tuyên bố Phase 3 hoàn tất sau các gate nghiệm thu cần thiết. |

### Cách làm một đảo trong 3.E

| Bước cho từng đảo | Founder sẽ thấy trong bản review | Điều kiện chuyển sang đảo kế tiếp |
|---|---|---|
| 1. Chốt nội dung đảo | Danh sách node của đảo, mục tiêu toán, cách chơi, độ khó và boss 10 câu nằm trong quota của đảo. Các dẫn nguồn SGK chỉ ghi khi đã xác minh. | Placement của đảo hiện tại đủ số lượng trong phân bổ; bài nào chưa rõ được đánh dấu mở, không bịa nguồn. |
| 2. Vẽ map của đảo | Landmark/khung cảnh riêng, đường đi seamless lặp ngang không kéo dãn, node theo dữ liệu và trạng thái khóa/mở/boss; cách quay lại overview. | Map và flow của riêng đảo đã được mô tả trong screen inventory/mockup trước khi code. |
| 3. Mô tả animation mở đảo | Trigger mở cổng/landmark, nhân vật bé đã chọn phản ứng, cảnh reveal, đường nối tới path, trạng thái bỏ qua/reduced-motion và cách tránh chạy lặp khi tải lại. Mỗi đảo có storyboard theo bối cảnh riêng, dùng cùng timing/contract chung khi phù hợp. | Có storyboard cho màn overview và lần đầu đi vào đảo; không để animation mở đảo chỉ nằm trong code mà thiếu mô tả/review. |
| 4. Gameplay, art và code | Những profile dùng ở đảo, cách nối từng node với game, asset reuse/gap, animation trong lúc chơi, boss/hoàn tất; review asset rồi mới code screen tương ứng. | Source/map của đảo hoàn chỉnh và có checklist Founder QA; chưa cần gộp hoặc dựng đảo tiếp theo trong cùng work package. |
| 5. Bàn giao trạng thái | Những gì đã code, evidence kiểm tĩnh, các nội dung chưa thử trên Canvas/thực tế và các quyết định còn mở. | Có thể bắt đầu đảo sau khi source package hiện tại khép; trạng thái Founder chưa xem tiếp tục là pending, không gọi là accepted. |

## 4. Cách phân bổ game và độ khó theo năm đảo

Founder đã chọn **110 node cho sáu đảo**: giữ 17 placement Rừng và thêm 93 placement ở năm đảo mới. Đây là mở rộng so với baseline 64 level `10/12/12/10/10/10`; audit 3.A đã đồng bộ scope Master Plan/Full Screen Flow. Theo chỉ đạo mới, mapping chi tiết sẽ chốt từng đảo khi bắt đầu vertical slice của đảo đó, không chờ catalog QA toàn bộ. Boss cuối mỗi đảo nằm trong node count. Phân bổ 110 được chọn:

| Tổng 6 đảo | Rừng hiện có | Làng Cộng | Sông Trừ | Thành phố Hình khối | Núi Đo lường | Lâu đài Thời gian | Nhận xét |
|---:|---:|---:|---:|---:|---:|---:|---|
| **100** | 17 | 17 | 17 | 17 | 16 | 16 | Mức thấp của khung; mỗi đảo mới có 15–16 màn thường + boss. |
| **110 — Founder đã chọn** | 17 | 19 | 19 | 19 | 18 | 18 | Thêm chỗ cho nhiều variant/gameplay trước boss; 17 placement Rừng vẫn giữ nguyên. |
| **120** | 17 | 21 | 21 | 21 | 20 | 20 | Mức mở rộng; mỗi đảo mới có 19–20 màn thường + boss, cần catalog đủ dày để tránh lặp bài chỉ đổi asset. |

Tất cả số ở bảng là **node map**, đã tính mỗi boss cuối đảo là một node; 10 câu bên trong mỗi boss không cộng vào map. Mức 110 vượt baseline 64 thêm 46 node. 33 công thức brainstorm §2.3 là dạng/recipes cần thử, còn 35 hồ sơ catalog §2.4 là cách chơi/admin profile — hai con số này không cộng với node. Source nội bộ: [Phase 1 handoff — 17 placement Rừng và boss 10 màn](../phase-01-mvp-client/README.md#gameplay-refactor-status-03102026), [Phase 2 handoff — MG-01–07 và Admin](../phase-02-admin-platform/README.md#handoff-hiện-tại--02102026), [chi tiết gameplay 7 game mới](../phase-02-admin-platform/seven-new-mini-games-plan.md). Kịch bản 54 màn cũ ở [bản kế hoạch trước](founder-review-plan.md#phần-5-bảng-đặc-tả-chi-tiết-100-từng-màn-chơi-trong-5-hòn-đảo-mới) chỉ là lịch sử, không phải trần.

### Map/path của Rừng Số Học là mẫu cho năm đảo mới

Năm đảo mới dùng cùng cách vào đảo và đi trên path của Rừng: từ overview chọn đảo → mở map riêng của đảo → chạm node đang mở → avatar di chuyển tới node → vào màn chơi → quay về đúng vị trí trên path. Dùng lại cùng bố cục, kích thước/trạng thái node, cờ boss, cách cuộn đường đi và cách thể hiện node đã mở/đã xong. Không thiết kế một loại map mới cho từng đảo.

Phần thay đổi theo đảo là nền và cảnh quan Chibi riêng, props/NPC phù hợp chủ đề, tên và số node theo placement đã duyệt, nội dung màn và đường mở khóa. Nền path của mỗi đảo vẫn theo quy tắc seamless/recycling hiện có. Tăng độ khó bằng cách dùng nhiều **gameplay khác nhau phù hợp đảo**, rồi nâng độ khó qua số lượng dữ kiện, lựa chọn gây nhiễu, số bước và chuyển biểu diễn. Không lặp cùng một game liên tiếp chỉ để đủ node. Không bắt buộc mọi mini game xuất hiện trên mọi đảo.

### Sắp xếp sáu đảo trên overview theo thứ tự độ khó

Đổi vị trí các đảo trên màn tổng quan để hướng nhìn đi **trái sang phải, rồi hàng trên xuống hàng dưới**. Đặt Rừng Số Học ở góc trên bên trái làm điểm bắt đầu. Bố cục review đề xuất:

| Hàng trên — trái sang phải | Hàng dưới — trái sang phải |
|---|---|
| 1. Rừng Số Học → 2. Làng Phép Cộng → 3. Sông Phép Trừ | 4. Thành phố Hình Khối → 5. Đỉnh Núi Đo Lường → 6. Lâu Đài Thời Gian |

Các số là thứ tự tiến trình gợi ý theo độ khó; cần giữ đường nhìn/đánh số rõ để trẻ đọc theo hàng. Chỉ đổi vị trí landmark và tuyến mở đảo trên overview; giữ nguyên island ID, dữ liệu, asset identity và map path riêng từng đảo. Bố cục được đưa vào chi tiết UI review trước khi chỉnh source world map.

### Cách tăng độ khó và cấu trúc boss 10 câu dùng chung

Mỗi đảo mở từ nhận biết/câu một bước → thao tác với vật → đọc/điền số → kết hợp bước hoặc đổi cách biểu diễn → tình huống ứng dụng → boss. Đây là thứ tự sư phạm đề xuất; khi làm từng đảo ở 3.E, chốt mapping của đảo đó dựa trên gameplay hiện có và rà lại các profile liên quan. Không chờ Founder catalog QA toàn bộ mới được bắt đầu đảo đầu tiên.

| Câu boss | Mức thử thách | Cách chọn nội dung |
|---:|---|---|
| 1–2 | Nhận biết/đếm trực tiếp, dữ kiện ít | Hai mechanic cơ bản đã gặp trong đảo. |
| 3–4 | Thao tác kéo, ghép hoặc sắp xếp một bước | Chọn hai blueprint khác nhau; tránh lặp cùng một level ID trong một lượt boss. |
| 5–6 | Tìm số thiếu, đọc kết quả, so sánh hoặc chọn đúng cách biểu diễn | Dùng các nâng cấp đã được kiểm chứng; mỗi câu vẫn có một mục tiêu chính. |
| 7–8 | Kết hợp hai kỹ năng trong cùng chủ đề hoặc chuyển từ vật thật sang số | Tăng số bước/độ nhiễu vừa phải, không mở kiến thức ngoài đảo. |
| 9 | Bài ứng dụng khó nhất đã luyện trước đó | Dùng biến thể mới có seed từ blueprint an toàn, không dùng bài mới xuất hiện riêng ở boss. |
| 10 | Câu chốt tổng hợp của đảo | Câu khó nhất nhưng cùng giới hạn toán; hoàn thành mới phát animation kết thúc và huy hiệu. |

Mỗi boss là **một node path** và Phase 3 cần có **đúng 10 câu được chấm**. BossRun Forest source hiện lấy 10 level khác nhau; vì một level có thể chứa nhiều câu, audit 3.A đã ghi hướng boss manifest theo câu có phiên bản (§6.1 audit); 3.B sẽ xây và kiểm chứng, giữ nguyên run/lịch sử Forest legacy. Không gọi 10 level được chọn là “10 câu” nếu runtime chưa đảm bảo vậy. Boss mới có thể dùng mechanic khác nhau, nhưng mỗi câu phải lưu đáp án/seed, có thể resume/retry, không lặp câu trong cùng run và được xếp từ dễ đến khó. Mười câu hoàn tất mới ghi boss clear và trao thưởng. Tạo boss mới không được làm đổi policy hoặc lịch sử của Forest.

**Lưu ý trạng thái các bảng chi tiết:** đây là bản dựng theo khung 110 node Founder đã chọn. Giữ flow/animation cũ và phân 18–19 node cho mỗi đảo mới, đã gồm boss. Mỗi level là một placement dùng blueprint, không phải scene riêng. Các hàng mô tả rõ thao tác và animation dự kiến; theo trình tự mới, mapping chi tiết sẽ được rà và chốt từng đảo ngay trước khi dựng đảo đó, bắt đầu từ Làng Phép Cộng. Những hàng của đảo chưa đến lượt là kế hoạch tham khảo, chưa phải mapping cuối đã duyệt.

### Đảo 1 — Rừng Số Học (17 placement source hiện có; giữ làm mẫu)

Danh sách tên/`levelId` dưới đây lấy từ seed source hiện tại theo `order` của path. Rừng có 17 placement trong source đang chạy, gồm các bài seed và bảy placement MG Phase 2; boss ở node 17. Cột animation mô tả flow cần được giữ/đối chiếu lúc audit, không phải xác nhận mọi pose đã được Founder nghiệm thu.

| Node / ID | Tên placement trong source | Bé làm gì | Flow/animation để tham chiếu khi làm đảo khác |
|---:|---|---|---|
| 1 · `nf_001` | Đếm Táo Ngọt Cùng Nene | Chạm từng quả táo một lần rồi hoàn tất số lượng. | Táo nảy theo lần chạm; Nene nhìn theo thao tác; đúng thì cụm táo lấp lánh nhẹ. |
| 2 · `nf_002` | Thu Hoạch Quả Sồi Vàng | Chạm đếm quả sồi; phân biệt mục tiêu với nền. | Sồi rung/nảy từng quả, không tự tăng số khi chưa chạm; đúng thì giỏ sồi nhún. |
| 3 · `nf_003` | Khu Vườn Hình Phẳng Kỳ Diệu | Kéo hình phẳng vào khe đúng. | Miếng hình theo ngón tay, snap vào khe; sai quay về điểm đầu, cổng mở theo từng miếng hoàn tất. |
| 4 · `nf_004` | Bên Nào Nhiều Quả Hơn? | So hai nhóm quả và chọn bên nhiều hơn. | Cân trung tính trước trả lời; sau chọn đúng mới nghiêng về bên nhiều. |
| 5 · `nf_005` | Gộp Quả Vào Giỏ Thần Kỳ | Kéo thêm đồ vật vào nhóm ban đầu rồi chọn tổng. | Từng quả rơi vào giỏ, giỏ lún nhẹ; không hiện subtotal dưới giỏ. |
| 6 · `nf_006` | Chia Sẻ Cà Rốt Cho Thỏ Trắng | Kéo/bớt cà rốt và tìm số còn. | Cà rốt được mang khỏi nhóm từng chiếc; thỏ phản ứng khi chuyển xong, vật còn lại giữ nguyên. |
| 7 · `nf_007` | Cán Cân Bập Bênh Thăng Bằng | Chọn số lượng/đáp án làm cân bằng hai bên. | Cân giữ ngang trước lựa chọn; đúng mới cân lại và phát chime. |
| 8 · `nf_008` | Bước Nhảy Trên Phiến Đá Sỏi | Chọn bước nhảy trên trục số để tới số đích. | Avatar nhún rồi nhảy từng hòn đá, dừng ở mốc; không nhảy thẳng qua đáp án. |
| 9 · `nf_009` | Câu Đố Giúp Bác Gấu Nâu | Nghe chuyện ngắn và điền một số còn thiếu. | Props/tranh đứng yên đến khi bé chọn; thẻ đúng lấp ô, Gấu phản ứng vui. |
| 10 · `nf_011` | Giỏ Picnic Của Sóc Nâu | Đếm riêng từng loại đồ ăn được hỏi. | Chỉ nhóm đang hỏi được nhấn; bố cục giỏ giữ giữa các câu; chọn số đúng thì nhóm nảy đồng bộ. |
| 11 · `nf_012` | Ngôi Nhà Hình Dạng | Đếm đồ vật đời sống theo hình được yêu cầu. | Vật bé chạm có vòng đánh dấu; sau đúng chỉ các vật mục tiêu phóng nhẹ rồi trở về. |
| 12 · `nf_013` | Thu Hoạch Vườn Táo | Chọn số lớn nhất hoặc rổ có nhiều nhất. | Các lựa chọn trung tính; lựa chọn đúng sáng/nhún sau xác nhận. |
| 13 · `nf_014` | Giải Cứu Dòng Suối | Chọn số bé nhất hoặc rổ có ít nhất. | Thẻ/rổ được chạm bật nhẹ; sau đúng dòng nước chảy qua một đoạn ngắn. |
| 14 · `nf_015` | Chuyến Thư Của Chim Sẻ | Nối từng nhóm vật với thẻ số lượng. | Hàng hiện hành được đánh dấu; dây cong vẽ sau input, không đổi kích thước khay giữa câu. |
| 15 · `nf_016` | Bếp Bánh Của Thỏ Trắng | Tính tổng mỗi hàng hai nhóm rồi chạm thẻ kết quả. | Dây nối đậm cong nhẹ; hai nhóm áp gần nhau sau câu đúng, không tự nối trước đó. |
| 16 · `nf_017` | Cổng Bí Mật Trong Rừng | Đếm hình phẳng trong sơ đồ có hình ghép. | Bé đánh dấu từng hình; cổng mở từng nấc sau đúng, sơ đồ không sáng đáp án trước. |
| 17 · `nf_010` · Boss | Thử Thách Boss Thần Rừng Cổ Thụ | BossRun source chạy 10 level/round khác nhau, xếp theo độ khó. | Mỗi round đúng làm nhẹ một phần chướng ngại; sai giữ round; chỉ clear sau khi đủ run. Audit cần xác minh round/question là đơn vị gì trước khi gọi là đúng 10 câu. |

### Đảo 2 — Làng Phép Cộng (19 placement đề xuất)

| Màn | Bé nhìn thấy và làm gì | Game/độ khó dự kiến | Hoạt ảnh và phản hồi |
|---:|---|---|---|
| 1 | Gộp hai giỏ nhỏ; kéo nhóm quả vào vùng chung rồi chọn tổng. | `03A`, cộng bằng vật cụ thể | Vật được nhấc lên, rơi vào giỏ kêu “bụp”, giỏ nhún nhẹ; sau đáp án mới hiện cách gộp. |
| 2 | Gom hai nhóm vật khác nhau vào một bao; chạm kết quả phù hợp. | `03A` hoặc `03S` nếu mỗi dòng cần nối tổng | Đồ vật trượt vào bao theo từng nhóm; bao phồng nhẹ đúng theo số lượng. |
| 3 | Đứng ở số đầu trên đường số rồi nhảy thêm từng bước. | `03B`, cộng một bước | Bé nhún lấy đà, nhảy đúng một viên mỗi lần; viên đá lún nhẹ khi tiếp đất. |
| 4 | Tìm số còn thiếu trong phép cộng đơn giản. | `03E`/adapter hiện hành sau audit | Thẻ số được kéo vào ô; ô khớp thì sáng và cảnh vật nở hoa. |
| 5 | Đếm hai nhóm vịt/quả rồi chọn tổng trong phạm vi nhỏ. | `03A` hoặc `03S` | Vật di chuyển theo nhóm, số đếm chỉ được trình bày sau khi bé trả lời. |
| 6 | Thấy thêm 0 vật và xác định nhóm không đổi. | `03A` hoặc `03N` dạng số nếu hợp mục tiêu | Khay trống giữ nguyên; avatar gật đầu; không tạo vật giả để minh họa 0. |
| 7 | Cộng nhiều nhóm theo từng chặng; chọn đúng điểm đến. | `03B` nâng cấp nếu validator xác nhận | Mỗi lần nhảy có một tiếng cao dần; mốc đã đi qua vẫn nhìn thấy. |
| 8 | Gom 10 que thành một bó chục. | `03H` nếu được duyệt và làm | Bé chọn/kéo đúng 10 que; dây buộc cuốn quanh bó, bảng chục cập nhật sau thao tác. |
| 9 | Tạo số hai chữ số bằng bó chục và que đơn vị. | `03H` | Bó và que rơi vào hai ngăn riêng; mỗi ngăn rung nhẹ, số tổng hợp hiện khi đúng số lượng. |
| 10 | Thêm các bó chục tròn chục rồi chọn kết quả. | `03H` hoặc `03A` nếu data/feedback phù hợp | Xe chở hàng hạ thấp theo số bó; xe chạy tới đích sau khi bé xác nhận. |
| 11 | Điền phần còn thiếu ở hàng đơn vị/chục theo nội dung đã chốt. | Layout hỗ trợ phép tính dọc; chưa mặc định là `03E` cho tới khi kiểm source | Từng thẻ đặt đúng hàng phát sáng riêng; kết quả xuất hiện sau khi đủ các ô. |
| 12 | Nối nhóm quả với thẻ số rồi nối hai nhóm thành tổng; đây là bài tổng hợp trước boss. | `03R` + `03S`, nếu editor/validator đáp ứng luật | Dây nối hiện theo từng cặp; hai nhóm chỉ nhập lại sau khi bé trả lời. |
| 13 | Điền số còn thiếu ở một vị trí của phép cộng hoặc câu chuyện cộng. | Nâng cấp điền ô trống; một ô mỗi câu | Thẻ số trượt vào cầu; cầu chỉ liền lại sau khi phép tính đúng. |
| 14 | Giải tình huống cộng nhiều bước trong phạm vi đã duyệt; nhìn được từng bước trung gian. | `03B` nâng cấp hoặc chuỗi blueprint hợp lệ | Mỗi bước hoàn tất mới cho nhân vật nhảy tiếp; kết quả không xuất hiện trước khi xác nhận. |
| 15 | Điền số hạng đầu còn thiếu từ hai nhóm vật đã nhìn thấy. | `03E` missing-number adapter; một ô trống mỗi câu | Hai cụm vật trượt vào hai bệ; ô số còn thiếu vẫn trống tới khi bé chọn. Đúng thì hai bệ nhập thành một khay. |
| 16 | Tạo số bằng bó chục và que đơn vị rồi chọn số tương ứng. | `03H-H1` | Bó đặt vào cột chục, que vào cột đơn vị; mỗi cột sáng sau thao tác, số chỉ hiện sau xác nhận. |
| 17 | Gom đủ 10 que thành bó; bài nâng độ khó bằng nhiều que gây nhiễu. | `03H-H2` | Que lần lượt trượt vào bó; dây thắt một vòng khi đủ 10. Que thừa còn nguyên để bé kiểm lại. |
| 18 | Chuyến xe buýt đón khách ở hai trạm; bé tính số khách sau mỗi lần lên. | `03M-M1/M3`, dùng dữ liệu cộng theo chặng | Xe dừng tại biển trạm; khách lên theo từng nhịp, bảng số giữ lượng ở trạm 1 rồi mới tới trạm 2. Xe chạy tiếp sau đáp án đúng. |
| 19 — Boss | Chơi đúng 10 câu cộng tăng dần từ gộp vật tới bài nhiều chặng; mỗi câu đúng sửa một phần cây cầu. | Một node boss, pool chỉ lấy game đã gặp ở đảo | 10 nhịp sửa cầu; sai chỉ chơi lại câu hiện tại. Câu cuối lắp nhịp cầu, avatar qua cầu và nhận huy hiệu. |

### Đảo 3 — Dòng Sông Phép Trừ (19 placement đề xuất)

| Màn | Bé nhìn thấy và làm gì | Game/độ khó dự kiến | Hoạt ảnh và phản hồi |
|---:|---|---|---|
| 1 | Chuyển một số vật khỏi nhóm ban đầu sang giỏ của bạn. | `03A`, trừ bằng hành động | Mỗi vật kéo ra có vệt nhẹ và biến mất khỏi nhóm ban đầu; giỏ nhận tăng đúng từng vật. |
| 2 | Đẩy một vật rời khỏi bến, đếm số còn lại. | `03` hoặc `03A` tùy contract | Thuyền trôi khỏi bờ, sóng lan ngắn; vật còn lại không đổi vị trí. |
| 3 | Nhảy lùi theo từng bước tới số cần tìm. | `03B` | Bé quay người, nhảy lùi; mỗi điểm chạm có splash nhỏ, đếm bước rõ. |
| 4 | Cho tất cả vật rời đi và chọn số còn lại là 0. | `03A`/`03N` theo nội dung | Các vật bay/trôi khỏi sân; khung trống vẫn hiện để giải thích số 0. |
| 5 | Bớt một số vật khỏi xô rồi chọn phần còn. | `03A` | Vật bơi về sông; bong bóng nhỏ, không che số vật còn lại. |
| 6 | Trừ theo hai chặng trên trục số. | `03B` nâng cấp nếu được duyệt | Hai nhịp nhảy riêng, mỗi nhịp dừng cho bé nhìn vị trí trung gian. |
| 7 | Chuyến xe buýt có khách lên/xuống theo trạm; tính tổng hoặc phần còn theo câu. | `03M` layout riêng; tái dùng generator/validator cộng-trừ khi hợp | Xe dừng ở từng trạm; khách lên/xuống từng nhóm; bảng trung gian giữ tới khi bé xác nhận. |
| 8 | Tìm lượng còn thiếu để hai bên cân bằng. | `03C` | Đòn cân nghiêng rồi về ngang sau khi đặt đúng vật; chuông nhẹ, không đổi đơn vị. |
| 9 | Cất một số bó chục khỏi kho và đọc phần còn lại. | `03H` nếu được duyệt | Bó gỗ được chuyển sang kho; các bó còn lại sáng lên và số cập nhật. |
| 10 | Điền số thiếu ở bài trừ hai chữ số trong phạm vi đã chốt. | Layout số phù hợp sau audit; không tự giả định `03E` hỗ trợ nhiều ô | Từng ô chục/đơn vị nhận thẻ riêng; bè chỉ chạy khi phép tính đủ. |
| 11 | Ý tưởng cũ là điền dấu vào chuỗi cộng-trừ; cần xác minh nội dung và xem layout hiện có có hỗ trợ chọn toán tử hay không. | Chưa gán `03N` (cực trị không phải chọn dấu); chỉ giữ nếu 3.A chứng minh có layout phù hợp hoặc Founder duyệt mechanic riêng. | Nếu giữ, dấu đặt vào chỗ trống; đường sáng chạy theo biểu thức sau khi xác nhận. Nếu không, thay màn này bằng bài trừ hợp lệ đã học trong đảo. |
| 12 | Nối nhóm ban đầu với số vật còn lại sau khi bớt; so đáp án bằng hình. | `03R`/`03N` nếu đúng dạng biểu diễn | Vật rời nhóm từng chiếc; dây nối chỉ hoàn tất sau câu trả lời. |
| 13 | Điền một số còn thiếu trong phép trừ hoặc tình huống trừ. | Nâng cấp điền ô trống, một ô mỗi câu | Miếng bè được đặt vào đúng chỗ; dòng nước chảy lại khi phép tính đủ. |
| 14 | Giải tình huống có hai bước trừ hoặc kết hợp cộng-trừ nếu nội dung được Founder duyệt. | `03B` nâng cấp; dùng `03M` khi tình huống cần lưu trạng thái khách qua nhiều trạm | Xe dừng ở mỗi bến để bé trả lời từng bước; số hành khách thay đổi đúng theo thao tác. |
| 15 | Tìm số ban đầu còn thiếu khi biết đã bớt bao nhiêu và còn lại bao nhiêu. | `03E` một ô thiếu, blueprint có nghiệm duy nhất | Vật còn lại giữ nguyên; thẻ “đã rời đi” nằm ở bến bên cạnh; bé kéo thẻ số còn thiếu vào ô. |
| 16 | Tách một bó chục thành 10 que để biểu diễn phép trừ theo chục/đơn vị. | `03H-H2`, chỉ dùng phạm vi phép tính được duyệt | Bó mở thành đúng 10 que; que bị bớt trượt sang bên, phần còn lại đứng yên. Không làm biến mất vật trước khi bé trả lời. |
| 17 | Xe dừng hai trạm, khách xuống từng nhóm; tìm số khách còn lại sau mỗi trạm. | `03M-M2/M3`, layout xe buýt riêng | Xe dừng hẳn; khách xuống theo nhóm đã chọn; số khách ở bảng trạm trước còn thấy được để đối chiếu. Sai thì xe/khách giữ trạng thái. |
| 18 | Chọn dấu hoặc phép trừ khớp tranh trước-sau; chỉ một ô cần điền. | `03E` task chọn toán tử hoặc `03C` nếu cùng hợp đồng input | Hai khung tranh giữ nguyên; dấu được kéo vào giữa rồi dòng nước chạy từ hình ban đầu sang hình còn lại sau xác nhận. |
| 19 — Boss | Chơi đúng 10 câu trừ tăng dần từ bớt trực quan tới câu chuyện nhiều trạm. | Một node boss, 10 câu lấy trong catalog đảo | Mỗi câu đúng dọn một chướng ngại; câu sai chỉ được thử lại. Câu cuối thông dòng và trao huy hiệu. |

### Đảo 4 — Thành Phố Hình Khối (19 placement đề xuất)

| Màn | Bé nhìn thấy và làm gì | Game/độ khó dự kiến | Hoạt ảnh và phản hồi |
|---:|---|---|---|
| 1 | Chọn hình tròn/tam giác rồi đặt vào biển báo có viền tương ứng. | `03F` | Miếng ghép hít vào khe, biển báo sáng lên; sai thì miếng trở về vị trí cũ. |
| 2 | Phân biệt hình vuông và chữ nhật bằng cách chọn khung phù hợp. | `03F` | Khung đặt vừa khít; cánh cửa mở nhẹ, không đổi hình học để “vừa” sai. |
| 3 | Phân loại nhiều hình phẳng vào rổ đích. | `03F` nâng cấp mode phân loại nhiều rổ (G02); source 03D chỉ sort số | Hình trượt vào đúng rổ, rổ nảy; hình sai quay về băng chuyền. |
| 4 | Ghép vài mảnh hình đã duyệt thành vật quen thuộc. | `03F` | Mảnh xoay/di chuyển theo snap định sẵn; vật hoàn chỉnh chuyển động nhỏ sau khi lắp xong. |
| 5 | Đặt vật ở trên/dưới đồ vật mốc. | `03L` nếu được duyệt | Bóng vị trí hiện nhẹ; khi thả đúng vật vào vị trí, con vật làm động tác vui. |
| 6 | Xếp nhân vật/vật ở trước hoặc sau mốc theo góc nhìn đã giải thích. | `03L` | Nhân vật bước vào vị trí và quay mặt; giữ góc nhìn nhất quán để trái/phải không mơ hồ. |
| 7 | Đặt vật bên trái/phải theo góc nhìn xác định. | `03L` | Hai tay/điểm đặt được nhấn bằng hình minh họa; vật snap, nhân vật gật đầu. |
| 8 | Chọn vật có dạng khối lập phương trong các đồ vật. | `03L-L1`; 03Q hiện chỉ đếm hình phẳng, không dùng để chấm khối | Vật được chọn xoay góc nhìn 2.5D ngắn để thấy mặt; không dùng physics 3D. |
| 9 | Chọn/đặt vật có dạng khối hộp chữ nhật vào công trình. | `03L` | Khối hạ xuống theo trục thẳng, xếp ổn định; không tạo đổ vỡ vật lý ngẫu nhiên. |
| 10 | Đếm từng loại vật thể/hình theo yêu cầu, chẳng hạn đếm số khối vuông trong khu phố. | `03P` — kiểm kê nhóm | Bé chạm đánh dấu từng vật; bộ đếm tăng một lần cho đúng loại, vật nhiễu không cộng vào số. |
| 11 | Đếm hình ghép trong sơ đồ hoặc tìm đồ vật đời sống có dạng hình đã học. | `03O` hoặc `03Q`, tùy nội dung và hình có phân biệt rõ không | Bé đánh dấu từng hình; đường viền chỉ hiện theo thao tác, sơ đồ không tự sáng đáp án. |
| 12 | Nối tên hình phẳng với hình tròn, vuông, tam giác hoặc chữ nhật tương ứng. | `03F` hoặc matching mode đã duyệt | Bé kéo dây nối; hình đúng nảy nhẹ trong khung, tên và hình không tự ghép trước. |
| 13 | Chạm lần lượt từng đồ vật có cùng hình mục tiêu để đếm, không tính đồ gây nhiễu. | `03Q` / `03P` tùy asset và kiểu câu | Mỗi vật đã chạm có vòng viền mảnh; sau khi chọn số đúng, các đồ vật cùng hình nhún đồng bộ. |
| 14 | Chọn đồ vật đời sống giống khối lập phương hoặc khối hộp chữ nhật mẫu. | `03L-L1` | Mẫu khối quay nhẹ tại chỗ; các đồ vật lựa chọn trượt vào khung so sánh sau khi bé chọn. |
| 15 | Đặt vật bên trái/phải của mốc theo hướng nhìn đã nêu rõ. | `03L-L2` | Mốc đứng yên; vật snap sang vị trí; một dải sáng chỉ hướng sau câu trả lời đúng, không lật camera. |
| 16 | Đặt vật lên/trên/dưới hoặc trước/sau vật mốc theo tranh đã chọn. | `03L-L2`, mỗi câu chỉ một quan hệ | Vật đi theo ngón tay rồi snap; avatar quay về vật mốc và gật đầu khi đúng. Sai thì vật về điểm đầu. |
| 17 | Xếp khối vào các bóng đặt sẵn để hoàn thành công trình đơn giản. | `03L-L3`, điểm snap cố định | Khối hạ xuống thẳng vào bệ; công trình cao thêm một tầng, không có đổ sập vật lý. |
| 18 | Tìm hình phẳng cần thiết để hoàn thiện biển/cửa có bóng hình; chuyển từ nhận biết sang chọn hình trong nhiều phương án. | `03F`, blueprint nhiều lựa chọn nhưng mục tiêu đơn | Biển sáng viền sau khi bé chạm; cửa chỉ mở sau xác nhận, đáp án sai trả về vị trí gốc. |
| 19 — Boss | Chơi đúng 10 câu tăng dần về hình phẳng, hình ghép, khối và quan hệ vị trí. | Một node boss, 10 câu đã luyện trước trong đảo | Mỗi câu đúng lắp một tầng; sai không tháo phần đã lắp. Câu thứ 10 hoàn tất tòa nhà và trao huy hiệu. |

### Đảo 5 — Đỉnh Núi Đo Lường (18 placement đề xuất)

| Màn | Bé nhìn thấy và làm gì | Game/độ khó dự kiến | Hoạt ảnh và phản hồi |
|---:|---|---|---|
| 1 | So hai vật đặt cùng vạch đầu: vật nào dài hơn? | `03C` | Vật được chọn nhấc nhẹ; đường dóng đầu-cuối hiện sau trả lời để giải thích. |
| 2 | So chiều cao hai nhân vật đứng trên cùng mặt đất. | `03C` | Vạch chiều cao mọc từ mặt đất; nhân vật cao cúi chào khi đúng. |
| 3 | Đo bằng gang tay không chuẩn hóa, in dấu nối tiếp trên vật. | `03I` nếu được duyệt | Mỗi lần chạm in một dấu tay liền nhau và bộ đếm tăng đúng một. |
| 4 | Nhận biết vạch 0 và cách đặt điểm bắt đầu thước. | `03I` | Vạch 0 sáng riêng; thước đứng yên để bé chạm, không chạy animation làm lệch mốc. |
| 5 | Kéo vật sao cho đầu vật trùng vạch 0 rồi đọc vạch cuối. | `03I` | Nam châm hút nhẹ về đúng 0; endpoint sáng, đơn vị cm hiện cạnh câu trả lời. |
| 6 | Đọc độ dài vật đã đặt trên thước. | `03I` hoặc lựa chọn số hiện tại sau audit | Vạch cuối nhấp sáng; thước không tự dịch để gợi đáp án trước khi bé chọn. |
| 7 | So sánh hai độ dài theo số đo; ở bài chọn nhanh, chọn số đo lớn nhất/bé nhất. | `03C` và có thể dùng `03N` cho thẻ số đo, sau khi xác nhận presentation phù hợp | Hai dải đặt chung điểm 0; dấu so sánh đặt vào giữa. Nếu dùng thẻ số, chọn đúng thẻ thì thẻ nảy nhẹ; không làm đổi tỉ lệ vật. |
| 8 | Ghép hai đoạn độ dài nếu kiến thức được xác nhận. | `03I` hoặc mechanic cộng hiện có nếu hỗ trợ đơn vị | Hai đoạn nối đầu-cuối, tổng chiều dài và số chỉ xuất hiện sau xác nhận. |
| 9 | Ước lượng trước, sau đó dùng thước kiểm tra. | `03I` | Chọn xong mới có thước trượt vào làm đối chiếu; animation không đổi chiều dài vật. |
| 10 | Sắp xếp 3–5 vật theo chiều dài hoặc chiều cao sau khi quan sát/đo. | `03D` + `03C`, nếu phần chấm giữ được đúng quan hệ | Vật được xếp vào hàng từng chiếc; thước chuẩn chỉ xuất hiện sau lượt ước lượng nếu cần giải thích. |
| 11 | Ước lượng rồi đo/so sánh một tình huống khác với các câu đầu. | `03I` sau khi asset và geometry được xác nhận | Bé khóa đáp án ước lượng trước; sau đó thước trượt vào từ mốc 0 để kiểm chứng. |
| 12 | Đặt đầu vật trùng vạch 0 rồi đọc số tại đầu còn lại. | `03I-I1` | Thước trượt vào và dừng yên; vạch 0 sáng trước khi thao tác, đầu vật có chấm màu riêng. |
| 13 | Đọc số đo của một vật đã nằm trên thước, chọn đúng thẻ cm. | `03I-I1` | Vạch cuối sáng sau câu trả lời; thước đứng nguyên, không dịch để chỉ đáp án. |
| 14 | So ba vật theo chiều dài, chọn dài nhất/ngắn nhất từ số đo. | `03I-I2` + `03N` nếu form cực trị phù hợp | Các vạch đo xuất hiện cùng gốc; vật được chọn trượt nhẹ lên vị trí đầu hàng khi đúng. |
| 15 | Ghép từng vật với nhãn số đo tương ứng. | `03I-I2`, matching rows riêng | Dây nối đi từ vật tới thẻ cm; khi đúng, nhãn nằm ngay dưới vật, không đổi kích thước hình. |
| 16 | Sắp xếp ba vật theo độ dài tăng dần sau khi quan sát số đo. | `03I-I2` + `03D` nếu validator sắp thứ tự hỗ trợ | Vật snap vào hàng từng chiếc; các thẻ lân cận dịch chỗ gọn, không tự xếp hộ. |
| 17 | Chọn ước lượng trước, rồi mở thước để kiểm tra kết quả. | `03I-I3`, mode mở rộng cần Founder duyệt | Bé khóa thẻ ước lượng; tấm che thước trượt sang bên và thước hiện để đối chiếu. Đáp án cũ vẫn nhìn được. |
| 18 — Boss | Chơi đúng 10 câu tăng dần về so sánh, đọc cm, căn vạch 0 và chọn số đo. | Một node boss; chỉ lấy dạng đã gặp ở đảo | Mỗi câu đúng lắp một tấm ván; sai giữ phần đã hoàn thành. Câu cuối hoàn thiện cầu lên đỉnh và trao huy hiệu. |

### Đảo 6 — Lâu Đài Thời Gian (18 placement đề xuất)

| Màn | Bé nhìn thấy và làm gì | Game/độ khó dự kiến | Hoạt ảnh và phản hồi |
|---:|---|---|---|
| 1 | Nhận biết kim giờ, kim phút và mặt đồng hồ. | `03J` nếu được duyệt | Kim được chạm sáng; quả lắc chuyển động nhỏ, không làm kim đổi vị trí. |
| 2 | Đọc giờ đúng từ mặt đồng hồ có kim phút ở 12. | `03J`/chọn đáp án hiện có tùy audit | Kim giờ chỉ rõ số; tranh sinh hoạt nền gợi sáng/tối nhưng không tiết lộ đáp án. |
| 3 | Đọc một giờ đúng khác gắn với hoạt động trong ngày. | `03J` | Chuông rung một lần sau xác nhận, nhân vật/khung cảnh ăn mừng ngắn. |
| 4 | Đặt kim giờ tới mốc được yêu cầu nếu đúng chương trình. | `03J` | Kim xoay quanh đúng tâm và snap vào vạch giờ; giảm chuyển động có bản tĩnh. |
| 5 | Nhìn thứ tự bảy ngày trong tuần. | `03K` hoặc `03D` nếu contract đủ | Dải ngày mở lần lượt; thứ tự đọc theo tiếng Việt, không gắn nốt nhạc theo ngày nếu gây lẫn. |
| 6 | Điền ngày còn thiếu trong chuỗi tuần. | `03K`/layout sequence sau audit | Thẻ ngày lướt vào đúng chỗ; sâu/ribbon chuyển động nhẹ theo thứ tự. |
| 7 | Trả lời hôm qua/hôm nay/ngày mai trên lịch dữ liệu cố định. | `03K` | Mép lịch lật để lộ ngày liên quan; lịch không phụ thuộc ngày thật trên thiết bị. |
| 8 | Đọc thứ/ngày từ một tờ lịch có dữ liệu nhất quán. | `03K` | Tờ lịch lật một trang sau khi trả lời; thứ và số ngày được nhấn riêng. |
| 9 | Ghép hoạt động với giờ/ngày nếu bài học phù hợp. | `03J` + `03K` hoặc `03D` sau audit | Đường nối hiện dần; mỗi thẻ chỉ nối khi bé xác nhận, tránh ghép tự động lộ đáp án. |
| 10 | Xếp thứ tự hoạt động theo giờ hoặc ngày; đối chiếu đồng hồ với thẻ lịch. | `03D` kết hợp `03J`/`03K` khi validator hỗ trợ | Thẻ nối từng cặp; dây sáng chạy sau khi bé xác nhận, không tự nối đúng. |
| 11 | Giải câu tổng hợp giờ đúng, thứ tự ngày và đọc lịch với dữ liệu cố định. | `03J` + `03K` | Kim/ tờ lịch chỉ chuyển sau khi bé chốt từng ý; sai thì giữ lại phần đúng. |
| 12 | Ghép các thứ trong tuần theo thứ tự; không hiển thị sẵn mọi nhãn. | `03K-K1` | Các thẻ trượt vào dải tuần; mỗi slot giữ rõ vị trí, dải không tự dịch thứ khi sai. |
| 13 | Tìm thứ bị thiếu trong một chuỗi tuần ngắn. | `03K-K1` hoặc `03D` nếu schema sort hỗ trợ | Ô trống phát sáng nhẹ; thẻ đúng snap vào chỗ, dải tuần phát một nhịp sáng từ đầu tới cuối. |
| 14 | Từ ngày mốc, chọn hôm qua hoặc ngày mai trên lịch tuần. | `03K-K3` | Ô ngày mốc có huy hiệu nhỏ; tờ lịch lật đúng một ngày sau khi bé chọn, không lấy ngày thật của thiết bị. |
| 15 | Tìm một ngày/thứ cụ thể trên tờ lịch dữ liệu cố định. | `03K-K2` | Bé chạm ô lịch; ngày được khoanh bằng vòng sáng sau submit, tờ lịch không cuộn đáp án tới trước. |
| 16 | Kéo kim giờ tới giờ được yêu cầu; kim phút đứng ở số 12. | `03J-J2` | Kim quay quanh trục đúng, snap vào vạch giờ; mặt đồng hồ không xoay theo, chuông phát sau khi xác nhận. |
| 17 | Nối đồng hồ giờ đúng với hoạt động/trạm tương ứng. | `03J-J3` | Bé nối hai thẻ bằng dây cong; hoạt động hiện vignette ngắn sau khi nối đúng, không có chuyển động nền lộ đáp án. |
| 18 — Boss | Chơi đúng 10 câu tăng dần về đọc giờ, thứ trong tuần và truy vấn lịch. | Một node boss; không lấy kiến thức chưa luyện trong đảo | Mỗi câu đúng khớp một bánh răng; câu cuối làm đồng hồ chạy một vòng ngắn và trao huy hiệu. |

## 5. Yêu cầu Admin và tài sản cho mọi game được chọn

### Admin tạo game bằng tay

Cả 17 preset đang có sau nâng cấp và mọi profile/mode Phase 3 được duyệt phải tạo/sửa được tại `/games/new` và trang sửa, không chỉ tồn tại ở seed. Nếu 2–3 mode dùng chung một flow, chúng có thể dùng cùng form với bộ chọn mode rõ ràng; Admin vẫn phải cấu hình được dữ liệu riêng của từng mode. Form cần tên dễ hiểu tiếng Việt, mục tiêu, dữ liệu đầu vào, giới hạn/đáp án, validator và thông báo lỗi; preview phải lấy đúng dữ liệu form qua Phaser Canvas thật. Các trường đảo/skill/độ khó/nguồn/version/publish giữ theo contract Phase 2. Chưa cho publish nếu profile chưa biên soạn và preview an toàn.

### Art và animation

Tra `apps/game/public/assets/shared/asset-manifest.json`, asset Phase 1 và Phase 2 trước khi tạo. Reuse avatar/Nene/UI/FX/object family phù hợp; nhân vật chơi luôn theo `chosenAvatarId`. Generate chỉ asset thiếu bằng prompt độc lập theo docs và cần review; không crop/tách pixel mockup. Mọi scene dùng Phaser Canvas 2D, viền nâu `#5C3D2E`, touch target chuẩn, animation ngắn có reduced-motion, có cleanup khi rời màn. Path từng đảo giữ nền lặp ngang và cơ chế panel/culling theo hợp đồng shared asset.

## 6. Bất biến cần giữ trong lúc thực hiện

- **Tương thích ngược 17 preset:** không xóa/đổi preset ID hoặc mechanic routing đang dùng; không viết lại blueprint đã tạo, 17 placement Rừng, tiến trình hoàn thành, attempt/history/reward hay dữ liệu Admin cũ. Nâng cấp phải giữ mặc định và cách chấm cũ; chức năng mới bật bằng mode/config/version opt-in. Dùng adapter/migration có kiểm soát nếu schema cần thêm trường, với fallback đọc an toàn cho blueprint cũ. Bài cũ phải tiếp tục mở/chơi/replay bằng đúng luật cũ sau nâng cấp.
- Giữ nguyên level ID/placement Forest đã có và vị trí boss trong path; không tự chuyển game cũ sang mechanic khác. Phạm vi nâng cấp trước hết là tương thích dữ liệu và thêm khả năng chọn mode mới khi tạo blueprint mới.
- Tổng 110 node đã được Founder chọn. Gate 3.A đã đồng bộ scope Master Plan/README/Full Screen Flow; ở 3.D cập nhật catalog placement và register từng màn để bỏ baseline 64 khỏi vai trò mục tiêu hiện hành nhưng vẫn giữ lịch sử/decision record. Bản 54 màn cũ cùng 60/66/71 đã rút khỏi phương án.
- Không khẳng định các chủ đề/trang sách, 13-topic count cũ hay ánh xạ lesson trong bảng cũ là đúng trước khi đối chiếu nguồn áp dụng. Có thể duyệt trò chơi bổ trợ theo mục tiêu toán mà không ép phủ toàn SGK.
- Boss vẫn chiếm một placement trong số placement mỗi đảo; 10 câu bên trong không cộng thành 10 node map. Không đổi cơ chế thưởng/clear đã duyệt khi chưa review.
- **Trình tự lịch sử** từng là gameplay toàn catalog → Founder QA toàn catalog → dựng đảo. Quyết định Founder 04/10 thay đổi điểm này: có thể bắt đầu từng đảo khi catalog runtime còn chờ QA; hoàn thiện source/map/animation/asset package của Làng Phép Cộng trước rồi mới làm đảo tiếp theo. Giữ QA pending rõ ràng; không tự mở browser để test.

## 7. Quy tắc lập kế hoạch áp dụng cho các phase sau

Quy tắc plan tiếng Việt chi tiết, dễ hiểu cho Founder đã nằm trong [AGENTS.md, mục 11](../../../AGENTS.md#11-quy-tắc-lập-kế-hoạch-bằng-antigravity-artifact-plan-mandatory-interactive-artifact-plan). Với Phase 3 và các kế hoạch sau, nội dung phải giải thích mục tiêu, quy mô, lựa chọn còn mở, từng đảo/từng màn, thao tác của bé, trạng thái/animation/feedback, asset cần dùng, gate/thứ tự và quyết định Founder cần đưa ra. Khi brainstorm game theo đề kiểm tra, rà đề mẫu giữa kỳ I, cuối kỳ I, giữa kỳ II và cuối kỳ II; ghi rõ dạng câu thực sự thấy trong đề, cách chuyển nó thành gameplay, rồi nối từng dạng với mechanic/layout source. Không suy ra số game chỉ từ số layout hoặc chủ đề; không tự cộng một màn cho mỗi nội dung. Ghi nguồn và giới hạn bộ đề. Tài liệu kỹ thuật riêng cho AI/code được phép đi kèm, phải liên kết và nhất quán với plan tiếng Việt, không được thay thế phần Founder review.

## 8. Các quyết định Founder đã chốt

| Hạng mục | Quyết định đã ghi nhận |
|---|---|
| Catalog | Lấy đủ 17 preset source hiện có làm nền; nâng cấp tương thích ngược để game đã tạo trong Rừng không hỏng. Cộng 18 hồ sơ ứng viên thành catalog draft 35 hồ sơ; MG-01–07 đã nằm trong 17, không cộng hai lần. |
| Quy mô | 110 node cả sáu đảo: 17 Rừng giữ nguyên và 93 node ở năm đảo mới; boss tính một node mỗi đảo. |
| Dạng đề | Thử đủ 33 công thức ở §2.3; khi kiểm thử thực tế sẽ đánh giá lại mức phù hợp/trùng lặp. |
| 03M | Giữ game xe buýt và làm layout riêng thử nghiệm. |
| Boss | Mỗi boss đảo có đúng 10 câu tăng dần, lấy từ blueprint phù hợp đã luyện trong đảo; mỗi boss vẫn là một node. |
| Flow/animation | Đồng ý hướng flow chung §2.5 và mô tả thao tác/animation từng game. |
| Phân kỳ | Quyết định cũ “làm xong toàn bộ gameplay và Founder thử cả catalog trước khi dựng đảo” đã được thay đổi ngày 04/10/2026. Hiện làm từng đảo trọn gói: bắt đầu Làng Phép Cộng, hoàn tất mapping của đảo, map/path, storyboard animation mở đảo và animation liên quan, asset/code rồi mới sang đảo tiếp theo. Gameplay/Admin hiện có là nền draft; Founder QA chưa xong và phải tiếp tục ghi pending. |
| Overview | Sắp xếp lại thứ tự map theo độ khó, đọc trái sang phải rồi hàng trên xuống hàng dưới; Rừng Số Học ở góc trên trái. Thứ tự chi tiết đề xuất trong §4. |

Các chi tiết còn để audit xác nhận là số lựa chọn Admin cuối sau gộp mode, số layout cần tạo thật, cách các công thức 33 được cover, và mapping độ khó cụ thể cho từng placement. Chúng không làm thay đổi các quyết định phạm vi ở bảng trên.

## 9. Tài liệu liên quan và gate tiếp theo

- Điều phối phase: [README Phase 3](README.md), [phase index](../README.md), [Phase 2 handoff](../phase-02-admin-platform/README.md).
- Bản 54 kịch bản lịch sử cần đối chiếu, không coi là trần hay mapping đã duyệt: [Founder review plan trước đây](founder-review-plan.md), [bản đồ 64 level](curriculum-level-map.md).
- Kế hoạch Phase 2 cho bảy game và lịch sử triển khai: [seven-new-mini-games-plan.md](../phase-02-admin-platform/seven-new-mini-games-plan.md).
- Kỹ thuật game/Admin: [nâng cấp mini game và cấu hình Admin](nang-cap-mini-game-va-cau-hinh-admin.md), [contracts mechanic](mechanic-contracts.md), [content/Admin integration](content-admin-integration.md), [verification/release](verification-and-release.md).
- Gate 3.A hoàn tất audit source: [bảng kiểm kê/coverage/compatibility](catalog-source-audit-2026-10-04.md), [snapshot legacy](legacy-source-baseline-2026-10-04.json). 3.B đã được triển khai trong source nhưng chưa runtime/Founder nghiệm thu; 3.C manual catalog QA còn pending. Theo chỉ đạo Founder 04/10, không chờ thử hết catalog mới bắt đầu 3.D/3.E: làm Làng Phép Cộng trước, hoàn thành source/map/animation package của đảo, rồi lần lượt qua các đảo còn lại. QA chưa thực hiện vẫn phải giữ trạng thái pending và được lên checkpoint/đợt nghiệm thu phù hợp.

## 10. Năng lực Artifact Plan

Hướng dẫn dự án yêu cầu thẻ Antigravity Interactive Artifact Plan có `RequestFeedback: true` và `UserFacing: true`. Trong các công cụ khả dụng ở phiên Codex này không có API tạo thẻ Antigravity native. Vì vậy bản này được lưu thành tài liệu review có thể đọc/góp ý theo mục; **không giả lập frontmatter hoặc tuyên bố đã tạo thẻ native**. Nếu Founder cần đúng UI thẻ Antigravity, nội dung có thể đưa vào Artifact Plan khi mở trong môi trường có công cụ native tương ứng.

### Kết quả gate 3.A — 04/10/2026

**Gate 3.A hoàn tất — audit source 04/10/2026:** [catalog-source-audit-2026-10-04.md](catalog-source-audit-2026-10-04.md). Xác minh 17 preset Admin, 14 layout, 13 mechanic, 17 seed Rừng; mapping đủ 33 dạng bài (3 có nền/14 nâng cấp/16 mới). Đích catalog 35 hồ sơ, 20 layout dự kiến gồm 03H–03M; scope 110 node. Khi ghi audit, 3.B chưa triển khai. Handoff hiện tại thay thế câu “gate tiếp theo là 3.B”: gameplay 3.B nay đã có source nhưng QA pending; theo chỉ đạo Founder mới, bắt đầu 3.D/3.E theo từng đảo, trước tiên Làng Phép Cộng.

Các điểm phải xử lý ở 3.B/3.C: edit/save giữ số 0 và payload cũ; story thống nhất routing/replay; questionId/version ghép hình; generator đúng miền số; boss theo câu có phiên bản. Forest legacy không bị thay run/policy/lịch sử. Xem audit §7 để biết bằng chứng và gate phụ trách.
