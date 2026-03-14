/**
 * AI Approvals API Tests
 * Tests for /api/ai/approvals endpoints
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { GET } from '../../approvals/route'
import { POST } from '../../approvals/[id]/route'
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

describe('AI Approvals API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('GET /api/ai/approvals', () => {
    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/approvals')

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

      const request = new NextRequest('http://localhost:3000/api/ai/approvals')

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(403)
      expect(data.error).toBe('Admin access required')
    })

    it('should return pending approvals for admin user', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single.mockResolvedValueOnce({
        data: { id: 'admin-123', role: 'admin' },
        error: null,
      })

      const mockApprovals = [
        {
          id: 'approval-1',
          operation_type: 'equipment_recommendation',
          operation_id: 'wf-123',
          status: 'pending',
          risk_level: 'medium',
          confidence_score: 0.65,
          request_data: { eventType: 'corporate' },
          created_at: new Date().toISOString(),
        },
      ]

      mockSupabase.limit.mockResolvedValueOnce({
        data: mockApprovals,
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/approvals?status=pending')

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.approvals).toHaveLength(1)
      expect(data.approvals[0].status).toBe('pending')
    })

    it('should filter approvals by status', async () => {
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

      const request = new NextRequest('http://localhost:3000/api/ai/approvals?status=approved')

      await GET(request)

      expect(mockSupabase.eq).toHaveBeenCalledWith('status', 'approved')
    })
  })

  describe('POST /api/ai/approvals/[id]', () => {
    it('should return 401 if user is not authenticated', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: null },
        error: null,
      })

      const request = new NextRequest('http://localhost:3000/api/ai/approvals/approval-123', {
        method: 'POST',
        body: JSON.stringify({ action: 'approve' }),
      })

      const response = await POST(request, { params: Promise.resolve({ id: 'approval-123' }) })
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

      const request = new NextRequest('http://localhost:3000/api/ai/approvals/approval-123', {
        method: 'POST',
        body: JSON.stringify({ action: 'approve' }),
      })

      const response = await POST(request, { params: Promise.resolve({ id: 'approval-123' }) })
      const data = await response.json()

      expect(response.status).toBe(403)
      expect(data.error).toBe('Admin access required')
    })

    it('should approve pending approval', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: {
            id: 'admin-123',
            role: 'admin',
            first_name: 'Admin',
            last_name: 'User',
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'approval-123',
            operation_type: 'content_generation',
            operation_id: 'wf-123',
            status: 'pending',
            risk_level: 'low',
          },
          error: null,
        })

      mockSupabase.eq.mockResolvedValueOnce({ data: null, error: null })
      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/approvals/approval-123', {
        method: 'POST',
        body: JSON.stringify({ action: 'approve', notes: 'Looks good' }),
      })

      const response = await POST(request, { params: Promise.resolve({ id: 'approval-123' }) })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.message).toContain('approved')
    })

    it('should reject pending approval', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: {
            id: 'admin-123',
            role: 'admin',
            first_name: 'Admin',
            last_name: 'User',
          },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'approval-123',
            operation_type: 'lead_qualification',
            operation_id: 'wf-456',
            status: 'pending',
            risk_level: 'high',
          },
          error: null,
        })

      mockSupabase.eq.mockResolvedValueOnce({ data: null, error: null })
      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/approvals/approval-123', {
        method: 'POST',
        body: JSON.stringify({ action: 'reject', notes: 'Needs revision' }),
      })

      const response = await POST(request, { params: Promise.resolve({ id: 'approval-123' }) })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.message).toContain('rejected')
    })

    it('should return 404 if approval not found', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'admin-123', role: 'admin' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: null,
          error: { message: 'Not found' },
        })

      const request = new NextRequest('http://localhost:3000/api/ai/approvals/invalid-id', {
        method: 'POST',
        body: JSON.stringify({ action: 'approve' }),
      })

      const response = await POST(request, { params: Promise.resolve({ id: 'invalid-id' }) })
      const data = await response.json()

      expect(response.status).toBe(404)
      expect(data.error).toContain('not found')
    })

    it('should return 400 if approval already processed', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'admin-123', role: 'admin' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'approval-123',
            operation_type: 'content_generation',
            status: 'approved', // Already processed
            risk_level: 'low',
          },
          error: null,
        })

      const request = new NextRequest('http://localhost:3000/api/ai/approvals/approval-123', {
        method: 'POST',
        body: JSON.stringify({ action: 'approve' }),
      })

      const response = await POST(request, { params: Promise.resolve({ id: 'approval-123' }) })
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toContain('already processed')
    })

    it('should create audit log entry', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'admin-123', role: 'admin', first_name: 'Test', last_name: 'Admin' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'approval-123',
            operation_type: 'equipment_recommendation',
            status: 'pending',
            risk_level: 'medium',
          },
          error: null,
        })

      mockSupabase.eq.mockResolvedValueOnce({ data: null, error: null })
      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/approvals/approval-123', {
        method: 'POST',
        body: JSON.stringify({ action: 'approve', notes: 'Approved' }),
      })

      await POST(request, { params: Promise.resolve({ id: 'approval-123' }) })

      // Verify audit log was created
      expect(mockSupabase.from).toHaveBeenCalledWith('admin_audit_log')
      expect(mockSupabase.insert).toHaveBeenCalled()
    })

    it('should update approval with reviewer info', async () => {
      mockSupabase.auth.getSession.mockResolvedValueOnce({
        data: { session: { user: { id: 'admin-123' } } },
        error: null,
      })

      mockSupabase.single
        .mockResolvedValueOnce({
          data: { id: 'admin-123', role: 'admin', first_name: 'John', last_name: 'Doe' },
          error: null,
        })
        .mockResolvedValueOnce({
          data: {
            id: 'approval-123',
            operation_type: 'content_generation',
            status: 'pending',
            risk_level: 'low',
          },
          error: null,
        })

      mockSupabase.eq.mockResolvedValueOnce({ data: null, error: null })
      mockSupabase.insert.mockResolvedValueOnce({ data: null, error: null })

      const request = new NextRequest('http://localhost:3000/api/ai/approvals/approval-123', {
        method: 'POST',
        body: JSON.stringify({ action: 'approve', notes: 'Test notes' }),
      })

      await POST(request, { params: Promise.resolve({ id: 'approval-123' }) })

      // Verify update was called with correct data
      expect(mockSupabase.update).toHaveBeenCalled()
      expect(mockSupabase.eq).toHaveBeenCalledWith('id', 'approval-123')
    })
  })
})
