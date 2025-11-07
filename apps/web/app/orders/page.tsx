'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { formatCurrency } from '@estore/utils'
import { format } from 'date-fns'

interface Order {
  id: number
  order_number: string
  status: string
  total_amount: number
  created_at: string
  order_items: any[]
}

const statusStyles = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  refunded: 'bg-gray-100 text-gray-800',
}

export default function OrdersPage() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchOrders = async () => {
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
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })

        if (error) throw error

        setOrders(data || [])
      } catch (err) {
        console.error('Error fetching orders:', err)
        setError('Failed to load orders')
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [router])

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

  return (
    <>
      {/* Hero */}
      <section className="bg-white py-16 md:py-24 border-b">
        <div className="container mx-auto px-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter">
            MY ORDERS
          </h1>
        </div>
      </section>

      {/* Orders List */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {orders.length === 0 ? (
            <div className="text-center py-20">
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
                    strokeWidth={1}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">
                NO ORDERS YET
              </h3>
              <p className="text-gray-600 mb-8">
                Start shopping to see your orders here
              </p>
              <Link
                href="/products"
                className="inline-block bg-black text-white px-12 py-5 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors"
              >
                SHOP NOW
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border-2 border-black p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-black mb-2">
                        Order #{order.id.toString().padStart(6, '0')}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Placed on {format(new Date(order.created_at), 'MMMM d, yyyy')}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 mt-4 md:mt-0">
                      <span
                        className={`px-4 py-2 text-xs font-bold tracking-wider uppercase rounded ${
                          statusStyles[order.status as keyof typeof statusStyles] ||
                          'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {order.status}
                      </span>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Total</div>
                        <div className="text-2xl font-black">
                          {formatCurrency(order.total_amount)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  <div className="border-t-2 border-gray-200 pt-4 mb-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {order.order_items.slice(0, 4).map((item, index) => (
                        <div key={index} className="text-sm">
                          <p className="font-semibold truncate">
                            {item.products?.name || 'Product'}
                          </p>
                          <p className="text-gray-600">Qty: {item.quantity}</p>
                        </div>
                      ))}
                      {order.order_items.length > 4 && (
                        <div className="text-sm text-gray-600">
                          +{order.order_items.length - 4} more items
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href={`/orders/${order.id}`}
                      className="bg-black text-white px-8 py-3 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors"
                    >
                      VIEW DETAILS
                    </Link>
                    {order.status === 'delivered' && (
                      <button className="border-2 border-black text-black px-8 py-3 text-sm font-bold tracking-wider hover:bg-black hover:text-white transition-all">
                        REORDER
                      </button>
                    )}
                    {(order.status === 'pending' || order.status === 'processing') && (
                      <button className="border-2 border-red-600 text-red-600 px-8 py-3 text-sm font-bold tracking-wider hover:bg-red-600 hover:text-white transition-all">
                        CANCEL ORDER
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
