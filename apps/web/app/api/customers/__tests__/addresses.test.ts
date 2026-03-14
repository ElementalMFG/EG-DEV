/**
 * Customer Addresses API Tests
 * Tests for /api/customers/[id]/addresses endpoints
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { GET, POST } from '../[id]/addresses/route'
import { PATCH, DELETE } from '../[id]/addresses/[addressId]/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase: any = {
  auth: {
    getSession: vi.fn(),
  },
  from: vi.fn(() => mockSupabase),
  select: vi.fn(() => mockSupabase),
  insert: vi.fn(() => mockSupabase),
  update: vi.fn(() => mockSupabase),
  delete: vi.fn(() => mockSupabase),
  eq: vi.fn(() => mockSupabase),
  order: vi.fn(() => mockSupabase),
  single: vi.fn(),
  error: null,
  data: null,
}

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(() => mockSupabase),
}))

describe('Customer Addresses API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('GET /api/customers/[id]/addresses', () => {
    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/customers/cust-1/addresses'
      )

      const response = await GET(request, {
        params: Promise.resolve({ id: 'cust-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.error).toBe('Unauthorized')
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
          data: { id: 'cust-1', user_id: 'other-user' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'current-cust' },
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/customers/cust-1/addresses'
      )

      const response = await GET(request, {
        params: Promise.resolve({ id: 'cust-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(403)
      expect(data.error).toBe('Unauthorized')
    })

    it('should return addresses for owner', async () => {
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

      const mockAddresses = [
        {
          id: 'addr-1',
          customer_id: 'cust-1',
          address_type: 'both',
          street_address: '123 Main St',
          city: 'Los Angeles',
          state: 'CA',
          zip_code: '90001',
          is_default: true
        },
        {
          id: 'addr-2',
          customer_id: 'cust-1',
          address_type: 'shipping',
          street_address: '456 Oak Ave',
          city: 'Los Angeles',
          state: 'CA',
          zip_code: '90002',
          is_default: false
        }
      ]

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'cust-1', user_id: 'user-1' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-2' },
          error: null,
        })

      mockSupabase.order.mockResolvedValueOnce({
        data: mockAddresses,
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/customers/cust-1/addresses'
      )

      const response = await GET(request, {
        params: Promise.resolve({ id: 'cust-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.addresses).toHaveLength(2)
      expect(data.addresses[0].is_default).toBe(true)
    })

    it('should return addresses for admin', async () => {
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
        data: { id: 'cust-1', user_id: 'other-user' },
        error: null,
      })

      mockSupabase.order.mockResolvedValueOnce({
        data: [],
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/customers/cust-1/addresses'
      )

      const response = await GET(request, {
        params: Promise.resolve({ id: 'cust-1' })
      })

      expect(response.status).toBe(200)
    })
  })

  describe('POST /api/customers/[id]/addresses', () => {
    it('should return 400 if required fields are missing', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'cust-1', user_id: 'user-1' },
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/customers/cust-1/addresses',
        {
          method: 'POST',
          body: JSON.stringify({ city: 'Los Angeles' }),
        }
      )

      const response = await POST(request, {
        params: Promise.resolve({ id: 'cust-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('required')
    })

    it('should successfully create address', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'cust-1', user_id: 'user-1' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-2' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'addr-1',
            customer_id: 'cust-1',
            address_type: 'shipping',
            street_address: '123 Main St',
            city: 'Los Angeles',
            state: 'CA',
            zip_code: '90001',
            is_default: false
          },
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/customers/cust-1/addresses',
        {
          method: 'POST',
          body: JSON.stringify({
            addressType: 'shipping',
            streetAddress: '123 Main St',
            city: 'Los Angeles',
            state: 'CA',
            zipCode: '90001',
            isDefault: false
          }),
        }
      )

      const response = await POST(request, {
        params: Promise.resolve({ id: 'cust-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.address).toBeDefined()
      expect(data.address.street_address).toBe('123 Main St')
    })
  })

  describe('PATCH /api/customers/[id]/addresses/[addressId]', () => {
    it('should successfully update address', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'cust-1', user_id: 'user-1' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-2' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'addr-1',
            customer_id: 'cust-1',
            city: 'San Francisco',
          },
          error: null,
        })

      const request = new NextRequest(
        'http://localhost:3000/api/customers/cust-1/addresses/addr-1',
        {
          method: 'PATCH',
          body: JSON.stringify({ city: 'San Francisco' }),
        }
      )

      const response = await PATCH(request, {
        params: Promise.resolve({ id: 'cust-1', addressId: 'addr-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.address.city).toBe('San Francisco')
    })
  })

  describe('DELETE /api/customers/[id]/addresses/[addressId]', () => {
    it('should return 400 if trying to delete only address', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'cust-1', user_id: 'user-1' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-2' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'addr-1',
            customer_id: 'cust-1',
            is_default: true
          },
          error: null,
        })

      mockSupabase.select.mockResolvedValueOnce({
        data: [{ id: 'addr-1' }],
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/customers/cust-1/addresses/addr-1',
        { method: 'DELETE' }
      )

      const response = await DELETE(request, {
        params: Promise.resolve({ id: 'cust-1', addressId: 'addr-1' })
      })
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('Cannot delete the only address')
    })

    it('should successfully delete non-default address', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'user-1' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'cust-1', user_id: 'user-1' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: { id: 'cust-2' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'addr-2',
            customer_id: 'cust-1',
            is_default: false
          },
          error: null,
        })

      mockSupabase.delete.mockResolvedValueOnce({
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/customers/cust-1/addresses/addr-2',
        { method: 'DELETE' }
      )

      const response = await DELETE(request, {
        params: Promise.resolve({ id: 'cust-1', addressId: 'addr-2' })
      })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
    })
  })
})
