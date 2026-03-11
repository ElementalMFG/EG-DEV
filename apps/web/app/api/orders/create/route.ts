/**
 * Create Order API
 * Creates an order in the database after successful payment
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { sendEmail } from '@/lib/integrations/email-service'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Get authenticated user
    const {
      data: { session },
    } = await supabase.auth.getSession()

    const body = await request.json()
    const {
      paymentIntentId,
      items,
      customerInfo,
      shippingInfo,
      total,
      shippingCost,
    } = body

    // Validate required fields
    if (!paymentIntentId || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get or create customer
    let customerId: string

    if (session) {
      // User is logged in - get customer ID
      const { data: customer } = await supabase
        .from('customers')
        .select('id')
        .eq('user_id', session.user.id)
        .maybeSingle<{ id: string }>()

      if (customer) {
        customerId = customer.id
      } else {
        // Create customer record for logged-in user
        const { data: newCustomer, error: customerError } = await supabase
          .from('customers')
          .insert({
            user_id: session.user.id,
            email: session.user.email,
            full_name: `${customerInfo.firstName} ${customerInfo.lastName}`,
            phone: customerInfo.phone,
            company_name: customerInfo.companyName || null,
          } as any)
          .select('id')
          .single<{ id: string }>()

        if (customerError || !newCustomer) throw new Error('Failed to create customer')
        customerId = newCustomer.id
      }
    } else {
      // Guest checkout - create customer without user_id
      const { data: guestCustomer, error: guestError } = await supabase
        .from('customers')
        .insert({
          email: customerInfo.email,
          full_name: `${customerInfo.firstName} ${customerInfo.lastName}`,
          phone: customerInfo.phone,
          company_name: customerInfo.companyName || null,
          customer_tier: 'retail',
        } as any)
        .select('id')
        .single<{ id: string }>()

      if (guestError || !guestCustomer) throw new Error('Failed to create guest customer')
      customerId = guestCustomer.id
    }

    // Determine order type
    const hasSales = items.some((item: any) => item.type === 'sale')
    const hasRentals = items.some((item: any) => item.type === 'rental')
    let orderType: 'sale' | 'rental' | 'mixed' = 'sale'
    if (hasSales && hasRentals) orderType = 'mixed'
    else if (hasRentals) orderType = 'rental'

    // Create order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        customer_id: customerId,
        order_type: orderType,
        status: 'confirmed',
        payment_status: 'paid',
        fulfillment_status: 'pending',
        total_amount: total,
        shipping_cost: shippingCost || 0,
        shipping_address: shippingInfo.deliveryMethod === 'delivery'
          ? `${shippingInfo.address.street}, ${shippingInfo.address.city}, ${shippingInfo.address.state} ${shippingInfo.address.zipCode}`
          : null,
        delivery_method: shippingInfo.deliveryMethod,
        stripe_payment_intent_id: paymentIntentId,
      } as any)
      .select()
      .single<{ id: string; order_number: string; total_amount: number }>()

    if (orderError || !order) throw new Error('Failed to create order')

    // Create order items
    const orderItems = items.map((item: any) => ({
      order_id: order.id,
      equipment_id: item.equipmentId,
      quantity: item.quantity,
      unit_price: item.price,
      subtotal: item.price * item.quantity,
      item_type: item.type,
      rental_start_date: item.type === 'rental' ? item.rentalStartDate : null,
      rental_end_date: item.type === 'rental' ? item.rentalEndDate : null,
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems as any)

    if (itemsError) throw itemsError

    // Deduct inventory for sales items
    for (const item of items) {
      if (item.type === 'sale') {
        try {
          await supabase.rpc('deduct_inventory', {
            p_equipment_id: item.equipmentId,
            p_quantity: item.quantity,
          } as any)
        } catch (inventoryError) {
          console.error('Inventory deduction error:', inventoryError)
        }
      }
    }

    // Create rental reservations for rental items
    for (const item of items) {
      if (item.type === 'rental') {
        const { error: rentalError } = await supabase
          .from('rental_reservations')
          .insert({
            customer_id: customerId,
            equipment_id: item.equipmentId,
            quantity: item.quantity,
            rental_start_date: item.rentalStartDate,
            rental_end_date: item.rentalEndDate,
            status: 'confirmed',
            total_cost: item.price * item.quantity,
            order_id: order.id,
          } as any)

        if (rentalError) {
          console.error('Rental creation error:', rentalError)
        }
      }
    }

    // TODO: Send confirmation email once email templates are set up
    // For now, skipping email to allow order creation to succeed
    console.log('Order confirmation email would be sent to:', customerInfo.email)

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        orderNumber: order.order_number,
        total: order.total_amount,
      },
    })
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
