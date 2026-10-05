# Bàn giao source — Làng Phép Cộng

## Runtime 12 trạm đã nối — 04/10/2026

Theo yêu cầu Founder “làm hết plan, không cần ngừng”, source hiện kích hoạt **addition-illustrated-v3: 11 trạm thường + boss10 vòng**, đã nối các board tương tác, ba bối cảnh, hai đáp án cho mỗi bài hai chuyến, map/icon/landmark, reveal3giây, versioned retry và validator client/server. Bản draft/v2/19 trạm bên dưới là lịch sử trước lượt tiếp tục này. [Bàn giao runtime, thay đổi và checklist Founder](addition-village-runtime-handoff-2026-10-04.md) là trạng thái hiện hành. Asset chỉ tạo/sửa bằng image generator; không sửa pixel bằng Sharp. Kiểm toán học/model/typecheck/gallery contract đã chạy; **Canvas/art/touch/audio/thumbnail mới và seam native của path chưa nghiệm thu**. Chưa đóng toàn Phase3.


**Trạng thái:** source island đã được triển khai để Founder review một lượt; chưa có browser/manual Canvas review, chưa nghiệm thu art, touch hoặc âm thanh. Không có mockup được dùng làm runtime asset. Bản đồ có 19 placement và BossRun ở node cuối.

**Phản hồi Founder 04/10 — cần làm lại gameplay:** các màn Cộng thiếu thao tác/minh họa theo chuẩn Rừng; ô trống cần kéo thả, đáp án phải xáo vị trí, có thể gộp bớt trạm lặp. [Đề xuất review mới](addition-village-gameplay-review-2026-10-04.md) ghi đủ mapping cũ → mới, 12 trạm đề nghị, flow/art/animation và reveal mây tản–khóa vỡ. Chưa duyệt hoặc triển khai đề xuất; nội dung bên dưới được giữ làm bằng chứng source hiện hành, không phải nghiệm thu trải nghiệm. Toàn bộ game Rừng phải giữ.

## Sửa phản hồi mở map từ cài đặt cha mẹ — 04/10/2026

- Khi cha mẹ bật Vượt cấp từ HUD trên bản đồ, nút quay lại đưa về overview để nhìn thấy Làng Phép Cộng vừa mở. Cờ reveal chờ được lưu theo hồ sơ bé; lần vào overview tiếp theo phát reveal một lần rồi xóa cờ chờ.
- Overview chỉ đặt một cặp `chosenAvatarId` + Nene trên đảo đích hiện hành. Trước đây mỗi đảo đang mở đều tự thêm một cặp, nên khi mở Phép Cộng bản đồ hiện hai bé và hai Nene.
- Canvas/manual QA cho reveal và bố cục nhân vật vẫn chờ Founder kiểm tra; không xem ảnh đính kèm là nghiệm thu.

## Quyết định trình tự và mở đảo

- Overview sắp các landmark trái sang phải, hàng trên xuống dưới: **Rừng Số Học → Làng Phép Cộng → Sông Phép Trừ** ở hàng trên; ba đảo còn lại ở hàng dưới. Rừng ở góc trên trái, Phép Cộng đứng ngay sau nó trên bản đồ.
- Với hồ sơ thường, Làng Phép Cộng mở khi đã hoàn thành toàn bộ **18 placement Rừng** hiện hành, gồm xe buýt `nf_018` và Boss `nf_010`. Fast-track hiện hành giữ quyền bỏ qua khóa phục vụ thử nghiệm.
- Khi bé quay từ đường Rừng về overview sau điều kiện mở, landmark Phép Cộng chuyển từ xám sang màu. Reveal chạy một lần theo hồ sơ bé và có bản rút gọn khi reduced motion bật. Các đảo khác chưa đổi điều kiện khóa.
- Chạm landmark Phép Cộng đưa bé vào `region-level-path?regionId=addition_village`, một màn riêng không chồng node lên overview. Nút quay lại giữ focus/scroll theo vùng.

## 19 placement của Làng Phép Cộng

Các nội dung là bài luyện bổ trợ phép cộng đến 20, dùng các profile A02–A06 đã có. Tên câu chuyện/đạo cụ không tuyên bố trùng trang SGK cụ thể.

| Node | Profile | Trạm trên đường đi | Cách chơi |
|---|---|---|---|
| `av_001–av_004` | A02 | Nhảy qua lối mòn · Bước tới vườn dâu · Qua cầu quả táo · Tới cổng làng | Nhảy tiến trên tia số với số đầu/bước khác nhau. |
| `av_005–av_008` | A03 | Đếm giỏ quả · Tìm số còn thiếu · Giúp bạn sóc nhặt quả · Lấp đầy giỏ mây | Tìm tổng hoặc số hạng còn thiếu trong phép cộng. |
| `av_009–av_011` | A04 | Chọn phép tính đúng · Gom quả vào rổ · Quầy hàng tí hon | Chọn biểu thức cộng khớp câu chuyện. |
| `av_012–av_014` | A05 | So hai giỏ quả · Giỏ nào nhiều hơn? · Cân bằng quầy hàng | So sánh hai phép cộng bằng `>`, `<`, `=`. |
| `av_015–av_018` | A06 | Gom quả qua hai lượt · Chuẩn bị tiệc làng · Giúp mèo con bán hàng · Bữa tiệc vườn quả | Tính lần lượt hai bước cộng, kết quả trong phạm vi 20. |
| `av_019` | BossRun | Thử thách Sư Tử Vàng | Mười lượt chọn ngẫu nhiên, 10 game khác nhau từ 18 trạm trước; identity Sư Tử Vàng, thưởng completion một lần. |

Mỗi trạm dùng số thứ tự placement, tên bảng gỗ, trạng thái khóa/đang mở/đã qua, nhân vật đã chọn và Nene. Lượt chơi vẫn đi qua validator/attempt/reward hiện có. Replay tạo practice blueprint với seed; fallback không làm gãy scene.

## Bối cảnh và animation

- Dùng landmark Làng Phép Cộng canonical đã có trên overview. Đường đi dùng background mới: vườn cây ăn quả, nhà làng, hàng rào hoa, cầu nhỏ và lối đá sáng màu chạy qua phần dưới; giữa màn giữ khoảng trống cho route và bé.
- Runtime giữ tỉ lệ ảnh theo chiều cao viewport, tái dùng hữu hạn các panel nền khi vuốt xa và cắt node ngoài khung nhìn. Không kéo ngang một panel thành cả con đường. Cụm sparkle nhỏ nhấp nháy/bồng bềnh dọc route; reduced motion tắt chuyển động lặp.
- **Reveal khi mở:** ghi cờ đã xem trước khi phát animation; landmark màu hiện ở vị trí cố định, ánh sao ấm mở dần và sparkle bung nhẹ trong khoảng 620–780 ms. Âm ba nốt chuông ngắn đi cùng lời mời tiếng Việt; không thay luật mở khóa hay làm lệch các landmark khác.
- **Chọn đảo:** avatar đúng `chosenAvatarId` nhún/nhảy qua cổng, Nene xoay/vẫy; sau đó overview chuyển sang path riêng. **Di chuyển giữa node:** avatar/Nene nhảy theo route có squash nhẹ hiện hành. **Boss:** `BossRun` dùng Sư Tử Vàng, mười biểu tượng quả táo tiến độ và nền đảo Cộng; các lượt chọn tái dùng game A02–A06.
- Sound cue dùng Web Audio tạo tại chỗ, theo cài đặt mute/effects; không fetch nhạc hoặc thêm ENV. Giọng dẫn vẫn theo voice service, không tự bật speech trong lúc người dùng đang nhập.

## Asset register

- Reuse: `island_addition_village`, ảnh xám khóa cùng landmark, `wooden_sign`, lock/cloud, sparkle/glow, HUD, selected avatar/Nene, số và dấu toán, fruit token, Sư Tử Vàng và apple reward hiện có.
- New: [`addition-village-path-tile.png`](../../../apps/game/public/assets/phase-03/addition-village-path-tile.png), 1774×887 opaque PNG cho path/gameplay/Boss backdrop; [`addition-badge-v1.png`](../../../apps/game/public/assets/phase-03/addition-badge-v1.png), 1292×1217 alpha PNG riêng cho phần thưởng boss. Prompt/provenance nằm ở sidecar cạnh mỗi file.
- Manifest: [`asset-manifest.json`](asset-manifest.json). Ảnh tile đã được agent xem ở kích thước đầy đủ; Founder vẫn cần kiểm tra chỗ nối, độ tương phản node, composition, art và Canvas thực tế. Không ghi status art-approved.

## Điểm đã nối trong source

- `WorldMapScene`: thứ tự landmark mới, trạng thái mở Phép Cộng, reveal lưu một lần, enter/return theo vùng, catalog/focus riêng, path background, recycling/culling, actor animation.
- `regionPath`: catalog offline 18 Rừng / 19 Cộng, blueprint resolver Addition và điều kiện kiểm tra unlock.
- Shared content: 19 blueprint tĩnh cho offline mode, dùng chung compiler A02–A06 và practice generator.
- Game/API: catalog fallback region Cộng; complete-level validator nhận blueprint static; server kiểm completion Rừng và thứ tự placement Cộng; BossRun truy vấn đúng region; Addition reward có badge ID riêng và VictoryScene hiển thị badge vườn quả.
- Gameplay backdrop cho level thuộc `addition_village`; chime mở đảo qua sound service.
- Visual revision thay đổi theo source + toàn bộ assets; ảnh cũ trong modal game mất hiệu lực. Chụp thumbnail thật mới chưa được browser/Founder review và đang pending.

## Một lượt review Founder cần làm

1. Từ profile thường hoàn thành đủ 18 trạm Rừng, quay ra world overview: kiểm tra vị trí sáu đảo, Cộng chuyển màu/reveal một lần và âm chuông; refresh/re-enter để chắc reveal không lặp.
2. Chạm Cộng: xem seamless tile ở cạnh nối khi cuộn xa, đường đá không méo, node không bị crop, touch/pan không mở nhầm node, badge Boss nằm ở `av_019`.
3. Chơi nhanh một mẫu A02, A03, A04, A05, A06; kiểm câu dễ đọc, số/đáp án/đạo cụ phù hợp và avatar đúng nhân vật bé chọn.
4. Mở thử Boss Sư Tử Vàng: 10 lượt, không trùng game nếu còn đủ lựa chọn, actor/ảnh táo/bối cảnh đúng chủ đề; thử mute/effects và reduced motion.
5. Gửi ảnh/video hoặc comment theo node/art/motion; giữ checklist art/runtime/UX ở `pending` cho đến khi xử lý xong.

**Chưa làm trong gói này:** sửa blueprint 17 game Forest theo góp ý sau manual QA; tạo mockup ảnh màn hình; thay đổi luật mở các đảo Trừ/Hình/Đo/Thời gian; nạp 19 placement Addition vào database production. Catalog runtime fallback chạy được khi database trống, còn publish DB là thao tác tích hợp riêng.

## Đường đi riêng theo đảo — Founder 05/10/2026

Mỗi đảo được có hình dáng path, khoảng cách trạm, nhịp cao độ và bước nhảy riêng để đa dạng theo địa hình. Chỉ component node, bảng tên dưới node `(0,80)`, kích thước, typography, hit area và quy cách mỹ thuật phải đồng nhất theo AGENTS §22. Không ép toàn bộ map dùng bước ngang 260px của Rừng.

Làng Phép Cộng hiện dùng `REGION_PATH_CONFIGS.addition_village`: trạm đầu x=270, bước ngang290px, nhịp y ở canvas cao1080 là `[680,620,710,580,670,590,460,580,470,360,690,580,700]`, lặp theo catalog và co theo chiều cao; đuôi cuộn300px. `layoutPath(catalog,height,regionId)` và `pathWidth(levels,regionId)` cùng chọn cấu hình vùng khi vào đảo, resize hoặc revalidate catalog. Bé vẫn nhảy tới đúng tọa độ node bằng hop component chung, có reduced motion. Giữ catalog/revision/placement Admin hiện hành; sửa đường đi không thay nội dung game hay đáp án.

Reuse toàn bộ asset hiện có; không ENV, key, schema hoặc migration mới. Founder manual QA hình dáng đường đi, khoảng cách, cuộn cuối tuyến, resize và bước nhảy còn pending. Gallery fingerprint tự invalidation theo source Game; không tự browser capture.
