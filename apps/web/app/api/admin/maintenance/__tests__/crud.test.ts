/**
 * Integration Tests: Maintenance CRUD API
 * Tests GET, PATCH, and DELETE operations on maintenance records
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { GET, PATCH, DELETE } from '../[id]/route'
import { NextRequest } from 'next/server'

// Mock Supabase
const mockSupabase: any = {
  auth: {
    getSession: vi.fn(),
  },
  from: vi.fn((): any => mockSupabase),
  select: vi.fn((): any => mockSupabase),
  update: vi.fn((): any => mockSupabase),
  delete: vi.fn((): any => mockSupabase),
  eq: vi.fn((): any => mockSupabase),
  single: vi.fn(),
  error: null,
  data: null,
}

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(() => Promise.resolve(mockSupabase)),
}))

const mockParams = Promise.resolve({ id: 'maint-123' })

describe('GET /api/admin/maintenance/[id]', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    mockSupabase.auth.getSession.mockResolvedValue({
      data: { session: { user: { id: 'admin-123' } } },
      error: null,
    })
  })

  it('should return 401 if not authenticated', async () => {
    mockSupabase.auth.getSession.mockResolvedValueOnce({
      data: { session: null },
      error: null,
    })

    const request = new NextRequest('http://localhost/api/admin/maintenance/maint-123')
    const response = await GET(request, { params: mockParams })
    const data = await response.json()

    expect(response.status).toBe(401)
    expect(data.error).toBe('Unauthorized')
  })

  it('should return maintenance record', async () => {
    mockSupabase.single.mockImplementation(() => {
      const calls = mockSupabase.from.mock.calls
      const lastCall = calls[calls.length - 1]

      if (lastCall[0] === 'admin_users') {
        return Promise.resolve({
          data: { id: 'admin-123' },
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
          equipment: {
            id: 'eq-123',
            name: 'Test Equipment',
            sku: 'SKU-123',
          },
        },
        error: null,
      })
    })

    const request = new NextRequest('http://localhost/api/admin/maintenance/maint-123')
    const response = await GET(request, { params: mockParams })
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.success).toBe(true)
    expect(data.record.id).toBe('maint-123')
    expect(data.record.equipment_name).toBe('Test Equipment')
  })

  it('should return 404 if record not found', async () => {
    mockSupabase.single.mockImplementation(() => {
      const calls = mockSupabase.from.mock.calls
      const lastCall = calls[calls.length - 1]

      if (lastCall[0] === 'admin_users') {
        return Promise.resolve({
          data: { id: 'admin-123' },
          error: null,
        })
      }

      return Promise.resolve({
        data: null,
        error: { message: 'Not found' },
      })
    })

    const request = new NextRequest('http://localhost/api/admin/maintenance/maint-123')
    const response = await GET(request, { params: mockParams })
    const data = await response.json()

    expect(response.status).toBe(404)
    expect(data.error).toBe('Maintenance record not found')
  })
})

describe('PATCH /api/admin/maintenance/[id]', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    mockSupabase.auth.getSession.mockResolvedValue({
      data: { session: { user: { id: 'admin-123' } } },
      error: null,
    })
  })

  it('should update maintenance status', async () => {
    mockSupabase.single.mockImplementation(() => {
      const calls = mockSupabase.from.mock.calls
      const lastCall = calls[calls.length - 1]

      if (lastCall[0] === 'admin_users') {
        return Promise.resolve({
          data: { id: 'admin-123', first_name: 'Admin', last_name: 'User' },
          error: null,
        })
      }

      if (lastCall[0] === 'equipment_maintenance' && mockSupabase.update.mock.calls.length === 0) {
        return Promise.resolve({
          data: {
            id: 'maint-123',
            status: 'scheduled',
            equipment: { name: 'Test Equipment' },
          },
          error: null,
        })
      }

      return Promise.resolve({
        data: {
          id: 'maint-123',
          status: 'completed',
        },
        error: null,
      })
    })

    mockSupabase.update.mockReturnValue(mockSupabase)
    mockSupabase.eq.mockReturnValue(mockSupabase)
    mockSupabase.select.mockReturnValue(mockSupabase)

    const request = new NextRequest('http://localhost/api/admin/maintenance/maint-123', {
      method: 'PATCH',
      body: JSON.stringify({ status: 'completed' }),
    })

    const response = await PATCH(request, { params: mockParams })
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.success).toBe(true)
    expect(data.message).toBe('Maintenance record updated successfully')
  })

  it('should update actual cost', async () => {
    mockSupabase.single.mockImplementation(() => {
      const calls = mockSupabase.from.mock.calls
      const lastCall = calls[calls.length - 1]

      if (lastCall[0] === 'admin_users') {
        return Promise.resolve({
          data: { id: 'admin-123', first_name: 'Admin', last_name: 'User' },
          error: null,
        })
      }

      if (lastCall[0] === 'equipment_maintenance' && mockSupabase.update.mock.calls.length === 0) {
        return Promise.resolve({
          data: {
            id: 'maint-123',
            actual_cost: null,
            equipment: { name: 'Test Equipment' },
          },
          error: null,
        })
      }

      return Promise.resolve({
        data: {
          id: 'maint-123',
          actual_cost: 175,
        },
        error: null,
      })
    })

    mockSupabase.update.mockReturnValue(mockSupabase)
    mockSupabase.eq.mockReturnValue(mockSupabase)
    mockSupabase.select.mockReturnValue(mockSupabase)

    const request = new NextRequest('http://localhost/api/admin/maintenance/maint-123', {
      method: 'PATCH',
      body: JSON.stringify({ actualCost: 175 }),
    })

    const response = await PATCH(request, { params: mockParams })
    expect(response.status).toBe(200)
  })

  it('should return 400 if update data is invalid', async () => {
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
          id: 'maint-123',
          equipment: { name: 'Test Equipment' },
        },
        error: null,
      })
    })

    const request = new NextRequest('http://localhost/api/admin/maintenance/maint-123', {
      method: 'PATCH',
      body: JSON.stringify({ status: 'invalid-status' }),
    })

    const response = await PATCH(request, { params: mockParams })
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBe('Invalid input data')
  })
})

describe('DELETE /api/admin/maintenance/[id]', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    mockSupabase.auth.getSession.mockResolvedValue({
      data: { session: { user: { id: 'admin-123' } } },
      error: null,
    })
  })

  it('should delete maintenance record', async () => {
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
          id: 'maint-123',
          equipment: { name: 'Test Equipment' },
        },
        error: null,
      })
    })

    mockSupabase.delete.mockReturnValue(mockSupabase)
    mockSupabase.eq.mockResolvedValue({ data: null, error: null })

    const request = new NextRequest('http://localhost/api/admin/maintenance/maint-123', {
      method: 'DELETE',
    })

    const response = await DELETE(request, { params: mockParams })
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.success).toBe(true)
    expect(data.message).toBe('Maintenance record deleted successfully')
  })

  it('should create audit log on deletion', async () => {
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
          id: 'maint-123',
          equipment: { name: 'Test Equipment' },
        },
        error: null,
      })
    })

    mockSupabase.delete.mockReturnValue(mockSupabase)
    mockSupabase.eq.mockResolvedValue({ data: null, error: null })

    const request = new NextRequest('http://localhost/api/admin/maintenance/maint-123', {
      method: 'DELETE',
    })

    await DELETE(request, { params: mockParams })

    // Verify audit log was created (second insert call after equipment fetch)
    expect(mockSupabase.from).toHaveBeenCalledWith('admin_audit_log')
  })

  it('should handle deletion errors gracefully', async () => {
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
          id: 'maint-123',
          equipment: { name: 'Test Equipment' },
        },
        error: null,
      })
    })

    mockSupabase.delete.mockReturnValue(mockSupabase)
    mockSupabase.eq.mockResolvedValue({
      data: null,
      error: { message: 'Delete failed' },
    })

    const request = new NextRequest('http://localhost/api/admin/maintenance/maint-123', {
      method: 'DELETE',
    })

    const response = await DELETE(request, { params: mockParams })
    const data = await response.json()

    expect(response.status).toBe(500)
    expect(data.error).toBe('Failed to delete maintenance record')
  })
})
