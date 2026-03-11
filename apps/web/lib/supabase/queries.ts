import { supabase } from './client'
import { Database } from '@/types/database'

// Type helpers for easy access to table types
type Tables = Database['public']['Tables']
type AdminUser = Tables['admin_users']['Row']
type Customer = Tables['customers']['Row']
type Lead = Tables['leads']['Row']
type Equipment = Tables['equipment']['Row']

/**
 * Test connection to Supabase
 * This function verifies the connection is working
 */
export async function testConnection() {
  try {
    // Use auth endpoint health check instead of querying protected tables
    const { data, error } = await supabase.auth.getSession()

    if (error) {
      console.error('Connection test error:', error)
      return { success: false, error }
    }

    return { success: true, data: { connected: true, session: data.session !== null } }
  } catch (err) {
    console.error('Connection test failed:', err)
    return { success: false, error: err }
  }
}

/**
 * Get current user profile
 */
export async function getCurrentUserProfile() {
  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError) {
      return { data: null, error: userError }
    }

    if (!user) {
      return { data: null, error: new Error('No authenticated user') }
    }

    // This will be expanded when we have the full database schema
    return { data: user, error: null }
  } catch (err) {
    return { data: null, error: err }
  }
}

/**
 * Real-time subscription helper
 */
export function createRealtimeSubscription(
  table: string,
  callback: (payload: any) => void
) {
  const channel = supabase
    .channel(`${table}_changes`)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table },
      callback
    )
    .subscribe()

  return {
    unsubscribe: () => {
      supabase.removeChannel(channel)
    }
  }
}

/**
 * Get customer by ID with full type safety
 */
export async function getCustomer(customerId: string) {
  try {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('id', customerId)
      .single()

    if (error) {
      console.error('Error fetching customer:', error)
      return { data: null, error }
    }

    return { data, error: null }
  } catch (err) {
    console.error('Customer fetch failed:', err)
    return { data: null, error: err }
  }
}

/**
 * Get customer tier
 */
export async function getCustomerTier(customerId: string) {
  try {
    const { data, error } = await supabase
      .from('customers')
      .select('customer_tier')
      .eq('id', customerId)
      .single()

    if (error) {
      return { tier: 'retail' as const, error }
    }

    return { tier: data.customer_tier || 'retail', error: null }
  } catch (err) {
    console.error('Customer tier calculation failed:', err)
    return { tier: 'retail' as const, error: err }
  }
}