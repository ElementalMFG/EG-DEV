'use client'

/**
 * Ticket History Component
 * PHASE4.8: Display support ticket history with status tracking
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MessageSquare, Clock, CheckCircle, XCircle, Eye } from 'lucide-react'
import { format } from 'date-fns'

export interface SupportTicket {
  id: string
  ticketNumber: string
  subject: string
  issueType: 'order' | 'rental' | 'equipment' | 'billing' | 'account' | 'technical' | 'other'
  priority: 'low' | 'normal' | 'high' | 'critical'
  status: 'open' | 'in_progress' | 'waiting_customer' | 'resolved' | 'closed'
  createdAt: Date
  updatedAt: Date
  unreadMessages?: number
}

interface TicketHistoryProps {
  tickets?: SupportTicket[]
  onViewTicket?: (ticketId: string) => void
}

const mockTickets: SupportTicket[] = [
  {
    id: 'tkt1',
    ticketNumber: 'TKT-2025-0042',
    subject: 'Equipment arrived with missing cables',
    issueType: 'equipment',
    priority: 'high',
    status: 'in_progress',
    createdAt: new Date('2025-10-08'),
    updatedAt: new Date('2025-10-08'),
    unreadMessages: 2
  },
  {
    id: 'tkt2',
    ticketNumber: 'TKT-2025-0038',
    subject: 'Question about invoice charges',
    issueType: 'billing',
    priority: 'normal',
    status: 'waiting_customer',
    createdAt: new Date('2025-10-05'),
    updatedAt: new Date('2025-10-06'),
    unreadMessages: 1
  },
  {
    id: 'tkt3',
    ticketNumber: 'TKT-2025-0035',
    subject: 'How to extend rental period',
    issueType: 'rental',
    priority: 'normal',
    status: 'resolved',
    createdAt: new Date('2025-10-01'),
    updatedAt: new Date('2025-10-01'),
    unreadMessages: 0
  },
  {
    id: 'tkt4',
    ticketNumber: 'TKT-2025-0029',
    subject: 'Order delivery delay',
    issueType: 'order',
    priority: 'high',
    status: 'closed',
    createdAt: new Date('2025-09-25'),
    updatedAt: new Date('2025-09-28'),
    unreadMessages: 0
  }
]

export function TicketHistory({ tickets = mockTickets, onViewTicket }: TicketHistoryProps) {
  const getStatusColor = (status: SupportTicket['status']) => {
    switch (status) {
      case 'open':
        return 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50'
      case 'in_progress':
        return 'bg-neon-orange/20 text-neon-orange border-neon-orange/50'
      case 'waiting_customer':
        return 'bg-neon-purple/20 text-neon-purple border-neon-purple/50'
      case 'resolved':
        return 'bg-neon-green/20 text-neon-green border-neon-green/50'
      case 'closed':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50'
    }
  }

  const getPriorityColor = (priority: SupportTicket['priority']) => {
    switch (priority) {
      case 'low':
        return 'text-gray-400'
      case 'normal':
        return 'text-neon-cyan'
      case 'high':
        return 'text-neon-orange'
      case 'critical':
        return 'text-red-400'
    }
  }

  const getStatusLabel = (status: SupportTicket['status']) => {
    const labels = {
      open: 'Open',
      in_progress: 'In Progress',
      waiting_customer: 'Waiting for You',
      resolved: 'Resolved',
      closed: 'Closed'
    }
    return labels[status]
  }

  const getIssueTypeLabel = (type: SupportTicket['issueType']) => {
    const labels = {
      order: 'Order',
      rental: 'Rental',
      equipment: 'Equipment',
      billing: 'Billing',
      account: 'Account',
      technical: 'Technical',
      other: 'Other'
    }
    return labels[type]
  }

  const openTickets = tickets.filter(t => ['open', 'in_progress', 'waiting_customer'].includes(t.status))
  const closedTickets = tickets.filter(t => ['resolved', 'closed'].includes(t.status))

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-neon-orange/20 bg-card/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Open Tickets</div>
                <div className="text-3xl font-bold text-neon-orange">{openTickets.length}</div>
              </div>
              <Clock className="w-12 h-12 text-neon-orange/30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-neon-green/20 bg-card/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Resolved</div>
                <div className="text-3xl font-bold text-neon-green">
                  {tickets.filter(t => t.status === 'resolved').length}
                </div>
              </div>
              <CheckCircle className="w-12 h-12 text-neon-green/30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-700 bg-card/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Total Tickets</div>
                <div className="text-3xl font-bold text-white">{tickets.length}</div>
              </div>
              <MessageSquare className="w-12 h-12 text-gray-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Open Tickets */}
      {openTickets.length > 0 && (
        <Card className="border-neon-orange/20 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Open Tickets</CardTitle>
            <CardDescription>Tickets that need your attention or are being worked on</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {openTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="p-4 border border-gray-800 rounded-lg bg-black/20 hover:bg-black/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-sm text-muted-foreground">
                        {ticket.ticketNumber}
                      </span>
                      <Badge variant="outline" className={getStatusColor(ticket.status)}>
                        {getStatusLabel(ticket.status)}
                      </Badge>
                      {ticket.unreadMessages && ticket.unreadMessages > 0 && (
                        <Badge className="bg-neon-orange text-black">
                          {ticket.unreadMessages} new {ticket.unreadMessages === 1 ? 'message' : 'messages'}
                        </Badge>
                      )}
                    </div>

                    <h3 className="font-semibold">{ticket.subject}</h3>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{getIssueTypeLabel(ticket.issueType)}</span>
                      <span>•</span>
                      <span className={getPriorityColor(ticket.priority)}>
                        {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)} Priority
                      </span>
                      <span>•</span>
                      <span>Created {format(ticket.createdAt, 'MMM d, yyyy')}</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onViewTicket?.(ticket.id)}
                    className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Closed Tickets */}
      {closedTickets.length > 0 && (
        <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Closed Tickets</CardTitle>
            <CardDescription>Resolved and closed support tickets</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {closedTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="p-4 border border-gray-800 rounded-lg bg-black/20 hover:bg-black/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-sm text-muted-foreground">
                        {ticket.ticketNumber}
                      </span>
                      <Badge variant="outline" className={getStatusColor(ticket.status)}>
                        {getStatusLabel(ticket.status)}
                      </Badge>
                    </div>

                    <h3 className="font-semibold text-muted-foreground">{ticket.subject}</h3>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{getIssueTypeLabel(ticket.issueType)}</span>
                      <span>•</span>
                      <span>Closed {format(ticket.updatedAt, 'MMM d, yyyy')}</span>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewTicket?.(ticket.id)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* No Tickets */}
      {tickets.length === 0 && (
        <Card className="border-gray-800 bg-card/50">
          <CardContent className="py-12">
            <div className="text-center space-y-4">
              <MessageSquare className="w-16 h-16 text-gray-600 mx-auto" />
              <div>
                <h3 className="text-xl font-semibold text-gray-400 mb-2">No Support Tickets</h3>
                <p className="text-sm text-muted-foreground">
                  You haven't submitted any support tickets yet
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
