/**
 * Admin Rentals API
 * Get all rentals for admin dashboard
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling, requireAdmin } from '@/lib/api/middleware'

/**
 * GET /api/rentals/admin
 * Get upcoming rentals for admin (next 48 hours)
 */
export const GET = withErrorHandling(async (request: NextRequest) => {
  await requireAdmin(request)

  const supabase = await createServerClient()

  // Get rentals for next 48 hours
  const now = new Date()
  const next48h = new Date(now.getTime() + 48 * 60 * 60 * 1000)

  const { data: reservations, error } = await supabase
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
      customer:customers(id, full_name, phone, email),
      equipment:equipment(id, name)
    `)
    .in('status', ['confirmed', 'prepared', 'active'])
    .lte('rental_start_date', next48h.toISOString())
    .order('rental_start_date', { ascending: true })

  if (error) {
    console.error('Admin rentals fetch error:', error)
    return apiResponse({ rentals: [] })
  }

  // Transform data
  const rentals = (reservations as any[])?.map((rental) => {
    const startDate = new Date(rental.rental_start_date)
    const isToday = startDate.toDateString() === now.toDateString()
    const isTomorrow = startDate.toDateString() === new Date(now.getTime() + 24 * 60 * 60 * 1000).toDateString()

    let time = startDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    if (isToday) time = `Today, ${time}`
    else if (isTomorrow) time = `Tomorrow, ${time}`
    else time = startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })

    return {
      id: rental.id,
      customer: rental.customer?.full_name || 'Unknown Customer',
      equipment: rental.equipment?.name || 'Equipment',
      type: rental.delivery_method === 'delivery' ? 'delivery' : 'pickup',
      time,
      status: rental.status,
      location: rental.delivery_address || 'Pickup at store',
      contact: rental.customer?.phone || rental.customer?.email,
    }
  }) || []

  return apiResponse({ rentals })
})
