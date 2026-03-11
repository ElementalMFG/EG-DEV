/**
 * Customer Quotes Page
 * PHASE4.4: Request and manage quotes for equipment, services, and events
 */

'use client'

import { useState } from 'react'
import { QuoteRequestForm } from '@/components/customer/quote-request-form'
import { ActiveQuotes } from '@/components/customer/active-quotes'
import { PastQuotes } from '@/components/customer/past-quotes'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FileText, Clock, CheckCircle } from 'lucide-react'

export default function QuotesPage() {
  const [activeTab, setActiveTab] = useState('active')

  // Mock counts
  const activeQuotesCount = 2
  const pastQuotesCount = 3

  const handleAcceptQuote = (quoteId: string) => {
    console.log('Accepting quote:', quoteId)
    // TODO: Implement accept quote API call
    alert('Quote accepted! You will receive a confirmation email shortly.')
  }

  const handleDeclineQuote = (quoteId: string) => {
    console.log('Declining quote:', quoteId)
    // TODO: Implement decline quote API call
    if (confirm('Are you sure you want to decline this quote?')) {
      alert('Quote declined.')
    }
  }

  const handleViewDetails = (quoteId: string) => {
    console.log('Viewing quote details:', quoteId)
    // TODO: Open quote detail modal or navigate to detail page
  }

  const handleDownloadPDF = (quoteId: string) => {
    console.log('Downloading PDF for quote:', quoteId)
    // TODO: Implement PDF download
    alert('PDF download would start here')
  }

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-2">
          Quotes
        </h1>
        <p className="text-muted-foreground">
          Request quotes and manage proposals for your equipment and event needs
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="border-neon-green/20 bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Active Quotes</div>
                <div className="text-3xl font-bold text-neon-green">{activeQuotesCount}</div>
              </div>
              <Clock className="w-12 h-12 text-neon-green/30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-neon-cyan/20 bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Approved</div>
                <div className="text-3xl font-bold text-neon-cyan">1</div>
              </div>
              <CheckCircle className="w-12 h-12 text-neon-cyan/30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-700 bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Total Quotes</div>
                <div className="text-3xl font-bold text-white">{activeQuotesCount + pastQuotesCount}</div>
              </div>
              <FileText className="w-12 h-12 text-gray-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-gray-900/50 border border-gray-800">
          <TabsTrigger value="active" className="data-[state=active]:bg-neon-green/20 data-[state=active]:text-neon-green">
            <Clock className="w-4 h-4 mr-2" />
            Active Quotes
            {activeQuotesCount > 0 && (
              <Badge variant="secondary" className="ml-2 bg-neon-green text-black">
                {activeQuotesCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="request" className="data-[state=active]:bg-neon-cyan/20 data-[state=active]:text-neon-cyan">
            <FileText className="w-4 h-4 mr-2" />
            Request Quote
          </TabsTrigger>
          <TabsTrigger value="past" className="data-[state=active]:bg-gray-700 data-[state=active]:text-white">
            <CheckCircle className="w-4 h-4 mr-2" />
            Past Quotes
            {pastQuotesCount > 0 && (
              <Badge variant="secondary" className="ml-2">
                {pastQuotesCount}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        {/* Active Quotes Tab */}
        <TabsContent value="active" className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-4 bg-gradient-neon bg-clip-text text-transparent">
              Active Quotes
            </h2>
            <p className="text-muted-foreground mb-6">
              Review and respond to pending quote proposals
            </p>
            <ActiveQuotes
              onAccept={handleAcceptQuote}
              onDecline={handleDeclineQuote}
              onViewDetails={handleViewDetails}
              onDownloadPDF={handleDownloadPDF}
            />
          </div>
        </TabsContent>

        {/* Request Quote Tab */}
        <TabsContent value="request" className="space-y-6">
          <div className="max-w-3xl">
            <QuoteRequestForm
              onSubmit={(data) => {
                console.log('Quote request submitted:', data)
                // Switch to active tab after submission
                setActiveTab('active')
              }}
            />
          </div>
        </TabsContent>

        {/* Past Quotes Tab */}
        <TabsContent value="past" className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-white">
              Quote History
            </h2>
            <p className="text-muted-foreground mb-6">
              View your previous quotes for reference
            </p>
            <PastQuotes
              onViewDetails={handleViewDetails}
              onDownloadPDF={handleDownloadPDF}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
