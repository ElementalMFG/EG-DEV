'use client'

/**
 * Checkout Page
 * PHASE5.2: Multi-step checkout flow for sales and rentals
 */

import { useState, useEffect } from 'react'
import { useCartStore } from '@/stores/cart-store'
import { useRouter } from 'next/navigation'
import { CheckoutStepper, type CheckoutStep } from '@/components/checkout/checkout-stepper'
import { CustomerInfoForm, type CustomerInfo } from '@/components/checkout/customer-info-form'
import { ShippingForm, type ShippingInfo } from '@/components/checkout/shipping-form'
import { StripeCheckoutForm } from '@/components/checkout/stripe-checkout-form'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ArrowRight, Lock } from 'lucide-react'
import { format } from 'date-fns'

const CHECKOUT_STEPS: CheckoutStep[] = [
  { id: 'customer', name: 'Contact', description: 'Your information' },
  { id: 'shipping', name: 'Delivery', description: 'Shipping details' },
  { id: 'payment', name: 'Payment', description: 'Secure checkout' },
]

// Force dynamic rendering
export const dynamic = 'force-dynamic'

export default function CheckoutPage() {
  const router = useRouter()
  const [isHydrated, setIsHydrated] = useState(false)

  const {
    items,
    getTotal,
    getTotalSales,
    getTotalRentals,
    getSalesItems,
    getRentalItems,
    clear,
  } = useCartStore()

  const [currentStep, setCurrentStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)

  // Wait for client-side hydration
  useEffect(() => {
    setIsHydrated(true)
  }, [])

  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    companyName: '',
    createAccount: false,
    password: '',
  })

  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    deliveryMethod: 'delivery',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'US',
    },
    shippingMethod: 'standard',
  })

  const total = getTotal()
  const salesTotal = getTotalSales()
  const rentalsTotal = getTotalRentals()
  const salesItems = getSalesItems()
  const rentalItems = getRentalItems()
  const hasSales = salesItems.length > 0
  const hasRentals = rentalItems.length > 0

  // Redirect if cart is empty (only after hydration)
  useEffect(() => {
    if (isHydrated && items.length === 0) {
      router.push('/')
    }
  }, [isHydrated, items.length, router])

  // Show loading during hydration
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-mesh-dark py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-cyan mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading checkout...</p>
        </div>
      </div>
    )
  }

  // Redirect if cart is empty (after hydration)
  if (items.length === 0) {
    return null
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  const calculateShippingCost = (): number => {
    if (shippingInfo.deliveryMethod === 'pickup' || !hasSales) return 0
    if (shippingInfo.shippingMethod === 'standard') return 0
    if (shippingInfo.shippingMethod === 'express') return 29.99
    if (shippingInfo.shippingMethod === 'overnight') return 59.99
    return 0
  }

  const shippingCost = calculateShippingCost()
  const grandTotal = total + shippingCost

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePaymentSuccess = async (paymentIntentId: string) => {
    setIsProcessing(true)

    try {
      const response = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentIntentId,
          items: items.map((item) => ({
            equipmentId: item.equipmentId,
            name: item.equipmentName,
            type: item.type,
            quantity: item.quantity,
            price: item.type === 'sale' ? (item.price || 0) : calculateRentalPrice(item),
            rentalStartDate: item.rentalStartDate,
            rentalEndDate: item.rentalEndDate,
          })),
          customerInfo: {
            firstName: customerInfo.firstName,
            lastName: customerInfo.lastName,
            email: customerInfo.email,
            phone: customerInfo.phone,
            companyName: customerInfo.companyName,
          },
          shippingInfo: {
            deliveryMethod: shippingInfo.deliveryMethod,
            address: shippingInfo.address,
            shippingMethod: shippingInfo.shippingMethod,
          },
          total: grandTotal,
          shippingCost,
        }),
      })

      const data = await response.json()

      if (data.success) {
        // Store order data for success page
        sessionStorage.setItem('lastOrder', JSON.stringify(data.order))

        // Clear cart
        clear()

        // Redirect to success page
        router.push('/checkout/success')
      } else {
        throw new Error(data.error || 'Order creation failed')
      }
    } catch (error) {
      console.error('Order creation error:', error)
      alert('There was an error creating your order. Please contact support with payment confirmation.')
    } finally {
      setIsProcessing(false)
    }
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

  const isStepValid = (): boolean => {
    if (currentStep === 1) {
      return !!(
        customerInfo.firstName &&
        customerInfo.lastName &&
        customerInfo.email &&
        customerInfo.phone
      )
    }
    if (currentStep === 2) {
      if (shippingInfo.deliveryMethod === 'delivery') {
        return !!(
          shippingInfo.address?.street &&
          shippingInfo.address?.city &&
          shippingInfo.address?.state &&
          shippingInfo.address?.zipCode
        )
      }
      return true
    }
    return true
  }

  return (
    <div className="min-h-screen bg-mesh-dark py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-2">
            Secure Checkout
          </h1>
          <p className="text-muted-foreground">
            Complete your order securely with Stripe payment processing
          </p>
        </div>

        <CheckoutStepper steps={CHECKOUT_STEPS} currentStep={currentStep} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Checkout Form */}
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <CustomerInfoForm
                initialData={customerInfo}
                onChange={setCustomerInfo}
                isLoggedIn={false}
              />
            )}

            {currentStep === 2 && (
              <ShippingForm
                initialData={shippingInfo}
                onChange={setShippingInfo}
                hasSales={hasSales}
                hasRentals={hasRentals}
              />
            )}

            {currentStep === 3 && (
              <StripeCheckoutForm
                amount={grandTotal}
                customerInfo={{
                  email: customerInfo.email,
                  name: `${customerInfo.firstName} ${customerInfo.lastName}`,
                }}
                shippingInfo={shippingInfo}
                onSuccess={handlePaymentSuccess}
              />
            )}

            {currentStep < 3 && (
              <div className="flex items-center justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>

                <Button
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className="bg-neon-cyan text-black hover:bg-neon-cyan/90 gap-2"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            )}

            {isProcessing && (
              <div className="mt-8 p-6 bg-neon-cyan/10 border border-neon-cyan/50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-cyan"></div>
                  <div>
                    <p className="font-semibold text-neon-cyan">Processing your order...</p>
                    <p className="text-sm text-muted-foreground">Please don't close this page</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-gray-800 bg-card/50 backdrop-blur-sm sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Sales Items */}
                  {salesItems.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-neon-green/20 text-neon-green border-neon-green/50">
                          Purchase
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {salesItems.length} {salesItems.length === 1 ? 'item' : 'items'}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {salesItems.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {item.equipmentName} x{item.quantity}
                            </span>
                            <span>{formatCurrency((item.price || 0) * item.quantity)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Rental Items */}
                  {rentalItems.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-neon-orange/20 text-neon-orange border-neon-orange/50">
                          Rental
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {rentalItems.length} {rentalItems.length === 1 ? 'item' : 'items'}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {rentalItems.map((item) => {
                          const price = calculateRentalPrice(item)
                          return (
                            <div key={item.id} className="text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  {item.equipmentName} x{item.quantity}
                                </span>
                                <span>{formatCurrency(price)}</span>
                              </div>
                              {item.rentalStartDate && item.rentalEndDate && (
                                <div className="text-xs text-neon-orange">
                                  {format(new Date(item.rentalStartDate), 'MMM d')} -{' '}
                                  {format(new Date(item.rentalEndDate), 'MMM d')}
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  <Separator className="bg-gray-800" />

                  {/* Totals */}
                  <div className="space-y-2">
                    {salesTotal > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Sales Subtotal:</span>
                        <span className="text-neon-green">{formatCurrency(salesTotal)}</span>
                      </div>
                    )}
                    {rentalsTotal > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Rentals Subtotal:</span>
                        <span className="text-neon-orange">{formatCurrency(rentalsTotal)}</span>
                      </div>
                    )}
                    {shippingCost > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping:</span>
                        <span>{formatCurrency(shippingCost)}</span>
                      </div>
                    )}
                  </div>

                  <Separator className="bg-gray-800" />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-neon-cyan">{formatCurrency(grandTotal)}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
        </div>
      </div>
    </div>
  )
}
