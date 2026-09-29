# Sample Diegetic UI Specification — game-ui-ux Smoke Test

> **Skill under test:** `.agents/skills/game-ui-ux/SKILL.md`
> **Target element:** Màn hình trò chơi Lớp 1 (HUD & Pause Button)
> **Verification Date:** 2026-09-29

## 1. Thành Phần UI Tự Nhiên Trong Thế Giới (Diegetic Components)
1. **Nút Tạm Dừng (Pause Button):**
   - *Hình ảnh:* Một chiếc lá phong xanh mạ bo tròn gắn vào cành cây góc trên bên phải màn hình.
   - *Không dùng:* Nút hình tròn xám web tiêu chuẩn `||`.
2. **Khay Quả Sồi & Sao Vàng (HUD Token Counter):**
   - *Hình ảnh:* Tổ chim nhỏ đan bằng rơm ấm áp ở góc trên bên trái, bên trong lấp lánh quả sồi vàng và sao.
   - *Kích thước tương tác:* $80\text{px} \times 80\text{px}$.

## 2. Trạng Thái Phản Hồi (Feedback States)
- `DEFAULT`: Chiếc lá đung đưa nhẹ góc 3 độ chu kỳ 2.5s.
- `HOVER / TOUCH`: Scale nảy $1.1\times$, viền hào quang vàng nhạt bao quanh.
- `PRESSED`: Squash $1.15\times / 0.85\times$, âm thanh lá xào xạc vui tai.
- `ZERO-TEXT AFFORDANCE`: Không dùng bất kỳ chữ "PAUSE" hay "SETTING", trẻ 5 tuổi nhìn vào chiếc lá và tổ chim hiểu ngay chức năng.
