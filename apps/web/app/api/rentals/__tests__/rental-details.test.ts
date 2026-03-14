/**
 * Rental Details API Tests
 * Tests for /api/rentals/[id] endpoint
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { GET, PATCH } from '../[id]/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase: any = {
  auth: {
    getSession: vi.fn(),
  },
  from: vi.fn(() => mockSupabase),
  select: vi.fn(() => mockSupabase),
  update: vi.fn(() => mockSupabase),
  eq: vi.fn(() => mockSupabase),
  single: vi.fn(),
  error: null,
  data: null,
}

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(() => mockSupabase),
}))

describe('Rental Details API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('GET /api/rentals/[id]', () => {
    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/test-id'
      )

      const response = await GET(request, {
        params: Promise.resolve({ id: 'test-id' })
      })
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Unauthorized')
    })

    it('should return 404 if rental not found', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: null,
        error: { message: 'Not found' },
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/invalid-id'
      )

      const response = await GET(request, {
        params: Promise.resolve({ id: 'invalid-id' })
      })
      const data = await response.json()

      expect(response.status).toBe(404)
      expect(data.error).toBe('Rental not found')
    })

    it('should return 403 if user is not owner or admin', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: {
          session: {
            user: {
              id: 'user-1',
              user_metadata: { role: 'customer' }
            }
          }
        },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: {
            id: 'rental-1',
            customer_id: 'other-customer',
            equipment: { name: 'Test Equipment', category: 'audio' },
            customer: { full_name: 'Other User', email: 'other@test.com' }
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-1' },
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/rental-1'
      )

      const response = await GET(request, {
        params: Promise.resolve({ id: 'rental-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(403)
      expect(data.error).toBe('Unauthorized')
    })

    it('should return rental details for owner', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: {
          session: {
            user: {
              id: 'user-1',
              user_metadata: { role: 'customer' }
            }
          }
        },
        error: null,
      })

      const mockRental = {
        id: 'rental-1',
        customer_id: 'cust-1',
        equipment_id: 'eq-1',
        quantity: 2,
        rental_start_date: '2025-10-20',
        rental_end_date: '2025-10-25',
        daily_rate: 100,
        weekly_rate: 600,
        subtotal: 600,
        discount: 0,
        total: 600,
        status: 'confirmed',
        delivery_method: 'pickup',
        delivery_address: null,
        notes: null,
        created_at: '2025-10-17T12:00:00Z',
        equipment: { name: 'Test Speaker', category: 'audio' },
        customer: { full_name: 'Test User', email: 'test@test.com' }
      }

      mockSupabase.single
        .mockResolvedValueOnce({
          data: mockRental,
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-1' },
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/rental-1'
      )

      const response = await GET(request, {
        params: Promise.resolve({ id: 'rental-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.rental).toBeDefined()
      expect(data.rental.id).toBe('rental-1')
      expect(data.rental.equipment_name).toBe('Test Speaker')
      expect(data.rental.total).toBe(600)
      expect(data.rental.status).toBe('confirmed')
    })

    it('should return rental details for admin', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: {
          session: {
            user: {
              id: 'admin-1',
              user_metadata: { role: 'admin' }
            }
          }
        },
        error: null,
      })

      const mockRental = {
        id: 'rental-1',
        customer_id: 'other-cust',
        equipment_id: 'eq-1',
        status: 'active',
        equipment: { name: 'Equipment', category: 'lighting' },
        customer: { full_name: 'Customer', email: 'customer@test.com' }
      }

      mockSupabase.single.mockResolvedValueOnce({
        data: mockRental,
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/rental-1'
      )

      const response = await GET(request, {
        params: Promise.resolve({ id: 'rental-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.rental).toBeDefined()
    })
  })

  describe('PATCH /api/rentals/[id]', () => {
    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/test-id',
        {
          method: 'PATCH',
          body: JSON.stringify({ status: 'prepared' }),
        }
      )

      const response = await PATCH(request, {
        params: Promise.resolve({ id: 'test-id' })
      })
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Unauthorized')
    })

    it('should return 403 if user is not admin', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: {
          session: {
            user: {
              id: 'user-1',
              user_metadata: { role: 'customer' }
            }
          }
        },
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/test-id',
        {
          method: 'PATCH',
          body: JSON.stringify({ status: 'prepared' }),
        }
      )

      const response = await PATCH(request, {
        params: Promise.resolve({ id: 'test-id' })
      })
      const data = await response.json()

      expect(response.status).toBe(403)
      expect(data.error).toBe('Admin access required')
    })

    it('should return 400 for invalid status', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: {
          session: {
            user: {
              id: 'admin-1',
              user_metadata: { role: 'admin' }
            }
          }
        },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'rental-1', status: 'confirmed' },
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/rental-1',
        {
          method: 'PATCH',
          body: JSON.stringify({ status: 'invalid-status' }),
        }
      )

      const response = await PATCH(request, {
        params: Promise.resolve({ id: 'rental-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Invalid status')
    })

    it('should successfully update rental status', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: {
          session: {
            user: {
              id: 'admin-1',
              user_metadata: { role: 'admin' }
            }
          }
        },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: {
            id: 'rental-1',
            status: 'confirmed',
            customer_id: 'cust-1'
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'rental-1',
            status: 'prepared',
            updated_at: '2025-10-17T14:00:00Z'
          },
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/rental-1',
        {
          method: 'PATCH',
          body: JSON.stringify({ status: 'prepared' }),
        }
      )

      const response = await PATCH(request, {
        params: Promise.resolve({ id: 'rental-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.rental.status).toBe('prepared')
    })
  })
})
