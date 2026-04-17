-- Rollback: Remove TrangThaiThanhToan column from DonHang table
-- This column is not needed as order status (TrangThai) already indicates payment status

USE QLBanHang_3NF;
GO

-- Drop constraints first
IF EXISTS (SELECT * FROM sys.check_constraints WHERE name = 'CK_DonHang_TrangThaiThanhToan')
BEGIN
    ALTER TABLE DonHang DROP CONSTRAINT CK_DonHang_TrangThaiThanhToan;
    PRINT N'✓ Đã xóa constraint CK_DonHang_TrangThaiThanhToan';
END

IF EXISTS (SELECT * FROM sys.default_constraints WHERE name = 'DF__DonHang__TrangTh__01142BA1')
BEGIN
    ALTER TABLE DonHang DROP CONSTRAINT DF__DonHang__TrangTh__01142BA1;
    PRINT N'✓ Đã xóa default constraint';
END

-- Drop the payment status column
IF EXISTS (
    SELECT * FROM sys.columns 
    WHERE object_id = OBJECT_ID('DonHang') 
    AND name = 'TrangThaiThanhToan'
)
BEGIN
    ALTER TABLE DonHang
    DROP COLUMN TrangThaiThanhToan;
    
    PRINT N'✓ Đã xóa cột TrangThaiThanhToan khỏi bảng DonHang';
END
ELSE
BEGIN
    PRINT N'! Cột TrangThaiThanhToan không tồn tại';
END
GO
