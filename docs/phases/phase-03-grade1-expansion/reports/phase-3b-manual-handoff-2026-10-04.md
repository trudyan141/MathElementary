# Report 3.B — Kho mini game để Founder thử thủ công

**Ngày:** 04/10/2026. **Trạng thái:** gameplay và form cấu hình đã triển khai, chờ Founder manual QA. Chưa nghiệm thu mỹ thuật, touch hoặc cloud. Founder cho phép làm tiếp toàn bộ 3.B trong lúc đi ngủ, không chờ duyệt từng màn. Chưa triển khai năm đảo/110 node.

## 1. Mai bắt đầu ở đâu?

1. Mở [Tạo game trong Admin](http://localhost:3000/games/new). Chọn lớp/vùng/kỹ năng như quy trình hiện có. Nếu chưa có kỹ năng phù hợp được xác nhận, chọn **Chưa gắn — lưu nháp và chơi thử trước** rồi giữ bản nháp; không gán bừa nguồn SGK để publish.
2. Chọn game, sửa trường cấu hình. Các profile mới có mẫu sẵn; danh sách, trạm xe và boss nằm trong **Dữ liệu chi tiết**. JSON sai sẽ có thông báo; không tự đổi sang game đếm.
3. Bật **Chơi thử bản nháp ngay trong form (không ghi thưởng)** ở khung Canvas. Có thể thử thao tác trước khi lưu. Bỏ chọn để quay lại xem trước tĩnh; thay cấu hình hoặc nhân vật sẽ khởi động lại bản nháp.
4. Lưu nháp → trang `/games/<id>/preview` để chơi phiên bản đã lưu, thử **Chơi mới**, khởi động lại bài gốc, xác nhận phiên bản nếu muốn tiếp tục quy trình xuất bản. Chơi mới không phải bằng chứng chấp nhận bài gốc. Nếu lượt thử đã có câu sai, khởi động lại để thực hiện lượt chấp nhận sạch theo policy preview hiện hành.
5. Trang `/games/<id>/edit` có cùng form cấu hình. Đổi mechanic của game cũ thì tạo game mới; API hiện giữ mechanic của blueprint, không chuyển toàn bộ lịch sử sang một mechanic khác.

Đã xác nhận process lắng nghe: Admin **3000**, Game **5174**. Chưa mở trang bằng browser, chưa xác nhận iframe/config môi trường thực tế. Không đọc file ENV. Không chạy migration, seed, deploy, commit hoặc push. Không có ENV/key/service/dependency mới. Web và Game phải cùng runtime **`phase3-v20-chibi-manipulatives`**; refresh hai trang khi cache giữ code cũ.

## 2. Bao nhiêu game thật sự đã thêm?

| Kiểm kê theo source/form | Số lượng | Ý nghĩa |
|---|---:|---|
| Preset cũ giữ ID | 17 | Tất cả còn trong Admin; giữ blueprint Rừng đã tạo. |
| Profile H1–M3 mới | 18 | Sáu nhóm, mỗi nhóm ba cách chơi; có mẫu, renderer và chấm đáp án. |
| Lựa chọn tăng cường A02–A06, S02–S06, G01/G02/G07 | 13 | Tách thành preset thử rõ ràng để Founder nhìn thấy từng dạng; không ép dữ liệu cũ đổi cách chơi. |
| Boss B10 | 1 | Manifest đúng 10 câu; có thể trộn profile phù hợp. |
| **Lựa chọn thật trong form Admin** | **49** | **17 +18 +13 +1**, không phải 49 layout. |
| Mechanic compiler | 21 | 13 cũ +6 họ H–M +task_variant +review_manifest. |
| Scene gameplay đăng ký | 22 | 14 layout cũ +6 H–M +2 adapter bảng bài tăng cường/boss. Hai adapter có key `03EPlus`/`03GPlus`, dùng nền/actor/UI chung. |

Catalog đã duyệt vẫn gồm **35 hồ sơ lõi** (17 cũ +18 mới). 14 lựa chọn bổ sung giúp thử các nâng cấp/boss, không cộng lại thành 14 hồ sơ mới trong phạm vi lõi. Bảng 49 là số lựa chọn form thật, không lấy số layout nhân máy móc. Các task phụ trong I2/K1/K2/L1 vẫn là bộ chọn trong cùng profile.

## 3. Game cũ: nâng cấp gì, thử gì?

Mọi nâng cấp đều giữ ID preset. Blueprint seed Rừng không được sửa; 17 blueprint đã đối chiếu với snapshot audit và giữ nguyên dữ liệu. Descriptor replay v1 giữ generator cũ. Replay mới dùng v2, retry giữ seed. Các renderer cũ được giữ; không tuyên bố đã thay mỹ thuật tất cả 17 game.

| Preset | Thay đổi / đường nâng cấp | Việc nên thử |
|---|---|---|
| `count` — Chạm để đếm | Có checkbox **đánh dấu vật rồi tự chọn số lượng**. Khi bật: chạm từng vật, vật giữ dấu sao, đánh dấu đủ mới hiện thẻ số; trả lời sai vẫn giữ vật đã đánh dấu. Bỏ bật giữ tự đếm hoàn tất như cũ. Opt-in `countVersion:2`, `countMode:choose`. | Táo/sồi, 1/10 vật, sai thẻ số rồi sửa; bản cũ không thêm field chạy như cũ. Không có subtotal tự lộ đáp án trong mode mới. |
| `largest` | Giữ số/rổ, validator và cấu hình hiện có; replay v2 +form edit giữ dữ kiện/fields. | Số 0–99, nhóm rỗng nếu có; đáp án đúng giữ rõ. Policy hiện có vẫn đáp án duy nhất. |
| `smallest` | Như largest, giữ mục tiêu min. | Rổ rỗng và số 0; metadata edit không thay dữ liệu. |
| `number-line` | Bảo toàn sequence/options tùy chỉnh khi chỉ sửa tên; replay v2 giữ miền tới 99. Bài nhảy tiến/lùi dùng A02/S02 riêng. | Dãy bắt đầu 0, dãy hai chữ số, tối đa 20 vị trí, Chơi mới rồi retry. |
| `compare-side` | Thêm bộ chọn **ít hơn**; mode cũ **nhiều hơn** giữ nguyên. `compareVersion:2`, `sideTarget:min`. Cân vẫn ngang trước đáp án và chỉ nghiêng sau đúng. | Hai phía 0/6 và 6/0; chọn ít hơn đúng/sai. Hai nhóm bằng nhau vẫn không dùng bài chọn phía; chọn compare-sign để luyện bằng. |
| `compare-sign` | Luồng cũ giữ; A05 thử so sánh hai biểu thức trên bảng riêng. Replay và số 0 không bị fallback lỗi. | Ba quan hệ >/< /=; sai không nghiêng cân; A05 cho hai phép tính. |
| `addition` | Giữ kéo đồ vật/gộp; số thêm 0 không bị biến thành fallback. Hai bước/khuyết/chọn phép tính dùng A06/A03/A04. | a=0, b=0, tổng 10; thao tác chưa đủ không kết thúc. |
| `subtraction` | Giữ bớt đồ vật; S03/S04/S05/S06 cung cấp nâng cấp riêng. | Bớt 0/bớt hết; không có số âm; retry cùng đề. |
| `story` | Sửa routing story Admin và replay dựa trên payload, không chỉ ID nf009. Giữ Gấu/Nhím là NPC, avatar chính vẫn nhân vật bé chọn. A03/A04/S03/S04 là các bài khuyết/chọn phép tính để thử trước khi gắn vào câu chuyện đảo. | Tạo story 0+5, saved preview, Chơi mới; prompt và tổng khớp, không rơi sang cân chọn dấu. |
| `categories` | Giữ engine kiểm kê nhiều loại và form chuyên biệt; ID câu/validation cloud/replay/metadata-lossless đã nối chung. | 2/3 loại, nhóm 0 vật, bố cục ổn định khi sai. |
| `match-groups` | Giữ engine nối số và policy unique_slot; hỗ trợ vòng preview/replay hiện có. | Nhóm có số 0, đủ hàng, không dùng một thẻ cho hai nhóm. |
| `life-shapes` | Giữ bộ asset có shapeClass chuẩn; replay/edit/preview dùng cùng contract. | Hai loại hình, vật xoay, không gán loại bừa cho asset mới. |
| `picture-sums` | Giữ nối tổng bằng hình, policy unique_slot, chấm nhiều hàng; form metadata giữ payload. | Tổng 0/10 và nhiều hàng; tổng trùng hiện vẫn bị validator từ chối. |
| `composite` | Nâng cấp đã thảo luận: khoanh đỉnh, màu riêng cho mỗi hình, khay hình tìm được, chạm để xem nổi từng hình. Giữ vị trí hình nhỏ trong toàn sơ đồ; không hiện tổng hình trước. | Vuông nhỏ +vuông lớn chồng nhau; bỏ dấu/đánh lại, cuộn khay, resize, reduced motion; nf017 legacy không có markingMode. |
| `shapes` | Luồng ghép socket cũ giữ; sửa question ID/contentVersion và retry. G01/G02/G07 thử nghe tên/phân loại/ghép rồi đếm. | Bốn loại hình, cold load, retry ID cũ/bản có version. |
| `boss` | Giữ thử thách ba bước và BossRun Rừng cũ. **B10** là manifest mới; không đổi nf010/runs cũ thành 10 câu. | Boss ba bước, run Rừng đang dở, B10 riêng; không cộng 10 câu thành 10 map node. |
| `sorting` | Thêm **tăng/giảm** và **dãy tự nhập** bằng dấu phẩy. Giảm dần opt-in `sortVersion:2`; dữ liệu cũ không có version vẫn giữ cách diễn giải tăng dần, kể cả field opaque cũ. | Dãy `0,8,3,5`, tăng rồi giảm; sửa tên giữ số 0/dãy riêng; Chơi mới, retry đúng slot. |

## 4. Mười tám profile mới: thao tác, feedback và cấu hình

Các link mở đúng preset ở trang tạo. Form đã có mẫu. Bối cảnh hiện tại là bàn luyện trong rừng chung, chưa phải art của từng đảo. Avatar chính/Nene/close/pause/khung yêu cầu dùng component hiện có. Chọn sai có chime nhẹ +wobble/khích lệ; chọn đúng có sao/nhân vật vui. Chuyển câu sau feedback hữu hạn và thời gian giữ kết quả. Reduced motion bỏ motion nhưng vẫn giữ kết quả.

### 03H — Chục và đơn vị

| Game | Bé làm gì / nhìn thấy gì | Config nên thử |
|---|---|---|
| [H1 — Dựng số](http://localhost:3000/games/new?template=H1) | Thẻ số mục tiêu ở trên, hai khay bó chục/que đơn vị. Kéo hoặc chạm nguồn để thêm; mỗi bó biểu diễn 10 que buộc bằng dây. Bớt bó/que để sửa. Bấm xác nhận mới chấm số bé dựng; sai giữ bố cục để sửa. Không hiện tổng tự động dưới khay. | `target`: 10, 23, 40, 99, 0. Kiểm khay có 9 bó/9 que vẫn đọc được. |
| [H2 — Bó/tách](http://localhost:3000/games/new?template=H2) | Bó: mặc định có12 que nguồn, chọn/kéo đúng 10 vào khay rồi buộc; 2 que thừa còn lại. Tách: chạm bó để mở thành 10 que rồi xác nhận. Dây buộc mới tan120ms và các que tách giãn280ms; bó lại hiện dây sau đủ10 que, chưa có dây tự quấn nhiều frame. | `direction`: bundle/split. Chưa đủ 10 thì không chấm hoàn tất; thử kéo sai khay rồi chạm thay thế. |
| [H3 — Bảng số khuyết](http://localhost:3000/games/new?template=H3) | Bảng 3–5 cột, 1–3 hàng, một socket trống. Bé đọc vị trí còn thiếu rồi chọn thẻ số. | `start`, `columns`, `rows`, `missing` tính từ 0; bảng không vượt 99. Ví dụ start20, 5×2, missing3 →23. |

### 03I — Đo độ dài

| Game | Bé làm gì / nhìn thấy gì | Config nên thử |
|---|---|---|
| [I1 — Căn vạch 0](http://localhost:3000/games/new?template=I1) | Một thanh gỗ và thước có vạch số động. Kéo vật sao cho đầu vật vào 0; hoặc chạm/nút hỗ trợ căn 0. Căn xong mới chọn số cm. Độ dài dùng cùng tỷ lệ vạch thước; dữ liệu không dựa vào chữ/vạch baked trong ảnh. | `length` 1/6/10, `rulerMax`10; thử kéo sai đầu và resize khi đang căn. |
| [I2 — So sánh/xếp/match](http://localhost:3000/games/new?template=I2) | longest/shortest: chạm thanh tương ứng. sort: kéo thanh vào slot đang hỏi hoặc chạm thanh; các thanh đã xếp đúng được giữ ở khay. match/application: chọn vật đạt số cm được yêu cầu. Bốn nhiệm vụ dùng cùng họ thanh gỗ; application hiện là bài chọn độ dài theo yêu cầu, chưa có hoạt cảnh chuyện riêng. | `task`: longest/shortest/sort/match/application. `lengths`: [3,7,5]; không trùng, 2–4 vật. match/application dùng `length` làm mục tiêu và phải có trong `lengths`. |
| [I3 — Ước lượng rồi đo](http://localhost:3000/games/new?template=I3) | Lúc đầu chỉ hiện vật, chưa có thước. Chọn ước lượng để khóa số đã chọn; sau đó mới hiện thước, căn vật và xác nhận ước lượng ban đầu. Sai được quay lại ước lượng; không âm thầm đổi số đã khóa. | `length`, `rulerMax`; thử chọn sai rồi đo và xác nhận, sau đó sửa. Quan sát việc vật giữ cùng kích thước trước/sau khi lộ thước. |

### 03J — Đồng hồ giờ đúng

| Game | Bé làm gì / nhìn thấy gì | Config nên thử |
|---|---|---|
| [J1 — Đọc giờ](http://localhost:3000/games/new?template=J1) | Mặt gỗ, 12 chữ số sprite, kim phút luôn 12; kim giờ chỉ giờ dữ liệu. Bé chọn một thẻ giờ. | `hour`:1/7/12. Không phút lẻ, AM/PM hoặc 24 giờ. |
| [J2 — Đặt kim](http://localhost:3000/games/new?template=J2) | Có giờ mục tiêu. Chạm số hoặc giữ/kéo trên mặt đồng hồ để kim giờ snap theo nấc quanh tâm, rồi xác nhận. Kim phút/mặt không xoay theo. Arrow trái/phải đổi một giờ; Enter xác nhận. | `hour`:1/6/12; kéo qua ranh giới 12–1, resize/pause; kiểm pivot và touch hit area. |
| [J3 — Hoạt động/giờ](http://localhost:3000/games/new?template=J3) | Ba đồng hồ treo trên thanh gỗ phía trên bàn; bánh kem, ly kem, sô-cô-la bày trên mặt bàn. Bỏ đĩa xanh. Bé nghe hoạt động/giờ rồi chạm đồng hồ; kim vẫn từ dữ liệu. Cấu hình ăn sáng cũ hiện bộ bánh mì/sữa, không bày bánh thay bữa sáng. | `hour`, `activityVi`, `activityAsset`. Mẫu mới ăn bánh lúc3 giờ; food_cake/icecream/chocolate/breakfast có tên Việt trong form. Các key cũ vẫn hợp lệ. |

### 03K — Thứ và lịch cố định

| Game | Bé làm gì / nhìn thấy gì | Config nên thử |
|---|---|---|
| [K1 — Dải tuần](http://localhost:3000/games/new?template=K1) | missing/gap: tìm thứ khuyết hoặc thứ sau thứ mốc. sort: bảy câu điền tuần từ thứ hai, chạm/kéo thẻ tới socket hiện tại. Viewport nhỏ phân trang thẻ để giảm chồng hitbox. Thẻ có tên Việt vì đây chính là kiến thức cần đọc; Nene cũng đọc câu. | `task`: missing/gap/sort; `weekday`0=thứ hai…6=chủ nhật. Thử sau chủ nhật. |
| [K2 — Lịch tháng](http://localhost:3000/games/new?template=K2) | date: tìm ô ngày. weekday: đọc thứ của ngày mốc được đánh dấu. dateAtWeekday: tìm ngày ứng với thứ/tuần yêu cầu. Desktop hiện lịch; viewport nhỏ phân trang theo tuần bằng nút trước/sau để ô ngày không quá nhỏ. | `daysInMonth`28–31; `firstWeekday`0–6; `task`; `day`; `weekday`; `weekIndex` từ0. Mẫu: tháng30 ngày bắt đầu thứhai, thứtư tuần3 →ngày17. |
| [K3 — Hôm qua/ngày mai](http://localhost:3000/games/new?template=K3) | Giữ ngày/thứ mốc trên tấm lịch. Bé chọn thứ hoặc ngày kề trước/sau. Không dùng đồng hồ/ngày thật của thiết bị. | `direction`: yesterday/tomorrow; `relativeKind`: weekday/date. weekday hỗ trợ vòng chủ nhật–thứhai; date giữ trong cùng tháng và từ chối vượt tháng. |

### 03L — Hình khối và vị trí

| Game | Bé làm gì / nhìn thấy gì | Config nên thử |
|---|---|---|
| [L1 — Khối lập phương/hộp](http://localhost:3000/games/new?template=L1) | Hai khối 3D minh họa bằng sprite 2D với ba mặt rõ. recognize nghe tên rồi chọn. match có thêm đồ chơi khối mẫu để chọn cùng loại. Chưa có bộ ảnh nhiều vật đời sống như tủ/hộp sữa/xúc xắc; mẫu đang là đồ chơi khối chuẩn. | `solid`: cube/cuboid; `task`: recognize/match. Kiểm silhouette để bé phân biệt khối, không nhầm hình vuông phẳng. |
| [L2 — Vị trí](http://localhost:3000/games/new?template=L2) | Hộp là vật mốc cố định; chạm một vị trí hoặc kéo táo đến vị trí. Khi xác nhận có táo ở điểm chọn; phía sau đưa về lớp sau hộp. Sai có feedback mềm rồi quay lại cùng đề. | `relation`: left/right/above/below/front/behind. **Ưu tiên xem trước/sau bằng mắt:** mặt nhìn cố định nhưng khay trước/sau còn cần Founder đánh giá độ rõ. |
| [L3 — Xây khối](http://localhost:3000/games/new?template=L3) | Mẫu khối nhỏ ở trái; khay lưới 3×3 ở phải. Kéo khối nguồn vào ô hoặc chạm ô để thêm/bỏ. Viewport nhỏ xem từng hàng và chuyển hàng, vẫn giữ đủ mô hình đã dựng. Xác nhận toàn mô hình, sai giữ khối để sửa, đúng mới hoàn tất. | `cells` danh sách 0–8, 1–6 ô, không trùng. Ví dụ [0,1,3]; thứ tự nhập được chuẩn hóa, không làm sai mô hình. |

### 03M — Xe buýt riêng

**Đã sửa theo ảnh/góp ý Founder:** [chi tiết trạm hai khu, xe tám cửa và checklist thao tác](../03m-bus-stop-interaction.md). Có thêm asset `phase3_bus_stop`; màu đào + mũi tên xuống để trả khách, màu xanh + mũi tên về xe để đón khách. Vỏ xe nằm trước portrait và hành khách rời trạm cùng xe. Chờ Founder QA.

**Sửa tiếp sau ảnh Founder ở trạm 2:** sau mỗi redraw vì thao tác khách, scene dựng lại đúng avatar bé/Nene ở lớp hiển thị trên cùng. Khi chấm xe, số ghế đang có khách là nguồn đáp án; số này phải khớp với đề `trước − xuống + lên`, để lượt đúng không bị chấm sai nếu blueprint replay cũ lệch. Animation kéo khách mở khóa/rerender cả khi tween bị dừng; feedback gate cũng giải phóng pending nếu hiệu ứng bị dừng hoặc callback lỗi. Chưa chạy browser tự động; cần Founder thử lại M3 qua ít nhất hai trạm.

| Game | Bé làm gì / nhìn thấy gì | Config nên thử |
|---|---|---|
| [M1 — Đón khách](http://localhost:3000/games/new?template=M1) | Xe đứng yên với 8 cửa, một khuôn mặt lớn mỗi cửa. Các bạn chờ dưới trạm trên sàn xanh có mũi tên về xe. Kéo bạn vào cửa trống (hoặc chạm hỗ trợ), chuyển động 260ms; đủ thao tác mới chọn số khách. | `initial`:2, stops:[{off:0,on:3}] →5. Chơi mới đổi lượng trong sức chứa. |
| [M2 — Trả khách](http://localhost:3000/games/new?template=M2) | Khách ngồi trong từng ô cửa; kéo bất kỳ bạn nào xuống sàn màu đào dưới trạm, hoặc chạm để hỗ trợ chuyển, rồi chọn số còn lại. Không có số âm. | initial7, stops:[{off:2,on:0}] →5. Bớt hết/bớt0; kiểm người đã xuống không bị tính lại. |
| [M3 — Nhiều trạm](http://localhost:3000/games/new?template=M3) | Mỗi trạm có hai khu xuống/lên. Với mẫu 7−2+1: kéo bất kỳ 2 bạn từ xe xuống sàn đào, rồi kéo bạn chờ trên sàn xanh lên cửa trống. Xe 8 cửa, lớp vỏ che phần dưới khuôn mặt. Trên 8 khách chuyển dãy ghế, nhóm chờ trên 2 bạn có nút đổi nhóm. Phải cho nhóm xuống xong trước nhóm lên. Chọn sai giữ trạm/khách đã thao tác. Đúng: xe chuyển đi trong feedback rồi sang trạm sau với lượng khách đã tính. Không tạo một map node cho mỗi trạm. | initial7, stops:[{off:2,on:1},{off:1,on:3}] →6,8. 1–5 trạm, maxPassengers5–20. Thử cấu hình quá sức chứa/khách xuống nhiều hơn hiện có: phải bị từ chối. |

## 5. Các bài tăng cường và boss để thử trực tiếp

| Lựa chọn | Thao tác / flow đang có | Config |
|---|---|---|
| A02 / S02 | Tia số hiện vị trí bắt đầu; bấm nhảy một bước tới/lùi. Đi đủ bước rồi chọn kết quả; không chạy tự tới đáp án trước input. | a,b; kết quả 0–20. |
| A03 / S03 | Phép tính có một socket khuyết; chọn số cần điền. | missing=operand/result, a,b. |
| A04 / S04 | Hai nhóm tranh **Trước/Sau**, chưa có phép tính đáp án. Bé chọn một thẻ phép tính trong ba thẻ. | a,b; nhóm Sau là a+b hoặc a−b. |
| A05 | Hai biểu thức, socket dấu giữa; chọn >/< /=. | a,b,c: so a+b với b+c, cả hai trong0–20. |
| A06 / S05 | Câu1 tính bước đầu; đúng/feedback xong mới hỏi bước2. Số trung gian được nêu rõ trong câu2. | a,b,c; không có số âm, mỗi kết quả≤20. |
| S06 | a, socket dấu, b, = kết quả; chọn +hoặc−. Dấu thật không vẽ dưới socket. | a,b; operatorTarget chọn dấu cộng/trừ; b>0 để duy nhất. |
| G01 | Nghe/đọc tên hình và chọn hình trong khay. | targetShape +shapes có circle/square/triangle/rectangle. |
| G02 | Hình đang hỏi, các khay có mẫu hình; kéo hoặc chạm khay đúng. Mỗi loại có một câu. | shapes:2–4 loại, không trùng. |
| G07 | Tranh mẫu gồm các mảnh, kéo/chạm mảnh theo vị trí mẫu; có nút bớt mảnh. Xác nhận ghép xong rồi mới hỏi có bao nhiêu mảnh. Sai ghép giữ để sửa. | shapes +assembly:2–6 mảnh. Đây là đếm mảnh đã ghép; đếm hình lớn chồng nhau dùng composite/G04. |
| [B10](http://localhost:3000/games/new?template=B10) | Một manifest **đúng10 câu**, progress câu/10. Có thể dùng task toán hoặc chọn một câu trong profile H–M/G/A/S. Không kéo cả game nhiều câu vào boss để vô tình vượt10. | questions:10 phần tử. Mẫu đi từ nhảy/khuyết tới chọn biểu thức, dấu và so hai biểu thức. Boss đảo thật sẽ cấu hình bằng game phù hợp sau QA. |

S06 có thêm cấu hình `operatorTarget: '-'` để luyện chọn dấu trừ (nếu trường chưa có trong mẫu, thêm qua JSON). Cả hai chế độ đều từ chối b=0 để không có hai đáp án tương đương. Ranges mới đang phục vụ thử gameplay, không chứng nhận đã đối chiếu toàn bộ SGK.

### Ví dụ một câu boss lấy từ J1

Thay một phần tử của `questions` bằng:

```json
{
  "profile": "J1",
  "questionIndex": 0,
  "gameplayData": {
    "schemaVersion": 1,
    "profile": "J1",
    "mode": "read",
    "hour": 7,
    "activityAsset": "life_round_plate",
    "activityVi": "ăn sáng"
  }
}
```

Giữ cả manifest đủ10 phần tử. Dữ liệu câu nằm trong snapshot manifest; không tham chiếu một game đang bị sửa để đáp án boss tự đổi. `questionIndex` chọn câu con khi profile sinh nhiều câu (I2 sort, K1 sort, M3…). Retry giữ đúng ID/seed, không tạo thêm câu. Việc gắn boss với một đảo, chọn pool theo kỹ năng/rank và thưởng region là phần 3.D–3.E, chưa chạy thật ở report này.

## 6. Đối chiếu đủ 33 công thức

Đây là **đường thử source/form**, không phải kết quả 33 bài đã pass trên browser.

| Mã | Tạo/chọn ở đâu |
|---|---|
| A01 | addition |
| A02 | A02 |
| A03 | A03 missing operand |
| A04 | A04 |
| A05 | A05 |
| A06 | A06 |
| S01 | subtraction |
| S02 | S02 |
| S03 | S03 missing operand/result |
| S04 | S04 |
| S05 | S05 |
| S06 | S06, operatorTarget +/− |
| G01 | G01 |
| G02 | G02 |
| G03 | composite |
| G04 | composite markingMode trace |
| G05 | L1 recognize |
| G06 | L1 match, đồ chơi khối mẫu; bộ vật đời sống phong phú chưa có |
| G07 | G07 +composite nếu cần đếm hình ghép lớn |
| I01 | I2 longest/shortest |
| I02 | I1 căn0 |
| I03 | I1 đọc sốcm |
| I04 | I2 match |
| I05 | I2 sort |
| I06 | I2 application; hiện bài chọn độ dài, chưa cảnh kể chuyện riêng |
| I07 | I3 |
| T01 | J1 |
| T02 | J2 |
| T03 | J3 |
| T04 | K1 sort |
| T05 | K1 gap |
| T06 | K3 weekday, yesterday/tomorrow |
| T07 | K2 date/weekday/dateAtWeekday |

## 7. Asset và việc đã kiểm tra

**Tái sử dụng cho legacy:** background clearing, frame/button/close/pause, glyph/dấu toán, geometry stick/joint, bốn hình phẳng, thẻ/socket, táo/sồi, đĩa/bánh, Nene/nhân vật bé chọn, thỏ/Nhím làm hành khách. Không cắt pixel từ mockup.

**Bốn canonical asset mới**, built-in image_gen; file prompt/provenance bên cạnh:

- `phase3_bus` → `apps/game/public/assets/shared/props/phase3/bus-v3.png`.
- `phase3_clock_face` → `apps/game/public/assets/shared/props/phase3/clock-face-v1.png`.
- `phase3_cube` → `apps/game/public/assets/shared/props/phase3/cube-v1.png`.
- `phase3_cuboid` → `apps/game/public/assets/shared/props/phase3/cuboid-v2.png`.

v1 bus/cuboid được giữ, v2 là lượt cleanup bằng image_gen. Registry trỏ đúng file/frame hiện dùng. Ảnh đã được Agent xem silhouette, có alpha, góc ảnh alpha0; giữ raw alpha. Một số mép/halo mềm của generator vẫn cần Founder xem ở kích thước thật; chưa gọi là Founder art-approved.

**Bằng chứng ở lượt này:** Typecheck Web/Game PASS; đọc source/contract, đối chiếu17 blueprint seed giữ nguyên; kiểm20 canonical key mới/reuse có file thật; xác nhận49 lựa chọn từ source; process3000/5174 đang lắng nghe. Không chạy bộ test runtime, không browser/Chrome, không request DB hoặc xác nhận cloud/cold-cache thật.

## 8. Thứ tự manual QA đề nghị

1. **M3**, **J2**, **I3**, **L2** trước: đây là các flow dễ phát hiện vấn đề vị trí/drag/trạng thái.
2. H1/H2/H3 →I1/I2 →J1/J3 →K1/K2/K3 →L1/L3 →M1/M2.
3. A02–A06/S02–S06/G01/G02/G07; thử mỗi bài sai ít nhất một lần rồi sửa, bật/tắt reduced motion, resize/pause giữa thao tác.
4. B10 mẫu rồi boss chứa J1/K2/L1/I1/M3. Xác nhận tổng đúng10 câu dù câu lấy từ game nhiều câu.
5. 17 preset cũ: thử bản đã tạo trong Rừng và một bản nháp mới; đặc biệt count legacy/choose, compare nhiều/ít, sorting tăng/giảm, composite trace/legacy, story, puzzle retry, boss Rừng đang dở.
6. Mỗi profile: lưu →edit chỉ tên →preview bài gốc →Chơi mới →khởi động lại bài gốc. Ghi lỗi bằng mã profile +cấu hình +ảnh +thao tác trước lỗi.

**Điểm cần xem kỹ:** hitbox mở rộng có thể chồng nhau ở điện thoại; lịch có nhiều ô, H1 số99 nhiều que/bó, M3 nhiều hành khách, K1 bảy thẻ thứ. Chưa có bằng chứng mobile runtime. Front/behind cần kiểm cảm giác sâu; L1 match và I2 application hiện tối giản. Arena/campaign của đảo, mapping110 và đổi tọa độ Rừng trên world map thuộc chặng sau; bộ năm boss riêng đã có asset/pose và B10 preview theo bổ sung dưới.

Report này bàn giao source gameplay để review, không khép gate3.B về chất lượng và không tự chuyển sang mở đảo. Sau feedback: sửa game/config →chốt/gộp catalog ở3.C →viết mapping110 ở3.D →dựng từng đảo ở3.E.

## 9. Rà soát mỹ thuật/bối cảnh sau Founder góp ý

Quy tắc đã bổ sung vào [shared workflow](../../shared-asset-screen-workflow.md): chỉ reuse khi đúng bối cảnh/tỉ lệ/layer/logic di chuyển và đẹp; asset thiếu phải generate độc lập. Quy tắc áp dụng cho mọi mini game và từng màn đảo sau này, không chỉ xe.

| Game / preset đã rà | Bối cảnh và asset hiện hành | Thao tác, animation và âm thanh | Founder nên xem |
|---|---|---|---|
| 17 preset legacy: `count`, `largest`, `smallest`, `number-line`, `compare-side`, `compare-sign`, `addition`, `subtraction`, `story`, `categories`, `match-groups`, `life-shapes`, `picture-sums`, `composite`, `shapes`, `boss`, `sorting` (chi tiết ở §3) | Giữ art chuyên dụng đã có: táo/sồi, rổ/cân/đường số, gấu/Nhím, bảng hình, Nene/avatar. Các asset này có vai trò phù hợp; không thay Forest bằng NPC mới. 03O giữ các màu riêng +khay hình đã khoanh đã duyệt. | Giữ feedback/âm thanh và engine legacy; không đổi seed/schema/điểm Forest. | Xem lại bảy game hình/categorization/match khi config nhóm đông; không có chứng nhận touch mới. |
| H1/H2/H3 | Bàn học vườn thay clearing trống; que gỗ thật và dây buộc mới `phase3_bundle_tie`. Các bó ở H1 thu gọn để9 bó không đè nhau. | Chạm/kéo que có cue gỗ; H2 mở dây fade120ms,10que giãn280ms; bó lại hiện dây sau đủ10, chưa có cycle thắt nút đa frame. State ghi trước chuyển động; giảm chuyển động đổi trạng thái. | Target0/99, bó/tách, que gây nhiễu, resize lúc mở bó. |
| I1/I2/I3 | `phase3_ruler_body` thước gỗ mới, vạch/cm sinh runtime; vật mẫu vẫn là que gỗ đúng tỉ lệ. | Căn vạch0, ước lượng trước đo, tap/drag thay nhau; cue gỗ nhẹ, thả sai quay về180ms. | Vạch cuối20, độ dài1/20, object không co giãn khi reveal thước. |
| J1/J2/J3 | Giữ mặt đồng hồ riêng; J3 thêm thanh treo +bánh kem/kem/sô-cô-la/bánh mì-sữa. Không còn đĩa xanh đứng giữa cảnh. | Kim giờ snap, tick nhẹ khi đổi giờ; J3 chọn một trong ba đồng hồ treo, đồ ăn giữ trên bàn. | Refresh mẫu J3, thử ăn sáng cũ, chọn sai/rồi đúng; kim 12/1; khoảng cách đồng hồ và đồ ăn. |
| K1/K2/K3 | `phase3_calendar_board` mới tạo ngữ cảnh lịch giấy; thẻ thứ/ngày/glyph vẫn chuẩn dùng chung. | Cue giấy tổng hợp ngắn; kéo/chạm, chuyển tuần/hàng là thay nội dung, không giả hoạt ảnh xé giấy. | Lịch28/31 ngày và firstWeekday6, tablet/phone nhiều ô. |
| L1/L2/L3 | Bàn dựng mô hình; cube/cuboid riêng đúng hình; táo có ngữ cảnh vật mẫu đặt quanh hộp, không cần tạo lại. | Cue gỗ, drag/tap tương đương, khối snap khi redraw; đúng/sai giữ feedback. | Cảm giác trước/sau hộp; không có 3D rotation animation. |
| M1/M2/M3 + bus trong B10 | Trạm **trái**, xe **phải**, nền đường mới; 8 cửa alpha, 10 NPC mới +thỏ/Nhím. Giữ mặt qua trạm; default7 có7loài. | Chuyển từng bạn260ms; đúng xe chạy ra phải1150ms, bụi bánh tan450ms, engine tổng hợp nhỏ; mute/pause/shutdown được quản lý. Reduced motion bỏ chạy/bụi. | [Contract và checklist xe](../03m-bus-stop-interaction.md), page9–20khách, queue>2, tắt âm/pause khi xe chạy. |
| A02/S02 | Dùng chính chosenAvatarId của bé làm người nhảy; bảng số là tài liệu toán phù hợp trên bàn học. | Nhảy từng ô280ms, lên/xuống140ms mỗi chặng, cue bước nhẹ; state ghi trước tween. | Avatar bé chọn ở cả jumper và hero; bước0/20, giảm chuyển động/resize. |
| A03/A04/A05/A06/S03/S04/S05/S06/G01/G02/G07 | Glyph/dấu/hình phẳng/táo/thẻ đúng mục tiêu; bàn học hợp lý cho bài thao tác. Không thêm đồ trang trí che dữ kiện. | Feedback đúng/sai và thao tác thực tế theo §4; gán đồ vật/khối/thẻ bằng cue nhẹ. Không phát âm ambient lặp liên tục. | Flow hai bước, drag/tap mảnh tranh; cấu hình tối đa không che nút. |
| B10 | [Năm boss riêng + bốn pose thật mỗi boss](../npc-island-cast.md), chọn tên Việt trong Admin; chỉ tải boss đã chọn. | Blink~2.8s/vòng, feedback crossfade180ms sang động viên/ăn mừng; giảm chuyển động giữ pose tĩnh. Câu con dùng renderer của game tương ứng. | Thử cả5boss, đúng/sai, đổi boss/lưu/edit/replay,10câu vẫn10. |

### Asset bổ sung và trạng thái

Các family canonical mới `island_npcs` (10) và `island_bosses` (5) có PNG +exact prompt sidecar. Props/background trong `phase3_manipulatives` bổ sung bụi bánh, dây buộc, thân thước, bảng lịch, nền đường, nền bàn học, bốn món ăn và thanh treo; trạm nâng lênv2. Tổng lượt này:26assetId mới +1revision trạm. Registry là nguồn file/frame đang dùng, giữ các revision cũ; không lấy pixel từ mockup. NPC production tối đa512×768 giữ alpha/tỉ lệ; boss chỉ load một sheet cho B10. Các file đã được xem; metadata/corner alpha/frame kiểm tra ở mức static, chưa Founder art-approved.

**Scope:**49 lựa chọn Admin/35 hồ sơ core/110node vẫn giữ; NPC, boss skin và food prop không cộng thành game mới. Mẫu J3 mới là ăn bánh3giờ; dữ liệu J3 cũ được compile nguyên nghĩa, đổi minh họa theo hoạt động. B10 thêm bossActorAssetId tùy chọn, boss cũ thiếu trường vẫn hoạt động. Runtime hiện `phase3-v19-template-gallery`. Năm đảo/arena/boss placement chưa dựng.

**Founder thử đầu tiên:** [J3](http://localhost:3000/games/new?template=J3) → [M3](http://localhost:3000/games/new?template=M3) → [B10](http://localhost:3000/games/new?template=B10) →H2 split →A02/S02; sau đó checklist§8. Nếu form giữ draft cũ, chọn **Nạp lại mẫu J3** để thấy mặc định mới; refresh Canvas. Không tự ghi đè game đã lưu.

**Bằng chứng:** typecheck Game/Web PASS; asset/frame/preload và whitespace kiểm tra static. Chưa browser/manual runtime, chưa cloud, chưa triển khai island, chưa commit/push/deploy. Founder cần kiểm thẩm mỹ, sound thực tế, pause và touch ở viewport đang dùng.

## 10. Modal chọn game có ảnh & quy tắc cập nhật ảnh

Ở `/games/new`, bấm **Xem thư viện** tại bước chọn cách chơi. Modal có49 mẫu: ảnh mặc định từ scene thật, tên và thao tác tiếng Việt. Desktop3–4cột; màn nhỏ1–2cột; tìm theo tên/mã/thao tác và lọc nhóm. Chọn thẻ nạp mẫu vào form rồi chỉnh/preview như trước. Không tự lưu game.

Ảnh đầu tiên chụp lần lượt cho card đang hiện/overscan, nên card có thể hiện “Đang tải ảnh…”; lần sau dùng cache đúng phiên bản. Một generator Canvas, virtual rows, ảnh480×270; đóng modal giải phóng generator, preview form tiếp tục. Ảnh lỗi vẫn chọn được và có thử lại. Không coi việc có cache là evidence hiệu năng trên thiết bị thật.

**Founder yêu cầu:** sửa hình/bố cục/game/default thì phải cập nhật ảnh. Source đã có visual fingerprint tự thay khi Game source/asset/font đổi; cache key chứa cả default blueprint. Ảnh cũ mất hiệu lực và card sẽ chụp scene mới. Nếu dùng ảnh xuất sẵn về sau phải chụp lại file và cập nhật manifest/cache key cùng lượt sửa. Rule đã thêm vào root/router AGENTS, skills-lock và shared asset workflow. [Contract](../admin-game-gallery.md).

**Manual ngày mai:** mở modal, tìm J3/M3/B10/H2 và17mẫu legacy; kiểm ảnh khớp scene/default, tìm/lọc/chọn/ESC/focus, cuộn nhanh, đóng modal và preview form hoạt động lại. Khi sửa art/layout/mẫu, kiểm mở lại thấy ảnh mới. Web/Game phải cùng `phase3-v19-template-gallery`. Typecheck PASS; actual thumbnails49mẫu, Canvas/art/touch/performance và cache freshness thực tế chờ Founder QA. Không AI browser test, không deploy/seed/migration/commit/push.

## Sửa theo ảnh Founder — loading & clipping 04/10/2026

Ảnh Founder cho thấy tất cả card còn placeholder và vùng danh sách/modal bị cắt; chưa có browser evidence xác nhận nguyên nhân duy nhất. Source có renderer ngoài viewport đang phụ thuộc requestAnimationFrame và modal giới hạn max-height nhưng body không co theo chiều cao. Đã sửa:

- Thumbnail riêng dùng Phaser timer30Hz (`forceSetTimeOut`) và `autoFocus:false`, vẫn chụp sau hai render thật; không phụ thuộc RAF ngoài viewport và không đổi loop gameplay của bé. Có thông báo stage tải asset/font → render/capture và lỗi runtime/resource.
- Bootstrap timeout10s; handshake12s; job25s. Lỗi kết nối/revision hiển thị Notice trong vùng luôn nhìn thấy, card có trạng thái chưa có ảnh và vẫn chọn được. Retry tạo lại iframe, đọc fingerprint hiện tại. Không để trạng thái loading vô hạn khi bootstrap lỗi.
- Modal flex theo chiều cao tối đa94dvh/900px; header/filter/status cố định, danh sách `min-h-0 flex-1` cuộn riêng, gutter scrollbar. Card384px/hàng404px, padding quanh grid8px để không cắt ring/shadow; ảnh150px không co, mô tả không line-clamp, footer chọn mẫu/thử lại riêng. Skeleton có3khối +thanh, phân biệt card đang tạo với chờ; đếm ảnh đã tải.

**Evidence:** Game/Web typecheck PASS và diff whitespace PASS. Không browser tự test. Founder cần reload Admin, mở lại modal, xem ảnh lần lượt xuất hiện hoặc thông báo lỗi cụ thể; kiểm footer card/modal, cuộn, search/filter và cache freshness. Chưa đánh dấu accepted hoặc đo performance thực tế.


## Phục hồi Canvas ngoài modal — Founder 04/10/2026

Founder phản hồi sau luồng tải ảnh, Canvas form trắng và dừng ở “Đang cập nhật…”. Source có readiness boolean giữ qua việc dừng/reload iframe và STOP/START không chờ Phaser destroy thật; chưa browser evidence để khẳng định một nguyên nhân duy nhất. Đã sửa iframe preview form: mở thư viện thì unmount; đóng/chọn mẫu thì mount mới → handshake → gửi cấu hình. Readiness cũng cập nhật theo lần kết nối/reload source; mỗi request có version riêng, response cũ không cập nhật trạng thái lượt mới. Iframe onLoad reset readiness, có timeout rõ và nút Mở lại Canvas. Trong lúc dựng có skeleton, lỗi không spinner vô hạn.

Preview entry chờ `destroy` thật của instance cũ rồi mới pin nội dung/dựng instance mới; STOP cũ không được xóa pinned context của lượt mới. Timer preview riêng30Hz khi xem tĩnh/60Hz khi chơi thử và tắt autofocus, không đổi loop client của bé. Modal vẫn chỉ một thumbnail renderer; inline renderer không tồn tại đồng thời khi thư viện mở. Mẫu/form không bị mất do remount. Revision runtime giữ `phase3-v19-template-gallery`; visual fingerprint tự đổi theo source nên card sẽ chụp ảnh mới.

**Manual còn pending:** reload Admin → chọn J3/M3 và một game legacy → mở thư viện/chọn card/đóng bằng ESC → Canvas ngoài form tự lên đúng cấu hình; chỉnh số/đổi nhân vật/chơi thử → không trắng hoặc nhận response cũ; mở/đóng nhiều lần; nút Mở lại Canvas phục hồi đúng mẫu. Typecheck Game/Web và whitespace PASS; không AI browser test, không deploy/seed/migration/ENV mới.


## 11. Sửa mỹ thuật H/I/K/L và nền bài học — 04/10/2026

**Runtime hiện hành: `phase3-v20-chibi-manipulatives`.** Các ghi nhận v19 ở trên là lịch sử trước lượt sửa này. Cần đồng bộ Web và Game. 49 lựa chọn Admin, 35 hồ sơ lõi, 110 node dự kiến và dữ liệu 17 màn Rừng giữ nguyên; chưa triển khai map năm đảo.

- **H1:** hai đĩa gốm đào/xanh bạc hà có lòng kem trống thay hai bảng gỗ. Bó nguồn cao230px, que đơn cùng mẫu; mỗi bó dựng từ đúng10 que độc lập, dây buộc bạc hà dùng chung. Bé kéo/chạm bó vào đĩa chục, que vào đĩa đơn vị; vẫn có bớt và xác nhận. Các bó được xếp hàng để số lớn đến99 không tràn đĩa.
- **H2:** que rời cùng mẫu với H1, lớn hơn; kéo đủ10 que vào đĩa rồi buộc. Khi tách, dây mờ đi,10 que bung sang hai bên và giữ kết quả để đếm; reduced motion hiển thị ngay trạng thái cuối. Bó không phải ảnh vẽ sẵn có thể sai số que.
- **I1–I3:** que đo gỗ mật ong mới, đầu tròn, viền nâu rõ; chiều dài hiển thị vẫn tính từ số cm trong đề. Vật đo dày hơn để dễ nhìn, kéo căn đầu tại vạch0 như trước; không vẽ vạch hoặc đáp án trong bitmap.
- **K1–K3:** tờ lịch giấy có gáy vòng, đầu trang bạc hà, mép giấy cong; ô ngày/thẻ thứ là giấy nhỏ thay bảng/nút gỗ. Chữ, thứ và số ngày là nội dung runtime. Bố trí tháng tối đa6 hàng, màn nhỏ vẫn chuyển từng tuần/thẻ; không biến trò lịch thành tranh có số cố định.
- **L1–L3:** lập phương/hộp chữ nhật thay bằng đồ chơi khối pastel có mặt và chiều sâu rõ; thêm trụ và nón. Trong L1, Admin chọn khối mục tiêu và2–4 loại xuất hiện, có nhận dạng/ghép mẫu. Cấu hình cũ không có `solids` vẫn chỉ lập phương/hộp chữ nhật. Replay giữ tập khối Admin chọn. Trụ/nón là lựa chọn mở rộng để thử manual, chưa gán SGK hoặc placement đảo khi chưa xác minh nguồn.
- **Phép tính:** dấu trừ dùng tỷ lệ chiều cao nét so với dấu cộng từ cùng atlas, hết tình trạng kéo cả nét ngang lên chiều cao của dấu cộng. Thay hiển thị không đổi đáp án/blueprint.
- **Bối cảnh:** nền bãi cỏ mới không có bàn dùng H/I/K/L, J1/J2, bài tăng cường A/S/G và câu tương ứng trong B10. Bàn giữ cho J3 có đồ ăn/đồ uống; hoạt động cặp sách dùng bãi cỏ. Xe buýt giữ đường/trạm riêng. Không thêm bàn chỉ vì asset có sẵn.

### 11.1. Assets canonical đã generate và gắn code

11 ảnh độc lập:8 ID mới,3 revision của lịch/lập phương/hộp chữ nhật; tất cả thuộc shared registry, viền nâu chibi. 10 props có alpha, nền bãi cỏ opaque. Phiên bản cũ còn giữ, không trích pixel mockup. Prompt chính xác, source generator, kích thước/frame và consumer trong sidecar `.prompt.md` cạnh mỗi PNG và `apps/game/public/assets/shared/asset-manifest.json`.

| Canonical ID | File dưới `apps/game/public/assets/shared/` | Consumer |
|---|---|---|
| `phase3_counting_plate_peach` | `props/phase3/counting-plate-peach-v1.png` | 03H, 03GPlus |
| `phase3_counting_plate_mint` | `props/phase3/counting-plate-mint-v1.png` | 03H, 03GPlus |
| `phase3_counting_stick` | `props/phase3/counting-stick-v1.png` | 03H, 03GPlus |
| `phase3_measure_rod` | `props/phase3/measure-rod-v1.png` | 03I, 03GPlus |
| `phase3_calendar_board` | `props/phase3/calendar-board-v2.png` | 03K, 03GPlus |
| `phase3_calendar_cell` | `props/phase3/calendar-cell-v1.png` | 03K, 03GPlus |
| `phase3_cube` | `props/phase3/cube-v2.png` | 03L, 03GPlus |
| `phase3_cuboid` | `props/phase3/cuboid-v2.png` | 03L, 03GPlus |
| `phase3_cylinder` | `props/phase3/cylinder-v1.png` | 03L, 03GPlus |
| `phase3_cone` | `props/phase3/cone-v1.png` | 03L, 03GPlus |
| `phase3_learning_meadow` | `backgrounds/phase3/learning-meadow-v1.png` | 03H, 03I, 03J, 03K, 03L, 03EPlus, 03GPlus |

### 11.2. Ảnh modal khi cuộn về

Source giữ ảnh encoded trong bộ nhớ/IndexedDB, nhưng card virtual có thể tạo lại thẻ `<img>` và trình duyệt phải decode/paint lại. Chưa có browser evidence để kết luận đây là nguyên nhân duy nhất trên máy Founder. Đã bổ sung cache tối đa80 ảnh DOM đã decode; decode xong mới báo card có ảnh. Khi card trở lại vùng nhìn, gắn lại cùng ảnh trong layout effect, không tạo ảnh mới hoặc chụp lại scene vì cuộn. Các preset có slot riêng kể cả thumbnail giống nhau. Cache IndexedDB đọc thành công cũng đi vào memory cache. Khi vượt giới hạn/bộ nhớ bị trình duyệt thu hồi, ảnh có thể cần decode lại; không giữ49Canvas.

Source/asset/blueprint đổi vẫn invalidate đúng quy tắc ảnh mới. Lần đầu sau cập nhật art này có thể chụp lại; sau đó cuộn đi rồi về dùng cache. Đóng modal dừng renderer, cache ảnh tồn tại; mở lại đối chiếu revision hiện tại trước khi dùng cache.

### 11.3. Hướng dẫn review

Reload Admin và Game cùng phiên bản mới. Mở `/games/new?template=H1`, H2, I1/I2/I3, K1/K2/K3, L1/L2/L3, A03/S03 và J3; bật chơi thử khi cần thao tác. H1 thử23 và99, H2 bó/tách, lịch thử31 ngày với ngày1 là chủ nhật, L1 chọn cả4 khối rồi Chơi mới. Xem cỡ que/đĩa, mép lịch, vùng kéo và character trên màn nhỏ. Bài số không có bàn; J3 đồ ăn vẫn có bàn.

Trong modal: đợi một nhóm ảnh tải xong → cuộn xuống vài hàng → cuộn về → ảnh đã tải phải hiện lại không có skeleton/chụp mới. Search/filter rồi trở lại; đóng/mở thư viện; chọn mẫu và xem Canvas ngoài modal phục hồi. Sau lần đổi art, kiểm ảnh mới đúng scene.

**Evidence:** Game/Web typecheck PASS;11 file/prompt/registry/frame/alpha kiểm tra static. Chưa AI browser test, chưa Founder nghiệm thu Canvas/touch/art/performance; không deploy/seed/migration/Git mutation. Không ENV/key/service/dependency mới.


## Gallery auto persistence và full batch server — 04/10/2026

Thay đổi toàn catalog hiện hành: modal load WebP từ backend trước; capture thiếu ngầm và tự lưu. Nút tạo lại toàn bộ gọi backend tạo batch bỏ cache, generation riêng; tiếp tục ngoài modal và resume sau tab đóng. Backend file counts xác nhận completed rồi notification trong Admin, không lấy callback client làm completion. Reuse R2/dev disk, không thêm ENV/dependency/migration. [Contract](../admin-game-gallery.md#contract-triển-khai-hiện-hành--tự-chụp-tự-lưu-batch-và-thông-báo-server).

Evidence: `pnpm check:template-gallery` PASS với mock auth/network và temp storage, bao phủ auth/revision/batch guards, stored library không dựng Canvas, auto-save, fresh batch, server-completion-only notification và modal unsubscribe không dừng worker. Không AI browser test; chưa chụp/review ảnh49mẫu thật, chưa xác minh R2 thật/performance. Founder manual pending theo checklist contract. Web typecheck còn3lỗi ở shared `arithmetic-adventure.ts` của công việc đang chạy trong workspace; không có lỗi TypeScript gallery sau sửa.

### Gallery cleanup

Đã thêm cleanup API + Admin triggers/notification. Retention bảo vệ current đủ canonical keys, backup, active/fallback và grace 24h; DeleteObjects kiểm từng ack. `pnpm check:template-gallery` và Web typecheck PASS. R2 deletion thật/notification UI còn Founder manual QA pending; không mở browser hoặc đọc ENV. Mở lại Admin để backend chạy cleanup bằng session hiện có; thiếu bộ hiện tại đầy đủ thì cần hoàn tất batch trước.

## Rà soát form 49 mẫu và hai lỗi Founder — 04/10/2026


`/games/new` và `/games/[id]/edit` dùng cùng form dành cho giáo viên: phép tính xếp theo biểu thức (đáp án tự tính), dropdown tiếng Việt cho hình/bối cảnh hợp lệ, ô chọn trực tiếp cho bảng số/mô hình, hàng nhập cho vật/độ dài/trạm xe và từng câu trong thử thách 10 câu. Không hiện JSON, schema/version, seed, mã asset hay tham số không dùng ở màn hiện tại; các giá trị nội bộ và metadata của bản đã lưu được giữ khi sửa. Trang Edit có đủ ba câu của thử thách cũ; hai trang dùng chung trường dữ liệu.

Sửa lỗi preview của dãy số/cộng/trừ/so sánh/story/boss: `LessonSession` nhận blueprint phải giữ screen mapping từ compiler, không gán screenId rỗng. Preview báo lỗi khởi tạo thay vì xác nhận đang chạy trên màn fallback.

A06/S05 hai phép tính dùng ba vùng ngang riêng: khay lấy thêm bên trái, xe/bàn giữa chứa số hiện tại, giỏ bên phải chỉ nhận vật đã bớt/tặng. Props thu nhỏ giữ tỉ lệ, không đè nhau; dấu tính/bước và lời đọc liên kết thao tác với biểu thức. Giữ blueprint và phiên bản v2/v3 đã lưu; không tự kích hoạt tuyến v3. Reuse canonical assets, không tạo/cắt mockup.

Kiểm tra: `pnpm check:teacher-forms` render cả 49 form trong Node, compile default, kiểm lesson sessions/đáp án, chỉnh biểu thức/token/tuần/trạm/boss và metadata; kiểm 6.094 cấu hình hai phép tính cùng các bước chuyển vật. `pnpm check:template-gallery` và Web/Game typecheck PASS. Không browser/ENV/DB/R2 thật trong kiểm tra. Fingerprint source Game/shared-types tự làm hết hiệu lực bộ ảnh gallery cũ; batch hiện có cần chụp lại đủ canonical catalog. **Ảnh WebP thực tế, Canvas/mobile/touch/voice và Founder manual QA pending.**

Không thêm ENV/key/service/dependency/migration. Local và Vercel dùng cấu hình hiện có; phát hành đồng bộ Web/Game khi được Founder cho phép.

| Mẫu | Tên | Giáo viên chỉnh trực tiếp |
|---|---|---|
| `count` | Chạm để đếm | Số lượng, đồ vật, cách trả lời |
| `largest` | Số lớn nhất / Rổ nhiều nhất | Rổ/thẻ, đồ vật, từng giá trị và phạm vi luyện tập |
| `smallest` | Số bé nhất / Rổ ít nhất | Rổ/thẻ, đồ vật, từng giá trị và phạm vi luyện tập |
| `number-line` | Tìm số còn thiếu | Số đầu, số ô; chạm ô muốn để trống |
| `compare-side` | So sánh hai nhóm đồ vật | Hai số lượng, chọn nhóm nhiều/ít hơn |
| `compare-sign` | Chọn dấu lớn, bé hoặc bằng | Hai số và dấu bé cần điền |
| `addition` | Kéo thả — phép cộng | Biểu thức cộng ngang, đáp án tự tính |
| `subtraction` | Kéo thả — phép trừ | Biểu thức trừ ngang, đáp án tự tính |
| `story` | Toán qua câu chuyện | Hai số trong câu chuyện và tổng tự tính |
| `categories` | Kiểm kê giỏ quà | Từng loại vật, số lượng, từng thẻ đáp án, bố cục |
| `match-groups` | Nối nhóm với số | Thêm/xóa nhóm, chọn vật và số lượng |
| `life-shapes` | Tìm hình quanh mình | Từng đồ vật/hướng xoay, hình cần đếm |
| `picture-sums` | Nối tổng bằng hình | Từng phép cộng ngang, chọn hình, thêm/xóa hàng |
| `composite` | Thám tử hình ghép | Mẫu sơ đồ, hàng/cột/phần, checkbox loại hình, cách đánh dấu/xoay |
| `shapes` | Ghép hình vào ô | Checkbox hình cần ghép |
| `boss` | Thử thách ba bước | Đếm nấm, phép cộng, so sánh — đủ ba câu ở cả Create/Edit |
| `sorting` | Sắp xếp số | Nhập riêng từng quả trứng, thêm/xóa, tăng/giảm |
| `H1` | Dựng số chục–đơn vị | Số cần dựng; diễn giải chục/đơn vị |
| `H2` | Bó / tách chục | Gom bó / tách bó |
| `H3` | Bảng số còn thiếu | Số đầu/hàng/cột, chạm ô trống |
| `I1` | Căn vạch 0 và đo cm | Độ dài và thước (cm) |
| `I2` | So sánh / xếp độ dài | Loại bài, từng độ dài, thêm/xóa vật, độ dài mục tiêu nếu cần |
| `I3` | Ước lượng rồi đo | Độ dài ước lượng/đo và thước |
| `J1` | Đọc giờ đúng | Giờ đúng |
| `J2` | Đặt kim giờ | Giờ cần đặt |
| `J3` | Ghép hoạt động với giờ | Giờ, dropdown hình hoạt động, tên đọc cho bé |
| `K1` | Dải thứ trong tuần | Loại bài tuần, dropdown tên thứ |
| `K2` | Tìm ngày trên lịch | Loại bài lịch, số ngày, thứ ngày 1; ngày hoặc thứ/tuần (tuần nhập từ 1) |
| `K3` | Hôm qua và ngày mai | Hôm qua/ngày mai, trả lời thứ/ngày, ngày mốc/lịch |
| `L1` | Nhận dạng hình khối | Loại nhận biết, khối mục tiêu, checkbox khối lựa chọn |
| `L2` | Đặt vật theo vị trí | Dropdown vị trí quả táo so với hộp |
| `L3` | Xây mô hình khối | Chạm 9 ô đặt/bỏ khối |
| `M1` | Xe buýt đón khách | Khách ban đầu/sức chứa, từng trạm lên xe |
| `M2` | Xe buýt trả khách | Khách ban đầu/sức chứa, từng trạm xuống xe |
| `M3` | Xe buýt nhiều trạm | Thêm/xóa trạm, từng số lên/xuống |
| `A02` | Nhảy tiến trên tia số | Phép cộng, dấu tính, đá số |
| `A03` | Phép cộng thiếu số | Biểu thức/ô bé điền, bối cảnh/giỏ/xe và đồ vật; hai đơn nếu chọn giao quà |
| `A04` | Chọn phép tính đúng | Phép tính theo tranh, đồ vật |
| `A05` | So sánh hai phép tính | Hai phép tính cạnh nhau, chọn đồ vật |
| `A06` | Biểu thức hai phép tính | Ba số và hai dấu theo biểu thức, ô bé điền, đồ đựng và đồ vật |
| `S02` | Nhảy lùi trên tia số | Phép trừ, dấu tính, đá số |
| `S03` | Phép trừ thiếu số | Biểu thức/ô bé điền, bối cảnh và đồ vật |
| `S04` | Chọn phép trừ theo tranh | Phép tính theo tranh, đồ vật |
| `S05` | Trừ qua hai bước | Ba số và hai dấu theo biểu thức, ô bé điền, đồ đựng và đồ vật |
| `S06` | Chọn dấu cộng hoặc trừ | Hai số, kết quả tự tính, dropdown dấu đúng |
| `G01` | Nghe tên và chọn hình | Checkbox hình trong khay, hình cần tìm |
| `G02` | Phân loại hình vào khay | Checkbox loại hình cần phân loại |
| `G07` | Ghép tranh rồi đếm hình | Các hình trong khay và từng mảnh tranh có thứ tự |
| `B10` | Boss đúng 10 câu | Nhân vật, 10 nhóm câu chọn dạng bài + form riêng; chọn câu con nếu dạng bài sinh nhiều câu |

### File thay đổi trong lượt form/preview này

- `apps/web/src/components/admin/teacher-controls.tsx`
- `apps/web/src/components/admin/legacy-teacher-fields.tsx`
- `apps/web/src/components/admin/phase3-fields.tsx`
- `apps/web/src/components/admin/category-fields.tsx`
- `apps/web/src/components/admin/composite-fields.tsx`
- `apps/web/src/components/admin/extreme-fields.tsx`
- `apps/web/src/components/admin/life-shape-fields.tsx`
- `apps/web/src/components/admin/match-groups-fields.tsx`
- `apps/web/src/components/admin/picture-sums-fields.tsx`
- `apps/web/src/components/admin/game-template-picker.tsx`
- `apps/web/src/app/(admin)/games/new/page.tsx`
- `apps/web/src/app/(admin)/games/[id]/edit/page.tsx`
- `apps/game/src/ui/arithmeticAdventure.ts`
- `apps/game/src/ui/arithmeticJourney.ts`
- `apps/game/src/models/lessonSession.ts`
- `apps/game/src/preview-entry.ts`
- `packages/shared-types/src/arithmetic-adventure.ts`
- `scripts/check-teacher-forms.cjs`
- `package.json`
- `README.md`
- `SETUP_AND_DEPLOYMENT.md`
- `.env.example`
- `docs/phases/phase-03-grade1-expansion/README.md`
- `docs/phases/phase-02-admin-platform/03-admin-cms.md`
- `docs/phases/phase-03-grade1-expansion/admin-game-gallery.md`
- `docs/phases/phase-03-grade1-expansion/reports/phase-3b-manual-handoff-2026-10-04.md`

Kiểm tra bổ sung `pnpm check:admin-style` chưa pass: assertion cũ đòi background `#fff1f2`, CSS hiện dùng semantic token `hsl(var(--error-subtle))`. Lượt này không sửa stylesheet hoặc assertion đó; lỗi đối chiếu màu này không nằm trong kiểm tra 49 form/gameplay. Không tuyên bố toàn bộ suite pass. `.env.example` chỉ được append ghi chú, không mở/đọc nội dung ENV. Không commit/push/deploy hoặc sửa dữ liệu thật.

HTTP local: `/games/new` trên port 3000 và `/preview.html` trên port 5174 trả 200. Đây là kiểm endpoint, không phải kiểm Canvas bằng trình duyệt. H2 hiển thị mặc định hai que thừa đúng runtime; không ghi lại seed hoặc default catalog.
