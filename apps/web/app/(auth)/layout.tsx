import { ReactNode } from 'react'
import Link from 'next/link'

export default function AuthLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950" />

      {/* Optional: Logo watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <div className="text-9xl font-bold text-white">EG</div>
      </div>

      {/* Main card container */}
      <div className="relative z-10 w-full max-w-md">
        {/* Logo/branding above card */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-neon-green rounded-xl mb-4">
            <span className="text-black font-bold text-2xl">EG</span>
          </div>
          <h1 className="text-2xl font-bold text-white">EG Sound and Lighting</h1>
          <p className="text-sm text-gray-400 mt-1">Premium Audio/Visual Solutions</p>
        </div>

        {/* Auth card */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-8">
          {children}
        </div>

        {/* Footer link */}
        <div className="text-center mt-6 text-sm text-gray-400">
          <Link href="/" className="hover:text-neon-green transition">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
