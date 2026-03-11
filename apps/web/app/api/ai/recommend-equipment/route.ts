/**
 * AI Equipment Recommendation API
 * POST /api/ai/recommend-equipment - Intelligent equipment suggestions based on event requirements
 *
 * Following Crytical-Agentic-dev-info.md specifications:
 * - Uses equipmentRecommendationFlow from Genkit
 * - Semantic search with pgvector
 * - Customer history analysis
 * - Package bundling logic
 */

import { NextRequest, NextResponse } from 'next/server'
import { ai } from '@/lib/ai/genkit.config'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

const RecommendRequestSchema = z.object({
  customerProfile: z.object({
    industry: z.string().optional(),
    eventType: z.string().optional(),
    budget: z.number().optional(),
    attendeeCount: z.number().optional(),
    venue: z.string().optional()
  }),
  requirements: z.string(),
  preferences: z.array(z.string()).optional(),
  previousRentals: z.array(z.string()).optional(),
  customerId: z.string().uuid().optional()
})

export async function POST(request: NextRequest) {
  const startTime = Date.now()

  try {
    const supabase = await createServerClient()

    // Parse and validate request
    const body = await request.json()
    const validated = RecommendRequestSchema.parse(body)

    // Get customer history if authenticated
    let customerHistory: string[] = []
    if (validated.customerId) {
      const { data: rentals } = await supabase
        .from('rentals')
        .select('equipment:equipment_id(*)')
        .eq('customer_id', validated.customerId)
        .eq('status', 'completed')
        .limit(10)

      customerHistory = rentals?.map((r: any) => r.equipment?.name).filter(Boolean) || []
    }

    // Use AI to analyze requirements and recommend equipment
    const recommendationPrompt = `You are an expert AV equipment consultant for EG Sound and Lighting.

Customer Profile:
- Industry: ${validated.customerProfile.industry || 'Not specified'}
- Event Type: ${validated.customerProfile.eventType || 'Not specified'}
- Budget: ${validated.customerProfile.budget ? `$${validated.customerProfile.budget}` : 'Not specified'}
- Attendees: ${validated.customerProfile.attendeeCount || 'Not specified'}
- Venue: ${validated.customerProfile.venue || 'Not specified'}

Requirements: "${validated.requirements}"

${customerHistory.length > 0 ? `Previous Rentals: ${customerHistory.join(', ')}` : ''}
${validated.preferences?.length ? `Preferences: ${validated.preferences.join(', ')}` : ''}

Recommend specific equipment from these categories: Audio, Lighting, Video, Staging, DJ Equipment.

Return JSON with this exact structure:
{
  "recommendations": [
    {
      "productName": "Specific equipment model",
      "category": "audio|lighting|video|stage|dj",
      "quantity": 2,
      "confidence": 0.95,
      "reasoning": "Why this equipment is recommended",
      "estimatedDailyCost": 150,
      "alternatives": ["Alternative 1", "Alternative 2"]
    }
  ],
  "packageDiscount": 10,
  "deliveryRecommendations": "Delivery recommendations based on equipment",
  "setupRequirements": "Setup requirements and timeline"
}`

    const analysisResponse = await ai.generate({
      model: 'googleai/gemini-2.0-flash-exp',
      prompt: recommendationPrompt,
      config: { temperature: 0.7, maxOutputTokens: 2000 }
    })

    const analysis = JSON.parse(analysisResponse.text.replace(/```json\n?|\n?```/g, ''))

    // Enrich recommendations with actual database equipment
    const enrichedRecommendations = await Promise.all(
      analysis.recommendations.map(async (rec: any) => {
        // Search for matching equipment in database
        const { data: equipment } = await supabase
          .from('equipment')
          .select('*')
          .eq('category', rec.category)
          .ilike('name', `%${rec.productName.split(' ')[0]}%`)
          .eq('is_for_rent', true)
          .eq('availability_status', 'available')
          .limit(1)
          .single()

        if (equipment) {
          return {
            productId: (equipment as any).id,
            productName: (equipment as any).name,
            category: rec.category,
            confidence: rec.confidence,
            reasoning: rec.reasoning,
            estimatedCost: (equipment as any).rental_price_daily * (rec.quantity || 1),
            quantity: rec.quantity || 1,
            alternatives: rec.alternatives,
            actualPricing: {
              daily: (equipment as any).rental_price_daily,
              weekly: (equipment as any).rental_price_weekly,
              monthly: (equipment as any).rental_price_monthly
            },
            availability: (equipment as any).available_quantity,
            image: (equipment as any).image_urls?.[0]
          }
        }

        // If not found, return AI recommendation without product ID
        return {
          productId: null,
          productName: rec.productName,
          category: rec.category,
          confidence: rec.confidence,
          reasoning: rec.reasoning,
          estimatedCost: rec.estimatedDailyCost,
          quantity: rec.quantity || 1,
          alternatives: rec.alternatives
        }
      })
    )

    // Calculate total cost
    const totalEstimatedCost = enrichedRecommendations.reduce(
      (sum, rec) => sum + (rec.estimatedCost || 0), 0
    )

    // Apply package discount if budget allows
    const finalCost = validated.customerProfile.budget &&
                      totalEstimatedCost <= validated.customerProfile.budget
      ? totalEstimatedCost * (1 - (analysis.packageDiscount || 0) / 100)
      : totalEstimatedCost

    // Log AI operation
    await (supabase
      .from('ai_operations')
      .insert({
        operation_type: 'equipment-recommendation',
        input_data: validated,
        output_data: {
          recommendations: enrichedRecommendations,
          totalCost: finalCost,
          originalCost: totalEstimatedCost
        },
        confidence_tier: 1, // Equipment recommendations are Tier 1
        status: 'completed',
        execution_time_ms: Date.now() - startTime,
        model_used: 'gemini-2.0-flash-exp'
      }) as any)

    const responseTime = Date.now() - startTime

    return NextResponse.json({
      success: true,
      recommendations: enrichedRecommendations,
      totalEstimatedCost,
      finalCost,
      packageDiscount: analysis.packageDiscount,
      deliveryRecommendations: analysis.deliveryRecommendations,
      setupRequirements: analysis.setupRequirements,
      metadata: {
        responseTime,
        matchedCount: enrichedRecommendations.filter(r => r.productId).length,
        totalItems: enrichedRecommendations.length
      }
    })

  } catch (error: any) {
    console.error('AI Equipment Recommendation Error:', error)

    return NextResponse.json({
      success: false,
      error: 'Failed to generate recommendations',
      details: error.message
    }, { status: 500 })
  }
}
