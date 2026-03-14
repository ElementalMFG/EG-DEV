/**
 * Rental Booking API Tests
 * Tests for /api/rentals/book endpoint
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { POST } from '../book/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase: any = {
  auth: {
    getSession: vi.fn(),
  },
  from: vi.fn(() => mockSupabase),
  select: vi.fn(() => mockSupabase),
  insert: vi.fn(() => mockSupabase),
  eq: vi.fn(() => mockSupabase),
  in: vi.fn(() => mockSupabase),
  or: vi.fn(() => mockSupabase),
  single: vi.fn(),
  error: null,
  data: null,
}

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(() => mockSupabase),
}))

describe('Rental Booking API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('POST /api/rentals/book', () => {
    it('should return 400 if required fields are missing', async () => {
      const request = new NextRequest(
        'http://localhost:3000/api/rentals/book',
        {
          method: 'POST',
          body: JSON.stringify({}),
        }
      )

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('required')
    })

    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/book',
        {
          method: 'POST',
          body: JSON.stringify({
            equipmentId: 'eq-1',
            quantity: 1,
            rentalStartDate: '2025-10-20',
            rentalEndDate: '2025-10-25',
          }),
        }
      )

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Unauthorized')
    })

    it('should return 404 if equipment not found', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'cust-1', pricing_tier: 'retail' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: null,
          error: { message: 'Not found' },
        })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/book',
        {
          method: 'POST',
          body: JSON.stringify({
            equipmentId: 'invalid-id',
            quantity: 1,
            rentalStartDate: '2025-10-20',
            rentalEndDate: '2025-10-25',
          }),
        }
      )

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(404)
      expect(data.error).toContain('not found')
    })

    it('should return 400 if equipment is not available', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'cust-1', full_name: 'Test User', pricing_tier: 'retail' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'eq-1',
            name: 'Test Equipment',
            daily_rate: 100,
            weekly_rate: 600,
            quantity_available: 5,
            status: 'maintenance',
          },
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/book',
        {
          method: 'POST',
          body: JSON.stringify({
            equipmentId: 'eq-1',
            quantity: 1,
            rentalStartDate: '2025-10-20',
            rentalEndDate: '2025-10-25',
          }),
        }
      )

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('maintenance')
    })

    it('should return 400 if insufficient quantity available', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'cust-1', full_name: 'Test User', pricing_tier: 'retail' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'eq-1',
            name: 'Test Equipment',
            daily_rate: 100,
            quantity_available: 5,
            status: 'available',
          },
          error: null,
        })

      mockSupabase.or.mockResolvedValueOnce({
        data: [
          { quantity: 4 },
          { quantity: 2 },
        ],
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/book',
        {
          method: 'POST',
          body: JSON.stringify({
            equipmentId: 'eq-1',
            quantity: 3,
            rentalStartDate: '2025-10-20',
            rentalEndDate: '2025-10-25',
          }),
        }
      )

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('Insufficient quantity')
      expect(data.requested).toBe(3)
      expect(data.available).toBe(-1) // 5 - 6 reserved
    })

    it('should successfully create rental reservation', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: {
            id: 'cust-1',
            full_name: 'Test User',
            email: 'test@example.com',
            pricing_tier: 'retail',
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'eq-1',
            name: 'Test Speaker',
            category: 'audio',
            daily_rate: 100,
            weekly_rate: 600,
            quantity_available: 10,
            status: 'available',
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'res-1',
            equipment_id: 'eq-1',
            customer_id: 'cust-1',
            quantity: 2,
            rental_start_date: '2025-10-20',
            rental_end_date: '2025-10-25',
            subtotal: 600,
            discount: 0,
            total: 600,
            status: 'confirmed',
          },
          error: null,
        })

      mockSupabase.or.mockResolvedValueOnce({
        data: [],
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/book',
        {
          method: 'POST',
          body: JSON.stringify({
            equipmentId: 'eq-1',
            quantity: 2,
            rentalStartDate: '2025-10-20',
            rentalEndDate: '2025-10-25',
            deliveryMethod: 'pickup',
          }),
        }
      )

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.success).toBe(true)
      expect(data.reservation).toBeDefined()
      expect(data.reservation.id).toBe('res-1')
      expect(data.reservation.total).toBe(600)
      expect(data.reservation.days).toBe(6)
    })

    it('should calculate rental price for weekly rate', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: {
            id: 'cust-1',
            full_name: 'Test User',
            pricing_tier: 'retail',
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'eq-1',
            name: 'Test Lights',
            daily_rate: 150,
            weekly_rate: 900,
            quantity_available: 10,
            status: 'available',
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'res-1',
            subtotal: 900,
            discount: 0,
            total: 900,
          },
          error: null,
        })

      mockSupabase.or.mockResolvedValueOnce({
        data: [],
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/book',
        {
          method: 'POST',
          body: JSON.stringify({
            equipmentId: 'eq-1',
            quantity: 1,
            rentalStartDate: '2025-10-20',
            rentalEndDate: '2025-10-27', // 8 days
            deliveryMethod: 'pickup',
          }),
        }
      )

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.reservation.days).toBe(8)
      // Weekly rate should be applied (8 days >= 7)
      expect(data.reservation.subtotal).toBe(900)
    })

    it('should apply tier-based discount', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: {
            id: 'cust-1',
            full_name: 'VIP Customer',
            pricing_tier: 'vip', // 25% discount
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'eq-1',
            name: 'Test Equipment',
            daily_rate: 100,
            quantity_available: 10,
            status: 'available',
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'res-1',
            subtotal: 500,
            discount: 125,
            total: 375,
          },
          error: null,
        })

      mockSupabase.or.mockResolvedValueOnce({
        data: [],
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/book',
        {
          method: 'POST',
          body: JSON.stringify({
            equipmentId: 'eq-1',
            quantity: 1,
            rentalStartDate: '2025-10-20',
            rentalEndDate: '2025-10-25', // 5 days
            deliveryMethod: 'pickup',
          }),
        }
      )

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.reservation.subtotal).toBe(500)
      expect(data.reservation.discount).toBe(125) // 25% of 500
      expect(data.reservation.total).toBe(375)
    })

    it('should create notifications for admin and customer', async () => {
      const insertSpy = vi.spyOn(mockSupabase, 'insert')

      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: {
            id: 'cust-1',
            full_name: 'Test User',
            pricing_tier: 'retail',
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'eq-1',
            name: 'Test Equipment',
            daily_rate: 100,
            quantity_available: 10,
            status: 'available',
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'res-1' },
          error: null,
        })

      mockSupabase.or.mockResolvedValueOnce({
        data: [],
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/book',
        {
          method: 'POST',
          body: JSON.stringify({
            equipmentId: 'eq-1',
            quantity: 1,
            rentalStartDate: '2025-10-20',
            rentalEndDate: '2025-10-25',
            deliveryMethod: 'pickup',
          }),
        }
      )

      await POST(request)

      // Should create 3 insert calls: reservation + 2 notifications
      expect(insertSpy).toHaveBeenCalledTimes(3)
    })
  })
})
