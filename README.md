# Bài Tập Lớn OOP: Website Quản Lý Bán Hàng Điện Tử

Project mô phỏng một hệ thống web bán hàng hoàn chỉnh theo định hướng môn Lập trình hướng đối tượng (OOP). Ứng dụng bao gồm cả giao diện người dùng, khu vực quản trị và backend API kết nối SQL Server.

## 1. Mục Tiêu Đồ Án

- Vận dụng tư duy OOP để phân tích và mô hình hóa bài toán quản lý bán hàng.
- Tổ chức mã nguồn theo trách nhiệm rõ ràng: dữ liệu, nghiệp vụ, trạng thái, giao diện.
- Xây dựng hệ thống có thể demo đầy đủ luồng thực tế: từ duyệt sản phẩm đến xử lý đơn hàng.

## 2. Chức Năng Chính

### Người dùng

- Xem danh sách sản phẩm, lọc và tìm kiếm.
- Xem chi tiết sản phẩm, thêm vào giỏ hàng, danh sách yêu thích.
- Đăng nhập/đăng ký, thanh toán, theo dõi đơn hàng.
- Xem chính sách bảo hành, đổi trả, liên hệ hỗ trợ.

### Quản trị

- Quản lý sản phẩm, danh mục, thương hiệu, nhà cung cấp.
- Quản lý khách hàng, đơn hàng, tồn kho, thanh toán.
- Quản lý đánh giá, bảo hành và báo cáo thống kê.

## 3. Định Hướng OOP Trong Mã Nguồn

- `src/types`: định nghĩa thực thể và kiểu dữ liệu cốt lõi.
- `src/services`: lớp giao tiếp API và xử lý nghiệp vụ.
- `src/contexts`: quản lý trạng thái dùng chung theo domain (Auth, Cart, Order, ...).
- `src/components`: lớp giao diện theo module (customer, admin, modals, layout, ...).
- `server/routes`: tách endpoint theo nghiệp vụ backend.

## 4. Công Nghệ Sử Dụng

- Frontend: React 18, TypeScript, Vite
- UI: Tailwind CSS, Lucide Icons
- Backend: Node.js, Express
- Database: SQL Server

## 5. Cấu Trúc Thư Mục

```text
project/
├─ src/                    # Frontend source
│  ├─ components/          # UI theo module user/admin/layout
│  ├─ contexts/            # Quản lý state theo nghiệp vụ
│  ├─ services/            # API client
│  ├─ types/               # Entity/type definitions
│  └─ App.tsx              # Entry UI logic
├─ server/                 # Backend Express + SQL Server
│  ├─ config/              # Cấu hình database
│  ├─ routes/              # API routes
│  └─ server.js            # Entry backend
└─ archive/reference/db/   # Tài liệu và script CSDL tham khảo
```

## 6. Hướng Dẫn Chạy Project

### Yêu cầu

- Node.js 18+
- npm 9+
- SQL Server (đã tạo database và bảng)

### Bước 1: Cài dependencies frontend

```bash
npm install
```

### Bước 2: Chạy frontend (Vite)

```bash
npm run dev
```

Frontend mặc định chạy tại: `http://localhost:5173`

### Bước 3: Cài dependencies backend

```bash
cd server
npm install
```

### Bước 4: Chạy backend

Chạy mode development:

```bash
npm run dev
```

Hoặc chạy production mode:

```bash
npm start
```

## 7. Cấu Hình Database

Hiện tại cấu hình SQL Server đang được đặt trực tiếp trong `server/config/database.js`.

Thông số mặc định:

- Server: `localhost\SQLEXPRESS09`
- Database: `QLBanHang_3NF`
- User: `sa`
- Password: `123456`

Bạn nên cập nhật lại theo máy của mình trước khi demo chính thức.

## 8. Lệnh Hữu Ích

Tại thư mục gốc:

```bash
npm run build   # Build frontend
npm run preview # Preview bản build
npm run lint    # Kiểm tra lint
```

## 9. Ghi Chú Khi Nộp Bài

- Dự án phù hợp để trình bày theo hướng OOP + Web quản lý bán hàng.
- Có thể bổ sung thêm UML (Use Case, Class Diagram, Sequence Diagram) để tăng chất lượng báo cáo.
- Nên mô tả rõ mapping giữa thực thể trong CSDL và các type/context/service trong code.