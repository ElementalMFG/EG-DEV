/**
 * Control Center Page
 * PHASE2.5: System configuration and management hub
 * Epic 2.5: Automation rules, asset library, integrations, and settings
 */

'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AutomationRules } from '@/components/admin/automation-rules'
import { AssetLibrary } from '@/components/admin/asset-library'
import { IntegrationsTab } from '@/components/admin/integrations-tab'
import { SettingsTab } from '@/components/admin/settings-tab'
import {
  Settings,
  Zap,
  FolderOpen,
  Plug,
  Sparkles
} from 'lucide-react'

export default function ControlCenterPage() {
  const [activeTab, setActiveTab] = useState('automation')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Control Center
        </h1>
        <p className="text-muted-foreground">
          System configuration, automation management, and business settings
        </p>
      </div>

      {/* Quick Status Overview */}
      <Card className="border-2 border-neon-purple/20 bg-gradient-to-br from-neon-purple/5 to-transparent p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-neon-green/10">
              <Zap className="h-5 w-5 text-neon-green" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Automations</div>
              <div className="text-lg font-bold text-white">8 Active</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-neon-cyan/10">
              <FolderOpen className="h-5 w-5 text-neon-cyan" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Assets</div>
              <div className="text-lg font-bold text-white">124.1 GB</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-neon-purple/10">
              <Plug className="h-5 w-5 text-neon-purple" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Integrations</div>
              <div className="text-lg font-bold text-white">7 Connected</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-neon-orange/10">
              <Settings className="h-5 w-5 text-neon-orange" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Team Members</div>
              <div className="text-lg font-bold text-white">4 Active</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="automation" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            <span className="hidden sm:inline">Automation</span>
          </TabsTrigger>
          <TabsTrigger value="assets" className="flex items-center gap-2">
            <FolderOpen className="h-4 w-4" />
            <span className="hidden sm:inline">Assets</span>
          </TabsTrigger>
          <TabsTrigger value="integrations" className="flex items-center gap-2">
            <Plug className="h-4 w-4" />
            <span className="hidden sm:inline">Integrations</span>
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">Settings</span>
          </TabsTrigger>
        </TabsList>

        {/* Automation Rules Tab */}
        <TabsContent value="automation" className="space-y-6 mt-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">Automation Rules</h2>
              <p className="text-sm text-muted-foreground">
                Configure AI automation rules and confidence thresholds
              </p>
            </div>
            <Badge variant="outline" className="bg-neon-green/10 text-neon-green border-neon-green/30">
              <Sparkles className="h-3 w-3 mr-1" />
              AI Powered
            </Badge>
          </div>
          <AutomationRules />
        </TabsContent>

        {/* Asset Library Tab */}
        <TabsContent value="assets" className="space-y-6 mt-6">
          <div>
            <h2 className="text-xl font-semibold text-white">Asset Library</h2>
            <p className="text-sm text-muted-foreground">
              Manage media assets, storage, and social media synchronization
            </p>
          </div>
          <AssetLibrary />
        </TabsContent>

        {/* Integrations Tab */}
        <TabsContent value="integrations" className="space-y-6 mt-6">
          <div>
            <h2 className="text-xl font-semibold text-white">Integrations</h2>
            <p className="text-sm text-muted-foreground">
              Connect and manage third-party services and APIs
            </p>
          </div>
          <IntegrationsTab />
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6 mt-6">
          <div>
            <h2 className="text-xl font-semibold text-white">Settings</h2>
            <p className="text-sm text-muted-foreground">
              Business information, notifications, team, and security
            </p>
          </div>
          <SettingsTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}
