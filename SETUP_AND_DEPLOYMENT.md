# 🛠️ Hướng Dẫn Cấu Hình: Chạy Cục Bộ (Local) & Triển Khai Vercel

> Tài liệu này được chia thành **2 PHẦN ĐỘC LẬP**:
>
> - **[PHẦN A]**: Hướng dẫn cấu hình & chạy dưới máy tính của bạn (**LOCAL**).
> - **[PHẦN B]**: Hướng dẫn cấu hình biến môi trường & deploy lên đám mây (**VERCEL**).

---

# 💻 PHẦN A: CẤU HÌNH & CHẠY DƯỚI MÁY CỤC BỘ (LOCAL)

Phần này hướng dẫn bạn cài đặt, tạo database và chạy cả 2 phân hệ Game và Web trên máy tính của bạn.

---

### Bước A1: Cài Đặt Dependencies (Monorepo)

Mở terminal tại thư mục gốc `MathElementary/`:

```bash
pnpm install
```

---

### Bước A2: Thiết Lập Database Neon Postgres Cho Local

Hệ thống sử dụng cơ sở dữ liệu **Neon Postgres** (Gói miễn phí vĩnh viễn Free Tier).

1. Truy cập [https://neon.tech](https://neon.tech) $\rightarrow$ Đăng nhập $\rightarrow$ Bấm **"Create project"**.
2. Đặt tên: `math-for-kids` $\rightarrow$ Region chọn: `ap-southeast-1 (Singapore)` $\rightarrow$ Bấm **Create Project**.
3. Sao chép chuỗi kết nối **Connection String** tại khung _Connection Details_:
   ```text
   postgres://neondb_owner:npg_xxxxxxxxxxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```

---

### Bước A3: Tạo File Biến Môi Trường (ENV) Cho Local & Hướng Dẫn Lấy Từng Key

Tạo file `apps/web/.env.local` (chỉ dùng cho phân hệ Web khi chạy ở máy bạn):

```env
# ==============================================================================
# 1. KẾT NỐI DATABASE NEON (BẮT BUỘC)
# 👉 Cách lấy: Copy Connection String tại trang dashboard https://neon.tech (đã tạo ở Bước A2)
# ==============================================================================
DATABASE_URL="postgres://neondb_owner:npg_xxxxxxxxxxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"

# ==============================================================================
# 2. KHÓA PHIÊN BẢO MẬT BETTER AUTH (BẮT BUỘC)
# 👉 Cách lấy: Chạy lệnh `openssl rand -base64 32` trong terminal để sinh ngẫu nhiên,
#    hoặc điền chuỗi bất kỳ dài từ 32 ký tự trở lên.
# ==============================================================================
BETTER_AUTH_SECRET="math_kids_secret_key_local_development_12345"

# ==============================================================================
# 3. URL MÁY CHỦ WEB LOCAL (BẮT BUỘC)
# 👉 Giữ nguyên: http://localhost:3000
# ==============================================================================
BETTER_AUTH_URL="http://localhost:3000"

# ==============================================================================
# 4. DOMAIN GAME CLIENT CHO PHÉP GỌI API CORS (BẮT BUỘC)
# 👉 Giữ nguyên: http://localhost:5174 (Cho phép Game gọi API sang Web không bị chặn)
# ==============================================================================
GAME_ORIGIN="http://localhost:5174"

# ==============================================================================
# 5. GOOGLE OAUTH CLIENT ID & SECRET (TÙY CHỌN - ĐĂNG NHẬP PHỤ HUYNH)
# 👉 Cách lấy ngay trên màn hình Google Cloud Console (APIs & Services > Credentials):
#    - CÁCH 1 (Tạo mới): Bấm nút "+ Create credentials" ở trên cùng > Chọn "OAuth client ID"
#      > Application type: "Web application" > Name: "Math for Kids"
#      > Authorized JavaScript origins: Thêm:
#        http://localhost:3000
#        http://localhost:5174
#        https://math-lands.vercel.app
#        https://admin-math-lands.vercel.app
#      > Authorized redirect URIs: Thêm:
#        http://localhost:3000/api/auth/callback/google
#        http://localhost:5174/api/auth/callback/google
#        https://math-lands.vercel.app/api/auth/callback/google
#        https://admin-math-lands.vercel.app/api/auth/callback/google
#      > Bấm "Create" > Copy "Client ID" dán vào GOOGLE_CLIENT_ID và "Client Secret" dán vào GOOGLE_CLIENT_SECRET.
#    - CÁCH 2 (Dùng Client có sẵn):
#      > Bấm biểu tượng bút chì (Edit) ở dòng Client OAuth
#      > Thêm các origins & redirect URIs như trên > Bấm Save > Copy Client ID & Secret dán vào dưới đây.
# ==============================================================================
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# ==============================================================================
# 6. GOOGLE CLOUD TEXT-TO-SPEECH (LEGACY - RUNTIME KHÔNG DÙNG)
# 👉 Cách lấy: Tại Google Cloud Console > APIs & Services > Library > Tìm "Cloud Text-to-Speech API"
#    > Bấm "ENABLE" > Vào Credentials > "+ Create credentials" > "API key" > Copy dán vào đây.
#    Default hiện tại dùng browser/Web Speech tùy thiết bị; chưa giải natural tiếng Việt + phản hồi tức thì.
# ==============================================================================
GOOGLE_CLOUD_API_KEY=""

# ==============================================================================
# 7. CLOUDFLARE R2 OBJECT STORAGE (TÙY CHỌN - NẠP ĐỀ THI OCR PHASE 2)
# 👉 Cách lấy: Tại https://dash.cloudflare.com/ > R2 Object Storage > Tạo bucket "math-kids-temp-docs"
#    > Manage R2 API Tokens > Tạo Token Object Read & Write > Copy Access Key & Secret dán vào đây.
# ==============================================================================
R2_ACCOUNT_ID=""
R2_ACCESS_KEY_ID=""
R2_SECRET_ACCESS_KEY=""
R2_BUCKET_NAME="math-kids-temp-docs"
```

> 💡 **Phân hệ Game (`apps/game`):** Mặc định khi chạy local, Game Client tự động kết nối API qua proxy nội bộ `http://localhost:3000`, **bạn không cần tạo bất kỳ file ENV nào cho game khi chạy local!**

---

### Bước A4: Chạy Migration & Nạp Dữ Liệu Mẫu

Đứng tại thư mục gốc `MathElementary/`, chạy 2 lệnh sau:

```bash
# 1. Tạo toàn bộ bảng Auth, Game, Hồ sơ học viên và Đề thi trên Neon DB:
pnpm db:migrate

# 2. Nạp sẵn 10 câu hỏi mẫu kho game, 6 chủ đề SGK Lớp 1 và đề thi thử:
pnpm db:seed:phase2
```

---

### Bước A4.1: Cấp Quyền Quản Trị Viên (Admin) Thủ Công Trên Neon Postgres

Sau khi hệ thống Web khởi chạy, bạn cần cấp quyền Quản trị viên (Admin) cho tài khoản Google của mình để truy cập được Cổng Quản Trị Sư Phạm (`/dashboard`):

1. **Đăng nhập Google lần đầu:** Mở trình duyệt vào trang `http://localhost:3000/dashboard` (hoặc domain web trên Vercel) $\rightarrow$ Bấm nút **"Đăng nhập bằng Google"** để đăng nhập bằng tài khoản Google của bạn.
2. **Mở SQL Editor trên Neon:** Truy cập [https://console.neon.tech](https://console.neon.tech) $\rightarrow$ Chọn project database của bạn $\rightarrow$ Bấm vào mục **SQL Editor** ở thanh menu bên trái.
3. **Xem tài khoản vừa đăng nhập:**
   ```sql
   SELECT id, email, name FROM "user";
   ```
4. **Gán quyền Admin vĩnh viễn:** Chạy câu lệnh sau (thay `'email-google-cua-ban@gmail.com'` bằng email tài khoản Google của bạn):
   ```sql
   INSERT INTO admin_memberships (user_id, role, mfa_enabled)
   SELECT id, 'admin', false 
   FROM "user" 
   WHERE email = 'email-google-cua-ban@gmail.com'
   ON CONFLICT (user_id) DO UPDATE SET role = 'admin';
   ```
5. **Kiểm tra và truy cập:** F5 lại trang `/dashboard`, toàn bộ giao diện Quản Trị Sư Phạm sẽ mở ra!

---

### Bước A5: Lệnh Khởi Chạy Local Cho Cả 2 Phần

Bạn có thể mở 2 tab terminal riêng biệt:

#### 🎮 Tab 1: Chạy Game Client (Bé & Gia Đình)

```bash
pnpm dev:game
```

- 👉 Mở trình duyệt truy cập: **[http://localhost:5174](http://localhost:5174)**

#### 🖥️ Tab 2: Chạy Web Server Backend & Admin CMS

```bash
pnpm dev:web
```

- 👉 Mở trình duyệt truy cập:
  - Cổng Admin Dashboard: **[http://localhost:3000/dashboard](http://localhost:3000/dashboard)**
  - Kho Game: **[http://localhost:3000/games](http://localhost:3000/games)**
  - Nạp đề thi AI OCR: **[http://localhost:3000/documents/upload](http://localhost:3000/documents/upload)**
  - Soạn & Phát đề thi: **[http://localhost:3000/exams](http://localhost:3000/exams)**
  - Cây kỹ năng SGK: **[http://localhost:3000/curriculum](http://localhost:3000/curriculum)**

---

---

# ☁️ PHẦN B: CẤU HÌNH & DEPLOY LÊN VERCEL

Phần này hướng dẫn bạn cấu hình Vercel Dashboard, gán biến môi trường (ENV) cho từng Project và deploy lên môi trường Production.

---

### Bước B1: Hiểu Kiến Trúc 2 Projects Trên Vercel

Trên cùng 1 GitHub repository `trudyan141/MathElementary`, trên Vercel được tạo thành **2 Projects độc lập**:

| Tên Project Trên Vercel    | Phân Hệ Nguồn       | Thư Mục Root | Nhiệm Vụ                                  | URL Thực Tế                                                                        |
| :------------------------- | :------------------ | :----------- | :---------------------------------------- | :--------------------------------------------------------------------------------- |
| **`math-lands`** (hoặc `math-elementary-game`) | Game Client         | `apps/game`  | Chạy file tĩnh Phaser 4.2.1 trên Edge CDN | [https://math-lands.vercel.app](https://math-lands.vercel.app) |
| **`admin-math-lands`** (hoặc `math-elementary-web`)  | Backend & Admin CMS | `apps/web`   | Chạy Next.js 14 Serverless API & DB       | [https://admin-math-lands.vercel.app](https://admin-math-lands.vercel.app)   |

---

### Bước B2: Gán Biến Môi Trường (ENV) Vào Vercel

Đăng nhập vào [https://vercel.com/dashboard](https://vercel.com/dashboard):

#### 1️⃣ Cấu hình cho Project Game (`math-lands`):

1. Bấm chọn project **`math-lands`** (hoặc `math-elementary-game`).
2. Vào **Settings** $\rightarrow$ **Environment Variables**.
3. Thêm duy nhất 1 biến môi trường:
   - **Key:** `VITE_API_BASE_URL`
   - **Value:** `https://admin-math-lands.vercel.app`
   - Tích chọn cả 3 ô: _Production_, _Preview_, _Development_.
   - Bấm **Save**.

---

#### 2️⃣ Cấu hình cho Project Web (`admin-math-lands`):

1. Bấm chọn project **`admin-math-lands`** (hoặc `math-elementary-web`).
2. Vào **Settings** $\rightarrow$ **Environment Variables**.
3. Thêm lần lượt các biến sau:

| Key (Tên biến)         | Value (Giá trị điền)                                                     | Hướng Dẫn & Ý Nghĩa                                                                                                              |
| :--------------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`         | `postgres://neondb_owner:npg_...@ep-...neon.tech/neondb?sslmode=require` | Chuỗi kết nối Neon Postgres (từ Bước A2)                                                                                         |
| `BETTER_AUTH_SECRET`   | `rQz68q...chuoi_32_ky_tu_ngau_nhien`                                     | Khóa bảo mật Better Auth (tạo bằng `openssl rand -base64 32`)                                                                    |
| `BETTER_AUTH_URL`      | `https://admin-math-lands.vercel.app`                                 | **BẮT BUỘC:** URL domain chính thức của Web Backend trên Vercel                                                                                        |
| `GAME_ORIGIN`          | `https://math-lands.vercel.app`                                | **BẮT BUỘC:** Cho phép Game Client gọi API sang Web mà không bị chặn CORS                                                        |
| `GOOGLE_CLIENT_ID`     | `xxx.apps.googleusercontent.com`                                         | (Nếu có) Khóa Google OAuth (Lấy theo hướng dẫn ở Bước A3, nhớ thêm cả `https://math-lands.vercel.app` và `https://admin-math-lands.vercel.app` vào Authorized URIs) |
| `GOOGLE_CLIENT_SECRET` | `GOCSPX-xxx`                                                             | (Nếu có) Khóa Google OAuth Secret                                                                                                |
| `GOOGLE_CLOUD_API_KEY` | `AIzaSy...`                                                              | Legacy; runtime mới không dùng Google TTS                                                                                        |
| `R2_ACCOUNT_ID`        | `xxx`                                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |
| `R2_ACCESS_KEY_ID`     | `xxx`                                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |
| `R2_SECRET_ACCESS_KEY` | `xxx`                                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |
| `R2_BUCKET_NAME`       | `math-kids-temp-docs`                                                    | (Tùy chọn) Cloudflare R2                                                                                                         |

_(Tích chọn cả 3 môi trường: Production, Preview, Development rồi bấm Save)._

---

### Bước B3: Cách Xử Lý Các Lỗi Deploy Thường Gặp Trên Vercel

#### 1️⃣ Lỗi `● Blocked` (Commit Author Authorization):

Nếu thấy bản build trên Vercel hiển thị màu đỏ `● Blocked`:

> _"The deployment was blocked because the commit author doesn’t have permission to create deployments for this project."_

👉 **Cách khắc phục vĩnh viễn (Chỉ mất 10 giây):**

1. Trên Vercel, vào project **`math-elementary-web`** (và **`math-elementary-game`**) $\rightarrow$ chọn tab **Settings** $\rightarrow$ chọn mục **Git** ở cột bên trái.
2. Cuộn xuống phần **Commit Author Authorization**, gạt công tắc chuyển sang **OFF** (Tắt).
3. Hoặc đảm bảo `git config user.email` ở máy local trùng với email tài khoản Vercel của bạn.

#### 2️⃣ Lỗi `● Error` với exit code 127: `bash: ../../scripts/ignore-build-web.sh: No such file or directory`:

Lỗi này xảy ra do trong cài đặt Vercel, ô **Ignored Build Step** đang bị gõ nhầm 2 cấp thư mục (`../../`). Vì Root Directory của Web đã là `apps/web` nên thư mục gốc của repo chỉ cách đúng 1 cấp `../`.

👉 **Cách khắc phục:**

1. Vào Vercel $\rightarrow$ Project **`math-elementary-web`** $\rightarrow$ chọn tab **Settings** $\rightarrow$ chọn mục **Git**.
2. Cuộn xuống phần **Ignored Build Step**:
   - **Cách 1 (Khuyên dùng):** Chọn chuyển về **"Default"** (hoặc xóa trống ô lệnh) $\rightarrow$ Bấm **Save**. Vercel sẽ tự động build mỗi khi push code.
   - **Cách 2:** Đổi đường dẫn thành:
     ```bash
     bash ../scripts/ignore-build-web.sh
     ```
     (Chỉ dùng 1 dấu `../`, không dùng `../../`).
3. Làm tương tự cho project **`math-elementary-game`** (nếu có dùng thì điền `bash ../scripts/ignore-build-game.sh` hoặc để `Default`).

---

### Bước B4: Cách Deploy Lên Vercel

#### Cách 1: Tự động qua Git Push (Cách chuẩn nhất)

Bất cứ khi nào bạn sửa code và push lên nhánh `main`:

```bash
git add .
git commit -m "feat: cap nhat tinh nang"
git push origin main
```

Vercel sẽ tự động bắt sự kiện và cập nhật cả 2 trang web trong vòng 30 giây.

#### Cách 2: Deploy thủ công bằng lệnh Vercel CLI (Nếu muốn đẩy trực tiếp từ máy)

- **Deploy Game Client:**

  ```bash
  cd apps/game
  pnpm build
  npx -y vercel deploy dist --prod --yes
  ```

- **Deploy Web Server:**
  ```bash
  cd apps/web
  npx -y vercel deploy --prod --yes
  ```

---

### 🌐 Bảng Tra Cứu Link Production:

- 🎮 **Game Client (Dành cho bé & cha mẹ):** [https://math-elementary-game.vercel.app](https://math-elementary-game.vercel.app)
- 🖥️ **Admin CMS & Backend API (Dành cho ban quản trị):** [https://math-elementary-web.vercel.app/dashboard](https://math-elementary-web.vercel.app/dashboard)

---

## 📜 Quy Tắc Duy Trì Cấu Hình (Mandatory Maintenance Rule)

> ⚠️ **BẮT BUỘC ĐỐI VỚI MỌI DEVELOPER VÀ AI AGENT:**
> Bất kỳ khi nào phát triển tính năng mới có thêm cấu hình ENV mới, hoặc khi có thay đổi/xóa/sửa bất kỳ biến môi trường nào, **BẮT BUỘC PHẢI ĐỒNG BỘ VÀ CẬP NHẬT TRỰC TIẾP VÀO FILE NÀY (`SETUP_AND_DEPLOYMENT.md`), FILE `.env.example` VÀ `README.md`** ngay trong lượt thao tác đó.
> Mỗi biến mới phải ghi chú rõ: Ý nghĩa, cách lấy key (bấm nút nào trên giao diện dịch vụ), mẫu giá trị cho Local và mẫu giá trị cho Vercel.

## Cập nhật build/performance — 01/10/2026

- `pnpm install` lấy TanStack Query v5 (Admin runtime), Sharp0.33.5 (build game), PGlite0.3.14 (tests in-memory). Native Sharp cần Node≥18.17 hoặc Node20+. Không cần DB thật để chạy `pnpm check:performance`.
- `pnpm build:game` xuất lossless derivatives hash URL, pixel/alpha/dimension verification, `performance-assets.json`, ICO16/32/48, PNG180/192/512 và manifest. Không sửa PNG canonical. Encode cache ở `apps/game/node_modules/.cache/lossless-assets-v1`; xóa cache chỉ khiến build encode lại.
- Originals vẫn được copy vào dist để giữ backward compatibility; disk artifact lớn hơn, runtime chỉ yêu cầu derivative được chọn. Không dùng tổng dist size làm bytes cold load.
- `apps/game/vercel.json` immutable chỉ hashed media/JS; shell/SW/manifest/favicon revalidate. SW giữ engine/art giữa app updates, migrate art đã dùng khi hash đổi, không cache API/private responses. Không thêm skipWaiting; tab cũ giữ worker cũ đến lifecycle activation chuẩn.
- Kiểm tra bằng `pnpm typecheck`, `pnpm build:game`, `pnpm build:web`, `pnpm check:phase1`, `pnpm check:performance`. Offline tests cần build game trước. Game preview production: `pnpm --filter @math-for-kids/game preview`; Founder tự mở browser theo quy tắc dự án.
- Thêm `?perf=1` để bật local diagnostics; console `window.mathKidsPerformance.snapshot()` trả median/p95 interval600frames, texture byte estimate và root objects/active scene. Không đo GPU RAM, không gửi telemetry, không chứa dữ liệu hồ sơ; reload bỏ perf param sẽ tắt.
- Icons tái sử dụng canonical Nene; social title/description/theme đồng bộ. Canonical/absolute OG URL và thumbnail social hoàn chỉnh cần domain/art được Founder xác nhận, chưa khai domain giả. Backend/Admin metadata noindex/nofollow.
- [Báo cáo kết quả và manual QA](docs/phases/phase-02-admin-platform/performance-implementation-report.md). Chưa push/deploy/migrate DB trong task này.

## API/auth release fixes — 01/10/2026

- Mọi request game dùng `VITE_API_BASE_URL` khi có; bỏ trống dùng `/api/*` proxy cùng origin (Vite local hoặc Vercel game rewrite). Không có backend URL mặc định trong client helper. Không thêm ENV mới và không đọc/sửa file ENV trong lượt này.
- `GAME_ORIGIN` trên backend chứa các origin game chính xác, phân cách dấu phẩy; cấu hình preview origin cụ thể nếu cần. API chỉ reflect origin đã chấp nhận, credentials=true; không whitelist mọi domain có tên math trên Vercel. Auth dùng cùng whitelist.
- Production cookie HttpOnly/Secure/SameSite=None cho HTTPS; direct cross-site API vẫn phụ thuộc chính sách cookie trình duyệt. Founder kiểm tra Google login/session thật trên domain deploy; proxy cùng origin hiện có giúp tránh direct cross-site transport khi client không đặt API base.
- Health kiểm tra DB theo request và trả 503 nếu thiếu auth/DB hoặc DB lỗi; private API dynamic/no-store. Không in credentials hoặc raw DB errors.
- `pnpm check:exam-security` chạy toàn schema trên PostgreSQL in-memory, kiểm tra quyền/reward/FK cleanup/CORS, không cần ENV và không sửa DB thật. Cùng chạy typecheck, build Game/Web, check:phase1 và check:performance. Dừng Next dev trước build cùng `.next`, restart sau build để tránh chunk lỗi.
- Phase 2.4 chưa có gameplay adapter/run ingestion: đề bị chặn và completion thiếu proof trả 409. Production test Phase 1/Admin không đồng nghĩa nghiệm thu full exam flow; xem report và package 2.4.

### Kiểm tra bản sửa chuyển view — 01/10/2026

Chạy `pnpm --filter @math-for-kids/game typecheck`, `pnpm check:performance`, `pnpm check:phase1` và `pnpm build:game`. Bản sửa giữ khung hình Canvas khi scene kế tiếp preload, và giữ nền map cũ tới khi view mới hiện đầy đủ; không cần key hoặc cấu hình ENV mới ở local/Vercel. Sau khi Founder duyệt và phát hành bằng quy trình hiện có, manual test production/preview: landing → đăng nhập/guest → chọn bé → map overview ↔ forest path → tủ đồ/sổ nhật ký/gameplay → quay lại; thử cold/warm cache, mạng chậm, lỗi ảnh/retry, resize và reduced-motion. Khung hình cũ có thể đứng yên trong lúc tải thật nhưng không hiện màu clear của Canvas; màn retry vẫn phải thao tác được. Service worker cập nhật theo lifecycle hiện có, không force activate.

### Cập nhật Mobile Fullscreen Ẩn URL Bar — 01/10/2026

- **Mobile Client:** Tích hợp `mobileFullscreen.ts` tự động yêu cầu Fullscreen API (kèm thuộc tính `navigationUI: 'hide'`) và xử lý cuộn thu gọn thanh URL trên điện thoại / máy tính bảng (iOS Safari, Android Chrome...) ngay từ cử chỉ chạm đầu tiên (`touchstart`, `pointerdown`).
- **Desktop Client:** Hoàn toàn bỏ qua, giữ nguyên hiển thị cửa sổ chuẩn của trình duyệt máy tính, không ép toàn màn hình.
- **Không yêu cầu biến ENV:** Tính năng hoạt động hoàn toàn ở tầng Client runtime của Game, không yêu cầu thêm biến môi trường mới nào.

<a id="vietnamese-voice-worker"></a>

## Audio mặc định browser — quyết định Founder 02/10/2026

Dùng Web Speech/giọng có sẵn của browser/thiết bị để ưu tiên phản hồi ngay, không chờ cloud synth trên đường phát. Giọng/khả năng đọc phụ thuộc browser/OS và quyền phát; không bảo đảm natural, offline, 0ms hoặc cùng giọng mọi máy. Nếu không phát được, giữ visual help/feedback hiện có.

**Vấn đề chưa giải:** [AUDIO-001 — natural tiếng Việt + phản hồi tức thì](docs/phases/phase-02-admin-platform/open-issues.md#audio-001), trạng thái OPEN. Các thử nghiệm VieNeu/Edge/cache trước đây không chứng minh đáp ứng cả hai yêu cầu trên thiết bị mục tiêu.

### Trang Admin `/settings/voice`

Trang đã có UI tạm, tiếp tục được restyle theo [plan Admin UI cuối](docs/phases/phase-02-admin-platform/admin-ui-redesign-plan.md). Bỏ claim 0ms/miễn phí vĩnh viễn, hiển thị active revision/provider thật từ API, giữ preview/draft/history và ghi limitation của thao tác chưa hỗ trợ. Nghe browser ở máy Admin không bảo đảm giọng trên máy bé; không tự publish hoặc bật Edge khi redesign.

### Local và Vercel

- Source default đã có Edge OFF (`secondary.enabled=false`), browser ON. Config đã publish trong DB hoặc last-known-good ở game có thể override; chỉ Founder kiểm active policy khi manual QA, không đọc ENV/DB để giả định cấu hình trong lượt docs này.
- Chưa thay runtime, ENV, credentials hoặc deployment trong lượt cập nhật plan. Không có biến mới và không mở/sửa `.env.example` theo Rule13.
- Không cần thêm TTS key cho browser default. OAuth/Neon và cấu hình vận hành Admin hiện có vẫn theo hướng dẫn tương ứng; không xóa biến/worker hay tuyên bố production tự sẵn sàng.
- Founder manual kiểm trên browser/thiết bị mục tiêu, mute/gesture unlock, câu mới/rapid count/pause/scene change; agent không tự mở browser.
