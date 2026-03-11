/**
 * Customer Rentals API
 * Get rentals for authenticated customer
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'

/**
 * GET /api/rentals/customer
 * Get customer's rentals with optional status filter
 */
export const GET = withErrorHandling(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')

  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    return apiResponse({ rentals: [] })
  }

  // Get customer record
  const { data: customer } = await supabase
    .from('customers')
    .select('id')
    .eq('user_id', session.user.id)
    .maybeSingle<{ id: string }>()

  if (!customer) {
    return apiResponse({ rentals: [] })
  }

  // Build query
  let query = supabase
    .from('rental_reservations')
    .select(`
      id,
      rental_number,
      quantity,
      status,
      rental_start_date,
      rental_end_date,
      delivery_method,
      delivery_address,
      total_cost,
      deposit_amount,
      equipment:equipment(id, name)
    `)
    .eq('customer_id', customer.id)

  // Apply status filter
  if (status === 'active') {
    query = query.in('status', ['confirmed', 'prepared', 'picked_up', 'active'])
  } else if (status) {
    query = query.eq('status', status)
  }

  const { data: reservations, error } = await query.order('rental_start_date', { ascending: false })

  if (error) {
    console.error('Rentals fetch error:', error)
    return apiResponse({ rentals: [] })
  }

  // Transform data and calculate days remaining
  const rentals = (reservations as any[])?.map((rental) => {
    const endDate = new Date(rental.rental_end_date)
    const today = new Date()
    const diffTime = endDate.getTime() - today.getTime()
    const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    return {
      id: rental.id,
      rental_number: rental.rental_number || `RENT-${rental.id.slice(0, 8)}`,
      equipment_name: rental.equipment?.name || 'Equipment',
      equipment_id: rental.equipment?.id,
      quantity: rental.quantity,
      status: rental.status,
      rental_start_date: rental.rental_start_date,
      rental_end_date: rental.rental_end_date,
      delivery_method: rental.delivery_method,
      delivery_address: rental.delivery_address,
      total_cost: rental.total_cost,
      deposit_amount: rental.deposit_amount,
      days_remaining: daysRemaining,
    }
  }) || []

  return apiResponse({ rentals })
})
