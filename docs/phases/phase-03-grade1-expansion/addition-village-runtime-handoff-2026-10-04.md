# Làng Phép Cộng — runtime 12 trạm, Founder đã nghiệm thu

## Founder nghiệm thu Làng Phép Cộng — 05/10/2026

Founder xác nhận trong chat rằng **Làng Phép Cộng đã OK và đã manual test**. Ghi nhận gói đảo Cộng của Phase 3 là **accepted-by-Founder**, tuyến 12 trạm (11 thường + boss 10 vòng). Xác nhận này thay các dòng chờ nghiệm thu Làng Cộng trong handoff trước; không phải xác nhận đã hoàn tất toàn bộ sáu đảo, QA toàn catalog Admin, ảnh gallery/R2 hay kiểm seam PNG bằng công cụ. Giữ nguyên ID, published revision/placement và lịch sử đã thống nhất; lượt tài liệu này không sửa nội dung Admin hoặc source gameplay.

Founder đồng thời báo client hơi giật/lag/đơ trên **iPhone 12**, rõ nhất lúc nhận quả sồi sau màn chơi. Đây là work package hiệu năng mới trên baseline đã nghiệm thu. **Ưu tiên điều tra và review phương án tối ưu trước khi tiếp tục đảo kế tiếp**; không tự mở Sông Phép Trừ hay coi hiệu năng mobile đã đạt.

- [Báo cáo và phương án cho Founder](../../reports/client-performance-founder-review-2026-10-05.md).
- [Handoff kỹ thuật riêng cho AI thực thi](../../reports/client-performance-ai-handoff-2026-10-05.md).
- Nghiệm thu dựa trên lời xác nhận của Founder; chưa có trace/FPS/iOS version/URL bản test được gửi trong lượt này. Các checklist chi tiết cũ giữ để truy vết, không được dùng để phủ nhận nghiệm thu của Founder hoặc tự suy thành log đã test từng case.

## Snapshot bàn giao trước nghiệm thu

Founder đã xác nhận **12 trạm** theo bản [review chi tiết](addition-village-gameplay-review-2026-10-04.md), sau đó yêu cầu làm hết gói và không dừng ở gate từng màn. Source hiện kích hoạt `addition-illustrated-v3`; 11 trạm thường và boss đã nối gameplay, map, replay, retry, validator và asset thật. Các đoạn draft/v2/19 trạm trong bàn giao trước là lịch sử, không phải catalog hiện hành. **Chưa nghiệm thu Canvas, art, âm thanh, touch hay ảnh gallery.** Không đánh dấu toàn Phase 3 hoàn tất.

Asset được tạo/sửa bằng image generator, copy nguyên PNG; chỉ đọc metadata/alpha và khai báo frame, không dùng Sharp sửa pixel, không lấy pixel mockup. Thỏ nhận giỏ đã có action riêng. Nene mang giỏ và mèo/cún vẫy có pose mới; các lần sửa contour vẫn phải kiểm viền trên nền thật, không tuyên bố alpha hoàn hảo hoặc art-approved. Kiểm raw PNG còn271 pixel màu ở biên alpha thấp của Nene (alpha tối đa2) và500 của mèo/cún (tối đa5); không có biên đỏ/vàng vượt alpha16. Đây vẫn là gap làm sạch alpha bằng generator, không đánh dấu đạt sạch100%.

## Tiếp tục 05/10/2026

- av_008/av_015 dùng thân xe và hai bánh rời cùng family; bánh quay trong lượt xe đi sau đáp án đúng, kể cả giữa hai chuyến. Reduced motion bỏ chuyển động. Bản cart cũ giữ nguyên cho consumer legacy. Hai draft edit cart còn halo nên loại; bản thân xe mới sinh độc lập. Frame/assembly anchors được ghi registry, PNG nguyên bản.
- av_009 có action thỏ bước/bưng khay riêng, hai khay đi lần lượt từ tay lên bàn, bánh nhún khi đặt; khóa trả lời trong intro và giữ cờ đã trình bày qua sai/resize. Hộp bánh vẫn gom/đóng sau đúng.
- av_014 nhận nơ trên hai giỏ rồi Nene nhận giỏ; av_016 đặt nơ sau mỗi chuyến. Reuse `phase3_bundle_tie` thật. av_018 mở hai cánh gỗ `puzzle_gate_leaf` canonical sau chuyến cuối, đèn lên lần lượt; gate/reduced-motion đã kiểm model. Consumer/phase reuse đồng bộ registry.
- Thử sửa viền Nene/mèo/cún thêm một lượt bằng generator:307/515 pixel biên màu, không tốt hơn271/500 của bản runtime, nên không thay. Thân xe v2 còn372 pixel biên màu (alpha tối đa10), bánh426 (tối đa8), pose thỏ bưng khay543 (tối đa3), không có biên màu vượt alpha16. Các PNG mới vẫn còn residue alpha thấp; xem số liệu `edgeValidation` trong registry. Gap alpha100% vẫn mở.
- Rebuild map gỡ handler cũ trước đăng ký lại, hủy motion trước refresh catalog, bỏ reference text đã destroy; đá settled chuẩn hóa lại scale. Đồng bộ status12 trạm lên index phase, Master Plan và Full Screen Flow, giữ allocation111 cũ như lịch sử chưa tái chốt.

## Sửa theo ba ảnh Founder —05/10/2026

- Map: bỏ rổ/xe/cổng trang trí và icon hoạt động trên node; giữ node đĩa gỗ/số theo Rừng. Không đổi12 trạm hay tiến độ.
- av_001/A02: phép tính ở hàng riêng y=230, avatar cao 200px/Nene 160px và quỹ đạo nhảy 60px giữ khoảng hở; đáp án đúng được ghi lên bệ cuối trước khi nhảy, số nằm dưới chân và giữ khi frame đổi idle/land/settled. Board tự căn lại theo chiều cao canvas để phép tính nằm dưới khung hướng dẫn và hàng đáp án còn trong màn hình; kiểm tra hình học ở chiều cao 480, 540, 720 và 1080px đã PASS, Founder manual QA vẫn pending.
- av_002 và các board chuyển quả: mọi quả nguồn đều drag/chạm được; bỏ gate chỉ một quả đầu. Thả ngoài không đổi số lượng, chuyển đủ mới mở thẻ tổng. Kiểm hành vi đảo thứ tự và cả reduced/normal motion; chưa có lượt Canvas sau fix của Founder.
- Visual revision hiện hành làm mất hiệu lực49 ảnh gallery; capture mới vẫn pending và dùng batch hiện có.

## Overview theo phản hồi Founder — 05/10/2026

Cả Rừng và Làng Cộng đứng yên, bỏ tween nhấp nhô lặp của đảo và avatar/Nene trên overview. Chỉ đảo có nhân vật của bé có sao lấp lánh xoay và hào quang động (đảo theo vị trí đã lưu của hồ sơ; không mặc định Cộng khi đã mở). Bỏ layer `addition_house_door` trong reveal và trạng thái đã mở; giữ khóa/mây, chuyển xám sang màu, âm thanh và marker mở đảo một lần. Không tạo asset mới. Typecheck và lifecycle reveal kiểm bằng adapter; Canvas Founder manual QA pending.

## Bé sẽ chơi gì

| Thứ tự / ID | Thao tác và phản hồi đã nối | Câu mặc định |
|---|---|---|
| 1 / av_001 | Kéo đá hoặc chạm chọn–chạm đích. Đúng mới nhảy lần lượt; đá dùng idle/land/settled. | 2 + 3 = 5 |
| 2 / av_002 | Mang từng quả mọng vào giỏ rồi kéo thẻ tổng. Sai giữ quả đã thêm. | 4 + 3 = 7 |
| 3 / av_005 | Tự thêm táo cho bằng giỏ mẫu, lấy lại để sửa, kéo thẻ phần thêm; thỏ nhận giỏ. | 3 + 2 = 5 |
| 4 / av_009 | Kéo thẻ phép cộng cho hai khay bánh; đúng bánh vào hộp rồi đóng nắp. | 2 + 3 |
| 5 / av_010 | Giao hai giỏ thành phẩm tới hai đơn; giao đơn nào trước cũng được. Vị trí giỏ/người nhận thay theo lượt, đơn đúng còn nguyên, bạn vẫy nhận. | 2 + 4 và 3 + 4 |
| 6 / av_012 | Đếm hai cụm mỗi bên cân rồi kéo dấu; cân ban đầu ngang, chỉ nghiêng sau đúng. | 2 + 3 < 4 + 2 |
| 7 / av_008 | Xe có 8 quả, chỉ chuyển 5 quả thêm; khay mười và lẻ thể hiện số lượng. Đúng bánh quay và xe đi tới chợ. | 8 + 5 = 13 |
| 8 / av_014 | Thêm/lấy lại táo cho bằng giỏ 12; xác nhận phần thêm. Khay nhóm mười giữ quả đếm được; đúng buộc nơ và Nene nhận giỏ. | 9 + 3 = 12 |
| 9 / av_015 | Hai chuyến trên cùng xe, **điền tổng sau mỗi chuyến**. Chuyến sau bắt đầu bằng số đã nhận; bánh quay khi xe đi giữa điểm. | 2 + 3 = 5; 5 + 4 = 9 |
| 10 / av_016 | Kéo cả giỏ tới bàn; quả đổ lần lượt vào vị trí. Thỏ ở lượt đầu, Nene mang giỏ ở lượt sau. | 5 + 4 = 9; 9 + 3 = 12 |
| 11 / av_018 | Hai giỏ quà vào bàn tiệc; khay mười/lẻ, Sư Tử Vàng mừng, đèn lên và hai cánh cổng mở sau lượt cuối. | 8 + 5 = 13; 13 + 4 = 17 |
| 12 / av_019 | 10 vòng khác trạm từ pool 11, đủ 7 kiểu, không lặp kiểu liền nhau. Một bài hai chuyến vẫn là **một vòng**, chỉ xong cả hai mới tăng tiến độ. Kết thúc có lion/mèo/cún và đúng avatar/Nene. | Pool theo revision v3 |

Vườn/suối, chợ và sân tiệc có ba background riêng, giữ sân trống để thao tác. Props/token/UI canonical reuse; asset mới chỉ bổ sung chỗ thiếu. Source giữ identity avatar hồ sơ, setting mute/hints/reduced motion và close trên trái. Theo phản hồi05/10, các quả chuyển riêng lẻ đều kéo/chạm được theo thứ tự bất kỳ; không còn bắt chọn quả đầu mới có phản hồi. Ở giỏ thiếu số có thể lấy lại quả vừa thêm, rồi tiếp tục sửa.

## Map và mở đảo

- 12 node dùng đĩa gỗ115px và số cùng kiểu Rừng, giữ lock/star/boss marker, không gắn icon hoạt động; bảng tên có padding, word-wrap, chiều cao theo text, không scale nhỏ cả khối để nhét chữ. Cỡ chữ theo display ratio đạt tối thiểu14px thiết kế; màn nhỏ chuyển bảng tên sang cạnh node, tăng khoảng cách/tail đường đi và rebuild theo resize. Culling tính cả chiều dài bảng; khả năng đọc thực tế vẫn pending thiết bị thật. Một cặp avatar/Nene đi trên path. Đã bỏ cả ba landmark rổ/xe/cổng khỏi map theo phản hồi Founder05/10.
- Background giữ tỉ lệ chiều cao, tái dùng 2–3 panel; node ngoài viewport tắt render/input. **Ảnh path hiện vẫn dùng alternating mirror ở runtime để ghép biên; chưa chứng minh file PNG native khớp 100% hai mép theo yêu cầu seamless. Founder cần xem chỗ nối và art; chưa gọi seamless/art accepted.**
- Reveal ~3 giây: khóa rung/tách, mây tản, xám sang màu, cửa sổ ấm, avatar/Nene vui. Bỏ layer cửa nhỏ theo phản hồi Founder 05/10/2026. Thoại trung tính dùng được khi cha mẹ vượt cấp.
- Marker theo child và phiên bản v3 chỉ ghi khi xong hoặc bé chạm đảo bỏ qua. Shutdown/đóng giữa chừng không ack; vào lại chạy lại. Reduced motion vào trạng thái cuối. Không tự vào game đầu.
- Hồ sơ đã có completion Cộng được giữ quyền mở; bảy ID gộp không bị xóa khỏi lịch sử và không sinh quà mới.

## Bảo toàn dữ liệu và Admin

Legacy 19 trạm, illustrated v2 và v3 là ba nguồn blueprint riêng. Attempt, practice descriptor, result, mailbox quest và resolver giữ content revision; unknown revision bị từ chối. Retry ID gộp dùng blueprint cũ; replay ID gộp tạo biến thể an toàn theo nguồn cũ. Summary/Victory/Close quay đúng vùng Cộng. Boss resume giữ snapshot, và rời boss giải phóng snapshot khỏi resolver hiện hành.

Server sync/completion giải theo revision, không dùng đáp án v3 để xác nhận event v2. Boss mới dùng cùng điều kiện 10 ID/7 family/không lặp liền nhau ở server; boss cũ giữ policy cũ. Completion nhiều lượt resolve từng run để giữ lượt đang dở qua revision. Không đổi seed 18 trạm Rừng hoặc xóa bài Admin đã lưu.

Default tạo mới A02–A06 dùng board minh họa; A06 mới có hai đáp án/two-stop, chỉ hai lần cộng. Bài saved thiếu `journeyVersion:3` giữ one-expression cũ. Mô tả gallery cập nhật theo thao tác thật. Visual fingerprint bao gồm source, shared-types, asset/font/default nên **toàn bộ 49 ảnh** cũ mất hiệu lực; backend batch hiện hành giữ luồng tạo/lưu/resume. **Ảnh gameplay mới chưa được chụp** vì chưa có quyền browser cho gói này. Founder dùng nút **Tạo lại toàn bộ ảnh** trong modal chọn game để batch Canvas thật tạo/lưu ảnh rồi kiểm status đủ49 từ server.

## Kiểm tra và giới hạn

- `pnpm check:addition-village`: kiểm 12 ID đúng thứ tự; legacy/v2/v3; 6.000 biến thể trong miền số; 500 boss seed; attempt validator; giữ bước khi sai/carry giữa chuyến; hai thứ tự giao hàng; retry lịch sử; shuffle ổn định; guard đặt đá; registry/atlas bounds; draw-key cold-cache của board thực; 18 seed Rừng/576 replay; fallback mechanic lạ; lifecycle reveal ack/cancel; boss model/server contract; quay bánh/xe đi cả hai chuyến, reduced motion, cổng chỉ mở ở cuối và intro hai khay không lặp khi redraw.
- Các kiểm tra source/model và gallery contract dưới đây đã PASS; HTTP Game, module renderer và trang Admin trả200. Đây không phải evidence Canvas.
- `pnpm --filter @math-for-kids/game typecheck` và `pnpm --filter @math-for-kids/web typecheck`.
- `pnpm check:template-gallery`: persistence/full batch/status server/revision/auth/storage guards; không chụp ảnh thật.
- Mô hình/adapter headless không thay thế Phaser Canvas, browser, mobile, audio hoặc DB thật. Không tự mở browser; không đọc `.env*`; không commit/push/deploy. Không ENV/key/dependency/migration mới.

Server dev hiện có: [Game](http://localhost:5174), [Admin](http://localhost:3000/games/new). Refresh Game/Workspace Web để nhận source và visual revision mới. Deploy khi Founder yêu cầu cần đưa cả Game/shared assets và Web/shared compiler lên cùng bản theo hướng dẫn hiện có; không key mới cần cấp.

## Checklist của snapshot trước nghiệm thu — giữ lịch sử

1. Hồ sơ thường đủ18 Rừng và hồ sơ Vượt cấp: reveal, thoại trung tính, chạm bỏ qua, đóng/reload giữa reveal, marker một lần theo child, đổi reduced motion giữa animation.
2. Chọn từng avatar: vào đủ11 trạm + boss, đúng identity, close/back đúng vùng, không nhân đôi Nene, unlock/focus/scroll giữ theo hồ sơ.
3. Mỗi trạm: kéo thả/chạm–chạm, thả ngoài không tính sai toán, sai giữ thao tác, lấy lại táo, pause/resume/resize, hints/mute, thử lại nhiều lần không đơ. Trạm5 giao đơn2 trước; trạm9–11 kiểm số sau cả hai chuyến.
4. Desktop/mobile, portrait/landscape: chữ đọc thoải mái trong phần gỗ thật, padding không đè decoration; fruit/khay/actor/đáp án không chồng/cắt; hitbox không giành thao tác; alpha edge và phối cảnh đúng.
5. Boss10 vòng đủfamily, bài2chuyến chỉ tăng1 vòng; quà/badge không nhân đôi; quay lại tiếp tục lượt đã lưu; thử lịch sử/remediation legacy/v2 kể cả7 ID gộp.
6. Gallery: batch49 ảnh, thông báo đủ file từserver; default A02–A06 thật, không ảnhmockup, không ảnh cũ lẫn revision. Map kiểm riêng seam/mirror và hiệu năng thực tế.

**Các nhóm file chỉnh trong gói:** shared compiler/campaign/revision/practice/remediation; Game adventure renderer/LessonSession/map/reveal/boss/retry/result/journal; Web sync/completion/preset/description; shared PNG/prompt/manifest; script kiểm; README/SETUP và docs phase. Bản diff trong working tree để Founder review, không có thao tác Git ghi lịch sử trong lượt này.

## Chơi tiếp đúng vị trí — Founder 05/10/2026

Nút Chơi tiếp tại hồ sơ chọn đúng `childId`, truyền region của hồ sơ và đánh dấu resume cho WorldMap. Resume ưu tiên `currentLevel` đã lưu hơn cache node/scroll; không lấy `world-map-region` chung của phiên hay vị trí hồ sơ khác. Với profile cũ lệch world/level, ID `av_*` xác định Làng Cộng, `nf_*` xác định Rừng. Vị trí đảo/node được lưu vào roster local và đồng bộ profile khi vào/rời đường đi hoặc chọn node; node bị xóa/khóa vẫn fallback an toàn theo catalog. Overview đặt bé/sao ở đảo vừa dừng, không mặc định đảo cao nhất đã mở.

Bỏ rổ trang trí cạnh đá cuối của av_001/A02; không tạo hay sửa ảnh. `node scripts/check-campaign-resume.cjs` kiểm handler Chơi tiếp, hai hồ sơ, cache sai, persist và cold reload bằng adapter đã PASS; Game typecheck, Addition và gallery contract PASS. Canvas và ảnh gameplay/gallery mới chờ Founder manual QA. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

## Chuyển đảo bằng bé và Nene — Founder 05/10/2026

Trên overview, chạm đảo đã mở: bé đúng avatar đã chọn và Nene rời đảo đang đứng, cùng nhảy theo cung sang chân đảo đích, đáp nhẹ rồi mới mở đường đi. Chọn lại đảo hiện tại nhảy tại chỗ. Landmark giữ nguyên vị trí, không dùng cả đảo làm đối tượng nhảy/xoay khi đảo đích chưa có nhân vật. Hai actor tạm chuyển vào layer overview để bay giữa hai group; giữ kích thước và identity, gắn về group đích sau khi đáp. Bấm liên tiếp bị chặn trong chuyến nhảy; resize cập nhật điểm đáp, callback cũ sau shutdown không chuyển cảnh. Reduced motion đặt hai nhân vật sang đích và vào đường đi ngay. Reuse sprite canonical hiện có, không cần asset mới.

`node scripts/check-campaign-resume.cjs` kiểm handler thật qua adapter: hai actor cùng nhảy, landmark đứng yên, tap lặp, resize, nhảy tại chỗ, reduced motion và shutdown. Typecheck PASS; Canvas/âm thanh và ảnh gallery thật vẫn chờ Founder manual QA. Source đổi làm visual fingerprint gallery đổi; giữ workflow Thử lại ảnh/Tạo lại toàn bộ ảnh hiện hành. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình sẵn có.

## Thẻ đáp án kéo thả hình vuông — Founder 05/10/2026

Theo hai ảnh Founder, thẻ số kéo vào ô đáp án dùng canonical `number_tile` giống Màn 03E, không dùng nút CTA dài. ArithmeticAdventureBoard áp dụng cho thu hoạch, thiếu số, cân bằng, bánh, hai chuyến, picnic/festival và các biến thể/historical board dùng chung; thẻ đáp án màn nhảy đá giữ hình viên đá (Founder đính chính 05/10/2026). Thẻ số/dấu cao và rộng 145px, chữ nằm giữa; thẻ biểu thức dài dùng ô vuông 235px để đủ nội dung. Không thay đổi đáp án/gesture/chấm điểm. NumberLineScene/03B giữ viên đá ở cả khay đáp án và trên suối (đã khôi phục sau khi áp dụng ô gỗ quá rộng). CompareBalanceScene/03C đổi thẻ dấu thành ô vuông và ô nhận thành `number_socket`. MissingNumberScene/03E đã đúng asset vuông như hình 1. Rà các gesture còn lại: quả/giỏ, trứng, hành khách, hình khối và thẻ lịch là vật thể/nội dung thao tác riêng; không chuyển chúng thành thẻ số. Thẻ nối dây và nút chỉ chạm không thuộc thay đổi kéo số vào ô.

Reuse asset thật trong shared registry, không sinh ảnh mới. Game typecheck và `pnpm check:addition-village` PASS, gồm cold-cache preload và kiểm thẻ đáp án vuông trên các board Arithmetic hiện hành/lịch sử. `pnpm check:template-gallery` FAIL tại `scripts/check-template-gallery.cjs:171`: assertion tìm nút `Thử lại ảnh one` trong picker, ngoài các scene sửa ở lượt này. Chưa sửa picker trong gói này. Visual fingerprint đổi; các mẫu Arithmetic A02–A06/board boss dùng chung và 03B/03C cần ảnh gameplay mới theo gallery contract; ảnh đã invalidate nhưng capture/Founder manual Canvas QA vẫn pending. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.


### Đồng bộ đá ghép Qua suối tới vườn — Founder 05/10/2026

`arithmeticAdventure.ts` (av_001, các preset A02/S02 và blueprint dùng activity `stones`): đá đích chưa ghép hiện “?” với cùng viền nâu/cỡ hiển thị theo số trên đá. Khi đáp án đúng được chấp nhận, ẩn và khóa đúng thẻ/đá đáp án đã dùng khỏi khay trước animation nhảy; thay “?” bằng số đúng trên đá đích. Hai đáp án còn lại giữ nguyên; sai hoặc thả ngoài không mất đáp án. Luồng feedback chung áp dụng cả drag, chạm chọn–chạm đích, bàn phím và reduced motion. Reuse asset hiện có, không tạo art hoặc thêm ENV.

`pnpm check:addition-village` và `pnpm typecheck` PASS; adapter bổ sung kiểm dấu hỏi trước/sau ghép, đáp án sai giữ khay và chỉ đáp án đúng biến mất. Visual fingerprint tự invalidation ảnh gallery theo source; mẫu A02/S02 bị ảnh hưởng trực tiếp, giữ batch/resume/repair/retention. Chưa có quyền browser nên không capture/upload WebP mới: Founder manual Canvas/mobile và ảnh gallery pending, dùng **Thử lại ảnh** trên card hoặc full batch theo contract.

Kiểm gallery lượt này: `pnpm check:template-gallery` FAIL tại `scripts/check-template-gallery.cjs:171` (`assert(cardRetry)`, adapter không tìm thấy nút Thử lại ảnh one). Task này không sửa picker/batch; lỗi kiểm gallery còn mở. File gameplay sửa: `apps/game/src/ui/arithmeticAdventure.ts`; kiểm hành vi sửa: `scripts/check-addition-village.ts`; docs đồng bộ README/setup/example/handoff/contract như trên.

Đính chính theo Founder 05/10/2026: khôi phục đáp án viên đá trong NumberLineScene/03B của Rừng và activity stones/A02 của Làng Cộng, gồm các bản lịch sử dùng chung renderer. Chỉ các màn điền vào ô dùng thẻ gỗ vuông. Reuse number_stone idle, giữ thao tác và các fix phép tính/số trên bệ; không sinh ảnh mới. Game typecheck và check:addition-village PASS, kiểm thêm không có number_tile trong đáp án đá. Gallery contract vẫn FAIL assertion cardRetry tại dòng 171, như trước lượt sửa; ảnh mới và Founder Canvas QA pending. Không ENV/key/dependency/migration mới, local/Vercel giữ cấu hình hiện có.

## Tỉ lệ nhân vật overview — Founder 05/10/2026

Đã bỏ ép sprite bé thành 105×140 và Nene thành 70×70. Overview dùng cùng helper foot-anchor của đường đi cho avatar, scale đều theo chiều cao hiển thị 140px; Nene wave dùng content frame canonical và scale đều theo chiều cao 70px, origin tại chân. Giữ nguyên ảnh gốc, identity, vị trí đứng và cơ chế nhảy giữa đảo; khi đáp scale trở về tỉ lệ gốc. Không sinh/sửa pixel ảnh.

Game typecheck và `node scripts/check-campaign-resume.cjs` PASS; adapter gọi createAvailableIsland thật kiểm scaleX=scaleY cho cả ba avatar và Nene, cùng regression chuyển đảo/resume. Gallery contract vẫn FAIL assertion cardRetry ở dòng171 như trước; visual fingerprint đổi, ảnh gameplay/gallery mới và Founder Canvas QA pending. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình sẵn có.

## Một rổ trước/sau cho av_005 — Founder 05/10/2026

Trạm Giỏ quà của thỏ / activity missing cộng thiếu số hạng giờ chỉ dùng một rổ: ban đầu có số quả đã biết bên trái, dừng khoảng 1 giây; cùng rổ chuyển sang phải rồi thêm từng quả đến kết quả. Mẫu 3 → 4 → 5, bé điền 2 vào `3 + □ = 5`. Bỏ rổ kết quả thứ hai, khay tiếp liệu và NPC đứng cạnh ở board này; không đổi bài balance hoặc trừ thiếu số. Chạm rổ xem lại; redraw khi sai/resize giữ trạng thái cuối. Đáp án chỉ khóa trong diễn biến, sau đó mọi lựa chọn được chấm bình thường; không còn gate buộc số đã kéo tay trùng lựa chọn. Reduced motion bỏ chuyển động, hiện kết quả và mở đáp án. Thoại compiler mô tả rõ cùng một rổ trước/sau và cách xem lại. Reuse PNG canonical, không tạo asset mới.

Game typecheck và check:addition-village PASS; adapter kiểm số ban đầu/kết quả, đúng một rổ, không nhận đáp án giữa animation, mở cả lựa chọn đúng/sai sau animation, redraw không tự lặp intro và chạm replay. Chưa kiểm Canvas/audio thật. Visual fingerprint đổi cho mẫu thiếu số Arithmetic A03/av_005 và consumer legacy dùng chung; ảnh mới chờ Founder manual QA/capture. Gallery contract đang FAIL cardRetry dòng171 đã ghi ở lượt trước; không thay picker trong gói này. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

## Ô nhận phép toán bàn bánh — Founder 05/10/2026

Chỉ activity recipe (màn bàn bánh): ô nhận tăng từ 112px lên 280px, vùng hit cũng 280×280 trước responsive hit expansion; thẻ phép toán vuông 235px vừa vùng nội dung trong khung, có padding. Sau đáp án đúng, hiện phép toán đã chọn ở hàng trên và `= kết quả` ở hàng dưới (ví dụ 1+1 / =2); sai giữ ô trống. Các màn khác giữ kích thước ô nhận 112px. Reuse number_socket, glyph và math_signs; không tạo ảnh mới.

Game typecheck và check:addition-village PASS, có kiểm riêng kích thước recipe/không đổi ô màn khác, sai không điền, đúng hiện biểu thức và số kết quả. Canvas mobile/desktop và ảnh gallery mới chờ Founder manual QA; fingerprint tự invalidate mẫu recipe/A04 và consumer dùng chung. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

## Thu gọn ô bàn bánh — Founder 05/10/2026

Chỉ recipe: thẻ phép toán từ 235 xuống 200px, ô nhận từ 280 xuống 220px và đưa tâm lên y=295. Mép dưới ô nhận ở y=405, trước mép trên hộp mở y=410, giúp thấy nắp hộp giữa bàn. Chữ phép toán giảm từ 48 xuống 40px, dấu từ 40 xuống 34px; bố trí số tại ±48 để có padding. Feedback trong ô vẫn hai hàng: phép toán và kết quả, chữ kết quả 42px. Các màn khác giữ thông số cũ; hitbox vẫn mở rộng theo tỉ lệ canvas, không thu theo ảnh cho nhỏ hơn contract.

Typecheck Game, check:addition-village và check:template-gallery PASS. Adapter kiểm thẻ/ô nhận chỉ recipe thu nhỏ, ô nhận không che nắp hộp và feedback vẫn hiện kết quả. Canvas mobile/desktop và ảnh gallery mới chờ Founder manual QA/capture; visual fingerprint tự đổi. Không asset mới, ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

## Giao giỏ: phép toán đủ và táo trên khay — Founder 05/10/2026

Chỉ activity delivery/av_010 và consumer cùng board: mỗi đơn hiển thị `a + b = ?` từ đầu. Khi giao đúng, thay dấu hỏi bằng tổng, ví dụ `4 + 3 = 7`. Giỏ đến khay rồi fade/co nhẹ biến mất; tách fruit khỏi giỏ, hạ từng quả và thu về 48px để nằm trên bề mặt khay. Trạng thái cuối và redraw/đơn tiếp theo chỉ có táo trên khay, không dựng lại rổ đã giao. Giữ số lượng, hai thứ tự giao, sai không đổi đơn, NPC vẫy và reduced motion (đặt táo thẳng lên khay, bỏ rổ ngay). Reuse asset/frame, không sinh ảnh mới.

Game typecheck, Addition và gallery contract PASS. Adapter kiểm dấu hỏi trước giao, phép toán sau giao, sai không complete, rổ bị hủy, đủ quả đúng vùng khay và redraw giữ trạng thái với cả normal/reduced motion. Canvas/audio thật và ảnh gallery mới pending Founder manual QA; visual fingerprint invalidate mẫu delivery/A04/av_010. Không ENV/key/service/dependency/migration mới; local/Vercel dùng cấu hình hiện có.

## So tổng trên đĩa cân và giữ đáp án trong ô — Founder 05/10/2026

Activity compare/av_012: tăng pan từ 175 lên 290px theo đúng tỉ lệ asset, treo đĩa tại cán y=505. Hai nhóm ứng với mỗi biểu thức đặt trong lòng đĩa tại x±58, tối đa 3 quả/hàng, token36px; đặt quả gần mặt đĩa thay vì pile tọa độ giỏ khiến táo nằm trên cán. Kéo dấu đúng thì ô nhận hiện dấu >/< / =; toàn pan group mang cả hai nhóm khi nghiêng. Cân được nới chân để phù hợp đĩa, giữ data/scoring.

Rà các ô nhận: Arithmetic giữ số/biểu thức và nay bổ sung dấu/operator; shared Phase3 token number_socket đánh dấu để phản hồi số/dấu tại đúng tọa độ sau đáp án đúng (grid, ô thiếu toán, so biểu thức), weekday hiện tên ngày trong ô; spatial-position đặt táo tại ô đúng, shape-sort giữ hình trong ô. MissingNumber/03E và CompareBalance/03C vốn điền tại gesture đã được thêm hold; FriendlyBoss ô so sánh cũng hiện dấu. Các ô nhận này giữ feedback ít nhất1100ms qua FeedbackSequence trước next question, kể cả reduced motion; vòng animation còn đang chạy vẫn tham gia gate hữu hạn. Sai không tự điền đáp án đúng. Không đổi backdrop/tokens vật lý khác, không sinh ảnh mới.

Game typecheck, Addition và gallery contract PASS. Adapter kiểm hai nhóm/tổng số quả trong pan, bounds không nằm trên cán, dấu hiện trong ô; handler shared Phase3 kiểm số/operator/dấu và hold trước chuyển lượt. Canvas mobile/desktop, âm thanh và ảnh gallery mới chờ Founder manual QA. Visual fingerprint invalidate các mẫu Arithmetic compare/A05, shared ô toán/grid, 03C/03E/boss và spatial/calendar liên quan; chưa capture ảnh mới. Không ENV/key/service/dependency/migration mới; local/Vercel giữ cấu hình hiện có.

## Hai nhóm trên xe và giỏ trước/sau vượt 10 — Founder 05/10/2026

- `av_008` và xe hai chuyến `av_015`: khay 1 giữ số hạng đầu, khay 2 chứa toàn bộ quả kéo thêm. Thả lên khay 1 vẫn snap vào khay 2; không lấp khay 1 theo tổng. Resize/sai giữ hai nhóm, xe vẫn chạy và bánh xe quay sau đúng.
- `av_014`: cùng một giỏ lúc đầu → sau khi thêm, như `av_005`; tổng 11–20, không cân/khay mười/giỏ thứ hai. Chạm xem lại; đáp án đúng hiện trong ô trước lượt mới. Quả xếp hàng trực tiếp, không tạo asset mới.
- Admin `phase3-fields.tsx` đổi tên lựa chọn/mô tả minh họa. Compiler chung đổi lời hướng dẫn. Giữ activity/ID/schema/đề và cách chấm, không migration hoặc biến ENV mới; preview Tạo/Sửa dùng cùng runtime.
- Visual fingerprint tự đổi theo Game/shared source: ảnh cũ trong thư viện mất hiệu lực (fingerprint toàn catalog). Mẫu trực tiếp ảnh hưởng A03 với `missing`/`balance`/xe và A06 xe; Founder dùng Thử lại ảnh hoặc Tạo lại toàn bộ ảnh để lưu ảnh Canvas mới. Chưa chụp Canvas/kiểm ảnh thật trong phiên AI vì không được tự mở browser.
- Verification: Game/Web typecheck, `check:addition-village` (6.000 replay, 500 boss, drop nhầm khay, giữ hai nhóm, giỏ trước/sau vượt 10, reduced-motion và cold-cache), `check:template-gallery` PASS. Canvas/touch/audio/ảnh gallery mới còn pending Founder manual QA.

## Căn ô táo trên xe ở lượt tiếp theo — Founder 05/10/2026

Sửa `cartFruitPoint`/`cartPile`: táo luôn cao 35px, cùng tâm hàng/cột như khay bên phải. Nhóm ban đầu vượt 10 có khay mười bổ sung phía trên cùng nhóm: 11 = 10 ở khay chính + 1 ở khay bổ sung; nhóm kéo thêm vẫn riêng bên phải. Không thu nhỏ táo hoặc nhét ba hàng vào khay hai hàng. Vùng thả nhận cả khay bổ sung. Admin cập nhật mô tả; cấu hình/đáp án/schema giữ nguyên, không thêm ENV hoặc asset. Regression kiểm 11/14/18 quả, tâm ô, kích thước, số lượng và drop nhầm khay. Visual fingerprint tự invalid ảnh cũ; mẫu xe A03/A06 và ảnh mới trong gallery còn pending Founder manual Canvas QA, chưa tự browser capture.

## Hai cách chơi hai bước trong Admin — review Founder 05/10/2026

Giữ `av_015`/A06 mặc định hai lượt cộng làm quen, hai đáp án (`journeyVersion:3`); không đổi node sang biểu thức đầy đủ hoặc đổi revision đã chơi. Thẻ đánh dấu lượt 1/2 reuse `number_tile` gỗ 64px, thay `number_stone`; không sinh art mới. Admin A06 — Biểu thức hai phép tính và S05 — Trừ qua hai bước có trường Cách chơi hai bước: làm quen hai lượt cộng hoặc biểu thức đầy đủ (`journeyVersion:2`). Chế độ đầy đủ cho sửa độc lập cả hai dấu ++/--/+-/-+, kiểm lượng trung gian/kết quả 0–20; chỉ trả lời kết quả cuối. Preview/Tạo/Sửa/OCR dùng cùng form/runtime.

Xe biểu thức đầy đủ chỉ có khay trái và xe, không có rổ phải; phép trừ đưa quả về khay trái. Fruit là con của container đồ đựng, chuyển hệ tọa độ khi snap, nên táo nằm trên xe và chạy cùng xe trong feedback. Không đổi layout picnic/tiệc nhận quà. Compiler lời hướng dẫn tương ứng; gallery mô tả A06/S05 đồng bộ. Tests chạy kéo thật qua input adapter cả bốn dấu, kiểm số quả cuối, parenting/chuyển động xe, kết quả trong ô và marker gỗ. Không biến ENV, asset mới, migration hoặc Git writes. Visual fingerprint toàn Game invalid ảnh cũ; actual Canvas/ảnh A06/S05 mới và touch/audio vẫn pending Founder manual QA, không tự browser capture.

**Verification lượt review mới:** Game/Web typecheck, `check:addition-village`, `check:template-gallery`, `check:teacher-forms` PASS. Form regression kiểm đổi chế độ, sửa hai dấu, lưu payload và giữ metadata; 6.094 hành trình hai phép tính qua model. Canvas/thumbnail thực tế chưa nghiệm thu.

## Review mới — nguồn xuất bản Admin và giỏ picnic/tiệc 05/10/2026

Theo chỉ đạo mới, 12 trạm client lấy revision CMS xuất bản từ DB; đã kiểm API thật đủ12 và parity payload/đáp án/campaign/thứ tự. Phương án chỉ nhập nháp trước đây bị thay thế. Giữ immutable lịch sử/author edits/hidden/deleted, offline dùng snapshot Admin đã tải. Chi tiết migration, rules và deploy tại README phase, mục Đồng bộ12 trạm.

A06 av_016/av_018: rổ lớn bên trái chứa đúng số quả, không thú bưng rổ hoặc khay nguồn. Kéo cả rổ lên bàn, từng quả snap vào nhóm thứ hai; rổ rỗng về lại vị trí đầu và vẫn hiện. Khay bàn giữ hai toán hạng, ví dụ9 và3; nhóm trên10 dùng khay phụ cùng phía. Lượt boss dùng cùng board. Preview Admin chung runtime, thêm mô tả form; ảnh gallery bị invalidate theo visual fingerprint, ảnh mới và Canvas/touch/audio pending Founder manual.
