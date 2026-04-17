-- =============================================
-- File: 02_tables_new.sql
-- Description: Tạo tất cả các bảng cho hệ thống Web bán hàng
-- Thiết kế theo yêu cầu mới
-- Author: Do Ngoc Duy - B22DCVT097
-- Created: November 2025
-- =============================================

USE WebBanHang;
GO

-- Drop existing tables if they exist (in reverse order of dependencies)
IF OBJECT_ID('DanhGia', 'U') IS NOT NULL DROP TABLE DanhGia;
IF OBJECT_ID('BaoHanh', 'U') IS NOT NULL DROP TABLE BaoHanh;
IF OBJECT_ID('ChiTietDonHang', 'U') IS NOT NULL DROP TABLE ChiTietDonHang;
IF OBJECT_ID('DonHang', 'U') IS NOT NULL DROP TABLE DonHang;
IF OBJECT_ID('ChiTietGioHang', 'U') IS NOT NULL DROP TABLE ChiTietGioHang;
IF OBJECT_ID('GioHang', 'U') IS NOT NULL DROP TABLE GioHang;
IF OBJECT_ID('SanPham', 'U') IS NOT NULL DROP TABLE SanPham;
IF OBJECT_ID('NhaCungCap', 'U') IS NOT NULL DROP TABLE NhaCungCap;
IF OBJECT_ID('DanhMucSP', 'U') IS NOT NULL DROP TABLE DanhMucSP;
IF OBJECT_ID('DiaChi', 'U') IS NOT NULL DROP TABLE DiaChi;
IF OBJECT_ID('NguoiDung', 'U') IS NOT NULL DROP TABLE NguoiDung;
IF OBJECT_ID('VaiTro', 'U') IS NOT NULL DROP TABLE VaiTro;
GO

PRINT '========================================';
PRINT 'Bắt đầu tạo các bảng...';
PRINT '========================================';

-- =============================================
-- 1.2.10 VaiTro (Vai trò)
-- Mô tả: Lưu trữ các vai trò trong hệ thống
-- =============================================
CREATE TABLE VaiTro (
    MaVaiTro NVARCHAR(10) NOT NULL,
    TenVaiTro NVARCHAR(50) NOT NULL,
    
    CONSTRAINT PK_VaiTro PRIMARY KEY (MaVaiTro),
    CONSTRAINT CK_VaiTro_TenVaiTro CHECK (TenVaiTro IN (N'Admin', N'Khách hàng', N'Nhân viên'))
);
PRINT 'Đã tạo bảng VaiTro';

-- =============================================
-- 1.2.1 NguoiDung (Người dùng)
-- Mô tả: Lưu trữ thông tin người dùng của hệ thống
-- =============================================
CREATE TABLE NguoiDung (
    MaND NVARCHAR(20) NOT NULL,
    HoTen NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) NOT NULL,
    MatKhau NVARCHAR(255) NOT NULL, -- Mật khẩu đã mã hóa (bcrypt/hash)
    SoDienThoai NVARCHAR(15) NULL,
    NgayDangKy DATETIME NOT NULL DEFAULT GETDATE(),
    MaVaiTro NVARCHAR(10) NOT NULL,
    
    CONSTRAINT PK_NguoiDung PRIMARY KEY (MaND),
    CONSTRAINT UQ_NguoiDung_Email UNIQUE (Email),
    CONSTRAINT FK_NguoiDung_VaiTro FOREIGN KEY (MaVaiTro) 
        REFERENCES VaiTro(MaVaiTro) ON DELETE CASCADE ON UPDATE CASCADE
);
PRINT 'Đã tạo bảng NguoiDung';

-- =============================================
-- 1.2.11 DiaChi (Địa chỉ)
-- Mô tả: Lưu trữ các địa chỉ của người dùng
-- =============================================
CREATE TABLE DiaChi (
    MaDiaChi NVARCHAR(20) NOT NULL,
    MaND NVARCHAR(20) NOT NULL,
    DiaChi NVARCHAR(500) NOT NULL,
    LoaiDiaChi NVARCHAR(20) NOT NULL DEFAULT N'Nhà riêng',
    MacDinh BIT NOT NULL DEFAULT 0, -- 0: không phải địa chỉ mặc định, 1: địa chỉ mặc định
    
    CONSTRAINT PK_DiaChi PRIMARY KEY (MaDiaChi),
    CONSTRAINT FK_DiaChi_NguoiDung FOREIGN KEY (MaND) 
        REFERENCES NguoiDung(MaND) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT CK_DiaChi_LoaiDiaChi CHECK (LoaiDiaChi IN (N'Nhà riêng', N'Văn phòng', N'Khác'))
);
PRINT 'Đã tạo bảng DiaChi';

-- =============================================
-- 1.2.2 DanhMucSP (Danh mục sản phẩm)
-- Mô tả: Lưu trữ các danh mục sản phẩm
-- =============================================
CREATE TABLE DanhMucSP (
    MaDM NVARCHAR(10) NOT NULL,
    TenDM NVARCHAR(100) NOT NULL,
    MoTaDM NVARCHAR(500) NULL,
    Icon NVARCHAR(50) NULL, -- Icon unicode hoặc emoji (📱, 💻, etc.)
    
    CONSTRAINT PK_DanhMucSP PRIMARY KEY (MaDM),
    CONSTRAINT UQ_DanhMucSP_TenDM UNIQUE (TenDM)
);
PRINT 'Đã tạo bảng DanhMucSP';

-- =============================================
-- 1.2.3 NhaCungCap (Nhà cung cấp)
-- Mô tả: Lưu trữ thông tin nhà cung cấp
-- =============================================
CREATE TABLE NhaCungCap (
    MaNCC NVARCHAR(10) NOT NULL,
    TenNCC NVARCHAR(200) NOT NULL,
    DiaChi NVARCHAR(500) NULL,
    DienThoai NVARCHAR(15) NULL,
    Email NVARCHAR(100) NULL,
    
    CONSTRAINT PK_NhaCungCap PRIMARY KEY (MaNCC),
    CONSTRAINT UQ_NhaCungCap_TenNCC UNIQUE (TenNCC),
    CONSTRAINT CK_NhaCungCap_Email CHECK (Email LIKE '%_@__%.__%')
);
PRINT 'Đã tạo bảng NhaCungCap';

-- =============================================
-- 1.2.4 SanPham (Sản phẩm)
-- Mô tả: Lưu trữ thông tin sản phẩm
-- =============================================
CREATE TABLE SanPham (
    MaSP NVARCHAR(20) NOT NULL,
    TenSP NVARCHAR(200) NOT NULL,
    MoTa NVARCHAR(MAX) NULL,
    GiaNhap DECIMAL(18,2) NOT NULL,
    GiaBan DECIMAL(18,2) NOT NULL,
    SoLuongTon INT NOT NULL DEFAULT 0,
    ThoiGianBaoHanh INT NULL, -- Thời gian bảo hành (tháng)
    TrangThai NVARCHAR(30) NOT NULL DEFAULT N'Còn hàng',
    MaDM NVARCHAR(10) NOT NULL,
    MaNCC NVARCHAR(10) NOT NULL,
    HinhAnh NVARCHAR(500) NULL,
    
    -- Thông số kỹ thuật (có thể lưu dưới dạng JSON trong SQL Server 2016+)
    ManHinh NVARCHAR(200) NULL,
    CPU NVARCHAR(200) NULL,
    RAM NVARCHAR(100) NULL,
    BoNho NVARCHAR(100) NULL,
    Camera NVARCHAR(200) NULL,
    Pin NVARCHAR(100) NULL,
    HeDieuHanh NVARCHAR(100) NULL,
    MauSac NVARCHAR(100) NULL,
    
    -- Trường tính toán từ đánh giá
    DanhGiaTrungBinh DECIMAL(3,2) NULL DEFAULT 0, -- 0.00 - 5.00
    SoLuotDanhGia INT NULL DEFAULT 0,
    
    CONSTRAINT PK_SanPham PRIMARY KEY (MaSP),
    CONSTRAINT FK_SanPham_DanhMucSP FOREIGN KEY (MaDM) 
        REFERENCES DanhMucSP(MaDM) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT FK_SanPham_NhaCungCap FOREIGN KEY (MaNCC) 
        REFERENCES NhaCungCap(MaNCC) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT CK_SanPham_GiaBan CHECK (GiaBan >= GiaNhap),
    CONSTRAINT CK_SanPham_SoLuongTon CHECK (SoLuongTon >= 0),
    CONSTRAINT CK_SanPham_TrangThai CHECK (TrangThai IN (N'Còn hàng', N'Hết hàng', N'Ngừng kinh doanh')),
    CONSTRAINT CK_SanPham_DanhGia CHECK (DanhGiaTrungBinh >= 0 AND DanhGiaTrungBinh <= 5)
);
PRINT 'Đã tạo bảng SanPham';

-- =============================================
-- 1.2.12 BaoHanh (Bảo hành)
-- Mô tả: Lưu trữ thông tin bảo hành sản phẩm
-- =============================================
CREATE TABLE BaoHanh (
    MaBH NVARCHAR(20) NOT NULL,
    MaSP NVARCHAR(20) NOT NULL,
    ThoiGianBaoHanh INT NOT NULL, -- Thời gian bảo hành (tháng)
    MoTaBH NVARCHAR(500) NULL,
    NgayBatDau DATE NULL,
    NgayKetThuc DATE NULL,
    
    CONSTRAINT PK_BaoHanh PRIMARY KEY (MaBH),
    CONSTRAINT FK_BaoHanh_SanPham FOREIGN KEY (MaSP) 
        REFERENCES SanPham(MaSP) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT CK_BaoHanh_ThoiGian CHECK (ThoiGianBaoHanh > 0)
);
PRINT 'Đã tạo bảng BaoHanh';

-- =============================================
-- 1.2.5 GioHang (Giỏ hàng)
-- Mô tả: Lưu trữ giỏ hàng của người dùng
-- =============================================
CREATE TABLE GioHang (
    MaGH NVARCHAR(20) NOT NULL,
    MaND NVARCHAR(20) NOT NULL,
    NgayTao DATETIME NOT NULL DEFAULT GETDATE(),
    
    CONSTRAINT PK_GioHang PRIMARY KEY (MaGH),
    CONSTRAINT FK_GioHang_NguoiDung FOREIGN KEY (MaND) 
        REFERENCES NguoiDung(MaND) ON DELETE CASCADE ON UPDATE CASCADE
);
PRINT 'Đã tạo bảng GioHang';

-- =============================================
-- 1.2.6 ChiTietGioHang (Chi tiết giỏ hàng)
-- Mô tả: Lưu trữ các sản phẩm trong giỏ hàng
-- =============================================
CREATE TABLE ChiTietGioHang (
    MaGH NVARCHAR(20) NOT NULL,
    MaSP NVARCHAR(20) NOT NULL,
    SoLuong INT NOT NULL DEFAULT 1,
    
    CONSTRAINT PK_ChiTietGioHang PRIMARY KEY (MaGH, MaSP),
    CONSTRAINT FK_ChiTietGioHang_GioHang FOREIGN KEY (MaGH) 
        REFERENCES GioHang(MaGH) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT FK_ChiTietGioHang_SanPham FOREIGN KEY (MaSP) 
        REFERENCES SanPham(MaSP) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT CK_ChiTietGioHang_SoLuong CHECK (SoLuong > 0)
);
PRINT 'Đã tạo bảng ChiTietGioHang';

-- =============================================
-- 1.2.7 DonHang (Đơn hàng)
-- Mô tả: Lưu trữ thông tin đơn hàng
-- =============================================
CREATE TABLE DonHang (
    MaDH NVARCHAR(20) NOT NULL,
    MaND NVARCHAR(20) NOT NULL,
    NgayDat DATETIME NOT NULL DEFAULT GETDATE(),
    TongTien DECIMAL(18,2) NOT NULL,
    TrangThai NVARCHAR(30) NOT NULL DEFAULT N'Chờ xử lý',
    PhuongThucThanhToan NVARCHAR(30) NOT NULL,
    DiaChiGiaoHang NVARCHAR(500) NOT NULL,
    GhiChu NVARCHAR(500) NULL,
    
    CONSTRAINT PK_DonHang PRIMARY KEY (MaDH),
    CONSTRAINT FK_DonHang_NguoiDung FOREIGN KEY (MaND) 
        REFERENCES NguoiDung(MaND) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT CK_DonHang_TongTien CHECK (TongTien >= 0),
    CONSTRAINT CK_DonHang_TrangThai CHECK (TrangThai IN (
        N'Chờ xử lý', N'Đã xác nhận', N'Đang giao', N'Hoàn tất', N'Hủy'
    )),
    CONSTRAINT CK_DonHang_PhuongThuc CHECK (PhuongThucThanhToan IN (
        N'COD', N'Chuyển khoản', N'Ví điện tử'
    ))
);
PRINT 'Đã tạo bảng DonHang';

-- =============================================
-- 1.2.8 ChiTietDonHang (Chi tiết đơn hàng)
-- Mô tả: Lưu trữ các sản phẩm trong đơn hàng
-- =============================================
CREATE TABLE ChiTietDonHang (
    MaDH NVARCHAR(20) NOT NULL,
    MaSP NVARCHAR(20) NOT NULL,
    SoLuong INT NOT NULL,
    DonGia DECIMAL(18,2) NOT NULL, -- Giá tại thời điểm đặt hàng
    ThanhTien DECIMAL(18,2) NOT NULL, -- = SoLuong × DonGia
    
    CONSTRAINT PK_ChiTietDonHang PRIMARY KEY (MaDH, MaSP),
    CONSTRAINT FK_ChiTietDonHang_DonHang FOREIGN KEY (MaDH) 
        REFERENCES DonHang(MaDH) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT FK_ChiTietDonHang_SanPham FOREIGN KEY (MaSP) 
        REFERENCES SanPham(MaSP) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT CK_ChiTietDonHang_SoLuong CHECK (SoLuong > 0),
    CONSTRAINT CK_ChiTietDonHang_DonGia CHECK (DonGia >= 0),
    CONSTRAINT CK_ChiTietDonHang_ThanhTien CHECK (ThanhTien >= 0)
);
PRINT 'Đã tạo bảng ChiTietDonHang';

-- =============================================
-- 1.2.9 DanhGia (Đánh giá sản phẩm)
-- Mô tả: Lưu trữ đánh giá của khách hàng về sản phẩm
-- =============================================
CREATE TABLE DanhGia (
    MaDG NVARCHAR(20) NOT NULL,
    MaSP NVARCHAR(20) NOT NULL,
    MaND NVARCHAR(20) NOT NULL,
    SoSao INT NOT NULL, -- 1-5 sao
    NoiDung NVARCHAR(MAX) NULL,
    NgayDanhGia DATETIME NOT NULL DEFAULT GETDATE(),
    DaXacThuc BIT NOT NULL DEFAULT 0, -- 0: chưa xác thực, 1: đã xác thực (đã mua hàng)
    
    CONSTRAINT PK_DanhGia PRIMARY KEY (MaDG),
    CONSTRAINT FK_DanhGia_SanPham FOREIGN KEY (MaSP) 
        REFERENCES SanPham(MaSP) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT FK_DanhGia_NguoiDung FOREIGN KEY (MaND) 
        REFERENCES NguoiDung(MaND) ON DELETE NO ACTION ON UPDATE NO ACTION,
    CONSTRAINT CK_DanhGia_SoSao CHECK (SoSao >= 1 AND SoSao <= 5)
);
PRINT 'Đã tạo bảng DanhGia';

PRINT '========================================';
PRINT 'Hoàn thành tạo tất cả các bảng!';
PRINT '========================================';
GO
