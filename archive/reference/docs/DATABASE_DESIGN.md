# Database Design for TechStore

This schema fits your current TypeScript models and UI flows. It targets PostgreSQL 14+ (recommended). MySQL/MariaDB notes are included where behavior differs.

## Core Principles
- 3NF normalized with selective denormalization for read performance
- UUID primary keys (server-side) with natural keys (SKU, order_number) as unique business keys
- Soft deletes only where necessary (e.g., none by default)
- Strict referential integrity and indexes for common queries

## Entities and Relationships (ER Overview)
- users (1)─(1) customers
- brands (1)─(n) products
- categories (1)─(n) products
- products (1)─(n) product_images
- products (1)─(n) product_specs
- products (1)─(n) product_variants (color/storage)
- products (1)─(n) inventories (stock movements by supplier)
- suppliers (1)─(n) inventories
- orders (1)─(n) order_items
- orders (1)─(1) payments
- users/customers (1)─(n) orders
- reviews (users × products)
- favorites (users × products)

See `db/schema.sql` for SQL and `db/sample_queries.sql` for useful patterns.

## Key Design Choices
- Product variants: stored in `product_variants` table (color, storage, price, SKU). If your product has simple variants, you can keep a single variant row per product.
- Inventory: append-only `stock_movements` keeps accurate history; `product_stock` holds current snapshot.
- Addresses: order stores a denormalized shipping address snapshot for audit stability.
- Payments: single `payments` per order by default; use `payment_attempts` if you need retries.
- Order numbers: generated `TS-YYYYMMDD-xxxxx` with unique index.

## Migration path
- Start with Postgres (Docker or Supabase). Use Prisma ORM for TS models.
- Implement API endpoints (Node + Express/Fastify or Next.js API routes) that map to current contexts.

---

Refer to `db/schema.sql` for full DDL and `db/README.md` for how to run locally.
