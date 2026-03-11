'use client'

/**
 * Checkout Stepper Component
 * PHASE5.2: Progress indicator for checkout flow
 */

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CheckoutStep {
  id: string
  name: string
  description: string
}

interface CheckoutStepperProps {
  steps: CheckoutStep[]
  currentStep: number
}

export function CheckoutStepper({ steps, currentStep }: CheckoutStepperProps) {
  return (
    <nav aria-label="Progress" className="mb-8">
      <ol className="flex items-center justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isComplete = stepNumber < currentStep
          const isCurrent = stepNumber === currentStep
          const isUpcoming = stepNumber > currentStep

          return (
            <li
              key={step.id}
              className={cn(
                'relative',
                index !== steps.length - 1 && 'flex-1'
              )}
            >
              <div className="flex items-center">
                {/* Step Circle */}
                <div className="relative flex items-center justify-center">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all',
                      isComplete && 'bg-neon-green text-black',
                      isCurrent && 'bg-neon-cyan text-black border-2 border-neon-cyan',
                      isUpcoming && 'bg-gray-800 text-gray-400 border-2 border-gray-700'
                    )}
                  >
                    {isComplete ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <span>{stepNumber}</span>
                    )}
                  </div>
                </div>

                {/* Step Label */}
                <div className="ml-3 min-w-0 flex-1">
                  <p
                    className={cn(
                      'text-sm font-semibold',
                      isCurrent && 'text-neon-cyan',
                      isComplete && 'text-neon-green',
                      isUpcoming && 'text-gray-500'
                    )}
                  >
                    {step.name}
                  </p>
                  <p className="text-xs text-muted-foreground hidden sm:block">
                    {step.description}
                  </p>
                </div>

                {/* Connector Line */}
                {index !== steps.length - 1 && (
                  <div
                    className={cn(
                      'hidden sm:block absolute top-5 left-full w-full h-0.5 -translate-y-1/2',
                      isComplete ? 'bg-neon-green' : 'bg-gray-800'
                    )}
                  />
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
