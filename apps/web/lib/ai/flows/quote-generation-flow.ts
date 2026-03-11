/**
 * Quote Generation Flow
 * AI-powered quote generation with Gemini 2.0 Flash
 *
 * Features:
 * - Equipment package recommendations
 * - Dynamic pricing with discounts
 * - Alternative package suggestions
 * - Delivery/setup cost estimation
 * - Confidence-based approval for high-value quotes
 */

import { z } from 'zod'

const QuoteInput = z.object({
  leadId: z.string(),
  eventType: z.enum(['corporate', 'wedding', 'concert', 'conference', 'festival', 'private_party', 'other']),
  eventDate: z.date(),
  venue: z.object({
    name: z.string(),
    capacity: z.number().optional(),
    indoor: z.boolean(),
    hasStage: z.boolean().optional()
  }),
  requirements: z.object({
    audio: z.boolean().default(false),
    lighting: z.boolean().default(false),
    video: z.boolean().default(false),
    staging: z.boolean().default(false)
  }),
  budget: z.number().optional(),
  specialRequests: z.string().optional(),
  customerTier: z.enum(['basic', 'pro', 'premium']).default('basic')
})

const QuoteOutput = z.object({
  workflowId: z.string(),
  quoteId: z.string(),
  status: z.enum(['draft', 'sent', 'awaiting_approval']),
  packages: z.array(z.object({
    name: z.string(),
    description: z.string(),
    equipment: z.array(z.object({
      category: z.string(),
      itemName: z.string(),
      quantity: z.number(),
      dailyRate: z.number()
    })),
    subtotal: z.number(),
    discounts: z.array(z.object({
      type: z.string(),
      amount: z.number(),
      description: z.string()
    })),
    deliveryFee: z.number(),
    setupFee: z.number(),
    total: z.number(),
    tier: z.enum(['recommended', 'premium', 'budget'])
  })),
  validUntil: z.date(),
  confidenceTier: z.number(),
  requiresApproval: z.boolean(),
  reasoning: z.string(),
  aiRecommendations: z.string()
})

export type QuoteInputType = z.infer<typeof QuoteInput>
export type QuoteOutputType = z.infer<typeof QuoteOutput>

/**
 * Generate quote using Gemini AI with real-time equipment data
 */
export async function quoteGenerationFlow(input: QuoteInputType): Promise<QuoteOutputType> {
  const workflowId = `quote-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  const quoteId = `Q-${Date.now()}`

  console.log('[Quote Flow] Starting AI quote generation')

  try {
    // Fetch real-time equipment from database
    const { fetchAvailableEquipment, formatEquipmentForAI } = await import('../utils/equipment-fetcher')
    const equipmentCatalog = await fetchAvailableEquipment()

    console.log('[Quote Flow] Equipment catalog loaded:', {
      audio: equipmentCatalog.audio.length,
      lighting: equipmentCatalog.lighting.length,
      video: equipmentCatalog.video.length,
      staging: equipmentCatalog.staging.length,
      total: equipmentCatalog.all.length
    })

    const equipmentList = formatEquipmentForAI(equipmentCatalog)

    // Build AI prompt with real-time equipment
    const analysisPrompt = `You are an expert audio/visual equipment consultant for EG Sound and Lighting.

Event Details:
- Type: ${input.eventType}
- Date: ${input.eventDate.toISOString().split('T')[0]}
- Venue: ${input.venue.name}
- Capacity: ${input.venue.capacity || 'Unknown'}
- Indoor: ${input.venue.indoor ? 'Yes' : 'No'}
- Has Stage: ${input.venue.hasStage ? 'Yes' : 'No'}

Requirements:
- Audio: ${input.requirements.audio ? 'Yes' : 'No'}
- Lighting: ${input.requirements.lighting ? 'Yes' : 'No'}
- Video: ${input.requirements.video ? 'Yes' : 'No'}
- Staging: ${input.requirements.staging ? 'Yes' : 'No'}

${input.budget ? `Budget: $${input.budget}` : 'Budget: Not specified'}
${input.specialRequests ? `Special Requests: ${input.specialRequests}` : ''}

${equipmentList}

Create 3 equipment packages (Budget, Recommended, Premium) with specific equipment from the catalog above.

IMPORTANT: Return ONLY valid JSON with this exact structure (no markdown, no code blocks):
{
  "packages": [
    {
      "tier": "budget",
      "name": "Essential Package",
      "description": "Brief description",
      "equipment": [
        {
          "category": "Audio",
          "itemName": "Exact item name from catalog",
          "quantity": 1,
          "dailyRate": 150
        }
      ],
      "deliveryEstimate": 200,
      "setupEstimate": 300
    },
    {
      "tier": "recommended",
      "name": "Professional Package",
      "description": "Brief description",
      "equipment": [],
      "deliveryEstimate": 250,
      "setupEstimate": 400
    },
    {
      "tier": "premium",
      "name": "Premium Package",
      "description": "Brief description",
      "equipment": [],
      "deliveryEstimate": 350,
      "setupEstimate": 600
    }
  ],
  "recommendations": "Expert advice on which package to choose and why (2-3 sentences)"
}`

    console.log('[Quote Flow] Calling Gemini API')

    // Call Gemini API directly
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=' + process.env.GOOGLE_AI_API_KEY, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: analysisPrompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 3000,
        }
      })
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('[Quote Flow] Gemini API error:', error)
      throw new Error(`Gemini API error: ${response.status}`)
    }

    const result = await response.json()
    console.log('[Quote Flow] Gemini response received')

    const aiText = result.candidates[0]?.content?.parts[0]?.text
    if (!aiText) {
      throw new Error('No response from Gemini')
    }

    // Parse AI response (remove markdown code blocks if present)
    const cleanedText = aiText.replace(/```json\n?|\n?```/g, '').trim()
    const analysis = JSON.parse(cleanedText)

    console.log('[Quote Flow] AI analysis parsed, processing packages')

    // Process packages and apply pricing logic
    const processedPackages = analysis.packages.map((pkg: any) => {
      // Calculate subtotal
      const subtotal = pkg.equipment.reduce((sum: number, item: any) =>
        sum + (item.dailyRate * item.quantity), 0
      )

      // Apply discounts
      const discounts = []

      // Customer tier discount
      if (input.customerTier === 'pro') {
        discounts.push({
          type: 'customer_tier',
          amount: subtotal * 0.05,
          description: 'Pro Customer Discount (5%)'
        })
      } else if (input.customerTier === 'premium') {
        discounts.push({
          type: 'customer_tier',
          amount: subtotal * 0.1,
          description: 'Premium Customer Discount (10%)'
        })
      }

      // Multi-category discount (if using 3+ categories)
      const categories = new Set(pkg.equipment.map((e: any) => e.category))
      if (categories.size >= 3) {
        discounts.push({
          type: 'multi_category',
          amount: subtotal * 0.05,
          description: 'Multi-Category Bundle (5%)'
        })
      }

      // Calculate total discounts
      const totalDiscounts = discounts.reduce((sum, d) => sum + d.amount, 0)

      // Calculate total
      const total = subtotal - totalDiscounts + pkg.deliveryEstimate + pkg.setupEstimate

      return {
        name: pkg.name,
        description: pkg.description,
        equipment: pkg.equipment,
        subtotal,
        discounts,
        deliveryFee: pkg.deliveryEstimate,
        setupFee: pkg.setupEstimate,
        total,
        tier: pkg.tier
      }
    })

    console.log('[Quote Flow] Packages processed, calculating confidence')

    // Determine total value for confidence evaluation
    const recommendedPackage = processedPackages.find((p: any) => p.tier === 'recommended')
    const totalValue = recommendedPackage ? recommendedPackage.total : processedPackages[0].total

    // Simple confidence tier logic
    let confidenceTier = 2
    let requiresApproval = false
    let status: 'draft' | 'sent' | 'awaiting_approval' = 'sent'

    if (totalValue > 10000) {
      confidenceTier = 3
      requiresApproval = true
      status = 'awaiting_approval'
    } else if (totalValue > 5000) {
      confidenceTier = 2
    } else {
      confidenceTier = 1
    }

    // Set valid until date (7 days from now)
    const validUntil = new Date()
    validUntil.setDate(validUntil.getDate() + 7)

    const output: QuoteOutputType = {
      workflowId,
      quoteId,
      status,
      packages: processedPackages,
      validUntil,
      confidenceTier,
      requiresApproval,
      reasoning: `AI-generated quote with ${confidenceTier === 1 ? 'high' : confidenceTier === 2 ? 'medium' : 'low'} confidence based on total value of $${totalValue.toFixed(2)}`,
      aiRecommendations: analysis.recommendations
    }

    console.log('[Quote Flow] Quote generation complete')
    return output

  } catch (error) {
    console.error('[Quote Flow] Error:', error)
    throw error
  }
}
