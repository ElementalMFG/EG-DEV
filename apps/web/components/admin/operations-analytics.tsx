'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Package, Clock, CheckCircle, AlertCircle, TrendingUp, Wrench } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

export function OperationsAnalytics() {
  return (
    <div className="space-y-6">
      {/* Operations Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-2 border-neon-green/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Equipment Utilization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-green">87%</div>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-neon-green/20 text-neon-green border-neon-green/30">
                <TrendingUp className="h-3 w-3 mr-1" />
                +5%
              </Badge>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-cyan/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              On-Time Delivery
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-cyan">96%</div>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-neon-green/20 text-neon-green border-neon-green/30">
                +2%
              </Badge>
              <span className="text-xs text-muted-foreground">142 deliveries</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-purple/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Maintenance Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-purple">94%</div>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-neon-green/20 text-neon-green border-neon-green/30">
                100% on-time
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-orange/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Customer Satisfaction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-orange">4.8/5</div>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-neon-orange/20 text-neon-orange border-neon-orange/30">
                247 reviews
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Equipment Utilization by Category */}
      <Card className="border-2 border-neon-green/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-neon-green" />
            Equipment Utilization by Category
          </CardTitle>
          <CardDescription>
            Rental frequency and utilization rates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { category: 'Audio Systems', utilization: 92, rentals: 247, available: 45, color: 'neon-purple' },
              { category: 'Lighting Equipment', utilization: 87, rentals: 312, available: 68, color: 'neon-orange' },
              { category: 'Stage Equipment', utilization: 75, rentals: 156, available: 23, color: 'neon-blue' },
              { category: 'DJ Equipment', utilization: 81, rentals: 189, available: 34, color: 'neon-green' },
              { category: 'Video/Projection', utilization: 68, rentals: 94, available: 18, color: 'neon-cyan' },
            ].map((cat, index) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn('w-3 h-3 rounded-full', `bg-${cat.color}`)} />
                    <span className="font-medium">{cat.category}</span>
                    <Badge variant="secondary" className="text-xs">
                      {cat.available} items
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">
                      {cat.rentals} rentals
                    </span>
                    <span className="text-sm font-bold">{cat.utilization}%</span>
                  </div>
                </div>
                <div className="relative h-2 bg-gray-900 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.utilization}%` }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.8 }}
                    className={cn('h-full rounded-full', `bg-${cat.color}`)}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Rental Frequency Analysis */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-2 border-neon-cyan/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-neon-cyan" />
              Rental Duration Analysis
            </CardTitle>
            <CardDescription>
              Average rental periods
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { duration: '1 Day', count: 142, percentage: 42 },
                { duration: '2-3 Days', count: 98, percentage: 29 },
                { duration: '1 Week', count: 67, percentage: 20 },
                { duration: '2+ Weeks', count: 31, percentage: 9 },
              ].map((period, index) => (
                <div key={period.duration} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{period.duration}</span>
                    <span className="text-neon-cyan font-bold">
                      {period.count} rentals ({period.percentage}%)
                    </span>
                  </div>
                  <div className="relative h-2 bg-gray-900 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${period.percentage}%` }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                      className="h-full bg-neon-cyan rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-purple/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5 text-neon-purple" />
              Maintenance Schedule
            </CardTitle>
            <CardDescription>
              Equipment maintenance adherence
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { status: 'Completed On-Time', count: 47, color: 'neon-green', icon: CheckCircle },
                { status: 'Scheduled (Next 7d)', count: 12, color: 'neon-cyan', icon: Clock },
                { status: 'Due Soon', count: 5, color: 'neon-orange', icon: AlertCircle },
                { status: 'Overdue', count: 0, color: 'red-500', icon: AlertCircle },
              ].map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.status}
                    className="flex items-center justify-between p-3 rounded-lg border border-gray-800 bg-gray-900"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={cn('h-4 w-4', `text-${item.color}`)} />
                      <span className="text-sm font-medium">{item.status}</span>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn(
                        'text-xs',
                        item.count === 0 ? 'bg-gray-800 border-gray-700' : `bg-${item.color}/10 text-${item.color} border-${item.color}/30`
                      )}
                    >
                      {item.count}
                    </Badge>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fulfillment Metrics */}
      <Card className="border-2 border-neon-orange/20">
        <CardHeader>
          <CardTitle>Fulfillment Performance</CardTitle>
          <CardDescription>
            Pickup, delivery, and return metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { metric: 'Avg Pickup Time', value: '15 min', status: 'Excellent', color: 'neon-green' },
              { metric: 'Avg Delivery Time', value: '42 min', status: 'Good', color: 'neon-cyan' },
              { metric: 'Return Processing', value: '12 min', status: 'Excellent', color: 'neon-green' },
            ].map((fulfillment) => (
              <div key={fulfillment.metric} className="text-center space-y-2">
                <div className="text-sm text-muted-foreground">{fulfillment.metric}</div>
                <div className={cn('text-3xl font-bold', `text-${fulfillment.color}`)}>
                  {fulfillment.value}
                </div>
                <Badge variant="outline" className={cn(`bg-${fulfillment.color}/10 text-${fulfillment.color} border-${fulfillment.color}/30`)}>
                  {fulfillment.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Customer Satisfaction Breakdown */}
      <Card className="border-2 border-neon-green/20">
        <CardHeader>
          <CardTitle>Customer Satisfaction Breakdown</CardTitle>
          <CardDescription>
            Satisfaction scores by service category
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { category: 'Equipment Quality', rating: 4.9, reviews: 189 },
              { category: 'Delivery/Pickup Service', rating: 4.8, reviews: 142 },
              { category: 'Customer Support', rating: 4.7, reviews: 167 },
              { category: 'Pricing Value', rating: 4.6, reviews: 134 },
              { category: 'Overall Experience', rating: 4.8, reviews: 247 },
            ].map((item, index) => (
              <div
                key={item.category}
                className="flex items-center justify-between p-3 rounded-lg border border-gray-800 bg-gray-900"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{item.category}</span>
                    <span className="text-lg font-bold text-neon-green">
                      {item.rating}/5
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 relative h-2 bg-gray-900 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.rating / 5) * 100}%` }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        className="h-full bg-neon-green rounded-full"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {item.reviews} reviews
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
