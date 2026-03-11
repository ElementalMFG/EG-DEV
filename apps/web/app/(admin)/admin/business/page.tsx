/**
 * Business Operations Page
 * PHASE2.2: Unified revenue operations - Sales + Equipment + Customers + Active Rentals
 * Epic 2.2: All business revenue operations in one place
 */

'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SalesPipeline } from '@/components/admin/sales-pipeline'
import { EquipmentStatus } from '@/components/admin/equipment-status'
import { ActiveRentals } from '@/components/admin/active-rentals'
import { CustomerOverview } from '@/components/admin/customer-overview'
import { TrendingUp, Package, Users, Calendar } from 'lucide-react'

export default function BusinessOperationsPage() {
  const [activeTab, setActiveTab] = useState('pipeline')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Business Operations
        </h1>
        <p className="text-muted-foreground">
          Unified revenue operations center - manage sales, equipment, customers, and active rentals
        </p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="pipeline" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            <span className="hidden sm:inline">Pipeline</span>
          </TabsTrigger>
          <TabsTrigger value="customers" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">Customers</span>
          </TabsTrigger>
          <TabsTrigger value="equipment" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            <span className="hidden sm:inline">Equipment</span>
          </TabsTrigger>
          <TabsTrigger value="rentals" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span className="hidden sm:inline">Active Rentals</span>
          </TabsTrigger>
        </TabsList>

        {/* Pipeline Tab */}
        <TabsContent value="pipeline" className="space-y-6 mt-6">
          <SalesPipeline />
        </TabsContent>

        {/* Customers Tab */}
        <TabsContent value="customers" className="space-y-6 mt-6">
          <CustomerOverview />
        </TabsContent>

        {/* Equipment Tab */}
        <TabsContent value="equipment" className="space-y-6 mt-6">
          <EquipmentStatus />
        </TabsContent>

        {/* Active Rentals Tab */}
        <TabsContent value="rentals" className="space-y-6 mt-6">
          <ActiveRentals />
        </TabsContent>
      </Tabs>
    </div>
  )
}
