/**
 * Equipment API - Get, Update, Delete by ID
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
  ApiError,
} from '@/lib/api/middleware'

const updateEquipmentSchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  manufacturer: z.string().optional(),
  model: z.string().optional(),
  specifications: z.record(z.any()).optional(),
  daily_rate: z.number().positive().optional(),
  weekly_rate: z.number().positive().optional(),
  monthly_rate: z.number().positive().optional(),
  replacement_cost: z.number().positive().optional(),
  condition: z.enum(['excellent', 'good', 'fair', 'poor', 'needs_repair']).optional(),
  status: z.enum(['available', 'rented', 'maintenance', 'retired']).optional(),
  quantity_total: z.number().int().positive().optional(),
  quantity_available: z.number().int().nonnegative().optional(),
  location: z.string().optional(),
  weight_kg: z.number().positive().optional(),
  dimensions: z.string().optional(),
  power_requirements: z.string().optional(),
  requires_certification: z.boolean().optional(),
  featured: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
})

/**
 * GET /api/equipment/[id]
 * Get equipment by ID (public)
 */
export const GET = withErrorHandling(
  async (request: NextRequest, { params }: { params: { id: string } }) => {
    const supabase = createServiceRoleClient()

    const { data: equipment, error } = await (supabase.from('equipment') as any)
      .select(`
        *,
        category:equipment_categories(id, name, slug),
        images:equipment_images(*)
      `)
      .eq('id', params.id)
      .single()

    if (error || !equipment) {
      throw new ApiError('Equipment not found', 404)
    }

    return apiResponse(equipment)
  }
)

/**
 * PATCH /api/equipment/[id]
 * Update equipment by ID (admin only)
 */
export const PATCH = withErrorHandling(
  async (request: NextRequest, { params }: { params: { id: string } }) => {
    await requireAdmin(request)

    const data = await validateRequest(request, updateEquipmentSchema)

    const supabase = createServiceRoleClient()

    const { data: equipment, error } = await (supabase.from('equipment') as any)
      .update(data)
      .eq('id', params.id)
      .select()
      .single()

    if (error) {
      throw new Error(error.message)
    }

    return apiResponse(equipment)
  }
)

/**
 * DELETE /api/equipment/[id]
 * Delete equipment by ID (admin only)
 */
export const DELETE = withErrorHandling(
  async (request: NextRequest, { params }: { params: { id: string } }) => {
    await requireAdmin(request)

    const supabase = createServiceRoleClient()

    // Soft delete by setting status to retired
    const { error } = await (supabase.from('equipment') as any)
      .update({ status: 'retired', updated_at: new Date().toISOString() })
      .eq('id', params.id)

    if (error) {
      throw new Error(error.message)
    }

    return apiResponse({ message: 'Equipment retired successfully' })
  }
)
