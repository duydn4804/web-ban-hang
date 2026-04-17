# SQL Server Setup (Windows)

## Yêu cầu
- SQL Server 2019+ (LocalDB hoặc Express cũng được)
- SQL Server Management Studio (SSMS) hoặc sqlcmd

## Cài đặt nhanh bằng sqlcmd
```powershell
# Mở PowerShell với quyền phù hợp
# Kết nối bằng Windows Auth (thay đổi server name nếu khác)
$SERVER = "."   # . hoặc (localdb)\MSSQLLocalDB hoặc .\SQLEXPRESS

sqlcmd -S $SERVER -E -i db\sqlserver\01_database.sql
sqlcmd -S $SERVER -E -i db\sqlserver\02_tables.sql
sqlcmd -S $SERVER -E -i db\sqlserver\03_indexes_views.sql
sqlcmd -S $SERVER -E -i db\sqlserver\04_stored_procedures.sql
sqlcmd -S $SERVER -E -i db\sqlserver\05_seed.sql

# Chạy các truy vấn mẫu
sqlcmd -S $SERVER -E -i db\sqlserver\99_sample_queries.sql
```

## Test hiệu năng
Trong SSMS:
```sql
SET STATISTICS IO ON;
SET STATISTICS TIME ON;
-- Chạy query trước khi thêm index/view/proc, chụp thời gian/IO
-- Sau đó chạy lại sau khi tạo index/view/proc để so sánh
```

## Ghi chú
- Các bảng dùng UNIQUEIDENTIFIER (GUID) và DEFAULT NEWID().
- Các JSON được lưu NVARCHAR(MAX). Nếu dùng SQL 2016+, có thể dùng JSON_VALUE/JSON_QUERY để trích xuất.
- Trigger cập nhật tồn kho nằm trong 03_indexes_views.sql.
- Procs CRUD/search cơ bản trong 04_stored_procedures.sql.
