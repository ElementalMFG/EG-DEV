'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DollarSign, TrendingUp, TrendingDown, Users, Package, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface RevenueMetric {
  label: string
  value: string
  change: number
  changeLabel: string
}

const REVENUE_METRICS: RevenueMetric[] = [
  { label: 'Monthly Revenue', value: '$68,450', change: 18.2, changeLabel: 'vs last month' },
  { label: 'Projected Revenue (Next 30d)', value: '$74,200', change: 8.4, changeLabel: 'forecast' },
  { label: 'Avg Customer LTV', value: '$3,240', change: 12.7, changeLabel: 'vs last quarter' },
  { label: 'Revenue per Rental', value: '$485', change: 5.3, changeLabel: 'vs last month' },
]

interface TopEquipment {
  name: string
  revenue: number
  rentals: number
  avgPrice: number
}

const TOP_EQUIPMENT: TopEquipment[] = [
  { name: 'Yamaha QL5 Digital Mixer', revenue: 8450, rentals: 24, avgPrice: 352 },
  { name: 'JBL VTX A12 Line Array', revenue: 7280, rentals: 16, avgPrice: 455 },
  { name: 'Chauvet Rogue R2X Wash (x4)', revenue: 6120, rentals: 34, avgPrice: 180 },
  { name: 'Martin MAC Quantum Wash', revenue: 5890, rentals: 28, avgPrice: 210 },
  { name: 'Pioneer CDJ-3000 (x2)', revenue: 4670, rentals: 19, avgPrice: 246 },
]

export function RevenueIntelligence() {
  const totalEquipmentRevenue = TOP_EQUIPMENT.reduce((sum, eq) => sum + eq.revenue, 0)

  return (
    <div className="space-y-6">
      {/* Revenue Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {REVENUE_METRICS.map((metric, index) => {
          const isPositive = metric.change > 0

          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-2 border-neon-green/20 hover:border-neon-green/40 transition-all">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {metric.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-neon-green">
                      {metric.value}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={isPositive ? 'default' : 'destructive'}
                        className={cn(
                          'gap-1',
                          isPositive && 'bg-neon-green/20 text-neon-green border-neon-green/30'
                        )}
                      >
                        {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {Math.abs(metric.change)}%
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {metric.changeLabel}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Revenue Growth Chart */}
      <Card className="border-2 border-neon-green/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-neon-green" />
            Revenue Growth Trend
          </CardTitle>
          <CardDescription>
            Monthly revenue over the last 6 months
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { month: 'July', revenue: 45200, growth: 12 },
              { month: 'August', revenue: 52800, growth: 16 },
              { month: 'September', revenue: 48600, growth: -8 },
              { month: 'October', revenue: 61400, growth: 26 },
              { month: 'November', revenue: 58900, growth: -4 },
              { month: 'December', revenue: 68450, growth: 16 },
            ].map((data, index) => {
              const maxRevenue = 70000
              const percentage = (data.revenue / maxRevenue) * 100
              const isPositive = data.growth > 0

              return (
                <motion.div
                  key={data.month}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="space-y-1"
                >
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{data.month}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">${(data.revenue / 1000).toFixed(1)}K</span>
                      <span className={cn(
                        'text-xs font-medium flex items-center gap-1',
                        isPositive ? 'text-neon-green' : 'text-red-500'
                      )}>
                        {isPositive ? '+' : ''}{data.growth}%
                      </span>
                    </div>
                  </div>
                  <div className="relative h-6 bg-gray-900 rounded-lg overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ delay: index * 0.1 + 0.2, duration: 0.6 }}
                      className="h-full bg-gradient-to-r from-neon-green to-neon-cyan rounded-lg"
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Top Revenue Equipment */}
      <Card className="border-2 border-neon-purple/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-neon-purple" />
            Top Revenue Equipment
          </CardTitle>
          <CardDescription>
            Top 5 revenue-generating items • ${(totalEquipmentRevenue / 1000).toFixed(1)}K total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {TOP_EQUIPMENT.map((equipment, index) => (
              <div
                key={equipment.name}
                className="flex items-center justify-between p-3 rounded-lg border border-gray-800 bg-gray-900"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-semibold text-neon-green">
                      #{index + 1}
                    </span>
                    <span className="text-sm font-medium text-white">
                      {equipment.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{equipment.rentals} rentals</span>
                    <span>Avg: ${equipment.avgPrice}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-neon-green">
                    ${(equipment.revenue / 1000).toFixed(1)}K
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Revenue by Source */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-2 border-neon-cyan/20">
          <CardHeader>
            <CardTitle>Revenue by Source</CardTitle>
            <CardDescription>Revenue breakdown by channel</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { source: 'Direct Bookings', revenue: 42300, percentage: 62 },
                { source: 'Website Inquiries', revenue: 18900, percentage: 28 },
                { source: 'Referrals', revenue: 7250, percentage: 10 },
              ].map((source, index) => (
                <div key={source.source} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{source.source}</span>
                    <span className="font-bold text-neon-cyan">
                      ${(source.revenue / 1000).toFixed(1)}K ({source.percentage}%)
                    </span>
                  </div>
                  <div className="relative h-2 bg-gray-900 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${source.percentage}%` }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      className="h-full bg-neon-cyan rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-orange/20">
          <CardHeader>
            <CardTitle>Customer Tier Analysis</CardTitle>
            <CardDescription>Revenue contribution by tier</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { tier: 'VIP', revenue: 32500, customers: 12, color: 'neon-purple' },
                { tier: 'Pro', revenue: 24800, customers: 34, color: 'neon-green' },
                { tier: 'Retail', revenue: 11150, customers: 87, color: 'text-gray-400' },
              ].map((tier) => (
                <div key={tier.tier} className="p-3 rounded-lg border border-gray-800 bg-gray-900">
                  <div className="flex items-center justify-between mb-2">
                    <span className={cn('font-medium', `text-${tier.color}`)}>
                      {tier.tier} Tier
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {tier.customers} customers
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Avg: ${Math.round(tier.revenue / tier.customers).toLocaleString()}
                    </span>
                    <span className="text-lg font-bold text-neon-green">
                      ${(tier.revenue / 1000).toFixed(1)}K
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
