# HealthCare & Nature Website

Website bán thuốc nhập khẩu & thực phẩm thiên nhiên, xây dựng với Node.js + MongoDB.

---

## Cài đặt & Chạy

### 1. Yêu cầu
- Node.js v18+
- MongoDB (local hoặc MongoDB Atlas)
- VS Code

### 2. Cài dependencies
```bash
npm install
```

### 3. Cấu hình .env
Mở file `.env` và chỉnh sửa:
```
MONGODB_URI=mongodb://localhost:27017/healthcare
SESSION_SECRET=healthcare_secret_key_2024
PORT=3000
ADMIN_PASSWORD=admin123      ← Đổi mật khẩu này!
```

Nếu dùng MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare
```

### 4. Chạy server
```bash
# Development (tự reload khi sửa code)
npm run dev

# Production
npm start
```

### 5. Mở trình duyệt
- Website: http://localhost:3000
- Admin: http://localhost:3000/admin
- Mật khẩu admin: `admin123` (hoặc theo .env)

---

## Cấu trúc thư mục

```
healthcare-website/
├── server.js              # Entry point
├── .env                   # Cấu hình environment
├── models/
│   ├── Product.js         # Schema sản phẩm
│   ├── Order.js           # Schema đơn hàng
│   └── Blog.js            # Schema bài viết
├── routes/
│   ├── main.js            # Routes trang khách hàng
│   ├── admin.js           # Routes trang admin
│   └── api.js             # REST API
├── views/
│   ├── index.ejs          # Trang chủ (split-screen)
│   ├── pharma.ejs         # Danh sách thuốc
│   ├── nature.ejs         # Danh sách thiên nhiên
│   ├── product.ejs        # Chi tiết sản phẩm
│   ├── order.ejs          # Đặt hàng
│   ├── blog.ejs           # Danh sách blog
│   ├── blog-detail.ejs    # Chi tiết bài viết
│   ├── contact.ejs        # Liên hệ
│   ├── partials/
│   │   └── footer.ejs
│   └── admin/
│       ├── login.ejs
│       ├── dashboard.ejs
│       ├── products.ejs
│       ├── product-form.ejs
│       ├── orders.ejs
│       ├── blogs.ejs
│       └── blog-form.ejs
└── public/
    ├── css/main.css
    ├── js/main.js
    └── images/products/   # Ảnh upload tự động lưu vào đây
```

---

## Hướng dẫn sử dụng Admin

1. Vào http://localhost:3000/admin
2. Nhập mật khẩu (mặc định: `admin123`)
3. **Thêm sản phẩm**: Admin → Sản phẩm → "+ Thêm sản phẩm"
   - Chọn "Thế giới": 💊 Nhà thuốc hoặc 🌿 Thiên nhiên
   - Tick "Sản phẩm nổi bật" để hiện trên trang chủ
4. **Quản lý đơn hàng**: Admin → Đơn hàng → Đổi trạng thái
5. **Viết blog**: Admin → Blog → "+ Thêm bài viết"

---

## Danh mục sản phẩm

**Nhà thuốc (pharma):**
- `thuoc-nhap-khau` — Thuốc nhập khẩu
- `thuoc-bo` — Thuốc bổ
- `tim-mach` — Tim mạch / Chống đột quỵ
- `vitamin` — Vitamin & khoáng chất

**Thiên nhiên (nature):**
- `gung-nghe` — Gừng & Nghệ
- `thao-moc` — Thảo mộc
- `thuc-pham-sach` — Thực phẩm sạch

---

## Deploy (tùy chọn)

Khi muốn đưa website lên internet:
- **Render.com** (miễn phí): Deploy Node.js app, dùng MongoDB Atlas
- **Railway.app**: Tương tự, dễ setup
- Đổi `MONGODB_URI` trong .env sang MongoDB Atlas URI
