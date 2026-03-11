/**
 * Change Password API
 * POST /api/customers/me/change-password - Change customer password
 *
 * Following data-dictionary.md schema:
 * - customers table (password_hash)
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'
import bcrypt from 'bcryptjs'

const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/\d/, 'Password must contain at least one number')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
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
    const validatedData = ChangePasswordSchema.parse(body)

    // Fetch customer record
    const { data: customer, error: customerError } = await (supabase
      .from('customers')
      .select('id, email, password_hash')
      .eq('id', session.user.id)
      .single() as any)

    if (customerError || !customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    // Verify current password
    const passwordMatches = await bcrypt.compare(
      validatedData.currentPassword,
      customer.password_hash
    )

    if (!passwordMatches) {
      return NextResponse.json(
        { error: 'Current password is incorrect' },
        { status: 400 }
      )
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(validatedData.newPassword, 12)

    // Update password in database
    const { error: updateError } = await (supabase
      .from('customers')
      .update({
        password_hash: hashedPassword,
      })
      .eq('id', session.user.id) as any)

    if (updateError) {
      throw new Error(`Failed to update password: ${updateError.message}`)
    }

    // Create audit log entry
    await (supabase.from('audit_trail').insert({
      entity_type: 'customer',
      entity_id: session.user.id,
      action: 'password_change',
      old_values: {},
      new_values: {},
      changed_by: session.user.id,
      ip_address: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
      user_agent: request.headers.get('user-agent'),
    }) as any)

    // Send email notification (optional - can be handled by email service)
    await (supabase.from('notification_queue').insert({
      recipient_type: 'customer',
      recipient_id: session.user.id,
      channel: 'email',
      template_id: null, // Would reference email_templates table
      variables: {
        customerName: customer.email,
        changeDate: new Date().toISOString(),
      },
      scheduled_at: new Date().toISOString(),
      status: 'pending',
    }) as any)

    return NextResponse.json({
      success: true,
      message: 'Password changed successfully',
    })

  } catch (error: any) {
    console.error('Change password error:', error)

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
      { error: 'Failed to change password', details: error.message },
      { status: 500 }
    )
  }
}
