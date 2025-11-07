'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Newsletter } from '@/components/ui/Newsletter'

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* HERO: Full-Screen Immersive */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <div
          className="absolute inset-0 z-0"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop&q=90"
            alt="Hero"
            className="w-full h-full object-cover scale-110"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Oversized Typography */}
        <div className="relative z-10 text-center px-4 max-w-7xl mx-auto">
          <h1 className="text-[15vw] md:text-[12vw] lg:text-[10vw] font-black text-white leading-none mb-6 tracking-tighter">
            ELEVATE
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600">
              YOUR STYLE
            </span>
          </h1>
          <p className="text-xl md:text-3xl text-white/90 font-light tracking-wide mb-12 max-w-3xl mx-auto">
            Discover curated collections that define modern luxury
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-black px-12 py-5 text-lg font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105"
          >
            EXPLORE COLLECTION
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* FEATURED CATEGORY: Split Screen */}
      <section className="grid md:grid-cols-2 min-h-screen">
        {/* Men's Section */}
        <Link href="/categories/men" className="relative group overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1200&h=1200&fit=crop&q=90"
            alt="Men"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-12 md:p-16">
            <h2 className="text-6xl md:text-8xl font-black text-white mb-4 tracking-tighter">
              MEN
            </h2>
            <p className="text-xl text-white/80 mb-6 font-light">Timeless essentials</p>
            <span className="inline-flex items-center text-white font-semibold group-hover:gap-4 transition-all">
              SHOP NOW
              <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </Link>

        {/* Women's Section */}
        <Link href="/categories/women" className="relative group overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1200&h=1200&fit=crop&q=90"
            alt="Women"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-12 md:p-16">
            <h2 className="text-6xl md:text-8xl font-black text-white mb-4 tracking-tighter">
              WOMEN
            </h2>
            <p className="text-xl text-white/80 mb-6 font-light">Contemporary elegance</p>
            <span className="inline-flex items-center text-white font-semibold group-hover:gap-4 transition-all">
              SHOP NOW
              <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </Link>
      </section>

      {/* PRODUCT SHOWCASE: Minimalist Grid */}
      <section className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">NEW ARRIVALS</p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
              THIS SEASON
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=1000&fit=crop',
                title: 'Classic Tee',
                price: '$45',
              },
              {
                img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=1000&fit=crop',
                title: 'Designer Shoes',
                price: '$120',
              },
              {
                img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&h=1000&fit=crop',
                title: 'Denim Jacket',
                price: '$89',
              },
            ].map((product, i) => (
              <Link key={i} href="/products" className="group">
                <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-gray-100">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2 tracking-tight">{product.title}</h3>
                <p className="text-lg text-gray-600">{product.price}</p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/products"
              className="inline-block border-2 border-black px-12 py-4 text-sm font-bold tracking-wider hover:bg-black hover:text-white transition-all duration-300"
            >
              VIEW ALL PRODUCTS
            </Link>
          </div>
        </div>
      </section>

      {/* BRAND STORY: Full-Width Image with Overlay Text */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=1080&fit=crop&q=90"
          alt="Brand Story"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
            DESIGNED FOR
            <span className="block">EVERYDAY LUXURY</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed max-w-2xl mx-auto mb-12">
            Every piece is crafted with meticulous attention to detail, blending timeless design with modern innovation
          </p>
          <Link
            href="/about"
            className="inline-block bg-white text-black px-10 py-4 text-sm font-bold tracking-wider hover:bg-gray-100 transition-all"
          >
            OUR STORY
          </Link>
        </div>
      </section>

      {/* COLLECTIONS: Horizontal Scroll */}
      <section className="py-32 bg-black text-white overflow-hidden">
        <div className="px-4 mb-16">
          <div className="max-w-7xl mx-auto">
            <p className="text-sm tracking-[0.3em] uppercase text-gray-400 mb-4">CURATED</p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
              SIGNATURE COLLECTIONS
            </h2>
          </div>
        </div>

        <div className="flex gap-8 pl-4 md:pl-8 overflow-x-auto scrollbar-hide">
          {[
            {
              img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop',
              title: 'SUMMER ESSENTIALS',
              items: '24 items',
            },
            {
              img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
              title: 'STREET STYLE',
              items: '18 items',
            },
            {
              img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=800&fit=crop',
              title: 'FORMAL WEAR',
              items: '32 items',
            },
            {
              img: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=600&h=800&fit=crop',
              title: 'ACCESSORIES',
              items: '45 items',
            },
          ].map((collection, i) => (
            <Link
              key={i}
              href="/products"
              className="flex-shrink-0 w-80 md:w-96 group"
            >
              <div className="relative aspect-[3/4] mb-4 overflow-hidden">
                <img
                  src={collection.img}
                  alt={collection.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-1 tracking-tight">{collection.title}</h3>
              <p className="text-gray-400">{collection.items}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL: Minimal Quote */}
      <section className="py-32 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-3xl md:text-5xl font-light leading-relaxed text-gray-900 mb-12">
            "The quality and attention to detail is unmatched. Every piece feels like it was made just for me."
          </p>
          <div>
            <p className="font-semibold text-lg">Sarah Johnson</p>
            <p className="text-gray-500">New York, NY</p>
          </div>
        </div>
      </section>

      {/* NEWSLETTER: Bold CTA */}
      <section className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <Newsletter />
        </div>
      </section>

      {/* FINAL CTA: Full-Width Bold */}
      <section className="relative h-96 flex items-center justify-center bg-black text-white">
        <div className="text-center px-4">
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">
            JOIN THE MOVEMENT
          </h2>
          <Link
            href="/auth/signup"
            className="inline-block bg-white text-black px-12 py-5 text-sm font-bold tracking-wider hover:bg-gray-100 transition-all"
          >
            CREATE ACCOUNT
          </Link>
        </div>
      </section>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  )
}
