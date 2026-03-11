'use client'

/**
 * Account Statistics Component
 * PHASE4.5: Displays customer account stats and activity metrics
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, ShoppingBag, Package, DollarSign, TrendingUp, Award } from 'lucide-react'
import { format } from 'date-fns'

export interface AccountStats {
  memberSince: Date
  totalOrders: number
  totalRentals: number
  lifetimeSpend: number
  averageOrderValue: number
  activeRentals: number
  upcomingRentals: number
  favoriteCategory?: string
}

interface AccountStatisticsProps {
  stats?: AccountStats
}

const mockStats: AccountStats = {
  memberSince: new Date('2023-03-15'),
  totalOrders: 42,
  totalRentals: 28,
  lifetimeSpend: 12750.00,
  averageOrderValue: 303.57,
  activeRentals: 2,
  upcomingRentals: 3,
  favoriteCategory: 'Audio Equipment'
}

export function AccountStatistics({ stats = mockStats }: AccountStatisticsProps) {
  const membershipDuration = Math.floor(
    (new Date().getTime() - stats.memberSince.getTime()) / (1000 * 60 * 60 * 24 * 30)
  )

  const statItems = [
    {
      label: 'Member Since',
      value: format(stats.memberSince, 'MMMM yyyy'),
      subValue: `${membershipDuration} months`,
      icon: Calendar,
      color: 'text-neon-cyan',
      bgColor: 'bg-neon-cyan/10',
      borderColor: 'border-neon-cyan/30'
    },
    {
      label: 'Total Orders',
      value: stats.totalOrders.toString(),
      subValue: `${stats.activeRentals} active`,
      icon: ShoppingBag,
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/10',
      borderColor: 'border-neon-green/30'
    },
    {
      label: 'Total Rentals',
      value: stats.totalRentals.toString(),
      subValue: `${stats.upcomingRentals} upcoming`,
      icon: Package,
      color: 'text-neon-purple',
      bgColor: 'bg-neon-purple/10',
      borderColor: 'border-neon-purple/30'
    },
    {
      label: 'Lifetime Spend',
      value: `$${stats.lifetimeSpend.toLocaleString()}`,
      subValue: `$${stats.averageOrderValue.toFixed(0)} avg`,
      icon: DollarSign,
      color: 'text-neon-orange',
      bgColor: 'bg-neon-orange/10',
      borderColor: 'border-neon-orange/30'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Account Overview Card */}
      <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-neon-green" />
            Account Overview
          </CardTitle>
          <CardDescription>
            Your activity and engagement statistics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {statItems.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className={`p-4 border rounded-lg ${item.borderColor} ${item.bgColor} transition-all hover:scale-105`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      {item.label}
                    </div>
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div className={`text-2xl font-bold ${item.color} mb-1`}>
                    {item.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {item.subValue}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Favorite Category */}
        {stats.favoriteCategory && (
          <Card className="border-neon-purple/20 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-neon-purple/10 border border-neon-purple/30">
                  <Award className="w-6 h-6 text-neon-purple" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Favorite Category</div>
                  <div className="text-xl font-bold text-neon-purple">
                    {stats.favoriteCategory}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Average Order Value */}
        <Card className="border-neon-orange/20 bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-neon-orange/10 border border-neon-orange/30">
                <DollarSign className="w-6 h-6 text-neon-orange" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Average Order Value</div>
                <div className="text-xl font-bold text-neon-orange">
                  ${stats.averageOrderValue.toFixed(2)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Summary */}
      <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg">Recent Activity Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 border border-gray-800 rounded-lg bg-black/20">
              <div className="text-muted-foreground mb-2">This Month</div>
              <div className="text-2xl font-bold text-neon-green">
                {Math.floor(Math.random() * 5) + 1}
              </div>
              <div className="text-xs text-muted-foreground mt-1">new orders</div>
            </div>
            <div className="p-4 border border-gray-800 rounded-lg bg-black/20">
              <div className="text-muted-foreground mb-2">This Quarter</div>
              <div className="text-2xl font-bold text-neon-cyan">
                {Math.floor(Math.random() * 10) + 5}
              </div>
              <div className="text-xs text-muted-foreground mt-1">total orders</div>
            </div>
            <div className="p-4 border border-gray-800 rounded-lg bg-black/20">
              <div className="text-muted-foreground mb-2">This Year</div>
              <div className="text-2xl font-bold text-neon-purple">
                ${(Math.random() * 5000 + 2000).toFixed(0)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">total spent</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
