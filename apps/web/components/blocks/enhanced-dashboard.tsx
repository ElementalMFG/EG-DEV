'use client'

import * as React from "react"
import { motion } from "framer-motion"
import {
  BarChart3,
  Users,
  DollarSign,
  TrendingUp,
  Calendar,
  Volume2,
  Zap,
  Music,
  Settings,
  FileText,
  Package,
  MapPin,
  Phone,
  Mail,
  Search,
  Filter,
  Download,
  Bell
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  SidebarFooter
} from "@/components/ui/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

// Enhanced Dashboard with proven patterns from shadcn ecosystem
const sidebarItems = [
  {
    title: "Dashboard",
    icon: BarChart3,
    url: "/dashboard",
    isActive: true
  },
  {
    title: "Equipment",
    icon: Package,
    url: "/equipment",
    badge: "432"
  },
  {
    title: "Audio Systems",
    icon: Volume2,
    url: "/audio",
    badge: "New"
  },
  {
    title: "Lighting",
    icon: Zap,
    url: "/lighting"
  },
  {
    title: "Events",
    icon: Calendar,
    url: "/events",
    badge: "12"
  },
  {
    title: "Customers",
    icon: Users,
    url: "/customers"
  },
  {
    title: "Reports",
    icon: FileText,
    url: "/reports"
  },
  {
    title: "Settings",
    icon: Settings,
    url: "/settings"
  }
]

const recentBookings = [
  {
    id: "BK001",
    customer: "Corporate Events Inc",
    event: "Annual Conference 2024",
    equipment: "PA System + Lighting",
    date: "2024-01-15",
    value: "$3,200",
    status: "confirmed",
    avatar: "/avatars/01.png"
  },
  {
    id: "BK002",
    customer: "Wedding Bliss",
    event: "Smith Wedding",
    equipment: "Sound System + DJ Setup",
    date: "2024-01-20",
    value: "$1,850",
    status: "pending",
    avatar: "/avatars/02.png"
  },
  {
    id: "BK003",
    customer: "Music Festival Ltd",
    event: "Summer Sounds Festival",
    equipment: "Main Stage Package",
    date: "2024-02-01",
    value: "$12,500",
    status: "confirmed",
    avatar: "/avatars/03.png"
  },
  {
    id: "BK004",
    customer: "Tech Startup",
    event: "Product Launch",
    equipment: "Presentation Setup",
    date: "2024-01-18",
    value: "$950",
    status: "completed",
    avatar: "/avatars/04.png"
  }
]

function AppSidebar() {
  return (
    <Sidebar className="border-r border-neon-green/20">
      <SidebarHeader className="border-b border-neon-green/20">
        <div className="flex items-center gap-2 px-4 py-3">
          <div className="w-8 h-8 bg-gradient-neon rounded-lg flex items-center justify-center">
            <Music className="w-4 h-4 text-black" />
          </div>
          <div>
            <h2 className="font-bold text-sm">EG Sound & Lighting</h2>
            <p className="text-xs text-muted-foreground">Professional A/V</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {sidebarItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={item.isActive}
                className={cn(
                  "w-full justify-start gap-3 px-4 py-3 hover:bg-neon-green/10",
                  item.isActive && "bg-neon-green/20 text-neon-green border-r-2 border-neon-green"
                )}
              >
                <a href={item.url}>
                  <item.icon className="w-4 h-4" />
                  <span>{item.title}</span>
                  {item.badge && (
                    <Badge
                      variant={item.badge === "New" ? "default" : "secondary"}
                      className={cn(
                        "ml-auto text-xs",
                        item.badge === "New" && "bg-neon-green text-black"
                      )}
                    >
                      {item.badge}
                    </Badge>
                  )}
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="border-t border-neon-green/20 p-4">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src="/avatars/admin.png" />
            <AvatarFallback className="bg-neon-green text-black">JD</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium">John Doe</p>
            <p className="text-xs text-muted-foreground">Administrator</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

function DashboardMetrics() {
  const metrics = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: "+20.1%",
      changeType: "increase",
      icon: DollarSign,
      color: "neon-green"
    },
    {
      title: "Active Bookings",
      value: "127",
      change: "+12.5%",
      changeType: "increase",
      icon: Calendar,
      color: "neon-blue"
    },
    {
      title: "Equipment Utilization",
      value: "89.2%",
      change: "+4.3%",
      changeType: "increase",
      icon: TrendingUp,
      color: "neon-purple"
    },
    {
      title: "Customer Satisfaction",
      value: "98.1%",
      change: "+2.1%",
      changeType: "increase",
      icon: Users,
      color: "neon-orange"
    }
  ]

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => (
        <motion.div
          key={metric.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className={cn(
            "border-2 bg-card/50 backdrop-blur-sm hover:shadow-elevated transition-all duration-300",
            `border-${metric.color}/30 hover:border-${metric.color}/60`
          )}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {metric.title}
              </CardTitle>
              <metric.icon className={cn("h-4 w-4", `text-${metric.color}`)} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className={cn(
                "text-xs flex items-center gap-1",
                metric.changeType === "increase" ? "text-neon-green" : "text-destructive"
              )}>
                <TrendingUp className="h-3 w-3" />
                {metric.change} from last month
              </p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}

function RecentBookingsTable() {
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
          <CardDescription>Latest equipment bookings and events</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center space-x-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-[250px]" />
                  <Skeleton className="h-4 w-[200px]" />
                </div>
                <Skeleton className="h-6 w-16" />
              </div>
            ))}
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
            <CardTitle>Recent Bookings</CardTitle>
            <CardDescription>Latest equipment bookings and events</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Event</TableHead>
              <TableHead>Equipment</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentBookings.map((booking) => (
              <TableRow key={booking.id} className="hover:bg-muted/50">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={booking.avatar} />
                      <AvatarFallback>{booking.customer.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{booking.customer}</p>
                      <p className="text-sm text-muted-foreground">{booking.id}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{booking.event}</TableCell>
                <TableCell>{booking.equipment}</TableCell>
                <TableCell>{booking.date}</TableCell>
                <TableCell className="font-medium">{booking.value}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      booking.status === "confirmed" ? "default" :
                      booking.status === "pending" ? "secondary" :
                      "outline"
                    }
                    className={cn(
                      booking.status === "confirmed" && "bg-neon-green text-black",
                      booking.status === "pending" && "bg-neon-orange text-black"
                    )}
                  >
                    {booking.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export function EnhancedDashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-mesh-dark">
        <AppSidebar />

        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="sticky top-0 z-50 w-full border-b border-neon-green/20 bg-background/80 backdrop-blur-md">
            <div className="flex h-16 items-center gap-4 px-6">
              <SidebarTrigger className="hover:bg-neon-green/10" />

              <div className="flex-1 flex items-center gap-4">
                <div className="relative max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search equipment, customers, events..."
                    className="pl-10 bg-background/50 border-neon-green/30 focus:border-neon-green"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="relative hover:bg-neon-green/10">
                  <Bell className="h-4 w-4" />
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 bg-neon-orange text-black text-xs">
                    3
                  </Badge>
                </Button>

                <Avatar className="w-8 h-8">
                  <AvatarImage src="/avatars/admin.png" />
                  <AvatarFallback className="bg-neon-green text-black">JD</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                  <p className="text-muted-foreground">Welcome back, John. Here's what's happening today.</p>
                </div>
                <Button variant="neon" className="animate-pulse-neon">
                  <Calendar className="h-4 w-4 mr-2" />
                  New Booking
                </Button>
              </div>
            </motion.div>

            <DashboardMetrics />

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <RecentBookingsTable />
              </div>

              <div className="space-y-6">
                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-2">
                    <Button variant="outline" className="justify-start gap-2 hover:bg-neon-green/10">
                      <Package className="h-4 w-4" />
                      Add Equipment
                    </Button>
                    <Button variant="outline" className="justify-start gap-2 hover:bg-neon-purple/10">
                      <Users className="h-4 w-4" />
                      New Customer
                    </Button>
                    <Button variant="outline" className="justify-start gap-2 hover:bg-neon-blue/10">
                      <Calendar className="h-4 w-4" />
                      Schedule Event
                    </Button>
                    <Button variant="outline" className="justify-start gap-2 hover:bg-neon-orange/10">
                      <FileText className="h-4 w-4" />
                      Generate Report
                    </Button>
                  </CardContent>
                </Card>

                {/* Upcoming Events */}
                <Card>
                  <CardHeader>
                    <CardTitle>Upcoming Events</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { name: "Smith Wedding", date: "Today, 6:00 PM", location: "Garden Venue" },
                      { name: "Corporate Conference", date: "Tomorrow, 9:00 AM", location: "Convention Center" },
                      { name: "Music Festival", date: "Feb 1, 2:00 PM", location: "Central Park" }
                    ].map((event, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 rounded-lg border border-neon-green/20 hover:bg-neon-green/5">
                        <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{event.name}</p>
                          <p className="text-xs text-muted-foreground">{event.date}</p>
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {event.location}
                          </p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}