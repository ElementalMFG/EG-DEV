"use client"

import { Button, ButtonProps } from "@/components/ui/button"
import { motion, MotionProps } from "framer-motion"
import { cn } from "@/lib/utils"
import { buttonAnimations, interactionAnimations } from "@/lib/animation-presets"
import { forwardRef, ReactNode } from "react"

interface AnimatedButtonProps extends ButtonProps {
  children: ReactNode
  animationType?: "default" | "neon" | "pulse" | "bounce" | "glow"
  glowColor?: "green" | "blue" | "purple" | "orange"
  disabled?: boolean
  motionProps?: MotionProps
}

/**
 * Enhanced Button component with Framer Motion animations
 * Perfect for EG Sound & Lighting's professional audio/visual interface
 */
export const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({
    children,
    className,
    animationType = "default",
    glowColor = "green",
    disabled = false,
    motionProps,
    ...props
  }, ref) => {

    const getAnimationVariants = () => {
      switch (animationType) {
        case "neon":
          return {
            initial: {
              scale: 1,
              boxShadow: `0 0 0px rgba(0, 255, 136, 0)`,
              filter: "brightness(1)"
            },
            animate: {},
            hover: {
              scale: 1.05,
              boxShadow: `0 0 25px rgba(${getGlowColor()}, 0.6)`,
              filter: "brightness(1.1)",
              transition: { duration: 0.3 }
            },
            tap: {
              scale: 0.95,
              transition: { duration: 0.1 }
            }
          }

        case "pulse":
          return {
            initial: { scale: 1 },
            animate: {
              scale: [1, 1.05, 1],
              boxShadow: [
                `0 0 0px rgba(${getGlowColor()}, 0)`,
                `0 0 20px rgba(${getGlowColor()}, 0.4)`,
                `0 0 0px rgba(${getGlowColor()}, 0)`
              ],
              transition: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }
            },
            hover: {},
            tap: {}
          }

        case "bounce":
          return {
            initial: { scale: 1 },
            animate: {},
            hover: {
              scale: 1.1,
              y: -2,
              transition: {
                type: "spring",
                stiffness: 400,
                damping: 10
              }
            },
            tap: {
              scale: 0.9,
              y: 0,
              transition: { duration: 0.1 }
            }
          }

        case "glow":
          return {
            initial: {
              scale: 1,
              filter: "drop-shadow(0 0 0px rgba(0, 255, 136, 0))"
            },
            animate: {},
            hover: {
              scale: 1.02,
              filter: `drop-shadow(0 0 15px rgba(${getGlowColor()}, 0.8))`,
              transition: { duration: 0.3 }
            },
            tap: {
              scale: 0.98,
              transition: { duration: 0.1 }
            }
          }

        default:
          return buttonAnimations
      }
    }

    const getGlowColor = () => {
      switch (glowColor) {
        case "green": return "0, 255, 136"
        case "blue": return "6, 182, 212"
        case "purple": return "139, 92, 246"
        case "orange": return "255, 133, 0"
        default: return "0, 255, 136"
      }
    }

    const getGlowClassName = () => {
      if (animationType === "neon" || animationType === "glow") {
        return cn(
          "transition-all duration-300",
          {
            "hover:shadow-neon-green": glowColor === "green",
            "hover:shadow-neon-blue": glowColor === "blue",
            "hover:shadow-neon-purple": glowColor === "purple",
            "hover:shadow-neon-orange": glowColor === "orange"
          }
        )
      }
      return ""
    }

    return (
      <motion.div
        variants={getAnimationVariants()}
        initial="initial"
        animate={animationType === "pulse" ? "animate" : "initial"}
        whileHover={disabled ? undefined : "hover"}
        whileTap={disabled ? undefined : "tap"}
        {...motionProps}
      >
        <Button
          ref={ref}
          className={cn(
            "relative overflow-hidden",
            getGlowClassName(),
            className
          )}
          disabled={disabled}
          {...props}
        >
          {children}
        </Button>
      </motion.div>
    )
  }
)

AnimatedButton.displayName = "AnimatedButton"

/**
 * Specialized audio equipment button variants
 */
export const AudioButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ children, className, ...props }, ref) => (
    <AnimatedButton
      ref={ref}
      className={cn(
        "bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600",
        "text-white font-semibold shadow-lg shadow-purple-500/25",
        className
      )}
      animationType="neon"
      glowColor="purple"
      {...props}
    >
      {children}
    </AnimatedButton>
  )
)

AudioButton.displayName = "AudioButton"

export const LightingButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ children, className, ...props }, ref) => (
    <AnimatedButton
      ref={ref}
      className={cn(
        "bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600",
        "text-black font-semibold shadow-lg shadow-yellow-500/25",
        className
      )}
      animationType="glow"
      glowColor="orange"
      {...props}
    >
      {children}
    </AnimatedButton>
  )
)

LightingButton.displayName = "LightingButton"

export const NeonButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ children, className, ...props }, ref) => (
    <AnimatedButton
      ref={ref}
      className={cn(
        "bg-gradient-to-r from-neon-green to-neon-blue",
        "text-black font-bold shadow-lg",
        className
      )}
      animationType="neon"
      glowColor="green"
      {...props}
    >
      {children}
    </AnimatedButton>
  )
)

NeonButton.displayName = "NeonButton"