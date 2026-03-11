'use client'

/**
 * Customer Tier Display Component
 * PHASE4.5: Shows customer tier, benefits, and progress to next tier
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Award, TrendingUp, Star, Crown, Sparkles, Check } from 'lucide-react'

export type TierLevel = 'basic' | 'pro' | 'premium'

export interface CustomerTier {
  currentTier: TierLevel
  lifetimeSpend: number
  nextTierThreshold?: number
  benefits: string[]
}

interface CustomerTierDisplayProps {
  tierData?: CustomerTier
}

const tierConfig = {
  basic: {
    name: 'Basic',
    icon: Star,
    color: 'text-gray-400',
    gradient: 'from-gray-400 to-gray-600',
    bgColor: 'bg-gray-400/10',
    borderColor: 'border-gray-400/30',
    threshold: 0,
    nextThreshold: 5000,
    benefits: [
      'Standard equipment rental rates',
      'Email support',
      'Online quote requests',
      'Basic equipment catalog access'
    ]
  },
  pro: {
    name: 'Pro',
    icon: Award,
    color: 'text-neon-cyan',
    gradient: 'from-neon-cyan to-neon-blue',
    bgColor: 'bg-neon-cyan/10',
    borderColor: 'border-neon-cyan/30',
    threshold: 5000,
    nextThreshold: 25000,
    benefits: [
      '10% discount on all rentals',
      'Priority support (4-hour response)',
      'Free delivery on orders $500+',
      'Early access to new equipment',
      'Extended rental periods',
      'Dedicated account manager'
    ]
  },
  premium: {
    name: 'Premium',
    icon: Crown,
    color: 'text-neon-green',
    gradient: 'from-neon-green to-neon-orange',
    bgColor: 'bg-neon-green/10',
    borderColor: 'border-neon-green/30',
    threshold: 25000,
    nextThreshold: null,
    benefits: [
      '20% discount on all rentals',
      '24/7 priority support',
      'Free delivery and setup on all orders',
      'Exclusive access to premium equipment',
      'Flexible payment terms (Net 30)',
      'Custom equipment packages',
      'Technical consultation included',
      'Free equipment training sessions'
    ]
  }
}

const mockTierData: CustomerTier = {
  currentTier: 'pro',
  lifetimeSpend: 12750.00,
  nextTierThreshold: 25000,
  benefits: tierConfig.pro.benefits
}

export function CustomerTierDisplay({ tierData = mockTierData }: CustomerTierDisplayProps) {
  const config = tierConfig[tierData.currentTier]
  const Icon = config.icon

  // Calculate progress to next tier
  const progressPercentage = tierData.nextTierThreshold
    ? ((tierData.lifetimeSpend - config.threshold) / (tierData.nextTierThreshold - config.threshold)) * 100
    : 100

  const remainingToNextTier = tierData.nextTierThreshold
    ? tierData.nextTierThreshold - tierData.lifetimeSpend
    : 0

  return (
    <Card className={`border-2 ${config.borderColor} ${config.bgColor} backdrop-blur-sm`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-lg ${config.bgColor} border ${config.borderColor}`}>
              <Icon className={`w-6 h-6 ${config.color}`} />
            </div>
            <div>
              <CardTitle className="flex items-center gap-2">
                <span className={`text-2xl bg-gradient-to-r ${config.gradient} bg-clip-text text-transparent`}>
                  {config.name} Member
                </span>
                <Sparkles className={`w-5 h-5 ${config.color}`} />
              </CardTitle>
              <CardDescription>
                Lifetime spend: ${tierData.lifetimeSpend.toLocaleString()}
              </CardDescription>
            </div>
          </div>

          <Badge className={`${config.bgColor} ${config.color} border ${config.borderColor}`}>
            Current Tier
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Progress to Next Tier */}
        {tierData.nextTierThreshold && (
          <div className="space-y-3 p-4 border border-gray-800 rounded-lg bg-black/20">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-neon-green" />
                Progress to {tierConfig[tierData.currentTier === 'basic' ? 'pro' : 'premium'].name}
              </span>
              <span className="text-muted-foreground">
                ${remainingToNextTier.toLocaleString()} remaining
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
            <div className="text-xs text-muted-foreground text-right">
              {progressPercentage.toFixed(0)}% complete
            </div>
          </div>
        )}

        {tierData.currentTier === 'premium' && (
          <div className="p-4 border border-neon-green/40 rounded-lg bg-neon-green/5">
            <div className="flex items-center gap-2 text-neon-green font-semibold mb-1">
              <Crown className="w-5 h-5" />
              Highest Tier Achieved!
            </div>
            <p className="text-sm text-muted-foreground">
              You're enjoying all the exclusive benefits of Premium membership.
            </p>
          </div>
        )}

        {/* Tier Benefits */}
        <div className="space-y-3">
          <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
            Your Benefits
          </h3>
          <div className="grid gap-2">
            {tierData.benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 border border-gray-800 rounded-lg bg-black/20 hover:bg-black/40 transition-colors"
              >
                <Check className={`w-5 h-5 ${config.color} flex-shrink-0 mt-0.5`} />
                <span className="text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Next Tier Preview */}
        {tierData.currentTier !== 'premium' && (
          <div className="space-y-3 p-4 border border-neon-orange/30 rounded-lg bg-neon-orange/5">
            <h3 className="font-semibold text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-neon-orange" />
              Unlock {tierData.currentTier === 'basic' ? 'Pro' : 'Premium'} Benefits
            </h3>
            <p className="text-sm text-muted-foreground">
              Spend ${remainingToNextTier.toLocaleString()} more to unlock:
            </p>
            <ul className="space-y-2 text-sm">
              {tierConfig[tierData.currentTier === 'basic' ? 'pro' : 'premium'].benefits
                .slice(0, 3)
                .map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2 text-neon-orange">
                    <Star className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              <li className="text-muted-foreground italic">...and more!</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
