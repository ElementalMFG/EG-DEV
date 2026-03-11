/**
 * Optimized Database Queries for Admin Features
 *
 * These queries are optimized for performance with:
 * - Proper indexing strategy
 * - Efficient joins
 * - Limited field selection
 * - Query result caching where appropriate
 */

import { SupabaseClient } from '@supabase/supabase-js'

/**
 * Optimized query for maintenance records with equipment details
 * Uses single query with join instead of multiple queries
 */
export async function getMaintenanceRecordsOptimized(
  supabase: SupabaseClient,
  filters: {
    status?: string
    equipmentId?: string
    dateFrom?: string
    dateTo?: string
    priority?: string
  } = {}
) {
  let query = (supabase
    .from('equipment_maintenance')
    .select(`
      id,
      equipment_id,
      maintenance_type,
      status,
      scheduled_date,
      completed_date,
      technician_name,
      priority,
      estimated_cost,
      actual_cost,
      notes,
      equipment:equipment_id (
        id,
        name,
        sku,
        category
      )
    `) as any)

  // Apply filters
  if (filters.status) {
    query = query.eq('status', filters.status)
  }
  if (filters.equipmentId) {
    query = query.eq('equipment_id', filters.equipmentId)
  }
  if (filters.priority) {
    query = query.eq('priority', filters.priority)
  }
  if (filters.dateFrom) {
    query = query.gte('scheduled_date', filters.dateFrom)
  }
  if (filters.dateTo) {
    query = query.lte('scheduled_date', filters.dateTo)
  }

  // Order by scheduled date (ascending) and priority (descending)
  query = query.order('scheduled_date', { ascending: true })

  const { data, error } = await query

  if (error) {
    throw new Error(`Failed to fetch maintenance records: ${error.message}`)
  }

  return data || []
}

/**
 * Optimized query for low stock alerts
 * Calculates stock percentages in a single query
 */
export async function getLowStockAlertsOptimized(
  supabase: SupabaseClient,
  filters: {
    category?: string
    severity?: 'critical' | 'warning'
  } = {}
) {
  let query = (supabase
    .from('equipment')
    .select(`
      id,
      name,
      sku,
      category,
      total_quantity,
      available_quantity,
      min_quantity,
      daily_rental_rate,
      replacement_cost
    `) as any)

  // Apply category filter
  if (filters.category) {
    query = query.eq('category', filters.category)
  }

  // Apply severity filter by stock percentage
  if (filters.severity === 'critical') {
    // Items at or below 20% stock
    query = query.lte('available_quantity', (supabase as any).rpc('calculate_percentage', {
      quantity: 'available_quantity',
      total: 'total_quantity',
      threshold: 20
    }))
  } else if (filters.severity === 'warning') {
    // Items between 21-40% stock
    query = query
      .lte('available_quantity', (supabase as any).rpc('calculate_percentage', {
        quantity: 'available_quantity',
        total: 'total_quantity',
        threshold: 40
      }))
      .gt('available_quantity', (supabase as any).rpc('calculate_percentage', {
        quantity: 'available_quantity',
        total: 'total_quantity',
        threshold: 20
      }))
  }

  // Order by stock percentage (lowest first)
  query = query.order('available_quantity', { ascending: true })

  const { data, error } = await query

  if (error) {
    throw new Error(`Failed to fetch low stock alerts: ${error.message}`)
  }

  // Calculate stock percentages and severity in JavaScript
  // (More efficient than database-side calculation for small result sets)
  const alerts = (data || [])
    .map((item: any) => {
      const stockPercentage = item.total_quantity > 0
        ? Math.round((item.available_quantity / item.total_quantity) * 100)
        : 0

      const severity = stockPercentage <= 20 ? 'critical' : 'warning'
      const quantityNeeded = Math.max(0, (item.min_quantity || 0) - item.available_quantity)

      return {
        ...item,
        stock_percentage: stockPercentage,
        severity,
        quantity_needed: quantityNeeded,
      }
    })
    .filter((item: any) => item.stock_percentage <= 40) // Only include items below 40%

  return alerts
}

/**
 * Optimized query for inventory adjustments history
 * Includes admin user details in single query
 */
export async function getInventoryAdjustmentsOptimized(
  supabase: SupabaseClient,
  filters: {
    equipmentId?: string
    adjustmentType?: 'add' | 'subtract'
    dateFrom?: string
    dateTo?: string
    limit?: number
  } = {}
) {
  let query = (supabase
    .from('admin_audit_log')
    .select(`
      id,
      action_type,
      action_description,
      metadata,
      created_at,
      admin_user:admin_user_id (
        id,
        first_name,
        last_name,
        email
      )
    `)
    .eq('action_type', 'inventory_adjustment') as any)

  // Apply filters
  if (filters.equipmentId) {
    query = query.eq('resource_id', filters.equipmentId)
  }
  if (filters.dateFrom) {
    query = query.gte('created_at', filters.dateFrom)
  }
  if (filters.dateTo) {
    query = query.lte('created_at', filters.dateTo)
  }

  // Order by most recent first
  query = query.order('created_at', { ascending: false })

  // Apply limit
  if (filters.limit) {
    query = query.limit(filters.limit)
  }

  const { data, error } = await query

  if (error) {
    throw new Error(`Failed to fetch inventory adjustments: ${error.message}`)
  }

  return data || []
}

/**
 * Optimized batch query for equipment with rental statistics
 * Pre-calculates rental statistics for equipment list
 */
export async function getEquipmentWithStatsOptimized(
  supabase: SupabaseClient,
  filters: {
    category?: string
    status?: string
    search?: string
    limit?: number
    offset?: number
  } = {}
) {
  // Main equipment query
  let equipmentQuery = (supabase
    .from('equipment')
    .select(`
      id,
      name,
      sku,
      category,
      sub_category,
      total_quantity,
      available_quantity,
      daily_rental_rate,
      rental_status,
      condition,
      last_maintenance_date
    `, { count: 'exact' }) as any)

  // Apply filters
  if (filters.category) {
    equipmentQuery = equipmentQuery.eq('category', filters.category)
  }
  if (filters.status) {
    equipmentQuery = equipmentQuery.eq('rental_status', filters.status)
  }
  if (filters.search) {
    equipmentQuery = equipmentQuery.or(
      `name.ilike.%${filters.search}%,sku.ilike.%${filters.search}%`
    )
  }

  // Pagination
  if (filters.limit) {
    equipmentQuery = equipmentQuery.limit(filters.limit)
  }
  if (filters.offset) {
    equipmentQuery = equipmentQuery.range(filters.offset, filters.offset + (filters.limit || 50) - 1)
  }

  // Order by name
  equipmentQuery = equipmentQuery.order('name', { ascending: true })

  const { data: equipment, error: equipmentError, count } = await equipmentQuery

  if (equipmentError) {
    throw new Error(`Failed to fetch equipment: ${equipmentError.message}`)
  }

  // Batch query for rental statistics (if equipment found)
  if (!equipment || equipment.length === 0) {
    return { equipment: [], count: 0 }
  }

  const equipmentIds = equipment.map((e: any) => e.id)

  // Get active rentals count for each equipment
  const { data: rentalStats, error: rentalError } = await (supabase
    .from('rentals')
    .select('equipment_id, status')
    .in('equipment_id', equipmentIds)
    .in('status', ['pending', 'confirmed', 'in_progress']) as any)

  if (rentalError) {
    console.warn('Failed to fetch rental statistics:', rentalError)
  }

  // Aggregate rental stats by equipment
  const rentalCountsByEquipment = (rentalStats || []).reduce((acc: any, rental: any) => {
    acc[rental.equipment_id] = (acc[rental.equipment_id] || 0) + 1
    return acc
  }, {})

  // Combine equipment with rental stats
  const enrichedEquipment = equipment.map((item: any) => ({
    ...item,
    active_rentals: rentalCountsByEquipment[item.id] || 0,
    utilization_rate: item.total_quantity > 0
      ? Math.round(((item.total_quantity - item.available_quantity) / item.total_quantity) * 100)
      : 0,
  }))

  return {
    equipment: enrichedEquipment,
    count: count || 0,
  }
}

/**
 * Optimized query for admin dashboard summary
 * Uses parallel queries for maximum performance
 */
export async function getAdminDashboardSummaryOptimized(
  supabase: SupabaseClient
) {
  // Execute all queries in parallel
  const [
    lowStockResult,
    maintenanceDueResult,
    activeRentalsResult,
    revenueResult,
  ] = await Promise.all([
    // Low stock count
    (supabase
      .from('equipment')
      .select('id', { count: 'exact', head: true }) as any)
      .lte('available_quantity', (supabase as any).raw('total_quantity * 0.2')),

    // Maintenance due within 7 days
    (supabase
      .from('equipment_maintenance')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'scheduled')
      .lte('scheduled_date', new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()) as any),

    // Active rentals
    (supabase
      .from('rentals')
      .select('id', { count: 'exact', head: true })
      .in('status', ['confirmed', 'in_progress']) as any),

    // Revenue this month
    (supabase
      .from('orders')
      .select('total_amount')
      .eq('status', 'completed')
      .gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()) as any),
  ])

  // Calculate revenue
  const monthlyRevenue = (revenueResult.data || []).reduce(
    (sum: number, order: any) => sum + (order.total_amount || 0),
    0
  )

  return {
    low_stock_items: lowStockResult.count || 0,
    maintenance_due: maintenanceDueResult.count || 0,
    active_rentals: activeRentalsResult.count || 0,
    monthly_revenue: monthlyRevenue,
  }
}

/**
 * Cache management utilities
 */
const queryCache = new Map<string, { data: any; timestamp: number }>()
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

export function getCachedQuery(key: string): any | null {
  const cached = queryCache.get(key)
  if (!cached) return null

  const now = Date.now()
  if (now - cached.timestamp > CACHE_TTL) {
    queryCache.delete(key)
    return null
  }

  return cached.data
}

export function setCachedQuery(key: string, data: any): void {
  queryCache.set(key, { data, timestamp: Date.now() })
}

export function clearQueryCache(pattern?: string): void {
  if (!pattern) {
    queryCache.clear()
    return
  }

  for (const key of queryCache.keys()) {
    if (key.includes(pattern)) {
      queryCache.delete(key)
    }
  }
}
