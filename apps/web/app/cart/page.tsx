'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { formatCurrency } from '@estore/utils'
import { useCartStore } from '../../store/cart'
import Image from 'next/image'
import { TrashIcon } from '@heroicons/react/24/outline'

export default function CartPage() {
  const router = useRouter()
  const { items, updateQuantity, removeItem, getTotalPrice } = useCartStore()

  const subtotal = getTotalPrice()
  const shipping = subtotal > 75 ? 0 : 10.00
  const tax = subtotal * 0.1
  const total = subtotal + shipping + tax

  const handleCheckout = () => {
    if (items.length > 0) {
      router.push('/checkout')
    }
  }

  return (
    <>
      {/* HERO: Minimal */}
      <section className="bg-white py-16 md:py-24 border-b">
        <div className="container mx-auto px-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter">
            CART
          </h1>
        </div>
      </section>

      {/* CART CONTENT */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-8">
              {items.length > 0 ? (
                items.map((item) => (
                  <div key={item.id} className="flex gap-6 pb-8 border-b border-gray-200">
                    <div className="w-32 h-32 flex-shrink-0 overflow-hidden relative">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-xl font-black mb-2 tracking-tight">{item.name}</h3>
                          <div className="text-sm text-gray-600 space-x-3">
                            {item.size && (
                              <>
                                <span>SIZE: {item.size}</span>
                                {item.color && <span>•</span>}
                              </>
                            )}
                            {item.color && <span>COLOR: {item.color}</span>}
                          </div>
                          <div className="text-sm text-gray-500 mt-1">
                            {formatCurrency(item.price)} each
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors"
                          aria-label="Remove item"
                        >
                          <TrashIcon className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 border border-black hover:bg-black hover:text-white transition-all font-bold text-sm"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="text-lg font-bold w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.maxQuantity}
                            className="w-8 h-8 border border-black hover:bg-black hover:text-white transition-all font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <div className="text-xl font-black">
                            {formatCurrency(item.price * item.quantity)}
                          </div>
                          {item.quantity >= item.maxQuantity && (
                            <div className="text-xs text-red-600 mt-1">
                              Max quantity reached
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20">
                  <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
                    <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-black mb-4 tracking-tight">CART IS EMPTY</h3>
                  <p className="text-gray-600 mb-8">Add items to get started</p>
                  <Link
                    href="/products"
                    className="inline-block bg-black text-white px-12 py-5 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors"
                  >
                    SHOP NOW
                  </Link>
                </div>
              )}
            </div>

            {/* Order Summary */}
            {items.length > 0 && (
              <div className="lg:col-span-1">
                <div className="sticky top-24 border-2 border-black p-8">
                  <h2 className="text-3xl font-black mb-8 tracking-tighter">
                    SUMMARY
                  </h2>

                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal</span>
                      <span className="font-bold">{formatCurrency(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Shipping</span>
                      <span className="font-bold">
                        {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                      </span>
                    </div>
                    {shipping > 0 && subtotal > 0 && subtotal < 75 && (
                      <div className="text-xs text-blue-600">
                        Add {formatCurrency(75 - subtotal)} more for free shipping!
                      </div>
                    )}
                    <div className="flex justify-between text-gray-700">
                      <span>Tax</span>
                      <span className="font-bold">{formatCurrency(tax)}</span>
                    </div>
                    <div className="border-t-2 border-black pt-4">
                      <div className="flex justify-between text-2xl font-black">
                        <span>TOTAL</span>
                        <span>{formatCurrency(total)}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full bg-black text-white py-5 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors mb-4"
                  >
                    CHECKOUT
                  </button>

                  <Link
                    href="/products"
                    className="block w-full text-center border-2 border-black text-black py-5 text-sm font-bold tracking-wider hover:bg-black hover:text-white transition-all"
                  >
                    CONTINUE SHOPPING
                  </Link>

                  {/* Promo Code */}
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <label className="block text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                      Promo Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="CODE"
                        className="flex-1 px-0 py-3 border-0 border-b-2 border-black focus:outline-none bg-transparent font-semibold"
                      />
                      <button className="px-6 py-3 bg-black text-white text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors">
                        APPLY
                      </button>
                    </div>
                  </div>

                  {/* Trust Badges */}
                  <div className="mt-8 pt-8 border-t border-gray-200 space-y-3">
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
            )}
          </div>
        </div>
      </section>
    </>
  )
}
