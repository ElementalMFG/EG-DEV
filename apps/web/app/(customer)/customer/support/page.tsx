/**
 * Support Page
 * PHASE4.8: Comprehensive customer support with FAQ, tickets, and live help
 */

'use client'

import { useState } from 'react'
import { FAQSection } from '@/components/customer/faq-section'
import { SupportTicketForm } from '@/components/customer/support-ticket-form'
import { TicketHistory } from '@/components/customer/ticket-history'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { HelpCircle, MessageSquare, History, Phone, Mail, Clock } from 'lucide-react'

export default function SupportPage() {
  const [activeTab, setActiveTab] = useState('faq')

  const handleTicketSuccess = (ticketId: string) => {
    console.log('Ticket created:', ticketId)
    // Switch to ticket history tab after successful submission
    setActiveTab('tickets')
  }

  const handleViewTicket = (ticketId: string) => {
    console.log('Viewing ticket:', ticketId)
    // TODO: Navigate to ticket detail page or open modal
  }

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-2">
          Support Center
        </h1>
        <p className="text-muted-foreground">
          Get help with your orders, rentals, and account management
        </p>
      </div>

      {/* Emergency Contact Banner */}
      <Card className="mb-6 border-neon-orange/20 bg-gradient-to-r from-neon-orange/10 to-transparent">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Phone className="w-6 h-6 text-neon-orange flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-2">Need Immediate Assistance?</h3>
              <p className="text-sm text-muted-foreground mb-3">
                For urgent issues during events or critical equipment problems, contact us directly:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-neon-cyan" />
                  <span className="text-muted-foreground">Emergency Hotline:</span>
                  <a href="tel:+1-555-EVENT-911" className="text-neon-cyan hover:underline font-semibold">
                    +1 (555) EVENT-911
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-neon-cyan" />
                  <span className="text-muted-foreground">Email:</span>
                  <a href="mailto:support@egsound.com" className="text-neon-cyan hover:underline font-semibold">
                    support@egsound.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Support Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-gray-900/50 border border-gray-800">
          <TabsTrigger
            value="faq"
            className="data-[state=active]:bg-neon-cyan/20 data-[state=active]:text-neon-cyan"
          >
            <HelpCircle className="w-4 h-4 mr-2" />
            FAQ
          </TabsTrigger>
          <TabsTrigger
            value="submit"
            className="data-[state=active]:bg-neon-green/20 data-[state=active]:text-neon-green"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Submit Ticket
          </TabsTrigger>
          <TabsTrigger
            value="tickets"
            className="data-[state=active]:bg-neon-orange/20 data-[state=active]:text-neon-orange"
          >
            <History className="w-4 h-4 mr-2" />
            My Tickets
          </TabsTrigger>
        </TabsList>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="space-y-6">
          <FAQSection />
        </TabsContent>

        {/* Submit Ticket Tab */}
        <TabsContent value="submit" className="space-y-6">
          <div className="max-w-3xl">
            <SupportTicketForm onSuccess={handleTicketSuccess} />
          </div>

          {/* Knowledge Base Links */}
          <Card className="border-neon-purple/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-neon-purple" />
                Additional Resources
              </CardTitle>
              <CardDescription>
                Browse our knowledge base before submitting a ticket
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-start gap-2 border-gray-800 hover:border-neon-cyan/50"
                >
                  <span className="font-semibold">Equipment Setup Guides</span>
                  <span className="text-xs text-muted-foreground text-left">
                    Step-by-step instructions for common equipment
                  </span>
                </Button>

                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-start gap-2 border-gray-800 hover:border-neon-cyan/50"
                >
                  <span className="font-semibold">Rental Policies</span>
                  <span className="text-xs text-muted-foreground text-left">
                    Terms, conditions, and rental procedures
                  </span>
                </Button>

                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-start gap-2 border-gray-800 hover:border-neon-cyan/50"
                >
                  <span className="font-semibold">Billing & Payments</span>
                  <span className="text-xs text-muted-foreground text-left">
                    Payment methods, invoices, and refunds
                  </span>
                </Button>

                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-start gap-2 border-gray-800 hover:border-neon-cyan/50"
                >
                  <span className="font-semibold">Account Management</span>
                  <span className="text-xs text-muted-foreground text-left">
                    Profile, preferences, and security settings
                  </span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* My Tickets Tab */}
        <TabsContent value="tickets" className="space-y-6">
          <TicketHistory onViewTicket={handleViewTicket} />
        </TabsContent>
      </Tabs>

      {/* Business Hours Info */}
      <Card className="mt-6 border-gray-800 bg-card/30">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Clock className="w-5 h-5 text-neon-cyan flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold mb-2">Support Hours</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
                <div>
                  <p className="font-medium text-white mb-1">Standard Support</p>
                  <p>Monday - Friday: 8:00 AM - 8:00 PM EST</p>
                  <p>Saturday: 9:00 AM - 5:00 PM EST</p>
                  <p>Sunday: Closed (Emergency only)</p>
                </div>
                <div>
                  <p className="font-medium text-white mb-1">Emergency Support</p>
                  <p>24/7 availability for critical issues</p>
                  <p>Active events: On-site support available</p>
                  <p>Response time: Within 1 hour</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
