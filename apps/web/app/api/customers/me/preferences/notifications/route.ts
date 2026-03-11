/**
 * Notification Preferences API
 * PUT /api/customers/me/preferences/notifications - Update notification preferences
 *
 * Following data-dictionary.md schema:
 * - customers table (stores preferences in JSONB metadata)
 * - customer_notifications table (type, email_sent, sms_sent, push_sent)
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

const NotificationPreferencesSchema = z.object({
  orderUpdates: z.boolean().optional(),
  rentalReminders: z.boolean().optional(),
  promotionalEmails: z.boolean().optional(),
  productUpdates: z.boolean().optional(),
  smsNotifications: z.boolean().optional(),
  pushNotifications: z.boolean().optional(),
  emailDigest: z.enum(['daily', 'weekly', 'never']).optional(),
})

export async function PUT(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Verify authentication
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Parse and validate request body
    const body = await request.json()
    const validatedData = NotificationPreferencesSchema.parse(body)

    // Fetch customer record to get existing preferences
    const { data: customer, error: customerError } = await (supabase
      .from('customers')
      .select('id, metadata')
      .eq('id', session.user.id)
      .single() as any)

    if (customerError || !customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    // Merge new preferences with existing metadata
    const currentMetadata = customer.metadata || {}
    const updatedMetadata = {
      ...currentMetadata,
      notificationPreferences: {
        ...currentMetadata.notificationPreferences,
        ...validatedData,
      },
    }

    // Update customer preferences
    const { error: updateError } = await (supabase
      .from('customers')
      .update({
        metadata: updatedMetadata,
      })
      .eq('id', session.user.id) as any)

    if (updateError) {
      throw new Error(`Failed to update preferences: ${updateError.message}`)
    }

    // Create audit log entry
    await (supabase.from('audit_trail').insert({
      entity_type: 'customer',
      entity_id: session.user.id,
      action: 'update_notification_preferences',
      old_values: currentMetadata.notificationPreferences || {},
      new_values: validatedData,
      changed_by: session.user.id,
      ip_address: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
      user_agent: request.headers.get('user-agent'),
    }) as any)

    return NextResponse.json({
      success: true,
      message: 'Notification preferences updated successfully',
      preferences: validatedData,
    })

  } catch (error: any) {
    console.error('Update notification preferences error:', error)

    // Handle Zod validation errors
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
      { error: 'Failed to update preferences', details: error.message },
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

    // Fetch customer preferences
    const { data: customer, error: customerError } = await (supabase
      .from('customers')
      .select('id, metadata')
      .eq('id', session.user.id)
      .single() as any)

    if (customerError || !customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    const preferences = customer.metadata?.notificationPreferences || {
      orderUpdates: true,
      rentalReminders: true,
      promotionalEmails: true,
      productUpdates: false,
      smsNotifications: false,
      pushNotifications: true,
      emailDigest: 'weekly',
    }

    return NextResponse.json({
      success: true,
      preferences,
    })

  } catch (error: any) {
    console.error('Get notification preferences error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch preferences', details: error.message },
      { status: 500 }
    )
  }
}
