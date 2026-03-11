/**
 * Shopping Cart Store
 * PHASE5.1: Global cart state management with Zustand
 * Supports both sales and rentals in same cart
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CustomerTier = 'retail' | 'contractor' | 'dealer' | 'vip' | 'platinum'

export interface CartItem {
  id: string
  equipmentId: string
  equipmentName: string
  equipmentImage?: string
  type: 'sale' | 'rental'
  quantity: number

  // For sales
  price?: number
  basePrice?: number // Original price before discounts

  // For rentals
  rentalStartDate?: Date
  rentalEndDate?: Date
  rentalDailyRate?: number
  rentalWeeklyRate?: number
  rentalPeriod?: 'daily' | 'weekly'

  // Availability check
  isAvailable?: boolean
  availabilityCheckedAt?: Date
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  customerTier: CustomerTier
  couponCode: string | null
  couponDiscount: number

  // Actions
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  updateRentalDates: (id: string, startDate: Date, endDate: Date) => void
  clear: () => void
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  setCustomerTier: (tier: CustomerTier) => void
  applyCoupon: (code: string, discount: number) => void
  removeCoupon: () => void
  checkInventoryAvailability: () => Promise<boolean>

  // Computed values
  getItemCount: () => number
  getTotalSales: () => number
  getTotalRentals: () => number
  getSubtotal: () => number
  getTierDiscount: () => number
  getCouponDiscount: () => number
  getTotal: () => number
  getSalesItems: () => CartItem[]
  getRentalItems: () => CartItem[]
}

/**
 * Tier discount percentages
 * Based on business specifications (Section 2.5)
 */
const TIER_DISCOUNTS: Record<CustomerTier, number> = {
  retail: 0,       // No discount
  contractor: 8,   // 8% off (per business specs)
  dealer: 12,      // 12% off (interpolated between contractor and VIP)
  vip: 15,         // 15% off (per business specs)
  platinum: 20,    // 20% off (premium tier)
}

/**
 * Calculate rental price based on dates and rates
 */
function calculateRentalPrice(item: CartItem): number {
  if (item.type !== 'rental' || !item.rentalStartDate || !item.rentalEndDate) {
    return 0
  }

  const start = new Date(item.rentalStartDate)
  const end = new Date(item.rentalEndDate)
  const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))

  if (days < 1) return 0

  // Use weekly rate if 7+ days, otherwise daily
  if (days >= 7 && item.rentalWeeklyRate) {
    const weeks = Math.ceil(days / 7)
    return weeks * item.rentalWeeklyRate * item.quantity
  }

  if (item.rentalDailyRate) {
    return days * item.rentalDailyRate * item.quantity
  }

  return 0
}

/**
 * Apply tier discount to price
 */
function applyTierDiscount(price: number, tier: CustomerTier): number {
  const discountPercent = TIER_DISCOUNTS[tier]
  return price * (1 - discountPercent / 100)
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      customerTier: 'retail',
      couponCode: null,
      couponDiscount: 0,

      addItem: (newItem) => {
        set((state) => {
          // Check if item already exists
          const existingItemIndex = state.items.findIndex(
            (item) => item.equipmentId === newItem.equipmentId && item.type === newItem.type
          )

          if (existingItemIndex > -1) {
            // Update quantity of existing item
            const updatedItems = [...state.items]
            updatedItems[existingItemIndex] = {
              ...updatedItems[existingItemIndex],
              quantity: updatedItems[existingItemIndex].quantity + newItem.quantity,
            }
            return { items: updatedItems }
          }

          // Add new item with unique ID
          return {
            items: [
              ...state.items,
              {
                ...newItem,
                id: `${newItem.equipmentId}-${newItem.type}-${Date.now()}`,
              },
            ],
          }
        })
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }))
      },

      updateQuantity: (id, quantity) => {
        if (quantity < 1) {
          get().removeItem(id)
          return
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        }))
      },

      updateRentalDates: (id, startDate, endDate) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id
              ? { ...item, rentalStartDate: startDate, rentalEndDate: endDate }
              : item
          ),
        }))
      },

      clear: () => {
        set({ items: [] })
      },

      openCart: () => {
        set({ isOpen: true })
      },

      closeCart: () => {
        set({ isOpen: false })
      },

      toggleCart: () => {
        set((state) => ({ isOpen: !state.isOpen }))
      },

      setCustomerTier: (tier) => {
        set({ customerTier: tier })
      },

      applyCoupon: (code, discount) => {
        set({ couponCode: code, couponDiscount: discount })
      },

      removeCoupon: () => {
        set({ couponCode: null, couponDiscount: 0 })
      },

      checkInventoryAvailability: async () => {
        const items = get().items
        if (items.length === 0) return true

        try {
          const response = await fetch('/api/inventory/check', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              items: items.map((item) => ({
                equipmentId: item.equipmentId,
                quantity: item.quantity,
                type: item.type,
                rentalStartDate: item.rentalStartDate?.toISOString(),
                rentalEndDate: item.rentalEndDate?.toISOString(),
              })),
            }),
          })

          const data = await response.json()

          // Update items with availability status
          set((state) => ({
            items: state.items.map((item) => {
              const result = data.items.find((r: any) => r.equipmentId === item.equipmentId)
              return {
                ...item,
                isAvailable: result?.available ?? true,
                availabilityCheckedAt: new Date(),
              }
            }),
          }))

          return data.allAvailable
        } catch (error) {
          console.error('Inventory check failed:', error)
          return false
        }
      },

      getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getTotalSales: () => {
        return get().items
          .filter((item) => item.type === 'sale')
          .reduce((total, item) => total + (item.price || 0) * item.quantity, 0)
      },

      getTotalRentals: () => {
        return get().items
          .filter((item) => item.type === 'rental')
          .reduce((total, item) => total + calculateRentalPrice(item), 0)
      },

      getSubtotal: () => {
        return get().getTotalSales() + get().getTotalRentals()
      },

      getTierDiscount: () => {
        const subtotal = get().getSubtotal()
        const tier = get().customerTier
        const discountPercent = TIER_DISCOUNTS[tier]
        return subtotal * (discountPercent / 100)
      },

      getCouponDiscount: () => {
        return get().couponDiscount
      },

      getTotal: () => {
        const subtotal = get().getSubtotal()
        const tierDiscount = get().getTierDiscount()
        const couponDiscount = get().getCouponDiscount()
        return Math.max(0, subtotal - tierDiscount - couponDiscount)
      },

      getSalesItems: () => {
        return get().items.filter((item) => item.type === 'sale')
      },

      getRentalItems: () => {
        return get().items.filter((item) => item.type === 'rental')
      },
    }),
    {
      name: 'eg-cart-storage',
      // Serialize dates properly
      partialize: (state) => ({ items: state.items }),
      // Only use localStorage in browser environment
      storage: typeof window !== 'undefined' ? {
        getItem: (name) => {
          const str = localStorage.getItem(name)
          return str ? JSON.parse(str) : null
        },
        setItem: (name, value) => {
          localStorage.setItem(name, JSON.stringify(value))
        },
        removeItem: (name) => {
          localStorage.removeItem(name)
        },
      } : undefined,
    }
  )
)
