/**
 * Rental Availability API Tests
 * Tests for /api/rentals/check-availability endpoint
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { GET } from '../check-availability/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase: any = {
  from: vi.fn(() => mockSupabase),
  select: vi.fn(() => mockSupabase),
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

describe('Rental Check Availability API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('GET /api/rentals/check-availability', () => {
    it('should return 400 if required parameters are missing', async () => {
      const request = new NextRequest(
        'http://localhost:3000/api/rentals/check-availability'
      )

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('required')
    })

    it('should return 404 if equipment not found', async () => {
      mockSupabase.single.mockResolvedValueOnce({
        data: null,
        error: { message: 'Not found' },
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/check-availability?equipmentId=test-123&startDate=2025-10-20&endDate=2025-10-25&quantity=1'
      )

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(404)
      expect(data.error).toContain('not found')
    })

    it('should return unavailable if equipment status is not available', async () => {
      mockSupabase.single.mockResolvedValueOnce({
        data: {
          id: 'eq-1',
          name: 'Test Equipment',
          quantity_available: 5,
          status: 'maintenance',
        },
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/check-availability?equipmentId=eq-1&startDate=2025-10-20&endDate=2025-10-25&quantity=1'
      )

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.available).toBe(false)
      expect(data.reason).toContain('maintenance')
    })

    it('should return available when no conflicts exist', async () => {
      // Mock equipment query
      mockSupabase.single.mockResolvedValueOnce({
        data: {
          id: 'eq-1',
          name: 'Test Speaker',
          quantity_available: 10,
          status: 'available',
        },
        error: null,
      })

      // Mock reservations query (no conflicts)
      mockSupabase.or.mockResolvedValueOnce({
        data: [],
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/check-availability?equipmentId=eq-1&startDate=2025-10-20&endDate=2025-10-25&quantity=2'
      )

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.available).toBe(true)
      expect(data.availableQuantity).toBe(10)
      expect(data.requestedQuantity).toBe(2)
    })

    it('should calculate reserved quantity correctly', async () => {
      // Mock equipment query
      mockSupabase.single.mockResolvedValueOnce({
        data: {
          id: 'eq-1',
          name: 'Test Mixer',
          quantity_available: 10,
          status: 'available',
        },
        error: null,
      })

      // Mock reservations query (some conflicts)
      mockSupabase.or.mockResolvedValueOnce({
        data: [
          { quantity: 3, status: 'confirmed' },
          { quantity: 2, status: 'active' },
        ],
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/check-availability?equipmentId=eq-1&startDate=2025-10-20&endDate=2025-10-25&quantity=4'
      )

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.available).toBe(true)
      expect(data.reservedQuantity).toBe(5)
      expect(data.availableQuantity).toBe(5) // 10 - 5
    })

    it('should return unavailable if requested quantity exceeds available', async () => {
      // Mock equipment query
      mockSupabase.single.mockResolvedValueOnce({
        data: {
          id: 'eq-1',
          name: 'Test Lights',
          quantity_available: 10,
          status: 'available',
        },
        error: null,
      })

      // Mock reservations query (heavy booking)
      mockSupabase.or.mockResolvedValueOnce({
        data: [
          { quantity: 6, status: 'confirmed' },
          { quantity: 3, status: 'prepared' },
        ],
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/check-availability?equipmentId=eq-1&startDate=2025-10-20&endDate=2025-10-25&quantity=5'
      )

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.available).toBe(false)
      expect(data.reservedQuantity).toBe(9)
      expect(data.availableQuantity).toBe(1) // 10 - 9
      expect(data.requestedQuantity).toBe(5)
    })

    it('should return booked dates for calendar display', async () => {
      // Mock equipment query
      mockSupabase.single.mockResolvedValueOnce({
        data: {
          id: 'eq-1',
          name: 'Test Equipment',
          quantity_available: 5,
          status: 'available',
        },
        error: null,
      })

      // Mock reservations query
      mockSupabase.or.mockResolvedValueOnce({
        data: [
          {
            quantity: 2,
            status: 'confirmed',
            rental_start_date: '2025-10-22',
            rental_end_date: '2025-10-24',
          },
        ],
        error: null,
      })

      const request = new NextRequest(
        'http://localhost:3000/api/rentals/check-availability?equipmentId=eq-1&startDate=2025-10-20&endDate=2025-10-30&quantity=1'
      )

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.bookedDates).toBeDefined()
      expect(data.bookedDates).toHaveLength(1)
      expect(data.bookedDates[0]).toMatchObject({
        startDate: '2025-10-22',
        endDate: '2025-10-24',
        quantity: 2,
        status: 'confirmed',
      })
    })
  })
})
