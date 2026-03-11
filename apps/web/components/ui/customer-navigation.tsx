'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  User,
  ChevronDown,
  Settings,
  LogOut,
  Menu,
  X,
  Package,
  FileText,
  Calendar
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/lib/auth/auth-provider'

const navigationItems = [
  { name: 'Dashboard', href: '/customer', icon: User },
  { name: 'My Orders', href: '/customer/orders', icon: Package },
  { name: 'My Rentals', href: '/customer/rentals', icon: Calendar },
  { name: 'Quotes', href: '/customer/quotes', icon: FileText },
]

export function CustomerNavigation() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { customer, signOut } = useAuth()

  const handleLogout = async () => {
    await signOut()
  }

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/customer" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-neon-green rounded-md flex items-center justify-center">
              <span className="text-black font-bold text-sm">EG</span>
            </div>
            <span className="text-white font-semibold hidden sm:inline">
              Customer Portal
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    isActive
                      ? "text-neon-green"
                      : "text-gray-400 hover:text-white"
                  )}
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* User Menu Dropdown (Desktop) */}
          <div className="hidden md:block relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-900 hover:bg-gray-800 transition"
            >
              <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
                <User className="w-4 h-4 text-gray-400" />
              </div>
              <span className="text-sm text-white">
                {customer ? `${customer.first_name} ${customer.last_name}` : 'User'}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>

            {/* Dropdown Menu */}
            {userMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setUserMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-56 bg-gray-900 border border-gray-800 rounded-lg shadow-lg z-20">
                  <div className="p-3 border-b border-gray-800">
                    <p className="text-sm font-medium text-white">
                      {customer ? `${customer.first_name} ${customer.last_name}` : 'User'}
                    </p>
                    <p className="text-xs text-gray-400">{customer?.email}</p>
                  </div>
                  <div className="p-2">
                    <Link
                      href="/customer/profile"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </Link>
                    <Link
                      href="/customer/settings"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </Link>
                  </div>
                  <div className="p-2 border-t border-gray-800">
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-gray-800 rounded-md transition"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-800 py-4">
            <nav className="space-y-2">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md transition",
                      isActive
                        ? "bg-neon-green/10 text-neon-green"
                        : "text-gray-400 hover:bg-gray-900 hover:text-white"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-gray-800">
              <div className="px-3 py-2 mb-2">
                <p className="text-sm font-medium text-white">
                  {customer ? `${customer.first_name} ${customer.last_name}` : 'User'}
                </p>
                <p className="text-xs text-gray-400">{customer?.email}</p>
              </div>
              <Link
                href="/customer/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:bg-gray-900 hover:text-white rounded-md transition"
              >
                <User className="w-4 h-4" />
                Profile
              </Link>
              <Link
                href="/customer/settings"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:bg-gray-900 hover:text-white rounded-md transition"
              >
                <Settings className="w-4 h-4" />
                Settings
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-3 py-2 text-sm text-red-400 hover:bg-gray-900 rounded-md transition mt-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
