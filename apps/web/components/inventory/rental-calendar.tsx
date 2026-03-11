'use client'

/**
 * Rental Calendar Component
 * PHASE5.4: Visual calendar showing equipment availability
 */

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, addMonths, subMonths } from 'date-fns'
import { getRentalAvailabilityCalendar } from '@/lib/inventory'

interface RentalCalendarProps {
  equipmentId: string
  totalQuantity: number
  onDateSelect?: (date: Date) => void
  selectedStartDate?: Date
  selectedEndDate?: Date
}

export function RentalCalendar({
  equipmentId,
  totalQuantity,
  onDateSelect,
  selectedStartDate,
  selectedEndDate,
}: RentalCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Get availability for current month
  const availability = getRentalAvailabilityCalendar(equipmentId, monthStart, monthEnd)

  const handlePreviousMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1))
  }

  const getAvailabilityColor = (availableCount: number): string => {
    const percentage = (availableCount / totalQuantity) * 100

    if (availableCount === 0) return 'bg-red-500/20 border-red-500/50'
    if (percentage <= 25) return 'bg-orange-500/20 border-orange-500/50'
    if (percentage <= 50) return 'bg-yellow-500/20 border-yellow-500/50'
    if (percentage <= 75) return 'bg-neon-cyan/20 border-neon-cyan/50'
    return 'bg-neon-green/20 border-neon-green/50'
  }

  const isDateInRange = (date: Date): boolean => {
    if (!selectedStartDate || !selectedEndDate) return false
    return date >= selectedStartDate && date <= selectedEndDate
  }

  const isStartDate = (date: Date): boolean => {
    if (!selectedStartDate) return false
    return format(date, 'yyyy-MM-dd') === format(selectedStartDate, 'yyyy-MM-dd')
  }

  const isEndDate = (date: Date): boolean => {
    if (!selectedEndDate) return false
    return format(date, 'yyyy-MM-dd') === format(selectedEndDate, 'yyyy-MM-dd')
  }

  return (
    <Card className="border-gray-800 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-neon-cyan" />
              Rental Availability
            </CardTitle>
            <CardDescription>Check equipment availability by date</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={handlePreviousMonth}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="min-w-[140px] text-center font-semibold">
              {format(currentMonth, 'MMMM yyyy')}
            </div>
            <Button variant="outline" size="icon" onClick={handleNextMonth}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Calendar Grid */}
        <div className="space-y-4">
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-2 text-center text-sm font-medium text-muted-foreground">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>

          {/* Calendar days */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty cells for days before month starts */}
            {Array.from({ length: monthStart.getDay() }).map((_, index) => (
              <div key={`empty-${index}`} className="aspect-square" />
            ))}

            {/* Days of the month */}
            {daysInMonth.map((day) => {
              const dateKey = format(day, 'yyyy-MM-dd')
              const availableCount = availability.get(dateKey) || 0
              const isPast = day < new Date() && !isToday(day)
              const inRange = isDateInRange(day)
              const isStart = isStartDate(day)
              const isEnd = isEndDate(day)

              return (
                <button
                  key={dateKey}
                  onClick={() => onDateSelect?.(day)}
                  disabled={isPast || availableCount === 0}
                  className={`
                    aspect-square rounded-lg border-2 p-2 text-sm transition-all
                    ${isPast ? 'opacity-30 cursor-not-allowed' : ''}
                    ${!isPast && availableCount > 0 ? 'cursor-pointer hover:scale-105' : ''}
                    ${inRange ? 'ring-2 ring-neon-cyan' : ''}
                    ${isStart || isEnd ? 'ring-4 ring-neon-cyan' : ''}
                    ${isToday(day) ? 'font-bold' : ''}
                    ${getAvailabilityColor(availableCount)}
                  `}
                >
                  <div className="flex flex-col items-center justify-center h-full">
                    <div className={isToday(day) ? 'text-neon-cyan' : ''}>{format(day, 'd')}</div>
                    {!isPast && (
                      <div className="text-xs mt-1">
                        {availableCount === 0 ? (
                          <span className="text-red-400">Full</span>
                        ) : (
                          <span className="text-muted-foreground">{availableCount}</span>
                        )}
                      </div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Legend */}
          <div className="pt-4 border-t border-gray-800">
            <p className="text-xs text-muted-foreground mb-3">Availability Legend:</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 bg-neon-green/20 border-neon-green/50" />
                <span>High (75%+)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 bg-neon-cyan/20 border-neon-cyan/50" />
                <span>Good (50-75%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 bg-yellow-500/20 border-yellow-500/50" />
                <span>Low (25-50%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 bg-orange-500/20 border-orange-500/50" />
                <span>Very Low (&lt;25%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 bg-red-500/20 border-red-500/50" />
                <span>Unavailable</span>
              </div>
            </div>
          </div>

          {/* Selected Range Display */}
          {selectedStartDate && selectedEndDate && (
            <div className="pt-4 border-t border-gray-800">
              <div className="flex items-center justify-between p-3 bg-neon-cyan/10 border border-neon-cyan/20 rounded-lg">
                <div>
                  <p className="text-sm font-semibold text-neon-cyan mb-1">Selected Dates:</p>
                  <p className="text-xs text-muted-foreground">
                    {format(selectedStartDate, 'MMM d, yyyy')} - {format(selectedEndDate, 'MMM d, yyyy')}
                  </p>
                </div>
                <Badge className="bg-neon-green/20 text-neon-green">
                  {Math.ceil((selectedEndDate.getTime() - selectedStartDate.getTime()) / (1000 * 60 * 60 * 24))} days
                </Badge>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
