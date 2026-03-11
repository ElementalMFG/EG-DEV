/**
 * Admin Inventory Adjustment API
 * Allows admins to manually adjust equipment inventory levels
 * with full audit trail
 */

import { createServerClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const adjustmentSchema = z.object({
  equipmentId: z.string().uuid(),
  adjustmentType: z.enum(['add', 'subtract']),
  quantity: z.number().int().positive(),
  reason: z.string().min(1),
  notes: z.string().optional(),
  previousQuantity: z.number().int().nonnegative(),
  newQuantity: z.number().int().nonnegative(),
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
    const { data: adminUser, error: adminError } = await supabase
      .from('admin_users')
      .select('id, role')
      .eq('id', session.user.id)
      .single()

    if (adminError || !adminUser) {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 })
    }

    const body = await request.json()
    const validatedData = adjustmentSchema.parse(body)

    // Verify equipment exists
    const { data: equipment, error: equipmentError } = await (supabase
      .from('equipment')
      .select('id, name, sku, total_quantity, available_quantity')
      .eq('id', validatedData.equipmentId)
      .single() as any)

    if (equipmentError || !equipment) {
      return NextResponse.json({ error: 'Equipment not found' }, { status: 404 })
    }

    // Verify quantity matches
    if (equipment.total_quantity !== validatedData.previousQuantity) {
      return NextResponse.json(
        { error: 'Quantity mismatch - inventory may have changed. Please refresh and try again.' },
        { status: 409 }
      )
    }

    // Calculate available quantity adjustment
    const quantityDiff = validatedData.newQuantity - validatedData.previousQuantity
    const newAvailableQuantity = Math.max(0, equipment.available_quantity + quantityDiff)

    // Update equipment quantity
    const { error: updateError } = await (supabase
      .from('equipment') as any)
      .update({
        total_quantity: validatedData.newQuantity,
        available_quantity: newAvailableQuantity,
        updated_at: new Date().toISOString(),
      })
      .eq('id', validatedData.equipmentId)

    if (updateError) {
      console.error('Failed to update equipment:', updateError)
      return NextResponse.json(
        { error: 'Failed to update inventory' },
        { status: 500 }
      )
    }

    // Create audit log entry
    await (supabase.from('admin_audit_log') as any).insert({
      admin_user_id: session.user.id,
      action_type: 'inventory_adjustment',
      action_description: `Inventory ${validatedData.adjustmentType} for ${equipment.name} (SKU: ${equipment.sku})`,
      resource_type: 'equipment',
      resource_id: validatedData.equipmentId,
      resource_name: equipment.name,
      before_state: {
        total_quantity: validatedData.previousQuantity,
        available_quantity: equipment.available_quantity,
      },
      after_state: {
        total_quantity: validatedData.newQuantity,
        available_quantity: newAvailableQuantity,
      },
      changes_summary: `${validatedData.adjustmentType === 'add' ? '+' : '-'}${validatedData.quantity} units. Reason: ${validatedData.reason}`,
      business_impact: 'inventory_change',
      risk_level: 'medium',
    })

    // Create inventory history record (if table exists)
    // This is optional and won't fail if table doesn't exist
    await (supabase.from('inventory_adjustments') as any).insert({
      equipment_id: validatedData.equipmentId,
      adjustment_type: validatedData.adjustmentType,
      quantity: validatedData.quantity,
      previous_quantity: validatedData.previousQuantity,
      new_quantity: validatedData.newQuantity,
      reason: validatedData.reason,
      notes: validatedData.notes,
      adjusted_by: session.user.id,
      adjusted_at: new Date().toISOString(),
    }).catch((err: any) => {
      // Log but don't fail if inventory_adjustments table doesn't exist yet
      console.log('Inventory history table not available:', err.message)
    })

    return NextResponse.json({
      success: true,
      equipment: {
        id: equipment.id,
        name: equipment.name,
        previous_quantity: validatedData.previousQuantity,
        new_quantity: validatedData.newQuantity,
        available_quantity: newAvailableQuantity,
      },
      message: 'Inventory adjusted successfully',
    })

  } catch (error) {
    console.error('Inventory adjustment error:', error)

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
