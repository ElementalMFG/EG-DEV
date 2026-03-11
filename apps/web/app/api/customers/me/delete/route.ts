/**
 * Account Deletion API
 * DELETE /api/customers/me/delete - Initiate account deletion process
 *
 * Following data-dictionary.md schema:
 * - customers table (account_status)
 * - Soft delete with 30-day grace period
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Verify authentication
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch customer record
    const { data: customer, error: customerError } = await (supabase
      .from('customers')
      .select('id, email, first_name, last_name, account_status')
      .eq('id', session.user.id)
      .single() as any)

    if (customerError || !customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    // Check for active rentals
    const { data: activeRentals, error: rentalsError } = await (supabase
      .from('rentals')
      .select('id, rental_number, status')
      .eq('customer_id', session.user.id)
      .in('status', ['confirmed', 'active', 'prepared']) as any)

    if (rentalsError) {
      throw new Error(`Failed to check rentals: ${rentalsError.message}`)
    }

    if (activeRentals && activeRentals.length > 0) {
      return NextResponse.json(
        {
          error: 'Cannot delete account',
          reason: 'Active rentals must be completed first',
          activeRentals: activeRentals.map((r: any) => r.rental_number),
        },
        { status: 400 }
      )
    }

    // Check for pending orders
    const { data: pendingOrders, error: ordersError } = await (supabase
      .from('orders')
      .select('id, order_number, status')
      .eq('customer_id', session.user.id)
      .in('status', ['pending', 'processing', 'confirmed']) as any)

    if (ordersError) {
      throw new Error(`Failed to check orders: ${ordersError.message}`)
    }

    if (pendingOrders && pendingOrders.length > 0) {
      return NextResponse.json(
        {
          error: 'Cannot delete account',
          reason: 'Pending orders must be completed or cancelled first',
          pendingOrders: pendingOrders.map((o: any) => o.order_number),
        },
        { status: 400 }
      )
    }

    // Calculate deletion date (30 days from now)
    const deletionDate = new Date()
    deletionDate.setDate(deletionDate.getDate() + 30)

    // Soft delete - mark account for deletion
    const { error: updateError } = await (supabase
      .from('customers')
      .update({
        account_status: 'pending_deletion',
        metadata: {
          ...customer.metadata,
          deletionRequestedAt: new Date().toISOString(),
          scheduledDeletionDate: deletionDate.toISOString(),
        },
      })
      .eq('id', session.user.id) as any)

    if (updateError) {
      throw new Error(`Failed to mark account for deletion: ${updateError.message}`)
    }

    // Create audit log entry
    await (supabase.from('audit_trail').insert({
      entity_type: 'customer',
      entity_id: session.user.id,
      action: 'account_deletion_requested',
      old_values: { account_status: customer.account_status },
      new_values: { account_status: 'pending_deletion', deletionDate: deletionDate.toISOString() },
      changed_by: session.user.id,
      ip_address: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
      user_agent: request.headers.get('user-agent'),
    }) as any)

    // Queue deletion confirmation email
    await (supabase.from('notification_queue').insert({
      recipient_type: 'customer',
      recipient_id: session.user.id,
      channel: 'email',
      template_id: null, // Would reference email_templates for 'account_deletion_confirmation'
      variables: {
        customerName: `${customer.first_name} ${customer.last_name}`,
        email: customer.email,
        deletionDate: deletionDate.toISOString(),
        cancellationUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/account/cancel-deletion`,
      },
      scheduled_at: new Date().toISOString(),
      status: 'pending',
    }) as any)

    // Create automated task for actual deletion after 30 days
    await (supabase.from('automated_tasks').insert({
      task_type: 'account_deletion',
      description: `Complete account deletion for customer ${session.user.id}`,
      status: 'scheduled',
      scheduled_at: deletionDate.toISOString(),
      result: {
        customerId: session.user.id,
        email: customer.email,
      },
    }) as any)

    return NextResponse.json({
      success: true,
      message: 'Account deletion initiated',
      deletionDate: deletionDate.toISOString(),
      gracePeriod: '30 days',
      cancellationUrl: '/account/cancel-deletion',
    })

  } catch (error: any) {
    console.error('Account deletion error:', error)
    return NextResponse.json(
      { error: 'Failed to delete account', details: error.message },
      { status: 500 }
    )
  }
}

// Cancel deletion endpoint
export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Verify authentication
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch customer record
    const { data: customer, error: customerError } = await (supabase
      .from('customers')
      .select('id, account_status, metadata')
      .eq('id', session.user.id)
      .single() as any)

    if (customerError || !customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    if (customer.account_status !== 'pending_deletion') {
      return NextResponse.json(
        { error: 'Account is not scheduled for deletion' },
        { status: 400 }
      )
    }

    // Restore account
    const { error: updateError } = await (supabase
      .from('customers')
      .update({
        account_status: 'active',
        metadata: {
          ...customer.metadata,
          deletionCancelledAt: new Date().toISOString(),
          deletionRequestedAt: null,
          scheduledDeletionDate: null,
        },
      })
      .eq('id', session.user.id) as any)

    if (updateError) {
      throw new Error(`Failed to cancel deletion: ${updateError.message}`)
    }

    // Cancel automated deletion task
    await (supabase
      .from('automated_tasks')
      .update({ status: 'cancelled' })
      .eq('task_type', 'account_deletion')
      .contains('result', { customerId: session.user.id }) as any)

    // Create audit log
    await (supabase.from('audit_trail').insert({
      entity_type: 'customer',
      entity_id: session.user.id,
      action: 'account_deletion_cancelled',
      old_values: { account_status: 'pending_deletion' },
      new_values: { account_status: 'active' },
      changed_by: session.user.id,
    }) as any)

    return NextResponse.json({
      success: true,
      message: 'Account deletion cancelled successfully',
    })

  } catch (error: any) {
    console.error('Cancel deletion error:', error)
    return NextResponse.json(
      { error: 'Failed to cancel deletion', details: error.message },
      { status: 500 }
    )
  }
}
