# Sông Phép Trừ — handoff Admin, map, runtime và kiểm tra

05/10/2026 — **Cả năm mục Founder review đã chốt:**15 trạm, ba mini game+ba extension, concept/cast/popup và quyền cha mẹ Google mở đảo từ lúc tạo hồ sơ đã chốt; miền số tăng dần trong10→đến20 đã chốt. Chưa source change/migration/publish/asset generation. Owner trải nghiệm/scope: [plan Founder](subtraction-river-founder-review-2026-10-05.md); owner art: [art/audio](subtraction-river-art-and-audio.md). Giữ Làng Cộng đã nghiệm thu và mọi chỉnh sửa Admin, không bootstrap lại baseline source.

## 1. Evidence catalog Admin hiện hành

Kiểm HTTP local ngày05/10: `/api/learning/catalog?regionId=addition_village` trả `source: database`,15 levels tất cả published, boss `av_019` order15/revision `av_019_cms_import_v3`. Đây là endpoint client lấy nội dung Admin xuất bản, không đọc ENV/DB trực tiếp. Chưa kiểm production hoặc Admin UI/Canvas.

| Order | ID | Revision | Ghi nhận |
|---|---|---|---|
|1–11 | av_001,av_002,av_005,av_009,av_010,av_012,av_008,av_014,av_015,av_016,av_018 | từng ID + `_cms_import_v3` | Baseline illustrated nhập CMS, giữ nguyên. |
|12 | gm_1791164087332_80h4j | gm_1791164087332_80h4j_v1 | Thêm dâu vào xe: A06/two_ops/cart,2+3+4,berry,journeyVersion2. |
|13 | gm_1791153491366_3qe0k | gm_1791153491366_3qe0k_v1 | Giảm bớt hàng trên xe: S05/two_ops/cart,9−2−3,tree_apple,không journeyVersion trong payload. |
|14 | gm_1791165091400_l4bal | gm_1791165091400_l4bal_v1 | Kiểm tra táo trong giỏ: S03/two_ops/missing,b thiếu,9−4 rồi op2+,journeyVersion2. |
|15 | av_019 | av_019_cms_import_v3 | Boss10 rounds, actor boss_addition_lion,playsRequired1. |

Ba game gm_* có campaignConfig playsRequired3, reward/replay khác boss. Giữ **đúng config Admin**, không áp rule12 nguồn cũ hoặc coi tất cả replay là practice-only zero reward. Trạm13/14 là nguồn tham khảo phép trừ thật đã có trong Admin; phải kiểm compiler/runtime/parity trong gate triển khai, không sửa lại payload Founder trong lượt plan.

## 2. Admin-first cho map và nội dung

Flow bắt buộc: **asset canonical → Admin map draft/preview/revision publish + game revision/placements publish → client load snapshot Admin → API fresh áp lên snapshot**. Không tạo catalog Sông hardcode riêng để chơi tạm. Client source chỉ engine/capability/asset registry và rendering preset không chứa tuyến nội dung độc lập.

Hiện `game_region_catalogs` có region metadata, game immutable versions/placements có sẵn; chưa tìm thấy map editor/versioned map payload. Phải bổ sung Admin map authoring trước đưa đảo vào client:

- Chọn lớp/vùng, canonical background/path tile, layout preset hoặc điều chỉnh tọa độ theo node placement, hop/scroll parameters trong giới hạn safe.
- Danh sách node lấy **placements hiện hành** gồm gm_*; thêm/sửa/reorder qua Admin, đánh dấu boss rõ, prerequisite theo placement ID. Không cấp ID trùng/source-only.
- Preview map Canvas cùng runtime client: fit/scroll/close/node labels/focus/hop, locked/available/completed bằng dữ liệu mô phỏng preview không sửa tiến độ thật.
- Lưu draft immutable map revision, validate references/capability/coordinate/order; publish map và placement snapshot nhất quán. Có revision lịch sử để trace, không ghi đè revision đã published.
- Admin region `is_active` cho phép Tạo/Sửa/OCR chọn Sông sau gate mở biên tập; **khác** child unlock và khác rollout playable. Region active không tự mở đảo cho bé.
- Chặn publish nếu asset/scene/mechanic/compiler chưa released, boss thiếu pool hoặc map reference không hợp lệ. Đọc/publish không tự resurrect hidden/deleted games.

### Payload/API map đề xuất — chưa có endpoint này trong runtime hiện hành

```json
{
  "regionId": "subtraction_river",
  "gradeLevel": 1,
  "mapRevisionId": "<immutable-admin-map-revision>",
  "catalogRevisionId": "<published-placement-snapshot>",
  "source": "database",
  "publishedAt": "<timestamp>",
  "released": true,
  "backgroundAssetId": "subtraction_river_path_tile",
  "layout": {"preset": "river_bank", "referenceHeight": 1080},
  "placements": [
    {"placementId": "<id>", "levelId": "<admin-blueprint-id>", "contentVersionId": "<immutable-revision>", "order": 1, "isBoss": false}
  ]
}
```

Có thể mở rộng endpoint catalog hiện có trả map snapshot, hoặc thêm `/api/learning/region-map`; chọn một hợp đồng thống nhất khi thi công, không hai nguồn cạnh tranh. Cần trả map+placements cùng revision, full blueprint default/runtime hoặc các reference có batch resolve hữu hạn, không request một lần cho từng node. Store version/publish quyền Admin-authenticated như content hiện hành; public API chỉ published released content, draft preview dùng quyền Admin. Điều này có thể cần schema/migration/API/editor mới; chưa làm trong lượt plan, phải cập nhật README/.env.example/SETUP lúc triển khai theo rule.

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
|2/3/4/7 | subtraction/S03/S04 | Reuse compiler/UI khi đúng response/slot; container state/quantity animation cần adapt. |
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

- a,b,c là integer trong configured domain, b≤a và c≤a−b với hai bước; signed intermediate không âm. Ô missing initial/remove/result phân biệt bằng schema, không dùng b với expected result nhầm.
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
