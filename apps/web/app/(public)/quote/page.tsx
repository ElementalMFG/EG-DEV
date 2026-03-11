/**
 * Unified Quote Generation Page
 * Single page for all quote generation flows
 */

'use client'

import { InstantQuoteWidget } from '@/components/customer/instant-quote-widget'

export default function QuotePage() {
  return (
    <div className="min-h-screen bg-mesh-dark py-16">
      <div className="container mx-auto px-4">
        <InstantQuoteWidget />
      </div>
    </div>
  )
}
