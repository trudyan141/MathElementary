# Universal Practice Engine — Kiến Trúc Sinh Biến Thể Bài Tập & Chơi Lại

> **Căn cứ hệ thống:** Tuân thủ Quy Tắc 17 trong `AGENTS.md`.  
> **Source code:** `packages/shared-types/src/practice.ts`, `apps/game/src/models/regionPath.ts`.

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

Hai bộ kiểm thử độc lập được duy trì để bảo đảm chất lượng:
1. `node scripts/check-practice.cjs`: Kiểm tra 256 seeds cho cả 10 màn seed chuẩn, kiểm tra validation API, kiểm tra chu trình cộng thưởng 5 hạt dẻ.
2. `node scripts/check-admin-replay.cjs`: Kiểm tra tính biến thiên ngẫu nhiên của các màn Admin tạo (Number Line, Tap Count, Drag Drop) và kiểm tra cơ chế Extensible Fallback.
