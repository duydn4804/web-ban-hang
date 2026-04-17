-- =============================================
-- File: 04_stored_procedures_new.sql
-- Description: Tạo stored procedures cho hệ thống
-- Author: Do Ngoc Duy - B22DCVT097
-- Created: November 2025
-- =============================================

USE WebBanHang;
GO

PRINT '========================================';
PRINT 'Bắt đầu tạo Stored Procedures...';
PRINT '========================================';

-- =============================================
-- NGƯỜI DÙNG
-- =============================================

-- SP: Đăng ký người dùng mới
GO
CREATE PROCEDURE sp_DangKyNguoiDung
    @HoTen NVARCHAR(100),
    @Email NVARCHAR(100),
    @MatKhau NVARCHAR(255),
    @SoDienThoai NVARCHAR(15) = NULL,
    @MaVaiTro NVARCHAR(10) = 'KH'
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Kiểm tra email đã tồn tại chưa
    IF EXISTS (SELECT 1 FROM NguoiDung WHERE Email = @Email)
    BEGIN
        RAISERROR(N'Email đã được sử dụng!', 16, 1);
        RETURN -1;
    END
    
    -- Tạo mã người dùng tự động
    DECLARE @MaND NVARCHAR(20);
    DECLARE @MaxID INT;
    
    SELECT @MaxID = ISNULL(MAX(CAST(SUBSTRING(MaND, 3, LEN(MaND)-2) AS INT)), 0)
    FROM NguoiDung 
    WHERE MaND LIKE 'ND%';
    
    SET @MaND = 'ND' + RIGHT('000000' + CAST(@MaxID + 1 AS VARCHAR), 6);
    
    -- Thêm người dùng mới
    INSERT INTO NguoiDung (MaND, HoTen, Email, MatKhau, SoDienThoai, MaVaiTro)
    VALUES (@MaND, @HoTen, @Email, @MatKhau, @SoDienThoai, @MaVaiTro);
    
    SELECT @MaND AS MaND;
END;
GO
PRINT 'Đã tạo sp_DangKyNguoiDung';

-- SP: Đăng nhập
GO
CREATE PROCEDURE sp_DangNhap
    @Email NVARCHAR(100),
    @MatKhau NVARCHAR(255)
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        nd.MaND,
        nd.HoTen,
        nd.Email,
        nd.SoDienThoai,
        nd.MaVaiTro,
        vt.TenVaiTro
    FROM NguoiDung nd
    INNER JOIN VaiTro vt ON nd.MaVaiTro = vt.MaVaiTro
    WHERE nd.Email = @Email AND nd.MatKhau = @MatKhau;
END;
GO
PRINT 'Đã tạo sp_DangNhap';

-- =============================================
-- SẢN PHẨM
-- =============================================

-- SP: Thêm sản phẩm mới
GO
CREATE PROCEDURE sp_ThemSanPham
    @TenSP NVARCHAR(200),
    @MoTa NVARCHAR(MAX) = NULL,
    @GiaNhap DECIMAL(18,2),
    @GiaBan DECIMAL(18,2),
    @SoLuongTon INT,
    @MaDM NVARCHAR(10),
    @MaNCC NVARCHAR(10),
    @HinhAnh NVARCHAR(500) = NULL,
    @ThoiGianBaoHanh INT = NULL,
    @ManHinh NVARCHAR(200) = NULL,
    @CPU NVARCHAR(200) = NULL,
    @RAM NVARCHAR(100) = NULL,
    @BoNho NVARCHAR(100) = NULL,
    @Camera NVARCHAR(200) = NULL,
    @Pin NVARCHAR(100) = NULL,
    @HeDieuHanh NVARCHAR(100) = NULL,
    @MauSac NVARCHAR(100) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Tạo mã sản phẩm tự động
    DECLARE @MaSP NVARCHAR(20);
    DECLARE @MaxID INT;
    
    SELECT @MaxID = ISNULL(MAX(CAST(SUBSTRING(MaSP, 3, LEN(MaSP)-2) AS INT)), 0)
    FROM SanPham 
    WHERE MaSP LIKE 'SP%';
    
    SET @MaSP = 'SP' + RIGHT('000000' + CAST(@MaxID + 1 AS VARCHAR), 6);
    
    -- Thêm sản phẩm
    INSERT INTO SanPham (
        MaSP, TenSP, MoTa, GiaNhap, GiaBan, SoLuongTon, 
        MaDM, MaNCC, HinhAnh, ThoiGianBaoHanh,
        ManHinh, CPU, RAM, BoNho, Camera, Pin, HeDieuHanh, MauSac
    )
    VALUES (
        @MaSP, @TenSP, @MoTa, @GiaNhap, @GiaBan, @SoLuongTon,
        @MaDM, @MaNCC, @HinhAnh, @ThoiGianBaoHanh,
        @ManHinh, @CPU, @RAM, @BoNho, @Camera, @Pin, @HeDieuHanh, @MauSac
    );
    
    SELECT @MaSP AS MaSP;
END;
GO
PRINT 'Đã tạo sp_ThemSanPham';

-- SP: Cập nhật sản phẩm
GO
CREATE PROCEDURE sp_CapNhatSanPham
    @MaSP NVARCHAR(20),
    @TenSP NVARCHAR(200),
    @MoTa NVARCHAR(MAX) = NULL,
    @GiaNhap DECIMAL(18,2),
    @GiaBan DECIMAL(18,2),
    @SoLuongTon INT,
    @TrangThai NVARCHAR(30),
    @ThoiGianBaoHanh INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    
    UPDATE SanPham
    SET 
        TenSP = @TenSP,
        MoTa = @MoTa,
        GiaNhap = @GiaNhap,
        GiaBan = @GiaBan,
        SoLuongTon = @SoLuongTon,
        TrangThai = @TrangThai,
        ThoiGianBaoHanh = @ThoiGianBaoHanh
    WHERE MaSP = @MaSP;
END;
GO
PRINT 'Đã tạo sp_CapNhatSanPham';

-- SP: Tìm kiếm sản phẩm
GO
CREATE PROCEDURE sp_TimKiemSanPham
    @TuKhoa NVARCHAR(200) = NULL,
    @MaDM NVARCHAR(10) = NULL,
    @GiaMin DECIMAL(18,2) = NULL,
    @GiaMax DECIMAL(18,2) = NULL,
    @TrangThai NVARCHAR(30) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT *
    FROM vw_SanPhamDayDu
    WHERE 
        (@TuKhoa IS NULL OR TenSP LIKE '%' + @TuKhoa + '%')
        AND (@MaDM IS NULL OR MaDM = @MaDM)
        AND (@GiaMin IS NULL OR GiaBan >= @GiaMin)
        AND (@GiaMax IS NULL OR GiaBan <= @GiaMax)
        AND (@TrangThai IS NULL OR TrangThai = @TrangThai)
    ORDER BY TenSP;
END;
GO
PRINT 'Đã tạo sp_TimKiemSanPham';

-- =============================================
-- GIỎ HÀNG
-- =============================================

-- SP: Thêm sản phẩm vào giỏ hàng
GO
CREATE PROCEDURE sp_ThemVaoGioHang
    @MaND NVARCHAR(20),
    @MaSP NVARCHAR(20),
    @SoLuong INT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @MaGH NVARCHAR(20);
    
    -- Kiểm tra giỏ hàng của người dùng
    SELECT @MaGH = MaGH FROM GioHang WHERE MaND = @MaND;
    
    -- Nếu chưa có giỏ hàng, tạo mới
    IF @MaGH IS NULL
    BEGIN
        DECLARE @MaxID INT;
        SELECT @MaxID = ISNULL(MAX(CAST(SUBSTRING(MaGH, 3, LEN(MaGH)-2) AS INT)), 0)
        FROM GioHang WHERE MaGH LIKE 'GH%';
        
        SET @MaGH = 'GH' + RIGHT('000000' + CAST(@MaxID + 1 AS VARCHAR), 6);
        
        INSERT INTO GioHang (MaGH, MaND) VALUES (@MaGH, @MaND);
    END
    
    -- Kiểm tra sản phẩm đã có trong giỏ chưa
    IF EXISTS (SELECT 1 FROM ChiTietGioHang WHERE MaGH = @MaGH AND MaSP = @MaSP)
    BEGIN
        -- Cập nhật số lượng
        UPDATE ChiTietGioHang
        SET SoLuong = SoLuong + @SoLuong
        WHERE MaGH = @MaGH AND MaSP = @MaSP;
    END
    ELSE
    BEGIN
        -- Thêm sản phẩm mới vào giỏ
        INSERT INTO ChiTietGioHang (MaGH, MaSP, SoLuong)
        VALUES (@MaGH, @MaSP, @SoLuong);
    END
    
    SELECT @MaGH AS MaGH;
END;
GO
PRINT 'Đã tạo sp_ThemVaoGioHang';

-- SP: Xóa sản phẩm khỏi giỏ hàng
GO
CREATE PROCEDURE sp_XoaKhoiGioHang
    @MaGH NVARCHAR(20),
    @MaSP NVARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    
    DELETE FROM ChiTietGioHang
    WHERE MaGH = @MaGH AND MaSP = @MaSP;
END;
GO
PRINT 'Đã tạo sp_XoaKhoiGioHang';

-- SP: Cập nhật số lượng trong giỏ hàng
GO
CREATE PROCEDURE sp_CapNhatGioHang
    @MaGH NVARCHAR(20),
    @MaSP NVARCHAR(20),
    @SoLuong INT
AS
BEGIN
    SET NOCOUNT ON;
    
    IF @SoLuong <= 0
    BEGIN
        DELETE FROM ChiTietGioHang WHERE MaGH = @MaGH AND MaSP = @MaSP;
    END
    ELSE
    BEGIN
        UPDATE ChiTietGioHang
        SET SoLuong = @SoLuong
        WHERE MaGH = @MaGH AND MaSP = @MaSP;
    END
END;
GO
PRINT 'Đã tạo sp_CapNhatGioHang';

-- =============================================
-- ĐỘN HÀNG
-- =============================================

-- SP: Tạo đơn hàng từ giỏ hàng
GO
CREATE PROCEDURE sp_TaoDonHang
    @MaND NVARCHAR(20),
    @DiaChiGiaoHang NVARCHAR(500),
    @PhuongThucThanhToan NVARCHAR(30),
    @GhiChu NVARCHAR(500) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRANSACTION;
    
    BEGIN TRY
        -- Lấy giỏ hàng của người dùng
        DECLARE @MaGH NVARCHAR(20);
        SELECT @MaGH = MaGH FROM GioHang WHERE MaND = @MaND;
        
        IF @MaGH IS NULL
        BEGIN
            RAISERROR(N'Giỏ hàng trống!', 16, 1);
            RETURN -1;
        END
        
        -- Tạo mã đơn hàng
        DECLARE @MaDH NVARCHAR(20);
        DECLARE @MaxID INT;
        SELECT @MaxID = ISNULL(MAX(CAST(SUBSTRING(MaDH, 3, LEN(MaDH)-2) AS INT)), 0)
        FROM DonHang WHERE MaDH LIKE 'DH%';
        
        SET @MaDH = 'DH' + RIGHT('000000' + CAST(@MaxID + 1 AS VARCHAR), 6);
        
        -- Tính tổng tiền
        DECLARE @TongTien DECIMAL(18,2);
        SELECT @TongTien = SUM(ctgh.SoLuong * sp.GiaBan)
        FROM ChiTietGioHang ctgh
        INNER JOIN SanPham sp ON ctgh.MaSP = sp.MaSP
        WHERE ctgh.MaGH = @MaGH;
        
        -- Tạo đơn hàng
        INSERT INTO DonHang (MaDH, MaND, TongTien, DiaChiGiaoHang, PhuongThucThanhToan, GhiChu)
        VALUES (@MaDH, @MaND, @TongTien, @DiaChiGiaoHang, @PhuongThucThanhToan, @GhiChu);
        
        -- Chuyển chi tiết giỏ hàng thành chi tiết đơn hàng
        INSERT INTO ChiTietDonHang (MaDH, MaSP, SoLuong, DonGia, ThanhTien)
        SELECT 
            @MaDH,
            ctgh.MaSP,
            ctgh.SoLuong,
            sp.GiaBan,
            ctgh.SoLuong * sp.GiaBan
        FROM ChiTietGioHang ctgh
        INNER JOIN SanPham sp ON ctgh.MaSP = sp.MaSP
        WHERE ctgh.MaGH = @MaGH;
        
        -- Cập nhật tồn kho
        UPDATE sp
        SET sp.SoLuongTon = sp.SoLuongTon - ctgh.SoLuong
        FROM SanPham sp
        INNER JOIN ChiTietGioHang ctgh ON sp.MaSP = ctgh.MaSP
        WHERE ctgh.MaGH = @MaGH;
        
        -- Xóa giỏ hàng
        DELETE FROM ChiTietGioHang WHERE MaGH = @MaGH;
        
        COMMIT TRANSACTION;
        
        SELECT @MaDH AS MaDH, @TongTien AS TongTien;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;
GO
PRINT 'Đã tạo sp_TaoDonHang';

-- SP: Cập nhật trạng thái đơn hàng
GO
CREATE PROCEDURE sp_CapNhatTrangThaiDonHang
    @MaDH NVARCHAR(20),
    @TrangThai NVARCHAR(30)
AS
BEGIN
    SET NOCOUNT ON;
    
    UPDATE DonHang
    SET TrangThai = @TrangThai
    WHERE MaDH = @MaDH;
    
    -- Nếu đơn hàng bị hủy, hoàn lại tồn kho
    IF @TrangThai = N'Hủy'
    BEGIN
        UPDATE sp
        SET sp.SoLuongTon = sp.SoLuongTon + ctdh.SoLuong
        FROM SanPham sp
        INNER JOIN ChiTietDonHang ctdh ON sp.MaSP = ctdh.MaSP
        WHERE ctdh.MaDH = @MaDH;
    END
END;
GO
PRINT 'Đã tạo sp_CapNhatTrangThaiDonHang';

-- SP: Lấy lịch sử đơn hàng của người dùng
GO
CREATE PROCEDURE sp_LayLichSuDonHang
    @MaND NVARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT *
    FROM vw_DonHangChiTiet
    WHERE MaND = @MaND
    ORDER BY NgayDat DESC;
END;
GO
PRINT 'Đã tạo sp_LayLichSuDonHang';

-- =============================================
-- ĐÁNH GIÁ
-- =============================================

-- SP: Thêm đánh giá sản phẩm
GO
CREATE PROCEDURE sp_ThemDanhGia
    @MaSP NVARCHAR(20),
    @MaND NVARCHAR(20),
    @SoSao INT,
    @NoiDung NVARCHAR(MAX) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRANSACTION;
    
    BEGIN TRY
        -- Kiểm tra người dùng đã mua sản phẩm chưa
        DECLARE @DaXacThuc BIT = 0;
        IF EXISTS (
            SELECT 1 
            FROM ChiTietDonHang ctdh
            INNER JOIN DonHang dh ON ctdh.MaDH = dh.MaDH
            WHERE dh.MaND = @MaND 
                AND ctdh.MaSP = @MaSP
                AND dh.TrangThai = N'Hoàn tất'
        )
        BEGIN
            SET @DaXacThuc = 1;
        END
        
        -- Tạo mã đánh giá
        DECLARE @MaDG NVARCHAR(20);
        DECLARE @MaxID INT;
        SELECT @MaxID = ISNULL(MAX(CAST(SUBSTRING(MaDG, 3, LEN(MaDG)-2) AS INT)), 0)
        FROM DanhGia WHERE MaDG LIKE 'DG%';
        
        SET @MaDG = 'DG' + RIGHT('000000' + CAST(@MaxID + 1 AS VARCHAR), 6);
        
        -- Thêm đánh giá
        INSERT INTO DanhGia (MaDG, MaSP, MaND, SoSao, NoiDung, DaXacThuc)
        VALUES (@MaDG, @MaSP, @MaND, @SoSao, @NoiDung, @DaXacThuc);
        
        -- Cập nhật điểm trung bình của sản phẩm
        UPDATE SanPham
        SET 
            DanhGiaTrungBinh = (
                SELECT AVG(CAST(SoSao AS DECIMAL(3,2)))
                FROM DanhGia
                WHERE MaSP = @MaSP
            ),
            SoLuotDanhGia = (
                SELECT COUNT(*)
                FROM DanhGia
                WHERE MaSP = @MaSP
            )
        WHERE MaSP = @MaSP;
        
        COMMIT TRANSACTION;
        
        SELECT @MaDG AS MaDG;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;
GO
PRINT 'Đã tạo sp_ThemDanhGia';

-- =============================================
-- BÁO CÁO - THỐNG KÊ
-- =============================================

-- SP: Báo cáo doanh thu theo khoảng thời gian
GO
CREATE PROCEDURE sp_BaoCaoDoanhThu
    @TuNgay DATE,
    @DenNgay DATE
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        CAST(dh.NgayDat AS DATE) AS Ngay,
        COUNT(DISTINCT dh.MaDH) AS SoDonHang,
        SUM(dh.TongTien) AS DoanhThu,
        AVG(dh.TongTien) AS GiaTriTrungBinh
    FROM DonHang dh
    WHERE dh.NgayDat >= @TuNgay 
        AND dh.NgayDat <= @DenNgay
        AND dh.TrangThai = N'Hoàn tất'
    GROUP BY CAST(dh.NgayDat AS DATE)
    ORDER BY Ngay;
END;
GO
PRINT 'Đã tạo sp_BaoCaoDoanhThu';

-- SP: Báo cáo sản phẩm bán chạy
GO
CREATE PROCEDURE sp_BaoCaoSanPhamBanChay
    @Top INT = 10,
    @TuNgay DATE = NULL,
    @DenNgay DATE = NULL
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT TOP (@Top)
        sp.MaSP,
        sp.TenSP,
        dm.TenDM,
        SUM(ctdh.SoLuong) AS SoLuongBan,
        SUM(ctdh.ThanhTien) AS DoanhThu
    FROM ChiTietDonHang ctdh
    INNER JOIN SanPham sp ON ctdh.MaSP = sp.MaSP
    INNER JOIN DanhMucSP dm ON sp.MaDM = dm.MaDM
    INNER JOIN DonHang dh ON ctdh.MaDH = dh.MaDH
    WHERE dh.TrangThai = N'Hoàn tất'
        AND (@TuNgay IS NULL OR dh.NgayDat >= @TuNgay)
        AND (@DenNgay IS NULL OR dh.NgayDat <= @DenNgay)
    GROUP BY sp.MaSP, sp.TenSP, dm.TenDM
    ORDER BY SoLuongBan DESC, DoanhThu DESC;
END;
GO
PRINT 'Đã tạo sp_BaoCaoSanPhamBanChay';

-- SP: Báo cáo tồn kho
GO
CREATE PROCEDURE sp_BaoCaoTonKho
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        dm.TenDM,
        sp.MaSP,
        sp.TenSP,
        sp.SoLuongTon,
        sp.GiaNhap,
        sp.GiaBan,
        sp.SoLuongTon * sp.GiaNhap AS GiaTriTonKho,
        sp.TrangThai
    FROM SanPham sp
    INNER JOIN DanhMucSP dm ON sp.MaDM = dm.MaDM
    ORDER BY dm.TenDM, sp.TenSP;
END;
GO
PRINT 'Đã tạo sp_BaoCaoTonKho';

PRINT '========================================';
PRINT 'Hoàn thành tạo Stored Procedures!';
PRINT '========================================';
GO
