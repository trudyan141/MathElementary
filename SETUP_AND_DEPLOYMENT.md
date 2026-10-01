# 🛠️ Hướng Dẫn Cấu Hình: Chạy Cục Bộ (Local) & Triển Khai Vercel

> Tài liệu này được chia thành **2 PHẦN ĐỘC LẬP**:
> - **[PHẦN A]**: Hướng dẫn cấu hình & chạy dưới máy tính của bạn (**LOCAL**).
> - **[PHẦN B]**: Hướng dẫn cấu hình biến môi trường & deploy lên đám mây (**VERCEL**).
> - **[PHẦN C]**: Hướng dẫn chi tiết từng bước lấy **Google OAuth (`GOOGLE_CLIENT_ID`)** trên Google Cloud Console.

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
3. Sao chép chuỗi kết nối **Connection String** tại khung *Connection Details*:
   ```text
   postgres://neondb_owner:npg_xxxxxxxxxxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```

---

### Bước A3: Tạo File Biến Môi Trường (ENV) Cho Local

Tạo file `apps/web/.env.local` (chỉ dùng cho phân hệ Web khi chạy ở máy bạn):

```bash
# Tạo file apps/web/.env.local và dán nội dung dưới đây:
```

**Nội dung file `apps/web/.env.local`:**
```env
# 1. Kết nối Neon Database (BẮT BUỘC - Thay bằng chuỗi kết nối Neon của bạn ở Bước A2)
DATABASE_URL="postgres://neondb_owner:npg_xxxxxxxxxxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"

# 2. Khóa bảo mật phiên Better Auth (BẮT BUỘC - Chuỗi 32 ký tự bất kỳ)
BETTER_AUTH_SECRET="math_kids_secret_key_local_development_12345"

# 3. URL Web Server Local (BẮT BUỘC)
BETTER_AUTH_URL="http://localhost:3000"

# 4. Domain Game Client Local cho phép gọi API CORS (BẮT BUỘC)
GAME_ORIGIN="http://localhost:5174"

# 5. Xác thực Google OAuth cho phụ huynh (Tùy chọn - Xem hướng dẫn lấy tại PHẦN C)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# 6. Giọng đọc tiếng Việt Google Cloud TTS (Tùy chọn - Nếu chưa có app dùng Web Speech API)
GOOGLE_CLOUD_API_KEY=""

# 7. Cloudflare R2 lưu file đề thi OCR Phase 2 (Tùy chọn)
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

| Tên Project Trên Vercel | Phân Hệ Nguồn | Thư Mục Root | Nhiệm Vụ | URL Thực Tế |
| :--- | :--- | :--- | :--- | :--- |
| **`math-elementary-game`** | Game Client | `apps/game` | Chạy file tĩnh Phaser 4.2.1 trên Edge CDN | [https://math-elementary-game.vercel.app](https://math-elementary-game.vercel.app) |
| **`math-elementary-web`** | Backend & Admin CMS | `apps/web` | Chạy Next.js 14 Serverless API & DB | [https://math-elementary-web.vercel.app](https://math-elementary-web.vercel.app) |

---

### Bước B2: Gán Biến Môi Trường (ENV) Vào Vercel

Đăng nhập vào [https://vercel.com/dashboard](https://vercel.com/dashboard):

#### 1️⃣ Cấu hình cho Project `math-elementary-game`:
1. Bấm chọn project **`math-elementary-game`**.
2. Vào **Settings** $\rightarrow$ **Environment Variables**.
3. Thêm duy nhất 1 biến môi trường:
   - **Key:** `VITE_API_BASE_URL`
   - **Value:** `https://math-elementary-web.vercel.app`
   - Tích chọn cả 3 ô: *Production*, *Preview*, *Development*.
   - Bấm **Save**.

---

#### 2️⃣ Cấu hình cho Project `math-elementary-web`:
1. Bấm chọn project **`math-elementary-web`**.
2. Vào **Settings** $\rightarrow$ **Environment Variables**.
3. Thêm lần lượt các biến sau:

| Key (Tên biến) | Value (Giá trị điền) | Ghi chú & Ý nghĩa |
| :--- | :--- | :--- |
| `DATABASE_URL` | `postgres://neondb_owner:npg_...@ep-...neon.tech/neondb?sslmode=require` | Chuỗi kết nối Neon Postgres (từ Bước A2) |
| `BETTER_AUTH_SECRET` | `rQz68q...chuoi_32_ky_tu_ngau_nhien` | Khóa bảo mật Better Auth |
| `BETTER_AUTH_URL` | `https://math-elementary-web.vercel.app` | URL domain chính thức của Web trên Vercel |
| `GAME_ORIGIN` | `https://math-elementary-game.vercel.app` | **CỰC KỲ QUAN TRỌNG:** Cho phép Game Client gọi API sang Web mà không bị chặn CORS |
| `GOOGLE_CLIENT_ID` | `xxx.apps.googleusercontent.com` | (Nếu có) Khóa Google OAuth (Xem PHẦN C) |
| `GOOGLE_CLIENT_SECRET` | `GOCSPX-xxx` | (Nếu có) Khóa Google OAuth (Xem PHẦN C) |
| `GOOGLE_CLOUD_API_KEY` | `AIzaSy...` | (Nếu có) Khóa Google Text-to-Speech |
| `R2_ACCOUNT_ID` | `xxx` | (Tùy chọn) Cloudflare R2 |
| `R2_ACCESS_KEY_ID` | `xxx` | (Tùy chọn) Cloudflare R2 |
| `R2_SECRET_ACCESS_KEY` | `xxx` | (Tùy chọn) Cloudflare R2 |
| `R2_BUCKET_NAME` | `math-kids-temp-docs` | (Tùy chọn) Cloudflare R2 |

*(Tích chọn cả 3 môi trường: Production, Preview, Development rồi bấm Save).*

---

### Bước B3: Cách Xử Lý Khi Vercel Báo Lỗi `● Blocked`

Nếu thấy bản build trên Vercel hiển thị màu đỏ `● Blocked`:
> *"The deployment was blocked because the commit author doesn’t have permission to create deployments for this project."*

👉 **Cách khắc phục vĩnh viễn (Chỉ mất 10 giây):**
1. Trên Vercel, vào project **`math-elementary-web`** $\rightarrow$ chọn tab **Settings** $\rightarrow$ chọn mục **Git** ở cột bên trái.
2. Cuộn xuống phần **Commit Author Authorization**, gạt công tắc chuyển sang **OFF** (Tắt).
3. Bây giờ mọi lệnh push git từ máy bạn sẽ tự động deploy 100% không bao giờ bị chặn nữa!

*(Hoặc bấm vào bản build đang bị Blocked trên danh sách Deployments $\rightarrow$ ấn nút **"Deploy"** / **"Promote to Production"**).*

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
---

# 🔑 PHẦN C: HƯỚNG DẪN LẤY GOOGLE_CLIENT_ID & SECRET TRÊN GOOGLE CLOUD

Ngay tại trang **Credentials** trên Google Cloud Console mà bạn đang mở:

### Cách 1: Tạo Client ID Mới Tách Biệt Cho Math for Kids (Khuyến nghị)
1. Ở thanh menu trên cùng, bấm nút màu xanh **`+ Create credentials`** $\rightarrow$ Chọn **`OAuth client ID`**.
2. **Application type:** Chọn **Web application**.
3. **Name:** Điền tên gợi nhớ, ví dụ: `Math for Kids Web`.
4. **Authorized JavaScript origins (Nguồn JavaScript được phép):**
   Bấm *+ Add URI* và thêm các địa chỉ sau:
   - `http://localhost:3000`
   - `http://localhost:5174`
   - `https://math-elementary-web.vercel.app`
   - `https://math-elementary-game.vercel.app`
5. **Authorized redirect URIs (URI chuyển hướng được phép):**
   Bấm *+ Add URI* và thêm 2 địa chỉ callback của Better Auth:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://math-elementary-web.vercel.app/api/auth/callback/google`
6. Bấm nút **CREATE** ở cuối trang.
7. Cửa sổ bật lên sẽ hiển thị:
   - **Client ID:** Dạng `xxxxxx-xxxxxx.apps.googleusercontent.com` $\rightarrow$ Copy dán vào `GOOGLE_CLIENT_ID`.
   - **Client Secret:** Dạng `GOCSPX-xxxxxxxxxxxx` $\rightarrow$ Copy dán vào `GOOGLE_CLIENT_SECRET`.

---

### Cách 2: Tận Dụng OAuth Client ID `engineer-roadmap` Đã Có Sẵn
Nếu bạn muốn dùng luôn Client ID `engineer-roadmap` hiện có trong ảnh:
1. Nhìn vào bảng **OAuth 2.0 Client IDs**, bấm vào biểu tượng cây bút chì ✏️ (**Edit**) ở bên phải dòng `engineer-roadmap`.
2. Cuộn xuống mục **Authorized JavaScript origins**, thêm:
   - `http://localhost:3000`
   - `https://math-elementary-web.vercel.app`
   - `https://math-elementary-game.vercel.app`
3. Cuộn xuống mục **Authorized redirect URIs**, thêm:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://math-elementary-web.vercel.app/api/auth/callback/google`
4. Bấm **SAVE**.
5. Nhìn sang cột **Client ID**, bấm vào icon hai hình chữ nhật để copy Client ID dán vào `GOOGLE_CLIENT_ID`.
6. Client Secret sẽ hiển thị ở góc trên bên phải trang chi tiết của client đó $\rightarrow$ Copy dán vào `GOOGLE_CLIENT_SECRET`.

---

### 🌐 Bảng Tra Cứu Link Production:

- 🎮 **Game Client (Dành cho bé & cha mẹ):** [https://math-elementary-game.vercel.app](https://math-elementary-game.vercel.app)
- 🖥️ **Admin CMS & Backend API (Dành cho ban quản trị):** [https://math-elementary-web.vercel.app/dashboard](https://math-elementary-web.vercel.app/dashboard)
