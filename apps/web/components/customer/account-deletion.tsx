'use client'

/**
 * Account Deletion Component
 * PHASE4.7: Secure account deletion with confirmation
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { AlertTriangle, Trash2, Loader2 } from 'lucide-react'

interface AccountDeletionProps {
  userEmail?: string
  onDelete?: () => Promise<void>
}

export function AccountDeletion({ userEmail = 'user@example.com', onDelete }: AccountDeletionProps) {
  const [confirmEmail, setConfirmEmail] = useState('')
  const [confirmText, setConfirmText] = useState('')
  const [understand1, setUnderstand1] = useState(false)
  const [understand2, setUnderstand2] = useState(false)
  const [understand3, setUnderstand3] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const canDelete =
    confirmEmail === userEmail &&
    confirmText === 'DELETE MY ACCOUNT' &&
    understand1 &&
    understand2 &&
    understand3

  const handleInitiateDelete = () => {
    setShowConfirmation(true)
    setErrors({})
  }

  const handleConfirmDelete = async () => {
    if (!canDelete) {
      const newErrors: Record<string, string> = {}
      if (confirmEmail !== userEmail) {
        newErrors.email = 'Email does not match your account email'
      }
      if (confirmText !== 'DELETE MY ACCOUNT') {
        newErrors.text = 'Please type DELETE MY ACCOUNT exactly'
      }
      if (!understand1 || !understand2 || !understand3) {
        newErrors.checkboxes = 'Please confirm all statements'
      }
      setErrors(newErrors)
      return
    }

    setIsDeleting(true)

    try {
      // TODO: Implement actual account deletion API call
      await new Promise(resolve => setTimeout(resolve, 3000))

      if (onDelete) {
        await onDelete()
      }

      alert('Your account has been permanently deleted. You will be redirected to the homepage.')
      // Redirect to homepage or logout
    } catch (error) {
      setErrors({ submit: 'Failed to delete account. Please contact support for assistance.' })
    } finally {
      setIsDeleting(false)
    }
  }

  const handleCancel = () => {
    setShowConfirmation(false)
    setConfirmEmail('')
    setConfirmText('')
    setUnderstand1(false)
    setUnderstand2(false)
    setUnderstand3(false)
    setErrors({})
  }

  return (
    <Card className="border-red-500/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-red-400">
          <AlertTriangle className="w-5 h-5" />
          Delete Account
        </CardTitle>
        <CardDescription>
          Permanently delete your account and all associated data
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!showConfirmation ? (
          <div className="space-y-4">
            {/* Warning Notice */}
            <div className="p-4 border border-red-500/50 bg-red-500/10 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1 text-sm text-red-200 space-y-2">
                  <p className="font-semibold">Warning: This action is irreversible!</p>
                  <p>
                    Deleting your account will permanently remove all your data from our systems.
                    This includes:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Your profile information and preferences</li>
                    <li>Order history and rental records</li>
                    <li>Saved payment methods and addresses</li>
                    <li>Quote requests and conversations</li>
                    <li>Account settings and notifications</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Information */}
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                <strong>Before you delete your account:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Complete any pending orders or rentals</li>
                <li>Download your data if you need a copy</li>
                <li>Cancel any active subscriptions</li>
                <li>Settle any outstanding payments</li>
              </ul>
            </div>

            {/* Alternative Actions */}
            <div className="p-4 border border-gray-800 rounded-lg bg-black/20">
              <h4 className="font-semibold mb-2">Alternatives to Deletion</h4>
              <p className="text-sm text-muted-foreground mb-3">
                If you're concerned about privacy or unwanted emails, consider:
              </p>
              <div className="space-y-2 text-sm">
                <a href="/customer/settings?tab=notifications" className="block text-neon-cyan hover:underline">
                  → Adjust your notification preferences
                </a>
                <a href="/customer/settings?tab=privacy" className="block text-neon-cyan hover:underline">
                  → Review your privacy settings
                </a>
                <a href="/customer/support" className="block text-neon-cyan hover:underline">
                  → Contact support for help
                </a>
              </div>
            </div>

            {/* Delete Button */}
            <Button
              onClick={handleInitiateDelete}
              variant="destructive"
              className="w-full bg-red-500 hover:bg-red-600 text-white"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              I Want to Delete My Account
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Confirmation Header */}
            <div className="p-4 border border-red-500/50 bg-red-500/10 rounded-lg">
              <div className="flex items-center gap-2 text-red-400 font-semibold mb-2">
                <AlertTriangle className="w-5 h-5" />
                Final Confirmation Required
              </div>
              <p className="text-sm text-red-200">
                Please complete all fields below to confirm account deletion.
              </p>
            </div>

            {/* Confirmation Checkboxes */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="understand1"
                  checked={understand1}
                  onCheckedChange={(checked) => setUnderstand1(checked as boolean)}
                />
                <label htmlFor="understand1" className="text-sm leading-relaxed cursor-pointer">
                  I understand that this action is <strong>permanent and irreversible</strong>
                </label>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="understand2"
                  checked={understand2}
                  onCheckedChange={(checked) => setUnderstand2(checked as boolean)}
                />
                <label htmlFor="understand2" className="text-sm leading-relaxed cursor-pointer">
                  I understand that <strong>all my data will be permanently deleted</strong> and cannot be recovered
                </label>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="understand3"
                  checked={understand3}
                  onCheckedChange={(checked) => setUnderstand3(checked as boolean)}
                />
                <label htmlFor="understand3" className="text-sm leading-relaxed cursor-pointer">
                  I have <strong>downloaded any data I need</strong> and completed all pending transactions
                </label>
              </div>
              {errors.checkboxes && (
                <p className="text-xs text-red-400">{errors.checkboxes}</p>
              )}
            </div>

            {/* Email Confirmation */}
            <div className="space-y-2">
              <Label htmlFor="confirmEmail">
                Confirm your email address: <span className="text-red-400">*</span>
              </Label>
              <Input
                id="confirmEmail"
                type="email"
                placeholder={userEmail}
                value={confirmEmail}
                onChange={(e) => {
                  setConfirmEmail(e.target.value)
                  setErrors({ ...errors, email: '' })
                }}
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-xs text-red-400">{errors.email}</p>
              )}
            </div>

            {/* Text Confirmation */}
            <div className="space-y-2">
              <Label htmlFor="confirmText">
                Type <code className="px-2 py-1 bg-red-500/20 rounded text-red-400">DELETE MY ACCOUNT</code> to confirm: <span className="text-red-400">*</span>
              </Label>
              <Input
                id="confirmText"
                placeholder="DELETE MY ACCOUNT"
                value={confirmText}
                onChange={(e) => {
                  setConfirmText(e.target.value)
                  setErrors({ ...errors, text: '' })
                }}
                className={errors.text ? 'border-red-500' : ''}
              />
              {errors.text && (
                <p className="text-xs text-red-400">{errors.text}</p>
              )}
            </div>

            {/* Error Message */}
            {errors.submit && (
              <div className="p-3 border border-red-500/50 bg-red-500/10 rounded-lg">
                <p className="text-sm text-red-400">{errors.submit}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={isDeleting}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleConfirmDelete}
                disabled={!canDelete || isDeleting}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Deleting Account...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Permanently Delete Account
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
