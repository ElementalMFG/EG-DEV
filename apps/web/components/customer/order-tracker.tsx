/**
 * Order Tracking Component
 * Display order status and tracking timeline
 */

'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  MapPin,
  Calendar,
  DollarSign,
  ExternalLink,
  Loader2
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface OrderTrackerProps {
  orderId: string
  className?: string
}

interface TrackingEvent {
  id: string
  status: string
  location?: string
  description: string
  timestamp: string
}

interface OrderDetails {
  id: string
  orderNumber: string
  status: string
  items: any[]
  subtotal: number
  discount: number
  tax: number
  shipping: number
  total: number
  trackingNumber?: string
  estimatedDelivery?: string
  tracking: TrackingEvent[]
  createdAt: string
}

const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
  pending: {
    icon: Clock,
    color: 'text-yellow-500 bg-yellow-500/20 border-yellow-500/30',
    label: 'Pending',
  },
  processing: {
    icon: Package,
    color: 'text-blue-500 bg-blue-500/20 border-blue-500/30',
    label: 'Processing',
  },
  shipped: {
    icon: Truck,
    color: 'text-neon-cyan bg-neon-cyan/20 border-neon-cyan/30',
    label: 'Shipped',
  },
  delivered: {
    icon: CheckCircle,
    color: 'text-neon-green bg-neon-green/20 border-neon-green/30',
    label: 'Delivered',
  },
  cancelled: {
    icon: Clock,
    color: 'text-red-500 bg-red-500/20 border-red-500/30',
    label: 'Cancelled',
  },
}

export function OrderTracker({ orderId, className }: OrderTrackerProps) {
  const [order, setOrder] = useState<OrderDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchOrderDetails()
  }, [orderId])

  const fetchOrderDetails = async () => {
    try {
      const response = await fetch(`/api/orders/${orderId}`)

      if (!response.ok) {
        throw new Error('Failed to fetch order details')
      }

      const data = await response.json()
      setOrder(data.order)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card className={cn('border-2 border-gray-800', className)}>
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
        </CardContent>
      </Card>
    )
  }

  if (error || !order) {
    return (
      <Card className={cn('border-2 border-red-500/30 bg-red-500/5', className)}>
        <CardContent className="py-8 text-center">
          <p className="text-red-500">{error || 'Order not found'}</p>
        </CardContent>
      </Card>
    )
  }

  const config = statusConfig[order.status] || statusConfig.pending
  const StatusIcon = config.icon

  return (
    <div className={cn('space-y-6', className)}>
      {/* Order Header */}
      <Card className="border-2 border-gray-800">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">Order #{order.orderNumber}</CardTitle>
              <CardDescription>
                Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </CardDescription>
            </div>
            <Badge className={cn('text-base px-3 py-1', config.color)}>
              <StatusIcon className="h-4 w-4 mr-2" />
              {config.label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Tracking Number */}
          {order.trackingNumber && (
            <div className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg border border-gray-800">
              <Truck className="h-5 w-5 text-neon-cyan" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Tracking Number</p>
                <p className="font-mono font-semibold text-white">{order.trackingNumber}</p>
              </div>
              <Button variant="outline" size="sm">
                <ExternalLink className="h-4 w-4 mr-2" />
                Track
              </Button>
            </div>
          )}

          {/* Estimated Delivery */}
          {order.estimatedDelivery && (
            <div className="flex items-center gap-3 p-3 bg-neon-green/5 rounded-lg border border-neon-green/30">
              <Calendar className="h-5 w-5 text-neon-green" />
              <div>
                <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                <p className="font-semibold text-white">
                  {new Date(order.estimatedDelivery).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tracking Timeline */}
      {order.tracking.length > 0 && (
        <Card className="border-2 border-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-neon-cyan" />
              Tracking History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {order.tracking.map((event, index) => {
                const eventConfig = statusConfig[event.status] || statusConfig.pending
                const EventIcon = eventConfig.icon
                const isLatest = index === 0

                return (
                  <div key={event.id} className="relative pl-8">
                    {/* Timeline connector */}
                    {index < order.tracking.length - 1 && (
                      <div className="absolute left-3 top-8 bottom-0 w-0.5 bg-gray-800" />
                    )}

                    {/* Event icon */}
                    <div className={cn(
                      'absolute left-0 top-1 p-2 rounded-full border-2',
                      isLatest ? eventConfig.color : 'bg-gray-900 border-gray-700 text-gray-500'
                    )}>
                      <EventIcon className="h-4 w-4" />
                    </div>

                    {/* Event details */}
                    <div className={cn(
                      'p-4 rounded-lg border',
                      isLatest
                        ? 'bg-neon-cyan/5 border-neon-cyan/30'
                        : 'bg-gray-900/50 border-gray-800'
                    )}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className={cn(
                            'font-semibold',
                            isLatest ? 'text-neon-cyan' : 'text-white'
                          )}>
                            {event.description}
                          </p>
                          {event.location && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {event.location}
                            </p>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">
                          {new Date(event.timestamp).toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: 'numeric',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Order Summary */}
      <Card className="border-2 border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-neon-green" />
            Order Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="text-white">${order.subtotal.toFixed(2)}</span>
          </div>

          {order.discount > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Discount</span>
              <span className="text-neon-green">-${order.discount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Tax</span>
            <span className="text-white">${order.tax.toFixed(2)}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span className="text-white">
              {order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}
            </span>
          </div>

          <Separator className="bg-gray-800" />

          <div className="flex items-center justify-between">
            <span className="font-semibold text-white">Total</span>
            <span className="text-2xl font-bold text-neon-green">
              ${order.total.toFixed(2)}
            </span>
          </div>

          <div className="pt-2 text-xs text-muted-foreground text-center">
            {order.items.length} item{order.items.length > 1 ? 's' : ''} in this order
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
