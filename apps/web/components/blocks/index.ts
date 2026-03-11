// EG Sound & Lighting - Comprehensive Component Blocks
// Advanced shadcn/ui integrations with cutting-edge animations and neon aesthetics

export { AudioMixerPanel } from './audio-mixer-panel'
export { LightingControlPanel } from './lighting-control-panel'
export { AVDashboard } from './av-dashboard'
export { EquipmentBookingForm } from './equipment-booking-form'
export { AnimatedShowcase } from './animated-showcase'
export { NeonStylingGuide } from './neon-styling-guide'

// Component Categories
export const BLOCK_CATEGORIES = {
  control: {
    name: "Control Panels",
    description: "Interactive control interfaces for audio and lighting equipment",
    components: ["AudioMixerPanel", "LightingControlPanel"]
  },
  dashboard: {
    name: "Dashboards & Analytics",
    description: "Real-time monitoring and data visualization components",
    components: ["AVDashboard"]
  },
  forms: {
    name: "Advanced Forms",
    description: "Complex form systems with validation and multi-step workflows",
    components: ["EquipmentBookingForm"]
  },
  animation: {
    name: "Animated Components",
    description: "Interactive elements with cutting-edge animations",
    components: ["AnimatedShowcase"]
  },
  styling: {
    name: "Design System",
    description: "Styling guides and component documentation",
    components: ["NeonStylingGuide"]
  }
}

// Component Features
export const COMPONENT_FEATURES = {
  AudioMixerPanel: [
    "4-channel digital mixer interface",
    "Real-time EQ controls",
    "Effects processing (reverb, delay, chorus)",
    "Individual channel strips with gain, mute, solo",
    "Master section with crossfader",
    "Visual level meters",
    "Professional neon aesthetic"
  ],
  LightingControlPanel: [
    "6-fixture lighting control system",
    "DMX 512 compatible interface",
    "Color mixing (RGBW)",
    "Position controls (pan/tilt)",
    "Effects management (strobe, rotation, focus)",
    "Scene management system",
    "Show control with cue lists",
    "Fixture type categorization"
  ],
  AVDashboard: [
    "Real-time system monitoring",
    "Performance metrics visualization",
    "Multi-tabbed interface",
    "System status indicators",
    "Event logging system",
    "Resource usage tracking",
    "Scheduled events display",
    "Quick action controls"
  ],
  EquipmentBookingForm: [
    "Multi-step form wizard",
    "Comprehensive validation with Zod",
    "Equipment catalog with pricing",
    "Dynamic cost calculation",
    "Client and venue information",
    "Service selection (crew, delivery, support)",
    "Calendar integration",
    "Professional booking workflow"
  ],
  AnimatedShowcase: [
    "Framer Motion animations",
    "Interactive spectrum visualizer",
    "Animated lighting fixtures",
    "Mixer channel controls",
    "Multiple animation types",
    "Hover and click interactions",
    "Performance optimized",
    "Real-time state management"
  ],
  NeonStylingGuide: [
    "Complete color palette",
    "Glow effect variations",
    "Gradient collections",
    "Typography system",
    "Component examples",
    "Usage guidelines",
    "Accessibility standards",
    "CSS code snippets"
  ]
}

// Technology Stack
export const TECH_STACK = {
  ui: "shadcn/ui with Radix UI primitives",
  styling: "Tailwind CSS with custom neon extensions",
  animation: "Framer Motion for advanced animations",
  forms: "React Hook Form with Zod validation",
  icons: "Lucide React icon library",
  typescript: "Full TypeScript integration",
  responsive: "Mobile-first responsive design",
  accessibility: "WCAG 2.1 AA compliance"
}

// Usage Examples
export const USAGE_EXAMPLES = {
  basic: `
import { AudioMixerPanel } from '@/components/blocks'

export default function MixerPage() {
  return (
    <div className="container mx-auto p-6">
      <AudioMixerPanel />
    </div>
  )
}`,

  advanced: `
import { AVDashboard, LightingControlPanel } from '@/components/blocks'

export default function ControlRoom() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
      <AVDashboard />
      <LightingControlPanel />
    </div>
  )
}`,

  animated: `
import { AnimatedShowcase } from '@/components/blocks'

export default function Demo() {
  return (
    <AnimatedShowcase />
  )
}`
}

// Best Practices
export const BEST_PRACTICES = {
  performance: [
    "Use GPU acceleration for animations",
    "Implement proper loading states",
    "Optimize re-renders with React.memo",
    "Use requestAnimationFrame for smooth animations"
  ],
  accessibility: [
    "Provide keyboard navigation",
    "Include proper ARIA labels",
    "Ensure sufficient color contrast",
    "Support screen readers"
  ],
  responsive: [
    "Test on various screen sizes",
    "Use appropriate breakpoints",
    "Consider touch interactions",
    "Optimize for mobile performance"
  ],
  maintenance: [
    "Follow TypeScript best practices",
    "Document component APIs",
    "Write comprehensive tests",
    "Use semantic versioning"
  ]
}