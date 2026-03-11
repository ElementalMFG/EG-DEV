/**
 * Maintenance Scheduling Flow
 * PHASE6.11: Predictive maintenance scheduling to prevent downtime
 *
 * Features:
 * - Equipment usage tracking
 * - Predictive maintenance triggers
 * - Optimal scheduling (low-demand periods)
 * - Work order generation
 * - Technician assignment
 * - Automated notifications
 */

import { defineFlow } from '@genkit-ai/flow'
import { ai } from '../core/genkit-mcp-integration'
import { evaluateConfidenceTier, logConfidenceDecision, shouldProceedAutonomously } from '../core/confidence-system'
import { z } from 'zod'

const MaintenanceSchedulingInput = z.object({
  equipmentId: z.string().uuid(),
  equipmentData: z.object({
    name: z.string(),
    category: z.enum(['audio', 'lighting', 'video', 'stage', 'dj']),
    purchaseDate: z.date(),
    lastMaintenanceDate: z.date().optional(),
    totalUsageHours: z.number().default(0),
    rentalCount: z.number().default(0),
    condition: z.enum(['excellent', 'good', 'fair', 'poor']),
    replacementCost: z.number()
  }),
  trigger: z.enum([
    'usage_threshold',
    'time_based',
    'condition_degradation',
    'manufacturer_recommendation',
    'post_rental_inspection',
    'scheduled_routine'
  ]),
  upcomingRentals: z.array(z.object({
    startDate: z.date(),
    endDate: z.date(),
    value: z.number()
  })).optional()
})

const MaintenanceSchedulingOutput = z.object({
  workflowId: z.string(),
  maintenanceSchedule: z.object({
    scheduledDate: z.date(),
    scheduledTimeWindow: z.string(),
    estimatedDuration: z.number(), // hours
    priority: z.enum(['critical', 'high', 'medium', 'low']),
    maintenanceType: z.enum(['routine', 'preventive', 'corrective', 'emergency']),
    taskList: z.array(z.string()),
    estimatedCost: z.number(),
    partsNeeded: z.array(z.object({
      partName: z.string(),
      quantity: z.number(),
      estimatedCost: z.number()
    })).optional()
  }),
  workOrder: z.object({
    workOrderNumber: z.string(),
    assignedTechnician: z.string().optional(),
    instructions: z.string(),
    safetyNotes: z.string().optional(),
    checklistItems: z.array(z.string())
  }),
  notifications: z.array(z.object({
    recipient: z.enum(['technician', 'manager', 'customer']),
    channel: z.enum(['email', 'sms', 'internal']),
    message: z.string(),
    timing: z.string()
  })),
  equipmentStatus: z.enum(['available', 'maintenance', 'out_of_service']),
  confidenceTier: z.number(),
  requiresApproval: z.boolean(),
  reasoning: z.string()
})

export type MaintenanceSchedulingInputType = z.infer<typeof MaintenanceSchedulingInput>
export type MaintenanceSchedulingOutputType = z.infer<typeof MaintenanceSchedulingOutput>

export const maintenanceSchedulingFlow = defineFlow(
  {
    name: 'maintenance-scheduling',
    inputSchema: MaintenanceSchedulingInput,
    outputSchema: MaintenanceSchedulingOutput,
  },
  async (input) => {
    const workflowId = `maint-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    try {
      // Calculate equipment age and usage metrics
      const now = new Date()
      const equipmentAgeMonths = Math.floor((now.getTime() - input.equipmentData.purchaseDate.getTime()) / (1000 * 60 * 60 * 24 * 30))
      const monthsSinceLastMaintenance = input.equipmentData.lastMaintenanceDate
        ? Math.floor((now.getTime() - input.equipmentData.lastMaintenanceDate.getTime()) / (1000 * 60 * 60 * 24 * 30))
        : equipmentAgeMonths

      // Use AI to analyze maintenance needs
      const analysisPrompt = `You are a technical maintenance expert for professional audio/visual equipment.

Equipment: ${input.equipmentData.name}
Category: ${input.equipmentData.category}
Age: ${equipmentAgeMonths} months
Condition: ${input.equipmentData.condition}
Total Usage: ${input.equipmentData.totalUsageHours} hours
Rental Count: ${input.equipmentData.rentalCount} times
Last Maintenance: ${monthsSinceLastMaintenance} months ago
Trigger: ${input.trigger}

Analyze maintenance requirements and create detailed work order.

Return JSON:
{
  "priority": "critical|high|medium|low",
  "maintenanceType": "routine|preventive|corrective|emergency",
  "urgency": "immediate|within_week|within_month|routine",
  "taskList": [
    "Inspect all connections and cables",
    "Test functionality",
    "Clean components"
  ],
  "estimatedDuration": 2.5,
  "estimatedCost": 150,
  "partsNeeded": [
    {"partName": "Part name", "quantity": 1, "estimatedCost": 25}
  ],
  "safetyNotes": "Important safety considerations",
  "checklistItems": [
    "Item 1 to verify",
    "Item 2 to verify"
  ],
  "recommendations": "Additional recommendations"
}`

      const analysisResponse = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: analysisPrompt,
        config: { temperature: 0.5, maxOutputTokens: 1500 }
      })

      const analysis = JSON.parse(analysisResponse.text.replace(/```json\n?|\n?```/g, ''))

      // Find optimal maintenance window (avoid upcoming rentals)
      let scheduledDate = new Date()
      let daysToAdd = 1

      // If urgent, schedule ASAP
      if (analysis.urgency === 'immediate') {
        daysToAdd = 0
      } else if (analysis.urgency === 'within_week') {
        daysToAdd = findNextAvailableWindow(input.upcomingRentals || [], 7)
      } else if (analysis.urgency === 'within_month') {
        daysToAdd = findNextAvailableWindow(input.upcomingRentals || [], 30)
      } else {
        daysToAdd = findNextAvailableWindow(input.upcomingRentals || [], 60)
      }

      scheduledDate.setDate(scheduledDate.getDate() + daysToAdd)

      // Determine time window based on category
      const timeWindow = input.equipmentData.category === 'audio' || input.equipmentData.category === 'lighting'
        ? '9:00 AM - 12:00 PM' // Morning for common equipment
        : '2:00 PM - 5:00 PM' // Afternoon for specialized

      // Generate work order number
      const workOrderNumber = `WO-${Date.now().toString().slice(-6)}`

      // Determine technician assignment (simplified - in production, check availability)
      const assignedTechnician = input.equipmentData.category === 'audio'
        ? 'Audio Technician'
        : input.equipmentData.category === 'lighting'
        ? 'Lighting Technician'
        : 'General Technician'

      // Build work order instructions
      const instructions = `Equipment Maintenance Work Order

Equipment: ${input.equipmentData.name}
Work Order: ${workOrderNumber}
Scheduled: ${scheduledDate.toISOString().split('T')[0]} ${timeWindow}

Priority: ${analysis.priority.toUpperCase()}
Type: ${analysis.maintenanceType}
Estimated Duration: ${analysis.estimatedDuration} hours

Tasks:
${analysis.taskList.map((task: string, i: number) => `${i + 1}. ${task}`).join('\n')}

${analysis.safetyNotes ? `\nSafety Notes:\n${analysis.safetyNotes}` : ''}

${analysis.partsNeeded?.length > 0 ? `\nParts Required:\n${analysis.partsNeeded.map((p: any) => `- ${p.partName} (Qty: ${p.quantity})`).join('\n')}` : ''}

${analysis.recommendations ? `\nRecommendations:\n${analysis.recommendations}` : ''}`

      // Create notifications
      const notifications = [
        {
          recipient: 'technician' as const,
          channel: 'email' as const,
          message: `New maintenance work order assigned: ${workOrderNumber} for ${input.equipmentData.name}. Scheduled for ${scheduledDate.toISOString().split('T')[0]}.`,
          timing: 'immediate'
        },
        {
          recipient: 'manager' as const,
          channel: 'internal' as const,
          message: `Maintenance scheduled for ${input.equipmentData.name}. Priority: ${analysis.priority}. Cost estimate: $${analysis.estimatedCost}.`,
          timing: 'immediate'
        }
      ]

      // Add reminder notification 24 hours before
      notifications.push({
        recipient: 'technician' as const,
        channel: 'sms' as const,
        message: `Reminder: Maintenance for ${input.equipmentData.name} scheduled tomorrow at ${timeWindow}.`,
        timing: '24 hours before'
      })

      // Evaluate confidence tier for cost approval
      const confidenceDecision = evaluateConfidenceTier(
        'inventory-purchase', // Using this for maintenance cost approval
        analysis.estimatedCost,
        {
          customerTier: 'pro',
          previousSuccessRate: 0.95
        }
      )

      logConfidenceDecision('maintenance-scheduling', confidenceDecision, {
        equipmentId: input.equipmentId,
        equipmentName: input.equipmentData.name,
        maintenanceType: analysis.maintenanceType,
        estimatedCost: analysis.estimatedCost
      })

      // Determine equipment status during maintenance
      const equipmentStatus = analysis.urgency === 'immediate' || analysis.priority === 'critical'
        ? 'out_of_service' as const
        : 'maintenance' as const

      return {
        workflowId,
        maintenanceSchedule: {
          scheduledDate,
          scheduledTimeWindow: timeWindow,
          estimatedDuration: analysis.estimatedDuration,
          priority: analysis.priority,
          maintenanceType: analysis.maintenanceType,
          taskList: analysis.taskList,
          estimatedCost: analysis.estimatedCost,
          partsNeeded: analysis.partsNeeded
        },
        workOrder: {
          workOrderNumber,
          assignedTechnician,
          instructions,
          safetyNotes: analysis.safetyNotes,
          checklistItems: analysis.checklistItems
        },
        notifications,
        equipmentStatus,
        confidenceTier: confidenceDecision.tier,
        requiresApproval: confidenceDecision.requiresApproval,
        reasoning: `${analysis.maintenanceType} maintenance scheduled. ${confidenceDecision.reasoning}`
      }

    } catch (error) {
      console.error('Maintenance scheduling flow error:', error)
      throw error
    }
  }
)

/**
 * Find next available maintenance window avoiding rental conflicts
 */
function findNextAvailableWindow(upcomingRentals: Array<{startDate: Date, endDate: Date, value: number}>, maxDaysOut: number): number {
  if (upcomingRentals.length === 0) return 1

  // Sort rentals by start date
  const sortedRentals = upcomingRentals.sort((a, b) => a.startDate.getTime() - b.startDate.getTime())

  // Find gaps between rentals
  for (let day = 1; day <= maxDaysOut; day++) {
    const checkDate = new Date()
    checkDate.setDate(checkDate.getDate() + day)

    // Check if this date conflicts with any rental
    const hasConflict = sortedRentals.some(rental =>
      checkDate >= rental.startDate && checkDate <= rental.endDate
    )

    if (!hasConflict) {
      return day
    }
  }

  // If no gaps found, schedule after last rental
  const lastRental = sortedRentals[sortedRentals.length - 1]
  const daysUntilEnd = Math.ceil((lastRental.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
  return daysUntilEnd + 1
}
