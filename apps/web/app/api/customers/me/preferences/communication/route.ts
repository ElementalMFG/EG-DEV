/**
 * Communication Preferences API
 * PUT /api/customers/me/preferences/communication - Update communication preferences
 *
 * Following data-dictionary.md schema:
 * - customers table (preferred_contact_method, marketing_opt_in)
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

const CommunicationPreferencesSchema = z.object({
  preferredContactMethod: z.enum(['email', 'phone', 'sms']).optional(),
  marketingOptIn: z.boolean().optional(),
  newsletterOptIn: z.boolean().optional(),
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
    const validatedData = CommunicationPreferencesSchema.parse(body)

    // Prepare update data
    const updateData: any = {}

    if (validatedData.preferredContactMethod !== undefined) {
      updateData.preferred_contact_method = validatedData.preferredContactMethod
    }

    if (validatedData.marketingOptIn !== undefined) {
      updateData.marketing_opt_in = validatedData.marketingOptIn
    }

    // Handle newsletterOptIn in metadata since it's not a direct column
    if (validatedData.newsletterOptIn !== undefined) {
      // Fetch current metadata
      const { data: customer } = await (supabase
        .from('customers')
        .select('metadata')
        .eq('id', session.user.id)
        .single() as any)

      const currentMetadata = customer?.metadata || {}
      updateData.metadata = {
        ...currentMetadata,
        newsletterOptIn: validatedData.newsletterOptIn,
      }
    }

    // Update customer preferences
    const { error: updateError } = await (supabase
      .from('customers')
      .update(updateData)
      .eq('id', session.user.id) as any)

    if (updateError) {
      throw new Error(`Failed to update preferences: ${updateError.message}`)
    }

    // Create audit log entry
    await (supabase.from('audit_trail').insert({
      entity_type: 'customer',
      entity_id: session.user.id,
      action: 'update_communication_preferences',
      old_values: {},
      new_values: validatedData,
      changed_by: session.user.id,
      ip_address: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
      user_agent: request.headers.get('user-agent'),
    }) as any)

    return NextResponse.json({
      success: true,
      message: 'Communication preferences updated successfully',
      preferences: validatedData,
    })

  } catch (error: any) {
    console.error('Update communication preferences error:', error)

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
      .select('preferred_contact_method, marketing_opt_in, metadata')
      .eq('id', session.user.id)
      .single() as any)

    if (customerError || !customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    const preferences = {
      preferredContactMethod: customer.preferred_contact_method || 'email',
      marketingOptIn: customer.marketing_opt_in !== false, // Default to true
      newsletterOptIn: customer.metadata?.newsletterOptIn !== false, // Default to true
    }

    return NextResponse.json({
      success: true,
      preferences,
    })

  } catch (error: any) {
    console.error('Get communication preferences error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch preferences', details: error.message },
      { status: 500 }
    )
  }
}
