/**
 * AI Approval Actions API
 * POST /api/ai/approvals/[id] - Approve or reject an AI operation
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createServerClient()
    const { id } = await params

    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: adminUser, error: adminError } = await (supabase
      .from('admin_users')
      .select('id, role, first_name, last_name')
      .eq('id', session.user.id)
      .single() as any)

    if (adminError || !adminUser) {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 })
    }

    const body = await request.json()
    const action = body.action
    const notes = body.notes || ''

    const { data: approval, error: fetchError } = await (supabase
      .from('ai_approvals')
      .select('*')
      .eq('id', id)
      .single() as any)

    if (fetchError || !approval) {
      return NextResponse.json({ error: 'Approval not found' }, { status: 404 })
    }

    if (approval.status !== 'pending') {
      return NextResponse.json(
        { error: 'Approval already processed' },
        { status: 400 }
      )
    }

    const newStatus = action === 'approve' ? 'approved' : 'rejected'

    const { error: updateError } = await (supabase
      .from('ai_approvals')
      .update({
        status: newStatus,
        reviewed_by: session.user.id,
        reviewed_at: new Date().toISOString(),
        review_notes: notes,
      })
      .eq('id', id) as any)

    if (updateError) {
      throw new Error(`Failed to update approval: ${updateError.message}`)
    }

    await (supabase.from('admin_audit_log').insert({
      admin_user_id: session.user.id,
      action_type: `ai_approval_${action}`,
      action_description: `${action === 'approve' ? 'Approved' : 'Rejected'} ${approval.operation_type} operation`,
      resource_type: 'ai_approval',
      resource_id: id,
      resource_name: approval.operation_type,
      business_impact: 'operational',
      risk_level: approval.risk_level || 'low',
      metadata: {
        operation_type: approval.operation_type,
        operation_id: approval.operation_id,
        notes,
      },
    }) as any)

    return NextResponse.json({
      success: true,
      approval: {
        id,
        status: newStatus,
        reviewed_by: `${adminUser.first_name} ${adminUser.last_name}`,
        reviewed_at: new Date().toISOString(),
      },
      message: `Operation ${action === 'approve' ? 'approved' : 'rejected'} successfully`,
    })

  } catch (error: any) {
    console.error('Approval action error:', error)
    return NextResponse.json(
      { error: 'Failed to process approval', details: error.message },
      { status: 500 }
    )
  }
}
