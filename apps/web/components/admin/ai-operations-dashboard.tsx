'use client'

/**
 * AI Operations Dashboard
 *
 * Real-time monitoring and management of all AI operations
 * Following agentic architecture principles from Crytical-Agentic-dev-info.md
 *
 * Features:
 * - Live operation metrics (operations/hour, success rate, avg execution time)
 * - Recent operations feed with status
 * - Cost tracking (tokens used, API costs)
 * - Approval queue (high-risk operations requiring human review)
 * - Performance charts and analytics
 */

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Brain,
  TrendingUp,
  Clock,
  DollarSign,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Zap,
  Activity,
  BarChart3,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { AIPerformanceCharts } from './ai-performance-charts'

interface AIOperation {
  id: string
  operation_type: string
  status: string
  confidence_score: number
  execution_time_ms: number
  tokens_used: number
  created_at: string
  metadata?: any
}

interface AIMetrics {
  total_operations: number
  operations_last_hour: number
  success_rate: number
  average_execution_time: number
  total_tokens_used: number
  estimated_cost: number
}

interface AIApproval {
  id: string
  operation_type: string
  risk_level: string
  confidence_score: number
  created_at: string
  request_data: any
}

export function AIOperationsDashboard() {
  const [operations, setOperations] = useState<AIOperation[]>([])
  const [metrics, setMetrics] = useState<AIMetrics | null>(null)
  const [approvals, setApprovals] = useState<AIApproval[]>([])
  const [loading, setLoading] = useState(true)
  const [autoRefresh, setAutoRefresh] = useState(true)

  useEffect(() => {
    fetchDashboardData()

    // Auto-refresh every 30 seconds if enabled
    if (autoRefresh) {
      const interval = setInterval(fetchDashboardData, 30000)
      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)

      // Fetch recent operations
      const opsResponse = await fetch('/api/ai/operations?limit=20')
      if (opsResponse.ok) {
        const opsData = await opsResponse.json()
        setOperations(opsData.operations || [])
        if (opsData.metrics) {
          setMetrics(opsData.metrics)
        }
      }

      // Fetch pending approvals
      const approvalsResponse = await fetch('/api/ai/approvals?status=pending&limit=10')
      if (approvalsResponse.ok) {
        const approvalsData = await approvalsResponse.json()
        setApprovals(approvalsData.approvals || [])
      }

    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getOperationTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      lead_qualification: 'Lead Qualification',
      content_generation: 'Content Generation',
      equipment_recommendation: 'Equipment Recommendation',
      seo_optimization: 'SEO Optimization',
      inventory_optimization: 'Inventory Optimization',
    }
    return labels[type] || type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      completed: { variant: 'default', icon: CheckCircle2, color: 'text-green-500' },
      pending_approval: { variant: 'secondary', icon: AlertTriangle, color: 'text-yellow-500' },
      failed: { variant: 'destructive', icon: XCircle, color: 'text-red-500' },
      running: { variant: 'outline', icon: RefreshCw, color: 'text-blue-500' },
    }

    const config = variants[status] || variants.running
    const Icon = config.icon

    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className={`h-3 w-3 ${config.color}`} />
        {status.replace(/_/g, ' ')}
      </Badge>
    )
  }

  const getRiskBadge = (level: string) => {
    const colors: Record<string, string> = {
      low: 'bg-green-500/10 text-green-500',
      medium: 'bg-yellow-500/10 text-yellow-500',
      high: 'bg-red-500/10 text-red-500',
    }

    return (
      <Badge className={colors[level] || colors.medium}>
        {level} risk
      </Badge>
    )
  }

  if (loading && !metrics) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-2">
          <RefreshCw className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading AI Operations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Brain className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">AI Operations</h2>
            <p className="text-sm text-muted-foreground">
              Real-time monitoring of autonomous AI systems
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={autoRefresh ? 'default' : 'outline'}
            size="sm"
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            <Activity className={`h-4 w-4 mr-2 ${autoRefresh ? 'animate-pulse' : ''}`} />
            Auto-refresh
          </Button>
          <Button variant="outline" size="sm" onClick={fetchDashboardData} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      {metrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Operations
                </CardTitle>
                <Zap className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics.total_operations}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {metrics.operations_last_hour} in last hour
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Success Rate
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(metrics.success_rate * 100).toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {metrics.success_rate >= 0.95 ? 'Excellent' : 'Good'} performance
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Avg Response Time
                </CardTitle>
                <Clock className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(metrics.average_execution_time / 1000).toFixed(2)}s
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {metrics.average_execution_time < 3000 ? 'Fast' : 'Acceptable'}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Est. API Cost
                </CardTitle>
                <DollarSign className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ${metrics.estimated_cost.toFixed(2)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {metrics.total_tokens_used.toLocaleString()} tokens used
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      )}

      {/* Tabs */}
      <Tabs defaultValue="recent" className="space-y-4">
        <TabsList>
          <TabsTrigger value="recent">Recent Operations</TabsTrigger>
          <TabsTrigger value="approvals">
            Approval Queue
            {approvals.length > 0 && (
              <Badge variant="destructive" className="ml-2">
                {approvals.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="analytics">
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics
          </TabsTrigger>
        </TabsList>

        {/* Recent Operations Tab */}
        <TabsContent value="recent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent AI Operations</CardTitle>
              <CardDescription>
                Latest autonomous operations executed by the AI system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {operations.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No operations yet
                  </p>
                ) : (
                  operations.map((operation, index) => (
                    <motion.div
                      key={operation.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            {getOperationTypeLabel(operation.operation_type)}
                          </span>
                          {getStatusBadge(operation.status)}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {(operation.execution_time_ms / 1000).toFixed(2)}s
                          </span>
                          <span className="flex items-center gap-1">
                            <Brain className="h-3 w-3" />
                            {(operation.confidence_score * 100).toFixed(0)}% confidence
                          </span>
                          <span>
                            {new Date(operation.created_at).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Approvals Queue Tab */}
        <TabsContent value="approvals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Approvals</CardTitle>
              <CardDescription>
                High-risk AI operations requiring human review
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {approvals.length === 0 ? (
                  <div className="text-center py-8">
                    <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">
                      All clear! No pending approvals.
                    </p>
                  </div>
                ) : (
                  approvals.map((approval, index) => (
                    <motion.div
                      key={approval.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            {getOperationTypeLabel(approval.operation_type)}
                          </span>
                          {getRiskBadge(approval.risk_level)}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Brain className="h-3 w-3" />
                            {(approval.confidence_score * 100).toFixed(0)}% confidence
                          </span>
                          <span>
                            {new Date(approval.created_at).toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          Review
                        </Button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-4">
          <AIPerformanceCharts />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default AIOperationsDashboard
