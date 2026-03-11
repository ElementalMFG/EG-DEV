'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, DollarSign, Phone, Mail, Eye, Clock, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { withErrorBoundary } from '@/components/shared/with-error-boundary'

interface Lead {
  id: string
  name: string
  company: string
  value: number
  probability: number
  ai_confidence: number
  status: string
  next_action: string
  last_contact: string
}

const MOCK_LEADS_HIDDEN: Lead[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    company: 'Tech Conference 2025',
    value: 12500,
    probability: 85,
    ai_confidence: 92,
    status: 'hot',
    next_action: 'Send equipment list',
    last_contact: '2 hours ago'
  },
  {
    id: '2',
    name: 'Mike Chen',
    company: 'Corporate Gala',
    value: 8900,
    probability: 72,
    ai_confidence: 88,
    status: 'quoted',
    next_action: 'Follow-up call',
    last_contact: '1 day ago'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    company: 'Wedding Reception',
    value: 5600,
    probability: 65,
    ai_confidence: 79,
    status: 'closing_soon',
    next_action: 'Final pricing',
    last_contact: '3 hours ago'
  },
  {
    id: '4',
    name: 'David Park',
    company: 'Music Festival',
    value: 25000,
    probability: 45,
    ai_confidence: 74,
    status: 'nurturing',
    next_action: 'Share case study',
    last_contact: '5 days ago'
  },
]

const STATUS_CONFIG = {
  hot: { label: 'Hot Lead', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  quoted: { label: 'Quoted', color: 'bg-neon-green/20 text-neon-green border-neon-green/30' },
  closing_soon: { label: 'Closing Soon', color: 'bg-neon-orange/20 text-neon-orange border-neon-orange/30' },
  nurturing: { label: 'Nurturing', color: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/30' },
} as const

function SalesPipelineComponent() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeads()
  }, [])

  const fetchLeads = async () => {
    try {
      const response = await fetch('/api/leads?limit=10')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setLeads(data.leads || [])
    } catch (err) {
      console.error('Leads fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const totalValue = leads.reduce((sum, lead) => sum + lead.value, 0)
  const weightedValue = leads.reduce((sum, lead) => sum + (lead.value * lead.probability / 100), 0)

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-neon-green" />
            Sales Pipeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-neon-cyan" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (leads.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-neon-green" />
            Sales Pipeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <TrendingUp className="h-12 w-12 text-gray-600 mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">No active leads</p>
            <Button className="bg-neon-green hover:bg-neon-green/90 text-black">
              Add Lead
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-neon-green" />
              Sales Pipeline
            </CardTitle>
            <CardDescription>
              {leads.length} active leads • ${totalValue.toLocaleString()} total value • ${Math.round(weightedValue).toLocaleString()} weighted
            </CardDescription>
          </div>
          <Button size="sm" className="bg-neon-green hover:bg-neon-green/90 text-black">
            Add Lead
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {leads.map((lead) => {
            const statusConfig = STATUS_CONFIG[lead.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.nurturing

            return (
              <div
                key={lead.id}
                className="p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-semibold text-white">
                        {lead.name}
                      </h4>
                      <Badge variant="outline" className={cn("text-xs", statusConfig.color)}>
                        {statusConfig.label}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {lead.company}
                    </p>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="flex items-center gap-1 text-neon-green font-medium">
                        <DollarSign className="h-3 w-3" />
                        ${lead.value.toLocaleString()}
                      </span>
                      <span className="text-muted-foreground">
                        {lead.probability}% close probability
                      </span>
                      <span className={cn(
                        "font-medium",
                        lead.ai_confidence >= 85 ? "text-neon-green" : "text-yellow-500"
                      )}>
                        {lead.ai_confidence}% AI confidence
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Next: {lead.next_action}
                    </span>
                    <span>Last contact: {lead.last_contact ? new Date(lead.last_contact).toLocaleDateString() : 'Never'}</span>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

export const SalesPipeline = withErrorBoundary(SalesPipelineComponent, 'Sales Pipeline')
