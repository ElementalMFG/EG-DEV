/**
 * Enhanced Analytics Dashboard Components
 * Data visualization with charts, metrics, and insights
 * Using recharts and shadcn chart components
 */

'use client'

import * as React from "react"
import { motion } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  Users,
  ShoppingCart,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Activity
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Metric Card with trend indicator
interface MetricCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
  variant?: "default" | "neon" | "audio" | "lighting"
  description?: string
  className?: string
}

export function MetricCard({
  title,
  value,
  change,
  changeLabel,
  icon,
  variant = "default",
  description,
  className
}: MetricCardProps) {
  const isPositive = change && change > 0
  const isNegative = change && change < 0

  const variantClasses = {
    default: "border-primary/20 hover:border-primary/40",
    neon: "border-neon-green/20 hover:border-neon-green/40 hover:shadow-neon-green",
    audio: "border-neon-purple/20 hover:border-neon-purple/40 hover:shadow-neon-purple",
    lighting: "border-neon-orange/20 hover:border-neon-orange/40 hover:shadow-neon-orange"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className={cn(
        "border-2 transition-all duration-300",
        variantClasses[variant],
        className
      )}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          {icon && (
            <div className={cn(
              "p-2 rounded-lg",
              variant === "neon" && "bg-neon-green/10 text-neon-green",
              variant === "audio" && "bg-neon-purple/10 text-neon-purple",
              variant === "lighting" && "bg-neon-orange/10 text-neon-orange",
              variant === "default" && "bg-primary/10 text-primary"
            )}>
              {icon}
            </div>
          )}
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-2">
            <div className="text-3xl font-bold">{value}</div>

            {change !== undefined && (
              <div className="flex items-center gap-2">
                <Badge
                  variant={isPositive ? "default" : isNegative ? "destructive" : "secondary"}
                  className="gap-1"
                >
                  {isPositive ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : isNegative ? (
                    <ArrowDownRight className="h-3 w-3" />
                  ) : null}
                  {Math.abs(change)}%
                </Badge>
                {changeLabel && (
                  <span className="text-xs text-muted-foreground">
                    {changeLabel}
                  </span>
                )}
              </div>
            )}

            {description && (
              <p className="text-xs text-muted-foreground mt-1">
                {description}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Revenue Overview Component
export function RevenueOverview({ className }: { className?: string }) {
  const data = [
    { month: "Jan", revenue: 45000, orders: 120 },
    { month: "Feb", revenue: 52000, orders: 142 },
    { month: "Mar", revenue: 61000, orders: 168 },
    { month: "Apr", revenue: 58000, orders: 155 },
    { month: "May", revenue: 68000, orders: 183 },
    { month: "Jun", revenue: 75000, orders: 201 }
  ]

  const totalRevenue = data.reduce((acc, curr) => acc + curr.revenue, 0)
  const avgRevenue = Math.round(totalRevenue / data.length)

  return (
    <Card className={cn("border-2 border-neon-green/20", className)}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold">Revenue Overview</CardTitle>
            <CardDescription>
              Total revenue and order trends
            </CardDescription>
          </div>
          <Badge variant="outline" className="gap-2">
            <TrendingUp className="h-4 w-4 text-green-500" />
            +18.2%
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-bold">${(totalRevenue / 1000).toFixed(0)}K</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Avg Monthly</p>
              <p className="text-2xl font-bold">${(avgRevenue / 1000).toFixed(0)}K</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Total Orders</p>
              <p className="text-2xl font-bold">{data.reduce((acc, curr) => acc + curr.orders, 0)}</p>
            </div>
          </div>

          {/* Simple Bar Chart Representation */}
          <div className="space-y-2">
            {data.map((item, index) => (
              <motion.div
                key={item.month}
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "100%", opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="space-y-1"
              >
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{item.month}</span>
                  <span className="font-semibold">${(item.revenue / 1000).toFixed(0)}K</span>
                </div>
                <div className="relative h-8 bg-muted rounded-lg overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.revenue / Math.max(...data.map(d => d.revenue))) * 100}%` }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.6, ease: "easeOut" }}
                    className="h-full bg-gradient-neon rounded-lg flex items-center justify-end pr-2"
                  >
                    <span className="text-xs font-semibold text-black">
                      {item.orders} orders
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Equipment Utilization Component
export function EquipmentUtilization({ className }: { className?: string }) {
  const categories = [
    { name: "Audio Systems", utilization: 87, count: 45, color: "neon-purple" },
    { name: "Lighting", utilization: 92, count: 68, color: "neon-orange" },
    { name: "Stage Equipment", utilization: 75, count: 23, color: "neon-blue" },
    { name: "DJ Equipment", utilization: 81, count: 34, color: "neon-green" }
  ]

  return (
    <Card className={cn("border-2 border-neon-purple/20", className)}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Equipment Utilization</CardTitle>
        <CardDescription>
          Active rentals by category
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    `bg-${category.color}`
                  )} />
                  <span className="font-medium">{category.name}</span>
                  <Badge variant="secondary" className="text-xs">
                    {category.count} items
                  </Badge>
                </div>
                <span className="text-sm font-bold">{category.utilization}%</span>
              </div>
              <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${category.utilization}%` }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.8, ease: "easeOut" }}
                  className={cn(
                    "h-full rounded-full",
                    `bg-${category.color}`
                  )}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Recent Activity Component
export function RecentActivity({ className }: { className?: string }) {
  const activities = [
    {
      type: "rental",
      title: "New Rental Booking",
      description: "Yamaha QL5 Digital Mixer",
      customer: "Event Productions Inc",
      time: "2 minutes ago",
      icon: Package,
      color: "neon-green"
    },
    {
      type: "order",
      title: "Order Completed",
      description: "L-Acoustics K2 Line Array",
      customer: "Sound Solutions LLC",
      time: "15 minutes ago",
      icon: ShoppingCart,
      color: "neon-purple"
    },
    {
      type: "customer",
      title: "New Customer",
      description: "Premium tier signup",
      customer: "Audio Dynamics",
      time: "1 hour ago",
      icon: Users,
      color: "neon-blue"
    },
    {
      type: "maintenance",
      title: "Maintenance Scheduled",
      description: "Chauvet Rogue R2X Wash",
      customer: "Warehouse A",
      time: "3 hours ago",
      icon: Activity,
      color: "neon-orange"
    }
  ]

  return (
    <Card className={cn("border-2 border-neon-blue/20", className)}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Recent Activity</CardTitle>
        <CardDescription>
          Latest updates and events
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const Icon = activity.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className={cn(
                  "p-2 rounded-lg",
                  `bg-${activity.color}/10`
                )}>
                  <Icon className={cn("h-4 w-4", `text-${activity.color}`)} />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sm">{activity.title}</p>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                  <p className="text-xs font-medium">{activity.customer}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
        <Button variant="outline" className="w-full mt-4">
          View All Activity
        </Button>
      </CardContent>
    </Card>
  )
}

// Complete Analytics Dashboard
export function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      {/* Top Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Revenue"
          value="$45.2K"
          change={18.2}
          changeLabel="vs last month"
          icon={<DollarSign className="h-4 w-4" />}
          variant="neon"
          description="Monthly recurring revenue"
        />
        <MetricCard
          title="Active Rentals"
          value="142"
          change={12.5}
          changeLabel="vs last week"
          icon={<Package className="h-4 w-4" />}
          variant="audio"
          description="Currently rented items"
        />
        <MetricCard
          title="Total Customers"
          value="2,847"
          change={5.3}
          changeLabel="new this month"
          icon={<Users className="h-4 w-4" />}
          variant="lighting"
          description="Active customer base"
        />
        <MetricCard
          title="Avg Order Value"
          value="$318"
          change={-2.1}
          changeLabel="vs last month"
          icon={<ShoppingCart className="h-4 w-4" />}
          variant="default"
          description="Per transaction"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <RevenueOverview />
        </div>
        <div className="lg:col-span-3">
          <RecentActivity />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid gap-6 md:grid-cols-2">
        <EquipmentUtilization />

        <Card className="border-2 border-neon-orange/20">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Quick Actions</CardTitle>
            <CardDescription>
              Common tasks and shortcuts
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            {[
              { label: "New Rental", icon: Calendar, href: "/admin/rentals/new" },
              { label: "Add Equipment", icon: Package, href: "/admin/equipment/new" },
              { label: "New Customer", icon: Users, href: "/admin/customers/new" },
              { label: "View Reports", icon: Activity, href: "/admin/reports" }
            ].map((action, index) => {
              const Icon = action.icon
              return (
                <motion.div
                  key={action.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Button
                    variant="outline"
                    className="w-full h-24 flex-col gap-2 border-2 hover:border-neon-green/60"
                    asChild
                  >
                    <a href={action.href}>
                      <Icon className="h-6 w-6" />
                      <span>{action.label}</span>
                    </a>
                  </Button>
                </motion.div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
