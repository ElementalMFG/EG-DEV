# EG Sound & Lighting - Advanced Component Library

A comprehensive collection of professional-grade UI components built with shadcn/ui, specifically designed for the audio/visual industry with cutting-edge animations and neon aesthetics.

## 🚀 Features

- **Professional AV Interface Components** - Mixer panels, lighting controls, and monitoring dashboards
- **Advanced Animations** - Powered by Framer Motion with performance optimizations
- **Neon Design System** - Complete styling guide with glowing effects and gradients
- **Full TypeScript Support** - Type-safe components with comprehensive interfaces
- **Responsive Design** - Mobile-first approach with accessibility compliance
- **shadcn/ui Integration** - Built on top of Radix UI primitives with custom enhancements

## 📦 Components

### Control Panels

#### AudioMixerPanel
Professional 4-channel digital mixer interface with real-time controls.

```tsx
import { AudioMixerPanel } from '@/components/blocks'

<AudioMixerPanel />
```

**Features:**
- Individual channel strips with gain, EQ, and effects
- Master section with crossfader and global EQ
- Visual level meters and activity indicators
- Mute, solo, and routing controls
- Professional neon aesthetic

#### LightingControlPanel
Comprehensive DMX 512 lighting control system with fixture management.

```tsx
import { LightingControlPanel } from '@/components/blocks'

<LightingControlPanel />
```

**Features:**
- 6-fixture control with multiple lighting types
- RGBW color mixing with real-time preview
- Pan/tilt position controls
- Effects management (strobe, rotation, focus)
- Scene and show control systems
- Tabbed interface for organization

### Dashboards & Analytics

#### AVDashboard
Real-time monitoring dashboard for audio/visual systems.

```tsx
import { AVDashboard } from '@/components/blocks'

<AVDashboard />
```

**Features:**
- System status monitoring with health indicators
- Performance metrics visualization
- Event logging and scheduled tasks
- Resource usage tracking
- Multi-tabbed interface with quick actions

### Advanced Forms

#### EquipmentBookingForm
Multi-step booking form with comprehensive validation and pricing.

```tsx
import { EquipmentBookingForm } from '@/components/blocks'

<EquipmentBookingForm />
```

**Features:**
- 6-step form wizard with progress tracking
- Equipment catalog with dynamic pricing
- Client and venue information collection
- Service selection (crew, delivery, support)
- Real-time cost calculation
- Zod validation with error handling

### Interactive Animations

#### AnimatedShowcase
Interactive demonstration of advanced animation patterns.

```tsx
import { AnimatedShowcase } from '@/components/blocks'

<AnimatedShowcase />
```

**Features:**
- Framer Motion powered animations
- Interactive spectrum visualizer
- Animated lighting fixtures and controls
- Multiple animation types (float, rotate, pulse, glow)
- System state management

### Design System

#### NeonStylingGuide
Comprehensive styling guide and component documentation.

```tsx
import { NeonStylingGuide } from '@/components/blocks'

<NeonStylingGuide />
```

**Features:**
- Complete color palette with hex, RGB, HSL values
- Glow effect variations and usage guidelines
- Gradient collections for backgrounds
- Typography system with neon text effects
- Component examples and best practices

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Neon Green | `#00ff88` | Primary brand color, active states |
| Cyan Blue | `#06b6d4` | Audio controls, secondary actions |
| Electric Purple | `#8b5cf6` | Lighting controls, premium features |
| Orange Burst | `#ff8500` | Warnings, temperature indicators |
| Hot Pink | `#ff0080` | Party modes, special events |
| Electric Yellow | `#ffff00` | High priority alerts, solo buttons |

### Glow Effects

```css
.glow-subtle { box-shadow: 0 0 10px rgba(0, 255, 136, 0.3); }
.glow-medium { box-shadow: 0 0 20px rgba(0, 255, 136, 0.5); }
.glow-intense { box-shadow: 0 0 30px rgba(0, 255, 136, 0.8); }
```

### Typography

- **Headings**: Neon glow text effects for emphasis
- **Body**: Clean, readable text on dark backgrounds
- **Monospace**: Technical values and measurements
- **Labels**: Uppercase styling for professional feel

## 🛠 Technology Stack

- **React 18** - Latest React features with hooks
- **TypeScript** - Full type safety and IntelliSense
- **shadcn/ui** - Production-ready components
- **Radix UI** - Accessible component primitives
- **Tailwind CSS** - Utility-first styling with custom extensions
- **Framer Motion** - Advanced animation library
- **React Hook Form** - Performant form handling
- **Zod** - Schema validation
- **Lucide React** - Beautiful icon library

## 📱 Responsive Design

All components are built with a mobile-first approach:

- **Mobile (320px+)**: Stacked layouts with touch-friendly controls
- **Tablet (768px+)**: Grid layouts with expanded features
- **Desktop (1024px+)**: Full feature set with optimal spacing
- **Large (1280px+)**: Enhanced visual elements and animations

## ♿ Accessibility

Components follow WCAG 2.1 AA standards:

- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Screen Readers**: Proper ARIA labels and semantic HTML
- **Color Contrast**: High contrast ratios on all text
- **Focus Management**: Clear focus indicators and logical tab order

## 🎯 Usage Examples

### Basic Implementation

```tsx
import { AudioMixerPanel, LightingControlPanel } from '@/components/blocks'

export default function ControlRoom() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <AudioMixerPanel />
      <LightingControlPanel />
    </div>
  )
}
```

### Advanced Dashboard

```tsx
import { AVDashboard, AnimatedShowcase } from '@/components/blocks'

export default function MonitoringCenter() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 p-6">
      <AVDashboard />
      <AnimatedShowcase />
    </div>
  )
}
```

### Complete Booking Flow

```tsx
import { EquipmentBookingForm, NeonStylingGuide } from '@/components/blocks'

export default function BookingPage() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <EquipmentBookingForm />
    </div>
  )
}
```

## ⚡ Performance Optimization

### Animation Best Practices

- **GPU Acceleration**: All animations use CSS transforms
- **Will-Change**: Optimized for 60fps performance
- **Reduced Motion**: Respects user preferences
- **Intersection Observer**: Animations trigger on scroll

### Code Splitting

```tsx
import { lazy, Suspense } from 'react'

const AudioMixerPanel = lazy(() => import('@/components/blocks').then(m => ({
  default: m.AudioMixerPanel
})))

export default function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <AudioMixerPanel />
    </Suspense>
  )
}
```

## 🧪 Testing

### Component Testing

```tsx
import { render, screen } from '@testing-library/react'
import { AudioMixerPanel } from '@/components/blocks'

test('renders mixer panel with channels', () => {
  render(<AudioMixerPanel />)
  expect(screen.getByText('EG SOUND MIXING CONSOLE')).toBeInTheDocument()
})
```

### Accessibility Testing

```tsx
import { axe, toHaveNoViolations } from 'jest-axe'

expect.extend(toHaveNoViolations)

test('should not have accessibility violations', async () => {
  const { container } = render(<AudioMixerPanel />)
  const results = await axe(container)
  expect(results).toHaveNoViolations()
})
```

## 🔧 Customization

### Theme Customization

```tsx
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'neon-green': '#00ff88',
        'neon-blue': '#06b6d4',
        // ... other neon colors
      },
      boxShadow: {
        'neon-green': '0 0 20px rgba(0, 255, 136, 0.3)',
        // ... other glow effects
      }
    }
  }
}
```

### Component Variants

```tsx
import { AudioMixerPanel } from '@/components/blocks'

// Compact variant for smaller screens
<AudioMixerPanel variant="compact" channels={2} />

// Professional variant with additional features
<AudioMixerPanel variant="professional" channels={8} effects={true} />
```

## 📈 Roadmap

### Upcoming Features

- **Virtual Reality Integration** - VR controls for immersive mixing
- **AI-Powered Automation** - Smart scene detection and adjustment
- **Cloud Synchronization** - Multi-device state management
- **Real-time Collaboration** - Multiple operator support
- **Advanced Analytics** - Performance insights and reporting

### Version History

- **v1.0.0** - Initial release with core components
- **v1.1.0** - Added animation showcase and styling guide
- **v1.2.0** - Enhanced accessibility and mobile support

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup

```bash
npm install
npm run dev
npm run test
npm run lint
npm run type-check
```

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- **shadcn/ui** - For the excellent component foundation
- **Radix UI** - For accessible primitives
- **Framer Motion** - For powerful animation capabilities
- **Tailwind CSS** - For utility-first styling approach

---

Built with ❤️ for the professional audio/visual industry by EG Sound & Lighting.