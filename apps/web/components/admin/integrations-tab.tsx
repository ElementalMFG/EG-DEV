'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle, XCircle, AlertCircle, RefreshCw, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Integration {
  id: string
  name: string
  category: 'social' | 'payment' | 'business' | 'marketing'
  status: 'connected' | 'error' | 'disconnected'
  health: 'healthy' | 'warning' | 'error'
  apiUsage: number
  apiLimit: number
  lastSync: string
  description: string
}

const INTEGRATIONS: Integration[] = [
  {
    id: '1',
    name: 'Instagram Business',
    category: 'social',
    status: 'connected',
    health: 'healthy',
    apiUsage: 847,
    apiLimit: 5000,
    lastSync: '12 minutes ago',
    description: 'Auto-publish content and sync media to asset library',
  },
  {
    id: '2',
    name: 'Facebook Pages',
    category: 'social',
    status: 'connected',
    health: 'healthy',
    apiUsage: 623,
    apiLimit: 5000,
    lastSync: '18 minutes ago',
    description: 'Social publishing and engagement tracking',
  },
  {
    id: '3',
    name: 'Stripe Payments',
    category: 'payment',
    status: 'connected',
    health: 'healthy',
    apiUsage: 1247,
    apiLimit: 10000,
    lastSync: '3 minutes ago',
    description: 'Payment processing and subscription management',
  },
  {
    id: '4',
    name: 'Google Workspace',
    category: 'business',
    status: 'connected',
    health: 'warning',
    apiUsage: 8942,
    apiLimit: 10000,
    lastSync: '5 minutes ago',
    description: 'Calendar, Gmail, and Drive integration',
  },
  {
    id: '5',
    name: 'Google Analytics',
    category: 'marketing',
    status: 'connected',
    health: 'healthy',
    apiUsage: 342,
    apiLimit: 1000,
    lastSync: '8 minutes ago',
    description: 'Website traffic and conversion tracking',
  },
  {
    id: '6',
    name: 'Twilio SMS',
    category: 'business',
    status: 'connected',
    health: 'healthy',
    apiUsage: 124,
    apiLimit: 500,
    lastSync: '1 hour ago',
    description: 'SMS notifications and customer communications',
  },
  {
    id: '7',
    name: 'Google Drive',
    category: 'business',
    status: 'connected',
    health: 'healthy',
    apiUsage: 456,
    apiLimit: 1000,
    lastSync: '22 minutes ago',
    description: 'Asset storage and document synchronization',
  },
  {
    id: '8',
    name: 'Mailchimp',
    category: 'marketing',
    status: 'disconnected',
    health: 'error',
    apiUsage: 0,
    apiLimit: 1000,
    lastSync: 'Never',
    description: 'Email marketing automation (optional)',
  },
]

const CATEGORY_CONFIG = {
  social: { label: 'Social Media', color: 'neon-purple' },
  payment: { label: 'Payments', color: 'neon-green' },
  business: { label: 'Business Tools', color: 'neon-cyan' },
  marketing: { label: 'Marketing', color: 'neon-orange' },
}

const STATUS_CONFIG = {
  connected: { icon: CheckCircle, label: 'Connected', color: 'neon-green' },
  error: { icon: XCircle, label: 'Error', color: 'red-500' },
  disconnected: { icon: AlertCircle, label: 'Disconnected', color: 'gray-500' },
}

const HEALTH_CONFIG = {
  healthy: { label: 'Healthy', color: 'neon-green' },
  warning: { label: 'Warning', color: 'neon-orange' },
  error: { label: 'Error', color: 'red-500' },
}

export function IntegrationsTab() {
  const connectedCount = INTEGRATIONS.filter(i => i.status === 'connected').length
  const healthyCount = INTEGRATIONS.filter(i => i.health === 'healthy').length

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-2 border-neon-green/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Connected Integrations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-green">
              {connectedCount}/{INTEGRATIONS.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.round((connectedCount / INTEGRATIONS.length) * 100)}% integration coverage
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-cyan/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-cyan">
              {healthyCount}/{connectedCount}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Healthy integrations
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-neon-purple/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              API Calls (24h)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-purple">
              {INTEGRATIONS.reduce((sum, i) => sum + i.apiUsage, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Across all integrations
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Integrations by Category */}
      {Object.entries(CATEGORY_CONFIG).map(([category, config]) => {
        const categoryIntegrations = INTEGRATIONS.filter(i => i.category === category)

        if (categoryIntegrations.length === 0) return null

        return (
          <Card key={category} className="border-2 border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className={cn('w-3 h-3 rounded-full', `bg-${config.color}`)} />
                {config.label}
              </CardTitle>
              <CardDescription>
                {categoryIntegrations.length} integration{categoryIntegrations.length !== 1 ? 's' : ''}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {categoryIntegrations.map((integration) => {
                  const StatusIcon = STATUS_CONFIG[integration.status].icon
                  const apiUsagePercent = (integration.apiUsage / integration.apiLimit) * 100

                  return (
                    <div
                      key={integration.id}
                      className="p-4 rounded-lg border border-gray-800 bg-gray-900"
                    >
                      {/* Integration Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-semibold text-white">
                              {integration.name}
                            </span>
                            <Badge
                              variant="outline"
                              className={cn(
                                'text-xs',
                                `bg-${STATUS_CONFIG[integration.status].color}/10 text-${STATUS_CONFIG[integration.status].color} border-${STATUS_CONFIG[integration.status].color}/30`
                              )}
                            >
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {STATUS_CONFIG[integration.status].label}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {integration.description}
                          </p>
                        </div>
                      </div>

                      {/* Health Status */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Health Status</span>
                          <span className={cn('font-medium', `text-${HEALTH_CONFIG[integration.health].color}`)}>
                            {HEALTH_CONFIG[integration.health].label}
                          </span>
                        </div>
                      </div>

                      {/* API Usage */}
                      {integration.status === 'connected' && (
                        <div className="mb-3">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-muted-foreground">API Usage (24h)</span>
                            <span className="font-medium text-white">
                              {integration.apiUsage.toLocaleString()} / {integration.apiLimit.toLocaleString()}
                            </span>
                          </div>
                          <div className="relative h-2 bg-gray-950 rounded-full overflow-hidden">
                            <div
                              className={cn(
                                'h-full rounded-full',
                                apiUsagePercent > 80 ? 'bg-neon-orange' : 'bg-neon-cyan'
                              )}
                              style={{ width: `${apiUsagePercent}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Last Sync */}
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                        <span>Last sync: {integration.lastSync}</span>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        {integration.status === 'connected' ? (
                          <>
                            <Button size="sm" variant="outline" className="flex-1">
                              <RefreshCw className="h-3 w-3 mr-1" />
                              Sync Now
                            </Button>
                            <Button size="sm" variant="outline">
                              <Settings className="h-3 w-3" />
                            </Button>
                          </>
                        ) : (
                          <Button
                            size="sm"
                            className="flex-1 bg-neon-green hover:bg-neon-green/90 text-black"
                          >
                            Connect
                          </Button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )
      })}

      {/* Available Integrations */}
      <Card className="border-2 border-neon-purple/20">
        <CardHeader>
          <CardTitle>Available Integrations</CardTitle>
          <CardDescription>
            Additional integrations you can connect
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              { name: 'LinkedIn', category: 'Social Media' },
              { name: 'Twitter/X', category: 'Social Media' },
              { name: 'TikTok', category: 'Social Media' },
              { name: 'QuickBooks', category: 'Accounting' },
              { name: 'Zapier', category: 'Automation' },
              { name: 'HubSpot', category: 'CRM' },
            ].map((available) => (
              <div
                key={available.name}
                className="p-3 rounded-lg border border-gray-800 bg-gray-900 flex items-center justify-between"
              >
                <div>
                  <div className="text-sm font-medium text-white">{available.name}</div>
                  <div className="text-xs text-muted-foreground">{available.category}</div>
                </div>
                <Button size="sm" variant="outline">
                  Add
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
