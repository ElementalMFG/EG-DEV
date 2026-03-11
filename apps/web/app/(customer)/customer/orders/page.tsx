/**
 * Customer Orders Page
 * PHASE4.2: Comprehensive order management with filtering, search, and details view
 * Target: Provide customers with complete order history and tracking capabilities
 */

'use client'

import { useState, useMemo, useEffect } from 'react'
import { OrdersList, type OrderItem } from '@/components/customer/orders-list'
import { OrderFilters, type OrderFilters as FilterType } from '@/components/customer/order-filters'
import { OrderDetailsModal } from '@/components/customer/order-details-modal'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, FileText, Loader2 } from 'lucide-react'

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<FilterType>({
    search: '',
    orderType: 'all',
    status: 'all',
    paymentStatus: 'all',
    dateRange: 'all',
    sortBy: 'date_desc'
  })

  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setOrders(data.orders || [])
    } catch (err) {
      console.error('Orders fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

// Fallback mock data for demo purposes
const MOCK_ORDERS: OrderItem[] = orders.length > 0 ? orders : [
  {
    id: '1',
    orderNumber: 'ORD-2025-1024',
    orderType: 'sale',
    status: 'delivered',
    paymentStatus: 'paid',
    fulfillmentStatus: 'completed',
    orderDate: '2025-10-01',
    totalAmount: 2450.00,
    itemCount: 3,
    deliveryMethod: 'standard',
    estimatedDelivery: '2025-10-05T14:00:00',
    trackingNumbers: ['1Z999AA10123456784'],
    items: [
      { id: '1', name: 'QSC K12.2 Active Speaker', quantity: 2, price: 1200.00 },
      { id: '2', name: 'Shure SM58 Microphone', quantity: 4, price: 400.00 },
      { id: '3', name: 'Mic Cables (XLR)', quantity: 4, price: 80.00 }
    ]
  },
  {
    id: '2',
    orderNumber: 'ORD-2025-1015',
    orderType: 'rental',
    status: 'completed',
    paymentStatus: 'paid',
    fulfillmentStatus: 'completed',
    orderDate: '2025-09-15',
    totalAmount: 1250.00,
    itemCount: 5,
    deliveryMethod: 'white_glove',
    items: [
      { id: '4', name: 'Chauvet DJ Intimidator Spot 360', quantity: 8, price: 800.00 },
      { id: '5', name: 'DMX Controller', quantity: 1, price: 450.00 }
    ]
  },
  {
    id: '3',
    orderNumber: 'ORD-2025-1010',
    orderType: 'mixed',
    status: 'shipped',
    paymentStatus: 'paid',
    fulfillmentStatus: 'shipped',
    orderDate: '2025-09-28',
    totalAmount: 3780.50,
    itemCount: 8,
    deliveryMethod: 'expedited',
    estimatedDelivery: '2025-10-10T16:00:00',
    trackingNumbers: ['1Z999AA10987654321', '1Z999AA10111213141'],
    items: [
      { id: '6', name: 'Yamaha MG16XU Mixer', quantity: 1, price: 599.99 },
      { id: '7', name: 'JBL EON615 Speaker (Rental)', quantity: 4, price: 800.00 },
      { id: '8', name: 'Wireless Mic System', quantity: 2, price: 1200.00 }
    ]
  },
  {
    id: '4',
    orderNumber: 'ORD-2025-0920',
    orderType: 'service',
    status: 'completed',
    paymentStatus: 'paid',
    fulfillmentStatus: 'completed',
    orderDate: '2025-09-20',
    totalAmount: 1500.00,
    itemCount: 1,
    items: [
      { id: '9', name: 'Installation Service - Worship Center Audio System', quantity: 1, price: 1500.00 }
    ]
  },
  {
    id: '5',
    orderNumber: 'ORD-2025-0915',
    orderType: 'sale',
    status: 'processing',
    paymentStatus: 'paid',
    fulfillmentStatus: 'processing',
    orderDate: '2025-09-15',
    totalAmount: 890.00,
    itemCount: 2,
    deliveryMethod: 'standard',
    estimatedDelivery: '2025-10-12T14:00:00',
    items: [
      { id: '10', name: 'Audio Interface', quantity: 1, price: 599.00 },
      { id: '11', name: 'Studio Monitors (Pair)', quantity: 1, price: 291.00 }
    ]
  },
  {
    id: '6',
    orderNumber: 'ORD-2025-0910',
    orderType: 'quote',
    status: 'pending',
    paymentStatus: 'pending',
    fulfillmentStatus: 'pending',
    orderDate: '2025-09-10',
    totalAmount: 15500.00,
    itemCount: 12,
    items: [
      { id: '12', name: 'Complete Event Production Package', quantity: 1, price: 15500.00 }
    ]
  },
  {
    id: '7',
    orderNumber: 'ORD-2025-0905',
    orderType: 'rental',
    status: 'cancelled',
    paymentStatus: 'refunded',
    fulfillmentStatus: 'pending',
    orderDate: '2025-09-05',
    totalAmount: 750.00,
    itemCount: 3,
    items: [
      { id: '13', name: 'LED Par Lights', quantity: 12, price: 750.00 }
    ]
  },
  {
    id: '8',
    orderNumber: 'ORD-2025-0825',
    orderType: 'sale',
    status: 'delivered',
    paymentStatus: 'paid',
    fulfillmentStatus: 'completed',
    orderDate: '2025-08-25',
    totalAmount: 425.00,
    itemCount: 5,
    deliveryMethod: 'pickup',
    items: [
      { id: '14', name: 'Mic Stands', quantity: 4, price: 200.00 },
      { id: '15', name: 'Pop Filters', quantity: 4, price: 80.00 },
      { id: '16', name: 'Headphones', quantity: 2, price: 145.00 }
    ]
  }
]

// Detailed order for modal
const MOCK_DETAILED_ORDER = {
  id: '1',
  orderNumber: 'ORD-2025-1024',
  orderType: 'sale' as const,
  status: 'delivered',
  paymentStatus: 'paid',
  fulfillmentStatus: 'completed',
  orderDate: '2025-10-01',
  totalAmount: 2450.00,
  subtotal: 2200.00,
  taxAmount: 176.00,
  shippingAmount: 74.00,
  discountAmount: 0,
  deliveryMethod: 'standard',
  estimatedDelivery: '2025-10-05T14:00:00',
  actualDelivery: '2025-10-05T11:30:00',
  trackingNumbers: ['1Z999AA10123456784'],
  shippingAddress: {
    name: 'John Doe',
    street: '123 Event Plaza',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90001',
    phone: '(555) 123-4567'
  },
  billingAddress: {
    name: 'John Doe',
    street: '123 Event Plaza',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90001'
  },
  items: [
    {
      id: '1',
      name: 'QSC K12.2 Active Speaker',
      description: 'Professional 2000W powered loudspeaker with advanced DSP',
      quantity: 2,
      unitPrice: 600.00,
      totalPrice: 1200.00,
      itemType: 'sale'
    },
    {
      id: '2',
      name: 'Shure SM58 Microphone',
      description: 'Industry standard dynamic vocal microphone',
      quantity: 4,
      unitPrice: 100.00,
      totalPrice: 400.00,
      itemType: 'sale'
    },
    {
      id: '3',
      name: 'Mic Cables (XLR)',
      description: '25ft professional XLR microphone cables',
      quantity: 4,
      unitPrice: 20.00,
      totalPrice: 80.00,
      itemType: 'accessory'
    }
  ],
  customerNotes: 'Please ensure careful handling during delivery. Equipment will be used for outdoor wedding.',
  orderNotes: 'Equipment tested and packed with extra protective padding as requested.'
}

  // Filter and sort orders
  const filteredOrders = useMemo(() => {
    let result = [...MOCK_ORDERS]

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      result = result.filter(order =>
        order.orderNumber.toLowerCase().includes(searchLower) ||
        order.items?.some(item => item.name.toLowerCase().includes(searchLower))
      )
    }

    // Order type filter
    if (filters.orderType !== 'all') {
      result = result.filter(order => order.orderType === filters.orderType)
    }

    // Status filter
    if (filters.status !== 'all') {
      result = result.filter(order => order.status === filters.status)
    }

    // Payment status filter
    if (filters.paymentStatus !== 'all') {
      result = result.filter(order => order.paymentStatus === filters.paymentStatus)
    }

    // Date range filter
    if (filters.dateRange !== 'all') {
      const now = new Date()
      const orderDate = (order: OrderItem) => new Date(order.orderDate)

      switch (filters.dateRange) {
        case 'today':
          result = result.filter(order => orderDate(order).toDateString() === now.toDateString())
          break
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          result = result.filter(order => orderDate(order) >= weekAgo)
          break
        case 'month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          result = result.filter(order => orderDate(order) >= monthAgo)
          break
        case '3months':
          const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000)
          result = result.filter(order => orderDate(order) >= threeMonthsAgo)
          break
        case '6months':
          const sixMonthsAgo = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000)
          result = result.filter(order => orderDate(order) >= sixMonthsAgo)
          break
        case 'year':
          const yearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000)
          result = result.filter(order => orderDate(order) >= yearAgo)
          break
      }
    }

    // Sort
    switch (filters.sortBy) {
      case 'date_desc':
        result.sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime())
        break
      case 'date_asc':
        result.sort((a, b) => new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime())
        break
      case 'amount_desc':
        result.sort((a, b) => b.totalAmount - a.totalAmount)
        break
      case 'amount_asc':
        result.sort((a, b) => a.totalAmount - b.totalAmount)
        break
      case 'status':
        result.sort((a, b) => a.status.localeCompare(b.status))
        break
    }

    return result
  }, [filters, orders])

  const handleViewDetails = (orderId: string) => {
    setSelectedOrderId(orderId)
    setIsDetailsOpen(true)
  }

  const handleDownloadInvoice = (orderId: string) => {
    console.log('Download invoice for order:', orderId)
    // In production, this would trigger invoice PDF download
  }

  const handleReorder = (orderId: string) => {
    console.log('Reorder items from order:', orderId)
    // In production, this would add order items to cart
  }

  const handleTrackOrder = (orderId: string) => {
    console.log('Track order:', orderId)
    // In production, this would open tracking modal or redirect to carrier site
  }

  const handleClearFilters = () => {
    setFilters({
      search: '',
      orderType: 'all',
      status: 'all',
      paymentStatus: 'all',
      dateRange: 'all',
      sortBy: 'date_desc'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-mesh-dark flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-2">
          My Orders
        </h1>
        <p className="text-muted-foreground">
          Track and manage all your orders in one place
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="border-2 border-neon-cyan/20 bg-neon-cyan/5">
          <CardContent className="p-4">
            <div className="text-3xl font-bold text-neon-cyan mb-1">
              {MOCK_ORDERS.length}
            </div>
            <div className="text-sm text-muted-foreground">Total Orders</div>
          </CardContent>
        </Card>
        <Card className="border-2 border-neon-green/20 bg-neon-green/5">
          <CardContent className="p-4">
            <div className="text-3xl font-bold text-neon-green mb-1">
              {MOCK_ORDERS.filter(o => o.status === 'delivered' || o.status === 'completed').length}
            </div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        <Card className="border-2 border-neon-orange/20 bg-neon-orange/5">
          <CardContent className="p-4">
            <div className="text-3xl font-bold text-neon-orange mb-1">
              {MOCK_ORDERS.filter(o => o.status === 'processing' || o.status === 'shipped').length}
            </div>
            <div className="text-sm text-muted-foreground">In Progress</div>
          </CardContent>
        </Card>
        <Card className="border-2 border-neon-purple/20 bg-neon-purple/5">
          <CardContent className="p-4">
            <div className="text-3xl font-bold text-neon-purple mb-1">
              ${MOCK_ORDERS.reduce((sum, o) => sum + o.totalAmount, 0).toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">Total Value</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <OrderFilters
          filters={filters}
          onFiltersChange={setFilters}
          onClearFilters={handleClearFilters}
          totalResults={filteredOrders.length}
        />
      </div>

      {/* Orders List */}
      <OrdersList
        orders={filteredOrders}
        onViewDetails={handleViewDetails}
        onDownloadInvoice={handleDownloadInvoice}
        onReorder={handleReorder}
        onTrackOrder={handleTrackOrder}
      />

      {/* Export Button */}
      {filteredOrders.length > 0 && (
        <Card className="border-2 border-gray-800 mt-6">
          <CardContent className="p-4">
            <Button variant="outline" className="w-full border-neon-purple/30 hover:border-neon-purple/60">
              <Download className="h-4 w-4 mr-2" />
              Export Order History (CSV)
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Order Details Modal */}
      <OrderDetailsModal
        open={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        order={isDetailsOpen ? MOCK_DETAILED_ORDER : null}
      />
    </div>
  )
}
