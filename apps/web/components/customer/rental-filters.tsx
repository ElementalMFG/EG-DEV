'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Search,
  Filter,
  X,
  Calendar,
  Package,
  Clock,
  AlertTriangle
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface RentalFilters {
  search: string
  rentalType: string
  status: string
  dateRange: string
  sortBy: string
}

interface RentalFiltersProps {
  filters: RentalFilters
  onFiltersChange: (filters: RentalFilters) => void
  onClearFilters: () => void
  totalResults?: number
  activeCount?: number
  overdueCount?: number
}

const RENTAL_TYPES = [
  { value: 'all', label: 'All Types' },
  { value: 'standard', label: 'Standard' },
  { value: 'long_term', label: 'Long-Term' },
  { value: 'try_before_buy', label: 'Try Before Buy' },
  { value: 'subscription', label: 'Subscription' }
]

const STATUSES = [
  { value: 'all', label: 'All Statuses' },
  { value: 'active', label: 'Active' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'prepared', label: 'Prepared' },
  { value: 'picked_up', label: 'Picked Up' },
  { value: 'returned', label: 'Returned' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' }
]

const DATE_RANGES = [
  { value: 'all', label: 'All Time' },
  { value: 'current', label: 'Current Rentals' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'past_week', label: 'Past Week' },
  { value: 'past_month', label: 'Past Month' },
  { value: 'past_3months', label: 'Past 3 Months' },
  { value: 'past_year', label: 'Past Year' }
]

const SORT_OPTIONS = [
  { value: 'end_date_asc', label: 'Ending Soonest' },
  { value: 'end_date_desc', label: 'Ending Latest' },
  { value: 'start_date_desc', label: 'Newest First' },
  { value: 'start_date_asc', label: 'Oldest First' },
  { value: 'amount_desc', label: 'Highest Amount' },
  { value: 'amount_asc', label: 'Lowest Amount' },
  { value: 'status', label: 'Status' }
]

export function RentalFilters({
  filters,
  onFiltersChange,
  onClearFilters,
  totalResults,
  activeCount = 0,
  overdueCount = 0
}: RentalFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const updateFilter = (key: keyof RentalFilters, value: string) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const hasActiveFilters =
    filters.search !== '' ||
    filters.rentalType !== 'all' ||
    filters.status !== 'all' ||
    filters.dateRange !== 'all'

  const activeFilterCount = [
    filters.search !== '',
    filters.rentalType !== 'all',
    filters.status !== 'all',
    filters.dateRange !== 'all'
  ].filter(Boolean).length

  return (
    <Card className="border-2 border-gray-800">
      <CardContent className="p-6 space-y-4">
        {/* Quick Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-3 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20">
            <div className="text-xs text-muted-foreground mb-1">Total</div>
            <div className="text-2xl font-bold text-neon-cyan">{totalResults || 0}</div>
          </div>
          <div className="p-3 rounded-lg bg-neon-green/5 border border-neon-green/20">
            <div className="text-xs text-muted-foreground mb-1">Active</div>
            <div className="text-2xl font-bold text-neon-green">{activeCount}</div>
          </div>
          {overdueCount > 0 && (
            <div className="p-3 rounded-lg bg-neon-orange/5 border border-neon-orange/20">
              <div className="text-xs text-muted-foreground mb-1">Overdue</div>
              <div className="text-2xl font-bold text-neon-orange flex items-center gap-1">
                <AlertTriangle className="h-5 w-5" />
                {overdueCount}
              </div>
            </div>
          )}
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search by rental number or equipment..."
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              className="pl-10 bg-gray-900 border-gray-800 focus:border-neon-cyan"
            />
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setIsExpanded(!isExpanded)}
              className={cn(
                'border-gray-800',
                hasActiveFilters && 'border-neon-cyan/50 bg-neon-cyan/5'
              )}
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
              {activeFilterCount > 0 && (
                <Badge className="ml-2 bg-neon-cyan text-black">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>

            {hasActiveFilters && (
              <Button
                variant="outline"
                onClick={onClearFilters}
                className="border-neon-orange/30 hover:border-neon-orange/60"
              >
                <X className="h-4 w-4 mr-2" />
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Expanded Filters */}
        {isExpanded && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 pt-4 border-t border-gray-800">
            {/* Rental Type */}
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Package className="h-4 w-4 text-neon-cyan" />
                Rental Type
              </Label>
              <Select
                value={filters.rentalType}
                onValueChange={(value) => updateFilter('rentalType', value)}
              >
                <SelectTrigger className="bg-gray-900 border-gray-800 focus:border-neon-cyan">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {RENTAL_TYPES.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Clock className="h-4 w-4 text-neon-green" />
                Status
              </Label>
              <Select
                value={filters.status}
                onValueChange={(value) => updateFilter('status', value)}
              >
                <SelectTrigger className="bg-gray-900 border-gray-800 focus:border-neon-cyan">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date Range */}
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-neon-purple" />
                Date Range
              </Label>
              <Select
                value={filters.dateRange}
                onValueChange={(value) => updateFilter('dateRange', value)}
              >
                <SelectTrigger className="bg-gray-900 border-gray-800 focus:border-neon-cyan">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DATE_RANGES.map((range) => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort By */}
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Filter className="h-4 w-4 text-neon-orange" />
                Sort By
              </Label>
              <Select
                value={filters.sortBy}
                onValueChange={(value) => updateFilter('sortBy', value)}
              >
                <SelectTrigger className="bg-gray-900 border-gray-800 focus:border-neon-cyan">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {/* Active Filter Tags */}
        {hasActiveFilters && !isExpanded && (
          <div className="flex flex-wrap gap-2">
            {filters.search && (
              <Badge variant="outline" className="border-neon-cyan/30">
                Search: {filters.search}
                <button
                  onClick={() => updateFilter('search', '')}
                  className="ml-2 hover:text-neon-cyan"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.rentalType !== 'all' && (
              <Badge variant="outline" className="border-neon-green/30">
                Type: {RENTAL_TYPES.find(t => t.value === filters.rentalType)?.label}
                <button
                  onClick={() => updateFilter('rentalType', 'all')}
                  className="ml-2 hover:text-neon-green"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.status !== 'all' && (
              <Badge variant="outline" className="border-neon-purple/30">
                Status: {STATUSES.find(s => s.value === filters.status)?.label}
                <button
                  onClick={() => updateFilter('status', 'all')}
                  className="ml-2 hover:text-neon-purple"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.dateRange !== 'all' && (
              <Badge variant="outline" className="border-neon-orange/30">
                Date: {DATE_RANGES.find(d => d.value === filters.dateRange)?.label}
                <button
                  onClick={() => updateFilter('dateRange', 'all')}
                  className="ml-2 hover:text-neon-orange"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
