'use client'

import React from 'react'
import { ErrorBoundary } from './error-boundary'

/**
 * Higher-order component to wrap components with error boundary
 *
 * @example
 * export default withErrorBoundary(MyComponent, 'My Component Name')
 */
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  componentName?: string
) {
  const WrappedComponent = (props: P) => {
    return (
      <ErrorBoundary componentName={componentName}>
        <Component {...props} />
      </ErrorBoundary>
    )
  }

  WrappedComponent.displayName = `withErrorBoundary(${componentName || Component.displayName || Component.name})`

  return WrappedComponent
}
