'use client'

import { useState, useEffect, useRef } from 'react'
import { XMarkIcon, FunnelIcon, CheckIcon } from '@heroicons/react/24/outline'
import { useFilterStore, sortOptions } from '@/store/filters'

interface ProductFiltersProps {
  categories: string[]
  onApply?: () => void
  minPrice?: number
  maxPrice?: number
}

export function ProductFilters({
  categories,
  onApply,
  minPrice = 0,
  maxPrice = 1000,
}: ProductFiltersProps) {
  const {
    selectedCategories,
    priceRange,
    sortBy,
    isFiltersOpen,
    toggleCategory,
    setPriceRange,
    setSortBy,
    setFiltersOpen,
    clearFilters,
    applyFilters,
  } = useFilterStore()

  const [localPriceRange, setLocalPriceRange] = useState<[number, number]>(priceRange)
  const filterButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setLocalPriceRange(priceRange)
  }, [priceRange])

  // Escape key handler for closing drawer
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFiltersOpen) {
        setFiltersOpen(false)
        // Restore focus to the button that opened the drawer
        filterButtonRef.current?.focus()
      }
    }

    if (isFiltersOpen) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isFiltersOpen, setFiltersOpen])

  const handlePriceMinChange = (value: number) => {
    const newMin = Math.min(value, localPriceRange[1] - 10)
    setLocalPriceRange([newMin, localPriceRange[1]])
  }

  const handlePriceMaxChange = (value: number) => {
    const newMax = Math.max(value, localPriceRange[0] + 10)
    setLocalPriceRange([localPriceRange[0], newMax])
  }

  const handleApply = () => {
    setPriceRange(localPriceRange)
    applyFilters()
    onApply?.()
  }

  const handleClear = () => {
    setLocalPriceRange([minPrice, maxPrice])
    clearFilters()
  }

  const activeFiltersCount =
    selectedCategories.length +
    (priceRange[0] !== minPrice || priceRange[1] !== maxPrice ? 1 : 0)

  return (
    <>
      {/* Mobile Filter Toggle Button - Bottom Left FAB (matches drawer direction) */}
      <button
        ref={filterButtonRef}
        onClick={() => setFiltersOpen(true)}
        className="lg:hidden fixed bottom-6 left-6 z-50 bg-black text-white p-4 rounded-full shadow-2xl hover:bg-gray-800 transition-all duration-200 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-black focus:ring-offset-2"
        aria-label="Open filters"
      >
        <div className="relative">
          <FunnelIcon className="w-6 h-6" />
          {activeFiltersCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-secondary-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </div>
      </button>

      {/* Overlay for Mobile - with backdrop blur */}
      {isFiltersOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm transition-opacity duration-200"
          onClick={() => {
            setFiltersOpen(false)
            // Restore focus to the FAB button
            filterButtonRef.current?.focus()
          }}
          aria-hidden="true"
        />
      )}

      {/* Filter Sidebar/Drawer */}
      <aside
        className={`
          fixed lg:sticky
          top-0 left-0
          h-screen lg:h-auto
          w-80 lg:w-full
          bg-white shadow-2xl lg:shadow-lg rounded-none lg:rounded-2xl
          z-[70] lg:z-0
          overflow-y-auto
          transition-transform duration-300 ease-out
          ${isFiltersOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        aria-label="Product filters"
      >
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <FunnelIcon className="w-5 h-5 text-gray-900" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                {activeFiltersCount > 0 && (
                  <p className="text-xs text-gray-500">
                    {activeFiltersCount} active
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={() => {
                setFiltersOpen(false)
                // Restore focus to the FAB button
                filterButtonRef.current?.focus()
              }}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
              aria-label="Close filters"
            >
              <XMarkIcon className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Sort By Dropdown */}
          <div className="space-y-3">
            <label
              htmlFor="sort-select"
              className="block text-sm font-semibold text-gray-900 uppercase tracking-wider"
            >
              Sort By
            </label>
            <div className="relative">
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-lg text-gray-900 font-medium appearance-none cursor-pointer
                           focus:outline-none focus:border-black focus:ring-2 focus:ring-black focus:ring-offset-2
                           transition-all duration-150
                           hover:border-gray-300"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {/* Custom dropdown arrow */}
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                <svg
                  className="w-4 h-4"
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
              </div>
            </div>
          </div>

          {/* Categories Checkboxes */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-900 uppercase tracking-wider">
              Categories
            </label>
            <div className="space-y-2">
              {categories.length > 0 ? (
                categories.map((category) => {
                  const isSelected = selectedCategories.includes(category)
                  return (
                    <label
                      key={category}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-150 group"
                    >
                      <div className="relative flex items-center justify-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleCategory(category)}
                          className="sr-only peer"
                        />
                        <div
                          className={`
                            w-5 h-5 border-2 rounded transition-all duration-150
                            flex items-center justify-center
                            ${
                              isSelected
                                ? 'bg-black border-black'
                                : 'bg-white border-gray-300 group-hover:border-gray-400'
                            }
                          `}
                        >
                          {isSelected && (
                            <CheckIcon className="w-3.5 h-3.5 text-white" />
                          )}
                        </div>
                      </div>
                      <span
                        className={`
                          flex-1 text-sm font-medium capitalize transition-colors duration-150
                          ${isSelected ? 'text-gray-900' : 'text-gray-600 group-hover:text-gray-900'}
                        `}
                      >
                        {category}
                      </span>
                    </label>
                  )
                })
              ) : (
                <p className="text-sm text-gray-500 italic p-3 bg-gray-50 rounded-lg">
                  No categories available
                </p>
              )}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-900 uppercase tracking-wider">
              Price Range
            </label>

            {/* Price Display */}
            <div className="flex items-center justify-between px-2">
              <div className="text-center">
                <span className="text-xs text-gray-500 block mb-1">Min</span>
                <span className="text-lg font-bold text-gray-900">
                  ${localPriceRange[0]}
                </span>
              </div>
              <div className="h-px w-8 bg-gray-300" />
              <div className="text-center">
                <span className="text-xs text-gray-500 block mb-1">Max</span>
                <span className="text-lg font-bold text-gray-900">
                  ${localPriceRange[1]}
                </span>
              </div>
            </div>

            {/* Dual Range Slider */}
            <div className="relative pt-6 pb-4">
              {/* Track Background */}
              <div className="absolute top-1/2 left-0 right-0 h-2 bg-gray-200 rounded-full -translate-y-1/2" />

              {/* Active Range Track */}
              <div
                className="absolute top-1/2 h-2 bg-black rounded-full -translate-y-1/2 transition-all duration-150"
                style={{
                  left: `${((localPriceRange[0] - minPrice) / (maxPrice - minPrice)) * 100}%`,
                  right: `${100 - ((localPriceRange[1] - minPrice) / (maxPrice - minPrice)) * 100}%`,
                }}
              />

              {/* Min Range Input */}
              <input
                type="range"
                min={minPrice}
                max={maxPrice}
                step={10}
                value={localPriceRange[0]}
                onChange={(e) => handlePriceMinChange(parseInt(e.target.value))}
                className="absolute w-full appearance-none bg-transparent pointer-events-auto cursor-pointer z-10 range-input"
                aria-label="Minimum price"
              />

              {/* Max Range Input */}
              <input
                type="range"
                min={minPrice}
                max={maxPrice}
                step={10}
                value={localPriceRange[1]}
                onChange={(e) => handlePriceMaxChange(parseInt(e.target.value))}
                className="absolute w-full appearance-none bg-transparent pointer-events-auto cursor-pointer z-10 range-input"
                aria-label="Maximum price"
              />
            </div>

            {/* Manual Input Fields */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="min-price" className="block text-xs text-gray-600 mb-1.5 font-medium">
                  Min Price
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                    $
                  </span>
                  <input
                    id="min-price"
                    type="number"
                    min={minPrice}
                    max={localPriceRange[1] - 10}
                    step={10}
                    value={localPriceRange[0]}
                    onChange={(e) => handlePriceMinChange(parseInt(e.target.value) || minPrice)}
                    className="w-full pl-7 pr-3 py-2.5 bg-white border-2 border-gray-200 rounded-lg text-gray-900 font-medium text-sm
                               focus:outline-none focus:border-black focus:ring-2 focus:ring-black focus:ring-offset-2
                               transition-all duration-150"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="max-price" className="block text-xs text-gray-600 mb-1.5 font-medium">
                  Max Price
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                    $
                  </span>
                  <input
                    id="max-price"
                    type="number"
                    min={localPriceRange[0] + 10}
                    max={maxPrice}
                    step={10}
                    value={localPriceRange[1]}
                    onChange={(e) => handlePriceMaxChange(parseInt(e.target.value) || maxPrice)}
                    className="w-full pl-7 pr-3 py-2.5 bg-white border-2 border-gray-200 rounded-lg text-gray-900 font-medium text-sm
                               focus:outline-none focus:border-black focus:ring-2 focus:ring-black focus:ring-offset-2
                               transition-all duration-150"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4 border-t border-gray-200">
            <button
              onClick={handleApply}
              className="w-full py-3.5 bg-black text-white font-bold rounded-lg
                         hover:bg-gray-800 active:bg-gray-900
                         transition-all duration-150 transform active:scale-[0.98]
                         focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
            >
              Apply Filters
            </button>
            <button
              onClick={handleClear}
              className="w-full py-3.5 bg-white text-gray-700 font-semibold rounded-lg border-2 border-gray-200
                         hover:bg-gray-50 hover:border-gray-300 active:bg-gray-100
                         transition-all duration-150 transform active:scale-[0.98]
                         focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
            >
              Clear All
            </button>
          </div>
        </div>
      </aside>

      {/* Custom Range Slider Styles */}
      <style jsx>{`
        .range-input::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: #000;
          border: 3px solid #fff;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          position: relative;
          transition: all 150ms ease-out;
        }

        .range-input::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: #000;
          border: 3px solid #fff;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          position: relative;
          transition: all 150ms ease-out;
        }

        .range-input:hover::-webkit-slider-thumb {
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
        }

        .range-input:hover::-moz-range-thumb {
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
        }

        .range-input:focus::-webkit-slider-thumb {
          box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.1);
        }

        .range-input:focus::-moz-range-thumb {
          box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.1);
        }

        .range-input:focus {
          outline: none;
        }

        /* Hide default track for clean dual-slider appearance */
        .range-input::-webkit-slider-runnable-track {
          background: transparent;
        }

        .range-input::-moz-range-track {
          background: transparent;
        }
      `}</style>
    </>
  )
}
