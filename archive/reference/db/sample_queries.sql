-- Useful queries for TechStore

-- 1) Product list with brand, category, stock
SELECT p.id, p.name, p.sku, p.price, b.name AS brand, c.name AS category,
       COALESCE(ps.available,0) AS in_stock
FROM products p
JOIN brands b ON b.id = p.brand_id
JOIN categories c ON c.id = p.category_id
LEFT JOIN product_stock ps ON ps.product_id = p.id
ORDER BY p.created_at DESC
LIMIT 50;

-- 2) Search products by keyword (name/model/sku)
SELECT p.* FROM products p
WHERE to_tsvector('simple', p.name || ' ' || COALESCE(p.model,'') || ' ' || p.sku)
      @@ plainto_tsquery('simple', $1)
ORDER BY p.name;

-- 3) Orders summary by status in last 30 days
SELECT status, COUNT(*) AS cnt, SUM(total) AS revenue
FROM orders
WHERE created_at >= NOW() - INTERVAL '30 days'
GROUP BY status
ORDER BY cnt DESC;

-- 4) Top 10 best-selling products in last 90 days
SELECT p.id, p.name, SUM(oi.quantity) AS qty, SUM(oi.total_price) AS revenue
FROM order_items oi
JOIN orders o ON o.id = oi.order_id
JOIN products p ON p.id = oi.product_id
WHERE o.status IN ('confirmed','processing','shipping','delivered')
  AND o.created_at >= NOW() - INTERVAL '90 days'
GROUP BY p.id, p.name
ORDER BY qty DESC
LIMIT 10;

-- 5) Customer LTV
SELECT c.id, c.full_name, c.email, c.total_orders, c.total_spent
FROM customers c
ORDER BY c.total_spent DESC
LIMIT 50;

-- 6) Low stock products
SELECT p.id, p.name, ps.available, ps.min_stock
FROM product_stock ps
JOIN products p ON p.id = ps.product_id
WHERE ps.available <= ps.min_stock
ORDER BY ps.available ASC;
