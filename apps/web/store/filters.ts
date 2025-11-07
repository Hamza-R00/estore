import { create } from 'zustand'

export interface FilterState {
  searchQuery: string
  selectedCategories: string[]
  priceRange: [number, number]
  sortBy: string
  isFiltersOpen: boolean
  setSearchQuery: (query: string) => void
  toggleCategory: (category: string) => void
  setPriceRange: (range: [number, number]) => void
  setSortBy: (sort: string) => void
  setFiltersOpen: (open: boolean) => void
  clearFilters: () => void
  applyFilters: () => void
}

const defaultState = {
  searchQuery: '',
  selectedCategories: [],
  priceRange: [0, 1000] as [number, number],
  sortBy: 'newest',
  isFiltersOpen: false,
}

// Valid sort options
export const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'popular', label: 'Popular' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
] as const

export const useFilterStore = create<FilterState>((set) => ({
  ...defaultState,
  setSearchQuery: (query) => set({ searchQuery: query }),
  toggleCategory: (category) =>
    set((state) => {
      const isSelected = state.selectedCategories.includes(category)
      return {
        selectedCategories: isSelected
          ? state.selectedCategories.filter((c) => c !== category)
          : [...state.selectedCategories, category],
      }
    }),
  setPriceRange: (range) => set({ priceRange: range }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setFiltersOpen: (open) => set({ isFiltersOpen: open }),
  clearFilters: () => set(defaultState),
  applyFilters: () => set({ isFiltersOpen: false }),
}))
