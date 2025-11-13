'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { useCartStore } from '../../store/cart'
import { formatCurrency } from '@estore/utils'
import CheckoutForm from '../../components/checkout/CheckoutForm'
import { createClient } from '@/lib/supabase/client'

// Initialize Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotalPrice } = useCartStore()
  const [clientSecret, setClientSecret] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const subtotal = getTotalPrice()
  const shipping = subtotal > 75 ? 0 : 10.00
  const tax = subtotal * 0.1
  const total = subtotal + shipping + tax

  useEffect(() => {
    // Redirect if cart is empty
    if (items.length === 0) {
      router.push('/cart')
      return
    }

    // Create payment intent
    const createPaymentIntent = async () => {
      try {
        setLoading(true)
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        const response = await fetch('/api/checkout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            items: items.map(item => ({
              productId: item.productId,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
              size: item.size,
              color: item.color,
            })),
            userId: user?.id,
          }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Failed to create payment intent')
        }

        setClientSecret(data.clientSecret)
      } catch (err) {
        console.error('Error creating payment intent:', err)
        setError(err instanceof Error ? err.message : 'Failed to initialize checkout')
      } finally {
        setLoading(false)
      }
    }

    createPaymentIntent()
  }, [items, router])

  if (items.length === 0) {
    return null // Will redirect
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white py-16 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-8">
            <h2 className="text-2xl font-black text-red-900 mb-4">
              Checkout Error
            </h2>
            <p className="text-red-700 mb-6">{error}</p>
            <button
              onClick={() => router.push('/cart')}
              className="bg-black text-white px-8 py-3 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors"
            >
              BACK TO CART
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (loading || !clientSecret) {
    return (
      <div className="min-h-screen bg-white py-16 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Initializing checkout...</p>
        </div>
      </div>
    )
  }

  const appearance = {
    theme: 'stripe' as const,
    variables: {
      colorPrimary: '#000000',
      colorBackground: '#ffffff',
      colorText: '#000000',
      colorDanger: '#df1b41',
      fontFamily: 'Inter, system-ui, sans-serif',
      spacingUnit: '4px',
      borderRadius: '4px',
    },
  }

  const options = {
    clientSecret,
    appearance,
  }

  return (
    <>
      {/* HERO */}
      <section className="bg-white py-16 md:py-24 border-b">
        <div className="container mx-auto px-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter">
            CHECKOUT
          </h1>
        </div>
      </section>

      {/* CHECKOUT CONTENT */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <Elements options={options} stripe={stripePromise}>
                <CheckoutForm total={total} />
              </Elements>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 border-2 border-black p-8">
                <h2 className="text-3xl font-black mb-8 tracking-tighter">
                  ORDER SUMMARY
                </h2>

                {/* Items */}
                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-16 h-16 flex-shrink-0 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold truncate">{item.name}</h3>
                        <p className="text-xs text-gray-600">
                          {item.size && `Size: ${item.size}`}
                          {item.size && item.color && ' • '}
                          {item.color && `Color: ${item.color}`}
                        </p>
                        <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-sm font-bold">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-4 pt-6 border-t-2 border-gray-200">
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

                {/* Trust Badges */}
                <div className="mt-8 pt-8 border-t border-gray-200 space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">🔒</span>
                    Secure 256-bit SSL encryption
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">✓</span>
                    30-day money-back guarantee
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">✓</span>
                    Free returns & exchanges
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
