/**
 * Equipment API - List and Create
 * Story 1.6 - API Foundation
 */

import { NextRequest } from 'next/server'
import { z } from 'zod'
import { createServiceRoleClient } from '@/lib/supabase/server'
import {
  apiResponse,
  requireAdmin,
  validateRequest,
  withErrorHandling,
} from '@/lib/api/middleware'

const createEquipmentSchema = z.object({
  name: z.string().min(1),
  sku: z.string().min(1),
  category_id: z.string().uuid().optional(),
  description: z.string().optional(),
  manufacturer: z.string().optional(),
  model: z.string().optional(),
  specifications: z.record(z.any()).optional(),
  daily_rate: z.number().positive(),
  weekly_rate: z.number().positive().optional(),
  monthly_rate: z.number().positive().optional(),
  replacement_cost: z.number().positive().optional(),
  purchase_price: z.number().positive().optional(),
  condition: z.enum(['excellent', 'good', 'fair', 'poor', 'needs_repair']).default('good'),
  status: z.enum(['available', 'rented', 'maintenance', 'retired']).default('available'),
  quantity_total: z.number().int().positive().default(1),
  quantity_available: z.number().int().nonnegative().optional(),
  location: z.string().optional(),
  weight_kg: z.number().positive().optional(),
  dimensions: z.string().optional(),
  power_requirements: z.string().optional(),
  requires_certification: z.boolean().default(false),
  featured: z.boolean().default(false),
  tags: z.array(z.string()).optional(),
})

/**
 * GET /api/equipment
 * List all equipment (public with filters)
 */
export const GET = withErrorHandling(async (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  const search = searchParams.get('search') || ''
  const category = searchParams.get('category') || ''
  const status = searchParams.get('status') || ''
  const featured = searchParams.get('featured') === 'true'
  const available = searchParams.get('available') === 'true'

  const offset = (page - 1) * limit

  const supabase = createServiceRoleClient()
  let query = supabase
    .from('equipment')
    .select(`
      *,
      category:equipment_categories(id, name, slug)
    `, { count: 'exact' })

  // Apply filters
  if (search) {
    query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%,sku.ilike.%${search}%,manufacturer.ilike.%${search}%`)
  }

  if (category) {
    query = query.eq('category_id', category)
  }

  if (status) {
    query = query.eq('status', status)
  }

  if (featured) {
    query = query.eq('featured', true)
  }

  if (available) {
    query = query.eq('status', 'available').gt('quantity_available', 0)
  }

  const { data, error, count } = await (query as any)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    throw new Error(error.message)
  }

  return apiResponse({
    equipment: data,
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit),
    },
  })
})

/**
 * POST /api/equipment
 * Create new equipment (admin only)
 */
export const POST = withErrorHandling(async (request: NextRequest) => {
  await requireAdmin(request)

  const data = await validateRequest(request, createEquipmentSchema)

  const supabase = createServiceRoleClient()

  // Check if SKU already exists
  const { data: existing } = await (supabase.from('equipment') as any)
    .select('id')
    .eq('sku', data.sku)
    .single()

  if (existing) {
    throw new Error('Equipment with this SKU already exists')
  }

  // Set quantity_available to quantity_total if not specified
  const equipmentData = {
    ...data,
    quantity_available: data.quantity_available ?? data.quantity_total,
  }

  const { data: equipment, error } = await (supabase.from('equipment') as any)
    .insert(equipmentData)
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return apiResponse(equipment, 201)
})
