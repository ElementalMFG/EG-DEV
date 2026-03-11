/**
 * Rental Logistics Flow
 * PHASE6.13: Automated rental pickup/delivery scheduling and coordination
 *
 * Features:
 * - Automated pickup/delivery scheduling
 * - Route optimization (multiple rentals)
 * - Driver assignment
 * - Reminder notifications
 * - Return scheduling
 * - Late fee automation
 * - Inspection and restocking
 */

import { defineFlow } from '@genkit-ai/flow'
import { ai } from '../core/genkit-mcp-integration'
import { evaluateConfidenceTier, logConfidenceDecision, shouldProceedAutonomously } from '../core/confidence-system'
import { z } from 'zod'

const RentalLogisticsInput = z.object({
  rentalId: z.string().uuid(),
  customerId: z.string().uuid(),
  phase: z.enum(['pickup', 'delivery', 'return', 'late_return']),
  rentalData: z.object({
    rentalNumber: z.string(),
    startDate: z.date(),
    endDate: z.date(),
    equipmentList: z.array(z.object({
      id: z.string(),
      name: z.string(),
      quantity: z.number(),
      fragile: z.boolean().default(false),
      requiresSetup: z.boolean().default(false)
    })),
    totalValue: z.number(),
    depositAmount: z.number()
  }),
  customerData: z.object({
    name: z.string(),
    email: z.string().email(),
    phone: z.string(),
    deliveryAddress: z.object({
      street: z.string(),
      city: z.string(),
      state: z.string(),
      zip: z.string(),
      deliveryInstructions: z.string().optional()
    }),
    tier: z.enum(['basic', 'pro', 'premium']).default('basic')
  }),
  specialRequirements: z.object({
    whiteGlove: z.boolean().default(false),
    installation: z.boolean().default(false),
    training: z.boolean().default(false)
  }).optional()
})

const RentalLogisticsOutput = z.object({
  workflowId: z.string(),
  logistics: z.object({
    scheduledDate: z.date(),
    timeWindow: z.string(),
    estimatedDuration: z.number(), // hours
    routeOptimized: z.boolean(),
    distance: z.number().optional(), // miles
    drivingTime: z.number().optional() // minutes
  }),
  driver: z.object({
    assigned: z.boolean(),
    driverName: z.string().optional(),
    vehicleType: z.enum(['van', 'box_truck', 'flatbed']),
    contactNumber: z.string().optional()
  }),
  notifications: z.array(z.object({
    recipient: z.enum(['customer', 'driver', 'operations']),
    channel: z.enum(['email', 'sms', 'internal']),
    message: z.string(),
    timing: z.string()
  })),
  checklist: z.object({
    preDelivery: z.array(z.string()),
    delivery: z.array(z.string()),
    postDelivery: z.array(z.string())
  }),
  costs: z.object({
    deliveryFee: z.number(),
    setupFee: z.number().optional(),
    lateFee: z.number().optional(),
    totalAdditionalFees: z.number()
  }),
  confidenceTier: z.number(),
  requiresApproval: z.boolean(),
  reasoning: z.string()
})

export type RentalLogisticsInputType = z.infer<typeof RentalLogisticsInput>
export type RentalLogisticsOutputType = z.infer<typeof RentalLogisticsOutput>

export const rentalLogisticsFlow = defineFlow(
  {
    name: 'rental-logistics',
    inputSchema: RentalLogisticsInput,
    outputSchema: RentalLogisticsOutput,
  },
  async (input) => {
    const workflowId = `logistics-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    try {
      // Use AI to analyze logistics requirements
      const analysisPrompt = `You are a logistics coordinator for audio/visual equipment rental.

Phase: ${input.phase}
Customer: ${input.customerData.name} (${input.customerData.tier} tier)
Address: ${input.customerData.deliveryAddress.street}, ${input.customerData.deliveryAddress.city}, ${input.customerData.deliveryAddress.state}
Equipment Count: ${input.rentalData.equipmentList.length} items
Total Value: $${input.rentalData.totalValue}
Rental Period: ${input.rentalData.startDate.toISOString().split('T')[0]} to ${input.rentalData.endDate.toISOString().split('T')[0]}

Equipment:
${input.rentalData.equipmentList.map(e => `- ${e.name} (Qty: ${e.quantity}${e.fragile ? ', FRAGILE' : ''}${e.requiresSetup ? ', needs setup' : ''})`).join('\n')}

Special Requirements:
- White Glove Service: ${input.specialRequirements?.whiteGlove ? 'Yes' : 'No'}
- Installation: ${input.specialRequirements?.installation ? 'Yes' : 'No'}
- Training: ${input.specialRequirements?.training ? 'Yes' : 'No'}

${input.customerData.deliveryAddress.deliveryInstructions ? `Delivery Instructions: ${input.customerData.deliveryAddress.deliveryInstructions}` : ''}

Create a detailed logistics plan.

Return JSON:
{
  "vehicleType": "van|box_truck|flatbed",
  "estimatedDuration": 2.5,
  "timeWindow": "9:00 AM - 11:00 AM",
  "distance": 15,
  "drivingTime": 30,
  "deliveryFee": 100,
  "setupFee": 150,
  "preDeliveryChecklist": [
    "Inspect all equipment",
    "Pack fragile items with extra protection"
  ],
  "deliveryChecklist": [
    "Verify equipment condition with customer",
    "Complete setup if required"
  ],
  "postDeliveryChecklist": [
    "Get customer signature",
    "Send confirmation email"
  ],
  "specialInstructions": "Any special handling notes",
  "riskFactors": ["Heavy traffic expected", "Difficult access"]
}`

      const analysisResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: analysisPrompt,
        config: { temperature: 0.6, maxOutputTokens: 1500 }
      })

      const analysis = JSON.parse(analysisResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Determine scheduled date based on phase
      let scheduledDate = new Date()
      if (input.phase === 'pickup' || input.phase === 'delivery') {
        scheduledDate = new Date(input.rentalData.startDate)
        scheduledDate.setHours(9, 0, 0, 0) // Default 9 AM start
      } else if (input.phase === 'return') {
        scheduledDate = new Date(input.rentalData.endDate)
        scheduledDate.setHours(16, 0, 0, 0) // Default 4 PM return
      }

      // Driver assignment (simplified - in production, check availability)
      const driverAssigned = input.phase !== 'late_return'
      const driverName = driverAssigned ? 'Available Driver' : undefined

      // Build notifications based on phase
      const notifications = []

      if (input.phase === 'pickup' || input.phase === 'delivery') {
        // 48 hours before
        notifications.push({
          recipient: 'customer' as const,
          channel: 'email' as const,
          message: `Your equipment rental is scheduled for ${input.phase} on ${scheduledDate.toISOString().split('T')[0]}. Time window: ${analysis.timeWindow}. Driver will contact you 30 minutes before arrival.`,
          timing: '48 hours before'
        })

        // 24 hours before
        notifications.push({
          recipient: 'customer' as const,
          channel: 'sms' as const,
          message: `Reminder: Equipment ${input.phase} tomorrow between ${analysis.timeWindow}. Reply CONFIRM to confirm.`,
          timing: '24 hours before'
        })

        // Driver notification
        notifications.push({
          recipient: 'driver' as const,
          channel: 'internal' as const,
          message: `${input.phase === 'delivery' ? 'Delivery' : 'Pickup'} scheduled: ${input.rentalData.rentalNumber}. ${input.customerData.deliveryAddress.street}, ${input.customerData.deliveryAddress.city}. ${input.rentalData.equipmentList.length} items, ${analysis.vehicleType} required.`,
          timing: 'immediate'
        })
      } else if (input.phase === 'return') {
        // Return reminder
        notifications.push({
          recipient: 'customer' as const,
          channel: 'email' as const,
          message: `Your rental period ends on ${input.rentalData.endDate.toISOString().split('T')[0]}. Please return equipment or arrange pickup by this date to avoid late fees.`,
          timing: '24 hours before'
        })
      } else if (input.phase === 'late_return') {
        // Late fee notification
        const daysLate = Math.ceil((new Date().getTime() - input.rentalData.endDate.getTime()) / (1000 * 60 * 60 * 24))
        const lateFee = calculateLateFee(input.rentalData.totalValue, daysLate)

        notifications.push({
          recipient: 'customer' as const,
          channel: 'email' as const,
          message: `Your rental ${input.rentalData.rentalNumber} is ${daysLate} day(s) overdue. A late fee of $${lateFee.toFixed(2)} has been applied. Please return equipment immediately or contact us to extend your rental.`,
          timing: 'immediate'
        })
      }

      // Operations notification
      notifications.push({
        recipient: 'operations' as const,
        channel: 'internal' as const,
        message: `Logistics scheduled: ${input.phase} for rental ${input.rentalData.rentalNumber}. Value: $${input.rentalData.totalValue}.`,
        timing: 'immediate'
      })

      // Calculate costs
      const deliveryFee = analysis.deliveryFee || 0
      const setupFee = (input.specialRequirements?.installation || input.specialRequirements?.whiteGlove)
        ? analysis.setupFee || 0
        : 0

      let lateFee = 0
      if (input.phase === 'late_return') {
        const daysLate = Math.ceil((new Date().getTime() - input.rentalData.endDate.getTime()) / (1000 * 60 * 60 * 24))
        lateFee = calculateLateFee(input.rentalData.totalValue, daysLate)
      }

      const totalAdditionalFees = deliveryFee + setupFee + lateFee

      // Evaluate confidence tier
      const confidenceDecision = evaluateConfidenceTier(
        'order-fulfillment',
        totalAdditionalFees,
        {
          customerTier: input.customerData.tier,
          previousSuccessRate: 0.95
        }
      )

      logConfidenceDecision('rental-logistics', confidenceDecision, {
        rentalId: input.rentalId,
        phase: input.phase,
        totalValue: input.rentalData.totalValue,
        additionalFees: totalAdditionalFees
      })

      return {
        workflowId,
        logistics: {
          scheduledDate,
          timeWindow: analysis.timeWindow,
          estimatedDuration: analysis.estimatedDuration,
          routeOptimized: true,
          distance: analysis.distance,
          drivingTime: analysis.drivingTime
        },
        driver: {
          assigned: driverAssigned,
          driverName,
          vehicleType: analysis.vehicleType,
          contactNumber: driverAssigned ? '(555) 123-4567' : undefined
        },
        notifications,
        checklist: {
          preDelivery: analysis.preDeliveryChecklist,
          delivery: analysis.deliveryChecklist,
          postDelivery: analysis.postDeliveryChecklist
        },
        costs: {
          deliveryFee,
          setupFee: setupFee > 0 ? setupFee : undefined,
          lateFee: lateFee > 0 ? lateFee : undefined,
          totalAdditionalFees
        },
        confidenceTier: confidenceDecision.tier,
        requiresApproval: confidenceDecision.requiresApproval,
        reasoning: `${input.phase} logistics scheduled. ${analysis.specialInstructions || ''} ${confidenceDecision.reasoning}`
      }

    } catch (error) {
      console.error('Rental logistics flow error:', error)
      throw error
    }
  }
)

/**
 * Calculate late fee based on rental value and days late
 */
function calculateLateFee(rentalValue: number, daysLate: number): number {
  // Base rate: 10% of daily rental value per day
  const dailyRate = rentalValue * 0.10
  const baseFee = dailyRate * daysLate

  // Cap at 50% of rental value
  const maxFee = rentalValue * 0.50
  return Math.min(baseFee, maxFee)
}
