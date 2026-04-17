-- =============================================
-- File: 05_seed_qlbanhang_sample.sql
-- Description: Seed dữ liệu mẫu chuẩn cho database QLBanHang_3NF
-- Instructions:
--   1. Mở SQL Server Management Studio (SSMS) hoặc Azure Data Studio.
--   2. Kết nối tới instance DUY\SQLEXPRESS09.
--   3. Chạy toàn bộ script này sau khi đã chọn database QLBanHang_3NF.
--   4. Đảm bảo database đang rỗng để tránh trùng dữ liệu (có thể chạy script xóa ở đầu).
-- =============================================

USE QLBanHang_3NF;
GO

PRINT '=== Xóa dữ liệu cũ (nếu có) ===';
DELETE FROM DanhGia;
DELETE FROM ChiTietDonHang;
DELETE FROM DonHang;
DELETE FROM ChiTietGioHang;
DELETE FROM GioHang;
DELETE FROM BaoHanh;
DELETE FROM SanPham;
DELETE FROM NCC;
DELETE FROM DanhMucSP;
DELETE FROM DiaChi;
DELETE FROM NguoiDung;
DELETE FROM VaiTro;
PRINT '--- Hoàn tất xóa dữ liệu cũ ---';

PRINT '=== 1. Chèn dữ liệu VaiTro ===';
INSERT INTO VaiTro (TenVaiTro)
VALUES
  (N'Khách hàng'),
  (N'Admin');
PRINT '--- Đã chèn 2 vai trò ---';

PRINT '=== 2. Chèn dữ liệu NguoiDung ===';
INSERT INTO NguoiDung (HoTen, Email, MatKhau, SoDienThoai, MaVaiTro)
VALUES
  (N'Nguyễn Văn An', 'an.nguyen@example.com', 'hashed_password_123', '0912345678', 1),
  (N'Trần Thị Bình', 'binh.tran@example.com', 'hashed_password_456', '0987654321', 1),
  (N'Admin Cửa Hàng', 'admin@cuahang.com', 'hashed_admin_pass', '0888888888', 2);
PRINT '--- Đã chèn 3 người dùng ---';

PRINT '=== 3. Chèn dữ liệu DiaChi ===';
INSERT INTO DiaChi (MaDiaChi, MaND, DiaChi, LoaiDiaChi, MacDinh)
VALUES
  (1, 1, N'123 Đường ABC, Quận 1, TPHCM', N'Nhà riêng', 1),
  (2, 2, N'456 Đường XYZ, Quận 3, TPHCM', N'Nhà riêng', 1),
  (3, 3, N'789 Đường HQV, Quận Cầu Giấy, Hà Nội', N'Văn phòng', 1);
PRINT '--- Đã chèn 3 địa chỉ ---';

PRINT '=== 4. Chèn dữ liệu DanhMucSP ===';
INSERT INTO DanhMucSP (TenDM, MoTaDM)
VALUES
  (N'Điện thoại', N'Các dòng điện thoại thông minh cao cấp và tầm trung'),
  (N'Laptop', N'Laptop dành cho văn phòng, đồ họa và chơi game'),
  (N'Phụ kiện', N'Bao gồm sạc, cáp, tai nghe, chuột và bàn phím');
PRINT '--- Đã chèn 3 danh mục ---';

PRINT '=== 5. Chèn dữ liệu NCC ===';
INSERT INTO NCC (TenNCC, DiaChi, DienThoai, Email)
VALUES
  (N'Samsung Vina Electronics', N'Khu Công nghệ cao, Quận 9, TPHCM', '02833334444', 'contact@samsung.vn'),
  (N'Apple Việt Nam', N'Tòa nhà Deutsches Haus, Quận 1, TPHCM', '02811112222', 'info@apple.vn'),
  (N'Công ty TNHH Dell Việt Nam', N'Tòa nhà Bitexco, Quận 1, TPHCM', '02855556666', 'support@dell.vn'),
  (N'Nhà phân phối Digiworld', N'195 Nguyễn Thái Bình, Quận 1, TPHCM', '02877778888', 'sales@digiworld.com.vn');
PRINT '--- Đã chèn 4 nhà cung cấp ---';

PRINT '=== 6. Chèn dữ liệu SanPham ===';
INSERT INTO SanPham (TenSP, MoTa, GiaNhap, GiaBan, SoLuongTon, TrangThai, MaDM, MaNCC)
VALUES
  (N'iPhone 17 Pro Max 256GB', N'Chip A19 Bionic, Camera 64MP, màn hình ProMotion 120Hz', 28000000, 32990000, 50, N'Còn hàng', 1, 2),
  (N'Samsung Galaxy Z Fold 7 512GB', N'Màn hình gập, bút S-Pen tích hợp, chip Snapdragon 8 Gen 4', 35000000, 41990000, 30, N'Còn hàng', 1, 1),
  (N'Dell XPS 15 9550', N'Core i9 thế hệ 15, 32GB RAM, 1TB SSD, VGA RTX 5070', 40000000, 47990000, 20, N'Còn hàng', 2, 3),
  (N'MacBook Pro 16 M4 Max', N'Chip M4 Max 16-core CPU, 40-core GPU, 64GB RAM', 55000000, 64990000, 15, N'Còn hàng', 2, 2),
  (N'Sạc nhanh Anker 65W GaN', N'Sạc 3 cổng (2C, 1A) công nghệ GaNPrime', 500000, 750000, 200, N'Còn hàng', 3, 4);
PRINT '--- Đã chèn 5 sản phẩm ---';

PRINT '=== 7. Chèn dữ liệu BaoHanh ===';
INSERT INTO BaoHanh (MaSP, ThoiGianBaoHanh, MoTaBH)
VALUES
  (1, 12, N'Bảo hành chính hãng Apple toàn cầu'),
  (2, 12, N'Bảo hành chính hãng Samsung Việt Nam'),
  (3, 24, N'Bảo hành chính hãng Dell tại Việt Nam'),
  (4, 12, N'Bảo hành chính hãng Apple toàn cầu'),
  (5, 6, N'Bảo hành nhà phân phối Digiworld');
PRINT '--- Đã chèn 5 bản ghi bảo hành ---';

PRINT '=== 8. Chèn dữ liệu GioHang ===';
INSERT INTO GioHang (MaND)
VALUES (1), (2);
PRINT '--- Đã chèn 2 giỏ hàng ---';

PRINT '=== 9. Chèn dữ liệu ChiTietGioHang ===';
INSERT INTO ChiTietGioHang (MaGH, MaSP, SoLuong)
VALUES
  (1, 4, 1),
  (2, 1, 1),
  (2, 5, 2);
PRINT '--- Đã chèn 3 chi tiết giỏ hàng ---';

PRINT '=== 10. Chèn dữ liệu DonHang ===';
INSERT INTO DonHang (MaND, TrangThai, PhuongThucThanhToan, MaDiaChi)
VALUES
  (1, N'Đang giao', N'COD', 1),
  (2, N'Hoàn tất', N'Chuyển khoản', 2);
PRINT '--- Đã chèn 2 đơn hàng ---';

PRINT '=== 11. Chèn dữ liệu ChiTietDonHang ===';
INSERT INTO ChiTietDonHang (MaDH, MaSP, SoLuong, DonGia)
VALUES
  (1, 1, 1, 32990000),
  (2, 3, 1, 47990000),
  (2, 5, 1, 750000);
PRINT '--- Đã chèn 3 chi tiết đơn hàng ---';

PRINT '=== 12. Chèn dữ liệu DanhGia ===';
INSERT INTO DanhGia (MaSP, MaND, SoSao, NoiDung)
VALUES
  (3, 2, 5, N'Dell XPS 15 dùng rất mượt, máy mát, màn hình cực đẹp. Rất hài lòng!'),
  (5, 2, 4, N'Sạc nhanh, nhỏ gọn, nhưng hơi nóng 1 chút.'),
  (1, 1, 5, N'iPhone 17 Pro Max chụp hình đỉnh cao, pin trâu.');
PRINT '--- Đã chèn 3 đánh giá ---';

PRINT '============================================';
PRINT 'HOÀN TẤT SEED DỮ LIỆU MẪU CHO QLBanHang_3NF';
PRINT '============================================';
GO
