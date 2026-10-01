# 🛠️ Hướng Dẫn Cấu Hình, Thiết Lập Database & Triển Khai Vercel

> **Tài liệu hướng dẫn tinh gọn dành cho Developer & Quản trị viên:** Thiết lập biến môi trường (ENV), kết nối cơ sở dữ liệu Neon Postgres, chạy dự án cục bộ (Local Dev) và triển khai tự động lên Vercel Production.

---

## 📌 1. Kiến Trúc Triển Khai Monorepo (2 Projects Trên Vercel)

Dự án sử dụng mô hình **Monorepo (pnpm workspace)** được tách thành **2 Vercel Projects độc lập** cùng trỏ về 1 repository GitHub (`trudyan141/MathElementary`):

```text
MathElementary (Monorepo)
├── apps/game  ───> Vercel Project: "math-elementary-game" (Vite SPA Tĩnh trên Edge CDN)
└── apps/web   ───> Vercel Project: "math-elementary-web"  (Next.js 14 API & Admin CMS Serverless)
```

### Tại sao phải tách 2 Projects trên Vercel?
1. **Bảo mật tuyệt đối (Zero ENV Leak):** Game Client chỉ là file JS/HTML tĩnh trên trình duyệt, không chứa bất kỳ secret key nào. Toàn bộ thông tin mật (`DATABASE_URL`, `BETTER_AUTH_SECRET`, `R2_SECRET_ACCESS_KEY`...) chỉ nằm trong Project Web.
2. **Tiết kiệm tài nguyên & Tốc độ tải tức thì:** Game Client chạy hoàn toàn trên mạng lưới Vercel Global Edge CDN (không tốn chi phí Serverless Function).
3. **Build độc lập:** Khi bạn sửa game thì Vercel chỉ build game, khi sửa web/admin thì Vercel chỉ build web nhờ script lọc thay đổi (`ignore-build-*.sh`).

---

## 🐘 2. Hướng Dẫn Thiết Lập Database (Neon Postgres Serverless)

Hệ thống sử dụng cơ sở dữ liệu **Neon Postgres** (Gói miễn phí vĩnh viễn Free Tier, co giãn tự động).

### Bước 2.1: Tạo Database trên Neon.tech
1. Truy cập [https://neon.tech](https://neon.tech) và đăng nhập bằng GitHub hoặc Google.
2. Bấm nút **"Create project"**:
   - **Name:** `math-for-kids`
   - **Region:** Chọn `ap-southeast-1 (Singapore)` (độ trễ thấp nhất cho người dùng Việt Nam).
   - Bấm **"Create Project"**.
3. Tại trang tổng quan, sao chép chuỗi kết nối **Connection String** ở khung *Connection Details*:
   ```text
   postgres://neondb_owner:npg_xxxxxxxxxxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```
   > 💡 Đây chính là giá trị của biến `DATABASE_URL`.

### Bước 2.2: Khởi tạo bảng dữ liệu (Migration)
Mở terminal tại thư mục gốc của dự án và chạy lệnh:

```bash
# Xuất biến môi trường tạm thời hoặc cấu hình trong apps/web/.env.local:
export DATABASE_URL="postgres://neondb_owner:npg_xxxxxxxxxxxx@ep-cool-fog-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
export BETTER_AUTH_SECRET="chuoi_ngau_nhien_32_ky_tu_bat_ky_12345"

# Chạy migration tạo toàn bộ bảng Better Auth, Game và Admin CMS:
pnpm db:migrate
```

*Kết quả mong đợi:*
```text
Auth and Phase 1 tables ready
```

### Bước 2.3: Nạp dữ liệu mẫu ban đầu (Seed Data Phase 2)
Để nạp sẵn 10 câu hỏi mẫu kho game, 6 chủ đề chuẩn SGK Lớp 1 và 1 bộ đề thi thử nghiệm:

```bash
pnpm db:seed:phase2
```

---

## 🔑 3. Danh Mục Biến Môi Trường (Environment Variables)

### 3.1 Dành cho Game Client (`apps/game`)

| Tên biến | Bắt buộc | Mặc định (Local) | Giá trị Production trên Vercel | Mục đích |
| :--- | :---: | :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Không | `http://localhost:3000` | `https://math-elementary-web.vercel.app` | URL trỏ tới máy chủ Backend API |

---

### 3.2 Dành cho Web / API / Admin CMS (`apps/web`)

| Tên biến | Bắt buộc | Mẫu giá trị | Mục đích | Cách lấy giá trị |
| :--- | :---: | :--- | :--- | :--- |
| `DATABASE_URL` | **Có** | `postgres://neondb_owner:npg_...ap-southeast-1.aws.neon.tech/neondb?sslmode=require` | Kết nối Neon Postgres | Đăng ký tại [neon.tech](https://neon.tech) |
| `BETTER_AUTH_SECRET` | **Có** | `rQz68q...32_ky_tu_ngau_nhien` | Khóa mã hóa session auth | Tạo nhanh: `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | **Có** | `http://localhost:3000` (Local) / `https://math-elementary-web.vercel.app` (Vercel) | Canonical URL của backend | URL domain Vercel của project Web |
| `GOOGLE_CLIENT_ID` | Tùy chọn | `xxx.apps.googleusercontent.com` | Google OAuth cho phụ huynh | Google Cloud Console $\rightarrow$ Credentials |
| `GOOGLE_CLIENT_SECRET` | Tùy chọn | `GOCSPX-xxx` | Google OAuth secret | Google Cloud Console $\rightarrow$ Credentials |
| `GOOGLE_CLOUD_API_KEY` | Tùy chọn | `AIzaSy...` | Cloud Text-to-Speech (đọc đề tiếng Việt) | Google Cloud Console $\rightarrow$ TTS API Key |
| `R2_ACCOUNT_ID` | Tùy chọn | `32_ky_tu_hex` | Cloudflare R2 lưu file đề thi tạm thời | Cloudflare Dashboard $\rightarrow$ R2 |
| `R2_ACCESS_KEY_ID` | Tùy chọn | `access_key_id` | Cloudflare R2 Token | Cloudflare Dashboard $\rightarrow$ Manage API Tokens |
| `R2_SECRET_ACCESS_KEY` | Tùy chọn | `secret_access_key` | Cloudflare R2 Secret | Cloudflare Dashboard $\rightarrow$ Manage API Tokens |
| `R2_BUCKET_NAME` | Tùy chọn | `math-kids-temp-docs` | Tên Bucket Cloudflare R2 | Tên bucket bạn tạo trên R2 |

> 💡 **Lưu ý:** Khi chưa có Google OAuth hay Cloudflare R2, hệ thống tự động fallback sang chế độ chơi thử ngoại tuyến (Guest Offline Mode) và lưu trữ cục bộ, không gây crash ứng dụng.

---

## ☁️ 4. Cách Gán Biến Môi Trường (ENV) Vào Vercel

### Bước 4.1: Cấu hình Project `math-elementary-game` trên Vercel
1. Đăng nhập [https://vercel.com](https://vercel.com).
2. Chọn project **`math-elementary-game`**.
3. Vào tab **Settings** $\rightarrow$ **Environment Variables**.
4. Thêm biến:
   - **Key:** `VITE_API_BASE_URL`
   - **Value:** `https://math-elementary-web.vercel.app` (hoặc domain web thật của bạn).
   - Chọn áp dụng cho cả: **Production**, **Preview**, **Development**.
   - Bấm **Save**.

### Bước 4.2: Cấu hình Project `math-elementary-web` trên Vercel
1. Trên Vercel Dashboard, chọn project **`math-elementary-web`**.
2. Vào tab **Settings** $\rightarrow$ **Environment Variables**.
3. Thêm các biến sau:
   - `DATABASE_URL`: *(Điền Connection String từ Neon.tech ở Bước 2)*
   - `BETTER_AUTH_SECRET`: *(Tạo bằng `openssl rand -base64 32`)*
   - `BETTER_AUTH_URL`: `https://math-elementary-web.vercel.app`
   - `GOOGLE_CLIENT_ID`: *(Nếu có)*
   - `GOOGLE_CLIENT_SECRET`: *(Nếu có)*
   - `GOOGLE_CLOUD_API_KEY`: *(Nếu có)*
   - Chọn áp dụng cho: **Production**, **Preview**, **Development**.
   - Bấm **Save**.

---

### ⚠️ Lưu ý Quan Trọng: Xử Lý Lỗi `Blocked` Khi Push Git Lên Vercel

Nếu bạn thấy deployment trên Vercel báo trạng thái `● Blocked`:
> *"The deployment was blocked because the commit author doesn’t have permission to create deployments for this project."*

**Nguyên nhân:** Email tác giả commit trên máy tính của bạn (`trunglk@blockchainlabs.asia`) khác với email tài khoản Vercel (`trudyan141`).

**Cách khắc phục cực kỳ đơn giản (Chọn 1 trong 2 cách):**
- **Cách 1 (Nhanh nhất - 1 chạm trên Web):**
  1. Vào trang [Vercel Deployments của math-elementary-web](https://vercel.com/trudyan141s-projects/math-elementary-web/deployments).
  2. Bấm vào bản build đang bị `Blocked` $\rightarrow$ Nhấn nút **"Deploy"** (hoặc **"Promote to Production"**).
- **Cách 2 (Tắt vĩnh viễn kiểm tra tác giả commit):**
  1. Vào **Settings** của project trên Vercel $\rightarrow$ Chọn mục **Git**.
  2. Tại phần **Commit Author Authorization**, gạt công tắc chuyển sang **OFF** (hoặc thêm email của bạn vào danh sách được phép). Từ lúc này, mọi lệnh push git từ máy tính của bạn sẽ tự động deploy 100% mà không bị chặn.

---

## 💻 5. Hướng Dẫn Khởi Chạy Cục Bộ (Local Development)

### 5.1 Cài đặt dependencies (Monorepo)
```bash
# Đứng tại thư mục gốc MathElementary:
pnpm install
```

### 5.2 Khởi chạy Game Client (Phaser 4.2.1 Canvas 2D)
```bash
pnpm dev:game
```
- Mở trình duyệt truy cập: [http://localhost:5174](http://localhost:5174)

### 5.3 Khởi chạy Web Backend & Admin CMS (Next.js 14)
```bash
pnpm dev:web
```
- Mở trình duyệt truy cập:
  - Cổng Admin CMS: [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
  - Kho Game: [http://localhost:3000/games](http://localhost:3000/games)
  - Nạp đề thi AI OCR: [http://localhost:3000/documents/upload](http://localhost:3000/documents/upload)
  - Soạn & Phát đề thi: [http://localhost:3000/exams](http://localhost:3000/exams)
  - Cây kỹ năng SGK: [http://localhost:3000/curriculum](http://localhost:3000/curriculum)

---

## 🏗️ 6. Hướng Dẫn Build Production & Deploy Thủ Công

### 6.1 Kiểm tra tính hợp lệ trước khi build (Quality Check)
```bash
# Kiểm tra TypeScript typecheck toàn bộ monorepo:
pnpm typecheck

# Xác thực schema 10 màn chơi Phase 1:
pnpm validate:seed
```

### 6.2 Build Production độc lập từng phân hệ

#### Build Game Client (Vite Static Bundle):
```bash
pnpm build:game
```
- Kết quả tạo ra thư mục tĩnh siêu nhẹ tại: `apps/game/dist/`.

#### Build Web App & Admin API (Next.js Serverless Bundle):
```bash
pnpm build:web
```
- Kết quả biên dịch tối ưu tại: `apps/web/.next/`.

---

### 6.3 Deploy Lên Vercel Production

#### Cách A: Tự động qua Git Push (Khuyến nghị)
Chỉ cần commit và push lên nhánh `main`:
```bash
git add .
git commit -m "feat: your feature description"
git push origin main
```
Vercel sẽ tự động phát hiện, chạy script build tương ứng và cập nhật lên Production URL trong vòng 20-40 giây.

#### Cách B: Deploy thủ công bằng Vercel CLI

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

## 🌐 7. Đường Dẫn Production Hiện Tại

| Phân Hệ | Đường Dẫn Chính Thức | Trạng Thái |
| :--- | :--- | :---: |
| 🎮 **Game Client (Bé & Cha Mẹ)** | [https://math-elementary-game.vercel.app](https://math-elementary-game.vercel.app) | ✅ **LIVE 100%** |
| 🖥️ **Admin CMS & Backend API** | [https://math-elementary-web.vercel.app](https://math-elementary-web.vercel.app) | ✅ **Sẵn sàng** |
