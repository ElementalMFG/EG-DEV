/**
 * Rental Date Picker Component
 * Select rental start and end dates with availability checking
 */

'use client'

import { useState } from 'react'
import { DayPicker, DateRange } from 'react-day-picker'
import 'react-day-picker/dist/style.css'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, AlertCircle } from 'lucide-react'
import { format, differenceInDays, addDays } from 'date-fns'
import { cn } from '@/lib/utils'

interface RentalDatePickerProps {
  equipmentId: string
  dailyRate: number
  weeklyRate?: number
  disabledDates?: Date[]
  onDatesSelected?: (startDate: Date, endDate: Date, totalCost: number, days: number) => void
  minRentalDays?: number
  maxRentalDays?: number
  className?: string
}

export function RentalDatePicker({
  equipmentId,
  dailyRate,
  weeklyRate,
  disabledDates = [],
  onDatesSelected,
  minRentalDays = 1,
  maxRentalDays = 90,
  className,
}: RentalDatePickerProps) {
  const [dateRange, setDateRange] = useState<DateRange | undefined>()
  const [error, setError] = useState<string | null>(null)

  const handleDateSelect = (range: DateRange | undefined) => {
    setDateRange(range)
    setError(null)

    if (range?.from && range?.to) {
      const days = differenceInDays(range.to, range.from) + 1

      // Validate rental duration
      if (days < minRentalDays) {
        setError(`Minimum rental period is ${minRentalDays} day${minRentalDays > 1 ? 's' : ''}`)
        return
      }

      if (days > maxRentalDays) {
        setError(`Maximum rental period is ${maxRentalDays} days`)
        return
      }

      // Calculate total cost
      const totalCost = calculateRentalCost(days, dailyRate, weeklyRate)

      if (onDatesSelected) {
        onDatesSelected(range.from, range.to, totalCost, days)
      }
    }
  }

  const calculateRentalCost = (days: number, daily: number, weekly?: number): number => {
    if (days >= 7 && weekly) {
      const weeks = Math.ceil(days / 7)
      return weeks * weekly
    }
    return days * daily
  }

  const getRentalDetails = () => {
    if (!dateRange?.from || !dateRange?.to) return null

    const days = differenceInDays(dateRange.to, dateRange.from) + 1
    const cost = calculateRentalCost(days, dailyRate, weeklyRate)
    const useWeeklyRate = days >= 7 && weeklyRate

    return { days, cost, useWeeklyRate }
  }

  const details = getRentalDetails()

  // Disable dates that are in the past or already booked
  const disabledDays = [
    { before: new Date() }, // Disable past dates
    ...disabledDates.map((date) => ({ from: date, to: date })),
  ]

  return (
    <Card className={cn('border-2 border-gray-800', className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-neon-cyan" />
          Select Rental Dates
        </CardTitle>
        <CardDescription>
          Choose your rental start and end dates. Minimum {minRentalDays} day
          {minRentalDays > 1 ? 's' : ''}.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Date Picker */}
        <div className="flex justify-center">
          <DayPicker
            mode="range"
            selected={dateRange}
            onSelect={handleDateSelect}
            disabled={disabledDays}
            numberOfMonths={2}
            classNames={{
              months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
              month: 'space-y-4',
              caption: 'flex justify-center pt-1 relative items-center',
              caption_label: 'text-sm font-medium text-white',
              nav: 'space-x-1 flex items-center',
              nav_button: cn(
                'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100',
                'border border-gray-700 rounded'
              ),
              nav_button_previous: 'absolute left-1',
              nav_button_next: 'absolute right-1',
              table: 'w-full border-collapse space-y-1',
              head_row: 'flex',
              head_cell: 'text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]',
              row: 'flex w-full mt-2',
              cell: cn(
                'relative p-0 text-center text-sm focus-within:relative focus-within:z-20',
                '[&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md',
                'last:[&:has([aria-selected])]:rounded-r-md'
              ),
              day: cn(
                'h-9 w-9 p-0 font-normal aria-selected:opacity-100',
                'hover:bg-gray-800 hover:text-white rounded-md',
                'text-white'
              ),
              day_selected: cn(
                'bg-neon-green text-black hover:bg-neon-green hover:text-black',
                'focus:bg-neon-green focus:text-black'
              ),
              day_today: 'bg-gray-800 text-neon-cyan font-bold',
              day_outside: 'text-muted-foreground opacity-50',
              day_disabled: 'text-muted-foreground opacity-50 line-through',
              day_range_middle: 'aria-selected:bg-neon-green/20 aria-selected:text-white',
              day_hidden: 'invisible',
            }}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <AlertCircle className="h-4 w-4 text-red-500" />
            <p className="text-sm text-red-500">{error}</p>
          </div>
        )}

        {/* Selected Dates Summary */}
        {details && !error && (
          <div className="space-y-3 p-4 bg-neon-green/5 border border-neon-green/30 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Start Date:</span>
              <span className="font-medium text-white">
                {format(dateRange!.from!, 'MMM dd, yyyy')}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">End Date:</span>
              <span className="font-medium text-white">
                {format(dateRange!.to!, 'MMM dd, yyyy')}
              </span>
            </div>
            <div className="h-px bg-gray-700" />
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Duration:</span>
              <span className="font-medium text-white">{details.days} days</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Rate:</span>
              <div className="flex items-center gap-2">
                <span className="font-medium text-white">
                  ${details.useWeeklyRate ? weeklyRate : dailyRate} /{' '}
                  {details.useWeeklyRate ? 'week' : 'day'}
                </span>
                {details.useWeeklyRate && (
                  <Badge className="bg-neon-green text-black border-neon-green text-xs">
                    Weekly Rate Applied
                  </Badge>
                )}
              </div>
            </div>
            <div className="h-px bg-gray-700" />
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">Total Cost:</span>
              <span className="text-2xl font-bold text-neon-green">
                ${details.cost.toFixed(2)}
              </span>
            </div>
          </div>
        )}

        {/* Pricing Info */}
        <div className="text-xs text-muted-foreground space-y-1">
          <p>• Daily Rate: ${dailyRate}/day</p>
          {weeklyRate && <p>• Weekly Rate: ${weeklyRate}/week (7+ days)</p>}
          <p>• Delivery options available at checkout</p>
        </div>
      </CardContent>
    </Card>
  )
}
