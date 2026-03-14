/**
 * Integration Tests: Maintenance Schedule API
 * Tests the maintenance scheduling and retrieval functionality
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { POST, GET } from '../schedule/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase: any = {
  auth: {
    getSession: vi.fn(),
  },
  from: vi.fn((): any => mockSupabase),
  select: vi.fn((): any => mockSupabase),
  insert: vi.fn((): any => mockSupabase),
  eq: vi.fn((): any => mockSupabase),
  gte: vi.fn((): any => mockSupabase),
  lte: vi.fn((): any => mockSupabase),
  order: vi.fn((): any => mockSupabase),
  single: vi.fn(),
  error: null,
  data: null,
}

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(() => Promise.resolve(mockSupabase)),
}))

describe('POST /api/admin/maintenance/schedule', () => {
  const validRequestBody = {
    equipmentId: 'eq-123',
    maintenanceType: 'routine',
    scheduledDate: '2025-10-25T10:00:00Z',
    technician: 'John Doe',
    notes: 'Regular maintenance check',
    estimatedCost: 150,
    priority: 'medium',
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

      const request = new NextRequest('http://localhost/api/admin/maintenance/schedule', {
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

      const request = new NextRequest('http://localhost/api/admin/maintenance/schedule', {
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
            data: { id: 'admin-123', first_name: 'Admin', last_name: 'User' },
            error: null,
          })
        }

        return Promise.resolve({
          data: {
            id: 'eq-123',
            name: 'Test Equipment',
            sku: 'SKU-123',
          },
          error: null,
        })
      })
    })

    it('should return 400 if request body is invalid', async () => {
      const invalidBody = {
        equipmentId: 'invalid',
        maintenanceType: 'invalid-type',
      }

      const request = new NextRequest('http://localhost/api/admin/maintenance/schedule', {
        method: 'POST',
        body: JSON.stringify(invalidBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Invalid input data')
    })

    it('should validate maintenance type enum', async () => {
      const invalidType = {
        ...validRequestBody,
        maintenanceType: 'invalid',
      }

      const request = new NextRequest('http://localhost/api/admin/maintenance/schedule', {
        method: 'POST',
        body: JSON.stringify(invalidType),
      })

      const response = await POST(request)
      expect(response.status).toBe(400)
    })

    it('should validate scheduledDate format', async () => {
      const invalidDate = {
        ...validRequestBody,
        scheduledDate: 'invalid-date',
      }

      const request = new NextRequest('http://localhost/api/admin/maintenance/schedule', {
        method: 'POST',
        body: JSON.stringify(invalidDate),
      })

      const response = await POST(request)
      expect(response.status).toBe(400)
    })

    it('should return 404 if equipment is not found', async () => {
      mockSupabase.single.mockImplementation(() => {
        const calls = mockSupabase.from.mock.calls
        const lastCall = calls[calls.length - 1]

        if (lastCall[0] === 'admin_users') {
          return Promise.resolve({
            data: { id: 'admin-123', first_name: 'Admin', last_name: 'User' },
            error: null,
          })
        }

        return Promise.resolve({
          data: null,
          error: { message: 'Not found' },
        })
      })

      const request = new NextRequest('http://localhost/api/admin/maintenance/schedule', {
        method: 'POST',
        body: JSON.stringify(validRequestBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(404)
      expect(data.error).toBe('Equipment not found')
    })
  })

  describe('Successful Scheduling', () => {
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
            data: { id: 'admin-123', first_name: 'Admin', last_name: 'User' },
            error: null,
          })
        }

        if (lastCall[0] === 'equipment') {
          return Promise.resolve({
            data: {
              id: 'eq-123',
              name: 'Test Equipment',
              sku: 'SKU-123',
            },
            error: null,
          })
        }

        return Promise.resolve({
          data: {
            id: 'maint-123',
            equipment_id: 'eq-123',
            maintenance_type: 'routine',
            status: 'scheduled',
            scheduled_date: '2025-10-25T10:00:00Z',
            technician_name: 'John Doe',
          },
          error: null,
        })
      })

      mockSupabase.insert.mockReturnValue(mockSupabase)
      mockSupabase.select.mockReturnValue(mockSupabase)
    })

    it('should successfully schedule maintenance', async () => {
      const request = new NextRequest('http://localhost/api/admin/maintenance/schedule', {
        method: 'POST',
        body: JSON.stringify(validRequestBody),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.maintenance).toBeDefined()
      expect(data.message).toBe('Maintenance scheduled successfully')
    })

    it('should support all maintenance types', async () => {
      const types = ['routine', 'repair', 'inspection', 'calibration']

      for (const type of types) {
        const request = new NextRequest('http://localhost/api/admin/maintenance/schedule', {
          method: 'POST',
          body: JSON.stringify({ ...validRequestBody, maintenanceType: type }),
        })

        const response = await POST(request)
        expect(response.status).toBe(200)
      }
    })

    it('should support all priority levels', async () => {
      const priorities = ['low', 'medium', 'high', 'critical']

      for (const priority of priorities) {
        const request = new NextRequest('http://localhost/api/admin/maintenance/schedule', {
          method: 'POST',
          body: JSON.stringify({ ...validRequestBody, priority }),
        })

        const response = await POST(request)
        expect(response.status).toBe(200)
      }
    })

    it('should default priority to medium if not provided', async () => {
      const bodyWithoutPriority = {
        ...validRequestBody,
        priority: undefined,
      }

      const request = new NextRequest('http://localhost/api/admin/maintenance/schedule', {
        method: 'POST',
        body: JSON.stringify(bodyWithoutPriority),
      })

      const response = await POST(request)
      expect(response.status).toBe(200)
    })

    it('should create audit log entry', async () => {
      const request = new NextRequest('http://localhost/api/admin/maintenance/schedule', {
        method: 'POST',
        body: JSON.stringify(validRequestBody),
      })

      await POST(request)

      expect(mockSupabase.insert).toHaveBeenCalled()
      const insertCalls = mockSupabase.insert.mock.calls
      const auditLogCall = insertCalls.find((call: any) =>
        call[0]?.action_type === 'maintenance_scheduled'
      )
      expect(auditLogCall).toBeDefined()
    })
  })
})

describe('GET /api/admin/maintenance/schedule', () => {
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

    mockSupabase.order.mockResolvedValue({
      data: [
        {
          id: 'maint-1',
          equipment_id: 'eq-1',
          maintenance_type: 'routine',
          status: 'scheduled',
          scheduled_date: '2025-10-25T10:00:00Z',
          technician_name: 'John Doe',
          equipment: {
            id: 'eq-1',
            name: 'Equipment 1',
            sku: 'SKU-1',
          },
        },
        {
          id: 'maint-2',
          equipment_id: 'eq-2',
          maintenance_type: 'repair',
          status: 'in_progress',
          scheduled_date: '2025-10-24T14:00:00Z',
          technician_name: 'Jane Smith',
          equipment: {
            id: 'eq-2',
            name: 'Equipment 2',
            sku: 'SKU-2',
          },
        },
      ],
      error: null,
    })
  })

  it('should return maintenance records', async () => {
    const request = new NextRequest('http://localhost/api/admin/maintenance/schedule')

    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.success).toBe(true)
    expect(data.records).toHaveLength(2)
    expect(data.summary).toBeDefined()
  })

  it('should filter by status', async () => {
    const request = new NextRequest('http://localhost/api/admin/maintenance/schedule?status=scheduled')

    await GET(request)

    expect(mockSupabase.eq).toHaveBeenCalledWith('status', 'scheduled')
  })

  it('should filter by equipment ID', async () => {
    const request = new NextRequest('http://localhost/api/admin/maintenance/schedule?equipmentId=eq-123')

    await GET(request)

    expect(mockSupabase.eq).toHaveBeenCalledWith('equipment_id', 'eq-123')
  })

  it('should filter by date range', async () => {
    const request = new NextRequest('http://localhost/api/admin/maintenance/schedule?dateFrom=2025-10-01&dateTo=2025-10-31')

    await GET(request)

    expect(mockSupabase.gte).toHaveBeenCalledWith('scheduled_date', '2025-10-01')
    expect(mockSupabase.lte).toHaveBeenCalledWith('scheduled_date', '2025-10-31')
  })

  it('should return summary statistics', async () => {
    const request = new NextRequest('http://localhost/api/admin/maintenance/schedule')

    const response = await GET(request)
    const data = await response.json()

    expect(data.summary).toEqual({
      total: 2,
      scheduled: 1,
      in_progress: 1,
      completed: 0,
      cancelled: 0,
      total_estimated_cost: expect.any(Number),
      total_actual_cost: expect.any(Number),
    })
  })
})
