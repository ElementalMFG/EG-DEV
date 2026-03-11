# Component Standards

All components will be built with reusability and maintainability in mind.

## Naming Conventions
- **Naming**: PascalCase for component files and functions (e.g., AgenticPlusBadge.tsx). use prefix for custom hooks (e.g., useSocialMediaSync.ts).

## Styling & Theming
- **Theming**: shadcn/ui provides the core foundation. Development agents will use the shadcn/ui MCP server to access component documentation and generate UI components. All components will be styled with custom CSS variables and Tailwind classes to create a cutting-edge, dark theme (#000000 or very dark gray) with vibrant neon-inspired accent colors, multi-point gradients, and EDM-like aesthetic.
- **Visual Excellence**: Components must be visually striking, highly interactive, and premium quality with fluid animations, hover effects, and responsive design.
- **Design System**: Modern sans-serif typography (Inter), physics-based transitions, pulsating neon glows for agentic badges, and hardware-accelerated animations for 60fps performance.

## Animations & Interactions
- **Animations**: Micro-interactions will be integrated using Framer Motion for fluid, physics-based transitions. Complex 3D elements will be handled by dedicated components using WebGL/Three.js for captivating interactive experiences.
- **3D Interactive Elements**: Full-screen 3D hero sections with mouse movement response, parallax scrolling effects, 360° equipment renders, and depth-based layered experiences.
- **Performance**: All animations hardware-accelerated for smooth 60fps performance across all devices, with careful optimization to prevent battery drain.

## Agentic Components
- **Agentic Components**: Components like the + and Edit badges will have a consistent interface, taking a user prompt as input and displaying real-time feedback on the agent's progress.


