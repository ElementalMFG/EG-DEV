/**
 * Availability Badge Component
 * PHASE5.4: Display equipment availability status
 */

import { Badge } from '@/components/ui/badge'
import { getInventoryBadge } from '@/lib/inventory'
import { AlertCircle, CheckCircle, Clock, XCircle } from 'lucide-react'

interface AvailabilityBadgeProps {
  equipmentId: string
  showIcon?: boolean
}

export function AvailabilityBadge({ equipmentId, showIcon = true }: AvailabilityBadgeProps) {
  const badgeInfo = getInventoryBadge(equipmentId)

  if (!badgeInfo.show) return null

  const getVariantClasses = () => {
    switch (badgeInfo.variant) {
      case 'success':
        return 'bg-neon-green/20 text-neon-green border-neon-green/50'
      case 'warning':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/50'
      case 'error':
        return 'bg-red-500/20 text-red-400 border-red-500/50'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50'
    }
  }

  const getIcon = () => {
    if (!showIcon) return null

    switch (badgeInfo.variant) {
      case 'success':
        return <CheckCircle className="w-3 h-3" />
      case 'warning':
        return <AlertCircle className="w-3 h-3" />
      case 'error':
        return <XCircle className="w-3 h-3" />
      default:
        return <Clock className="w-3 h-3" />
    }
  }

  return (
    <Badge
      variant="outline"
      className={`${getVariantClasses()} flex items-center gap-1 text-xs font-semibold`}
    >
      {getIcon()}
      {badgeInfo.text}
    </Badge>
  )
}
