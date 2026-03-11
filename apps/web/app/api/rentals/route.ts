/**
 * Rentals API - List and Create
 * Story 1.6 - API Foundation
 */

import { NextRequest } from 'next/server'
import { z } from 'zod'
import { createServiceRoleClient } from '@/lib/supabase/server'
import {
  apiResponse,
  requireAdmin,
  requireCustomer,
  validateRequest,
  withErrorHandling,
} from '@/lib/api/middleware'

const createRentalSchema = z.object({
  customer_id: z.string().uuid(),
  equipment_id: z.string().uuid(),
  quantity: z.number().int().positive(),
  start_date: z.string().datetime(),
  end_date: z.string().datetime(),
  delivery_required: z.boolean().optional(),
  delivery_address: z.string().optional(),
  pickup_required: z.boolean().optional(),
  setup_required: z.boolean().optional(),
  notes: z.string().optional(),
})

/**
 * GET /api/rentals
 * List rentals (filtered by user role)
 */
export const GET = withErrorHandling(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  const status = searchParams.get('status') || ''

  const offset = (page - 1) * limit

  const supabase = createServiceRoleClient()
  let query = supabase
    .from('rentals')
    .select(`
      *,
      customer:customers(id, name, email, company),
      equipment:equipment(id, name, sku, daily_rate)
    `, { count: 'exact' })

  // Check if customer or admin
  let isAdmin = false
  try {
    await requireAdmin(request)
    isAdmin = true
  } catch {
    const { customer } = await requireCustomer(request)
    query = query.eq('customer_id', customer.id)
  }

  // Apply filters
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
    rentals: data,
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit),
    },
  })
})

/**
 * POST /api/rentals
 * Create new rental
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  const data = await validateRequest(request, createRentalSchema)

  // Verify customer making request owns the rental or is admin
  let isAdmin = false
  try {
    await requireAdmin(request)
    isAdmin = true
  } catch {
    const { customer } = await requireCustomer(request)
    if (customer.id !== data.customer_id) {
      throw new Error('Cannot create rental for another customer')
    }
  }

  const supabase = createServiceRoleClient()

  // Verify equipment availability
  const { data: equipment } = await (supabase.from('equipment') as any)
    .select('id, quantity_available, status')
    .eq('id', data.equipment_id)
    .single()

  if (!equipment || equipment.status !== 'available') {
    throw new Error('Equipment not available')
  }

  if (equipment.quantity_available < data.quantity) {
    throw new Error(`Only ${equipment.quantity_available} units available`)
  }

  // Calculate dates and rates
  const startDate = new Date(data.start_date)
  const endDate = new Date(data.end_date)
  const durationDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))

  if (durationDays < 1) {
    throw new Error('End date must be after start date')
  }

  // Get pricing
  const { data: equipmentData } = await (supabase.from('equipment') as any)
    .select('daily_rate, weekly_rate, monthly_rate')
    .eq('id', data.equipment_id)
    .single()

  let rate = equipmentData.daily_rate * durationDays
  if (durationDays >= 28 && equipmentData.monthly_rate) {
    rate = equipmentData.monthly_rate * Math.ceil(durationDays / 28)
  } else if (durationDays >= 7 && equipmentData.weekly_rate) {
    rate = equipmentData.weekly_rate * Math.ceil(durationDays / 7)
  }

  const subtotal = rate * data.quantity

  // Create rental
  const { data: rental, error } = await (supabase.from('rentals') as any)
    .insert({
      ...data,
      duration_days: durationDays,
      subtotal,
      tax_amount: subtotal * 0.1, // 10% tax
      total_amount: subtotal * 1.1,
      status: 'pending',
      payment_status: 'pending',
    })
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  // Update equipment quantity
  await (supabase.from('equipment') as any)
    .update({
      quantity_available: equipment.quantity_available - data.quantity,
    })
    .eq('id', data.equipment_id)

  return apiResponse(rental, 201)
})
