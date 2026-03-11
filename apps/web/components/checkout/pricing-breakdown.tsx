'use client'

/**
 * Pricing Breakdown Component
 * PHASE5.3: Show detailed pricing with discounts and fees
 */

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Info } from 'lucide-react'
import { formatCurrency, type CustomerTier, CUSTOMER_TIERS } from '@/lib/pricing'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

interface PricingBreakdownProps {
  subtotal: number
  salesSubtotal?: number
  rentalsSubtotal?: number
  customerTier?: CustomerTier
  tierDiscount?: number
  couponDiscount?: number
  couponCode?: string
  shippingCost?: number
  taxRate?: number
  showTierInfo?: boolean
}

export function PricingBreakdown({
  subtotal,
  salesSubtotal,
  rentalsSubtotal,
  customerTier = 'basic',
  tierDiscount = 0,
  couponDiscount = 0,
  couponCode,
  shippingCost = 0,
  taxRate = 0.085,
  showTierInfo = false,
}: PricingBreakdownProps) {
  const tierConfig = CUSTOMER_TIERS[customerTier]
  const discountedSubtotal = subtotal - tierDiscount
  const afterCoupon = discountedSubtotal - couponDiscount
  const tax = afterCoupon * taxRate
  const total = afterCoupon + shippingCost + tax

  const totalSavings = tierDiscount + couponDiscount

  return (
    <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Order Summary</span>
          {customerTier !== 'basic' && (
            <Badge className={`bg-${customerTier === 'pro' ? 'neon-orange' : 'neon-purple'}/20 text-${customerTier === 'pro' ? 'neon-orange' : 'neon-purple'}`}>
              {tierConfig.name} Member
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Subtotals by Type */}
        {(salesSubtotal || rentalsSubtotal) && (
          <div className="space-y-2">
            {salesSubtotal && salesSubtotal > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Purchase Items:</span>
                <span className="text-neon-green">{formatCurrency(salesSubtotal)}</span>
              </div>
            )}
            {rentalsSubtotal && rentalsSubtotal > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Rental Items:</span>
                <span className="text-neon-orange">{formatCurrency(rentalsSubtotal)}</span>
              </div>
            )}
            <Separator className="bg-gray-800" />
          </div>
        )}

        {/* Base Subtotal */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Subtotal:</span>
          <span className="font-semibold">{formatCurrency(subtotal)}</span>
        </div>

        {/* Tier Discount */}
        {tierDiscount > 0 && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-sm text-neon-green">
                {tierConfig.name} Discount ({(tierConfig.discountPercentage * 100).toFixed(0)}%):
              </span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="w-3 h-3 text-gray-500" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">Your {tierConfig.name} tier discount</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span className="font-semibold text-neon-green">-{formatCurrency(tierDiscount)}</span>
          </div>
        )}

        {/* Coupon Discount */}
        {couponDiscount > 0 && couponCode && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-neon-cyan">Coupon ({couponCode}):</span>
            <span className="font-semibold text-neon-cyan">-{formatCurrency(couponDiscount)}</span>
          </div>
        )}

        {/* Total Savings */}
        {totalSavings > 0 && (
          <div className="p-3 bg-neon-green/10 border border-neon-green/20 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-neon-green">Total Savings:</span>
              <span className="font-bold text-neon-green">{formatCurrency(totalSavings)}</span>
            </div>
          </div>
        )}

        <Separator className="bg-gray-800" />

        {/* Shipping */}
        {shippingCost > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Shipping:</span>
            <span>{formatCurrency(shippingCost)}</span>
          </div>
        )}

        {/* Tax */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">Tax ({(taxRate * 100).toFixed(1)}%):</span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-3 h-3 text-gray-500" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs">Sales tax applied to final amount</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <span>{formatCurrency(tax)}</span>
        </div>

        <Separator className="bg-gray-800" />

        {/* Grand Total */}
        <div className="flex items-center justify-between text-lg font-bold pt-2">
          <span>Total:</span>
          <span className="text-neon-cyan">{formatCurrency(total)}</span>
        </div>

        {/* Tier Info */}
        {showTierInfo && customerTier !== 'basic' && (
          <div className="pt-4 border-t border-gray-800">
            <p className="text-xs text-muted-foreground mb-2">
              Your {tierConfig.name} tier benefits:
            </p>
            <ul className="space-y-1">
              {tierConfig.benefits.slice(0, 3).map((benefit, index) => (
                <li key={index} className="text-xs text-neon-green flex items-center gap-1">
                  <span className="text-neon-green">✓</span> {benefit}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Next Tier Progress */}
        {customerTier === 'basic' && showTierInfo && (
          <div className="pt-4 border-t border-gray-800">
            <p className="text-xs text-muted-foreground mb-2">
              Spend {formatCurrency(CUSTOMER_TIERS.pro.threshold)} to unlock Pro benefits:
            </p>
            <ul className="space-y-1">
              <li className="text-xs text-gray-400">✓ 5% discount on all orders</li>
              <li className="text-xs text-gray-400">✓ Priority support</li>
              <li className="text-xs text-gray-400">✓ Free standard shipping</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
