/**
 * Settings Page
 * PHASE4.7: Comprehensive account settings and preferences
 */

'use client'

import { NotificationPreferences } from '@/components/customer/notification-preferences'
import { PasswordChangeForm } from '@/components/customer/password-change-form'
import { PrivacySettingsComponent } from '@/components/customer/privacy-settings'
import { AccountDeletion } from '@/components/customer/account-deletion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Bell, Lock, Shield, AlertTriangle } from 'lucide-react'

export default function SettingsPage() {
  const handleSaveNotifications = async (preferences: any) => {
    console.log('Saving notification preferences:', preferences)
    // TODO: Implement API call to save notification preferences
  }

  const handlePasswordChangeSuccess = () => {
    console.log('Password changed successfully')
  }

  const handleSavePrivacy = async (settings: any) => {
    console.log('Saving privacy settings:', settings)
    // TODO: Implement API call to save privacy settings
  }

  const handleDownloadData = () => {
    console.log('Requesting data download')
    // TODO: Implement data download request
  }

  const handleAccountDeletion = async () => {
    console.log('Account deletion confirmed')
    // TODO: Implement account deletion
    // Redirect to homepage or logout page
  }

  return (
    <div className="min-h-screen bg-mesh-dark">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-2">
          Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your account preferences, security, and privacy settings
        </p>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="notifications" className="space-y-6">
        <TabsList className="bg-gray-900/50 border border-gray-800">
          <TabsTrigger
            value="notifications"
            className="data-[state=active]:bg-neon-green/20 data-[state=active]:text-neon-green"
          >
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="data-[state=active]:bg-neon-orange/20 data-[state=active]:text-neon-orange"
          >
            <Lock className="w-4 h-4 mr-2" />
            Security
          </TabsTrigger>
          <TabsTrigger
            value="privacy"
            className="data-[state=active]:bg-neon-purple/20 data-[state=active]:text-neon-purple"
          >
            <Shield className="w-4 h-4 mr-2" />
            Privacy
          </TabsTrigger>
          <TabsTrigger
            value="danger"
            className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-400"
          >
            <AlertTriangle className="w-4 h-4 mr-2" />
            Danger Zone
          </TabsTrigger>
        </TabsList>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <NotificationPreferences onSave={handleSaveNotifications} />
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <div className="max-w-3xl">
            <PasswordChangeForm onSuccess={handlePasswordChangeSuccess} />
          </div>

          {/* Additional Security Info */}
          <div className="max-w-3xl p-6 border border-gray-800 rounded-lg bg-card/30">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5 text-neon-cyan" />
              Security Recommendations
            </h3>
            <div className="text-sm text-muted-foreground space-y-3">
              <p>Keep your account secure by following these best practices:</p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Use a strong, unique password that you don't use elsewhere</li>
                <li>Enable two-factor authentication (coming soon)</li>
                <li>Review your active sessions regularly</li>
                <li>Be cautious of phishing emails asking for your credentials</li>
                <li>Never share your password with anyone, including support staff</li>
              </ul>
              <div className="pt-3 border-t border-gray-800 mt-4">
                <p className="font-medium mb-2">Need help with account security?</p>
                <a href="/customer/support" className="text-neon-cyan hover:underline">
                  Contact our security team →
                </a>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Privacy Tab */}
        <TabsContent value="privacy" className="space-y-6">
          <PrivacySettingsComponent
            onSave={handleSavePrivacy}
            onDownloadData={handleDownloadData}
          />
        </TabsContent>

        {/* Danger Zone Tab */}
        <TabsContent value="danger" className="space-y-6">
          <div className="max-w-3xl">
            <AccountDeletion onDelete={handleAccountDeletion} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
