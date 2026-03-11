'use client'

/**
 * Shipping/Delivery Form Component
 * PHASE5.2: Shipping address and delivery options for checkout
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Truck, Package, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export interface ShippingInfo {
  deliveryMethod: 'delivery' | 'pickup'
  address?: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  pickupLocation?: string
  pickupTime?: string
  shippingMethod?: 'standard' | 'express' | 'overnight'
}

interface ShippingFormProps {
  initialData?: Partial<ShippingInfo>
  onChange: (data: ShippingInfo) => void
  hasSales: boolean
  hasRentals: boolean
}

const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
]

const PICKUP_LOCATIONS = [
  { id: 'main', name: 'Main Warehouse', address: '123 Audio Ave, Sound City, CA 90210' },
  { id: 'north', name: 'North Branch', address: '456 Stage St, Event Town, CA 90211' },
  { id: 'south', name: 'South Location', address: '789 Light Ln, Show City, CA 90212' },
]

export function ShippingForm({ initialData, onChange, hasSales, hasRentals }: ShippingFormProps) {
  const [formData, setFormData] = useState<ShippingInfo>({
    deliveryMethod: initialData?.deliveryMethod || (hasRentals ? 'delivery' : 'delivery'),
    address: initialData?.address || {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'US',
    },
    pickupLocation: initialData?.pickupLocation || '',
    pickupTime: initialData?.pickupTime || '',
    shippingMethod: initialData?.shippingMethod || 'standard',
  })

  const handleChange = (updates: Partial<ShippingInfo>) => {
    const updated = { ...formData, ...updates }
    setFormData(updated)
    onChange(updated)
  }

  const handleAddressChange = (field: string, value: string) => {
    const updated = {
      ...formData,
      address: { ...formData.address!, [field]: value },
    }
    setFormData(updated)
    onChange(updated)
  }

  return (
    <div className="space-y-6">
      {/* Delivery Method Selection */}
      <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Delivery Method</CardTitle>
          <CardDescription>
            {hasSales && hasRentals
              ? 'Choose how to receive your order and rental equipment'
              : hasSales
              ? 'Choose how to receive your order'
              : 'Choose how to receive your rental equipment'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={formData.deliveryMethod}
            onValueChange={(value: 'delivery' | 'pickup') => handleChange({ deliveryMethod: value })}
          >
            <div className="flex items-start space-x-3 p-4 border border-gray-800 rounded-lg hover:border-neon-cyan/50 transition-colors">
              <RadioGroupItem value="delivery" id="delivery" className="mt-1" />
              <div className="flex-1">
                <Label htmlFor="delivery" className="flex items-center gap-2 text-base font-semibold cursor-pointer">
                  <Truck className="w-5 h-5 text-neon-cyan" />
                  Delivery
                  {hasRentals && (
                    <Badge variant="outline" className="text-xs">Recommended for rentals</Badge>
                  )}
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  We'll deliver to your specified address
                  {hasRentals && ' and pick up rental equipment when done'}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-4 border border-gray-800 rounded-lg hover:border-neon-green/50 transition-colors">
              <RadioGroupItem value="pickup" id="pickup" className="mt-1" />
              <div className="flex-1">
                <Label htmlFor="pickup" className="flex items-center gap-2 text-base font-semibold cursor-pointer">
                  <Package className="w-5 h-5 text-neon-green" />
                  Pickup
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Pick up from one of our locations
                  {hasRentals && ' and return rental equipment there'}
                </p>
              </div>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Delivery Address (shown when delivery is selected) */}
      {formData.deliveryMethod === 'delivery' && (
        <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Delivery Address</CardTitle>
            <CardDescription>Where should we deliver your items?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Street Address */}
            <div className="space-y-2">
              <Label htmlFor="street">
                Street Address <span className="text-red-400">*</span>
              </Label>
              <Input
                id="street"
                value={formData.address?.street || ''}
                onChange={(e) => handleAddressChange('street', e.target.value)}
                placeholder="123 Main Street"
              />
            </div>

            {/* City, State, ZIP */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">
                  City <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="city"
                  value={formData.address?.city || ''}
                  onChange={(e) => handleAddressChange('city', e.target.value)}
                  placeholder="Los Angeles"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">
                  State <span className="text-red-400">*</span>
                </Label>
                <Select
                  value={formData.address?.state || ''}
                  onValueChange={(value) => handleAddressChange('state', value)}
                >
                  <SelectTrigger id="state">
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    {US_STATES.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="zipCode">
                  ZIP Code <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="zipCode"
                  value={formData.address?.zipCode || ''}
                  onChange={(e) => handleAddressChange('zipCode', e.target.value)}
                  placeholder="90210"
                  maxLength={5}
                />
              </div>
            </div>

            {/* Shipping Method (for sales only) */}
            {hasSales && (
              <>
                <Separator className="bg-gray-800" />
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Shipping Speed</Label>
                  <RadioGroup
                    value={formData.shippingMethod}
                    onValueChange={(value: 'standard' | 'express' | 'overnight') =>
                      handleChange({ shippingMethod: value })
                    }
                  >
                    <div className="flex items-center justify-between p-3 border border-gray-800 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="standard" id="standard" />
                        <Label htmlFor="standard" className="cursor-pointer">
                          <div className="font-medium">Standard Shipping</div>
                          <div className="text-sm text-muted-foreground">5-7 business days</div>
                        </Label>
                      </div>
                      <div className="text-sm font-semibold text-neon-green">Free</div>
                    </div>

                    <div className="flex items-center justify-between p-3 border border-gray-800 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="express" id="express" />
                        <Label htmlFor="express" className="cursor-pointer">
                          <div className="font-medium">Express Shipping</div>
                          <div className="text-sm text-muted-foreground">2-3 business days</div>
                        </Label>
                      </div>
                      <div className="text-sm font-semibold">$29.99</div>
                    </div>

                    <div className="flex items-center justify-between p-3 border border-gray-800 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="overnight" id="overnight" />
                        <Label htmlFor="overnight" className="cursor-pointer">
                          <div className="font-medium">Overnight Shipping</div>
                          <div className="text-sm text-muted-foreground">Next business day</div>
                        </Label>
                      </div>
                      <div className="text-sm font-semibold">$59.99</div>
                    </div>
                  </RadioGroup>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Pickup Location (shown when pickup is selected) */}
      {formData.deliveryMethod === 'pickup' && (
        <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Pickup Location</CardTitle>
            <CardDescription>Select a location to pick up your items</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup
              value={formData.pickupLocation}
              onValueChange={(value) => handleChange({ pickupLocation: value })}
            >
              {PICKUP_LOCATIONS.map((location) => (
                <div
                  key={location.id}
                  className="flex items-start space-x-3 p-4 border border-gray-800 rounded-lg hover:border-neon-green/50 transition-colors"
                >
                  <RadioGroupItem value={location.id} id={location.id} className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor={location.id} className="flex items-center gap-2 font-semibold cursor-pointer">
                      <MapPin className="w-4 h-4 text-neon-green" />
                      {location.name}
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">{location.address}</p>
                  </div>
                </div>
              ))}
            </RadioGroup>

            {/* Pickup Time Selection */}
            {formData.pickupLocation && (
              <>
                <Separator className="bg-gray-800" />
                <div className="space-y-2">
                  <Label htmlFor="pickupTime">
                    Preferred Pickup Time <span className="text-red-400">*</span>
                  </Label>
                  <Select
                    value={formData.pickupTime}
                    onValueChange={(value) => handleChange({ pickupTime: value })}
                  >
                    <SelectTrigger id="pickupTime">
                      <SelectValue placeholder="Select a time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9-11">9:00 AM - 11:00 AM</SelectItem>
                      <SelectItem value="11-1">11:00 AM - 1:00 PM</SelectItem>
                      <SelectItem value="1-3">1:00 PM - 3:00 PM</SelectItem>
                      <SelectItem value="3-5">3:00 PM - 5:00 PM</SelectItem>
                      <SelectItem value="5-7">5:00 PM - 7:00 PM</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    We'll have your items ready during this time window
                  </p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
