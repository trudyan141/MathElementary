# Sông Phép Trừ — kế hoạch chi tiết để Founder review

Ngày 05/10/2026. **Trạng thái sau Founder review: đã duyệt15 trạm, ba mini game mới + ba extension, concept/cast/popup và luật mở đảo; phạm vi số tăng dần trong10→đến20 cũng đã được Founder chốt. Chưa triển khai, tạo asset hoặc publish Admin.** Làng Phép Cộng đã được Founder nghiệm thu; Founder cập nhật tuyến Admin hiện tại **15 trạm**, đã xác nhận bằng catalog API local; không mở lại nghiệm thu đảo đó. Plan này đề xuất đảo tiếp theo, không tuyên bố toàn Phase 3 hoàn tất.

Môi trường hiện không cung cấp công cụ Antigravity Interactive Artifact Plan native có `RequestFeedback: true` và `UserFacing: true`. Đây là tài liệu review tiếng Việt mở trong editor để Founder đọc/góp ý; không giả lập artifact hoặc trạng thái approval. Khi sửa theo comment, chỉ sửa phần được góp ý và giữ nguyên các phần còn lại.

## 1. Phương án đã duyệt và mục còn cần làm rõ

Founder đã chốt **15 trạm: 14 màn thường + 1 boss có đúng 10 câu**, chia ba chặng bờ sông. Khoảng 11 kiểu hoạt động được xen kẽ; không dựng 15 scene mới hoặc một dãy màn chỉ khác số. Câu chuyện: **bé và Nene cùng Vịt Vàng, Rái Cá chuyển đồ qua bến, chia quà và giúp Hải Ly Bến Nước chuẩn bị ngày hội**. Phép trừ gắn với một lượng ban đầu, phần rời đi và lượng còn lại nhìn thấy rõ.

Có thể kế thừa kỹ thuật Làng Cộng: kéo thẻ/đồ vật, một container trước–sau, tia số, cân, hai chuyến, chuyển cảnh, feedback và boss. Tuy nhiên phép trừ cần minh họa **bớt đi**, không chỉ thay dấu: đồ đã giao phải rời nhóm đang đếm, không sinh lại giữa hai bước; nhảy lùi thật; phép trừ không giao hoán; mọi bước đều không âm. Không dùng thùng/giỏ đầy lên khi đề hỏi lượng giảm.

| Hạng mục | Quyết định sau Founder review | Ghi chú / phần còn mở |
|---|---|---|
| Quy mô | **Đã chốt15 trạm**, boss nằm trong15 | Thay phân bổ19 cũ cho Sông; không thêm màn để bù chỉ tiêu. |
| Miền số | **Đã chốt tăng dần: trong10 → đến20** | Trạm1–6 trong10;7–11 mở dần đến20 (trạm10 vẫn trong10 theo mẫu);12 giữ trong10;13–14 đến20; boss theo pool/range đã duyệt. Default và replay Admin giữ range từng trạm. |
| Mở đảo | **Đã duyệt hai đường**: progression bình thường, hoặc cha mẹ đã đăng nhập Google chủ động mở ngay lúc tạo nhân vật | Đảo phải xây xong/released/publish; bé chưa qua màn vẫn được cha mẹ cho mở. Không tự đánh dấu completed/trao thưởng; quyền theo childId. |
| Gameplay mới | **Đã duyệt** ba mini game mới12–14 và ba extension5/8/10 | Bắt buộc có mẫu/cấu hình/preview trong Admin để Founder manual check; không tự thay bằng game đơn giản hơn. Asset/runtime vẫn qua review từng màn. |
| Art | **Đã duyệt** bờ sông–bến chia quà–bến Hải Ly, một map tile seamless và ba nền gameplay gần; cast Vịt/Rái Cá/Hải Ly | Giữ concept đã duyệt; không tự giảm nền hoặc đổi cast. Mockup/asset cụ thể vẫn cần review. |
| Mừng chinh phục | **Đã duyệt** Hải Ly vỗ tay bằng frame thật; popup về overview | Không tự mở Hình/Đo/Thời gian khi các đảo đó chưa rollout. |

**Quy mô toàn Phase 3:** Làng Cộng hiện **15 placement published** theo API local, không phải12 source cũ. Nếu chốt Trừ15 và giữ các đảo còn lại19/18/18 thì tổng là `18 + 15 + 15 + 19 + 18 + 18 = 103`. Đây chỉ là hệ quả đề xuất, **chưa phải tổng được duyệt**. Không tự đổi các đảo khác hoặc bù node theo mốc110/111 lịch sử. Số lượng phải lấy Admin ở thời điểm rollout, không hardcode vào renderer/unlock.

### 1.1 Giải thích và quyết định đã chốt: “trong10 → đến20”

Đây là **giới hạn các số/lượng đồ vật trong bài**, không phải số trạm, số câu hay số tuổi. Số trạm đã chốt15 ở cả hai lựa chọn.

| Lựa chọn | Bé sẽ chơi gì | Ảnh hưởng đến15 trạm |
|---|---|---|
| **Tăng dần từ trong10 lên đến20 — Founder đã chọn** | Đầu đảo có8 quả, tặng3, còn5 (`8−3=5`). Sau đó có14 quả, giao3, còn11 (`14−3=11`); bài hai bến có16 kiện, giao4 còn12, giao3 nữa còn9. | Giữ ví dụ trạm7/8/11/13/14 đến20 như plan. Có khay nhóm10 để đếm dễ; trạm12 vớt lá vẫn trong10. Không bắt mọi màn sau đều dùng số lớn. |
| **Toàn đảo trong10 khi ra mắt — phương án so sánh, không chọn** | Mọi lượng ban đầu/kết quả/mốc trung gian đều0–10: thay14−3 bằng9−3; thay16−4−3 bằng10−3−2. | Vẫn15 trạm và tất cả kiểu chơi đã duyệt, chỉ đổi default/range và đề replay; không bỏ mini game mới. |

Cả hai không có số âm hoặc số vượt20. “Qua mốc10” như12−3=9 được minh họa bằng từng vật; không tự dạy thuật toán mượn chục. Phần replay phải theo range Admin của từng trạm, không tự sinh bài đến20 khi Founder chọn toàn đảo trong10. Sau giải thích, Founder đã chọn **tăng dần: đầu đảo trong10, sau đến20** qua câu trả lời trong chat05/10. Giữ range riêng từng màn như bảng; triển khai default/replay và validator trong Admin/client theo range đó. Chưa publish hoặc thêm dữ liệu trong lượt update docs này.

## 2. Căn cứ đã đối chiếu và giới hạn kiểm tra

- [Làng Cộng 12 trạm](addition-village-gameplay-review-2026-10-04.md), [bàn giao runtime](../../CHANGELOG.md#docs-migrated-addition-village-runtime-handoff-2026-10-04), xác nhận nghiệm thu ở [README Phase 3](README.md).
- Kiểm `GET http://localhost:3000/api/learning/catalog?regionId=addition_village` ngày05/10: `source=database`, **15 placement published**, boss `av_019` order15/revision `av_019_cms_import_v3`. Source `addition-island.ts` chỉ12 là baseline lịch sử, không phải catalog hiện hành.
- Ba trạm Admin bổ sung: order12 **Thêm dâu vào xe** (`gm_1791164087332_80h4j`, revision cùng ID + `_v1`, A06/two_ops/cart, 2+3+4); order13 **Giảm bớt hàng trên xe** (`gm_1791153491366_3qe0k_v1`, S05/two_ops/cart, 9−2−3); order14 **Kiểm tra táo trong giỏ** (`gm_1791165091400_l4bal_v1`, S03/two_ops/missing, ô thiếu b, op1−/op2+, journeyVersion2). Đã đọc payload/campaign qua API, chưa chơi Canvas hoặc suy rằng renderer chấm đã đạt parity cho mọi field.
- Luật mở Sông dùng published placement/campaign/boss hiện hành, không dựa count12/15, ID regex `av_*` hoặc source seed. Các game `gm_*` cũng nằm trong prerequisite/progression hợp lệ.
- Kho profile hiện có **S02 Nhảy lùi**, **S03 Trừ thiếu số**, **S04 Chọn phép trừ theo tranh**, **S05 Trừ hai bước**, **S06 Chọn dấu cộng/trừ**, legacy `subtraction`/`nf_006`, và các layout cân/ghép nhóm. Có compiler/profile chưa đồng nghĩa có minh họa/action đạt yêu cầu ở đảo mới.
- `WorldMapScene` hiện chỉ bật Rừng/Cộng, background/path/cache còn các nhánh riêng cho Cộng và fallback Rừng. Source chưa có slice Trừ hoàn chỉnh; phải tổng quát hóa theo region, tránh vào Trừ nhưng nhận catalog/nền Rừng.
- Registry có Vịt Vàng `npc_river_duck`, Rái Cá `npc_river_otter`, Hải Ly `boss_subtraction_beaver`; boss hiện có idle/blink/encourage/celebrate, **chưa có evidence frame vỗ tay**. Landmark Sông có file Phase 1; chưa thấy map tile Sông hoặc bộ nền gameplay Sông chuyên dụng.
- Đã kiểm API local đọc catalog/payload do backend Admin phục vụ, không đọc ENV, không query DB trực tiếp hoặc mở browser. Đây là evidence publish **local**; chưa kiểm Admin UI có session, Canvas, production API hoặc tiến độ từng bé. Gate trước rollout vẫn phải ghi snapshot/version/placement thực tế của môi trường phát hành.
- Các ví dụ dưới đây đúng về toán, là bài luyện bổ trợ; không gán trang/chủ đề SGK chưa kiểm. Chỉ dùng KNTT theo nguồn dự án; đối chiếu sách áp dụng khi dẫn bài/trang hoặc chọn nội dung còn chưa chắc. Không bắt Founder chờ audit toàn SGK để review ý tưởng.

## 3. Flow mở Sông sau Làng Cộng

### 3.1 Bé hoàn thành Làng Cộng lần đầu

1. Bé hoàn thành boss Cộng đang chơi đúng published revision; hệ thống chấm, lưu và trao thưởng theo campaign hiện hành, chống trao trùng.
2. Popup chinh phục Cộng hiện theo cờ firstCompletion thật và marker bền từng bé/lớp/đảo. Giữ trải nghiệm Cộng đã duyệt, không thêm popup trùng.
3. Bé bấm nút về **bản đồ thế giới**, không trở về đường Cộng. Overview dùng tiến độ đã xác nhận, prefetch catalog Trừ.
4. Nếu Sông đã rollout và có published placements hợp lệ: landmark Sông chuyển từ xám/khóa sang màu. Đề nghị reveal khoảng **3 giây** kế thừa Cộng: mây tản, khóa overlay mở/tan, vài sparkle và âm chime. Không có cửa nhỏ mới hoặc đảo nhấp nhô; chỉ đảo bé đang đứng có hiệu ứng current.
5. Không tự đưa bé vào Sông. Bé chạm Sông → fade view → đường Sông hiện từ snapshot Admin đã publish → focus trạm đầu còn mở → bé chạm trạm để nhảy tới và chơi.
6. Nếu Sông chưa rollout/không có catalog hợp lệ: giữ trạng thái chưa mở, không phát reveal giả và không khóa Canvas. Lần sau overview kiểm lại rollout/progression.

### 3.2 Những trường hợp đặc biệt

- Bé đã hoàn thành Cộng trước rollout Sông: đủ điều kiện vẫn mở Sông khi region released; reveal Sông chỉ một lần, không chúc mừng Cộng hồi tố.
- Replay/practice boss Cộng không tạo reward/unlock mới. Điều kiện đã đạt trước đó vẫn được tôn trọng.
- **Quyền cha mẹ đã duyệt:** cha mẹ đã đăng nhập Google, phiên hợp lệ và đúng chủ hồ sơ, được chọn mở các đảo **đã xây xong/released/publish ngay khi tạo nhân vật**, dù bé chưa qua bất kỳ màn nào. Giữ khả năng đổi Vượt cấp trong Cài đặt gia đình về sau. Không mặc định bật chỉ vì đăng nhập; lựa chọn theo từng childId, không mở ké hồ sơ khác.
- “Đảo đã xong” ở đây là **dự án đã hoàn thiện và publish đảo**, không yêu cầu bé đã hoàn thành đảo. Guest/chưa đăng nhập hoặc phiên không đúng chủ không có quyền tự đổi gate. Backend kiểm quyền/progression, không chỉ mở UI client.
- Mở bằng quyền cha mẹ chỉ thay availability; không ghi completedLevels, không thưởng/sao/huy hiệu, không hiện popup chinh phục. Đảo chưa triển khai/publish vẫn khóa. Source hiện có Vượt cấp ở Cài đặt gia đình; chưa thấy lựa chọn này ở CharacterSelectScene, nên gói triển khai phải bổ sung hoặc nối lựa chọn trong flow tạo hồ sơ, không claim đã có sẵn tại bước tạo nhân vật.
- Mỗi childId có tiến độ, region đang đứng, scroll/focus và marker riêng. Đổi bé không dùng catalog focus/marker của bé trước.
- Mất mạng: snapshot từng tải từ Admin đã publish còn dùng được theo policy hiện hành; chưa có snapshot thì chờ/thử lại hữu hạn. Không lấy source catalog làm nội dung thay thế. Trạng thái API rỗng/hidden/deleted phải được tôn trọng khi nhận được.
- Resize, pause/resume, giảm chuyển động, audio lỗi: finalize reveal một lần, trả input; reduced motion hiện trạng thái available tĩnh. Marker chỉ chốt khi sequence hoàn tất hoặc kết thúc bằng đường phục hồi an toàn.

```mermaid
flowchart TD
  P[Cha mẹ Google đúng chủ chọn mở đảo lúc tạo hồ sơ] --> E
  A[Boss Cộng đạt điều kiện campaign] --> B[Lưu tiến độ và trao thưởng một lần]
  B --> C[Popup chinh phục Cộng nếu lần đầu]
  C --> D[Bé bấm về overview]
  D --> E{Sông đã rollout và publish hợp lệ?}
  E -->|Chưa| F[Giữ chưa mở, bé vẫn dùng được bản đồ]
  E -->|Có| G[Reveal Sông một lần hoặc trạng thái tĩnh]
  G --> H[Bé chạm Sông]
  H --> I[Đường Sông từ snapshot Admin, revalidate nền]
  I --> J[Trạm thường, kết quả, retry câu sai]
  J --> K[Boss Hải Ly 10 câu]
  K --> L[Thưởng và popup chinh phục Sông lần đầu]
  L --> M[Về overview, chỉ mở vùng kế đã rollout theo progression]
```

## 4. Bản đồ Sông và bố cục các màn

### 4.0 Admin tạo map trước, client tải map sau

Đây là yêu cầu Founder cập nhật trong lượt review: **map và nội dung Sông đều phải có trong Admin trước khi client load**. Admin có cấu hình map versioned gồm background canonical, layout đường/tọa độ và nhịp hop, placements theo thứ tự, boss/prerequisite/rollout. Nút preview dùng đúng cấu hình ấy, sau review mới publish revision map và game/placement liên quan. Source client chỉ chứa engine/layout renderer và registry asset, không sở hữu một map/catalog Sông riêng.

Hiện source có region metadata/placement editor nhưng chưa tìm thấy editor map + immutable map revision. Plan vì vậy bổ sung gói **Admin cấu hình bản đồ vùng**; không giả rằng màn này/API map đã có. Cho phép nhập số lượng/tọa độ trạm từ placements, chọn tile/nền và preset đường, preview/focus/node/hop, validate safe area rồi publish. Artwork vẫn là asset generator độc lập; “tạo map Admin” là lưu/publish cấu hình dùng asset đó, không vẽ background bằng ảnh mockup.

Client có thể hiện **snapshot Admin đã publish** tạm trong memory/local storage để vào map nhanh; nếu cần snapshot đóng gói lần đầu thì chỉ export từ revision Admin đã publish, có provenance/revision/expiry, không source viết tay. API gọi xong **thay snapshot tạm bằng response mới hợp lệ**, cả map/layout/thứ tự/game mới/ẩn/xóa. Empty catalog có hiệu lực và phải xóa trạm tạm, không fallback làm sống lại. Response lỗi/network timeout khác response rỗng: giữ snapshot hợp lệ theo policy và có retry rõ. TTL30s, timeout8s, dedupe theo vùng; giới hạn cache, kiểm child/scene/region/request epoch.

Khi map đang fade/hop, nhận API thì xếp pending update, đợi fade hoàn tất hoặc deadline phục hồi hữu hạn rồi apply atomically, trả input và focus đúng node còn hợp lệ. Không ghi đè run gameplay đã bắt đầu: run giữ immutable revision cũ để chấm/retry, chỉ map/catalog hiện hành nhận bản mới. Chi tiết payload/API đề xuất ở [handoff](subtraction-river-delivery.md), chưa triển khai.

### 4.1 Overview và đường đi là hai view riêng

Overview giữ hàng trên **Rừng → Cộng → Trừ**, hàng dưới Hình → Đo → Thời gian. Reuse landmark canonical Sông, lock rời và biểu tượng trạng thái hiện có. Không đặt node gameplay trên overview.

**Tham chiếu bắt buộc — Founder sửa hướng mỹ thuật 05/10/2026:** Trước khi viết prompt hoặc generate đường Sông, phải mở và xem trực tiếp cả hai background đang dùng trong runtime:

- [Rừng Số Học — forest-path-panoramic.png](../../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.png) — bản PNG nguồn để tham chiếu; client tải [forest-path-panoramic.webp](../../../apps/game/public/assets/phase1/backgrounds/02/forest-path-panoramic.webp).
- [Làng Phép Cộng — addition-village-path-tile.png](../../../apps/game/public/assets/phase-03/addition-village-path-tile.png), kèm [sidecar nền Cộng](../../../apps/game/public/assets/phase-03/addition-village-path-tile.prompt.md).

Hai nền là chuẩn trực tiếp về camera panorama ngang, tỷ lệ cảnh, chất liệu gouache/storybook có chi tiết và phân lớp xa–giữa–gần. Rừng/Cộng là chuẩn camera panorama ngang, chất liệu và tỷ lệ phong cảnh, không bắt buộc Sông cũng đi trên đất. Theo góp ý mới của Founder05/10/2026, Sông lấy **con sông lớn làm cảnh chính, cầu chạy ngang làm dải di chuyển phía dưới**. Mặt cầu rộng, trống, có phối cảnh phù hợp để runtime đặt node/bảng tên và cho bé/Nene đi trên cầu; nước nhìn rõ phía sau và dưới cầu. Giữ chiều sâu nhiều lớp, không đổi thành camera gameplay nhìn gần hoặc phóng đại node/nhân vật. Vị trí và độ uốn đường riêng Sông vẫn được phép theo layout Admin; không sao chép nguyên đường Rừng/Cộng. Background không chứa node, bảng tên, chữ, avatar/Nene hay UI; các thành phần ấy dùng component/asset runtime riêng. Landmark Sông ở overview và mockup path cũ không thay thế hai tham chiếu này. Tham khảo để tạo art độc lập, không crop/collage/extract pixel.

**Background-only — Founder 05/10/2026:** Khi yêu cầu là “background/nền map”, kể cả ảnh concept để review, chỉ generate phong cảnh môi trường và dải đường trống. Tuyệt đối không có header/title/banner/khung giấy, chữ/số, sao thưởng, sồi thưởng/counter, HUD, nút đóng/quay lại, node trạm/đĩa tròn/bảng tên/khóa/halo/badge, avatar, Nene, NPC hoặc boss. Không vẽ placeholder cho các phần này. Sao/sồi ở đây là biểu tượng thưởng, không phải lý do bỏ toàn bộ cây cối tự nhiên khỏi cảnh. Chừa khoảng trống bằng bố cục phong cảnh, không vẽ UI vào đó. Runtime ghép các asset/component riêng từ dữ liệu Admin. Prompt background chỉ reference hai nền runtime Rừng/Cộng; không đưa ảnh nhân vật hoặc full-screen UI làm reference cho job này. Mockup tổng hợp màn UI là deliverable riêng, chỉ tạo khi có yêu cầu rõ ràng; không dùng prompt tổng hợp để dựng background và không dùng ảnh tổng hợp làm texture nền.

Đường Sông theo góp ý Founder05/10/2026 là **một cây cầu chạy ngang trên con sông lớn**, thay concept lối đất men bờ trước đó. Node đặt trên mặt cầu, không nổi trong nước. Chỉ một cặp avatar đúng `chosenAvatarId` + Nene đứng/di chuyển ở node hiện hành. Node dùng đúng component Rừng/Cộng; không thêm icon thuyền/rổ/cá lên node hoặc landmark nhiệm vụ theo từng trạm. Cảnh nước và lau sậy tạo khác biệt; nhiệm vụ đặc thù thể hiện trong gameplay.

| Chặng | Trạm | Cảm giác cảnh | Vai trò học |
|---|---|---|---|
| Bến đầu nguồn | 1–4 | Bờ cỏ sáng, nước mint/xanh dịu, bến gỗ nhỏ | Nhảy lùi, lấy bớt, đếm phần đã đi, ghép phép trừ. |
| Bến chia quà | 5–8 | Bờ rộng, khay/quầy giao đồ trong gameplay | Chọn lượng còn, cân hai nhóm, trừ đến 20, lấy bớt cho bằng nhau. |
| Khúc sông Hải Ly | 9–15 | Dòng nước êm, gỗ/đá mềm, sân bến ngày hội | Cộng/trừ theo hành động, hai lần bớt, boss tổng hợp. |

**Map chỉ cần một nền tile seamless ngang** dùng xuyên tuyến, không tạo 15 background. Bố cục chặng thể hiện bằng nhịp đường và nhiệm vụ; không ghép ba ảnh không khớp mép. Hai mép tile phải khớp nước, mặt cầu, nhịp trụ và lan can, không bake node/chữ/avatar vào ảnh. Runtime recycling 2–3 panels O(1), giữ tỉ lệ, culling trạm ngoài viewport. Không kéo một ảnh rộng ra toàn path.

Đề nghị nhịp đường Sông khoảng 280–310px mỗi bước, cao độ uốn chậm thay vì zigzag gắt; tham số sẽ chốt qua mockup và manual QA, không coi đây là tọa độ đã duyệt. Avatar/Nene di chuyển dọc mặt cầu; quỹ đạo hop không làm chân rơi khỏi mặt cầu, không bơi hoặc rơi xuống nước khi sai. Cao độ và khoảng trống node/bảng phải chốt lại theo mặt cầu trong Admin preview, chưa coi thông số draft hiện tại là layout đã nghiệm thu.

### 4.2 Chuẩn node và điều khiển phải giữ

- Bảng gỗ dưới node `(0,80)`, rộng188, cao `max(46, label.height+12)`; label17px Baloo2/Fredoka, màu kem, stroke nâu3, wrap174, căn giữa. Container `[glow, disc, numberText, plate, label, badge, lock, hit]`; zone `(0,14,170,170)`. Không đổi bảng sang cạnh node trên mobile.
- Close gỗ góc trái trên: `safeX = round(max(90,min(220,(width-1920)*0.15+90)))`, `safeY=110`, visual76×76; vùng chạm đáp ứng cả chuẩn close và touch chung, không bị HUD đè.
- Gameplay landscape desktop/tablet/mobile; portrait dùng rotate-state giữ tiến độ. Không ép toàn sân nhỏ lại chỉ để giữ bố cục desktop.
- Yêu cầu ngắn bằng tiếng Việt và phép tính vẫn hiện để chơi khi mute; autoHints OFF, requirements ON. Voice nhắc sau3s chỉ khi bật hints.

### 4.3 Ba nền gameplay được đề nghị

1. **Bờ sông gần** — trạm1–4: đất tiền cảnh rộng, nước ở trung cảnh, vùng đá bước nhìn rõ; trời/cây xa nhẹ. Không để rễ/lau che các vị trí đáp án.
2. **Bến chia quà** — trạm5–8: mặt sân khô có chỗ đặt khay/cân/giỏ, bến nước phía sau. Các props thao tác là asset rời, không bake vào nền.
3. **Bến Hải Ly** — trạm9–15: vùng rộng đặt thuyền hoặc hai điểm giao hàng; sân boss dùng cùng nền, chỉ đổi props/cast. Không biến boss thành màn đánh nhau.

Trong cả ba nền: bảng yêu cầu phía trên trong lòng giấy thật; sân thao tác giữa; avatar/Nene ở vùng riêng; NPC cạnh đạo cụ; khay đáp án dưới nhưng không sát mép; không để chữ/nhân vật che số lượng. Nền dùng góc nhìn gần thống nhất với props, không lấy background path xa làm sân thao tác.

## 5. Danh sách15 trạm đã chốt — miền số tăng dần trong10→đến20

`sr_001–sr_015` là **ID đề xuất**, phải kiểm trùng Kho Admin trước khi cấp; số thứ tự không suy ra boss. Kho thực tế có game phù hợp thì dùng ID/revision đó và chỉ tạo placement, không tạo bản trùng. Mẫu legacy subtraction không gọi là S01 vì catalog hiện chỉ xác nhận S02–S06.

| Trạm | Tên cho bé | Mini game/căn cứ | Ví dụ | Mức và nền |
|---|---|---|---|---|
| 1 | Lùi về bến cỏ | S02 — nhảy lùi, kế thừa đá của av_001 | 7−3=4 | Chiếc lá; bờ sông |
| 2 | Quà cho Vịt Vàng | Legacy subtraction/nf_006, kéo bớt đồ | 8−3=5 | Chiếc lá; bờ sông |
| 3 | Rái Cá đã mang mấy quả? | S03 thiếu phần lấy đi; cùng container trước–sau | 7−□=4, □=3 | Chiếc lá; bờ sông |
| 4 | Kể chuyện ở bến | S04 tranh–phép trừ, kế thừa recipe | 6−2=4 | Chiếc lá; bờ sông |
| 5 | Giao giỏ còn lại | Extension ghép lượng còn với đơn hàng | 9−4=5; 7−3=4 | Chiếc lá; bến chia quà |
| 6 | Hai khay sau khi chia | Cân/compare_expression, thêm hỗ trợ hai vế trừ | 8−3 > 7−4 | Cành cây; bến chia quà |
| 7 | Khay táo của Rái Cá | S03 thiếu kết quả, khay nhóm mười | 14−3=11 | Cành cây; bến chia quà |
| 8 | Lấy bớt cho bằng nhau | Extension cân bằng chủ động theo phép trừ | 12−□=9, □=3 | Cành cây; bến chia quà |
| 9 | Chuyến nào thêm, chuyến nào bớt? | S06 — chọn dấu theo hành động | 8−3=5 và 5+2=7 | Cành cây; bến Hải Ly |
| 10 | Thuyền qua hai bến | S05/extension journey hai bước trừ | 10−3=7; 7−2=5 | Ngôi sao; bến Hải Ly |
| 11 | Chia quà ngày hội | S05 hai bước, bài đến20 | 16−4=12; 12−3=9 | Ngôi sao; bến Hải Ly |
| 12 | Vớt lá trên sông | **Mini game mới**: chọn/lấy bớt vật trên mặt nước bằng vợt | 9−4=5 | Cành cây; bờ sông |
| 13 | Hải Ly chuyển gỗ khỏi bè | **Mini game mới**: chọn lô gỗ cần lấy đi rồi chuyển bằng cần gỗ | 15−5=10 | Ngôi sao; bến Hải Ly |
| 14 | Chọn nhánh sông giao hàng | **Mini game mới**: tính phần còn và chọn nhánh theo đơn hình | 12−5=7, đi bến cần7 | Ngôi sao; bến Hải Ly |
| 15 | Ngày hội Hải Ly | Boss manifest published, đúng10 câu | Tổng hợp các kiểu1–14 | Ngôi sao; bến Hải Ly |

Mức Chiếc lá/Cành cây/Ngôi sao là mục tiêu nhận thức, không phạt bé vì tốc độ thao tác. Phần thưởng và số lượt chơi giữ policy campaign hiện hành, chỉ chốt tham số khi kiểm Admin; không tự đặt giá thưởng mới.

## 6. Kịch bản chi tiết từng màn

### Trạm 1 — Lùi về bến cỏ

Bé/Nene đứng ở đá7. Bảng ngắn “Từ7, lùi3 bước”. Ba đá đáp án3/4/5 xáo vị trí ở khay; bé kéo đá4 vào điểm kết thúc đang thiếu hoặc chạm chọn rồi chạm đích. Chưa nhảy tới đáp án trước khi bé trả lời. Đúng: nhảy qua6 →5 →4 về bờ; mỗi lần đáp đá nén nhẹ/gợn nước nhỏ, tiếng bước đá mềm; phép tính hoàn tất sau sequence. Sai: đá về khay, Nene nghĩ/động viên, avatar vẫn ở đá7, không rơi nước.

Replay: `0 ≤ b ≤ a ≤10`, điểm cuối không âm, tránh bước0 ở mẫu nhập môn; đáp án và vị trí xáo có seed. Tia số có thứ tự nhất quán, hướng lùi thật về số nhỏ, không đảo ý nghĩa theo vị trí camera. Dùng number_stone/chữ số/action avatar canonical; bờ suối Rừng chỉ reuse nếu đúng góc nhìn và palette.

### Trạm 2 — Quà cho Vịt Vàng

Founder sửa06/10/2026: màn này phải đơn giản cho bé Lớp1. Một rổ có8 táo bên trái; bên phải chỉ có Vịt Vàng đang cầm rổ nhỏ. Không Rái Cá hoặc rổ nhận khổng lồ; không bước xác nhận lượng giao, không cho giao thừa/lấy lại rồi bấm dấu bằng.

Bé chạm một quả để tự bay sang rổ Vịt, hoặc kéo quả vào cả vùng rổ nhỏ. Mỗi lần chỉ chuyển một quả, có pop nhẹ; quả đã tặng rời khỏi rổ ban đầu. Tặng đủ3 thì tự dừng, hiện thẻ đáp án và câu ngắn “Còn lại mấy quả táo?”. Bé chọn5; phép tính hoàn tất8−3=5 sau khi trả lời đúng. Sai thẻ: động viên dịu, giữ5 táo còn lại và3 táo đã tặng để bé đếm lại; drop ngoài không tính sai toán.

Miền1≤b≤a≤10, có biến thể tặng hết còn0. Không hiển thị tổng còn lại trước đáp án, không thêm xác nhận/đơn hàng/lượt chấm phụ. Giữ avatar đã chọn và Nene chung; receiver Vịt cầm rổ là pose canonical mới, rổ trống không bake táo/số, táo runtime. Reduced motion đặt quả sang rổ tức thời; resize/retry giữ đúng lượng đã tặng. Bản lịch sử hai bước giữ riêng qua immutable revision, default mới dùng deliveryVersion2 và chỉ chấm kết quả trừ.

### Trạm 3 — Rái Cá đã mang mấy quả?

Cùng một giỏ ban đầu7 quả, giữ khoảng1s; Rái Cá lấy3 quả sang giỏ giao ngoài vùng đếm, giỏ đầu còn4. Bé điền số phần đã lấy vào `7−□=4`. Chạm giỏ để xem lại cùng diễn biến, không tạo thêm giỏ kết quả thứ hai khiến bé nhầm tổng hai giỏ. Khi câu hỏi là đếm số lấy đi, minh họa hành động là dữ kiện chủ đích, không phải auto-hint.

Đúng: Rái Cá đưa giỏ, Vịt gật/vẫy; sai: giữ cảnh cuối và cho xem lại. Miền trong10. Animation lấy từng quả~300ms, tổng sequence hữu hạn; reduced motion hiện hai mốc7→4 trong cùng vùng kèm nhóm đã giao3, cho trả lời ngay. S03 phải cấu hình đúng ô thiếu `b`, compiler/chấm không đọc nhầm kết quả4.

### Trạm 4 — Kể chuyện ở bến

Vịt và Rái Cá cùng kích thước nhỏ, cao ngang bé chơi (200px trong canvas chuẩn), đứng cùng hàng và đều cầm rổ trên tay. Chỉ boss mới được phóng lớn. Vịt cầm rổ có đủ6 bánh ngay từ đầu, giữ khoảng1s để bé thấy rõ. Sau đó2 bánh lần lượt đi khỏi rổ Vịt sang rổ Rái Cá đang cầm, rổ Vịt còn4. Bé xem diễn biến rồi kéo **thẻ phép tính** khớp tranh vào bảng gỗ: `6−2=4`, `6+2=8`, `6−4=2` được xáo. Cả6−2 và6−4 đều cho một đẳng thức đúng nhưng chỉ câu đầu khớp “đã mang2”, nên prompt/tranh phải phân biệt phần rời đi rõ ràng.

Bánh đi khỏi rổ Vịt đang cầm sang rổ nhận; chạm rổ Vịt để xem lại, không để6 bánh trên khay tách rời nhân vật; Vịt vui khi ghép đúng, sai thẻ về khay không làm mất dữ kiện. Kế thừa av_009/S04, không dùng compiler mặc định đặt đáp án đúng đầu. Miền≤10, số ít đủ lớn để đếm; props bánh reuse đúng perspective.

Các trạm5–15 dưới đây giữ đề xuất đã review để đối chiếu; bộ draft theo yêu cầu đa dạng gameplay hiện xem [report từng game](reports/subtraction-river-drafts-2026-10-06.md). Không dùng bảng này làm catalog client.

### Trạm 5 — Giao giỏ còn lại (extension được đề xuất)

Hai giỏ cùng loại quả đặt xa nhau: giỏA ban đầu9, đã giao4, còn5; giỏB ban đầu7, đã giao3, còn4. Hai đơn hàng số5 và4 nằm trên bảng bến. Bé xem trước–sau từng giỏ rồi kéo giỏ còn lại vào đúng đơn; giỏ lớn di chuyển cả container, không kéo từng quả để ghép đơn. Hai kết quả phải khác nhau trong câu ghép để không mơ hồ.

Đúng từng cặp: bảng gật/snap, NPC nhận đúng giỏ; hết hai cặp thì celebration chung. Sai: giỏ về vị trí, đơn còn trống; lưu đúng response key từng cặp để retry chỉ cặp sai. Dùng hành vi match_groups/delivery đã có nhưng **cần compiler/schema ghép phép trừ**, không nhận rằng mẫu ghép tổng đã hỗ trợ. Đây là hoạt động mới, chưa đề nghị scene ID mới; prototype quyết định có cần layout riêng.

### Trạm 6 — Hai khay sau khi chia

Cân có hai khay: trái8 quả bớt3, phải7 quả bớt4. Bé quan sát lượng còn từng khay rồi kéo dấu `>`, `<`, `=` vào ô giữa hai phép trừ. Cân bắt đầu ngang, chỉ nghiêng đúng hướng **sau trả lời đúng**, không cân sẵn làm lộ đáp án; bằng nhau vẫn ngang. Sai thì cân giữ ngang và Nene động viên.

Kế thừa av_012/cân03C; cần hai vế độc lập với op trừ, không ép schema cộng `a+b`/`b+c`. Miền trong10 trước; replay gồm cả trái lớn, phải lớn, bằng nhau. Khay/đồ thật khớp mọi toán hạng, kết quả không âm. Chime gỗ nhẹ, không tiếng còi sai.

### Trạm 7 — Khay táo của Rái Cá

Khay nhóm mười có10 táo và khay phụ4 táo; Rái Cá giao3 táo từ nhóm lẻ, còn11. Bé kéo phần giao theo yêu cầu, giữ10+1 còn lại nhìn rõ rồi điền kết quả của14−3. Đi từ bớt ở nhóm lẻ đến bớt qua mốc10 bằng **đếm vật cụ thể**, không đưa thuật toán mượn/đổi chục tự phát.

Mẫu đầu `11 ≤ a ≤20`, `1 ≤ b ≤ a−10` để phần còn≥10; biến thể qua10 chỉ bật sau Founder review, không lén sinh trong replay mẫu đầu. Dùng orchard_ten_frame nếu trung tính/đúng perspective; nếu art gắn context vườn, tạo một variant khay bến chung rồi reuse cho7/8/11. Khay mỗi ô đúng một vật, không vẽ nhiều quả mơ hồ dưới cùng một sprite.

### Trạm 8 — Lấy bớt cho bằng nhau (extension được đề xuất)

Rái Cá có12 quả, Vịt có9. Bé chuyển từng quả từ nhóm12 sang giỏ giao **tách khỏi hai khay cân** cho đến khi còn9, sau đó điền3 vào `12−□=9`. Không đưa quả sang khay9 vì như vậy khay thứ hai tăng lên và phép toán đổi nghĩa. Có thể trả quả về trước xác nhận, không khóa khi nhấc nhầm.

Cân đứng ngang trong thời gian trả lời; chỉ xác nhận cân bằng sau đáp án đúng. Đúng: hai bạn gật/vẫy; sai: giữ bố cục cho đếm lại. Replay tạo target<initial≤20, phần lấy vừa sức; không lộ counter3 khi bé còn phải trả lời. Kế thừa av_014 nhưng là **lấy bớt**, cần kiểm compiler/response và art hành động riêng.

### Trạm 9 — Chuyến nào thêm, chuyến nào bớt?

Hai câu ngắn liên tiếp trên bến: giỏ8 chuyển3 ra ngoài còn5, bé chọn dấu trừ vào `8 □ 3 =5`; rồi giỏ5 nhận2 thành7, bé chọn dấu cộng vào `5 □ 2 =7`. Lúc này hỏi **dấu**, không hỏi kết quả, nên số cuối được hiển thị có chủ đích. Tránh dùng số0 hoặc dữ kiện khiến cả dấu cùng đúng.

S06 có trong kho; chỉ reuse engine cộng cho câu thêm đúng cảnh, không đổi identity NPC. Câu2 giữ trạng thái5 từ câu1, replay có thể đổi thứ tự thêm/bớt nhưng tất cả mốc0–20, mỗi câu chỉ một dấu hợp lệ. Sai chỉ trả thẻ dấu, không tua lại cả màn; response riêng mỗi câu. Âm chuyển vào/out khác nhau nhẹ nhưng không là dấu hiệu duy nhất khi mute.

### Trạm 10 — Thuyền qua hai bến (extension journey)

Thuyền có10 kiện nhỏ. Tới bến1, bé chuyển3 kiện lên khay bờ, điền7. Giữ nguyên7 kiện trên thuyền, thuyền đi tới bến2, bé chuyển2 kiện, điền5. Chỉ đi tới bến2 sau feedback/đáp án bước1 hoàn tất; không reset thành10 hoặc dùng đáp án sai của bé làm trạng thái thực tế bước2.

Có hai response toán thật `10−3=7`, `7−2=5`. Sai bước1 cho sửa cùng instance; lần đầu sai vẫn giữ để đánh giá. Trượt tay ngoài bến không tính sai. Cảnh thuyền ở trung cảnh đủ gần đếm, kéo kiện ra khay không che avatar. **Không cho avatar tự bơi hoặc dùng xe quả làm thuyền**. Cần boat body góc nhìn phù hợp và Rái Cá đưa/nhận kiện bằng pose thật; nếu chưa đạt art, dùng khay giao hai bến trên mặt sân để giữ mục tiêu toán, Founder duyệt thay đổi.

Miền a≤10, b+c≤a. Thuyền di chuyển hữu hạn~650ms, tiếng mái chèo/nước nhỏ; reduced motion đổi mốc bến bằng fade nhẹ hoặc tĩnh, giữ cả state lẫn response.

### Trạm 11 — Chia quà ngày hội

Hải Ly chuẩn bị16 bánh: giao4 cho Vịt còn12, rồi giao3 cho Rái Cá còn9. Bé trực tiếp chuyển vật/nhóm đã được yêu cầu, điền lượng còn sau **mỗi** lượt. Hai vùng người nhận đặt ngoài khay còn lại, không che nội dung. Giữ nhóm mười để nhìn được16; sự bớt qua10 minh họa bằng vật, không ép kỹ thuật mới chưa duyệt.

Kế thừa two-stage picnic/festival và S05; không cần thêm màn puzzle cổng chỉ để kéo dài. Sau câu2 đúng, Hải Ly mở hoạt động ngày hội bằng pose vui, hai bạn vẫy. Replay `11 ≤a≤20`, b,c>0 và b+c≤a; có cấu hình giới hạn lượng kéo/nhóm để mobile không phải kéo16 lần. Compiler chấm cả hai câu, câu2 dùng lượng thật sau bước1.

### Trạm 12 — Vớt lá trên sông (mini game mới)

Một đoạn nước nông trong khung chơi có9 lá nổi thành nhóm rõ ràng; Vịt muốn bé vớt4 lá để dọn mặt nước, không bắt cá hay làm đau con vật. Bé chạm từng lá để đưa vào vợt, có thể bỏ chọn trước xác nhận. Lá chỉ trôi/bập bềnh rất nhẹ trong vùng riêng, không có timer hoặc vật chạy khiến bé khó chạm. Bấm vợt để nhấc nhóm đã chọn lên khay bờ; số lá trên nước giảm thật, rồi bé điền5 vào9−4.

Đây là **selection/removal mechanic mới trên mặt nước**, khác kéo quả vào giỏ: lựa chọn nhiều vật → xác nhận một lần → vợt nhấc phần đã chọn → trả lời lượng còn. Có state chọn/chưa chọn và undo trước confirm, vợt thật/lá/gợn nước rời. Lấy quá/thiếu không được tự sửa thành4; feedback nhẹ để bé chỉnh, chấm response số lượng và lượng còn theo contract đã review. Không hiện counter đáp án còn lại. Mẫu a≤10, b≤a, có0 còn lại; replay xáo vị trí trong vùng đếm rõ không overlap. Reduced motion lá tĩnh/vợt pose tĩnh, không đợi hiệu ứng nước. Đề nghị mechanic key mới `river_leaf_removal`; ID scene chỉ cấp sau mockup để không trùng scene hiện có.

### Trạm 13 — Hải Ly chuyển gỗ khỏi bè (mini game mới)

Bè có15 thanh gỗ xếp rõ thành3 nhóm5. Bến cần lấy đi5 thanh; bé chọn một lô gồm5 thanh, điều khiển cần gỗ một nút để chuyển lô đó lên bờ, rồi đếm10 thanh còn lại và điền15−5=10. Nhóm vẫn hiển thị **từng thanh**, không một sprite bó gỗ mơ hồ mà khai là5. Bài cao hơn có các lô2/3/5 và yêu cầu lấy đúng tổng, chọn nhiều lô trước confirm; không có phân số/cân nặng/physics khó hoặc rút thanh làm bè sập.

Đây là **batch subtraction bằng lựa chọn lô**, khác kéo từng quả: giảm thao tác nhưng giữ ý nghĩa một nhóm nhiều đơn vị; vùng chọn cả lô đủ lớn, lô được outline bằng sprite riêng, cần/bè là props thật. Sai tổ hợp trả input và cho sửa, không đánh giá theo tốc độ; đúng cần chuyển lô hữu hạn, Hải Ly pose carry/guide thật, rồi phần còn hiện đúng. Mẫu ra mắt 15−5, replay a≤20 và b≤a, các lô khớp lượng vật; không tự cho phép combination khó khi chưa review. Đề nghị key `river_log_batches`, schema nhóm, validation tập lô đã chọn và result riêng. Nếu art cần chuyển gỗ chưa đạt thì chưa qua gate màn, không giả action bằng shake.

### Trạm 14 — Chọn nhánh sông giao hàng (mini game mới)

Thuyền có12 kiện, giao5 ở bến xuất phát; phần còn sẽ phải đến đúng bến yêu cầu7 kiện. Bản đồ **nhỏ trong gameplay** có3 nhánh/bến, bảng đơn hàng bằng hình+thẻ số6/7/8 xáo vị trí. Bé tính12−5 rồi chạm nhánh có đơn7. Chỉ khi chọn đúng thuyền mới đi dọc tuyến đã chọn, không chạy tới bến đúng trước để lộ đáp án. Sai: thuyền đứng an toàn ở ngã rẽ, Rái Cá động viên, cho chọn lại; không va đập/chìm thuyền.

Đây là **route-choice dựa trên phần còn**, không phải map progression hoặc màn number line: tương tác nhánh đường/bến, thuyền theo spline, đáp án là ID bến gắn quantity. Thuyền/đồ còn nhìn rõ, đơn7 không biểu diễn bằng7 NPC hay7 nhân vật. Replay sinh phép trừ không âm≤20 và3 đơn khác nhau, một route đúng; vị trí đơn/tuyến xáo theo seed nhưng không tự thay đường map canonical. Key mới đề nghị `river_delivery_routes`; Canvas Admin preview/client dùng cùng layout. Reduced motion thuyền chuyển đến bến đúng bằng state tĩnh; không khóa input khi spline tween bị resize.

### Trạm 15 — Ngày hội Hải Ly (boss)

Boss là **Hải Ly Bến Nước**, canonical `boss_subtraction_beaver`; đứng trong vùng riêng bên sân, không thay avatar/Nene. 10 câu lấy từ các blueprint published đã duyệt của1–14, phủ các family cốt lõi và luân phiên nhóm mới theo seed; không thể phủ cả11 family trong10 câu; không để hai câu cùng family liên tiếp khi có lựa chọn. Boss dùng câu một bước cho các lượt từ trạm9–11 hoặc gói một lượt có contract riêng, để tổng đúng10 **câu chấm**, không âm thầm biến10 màn nguồn thành13–15 câu.

Boss là ngày hội kiểm đồ còn lại, không đánh nhau/HP/đếm ngược ép bé. Thanh tiến độ bằng vật phẩm canonical, không gọi mỗi token là phần thưởng wallet. Đúng: Hải Ly celebrate, một nhịp vỗ tay nếu có frame thật; sai: encourage, “Mình thử lại nhé”, không red X hay tiếng buzzer. Chấm và ghi lần đầu, retry chỉ câu sai; điều kiện hoàn thành/nhận thưởng giữ campaign đã publish, không tự invent ngưỡng khác.

Manifest lưu source ID + immutable revision + instance/seed từng câu. Update/hide game sau khi bắt đầu không đổi đáp án run đang chơi. Nếu pool chưa đủ hoặc blueprint không hỗ trợ: không publish boss, báo lỗi rõ trong Admin; không tự lấp bằng game Rừng/Cộng hoặc crash Canvas. Replay boss tạo đề mới, phân biệt replay campaign theo campaignConfig Admin với practice-only không reward/unlock; không tự xóa policy replay thưởng hiện có của Admin.

## 7. Animation và phản hồi đúng/chưa đúng

| Trạng thái | Bé nhìn thấy | Âm thanh | Thời gian đề nghị và đường phục hồi |
|---|---|---|---|
| Vào màn | Fade nhẹ, đạo cụ đúng lượng ban đầu, avatar/Nene đúng hồ sơ | Một voice yêu cầu ngắn sau gesture nếu audio được phép | Fade300–450ms; không chờ voice để mở input. |
| Đứng chờ | Pose idle/blink nhẹ của actor hiện có; nước gần như tĩnh | Không phát voice lặp khi hints OFF | Không để idle loop nằm trong completion gate. |
| Chạm/kéo | Vật nổi với bóng rời, squash/stretch, đích đủ lớn | Tick gỗ/pop nhẹ | Squash~120ms; snap<50px trong vùng drop hợp lệ. |
| Đúng một câu | Vật settle, avatar celebrate, Nene vui, NPC/boss pose phù hợp | Chime ngắn, lời khen luân phiên | ~0.8–1.4s với câu đơn; chốt result hold hữu hạn rồi next. |
| Chưa đúng | Vật rung nhẹ/trả về khay, Nene think/encourage; không mất dữ kiện | soft_retry; “Mình thử lại nhé” | ~0.4–0.7s; trả input ngay sau feedback. |
| Hoàn thành màn | Celebration chung rồi04/04B theo kết quả thật | Khen ngắn, âm reward theo hệ thống hiện hành | Không spawn sồi/sao dày đặc; gate finite, reward idempotent. |
| Kéo ra ngoài | Vật về vị trí an toàn, không gọi là sai toán | Không cần âm sai | Không ghi answer/mistake. |
| Hints ON, idle3s | Nhắc thao tác nhẹ, không chỉ thẳng đáp án | Voice Việt ngắn; hủy khi đổi câu | OFF phải dọn timer/tween/cue ngay; mute không bật hint. |
| Reduced motion | Pose vui/động viên tĩnh, không nhảy/pháo hoa | Theo mute/effects | Vẫn snap/đổi state/chấm/next; không mất completion. |

Các timing là mục tiêu thiết kế, không bằng chứng đã test. Dùng frame/action thật cho cầm/đưa/chèo/vỗ tay; không gọi rung ảnh đứng là animation hành động. Ba avatar selectable phải có action phù hợp, không hardcode Bé Bo. Nếu âm lỗi, texture lỗi hoặc tween bị destroy khi resize: phục hồi state hữu hạn, báo lỗi/retry thích hợp, không Canvas đơ và không phát thưởng hai lần.

## 8. Sound và voice cần chuẩn bị

- Reuse correct/retry/tap/step/chime/island-clear thực tế trong kho sau kiểm manifest; không tạo cả bộ sound mới chỉ vì đổi đảo.
- Mới nếu kho thiếu: nước gợn chân đá, kiện gỗ đặt lên bến, thuyền lướt/mái chèo, nước ambient rất nhỏ. Ambient dùng một loop ngắn, không preload audio dài hoặc phát nhiều loop chồng nhau.
- Voice riêng theo **template nhiệm vụ + số liệu của instance**: “Từ7, lùi3 bước nhé”; “Tặng bạn3 quả, còn mấy quả?”; “Rái Cá đã mang đi mấy quả?”; “Chọn phép trừ đúng với tranh”; “Lấy bớt để hai khay bằng nhau”; “Thuyền còn mấy kiện sau bến này?”. Không hardcode giọng nói câu mẫu vào replay số mới.
- Khi autoHints OFF, narration hành động/câu chuyện và nút nghe lại vẫn theo policy audio hiện hành; chỉ nhắc idle3s phụ thuộc hints ON. Muted play vẫn hiểu bằng caption/đồ vật.
- Khen: “Con làm tốt lắm”, “Hoan hô con”; động viên: “Mình cùng thử lại nhé”. Không “thua cuộc”, giọng gắt hoặc buzzer.
- WebAudio unlock bằng thao tác người dùng; decode/cache bounded, một narration hoạt động, hủy voice cũ khi đổi câu/scene; không chờ TTS/network. Mute/effects/pause giữ đúng lựa chọn của bé. Chưa chọn provider/key mới; plan không thay ENV.

## 9. Kết quả, chơi lại và chúc mừng đảo

04/04B giữ reward/assessment ba mức, nút chơi lại và **LÀM LẠI CÂU SAI** theo flow hiện hành. Chơi lại sinh practiceBlueprint mới cho cả game Admin trong cùng miền/kỹ năng, ghi seed/version/revision. Phân biệt practice-only không reward/unlock/quest với replay campaign theo cấu hình Admin (API hiện có reward replay); không thay policy thưởng đã duyệt chỉ vì thêm đảo. Retry giữ đúng bài và dữ kiện của lần sai, chỉ câu sai, không lấy revision mới đã sửa sau đó.

Sau boss Sông **hoàn thành lần đầu và đã trao thưởng**, popup Canvas khung gỗ/giấy kem dùng shared island celebration panel, Hải Ly đúng identity **vỗ tay bằng frame thật**, avatar đúng hồ sơ. Lời chúc đề nghị: “Con đã chinh phục Dòng Sông Phép Trừ trong Vương Quốc Lớp1!”. Một CTA lớn về world-overview để xem tiến độ đảo kế; không quay lại path. Marker bền theo childId+lớp+region, không reset khi revision Admin đổi; không xuất hiện trong preview/gallery, practice, retry chưa đạt hoặc boss đã hoàn thành trước rollout.

Sparkle/pháo hoa sprite ít, thời gian hữu hạn, nằm ngoài chữ/boss/nút. Reduced motion pose vui tĩnh; mute không khóa CTA. Các vùng chữ đo sau wrap trong **lòng giấy thật**, chừa stroke/padding, không scale nhỏ cả block để cố nhét câu dài. Rollout metadata Sông đã có tên/boss cơ bản, nhưng phải nối published boss/placement và frame clap trước bật tính năng.

Hoàn thành Sông không đồng nghĩa mở mọi đảo còn lại. Region kế chỉ available khi progression đã duyệt và runtime/catalog published đã rollout. Quy tắc prerequisite Hình/Đo/Thời gian chưa được plan này tự chốt.

## 10. Thứ tự thực hiện sau khi Founder duyệt

| Gate | Công việc và kết quả review được | Điều kiện qua gate |
|---|---|---|
| G0 — review cập nhật | **Cả năm mục đã chốt**, gồm miền số tăng dần trong10→đến20; giữ default/replay range riêng từng trạm | Lượt này chỉ update docs theo comment. Gate lựa chọn thiết kế đã qua; mockup/asset/manual QA vẫn theo quy trình, không hỏi duyệt lại năm mục. |
| G1 — kiểm baseline/performance | Đối chiếu báo cáo lag iPhone12, tránh nhân rộng feedback sồi nặng; inventory toàn consumers Trừ, kiểm Kho Admin live/payload | Phân biệt kiểm tĩnh với Founder QA thiết bị; không tự browser hoặc đọc ENV. |
| G2 — mockup/flow | Overview reveal, path đại diện và các layout delta desktop/mobile landscape; sidecar theo prompt book | Founder duyệt bố cục, thao tác, vùng chữ/actor và art direction. |
| G3 — map | Admin editor/config draft/revision/preview trước, publish theo phạm vi duyệt; client đọc snapshot/API; reuse landmark/node/UI; chỉ generate tile/action còn thiếu của map; review → code overview/path/cache/progression → chạy server | Founder manual nghiệm thu map/reveal/scroll/resize trước gameplay kế. |
| G4 — màn1, rồi2…14 | Với mỗi màn: tra Admin và canonical assets → tạo/configure blueprint **trong Kho Admin trước**, draft immutable revision → asset gaps màn đó → code shared runtime → Admin preview/compiler/forms/replay → Founder QA → publish/place theo phạm vi đã duyệt | Hoàn chỉnh từng màn và Founder accept trước màn tiếp; không tạo toàn bộ art trước code. |
| G5 — boss/popup | Publish manifest đúng10 câu/pool revision, Hải Ly clap, firstCompletion/reward/unlock và history | Founder manual đúng/sai/retry/mute/reduced motion/ba bé; không duplicate reward/popups. |
| G6 — gallery/rollout | Revision invalidation, ảnh WebP từ gameplay default thật, server xác nhận index/count; rollout region active/placements/prefetch | Kiểm tĩnh + gallery contract + Founder mobile/audio/gallery/API QA; không gọi mock test là R2 thật. |

Thứ tự G4 linh hoạt về asset dùng chung: inventory toàn đảo trước, mỗi family sinh một lần ở màn đầu cần nó; màn sau reuse đúng canonical ID/file. Các màn còn lại ở trạng thái planned, không cần generate sẵn.

## 11. Checklist nghiệm thu Founder

- Progression bình thường mở Sông sau Cộng; cha mẹ Google đúng chủ có thể mở đảo đã released/publish ngay khi tạo nhân vật chưa qua màn. Guest/phiên sai chủ không đổi quyền; không đánh dấu completed/thưởng do mở sớm. Reveal một lần từng bé; bé cũ được mở khi rollout mà không chúc mừng hồi tố.
- Trạm đủ15, boss rõ metadata; bảng tên dưới node không lệch mobile; nền nối không seam/méo; scroll/hop/focus/close dùng được.
- Mỗi màn đồ vật đúng a,b,c và còn lại; không ảnh trang trí gây nhầm lượng; kết quả0/20 và bài qua10 được kiểm theo cấu hình.
- Mỗi màn chơi lần đầu, sai rồi sửa, retry chỉ câu sai, replay đề mới, reload/offline/resume giữ đúng revision/seed/childId.
- Drag/chạm thay thế, full prop hitbox, không chấm sai do trượt tay; text trong lòng giấy, cỡ đọc thật trên iPhone12, desktop/tablet/mobile landscape; portrait giữ state.
- Animation đúng identity/action; reduced motion/mute/pause không khóa input; chúc mừng/thưởng một lần, CTA luôn dùng được.
- Admin Tạo/Sửa/OCR/preview/client parity; published revision/API đúng; gallery lưu WebP mới và server confirm. Thiếu ảnh hiện lỗi rõ, mount/scroll không tự capture.
- iPhone12 không tái hiện đơ lúc nhận sồi hoặc chuyển màn. Chỉ Founder manual/trace thật mới kết luận hiệu năng; chưa đặt nhãn “60FPS đã đạt” bằng test tĩnh.

## 12. Kết quả Founder review05/10/2026

1. **Đã chốt15 trạm** như plan:14 thường+boss10 câu, thay phân bổ19 cũ của Sông.
2. **Đã chốt tăng dần trong10→đến20** sau giải thích ở§1.1: đầu đảo8−3, sau14−3/16−4−3; range riêng từng màn, không số âm hoặc lượng vượt20. Cả default và replay trong Admin/client phải theo cấu hình này.
3. **Đã chốt quyền mở đảo:** progression bình thường vẫn giữ; cha mẹ đăng nhập Google đúng chủ được mở đảo đã hoàn thiện/publish ngay khi tạo nhân vật dù chưa qua màn, theo lựa chọn riêng từng bé. Không auto-enable vì login, không trao thưởng/đánh dấu hoàn thành khi mở bằng quyền cha mẹ.
4. **Đã duyệt cả ba mini game mới và ba extension.** Founder phải tìm thấy mẫu trong Kho Admin, chọn/configure Tạo–Sửa/OCR, chơi preview cùng runtime và manual check trước publish. Quy tắc đã có ở [AGENTS.md§20](../../../AGENTS.md#20-admin-là-nguồn-chuẩn-cho-game-mới--founder-05102026); đã bổ sung checklist chi tiết trong [contract Admin](content-admin-integration.md#sông-phép-trừ--founder-duyệt-mini-game-và-manual-admin-05102026) và handoff Sông. Approval ý tưởng không là evidence đã thêm mẫu/instance hoặc đã manual QA.
5. **Đã duyệt concept/cast/popup:** bờ sông–bến chia quà–bến Hải Ly, Vịt Vàng/Rái Cá/Hải Ly canonical, popup CTA về overview. Giữ nguyên toàn bộ kịch bản/asset/animation/audio/checklist khác không thuộc comment.

Lượt này chỉ cập nhật plan/docs/rules. Không code/generate/publish. Mockup/asset và từng màn vẫn theo gate review hiện hành; không hỏi duyệt lại15 trạm/các kiểu chơi/concept đã chốt.

## 13. Tài liệu thi công liên kết

- [Bản đồ, mockup, asset/prompt và audio](subtraction-river-art-and-audio.md).
- [Handoff Admin, runtime, dữ liệu và kiểm tra](subtraction-river-delivery.md).
- [Hợp đồng shared asset](../shared-asset-screen-workflow.md), [gallery](admin-game-gallery.md), [chinh phục đảo](island-clear-celebration.md).

Các tài liệu kỹ thuật phải bám quyết định trong plan này; không thay thế bản Founder review và không biến đề xuất thành approval.

### Concept Sông cập nhật — sông lớn và cầu ngang, Founder05/10/2026

Cảnh chính là con sông lớn; cây cầu chạy ngang phần dưới thay lối đất men bờ. Runtime đặt node trên mặt cầu và cho avatar/Nene di chuyển trên đó, dùng nguyên component node/bảng tên/hit area chuẩn. Mặt cầu phải đủ khoảng trống cho bảng dưới node và chân actor; lan can/trụ không che chúng. Cầu tiếp tục qua hai mép tile, nhịp ván/trụ/lan can và nước nối seamless, không bake hai đầu cầu, node hay nhân vật. Kiểm layout/hop theo mặt cầu bằng Admin preview trước publish; không ép dùng nhịp cao độ draft cũ nếu làm node nằm ngoài cầu. Thay đổi chỉ ở map path, không đổi ba background gameplay gần,15 trạm, kiến thức, mini game hoặc luật mở đảo. Đây là concept theo góp ý, chưa có ảnh mới/texture runtime/Canvas nghiệm thu.

### Founder duyệt concept V3 và cho triển khai tiếp —05/10/2026

V3 background-only sông lớn/cầu ngang đã được Founder duyệt. Đã bắt đầu tile runtime độc lập và Admin Canvas preview; tình trạng art/native seam, source/manual QA/publish được ghi ở [handoff](subtraction-river-delivery.md#triển-khai-tiếp-sau-founder-duyệt-v3--05102026). Duyệt concept không thay15trạm, gameplay/cast/progression hay quy trình Admin-first.
