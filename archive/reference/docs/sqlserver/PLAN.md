# SQL Server Plan for TechStore

Deliverables mapped to your assignment items:

1) Requirements Analysis
- Functional: Catalog, Inventory, Orders, Payments, Reviews, Favorites, Newsletter
- Entities: users, customers, brands, categories, products, product_images, product_variants, stock_movements, product_stock, orders, order_items, payments, reviews, favorites, newsletter_subscribers
- Processes: product CRUD, stock-in/out, checkout, payment, review, wishlist

2) Database Design
- ERD (see db/schema.sql for structure) with 3NF relations
- Relational mapping and normalization notes inline in scripts

3) SQL Server Implementation
- 01_database.sql: Create DB + schemas
- 02_tables.sql: Tables + PK/FK/UNIQUE/CHECK/DEFAULT + GUID keys
- 03_indexes_views.sql: Indexes + Views for complex queries
- 04_stored_procedures.sql: Insert/Update/Delete/Search procs
- 05_seed.sql: Sample data for demo
- 99_sample_queries.sql: 10 management queries

4) Features
- 10 T-SQL queries for management workflows
- Views for reporting/complex joins
- Indexes to speed up filters/search
- Stored procedures for common ops

5) Performance Comparison
- Use SET STATISTICS IO, TIME ON
- Compare before/after adding indexes/views/procs
- Capture execution times and IO reads

6) Report
- Include screenshots from SSMS results and query plans
- Copy SQL to appendix
- Explain normalization and key design decisions
