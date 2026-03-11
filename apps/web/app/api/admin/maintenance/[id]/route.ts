/**
 * Admin Maintenance Record API
 * Update and manage individual maintenance records
 */

import { createServerClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const updateMaintenanceSchema = z.object({
  status: z.enum(['scheduled', 'in_progress', 'completed', 'cancelled']).optional(),
  completedDate: z.string().datetime().optional(),
  actualCost: z.number().nonnegative().optional(),
  notes: z.string().optional(),
  technician: z.string().optional(),
})

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createServerClient()
    const { id } = await params

    // Check authentication
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check admin status
    const { data: adminUser } = await (supabase
      .from('admin_users')
      .select('id')
      .eq('id', session.user.id)
      .single() as any)

    if (!adminUser) {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 })
    }

    // Fetch maintenance record
    const { data: record, error: fetchError } = await (supabase
      .from('equipment_maintenance')
      .select(`
        *,
        equipment:equipment_id (
          id,
          name,
          sku,
          manufacturer
        )
      `)
      .eq('id', id)
      .single() as any)

    if (fetchError || !record) {
      return NextResponse.json({ error: 'Maintenance record not found' }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      record: {
        id: record.id,
        equipment_id: record.equipment_id,
        equipment_name: record.equipment?.name || 'Unknown',
        equipment_sku: record.equipment?.sku || '',
        equipment_manufacturer: record.equipment?.manufacturer || '',
        maintenance_type: record.maintenance_type,
        status: record.status,
        scheduled_date: record.scheduled_date,
        completed_date: record.completed_date,
        technician: record.technician_name,
        notes: record.notes,
        estimated_cost: record.estimated_cost,
        actual_cost: record.actual_cost,
        priority: record.priority,
        created_at: record.created_at,
        updated_at: record.updated_at,
      },
    })

  } catch (error) {
    console.error('Fetch maintenance record error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createServerClient()
    const { id } = await params

    // Check authentication
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check admin status
    const { data: adminUser } = await (supabase
      .from('admin_users')
      .select('id, first_name, last_name')
      .eq('id', session.user.id)
      .single() as any)

    if (!adminUser) {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 })
    }

    const body = await request.json()
    const validatedData = updateMaintenanceSchema.parse(body)

    // Fetch current record
    const { data: currentRecord, error: fetchError } = await (supabase
      .from('equipment_maintenance')
      .select('*, equipment:equipment_id(name)')
      .eq('id', id)
      .single() as any)

    if (fetchError || !currentRecord) {
      return NextResponse.json({ error: 'Maintenance record not found' }, { status: 404 })
    }

    // Build update object
    const updates: any = {
      updated_at: new Date().toISOString(),
    }

    if (validatedData.status) {
      updates.status = validatedData.status

      // If marking as completed, set completed date if not provided
      if (validatedData.status === 'completed' && !validatedData.completedDate) {
        updates.completed_date = new Date().toISOString()
      }
    }

    if (validatedData.completedDate) {
      updates.completed_date = validatedData.completedDate
    }

    if (validatedData.actualCost !== undefined) {
      updates.actual_cost = validatedData.actualCost
    }

    if (validatedData.notes !== undefined) {
      updates.notes = validatedData.notes
    }

    if (validatedData.technician) {
      updates.technician_name = validatedData.technician
    }

    // Update record
    const { data: updatedRecord, error: updateError } = await (supabase
      .from('equipment_maintenance') as any)
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (updateError) {
      console.error('Failed to update maintenance record:', updateError)
      return NextResponse.json(
        { error: 'Failed to update maintenance record' },
        { status: 500 }
      )
    }

    // Create audit log
    await (supabase.from('admin_audit_log') as any).insert({
      admin_user_id: session.user.id,
      action_type: 'maintenance_updated',
      action_description: `Updated maintenance record for ${currentRecord.equipment?.name}`,
      resource_type: 'equipment_maintenance',
      resource_id: id,
      resource_name: currentRecord.equipment?.name,
      before_state: {
        status: currentRecord.status,
        actual_cost: currentRecord.actual_cost,
      },
      after_state: {
        status: updatedRecord.status,
        actual_cost: updatedRecord.actual_cost,
      },
      business_impact: 'operational',
    })

    return NextResponse.json({
      success: true,
      record: updatedRecord,
      message: 'Maintenance record updated successfully',
    })

  } catch (error) {
    console.error('Update maintenance record error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createServerClient()
    const { id } = await params

    // Check authentication
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check admin status
    const { data: adminUser } = await (supabase
      .from('admin_users')
      .select('id, first_name, last_name')
      .eq('id', session.user.id)
      .single() as any)

    if (!adminUser) {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 })
    }

    // Fetch record before deletion for audit
    const { data: record } = await (supabase
      .from('equipment_maintenance')
      .select('*, equipment:equipment_id(name)')
      .eq('id', id)
      .single() as any)

    // Delete record
    const { error: deleteError } = await (supabase
      .from('equipment_maintenance')
      .delete()
      .eq('id', id) as any)

    if (deleteError) {
      console.error('Failed to delete maintenance record:', deleteError)
      return NextResponse.json(
        { error: 'Failed to delete maintenance record' },
        { status: 500 }
      )
    }

    // Create audit log
    if (record) {
      await (supabase.from('admin_audit_log') as any).insert({
        admin_user_id: session.user.id,
        action_type: 'maintenance_deleted',
        action_description: `Deleted maintenance record for ${record.equipment?.name}`,
        resource_type: 'equipment_maintenance',
        resource_id: id,
        resource_name: record.equipment?.name,
        before_state: {
          status: record.status,
          scheduled_date: record.scheduled_date,
        },
        business_impact: 'operational',
        risk_level: 'medium',
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Maintenance record deleted successfully',
    })

  } catch (error) {
    console.error('Delete maintenance record error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
