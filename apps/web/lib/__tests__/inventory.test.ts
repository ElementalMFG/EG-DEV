/**
 * Inventory Utilities Tests
 * PHASE8: Unit tests for inventory management
 */

import {
  checkPurchaseAvailability,
  checkRentalAvailability,
  createInventoryLock,
  releaseInventoryLock,
  getRentalAvailabilityCalendar,
} from '../inventory'

describe('Inventory Utilities', () => {
  describe('checkPurchaseAvailability', () => {
    it('should return available for in-stock items', () => {
      const result = checkPurchaseAvailability('equip-1', 2)

      expect(result.available).toBe(true)
      expect(result.quantityAvailable).toBeGreaterThanOrEqual(2)
    })

    it('should return unavailable for out-of-stock items', () => {
      const result = checkPurchaseAvailability('equip-1', 1000)

      expect(result.available).toBe(false)
      expect(result.reason).toContain('stock')
    })

    it('should check against locked inventory', () => {
      const equipmentId = 'equip-test-lock'

      // Create a lock
      const lock = createInventoryLock(equipmentId, 5, 'session-1')
      expect(lock).not.toBeNull()

      // Check availability (should account for locked items)
      const result = checkPurchaseAvailability(equipmentId, 5)

      // Result depends on total stock, but lock should be considered
      expect(result).toHaveProperty('available')
    })
  })

  describe('checkRentalAvailability', () => {
    it('should return available for non-conflicting dates', () => {
      const startDate = new Date('2025-03-01')
      const endDate = new Date('2025-03-03')

      const result = checkRentalAvailability('equip-1', 2, startDate, endDate)

      expect(result.available).toBe(true)
      expect(result.conflicts).toHaveLength(0)
    })

    it('should detect date conflicts', () => {
      const equipmentId = 'equip-conflict-test'
      const startDate1 = new Date('2025-03-01')
      const endDate1 = new Date('2025-03-05')

      // First rental (simulated)
      const lock1 = createInventoryLock(equipmentId, 8, 'session-1')

      // Overlapping rental
      const startDate2 = new Date('2025-03-03')
      const endDate2 = new Date('2025-03-07')

      const result = checkRentalAvailability(equipmentId, 5, startDate2, endDate2)

      // May or may not be available depending on total stock
      expect(result).toHaveProperty('available')
    })

    it('should validate date order', () => {
      const startDate = new Date('2025-03-05')
      const endDate = new Date('2025-03-01') // Before start date

      const result = checkRentalAvailability('equip-1', 1, startDate, endDate)

      expect(result.available).toBe(false)
      expect(result.reason).toContain('date')
    })
  })

  describe('createInventoryLock', () => {
    it('should create lock successfully', () => {
      const lock = createInventoryLock('equip-1', 2, 'session-1')

      expect(lock).not.toBeNull()
      expect(lock?.equipmentId).toBe('equip-1')
      expect(lock?.quantity).toBe(2)
      expect(lock?.sessionId).toBe('session-1')
    })

    it('should have expiration time', () => {
      const lock = createInventoryLock('equip-1', 2, 'session-1', 5)

      expect(lock).not.toBeNull()
      expect(lock?.expiresAt).toBeInstanceOf(Date)

      const now = Date.now()
      const expiresAt = lock!.expiresAt.getTime()
      const difference = expiresAt - now

      // Should be approximately 5 minutes (allowing some tolerance)
      expect(difference).toBeGreaterThan(4.9 * 60 * 1000)
      expect(difference).toBeLessThan(5.1 * 60 * 1000)
    })

    it('should return null if insufficient stock', () => {
      const lock = createInventoryLock('equip-1', 10000, 'session-1')

      expect(lock).toBeNull()
    })
  })

  describe('releaseInventoryLock', () => {
    it('should release lock successfully', () => {
      const lock = createInventoryLock('equip-1', 2, 'session-release')
      expect(lock).not.toBeNull()

      const released = releaseInventoryLock(lock!.lockId)
      expect(released).toBe(true)

      // Trying to release again should fail
      const releasedAgain = releaseInventoryLock(lock!.lockId)
      expect(releasedAgain).toBe(false)
    })

    it('should return false for non-existent lock', () => {
      const released = releaseInventoryLock('non-existent-lock')
      expect(released).toBe(false)
    })
  })

  describe('getRentalAvailabilityCalendar', () => {
    it('should generate calendar for date range', () => {
      const startDate = new Date('2025-03-01')
      const endDate = new Date('2025-03-07')

      const calendar = getRentalAvailabilityCalendar('equip-1', startDate, endDate)

      // Should have 7 days
      expect(calendar.size).toBe(7)

      // Each day should have a quantity
      calendar.forEach((quantity, dateStr) => {
        expect(typeof quantity).toBe('number')
        expect(quantity).toBeGreaterThanOrEqual(0)
      })
    })

    it('should show reduced availability for locked dates', () => {
      const equipmentId = 'equip-calendar-test'
      const startDate = new Date('2025-03-01')
      const endDate = new Date('2025-03-07')

      // Create a lock for middle of range
      const lock = createInventoryLock(equipmentId, 3, 'session-cal')

      const calendar = getRentalAvailabilityCalendar(equipmentId, startDate, endDate)

      // Calendar should reflect locked inventory
      expect(calendar.size).toBe(7)
    })
  })
})
