'use client'

/**
 * Payment History Component
 * PHASE4.6: Display past payments and invoices
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Receipt, Download, CreditCard, Calendar, DollarSign } from 'lucide-react'
import { format } from 'date-fns'

export interface Payment {
  id: string
  date: Date
  amount: number
  status: 'succeeded' | 'pending' | 'failed' | 'refunded'
  description: string
  invoiceId?: string
  paymentMethod: {
    brand: string
    last4: string
  }
  orderId?: string
  rentalId?: string
}

interface PaymentHistoryProps {
  payments?: Payment[]
  onDownloadInvoice?: (invoiceId: string) => void
  limit?: number
}

const mockPayments: Payment[] = [
  {
    id: 'pay_1',
    date: new Date('2025-10-01'),
    amount: 3250.00,
    status: 'succeeded',
    description: 'Rental Payment - Sound System',
    invoiceId: 'INV-2025-0423',
    paymentMethod: {
      brand: 'Visa',
      last4: '4242'
    },
    rentalId: 'R-2025-0156'
  },
  {
    id: 'pay_2',
    date: new Date('2025-09-15'),
    amount: 1875.50,
    status: 'succeeded',
    description: 'Equipment Purchase - Microphones',
    invoiceId: 'INV-2025-0398',
    paymentMethod: {
      brand: 'Mastercard',
      last4: '5555'
    },
    orderId: 'O-2025-0892'
  },
  {
    id: 'pay_3',
    date: new Date('2025-09-01'),
    amount: 7500.00,
    status: 'succeeded',
    description: 'Event Production Deposit',
    invoiceId: 'INV-2025-0367',
    paymentMethod: {
      brand: 'Visa',
      last4: '4242'
    },
    rentalId: 'R-2025-0142'
  },
  {
    id: 'pay_4',
    date: new Date('2025-08-20'),
    amount: 450.00,
    status: 'refunded',
    description: 'Rental Cancellation Refund',
    invoiceId: 'INV-2025-0345',
    paymentMethod: {
      brand: 'Visa',
      last4: '4242'
    },
    rentalId: 'R-2025-0128'
  },
  {
    id: 'pay_5',
    date: new Date('2025-08-10'),
    amount: 2100.00,
    status: 'succeeded',
    description: 'Lighting Package Rental',
    invoiceId: 'INV-2025-0312',
    paymentMethod: {
      brand: 'Mastercard',
      last4: '5555'
    },
    rentalId: 'R-2025-0115'
  }
]

export function PaymentHistory({
  payments = mockPayments,
  onDownloadInvoice,
  limit
}: PaymentHistoryProps) {
  const displayedPayments = limit ? payments.slice(0, limit) : payments

  const getStatusColor = (status: Payment['status']) => {
    switch (status) {
      case 'succeeded':
        return 'bg-neon-green/20 text-neon-green border-neon-green/50'
      case 'pending':
        return 'bg-neon-orange/20 text-neon-orange border-neon-orange/50'
      case 'failed':
        return 'bg-red-500/20 text-red-400 border-red-500/50'
      case 'refunded':
        return 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50'
    }
  }

  const getStatusLabel = (status: Payment['status']) => {
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  const totalPaid = payments
    .filter(p => p.status === 'succeeded')
    .reduce((sum, p) => sum + p.amount, 0)

  const totalRefunded = payments
    .filter(p => p.status === 'refunded')
    .reduce((sum, p) => sum + p.amount, 0)

  return (
    <Card className="border-neon-cyan/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-neon-cyan" />
              Payment History
            </CardTitle>
            <CardDescription>
              View your past transactions and download invoices
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">Total Paid</div>
            <div className="text-2xl font-bold text-neon-green">
              ${totalPaid.toLocaleString()}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 border border-gray-800 rounded-lg bg-black/20">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <DollarSign className="w-4 h-4" />
              Total Transactions
            </div>
            <div className="text-2xl font-bold">{payments.length}</div>
          </div>
          <div className="p-4 border border-gray-800 rounded-lg bg-black/20">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <Calendar className="w-4 h-4" />
              This Month
            </div>
            <div className="text-2xl font-bold text-neon-green">
              {payments.filter(p => {
                const now = new Date()
                return p.date.getMonth() === now.getMonth() && p.date.getFullYear() === now.getFullYear()
              }).length}
            </div>
          </div>
          <div className="p-4 border border-gray-800 rounded-lg bg-black/20">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <Receipt className="w-4 h-4" />
              Refunded
            </div>
            <div className="text-2xl font-bold text-neon-cyan">
              ${totalRefunded.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Payment List */}
        <div className="space-y-3">
          {displayedPayments.length === 0 ? (
            <div className="text-center py-12">
              <Receipt className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-400 mb-2">
                No Payment History
              </h3>
              <p className="text-sm text-muted-foreground">
                Your payment transactions will appear here
              </p>
            </div>
          ) : (
            displayedPayments.map((payment) => (
              <div
                key={payment.id}
                className="p-4 border border-gray-800 rounded-lg bg-black/20 hover:bg-black/40 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold">{payment.description}</span>
                      <Badge
                        variant="outline"
                        className={getStatusColor(payment.status)}
                      >
                        {getStatusLabel(payment.status)}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {format(payment.date, 'MMM d, yyyy')}
                      </div>
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        {payment.paymentMethod.brand} •••• {payment.paymentMethod.last4}
                      </div>
                      {payment.invoiceId && (
                        <div className="flex items-center gap-2">
                          <Receipt className="w-4 h-4" />
                          {payment.invoiceId}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 ml-4">
                    <div className="text-right">
                      <div className={`text-xl font-bold ${
                        payment.status === 'refunded' ? 'text-neon-cyan' : 'text-neon-green'
                      }`}>
                        {payment.status === 'refunded' ? '-' : ''}${payment.amount.toLocaleString()}
                      </div>
                    </div>
                    {payment.invoiceId && onDownloadInvoice && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDownloadInvoice(payment.invoiceId!)}
                        className="text-neon-cyan hover:text-neon-cyan hover:bg-neon-cyan/10"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* View More */}
        {limit && payments.length > limit && (
          <div className="text-center mt-6">
            <Button variant="outline" className="border-gray-700">
              View All Transactions ({payments.length})
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
