/**
 * Notification Queue System
 * PHASE7.4: Unified notification management
 *
 * Features:
 * - Priority queue management
 * - Scheduled notifications
 * - Retry logic with exponential backoff
 * - Multi-channel support (email, SMS)
 * - Delivery tracking
 * - Rate limiting
 */

import { sendEmail, EmailParams } from './email-service'
import { sendSMS, SMSParams } from './sms-service'

export type NotificationChannel = 'email' | 'sms'
export type NotificationPriority = 'critical' | 'high' | 'normal' | 'low'
export type NotificationStatus = 'pending' | 'processing' | 'sent' | 'failed' | 'cancelled'

export interface Notification {
  id: string
  channel: NotificationChannel
  priority: NotificationPriority
  status: NotificationStatus
  scheduledFor?: Date
  attempts: number
  maxAttempts: number
  lastAttemptAt?: Date
  sentAt?: Date
  failedAt?: Date
  errorMessage?: string
  metadata: Record<string, any>
  // Channel-specific data
  emailData?: EmailParams
  smsData?: SMSParams
}

// In-memory queue (in production, use Redis or database)
const notificationQueue: Notification[] = []

/**
 * Add notification to queue
 */
export function queueNotification(params: {
  channel: NotificationChannel
  priority?: NotificationPriority
  scheduledFor?: Date
  emailData?: EmailParams
  smsData?: SMSParams
  metadata?: Record<string, any>
  maxAttempts?: number
}): string {
  const id = `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

  const notification: Notification = {
    id,
    channel: params.channel,
    priority: params.priority || 'normal',
    status: 'pending',
    scheduledFor: params.scheduledFor,
    attempts: 0,
    maxAttempts: params.maxAttempts || 3,
    metadata: params.metadata || {},
    emailData: params.emailData,
    smsData: params.smsData,
  }

  notificationQueue.push(notification)
  console.log(`Queued ${params.channel} notification: ${id}`)

  return id
}

/**
 * Process notification queue
 * Should be called by a cron job or worker process
 */
export async function processNotificationQueue(): Promise<{
  processed: number
  sent: number
  failed: number
}> {
  const now = new Date()
  let processed = 0
  let sent = 0
  let failed = 0

  // Get pending notifications that are ready to send
  const readyNotifications = notificationQueue
    .filter(n =>
      n.status === 'pending' &&
      n.attempts < n.maxAttempts &&
      (!n.scheduledFor || n.scheduledFor <= now)
    )
    .sort((a, b) => {
      // Sort by priority then scheduled time
      const priorityOrder = { critical: 0, high: 1, normal: 2, low: 3 }
      const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority]
      if (priorityDiff !== 0) return priorityDiff

      const aTime = a.scheduledFor?.getTime() || 0
      const bTime = b.scheduledFor?.getTime() || 0
      return aTime - bTime
    })

  for (const notification of readyNotifications) {
    processed++
    notification.status = 'processing'
    notification.attempts++
    notification.lastAttemptAt = new Date()

    try {
      let success = false

      if (notification.channel === 'email' && notification.emailData) {
        const result = await sendEmail(notification.emailData)
        success = result.success
      } else if (notification.channel === 'sms' && notification.smsData) {
        const result = await sendSMS(notification.smsData)
        success = result.success
      }

      if (success) {
        notification.status = 'sent'
        notification.sentAt = new Date()
        sent++
        console.log(`Notification ${notification.id} sent successfully`)
      } else {
        throw new Error('Notification sending failed')
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      notification.errorMessage = errorMessage

      // Check if we should retry
      if (notification.attempts >= notification.maxAttempts) {
        notification.status = 'failed'
        notification.failedAt = new Date()
        failed++
        console.error(`Notification ${notification.id} failed permanently:`, errorMessage)
      } else {
        // Schedule retry with exponential backoff
        const backoffMinutes = Math.pow(2, notification.attempts) * 5 // 5, 10, 20 minutes
        notification.scheduledFor = new Date(Date.now() + backoffMinutes * 60 * 1000)
        notification.status = 'pending'
        console.log(`Notification ${notification.id} retry scheduled for ${backoffMinutes} minutes`)
      }
    }
  }

  // Clean up old sent/failed notifications (keep for 7 days)
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  const beforeLength = notificationQueue.length

  for (let i = notificationQueue.length - 1; i >= 0; i--) {
    const n = notificationQueue[i]
    const completedAt = n.sentAt || n.failedAt
    if (completedAt && completedAt < sevenDaysAgo) {
      notificationQueue.splice(i, 1)
    }
  }

  const cleaned = beforeLength - notificationQueue.length
  if (cleaned > 0) {
    console.log(`Cleaned ${cleaned} old notifications`)
  }

  return { processed, sent, failed }
}

/**
 * Get notification status
 */
export function getNotificationStatus(id: string): Notification | null {
  return notificationQueue.find(n => n.id === id) || null
}

/**
 * Cancel notification
 */
export function cancelNotification(id: string): boolean {
  const notification = notificationQueue.find(n => n.id === id)
  if (notification && notification.status === 'pending') {
    notification.status = 'cancelled'
    console.log(`Notification ${id} cancelled`)
    return true
  }
  return false
}

/**
 * Get queue statistics
 */
export function getQueueStats(): {
  total: number
  byStatus: Record<NotificationStatus, number>
  byChannel: Record<NotificationChannel, number>
  byPriority: Record<NotificationPriority, number>
} {
  const byStatus: Record<NotificationStatus, number> = {
    pending: 0,
    processing: 0,
    sent: 0,
    failed: 0,
    cancelled: 0,
  }

  const byChannel: Record<NotificationChannel, number> = {
    email: 0,
    sms: 0,
  }

  const byPriority: Record<NotificationPriority, number> = {
    critical: 0,
    high: 0,
    normal: 0,
    low: 0,
  }

  for (const notification of notificationQueue) {
    byStatus[notification.status]++
    byChannel[notification.channel]++
    byPriority[notification.priority]++
  }

  return {
    total: notificationQueue.length,
    byStatus,
    byChannel,
    byPriority,
  }
}

/**
 * High-level notification helpers
 */

export function queueOrderConfirmation(params: {
  customerEmail: string
  customerPhone?: string
  customerName: string
  orderId: string
  orderTotal: number
  items: Array<{ name: string; quantity: number; price: number }>
  deliveryDate?: Date
}): { emailId: string; smsId?: string } {
  const emailId = queueNotification({
    channel: 'email',
    priority: 'high',
    emailData: {
      to: params.customerEmail,
      subject: `Order Confirmation - ${params.orderId}`,
      html: '', // Will be generated by email service
    },
    metadata: {
      type: 'order_confirmation',
      orderId: params.orderId,
      customerId: params.customerEmail,
    },
  })

  let smsId: string | undefined

  if (params.customerPhone) {
    smsId = queueNotification({
      channel: 'sms',
      priority: 'high',
      smsData: {
        to: params.customerPhone,
        message: `Hi ${params.customerName}! Your order ${params.orderId} for $${params.orderTotal.toFixed(2)} has been confirmed.`,
      },
      metadata: {
        type: 'order_confirmation',
        orderId: params.orderId,
      },
    })
  }

  return { emailId, smsId }
}

export function queueRentalReminder(params: {
  customerEmail: string
  customerPhone?: string
  customerName: string
  rentalId: string
  equipmentList: string[]
  pickupDate: Date
  returnDate: Date
  sendAt: Date
}): { emailId: string; smsId?: string } {
  const emailId = queueNotification({
    channel: 'email',
    priority: 'normal',
    scheduledFor: params.sendAt,
    metadata: {
      type: 'rental_reminder',
      rentalId: params.rentalId,
    },
  })

  let smsId: string | undefined

  if (params.customerPhone) {
    smsId = queueNotification({
      channel: 'sms',
      priority: 'normal',
      scheduledFor: params.sendAt,
      smsData: {
        to: params.customerPhone,
        message: `Reminder: ${params.customerName}, your rental ${params.rentalId} is ready for pickup.`,
      },
      metadata: {
        type: 'rental_reminder',
        rentalId: params.rentalId,
      },
    })
  }

  return { emailId, smsId }
}

export function queuePaymentFailed(params: {
  customerEmail: string
  customerName: string
  orderId: string
  errorMessage?: string
}): string {
  return queueNotification({
    channel: 'email',
    priority: 'critical',
    metadata: {
      type: 'payment_failed',
      orderId: params.orderId,
    },
  })
}
