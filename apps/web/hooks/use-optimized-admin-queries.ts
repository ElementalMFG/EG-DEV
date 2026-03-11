/**
 * Optimized Admin Query Hooks
 *
 * React hooks that use optimized database queries with:
 * - Query result caching
 * - Automatic refetching strategies
 * - Optimistic updates
 * - Error handling
 */

import { useState, useEffect, useCallback, useRef } from 'react'
import supabase from '@/lib/supabase/client'
import {
  getMaintenanceRecordsOptimized,
  getLowStockAlertsOptimized,
  getInventoryAdjustmentsOptimized,
  getEquipmentWithStatsOptimized,
  getAdminDashboardSummaryOptimized,
  getCachedQuery,
  setCachedQuery,
} from '@/lib/db/queries/admin-optimized'

interface UseQueryOptions {
  refetchInterval?: number // Auto-refetch interval in milliseconds
  cacheTime?: number // Cache duration in milliseconds
  enabled?: boolean // Enable/disable query
}

/**
 * Hook for fetching maintenance records with optimizations
 */
export function useMaintenanceRecords(
  filters: {
    status?: string
    equipmentId?: string
    dateFrom?: string
    dateTo?: string
    priority?: string
  } = {},
  options: UseQueryOptions = {}
) {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const intervalRef = useRef<NodeJS.Timeout>()

  const cacheKey = `maintenance:${JSON.stringify(filters)}`

  const fetchData = useCallback(async () => {
    // Check cache first
    const cached = getCachedQuery(cacheKey)
    if (cached && !options.refetchInterval) {
      setData(cached)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const records = await getMaintenanceRecordsOptimized(supabase, filters)
      setData(records)
      setCachedQuery(cacheKey, records)
      setError(null)
    } catch (err) {
      setError(err as Error)
      console.error('Failed to fetch maintenance records:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, filters, cacheKey, options.refetchInterval])

  useEffect(() => {
    if (options.enabled === false) return

    fetchData()

    // Set up auto-refetch if interval specified
    if (options.refetchInterval) {
      intervalRef.current = setInterval(fetchData, options.refetchInterval)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [fetchData, options.enabled, options.refetchInterval])

  return { data, loading, error, refetch: fetchData }
}

/**
 * Hook for fetching low stock alerts with optimizations
 */
export function useLowStockAlerts(
  filters: {
    category?: string
    severity?: 'critical' | 'warning'
  } = {},
  options: UseQueryOptions = {}
) {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const intervalRef = useRef<NodeJS.Timeout>()

  const cacheKey = `lowstock:${JSON.stringify(filters)}`

  const fetchData = useCallback(async () => {
    const cached = getCachedQuery(cacheKey)
    if (cached && !options.refetchInterval) {
      setData(cached)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const alerts = await getLowStockAlertsOptimized(supabase, filters)
      setData(alerts)
      setCachedQuery(cacheKey, alerts)
      setError(null)
    } catch (err) {
      setError(err as Error)
      console.error('Failed to fetch low stock alerts:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, filters, cacheKey, options.refetchInterval])

  useEffect(() => {
    if (options.enabled === false) return

    fetchData()

    if (options.refetchInterval) {
      intervalRef.current = setInterval(fetchData, options.refetchInterval)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [fetchData, options.enabled, options.refetchInterval])

  return { data, loading, error, refetch: fetchData }
}

/**
 * Hook for fetching inventory adjustment history with optimizations
 */
export function useInventoryAdjustments(
  filters: {
    equipmentId?: string
    adjustmentType?: 'add' | 'subtract'
    dateFrom?: string
    dateTo?: string
    limit?: number
  } = {},
  options: UseQueryOptions = {}
) {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const cacheKey = `adjustments:${JSON.stringify(filters)}`

  const fetchData = useCallback(async () => {
    const cached = getCachedQuery(cacheKey)
    if (cached) {
      setData(cached)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const adjustments = await getInventoryAdjustmentsOptimized(supabase, filters)
      setData(adjustments)
      setCachedQuery(cacheKey, adjustments)
      setError(null)
    } catch (err) {
      setError(err as Error)
      console.error('Failed to fetch inventory adjustments:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, filters, cacheKey])

  useEffect(() => {
    if (options.enabled === false) return
    fetchData()
  }, [fetchData, options.enabled])

  return { data, loading, error, refetch: fetchData }
}

/**
 * Hook for fetching equipment with statistics with optimizations
 */
export function useEquipmentWithStats(
  filters: {
    category?: string
    status?: string
    search?: string
    limit?: number
    offset?: number
  } = {},
  options: UseQueryOptions = {}
) {
  const [data, setData] = useState<any[]>([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const cacheKey = `equipment:${JSON.stringify(filters)}`

  const fetchData = useCallback(async () => {
    const cached = getCachedQuery(cacheKey)
    if (cached) {
      setData(cached.equipment)
      setCount(cached.count)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const result = await getEquipmentWithStatsOptimized(supabase, filters)
      setData(result.equipment)
      setCount(result.count)
      setCachedQuery(cacheKey, result)
      setError(null)
    } catch (err) {
      setError(err as Error)
      console.error('Failed to fetch equipment:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, filters, cacheKey])

  useEffect(() => {
    if (options.enabled === false) return
    fetchData()
  }, [fetchData, options.enabled])

  return { data, count, loading, error, refetch: fetchData }
}

/**
 * Hook for fetching admin dashboard summary with optimizations
 */
export function useAdminDashboardSummary(options: UseQueryOptions = {}) {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const intervalRef = useRef<NodeJS.Timeout>()

  const cacheKey = 'dashboard:summary'

  const fetchData = useCallback(async () => {
    const cached = getCachedQuery(cacheKey)
    if (cached && !options.refetchInterval) {
      setData(cached)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const summary = await getAdminDashboardSummaryOptimized(supabase)
      setData(summary)
      setCachedQuery(cacheKey, summary)
      setError(null)
    } catch (err) {
      setError(err as Error)
      console.error('Failed to fetch dashboard summary:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase, cacheKey, options.refetchInterval])

  useEffect(() => {
    if (options.enabled === false) return

    fetchData()

    // Auto-refetch every 30 seconds for real-time dashboard
    if (options.refetchInterval) {
      intervalRef.current = setInterval(fetchData, options.refetchInterval)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [fetchData, options.enabled, options.refetchInterval])

  return { data, loading, error, refetch: fetchData }
}

/**
 * Hook for optimistic updates on inventory adjustments
 */
export function useOptimisticInventoryUpdate() {
  const [optimisticData, setOptimisticData] = useState<Map<string, any>>(new Map())

  const updateOptimistically = useCallback((equipmentId: string, adjustment: any) => {
    setOptimisticData((prev) => {
      const newMap = new Map(prev)
      newMap.set(equipmentId, adjustment)
      return newMap
    })

    // Clear optimistic update after 5 seconds
    setTimeout(() => {
      setOptimisticData((prev) => {
        const newMap = new Map(prev)
        newMap.delete(equipmentId)
        return newMap
      })
    }, 5000)
  }, [])

  const getOptimisticUpdate = useCallback((equipmentId: string) => {
    return optimisticData.get(equipmentId)
  }, [optimisticData])

  return { updateOptimistically, getOptimisticUpdate }
}
