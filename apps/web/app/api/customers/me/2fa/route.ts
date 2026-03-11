/**
 * Two-Factor Authentication API
 * POST /api/customers/me/2fa - Enable/disable 2FA
 *
 * Following data-dictionary.md schema:
 * - customers table (metadata stores 2FA settings)
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

const TwoFactorSchema = z.object({
  enabled: z.boolean(),
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Verify authentication
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Parse and validate request body
    const body = await request.json()
    const validatedData = TwoFactorSchema.parse(body)

    // Fetch customer record
    const { data: customer, error: customerError } = await (supabase
      .from('customers')
      .select('id, metadata')
      .eq('id', session.user.id)
      .single() as any)

    if (customerError || !customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    // Update 2FA settings in metadata
    const currentMetadata = customer.metadata || {}
    const updatedMetadata = {
      ...currentMetadata,
      twoFactorEnabled: validatedData.enabled,
      twoFactorEnabledAt: validatedData.enabled ? new Date().toISOString() : null,
    }

    // Update customer metadata
    const { error: updateError } = await (supabase
      .from('customers')
      .update({
        metadata: updatedMetadata,
      })
      .eq('id', session.user.id) as any)

    if (updateError) {
      throw new Error(`Failed to update 2FA settings: ${updateError.message}`)
    }

    // Create audit log entry
    await (supabase.from('audit_trail').insert({
      entity_type: 'customer',
      entity_id: session.user.id,
      action: validatedData.enabled ? '2fa_enabled' : '2fa_disabled',
      old_values: { twoFactorEnabled: currentMetadata.twoFactorEnabled || false },
      new_values: { twoFactorEnabled: validatedData.enabled },
      changed_by: session.user.id,
      ip_address: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
      user_agent: request.headers.get('user-agent'),
    }) as any)

    // Send email notification
    await (supabase.from('notification_queue').insert({
      recipient_type: 'customer',
      recipient_id: session.user.id,
      channel: 'email',
      template_id: null,
      variables: {
        action: validatedData.enabled ? 'enabled' : 'disabled',
        date: new Date().toISOString(),
      },
      scheduled_at: new Date().toISOString(),
      status: 'pending',
    }) as any)

    return NextResponse.json({
      success: true,
      message: `2FA ${validatedData.enabled ? 'enabled' : 'disabled'} successfully`,
      enabled: validatedData.enabled,
    })

  } catch (error: any) {
    console.error('2FA update error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: error.errors.map((e: any) => e.message).join(', '),
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to update 2FA settings', details: error.message },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Verify authentication
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch customer 2FA status
    const { data: customer, error: customerError } = await (supabase
      .from('customers')
      .select('id, metadata')
      .eq('id', session.user.id)
      .single() as any)

    if (customerError || !customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      enabled: customer.metadata?.twoFactorEnabled || false,
      enabledAt: customer.metadata?.twoFactorEnabledAt || null,
    })

  } catch (error: any) {
    console.error('Get 2FA status error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch 2FA status', details: error.message },
      { status: 500 }
    )
  }
}
