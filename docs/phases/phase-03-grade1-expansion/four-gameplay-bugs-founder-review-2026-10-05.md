# Kế hoạch sửa 4 lỗi trải nghiệm — bản Founder review 05/10/2026

Tài liệu này là phương án để Founder đọc và góp ý trước khi triển khai. Consumer: Founder review và AI thực hiện sau khi được duyệt. Owner hành vi sau triển khai: [practice engine](../../architecture/universal-practice-engine.md), [mechanic contracts](mechanic-contracts.md), [Admin integration](content-admin-integration.md), [gallery](admin-game-gallery.md) và [Full Screen Flow](../../FULL_SCREEN_FLOW.md). Tiến độ, kiểm chứng và lần duyệt chỉ ghi ở [nhật ký task](../../CHANGELOG.md#four-gameplay-bugs-2026-10-05).

Môi trường hiện không có công cụ Antigravity Interactive Artifact Plan native; đây là tài liệu Markdown review tiếng Việt, mở trong editor để Founder đọc và góp ý theo mục. Không giả lập artifact hay các cờ RequestFeedback/UserFacing.

## 1. Mục tiêu và ranh giới

Bé đi vào trạm dễ hơn, mỗi trạm thường ngắn còn hai lượt, lượt tiếp theo có đề khác, có thể nghe lại câu hỏi và kéo đồ vật vào rìa nơi nhận vẫn được nhận. Khi dùng chuột hoặc không muốn kéo, bé có cách chạm để đồ vật tự bay vào giống trải nghiệm xe buýt.

| Phản hồi | Kết quả bé và Founder sẽ thấy |
|---|---|
| Bug 1 — lượt dài và trùng | Game thường đang yêu cầu 3 lượt trong Rừng Số Học/Làng Phép Cộng chuyển thành 2; lượt sau thay đổi đề toán thật, không chỉ đổi vị trí lựa chọn. Tạo game mới trong Admin mặc định 2 lượt. |
| Bug 2 — bấm trạm không vào | Chạm vùng trạm đã mở, kể cả chỗ có bé/Nene đứng, vẫn chọn đúng trạm; nhảy xong vào đúng màn một lần. Kéo bản đồ vẫn chỉ cuộn. |
| Bug 3 — nghe không kịp | Nút loa gỗ ở cùng vị trí trong các màn chơi đọc lại đúng câu hiện tại bằng tiếng Việt. |
| Bug 4 — thả khó/chạm thiếu animation | Tổ chim và các vùng nhận đồ vật rộng, nhận khi chạm rìa; đồ vật chạm chọn có animation bay tới nơi nhận. |

Phạm vi kiểm kê nội dung: toàn bộ placement đang publish ở **Rừng Số Học** và **Làng Phép Cộng**, gồm các trạm Admin thêm/sửa. Không dùng số trạm lịch sử trong plan/log để thay cho catalog hiện tại. Hai đảo dùng chung runtime nào thì preview Admin và client được sửa cùng runtime đó. Nút nghe lại và helper kéo/thả dùng chung phải kiểm cả consumer ngoài hai đảo để tránh lỗi lan sang preview hoặc mẫu khác.

Không hiểu “hai lượt” là giảm số câu bên trong boss hoặc số thao tác trong một bài. Boss giữ số câu, lượt hoàn tất và phần thưởng đã cấu hình. Trạm có cấu hình đặc biệt khác 3 lượt được liệt kê riêng khi audit; không ép mọi số về 2 hoặc ghi đè quyết định Admin khác.

## 2. Những điểm đã thấy trong source và điều cần xác minh

| Điểm | Căn cứ | Ý nghĩa với kế hoạch |
|---|---|---|
| Seed mới chỉ tránh bằng seed gần nhất | `apps/game/src/services/practiceSession.ts`, hàm `newPractice` | Seed khác vẫn có thể sinh cùng đề. Cần so nội dung bài toán đã sinh với các lượt trước. |
| Game thường mặc định 3, chuẩn hóa tối thiểu 3 | `packages/shared-types/src/gameplay-policy.ts` | Chỉ đổi giá trị hiển thị Admin sẽ không đủ; payload 2 có thể bị chuẩn hóa lại thành 3. |
| Input số lượt Admin có `min={isBoss?1:3}` | `apps/web/src/app/(admin)/games/new/page.tsx` | Cần kiểm đồng bộ Tạo/Sửa/OCR, defaults, compiler/validator, lưu/preview và server chấm thưởng. |
| Tổ nhận theo khoảng cách tâm nhỏ | `SortingEggsScene.ts`: drag/release dùng khoảng cách `<50` | Vùng nhìn thấy rộng hơn vùng nhận; đây là căn cứ trực tiếp cho Bug 4. |
| Một số màn đã có helper vùng thả | `apps/game/src/ui/placeGesture.ts`, `DragDropScene.ts` | Cần mở rộng nhất quán helper và các màn viết gesture riêng; không tăng một con số rồi coi đã phủ mọi game. |
| Bấm trạm có hai cách chọn node khác nhau | `WorldMapScene.ts`: down chọn node gần nhất; up lấy node đầu tiên | Cần dùng cùng resolver lúc nhấn/thả và kiểm tọa độ sau cuộn/hover. Đây là nguy cơ từ source, chưa kết luận là nguyên nhân duy nhất. |
| Luồng vào trạm chờ chuỗi tween và blueprint | `WorldMapScene.ts`: `moveHeroToNode`, `openLevel` | Kiểm cả gate chuyển động, catalog refresh, resize và thiếu blueprint; tránh im lặng không vào màn. |
| Đọc đề tự động đã có | `apps/game/src/ui/levelRequirements.ts`, `soundService.speakPrompt` | Nút nghe lại dùng cùng câu hỏi và hệ thống giọng hiện tại, không tạo hệ thống audio riêng. |
| Có asset loa shared | `audio_speaker`, `assets/shared/props/settings/audio-speaker-v2.png` | Ưu tiên reuse đúng canonical frame, kiểm độ rõ trước khi tính generate mới. |

Catalog live, ID/revision đang publish, việc actor thực sự chặn input và hình/âm thanh trên thiết bị **chưa xác minh**. Sau khi duyệt, bước đầu lấy catalog Admin/API read-only qua kênh sẵn có, không đọc ENV/secret. Nếu thiếu truy cập, chỉ cần dữ liệu Admin đã bỏ thông tin nhạy cảm hoặc kết nối được cấp; không yêu cầu gửi key/mật khẩu trong chat. Chưa có inventory live thì không tuyên bố đã kiểm hết các trạm.

## 3. Bug 1 — hai lượt ngắn và đề không lặp

### 3.1 Bé chơi thế nào

Bé hoàn thành lượt đầu, xem feedback đúng rồi sang lượt thứ hai với bài toán mới cùng kỹ năng và mức khó. Hoàn thành lượt hai thì nhận kết quả/phần thưởng theo policy của trạm. Không đổi câu chỉ vì bé kéo sai, nghe lại, resize hoặc quay lại phiên đang dở.

Ví dụ: một lượt cộng `2 + 3` thì lượt tiếp không tiếp tục chính bài `2 + 3` dù đảo thứ tự thẻ đáp án. Với đếm phải đổi số lượng mục tiêu; với xếp số phải đổi dãy/đề trong miền cho phép; với thiếu số phải đổi bài hoặc vị trí khuyết phù hợp cấu hình. Không coi đổi hình trang trí, seed hay vị trí option là đã có đề mới.

### 3.2 Kiểm kê và chống trùng theo từng dạng

Lập bảng audit cho từng placement: lớp/đảo, ID game, thứ tự, revision publish, mechanic/mode, số lượt hiện hành, miền số/ràng buộc, đường tạo lượt tiếp và tiêu chí nhận biết đề trùng. Lấy đúng payload Founder đã chơi, gồm campaign/boss và extension một/hai bước.

| Dạng bài | Nội dung cần khác | Các ràng buộc phải giữ |
|---|---|---|
| Đếm/phân nhóm | Số lượng hoặc nhiệm vụ đếm/phân nhóm | Không đếm vật trang trí; số lượng và đáp án khớp |
| Cộng/trừ/kể chuyện/thiếu số | Bộ dữ kiện, dấu, vị trí thiếu hoặc tình huống toán có ý nghĩa | Miền số, kết quả trung gian, số bước, activity/mode và đáp án compiler |
| Dãy số/nhảy đá | Dãy, bước nhảy hoặc ô thiếu | Chiều/bước/range hợp lệ; giữ nhiệm vụ nhiều đá nếu có |
| So sánh/xếp lớn bé | Hai vế hoặc bộ số/dãy cần xếp | Asc/desc đúng; không chỉ xáo thứ tự đồ vật rồi gọi là đề mới |
| Ghép hình/kéo đồ vật/xe buýt | Nhiệm vụ hoặc dữ kiện phù hợp mechanic | Số lượng bảo toàn, sức chứa/đích hợp lệ; không phá art/narrative |
| Boss và mode khác trong catalog live | Bộ câu theo đúng manifest/policy nếu có lượt luyện mới | Không giảm boss còn hai câu; giữ revision lịch sử và proof chấm thưởng |

Sinh biến thể có kiểm chứng đáp án rồi tính chữ ký nội dung toán; loại seed/ID lượt/vị trí đáp án/trang trí khỏi chữ ký. So cả đề gốc của lượt đầu và các biến thể đã dùng, lưu lịch sử theo **childId + game + ngữ cảnh nội dung** để hai hồ sơ độc lập và reload không mất chống trùng. Đổi revision không được tự xóa lịch sử đề đã chơi; đối chiếu tính tương thích để vẫn tránh bài cũ khi còn cùng miền nhiệm vụ. Giữ descriptor/blueprint của phiên đang dở để resume/retry tái hiện đúng đề.

Ưu tiên chọn trong các đề chưa dùng; nếu generator cần thử seed, số lần thử phải hữu hạn và có cách chọn biến thể hợp lệ khác. Hai lượt trong cùng chu kỳ bắt buộc khác khi miền cấu hình có ít nhất hai đề. Những mechanic chưa có biến thiên được liệt kê và bổ sung trước khi tuyên bố đã phủ toàn bộ trạm.

**Giới hạn toán học cần ghi rõ:** miền cấu hình hữu hạn không thể cho đề mới mãi mãi. Đề xuất dùng hết các biến thể hợp lệ trước khi mở vòng mới; tránh lặp ngay đề vừa chơi và vẫn bảo đảm hai lượt của một chu kỳ khác nhau. Nếu cấu hình chỉ có một đề hợp lệ, báo rõ ở Admin để sửa miền/cấu hình, không sinh bài sai chuẩn hay khóa Canvas. Mechanic chưa hỗ trợ vẫn fallback an toàn theo Rule 17, nhưng đánh dấu chưa đạt chống trùng; không gọi fallback nguyên đề là đã sửa xong.

### 3.3 Đổi 3 → 2 đồng bộ Admin/client/server

**Phạm vi hiện hành theo yêu cầu tiếp nối:** chuyển toàn bộ trạm thường lớp1 ở mọi đảo sang2 lượt, bao gồm số lượt riêng khác2; boss giữ cấu hình riêng. Giữ nội dung kế hoạch ban đầu bên trên để đối chiếu, nhưng migration/tiến độ phải theo [contract hiện hành](../../architecture/universal-practice-engine.md#chuyển-revision-và-tiến-độ). Chỉ kế thừa publication khi server clone đúng active revision và thay duy nhất số lượt; không tự xác nhận SGK; SGK hiện là tham chiếu tùy chọn cho cả nội dung mới/sửa, giữ compiler và preview đúng revision.

Đổi default game thường và minimum hợp lệ thành 2 trong shared policy, form Tạo/Sửa/OCR, preview, compiler/validator và các fallback liên quan client/server. Admin vẫn có thể chủ động chọn số lượt lớn hơn; boss dùng minimum/policy riêng.

Với trạm đang publish yêu cầu 3 lượt trong hai đảo: tạo immutable revision mới yêu cầu 2 từ payload hiện hành, giữ ID/thứ tự/đáp án/kỹ năng/asset/phần thưởng; preview và publish theo phạm vi được Founder duyệt. Không sửa âm thầm revision lịch sử hoặc chỉ override phía client. Xác nhận API trả đúng revision/policy mới và cache catalog nhận thay đổi.

Thiết kế chuyển tiến độ trước khi publish: bé đã hoàn tất giữ nguyên; bé đang dở không mất lượt đã được xác nhận. Đề xuất một lượt cũ hợp lệ được tính là 1/2, hai lượt cũ hợp lệ được công nhận đủ ngưỡng ở lần đồng bộ hợp lệ; không tự phát lại thưởng hoặc popup. Backend phải xác minh lượt, nối tiến độ giữa policy version đúng cách và chống trao thưởng hai lần. Attempts/retry cũ tiếp tục dùng revision đã chơi, không chấm theo đề mới. Trường hợp dữ liệu không chứng minh được lượt hợp lệ phải báo trong audit, không đoán/mất lịch sử.

## 4. Bug 2 — chạm trạm luôn chọn được khi bé/Nene đứng trên đó

### 4.1 Trải nghiệm mong muốn

Chạm trạm đã mở: trạm phản hồi nhẹ, bé và Nene nhảy đến, sau đó vào màn đúng một lần. Chạm ngay trạm đang đứng cũng vào được. Chạm trạm khóa không mở màn. Kéo bản đồ không bị hiểu nhầm thành bấm trạm; Close/Pause và các điều khiển khác luôn được ưu tiên đúng vùng của chúng.

### 4.2 Phương án sửa

Kiểm input/depth của actor, bóng, trang trí và node; lớp trang trí không được bắt hoặc nuốt thao tác dành cho trạm. Giữ hình bé/Nene đúng vị trí, không cần dời nhân vật chỉ để né click.

Dùng cùng cách tìm node lúc nhấn và thả, theo vùng hit đã chuẩn hóa trong tọa độ world sau scroll/scale. Khi node chồng vùng nhận, chọn nhất quán theo vị trí/khoảng cách và giữ node được nhấn nếu thả vẫn thuộc vùng đó. Loại vùng HUD/modal khỏi phép chọn; không dùng cách bật click xuyên tất cả đối tượng gây mở nhầm trạm phía sau nút.

Giữ chuẩn node chung `[glow, disc, numberText, plate, label, badge, lock, hit]`, hit `(0,14,170,170)`, bảng tên ngay dưới `(0,80)`; không đổi layout/path riêng của từng đảo. Kiểm hover scale để vùng nhận không “chạy khỏi” chuột khi nhả.

Kiểm chuyển động/fade/callback có scene epoch, completion một lần và hạn phục hồi hữu hạn khi tween bị hủy. Catalog refresh chờ fade an toàn; resize, reduced motion, tab blur và shutdown giải phóng gesture/gate. Blueprint thiếu hoặc scene chưa sẵn sàng phải hiện thông báo/thử lại hữu hạn, trả input; không return im lặng khiến bé tưởng trạm chết.

## 5. Bug 3 — nút nghe lại câu hỏi

### 5.1 Bố cục và thao tác

Đặt một nút loa gỗ **riêng bên cạnh bảng câu hỏi**, ưu tiên phía phải, giữ cùng vị trí tương đối giữa các màn. Bảng giấy hiện tại vẫn chỉ chứa chữ; không nhét nút vào vùng chữ. Reflow khu vực header nếu thiếu chỗ, không đè Pause/Close, marker boss, nhân vật hay đề dài. Close giữ góc trên trái chuẩn hiện hành.

Bé chạm loa: nút nhún nhẹ và đọc lại **đúng câu hỏi đang hiển thị/đang chơi**, kể cả đề biến thể, câu boss hoặc câu kế tiếp. Không đọc đáp án hay câu gợi ý sai/đúng đã phát gần nhất. Với xếp số, đọc rõ “từ bé đến lớn” hoặc “từ lớn đến bé”; với hai bước đọc đúng dữ kiện và ô còn thiếu.

### 5.2 Trạng thái và âm thanh

| Trạng thái | Hành vi |
|---|---|
| Sẵn sàng | Loa rõ, hitbox tối thiểu 64×88; đề xuất vùng bấm 96×96 trong tọa độ thiết kế, Founder kiểm kích thước thực sau FIT |
| Chạm | Squash nhẹ, phát câu hiện tại; thao tác chỉ nghe, không submit/chuyển câu |
| Đang đọc/bấm nhiều lần | Phát lại từ đầu với chống spam ngắn; chỉ một giọng hoạt động, không xếp hàng chồng nhiều câu |
| Hướng dẫn tự động/idle | Không để timer idle cắt ngang câu bé chủ động nghe; mute không tự bật hints |
| Tắt bảng yêu cầu | Loa vẫn dùng được, vì ẩn caption và bật/tắt voice là hai tùy chọn riêng |
| Mute/voice=0/audio lỗi | Tôn trọng cài đặt, không tự bật tiếng; phản hồi trạng thái nhẹ bằng icon, gameplay vẫn dùng được |
| Pause/thoát/đổi câu/resize | Hủy giọng cũ khi context thay đổi; callback cũ không đọc lại câu đã rời; resize giữ đúng context, không tự phát lặp do redraw |
| Reduced motion | Pose tĩnh/feedback nhẹ, vẫn nghe và thao tác được |
| Admin preview/thumbnail | Preview chơi thật có cùng nút/context; capture thumbnail không tự phát tiếng |

### 5.3 Asset

Ưu tiên canonical `audio_speaker` và state `audio_off` trong shared registry, kiểm đúng frame/alpha ở kích thước nút. Không dùng toàn atlas hai trạng thái làm một icon hoặc dùng SVG/HTML trong Canvas. Nút dùng khung shared phù hợp sau kiểm asset role/perspective.

Nếu icon hiện tại không đủ rõ khi thu nhỏ, tạo **một asset nút loa mới độc lập** bằng AI: loa gỗ mật ong, sóng âm xanh mint, viền nâu `#5C3D2E`, nền alpha sạch, zero text; state tắt đồng nhất. Lưu prompt sidecar/canonical manifest, Founder review art tại màn đầu tiên rồi reuse các màn sau. Không cắt mockup, không generate trong lượt lập plan này.

## 6. Bug 4 — kéo chạm rìa và chạm để đồ vật bay vào

### 6.1 Tổ chim xếp số

Vùng nhận bao phủ phần tổ thật cộng khoảng đệm thân thiện. Dùng hình học vùng nhận với overlap của phần đồ vật hữu ích: **mép quả trứng chạm mép tổ là nhận**, không bắt tâm trứng vào vòng tròn 50px. Không dùng toàn bounding box có alpha/decor để làm vùng nhận quá rộng.

Nếu một vật chạm hai tổ, chọn đích gần nhất có overlap hợp lệ; không tự chọn tổ có đáp án đúng. Tổ đã đầy không nhận vật mới. Thả sai tổ vẫn được chấm sai như trước rồi trứng bay về; không tự chuyển sang đúng tổ để tránh giúp lộ đáp án.

### 6.2 Các màn kéo/thả khác

Audit helper `placeGesture` và gesture viết riêng của mỗi runtime trong catalog: giỏ/rổ, ô số, thẻ dấu, ghép hình, món đồ/khay, khách xe buýt và các extension. Mỗi đích ghi rõ vùng nhận theo prop/camera/scale, capacity và ưu tiên khi chồng. Không áp một bán kính chung cho tổ, giỏ và cửa xe có hình khác nhau; kiểm lại world transform, drag offset và resize.

### 6.3 Cách chạm thay kéo

- Với game **một đích rõ ràng**, chạm đồ vật một lần cho nó tự bay tới đích như xe buýt. Cách này áp dụng thao tác chuyển đồ vật; vẫn chấm đúng/sai nếu đó là lựa chọn đáp án.
- Với game **nhiều đích cần bé quyết định** như các tổ xếp số: chạm trứng để chọn, rồi chạm tổ muốn đặt; trứng tự bay tới tổ đó. Không chạm một lần rồi tự xếp đúng cho bé.
- Đổi vật đang chọn có feedback rõ; chạm khoảng trống hủy chọn. Drag vẫn hoạt động song song, pointer ownership ngăn hai ngón/người bấm lặp ghi nhiều lần.

Animation đề xuất 220–350ms, đường bay ngắn theo vị trí thật, đến đích nhún/sáng nhẹ và tiếng pop/chime phù hợp. Chỉ commit/chấm một lần, phản hồi xong mới sang câu/màn. Sai thì wobble nhẹ và trả về, không âm gắt. Đồ đang bay khóa chính thao tác đó; pause/resize/cancel/shutdown có đường kết thúc hoặc hoàn nguyên hữu hạn, không giữ gate kẹt. Reduced motion đặt tức thời và feedback tĩnh. Không làm lại animation xe buýt đã được Founder chốt; lấy nó làm mẫu hành vi và kiểm regression.

## 7. Thứ tự thực hiện và các gate review

| Bước | Công việc cụ thể | Điều kiện qua bước |
|---|---|---|
| 0 | Founder đọc plan, góp ý theo mục | Chốt phạm vi 4 lỗi và lựa chọn ở mục 9; sửa đúng mục được góp ý, giữ nội dung khác |
| 1 | Lấy catalog/revision live của hai đảo, audit lượt/generator/input và inventory các consumer/asset | Có bảng ID/revision/mechanic thực tế, không lấy seed source làm tuyến Admin |
| 2 | Sửa chọn node và chuyển vào màn chung cho hai map | Kiểm logic input/gate đạt; chuẩn bị Rừng rồi Làng cho Founder manual chạm/scroll/resize |
| 3 | Sửa policy 2 lượt, chống trùng theo mechanic và chuyển tiến độ an toàn | Kiểm generator/validator/reward; preview payload từng trạm; tạo/publish revision trong phạm vi đã được duyệt và xác nhận API/cache |
| 4 | Nút nghe lại ở màn mẫu đầu tiên, reuse/generate art nếu thiếu | Founder xem nút/layout và nghe thực tế; sau đó áp lần lượt consumer, không bỏ sót boss |
| 5 | Sửa tổ chim trước, rồi audit/sửa từng màn drag khác | Founder thử mép tổ và tap-flight, sau đó nghiệm thu từng runtime tiếp theo |
| 6 | Parity Admin/client, revision gallery, kiểm hồi quy và docs | Mỗi màn có trạng thái kiểm rõ; ảnh thực/Canvas/audio/mobile chưa kiểm vẫn ghi pending |

Sửa shared helper có thể ảnh hưởng nhiều màn ngay trong source; vẫn review từng consumer theo thứ tự, không coi một màn mẫu đạt là mọi màn đã đạt. Các bước 2–5 có thể cần điều chỉnh thứ tự theo phụ thuộc kỹ thuật nhưng không vượt gate art/Canvas đã yêu cầu.

## 8. Kiểm chứng và tài liệu sau khi sửa

Kiểm chống trùng phải so đề đã sinh, không chỉ kiểm seed: chu kỳ hai lượt, nhiều chu kỳ, reload, hai childId, retry giữ đề, thay revision cùng miền, miền nhỏ/cạn, fallback mechanic mới, toán/đáp án hợp lệ. Kiểm chấm thưởng theo policy mới, trường hợp 1/3 và 2/3 cũ, completed/replay, callback trùng và không thưởng lặp.

Kiểm map: nhấn/thả trên vùng bé/Nene đứng, node hover/chồng vùng nhận, node hiện tại, cuộn xa, tap nhỏ/move lớn, khóa trạm, HUD, reduced motion, resize/catalog refresh trong tween, blur và thiếu blueprint. Kiểm drag: mép/ngoài mép, hai đích gần nhau, đích đầy/sai, drag offset, tap-flight, cancel/pause/resize và submit một lần.

Chạy checks phù hợp thay đổi: `pnpm typecheck`, practice/Admin replay/campaign regression, `pnpm check:addition-village`, `pnpm check:teacher-forms`, `pnpm check:voice`, `pnpm check:template-gallery`, region-map snapshot/publication nếu bị tác động. Chỉ thêm test regression hành vi thật cần bảo vệ; không tạo test chỉ lặp implementation.

Nút nghe lại/animation/default thay đổi phải invalidate gallery theo visual revision + blueprint, giữ flow WebP server-confirmed. Ảnh thiếu dùng batch/resume của Admin; mẫu riêng được dùng “Thử lại ảnh” theo contract. Không tự mở browser/capture trong task này; Founder manual kiểm gallery/Canvas/voice/desktop/mobile, chưa làm thì ghi pending, không nhận là đã chụp hoặc đạt.

Sau triển khai cập nhật đặc tả đúng owner: practice engine (chống trùng), mechanic contracts (overlap/tap-flight), Admin integration (2 lượt/revision/tiến độ), Full Screen Flow và package client (nghe lại/input). README/SETUP cập nhật hướng dẫn hành vi mới cùng lượt. Giữ nguyên `.env.example` nếu không có thay đổi ENV thực sự.

**Một task log duy nhất** tại `docs/CHANGELOG.md` ghi cả 4 phản hồi, ID/revision/placement ảnh hưởng, audit live có thời điểm/nguồn, asset reuse/new, checks/parity, migration tiến độ, gallery và manual QA còn pending; cập nhật chính mục đó qua các lần sửa/duyệt. Rebuild log index, chạy `pnpm check:docs` và `pnpm check:docs-log-policy`. Không commit/push/deploy hoặc tự publish ngoài phạm vi được Founder duyệt.

## 9. Các lựa chọn đề xuất để Founder duyệt

1. **Hai lượt:** game thường hiện 3 lượt ở hai đảo chuyển 2; default game mới 2; boss giữ cấu hình câu/lượt riêng. Game có số lượt đặc biệt khác 3 được báo riêng trong audit.
2. **Chống trùng:** không lặp đề đã dùng khi còn biến thể hợp lệ; hết miền thì mở vòng mới, tránh bài vừa chơi và giữ hai lượt trong chu kỳ khác nhau. Cấu hình chỉ một đề báo rõ để sửa, không hứa đề mới vô hạn.
3. **Nghe lại:** loa gỗ riêng cạnh bảng đề, hoạt động cả khi ẩn chữ; giữ mute/voice của gia đình. Ưu tiên reuse `audio_speaker`, generate chỉ nếu kiểm thấy chưa phù hợp.
4. **Chạm tự bay:** một đích thì chạm một lần; nhiều đích thì chọn vật rồi chọn đích. Không tự giải/xếp đúng thay bé.
5. **Tiến độ cũ:** giữ lượt đã xác minh, không reset completed hoặc thưởng lặp. Publish revision 2 lượt sau kiểm preview/parity và phương án chuyển tiến độ; không sửa lịch sử đã chơi.

Founder có thể duyệt toàn bộ các đề xuất trên hoặc góp ý từng mục. Duyệt plan cho phép thực hiện phần đã duyệt; nghiệm thu hình/âm thanh và việc phát hành vẫn ghi riêng theo evidence thực tế.
