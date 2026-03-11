/**
 * Authentication Helper Functions
 * Story 1.4 - Authentication System
 */

import { createServerClient } from '@/lib/supabase/server'
import { Database } from '@/types/database'

type AdminUserRole = Database['public']['Tables']['admin_users']['Row']['role']
type CustomerTier = Database['public']['Tables']['customers']['Row']['customer_tier']

/**
 * Get the current authenticated user
 */
export async function getCurrentUser() {
  const supabase = await createServerClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    return { user: null, error }
  }

  return { user, error: null }
}

/**
 * Check if the current user is an admin
 */
export async function isAdmin() {
  const { user } = await getCurrentUser()
  if (!user) return false

  const supabase = await createServerClient()
  const { data, error } = await supabase
    .from('admin_users')
    .select('id')
    .eq('email', user.email || '')
    .eq('is_active', true)
    .single()

  return !error && !!data
}

/**
 * Get admin user details including role
 */
export async function getAdminUser() {
  const { user } = await getCurrentUser()
  if (!user) return { adminUser: null, error: new Error('Not authenticated') }

  const supabase = await createServerClient()
  const { data, error } = await (supabase.from('admin_users') as any)
    .select('*')
    .eq('email', user.email || '')
    .eq('is_active', true)
    .single()

  return { adminUser: data, error }
}

/**
 * Check if user has specific admin role
 */
export async function hasAdminRole(role: AdminUserRole) {
  const { adminUser } = await getAdminUser()
  if (!adminUser) return false

  return adminUser.role === role
}

/**
 * Check if user is super admin
 */
export async function isSuperAdmin() {
  return hasAdminRole('super_admin')
}

/**
 * Get customer details for authenticated user
 */
export async function getCustomer() {
  const { user } = await getCurrentUser()
  if (!user) return { customer: null, error: new Error('Not authenticated') }

  const supabase = await createServerClient()
  const { data, error } = await (supabase.from('customers') as any)
    .select('*')
    .eq('email', user.email || '')
    .single()

  return { customer: data, error }
}

/**
 * Check if customer has specific tier
 */
export async function hasCustomerTier(tier: CustomerTier) {
  const { customer } = await getCustomer()
  if (!customer) return false

  return customer.customer_tier === tier
}

/**
 * Require authentication - throws if not authenticated
 */
export async function requireAuth() {
  const { user, error } = await getCurrentUser()

  if (error || !user) {
    throw new Error('Authentication required')
  }

  return user
}

/**
 * Require admin role - throws if not admin
 */
export async function requireAdmin() {
  await requireAuth()

  const isAdminUser = await isAdmin()
  if (!isAdminUser) {
    throw new Error('Admin access required')
  }
}

/**
 * Require specific admin role - throws if insufficient permissions
 */
export async function requireAdminRole(role: AdminUserRole) {
  await requireAdmin()

  const hasRole = await hasAdminRole(role)
  if (!hasRole) {
    throw new Error(`${role} access required`)
  }
}

/**
 * Sign out the current user
 */
export async function signOut() {
  const supabase = await createServerClient()
  const { error } = await supabase.auth.signOut()
  return { error }
}
