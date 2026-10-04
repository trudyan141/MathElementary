# 03B — Number Line reference sidecar

`docs/ui-mockups/03B_number_line.png` is the existing style/layout reference; its original generation prompt is unavailable. Runtime art is generated separately with exact prompts beside each shared PNG. Use approved hero identity references, blank stone idle/land/settled frames, and a separate forest stream. Seed nf_008 supplies 4,5,blank,7 and options 3,6,8; no digits baked into stones. Selected hero and Nene follow the valid path with parabola jumps; reduced motion settles directly. Shared family consumers extend to Phase 3.

Founder correction 01/10/2026: khung yêu cầu nằm trong gameplay, reuse `level_requirements_frame`, chữ đề runtime theo câu hiện tại; không nút trong bảng. Path vào trực tiếp sau hop. Chơi lại tạo bài luyện mới chỉ sau hoàn thành; retry câu sai giữ seed.


## 03B — Đá sỏi nhiều ô trống (05/10/2026)

Admin chọn nhiều vị trí “?” trong mẫu `number-line`: ít nhất 1, tối đa tổng số đá trừ 1 (dãy 2–20 số liên tiếp, 0–99). Bé ghép từ trái sang phải; mỗi ô có bộ 3 đáp án, đúng thì giữ số đã ghép và nhân vật nhảy tới trước ô tiếp theo, đủ ô mới kết thúc. Dãy ngắn căn giữa màn; dãy dài giữ kéo/cuộn và tự đưa ô đang làm vào vùng nhìn. Chơi lại version2 giữ số ô trống và thay số/vị trí theo seed; retry giữ ID của từng ô. Mẫu một ô cũ giữ ID `:answer` và đáp án đã cấu hình. Reuse `number_stone`, `forest_stream`, glyph và action của `chosenAvatarId`; không thêm asset hoặc ENV.

Runtime `phase3-v22-multi-stone`; source fingerprint làm mất hiệu lực ảnh gallery cũ, mẫu trực tiếp bị ảnh hưởng `number-line`. Giữ batch/resume/repair/retention. Chưa mở browser/capture/upload ảnh thật: Founder manual QA và WebP mới pending; dùng **Thử lại ảnh** trên card hoặc **Tạo lại toàn bộ ảnh** trong Admin.
