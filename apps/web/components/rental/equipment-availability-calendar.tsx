/**
 * Equipment Availability Calendar Component
 * Display booked dates for equipment in a visual calendar
 */

'use client'

import { useState, useEffect } from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/dist/style.css'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EquipmentAvailabilityCalendarProps {
  equipmentId: string
  equipmentName?: string
  className?: string
}

interface BookedPeriod {
  startDate: string
  endDate: string
  quantity: number
  status: string
}

export function EquipmentAvailabilityCalendar({
  equipmentId,
  equipmentName,
  className,
}: EquipmentAvailabilityCalendarProps) {
  const [bookedDates, setBookedDates] = useState<Date[]>([])
  const [bookedPeriods, setBookedPeriods] = useState<BookedPeriod[]>([])
  const [loading, setLoading] = useState(true)
  const [totalQuantity, setTotalQuantity] = useState(0)
  const [selectedMonth, setSelectedMonth] = useState(new Date())

  useEffect(() => {
    fetchAvailability()
  }, [equipmentId, selectedMonth])

  const fetchAvailability = async () => {
    try {
      // Get first and last day of selected month
      const firstDay = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), 1)
      const lastDay = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1, 0)

      const response = await fetch(
        `/api/rentals/check-availability?equipmentId=${equipmentId}&startDate=${firstDay.toISOString()}&endDate=${lastDay.toISOString()}`
      )

      if (!response.ok) throw new Error('Failed to fetch availability')

      const data = await response.json()

      // Convert booked periods to individual dates
      const dates: Date[] = []
      const periods: BookedPeriod[] = data.bookedDates || []

      periods.forEach((period: BookedPeriod) => {
        const start = new Date(period.startDate)
        const end = new Date(period.endDate)
        const current = new Date(start)

        while (current <= end) {
          dates.push(new Date(current))
          current.setDate(current.getDate() + 1)
        }
      })

      setBookedDates(dates)
      setBookedPeriods(periods)
      setTotalQuantity(data.totalQuantity || 0)
    } catch (error) {
      console.error('Error fetching availability:', error)
    } finally {
      setLoading(false)
    }
  }

  const modifiers = {
    booked: bookedDates,
  }

  const modifiersClassNames = {
    booked: 'bg-red-500/20 text-red-400 line-through',
  }

  return (
    <Card className={cn('border-2 border-gray-800', className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-neon-cyan" />
          Availability Calendar
        </CardTitle>
        <CardDescription>
          {equipmentName && `View booked dates for ${equipmentName}`}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Calendar */}
        <div className="flex justify-center">
          <DayPicker
            mode="single"
            modifiers={modifiers}
            modifiersClassNames={modifiersClassNames}
            month={selectedMonth}
            onMonthChange={setSelectedMonth}
            numberOfMonths={1}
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
                'relative p-0 text-center text-sm focus-within:relative focus-within:z-20'
              ),
              day: cn(
                'h-9 w-9 p-0 font-normal aria-selected:opacity-100',
                'hover:bg-gray-800 hover:text-white rounded-md',
                'text-white'
              ),
              day_today: 'bg-gray-800 text-neon-cyan font-bold',
              day_outside: 'text-muted-foreground opacity-50',
              day_disabled: 'text-muted-foreground opacity-50',
              day_hidden: 'invisible',
            }}
          />
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-gray-800 rounded border border-neon-cyan" />
            <span className="text-sm text-muted-foreground">Today</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-red-500/20 rounded border border-red-500/30" />
            <span className="text-sm text-muted-foreground">Booked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-transparent rounded border border-gray-700" />
            <span className="text-sm text-muted-foreground">Available</span>
          </div>
        </div>

        {/* Info */}
        {totalQuantity > 1 && (
          <div className="flex items-start gap-3 p-3 bg-neon-cyan/5 border border-neon-cyan/30 rounded-lg">
            <Info className="h-4 w-4 text-neon-cyan mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <p>
                This equipment has <span className="font-semibold text-white">{totalQuantity} units</span> in stock.
                Dates may show as available even if some units are booked.
              </p>
            </div>
          </div>
        )}

        {/* Upcoming Bookings */}
        {bookedPeriods.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-white">Upcoming Bookings</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {bookedPeriods.slice(0, 5).map((period, index) => {
                const start = new Date(period.startDate)
                const end = new Date(period.endDate)
                const diffTime = Math.abs(end.getTime() - start.getTime())
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1

                return (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-900/50 rounded border border-gray-800"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">
                        {start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} -{' '}
                        {end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {diffDays} day{diffDays > 1 ? 's' : ''} • {period.quantity} unit{period.quantity > 1 ? 's' : ''}
                      </p>
                    </div>
                    <Badge
                      className={cn(
                        'capitalize',
                        period.status === 'confirmed' && 'bg-neon-green/20 text-neon-green border-neon-green',
                        period.status === 'active' && 'bg-blue-500/20 text-blue-400 border-blue-500',
                        period.status === 'prepared' && 'bg-yellow-500/20 text-yellow-400 border-yellow-500'
                      )}
                    >
                      {period.status}
                    </Badge>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {bookedPeriods.length === 0 && !loading && (
          <div className="p-8 text-center">
            <Calendar className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No upcoming bookings</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
