# Task Dashboard (Next.js + TypeScript + shadcn + Prisma + Supabase)

Một skeleton cơ bản để khởi động nhanh.

## Thành phần chính
- Next.js 14 (App Router, Server Actions đã bật)
- TypeScript strict
- TailwindCSS + shadcn/ui (tối giản một vài component: Button, Card, Input, Checkbox)
- Prisma ORM
- PostgreSQL (Supabase hosting)
- API Routes (REST đơn giản) cho Task & Todo

## Mô hình dữ liệu (Prisma)
Task 1 - n Todo.

```prisma
model Task { id String @id @default(cuid()) title String description String? todos Todo[] createdAt DateTime @default(now()) updatedAt DateTime @updatedAt }
model Todo { id String @id @default(cuid()) title String completed Boolean @default(false) task Task @relation(fields: [taskId], references: [id], onDelete: Cascade) taskId String createdAt DateTime @default(now()) updatedAt DateTime @updatedAt }
```

## Thiết lập
1. Sao chép `.env.example` thành `.env.local` và điền giá trị Supabase.
2. Cập nhật `DATABASE_URL` (Supabase Project > Settings > Database > Connection string (URI)).
3. Cài đặt phụ thuộc & push schema:

```bash
npm install
npx prisma generate
npx prisma db push
```

4. Chạy dev server:

```bash
npm run dev
```

Truy cập http://localhost:3000/dashboard

## Ghi chú Supabase
- Có thể dùng Supabase chỉ cho Auth: tích hợp tiếp qua middleware & RLS sau.
- Hiện tại API không kiểm tra quyền – KHÔNG dùng production.

## Các bước mở rộng gợi ý
- Thêm auth (Supabase Auth + middleware bảo vệ /api & dashboard)
- Thêm soft-delete, reorder Todo, priority
- Thêm tests (Vitest / Jest)
- Chuyển CRUD sang Server Actions để giảm round-trip

## Triển khai lên Vercel
### 1. Chuẩn bị biến môi trường
Tạo các secret trong Vercel Project Settings > Environment Variables (Production & Preview):
- SUPABASE_URL
- SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY (chỉ server, không dùng client)
- DATABASE_URL

Nếu dùng migrations chuẩn cho production: chạy local
```bash
npx prisma migrate deploy
```
Vercel sẽ tự chạy `postinstall` để `prisma generate`.

### 2. Thiết lập Project
- `vercel` CLI hoặc import repo Git.
- Framework: Next.js (auto detect).
- Root directory: gốc repo.
- Build command: `next build` (mặc định).
- Output: .next

### 3. Connection Pooling (khuyến nghị)
Supabase PgBouncer: dùng port 6543
```
DATABASE_URL=postgresql://postgres:PASS@db.xxxxxx.supabase.co:6543/postgres?pgbouncer=true&connection_limit=1
```

### 4. Kiểm tra sau deploy
```bash
curl https://<your-vercel-domain>/api/tasks
```
Phải trả về JSON (mảng).

### 5. Troubleshooting
- 500 API: xem Vercel Logs (Functions tab).
- Lỗi Prisma driver: kiểm tra DATABASE_URL / pooling.
- Schema mới: chạy local `npx prisma migrate dev` rồi push code, Vercel chạy build, sau đó (nếu cần) `npx prisma migrate deploy` (có script sẵn `prisma:migrate:deploy`).

### 6. Bảo mật
- Không expose service role.
- Cân nhắc chỉ giữ ANON và URL nếu chưa cần server privileged.

## License
MIT
