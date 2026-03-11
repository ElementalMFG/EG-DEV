'use client'

/**
 * Equipment Recommendation Widget
 *
 * Customer-facing AI-powered equipment recommendation system
 * Implements rentalConflictFlow from Crytical-Agentic-dev-info.md
 *
 * Features:
 * - Event details form (type, size, attendees, budget)
 * - AI-powered recommendations with justifications
 * - Real-time availability checking
 * - Package recommendations
 * - Add-on suggestions
 * - Estimated pricing
 * - Add to cart functionality
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Sparkles,
  Calendar,
  Users,
  DollarSign,
  Package,
  ShoppingCart,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Zap,
  Plus,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'

interface EquipmentRecommendation {
  equipmentId: string
  name: string
  category: string
  quantity: number
  unitPrice: number
  totalPrice: number
  justification: string
  alternatives?: Array<{
    id: string
    name: string
    price: number
  }>
}

interface RecommendationResult {
  workflowId: string
  recommendations: EquipmentRecommendation[]
  estimatedCost: {
    subtotal: number
    tax: number
    delivery: number
    total: number
  }
  availabilityStatus: 'available' | 'partial' | 'unavailable'
  confidenceScore: number
  requiresHumanApproval: boolean
  reasoning: string
  suggestedAddons: Array<{
    id: string
    name: string
    price: number
    benefit: string
  }>
}

interface Props {
  onRecommendationReceived?: (result: RecommendationResult) => void
  className?: string
}

export function EquipmentRecommendationWidget({ onRecommendationReceived, className }: Props) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<RecommendationResult | null>(null)

  const [formData, setFormData] = useState({
    eventType: '',
    venueSize: '',
    attendees: '',
    budget: '',
    requirements: '',
    specialNeeds: '',
    eventDate: '',
    duration: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/ai/equipment-recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType: formData.eventType,
          venueSize: formData.venueSize,
          attendees: parseInt(formData.attendees),
          budget: formData.budget ? parseFloat(formData.budget) : undefined,
          requirements: formData.requirements.split(',').map(r => r.trim()).filter(Boolean),
          specialNeeds: formData.specialNeeds || undefined,
          eventDate: formData.eventDate,
          duration: parseInt(formData.duration),
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get recommendations')
      }

      const data = await response.json()
      setResult(data.recommendation)

      toast.success('Recommendations generated', {
        description: `${data.recommendation.recommendations.length} items recommended`,
      })

      if (onRecommendationReceived) {
        onRecommendationReceived(data.recommendation)
      }

    } catch (error) {
      console.error('Recommendation error:', error)
      toast.error('Failed to get recommendations', {
        description: 'Please try again or contact us directly',
      })
    } finally {
      setLoading(false)
    }
  }

  const getAvailabilityBadge = (status: string) => {
    const variants: Record<string, { variant: any, icon: any, color: string, label: string }> = {
      available: { variant: 'default', icon: CheckCircle2, color: 'text-green-500', label: 'Available' },
      partial: { variant: 'secondary', icon: AlertCircle, color: 'text-yellow-500', label: 'Partially Available' },
      unavailable: { variant: 'destructive', icon: AlertCircle, color: 'text-red-500', label: 'Unavailable' },
    }

    const config = variants[status] || variants.available
    const Icon = config.icon

    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className={`h-3 w-3 ${config.color}`} />
        {config.label}
      </Badge>
    )
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Equipment Recommendations
        </CardTitle>
        <CardDescription>
          Get personalized equipment recommendations for your event
        </CardDescription>
      </CardHeader>

      <CardContent>
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Event Type & Venue */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eventType">Event Type *</Label>
                  <Select
                    value={formData.eventType}
                    onValueChange={(value) => setFormData({ ...formData, eventType: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="corporate">Corporate Event</SelectItem>
                      <SelectItem value="wedding">Wedding</SelectItem>
                      <SelectItem value="concert">Concert</SelectItem>
                      <SelectItem value="conference">Conference</SelectItem>
                      <SelectItem value="festival">Festival</SelectItem>
                      <SelectItem value="private_party">Private Party</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="venueSize">Venue Size *</Label>
                  <Select
                    value={formData.venueSize}
                    onValueChange={(value) => setFormData({ ...formData, venueSize: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small (1-50 people)</SelectItem>
                      <SelectItem value="medium">Medium (51-200 people)</SelectItem>
                      <SelectItem value="large">Large (201-1000 people)</SelectItem>
                      <SelectItem value="outdoor">Outdoor Event</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Attendees & Duration */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="attendees">Expected Attendees *</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="attendees"
                      type="number"
                      className="pl-9"
                      placeholder="100"
                      value={formData.attendees}
                      onChange={(e) => setFormData({ ...formData, attendees: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (hours) *</Label>
                  <Input
                    id="duration"
                    type="number"
                    placeholder="4"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Event Date & Budget */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eventDate">Event Date *</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="eventDate"
                      type="date"
                      className="pl-9"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">
                    Budget (optional)
                    <span className="text-xs text-muted-foreground ml-2">USD</span>
                  </Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="budget"
                      type="number"
                      className="pl-9"
                      placeholder="5000"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <Label htmlFor="requirements">
                  Equipment Needs *
                  <span className="text-xs text-muted-foreground ml-2">(comma-separated)</span>
                </Label>
                <Input
                  id="requirements"
                  placeholder="e.g., sound system, stage lighting, microphones"
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  required
                />
              </div>

              {/* Special Needs */}
              <div className="space-y-2">
                <Label htmlFor="specialNeeds">Special Requirements (optional)</Label>
                <Textarea
                  id="specialNeeds"
                  rows={3}
                  placeholder="Any specific requirements or concerns..."
                  value={formData.specialNeeds}
                  onChange={(e) => setFormData({ ...formData, specialNeeds: e.target.value })}
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Sparkles className="mr-2 h-4 w-4 animate-pulse" />
                    Getting Recommendations...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Get AI Recommendations
                  </>
                )}
              </Button>
            </motion.form>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Availability & Confidence */}
              <div className="flex items-center justify-between">
                {getAvailabilityBadge(result.availabilityStatus)}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="h-4 w-4" />
                  {(result.confidenceScore * 100).toFixed(0)}% confidence
                </div>
              </div>

              {/* Recommendations */}
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Recommended Equipment ({result.recommendations.length} items)
                </h3>

                <div className="space-y-3">
                  {result.recommendations.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="rounded-lg border p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">{item.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">${item.totalPrice.toFixed(2)}</p>
                          <p className="text-xs text-muted-foreground">
                            {item.quantity} × ${item.unitPrice.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground">{item.justification}</p>

                      {item.alternatives && item.alternatives.length > 0 && (
                        <div className="pt-2 border-t">
                          <p className="text-xs font-medium mb-1">Alternatives:</p>
                          <div className="flex flex-wrap gap-1">
                            {item.alternatives.map((alt, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {alt.name} (${alt.price})
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      <Button size="sm" variant="outline" className="w-full">
                        <ShoppingCart className="mr-2 h-3 w-3" />
                        Add to Cart
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Suggested Add-ons */}
              {result.suggestedAddons && result.suggestedAddons.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Suggested Add-ons
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    {result.suggestedAddons.map((addon, index) => (
                      <Card key={index} className="p-3">
                        <div className="flex items-start justify-between mb-2">
                          <p className="text-sm font-medium">{addon.name}</p>
                          <Badge variant="outline" className="text-xs">
                            ${addon.price}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{addon.benefit}</p>
                        <Button size="sm" variant="ghost" className="w-full">
                          <Plus className="mr-1 h-3 w-3" />
                          Add
                        </Button>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              <Separator />

              {/* Pricing Summary */}
              <div className="space-y-3">
                <h3 className="font-semibold">Estimated Cost</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${result.estimatedCost.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span>${result.estimatedCost.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Delivery</span>
                    <span>${result.estimatedCost.delivery.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between text-base font-bold">
                    <span>Total</span>
                    <span>${result.estimatedCost.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setResult(null)}>
                  Start Over
                </Button>
                <Button className="flex-1">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add All to Cart
                </Button>
              </div>

              {result.requiresHumanApproval && (
                <p className="text-xs text-center text-muted-foreground">
                  A specialist will review this quote and contact you shortly
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}

export default EquipmentRecommendationWidget
