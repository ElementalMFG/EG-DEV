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
import { useState, useEffect } from 'react'

interface EquipmentFiltersProps {
  initialFilters?: EquipmentFilterState
  onFilterChange?: (filters: EquipmentFilterState) => void
  className?: string
}

export interface EquipmentFilterState {
  searchQuery: string
  categories: string[]
  subcategories: string[]
  priceRange: [number, number]
  availability: 'all' | 'available' | 'reserved'
  brands: string[]
}

const CATEGORIES = [
  { id: 'audio-systems', label: 'Audio Systems', count: 'Mics, Mixers, Speakers', icon: '🎵' },
  { id: 'lighting', label: 'Lighting', count: 'Fixtures, Moving Heads', icon: '💡' },
  { id: 'dj-equipment', label: 'DJ Gear', count: 'Decks, Mixers, CDJs', icon: '🎧' },
  { id: 'video-equipment', label: 'Video & Projection', count: 'Projectors, LED Walls', icon: '📽️' },
  { id: 'staging', label: 'Staging', count: 'Stages, Domes', icon: '🎭' },
  { id: 'rigging', label: 'Rigging', count: 'Truss, Lifts', icon: '🏗️' },
  { id: 'power', label: 'Power', count: 'Distros, Cables', icon: '⚡' },
  { id: 'effects', label: 'Effects', count: 'Lasers, Cryo, Hazers', icon: '✨' },
]

const BRANDS = [
  'Void', 'Pioneer', 'Midas', 'Behringer', 'Sennheiser', 'Shure', 
  'Yamaha', 'Audix', 'Chauvet', 'Martin', 'ADJ', 'Grand MA', 
  'Avolites', 'Panasonic', 'Epson', 'Da-Lite', 'Blackmagic', 
  'QSC', 'JBL', 'EV', 'Robe', 'Clay Paky', 'Allen & Heath', 
  'Motion Labs', 'Global Truss', 'Tomcat', 'ProX'
].sort()

const SUBCATEGORIES: Record<string, string[]> = {
  'audio-systems': ['Speakers & Subs', 'Mixers & Consoles', 'Microphones', 'DJ Controllers & Decks'],
  'lighting': ['Fixtures & Moving Heads'],
  'rigging': ['Truss Segments', 'Pins & Hardware', 'Lifts & Stands'],
  'staging': ['Domes & Structures', 'Specialty Stages'],
  'effects': ['Lasers', 'Cryo & CO2', 'Hazers & Fog'],
  'power': ['Power Distribution'],
  'video-equipment': ['LED Video Walls', 'Projectors'],
  'dj-equipment': ['DJ Controllers & Decks']
}

export function EquipmentFilters({ initialFilters, onFilterChange, className }: EquipmentFiltersProps) {
  const defaultFilters: EquipmentFilterState = {
    searchQuery: '',
    categories: [],
    subcategories: [],
    priceRange: [0, 5000],
    availability: 'all',
    brands: [],
  }

  const [filters, setFilters] = useState<EquipmentFilterState>(
    initialFilters ? { ...defaultFilters, ...initialFilters } : defaultFilters
  )

  // Sync with prop changes (e.g. from URL params)
  useEffect(() => {
    if (initialFilters) {
      setFilters(prev => ({ ...defaultFilters, ...initialFilters }))
    }
  }, [initialFilters])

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

  const toggleSubcategory = (subId: string) => {
    const newSubs = filters.subcategories.includes(subId)
      ? filters.subcategories.filter(s => s !== subId)
      : [...filters.subcategories, subId]
    updateFilters({ subcategories: newSubs })
  }

  const clearFilters = () => {
    setFilters(defaultFilters)
    onFilterChange?.(defaultFilters)
  }

  const activeFilterCount =
    (filters.categories?.length || 0) +
    (filters.subcategories?.length || 0) +
    (filters.brands?.length || 0) +
    (filters.availability !== 'all' ? 1 : 0) +
    (filters.priceRange?.[0] !== 0 || filters.priceRange?.[1] !== 5000 ? 1 : 0)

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
                  <div className="text-[10px] text-muted-foreground">{category.count}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subcategories (Dynamic) */}
      {filters.categories.length > 0 && (
        <div className="animate-in fade-in slide-in-from-top-2 duration-300">
          <Label className="text-sm font-medium text-white mb-3 block">
            Specific Types
          </Label>
          <div className="space-y-2 bg-black/20 p-3 rounded-lg border border-gray-800">
            {Array.from(new Set(filters.categories.flatMap(catId => SUBCATEGORIES[catId] || []))).map((sub) => (
              <div
                key={sub}
                className="flex items-center gap-3 p-1 rounded hover:bg-gray-800 transition-colors cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleSubcategory(sub)
                }}
              >
                <Checkbox
                  id={`sub-${sub}`}
                  checked={filters.subcategories.includes(sub)}
                  onCheckedChange={() => toggleSubcategory(sub)}
                />
                <Label 
                  htmlFor={`sub-${sub}`}
                  className="text-xs text-muted-foreground cursor-pointer"
                >
                  {sub}
                </Label>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div>
        <Label className="text-sm font-medium text-white mb-3 block">
          Daily Rental Price
        </Label>
        <div className="space-y-4">
          <Slider
            min={0}
            max={5000}
            step={50}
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
