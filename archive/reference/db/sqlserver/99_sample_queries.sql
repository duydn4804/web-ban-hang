-- 99_sample_queries.sql (SQL Server)
USE TechStore;
GO

-- 1) Danh sách sản phẩm + brand + category + tồn
SELECT * FROM app.v_ProductList ORDER BY CreatedAt DESC;

-- 2) Search sản phẩm theo keyword và khoảng giá
EXEC app.sp_Product_Search @Keyword = N'iPhone', @MinPrice = 10000000, @MaxPrice = 30000000;

-- 3) Top 10 bán chạy 90 ngày (mẫu)
SELECT TOP 10 p.Name, SUM(oi.Quantity) AS Qty, SUM(oi.TotalPrice) AS Revenue
FROM app.OrderItems oi
JOIN app.Orders o ON o.Id = oi.OrderId
JOIN app.Products p ON p.Id = oi.ProductId
WHERE o.Status IN ('confirmed','processing','shipping','delivered')
  AND o.CreatedAt >= DATEADD(DAY, -90, SYSUTCDATETIME())
GROUP BY p.Name
ORDER BY Qty DESC;

-- 4) Thống kê đơn theo trạng thái 30 ngày
SELECT Status, COUNT(*) Cnt, SUM(Total) Revenue
FROM app.Orders
WHERE CreatedAt >= DATEADD(DAY, -30, SYSUTCDATETIME())
GROUP BY Status
ORDER BY Cnt DESC;

-- 5) Low stock cảnh báo
SELECT p.Name, ps.Available, ps.MinStock
FROM app.ProductStock ps
JOIN app.Products p ON p.Id = ps.ProductId
WHERE ps.Available <= ps.MinStock
ORDER BY ps.Available ASC;

-- 6) LTV khách hàng
SELECT c.FullName, c.Email, c.TotalOrders, c.TotalSpent
FROM app.Customers c
ORDER BY c.TotalSpent DESC;

-- 7) Đơn hàng mới nhất và trạng thái thanh toán
SELECT TOP 20 * FROM app.v_OrderSummary ORDER BY CreatedAt DESC;

-- 8) Review mỗi sản phẩm
SELECT p.Name, AVG(CAST(r.Rating AS DECIMAL(5,2))) AvgRating, COUNT(*) Cnt
FROM app.Reviews r
JOIN app.Products p ON p.Id = r.ProductId
GROUP BY p.Name
ORDER BY Cnt DESC;

-- 9) Wishlist của 1 user (ví dụ dùng email)
DECLARE @User UNIQUEIDENTIFIER = (SELECT TOP 1 Id FROM app.Users WHERE Email = 'customer@example.com');
SELECT f.ProductId, p.Name, p.Price
FROM app.Favorites f JOIN app.Products p ON p.Id = f.ProductId
WHERE f.UserId = @User;

-- 10) Sản phẩm bán kèm (gợi ý đơn giản bằng co-purchase)
SELECT TOP 10 oi2.ProductId, p.Name, COUNT(*) Cnt
FROM app.OrderItems oi
JOIN app.OrderItems oi2 ON oi.OrderId = oi2.OrderId AND oi2.ProductId <> oi.ProductId
JOIN app.Products p ON p.Id = oi2.ProductId
GROUP BY oi2.ProductId, p.Name
ORDER BY Cnt DESC;
