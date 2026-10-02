> **ARCHIVE — bản Founder gửi ngày 02/10/2026, chưa duyệt, không dùng làm lệnh triển khai.** Nội dung gốc phía dưới được giữ nguyên để truy vết. Kết luận/điều chỉnh tại [implementation-plan.md](implementation-plan.md); các claim SGK và completion trong bản gốc chưa hợp lệ.

# BẢN KẾ HOẠCH TỔNG THỂ & BẢNG ĐẶC TẢ TOÀN DIỆN PHASE 3
*(Toàn Bộ Toán Lớp 1 — 6 Vùng Đất — 64 Màn Chơi — SGK Kết Nối Tri Thức Với Cuộc Sống)*

---

## MỤC LỤC
1. [Tổng Quan Phase 3 (100% Tiếng Việt)](#phần-1-tổng-quan-phase-3-100-tiếng-việt)
2. [Quy Chuẩn Mở Khóa Đảo & Chuỗi Animation Điện Ảnh](#phần-2-quy-chuẩn-mở-khóa-đảo--chuỗi-animation-điện-ảnh)
3. [Thiết Kế Nâng Cấp Đột Phá Toàn Bộ 14 Mini-Game (8 Cũ + 6 Mới)](#phần-3-thiết-kế-nâng-cấp-đột-phá-toàn-bộ-14-mini-game)
4. [Sơ Đồ Cấu Hình Linh Hoạt Trên Admin CMS](#phần-4-sơ-đồ-cấu-hình-linh-hoạt-trên-admin-cms)
5. [Bảng Đặc Tả Chi Tiết 100% Từng Màn Chơi Của 5 Hòn Đảo (54 Màn)](#phần-5-bảng-đặc-tả-chi-tiết-100-từng-màn-chơi-trong-5-hòn-đảo-mới)
6. [Nguyên Tắc Bảo Toàn & Tương Thích Ngược 100% (Zero Regression)](#phần-6-nguyên-tắc-bảo-toàn--tương-thích-ngược-100-zero-regression)
7. [Lộ Trình Triển Khai Thực Chiến 4 Chặng (Gantt Chart)](#phần-7-lộ-trình-triển-khai-thực-chiến-4-chặng)
8. [Ma Trận Rủi Ro & Kiểm Soát Chất Lượng](#phần-8-ma-trận-rủi-ro--kiểm-soát-chất-lượng)

---

## PHẦN 1: TỔNG QUAN PHASE 3 (100% TIẾNG VIỆT)

### 1.1. Mục Tiêu Cốt Lõi
- **Phase 1** là bản MVP (1 vùng đất duy nhất: *Rừng Số Học* với 10 màn chơi cơ bản).
- **Phase 2** là nền tảng *Admin CMS & Quản trị đề thi*.
- **Phase 3** là bước nhảy vọt hoàn thiện **toàn bộ chương trình môn Toán Lớp 1** theo bộ sách giáo khoa chuẩn *"Kết nối tri thức với cuộc sống"* (Quyết định 3588/QĐ-BGDĐT).

### 1.2. Quy Mô 6 Vùng Đất & 64 Màn Chơi
Game không tạo 64 giao diện riêng lẻ mà dùng hệ thống **Bộ khung cơ chế (Mechanic Templates)** nạp dữ liệu câu hỏi động (**Blueprints**) từ cơ sở dữ liệu.
Tổng cộng toàn bộ Lớp 1 gồm **64 màn chơi** chia làm 6 vùng đất (6 hòn đảo):

| STT | Tên Vùng Đất (Đảo) | Phạm vi kiến thức SGK Lớp 1 | Số màn chơi | Trạng thái hiện tại |
|:---:|---|---|:---:|---|
| **1** | **Rừng Số Học** | Đếm, nhận biết số, so sánh số lượng (0 đến 10) | **10 màn** | Đã hoàn thành ở Phase 1 (MVP) |
| **2** | **Làng Phép Cộng** | Khái niệm cộng, cộng trong phạm vi 10, cộng không nhớ trong phạm vi 100 | **12 màn** | Đang khóa (grayscale), làm ở Phase 3 |
| **3** | **Dòng Sông Phép Trừ** | Khái niệm trừ, trừ trong phạm vi 10, trừ không nhớ trong phạm vi 100 | **12 màn** | Đang khóa (grayscale), làm ở Phase 3 |
| **4** | **Thành Phố Hình Khối** | Nhận biết hình phẳng, khối lập phương, khối hộp chữ nhật, định hướng không gian | **10 màn** | Đang khóa (grayscale), làm ở Phase 3 |
| **5** | **Đỉnh Núi Đo Lường** | So sánh dài/ngắn, cao/thấp, đo độ dài bằng thước kẻ vạch 0 cm | **10 màn** | Đang khóa (grayscale), làm ở Phase 3 |
| **6** | **Lâu Đài Thời Gian** | Xem đồng hồ giờ đúng, các ngày trong tuần, đọc tờ lịch tháng | **10 màn** | Đang khóa (grayscale), làm ở Phase 3 |
| **Tổng** | **Toàn Bộ Lớp 1** | **Bao phủ 100% chương trình Toán Lớp 1 chuẩn** | **64 màn** | **10 màn cũ + 54 màn mới cần làm** |

> [!NOTE]
> Màn cuối cùng của mỗi vùng chính là **Màn Boss Review** (ví dụ: màn số 10 của Rừng, màn số 12 của Làng Phép Cộng...). Màn Boss được tính trực tiếp trong tổng 64 màn, hợp tác thân thiện, giải cứu chướng ngại vật, không bạo lực.

---

## PHẦN 2: QUY CHUẨN MỞ KHÓA ĐẢO & CHUỖI ANIMATION ĐIỆN ẢNH

### 2.1. Điều Kiện Mở Khóa Đảo
- **Mặc định (Sư phạm SGK):** Mở tuần tự từng đảo sau khi đánh bại Boss cuối của đảo trước:  
  **Rừng Số Học $\rightarrow$ Làng Phép Cộng $\rightarrow$ Dòng Sông Phép Trừ $\rightarrow$ Thành Phố Hình Khối $\rightarrow$ Đỉnh Núi Đo Lường $\rightarrow$ Lâu Đài Thời Gian**.
- **Lối tắt Phụ huynh / Giáo viên (Settings):** Đăng nhập Google, vào màn Cài đặt gạt bật công tắc **"Mở khóa toàn bộ các đảo" (Unlock All Islands)**.

### 2.2. Kịch Bản Animation Mở Khóa Điện Ảnh (Cinematic Island Unlock)
Khi quay về màn `WorldMapScene`, nếu phát hiện có đảo mới được mở khóa từ trạng thái xám khóa:
1. **Lia Camera & Tan Mây (0.0s – 0.8s):** Camera lia êm đến hòn đảo mới mở; mây trắng trôi dạt sang hai bên và tan biến dần (`fade-out`).
2. **Bung Chốt Khóa & Nổ Bụi Sáng (0.8s – 1.6s):** Ổ khóa gỗ Chibi rung lắc dữ dội (`shake`), chốt khóa bật mở "tách!" rồi vỡ tan thành mưa hạt bụi vàng lấp lánh (Particle burst 450ms).
3. **Hồi Sinh Sắc Màu (1.6s – 2.6s):** Hòn đảo chuyển mượt từ đen trắng (grayscale) sang màu sắc tươi sáng, rực rỡ đầy sinh khí.
4. **Đảo Nhún Nảy (Squash & Stretch) & Kèn Khải Hoàn (2.6s – 3.5s):** Toàn bộ hòn đảo nhún nhẹ rồi nảy bổng lên, pháo hoa hoa lá bừng nở cùng âm thanh kèn khải hoàn tưng bừng.

```mermaid
sequenceDiagram
    autonumber
    actor Founder as Bé / Phụ Huynh
    participant Settings as Cài Đặt / Boss Màn Chơi
    participant Map as Màn Hình World Map (02)
    participant Audio as Âm Thanh & Game Juice

    Founder->>Settings: Đánh bại Boss đảo HOẶC Gạt bật "Mở khóa toàn bộ đảo"
    Settings-->>Map: Lưu cờ: justUnlockedWorldIds = ['addition_village', ...]
    Founder->>Map: Quay trở về Bản Đồ Thế Giới
    Map->>Map: Khóa tạm tương tác (Camera lia êm đến đảo mới mở)
    Map->>Audio: Phát âm thanh huyền bí, mây mù tan dần (drift & fade out)
    Map->>Map: Ổ khóa gỗ rung bần bật, chốt bung mở, vỡ tan thành hạt bụi sao vàng
    Map->>Map: Hòn đảo từ grayscale biến đổi màu sắc rực rỡ (Tween Desaturate -> Vibrant Color)
    Map->>Audio: Đảo nhún nảy (Squash & Stretch), pháo hoa bung nở, kèn khải hoàn "Tadaaa!"
    Map->>Map: Mở khóa tương tác cho bé bấm vào khám phá đảo mới!
```

---

## PHẦN 3: THIẾT KẾ NÂNG CẤP ĐỘT PHÁ TOÀN BỘ 14 MINI-GAME

### Sơ Đồ Tổng Quan Nâng Cấp 14 Mini-Game
```mermaid
mindmap
  root((Nâng Cấp 14 Mini-Game))
    8 Game Cũ Phase 1
      03 Chạm & Đếm: Đếm cách quãng + Đếm lọc phân loại
      03A Kéo Thả: Đa vật thể + Đa nguồn sang đích + Tách gộp
      03B Trục Số: Bước lớn + Nhảy lùi - + Chuỗi bước a + b - c
      03C Cân Thăng Bằng: Biểu thức vs số + Damping physics
      03D Sắp Xếp: 2 chiều tăng/giảm + Chèn số dạt chỗ
      03E Điền Số: Điền dấu + - + Dãy số logic + Đa nghiệm
      03F Ghép Hình: Xoay hình 90/180 + Tangram 2 mảnh
      03G Boss Review: 3 giai đoạn biến hóa + Boss tương tác
    6 Game Mới Phase 3
      03H Bó Chục: Tháo/Buộc que tính + Bảng 100 số +10 -10
      03I Đo Độ Dài: Thước di chuyển tự do + Bẫy lệch vạch 0
      03J Đồng Hồ: Xoay kim + Đồng bộ cơ/số + Chu kỳ ngày đêm
      03K Lịch Tuần: Bánh xe thời gian + Xé lịch ngày
      03L Hình Khối: Xoay 2.5D đếm mặt + Xây tháp vật lý
      03M Xe Buýt: Phép tính kết hợp trực quan lên/xuống xe
```

### Chi Tiết Nâng Cấp Từng Mini-Game:

#### Nhóm I: Nâng Cấp 8 Mini-Game Cốt Lõi Từ Phase 1
1. **`03` Chạm & Đếm (`Tap & Count`):** Thêm chế độ đếm cách quãng (`+2, +5, +10`), đếm phân loại lọc đối tượng mục tiêu; âm thanh chuông Arpeggio cao độ tăng dần; hiệu ứng lốc xoáy hạt sáng gom đồ vật.
2. **`03A` Kéo Thả Đa Năng (`Multi-target Drag & Drop`):** Hỗ trợ kéo đa vật thể; đa nguồn sang đa đích (phân loại vào nhiều giỏ); mô hình Tách & Gộp số lượng (Number Bonds) trực quan.
3. **`03B` Trục Số Thần Kỳ (`Advanced Number Line`):** Nhảy bước lớn (`+2, +5, +10`); nhảy lùi phép trừ (`-`); chuỗi bước nhảy kết hợp (`a + b - c`); trục số bí ẩn ẩn bớt số ở phiến đá rêu xanh.
4. **`03C` Cân Thăng Bằng & So Sánh (`Algebraic Balance Scale`):** So sánh biểu thức với số (`3 + 2 < 6`); cân 2 vế biểu thức (`4 + 1 = 3 + 2`); mô phỏng vật lý đòn cân nghiêng thật (damping physics) rung rinh trước khi thăng bằng.
5. **`03D` Sắp Xếp Thứ Tự (`Dynamic Sorting`):** Hỗ trợ 2 chiều Tăng dần và Giảm dần; sắp xếp theo chiều cao, độ dài; tính năng chèn số tự dạt sang hai bên nhường chỗ (`magnetic slot displacement`).
6. **`03E` Điền Chỗ Trống (`Missing Elements`):** Điền dấu phép tính (`+` hoặc `-`); điền nhiều ô trống; dãy số quy luật logic; hỗ trợ đa nghiệm đúng (chấp nhận cả `1+5`, `2+4`, `3+3`).
7. **`03F` Cổng Hình Học Ghép Hình (`Tangram & Puzzle Gate`):** Xoay hình tự do 90/180 độ; ghép 2 hình tam giác thành 1 hình vuông lớn; quẹt tay vẽ viền hình phát sáng trước khi ráp.
8. **`03G` Thử Thách Boss Thân Thiện (`Multi-phase Boss`):** Trận Boss 3 giai đoạn biến hóa (Đếm nhanh $\rightarrow$ Tính nhẩm $\rightarrow$ Giải cứu chướng ngại vật); môi trường giải phóng từng phần; Boss có biểu cảm tương tác nhào lộn/gãi đầu đa dạng.

#### Nhóm II: Nâng Cấp 6 Mini-Game Mới & Mở Rộng Trong Phase 3
9. **`03H` Bó Chục & Bảng Số Đến 100 (`Place Value Workshop`):** Tương tác tháo bó que tính xòe ra thành 10 que và buộc bó que thắt nơ đỏ; bảng 100 số ma thuật (lướt xuống `+10`, lướt lên `-10`); bàn tính Soroban Chibi.
10. **`03I` Đo Độ Dài Thước Kẻ (`Length Measurement`):** Cây thước kẻ di chuyển tự do để ướm vào vật; thử thách bẫy thước đặt lệch vạch 0 cm (`7 - 2 = 5cm`); đo bằng đơn vị tự ước lượng (in dấu gang tay liên tiếp).
11. **`03J` Đồng Hồ Xoay Kim Giờ Đúng (`Interactive Clock`):** Hai chiều tương tác (xoay kim cơ hoặc đọc giờ chọn thẻ); đồng bộ đồng hồ kim cơ với bảng điện tử số (`08:00`); mô phỏng chu kỳ ngày nắng / đêm sao lấp lánh qua khung cửa sổ.
12. **`03K` Lịch & Thứ Trong Tuần (`Calendar Wheel & Tear-off`):** Bánh xe 7 ngày trong tuần xoay tròn thể hiện tính chu kỳ; quẹt tay xé tờ lịch cũ nghe tiếng rách giấy "xoẹt" chân thực; bài toán quan hệ Hôm qua - Hôm nay - Ngày mai.
13. **`03L` Hình Khối & Định Hướng Không Gian (`Solids & Space`):** Xoay khối 2.5D quanh trục đứng để nhìn các mặt vuông vức; trò chơi xếp tháp cân bằng vật lý (khối hộp xếp vững, quả bóng lăn tuột khúc khích); mê cung định hướng bước đi.
14. **`03M` Chuyến Xe Buýt Kỳ Thú (`Mixed Math Bus Journey`):** Xe buýt Chibi chạy qua các trạm dừng: đón thêm bạn (`+`), trả bạn xuống (`-`), chốt lại phép tính kết hợp; Admin có thể đổi skin thành Đoàn tàu hỏa hoặc Thuyền buồm.

---

## PHẦN 4: SƠ ĐỒ CẤU HÌNH LINH HOẠT TRÊN ADMIN CMS

```mermaid
graph TD
    A["Admin Tạo Câu Hỏi Mới"] --> B{"Chọn Dạng Phép Tính"}
    B -->|Đơn giản| C["2 Số Hạng: a + b hoặc a - b"]
    B -->|Nhiều bước| D["Chuỗi Số Hạng: a + b + c hoặc a - b - c"]
    B -->|Kết Hợp| E["Trộn Lẫn: a + b - c hoặc a - b + c"]
    
    C --> F["Chọn Mini-game Hiển Thị"]
    D --> F
    E --> F
    
    F --> G["03A Kéo thả đa năng (Đa nguồn/Đích)"]
    F --> H["03B Trục số nhảy tiến/lùi"]
    F --> I["03E Điền số khuyết/Điền dấu"]
    F --> J["03M Xe buýt trực quan kết hợp"]
    
    G --> K["Live Preview Trực Tiếp Trên Admin Web"]
    H --> K
    I --> K
    J --> K
```

* **Trình tạo số hạng động (Dynamic Operands Builder):**
  - Nút bấm `[+ Thêm số hạng]`: Cho phép bài toán có 2, 3, hay 4 số hạng.
  - Dropdown chọn toán tử độc lập (`+` hoặc `-`).
* **Tùy chọn kéo thả linh hoạt:** 1 đến 20 vật kéo, 1 đến 4 giỏ đích, chế độ kéo tự do hay theo thứ tự.
* **Xem trước tức thì (Real-time Live Preview):** Admin chỉnh số đến đâu, màn hình preview Phaser bên cạnh chạy thử bài toán y hệt trên máy của bé.

---

## PHẦN 5: BẢNG ĐẶC TẢ CHI TIẾT 100% TỪNG MÀN CHƠI TRONG 5 HÒN ĐẢO MỚI

---

### ĐẢO 2: LÀNG PHÉP CỘNG (12 Màn Chơi)
> **Bối cảnh:** Ngôi làng cổ tích ấm áp của muôn loài, nơi các con vật cùng nhau gom góp mùa màng, bắc cầu gỗ và xây tổ ấm.  
> **Trọng tâm SGK:** Phép cộng trong phạm vi 10, khái niệm gộp số, các số đến 100 và cộng không nhớ trong phạm vi 100.

| STT | Tên Màn Chơi | Bài học SGK | Mini-game (Mechanic) | Cách bé chơi & Thao tác tương tác | Animation & Phản hồi Game Feel |
|:---:|---|---|:---:|---|---|
| **01** | Gom Táo Đa Giỏ | Bài 7: Khái niệm cộng, dấu `+`, `=` | `03A` Drag & Drop (Nâng cấp) | 2 giỏ táo (2 quả và 1 quả). Bé kéo cả 2 nhóm vào giỏ lớn tạo thành 3 quả. Phép tính `2 + 1 = 3` hiện rõ trên tấm gỗ. | Hiệu ứng nhấc bổng (`dragLift`), thả vào giỏ nghe tiếng "bụp", giỏ nhún nhẹ (Squash & Stretch). Phép tính bừng sáng. |
| **02** | Thu Hoạch Cà Rốt Cùng Thỏ | Bài 8: Cộng trong phạm vi 5 | `03A` Drag & Drop | Thỏ mẹ nhổ 3 củ cà rốt, thỏ con nhổ 2 củ. Bé kéo cà rốt gom vào bao tải. Bên dưới có 3 quả trứng ghi kết quả (3, 4, 5). Bé chạm số 5. | Củ cà rốt lắc lư vui mắt. Chạm đúng số 5, số phóng to nhẹ, bạn Thỏ nhảy cẫng ăn mừng. |
| **03** | Bước Nhảy Tiến Bờ Suối | Bài 9: Cộng bằng cách đếm thêm | `03B` Number Line | Nhân vật Chibi đứng ở viên đá số 4. Đề bài: "Bé nhảy thêm 2 bước". Bé bấm mũi tên tiến `+1` hai lần. | Nhân vật nhún người lấy đà rồi nhảy cóc sang viên đá số 5 rồi 6 (`avatar.jumpStep`). Viên đá lún nhẹ dưới chân. |
| **04** | Điền Số Cầu Gỗ Hoa Rơi | Bài 10: Bảng cộng trong phạm vi 6 | `03E` Missing Number | Cây cầu gỗ bị khuyết một thanh ghi số: `4 + ? = 6`. Ba chú chim mang theo các con số 1, 2, 3 bay phía trên. Bé kéo số 2 thả vào chỗ trống. | Kéo số 2 vào ô trống, thanh gỗ hít chặt (`snap`), hoa bên bờ suối nở rộ, chim hót ríu rít. |
| **05** | Đàn Vịt Bơi Hồ Vui Vẻ | Bài 11: Cộng trong phạm vi 10 | `03A` Drag Objects | Có 5 chú vịt vàng đang bơi, 3 chú vịt trắng bơi lại gần. Bé chạm đếm từng chú vịt rồi kéo con số 8 đặt vào ô kết quả. | Vịt bơi quẫy nước tạo gợn sóng lấp lánh. Đếm đến đâu vịt kêu "cạp" và phát âm tiếng Việt đến đó. |
| **06** | Giỏ Trống Kì Diệu | Bài 12: Số 0 trong phép cộng | `03A` Drag Objects | Đĩa có 4 quả cam, đĩa bên cạnh rỗng (0 quả). Đề bài: `4 + 0 = ?`. Bé chọn kết quả bằng cách chạm vào đĩa cam. | Nene mỉm cười giải thích: "Thêm 0 quả nghĩa là vẫn nguyên 4 quả nhé!". Không có lỗi phạt khi bé suy nghĩ lâu. |
| **07** | Nhảy Cóc 3 Nhịp Bờ Kè | Bài 11: Chuỗi cộng nhiều số | **`03B` Chained Math (NÂNG CẤP)** | Phép tính chuỗi: `3 + 2 + 1 = ?`. Nhân vật đứng ở vạch 3, nhảy tiếp 2 bước tới 5, nhảy thêm 1 bước cán đích số 6. | Mỗi lần hạ chân có tiếng nhạc chuông tăng dần cao độ Đồ - Rê - Mi cực kỳ thích thú. |
| **08** | Xưởng Bó Que Tính | Bài 21: Số có hai chữ số (Chục - Đơn vị) | **`03H` Place Value (MỚI)** | 10 que tính rời trên bàn. Bé dùng tay khoanh tròn để gộp 10 que thành 1 bó chục. Bảng số nhảy `10` vào cột CHỤC. | Dây nơ thắt lại quanh 10 que phát tiếng "ting" lấp lánh, biến thành 1 bó que mộc có nơ đỏ xinh xắn. |
| **09** | Lắp Ráp Bảng Số Hai Chữ Số | Bài 22: Nhận biết số đến 50 | **`03H` Place Value (MỚI)** | Đề bài yêu cầu tạo số 34. Bé kéo 3 bó chục vào ngăn bên trái và 4 que rời vào ngăn bên phải. Bảng gỗ số nhảy `34`. | Mỗi bó chục đặt vào nghe tiếng gõ gỗ chắc nịch. Khi đủ 34, bảng số rung rinh vui sướng, Nene vỗ tay khen ngợi. |
| **10** | Chở Hàng Bó Chục Cùng Gấu | Bài 25: Cộng các số tròn chục | **`03H` Place Value (MỚI)** | Xe bò chở 2 bó chục (20). Thêm 3 bó chục nữa (30). Đề bài: `20 + 30 = ?`. Bé kéo các bó chục lên xe và chọn số 50. | Xe bò nặng xuống nhún lò xo êm ái. Xe lăn bánh tí tách về làng khi bé chọn đúng số 50. |
| **11** | Ghép Nối Phép Tính Đôi | Bài 27: Cộng dạng `32 + 14` (không nhớ) | `03E` Missing Number | Cột tính dọc: Hàng đơn vị `2 + 4 = 6`, hàng chục `3 + 1 = 4`. Bé kéo thả lần lượt số 6 và 4 vào cột phép tính. | Số hàng đơn vị rơi đúng chỗ phát ánh sáng vàng, số hàng chục rơi vào phát ánh sáng xanh, kết quả 46 hiện rõ. |
| **12** | **BOSS: Trưởng Làng Gấu Bác Học** | **Ôn tập chương Phép Cộng** | **`03G` Friendly Boss** | Cây cầu vào làng bị sập 3 nhịp. Bác Gấu mời bé giải 3 câu hỏi cộng tổng hợp (có cả chuỗi cộng 3 số) để nối lại nhịp cầu. | Sau mỗi câu đúng, Bác Gấu và bé đẩy phiến gỗ vào mố cầu. Nhịp cầu hoàn thành, pháo hoa nổ tung, bé nhận **Huy hiệu Làng Phép Cộng**. |

---

### ĐẢO 3: DÒNG SÔNG PHÉP TRỪ (12 Màn Chơi)
> **Bối cảnh:** Dòng sông uốn lượn hiền hòa, với các bến đò, bè gỗ tre và những bạn rùa, bạn cá heo bơi lội.  
> **Trọng tâm SGK:** Phép trừ trong phạm vi 10, trừ chuỗi nhiều số, kết hợp cộng trừ và trừ không nhớ trong phạm vi 100.

| STT | Tên Màn Chơi | Bài học SGK | Mini-game (Mechanic) | Cách bé chơi & Thao tác tương tác | Animation & Phản hồi Game Feel |
|:---:|---|---|:---:|---|---|
| **01** | Bớt Quả Tặng Bạn Sóc | Bài 13: Khái niệm trừ, dấu `-` | `03A` Drag & Drop (Nâng cấp) | Trên đĩa có 5 quả óc chó. Đề bài: "Bé bớt 2 quả cho bạn Sóc". Bé kéo 2 quả từ đĩa thả sang túi của bạn Sóc. | Quả kéo ra có vệt sáng nhẹ, bạn Sóc nhận quả ôm vào lòng mỉm cười. Bảng gỗ hiện phép tính `5 - 2 = 3`. |
| **02** | Thuyền Lá Tách Bến | Bài 14: Trừ trong phạm vi 5 | `03A` Drag Objects | Có 4 chiếc thuyền lá bên bờ sông. Bé chạm đẩy 1 chiếc thuyền trôi ra xa. Hỏi còn lại mấy thuyền ở bến? Bé bấm chọn số 3. | Chiếc thuyền lá xoay nhẹ xuôi theo dòng nước. Nước gợn sóng lăn tăn, âm thanh róc rách trong trẻo. |
| **03** | Nhảy Lùi Bậc Đá Về Nhà | Bài 15: Trừ bằng cách đếm lùi | `03B` Number Line | Bé đang ở phiến đá số 7. Đề bài: `7 - 3`. Bé bấm phím mũi tên lùi để nhân vật nhảy lùi 3 bước về viên đá số 4. | Nhân vật quay người nhảy lùi nhịp nhàng. Mỗi bước hạ chân có tiếng "bõm" văng nhẹ hạt nước long lanh. |
| **04** | Trừ Đi Tất Cả | Bài 16: Trừ đi 0 và trừ chính nó | `03E` Missing Number | Trên cành có 3 chú chim. Cả 3 chú cùng bay đi (`3 - 3 = ?`). Đề bài hỏi còn lại mấy chú chim? Bé chọn số 0. | 3 chú chim vỗ cánh bay vút lên bầu trời để lại vệt mây nhỏ. Cành cây đung đưa nhẹ, số 0 lấp lánh xuất hiện. |
| **05** | Thả Cá Về Sông | Bài 17: Bảng trừ trong phạm vi 10 | `03A` Drag Objects | Trong xô có 8 chú cá nhỏ. Bé thả 3 chú cá bơi về dòng sông xanh. Phép tính hiện `8 - 3 = ?`. Bé chọn số 5. | Cá bơi lội tung tăng trong làn nước mát, quẫy đuôi tạo bọt bong bóng nước tròn xoe vỡ tan kêu "tách". |
| **06** | Nhảy Lùi Chuỗi Bờ Suối | Bài 17: Trừ chuỗi nhiều số | **`03B` Chained Math (NÂNG CẤP)** | Phép tính chuỗi: `9 - 2 - 3 = ?`. Bé ở vạch 9, nhảy lùi 2 bước về 7, rồi nhảy lùi tiếp 3 bước về đích số 4. | Âm thanh đếm lùi trầm bổng, mỗi bước lùi làm một bông hoa súng trên mặt nước khép cánh êm đềm. |
| **07** | **Chuyến Xe Buýt Kỳ Thú** | **Bài 18: Kết hợp Cộng và Trừ** | **`03M` Bus Journey (MỚI)** | **Đề bài: `4 + 2 - 1 = ?`. Trạm 1: Đón 2 bạn lên xe buýt (4 + 2 = 6). Trạm 2: Trả 1 bạn xuống xe (6 - 1 = 5). Bé nhập kết quả 5.** | **Xe buýt Chibi chạy xình xịch, còi bíp bíp vui nhộn. Các bạn nhỏ lên xe vẫy tay, xuống xe cúi chào cực kỳ đáng yêu!** |
| **08** | Cân Cân Bằng Bí Ẩn | Bài 18: Mối liên hệ cộng và trừ | `03C` Compare Balance | Đĩa trái có quả dưa 7kg. Đĩa phải có túi 5kg và một ô trống `?kg`. Bé kéo túi 2kg đặt vào để cân thăng bằng (`7 - 5 = 2`). | Đòn cân nghiêng dần về vị trí nằm ngang hoàn hảo, chuông gió reo leng keng vui nhộn. |
| **09** | Kho Gỗ Bó Chục Cất Đi | Bài 28: Trừ các số tròn chục | **`03H` Place Value (MỚI)** | Bến sông có 5 bó que chục (50 que). Bác Hải Ly chuyển đi 2 bó chục để xây đập (`50 - 20 = ?`). Bé kéo 2 bó cất vào kho. | Hải Ly nhận bó gỗ kéo đi nhịp nhàng, 3 bó chục còn lại trên bến sáng lên cùng con số 30 rõ nét. |
| **10** | Sửa Bè Cứu Hộ | Bài 31: Trừ hai số có 2 chữ số (`45 - 23`) | `03E` Missing Number | Tấm gỗ trên bè bị hỏng mang phép tính `45 - 23`. Bé kéo số 2 vào hàng chục và số 2 vào hàng đơn vị để ra kết quả 22. | Tấm gỗ đóng chặt vào bè, phát âm thanh gõ búa "cộc cộc" chắc chắn, bè gỗ tiếp tục lướt đi êm ả. |
| **11** | Chọn Dấu Đổi Chiều | Bài 32: Điền dấu `+` hoặc `-` | `03E` Missing Number | Chuỗi phép tính: `7 [+] 2 [-] 3 = 6`. Bé kéo thẻ dấu `+` và thẻ dấu `-` vào đúng các ô trống tương ứng. | Chọn đúng dấu, các viên ngọc trên cầu vồng sáng bừng từ trái qua phải theo nhịp điệu của phép tính. |
| **12** | **BOSS: Cá Heo Bác Học Dòng Sông** | **Ôn tập chương Phép Trừ & Tính Chuỗi** | **`03G` Friendly Boss** | Rác cành khô chắn ngang dòng sông. Cá Heo cần bé giải 3 bài toán trừ và bài toán kết hợp cộng trừ để phun vòi rồng dọn sạch. | Cá Heo bật nhảy xoay vòng trên không trung, vòi rồng nước cuốn sạch chướng ngại vật. Bé nhận **Huy hiệu Dòng Sông Phép Trừ**. |

---

### ĐẢO 4: THÀNH PHỐ HÌNH KHỐI (10 Màn Chơi)
> **Bối cảnh:** Thành phố đồ chơi xếp hình rực rỡ, nhà cửa xây từ các khối gỗ vuông, mái nhà tam giác, cửa sổ tròn và tháp chuông trụ.  
> **Trọng tâm SGK:** Hình phẳng, khối lập phương, khối hộp chữ nhật và định hướng vị trí không gian.

| STT | Tên Màn Chơi | Bài học SGK | Mini-game (Mechanic) | Cách bé chơi & Thao tác tương tác | Animation & Phản hồi Game Feel |
|:---:|---|---|:---:|---|---|
| **01** | Biển Báo Giao Thông | Bài 3: Nhận biết Hình tròn và Tam giác | `03F` Puzzle Gate | Bé kéo biển báo hình tròn và tam giác gắn vào đúng khe hình trên cột đèn. | Biển báo hít nam châm vào cột (`magnetSnap`), đèn tín hiệu phát sáng nhấp nháy vui vẻ. |
| **02** | Cửa Sổ Ngôi Nhà Mơ Ước | Bài 4: Nhận biết Hình vuông và Chữ nhật | `03F` Puzzle Gate | Khung cửa khuyết hình vuông và chữ nhật. Bé chọn khung cửa gỗ thích hợp thả vào tường nhà. | Khung cửa vừa khít phát tiếng "cạch" gỗ, cánh cửa mở ra có chú mèo con thò đầu vẫy tay chào bé. |
| **03** | Băng Chuyền Phân Loại | Bài 5: Phân loại hình phẳng | `03D` Sorting (Nâng cấp) | Băng chuyền chạy các hình phẳng. Bé kéo hình tròn vào rổ tròn, hình vuông vào rổ vuông, chữ nhật vào rổ chữ nhật. | Đồ vật thả vào rổ có độ nảy nhẹ, rổ lắc lư, ngôi sao khen thưởng bay lên. |
| **04** | Ghép Thuyền Buồm Ra Khơi | Bài 6: Ghép hình sáng tạo | `03F` Puzzle Gate | Ghép thuyền buồm từ 1 hình thang chữ nhật (thân thuyền) và 2 hình tam giác (cánh buồm lớn và nhỏ). | Từng mảnh ráp khít khao, cánh buồm căng gió và chiếc thuyền lướt nhẹ trên thảm cỏ xanh. |
| **05** | Mèo Trốn Tìm: Trên - Dưới | Bài 19: Định hướng Trên - Dưới | **`03L` Solids & Space (MỚI)** | Đề bài: "Đặt quả bóng ở DƯỚI gầm bàn và chú mèo nằm TRÊN mặt bàn". Bé kéo vật vào bóng mờ. | Bóng mờ phát sáng nhẹ dẫn hướng. Thả chú mèo lên bàn, mèo kêu "meo" cuộn tròn ngủ tít mắt. |
| **06** | Xếp Hàng Khám Phá: Trước - Sau | Bài 20: Định hướng Trước - Sau | **`03L` Solids & Space (MỚI)** | Nene đứng giữa: "Đặt bạn Gấu ở PHÍA TRƯỚC, bạn Thỏ ở PHÍA SAU Nene". Bé kéo các bạn vào vị trí. | Nhân vật xoay người nhìn nhau thân thiện, nắm tay nhau thành hàng ngay ngắn thẳng tắp. |
| **07** | Bàn Tay Nhỏ: Trái - Phải | Bài 20: Định hướng Trái - Phải | **`03L` Solids & Space (MỚI)** | Bé nhìn theo góc nhìn nhân vật: Đặt quả táo vào tay PHẢI, bông hoa vào tay TRÁI của bạn nhỏ. | Nhân vật xòe hai tay đỡ lấy đồ vật, mắt chớp chớp mỉm cười tán thưởng bé làm đúng. |
| **08** | Khối Xúc Xắc Kỳ Diệu | Bài 23: Khối lập phương | **`03L` Solids & Space (MỚI)** | Trên bàn có nhiều đồ vật. Bé chạm chọn tất cả các vật có dạng Khối Lập Phương (xúc xắc, hộp rubik). | Vật chọn đúng phóng to và xoay 1 vòng quanh trục 2.5D để lộ các mặt vuông vức sạch sẽ, viền nâu sô-cô-la rõ ràng. |
| **09** | Hộp Quà Gạch Xây Dựng | Bài 24: Khối hộp chữ nhật | **`03L` Solids & Space (MỚI)** | Bác Thợ Xây cần các viên gạch xây nhà và bao diêm (dạng Khối Hộp Chữ Nhật). Bé kéo các khối xếp chồng lên nhau. | Viên gạch xếp chồng ngay ngắn không bị đổ, tiếng gõ gạch "lách cách" vui tai đượm màu sắc tuổi thơ. |
| **10** | **BOSS: Kiến Trúc Sư Cú Vèo** | **Ôn tập Hình Khối & Không Gian** | **`03G` Friendly Boss** | Bác Cú Vèo cần hoàn thành đỉnh tháp thành phố bằng cách vượt qua 3 thử thách ghép khối và định hướng không gian. | Các khối hình bay vào ráp thành tòa lâu đài đồ chơi lộng lẫy, pháo hoa giấy tung bay, trao **Huy hiệu Thành Phố Hình Khối**. |

---

### ĐẢO 5: ĐỈNH NÚI ĐO LƯỜNG (10 Màn Chơi)
> **Bối cảnh:** Vùng núi đồi xanh mát, có các bậc đá thoai thoải, cây cổ thụ cao vút, dây leo và các cây thước đo bằng gỗ khắc vạch tỉ mỉ.  
> **Trọng tâm SGK:** So sánh dài/ngắn, cao/thấp, đơn vị đo tự quy ước và đo độ dài bằng thước kẻ cm.

| STT | Tên Màn Chơi | Bài học SGK | Mini-game (Mechanic) | Cách bé chơi & Thao tác tương tác | Animation & Phản hồi Game Feel |
|:---:|---|---|:---:|---|---|
| **01** | So Bút Chì Màu | Bài 33: Dài hơn - Ngắn hơn | `03C` Compare Balance | Có 2 chiếc bút chì: bút xanh và bút đỏ cùng chung vạch gốc. Đề bài: "Bút chì nào DÀI HƠN?". Bé chạm vào bút xanh. | Bút chì được chạm khẽ nhấc lên, một đường gióng đứt nét màu xanh hiện ra chứng minh độ dài vượt trội rõ ràng. |
| **02** | Bạn Nào Cao Hơn? | Bài 33: Cao hơn - Thấp hơn | `03C` Compare | Chú Hươu Cao Cổ và bạn Ngựa Vằn đứng cạnh nhau trên thảm cỏ phẳng. Đề bài: "Ai CAO HƠN?". Bé chạm chọn chú Hươu. | Chú Hươu cúi đầu chào bé, thanh thước đo chiều cao nhảy số từ chân lên đỉnh đầu phát tiếng piano reo vui. |
| **03** | Đếm Gang Tay Thợ Mộc | Bài 34: Đo độ dài bằng đơn vị tự ước lượng | **`03I` Length Measure (MỚI)** | Đo chiều dài mặt bàn bằng gang tay của bé. Bé chạm liên tiếp để in từng dấu gang tay nối đuôi nhau (đủ 4 gang tay). | Mỗi lần chạm, bàn tay in xuống phát tiếng "bộp", hiện số đếm 1, 2, 3, 4 theo nhịp điệu. |
| **04** | Làm Quen Cây Thước cm | Bài 34: Thước đo có vạch chia xăng-ti-mét | **`03I` Length Measure (MỚI)** | Thước kẻ gỗ có vạch từ 0 đến 10 cm. Nene chỉ vào vạch số 0: "Mọi phép đo đều bắt đầu từ vạch số 0 nhé!". Bé chạm vạch 0. | Vạch số 0 bừng sáng tia nắng lấp lánh, thước kẻ rung nhẹ báo hiệu sẵn sàng đo đạc. |
| **05** | Đo Cục Tẩy Bút Sáp | Bài 35: Thực hành đo độ dài đồ vật | **`03I` Length Measure (MỚI)** | Bé kéo cục tẩy đặt đầu trái TRÙNG VẠCH SỐ 0 của thước. Đọc xem đầu phải chạm vạch mấy (số 4). Bé chọn: `4 cm`. | Khi đầu tẩy chạm vạch 0 có hiệu ứng hít từ tính (`snap`), vạch số 4 sáng đèn nhấp nháy dẫn lối mắt bé. |
| **06** | Bút Dạ Bảng Dài Mấy cm? | Bài 35: Đo vật dài từ 5cm đến 10cm | **`03I` Length Measure (MỚI)** | Bút dạ đặt sẵn trên thước từ vạch 0 đến 8 cm. Đề bài hỏi độ dài chiếc bút? Bé nhập hoặc chạm chọn `8 cm`. | Thước kẻ rung rinh, con số 8 cm nhảy múa bay lên đính vào sổ tay khám phá của bé. |
| **07** | Đố Ai Dài Hơn? | Bài 36: So sánh độ dài qua số đo cm | `03C` Compare | Dải ruy băng hồng dài 6 cm, dải ruy băng tím dài 9 cm. Đề bài: `6 cm [?] 9 cm`. Bé kéo dấu `<` thả vào giữa. | Dấu `<` gắn vào giữa, hai dải ruy băng uốn lượn như dải lụa bay múa trong gió núi. |
| **08** | Ghép Đoạn Dây Leo | Bài 36: Tính toán với số đo cm | `03E` Missing Number | Nối dây leo 5 cm với đoạn 3 cm. Phép tính: `5 cm + 3 cm = ? cm`. Bé chọn số 8 thả vào ô kết quả. | Hai đoạn dây leo xoắn vào nhau dài thêm thành 8 cm, hoa rừng nở li ti thơm ngát dọc thân dây. |
| **09** | Thử Tài Ước Lượng | Bài 37: Ước lượng độ dài | **`03I` Length Measure (MỚI)** | Chiếc lá rừng: "Dài khoảng 5 cm hay 15 cm?". Bé ước lượng chọn 5 cm, sau đó thước kẻ tự ướm vào kiểm tra. | Thước kẻ trượt nhẹ vào dưới chiếc lá kiểm chứng, bé reo vui khi thấy mắt nhìn ước lượng của mình hoàn toàn chuẩn xác. |
| **10** | **BOSS: Đại Bàng Đỉnh Núi** | **Ôn tập Đo Lường** | **`03G` Friendly Boss** | Vách đá lên đỉnh núi bị đứt dây cầu treo. Bác Đại Bàng nhờ bé đo chính xác chiều dài các tấm ván để bắc cầu vượt qua vực sâu. | Từng tấm ván đo chuẩn được Đại Bàng tha xuống lắp vào cầu treo, ánh hoàng hôn đỉnh núi rực rỡ, trao **Huy hiệu Đỉnh Núi Đo Lường**. |

---

### ĐẢO 6: LÂU ĐÀI THỜI GIAN (10 Màn Chơi)
> **Bối cảnh:** Lâu đài nguy nga lung linh ánh trăng sao, có tháp đồng hồ quả lắc khổng lồ bằng gỗ và thư viện sách chứa các tờ lịch thần kỳ.  
> **Trọng tâm SGK:** Mặt đồng hồ kim, xem giờ đúng (giờ chẵn), các ngày trong tuần và đọc tờ lịch ngày.

| STT | Tên Màn Chơi | Bài học SGK | Mini-game (Mechanic) | Cách bé chơi & Thao tác tương tác | Animation & Phản hồi Game Feel |
|:---:|---|---|:---:|---|---|
| **01** | Mặt Đồng Hồ Cổ | Bài 38: Làm quen với đồng hồ kim | **`03J` Clock (MỚI)** | Đồng hồ gỗ tròn có kim ngắn (chỉ giờ) màu đỏ và kim dài (chỉ phút) màu xanh. Bé chạm kim ngắn để phân biệt kim giờ và kim phút. | Kim được chạm sáng lấp lánh, quả lắc đồng hồ bên dưới đung đưa nhịp nhàng "tích... tắc...". |
| **02** | Buổi Sáng Của Bé | Bài 38: Xem giờ đúng ban ngày | **`03J` Clock (MỚI)** | Tranh bé thức dậy tập thể dục: Kim phút chỉ số 12, kim giờ chỉ số 7. Đề bài: "Bé thức dậy lúc mấy giờ?". Bé chọn `7 giờ`. | Chú gà trống trên mái lâu đài gáy "ò ó o", mặt trời mọc rạng rỡ tỏa tia nắng ấm áp khi bé chọn đúng 7 giờ. |
| **03** | Giờ Tan Trường Vui Vẻ | Bài 39: Xem giờ đúng buổi chiều | **`03J` Clock (MỚI)** | Tranh tan học: Kim phút chỉ số 12, kim giờ chỉ số 4. Đề bài: "Bé tan học lúc mấy giờ?". Bé chạm chọn `4 giờ`. | Tiếng chuông lâu đài reo vang "bính boong", các bạn nhỏ ùa ra sân trường vẫy tay rạng rỡ. |
| **04** | Xoay Kim Đi Ngủ | Bài 39: Thực hành chỉnh kim đồng hồ | **`03J` Clock (MỚI)** | "Đã 9 giờ tối rồi, bé hãy xoay kim giờ đến số 9 nhé!". Bé đặt ngón tay lên kim giờ kéo xoay quanh tâm đồng hồ tới số 9. | Kim giờ xoay êm ru quanh trục, chạm số 9 có cảm giác khấc nhẹ (`snap`), bầu trời chuyển sao đêm lung linh, Nene ngáp ngủ đáng yêu. |
| **05** | Cầu Vồng Trong Tuần | Bài 40: Các ngày trong tuần | **`03K` Calendar (MỚI)** | 7 dải ruy băng mang tên Thứ Hai đến Chủ Nhật. Bé chạm lần lượt từng ngày để nghe Nene phát âm chuẩn tiếng Việt. | Chạm đến đâu dải ruy băng uốn lượn phát nốt nhạc Đồ-Rê-Mi-Pha-Sol-La-Si tương ứng cực kỳ vui tai. |
| **06** | Chú Sâu Xếp Hàng Thứ Ngày | Bài 40: Thứ tự các ngày trong tuần | **`03K` Calendar (MỚI)** | Đốt số 1 là Thứ Hai, đốt số 2 là Thứ Ba. Đốt số 3 để trống `?`. Bé kéo thẻ `Thứ Tư` gắn vào đốt số 3. | Chú sâu ngộ nghĩnh cử động uốn éo bò về phía trước, cười toe toét khi các đốt thứ ngày được xếp đúng trật tự. |
| **07** | Hôm Qua - Hôm Nay - Ngày Mai | Bài 41: Nhận biết quan hệ thời gian | **`03K` Calendar (MỚI)** | Tờ lịch ghi: "Hôm nay là Thứ Năm". Đề bài: "Vậy ngày mai là Thứ mấy?". Bé chọn `Thứ Sáu`. | Tờ lịch hôm nay khẽ lật mép sang phải để lộ tờ lịch ngày mai rực rỡ nắng vàng, hoa hồng khoe sắc. |
| **08** | Lật Tờ Lịch Bóc Thần Kỳ | Bài 41: Đọc tờ lịch ngày | **`03K` Calendar (MỚI)** | Tờ lịch lốc: Số ở giữa ghi ngày 15, chữ dưới ghi Thứ Bảy. Bé chạm vào từng vị trí để trả lời: "Ngày bao nhiêu?" và "Thứ mấy?". | Bé quẹt tay nhẹ lên góc, tờ lịch cũ bay lượn ra ngoài như chiếc lá vàng rơi, để lộ trang lịch mới tinh thơm mùi mực in. |
| **09** | Thời Gian Biểu Của Bé | Bài 42: Kết hợp đồng hồ và hoạt động | `03D` Sort / **`03J` Clock** | 3 bức tranh sinh hoạt (Đi học 8h, Ăn trưa 11h, Ngủ 9h tối). Bé kéo nối từng tranh vào chiếc đồng hồ chỉ đúng giờ. | Đường dây nối sáng lên như dây đèn led lễ hội, kết nối chặt chẽ giữa toán học và đời sống thực tế của trẻ. |
| **10** | **BOSS: Pháp Sư Thời Gian** | **Ôn tập Thời Gian & Toàn Bộ Lớp 1** | **`03G` Friendly Boss** | Cỗ máy thời gian trung tâm lâu đài bị kẹt bánh răng. Pháp sư mời bé giải 3 câu đố cuối cùng về giờ và lịch để nhận vương miện. | Bánh răng khổng lồ quay đều tăm tắp, pháo hoa rực rỡ vương quốc, Nene đội **Vương Miện Trạng Nguyên Toán Lớp 1** cho bé! |

---

## PHẦN 6: NGUYÊN TẮC BẢO TOÀN & TƯƠNG THÍCH NGƯỢC 100% (ZERO REGRESSION)

Để việc nâng cấp toàn bộ 14 mini-game **tuyệt đối không gây ảnh hưởng hay làm gãy 10 màn chơi hiện có của Phase 1**, dự án áp dụng 4 nguyên tắc kỹ thuật bất khả xâm phạm:

```mermaid
graph TD
    subgraph SCHEMA["1. Blueprint Schema Versioning"]
        V1["Schema V1 (Phase 1 Seed: nf_001 - nf_010)<br/>Dữ liệu nguyên bản, không đổi cấu trúc"]
        V2["Schema V2 (Phase 3 Nâng Cấp)<br/>Các trường mới đều là OPTIONAL có default fallback"]
    end
    
    subgraph ENGINE["2. Phaser Scene Adapter"]
        C["Scene tiếp nhận GameplayData"] --> COND{"Có cấu hình V2 mới?"}
        COND -->|Không có / Màn cũ V1| LEGACY["Chạy chế độ Fallback Nguyên Bản Phase 1 (100% Giữ Nguyên)"]
        COND -->|Có cấu hình V2| ADV["Kích hoạt tính năng Nâng Cấp Mới"]
    end
    
    V1 --> C
    V2 --> C
```

1. **Phân Phiên Bản Schema & Trường Tùy Chọn (Schema Versioning & Optional Fields):**
   - Tất cả các thuộc tính mới phục vụ nâng cấp (như `operands`, `chainedSteps`, `skipStep`, `rotationEnabled`, `multiTargets`...) **BẮT BUỘC là `optional` (có dấu `?`)** trong TypeScript & Zod Schema.
   - Các trường gốc của Phase 1 (`targetCount`, `objectType`, `spawnPositions`, `expectedAnswer`...) được giữ nguyên vẹn 100%, không bị xóa hay đổi tên.
   - Khi load 10 màn chơi cũ (`nf_001` đến `nf_010`), hệ thống tự động gán fallback mặc định chuẩn Phase 1:
     ```typescript
     const step = gameplayData.skipStep ?? 1; // Mặc định đếm 1 như cũ
     const isCategorized = gameplayData.isCategorized ?? false; // Mặc định không lọc như cũ
     ```

2. **Kiến Trúc Adapter Trong Phaser Scenes (Zero Breakage):**
   - Không đập đi viết lại các Scene hiện tại.
   - Các Scene cũ (`TapCountScene`, `DragDropScene`, `NumberLineScene`, `CompareBalanceScene`, `SortingEggsScene`, `MissingNumberScene`, `PuzzleGateScene`, `FriendlyBossScene`) bổ sung nhánh rẽ an toàn:
     ```typescript
     if (gameplayData.newFeature) {
       this.runAdvancedFeature();
     } else {
       this.runLegacyFlow(); // Giữ nguyên 100% logic, tween, sound Phase 1
     }
     ```

3. **Bảo Toàn Tuyệt Đối Dữ Liệu Của Bé (State & Save Files):**
   - Lịch sử làm bài (`attemptHistory`), số sao tích lũy, số quả sồi vàng và dữ liệu offline trong IndexedDB / LocalStorage / Postgres Neon không bị reset hoặc lỗi đọc dữ liệu.
   - Đảo 1 (`number_forest`) luôn được giữ trạng thái `completed: true` để người chơi cũ chuyển tiếp mượt mà sang mở khóa Đảo 2.

4. **Cổng Kiểm Thử Hồi Quy Bắt Buộc (Mandatory Regression Gate):**
   - Trước khi release bất kỳ tính năng nâng cấp nào, bắt buộc chạy lại trọn vẹn 10 màn chơi của `number_forest` từ `nf_001` đến `nf_010` để bảo đảm: **Không lỗi console, không lệch tọa độ hiển thị, không mất tiếng âm thanh và không sai lệch validation điểm số.**

---

## PHẦN 7: LỘ TRÌNH TRIỂN KHAI THỰC CHIẾN 4 CHẶNG

```mermaid
gantt
    title Lộ trình Triển khai Phase 3 Chia Nhỏ & Nâng Cấp
    dateFormat  YYYY-MM-DD
    section Chặng 1
    Cài đặt Logic Mở Khóa Đảo, Animation & Toggle Settings :2026-10-03, 3d
    section Chặng 2 (Sub-phase 3A)
    Nâng cấp Engine 03A, 03B, 03E, 03M (Không gãy bản cũ) :2026-10-06, 3d
    Đảo 2 Làng Phép Cộng (12 màn + Boss)                 :2026-10-09, 4d
    Đảo 3 Dòng Sông Phép Trừ (12 màn + Boss)               :2026-10-13, 4d
    section Chặng 3 (Sub-phase 3B & 3C)
    Đảo 4 Thành Phố Hình Khối (10 màn + Boss - Cơ chế 03L):2026-10-17, 4d
    Đảo 5 Đỉnh Núi Đo Lường (10 màn + Boss - Cơ chế 03I)  :2026-10-21, 4d
    Đảo 6 Lâu Đài Thời Gian (10 màn + Boss - Cơ chế 03J, 03K):2026-10-25, 4d
    section Chặng 4 (Sub-phase 3D)
    Tích hợp Admin CMS, Nhật Ký & Nghiệm Thu Lớp 1        :2026-10-29, 3d
```

### 1. Chặng 1: Nền tảng Mở Khóa & Animation Điện Ảnh
- Cập nhật logic `WorldMapScene.ts`: Đọc danh sách hoàn thành các đảo từ save file/DB. Khóa 5 đảo mới, chỉ mở tuần tự khi đảo trước hoàn thành.
- Cài đặt chuỗi Cinematic Island Unlock (mây tan, ổ khóa rung bung chốt vỡ hạt sáng, đảo đổi từ grayscale sang rực rỡ sắc màu, hiệu ứng squash & stretch nảy sinh khí).
- Cập nhật `FamilySettingsScene.ts`: Thêm công tắc phụ huynh (khi login Google): "Mở khóa toàn bộ các đảo" (`unlockAllIslands: boolean`).

### 2. Chặng 2: Nâng Cấp Engine & Triển Khai Số Học (Đảo 2 & Đảo 3 — Tổng 24 Màn)
- Cập nhật engine cho `03A` (đa vật thể/đa đích), `03B` (bước lớn/nhảy lùi/chuỗi phép tính), `03E` (điền dấu/đa ô trống), và dựng `03M` (xe buýt kỳ thú) với kiến trúc Adapter bảo toàn 100% Phase 1.
- Lắp ráp 12 màn Làng Phép Cộng + Boss Bác Gấu.
- Lắp ráp 12 màn Dòng Sông Phép Trừ + Boss Cá Heo.
- Founder manual test nghiệm thu 24 màn.

### 3. Chặng 3: Triển Khai Hình Khối, Đo Lường & Thời Gian (Đảo 4, 5, 6 — Tổng 30 Màn)
- Đảo 4 Thành Phố Hình Khối: Ráp cơ chế mới `03L` (khối lập phương, hộp chữ nhật, định hướng) + `03F` tangram xoay hình.
- Đảo 5 Đỉnh Núi Đo Lường: Ráp cơ chế mới `03I` (thước kẻ cm vạch 0).
- Đảo 6 Lâu Đài Thời Gian: Ráp cơ chế mới `03J` (kim đồng hồ giờ đúng) và `03K` (lịch thứ ngày tuần).
- Founder manual test nghiệm thu 30 màn.

### 4. Chặng 4: Tích Hợp Admin CMS, Nhật Ký & Nghiệm Thu Lớp 1
- Mở rộng Nhật ký hành trình `07` hiển thị trọn vẹn 6 huy hiệu vùng đất và tỷ lệ sao toàn khóa Lớp 1.
- Đồng bộ vào Admin CMS để ban quản trị xem trước và quản lý 64 màn.
- Kiểm thử hồi quy toàn diện bảo đảm 10 màn Phase 1 và 54 màn Phase 3 vận hành mượt mà.

---

## PHẦN 8: MA TRẬN RỦI RO & KIỂM SOÁT CHẤT LƯỢNG

| Rủi ro tiềm ẩn | Mức độ | Biện pháp phòng ngừa & kiểm soát |
|---|:---:|---|
| **Hỏng hóc 10 màn cũ của Phase 1** khi nâng cấp | Cực cao | Áp dụng Adapter Pattern + Schema Versioning (tất cả trường mới là optional). Chạy regression test 10 màn `nf_001`–`nf_010` trước khi push. |
| **Lạc trôi phong cách vẽ (Art Inconsistency)** giữa các đảo | Cao | Tuân thủ tuyệt đối `docs/art-bible.md` và kỹ năng `chibi-art-director`: Viền nâu sô-cô-la `#5C3D2E`, bảng màu pastel ấm áp, tách nền Alpha sạch 100%, không crop ảnh từ mockup. |
| **Hiệu năng game bị chậm trên điện thoại khi nạp 6 đảo** | Trung bình | Kế thừa cơ chế tải lười (Lazy load/On-demand asset pack): Mở vào đảo nào thì chỉ tải asset của đảo đó, không tải toàn bộ 6 đảo vào RAM lúc mở game ban đầu (`00C_loading`). |
| **Vi phạm quy tắc tự ý test trình duyệt** | Nghiêm ngặt | Tuyệt đối tuân thủ Rule 8: AI chỉ chuẩn bị sẵn môi trường/server và link test, toàn bộ quá trình trải nghiệm và cảm nhận game do Founder tự tay kiểm thử trên thiết bị thực tế. |

---

## PHẦN 9: HÀNH ĐỘNG TIẾP THEO

Bản kế hoạch hiện tại đã **HỘI TỤ ĐẦY ĐỦ 100% DỮ LIỆU TỪ TẤT CẢ CÁC BẢN THẢO TRƯỚC**:
- Có đầy đủ bảng chi tiết 54 màn chơi của 5 hòn đảo.
- Có đầy đủ sơ đồ chuỗi animation mở khóa điện ảnh.
- Có đầy đủ thiết kế nâng cấp 100% cả 14 mini-game kèm Mindmap và Admin Flowchart.
- Có đầy đủ nguyên tắc kỹ thuật tương thích ngược 100% để bảo vệ Phase 1.
- Có lộ trình Gantt Chart 4 chặng rõ ràng.

Kính mời Founder duyệt bản kế hoạch toàn diện này để chúng ta bắt đầu triển khai ngay Chặng 1!
