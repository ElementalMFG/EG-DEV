/**
 * Customer Stats API
 * Get dashboard statistics for authenticated customer
 */

import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiResponse, withErrorHandling } from '@/lib/api/middleware'

interface DashboardStats {
  totalOrders: number
  activeRentals: number
  totalSpent: number
  loyaltyPoints: number
  upcomingRentals: number
  customerTier: string
}

/**
 * GET /api/customers/stats
 * Get dashboard stats for current customer
 */
export const GET = withErrorHandling(async (request: NextRequest) => {
  const supabase = await createServerClient()

  // Get authenticated user
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    return apiResponse({ error: 'Unauthorized' }, 401)
  }

  // Get customer record
  const { data: customer } = await supabase
    .from('customers')
    .select('id, customer_tier, loyalty_points')
    .eq('id', session.user.id)
    .maybeSingle<{ id: string; customer_tier: string; loyalty_points: number }>()

  if (!customer) {
    return apiResponse({ error: 'Customer not found' }, 404)
  }

  // Get total orders count
  const { count: totalOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .eq('customer_id', customer.id)

  // Get total spent
  const { data: orderTotals } = await supabase
    .from('orders')
    .select('total_amount')
    .eq('customer_id', customer.id)
    .eq('payment_status', 'paid')

  const totalSpent = (orderTotals as any)?.reduce((sum: number, order: any) => sum + (order.total_amount || 0), 0) || 0

  // Get active rentals (rentals that are currently in progress)
  const { count: activeRentals } = await supabase
    .from('rentals')
    .select('*', { count: 'exact', head: true })
    .eq('customer_id', customer.id)
    .eq('status', 'active')

  // Get upcoming rentals (confirmed but not yet started)
  const { count: upcomingRentals } = await supabase
    .from('rentals')
    .select('*', { count: 'exact', head: true })
    .eq('customer_id', customer.id)
    .eq('status', 'confirmed')
    .gt('start_date', new Date().toISOString())

  const stats: DashboardStats = {
    totalOrders: totalOrders || 0,
    activeRentals: activeRentals || 0,
    totalSpent,
    loyaltyPoints: customer.loyalty_points || 0,
    upcomingRentals: upcomingRentals || 0,
    customerTier: customer.customer_tier || 'retail',
  }

  return apiResponse(stats)
})
