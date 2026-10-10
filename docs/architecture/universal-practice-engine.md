# Universal Practice Engine — Kiến Trúc Sinh Biến Thể Bài Tập & Chơi Lại

> **Căn cứ hệ thống:** Tuân thủ Quy Tắc 17 trong `AGENTS.md`.  
> **Source code:** `packages/shared-types/src/practice.ts`, `practice-space.ts`, `practice-variety.ts`, `apps/game/src/services/practiceSession.ts`, `apps/game/src/models/regionPath.ts`.

---

## 1. Bối Cảnh & Vấn Đề Trước Đây

### 1.1 Hiện tượng Treo máy (Canvas Freeze)
Khi bé hoàn thành một màn chơi tự tạo từ Admin CMS (ví dụ Màn 11 do Admin thêm vào) và đạt màn hình Khen Thưởng (`VictoryScene`), nếu bé bấm nút **"Chơi Lại"** (Replay), màn hình game bị đơ cứng, không thể tương tác được nữa.

### 1.2 Nguyên nhân gốc rễ (Root Cause)
1. Nút "Chơi Lại" gọi `newPractice(levelId)` để cấp một bộ sinh ngẫu nhiên `PracticeDescriptor { version: 1, seed, levelId }`.
2. Scene gameplay khởi tạo qua `blueprintForLevel(levelId, practice)`.
3. Hàm `practiceBlueprint(levelId, practice)` trước đây chỉ tra cứu trong mảng tĩnh 10 màn seed gốc:
   ```typescript
   // CODE CŨ TRƯỚC ĐÂY:
   const source = seedLevels.levels.find(l => l.levelId === levelId);
   if (!source) throw new Error('Unknown template'); // <-- NÉM LỖI LÀM GÃY LIFECYCLE PHASER!
   ```
4. Do các màn tự tạo từ Admin có mã động (ví dụ `gm_174090...`), `source` trả về `undefined` dẫn tới exception `Unknown template`. Lỗi này không được bắt trong Phaser scene lifecycle khiến Canvas bị freeze hoàn toàn.
5. Hơn nữa, với các màn do Admin tạo, Founder mong muốn rằng khi bấm chơi lại, **hệ thống phải tự động sinh ra một biến thể đề bài mới** (thay đổi số lượng, vị trí khuyết, phép tính ngẫu nhiên) tương tự như 10 màn mặc định ban đầu, vì màn Admin tạo đóng vai trò là blueprint mẫu (default).

---

## 2. Kiến Trúc Universal Practice Generator

Các mục 2–3 mô tả bộ sinh seed lịch sử v1/v2, vẫn giữ để chấm/retry dữ liệu cũ. Lượt mới dùng miền đầy đủ và descriptor v3 trong hợp đồng hiện hành bên dưới.

```mermaid
graph TD
    A[Bé bấm nút Chơi Lại trên VictoryScene] --> B[Tạo PracticeDescriptor với seed mới]
    B --> C[Phaser Scene.init]
    C --> D[blueprintForLevel: Tìm Dynamic Blueprint hoặc Seed Level]
    D --> E[practiceBlueprint levelId, practiceDescriptor, baseBlueprint]
    E --> F{Kiểm tra ID & Mechanic}
    F -->|Seed nf_001..nf_010| G[Giữ nguyên 100% Deterministic Seed Logic]
    F -->|Dynamic / Admin Level| H[Phân nhánh theo mechanicType]
    H -->|tap_count| I1[Random targetCount 1..10, spawnCount, expectedAnswer]
    H -->|number_line| I2[Random start, missingIndex, sinh options và fullSequence]
    H -->|drag_drop| I3[Random a, b thỏa mãn a+b<=10 hoặc a-b>=0]
    H -->|compare_balance| I4[Random hai vế a vs b, cập nhật dấu / bên lớn hơn]
    H -->|puzzle_gate| I5[Xáo trộn 4 khối hình, gán lại targetSlots]
    H -->|sort / story / boss| I6[Randomize bộ số và câu hỏi theo từng mechanic]
    F -->|Mini-game mới tương lai| J[Extensible Fallback: Trả về baseBlueprint - Zero Freeze!]
    G --> K[Trả về PrebuiltLevelBlueprint biến thể mới]
    I1 --> K
    I2 --> K
    I3 --> K
    I4 --> K
    I5 --> K
    I6 --> K
    J --> K
    K --> L[Scene render đề bài mới mượt mà 60 FPS]
```

---

## 3. Các Nguyên Tắc Thiết Kế Cốt Lõi

### 3.1 Quy Tắc 100% Tương Thích Ngược (Seed Backward Compatibility)
- Đối với 10 màn seed ban đầu (`nf_001` đến `nf_010`), thuật toán sinh ngẫu nhiên từ PRNG seed được giữ nguyên vẹn 100%, bảo đảm bộ kiểm thử 256 seeds trong `scripts/check-practice.cjs` luôn PASS tuyệt đối.

### 3.2 Quy Tắc Đề Bài Động Phổ Quát (Universal Mechanic Mutator)
Đối với các màn tự tạo từ Admin CMS hoặc màn chơi động:
- **`number_line`**:
  - Tự động đo độ dài chuỗi (`seqLen = sequence.length`).
  - Chọn vị trí khuyết ngẫu nhiên: `missing = int(0, seqLen - 1)`.
  - Chọn số bắt đầu ngẫu nhiên: `start = int(0, 10 - seqLen)`.
  - Tự động sinh `fullSequence`, `d.sequence` (với slot `null` tại vị trí khuyết) và 3 options lựa chọn chứa đáp án đúng.
- **`tap_count`**:
  - Tự động sinh số lượng đối tượng mới $n \in [1, 10]$ (hoặc theo ngưỡng cấu hình), xóa các vị trí spawn cứng để scene tự rải ngẫu nhiên.
  - Cập nhật `v.expectedAnswer = n`, `v.calculation = String(n)`.
- **`drag_drop`**:
  - Nhận diện phép cộng hoặc phép trừ từ dữ liệu ban đầu.
  - Với phép cộng: sinh $a \in [1, 8]$, $b \in [1, 10-a]$ sao cho tổng $a + b \le 10$.
  - Với phép trừ: sinh $a \in [2, 9]$, $b \in [1, a]$ sao cho kết quả $a - b \ge 0$.
- **`compare_balance`**:
  - Dạng so sánh số lượng vật phẩm: sinh hai vế $a \ne b \in [1, 10]$, xác định `correctSide`.
  - Dạng so sánh biểu thức dấu: sinh hai số $a, b \in [0, 10]$, xác định `expectedSign` (`>`, `<`, `=`).
- **`puzzle_gate`**:
  - Dùng thuật toán Fisher-Yates shuffle để hoán đổi thứ tự 4 khối hình học và gán 2 slot cần ghép.

### 3.3 Zero-Freeze Guarantee (Bảo Đảm Tuyệt Đối Không Treo Máy)
- Khi gặp một mini-game mới trong tương lai hoặc bất kỳ màn nào chưa được định nghĩa hàm mutate riêng:
  ```typescript
  else {
    // Extensible Fallback: Zero-Freeze Guarantee for future mini-games
    return level;
  }
  ```
- **TUYỆT ĐỐI KHÔNG ném ngoại lệ (`throw new Error`)** làm gãy luồng xử lý của Phaser. Hệ thống sẽ trả về nguyên trạng blueprint của màn, cho phép bé tiếp tục chơi lại màn chơi một cách mượt mà và an toàn.

---

## 4. Kiểm Thử & Xác Thực Tự Động

Các bộ kiểm thử độc lập được duy trì để bảo đảm chất lượng:
1. `node scripts/check-practice.cjs`: Kiểm tra 256 seeds cho cả 10 màn seed chuẩn, kiểm tra validation API, kiểm tra practice-only không cấp tiền thưởng campaign và retry giữ đúng đề cũ.
2. `pnpm check:practice-exact`: Liệt kê hết miền trạm thường trong fixture, kiểm rank/chữ ký/solver/API, biên các profile Admin, miền tổ hợp lớn, lịch sử gọn, chuyển revision và vòng mới. Nhận thêm đường dẫn JSON catalog công khai để audit trạm published hiện hành.
3. `node scripts/check-admin-replay.cjs`: Kiểm tra tính biến thiên ngẫu nhiên của các màn Admin tạo (Number Line, Tap Count, Drag Drop) và kiểm tra cơ chế Extensible Fallback.


## Hợp đồng hiện hành: hai lượt và thao tác dễ chạm

Quyết định Founder hiện hành: mọi trạm thường lớp 1 có placement đã xuất bản ở tất cả đảo dùng hai lượt; default/minimum game mới là hai. Migration liệt kê và chuyển mọi số lượt khác hai, kể cả cấu hình đặc biệt; boss giữ câu/lượt riêng. Phạm vi này thay giới hạn Rừng/Làng của kế hoạch ban đầu. Số placement thực tế lấy từ Admin/API, không cố định theo số trong tài liệu lịch sử. [Plan Founder review](../phases/phase-03-grade1-expansion/four-gameplay-bugs-founder-review-2026-10-05.md); [nhật ký/evidence](../CHANGELOG.md#four-gameplay-bugs-2026-10-05).

`practice-space.ts` định nghĩa **toàn bộ miền biến thể hợp lệ theo cấu hình luyện tập của từng mechanic**, không lấy mẫu seed và không có trần 2.048. Miền giữ giới hạn số, phép tính, số vật/câu, mode và kỹ năng của bài; không mở sang bài toán ngoài cấu hình đã duyệt. Chữ ký chỉ gồm dữ kiện học tập/đáp án: đổi thứ tự options, art, vị trí hay câu dẫn không tạo đề mới. Câu boss tổng hợp chỉ tính câu con thực sự được chọn; thay các trạm xe buýt không xuất hiện trong câu đó không được tính là đề mới.

Miền phép tính cơ bản có cả số 0 trong giới hạn 0–10; ArithmeticAdventure xét mọi toán hạng 0–20 thỏa resultMin/resultMax, không giữ cửa sổ a≤14/b≤5 của PRNG cũ. Xe buýt xét khách ban đầu 0–sức chứa và mọi lượt lên/xuống hợp lệ theo mode/sức chứa, không giới hạn khách đầu 2–8 hoặc lượt lên≤3. Lịch xét đủ ngày hợp lệ của tháng và tuần 0–4; bảng hàng chục nhận cả số 0 và mốc cuối hợp lệ. Các cấu hình lesson đếm 1–5/6–10 và giới hạn cơ chế/kỹ năng vẫn giữ.

Các miền số lượng/phép tính dùng tập giá trị đầy đủ; chọn lớn/bé và tập hình dùng tổ hợp; ghép nhóm dùng hoán vị không lặp; ghép tổng/xe buýt đếm nhánh hợp lệ bằng quy hoạch động; boss dùng tích các miền câu con. Kích thước/rank dùng `bigint`, ánh xạ rank ↔ đề chính xác và dựng riêng đề cần chơi, không tạo mảng tỷ phần tử. Cấu hình chỉ một đề hoặc mechanic tương lai chưa có biến thiên trả blueprint an toàn và cảnh báo ở validate Tạo/Sửa/OCR; không hứa đề mới vô hạn.

`practice-variety.ts` duyệt một hoán vị đầy đủ của miền. Lịch sử lưu offset/bước nguyên tố cùng nhau/con trỏ, tránh tăng storage theo số đề đã chơi; phép kiểm membership đối chiếu miền revision cũ để giữ các đề đã dùng khi cấu hình thay đổi. Chỉ mở vòng mới sau khi xác minh mọi đề trong miền hiện hành đã dùng; giữ đề vừa chơi ra khỏi vị trí đầu vòng mới nếu miền còn hơn một đề, nhưng vẫn để đề đó xuất hiện ở lượt sau trong vòng. Miền chọn lớn/bé bị thu hẹp mà miền cũ đã dùng hết được nhận diện trực tiếp, không quét hàng tỷ đề. Lượt tìm qua lịch sử giao miền phức tạp trả quyền render sau mỗi 128 ứng viên; `requestPractice` hủy khi shutdown/thay request và chờ khi scene pause, không gọi callback scene đã rời. Nếu gọi trong `create()` (Phaser CREATING), phải chờ sự kiện `create` sau khi scene chuyển RUNNING trước khi tạo câu; hủy cả listener này khi shutdown/thay request để boss tiếp tục phiên đã lưu không bị kẹt Canvas trống.

Descriptor v3 lưu `rank` dạng chuỗi số thập phân, seed cho dựng hình và immutable `contentVersionId`. Client/server dùng cùng hàm tái dựng; API từ chối rank ngoài miền hoặc trộn rank/revision trong một run. Descriptor v1/v2 và thuật toán PRNG lịch sử không đổi. Lịch sử theo childId + levelId, giữ qua revision; cache miền theo blueprint đầy đủ, lịch sử cũ được nâng cấp từ chữ ký và descriptor đã chơi. Storage đầy vẫn dùng memory để game tiếp tục; memory không tồn tại qua reload nếu không lưu được. Retry giữ descriptor/immutable revision; bài chưa hoàn thành quay lại map giữ đề, bài đã hoàn thành sinh lượt mới. Practice-only không cấp thưởng campaign; biến thể lượt campaign có `campaignReplay` để chứng minh lượt với server.

Nút loa `audio_speaker` canonical là sprite riêng cạnh bảng đề, hit area 96 × 96, hoạt động khi ẩn chữ. Phát đúng prompt hiện tại; debounce 350ms, giữ mute/voice, ưu tiên đọc lại trước idle hint trong khoảng hữu hạn. Resize/shutdown bỏ listener/control cũ và dừng voice. Không thêm HTML/SVG/icon hoặc crop mockup.

Node map resolve bằng vùng hit chuẩn trong local transform cho cả pointerdown/up; vật trang trí bé/Nene không quyết định trạm. HUD interactive vẫn nhận click riêng, kéo map không vào game, trạm khóa không mở. Handoff sau bước nhảy idempotent và có deadline hữu hạn; blueprint chưa tải báo thử lại.

Kéo thả so giao nhau vùng thân vật với vùng đích, thêm padding 18px; tổ chim 190 × 150 với thân trứng 110 × 140. Nhận mép không dò đáp án: chọn đích gần nhất còn nhận vật, sai vẫn phản hồi sai. Một đích: chạm vật tự bay; nhiều đích: chọn vật rồi chọn đích. Tween bay 260ms, reduced motion đặt ngay, deadline 900ms; hủy scene/vật không gửi đáp án cũ. Puzzle, các bảng ArithmeticAdventure và xe buýt dùng cùng nguyên tắc nhận mép; giữ cấu hình/dữ kiện của Admin.

### Chuyển revision và tiến độ

Admin `/games` có **Kiểm tra chuyển toàn bộ trạm lớp 1 sang 2 lượt**, hiển thị đảo/ID/revision/số lượt và lỗi cụ thể trước khi áp dụng qua `/api/admin/games/two-play-migration`. Phạm vi độc lập với bộ lọc trang. Cần phiên Admin có quyền author + publish và origin hợp lệ. Transaction khóa catalog, kiểm fingerprint toàn bộ hàng nguồn chống chỉnh sửa đồng thời; chỉ game published lớp 1 có placement đúng vùng và số lượt khác hai, missing policy được hiểu legacy ba. Boss nhận diện từ placement, mechanic hoặc policy, không chuyển. Preflight compiler/parity lỗi hoặc policy version khác2 chặn cả batch; lỗi ghi rollback toàn bộ. Trạm chưa publish, hidden/deleted hoặc không có placement không bị thay đổi.

Luồng policy-only này kế thừa trạng thái xuất bản của đúng active revision: server tự clone revision bất biến, chỉ thay `playsRequired`, materialize default còn thiếu và giữ mọi trường policy đã có (kể cả extension), payload, đáp án, kỹ năng/chủ đề, thứ tự/placement và reward. Request chỉ nhận fingerprint, không nhận nội dung sửa. Không chạy lại xác nhận curriculum cho bài đã xuất bản không đổi nội dung, không tự đánh dấu SGK verified. Luồng xuất bản thông thường dùng `requirePublishable`: SGK là tham chiếu tùy chọn cho mọi nội dung theo [contract](../phases/phase-03-grade1-expansion/content-admin-integration.md#tham-chiếu-sgk-tùy-chọn), giữ compiler và preview đúng revision. Audit server lưu old/new revision theo phạm vi tất cả đảo lớp1. Đọc trạng thái kết quả trong transaction trước COMMIT để không báo lỗi rollback sau khi đã lưu. Preview/Canvas và rollout thật vẫn phải có evidence riêng; parity tự động không thay manual QA.

Published revision cũ thiếu policy vẫn dùng legacy ba lượt cho tới khi publish revision mới; không âm thầm đổi default của revision lịch sử. Giữ policy version 2 để ledger đã xác minh không reset. Một lượt cũ còn một lượt; hai lượt đã server xác minh được công nhận hoàn thành khi profile đọc policy hai lượt, ở mọi đảo lớp1 có placement published hợp lệ (không nhận boss). Không thu hồi completed/thưởng; guard completed và reward ledger ngăn trao thưởng lần đầu lặp. Chấm/retry dùng revision lịch sử, policy hoàn thành dùng revision publish hiện hành. Gallery fingerprint bao phủ thay đổi scene/default/shared runtime; tạo lại ảnh bằng batch server đã có sau khi cập nhật, không tự capture khi mount/modal lỗi.

Kiểm logic offline: `pnpm check:gameplay-bugs`; kiểm gallery: `pnpm check:template-gallery`. Các lệnh không cần đọc ENV thật hay mở trình duyệt. Founder kiểm Canvas/giọng đọc/desktop/mobile và preview/ảnh thực tế theo quy trình dự án.
