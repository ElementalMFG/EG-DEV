"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Volume2,
  Lightbulb,
  Thermometer,
  Zap,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Calendar,
  BarChart3,
  PieChart,
  LineChart
} from "lucide-react"

interface MetricCardProps {
  title: string
  value: string | number
  change?: number
  icon: React.ReactNode
  trend?: "up" | "down" | "neutral"
  color: "neon-green" | "neon-blue" | "neon-purple" | "neon-orange" | "neon-yellow"
  description?: string
}

function MetricCard({ title, value, change, icon, trend, color, description }: MetricCardProps) {
  const getTrendIcon = () => {
    if (trend === "up") return <TrendingUp className="w-4 h-4 text-green-400" />
    if (trend === "down") return <TrendingDown className="w-4 h-4 text-red-400" />
    return null
  }

  return (
    <Card className={cn(
      "bg-black/95 border transition-all duration-300 hover:shadow-lg",
      `border-${color}/20 hover:border-${color}/40 hover:shadow-${color}/20`
    )}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className={cn("p-2 rounded-lg", `bg-${color}/10`)}>
            <div className={cn(`text-${color}`)}>{icon}</div>
          </div>
          {getTrendIcon()}
        </div>
        <div className="mt-4">
          <div className={cn("text-2xl font-bold", `text-${color}`)}>{value}</div>
          <div className="text-sm text-gray-400 mt-1">{title}</div>
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              <span className={cn(
                "text-xs",
                trend === "up" ? "text-green-400" : trend === "down" ? "text-red-400" : "text-gray-400"
              )}>
                {change > 0 ? "+" : ""}{change}%
              </span>
              <span className="text-xs text-gray-500">vs last period</span>
            </div>
          )}
          {description && (
            <p className="text-xs text-gray-500 mt-2">{description}</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

interface SystemStatusProps {
  systems: Array<{
    name: string
    status: "online" | "warning" | "offline"
    uptime: string
    load: number
  }>
}

function SystemStatus({ systems }: SystemStatusProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "text-green-400"
      case "warning": return "text-yellow-400"
      case "offline": return "text-red-400"
      default: return "text-gray-400"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online": return <CheckCircle className="w-4 h-4" />
      case "warning": return <AlertTriangle className="w-4 h-4" />
      case "offline": return <Zap className="w-4 h-4" />
      default: return <CheckCircle className="w-4 h-4" />
    }
  }

  return (
    <Card className="bg-black/95 border-neon-green/20">
      <CardHeader>
        <CardTitle className="text-neon-green flex items-center gap-2">
          <Activity className="w-5 h-5" />
          System Status
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {systems.map((system, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-black/40 rounded-lg border border-gray-700/50">
              <div className="flex items-center gap-3">
                <div className={getStatusColor(system.status)}>
                  {getStatusIcon(system.status)}
                </div>
                <div>
                  <div className="font-medium text-white">{system.name}</div>
                  <div className="text-sm text-gray-400">Uptime: {system.uptime}</div>
                </div>
              </div>
              <div className="text-right">
                <div className={cn("text-sm font-medium", getStatusColor(system.status))}>
                  {system.status.toUpperCase()}
                </div>
                <div className="text-xs text-gray-400">Load: {system.load}%</div>
                <Progress value={system.load} className="w-20 h-2 mt-1" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

interface RealtimeChartProps {
  title: string
  data: Array<{ time: string; value: number }>
  color: string
  unit?: string
}

function RealtimeChart({ title, data, color, unit = "" }: RealtimeChartProps) {
  return (
    <Card className="bg-black/95 border-neon-blue/20">
      <CardHeader>
        <CardTitle className="text-neon-blue flex items-center gap-2">
          <LineChart className="w-5 h-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          {/* Placeholder for actual chart component */}
          <div className="w-full h-full bg-black/40 rounded-lg border border-gray-700/50 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-neon-blue/40 mx-auto mb-2" />
              <p className="text-sm text-gray-400">Real-time {title} Chart</p>
              <p className="text-xs text-gray-500 mt-1">
                Current: {data[data.length - 1]?.value || 0}{unit}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface EventLogProps {
  events: Array<{
    timestamp: string
    type: "info" | "warning" | "error" | "success"
    message: string
    system: string
  }>
}

function EventLog({ events }: EventLogProps) {
  const getEventColor = (type: string) => {
    switch (type) {
      case "success": return "text-green-400"
      case "warning": return "text-yellow-400"
      case "error": return "text-red-400"
      case "info": return "text-blue-400"
      default: return "text-gray-400"
    }
  }

  return (
    <Card className="bg-black/95 border-neon-purple/20">
      <CardHeader>
        <CardTitle className="text-neon-purple flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Event Log
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {events.map((event, index) => (
            <div key={index} className="flex items-start gap-3 p-2 bg-black/40 rounded border border-gray-700/30">
              <div className="text-xs text-gray-500 font-mono min-w-[60px]">
                {event.timestamp}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={cn("text-xs", getEventColor(event.type))}
                  >
                    {event.type.toUpperCase()}
                  </Badge>
                  <span className="text-xs text-gray-400">{event.system}</span>
                </div>
                <p className="text-sm text-white mt-1">{event.message}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function AVDashboard() {
  const [metrics] = React.useState([
    {
      title: "Active Fixtures",
      value: 24,
      change: 8,
      icon: <Lightbulb className="w-6 h-6" />,
      trend: "up" as const,
      color: "neon-green" as const,
      description: "Currently powered lighting fixtures"
    },
    {
      title: "Audio Channels",
      value: "8/12",
      change: -5,
      icon: <Volume2 className="w-6 h-6" />,
      trend: "down" as const,
      color: "neon-blue" as const,
      description: "Active audio input channels"
    },
    {
      title: "System Load",
      value: "73%",
      change: 12,
      icon: <Activity className="w-6 h-6" />,
      trend: "up" as const,
      color: "neon-purple" as const,
      description: "Overall system utilization"
    },
    {
      title: "Temperature",
      value: "67°F",
      change: 2,
      icon: <Thermometer className="w-6 h-6" />,
      trend: "neutral" as const,
      color: "neon-orange" as const,
      description: "Equipment room temperature"
    },
    {
      title: "Power Draw",
      value: "12.4kW",
      change: -3,
      icon: <Zap className="w-6 h-6" />,
      trend: "down" as const,
      color: "neon-yellow" as const,
      description: "Total power consumption"
    },
    {
      title: "Active Shows",
      value: 3,
      change: 1,
      icon: <Users className="w-6 h-6" />,
      trend: "up" as const,
      color: "neon-green" as const,
      description: "Currently running shows"
    }
  ])

  const [systems] = React.useState([
    { name: "Audio Console", status: "online" as const, uptime: "15d 7h 23m", load: 45 },
    { name: "Lighting Controller", status: "online" as const, uptime: "15d 7h 23m", load: 68 },
    { name: "Video Processor", status: "warning" as const, uptime: "2d 14h 12m", load: 89 },
    { name: "Network Switch", status: "online" as const, uptime: "28d 3h 45m", load: 23 },
    { name: "Power Distribution", status: "online" as const, uptime: "15d 7h 23m", load: 76 },
    { name: "Climate Control", status: "offline" as const, uptime: "0h 0m", load: 0 }
  ])

  const [chartData] = React.useState({
    audio: Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      value: Math.floor(Math.random() * 80) + 20
    })),
    lighting: Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      value: Math.floor(Math.random() * 100) + 10
    })),
    power: Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      value: Math.floor(Math.random() * 20) + 10
    }))
  })

  const [events] = React.useState([
    {
      timestamp: "14:23",
      type: "success" as const,
      message: "Scene 'Concert Main' activated successfully",
      system: "Lighting"
    },
    {
      timestamp: "14:22",
      type: "info" as const,
      message: "Audio channel 5 gain adjusted to +12dB",
      system: "Audio"
    },
    {
      timestamp: "14:21",
      type: "warning" as const,
      message: "Video processor temperature above normal",
      system: "Video"
    },
    {
      timestamp: "14:19",
      type: "info" as const,
      message: "New show cue list loaded: 'Summer Concert 2024'",
      system: "Control"
    },
    {
      timestamp: "14:18",
      type: "error" as const,
      message: "Climate control system offline",
      system: "HVAC"
    },
    {
      timestamp: "14:17",
      type: "success" as const,
      message: "All fixtures synchronized successfully",
      system: "Lighting"
    }
  ])

  return (
    <div className="w-full bg-gradient-to-br from-black via-gray-900 to-black p-6 rounded-xl border border-neon-green/20">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-neon-green mb-2 flex items-center gap-3">
          <BarChart3 className="w-6 h-6" />
          EG SOUND & LIGHTING DASHBOARD
          <Badge className="bg-neon-green/20 text-neon-green border-neon-green/40">
            REAL-TIME
          </Badge>
        </h2>
        <p className="text-neon-green/60">Comprehensive monitoring and control of audio/visual systems</p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-black/60 border border-neon-green/20">
          <TabsTrigger value="overview" className="data-[state=active]:bg-neon-green data-[state=active]:text-black">
            Overview
          </TabsTrigger>
          <TabsTrigger value="systems" className="data-[state=active]:bg-neon-green data-[state=active]:text-black">
            Systems
          </TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-neon-green data-[state=active]:text-black">
            Analytics
          </TabsTrigger>
          <TabsTrigger value="events" className="data-[state=active]:bg-neon-green data-[state=active]:text-black">
            Events
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="systems" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SystemStatus systems={systems} />
            <Card className="bg-black/95 border-neon-blue/20">
              <CardHeader>
                <CardTitle className="text-neon-blue flex items-center gap-2">
                  <PieChart className="w-5 h-5" />
                  Resource Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-white">CPU Usage</span>
                      <span className="text-sm text-neon-blue">73%</span>
                    </div>
                    <Progress value={73} className="h-3" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-white">Memory Usage</span>
                      <span className="text-sm text-neon-purple">58%</span>
                    </div>
                    <Progress value={58} className="h-3" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-white">Network I/O</span>
                      <span className="text-sm text-neon-green">34%</span>
                    </div>
                    <Progress value={34} className="h-3" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-white">Storage</span>
                      <span className="text-sm text-neon-orange">82%</span>
                    </div>
                    <Progress value={82} className="h-3" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <RealtimeChart
              title="Audio Levels"
              data={chartData.audio}
              color="neon-blue"
              unit="dB"
            />
            <RealtimeChart
              title="Lighting Load"
              data={chartData.lighting}
              color="neon-green"
              unit="%"
            />
            <RealtimeChart
              title="Power Consumption"
              data={chartData.power}
              color="neon-yellow"
              unit="kW"
            />
          </div>
        </TabsContent>

        <TabsContent value="events" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <EventLog events={events} />
            <Card className="bg-black/95 border-neon-orange/20">
              <CardHeader>
                <CardTitle className="text-neon-orange flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Scheduled Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-black/40 rounded border border-gray-700/30">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-white">Summer Concert Series</h4>
                        <p className="text-sm text-gray-400">Main Stage Setup</p>
                      </div>
                      <Badge className="bg-neon-green/20 text-neon-green">
                        Tomorrow
                      </Badge>
                    </div>
                  </div>
                  <div className="p-3 bg-black/40 rounded border border-gray-700/30">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-white">Equipment Maintenance</h4>
                        <p className="text-sm text-gray-400">Quarterly Service</p>
                      </div>
                      <Badge className="bg-neon-blue/20 text-neon-blue">
                        Next Week
                      </Badge>
                    </div>
                  </div>
                  <div className="p-3 bg-black/40 rounded border border-gray-700/30">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-white">System Backup</h4>
                        <p className="text-sm text-gray-400">Automated weekly backup</p>
                      </div>
                      <Badge className="bg-neon-purple/20 text-neon-purple">
                        Sunday
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <div className="mt-6 flex justify-center">
        <div className="flex gap-4 bg-black/60 p-4 rounded-lg border border-neon-green/20">
          <Button
            variant="outline"
            className="border-neon-green/40 text-neon-green hover:bg-neon-green/10"
          >
            <Activity className="w-4 h-4 mr-2" />
            System Check
          </Button>
          <Button
            variant="outline"
            className="border-neon-blue/40 text-neon-blue hover:bg-neon-blue/10"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Schedule
          </Button>
          <Button
            variant="outline"
            className="border-neon-purple/40 text-neon-purple hover:bg-neon-purple/10"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Reports
          </Button>
        </div>
      </div>
    </div>
  )
}