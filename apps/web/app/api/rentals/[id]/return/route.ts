/**
 * Rental Return Process API
 * POST /api/rentals/[id]/return - Initiate equipment return
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'
import { sendRentalReturnConfirmationEmail } from '@/lib/integrations/email-service'
import { sendRentalReturnInitiatedSMS } from '@/lib/integrations/sms-service'

/**
 * POST /api/rentals/[id]/return
 * Initiate the return process for a rental
 */
export const POST = withErrorHandling(async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) => {
  const { id: rentalId } = await params
  const body = await request.json()
  const {
    returnMethod = 'dropoff', // dropoff or pickup
    returnNotes,
    damageReport,
    returnDate,
  } = body

  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Get rental details
  const { data: rental, error: rentalError } = await supabase
    .from('rental_reservations')
    .select('*, equipment:equipment_id(name)')
    .eq('id', rentalId)
    .single<any>()

  if (rentalError || !rental) {
    return apiResponse({ error: 'Rental not found' }, 404)
  }

  // Authorization check
  const isAdmin = session.user.user_metadata?.role === 'admin'
  const { data: customer } = await supabase
    .from('customers')
    .select('id, full_name, email')
    .eq('user_id', session.user.id)
    .single<any>()

  const isOwner = customer && customer.id === rental.customer_id

  if (!isAdmin && !isOwner) {
    return apiResponse({ error: 'Unauthorized' }, 403)
  }

  // Validate rental status
  const validReturnStatuses = ['active', 'picked_up']
  if (!validReturnStatuses.includes(rental.status)) {
    return apiResponse({
      error: `Cannot initiate return for rental with status: ${rental.status}`,
      currentStatus: rental.status
    }, 400)
  }

  // Check if already returned
  if (rental.status === 'returned' || rental.status === 'completed') {
    return apiResponse({
      error: 'This rental has already been returned',
    }, 400)
  }

  // Update rental status to returned
  const updateData: any = {
    status: 'returned',
    actual_return_date: returnDate || new Date().toISOString(),
    return_notes: returnNotes,
    updated_at: new Date().toISOString(),
  }

  const { data: updatedRental, error: updateError } = await (supabase
    .from('rental_reservations') as any)
    .update(updateData)
    .eq('id', rentalId)
    .select()
    .single()

  if (updateError) {
    console.error('Error updating rental:', updateError)
    return apiResponse({ error: 'Failed to process return' }, 500)
  }

  // Create return record for tracking
  const returnRecord = {
    rental_id: rentalId,
    customer_id: rental.customer_id,
    equipment_id: rental.equipment_id,
    return_method: returnMethod,
    return_date: returnDate || new Date().toISOString(),
    return_notes: returnNotes,
    damage_report: damageReport,
    status: 'pending_inspection',
    created_at: new Date().toISOString(),
  }

  const { error: returnRecordError } = await (supabase
    .from('equipment_returns') as any)
    .insert(returnRecord)

  if (returnRecordError) {
    console.log('Note: Could not create return record (table may not exist):', returnRecordError)
  }

  // Create notification for customer
  // @ts-expect-error - Supabase type generation issue
  await supabase.from('notification_queue').insert({
    recipient_type: 'customer',
    recipient_id: rental.customer_id,
    notification_type: 'rental_return_initiated',
    priority: 'high',
    title: 'Return Initiated',
    message: `Return initiated for ${rental.equipment?.name || 'equipment'}. We'll inspect it shortly.`,
    data: {
      rentalId: rentalId,
      returnMethod: returnMethod,
      returnDate: returnDate || new Date().toISOString(),
    },
    status: 'pending',
  })

  // Create notification for admin
  // @ts-expect-error - Supabase type generation issue
  await supabase.from('notification_queue').insert({
    recipient_type: 'admin',
    notification_type: 'equipment_return',
    priority: 'high',
    title: 'Equipment Return',
    message: `${customer?.full_name || 'Customer'} initiated return for ${rental.equipment?.name || 'equipment'}`,
    data: {
      rentalId: rentalId,
      customerId: rental.customer_id,
      equipmentId: rental.equipment_id,
      returnMethod: returnMethod,
      damageReport: damageReport,
    },
    status: 'pending',
  })

  // Send return confirmation email (async, non-blocking)
  sendRentalReturnConfirmationEmail({
    to: customer?.email || '',
    customerName: customer?.full_name || 'Customer',
    rentalNumber: `RNT-${rentalId.slice(0, 8).toUpperCase()}`,
    equipmentName: rental.equipment?.name || 'equipment',
    returnDate: new Date(returnDate || new Date()),
  }).catch(err => {
    console.error('Failed to send return confirmation email:', err)
  })

  // Send return SMS if phone number exists (async, non-blocking)
  const { data: customerWithPhone } = await supabase
    .from('customers')
    .select('phone')
    .eq('id', rental.customer_id)
    .single<any>()

  if (customerWithPhone?.phone) {
    sendRentalReturnInitiatedSMS({
      to: customerWithPhone.phone,
      customerName: customer?.full_name || 'Customer',
      rentalNumber: `RNT-${rentalId.slice(0, 8).toUpperCase()}`,
    }).catch(err => {
      console.error('Failed to send return SMS:', err)
    })
  }

  return apiResponse({
    success: true,
    message: 'Return initiated successfully',
    rental: {
      id: updatedRental.id,
      status: updatedRental.status,
      actualReturnDate: updatedRental.actual_return_date,
      returnNotes: updatedRental.return_notes,
    },
  })
})
