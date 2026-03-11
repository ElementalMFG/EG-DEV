'use client'

/**
 * Customer Info Form Component
 * PHASE5.2: Collect customer contact information during checkout
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'

export interface CustomerInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  companyName?: string
  createAccount: boolean
  password?: string
}

interface CustomerInfoFormProps {
  initialData?: Partial<CustomerInfo>
  onChange: (data: CustomerInfo) => void
  isLoggedIn?: boolean
}

export function CustomerInfoForm({ initialData, onChange, isLoggedIn = false }: CustomerInfoFormProps) {
  const [formData, setFormData] = useState<CustomerInfo>({
    firstName: initialData?.firstName || '',
    lastName: initialData?.lastName || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    companyName: initialData?.companyName || '',
    createAccount: initialData?.createAccount || false,
    password: initialData?.password || '',
  })

  const [errors, setErrors] = useState<Partial<Record<keyof CustomerInfo, string>>>({})

  const handleChange = (field: keyof CustomerInfo, value: string | boolean) => {
    const updated = { ...formData, [field]: value }
    setFormData(updated)
    onChange(updated)

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined })
    }
  }

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const validatePhone = (phone: string) => {
    const re = /^[\d\s\-\(\)]+$/
    return phone.length >= 10 && re.test(phone)
  }

  return (
    <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Contact Information</CardTitle>
        <CardDescription>
          {isLoggedIn
            ? 'Confirm your contact information'
            : 'Enter your contact details for order updates'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">
              First Name <span className="text-red-400">*</span>
            </Label>
            <Input
              id="firstName"
              value={formData.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              placeholder="John"
              className={errors.firstName ? 'border-red-500' : ''}
            />
            {errors.firstName && (
              <p className="text-xs text-red-400">{errors.firstName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">
              Last Name <span className="text-red-400">*</span>
            </Label>
            <Input
              id="lastName"
              value={formData.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              placeholder="Doe"
              className={errors.lastName ? 'border-red-500' : ''}
            />
            {errors.lastName && (
              <p className="text-xs text-red-400">{errors.lastName}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">
            Email Address <span className="text-red-400">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => {
              if (formData.email && !validateEmail(formData.email)) {
                setErrors({ ...errors, email: 'Please enter a valid email address' })
              }
            }}
            placeholder="john.doe@example.com"
            className={errors.email ? 'border-red-500' : ''}
          />
          {errors.email && (
            <p className="text-xs text-red-400">{errors.email}</p>
          )}
          <p className="text-xs text-muted-foreground">
            Order confirmation and tracking will be sent to this email
          </p>
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label htmlFor="phone">
            Phone Number <span className="text-red-400">*</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            onBlur={() => {
              if (formData.phone && !validatePhone(formData.phone)) {
                setErrors({ ...errors, phone: 'Please enter a valid phone number' })
              }
            }}
            placeholder="(555) 123-4567"
            className={errors.phone ? 'border-red-500' : ''}
          />
          {errors.phone && (
            <p className="text-xs text-red-400">{errors.phone}</p>
          )}
        </div>

        {/* Company Name (Optional) */}
        <div className="space-y-2">
          <Label htmlFor="companyName">Company Name (Optional)</Label>
          <Input
            id="companyName"
            value={formData.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            placeholder="Acme Productions"
          />
          <p className="text-xs text-muted-foreground">
            If ordering for a company or organization
          </p>
        </div>

        {/* Create Account (for guests only) */}
        {!isLoggedIn && (
          <div className="space-y-4 pt-4 border-t border-gray-800">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="createAccount"
                checked={formData.createAccount}
                onCheckedChange={(checked) => handleChange('createAccount', checked === true)}
              />
              <div className="space-y-1">
                <Label
                  htmlFor="createAccount"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Create an account for faster checkout next time
                </Label>
                <p className="text-xs text-muted-foreground">
                  Track orders, manage rentals, and save your information
                </p>
              </div>
            </div>

            {/* Password field (shown when create account is checked) */}
            {formData.createAccount && (
              <div className="space-y-2 pl-6">
                <Label htmlFor="password">
                  Password <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  placeholder="Min. 8 characters"
                  className={errors.password ? 'border-red-500' : ''}
                />
                {errors.password && (
                  <p className="text-xs text-red-400">{errors.password}</p>
                )}
                <p className="text-xs text-muted-foreground">
                  Must be at least 8 characters with letters and numbers
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
