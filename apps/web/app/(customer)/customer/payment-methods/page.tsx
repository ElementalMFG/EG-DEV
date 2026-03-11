/**
 * Payment Methods Page
 * PHASE4.6: Manage saved payment methods and view payment history
 */

'use client'

import { useState, useEffect } from 'react'
import { PaymentMethodsManager } from '@/components/customer/payment-methods-manager'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CreditCard, Receipt } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'

export default function PaymentMethodsPage() {
  const [activeTab, setActiveTab] = useState('methods')
  const [customerId, setCustomerId] = useState<string | null>(null)

  useEffect(() => {
    fetchCustomerId()
  }, [])

  const fetchCustomerId = async () => {
    const { data: { session } } = await supabase.auth.getSession()

    if (session) {
      const { data: customer } = await supabase
        .from('customers')
        .select('id')
        .eq('user_id', session.user.id)
        .single<any>()

      if (customer) {
        setCustomerId(customer.id)
      }
    }
  }

  const handleAddPaymentMethod = () => {
    // TODO: Open Stripe Elements modal for adding payment method
    alert('Opening payment method form... (Stripe Elements integration needed)')
  }

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-2">
          Payment Methods
        </h1>
        <p className="text-muted-foreground">
          Manage your payment methods and view transaction history
        </p>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-gray-900/50 border border-gray-800">
          <TabsTrigger
            value="methods"
            className="data-[state=active]:bg-neon-green/20 data-[state=active]:text-neon-green"
          >
            <CreditCard className="w-4 h-4 mr-2" />
            Payment Methods
          </TabsTrigger>
          <TabsTrigger
            value="history"
            className="data-[state=active]:bg-neon-cyan/20 data-[state=active]:text-neon-cyan"
          >
            <Receipt className="w-4 h-4 mr-2" />
            Payment History
          </TabsTrigger>
        </TabsList>

        {/* Payment Methods Tab */}
        <TabsContent value="methods" className="space-y-6">
          <div className="max-w-4xl">
            {customerId ? (
              <PaymentMethodsManager
                customerId={customerId}
                onAddPaymentMethod={handleAddPaymentMethod}
              />
            ) : (
              <div className="p-12 text-center text-muted-foreground">
                Loading...
              </div>
            )}
          </div>

          <div className="max-w-4xl">
            <div className="p-6 border border-gray-800 rounded-lg bg-card/30">
              <h3 className="font-semibold mb-2">Need Help?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                If you're having trouble adding a payment method or have questions about billing,
                our support team is here to help.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/customer/support"
                  className="text-sm text-neon-cyan hover:underline"
                >
                  Contact Support →
                </a>
                <span className="text-muted-foreground">•</span>
                <a
                  href="#"
                  className="text-sm text-neon-cyan hover:underline"
                >
                  Payment FAQs →
                </a>
                <span className="text-muted-foreground">•</span>
                <a
                  href="#"
                  className="text-sm text-neon-cyan hover:underline"
                >
                  Billing Policies →
                </a>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Payment History Tab */}
        <TabsContent value="history" className="space-y-6">
          <div className="p-12 text-center text-muted-foreground">
            Payment history coming soon...
          </div>
        </TabsContent>
      </Tabs>

      {/* Security Notice */}
      <div className="max-w-4xl mt-8 p-6 border border-neon-cyan/30 rounded-lg bg-neon-cyan/5">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30">
            <CreditCard className="w-6 h-6 text-neon-cyan" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-neon-cyan mb-2">
              Your Payment Security
            </h3>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>
                All payment information is securely processed and encrypted by Stripe,
                a certified PCI Service Provider Level 1 - the highest level of security in the payments industry.
              </p>
              <p>
                We never store your full credit card number on our servers. Only tokenized payment
                references are saved for your convenience.
              </p>
              <ul className="list-disc list-inside mt-3 space-y-1 text-xs">
                <li>256-bit SSL encryption for all transactions</li>
                <li>PCI DSS Level 1 compliant payment processing</li>
                <li>Fraud detection and prevention systems</li>
                <li>Two-factor authentication available for added security</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
