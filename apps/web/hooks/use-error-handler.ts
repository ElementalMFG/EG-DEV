/**
 * Error Handler Hooks
 *
 * React hooks for handling errors in functional components
 */

import { useState, useCallback, useEffect } from 'react'
import { toast } from 'sonner'

export interface ErrorState {
  error: Error | null
  hasError: boolean
  errorMessage: string | null
}

/**
 * Hook for handling component-level errors
 */
export function useErrorHandler(initialState?: Partial<ErrorState>) {
  const [errorState, setErrorState] = useState<ErrorState>({
    error: null,
    hasError: false,
    errorMessage: null,
    ...initialState,
  })

  const handleError = useCallback((error: Error | string, showToast = true) => {
    const errorObj = typeof error === 'string' ? new Error(error) : error
    const message = errorObj.message || 'An unexpected error occurred'

    setErrorState({
      error: errorObj,
      hasError: true,
      errorMessage: message,
    })

    if (showToast) {
      toast.error('Error', {
        description: message,
      })
    }

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('[useErrorHandler]:', errorObj)
    }

    // TODO: Log to external service in production
    if (process.env.NODE_ENV === 'production') {
      // Example: Sentry.captureException(errorObj)
    }
  }, [])

  const clearError = useCallback(() => {
    setErrorState({
      error: null,
      hasError: false,
      errorMessage: null,
    })
  }, [])

  const resetError = clearError // Alias for clarity

  return {
    ...errorState,
    handleError,
    clearError,
    resetError,
  }
}

/**
 * Hook for handling async operations with error handling
 */
export function useAsyncError<T = any>() {
  const [loading, setLoading] = useState(false)
  const { error, hasError, errorMessage, handleError, clearError } = useErrorHandler()

  const execute = useCallback(
    async (
      asyncFn: () => Promise<T>,
      options: {
        onSuccess?: (data: T) => void
        onError?: (error: Error) => void
        showToast?: boolean
      } = {}
    ): Promise<T | null> => {
      clearError()
      setLoading(true)

      try {
        const result = await asyncFn()
        setLoading(false)

        if (options.onSuccess) {
          options.onSuccess(result)
        }

        return result
      } catch (err) {
        setLoading(false)
        const error = err instanceof Error ? err : new Error(String(err))
        handleError(error, options.showToast !== false)

        if (options.onError) {
          options.onError(error)
        }

        return null
      }
    },
    [handleError, clearError]
  )

  return {
    loading,
    error,
    hasError,
    errorMessage,
    execute,
    clearError,
  }
}

/**
 * Hook for handling API errors with retry logic
 */
export function useAPIError() {
  const [retryCount, setRetryCount] = useState(0)
  const { error, hasError, errorMessage, handleError, clearError } = useErrorHandler()

  const handleAPIError = useCallback(
    (error: any, context?: string) => {
      let message = 'An error occurred'

      // Extract error message from various API response formats
      if (error?.response?.data?.error) {
        message = error.response.data.error
      } else if (error?.response?.data?.message) {
        message = error.response.data.message
      } else if (error?.message) {
        message = error.message
      } else if (typeof error === 'string') {
        message = error
      }

      // Add context if provided
      if (context) {
        message = `${context}: ${message}`
      }

      handleError(new Error(message))
    },
    [handleError]
  )

  const retry = useCallback(() => {
    setRetryCount((prev) => prev + 1)
    clearError()
  }, [clearError])

  const resetRetry = useCallback(() => {
    setRetryCount(0)
    clearError()
  }, [clearError])

  return {
    error,
    hasError,
    errorMessage,
    retryCount,
    handleAPIError,
    retry,
    resetRetry,
    clearError,
  }
}

/**
 * Hook for handling form validation errors
 */
export function useFormErrors<T extends Record<string, any>>() {
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof T, string>>>({})
  const [formError, setFormError] = useState<string | null>(null)

  const setFieldError = useCallback((field: keyof T, error: string) => {
    setFieldErrors((prev) => ({
      ...prev,
      [field]: error,
    }))
  }, [])

  const clearFieldError = useCallback((field: keyof T) => {
    setFieldErrors((prev) => {
      const newErrors = { ...prev }
      delete newErrors[field]
      return newErrors
    })
  }, [])

  const setErrors = useCallback((errors: Partial<Record<keyof T, string>>) => {
    setFieldErrors(errors)
  }, [])

  const clearErrors = useCallback(() => {
    setFieldErrors({})
    setFormError(null)
  }, [])

  const hasErrors = Object.keys(fieldErrors).length > 0 || formError !== null

  return {
    fieldErrors,
    formError,
    hasErrors,
    setFieldError,
    clearFieldError,
    setFormError,
    setErrors,
    clearErrors,
  }
}

/**
 * Hook for global error handling (catches unhandled errors)
 */
export function useGlobalErrorHandler(onError?: (error: Error) => void) {
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      console.error('[Global Error]:', event.error)

      if (onError) {
        onError(event.error)
      }

      // TODO: Log to external service
      if (process.env.NODE_ENV === 'production') {
        // Example: Sentry.captureException(event.error)
      }
    }

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      console.error('[Unhandled Promise Rejection]:', event.reason)

      const error = event.reason instanceof Error ? event.reason : new Error(String(event.reason))

      if (onError) {
        onError(error)
      }

      // TODO: Log to external service
      if (process.env.NODE_ENV === 'production') {
        // Example: Sentry.captureException(error)
      }
    }

    window.addEventListener('error', handleError)
    window.addEventListener('unhandledrejection', handleUnhandledRejection)

    return () => {
      window.removeEventListener('error', handleError)
      window.removeEventListener('unhandledrejection', handleUnhandledRejection)
    }
  }, [onError])
}

/**
 * Hook for network error handling
 */
export function useNetworkError() {
  const [isOnline, setIsOnline] = useState(true)
  const { handleError } = useErrorHandler()

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      toast.success('Connection restored', {
        description: 'You are back online',
      })
    }

    const handleOffline = () => {
      setIsOnline(false)
      handleError(new Error('You are currently offline'), true)
    }

    setIsOnline(navigator.onLine)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [handleError])

  return { isOnline }
}

/**
 * Utility function to safely execute async operations
 */
export async function safeAsync<T>(
  fn: () => Promise<T>,
  fallback?: T
): Promise<T | undefined> {
  try {
    return await fn()
  } catch (error) {
    console.error('[safeAsync]:', error)
    return fallback
  }
}

/**
 * Utility function to safely execute sync operations
 */
export function safe<T>(fn: () => T, fallback?: T): T | undefined {
  try {
    return fn()
  } catch (error) {
    console.error('[safe]:', error)
    return fallback
  }
}
