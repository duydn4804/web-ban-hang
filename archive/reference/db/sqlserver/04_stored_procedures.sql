-- 04_stored_procedures.sql (SQL Server)
USE TechStore;
GO

/* Product CRUD */
CREATE OR ALTER PROCEDURE app.sp_Product_Create
  @Name NVARCHAR(300),
  @Model NVARCHAR(200) = NULL,
  @BrandId UNIQUEIDENTIFIER,
  @CategoryId UNIQUEIDENTIFIER,
  @SKU NVARCHAR(100),
  @Price DECIMAL(14,2),
  @Image NVARCHAR(500),
  @Description NVARCHAR(MAX)
AS
BEGIN
  INSERT INTO app.Products (Name, Model, BrandId, CategoryId, SKU, Price, Image, Description)
  VALUES (@Name, @Model, @BrandId, @CategoryId, @SKU, @Price, @Image, @Description);
END;
GO

CREATE OR ALTER PROCEDURE app.sp_Product_Update
  @Id UNIQUEIDENTIFIER,
  @Name NVARCHAR(300),
  @Model NVARCHAR(200) = NULL,
  @BrandId UNIQUEIDENTIFIER,
  @CategoryId UNIQUEIDENTIFIER,
  @Price DECIMAL(14,2),
  @Image NVARCHAR(500),
  @Description NVARCHAR(MAX)
AS
BEGIN
  UPDATE app.Products
  SET Name = @Name, Model = @Model, BrandId = @BrandId, CategoryId = @CategoryId,
      Price = @Price, Image = @Image, Description = @Description, UpdatedAt = SYSUTCDATETIME()
  WHERE Id = @Id;
END;
GO

CREATE OR ALTER PROCEDURE app.sp_Product_Delete
  @Id UNIQUEIDENTIFIER
AS
BEGIN
  DELETE FROM app.Products WHERE Id = @Id;
END;
GO

/* Product Search */
CREATE OR ALTER PROCEDURE app.sp_Product_Search
  @Keyword NVARCHAR(200) = NULL,
  @BrandId UNIQUEIDENTIFIER = NULL,
  @CategoryId UNIQUEIDENTIFIER = NULL,
  @MinPrice DECIMAL(14,2) = NULL,
  @MaxPrice DECIMAL(14,2) = NULL
AS
BEGIN
  SELECT TOP 100 *
  FROM app.v_ProductList
  WHERE (@Keyword IS NULL OR (Name LIKE '%' + @Keyword + '%' OR SKU LIKE '%' + @Keyword + '%'))
    AND (@BrandId IS NULL OR BrandName IN (SELECT Name FROM app.Brands WHERE Id = @BrandId))
    AND (@CategoryId IS NULL OR CategoryName IN (SELECT Name FROM app.Categories WHERE Id = @CategoryId))
    AND (@MinPrice IS NULL OR Price >= @MinPrice)
    AND (@MaxPrice IS NULL OR Price <= @MaxPrice)
  ORDER BY CreatedAt DESC;
END;
GO

/* Stock In/Out */
CREATE OR ALTER PROCEDURE app.sp_Stock_In
  @ProductId UNIQUEIDENTIFIER,
  @SupplierId UNIQUEIDENTIFIER = NULL,
  @Quantity INT,
  @UnitCost DECIMAL(14,2) = NULL,
  @Notes NVARCHAR(500) = NULL
AS
BEGIN
  INSERT INTO app.StockMovements (ProductId, SupplierId, MovementType, Quantity, UnitCost, Notes)
  VALUES (@ProductId, @SupplierId, 'in', @Quantity, @UnitCost, @Notes);
END;
GO

CREATE OR ALTER PROCEDURE app.sp_Stock_Out
  @ProductId UNIQUEIDENTIFIER,
  @Quantity INT,
  @Notes NVARCHAR(500) = NULL
AS
BEGIN
  INSERT INTO app.StockMovements (ProductId, MovementType, Quantity, Notes)
  VALUES (@ProductId, 'out', @Quantity, @Notes);
END;
GO

/* Order create (simplified) */
CREATE OR ALTER PROCEDURE app.sp_Order_Create
  @UserId UNIQUEIDENTIFIER,
  @CustomerId UNIQUEIDENTIFIER,
  @OrderNumber NVARCHAR(50),
  @Subtotal DECIMAL(14,2),
  @ShippingFee DECIMAL(14,2) = 0,
  @Discount DECIMAL(14,2) = 0,
  @Tax DECIMAL(14,2) = 0,
  @Total DECIMAL(14,2),
  @ShippingAddress NVARCHAR(MAX)
AS
BEGIN
  INSERT INTO app.Orders (OrderNumber, UserId, CustomerId, Subtotal, ShippingFee, Discount, Tax, Total,
                          Status, PaymentStatus, PaymentMethod, ShippingAddress)
  VALUES (@OrderNumber, @UserId, @CustomerId, @Subtotal, @ShippingFee, @Discount, @Tax, @Total,
          'pending', 'pending', 'cod', @ShippingAddress);
END;
GO

/* Favorites CRUD */
CREATE OR ALTER PROCEDURE app.sp_Favorites_Add
  @UserId UNIQUEIDENTIFIER,
  @ProductId UNIQUEIDENTIFIER
AS
BEGIN
  IF NOT EXISTS (SELECT 1 FROM app.Favorites WHERE UserId = @UserId AND ProductId = @ProductId)
  BEGIN
    INSERT INTO app.Favorites (UserId, ProductId) VALUES (@UserId, @ProductId);
  END
END;
GO

CREATE OR ALTER PROCEDURE app.sp_Favorites_Remove
  @UserId UNIQUEIDENTIFIER,
  @ProductId UNIQUEIDENTIFIER
AS
BEGIN
  DELETE FROM app.Favorites WHERE UserId = @UserId AND ProductId = @ProductId;
END;
GO
