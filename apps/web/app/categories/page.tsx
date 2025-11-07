'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCategories() {
      const supabase = createClient()
      const { data } = await supabase
        .from('categories')
        .select('*, products(count)')
        .eq('is_active', true)
        .is('parent_id', null)
        .order('sort_order', { ascending: true })

      setCategories(data || [])
      setLoading(false)
    }
    fetchCategories()
  }, [])

  const defaultCategories = [
    {
      name: 'WOMEN',
      slug: 'women',
      description: 'Contemporary elegance',
      image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1200&h=1400&fit=crop',
    },
    {
      name: 'MEN',
      slug: 'men',
      description: 'Timeless essentials',
      image: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1200&h=1400&fit=crop',
    },
    {
      name: 'ACCESSORIES',
      slug: 'accessories',
      description: 'Refined details',
      image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=1200&h=1400&fit=crop',
    },
    {
      name: 'FOOTWEAR',
      slug: 'shoes',
      description: 'Modern classics',
      image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200&h=1400&fit=crop',
    },
  ]

  const displayCategories = categories.length > 0 ? categories : defaultCategories

  return (
    <>
      {/* HERO: Minimalist */}
      <section className="relative bg-white text-black py-32 md:py-48">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto text-center">
            <div className="mb-6">
              <span className="text-sm tracking-[0.3em] uppercase text-gray-500">Explore</span>
            </div>
            <h1 className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-black leading-none tracking-tighter mb-8">
              COLLECTIONS
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-light max-w-2xl mx-auto">
              Curated by style. Defined by quality.
            </p>
          </div>
        </div>
      </section>

      {/* CATEGORIES GRID: Two Column Layout */}
      <section className="grid md:grid-cols-2">
        {displayCategories.map((category, index) => (
          <Link
            key={category.slug || index}
            href={`/categories/${category.slug}`}
            className="relative group overflow-hidden aspect-[4/5]"
          >
            <img
              src={category.image || category.image_url}
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-12">
              <h2 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter">
                {category.name}
              </h2>
              <p className="text-xl font-light tracking-wide mb-8 text-white/90">
                {category.description}
              </p>
              <span className="inline-flex items-center border-2 border-white px-8 py-3 text-sm font-bold tracking-wider hover:bg-white hover:text-black transition-all">
                EXPLORE
              </span>
            </div>
          </Link>
        ))}
      </section>

      {/* EDITORIAL: Full-Width Statement */}
      <section className="relative h-screen flex items-center justify-center bg-black text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=1080&fit=crop&q=90"
            alt="Editorial"
            className="w-full h-full object-cover opacity-30"
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm tracking-[0.3em] uppercase text-white/60 mb-6">Collections</p>
            <h2 className="text-6xl md:text-8xl font-black mb-12 leading-none tracking-tighter">
              CURATED
              <span className="block">FOR YOU</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed max-w-2xl mx-auto mb-12">
              Every collection tells a story. Discover pieces that reflect your unique style and values.
            </p>
            <Link
              href="/products"
              className="inline-block bg-white text-black px-12 py-5 text-sm font-bold tracking-wider hover:bg-gray-100 transition-all"
            >
              SHOP ALL
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES: Three Column */}
      <section className="py-32 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-16 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-black mb-3 tracking-tight">QUALITY</h3>
              <p className="text-gray-600 font-light">
                Premium materials sourced from trusted suppliers worldwide
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-black mb-3 tracking-tight">TIMELESS</h3>
              <p className="text-gray-600 font-light">
                Designs that transcend trends and seasons
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-black mb-3 tracking-tight">SUSTAINABLE</h3>
              <p className="text-gray-600 font-light">
                Committed to ethical production and environmental responsibility
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
