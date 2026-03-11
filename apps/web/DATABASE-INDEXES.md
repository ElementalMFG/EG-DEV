# Database Index Optimization Strategy

## Overview

This document outlines the recommended database indexes for optimal query performance across admin features. These indexes are designed to support the optimized queries in `lib/db/queries/admin-optimized.ts`.

## Critical Indexes for Admin Features

### Equipment Table

```sql
-- Index for low stock alerts (most frequently queried)
CREATE INDEX idx_equipment_stock_levels
ON equipment (available_quantity, total_quantity)
WHERE available_quantity <= (total_quantity * 0.4);

-- Index for category-based queries
CREATE INDEX idx_equipment_category
ON equipment (category, rental_status);

-- Index for equipment search
CREATE INDEX idx_equipment_search
ON equipment USING gin (to_tsvector('english', name || ' ' || sku));

-- Index for maintenance tracking
CREATE INDEX idx_equipment_maintenance_date
ON equipment (last_maintenance_date)
WHERE last_maintenance_date IS NOT NULL;

-- Composite index for inventory management
CREATE INDEX idx_equipment_inventory
ON equipment (rental_status, available_quantity, category);
```

### Equipment Maintenance Table

```sql
-- Index for scheduled maintenance queries
CREATE INDEX idx_maintenance_scheduled
ON equipment_maintenance (scheduled_date, status)
WHERE status IN ('scheduled', 'in_progress');

-- Index for equipment-specific maintenance history
CREATE INDEX idx_maintenance_equipment
ON equipment_maintenance (equipment_id, scheduled_date DESC);

-- Index for priority-based queries
CREATE INDEX idx_maintenance_priority
ON equipment_maintenance (priority, status, scheduled_date)
WHERE priority IN ('high', 'critical');

-- Index for technician workload queries
CREATE INDEX idx_maintenance_technician
ON equipment_maintenance (technician_name, status, scheduled_date);

-- Composite index for filtered searches
CREATE INDEX idx_maintenance_filters
ON equipment_maintenance (status, priority, equipment_id, scheduled_date);
```

### Admin Audit Log Table

```sql
-- Index for inventory adjustment queries
CREATE INDEX idx_audit_inventory
ON admin_audit_log (action_type, resource_id, created_at DESC)
WHERE action_type = 'inventory_adjustment';

-- Index for admin user activity tracking
CREATE INDEX idx_audit_admin_user
ON admin_audit_log (admin_user_id, created_at DESC);

-- Index for resource-specific audit trails
CREATE INDEX idx_audit_resource
ON admin_audit_log (resource_type, resource_id, created_at DESC);

-- Index for high-risk action monitoring
CREATE INDEX idx_audit_risk
ON admin_audit_log (risk_level, created_at DESC)
WHERE risk_level IN ('high', 'critical');

-- Full-text search for audit descriptions
CREATE INDEX idx_audit_search
ON admin_audit_log USING gin (to_tsvector('english', action_description));
```

### Rentals Table

```sql
-- Index for active rentals count
CREATE INDEX idx_rentals_active
ON rentals (equipment_id, status)
WHERE status IN ('pending', 'confirmed', 'in_progress');

-- Index for rental date ranges
CREATE INDEX idx_rentals_dates
ON rentals (start_date, end_date, status);

-- Index for customer rental history
CREATE INDEX idx_rentals_customer
ON rentals (customer_id, created_at DESC);

-- Index for overdue rental tracking
CREATE INDEX idx_rentals_overdue
ON rentals (end_date, status)
WHERE status = 'in_progress' AND end_date < CURRENT_DATE;
```

### Orders Table

```sql
-- Index for revenue calculations
CREATE INDEX idx_orders_revenue
ON orders (status, created_at, total_amount)
WHERE status = 'completed';

-- Index for customer order history
CREATE INDEX idx_orders_customer
ON orders (customer_id, created_at DESC);

-- Index for pending order management
CREATE INDEX idx_orders_pending
ON orders (status, created_at)
WHERE status IN ('pending', 'processing');
```

## Partial Indexes for Performance

Partial indexes significantly improve query performance for filtered datasets:

```sql
-- Only index low stock items (≤40%)
CREATE INDEX idx_low_stock_only
ON equipment (available_quantity, total_quantity)
WHERE (available_quantity::float / NULLIF(total_quantity, 0)::float) <= 0.4;

-- Only index upcoming maintenance (next 30 days)
CREATE INDEX idx_upcoming_maintenance
ON equipment_maintenance (scheduled_date, equipment_id)
WHERE status = 'scheduled'
  AND scheduled_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '30 days';

-- Only index recent audit logs (last 90 days)
CREATE INDEX idx_recent_audit
ON admin_audit_log (created_at DESC, action_type)
WHERE created_at >= CURRENT_DATE - INTERVAL '90 days';
```

## Composite Indexes for Complex Queries

These indexes support multi-column filtering and sorting:

```sql
-- Equipment availability with category filter
CREATE INDEX idx_equipment_availability_category
ON equipment (category, available_quantity, total_quantity, name);

-- Maintenance with priority and date filtering
CREATE INDEX idx_maintenance_priority_date
ON equipment_maintenance (priority DESC, scheduled_date ASC, status);

-- Rentals with customer and date filtering
CREATE INDEX idx_rentals_customer_dates
ON rentals (customer_id, start_date, end_date, status);
```

## Index Maintenance and Monitoring

### Monitor Index Usage

```sql
-- Check index usage statistics
SELECT
  schemaname,
  tablename,
  indexname,
  idx_scan as index_scans,
  idx_tup_read as tuples_read,
  idx_tup_fetch as tuples_fetched
FROM pg_stat_user_indexes
WHERE schemaname = 'public'
ORDER BY idx_scan DESC;

-- Identify unused indexes
SELECT
  schemaname,
  tablename,
  indexname
FROM pg_stat_user_indexes
WHERE idx_scan = 0
  AND indexname NOT LIKE 'pg_toast%'
  AND schemaname = 'public';
```

### Vacuum and Analyze

```sql
-- Regular maintenance to keep statistics up to date
VACUUM ANALYZE equipment;
VACUUM ANALYZE equipment_maintenance;
VACUUM ANALYZE admin_audit_log;
VACUUM ANALYZE rentals;
VACUUM ANALYZE orders;
```

### Reindex for Bloat Reduction

```sql
-- Reindex tables that have significant updates
REINDEX TABLE equipment;
REINDEX TABLE equipment_maintenance;
REINDEX TABLE admin_audit_log;
```

## Performance Optimization Guidelines

### 1. Query Optimization

- **Use `SELECT` with specific columns** instead of `SELECT *`
- **Apply filters early** in the query chain
- **Use `LIMIT`** for paginated results
- **Leverage partial indexes** for frequently filtered datasets

### 2. Join Optimization

- **Join on indexed columns** (foreign keys)
- **Use appropriate join types** (INNER vs LEFT JOIN)
- **Avoid unnecessary joins** by selecting only required data

### 3. Caching Strategy

- **Cache frequently accessed data** (5-minute TTL for admin queries)
- **Invalidate cache** on data modifications
- **Use React Query** or similar for client-side caching

### 4. Query Analysis

```sql
-- Analyze query execution plan
EXPLAIN ANALYZE
SELECT * FROM equipment
WHERE available_quantity <= (total_quantity * 0.4)
ORDER BY available_quantity ASC;

-- Check query cost
EXPLAIN (FORMAT JSON)
SELECT * FROM equipment_maintenance
WHERE status = 'scheduled'
  AND scheduled_date <= CURRENT_DATE + INTERVAL '7 days';
```

## Expected Performance Improvements

With proper indexing, expect the following performance gains:

| Query Type | Without Index | With Index | Improvement |
|------------|---------------|------------|-------------|
| Low stock alerts | 500-1000ms | 50-100ms | 10x faster |
| Maintenance schedule | 300-600ms | 30-60ms | 10x faster |
| Inventory adjustments history | 400-800ms | 40-80ms | 10x faster |
| Equipment search | 800-1500ms | 80-150ms | 10x faster |
| Dashboard summary | 1000-2000ms | 100-200ms | 10x faster |

## Implementation Checklist

- [ ] Create all critical indexes for production database
- [ ] Set up regular `VACUUM ANALYZE` schedule (daily)
- [ ] Monitor index usage weekly
- [ ] Remove unused indexes after 30 days of zero usage
- [ ] Reindex tables monthly or when bloat exceeds 30%
- [ ] Update query plans when schema changes
- [ ] Test query performance with production-like data volumes

## Database Configuration Recommendations

```sql
-- Optimize for read-heavy workloads
ALTER SYSTEM SET shared_buffers = '256MB';
ALTER SYSTEM SET effective_cache_size = '1GB';
ALTER SYSTEM SET maintenance_work_mem = '64MB';
ALTER SYSTEM SET random_page_cost = 1.1;
ALTER SYSTEM SET effective_io_concurrency = 200;

-- Reload configuration
SELECT pg_reload_conf();
```

## Monitoring Queries

```sql
-- Active queries taking longer than 100ms
SELECT
  pid,
  now() - query_start AS duration,
  query,
  state
FROM pg_stat_activity
WHERE (now() - query_start) > interval '100 milliseconds'
  AND state = 'active'
ORDER BY duration DESC;

-- Table sizes and index sizes
SELECT
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS total_size,
  pg_size_pretty(pg_relation_size(schemaname||'.'||tablename)) AS table_size,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename) - pg_relation_size(schemaname||'.'||tablename)) AS indexes_size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

## Notes

- **Indexes increase write overhead**: Balance read performance with write performance
- **Partial indexes save space**: Use them for filtered queries
- **Monitor index bloat**: Reindex when necessary
- **Test with production data volumes**: Performance varies with data size
- **Update statistics regularly**: Ensures query planner makes optimal decisions

---

**Last Updated**: 2025-10-19
**Status**: Ready for implementation in production database
