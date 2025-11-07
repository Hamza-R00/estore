'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { ProductCard } from '@/components/ui/ProductCard'

export default function DealsPage() {
  const [saleProducts, setSaleProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProducts() {
      const supabase = createClient()
      const { data } = await supabase
        .from('products')
        .select('*')
        .not('sale_price', 'is', null)
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      setSaleProducts(data || [])
      setLoading(false)
    }
    fetchProducts()
  }, [])

  return (
    <>
      {/* HERO: Bold & Impactful */}
      <section className="relative bg-black text-white min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&h=1080&fit=crop&q=90"
            alt="Sale"
            className="w-full h-full object-cover opacity-30"
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-32">
          <div className="max-w-7xl mx-auto text-center">
            <div className="mb-8">
              <span className="inline-block text-sm tracking-[0.3em] uppercase text-gray-400 mb-4">
                Limited Time
              </span>
            </div>

            <h1 className="text-[15vw] md:text-[12vw] lg:text-[9vw] font-black leading-none tracking-tighter mb-8">
              SALE
            </h1>

            <div className="flex items-center justify-center gap-6 mb-12">
              <div className="text-center">
                <div className="text-5xl md:text-7xl font-black mb-2">UP TO</div>
              </div>
              <div className="text-center">
                <div className="text-[15vw] md:text-[12vw] lg:text-[10vw] font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                  70%
                </div>
              </div>
              <div className="text-center">
                <div className="text-5xl md:text-7xl font-black mb-2">OFF</div>
              </div>
            </div>

            <p className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto mb-12">
              Curated selection from past collections. Limited stock available.
            </p>

            <a
              href="#deals"
              className="inline-block bg-white text-black px-12 py-5 text-sm font-bold tracking-wider hover:bg-gray-100 transition-all"
            >
              SHOP SALE
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* CATEGORIES: Split Screen */}
      <section className="grid md:grid-cols-2 min-h-screen">
        {/* Women's Sale */}
        <div className="relative group overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1200&h=1200&fit=crop&q=90"
            alt="Women"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-12">
            <div className="mb-4 px-6 py-2 border border-white/50 text-xs tracking-[0.3em] uppercase">
              Women
            </div>
            <h2 className="text-7xl md:text-9xl font-black mb-6 tracking-tighter">
              50%
            </h2>
            <p className="text-xl font-light tracking-wide mb-8">Select styles</p>
            <Link
              href="/categories/women"
              className="inline-block bg-white text-black px-10 py-4 text-sm font-bold tracking-wider hover:bg-gray-100 transition-all"
            >
              SHOP WOMEN
            </Link>
          </div>
        </div>

        {/* Men's Sale */}
        <div className="relative group overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1200&h=1200&fit=crop&q=90"
            alt="Men"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-12">
            <div className="mb-4 px-6 py-2 border border-white/50 text-xs tracking-[0.3em] uppercase">
              Men
            </div>
            <h2 className="text-7xl md:text-9xl font-black mb-6 tracking-tighter">
              40%
            </h2>
            <p className="text-xl font-light tracking-wide mb-8">Select styles</p>
            <Link
              href="/categories/men"
              className="inline-block bg-white text-black px-10 py-4 text-sm font-bold tracking-wider hover:bg-gray-100 transition-all"
            >
              SHOP MEN
            </Link>
          </div>
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section id="deals" className="py-32 px-4 bg-white">
        <div className="container mx-auto">
          <div className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">Final Reductions</p>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
                  SALE ITEMS
                </h2>
              </div>
              <select className="hidden md:block px-6 py-3 border-2 border-black text-sm font-bold tracking-wider focus:outline-none focus:ring-2 focus:ring-black">
                <option>HIGHEST DISCOUNT</option>
                <option>PRICE: LOW TO HIGH</option>
                <option>PRICE: HIGH TO LOW</option>
                <option>NEWEST FIRST</option>
              </select>
            </div>
            <div className="text-sm text-gray-600">
              {saleProducts.length} {saleProducts.length === 1 ? 'item' : 'items'} on sale
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[3/4] bg-gray-200 mb-4" />
                  <div className="h-4 bg-gray-200 mb-2 w-3/4" />
                  <div className="h-4 bg-gray-200 w-1/2" />
                </div>
              ))}
            </div>
          ) : saleProducts && saleProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
              {saleProducts.map((product) => (
                <ProductCard key={product.id} product={product} showQuickView />
              ))}
            </div>
          ) : (
            <div className="text-center py-32">
              <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <svg
                  className="w-16 h-16 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                  />
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">No Deals Available</h3>
              <p className="text-gray-600 text-lg mb-8">Check back soon for amazing offers</p>
              <Link
                href="/products"
                className="inline-block bg-black text-white px-10 py-4 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors"
              >
                BROWSE FULL COLLECTION
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* EDITORIAL: Full-Width */}
      <section className="relative h-[60vh] flex items-center justify-center bg-gray-50">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=1080&fit=crop&q=90"
            alt="Editorial"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
            LAST CHANCE
          </h2>
          <p className="text-xl md:text-2xl text-white/90 font-light mb-12">
            Final reductions on selected pieces. Once they're gone, they're gone.
          </p>
          <Link
            href="#deals"
            className="inline-block bg-white text-black px-10 py-4 text-sm font-bold tracking-wider hover:bg-gray-100 transition-all"
          >
            SHOP NOW
          </Link>
        </div>
      </section>
    </>
  )
}
