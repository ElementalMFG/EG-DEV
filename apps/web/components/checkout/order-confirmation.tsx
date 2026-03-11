'use client'

/**
 * Order Confirmation Component
 * PHASE5.2: Success page after checkout completion
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { CheckCircle2, Package, Calendar, Mail, Download, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'

export interface OrderConfirmationData {
  orderNumber: string
  orderDate: Date
  customerEmail: string
  total: number
  salesTotal?: number
  rentalsTotal?: number
  shippingCost?: number
  items: Array<{
    id: string
    name: string
    type: 'sale' | 'rental'
    quantity: number
    price: number
    rentalDates?: {
      start: Date
      end: Date
    }
  }>
  deliveryMethod: 'delivery' | 'pickup'
  deliveryAddress?: string
  pickupLocation?: string
  estimatedDelivery?: Date
}

interface OrderConfirmationProps {
  data: OrderConfirmationData
}

export function OrderConfirmation({ data }: OrderConfirmationProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  const salesItems = data.items.filter((item) => item.type === 'sale')
  const rentalItems = data.items.filter((item) => item.type === 'rental')

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Success Header */}
      <div className="text-center space-y-4 py-8">
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-neon-green/20 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-neon-green" />
          </div>
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground text-lg">
            Thank you for your order. We'll send a confirmation email to{' '}
            <span className="text-neon-cyan">{data.customerEmail}</span>
          </p>
        </div>
        <div className="flex items-center justify-center gap-2">
          <span className="text-sm text-muted-foreground">Order Number:</span>
          <Badge className="bg-neon-cyan text-black text-base px-3 py-1">
            #{data.orderNumber}
          </Badge>
        </div>
      </div>

      {/* Order Details */}
      <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Order Details</CardTitle>
          <CardDescription>
            Placed on {format(data.orderDate, 'MMMM d, yyyy')} at{' '}
            {format(data.orderDate, 'h:mm a')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Sales Items */}
          {salesItems.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Package className="w-4 h-4 text-neon-green" />
                <h3 className="font-semibold text-neon-green">Purchase Items</h3>
              </div>
              <div className="space-y-2">
                {salesItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0"
                  >
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rental Items */}
          {rentalItems.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-neon-orange" />
                <h3 className="font-semibold text-neon-orange">Rental Items</h3>
              </div>
              <div className="space-y-2">
                {rentalItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0"
                  >
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      {item.rentalDates && (
                        <p className="text-xs text-neon-orange">
                          {format(item.rentalDates.start, 'MMM d')} -{' '}
                          {format(item.rentalDates.end, 'MMM d, yyyy')}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator className="bg-gray-800" />

          {/* Order Total */}
          <div className="space-y-2">
            {data.salesTotal && data.salesTotal > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Sales Subtotal:</span>
                <span className="text-neon-green">{formatCurrency(data.salesTotal)}</span>
              </div>
            )}
            {data.rentalsTotal && data.rentalsTotal > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Rentals Subtotal:</span>
                <span className="text-neon-orange">{formatCurrency(data.rentalsTotal)}</span>
              </div>
            )}
            {data.shippingCost && data.shippingCost > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Shipping:</span>
                <span>{formatCurrency(data.shippingCost)}</span>
              </div>
            )}
            <Separator className="bg-gray-800" />
            <div className="flex items-center justify-between text-lg font-bold">
              <span>Total:</span>
              <span className="text-neon-cyan">{formatCurrency(data.total)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Information */}
      <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>
            {data.deliveryMethod === 'delivery' ? 'Delivery Information' : 'Pickup Information'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.deliveryMethod === 'delivery' ? (
            <>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Delivery Address:</p>
                <p className="font-medium">{data.deliveryAddress}</p>
              </div>
              {data.estimatedDelivery && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Estimated Delivery:</p>
                  <p className="font-medium text-neon-cyan">
                    {format(data.estimatedDelivery, 'EEEE, MMMM d, yyyy')}
                  </p>
                </div>
              )}
            </>
          ) : (
            <div>
              <p className="text-sm text-muted-foreground mb-1">Pickup Location:</p>
              <p className="font-medium">{data.pickupLocation}</p>
              <p className="text-sm text-neon-cyan mt-2">
                Your items will be ready for pickup within 2 hours. We'll send you a notification
                when they're ready.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card className="border-neon-cyan/20 bg-neon-cyan/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-neon-cyan" />
            What's Next?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <ArrowRight className="w-4 h-4 text-neon-cyan mt-0.5 flex-shrink-0" />
              <span>
                You'll receive a confirmation email at <strong>{data.customerEmail}</strong> with
                your order details
              </span>
            </li>
            {salesItems.length > 0 && (
              <li className="flex items-start gap-2">
                <ArrowRight className="w-4 h-4 text-neon-cyan mt-0.5 flex-shrink-0" />
                <span>
                  We'll send shipping updates as your order is processed and shipped
                </span>
              </li>
            )}
            {rentalItems.length > 0 && (
              <li className="flex items-start gap-2">
                <ArrowRight className="w-4 h-4 text-neon-cyan mt-0.5 flex-shrink-0" />
                <span>
                  You'll receive rental instructions and pickup/delivery details 24 hours before
                  your rental start date
                </span>
              </li>
            )}
            <li className="flex items-start gap-2">
              <ArrowRight className="w-4 h-4 text-neon-cyan mt-0.5 flex-shrink-0" />
              <span>
                Track your order status anytime in your{' '}
                <Link href="/customer/dashboard" className="text-neon-cyan hover:underline">
                  customer dashboard
                </Link>
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
        <Link href="/customer/orders">
          <Button variant="outline" className="w-full sm:w-auto">
            <Package className="w-4 h-4 mr-2" />
            View My Orders
          </Button>
        </Link>
        <Button className="w-full sm:w-auto bg-neon-cyan text-black hover:bg-neon-cyan/90">
          <Download className="w-4 h-4 mr-2" />
          Download Receipt
        </Button>
        <Link href="/">
          <Button variant="ghost" className="w-full sm:w-auto">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  )
}
