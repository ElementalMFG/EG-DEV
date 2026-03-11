/**
 * Advanced Notification System
 * Toast notifications with animations, actions, and variants
 * Using Sonner with custom styling
 */

'use client'

import * as React from "react"
import { toast } from "sonner"
import { motion } from "framer-motion"
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  Info,
  Loader2,
  X,
  ExternalLink
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export type NotificationType = 'success' | 'error' | 'warning' | 'info' | 'loading'

interface NotificationOptions {
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
  duration?: number
  icon?: React.ReactNode
}

const ICONS = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertCircle,
  info: Info,
  loading: Loader2
}

const VARIANT_STYLES = {
  success: {
    container: "bg-gradient-to-r from-green-500/10 to-green-600/10 border-green-500/50",
    icon: "text-green-500",
    title: "text-green-900 dark:text-green-100"
  },
  error: {
    container: "bg-gradient-to-r from-red-500/10 to-red-600/10 border-red-500/50",
    icon: "text-red-500",
    title: "text-red-900 dark:text-red-100"
  },
  warning: {
    container: "bg-gradient-to-r from-orange-500/10 to-orange-600/10 border-orange-500/50",
    icon: "text-orange-500",
    title: "text-orange-900 dark:text-orange-100"
  },
  info: {
    container: "bg-gradient-to-r from-blue-500/10 to-blue-600/10 border-blue-500/50",
    icon: "text-blue-500",
    title: "text-blue-900 dark:text-blue-100"
  },
  loading: {
    container: "bg-gradient-to-r from-purple-500/10 to-purple-600/10 border-purple-500/50",
    icon: "text-purple-500 animate-spin",
    title: "text-purple-900 dark:text-purple-100"
  }
}

function CustomToast({
  type,
  title,
  description,
  action,
  onClose
}: {
  type: NotificationType
  title: string
  description?: string
  action?: NotificationOptions['action']
  onClose: () => void
}) {
  const Icon = ICONS[type]
  const styles = VARIANT_STYLES[type]

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={cn(
        "relative w-full rounded-lg border-2 p-4 shadow-lg backdrop-blur-sm",
        styles.container
      )}
    >
      <div className="flex gap-3">
        <Icon className={cn("h-5 w-5 flex-shrink-0 mt-0.5", styles.icon)} />

        <div className="flex-1 space-y-1">
          <div className={cn("font-semibold text-sm", styles.title)}>
            {title}
          </div>
          {description && (
            <div className="text-sm text-muted-foreground">
              {description}
            </div>
          )}
          {action && (
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 h-8 px-3"
              onClick={action.onClick}
            >
              {action.label}
              <ExternalLink className="ml-2 h-3 w-3" />
            </Button>
          )}
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="h-6 w-6 p-0 hover:bg-transparent"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  )
}

// Main notification functions
export const notify = {
  success: (options: NotificationOptions) => {
    return toast.custom((t) => (
      <CustomToast
        type="success"
        {...options}
        onClose={() => toast.dismiss(t)}
      />
    ), {
      duration: options.duration || 4000
    })
  },

  error: (options: NotificationOptions) => {
    return toast.custom((t) => (
      <CustomToast
        type="error"
        {...options}
        onClose={() => toast.dismiss(t)}
      />
    ), {
      duration: options.duration || 5000
    })
  },

  warning: (options: NotificationOptions) => {
    return toast.custom((t) => (
      <CustomToast
        type="warning"
        {...options}
        onClose={() => toast.dismiss(t)}
      />
    ), {
      duration: options.duration || 4000
    })
  },

  info: (options: NotificationOptions) => {
    return toast.custom((t) => (
      <CustomToast
        type="info"
        {...options}
        onClose={() => toast.dismiss(t)}
      />
    ), {
      duration: options.duration || 4000
    })
  },

  loading: (options: NotificationOptions) => {
    return toast.custom((t) => (
      <CustomToast
        type="loading"
        {...options}
        onClose={() => toast.dismiss(t)}
      />
    ), {
      duration: Infinity
    })
  },

  promise: <T,>(
    promise: Promise<T>,
    {
      loading,
      success,
      error
    }: {
      loading: string
      success: string | ((data: T) => string)
      error: string | ((error: any) => string)
    }
  ) => {
    return toast.promise(promise, {
      loading,
      success,
      error
    })
  }
}

// Notification presets for common actions
export const notifications = {
  // Equipment actions
  equipmentAdded: (name: string) => notify.success({
    title: "Equipment Added",
    description: `${name} has been added to your cart`,
    action: {
      label: "View Cart",
      onClick: () => window.location.href = "/cart"
    }
  }),

  equipmentRemoved: (name: string) => notify.info({
    title: "Equipment Removed",
    description: `${name} has been removed from your cart`
  }),

  rentalBooked: (name: string, dates: string) => notify.success({
    title: "Rental Booked Successfully",
    description: `${name} reserved for ${dates}`,
    action: {
      label: "View Booking",
      onClick: () => window.location.href = "/dashboard/rentals"
    }
  }),

  // Order actions
  orderPlaced: (orderNumber: string) => notify.success({
    title: "Order Placed",
    description: `Order #${orderNumber} has been confirmed`,
    action: {
      label: "Track Order",
      onClick: () => window.location.href = `/orders/${orderNumber}`
    }
  }),

  orderCancelled: (orderNumber: string) => notify.info({
    title: "Order Cancelled",
    description: `Order #${orderNumber} has been cancelled successfully`
  }),

  // Payment actions
  paymentSuccess: (amount: string) => notify.success({
    title: "Payment Successful",
    description: `Payment of ${amount} processed successfully`
  }),

  paymentFailed: (reason?: string) => notify.error({
    title: "Payment Failed",
    description: reason || "Please check your payment details and try again"
  }),

  // Account actions
  profileUpdated: () => notify.success({
    title: "Profile Updated",
    description: "Your profile has been updated successfully"
  }),

  passwordChanged: () => notify.success({
    title: "Password Changed",
    description: "Your password has been updated successfully"
  }),

  // System notifications
  connectionLost: () => notify.error({
    title: "Connection Lost",
    description: "Please check your internet connection",
    duration: 8000
  }),

  connectionRestored: () => notify.success({
    title: "Connection Restored",
    description: "You're back online"
  }),

  // Generic actions
  savedSuccessfully: (item: string) => notify.success({
    title: "Saved",
    description: `${item} has been saved successfully`
  }),

  deletedSuccessfully: (item: string) => notify.success({
    title: "Deleted",
    description: `${item} has been deleted successfully`
  }),

  copiedToClipboard: () => notify.info({
    title: "Copied",
    description: "Copied to clipboard",
    duration: 2000
  }),

  // Error handlers
  genericError: (message?: string) => notify.error({
    title: "Something went wrong",
    description: message || "Please try again later"
  }),

  formValidationError: () => notify.error({
    title: "Validation Error",
    description: "Please check the form for errors"
  }),

  permissionDenied: () => notify.error({
    title: "Permission Denied",
    description: "You don't have permission to perform this action"
  }),

  // Loading states
  loadingData: (item: string) => notify.loading({
    title: "Loading",
    description: `Loading ${item}...`
  })
}

// Hook for notification context
export function useNotifications() {
  return {
    notify,
    notifications
  }
}

// Quick notification shortcuts
export function showSuccess(message: string, description?: string) {
  return notify.success({ title: message, description })
}

export function showError(message: string, description?: string) {
  return notify.error({ title: message, description })
}

export function showWarning(message: string, description?: string) {
  return notify.warning({ title: message, description })
}

export function showInfo(message: string, description?: string) {
  return notify.info({ title: message, description })
}

export function showLoading(message: string, description?: string) {
  return notify.loading({ title: message, description })
}
