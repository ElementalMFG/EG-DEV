/**
 * API Middleware
 * Story 1.6 - API Foundation
 *
 * Provides reusable middleware for API routes:
 * - Request validation with Zod
 * - Authentication checks
 * - Error handling
 * - Rate limiting
 */

import { NextRequest, NextResponse } from 'next/server'
import { z, ZodSchema } from 'zod'
import { createServerClient } from '@/lib/supabase/server'

/**
 * Standard API error response
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

/**
 * Standard API response format
 */
export function apiResponse<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status })
}

/**
 * Standard API error response
 */
export function apiError(error: unknown, status?: number) {
  console.error('API Error:', error)

  if (error instanceof ApiError) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        code: error.code,
      },
      { status: error.statusCode }
    )
  }

  if (error instanceof z.ZodError) {
    return NextResponse.json(
      {
        success: false,
        error: 'Validation error',
        details: error.errors,
      },
      { status: 400 }
    )
  }

  const message = error instanceof Error ? error.message : 'Internal server error'
  return NextResponse.json(
    { success: false, error: message },
    { status: status || 500 }
  )
}

/**
 * Validate request body against Zod schema
 */
export async function validateRequest<T>(
  request: NextRequest,
  schema: ZodSchema<T>
): Promise<T> {
  try {
    const body = await request.json()
    return schema.parse(body)
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw error
    }
    throw new ApiError('Invalid request body', 400)
  }
}

/**
 * Require authenticated user
 * Returns user or throws ApiError
 */
export async function requireUser(request: NextRequest) {
  const supabase = await createServerClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    throw new ApiError('Authentication required', 401, 'UNAUTHORIZED')
  }

  return user
}

/**
 * Require admin user
 * Returns admin user data or throws ApiError
 */
export async function requireAdmin(request: NextRequest) {
  const user = await requireUser(request)
  const supabase = await createServerClient()

  const { data: adminData, error } = await (supabase.from('admin_users') as any)
    .select('*')
    .eq('email', user.email || '')
    .eq('is_active', true)
    .single()

  if (error || !adminData) {
    throw new ApiError('Admin access required', 403, 'FORBIDDEN')
  }

  return { user, admin: adminData }
}

/**
 * Require specific admin role
 */
export async function requireAdminRole(
  request: NextRequest,
  role: 'super_admin' | 'admin' | 'manager' | 'staff'
) {
  const { admin } = await requireAdmin(request)

  const roleHierarchy = {
    super_admin: 4,
    admin: 3,
    manager: 2,
    staff: 1,
  }

  const requiredLevel = roleHierarchy[role]
  const userLevel = roleHierarchy[admin.role as keyof typeof roleHierarchy] || 0

  if (userLevel < requiredLevel) {
    throw new ApiError(`${role} role required`, 403, 'INSUFFICIENT_PERMISSIONS')
  }

  return admin
}

/**
 * Get current customer
 * Returns customer data or throws ApiError
 */
export async function requireCustomer(request: NextRequest) {
  const user = await requireUser(request)
  const supabase = await createServerClient()

  const { data: customer, error } = await (supabase.from('customers') as any)
    .select('*')
    .eq('id', user.id)
    .single()

  if (error || !customer) {
    throw new ApiError('Customer account required', 403, 'NOT_CUSTOMER')
  }

  return { user, customer }
}

/**
 * API route handler wrapper with error handling
 */
export function withErrorHandling(
  handler: (request: NextRequest, context?: any) => Promise<NextResponse>
) {
  return async (request: NextRequest, context?: any) => {
    try {
      return await handler(request, context)
    } catch (error) {
      return apiError(error)
    }
  }
}

/**
 * Rate limiting (simple in-memory implementation)
 * For production, use Redis or similar
 */
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(
  identifier: string,
  maxRequests: number = 100,
  windowMs: number = 60000
): boolean {
  const now = Date.now()
  const record = rateLimitMap.get(identifier)

  if (!record || record.resetAt < now) {
    rateLimitMap.set(identifier, { count: 1, resetAt: now + windowMs })
    return true
  }

  if (record.count >= maxRequests) {
    return false
  }

  record.count++
  return true
}

/**
 * Check rate limit and throw if exceeded
 */
export function checkRateLimit(
  identifier: string,
  maxRequests?: number,
  windowMs?: number
) {
  if (!rateLimit(identifier, maxRequests, windowMs)) {
    throw new ApiError('Too many requests', 429, 'RATE_LIMIT_EXCEEDED')
  }
}
