/**
 * Authentication Helper Functions
 * Provides utilities for checking user authentication status and roles
 */

import { createServerClient } from '@/lib/supabase/server'
import { supabase } from '@/lib/supabase/client'

export interface UserRole {
  isAuthenticated: boolean
  isAdmin: boolean
  isCustomer: boolean
  user: {
    id: string
    email: string | undefined
    role?: string
    customerTier?: string
  } | null
}

/**
 * Get user role information (server-side)
 * Use this in Server Components and API routes
 */
export async function getUserRole(): Promise<UserRole> {
  try {
    const supabase = await createServerClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return {
        isAuthenticated: false,
        isAdmin: false,
        isCustomer: false,
        user: null
      }
    }

    // Check if user is admin
    const { data: adminData } = await supabase
      .from('admin_users')
      .select('id, role')
      .eq('email', user.email || '')
      .eq('is_active', true)
      .single() as any

    // Check if user is customer
    const { data: customerData } = await supabase
      .from('customers')
      .select('id, customer_tier')
      .eq('email', user.email || '')
      .single() as any

    return {
      isAuthenticated: true,
      isAdmin: !!adminData,
      isCustomer: !!customerData,
      user: {
        id: user.id,
        email: user.email,
        role: adminData?.role || undefined,
        customerTier: customerData?.customer_tier || undefined
      }
    }
  } catch (error) {
    console.error('Error getting user role:', error)
    return {
      isAuthenticated: false,
      isAdmin: false,
      isCustomer: false,
      user: null
    }
  }
}

/**
 * Get user role information (client-side)
 * Use this in Client Components
 */
export async function getUserRoleClient(): Promise<UserRole> {
  try {
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return {
        isAuthenticated: false,
        isAdmin: false,
        isCustomer: false,
        user: null
      }
    }

    // Check if user is admin
    const { data: adminData } = await supabase
      .from('admin_users')
      .select('id, role')
      .eq('email', user.email || '')
      .eq('is_active', true)
      .single() as any

    // Check if user is customer
    const { data: customerData } = await supabase
      .from('customers')
      .select('id, customer_tier')
      .eq('email', user.email || '')
      .single() as any

    return {
      isAuthenticated: true,
      isAdmin: !!adminData,
      isCustomer: !!customerData,
      user: {
        id: user.id,
        email: user.email,
        role: adminData?.role || undefined,
        customerTier: customerData?.customer_tier || undefined
      }
    }
  } catch (error) {
    console.error('Error getting user role:', error)
    return {
      isAuthenticated: false,
      isAdmin: false,
      isCustomer: false,
      user: null
    }
  }
}

/**
 * Require admin access (server-side)
 * Throws error if user is not admin
 */
export async function requireAdmin(): Promise<UserRole> {
  const userRole = await getUserRole()

  if (!userRole.isAuthenticated) {
    throw new Error('Authentication required')
  }

  if (!userRole.isAdmin) {
    throw new Error('Admin access required')
  }

  return userRole
}

/**
 * Require authentication (server-side)
 * Throws error if user is not authenticated
 */
export async function requireAuth(): Promise<UserRole> {
  const userRole = await getUserRole()

  if (!userRole.isAuthenticated) {
    throw new Error('Authentication required')
  }

  return userRole
}
