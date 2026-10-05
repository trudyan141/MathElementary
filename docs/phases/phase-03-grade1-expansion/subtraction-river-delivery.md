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

### Payload/API map bản đề xuất lịch sử — endpoint đã được bổ sung ở checkpoint cuối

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

**Đã chọn endpoint `/api/learning/region-map`** cho map+placements; contract triển khai tại `packages/shared-types/src/region-map-snapshot.ts`, trạng thái/gate ở checkpoint cuối. Payload phía trên giữ lịch sử đề xuất, không phải shape API hiện hành. Cần trả map+placements cùng revision, full blueprint default/runtime hoặc các reference có batch resolve hữu hạn, không request một lần cho từng node. Store version/publish quyền Admin-authenticated như content hiện hành; public API chỉ published released content, draft preview dùng quyền Admin. Điều này có thể cần schema/migration/API/editor mới; chưa làm trong lượt plan, phải cập nhật README/.env.example/SETUP lúc triển khai theo rule.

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

## Bắt đầu triển khai G1/G2 —05/10/2026

Đã có shared `region-map.ts`, draft store/API, Admin page/form và schema additive; không gọi là map published/client integration. [Phase README](README.md#sông-phép-trừ--đã-bắt-đầu-gói-admin-map05102026) giữ trạng thái/evidence/gate hiện tại. API GET shell401 là kiểm phân quyền, chưa DB draft live. Chưa migrate/publish/source catalog/thi công gameplay. `pnpm check:region-map-authoring` + Web typecheck + gallery PASS. Mockup path v1 rejected-by-Founder05/10/2026: không theo hai background runtime Rừng/Cộng; dựng lại sau khi xem các tham chiếu trong art/audio; tiếp theo dựng lại background-only concept theo hai nền runtime (không header/title, sao/sồi thưởng, node hoặc nhân vật), rồi generate tile độc lập sau review, không crop ảnh mockup. Giữ15 game Cộng source database hiện hành.

### Concept Sông cập nhật — sông lớn và cầu ngang, Founder05/10/2026

Cảnh chính là con sông lớn; cây cầu chạy ngang phần dưới thay lối đất men bờ. Runtime đặt node trên mặt cầu và cho avatar/Nene di chuyển trên đó, dùng nguyên component node/bảng tên/hit area chuẩn. Mặt cầu phải đủ khoảng trống cho bảng dưới node và chân actor; lan can/trụ không che chúng. Cầu tiếp tục qua hai mép tile, nhịp ván/trụ/lan can và nước nối seamless, không bake hai đầu cầu, node hay nhân vật. Kiểm layout/hop theo mặt cầu bằng Admin preview trước publish; không ép dùng nhịp cao độ draft cũ nếu làm node nằm ngoài cầu. Thay đổi chỉ ở map path, không đổi ba background gameplay gần,15 trạm, kiến thức, mini game hoặc luật mở đảo. Đây là concept theo góp ý; ảnh mới/trạng thái review ghi ở checkpoint background cầu ngang phía dưới, chưa texture runtime/Canvas nghiệm thu.

## Checkpoint background cầu ngang —05/10/2026

Đã tạo [concept background v3](mockups/p3-sr-bridge-background-v3.png) và [sidecar exact prompt/provenance/inspection](mockups/p3-sr-bridge-background-v3.prompt.md). V2 lấy đúng hai background runtime Rừng/Cộng làm references; v3 chỉ chỉnh mặt cầu rộng hơn để chừa vùng node/bảng/actor. PNG2079×756 được copy nguyên từ built-in image_gen. Agent đã xem ảnh: sông lớn/cầu ngang, không header/title/sao/sồi thưởng/node/nhân vật; không có lan can trước che mặt cầu. **Founder-concept-approved05/10/2026**. Runtime tile candidates và Canvas preview đã triển khai ở checkpoint tiếp theo; native seam/art runtime/published map vẫn chưa nghiệm thu. Seam hai mép/3 chu kỳ, mobile và node fit còn pending. Không lấy concept làm runtime texture. V1 bị loại giữ lịch sử; v2 là intermediate, v3 là concept đã được Founder duyệt. Bước tiếp hiện hành: repair runtime tile/seam/canonical → Founder manual preview chung Admin/client → publish revision map/placement, snapshot+API → manual map QA → màn1. Giữ Admin source-of-truth và15 trạm.

## Triển khai tiếp sau Founder duyệt V3 —05/10/2026

**V3 concept đã được Founder duyệt** (“V3 hợp ý tao”), không hỏi duyệt lại concept. Đã generate riêng hai tile runtime candidates; không copy/crop concept làm texture. V1/v2 vẫn chưa đạt native seam: mean RGB mép11.6706/11.5225,max191/122, yêu cầu0; `pnpm check:region-map-art` hiện trả failure đúng gate. Sidecars/manifest giữ revision/provenance/evidence, không đánh dấu art-approved. Không dùng preview phản chiếu để tuyên bố native tile seamless.

Source đã có Admin **Canvas preview bản đồ** tại `/curriculum/maps/subtraction_river`, iframe Game `/map-preview.html`: dùng Phaser Canvas, component node/foot-anchor tách từ WorldMapScene dùng chung, giữ thứ tự/node/bảng/font/hitarea hiện hành. Nhân vật mẫu chọn Bo/Miu/Dino; đây là Admin fixture, không ghi child/reward/progression. Placements lấy đúng query Admin; danh sách rỗng chỉ hiện cầu, không tạo15game giả hoặc fallback Rừng/Cộng. Kéo ngang/wheel, focus trạm, pool3 background panels giữ tỉ lệ + culling; có chọn tile candidate v1/v2, lặp nguyên tile kiểm seam và phản chiếu để so sánh. Preview dừng/khởi động theo session+origin+request epoch, lỗi asset/timeout hữu hạn và nút mở lại. Chưa publish/client island consumer/unlock.

Default form cho **bản nháp mới** đổi assetId `subtraction_river_path_tile_v1`, cao độ650/660/650/640 để nằm trong mặt cầu; không ghi đè draft DB đã lưu, không tự sửa game/placement hoặc15 trạm Cộng. Form nhập sai cao độ dừng preview và báo lỗi. Lưu draft vẫn phải qua phiên Admin và optimistic revision; chưa gọi POST live do không có phiên Admin trong shell.

Game/Web typecheck, `check:region-map-authoring`, `check:template-gallery`, `check:addition-village` PASS. Kiểm Cộng này bao gồm baseline source12/historical/replay; API local thực vẫn15 source database. HTTP local `/map-preview.html` và PNG trả200, map Admin API401 đúng phân quyền. Không browser/capture hoặc ENV/git/deploy. Game production build PASS, có entry map-preview.html; celebration regression PASS. Gallery fingerprint đã invalidate do source/art đổi; actual stored images cần backend batch/repair theo contract, chưa chụp/upload hay duyệt ảnh.

**Còn lại ở gate map:** sửa native seam bằng image_gen và kiểm lại; Founder manual Canvas/3chu kỳ/mobile/node-fit tại Admin. Sau map đạt mới nối publish/public snapshot/client region/unlock và các màn, không tuyên bố đã phát hành Sông/15 trạm chỉ từ source preview.

## Snapshot API/cache chuẩn bị rollout —05/10/2026

Tiếp theo request “tiếp plan đi tới đâu rồi”, đã thêm **GET `/api/learning/region-map?regionId=subtraction_river`** và service đọc published map pointer + placements published trong cùng transaction `REPEATABLE READ READ ONLY`. GET không provision schema/seed/activate/publish; fingerprint catalog hash theo region/lớp/map revision và toàn payload hiện hành. Chỉ đọc `published_revision_id`, không dùng draft; hidden/deleted bị lọc, thành công rỗng vẫn là nguồn chuẩn. Asset native seam và runtime release capability đều phải đạt; Sông hiện `released:false,map:null,levels:[]`, không tự mở đảo vì vùng Admin active. HTTP/error DB khác với empty success; không trả source seeds khi lỗi.

Shared snapshot contract giữ lớp/vùng/map revision/placement ID/contentVersionId/thứ tự/boss, payload/campaign/prerequisite và provenance `source:database`. Client `RegionMapSnapshotClient` đã có source: memory/local snapshot30s, kiểm expiry/provenance/identity, dedupe theo vùng, timeout8s kể cả fetch không chịu abort, fresh empty/unreleased thay snapshot cũ; scene guard và clear epoch chặn callback/request cũ. Lỗi/malformed response không ghi đè cache hợp lệ; cache quá hạn không được fallback vô hạn. **Service chưa nối vào WorldMapScene/overview/gameApi gameplay**, để giữ đảo đóng cho đến art/content/manual gate. Public API không thay luật progression/quyền cha mẹ.

`pnpm check:region-map-snapshot` PASS gồm mock DB/network, actual8s timeout/abort, stable fingerprint, read-only transactions, published-vs-draft, capability/seam/active gates, empty replacement, malformed/TTL/dedupe/scene-shutdown/clear. Game/Web typecheck và `pnpm check:template-gallery` PASS. HTTP local/map/counter evidence ghi ở phase README; chưa POST Admin/publish/ghi DB, không browser/ENV/git/deploy. Không schema/migration/env/key mới. Source shared-types làm gallery fingerprint invalidate; actual batch/image QA còn pending theo contract.

**Tình trạng đảo:** đã có Admin authoring + Canvas preview và backend snapshot/cache nền tảng; chưa có publish thao tác map, chưa có map client playable, chưa tạo15game trong DB/chưa có ba mechanic mới. Hai tile native seam vẫn fail. Kế tiếp hoàn thiện tile/seam và Founder manual map QA → publish contract/client consumer/progression → tạo từng game trong Admin, preview/publish và client chơi đúng revision; không đi qua gate bằng source catalog riêng.

**HTTP evidence05/10/2026:** GET local `/api/learning/region-map?regionId=subtraction_river` trả200,`source:database,released:false,map:null,levels:[]`, fingerprint64 ký tự; vùng sai trả400. GET catalog Cộng vẫn source database15 levels. Đây là kiểm read-only API thật, không chứng minh published-map/nonempty branch DB thật; các branch publish/capability/seam trong check vẫn mocked.

## Sông — lưu/publish map Admin đã có source,05/10/2026

Đã bổ sung nút **Xuất bản revision map** và `/api/admin/region-maps/subtraction_river/publish`. Server kiểm bản nháp đã lưu, vùng active, runtime/native seam, đủ15 trạm ở lần ra mắt, đúng một boss cuối tuyến, compiler, prerequisite chỉ trỏ về trạm trước, node/bảng tên nằm trên cầu. Manual QA là xác nhận chủ động trên UI; thay form/revision/catalog sẽ bỏ xác nhận. Publish transaction SERIALIZABLE chỉ chuyển published map pointer; compare cả draft/published head và fingerprint placements/game revision, conflict409; không tạo/publish game, reorder, mở vùng hoặc sửa child unlock.

**Chưa publish DB thật/chưa rollout:** runtime capability vẫn false, cả ba tile candidate chưa đạt native seam. Candidate runtime v3 (khác concept V3 đã duyệt) có mean8.4493/max182; preview chọn v1/v2/v3, tất cả nativeSeamReady=false. Không kéo dãn background; không coi mirror preview là seam đạt. API client vẫn released:false/map:null/levels:[]; cache service đã chuẩn bị nhưng chưa nối WorldMapScene. Sông15 game/ba mechanic mới chưa triển khai. Founder Canvas/mobile/gallery manual QA pending.

Checks: `pnpm check:region-map-publication`, authoring/snapshot/gallery, Game/Web typecheck PASS (DB/network mocked; timeout thật). `pnpm check:region-map-art` FAIL đúng gate native seamless. Không browser/ENV read/git/deploy hoặc POST có phiên Admin. Các checkpoint phía dưới là lịch sử, phần chưa có publish ở gói đầu đã được thay bằng source hiện hành này. Gate tiếp theo: hoàn thiện tile seamless và nghiệm thu Canvas map, rồi từng màn/Admin game theo plan đã duyệt.


Evidence HTTP local cuối gói publish: GET region-map Sông200 source database/releasedfalse/mapnull/levels0; catalog Cộng200 database15; POST map publish không session401 (không ghi). Game production build PASS, có entry map-preview; cảnh báo chunk size hiện hữu. Không browser test hoặc dữ liệu auth/ENV.

## Sông — preview tiến độ/khung thiết bị và tile v4,05/10/2026

Admin map preview thêm **Tiến độ mô phỏng** đầu/giữa/hoàn thành tuyến; glow/dấu hoàn thành/khóa theo mô phỏng riêng, không nhầm lifecycle published với tiến độ thật. Trạm hidden/draft không bị mô phỏng completed/current; không có placement thì không thêm game hay actor giả. Hero mẫu/Nene vẫn cùng canonical foot-anchor, chỉ một cặp tại trạm focus. Thêm khung16:9/4:3/19.5:9/9:16 để kiểm Phaser FIT và nút **Tới mép nối tiếp theo** căn mép tile giữa Canvas, session/version/origin guard giống preview hiện hành. Đây là công cụ manual QA, chưa thay kiểm thiết bị thật và không ghi thưởng/child state.

Runtime candidate v4 giữ cảnh giữa, đơn giản hóa mép bằng image_gen; copy nguyên PNG và lưu sidecar/manifest. Native mean6.1129/max217 vẫn fail, registry false và publish gate giữ đóng. Bốn candidate chưa đạt; không dùng mirror để bỏ qua. Đã hỏi Founder cho phép script nối mép chỉ trên runtime tile AI (không mockup); cần câu trả lời trước khi sửa pixel bằng script. Concept V3 đã duyệt giữ nguyên. Map/content Sông chưa publish, chưa nối client gameplay,15game còn chưa triển khai. Next: sửa seam theo cách được phép → Founder kiểm map Canvas → từng màn Admin/game theo plan.


05/10/2026 preview checks: Game/Web typecheck, Game production build, check:region-map-authoring (simulation states/hidden guards), check:region-map-publication và check:template-gallery PASS; DB/mock contract khác với actual Founder Canvas/device/gallery QA pending. Native seam v4 FAIL; chưa sửa pixel bằng script hoặc publish DB.

## Sông — tile v5 đã đạt native seamless,05/10/2026

Founder đã cho phép script nối mép: **“cho phep làm di”**. Đã tạo runtime PNG v5 riêng từ runtime v4 bằng `scripts/repair-river-tile-seam.py`, chỉ sửa128px mép phải,1951 cột/93,84% giữ nguyên pixel; source hash không đổi. Không dùng mockup pixel, không flip panel runtime. `pnpm check:region-map-art` mặc định kiểm v5: **mean0/max0/nativeEdgesIdentical=true**. Candidate v1–v4 giữ nguyên file/status fail và vẫn audit được qua file args. Agent đã xem full tile và [ảnh nối native](reports/subtraction-river-native-seam-v5.png); đây là art diagnostic, không Canvas/gameplay/gallery evidence.

Registry thêm `subtraction_river_path_tile_v5` nativeSeamReady=true; form draft mới đề nghị v5, saved Admin draft/revision không tự đổi. Admin chọn **Tile v5 — mép khớp**, kiểm **Lặp nguyên tile** và **Tới mép nối tiếp theo**, sau đó node/bảng tên/hero/Nene qua mô phỏng tiến độ và resize. Notice phân biệt pixel gate đạt với Founder manual QA còn pending. Client render vẫn pool3/culling/proportional scale.

**Chưa publish/mở Sông:** runtime release capability=false,15 game Sông chưa tạo/publish, client WorldMap consumer chưa nối. Không authenticated DB save/publish, region activation, migration, browser test, git hoặc deploy. Quyền nối mép không thay nghiệm thu Canvas/mobile/gallery. Gate tiếp theo là Founder kiểm map Canvas trước triển khai màn1; plan15 trạm/ba mini game mới/extension/domain trong10→20 giữ nguyên. Các đoạn “chờ cho phép script” phía dưới là lịch sử trước phản hồi này.


Verification v5,05/10/2026: seam manifest SHA256 + RGB edges0 PASS; script rerun identical output/source unchanged PASS; Game/Web typecheck, Game production build, authoring/publication/snapshot/gallery checks PASS. HTTP local asset v5=200 image/png; public Sông=200/database/releasedfalse/0levels; Cộng=200/database/15levels. DB/network checks mocked; actual Canvas/mobile/gallery Founder QA pending. Không authenticated save/publish hoặc mở Sông.
