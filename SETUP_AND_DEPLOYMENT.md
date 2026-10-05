# 🛠️ Hướng Dẫn Cấu Hình: Chạy Cục Bộ (Local) & Triển Khai Vercel

Boss Rừng/Làng tiếp tục phiên đã lưu: yêu cầu tạo câu trong lifecycle `create()` chờ sự kiện Phaser `create` (scene đã RUNNING), có hủy khi shutdown hoặc thay yêu cầu. Kiểm tra hồi quy offline bằng `node scripts/check-boss-continuation.cjs`; sau triển khai Game, kiểm thủ công trên iPhone việc chuyển vòng và tắt/mở lại boss. Chi tiết tại [nhật ký](docs/CHANGELOG.md#boss-grey-screen-2026-10-06).

[Nhật ký dự án duy nhất](docs/CHANGELOG.md) · [Quy tắc tài liệu](docs/documentation-policy.md)
# 💻 PHẦN A: CẤU HÌNH & CHẠY DƯỚI MÁY CỤC BỘ (LOCAL)

Phần này hướng dẫn bạn cài đặt, tạo database và chạy cả 2 phân hệ Game và Web trên máy tính của bạn.

**Chuyển lượt Boss Rừng:** Scene điều phối dùng catalog đã lưu trong boss context khi chuyển giữa các vòng; lượt vào boss mới hiện nền rừng kèm thông báo chuẩn bị trong lúc catalog được tải. Bộ chỉnh vị trí số lượt và bảng gỗ nằm trong Game Client. Không cần thêm ENV hay cấu hình triển khai. Founder kiểm tra giao diện thủ công sau khi chạy game local.

**Đọc hướng dẫn trong game:** Mỗi câu hỏi đọc lời hướng dẫn tiếng Việt ngay khi xuất hiện để bé Lớp 1 chưa biết chữ vẫn chơi được. Âm thanh dùng cấu hình giọng đọc hiện có trên thiết bị; không cần thêm biến môi trường, API key hay thiết lập Vercel.

Ở bài đếm hình 03Q, vị trí ba lựa chọn số được xáo lại theo từng câu. Game thường chuyển đáp án đúng sang vị trí khác câu trước; đôi lúc đáp án có thể ở lại cùng vị trí hai câu liên tiếp. Cơ chế này không cần cấu hình thêm.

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
# 7. CLOUDFLARE R2 OBJECT STORAGE (NẠP TÀI LIỆU & ĐỀ THI OCR PHASE 2)
# 👉 Cách lấy: Tại https://dash.cloudflare.com/ > R2 Object Storage > Tạo bucket "math-kids-temp-docs"
#    > Manage R2 API Tokens > Tạo Token Object Read & Write > Copy Access Key & Secret dán vào đây.
# ==============================================================================
R2_ACCOUNT_ID=""
R2_ACCESS_KEY_ID=""
R2_SECRET_ACCESS_KEY=""
R2_BUCKET_NAME="math-kids-temp-docs"

# ==============================================================================
# 8. GOOGLE GEMINI AI OCR (BÓC TÁCH CÂU HỎI TỪ ĐỀ THI PDF/DOCX/ẢNH)
# 👉 Cách lấy: Tại https://aistudio.google.com/ > Get API key > Tạo API Key miễn phí.
#    💡 MỚI: Admin có thể nhập và lưu trực tiếp API Key vào Database ngay trên giao diện Web (/documents),
#    không bắt buộc phải khai báo biến ENV hay khởi động lại máy chủ!
#    Biến ENV dưới đây đóng vai trò giá trị fallback dự phòng khi chưa cấu hình trong DB.
#    Model khuyến nghị: "gemini-3.5-flash-lite" (mặc định), "gemini-2.5-flash", hoặc "gemini-3.8-flash".
# ==============================================================================
GEMINI_API_KEY=""
GEMINI_OCR_MODEL="gemini-3.5-flash-lite"
```

> ⚠️ **BẮT BUỘC CẤU HÌNH CORS CHO CLOUDFLARE R2 BUCKET (TRÁNH LỖI "Failed to fetch"):**
> Khi trình duyệt Web (`http://localhost:3000` hoặc domain Vercel) tải trực tiếp file PDF/Ảnh lên R2, trình duyệt sẽ gửi preflight request (`OPTIONS`). Nếu Bucket chưa bật CORS, trình duyệt sẽ chặn kết nối và báo lỗi `TypeError: Failed to fetch`.
>
> **👉 Cách cấu hình CORS trong 30 giây:**
> 1. Truy cập [Cloudflare Dashboard](https://dash.cloudflare.com/) > chọn **R2 Object Storage** > bấm vào bucket `math-kids-temp-docs`.
> 2. Chọn tab **Settings** > cuộn xuống mục **CORS Policy** > bấm **Add CORS Policy**.
> 3. Dán đoạn JSON sau vào:
>    ```json
>    [
>      {
>        "AllowedOrigins": [
>          "http://localhost:3000",
>          "http://localhost:5174",
>          "https://admin-math-lands.vercel.app",
>          "https://math-lands.vercel.app"
>        ],
>        "AllowedMethods": [
>          "GET",
>          "PUT",
>          "HEAD"
>        ],
>        "AllowedHeaders": [
>          "*"
>        ],
>        "ExposeHeaders": [
>          "ETag"
>        ],
>        "MaxAgeSeconds": 3600
>      }
>    ]
>    ```
> 4. Bấm **Save**. Cấu hình sẽ có hiệu lực ngay lập tức!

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

#### 🤖 Tab 3: Chạy Worker OCR Xử Lý Đề Thi (Tùy chọn - Khi nạp file thật)

```bash
pnpm --filter @math-for-kids/web worker:documents
```

- 👉 Tiến trình worker này sẽ lắng nghe hàng đợi `admin_job_outbox`, tự động đọc tệp từ Cloudflare R2, gửi qua Gemini AI OCR bóc tách câu hỏi, **tự động ánh xạ ngữ nghĩa (AI Auto-Mapping) vào mini-game tối ưu từ Game Catalog, kiểm định tính hợp lệ toán học (Deterministic Validation), và tự động duyệt thẳng (Auto-Pass) các câu hợp lệ thành blueprint vào Kho Game (`approved`)**. Các câu chưa ánh xạ được hoặc có cảnh báo sẽ ở trạng thái `pending` (hiển thị màu Đỏ cảnh báo nổi bật trên giao diện review) để Admin rà soát hoặc dùng nút **"Duyệt tất cả câu hợp lệ" (Batch Approve)** 1-chạm.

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
> Khi cấu hình ENV thay đổi, đồng bộ hướng dẫn ở README/SETUP và biến/note tương ứng trong `.env.example`. Khi chỉ đổi feature/script, chỉ sửa hướng dẫn hiện hành; tiến độ/checks/QA ghi tại `docs/CHANGELOG.md`, không append log vào các hướng dẫn hoặc ENV template.
> Mỗi biến mới phải ghi chú rõ: Ý nghĩa, cách lấy key (bấm nút nào trên giao diện dịch vụ), mẫu giá trị cho Local và mẫu giá trị cho Vercel.

<a id="vietnamese-voice-worker"></a>

## Audio mặc định browser

Dùng Web Speech/giọng có sẵn của browser/thiết bị để ưu tiên phản hồi ngay, không chờ cloud synth trên đường phát. Giọng/khả năng đọc phụ thuộc browser/OS và quyền phát; không bảo đảm natural, offline, 0ms hoặc cùng giọng mọi máy. Nếu không phát được, giữ visual help/feedback hiện có.

**Vấn đề chưa giải:** [AUDIO-001 — natural tiếng Việt + phản hồi tức thì](docs/phases/phase-02-admin-platform/open-issues.md#audio-001), trạng thái OPEN. Các thử nghiệm VieNeu/Edge/cache trước đây không chứng minh đáp ứng cả hai yêu cầu trên thiết bị mục tiêu.

### Trang Admin `/settings/voice`

Trang đã được restyle theo [plan Admin UI cuối](docs/phases/phase-02-admin-platform/admin-ui-redesign-plan.md). Bỏ claim 0ms/miễn phí vĩnh viễn, hiển thị active revision/provider thật từ API, giữ preview/draft/history và ghi limitation của thao tác chưa hỗ trợ. Nghe browser ở máy Admin không bảo đảm giọng trên máy bé; không tự publish hoặc bật Edge khi redesign.

### Local và Vercel

- Source default đã có Edge OFF (`secondary.enabled=false`), browser ON. Config đã publish trong DB hoặc last-known-good ở game có thể override; chỉ Founder kiểm active policy khi manual QA, không đọc ENV/DB để giả định cấu hình trong lượt docs này.
- Không cần thêm TTS key cho browser default. OAuth/Neon và cấu hình vận hành Admin hiện có vẫn theo hướng dẫn tương ứng; không xóa biến/worker hay tuyên bố production tự sẵn sàng.
- Founder manual kiểm trên browser/thiết bị mục tiêu, mute/gesture unlock, câu mới/rapid count/pause/scene change; agent không tự mở browser.

## Google Analytics for the Phaser Game client

1. In Google Analytics open **Admin → Data streams → Web stream details** and copy the **Measurement ID** (`G-...`). It is a public client identifier, not a secret.
2. For local Game builds, add `VITE_GA_MEASUREMENT_ID=G-...` to the Game's Vite environment configuration (for example, `apps/game/.env.local`). Restart Vite after changing it. The repository's `.env.example` contains the variable name without a real ID.
3. In Vercel, add `VITE_GA_MEASUREMENT_ID` to the **Game frontend project** for the desired environments, then redeploy that project so Vite embeds it in the static build. Do not add it to the Web/server project.
4. The Game sends one `game_visit` event automatically when the app launches. No screen/gameplay events are sent.

The Game sends only `game_visit` on app launch. It does not send screen IDs, child names, profile IDs, answers, level IDs, or URL query strings; Google Signals and ad personalization are disabled. Google Analytics may still collect its standard browser/device technical signals, so disclose both the visit counter and technical data in the public privacy notice before production use. Preview sandboxes do not send analytics.



## Chạy Admin map preview và kiểm tài liệu

Chạy Web/Game bằng scripts hiện có và cùng source; đăng nhập Admin rồi mở `/curriculum/maps/subtraction_river`. Chọn canonical tile, dùng Lặp nguyên tile/Tới mép nối, mô phỏng tiến độ và khung FIT để kiểm layout. Lưu draft tạo revision mới; publish chỉ khi mọi gate server và manual QA đạt. Không seed lại game đảo khác để cập nhật map. Dùng Google/Better Auth/Neon/Game origin đã được cấu hình theo các mục trên.

Khi sửa docs/rules, chạy `pnpm check:docs-log-policy`. Kết quả test và lịch sử triển khai chỉ ghi tại [nhật ký](docs/CHANGELOG.md); file này giữ hướng dẫn vận hành hiện hành.

`pnpm check:addition-village` kiểm prerequisite S02 của trạm đầu Sông: phép trừ trong 10, parity compiler server/preview, nhảy lùi, kết quả 0, giữ đáp án khi sai và feedback thường/giảm chuyển động. Trong editor map Sông, dùng **Mở Sông để biên soạn game** bằng quyền author để cho phép chọn vùng trong Tạo/Sửa/OCR; thao tác này chỉ cập nhật metadata biên soạn. Khi tạo S02, đặt **Số lớn nhất trên đường đá** =10 cho chặng nhập môn; trường `operandMax` giới hạn số đầu và số bước khi sinh đề, payload cũ thiếu trường giữ miền20. Game và map vẫn cần preview/xuất bản/gate release riêng theo [hợp đồng Sông](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md).

## Công cụ tra cứu và kiểm tài liệu

Chạy từ root với Node theo engines và pnpm đã cài: `pnpm docs:log -- --feature documentation` hoặc `--id sr_001`. Dùng `--limit 3 --max-lines 60` giới hạn kết quả/đoạn; `--metadata` chỉ xem metadata; `--history` mở snapshot lịch sử, `--since YYYY-MM-DD` lọc ngày. Open task/active decision liên quan vẫn được xét ngoài limit/ngày. Legacy date/status chưa xác minh phải kiểm owner. Index là cache được ignore, không lưu trong Git. Query hoặc `pnpm check:docs` tự sinh lại khi thiếu/lỗi thời/hỏng; clean checkout CI và chuyển nhánh không cần lệnh rebuild riêng. Sau merge nội dung CHANGELOG, chạy `pnpm check:docs`; không merge JSON index. `pnpm docs:log -- --check` là kiểm nghiêm không rebuild, `--build` là tùy chọn chủ động. `pnpm check:docs-log-reader` kiểm hành vi helper. Công cụ chỉ xử lý CHANGELOG và index, không cần ENV, API key, DB hoặc deployment mới. [Docs index](docs/README.md).

Quy trình AI đọc theo task và ví dụ tiếp Phase 3: [documentation policy](docs/documentation-policy.md#ví-dụ-lệnh-kiểm-tra-và-làm-tiếp-phase-3). `pnpm check:docs` kiểm rules AGENTS 1–26; khi cần số trạm hiện tại phải đối chiếu nguồn Admin/database, không lấy log/plan làm catalog live.


## Gameplay: hai lượt, nghe lại và kéo thả

Game thường mới mặc định hai lượt; boss giữ cấu hình riêng. Chống trùng trên toàn miền biến thể hợp lệ của cấu hình từng mechanic (không giới hạn seed), loa gỗ cạnh bảng đề và thao tác chạm/kéo nhận mép dùng chung runtime Admin preview/client. Xem [hợp đồng gameplay](docs/architecture/universal-practice-engine.md) và [nhật ký]( docs/CHANGELOG.md#four-gameplay-bugs-2026-10-05).

Trong Admin `/games`, dùng **Kiểm tra chuyển trạm Rừng/Làng sang 2 lượt**, đối chiếu preview/payload và danh sách revision, rồi **Áp dụng revision 2 lượt đã duyệt** bằng phiên có quyền author/publish. Catalog thay đổi đồng thời yêu cầu kiểm tra lại. Không seed/reset database để chuyển số lượt. Sau server confirm, kiểm API catalog/profile và tạo lại batch ảnh thư viện hiện hành. `pnpm check:gameplay-bugs` kiểm migration/tiến độ bằng PostgreSQL in-memory; không thực hiện publish live.

Kiểm miền đầy đủ offline: `pnpm check:practice-exact`. Để kiểm cả catalog published hiện hành, lưu JSON từ API công khai `/api/learning/catalog?regionId=number_forest` và `/api/learning/catalog?regionId=addition_village`, rồi chạy `node scripts/check-practice-exact.cjs /đường/dẫn/rừng.json /đường/dẫn/làng.json`. Không cần browser, phiên Admin hay đọc ENV; lệnh chỉ kiểm dữ liệu, không publish. Triển khai Game và Web từ cùng phiên bản shared-types để API nhận descriptor v3 có rank; không sửa descriptor v1/v2 hoặc immutable revision lịch sử.

## Kiểm tra easter egg Nene trên landing

Chạy `pnpm dev:game`, mở URL Vite được terminal báo và chạm quả táo ngay trên đầu Nene. Kiểm động tác tay chạm quả trước khi nâng, quả nằm giữa hai tay, vòng sao/chấm suy nghĩ giữa đầu và kích thước táo bằng lúc trên cây. Thử bấm mép trái/phải/dưới quả (cả khi đang đung đưa), đối chiếu kích thước Nene trước và trong hoạt cảnh (canvas action 370px, chân giữ baseline idle). Kiểm thêm mute, reduced-motion, resize và rời landing giữa chuỗi. `pnpm check:nene-newton` kiểm invariant kích thước/asset và cleanup bằng fixture; quan sát Canvas vẫn cần kiểm thủ công.

### Biên soạn trạm kéo quà Sông

Trong Kho game chọn `subtraction`, đổi **Bối cảnh kéo bớt → Quà cho Vịt Vàng — chạm táo để tặng**, cấu hình số đầu/số tặng trong10 (cả hai≥1, số tặng≤số đầu), gắn Lớp1/Sông/kỹ năng/thứ tự. Mode mới deliveryVersion2 phải compile thành1 câu; khi sửa bản cũ bấm **Đổi sang cách tặng đơn giản** trước lưu revision mới. Lưu nháp và Founder chơi thử: chạm quả để tự đưa sang hoặc kéo vào rổ dài Vịt đang cầm; tặng đủ số yêu cầu tự hiện các thẻ chọn số còn lại, không có xác nhận lượng giao. Chỉ xác nhận/publish đúng immutable revision sau manual QA. Kiểm source với `pnpm typecheck`, `pnpm check:teacher-forms`, `pnpm check:addition-village`, `pnpm check:practice-exact`, `pnpm check:template-gallery`. Nền gần/pose nhận quà cần qua gate art của Sông; mode không tự mở đảo hoặc tạo catalog client.

Trong Kho game chọn S03 → Một bước → **Cách minh họa phép trừ: Tặng táo cho Rái Cá — chạm hoặc kéo**. Nhập Số đầu7/Số thứ hai3 cho `7−□=4`; selector đặt ô thiếu b, giới hạn10 và táo. Gắn Lớp1/Sông/kỹ năng/thứ tự, kiểm luật phải có1 câu; lưu nháp rồi Founder chơi thử trước xác nhận/publish. Bé chạm/kéo táo sang rổ Rái Cá rồi chọn số đã chuyển khi đủ lượng; không tự chuyển táo. Giữ mode cũ cho các revision lịch sử; không tự chuyển game đã xuất bản.

Trong Kho game chọn S04 → **Cách kể chuyện phép trừ: Vịt mang bánh đi — ghép phép trừ**. Nhập Số đầu6/Số thứ hai2, selector đặt phép trừ/bánh quy/giới hạn10. Mode mới storyVersion4 (NPC cùng chiều cao220px): Vịt cầm rổ6 bánh rồi tặng2 chiếc sang rổ Rái Cá rồi chọn hoặc kéo thẻ `6−2=4` lên bảng; chạm rổ Vịt để xem lại. Khi sửa story v1, bấm **Đổi sang NPC nhỏ cầm rổ** để nâng explicit; gắn Lớp1/Sông/kỹ năng/thứ tự, kiểm1 câu, lưu nháp và Founder manual check trước xác nhận/publish. Replay cũng giữ ba thẻ khác nhau, có đáp án số0; recipe lịch sử không đổi. Gallery live revision invalidate khi runtime đổi, actual images theo luồng batch/repair Admin.

### Bộ mini game phép trừ đa dạng trong Admin

Thư viện có58 mẫu, gồm R01–R08: lá chọn bớt, bè theo nhóm, hái để còn lượng mục tiêu, so sánh hai bến, chọn dấu theo hành động, số không, chọn cầu và khay mười ô. Form Tạo/Sửa/OCR dùng chung cấu hình/compiler và Canvas runtime; số lượng/nhóm/hành động/miền số đều hiện trong form. R08 cho chọn trong10 hoặc20, chỉ sinh phép trừ không nhớ trên10; kỹ năng mới phải đối chiếu SGK trước publish. Có thể dùng M2/M3 cho khách xuống/lên xe, M4 **Thuyền cập cảng** cho khách qua cầu bến/thuyền đung đưa/sóng nước khi rời bến, và B10 cho đúng10 câu tổng hợp. Instance phải lưu trong Kho Admin, không thêm catalog client riêng. Form nối tiếp tính từ cả placements draft/published và giữ thứ tự người biên soạn đã nhập.

Mở [report review từng game](docs/phases/phase-03-grade1-expansion/reports/subtraction-river-drafts-2026-10-06.md) để xem hành động, đề mẫu, link saved preview và các điểm Founder cần manual kiểm. Gate publish/map/release vẫn theo [handoff Sông](docs/phases/phase-03-grade1-expansion/subtraction-river-delivery.md). Kiểm source: `pnpm typecheck`, `pnpm check:teacher-forms`, `pnpm check:addition-village`, `pnpm check:practice-exact`, `pnpm check:template-gallery`; lịch sử kiểm chứng ở [nhật ký](docs/CHANGELOG.md#subtraction-river-current-handoff).

R02 bè gỗ dùng animation trôi480ms/quay về320ms khi chọn/bỏ chọn, vùng chạm tại bến không di chuyển; reduced motion cập nhật ngay. Feedback đúng R02 chỉ điền kết quả, không thêm ngôi sao trên bảng phép tính. Quà cho Vịt Vàng deliveryVersion2 dùng Vịt240px/rổ nguồn190px, pose rổ dài mới và táo80px cùng cỡ khi nhận; giữ thao tác chạm/kéo và dữ kiện. Blueprint/revision Admin và đáp án không đổi.

### Mẫu thuyền cập cảng

Kho game → thư viện → M4. Nhập số khách ban đầu (0–10), sức chứa (5–10), từng bến có khách xuống/lên; khách xuống trước rồi khách lên, chấm số còn lại sau cả hai hành động. Đặt số lên bằng0 để tạo bài chỉ trừ. Có thể thêm tối đa5 bến. Form Tạo/Sửa/OCR và saved preview dùng cùng compiler/runtime; replay giữ phương tiện thuyền. Mẫu mặc định7−2+1=6, không xuất bản trước Founder manual review. Âm thanh nước/còi thuyền được tổng hợp cục bộ, tôn trọng effects/mute; giảm chuyển động bỏ đung đưa/đi cầu/sóng. Lệnh test/debug chỉ chạy theo quyền Founder tại AGENTS§27; chưa có quyền thì ghi pending.

### Đổi thứ tự màn trong Admin

Kho game → Chỉnh sửa màn chơi → **Thứ tự trạm trên bản đồ**. Form chung nạp thứ tự placement từ backend cho mọi loại màn đã gắn vào bản đồ. Nhập số nguyên từ1; khi lưu, màn chuyển tới vị trí đó trong cùng lớp/vùng, các màn liên quan dời theo, số vượt cuối tuyến được đưa về cuối. Để trống hoặc giữ số hiện tại thì không đổi placement. API khóa placement trong transaction, tránh trùng thứ tự; giữ ID màn/placement, boss và lịch sử revision. Game chưa có placement cần gắn vào bản đồ trước; đổi thứ tự và chuyển lớp/vùng là hai thao tác riêng. Kiểm chứng/manual QA xem [nhật ký](docs/CHANGELOG.md#admin-edit-station-order-2026-10-06); không tự debug khi chưa được Founder cho phép.

### Ghi nhớ bộ lọc Admin

Kho game tự lưu lớp, vùng, kỹ năng và trạng thái theo tài khoản Admin trên trình duyệt hiện tại. Quay lại từ Edit/Preview, tải lại hoặc mở lại trình duyệt khôi phục lựa chọn; Làm mới chỉ tải dữ liệu, không xóa bộ lọc. Đổi lớp xóa vùng/kỹ năng phụ thuộc, đổi vùng xóa kỹ năng; lựa chọn không còn trong curriculum được bỏ khi metadata tải thành công. Thư viện chọn mini game trong Tạo/Sửa/OCR cũng nhớ nội dung tìm kiếm và nhóm kiến thức. Không lưu cursor phân trang, nội dung game hoặc thông tin phiên đăng nhập; trình duyệt chặn storage vẫn lọc bình thường nhưng không nhớ qua lần mở. Kiểm chứng và manual QA xem [nhật ký](docs/CHANGELOG.md#admin-saved-filters-2026-10-06).

Tinh chỉnh S03/S04: reload Game/Web cùng phiên bản source; S03 dùng pose Rái Cá cầm rổ táo rộng mới, source basket220px và táo80px không thu nhỏ khi bay/nhận. S04 v4 dùng bánh28px ở mẫu6 chiếc và ẩn thẻ gỗ nhỏ khi ghép đúng. Không đổi payload/revision/placement hoặc tự publish. Founder manual xem hai saved preview, sau đó cập nhật ảnh gallery theo batch/repair hiện hành; chưa tự kiểm/debug theo AGENTS§27.
