/**
 * Admin API to manually create customer record
 * Temporary endpoint to fix missing customer records
 */

import { createServiceRoleClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, email, firstName, lastName } = body

    if (!userId || !email || !firstName || !lastName) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, email, firstName, lastName' },
        { status: 400 }
      )
    }

    const supabase = createServiceRoleClient()

    // Insert customer record with service role (bypasses RLS)
    const { data, error } = await supabase
      .from('customers')
      .insert({
        id: userId,
        email: email,
        first_name: firstName,
        last_name: lastName,
        customer_tier: 'retail',
        email_verified: true,
        account_status: 'active',
        loyalty_points: 0,
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating customer:', error)
      return NextResponse.json(
        { error: error.message, details: error },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      customer: data,
    })

  } catch (error) {
    console.error('Create customer error:', error)
    return NextResponse.json(
      { error: 'Internal server error', details: error },
      { status: 500 }
    )
  }
}
