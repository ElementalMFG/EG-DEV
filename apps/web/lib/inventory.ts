/**
 * Inventory Management System
 * PHASE5.4: Real-time inventory tracking and availability checks
 */

export type InventoryStatus = 'available' | 'reserved' | 'rented' | 'maintenance' | 'sold'

export interface InventoryItem {
  equipmentId: string
  totalQuantity: number
  availableQuantity: number
  reservedQuantity: number
  rentedQuantity: number
  maintenanceQuantity: number
  soldQuantity: number
  lowStockThreshold: number
  status: InventoryStatus
}

export interface InventoryLock {
  id: string
  equipmentId: string
  quantity: number
  sessionId: string
  expiresAt: Date
  createdAt: Date
}

export interface RentalBooking {
  id: string
  equipmentId: string
  quantity: number
  startDate: Date
  endDate: Date
  customerId: string
  status: 'confirmed' | 'pending' | 'cancelled'
}

export interface AvailabilityCheck {
  equipmentId: string
  requestedQuantity: number
  startDate?: Date
  endDate?: Date
}

export interface AvailabilityResult {
  available: boolean
  availableQuantity: number
  requestedQuantity: number
  message: string
  conflictingDates?: Date[]
}

/**
 * Mock inventory data (in production, this would come from Supabase)
 */
const mockInventory: Record<string, InventoryItem> = {
  'eq-001': {
    equipmentId: 'eq-001',
    totalQuantity: 10,
    availableQuantity: 7,
    reservedQuantity: 2,
    rentedQuantity: 1,
    maintenanceQuantity: 0,
    soldQuantity: 0,
    lowStockThreshold: 3,
    status: 'available',
  },
  'eq-002': {
    equipmentId: 'eq-002',
    totalQuantity: 5,
    availableQuantity: 2,
    reservedQuantity: 1,
    rentedQuantity: 2,
    maintenanceQuantity: 0,
    soldQuantity: 0,
    lowStockThreshold: 2,
    status: 'available',
  },
}

/**
 * Mock rental bookings
 */
const mockBookings: RentalBooking[] = [
  {
    id: 'book-001',
    equipmentId: 'eq-001',
    quantity: 1,
    startDate: new Date('2025-11-15'),
    endDate: new Date('2025-11-20'),
    customerId: 'cust-001',
    status: 'confirmed',
  },
]

/**
 * Mock inventory locks
 */
let mockLocks: InventoryLock[] = []

/**
 * Check if equipment is available for purchase
 */
export function checkPurchaseAvailability(
  equipmentId: string,
  quantity: number
): AvailabilityResult {
  const inventory = mockInventory[equipmentId]

  if (!inventory) {
    return {
      available: false,
      availableQuantity: 0,
      requestedQuantity: quantity,
      message: 'Equipment not found',
    }
  }

  if (inventory.status === 'sold') {
    return {
      available: false,
      availableQuantity: 0,
      requestedQuantity: quantity,
      message: 'This item is sold out',
    }
  }

  if (inventory.status === 'maintenance') {
    return {
      available: false,
      availableQuantity: 0,
      requestedQuantity: quantity,
      message: 'This item is currently under maintenance',
    }
  }

  if (inventory.availableQuantity < quantity) {
    return {
      available: false,
      availableQuantity: inventory.availableQuantity,
      requestedQuantity: quantity,
      message: `Only ${inventory.availableQuantity} available (requested ${quantity})`,
    }
  }

  return {
    available: true,
    availableQuantity: inventory.availableQuantity,
    requestedQuantity: quantity,
    message: 'Available',
  }
}

/**
 * Check if equipment is available for rental during specified dates
 */
export function checkRentalAvailability(
  equipmentId: string,
  quantity: number,
  startDate: Date,
  endDate: Date
): AvailabilityResult {
  const inventory = mockInventory[equipmentId]

  if (!inventory) {
    return {
      available: false,
      availableQuantity: 0,
      requestedQuantity: quantity,
      message: 'Equipment not found',
    }
  }

  if (inventory.status === 'sold') {
    return {
      available: false,
      availableQuantity: 0,
      requestedQuantity: quantity,
      message: 'This item is no longer available for rental',
    }
  }

  if (inventory.status === 'maintenance') {
    return {
      available: false,
      availableQuantity: 0,
      requestedQuantity: quantity,
      message: 'This item is currently under maintenance',
    }
  }

  // Check for date conflicts with existing bookings
  const conflictingBookings = mockBookings.filter((booking) => {
    if (booking.equipmentId !== equipmentId) return false
    if (booking.status === 'cancelled') return false

    // Check if dates overlap
    return (
      (startDate >= booking.startDate && startDate <= booking.endDate) ||
      (endDate >= booking.startDate && endDate <= booking.endDate) ||
      (startDate <= booking.startDate && endDate >= booking.endDate)
    )
  })

  const bookedQuantity = conflictingBookings.reduce((sum, b) => sum + b.quantity, 0)
  const availableForRental = inventory.totalQuantity - bookedQuantity - inventory.maintenanceQuantity

  if (availableForRental < quantity) {
    const conflictDates = conflictingBookings.map((b) => b.startDate)
    return {
      available: false,
      availableQuantity: availableForRental,
      requestedQuantity: quantity,
      message: `Only ${availableForRental} available for these dates (requested ${quantity})`,
      conflictingDates: conflictDates,
    }
  }

  return {
    available: true,
    availableQuantity: availableForRental,
    requestedQuantity: quantity,
    message: 'Available for rental',
  }
}

/**
 * Create inventory lock (reserve items during checkout)
 */
export function createInventoryLock(
  equipmentId: string,
  quantity: number,
  sessionId: string,
  durationMinutes: number = 5
): InventoryLock | null {
  const inventory = mockInventory[equipmentId]

  if (!inventory || inventory.availableQuantity < quantity) {
    return null
  }

  // Remove expired locks first
  cleanupExpiredLocks()

  const lock: InventoryLock = {
    id: `lock-${Date.now()}`,
    equipmentId,
    quantity,
    sessionId,
    expiresAt: new Date(Date.now() + durationMinutes * 60 * 1000),
    createdAt: new Date(),
  }

  mockLocks.push(lock)

  // Update inventory
  inventory.availableQuantity -= quantity
  inventory.reservedQuantity += quantity

  return lock
}

/**
 * Release inventory lock
 */
export function releaseInventoryLock(lockId: string): boolean {
  const lockIndex = mockLocks.findIndex((l) => l.id === lockId)

  if (lockIndex === -1) return false

  const lock = mockLocks[lockIndex]
  const inventory = mockInventory[lock.equipmentId]

  if (inventory) {
    inventory.availableQuantity += lock.quantity
    inventory.reservedQuantity -= lock.quantity
  }

  mockLocks.splice(lockIndex, 1)
  return true
}

/**
 * Release all locks for a session
 */
export function releaseSessionLocks(sessionId: string): number {
  const sessionLocks = mockLocks.filter((l) => l.sessionId === sessionId)

  sessionLocks.forEach((lock) => {
    const inventory = mockInventory[lock.equipmentId]
    if (inventory) {
      inventory.availableQuantity += lock.quantity
      inventory.reservedQuantity -= lock.quantity
    }
  })

  mockLocks = mockLocks.filter((l) => l.sessionId !== sessionId)

  return sessionLocks.length
}

/**
 * Cleanup expired locks
 */
export function cleanupExpiredLocks(): number {
  const now = new Date()
  const expiredLocks = mockLocks.filter((l) => l.expiresAt < now)

  expiredLocks.forEach((lock) => {
    const inventory = mockInventory[lock.equipmentId]
    if (inventory) {
      inventory.availableQuantity += lock.quantity
      inventory.reservedQuantity -= lock.quantity
    }
  })

  mockLocks = mockLocks.filter((l) => l.expiresAt >= now)

  return expiredLocks.length
}

/**
 * Check if inventory is low stock
 */
export function isLowStock(equipmentId: string): boolean {
  const inventory = mockInventory[equipmentId]
  if (!inventory) return false

  return inventory.availableQuantity <= inventory.lowStockThreshold
}

/**
 * Get inventory status badge info
 */
export function getInventoryBadge(equipmentId: string): {
  show: boolean
  text: string
  variant: 'default' | 'warning' | 'error' | 'success'
} {
  const inventory = mockInventory[equipmentId]

  if (!inventory) {
    return { show: false, text: '', variant: 'default' }
  }

  if (inventory.status === 'sold') {
    return { show: true, text: 'Sold Out', variant: 'error' }
  }

  if (inventory.status === 'maintenance') {
    return { show: true, text: 'Under Maintenance', variant: 'warning' }
  }

  if (inventory.availableQuantity === 0) {
    return { show: true, text: 'Out of Stock', variant: 'error' }
  }

  if (isLowStock(equipmentId)) {
    return {
      show: true,
      text: `Only ${inventory.availableQuantity} left`,
      variant: 'warning',
    }
  }

  if (inventory.availableQuantity > 10) {
    return { show: true, text: 'In Stock', variant: 'success' }
  }

  return { show: false, text: '', variant: 'default' }
}

/**
 * Get rental availability for a date range
 */
export function getRentalAvailabilityCalendar(
  equipmentId: string,
  startDate: Date,
  endDate: Date
): Map<string, number> {
  const availability = new Map<string, number>()
  const inventory = mockInventory[equipmentId]

  if (!inventory) return availability

  // Iterate through each day in the range
  const currentDate = new Date(startDate)
  while (currentDate <= endDate) {
    const dateKey = currentDate.toISOString().split('T')[0]

    // Count bookings for this date
    const bookedQuantity = mockBookings
      .filter((booking) => {
        if (booking.equipmentId !== equipmentId) return false
        if (booking.status === 'cancelled') return false
        return currentDate >= booking.startDate && currentDate <= booking.endDate
      })
      .reduce((sum, b) => sum + b.quantity, 0)

    const available = inventory.totalQuantity - bookedQuantity - inventory.maintenanceQuantity
    availability.set(dateKey, Math.max(0, available))

    currentDate.setDate(currentDate.getDate() + 1)
  }

  return availability
}

/**
 * Update inventory after purchase
 */
export function recordPurchase(equipmentId: string, quantity: number): boolean {
  const inventory = mockInventory[equipmentId]

  if (!inventory || inventory.availableQuantity < quantity) {
    return false
  }

  inventory.availableQuantity -= quantity
  inventory.soldQuantity += quantity

  // If all sold, mark as sold out
  if (inventory.availableQuantity === 0) {
    inventory.status = 'sold'
  }

  return true
}

/**
 * Update inventory after rental booking
 */
export function recordRentalBooking(
  equipmentId: string,
  quantity: number,
  startDate: Date,
  endDate: Date,
  customerId: string
): RentalBooking | null {
  const availability = checkRentalAvailability(equipmentId, quantity, startDate, endDate)

  if (!availability.available) {
    return null
  }

  const booking: RentalBooking = {
    id: `book-${Date.now()}`,
    equipmentId,
    quantity,
    startDate,
    endDate,
    customerId,
    status: 'confirmed',
  }

  mockBookings.push(booking)

  // Update inventory counts
  const inventory = mockInventory[equipmentId]
  if (inventory) {
    inventory.rentedQuantity += quantity
  }

  return booking
}

/**
 * Update inventory after rental return
 */
export function recordRentalReturn(bookingId: string): boolean {
  const bookingIndex = mockBookings.findIndex((b) => b.id === bookingId)

  if (bookingIndex === -1) return false

  const booking = mockBookings[bookingIndex]
  const inventory = mockInventory[booking.equipmentId]

  if (inventory) {
    inventory.rentedQuantity -= booking.quantity
  }

  // Remove booking or mark as completed
  mockBookings.splice(bookingIndex, 1)

  return true
}
