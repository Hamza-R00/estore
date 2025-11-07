'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { formatCurrency } from '@estore/utils'
import { useParams } from 'next/navigation'

export default function ProductDetailPage() {
  const params = useParams()
  const [product, setProduct] = useState<any>(null)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProduct() {
      const supabase = createClient()
      const { data } = await supabase
        .from('products')
        .select('*, categories(name)')
        .eq('id', params.id)
        .single()

      setProduct(data)
      setLoading(false)
    }
    fetchProduct()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-black tracking-tighter">LOADING...</div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">NOT FOUND</h1>
          <Link href="/products" className="text-sm tracking-wider hover:underline">
            ← BACK TO PRODUCTS
          </Link>
        </div>
      </div>
    )
  }

  const defaultImages = [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&h=1400&fit=crop',
    'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=1200&h=1400&fit=crop',
  ]
  const images = product.images || defaultImages
  const sizes = product.sizes || ['XS', 'S', 'M', 'L', 'XL']
  const colors = product.colors || ['Black', 'White', 'Gray']

  return (
    <>
      {/* PRODUCT DETAIL: Split Layout */}
      <section className="grid md:grid-cols-2 min-h-screen">
        {/* Images */}
        <div className="relative bg-gray-50">
          <div className="sticky top-16">
            <div className="aspect-[3/4]">
              <img
                src={images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-8 md:p-16 flex items-center">
          <div className="max-w-xl">
            {product.categories && (
              <span className="inline-block text-sm tracking-[0.2em] uppercase text-gray-500 mb-6">
                {product.categories.name}
              </span>
            )}

            <h1 className="text-5xl md:text-6xl font-black mb-8 tracking-tighter leading-none">
              {product.name}
            </h1>

            <div className="mb-8">
              {product.sale_price ? (
                <div className="flex items-baseline gap-4">
                  <span className="text-4xl font-black">
                    {formatCurrency(product.sale_price)}
                  </span>
                  <span className="text-2xl text-gray-400 line-through">
                    {formatCurrency(product.price)}
                  </span>
                </div>
              ) : (
                <span className="text-4xl font-black">
                  {formatCurrency(product.price)}
                </span>
              )}
            </div>

            <p className="text-lg text-gray-700 font-light leading-relaxed mb-12">
              {product.description || 'Premium quality crafted with meticulous attention to detail. A timeless piece designed to elevate your wardrobe.'}
            </p>

            {/* Size Selection */}
            <div className="mb-8">
              <label className="block text-sm font-bold tracking-wider uppercase text-gray-900 mb-4">
                Size
              </label>
              <div className="flex flex-wrap gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 border-2 transition-all font-bold ${
                      selectedSize === size
                        ? 'border-black bg-black text-white'
                        : 'border-black hover:bg-black hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="mb-12">
              <label className="block text-sm font-bold tracking-wider uppercase text-gray-900 mb-4">
                Color
              </label>
              <div className="flex flex-wrap gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-6 py-3 border-2 transition-all font-bold ${
                      selectedColor === color
                        ? 'border-black bg-black text-white'
                        : 'border-black hover:bg-black hover:text-white'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-12">
              <label className="block text-sm font-bold tracking-wider uppercase text-gray-900 mb-4">
                Quantity
              </label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 border-2 border-black hover:bg-black hover:text-white transition-all font-bold"
                >
                  −
                </button>
                <span className="text-2xl font-black w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 border-2 border-black hover:bg-black hover:text-white transition-all font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button className="w-full bg-black text-white py-6 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors mb-6">
              ADD TO CART
            </button>

            {/* Features */}
            <div className="pt-8 border-t border-gray-200 space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <span className="mr-2">✓</span>
                Free shipping on orders over $75
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <span className="mr-2">✓</span>
                30-day returns
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <span className="mr-2">✓</span>
                Secure checkout
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MORE IMAGES: Grid */}
      {images.length > 1 && (
        <section className="grid md:grid-cols-2">
          {images.slice(1).map((image, index) => (
            <div key={index} className="aspect-square">
              <img
                src={image}
                alt={`${product.name} ${index + 2}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </section>
      )}
    </>
  )
}
