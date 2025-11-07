'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { formatCurrency } from '@estore/utils'
import { format } from 'date-fns'
import { CheckCircleIcon, TruckIcon, ClockIcon } from '@heroicons/react/24/outline'

interface OrderDetail {
  id: number
  order_number: string
  status: string
  total_amount: number
  subtotal: number
  shipping_cost: number
  tax_amount: number
  created_at: string
  shipping_address: any
  order_items: Array<{
    quantity: number
    price: number
    products: {
      name: string
      images: string[]
    }
  }>
}

const statusSteps = [
  { key: 'pending', label: 'Order Placed', icon: CheckCircleIcon },
  { key: 'processing', label: 'Processing', icon: ClockIcon },
  { key: 'shipped', label: 'Shipped', icon: TruckIcon },
  { key: 'delivered', label: 'Delivered', icon: CheckCircleIcon },
]

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [order, setOrder] = useState<OrderDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
          router.push('/auth/login')
          return
        }

        const { data, error } = await supabase
          .from('orders')
          .select(`
            *,
            order_items (
              *,
              products (*)
            )
          `)
          .eq('id', params.id)
          .eq('user_id', user.id)
          .single()

        if (error) throw error

        setOrder(data)
      } catch (err) {
        console.error('Error fetching order:', err)
        setError('Failed to load order details')
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
  }, [params.id, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-white py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-black"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-white py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-black text-red-900 mb-4">Order Not Found</h2>
            <p className="text-red-700 mb-6">{error || 'This order does not exist'}</p>
            <Link
              href="/orders"
              className="inline-block bg-black text-white px-8 py-3 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors"
            >
              BACK TO ORDERS
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const currentStepIndex = statusSteps.findIndex((step) => step.key === order.status)

  return (
    <>
      {/* Hero */}
      <section className="bg-white py-16 md:py-24 border-b">
        <div className="container mx-auto px-4 max-w-6xl">
          <Link
            href="/orders"
            className="inline-flex items-center text-sm font-semibold hover:underline mb-6"
          >
            ← Back to Orders
          </Link>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
            ORDER #{order.id.toString().padStart(6, '0')}
          </h1>
          <p className="text-gray-600 mt-4">
            Placed on {format(new Date(order.created_at), 'MMMM d, yyyy')}
          </p>
        </div>
      </section>

      {/* Order Content */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          {/* Order Status Timeline */}
          <div className="mb-12">
            <h2 className="text-2xl font-black mb-8 tracking-tight">ORDER STATUS</h2>
            <div className="relative">
              {/* Progress Line */}
              <div className="absolute left-0 top-8 w-full h-1 bg-gray-200">
                <div
                  className="h-full bg-black transition-all duration-500"
                  style={{
                    width: `${((currentStepIndex + 1) / statusSteps.length) * 100}%`,
                  }}
                />
              </div>

              {/* Steps */}
              <div className="relative flex justify-between">
                {statusSteps.map((step, index) => {
                  const isCompleted = index <= currentStepIndex
                  const Icon = step.icon

                  return (
                    <div key={step.key} className="flex flex-col items-center">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-colors ${
                          isCompleted
                            ? 'bg-black text-white'
                            : 'bg-gray-200 text-gray-400'
                        }`}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <p
                        className={`text-xs md:text-sm font-bold text-center ${
                          isCompleted ? 'text-black' : 'text-gray-400'
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Order Items */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-black mb-6 tracking-tight">ORDER ITEMS</h2>
              <div className="space-y-4">
                {order.order_items.map((item, index) => (
                  <div
                    key={index}
                    className="flex gap-4 p-4 border-2 border-gray-200 hover:border-black transition-colors"
                  >
                    <div className="w-24 h-24 flex-shrink-0 bg-gray-100 relative">
                      {item.products.images?.[0] && (
                        <Image
                          src={item.products.images[0]}
                          alt={item.products.name}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-black mb-2">{item.products.name}</h3>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                      <p className="text-sm font-bold mt-2">
                        {formatCurrency(item.price)} each
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary & Info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Order Summary */}
              <div className="border-2 border-black p-6">
                <h2 className="text-2xl font-black mb-6 tracking-tight">SUMMARY</h2>
                <div className="space-y-4">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span className="font-bold">
                      {formatCurrency(order.subtotal || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span className="font-bold">
                      {order.shipping_cost
                        ? formatCurrency(order.shipping_cost)
                        : 'FREE'}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Tax</span>
                    <span className="font-bold">
                      {formatCurrency(order.tax_amount || 0)}
                    </span>
                  </div>
                  <div className="border-t-2 border-black pt-4">
                    <div className="flex justify-between text-2xl font-black">
                      <span>TOTAL</span>
                      <span>{formatCurrency(order.total_amount)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              {order.shipping_address && (
                <div className="border-2 border-gray-200 p-6">
                  <h3 className="text-lg font-black mb-4 tracking-tight">
                    SHIPPING ADDRESS
                  </h3>
                  <div className="text-sm text-gray-700 space-y-1">
                    <p className="font-semibold">{order.shipping_address.name}</p>
                    <p>{order.shipping_address.line1}</p>
                    {order.shipping_address.line2 && (
                      <p>{order.shipping_address.line2}</p>
                    )}
                    <p>
                      {order.shipping_address.city}, {order.shipping_address.state}{' '}
                      {order.shipping_address.postal_code}
                    </p>
                    <p>{order.shipping_address.country}</p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-3">
                <button className="w-full bg-black text-white py-4 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors">
                  TRACK SHIPMENT
                </button>
                <Link
                  href="/contact"
                  className="block w-full text-center border-2 border-black text-black py-4 text-sm font-bold tracking-wider hover:bg-black hover:text-white transition-all"
                >
                  CONTACT SUPPORT
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
