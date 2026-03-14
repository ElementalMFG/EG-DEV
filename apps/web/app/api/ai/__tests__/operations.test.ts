/**
 * AI Operations API Tests
 * Tests for /api/ai/operations endpoint
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { GET } from '../operations/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase: any = {
  auth: {
    getSession: vi.fn(),
  },
  from: vi.fn(() => mockSupabase),
  select: vi.fn(() => mockSupabase),
  eq: vi.fn(() => mockSupabase),
  order: vi.fn(() => mockSupabase),
  limit: vi.fn(),
  single: vi.fn(),
  error: null,
  data: null,
}

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(async () => mockSupabase),
}))

describe('AI Operations API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('GET /api/ai/operations', () => {
    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/operations')

      const response = await GET(request)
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

      const request = new NextRequest('http://localhost:3000/api/ai/operations')

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(403)
      expect(data.error).toBe('Admin access required')
    })

    it('should return operations and metrics for admin user', async () => {
      const mockSession = { user: { id: 'admin-123' } }
      const mockAdmin = { id: 'admin-123', role: 'admin' }

      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: mockSession },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: mockAdmin,
        error: null,
      })

      const now = new Date()
      const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000)

      const mockOperations = [
        {
          id: 'op-1',
          operation_type: 'lead_qualification',
          status: 'completed',
          confidence_score: 0.85,
          execution_time_ms: 2000,
          tokens_used: 1500,
          created_at: now.toISOString(),
        },
        {
          id: 'op-2',
          operation_type: 'content_generation',
          status: 'completed',
          confidence_score: 0.92,
          execution_time_ms: 3500,
          tokens_used: 3000,
          created_at: oneHourAgo.toISOString(),
        },
        {
          id: 'op-3',
          operation_type: 'equipment_recommendation',
          status: 'failed',
          confidence_score: 0.45,
          execution_time_ms: 1500,
          tokens_used: 1000,
          created_at: now.toISOString(),
        },
      ]

      mockSupabase.limit.mockResolvedValueOnce({
        data: mockOperations,
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/operations?limit=20')

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.operations).toHaveLength(3)
      expect(data.metrics).toBeDefined()
    })

    it('should calculate metrics correctly', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'admin-123', role: 'admin' },
        error: null,
      })

      const now = new Date()
      const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000)

      const mockOperations = [
        {
          id: 'op-1',
          operation_type: 'lead_qualification',
          status: 'completed',
          confidence_score: 0.9,
          execution_time_ms: 2000,
          tokens_used: 1500,
          created_at: now.toISOString(),
        },
        {
          id: 'op-2',
          operation_type: 'content_generation',
          status: 'completed',
          confidence_score: 0.8,
          execution_time_ms: 4000,
          tokens_used: 3000,
          created_at: twoHoursAgo.toISOString(),
        },
        {
          id: 'op-3',
          operation_type: 'lead_qualification',
          status: 'failed',
          confidence_score: 0.5,
          execution_time_ms: 1000,
          tokens_used: 500,
          created_at: now.toISOString(),
        },
      ]

      mockSupabase.limit.mockResolvedValueOnce({
        data: mockOperations,
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/operations')

      const response = await GET(request)
      const data = await response.json()

      expect(data.metrics.total_operations).toBe(3)
      expect(data.metrics.operations_last_hour).toBe(2) // op-1 and op-3
      expect(data.metrics.success_rate).toBeCloseTo(0.667, 2) // 2/3 completed
      expect(data.metrics.average_execution_time).toBeCloseTo(2333.33, 1) // (2000+4000+1000)/3
      expect(data.metrics.total_tokens_used).toBe(5000) // 1500+3000+500
      expect(data.metrics.estimated_cost).toBeCloseTo(0.01, 4) // 5000 * 0.000002
    })

    it('should respect custom limit parameter', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'admin-123', role: 'admin' },
        error: null,
      })

      mockSupabase.limit.mockResolvedValueOnce({
        data: [],
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/operations?limit=50')

      await GET(request)

      expect(mockSupabase.limit).toHaveBeenCalledWith(50)
    })

    it('should use default limit of 20 if not specified', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'admin-123', role: 'admin' },
        error: null,
      })

      mockSupabase.limit.mockResolvedValueOnce({
        data: [],
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/operations')

      await GET(request)

      expect(mockSupabase.limit).toHaveBeenCalledWith(20)
    })

    it('should handle empty operations list', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'admin-123', role: 'admin' },
        error: null,
      })

      mockSupabase.limit.mockResolvedValueOnce({
        data: [],
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/operations')

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.operations).toHaveLength(0)
      expect(data.metrics.total_operations).toBe(0)
      expect(data.metrics.success_rate).toBe(0)
      expect(data.metrics.average_execution_time).toBe(0)
    })

    it('should order operations by created_at descending', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'admin-123', role: 'admin' },
        error: null,
      })

      mockSupabase.limit.mockResolvedValueOnce({
        data: [],
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/operations')

      await GET(request)

      expect(mockSupabase.order).toHaveBeenCalledWith('created_at', { ascending: false })
    })
  })
})
