'use client'

/**
 * Payment Methods List Component
 * PHASE4.6: Display and manage saved payment methods (Stripe)
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  CreditCard,
  Trash2,
  Check,
  Star,
  AlertCircle,
  Plus
} from 'lucide-react'

export interface PaymentMethod {
  id: string
  type: 'card'
  brand: 'visa' | 'mastercard' | 'amex' | 'discover' | 'other'
  last4: string
  expiryMonth: number
  expiryYear: number
  isDefault: boolean
  billingName: string
  createdAt: Date
}

interface PaymentMethodsListProps {
  methods?: PaymentMethod[]
  onSetDefault?: (methodId: string) => void
  onDelete?: (methodId: string) => void
  onAddNew?: () => void
}

const mockMethods: PaymentMethod[] = [
  {
    id: 'pm_1',
    type: 'card',
    brand: 'visa',
    last4: '4242',
    expiryMonth: 12,
    expiryYear: 2025,
    isDefault: true,
    billingName: 'John Doe',
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'pm_2',
    type: 'card',
    brand: 'mastercard',
    last4: '5555',
    expiryMonth: 8,
    expiryYear: 2026,
    isDefault: false,
    billingName: 'John Doe',
    createdAt: new Date('2024-06-20')
  }
]

export function PaymentMethodsList({
  methods = mockMethods,
  onSetDefault,
  onDelete,
  onAddNew
}: PaymentMethodsListProps) {

  const getBrandIcon = (brand: PaymentMethod['brand']) => {
    // In production, use actual card brand logos
    const brandColors = {
      visa: 'text-blue-500',
      mastercard: 'text-orange-500',
      amex: 'text-green-500',
      discover: 'text-purple-500',
      other: 'text-gray-500'
    }
    return brandColors[brand]
  }

  const getBrandName = (brand: PaymentMethod['brand']) => {
    return brand.charAt(0).toUpperCase() + brand.slice(1)
  }

  const isExpiringSoon = (method: PaymentMethod) => {
    const now = new Date()
    const expiry = new Date(method.expiryYear, method.expiryMonth - 1)
    const monthsUntilExpiry = (expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24 * 30)
    return monthsUntilExpiry <= 2 && monthsUntilExpiry > 0
  }

  const isExpired = (method: PaymentMethod) => {
    const now = new Date()
    const expiry = new Date(method.expiryYear, method.expiryMonth - 1)
    return expiry < now
  }

  const handleDelete = (methodId: string) => {
    if (confirm('Are you sure you want to remove this payment method? This action cannot be undone.')) {
      onDelete?.(methodId)
    }
  }

  return (
    <Card className="border-neon-green/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-neon-green" />
              Saved Payment Methods
            </CardTitle>
            <CardDescription>
              Manage your saved cards for faster checkout
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-neon-green/50 text-neon-green hover:bg-neon-green/10"
            onClick={onAddNew}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Card
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {methods.length === 0 ? (
            <div className="text-center py-12">
              <CreditCard className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-400 mb-2">
                No Payment Methods
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Add a payment method to make checkout faster and easier
              </p>
              <Button
                variant="outline"
                className="border-neon-green/50 text-neon-green hover:bg-neon-green/10"
                onClick={onAddNew}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Card
              </Button>
            </div>
          ) : (
            methods.map((method) => {
              const expiring = isExpiringSoon(method)
              const expired = isExpired(method)

              return (
                <div
                  key={method.id}
                  className={`p-4 border rounded-lg transition-all ${
                    method.isDefault
                      ? 'border-neon-green/40 bg-neon-green/5'
                      : expired
                      ? 'border-red-500/40 bg-red-500/5'
                      : expiring
                      ? 'border-neon-orange/40 bg-neon-orange/5'
                      : 'border-gray-800 bg-black/20'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      {/* Card Icon */}
                      <div className={`p-3 rounded-lg border ${
                        method.isDefault
                          ? 'border-neon-green/40 bg-neon-green/10'
                          : 'border-gray-800 bg-black/40'
                      }`}>
                        <CreditCard className={`w-6 h-6 ${getBrandIcon(method.brand)}`} />
                      </div>

                      {/* Card Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">
                            {getBrandName(method.brand)} •••• {method.last4}
                          </span>
                          {method.isDefault && (
                            <Badge className="bg-neon-green text-black">
                              <Star className="w-3 h-3 mr-1" />
                              Default
                            </Badge>
                          )}
                          {expired && (
                            <Badge variant="destructive" className="bg-red-500/20 text-red-400 border-red-500/50">
                              <AlertCircle className="w-3 h-3 mr-1" />
                              Expired
                            </Badge>
                          )}
                          {expiring && !expired && (
                            <Badge className="bg-neon-orange/20 text-neon-orange border-neon-orange/50">
                              <AlertCircle className="w-3 h-3 mr-1" />
                              Expiring Soon
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground space-y-1">
                          <div>Expires: {method.expiryMonth.toString().padStart(2, '0')}/{method.expiryYear}</div>
                          <div>Name: {method.billingName}</div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 mt-3">
                          {!method.isDefault && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => onSetDefault?.(method.id)}
                              className="border-neon-green/50 text-neon-green hover:bg-neon-green/10"
                            >
                              <Check className="w-4 h-4 mr-1" />
                              Set as Default
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(method.id)}
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            disabled={method.isDefault && methods.length > 1}
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Remove
                          </Button>
                        </div>

                        {method.isDefault && methods.length > 1 && (
                          <p className="text-xs text-muted-foreground mt-2">
                            Set another card as default before removing this one
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Security Notice */}
        <div className="mt-6 p-4 border border-gray-800 rounded-lg bg-black/20">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30">
              <CreditCard className="w-5 h-5 text-neon-cyan" />
            </div>
            <div className="flex-1 text-sm">
              <div className="font-semibold text-neon-cyan mb-1">Secure Payment Processing</div>
              <p className="text-muted-foreground">
                Your payment information is securely stored and encrypted by Stripe. We never store your full card number.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
