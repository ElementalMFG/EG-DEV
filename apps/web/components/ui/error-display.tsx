/**
 * Error Display Components
 *
 * Reusable components for displaying various error states
 */

import React from 'react'
import { AlertCircle, RefreshCw, AlertTriangle, WifiOff, ServerCrash, FileX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export interface ErrorDisplayProps {
  title?: string
  message?: string
  onRetry?: () => void
  onDismiss?: () => void
  variant?: 'inline' | 'card' | 'page'
  showDetails?: boolean
  error?: Error
}

/**
 * Inline Error Display
 * Use for small errors within components
 */
export function InlineError({
  title = 'Error',
  message = 'Something went wrong',
  onRetry,
  onDismiss,
}: ErrorDisplayProps) {
  return (
    <Alert variant="destructive" className="my-4">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="mt-2">
        <p>{message}</p>
        <div className="flex gap-2 mt-3">
          {onRetry && (
            <Button onClick={onRetry} variant="outline" size="sm">
              <RefreshCw className="mr-2 h-3 w-3" />
              Try Again
            </Button>
          )}
          {onDismiss && (
            <Button onClick={onDismiss} variant="ghost" size="sm">
              Dismiss
            </Button>
          )}
        </div>
      </AlertDescription>
    </Alert>
  )
}

/**
 * Card Error Display
 * Use for contained error states
 */
export function CardError({
  title = 'Error',
  message = 'Something went wrong',
  onRetry,
  error,
  showDetails = process.env.NODE_ENV === 'development',
}: ErrorDisplayProps) {
  return (
    <Card className="border-destructive">
      <CardHeader>
        <div className="flex items-center gap-3">
          <AlertCircle className="h-6 w-6 text-destructive" />
          <div>
            <CardTitle className="text-destructive">{title}</CardTitle>
            <CardDescription>{message}</CardDescription>
          </div>
        </div>
      </CardHeader>

      {showDetails && error && (
        <CardContent>
          <div className="rounded-md bg-muted p-3 text-sm font-mono overflow-auto max-h-48">
            <div className="text-destructive font-bold mb-2">
              {error.name}: {error.message}
            </div>
            <div className="text-muted-foreground text-xs whitespace-pre-wrap">
              {error.stack}
            </div>
          </div>
        </CardContent>
      )}

      {onRetry && (
        <CardFooter>
          <Button onClick={onRetry} variant="outline" className="w-full">
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}

/**
 * Page Error Display
 * Use for full-page error states
 */
export function PageError({
  title = 'Something went wrong',
  message = 'We encountered an unexpected error',
  onRetry,
  error,
  showDetails = process.env.NODE_ENV === 'development',
}: ErrorDisplayProps) {
  return (
    <div className="min-h-[400px] flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">{title}</h2>
        <p className="text-muted-foreground mb-6">{message}</p>

        {showDetails && error && (
          <div className="mb-6 text-left">
            <div className="rounded-md bg-muted p-4 text-sm font-mono overflow-auto max-h-48">
              <div className="text-destructive font-bold mb-2">
                {error.name}: {error.message}
              </div>
              <div className="text-muted-foreground text-xs whitespace-pre-wrap">
                {error.stack}
              </div>
            </div>
          </div>
        )}

        {onRetry && (
          <Button onClick={onRetry} size="lg">
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        )}
      </div>
    </div>
  )
}

/**
 * Network Error Display
 */
export function NetworkError({ onRetry }: { onRetry?: () => void }) {
  return (
    <Alert variant="destructive" className="my-4">
      <WifiOff className="h-4 w-4" />
      <AlertTitle>No Internet Connection</AlertTitle>
      <AlertDescription className="mt-2">
        <p>Please check your internet connection and try again.</p>
        {onRetry && (
          <Button onClick={onRetry} variant="outline" size="sm" className="mt-3">
            <RefreshCw className="mr-2 h-3 w-3" />
            Retry
          </Button>
        )}
      </AlertDescription>
    </Alert>
  )
}

/**
 * Server Error Display
 */
export function ServerError({ onRetry }: { onRetry?: () => void }) {
  return (
    <Alert variant="destructive" className="my-4">
      <ServerCrash className="h-4 w-4" />
      <AlertTitle>Server Error</AlertTitle>
      <AlertDescription className="mt-2">
        <p>Our servers are experiencing issues. Please try again in a few moments.</p>
        {onRetry && (
          <Button onClick={onRetry} variant="outline" size="sm" className="mt-3">
            <RefreshCw className="mr-2 h-3 w-3" />
            Retry
          </Button>
        )}
      </AlertDescription>
    </Alert>
  )
}

/**
 * Not Found Error Display
 */
export function NotFoundError({
  resourceName = 'resource',
  onGoBack,
}: {
  resourceName?: string
  onGoBack?: () => void
}) {
  return (
    <div className="min-h-[400px] flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <FileX className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Not Found</h2>
        <p className="text-muted-foreground mb-6">
          The {resourceName} you're looking for doesn't exist or has been removed.
        </p>
        {onGoBack && (
          <Button onClick={onGoBack} variant="outline">
            Go Back
          </Button>
        )}
      </div>
    </div>
  )
}

/**
 * Permission Error Display
 */
export function PermissionError({ onGoBack }: { onGoBack?: () => void }) {
  return (
    <Alert variant="destructive" className="my-4">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Access Denied</AlertTitle>
      <AlertDescription className="mt-2">
        <p>You don't have permission to access this resource.</p>
        {onGoBack && (
          <Button onClick={onGoBack} variant="outline" size="sm" className="mt-3">
            Go Back
          </Button>
        )}
      </AlertDescription>
    </Alert>
  )
}

/**
 * Generic Error Component
 * Automatically selects the appropriate error display based on props
 */
export function ErrorDisplay(props: ErrorDisplayProps) {
  const { variant = 'inline' } = props

  switch (variant) {
    case 'card':
      return <CardError {...props} />
    case 'page':
      return <PageError {...props} />
    case 'inline':
    default:
      return <InlineError {...props} />
  }
}

export default ErrorDisplay
