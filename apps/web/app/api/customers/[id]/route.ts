/**
 * Customer API - Get, Update, Delete by ID
 * Story 1.6 - API Foundation
 */

import { NextRequest } from 'next/server'
import { z } from 'zod'
import { createServiceRoleClient } from '@/lib/supabase/server'
import {
  apiResponse,
  apiError,
  requireAdmin,
  requireCustomer,
  validateRequest,
  withErrorHandling,
  ApiError,
} from '@/lib/api/middleware'

const updateCustomerSchema = z.object({
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  company: z.string().optional(),
  phone: z.string().optional(),
  customer_tier: z.enum(['retail', 'pro', 'enterprise', 'vip']).optional(),
  tax_id: z.string().optional(),
  billing_address: z.string().optional(),
  shipping_address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postal_code: z.string().optional(),
  status: z.enum(['active', 'inactive', 'suspended']).optional(),
  notes: z.string().optional(),
})

/**
 * GET /api/customers/[id]
 * Get customer by ID
 */
export const GET = withErrorHandling(
  async (request: NextRequest, { params }: { params: { id: string } }) => {
    const supabase = createServiceRoleClient()

    // Check if requesting own profile or admin
    try {
      const { customer } = await requireCustomer(request)
      if (customer.id !== params.id) {
        await requireAdmin(request)
      }
    } catch {
      await requireAdmin(request)
    }

    const { data: customer, error } = await (supabase.from('customers') as any)
      .select('*')
      .eq('id', params.id)
      .single()

    if (error || !customer) {
      throw new ApiError('Customer not found', 404)
    }

    return apiResponse(customer)
  }
)

/**
 * PATCH /api/customers/[id]
 * Update customer by ID
 */
export const PATCH = withErrorHandling(
  async (request: NextRequest, { params }: { params: { id: string } }) => {
    const supabase = createServiceRoleClient()

    // Check if updating own profile or admin
    let isAdmin = false
    try {
      await requireAdmin(request)
      isAdmin = true
    } catch {
      const { customer } = await requireCustomer(request)
      if (customer.id !== params.id) {
        throw new ApiError('Access denied', 403)
      }
    }

    const data = await validateRequest(request, updateCustomerSchema)

    // Non-admins cannot change tier or status
    if (!isAdmin) {
      delete (data as any).customer_tier
      delete (data as any).status
    }

    // Update name if first/last name changed
    const updates: any = { ...data }
    if (data.first_name || data.last_name) {
      const { data: current } = await (supabase.from('customers') as any)
        .select('first_name, last_name')
        .eq('id', params.id)
        .single()

      const firstName = data.first_name || current?.first_name || ''
      const lastName = data.last_name || current?.last_name || ''
      updates.name = `${firstName} ${lastName}`
    }

    const { data: customer, error } = await (supabase.from('customers') as any)
      .update(updates)
      .eq('id', params.id)
      .select()
      .single()

    if (error) {
      throw new Error(error.message)
    }

    return apiResponse(customer)
  }
)

/**
 * DELETE /api/customers/[id]
 * Delete customer by ID (admin only)
 */
export const DELETE = withErrorHandling(
  async (request: NextRequest, { params }: { params: { id: string } }) => {
    await requireAdmin(request)

    const supabase = createServiceRoleClient()

    // Soft delete by setting status to inactive
    const { error } = await (supabase.from('customers') as any)
      .update({ status: 'inactive', deleted_at: new Date().toISOString() })
      .eq('id', params.id)

    if (error) {
      throw new Error(error.message)
    }

    return apiResponse({ message: 'Customer deleted successfully' })
  }
)
