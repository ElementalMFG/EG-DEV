'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  ShoppingCart,
  Package,
  Calendar,
  DollarSign,
  Award,
  TrendingUp,
  Loader2
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'

interface DashboardStats {
  totalOrders: number
  activeRentals: number
  totalSpent: number
  loyaltyPoints: number
  upcomingRentals: number
  customerTier: 'retail' | 'contractor' | 'dealer' | 'vip' | 'platinum'
}

const TIER_CONFIG = {
  retail: { label: 'Retail', color: 'gray', icon: '⭐' },
  contractor: { label: 'Contractor', color: 'neon-cyan', icon: '⭐⭐' },
  dealer: { label: 'Dealer', color: 'neon-purple', icon: '⭐⭐⭐' },
  vip: { label: 'VIP', color: 'neon-orange', icon: '⭐⭐⭐⭐' },
  platinum: { label: 'Platinum', color: 'neon-green', icon: '⭐⭐⭐⭐⭐' }
}

const DEFAULT_STATS: DashboardStats = {
  totalOrders: 0,
  activeRentals: 0,
  totalSpent: 0,
  loyaltyPoints: 0,
  upcomingRentals: 0,
  customerTier: 'retail'
}

export function DashboardOverview() {
  const [stats, setStats] = useState<DashboardStats>(DEFAULT_STATS)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/customers/stats')
      if (!response.ok) {
        if (response.status === 401) {
          // User not logged in, use defaults
          setStats(DEFAULT_STATS)
          return
        }
        throw new Error('Failed to fetch stats')
      }
      const data = await response.json()
      // Ensure all required fields have valid values
      setStats({
        totalOrders: data.totalOrders ?? 0,
        activeRentals: data.activeRentals ?? 0,
        totalSpent: data.totalSpent ?? 0,
        loyaltyPoints: data.loyaltyPoints ?? 0,
        upcomingRentals: data.upcomingRentals ?? 0,
        customerTier: data.customerTier || 'retail'
      })
    } catch (err) {
      console.error('Stats fetch error:', err)
      setError('Failed to load dashboard stats')
      setStats(DEFAULT_STATS)
    } finally {
      setLoading(false)
    }
  }

  const tierConfig = TIER_CONFIG[stats?.customerTier || 'retail'] || TIER_CONFIG.retail

  // Get Tailwind-safe classes based on tier
  const getTierClasses = () => {
    switch (stats.customerTier) {
      case 'vip':
        return {
          bg: 'bg-neon-purple',
          text: 'text-neon-purple',
          border: 'border-neon-purple/20 hover:border-neon-purple/60',
          bgLight: 'bg-neon-purple/10',
          borderOutline: 'border-neon-purple/30'
        }
      case 'premium':
        return {
          bg: 'bg-neon-orange',
          text: 'text-neon-orange',
          border: 'border-neon-orange/20 hover:border-neon-orange/60',
          bgLight: 'bg-neon-orange/10',
          borderOutline: 'border-neon-orange/30'
        }
      case 'pro':
        return {
          bg: 'bg-neon-blue',
          text: 'text-neon-blue',
          border: 'border-neon-blue/20 hover:border-neon-blue/60',
          bgLight: 'bg-neon-blue/10',
          borderOutline: 'border-neon-blue/30'
        }
      default:
        return {
          bg: 'bg-neon-green',
          text: 'text-neon-green',
          border: 'border-neon-green/20 hover:border-neon-green/60',
          bgLight: 'bg-neon-green/10',
          borderOutline: 'border-neon-green/30'
        }
    }
  }

  const tierClasses = getTierClasses()

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="h-12 w-12 animate-spin text-neon-cyan" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="border-2 border-neon-cyan/30 bg-gradient-to-br from-neon-cyan/10 to-transparent">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Welcome back! 👋
              </h2>
              <p className="text-muted-foreground">
                Here's what's happening with your account
              </p>
            </div>
            <Badge className={`${tierClasses.bg} text-black`}>
              {tierConfig.icon} {tierConfig.label}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Total Orders */}
        <Card className="border-2 border-neon-purple/20 hover:border-neon-purple/60 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-neon-purple/10 flex items-center justify-center">
                <ShoppingCart className="h-6 w-6 text-neon-purple" />
              </div>
              <Badge variant="outline" className="text-neon-purple border-neon-purple/30">
                All Time
              </Badge>
            </div>
            <div>
              <div className="text-3xl font-bold text-neon-purple mb-1">
                {stats.totalOrders}
              </div>
              <div className="text-sm text-muted-foreground">Total Orders</div>
            </div>
          </CardContent>
        </Card>

        {/* Active Rentals */}
        <Card className="border-2 border-neon-green/20 hover:border-neon-green/60 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-neon-green/10 flex items-center justify-center">
                <Package className="h-6 w-6 text-neon-green" />
              </div>
              <Badge variant="outline" className="text-neon-green border-neon-green/30">
                Active
              </Badge>
            </div>
            <div>
              <div className="text-3xl font-bold text-neon-green mb-1">
                {stats.activeRentals}
              </div>
              <div className="text-sm text-muted-foreground">Active Rentals</div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Rentals */}
        <Card className="border-2 border-neon-orange/20 hover:border-neon-orange/60 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-neon-orange/10 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-neon-orange" />
              </div>
              <Badge variant="outline" className="text-neon-orange border-neon-orange/30">
                Upcoming
              </Badge>
            </div>
            <div>
              <div className="text-3xl font-bold text-neon-orange mb-1">
                {stats.upcomingRentals}
              </div>
              <div className="text-sm text-muted-foreground">Upcoming Rentals</div>
            </div>
          </CardContent>
        </Card>

        {/* Total Spent */}
        <Card className="border-2 border-neon-cyan/20 hover:border-neon-cyan/60 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-neon-cyan/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-neon-cyan" />
              </div>
              <Badge variant="outline" className="text-neon-cyan border-neon-cyan/30">
                Lifetime
              </Badge>
            </div>
            <div>
              <div className="text-3xl font-bold text-neon-cyan mb-1">
                ${(stats.totalSpent || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="text-sm text-muted-foreground">Total Spent</div>
            </div>
          </CardContent>
        </Card>

        {/* Loyalty Points */}
        <Card className="border-2 border-neon-pink/20 hover:border-neon-pink/60 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-neon-pink/10 flex items-center justify-center">
                <Award className="h-6 w-6 text-neon-pink" />
              </div>
              <Badge variant="outline" className="text-neon-pink border-neon-pink/30">
                Points
              </Badge>
            </div>
            <div>
              <div className="text-3xl font-bold text-neon-pink mb-1">
                {(stats.loyaltyPoints || 0).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Loyalty Points</div>
            </div>
          </CardContent>
        </Card>

        {/* Account Status */}
        <Card className={cn('border-2 transition-all duration-300', tierClasses.border)}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={cn('w-12 h-12 rounded-full flex items-center justify-center', tierClasses.bgLight)}>
                <TrendingUp className={cn('h-6 w-6', tierClasses.text)} />
              </div>
              <Badge variant="outline" className={cn(tierClasses.text, tierClasses.borderOutline)}>
                Tier
              </Badge>
            </div>
            <div>
              <div className={cn('text-3xl font-bold mb-1', tierClasses.text)}>
                {tierConfig.icon}
              </div>
              <div className="text-sm text-muted-foreground">{tierConfig.label} Customer</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tier Benefits */}
      <Card className="border-2 border-gray-800">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">Your {tierConfig.label} Benefits</h3>
            <Badge className={`bg-${tierConfig.color} text-black`}>
              {tierConfig.label}
            </Badge>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {stats.customerTier === 'contractor' && (
              <>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-neon-cyan">✓</span>
                  <span className="text-muted-foreground">10% discount on all rentals</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-neon-cyan">✓</span>
                  <span className="text-muted-foreground">Priority equipment reservations</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-neon-cyan">✓</span>
                  <span className="text-muted-foreground">Extended rental periods available</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-neon-cyan">✓</span>
                  <span className="text-muted-foreground">Net 30 payment terms</span>
                </div>
              </>
            )}
            {stats.customerTier === 'retail' && (
              <>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-gray-400">✓</span>
                  <span className="text-muted-foreground">Standard rental rates</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-gray-400">✓</span>
                  <span className="text-muted-foreground">Equipment availability guarantee</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-gray-400">✓</span>
                  <span className="text-muted-foreground">Earn loyalty points</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-gray-400">✓</span>
                  <span className="text-muted-foreground">Professional support</span>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
