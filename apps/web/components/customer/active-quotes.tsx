'use client'

/**
 * Active Quotes Component
 * PHASE4.4: Displays active quotes with expiration countdown, accept/decline actions
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  MessageSquare,
  Download,
  Calendar,
  DollarSign
} from 'lucide-react'
import { format, differenceInDays, differenceInHours } from 'date-fns'

export interface Quote {
  id: string
  quoteNumber: string
  type: 'equipment_rental' | 'event_production' | 'custom'
  status: 'pending' | 'approved' | 'declined' | 'expired'
  createdAt: Date
  expiresAt: Date
  startDate: Date
  endDate: Date
  totalAmount: number
  deposit?: number
  items: QuoteItem[]
  terms: string
  notes?: string
  unreadMessages?: number
}

export interface QuoteItem {
  id: string
  name: string
  description: string
  quantity: number
  unitPrice: number
  totalPrice: number
  category: 'audio' | 'lighting' | 'stage' | 'video' | 'labor' | 'other'
}

interface ActiveQuotesProps {
  quotes?: Quote[]
  onAccept?: (quoteId: string) => void
  onDecline?: (quoteId: string) => void
  onViewDetails?: (quoteId: string) => void
  onDownloadPDF?: (quoteId: string) => void
}

const mockQuotes: Quote[] = [
  {
    id: 'q1',
    quoteNumber: 'Q-2025-0042',
    type: 'event_production',
    status: 'pending',
    createdAt: new Date('2025-10-05'),
    expiresAt: new Date('2025-10-15'),
    startDate: new Date('2025-10-20'),
    endDate: new Date('2025-10-22'),
    totalAmount: 15750.00,
    deposit: 7875.00,
    items: [
      {
        id: 'i1',
        name: 'Yamaha QL5 Digital Mixer',
        description: '32-channel digital mixing console',
        quantity: 2,
        unitPrice: 350,
        totalPrice: 700,
        category: 'audio'
      },
      {
        id: 'i2',
        name: 'L-Acoustics K2 Line Array',
        description: 'Main PA system with subs',
        quantity: 1,
        unitPrice: 4500,
        totalPrice: 4500,
        category: 'audio'
      },
      {
        id: 'i3',
        name: 'Martin MAC Quantum Wash',
        description: 'LED wash fixtures',
        quantity: 12,
        unitPrice: 180,
        totalPrice: 2160,
        category: 'lighting'
      },
      {
        id: 'i4',
        name: 'Event Production Crew',
        description: '3-day setup, operation, and teardown',
        quantity: 3,
        unitPrice: 2800,
        totalPrice: 8400,
        category: 'labor'
      }
    ],
    terms: 'Payment terms: 50% deposit due upon acceptance, balance due 7 days before event. Cancellation policy: Full refund if cancelled 30+ days before event, 50% refund 14-29 days, no refund <14 days.',
    notes: 'Includes delivery, setup, and teardown. Sound engineer included for all 3 days.',
    unreadMessages: 2
  },
  {
    id: 'q2',
    quoteNumber: 'Q-2025-0038',
    type: 'equipment_rental',
    status: 'pending',
    createdAt: new Date('2025-10-01'),
    expiresAt: new Date('2025-10-12'),
    startDate: new Date('2025-10-18'),
    endDate: new Date('2025-10-19'),
    totalAmount: 2450.00,
    items: [
      {
        id: 'i5',
        name: 'Pioneer CDJ-3000',
        description: 'Professional DJ media player',
        quantity: 2,
        unitPrice: 200,
        totalPrice: 400,
        category: 'audio'
      },
      {
        id: 'i6',
        name: 'DJM-A9 Mixer',
        description: '4-channel DJ mixer',
        quantity: 1,
        unitPrice: 250,
        totalPrice: 250,
        category: 'audio'
      },
      {
        id: 'i7',
        name: 'QSC K12.2 Speakers',
        description: 'Powered PA speakers',
        quantity: 4,
        unitPrice: 125,
        totalPrice: 500,
        category: 'audio'
      }
    ],
    terms: 'Standard rental terms apply. Equipment must be returned in same condition.',
    unreadMessages: 0
  }
]

export function ActiveQuotes({
  quotes = mockQuotes,
  onAccept,
  onDecline,
  onViewDetails,
  onDownloadPDF
}: ActiveQuotesProps) {
  const [expandedQuote, setExpandedQuote] = useState<string | null>(null)

  const getTimeRemaining = (expiresAt: Date) => {
    const days = differenceInDays(expiresAt, new Date())
    const hours = differenceInHours(expiresAt, new Date()) % 24

    if (days > 0) {
      return `${days} day${days === 1 ? '' : 's'} ${hours}h remaining`
    } else if (hours > 0) {
      return `${hours} hour${hours === 1 ? '' : 's'} remaining`
    } else {
      return 'Expiring soon'
    }
  }

  const getTypeLabel = (type: Quote['type']) => {
    switch (type) {
      case 'equipment_rental':
        return 'Equipment Rental'
      case 'event_production':
        return 'Event Production'
      case 'custom':
        return 'Custom Solution'
    }
  }

  const activeQuotes = quotes.filter(q => q.status === 'pending')

  if (activeQuotes.length === 0) {
    return (
      <Card className="border-gray-800 bg-card/50">
        <CardContent className="py-12">
          <div className="text-center space-y-4">
            <FileText className="w-16 h-16 text-gray-600 mx-auto" />
            <div>
              <h3 className="text-xl font-semibold text-gray-400 mb-2">No Active Quotes</h3>
              <p className="text-sm text-muted-foreground">
                You don't have any pending quotes at the moment.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {activeQuotes.map((quote) => {
        const isExpanded = expandedQuote === quote.id
        const daysUntilExpiry = differenceInDays(quote.expiresAt, new Date())
        const isExpiringSoon = daysUntilExpiry <= 3

        return (
          <Card
            key={quote.id}
            className={`border-2 transition-all ${
              isExpiringSoon
                ? 'border-neon-orange/40 bg-neon-orange/5'
                : 'border-neon-green/20 bg-card/50'
            }`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <CardTitle className="text-xl">{quote.quoteNumber}</CardTitle>
                    <Badge variant="outline" className="border-neon-cyan text-neon-cyan">
                      {getTypeLabel(quote.type)}
                    </Badge>
                    {quote.unreadMessages && quote.unreadMessages > 0 && (
                      <Badge variant="default" className="bg-neon-orange">
                        {quote.unreadMessages} new message{quote.unreadMessages > 1 ? 's' : ''}
                      </Badge>
                    )}
                  </div>
                  <CardDescription>
                    Created {format(quote.createdAt, 'MMM d, yyyy')}
                  </CardDescription>
                </div>

                <div className="text-right">
                  <div className="text-3xl font-bold bg-gradient-neon bg-clip-text text-transparent">
                    ${quote.totalAmount.toLocaleString()}
                  </div>
                  {quote.deposit && (
                    <div className="text-sm text-muted-foreground">
                      ${quote.deposit.toLocaleString()} deposit
                    </div>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Expiration Warning */}
              {isExpiringSoon && (
                <div className="flex items-center gap-2 p-3 border border-neon-orange/40 bg-neon-orange/10 rounded-lg">
                  <Clock className="w-5 h-5 text-neon-orange" />
                  <span className="text-sm font-medium text-neon-orange">
                    {getTimeRemaining(quote.expiresAt)} - Action required
                  </span>
                </div>
              )}

              {/* Event Dates */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>
                  {format(quote.startDate, 'MMM d')} - {format(quote.endDate, 'MMM d, yyyy')}
                </span>
              </div>

              {/* Quote Items Summary */}
              <div className="space-y-2">
                <button
                  onClick={() => setExpandedQuote(isExpanded ? null : quote.id)}
                  className="text-sm font-medium text-neon-cyan hover:underline"
                >
                  {isExpanded ? 'Hide' : 'Show'} {quote.items.length} item{quote.items.length > 1 ? 's' : ''}
                </button>

                {isExpanded && (
                  <div className="space-y-2 mt-4">
                    {quote.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between p-3 border border-gray-800 rounded-lg bg-black/20"
                      >
                        <div className="flex-1">
                          <div className="font-medium">{item.name}</div>
                          <div className="text-sm text-muted-foreground">{item.description}</div>
                          <div className="text-sm text-gray-400 mt-1">
                            Qty: {item.quantity} × ${item.unitPrice.toLocaleString()}
                          </div>
                        </div>
                        <div className="text-right font-semibold">
                          ${item.totalPrice.toLocaleString()}
                        </div>
                      </div>
                    ))}

                    {quote.notes && (
                      <div className="p-3 border border-gray-800 rounded-lg bg-black/20">
                        <div className="text-sm font-medium mb-1">Notes:</div>
                        <div className="text-sm text-muted-foreground">{quote.notes}</div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-800">
                <Button
                  variant="default"
                  className="bg-neon-green text-black hover:bg-neon-green/90"
                  onClick={() => onAccept?.(quote.id)}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Accept Quote
                </Button>

                <Button
                  variant="outline"
                  className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                  onClick={() => onDecline?.(quote.id)}
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Decline
                </Button>

                <Button
                  variant="outline"
                  className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                  onClick={() => onViewDetails?.(quote.id)}
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Questions
                  {quote.unreadMessages ? ` (${quote.unreadMessages})` : ''}
                </Button>

                <Button
                  variant="ghost"
                  onClick={() => onDownloadPDF?.(quote.id)}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
