'use client'

/**
 * Quote Request Form Component
 * PHASE4.4: Allows customers to request quotes for equipment, events, and custom services
 */

import { useState } from 'react'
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, Send } from 'lucide-react'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'

interface QuoteRequestFormProps {
  onSubmit?: (data: QuoteRequestData) => void
}

export interface QuoteRequestData {
  type: 'equipment_rental' | 'event_production' | 'custom'
  startDate: Date | undefined
  endDate: Date | undefined
  equipment: string
  eventDetails: string
  budgetRange: string
  additionalNotes: string
  contactName: string
  contactEmail: string
  contactPhone: string
}

export function QuoteRequestForm({ onSubmit }: QuoteRequestFormProps) {
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [type, setType] = useState<string>('equipment_rental')
  const [equipment, setEquipment] = useState('')
  const [eventDetails, setEventDetails] = useState('')
  const [budgetRange, setBudgetRange] = useState('')
  const [additionalNotes, setAdditionalNotes] = useState('')
  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const data: QuoteRequestData = {
      type: type as QuoteRequestData['type'],
      startDate,
      endDate,
      equipment,
      eventDetails,
      budgetRange,
      additionalNotes,
      contactName,
      contactEmail,
      contactPhone,
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (onSubmit) {
      onSubmit(data)
    }

    // Reset form
    setEquipment('')
    setEventDetails('')
    setBudgetRange('')
    setAdditionalNotes('')
    setStartDate(undefined)
    setEndDate(undefined)
    setIsSubmitting(false)

    alert('Quote request submitted successfully! We\'ll get back to you within 24 hours.')
  }

  return (
    <Card className="border-neon-green/20 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-2xl bg-gradient-neon bg-clip-text text-transparent">
          Request a Quote
        </CardTitle>
        <CardDescription>
          Fill out the form below and we'll provide a detailed quote within 24 hours
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Quote Type */}
          <div className="space-y-2">
            <Label htmlFor="type">Quote Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="type">
                <SelectValue placeholder="Select quote type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="equipment_rental">Equipment Rental</SelectItem>
                <SelectItem value="event_production">Event Production</SelectItem>
                <SelectItem value="custom">Custom Solution</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Start Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !startDate && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(startDate, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>End Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !endDate && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {endDate ? format(endDate, 'PPP') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    initialFocus
                    disabled={(date) => startDate ? date < startDate : false}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Equipment/Services Needed */}
          <div className="space-y-2">
            <Label htmlFor="equipment">Equipment/Services Needed</Label>
            <Textarea
              id="equipment"
              placeholder="e.g., 2x Yamaha QL5 Mixers, 12x Shure SM58 Microphones, Line Array System..."
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              rows={3}
              required
            />
          </div>

          {/* Event Details */}
          {(type === 'event_production' || type === 'custom') && (
            <div className="space-y-2">
              <Label htmlFor="eventDetails">Event Details</Label>
              <Textarea
                id="eventDetails"
                placeholder="Describe your event, venue size, expected attendance, etc..."
                value={eventDetails}
                onChange={(e) => setEventDetails(e.target.value)}
                rows={4}
              />
            </div>
          )}

          {/* Budget Range */}
          <div className="space-y-2">
            <Label htmlFor="budget">Budget Range (Optional)</Label>
            <Select value={budgetRange} onValueChange={setBudgetRange}>
              <SelectTrigger id="budget">
                <SelectValue placeholder="Select budget range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="under_1000">Under $1,000</SelectItem>
                <SelectItem value="1000_5000">$1,000 - $5,000</SelectItem>
                <SelectItem value="5000_10000">$5,000 - $10,000</SelectItem>
                <SelectItem value="10000_25000">$10,000 - $25,000</SelectItem>
                <SelectItem value="over_25000">Over $25,000</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Contact Information */}
          <div className="space-y-4 p-4 border border-gray-800 rounded-lg">
            <h3 className="text-sm font-semibold text-neon-cyan">Contact Information</h3>

            <div className="space-y-2">
              <Label htmlFor="contactName">Full Name</Label>
              <Input
                id="contactName"
                placeholder="John Doe"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contactEmail">Email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  placeholder="john@example.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactPhone">Phone</Label>
                <Input
                  id="contactPhone"
                  type="tel"
                  placeholder="(555) 123-4567"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              placeholder="Any other details we should know..."
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-gradient-neon text-black font-bold hover:scale-105 transition-transform"
            disabled={isSubmitting}
          >
            <Send className="w-4 h-4 mr-2" />
            {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
