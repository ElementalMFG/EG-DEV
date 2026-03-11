'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, Star, TrendingUp, Calendar, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { withErrorBoundary } from '@/components/shared/with-error-boundary'

interface Customer {
  id: string
  full_name: string
  company_name: string | null
  customer_tier: 'retail' | 'contractor' | 'dealer' | 'vip' | 'platinum'
  email: string
  created_at: string
}

const TIER_CONFIG = {
  platinum: { label: 'Platinum', color: 'bg-neon-purple/20 text-neon-purple border-neon-purple/30', icon: Star },
  vip: { label: 'VIP', color: 'bg-neon-orange/20 text-neon-orange border-neon-orange/30', icon: Star },
  dealer: { label: 'Dealer', color: 'bg-neon-green/20 text-neon-green border-neon-green/30', icon: TrendingUp },
  contractor: { label: 'Contractor', color: 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/30', icon: TrendingUp },
  retail: { label: 'Retail', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30', icon: Users },
} as const

function CustomerOverviewComponent() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = async () => {
    try {
      const response = await fetch('/api/customers?limit=10')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setCustomers(data.customers || [])
    } catch (err) {
      console.error('Customers fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-neon-orange" />
            Top Customers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center py-8">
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
              <Users className="h-5 w-5 text-neon-orange" />
              Top Customers
            </CardTitle>
            <CardDescription>
              {customers.length} recent customers
            </CardDescription>
          </div>
          <Button size="sm" variant="outline">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {customers.slice(0, 5).map((customer) => {
            const tierConfig = TIER_CONFIG[customer.customer_tier]
            const TierIcon = tierConfig.icon

            return (
              <div
                key={customer.id}
                className="p-3 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <TierIcon className={cn("h-4 w-4", tierConfig.color.split(' ')[1])} />
                      <h4 className="text-sm font-medium text-white">
                        {customer.full_name || 'Unknown'}
                      </h4>
                      <Badge variant="outline" className={cn("text-xs", tierConfig.color)}>
                        {tierConfig.label}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground mb-2">
                      {customer.company_name || customer.email}
                    </p>

                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Joined: {new Date(customer.created_at).toLocaleDateString()}
                      </span>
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

export const CustomerOverview = withErrorBoundary(CustomerOverviewComponent, 'Customer Overview')
