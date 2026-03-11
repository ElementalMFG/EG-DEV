/**
 * Accessibility Helper Components and Utilities
 * WCAG 2.1 Level AA Compliance
 * Enhanced keyboard navigation and screen reader support
 */

'use client'

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ArrowUp, Eye, EyeOff, MinusCircle, PlusCircle } from "lucide-react"

// Skip to main content link
export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-4 focus:left-4 focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
    >
      Skip to main content
    </a>
  )
}

// Screen reader only text
export function ScreenReaderOnly({ children }: { children: React.ReactNode }) {
  return <span className="sr-only">{children}</span>
}

// Focus trap for modals and dialogs
export function useFocusTrap(containerRef: React.RefObject<HTMLElement>, isActive: boolean) {
  React.useEffect(() => {
    if (!isActive || !containerRef.current) return

    const container = containerRef.current
    const focusableElements = container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )

    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement?.focus()
          e.preventDefault()
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement?.focus()
          e.preventDefault()
        }
      }
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        container.dispatchEvent(new CustomEvent('close'))
      }
    }

    container.addEventListener('keydown', handleTabKey as any)
    container.addEventListener('keydown', handleEscape as any)
    firstElement?.focus()

    return () => {
      container.removeEventListener('keydown', handleTabKey as any)
      container.removeEventListener('keydown', handleEscape as any)
    }
  }, [isActive, containerRef])
}

// Keyboard navigation announcer
export function LiveRegion({
  children,
  politeness = "polite"
}: {
  children: React.ReactNode
  politeness?: "polite" | "assertive"
}) {
  return (
    <div
      role="status"
      aria-live={politeness}
      aria-atomic="true"
      className="sr-only"
    >
      {children}
    </div>
  )
}

// Focus indicator enhancement
export function FocusRing({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 rounded-lg pointer-events-none",
        "ring-2 ring-offset-2 ring-primary opacity-0",
        "focus-within:opacity-100 transition-opacity",
        className
      )}
    />
  )
}

// Text size adjuster
export function TextSizeControl() {
  const [fontSize, setFontSize] = React.useState(16)

  React.useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`
  }, [fontSize])

  const increase = () => setFontSize(prev => Math.min(prev + 2, 24))
  const decrease = () => setFontSize(prev => Math.max(prev - 2, 12))
  const reset = () => setFontSize(16)

  return (
    <div
      className="flex items-center gap-2 p-2 bg-card border rounded-lg"
      role="group"
      aria-label="Text size controls"
    >
      <Button
        variant="outline"
        size="sm"
        onClick={decrease}
        disabled={fontSize <= 12}
        aria-label="Decrease text size"
      >
        <MinusCircle className="h-4 w-4" />
      </Button>
      <span className="text-sm font-medium min-w-[60px] text-center" aria-live="polite">
        {fontSize}px
      </span>
      <Button
        variant="outline"
        size="sm"
        onClick={increase}
        disabled={fontSize >= 24}
        aria-label="Increase text size"
      >
        <PlusCircle className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={reset}
        aria-label="Reset text size"
      >
        Reset
      </Button>
    </div>
  )
}

// High contrast mode toggle
export function HighContrastToggle() {
  const [highContrast, setHighContrast] = React.useState(false)

  React.useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('high-contrast')
    } else {
      document.documentElement.classList.remove('high-contrast')
    }
  }, [highContrast])

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setHighContrast(!highContrast)}
      aria-label={highContrast ? "Disable high contrast" : "Enable high contrast"}
      aria-pressed={highContrast}
    >
      {highContrast ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
      {highContrast ? "Normal Contrast" : "High Contrast"}
    </Button>
  )
}

// Back to top button
export function BackToTop() {
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const toggleVisible = () => {
      setVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', toggleVisible)
    return () => window.removeEventListener('scroll', toggleVisible)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <Button
            onClick={scrollToTop}
            size="lg"
            className="rounded-full shadow-lg"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Accessibility menu
export function AccessibilityMenu() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="fixed right-4 top-20 z-40">
      <Button
        onClick={() => setOpen(!open)}
        variant="outline"
        size="lg"
        className="rounded-full shadow-lg"
        aria-label="Accessibility options"
        aria-expanded={open}
      >
        <span className="text-lg" role="img" aria-label="Accessibility">
          ♿
        </span>
      </Button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="absolute right-0 top-14 w-80 bg-card border-2 rounded-lg shadow-xl p-4 space-y-4"
          >
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Accessibility Options</h3>
              <p className="text-sm text-muted-foreground">
                Customize your viewing experience
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Text Size</label>
                <TextSizeControl />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Contrast</label>
                <HighContrastToggle />
              </div>

              <div className="pt-2 border-t">
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => setOpen(false)}
                >
                  Close Menu
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Keyboard shortcuts info
export function KeyboardShortcuts() {
  const shortcuts = [
    { key: "Tab", description: "Navigate through interactive elements" },
    { key: "Enter/Space", description: "Activate buttons and links" },
    { key: "Esc", description: "Close modals and dialogs" },
    { key: "Arrow Keys", description: "Navigate within menus and lists" },
    { key: "Shift + Tab", description: "Navigate backwards" },
    { key: "/", description: "Focus search input" },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Keyboard Shortcuts</h3>
      <div className="space-y-2">
        {shortcuts.map((shortcut) => (
          <div
            key={shortcut.key}
            className="flex items-center justify-between p-2 rounded-lg hover:bg-muted"
          >
            <kbd className="px-2 py-1 bg-muted text-muted-foreground rounded text-sm font-mono">
              {shortcut.key}
            </kbd>
            <span className="text-sm text-muted-foreground">
              {shortcut.description}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Hook for keyboard shortcuts
export function useKeyboardShortcut(
  key: string,
  callback: () => void,
  options: {
    ctrl?: boolean
    shift?: boolean
    alt?: boolean
    preventDefault?: boolean
  } = {}
) {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const matchesKey = e.key.toLowerCase() === key.toLowerCase()
      const matchesCtrl = options.ctrl ? e.ctrlKey || e.metaKey : !e.ctrlKey && !e.metaKey
      const matchesShift = options.shift ? e.shiftKey : !e.shiftKey
      const matchesAlt = options.alt ? e.altKey : !e.altKey

      if (matchesKey && matchesCtrl && matchesShift && matchesAlt) {
        if (options.preventDefault) {
          e.preventDefault()
        }
        callback()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [key, callback, options])
}

// Announce to screen readers
export function announce(message: string, priority: "polite" | "assertive" = "polite") {
  const announcer = document.createElement('div')
  announcer.setAttribute('role', 'status')
  announcer.setAttribute('aria-live', priority)
  announcer.setAttribute('aria-atomic', 'true')
  announcer.className = 'sr-only'
  announcer.textContent = message

  document.body.appendChild(announcer)

  setTimeout(() => {
    document.body.removeChild(announcer)
  }, 1000)
}

// ARIA progress bar
export function AccessibleProgress({
  value,
  max = 100,
  label,
  showValue = true
}: {
  value: number
  max?: number
  label: string
  showValue?: boolean
}) {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        {showValue && <span aria-live="polite">{Math.round(percentage)}%</span>}
      </div>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
        className="h-2 bg-muted rounded-full overflow-hidden"
      >
        <motion.div
          className="h-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  )
}
