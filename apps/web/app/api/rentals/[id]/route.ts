/**
 * Individual Rental API
 * GET /api/rentals/[id] - Get specific rental details
 * PATCH /api/rentals/[id] - Update rental status (admin only)
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'

/**
 * GET /api/rentals/[id]
 * Get detailed information about a specific rental
 */
export const GET = withErrorHandling(async (
  request: NextRequest,
  { params }: { params: { id: string } }
) => {
  const rentalId = params.id
  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Get rental with related data
  const { data: rental, error } = await supabase
    .from('rental_reservations')
    .select(`
      *,
      equipment:equipment_id (
        name,
        category
      ),
      customer:customer_id (
        full_name,
        email
      )
    `)
    .eq('id', rentalId)
    .single<any>()

  if (error || !rental) {
    return apiResponse({ error: 'Rental not found' }, 404)
  }

  // Authorization check
  const isAdmin = session.user.user_metadata?.role === 'admin'
  const { data: customer } = await supabase
    .from('customers')
    .select('id')
    .eq('user_id', session.user.id)
    .single<any>()

  const isOwner = customer && customer.id === rental.customer_id

  if (!isAdmin && !isOwner) {
    return apiResponse({ error: 'Unauthorized' }, 403)
  }

  // Format response
  const formattedRental = {
    id: rental.id,
    rental_number: rental.rental_number || `RNT-${rental.id.slice(0, 8).toUpperCase()}`,
    equipment_id: rental.equipment_id,
    equipment_name: rental.equipment?.name || 'Unknown Equipment',
    category: rental.equipment?.category || 'unknown',
    quantity: rental.quantity,
    rental_start_date: rental.rental_start_date,
    rental_end_date: rental.rental_end_date,
    daily_rate: rental.daily_rate,
    weekly_rate: rental.weekly_rate,
    subtotal: rental.subtotal,
    discount: rental.discount || 0,
    total: rental.total,
    status: rental.status,
    delivery_method: rental.delivery_method || 'pickup',
    delivery_address: rental.delivery_address,
    notes: rental.notes,
    created_at: rental.created_at,
    customer_name: rental.customer?.full_name || 'Unknown Customer',
    customer_email: rental.customer?.email || '',
  }

  return apiResponse({ rental: formattedRental })
})

/**
 * PATCH /api/rentals/[id]
 * Update rental status (admin only)
 */
export const PATCH = withErrorHandling(async (
  request: NextRequest,
  { params }: { params: { id: string } }
) => {
  const rentalId = params.id
  const body = await request.json()
  const { status, notes } = body

  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Admin only
  const isAdmin = session.user.user_metadata?.role === 'admin'
  if (!isAdmin) {
    return apiResponse({ error: 'Admin access required' }, 403)
  }

  // Validate status
  const validStatuses = [
    'pending',
    'confirmed',
    'prepared',
    'picked_up',
    'active',
    'returned',
    'completed',
    'cancelled'
  ]

  if (status && !validStatuses.includes(status)) {
    return apiResponse({ error: 'Invalid status' }, 400)
  }

  // Get current rental
  const { data: currentRental } = await supabase
    .from('rental_reservations')
    .select('*')
    .eq('id', rentalId)
    .single<any>()

  if (!currentRental) {
    return apiResponse({ error: 'Rental not found' }, 404)
  }

  // Prepare update data
  const updateData: any = {
    updated_at: new Date().toISOString(),
  }

  if (status) updateData.status = status
  if (notes !== undefined) updateData.notes = notes

  // Update rental
  const { data: updatedRental, error } = await (supabase
    .from('rental_reservations') as any)
    .update(updateData)
    .eq('id', rentalId)
    .select()
    .single()

  if (error) {
    console.error('Error updating rental:', error)
    return apiResponse({ error: 'Failed to update rental' }, 500)
  }

  // Create notification for status changes
  if (status && status !== currentRental.status) {
    const statusMessages: Record<string, string> = {
      confirmed: 'Your rental has been confirmed',
      prepared: 'Your equipment is being prepared',
      picked_up: 'Equipment pickup confirmed',
      active: 'Your rental is now active',
      returned: 'Equipment return confirmed',
      completed: 'Your rental has been completed',
      cancelled: 'Your rental has been cancelled',
    }

    // @ts-expect-error - Supabase type generation issue
    await supabase.from('notification_queue').insert({
      recipient_type: 'customer',
      recipient_id: currentRental.customer_id,
      notification_type: 'rental_status_update',
      priority: 'medium',
      title: 'Rental Status Update',
      message: statusMessages[status] || `Rental status updated to ${status}`,
      data: {
        rentalId: rentalId,
        oldStatus: currentRental.status,
        newStatus: status,
      },
      status: 'pending',
    })
  }

  return apiResponse({
    success: true,
    message: 'Rental updated successfully',
    rental: updatedRental,
  })
})
