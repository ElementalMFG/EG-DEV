'use client'

/**
 * Privacy Settings Component
 * PHASE4.7: Privacy controls and data preferences
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Shield, Download, Eye, Save, Loader2 } from 'lucide-react'

export interface PrivacySettings {
  marketingOptIn: boolean
  dataSharing: boolean
  activityTracking: boolean
  profileVisibility: 'private' | 'contacts' | 'public'
  searchEngineIndexing: boolean
}

interface PrivacySettingsProps {
  initialSettings?: PrivacySettings
  onSave?: (settings: PrivacySettings) => Promise<void>
  onDownloadData?: () => void
}

const defaultSettings: PrivacySettings = {
  marketingOptIn: true,
  dataSharing: false,
  activityTracking: true,
  profileVisibility: 'private',
  searchEngineIndexing: false
}

export function PrivacySettingsComponent({
  initialSettings = defaultSettings,
  onSave,
  onDownloadData
}: PrivacySettingsProps) {
  const [settings, setSettings] = useState<PrivacySettings>(initialSettings)
  const [isSaving, setIsSaving] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  const updateSetting = <K extends keyof PrivacySettings>(
    key: K,
    value: PrivacySettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    setHasChanges(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      if (onSave) {
        await onSave(settings)
      }
      setHasChanges(false)
      alert('Privacy settings saved successfully!')
    } catch (error) {
      alert('Failed to save settings. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDownloadData = () => {
    if (onDownloadData) {
      onDownloadData()
    } else {
      alert('Data download will start shortly. You will receive an email when your data is ready.')
    }
  }

  return (
    <div className="space-y-6">
      {/* Privacy Controls */}
      <Card className="border-neon-purple/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-neon-purple" />
            Privacy Controls
          </CardTitle>
          <CardDescription>
            Manage how your data is used and who can see your information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Marketing Opt-in */}
          <div className="flex items-start justify-between">
            <div className="space-y-0.5 flex-1 pr-4">
              <Label htmlFor="marketing">Marketing Communications</Label>
              <p className="text-sm text-muted-foreground">
                Allow us to send you promotional emails, special offers, and product recommendations
                based on your preferences and purchase history
              </p>
            </div>
            <Switch
              id="marketing"
              checked={settings.marketingOptIn}
              onCheckedChange={(checked) => updateSetting('marketingOptIn', checked)}
            />
          </div>

          {/* Data Sharing */}
          <div className="flex items-start justify-between">
            <div className="space-y-0.5 flex-1 pr-4">
              <Label htmlFor="dataSharing">Data Sharing with Partners</Label>
              <p className="text-sm text-muted-foreground">
                Share anonymized data with trusted partners to improve services and provide
                personalized recommendations. We never sell your personal information.
              </p>
            </div>
            <Switch
              id="dataSharing"
              checked={settings.dataSharing}
              onCheckedChange={(checked) => updateSetting('dataSharing', checked)}
            />
          </div>

          {/* Activity Tracking */}
          <div className="flex items-start justify-between">
            <div className="space-y-0.5 flex-1 pr-4">
              <Label htmlFor="tracking">Activity Tracking</Label>
              <p className="text-sm text-muted-foreground">
                Track your browsing behavior and interactions to provide better product recommendations
                and improve your experience
              </p>
            </div>
            <Switch
              id="tracking"
              checked={settings.activityTracking}
              onCheckedChange={(checked) => updateSetting('activityTracking', checked)}
            />
          </div>

          {/* Search Engine Indexing */}
          <div className="flex items-start justify-between">
            <div className="space-y-0.5 flex-1 pr-4">
              <Label htmlFor="indexing">Search Engine Indexing</Label>
              <p className="text-sm text-muted-foreground">
                Allow search engines to index your public profile and activity
              </p>
            </div>
            <Switch
              id="indexing"
              checked={settings.searchEngineIndexing}
              onCheckedChange={(checked) => updateSetting('searchEngineIndexing', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Data Rights */}
      <Card className="border-neon-cyan/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-neon-cyan" />
            Your Data Rights
          </CardTitle>
          <CardDescription>
            Access and manage your personal data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Download Data */}
          <div className="flex items-start justify-between p-4 border border-gray-800 rounded-lg bg-black/20">
            <div className="flex-1 pr-4">
              <h4 className="font-semibold mb-1">Download Your Data</h4>
              <p className="text-sm text-muted-foreground">
                Request a copy of all your personal data, including account information,
                order history, and activity logs. You'll receive an email with a download
                link within 30 days.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={handleDownloadData}
              className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10 whitespace-nowrap"
            >
              <Download className="w-4 h-4 mr-2" />
              Request Data
            </Button>
          </div>

          {/* Data Portability */}
          <div className="p-4 border border-gray-800 rounded-lg bg-black/20">
            <h4 className="font-semibold mb-1">Data Portability</h4>
            <p className="text-sm text-muted-foreground">
              You have the right to receive your data in a structured, commonly used format
              and transmit it to another service provider.
            </p>
          </div>

          {/* Data Correction */}
          <div className="p-4 border border-gray-800 rounded-lg bg-black/20">
            <h4 className="font-semibold mb-1">Right to Correction</h4>
            <p className="text-sm text-muted-foreground">
              If you believe any of your personal data is inaccurate or incomplete, you can
              update it in your profile settings or contact our support team.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Information */}
      <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
        <CardContent className="p-6">
          <h4 className="font-semibold mb-3">About Your Privacy</h4>
          <div className="text-sm text-muted-foreground space-y-3">
            <p>
              We take your privacy seriously and are committed to protecting your personal information.
              We comply with GDPR, CCPA, and other applicable privacy regulations.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#"
                className="text-neon-cyan hover:underline"
              >
                Privacy Policy →
              </a>
              <span className="text-gray-700">•</span>
              <a
                href="#"
                className="text-neon-cyan hover:underline"
              >
                Cookie Policy →
              </a>
              <span className="text-gray-700">•</span>
              <a
                href="#"
                className="text-neon-cyan hover:underline"
              >
                Terms of Service →
              </a>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex items-center justify-between p-4 border border-gray-800 rounded-lg bg-card/50">
        <p className="text-sm text-muted-foreground">
          {hasChanges ? 'You have unsaved changes' : 'All changes saved'}
        </p>
        <Button
          onClick={handleSave}
          disabled={!hasChanges || isSaving}
          className="bg-neon-purple text-black hover:bg-neon-purple/90"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Settings
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
