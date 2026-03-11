/**
 * EG Sound & Lighting Theme Customization
 *
 * This file contains utilities and configurations for customizing shadcn/ui components
 * with dark theme, neon accents, and professional audio/visual equipment aesthetics.
 */

import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Theme Configuration for EG Sound & Lighting
 */
export const egTheme = {
  colors: {
    // Primary neon accent colors
    neonGreen: "#00ff88",
    neonBlue: "#06b6d4",
    neonPurple: "#8b5cf6",
    neonOrange: "#ff8500",

    // Professional dark backgrounds
    darkBg: "#0a0a0a",
    cardBg: "#1a1a1a",
    borderColor: "#333333",

    // Text colors
    textPrimary: "#ffffff",
    textSecondary: "#a3a3a3",
    textMuted: "#737373",
  },

  shadows: {
    neonGlow: "0 0 20px rgba(0, 255, 136, 0.3)",
    neonGlowBlue: "0 0 20px rgba(6, 182, 212, 0.3)",
    neonGlowPurple: "0 0 20px rgba(139, 92, 246, 0.3)",
    cardShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
    elevatedCard: "0 12px 48px rgba(0, 0, 0, 0.4)",
  },

  animations: {
    pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
    glow: "glow 2s ease-in-out infinite alternate",
    fadeIn: "fadeIn 0.5s ease-out",
    slideIn: "slideIn 0.3s ease-out",
  }
}

/**
 * Component-specific theme variants for shadcn/ui components
 */
export const componentVariants = {
  button: {
    neonPrimary: cn(
      "bg-gradient-to-r from-neon-green to-neon-blue",
      "text-black font-semibold",
      "hover:shadow-lg hover:shadow-neon-green/30",
      "transition-all duration-300",
      "border-none"
    ),

    neonSecondary: cn(
      "border-2 border-neon-green",
      "text-neon-green bg-transparent",
      "hover:bg-neon-green hover:text-black",
      "transition-all duration-300",
      "hover:shadow-lg hover:shadow-neon-green/30"
    ),

    audioSpecial: cn(
      "bg-gradient-to-r from-purple-500 to-blue-500",
      "text-white font-semibold",
      "hover:from-purple-600 hover:to-blue-600",
      "shadow-lg shadow-purple-500/25",
      "transition-all duration-300"
    ),

    lightingSpecial: cn(
      "bg-gradient-to-r from-yellow-500 to-orange-500",
      "text-black font-semibold",
      "hover:from-yellow-600 hover:to-orange-600",
      "shadow-lg shadow-yellow-500/25",
      "transition-all duration-300"
    )
  },

  card: {
    professional: cn(
      "bg-card/80 backdrop-blur-md",
      "border border-border/50",
      "shadow-lg shadow-black/20",
      "transition-all duration-300",
      "hover:border-neon-green/30",
      "hover:shadow-xl hover:shadow-neon-green/10"
    ),

    featured: cn(
      "bg-gradient-to-br from-card/90 to-card/60",
      "border-2 border-neon-green/50",
      "shadow-lg shadow-neon-green/20",
      "backdrop-blur-md",
      "relative overflow-hidden"
    ),

    product: cn(
      "group bg-card/50 backdrop-blur-sm",
      "border border-border/30",
      "hover:border-neon-green/50",
      "hover:shadow-lg hover:shadow-neon-green/10",
      "transition-all duration-500",
      "overflow-hidden"
    )
  },

  badge: {
    neonGreen: cn(
      "bg-neon-green/20 text-neon-green",
      "border border-neon-green/50",
      "shadow-sm shadow-neon-green/20"
    ),

    newProduct: cn(
      "bg-gradient-to-r from-neon-green to-neon-blue",
      "text-black font-bold",
      "shadow-md shadow-neon-green/30",
      "animate-pulse"
    ),

    inStock: cn(
      "bg-green-500/20 text-green-400",
      "border border-green-500/50"
    ),

    outOfStock: cn(
      "bg-red-500/20 text-red-400",
      "border border-red-500/50"
    )
  },

  input: {
    professional: cn(
      "bg-background/50 backdrop-blur-sm",
      "border border-border/50",
      "focus:border-neon-green/70",
      "focus:ring-2 focus:ring-neon-green/20",
      "transition-all duration-300"
    )
  }
}

/**
 * Animation utilities
 */
export const animations = {
  // Neon glow effect
  neonGlow: {
    initial: { filter: "drop-shadow(0 0 0px rgba(0, 255, 136, 0))" },
    animate: { filter: "drop-shadow(0 0 20px rgba(0, 255, 136, 0.7))" },
    transition: { duration: 0.3 }
  },

  // Card hover effect
  cardHover: {
    initial: { y: 0, scale: 1 },
    hover: { y: -8, scale: 1.02 },
    transition: { duration: 0.3, ease: "easeOut" }
  },

  // Button press effect
  buttonPress: {
    initial: { scale: 1 },
    tap: { scale: 0.95 },
    transition: { duration: 0.1 }
  },

  // Fade in animation
  fadeIn: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" }
  },

  // Stagger children animation
  staggerChildren: {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }
}

/**
 * Utility functions for theme customization
 */
export const themeUtils = {
  /**
   * Add neon glow effect to any element
   */
  addNeonGlow: (color: string, intensity: number = 0.3) => ({
    boxShadow: `0 0 20px rgba(${color}, ${intensity})`
  }),

  /**
   * Create gradient background
   */
  createGradient: (from: string, to: string, direction: string = "to right") => ({
    background: `linear-gradient(${direction}, ${from}, ${to})`
  }),

  /**
   * Add backdrop blur effect
   */
  addBackdropBlur: (blur: string = "md") => ({
    backdropFilter: `blur(${blur === "sm" ? "4px" : blur === "md" ? "8px" : "12px"})`
  }),

  /**
   * Create professional card styling
   */
  professionalCard: (glowColor?: string) => cn(
    "bg-card/80 backdrop-blur-md",
    "border border-border/50",
    "shadow-lg shadow-black/20",
    "transition-all duration-300",
    glowColor && `hover:border-${glowColor}/30 hover:shadow-xl hover:shadow-${glowColor}/10`
  )
}

/**
 * Responsive breakpoints for EG Sound & Lighting
 */
export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px"
}

/**
 * Typography scale for professional audio/visual brand
 */
export const typography = {
  heading1: "text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight",
  heading2: "text-3xl md:text-4xl font-bold tracking-tight",
  heading3: "text-2xl md:text-3xl font-semibold",
  heading4: "text-xl md:text-2xl font-semibold",
  body: "text-base leading-relaxed",
  bodyLarge: "text-lg leading-relaxed",
  caption: "text-sm text-muted-foreground",
  label: "text-sm font-medium"
}

/**
 * Professional spacing scale
 */
export const spacing = {
  section: "py-16 md:py-24",
  container: "px-4 md:px-6 lg:px-8",
  cardPadding: "p-6 md:p-8",
  elementGap: "space-y-6 md:space-y-8"
}