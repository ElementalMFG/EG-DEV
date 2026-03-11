'use client'

/**
 * Add Payment Method Component
 * PHASE4.6: Form for adding new payment methods (Stripe integration placeholder)
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { CreditCard, Lock, Loader2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface AddPaymentMethodProps {
  onSuccess?: (paymentMethodId: string) => void
  onCancel?: () => void
}

export function AddPaymentMethod({ onSuccess, onCancel }: AddPaymentMethodProps) {
  const [cardNumber, setCardNumber] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')
  const [billingName, setBillingName] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [setAsDefault, setSetAsDefault] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '')
    const chunks = cleaned.match(/.{1,4}/g)
    return chunks ? chunks.join(' ') : cleaned
  }

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`
    }
    return cleaned
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, '')
    if (value.length <= 16 && /^\d*$/.test(value)) {
      setCardNumber(formatCardNumber(value))
      setErrors({ ...errors, cardNumber: '' })
    }
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '')
    if (value.length <= 4) {
      setExpiryDate(formatExpiryDate(value))
      setErrors({ ...errors, expiryDate: '' })
    }
  }

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.length <= 4 && /^\d*$/.test(value)) {
      setCvv(value)
      setErrors({ ...errors, cvv: '' })
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = 'Card number must be 16 digits'
    }

    if (!expiryDate.match(/^\d{2}\/\d{2}$/)) {
      newErrors.expiryDate = 'Invalid expiry date (MM/YY)'
    } else {
      const [month, year] = expiryDate.split('/').map(Number)
      const now = new Date()
      const currentYear = now.getFullYear() % 100
      const currentMonth = now.getMonth() + 1

      if (month < 1 || month > 12) {
        newErrors.expiryDate = 'Invalid month'
      } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
        newErrors.expiryDate = 'Card has expired'
      }
    }

    if (cvv.length < 3) {
      newErrors.cvv = 'CVV must be 3-4 digits'
    }

    if (!billingName.trim()) {
      newErrors.billingName = 'Billing name is required'
    }

    if (!zipCode.match(/^\d{5}$/)) {
      newErrors.zipCode = 'Invalid ZIP code'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsProcessing(true)

    try {
      // TODO: Implement Stripe API integration
      // In production, use Stripe Elements for PCI compliance
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Simulate successful payment method creation
      const mockPaymentMethodId = 'pm_' + Math.random().toString(36).substr(2, 9)

      onSuccess?.(mockPaymentMethodId)
    } catch (error) {
      setErrors({ submit: 'Failed to add payment method. Please try again.' })
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <Card className="border-neon-green/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-neon-green" />
          Add Payment Method
        </CardTitle>
        <CardDescription>
          Enter your card details below to add a new payment method
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Security Badge */}
          <div className="flex items-center gap-2 p-3 border border-neon-cyan/30 bg-neon-cyan/5 rounded-lg">
            <Lock className="w-5 h-5 text-neon-cyan" />
            <div className="flex-1">
              <div className="text-sm font-medium text-neon-cyan">Secure Payment</div>
              <div className="text-xs text-muted-foreground">
                Powered by Stripe - Your data is encrypted and secure
              </div>
            </div>
            <Badge variant="outline" className="border-neon-cyan/50 text-neon-cyan">
              PCI Compliant
            </Badge>
          </div>

          {/* Card Number */}
          <div className="space-y-2">
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              id="cardNumber"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={handleCardNumberChange}
              maxLength={19}
              required
              className={errors.cardNumber ? 'border-red-500' : ''}
            />
            {errors.cardNumber && (
              <p className="text-xs text-red-400">{errors.cardNumber}</p>
            )}
          </div>

          {/* Expiry and CVV */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input
                id="expiryDate"
                placeholder="MM/YY"
                value={expiryDate}
                onChange={handleExpiryChange}
                maxLength={5}
                required
                className={errors.expiryDate ? 'border-red-500' : ''}
              />
              {errors.expiryDate && (
                <p className="text-xs text-red-400">{errors.expiryDate}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="cvv">CVV</Label>
              <Input
                id="cvv"
                type="password"
                placeholder="123"
                value={cvv}
                onChange={handleCvvChange}
                maxLength={4}
                required
                className={errors.cvv ? 'border-red-500' : ''}
              />
              {errors.cvv && (
                <p className="text-xs text-red-400">{errors.cvv}</p>
              )}
            </div>
          </div>

          {/* Billing Name */}
          <div className="space-y-2">
            <Label htmlFor="billingName">Cardholder Name</Label>
            <Input
              id="billingName"
              placeholder="John Doe"
              value={billingName}
              onChange={(e) => {
                setBillingName(e.target.value)
                setErrors({ ...errors, billingName: '' })
              }}
              required
              className={errors.billingName ? 'border-red-500' : ''}
            />
            {errors.billingName && (
              <p className="text-xs text-red-400">{errors.billingName}</p>
            )}
          </div>

          {/* ZIP Code */}
          <div className="space-y-2">
            <Label htmlFor="zipCode">Billing ZIP Code</Label>
            <Input
              id="zipCode"
              placeholder="90001"
              value={zipCode}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '')
                if (value.length <= 5) {
                  setZipCode(value)
                  setErrors({ ...errors, zipCode: '' })
                }
              }}
              maxLength={5}
              required
              className={errors.zipCode ? 'border-red-500' : ''}
            />
            {errors.zipCode && (
              <p className="text-xs text-red-400">{errors.zipCode}</p>
            )}
          </div>

          {/* Set as Default */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="setAsDefault"
              checked={setAsDefault}
              onCheckedChange={(checked) => setSetAsDefault(checked as boolean)}
            />
            <label
              htmlFor="setAsDefault"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Set as default payment method
            </label>
          </div>

          {/* Error Message */}
          {errors.submit && (
            <div className="p-3 border border-red-500/50 bg-red-500/10 rounded-lg">
              <p className="text-sm text-red-400">{errors.submit}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-800">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isProcessing}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isProcessing}
              className="flex-1 bg-neon-green text-black hover:bg-neon-green/90"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                'Add Card'
              )}
            </Button>
          </div>
        </form>

        {/* Disclaimer */}
        <div className="mt-6 text-xs text-muted-foreground text-center">
          By adding a payment method, you agree to our Terms of Service and Privacy Policy.
          Your payment information is securely processed by Stripe.
        </div>
      </CardContent>
    </Card>
  )
}
