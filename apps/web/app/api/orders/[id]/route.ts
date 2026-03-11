/**
 * Order Details API
 * GET /api/orders/[id] - Get order by ID with tracking
 * PATCH /api/orders/[id] - Update order status
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'

/**
 * GET /api/orders/[id]
 * Get order details including items and tracking information
 */
export const GET = withErrorHandling(async (request: NextRequest, { params }: { params: { id: string } }) => {
  const orderId = params.id
  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Get order with full details
  const { data: order, error } = await supabase
    .from('orders')
    .select(`
      *,
      customer:customers(id, full_name, email, phone),
      order_items:order_items(
        id,
        equipment_id,
        quantity,
        unit_price,
        total_price,
        equipment:equipment(id, name, category, image_url)
      )
    `)
    .eq('id', orderId)
    .single<any>()

  if (error || !order) {
    return apiResponse({ error: 'Order not found' }, 404)
  }

  // Check authorization - user must own the order or be admin
  const { data: customer } = await supabase
    .from('customers')
    .select('id, user_id')
    .eq('user_id', session.user.id)
    .single<any>()

  const isAdmin = session.user.user_metadata?.role === 'admin'
  const isOwner = customer && customer.id === order.customer_id

  if (!isAdmin && !isOwner) {
    return apiResponse({ error: 'Unauthorized' }, 403)
  }

  // Get tracking history
  const { data: tracking } = await supabase
    .from('order_tracking')
    .select('*')
    .eq('order_id', orderId)
    .order('created_at', { ascending: false })

  // Format response
  const orderDetails = {
    id: order.id,
    orderNumber: order.order_number,
    status: order.status,
    customer: order.customer,
    items: order.order_items?.map((item: any) => ({
      id: item.id,
      equipment: item.equipment,
      quantity: item.quantity,
      unitPrice: item.unit_price,
      totalPrice: item.total_price,
    })) || [],
    subtotal: order.subtotal,
    discount: order.discount_amount,
    tax: order.tax_amount,
    shipping: order.shipping_amount,
    total: order.total_amount,
    paymentStatus: order.payment_status,
    paymentMethod: order.payment_method,
    shippingAddress: order.shipping_address,
    trackingNumber: order.tracking_number,
    estimatedDelivery: order.estimated_delivery_date,
    tracking: tracking?.map((t: any) => ({
      id: t.id,
      status: t.status,
      location: t.location,
      description: t.description,
      timestamp: t.created_at,
    })) || [],
    createdAt: order.created_at,
    updatedAt: order.updated_at,
  }

  return apiResponse({ order: orderDetails })
})

/**
 * PATCH /api/orders/[id]
 * Update order status (admin only)
 */
export const PATCH = withErrorHandling(async (request: NextRequest, { params }: { params: { id: string } }) => {
  const orderId = params.id
  const body = await request.json()
  const { status, trackingNumber, notes } = body

  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Check if user is admin
  const isAdmin = session.user.user_metadata?.role === 'admin'
  if (!isAdmin) {
    return apiResponse({ error: 'Admin access required' }, 403)
  }

  // Validate status
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
  if (status && !validStatuses.includes(status)) {
    return apiResponse({ error: 'Invalid status' }, 400)
  }

  // Get current order
  const { data: currentOrder, error: fetchError } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .single<any>()

  if (fetchError || !currentOrder) {
    return apiResponse({ error: 'Order not found' }, 404)
  }

  // Prepare update
  const updates: any = {
    updated_at: new Date().toISOString(),
  }

  if (status) {
    updates.status = status

    // Auto-update payment status based on order status
    if (status === 'delivered') {
      updates.payment_status = 'completed'
    } else if (status === 'cancelled') {
      updates.payment_status = 'refunded'
    }
  }

  if (trackingNumber) {
    updates.tracking_number = trackingNumber
  }

  // Update order
  const { data: updatedOrder, error: updateError } = await (supabase
    .from('orders') as any)
    .update(updates)
    .eq('id', orderId)
    .select()
    .single()

  if (updateError) {
    console.error('Error updating order:', updateError)
    return apiResponse({ error: 'Failed to update order' }, 500)
  }

  // Create tracking entry if status changed
  if (status && status !== currentOrder.status) {
    await (supabase
      .from('order_tracking') as any)
      .insert({
        order_id: orderId,
        status: status,
        description: notes || `Order status updated to ${status}`,
        created_at: new Date().toISOString(),
      })

    // Send notification to customer
    const { data: customer } = await supabase
      .from('customers')
      .select('id, full_name, email')
      .eq('id', currentOrder.customer_id)
      .single<any>()

    if (customer) {
      await (supabase
        .from('notification_queue') as any)
        .insert({
          recipient_type: 'customer',
          recipient_id: customer.id,
          notification_type: 'order_status_update',
          priority: 'high',
          title: 'Order Status Updated',
          message: `Your order ${currentOrder.order_number} is now ${status}`,
          data: {
            orderId,
            orderNumber: currentOrder.order_number,
            status,
            trackingNumber: trackingNumber || currentOrder.tracking_number,
          },
          status: 'pending',
        })
    }
  }

  return apiResponse({
    success: true,
    order: updatedOrder,
  })
})
