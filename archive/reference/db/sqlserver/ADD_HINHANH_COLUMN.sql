-- =============================================
-- Thêm cột HinhAnh vào bảng SanPham (nếu chưa có)
-- Database: QLBanHang_3NF
-- =============================================

USE QLBanHang_3NF;
GO

-- Kiểm tra xem cột HinhAnh đã tồn tại chưa
IF NOT EXISTS (
    SELECT * FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE TABLE_NAME = 'SanPham' AND COLUMN_NAME = 'HinhAnh'
)
BEGIN
    PRINT 'Đang thêm cột HinhAnh vào bảng SanPham...';
    
    ALTER TABLE SanPham
    ADD HinhAnh NVARCHAR(500) NULL;
    
    PRINT '✅ Đã thêm cột HinhAnh thành công!';
END
ELSE
BEGIN
    PRINT 'ℹ️ Cột HinhAnh đã tồn tại trong bảng SanPham';
END
GO

-- Kiểm tra kết quả
SELECT COLUMN_NAME, DATA_TYPE, CHARACTER_MAXIMUM_LENGTH, IS_NULLABLE
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME = 'SanPham'
ORDER BY ORDINAL_POSITION;
GO

PRINT '';
PRINT 'Danh sách các cột trong bảng SanPham:';
SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME = 'SanPham'
ORDER BY ORDINAL_POSITION;
GO
