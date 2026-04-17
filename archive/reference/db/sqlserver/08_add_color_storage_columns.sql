-- =============================================
-- Thêm cột Màu sắc và Dung lượng vào ChiTietDonHang
-- Để lưu thông tin màu và dung lượng đã chọn khi mua
-- =============================================

USE QLBanHang_3NF;
GO

-- Kiểm tra và thêm cột MauSac
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('ChiTietDonHang') AND name = 'MauSac')
BEGIN
    ALTER TABLE ChiTietDonHang
    ADD MauSac NVARCHAR(50) NULL;
    PRINT 'Đã thêm cột MauSac vào ChiTietDonHang';
END
ELSE
BEGIN
    PRINT 'Cột MauSac đã tồn tại trong ChiTietDonHang';
END
GO

-- Kiểm tra và thêm cột DungLuong
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('ChiTietDonHang') AND name = 'DungLuong')
BEGIN
    ALTER TABLE ChiTietDonHang
    ADD DungLuong NVARCHAR(50) NULL;
    PRINT 'Đã thêm cột DungLuong vào ChiTietDonHang';
END
ELSE
BEGIN
    PRINT 'Cột DungLuong đã tồn tại trong ChiTietDonHang';
END
GO

PRINT '========================================';
PRINT 'Hoàn thành thêm cột Màu sắc và Dung lượng!';
PRINT '========================================';
GO
