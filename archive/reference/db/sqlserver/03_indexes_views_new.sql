-- =============================================
-- File: 03_indexes_views_new.sql
-- Description: Tạo indexes và views cho hệ thống
-- Author: Do Ngoc Duy - B22DCVT097
-- Created: November 2025
-- =============================================

USE WebBanHang;
GO

PRINT '========================================';
PRINT 'Bắt đầu tạo Indexes...';
PRINT '========================================';

-- =============================================
-- INDEXES
-- =============================================

-- Indexes cho bảng NguoiDung
CREATE NONCLUSTERED INDEX IX_NguoiDung_Email 
    ON NguoiDung(Email);
CREATE NONCLUSTERED INDEX IX_NguoiDung_MaVaiTro 
    ON NguoiDung(MaVaiTro);
PRINT 'Đã tạo indexes cho NguoiDung';

-- Indexes cho bảng DiaChi
CREATE NONCLUSTERED INDEX IX_DiaChi_MaND 
    ON DiaChi(MaND);
CREATE NONCLUSTERED INDEX IX_DiaChi_MacDinh 
    ON DiaChi(MacDinh) WHERE MacDinh = 1;
PRINT 'Đã tạo indexes cho DiaChi';

-- Indexes cho bảng SanPham
CREATE NONCLUSTERED INDEX IX_SanPham_MaDM 
    ON SanPham(MaDM);
CREATE NONCLUSTERED INDEX IX_SanPham_MaNCC 
    ON SanPham(MaNCC);
CREATE NONCLUSTERED INDEX IX_SanPham_TrangThai 
    ON SanPham(TrangThai);
CREATE NONCLUSTERED INDEX IX_SanPham_GiaBan 
    ON SanPham(GiaBan);
CREATE NONCLUSTERED INDEX IX_SanPham_TenSP 
    ON SanPham(TenSP);
PRINT 'Đã tạo indexes cho SanPham';

-- Indexes cho bảng GioHang
CREATE NONCLUSTERED INDEX IX_GioHang_MaND 
    ON GioHang(MaND);
PRINT 'Đã tạo indexes cho GioHang';

-- Indexes cho bảng DonHang
CREATE NONCLUSTERED INDEX IX_DonHang_MaND 
    ON DonHang(MaND);
CREATE NONCLUSTERED INDEX IX_DonHang_NgayDat 
    ON DonHang(NgayDat DESC);
CREATE NONCLUSTERED INDEX IX_DonHang_TrangThai 
    ON DonHang(TrangThai);
PRINT 'Đã tạo indexes cho DonHang';

-- Indexes cho bảng DanhGia
CREATE NONCLUSTERED INDEX IX_DanhGia_MaSP 
    ON DanhGia(MaSP);
CREATE NONCLUSTERED INDEX IX_DanhGia_MaND 
    ON DanhGia(MaND);
CREATE NONCLUSTERED INDEX IX_DanhGia_NgayDanhGia 
    ON DanhGia(NgayDanhGia DESC);
PRINT 'Đã tạo indexes cho DanhGia';

-- Indexes cho bảng BaoHanh
CREATE NONCLUSTERED INDEX IX_BaoHanh_MaSP 
    ON BaoHanh(MaSP);
PRINT 'Đã tạo indexes cho BaoHanh';

PRINT '========================================';
PRINT 'Bắt đầu tạo Views...';
PRINT '========================================';

-- =============================================
-- VIEWS
-- =============================================

-- View: Thông tin đầy đủ sản phẩm kèm danh mục và nhà cung cấp
GO
CREATE VIEW vw_SanPhamDayDu AS
SELECT 
    sp.MaSP,
    sp.TenSP,
    sp.MoTa,
    sp.GiaNhap,
    sp.GiaBan,
    sp.SoLuongTon,
    sp.ThoiGianBaoHanh,
    sp.TrangThai,
    sp.HinhAnh,
    sp.DanhGiaTrungBinh,
    sp.SoLuotDanhGia,
    dm.MaDM,
    dm.TenDM,
    dm.MoTaDM,
    ncc.MaNCC,
    ncc.TenNCC,
    ncc.DiaChi AS DiaChiNCC,
    ncc.DienThoai AS DienThoaiNCC,
    ncc.Email AS EmailNCC,
    sp.ManHinh,
    sp.CPU,
    sp.RAM,
    sp.BoNho,
    sp.Camera,
    sp.Pin,
    sp.HeDieuHanh,
    sp.MauSac
FROM SanPham sp
INNER JOIN DanhMucSP dm ON sp.MaDM = dm.MaDM
INNER JOIN NhaCungCap ncc ON sp.MaNCC = ncc.MaNCC;
GO
PRINT 'Đã tạo view vw_SanPhamDayDu';

-- View: Đơn hàng kèm thông tin khách hàng
GO
CREATE VIEW vw_DonHangChiTiet AS
SELECT 
    dh.MaDH,
    dh.NgayDat,
    dh.TongTien,
    dh.TrangThai,
    dh.PhuongThucThanhToan,
    dh.DiaChiGiaoHang,
    dh.GhiChu,
    nd.MaND,
    nd.HoTen,
    nd.Email,
    nd.SoDienThoai,
    vt.TenVaiTro
FROM DonHang dh
INNER JOIN NguoiDung nd ON dh.MaND = nd.MaND
INNER JOIN VaiTro vt ON nd.MaVaiTro = vt.MaVaiTro;
GO
PRINT 'Đã tạo view vw_DonHangChiTiet';

-- View: Chi tiết đơn hàng với thông tin sản phẩm
GO
CREATE VIEW vw_ChiTietDonHangDayDu AS
SELECT 
    ctdh.MaDH,
    ctdh.MaSP,
    ctdh.SoLuong,
    ctdh.DonGia,
    ctdh.ThanhTien,
    sp.TenSP,
    sp.HinhAnh,
    sp.MaDM,
    dm.TenDM,
    dh.NgayDat,
    dh.TrangThai,
    dh.MaND
FROM ChiTietDonHang ctdh
INNER JOIN SanPham sp ON ctdh.MaSP = sp.MaSP
INNER JOIN DanhMucSP dm ON sp.MaDM = dm.MaDM
INNER JOIN DonHang dh ON ctdh.MaDH = dh.MaDH;
GO
PRINT 'Đã tạo view vw_ChiTietDonHangDayDu';

-- View: Giỏ hàng của người dùng
GO
CREATE VIEW vw_GioHangNguoiDung AS
SELECT 
    gh.MaGH,
    gh.MaND,
    gh.NgayTao,
    nd.HoTen,
    nd.Email,
    ctgh.MaSP,
    ctgh.SoLuong,
    sp.TenSP,
    sp.GiaBan,
    sp.HinhAnh,
    sp.TrangThai,
    (ctgh.SoLuong * sp.GiaBan) AS ThanhTien
FROM GioHang gh
INNER JOIN NguoiDung nd ON gh.MaND = nd.MaND
INNER JOIN ChiTietGioHang ctgh ON gh.MaGH = ctgh.MaGH
INNER JOIN SanPham sp ON ctgh.MaSP = sp.MaSP;
GO
PRINT 'Đã tạo view vw_GioHangNguoiDung';

-- View: Đánh giá sản phẩm kèm thông tin người đánh giá
GO
CREATE VIEW vw_DanhGiaSanPham AS
SELECT 
    dg.MaDG,
    dg.MaSP,
    dg.MaND,
    dg.SoSao,
    dg.NoiDung,
    dg.NgayDanhGia,
    dg.DaXacThuc,
    sp.TenSP,
    sp.HinhAnh,
    nd.HoTen AS TenNguoiDung,
    nd.Email
FROM DanhGia dg
INNER JOIN SanPham sp ON dg.MaSP = sp.MaSP
INNER JOIN NguoiDung nd ON dg.MaND = nd.MaND;
GO
PRINT 'Đã tạo view vw_DanhGiaSanPham';

-- View: Sản phẩm bán chạy (top sản phẩm theo doanh số)
GO
CREATE VIEW vw_SanPhamBanChay AS
SELECT TOP 100
    sp.MaSP,
    sp.TenSP,
    sp.GiaBan,
    sp.HinhAnh,
    dm.TenDM,
    SUM(ctdh.SoLuong) AS TongSoLuongBan,
    SUM(ctdh.ThanhTien) AS TongDoanhThu,
    COUNT(DISTINCT ctdh.MaDH) AS SoDonHang
FROM SanPham sp
INNER JOIN ChiTietDonHang ctdh ON sp.MaSP = ctdh.MaSP
INNER JOIN DanhMucSP dm ON sp.MaDM = dm.MaDM
INNER JOIN DonHang dh ON ctdh.MaDH = dh.MaDH
WHERE dh.TrangThai NOT IN (N'Hủy')
GROUP BY sp.MaSP, sp.TenSP, sp.GiaBan, sp.HinhAnh, dm.TenDM
ORDER BY TongDoanhThu DESC;
GO
PRINT 'Đã tạo view vw_SanPhamBanChay';

-- View: Sản phẩm sắp hết hàng (tồn kho thấp)
GO
CREATE VIEW vw_SanPhamSapHetHang AS
SELECT 
    sp.MaSP,
    sp.TenSP,
    sp.SoLuongTon,
    sp.GiaNhap,
    sp.GiaBan,
    dm.TenDM,
    ncc.TenNCC,
    ncc.DienThoai AS DienThoaiNCC
FROM SanPham sp
INNER JOIN DanhMucSP dm ON sp.MaDM = dm.MaDM
INNER JOIN NhaCungCap ncc ON sp.MaNCC = ncc.MaNCC
WHERE sp.SoLuongTon < 10 AND sp.TrangThai = N'Còn hàng';
GO
PRINT 'Đã tạo view vw_SanPhamSapHetHang';

-- View: Thống kê doanh thu theo danh mục
GO
CREATE VIEW vw_DoanhThuTheoDanhMuc AS
SELECT 
    dm.MaDM,
    dm.TenDM,
    COUNT(DISTINCT sp.MaSP) AS SoLuongSanPham,
    SUM(ctdh.SoLuong) AS TongSoLuongBan,
    SUM(ctdh.ThanhTien) AS TongDoanhThu,
    AVG(sp.GiaBan) AS GiaTrungBinh
FROM DanhMucSP dm
LEFT JOIN SanPham sp ON dm.MaDM = sp.MaDM
LEFT JOIN ChiTietDonHang ctdh ON sp.MaSP = ctdh.MaSP
LEFT JOIN DonHang dh ON ctdh.MaDH = dh.MaDH
WHERE dh.TrangThai = N'Hoàn tất' OR dh.TrangThai IS NULL
GROUP BY dm.MaDM, dm.TenDM;
GO
PRINT 'Đã tạo view vw_DoanhThuTheoDanhMuc';

-- View: Khách hàng VIP (mua nhiều nhất)
GO
CREATE VIEW vw_KhachHangVIP AS
SELECT TOP 100
    nd.MaND,
    nd.HoTen,
    nd.Email,
    nd.SoDienThoai,
    COUNT(DISTINCT dh.MaDH) AS TongDonHang,
    SUM(dh.TongTien) AS TongChiTieu,
    AVG(dh.TongTien) AS GiaTriTrungBinhDonHang
FROM NguoiDung nd
INNER JOIN DonHang dh ON nd.MaND = dh.MaND
WHERE dh.TrangThai = N'Hoàn tất'
GROUP BY nd.MaND, nd.HoTen, nd.Email, nd.SoDienThoai
HAVING COUNT(DISTINCT dh.MaDH) >= 1
ORDER BY TongChiTieu DESC;
GO
PRINT 'Đã tạo view vw_KhachHangVIP';

PRINT '========================================';
PRINT 'Hoàn thành tạo Indexes và Views!';
PRINT '========================================';
GO
