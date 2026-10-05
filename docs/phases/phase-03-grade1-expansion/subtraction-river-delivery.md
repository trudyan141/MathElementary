# Sông Phép Trừ — handoff Admin, map, runtime và kiểm tra

## 1. Tham chiếu catalog Admin

Catalog game phải đọc từ Admin/API hiện hành; ID/revision/order và evidence kiểm đã lưu ở [nhật ký](../../CHANGELOG.md). Không dùng catalog source làm dữ liệu độc lập cho đảo mới.

## 2. Admin-first cho map và nội dung

Flow bắt buộc: **asset canonical → Admin map draft/preview/revision publish + game revision/placements publish → client load snapshot Admin → API fresh áp lên snapshot**. Không tạo catalog Sông hardcode riêng để chơi tạm. Client source chỉ engine/capability/asset registry và rendering preset không chứa tuyến nội dung độc lập.

Admin hiện có region metadata, game immutable versions/placements và editor map/versioned payload. Hợp đồng authoring trước đưa đảo vào client:

- Chọn lớp/vùng, canonical background/path tile, layout preset hoặc điều chỉnh tọa độ theo node placement, hop/scroll parameters trong giới hạn safe.
- Danh sách node lấy **placements hiện hành** gồm gm_*; thêm/sửa/reorder qua Admin, đánh dấu boss rõ, prerequisite theo placement ID. Không cấp ID trùng/source-only.
- Preview map Canvas cùng runtime client: fit/scroll/close/node labels/focus/hop, locked/available/completed bằng dữ liệu mô phỏng preview không sửa tiến độ thật.
- Lưu draft immutable map revision, validate references/capability/coordinate/order; publish map và placement snapshot nhất quán. Có revision lịch sử để trace, không ghi đè revision đã published.
- Admin region `is_active` cho phép Tạo/Sửa/OCR chọn Sông sau gate mở biên tập; **khác** child unlock và khác rollout playable. Region active không tự mở đảo cho bé. Editor map có thao tác **Mở Sông để biên soạn game** gọi PATCH với `action:enable-authoring`, kiểm origin/phiên/quyền author, chỉ cập nhật Sông Lớp1 và ghi audit; không sửa revision/placement/map pointer/tiến độ. GET và lưu map không tự kích hoạt vùng.
- Chặn publish nếu asset/scene/mechanic/compiler chưa released, boss thiếu pool hoặc map reference không hợp lệ. Đọc/publish không tự resurrect hidden/deleted games.

## 3. Snapshot nhanh và API thay dữ liệu tạm

1. Overview prefetch Sông nếu released theo policy, key theo lớp+region; memory/local snapshot có sourceAdmin,mapRevision,catalogRevision,fetchedAt/expiry và asset revisions.
2. Enter path render ngay snapshot đã publish hợp lệ trong memory/local. Cho phép export snapshot bootstrap **từ Admin published** nếu cần, có provenance/expiry; không viết source catalog riêng để làm placeholder.
3. SWR nền TTL30s, timeout8s, dedupe region, callback kiểm scene alive/epoch/region/child. **Mỗi fresh response hợp lệ phải áp lên bản tạm**, không so với số node hoặc fingerprint compile-browser để bỏ qua.
4. Validate identity/schema/released/capability rồi atomic map+catalog swap. Revision/thứ tự/layout/game mới thay theo API; removed/hidden/deleted hoặc **empty list** xóa selection/trạm cũ khỏi current map. Không merge giữ node cũ bị xóa.
5. Response lỗi/timeout không bằng empty success: giữ snapshot còn được phép và thông báo retry. Cold cache có loading/error/retry hữu hạn; không dereference actor/node chưa tạo. Không cache lỗi thành danh sách rỗng.
6. Fresh đến khi fade/hop đang chạy: queue mới nhất, chờ transition complete hoặc finite deadline rồi apply; completion idempotent, alpha/visibility/input ổn. Path tween cancel không được destroy tween chuyển view. Shutdown bỏ pending callback.
7. Nếu node đang focus mất khỏi API, focus node available hợp lệ hoặc trạng thái empty; không dùng getActiveCatalog global sai vùng. Attempt/BossRun đang chơi giữ revision pinned lịch sử riêng, không áp catalog fresh đổi đáp án giữa câu.
8. Cache được phân vùng, bounded và finite policy; API fresh empty phải ghi snapshot rỗng và không reload boot snapshot để resurrect. Mở region ở Admin không xóa gate progression bé.

## 4. Runtime delta cần xử lý, không chỉ sao chép nhánh Cộng

| Nguồn cần kiểm khi code | Rủi ro hiện tại / yêu cầu Sông |
|---|---|
| WorldMapScene overview availability | Chỉ active Forest/Addition; thêm region policy theo Admin release/progression, không regex av_* để unlock. |
| WorldMapScene preload/background/path/catalog | Nhánh Addition riêng; region khác có thể nhận Forest. Thay bằng map revision asset/layout registry từ Admin, tôn trọng empty. |
| regionPath catalog/dynamicBlueprints/publishedVersions/resumeRegion | Một dynamicCatalog và local addition versions; cần scope per region, gm_* map world từ published blueprint, history revision riêng. |
| gameApi.getLearningCatalog | Published validation đặc biệt Addition; mở rộng provenance validation/SWR cho Sông/map snapshot, timeout/dedupe có sẵn cần reuse. |
| ArithmeticAdventureBoard / Journey / Phase3GamesScene | Kiểm op− thật, số rời khỏi source, ô thiếu đúng, hai vế trừ độc lập, stage1→2 giữ lượng; không assume đổi dấu là đủ. |
| practice.ts/arithmetic generator | Constraints từng mechanic/activity, nonnegative intermediate, replay Admin gm_*, source revision/seed/version; unsupported trả nguyên blueprint an toàn, không throw treo scene. |
| server compiler/forms/OCR/preview | Schema đầy đủ cho removal/match/balance/two-stage và ba mechanic mới; reject payload bất hợp lệ ở author/publish, lỗi client recovery hữu hạn. |
| BossRun/review manifest/grading/history | Đúng10 câu chấm, source revision và response mapping; mixed multi-question sources không nhân số câu ngoài manifest. |
| islandCelebration/modal/reward | Đúng boss/placement/child firstCompletion sau reward, persistent marker, clap frames thật, no preview/practice; CTA overview. |
| gallery revision/batch/repair/retention | Mọi visual/default/font/runtime mới invalidation; default thumbnail thật, backend confirm, giữ current+backup/protect repair. |

## 5. Mapping mechanics và các extension mới

| Nhóm trạm | Capability đề nghị | Mức reuse thực tế |
|---|---|---|
|1 | S02 jump_sub + stones | Profile có; minh họa/path/input/action cần kiểm và mở rộng. |
|2/3/4/7 | subtraction/S03/S04 | Trạm2 opt-in deliveryContext:river_gift trong mẫu subtraction: default deliveryVersion2 một câu remainder, chạm tự tặng/kéo đủ b và55 rank replay; version1 giữ riêng lịch sử. Trạm3 opt-in S03 illustrationContext:river_take: một rổ trước–sau, chạm/kéo táo vào rổ Rái Cá đang cầm, slot b,55 rank và cùng runtime preview/client. Trạm4 opt-in S04 illustrationContext:river_story: quan sát bánh rời khay rồi chọn/kéo thẻ đẳng thức,55 rank và cùng runtime. Trạm7 adapt riêng theo gate. |
|5 | Ghép đơn phần còn | match_groups/delivery có nguồn, **schema subtraction orders chưa xác nhận**. |
|6/8 | Compare subtraction / remove-to-balance | Cân có nguồn, hai op− independent/chấm ô thiếu cần extension. |
|9 | S06 operator | Có profile, câu dữ kiện rõ và mỗi dấu một đáp án; không0 ambiguity. |
|10/11 | S05 two_sub / two_ops | Có profile và gm_* live tham khảo; phải kiểm stage semantics/legacy journey parity. |
|12 | river_leaf_removal (new candidate) | Multi-select/undo/net removal, compiler/forms/runtime mới. |
|13 | river_log_batches (new candidate) | Chọn group units/confirm/crane/state, compiler/forms/runtime mới. |
|14 | river_delivery_routes (new candidate) | Answer routeId theo remainder, branch spline/node order seed, compiler/forms/runtime mới. |
|15 | Boss published manifest | Reuse boss pipeline, pool/câu/reward/clap riêng Sông. |

Ba keys mới là candidate, không tự cấp screen ID trước kiểm registry/layout. Founder đã duyệt cả ba loại và ba extension; khi triển khai cần enum/types/server compiler/Tạo–Sửa/OCR/gallery registry/default/replay/scene routing/Admin preview chung client; không chỉ code Canvas và để Admin không tạo được. Blueprint instance **tạo Admin trước client consume**, code capability có thể bổ sung để preview rồi publish nội dung sau gate.

## 6. Validate và retry/replay

- a,b,c là integer trong configured domain, b≤a và c≤a−b với hai bước; signed intermediate không âm. S02 `activity:stones` có trường optional `operandMax`1–20, form **Số lớn nhất trên đường đá**; đặt10 ở chặng nhập môn để giới hạn cả a/b trong replay PRNG và exact-domain v3, không chỉ giới hạn remainder. Thiếu trường giữ miền0–20 của payload lịch sử; descriptor/revision cũ không đổi. Ô missing initial/remove/result phân biệt bằng schema, không dùng b với expected result nhầm.
- Renderer biết rõ units đang ở source/removed/destination, slot stable, đáp án dựa payload immutable không dựa visual index. Drag cancel không response; confirm toán/câu có response key đúng levelId/revision/questionId.
- Multi-select nhóm lá/gỗ không tự correct lượng; route chỉ một đúng, distractors unique và xáo deterministic. Mẫu0 còn lại hợp lệ, group/ranges phù hợp tuổi và thao tác thực tế.
- Lần sai đầu giữ để chấm; sửa tương tác không xóa lịch sử. Wrong-only retry giữ instance seed/revision; campaign replay thực hiện reward policy Admin riêng practice-only; cập nhật version generator giữ historical descriptors cũ.
- Unknown mechanic practice fallback `return level`, không throw phá lifecycle. Nếu published capability mất/asset lỗi thì báo retry/thoát hữu hạn thay crash; không publish game chưa hỗ trợ để dựa fallback chơi cho xong.
- Boss exactly10 response questions; đa family nhưng không đủ11 family trong10 câu: mỗi run phủ core và luân phiên ba mechanic mới, toàn bank/repeated runs có coverage. Không tuyên bố mỗi boss10 câu phủ đủ11 family.

## 7. Gate kiểm trước release

Các lệnh dưới đây là **kế hoạch**, chưa chạy trong lượt docs. Chỉ chạy khi có change tương ứng:

- Game/Web/shared-types typecheck theo scripts repository.
- `pnpm check:template-gallery` khi scene/default/visual/gallery đổi.
- `node scripts/check-island-celebration.cjs` khi nối firstCompletion/popup/boss metadata.
- `pnpm check:addition-village` và checks existing mechanics tương ứng để giữ baseline Cộng; bổ sung check subtraction/map snapshot thực sự cần cho constraints/state/race, không test chỉ mirror code.
- API contract tests: Admin map publish immutable, consistent placement revision, published-only/empty/hidden/deleted, allowed region metadata vs child unlock, map/source snapshot provenance.
- Property checks seeded arithmetic/stages/missing slots/unique answers/groups/routes, v1 historical retry, gm_* source payload parity, boss count10, duplicate reward/marker/transition completion.
- Snapshot race:15→16 nodes/reorder/remove boss/empty API, cold cache/timeouts/epoch wrong scene/region, fade/resize/destroy/reduced motion, no Forest fallback to Sông.
- Founder manual Canvas/Admin/mobile iPhone12/portrait/audio/mute/low-motion/offline/reload/gallery/R2. Không tự browser, không đọc ENV; test mock không chứng minh file R2/60FPS thật.

## 8. Handoff từng màn và trạng thái hiện tại

Mỗi màn ghi Admin blueprint ID+immutable revision+placement/map revision, assetId/files/revisions, default/compiler/forms/OCR/preview/client parity, seeded math/regression evidence, server URL nếu đã chạy, ảnh gallery revision/server confirm, Founder QA và next allowed screen. Không gọi draft/source/table này là published hoặc accepted.

**Hiện tại:** Founder đã yêu cầu plan và sửa căn cứ Làng Cộng15, yêu cầu Admin-first cả map và snapshot→API overwrite, muốn mini game mới. Đã xác minh15 qua API local; Founder đã chốt Sông15/ba mechanic mới+ba extension/concept/cast/popup và quyền cha mẹ Google mở ngay lúc tạo nhân vật; miền số tăng dần trong10→đến20 đã chốt, editor/map mockup chi tiết vẫn qua review. Chưa code/asset/migration/Admin writes/publish/browser/commit/push. Tiếp theo chỉ review plan/mocks theo scope được duyệt; lưu ý work package hiệu năng iPhone12 trong phase README trước rollout.

### Bổ sung theo comment Founder — quyền mở ngay và manual Admin

- Child-profile API hiện nhận isFastTrackEnabled và Cài đặt gia đình kiểm fresh matching parent session; CharacterSelectScene chưa thấy control fast-track. Khi triển khai cần nối lựa chọn cha mẹ Google ngay flow tạo hồ sơ, giữ auth ownership/backend validation. Không chỉ giữ toggle ở Cài đặt rồi claim đáp ứng “ngay khi tạo”.
- Điều kiện availability đề nghị: `regionReleasedAndPublished && (normalProgressionSatisfied || verifiedParentEnabledFastTrackForChild)`. Không dùng fast-track từ input guest không xác minh, không tự ghi completed/reward. Cache/SWR không được bypass release/publish hoặc ownership.
- Manual Admin cho cả sáu loại/mode theo [checklist canonical](content-admin-integration.md#sông-phép-trừ--founder-duyệt-mini-game-và-manual-admin-05102026). Checks cần thêm quyền tạo hồ sơ của parent/guest/sai chủ, isolate nhiều bé, chưa qua màn nhưng vào đảo released được, đảo unreleased vẫn khóa, API/cache thống nhất.
- Chỉ cập nhật docs ở lượt này; approval ý tưởng khác runtime implementation/QA. Range/default/replay áp dụng lựa chọn Founder đã chốt: nhập môn trong10, sau tăng đến20; không số âm hoặc vượt20.



<a id="snapshot-apicache-chuẩn-bị-rollout--05102026"></a>

Tham chiếu lịch sử: tìm đúng feature/ID bằng `pnpm docs:log -- --history`; owner hiện hành ở [docs index](../../README.md).

<a id="triển-khai-tiếp-sau-founder-duyệt-v3--05102026"></a>

Tham chiếu lịch sử: tìm đúng feature/ID bằng `pnpm docs:log -- --history`; owner hiện hành ở [docs index](../../README.md).

### Capability trạm2 và gate mỹ thuật

Mẫu Admin `subtraction` có mode **Quà cho Vịt Vàng** với compiler/form Tạo–Sửa/OCR và runtime preview/client chung, tham chiếu [contract](mechanic-contracts.md#kéo-quà-sông--legacy-subtraction-opt-in). Instance bắt buộc lưu Kho Admin/immutable revision và placement. Capability mới reuse táo/giỏ đan nguồn và pose Vịt cầm rổ nhỏ `npc_river_duck_hold_basket`, generate độc lập theo chỉ đạo sửa cụ thể06/10; bỏ Rái Cá và rổ lớn thứ hai. Nền baseline và pose nhận quà chưa thay thế nghiệm thu bờ sông/Canvas; đây là gate art cần hoàn tất trước gọi màn Sông hoàn thiện. Không advance trạm3 trước review trạm2. Ảnh gallery cũ invalidation qua live visual fingerprint khi source/shared-types đổi; chụp/upload và kiểm ảnh thật theo contract gallery, không dùng ảnh giao diện Admin làm thumbnail.

## Bộ review nhiều game theo chỉ đạo Founder

Founder yêu cầu triển khai tất cả bản nháp rồi manual góp ý từng game, thay gate chờ nghiệm thu mỗi trạm trước khi dựng trạm tiếp trong lượt này. Blueprint Admin vẫn là nguồn chuẩn; không publish bản nháp khi chưa được Founder duyệt. Quy mô giữ15 placements,14 thường và boss10 câu. Trạm1–3 giữ nội dung đã xuất bản; S04 có version4 NPC nhỏ cầm rổ, version cũ giữ lịch sử. Các trạm còn lại dùng M2/M3 và R01–R08 thay nhóm ý tưởng lặp tặng quà. Mapping ID/revision/current order cùng diễn giải hành động cho Founder ở [report review](reports/subtraction-river-drafts-2026-10-06.md); evidence/lần lưu/kiểm chỉ ghi tại [nhật ký](../../CHANGELOG.md#subtraction-river-current-handoff). Bảng candidate §5 giữ để đối chiếu đề xuất lịch sử, không dùng như catalog hiện hành.

R08 miền20 chỉ dùng non-borrow, ví dụ14−3; không sinh14−6. Kỹ năng `sub_no_borrow_20` thuộc node Admin riêng, chưa đối chiếu ấn bản SGK nên còn gate trước publish. Gallery visual revision bao gồm source/default/manifest mới, ảnh WebP thật vẫn cần batch/repair và manual kiểm. Boss Sông dùng identity Hải Ly đồng nhất trong gameplay và campaign; map/release/popup/clap cần gate rollout riêng.

NPC thường trong mini game Sông hướng tới160–200px, ngang Nene hoặc nhỉnh hơn một chút; boss được lớn hơn. Quà cho Vịt Vàng v2 dùng Vịt200px/rổ nguồn240px, token nguồn80px và receiver22/17px neo theo pose cầm rổ. Art nhỏ không làm nhỏ hitbox; cần Founder kiểm lại lượng/tỷ lệ trên thiết bị thật.
