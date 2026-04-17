-- =============================================
-- Migration: Thêm cột TrangThaiThanhToan vào bảng DonHang
-- =============================================

USE QLBanHang_3NF;
GO

-- Kiểm tra xem column đã tồn tại chưa
IF NOT EXISTS (
    SELECT * FROM sys.columns 
    WHERE object_id = OBJECT_ID('DonHang') AND name = 'TrangThaiThanhToan'
)
BEGIN
    ALTER TABLE DonHang
    ADD TrangThaiThanhToan NVARCHAR(50) NOT NULL DEFAULT N'Chờ thanh toán'
    CONSTRAINT CK_DonHang_TrangThaiThanhToan CHECK (TrangThaiThanhToan IN (
        N'Chờ thanh toán', N'Đã thanh toán', N'Hoàn tiền', N'Thất bại'
    ));
    
    PRINT 'Đã thêm cột TrangThaiThanhToan vào bảng DonHang';
END
ELSE
BEGIN
    PRINT 'Cột TrangThaiThanhToan đã tồn tại';
END
GO

-- Cập nhật dữ liệu cũ: Nếu TrangThai = 'Hoàn tất' thì đã thanh toán
UPDATE DonHang
SET TrangThaiThanhToan = N'Đã thanh toán'
WHERE TrangThai = N'Hoàn tất';

PRINT 'Đã cập nhật trạng thái thanh toán cho đơn hàng cũ';
GO
