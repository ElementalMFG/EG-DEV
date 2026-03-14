/**
 * Integration Tests: Inventory Adjustment API
 * Tests the complete inventory adjustment flow with authentication and validation
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { POST } from '../adjust/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase: any = {
  auth: {
    getSession: vi.fn(),
  },
  from: vi.fn((): any => mockSupabase),
  select: vi.fn((): any => mockSupabase),
  insert: vi.fn((): any => mockSupabase),
  update: vi.fn((): any => mockSupabase),
  eq: vi.fn((): any => mockSupabase),
  single: vi.fn(),
  error: null,
  data: null,
}

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(() => Promise.resolve(mockSupabase)),
}))

describe('POST /api/admin/inventory/adjust', () => {
  const validRequestBody = {
    equipmentId: 'eq-123',
    adjustmentType: 'add',
    quantity: 5,
    reason: 'purchase',
    notes: 'New shipment received',
    previousQuantity: 10,
    newQuantity: 15,
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Authentication', () => {
    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
        method: 'POST',
        body: JSON.stringify(validRequestBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Unauthorized')
    })

    it('should return 403 if user is not an admin', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: null,
        error: { message: 'Not found' },
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
        method: 'POST',
        body: JSON.stringify(validRequestBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(403)
      expect(data.error).toContain('Admin access required')
    })
  })

  describe('Validation', () => {
    beforeEach(() => {
      mockSupabase.auth.getSession.mockResolvedValue({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockImplementation(() => {
        const calls = mockSupabase.from.mock.calls
        const lastCall = calls[calls.length - 1]

        if (lastCall[0] === 'admin_users') {
          return Promise.resolve({
            data: { id: 'admin-123', role: 'super_admin' },
            error: null,
          })
        }

        return Promise.resolve({
          data: {
            id: 'eq-123',
            name: 'Test Equipment',
            sku: 'SKU-123',
            total_quantity: 10,
            available_quantity: 8,
          },
          error: null,
        })
      })
    })

    it('should return 400 if request body is invalid', async () => {
      const invalidBody = {
        equipmentId: 'invalid',
        adjustmentType: 'invalid-type',
      }

      const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
        method: 'POST',
        body: JSON.stringify(invalidBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Invalid input data')
    })

    it('should return 404 if equipment is not found', async () => {
      mockSupabase.single.mockImplementation(() => {
        const calls = mockSupabase.from.mock.calls
        const lastCall = calls[calls.length - 1]

        if (lastCall[0] === 'admin_users') {
          return Promise.resolve({
            data: { id: 'admin-123', role: 'super_admin' },
            error: null,
          })
        }

        return Promise.resolve({
          data: null,
          error: { message: 'Not found' },
        })
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
        method: 'POST',
        body: JSON.stringify(validRequestBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(404)
      expect(data.error).toBe('Equipment not found')
    })

    it('should return 409 if quantity mismatch occurs', async () => {
      mockSupabase.single.mockImplementation(() => {
        const calls = mockSupabase.from.mock.calls
        const lastCall = calls[calls.length - 1]

        if (lastCall[0] === 'admin_users') {
          return Promise.resolve({
            data: { id: 'admin-123', role: 'super_admin' },
            error: null,
          })
        }

        return Promise.resolve({
          data: {
            id: 'eq-123',
            name: 'Test Equipment',
            sku: 'SKU-123',
            total_quantity: 15, // Different from previousQuantity
            available_quantity: 12,
          },
          error: null,
        })
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
        method: 'POST',
        body: JSON.stringify(validRequestBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(409)
      expect(data.error).toContain('Quantity mismatch')
    })
  })

  describe('Successful Adjustment', () => {
    beforeEach(() => {
      mockSupabase.auth.getSession.mockResolvedValue({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockImplementation(() => {
        const calls = mockSupabase.from.mock.calls
        const lastCall = calls[calls.length - 1]

        if (lastCall[0] === 'admin_users') {
          return Promise.resolve({
            data: { id: 'admin-123', role: 'super_admin' },
            error: null,
          })
        }

        return Promise.resolve({
          data: {
            id: 'eq-123',
            name: 'Test Equipment',
            sku: 'SKU-123',
            total_quantity: 10,
            available_quantity: 8,
          },
          error: null,
        })
      })

      mockSupabase.update.mockReturnValue(mockSupabase)
      mockSupabase.eq.mockResolvedValue({ data: null, error: null })
      mockSupabase.insert.mockResolvedValue({ data: null, error: null })
    })

    it('should successfully add inventory', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
        method: 'POST',
        body: JSON.stringify(validRequestBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.equipment.new_quantity).toBe(15)
      expect(data.message).toBe('Inventory adjusted successfully')
    })

    it('should successfully subtract inventory', async () => {
      const subtractBody = {
        ...validRequestBody,
        adjustmentType: 'subtract',
        quantity: 3,
        newQuantity: 7,
      }

      const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
        method: 'POST',
        body: JSON.stringify(subtractBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.equipment.new_quantity).toBe(7)
    })

    it('should update both total and available quantities', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
        method: 'POST',
        body: JSON.stringify(validRequestBody),
      })

      await POST(request)

      // Verify update was called with correct values
      expect(mockSupabase.update).toHaveBeenCalledWith(
        expect.objectContaining({
          total_quantity: 15,
          available_quantity: expect.any(Number),
        })
      )
    })

    it('should create audit log entry', async () => {
      const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
        method: 'POST',
        body: JSON.stringify(validRequestBody),
      })

      await POST(request)

      // Verify audit log was created
      expect(mockSupabase.insert).toHaveBeenCalled()
      const insertCalls = mockSupabase.insert.mock.calls
      const auditLogCall = insertCalls.find((call: any) =>
        call[0]?.action_type === 'inventory_adjustment'
      )
      expect(auditLogCall).toBeDefined()
    })

    it('should handle different adjustment reasons', async () => {
      const reasons = ['purchase', 'damaged', 'returned', 'maintenance', 'sold', 'donated', 'theft', 'audit', 'other']

      for (const reason of reasons) {
        const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
          method: 'POST',
          body: JSON.stringify({ ...validRequestBody, reason }),
        })

        const response = await POST(request)
        expect(response.status).toBe(200)
      }
    })
  })

  describe('Edge Cases', () => {
    beforeEach(() => {
      mockSupabase.auth.getSession.mockResolvedValue({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockImplementation(() => {
        const calls = mockSupabase.from.mock.calls
        const lastCall = calls[calls.length - 1]

        if (lastCall[0] === 'admin_users') {
          return Promise.resolve({
            data: { id: 'admin-123', role: 'super_admin' },
            error: null,
          })
        }

        return Promise.resolve({
          data: {
            id: 'eq-123',
            name: 'Test Equipment',
            sku: 'SKU-123',
            total_quantity: 10,
            available_quantity: 8,
          },
          error: null,
        })
      })

      mockSupabase.update.mockReturnValue(mockSupabase)
      mockSupabase.eq.mockResolvedValue({ data: null, error: null })
      mockSupabase.insert.mockResolvedValue({ data: null, error: null })
    })

    it('should prevent available quantity from going negative', async () => {
      mockSupabase.single.mockImplementation(() => {
        const calls = mockSupabase.from.mock.calls
        const lastCall = calls[calls.length - 1]

        if (lastCall[0] === 'admin_users') {
          return Promise.resolve({
            data: { id: 'admin-123', role: 'super_admin' },
            error: null,
          })
        }

        return Promise.resolve({
          data: {
            id: 'eq-123',
            name: 'Test Equipment',
            sku: 'SKU-123',
            total_quantity: 10,
            available_quantity: 2,
          },
          error: null,
        })
      })

      const subtractBody = {
        ...validRequestBody,
        adjustmentType: 'subtract',
        quantity: 8,
        previousQuantity: 10,
        newQuantity: 2,
      }

      const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
        method: 'POST',
        body: JSON.stringify(subtractBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      // Available quantity should be 0 or greater
      expect(data.equipment.available_quantity).toBeGreaterThanOrEqual(0)
    })

    it('should handle update failure gracefully', async () => {
      mockSupabase.eq.mockResolvedValueOnce({
        data: null,
        error: { message: 'Update failed' },
      })

      const request = new NextRequest('http://localhost/api/admin/inventory/adjust', {
        method: 'POST',
        body: JSON.stringify(validRequestBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.error).toBe('Failed to update inventory')
    })
  })
})
