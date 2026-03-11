'use client'

/**
 * Cart Drawer Component
 * PHASE5.1: Sliding cart panel showing cart contents
 */

import { useCartStore } from '@/stores/cart-store'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { ShoppingCart, X, Minus, Plus, Calendar, Trash2 } from 'lucide-react'
import { format } from 'date-fns'
import Image from 'next/image'
import Link from 'next/link'

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getItemCount,
    getTotalSales,
    getTotalRentals,
    getTotal,
    getSalesItems,
    getRentalItems,
  } = useCartStore()

  const itemCount = getItemCount()
  const totalSales = getTotalSales()
  const totalRentals = getTotalRentals()
  const total = getTotal()
  const salesItems = getSalesItems()
  const rentalItems = getRentalItems()

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  const calculateRentalPrice = (item: any): number => {
    if (!item.rentalStartDate || !item.rentalEndDate) return 0

    const start = new Date(item.rentalStartDate)
    const end = new Date(item.rentalEndDate)
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))

    if (days < 1) return 0

    if (days >= 7 && item.rentalWeeklyRate) {
      const weeks = Math.ceil(days / 7)
      return weeks * item.rentalWeeklyRate * item.quantity
    }

    if (item.rentalDailyRate) {
      return days * item.rentalDailyRate * item.quantity
    }

    return 0
  }

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="w-full sm:max-w-lg bg-background border-l border-gray-800">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-neon-cyan" />
            Shopping Cart
            {itemCount > 0 && (
              <Badge className="ml-2 bg-neon-cyan text-black">
                {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </Badge>
            )}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          /* Empty Cart */
          <div className="flex flex-col items-center justify-center h-[calc(100vh-120px)]">
            <ShoppingCart className="w-24 h-24 text-gray-700 mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">Your cart is empty</h3>
            <p className="text-sm text-muted-foreground mb-6 text-center">
              Add equipment to your cart to get started
            </p>
            <Button
              onClick={closeCart}
              className="bg-neon-cyan text-black hover:bg-neon-cyan/90"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          /* Cart Items */
          <div className="flex flex-col h-[calc(100vh-120px)]">
            <ScrollArea className="flex-1 pr-4 -mr-4">
              <div className="space-y-6 py-6">
                {/* Sales Items */}
                {salesItems.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-neon-green mb-3 flex items-center gap-2">
                      <Badge variant="outline" className="bg-neon-green/20 text-neon-green border-neon-green/50">
                        Purchase
                      </Badge>
                      {salesItems.length} {salesItems.length === 1 ? 'item' : 'items'}
                    </h3>
                    <div className="space-y-4">
                      {salesItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-4 p-4 border border-gray-800 rounded-lg bg-black/20"
                        >
                          {/* Item Image */}
                          {item.equipmentImage && (
                            <div className="relative w-20 h-20 rounded-md overflow-hidden bg-gray-900 flex-shrink-0">
                              <Image
                                src={item.equipmentImage}
                                alt={item.equipmentName}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}

                          {/* Item Details */}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-sm mb-1 truncate">
                              {item.equipmentName}
                            </h4>
                            <p className="text-sm text-neon-green font-semibold mb-2">
                              {formatCurrency(item.price || 0)}
                            </p>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="text-sm font-medium w-8 text-center">
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="w-3 h-3" />
                              </Button>

                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 ml-auto text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                onClick={() => removeItem(item.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          {/* Subtotal */}
                          <div className="text-right">
                            <p className="text-sm font-semibold">
                              {formatCurrency((item.price || 0) * item.quantity)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Rental Items */}
                {rentalItems.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-neon-orange mb-3 flex items-center gap-2">
                      <Badge variant="outline" className="bg-neon-orange/20 text-neon-orange border-neon-orange/50">
                        Rental
                      </Badge>
                      {rentalItems.length} {rentalItems.length === 1 ? 'item' : 'items'}
                    </h3>
                    <div className="space-y-4">
                      {rentalItems.map((item) => {
                        const rentalPrice = calculateRentalPrice(item)
                        const days = item.rentalStartDate && item.rentalEndDate
                          ? Math.ceil((new Date(item.rentalEndDate).getTime() - new Date(item.rentalStartDate).getTime()) / (1000 * 60 * 60 * 24))
                          : 0

                        return (
                          <div
                            key={item.id}
                            className="flex gap-4 p-4 border border-gray-800 rounded-lg bg-black/20"
                          >
                            {/* Item Image */}
                            {item.equipmentImage && (
                              <div className="relative w-20 h-20 rounded-md overflow-hidden bg-gray-900 flex-shrink-0">
                                <Image
                                  src={item.equipmentImage}
                                  alt={item.equipmentName}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            )}

                            {/* Item Details */}
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-sm mb-1 truncate">
                                {item.equipmentName}
                              </h4>

                              {/* Rental Dates */}
                              {item.rentalStartDate && item.rentalEndDate && (
                                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                                  <Calendar className="w-3 h-3" />
                                  <span>
                                    {format(new Date(item.rentalStartDate), 'MMM d')} -{' '}
                                    {format(new Date(item.rentalEndDate), 'MMM d, yyyy')}
                                  </span>
                                  <span className="text-neon-orange">({days} days)</span>
                                </div>
                              )}

                              <p className="text-sm text-neon-orange font-semibold mb-2">
                                {formatCurrency(rentalPrice)}
                              </p>

                              {/* Quantity Controls */}
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                >
                                  <Minus className="w-3 h-3" />
                                </Button>
                                <span className="text-sm font-medium w-8 text-center">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                >
                                  <Plus className="w-3 h-3" />
                                </Button>

                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 ml-auto text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                  onClick={() => removeItem(item.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Cart Summary */}
            <div className="border-t border-gray-800 pt-4 space-y-3">
              {totalSales > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Sales Subtotal:</span>
                  <span className="font-semibold text-neon-green">{formatCurrency(totalSales)}</span>
                </div>
              )}

              {totalRentals > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Rentals Subtotal:</span>
                  <span className="font-semibold text-neon-orange">{formatCurrency(totalRentals)}</span>
                </div>
              )}

              <Separator className="bg-gray-800" />

              <div className="flex items-center justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-neon-cyan">{formatCurrency(total)}</span>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <Link href="/checkout" onClick={closeCart}>
                  <Button className="w-full bg-neon-cyan text-black hover:bg-neon-cyan/90">
                    Proceed to Checkout
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={closeCart}
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
