'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  ShoppingCart,
  Package,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  Eye,
  Download,
  RotateCcw,
  Calendar,
  DollarSign,
  MapPin
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface OrderItem {
  id: string
  orderNumber: string
  orderType: 'sale' | 'rental' | 'mixed' | 'quote' | 'service'
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'completed' | 'cancelled' | 'refunded'
  paymentStatus: 'pending' | 'authorized' | 'paid' | 'failed' | 'refunded' | 'partial' | 'disputed'
  fulfillmentStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'pickup_ready' | 'completed'
  orderDate: string
  totalAmount: number
  itemCount: number
  deliveryMethod?: 'standard' | 'expedited' | 'overnight' | 'pickup' | 'white_glove'
  estimatedDelivery?: string
  trackingNumbers?: string[]
  items?: Array<{
    id: string
    name: string
    quantity: number
    price: number
  }>
}

interface OrdersListProps {
  orders: OrderItem[]
  onViewDetails: (orderId: string) => void
  onDownloadInvoice?: (orderId: string) => void
  onReorder?: (orderId: string) => void
  onTrackOrder?: (orderId: string) => void
}

const ORDER_TYPE_CONFIG = {
  sale: { label: 'Sale', icon: ShoppingCart, color: 'text-neon-cyan', bgColor: 'bg-neon-cyan/10', borderColor: 'border-neon-cyan/30' },
  rental: { label: 'Rental', icon: Package, color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' },
  mixed: { label: 'Mixed', icon: Package, color: 'text-neon-purple', bgColor: 'bg-neon-purple/10', borderColor: 'border-neon-purple/30' },
  quote: { label: 'Quote', icon: Clock, color: 'text-yellow-400', bgColor: 'bg-yellow-400/10', borderColor: 'border-yellow-400/30' },
  service: { label: 'Service', icon: CheckCircle, color: 'text-neon-orange', bgColor: 'bg-neon-orange/10', borderColor: 'border-neon-orange/30' }
}

const STATUS_CONFIG = {
  pending: { label: 'Pending', icon: Clock, color: 'text-yellow-400', bgColor: 'bg-yellow-400/10', borderColor: 'border-yellow-400/30' },
  confirmed: { label: 'Confirmed', icon: CheckCircle, color: 'text-neon-cyan', bgColor: 'bg-neon-cyan/10', borderColor: 'border-neon-cyan/30' },
  processing: { label: 'Processing', icon: Package, color: 'text-neon-purple', bgColor: 'bg-neon-purple/10', borderColor: 'border-neon-purple/30' },
  shipped: { label: 'Shipped', icon: Truck, color: 'text-neon-orange', bgColor: 'bg-neon-orange/10', borderColor: 'border-neon-orange/30' },
  delivered: { label: 'Delivered', icon: CheckCircle, color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' },
  completed: { label: 'Completed', icon: CheckCircle, color: 'text-neon-green', bgColor: 'bg-neon-green/10', borderColor: 'border-neon-green/30' },
  cancelled: { label: 'Cancelled', icon: XCircle, color: 'text-gray-400', bgColor: 'bg-gray-400/10', borderColor: 'border-gray-400/30' },
  refunded: { label: 'Refunded', icon: RotateCcw, color: 'text-gray-400', bgColor: 'bg-gray-400/10', borderColor: 'border-gray-400/30' }
}

const PAYMENT_STATUS_CONFIG = {
  pending: { label: 'Payment Pending', color: 'text-yellow-400', icon: Clock },
  authorized: { label: 'Authorized', color: 'text-neon-cyan', icon: CheckCircle },
  paid: { label: 'Paid', color: 'text-neon-green', icon: CheckCircle },
  failed: { label: 'Payment Failed', color: 'text-red-400', icon: XCircle },
  refunded: { label: 'Refunded', color: 'text-gray-400', icon: RotateCcw },
  partial: { label: 'Partially Paid', color: 'text-neon-orange', icon: AlertCircle },
  disputed: { label: 'Disputed', color: 'text-red-400', icon: AlertCircle }
}

const DELIVERY_METHOD_CONFIG = {
  standard: { label: 'Standard Shipping', icon: Truck },
  expedited: { label: 'Expedited Shipping', icon: Truck },
  overnight: { label: 'Overnight Shipping', icon: Truck },
  pickup: { label: 'Store Pickup', icon: MapPin },
  white_glove: { label: 'White Glove Delivery', icon: Truck }
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatDateTime(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })
}

export function OrdersList({ orders, onViewDetails, onDownloadInvoice, onReorder, onTrackOrder }: OrdersListProps) {
  if (orders.length === 0) {
    return (
      <Card className="border-2 border-gray-800">
        <CardContent className="p-12">
          <div className="text-center space-y-4">
            <ShoppingCart className="h-16 w-16 text-gray-600 mx-auto" />
            <div>
              <h3 className="text-xl font-bold text-white mb-2">No Orders Found</h3>
              <p className="text-muted-foreground">
                You haven't placed any orders yet or no orders match your filters.
              </p>
            </div>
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
      {orders.map((order) => {
        const orderTypeConfig = ORDER_TYPE_CONFIG[order.orderType]
        const statusConfig = STATUS_CONFIG[order.status]
        const paymentConfig = PAYMENT_STATUS_CONFIG[order.paymentStatus]
        const deliveryConfig = order.deliveryMethod ? DELIVERY_METHOD_CONFIG[order.deliveryMethod] : null

        const OrderTypeIcon = orderTypeConfig.icon
        const StatusIcon = statusConfig.icon
        const PaymentIcon = paymentConfig.icon
        const DeliveryIcon = deliveryConfig?.icon

        return (
          <Card
            key={order.id}
            className={cn(
              'border-2 transition-all duration-300 hover:shadow-lg',
              statusConfig.borderColor,
              'hover:border-opacity-100'
            )}
          >
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-white">
                        {order.orderNumber}
                      </h3>
                      <Badge
                        variant="outline"
                        className={cn(
                          'text-xs',
                          orderTypeConfig.color,
                          orderTypeConfig.borderColor
                        )}
                      >
                        <OrderTypeIcon className="h-3 w-3 mr-1" />
                        {orderTypeConfig.label}
                      </Badge>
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
                        <Calendar className="h-4 w-4" />
                        {formatDate(order.orderDate)}
                      </span>
                      <span>•</span>
                      <span>{order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}</span>
                      {order.deliveryMethod && deliveryConfig && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            {DeliveryIcon && <DeliveryIcon className="h-4 w-4" />}
                            {deliveryConfig.label}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="text-right">
                    <div className="text-2xl font-bold text-neon-cyan mb-1">
                      ${order.totalAmount.toFixed(2)}
                    </div>
                    <div className={cn('text-xs font-medium flex items-center gap-1', paymentConfig.color)}>
                      <PaymentIcon className="h-3 w-3" />
                      {paymentConfig.label}
                    </div>
                  </div>
                </div>

                {/* Estimated Delivery */}
                {order.estimatedDelivery && order.status !== 'delivered' && order.status !== 'completed' && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-neon-orange/5 border border-neon-orange/20">
                    <Clock className="h-4 w-4 text-neon-orange" />
                    <span className="text-sm text-white">
                      Estimated Delivery: <strong>{formatDateTime(order.estimatedDelivery)}</strong>
                    </span>
                  </div>
                )}

                {/* Tracking Numbers */}
                {order.trackingNumbers && order.trackingNumbers.length > 0 && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-neon-purple/5 border border-neon-purple/20">
                    <Truck className="h-4 w-4 text-neon-purple" />
                    <span className="text-sm text-white">
                      Tracking: <strong>{order.trackingNumbers.join(', ')}</strong>
                    </span>
                  </div>
                )}

                {/* Items Preview */}
                {order.items && order.items.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-muted-foreground">Order Items:</div>
                    <div className="space-y-1">
                      {order.items.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-sm px-4 py-2 rounded-lg bg-gray-900/50">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-neon-green" />
                            <span className="text-white">{item.name}</span>
                            <span className="text-muted-foreground">× {item.quantity}</span>
                          </div>
                          <span className="text-neon-cyan font-medium">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <div className="text-sm text-muted-foreground px-4">
                          + {order.items.length - 3} more {order.items.length - 3 === 1 ? 'item' : 'items'}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-800">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-neon-cyan/30 hover:border-neon-cyan/60"
                    onClick={() => onViewDetails(order.id)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>

                  {onDownloadInvoice && (order.status === 'delivered' || order.status === 'completed' || order.paymentStatus === 'paid') && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-neon-purple/30 hover:border-neon-purple/60"
                      onClick={() => onDownloadInvoice(order.id)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download Invoice
                    </Button>
                  )}

                  {onTrackOrder && order.trackingNumbers && order.trackingNumbers.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-neon-orange/30 hover:border-neon-orange/60"
                      onClick={() => onTrackOrder(order.id)}
                    >
                      <Truck className="h-4 w-4 mr-2" />
                      Track Order
                    </Button>
                  )}

                  {onReorder && (order.status === 'delivered' || order.status === 'completed') && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-neon-green/30 hover:border-neon-green/60"
                      onClick={() => onReorder(order.id)}
                    >
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Reorder
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
