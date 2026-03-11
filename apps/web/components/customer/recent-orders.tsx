'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  ShoppingCart,
  Package,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  ArrowRight,
  Eye,
  Loader2
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'

interface OrderItem {
  id: string
  order_number: string
  order_type: 'sale' | 'rental' | 'mixed' | 'service'
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'completed' | 'cancelled'
  created_at: string
  total_amount: number
  payment_status: 'pending' | 'paid' | 'partial' | 'refunded'
  fulfillment_status?: 'unfulfilled' | 'partial' | 'fulfilled'
}

interface ApiResponse {
  orders: OrderItem[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

const ORDER_TYPE_CONFIG = {
  sale: { label: 'Sale', icon: ShoppingCart, color: 'text-neon-cyan' },
  rental: { label: 'Rental', icon: Package, color: 'text-neon-green' },
  mixed: { label: 'Mixed', icon: Package, color: 'text-neon-purple' },
  service: { label: 'Service', icon: CheckCircle, color: 'text-neon-orange' }
}

const STATUS_CONFIG = {
  pending: { label: 'Pending', icon: Clock, color: 'text-yellow-400', bgColor: 'bg-yellow-400/10', borderColor: 'border-yellow-400/30' },
  confirmed: { label: 'Confirmed', icon: CheckCircle, color: 'text-neon-cyan', bgColor: 'bg-neon-cyan/10', borderColor: 'border-neon-cyan/30' },
  processing: { label: 'Processing', icon: Package, color: 'text-neon-purple', bgColor: 'bg-neon-purple/10', borderColor: 'border-neon-purple/30' },
  shipped: { label: 'Shipped', icon: Truck, color: 'text-neon-orange', bgColor: 'bg-neon-orange/10', borderColor: 'border-neon-orange/30' },
  delivered: { label: 'Delivered', icon: CheckCircle, color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' },
  completed: { label: 'Completed', icon: CheckCircle, color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' },
  cancelled: { label: 'Cancelled', icon: XCircle, color: 'text-gray-400', bgColor: 'bg-gray-400/10', borderColor: 'border-gray-400/30' }
}

const PAYMENT_STATUS_CONFIG = {
  pending: { label: 'Payment Pending', color: 'text-yellow-400' },
  paid: { label: 'Paid', color: 'text-neon-green' },
  partial: { label: 'Partially Paid', color: 'text-neon-orange' },
  refunded: { label: 'Refunded', color: 'text-gray-400' }
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function RecentOrders() {
  const [orders, setOrders] = useState<OrderItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders?limit=5')
      if (!response.ok) {
        if (response.status === 401) {
          // User not logged in
          setOrders([])
          return
        }
        throw new Error('Failed to fetch orders')
      }
      const data: ApiResponse = await response.json()
      setOrders(data.orders || [])
    } catch (err) {
      console.error('Orders fetch error:', err)
      setError('Failed to load orders')
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card className="border-2 border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-neon-cyan" />
            Recent Orders
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (orders.length === 0) {
    return (
      <Card className="border-2 border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-neon-cyan" />
            Recent Orders
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <ShoppingCart className="h-12 w-12 text-gray-600 mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">No orders yet</p>
            <Button variant="outline" className="border-neon-cyan/30 hover:border-neon-cyan/60">
              Start Shopping
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <ShoppingCart className="h-6 w-6 text-neon-cyan" />
          Recent Orders
        </h2>
      </div>

      <div className="space-y-3">
        {orders.map((order) => {
          const statusConfig = STATUS_CONFIG[order.status]
          const orderTypeConfig = ORDER_TYPE_CONFIG[order.order_type]
          const paymentConfig = PAYMENT_STATUS_CONFIG[order.payment_status]
          const StatusIcon = statusConfig.icon
          const TypeIcon = orderTypeConfig.icon

          return (
            <Card
              key={order.id}
              className="border-2 border-gray-800 hover:border-neon-cyan/30 transition-all duration-300"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  {/* Left: Order Info */}
                  <div className="flex-1 space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-base font-bold text-white">
                            {order.order_number}
                          </h3>
                          <Badge
                            variant="outline"
                            className={cn(
                              'text-xs',
                              statusConfig.color,
                              statusConfig.borderColor
                            )}
                          >
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {statusConfig.label}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <TypeIcon className={cn('h-4 w-4', orderTypeConfig.color)} />
                            {orderTypeConfig.label}
                          </span>
                          <span>•</span>
                          <span>{formatDate(order.created_at)}</span>
                        </div>
                      </div>

                      {/* Amount */}
                      <div className="text-right">
                        <div className="text-lg font-bold text-neon-cyan">
                          ${order.total_amount.toFixed(2)}
                        </div>
                        <div className={cn('text-xs font-medium', paymentConfig.color)}>
                          {paymentConfig.label}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-neon-cyan/30 hover:border-neon-cyan/60"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      {(order.status === 'delivered' || order.status === 'completed') && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-neon-green/30 hover:border-neon-green/60"
                        >
                          Reorder
                        </Button>
                      )}
                      {order.status === 'shipped' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-neon-orange/30 hover:border-neon-orange/60"
                        >
                          <Truck className="h-4 w-4 mr-2" />
                          Track Order
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* View All Button */}
      <Card className="border-2 border-gray-800 hover:border-neon-cyan/30 transition-all duration-300">
        <CardContent className="p-4">
          <Button variant="ghost" className="w-full justify-between group">
            <span>View All Orders</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
