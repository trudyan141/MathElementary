# 03N — Chọn cực trị: layout, state và reuse contract

**Founder approval:** plan 7 mini-game ngày 02/10/2026. **Current consumer:** MG-01 max và MG-02 min, cả hai đã mở lựa chọn Admin. **Status:** implemented-awaiting-Founder-QA. Đây là sidecar đặc tả bố cục/state, không phải ảnh mockup đã nghiệm thu. Tham khảo style/layout rừng và rổ ở `docs/ui-mockups/03A_drag_and_drop.png`, `03C_compare_balance.jpg`; không crop/trace/tách pixel để làm art.

## Identity và canonical assets

Tất cả raster lấy key/path từ `apps/game/public/assets/shared/asset-manifest.json`, không thêm file art mới ở MG-01. Chibi Storybook pastel ấm, viền #5C3D2E; sprite không bake chữ/đáp án. Family consumers có 03N, status/provenance giữ nguyên.

| Thành phần | Canonical assetId | State / constraints |
|---|---|---|
| Environment | `loading_forest_clearing` | Cover đồng tỷ lệ, không kéo dãn cảnh |
| Rổ và vật | `wicker_basket`, `tree_apple/carrot/berry/pear/mushroom` | Cùng loại vật trong một câu; toàn bộ nhìn thấy, không in số lượng |
| Thẻ số | `number_tile`, `number_glyphs` | Số động 0–99 bằng glyph raster |
| UI | `level_requirements_frame`, `wooden_sign`, `cta_play_plate`, `close_button`, `pause_gear` | Cùng LessonScene, theo preferences; Close safeX công thức chuẩn/safeY110 |
| Bé | chosenAvatarId và `_think`, `_celebrate`, `_encourage` | Bo/Miu/Dino resolver; không chọn texture mẫu cố định |
| Nene | `nene_idle/wave/think/quiet_help` | Nhắc cách làm sau idle khi bật hints; không bật rổ đúng |
| Feedback | `icon_star`, `chibi_star_sparkle`, `caption_hint_mark` | Focus/cue/sparkle có giới hạn, destroy khi rời scene |

Rig phụ kiện trong registry hiện phục vụ `closet_turn`, chưa có pose anchors think/celebrate/encourage. Giữ dữ liệu equippedItems nhưng không giả định rig dùng chung cho các silhouette khác; phần hiển thị này là gap QA cần giải quyết trước acceptance MG-01. Không generate duplicate avatar hoặc gắn phụ kiện vào tọa độ phỏng đoán.

## Layout và responsive

- Logical height 1080, width lấy responsive engine (1920–2560). Bé/Nene ở hai góc dưới như LessonScene. Khu yêu cầu/close/pause nằm trên; vùng hit đáp án bắt đầu dưới y165.
- Rổ: 3–4 lựa chọn, spacing430, tâm y545 một hàng; ở scale <0.36 xếp hai cột, tâm y390/820. Rổ height210, tâm local(0,60); vật đếm nằm gọn bên trong lòng rổ thành tối đa 5 cột, hàng cách38px, cỡ64px. Không để vật lơ lửng trên miệng rổ, không che nhau hoặc dùng chiều cao/size rổ mã hóa đáp án. Rổ 0 trống thật.
- Dãy số: 3–6 thẻ, tối đa3 cột spacing420; thẻheight250, glyph100. Một hàng y545 hoặc hai hàng y365 rồi +max(350,hitHeight+20); hàng thiếu thẻ căn giữa.
- Hit width ≥max(360 nhóm/320 số,64/scale); height ≥max(420 nhóm/300 số,88/scale). Kiểm headless widths480/640/960/1920 và phone landscape; hit areas không chồng. Portrait giữ rotate-state do engine quản lý. Text yêu cầu chỉ hiện theo setting đã duyệt, thao tác không phụ thuộc đọc chữ.

## State/input/animation/audio

| State | Behavior |
|---|---|
| Enter/preload | Compiler xác thực payload/asset; chỉ tải prop đã chọn và đúng hero; thiếu/sai dữ liệu về recovery |
| Idle | Hero/Nene thở nhẹ 5px/1500ms; không chờ idle loop để chuyển màn |
| Focus | Hover hoặc arrows/Tab dịch focus; dấu sao dưới thẻ/rổ chỉ báo lựa chọn, không lộ đúng/sai |
| Down | Unlock audio + pop, squash1.15/.85 trong120ms yoyo; out/cancel không nộp |
| Up | Cùng pointerId, di chuyển <12px màn hình thực mới nộp optionId; debounce/disable khi đã trả lời |
| Keyboard | Arrows/Tab focus vòng, Enter/Space chốt; 1–6 chọn vị trí; giữ phím không nộp lặp |
| Correct | Pulse160ms, sparkle650ms, hero celebrate/Nene wave, chime/lời khen Việt; finite feedback qua FeedbackSequence |
| Incorrect | Chỉ thẻ/rổ vừa chọn lắc8px/80ms ×2, encourage/think, soft retry/lời động viên; giữ proof câu sai |
| Hints | Idle3s khi setting ON, cue trung tính và nhắc prompt; không highlight winner; OFF không gợi ý đáp án |
| Reduced motion | Bỏ idle/squash/shake/motion FX, giữ visual kết quả và finite navigation; mute vẫn chơi được |
| Resize/pause/shutdown | Giữ kết quả đang feedback; cancel timer/tween/voice/transition cũ theo LessonScene/FeedbackSequence |
| Complete | Preview trả answers về Admin; exam về 05A, campaign đúng về04/sai04B; không cấp thưởng campaign trong pinned context |

## Admin và data

`select_extreme` payload `{target:max,min; presentation:numbers,groups; options:[{optionId,value}]; objectAssetId?; tiePolicy:unique,any; range:{min,max}}`. MG-01 UI khóa target=max, MG-02 khóa target=min. Compiler tự tìm max/min và tập optionId được chấp nhận; unique tie reject, any cho chọn một cực trị bằng nhau. Giới hạn 3–4 groups0–10 hoặc 3–6 numbers0–99, IDs duy nhất và asset whitelist. Range hợp lệ và bao toàn bộ bài gốc.

Tạo/Sửa dùng cùng ExtremeFields. Sửa giữ IDs/order/tie/domain. OCR chỉ ánh xạ max/min khi đủ số; source ảnh thiếu count giữ manual, không default5 táo. Validate → lưu version nháp → ticket → cùng Gameplay03NScene; thử biến thể trả practiceSeed, không chứng nhận bài gốc bằng kết quả biến thể. Client/server exam practice hash persisted runId thành seed, retry giữ bản gốc. Campaign catalog mang contentVersionId; sync/completion kiểm phiên bản published hiện hành, placement/prerequisite và tự chấm optionId, phát thưởng một lần. Campaign practice MG-01 không cộng sồi/sao/unlock lặp; seed Phase 1 giữ chính sách 5 sồi cũ. Runtime revision mới không sửa lịch sử đã nộp. Phiên bản campaign stale/hidden/deleted bị reject, cần tải catalog và chơi phiên bản hiện hành; queued event cũ không tự được chấm theo đề mới. Guest-to-account import hiện vẫn thuộc pipeline seed, chưa mở cho các màn Admin động.

## Review evidence / entry

Headless compiler/PRNG/scene/SQL/bridge PASS, Game/Web typecheck/build PASS; không browser QA. Web `http://localhost:3000/games/new` → mẫu “Số lớn nhất / Rổ nhiều nhất” → Validate → Lưu nháp và Chơi thử. Game iframe `http://localhost:5174/preview.html` cần ticket của Admin.

Founder cần xem cả groups và numbers, ba heroes, phone/tablet/desktop, portrait, mute/audio/hints/reduced motion, đúng/sai/chơi mới/khởi động lại/close/pause. Phụ kiện và publish/assignment thật chưa nghiệm thu. Giữ status pending cho đến khi có evidence. Founder đã yêu cầu tiếp tục MG-02 trước manual acceptance; giữ MG-01/MG-02 pending, không coi đó là acceptance. MG-03 kế tiếp theo plan.
