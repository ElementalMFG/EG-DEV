/**
 * Rental Status Timeline Component
 * Shows the current status and history of a rental
 */

'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  CheckCircle,
  Circle,
  Clock,
  Package,
  Truck,
  XCircle,
  AlertCircle
} from 'lucide-react'
import { format } from 'date-fns'

interface TimelineStep {
  status: string
  label: string
  description: string
  timestamp?: string
  icon: typeof Circle
  completed: boolean
  active: boolean
  color: string
}

interface RentalStatusTimelineProps {
  currentStatus: string
  createdAt: string
  history?: Array<{
    status: string
    timestamp: string
  }>
  rentalStartDate: string
  rentalEndDate: string
}

const STATUS_ORDER = [
  'pending',
  'confirmed',
  'prepared',
  'picked_up',
  'active',
  'returned',
  'completed'
]

const STATUS_ICONS: Record<string, typeof Circle> = {
  pending: Clock,
  confirmed: CheckCircle,
  prepared: Package,
  picked_up: Truck,
  active: CheckCircle,
  returned: Package,
  completed: CheckCircle,
  cancelled: XCircle,
}

const STATUS_COLORS: Record<string, string> = {
  pending: 'text-yellow-500',
  confirmed: 'text-green-500',
  prepared: 'text-blue-500',
  picked_up: 'text-purple-500',
  active: 'text-purple-500',
  returned: 'text-gray-500',
  completed: 'text-gray-500',
  cancelled: 'text-red-500',
}

const STATUS_LABELS: Record<string, { label: string; description: string }> = {
  pending: {
    label: 'Pending Confirmation',
    description: 'Awaiting confirmation from our team'
  },
  confirmed: {
    label: 'Confirmed',
    description: 'Your rental has been confirmed'
  },
  prepared: {
    label: 'Being Prepared',
    description: 'Equipment is being prepared'
  },
  picked_up: {
    label: 'Picked Up',
    description: 'Equipment has been collected'
  },
  active: {
    label: 'Active Rental',
    description: 'Rental period is active'
  },
  returned: {
    label: 'Returned',
    description: 'Equipment has been returned'
  },
  completed: {
    label: 'Completed',
    description: 'Rental completed successfully'
  },
  cancelled: {
    label: 'Cancelled',
    description: 'This rental has been cancelled'
  },
}

export function RentalStatusTimeline({
  currentStatus,
  createdAt,
  history = [],
  rentalStartDate,
  rentalEndDate
}: RentalStatusTimelineProps) {
  const currentIndex = STATUS_ORDER.indexOf(currentStatus)
  const isCancelled = currentStatus === 'cancelled'

  // Build timeline steps
  const timelineSteps: TimelineStep[] = STATUS_ORDER.map((status, index) => {
    const statusInfo = STATUS_LABELS[status]
    const Icon = STATUS_ICONS[status]
    const isCompleted = isCancelled ? false : index < currentIndex
    const isActive = status === currentStatus && !isCancelled

    // Find timestamp for this status from history
    const historyItem = history.find(h => h.status === status)

    return {
      status,
      label: statusInfo.label,
      description: statusInfo.description,
      timestamp: historyItem?.timestamp,
      icon: Icon,
      completed: isCompleted,
      active: isActive,
      color: STATUS_COLORS[status]
    }
  })

  // Add cancelled status if applicable
  if (isCancelled) {
    const cancelledHistory = history.find(h => h.status === 'cancelled')
    timelineSteps.push({
      status: 'cancelled',
      label: STATUS_LABELS.cancelled.label,
      description: STATUS_LABELS.cancelled.description,
      timestamp: cancelledHistory?.timestamp,
      icon: XCircle,
      completed: false,
      active: true,
      color: STATUS_COLORS.cancelled
    })
  }

  return (
    <Card className="border-gray-800 bg-gray-950">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-neon-cyan" />
          Rental Status Timeline
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {timelineSteps.map((step, index) => {
            const Icon = step.icon
            const isLast = index === timelineSteps.length - 1

            return (
              <div key={step.status} className="relative">
                {/* Vertical line */}
                {!isLast && (
                  <div
                    className={`absolute left-[15px] top-8 w-0.5 h-full ${
                      step.completed ? 'bg-neon-cyan' : 'bg-gray-800'
                    }`}
                  />
                )}

                {/* Timeline item */}
                <div className="flex gap-4">
                  {/* Icon */}
                  <div
                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                      step.active
                        ? 'border-neon-cyan bg-neon-cyan/20'
                        : step.completed
                        ? 'border-neon-cyan bg-neon-cyan/10'
                        : 'border-gray-700 bg-gray-900'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        step.active
                          ? 'text-neon-cyan'
                          : step.completed
                          ? 'text-neon-cyan'
                          : 'text-gray-500'
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <div className="flex items-start justify-between">
                      <div>
                        <p
                          className={`font-semibold ${
                            step.active ? 'text-neon-cyan' : 'text-white'
                          }`}
                        >
                          {step.label}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {step.description}
                        </p>
                        {step.timestamp && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {format(new Date(step.timestamp), 'MMM dd, yyyy • h:mm a')}
                          </p>
                        )}
                      </div>

                      {step.active && (
                        <Badge className="bg-neon-cyan/10 text-neon-cyan border-neon-cyan/20">
                          Current
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Rental Period Info */}
        {!isCancelled && (
          <div className="mt-6 pt-6 border-t border-gray-800">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Rental Start</p>
                <p className="font-semibold">
                  {format(new Date(rentalStartDate), 'MMM dd, yyyy')}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Rental End</p>
                <p className="font-semibold">
                  {format(new Date(rentalEndDate), 'MMM dd, yyyy')}
                </p>
              </div>
            </div>

            {/* Status-specific alerts */}
            {currentStatus === 'confirmed' && (
              <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <p className="text-sm text-blue-400">
                  <AlertCircle className="h-4 w-4 inline mr-2" />
                  We'll notify you when your equipment is ready for pickup
                </p>
              </div>
            )}

            {currentStatus === 'prepared' && (
              <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                <p className="text-sm text-green-400">
                  <CheckCircle className="h-4 w-4 inline mr-2" />
                  Your equipment is ready! Please arrive during business hours to collect it
                </p>
              </div>
            )}

            {currentStatus === 'active' && (
              <div className="mt-4 p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                <p className="text-sm text-purple-400">
                  <Clock className="h-4 w-4 inline mr-2" />
                  Please return equipment by {format(new Date(rentalEndDate), 'MMM dd, yyyy')}
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
