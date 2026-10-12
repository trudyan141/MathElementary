# Lâu Đài Thời Gian — Kế hoạch đảo cuối của Phase 3

Bản tiếng Việt để Founder đọc và góp ý theo mã trạm/heading. Môi trường hiện tại không có công cụ Antigravity Interactive Artifact Plan native; đây là tài liệu review trong workspace, không phải artifact native. Các lựa chọn bên dưới là đề xuất cần chốt trước phần triển khai phụ thuộc. Trạng thái, lần duyệt, ID/revision/placement thật và kết quả kiểm chỉ ghi ở [nhật ký Lâu Đài](../../CHANGELOG.md#time-castle-plan-2026-10-11).

Nguồn đối chiếu: [lộ trình Phase 3](implementation-plan.md), [18 ý tưởng Thời Gian trước đây](founder-review-plan-2026-10-03.md#đảo-6--lâu-đài-thời-gian-18-placement-đề-xuất), [plan Núi](measurement-mountain-founder-review-2026-10-09.md), [Admin integration](content-admin-integration.md), [mechanic contracts](mechanic-contracts.md), [cast canonical](npc-island-cast.md), [shared workflow](../shared-asset-screen-workflow.md) và [celebration](island-clear-celebration.md). Giữ quyết định/asset/game đã được duyệt của năm đảo trước.

## 1. Mục tiêu và quy mô đề xuất

Bé bước vào lâu đài pastel, giúp **Cú Thông Thái** sửa đồng hồ và **Rùa Nhỏ** sắp ngày đi chơi, rồi cùng **Rồng Thời Gian** khôi phục tháp chuông. Mỗi trò có một việc dễ nhìn, làm bằng chạm/kéo và được thấy kết quả trong cảnh. Không cần làm nhanh, không đếm ngược gây áp lực, không phụ thuộc ngày giờ thật trên thiết bị.

Đề xuất **13 trạm: 12 thường + 1 boss**. Có hai họ trò mới thực sự, đặt xen kẽ với đọc giờ/thứ để tránh một chuỗi chỉ bấm đáp án. Số này là quy mô thiết kế, không phải catalog hiện có hay giới hạn Admin. Boss là một placement chọn **10 game nguồn khác nhau** đã publish trong đảo, giữ toàn bộ câu của từng nguồn theo cơ chế `published_region`; không nhầm với review legacy đúng 10 câu đơn.

Phạm vi kiến thức:

- Giờ đúng 1–12; nhận kim giờ ngắn, kim phút dài; khi hoàn thành kim phút ở 12. Không đưa giờ rưỡi/phút lẻ/24 giờ vào tuyến này.
- Thứ hai đến chủ nhật; trước/sau một ngày, hôm qua/hôm nay/ngày mai; có trường hợp chủ nhật ↔ thứ hai.
- Đọc một đoạn lịch được cho sẵn, ghép số ngày với thứ. Không tính số ngày giữa hai mốc, không qua tháng/năm, không dùng “thứ ba của tuần thứ tư” làm default.
- Ghép giờ và thứ đã học trong một tình huống ngắn. Ngữ cảnh sinh hoạt là dữ kiện của đề, không ép mọi bé ăn/ngủ vào một giờ duy nhất.
- SGK là tham chiếu tùy chọn. Nếu khai báo nguồn thì chỉ ghi Kết nối tri thức/bài/trang/verified sau khi đối chiếu thật; không chặn publish vì thiếu mapping.

## 2. Kế thừa từ năm đảo và phần làm mới

| Căn cứ đã có | Lâu Đài giữ và sử dụng | Phần cần bổ sung / điều kiện hoàn thành |
|---|---|---|
| Rừng/Làng: avatar, Nene, node và thao tác vào trạm | Đúng `chosenAvatarId`, UI canonical; bấm node → hop → gameplay | Không gắn NPC thay avatar. Quay lại đúng path/hồ sơ, giữ hai lượt theo campaign |
| Sông/City/Núi: authored map và snapshot chung | Map Admin, immutable revisions, prefetch/revalidate; node/path/bounds chung | Đăng ký `time_castle` đủ backend/API/cache/overview/path/preview; prerequisite Núi theo policy chung, không toggle riêng |
| Núi: cơ chế tương tác đi cùng dữ kiện thật | Vật lớn, vùng chạm theo hình thực, kết quả có diễn tiến | Kim xoay đúng pivot; vai trò hai kim độc lập; thẻ lịch ở đúng slot sau resize/pause |
| Thành phố/Núi: nhân vật nhận đồ cần action đúng bối cảnh | Cast canonical, tỉ lệ/perspective/layer hợp cảnh | Cú sửa đồng hồ và Rùa nhận lịch cần action mới nếu pose đứng hiện có không làm được; không giả action bằng rung sprite |
| Boss ba đảo gần nhất | Pool nguồn publish cùng đảo, pin revision, continuation/retry/proof chung | Rồng và tháp chuông riêng; đủ 10 nguồn, không lấy game đảo khác hoặc tự lấp bằng đề source |
| Gallery hiện hành | Mẫu công khai, default rõ; ảnh Canvas thật lưu WebP backend | Visual/default/art đổi phải invalidate cùng lượt; batch/Thử lại ảnh chờ server confirm, không capture khi mở modal |

### 2.1 Đối chiếu source trước khi chọn trò mới

`packages/shared-types/src/phase3-games.ts` có J1 đọc giờ, J2 đặt kim giờ, J3 chọn đồng hồ cho hoạt động; K1 dải tuần, K2 tra lịch, K3 hôm qua/ngày mai. `Phase3GamesScene.clock()` và `dial()` hiện dựng sẵn hai kim, kim phút cố định, mode set chỉ đổi kim giờ. `calendar()` hiện chọn/thả một thứ vào ô, tra lịch hoặc trả lời mốc tương đối; chưa có bảng lịch hẹn với hai nhân vật và trạng thái đặt đồng thời.

Các mẫu đó là nền để reuse, không là bằng chứng art/input/mobile hay instance Lâu Đài đã nghiệm thu. K1 sort hiện xử lý từng slot và mobile chia thẻ; không được gọi nó là bố cục ba thẻ lớn cùng màn nếu chưa nâng cấp. K2 hiện có nhánh lịch tháng/mobile chuyển tuần; tuyến đề xuất dùng đoạn lịch ngắn cần opt-in, không âm thầm sửa K2 cũ.

### 2.2 Hai mini game mới phải thấy trong Admin

| Họ trò mới | Trạm | Bé làm gì khác trò đã có | Vì sao vừa sức / vui | Art và feedback riêng |
|---|---|---|---|---|
| **TC-N1 — Lắp đồng hồ cho Cú** | TG02 | Lắp kim dài/ngắn từ khay lên trục; tự đặt hướng hai kim, rồi xác nhận cả chiếc đồng hồ. J2 hiện chỉ xoay kim giờ trên đồng hồ đã lắp | Chỉ hai mảnh, một mặt số; đề giờ đúng và hai kim dễ phân biệt, không học phút lẻ | Bàn sửa đồng hồ, kim rời/trục/khe nhận, action Cú lắp/nhận; khi đúng Cú đóng chốt, đồng hồ đứng đúng giờ và chuông rung |
| **TC-N2 — Lịch hẹn hai bạn** | TG10–TG11 | Đặt hai thẻ Cú/Rùa vào các ngày trên cùng bảng; di chuyển/đổi chỗ trước khi xác nhận; chấm cả lịch hẹn và giữ phần đã đúng | Chỉ hai bạn và ba ngày nhìn thấy cùng lúc. TG10 hai ngày được nói rõ; TG11 một mốc và quan hệ ngày mai đã luyện | Bảng hẹn ba ngày, thẻ chân dung, sân gặp mặt, action nhận/đến hẹn; sau đúng hai bạn xuất hiện lần lượt theo lịch bé vừa xếp |

TG11 là biến thể của TC-N2, **không tính thành trò mới thứ ba**. Không gọi thay background/đổi số của J/K là đáp ứng luật trò mới. Hai mẫu mới phải có mode/default/config Tạo–Sửa/OCR review, compiler/validator, replay và preview chung với client; không làm nhánh source ẩn.

## 3. Bản đồ và hành trình vào đảo

### 3.1 Overview → path → trò → về path

Giữ landmark `island_time_castle` hiện có. Khi đảo đủ release/published và bé đủ progression hoặc Vượt cấp chung, mây tản/khóa gỡ, tháp hiện màu; kim trang trí quay một nhịp rồi dừng. Cảnh trang trí không biểu diễn đáp án của trò sắp vào. Cổng mở khi bé chọn đảo, overview fade rồi path hiện; avatar đứng ở trạm thích hợp của hồ sơ.

Prerequisite đề xuất là hoàn thành boss Núi, đối chiếu và nối vào `MAP_PREDECESSORS`/policy server chung khi triển khai. Vượt cấp hiện hành vẫn theo childId, Google đúng chủ và kiểm release/publish; không tự ghi completed/trao huy hiệu. Không thêm quyền “Mở Lâu Đài” riêng. Khi đảo thực sự release, overview không còn gọi lời nhắn đang xây cho đảo này; khóa do progression tiếp tục dùng phản hồi hiện hành.

```mermaid
flowchart LR
    A[Overview sáu đảo] --> B[Cổng và xưởng Cú\nTG01–TG04: giờ đúng]
    B --> C[Vườn lịch của Rùa\nTG05–TG09: thứ và ngày]
    C --> D[Sân hẹn\nTG10–TG12: xếp lịch và ghép vé]
    D --> E[Tháp chuông Rồng\nTG13: 10 game nguồn]
    E --> F[Thưởng và chinh phục đảo]
    F --> A
```

Ba cụm là câu chuyện trên cùng path cuộn, không ba trang bắt bé chọn lại đảo. Dùng một background path **seamless ngang**, nền chứa cảnh trống; nhà/cụm gameplay có backdrop riêng theo góc máy khi cần. Không in node, nhãn, số hoặc đáp án lên ảnh. Story props đánh dấu cụm có thể dựng layer riêng, không giả nền seamless bằng kéo dãn hoặc đặt một lâu đài lớn lặp vô lý sau mỗi tile.

### 3.2 Quy cách map dùng chung

- Recycle 2–3 panels theo native ratio, culling trạm ngoài viewport; giới hạn kéo từ trạm cuối + đệm nhỏ bằng helper chung. Nền lặp không tạo đường cuộn vô hạn.
- Node/bảng tên/palette connector theo Rừng/Làng và authored map hiện hành. Bảng tên `(0,80)`, rộng chuẩn 188; chiều cao theo nội dung hợp lệ và quy chuẩn chung, không dạt bên hông mobile.
- Ground band thực của art quyết định vị trí chân nhân vật/node. Đường được uốn khác Núi nhưng giữ style chung, khoảng hop và nhãn không chồng.
- Nút đóng gỗ dùng safeX theo công thức chung, y=110, display76×76 và hit area theo chuẩn hiện hành; không gắn lên bảng lịch/đồng hồ.
- Prefetch overview, snapshot Admin có provenance/version/TTL30 giây, dedupe theo vùng, revalidate timeout8 giây. Lần đầu chưa có snapshot: loading/thử lại/thoát hữu hạn. API empty/closed là authoritative; không hồi sinh game hidden/deleted từ proposal.
- Catalog đến trong fade chờ fade hoàn tất; kiểm epoch/region/child/request, completion idempotent và deadline phục hồi input. Pause/resize/reduced motion/shutdown không làm đơ Canvas.

## 4. Mười ba trạm đề xuất

TG là mã thiết kế để góp ý, không là ID game/placement đã tồn tại. Mỗi trạm thường theo policy hai lượt hiện hành; mỗi lượt có thể gồm thao tác/bước con được compiler chốt. Tách thao tác dựng/đổi lựa chọn khỏi submit/chấm; không tự xem mỗi bước lắp hoặc kéo thẻ là một lượt đã hoàn thành.

### TG01 — Đồng hồ chỉ mấy giờ?

- **Cảnh và thao tác:** Cú ở cạnh bàn đồng hồ; một mặt số lớn, hai kim phân biệt rõ. Bé nhìn giờ và chọn một trong ba số. Default 7 giờ; kim phút ở12, kim giờ ở7; lựa chọn6/7/8, vị trí đảo theo đề.
- **Phản hồi:** đúng thì kim giờ được nhấn một nhịp, chuông trên bàn rung; mặt số giữ đáp án đủ lâu. Sai chỉ rung lựa chọn vừa bấm, không quay kim sang đáp án hoặc hiện số đúng tự động.
- **Reuse/nâng cấp:** J1/read và scoring cũ; presentation Lâu Đài opt-in. Cú/bàn/nền không che mặt số hay bảng yêu cầu.
- **Asset/replay:** reuse mặt đồng hồ nếu content circle phù hợp, glyph/UI/Cú; nền xưởng/bàn/chuông cần kiểm gap. Replay giờ1–12, kim phút luôn12, options phân biệt và chứa đáp án.

### TG02 — Lắp đồng hồ cho Cú · TC-N1 mới

- **Cảnh và thao tác:** mặt đồng hồ trống trên bàn, khay hai kim rời. Yêu cầu “Con lắp đồng hồ chỉ 3 giờ nhé.” Bé chọn/kéo từng kim vào trục, đặt kim dài tới12 và kim ngắn tới3; chạm vạch số là phương án thay kéo. Có thể lấy kim ra/chỉnh trước xác nhận.
- **Lắp và chỉnh:** khi đang cầm, kim bám đúng điểm cầm; khi vào trục, xoay quanh cùng pivot và snap 12 nấc. Hai kim vẫn chọn được bằng vùng chạm riêng/khu vực tay cầm; khi trùng ở12 không mất khả năng chọn một kim. Không dùng màu làm dấu hiệu duy nhất.
- **Đúng/sai:** chỉ chấm khi đủ hai kim và bé xác nhận. Sai giữ cấu hình vừa lắp để sửa, không tự lắp hộ. Đúng Cú đóng chốt, nhấc chiếc đồng hồ hoặc gật vui theo action đã duyệt; mặt số vẫn chỉ đúng giờ, không chạy vô cớ sang giờ khác.
- **Asset/replay:** kim dài/kim ngắn/chốt rời, khay và action Cú mới nếu kho chưa có. Replay đổi giờ yêu cầu và cách đặt khay; không coi đổi thứ tự khay là đề mới nếu giờ vẫn y hệt.
- **Admin/compiler:** mẫu công khai assemble với version opt-in. Chấm cả vai trò kim và hướng cuối, không chỉ chấm số giờ rồi bỏ qua kim phút/lắp sai. Tuple chuẩn hóa gồm kim giờ=ngắn, kim phút=dài, hour1–12, minute=12; server derive expected từ cấu hình, không tin cờ `assembled=true` của client. Trạng thái work riêng với immutable blueprint.

### TG03 — Đặt giờ cho chuông sân trường

- **Cảnh và thao tác:** một đồng hồ đã lắp đủ kim; kim phút cố định12. Bé xoay/chạm kim giờ tới giờ được yêu cầu, ví dụ9, rồi xác nhận. Không bắt kéo chính xác vào một đầu kim nhỏ.
- **Đúng/sai:** đúng chuông rung, Cú kéo dây chuông nếu có frame hợp; sai giữ giờ vừa chọn để bé chỉnh. Không phát chuông tự động khi mới lướt qua số đúng.
- **Reuse/nâng cấp:** J2/set, pivot/snap và bàn phím/chạm thay kéo hiện có; không đổi J2 legacy. Asset chuông/dây liên tục, action hợp bối cảnh; replay giờ khác, tránh initial hour luôn bằng đáp án.

### TG04 — Rùa ăn sáng lúc nào?

- **Cảnh và thao tác:** tranh Rùa cùng bữa sáng, yêu cầu “Rùa ăn sáng lúc 7 giờ. Con chọn đồng hồ nhé.” Ba đồng hồ đều chỉ giờ đúng; chạm một chiếc, không cần nối dây nhỏ.
- **Đúng/sai:** sau đúng Rùa nhận bữa ăn trong cảnh riêng khỏi mặt số; sai giữ cả ba đồng hồ, không đổi bữa/giờ. Hoạt động là lời đề, không suy giờ từ thói quen.
- **Reuse/nâng cấp:** J3/activity; whitelist art/form được bổ sung nếu cần, không dùng tên asset không hỗ trợ. Reuse `phase3_food_breakfast` khi perspective/tỉ lệ phù hợp; action Rùa nhận/ăn phải có frame đúng. Replay đổi giờ trong miền hợp lý đã khai báo cho hoạt động; nội dung, hình và câu nói cùng dữ kiện.

### TG05 — Thứ còn thiếu trong vườn lịch

- **Cảnh và thao tác:** ba bảng lớn “thứ hai – ô trống – thứ tư”, khay ba thẻ thứ. Bé kéo/chạm thứ ba vào ô; đúng một khoảng trống, dữ kiện và lựa chọn hiện cùng màn.
- **Đặt thẻ:** ô khuyết ban đầu là “?”; kéo thẻ thứ vào ô hoặc chạm thẻ để nó bay vào. Ô hiện đúng tên thứ bé đã chọn trước khi chấm, kể cả lựa chọn sai; không giữ ô trống trong feedback. Thả ngoài không chấm, đang bay không nhận thêm lựa chọn; reduced motion đặt ngay.
- **Đúng/sai:** thẻ đúng snap, Rùa tưới bông hoa cạnh bảng sau kết quả; sai giữ tên thứ bé đã chọn trong ô để nhìn và chọn lại; hai bảng cho sẵn giữ nguyên. Không chạy highlight tới đúng thẻ khi hints OFF.
- **Reuse/nâng cấp:** K1/week/gap với cách trình bày ba ngày opt-in. Không dùng mặc định seven options và phân trang để gọi là đã đáp ứng thiết kế này. Replay đổi bộ ba ngày liên tiếp, bao gồm wrap được chốt trong contract.
- **Asset:** reuse cell/glyph/wooden frame nếu vùng chữ thật đủ; nền vườn lịch và action tưới/nhận riêng nếu thiếu. Chữ thứ lớn, nhất quán, không ép nhỏ riêng “chủ nhật”.

### TG06 — Xếp ba ngày đi chơi

- **Cảnh và thao tác:** ba thẻ ngày bị xáo trộn, ba chỗ đặt ngang trên lối nhỏ. Có mốc “Bắt đầu: thứ hai” hoặc mốc tương ứng để xác định thứ tự duy nhất. Bé xếp thứ hai/thứ ba/thứ tư, được đổi vị trí trước xác nhận.
- **Đúng/sai:** sau đúng Rùa đi ngang ba chỗ theo thứ tự đã xếp; sai giữ thẻ để bé sửa. Slot có ordinal nhỏ nếu cần, không hiện sẵn tên ngày đúng dưới thẻ.
- **Reuse/nâng cấp:** nâng K1 thành sort-window ba thẻ đồng thời, không gọi K1 sort từng slot hiện có là hoàn thành. Cần work/permutation, validator cho ba ngày liên tiếp và anchor, keyboard/tap alternative. Không thêm bảy thẻ nhỏ vào default chỉ để tăng khó.
- **Asset/replay:** cell/thẻ/lối sân hợp cảnh; action Rùa bước thật nếu cần. Replay đổi anchor và shuffle; pause/resize giữ permutation, đúng một scoring unit cho cả bảng.

### TG07 — Ngày mai Rùa đi đâu?

- **Cảnh và thao tác:** bảng “Hôm nay: thứ sáu”, ba thẻ ngày; Rùa mang giỏ đi chơi. Giữ ô hôm nay riêng; ô Ngày mai ban đầu là “?”. Bé kéo thẻ thứ bảy vào ô hoặc chạm thẻ để nó bay vào; tên thứ đã chọn hiện tại ô rồi mới chấm. Mốc hôm nay luôn nhìn thấy, không lấy ngày máy.
- **Đúng/sai:** đúng lịch lật đúng một bước từ thứ sáu sang thứ bảy và Rùa chuẩn bị đi; sai không lật lịch/không đổi mốc.
- **Reuse/nâng cấp:** K3/relative weekday, direction tomorrow; renderer hợp Lâu Đài opt-in. Replay qua cả bảy thứ; trường hợp chủ nhật→thứ hai thể hiện cùng nghĩa tuần, không biến thành tính ngày tháng.
- **Asset:** bảng hôm nay/thẻ/hinge và action Rùa, không dùng ảnh ngày/thứ in sẵn làm đáp án runtime.

### TG08 — Hôm qua Cú đọc sách

- **Cảnh và thao tác:** hôm nay thứ hai ở ô riêng bên phải; ô Hôm qua bên trái ban đầu là “?”. Bé kéo thẻ chủ nhật hoặc chạm thẻ để bay vào ô; tên thứ đã chọn hiện lên trước khi chấm. Cú và sách đứng cạnh, không che mốc hoặc choices.
- **Đúng/sai:** sau đúng lịch lật lùi một bước và mở vignette Cú đọc sách; sai giữ nguyên dữ kiện. Direction không được chỉ thể hiện bằng tên màn: prompt, animation và expected cùng yesterday.
- **Reuse/nâng cấp:** K3/relative weekday, cùng family TG07. Đây là biến thể kiến thức, không trò mới thứ ba; đủ miền thứ hai→chủ nhật và hôm qua thứ ba→thứ hai.
- **Asset/replay:** reuse family lịch; sách/action Cú nếu phù hợp có sẵn, thiếu thì generate riêng. Replay deterministic giữ direction và không thêm qua tháng.

### TG09 — Ngày 15 là thứ mấy?

- **Cảnh và thao tác:** một đoạn lịch chỉ ba cột lớn: thứ hai/ngày14, ?/ngày15, thứ tư/ngày16. Đề hỏi ngày15 là thứ mấy; bé kéo một trong ba thẻ thứ vào dấu “?” hoặc chạm thẻ để nó bay vào đó. Tên thứ đã chọn hiện lên trước khi chấm; số ngày15 vẫn nhìn thấy. Bỏ ngôi sao trên ô đích, không hiện sẵn tên thứ cần tìm. Số và thứ của từng cột nằm riêng, rõ quan hệ.
- **Đúng/sai:** sau đúng Rùa đặt dấu đánh vào ô bé đã tìm; sai không highlight đáp án. Ô hỏi được nhận biết bằng dấu “?” ở tên thứ; không dùng sao hoặc hiện sẵn tên thứ đúng trước submit.
- **Reuse/nâng cấp:** K2 lookup/weekday với window3 opt-in. Source lịch tháng cũ giữ nguyên; không bắt bé chuyển tuần trên điện thoại để tìm dữ kiện. Calendar data nhất quán với `firstWeekday/day/daysInMonth`, default14–16 không qua tháng.
- **Asset/replay:** bảng ba cột/cell/lịch giấy; replay chọn cửa sổ liên tiếp nằm trọn tháng và một ngày đích trong cửa sổ. Không phát sinh câu hỏi “thứ mấy” nhưng compiler chấm số ngày.

### TG10 — Xếp lịch hẹn hai bạn · TC-N2 mới

- **Cảnh và thao tác:** bảng ba ngày thứ hai/thứ ba/thứ tư và hai thẻ chân dung. “Cú đến thứ hai. Rùa đến thứ tư.” Bé đưa từng thẻ vào ngày tương ứng, rồi bấm xác nhận chung. Ba ô dùng header xanh cao60px, số thứ tự1–2–3 ở giữa header, tách tên thứ ở phần giấy bên dưới; cùng bố cục cho TG11. Mỗi thẻ giữ câu hẹn gọn cạnh chân dung hoặc trên yêu cầu, có nghe lại.
- **Trạng thái:** kéo được cả thẻ chưa đặt và đã đặt; chạm thẻ rồi chạm ngày là phương án thay kéo. Một chỗ hẹn nhận một thẻ trong default; thả vào chỗ đã có thì trả về vị trí trước hoặc đổi chỗ có diễn tiến rõ, không ghi đè mất nhân vật. Thả ngoài không chấm sai toán.
- **Đúng/sai:** khi sai giữ phần đúng và vị trí thẻ còn cần sửa, không tự chuyển nó đến đáp án. Khi cả hai đúng, lịch chạy theo thứ tự ba ngày và hai bạn đi tới sân đúng ngày; không chạy animation này trước submit.
- **Asset/replay:** bảng hẹn ba slot, hai thẻ chân dung có viền canonical, sân gặp mặt và action Cú/Rùa đến hẹn. Replay đổi window/đích hai bạn khác nhau; layout/skin không là biến thể semantic.
- **Admin/compiler:** profile công khai appointment/direct, windowStart/visibleDays, actorIds và weekday của mỗi hẹn. Đáp án là mapping actor→weekday chuẩn hóa, không là thứ tự kéo. Validate hai actor khác nhau, slot hợp lệ, lịch có nghiệm, default một hẹn mỗi ngày; constraint này phải thấy trong form. Không dùng một câu K1 scalar rồi bỏ qua bạn thứ hai.

### TG11 — Hẹn Rùa vào ngày mai

- **Cảnh và thao tác:** cùng board TG10. “Cú đến thứ ba. Rùa đến ngày sau Cú.” Ba ngày thứ hai/thứ ba/thứ tư; bé đặt Cú vào thứ ba, Rùa vào thứ tư. Bản mặc định chỉ quan hệ một ngày sau, không chuỗi ba/bốn manh mối.
- **Đúng/sai:** joint submit/giữ phần đúng như TG10; sau đúng lật từ ngày Cú đến ngày Rùa và cả hai chào nhau. Không cho NPC tự đi trước để bật mí thứ tự.
- **Reuse/nâng cấp:** mode appointment/next_day của TC-N2; phải chọn được và có fields anchorActor/anchorWeekday/relativeActor/delta=1 trong form, không là luật giấu theo TG11. TG07/TG08 đã luyện quan hệ trước khi vào bài này.
- **Replay/asset:** family TG10; chọn anchor đủ chỗ để cả hai hẹn nằm trong window3. Không random anchor cuối cửa sổ rồi tạo hẹn ngoài màn. Wrap tuần nếu có chỉ sau boundary test và trình bày ngày vẫn liên tiếp.

### TG12 — Gửi đúng vé ngày và giờ

- **Cảnh và thao tác:** Cú muốn đến sân vào thứ tư, 3 giờ; ba vé lớn, mỗi vé có tên thứ và một đồng hồ. Bé chọn vé thỏa cả ngày lẫn giờ. Default nhiễu một vé đúng giờ/sai thứ và một vé đúng thứ/sai giờ, chỉ một vé đúng cả hai.
- **Đúng/sai:** vé đúng được Cú nhận và cổng sân mở; vé sai giữ nguyên, không tự tô đỏ hai tiêu chí. Mỗi vé có vùng thứ/đồng hồ riêng: tên thứ căn giữa dải header xanh, có padding và không chạm đường phân cách; đồng hồ nằm hoàn toàn ở phần giấy bên dưới.
- **Reuse/nâng cấp:** kết hợp biểu diễn J1 và K đã học, cần mẫu authoring/compiled pair riêng nếu source chưa hỗ trợ. Đây là bài tổng hợp, không tính là họ trò mới. Trên điện thoại vẫn thấy đủ ba vé và yêu cầu cùng màn, ưu tiên đổi bố cục thay thu font/đồng hồ quá nhỏ.
- **Admin/replay/asset:** profile public ticket/day_hour với target weekday/hour và distractor policy; compiler so cặp, không chỉ so giờ. Replay sinh ba cặp khác nhau đúng policy và chỉ một đáp án. Vé/sân/action nhận nếu chưa có asset hợp ngữ cảnh thì mới tạo.

### TG13 — Khôi phục tháp chuông · Boss Rồng Thời Gian

- **Cảnh và thao tác:** Rồng mint bụng kem/cánh tím đứng cạnh tháp chuông hiền, không phun lửa. Intro có10 vị trí bánh răng lớn tách khỏi cửa, số10 và nút giúp không che nhau. Bé chơi 10 game nguồn published khác nhau của đảo, từng game giữ đủ câu và renderer hiện hành.
- **Pool đề xuất:** TG01–TG12, loại boss/hidden/deleted/unpublished; chọn10 khác nhau, lưu selection/revisions ngay đầu run. Nếu yêu cầu đại diện cả giờ/thứ/trò mới, policy phải công khai cấu hình và validator hỗ trợ trước khi dùng; không hứa distribution từ một random selector chưa có. Chưa đủ10 nguồn hợp lệ thì readiness báo rõ và chưa publish/release boss.
- **Diễn tiến:** mỗi game nguồn hoàn thành gắn thêm một bánh răng vào tiến độ; không tăng theo từng câu con. Sai dùng feedback của game nguồn; các nguồn đã xong không mất vì pause/reload/retry. Bánh răng trang trí không mang đáp án.
- **Kết thúc:** đủ10/proof hợp lệ, bánh răng chạy một nhịp ngắn, chuông rung, Rồng mở cổng sân. Cảnh giữ để bé thấy rồi dùng Victory chung, thưởng theo campaign đã chốt và popup chinh phục lần đầu. Preview không ghi ví/tiến độ/huy hiệu/cờ celebration.
- **Asset:** reuse `boss_time_dragon` đúng frame; gap tháp đóng/mở, bánh răng/neo/chuông và clap hai frame thật. Celebrate pose hiện có không được gọi là animation vỗ tay đã đủ. Reduced motion chốt trạng thái mở/sáng, giữ cùng proof/kết quả.

## 5. Storyboard chung, chữ và âm thanh

| Khoảnh khắc | Diễn tiến đề xuất | Điều phải giữ |
|---|---|---|
| Vào đảo lần đầu | Mây tản/landmark hiện màu khoảng 3 giây theo cơ chế chung; cổng mở, fade sang path | Input trả lại có deadline; reveal theo child/grade/region, không lặp do resize hoặc vào lại |
| Vào trạm | Avatar hop tới node; fade sang bàn/vườn/sân; NPC chào ngắn | Không thêm nút Chơi/Chơi mới trên path; pose từ nhân vật đã chọn |
| Cầm kim/thẻ | Squash nhẹ lúc chạm, vật theo đúng offset điểm cầm, bóng dưới khay | Hitbox theo hình/nấc thật; không overlap làm chạm nhầm, không lộ đáp án |
| Đúng | Snap/ghép hoàn tất → action nhận đồ/chuông/lịch theo trạm → giữ kết quả | Chờ feedback hữu hạn, không tự next trước khi thấy; idle loop không chặn completion |
| Sai | Vật/lựa chọn rung nhẹ, Nene động viên; phần đúng của board giữ | Không red X/buzzer; tự gợi/voice chỉ theo thiết lập, không reset đề |
| Nghỉ/đổi kích thước | Dừng tween/audio có chủ, dựng lại layout từ work | Không phát lại thưởng/voice/reveal, không đổi giờ/ngày/đề hoặc vị trí đã chọn |
| Chinh phục đảo cuối | Rồng clap trên panel chung, lời chúc phù hợp đã hoàn tất sáu đảo; về overview | Không hứa mở đảo Lớp2 chưa xây. Tách lời chúc sáu đảo khỏi completion riêng Lâu Đài khi bé Vượt cấp chưa xong đảo trước |

Giữ `autoHints` OFF, yêu cầu ON mặc định và hai toggle độc lập. Câu ngắn tiếng Việt, có nghe lại, mute vẫn hiểu từ mặt số/thẻ/yêu cầu. Giọng chờ 3 giây chỉ khi hints ON; mute không bật hints. Không in chữ/số/khóa vào sprite. Text phải nằm trong content region có padding, đo sau wrap/stroke, font Canvas hợp lệ; cỡ chữ cùng vai trò nhất quán khi nội dung dài. Tên thứ phải đọc dễ trên mobile thực tế, không coi font px thiết kế là evidence.

Feedback thường đề xuất khoảng0,8–1,5s có result hold; action dựng dài hơn chỉ khi Founder thấy cần. Reduced motion thay diễn tiến bằng trạng thái cuối nhìn rõ, vẫn có cơ hội thấy kết quả và không khóa input vô hạn. Toàn bộ yêu cầu/action có cleanup khi close/shutdown; NPC không đè mặt số/thẻ/khung đề.

## 6. Kiểm kê canonical asset và phần cần tạo

Kiểm kê này bao phủ toàn đảo để giữ cùng family; generate chỉ gap của màn đang làm sau concept/art review, không tạo hết kho rồi mới code. Asset có trong registry vẫn phải kiểm role/perspective/bounds thực trước reuse. ID cho gap chỉ đăng ký khi có production file/prompt/provenance; không giả file đã có.

| Family / canonical đã tìm thấy | Consumers | Hướng xử lý |
|---|---|---|
| `island_time_castle` và bản gray; avatar theo profile, Nene, close/pause/requirements/completion UI | Overview, path, mọi gameplay/result | Reuse cùng key; tra toàn chosenAvatar actions, không hardcode Bé Bo |
| `npc_castle_owl`, `npc_castle_turtle` | TG01–TG12, vignette/sân | Reuse identity/pose đứng phù hợp. NPC hướng dẫn ở lề trái gameplay, tách khỏi vùng phải dành cho Rồng/tiến độ boss; cùng vị trí trong game thường và boss. Token Cú/Rùa của TG10/TG11 vẫn theo ô bé chọn. Action sửa/nhận/kéo chuông/đi tới lịch tạo frame mới nếu thiếu |
| `boss_time_dragon` idle/blink/encourage/celebrate | TG13 intro/game và celebration | Reuse frame đúng crop. Gap clap mở/khép hai frame đồng baseline; không dùng nguyên strip như một actor |
| `phase3_clock_face`, `phase3_clock_rack` | TG01–TG04, TG12 | Kiểm content circle/padding/aspect trước reuse. Kim gỗ/rời/khay/chốt TC-N1 cần family riêng; dây nối UI cũ không tự là kim đồng hồ đẹp |
| `phase3_calendar_board`, `phase3_calendar_cell` | TG05–TG11 | Kiểm lòng giấy/vùng text/layer. Extend/generate board3 nếu file cũ không đủ vùng chứa; dữ liệu thứ/ngày render động |
| `phase3_food_breakfast`, các prop đời sống phù hợp | TG04 | Reuse theo cảnh nhận đồ, không để đĩa trang trí thay bữa ăn; không tự mở whitelist bằng arbitrary key |
| Panel celebration, sparkle, applause/material sound hiện hành | Đúng/sai/boss/Victory | Reuse theo mute/volume. Không tạo FX giấu đáp án hoặc lấn chữ |
| Background path lâu đài seamless, xưởng đồng hồ, vườn lịch, sân hẹn/tháp | Path + từng cụm gameplay | Gap môi trường mới phù hợp camera/ground band và khoảng trống UI; cùng backdrop dùng chung các trạm đúng context |
| Bảng hẹn/portrait token, vé, tháp đóng/mở/bánh răng/chuông | TC-N2, TG12–TG13 | Kiểm shared props trước; tạo mới độc lập nếu chưa hợp. State layer tách, không bake kết quả/nhãn/cờ |

Art chuẩn Chibi Storybook pastel, viền nâu `#5C3D2E`, matte, không icon HTML/SVG trong game. Tất cả generation độc lập bằng AI; mockup chỉ tham khảo bố cục/style, không crop/trích pixel làm sprite. Prop/actor alpha sạch, pose siblings cùng tỉ lệ/pivot/baseline và identity. Khi Founder chọn replacement, cập nhật tất cả consumers và dọn version cũ trong phạm vi theo policy, giữ immutable-history dependency nếu còn cần.

## 7. Admin là nguồn nội dung và các contract phải hoàn tất

### 7.1 Authoring nhìn thấy được

| Mẫu/mode | Trường cần thấy trong Tạo–Sửa và OCR review | Validator và preview |
|---|---|---|
| J1/J2/J3 với presentation Lâu Đài | Giờ1–12, read/set/activity, activity/preset asset hợp lệ, giới hạn replay | Kim phút12, options hợp lệ; không mutate payload J legacy |
| TC-N1 assemble | Mẫu lắp hai kim, target hour, initial orientations/tray, minute policy giờ đúng | Đúng vai trò hai kim + hướng, initial work khác completed; draft/saved cùng renderer |
| K1 window gap/sort | Bài thiếu/xếp, anchor, ba ngày hiển thị, thứ tự khay | Window liên tiếp, nghiệm duy nhất, xếp cả board; không tự bật7 thẻ |
| K3 yesterday/tomorrow | Mốc weekday, direction, kiểu hỏi weekday, giới hạn thực hành | Modulo tuần đúng, không dùng ngày máy, không random thành date query |
| K2 window3 lookup | firstWeekday/day/daysInMonth, ngày đích, kiểu hỏi thứ, window policy | Ngày hợp lệ trong tháng, dữ kiện layout/answer khớp và đầy đủ cùng màn |
| TC-N2 direct/next_day | Hai actor, windowStart, ngày hẹn hoặc anchor+quan hệ, một hẹn/slot | Mapping cả hai, không actor trùng/ngoài miền/hẹn vô nghiệm; mode công khai |
| Vé day_hour | Target thứ/giờ, activity nếu có, ba vé và policy nhiễu | Một nghiệm đúng cả hai, đồng hồ/phút đúng, không trùng options |
| Boss published_region | Vùng/lớp, actor Rồng, pool nguồn publish, policy chọn10, campaign/boss | Đủ10 game khác nhau, đúng vùng/revision, toàn câu source được giữ |

Mechanic/profile/version cụ thể chốt trong contract kỹ thuật trước code; chọn extend có version hay thêm mechanic mới theo độ phù hợp, không cưỡng ép vào scalar cũ làm mất chấm board. Mọi extension public phải đi qua registered compiler/scoring/server adapters và form, không chỉ hoạt động trong renderer.

### 7.2 Chuỗi lưu và publish

1. Tìm game tương ứng trong Admin trước, kiểm payload/default/authoring-set provenance; không tạo trùng hoặc phục hồi hidden/deleted. Mã TG chỉ liên kết thiết kế, game thật giữ ID động và revision bất biến.
2. Triển khai template/asset/runtime/form/compiler; lưu instance **draft Admin trước khi đưa vào tuyến chơi**, đầy đủ lớp1/vùng/kỹ năng/campaign hai lượt/default. Offline không có catalog riêng từ proposal.
3. Kiểm draft preview và saved preview đúng revision; Founder manual art/input/đúng-sai/replay/thiết bị; sửa lỗi đúng phạm vi trước trạm kế.
4. Publish revision và placement theo quyền hiện hành; xác nhận API client nhận đúng revision/default/campaign. Thay dữ kiện tạo revision mới, không sửa lịch sử. Nếu chưa có quyền Admin/browser thì tiếp source/files, ghi pending ID/revision/publication cụ thể, không nói đã đồng bộ.
5. Boss chỉ lưu/publish khi đủ nguồn; bản đồ publish/release qua flow readiness chung; client dùng catalog snapshot publish. Đồng bộ metadata vùng active cho form theo release, không đánh đồng active Admin với quyền mở của bé.

### 7.3 Replay, retry, save và gallery

- Generator deterministic theo seed/version cho mọi profile; giới hạn giờ/ngày và constraints joint board được lưu. Replay đổi dữ kiện semantic, retry câu sai giữ cùng đề/revision/seed/work cần thiết.
- TG02 phải rebuild role/angles; TG06 giữ permutation; TG10/TG11 giữ mapping theo actorId; TG12 giữ bộ vé. Resize/reload/khác hồ sơ không chuyển work sang profile hoặc bé khác.
- History/attempt giữ immutable source và boss selection pinned; hide/delete/reorder không đổi chấm lượt cũ. Unknown future mechanic fallback an toàn theo Rule17, không throw từ replay lifecycle; fallback an toàn không thay điều kiện phải có generator đúng cho các mẫu đảo được đưa vào release.
- Thưởng theo campaign hiện hành; không tự đặt mức thưởng mới trong plan. Vượt cấp không trao thưởng/completed; preview không ghi dữ liệu bé; first completion/badge/celebration không cấp lặp từ replay/duplicate sync.
- Mỗi profile có default cấu hình hợp lệ và visual revision tham gia fingerprint live. Card chỉ tải WebP backend; batch/Thử lại ảnh theo action được cho phép, kiểm upload/runtime/default/server-confirm/counter. Invalidation source không chứng minh ảnh mới đã được tạo.
- Giữ retention current+backup/active pointers/generation24 giờ theo contract; không dọn R2 hoặc debug ENV để xử lý ảnh cũ. Gallery ảnh thật/manual pending phải ghi rõ.

## 8. Gate và thứ tự làm đến hết đảo

**Cách triển khai theo chỉ đạo Founder:** chuẩn bị toàn bộ TG01–TG13 trong Admin ở trạng thái bản nháp, rồi Founder chơi kiểm tra một lượt. Các gate theo cụm bên dưới vẫn là checklist chất lượng; không yêu cầu nghiệm thu từng màn mới được code màn sau trong đợt này. Preview boss nháp có thể lấy các nguồn nháp Admin cùng lớp/vùng; đây là chế độ review, không thay điều kiện nguồn đã xuất bản khi duyệt boss. Bản đồ/release/publish và nghiệm thu sáu đảo vẫn là gate riêng.


| Gate | Công việc cụ thể | Founder review / đầu ra để chuyển bước |
|---|---|---|
| G0 — Chốt thiết kế | Duyệt13 trạm, hai trò mới, giới hạn giờ/lịch, cast và boss; rà template/consumer/Admin integration | Bản này có lựa chọn đã chốt, không tự hiểu “đảo cuối” là quyền publish/browser/deploy |
| G1 — Bản đồ/concept | Concept path seamless + ground band + storyboard mở/vào; mockup xưởng/vườn/sân tham khảo; kiểm family gap | Founder chốt bối cảnh/bố cục. Production art generate độc lập; không cần sinh hết assets gameplay |
| G2 — Trạm đầu TG01 | Art đúng context → code/authoring → draft Admin → saved preview/gallery → Founder chơi | TG01 dễ nhìn/dễ chạm, đúng-sai/giờ 12/mobile đạt; ghi ID/revision và phần publish thực |
| G3 — TG02–TG04 | Làm **TG02 trước**, giải quyết pivot/role/work/server chấm của TC-N1; rồi TG03, TG04 từng trạm | Mỗi trạm có asset/form/preview/replay/manual riêng trước chuyển tiếp; không làm cả cụm rồi mới xem |
| G4 — TG05–TG09 | Window3/gap/sort, relative và lookup; từng trạm cùng runtime/Admin | Boundary tuần, font/nhãn và bảng đủ cùng màn; không thu font hoặc giấu dữ kiện để tránh lỗi |
| G5 — TG10–TG12 | Joint appointments direct → next_day → vé ngày/giờ | Hai actor không mất thẻ, phần đúng giữ, server chấm cả board/pair; public mode và gallery thật |
| G6 — TG13 + release đảo | Đủ10 nguồn published → boss/pool/art/clap → map/release/snapshot/availability/quyền | Tuyến overview→path→trạm→boss→Victory→celebration→overview được Founder manual; local API và production tách riêng |
| G7 — Đóng Phase3 | Nghiệm thu hồi quy chung sáu đảo, các mục catalog3.C còn chưa kiểm, release rehearsal | Chỉ ghi hoàn tất khi gate thực tế đủ; handoff và deploy/commit/push theo chỉ đạo riêng |

Trong đợt lưu cả bộ nháp, triển khai contract/gameplay/form/default/preview cho TG01–TG13 và inventory asset chung trước lần Founder test. Checklist concept/path G1 được hoàn thiện trước release đảo; không dùng nó để chặn đợt review nháp đã yêu cầu. Không mở browser trước khi có quyền rõ ràng cho lượt đó; không tự test Canvas, đọc ENV/secret hoặc Git mutation. Build/domain/static checks theo phạm vi sửa và rule hiện hành; cần debug chẩn đoán thì phải có quyền debug riêng.

## 9. Tiêu chí đóng đảo và đóng Phase 3

### 9.1 Đảo Lâu Đài hoàn tất khi

- Tất cả trạm Founder đã chọn có game thật trong Admin, immutable published revision/placement, form/default/compiler/replay đúng và client nhận đúng dữ liệu.
- Hai trò mới chọn/config/preview được trong thư viện Admin; không nhánh ẩn; mọi renderer đồng nhất draft/saved/client/boss.
- Map revision/art/publish/release/availability hợp lệ; snapshot có provenance, hết thời gian chờ có thử lại/thoát, empty/closed tôn trọng; cả hồ sơ đủ progression và chưa đủ được xử lý đúng.
- Boss chọn10 nguồn đúng miền và pinned history; đủ proof mới thưởng/complete; Rồng clap/celebration dùng helper chung, first completion một lần theo child/grade/region.
- Founder đã xem mouse/touch/mobile landscape, rotate-state continuity, chữ/thẻ/mặt số, pause/resize/reduced motion/mute/hints; ảnh gallery backend mới đủ và server confirm. Chưa kiểm thì ghi pending, không đóng gate từ typecheck.

### 9.2 Phase 3 còn phần kết thúc sau đảo cuối

| Nhóm nghiệm thu | Phạm vi / evidence cần có |
|---|---|
| Sáu đảo và quyền | Catalog/map/released/progression đúng hiện hành; guest/Google/ba hồ sơ và Vượt cấp chung; không ép tổng64/110/111 cũ |
| Hành trình của bé | Overview↔path↔game↔result/retry, journal/badge/mailbox, avatar/cosmetics; trạm và boss từng đảo, không mở lại art đã chốt ngoài hồi quy bị tác động |
| Nội dung/Admin3.C | Inventory canonical mẫu/mode hiện hành, từng mục accepted/pending; create/edit/OCR review/compiler/saved preview, revision/publish/hide/delete và gallery. Gameplay campaign đã manual không tự là mọi default thư viện đã được xem |
| Lịch sử/lỗi hữu hạn | Offline lần đầu/cached/reconnect, timeout/missingasset/auth hết hạn, reorder/update/hide không đổi retry/score; duplicate sync không thưởng hai lần; không đọc secret để kiểm |
| Thiết bị/âm thanh/hiệu năng | Founder QA mobile/rotate/touch/readability và mute/hints, reduced motion; asset demand/dispose và chuyển đảo; source budgets không thay FPS/audio evidence thực |
| Regression source | Typecheck/build khi phù hợp, teacher forms/gallery/practice/map/celebration/campaign và checks từng mechanic bị sửa; xử lý failure có căn cứ trước release, không bỏ qua suite fail |
| Bàn giao triển khai | Snapshot API/map/content revisions và Founder acceptance tại log; môi trường local khác production, rollout/rollback giữ attempts/history/tiến độ; deployment có chỉ đạo riêng |

Nhật ký Núi đã ghi suite `check:phase2` còn mismatch fixture/auth ở lần chạy trước: đưa vào danh sách kiểm trước bàn giao, đối chiếu contract auth hiện hành rồi sửa/test theo phạm vi được giao; không tự bật lại MFA để chiều fixture và không gọi suite PASS khi chưa xử lý. Không mở scope auth mới trong lượt lập plan.

Khi bé hoàn thành Lâu Đài bằng Vượt cấp nhưng chưa xong các đảo trước, lời chúc chỉ ghi chinh phục Lâu Đài. Chỉ dùng câu hoàn tất Vương Quốc Lớp 1 khi completion đủ cả sáu đảo; không mở Lớp 2–5 hoặc tạo reward mới ngoài phạm vi. Đây là điều kiện sản phẩm cần kiểm cùng flow Victory/journal, không một cờ hardcode theo TG13.

## 10. Đối chiếu đủ 18 ý tưởng cũ

Giữ nguyên bảng nguồn cũ; bảng dưới giải thích cách dùng trong đề xuất13 trạm, không xóa ý tưởng hoặc coi gộp là đã triển khai.

| Ý tưởng cũ | Nơi dùng / quyết định đề xuất |
|---|---|
| 1 Nhận hai kim/mặt số | TG02 làm thành nhiệm vụ lắp thật; TG01 có biểu diễn hai kim |
| 2 Đọc giờ đúng | TG01 |
| 3 Giờ gắn hoạt động | TG04; không thêm trạm chỉ thay số của TG01 |
| 4 Đặt kim giờ | TG03 |
| 5 Thứ tự bảy ngày | Dữ liệu tuần dùng TG05–TG08; không thêm màn chỉ xem bảy nhãn như một game |
| 6 Thứ bị thiếu | TG05 |
| 7 Hôm qua/hôm nay/ngày mai | TG07/TG08 và TG11 |
| 8 Đọc thứ/ngày tờ lịch | TG09 |
| 9 Ghép hoạt động với giờ/ngày | TG04/TG12 |
| 10 Xếp hoạt động theo giờ/ngày | Giữ candidate nâng cao ở bảng nguồn; chưa đưa vào13 trạm để tránh luật mới về sáng/chiều và thêm quá nhiều bài tương tự. Nếu Founder chọn phải bổ sung contract/màn, không xóa idea |
| 11 Tổng hợp giờ/thứ/lịch | TG12 + boss; không một trạm hỏi liên tiếp nhiều khái niệm chưa luyện |
| 12 Ghép thứ theo thứ tự | TG06, ba ngày với mốc rõ; seven-day sort vẫn giữ trong K1 và nguồn cũ |
| 13 Thứ thiếu chuỗi ngắn | Gộp TG05 |
| 14 Hôm qua/ngày mai từ mốc | TG07/TG08 |
| 15 Tìm ngày/thứ trên lịch | TG09; lịch tháng và truy vấn tuần thứ n vẫn giữ candidate/source, ngoài default đảo |
| 16 Kéo kim giờ | Gộp TG03; TG02 thêm lắp/chấm vai trò hai kim |
| 17 Nối giờ với hoạt động | TG04/TG12; không bắt nối dây chính xác trên mobile |
| 18 Boss | TG13 dùng contract10 game published hiện hành thay proposal legacy10 câu, giữ bản cũ làm provenance |

## 11. Các lựa chọn Founder cần chốt

1. **Quy mô:** đề xuất13 trạm như trên, trong đó12 thường đủ pool chọn10 game. Có thể thay/bớt trạm, nhưng readiness boss phải còn đủ10 nguồn khác nhau; không bù tự động từ đảo khác.
2. **Trò mới:** đề xuất giữ cả TC-N1 lắp hai kim và TC-N2 lịch hẹn; TC-N2 chỉ hai bạn/ba ngày, không tăng luật để tạo độ khó.
3. **Lịch:** đề xuất window3 dễ đọc và quan hệ một ngày; giữ calendar tháng/truy vấn tuần thứ n ngoài tuyến mặc định. Nguồn cũ không bị xóa.
4. **Mỹ thuật:** đề xuất Cú dẫn cụm đồng hồ, Rùa dẫn cụm lịch, Rồng thân thiện ở tháp; path pastel có sân tiếp đất rõ. Nếu chọn khác vai trò/khung cảnh sẽ sửa đúng mục liên quan trước art.

Theo chỉ đạo lưu cả bộ nháp, thực hiện TG01–TG13 → Founder test chung → chỉnh theo phản hồi → hoàn thiện map/boss art/release; không cần Founder ghi lại mã engine hoặc tên script. Mỗi lần bàn giao nêu màn đã review được, ID/revision thật, source checks, gallery/server-confirm và manual còn thiếu. Plan này không tuyên bố đã tạo/publish bất kỳ game Lâu Đài nào.
