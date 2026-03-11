/**
 * Dynamic Pricing System
 * PHASE5.3: Customer tier-based pricing and dynamic rental rates
 */

export type CustomerTier = 'basic' | 'pro' | 'premium'

export interface CustomerTierConfig {
  name: string
  threshold: number
  discountPercentage: number
  benefits: string[]
}

export const CUSTOMER_TIERS: Record<CustomerTier, CustomerTierConfig> = {
  basic: {
    name: 'Basic',
    threshold: 0,
    discountPercentage: 0,
    benefits: ['Standard pricing', 'Email support', 'Order tracking'],
  },
  pro: {
    name: 'Pro',
    threshold: 5000,
    discountPercentage: 0.05, // 5% discount
    benefits: [
      '5% discount on all orders',
      'Priority support',
      'Extended rental periods',
      'Free standard shipping',
    ],
  },
  premium: {
    name: 'Premium',
    threshold: 25000,
    discountPercentage: 0.1, // 10% discount
    benefits: [
      '10% discount on all orders',
      '24/7 VIP support',
      'Flexible rental terms',
      'Free express shipping',
      'Early access to new equipment',
      'Dedicated account manager',
    ],
  },
}

export interface PricingContext {
  customerTier?: CustomerTier
  lifetimeSpend?: number
  cartQuantity?: number
  rentalDates?: {
    start: Date
    end: Date
  }
}

/**
 * Determine customer tier based on lifetime spend
 */
export function getCustomerTier(lifetimeSpend: number): CustomerTier {
  if (lifetimeSpend >= CUSTOMER_TIERS.premium.threshold) {
    return 'premium'
  }
  if (lifetimeSpend >= CUSTOMER_TIERS.pro.threshold) {
    return 'pro'
  }
  return 'basic'
}

/**
 * Get tier discount percentage
 */
export function getTierDiscount(tier: CustomerTier): number {
  return CUSTOMER_TIERS[tier].discountPercentage
}

/**
 * Check if date is in high-demand period
 */
export function isHighDemandPeriod(date: Date): boolean {
  const month = date.getMonth()
  const dayOfMonth = date.getDate()

  // High demand periods:
  // - Wedding season (May-October)
  // - Holiday season (Nov 15 - Jan 5)
  // - Major holidays

  // Wedding season
  if (month >= 4 && month <= 9) {
    return true
  }

  // Holiday season
  if (month === 10 && dayOfMonth >= 15) {
    return true
  }
  if (month === 11) {
    return true
  }
  if (month === 0 && dayOfMonth <= 5) {
    return true
  }

  // Major holidays
  // New Year's Eve/Day
  if (month === 11 && dayOfMonth === 31) return true
  if (month === 0 && dayOfMonth === 1) return true

  // Valentine's Day
  if (month === 1 && dayOfMonth === 14) return true

  // Independence Day
  if (month === 6 && dayOfMonth === 4) return true

  // Halloween
  if (month === 9 && dayOfMonth === 31) return true

  // Thanksgiving week (approx)
  if (month === 10 && dayOfMonth >= 21 && dayOfMonth <= 28) return true

  return false
}

/**
 * Calculate days between two dates
 */
export function getDaysBetween(startDate: Date, endDate: Date): number {
  const start = new Date(startDate)
  const end = new Date(endDate)
  const diffTime = Math.abs(end.getTime() - start.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

/**
 * Calculate sale price with tier discount
 */
export function calculateSalePrice(
  basePrice: number,
  quantity: number = 1,
  context: PricingContext = {}
): {
  baseTotal: number
  tierDiscount: number
  bulkDiscount: number
  finalPrice: number
  discountPercentage: number
} {
  const baseTotal = basePrice * quantity
  let totalDiscount = 0

  // Tier discount
  const tier = context.customerTier || 'basic'
  const tierDiscountAmount = baseTotal * getTierDiscount(tier)
  totalDiscount += tierDiscountAmount

  // Bulk quantity discount (5+ items = 5% off)
  let bulkDiscountAmount = 0
  if (quantity >= 5) {
    bulkDiscountAmount = baseTotal * 0.05
    totalDiscount += bulkDiscountAmount
  }

  const finalPrice = baseTotal - totalDiscount
  const discountPercentage = (totalDiscount / baseTotal) * 100

  return {
    baseTotal,
    tierDiscount: tierDiscountAmount,
    bulkDiscount: bulkDiscountAmount,
    finalPrice,
    discountPercentage,
  }
}

/**
 * Calculate rental price with all adjustments
 */
export function calculateRentalPrice(
  dailyRate: number,
  weeklyRate: number,
  startDate: Date,
  endDate: Date,
  quantity: number = 1,
  context: PricingContext = {}
): {
  days: number
  baseRate: number
  demandSurge: number
  tierDiscount: number
  bulkDiscount: number
  finalPrice: number
  pricePerDay: number
  discountPercentage: number
} {
  const days = getDaysBetween(startDate, endDate)

  if (days < 1) {
    return {
      days: 0,
      baseRate: 0,
      demandSurge: 0,
      tierDiscount: 0,
      bulkDiscount: 0,
      finalPrice: 0,
      pricePerDay: 0,
      discountPercentage: 0,
    }
  }

  // Base rate calculation (weekly vs daily)
  let baseRate: number
  if (days >= 7 && weeklyRate) {
    const weeks = Math.ceil(days / 7)
    baseRate = weeklyRate * weeks
  } else {
    baseRate = dailyRate * days
  }

  // Apply quantity
  baseRate *= quantity

  let totalPrice = baseRate
  let totalDiscount = 0

  // Demand surge pricing (20% increase during high demand)
  let demandSurgeAmount = 0
  if (isHighDemandPeriod(startDate)) {
    demandSurgeAmount = baseRate * 0.2
    totalPrice += demandSurgeAmount
  }

  // Tier discount
  const tier = context.customerTier || 'basic'
  const tierDiscountAmount = totalPrice * getTierDiscount(tier)
  totalDiscount += tierDiscountAmount

  // Bulk quantity discount (5+ items = 5% off)
  let bulkDiscountAmount = 0
  if (quantity >= 5) {
    bulkDiscountAmount = totalPrice * 0.05
    totalDiscount += bulkDiscountAmount
  }

  const finalPrice = totalPrice - totalDiscount
  const pricePerDay = finalPrice / days
  const discountPercentage = totalDiscount > 0 ? (totalDiscount / totalPrice) * 100 : 0

  return {
    days,
    baseRate,
    demandSurge: demandSurgeAmount,
    tierDiscount: tierDiscountAmount,
    bulkDiscount: bulkDiscountAmount,
    finalPrice,
    pricePerDay,
    discountPercentage,
  }
}

/**
 * Format currency
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

/**
 * Format discount percentage
 */
export function formatDiscount(percentage: number): string {
  return `${percentage.toFixed(0)}%`
}

/**
 * Calculate tax (example: 8.5% sales tax)
 */
export function calculateTax(subtotal: number, taxRate: number = 0.085): number {
  return subtotal * taxRate
}

/**
 * Validate coupon code (mock implementation)
 */
export interface Coupon {
  code: string
  type: 'percentage' | 'fixed'
  value: number
  expiresAt: Date
  minPurchase?: number
  maxDiscount?: number
  usageLimit?: number
  usageCount?: number
}

export function validateCoupon(
  couponCode: string,
  cartTotal: number
): { valid: boolean; discount: number; message: string } {
  // Mock coupons for demonstration
  const mockCoupons: Record<string, Coupon> = {
    WELCOME10: {
      code: 'WELCOME10',
      type: 'percentage',
      value: 10,
      expiresAt: new Date('2025-12-31'),
      minPurchase: 100,
    },
    RENTAL50: {
      code: 'RENTAL50',
      type: 'fixed',
      value: 50,
      expiresAt: new Date('2025-12-31'),
      minPurchase: 500,
    },
    SAVE20: {
      code: 'SAVE20',
      type: 'percentage',
      value: 20,
      expiresAt: new Date('2025-12-31'),
      minPurchase: 1000,
      maxDiscount: 200,
    },
  }

  const coupon = mockCoupons[couponCode.toUpperCase()]

  if (!coupon) {
    return {
      valid: false,
      discount: 0,
      message: 'Invalid coupon code',
    }
  }

  // Check expiration
  if (new Date() > coupon.expiresAt) {
    return {
      valid: false,
      discount: 0,
      message: 'This coupon has expired',
    }
  }

  // Check minimum purchase
  if (coupon.minPurchase && cartTotal < coupon.minPurchase) {
    return {
      valid: false,
      discount: 0,
      message: `Minimum purchase of ${formatCurrency(coupon.minPurchase)} required`,
    }
  }

  // Calculate discount
  let discount = 0
  if (coupon.type === 'percentage') {
    discount = (cartTotal * coupon.value) / 100
    if (coupon.maxDiscount) {
      discount = Math.min(discount, coupon.maxDiscount)
    }
  } else {
    discount = coupon.value
  }

  return {
    valid: true,
    discount,
    message: `Coupon applied! You saved ${formatCurrency(discount)}`,
  }
}
