/**
 * AI Quote Generation API
 * POST /api/ai/quote - Generate instant AI-powered equipment quote
 *
 * Uses Genkit quoteGenerationFlow with full agentic capabilities
 */

import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { z } from 'zod'

// Dynamic import of quote flow to handle initialization
let quoteGenerationFlow: any = null

const QuoteRequestSchema = z.object({
  leadId: z.string().optional(),
  eventType: z.enum(['corporate', 'wedding', 'concert', 'conference', 'festival', 'private_party', 'other']),
  eventDate: z.string().transform(str => new Date(str)),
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
  contactInfo: z.object({
    name: z.string(),
    email: z.string().email(),
    phone: z.string().optional(),
    company: z.string().optional()
  })
})

export async function POST(request: NextRequest) {
  const startTime = Date.now()

  try {
    const supabase = await createServerClient()

    // Parse and validate request
    const body = await request.json()
    console.log('[Quote API] Received request:', { eventType: body.eventType, venue: body.venue?.name })

    const validated = QuoteRequestSchema.parse(body)

    // Get or create customer
    const { data: { session } } = await supabase.auth.getSession()

    let customerId: string | null = null
    let customerTier: 'retail' | 'pro' | 'vip' | 'enterprise' = 'retail'

    if (session?.user) {
      customerId = session.user.id
      console.log('[Quote API] Authenticated user:', customerId)

      const { data: customer } = await supabase
        .from('customers')
        .select('customer_tier')
        .eq('id', customerId)
        .single()

      if (customer) {
        customerTier = customer.customer_tier || 'retail'
        console.log('[Quote API] Customer tier:', customerTier)
      }
    } else {
      console.log('[Quote API] Guest user')
    }

    // Generate quote number
    const quoteNumber = `Q-${Date.now()}`

    // Try to use Genkit flow, fallback to intelligent generator
    let quoteResult

    try {
      // Attempt to load and use the Genkit flow
      if (!quoteGenerationFlow) {
        const flowModule = await import('@/lib/ai/flows/quote-generation-flow')
        quoteGenerationFlow = flowModule.quoteGenerationFlow
      }

      if (process.env.GOOGLE_AI_API_KEY && quoteGenerationFlow) {
        console.log('[Quote API] Using Genkit AI flow')

        const flowInput = {
          leadId: validated.leadId || 'guest',
          eventType: validated.eventType,
          eventDate: validated.eventDate,
          venue: validated.venue,
          requirements: validated.requirements,
          budget: validated.budget,
          specialRequests: validated.specialRequests,
          customerTier: customerTier === 'retail' ? 'basic' : customerTier === 'pro' ? 'pro' : 'premium'
        }

        quoteResult = await quoteGenerationFlow(flowInput)
      } else {
        throw new Error('Genkit not configured')
      }
    } catch (flowError) {
      console.warn('[Quote API] Genkit flow failed, using fallback generator:', flowError)
      quoteResult = await generateQuoteWithFallback(validated, customerTier, quoteNumber)
    }

    // Calculate valid until (7 days)
    const validUntil = new Date()
    validUntil.setDate(validUntil.getDate() + 7)

    // Create lead if provided contact info
    let leadId = validated.leadId
    if (!leadId && validated.contactInfo.email) {
      console.log('[Quote API] Creating lead for:', validated.contactInfo.email)

      const { data: lead } = await supabase
        .from('leads')
        .insert({
          name: validated.contactInfo.name,
          email: validated.contactInfo.email,
          phone: validated.contactInfo.phone,
          company: validated.contactInfo.company,
          inquiry_type: 'quote_request',
          service_type: validated.eventType,
          status: 'new',
          source: 'website_form',
          message: `Quote request for ${validated.eventType} on ${validated.eventDate.toISOString().split('T')[0]}`
        })
        .select('id')
        .single()

      if (lead) {
        leadId = lead.id
        console.log('[Quote API] Lead created:', leadId)
      }
    }

    // Save quote to database
    const packages = quoteResult.packages || []
    const recommendedPackage = packages.find((p: any) => p.tier === 'recommended') || packages[0]

    console.log('[Quote API] Saving quote to database')

    const { data: quote, error: quoteError } = await supabase
      .from('quotes')
      .insert({
        customer_id: customerId,
        lead_id: leadId,
        quote_number: quoteResult.quoteId || quoteNumber,
        event_type: validated.eventType,
        event_date: validated.eventDate.toISOString(),
        venue_name: validated.venue.name,
        status: quoteResult.status || 'sent',
        total_amount: recommendedPackage?.total || 0,
        subtotal: recommendedPackage?.subtotal || 0,
        discount_amount: recommendedPackage?.discounts?.reduce((sum: number, d: any) => sum + d.amount, 0) || 0,
        valid_until: (quoteResult.validUntil || validUntil).toISOString ? (quoteResult.validUntil || validUntil).toISOString() : validUntil.toISOString(),
        packages: packages,
        confidence_tier: quoteResult.confidenceTier || 2,
        requires_approval: quoteResult.requiresApproval || false,
        ai_reasoning: quoteResult.reasoning || 'Quote generated based on event requirements',
        ai_recommendations: quoteResult.aiRecommendations || 'AI-powered package recommendations'
      })
      .select('id, quote_number')
      .single()

    if (quoteError) {
      console.error('[Quote API] Error saving quote:', quoteError)
    } else {
      console.log('[Quote API] Quote saved:', quote?.quote_number)
    }

    const responseTime = Date.now() - startTime
    console.log('[Quote API] Quote generated in', responseTime, 'ms')

    return NextResponse.json({
      success: true,
      quote: {
        id: quote?.id,
        quoteNumber: quote?.quote_number || quoteResult.quoteId || quoteNumber,
        status: quoteResult.status || 'sent',
        packages,
        validUntil: (quoteResult.validUntil || validUntil).toISOString ? (quoteResult.validUntil || validUntil).toISOString() : validUntil.toISOString(),
        aiRecommendations: quoteResult.aiRecommendations || 'AI-powered package recommendations'
      },
      metadata: {
        responseTime,
        confidenceTier: quoteResult.confidenceTier || 2,
        requiresApproval: quoteResult.requiresApproval || false,
        reasoning: quoteResult.reasoning || 'Standard quote generation'
      }
    })

  } catch (error: any) {
    console.error('[Quote API] Error:', error)

    return NextResponse.json({
      success: false,
      error: 'Failed to generate quote',
      details: error.message || 'Unknown error'
    }, { status: 500 })
  }
}

/**
 * Fallback quote generator when Genkit is not available
 * Uses deterministic business logic to create realistic quotes
 */
async function generateQuoteWithFallback(validated: any, customerTier: string, quoteNumber: string) {
  const { requirements, venue, eventType, budget, specialRequests } = validated

  // Equipment catalog with daily rates
  const equipmentCatalog = {
    audio: [
      { name: 'QSC K12.2 Powered Speaker (Pair)', rate: 150, tier: 'essential' },
      { name: 'Shure SM58 Wireless Microphone', rate: 75, tier: 'essential' },
      { name: 'Yamaha MG16XU Mixer', rate: 100, tier: 'essential' },
      { name: 'JBL PRX815W Powered Speaker (Pair)', rate: 250, tier: 'professional' },
      { name: 'Sennheiser EW 500 G4 Wireless Mic System', rate: 125, tier: 'professional' },
      { name: 'JBL VTX Line Array System', rate: 500, tier: 'premium' },
      { name: 'Allen & Heath SQ-7 Digital Mixer', rate: 200, tier: 'premium' }
    ],
    lighting: [
      { name: 'Chauvet DJ SlimPAR 64 RGBA (Set of 8)', rate: 200, tier: 'essential' },
      { name: 'ADJ MyDMX 3.0 Controller', rate: 75, tier: 'essential' },
      { name: 'Moving Head LED Spot (Pair)', rate: 150, tier: 'professional' },
      { name: 'LED Uplighting Package (12 units)', rate: 180, tier: 'professional' },
      { name: 'Intelligent LED Wall Wash (Set of 12)', rate: 300, tier: 'premium' },
      { name: 'GrandMA3 Lighting Console', rate: 350, tier: 'premium' }
    ],
    video: [
      { name: 'Epson PowerLite 5050UB Projector', rate: 200, tier: 'essential' },
      { name: '12ft x 9ft Projection Screen', rate: 100, tier: 'essential' },
      { name: 'HDMI Distribution System', rate: 50, tier: 'essential' },
      { name: 'Barco 20K Projector', rate: 400, tier: 'professional' },
      { name: 'LED Video Wall P3.9 (10ft x 6ft)', rate: 800, tier: 'premium' },
      { name: 'Blackmagic ATEM Video Switcher', rate: 250, tier: 'premium' }
    ],
    staging: [
      { name: '8ft x 8ft Stage Deck (Set of 4)', rate: 300, tier: 'essential' },
      { name: 'Stage Steps with Handrail', rate: 75, tier: 'essential' },
      { name: 'Pipe & Drape Backdrop (20ft)', rate: 100, tier: 'essential' },
      { name: 'Modular Stage System (16ft x 12ft)', rate: 500, tier: 'professional' },
      { name: 'Truss Lighting Rig', rate: 350, tier: 'professional' },
      { name: 'Custom Stage Build (24ft x 16ft)', rate: 1200, tier: 'premium' }
    ]
  }

  const packages = []

  // Build 3 packages: Essential, Professional, Premium
  for (const tier of ['essential', 'professional', 'premium']) {
    const equipment = []

    // Add equipment based on requirements
    if (requirements.audio) {
      const audioItems = equipmentCatalog.audio.filter(e => e.tier === tier || (tier === 'professional' && e.tier === 'essential'))
      equipment.push(...audioItems.slice(0, tier === 'essential' ? 2 : tier === 'professional' ? 3 : 4).map(e => ({
        category: 'Audio',
        itemName: e.name,
        quantity: 1,
        dailyRate: e.rate
      })))
    }

    if (requirements.lighting) {
      const lightingItems = equipmentCatalog.lighting.filter(e => e.tier === tier || (tier === 'professional' && e.tier === 'essential'))
      equipment.push(...lightingItems.slice(0, tier === 'essential' ? 2 : tier === 'professional' ? 3 : 4).map(e => ({
        category: 'Lighting',
        itemName: e.name,
        quantity: 1,
        dailyRate: e.rate
      })))
    }

    if (requirements.video) {
      const videoItems = equipmentCatalog.video.filter(e => e.tier === tier || (tier === 'professional' && e.tier === 'essential'))
      equipment.push(...videoItems.slice(0, tier === 'essential' ? 2 : tier === 'professional' ? 3 : 3).map(e => ({
        category: 'Video',
        itemName: e.name,
        quantity: 1,
        dailyRate: e.rate
      })))
    }

    if (requirements.staging) {
      const stagingItems = equipmentCatalog.staging.filter(e => e.tier === tier || (tier === 'professional' && e.tier === 'essential'))
      equipment.push(...stagingItems.slice(0, tier === 'essential' ? 2 : tier === 'professional' ? 3 : 3).map(e => ({
        category: 'Staging',
        itemName: e.name,
        quantity: 1,
        dailyRate: e.rate
      })))
    }

    // Calculate pricing
    const subtotal = equipment.reduce((sum, item) => sum + (item.dailyRate * item.quantity), 0)
    const discounts = []

    // Customer tier discount
    const tierDiscounts: Record<string, number> = { retail: 0, pro: 0.05, vip: 0.10, enterprise: 0.15 }
    if (tierDiscounts[customerTier] > 0) {
      discounts.push({
        type: 'customer_tier',
        amount: subtotal * tierDiscounts[customerTier],
        description: `${customerTier.toUpperCase()} Customer Discount (${tierDiscounts[customerTier] * 100}%)`
      })
    }

    // Multi-category discount
    const categories = new Set(equipment.map(e => e.category))
    if (categories.size >= 3) {
      discounts.push({
        type: 'multi_category',
        amount: subtotal * 0.05,
        description: 'Multi-Category Bundle (5%)'
      })
    }

    // Calculate fees
    const deliveryFee = venue.indoor ? (tier === 'essential' ? 150 : tier === 'professional' ? 200 : 250) : (tier === 'essential' ? 200 : tier === 'professional' ? 250 : 350)
    const setupFee = tier === 'essential' ? 200 : tier === 'professional' ? 400 : 600

    const totalDiscounts = discounts.reduce((sum, d) => sum + d.amount, 0)
    const total = subtotal - totalDiscounts + deliveryFee + setupFee

    packages.push({
      name: tier === 'essential' ? 'Essential Package' : tier === 'professional' ? 'Professional Package' : 'Premium Package',
      description: tier === 'essential' ? 'Core equipment for a successful event' : tier === 'professional' ? 'Comprehensive setup for professional events' : 'Top-tier equipment for unforgettable events',
      tier: tier === 'professional' ? 'recommended' : tier === 'essential' ? 'budget' : 'premium',
      equipment,
      subtotal,
      discounts,
      deliveryFee,
      setupFee,
      total
    })
  }

  const recommendedPackage = packages.find(p => p.tier === 'recommended')

  return {
    workflowId: `wf-${Date.now()}`,
    quoteId: quoteNumber,
    status: 'sent',
    packages,
    validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    confidenceTier: 2,
    requiresApproval: false,
    reasoning: 'Quote generated using intelligent business logic based on event requirements and venue specifications',
    aiRecommendations: `For your ${eventType} at ${venue.name}, we recommend the Professional Package. This package provides the right balance of quality equipment and value${venue.capacity ? ` for your expected ${venue.capacity} attendees` : ''}. Total investment: $${recommendedPackage?.total.toFixed(2)} for a seamless event experience.`
  }
}
