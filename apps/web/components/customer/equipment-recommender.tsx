/**
 * Equipment Recommender
 * AI-powered equipment suggestions based on event requirements
 *
 * Features:
 * - Natural language input
 * - Smart equipment matching
 * - Confidence scores
 * - Alternative suggestions
 * - Real-time availability
 */

'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Loader2, Sparkles, ShoppingCart, TrendingUp, Package, DollarSign, Calendar } from 'lucide-react'
import { toast } from 'sonner'
import Image from 'next/image'

interface Recommendation {
  productId: string | null
  productName: string
  category: string
  confidence: number
  reasoning: string
  estimatedCost: number
  quantity: number
  alternatives: string[]
  actualPricing?: {
    daily: number
    weekly: number
    monthly: number
  }
  availability?: number
  image?: string
}

export function EquipmentRecommender() {
  const [requirements, setRequirements] = useState('')
  const [eventType, setEventType] = useState('')
  const [budget, setBudget] = useState('')
  const [attendees, setAttendees] = useState('')
  const [venue, setVenue] = useState('')

  const [isLoading, setIsLoading] = useState(false)
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [totalCost, setTotalCost] = useState(0)
  const [finalCost, setFinalCost] = useState(0)
  const [packageDiscount, setPackageDiscount] = useState(0)
  const [deliveryRecs, setDeliveryRecs] = useState('')
  const [setupRecs, setSetupRecs] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!requirements.trim()) {
      toast.error('Please describe your event requirements')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/ai/recommend-equipment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerProfile: {
            eventType: eventType || undefined,
            budget: budget ? parseFloat(budget) : undefined,
            attendeeCount: attendees ? parseInt(attendees) : undefined,
            venue: venue || undefined
          },
          requirements
        })
      })

      if (!response.ok) {
        throw new Error('Failed to get recommendations')
      }

      const result = await response.json()

      if (result.success) {
        setRecommendations(result.recommendations)
        setTotalCost(result.totalEstimatedCost)
        setFinalCost(result.finalCost)
        setPackageDiscount(result.packageDiscount || 0)
        setDeliveryRecs(result.deliveryRecommendations)
        setSetupRecs(result.setupRequirements)

        toast.success('Recommendations generated!', {
          description: `Found ${result.recommendations.length} equipment matches`
        })
      } else {
        throw new Error(result.error || 'Failed to generate recommendations')
      }

    } catch (error: any) {
      console.error('Recommendation error:', error)
      toast.error('Failed to get recommendations', {
        description: error.message || 'Please try again'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddToCart = (recommendation: Recommendation) => {
    // TODO: Implement cart functionality
    toast.success('Added to cart', {
      description: `${recommendation.productName} (x${recommendation.quantity})`
    })
  }

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'audio': return 'text-neon-cyan border-neon-cyan'
      case 'lighting': return 'text-neon-orange border-neon-orange'
      case 'video': return 'text-neon-purple border-neon-purple'
      case 'stage': return 'text-neon-green border-neon-green'
      default: return 'text-gray-400 border-gray-400'
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <Sparkles className="h-6 w-6 text-neon-purple" />
          <h2 className="text-3xl font-bold bg-gradient-neon bg-clip-text text-transparent">
            AI Equipment Recommender
          </h2>
        </div>
        <p className="text-muted-foreground">
          Describe your event and let AI suggest the perfect equipment
        </p>
      </div>

      {/* Input Form */}
      <Card className="border-2 border-neon-purple/20">
        <CardHeader>
          <CardTitle>Tell us about your event</CardTitle>
          <CardDescription>Be as specific as you want - our AI understands natural language</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="requirements">Event Requirements *</Label>
              <Textarea
                id="requirements"
                placeholder="Example: I need equipment for an outdoor wedding with 200 guests. We need a sound system for speeches and music, plus some uplighting for ambiance..."
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                className="border-gray-700 min-h-[120px]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="eventType">Event Type</Label>
                <Input
                  id="eventType"
                  placeholder="Wedding, Corporate, etc."
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="border-gray-700"
                />
              </div>
              <div>
                <Label htmlFor="attendees">Attendees</Label>
                <Input
                  id="attendees"
                  type="number"
                  placeholder="200"
                  value={attendees}
                  onChange={(e) => setAttendees(e.target.value)}
                  className="border-gray-700"
                />
              </div>
              <div>
                <Label htmlFor="budget">Budget</Label>
                <Input
                  id="budget"
                  type="number"
                  placeholder="5000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="border-gray-700"
                />
              </div>
              <div>
                <Label htmlFor="venue">Venue Type</Label>
                <Input
                  id="venue"
                  placeholder="Indoor, Outdoor, etc."
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  className="border-gray-700"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-neon-purple hover:bg-neon-purple/80"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing Requirements...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get AI Recommendations
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <>
          {/* Summary Card */}
          <Card className="border-2 border-neon-green/30 bg-neon-green/5">
            <CardHeader>
              <CardTitle className="text-neon-green">Package Summary</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <div className="text-sm text-muted-foreground">Total Items</div>
                <div className="text-2xl font-bold text-neon-cyan">{recommendations.length}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Estimated Cost</div>
                <div className="text-2xl font-bold">${totalCost.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Package Discount</div>
                <div className="text-2xl font-bold text-neon-green">{packageDiscount}%</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Final Price</div>
                <div className="text-2xl font-bold text-neon-purple">${finalCost.toFixed(2)}</div>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.map((rec, idx) => (
              <Card key={idx} className="border-2 border-gray-800 hover:border-neon-cyan/50 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={`${getCategoryColor(rec.category)}`}>
                          {rec.category}
                        </Badge>
                        <Badge variant="outline" className="text-neon-green border-neon-green">
                          {Math.round(rec.confidence * 100)}% Match
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{rec.productName}</CardTitle>
                      <CardDescription className="mt-2">{rec.reasoning}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Confidence Bar */}
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>AI Confidence</span>
                      <span className="text-neon-green">{Math.round(rec.confidence * 100)}%</span>
                    </div>
                    <Progress value={rec.confidence * 100} className="h-2" />
                  </div>

                  {/* Pricing */}
                  {rec.actualPricing && (
                    <div className="space-y-2 pt-4 border-t border-gray-700">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Daily Rate</span>
                        <span className="font-semibold">${rec.actualPricing.daily}/day</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Weekly Rate</span>
                        <span className="font-semibold">${rec.actualPricing.weekly}/week</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Quantity</span>
                        <span className="font-semibold">x{rec.quantity}</span>
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-gray-700">
                        <span className="font-semibold">Estimated Total</span>
                        <span className="text-lg font-bold text-neon-cyan">
                          ${rec.estimatedCost.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Availability */}
                  {rec.availability !== undefined && (
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-neon-green" />
                      <span className="text-sm text-neon-green">
                        {rec.availability} units available
                      </span>
                    </div>
                  )}

                  {/* Alternatives */}
                  {rec.alternatives && rec.alternatives.length > 0 && (
                    <div className="pt-4 border-t border-gray-700">
                      <div className="text-sm text-muted-foreground mb-2">Alternatives:</div>
                      <div className="flex flex-wrap gap-2">
                        {rec.alternatives.map((alt, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {alt}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-4">
                    <Button
                      onClick={() => handleAddToCart(rec)}
                      className="flex-1 bg-neon-cyan hover:bg-neon-cyan/80"
                      disabled={!rec.productId}
                    >
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Add to Cart
                    </Button>
                    <Button variant="outline" className="border-neon-purple/30">
                      Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Delivery & Setup Info */}
          {(deliveryRecs || setupRecs) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deliveryRecs && (
                <Card className="border-2 border-neon-orange/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <TrendingUp className="h-5 w-5 text-neon-orange" />
                      Delivery Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{deliveryRecs}</p>
                  </CardContent>
                </Card>
              )}
              {setupRecs && (
                <Card className="border-2 border-neon-purple/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Calendar className="h-5 w-5 text-neon-purple" />
                      Setup Requirements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{setupRecs}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* CTA */}
          <Card className="border-2 border-neon-green/20">
            <CardContent className="p-6 text-center">
              <p className="text-lg mb-4">Ready to book your equipment?</p>
              <div className="flex gap-4 justify-center">
                <Button className="bg-neon-green hover:bg-neon-green/80">
                  Book Now
                </Button>
                <Button variant="outline" className="border-neon-purple/30">
                  Save for Later
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
