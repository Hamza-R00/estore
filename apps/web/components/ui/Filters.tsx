'use client'

import { useState } from 'react'
import { Select } from './Select'
import { Button } from './Button'

interface FiltersProps {
  onFilterChange?: (filters: FilterState) => void
}

export interface FilterState {
  category?: string
  priceRange?: string
  sortBy?: string
  inStock?: boolean
  onSale?: boolean
}

export function Filters({ onFilterChange }: FiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    priceRange: '',
    sortBy: 'newest',
    inStock: false,
    onSale: false,
  })

  const [isOpen, setIsOpen] = useState(false)

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }

  const handleReset = () => {
    const resetFilters: FilterState = {
      category: '',
      priceRange: '',
      sortBy: 'newest',
      inStock: false,
      onSale: false,
    }
    setFilters(resetFilters)
    onFilterChange?.(resetFilters)
  }

  const activeFilterCount = Object.values(filters).filter((v) => v && v !== 'newest').length

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden w-full flex items-center justify-between text-gray-900 font-semibold mb-4"
      >
        <span className="flex items-center">
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-2 bg-primary-600 text-white text-xs px-2 py-1 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </span>
        <svg
          className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Filters Content */}
      <div className={`space-y-4 ${isOpen ? 'block' : 'hidden lg:block'}`}>
        {/* Sort By */}
        <div>
          <Select
            label="Sort By"
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            options={[
              { value: 'newest', label: 'Newest' },
              { value: 'price-low', label: 'Price: Low to High' },
              { value: 'price-high', label: 'Price: High to Low' },
              { value: 'popular', label: 'Most Popular' },
              { value: 'rating', label: 'Top Rated' },
            ]}
          />
        </div>

        {/* Category */}
        <div>
          <Select
            label="Category"
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            options={[
              { value: '', label: 'All Categories' },
              { value: 'men', label: 'Men' },
              { value: 'women', label: 'Women' },
              { value: 'kids', label: 'Kids' },
              { value: 'accessories', label: 'Accessories' },
            ]}
          />
        </div>

        {/* Price Range */}
        <div>
          <Select
            label="Price Range"
            value={filters.priceRange}
            onChange={(e) => handleFilterChange('priceRange', e.target.value)}
            options={[
              { value: '', label: 'Any Price' },
              { value: '0-25', label: 'Under $25' },
              { value: '25-50', label: '$25 - $50' },
              { value: '50-100', label: '$50 - $100' },
              { value: '100-200', label: '$100 - $200' },
              { value: '200+', label: 'Over $200' },
            ]}
          />
        </div>

        {/* Checkboxes */}
        <div className="space-y-3 pt-4 border-t">
          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.inStock}
              onChange={(e) => handleFilterChange('inStock', e.target.checked)}
              className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-gray-700 group-hover:text-primary-600 transition-colors">
              In Stock Only
            </span>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.onSale}
              onChange={(e) => handleFilterChange('onSale', e.target.checked)}
              className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-gray-700 group-hover:text-primary-600 transition-colors">
              On Sale
            </span>
          </label>
        </div>

        {/* Reset Button */}
        {activeFilterCount > 0 && (
          <Button
            variant="outline"
            fullWidth
            onClick={handleReset}
            className="mt-4"
          >
            Reset Filters
          </Button>
        )}
      </div>
    </div>
  )
}
