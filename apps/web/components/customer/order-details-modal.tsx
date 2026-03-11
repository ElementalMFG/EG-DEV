'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Package,
  Truck,
  MapPin,
  Calendar,
  DollarSign,
  Download,
  RotateCcw,
  CheckCircle,
  Clock,
  CreditCard,
  FileText,
  User,
  Phone,
  Mail
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { OrderTracker } from './order-tracker'

interface OrderDetailsProps {
  open: boolean
  onClose: () => void
  order: {
    id: string
    orderNumber: string
    orderType: 'sale' | 'rental' | 'mixed' | 'quote' | 'service'
    status: string
    paymentStatus: string
    fulfillmentStatus: string
    orderDate: string
    totalAmount: number
    subtotal: number
    taxAmount: number
    shippingAmount: number
    discountAmount?: number
    deliveryMethod?: string
    estimatedDelivery?: string
    actualDelivery?: string
    trackingNumbers?: string[]
    shippingAddress?: {
      name: string
      street: string
      city: string
      state: string
      zip: string
      phone?: string
    }
    billingAddress?: {
      name: string
      street: string
      city: string
      state: string
      zip: string
    }
    items: Array<{
      id: string
      name: string
      description?: string
      quantity: number
      unitPrice: number
      totalPrice: number
      itemType: string
      rentalStartDate?: string
      rentalEndDate?: string
    }>
    customerNotes?: string
    orderNotes?: string
  } | null
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function formatDateTime(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  })
}

export function OrderDetailsModal({ open, onClose, order }: OrderDetailsProps) {
  if (!order) return null

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-950 border-2 border-gray-800">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="text-2xl font-bold bg-gradient-neon bg-clip-text text-transparent">
              Order Details
            </span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="border-neon-purple/30 hover:border-neon-purple/60">
                <Download className="h-4 w-4 mr-2" />
                Invoice
              </Button>
              <Button variant="outline" size="sm" className="border-neon-green/30 hover:border-neon-green/60">
                <RotateCcw className="h-4 w-4 mr-2" />
                Reorder
              </Button>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Order Header */}
          <Card className="border-2 border-neon-cyan/30 bg-gradient-to-br from-neon-cyan/10 to-transparent">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {order.orderNumber}
                  </h3>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-neon-cyan text-black">
                      {order.orderType.charAt(0).toUpperCase() + order.orderType.slice(1)}
                    </Badge>
                    <Badge variant="outline" className="border-neon-green/30 text-neon-green">
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                    <Badge variant="outline" className="border-neon-purple/30 text-neon-purple">
                      {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground mb-1">Order Date</div>
                  <div className="text-lg font-semibold text-white flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-neon-cyan" />
                    {formatDate(order.orderDate)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Tracking Timeline */}
          <OrderTracker orderId={order.id} />

          {/* Order Items */}
          <Card className="border-2 border-gray-800">
            <CardContent className="p-6">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Package className="h-5 w-5 text-neon-green" />
                Order Items
              </h4>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between p-4 rounded-lg bg-gray-900/50 border border-gray-800"
                  >
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h5 className="text-white font-semibold">{item.name}</h5>
                          {item.description && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {item.description}
                            </p>
                          )}
                        </div>
                        <Badge variant="outline" className="ml-2">
                          {item.itemType}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-muted-foreground">
                          Quantity: <strong className="text-white">{item.quantity}</strong>
                        </span>
                        <span className="text-muted-foreground">
                          Unit Price: <strong className="text-neon-cyan">${item.unitPrice.toFixed(2)}</strong>
                        </span>
                        <span className="text-muted-foreground">
                          Total: <strong className="text-neon-green">${item.totalPrice.toFixed(2)}</strong>
                        </span>
                      </div>
                      {item.rentalStartDate && item.rentalEndDate && (
                        <div className="mt-2 text-sm text-muted-foreground">
                          Rental Period: {formatDate(item.rentalStartDate)} - {formatDate(item.rentalEndDate)}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pricing Summary */}
          <Card className="border-2 border-gray-800">
            <CardContent className="p-6">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-neon-purple" />
                Order Summary
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="text-white font-medium">${order.subtotal.toFixed(2)}</span>
                </div>
                {order.discountAmount && order.discountAmount > 0 && (
                  <div className="flex items-center justify-between py-2">
                    <span className="text-muted-foreground">Discount:</span>
                    <span className="text-neon-green font-medium">-${order.discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Tax:</span>
                  <span className="text-white font-medium">${order.taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Shipping:</span>
                  <span className="text-white font-medium">
                    {order.shippingAmount > 0 ? `$${order.shippingAmount.toFixed(2)}` : 'FREE'}
                  </span>
                </div>
                <Separator className="bg-gray-800" />
                <div className="flex items-center justify-between py-2">
                  <span className="text-lg font-bold text-white">Total:</span>
                  <span className="text-2xl font-bold text-neon-cyan">${order.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Addresses */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Shipping Address */}
            {order.shippingAddress && (
              <Card className="border-2 border-gray-800">
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-neon-orange" />
                    Shipping Address
                  </h4>
                  <div className="space-y-1 text-sm">
                    <div className="text-white font-medium">{order.shippingAddress.name}</div>
                    <div className="text-muted-foreground">{order.shippingAddress.street}</div>
                    <div className="text-muted-foreground">
                      {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
                    </div>
                    {order.shippingAddress.phone && (
                      <div className="text-muted-foreground flex items-center gap-1 mt-2">
                        <Phone className="h-4 w-4" />
                        {order.shippingAddress.phone}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Billing Address */}
            {order.billingAddress && (
              <Card className="border-2 border-gray-800">
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-neon-purple" />
                    Billing Address
                  </h4>
                  <div className="space-y-1 text-sm">
                    <div className="text-white font-medium">{order.billingAddress.name}</div>
                    <div className="text-muted-foreground">{order.billingAddress.street}</div>
                    <div className="text-muted-foreground">
                      {order.billingAddress.city}, {order.billingAddress.state} {order.billingAddress.zip}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Notes */}
          {(order.customerNotes || order.orderNotes) && (
            <Card className="border-2 border-gray-800">
              <CardContent className="p-6">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-neon-pink" />
                  Notes
                </h4>
                <div className="space-y-3">
                  {order.customerNotes && (
                    <div>
                      <div className="text-sm font-medium text-muted-foreground mb-1">Customer Notes:</div>
                      <div className="text-white text-sm p-3 rounded-lg bg-gray-900/50">
                        {order.customerNotes}
                      </div>
                    </div>
                  )}
                  {order.orderNotes && (
                    <div>
                      <div className="text-sm font-medium text-muted-foreground mb-1">Order Notes:</div>
                      <div className="text-white text-sm p-3 rounded-lg bg-gray-900/50">
                        {order.orderNotes}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
