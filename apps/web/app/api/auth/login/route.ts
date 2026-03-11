/**
 * User Login API Route
 * Story 1.4 - Authentication System
 */

import { createServerClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validatedData = loginSchema.parse(body)

    const supabase = await createServerClient()

    const { data, error } = await supabase.auth.signInWithPassword({
      email: validatedData.email,
      password: validatedData.password,
    })

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 401 }
      )
    }

    if (!data.user) {
      return NextResponse.json(
        { error: 'Authentication failed' },
        { status: 401 }
      )
    }

    // Check if user is an admin
    const { data: adminData } = await (supabase.from('admin_users') as any)
      .select('id, role')
      .eq('email', data.user.email || '')
      .eq('is_active', true)
      .maybeSingle()

    // Check if user is a customer
    const { data: customerData } = await (supabase.from('customers') as any)
      .select('id, customer_tier')
      .eq('id', data.user.id)
      .maybeSingle()

    return NextResponse.json({
      success: true,
      user: {
        id: data.user.id,
        email: data.user.email,
        isAdmin: !!adminData,
        adminRole: adminData?.role || null,
        isCustomer: !!customerData,
        customerTier: customerData?.customer_tier || null,
      },
    })

  } catch (error) {
    console.error('Login error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
