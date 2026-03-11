/**
 * Orders API - List and Create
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

const orderItemSchema = z.object({
  equipment_id: z.string().uuid(),
  quantity: z.number().int().positive(),
  unit_price: z.number().positive(),
})

const createOrderSchema = z.object({
  customer_id: z.string().uuid(),
  items: z.array(orderItemSchema).min(1),
  order_type: z.enum(['sale', 'rental', 'service']),
  shipping_address: z.string().optional(),
  billing_address: z.string().optional(),
  notes: z.string().optional(),
  payment_method: z.string().optional(),
})

/**
 * GET /api/orders
 * List orders (filtered by user role)
 */
export const GET = withErrorHandling(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  const status = searchParams.get('status') || ''
  const type = searchParams.get('type') || ''

  const offset = (page - 1) * limit

  const supabase = createServiceRoleClient()
  let query = supabase
    .from('orders')
    .select(`
      *,
      customer:customers(id, first_name, last_name, email, company)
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

  if (type) {
    query = query.eq('order_type', type)
  }

  const { data, error, count } = await (query as any)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    throw new Error(error.message)
  }

  return apiResponse({
    orders: data,
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit),
    },
  })
})

/**
 * POST /api/orders
 * Create new order
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  const data = await validateRequest(request, createOrderSchema)

  // Verify customer making request owns the order or is admin
  let isAdmin = false
  try {
    await requireAdmin(request)
    isAdmin = true
  } catch {
    const { customer } = await requireCustomer(request)
    if (customer.id !== data.customer_id) {
      throw new Error('Cannot create order for another customer')
    }
  }

  const supabase = createServiceRoleClient()

  // Calculate totals
  const subtotal = data.items.reduce((sum, item) => sum + (item.unit_price * item.quantity), 0)
  const taxAmount = subtotal * 0.1 // 10% tax
  const totalAmount = subtotal + taxAmount

  // Create order
  const { data: order, error: orderError } = await (supabase.from('orders') as any)
    .insert({
      customer_id: data.customer_id,
      order_type: data.order_type,
      order_number: `ORD-${Date.now()}`,
      subtotal,
      tax_amount: taxAmount,
      total_amount: totalAmount,
      shipping_address: data.shipping_address,
      billing_address: data.billing_address,
      notes: data.notes,
      payment_method: data.payment_method,
      status: 'pending',
      payment_status: 'pending',
    })
    .select()
    .single()

  if (orderError) {
    throw new Error(orderError.message)
  }

  // Create order items
  const orderItems = data.items.map(item => ({
    order_id: order.id,
    equipment_id: item.equipment_id,
    quantity: item.quantity,
    unit_price: item.unit_price,
    subtotal: item.unit_price * item.quantity,
  }))

  const { error: itemsError } = await (supabase.from('order_items') as any)
    .insert(orderItems)

  if (itemsError) {
    // Rollback order creation
    await (supabase.from('orders') as any).delete().eq('id', order.id)
    throw new Error('Failed to create order items')
  }

  // Fetch complete order with items
  const { data: completeOrder } = await (supabase.from('orders') as any)
    .select(`
      *,
      items:order_items(
        *,
        equipment:equipment(id, name, sku)
      )
    `)
    .eq('id', order.id)
    .single()

  return apiResponse(completeOrder, 201)
})
