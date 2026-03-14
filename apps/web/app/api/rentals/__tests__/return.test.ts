/**
 * Rental Return API Tests
 * Tests for /api/rentals/[id]/return endpoint
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { POST } from '../[id]/return/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase: any = {
  auth: {
    getSession: vi.fn(),
  },
  from: vi.fn(() => mockSupabase),
  select: vi.fn(() => mockSupabase),
  update: vi.fn(() => mockSupabase),
  insert: vi.fn(() => mockSupabase),
  eq: vi.fn(() => mockSupabase),
  single: vi.fn(),
  error: null,
  data: null,
}

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(() => mockSupabase),
}))

// Mock email service
vi.mock('@/lib/integrations/email-service', () => ({
  sendRentalReturnConfirmationEmail: vi.fn().mockResolvedValue({ success: true }),
}))

// Mock SMS service
vi.mock('@/lib/integrations/sms-service', () => ({
  sendRentalReturnInitiatedSMS: vi.fn().mockResolvedValue({ success: true }),
}))

describe('Rental Return API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('POST /api/rentals/[id]/return', () => {
    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/test-id/return',
        {
          method: 'POST',
          body: JSON.stringify({ returnMethod: 'dropoff' }),
        }
      )

      const response = await POST(request, {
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
        'http://localhost:3000/api/rentals/invalid-id/return',
        {
          method: 'POST',
          body: JSON.stringify({ returnMethod: 'dropoff' }),
        }
      )

      const response = await POST(request, {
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
            status: 'active',
            equipment: { name: 'Equipment' }
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-1', full_name: 'User', email: 'user@test.com' },
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/rental-1/return',
        {
          method: 'POST',
          body: JSON.stringify({ returnMethod: 'dropoff' }),
        }
      )

      const response = await POST(request, {
        params: Promise.resolve({ id: 'rental-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(403)
      expect(data.error).toBe('Unauthorized')
    })

    it('should return 400 if rental status is not active', async () => {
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
            customer_id: 'cust-1',
            status: 'returned',
            equipment: { name: 'Equipment' }
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-1', full_name: 'User', email: 'user@test.com' },
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/rental-1/return',
        {
          method: 'POST',
          body: JSON.stringify({ returnMethod: 'dropoff' }),
        }
      )

      const response = await POST(request, {
        params: Promise.resolve({ id: 'rental-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('This rental has already been returned')
    })

    it('should successfully initiate return for active rental', async () => {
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
            customer_id: 'cust-1',
            equipment_id: 'eq-1',
            status: 'active',
            equipment: { name: 'Test Equipment' }
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-1', full_name: 'Test User', email: 'test@test.com' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'rental-1',
            status: 'returned',
            actual_return_date: '2025-10-17T14:00:00Z',
            return_notes: 'Returned in good condition'
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { phone: '+1234567890' },
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/rental-1/return',
        {
          method: 'POST',
          body: JSON.stringify({
            returnMethod: 'dropoff',
            returnNotes: 'Returned in good condition',
            returnDate: '2025-10-17T14:00:00Z'
          }),
        }
      )

      const response = await POST(request, {
        params: Promise.resolve({ id: 'rental-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.rental.status).toBe('returned')
    })

    it('should handle return with damage report', async () => {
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
            customer_id: 'cust-1',
            equipment_id: 'eq-1',
            status: 'active',
            equipment: { name: 'Test Equipment' }
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-1', full_name: 'Test User', email: 'test@test.com' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'rental-1',
            status: 'returned',
            actual_return_date: '2025-10-17T14:00:00Z',
            return_notes: 'Minor damage'
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: null,
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/rental-1/return',
        {
          method: 'POST',
          body: JSON.stringify({
            returnMethod: 'dropoff',
            returnNotes: 'Minor damage',
            damageReport: 'Small scratch on side panel',
            returnDate: '2025-10-17T14:00:00Z'
          }),
        }
      )

      const response = await POST(request, {
        params: Promise.resolve({ id: 'rental-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
    })

    it('should create notifications for customer and admin', async () => {
      const insertSpy = vi.spyOn(mockSupabase, 'insert')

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
            customer_id: 'cust-1',
            equipment_id: 'eq-1',
            status: 'active',
            equipment: { name: 'Test Equipment' }
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-1', full_name: 'Test User', email: 'test@test.com' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'rental-1',
            status: 'returned'
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: null,
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/rental-1/return',
        {
          method: 'POST',
          body: JSON.stringify({ returnMethod: 'dropoff' }),
        }
      )

      await POST(request, {
        params: Promise.resolve({ id: 'rental-1' })
      })

      // Should create notifications for customer and admin
      expect(insertSpy).toHaveBeenCalled()
    })
  })
})
