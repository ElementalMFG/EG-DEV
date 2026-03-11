'use client'

/**
 * Account Settings Component
 * Complete account management: password, email preferences, notifications, security
 *
 * Following data-dictionary.md schema:
 * - customers table (password_hash, email_verified, preferred_contact_method, marketing_opt_in)
 * - customer_notifications table (type, email_sent, sms_sent, push_sent)
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  Lock,
  Mail,
  Bell,
  Shield,
  Eye,
  EyeOff,
  Check,
  AlertTriangle,
  Trash2,
  Loader2,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

interface SecuritySettings {
  twoFactorEnabled: boolean
  emailVerified: boolean
  lastPasswordChange?: string
}

interface NotificationPreferences {
  orderUpdates: boolean
  rentalReminders: boolean
  promotionalEmails: boolean
  productUpdates: boolean
  smsNotifications: boolean
  pushNotifications: boolean
  emailDigest: 'daily' | 'weekly' | 'never'
}

interface CommunicationPreferences {
  preferredContactMethod: 'email' | 'phone' | 'sms'
  marketingOptIn: boolean
  newsletterOptIn: boolean
}

export function AccountSettings() {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [changingPassword, setChangingPassword] = useState(false)

  const [security, setSecurity] = useState<SecuritySettings>({
    twoFactorEnabled: false,
    emailVerified: true,
    lastPasswordChange: '2025-09-15',
  })

  const [notifications, setNotifications] = useState<NotificationPreferences>({
    orderUpdates: true,
    rentalReminders: true,
    promotionalEmails: true,
    productUpdates: false,
    smsNotifications: false,
    pushNotifications: true,
    emailDigest: 'weekly',
  })

  const [communication, setCommunication] = useState<CommunicationPreferences>({
    preferredContactMethod: 'email',
    marketingOptIn: true,
    newsletterOptIn: true,
  })

  const [savingPreferences, setSavingPreferences] = useState(false)

  // Password validation
  const isPasswordValid = (password: string): boolean => {
    const minLength = password.length >= 8
    const hasUpperCase = /[A-Z]/.test(password)
    const hasLowerCase = /[a-z]/.test(password)
    const hasNumber = /\d/.test(password)
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password)

    return minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecial
  }

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    setChangingPassword(true)

    try {
      // Validate passwords
      if (newPassword !== confirmPassword) {
        toast.error('Passwords do not match')
        return
      }

      if (!isPasswordValid(newPassword)) {
        toast.error('Password does not meet requirements', {
          description: 'Must be 8+ characters with uppercase, lowercase, number, and special character',
        })
        return
      }

      // Call API to change password
      const response = await fetch('/api/customers/me/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to change password')
      }

      // Reset form
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')

      // Update security info
      setSecurity(prev => ({
        ...prev,
        lastPasswordChange: new Date().toISOString().split('T')[0],
      }))

      toast.success('Password changed successfully', {
        description: 'Your password has been updated securely',
      })

    } catch (error: any) {
      console.error('Password change error:', error)
      toast.error('Failed to change password', {
        description: error.message || 'Please try again later',
      })
    } finally {
      setChangingPassword(false)
    }
  }

  const handleToggle2FA = async () => {
    try {
      const newStatus = !security.twoFactorEnabled

      const response = await fetch('/api/customers/me/2fa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: newStatus }),
      })

      if (!response.ok) throw new Error('Failed to update 2FA')

      setSecurity(prev => ({ ...prev, twoFactorEnabled: newStatus }))

      toast.success(newStatus ? '2FA Enabled' : '2FA Disabled', {
        description: newStatus
          ? 'Two-factor authentication is now active'
          : 'Two-factor authentication has been disabled',
      })

    } catch (error) {
      toast.error('Failed to update 2FA', {
        description: 'Please try again later',
      })
    }
  }

  const handleSavePreferences = async () => {
    setSavingPreferences(true)

    try {
      // Save notification preferences
      const notifResponse = await fetch('/api/customers/me/preferences/notifications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(notifications),
      })

      if (!notifResponse.ok) throw new Error('Failed to save notification preferences')

      // Save communication preferences
      const commResponse = await fetch('/api/customers/me/preferences/communication', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(communication),
      })

      if (!commResponse.ok) throw new Error('Failed to save communication preferences')

      toast.success('Preferences saved', {
        description: 'Your preferences have been updated successfully',
      })

    } catch (error: any) {
      toast.error('Failed to save preferences', {
        description: error.message || 'Please try again later',
      })
    } finally {
      setSavingPreferences(false)
    }
  }

  const handleAccountDeletion = async () => {
    try {
      const response = await fetch('/api/customers/me/delete', {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete account')

      toast.success('Account deletion initiated', {
        description: 'You will receive a confirmation email',
      })

      // Redirect to logout or home page
      setTimeout(() => {
        window.location.href = '/'
      }, 2000)

    } catch (error) {
      toast.error('Failed to delete account', {
        description: 'Please contact support for assistance',
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Security Settings */}
      <Card className="border-neon-cyan/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-neon-cyan" />
            Security
          </CardTitle>
          <CardDescription>
            Manage your password and account security settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Password Change Form */}
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <div className="relative">
                <Input
                  id="currentPassword"
                  type={showCurrentPassword ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <div className="relative">
                <Input
                  id="newPassword"
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Must be 8+ characters with uppercase, lowercase, number, and special character
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              disabled={changingPassword || !currentPassword || !newPassword || !confirmPassword}
              className="bg-neon-cyan text-black hover:bg-neon-cyan/90"
            >
              {changingPassword ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Changing Password...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 mr-2" />
                  Change Password
                </>
              )}
            </Button>
          </form>

          <Separator />

          {/* Two-Factor Authentication */}
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-neon-purple" />
                <Label htmlFor="2fa">Two-Factor Authentication</Label>
              </div>
              <p className="text-sm text-muted-foreground">
                Add an extra layer of security to your account
              </p>
            </div>
            <Switch
              id="2fa"
              checked={security.twoFactorEnabled}
              onCheckedChange={handleToggle2FA}
            />
          </div>

          {/* Security Info */}
          <div className="p-4 rounded-lg bg-gray-900/50 border border-gray-800 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              {security.emailVerified ? (
                <>
                  <Check className="w-4 h-4 text-green-500" />
                  <span>Email verified</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4 text-yellow-500" />
                  <span>Email not verified</span>
                </>
              )}
            </div>
            {security.lastPasswordChange && (
              <p className="text-sm text-muted-foreground">
                Last password change: {new Date(security.lastPasswordChange).toLocaleDateString()}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card className="border-neon-orange/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-neon-orange" />
            Notifications
          </CardTitle>
          <CardDescription>
            Control how and when you receive notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries({
            orderUpdates: 'Order & Rental Updates',
            rentalReminders: 'Rental Reminders',
            promotionalEmails: 'Promotional Emails',
            productUpdates: 'New Product Announcements',
            smsNotifications: 'SMS Notifications',
            pushNotifications: 'Push Notifications',
          }).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between">
              <Label htmlFor={key}>{label}</Label>
              <Switch
                id={key}
                checked={notifications[key as keyof NotificationPreferences] as boolean}
                onCheckedChange={(checked) =>
                  setNotifications(prev => ({ ...prev, [key]: checked }))
                }
              />
            </div>
          ))}

          <Separator />

          <div className="space-y-2">
            <Label htmlFor="emailDigest">Email Digest Frequency</Label>
            <Select
              value={notifications.emailDigest}
              onValueChange={(value: 'daily' | 'weekly' | 'never') =>
                setNotifications(prev => ({ ...prev, emailDigest: value }))
              }
            >
              <SelectTrigger id="emailDigest">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="never">Never</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Communication Preferences */}
      <Card className="border-neon-green/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-neon-green" />
            Communication Preferences
          </CardTitle>
          <CardDescription>
            Choose how we can contact you
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="preferredContactMethod">Preferred Contact Method</Label>
            <Select
              value={communication.preferredContactMethod}
              onValueChange={(value: 'email' | 'phone' | 'sms') =>
                setCommunication(prev => ({ ...prev, preferredContactMethod: value }))
              }
            >
              <SelectTrigger id="preferredContactMethod">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="phone">Phone</SelectItem>
                <SelectItem value="sms">SMS</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <Label htmlFor="marketingOptIn">Marketing Communications</Label>
            <Switch
              id="marketingOptIn"
              checked={communication.marketingOptIn}
              onCheckedChange={(checked) =>
                setCommunication(prev => ({ ...prev, marketingOptIn: checked }))
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="newsletterOptIn">Monthly Newsletter</Label>
            <Switch
              id="newsletterOptIn"
              checked={communication.newsletterOptIn}
              onCheckedChange={(checked) =>
                setCommunication(prev => ({ ...prev, newsletterOptIn: checked }))
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Preferences Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSavePreferences}
          disabled={savingPreferences}
          className="bg-neon-green text-black hover:bg-neon-green/90"
        >
          {savingPreferences ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            'Save All Preferences'
          )}
        </Button>
      </div>

      {/* Danger Zone */}
      <Card className="border-red-500/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-500">
            <AlertTriangle className="w-5 h-5" />
            Danger Zone
          </CardTitle>
          <CardDescription>
            Irreversible account actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="w-full">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your account and
                  remove all your data from our servers, including:
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Profile information</li>
                    <li>Order history</li>
                    <li>Saved addresses</li>
                    <li>Rental history</li>
                    <li>Wishlist items</li>
                  </ul>
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleAccountDeletion}
                  className="bg-red-500 hover:bg-red-600"
                >
                  Yes, delete my account
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  )
}

export default AccountSettings
