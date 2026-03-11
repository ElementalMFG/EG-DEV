'use client'

/**
 * Global Error Provider
 *
 * Wraps the application with error boundaries and global error handling
 */

import React, { ReactNode, useEffect } from 'react'
import { ErrorBoundary } from '@/components/error-boundary'
import { useGlobalErrorHandler, useNetworkError } from '@/hooks/use-error-handler'
import { toast } from 'sonner'

interface ErrorProviderProps {
  children: ReactNode
}

export function ErrorProvider({ children }: ErrorProviderProps) {
  // Monitor network status
  const { isOnline } = useNetworkError()

  // Handle global errors
  useGlobalErrorHandler((error) => {
    console.error('[Global Error Handler]:', error)

    // Show user-friendly error toast
    toast.error('Unexpected Error', {
      description: 'An unexpected error occurred. Please refresh the page.',
      action: {
        label: 'Refresh',
        onClick: () => window.location.reload(),
      },
    })
  })

  // Show network status indicator
  useEffect(() => {
    if (!isOnline) {
      toast.error('No Internet Connection', {
        description: 'Please check your connection',
        duration: Infinity,
        id: 'offline-toast',
      })
    } else {
      // Dismiss offline toast when back online
      toast.dismiss('offline-toast')
    }
  }, [isOnline])

  return (
    <ErrorBoundary
      onError={(error, errorInfo) => {
        // Log to console in development
        if (process.env.NODE_ENV === 'development') {
          console.error('[Root Error Boundary]:', {
            error,
            errorInfo,
            timestamp: new Date().toISOString(),
          })
        }

        // TODO: Log to external monitoring service in production
        if (process.env.NODE_ENV === 'production') {
          // Example: Send to Sentry, LogRocket, etc.
          // Sentry.captureException(error, { extra: errorInfo })
        }
      }}
    >
      {children}
    </ErrorBoundary>
  )
}

export default ErrorProvider
