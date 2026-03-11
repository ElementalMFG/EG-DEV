'use client'

/**
 * Payment Form Component
 * PHASE5.2: Payment method collection with Stripe integration (placeholder)
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { CreditCard, Lock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export interface PaymentInfo {
  paymentMethod: 'card' | 'saved'
  savedCardId?: string
  cardDetails?: {
    number: string
    name: string
    expiry: string
    cvv: string
  }
}

interface PaymentFormProps {
  initialData?: Partial<PaymentInfo>
  onChange: (data: PaymentInfo) => void
  savedCards?: Array<{
    id: string
    brand: string
    last4: string
    expiry: string
    isDefault: boolean
  }>
}

export function PaymentForm({ initialData, onChange, savedCards = [] }: PaymentFormProps) {
  const [formData, setFormData] = useState<PaymentInfo>({
    paymentMethod: initialData?.paymentMethod || (savedCards.length > 0 ? 'saved' : 'card'),
    savedCardId: initialData?.savedCardId || (savedCards.find(c => c.isDefault)?.id || ''),
    cardDetails: initialData?.cardDetails || {
      number: '',
      name: '',
      expiry: '',
      cvv: '',
    },
  })

  const handleChange = (updates: Partial<PaymentInfo>) => {
    const updated = { ...formData, ...updates }
    setFormData(updated)
    onChange(updated)
  }

  const handleCardDetailsChange = (field: string, value: string) => {
    let formattedValue = value

    // Format card number with spaces
    if (field === 'number') {
      formattedValue = value
        .replace(/\s/g, '')
        .replace(/(\d{4})/g, '$1 ')
        .trim()
        .slice(0, 19) // 16 digits + 3 spaces
    }

    // Format expiry as MM/YY
    if (field === 'expiry') {
      formattedValue = value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '$1/$2')
        .slice(0, 5)
    }

    // Limit CVV to 3-4 digits
    if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4)
    }

    const updated = {
      ...formData,
      cardDetails: { ...formData.cardDetails!, [field]: formattedValue },
    }
    setFormData(updated)
    onChange(updated)
  }

  const getCardBrandIcon = (brand: string) => {
    const brandLower = brand.toLowerCase()
    if (brandLower === 'visa') return '💳'
    if (brandLower === 'mastercard') return '💳'
    if (brandLower === 'amex') return '💳'
    if (brandLower === 'discover') return '💳'
    return '💳'
  }

  return (
    <div className="space-y-6">
      <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-neon-cyan" />
            Payment Method
          </CardTitle>
          <CardDescription>
            All transactions are secure and encrypted
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Payment Method Selection */}
          {savedCards.length > 0 && (
            <RadioGroup
              value={formData.paymentMethod}
              onValueChange={(value: 'card' | 'saved') => handleChange({ paymentMethod: value })}
            >
              <div className="space-y-3">
                {/* Saved Cards */}
                <div className="flex items-start space-x-3 p-4 border border-gray-800 rounded-lg">
                  <RadioGroupItem value="saved" id="saved" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="saved" className="text-base font-semibold cursor-pointer">
                      Use a saved card
                    </Label>
                    {formData.paymentMethod === 'saved' && (
                      <div className="mt-3 space-y-2">
                        {savedCards.map((card) => (
                          <div
                            key={card.id}
                            className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                              formData.savedCardId === card.id
                                ? 'border-neon-cyan bg-neon-cyan/5'
                                : 'border-gray-800 hover:border-gray-700'
                            }`}
                            onClick={() => handleChange({ savedCardId: card.id })}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{getCardBrandIcon(card.brand)}</span>
                              <div>
                                <div className="font-medium">
                                  {card.brand} ending in {card.last4}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  Expires {card.expiry}
                                </div>
                              </div>
                            </div>
                            {card.isDefault && (
                              <Badge variant="outline" className="text-xs">
                                Default
                              </Badge>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* New Card */}
                <div className="flex items-start space-x-3 p-4 border border-gray-800 rounded-lg">
                  <RadioGroupItem value="card" id="card" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="card" className="text-base font-semibold cursor-pointer">
                      Pay with a new card
                    </Label>
                  </div>
                </div>
              </div>
            </RadioGroup>
          )}

          {/* Card Input Fields */}
          {formData.paymentMethod === 'card' && (
            <div className="space-y-4 pt-4">
              {/* Card Number */}
              <div className="space-y-2">
                <Label htmlFor="cardNumber">
                  Card Number <span className="text-red-400">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="cardNumber"
                    value={formData.cardDetails?.number || ''}
                    onChange={(e) => handleCardDetailsChange('number', e.target.value)}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                  <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                </div>
              </div>

              {/* Cardholder Name */}
              <div className="space-y-2">
                <Label htmlFor="cardName">
                  Cardholder Name <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="cardName"
                  value={formData.cardDetails?.name || ''}
                  onChange={(e) => handleCardDetailsChange('name', e.target.value)}
                  placeholder="John Doe"
                />
              </div>

              {/* Expiry and CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cardExpiry">
                    Expiry Date <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="cardExpiry"
                    value={formData.cardDetails?.expiry || ''}
                    onChange={(e) => handleCardDetailsChange('expiry', e.target.value)}
                    placeholder="MM/YY"
                    maxLength={5}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cardCvv">
                    CVV <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="cardCvv"
                    type="password"
                    value={formData.cardDetails?.cvv || ''}
                    onChange={(e) => handleCardDetailsChange('cvv', e.target.value)}
                    placeholder="123"
                    maxLength={4}
                  />
                </div>
              </div>

              {/* Security Notice */}
              <div className="flex items-start gap-2 p-3 bg-neon-cyan/5 border border-neon-cyan/20 rounded-lg">
                <Lock className="w-4 h-4 text-neon-cyan mt-0.5 flex-shrink-0" />
                <div className="text-xs text-muted-foreground">
                  <p className="font-semibold text-neon-cyan mb-1">Secure Payment</p>
                  <p>
                    Your payment information is encrypted and processed securely through Stripe.
                    We never store your full card details.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Billing Info Notice */}
      <div className="flex items-start gap-2 p-4 bg-gray-900/50 border border-gray-800 rounded-lg">
        <div className="text-sm text-muted-foreground">
          <p>
            By completing this purchase, you agree to our{' '}
            <a href="/terms" className="text-neon-cyan hover:underline">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="/privacy" className="text-neon-cyan hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
