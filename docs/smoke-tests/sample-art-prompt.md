# Sample Art Prompt — chibi-art-director Smoke Test

> **Skill under test:** `.agents/skills/chibi-art-director/SKILL.md`
> **Test target:** Single interactive token asset generation
> **Verification Date:** 2026-09-29

```text
Dự án: Math for Kids / 2D Chibi Storybook Giáo Dục Lớp 1
Đối tượng: [token_apple_red_01] Quả táo đỏ chín mọng có cuống và 1 chiếc lá xanh nhỏ
Đặc tả mỹ thuật bắt buộc:
- Phong cách 2D Storybook Chibi ấm áp, vẽ tay mịn màng
- Đường viền nét vẽ: Màu nâu sô-cô-la ấm #5C3D2E, dày 3px (CẤM viền đen cứng #000)
- Bảng màu: Đỏ dâu #E71D36, Xanh bạc hà #2EC4B6, Nâu sô-cô-la #5C3D2E
- Ánh sáng: Matte diffuse, cell-shading tối đa 2 tone đổ bóng mềm, KHÔNG bóng nhựa 3D
- Góc nhìn: Trực diện 2D Orthographic, căn giữa khung hình
- Định dạng xuất: PNG 128x128 px, nền hoàn toàn trong suốt (transparent background)

Negative Prompts:
3D render, photorealistic, realistic child face, CGI, shiny plastic, gloss,
neon glow, dark gritty atmosphere, black stroke outlines, SaaS dashboard,
floating UI cards, thin wireframe icons, distorted hands, text watermark,
gibberish letters, European number glyphs with crossed 7, harsh shadows
```

## Đánh Giá Review:
- [x] Đúng tỷ lệ và bảng màu quy định
- [x] Viền sô-cô-la `#5C3D2E`
- [x] Đầy đủ negative prompts chặn AI look
- [x] 100% Tiếng Việt hướng dẫn
- **Kết luận:** Mẫu prompt đạt chuẩn `chibi-art-director`.
