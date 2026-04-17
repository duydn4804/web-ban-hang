# Hệ Thống Quản Lý Web Bán Hàng Điện Thoại

## Thông Tin Dự Án
- **Sinh viên**: Đỗ Ngọc Duy
- **MSSV**: B22DCVT097
- **Môn học**: Cơ sở dữ liệu
- **Ngày tạo**: Tháng 11, 2025

## Mô Tả Hệ Thống

Hệ thống quản lý web bán hàng điện thoại, laptop và phụ kiện với đầy đủ chức năng:

### Chức Năng Cho Khách Hàng
- ✅ Đăng ký/Đăng nhập: Quản lý tài khoản cá nhân, đảm bảo bảo mật thông tin
- ✅ Tìm kiếm – xem sản phẩm: Lọc sản phẩm theo tên, loại, giá hoặc hãng
- ✅ Giỏ hàng và đặt hàng: Thêm, sửa, xóa sản phẩm; xác nhận đơn và thanh toán online
- ✅ Theo dõi đơn hàng: Xem trạng thái giao hàng, hủy đơn nếu cần
- ✅ Đánh giá sản phẩm: Gửi nhận xét, đánh giá chất lượng sản phẩm đã mua

### Chức Năng Cho Quản Trị Viên
- ✅ Quản lý sản phẩm: Thêm, sửa, xóa sản phẩm
- ✅ Quản lý đơn hàng: Xem, cập nhật trạng thái đơn hàng
- ✅ Quản lý khách hàng: Xem thông tin, lịch sử mua hàng
- ✅ Quản lý tồn kho: Theo dõi số lượng tồn, cảnh báo sắp hết hàng
- ✅ Báo cáo – Thống kê: Doanh thu, sản phẩm bán chạy, khách hàng VIP

## Cấu Trúc Database

### Các Thực Thể Chính

1. **VaiTro** - Vai trò người dùng (Admin, Khách hàng, Nhân viên)
2. **NguoiDung** - Thông tin người dùng
3. **DiaChi** - Địa chỉ giao hàng của người dùng
4. **DanhMucSP** - Danh mục sản phẩm (Điện thoại, Laptop, Tablet, etc.)
5. **NhaCungCap** - Nhà cung cấp sản phẩm
6. **SanPham** - Sản phẩm với thông số kỹ thuật
7. **BaoHanh** - Thông tin bảo hành
8. **GioHang** - Giỏ hàng của người dùng
9. **ChiTietGioHang** - Chi tiết sản phẩm trong giỏ
10. **DonHang** - Đơn hàng
11. **ChiTietDonHang** - Chi tiết sản phẩm trong đơn hàng
12. **DanhGia** - Đánh giá sản phẩm

### Mối Quan Hệ

```
VaiTro (1) -------- (n) NguoiDung
NguoiDung (1) ------ (n) DiaChi
NguoiDung (1) ------ (n) GioHang
NguoiDung (1) ------ (n) DonHang
NguoiDung (1) ------ (n) DanhGia

DanhMucSP (1) ------ (n) SanPham
NhaCungCap (1) ----- (n) SanPham

SanPham (1) -------- (n) BaoHanh
SanPham (1) -------- (n) ChiTietGioHang
SanPham (1) -------- (n) ChiTietDonHang
SanPham (1) -------- (n) DanhGia

GioHang (1) -------- (n) ChiTietGioHang
DonHang (1) -------- (n) ChiTietDonHang
```

## Hướng Dẫn Cài Đặt

### Yêu Cầu Hệ Thống
- SQL Server 2016 trở lên
- SQL Server Management Studio (SSMS)

### Các Bước Cài Đặt

1. **Tạo Database**
   ```sql
   -- Chạy file: 01_database.sql
   ```

2. **Tạo Tables**
   ```sql
   -- Chạy file: 02_tables_new.sql
   ```

3. **Tạo Indexes và Views**
   ```sql
   -- Chạy file: 03_indexes_views_new.sql
   ```

4. **Tạo Stored Procedures**
   ```sql
   -- Chạy file: 04_stored_procedures_new.sql
   ```

5. **Insert Dữ Liệu Mẫu**
   ```sql
   -- Chạy file: 05_seed_new.sql
   ```

6. **Test Hệ Thống**
   ```sql
   -- Chạy file: 99_sample_queries_new.sql
   ```

## Stored Procedures Chính

### Người Dùng
- `sp_DangKyNguoiDung` - Đăng ký người dùng mới
- `sp_DangNhap` - Đăng nhập vào hệ thống

### Sản Phẩm
- `sp_ThemSanPham` - Thêm sản phẩm mới
- `sp_CapNhatSanPham` - Cập nhật thông tin sản phẩm
- `sp_TimKiemSanPham` - Tìm kiếm sản phẩm theo điều kiện

### Giỏ Hàng
- `sp_ThemVaoGioHang` - Thêm sản phẩm vào giỏ hàng
- `sp_XoaKhoiGioHang` - Xóa sản phẩm khỏi giỏ
- `sp_CapNhatGioHang` - Cập nhật số lượng trong giỏ

### Đơn Hàng
- `sp_TaoDonHang` - Tạo đơn hàng từ giỏ hàng
- `sp_CapNhatTrangThaiDonHang` - Cập nhật trạng thái đơn hàng
- `sp_LayLichSuDonHang` - Xem lịch sử đơn hàng

### Đánh Giá
- `sp_ThemDanhGia` - Thêm đánh giá sản phẩm

### Báo Cáo
- `sp_BaoCaoDoanhThu` - Báo cáo doanh thu theo khoảng thời gian
- `sp_BaoCaoSanPhamBanChay` - Báo cáo sản phẩm bán chạy
- `sp_BaoCaoTonKho` - Báo cáo tồn kho

## Views Hữu Ích

- `vw_SanPhamDayDu` - Sản phẩm kèm đầy đủ thông tin danh mục & NCC
- `vw_DonHangChiTiet` - Đơn hàng kèm thông tin khách hàng
- `vw_ChiTietDonHangDayDu` - Chi tiết đơn hàng với thông tin sản phẩm
- `vw_GioHangNguoiDung` - Giỏ hàng của người dùng
- `vw_DanhGiaSanPham` - Đánh giá kèm thông tin người đánh giá
- `vw_SanPhamBanChay` - Top sản phẩm bán chạy
- `vw_SanPhamSapHetHang` - Sản phẩm sắp hết hàng
- `vw_DoanhThuTheoDanhMuc` - Thống kê doanh thu theo danh mục
- `vw_KhachHangVIP` - Khách hàng mua nhiều nhất

## Ví Dụ Sử Dụng

### 1. Đăng Ký Người Dùng Mới
```sql
EXEC sp_DangKyNguoiDung 
    @HoTen = N'Nguyễn Văn A',
    @Email = 'nguyenvana@gmail.com',
    @MatKhau = 'hashed_password',
    @SoDienThoai = '0987654321',
    @MaVaiTro = 'KH';
```

### 2. Tìm Kiếm Sản Phẩm
```sql
-- Tìm điện thoại giá từ 20-30 triệu
EXEC sp_TimKiemSanPham 
    @TuKhoa = NULL,
    @MaDM = 'DM01',
    @GiaMin = 20000000,
    @GiaMax = 30000000,
    @TrangThai = N'Còn hàng';
```

### 3. Thêm Sản Phẩm Vào Giỏ Hàng
```sql
EXEC sp_ThemVaoGioHang 
    @MaND = 'ND000002',
    @MaSP = 'SP000001',
    @SoLuong = 1;
```

### 4. Tạo Đơn Hàng
```sql
EXEC sp_TaoDonHang 
    @MaND = 'ND000002',
    @DiaChiGiaoHang = N'123 Đường ABC, Quận 1, TP.HCM',
    @PhuongThucThanhToan = N'Chuyển khoản',
    @GhiChu = N'Giao giờ hành chính';
```

### 5. Thêm Đánh Giá
```sql
EXEC sp_ThemDanhGia 
    @MaSP = 'SP000001',
    @MaND = 'ND000002',
    @SoSao = 5,
    @NoiDung = N'Sản phẩm rất tuyệt vời!';
```

### 6. Báo Cáo Doanh Thu
```sql
-- Báo cáo doanh thu tháng 10/2024
EXEC sp_BaoCaoDoanhThu 
    @TuNgay = '2024-10-01',
    @DenNgay = '2024-10-31';
```

### 7. Xem Sản Phẩm Bán Chạy
```sql
-- Top 10 sản phẩm bán chạy nhất
EXEC sp_BaoCaoSanPhamBanChay @Top = 10;
```

## Các Nghiệp Vụ Quản Lý Chính

### 1. Nghiệp Vụ Bán Hàng
- Nhân viên/Khách hàng chọn sản phẩm, thêm vào giỏ
- Hệ thống tự động tính tổng tiền
- Khách hàng xác nhận đơn hàng và chọn phương thức thanh toán
- Hệ thống cập nhật tồn kho và lưu thông tin đơn hàng

### 2. Nghiệp Vụ Quản Lý Khách Hàng
- Lưu trữ thông tin khách hàng, địa chỉ
- Theo dõi lịch sử giao dịch
- Xác định khách hàng VIP

### 3. Nghiệp Vụ Quản Lý Tồn Kho
- Theo dõi số lượng tồn của từng sản phẩm
- Cảnh báo khi lượng tồn xuống thấp (< 10)
- Báo cáo sản phẩm cần nhập thêm

### 4. Nghiệp Vụ Báo Cáo – Thống Kê
- Báo cáo doanh thu theo ngày/tháng
- Báo cáo sản phẩm bán chạy
- Báo cáo khách hàng VIP
- Báo cáo tồn kho
- Phân tích lợi nhuận sản phẩm

## Dữ Liệu Mẫu

Hệ thống đã được insert sẵn dữ liệu mẫu:
- **Vai trò**: 3 (Admin, Khách hàng, Nhân viên)
- **Người dùng**: 8
- **Địa chỉ**: 7
- **Danh mục**: 5 (Điện thoại, Laptop, Tablet, Phụ kiện, Đồng hồ)
- **Nhà cung cấp**: 8 (Apple, Samsung, Xiaomi, OPPO, Asus, Dell, HP, Lenovo)
- **Sản phẩm**: 17 (đa dạng các loại)
- **Đơn hàng**: 5
- **Đánh giá**: 5

## Cấu Trúc Thư Mục

```
db/sqlserver/
├── 01_database.sql              # Tạo database
├── 02_tables_new.sql            # Tạo các bảng
├── 03_indexes_views_new.sql     # Tạo indexes và views
├── 04_stored_procedures_new.sql # Tạo stored procedures
├── 05_seed_new.sql              # Insert dữ liệu mẫu
└── 99_sample_queries_new.sql    # Câu truy vấn mẫu
```

## Lưu Ý Quan Trọng

1. **Mã hóa mật khẩu**: Trong production, cần sử dụng bcrypt hoặc hash khác để mã hóa mật khẩu
2. **Constraints**: Đã có đầy đủ CHECK constraints để đảm bảo tính toàn vẹn dữ liệu
3. **Indexes**: Đã tối ưu với indexes trên các trường thường xuyên query
4. **Foreign Keys**: Đã thiết lập đầy đủ ràng buộc khóa ngoại
5. **Triggers**: Có thể bổ sung triggers để tự động cập nhật đánh giá trung bình

## Tác Giả

- **Họ tên**: Đỗ Ngọc Duy
- **MSSV**: B22DCVT097
- **Email**: [Thêm email của bạn]
- **Trường**: [Tên trường của bạn]

## License

Dự án này được tạo cho mục đích học tập.
