/**
 * Advanced Search Component
 * Multi-criteria search with filters, sorting, and real-time results
 * Following shadcn patterns with enhanced UX
 */

'use client'

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  SlidersHorizontal,
  X,
  Calendar,
  DollarSign,
  Filter,
  ChevronDown,
  Star,
  Package,
  Check
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Card } from "@/components/ui/card"

export interface SearchFilters {
  query: string
  categories: string[]
  priceRange: [number, number]
  availability: string[]
  rating: number
  sortBy: string
  dateRange?: {
    from?: Date
    to?: Date
  }
}

interface AdvancedSearchProps {
  onSearch: (filters: SearchFilters) => void
  onClear?: () => void
  placeholder?: string
  showFilters?: boolean
  className?: string
}

const CATEGORIES = [
  { id: "audio", label: "Audio Systems", icon: "🎵" },
  { id: "lighting", label: "Lighting", icon: "💡" },
  { id: "stage", label: "Stage Equipment", icon: "🎭" },
  { id: "dj", label: "DJ Equipment", icon: "🎧" },
  { id: "video", label: "Video & Projection", icon: "📽️" },
  { id: "power", label: "Power & Cables", icon: "⚡" },
]

const AVAILABILITY_OPTIONS = [
  { id: "available", label: "Available Now" },
  { id: "rented", label: "Currently Rented" },
  { id: "maintenance", label: "In Maintenance" },
]

const SORT_OPTIONS = [
  { value: "relevance", label: "Most Relevant" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "newest", label: "Newest First" },
  { value: "popular", label: "Most Popular" },
]

export function AdvancedSearch({
  onSearch,
  onClear,
  placeholder = "Search equipment...",
  showFilters = true,
  className
}: AdvancedSearchProps) {
  const [filters, setFilters] = React.useState<SearchFilters>({
    query: "",
    categories: [],
    priceRange: [0, 1000],
    availability: ["available"],
    rating: 0,
    sortBy: "relevance"
  })

  const [showFilterPanel, setShowFilterPanel] = React.useState(false)
  const [activeFiltersCount, setActiveFiltersCount] = React.useState(0)

  // Calculate active filters count
  React.useEffect(() => {
    let count = 0
    if (filters.categories.length > 0) count++
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000) count++
    if (filters.availability.length < AVAILABILITY_OPTIONS.length) count++
    if (filters.rating > 0) count++
    setActiveFiltersCount(count)
  }, [filters])

  const handleSearch = React.useCallback(() => {
    onSearch(filters)
  }, [filters, onSearch])

  const handleClearFilters = () => {
    const clearedFilters: SearchFilters = {
      query: "",
      categories: [],
      priceRange: [0, 1000],
      availability: ["available"],
      rating: 0,
      sortBy: "relevance"
    }
    setFilters(clearedFilters)
    onClear?.()
  }

  const toggleCategory = (categoryId: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(categoryId)
        ? prev.categories.filter(c => c !== categoryId)
        : [...prev.categories, categoryId]
    }))
  }

  const toggleAvailability = (availabilityId: string) => {
    setFilters(prev => ({
      ...prev,
      availability: prev.availability.includes(availabilityId)
        ? prev.availability.filter(a => a !== availabilityId)
        : [...prev.availability, availabilityId]
    }))
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Main Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder={placeholder}
            value={filters.query}
            onChange={(e) => setFilters(prev => ({ ...prev, query: e.target.value }))}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="pl-10 h-12 text-base"
            aria-label="Search equipment"
          />
          {filters.query && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0"
              onClick={() => setFilters(prev => ({ ...prev, query: "" }))}
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {showFilters && (
          <Button
            variant="outline"
            size="lg"
            className="relative"
            onClick={() => setShowFilterPanel(!showFilterPanel)}
            aria-label="Toggle filters"
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Filters
            {activeFiltersCount > 0 && (
              <Badge
                variant="default"
                className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-neon-green text-black"
              >
                {activeFiltersCount}
              </Badge>
            )}
          </Button>
        )}

        <Button
          size="lg"
          variant="neon"
          onClick={handleSearch}
          className="px-8"
        >
          Search
        </Button>
      </div>

      {/* Active Filters Pills */}
      <AnimatePresence>
        {(filters.categories.length > 0 || filters.query) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-wrap gap-2 items-center"
          >
            <span className="text-sm text-muted-foreground">Active filters:</span>

            {filters.query && (
              <Badge variant="secondary" className="gap-1">
                Search: "{filters.query}"
                <X
                  className="h-3 w-3 cursor-pointer"
                  onClick={() => setFilters(prev => ({ ...prev, query: "" }))}
                />
              </Badge>
            )}

            {filters.categories.map((catId) => {
              const category = CATEGORIES.find(c => c.id === catId)
              return (
                <Badge key={catId} variant="secondary" className="gap-1">
                  {category?.icon} {category?.label}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => toggleCategory(catId)}
                  />
                </Badge>
              )
            })}

            {filters.rating > 0 && (
              <Badge variant="secondary" className="gap-1">
                <Star className="h-3 w-3 fill-current" />
                {filters.rating}+ Stars
                <X
                  className="h-3 w-3 cursor-pointer"
                  onClick={() => setFilters(prev => ({ ...prev, rating: 0 }))}
                />
              </Badge>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="h-6 text-xs"
            >
              Clear all
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter Panel */}
      <AnimatePresence>
        {showFilterPanel && showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Categories */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <Package className="h-4 w-4" />
                    Categories
                  </Label>
                  <div className="space-y-3">
                    {CATEGORIES.map((category) => (
                      <div key={category.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`category-${category.id}`}
                          checked={filters.categories.includes(category.id)}
                          onCheckedChange={() => toggleCategory(category.id)}
                        />
                        <label
                          htmlFor={`category-${category.id}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer flex items-center gap-2"
                        >
                          <span>{category.icon}</span>
                          <span>{category.label}</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    Daily Price Range
                  </Label>
                  <div className="space-y-4 pt-2">
                    <Slider
                      min={0}
                      max={1000}
                      step={10}
                      value={filters.priceRange}
                      onValueChange={(value) =>
                        setFilters(prev => ({ ...prev, priceRange: value as [number, number] }))
                      }
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>${filters.priceRange[0]}</span>
                      <span>${filters.priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Availability */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <Check className="h-4 w-4" />
                    Availability
                  </Label>
                  <div className="space-y-3">
                    {AVAILABILITY_OPTIONS.map((option) => (
                      <div key={option.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`availability-${option.id}`}
                          checked={filters.availability.includes(option.id)}
                          onCheckedChange={() => toggleAvailability(option.id)}
                        />
                        <label
                          htmlFor={`availability-${option.id}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {option.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rating & Sort */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    Minimum Rating
                  </Label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <Button
                        key={rating}
                        variant={filters.rating >= rating ? "default" : "outline"}
                        size="sm"
                        className="w-10 h-10 p-0"
                        onClick={() => setFilters(prev => ({ ...prev, rating }))}
                      >
                        <Star className={cn(
                          "h-4 w-4",
                          filters.rating >= rating && "fill-current"
                        )} />
                      </Button>
                    ))}
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-2">
                    <Label className="text-base font-semibold">Sort By</Label>
                    <Select
                      value={filters.sortBy}
                      onValueChange={(value) =>
                        setFilters(prev => ({ ...prev, sortBy: value }))
                      }
                    >
                      <SelectTrigger>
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
              </div>

              <div className="flex justify-between items-center mt-6 pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={handleClearFilters}
                >
                  Clear Filters
                </Button>
                <Button
                  variant="neon"
                  onClick={() => {
                    handleSearch()
                    setShowFilterPanel(false)
                  }}
                >
                  Apply Filters
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Compact Search Variant
export function CompactSearch({
  onSearch,
  placeholder = "Quick search...",
  className
}: {
  onSearch: (query: string) => void
  placeholder?: string
  className?: string
}) {
  const [query, setQuery] = React.useState("")

  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        type="search"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch(query)}
        className="pl-10"
      />
      {query && (
        <Button
          variant="ghost"
          size="sm"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
          onClick={() => {
            setQuery("")
            onSearch("")
          }}
        >
          <X className="h-3 w-3" />
        </Button>
      )}
    </div>
  )
}
