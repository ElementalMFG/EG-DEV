'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Activity, CheckCircle, AlertCircle, Clock, Mail, FileText, MessageSquare, DollarSign, Users, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { withErrorBoundary } from '@/components/shared/with-error-boundary'

interface ActivityItem {
  id: string
  agent: string
  action: string
  result: 'success' | 'pending' | 'failed'
  timestamp: string
  details?: string
  type: 'email' | 'content' | 'social' | 'lead' | 'quote'
}

const MOCK_ACTIVITIES_HIDDEN: ActivityItem[] = [
  {
    id: '1',
    agent: 'Email Responder',
    action: 'Sent follow-up email to Corporate Events Inc',
    result: 'success',
    timestamp: '1 min ago',
    details: 'Response time: 2.3s • Personalization score: 94%',
    type: 'email'
  },
  {
    id: '2',
    agent: 'Performance Monitor',
    action: 'Detected keyword ranking improvement for "audio equipment rental"',
    result: 'success',
    timestamp: '2 min ago',
    details: 'Rank: #8 → #5 • Traffic increase: +12%',
    type: 'content'
  },
  {
    id: '3',
    agent: 'Lead Qualifier',
    action: 'Qualified new lead: John Smith',
    result: 'success',
    timestamp: '3 min ago',
    details: 'Score: 87/100 • Budget: $5,000 • Timeline: 2 weeks',
    type: 'lead'
  },
  {
    id: '4',
    agent: 'Social Publisher',
    action: 'Published Instagram post: "New Equipment Showcase"',
    result: 'success',
    timestamp: '5 min ago',
    details: 'Optimal time selected • Hashtags: 12 • Caption: AI-generated',
    type: 'social'
  },
  {
    id: '5',
    agent: 'Quote Generator',
    action: 'Generated quote for Wedding Reception Package',
    result: 'pending',
    timestamp: '8 min ago',
    details: 'Total: $2,450 • Items: 8 • Discount: 10% applied',
    type: 'quote'
  },
  {
    id: '6',
    agent: 'Equipment Recommender',
    action: 'Recommended upgrade to Sarah Johnson',
    result: 'success',
    timestamp: '10 min ago',
    details: 'Upsell value: +$850 • Acceptance probability: 72%',
    type: 'quote'
  },
  {
    id: '7',
    agent: 'Blog Writer',
    action: 'Drafted blog post: "Top 10 Audio Equipment Trends"',
    result: 'pending',
    timestamp: '12 min ago',
    details: 'Word count: 1,847 • SEO score: 92/100 • Readability: A+',
    type: 'content'
  },
  {
    id: '8',
    agent: 'Rental Reminder',
    action: 'Sent rental return reminder to Mike Chen',
    result: 'success',
    timestamp: '15 min ago',
    details: 'Due: Tomorrow • Equipment: PA System • Auto-extension offered',
    type: 'email'
  },
]

const TYPE_ICONS = {
  email: Mail,
  content: FileText,
  social: MessageSquare,
  lead: Users,
  quote: DollarSign,
} as const

const TYPE_COLORS = {
  email: 'text-neon-green',
  content: 'text-neon-purple',
  social: 'text-neon-cyan',
  lead: 'text-neon-orange',
  quote: 'text-yellow-500',
} as const

function AIActivityFeedComponent() {
  const [activities, setActivities] = useState<ActivityItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchActivities()
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchActivities, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchActivities = async () => {
    try {
      const response = await fetch('/api/ai/operations?limit=20')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setActivities(data.operations || [])
    } catch (err) {
      console.error('AI operations fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-neon-cyan" />
            AI Activity Feed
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

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-neon-cyan" />
              AI Activity Feed
            </CardTitle>
            <CardDescription>
              {activities.length > 0
                ? 'Real-time feed of autonomous AI operations • Auto-refreshes every 30s'
                : 'AI operations will appear here once Story 10.x is implemented'
              }
            </CardDescription>
          </div>
          <Badge variant="outline" className="bg-neon-cyan/10 text-neon-cyan border-neon-cyan/30">
            <Activity className="h-3 w-3 mr-1 animate-pulse" />
            Live
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <div className="text-center py-12">
            <Activity className="h-12 w-12 text-gray-600 mx-auto mb-4" />
            <p className="text-muted-foreground mb-2">No AI operations yet</p>
            <p className="text-xs text-muted-foreground">
              AI autonomous operations will be tracked here in Phase 10.x
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {activities.map((activity) => {
            const Icon = TYPE_ICONS[activity.type]
            const color = TYPE_COLORS[activity.type]

            return (
              <div
                key={activity.id}
                className="flex gap-3 p-3 rounded-lg bg-gray-900 border border-gray-800 hover:border-gray-700 transition-colors"
              >
                <div className={cn("flex-shrink-0 mt-1", color)}>
                  <Icon className="h-4 w-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white mb-1">
                        {activity.action}
                      </p>
                      {activity.details && (
                        <p className="text-xs text-muted-foreground mb-2">
                          {activity.details}
                        </p>
                      )}
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-medium text-white">
                          {activity.agent}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {activity.timestamp}
                        </span>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      {activity.result === 'success' ? (
                        <CheckCircle className="h-4 w-4 text-neon-green" />
                      ) : activity.result === 'pending' ? (
                        <Clock className="h-4 w-4 text-yellow-500" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export const AIActivityFeed = withErrorBoundary(AIActivityFeedComponent, 'AI Activity Feed')
