'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Briefcase,
  Megaphone,
  BarChart3,
  Settings,
  Users,
  Package,
  ShoppingCart,
  Calendar,
  Sparkles,
} from 'lucide-react'

const navigation = [
  { name: 'AI Orchestrator', href: '/admin', icon: Sparkles },
  { name: 'Business Operations', href: '/admin/business', icon: Briefcase },
  { name: 'Marketing Engine', href: '/admin/marketing', icon: Megaphone },
  { name: 'Business Insights', href: '/admin/insights', icon: BarChart3 },
  { name: 'Control Center', href: '/admin/control', icon: Settings },
  { name: 'Customers', href: '/admin/customers', icon: Users },
  { name: 'Inventory', href: '/admin/inventory', icon: Package },
  { name: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { name: 'Rentals', href: '/admin/rentals', icon: Calendar },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen w-64 flex-col border-r border-gray-800 bg-black">
      <div className="flex h-16 items-center border-b border-gray-800 px-6">
        <Link href="/admin" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-neon rounded-lg flex items-center justify-center">
            <span className="text-black font-bold text-sm">EG</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm leading-none">Admin Portal</span>
            <span className="text-xs text-muted-foreground">EG Sound & Lighting</span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-neon-cyan/10 text-neon-cyan'
                  : 'text-gray-400 hover:bg-gray-900 hover:text-white'
              )}
            >
              <item.icon
                className={cn(
                  'mr-3 h-5 w-5 flex-shrink-0',
                  isActive ? 'text-neon-cyan' : 'text-gray-500 group-hover:text-white'
                )}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-gray-800 p-4">
        <Link
          href="/"
          className="flex items-center text-sm text-gray-400 hover:text-white transition-colors"
        >
          ← Back to Website
        </Link>
      </div>
    </div>
  )
}
