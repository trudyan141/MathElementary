# Plan xử lý 12 phản hồi Phase 1 — Vùng đất toán học

> **Latest acceptance 01/10/2026:** Founder xác nhận Phase1 DONE, map/closet fixed, baseline 266df0a. Implementation/QA pending trong nhật ký cũ ở file này đã được xác nhận đó thay thế; contracts/provenance vẫn có hiệu lực. Source/provider test evidence giữ riêng, không claim agent đã chạy cloud/browser. Next work [Phase2](../phase-02-admin-platform/README.md).

**Ngày:** 01/10/2026. **Trạng thái:** Founder yêu cầu triển khai và tiếp tục; #1–#12 đã có implementation để manual review. Không đánh dấu visual accepted hay integration Google/Neon pass.
**Phạm vi cập nhật:** Tiến độ thực tế và các giới hạn kiểm chứng ở §12. Ba model MVP vẫn giữ nguyên; ba hồ sơ độc lập là ba tiến trình, không mở thêm model. Các lựa chọn slot/practice/settings trong §9 được dùng cho lượt triển khai sau “ok tiếp đi”.

## 1. Kết quả kiểm tra và nguyên tắc thực hiện

Đã đối chiếu code landing, chọn nhân vật, hai view bản đồ, cài đặt, nhật ký, summary/retry, pause, preferences, persistence, schema và validation API với brief Phase 1, catalog asset §8A/§8B và shared-asset workflow. Báo cáo hình ảnh/trải nghiệm của Founder là đầu vào visual QA; các nguyên nhân runtime chưa tái hiện được ghi rõ là giả thuyết.

- Client giữ Phaser Canvas 4.2.1; backend giữ Better Auth Google + Neon. Phase 1 vẫn có 10 màn Rừng Số Học. Bài ngẫu nhiên là biến thể luyện tập của template đã có; CMS/OCR/nạp đề vẫn thuộc Phase 2.
- Giữ **3 model MVP Bo/Miu/Dino**, 9 model khóa. **3 slot lưu tiến trình** là tính năng khác với số model được mở.
- `childId` định danh một tiến trình; `chosenAvatarId` định danh hình mẫu. Mọi màn lấy actor, trang phục và dữ liệu từ tiến trình đang active.
- Mockup chỉ tham khảo style/layout. Kiểm kê toàn phạm vi trước, rồi từng màn: đọc spec/sidecar và mở mockup → audit registry → tạo/review gap asset → code hoàn chỉnh → chạy server → Founder xem/sửa/nghiệm thu. Không tạo toàn bộ assets rồi mới code.
- Các yêu cầu caption/bảng hướng dẫn mới của Founder được ưu tiên hơn nguyên tắc Zero-Text cũ: dùng hình minh họa làm chính, chữ Việt ngắn hỗ trợ khi tắt tiếng, không biến thành dashboard nhiều chữ.
- Không tự mở Chrome/browser để test. Kiểm chứng logic bằng test không dùng browser; visual/touch do Founder kiểm tra. Build pass không đồng nghĩa đã hết lỗi trình bày.

## 2. Checklist đủ 12 phản hồi

| # | Hiện trạng / bằng chứng source | Hướng xử lý | Điều kiện nghiệm thu |
|---|---|---|---|
| 1 | `HomeLandingScene` còn “Toán Cho Bé”, subtitle “Vương Quốc Toán Tiểu Học”; HTML title và PWA name cũng dùng tên cũ. | Đổi tên hiển thị **“Vùng đất toán học”**, mô tả **“Cùng Nene khám phá vùng đất toán tiểu học”**. Rà toàn bộ UI, gồm **InitialLoadingScene / 00C**, landing, auth/modal/fallback, map, HTML/orientation, tab title, meta description, PWA name/short name, web UI và lời chào liên quan; tên runtime dùng `GAME_TITLE` chung, không hardcode theo từng scene; bố trí hai dòng nếu cần, không ép nhỏ chữ. | Dấu tiếng Việt đầy đủ; title/description nằm trong bảng, không bị lá/actor che; tên PWA và tab thống nhất. |
| 2 | Landing có sky/cloud/hills/trees/ground, chưa có prop vương quốc ở điểm tụ đường. | Generate độc lập một **vương quốc toán học xa**: lâu đài/làng phép thuật có hình khối và rune toán, viền nâu, alpha sạch, không chữ/nút/actor. Neo theo điểm tụ đường, ở sau foreground; giữ Nene và các layer đã duyệt. | Nhìn ra vương quốc ở cuối đường trên cả phone landscape/tablet/desktop; không đè CTA, không bay khỏi đường khi resize/parallax. |
| 3 | Selection đang sửa một `activeProfile`; schema `parent_id UNIQUE` chỉ cho một hồ sơ. Card dựng actor rồi nameplate; thay pose append ảnh mới có thể che label/badge. | Tách view **Tiếp tục chơi** (roster tối đa 3) và **Tạo bạn chơi mới** (catalog 3+9). Card chia vùng actor/name/status cố định; badge luôn ở lớp UI trên actor. Triển khai slot, migration, API và sync theo §3. | Label thẻ khóa/chọn đều rõ sau blink/greet; badge thấy được. Tạo slot mới tiến trình sạch; chọn slot cũ khôi phục đúng toàn bộ game; slot thứ 4 bị chặn tới khi xóa một slot. |
| 4 | Map hiện dùng hai nút chữ `Tủ đồ` / `Gia đình`. | Generate **tủ đồ** làm navigation prop, thay nút chữ bằng sprite có hitbox đủ lớn. Nút cài đặt dùng icon phù hợp nội dung modal, tên **Cài đặt**, không “Gia đình”. Audit `pause_gear`: reuse nếu đúng family; nếu cần biến thể tạo canonical settings prop và dùng chung các nơi phù hợp. | Bé nhận ra tủ đồ và cài đặt bằng hình; touch/focus được; hai destination không gây nhầm. |
| 5 | `FamilySettingsScene`: footer y990/font21; shield y225 cạnh title; hero cx−485 sát mép parchment. | Đổi header **CÀI ĐẶT**. Dùng vùng nội dung có padding, hero/shield neo bên trong; footer riêng có nền giấy trống, contrast và wrap rõ. Reflow để thêm 2 toggle mới mà không dồn chữ xuống mép. | Footer đọc được ở phone landscape; hero không chạm viền; shield không sát mép trên; cài đặt/đóng không che nhau. |
| 6 | Node label y80, sao tại (53,64) đè vùng bảng; cờ boss tại (64,−47), chưa neo theo chân cột cờ. | Đặt sao vào vùng badge riêng trên node; cờ có **foot anchor** cắm trong vòng tròn. Một shared requirement frame, render nội dung đúng từng level; toggle **Hiện yêu cầu màn chơi** theo §4. | Tên/sao/cờ không chồng. Cả 10 màn có hướng dẫn đúng khi tắt tiếng; tắt toggle ẩn bảng mà vẫn chọn màn được; màn khóa không bị mở bởi panel. |
| 7 | Mỗi mây có tween idle lặp thay đổi y; pointerover/out thêm tween mới cùng x/y/scale/alpha, không hủy tween cũ. | Tách chuyển động idle vào child container và thu/tản vào parent; một tween transition mỗi cụm, retarget từ trạng thái hiện tại, hủy transition trước. Không lặp tween khi hover nhanh. | Thu/tản liên tục, không nhảy vị trí khi đảo chiều; touch có feedback tương đương; reduced motion tĩnh; resize/shutdown dọn tween. |
| 8 | Journal card tại y370/h335, nickname y520/font40 nằm gần mép dưới card; chưa giới hạn chiều rộng nickname. | Đặt nameplate riêng trong phần giấy có padding, fit/wrap tối đa hai dòng với cỡ chữ tối thiểu rõ; không crop tên. Test tên Việt dài tối đa hợp lệ và cả 3 hero. | Tên không đụng khung/actor hoặc tiền thưởng; đúng tên của active slot sau đổi tiến trình. |
| 9 | Summary vẽ `correctCount` và số câu sai ở hai cột nhưng không có caption riêng; phía dưới vẽ expected answer không ghi ý nghĩa. | Cột có icon + nhãn **Đã làm đúng** / **Cần thử lại**; ví dụ “0 câu” / “1 câu”. Mỗi câu cần luyện hiển thị đề thu nhỏ + **Con đã chọn** (nếu có) + **Đáp án đúng**, phân trang khi nhiều câu; không có dữ liệu thì ghi rõ, không invent. Giữ retry đúng câu sai của instance. | Bé/phụ huynh hiểu số 0/1 là số câu, biết hình nào là đáp án. Đáp án đúng theo dữ liệu thật; không dùng leaf placeholder cho câu không có renderer. |
| 10 | Founder báo config góc phải trên level path gây treo sau đóng. **Source hiện tại không có nút config trong `WorldMapScene`; `pause_gear` ở gameplay qua `pauseButton`.** Pause đóng có gọi `applyReducedMotion` trước restore input/resume. | P0: xác định scene owner, entry và bản build/SW đang được Founder dùng, rà error/guard/scene lifecycle. Hợp nhất entry cài đặt map; modal pause gameplay giữ owner riêng. Restore input/keyboard/scene trong đường đóng an toàn kể cả lỗi hook/asset/session, tránh overlay tự stop bỏ lại owner paused. Không kết luận stale cache hoặc hook là nguyên nhân khi chưa có bằng chứng. | Mở/đóng 20 lần từ overview/path/gameplay; đổi setting, resize, ESC, tải asset lỗi, auth expired đều không treo; node/drag vẫn hoạt động; không double overlay/listener. |
| 11 | `visualHint` luôn tạo tay khi caller gọi; scene có timer hint 3s, chưa có flag global. | Preference **Gợi ý tự động** mặc định **TẮT**, gate tay chỉ dẫn và nhấp nháy mục tiêu ở mọi scene. Đề xuất gate cả lời nhắc idle tự động 3s; vẫn giữ lời đọc đề, feedback và hướng dẫn chủ động. Missing field từ settings cũ cũng OFF. | Không tay/flash khi mới cài hoặc settings cũ; bật hoạt động sau 3s; tắt giữa lượt hủy timer/cue ngay; mute không tự bật hint; reduced motion không flash. |
| 12 | Runtime và server tính đáp án theo seed + question ID cố định; chưa có practice instance. | Nút **Chơi lại** chỉ sau hoàn thành; sinh đề client theo template/parameter contract và deterministic seed. Nhận diện instance xuyên gameplay/result/retry/history/sync; server tự tái dựng đáp án. Chi tiết §5. | Bài mới đúng toán, đúng skill/phạm vi, khác nội dung khi template có biến thể. Retry giữ đúng đề cũ, reload/offline giữ instance; không phá unlock/reward 10 seed; contract tái dùng Phase 3. |

## 3. Cơ chế 3 nhân vật / 3 tiến trình độc lập

### 3.1. Luồng chọn, tạo và xóa

1. Bấm Bắt đầu → nếu chưa có slot: tạo mới; nếu có: roster “Tiếp tục chơi” tối đa ba thẻ. Thẻ gồm đúng hero, nickname, màn gần nhất/số màn hoàn thành, sao và sồi thật, nút tiếp tục; không tạo progress giả.
2. “Thêm bạn chơi” → catalog 3 MVP selectable, 9 khóa → nhập nickname → xác nhận tạo **childId mới**. Khởi tạo currency/progress/inventory/quest/history sạch theo defaults, không copy trạng thái slot đang chơi.
3. **Đề xuất:** cho phép cùng model ở hai slot khác nhau (ví dụ hai Bé Miu có tên khác). Chúng vẫn có childId độc lập; không dùng avatarId làm khóa lưu dữ liệu.
4. Đủ ba slot → disable thêm, giải thích ngắn “Đã đủ 3 bạn. Xóa một bạn để thêm nhé.” Mở quản lý slot; xác nhận xóa hiển thị đúng nickname/hero và nội dung “Xóa cả tiến trình của bạn này”. Không tự xóa slot cũ nhất hoặc reset slot đang có.
5. Xóa active slot → quay roster; còn slot thì chọn lại, không còn thì vào tạo mới. Settings “Tên và nhân vật” đổi thành quản lý bạn chơi; sửa nickname không reset progress. **Đề xuất:** không đổi model của một tiến trình đã tạo; muốn model khác tạo slot mới.

### 3.2. Dữ liệu và migration

- Giữ `ChildProfile` làm dữ liệu mỗi slot. Thêm roster/versioned storage với `activeChildId`, `profiles`, ownership scope (`guest` hoặc parentId), migration version. Toàn bộ event/completion/cosmetics/quest/path focus/practice instance gắn childId.
- Guest: roster/profiles/preferences lưu localStorage; attempt history và pending dùng IndexedDB hiện có, kèm fallback localStorage. Migration hồ sơ đơn cũ → slot số 1 **giữ nguyên childId/progress/currency/history**, idempotent, có bản backup trước migration; dữ liệu malformed được báo/lưu lại để khôi phục, không âm thầm reset.
- Google: DB tối đa ba profile thuộc parent user. Migration bỏ `UNIQUE(parent_id)`, thêm index parentId; cập nhật SQL `ON CONFLICT(parent_id)` và các truy vấn single-row. Không chỉ sửa schema rồi để route đọc nhầm hồ sơ.
- Giới hạn ba enforced **server-side trong transaction với lock theo parentId**, chống hai tab tạo slot thứ 4. Update/delete/reward/history/sync đều kiểm tra `(session.user.id, childId)`; không tin parentId client gửi.
- API contract đề xuất: `GET /api/child-profiles` roster, `POST` tạo; `/api/child-profiles/[childId]` đọc/PATCH metadata/DELETE. Endpoint hiện hữu `/api/child-profile` có explicit childId trong giai đoạn tương thích; không suy ra “hồ sơ đầu tiên”. Learning/history/cosmetics/complete đều nhận childId rõ ràng.
- Xóa DB trong transaction: attempts, base rewards, quest rewards, generated instances nếu lưu, rồi profile (hoặc migration FK cascade rõ ràng). Xóa local đúng childId cả LS/IDB/cache dữ liệu/queue; không xóa shared textures của slot khác. Tombstone/revision chặn response trễ và queue offline phục hồi slot đã xóa.
- **Đề xuất:** guest được xóa local khi offline. Cloud slot chỉ xác nhận xóa thành công khi server đã xử lý; mất mạng hiển thị thử lại, không báo đã xóa rồi tạo vượt giới hạn.

### 3.3. Account, đồng bộ và continuity

- Đăng nhập tải roster DB đúng tài khoản; logout/account switch tách namespace và xóa references active, không hiển thị tiến trình tài khoản khác.
- Guest đang có tiến trình → đăng nhập: đưa lựa chọn **Giữ tiến trình trên máy** hoặc **Chuyển bạn chơi này vào tài khoản**; import tạo/mapping childId riêng, không gộp hai history chỉ vì cùng model. Kiểm tra số chỗ còn lại; nếu đầy chọn xóa sau xác nhận hoặc giữ guest local, không overwrite cloud.
- Thay logic `adoptProfile` hiện tự rebase guest events sang một profile. Import có mapping được xác nhận, idempotency key, server kiểm chứng event/reward; không tin số tiền guest tự khai. Progress chưa đủ proof cần reconcile có thông báo, giữ backup để không mất lịch sử.
- Switch slot chỉ tại roster, không giữa lượt đang chạy. Capture childId/account generation ở mọi async operation; response cũ chỉ cập nhật đúng slot cũ hoặc bỏ nếu slot bị xóa, không ghi active slot mới.
- Queues flush theo owner/childId, ACK đúng eventId. Pause/result/retry/closet/mailbox/journal/settings/Fast-track và map focus đều đọc active slot; preference thiết bị ở §4 không đi theo nhân vật.

## 4. Cài đặt toàn game và bảng yêu cầu

| Cài đặt | Mặc định / scope đề xuất | Hành vi |
|---|---|---|
| Gợi ý tự động | **OFF**, preference thiết bị lưu localStorage; chung cả ba slot và toàn game | Tay chỉ dẫn + nhấp nháy + lời nhắc idle 3s cùng một cổng. Lời đọc đề, phản hồi đúng/sai và hướng dẫn bé tự yêu cầu vẫn có. Không ảnh hưởng đánh giá hintsUsed nếu không thực sự dùng hint. |
| Hiện yêu cầu màn chơi | **ON**, preference thiết bị; chung mọi region/Phase 3 | Panel chữ ngắn nằm trong gameplay, dùng đề hiện tại; không chứa nút. Tắt chỉ ẩn bảng, vẫn chơi bình thường. |
| Âm lượng / Giảm chuyển động | Giữ settings hiện có, preference thiết bị | Mute độc lập với hints và requirements; reduced motion giữ thông tin cần thiết dạng tĩnh. |
| Vượt cấp | Giữ quyền phụ huynh theo **slot**, server authoritative | Có session hợp lệ mới thay đổi; không tự bật cho slot mới khi slot khác đang bật. |

- **Founder chỉnh lại:** trail không có bảng yêu cầu/nút Chơi/Chơi mới/Luyện tiếp. Chạm node mở → hop → vào gameplay trực tiếp. Bảng yêu cầu nằm trong gameplay; Chơi lại tạo bài luyện mới chỉ sau hoàn thành.
- Nội dung lấy từ template data, không bake chữ/số vào PNG. Đề ngẫu nhiên cũng dùng hướng dẫn đúng dữ liệu instance.
- Yêu cầu cho 10 node: đếm táo/sồi; ghép hình cổng; so sánh hai nhóm/chọn dấu; gộp/thêm, bớt/lấy đi; số trên dòng số; điền số câu chuyện; boss ba bước. Hình minh họa dùng canonical prop/math glyph tương ứng. 03D luyện xếp trứng có mô tả đúng thứ tự.
- Settings ở map và pause dùng chung preference service/schema; toggle tác động ngay, có subscription và cleanup. Không sao chép defaults tại từng scene. Thêm hai hàng mới theo responsive panel layout, tránh tăng nội dung vượt khung.

## 5. “Chơi mới” — hợp đồng đề ngẫu nhiên cho Phase 1 và Phase 3

### 5.1. Tách progression với practice

- Giữ 10 seed `nf_001…nf_010` làm bài tiến trình chuẩn. Chạm node mở vào gameplay campaign; **Chơi lại** sau hoàn thành tạo biến thể của level vừa chơi, không mở khóa bằng deep link. Không có nút chơi trên path.
- **Đề xuất:** practice ghi history/thời gian và feedback thật, nhưng **0 sao, không unlock, không thưởng quest**; **riêng đối với các câu làm lại (retry queue) khi hoàn thành đúng được thưởng 5 hạt sồi động viên sự chăm chỉ của bé chứ không phải bằng 0**. Không cộng vào mẫu số đánh giá 10 màn chuẩn. Journal có phần luyện thêm; sai practice retry tại kết quả/lịch sử practice, không tự tạo thư quest thưởng.
- Session descriptor chung: `childId`, `baseLevelId`, `mode: campaign|practice`, `instanceId`, `generatorVersion`, `seed`, `templateVersion`, question IDs/ordered content. Retry thêm `retryQuestionIds` và giữ instance gốc; `runId` mới cho lượt thử, không sinh lại đề.
- Persist instance trước vào scene để offline/reload có thể tái dựng. Không đổi seed vì resize/pause/đổi setting. Client/server share pure generator trong `packages/shared-types` hoặc package riêng, có allowlist version và runtime validator.
- Server tự tính đề/đáp án từ descriptor và constraint registry; không tin `isCorrect`, expected answer hoặc arbitrary gameplayData client gửi. Practice sync tách khỏi completion reward. Unknown version/invalid parameter báo lỗi rõ, giữ event local; instance cũ cần version còn được hỗ trợ để retry.

### 5.2. Constraints phải khai báo theo template

Không mặc định mọi seed có range giống nhau. Audit từng `gameplayData`/`deterministicValidation`/target skill trước khi khai báo `PracticeTemplateConfig`; không dùng phép random thay vài số mà quên prompt, options, object count hay đáp án.

| Consumer / seed | Biến thể cần sinh hợp lệ |
|---|---|
| 03: nf_001, nf_002 | Số lượng và vị trí token đếm trong range phù hợp seed, loại token đã có art; mỗi token tính một lần. |
| 03F: nf_003 | Shape/socket mapping trong tập shape có sẵn, số slot theo contract; mỗi socket có lời giải và token tương ứng, không random bảng không giải được. |
| 03C: nf_004, nf_007 | Cặp số/count hai bên; đúng mode chọn bên hoặc chọn dấu. Nếu template yêu cầu bên lớn duy nhất thì không sinh bằng nhau; sign mode có thể sinh = nếu được cấu hình. |
| 03A: nf_005, nf_006 | Phép cộng/trừ và props; tổng trong range, trừ không âm và số lấy đi không vượt ban đầu. Số vật phải khớp thao tác và phép tính. |
| 03B: nf_008 | Dãy số/tile/options theo range, đúng số thiếu, có một đáp án duy nhất. |
| 03D: practice của nf_008 | Hoán vị dãy trứng hợp lệ, đủ token và slot, có thứ tự xác định; tiếp tục là luyện tập, không seed thứ 11. |
| 03E: nf_009 | Số lượng trong câu chuyện và phép tính khớp props/nội dung; prompt/voice được tạo từ số thật, không hardcode “bốn và năm”. |
| 03G: nf_010 | Giữ cấu trúc ba bước count/add/compare; sinh từng bước theo range/skill riêng; prompt không còn hardcode “năm và ba”. |

- Options duy nhất, chứa đúng đáp án, không ngoài range; shuffle deterministic. Dùng giới hạn attempts khi chọn biến thể để không loop vô hạn. Nếu có nhiều biến thể hợp lệ, loại fingerprint gần nhất; nếu chỉ có một, nói rõ “Chơi lại”, không quảng cáo nội dung mới.
- Chỉ chọn token/prop có canonical assets ready. Không generate hình lúc bé bấm Chơi mới. Câu chuyện/voice dùng text số mới; fallback tắt tiếng vẫn hiểu bằng hình/caption.
- Future Phase 3: mỗi mechanic/region mới phải có constraint schema, generator/version, validator, renderer + visual instructions, retry/instance persistence trước khi cho nút Chơi mới hoạt động. Template chưa hỗ trợ phải ghi gap, không silent fallback sang một bài không liên quan.

## 6. Asset gap và file dự kiến thay đổi

| Family / gap | Reuse / generation | Consumer đầu tiên |
|---|---|---|
| `home_math_kingdom_distant` (ID dự kiến) | Generate mới, alpha, điểm neo horizon và safe area; không sửa identity Nene | 00A |
| `closet_navigation` (ID dự kiến) | Generate tủ độc lập, ít nhất default; open/pressed chỉ thêm nếu thật sự cần animation | 02 |
| Settings navigation | Kiểm tra `pause_gear` trước; nếu khác hình mẫu, generate một canonical family, không mỗi modal một icon | 02 / 08 / 18 |
| `level_requirement_panel` (ID dự kiến) | Generate một khung rỗng, alpha, content rect rõ; dữ liệu và minh họa runtime | 02 path, reuse Phase 3 |
| Slot cards / delete confirm / practice CTA | Reuse avatar cards/nameplate/parchment/buttons/lock; audit gaps trước code, chỉ generate nếu registry không đáp ứng | 01 |
| Summary labels / question previews | Reuse math glyphs/props/icons và giấy; không generate đáp án có chữ/số cố định | 04B |

Mỗi asset mới: exact prompt sidecar, source/provenance, assetId/file, frame content bounds/anchor/hitbox, alpha kiểm tra, consumers Phase 1/3 trong manifest. Không crop mockup; không SVG/HTML icon hoặc procedural placeholder thay art. Dùng Chibi Storybook viền `#5C3D2E`. Quy trình generation phải mở ảnh mockup + model reference phù hợp; bước plan này chưa yêu cầu tạo ảnh.

**Nhóm file runtime:**

- `apps/game/src/scenes/{HomeLandingScene,CharacterSelectScene,WorldMapScene,FamilySettingsScene,AdventureJournalScene,SummaryRetryScene,PauseControlsScene,SessionRecoveryScene}.ts` và các gameplay scene.
- `apps/game/src/services/{api,eventStore,preferences,audio,offline}.ts`, `ui/{visualHelp,pauseControls,gameplayArt}.ts`, models session/path/journal/remediation; thêm roster/practice model và preference schema.
- `packages/shared-types/src/`: profile roster/instance contracts, generator/validation; `apps/web/src/lib/{schema.sql,game-store.ts,learning-validation.ts}` và owned profile/history/learning/cosmetics routes.
- Game HTML/PWA manifest, shared/phase1 asset manifests + sidecars, offline cache list/revision và tests phù hợp. Không đổi Phaser version hoặc cấu trúc CMS.

**Tài liệu cập nhật khi plan được duyệt:** `README.md`, `MASTER_PLAN.md` đúng heading profile/Phase1/random practice/hints, `FULL_SCREEN_FLOW.md` màn 01/02/04B/08/18, Phase1 README/inventory/02-asset-generation §8/03-client-ui-animation và sidecars liên quan; `shared-asset-screen-workflow.md` + contracts Phase3. Sửa rule/skill hints mặc định ON/3s cũ thành preference OFF để agent sau không tái tạo hành vi cũ. Những đoạn “bảo toàn schema”, “một hồ sơ”, “10 game tạo sẵn” phải được phân biệt: seed giữ nguyên nhưng schema mở 3 slots và practice mở biến thể có kiểm soát theo yêu cầu mới.

## 7. Thứ tự triển khai và review

1. **P0 — treo app (#10):** xác định owner/build thực tế, sửa lifecycle close/resume và viết regression test. Không trộn thay đổi art lớn vào chẩn đoán.
2. **Nền dữ liệu + màn 01 (#3):** hợp đồng slot, migration/API/local persistence/import/sync → audit asset selection → code roster/new/delete + sửa card layer. Kiểm tra continuity toàn game và chạy cho Founder xem.
3. **Màn 08/18 (#4, #5, #11, phần toggle #6):** preference thống nhất, icon settings, layout và đóng an toàn; chạy manual review.
4. **00A (#1, #2):** generate kingdom duy nhất → code vị trí/branding → chạy; giữ loading đã duyệt.
5. **02 overview/path (#4, #6, #7):** tủ/icon, cloud ownership, node stars/flag, node mở vào gameplay trực tiếp. Khung yêu cầu reuse trong gameplay; replay tạo practice sau hoàn thành.
6. **07 và 04B (#8, #9):** mỗi màn audit → sửa → chạy review; thống kê/retry có childId/instance scope.
7. **#12:** shared generator/validator trước; lần lượt counting → puzzle → compare → drag/add/subtract → number-line/sorting → story → boss. Mỗi mechanic code, test và chạy trọn flow Chơi mới→result→retry→history trước khi sang mechanic khác; props cùng family reuse.
8. Rà toàn Phase1/Phase3 contract, docs/source-of-truth, offline/build và manual acceptance. Chỉ ghi đã fix/accepted khi có bằng chứng tương ứng.

Founder đã yêu cầu cập nhật tên toàn UI và triển khai; checklist bên dưới vẫn theo từng mục, không xác nhận hoàn tất 12 mục. Sau duyệt vẫn giữ nhịp từng màn; nếu Founder muốn một lượt rồi review cuối, áp dụng quyền batch đã cấp nhưng không bỏ bước asset gap→code→run từng màn.

## 8. Kiểm chứng và tiêu chí đóng đợt

**Logic/API không cần browser:**

- Migrate legacy profile/event/queue hai lần không mất/nhân đôi dữ liệu; tạo/resume/xóa đúng slot, tối đa 3 cả hai tab; account switch, import, logout, offline, quota/storage lỗi và response trễ không cross-slot.
- API owner isolation ở mọi read/write/delete/history/reward/cosmetics; concurrency create/delete, FK cleanup, idempotency ACK/import và reward. Neon/auth thật chỉ ghi pass sau cấu hình và kiểm chứng; fixture không thay thế integration.
- Modal open/close repeated, owner paused/input flags, reduced-motion hook lỗi, missing assets, overlay shutdown, ESC/resize/session recovery không giữ owner bị khóa.
- Hint missing field→OFF, mute≠hintON, live toggle cleanup, requirements toggle độc lập; không ghi hintsUsed khi hint bị chặn.
- Generator nhiều deterministic seed cho từng template: đáp án/objects/options/prompt khớp, arithmetic range đúng, duy nhất/solvable, retry tái dựng chính xác, validator từ chối instance/version sai; practice không cấp reward/unlock và không sửa campaign.
- Chạy typecheck game/web, game/web build khi thay backend, `pnpm check:phase1` và regression mới. Kiểm tra manifest file/alpha/frame contracts và offline revision cho asset mới.

**Founder manual tại server, không tự mở browser:**

- Phone landscape 667×375, 932×430; tablet landscape; desktop 1366×768 và 1920×1080. Portrait giữ guard và xoay lại không mất phiên.
- Cả 3 hero, thẻ khóa, nickname Việt dài: không che chữ/sao/footer/border. Hitbox thực trên thiết bị tối thiểu 64×88px, không chỉ đạt trong tọa độ thiết kế bị scale nhỏ.
- Tạo 3 tiến trình khác nhau, reload và tiếp tục từng slot, tủ đồ/sồi/sao/nhật ký không lẫn; xóa một slot và tạo slot mới sạch.
- Mở/đóng cài đặt 20 lần và thao tác path/drag ngay sau đó; thu/tản mây nhanh không giật; cờ nằm trong node.
- Mute + hintsOFF + requirementsON: vẫn hiểu và chơi được tất cả mechanics. HintsON hoạt động, tắt giữa lượt cue biến mất.
- Chơi lại sau hoàn thành cho toàn bộ 10 level/03D; làm sai, xem ý nghĩa counts/đáp án, retry đúng đề; reload/offline/reconnect giữ đúng instance và tiến trình.

## 9. Các lựa chọn đề xuất để duyệt cùng plan

1. **Slot:** cho phép trùng model, tiến trình độc lập; model cố định theo slot, đổi nickname được; cloud delete cần online; guest import có lựa chọn rõ, không auto-merge.
2. **Practice:** không thưởng sao/sồi/quest, không mở khóa; ghi lịch sử luyện riêng, retry giữ đề gốc; chỉ available khi node được quyền truy cập.
3. **UX/settings:** requirements mặc định ON, panel trong gameplay, chạm node vào trực tiếp; replay chỉ sau hoàn thành; hints mặc định OFF áp dụng cả nhắc idle 3s, lời đọc đề/feedback vẫn giữ; hai preferences lưu theo thiết bị.

Nếu Founder sửa lựa chọn nào, cập nhật plan/source-of-truth trước implementation. Không coi proposal đã duyệt chỉ vì file được tạo.

## 10. Hiển thị plan và nguồn kiểm tra

File này là artifact Markdown thực tế để Founder đọc/comment. `router/AGENTS.md` Rule 11 yêu cầu Antigravity Interactive Artifact Plan (`RequestFeedback: true`, `UserFacing: true`). Phiên Codex hiện không có capability tạo artifact Antigravity đó (đã tìm tool theo tên/mô tả); sẽ mở file trong editor Codex để review. Không giả lập tool bằng cách ghi hai flags vào text, không đánh dấu plan đã approved.

Nguồn: [router rules](../../../router/AGENTS.md), [Phase1 README](README.md), [asset catalog](02-asset-generation.md), [client brief](03-client-ui-animation.md), [inventory](screen-inventory.md), [shared workflow](../shared-asset-screen-workflow.md), [Master Plan](../../MASTER_PLAN.md), [screen flow](../../FULL_SCREEN_FLOW.md); các file source ghi trong bảng và §6 đã được kiểm tra tĩnh. Bug runtime #10 vẫn cần xác định entry/build thực tế khi triển khai; không có kết quả browser QA trong đợt lập plan này.

## 11. Mốc branding #1 — 01/10/2026

- Đã đổi title trên 00C Initial Loading và 00A; sửa mô tả landing, lời chào Nene/map, tab title/meta, PWA và trang backend. Tên/mô tả dùng `packages/shared-types/src/branding.ts`; HTML/PWA là static metadata được đối chiếu cùng giá trị.
- Asset audit: bảng gỗ/title là component tách chữ, không có tên cũ bake trong runtime art của 00A/00C; reuse canonical wooden sign. Giảm cỡ title phù hợp tên dài, subtitle wrap trong bảng. Không chỉnh ảnh mockup gốc có chữ cũ vì đó là tham chiếu.
- Kiểm chứng: workspace typecheck, game production build và `pnpm check:phase1` PASS. Rà source UI không còn tên Toán Cho Bé/Vương Quốc Toán; một số comment kỹ thuật vẫn dùng Math for Kids, không hiển thị UI.
- Mốc branding này được tiếp nối bằng implementation #2–#12 tại §12; mọi visual review vẫn chờ Founder manual QA.

## 12. Implementation và điểm review — 01/10/2026

| Mục | Đã triển khai | Kiểm chứng / còn cần Founder |
|---|---|---|
| 1 | Title/mô tả chung, 00C/00A/map/HTML/PWA/web | Source audit + build; xem title dài trên bảng |
| 2 | `math_kingdom` PNG alpha riêng ở cuối đường landing, resize theo endpoint của ground | Original PNG/frame/alpha inspected; vị trí/màu cần manual review |
| 3 | Roster Tiếp tục/Tạo mới, tối đa 3 slot độc lập; nhãn và badge trên actor; guest migration backup; Google roster/API/DB/sync theo childId; xóa + tombstones; import guest lựa chọn rõ | Headless slot/isolation/delayed-response/quota rollback/import proof PASS. Chưa chạy migration hay OAuth/Neon thật |
| 4 | `wardrobe_navigation` PNG mới; Cài đặt dùng canonical `pause_gear` | Asset inspected, Canvas controls; manual hit/touch QA |
| 5 | Footer/rows/modal spacing, hero nhích vào, shield hạ xuống | Headless settings; nickname dài và tỉ lệ nhỏ cần manual |
| 6 | Sao đặt cạnh trên node; chân cờ neo vào node; `level_requirements_frame` canonical chia sẻ cho 10 trạm; chọn trạm → nhảy → vào gameplay; bảng yêu cầu nằm trong gameplay | Headless hop/direct-entry; requirements ON mặc định, OFF chỉ ẩn bảng; visual pending |
| 7 | Cloud parent transition, child idle bob; đảo chiều kill transition cũ rồi tween từ vị trí hiện tại; touch release tản mây, reduced motion không tween | Headless rapid hover reversals PASS; độ mượt thực tế do Founder xem |
| 8 | Nameplate riêng, tên wrap; currency row hạ xuống | Headless journal; tên dài/border manual |
| 9 | Đã làm đúng/Cần thử lại + đơn vị câu; prompt thật; Con đã chọn/Đáp án đúng; phân trang câu sai | Retry/headless practice summary PASS; bố cục manual |
| 10 | Pause trước launch overlay, resume/input restore trong finally dù motion hook lỗi; SessionRecovery cùng thứ tự | Cached-create race/hook exception PASS. Chưa tái hiện đúng entry/build góc phải Founder báo; không khẳng định runtime bug đã được tái hiện |
| 11 | autoHints mặc định OFF; toggle global ở Cài đặt/Pause; live OFF dừng hand/flash/idle voice/timer, không ảnh hưởng feedback/lời đề | Headless default/mute/live cleanup PASS |
| 12 | Chơi lại sau hoàn thành ở 10 trạm và 03D; generator deterministic v1, descriptor seed riêng; retry cùng seed (hoàn thành câu làm lại thưởng 5 hạt sồi động viên sự chăm chỉ của bé, 0 sao/unlock); events flagged/sync API rebuild đáp án, history tách campaign | 256 seed × 10 template + scene clear/retry tests PASS; reload/offline/Neon cần manual/integration |

### Contract runtime đã dùng

- `childId` là slot UUID (có thể chọn cùng model hai lần). Tạo mới sạch 0 sao/sồi, không progress/inventory/quest; chọn cũ resume từ roster. 3 model Bo/Miu/Dino chọn được, 9 khóa. Model cố định theo slot; **chỉnh nickname hồ sơ cũ chưa có UI riêng** (không nằm trong yêu cầu tạo/resume/xóa hiện tại).
- Google: `GET/POST/DELETE /api/child-profiles` là collection roster, DELETE body `{childId}`; `POST` tạo hoặc import `{sourceChildId,nickname,chosenAvatarId,attempts}`. `/api/child-profile` metadata POST, cosmetics/complete/sync body và history query đều có `childId`. Server lấy parent từ session và kiểm ownership; create/delete/import dùng transaction + parent advisory lock. Migration bỏ UNIQUE parent, giữ rows cũ, thêm tombstones/import ID. Chạy `pnpm --filter @math-for-kids/web db:migrate` chỉ trên DB đã cấu hình. Không tự chạy trên DB chưa xác minh.
- Guest: `math_kids_profile_roster_v1`, legacy `math_kids_active_child_profile` backup/migration idempotent. Events, completions/cosmetics queues và history theo childId; IndexedDB xóa theo slot. Storage commit lỗi rollback roster. Read sibling-tab state trước mutation chống ghi đè tuần tự; **simultaneous cross-tab race thật vẫn cần manual kiểm chứng**, không gọi test tuần tự là concurrency integration.
- Import guest không auto-merge. Slot cloud mới được tạo/idempotent theo source ID; events remap ID, reward/unlock dựng lại từ answer proofs theo prerequisite. Legacy thiếu answer giữ history 0 reward; guest Fast-track không có prerequisite proof sẽ không tự tạo campaign unlock. Guest wardrobe và nguồn local giữ riêng, cloud wardrobe bắt đầu sạch (trừ badge có proof); modal nói rõ reward tính lại. OAuth/DB thật chưa kiểm chứng.
- `math_kids_game_preferences`: `autoHints=false`, `showLevelRequirements=true`; reduced motion/audio dùng keys hiện có. Preferences theo thiết bị, hai toggle độc lập. Caption yêu cầu của Founder override Zero-Text tuyệt đối.
- `PracticeDescriptor={version:1,seed:uint32,levelId}` ở shared `practice.ts`. Client/server tái dựng cùng blueprint, không nhận expected answer tùy ý. nf001 1–5, nf002 6–10; +/− và số trong 0–10; compare side luôn không bằng nhau; shape 2 distinct slots; number line 4 số tăng dần có một ô trống; story/boss prompt và props theo dữ liệu. 03D dùng fullSequence, vẫn supplemental không thêm level 11 hoặc assessment giả.
- `math_kids_practice_<childId>_<levelId>` giữ instance cuối và retry IDs. Descriptor lưu để retry tái dựng cùng đề; path không có nút Luyện tiếp; **không checkpoint từng token/thao tác giữa câu**. Bấm Chơi lại sau hoàn thành tạo seed khác, có thể ngẫu nhiên trùng nội dung vì bộ đề hữu hạn. Events practice lưu riêng bằng field `practice`, sync DB JSONB; journal tally riêng, không trộn campaign/quest. Retry/result truyền descriptor cũ; replay sau hoàn thành tạo descriptor mới, server không dùng practice làm proof cấp quà. Phase 3 phải thêm generator theo constraint của template mới và version mới nếu thay contract; không fallback đề tùy ý.

### Asset audit và trình tự

- 01/08/07/04B giữ mọi background, model/actions, bảng/controls canonical; đây là layout/logic edits, không có art gap mới.
- 00A gap → generate `math_kingdom` → review alpha/frame → code consumer; 02 navigation gap → generate `wardrobe_navigation`, reuse gear → code; requirements gap → generate `level_requirements_frame`; Founder chuyển consumer sang 03–03G, reuse cùng PNG, không generate lại. Không generation cả phase trước code.
- Ba PNG dùng built-in image_gen, giữ original/copy vào `assets/shared`, có prompt sidecar/provenance/consumers/frame trong manifest. Mockups chỉ style/layout; không crop pixel mockup. Build offline cache thu asset từ manifest và đổi revision theo bytes.
- Server review `http://localhost:5174/`; không mở browser tự động. Manual: tạo/resume/xóa 3 slot, landing cuối đường, config mở/đóng nhiều lần, path chạm vào chơi, gameplay đọc/tắt khung, hoàn thành/Chơi lại/làm sai/retry, cloud touch, journal/settings trên phone landscape/tablet/desktop. Kiểm tra Google+Neon sau cấu hình/migration trước khi gọi cloud hoàn tất.

### Kiểm chứng cuối lượt

01/10/2026: workspace typecheck, `pnpm check:phase1` (gồm roster/import/sync/practice), game production build, web production build, `git diff --check` PASS. Dev root trả HTTP 200 tại `http://localhost:5174/`. Practice test: 256 seeds/template × 10, all scene clears 0 reward, wrong-answer summary/retry same seed; cloud transition rapid reversal và pause cached-create/hook-failure regression. Asset alpha/frame/original inspected, canonical shared + phase consumer references registered; offline revision tự lấy bytes mới. Không có browser QA hoặc live OAuth/Neon/TTS verification trong lượt này. UI/name/asset positions và freeze entry reported cần Founder manual verify; nếu tái hiện, cập nhật cùng source và fix tiếp.

**00A visual feedback — 01/10/2026:** Founder yêu cầu bảng/nút nhỏ lại và lâu đài dễ thấy. Reuse toàn bộ asset hiện có, không có gap generation. Bảng 720×400 → 576×320, y210 →170, chữ/word-wrap chỉnh theo bảng. BẮT ĐẦU 380×255 →304×204, nhích xuống y=0.86h; hitbox 304×160 giữ rộng. Lâu đài 0.23w →0.34w (cap 0.68h), giữ tỉ lệ và chân tại endpoint (0.56w,0.735h). Create/resize dùng chung layout constants; tách lâu đài khỏi nút che phía trước. Typecheck/build kiểm tra; visual acceptance chờ Founder manual xem, không tự mở browser.

### Founder sửa roster và flow yêu cầu — 01/10/2026

- 01 roster: tách header khỏi card, actor thu nhẹ, tên/tiến trình có khoảng trống với đáy; nút phía dưới giữ khoảng cách. Back hoặc “Bạn đã lưu” từ Tạo mới restart với `newProfile:false`, trả về roster mà không tạo/xóa tiến trình. Back từ roster về landing.
- 02 không còn bảng hay nút chọn chế độ; chỉ chạm node mở → hop → vào màn chơi. 03–03G dùng chung `level_requirements_frame`, runtime title/prompt theo câu hiện tại; toggle requirements hoạt động ngay trong màn.
- 04 chỉ sau chuỗi hoàn thành mới hiện Chơi lại; nút tạo seed mới, 0 reward/unlock. 03D tương tự sau xếp xong. Làm lại câu sai vẫn giữ seed/đề; **đối với các câu làm lại, khi bé hoàn thành đúng được thưởng 5 hạt sồi động viên sự chăm chỉ của bé chứ không phải bằng 0** (không cộng sao). Phase 3 áp dụng cùng quy tắc.
- Asset audit: không gap mới; reuse canonical card/actor/khung hiện có, cập nhật consumers trong hai manifests. Chưa nghiệm thu visual; Founder manual test tại localhost:5174.

Validation correction: typecheck/Phase 1 headless/game build/diff whitespace PASS; HTTP 200. Headless regression: cancel Tạo mới quay đúng roster không đổi slot; hop tự vào scene một lần; replay bị chặn trước completion và tạo seed mới khi đã hoàn thành; toggle requirements ẩn/hiện live. Visual acceptance vẫn pending.

**03F Chơi lại — asset gap fix 01/10/2026:** ô đen viền xanh do generator random tam giác/chữ nhật nhưng trước đó chỉ có socket tròn/vuông. Đã tạo hai PNG alpha `socket_triangle`, `socket_rectangle` bằng built-in image_gen, lưu chung ở `apps/game/public/assets/shared/props/puzzle/` với exact prompt sidecar; cập nhật hai manifests, preload cả bốn sockets, căn kích thước socket/token trong cánh cổng và sau resize. Headless kiểm cold preload/file/render cho 10 gameplay practice scenes và cả 6 cặp/12 thứ tự puzzle. Phase 3 reuse family. Founder manual visual QA tại localhost:5174 vẫn pending.

Kiểm chứng asset replay fix: typecheck, toàn bộ `check:phase1`, game build và whitespace check PASS; hai PNG mới trả HTTP 200 trên server review. Không mở browser; Founder nghiệm thu hình thực tế.

**Founder correction 01/10/2026 — 03A/03C và completion feedback:** cân 03C (nf004/nf007, campaign/practice) bắt đầu ngang; sai không nghiêng, đúng mới nghiêng về bên lớn hơn, dấu bằng giữ ngang. 03A giảm rổ chính 260→190px, tăng quả trong rổ 62→84px; nhận drag release trong toàn thân rổ 360×210 thay vì radius50 quanh quả, operand phép tính vẫn giữ nhưng bỏ mọi running subtotal dưới rổ. Phép trừ dùng rổ nhỏ cạnh tay thỏ để nhận cà rốt, không đặt dưới chân; redraw/resize giữ lượng đã di chuyển. Reuse canonical props/actors, không asset gap mới.

03–03G dùng completion gate: chờ các tween hữu hạn của phản hồi kết thúc, tối thiểu 900ms hiển thị phản hồi và thêm 500ms giữ kết quả; reduced motion giữ kết quả 600+200ms không cần đợi tween. Các vòng idle không chặn gate. 03B đợi cả chuỗi nhảy/đáp/dust, 03E đợi FX, 03G đợi log/badge; 03F đợi token settle rồi mở cổng, 03D chỉ mở nút replay sau feedback. Pause giữ nguyên timer/tween; resize trong feedback không hủy tween gây chuyển sớm; bật reduced motion gỡ việc chờ motion an toàn. Không thay đổi score/reward/retry/seed hay chosenAvatarId. Visual acceptance chờ Founder manual QA.

Validation completion/basket/scale correction: `pnpm typecheck`, `pnpm check:phase1`, `pnpm build:game`, whitespace check PASS; thêm regression neutral/wrong tilt, finite callback + hold trước navigation, thả ở mép rổ, không subtotal, resize/reduced-motion/shutdown. Sau static reduced-motion gate adjustment, targeted puzzle checks PASS. Server HTTP 200 tại localhost:5174. Visual pending Founder; không browser automation.
