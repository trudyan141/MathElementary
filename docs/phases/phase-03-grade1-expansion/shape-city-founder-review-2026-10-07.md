# Thành Phố Hình Khối — kế hoạch để Founder duyệt

## 1. Mục tiêu và phạm vi đề xuất

Phần tiếp theo của Phase 3 là **Thành Phố Hình Khối**, theo thứ tự triển khai đã thống nhất: Làng Phép Cộng → Sông Phép Trừ → Thành Phố Hình Khối → Đỉnh Núi Đo Lường → Lâu Đài Thời Gian. Thứ tự làm không thay luật mở đảo của từng bé.

Đề xuất giữ khung **18 trạm thường + 1 boss** của [bảng ý tưởng trước](founder-review-plan-2026-10-03.md#đảo-4--thành-phố-hình-khối-19-placement-đề-xuất), nhưng thiết kế thành hành trình có câu chuyện, thao tác và animation riêng cho từng trạm. Đây là quy mô đề xuất để duyệt; không phải số game đang có trong Admin và không giới hạn số trạm Admin có thể thêm sau này. HK01–HK19 bên dưới chỉ là mã trao đổi trong plan, chưa phải ID game/placement đã tạo.

**Câu chuyện:** bé cùng Robot Hình Khối hoàn thiện một thành phố đồ chơi. Bé đi qua cổng thành, phố cửa hàng, công viên, xưởng xây dựng rồi tới quảng trường. Mỗi game hoàn tất một việc nhỏ: lắp biển, sửa cửa sổ, xếp quà, đặt đồ đúng vị trí hoặc dựng mô hình. Boss là Robot Hình Khối thân thiện tổ chức lễ khai trương, không tấn công hay phạt bé.

Kiến thức chính: 4 hình phẳng (tròn, vuông, tam giác, chữ nhật), 2 khối (lập phương, hộp chữ nhật), vị trí trên/dưới, trái/phải, trước/sau và **ở giữa**; thực hành lắp ghép/xếp hình. Phạm vi này có căn cứ tại §1.1. Đề xuất **5 mini game mới có luật chơi riêng** cùng các mẫu hiện có được nâng cấp; không coi 18 trạm là 18 mechanic mới. Không đưa khối trụ/cầu/nón, đếm mặt/khuất của khối, vật lý 3D hoặc bài xoay hình phức tạp vào tuyến lớp 1 mặc định. Source có hỗ trợ một số lựa chọn rộng hơn không đồng nghĩa chúng thuộc nội dung lớp 1.

Không tuyên bố đã đối chiếu bài/trang SGK khi chưa có bằng chứng ấn bản áp dụng. Nội dung được gắn kỹ năng rõ trong Admin; tính năng đối chiếu SGK giữ quy trình chung, không trở thành bước cấu hình bản đồ.

### 1.1 Kiểm chứng lớp 1 học hình và khối nào

| Phạm vi | Nội dung xác minh | Cách áp dụng vào plan |
|---|---|---|
| Hình phẳng lớp 1 | Vuông, tròn, tam giác, chữ nhật: **4 loại** | HK01–HK04, HK11–HK13, HK18; màu/kích thước có thể thay đổi nhưng geometry phải đúng |
| Hình khối lớp 1 | Khối lập phương, khối hộp chữ nhật: **2 loại** | HK08–HK10, HK14, HK17; không bắt đếm mặt/cạnh/đỉnh hoặc suy số khối khuất |
| Vị trí lớp 1 | Trên–dưới, phải–trái, trước–sau, **ở giữa** | HK05–HK07, HK15–HK16; bổ sung ở giữa vào HK15, không bỏ vì source L2 chưa có |
| Thực hành lớp 1 | Lắp ghép, xếp hình bằng mô hình/vật thật | HK04/HK17 là biến thể game luyện tập, không đòi kiến thức xoay/phân tích 3D |
| Khối trụ và khối cầu | Toán 2 Kết nối tri thức, tập hai, **Bài 46: Khối trụ, khối cầu** | Giữ cho nội dung lớp 2 hoặc gói mở rộng được Founder duyệt riêng; không gắn nhãn kỹ năng lớp 1 |
| Khối nón | Không nằm trong danh sách khối lớp 1 của tài liệu được kiểm | Không thêm vào tuyến lớp 1 chỉ vì runtime có asset/config |

Căn cứ lớp 1: [tài liệu tập huấn Toán 1 — Kết nối tri thức](https://api.iseebooks.vn/upload/Tap%20huan/Bo%20ket%20noi/Lop%201/toan/T%C3%A0i%20li%E1%BB%87u%20t%E1%BA%ADp%20hu%E1%BA%A5n%20To%C3%A1n%201.pdf), phần chủ đề Hình phẳng, hình khối, bảng so sánh chương trình mới. Tài liệu nêu các nhóm hình/khối/vị trí ở trên và cách tiếp cận trực quan. Căn cứ lớp 2: [SGK Toán 2, tập hai trên thư viện số NXB Giáo dục Việt Nam](https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-2.4491484302), mục lục chủ đề 9/Bài 46. Có thể tra thêm [học liệu Toán 1 tập một](https://oltm.hoclieu.vn/sach/83ed6253-441f-4779-bf09-b21f555dac81), Bài 14 về hai khối và Bài 15 về vị trí.

Đây là xác minh phạm vi nội dung, chưa phải xác nhận từng trang/ấn bản hay bật trạng thái đối chiếu cho game Admin. Nguồn online được tra phục vụ plan; không dùng tranh sách làm runtime asset. **Khối cầu khác hình tròn:** không được lấy sprite tròn, đổi tên thành cầu và coi là đã hỗ trợ khối cầu. Nếu Founder chọn mở rộng ngoài lớp 1, cầu cần asset, tên gọi, schema/compiler/renderer/form/replay riêng và đối chiếu lớp 2; chưa nằm trong scope triển khai bản này.

### 1.2 Rà mini game hiện có và khoảng thiếu

Bảng này mô tả khả năng **source**, không khẳng định instance đã publish/được Founder nghiệm thu trong Admin. Trước tạo nội dung sẽ kiểm ID/revision live theo quy trình chung; lượt plan không truy cập database hoặc browser.

| Mini game/mã chọn Admin hiện có | Source và khả năng thực tế | Khoảng thiếu với thành phố |
|---|---|---|
| **Ghép hình vào ô — `shapes`**, `puzzle_gate`, 03F | `PuzzleGateScene.ts`, model puzzleGate: token/sockets tròn, vuông, tam giác, chữ nhật, kéo vào khe | Có nền tảng ghép theo loại; chưa là game tìm lỗi rồi sửa hoặc ghép geometry thành xe |
| **Nghe tên và chọn hình — `G01`** | `phase3-games.ts`, `Phase3GamesScene.ts`: chọn một hình theo tên | Reuse cho HK12, thêm bối cảnh/feedback; không gọi thành mechanic mới |
| **Phân loại hình vào khay — `G02`** | Compiler tạo từng câu theo loại; renderer đưa một token vào/chọn khay phù hợp | HK03 cần mode nhiều kiện trên cùng màn và chấm toàn đơn, không báo source đã có hệ bưu điện nhiều kiện |
| **Ghép tranh rồi đếm hình — `G07`** | Mẫu là danh sách loại hình theo thứ tự; runtime lắp vào ô, rồi có câu đếm thứ hai | Chưa có tọa độ ghép thành silhouette xe/nhà. HK04 dùng mini game mới SC02, không đổi nền G07 rồi gọi hoàn tất |
| **Nhận dạng hình khối — `L1`**, `spatial_blocks/solid` | Danh sách cho phép cube/cuboid/cylinder/cone, form Tạo/Sửa có lựa chọn; `match` hiện đặt **sprite khối** làm mẫu rồi chọn khối | Chưa có `sphere`/khối cầu trong domain hay canonical manifest được rà; chưa có mẫu đồ vật thật ánh xạ khối. HK08/HK14 phải nâng cấp cấu hình/asset rõ |
| **Đặt vật theo vị trí — `L2`**, `spatial_blocks/position` | Táo quanh hộp, 6 quan hệ left/right/above/below/front/behind; form chỉ chọn quan hệ | Chưa có ở giữa, chọn vật/mốc/bối cảnh/hướng đoàn tàu. HK05–HK07/HK16 cần nâng cấp; HK15 cần game mới có hai mốc |
| **Xây mô hình khối — `L3`**, `spatial_blocks/build` | Lưới 3×3, bật/tắt các ô cube theo mẫu; mobile còn nút chuyển hàng | Chưa dựng mô hình nhiều loại khối theo slot. Không reuse nguyên UX chuyển hàng; HK17 dùng SC05, toàn mẫu/khay/slot thấy cùng lúc |
| **Thám tử hình ghép — `composite`**, `count_composite`, 03O | `composite-shapes.ts`, `CountCompositeScene.ts`: geometry hữu hạn, đếm polygon; có mode trace, nhiều family gồm ngũ giác | Không hỗ trợ mọi tranh khu phố tùy ý. HK11 chỉ dùng family được chứng nhận hoặc bổ sung family có geometry/chấm đúng; không đưa ngũ giác vào core lớp 1 |
| **Kiểm kê giỏ quà — `categories`**, `count_by_category`, 03P | Chỉ 5 asset táo/cà rốt/dâu/lê/nấm, 2–3 nhóm; renderer hiện đồ tĩnh rồi chọn số, không đánh dấu từng vật | Chưa đếm nhóm hình khối. HK10 phải thêm mode solid inventory với whitelist/class/count/replay; không đổi asset tùy ý qua form cũ |
| **Tìm hình quanh mình — `life-shapes`**, `count_life_shapes`, 03Q | `count-life-shapes.ts`, `CountLifeShapesScene.ts`: 4 hình phẳng; whitelist đồ canonical, chọn số; chưa có dấu trên từng object | Reuse nền tảng HK13, bổ sung đánh dấu tùy chọn và animation đóng gói; không coi các thao tác này đã sẵn |

Nguồn Admin: `apps/web/src/lib/game-builder.ts` đăng ký các template/profile; `apps/web/src/components/admin/phase3-fields.tsx` là form G/L hiện hành. Các profile G/L dùng `packages/shared-types/src/phase3-games.ts` và `apps/game/src/scenes/Phase3GamesScene.ts`. Chính sách giữ payload cũ; mở rộng bằng mode/schema version rõ và cùng renderer cho Admin/client.

## 2. Bé đi qua đảo như thế nào

### 2.1 Mở đảo và bước vào thành phố

Khi đảo đáp ứng release/map/game/placement đã publish và bé đủ quyền theo progression hoặc Vượt cấp chung, world overview dùng hiệu ứng mở đảo chung: khóa rung rồi tách mảnh, mây trôi tan, landmark chuyển từ xám sang màu. Mốc đã xem lưu theo bé + lớp + đảo sau khi hiệu ứng hoàn tất; đổi view giữa chừng không làm mất lượt reveal. Reduced motion hiện trạng thái mở gọn, không rung hay bắn mảnh.

Sau đó chạm đảo để vào đường đi. Cổng thành lắp ba miếng trang trí lớn vào vị trí rồi mở trong khoảng 1 giây, dẫn mắt vào trạm đầu. Đây là hiệu ứng đi vào path, tách khỏi hiệu ứng phá khóa trên overview. Không yêu cầu bé ghép cổng để được vào, không tự bật một công tắc riêng tên “Mở Thành Phố cho bé”.

### 2.2 Bản đồ đường đi

Nền thành phố đồ chơi Chibi có quảng trường, nhà thấp, hàng cây và xưởng nhỏ; gam kem, xanh ngọc, gỗ mật ong, điểm màu san hô. Trang trí gợi hình học nhưng khu vực đặt node phải thoáng, không gây nhầm đồ nền thành đáp án.

Tuyến đường đi qua năm cụm cảnh quan, lên xuống vừa phải theo địa hình. Tọa độ trạm được khác Rừng/Làng/Sông; các trạm không xếp thành một hàng. Dùng chung node, bảng tên, khóa, cờ boss và nhân vật đã chọn. Connector giữa các trạm giữ **nâu #9A5B3A, alpha 0.7, nét 7px** theo component dùng chung; không vẽ thêm lớp trắng/kem hoặc đổi màu theo thành phố.

Kéo bản đồ dừng ở trạm cuối cộng khoảng đệm nhỏ, bao gồm cả kéo tay, wheel và tự focus. Nền seamless lặp để phục vụ catalog dài, nhưng vùng kéo tính theo trạm hiện hành, không theo số panel nền. Tuyến rỗng không kéo; tuyến ngắn không dư một màn hình trống. Preview Admin và client dùng cùng layout/bounds.

### 2.3 Vào game, trả lời và hoàn tất

Chạm node đã mở → avatar và bạn đồng hành nhảy tới → vào game trực tiếp. Khung yêu cầu ngắn ở phía trên, đối tượng chơi ở giữa, nhân vật ở vùng riêng không che bài. Giọng Việt hỗ trợ nghe tên hình/hướng; caption ngắn và hình minh họa giúp chơi khi tắt tiếng. Giữ hints mặc định OFF và requirements ON, không tự bật bàn tay/nhấp đáp án vì mute.

Mỗi bài cho bé thấy toàn bộ dữ kiện cần thiết ngay trên màn hình; không chuyển slide để đếm đủ một nhóm. Mức đầu có 2–3 lựa chọn, sau tăng tới 4 loại hoặc 6–8 vật rõ ràng. Tăng khó bằng phân biệt, vị trí và kết hợp thao tác; không tăng khó bằng vật nhỏ, che khuất hoặc tốc độ.

Đúng: vật snap/chuyển động theo ý nghĩa bài, âm thanh vui ngắn, avatar phản ứng rồi mới chuyển kết quả. Sai: rung nhẹ hoặc trả vật về chỗ cũ, bé thử lại; không sập công trình đã đúng. Không hiện bộ đếm cộng dồn để lộ đáp án bài đếm. Chơi lại tạo biến thể hợp lệ; làm lại câu sai giữ đúng đề và revision ban đầu.

## 3. Danh sách 18 mini game thường

Danh sách giữ mục tiêu của 18 trạm trong bảng trước, thay cách trình bày thành nhiệm vụ cụ thể. Các thời lượng animation là mục tiêu thiết kế, sẽ tinh chỉnh qua Founder manual QA; chuyển câu luôn chờ feedback hữu hạn, không chờ idle loop.

**Cách đọc:** “reuse” giữ luật chấm hiện có, có thể đổi art/feedback; “nâng cấp” phải bổ sung khả năng đã chỉ ra; “mới” có hợp đồng nhiệm vụ/chấm riêng, không chỉ thay bối cảnh. SC01–SC05 là mã thiết kế đề xuất, chưa phải template ID đã đăng ký hoặc game Admin đã tạo.

| Màn | Mini game sử dụng | Phân loại |
|---|---|---|
| HK01 | Ghép hình vào ô — `shapes` / 03F | Reuse luật ghép, art cổng mới |
| HK02 | **SC01 — Robot soi lỗi** | **Mới:** tìm phần sai rồi sửa đúng |
| HK03 | Bưu điện phân hình — nâng cấp `G02` nhiều kiện | Nâng cấp mode, không mechanic mới |
| HK04 | **SC02 — Xưởng ghép tranh** | **Mới:** lắp mảnh vào hình mẫu có geometry thật |
| HK05 | Kệ trên/dưới — nâng cấp `L2` | Nâng cấp prop/mốc/slot |
| HK06 | Tàu trước/sau — nâng cấp `L2` | Nâng cấp hướng nhìn/mốc |
| HK07 | Hai bên đài phun — nâng cấp `L2` | Nâng cấp bối cảnh và vùng đặt |
| HK08 | Quà vuông — nâng cấp `L1` nhận dạng qua đồ vật | Nâng cấp object→solid |
| HK09 | **SC03 — Đơn hàng cần trục** | **Mới:** lấy đúng bộ khối theo đơn hình ảnh |
| HK10 | Kho khối — nâng cấp `categories` / 03P mode solid inventory | Nâng cấp whitelist/class/replay |
| HK11 | Bức tranh khu phố — `composite` / 03O | Nâng cấp family đúng geometry nếu cần |
| HK12 | Trạm phát thanh — `G01` | Reuse nhận hình theo tên |
| HK13 | Cửa hàng cùng hình — `life-shapes` / 03Q | Nâng cấp đánh dấu/feedback |
| HK14 | Ghép khối với đồ thật — nâng cấp `L1` mode match | Nâng cấp mẫu vật thật, không mới |
| HK15 | **SC04 — Robot giao hàng theo mốc** | **Mới:** chọn vị trí theo một/hai mốc, có ở giữa |
| HK16 | Sân khấu — nâng cấp `L2` | Nâng cấp depth/layer, một quan hệ mỗi câu |
| HK17 | **SC05 — Kiến trúc sư nhí** | **Mới:** dựng mẫu theo slot có loại khối |
| HK18 | Cửa thiếu một mảnh — `shapes` / 03F | Nâng cấp nhiệm vụ single missing/choices |
| HK19 | Robot khai trương — `B10` / BossRun | Reuse orchestration, pool publish thành phố |


### HK01 — Biển báo cổng thành

- **Mini game dùng:** Ghép hình vào ô — `shapes`, mechanic `puzzle_gate`, scene 03F. **Phạm vi:** reuse luật kéo-snap; thêm art cổng theo cảnh. Biến thể Admin `city-gate` theo [contract HK01](shape-city-hk01-contract.md); campaign mẫu tròn–tam giác, replay dùng các cặp trong bốn hình lớp1 và hiện trọn một/hai miếng.

- **Học/chơi:** nhận biết tròn và tam giác. Bé thấy hai biển báo trống, kéo hai miếng từ khay vào khe cùng hình. Không cần đọc tên để biết nơi đặt.
- **Animation:** miếng nhấc lên theo tay và có bóng; thả đúng snap 0.2 giây, biển bật thẳng rồi lấp lánh. Hoàn tất, cánh cổng mở ngắn. Thả sai miếng trở về khay, không ép méo cho vừa.
- **Asset:** reuse token hình phẳng, avatar, khung yêu cầu và FX chuẩn; thêm cổng/biển trống tách lớp nếu kho chưa có đúng bối cảnh. Mặt biển và miếng ghép độc lập để sửa hình qua cấu hình.

### HK02 — Cửa sổ nhà bánh: Robot soi lỗi

- **Mini game dùng:** **SC01 — Robot soi lỗi**. **Phạm vi:** **mini game mới**; mẫu `shapes` chỉ cung cấp sprite/geometry/hitbox, không có luật tìm lỗi–thay mảnh.

- **Học/chơi:** phân biệt vuông/chữ nhật và đối chiếu tranh mẫu. Ba cửa sổ đã lắp, trong đó đúng một khung khác mẫu về loại hình. Bé chạm khung sai để nhấc ra rồi chọn khung thay từ ba lựa chọn cùng màu. Mức đầu có một cửa thiếu để làm quen thao tác; mức chính phải tìm lỗi trước, không tự khoanh lỗi.
- **Animation:** khung bé chọn nhấc khỏi tường; sửa đúng, rèm mở và chủ nhà vẫy tay. Chọn nhầm khung đang đúng chỉ nhún nhẹ rồi giữ nguyên. Thay sai trả mảnh về khay; tường không đổi tỉ lệ để chấp nhận hình sai. Tranh mẫu luôn còn thấy, không thành bài ghi nhớ.
- **Asset:** reuse hai hình chuẩn; thêm mặt tiền nhà, rèm và socket trống. Giữ cạnh vuông bằng nhau; chữ nhật đủ khác để nhận ra trên điện thoại.

### HK03 — Bưu điện phân hình

- **Mini game dùng:** Phân loại hình vào khay — `G02`, mode mới nhiều kiện. **Phạm vi:** nâng cấp; source hiện là từng token/câu, phải thêm nhiệm vụ phân loại trọn nhóm.

- **Học/chơi:** phân loại 4–6 bưu kiện có nhãn hình vào 2–4 hòm thư cùng hình. Bé kéo từng kiện, không phải nhớ đồ bị giấu ở slide khác.
- **Animation:** kiện đúng trượt vào cửa hòm, nắp bật rồi đóng; kiện sai quay về vị trí nguồn. Hoàn tất, xe thư nhỏ chạy ngang vùng hậu cảnh, không xuyên vùng chơi.
- **Asset:** reuse hình chuẩn và bảng gỗ; thêm hòm thư trống, kiện gỗ và xe thư nếu thiếu. Nhãn là sprite hình gắn động, không có đáp án in sẵn vào nền.

### HK04 — Chiếc xe từ các hình

- **Mini game dùng:** **SC02 — Xưởng ghép tranh**. **Phạm vi:** **mini game mới**; reuse token, không dùng chuỗi ô G07 để giả tranh ghép.

- **Học/chơi:** ghép 4–6 mảnh theo mẫu rõ: thân chữ nhật, cabin vuông, hai bánh tròn. Bé đặt mảnh vào đúng vị trí của silhouette xe hoàn chỉnh; mẫu màu và vùng ghép cùng thấy, không là chuỗi ô G07. Mức đầu có bóng từng mảnh, sau chỉ viền ngoài và các điểm ghép rõ; chưa yêu cầu xoay hay cắt mảnh.
- **Animation:** mỗi mảnh snap đúng giữ nguyên; lắp xong bánh quay, xe nhún và lăn một đoạn ngắn trên đường riêng. Đáp án sai không tháo mảnh đã đúng.
- **Asset:** reuse token hình phẳng; thêm khung mẫu xe, nền xưởng và trục bánh tách lớp. Đề mẫu và kết quả phải dùng cùng geometry, không là hai tranh gần giống.

### HK05 — Kệ đồ trên và dưới

- **Mini game dùng:** Đặt vật theo vị trí — `L2`, preset kệ đồ. **Phạm vi:** nâng cấp lựa chọn prop/mốc và hai slot trên–dưới.

- **Học/chơi:** nghe/xem yêu cầu “đặt gấu ở trên chiếc hộp” hoặc “ở dưới chiếc hộp”. Một mốc và hai vùng đặt rộng; mỗi câu chỉ một quan hệ.
- **Animation:** đồ chơi hạ vào kệ đúng, gấu vẫy tay; kệ đung đưa rất nhẹ sau khi đúng. Sai trở về khay, không lóe vùng đúng trước trả lời.
- **Asset:** reuse khối hộp chuẩn; thêm kệ hai tầng và gấu đồ chơi khi thiếu. Khoảng cách tầng đủ lớn để vật không chạm mốc.

### HK06 — Chuyến tàu trước và sau

- **Mini game dùng:** Đặt vật theo vị trí — `L2`, preset đoàn tàu. **Phạm vi:** nâng cấp reference frame theo hướng đầu máy, không dùng tọa độ táo–hộp mặc định.

- **Học/chơi:** vị trí trước/sau theo **đoàn tàu đang hướng sang phải**, đầu máy rõ ràng. Bé đặt một toa đồ chơi trước hoặc sau toa có cờ theo lời yêu cầu; câu và hình chỉ rõ hướng di chuyển.
- **Animation:** nối đúng, móc toa khép và cả đoàn chạy ngắn cùng hướng; sai toa về chỗ cũ. Không lật camera giữa câu.
- **Asset:** thêm đầu máy/toa/móc nối cùng perspective, cờ sprite riêng; reuse avatar và FX. Nhiệm vụ này cần duyệt cách minh họa quan hệ trước/sau, không mặc nhiên dùng nhánh source hiện có.

### HK07 — Hai bên đài phun nước

- **Mini game dùng:** Đặt vật theo vị trí — `L2`, preset đài phun. **Phạm vi:** nâng cấp mốc/prop; camera và mốc cố định.

- **Học/chơi:** trái/phải theo góc nhìn của bé trên màn hình. Bé đặt chậu hoa sang bên yêu cầu của đài phun cố định; không dùng trái/phải của nhân vật quay đối diện để gây mơ hồ.
- **Animation:** chậu snap xuống, hoa nở và nước bật nhẹ sau đáp án đúng. Sai chậu về khay. Đài và camera đứng yên.
- **Asset:** thêm đài phun, chậu hoa tách lớp; reuse UI và avatar. Hai vùng trái/phải đủ xa nhưng cùng trong màn.

### HK08 — Quà vuông của robot

- **Mini game dùng:** Nhận dạng hình khối — `L1`, mode recognize với đồ vật. **Phạm vi:** nâng cấp object→solid canonical; tuyến chỉ cube/cuboid.

- **Học/chơi:** nhận biết khối lập phương qua vật thể. Bé chọn một hộp quà dạng khối lập phương giữa 3 đồ vật, gồm một hộp chữ nhật đủ khác tỉ lệ.
- **Animation:** quà đúng nhấc lên, nơ rung và robot gật đầu. Không xoay một ảnh phẳng rồi coi đó là xoay khối 3D; nếu cần đổi góc phải có frame đúng phối cảnh.
- **Asset:** reuse `phase3_cube`, `phase3_cuboid` và robot canonical; thêm nơ độc lập hoặc hộp quà đúng geometry nếu asset trơn gắn nơ không hợp.

### HK09 — Chở gạch xây phố

- **Mini game dùng:** **SC03 — Đơn hàng cần trục**. **Phạm vi:** **mini game mới**; nhiệm vụ lấy đủ bộ khối theo đơn, không chỉ kéo một viên vào bóng.

- **Học/chơi:** nhận đơn hàng hình ảnh gồm 2 khối lập phương và 1 khối hộp chữ nhật. Bé chọn khối từ kho vào pallet, được bỏ khối chọn nhầm rồi chạm chuông giao hàng. Đúng khi đủ loại/số lượng của đơn; một khối đúng không tự hoàn tất nhiệm vụ. Mức đầu một loại, sau hai loại, tổng 2–5 khối, không đếm mặt.
- **Animation:** cần trục đưa từng khối đã chọn vào pallet theo đường an toàn; bé bỏ một khối thì móc nhấc lại về kho. Giao đúng, pallet tới bệ và công trình thêm một phần; giao sai, robot động viên và giữ pallet cho bé sửa, không bật đèn chỉ khối sai khi hints OFF. Cần trục không che lựa chọn hay đi xuyên vật.
- **Asset:** reuse cube/cuboid khi tỉ lệ/góc nhìn phù hợp; thêm bệ xây và cần trục có móc tách lớp. Không kéo dãn cube thành cuboid.

### HK10 — Kiểm kê kho đồ chơi

- **Mini game dùng:** Kiểm kê giỏ quà — `categories`, mechanic `count_by_category`, 03P; mode solid inventory mới. **Phạm vi:** nâng cấp validator/whitelist/replay/class và đánh dấu; source cũ chỉ có nông sản.

- **Học/chơi:** đếm khối lập phương trong nhóm tối đa 8 đồ vật nằm tách nhau. Bé có thể chạm đánh dấu rồi chọn số, không có số tổng tự tăng.
- **Animation:** vật đã chạm có vòng đánh dấu nhỏ, chạm lại bỏ dấu; sau trả lời đúng chỉ nhóm mục tiêu nhún đồng bộ và cửa kho mở. Vật nhiễu không được tự loại hoặc tự đánh dấu là sai trước khi bé trả lời.
- **Asset:** reuse hai khối chuẩn; thêm nền kho/bệ nếu cần. Bài đếm khối cần cấu hình và chấm lớp khối rõ, không dùng bộ đếm hình phẳng để suy khối.

### HK11 — Bức tranh khu phố

- **Mini game dùng:** Thám tử hình ghép — `composite`, mechanic `count_composite`, 03O. **Phạm vi:** reuse geometry family được hỗ trợ hoặc thêm family có kiểm chứng; không đưa tranh bất kỳ vào chấm.

- **Học/chơi:** tìm số tam giác/vuông/chữ nhật trong một tranh ghép ít mảnh, chẳng hạn mái nhà và cửa. Dùng sơ đồ có danh sách hình và đáp án xác định; mức đầu đếm mảnh riêng nhìn thấy, không có hình chồng khó phân biệt.
- **Animation:** bé chạm đánh dấu hình; đúng, tranh hoàn thiện màu và cây rung nhẹ. Không tự tô hết hình cần đếm trước khi trả lời.
- **Asset:** reuse geometry/renderer đếm hình ghép khi phù hợp; thêm bố cục tranh bằng dữ liệu geometry chuẩn. Khác biệt giữa “mảnh hình” và “mọi hình tạo thành” phải nằm rõ trong yêu cầu và validator.

### HK12 — Trạm phát thanh hình học

- **Mini game dùng:** Nghe tên và chọn hình — `G01`, mechanic `task_variant/shape_name`. **Phạm vi:** reuse luật nhận hình; thêm art/feedback đài phát thanh.

- **Học/chơi:** nghe tên hình rồi chạm một trong bốn hình. Đây là phiên bản dễ dùng của mục tiêu nối tên–hình trong plan cũ: không bắt bé lớp 1 đọc và kéo dây từ chữ. Khi tắt tiếng, tên ngắn vẫn hiện và nút nghe lại luôn sẵn; cần Founder duyệt lựa chọn này.
- **Animation:** loa mở sóng nhẹ lúc đọc; hình đúng nhảy lên biển đài rồi hạ xuống, robot gật đầu. Phản hồi không dựa riêng vào âm thanh.
- **Asset:** reuse G01, bốn token hình và nút loa canonical; thêm mặt đài trang trí nếu cần. Không dùng hình đáp án làm minh họa câu hỏi của nhiệm vụ nghe tên.

### HK13 — Cửa hàng đồ vật cùng hình

- **Mini game dùng:** Tìm hình quanh mình — `life-shapes`, mechanic `count_life_shapes`, 03Q. **Phạm vi:** reuse chấm loại hình; thêm đánh dấu tùy chọn và animation đóng gói vì source chưa có.

- **Học/chơi:** đếm đồ vật có mặt phẳng tròn hoặc vuông giữa các vật đời sống dễ nhận ra: đĩa, nút áo, khung, bánh. Bé chạm đánh dấu và chọn số; tối đa 8 vật đồng thời.
- **Animation:** sau đúng, đúng nhóm được đóng gói vào giỏ, ruy băng cột lại; cảnh quầy vẫn giữ đủ vật để bé hiểu đáp án. Không chạy băng chuyền khiến phải phản xạ nhanh.
- **Asset:** reuse `life_round_plate`, `life_round_button`, `life_square_frame`, `life_square_cookie`; thêm giỏ/ruy băng nếu thiếu. Chọn đồ có silhouette đúng, không đếm hộp phối cảnh như hình vuông phẳng.

### HK14 — Ghép khối với đồ thật

- **Mini game dùng:** Nhận dạng hình khối — `L1`, mode match có mẫu vật thật. **Phạm vi:** nâng cấp mapping objectAsset→solid; match hiện tại chỉ mẫu khối với lựa chọn khối.

- **Học/chơi:** mẫu cube hoặc cuboid ở một bên; bé chọn đồ vật cùng dạng ở bên kia, ví dụ xúc xắc khối lập phương hoặc hộp khăn giấy dạng hộp chữ nhật. Không xét màu.
- **Animation:** vật đúng trượt vào khung đối chiếu cạnh mẫu, viền khớp cùng nhịp rồi robot nhận món đồ. Không biến đổi vật sai thành vật đúng.
- **Asset:** reuse L1 và khối chuẩn; thêm 2–4 đồ vật đời sống đúng perspective nếu kho thiếu. Xúc xắc không dùng để dạy đếm chấm trong nhiệm vụ này.

### HK15 — Giao hàng theo mốc

- **Mini game dùng:** **SC04 — Robot giao hàng theo mốc**. **Phạm vi:** **mini game mới**; có một/hai mốc và ở giữa, không gắn nhãn L2 đã hỗ trợ.

- **Học/chơi:** robot giao kiện theo tấm thẻ yêu cầu. Mức đầu là trái/phải của hộp thư; mức chính là **ở giữa hộp thư và ghế**. Bé chọn một trong ba bệ đặt rõ ràng, có đúng một đáp án. Mỗi lượt chỉ một yêu cầu đang hiển thị, không phải nhớ chuỗi; đồ trang trí không thành mốc khác.
- **Animation:** robot chở kiện tới bệ bé chọn; đúng, kiện đáp xuống, cờ hộp thư bật và robot đưa ngón tay cái. Sai robot quay về điểm nguồn để chọn lại, không tự đi tiếp tới bệ đúng. Với ở giữa, hai mốc đứng yên; đường chạy không che bài hoặc gợi đáp án trước khi chọn.
- **Asset:** reuse hòm thư/kiện HK03 và UI vị trí HK07; chỉ thêm action robot nếu bộ canonical thiếu. Tăng khó bằng nhận ra mốc, không bằng che vùng đặt.

### HK16 — Sắp sân khấu khai trương

- **Mini game dùng:** Đặt vật theo vị trí — `L2`, preset sân khấu. **Phạm vi:** nâng cấp prop/mốc/depth và layer; giữ một quan hệ mỗi câu.

- **Học/chơi:** một câu chỉ một quan hệ trên/dưới hoặc trước/sau giữa vật và bục sân khấu. Với trước/sau theo chiều sâu, dùng phối cảnh cố định, hai vùng không trùng và lời dẫn khác nhiệm vụ đoàn tàu HK06.
- **Animation:** vật đúng vào vị trí, rèm hé và dây cờ đung đưa; phần thân vật vẫn đủ nhìn thấy để kiểm đáp án. Sai vật quay về, không đè lên vật mốc.
- **Asset:** thêm bục, rèm, chậu cây có thứ tự layer rõ. Hướng dẫn trước/sau chiều sâu là điểm phải Founder manual duyệt; nếu khó hiểu, thay quan hệ của trạm này bằng trên/dưới trong cùng blueprint có phiên bản mới.

### HK17 — Xưởng xây mô hình

- **Mini game dùng:** **SC05 — Kiến trúc sư nhí**. **Phạm vi:** **mini game mới**; slot có loại cube/cuboid và hình mẫu hoàn chỉnh, không lưới L3 đổi hàng.

- **Học/chơi:** dựng 3–5 khối lập phương/hộp chữ nhật theo mô hình bên cạnh, vào các slot có vị trí và loại khối rõ. Cùng góc nhìn, không có khối ẩn; chọn khối rồi kéo vào chỗ thiếu, chưa cần xoay. Mẫu, khay và toàn bộ mô hình thấy cùng màn trên mobile, không nút chuyển hàng như L3.
- **Animation:** khối hạ xuống bệ, bụi gỗ nhỏ và công trình nhún nhẹ khi hoàn tất. Không có physics đổ sập; sai chỉ trả khối đang đặt.
- **Asset:** reuse cube/cuboid và helper snap nếu phù hợp; bổ sung bệ/mô hình/slot đồng phối cảnh. Renderer nhiệm vụ mới SC05 dùng cùng dữ liệu cho mẫu và kết quả, không lấy tranh nền làm chuẩn chấm; L3 chỉ là nền tảng tham khảo, không đáp ứng sẵn loại khối của từng slot.

### HK18 — Cánh cửa cuối phố

- **Mini game dùng:** Ghép hình vào ô — `shapes`, mechanic `puzzle_gate`, 03F; mode một mảnh thiếu. **Phạm vi:** nâng cấp cấu hình lựa chọn/missing slot; không mini game mới.

- **Học/chơi:** tìm mảnh hình còn thiếu trong một biển/cửa ghép. Có 4 lựa chọn khác màu và kích thước nhưng chỉ một hình hợp lệ; vị trí mục tiêu nhìn rõ, không xoay phức tạp.
- **Animation:** mảnh đúng gắn vào, bốn đèn nhỏ trên cổng sáng tuần tự và cổng mở dẫn tới quảng trường. Sai không chạy animation mở cổng.
- **Asset:** reuse bộ hình và socket đã dùng HK01/HK04; thêm biến thể cổng quảng trường khi có lý do bố cục. Khác HK04 ở nhiệm vụ chọn một phần thiếu, không lặp ghép cả tranh.

### 3.1 Đặc tả 5 mini game mới để duyệt

Các game mới khác nhau ở nhiệm vụ, trạng thái và cách chấm. Mỗi game phải thành mẫu chọn được trong Admin, có default/Tạo/Sửa/OCR review/preview/replay/gallery; mã SC chưa có trong runtime. Asset/chuyển động tái sử dụng không khiến game mới thành bản sao payload cũ.

#### SC01 — Robot soi lỗi · HK02

**Vòng chơi:** nhìn mẫu và 3 khung đã lắp → chọn đúng vị trí có lỗi → chọn khung thay → cửa sổ được sửa. Có hai hành động khác nhau, không chỉ một khe trống. Bé có thể đổi lựa chọn; sai không phá phần đã đúng. Không giới hạn thời gian.

**Ví dụ/chấm:** mẫu gồm vuông–chữ nhật–vuông, tường hiện vuông–vuông–vuông. Vị trí giữa sai; thay bằng chữ nhật. Chấm trọn nhiệm vụ khi cả vị trí lỗi và loại thay đều đúng; vị trí đúng loại nhưng khác kích thước/màu không bị coi lỗi nếu bài chỉ hỏi loại hình.

**Admin:** chọn mẫu mặt tiền, 2–4 vị trí, hình chuẩn từng vị trí và vị trí bị thay; hệ thống sinh khung sai và khay có đáp án duy nhất. Cấu hình default ba cửa sổ như ví dụ. Validator buộc đúng một lỗi về loại hình; replay đổi vị trí/mẫu/loại, không sinh câu không lỗi hoặc hai lỗi. Payload mới có version, không tự diễn giải `shapes` cũ thành game sửa lỗi.

**Animation/asset:** khung nhấc, đưa mảnh thay vào, rèm mở/chủ nhà vẫy; thêm khung tháo-lắp/rèm tách lớp. Reduced motion chuyển trạng thái tức thì. Boss một câu là cả vòng sửa lỗi, không chấm riêng cú chạm tìm lỗi.

#### SC02 — Xưởng ghép tranh · HK04

**Vòng chơi:** mẫu xe/nhà ở bên trái, silhouette trống và khay ở giữa/phải → kéo 4–6 mảnh vào slot của tranh → công trình/xe hoạt động. Cùng một lượt cần xác định **loại và vị trí**, khác G07 chỉ ghép danh sách theo thứ tự.

**Ví dụ/chấm:** xe gồm thân chữ nhật, cabin vuông, hai bánh tròn. Mảnh vào slot khớp type/orientation đã cho; hai bánh giống nhau được hoán đổi, không chấm sai vì ID vật. Thành công khi đủ mọi slot. Không thêm câu đếm thứ hai mặc định; nếu chọn biến thể ghép-rồi-đếm sẽ là cấu hình hai câu rõ, không boss-compatible một câu.

**Admin:** chọn mẫu xe/nhà được chứng nhận, số mảnh, bật bóng từng mảnh hoặc silhouette ngoài, bật/tắt mảnh nhiễu và số lượng nhiễu. Không nhập tọa độ; geometry/slot do mẫu chuẩn cung cấp. Validator kiểm khớp geometry/không chồng mảnh ngoài ý đồ/có đủ nguồn; replay đổi mẫu và xáo khay trong domain đã duyệt, không sinh hình ngẫu nhiên chưa chứng minh ghép được.

**Animation/asset:** mảnh nhấc có bóng/snap, bánh quay rồi xe lăn ngắn; nhà mở rèm. Thêm art kết quả tách lớp, giữ geometry thật. Reduced motion giữ tranh hoàn tất tĩnh. Boss dùng một mẫu đầy đủ 3–4 mảnh không có bước đếm phụ.

#### SC03 — Đơn hàng cần trục · HK09

**Vòng chơi:** đọc đơn bằng hình/số lượng → lấy khối vào pallet → có thể lấy bớt → bấm chuông giao hàng → cần trục giao nếu đơn đúng. Có trạng thái bộ khối đã chọn và thao tác sửa đơn, khác L1 chọn một đáp án hoặc 03P đếm nhóm sẵn.

**Ví dụ/chấm:** đơn 2 cube + 1 cuboid; pallet 1 cube + 2 cuboid chưa đạt dù tổng đều 3. Chấm vector số lượng từng loại, thứ tự chọn không quan trọng. Hiện đơn mục tiêu là dữ kiện hợp lệ, không phải bộ đếm làm lộ đáp án bài đếm HK10. Không tự chấm ngay từng cú lấy để buộc bé tổng hợp cả đơn.

**Admin:** loại khối trong đơn, số mỗi loại, mẫu công trình/điểm giao; 1–2 loại, tổng 2–5. Kho đủ nguồn, khối dư là lựa chọn nhưng không làm scene quá chật. Validator/replay giữ miền cube/cuboid, đảm bảo cung đủ/có cách sửa và không sinh đơn rỗng. Default 2 cube + 1 cuboid. Không mở thêm trụ/cầu/nón trong replay.

**Animation/asset:** móc cần trục lấy/thả có điểm neo, pallet/kho/bệ riêng, gỗ đáp nhẹ và robot xác nhận; cần frame/action phù hợp khi actor hiện tại không đủ. Reduced motion chuyển vật tức thì và không chặn chuông. Boss chấm một đơn hoàn chỉnh.

#### SC04 — Robot giao hàng theo mốc · HK15

**Vòng chơi:** thẻ yêu cầu đang thấy, một hoặc hai mốc rõ → bé chọn bệ → robot đi giao → thử lại nếu sai. Nhiệm vụ có quan hệ với **hai mốc** và “ở giữa”, khác L2 chỉ một táo quanh một hộp. Không biến thành mê cung/đọc lệnh lập trình.

**Ví dụ/chấm:** bệ giữa hộp thư và ghế là đáp án; hai bệ còn lại ở ngoài hai mốc. Chấm target slot theo quan hệ hình học và mốc, không chấm tọa độ click ngẫu nhiên. “Ở giữa” là vị trí trong khoảng hai mốc; không yêu cầu đúng trung điểm. Nếu có nhiều slot thỏa quan hệ phải chấp nhận mọi slot hợp lệ hoặc không cho xuất bản câu đó.

**Admin:** chọn relation trái/phải/ở giữa, mốc A/B bằng hình, bố cục ngang đã duyệt và tối đa ba bệ; chọn actor chuyển hàng/prop trong whitelist. Relation giữa buộc có hai mốc khác nhau, slot phân biệt. Replay đổi mốc/kiện/đích trong layout hợp lệ, không random độc lập tạo đáp án mơ hồ. Default ở giữa hộp thư và ghế.

**Animation/asset:** robot đi có frame thật, xe đẩy/kiện và đường di chuyển tách lớp; giao đúng cờ bật, sai quay lại nguồn. Tôn trọng avatar của bé ở vùng quan sát; robot NPC không thay avatar. Reduced motion đặt hàng tức thì, không đợi tween. Boss chấm một lần giao, cùng preview/client.

#### SC05 — Kiến trúc sư nhí · HK17

**Vòng chơi:** nhìn bản vẽ mô hình → chọn khối từ khay → đặt vào slot tương ứng → kiểm toàn mô hình. Có vị trí **và loại khối** ở từng slot, khác L3 chỉ bật/tắt ô có cube. Cho chọn lại/tháo khối nhầm, giữ phần đã đúng.

**Ví dụ/chấm:** hai chân cube và một thanh cuboid đặt ngang trên; chấm mapping slot→solid và độ đầy, không dùng hidden count/physics. Không cho khối lơ lửng: slot trên chỉ nhận sau khi chân đỡ đủ, hoặc preset dùng bệ đỡ cố định. Các khối cùng loại thay thế được nhau.

**Admin:** chọn mô hình ghế/cổng/nhà đơn giản, 3–5 slot, bật bóng slot hoặc chỉ xem mẫu, số khối nhiễu. Mỗi model cung cấp geometry, type, thứ tự đỡ hợp lệ và điểm neo; không bắt Admin tự nhập x/y. Validator kiểm mẫu đủ nguồn, không slot khuất, hai loại nhìn phân biệt; replay xáo khay hoặc chọn model đã chứng nhận, không đổi topology ngẫu nhiên.

**Animation/asset:** khối hạ theo neo, bụi gỗ nhỏ, công trình nhún khi đủ; thêm bệ/slot nhất quán phối cảnh và preview mẫu từ cùng dữ liệu. Toàn mô hình hiện trên mobile, không pagination. Reduced motion hiện pose hoàn chỉnh tĩnh. Boss dùng một model 3 khối và một câu chấm hoàn tất.

## 4. HK19 — Boss Robot và lễ khai trương

**Mini game dùng:** `B10`, mechanic `review_manifest`, orchestration BossRun; reuse cơ chế lấy game publish, bổ sung adapter/payload cho SC01–SC05 sau khi được duyệt. Không lấy profile SC chưa có renderer/validator vào pool.

**Cách chơi:** một trạm cuối đảo, chọn ngẫu nhiên 10 game thường hợp lệ đã publish trong Thành Phố Hình Khối, không lấy game đảo khác hoặc bản source cũ. Mỗi lượt chơi một nhiệm vụ được pin từ immutable revision; retry giữ nguồn và đề đã chọn. Chọn không trùng game trong lượt boss và phối hợp nhóm nhận hình, đếm, vị trí, hình khối khi pool đủ.

Boss hiện có cơ chế 10 câu được chấm. Các game nhiều bước như phân loại hoặc ghép-rồi-đếm chỉ được đưa vào pool khi có **cấu hình boss một câu hoàn chỉnh, preview và validator riêng rõ ràng**. Không cắt câu thứ hai âm thầm hoặc coi một thao tác con là đã hoàn thành cả mini game. Nếu muốn boss dùng nguyên 10 game nhiều câu, cần đổi contract riêng và Founder duyệt trước. Mục tiêu của plan là 10 lượt/10 nhiệm vụ đã luyện; yêu cầu tối thiểu 10 game boss-compatible được publish trước khi mở tuyến.

**Trình diễn:** Robot mời bé thắp sáng thành phố, có 10 bóng đèn ban đầu tắt. Hoàn thành mỗi nhiệm vụ bật thêm một đèn; sai thì tiến độ giữ nguyên. Màn mở đầu và marker trong từng câu dùng cùng bộ đèn bật/tắt; đủ 10 đèn hiện quảng trường sáng và lời khen trước màn kết quả. Không dùng khúc gỗ hoặc Thỏ phụ trong trận boss Robot; giữ avatar bé và Nene. Đèn/Robot ở vùng riêng, không che gameplay.

**Kết thúc:** hoàn thành câu 10, công trình sáng cửa sổ, cờ bật, robot giơ tay chúc mừng khoảng 1–1.5 giây rồi vào màn kết quả/trao thưởng chung. Sau lần vượt boss đầu tiên và đã trao thưởng, hiện popup chinh phục đảo: robot **vỗ tay bằng frame thật** mở tay/khép tay, pháo hoa/lấp lánh hữu hạn ở mép, tên đảo và Vương Quốc Lớp đang chơi. CTA lớn về world overview. Không chỉ hiện bảng “Đã hoàn thành 10 trò chơi”.

Cờ chúc mừng theo childId + lớp + đảo, không theo tài khoản/asset avatar; replay, practice và preview không lặp popup hay cấp thưởng. Reduced motion dùng pose vui tĩnh, không pháo hoa/nhảy; nút vẫn bấm ngay cả khi âm thanh lỗi. Không tự mở đảo Đo Lường chưa triển khai/release hợp lệ.

## 5. Asset và animation cần chuẩn bị

Kiểm kê toàn đảo trước khi tạo ảnh, nhưng chỉ generate phần thiếu của **màn đang làm**, review rồi code/Founder xem trước màn tiếp theo. Đây là inventory đề xuất; “có trong kho” chỉ chứng minh file/canonical key tồn tại, chưa chứng minh art phù hợp mọi bố cục.

| Nhóm | Có thể tái sử dụng | Phần cần bổ sung hoặc review |
|---|---|---|
| UI, node, actor | Avatar theo `chosenAvatarId`, bạn đồng hành, close/loa, giấy/gỗ, reward, component node/label/lock | Layout phù hợp vùng chứa thật; không tạo UI khác màu riêng cho đảo |
| Hình phẳng | Token/sockets của 03F; geometry của 03O; G01/G02/G07 | Art ghép xe/cổng/biển và geometry từng preset; không crop mockup |
| Khối | `phase3_cube`, `phase3_cuboid`; trụ/nón tồn tại nhưng ngoài scope lớp 1, chưa có sphere canonical | Đồ đời sống dạng khối, socket và mô hình cùng góc nhìn; reuse chỉ nếu không méo/sai silhouette |
| Đồ vật đời sống | Family `life_shape_objects` gồm đĩa/nút/khung/bánh | Quầy hàng và giỏ; vật mới chỉ nếu cần đa dạng silhouette đúng |
| Robot | `boss_geometry_robot` và identity/frames canonical hiện có | Kiểm các action gật/động viên/vui; bổ sung frame vỗ tay mở/khép tay, giữ cùng identity trước khi bàn giao boss |
| World overview | Landmark thành phố hiện có là ứng viên reuse; component mây/khóa/reveal chung | Kiểm artwork và trạng thái màu/xám trong manifest; không tự vẽ robot hoặc landmark mới khác identity |
| Path thành phố | Hệ panel/culling/layout/bounds/node chung | Nền thành phố seamless mới nếu kho thiếu, vùng node thoáng và đúng tỉ lệ; review mép nối ở native scale |
| 5 game mới SC01–SC05 | Token/khối, helper snap/feedback nếu phù hợp; không tái sử dụng luật chấm không tương đương | Khung cửa sửa lỗi, silhouette/model geometry, cần trục/pallet/đơn hàng, robot chuyển hàng theo hai mốc, slot mô hình có loại và bệ đỡ |
| Cảnh tương tác | Khung/FX/audio dùng chung nếu đúng vai trò | Cổng/nhà/rèm, bưu điện, kệ, tàu, đài phun, cần trục/bệ, sân khấu, quảng trường; tách prop/actor chuyển động khỏi nền |
| Âm thanh | Chạm/snap/reward/chuyển cảnh đã có và phù hợp | Giọng tên hình/vị trí; gỗ lắp, cửa mở, máy robot dịu; giới hạn số âm cùng lúc, mute/thoát dọn sạch |

Hình học giữ đặc trưng toán: vuông không bị kéo thành chữ nhật, hình tròn không thành oval, góc phối cảnh của khối nhất quán. Asset Chibi Storybook viền nâu #5C3D2E, sprite alpha sạch và zero text in sẵn; chữ runtime nằm trong phần nội dung thật của khung. Mockup chỉ tham khảo layout/style, không trích pixel làm sprite.

Feedback chuẩn dự kiến: nhấc/thả/snap 0.15–0.3 giây; đúng 0.5–0.9 giây; kết thúc nhiệm vụ có hold ngắn để bé hiểu kết quả. Idle nhẹ, không chặn điều hướng. Hướng chuyển động, điểm kết thúc, lớp che và vùng nút phải được storyboard trước generation; thêm tài nguyên riêng nếu pose tĩnh hiện có không thể diễn đạt action đúng.

## 6. Luồng Admin và phát hành

1. **Kho game:** game được chọn/tạo trong Admin với lớp 1, vùng Thành Phố Hình Khối, kỹ năng, độ khó và dữ kiện cụ thể. Mẫu mới phải hiện trong thư viện; Tạo/Sửa/OCR review có cấu hình tiếng Việt, default và validation. G01/G02/G07, L1/L2/L3, 03F/03O/03P/03Q là ứng viên reuse runtime, không được xem là đã hoàn tất mọi game mới chỉ vì source có profile.
2. **Preview:** dùng cùng runtime/asset/default với client. Cấu hình hình mục tiêu, danh sách vật, quan hệ, mốc, hướng nhìn, ô snap và dữ liệu chấm đều nhìn/kiểm được trong Admin. Không bắt Admin nhập tọa độ hay sửa JSON để có bố cục đẹp. **SC01–SC05 phải là năm mẫu mới chọn được**, dùng tên tiếng Việt trong thư viện và form; nâng cấp G02/L1/L2/03P/03Q/03F tách version/mode rõ, giữ default lịch sử. Không đánh dấu SGK verified chỉ vì khối/hình nằm trong phạm vi chung đã tra.
3. **Ảnh thư viện:** sửa art/default/runtime phải invalidation revision/blueprint đúng contract. Ảnh là WebP lưu backend từ gameplay thật, có server confirm; không dùng mockup hay tự capture khi mở modal. Batch/repair dùng luồng gallery hiện hành. Phần cải tiến gallery đang được thảo luận có owner riêng, không ngầm đưa vào scope đảo.
4. **Game và placement:** lưu revision bất biến, Founder preview/manual duyệt rồi publish/gắn tuyến trong phạm vi được cho phép. Giữ ID/lịch sử; không ghi đè game Admin hoặc hồi sinh game hidden/deleted. Boss phải lấy đúng pool publish và source revision.
5. **Quản lý map chung:** chọn lớp → card Thành Phố Hình Khối/trạng thái → detail review → Publish hoặc Close theo quyền. Trang detail dùng Canvas preview đường đi; không thêm wizard nhập background canonical, khoảng cách hoặc nhịp cao độ. Layout đẹp là preset triển khai có kiểm chứng.
6. **Client:** prefetch ở overview, dựng nhanh từ snapshot Admin đã publish có provenance, revalidate nền; catalog rỗng/Close có hiệu lực thật. Trạng thái release/map khác với quyền theo tiến độ/Vượt cấp của bé. Không có catalog source riêng cho thành phố.
7. **Bàn giao:** ghi ID game/revision/placement/boss pool/map snapshot và gallery evidence tại CHANGELOG. Founder kiểm thực tế trước release; kế hoạch được duyệt không đồng nghĩa đã publish hoặc đã nghiệm thu.

## 7. Thứ tự làm sau khi Founder duyệt

| Bước | Việc thực hiện | Điểm Founder xem/duyệt |
|---|---|---|
| A. Chốt thiết kế | Chốt danh sách này, 5 game mới, phạm vi hình/khối/vị trí theo §1.1, lựa chọn HK12 và boss; đối chiếu dữ liệu Admin hiện hành để không trùng/ghi đè nội dung đã có | Plan tiếng Việt, phần cần đổi được sửa đúng chỗ |
| B. Map thành phố | Storyboard overview/reveal/path, mockup → inventory phần thiếu → art → runtime map/preview trong manager chung | Thành phố, tuyến đa dạng, màu path, node, kéo đầu/cuối trên desktop/mobile |
| C. Game đầu | HK01 đầy đủ từ mẫu Admin/config/preview đến revision/placement; thêm art thiếu của chính màn đó, triển khai cùng runtime client | Chơi được thật, không chỉ xem asset; duyệt rồi mới sang HK02 |
| D. Các trạm thường | Lặp từng màn theo tuyến HK02–HK18; reuse có kiểm vai trò, thêm mode/validator khi thiếu; không generate art cả đảo trước | Founder manual từng màn, sửa rồi mới chuyển; tiến độ ghi theo game/revision |
| E. Boss và chinh phục | Pin 10 nhiệm vụ publish-compatible, robot action/vỗ tay thật, kết quả/thưởng/popup/CTA/world reveal | Chơi hết lượt boss, không đơ; kết quả đủ sinh động, đúng avatar và quyền |
| F. Release | Rà map/game/pool/release/snapshot/gallery, hồi quy Rừng/Làng/Sông bị ảnh hưởng; Founder publish và deploy theo quyết định riêng | Checklist bàn giao có bằng chứng source và mục manual còn thiếu phân biệt rõ |

Duyệt plan cho phép bắt đầu thực hiện scope được chốt, không tự cấp quyền browser, debug, Git hoặc deploy. Founder manual xem bằng server đang chạy theo quy trình hiện hành; chỉ dùng browser khi có quyền rõ cho tác vụ đó. Không tự thêm tính năng/đảo tiếp theo trong lúc hoàn thiện thành phố.

## 8. Tiêu chí nghiệm thu và phòng lỗi đã gặp

| Hạng mục | Phải đạt trước khi nói đã xong |
|---|---|
| Tính nhất quán | Preview/client cùng node, font, bảng tên, màu path; đối chiếu implementation Rừng/Làng/Sông trước code, không chỉ đọc concept mới |
| Kết thúc tuyến | Empty/short/long và thêm/xóa trạm, resize/focus/drag/wheel đều clamp theo trạm cuối; nền loop không tạo khoảng kéo vô hạn |
| Tính dễ hiểu | Toàn dữ kiện một màn, hình rõ trên phone landscape, không phụ thuộc đọc dài hoặc màu/sound để đoán đáp án; target/hitbox đủ lớn |
| Đúng toán | Geometry/default/validator/compiler/replay cùng đáp án; không vật khuất, không giả xoay 3D, không hoán đổi shape bằng stretch |
| Đồng bộ Admin | Tạo/Sửa/OCR/default/draft/saved preview/client có cùng mode; game mới có ID/revision/placement, không source-only |
| Không đơ | Feedback deadline hữu hạn, replay fallback an toàn, pause/restart/resize/shutdown dọn callback; boss source phù hợp renderer |
| Hồ sơ và quyền | Avatar động, childId độc lập, progression/Vượt cấp chung; không tạo config mở riêng một đảo, không cấp thưởng khi mở sớm |
| Hiệu ứng trọn luồng | Reveal mây/khóa, feedback game, boss, kết quả, popup robot vỗ tay và CTA overview; reduced motion/mute có phương án đầy đủ |
| Map release/cache | Publish/Close và revision mới được client nhận; empty authoritative, lịch sử retry giữ riêng; đảo chưa triển khai không bị mở theo |
| Gallery | Revision/default đúng, file WebP/server status hiện hành; source pass không được báo đã chụp/duyệt ảnh thực tế |
| Kiểm chứng | Typecheck và bộ kiểm phù hợp theo quyền hiện hành; Founder manual desktop/mobile, ảnh/game/reveal/boss thực tế được ghi riêng tại nhật ký |

## 9. Các điểm xin Founder chốt

**Phương án đề xuất để duyệt nguyên gói:** thành phố đồ chơi cùng Robot Hình Khối, 18 thường + 1 boss, **5 mini game mới SC01–SC05** và các mẫu reuse/nâng cấp đã ghi từng màn, tuyến HK01–HK19, các animation/asset/luồng Admin và thứ tự làm trong bản này.

Các lựa chọn thiết kế cần chú ý khi duyệt:

1. **Năm game mới:** duyệt SC01–SC05 và mapping HK02/HK04/HK09/HK15/HK17; các trạm khác ghi rõ reuse/nâng cấp tại bảng §3.
2. **Phạm vi lớp 1:** 4 hình phẳng + 2 khối + quan hệ vị trí có ở giữa, theo §1.1. Trụ/cầu dành lớp 2; nón không vào tuyến mặc định. Nếu muốn mở rộng ngoài lớp phải chốt riêng, không tự thêm chỉ vì có source.
3. **HK12:** đề xuất nghe tên/chạm hình thay cho đọc tên/kéo dây của bảng ý tưởng trước, để bé lớp 1 dễ chơi. Các nhiệm vụ khác vẫn hỗ trợ tắt tiếng bằng caption ngắn.
4. **Quan hệ vị trí:** HK06 trước/sau theo hướng đoàn tàu; HK16 trước/sau theo chiều sâu với mốc cố định. Hai góc minh họa cần review rõ; nếu muốn đơn giản hơn, HK16 chỉ dùng trên/dưới, vẫn giữ nhiệm vụ sân khấu.
5. **Boss:** 10 nhiệm vụ từ 10 game publish-compatible, mỗi nhiệm vụ được chấm là một câu. Game nhiều bước chỉ tham gia khi có cấu hình boss hoàn chỉnh được kiểm riêng, không cắt dữ liệu âm thầm.

Founder có thể duyệt toàn bộ hoặc góp ý theo HKxx/heading; khi sửa chỉ cập nhật phần được góp ý và các contract phụ thuộc, giữ nguyên nội dung khác. Chưa cần duyệt tạo ảnh, browser hoặc publish trong lượt lập kế hoạch này.

## 10. Căn cứ và giới hạn công cụ review

Nguồn: [lộ trình hiện hành](implementation-plan.md), [bảng ý tưởng đảo trước](founder-review-plan-2026-10-03.md), [mechanic](mechanic-contracts.md), [Admin integration](content-admin-integration.md), [shared workflow](../shared-asset-screen-workflow.md), [popup chinh phục](island-clear-celebration.md), [gallery](admin-game-gallery.md). Phạm vi shape/spatial đã đối chiếu với MASTER_PLAN và FULL_SCREEN_FLOW; các đề xuất gameplay mới ở trên vẫn cần Founder duyệt.

Môi trường hiện tại không cung cấp công cụ Antigravity Interactive Artifact Plan native. Bản này là tài liệu review tiếng Việt mở trong trình soạn thảo Codex, **không giả lập** artifact bằng frontmatter RequestFeedback/UserFacing. Founder phản hồi theo heading/HKxx hoặc ngay trong chat; việc duyệt được ghi tại [nhật ký task](../../CHANGELOG.md#shape-city-plan-2026-10-07).
