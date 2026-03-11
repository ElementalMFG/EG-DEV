'use client'

/**
 * Past Quotes Component
 * PHASE4.4: Displays historical quotes (approved, declined, expired) for reference
 */

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FileText, Eye, Download } from 'lucide-react'
import { format } from 'date-fns'
import type { Quote } from './active-quotes'

interface PastQuotesProps {
  quotes?: Quote[]
  onViewDetails?: (quoteId: string) => void
  onDownloadPDF?: (quoteId: string) => void
}

const mockPastQuotes: Quote[] = [
  {
    id: 'q3',
    quoteNumber: 'Q-2025-0035',
    type: 'equipment_rental',
    status: 'approved',
    createdAt: new Date('2025-09-20'),
    expiresAt: new Date('2025-09-30'),
    startDate: new Date('2025-10-05'),
    endDate: new Date('2025-10-07'),
    totalAmount: 3250.00,
    items: [],
    terms: 'Standard rental terms'
  },
  {
    id: 'q4',
    quoteNumber: 'Q-2025-0028',
    type: 'custom',
    status: 'declined',
    createdAt: new Date('2025-09-10'),
    expiresAt: new Date('2025-09-20'),
    startDate: new Date('2025-09-25'),
    endDate: new Date('2025-09-26'),
    totalAmount: 8900.00,
    items: [],
    terms: 'Custom installation terms'
  },
  {
    id: 'q5',
    quoteNumber: 'Q-2025-0022',
    type: 'event_production',
    status: 'expired',
    createdAt: new Date('2025-08-15'),
    expiresAt: new Date('2025-08-30'),
    startDate: new Date('2025-09-10'),
    endDate: new Date('2025-09-12'),
    totalAmount: 12500.00,
    items: [],
    terms: 'Event production package'
  }
]

export function PastQuotes({
  quotes = mockPastQuotes,
  onViewDetails,
  onDownloadPDF
}: PastQuotesProps) {
  const getStatusColor = (status: Quote['status']) => {
    switch (status) {
      case 'approved':
        return 'bg-neon-green/20 text-neon-green border-neon-green/50'
      case 'declined':
        return 'bg-red-500/20 text-red-400 border-red-500/50'
      case 'expired':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50'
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

  if (quotes.length === 0) {
    return (
      <Card className="border-gray-800 bg-card/50">
        <CardContent className="py-12">
          <div className="text-center space-y-4">
            <FileText className="w-16 h-16 text-gray-600 mx-auto" />
            <div>
              <h3 className="text-xl font-semibold text-gray-400 mb-2">No Past Quotes</h3>
              <p className="text-sm text-muted-foreground">
                Your quote history will appear here.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {quotes.map((quote) => (
        <Card key={quote.id} className="border-gray-800 bg-card/30 hover:bg-card/50 transition-colors">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-semibold">{quote.quoteNumber}</span>
                  <Badge
                    variant="outline"
                    className={getStatusColor(quote.status)}
                  >
                    {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                  </Badge>
                  <Badge variant="secondary" className="text-muted-foreground">
                    {getTypeLabel(quote.type)}
                  </Badge>
                </div>

                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <span>Created: {format(quote.createdAt, 'MMM d, yyyy')}</span>
                  <span>Event: {format(quote.startDate, 'MMM d, yyyy')}</span>
                  <span className="font-semibold text-white">
                    ${quote.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewDetails?.(quote.id)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDownloadPDF?.(quote.id)}
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
