'use client'

/**
 * Notification Preferences Component
 * PHASE4.7: Manage email, SMS, and push notification preferences
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Bell, Mail, MessageSquare, Save, Loader2 } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export interface NotificationPreferences {
  email: {
    orderUpdates: boolean
    rentalReminders: boolean
    quoteResponses: boolean
    promotions: boolean
    newsletters: boolean
    frequency: 'immediate' | 'daily' | 'weekly'
  }
  sms: {
    urgentAlerts: boolean
    rentalReminders: boolean
    orderUpdates: boolean
  }
  push: {
    orderUpdates: boolean
    messages: boolean
    promotions: boolean
  }
}

interface NotificationPreferencesProps {
  initialPreferences?: NotificationPreferences
  onSave?: (preferences: NotificationPreferences) => Promise<void>
}

const defaultPreferences: NotificationPreferences = {
  email: {
    orderUpdates: true,
    rentalReminders: true,
    quoteResponses: true,
    promotions: true,
    newsletters: false,
    frequency: 'immediate'
  },
  sms: {
    urgentAlerts: true,
    rentalReminders: true,
    orderUpdates: false
  },
  push: {
    orderUpdates: true,
    messages: true,
    promotions: false
  }
}

export function NotificationPreferences({
  initialPreferences = defaultPreferences,
  onSave
}: NotificationPreferencesProps) {
  const [preferences, setPreferences] = useState<NotificationPreferences>(initialPreferences)
  const [isSaving, setIsSaving] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  const updateEmailPref = (key: keyof NotificationPreferences['email'], value: boolean | string) => {
    setPreferences(prev => ({
      ...prev,
      email: { ...prev.email, [key]: value }
    }))
    setHasChanges(true)
  }

  const updateSmsPref = (key: keyof NotificationPreferences['sms'], value: boolean) => {
    setPreferences(prev => ({
      ...prev,
      sms: { ...prev.sms, [key]: value }
    }))
    setHasChanges(true)
  }

  const updatePushPref = (key: keyof NotificationPreferences['push'], value: boolean) => {
    setPreferences(prev => ({
      ...prev,
      push: { ...prev.push, [key]: value }
    }))
    setHasChanges(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      if (onSave) {
        await onSave(preferences)
      }
      setHasChanges(false)
      alert('Notification preferences saved successfully!')
    } catch (error) {
      alert('Failed to save preferences. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Email Notifications */}
      <Card className="border-neon-green/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-neon-green" />
            Email Notifications
          </CardTitle>
          <CardDescription>
            Choose what email notifications you'd like to receive
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Email Preferences */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-orders">Order Updates</Label>
                <p className="text-sm text-muted-foreground">
                  Notifications about order status changes and shipping updates
                </p>
              </div>
              <Switch
                id="email-orders"
                checked={preferences.email.orderUpdates}
                onCheckedChange={(checked) => updateEmailPref('orderUpdates', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-rentals">Rental Reminders</Label>
                <p className="text-sm text-muted-foreground">
                  Reminders about upcoming pickups, returns, and due dates
                </p>
              </div>
              <Switch
                id="email-rentals"
                checked={preferences.email.rentalReminders}
                onCheckedChange={(checked) => updateEmailPref('rentalReminders', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-quotes">Quote Responses</Label>
                <p className="text-sm text-muted-foreground">
                  Updates when your quote requests are reviewed and responded to
                </p>
              </div>
              <Switch
                id="email-quotes"
                checked={preferences.email.quoteResponses}
                onCheckedChange={(checked) => updateEmailPref('quoteResponses', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-promotions">Promotions & Deals</Label>
                <p className="text-sm text-muted-foreground">
                  Special offers, discounts, and promotional campaigns
                </p>
              </div>
              <Switch
                id="email-promotions"
                checked={preferences.email.promotions}
                onCheckedChange={(checked) => updateEmailPref('promotions', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-newsletters">Newsletters</Label>
                <p className="text-sm text-muted-foreground">
                  Industry news, equipment guides, and event production tips
                </p>
              </div>
              <Switch
                id="email-newsletters"
                checked={preferences.email.newsletters}
                onCheckedChange={(checked) => updateEmailPref('newsletters', checked)}
              />
            </div>
          </div>

          {/* Email Frequency */}
          <div className="pt-4 border-t border-gray-800">
            <Label htmlFor="email-frequency">Email Frequency</Label>
            <Select
              value={preferences.email.frequency}
              onValueChange={(value) => updateEmailPref('frequency', value)}
            >
              <SelectTrigger id="email-frequency" className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="immediate">Immediate (as they happen)</SelectItem>
                <SelectItem value="daily">Daily Digest</SelectItem>
                <SelectItem value="weekly">Weekly Summary</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground mt-2">
              Note: Urgent alerts will always be sent immediately
            </p>
          </div>
        </CardContent>
      </Card>

      {/* SMS Notifications */}
      <Card className="border-neon-cyan/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-neon-cyan" />
            SMS Notifications
          </CardTitle>
          <CardDescription>
            Receive text messages for important updates
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="sms-urgent">Urgent Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Critical notifications about your rentals and orders
              </p>
            </div>
            <Switch
              id="sms-urgent"
              checked={preferences.sms.urgentAlerts}
              onCheckedChange={(checked) => updateSmsPref('urgentAlerts', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="sms-rentals">Rental Reminders</Label>
              <p className="text-sm text-muted-foreground">
                Text reminders 24 hours before pickup and return
              </p>
            </div>
            <Switch
              id="sms-rentals"
              checked={preferences.sms.rentalReminders}
              onCheckedChange={(checked) => updateSmsPref('rentalReminders', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="sms-orders">Order Updates</Label>
              <p className="text-sm text-muted-foreground">
                Updates when orders ship or are delivered
              </p>
            </div>
            <Switch
              id="sms-orders"
              checked={preferences.sms.orderUpdates}
              onCheckedChange={(checked) => updateSmsPref('orderUpdates', checked)}
            />
          </div>

          <div className="p-3 border border-gray-800 rounded-lg bg-black/20">
            <p className="text-xs text-muted-foreground">
              Standard SMS rates may apply. You can opt out at any time by replying STOP.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Push Notifications */}
      <Card className="border-neon-purple/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-neon-purple" />
            Push Notifications
          </CardTitle>
          <CardDescription>
            Browser and mobile app notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="push-orders">Order Updates</Label>
              <p className="text-sm text-muted-foreground">
                Real-time order status changes
              </p>
            </div>
            <Switch
              id="push-orders"
              checked={preferences.push.orderUpdates}
              onCheckedChange={(checked) => updatePushPref('orderUpdates', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="push-messages">Messages</Label>
              <p className="text-sm text-muted-foreground">
                New messages from support and quote discussions
              </p>
            </div>
            <Switch
              id="push-messages"
              checked={preferences.push.messages}
              onCheckedChange={(checked) => updatePushPref('messages', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="push-promotions">Promotions</Label>
              <p className="text-sm text-muted-foreground">
                Flash sales and limited-time offers
              </p>
            </div>
            <Switch
              id="push-promotions"
              checked={preferences.push.promotions}
              onCheckedChange={(checked) => updatePushPref('promotions', checked)}
            />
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
          className="bg-neon-green text-black hover:bg-neon-green/90"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Preferences
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
