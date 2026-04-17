-- =============================================
-- File: 99_sample_queries_new.sql
-- Description: Các câu truy vấn mẫu để test hệ thống
-- Author: Do Ngoc Duy - B22DCVT097
-- Created: November 2025
-- =============================================

USE WebBanHang;
GO

PRINT '========================================';
PRINT 'SAMPLE QUERIES - TEST HỆ THỐNG';
PRINT '========================================';

-- =============================================
-- 1. QUẢN LÝ NGƯỜI DÙNG
-- =============================================

-- 1.1. Xem tất cả người dùng
PRINT '1.1. Danh sách tất cả người dùng:';
SELECT 
    nd.MaND, 
    nd.HoTen, 
    nd.Email, 
    nd.SoDienThoai,
    vt.TenVaiTro,
    nd.NgayDangKy
FROM NguoiDung nd
INNER JOIN VaiTro vt ON nd.MaVaiTro = vt.MaVaiTro
ORDER BY nd.NgayDangKy DESC;
GO

-- 1.2. Xem khách hàng và số đơn hàng của họ
PRINT '1.2. Khách hàng và số đơn hàng:';
SELECT 
    nd.MaND,
    nd.HoTen,
    nd.Email,
    COUNT(dh.MaDH) AS SoDonHang,
    ISNULL(SUM(dh.TongTien), 0) AS TongChiTieu
FROM NguoiDung nd
LEFT JOIN DonHang dh ON nd.MaND = dh.MaND
WHERE nd.MaVaiTro = 'KH'
GROUP BY nd.MaND, nd.HoTen, nd.Email
ORDER BY TongChiTieu DESC;
GO

-- =============================================
-- 2. QUẢN LÝ SẢN PHẨM
-- =============================================

-- 2.1. Xem tất cả sản phẩm với thông tin chi tiết
PRINT '2.1. Danh sách sản phẩm đầy đủ:';
SELECT * FROM vw_SanPhamDayDu
ORDER BY TenDM, TenSP;
GO

-- 2.2. Tìm sản phẩm theo giá
PRINT '2.2. Sản phẩm có giá từ 20-30 triệu:';
EXEC sp_TimKiemSanPham 
    @TuKhoa = NULL,
    @MaDM = NULL,
    @GiaMin = 20000000,
    @GiaMax = 30000000,
    @TrangThai = N'Còn hàng';
GO

-- 2.3. Sản phẩm sắp hết hàng
PRINT '2.3. Sản phẩm sắp hết hàng (tồn kho < 10):';
SELECT * FROM vw_SanPhamSapHetHang;
GO

-- 2.4. Sản phẩm theo danh mục
PRINT '2.4. Sản phẩm theo danh mục Điện thoại:';
SELECT 
    sp.MaSP,
    sp.TenSP,
    sp.GiaBan,
    sp.SoLuongTon,
    sp.TrangThai,
    sp.DanhGiaTrungBinh,
    sp.SoLuotDanhGia
FROM SanPham sp
WHERE sp.MaDM = 'DM01'
ORDER BY sp.DanhGiaTrungBinh DESC;
GO

-- =============================================
-- 3. QUẢN LÝ GIỎ HÀNG
-- =============================================

-- 3.1. Xem giỏ hàng của người dùng
PRINT '3.1. Giỏ hàng của người dùng ND000002:';
SELECT * FROM vw_GioHangNguoiDung
WHERE MaND = 'ND000002';
GO

-- 3.2. Tổng tiền giỏ hàng
PRINT '3.2. Tổng tiền giỏ hàng:';
SELECT 
    gh.MaGH,
    gh.MaND,
    nd.HoTen,
    COUNT(ctgh.MaSP) AS SoSanPham,
    SUM(ctgh.SoLuong) AS TongSoLuong,
    SUM(ctgh.SoLuong * sp.GiaBan) AS TongTien
FROM GioHang gh
INNER JOIN NguoiDung nd ON gh.MaND = nd.MaND
LEFT JOIN ChiTietGioHang ctgh ON gh.MaGH = ctgh.MaGH
LEFT JOIN SanPham sp ON ctgh.MaSP = sp.MaSP
GROUP BY gh.MaGH, gh.MaND, nd.HoTen;
GO

-- =============================================
-- 4. QUẢN LÝ ĐƠN HÀNG
-- =============================================

-- 4.1. Xem tất cả đơn hàng
PRINT '4.1. Danh sách đơn hàng:';
SELECT * FROM vw_DonHangChiTiet
ORDER BY NgayDat DESC;
GO

-- 4.2. Chi tiết đơn hàng cụ thể
PRINT '4.2. Chi tiết đơn hàng DH000001:';
SELECT 
    ctdh.MaDH,
    dh.NgayDat,
    dh.TrangThai,
    ctdh.MaSP,
    sp.TenSP,
    ctdh.SoLuong,
    ctdh.DonGia,
    ctdh.ThanhTien
FROM ChiTietDonHang ctdh
INNER JOIN DonHang dh ON ctdh.MaDH = dh.MaDH
INNER JOIN SanPham sp ON ctdh.MaSP = sp.MaSP
WHERE ctdh.MaDH = 'DH000001';
GO

-- 4.3. Đơn hàng theo trạng thái
PRINT '4.3. Đơn hàng đang chờ xử lý:';
SELECT * FROM vw_DonHangChiTiet
WHERE TrangThai = N'Chờ xử lý';
GO

-- 4.4. Lịch sử đơn hàng của khách hàng
PRINT '4.4. Lịch sử đơn hàng của ND000002:';
EXEC sp_LayLichSuDonHang @MaND = 'ND000002';
GO

-- =============================================
-- 5. QUẢN LÝ ĐÁNH GIÁ
-- =============================================

-- 5.1. Xem tất cả đánh giá
PRINT '5.1. Danh sách đánh giá:';
SELECT * FROM vw_DanhGiaSanPham
ORDER BY NgayDanhGia DESC;
GO

-- 5.2. Đánh giá của một sản phẩm
PRINT '5.2. Đánh giá của sản phẩm SP000001:';
SELECT * FROM vw_DanhGiaSanPham
WHERE MaSP = 'SP000001'
ORDER BY NgayDanhGia DESC;
GO

-- 5.3. Sản phẩm có đánh giá cao nhất
PRINT '5.3. Top 5 sản phẩm được đánh giá cao nhất:';
SELECT TOP 5
    sp.MaSP,
    sp.TenSP,
    dm.TenDM,
    sp.GiaBan,
    sp.DanhGiaTrungBinh,
    sp.SoLuotDanhGia
FROM SanPham sp
INNER JOIN DanhMucSP dm ON sp.MaDM = dm.MaDM
WHERE sp.SoLuotDanhGia > 0
ORDER BY sp.DanhGiaTrungBinh DESC, sp.SoLuotDanhGia DESC;
GO

-- =============================================
-- 6. BÁO CÁO - THỐNG KÊ
-- =============================================

-- 6.1. Báo cáo doanh thu theo ngày
PRINT '6.1. Báo cáo doanh thu tháng 10/2024:';
EXEC sp_BaoCaoDoanhThu 
    @TuNgay = '2024-10-01',
    @DenNgay = '2024-10-31';
GO

-- 6.2. Sản phẩm bán chạy nhất
PRINT '6.2. Top 10 sản phẩm bán chạy nhất:';
EXEC sp_BaoCaoSanPhamBanChay @Top = 10;
GO

-- 6.3. Doanh thu theo danh mục
PRINT '6.3. Doanh thu theo danh mục:';
SELECT * FROM vw_DoanhThuTheoDanhMuc
ORDER BY TongDoanhThu DESC;
GO

-- 6.4. Khách hàng VIP
PRINT '6.4. Khách hàng VIP (mua nhiều nhất):';
SELECT * FROM vw_KhachHangVIP;
GO

-- 6.5. Báo cáo tồn kho
PRINT '6.5. Báo cáo tồn kho:';
EXEC sp_BaoCaoTonKho;
GO

-- 6.6. Thống kê tổng quan hệ thống
PRINT '6.6. Thống kê tổng quan:';
SELECT 
    'Tổng số người dùng' AS ThongKe,
    COUNT(*) AS SoLuong
FROM NguoiDung
UNION ALL
SELECT 
    'Tổng số sản phẩm',
    COUNT(*)
FROM SanPham
UNION ALL
SELECT 
    'Tổng số đơn hàng',
    COUNT(*)
FROM DonHang
UNION ALL
SELECT 
    'Đơn hàng hoàn tất',
    COUNT(*)
FROM DonHang
WHERE TrangThai = N'Hoàn tất'
UNION ALL
SELECT 
    'Tổng doanh thu',
    CAST(SUM(TongTien) AS INT)
FROM DonHang
WHERE TrangThai = N'Hoàn tất';
GO

-- =============================================
-- 7. TEST STORED PROCEDURES
-- =============================================

-- 7.1. Test thêm sản phẩm vào giỏ hàng
PRINT '7.1. Test thêm sản phẩm vào giỏ hàng:';
EXEC sp_ThemVaoGioHang 
    @MaND = 'ND000003',
    @MaSP = 'SP000001',
    @SoLuong = 1;
GO

-- 7.2. Test cập nhật giỏ hàng
PRINT '7.2. Test cập nhật số lượng trong giỏ hàng:';
EXEC sp_CapNhatGioHang 
    @MaGH = 'GH000002',
    @MaSP = 'SP000006',
    @SoLuong = 2;
GO

-- 7.3. Test tạo đơn hàng (comment out vì sẽ tạo đơn thật)
/*
PRINT '7.3. Test tạo đơn hàng:';
EXEC sp_TaoDonHang 
    @MaND = 'ND000002',
    @DiaChiGiaoHang = N'123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP.HCM',
    @PhuongThucThanhToan = N'Chuyển khoản',
    @GhiChu = N'Test tạo đơn hàng';
GO
*/

-- 7.4. Test cập nhật trạng thái đơn hàng
PRINT '7.4. Test cập nhật trạng thái đơn hàng:';
EXEC sp_CapNhatTrangThaiDonHang 
    @MaDH = 'DH000004',
    @TrangThai = N'Đang giao';
GO

-- =============================================
-- 8. COMPLEX QUERIES
-- =============================================

-- 8.1. Sản phẩm bán chạy theo từng danh mục
PRINT '8.1. Sản phẩm bán chạy nhất mỗi danh mục:';
WITH RankedProducts AS (
    SELECT 
        dm.TenDM,
        sp.TenSP,
        SUM(ctdh.SoLuong) AS TongSoLuongBan,
        SUM(ctdh.ThanhTien) AS TongDoanhThu,
        ROW_NUMBER() OVER (PARTITION BY dm.MaDM ORDER BY SUM(ctdh.ThanhTien) DESC) AS RowNum
    FROM DanhMucSP dm
    INNER JOIN SanPham sp ON dm.MaDM = sp.MaDM
    INNER JOIN ChiTietDonHang ctdh ON sp.MaSP = ctdh.MaSP
    INNER JOIN DonHang dh ON ctdh.MaDH = dh.MaDH
    WHERE dh.TrangThai = N'Hoàn tất'
    GROUP BY dm.MaDM, dm.TenDM, sp.TenSP
)
SELECT TenDM, TenSP, TongSoLuongBan, TongDoanhThu
FROM RankedProducts
WHERE RowNum = 1;
GO

-- 8.2. Phân tích xu hướng mua hàng theo tháng
PRINT '8.2. Xu hướng mua hàng theo tháng:';
SELECT 
    YEAR(NgayDat) AS Nam,
    MONTH(NgayDat) AS Thang,
    COUNT(*) AS SoDonHang,
    SUM(TongTien) AS DoanhThu,
    AVG(TongTien) AS GiaTriTrungBinh
FROM DonHang
WHERE TrangThai = N'Hoàn tất'
GROUP BY YEAR(NgayDat), MONTH(NgayDat)
ORDER BY Nam DESC, Thang DESC;
GO

-- 8.3. Khách hàng chưa mua hàng lần nào
PRINT '8.3. Khách hàng đã đăng ký nhưng chưa mua:';
SELECT 
    nd.MaND,
    nd.HoTen,
    nd.Email,
    nd.SoDienThoai,
    nd.NgayDangKy
FROM NguoiDung nd
WHERE nd.MaVaiTro = 'KH'
    AND NOT EXISTS (
        SELECT 1 
        FROM DonHang dh 
        WHERE dh.MaND = nd.MaND
    )
ORDER BY nd.NgayDangKy DESC;
GO

-- 8.4. So sánh giá nhập và giá bán, tính lợi nhuận
PRINT '8.4. Phân tích lợi nhuận sản phẩm:';
SELECT 
    sp.MaSP,
    sp.TenSP,
    dm.TenDM,
    sp.GiaNhap,
    sp.GiaBan,
    sp.GiaBan - sp.GiaNhap AS LoiNhuanDonVi,
    CAST((sp.GiaBan - sp.GiaNhap) * 100.0 / sp.GiaNhap AS DECIMAL(5,2)) AS PhanTramLoiNhuan,
    sp.SoLuongTon,
    (sp.GiaBan - sp.GiaNhap) * sp.SoLuongTon AS LoiNhuanTonKho
FROM SanPham sp
INNER JOIN DanhMucSP dm ON sp.MaDM = dm.MaDM
ORDER BY PhanTramLoiNhuan DESC;
GO

PRINT '========================================';
PRINT 'HOÀN THÀNH TEST HỆ THỐNG!';
PRINT '========================================';
GO
