'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Package, CheckCircle, AlertCircle, Wrench, TrendingUp, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'

interface EquipmentItem {
  id: string
  name: string
  category: string
  status: 'available' | 'rented' | 'maintenance' | 'retired'
  quantity_available: number
  quantity_total: number
}

const STATUS_CONFIG = {
  available: {
    label: 'Available',
    color: 'bg-neon-green/20 text-neon-green border-neon-green/30',
    icon: CheckCircle
  },
  rented: {
    label: 'Rented',
    color: 'bg-neon-orange/20 text-neon-orange border-neon-orange/30',
    icon: Package
  },
  maintenance: {
    label: 'Maintenance',
    color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
    icon: Wrench
  },
  reserved: {
    label: 'Reserved',
    color: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/30',
    icon: AlertCircle
  },
} as const

export function EquipmentStatus() {
  const [equipment, setEquipment] = useState<EquipmentItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEquipment()
  }, [])

  const fetchEquipment = async () => {
    try {
      const response = await fetch('/api/equipment?limit=20')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setEquipment(data.equipment || [])
    } catch (err) {
      console.error('Equipment fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const availableCount = equipment.filter(e => e.status === 'available').length

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-neon-cyan" />
              Equipment & Inventory
            </CardTitle>
            <CardDescription>
              {loading ? 'Loading...' : `${availableCount} of ${equipment.length} available`}
            </CardDescription>
          </div>
          <Button size="sm" variant="outline">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {equipment.slice(0, 5).filter(item => item.status !== 'retired').map((item) => {
            const statusConfig = STATUS_CONFIG[item.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.available
            const StatusIcon = statusConfig.icon

            return (
              <div
                key={item.id}
                className="p-3 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-medium text-white">
                        {item.name}
                      </h4>
                      <Badge variant="outline" className="text-xs bg-gray-800 border-gray-700">
                        {item.category}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-xs mb-2">
                      <span className="text-muted-foreground">
                        {item.quantity_available} of {item.quantity_total} available
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className={cn("text-xs", statusConfig.color)}>
                        {statusConfig.label}
                      </Badge>
                    </div>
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
