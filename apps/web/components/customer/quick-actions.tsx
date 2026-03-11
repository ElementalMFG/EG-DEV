'use client'

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ShoppingCart,
  Package,
  Calendar,
  MessageCircle,
  FileText,
  CreditCard,
  Settings,
  HelpCircle,
  Zap,
  ArrowRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuickAction {
  id: string
  title: string
  description: string
  icon: any
  color: string
  bgColor: string
  borderColor: string
  href: string
  badge?: string
  badgeColor?: string
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'browse-equipment',
    title: 'Browse Equipment',
    description: 'View our complete inventory',
    icon: Package,
    color: 'text-neon-cyan',
    bgColor: 'bg-neon-cyan/10',
    borderColor: 'border-neon-cyan/30',
    href: '/equipment'
  },
  {
    id: 'new-rental',
    title: 'New Rental Quote',
    description: 'Get instant pricing for your event',
    icon: Calendar,
    color: 'text-neon-green',
    bgColor: 'bg-neon-green/10',
    borderColor: 'border-neon-green/30',
    href: '/quote',
    badge: 'Popular',
    badgeColor: 'bg-neon-green'
  },
  {
    id: 'track-order',
    title: 'Track Orders',
    description: 'Check status of your orders',
    icon: ShoppingCart,
    color: 'text-neon-purple',
    bgColor: 'bg-neon-purple/10',
    borderColor: 'border-neon-purple/30',
    href: '/customer/orders'
  },
  {
    id: 'contact-support',
    title: 'Contact Support',
    description: 'Get help with your rentals',
    icon: MessageCircle,
    color: 'text-neon-orange',
    bgColor: 'bg-neon-orange/10',
    borderColor: 'border-neon-orange/30',
    href: '/customer/support'
  },
  {
    id: 'manage-payments',
    title: 'Payment Methods',
    description: 'Manage cards and billing',
    icon: CreditCard,
    color: 'text-neon-pink',
    bgColor: 'bg-neon-pink/10',
    borderColor: 'border-neon-pink/30',
    href: '/customer/payment-methods'
  },
  {
    id: 'view-invoices',
    title: 'Invoices & Receipts',
    description: 'Download past invoices',
    icon: FileText,
    color: 'text-neon-cyan',
    bgColor: 'bg-neon-cyan/10',
    borderColor: 'border-neon-cyan/30',
    href: '/customer/invoices'
  },
  {
    id: 'account-settings',
    title: 'Account Settings',
    description: 'Update your profile',
    icon: Settings,
    color: 'text-gray-400',
    bgColor: 'bg-gray-400/10',
    borderColor: 'border-gray-400/30',
    href: '/customer/settings'
  },
  {
    id: 'help-center',
    title: 'Help Center',
    description: 'FAQs and resources',
    icon: HelpCircle,
    color: 'text-gray-400',
    bgColor: 'bg-gray-400/10',
    borderColor: 'border-gray-400/30',
    href: '/help'
  }
]

const FEATURED_ACTIONS: QuickAction[] = [
  {
    id: 'instant-quote',
    title: 'Get Instant Quote',
    description: 'AI-powered quote in under 60 seconds',
    icon: Zap,
    color: 'text-neon-green',
    bgColor: 'bg-neon-green/10',
    borderColor: 'border-neon-green/30',
    href: '/quote',
    badge: 'New',
    badgeColor: 'bg-neon-green'
  }
]

export function QuickActions() {
  return (
    <div className="space-y-6">
      {/* Featured Action */}
      <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent hover:border-neon-green/60 transition-all duration-300">
        <CardContent className="p-6">
          {FEATURED_ACTIONS.map((action) => {
            const Icon = action.icon
            return (
              <div key={action.id}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      'w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0',
                      action.bgColor
                    )}>
                      <Icon className={cn('h-6 w-6', action.color)} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-white">
                          {action.title}
                        </h3>
                        {action.badge && (
                          <Badge className={cn('text-xs', action.badgeColor, 'text-black')}>
                            {action.badge}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </div>
                <Link href={action.href}>
                  <Button className="w-full bg-neon-green hover:bg-neon-green/90 text-black font-semibold">
                    Get Started
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Quick Actions Grid */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon
            return (
              <Link key={action.id} href={action.href}>
                <Card
                  className={cn(
                    'border-2 transition-all duration-300 hover:shadow-lg cursor-pointer group',
                    action.borderColor,
                    'hover:border-opacity-100'
                  )}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0',
                        action.bgColor
                      )}>
                        <Icon className={cn('h-5 w-5', action.color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-semibold text-white">
                            {action.title}
                          </h4>
                          {action.badge && (
                            <Badge className={cn('text-xs', action.badgeColor, 'text-black')}>
                              {action.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {action.description}
                        </p>
                      </div>
                      <ArrowRight className={cn(
                        'h-4 w-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity',
                        action.color
                      )} />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Support Banner */}
      <Card className="border-2 border-neon-orange/30 bg-gradient-to-br from-neon-orange/10 to-transparent">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-neon-orange/10 flex items-center justify-center flex-shrink-0">
              <MessageCircle className="h-6 w-6 text-neon-orange" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-2">
                Need Help?
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Our team is available to assist with equipment selection, technical questions, or any issues with your rentals.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button variant="outline" size="sm" className="border-neon-orange/30 hover:border-neon-orange/60">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Live Chat
                </Button>
                <Button variant="outline" size="sm" className="border-neon-orange/30 hover:border-neon-orange/60">
                  Call (555) 123-4567
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
