'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { Search, X, SlidersHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface EquipmentFiltersProps {
  onFilterChange?: (filters: EquipmentFilterState) => void
  className?: string
}

export interface EquipmentFilterState {
  searchQuery: string
  categories: string[]
  priceRange: [number, number]
  availability: 'all' | 'available' | 'reserved'
  brands: string[]
}

const CATEGORIES = [
  { id: 'audio', label: 'Audio Systems', count: 150, icon: '🎵' },
  { id: 'lighting', label: 'Lighting Equipment', count: 200, icon: '💡' },
  { id: 'stage', label: 'Stage Equipment', count: 75, icon: '🎭' },
  { id: 'dj', label: 'DJ Equipment', count: 100, icon: '🎧' },
  { id: 'video', label: 'Video & Projection', count: 60, icon: '📽️' },
  { id: 'power', label: 'Power & Cables', count: 300, icon: '⚡' },
]

const BRANDS = [
  'Yamaha', 'L-Acoustics', 'Chauvet', 'Martin', 'Pioneer',
  'Shure', 'QSC', 'EV', 'JBL', 'Robe', 'Clay Paky', 'Allen & Heath'
]

export function EquipmentFilters({ onFilterChange, className }: EquipmentFiltersProps) {
  const [filters, setFilters] = useState<EquipmentFilterState>({
    searchQuery: '',
    categories: [],
    priceRange: [0, 1000],
    availability: 'all',
    brands: [],
  })

  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const updateFilters = (updates: Partial<EquipmentFilterState>) => {
    const newFilters = { ...filters, ...updates }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }

  const toggleCategory = (categoryId: string) => {
    const newCategories = filters.categories.includes(categoryId)
      ? filters.categories.filter(c => c !== categoryId)
      : [...filters.categories, categoryId]
    updateFilters({ categories: newCategories })
  }

  const toggleBrand = (brand: string) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand]
    updateFilters({ brands: newBrands })
  }

  const clearFilters = () => {
    const clearedFilters: EquipmentFilterState = {
      searchQuery: '',
      categories: [],
      priceRange: [0, 1000],
      availability: 'all',
      brands: [],
    }
    setFilters(clearedFilters)
    onFilterChange?.(clearedFilters)
  }

  const activeFilterCount =
    filters.categories.length +
    filters.brands.length +
    (filters.availability !== 'all' ? 1 : 0) +
    (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 1000 ? 1 : 0)

  const filtersContent = (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <Label htmlFor="search" className="text-sm font-medium text-white mb-2 block">
          Search Equipment
        </Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="search"
            placeholder="Search by name, model, brand..."
            value={filters.searchQuery}
            onChange={(e) => updateFilters({ searchQuery: e.target.value })}
            className="pl-9 bg-gray-900 border-gray-800"
          />
        </div>
      </div>

      {/* Availability */}
      <div>
        <Label className="text-sm font-medium text-white mb-3 block">
          Availability
        </Label>
        <div className="flex gap-2">
          {[
            { value: 'all', label: 'All' },
            { value: 'available', label: 'Available' },
            { value: 'reserved', label: 'Reserved' },
          ].map((option) => (
            <Button
              key={option.value}
              size="sm"
              variant={filters.availability === option.value ? 'default' : 'outline'}
              onClick={() => updateFilters({ availability: option.value as any })}
              className={cn(
                'flex-1',
                filters.availability === option.value && 'bg-neon-green text-black hover:bg-neon-green/90'
              )}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <Label className="text-sm font-medium text-white mb-3 block">
          Categories ({filters.categories.length} selected)
        </Label>
        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="flex items-center justify-between p-3 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-700 transition-colors cursor-pointer"
              onClick={() => toggleCategory(category.id)}
            >
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={filters.categories.includes(category.id)}
                  onCheckedChange={() => toggleCategory(category.id)}
                />
                <span className="text-2xl">{category.icon}</span>
                <div>
                  <div className="text-sm font-medium text-white">{category.label}</div>
                  <div className="text-xs text-muted-foreground">{category.count} items</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <Label className="text-sm font-medium text-white mb-3 block">
          Daily Rental Price
        </Label>
        <div className="space-y-4">
          <Slider
            min={0}
            max={1000}
            step={10}
            value={filters.priceRange}
            onValueChange={(value) => updateFilters({ priceRange: value as [number, number] })}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm">
            <span className="text-neon-green font-medium">${filters.priceRange[0]}</span>
            <span className="text-muted-foreground">to</span>
            <span className="text-neon-green font-medium">${filters.priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Brands */}
      <div>
        <Label className="text-sm font-medium text-white mb-3 block">
          Brands ({filters.brands.length} selected)
        </Label>
        <div className="space-y-2 max-h-[200px] overflow-y-auto">
          {BRANDS.map((brand) => (
            <div
              key={brand}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-900 transition-colors cursor-pointer"
              onClick={() => toggleBrand(brand)}
            >
              <Checkbox
                checked={filters.brands.includes(brand)}
                onCheckedChange={() => toggleBrand(brand)}
              />
              <span className="text-sm text-white">{brand}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {activeFilterCount > 0 && (
        <Button
          variant="outline"
          onClick={clearFilters}
          className="w-full"
        >
          <X className="h-4 w-4 mr-2" />
          Clear All Filters ({activeFilterCount})
        </Button>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop Filters */}
      <Card className={cn('hidden lg:block border-2 border-neon-green/20', className)}>
        <CardContent className="p-6">
          {filtersContent}
        </CardContent>
      </Card>

      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="w-full"
        >
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          Filters
          {activeFilterCount > 0 && (
            <Badge className="ml-2 bg-neon-green text-black">
              {activeFilterCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Mobile Filters Drawer */}
      {showMobileFilters && (
        <Card className="lg:hidden mb-4 border-2 border-neon-green/20">
          <CardContent className="p-6">
            {filtersContent}
          </CardContent>
        </Card>
      )}
    </>
  )
}
