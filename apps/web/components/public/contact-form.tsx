'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Send,
  Sparkles,
  CheckCircle,
  Calendar,
  DollarSign,
  Users,
  MapPin,
  Mail,
  Phone,
  Building2
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface FormData {
  // Contact Info
  name: string
  email: string
  phone: string
  company?: string

  // Event Details
  inquiryType: 'event' | 'installation' | 'rental' | 'consultation' | 'other'
  eventType?: string
  eventDate?: string
  venue?: string
  guestCount?: string

  // Budget & Services
  budgetRange?: string
  servicesNeeded: string[]

  // Message
  message: string

  // Consent
  marketingConsent: boolean
}

const INQUIRY_TYPES = [
  { value: 'event', label: 'Event Production', icon: Calendar },
  { value: 'installation', label: 'Permanent Installation', icon: Building2 },
  { value: 'rental', label: 'Equipment Rental', icon: Users },
  { value: 'consultation', label: 'Free Consultation', icon: Sparkles },
  { value: 'other', label: 'Other Inquiry', icon: Mail }
]

const EVENT_TYPES = [
  'Wedding',
  'Corporate Event',
  'Conference',
  'Concert/Festival',
  'Theater Production',
  'Trade Show',
  'Private Party',
  'House of Worship',
  'School/University',
  'Other'
]

const BUDGET_RANGES = [
  'Under $5,000',
  '$5,000 - $10,000',
  '$10,000 - $25,000',
  '$25,000 - $50,000',
  '$50,000 - $100,000',
  '$100,000+',
  'Not Sure Yet'
]

const SERVICES = [
  'Audio/Sound',
  'Lighting',
  'Video/LED',
  'DJ Services',
  'Staging',
  'Truss/Rigging',
  'Live Streaming',
  'Installation',
  'Technical Support'
]

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: 'event',
    eventType: '',
    eventDate: '',
    venue: '',
    guestCount: '',
    budgetRange: '',
    servicesNeeded: [],
    message: '',
    marketingConsent: false
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call - In production this would:
    // 1. Send to lead qualification AI flow
    // 2. Route to appropriate team member
    // 3. Create lead record in Supabase
    // 4. Send confirmation email
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      servicesNeeded: prev.servicesNeeded.includes(service)
        ? prev.servicesNeeded.filter(s => s !== service)
        : [...prev.servicesNeeded, service]
    }))
  }

  if (isSubmitted) {
    return (
      <Card className="border-2 border-neon-green/30 bg-gradient-to-br from-neon-green/10 to-transparent">
        <CardContent className="p-12 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-neon-green/10 flex items-center justify-center mx-auto">
            <CheckCircle className="h-10 w-10 text-neon-green" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              We've received your inquiry and our team will review it shortly.
              You'll hear from us within 24 hours (usually much sooner).
            </p>
          </div>
          <div className="pt-6 border-t border-gray-800">
            <p className="text-sm text-muted-foreground mb-4">
              Need immediate assistance?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" size="sm">
                <Phone className="h-4 w-4 mr-2" />
                (555) 123-4567
              </Button>
              <Button variant="outline" size="sm">
                <Mail className="h-4 w-4 mr-2" />
                info@egsoundlighting.com
              </Button>
            </div>
          </div>
          <Button
            onClick={() => {
              setIsSubmitted(false)
              setFormData({
                name: '',
                email: '',
                phone: '',
                company: '',
                inquiryType: 'event',
                eventType: '',
                eventDate: '',
                venue: '',
                guestCount: '',
                budgetRange: '',
                servicesNeeded: [],
                message: '',
                marketingConsent: false
              })
            }}
            variant="ghost"
            size="sm"
          >
            Submit Another Inquiry
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-2 border-neon-cyan/30 bg-gradient-to-br from-neon-cyan/5 to-transparent">
      <CardContent className="p-6 lg:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* AI Routing Notice */}
          <div className="flex items-start gap-3 p-4 rounded-lg border border-neon-cyan/30 bg-neon-cyan/5">
            <Sparkles className="h-5 w-5 text-neon-cyan flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white mb-1">Smart Inquiry Routing</p>
              <p className="text-xs text-muted-foreground">
                Our AI system will analyze your inquiry and route it to the most qualified team member
                for your specific needs, ensuring you get the fastest, most relevant response.
              </p>
            </div>
          </div>

          {/* Inquiry Type Selection */}
          <div className="space-y-3">
            <Label>What can we help you with?</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {INQUIRY_TYPES.map((type) => {
                const Icon = type.icon
                const isSelected = formData.inquiryType === type.value

                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, inquiryType: type.value as any }))}
                    className={cn(
                      'p-4 rounded-lg border-2 transition-all duration-300 text-left',
                      isSelected
                        ? 'border-neon-cyan bg-neon-cyan/10'
                        : 'border-gray-800 hover:border-gray-700'
                    )}
                  >
                    <Icon className={cn('h-5 w-5 mb-2', isSelected ? 'text-neon-cyan' : 'text-muted-foreground')} />
                    <div className={cn('text-sm font-medium', isSelected ? 'text-neon-cyan' : 'text-white')}>
                      {type.label}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  required
                  placeholder="Your full name"
                />
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  required
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  required
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <Label htmlFor="company">Company/Organization (Optional)</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                  placeholder="Your company name"
                />
              </div>
            </div>
          </div>

          {/* Event Details (conditional) */}
          {formData.inquiryType === 'event' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Event Details</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="eventType">Event Type</Label>
                  <Select value={formData.eventType} onValueChange={(value) => setFormData(prev => ({ ...prev, eventType: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select event type" />
                    </SelectTrigger>
                    <SelectContent>
                      {EVENT_TYPES.map(type => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="eventDate">Event Date</Label>
                  <Input
                    id="eventDate"
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, eventDate: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="venue">Venue/Location</Label>
                  <Input
                    id="venue"
                    value={formData.venue}
                    onChange={(e) => setFormData(prev => ({ ...prev, venue: e.target.value }))}
                    placeholder="Venue name or city"
                  />
                </div>
                <div>
                  <Label htmlFor="guestCount">Expected Attendees</Label>
                  <Input
                    id="guestCount"
                    value={formData.guestCount}
                    onChange={(e) => setFormData(prev => ({ ...prev, guestCount: e.target.value }))}
                    placeholder="Approximate number"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Budget & Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Budget & Services</h3>
            <div>
              <Label htmlFor="budgetRange">Budget Range (Optional)</Label>
              <Select value={formData.budgetRange} onValueChange={(value) => setFormData(prev => ({ ...prev, budgetRange: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent>
                  {BUDGET_RANGES.map(range => (
                    <SelectItem key={range} value={range}>{range}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Services Needed (Select all that apply)</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                {SERVICES.map(service => (
                  <div key={service} className="flex items-center space-x-2">
                    <Checkbox
                      id={service}
                      checked={formData.servicesNeeded.includes(service)}
                      onCheckedChange={() => handleServiceToggle(service)}
                    />
                    <label
                      htmlFor={service}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {service}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message">Tell us about your project *</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              required
              rows={6}
              placeholder="Please describe your event or project, including any specific requirements, questions, or concerns..."
            />
            <p className="text-xs text-muted-foreground">
              The more details you provide, the better we can prepare for our conversation
            </p>
          </div>

          {/* Marketing Consent */}
          <div className="flex items-start space-x-2 p-4 rounded-lg border border-gray-800">
            <Checkbox
              id="marketing"
              checked={formData.marketingConsent}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, marketingConsent: checked as boolean }))}
            />
            <label
              htmlFor="marketing"
              className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
            >
              I'd like to receive helpful tips, industry insights, and occasional updates from EG Sound and Lighting.
              You can unsubscribe anytime.
            </label>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            size="lg"
            className="w-full bg-neon-cyan hover:bg-neon-cyan/90 text-black text-lg"
          >
            {isSubmitting ? (
              <>
                <Sparkles className="h-5 w-5 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Send className="h-5 w-5 mr-2" />
                Send Inquiry
              </>
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            By submitting this form, you agree to our privacy policy. We'll never share your information.
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
