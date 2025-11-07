'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
import { formatCurrency } from '@estore/utils'

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [orderDetails, setOrderDetails] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const paymentIntentId = searchParams.get('payment_intent')

  useEffect(() => {
    if (!paymentIntentId) {
      router.push('/')
      return
    }

    // Fetch order details
    const fetchOrderDetails = async () => {
      try {
        const response = await fetch(`/api/orders/${paymentIntentId}`)
        if (response.ok) {
          const data = await response.json()
          setOrderDetails(data)
        }
      } catch (err) {
        console.error('Error fetching order details:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchOrderDetails()
  }, [paymentIntentId, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-white py-16 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="container mx-auto max-w-3xl">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
            <CheckCircleIcon className="w-16 h-16 text-green-600" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-4">
            ORDER CONFIRMED!
          </h1>
          <p className="text-xl text-gray-600">
            Thank you for your purchase
          </p>
        </div>

        {/* Order Details */}
        {orderDetails && (
          <div className="border-2 border-black p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h2 className="text-sm font-bold tracking-wider uppercase text-gray-600 mb-2">
                  Order Number
                </h2>
                <p className="text-2xl font-black">
                  #{orderDetails.orderNumber || 'PENDING'}
                </p>
              </div>
              <div>
                <h2 className="text-sm font-bold tracking-wider uppercase text-gray-600 mb-2">
                  Order Total
                </h2>
                <p className="text-2xl font-black">
                  {formatCurrency(orderDetails.totalAmount || 0)}
                </p>
              </div>
            </div>

            <div className="border-t-2 border-gray-200 pt-8">
              <h2 className="text-sm font-bold tracking-wider uppercase text-gray-600 mb-4">
                What's Next?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div className="ml-4">
                    <h3 className="font-bold mb-1">
                      Order Confirmation Email
                    </h3>
                    <p className="text-sm text-gray-600">
                      We've sent a confirmation email with your order details
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div className="ml-4">
                    <h3 className="font-bold mb-1">
                      Order Processing
                    </h3>
                    <p className="text-sm text-gray-600">
                      Your order will be processed within 1-2 business days
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div className="ml-4">
                    <h3 className="font-bold mb-1">
                      Shipping Notification
                    </h3>
                    <p className="text-sm text-gray-600">
                      You'll receive a tracking number once your order ships
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                    4
                  </div>
                  <div className="ml-4">
                    <h3 className="font-bold mb-1">
                      Delivery
                    </h3>
                    <p className="text-sm text-gray-600">
                      Estimated delivery: 3-7 business days
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/orders"
            className="inline-block bg-black text-white px-12 py-5 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors text-center"
          >
            VIEW ORDER STATUS
          </Link>
          <Link
            href="/products"
            className="inline-block border-2 border-black text-black px-12 py-5 text-sm font-bold tracking-wider hover:bg-black hover:text-white transition-all text-center"
          >
            CONTINUE SHOPPING
          </Link>
        </div>

        {/* Help Section */}
        <div className="mt-12 p-6 bg-gray-50 rounded-lg text-center">
          <h3 className="font-bold mb-2">Need Help?</h3>
          <p className="text-sm text-gray-600 mb-4">
            Questions about your order? We're here to help!
          </p>
          <Link
            href="/contact"
            className="text-sm font-bold underline hover:no-underline"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}
