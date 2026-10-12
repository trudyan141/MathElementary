# Phase 3 — chốt tuyến Núi, làm Lâu Đài và nghiệm thu sáu đảo

Tài liệu review tiếng Việt cho Founder. Đây là bản kế hoạch trong workspace; môi trường không cung cấp Antigravity Interactive Artifact Plan native. Giữ nguyên [plan Núi](measurement-mountain-founder-review-2026-10-09.md) và mọi quyết định/game đã duyệt. Trạng thái, xác nhận Founder và bằng chứng API nằm duy nhất ở [nhật ký Núi](../../CHANGELOG.md#measurement-mountain-plan-2026-10-09).

## Mục tiêu kế tiếp

Chốt một tuyến Núi trên game của bé: **overview → đường Núi → game đã publish → boss mười nhiệm vụ → thưởng → trở về overview**, rồi làm [Lâu Đài Thời Gian theo plan riêng](time-castle-founder-review-2026-10-11.md). Bảng G5 bên dưới là tiêu chí đối chiếu phần còn thiếu; kiểm evidence hiện hành ở nhật ký trước khi làm, không dựng lại capability/snapshot đã có. Không sửa lại các trò đã được Founder kiểm chỉ để làm tích hợp, không tạo thêm bản sao game và không ép số trạm theo bảng lịch sử.

Phân biệt ba việc: game publish trong Kho game; bản đồ publish trong Admin; đảo được client phục vụ và mở theo progression. Có renderer chạy được trong saved preview chưa chứng minh đảo đã vào tuyến chơi của bé. API local cũng chưa chứng minh production đã deploy.

## 1. Hoàn tất kết nối Núi — gate G5

| Việc | Bé thấy/làm | Cách triển khai và điều kiện hoàn thành |
|---|---|---|
| Đối chiếu map Admin | Đi đúng đường Núi V2 đã duyệt, thấy đúng các trạm hiện hành | Kiểm head/revision bản đồ qua Admin/API có quyền khi triển khai. Nếu đã publish thì dùng nguyên revision; nếu chưa thì chỉ hoàn tất publish trong phạm vi Founder cho phép. Không suy map=null ở public API thành chưa có bản đồ trong DB. Không dựng tuyến từ bộ proposal trong source. |
| Mở capability đồng bộ | Núi có thể vào được khi đủ điều kiện, không hiện thông báo đang xây nữa | Nối `AUTHORED_MAP_REGIONS`, backend runtime release và map availability theo cùng contract Sông/City. Tôn trọng Admin active/open/published, đúng một boss và đủ nguồn hợp lệ. Kiểm bản đồ thực trước khi bật release; không hardcode mở chỉ vì game đã publish. |
| Nối overview/path | Bấm Núi, avatar đã chọn nhảy tới trạm và vào đúng trò | Mở rộng helper snapshot/cache/WorldMap đang phục vụ Sông/City; đọc revision/placement từ Admin. Prefetch tại overview, dựng từ snapshot publish có provenance, revalidate nền; empty/closed không phục hồi game cũ. Background V2 lặp đúng tỉ lệ, panels tuần hoàn và node culling; node/bảng tên dùng chuẩn chung. |
| Quyền vào đảo | Bé hoàn thành boss City hoặc dùng Vượt cấp chung thì được vào Núi đã released | Dùng progression và quyền theo childId hiện có; không tạo toggle riêng Núi. Guest/sai chủ không thay quyền. Mở sớm không ghi completed, không cấp thưởng. Giữ các đảo trước. |
| Game và boss | Mỗi trạm thường hai lượt; boss lấy mười game khác nhau đúng revision | Trạm lấy blueprint publish/API; cùng renderer với Admin preview. Boss/proof giữ pool đã duyệt và pin history. Kiểm tên/ID/order/revision thực, cache timeout/retry, nghỉ/quay lại không đơ Canvas; không dùng catalog source riêng. |
| Kết quả/chinh phục | Yeti mở cửa, sau đó bé nhận thưởng và trở về overview | Kiểm reward/badge lần đầu đúng một lần, replay không thưởng trùng, wrong-only retry/history/summary giữ revision. Cờ/cửa/nút đã sửa dùng cùng runtime. Kiểm celebration chung có context Núi, reveal/mở vùng kế tiếp chỉ theo release/progression chung. |
| Ảnh thư viện và bàn giao | Admin thấy ảnh đúng hình hiện hành | Dùng batch hoặc Thử lại ảnh, chờ server confirm; không coi invalidation là đã chụp ảnh mới. Founder manual tuyến client desktop/mobile, pause/resize/reduced motion, âm thanh/mute, replay và guest/Google. Source checks không thay nghiệm thu thực tế. |

**Điểm chốt:** không yêu cầu Founder duyệt lại gameplay đã chốt. Chỉ review phần kết nối/path/kết quả thực tế còn chưa có bằng chứng. Quyền browser không kế thừa; tác vụ hiện tại kiểm bằng source và public API, không điều khiển browser. Admin write/release/deploy cần đúng phạm vi chỉ đạo khi thực hiện.

## 2. Lâu Đài Thời Gian — gate G6/3.D–3.E

Sau khi G5 Núi đạt, triển khai [plan riêng Lâu Đài Thời Gian](time-castle-founder-review-2026-10-11.md): đề xuất12trạm thường+1boss, TC-N1 lắp hai kim và TC-N2 lịch hẹn hai bạn; từng trạm có thao tác/feedback/art/Admin/replay. Plan giữ bảng đối chiếu đủ các ý tưởng tại [plan mở rộng](founder-review-plan-2026-10-03.md#đảo-6--lâu-đài-thời-gian-18-placement-đề-xuất). Số18 là proposal lịch sử, không bắt buộc làm đủ hoặc thành catalog độc lập.

- **Bối cảnh:** tháp đồng hồ, sân lâu đài và lịch tuần; chọn actor/boss theo cast canonical, không bê đạo cụ xưởng Núi sang nếu không hợp.
- **Kiến thức vừa sức:** giờ đúng với kim phút ở12; thứ trong tuần; hôm qua/hôm nay/ngày mai từ dữ kiện đề. Chỉ dùng truy vấn lịch/ngày khi đã chốt giới hạn, tránh biến thành bài tính ngày tháng phức tạp.
- **Bản sắc mới:** tối thiểu một nhiệm vụ thực sự mới; plan riêng đề xuất lắp/chấm vai trò hai kim và xếp/chấm lịch hẹn đồng thời của hai bạn. Ý tưởng lật từng tờ lịch để đến ngày hẹn vẫn giữ làm ứng viên; riêng lật lịch của K3 cũ không được tính là game mới nếu chỉ đổi skin. Các ứng viên phải được review trước mechanic/generation phụ thuộc.
- **Từng màn:** ghi bé nhìn gì, chạm/kéo ra sao, đích thả rõ, đúng/sai giữ gì, animation có diễn tiến, câu nói ngắn dễ hiểu, cỡ chữ/số thật và asset hợp bối cảnh. Reuse canonical UI/avatar/actor khi phù hợp; tạo mới gap độc lập, không crop mockup.
- **Thứ tự:** kiểm kê source và assets → plan tiếng Việt review → map/concept → production gap → code từng màn → mẫu Tạo/Sửa/OCR/compiler/replay/Admin draft → Founder manual → publish placement; boss và release là gate riêng. Game thường hai lượt, SGK tùy chọn.

## 3. Nghiệm thu sáu đảo — 3.F

Khi đảo cuối đã nối client, kiểm toàn tuyến bằng catalog Admin hiện hành, không ép tổng110/111 lịch sử. Bao gồm: release/progression/Vượt cấp; snapshot/offline/hide/delete/revision; chấm và retry/history; boss mười nguồn; reward/badge một lần; avatar/cosmetics; gallery server-confirm; touch/mobile/rotate/pause/reduced motion; tải asset/texture/âm thanh và lỗi timeout hữu hạn. Các game/đảo đã nghiệm thu chỉ kiểm hồi quy luồng chung, không tự mở lại scope art.

Chốt evidence source và Founder manual riêng; local khác production. Deploy/commit/push là bước riêng theo chỉ đạo, không tự suy từ việc publish trong Admin. Chỉ đóng Phase3 sau nghiệm thu cả sáu đảo và các gate tích hợp cần thiết.

## Thứ tự làm đã cập nhật

1. Đối chiếu map/revision Admin và nối G5 Núi theo cơ chế chung.
2. Bàn giao tuyến Núi trên client để Founder xem; chốt ảnh gallery và release thực tế.
3. Chốt và triển khai [plan riêng Lâu Đài Thời Gian](time-castle-founder-review-2026-10-11.md), từng màn có bản sắc mới.
4. Thực hiện 3.F và bàn giao/release theo phạm vi được duyệt.

## Founder kiểm tuyến client như thế nào

1. Trong **Admin → Quản lý bản đồ → Lớp1 → Đỉnh Núi Đo Lường → Xem chi tiết**, kiểm revision và 15 trạm hiện hành. Nếu bản đồ chưa xuất bản, dùng nút xuất bản bản đồ sau khi xem đúng V2 đã duyệt; nếu trạng thái đảo đang đóng, mở/xuất bản ở quản lý bản đồ. Không tạo lại hoặc publish lại game chỉ vì bước này. Lỗi readiness phải sửa đúng lý do, không bypass.
2. Tải lại game client đang chạy (dev server hiện hành). Vào bằng flow bình thường từ trang chính → chọn hồ sơ → bản đồ thế giới; không dùng saved preview làm bằng chứng tuyến client. Nếu local game dùng5174 như các lượt trước thì dùng [client local](http://localhost:5174/), không mở URL force scene/region để bỏ progression.
3. Chọn hồ sơ đã qua boss City; nếu muốn test nhanh thì dùng **Vượt cấp chung** trong cài đặt gia đình bằng Google đúng chủ hồ sơ. Núi phải hiện màu/chọn được sau release; hồ sơ chưa đủ điều kiện và không Vượt cấp vẫn khóa. Lâu Đài vẫn khóa vì chưa xây.
4. Bấm Núi → avatar/Nene đúng nhân vật của bé di chuyển → đường V2 với đúng node/nhãn/boss. Cuộn đầu/cuối, chọn trạm hợp lệ, làm đúng/sai và hai lượt. Nút đóng trở về đúng path; quay overview rồi vào lại không mất tiến trình hoặc hiện trạm nháp.
5. Chơi boss qua mười game nguồn, kiểm cờ không che cửa/nút; đủ mười mở trạm và popup chinh phục Núi/Yeti vỗ tay → trở về overview. Thưởng/huy hiệu chỉ lần đầu, chơi lại không thưởng trùng.
6. Tải lại trang giữa lượt và sau hoàn thành; thử pause/resize/reduced motion, một lượt chạm trên điện thoại. Nếu có lỗi gửi ảnh kèm trạm/hồ sơ/bước vừa bấm. Gallery dùng nút tạo lại/Thử lại ảnh và chờ server confirm; không cần tự xuất/import ảnh.

Điều kiện để bước3 bắt đầu: public map API có `released=true`, map revision và catalog đúng; map availability Núi=true. Nếu chưa đạt, dừng ở bước1 để xử lý publication/release trong Admin, không tiếp tục test bằng preview rồi gọi client đã đạt. Nhật ký giữ kiểm chứng source/API hiện hành và phần còn pending.
