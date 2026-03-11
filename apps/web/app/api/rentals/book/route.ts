/**
 * Rental Booking API
 * Create new rental reservations
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'
import { sendRentalConfirmationEmail } from '@/lib/integrations/email-service'
import { sendRentalConfirmationSMS } from '@/lib/integrations/sms-service'

/**
 * POST /api/rentals/book
 * Create a new rental reservation
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  const body = await request.json()
  const {
    equipmentId,
    quantity,
    rentalStartDate,
    rentalEndDate,
    deliveryMethod = 'pickup',
    deliveryAddress,
    notes,
  } = body

  // Validation
  if (!equipmentId || !quantity || !rentalStartDate || !rentalEndDate) {
    return apiResponse(
      { error: 'equipmentId, quantity, rentalStartDate, and rentalEndDate are required' },
      400
    )
  }

  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Get customer ID
  const { data: customer } = await supabase
    .from('customers')
    .select('id, full_name, email, phone, pricing_tier')
    .eq('user_id', session.user.id)
    .single<any>()

  if (!customer) {
    return apiResponse({ error: 'Customer not found' }, 404)
  }

  // Get equipment details
  const { data: equipment, error: equipmentError } = await supabase
    .from('equipment')
    .select('id, name, category, daily_rate, weekly_rate, quantity_available, status')
    .eq('id', equipmentId)
    .single<any>()

  if (equipmentError || !equipment) {
    return apiResponse({ error: 'Equipment not found' }, 404)
  }

  // Check equipment status
  if (equipment.status !== 'available') {
    return apiResponse({
      error: `Equipment is currently ${equipment.status} and cannot be rented`,
    }, 400)
  }

  // Check availability - get conflicting reservations
  const { data: conflicts, error: conflictsError } = await supabase
    .from('rental_reservations')
    .select('quantity')
    .eq('equipment_id', equipmentId)
    .in('status', ['confirmed', 'prepared', 'active', 'picked_up'])
    .or(`and(rental_start_date.lte.${rentalEndDate},rental_end_date.gte.${rentalStartDate})`)

  if (conflictsError) {
    console.error('Error checking availability:', conflictsError)
    return apiResponse({ error: 'Failed to check availability' }, 500)
  }

  const reservedQuantity = (conflicts as any[])?.reduce(
    (sum, r) => sum + (r.quantity || 0),
    0
  ) || 0

  const availableQuantity = equipment.quantity_available - reservedQuantity

  if (availableQuantity < quantity) {
    return apiResponse({
      error: 'Insufficient quantity available for requested dates',
      requested: quantity,
      available: availableQuantity,
    }, 400)
  }

  // Calculate rental cost
  const startDate = new Date(rentalStartDate)
  const endDate = new Date(rentalEndDate)
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1

  let subtotal: number
  if (diffDays >= 7 && equipment.weekly_rate) {
    const weeks = Math.ceil(diffDays / 7)
    subtotal = weeks * equipment.weekly_rate * quantity
  } else {
    subtotal = diffDays * equipment.daily_rate * quantity
  }

  // Apply tier discount
  const tierDiscounts: Record<string, number> = {
    retail: 0,
    contractor: 10,
    dealer: 20,
    vip: 25,
    platinum: 30,
  }

  const discountPercent = tierDiscounts[customer.pricing_tier] || 0
  const discount = (subtotal * discountPercent) / 100
  const total = subtotal - discount

  // Create rental reservation
  const { data: reservation, error: reservationError } = await supabase
    .from('rental_reservations')
    // @ts-expect-error - Supabase type generation issue
    .insert({
      customer_id: customer.id,
      equipment_id: equipmentId,
      quantity,
      rental_start_date: rentalStartDate,
      rental_end_date: rentalEndDate,
      daily_rate: equipment.daily_rate,
      weekly_rate: equipment.weekly_rate,
      subtotal,
      discount,
      total,
      status: 'confirmed',
      delivery_method: deliveryMethod,
      delivery_address: deliveryAddress,
      notes,
    })
    .select()
    .single<any>()

  if (reservationError) {
    console.error('Error creating reservation:', reservationError)
    return apiResponse({ error: 'Failed to create reservation' }, 500)
  }

  // Create notification for admin
  // @ts-expect-error - Supabase type generation issue
  await supabase.from('notification_queue').insert({
    recipient_type: 'admin',
    notification_type: 'rental_booked',
    priority: 'high',
    title: 'New Rental Booking',
    message: `${customer.full_name} booked ${quantity}x ${equipment.name} for ${diffDays} days`,
    data: {
      reservationId: reservation.id,
      customerId: customer.id,
      equipmentId,
      startDate: rentalStartDate,
      endDate: rentalEndDate,
    },
    status: 'pending',
  })

  // Create notification for customer
  // @ts-expect-error - Supabase type generation issue
  await supabase.from('notification_queue').insert({
    recipient_type: 'customer',
    recipient_id: customer.id,
    notification_type: 'rental_confirmed',
    priority: 'high',
    title: 'Rental Confirmed',
    message: `Your rental of ${equipment.name} has been confirmed for ${diffDays} days`,
    data: {
      reservationId: reservation.id,
      equipmentId,
      equipmentName: equipment.name,
      startDate: rentalStartDate,
      endDate: rentalEndDate,
      total,
    },
    status: 'pending',
  })

  // Send confirmation email (async, non-blocking)
  sendRentalConfirmationEmail({
    to: customer.email,
    customerName: customer.full_name,
    rentalId: reservation.id,
    rentalNumber: `RNT-${reservation.id.slice(0, 8).toUpperCase()}`,
    equipmentName: equipment.name,
    quantity,
    rentalStartDate: new Date(rentalStartDate),
    rentalEndDate: new Date(rentalEndDate),
    total,
    deliveryMethod,
  }).catch(err => {
    console.error('Failed to send rental confirmation email:', err)
  })

  // Send confirmation SMS if phone number exists (async, non-blocking)
  if (customer.phone) {
    sendRentalConfirmationSMS({
      to: customer.phone,
      customerName: customer.full_name,
      rentalNumber: `RNT-${reservation.id.slice(0, 8).toUpperCase()}`,
      equipmentName: equipment.name,
      total,
    }).catch(err => {
      console.error('Failed to send rental confirmation SMS:', err)
    })
  }

  return apiResponse({
    success: true,
    reservation: {
      id: reservation.id,
      equipmentId,
      equipmentName: equipment.name,
      quantity,
      rentalStartDate,
      rentalEndDate,
      days: diffDays,
      subtotal,
      discount,
      total,
      status: 'confirmed',
      deliveryMethod,
    },
  }, 201)
})
