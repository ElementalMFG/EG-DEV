'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, Package, Truck, Mail, FileText, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { withErrorBoundary } from '@/components/shared/with-error-boundary'

interface ScheduleItem {
  id: string
  type: 'rental_pickup' | 'rental_return' | 'email_campaign' | 'content_publish' | 'maintenance'
  title: string
  time: string
  status: string
  details?: string
}

const MOCK_SCHEDULE_HIDDEN: ScheduleItem[] = [
  {
    id: '1',
    type: 'rental_pickup',
    title: 'Equipment Pickup - Corporate Events Inc',
    time: 'Today, 2:00 PM',
    status: 'scheduled',
    details: 'PA System + Lighting Package'
  },
  {
    id: '2',
    type: 'email_campaign',
    title: 'Send Newsletter: Equipment Updates',
    time: 'Today, 4:00 PM',
    status: 'scheduled',
    details: '247 subscribers • AI-generated content'
  },
  {
    id: '3',
    type: 'content_publish',
    title: 'Publish Blog: "Audio Equipment Trends 2025"',
    time: 'Tomorrow, 9:00 AM',
    status: 'scheduled',
    details: 'SEO optimized • Auto-share to social media'
  },
  {
    id: '4',
    type: 'rental_return',
    title: 'Equipment Return Due - Mike Chen',
    time: 'Tomorrow, 11:00 AM',
    status: 'scheduled',
    details: 'DJ Equipment Package'
  },
  {
    id: '5',
    type: 'maintenance',
    title: 'Scheduled Maintenance - LED Wash Lights (x4)',
    time: 'Tomorrow, 3:00 PM',
    status: 'scheduled',
    details: 'Auto-rescheduled from utilization patterns'
  },
]

const TYPE_CONFIG = {
  rental_pickup: { icon: Truck, label: 'Pickup', color: 'text-neon-green' },
  rental_return: { icon: Package, label: 'Return', color: 'text-neon-orange' },
  email_campaign: { icon: Mail, label: 'Email', color: 'text-neon-cyan' },
  content_publish: { icon: FileText, label: 'Content', color: 'text-neon-purple' },
  maintenance: { icon: Package, label: 'Maintenance', color: 'text-yellow-500' },
} as const

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = date.getTime() - now.getTime()
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffHours / 24)

  if (diffHours < 1) return 'Soon'
  if (diffHours < 24) return `Today, ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
  if (diffDays === 1) return `Tomorrow, ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
}

function UpcomingScheduleComponent() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSchedule()
  }, [])

  const fetchSchedule = async () => {
    try {
      const response = await fetch('/api/schedule')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setSchedule(data.schedule || [])
    } catch (err) {
      console.error('Schedule fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-neon-purple" />
            Upcoming Schedule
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

  if (schedule.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-neon-purple" />
            Upcoming Schedule
          </CardTitle>
          <CardDescription>
            AI-scheduled tasks and events • Next 48 hours
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-600 mx-auto mb-4" />
            <p className="text-muted-foreground">No scheduled events in the next 48 hours</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-neon-purple" />
          Upcoming Schedule
        </CardTitle>
        <CardDescription>
          {schedule.length} scheduled tasks and events • Next 48 hours
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {schedule.map((item) => {
            const config = TYPE_CONFIG[item.type]
            const Icon = config.icon

            return (
              <div
                key={item.id}
                className="flex gap-3 p-3 rounded-lg bg-gray-900 border border-gray-800 hover:border-gray-700 transition-colors"
              >
                <div className={cn("flex-shrink-0 mt-1", config.color)}>
                  <Icon className="h-4 w-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-sm font-medium text-white">
                      {item.title}
                    </p>
                    <Badge
                      variant="outline"
                      className="text-xs bg-gray-800 border-gray-700"
                    >
                      {config.label}
                    </Badge>
                  </div>

                  {item.details && (
                    <p className="text-xs text-muted-foreground mb-2">
                      {item.details}
                    </p>
                  )}

                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatRelativeTime(item.time)}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

export const UpcomingSchedule = withErrorBoundary(UpcomingScheduleComponent, 'Upcoming Schedule')
