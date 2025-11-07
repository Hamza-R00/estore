'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { ProductCard } from '@/components/ui/ProductCard'

export default function NewArrivalsPage() {
  const [newProducts, setNewProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProducts() {
      const supabase = createClient()
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(20)

      setNewProducts(data || [])
      setLoading(false)
    }
    fetchProducts()
  }, [])

  return (
    <>
      {/* HERO: Minimalist with Bold Typography */}
      <section className="relative bg-white text-black py-32 md:py-48 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-black rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-black rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <span className="text-sm tracking-[0.3em] uppercase text-gray-500">Spring 2025</span>
            </div>
            <h1 className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-black leading-none tracking-tighter mb-8">
              NEW
              <span className="block">ARRIVALS</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-light max-w-2xl mb-12">
              Latest pieces from our Spring collection. Available now.
            </p>
            <a
              href="#products"
              className="inline-block bg-black text-white px-12 py-5 text-sm font-bold tracking-wider hover:bg-gray-800 transition-all"
            >
              SHOP NEW IN
            </a>
          </div>
        </div>
      </section>

      {/* FEATURED: Large Image Grid */}
      <section className="grid md:grid-cols-2 gap-0">
        <div className="relative aspect-square overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&h=1200&fit=crop"
            alt="Featured 1"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-12 left-12 right-12 text-white">
            <div className="mb-3 px-4 py-1 bg-white/20 backdrop-blur-sm border border-white/30 w-fit text-xs tracking-[0.3em] uppercase">
              Just In
            </div>
            <h3 className="text-4xl md:text-5xl font-black mb-3 tracking-tighter">Premium Basics</h3>
            <p className="text-lg text-white/90 font-light">Essential pieces, refined</p>
          </div>
        </div>

        <div className="grid grid-rows-2 gap-0">
          <div className="relative overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=600&fit=crop"
              alt="Featured 2"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
              <div>
                <h3 className="text-4xl font-black mb-2 tracking-tight">FOOTWEAR</h3>
                <p className="text-white/90">New season styles</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&h=600&fit=crop"
              alt="Featured 3"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
              <div>
                <h3 className="text-4xl font-black mb-2 tracking-tight">OUTERWEAR</h3>
                <p className="text-white/90">Contemporary cuts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL NEW PRODUCTS */}
      <section id="products" className="py-32 px-4 bg-white">
        <div className="container mx-auto">
          <div className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">Latest Drops</p>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
                  ALL NEW
                </h2>
              </div>
              <select className="hidden md:block px-6 py-3 border-2 border-black text-sm font-bold tracking-wider focus:outline-none focus:ring-2 focus:ring-black">
                <option>NEWEST FIRST</option>
                <option>PRICE: LOW TO HIGH</option>
                <option>PRICE: HIGH TO LOW</option>
                <option>MOST POPULAR</option>
              </select>
            </div>
            <div className="text-sm text-gray-600">
              {newProducts.length} new {newProducts.length === 1 ? 'item' : 'items'}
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
          ) : newProducts && newProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
              {newProducts.map((product) => (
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
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">Coming Soon</h3>
              <p className="text-gray-600 text-lg mb-8">New products are on their way</p>
              <Link
                href="/products"
                className="inline-block bg-black text-white px-10 py-4 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors"
              >
                BROWSE ALL PRODUCTS
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* EDITORIAL: Full-Width Statement */}
      <section className="relative h-screen flex items-center justify-center bg-black text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&h=1080&fit=crop&q=90"
            alt="Editorial"
            className="w-full h-full object-cover opacity-40"
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm tracking-[0.3em] uppercase text-white/60 mb-6">Philosophy</p>
            <h2 className="text-6xl md:text-8xl font-black mb-12 leading-none tracking-tighter">
              MODERN
              <span className="block">CLASSICS</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed max-w-2xl mx-auto mb-12">
              Designs that honor tradition while embracing innovation. Pieces meant to last beyond seasons.
            </p>
            <Link
              href="/about"
              className="inline-block bg-white text-black px-10 py-4 text-sm font-bold tracking-wider hover:bg-gray-100 transition-all"
            >
              OUR APPROACH
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES: Three Column */}
      <section className="grid md:grid-cols-3 min-h-[70vh]">
        {[
          {
            title: 'READY TO WEAR',
            img: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=800&h=1000&fit=crop',
            href: '/categories/clothing',
          },
          {
            title: 'ACCESSORIES',
            img: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&h=1000&fit=crop',
            href: '/categories/accessories',
          },
          {
            title: 'FOOTWEAR',
            img: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=1000&fit=crop',
            href: '/categories/shoes',
          },
        ].map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className="relative group overflow-hidden"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
              <h3 className="text-4xl md:text-5xl font-black tracking-tighter">
                {item.title}
              </h3>
            </div>
          </Link>
        ))}
      </section>
    </>
  )
}
