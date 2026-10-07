# Sông Phép Trừ — handoff Admin, map, runtime và kiểm tra

## 1. Tham chiếu catalog Admin

Catalog game phải đọc từ Admin/API hiện hành; ID/revision/order và evidence kiểm đã lưu ở [nhật ký](../../CHANGELOG.md). Không dùng catalog source làm dữ liệu độc lập cho đảo mới.

## 2. Admin-first cho map và nội dung

Flow bắt buộc: **asset canonical → Admin map draft/preview/revision publish + game revision/placements publish → client load snapshot Admin → API fresh áp lên snapshot**. Không tạo catalog Sông hardcode riêng để chơi tạm. Client source chỉ engine/capability/asset registry và rendering preset không chứa tuyến nội dung độc lập.

Admin hiện có region metadata, game immutable versions/placements và editor map/versioned payload. Hợp đồng authoring trước đưa đảo vào client:

- Bản đồ đảo là detail trong Quản lý bản đồ → chọn lớp (`/maps/1/subtraction_river`), tách SGK. Admin review Canvas rồi xuất bản; preset canonical V5, cao độ/khoảng cách/hop do hệ thống chuẩn bị, không bắt Admin chỉnh số. Tuyến có nhịp cao thấp và đường cong nâu #9A5B3A/alpha0.7/nét7px giống Rừng/Làng, dùng PATH_TRAIL_STYLE trên cầu, cùng helper trong preview/client. Nút xuất bản tự lưu immutable draft rồi promote qua CAS; lịch sử map giữ nguyên.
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
| WorldMapScene overview availability | Sông kiểm published map/pool rồi boss placement Cộng đã hoàn thành hoặc quyền cha mẹ theo childId; không regex av_* để mở Sông. |
| WorldMapScene preload/background/path/catalog | Sông dùng backgroundAssetId/layout của map revision Admin, panel native2–3/culling; giới hạn kéo theo trạm cuối + tailBuffer từ shared mapPathExtent/mapPathScrollLimit, không theo chiều rộng nền; cold/closed/empty không dùng Forest fallback. |
| regionPath catalog/dynamicBlueprints/publishedVersions/resumeRegion | Current catalog tách theo vùng; blueprint của vùng khác được giữ, revisions Sông persist cùng history; clear current empty không xóa revision retry. |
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

Trạng thái triển khai, phiên bản Admin, lần Founder publish và phần kiểm thực tế còn pending được ghi duy nhất tại [nhật ký Sông](../../CHANGELOG.md#subtraction-river-current-handoff). Các số trạm trong bảng thiết kế là snapshot, không thay catalog live.

### Bổ sung theo comment Founder — quyền mở ngay và manual Admin

- **Founder 07/10/2026 — bỏ cấu hình riêng Sông:** Cài đặt gia đình dùng Vượt cấp chung theo childId, phiên Google đúng chủ; CharacterSelect không có lựa chọn riêng Sông. Không có form/công tắc cha mẹ riêng theo đảo. Easter egg5bấm/60giây được Founder bổ sung cho đảo đã xuất bản, dùng cơ chế chung và vẫn bị Vượt cấp cha mẹ thu hồi theo [flow hiện hành](../../FULL_SCREEN_FLOW.md#màn-02-overview--mở-đảo-bằng-5-lần-bấm-trong-một-phút). Dữ liệu `earlyUnlockedRegions` cũ không còn tác dụng, được bỏ ở lần lưu hồ sơ thông thường tiếp theo; POST còn gửi trường cũ bị từ chối với hướng dẫn tải lại. Không chuyển quyền cũ thành Vượt cấp, không sửa completed/reward; map/pool phải released/published hợp lệ.
- Điều kiện availability đề nghị: `regionReleasedAndPublished && (normalProgressionSatisfied || verifiedParentEnabledFastTrackForChild || allowedIslandEasterEggGrant)`. Grant Easter egg chỉ cho vào đảo, không bỏ prerequisite trạm; cha mẹ tắt rõ ràng sẽ thu hồi và chặn grant mới. Không dùng fast-track từ input guest không xác minh, không tự ghi completed/reward. Cache/SWR không được bypass release/publish hoặc ownership.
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


## Hợp đồng client path và mở Sông

WorldMapScene prefetch shared RegionMapSnapshotClient ở overview; vào path nhận snapshot Admin còn TTL30s rồi revalidate8s/dedupe. Background/layout/hopArc lấy map revision. Native tile V5 lặp nguyên hướng với2–3 panels, không mirror hoặc kéo dãn; node dùng component chung. API fresh thay nguyên current catalog, kể cả closed/empty; scene epoch/child/region/request và catalog revision guard bảo vệ callback/load, chờ fade/hop trước rebuild, resize tính lại tọa độ authored. Không cập nhật profile focus khi tuyến trống. Lỗi tải asset có Thử lại và Close hữu hạn.

Runtime capability Sông được bật trong source để Admin có thể publish map sau preview/manualQaConfirmed và kiểm compiler/seam/boss/prerequisite. Không tạo hoặc promote map/game/placement tự động. Số placement động; gate pool yêu cầu ít nhất10 game thường đã publish, một boss cuối tuyến; không yêu cầu đúng15 ở lần publish đầu. Map published/active cùng runtime capability mới tạo snapshot released; game publish riêng không đủ.

Progression thường nhận boss Cộng từ catalog Admin và completedLevels của bé, không tên scene/regex. Quyền cha mẹ dùng Vượt cấp chung với behavior hiện hành; không có ngoại lệ quyền riêng cho Sông. Backend complete-level kiểm released map/quyền của bé trước trao thưởng Sông; publishedMapLevel giải quyết revision Sông cho sync/score/retry/boss. Preview vẫn pinned/memory-only. First-clear popup dùng shared pipeline và canonical `boss_subtraction_beaver_clap` với hai frame open/closed cùng kích thước/baseline; nhịp180ms hữu hạn, reduced motion giữ pose closed tĩnh. Victory preload key từ metadata của boss; không dùng pose celebrate để giả vỗ tay.

## Hiệu ứng mở đảo Sông

Khi Sông đủ điều kiện chơi từ tiến độ hoặc quyền gia đình, overview dùng cùng `additionReveal` với cấu hình identity Sông: gray Sông → khóa rung/tách hai mảnh → mây tản/fade → đảo màu hiện, chime/voice đúng tên Sông; kết thúc hữu hạn3s. Chỉ chạy khi world-overview hiện và hết fade, không chạy ẩn ở path. Acknowledge sau hoàn tất/skip chủ động; shutdown không đánh dấu đã xem. Khóa seen v2 theo childId + lớp1 + region, không theo account/avatar; dấu v1 của fade cũ không chặn lần đầu hiệu ứng đầy đủ. Reduced motion vào pose cuối ngay, không khóa input; mute theo soundService. Catalog/availability refresh chờ reveal hoàn tất thay vì destroy cảnh giữa hiệu ứng. Không ghi hoàn thành level hoặc trao thưởng do mở bằng gia đình.

## Checklist chuyển Sông lên PROD

- Build và deploy cả Web backend/Admin lẫn Game từ cùng bộ source; Web trước Game vì client cần API map/availability và contract boss hiện hành. Không coi build không ENV là bằng chứng cấu hình PROD đúng.
- Xác nhận database PROD đã có schema map versions/heads và release controls. Map save và thao tác publish/close có provision additive riêng; không chạy seed để đưa Sông lên PROD hoặc ghi đè nội dung Admin đã duyệt. Migration chung có cả auth nên phải review phạm vi trước chạy.
- Trong Admin PROD, kiểm đúng lớp1/vùng Sông, map revision đã publish/mở, ít nhất10 game thường published và đúng một boss cuối tuyến hợp lệ. Nếu local và PROD khác database, nội dung publish ở local không tự xuất hiện ở PROD; phải chuyển nguyên blueprint/revision/placement có provenance, không tạo catalog client riêng.
- Kiểm public region-map, map-availability và catalog cùng nhận release/revisions hiện hành; kiểm origin/proxy/auth bằng tài khoản đúng chủ. Dữ liệu rỗng/closed phải được tôn trọng, không mở bằng seed.
- Hồ sơ cũ có trường quyền riêng đã bỏ vẫn phải lưu được Vượt cấp chung: client chỉ gửi các trường hồ sơ API chấp nhận, không serialize nguyên profile/cache. Không tự chuyển quyền riêng cũ sang Vượt cấp hoặc sửa tiến độ.
- Kiểm gallery PROD current revision/index/file; nếu stale, dùng batch/repair hiện hành và chờ server confirm. Không reset R2 hay nạp ảnh thủ công.
- Kiểm first-clear boss/reward/popup, quay về overview, reload/resume và nhiều childId sau deploy. Manual QA local và smoke PROD là hai bằng chứng riêng. Popup Hải Ly phải tải canonical boss_subtraction_beaver_clap và đổi open/closed; reduced motion giữ tĩnh, shutdown dọn timer/âm thanh.
- Rollback ứng dụng giữ immutable history/game/map; có thể Đóng map ở Admin để ngừng vào mới. Không xóa profile, revision hoặc placements để rollback.

Kết quả kiểm, Founder manual sign-off và các giới hạn còn lại chỉ ghi ở [nhật ký](../../CHANGELOG.md#subtraction-river-current-handoff).
