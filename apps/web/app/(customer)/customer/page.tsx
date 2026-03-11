/**
 * Customer Portal Homepage
 * PHASE4.1: Main dashboard with overview stats, active rentals, orders, and quick actions
 * Combines Phase 2 server-side data fetching with Phase 4.1 rich UI components
 */

'use client'

import { DashboardOverview } from '@/components/customer/dashboard-overview'
import { ActiveRentals } from '@/components/customer/active-rentals'
import { RecentOrders } from '@/components/customer/recent-orders'
import { QuickActions } from '@/components/customer/quick-actions'

export default function CustomerHomePage() {
  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-2">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Welcome back! Here's an overview of your account activity.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Main Content (2 columns) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Dashboard Overview Stats */}
          <DashboardOverview />

          {/* Active Rentals */}
          <ActiveRentals />

          {/* Recent Orders */}
          <RecentOrders />
        </div>

        {/* Right Column - Sidebar (1 column) */}
        <div className="lg:col-span-1">
          {/* Quick Actions */}
          <QuickActions />
        </div>
      </div>
    </div>
  )
}
