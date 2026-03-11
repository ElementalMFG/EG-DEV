/**
 * Payment Methods Manager Component
 * Display and manage saved payment methods with Stripe
 */

'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CreditCard, Plus, Trash2, Check, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PaymentMethod {
  id: string
  type: string
  card: {
    brand: string
    last4: string
    expMonth: number
    expYear: number
  }
  isDefault: boolean
  createdAt: string
}

interface PaymentMethodsManagerProps {
  customerId: string
  onAddPaymentMethod?: () => void
}

export function PaymentMethodsManager({ customerId, onAddPaymentMethod }: PaymentMethodsManagerProps) {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [settingDefaultId, setSettingDefaultId] = useState<string | null>(null)

  useEffect(() => {
    fetchPaymentMethods()
  }, [customerId])

  const fetchPaymentMethods = async () => {
    try {
      const response = await fetch(`/api/customers/${customerId}/payment-methods`)
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setPaymentMethods(data.paymentMethods || [])
    } catch (error) {
      console.error('Error fetching payment methods:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (paymentMethodId: string) => {
    if (!confirm('Are you sure you want to delete this payment method?')) {
      return
    }

    setDeletingId(paymentMethodId)
    try {
      const response = await fetch(
        `/api/customers/${customerId}/payment-methods?paymentMethodId=${paymentMethodId}`,
        { method: 'DELETE' }
      )

      if (!response.ok) throw new Error('Failed to delete')

      // Remove from local state
      setPaymentMethods((prev) => prev.filter((pm) => pm.id !== paymentMethodId))
    } catch (error) {
      console.error('Error deleting payment method:', error)
      alert('Failed to delete payment method')
    } finally {
      setDeletingId(null)
    }
  }

  const handleSetDefault = async (paymentMethodId: string) => {
    setSettingDefaultId(paymentMethodId)
    try {
      const response = await fetch(`/api/customers/${customerId}/payment-methods`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentMethodId, setAsDefault: true }),
      })

      if (!response.ok) throw new Error('Failed to update')

      // Update local state
      setPaymentMethods((prev) =>
        prev.map((pm) => ({
          ...pm,
          isDefault: pm.id === paymentMethodId,
        }))
      )
    } catch (error) {
      console.error('Error setting default:', error)
      alert('Failed to set default payment method')
    } finally {
      setSettingDefaultId(null)
    }
  }

  const getCardIcon = (brand: string) => {
    return <CreditCard className="h-6 w-6" />
  }

  if (loading) {
    return (
      <Card className="border-2 border-gray-800">
        <CardContent className="p-12 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Payment Methods</h3>
          <p className="text-sm text-muted-foreground">Manage your saved cards for faster checkout</p>
        </div>
        <Button
          onClick={onAddPaymentMethod}
          className="bg-neon-green hover:bg-neon-green/90 text-black"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Card
        </Button>
      </div>

      {/* Payment Methods List */}
      {paymentMethods.length === 0 ? (
        <Card className="border-2 border-gray-800">
          <CardContent className="p-12 text-center">
            <CreditCard className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium text-white mb-2">No payment methods</h3>
            <p className="text-muted-foreground mb-4">Add a card to speed up future purchases</p>
            <Button
              onClick={onAddPaymentMethod}
              variant="outline"
              className="border-neon-green/30 hover:border-neon-green/60"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Card
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paymentMethods.map((method) => (
            <Card
              key={method.id}
              className={cn(
                'border-2 transition-all',
                method.isDefault ? 'border-neon-green/50 bg-neon-green/5' : 'border-gray-800'
              )}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getCardIcon(method.card.brand)}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-white capitalize">
                          {method.card.brand}
                        </span>
                        {method.isDefault && (
                          <Badge className="bg-neon-green text-black border-neon-green">
                            <Check className="h-3 w-3 mr-1" />
                            Default
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        •••• {method.card.last4}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(method.id)}
                    disabled={deletingId === method.id}
                    className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                  >
                    {deletingId === method.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Expires {method.card.expMonth}/{method.card.expYear}
                  </span>
                  {!method.isDefault && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSetDefault(method.id)}
                      disabled={settingDefaultId === method.id}
                      className="text-neon-cyan hover:text-neon-cyan/80"
                    >
                      {settingDefaultId === method.id ? (
                        <Loader2 className="h-3 w-3 animate-spin mr-2" />
                      ) : null}
                      Set as Default
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
