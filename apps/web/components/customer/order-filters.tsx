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
  ShoppingCart,
  CheckCircle,
  DollarSign
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface OrderFilters {
  search: string
  orderType: string
  status: string
  paymentStatus: string
  dateRange: string
  sortBy: string
}

interface OrderFiltersProps {
  filters: OrderFilters
  onFiltersChange: (filters: OrderFilters) => void
  onClearFilters: () => void
  totalResults?: number
}

const ORDER_TYPES = [
  { value: 'all', label: 'All Types' },
  { value: 'sale', label: 'Sale' },
  { value: 'rental', label: 'Rental' },
  { value: 'mixed', label: 'Mixed' },
  { value: 'quote', label: 'Quote' },
  { value: 'service', label: 'Service' }
]

const STATUSES = [
  { value: 'all', label: 'All Statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'processing', label: 'Processing' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'refunded', label: 'Refunded' }
]

const PAYMENT_STATUSES = [
  { value: 'all', label: 'All Payment Statuses' },
  { value: 'pending', label: 'Payment Pending' },
  { value: 'authorized', label: 'Authorized' },
  { value: 'paid', label: 'Paid' },
  { value: 'failed', label: 'Failed' },
  { value: 'refunded', label: 'Refunded' },
  { value: 'partial', label: 'Partially Paid' },
  { value: 'disputed', label: 'Disputed' }
]

const DATE_RANGES = [
  { value: 'all', label: 'All Time' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'Last 7 Days' },
  { value: 'month', label: 'Last 30 Days' },
  { value: '3months', label: 'Last 3 Months' },
  { value: '6months', label: 'Last 6 Months' },
  { value: 'year', label: 'Last Year' }
]

const SORT_OPTIONS = [
  { value: 'date_desc', label: 'Newest First' },
  { value: 'date_asc', label: 'Oldest First' },
  { value: 'amount_desc', label: 'Highest Amount' },
  { value: 'amount_asc', label: 'Lowest Amount' },
  { value: 'status', label: 'Status' }
]

export function OrderFilters({ filters, onFiltersChange, onClearFilters, totalResults }: OrderFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const updateFilter = (key: keyof OrderFilters, value: string) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const hasActiveFilters =
    filters.search !== '' ||
    filters.orderType !== 'all' ||
    filters.status !== 'all' ||
    filters.paymentStatus !== 'all' ||
    filters.dateRange !== 'all'

  const activeFilterCount = [
    filters.search !== '',
    filters.orderType !== 'all',
    filters.status !== 'all',
    filters.paymentStatus !== 'all',
    filters.dateRange !== 'all'
  ].filter(Boolean).length

  return (
    <Card className="border-2 border-gray-800">
      <CardContent className="p-6 space-y-4">
        {/* Search and Quick Actions */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search by order number, item name..."
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              className="pl-10 bg-gray-900 border-gray-800 focus:border-neon-cyan"
            />
          </div>

          {/* Filter Toggle */}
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

        {/* Results Count */}
        {totalResults !== undefined && (
          <div className="text-sm text-muted-foreground">
            {totalResults} {totalResults === 1 ? 'order' : 'orders'} found
          </div>
        )}

        {/* Expanded Filters */}
        {isExpanded && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 pt-4 border-t border-gray-800">
            {/* Order Type */}
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <ShoppingCart className="h-4 w-4 text-neon-cyan" />
                Order Type
              </Label>
              <Select
                value={filters.orderType}
                onValueChange={(value) => updateFilter('orderType', value)}
              >
                <SelectTrigger className="bg-gray-900 border-gray-800 focus:border-neon-cyan">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ORDER_TYPES.map((type) => (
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
                <CheckCircle className="h-4 w-4 text-neon-green" />
                Order Status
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

            {/* Payment Status */}
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-neon-purple" />
                Payment Status
              </Label>
              <Select
                value={filters.paymentStatus}
                onValueChange={(value) => updateFilter('paymentStatus', value)}
              >
                <SelectTrigger className="bg-gray-900 border-gray-800 focus:border-neon-cyan">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PAYMENT_STATUSES.map((status) => (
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
                <Calendar className="h-4 w-4 text-neon-orange" />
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
                <Filter className="h-4 w-4 text-neon-pink" />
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
            {filters.orderType !== 'all' && (
              <Badge variant="outline" className="border-neon-green/30">
                Type: {ORDER_TYPES.find(t => t.value === filters.orderType)?.label}
                <button
                  onClick={() => updateFilter('orderType', 'all')}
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
            {filters.paymentStatus !== 'all' && (
              <Badge variant="outline" className="border-neon-orange/30">
                Payment: {PAYMENT_STATUSES.find(s => s.value === filters.paymentStatus)?.label}
                <button
                  onClick={() => updateFilter('paymentStatus', 'all')}
                  className="ml-2 hover:text-neon-orange"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.dateRange !== 'all' && (
              <Badge variant="outline" className="border-neon-pink/30">
                Date: {DATE_RANGES.find(d => d.value === filters.dateRange)?.label}
                <button
                  onClick={() => updateFilter('dateRange', 'all')}
                  className="ml-2 hover:text-neon-pink"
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
