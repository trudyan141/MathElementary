# Đỉnh Núi Đo Lường — Kế hoạch để Founder review

Contract triển khai các trạm còn lại: [DL03–DL15](measurement-mountain-remaining-contract.md). Alpaca Bông hỗ trợ trạm thường; Yeti ở boss cuối. Các phần toán/nhiệm vụ giữ nguyên; trạng thái/nghiệm thu tra nhật ký.

Đây là bản đề xuất thiết kế đảo thứ năm, tiếp sau Thành Phố Hình Khối. Founder góp ý theo mã trạm hoặc heading; các phần không liên quan được giữ nguyên khi sửa. Tiến độ, lần kiểm API, xác nhận Founder, ID/revision và kiểm chứng của task chỉ ghi tại [nhật ký](../../CHANGELOG.md#measurement-mountain-plan-2026-10-09).

**Đề xuất chính:** 15 trạm gồm 14 trò thường và một boss Gấu Tuyết, trong đó có **bốn mini game mới riêng cho Núi**: Cắt ruy-băng cùng Alpaca, Lát đường cho Alpaca Bông, Tời giỏ dâu và Ghép cầu hai nhịp. Các trò so dài/cao, căn mốc, đọc cm, xếp/ghép số đo được xen kẽ để bé vừa học thao tác mới vừa có việc quen thuộc. Bộ đạo cụ xưởng len, đường lát, tời giỏ và cầu được thiết kế mới theo bối cảnh; không ép dùng que/thước/giỏ cũ chỉ vì có sẵn. Bản 18 trạm trước được đối chiếu đầy đủ tại §11; số 15 là phương án xin duyệt, không phải catalog Admin hay giới hạn bản đồ.

Môi trường hiện tại không cung cấp công cụ Antigravity Interactive Artifact Plan native. Tài liệu này là bản review tiếng Việt trong editor Codex, không giả lập thuộc tính RequestFeedback/UserFacing hay tuyên bố có artifact native.

## 1. Mục tiêu và trải nghiệm xuyên đảo

Bé nhận ra ba điều qua thao tác: muốn so độ dài phải có cùng điểm bắt đầu; số đo là số đơn vị bằng nhau từ đầu đến cuối; chọn đồ đúng độ dài giúp giải quyết việc thật trong câu chuyện. Mỗi màn có một yêu cầu ngắn bằng tiếng Việt, hình minh họa rõ và nút loa nghe lại. Không bắt bé đọc đoạn dài để biết chơi.

Theo [Rule18 về bản sắc từng đảo](../../../AGENTS.md), mini game mới là yêu cầu bắt buộc của gói đảo. Bốn trò dưới đây có mục tiêu và state tương tác mới so với source I1–I3/River/City đã đối chiếu; không tính việc thay nền, đổi số hoặc đổi tên là trò mới. Tên/profile/asset ID ở đây là đề xuất chưa triển khai, không phải tuyên bố đã tạo game trong Admin hay đã generate art.

Đây là trò chơi bổ trợ toán lớp 1, theo định hướng Kết nối tri thức với cuộc sống đã chốt. Plan không khẳng định phủ hết SGK, không gán số chủ đề/bài/trang/ấn bản chưa xác minh. Đơn vị lặp, ghép hai đoạn và ước lượng là các lựa chọn thiết kế cần Founder duyệt; nếu dẫn SGK cụ thể khi authoring thì phải xác minh nguồn đó trước và không tự đánh dấu verified.

Độ khó tăng bằng số vật, quan hệ cần quan sát và số bước thao tác; không tăng bằng chữ nhỏ, vật nhỏ hay nhớ dữ kiện bị che. Khởi đầu so trực quan và thước 0–10; phần sau tối đa 0–20 nếu vẫn đọc rõ trên mobile. Mặc định chỉ 2–3 vật, màn xếp/ghép có đúng ba vật. Không dùng số thập phân, đổi m/cm, diện tích, thể tích, cân nặng hoặc tốc độ trong gói này.

### Câu chuyện và nhân vật

- Nhân vật chính luôn là avatar của bé từ `chosenAvatarId`, đi cùng Nene. Alpaca Bông là cư dân hỗ trợ, không thay avatar.
- Alpaca Bông khăn tím nhạt hỗ trợ các trạm thường, chuẩn bị ván, dây và cột cờ, phụ trách xưởng đo và phân loại đồ.
- Gấu Tuyết hiền ở trạm đỉnh nhờ bé hoàn tất mười việc đã gặp. Không chiến đấu, không phạt hoặc phá công trình khi sai.
- Đạo cụ phải có ích trong chuyện: một tấm ván vừa bắc cầu, dây vừa treo cờ, thanh gỗ vừa khung. Màu trang trí không được mã hóa sẵn đáp án.

## 2. Kinh nghiệm bốn đảo trước được đưa vào điều kiện hoàn thành

| Căn cứ đã có | Áp dụng cho Núi | Điều cần kiểm trước bàn giao |
|---|---|---|
| Rừng: node, avatar, lời nhắc và feedback chung | Reuse `createPathNode`, `PATH_TRAIL_STYLE`, UI/avatar/voice/settings và feedback gate; chỉ thay bối cảnh/tọa độ | Bảng tên ở dưới node, Close góc trái, đúng avatar; không đổi những đảo đã nghiệm thu |
| Làng: thao tác có nguyên nhân/kết quả, boss chuyển vòng | Đồ đi theo tay/móc hoặc đặt vào vị trí thật; coordinator chỉ chuyển khi game con kết thúc feedback | Vào lại boss, tiếp tục vòng, pause/resize/shutdown; không Canvas trống ở lifecycle CREATING |
| Sông: dữ kiện hiện trọn, ít đồ nhưng lớn; snapshot Admin | Toàn thước/vật/khay cùng màn; Admin-first, snapshot có provenance và refresh nền | Không phân trang dữ kiện, không nguồn client riêng, authoritative empty không hồi sinh trạm |
| Sông/Thành phố: path style và điểm dừng chung | Màu/nét chung; nhịp đường núi riêng; extent từ trạm cuối + đệm nhỏ | Preview/client cùng bounds, tuyến rỗng/ngắn/dài, kéo/wheel/focus/resize/reorder |
| Thành phố: asset đúng silhouette, layer và hành động | Đo bằng mép thực của thanh, không alpha bounding box; cầm/đưa ván phải có action phù hợp | Vật không xuyên NPC, đích đo đúng; dùng frame thật khi vỗ tay, không dùng sheet nguyên dải |
| Thành phố: game publish và map release là hai gate | Blueprint → immutable revision → placement → map publication/release → quyền từng bé | Một nút xuất bản theo flow chung; không thêm công tắc “Mở Núi” riêng |
| Thành phố: provenance bộ nháp không nằm trong dữ kiện toán | Liên kết mã DL với Admin bằng `game_authoring_set_entries`, idempotent và giữ lịch sử | Reload vẫn nhận đúng bộ đã lưu, không tạo trùng hoặc khôi phục game hidden/deleted |
| Gallery: ảnh thật lưu server và fingerprint live | Mỗi mẫu có default rõ, chung runtime; đổi visual/default invalidate cùng lượt | WebP đúng revision, server confirm/count; thiếu ảnh ghi pending, không lấy mockup thay ảnh |

Chấp thuận lặp nền City V2 là quyết định cho đúng asset đó. Núi vẫn thiết kế seamless nguyên hướng; nếu nền cần ngoại lệ, trình đúng nền và phạm vi, không tự kế thừa chấp thuận City.

## 3. Bản đồ, mở đảo và thứ tự cảnh

Chi tiết G1: [contract bản đồ, storyboard và concept nền để review](measurement-mountain-map-contract.md). Concept chỉ là tham chiếu; nền runtime phải generate độc lập sau khi chốt bố cục.

### 3.1 Tổng quan thế giới → vào đường núi

Giữ landmark Núi hiện có trên overview, theo release và quyền/progression chung. Đề xuất prerequisite bình thường là boss Thành phố; trước code đối chiếu policy được duyệt và dùng cùng `MAP_PREDECESSORS`, không thêm quyền riêng theo tên đảo. Vượt cấp/quyền chung hiện hành vẫn phải qua release và published map/placements; mở sớm không ghi completed hoặc trao huy hiệu. Lâu đài chỉ mở tiếp khi chính đảo đó đã được triển khai và phát hành.

Khi mở lần đầu: mây tản và khóa biến mất theo flow chung khoảng ba giây; landmark hiện màu, cờ vẫy nhẹ, Alpaca chào. Khi bé chọn vào, overview fade rồi path hiện; avatar đặt tại trạm phù hợp. Reduced motion chốt hình rõ, bỏ chuyển động nhưng trả input đầy đủ. Lưu dấu reveal theo childId/lớp/vùng sau completion, không lặp do resize hoặc callback trùng.

Khi Núi chưa phát hành, giữ Easter egg tác giả của vùng chưa triển khai theo flow đã duyệt. Khi phát hành, chuyển đúng sang hành vi đảo chơi được/đảo khóa vì progression; ba bấm không còn gọi lời nhắn chờ phát triển. Gesture mở đảo đã publish dùng cơ chế chung năm bấm/60giây nếu quyền cha mẹ cho phép, không thay thế release gate; cha mẹ tắt quyền thì không hồi sinh grant bằng callback/cache cũ.

### 3.2 Đường núi gồm bốn cụm cảnh

```mermaid
flowchart LR
    A[Chân núi — DL01–DL03\nSo độ dài/cao và nhận cách đo đúng] --> B[Xưởng của Alpaca — DL04–DL07\nCăn mốc, đọc cm, đơn vị lặp]
    B --> C[Vườn Alpaca — DL08–DL11\nTreo cờ, tời giỏ và ghép số đo]
    C --> D[Cầu ngắm mây — DL12–DL14\nGhép cầu hai nhịp, chọn ván, ước lượng]
    D --> E[Trạm Gấu Tuyết — DL15\n10 nhiệm vụ ôn tập]
```

Đây là các cụm kể chuyện trên cùng đường ngang có nhịp lên/xuống, không là bốn page và không ép cả tuyến tăng cao tới ngoài viewport. Nền chỉ chứa cảnh; node, bảng tên, cờ boss và nhân vật được dựng động. Tọa độ trạm dựa ground band có thật trong art, chừa vùng bảng tên và đường hop.

Nền ngang lặp với 2–3 panels recycle, giữ tỉ lệ gốc và culling trạm ngoài viewport. Lặp nền phục vụ catalog lớn hơn, không cho kéo vô tận. Cùng helper `mapPathExtent`/`mapPathScrollLimit` với Sông/City, clamp lại khi đổi viewport hoặc Admin thêm/xóa/reorder.

Preview Admin và client cùng node/layout/bounds: bảng gỗ `(0,80)`, 188×`max(46,label.height+12)`, chữ Baloo 2/Fredoka 17px, vùng hit chuẩn. Connector lấy `PATH_TRAIL_STYLE` nâu `#9A5B3A`, alpha .7, nét 7; không thêm viền sáng riêng cho Núi.

### 3.3 Tải và chuyển view

Prefetch snapshot Admin tại overview; vào đảo dựng ngay từ memory/local snapshot có provenance, TTL 30s, dedupe theo vùng, revalidate timeout 8s theo cơ chế chung. Không snapshot lần đầu thì có chờ/thử lại/thoát hữu hạn. Kết quả empty/closed từ server là authoritative; lịch sử blueprint riêng chỉ dùng retry/chấm, không dựng lại tuyến hiện hành.

Phải chuyển chỗ giữ snapshot City/Sông riêng hiện có thành cơ chế chứa theo region đủ an toàn cho Núi, hoặc mở rộng đầy đủ tương đương. Callback kiểm scene epoch, childId, region và request. Catalog đến trong lúc fade phải đợi fade hoàn tất; completion idempotent, deadline trả alpha/visibility/input, shutdown hủy callback. Không dừng tween chuyển view bằng thao tác dừng kéo đường đi.

## 4. Mười lăm trạm đề xuất

Các mã DL chỉ là mã thiết kế. ID/immutable revision/placement thật được ghi vào nhật ký sau khi lưu Admin. Không tạo ID giả rồi dùng nó như nội dung publish.

### Bốn trò mới và nhịp chơi của đảo

| Game mới | Trạm / profile dự kiến | Hành động khác source đang có | Điều làm bé muốn chơi |
|---|---|---|---|
| Cắt ruy-băng cùng Alpaca | DL05 / MN01 | Đặt điểm cắt trên dải có thước, xem trước rồi cắt; không chỉ chọn số đo I1 | Đoạn đúng được Alpaca thắt nơ trên cờ, phần dư cuộn lại; đồ bé vừa làm xuất hiện trong cảnh |
| Lát đường cho Alpaca Bông | DL07 / MN02 | Lấp một khoảng bằng các viên bằng nhau, không khe/chồng, rồi xác nhận số đơn vị; I1–I3 chưa có unit-fill | Alpaca bước qua từng viên sau khi bé hoàn thành, hoa nhỏ nở dọc đường; không đếm tự động lộ đáp án |
| Tời giỏ dâu | DL09 / MN03 | Chủ động tăng/giảm chiều dài dây theo một đơn vị để đưa giỏ tới độ cao có mốc; không phải chọn que I2 | Tay quay, dây và giỏ chuyển động liên tục đúng neo; Alpaca nhận giỏ khi dây vừa đúng |
| Ghép cầu hai nhịp | DL12 / MN04 | Chọn hai đoạn trong ba đoạn để vừa một khoảng rồi ráp đầu-cuối; có bài toán tổ hợp chiều dài | Cầu thật thành hình và xe len đi qua sau đáp án; không thay bằng chọn phép cộng hoặc cầu có sẵn của Sông |

Profile MN01–MN04 là bốn mẫu mới phải thấy/chọn/soạn/preview được trong Admin, không chỉ nhánh presentation giấu trong I1. Được dùng chung geometry/feedback/input/renderer host `03I`; dùng helper chung không làm mất tính mới của nhiệm vụ. Không cần bốn engine độc lập.

**Nhịp chơi đề xuất:** DL01 chọn dài hơn → DL02 chọn cao hơn → DL03 nhận cách đo đúng → DL04 tự căn/đọc → **DL05 cắt** → DL06 đếm đơn vị mẫu → **DL07 lát** → DL08 chọn dây → **DL09 quay tời** → DL10 xếp → DL11 ghép nhãn → **DL12 ráp cầu** → DL13 thử ván vừa → DL14 đoán/đo → DL15 boss. Bốn trò riêng nằm rải tuyến, không dồn tất cả ở cuối. DL01/02 là cặp nhập môn ngắn; sau đó tránh nhiều màn liên tiếp chỉ chạm đáp án số.

Mỗi trò chỉ một mục tiêu, thao tác không cần nhanh, không physics tự do hoặc kéo thật chính xác. Chọn/đặt có vùng nhận lớn; được đổi lựa chọn trước xác nhận. Animation kể kết quả, không kéo dài để che việc thiếu gameplay. Các biến thể nhập môn cũ của DL05/07/09/12 được giữ dưới từng mục để truy vết và dùng khi Founder chọn, không cộng thành trạm mặc định hoặc gọi chúng là bốn game mới.

### DL01 — Ván nào dài hơn?

Xem [kế hoạch chi tiết DL01](measurement-mountain-dl01-contract.md) cho bố cục, storyboard, asset/cargo/action Alpaca Bông, mẫu Admin và replay. Phần dưới giữ mô tả gốc; contract làm rõ cách thực hiện, không đổi các trạm khác.

- **Bé thấy/làm:** Alpaca Bông đặt hai tấm ván nằm ngang, cùng đầu trái trên bàn. Bé chạm tấm dài hơn để Alpaca Bông mang đi làm cầu; ví dụ hai đoạn dài tương ứng 3 và 6 đơn vị, chưa hiện số.
- **Đúng/sai:** đúng thì dóng đầu/cuối hiện để giải thích, ván được nhấc vào xe kéo; sai chỉ rung nhẹ vật đã chọn, hai ván giữ nguyên cho bé quan sát lại. Xe/NPC không che đầu vật.
- **Phần cần làm:** mode so trực quan của họ đo, không gắn thẳng `03C` cân số lượng. Hai vật cùng vật liệu/chiều dày, khác chiều dài; vị trí đáp án đảo giữa các lượt.
- **Tài sản:** mặt bàn, ván có endpoints; reuse Alpaca Bông/Nene/UI nếu đúng tư thế, action nhấc ván cần frame mới khi kho chưa có.

### DL02 — Cột cờ nào cao hơn?

Xem [contract chi tiết DL02](measurement-mountain-dl02-contract.md) cho baseline/đỉnh cột, vùng chạm, cờ sau đáp án, asset sân Alpaca và gate Admin/replay. Mô tả dưới đây giữ scope đã chốt.

- **Bé thấy/làm:** hai cột gỗ đứng chung mặt sàn; Alpaca nhờ bé chọn cột cao hơn. Chọn trực tiếp cột, không chọn chiều cao đầu NPC hoặc so nhân vật bị scale.
- **Đúng/sai:** sau đúng mới hiện dóng đỉnh và buộc lá cờ vào cột được chọn; sai giữ cùng baseline và vật. Không dùng vị trí sàn cao hơn để giả chiều cao.
- **Phần cần làm:** cùng họ so trực quan nhưng trục dọc, validator tính chiều cao; scale camera không làm thay đổi quan hệ.
- **Tài sản:** cột có chân/đầu riêng, cờ và dây; cảnh sân Alpaca chừa vùng dưới chân cột và bảng đề.

### DL03 — Alpaca đặt thước đúng chưa?

- **Bé thấy/làm:** hai cách đặt cùng một vật trên thước, cả hai nằm hoàn toàn trên mặt bàn được mở rộng đúng tỉ lệ: một đầu vật trùng vạch 0, một lệch một hoặc hai khoảng. Bé chọn cách đo đúng; bắt đầu hai lựa chọn, chỉ tăng lên ba khi vẫn đủ lớn.
- **Đúng/sai:** đúng thì viền mốc đầu hiện, Alpaca gật đầu; sai rung nhẹ cách đặt đã chọn, không tự sửa vị trí trước khi bé chọn lại. Không phát sáng đáp án trước input.
- **Phần cần làm:** mode chọn cách căn mốc mới, sinh offset nguyên rõ ràng và chỉ một phương án đúng; replay đổi chiều dài/offset, không chỉ tráo màu.
- **Tài sản:** thước cùng family; số/vạch do runtime chính xác dựng, không để AI vẽ số đo.

### DL04 — Kéo ván về vạch 0

- **Bé thấy/làm:** một ván rời và thước 0–10. Bé kéo đầu trái ván tới mốc0 rồi chọn số tại đầu còn lại, ví dụ 6cm. Cầm ở đầu trái, giữa hay đầu phải đều thả đúng theo vị trí vật. Có thao tác chạm ván để căn tương đương cho bé khó kéo. Không có móc/kẹp rời vì không gắn vào ván.
- **Đúng/sai:** gần mốc thì snap nhẹ, giữ ván đứng yên; sau chọn đúng mới sáng endpoint và thẻ “6cm”. Sai giữ vị trí đã căn, cho chọn lại, không bắt làm lại thao tác đúng.
- **Phần cần làm:** nâng I1 với endpoint/hitbox tính theo mép nội dung; bỏ việc nút tự căn thay thế toàn bộ nhiệm vụ. Chỉ mở chọn số sau căn đúng.
- **Tài sản:** dùng thước/thanh Núi mới đồng bộ xưởng len, ván có cap giữ tỉ lệ, số/cm trong phần lòng thước; asset legacy vẫn phục vụ các màn cũ, không ép vào default này.

### DL05 — Cắt ruy-băng cùng Alpaca — mini game mới MN01

- **Bé thấy/làm:** Alpaca chuẩn bị cờ ở xưởng len. Một dải ruy-băng đặt từ mốc0 trên thước, bảng hình yêu cầu đoạn 6cm. Bé chạm vạch lớn hoặc kéo kẹp cắt tới vạch6, xem nét cắt rồi bấm biểu tượng kéo gỗ để xác nhận; không phải vẽ đường cắt bằng ngón tay.
- **Vòng trạng thái:** sẵn sàng → chọn vạch/đặt kẹp → xem trước → xác nhận → kiểm độ dài → cắt và thắt nơ → giữ kết quả. Di chuyển kẹp không bị tính sai; có thể sửa trước xác nhận. Chỉ một đáp án cuối cho cả nhiệm vụ.
- **Đúng/sai:** đúng thì kéo đi từ nút tới vạch, khép lưỡi bằng frame thật rồi dải mới tách, kéo rời đi và biến mất. Phần đúng di chuyển rồi chuyển mềm thành nơ, phần dư trượt nhẹ và nằm lại trên bàn; không nhảy ngay sang ảnh kết quả. Sai chỉ rung kẹp và nhắc “Con xem lại độ dài nhé”, chưa cắt hỏng dải hoặc reset toàn màn. Reduced motion hiện hai đoạn/nơ tĩnh đúng kích thước.
- **Vừa sức:** mặc định thước0–10, target3–8, dải dài10, một lần cắt; lời “Con cắt đoạn dài sáu xăng-ti-mét nhé”. Không bấm nhanh, không thao tác lưỡi kéo tự do, không yêu cầu cắt theo nét nhỏ.
- **Phần mới:** geometry điểm cắt và hai phần bảo toàn tổng chiều dài, marker preview, action commit/cut; khác I1 đọc số và I2 chọn cực trị. Runtime không phát sáng vạch6 trước input; target đã nêu là mục tiêu dựng, không câu hỏi bí mật.
- **Asset mới:** bàn xưởng len, ruy-băng thẳng có đầu/cuộn rời, kẹp, kéo gỗ hai frame, nơ hoàn thành và Alpaca nhận/thắt nơ. Không kéo dãn que gỗ cũ thành dải vải. Thước Núi mới cùng family với props xưởng.

#### Biến thể đọc số đo dây cờ được giữ lại

Bốn ý dưới đây giữ nội dung nhập môn của DL05 trước khi mở thành trò cắt; là mode `read_label` tùy chọn, không thay default MN01.

- **Bé thấy/làm:** một đoạn dây thẳng đã đặt chính xác từ 0 đến vạch 7. Bé chọn thẻ 6/7/8cm để Alpaca ghi nhãn dây; chưa cần thao tác căn lại.
- **Đúng/sai:** đúng thì nhãn gắn cạnh dây, dây được cuộn và đưa vào giỏ sau khi bé có thời gian nhìn kết quả. Sai dây/thước giữ yên, không đổi đáp án hoặc xê dịch thước.
- **Phần cần làm:** mode đọc sẵn thuộc I1, khác nhiệm vụ kéo ở DL04; dây có chiều dài hữu hiệu rõ, không dùng dây cong để đo đầu mút.
- **Tài sản:** dây thẳng và pose cuộn/nhận đồ nếu cần; giỏ phải có lớp lưng/lòng/vành, không cho dây rơi xuyên mặt trước.

### DL06 — Một ván dài mấy thanh đo?

- **Bé thấy/làm:** dưới tấm ván là 4 thanh đo bằng nhau, nối liên tục đầu-cuối. Bé đếm rồi chọn 3/4/5. Gọi đơn vị là “thanh đo”, không gọi 4cm nếu chưa có chuẩn cm.
- **Đúng/sai:** sau đúng từng đơn vị nhấn sáng theo nhịp và thẻ 4 được gắn; sai giữ nguyên cả hàng. Không hiện bộ đếm tự tăng tiết lộ đáp án trước khi chọn.
- **Phần cần làm:** mode đơn vị lặp mới; không có khe, chồng, nửa thanh hoặc thanh to nhỏ lẫn nhau. Đây là một nhiệm vụ đếm số đơn vị, không bài cộng ẩn.
- **Tài sản:** một canonical thanh đo và dấu đầu/cuối; toàn hàng cùng scale.

### DL07 — Lát đường cho Alpaca Bông — mini game mới MN02

- **Bé thấy/làm:** một lối nhỏ còn trống giữa hai bệ phẳng, khay có các viên lát bằng nhau. Bé kéo từng viên hoặc chạm viên rồi vị trí nối tiếp để lấp từ đầu đến cuối, sau đó chọn số viên đã dùng; default bốn viên. Alpaca đứng chờ ở bệ đầu, toàn lối/khay thấy cùng màn.
- **Vòng trạng thái:** chọn viên → đặt tiếp nối → kiểm kín khoảng → chọn số đơn vị → xác nhận → Alpaca đi qua. Mỗi viên có identity và chỉ ở khay hoặc trên đường, không tạo bản sao; chỉ mở câu trả lời khi đã lát kín. Không hiện tổng tự tăng trước khi bé chọn.
- **Đúng/sai:** khe/chồng/vị trí ngoài đường không nhận, trả đúng viên về khay; phần đã đặt giữ lại. Chọn số sai giữ nguyên đường để đếm lại. Sau đúng, Alpaca bước theo từng điểm tiếp đất thật, hoa nhú ở mép đường; không rung cả pose đứng để gọi là đi bộ.
- **Vừa sức:** ba đến sáu viên, cùng kích thước và cùng trục, snap lớn; chỉ một loại viên mỗi lượt. Không trộn đơn vị khác nhau, viên nửa hoặc đồng hồ đếm ngược. Gọi “viên lát” là đơn vị không chuẩn, không tự gọi là cm.
- **Phần mới:** bài lấp kín interval bằng đơn vị vật lý, trạng thái conservation và kiểm coverage/gap/overlap; không phải kéo số vào ô hoặc phát animation Alpaca trên nền cũ.
- **Asset mới:** bệ cỏ/đường trống có endpoints, viên lát mặt gỗ bo tròn cùng dấu bàn chân nhỏ, khay, hoa mép và Alpaca bước thật. Viên lát không phải gạch thành phố hoặc khúc bè Sông đổi màu.

#### Biến thể tự xếp thanh đo được giữ lại

Giữ nguyên luật khay thanh của DL07 cũ như variation đo trong xưởng; default MN02 dùng đường lát và hành động giúp Alpaca qua lối.

- **Bé thấy/làm:** một đoạn cần đo và khay các thanh bằng nhau. Bé kéo/chạm từng thanh vào hàng từ đầu tới cuối, ví dụ đủ 5 thanh, rồi chọn số thanh đã dùng. Hàng tự snap sát nhau, không tự điền hộ.
- **Đúng/sai:** thả lệch trả thanh về khay; thanh đúng giữ nguyên. Chỉ mở đáp án khi kín đoạn; chọn sai không xóa hàng đã xếp. Một thanh trong khay chỉ được dùng một lần, không nhân bản vô hạn.
- **Phần cần làm:** cùng family đơn vị lặp, mode thao tác fill mới; chấm một kết quả cuối, không cộng điểm từng kéo. Số thanh 3–6 để vừa một màn.
- **Tài sản:** reuse thanh DL06, khay rõ phần lòng, ghost slot chỉ hiện khi thao tác/gợi ý được phép.

### DL08 — Dây dài nhất để treo cờ

- **Bé thấy/làm:** ba dây thẳng đặt chung gốc, kèm số đo như 3/5/8cm; Alpaca cần dây dài nhất. Bé chạm dây, hoặc kéo dây vào móc nhận.
- **Đúng/sai:** đúng dây lên móc sau hold; hai dây khác ở lại để đối chiếu. Sai không rút dây khỏi bàn hoặc làm thay đổi số đo.
- **Phần cần làm:** reuse luật I2 longest, thay presentation theo bối cảnh. Cả số và hình cùng một độ dài logic, không scale từng dây độc lập để chúng trông bằng nhau.
- **Tài sản:** family dây/thước/nhãn dùng chung, móc treo phải nối dây hợp lý.

### DL09 — Tời giỏ dâu — mini game mới MN03

- **Bé thấy/làm:** Alpaca đứng trên một hiên thấp, giỏ dâu treo từ trục tời phía trên. Bảng hình yêu cầu thả dây dài6cm, dây dày và vòng tròn đánh dấu điểm neo/móc giỏ, hai đường dóng sang thước dọc chỉ rõ phần đang đo. Bảng riêng ghi “Đo từ vòng trên đến móc giỏ”; số hiện tại nổi trên thước. Hiên được đặt để đỡ đáy giỏ khi dây đúng6cm. Bé cần đưa giỏ tới chỗ Alpaca, không tính chiều cao giỏ vào số đo dây. Hai nút hình cuộn dây “thả thêm”/“thu lại” thay yêu cầu xoay tròn khó điều khiển; mỗi chạm đổi đúng một đơn vị.
- **Vòng trạng thái:** điều chỉnh dây → xem giỏ ở vị trí hiện tại → bấm nút đưa giỏ → kiểm mốc → Alpaca nhận. Có thể tăng/giảm nhiều lần trước commit; không có deadline hay quán tính. Target và chiều dài dây cùng geometry, offset từ móc tới đáy giỏ được tính riêng.
- **Đúng/sai:** đúng thì giỏ chạm hiên, Alpaca đỡ và nhận một quả dâu, dây chùng nhẹ sau khi giỏ đã được đỡ. Sai giữ giỏ ở vị trí thử, rung nút dịu và cho chỉnh tiếp; không rơi giỏ, không mất dâu hoặc bắt đầu lại. Reduced motion chốt giỏ ở vị trí mới sau mỗi chạm.
- **Vừa sức:** thước0–10, chiều dài dây mục tiêu3–8, bắt đầu cách đích tối đa ba nấc; điều khiển chạm một nấc và vùng bấm lớn. Màn không có phép trừ phụ, câu hỏi về tốc độ hay điều khiển phản xạ.
- **Phần mới:** trực tiếp điều chỉnh đại lượng đo qua tời, cùng dây/giỏ chuyển động theo constraint và commit length; khác bus chuyển số khách, cần trục City chuyển khối theo đơn hàng và I2 chọn thanh có số đo.
- **Asset mới:** tời gỗ mint/kem với drum/handle rời, dây đo có cap/đầu neo, giỏ dâu tách lưng–lòng–vành, hiên, thước dọc và Alpaca đỡ giỏ. Không lấy cần cẩu Thành phố đổi skin hoặc treo giỏ cũ không có anchor phù hợp.

#### Biến thể chọn thanh ngắn nhất được giữ lại

Luật nhập môn I2 shortest dưới đây vẫn là variation có thể authoring, không là default MN03 và không được tính như trò mới đặc sắc của đảo.

- **Bé thấy/làm:** Alpaca có ba thanh 2/4/7cm và cần thanh ngắn nhất cho biển nhỏ. Bé chọn trực tiếp một thanh; ảnh biển chỉ kể chuyện, không lộ đáp án bằng màu hoặc dấu đánh sẵn.
- **Đúng/sai:** đúng thanh vào khung đúng lớp, biển được dựng lên; sai giữ các lựa chọn và rung nhẹ. Không lấy kích thước prop trang trí làm một số đo mâu thuẫn.
- **Phần cần làm:** reuse I2 shortest; luật khác DL08 nhưng không cần scene mới. Nội dung lượt sau đổi bộ số hợp lệ.
- **Tài sản:** ván/cap cùng family và khung biển trống, chữ/runtime không in sẵn vào ảnh.

### DL10 — Xếp hàng thanh từ ngắn tới dài

- **Bé thấy/làm:** ba thanh ngay ngắn cùng đầu trái và một cầu ngang còn trống; bé kéo/chạm thanh ngắn nhất nối vào đầu cầu, rồi nối tiếp thanh vừa và dài nhất. Toàn khay và hàng kết quả luôn thấy cùng màn, không đổi hàng responsive làm mất tham chiếu.
- **Đúng/sai:** phần đặt đúng giữ lại; sai trả đúng thanh đó về khay, không đảo cả hàng. Sau đủ ba, đoạn cuối đi vào chỗ rồi Alpaca chạy qua bằng animation bước chân đã có.
- **Phần cần làm:** nâng I2 sort, giữ chiều dài và scale vật giống trước/sau khi đặt. Source hiện thu nhỏ thanh đã đặt, nên cần cùng geometry thay vì chỉ thay nhãn. Không reuse thẳng `03D` xếp số như đã có xếp vật.
- **Tài sản:** bệ hai đầu, mặt cầu gợi ý và ba thanh nối ngang; giữ cùng đơn vị cho khay/cầu, không scale nhỏ riêng từng vật để ép vào slot.

### DL11 — Gắn nhãn cho xưởng đo

- **Bé thấy/làm:** ba thanh trên các thước cùng chuẩn và ba nhãn 3/5/7cm. Mỗi hàng có ô vuông trống nhận nhãn; bé chạm nhãn hoặc kéo về ô đang rõ nhất, lần lượt từ trên xuống. Nhãn số chưa được đặt sẵn cạnh đúng vật.
- **Đúng/sai:** cặp đúng khóa nhẹ và ở lại; cặp sai trả nhãn về khay. Khi đủ ba, Alpaca xếp hàng đã đo vào kệ; không vẽ dây nối chồng lên số và vật.
- **Phần cần làm:** matching nhiều cặp mới. I2 `match` hiện chỉ chọn một vật có độ dài mục tiêu, chưa là game ghép ba nhãn. Validator bảo đảm nhãn/chiều dài một-một.
- **Tài sản:** nhãn gỗ và kệ reuse nếu vừa context; ba vật cùng tỉ lệ và đủ khoảng trống vùng chữ.

### DL12 — Ghép cầu hai nhịp — mini game mới MN04

- **Bé thấy/làm:** suối núi nông có khoảng cần bắc cầu dài5đơn vị, thước từ mép bệ đầu tới mép bệ cuối và ba đoạn ván dài2/3/4 cùng chuẩn. Ba ván trong khay cùng đầu trái thành ba hàng ngay ngắn; cầu hạ dưới bảng đề, tách khỏi nhân vật/nút. Bé kéo hai đoạn vào khoảng cầu ngang lòng sông để đo và ráp nối trên ray; chỉ cặp2+3 vừa khoảng. Không hiện phép tính tổng trước khi lắp.
- **Vòng trạng thái:** chọn đoạn thứ nhất → nối đoạn thứ hai → kiểm hai phần không chồng → bấm biểu tượng chốt cầu → kiểm endpoint → khóa mối nối và xe len qua cầu. Được nhấc/đổi từng đoạn trước commit; không nhặt lại đoạn đã bị nhân bản trong khay.
- **Đúng/sai:** đúng khi dùng đúng hai đoạn và điểm cuối trùng bệ đích. Sai giữ hai đoạn cho bé nhìn khe/thừa, chỉ rung chốt, cho đổi đoạn; chưa cho xe chạy. Đoạn đúng không tự bay đi hoặc sập. Cặp đảo thứ tự vẫn được chấp nhận nếu cùng phủ kín và endpoints hợp lệ.
- **Vừa sức:** default tổng5, miền tổng4–10, đúng ba lựa chọn và hai đoạn dùng; chỉ một cặp không thứ tự hợp lệ. Hai đoạn thẳng/cùng bề dày, snap rộng, ray hỗ trợ không đòi ghép pixel; không tìm ba/bốn đoạn hoặc tối ưu số vật.
- **Phần mới:** lựa chọn tổ hợp hai chiều dài và dựng liên tục để vừa span; khác I2 application chọn một ván, R02 gom khúc bè theo số lượng và R07 chọn đáp án cầu theo phép trừ. Có một kết quả puzzle cuối gồm cặp ID chuẩn hóa; không cộng hai response thành hai vòng boss.
- **Asset mới:** bệ suối núi, ván hai cap/body không méo, chốt nối, ray placement, xe len nhỏ và hoa hai bờ. Nền/cầu không lấy `forest-bridge-v1` làm chiếc cầu đã ráp sẵn; phải thấy hai đoạn vật lý riêng.

#### Biến thể nối hai đoạn đường gỗ được giữ lại

Dưới đây là ý tưởng hai đoạn đã cho sẵn rồi đọc tổng; được giữ làm mode nhập môn `join_read`, còn default MN04 cần bé chọn cặp trong ba đoạn.

- **Bé thấy/làm:** hai đoạn 3 và 2 đơn vị; kéo đoạn thứ hai nối tiếp đầu-cuối đoạn thứ nhất trên ray thẳng, rồi đọc tổng độ dài trên thước. Bé chọn 5cm nếu các đoạn được định nghĩa bằng cm.
- **Đúng/sai:** snap đúng mối nối; sau đáp án đúng mới hiện nhãn tổng và xe nhỏ đi qua. Sai không tách mối nối đã đúng; không chồng đoạn hoặc tự lộ tổng trước trả lời.
- **Phần cần làm:** mode ghép đoạn mới, tổng ≤10 ở default, giữ geometry cộng chiều dài. Đây là nội dung mở rộng xin duyệt, không dùng lời giải công thức thay việc ghép/đọc.
- **Tài sản:** hai đoạn cùng cao độ và cap/mối nối; xe nhỏ dùng asset phù hợp hoặc tạo riêng, không cho xe tông thanh/nhân vật.

### DL13 — Ván nào vừa chiếc cầu?

- **Bé thấy/làm:** khoảng trống giữa hai bệ có thước và mốc rõ, dài 6 đơn vị; ba ván 4/6/8 cùng chuẩn. Ba ván cùng đầu trái thành ba hàng ngay ngắn; bé kéo ván vào khoảng cầu ngang lòng sông để thử độ vừa và gắn, không chỉ “ván dài nhất”.
- **Đúng/sai:** ván đúng đi vào cầu, Alpaca bước qua bằng action phù hợp sau hold. Ván sai trở về khay, hai bệ/thước giữ nguyên. Không thả ván ngắn rồi vẫn cho NPC bước qua.
- **Phần cần làm:** reuse luật I2 application nhưng presentation cần nâng cấp cầu/mốc/di chuyển. Chỉ một đáp án vừa, hai lựa chọn sai phân biệt rõ.
- **Tài sản:** bệ cầu, ván, nền vực nông hiền và lớp che; khoảng đo lấy từ mép bệ hữu hiệu.

### DL14 — Đoán trước, đo lại

- **Bé thấy/làm:** một đoạn dây thẳng cạnh mẫu chuẩn 1cm, chưa có thước chia vạch. Bé chọn ước lượng, thước mới hiện; dây tự căn về vạch0 và các số trả lời hiện ngay để bé đọc kết quả đo, sửa nhận xét ban đầu; không có bước bấm căn ngầm. Số đoán nằm giữa bảng, chữ dùng font đủ lớn và hợp lệ.
- **Đúng/sai:** giữ thẻ “Con đoán” bên cạnh “Con đo được”; đoán lệch được động viên, không chấm sai vì thiếu thước. Kết quả cuối phải đọc đúng từ thước và có thể sửa độc lập với thẻ đoán.
- **Phần cần làm:** nâng I3 thành state machine hai giai đoạn. Source hiện khóa lựa chọn ban đầu và nút xác nhận dùng lại đúng giá trị đó; chưa là luồng chọn kết quả đo khác sau kiểm chứng. Plan yêu cầu giải quyết ở runtime chung, không tuyên bố đã tái hiện bug.
- **Tài sản:** mẫu đơn vị, tấm che trượt và hai vùng nhãn riêng. Không đòi bé biết kích thước cm vật lý trên màn hình hoặc dùng pixels làm kiến thức.

### DL15 — Gấu Tuyết mở trạm ngắm mây

- **Bé thấy/làm:** Gấu cùng bé hoàn thành mười nhiệm vụ đã học. Mỗi lần đúng, một lá cờ được cắm vào mô hình đường lên đỉnh; đủ mười thì mở trạm ngắm mây. Progress dùng mười cờ riêng thành hai hàng phía trên cửa, các cờ cách nhau, số10 riêng bên trái; trạm đóng/mở đều giữ vùng riêng không bị cờ che. Khi đủ mười hiện lời chúc trạm đã mở. Không vẽ mười câu thành mười node map.
- **Đề xuất pool:** chọn 10 game khác nhau từ 11 trạm DL01–DL09, DL12, DL13, tăng dần difficulty. Mỗi nguồn phải compile thành đúng một nhiệm vụ trọn vẹn, published, đúng lớp/vùng, không boss/hidden/deleted. DL10/DL11 nhiều câu và DL14 hai giai đoạn không nằm pool mặc định.
- **Giữ gameplay:** mỗi vòng chạy đúng renderer con và dữ kiện nguồn, không đổi thành câu trắc nghiệm tĩnh hay cắt bỏ thao tác. Chốt ID/contentVersionId/seed theo childId/bossRun; source đổi giữa lượt theo proof/ticket và policy chung, không lấy revision mới âm thầm chấm câu cũ.
- **Đúng/sai/kết thúc:** sai động viên và giữ phần đã làm, đúng chờ feedback/hold rồi mới sang game con tiếp. Thiếu mười nguồn hợp lệ thì báo hữu hạn và cho quay lại, không lặp nguồn hoặc nhét game Rừng vào.
- **Tài sản:** canonical `boss_measurement_yeti` idle/blink/encourage/celebrate, progress cờ và action mở trạm; vỗ tay cần sheet hai frame thật mới giữ đúng identity.

## 5. Hình học đo và state/feedback chung

### 5.1 Một nguồn hình học cho vẽ, kéo, chấm và giải thích

Thước dùng `x0`, khoảng chia `unitPx`, miền `rulerMax`; đầu cuối vật là `x0 + length × unitPx` hoặc công thức tương ứng theo trục dọc. Chấm lấy dữ kiện logic; vẽ và snap lấy cùng geometry. Vùng nội dung sprite phải có endpoints/anchors, không dùng mép alpha/lá/dây/viền trang trí làm đầu đo. Resize thay cùng một transform của board; không thay tương quan thước/vật.

Thước Núi mới là thân gỗ kem–mint phù hợp xưởng len, có bản ngang/dọc cùng family, không in vạch/số. Thân thước AI là trang trí trống. Vạch, số và đơn vị dựng runtime bằng glyph/primitive Canvas chính xác; không dùng AI vẽ số hoặc một đoạn dây méo thành vạch chia. Với thanh thay độ dài, dùng body repeat/nine-slice hoặc family độ dài có cap cố định để không kéo bè thớ/đầu gỗ; NPC/cảnh luôn scale đều. Khi feedback nhấc vật, giữ overlay đo/kết quả đã xác nhận hoặc đợi bé nhìn xong trước di chuyển.

Không hiện sáng vạch đáp án, tổng số thanh hoặc tự đo thay bé trước khi chọn. Mốc 0 có thể là affordance của nhiệm vụ căn mốc khi phù hợp setting; hint hướng dẫn đáp án vẫn theo `autoHints` mặc định OFF.

### 5.2 Vòng chơi, thao tác và trạng thái

Game thường theo policy hai lượt hiện hành, nội dung lượt mới deterministic trong miền được authoring; DL10/DL11 giữ đủ ba thao tác trong mỗi lượt, không cắt thành ba game mới. Nếu miền hữu hạn đã hết, dùng fallback an toàn theo practice engine, không throw/crash hoặc chỉ đổi màu rồi coi là bài toán mới. Retry giữ đúng seed/revision và dữ kiện sai; practice không cấp thêm tiền/sao/unlock/quest.

Mọi màn có loading/error/retry hữu hạn → ready/input → thao tác → xác nhận/kết quả → feedback/hold → lượt tiếp/kết quả. Chỉ khóa input trong hành động hữu hạn; voice không là điều kiện bắt buộc cho unlock. Pause/resize/reduced motion/shutdown không làm thất lạc mảnh, nhân đôi vật hay gọi completion hai lần.

Chạm/kéo có phản hồi squash/stretch ngắn; magnet dưới 50px trong hệ tọa độ chuẩn được quy đổi đúng theo board, hitbox bù theo kích thước hiển thị tối thiểu 64×88. Thả sai rung dịu, không dấu X đỏ hoặc buzzer; giữ phần đúng. Reduced motion chốt cùng kết quả, giữ thời gian nhìn kết quả nhưng bỏ nhảy/sparkle/chuyển động thừa. Dọn tween/timer/audio/listener khi thoát.

Close theo safeX canonical, safeY110, hiển thị76×76 và hit≥80×80. Yêu cầu/loa/tùy chọn dùng component chuẩn; chữ trong lòng bảng thật, đo sau wrap/stroke/padding, không tự thu nhỏ toàn khối khi dài. Điện thoại landscape, portrait rotate-state giữ lượt; mọi vật/khay/thước cần cho một đáp án phải cùng thấy được.

## 6. Audit source: tái dùng gì, nâng cấp gì, tạo mới gì?

| Phần | Căn cứ source hiện có | Quyết định đề xuất |
|---|---|---|
| I1 đo cm | `phase3-games.ts`: length nguyên1–rulerMax, rulerMax5–20, objectAsset chỉ math_rope_segment. Scene thực vẽ phase3_measure_rod, căn rồi chọn số | Giữ schema/version cũ đọc được; thêm presentation/version rõ và mode đọc sẵn cho variation DL05. MN01 cắt là profile mới riêng, không gọi I1 hiện hành là đã có game cắt. Đồng bộ asset trường authoring với runtime, không thêm field không có tác dụng |
| I2 longest/shortest/application | Có 2–4 số đo khác nhau, chọn cực trị hoặc vật bằng target | Reuse luật cho DL08/13 và variation shortest DL09; nâng cảnh/geometry. MN03 tời giỏ là profile mới riêng. `application` chưa có chiếc cầu thực để coi là hoàn tất DL13 |
| I2 sort | Compiler tạo nhiều câu theo thứ tự; scene có slot và thanh đã đặt scale khác thanh ở khay | Nâng cùng geometry và thao tác cho DL10; không coi template sắp số/que hiện hành đã đạt mỹ thuật |
| I2 match | Một câu chọn vật đúng length | Cần mode ghép ba cặp DL11; không gọi option match hiện có là matching labels |
| I3 estimate | Lưu estimate rồi căn, xác nhận lại estimate; exact practice hiện biến thiên length | Nâng DL14: giữ dự đoán, chấm kết quả đọc sau đo; definition identity/range/generator theo state mới |
| So dài/cao; chọn căn thước; đơn vị lặp; nối đoạn | 03C là cân/so số lượng, 03D xếp số; I1–I3 chưa có các luật này | Thêm các mode đo nhìn thấy trong Tạo/Sửa/OCR, compiler và shared renderer; không gắn dữ liệu độ dài vào game đếm rồi đổi prompt |
| Admin/map | Authored region hiện gồm Sông/City; mapImplemented, runtime release, predecessor, client snapshot/campaign có phạm vi vùng riêng | Mở rộng đầy đủ nguồn chung cho Núi; không chỉ add landmark/config rồi bỏ quyền chấm/cache/boss hoặc hardcode nhánh ẩn |
| Celebration | Có tên Núi và boss metadata, chưa resolver clap Gấu Tuyết | Thêm canonical clap thật và resolver, giữ cùng modal/flag childId và CTA overview |

Đây là đối chiếu khả năng source để thiết kế, không là kết quả playtest hoặc khẳng định trạng thái bản nháp Admin. I1/I2/I3 cũ và game bốn đảo đang chạy phải giữ tương thích; extension có version opt-in, default rõ và extract/roundtrip/preserve metadata đầy đủ.

### 6.1 Contract thiết kế cho bốn mẫu Admin mới

Cả bốn đăng ký profile/mode mới dưới họ `measure_length` với opt-in `mountainVersion:1` dự kiến; giữ I1/I2/I3 và immutable payload cũ nguyên nghĩa. Schema cuối phải chốt trong mechanic owner khi triển khai, không coi tên trường dự kiến là API đã hỗ trợ. Default, Tạo/Sửa/OCR, compiler/validator, generator/exact-space, gallery, preview/boss/client phải cùng contract. Mỗi dòng có một kết quả nhiệm vụ cuối; các thao tác trước đó là state trong lượt.

| Mẫu | Default và field nhìn thấy trong Admin | Validator/chấm | Replay và proof |
|---|---|---|---|
| MN01 / ribbon_cut | target6, total10, rulerMax10; chọn range target3–8, chất liệu ruy-băng allowlist; không input freeform asset | Mốc cắt nguyên0–total, marker đúng target; phần cắt+phần dư=total, bảo toàn geometry. Một response vị trí cắt | Đổi target/total trong range hợp lệ, dư≥1; pinned target/revision. Biến thể read_label riêng giữ luật cũ, không lẫn chấm cắt |
| MN02 / unit_path | span4 đơn vị, 4viên bằng nhau, range3–6; số viên khay và loại unit | Identity mỗi viên, coverage toàn span không gap/overlap, đủ viên mới trả lời số đơn vị; số chọn phải bằng số vật đã đặt | Đổi span/count cùng unit chuẩn; không đổi kích thước từng viên, không nhân bản. Lưu placedIDs/answer khi resume; compiler giữ một kết quả cuối |
| MN03 / basket_winch | targetLength6, bắt đầu3, rulerMax10, step1; range đích3–8, asset basket/ledge allowlist; vị trí hiên derive từ target và offset giỏ | Dây từ anchor tới hook, offset giỏ tách khỏi length; hiên ở anchor+target×unitPx+hookToBottomPx, đáy giỏ tới hiên và selectedLength=target. Bound thu/thả; chưa commit không chấm | Đổi target và start sao cách≤3; không đổi chiều dài ngẫu nhiên gây giỏ ngoài viewport. Một response độ dài dây được xác nhận |
| MN04 / two_span_bridge | span5, đoạn2/3/4, phải chọn2; tổng4–10, asset plank allowlist | Đúng hai ID khác nhau, sum=span, endpoints liên tục; đúng một cặp không thứ tự, chấp nhận hai thứ tự lắp. Response chuẩn hóa cặp ID, không chấm tổng bỏ qua chọn sai đoạn | Sinh bộ ba có đúng một cặp hợp lệ, cùng scale/kiểu; solver hữu hạn trước compile. Không nhân đôi một đoạn, không thay ID/revision giữa boss |

Form phải giới thiệu rõ “trò mới của Núi” cùng hình/default và thao tác; OCR review chọn đúng mode khi dữ kiện đủ, thiếu target/unit/span thì hỏi bổ sung trên form thay tự bịa. MN01–MN04 có thể compile một câu trọn vẹn nên nằm pool DL15 khi đã có proof/parser tương ứng; nếu adapter chưa hỗ trợ hoặc compiler ra nhiều câu thì chưa được đưa vào boss, không cắt phần gameplay để ép đạt pool.

Các task có kéo/lắp nhiều vật vẫn giữ work state khi resize/pause, sai không mất phần đúng và feedback có deadline. Hồi quy bắt buộc giữ I1/I2/I3, source Rừng/Làng/Sông/City, form extract/preserve và normal/practice/preview/boss. Plan không tuyên bố đã implement/compiler/test những mode này.

## 7. Kiểm kê art và âm thanh theo consumer

| Family/tài sản | Tái dùng hoặc phần thiếu | Consumer và tiêu chí review |
|---|---|---|
| Landmark `island_measurement_mountain` | Reuse landmark Núi Phase1; kiểm key/preload thực trước triển khai | Overview màu/xám/mây, không regenerate identity chỉ vì đảo được mở |
| Node, wooden_sign, Close, loa, bảng đề/kết quả | Reuse canonical shared | Tất cả map/game/preview; không icon HTML/SVG trong Canvas |
| Avatar/Nene | Nạp theo childId/chosenAvatarId, cùng actions hiện có | Map, mọi trò, boss, Victory; không hardcode Bé Bo |
| `npc_mountain_goat`, `npc_mountain_alpaca` | Có canonical PNG/model/sidecar; front pose chưa thay action cầm/đặt/bước | DL01–14; thêm action còn thiếu, bàn tay và đạo cụ không xuyên nhau |
| `boss_measurement_yeti` | Có sheet bốn pose; thiếu clap riêng trong resolver hiện hành | DL15/Victory; open/closed thật cùng anchor/baseline; không giả vỗ tay bằng nhún sprite |
| `phase3_ruler_body` | Thân gỗ trống đã có, content frame trong registry; giữ consumer legacy | Bộ Núi dùng thước mới kem–mint ngang/dọc cùng family xưởng len; không ép thay palette bằng tint thước cũ. Chỉ giữ bản cũ trong variation nếu review chứng minh fit |
| `phase3_measure_rod` | Que gỗ đã có, giữ vai trò/consumer legacy | Tạo family ván/thanh Núi có cap/body/anchor đúng bệ, khay và bàn; không kéo méo que cũ thành ruy-băng, đường lát hoặc cầu. Cùng context reuse bộ Núi mới |
| Nền đường núi | Chưa có preset/path production Núi trong nguồn được audit | Tạo độc lập seamless nguyên hướng, ground band đủ node/hop, 2–3 panel; không crop mockup |
| Nền gameplay | Thiết kế mới ba cảnh xưởng len, vườn/hiên, suối núi; không dùng map panorama cho mọi trò | Dùng chung trong nhóm cùng context, foreground tách layer; màu dịu, vùng bài sáng rõ và ít chi tiết cạnh thước |
| Dây cờ, cột/cờ, bệ cầu, ván/cap, unit bar, nhãn/khay | Bộ props Núi đồng bộ mới theo §7.1; registry audit theo fit, không theo có file cùng tên | DL01–14; cùng perspective/scale, alpha sạch, không chữ/vạch số/ổ khóa in sẵn; không giữ vật cũ sai context vì tiện |
| Progress cờ và trạm ngắm mây | Art thiếu của boss; tận dụng cờ canonical chỉ khi vừa vai trò | Cắm từng cờ sau feedback, cuối mở trạm; giới hạn FX nhẹ |
| Âm thanh | Reuse pop/chime/material wood, vỗ tay/lấp lánh chung; lời Việt theo nhiệm vụ | Mute/effects/pause/thoát; không voice chồng câu; 3s idle chỉ khi autoHints bật |

Asset hiện có là ứng viên reuse, không tự chứng nhận alpha/context/Founder QA. Kiểm shared registry và `apps/game/public/assets/phase1/` trước từng gap; đường `assets/phase1/` ở root không phải kho tồn tại hiện tại. Mockup chỉ bố cục/style; tuyệt đối không cắt pixel làm runtime. Tất cả art Chibi Storybook matte, viền `#5C3D2E`, đáng yêu và rõ thao tác. Khi Founder chốt replacement, cập nhật consumers/registry/prompt và xử lý version cũ theo workflow; không tự xóa file gốc đang có consumer lịch sử.

### 7.1 Bộ asset riêng của Núi — danh sách sản xuất theo màn

**Art direction:** sườn núi cỏ xanh mint, tuyết kem xa, gỗ mật ong, đồ vải đào/tím nhạt và nơ Alpaca; matte, viền nâu `#5C3D2E`. Thế giới ấm và gần gũi, không lạnh/xám hoặc chi chít đá nhọn. Vật tương tác lớn, silhouette dễ đọc, một điểm nhìn chính; đồ trang trí nằm ngoài khoảng đo, vùng chữ và đường kéo. Đây là bộ mới có chủ đích theo vai trò/thao tác, không thay mọi UI/nhân vật đã chuẩn.

| Asset/family ID dự kiến | Nội dung mới và states/layers cần có | Consumer / lý do tạo |
|---|---|---|
| mountain_path_tile | Nền ngang seamless nguyên hướng, sky/far/mid/ground phân lớp theo nhu cầu; ground band trạm rõ | Map Núi; City/Sông không cùng địa hình |
| mountain_workshop_bg | Xưởng len ngoài trời, vùng giữa trống; bàn/xe/actor/UI là asset rời, không bake vào nền | MN01, DL01/03/04/05/11; bối cảnh vải và thước thay rừng chung |
| mountain_garden_bg | Vườn hoa và hiên thấp, mặt sàn/neo tời rõ; không có giỏ hoặc NPC dính nền | MN02/MN03, DL02/06/07/08/09/10 |
| mountain_stream_bg | Suối nông, hai bờ thấp, khe cầu trống; foreground bờ riêng nếu che vật | MN04, DL12/13; không dùng cầu hoàn chỉnh trong background |
| mountain_ruler_horizontal / mountain_ruler_vertical | Thân thước kem–mint, vùng chia vạch/ghi số trống, anchors start/end và content rect | Đo/cắt/tời/ghép; cần fit xưởng và thước dọc, giữ graduation runtime chính xác |
| mountain_worktable / mountain_cut_board / mountain_cut_clip | Bàn xưởng có lớp mặt/mép trước, bộ giữ dải và clamp chọn vạch rời; điểm cắt rõ, không in số | DL01 dùng bàn chưa có bộ cắt; MN01 thêm kẹp theo màn, kéo kẹp là thao tác mới |
| mountain_ribbon | Cuộn, dải body repeat, đầu cap, phần dư, mảnh đã cắt; cùng chất liệu và width | MN01, DL05/08/14; không biến thanh gỗ thành vải bằng tint/stretch |
| mountain_safe_scissors / mountain_bow | Kéo bo tròn open/closed cùng pivot; nơ tách khỏi dải để feedback thắt | MN01; animation hành động thật và sản phẩm bé tạo |
| mountain_unit_tile / mountain_unit_tray | Viên lát gỗ có dấu bàn chân nhỏ, cùng chiều dài; khay có lòng, empty/placed state | MN02, DL06/07; unit đo rõ và đặt đúng endpoints |
| mountain_ground_anchors / mountain_edge_flowers | Bệ/đầu đường/lớp mép, hoa ngủ/nở tách riêng không che chân | MN02/MN04; đầu-cuối liên tục, Alpaca bước không xuyên nền |
| mountain_winch | Thân tời, trục/drum, handle rời, pivot cố định; texture quay có nghĩa | MN03; không lấy cần cẩu City làm tời đo |
| mountain_measure_rope | Segment repeat và đầu neo/hook rời, chỉ đổi phần dây theo length | MN03; dây liên tục từ trục tới giỏ, không kéo méo nút/đầu dây |
| mountain_berry_basket / mountain_ledge | Giỏ lưng–lòng–vành/tay cầm, dâu trong lòng, hiên có support plane; content hook/bottom anchors | MN03; nhận giỏ và đo tới đáy hữu hiệu, không hở layer hoặc rơi xuyên vành |
| mountain_plank / mountain_bridge_joint | Ván body/cap/endpoints, chốt nối open/closed và ray đặt riêng; family cùng bề dày | MN04, DL01/04/10/11/12/13; phải ráp được đoạn thật, không cầu flatten sẵn |
| mountain_wool_cart | Xe thân/bánh/giá đỡ và lớp trước rời; DL01 nhận ván giữ tỉ lệ, MN04 thêm cargo len đúng thùng | DL01/MN04 feedback sau chấm; xe phù hợp xưởng len, độ dài ván và mặt cầu |
| mountain_pole / mountain_flag / mountain_label_tray | Cột chân/đỉnh, cờ/nhãn trống và khay có content rect | DL02/08/09-shortest, boss progress; không lấy biển/nút UI phóng thành đồ vật |
| npc_mountain_goat_actions | Đặt ván/chào/bước4–6frame thật cùng baseline/identity canonical | MN02/MN04/DL13; chuyển động có tiếp đất, không rung pose tĩnh giả walk |
| npc_mountain_alpaca_actions | Đỡ/đặt ván DL01; giữ dải/thắt nơ/đỡ giỏ/nhận đồ cho consumer sau, cùng model v2 | DL01/MN01/MN03/DL05/11; action đúng đạo cụ, không đổi mặt/khăn/identity |
| boss_measurement_yeti_clap / mountain_summit_station | Gấu vỗ tay open/closed cùng anchor; trạm ngắm mây/cổng mở và10cờ tách layer | DL15/Victory; boss identity giữ, kết thúc riêng của Núi |

Bảng là inventory consumer toàn đảo, không xác nhận mọi ID/action đã có file. Canonical family của DL01 theo [contract riêng](measurement-mountain-dl01-contract.md#5-asset-cần-làm-cho-đúng-cảnh); các consumer sau vẫn kiểm gap từng màn. Trước generation kiểm file/registry/prompt/model; bộ mới chỉ trùng vai trò với đồ cũ không phải lý do cấm tạo. Nếu tìm được exact asset cùng context/perspective/geometry thì reuse đúng canonical key và ghi rõ; nếu không fit thì generate mới như danh sách, không dùng placeholder cũ rồi gọi là đạt mỹ thuật.

Mỗi job art phải có subject riêng, style Chibi, perspective/layer, resolution/anchor và negative prompt; số/vạch/đáp án không in vào PNG. Sidecar ghi cut/pivot/content/endpoints và dùng chung family. Kiểm cả union biến thể replay, full/cut/placed/received states và cold preload; không chỉ default đẹp. Alpha sạch, phần dư/giỏ/cầu không crop từ mockup. Làm theo màn: MN01 dựng đủ bộ cắt→review/code, rồi MN02 bộ lát, MN03 bộ tời, MN04 bộ cầu, không generate tất cả bảng trước khi code màn đầu.

### 7.2 Review độ dễ hiểu và thu hút của bốn trò

Founder cần nhìn thấy ngay “đồ nào bé chạm”, “bé làm để giúp ai” và “thành công thì cảnh thay đổi gì” trên mỗi màn. Trước hết xem bản ít đồ: MN01 một dải/kẹp, MN02 một lối/khay, MN03 một tời/giỏ/hiên, MN04 ba ván/một khoảng cầu. Không đặt cả NPC, bảng to, sáu đồ trang trí và ba loại đơn vị vào vùng giải toán.

Lời hướng dẫn ngắn, có loa; mắt nhìn không phải chạy giữa các page. Mặc định một nhiệm vụ mỗi vòng, thao tác sai sửa nhẹ, kết quả dễ thấy và animation hữu hạn. Đánh giá trên mobile thật: cỡ thước/vạch/cần bấm, mép vật/cổ tay NPC/layer nhận đồ, contrast và chữ trong khung; source/checks không chứng minh bé đã hiểu hoặc mỹ thuật đã nghiệm thu.

## 8. Admin-first, gallery và phát hành

### 8.1 Mỗi mẫu phải soạn, sửa và nhìn được trong Admin

Người quản trị chọn Lớp1 → Núi → mẫu trò; form cho thấy task/mode, vật/đạo cụ allowlist, trục, đơn vị, số đo/range, số vật, độ khó, hai lượt/campaign và default đúng mẫu. Chỉ hiện các field có ý nghĩa với mode. OCR đưa về review cùng form/compiler, không tự suy số đo từ phối cảnh hoặc đánh dấu SGK verified.

Lưu tạo immutable revision và liên kết bộ authoring; saved preview dùng chính revision đó, draft preview dùng cùng runtime client. Preview không ghi tiến độ/thưởng/cờ reveal. Dữ kiện/luật đổi thì tạo revision mới, giữ lịch sử; visual runtime đổi thì áp dụng preview/client chung và invalidate gallery. Không sửa immutable v1 tại chỗ hoặc tạo catalog nguồn độc lập phía game.

Vùng inactive vẫn có thể soạn draft theo cơ chế chung. Khi đủ gate, dùng editor map chung `/maps/1/measurement_mountain` dự kiến; route/link/sidebar/list/detail/back/API phải được nối đầy đủ, chưa coi URL dự kiến là màn đã có. Publication giữ role/auth/CAS/compiler/boss và release-control; một action chính theo orchestration hiện hành, không bắt Founder enable vùng rồi lặp vòng review trên chính trang đó.

### 8.2 Ảnh thư viện và hậu kiểm dữ liệu

Mẫu mới phải hiện trong thư viện chọn được với default tương ứng. Card chỉ tải WebP đã lưu; mount/cuộn/modal không tự capture. Dùng batch/resume hoặc **Thử lại ảnh** chủ động đúng card; worker tự upload, server confirm, reload index/counter và notification ngoài modal. Fingerprint live chứa visual revision/blueprint; giữ current+backup/retention đúng contract, không xóa ảnh cũ chỉ để giấu thiếu/lỗi thời.

Khi thêm art/default/scene chạy `pnpm check:template-gallery` theo phạm vi đã cho phép. Ảnh gameplay thật và server confirm cần được kiểm trong lượt triển khai được cấp quyền; không dùng mockup, snapshot tự vẽ hoặc test storage mock làm bằng chứng đã có ảnh live.

### 8.3 Map publish và quyền bé

Trước release kiểm live database/API: đúng published placements và immutable revisions Founder đã test, đúng một boss cuối, ít nhất mười nguồn hợp lệ cho pool; game bỏ/ẩn không tự phục hồi. Publish game không tự chứng minh map ready. Sau publish map kiểm `region-map`, `map-availability`, catalog và API chấm/complete nhận đúng vùng/revision. Đảo phát hành chưa đồng nghĩa mọi bé được mở; quyền chung/progression vẫn kiểm server theo childId.

Offline chỉ dùng snapshot từng tải từ Admin publish có provenance/version; authoritative empty/closed được tôn trọng. Deploy PROD là bước riêng, không suy API local hoặc Founder publish local thành đã deploy.

## 9. Thứ tự thực hiện và các gate review

| Gate | Công việc cụ thể | Kết quả Founder nhận |
|---|---|---|
| G0 — Duyệt thiết kế | Chốt15trạm, bốn trò mới MN01–MN04, các variation nhập môn, art riêng/câu chuyện/boss | Plan này đủ rõ để góp ý; giữ quyết định bốn đảo trước |
| G1 — Map | Inventory, storyboard mở đảo/overview/path; mockup review; tạo gap nền; code editor dùng runtime chung | Một đường núi có node chuẩn; fixture chỉ là bố cục minh họa gắn nhãn, không publish như dữ liệu thật |
| G2 — Màn đầu | Hoàn thiện mode/default/form/compiler/replay DL01, tạo đúng gap art; lưu draft Admin và preview | Một trò review được đầy đủ, ID/revision thật và chỗ sửa rõ |
| G3 — Từng trò tiếp | DL02→DL14, gồm bốn vertical slice MN01–MN04: asset/action riêng → review → code/compiler/replay → lưu Admin → Founder manual xem/sửa/accept | Mỗi màn đạt rồi mới chuyển màn; không generate toàn bộ art trước code |
| G4 — Boss/kết quả | Nguồn published đủ điều kiện; Gấu/10cờ/clap; coordinator/proof/retry/Victory/celebration | Boss đủ mười vòng đã học; popup lần đầu về overview, không thưởng trùng |
| G5 — Phát hành Núi | Founder duyệt/publish game và map theo phạm vi; nối snapshot/API/access; gallery/server confirm | Một đảo xuyên suốt overview→path→game→boss→thưởng→overview với evidence thực |
| G6 — Đảo cuối/3.F | Lập plan Lâu Đài Thời Gian, sau đó QA tích hợp sáu đảo | Giữ QA/handoff còn lại của bốn đảo trước, không gọi Phase3 xong khi mới mở Núi |

Chỉ đạo gom nháp HK01–HK19 là ngoại lệ có phạm vi Thành phố; mặc định Núi vẫn gate từng màn. Nếu Founder chọn review bộ nháp cùng lượt, cần xác nhận cách bàn giao đó cho Núi rồi điều chỉnh gate, không tự coi quyền trước áp dụng đảo mới. Duyệt plan không tự là quyền browser, debug, publish hoặc deploy.

### Bộ điều kiện nghiệm thu của đảo

- **Bản sắc/game mới:** đủ bốn mẫu MN01–MN04 có nhiệm vụ và state mới theo bảng §4/§6.1; nhìn được trong Admin, không đổi skin I1/I2 rồi gọi là xong. Art props/action đúng bối cảnh theo §7.1; số trạm có thể điều chỉnh nhưng không bỏ toàn bộ game mới.
- **Nội dung:** từng trò đúng toán/đơn vị/đáp án, dữ kiện hiện đủ, không bị gợi sẵn; số đo khớp endpoint thực và đáp án duy nhất khi yêu cầu.
- **Admin:** default/Tạo/Sửa/OCR/compiler/validator/extract/immutable revision/placement/draft và saved preview cùng runtime; reload không mất liên kết hoặc tạo trùng.
- **Map/cache:** cùng style/node/extent; tuyến rỗng/ngắn/dài, refresh/reorder/resize, network fail/empty/closed, fade/deadline/epoch và child switch đều có đường phục hồi hữu hạn.
- **Replay/boss:** seed đúng revision, finite exact space và fallback an toàn; boss10nguồn khác nhau, tiếp tục/reload/chuyển vòng, proof/scoring và không cấp thưởng vòng thường.
- **Art/game feel:** fit đúng context/layer, cầm/đưa đồ hợp lý, text không đè ảnh, sound/voice/mute/reduced motion; desktop và mobile đọc/thao tác được ở kích thước thật.
- **Celebration:** Gấu clap thật, đúng childId+grade+region/firstCompletion; không ở preview/retry/practice/replay và không reset do revision; CTA về overview.
- **Gallery:** invalidation đúng, default screenshot gameplay thật lưu server và counter xác nhận; phần chưa có bằng chứng vẫn ghi pending.
- **Hồi quy:** giữ payload, avatar/save/reward/history và hành vi bốn đảo trước; checks chỉ chứng minh phần tương ứng, không thay Founder Canvas QA.

## 10. Các lựa chọn Founder cần chốt

1. **Quy mô:** đề xuất giữ15trạm, thay default DL05/07/09/12 bằng bốn trò mới để đa dạng mà không kéo dài tuyến. Có thể thêm/bớt khi review nhưng phải giữ mini game mới và nét riêng đã yêu cầu; phương án18/variation cũ giữ ở §11. Không sửa catalog bốn đảo trước trong task này.
2. **Mức độ vừa sức:** MN01 cắt một đoạn, MN02 lát3–6viên, MN03 thả/thu từng nấc, MN04 chọn hai trong ba đoạn. Đề xuất giữ cả bốn làm trọng tâm đảo; nếu cần gói đầu gọn thì có thể hoãn DL14 ước lượng, giữ nguyên nguyên tắc không chấm sai dự đoán. Founder góp ý độ dễ/hấp dẫn và hình dáng props; không cần duyệt lại yêu cầu bắt buộc phải có trò mới hoặc được tạo asset phù hợp.
3. **Cách bàn giao:** mặc định map→màn đầu→từng trò theo gate; nếu muốn như Thành phố, Founder có thể chọn hoàn thiện cả bộ draft Admin rồi manual review cùng lượt. Dù chọn cách nào vẫn giữ asset review và không tự publish trước nghiệm thu.

Không hỏi lại Chibi, character continuity, Admin-first, node/path chuẩn, quyền chung hoặc gallery — đó là quyết định đã chốt.

## 11. Đối chiếu đủ 18 ý tưởng trước, giữ khả năng truy vết

Nguồn: [plan mở rộng, mục Đảo5](founder-review-plan-2026-10-03.md#đảo-5--đỉnh-núi-đo-lường-18-placement-đề-xuất). Bảng này đề xuất cách gộp, không xóa/thay nội dung bản trước và chưa là thay đổi scope đã duyệt.

| Mục cũ | Ý tưởng giữ lại | Vị trí trong đề xuất mới / lý do |
|---:|---|---|
| 1 | So hai vật chung đầu | DL01 |
| 2 | So chiều cao | DL02; dùng cột thay scale NPC để tránh sai hình học |
| 3 | Đo bằng gang tay/đơn vị không chuẩn | DL06/07; đề xuất thanh đo bằng nhau thay gang tay vẽ khó xác định endpoints, Founder chốt |
| 4 | Nhận mốc0/cách đặt thước | DL03; chọn cách đặt đúng, có tương phản sai rõ |
| 5 | Căn vật0 rồi đọc | DL04 |
| 6 | Đọc vật đã căn | Variation read_label DL05 được giữ; default DL05 mở rộng sang MN01 cắt đúng số đo |
| 7 | So số đo | DL08/09, không reuse cân số lượng nguyên trạng |
| 8 | Ghép hai đoạn | DL12: giữ join_read nhập môn, default MN04 chọn cặp trong ba đoạn, tổng≤10 |
| 9 | Ước lượng rồi đo | DL14 |
| 10 | Sắp3–5 vật | DL10 với ba vật; không làm nhỏ đồ để nhét năm |
| 11 | Ước lượng tình huống khác | Gộp DL14; giữ như variation sau này, không thêm trạm cùng luật chỉ đổi nền |
| 12 | Đặt đầu vật0 rồi đọc | Gộp DL04; biến thể số/đạo cụ trong miền hợp lệ |
| 13 | Đọc thẻ cm | Variation read_label DL05 và nhiệm vụ đọc ở DL04/11/14; không cần trạm lặp riêng |
| 14 | Dài nhất/ngắn nhất trong ba vật | DL08 + variation shortest DL09; default DL09 là MN03 tời giỏ |
| 15 | Ghép từng nhãn số đo | DL11, matching thật khác I2 match hiện có |
| 16 | Sắpba vật theo số đo | DL10 |
| 17 | Chọn ước lượng rồi mở thước | DL14, tách dự đoán và kết quả kiểm chứng |
| 18 | Boss10câu | DL15, dùng mười nguồn atomic đã publish và renderer thật |

DL07 nâng ý tưởng đơn vị lặp thành MN02 lát đường có thao tác/coverage và action Dê; bản khay thanh cũ vẫn giữ dưới DL07. DL05 mở thành MN01 cắt, DL09 chuyển default sang MN03 tời giỏ, DL12 mở thành MN04 chọn/lắp hai đoạn; tất cả variation tiền thân vẫn được giữ dưới đúng mục. DL07 là phiên bản tự thao tác của ý tưởng đơn vị lặp; DL13 là tình huống ứng dụng “ván vừa cầu”, phát triển nhóm chọn vật đúng độ dài trong bảy công thức Núi của plan cũ. Nếu giữ18, ba trạm bổ sung phải có yêu cầu khác thật sự và Founder duyệt; không mặc định khôi phục các mục lặp chỉ để đủ số.

## 12. Nguồn chuẩn để triển khai sau review

- [Lộ trình Phase3](implementation-plan.md), [shared workflow](../shared-asset-screen-workflow.md), [flow màn](../../FULL_SCREEN_FLOW.md).
- [Mechanic](mechanic-contracts.md), [Admin](content-admin-integration.md), [gallery](admin-game-gallery.md), [practice](../../architecture/universal-practice-engine.md).
- [Cast canonical](npc-island-cast.md), [celebration](island-clear-celebration.md), [map City](shape-city-map-contract.md), [delivery Sông](subtraction-river-delivery.md).
- Source đối chiếu: `packages/shared-types/src/phase3-games.ts`, `practice-space.ts`, `region-map.ts`, `region-map-presets.ts`; `apps/game/src/scenes/Phase3GamesScene.ts`, `WorldMapScene.ts`, `ForestBossRunScene.ts`; `apps/game/src/ui/pathNode.ts`, `pathTrailStyle.ts`; `apps/web/src/components/admin/phase3-fields.tsx`, `region-map-editor.tsx`; `apps/web/src/lib/map-management.ts`, `published-region-map.ts`, `region-map-publication.ts`, `extreme-campaign.ts`.

Các owner/prompt/manifest/FULL_SCREEN_FLOW và screen inventory sẽ được cập nhật theo quyết định thiết kế khi triển khai, bao gồm bốn screen-state mới MN01–MN04 trong host03I và profile/mode nhìn thấy trong Admin; không tự đánh dấu template/asset chưa làm là accepted chỉ vì có bản plan.
