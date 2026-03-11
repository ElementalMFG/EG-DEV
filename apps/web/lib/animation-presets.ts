/**
 * Framer Motion Animation Presets for EG Sound & Lighting
 *
 * This file contains pre-configured animation variants and utilities for integrating
 * Framer Motion animations with shadcn/ui components for a professional A/V equipment platform.
 */

import { Variants, Transition } from "framer-motion"

/**
 * Page-level animations
 */
export const pageAnimations = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5, ease: "easeOut" }
}

/**
 * Card hover and interaction animations
 */
export const cardAnimations: Variants = {
  initial: {
    scale: 1,
    y: 0,
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.1)"
  },
  hover: {
    scale: 1.02,
    y: -8,
    boxShadow: "0 12px 32px rgba(0, 255, 136, 0.15)",
    transition: { duration: 0.3, ease: "easeOut" }
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.1 }
  }
}

/**
 * Product card animations with neon glow
 */
export const productCardAnimations: Variants = {
  initial: {
    scale: 1,
    y: 0,
    filter: "drop-shadow(0 0 0px rgba(0, 255, 136, 0))"
  },
  hover: {
    scale: 1.05,
    y: -12,
    filter: "drop-shadow(0 0 20px rgba(0, 255, 136, 0.3))",
    transition: { duration: 0.4, ease: "easeOut" }
  },
  tap: {
    scale: 0.95,
    transition: { duration: 0.1 }
  }
}

/**
 * Button animations with neon effects
 */
export const buttonAnimations: Variants = {
  initial: {
    scale: 1,
    boxShadow: "0 0 0px rgba(0, 255, 136, 0)"
  },
  hover: {
    scale: 1.05,
    boxShadow: "0 0 20px rgba(0, 255, 136, 0.4)",
    transition: { duration: 0.2 }
  },
  tap: {
    scale: 0.95,
    transition: { duration: 0.1 }
  }
}

/**
 * Navigation menu animations
 */
export const navigationAnimations: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
    scale: 0.95
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.95,
    transition: {
      duration: 0.2
    }
  }
}

/**
 * Stagger animations for lists and grids
 */
export const staggerAnimations = {
  container: {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  },
  item: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" }
  }
}

/**
 * Loading skeleton animations
 */
export const skeletonAnimations: Variants = {
  initial: {
    opacity: 0.3
  },
  animate: {
    opacity: 0.7,
    transition: {
      duration: 1.5,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  }
}

/**
 * Modal/Dialog animations
 */
export const modalAnimations = {
  backdrop: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.3 }
  },
  modal: {
    initial: { opacity: 0, scale: 0.9, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.9, y: 20 },
    transition: { duration: 0.3, ease: "easeOut" }
  }
}

/**
 * Toast notification animations
 */
export const toastAnimations: Variants = {
  initial: {
    opacity: 0,
    x: 300,
    scale: 0.8
  },
  animate: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    x: 300,
    scale: 0.8,
    transition: {
      duration: 0.3,
      ease: "easeIn"
    }
  }
}

/**
 * Text animations for headings and content
 */
export const textAnimations = {
  slideUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.8, ease: "easeOut" }
  },
  typewriter: {
    initial: { width: 0 },
    animate: { width: "100%" },
    transition: { duration: 2, ease: "linear" }
  }
}

/**
 * Audio visualizer-inspired animations
 */
export const audioVisualizerAnimations: Variants = {
  initial: {
    scaleY: 0.3,
    opacity: 0.5
  },
  animate: {
    scaleY: [0.3, 1, 0.8, 1.2, 0.6, 1],
    opacity: [0.5, 1, 0.8, 1, 0.7, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

/**
 * Lighting effect animations
 */
export const lightingEffectAnimations: Variants = {
  initial: {
    background: "linear-gradient(45deg, #000000, #1a1a1a)"
  },
  animate: {
    background: [
      "linear-gradient(45deg, #000000, #1a1a1a)",
      "linear-gradient(45deg, #001100, #002200)",
      "linear-gradient(45deg, #000011, #000022)",
      "linear-gradient(45deg, #110000, #220000)",
      "linear-gradient(45deg, #000000, #1a1a1a)"
    ],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

/**
 * Easing presets for professional feel
 */
export const easingPresets = {
  smooth: [0.25, 0.46, 0.45, 0.94],
  bounce: [0.68, -0.55, 0.265, 1.55],
  elastic: [0.175, 0.885, 0.32, 1.275],
  professional: [0.4, 0, 0.2, 1],
  sharp: [0.4, 0, 0.6, 1]
}

/**
 * Transition presets
 */
export const transitionPresets: Record<string, Transition> = {
  fast: { duration: 0.2, ease: "easeOut" },
  medium: { duration: 0.3, ease: "easeOut" },
  slow: { duration: 0.5, ease: "easeOut" },
  bounce: { duration: 0.6, ease: easingPresets.bounce },
  spring: { type: "spring", stiffness: 300, damping: 30 },
  springy: { type: "spring", stiffness: 400, damping: 25 }
}

/**
 * Interactive element animations
 */
export const interactionAnimations = {
  press: {
    scale: 0.95,
    transition: { duration: 0.1 }
  },
  hover: {
    scale: 1.05,
    transition: { duration: 0.2 }
  },
  focus: {
    scale: 1.02,
    boxShadow: "0 0 0 3px rgba(0, 255, 136, 0.3)",
    transition: { duration: 0.2 }
  }
}

/**
 * Complex orchestrated animations
 */
export const orchestratedAnimations = {
  heroSection: {
    container: {
      animate: {
        transition: {
          staggerChildren: 0.2,
          delayChildren: 0.3
        }
      }
    },
    title: {
      initial: { opacity: 0, y: 50 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.8, ease: "easeOut" }
    },
    subtitle: {
      initial: { opacity: 0, y: 30 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6, ease: "easeOut" }
    },
    cta: {
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.5, ease: "easeOut" }
    }
  },

  productGrid: {
    container: {
      animate: {
        transition: {
          staggerChildren: 0.1
        }
      }
    },
    item: {
      initial: { opacity: 0, y: 30, scale: 0.9 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.5, ease: "easeOut" }
    }
  }
}

/**
 * Scroll-triggered animations
 */
export const scrollAnimations = {
  fadeInUp: {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: "easeOut" }
  },

  scaleIn: {
    initial: { opacity: 0, scale: 0.8 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.5, ease: "easeOut" }
  },

  slideInLeft: {
    initial: { opacity: 0, x: -60 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: "easeOut" }
  },

  slideInRight: {
    initial: { opacity: 0, x: 60 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: "easeOut" }
  }
}

/**
 * Audio equipment specific animations
 */
export const audioEquipmentAnimations = {
  speakerPulse: {
    initial: { scale: 1 },
    animate: {
      scale: [1, 1.05, 1],
      filter: [
        "drop-shadow(0 0 0px rgba(139, 92, 246, 0))",
        "drop-shadow(0 0 20px rgba(139, 92, 246, 0.5))",
        "drop-shadow(0 0 0px rgba(139, 92, 246, 0))"
      ]
    },
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  },

  mixerKnob: {
    whileHover: {
      rotate: [0, 10, -10, 0],
      transition: { duration: 0.3 }
    },
    whileTap: {
      scale: 0.9,
      transition: { duration: 0.1 }
    }
  }
}

/**
 * Utility function to combine animations
 */
export const combineAnimations = (...animations: Variants[]): Variants => {
  return animations.reduce((combined, animation) => ({
    ...combined,
    ...animation
  }), {})
}

/**
 * Utility function to create stagger animation
 */
export const createStagger = (delay: number = 0.1) => ({
  animate: {
    transition: {
      staggerChildren: delay
    }
  }
})

/**
 * Utility function to create responsive animations
 */
export const createResponsiveAnimation = (
  mobile: Variants,
  desktop: Variants,
  breakpoint: number = 768
) => {
  return typeof window !== "undefined" && window.innerWidth >= breakpoint
    ? desktop
    : mobile
}