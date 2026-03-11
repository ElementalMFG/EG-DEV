/**
 * Inventory Check API
 * Check real-time availability for equipment
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'

/**
 * POST /api/inventory/check
 * Check if items are available in requested quantities
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  const body = await request.json()
  const { items } = body

  if (!items || !Array.isArray(items)) {
    return apiResponse({ error: 'Items array required' }, 400)
  }

  const supabase = await createServerClient()

  // Check availability for each item
  const availabilityResults = await Promise.all(
    items.map(async (item: { equipmentId: string; quantity: number; type: 'sale' | 'rental'; rentalStartDate?: string; rentalEndDate?: string }) => {
      const { data: equipment, error } = await supabase
        .from('equipment')
        .select('id, name, quantity_available, status')
        .eq('id', item.equipmentId)
        .single<any>()

      if (error || !equipment) {
        return {
          equipmentId: item.equipmentId,
          available: false,
          reason: 'Equipment not found',
          requestedQuantity: item.quantity,
          availableQuantity: 0,
        }
      }

      // Check if equipment is active
      if (equipment.status !== 'available') {
        return {
          equipmentId: item.equipmentId,
          name: equipment.name,
          available: false,
          reason: `Equipment is ${equipment.status}`,
          requestedQuantity: item.quantity,
          availableQuantity: 0,
        }
      }

      // For rentals, check for conflicts
      if (item.type === 'rental' && item.rentalStartDate && item.rentalEndDate) {
        const { data: conflicts, error: conflictError } = await supabase
          .from('rental_reservations')
          .select('quantity')
          .eq('equipment_id', item.equipmentId)
          .in('status', ['confirmed', 'prepared', 'active', 'picked_up'])
          .or(`and(rental_start_date.lte.${item.rentalEndDate},rental_end_date.gte.${item.rentalStartDate})`)

        if (!conflictError && conflicts) {
          const reservedQuantity = (conflicts as any[]).reduce((sum, r) => sum + (r.quantity || 0), 0)
          const availableForRental = equipment.quantity_available - reservedQuantity

          if (availableForRental < item.quantity) {
            return {
              equipmentId: item.equipmentId,
              name: equipment.name,
              available: false,
              reason: 'Not enough available for rental period',
              requestedQuantity: item.quantity,
              availableQuantity: availableForRental,
            }
          }
        }
      }

      // Check if enough quantity available
      if (equipment.quantity_available < item.quantity) {
        return {
          equipmentId: item.equipmentId,
          name: equipment.name,
          available: false,
          reason: 'Insufficient quantity',
          requestedQuantity: item.quantity,
          availableQuantity: equipment.quantity_available,
        }
      }

      return {
        equipmentId: item.equipmentId,
        name: equipment.name,
        available: true,
        requestedQuantity: item.quantity,
        availableQuantity: equipment.quantity_available,
      }
    })
  )

  const allAvailable = availabilityResults.every((result) => result.available)
  const unavailableItems = availabilityResults.filter((result) => !result.available)

  return apiResponse({
    allAvailable,
    items: availabilityResults,
    unavailableItems,
  })
})
