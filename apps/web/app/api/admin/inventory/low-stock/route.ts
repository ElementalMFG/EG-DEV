/**
 * Admin Low Stock Alerts API
 * Returns equipment that is below the minimum stock threshold
 */

import { createServerClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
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
      .select('id')
      .eq('id', session.user.id)
      .single()

    if (adminError || !adminUser) {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 })
    }

    // Get equipment with low stock
    // Stock is considered low if:
    // - available_quantity <= minimum_stock_level OR
    // - available_quantity / total_quantity <= 0.4 (40%)
    const { data: equipment, error: equipmentError } = await supabase
      .from('equipment')
      .select(`
        id,
        name,
        sku,
        category_id,
        available_quantity,
        total_quantity,
        minimum_stock_level,
        reorder_point,
        equipment_categories (
          name
        )
      `)
      .or('available_quantity.lte.minimum_stock_level,available_quantity.lte.reorder_point')
      .order('available_quantity', { ascending: true })

    if (equipmentError) {
      console.error('Failed to fetch low stock equipment:', equipmentError)
      return NextResponse.json(
        { error: 'Failed to fetch low stock alerts' },
        { status: 500 }
      )
    }

    // Calculate stock percentage and filter/sort
    const lowStockItems = (equipment || [])
      .map((item: any) => ({
        id: item.id,
        name: item.name,
        sku: item.sku,
        category: item.equipment_categories?.name || 'Uncategorized',
        available_quantity: item.available_quantity || 0,
        total_quantity: item.total_quantity || 0,
        minimum_stock_level: item.minimum_stock_level || 5,
        reorder_point: item.reorder_point || 10,
        stock_percentage: item.total_quantity > 0
          ? Math.round((item.available_quantity / item.total_quantity) * 100)
          : 0,
      }))
      .filter((item: any) => {
        // Include if below minimum OR below 40% of total
        return item.stock_percentage <= 40 ||
          item.available_quantity <= item.minimum_stock_level
      })
      .sort((a: any, b: any) => a.stock_percentage - b.stock_percentage)

    return NextResponse.json({
      success: true,
      count: lowStockItems.length,
      items: lowStockItems,
      summary: {
        critical: lowStockItems.filter((i: any) => i.stock_percentage <= 20).length,
        warning: lowStockItems.filter((i: any) => i.stock_percentage > 20 && i.stock_percentage <= 40).length,
        total: lowStockItems.length,
      },
    })

  } catch (error) {
    console.error('Low stock alerts error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
