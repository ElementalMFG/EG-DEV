/**
 * Insights & Analytics Page
 * PHASE2.4: Business intelligence and predictive analytics
 * Epic 2.4: Comprehensive analytics dashboard with AI-generated insights
 */

'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { RevenueIntelligence } from '@/components/admin/revenue-intelligence'
import { MarketingIntelligence } from '@/components/admin/marketing-intelligence'
import { OperationsAnalytics } from '@/components/admin/operations-analytics'
import {
  TrendingUp,
  BarChart,
  Search,
  Package,
  Sparkles,
  AlertCircle,
  CheckCircle
} from 'lucide-react'

export default function InsightsPage() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Analytics & Insights
        </h1>
        <p className="text-muted-foreground">
          AI-powered business intelligence, performance analytics, and predictive insights
        </p>
      </div>

      {/* Executive Summary - Overview Tab */}
      <Card className="border-2 border-neon-purple/20 bg-gradient-to-br from-neon-purple/5 to-transparent">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Sparkles className="h-6 w-6 text-neon-purple" />
                AI Executive Summary
              </CardTitle>
              <CardDescription className="mt-1">
                Auto-generated business intelligence for the last 30 days
              </CardDescription>
            </div>
            <Badge variant="outline" className="bg-neon-purple/10 text-neon-purple border-neon-purple/30">
              <Sparkles className="h-3 w-3 mr-1" />
              AI Generated
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-white leading-relaxed">
              Your business is performing <span className="text-neon-green font-semibold">exceptionally well</span> this month.
              Revenue is up <span className="text-neon-green font-semibold">18.2%</span> compared to last month, driven primarily by
              increased equipment utilization (87%) and successful marketing campaigns generating
              <span className="text-neon-cyan font-semibold"> 142 new leads</span>.
            </p>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="p-4 rounded-lg bg-neon-green/10 border border-neon-green/30">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-4 w-4 text-neon-green" />
                  <span className="text-sm font-medium text-neon-green">Key Wins</span>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Revenue +18.2% ($68.5K)</li>
                  <li>• Equipment utilization +5%</li>
                  <li>• Customer satisfaction: 4.8/5</li>
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-neon-orange/10 border border-neon-orange/30">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="h-4 w-4 text-neon-orange" />
                  <span className="text-sm font-medium text-neon-orange">Opportunities</span>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Optimize pricing for LED lights</li>
                  <li>• Upsell to top 5 customers</li>
                  <li>• Increase social engagement</li>
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-neon-cyan" />
                  <span className="text-sm font-medium text-neon-cyan">Predictions</span>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Next month: $74.2K revenue</li>
                  <li>• Q1 2025: 15% growth trend</li>
                  <li>• 12 high-probability leads</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-2 border-neon-green/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Revenue (30d)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon-green">$68,450</div>
            <p className="text-xs text-muted-foreground mt-1">
              +18.2% vs last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-cyan/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Search className="h-4 w-4" />
              Marketing ROI
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon-cyan">342%</div>
            <p className="text-xs text-muted-foreground mt-1">
              12.8K visitors, 142 leads
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-purple/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Package className="h-4 w-4" />
              Equipment Utilization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon-purple">87%</div>
            <p className="text-xs text-muted-foreground mt-1">
              +5% vs last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-orange/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <BarChart className="h-4 w-4" />
              Customer Satisfaction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-neon-orange">4.8/5</div>
            <p className="text-xs text-muted-foreground mt-1">
              247 reviews this month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Detailed Analytics */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            <span className="hidden sm:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="revenue" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            <span className="hidden sm:inline">Revenue</span>
          </TabsTrigger>
          <TabsTrigger value="marketing" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Marketing</span>
          </TabsTrigger>
          <TabsTrigger value="operations" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            <span className="hidden sm:inline">Operations</span>
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Coming Soon: Comprehensive Overview</CardTitle>
              <CardDescription>
                Integrated view of all key metrics and AI predictions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-12">
                The overview dashboard will combine insights from Revenue, Marketing, and Operations tabs with AI-generated recommendations and anomaly detection.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Revenue Tab */}
        <TabsContent value="revenue" className="space-y-6 mt-6">
          <RevenueIntelligence />
        </TabsContent>

        {/* Marketing Tab */}
        <TabsContent value="marketing" className="space-y-6 mt-6">
          <MarketingIntelligence />
        </TabsContent>

        {/* Operations Tab */}
        <TabsContent value="operations" className="space-y-6 mt-6">
          <OperationsAnalytics />
        </TabsContent>
      </Tabs>
    </div>
  )
}
