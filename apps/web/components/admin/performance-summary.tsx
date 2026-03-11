'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, TrendingDown, DollarSign, Users, Package, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MetricCardProps {
  title: string
  value: string | number
  change: number
  changeLabel: string
  icon: React.ReactNode
  format?: 'number' | 'currency' | 'percentage'
}

function MetricCard({ title, value, change, changeLabel, icon, format = 'number' }: MetricCardProps) {
  const isPositive = change >= 0

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
          {isPositive ? (
            <TrendingUp className="h-3 w-3 text-neon-green" />
          ) : (
            <TrendingDown className="h-3 w-3 text-red-500" />
          )}
          <span className={cn(isPositive ? "text-neon-green" : "text-red-500")}>
            {isPositive ? '+' : ''}{change}%
          </span>
          <span className="text-muted-foreground">{changeLabel}</span>
        </p>
      </CardContent>
    </Card>
  )
}

export function PerformanceSummary() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <MetricCard
        title="Revenue (30d)"
        value="$47,250"
        change={18.2}
        changeLabel="vs last month"
        icon={<DollarSign className="h-4 w-4" />}
        format="currency"
      />
      <MetricCard
        title="New Leads"
        value="142"
        change={12.5}
        changeLabel="vs last month"
        icon={<Users className="h-4 w-4" />}
      />
      <MetricCard
        title="Equipment Utilization"
        value="87%"
        change={5.3}
        changeLabel="vs last month"
        icon={<Package className="h-4 w-4" />}
        format="percentage"
      />
      <MetricCard
        title="AI Actions Today"
        value="247"
        change={23.1}
        changeLabel="vs yesterday"
        icon={<CheckCircle className="h-4 w-4" />}
      />
    </div>
  )
}
