-- 03_indexes_views.sql (SQL Server)
USE TechStore;
GO

/* Indexes */
-- Products
CREATE INDEX IX_Products_Brand ON app.Products(BrandId);
CREATE INDEX IX_Products_Category ON app.Products(CategoryId);
CREATE INDEX IX_Products_Price ON app.Products(Price);
CREATE INDEX IX_Products_CreatedAt ON app.Products(CreatedAt);

-- Product relations
CREATE INDEX IX_ProductImages_Product ON app.ProductImages(ProductId);
CREATE INDEX IX_ProductVariants_Product ON app.ProductVariants(ProductId);

-- Inventory
CREATE INDEX IX_ProductStock_Available ON app.ProductStock(Available);
CREATE INDEX IX_StockMovements_Product ON app.StockMovements(ProductId);
CREATE INDEX IX_StockMovements_CreatedAt ON app.StockMovements(CreatedAt);

-- Orders
CREATE INDEX IX_Orders_User ON app.Orders(UserId);
CREATE INDEX IX_Orders_Customer ON app.Orders(CustomerId);
CREATE INDEX IX_Orders_Status ON app.Orders(Status);
CREATE INDEX IX_Orders_CreatedAt ON app.Orders(CreatedAt);

-- Order items
CREATE INDEX IX_OrderItems_Order ON app.OrderItems(OrderId);

-- Reviews
CREATE INDEX IX_Reviews_Product ON app.Reviews(ProductId);
CREATE INDEX IX_Reviews_User ON app.Reviews(UserId);
GO

/* Views */
CREATE OR ALTER VIEW app.v_ProductList AS
SELECT
  p.Id,
  p.Name,
  p.SKU,
  p.Price,
  p.Discount,
  p.Rating,
  p.ReviewCount,
  p.CreatedAt,
  b.Name AS BrandName,
  c.Name AS CategoryName,
  ISNULL(ps.Available, 0) AS InStock
FROM app.Products p
JOIN app.Brands b ON b.Id = p.BrandId
JOIN app.Categories c ON c.Id = p.CategoryId
LEFT JOIN app.ProductStock ps ON ps.ProductId = p.Id;
GO

CREATE OR ALTER VIEW app.v_OrderSummary AS
SELECT 
  o.Id,
  o.OrderNumber,
  o.Status,
  o.PaymentStatus,
  o.PaymentMethod,
  o.Total,
  o.CreatedAt,
  p.Status AS PaymentGatewayStatus,
  p.Method AS PaymentGatewayMethod
FROM app.Orders o
LEFT JOIN app.Payments p ON p.OrderId = o.Id;
GO

/* Trigger: sync product stock on stock movement */
CREATE OR ALTER TRIGGER app.TR_StockMovements_SyncProductStock
ON app.StockMovements
AFTER INSERT
AS
BEGIN
  SET NOCOUNT ON;

  ;WITH x AS (
    SELECT ProductId,
           SUM(CASE WHEN MovementType = 'in' THEN Quantity
                    WHEN MovementType = 'out' THEN -Quantity
                    ELSE 0 END) AS Delta
    FROM inserted
    GROUP BY ProductId
  )
  MERGE app.ProductStock AS t
  USING x AS s
    ON t.ProductId = s.ProductId
  WHEN MATCHED THEN
    UPDATE SET t.Available = t.Available + s.Delta,
               t.LastUpdated = SYSUTCDATETIME()
  WHEN NOT MATCHED THEN
    INSERT (ProductId, Available, Reserved, MinStock, MaxStock, LastUpdated)
    VALUES (s.ProductId, s.Delta, 0, 0, 0, SYSUTCDATETIME());
END;
GO
