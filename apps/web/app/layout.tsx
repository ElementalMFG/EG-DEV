import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { AuthProvider } from '@/lib/auth/auth-provider'
import { AuthDebug } from '@/components/debug/auth-debug'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'EG Sound and Lighting - Premium Audio/Visual Solutions',
  description: 'Professional audio/visual equipment rental and event production services with cutting-edge automation and real-time inventory management.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-black text-white`}>
        <AuthProvider>
          {children}
          <CartDrawer />
          <AuthDebug />
        </AuthProvider>
      </body>
    </html>
  )
}