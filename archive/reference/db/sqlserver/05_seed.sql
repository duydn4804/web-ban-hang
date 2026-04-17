-- 05_seed.sql (SQL Server)
USE TechStore;
GO

-- Brands
INSERT INTO app.Brands (Name) VALUES ('Apple'), ('Samsung'), ('Xiaomi'), ('Dell'), ('HP');

-- Categories
INSERT INTO app.Categories (Name) VALUES ('Điện thoại'), ('Laptop'), ('Tablet'), ('Phụ kiện');

-- Simple Users and Customers
DECLARE @UserId UNIQUEIDENTIFIER = NEWID();
INSERT INTO app.Users (Id, Email, Name, Role) VALUES (@UserId, 'customer@example.com', N'Khách Hàng', 'customer');
INSERT INTO app.Customers (UserId, FullName, Email, Phone, Address, City, District, Ward)
VALUES (@UserId, N'Khách Hàng', 'customer@example.com', '0900000000', N'96A Trần Phú', N'Hà Nội', N'Hà Đông', N'Phú La');

-- Products (assume first brand/category)
DECLARE @BrandId UNIQUEIDENTIFIER = (SELECT TOP 1 Id FROM app.Brands ORDER BY Name);
DECLARE @CategoryId UNIQUEIDENTIFIER = (SELECT TOP 1 Id FROM app.Categories ORDER BY Name);

INSERT INTO app.Products (Name, BrandId, CategoryId, SKU, Price, Image, Description)
VALUES
  (N'iPhone 15', @BrandId, @CategoryId, 'IP15-128-BLK', 19990000, 'https://example.com/ip15.jpg', N'iPhone 15 128GB Black'),
  (N'Galaxy S24', @BrandId, @CategoryId, 'S24-256-WHT', 18990000, 'https://example.com/s24.jpg', N'Samsung Galaxy S24 256GB White');

-- Stock seed
INSERT INTO app.ProductStock (ProductId, Available, MinStock, MaxStock)
SELECT Id, 20, 2, 100 FROM app.Products;

INSERT INTO app.StockMovements (ProductId, MovementType, Quantity, UnitCost, Notes)
SELECT Id, 'in', 20, 15000000, N'Nhập lô đầu' FROM app.Products;
