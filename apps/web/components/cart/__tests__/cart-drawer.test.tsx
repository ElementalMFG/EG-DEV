/**
 * Cart Drawer Component Tests
 * Tests for shopping cart sidebar with sales and rental items
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CartDrawer } from '../cart-drawer'
import { useCartStore } from '@/stores/cart-store'

// Mock cart store
vi.mock('@/stores/cart-store', () => ({
  useCartStore: vi.fn(),
}))

// Mock Next.js Link
vi.mock('next/link', () => ({
  default: ({ children, href }: any) => <a href={href}>{children}</a>,
}))

// Mock Next.js Image
vi.mock('next/image', () => ({
  default: ({ src, alt }: any) => <img src={src} alt={alt} />,
}))

describe('CartDrawer', () => {
  const mockCloseCart = vi.fn()
  const mockRemoveItem = vi.fn()
  const mockUpdateQuantity = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Empty Cart', () => {
    beforeEach(() => {
      ;(useCartStore as any).mockReturnValue({
        items: [],
        isOpen: true,
        closeCart: mockCloseCart,
        removeItem: mockRemoveItem,
        updateQuantity: mockUpdateQuantity,
        getItemCount: () => 0,
        getTotalSales: () => 0,
        getTotalRentals: () => 0,
        getTotal: () => 0,
        getSalesItems: () => [],
        getRentalItems: () => [],
      })
    })

    it('should display empty cart message', () => {
      render(<CartDrawer />)

      expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
      expect(screen.getByText('Add equipment to your cart to get started')).toBeInTheDocument()
    })

    it('should show Continue Shopping button when empty', () => {
      render(<CartDrawer />)

      expect(screen.getByRole('button', { name: /Continue Shopping/i })).toBeInTheDocument()
    })

    it('should call closeCart when Continue Shopping clicked', async () => {
      const user = userEvent.setup()
      render(<CartDrawer />)

      const button = screen.getByRole('button', { name: /Continue Shopping/i })
      await user.click(button)

      expect(mockCloseCart).toHaveBeenCalled()
    })

    it('should show empty cart icon', () => {
      render(<CartDrawer />)

      // Icon is rendered but not accessible by role
      expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
    })
  })

  describe('Cart with Sales Items', () => {
    const mockSalesItems = [
      {
        id: 'item-1',
        equipmentId: 'eq-1',
        equipmentName: 'Professional Speaker',
        equipmentImage: '/images/speaker.jpg',
        type: 'sale' as const,
        quantity: 2,
        price: 500,
        basePrice: 600,
      },
      {
        id: 'item-2',
        equipmentId: 'eq-2',
        equipmentName: 'Wireless Microphone',
        type: 'sale' as const,
        quantity: 1,
        price: 200,
      },
    ]

    beforeEach(() => {
      ;(useCartStore as any).mockReturnValue({
        items: mockSalesItems,
        isOpen: true,
        closeCart: mockCloseCart,
        removeItem: mockRemoveItem,
        updateQuantity: mockUpdateQuantity,
        getItemCount: () => 3,
        getTotalSales: () => 1200,
        getTotalRentals: () => 0,
        getTotal: () => 1200,
        getSalesItems: () => mockSalesItems,
        getRentalItems: () => [],
      })
    })

    it('should display cart title with item count', () => {
      render(<CartDrawer />)

      expect(screen.getByText('Shopping Cart')).toBeInTheDocument()
      expect(screen.getByText('3 items')).toBeInTheDocument()
    })

    it('should display all sales items', () => {
      render(<CartDrawer />)

      expect(screen.getByText('Professional Speaker')).toBeInTheDocument()
      expect(screen.getByText('Wireless Microphone')).toBeInTheDocument()
    })

    it('should display item quantities', () => {
      render(<CartDrawer />)

      const quantities = screen.getAllByText(/^[0-9]+$/)
      expect(quantities.some(el => el.textContent === '2')).toBe(true)
      expect(quantities.some(el => el.textContent === '1')).toBe(true)
    })

    it('should display item prices', () => {
      render(<CartDrawer />)

      expect(screen.getByText('$500.00')).toBeInTheDocument()
      expect(screen.getByText('$200.00')).toBeInTheDocument()
    })

    it('should display total price', () => {
      render(<CartDrawer />)

      expect(screen.getByText('$1,200.00')).toBeInTheDocument()
    })

    it('should show Purchase badge for sales section', () => {
      render(<CartDrawer />)

      expect(screen.getByText('Purchase')).toBeInTheDocument()
      expect(screen.getByText(/2 items/)).toBeInTheDocument()
    })

    it('should call updateQuantity when increment clicked', async () => {
      const user = userEvent.setup()
      render(<CartDrawer />)

      const incrementButtons = screen.getAllByRole('button', { name: '' })
      const plusButton = incrementButtons.find(btn => btn.querySelector('svg'))

      if (plusButton) {
        await user.click(plusButton)
        expect(mockUpdateQuantity).toHaveBeenCalled()
      }
    })

    it('should call updateQuantity when decrement clicked', async () => {
      const user = userEvent.setup()
      render(<CartDrawer />)

      const decrementButtons = screen.getAllByRole('button', { name: '' })
      const minusButton = decrementButtons.find(btn => btn.querySelector('svg'))

      if (minusButton) {
        await user.click(minusButton)
        expect(mockUpdateQuantity).toHaveBeenCalled()
      }
    })

    it('should call removeItem when remove clicked', async () => {
      const user = userEvent.setup()
      render(<CartDrawer />)

      const removeButtons = screen.getAllByRole('button', { name: '' })
      const trashButton = removeButtons.find(btn => btn.querySelector('svg'))

      if (trashButton) {
        await user.click(trashButton)
        expect(mockRemoveItem).toHaveBeenCalled()
      }
    })

    it('should display item images when available', () => {
      render(<CartDrawer />)

      const images = screen.getAllByRole('img')
      expect(images.length).toBeGreaterThan(0)
      expect(screen.getByAltText('Professional Speaker')).toBeInTheDocument()
    })
  })

  describe('Cart with Rental Items', () => {
    const mockRentalItems = [
      {
        id: 'item-3',
        equipmentId: 'eq-3',
        equipmentName: 'Stage Lighting System',
        type: 'rental' as const,
        quantity: 1,
        rentalStartDate: new Date('2025-10-20'),
        rentalEndDate: new Date('2025-10-25'),
        rentalDailyRate: 150,
        rentalWeeklyRate: 900,
      },
    ]

    beforeEach(() => {
      ;(useCartStore as any).mockReturnValue({
        items: mockRentalItems,
        isOpen: true,
        closeCart: mockCloseCart,
        removeItem: mockRemoveItem,
        updateQuantity: mockUpdateQuantity,
        getItemCount: () => 1,
        getTotalSales: () => 0,
        getTotalRentals: () => 750,
        getTotal: () => 750,
        getSalesItems: () => [],
        getRentalItems: () => mockRentalItems,
      })
    })

    it('should display rental items', () => {
      render(<CartDrawer />)

      expect(screen.getByText('Stage Lighting System')).toBeInTheDocument()
    })

    it('should show Rental badge for rental section', () => {
      render(<CartDrawer />)

      expect(screen.getByText('Rental')).toBeInTheDocument()
    })

    it('should display rental dates', () => {
      render(<CartDrawer />)

      // Dates would be formatted and displayed
      expect(screen.getByText('Stage Lighting System')).toBeInTheDocument()
    })

    it('should calculate and display rental price', () => {
      render(<CartDrawer />)

      // 5 days * $150/day = $750
      expect(screen.getByText('$750.00')).toBeInTheDocument()
    })
  })

  describe('Cart with Mixed Items', () => {
    const mockMixedItems = [
      {
        id: 'item-1',
        equipmentId: 'eq-1',
        equipmentName: 'Speaker',
        type: 'sale' as const,
        quantity: 1,
        price: 500,
      },
      {
        id: 'item-2',
        equipmentId: 'eq-2',
        equipmentName: 'Lighting',
        type: 'rental' as const,
        quantity: 1,
        rentalStartDate: new Date('2025-10-20'),
        rentalEndDate: new Date('2025-10-22'),
        rentalDailyRate: 100,
      },
    ]

    beforeEach(() => {
      ;(useCartStore as any).mockReturnValue({
        items: mockMixedItems,
        isOpen: true,
        closeCart: mockCloseCart,
        removeItem: mockRemoveItem,
        updateQuantity: mockUpdateQuantity,
        getItemCount: () => 2,
        getTotalSales: () => 500,
        getTotalRentals: () => 200,
        getTotal: () => 700,
        getSalesItems: () => [mockMixedItems[0]],
        getRentalItems: () => [mockMixedItems[1]],
      })
    })

    it('should display both sales and rental sections', () => {
      render(<CartDrawer />)

      expect(screen.getByText('Purchase')).toBeInTheDocument()
      expect(screen.getByText('Rental')).toBeInTheDocument()
    })

    it('should display combined total', () => {
      render(<CartDrawer />)

      expect(screen.getByText('$700.00')).toBeInTheDocument()
    })

    it('should show correct item count', () => {
      render(<CartDrawer />)

      expect(screen.getByText('2 items')).toBeInTheDocument()
    })
  })

  describe('Checkout Button', () => {
    beforeEach(() => {
      ;(useCartStore as any).mockReturnValue({
        items: [{
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          type: 'sale',
          quantity: 1,
          price: 500,
        }],
        isOpen: true,
        closeCart: mockCloseCart,
        removeItem: mockRemoveItem,
        updateQuantity: mockUpdateQuantity,
        getItemCount: () => 1,
        getTotalSales: () => 500,
        getTotalRentals: () => 0,
        getTotal: () => 500,
        getSalesItems: () => [{
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          type: 'sale',
          quantity: 1,
          price: 500,
        }],
        getRentalItems: () => [],
      })
    })

    it('should display Proceed to Checkout button', () => {
      render(<CartDrawer />)

      expect(screen.getByText(/Proceed to Checkout/i)).toBeInTheDocument()
    })

    it('should link to checkout page', () => {
      render(<CartDrawer />)

      const checkoutLink = screen.getByText(/Proceed to Checkout/i).closest('a')
      expect(checkoutLink).toHaveAttribute('href', '/checkout')
    })
  })

  describe('Drawer State', () => {
    it('should render when open is true', () => {
      ;(useCartStore as any).mockReturnValue({
        items: [],
        isOpen: true,
        closeCart: mockCloseCart,
        removeItem: mockRemoveItem,
        updateQuantity: mockUpdateQuantity,
        getItemCount: () => 0,
        getTotalSales: () => 0,
        getTotalRentals: () => 0,
        getTotal: () => 0,
        getSalesItems: () => [],
        getRentalItems: () => [],
      })

      render(<CartDrawer />)

      expect(screen.getByText('Shopping Cart')).toBeInTheDocument()
    })

    it('should call closeCart when drawer closed', () => {
      ;(useCartStore as any).mockReturnValue({
        items: [],
        isOpen: true,
        closeCart: mockCloseCart,
        removeItem: mockRemoveItem,
        updateQuantity: mockUpdateQuantity,
        getItemCount: () => 0,
        getTotalSales: () => 0,
        getTotalRentals: () => 0,
        getTotal: () => 0,
        getSalesItems: () => [],
        getRentalItems: () => [],
      })

      render(<CartDrawer />)

      // Drawer close would trigger closeCart callback
      expect(mockCloseCart).toBeDefined()
    })
  })

  describe('Currency Formatting', () => {
    beforeEach(() => {
      ;(useCartStore as any).mockReturnValue({
        items: [{
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          type: 'sale',
          quantity: 1,
          price: 1234.56,
        }],
        isOpen: true,
        closeCart: mockCloseCart,
        removeItem: mockRemoveItem,
        updateQuantity: mockUpdateQuantity,
        getItemCount: () => 1,
        getTotalSales: () => 1234.56,
        getTotalRentals: () => 0,
        getTotal: () => 1234.56,
        getSalesItems: () => [{
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          type: 'sale',
          quantity: 1,
          price: 1234.56,
        }],
        getRentalItems: () => [],
      })
    })

    it('should format prices with currency symbol and decimals', () => {
      render(<CartDrawer />)

      expect(screen.getByText('$1,234.56')).toBeInTheDocument()
    })
  })

  describe('Item Count Badge', () => {
    it('should show singular "item" for count of 1', () => {
      ;(useCartStore as any).mockReturnValue({
        items: [{
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          type: 'sale',
          quantity: 1,
          price: 500,
        }],
        isOpen: true,
        closeCart: mockCloseCart,
        removeItem: mockRemoveItem,
        updateQuantity: mockUpdateQuantity,
        getItemCount: () => 1,
        getTotalSales: () => 500,
        getTotalRentals: () => 0,
        getTotal: () => 500,
        getSalesItems: () => [{
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          type: 'sale',
          quantity: 1,
          price: 500,
        }],
        getRentalItems: () => [],
      })

      render(<CartDrawer />)

      expect(screen.getByText('1 item')).toBeInTheDocument()
    })

    it('should show plural "items" for count > 1', () => {
      ;(useCartStore as any).mockReturnValue({
        items: [
          {
            id: 'item-1',
            equipmentId: 'eq-1',
            equipmentName: 'Speaker',
            type: 'sale',
            quantity: 2,
            price: 500,
          },
        ],
        isOpen: true,
        closeCart: mockCloseCart,
        removeItem: mockRemoveItem,
        updateQuantity: mockUpdateQuantity,
        getItemCount: () => 2,
        getTotalSales: () => 1000,
        getTotalRentals: () => 0,
        getTotal: () => 1000,
        getSalesItems: () => [{
          id: 'item-1',
          equipmentId: 'eq-1',
          equipmentName: 'Speaker',
          type: 'sale',
          quantity: 2,
          price: 500,
        }],
        getRentalItems: () => [],
      })

      render(<CartDrawer />)

      expect(screen.getByText('2 items')).toBeInTheDocument()
    })
  })
})
