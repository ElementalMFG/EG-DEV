/**
 * AI Operations Dashboard
 * Real-time monitoring and analytics for AI system performance
 *
 * Features:
 * - Operations metrics (24h, 7d, 30d)
 * - Confidence tier distribution
 * - Success rate tracking
 * - Response time analytics
 * - Top performing flows
 * - Recent operations log
 */

'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Activity,
  TrendingUp,
  Clock,
  Target,
  CheckCircle2,
  AlertCircle,
  Zap,
  DollarSign,
  BarChart3,
  RefreshCw,
  Download,
  Filter
} from 'lucide-react'
import { toast } from 'sonner'

// Types
interface AIOperation {
  id: string
  operation_type: 'quote_generation' | 'lead_qualification' | 'equipment_recommendation' | 'sales_followup' | 'maintenance_scheduling' | 'rental_logistics'
  confidence_tier: 1 | 2 | 3 | 4
  status: 'pending' | 'completed' | 'failed' | 'requires_approval'
  response_time_ms: number
  created_at: string
  completed_at: string | null
  metadata: {
    input_params?: Record<string, any>
    output_data?: Record<string, any>
    error_message?: string
  }
}

interface DashboardMetrics {
  totalOperations: {
    '24h': number
    '7d': number
    '30d': number
  }
  operationsByType: {
    quote_generation: number
    lead_qualification: number
    equipment_recommendation: number
    sales_followup: number
    maintenance_scheduling: number
    rental_logistics: number
  }
  confidenceTierDistribution: {
    tier1: number
    tier2: number
    tier3: number
    tier4: number
  }
  successRate: {
    '24h': number
    '7d': number
    '30d': number
  }
  avgResponseTime: {
    '24h': number
    '7d': number
    '30d': number
  }
  costSavings: {
    totalHoursSaved: number
    estimatedDollarValue: number
  }
  topFlows: {
    flowName: string
    count: number
    avgConfidence: number
    successRate: number
  }[]
}

export default function AIOperationsDashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null)
  const [recentOperations, setRecentOperations] = useState<AIOperation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('24h')
  const [filterType, setFilterType] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Load dashboard data
  useEffect(() => {
    loadDashboardData()
  }, [timeRange, filterType])

  const loadDashboardData = async () => {
    setIsLoading(true)
    try {
      // Fetch metrics
      const metricsResponse = await fetch(`/api/admin/ai-operations/metrics?range=${timeRange}`)
      const metricsData = await metricsResponse.json()

      if (metricsData.success) {
        setMetrics(metricsData.metrics)
      }

      // Fetch recent operations
      const recentResponse = await fetch(`/api/admin/ai-operations/recent?limit=50${filterType !== 'all' ? `&type=${filterType}` : ''}`)
      const recentData = await recentResponse.json()

      if (recentData.success) {
        setRecentOperations(recentData.operations)
      }

      // If API fails, fall back to mock data
      if (!metricsData.success || !recentData.success) {
        toast.error('Failed to load dashboard data', {
          description: 'Using mock data for demonstration'
        })
        throw new Error('API failed, using mock data')
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error)

      // Fallback to mock data
      const mockMetrics: DashboardMetrics = {
        totalOperations: {
          '24h': 127,
          '7d': 892,
          '30d': 3456
        },
        operationsByType: {
          quote_generation: 45,
          lead_qualification: 32,
          equipment_recommendation: 28,
          sales_followup: 15,
          maintenance_scheduling: 5,
          rental_logistics: 2
        },
        confidenceTierDistribution: {
          tier1: 121, // 95.3%
          tier2: 4,   // 3.1%
          tier3: 2,   // 1.6%
          tier4: 0    // 0%
        },
        successRate: {
          '24h': 98.4,
          '7d': 97.8,
          '30d': 96.9
        },
        avgResponseTime: {
          '24h': 1850,
          '7d': 1920,
          '30d': 2100
        },
        costSavings: {
          totalHoursSaved: 284,
          estimatedDollarValue: 14200
        },
        topFlows: [
          { flowName: 'Quote Generation', count: 45, avgConfidence: 0.96, successRate: 100 },
          { flowName: 'Lead Qualification', count: 32, avgConfidence: 0.94, successRate: 96.9 },
          { flowName: 'Equipment Recommendation', count: 28, avgConfidence: 0.92, successRate: 96.4 },
          { flowName: 'Sales Follow-Up', count: 15, avgConfidence: 0.97, successRate: 100 },
          { flowName: 'Maintenance Scheduling', count: 5, avgConfidence: 0.91, successRate: 100 }
        ]
      }

      const mockOperations: AIOperation[] = [
        {
          id: 'op_1',
          operation_type: 'quote_generation',
          confidence_tier: 1,
          status: 'completed',
          response_time_ms: 1850,
          created_at: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
          completed_at: new Date(Date.now() - 2 * 60 * 1000 + 1850).toISOString(),
          metadata: {
            input_params: { eventType: 'wedding', attendees: 200 },
            output_data: { quoteValue: 8500, packages: 3 }
          }
        },
        {
          id: 'op_2',
          operation_type: 'lead_qualification',
          confidence_tier: 1,
          status: 'completed',
          response_time_ms: 2100,
          created_at: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          completed_at: new Date(Date.now() - 15 * 60 * 1000 + 2100).toISOString(),
          metadata: {
            input_params: { leadSource: 'website', company: 'TechCorp' },
            output_data: { score: 85, status: 'hot' }
          }
        },
        {
          id: 'op_3',
          operation_type: 'equipment_recommendation',
          confidence_tier: 2,
          status: 'completed',
          response_time_ms: 1650,
          created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          completed_at: new Date(Date.now() - 30 * 60 * 1000 + 1650).toISOString(),
          metadata: {
            input_params: { requirements: 'outdoor wedding sound system', budget: 5000 },
            output_data: { recommendations: 5, totalCost: 4800 }
          }
        },
        {
          id: 'op_4',
          operation_type: 'quote_generation',
          confidence_tier: 3,
          status: 'requires_approval',
          response_time_ms: 2300,
          created_at: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
          completed_at: null,
          metadata: {
            input_params: { eventType: 'concert', attendees: 5000 },
            output_data: { quoteValue: 125000, packages: 3 }
          }
        },
        {
          id: 'op_5',
          operation_type: 'sales_followup',
          confidence_tier: 1,
          status: 'completed',
          response_time_ms: 1200,
          created_at: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
          completed_at: new Date(Date.now() - 60 * 60 * 1000 + 1200).toISOString(),
          metadata: {
            input_params: { trigger: 'no_response_3days', leadId: 'lead_123' },
            output_data: { emailSent: true, channel: 'email' }
          }
        }
      ]

      setMetrics(mockMetrics)
      setRecentOperations(mockOperations)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRefresh = () => {
    loadDashboardData()
    toast.success('Dashboard refreshed')
  }

  const handleExport = async () => {
    try {
      const response = await fetch('/api/admin/ai-operations/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          range: timeRange,
          format: 'csv',
          includeMetadata: false
        })
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `ai-operations-${timeRange}-${new Date().toISOString().split('T')[0]}.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)

        toast.success('Export started', {
          description: 'Your report will download shortly'
        })
      } else {
        toast.error('Export failed', {
          description: 'Failed to generate export file'
        })
      }
    } catch (error) {
      console.error('Export error:', error)
      toast.error('Export failed', {
        description: 'Network error or server unavailable'
      })
    }
  }

  const getStatusColor = (status: AIOperation['status']) => {
    switch (status) {
      case 'completed': return 'text-neon-green border-neon-green'
      case 'pending': return 'text-neon-cyan border-neon-cyan'
      case 'failed': return 'text-red-500 border-red-500'
      case 'requires_approval': return 'text-neon-orange border-neon-orange'
      default: return 'text-gray-400 border-gray-400'
    }
  }

  const getTierColor = (tier: number) => {
    switch (tier) {
      case 1: return 'text-neon-green border-neon-green'
      case 2: return 'text-neon-cyan border-neon-cyan'
      case 3: return 'text-neon-orange border-neon-orange'
      case 4: return 'text-neon-purple border-neon-purple'
      default: return 'text-gray-400 border-gray-400'
    }
  }

  const formatOperationType = (type: string) => {
    return type
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)

    if (diffMins < 60) return `${diffMins}m ago`
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`
    return `${Math.floor(diffMins / 1440)}d ago`
  }

  const filteredOperations = recentOperations.filter(op => {
    const matchesType = filterType === 'all' || op.operation_type === filterType
    const matchesSearch = searchQuery === '' ||
      op.operation_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      op.id.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesType && matchesSearch
  })

  if (!metrics) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-neon-cyan mx-auto mb-4" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-neon bg-clip-text text-transparent">
            AI Operations Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Real-time monitoring and analytics for AI system performance
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleRefresh} disabled={isLoading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Time Range Selector */}
      <Tabs value={timeRange} onValueChange={(v) => setTimeRange(v as '24h' | '7d' | '30d')}>
        <TabsList>
          <TabsTrigger value="24h">Last 24 Hours</TabsTrigger>
          <TabsTrigger value="7d">Last 7 Days</TabsTrigger>
          <TabsTrigger value="30d">Last 30 Days</TabsTrigger>
        </TabsList>

        <TabsContent value={timeRange} className="space-y-6">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Operations */}
            <Card className="border-2 border-neon-cyan/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Operations</CardTitle>
                <Activity className="h-4 w-4 text-neon-cyan" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-neon-cyan">
                  {metrics.totalOperations[timeRange].toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Automated AI operations
                </p>
              </CardContent>
            </Card>

            {/* Success Rate */}
            <Card className="border-2 border-neon-green/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-neon-green" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-neon-green">
                  {metrics.successRate[timeRange].toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Operations completed successfully
                </p>
              </CardContent>
            </Card>

            {/* Avg Response Time */}
            <Card className="border-2 border-neon-purple/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
                <Clock className="h-4 w-4 text-neon-purple" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-neon-purple">
                  {(metrics.avgResponseTime[timeRange] / 1000).toFixed(2)}s
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Average processing time
                </p>
              </CardContent>
            </Card>

            {/* Cost Savings */}
            <Card className="border-2 border-neon-orange/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Cost Savings</CardTitle>
                <DollarSign className="h-4 w-4 text-neon-orange" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-neon-orange">
                  ${metrics.costSavings.estimatedDollarValue.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {metrics.costSavings.totalHoursSaved}h saved vs manual
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Confidence Tier Distribution */}
            <Card className="border-2 border-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-neon-cyan" />
                  Confidence Tier Distribution
                </CardTitle>
                <CardDescription>Operations by confidence tier</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { tier: 1, count: metrics.confidenceTierDistribution.tier1, label: 'Tier 1 (Auto)', color: 'neon-green' },
                    { tier: 2, count: metrics.confidenceTierDistribution.tier2, label: 'Tier 2 (Auto + Notify)', color: 'neon-cyan' },
                    { tier: 3, count: metrics.confidenceTierDistribution.tier3, label: 'Tier 3 (Approval)', color: 'neon-orange' },
                    { tier: 4, count: metrics.confidenceTierDistribution.tier4, label: 'Tier 4 (Human-Led)', color: 'neon-purple' }
                  ].map(({ tier, count, label, color }) => {
                    const total = Object.values(metrics.confidenceTierDistribution).reduce((a, b) => a + b, 0)
                    const percentage = (count / total) * 100
                    return (
                      <div key={tier}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">{label}</span>
                          <span className={`text-sm font-semibold text-${color}`}>
                            {count} ({percentage.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-2">
                          <div
                            className={`bg-${color} h-2 rounded-full transition-all`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Operations by Type */}
            <Card className="border-2 border-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-neon-purple" />
                  Operations by Type
                </CardTitle>
                <CardDescription>Breakdown by operation category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(metrics.operationsByType)
                    .sort(([, a], [, b]) => b - a)
                    .map(([type, count]) => {
                      const total = Object.values(metrics.operationsByType).reduce((a, b) => a + b, 0)
                      const percentage = (count / total) * 100
                      return (
                        <div key={type}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm">{formatOperationType(type)}</span>
                            <span className="text-sm font-semibold text-neon-cyan">
                              {count} ({percentage.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="w-full bg-gray-800 rounded-full h-2">
                            <div
                              className="bg-neon-cyan h-2 rounded-full transition-all"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      )
                    })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Performing Flows */}
          <Card className="border-2 border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-neon-green" />
                Top Performing Flows
              </CardTitle>
              <CardDescription>Best performing AI flows by volume and success rate</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {metrics.topFlows.map((flow, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg border border-gray-800">
                    <div className="flex-1">
                      <div className="font-semibold">{flow.flowName}</div>
                      <div className="text-sm text-muted-foreground">
                        {flow.count} operations • {(flow.avgConfidence * 100).toFixed(1)}% avg confidence
                      </div>
                    </div>
                    <Badge className={`${flow.successRate >= 98 ? 'text-neon-green border-neon-green' : 'text-neon-cyan border-neon-cyan'}`}>
                      {flow.successRate.toFixed(1)}% success
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Operations */}
          <Card className="border-2 border-gray-800">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-neon-cyan" />
                    Recent Operations
                  </CardTitle>
                  <CardDescription>Latest AI operations and their status</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Search operations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64"
                  />
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="quote_generation">Quote Generation</SelectItem>
                      <SelectItem value="lead_qualification">Lead Qualification</SelectItem>
                      <SelectItem value="equipment_recommendation">Equipment Recommendation</SelectItem>
                      <SelectItem value="sales_followup">Sales Follow-Up</SelectItem>
                      <SelectItem value="maintenance_scheduling">Maintenance Scheduling</SelectItem>
                      <SelectItem value="rental_logistics">Rental Logistics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredOperations.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No operations found
                  </div>
                ) : (
                  filteredOperations.map((op) => (
                    <div key={op.id} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg border border-gray-800 hover:border-neon-cyan/50 transition-all">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{formatOperationType(op.operation_type)}</span>
                          <Badge variant="outline" className={getTierColor(op.confidence_tier)}>
                            Tier {op.confidence_tier}
                          </Badge>
                          <Badge variant="outline" className={getStatusColor(op.status)}>
                            {op.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatTimestamp(op.created_at)} • {op.response_time_ms}ms response
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground mb-1">ID: {op.id}</div>
                        {op.status === 'completed' && (
                          <CheckCircle2 className="h-5 w-5 text-neon-green ml-auto" />
                        )}
                        {op.status === 'requires_approval' && (
                          <AlertCircle className="h-5 w-5 text-neon-orange ml-auto" />
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
