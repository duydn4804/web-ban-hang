-- =============================================
-- File: 05_seed_new.sql
-- Description: Insert dữ liệu mẫu cho hệ thống
-- Author: Do Ngoc Duy - B22DCVT097
-- Created: November 2025
-- =============================================

USE WebBanHang;
GO

PRINT '========================================';
PRINT 'Bắt đầu insert dữ liệu mẫu...';
PRINT '========================================';

-- =============================================
-- VaiTro
-- =============================================
INSERT INTO VaiTro (MaVaiTro, TenVaiTro) VALUES
('ADMIN', N'Admin'),
('KH', N'Khách hàng'),
('NV', N'Nhân viên');
PRINT 'Đã insert VaiTro: 3 records';

-- =============================================
-- NguoiDung (Mật khẩu: "password123" - trong thực tế cần mã hóa)
-- =============================================
INSERT INTO NguoiDung (MaND, HoTen, Email, MatKhau, SoDienThoai, MaVaiTro) VALUES
('ND000001', N'Nguyễn Văn Admin', 'admin@techstore.vn', 'hashed_password_123', '0901234567', 'ADMIN'),
('ND000002', N'Trần Thị Hương', 'huong.tran@gmail.com', 'hashed_password_123', '0912345678', 'KH'),
('ND000003', N'Lê Văn Minh', 'minh.le@gmail.com', 'hashed_password_123', '0923456789', 'KH'),
('ND000004', N'Phạm Thị Lan', 'lan.pham@gmail.com', 'hashed_password_123', '0934567890', 'KH'),
('ND000005', N'Hoàng Văn Đức', 'duc.hoang@gmail.com', 'hashed_password_123', '0945678901', 'NV'),
('ND000006', N'Nguyễn Thị Mai', 'mai.nguyen@gmail.com', 'hashed_password_123', '0956789012', 'KH'),
('ND000007', N'Đỗ Văn Tùng', 'tung.do@gmail.com', 'hashed_password_123', '0967890123', 'KH'),
('ND000008', N'Vũ Thị Hà', 'ha.vu@gmail.com', 'hashed_password_123', '0978901234', 'KH');
PRINT 'Đã insert NguoiDung: 8 records';

-- =============================================
-- DiaChi
-- =============================================
INSERT INTO DiaChi (MaDiaChi, MaND, DiaChi, LoaiDiaChi, MacDinh) VALUES
('DC000001', 'ND000002', N'123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP.HCM', N'Nhà riêng', 1),
('DC000002', 'ND000002', N'456 Đường Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP.HCM', N'Văn phòng', 0),
('DC000003', 'ND000003', N'789 Đường Trần Hưng Đạo, Phường Cầu Kho, Quận 1, TP.HCM', N'Nhà riêng', 1),
('DC000004', 'ND000004', N'321 Đường Võ Văn Tần, Phường 6, Quận 3, TP.HCM', N'Nhà riêng', 1),
('DC000005', 'ND000006', N'654 Đường Cách Mạng Tháng 8, Phường 5, Quận 3, TP.HCM', N'Nhà riêng', 1),
('DC000006', 'ND000007', N'987 Đường Lý Thường Kiệt, Phường 7, Quận Tân Bình, TP.HCM', N'Nhà riêng', 1),
('DC000007', 'ND000008', N'147 Đường Hoàng Văn Thụ, Phường 8, Quận Phú Nhuận, TP.HCM', N'Nhà riêng', 1);
PRINT 'Đã insert DiaChi: 7 records';

-- =============================================
-- DanhMucSP
-- =============================================
INSERT INTO DanhMucSP (MaDM, TenDM, MoTaDM, Icon) VALUES
('DM01', N'Điện thoại', N'Điện thoại di động thông minh các loại', N'📱'),
('DM02', N'Laptop', N'Máy tính xách tay, laptop', N'💻'),
('DM03', N'Tablet', N'Máy tính bảng', N'📱'),
('DM04', N'Phụ kiện', N'Phụ kiện điện thoại, laptop', N'🎧'),
('DM05', N'Đồng hồ thông minh', N'Smartwatch các loại', N'⌚');
PRINT 'Đã insert DanhMucSP: 5 records';

-- =============================================
-- NhaCungCap
-- =============================================
INSERT INTO NhaCungCap (MaNCC, TenNCC, DiaChi, DienThoai, Email) VALUES
('NCC01', N'Apple Vietnam', N'Hanoi, Vietnam', '0243.123.4567', 'contact@apple.vn'),
('NCC02', N'Samsung Vietnam', N'Ho Chi Minh City, Vietnam', '0283.123.4567', 'info@samsung.vn'),
('NCC03', N'Xiaomi Vietnam', N'Hanoi, Vietnam', '0243.234.5678', 'support@xiaomi.vn'),
('NCC04', N'OPPO Vietnam', N'Ho Chi Minh City, Vietnam', '0283.234.5678', 'contact@oppo.vn'),
('NCC05', N'Asus Vietnam', N'Hanoi, Vietnam', '0243.345.6789', 'info@asus.vn'),
('NCC06', N'Dell Vietnam', N'Ho Chi Minh City, Vietnam', '0283.345.6789', 'support@dell.vn'),
('NCC07', N'HP Vietnam', N'Hanoi, Vietnam', '0243.456.7890', 'contact@hp.vn'),
('NCC08', N'Lenovo Vietnam', N'Ho Chi Minh City, Vietnam', '0283.456.7890', 'info@lenovo.vn');
PRINT 'Đã insert NhaCungCap: 8 records';

-- =============================================
-- SanPham
-- =============================================
INSERT INTO SanPham (MaSP, TenSP, MoTa, GiaNhap, GiaBan, SoLuongTon, ThoiGianBaoHanh, TrangThai, MaDM, MaNCC, HinhAnh, ManHinh, CPU, RAM, BoNho, Camera, Pin, HeDieuHanh, MauSac) VALUES
-- Điện thoại
('SP000001', N'iPhone 15 Pro Max', N'iPhone 15 Pro Max 256GB - Titan Tự Nhiên', 28000000, 33990000, 50, 12, N'Còn hàng', 'DM01', 'NCC01', 'iphone-15-pro-max.jpg', N'6.7" Super Retina XDR', N'Apple A17 Pro', N'8GB', N'256GB', N'Camera chính 48MP', N'4422 mAh', N'iOS 17', N'Titan Tự Nhiên'),
('SP000002', N'Samsung Galaxy S24 Ultra', N'Samsung Galaxy S24 Ultra 12GB/256GB', 26000000, 31990000, 45, 12, N'Còn hàng', 'DM01', 'NCC02', 'samsung-s24-ultra.jpg', N'6.8" Dynamic AMOLED 2X', N'Snapdragon 8 Gen 3', N'12GB', N'256GB', N'Camera chính 200MP', N'5000 mAh', N'Android 14', N'Titanium Gray'),
('SP000003', N'Xiaomi 14 Ultra', N'Xiaomi 14 Ultra 16GB/512GB', 22000000, 27990000, 30, 18, N'Còn hàng', 'DM01', 'NCC03', 'xiaomi-14-ultra.jpg', N'6.73" AMOLED', N'Snapdragon 8 Gen 3', N'16GB', N'512GB', N'Camera chính 50MP', N'5000 mAh', N'Android 14', N'Đen'),
('SP000004', N'OPPO Find X7 Ultra', N'OPPO Find X7 Ultra 16GB/512GB', 21000000, 25990000, 25, 12, N'Còn hàng', 'DM01', 'NCC04', 'oppo-find-x7.jpg', N'6.82" AMOLED', N'Snapdragon 8 Gen 3', N'16GB', N'512GB', N'Camera chính 50MP', N'5000 mAh', N'Android 14', N'Đen'),
('SP000005', N'iPhone 14 Pro', N'iPhone 14 Pro 128GB - Tím', 20000000, 24990000, 40, 12, N'Còn hàng', 'DM01', 'NCC01', 'iphone-14-pro.jpg', N'6.1" Super Retina XDR', N'Apple A16 Bionic', N'6GB', N'128GB', N'Camera chính 48MP', N'3200 mAh', N'iOS 16', N'Tím'),

-- Laptop
('SP000006', N'MacBook Pro 14 M3', N'MacBook Pro 14" M3 8GB/512GB', 42000000, 49990000, 20, 12, N'Còn hàng', 'DM02', 'NCC01', 'macbook-pro-14-m3.jpg', N'14.2" Liquid Retina XDR', N'Apple M3', N'8GB', N'512GB', NULL, NULL, N'macOS Sonoma', N'Space Gray'),
('SP000007', N'Dell XPS 15', N'Dell XPS 15 9530 i7/16GB/512GB RTX 4050', 38000000, 45990000, 15, 12, N'Còn hàng', 'DM02', 'NCC06', 'dell-xps-15.jpg', N'15.6" FHD+', N'Intel Core i7-13700H', N'16GB', N'512GB', NULL, NULL, N'Windows 11', N'Bạc'),
('SP000008', N'Asus ROG Zephyrus G14', N'Asus ROG Zephyrus G14 Ryzen 9/16GB/1TB RTX 4060', 35000000, 42990000, 18, 24, N'Còn hàng', 'DM02', 'NCC05', 'asus-rog-g14.jpg', N'14" QHD 165Hz', N'AMD Ryzen 9 7940HS', N'16GB', N'1TB', NULL, NULL, N'Windows 11', N'Đen'),
('SP000009', N'HP Envy x360', N'HP Envy x360 15 i7/16GB/512GB', 22000000, 27990000, 22, 12, N'Còn hàng', 'DM02', 'NCC07', 'hp-envy-x360.jpg', N'15.6" FHD Touch', N'Intel Core i7-1355U', N'16GB', N'512GB', NULL, NULL, N'Windows 11', N'Bạc'),
('SP000010', N'Lenovo ThinkPad X1 Carbon', N'Lenovo ThinkPad X1 Carbon Gen 11 i7/16GB/512GB', 33000000, 39990000, 12, 12, N'Còn hàng', 'DM02', 'NCC08', 'lenovo-x1-carbon.jpg', N'14" WUXGA', N'Intel Core i7-1365U', N'16GB', N'512GB', NULL, NULL, N'Windows 11 Pro', N'Đen'),

-- Tablet
('SP000011', N'iPad Pro 12.9 M2', N'iPad Pro 12.9" M2 WiFi 128GB', 24000000, 29990000, 25, 12, N'Còn hàng', 'DM03', 'NCC01', 'ipad-pro-12-9.jpg', N'12.9" Liquid Retina XDR', N'Apple M2', N'8GB', N'128GB', N'Camera 12MP', N'10758 mAh', N'iPadOS 17', N'Space Gray'),
('SP000012', N'Samsung Galaxy Tab S9 Ultra', N'Samsung Galaxy Tab S9 Ultra 12GB/256GB', 22000000, 27990000, 20, 12, N'Còn hàng', 'DM03', 'NCC02', 'samsung-tab-s9.jpg', N'14.6" Dynamic AMOLED 2X', N'Snapdragon 8 Gen 2', N'12GB', N'256GB', N'Camera 13MP', N'11200 mAh', N'Android 13', N'Graphite'),

-- Phụ kiện
('SP000013', N'AirPods Pro 2', N'Apple AirPods Pro 2 (USB-C)', 4500000, 5990000, 100, 12, N'Còn hàng', 'DM04', 'NCC01', 'airpods-pro-2.jpg', NULL, NULL, NULL, NULL, NULL, NULL, NULL, N'Trắng'),
('SP000014', N'Samsung Galaxy Buds2 Pro', N'Samsung Galaxy Buds2 Pro', 3200000, 4290000, 80, 12, N'Còn hàng', 'DM04', 'NCC02', 'galaxy-buds2-pro.jpg', NULL, NULL, NULL, NULL, NULL, NULL, NULL, N'Graphite'),
('SP000015', N'Cáp USB-C to Lightning', N'Cáp sạc nhanh Apple USB-C to Lightning 1m', 350000, 590000, 200, 6, N'Còn hàng', 'DM04', 'NCC01', 'usbc-lightning.jpg', NULL, NULL, NULL, NULL, NULL, NULL, NULL, N'Trắng'),

-- Đồng hồ
('SP000016', N'Apple Watch Series 9', N'Apple Watch Series 9 GPS 45mm', 8500000, 10990000, 35, 12, N'Còn hàng', 'DM05', 'NCC01', 'apple-watch-9.jpg', N'1.9" Retina LTPO OLED', N'Apple S9', N'1GB', N'64GB', NULL, N'430 mAh', N'watchOS 10', N'Midnight'),
('SP000017', N'Samsung Galaxy Watch6', N'Samsung Galaxy Watch6 Classic 43mm', 6500000, 8490000, 30, 12, N'Còn hàng', 'DM05', 'NCC02', 'galaxy-watch6.jpg', N'1.3" Super AMOLED', N'Exynos W930', N'2GB', N'16GB', NULL, N'300 mAh', N'Wear OS 4', N'Graphite');

PRINT 'Đã insert SanPham: 17 records';

-- =============================================
-- BaoHanh
-- =============================================
INSERT INTO BaoHanh (MaBH, MaSP, ThoiGianBaoHanh, MoTaBH, NgayBatDau, NgayKetThuc) VALUES
('BH000001', 'SP000001', 12, N'Bảo hành chính hãng Apple 12 tháng', '2024-01-01', '2025-01-01'),
('BH000002', 'SP000002', 12, N'Bảo hành chính hãng Samsung 12 tháng', '2024-01-01', '2025-01-01'),
('BH000003', 'SP000006', 12, N'Bảo hành chính hãng Apple 12 tháng', '2024-01-01', '2025-01-01'),
('BH000004', 'SP000007', 12, N'Bảo hành chính hãng Dell 12 tháng', '2024-01-01', '2025-01-01'),
('BH000005', 'SP000008', 24, N'Bảo hành chính hãng Asus 24 tháng', '2024-01-01', '2026-01-01');
PRINT 'Đã insert BaoHanh: 5 records';

-- =============================================
-- GioHang
-- =============================================
INSERT INTO GioHang (MaGH, MaND, NgayTao) VALUES
('GH000001', 'ND000002', '2024-11-01'),
('GH000002', 'ND000003', '2024-11-05'),
('GH000003', 'ND000004', '2024-11-08');
PRINT 'Đã insert GioHang: 3 records';

-- =============================================
-- ChiTietGioHang
-- =============================================
INSERT INTO ChiTietGioHang (MaGH, MaSP, SoLuong) VALUES
('GH000001', 'SP000001', 1),
('GH000001', 'SP000013', 2),
('GH000002', 'SP000006', 1),
('GH000003', 'SP000002', 1),
('GH000003', 'SP000014', 1);
PRINT 'Đã insert ChiTietGioHang: 5 records';

-- =============================================
-- DonHang
-- =============================================
INSERT INTO DonHang (MaDH, MaND, NgayDat, TongTien, TrangThai, PhuongThucThanhToan, DiaChiGiaoHang, GhiChu) VALUES
('DH000001', 'ND000002', '2024-10-15', 33990000, N'Hoàn tất', N'Chuyển khoản', N'123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP.HCM', N'Giao giờ hành chính'),
('DH000002', 'ND000003', '2024-10-20', 49990000, N'Hoàn tất', N'COD', N'789 Đường Trần Hưng Đạo, Phường Cầu Kho, Quận 1, TP.HCM', NULL),
('DH000003', 'ND000004', '2024-10-25', 36280000, N'Đang giao', N'Ví điện tử', N'321 Đường Võ Văn Tần, Phường 6, Quận 3, TP.HCM', N'Gọi trước khi giao'),
('DH000004', 'ND000006', '2024-11-01', 27990000, N'Đã xác nhận', N'Chuyển khoản', N'654 Đường Cách Mạng Tháng 8, Phường 5, Quận 3, TP.HCM', NULL),
('DH000005', 'ND000007', '2024-11-05', 45990000, N'Chờ xử lý', N'COD', N'987 Đường Lý Thường Kiệt, Phường 7, Quận Tân Bình, TP.HCM', NULL);
PRINT 'Đã insert DonHang: 5 records';

-- =============================================
-- ChiTietDonHang
-- =============================================
INSERT INTO ChiTietDonHang (MaDH, MaSP, SoLuong, DonGia, ThanhTien) VALUES
-- Đơn hàng 1
('DH000001', 'SP000001', 1, 33990000, 33990000),
-- Đơn hàng 2
('DH000002', 'SP000006', 1, 49990000, 49990000),
-- Đơn hàng 3
('DH000003', 'SP000002', 1, 31990000, 31990000),
('DH000003', 'SP000014', 1, 4290000, 4290000),
-- Đơn hàng 4
('DH000004', 'SP000003', 1, 27990000, 27990000),
-- Đơn hàng 5
('DH000005', 'SP000007', 1, 45990000, 45990000);
PRINT 'Đã insert ChiTietDonHang: 6 records';

-- =============================================
-- DanhGia
-- =============================================
INSERT INTO DanhGia (MaDG, MaSP, MaND, SoSao, NoiDung, NgayDanhGia, DaXacThuc) VALUES
('DG000001', 'SP000001', 'ND000002', 5, N'Sản phẩm rất tuyệt vời! Màn hình đẹp, hiệu năng mạnh mẽ.', '2024-10-20', 1),
('DG000002', 'SP000006', 'ND000003', 5, N'MacBook Pro M3 quá đỉnh! Làm việc cực mượt.', '2024-10-25', 1),
('DG000003', 'SP000002', 'ND000004', 4, N'Samsung S24 Ultra rất tốt, camera chụp ảnh đẹp.', '2024-10-30', 1),
('DG000004', 'SP000001', 'ND000006', 5, N'iPhone 15 Pro Max xứng đáng với giá tiền!', '2024-11-01', 0),
('DG000005', 'SP000003', 'ND000007', 4, N'Xiaomi 14 Ultra camera tốt, pin trâu.', '2024-11-03', 0);
PRINT 'Đã insert DanhGia: 5 records';

-- Cập nhật đánh giá trung bình cho sản phẩm
UPDATE SanPham
SET 
    DanhGiaTrungBinh = (
        SELECT AVG(CAST(SoSao AS DECIMAL(3,2)))
        FROM DanhGia
        WHERE DanhGia.MaSP = SanPham.MaSP
    ),
    SoLuotDanhGia = (
        SELECT COUNT(*)
        FROM DanhGia
        WHERE DanhGia.MaSP = SanPham.MaSP
    );
PRINT 'Đã cập nhật đánh giá trung bình cho sản phẩm';

PRINT '========================================';
PRINT 'Hoàn thành insert dữ liệu mẫu!';
PRINT 'Tổng kết:';
PRINT '  - VaiTro: 3 records';
PRINT '  - NguoiDung: 8 records';
PRINT '  - DiaChi: 7 records';
PRINT '  - DanhMucSP: 5 records';
PRINT '  - NhaCungCap: 8 records';
PRINT '  - SanPham: 17 records';
PRINT '  - BaoHanh: 5 records';
PRINT '  - GioHang: 3 records';
PRINT '  - ChiTietGioHang: 5 records';
PRINT '  - DonHang: 5 records';
PRINT '  - ChiTietDonHang: 6 records';
PRINT '  - DanhGia: 5 records';
PRINT '========================================';
GO
