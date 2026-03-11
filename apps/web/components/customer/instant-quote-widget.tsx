/**
 * Instant Quote Widget
 * Customer-facing AI-powered quote generation
 *
 * Features:
 * - 60-second AI quote promise
 * - Multi-step form with validation
 * - 3 package tiers (Budget, Recommended, Premium)
 * - Real-time AI processing
 * - Package comparison
 */

'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Loader2, Sparkles, Check, ArrowRight, Calendar, MapPin, Users, DollarSign } from 'lucide-react'
import { toast } from 'sonner'

const quoteFormSchema = z.object({
  eventType: z.enum(['corporate', 'wedding', 'concert', 'conference', 'festival', 'private_party', 'other']),
  eventDate: z.string().min(1, 'Event date is required'),
  venueName: z.string().min(2, 'Venue name is required'),
  venueCapacity: z.number().optional(),
  venueIndoor: z.boolean().default(true),
  venueHasStage: z.boolean().optional(),
  requirementsAudio: z.boolean().default(false),
  requirementsLighting: z.boolean().default(false),
  requirementsVideo: z.boolean().default(false),
  requirementsStaging: z.boolean().default(false),
  budget: z.number().optional(),
  specialRequests: z.string().optional(),
  contactName: z.string().min(2, 'Name is required'),
  contactEmail: z.string().email('Valid email is required'),
  contactPhone: z.string().optional(),
  contactCompany: z.string().optional()
})

type QuoteFormData = z.infer<typeof quoteFormSchema>

interface Package {
  name: string
  description: string
  equipment: Array<{
    category: string
    itemName: string
    quantity: number
    dailyRate: number
  }>
  subtotal: number
  discounts: Array<{
    type: string
    amount: number
    description: string
  }>
  deliveryFee: number
  setupFee: number
  total: number
  tier: 'budget' | 'recommended' | 'premium'
}

interface QuoteResult {
  quoteNumber: string
  status: string
  packages: Package[]
  validUntil: string
  aiRecommendations: string
}

export function InstantQuoteWidget() {
  const [step, setStep] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [quoteResult, setQuoteResult] = useState<QuoteResult | null>(null)
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null)

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      venueIndoor: true,
      requirementsAudio: false,
      requirementsLighting: false,
      requirementsVideo: false,
      requirementsStaging: false
    }
  })

  const eventType = watch('eventType')
  const requirements = {
    audio: watch('requirementsAudio'),
    lighting: watch('requirementsLighting'),
    video: watch('requirementsVideo'),
    staging: watch('requirementsStaging')
  }

  const hasRequirements = requirements.audio || requirements.lighting || requirements.video || requirements.staging

  const onSubmit = async (data: QuoteFormData) => {
    console.log('[Quote Widget] Form submitted with data:', data)
    setIsGenerating(true)

    try {
      console.log('[Quote Widget] Sending request to /api/ai/quote')

      const response = await fetch('/api/ai/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType: data.eventType,
          eventDate: data.eventDate,
          venue: {
            name: data.venueName,
            capacity: data.venueCapacity,
            indoor: data.venueIndoor,
            hasStage: data.venueHasStage
          },
          requirements: {
            audio: data.requirementsAudio,
            lighting: data.requirementsLighting,
            video: data.requirementsVideo,
            staging: data.requirementsStaging
          },
          budget: data.budget,
          specialRequests: data.specialRequests,
          contactInfo: {
            name: data.contactName,
            email: data.contactEmail,
            phone: data.contactPhone,
            company: data.contactCompany
          }
        })
      })

      console.log('[Quote Widget] Response status:', response.status)

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        console.error('[Quote Widget] API error:', errorData)
        throw new Error(errorData.details || errorData.error || 'Failed to generate quote')
      }

      const result = await response.json()
      console.log('[Quote Widget] Quote result:', result)

      if (result.success) {
        setQuoteResult(result.quote)
        setStep(4)
        toast.success('Quote generated successfully!', {
          description: `Quote #${result.quote.quoteNumber} is ready`
        })
      } else {
        throw new Error(result.error || 'Failed to generate quote')
      }

    } catch (error: any) {
      console.error('[Quote Widget] Error:', error)
      toast.error('Failed to generate quote', {
        description: error.message || 'Please try again'
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const nextStep = () => {
    if (step === 1 && !eventType) {
      toast.error('Please select an event type')
      return
    }
    if (step === 2 && !hasRequirements) {
      toast.error('Please select at least one equipment category')
      return
    }
    setStep(step + 1)
  }

  const prevStep = () => setStep(step - 1)

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 mb-4">
          <Sparkles className="h-6 w-6 text-neon-cyan" />
          <h2 className="text-3xl font-bold bg-gradient-neon bg-clip-text text-transparent">
            Get Your Instant AI Quote
          </h2>
        </div>
        <p className="text-muted-foreground">
          Powered by AI " Get 3 custom packages in 60 seconds
        </p>
      </div>

      {/* Progress Steps */}
      {step < 4 && (
        <div className="flex justify-between mb-8">
          {[
            { num: 1, label: 'Event Details' },
            { num: 2, label: 'Requirements' },
            { num: 3, label: 'Contact Info' }
          ].map((s) => (
            <div key={s.num} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                step >= s.num
                  ? 'border-neon-green bg-neon-green/20 text-neon-green'
                  : 'border-gray-600 text-gray-600'
              }`}>
                {step > s.num ? <Check className="h-5 w-5" /> : s.num}
              </div>
              <span className={`ml-2 text-sm ${step >= s.num ? 'text-foreground' : 'text-muted-foreground'}`}>
                {s.label}
              </span>
              {s.num < 3 && (
                <ArrowRight className="h-4 w-4 mx-4 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Step 1: Event Details */}
        {step === 1 && (
          <Card className="border-2 border-neon-cyan/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-neon-cyan" />
                Event Details
              </CardTitle>
              <CardDescription>Tell us about your event</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="eventType">Event Type *</Label>
                <Select onValueChange={(value) => setValue('eventType', value as any)}>
                  <SelectTrigger className="border-gray-700">
                    <SelectValue placeholder="Select event type" />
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
                {errors.eventType && <p className="text-sm text-red-500 mt-1">{errors.eventType.message}</p>}
              </div>

              <div>
                <Label htmlFor="eventDate">Event Date *</Label>
                <Input
                  id="eventDate"
                  type="date"
                  {...register('eventDate')}
                  className="border-gray-700"
                />
                {errors.eventDate && <p className="text-sm text-red-500 mt-1">{errors.eventDate.message}</p>}
              </div>

              <div>
                <Label htmlFor="venueName">Venue Name *</Label>
                <Input
                  id="venueName"
                  placeholder="Grand Ballroom, Outdoor Amphitheater, etc."
                  {...register('venueName')}
                  className="border-gray-700"
                />
                {errors.venueName && <p className="text-sm text-red-500 mt-1">{errors.venueName.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="venueCapacity">Expected Attendees</Label>
                  <Input
                    id="venueCapacity"
                    type="number"
                    placeholder="200"
                    {...register('venueCapacity', { valueAsNumber: true })}
                    className="border-gray-700"
                  />
                </div>
                <div>
                  <Label htmlFor="budget">Budget (Optional)</Label>
                  <Input
                    id="budget"
                    type="number"
                    placeholder="5000"
                    {...register('budget', { valueAsNumber: true })}
                    className="border-gray-700"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="venueIndoor"
                  checked={watch('venueIndoor')}
                  onCheckedChange={(checked) => setValue('venueIndoor', checked as boolean)}
                />
                <Label htmlFor="venueIndoor" className="cursor-pointer">
                  Indoor Venue
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="venueHasStage"
                  checked={watch('venueHasStage') || false}
                  onCheckedChange={(checked) => setValue('venueHasStage', checked as boolean)}
                />
                <Label htmlFor="venueHasStage" className="cursor-pointer">
                  Venue has existing stage
                </Label>
              </div>

              <Button type="button" onClick={nextStep} className="w-full bg-neon-green hover:bg-neon-green/80">
                Continue to Requirements
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Requirements */}
        {step === 2 && (
          <Card className="border-2 border-neon-purple/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-neon-purple" />
                Equipment Requirements
              </CardTitle>
              <CardDescription>What equipment do you need?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Card className={`cursor-pointer transition-all ${requirements.audio ? 'border-neon-cyan bg-neon-cyan/10' : 'border-gray-700'}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="requirementsAudio"
                        checked={requirements.audio}
                        onCheckedChange={(checked) => setValue('requirementsAudio', checked as boolean)}
                      />
                      <Label htmlFor="requirementsAudio" className="cursor-pointer font-semibold">
                        Audio System
                      </Label>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Speakers, microphones, mixers
                    </p>
                  </CardContent>
                </Card>

                <Card className={`cursor-pointer transition-all ${requirements.lighting ? 'border-neon-orange bg-neon-orange/10' : 'border-gray-700'}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="requirementsLighting"
                        checked={requirements.lighting}
                        onCheckedChange={(checked) => setValue('requirementsLighting', checked as boolean)}
                      />
                      <Label htmlFor="requirementsLighting" className="cursor-pointer font-semibold">
                        Lighting
                      </Label>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Stage lights, uplighting, effects
                    </p>
                  </CardContent>
                </Card>

                <Card className={`cursor-pointer transition-all ${requirements.video ? 'border-neon-purple bg-neon-purple/10' : 'border-gray-700'}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="requirementsVideo"
                        checked={requirements.video}
                        onCheckedChange={(checked) => setValue('requirementsVideo', checked as boolean)}
                      />
                      <Label htmlFor="requirementsVideo" className="cursor-pointer font-semibold">
                        Video/Display
                      </Label>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Projectors, screens, LED walls
                    </p>
                  </CardContent>
                </Card>

                <Card className={`cursor-pointer transition-all ${requirements.staging ? 'border-neon-green bg-neon-green/10' : 'border-gray-700'}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="requirementsStaging"
                        checked={requirements.staging}
                        onCheckedChange={(checked) => setValue('requirementsStaging', checked as boolean)}
                      />
                      <Label htmlFor="requirementsStaging" className="cursor-pointer font-semibold">
                        Staging
                      </Label>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Stage platforms, risers, backdrops
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Label htmlFor="specialRequests">Special Requests or Notes</Label>
                <Textarea
                  id="specialRequests"
                  placeholder="Any specific equipment, setup requirements, or special considerations..."
                  {...register('specialRequests')}
                  className="border-gray-700"
                  rows={4}
                />
              </div>

              <div className="flex gap-4">
                <Button type="button" onClick={prevStep} variant="outline" className="w-full">
                  Back
                </Button>
                <Button type="button" onClick={nextStep} className="w-full bg-neon-purple hover:bg-neon-purple/80" disabled={!hasRequirements}>
                  Continue to Contact
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Contact Info */}
        {step === 3 && (
          <Card className="border-2 border-neon-orange/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-neon-orange" />
                Contact Information
              </CardTitle>
              <CardDescription>How should we send your quote?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contactName">Name *</Label>
                  <Input
                    id="contactName"
                    placeholder="John Doe"
                    {...register('contactName')}
                    className="border-gray-700"
                  />
                  {errors.contactName && <p className="text-sm text-red-500 mt-1">{errors.contactName.message}</p>}
                </div>
                <div>
                  <Label htmlFor="contactCompany">Company (Optional)</Label>
                  <Input
                    id="contactCompany"
                    placeholder="Acme Corp"
                    {...register('contactCompany')}
                    className="border-gray-700"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="contactEmail">Email *</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  placeholder="john@example.com"
                  {...register('contactEmail')}
                  className="border-gray-700"
                />
                {errors.contactEmail && <p className="text-sm text-red-500 mt-1">{errors.contactEmail.message}</p>}
              </div>

              <div>
                <Label htmlFor="contactPhone">Phone (Optional)</Label>
                <Input
                  id="contactPhone"
                  type="tel"
                  placeholder="(555) 123-4567"
                  {...register('contactPhone')}
                  className="border-gray-700"
                />
              </div>

              <div className="flex gap-4">
                <Button type="button" onClick={prevStep} variant="outline" className="w-full">
                  Back
                </Button>
                <Button
                  type="submit"
                  className="w-full bg-neon-orange hover:bg-neon-orange/80"
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating Quote...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Get Instant Quote
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Quote Results */}
        {step === 4 && quoteResult && (
          <div className="space-y-6">
            <Card className="border-2 border-neon-green/30 bg-neon-green/5">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl text-neon-green">Your AI-Generated Quote</CardTitle>
                    <CardDescription>Quote #{quoteResult.quoteNumber}</CardDescription>
                  </div>
                  <Badge className="bg-neon-green/20 text-neon-green border-neon-green">
                    Valid until {new Date(quoteResult.validUntil).toLocaleDateString()}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{quoteResult.aiRecommendations}</p>
              </CardContent>
            </Card>

            {/* Package Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quoteResult.packages.map((pkg, idx) => (
                <Card
                  key={idx}
                  className={`cursor-pointer transition-all ${
                    selectedPackage === pkg.tier
                      ? 'border-2 border-neon-cyan bg-neon-cyan/10 scale-105'
                      : pkg.tier === 'recommended'
                      ? 'border-2 border-neon-green'
                      : 'border-gray-700'
                  }`}
                  onClick={() => setSelectedPackage(pkg.tier)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{pkg.name}</CardTitle>
                      {pkg.tier === 'recommended' && (
                        <Badge className="bg-neon-green/20 text-neon-green">Recommended</Badge>
                      )}
                    </div>
                    <CardDescription>{pkg.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {pkg.equipment.slice(0, 3).map((item, i) => (
                        <div key={i} className="text-sm">
                          <span className="text-muted-foreground">" {item.itemName}</span>
                          <span className="text-xs text-muted-foreground ml-1">(x{item.quantity})</span>
                        </div>
                      ))}
                      {pkg.equipment.length > 3 && (
                        <p className="text-xs text-muted-foreground">+ {pkg.equipment.length - 3} more items</p>
                      )}
                    </div>

                    <div className="space-y-1 pt-4 border-t border-gray-700">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal</span>
                        <span>${pkg.subtotal.toFixed(2)}</span>
                      </div>
                      {pkg.discounts.map((discount, i) => (
                        <div key={i} className="flex justify-between text-sm text-neon-green">
                          <span>{discount.description}</span>
                          <span>-${discount.amount.toFixed(2)}</span>
                        </div>
                      ))}
                      <div className="flex justify-between text-sm">
                        <span>Delivery</span>
                        <span>${pkg.deliveryFee.toFixed(2)}</span>
                      </div>
                      {pkg.setupFee > 0 && (
                        <div className="flex justify-between text-sm">
                          <span>Setup</span>
                          <span>${pkg.setupFee.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-700">
                        <span>Total</span>
                        <span className="text-neon-cyan">${pkg.total.toFixed(2)}</span>
                      </div>
                    </div>

                    <Button
                      className={`w-full ${
                        pkg.tier === 'recommended'
                          ? 'bg-neon-green hover:bg-neon-green/80'
                          : 'bg-neon-cyan hover:bg-neon-cyan/80'
                      }`}
                    >
                      Select Package
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-2 border-neon-purple/20">
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground mb-4">
                  Need help choosing? Our team is ready to assist you.
                </p>
                <Button variant="outline" className="border-neon-purple/30 hover:border-neon-purple/60">
                  Schedule Consultation
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </form>
    </div>
  )
}
