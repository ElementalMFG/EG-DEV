/**
 * Admin Maintenance Schedule API
 * Create, read, and manage equipment maintenance schedules
 */

import { createServerClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const scheduleMaintenanceSchema = z.object({
  equipmentId: z.string().uuid(),
  maintenanceType: z.enum(['routine', 'repair', 'inspection', 'calibration']),
  scheduledDate: z.string().datetime(),
  technician: z.string().min(1),
  notes: z.string().optional(),
  estimatedCost: z.number().nonnegative().optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
})

export async function POST(request: Request) {
  try {
    const supabase = await createServerClient()

    // Check authentication
    const { data: { session }, error: authError } = await supabase.auth.getSession()
    if (authError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check admin status
    const { data: adminUser, error: adminError } = await (supabase
      .from('admin_users')
      .select('id, first_name, last_name')
      .eq('id', session.user.id)
      .single() as any)

    if (adminError || !adminUser) {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 })
    }

    const body = await request.json()
    const validatedData = scheduleMaintenanceSchema.parse(body)

    // Verify equipment exists
    const { data: equipment, error: equipmentError } = await (supabase
      .from('equipment')
      .select('id, name, sku')
      .eq('id', validatedData.equipmentId)
      .single() as any)

    if (equipmentError || !equipment) {
      return NextResponse.json({ error: 'Equipment not found' }, { status: 404 })
    }

    // Create maintenance record
    const maintenanceRecord = {
      equipment_id: validatedData.equipmentId,
      maintenance_type: validatedData.maintenanceType,
      status: 'scheduled',
      scheduled_date: validatedData.scheduledDate,
      technician_name: validatedData.technician,
      notes: validatedData.notes,
      estimated_cost: validatedData.estimatedCost,
      priority: validatedData.priority || 'medium',
      scheduled_by: session.user.id,
      created_at: new Date().toISOString(),
    }

    const { data: maintenance, error: insertError } = await (supabase
      .from('equipment_maintenance') as any)
      .insert(maintenanceRecord)
      .select()
      .single()

    if (insertError) {
      console.error('Failed to create maintenance record:', insertError)
      return NextResponse.json(
        { error: 'Failed to schedule maintenance' },
        { status: 500 }
      )
    }

    // Create audit log
    await (supabase.from('admin_audit_log') as any).insert({
      admin_user_id: session.user.id,
      action_type: 'maintenance_scheduled',
      action_description: `Scheduled ${validatedData.maintenanceType} for ${equipment.name} on ${new Date(validatedData.scheduledDate).toLocaleDateString()}`,
      resource_type: 'equipment_maintenance',
      resource_id: maintenance.id,
      resource_name: equipment.name,
      business_impact: 'operational',
      risk_level: validatedData.priority === 'critical' ? 'high' : 'low',
    })

    return NextResponse.json({
      success: true,
      maintenance: {
        id: maintenance.id,
        equipment_name: equipment.name,
        equipment_sku: equipment.sku,
        maintenance_type: maintenance.maintenance_type,
        scheduled_date: maintenance.scheduled_date,
        technician: maintenance.technician_name,
        status: maintenance.status,
      },
      message: 'Maintenance scheduled successfully',
    })

  } catch (error) {
    console.error('Schedule maintenance error:', error)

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

export async function GET(request: Request) {
  try {
    const supabase = await createServerClient()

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

    // Parse query parameters
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const equipmentId = searchParams.get('equipmentId')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')

    // Build query
    let query = supabase
      .from('equipment_maintenance')
      .select(`
        *,
        equipment:equipment_id (
          id,
          name,
          sku,
          category_id
        )
      `)

    if (status) {
      query = query.eq('status', status)
    }

    if (equipmentId) {
      query = query.eq('equipment_id', equipmentId)
    }

    if (dateFrom) {
      query = query.gte('scheduled_date', dateFrom)
    }

    if (dateTo) {
      query = query.lte('scheduled_date', dateTo)
    }

    const { data: records, error: fetchError } = await (query
      .order('scheduled_date', { ascending: true }) as any)

    if (fetchError) {
      console.error('Failed to fetch maintenance records:', fetchError)
      return NextResponse.json(
        { error: 'Failed to fetch maintenance records' },
        { status: 500 }
      )
    }

    // Format response
    const formattedRecords = (records || []).map((record: any) => ({
      id: record.id,
      equipment_id: record.equipment_id,
      equipment_name: record.equipment?.name || 'Unknown',
      equipment_sku: record.equipment?.sku || '',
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
    }))

    // Calculate summary stats
    const summary = {
      total: formattedRecords.length,
      scheduled: formattedRecords.filter((r: any) => r.status === 'scheduled').length,
      in_progress: formattedRecords.filter((r: any) => r.status === 'in_progress').length,
      completed: formattedRecords.filter((r: any) => r.status === 'completed').length,
      cancelled: formattedRecords.filter((r: any) => r.status === 'cancelled').length,
      total_estimated_cost: formattedRecords
        .reduce((sum: number, r: any) => sum + (r.estimated_cost || 0), 0),
      total_actual_cost: formattedRecords
        .filter((r: any) => r.status === 'completed')
        .reduce((sum: number, r: any) => sum + (r.actual_cost || 0), 0),
    }

    return NextResponse.json({
      success: true,
      records: formattedRecords,
      summary,
      count: formattedRecords.length,
    })

  } catch (error) {
    console.error('Fetch maintenance records error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
