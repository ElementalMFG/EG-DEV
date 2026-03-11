/**
 * Rental Availability Check API
 * Real-time availability checking for equipment rentals
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'

/**
 * GET /api/rentals/check-availability
 * Check if equipment is available for rental during specified dates
 */
export const GET = withErrorHandling(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const equipmentId = searchParams.get('equipmentId')
  const startDate = searchParams.get('startDate')
  const endDate = searchParams.get('endDate')
  const quantity = parseInt(searchParams.get('quantity') || '1')

  if (!equipmentId || !startDate || !endDate) {
    return apiResponse(
      { error: 'equipmentId, startDate, and endDate are required' },
      400
    )
  }

  const supabase = await createServerClient()

  // Get equipment details
  const { data: equipment, error: equipmentError } = await supabase
    .from('equipment')
    .select('id, name, quantity_available, status')
    .eq('id', equipmentId)
    .single<any>()

  if (equipmentError || !equipment) {
    return apiResponse({ error: 'Equipment not found' }, 404)
  }

  // Check if equipment is rentable
  if (equipment.status !== 'available') {
    return apiResponse({
      available: false,
      reason: `Equipment is currently ${equipment.status}`,
      equipmentId,
      equipmentName: equipment.name,
    })
  }

  // Get all conflicting reservations
  const { data: reservations, error: reservationsError } = await supabase
    .from('rental_reservations')
    .select('quantity, rental_start_date, rental_end_date, status')
    .eq('equipment_id', equipmentId)
    .in('status', ['confirmed', 'prepared', 'active', 'picked_up'])
    .or(`and(rental_start_date.lte.${endDate},rental_end_date.gte.${startDate})`)

  if (reservationsError) {
    console.error('Error fetching reservations:', reservationsError)
    return apiResponse({ error: 'Failed to check availability' }, 500)
  }

  // Calculate reserved quantity during requested period
  const reservedQuantity = (reservations as any[])?.reduce(
    (sum, r) => sum + (r.quantity || 0),
    0
  ) || 0

  const availableQuantity = equipment.quantity_available - reservedQuantity

  // Check if requested quantity is available
  const isAvailable = availableQuantity >= quantity

  // Get booked dates for calendar display
  const bookedDates = (reservations as any[])?.map((r) => ({
    startDate: r.rental_start_date,
    endDate: r.rental_end_date,
    quantity: r.quantity,
    status: r.status,
  })) || []

  return apiResponse({
    available: isAvailable,
    equipmentId,
    equipmentName: equipment.name,
    requestedQuantity: quantity,
    availableQuantity,
    totalQuantity: equipment.quantity_available,
    reservedQuantity,
    bookedDates,
    requestedPeriod: {
      startDate,
      endDate,
    },
  })
})
