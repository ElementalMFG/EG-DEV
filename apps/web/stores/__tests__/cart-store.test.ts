/**
 * Cart Store Tests
 * Tests for Zustand cart store with tier pricing and coupons
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { useCartStore } from '../cart-store'

// Mock fetch for inventory check
global.fetch = vi.fn()

describe('Cart Store', () => {
  beforeEach(() => {
    const { result } = renderHook(() => useCartStore())
    act(() => {
      result.current.clear()
    })
    vi.clearAllMocks()
  })

  describe('Adding Items', () => {
    it('should add item to cart', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Test Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
      })

      expect(result.current.items).toHaveLength(1)
      expect(result.current.items[0].equipmentName).toBe('Test Speaker')
      expect(result.current.items[0].quantity).toBe(1)
    })

    it('should increment quantity if item already exists', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Test Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
      })

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Test Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
      })

      expect(result.current.items).toHaveLength(1)
      expect(result.current.items[0].quantity).toBe(2)
    })

    it('should open cart when item is added', () => {
      const { result } = renderHook(() => useCartStore())

      expect(result.current.isOpen).toBe(false)

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Test Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
      })

      expect(result.current.isOpen).toBe(true)
    })
  })

  describe('Removing Items', () => {
    it('should remove item from cart', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Test Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
      })

      act(() => {
        result.current.removeItem('item-1')
      })

      expect(result.current.items).toHaveLength(0)
    })

    it('should decrease quantity when updateQuantity called', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Test Speaker',
          price: 100,
          quantity: 3,
          type: 'sale',
        })
      })

      act(() => {
        result.current.updateQuantity('item-1', 1)
      })

      expect(result.current.items[0].quantity).toBe(1)
    })

    it('should remove item if quantity set to 0', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Test Speaker',
          price: 100,
          quantity: 2,
          type: 'sale',
        })
      })

      act(() => {
        result.current.updateQuantity('item-1', 0)
      })

      expect(result.current.items).toHaveLength(0)
    })
  })

  describe('Tier-Based Pricing', () => {
    it('should calculate subtotal correctly', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          price: 100,
          quantity: 2,
          type: 'sale',
        })
        result.current.addItem({
          id: 'item-2',
          equipmentId: 'eq-2',
          equipmentName: 'Mixer',
          price: 200,
          quantity: 1,
          type: 'sale',
        })
      })

      const subtotal = result.current.getSubtotal()
      expect(subtotal).toBe(400) // 200 + 200
    })

    it('should apply 0% discount for retail tier', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.setCustomerTier('retail')
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
      })

      const discount = result.current.getTierDiscount()
      expect(discount).toBe(0)
      expect(result.current.getTotal()).toBe(100)
    })

    it('should apply 8% discount for contractor tier', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.setCustomerTier('contractor')
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
      })

      const discount = result.current.getTierDiscount()
      expect(discount).toBe(8) // 8% of 100 (per business specs)
      expect(result.current.getTotal()).toBe(92)
    })

    it('should apply 12% discount for dealer tier', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.setCustomerTier('dealer')
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Mixer',
          price: 500,
          quantity: 1,
          type: 'sale',
        })
      })

      const discount = result.current.getTierDiscount()
      expect(discount).toBe(60) // 12% of 500
      expect(result.current.getTotal()).toBe(440)
    })

    it('should apply 15% discount for VIP tier', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.setCustomerTier('vip')
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Equipment',
          price: 1000,
          quantity: 1,
          type: 'sale',
        })
      })

      const discount = result.current.getTierDiscount()
      expect(discount).toBe(150) // 15% of 1000 (per business specs)
      expect(result.current.getTotal()).toBe(850)
    })

    it('should apply 20% discount for platinum tier', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.setCustomerTier('platinum')
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Equipment',
          price: 1000,
          quantity: 1,
          type: 'sale',
        })
      })

      const discount = result.current.getTierDiscount()
      expect(discount).toBe(200) // 20% of 1000 (premium tier)
      expect(result.current.getTotal()).toBe(800)
    })
  })

  describe('Coupon System', () => {
    it('should apply coupon discount', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
        result.current.applyCoupon('SAVE10', 10)
      })

      expect(result.current.couponCode).toBe('SAVE10')
      expect(result.current.getCouponDiscount()).toBe(10)
      expect(result.current.getTotal()).toBe(90)
    })

    it('should apply both tier and coupon discounts', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.setCustomerTier('contractor') // 8% tier discount (per business specs)
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Mixer',
          price: 200,
          quantity: 1,
          type: 'sale',
        })
        result.current.applyCoupon('EXTRA20', 20) // $20 coupon
      })

      const subtotal = result.current.getSubtotal()
      const tierDiscount = result.current.getTierDiscount()
      const couponDiscount = result.current.getCouponDiscount()
      const total = result.current.getTotal()

      expect(subtotal).toBe(200)
      expect(tierDiscount).toBe(16) // 8% of 200 (per business specs)
      expect(couponDiscount).toBe(20) // fixed $20
      expect(total).toBe(164) // 200 - 16 - 20
    })

    it('should remove coupon discount', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
        result.current.applyCoupon('SAVE10', 10)
      })

      expect(result.current.couponCode).toBe('SAVE10')

      act(() => {
        result.current.removeCoupon()
      })

      expect(result.current.couponCode).toBeNull()
      expect(result.current.getCouponDiscount()).toBe(0)
      expect(result.current.getTotal()).toBe(100)
    })

    it('should not allow total to be negative', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Cheap Item',
          price: 10,
          quantity: 1,
          type: 'sale',
        })
        result.current.applyCoupon('HUGE', 50) // Discount larger than item price
      })

      const total = result.current.getTotal()
      expect(total).toBeGreaterThanOrEqual(0)
    })
  })

  describe('Inventory Checking', () => {
    it('should check inventory availability', async () => {
      const { result } = renderHook(() => useCartStore())

      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          allAvailable: true,
          items: [
            {
              equipmentId: 'eq-1',
              available: true,
              availableQuantity: 10,
            },
          ],
        }),
      })

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          price: 100,
          quantity: 2,
          type: 'sale',
        })
      })

      const available = await result.current.checkInventoryAvailability()

      expect(available).toBe(true)
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/inventory/check',
        expect.objectContaining({
          method: 'POST',
        })
      )
    })

    it('should return false if inventory check fails', async () => {
      const { result } = renderHook(() => useCartStore())

      ;(global.fetch as any).mockRejectedValueOnce(new Error('Network error'))

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
      })

      const available = await result.current.checkInventoryAvailability()

      expect(available).toBe(false)
    })
  })

  describe('Clear Cart', () => {
    it('should clear all items', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
        result.current.addItem({
          id: 'item-2',
          equipmentId: 'eq-2',
          equipmentName: 'Mixer',
          price: 200,
          quantity: 1,
          type: 'sale',
        })
      })

      expect(result.current.items).toHaveLength(2)

      act(() => {
        result.current.clear()
      })

      expect(result.current.items).toHaveLength(0)
    })

    it('should remove coupon when clearing cart', () => {
      const { result } = renderHook(() => useCartStore())

      act(() => {
        result.current.addItem({
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          price: 100,
          quantity: 1,
          type: 'sale',
        })
        result.current.applyCoupon('SAVE10', 10)
      })

      expect(result.current.couponCode).toBe('SAVE10')

      act(() => {
        result.current.clear()
      })

      expect(result.current.couponCode).toBeNull()
    })
  })
})
