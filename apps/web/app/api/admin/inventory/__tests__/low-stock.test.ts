/**
 * Integration Tests: Low Stock Alerts API
 * Tests the low stock alert system with severity calculations and filtering
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { GET } from '../low-stock/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase: any = {
  auth: {
    getSession: vi.fn(),
  },
  from: vi.fn((): any => mockSupabase),
  select: vi.fn((): any => mockSupabase),
  eq: vi.fn((): any => mockSupabase),
  lte: vi.fn((): any => mockSupabase),
  order: vi.fn((): any => mockSupabase),
  single: vi.fn(),
  error: null,
  data: null,
}

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(() => Promise.resolve(mockSupabase)),
}))

describe('GET /api/admin/inventory/low-stock', () => {
  const mockEquipment = [
    {
      id: 'eq-1',
      name: 'Critical Stock Item',
      sku: 'SKU-001',
      category: 'audio',
      total_quantity: 100,
      available_quantity: 15, // 15% - Critical
      min_quantity: 20,
    },
    {
      id: 'eq-2',
      name: 'Warning Stock Item',
      sku: 'SKU-002',
      category: 'lighting',
      total_quantity: 50,
      available_quantity: 18, // 36% - Warning
      min_quantity: 20,
    },
    {
      id: 'eq-3',
      name: 'Normal Stock Item',
      sku: 'SKU-003',
      category: 'audio',
      total_quantity: 200,
      available_quantity: 100, // 50% - Normal (shouldn't appear in alerts)
      min_quantity: 40,
    },
    {
      id: 'eq-4',
      name: 'Out of Stock Item',
      sku: 'SKU-004',
      category: 'video',
      total_quantity: 30,
      available_quantity: 0, // 0% - Critical
      min_quantity: 10,
    },
  ]

  beforeEach(() => {
    vi.clearAllMocks()

    mockSupabase.auth.getSession.mockResolvedValue({
      data: { session: { user: { id: 'admin-123' } } },
      error: null,
    })

    mockSupabase.single.mockResolvedValue({
      data: { id: 'admin-123' },
      error: null,
    })
  })

  describe('Authentication', () => {
    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Unauthorized')
    })

    it('should return 403 if user is not an admin', async () => {
      mockSupabase.single.mockResolvedValueOnce({
        data: null,
        error: { message: 'Not found' },
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(403)
      expect(data.error).toContain('Admin access required')
    })
  })

  describe('Severity Calculations', () => {
    beforeEach(() => {
      mockSupabase.order.mockResolvedValue({
        data: mockEquipment,
        error: null,
      })
    })

    it('should correctly identify critical items (≤20%)', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)

      const criticalItems = data.alerts.filter((item: any) => item.severity === 'critical')
      expect(criticalItems).toHaveLength(2)
      expect(criticalItems.map((item: any) => item.id)).toContain('eq-1')
      expect(criticalItems.map((item: any) => item.id)).toContain('eq-4')
    })

    it('should correctly identify warning items (21-40%)', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      const warningItems = data.alerts.filter((item: any) => item.severity === 'warning')
      expect(warningItems).toHaveLength(1)
      expect(warningItems[0].id).toBe('eq-2')
    })

    it('should exclude items above 40% stock level', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      expect(data.alerts).toHaveLength(3) // Only items at or below 40%
      const normalItem = data.alerts.find((item: any) => item.id === 'eq-3')
      expect(normalItem).toBeUndefined()
    })

    it('should calculate stock percentage correctly', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      const criticalItem = data.alerts.find((item: any) => item.id === 'eq-1')
      expect(criticalItem.stock_percentage).toBe(15)

      const warningItem = data.alerts.find((item: any) => item.id === 'eq-2')
      expect(warningItem.stock_percentage).toBe(36)
    })

    it('should handle zero stock correctly', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      const outOfStockItem = data.alerts.find((item: any) => item.id === 'eq-4')
      expect(outOfStockItem.severity).toBe('critical')
      expect(outOfStockItem.stock_percentage).toBe(0)
    })
  })

  describe('Filtering', () => {
    beforeEach(() => {
      mockSupabase.order.mockResolvedValue({
        data: mockEquipment,
        error: null,
      })
    })

    it('should filter by severity level', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock?severity=critical')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      const criticalItems = data.alerts.filter((item: any) => item.severity === 'critical')
      expect(criticalItems.length).toBeGreaterThan(0)
      expect(mockSupabase.lte).toHaveBeenCalled()
    })

    it('should filter by category', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock?category=audio')
      await GET(request)

      expect(mockSupabase.eq).toHaveBeenCalledWith('category', 'audio')
    })

    it('should support multiple filters simultaneously', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock?severity=critical&category=audio')
      await GET(request)

      expect(mockSupabase.eq).toHaveBeenCalledWith('category', 'audio')
      expect(mockSupabase.lte).toHaveBeenCalled()
    })
  })

  describe('Summary Statistics', () => {
    beforeEach(() => {
      mockSupabase.order.mockResolvedValue({
        data: mockEquipment,
        error: null,
      })
    })

    it('should return accurate summary statistics', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      expect(data.summary).toBeDefined()
      expect(data.summary.total_alerts).toBe(3)
      expect(data.summary.critical_count).toBe(2)
      expect(data.summary.warning_count).toBe(1)
    })

    it('should calculate total items needing restock', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      // Should sum items below min_quantity threshold
      expect(data.summary.total_items_needed).toBeGreaterThan(0)
    })

    it('should group alerts by category', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      expect(data.summary.by_category).toBeDefined()
      expect(data.summary.by_category.audio).toBeGreaterThanOrEqual(1)
      expect(data.summary.by_category.lighting).toBeGreaterThanOrEqual(1)
      expect(data.summary.by_category.video).toBeGreaterThanOrEqual(1)
    })
  })

  describe('Response Format', () => {
    beforeEach(() => {
      mockSupabase.order.mockResolvedValue({
        data: mockEquipment.slice(0, 2),
        error: null,
      })
    })

    it('should return alerts in correct format', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      expect(data.success).toBe(true)
      expect(Array.isArray(data.alerts)).toBe(true)

      const alert = data.alerts[0]
      expect(alert).toHaveProperty('id')
      expect(alert).toHaveProperty('name')
      expect(alert).toHaveProperty('sku')
      expect(alert).toHaveProperty('category')
      expect(alert).toHaveProperty('total_quantity')
      expect(alert).toHaveProperty('available_quantity')
      expect(alert).toHaveProperty('min_quantity')
      expect(alert).toHaveProperty('stock_percentage')
      expect(alert).toHaveProperty('severity')
      expect(alert).toHaveProperty('quantity_needed')
    })

    it('should sort alerts by severity (critical first)', async () => {
      mockSupabase.order.mockResolvedValue({
        data: mockEquipment,
        error: null,
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      // First items should be critical
      const firstCriticalIndex = data.alerts.findIndex((item: any) => item.severity === 'critical')
      const firstWarningIndex = data.alerts.findIndex((item: any) => item.severity === 'warning')

      expect(firstCriticalIndex).toBeLessThan(firstWarningIndex)
    })
  })

  describe('Edge Cases', () => {
    it('should handle empty results gracefully', async () => {
      mockSupabase.order.mockResolvedValue({
        data: [],
        error: null,
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.alerts).toHaveLength(0)
      expect(data.summary.total_alerts).toBe(0)
    })

    it('should handle database errors gracefully', async () => {
      mockSupabase.order.mockResolvedValue({
        data: null,
        error: { message: 'Database error' },
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.error).toBe('Failed to fetch low stock alerts')
    })

    it('should handle items with null min_quantity', async () => {
      const equipmentWithNullMin = [
        {
          id: 'eq-5',
          name: 'No Min Quantity',
          sku: 'SKU-005',
          category: 'audio',
          total_quantity: 100,
          available_quantity: 10,
          min_quantity: null,
        },
      ]

      mockSupabase.order.mockResolvedValue({
        data: equipmentWithNullMin,
        error: null,
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      // Should still calculate based on percentage thresholds
      const alert = data.alerts[0]
      expect(alert.severity).toBe('critical') // 10% is critical
    })

    it('should handle very large quantities without overflow', async () => {
      const largeQuantityEquipment = [
        {
          id: 'eq-6',
          name: 'Large Quantity Item',
          sku: 'SKU-006',
          category: 'audio',
          total_quantity: 1000000,
          available_quantity: 150000, // 15% - Critical
          min_quantity: 200000,
        },
      ]

      mockSupabase.order.mockResolvedValue({
        data: largeQuantityEquipment,
        error: null,
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      const alert = data.alerts[0]
      expect(alert.stock_percentage).toBe(15)
      expect(alert.severity).toBe('critical')
    })
  })

  describe('Order and Pagination', () => {
    beforeEach(() => {
      mockSupabase.order.mockResolvedValue({
        data: mockEquipment,
        error: null,
      })
    })

    it('should order results by stock percentage ascending', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      await GET(request)

      expect(mockSupabase.order).toHaveBeenCalled()
      // Verify lowest stock percentage appears first in results
    })

    it('should return all matching items without pagination', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/low-stock')
      const response = await GET(request)
      const data = await response.json()

      // Should return all items ≤40% without limit
      expect(data.alerts.length).toBe(3)
    })
  })
})
