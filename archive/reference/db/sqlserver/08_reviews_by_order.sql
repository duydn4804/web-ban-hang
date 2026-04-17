-- Add per-order review support
-- Database: QLBanHang_3NF

USE QLBanHang_3NF;
GO

PRINT '===> Updating DanhGia to support per-order reviews (MaDH)';

-- 1) Add MaDH column if missing
IF COL_LENGTH('DanhGia','MaDH') IS NULL
BEGIN
  ALTER TABLE DanhGia ADD MaDH INT NULL;
  PRINT 'Added column DanhGia.MaDH (INT NULL)';
END
ELSE
BEGIN
  PRINT 'Column DanhGia.MaDH already exists';
END

-- 2) Add FK to DonHang if missing
IF NOT EXISTS (
  SELECT 1 FROM sys.foreign_keys WHERE name = 'FK_DanhGia_DonHang' AND parent_object_id = OBJECT_ID('dbo.DanhGia')
)
BEGIN
  ALTER TABLE DanhGia
    ADD CONSTRAINT FK_DanhGia_DonHang FOREIGN KEY (MaDH) REFERENCES DonHang(MaDH);
  PRINT 'Added FK_DanhGia_DonHang (DanhGia.MaDH -> DonHang.MaDH)';
END
ELSE
BEGIN
  PRINT 'Foreign key FK_DanhGia_DonHang already exists';
END

-- 3) Unique index to prevent duplicate reviews per (Order, Product, User)
IF NOT EXISTS (
  SELECT 1 FROM sys.indexes WHERE name = 'UQ_DanhGia_MaDH_MaSP_MaND' AND object_id = OBJECT_ID('dbo.DanhGia')
)
BEGIN
  CREATE UNIQUE INDEX UQ_DanhGia_MaDH_MaSP_MaND ON DanhGia(MaDH, MaSP, MaND);
  PRINT 'Created unique index UQ_DanhGia_MaDH_MaSP_MaND on (MaDH, MaSP, MaND)';
END
ELSE
BEGIN
  PRINT 'Unique index UQ_DanhGia_MaDH_MaSP_MaND already exists';
END

PRINT '===> DONE';
GO
