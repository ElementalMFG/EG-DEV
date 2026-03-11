/**
 * Customers API - List and Create
 * Story 1.6 - API Foundation
 */

import { NextRequest } from 'next/server'
import { z } from 'zod'
import { createServiceRoleClient } from '@/lib/supabase/server'
import {
  apiResponse,
  apiError,
  requireAdmin,
  validateRequest,
  withErrorHandling,
} from '@/lib/api/middleware'

const createCustomerSchema = z.object({
  email: z.string().email(),
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  company: z.string().optional(),
  phone: z.string().optional(),
  customer_tier: z.enum(['retail', 'pro', 'enterprise', 'vip']).default('retail'),
  tax_id: z.string().optional(),
  billing_address: z.string().optional(),
  shipping_address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postal_code: z.string().optional(),
})

/**
 * GET /api/customers
 * List all customers (admin only)
 */
export const GET = withErrorHandling(async (request: NextRequest) => {
  await requireAdmin(request)

  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  const search = searchParams.get('search') || ''
  const tier = searchParams.get('tier') || ''
  const status = searchParams.get('status') || ''

  const offset = (page - 1) * limit

  const supabase = createServiceRoleClient()
  let query = supabase.from('customers').select('*', { count: 'exact' })

  // Apply filters
  if (search) {
    query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%,company.ilike.%${search}%`)
  }

  if (tier) {
    query = query.eq('customer_tier', tier)
  }

  if (status) {
    query = query.eq('status', status)
  }

  const { data, error, count } = await (query as any)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    throw new Error(error.message)
  }

  return apiResponse({
    customers: data,
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit),
    },
  })
})

/**
 * POST /api/customers
 * Create a new customer (admin only)
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  await requireAdmin(request)

  const data = await validateRequest(request, createCustomerSchema)

  const supabase = createServiceRoleClient()

  // Check if email already exists
  const { data: existing } = await (supabase.from('customers') as any)
    .select('id')
    .eq('email', data.email)
    .single()

  if (existing) {
    return apiError(new Error('Customer with this email already exists'), 409)
  }

  const { data: customer, error } = await (supabase.from('customers') as any).insert({
    ...data,
    name: `${data.first_name} ${data.last_name}`,
    registration_source: 'admin_created',
    email_verified: true,
    status: 'active',
  }).select().single()

  if (error) {
    throw new Error(error.message)
  }

  return apiResponse(customer, 201)
})
