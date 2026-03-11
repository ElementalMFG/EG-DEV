/**
 * Notification Queue Tests
 * PHASE8: Unit tests for notification queue system
 */

import {
  queueNotification,
  getNotificationStatus,
  cancelNotification,
  getQueueStats,
  queueOrderConfirmation,
} from '../notification-queue'

// Mock the email and SMS services
jest.mock('../email-service', () => ({
  sendEmail: jest.fn().mockResolvedValue({ id: 'email-123', success: true }),
}))

jest.mock('../sms-service', () => ({
  sendSMS: jest.fn().mockResolvedValue({ sid: 'sms-123', success: true }),
}))

describe('Notification Queue', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('queueNotification', () => {
    it('should queue email notification', () => {
      const id = queueNotification({
        channel: 'email',
        priority: 'high',
        emailData: {
          to: 'test@example.com',
          subject: 'Test',
          html: '<p>Test</p>',
        },
      })

      expect(id).toBeDefined()
      expect(id).toMatch(/^notif-/)

      const status = getNotificationStatus(id)
      expect(status).not.toBeNull()
      expect(status?.channel).toBe('email')
      expect(status?.priority).toBe('high')
      expect(status?.status).toBe('pending')
    })

    it('should queue SMS notification', () => {
      const id = queueNotification({
        channel: 'sms',
        priority: 'normal',
        smsData: {
          to: '+15551234567',
          message: 'Test message',
        },
      })

      const status = getNotificationStatus(id)
      expect(status).not.toBeNull()
      expect(status?.channel).toBe('sms')
    })

    it('should schedule notification for future', () => {
      const scheduledFor = new Date(Date.now() + 60 * 60 * 1000) // 1 hour from now

      const id = queueNotification({
        channel: 'email',
        scheduledFor,
        emailData: {
          to: 'test@example.com',
          subject: 'Scheduled',
          html: '<p>Test</p>',
        },
      })

      const status = getNotificationStatus(id)
      expect(status?.scheduledFor).toEqual(scheduledFor)
    })

    it('should set default priority to normal', () => {
      const id = queueNotification({
        channel: 'email',
        emailData: {
          to: 'test@example.com',
          subject: 'Test',
          html: '<p>Test</p>',
        },
      })

      const status = getNotificationStatus(id)
      expect(status?.priority).toBe('normal')
    })
  })

  describe('cancelNotification', () => {
    it('should cancel pending notification', () => {
      const id = queueNotification({
        channel: 'email',
        emailData: {
          to: 'test@example.com',
          subject: 'Test',
          html: '<p>Test</p>',
        },
      })

      const cancelled = cancelNotification(id)
      expect(cancelled).toBe(true)

      const status = getNotificationStatus(id)
      expect(status?.status).toBe('cancelled')
    })

    it('should return false for non-existent notification', () => {
      const cancelled = cancelNotification('non-existent')
      expect(cancelled).toBe(false)
    })
  })

  describe('getQueueStats', () => {
    it('should return queue statistics', () => {
      // Queue multiple notifications
      queueNotification({
        channel: 'email',
        priority: 'high',
        emailData: { to: 'test@example.com', subject: 'Test', html: 'Test' },
      })

      queueNotification({
        channel: 'sms',
        priority: 'critical',
        smsData: { to: '+15551234567', message: 'Test' },
      })

      queueNotification({
        channel: 'email',
        priority: 'normal',
        emailData: { to: 'test2@example.com', subject: 'Test', html: 'Test' },
      })

      const stats = getQueueStats()

      expect(stats.total).toBeGreaterThanOrEqual(3)
      expect(stats.byChannel.email).toBeGreaterThanOrEqual(2)
      expect(stats.byChannel.sms).toBeGreaterThanOrEqual(1)
      expect(stats.byPriority.high).toBeGreaterThanOrEqual(1)
      expect(stats.byPriority.critical).toBeGreaterThanOrEqual(1)
      expect(stats.byStatus.pending).toBeGreaterThanOrEqual(3)
    })
  })

  describe('queueOrderConfirmation', () => {
    it('should queue both email and SMS', () => {
      const result = queueOrderConfirmation({
        customerEmail: 'customer@example.com',
        customerPhone: '+15551234567',
        customerName: 'John Doe',
        orderId: 'ORD-123',
        orderTotal: 500,
        items: [
          { name: 'Item 1', quantity: 1, price: 500 },
        ],
      })

      expect(result.emailId).toBeDefined()
      expect(result.smsId).toBeDefined()

      const emailStatus = getNotificationStatus(result.emailId)
      expect(emailStatus?.channel).toBe('email')
      expect(emailStatus?.priority).toBe('high')

      const smsStatus = getNotificationStatus(result.smsId!)
      expect(smsStatus?.channel).toBe('sms')
      expect(smsStatus?.priority).toBe('high')
    })

    it('should queue only email if no phone provided', () => {
      const result = queueOrderConfirmation({
        customerEmail: 'customer@example.com',
        customerName: 'John Doe',
        orderId: 'ORD-123',
        orderTotal: 500,
        items: [
          { name: 'Item 1', quantity: 1, price: 500 },
        ],
      })

      expect(result.emailId).toBeDefined()
      expect(result.smsId).toBeUndefined()
    })
  })
})
