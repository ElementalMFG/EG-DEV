/**
 * Approval API Route for HITL Workflows
 * Allows human reviewers to approve/reject AI recommendations
 *
 * POST /api/ai/approve-recommendation
 */

import { NextRequest, NextResponse } from 'next/server'
import { handleEquipmentRecommendationApproval } from '@/lib/ai/flows/equipment-recommendation-flow'
import { requireAdmin } from '@/lib/auth/auth-helpers'
import { z } from 'zod'

const ApprovalSchema = z.object({
  workflowId: z.string(),
  approved: z.boolean(),
  modifications: z.object({
    recommendations: z.array(z.any()).optional(),
    packageDiscount: z.number().optional(),
    deliveryRecommendations: z.string().optional(),
    setupRequirements: z.string().optional()
  }).optional(),
  reviewerNotes: z.string().optional()
})

export const runtime = 'nodejs'

/**
 * POST /api/ai/approve-recommendation
 * Requires admin authentication
 */
export async function POST(request: NextRequest) {
  try {
    // Require admin role
    await requireAdmin()

    // Parse and validate request
    const body = await request.json()
    const validated = ApprovalSchema.parse(body)

    // Handle approval/rejection
    const result = await handleEquipmentRecommendationApproval(
      validated.workflowId,
      validated.approved,
      validated.modifications
    )

    // Log approval action
    console.log(`Workflow ${validated.workflowId} ${validated.approved ? 'approved' : 'rejected'}`)

    if (validated.reviewerNotes) {
      console.log(`Reviewer notes: ${validated.reviewerNotes}`)
    }

    return NextResponse.json({
      success: true,
      data: result,
      message: validated.approved
        ? 'Recommendation approved successfully'
        : 'Recommendation rejected'
    })

  } catch (error) {
    console.error('Approval API error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: 'Validation error',
          details: error.errors
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
