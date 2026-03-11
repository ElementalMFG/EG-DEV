/**
 * Admin Approval Actions API
 * POST: Approve or reject a specific approval request
 *
 * Request Body:
 * - action: 'approve' | 'reject'
 * - reason?: string (required for reject)
 * - notes?: string (optional)
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient, createServiceRoleClient } from '@/lib/supabase/server'
import { z } from 'zod'

const ApproveSchema = z.object({
  action: z.literal('approve'),
  notes: z.string().optional()
})

const RejectSchema = z.object({
  action: z.literal('reject'),
  reason: z.string().min(10, 'Rejection reason must be at least 10 characters'),
  notes: z.string().optional()
})

const ActionSchema = z.discriminatedUnion('action', [ApproveSchema, RejectSchema])

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const params = await context.params
  try {
    const supabase = await createServerClient()

    // Check authentication
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Parse request body
    const body = await request.json()
    const validated = ActionSchema.parse(body)

    // Get the approval request
    // @ts-ignore - approval_queue table exists but migration not yet run
    const { data: approval, error: fetchError } = await supabase
      .from('approval_queue')
      .select('*')
      .eq('id', params.id)
      .single()

    if (fetchError || !approval) {
      return NextResponse.json(
        { success: false, error: 'Approval request not found' },
        { status: 404 }
      )
    }

    // Check if already processed
    const approvalData = approval as any
    if (approvalData.status !== 'pending') {
      return NextResponse.json(
        { success: false, error: `Approval already ${approvalData.status}` },
        { status: 400 }
      )
    }

    // Process action
    if (validated.action === 'approve') {
      // Update approval status
      const serviceSupabase = createServiceRoleClient()
      const updatePayload: any = {
        status: 'approved',
        approved_by: user.id,
        approved_at: new Date().toISOString(),
        metadata: {
          ...(approvalData.metadata || {}),
          approval_notes: validated.notes,
          approved_by_email: user.email
        },
        updated_at: new Date().toISOString()
      }
      // @ts-ignore - approval_queue table exists but migration not yet run
      const { error: updateError } = await (serviceSupabase.from('approval_queue') as any)
        .update(updatePayload)
        .eq('id', params.id)

      if (updateError) {
        console.error('Approval update error:', updateError)
        return NextResponse.json(
          { success: false, error: 'Failed to approve request' },
          { status: 500 }
        )
      }

      // Update AI operation status
      if (approvalData.ai_operation_id) {
        // @ts-ignore - ai_operations table exists but migration not yet run
        await (serviceSupabase.from('ai_operations') as any)
          .update({
            status: 'completed',
            completed_at: new Date().toISOString(),
            metadata: {
              ...(approvalData.operation_data || {}),
              approved_at: new Date().toISOString(),
              approved_by: user.id
            }
          })
          .eq('id', approvalData.ai_operation_id)
      }

      // TODO: Execute the approved operation
      // This would call the appropriate AI flow to complete the operation
      // Example: if operation_type === 'quote_generation', execute quoteGenerationFlow()

      // Create notification for requester
      // @ts-ignore - notification_queue table exists but migration not yet run
      await (serviceSupabase.from('notification_queue') as any)
        .insert({
          notification_type: 'email',
          recipient_id: approvalData.metadata?.requested_by || null,
          subject: `Your ${approvalData.operation_type.replace('_', ' ')} has been approved`,
          content: `Your request for ${approvalData.operation_type.replace('_', ' ')} (value: $${approvalData.estimated_value}) has been approved and is being processed.`,
          status: 'pending',
          metadata: {
            approval_id: params.id,
            operation_type: approvalData.operation_type
          }
        })

      return NextResponse.json({
        success: true,
        message: 'Approval request approved successfully',
        approval: {
          id: params.id,
          status: 'approved',
          approved_at: new Date().toISOString(),
          approved_by: user.id
        }
      })
    } else {
      // Reject action
      const serviceSupabase = createServiceRoleClient()
      const updatePayload: any = {
        status: 'rejected',
        rejection_reason: validated.reason,
        metadata: {
          ...(approvalData.metadata || {}),
          rejection_notes: validated.notes,
          rejected_by: user.id,
          rejected_by_email: user.email
        },
        updated_at: new Date().toISOString()
      }
      // @ts-ignore - approval_queue table exists but migration not yet run
      const { error: updateError } = await (serviceSupabase.from('approval_queue') as any)
        .update(updatePayload)
        .eq('id', params.id)

      if (updateError) {
        console.error('Rejection update error:', updateError)
        return NextResponse.json(
          { success: false, error: 'Failed to reject request' },
          { status: 500 }
        )
      }

      // Update AI operation status
      if (approvalData.ai_operation_id) {
        // @ts-ignore - ai_operations table exists but migration not yet run
        await (serviceSupabase.from('ai_operations') as any)
          .update({
            status: 'failed',
            error_message: `Rejected: ${validated.reason}`,
            completed_at: new Date().toISOString()
          })
          .eq('id', approvalData.ai_operation_id)
      }

      // Create notification for requester
      // @ts-ignore - notification_queue table exists but migration not yet run
      await (serviceSupabase.from('notification_queue') as any)
        .insert({
          notification_type: 'email',
          recipient_id: approvalData.metadata?.requested_by || null,
          subject: `Your ${approvalData.operation_type.replace('_', ' ')} was not approved`,
          content: `Your request for ${approvalData.operation_type.replace('_', ' ')} has been reviewed and not approved at this time.\n\nReason: ${validated.reason}`,
          status: 'pending',
          metadata: {
            approval_id: params.id,
            operation_type: approvalData.operation_type,
            rejection_reason: validated.reason
          }
        })

      return NextResponse.json({
        success: true,
        message: 'Approval request rejected',
        approval: {
          id: params.id,
          status: 'rejected',
          rejection_reason: validated.reason
        }
      })
    }
  } catch (error) {
    console.error('Approval action API error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid request data',
          details: error.errors
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// GET: Retrieve specific approval details
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const params = await context.params
  try {
    const supabase = await createServerClient()

    // Check authentication
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Fetch approval details
    // @ts-ignore - approval_queue table exists but migration not yet run
    const { data: approval, error: fetchError } = await supabase
      .from('approval_queue')
      .select(`
        *,
        ai_operation:ai_operations(*)
      `)
      .eq('id', params.id)
      .single()

    if (fetchError || !approval) {
      return NextResponse.json(
        { success: false, error: 'Approval request not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      approval
    })
  } catch (error) {
    console.error('Approval detail API error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      },
      { status: 500 }
    )
  }
}
