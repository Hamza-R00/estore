'use client'

import { useEffect, useState, useMemo } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { ProductCard } from '@/components/ui/ProductCard'
import { ProductFilters } from '@/components/ui/ProductFilters'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { useCartStore } from '@/store/cart'
import { useFilterStore } from '@/store/filters'

interface Product {
  id: string
  name: string
  price: number
  sale_price?: number
  stock_quantity: number
  categories: { name: string }
  sizes?: string[]
  colors?: string[]
  images: string[]
  description?: string
  is_featured?: boolean
  is_active: boolean
  created_at: string
}

export default function ProductsPage() {
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'large'>('grid')
  const [categories, setCategories] = useState<string[]>([])

  const { addItem, setCartOpen } = useCartStore()
  const { searchQuery, selectedCategories, priceRange, sortBy, setSearchQuery } = useFilterStore()

  useEffect(() => {
    async function fetchProducts() {
      const supabase = createClient()
      const { data } = await supabase
        .from('products')
        .select('*, categories(name)')
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      setAllProducts(data || [])

      // Extract unique categories
      const uniqueCategories = Array.from(
        new Set(
          data
            ?.map((p) => p.categories?.name)
            .filter((name): name is string => !!name)
        )
      )
      setCategories(uniqueCategories)

      setLoading(false)
    }
    fetchProducts()
  }, [])

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...allProducts]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((product) =>
        selectedCategories.some(
          (cat) => product.categories?.name.toLowerCase() === cat.toLowerCase()
        )
      )
    }

    // Price range filter
    filtered = filtered.filter((product) => {
      const price = product.sale_price || product.price
      return price >= priceRange[0] && price <= priceRange[1]
    })

    // Sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => {
          const priceA = a.sale_price || a.price
          const priceB = b.sale_price || b.price
          return priceA - priceB
        })
        break
      case 'price-high':
        filtered.sort((a, b) => {
          const priceA = a.sale_price || a.price
          const priceB = b.sale_price || b.price
          return priceB - priceA
        })
        break
      case 'popular':
        // Sort by a combination of factors: newer products with potential popularity indicators
        // For now, using a simple heuristic (can be enhanced with view counts, likes, etc.)
        filtered.sort((a, b) => {
          const dateA = new Date(a.created_at).getTime()
          const dateB = new Date(b.created_at).getTime()
          // Prioritize products with sale prices as they might be popular
          const scoreA = (a.sale_price ? 1000 : 0) + (dateA / 1000000)
          const scoreB = (b.sale_price ? 1000 : 0) + (dateB / 1000000)
          return scoreB - scoreA
        })
        break
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'newest':
      default:
        filtered.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )
        break
    }

    return filtered
  }, [allProducts, searchQuery, selectedCategories, priceRange, sortBy])

  const handleAddToCart = (productId: string) => {
    const product = allProducts.find((p) => p.id === productId)
    if (!product) return

    addItem({
      id: `${Date.now()}-${Math.random()}`,
      productId: product.id,
      name: product.name,
      price: product.sale_price || product.price,
      image: product.images?.[0] || '',
      maxQuantity: product.stock_quantity || 99,
    })

    setCartOpen(true)
  }

  return (
    <>
      {/* HERO */}
      <section className="relative bg-black text-white py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <span className="text-sm tracking-[0.3em] uppercase text-gray-400">
                Collection 2025
              </span>
            </div>
            <h1 className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-black leading-none tracking-tighter mb-8">
              ALL<span className="block">PRODUCTS</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl">
              Curated selection of timeless pieces
            </p>
          </div>
        </div>
      </section>

      {/* SEARCH BAR */}
      <section className="sticky top-16 z-40 bg-white border-b border-gray-200 backdrop-blur-lg bg-white/90">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-black focus:outline-none transition-colors"
              />
            </div>

            {/* View Mode Toggle - Desktop */}
            <div className="hidden md:flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-black text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
                aria-label="Grid view"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('large')}
                className={`p-3 transition-colors ${
                  viewMode === 'large'
                    ? 'bg-black text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
                aria-label="Large view"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT WITH SIDEBAR */}
      <section className="py-8 lg:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex gap-8">
            {/* Sidebar Filter - Desktop */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <ProductFilters categories={categories} minPrice={0} maxPrice={1000} />
            </div>

            {/* Mobile Filter - Floating */}
            <div className="lg:hidden">
              <ProductFilters categories={categories} minPrice={0} maxPrice={1000} />
            </div>

            {/* Products Grid */}
            <div className="flex-1 min-w-0">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                <div className="text-sm text-gray-600 font-medium">
                  {loading ? (
                    <span className="animate-pulse">Loading...</span>
                  ) : (
                    <>
                      {filteredProducts.length}{' '}
                      {filteredProducts.length === 1 ? 'product' : 'products'} found
                    </>
                  )}
                </div>
              </div>

              {/* Products */}
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="aspect-square bg-gray-200 rounded-2xl mb-4" />
                      <div className="h-4 bg-gray-200 rounded mb-2 w-3/4" />
                      <div className="h-4 bg-gray-200 rounded w-1/2" />
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                      : 'grid grid-cols-1 sm:grid-cols-2 gap-8'
                  }
                >
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      showQuickView
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg
                      className="w-12 h-12 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    No Products Found
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Try adjusting your filters or search terms
                  </p>
                  <button
                    onClick={() => {
                      useFilterStore.getState().clearFilters()
                    }}
                    className="inline-block bg-black text-white px-8 py-3 rounded-xl text-sm font-bold tracking-wider hover:bg-gray-800 transition-all transform hover:scale-105"
                  >
                    RESET FILTERS
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
