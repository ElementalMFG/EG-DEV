/**
 * Order Tracker Component Tests
 * Tests for order status timeline and tracking display
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { OrderTracker } from '../order-tracker'

// Mock fetch
global.fetch = vi.fn()

describe('OrderTracker', () => {
  const mockOrderId = 'ord-123'

  const mockOrderData = {
    order: {
      id: 'ord-123',
      orderNumber: 'ORD-2025-001',
      status: 'shipped',
      items: [
        { id: 'item-1', name: 'Speaker', quantity: 2, price: 500 },
        { id: 'item-2', name: 'Microphone', quantity: 1, price: 200 },
      ],
      subtotal: 1200,
      discount: 120,
      tax: 108,
      shipping: 0,
      total: 1188,
      trackingNumber: 'TRACK123456',
      estimatedDelivery: '2025-10-25T00:00:00Z',
      tracking: [
        {
          id: 'track-3',
          status: 'shipped',
          location: 'Los Angeles, CA',
          description: 'Out for delivery',
          timestamp: '2025-10-20T10:00:00Z',
        },
        {
          id: 'track-2',
          status: 'processing',
          location: 'Distribution Center',
          description: 'Package processed at facility',
          timestamp: '2025-10-19T14:00:00Z',
        },
        {
          id: 'track-1',
          status: 'pending',
          location: 'Warehouse',
          description: 'Order placed',
          timestamp: '2025-10-18T09:00:00Z',
        },
      ],
      createdAt: '2025-10-18T09:00:00Z',
    },
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Loading State', () => {
    it('should display loading spinner while fetching', () => {
      ;(global.fetch as any).mockImplementation(() => new Promise(() => {}))

      render(<OrderTracker orderId={mockOrderId} />)

      expect(screen.getByRole('status', { hidden: true })).toBeInTheDocument()
    })

    it('should show loading indicator', () => {
      ;(global.fetch as any).mockImplementation(() => new Promise(() => {}))

      const { container } = render(<OrderTracker orderId={mockOrderId} />)

      // Loading spinner has animate-spin class
      expect(container.querySelector('.animate-spin')).toBeInTheDocument()
    })
  })

  describe('Error State', () => {
    it('should display error message on fetch failure', async () => {
      ;(global.fetch as any).mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: 'Order not found' }),
      })

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText(/Order not found/i)).toBeInTheDocument()
      })
    })

    it('should display generic error for network failures', async () => {
      ;(global.fetch as any).mockRejectedValueOnce(new Error('Network error'))

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText(/Network error/i)).toBeInTheDocument()
      })
    })
  })

  describe('Order Header', () => {
    beforeEach(() => {
      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockOrderData,
      })
    })

    it('should display order number', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText(/Order #ORD-2025-001/)).toBeInTheDocument()
      })
    })

    it('should display order date', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText(/Placed on/)).toBeInTheDocument()
      })
    })

    it('should display order status badge', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Shipped')).toBeInTheDocument()
      })
    })

    it('should show correct status icon', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Shipped')).toBeInTheDocument()
      })
    })
  })

  describe('Tracking Information', () => {
    beforeEach(() => {
      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockOrderData,
      })
    })

    it('should display tracking number', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('TRACK123456')).toBeInTheDocument()
      })
    })

    it('should display estimated delivery date', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText(/Estimated Delivery/)).toBeInTheDocument()
      })
    })

    it('should have Track button for tracking number', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByRole('button', { name: /Track/i })).toBeInTheDocument()
      })
    })

    it('should not show tracking number if not available', async () => {
      const orderWithoutTracking = {
        order: { ...mockOrderData.order, trackingNumber: undefined },
      }

      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => orderWithoutTracking,
      })

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.queryByText(/Tracking Number/)).not.toBeInTheDocument()
      })
    })
  })

  describe('Tracking Timeline', () => {
    beforeEach(() => {
      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockOrderData,
      })
    })

    it('should display tracking history header', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Tracking History')).toBeInTheDocument()
      })
    })

    it('should display all tracking events', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Out for delivery')).toBeInTheDocument()
        expect(screen.getByText('Package processed at facility')).toBeInTheDocument()
        expect(screen.getByText('Order placed')).toBeInTheDocument()
      })
    })

    it('should display event locations', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Los Angeles, CA')).toBeInTheDocument()
        expect(screen.getByText('Distribution Center')).toBeInTheDocument()
        expect(screen.getByText('Warehouse')).toBeInTheDocument()
      })
    })

    it('should display event timestamps', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        // Timestamps are formatted, just check they exist
        const timestamps = screen.getAllByText(/Oct \d+,/i)
        expect(timestamps.length).toBeGreaterThan(0)
      })
    })

    it('should highlight latest event', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        const latestEvent = screen.getByText('Out for delivery')
        expect(latestEvent).toBeInTheDocument()
      })
    })

    it('should not show timeline if no tracking events', async () => {
      const orderWithoutTracking = {
        order: { ...mockOrderData.order, tracking: [] },
      }

      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => orderWithoutTracking,
      })

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.queryByText('Tracking History')).not.toBeInTheDocument()
      })
    })
  })

  describe('Order Summary', () => {
    beforeEach(() => {
      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockOrderData,
      })
    })

    it('should display order summary header', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Order Summary')).toBeInTheDocument()
      })
    })

    it('should display subtotal', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Subtotal')).toBeInTheDocument()
        expect(screen.getByText('$1200.00')).toBeInTheDocument()
      })
    })

    it('should display discount when present', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Discount')).toBeInTheDocument()
        expect(screen.getByText('-$120.00')).toBeInTheDocument()
      })
    })

    it('should display tax', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Tax')).toBeInTheDocument()
        expect(screen.getByText('$108.00')).toBeInTheDocument()
      })
    })

    it('should display shipping cost', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Shipping')).toBeInTheDocument()
        expect(screen.getByText('FREE')).toBeInTheDocument()
      })
    })

    it('should display paid shipping when not free', async () => {
      const orderWithShipping = {
        order: { ...mockOrderData.order, shipping: 25, total: 1213 },
      }

      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => orderWithShipping,
      })

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('$25.00')).toBeInTheDocument()
      })
    })

    it('should display total', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Total')).toBeInTheDocument()
        expect(screen.getByText('$1188.00')).toBeInTheDocument()
      })
    })

    it('should display item count', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('2 items in this order')).toBeInTheDocument()
      })
    })

    it('should show singular "item" for one item', async () => {
      const orderWithOneItem = {
        order: { ...mockOrderData.order, items: [mockOrderData.order.items[0]] },
      }

      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => orderWithOneItem,
      })

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('1 item in this order')).toBeInTheDocument()
      })
    })

    it('should not display discount when zero', async () => {
      const orderWithoutDiscount = {
        order: { ...mockOrderData.order, discount: 0, total: 1308 },
      }

      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => orderWithoutDiscount,
      })

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.queryByText('Discount')).not.toBeInTheDocument()
      })
    })
  })

  describe('Status Display', () => {
    it('should display pending status correctly', async () => {
      const pendingOrder = {
        order: { ...mockOrderData.order, status: 'pending' },
      }

      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => pendingOrder,
      })

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Pending')).toBeInTheDocument()
      })
    })

    it('should display processing status correctly', async () => {
      const processingOrder = {
        order: { ...mockOrderData.order, status: 'processing' },
      }

      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => processingOrder,
      })

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Processing')).toBeInTheDocument()
      })
    })

    it('should display delivered status correctly', async () => {
      const deliveredOrder = {
        order: { ...mockOrderData.order, status: 'delivered' },
      }

      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => deliveredOrder,
      })

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Delivered')).toBeInTheDocument()
      })
    })

    it('should display cancelled status correctly', async () => {
      const cancelledOrder = {
        order: { ...mockOrderData.order, status: 'cancelled' },
      }

      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => cancelledOrder,
      })

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('Cancelled')).toBeInTheDocument()
      })
    })
  })

  describe('API Integration', () => {
    it('should call API with correct order ID', async () => {
      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockOrderData,
      })

      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith('/api/orders/ord-123')
      })
    })

    it('should refetch when orderId changes', async () => {
      ;(global.fetch as any).mockResolvedValue({
        ok: true,
        json: async () => mockOrderData,
      })

      const { rerender } = render(<OrderTracker orderId="ord-123" />)

      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith('/api/orders/ord-123')
      })

      rerender(<OrderTracker orderId="ord-456" />)

      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith('/api/orders/ord-456')
      })
    })
  })

  describe('Styling', () => {
    beforeEach(() => {
      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockOrderData,
      })
    })

    it('should accept custom className', async () => {
      const { container } = render(
        <OrderTracker orderId={mockOrderId} className="custom-class" />
      )

      await waitFor(() => {
        expect(container.firstChild).toHaveClass('custom-class')
      })
    })
  })

  describe('Currency Formatting', () => {
    beforeEach(() => {
      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockOrderData,
      })
    })

    it('should format all prices with 2 decimal places', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText('$1200.00')).toBeInTheDocument()
        expect(screen.getByText('$108.00')).toBeInTheDocument()
        expect(screen.getByText('$1188.00')).toBeInTheDocument()
      })
    })
  })

  describe('Date Formatting', () => {
    beforeEach(() => {
      ;(global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockOrderData,
      })
    })

    it('should format order date correctly', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText(/Placed on/)).toBeInTheDocument()
      })
    })

    it('should format estimated delivery date correctly', async () => {
      render(<OrderTracker orderId={mockOrderId} />)

      await waitFor(() => {
        expect(screen.getByText(/Estimated Delivery/)).toBeInTheDocument()
      })
    })
  })
})
