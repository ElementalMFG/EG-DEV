'use client'

import { useEffect, useState } from 'react'

/**
 * Three.js scene component for hero backgrounds
 * IMPORTANT: This component is dynamically imported with ssr: false in hero-block.tsx
 * Uses double-lazy loading to prevent React reconciler errors
 */
export function Hero3DScene({ variant }: { variant: 'default' | 'audio' | 'lighting' | 'stage' }) {
  const [Scene, setScene] = useState<any>(null)

  useEffect(() => {
    // Only load Three.js modules in browser after mount
    let mounted = true

    const loadScene = async () => {
      try {
        // Dynamic import to avoid build-time evaluation
        const { Canvas } = await import('@react-three/fiber')
        const { Float, OrbitControls, Environment, Sparkles } = await import('@react-three/drei')

        const variantConfig = {
          default: { color: '#00ff88', text: 'EG A/V' },
          audio: { color: '#a855f7', text: 'AUDIO' },
          lighting: { color: '#f97316', text: 'LIGHTING' },
          stage: { color: '#3b82f6', text: 'STAGE' }
        }

        const config = variantConfig[variant]

        // Create component after modules loaded
        const ThreeScene = () => (
          <div className="absolute inset-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
              <Environment preset="city" />
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
              <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <Sparkles count={100} scale={10} size={2} speed={0.4} color={config.color} />
              </Float>
            </Canvas>
          </div>
        )

        if (mounted) {
          setScene(() => ThreeScene)
        }
      } catch (error) {
        console.error('Failed to load Three.js:', error)
      }
    }

    loadScene()

    return () => {
      mounted = false
    }
  }, [variant])

  // Show nothing until loaded
  if (!Scene) {
    return null
  }

  return <Scene />
}
