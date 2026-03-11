'use client'

/**
 * Coupon Input Component
 * PHASE5.3: Apply discount coupons at checkout
 */

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { validateCoupon } from '@/lib/pricing'
import { Tag, X, CheckCircle2, AlertCircle } from 'lucide-react'

interface CouponInputProps {
  cartTotal: number
  onApply: (discount: number, couponCode: string) => void
  onRemove: () => void
  appliedCoupon?: string
}

export function CouponInput({ cartTotal, onApply, onRemove, appliedCoupon }: CouponInputProps) {
  const [couponCode, setCouponCode] = useState('')
  const [isValidating, setIsValidating] = useState(false)
  const [validationMessage, setValidationMessage] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) {
      setValidationMessage({
        type: 'error',
        text: 'Please enter a coupon code',
      })
      return
    }

    setIsValidating(true)

    // Simulate API call
    setTimeout(() => {
      const result = validateCoupon(couponCode, cartTotal)

      if (result.valid) {
        setValidationMessage({
          type: 'success',
          text: result.message,
        })
        onApply(result.discount, couponCode.toUpperCase())
        setCouponCode('')
      } else {
        setValidationMessage({
          type: 'error',
          text: result.message,
        })
      }

      setIsValidating(false)
    }, 500)
  }

  const handleRemoveCoupon = () => {
    onRemove()
    setValidationMessage(null)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleApplyCoupon()
    }
  }

  return (
    <div className="space-y-3">
      {!appliedCoupon ? (
        <>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input
                value={couponCode}
                onChange={(e) => {
                  setCouponCode(e.target.value.toUpperCase())
                  setValidationMessage(null)
                }}
                onKeyDown={handleKeyDown}
                placeholder="Enter coupon code"
                className="pl-10"
                disabled={isValidating}
              />
            </div>
            <Button
              onClick={handleApplyCoupon}
              disabled={!couponCode.trim() || isValidating}
              variant="outline"
              className="min-w-[80px]"
            >
              {isValidating ? 'Validating...' : 'Apply'}
            </Button>
          </div>

          {validationMessage && (
            <div
              className={`flex items-center gap-2 p-3 rounded-lg text-sm ${
                validationMessage.type === 'success'
                  ? 'bg-neon-green/10 text-neon-green border border-neon-green/20'
                  : 'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}
            >
              {validationMessage.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
              )}
              <span>{validationMessage.text}</span>
            </div>
          )}

          {/* Coupon suggestions */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCouponCode('WELCOME10')}
              className="text-xs px-2 py-1 bg-gray-800 hover:bg-gray-700 rounded-md transition-colors"
            >
              WELCOME10
            </button>
            <button
              onClick={() => setCouponCode('RENTAL50')}
              className="text-xs px-2 py-1 bg-gray-800 hover:bg-gray-700 rounded-md transition-colors"
            >
              RENTAL50
            </button>
            <button
              onClick={() => setCouponCode('SAVE20')}
              className="text-xs px-2 py-1 bg-gray-800 hover:bg-gray-700 rounded-md transition-colors"
            >
              SAVE20
            </button>
          </div>
        </>
      ) : (
        <div className="flex items-center justify-between p-3 bg-neon-green/10 border border-neon-green/20 rounded-lg">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-neon-green" />
            <div>
              <div className="text-sm font-semibold text-neon-green">
                Coupon Applied: {appliedCoupon}
              </div>
              <div className="text-xs text-muted-foreground">
                {validationMessage?.text || 'Discount applied to your order'}
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRemoveCoupon}
            className="h-8 w-8 p-0 hover:bg-red-500/10 hover:text-red-400"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
