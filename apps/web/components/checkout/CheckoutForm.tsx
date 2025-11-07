'use client'

import { AddressElement, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'
import { useRouter } from 'next/navigation'
import { FormEvent, useState } from 'react'
import toast from 'react-hot-toast'
import { useCartStore } from '../../store/cart'

interface CheckoutFormProps {
  total: number
}

export default function CheckoutForm({ total }: CheckoutFormProps) {
  const router = useRouter()
  const stripe = useStripe()
  const elements = useElements()
  const { clearCart } = useCartStore()

  const [email, setEmail] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    if (!email) {
      setErrorMessage('Please enter your email address')
      return
    }

    setIsProcessing(true)
    setErrorMessage('')

    try {
      // Confirm payment
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          receipt_email: email,
          return_url: `${window.location.origin}/checkout/success`,
        },
        redirect: 'if_required',
      })

      if (error) {
        setErrorMessage(error.message || 'An error occurred during payment')
        toast.error(error.message || 'Payment failed')
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        // Payment successful
        toast.success('Payment successful!')
        clearCart()
        router.push(`/checkout/success?payment_intent=${paymentIntent.id}`)
      }
    } catch (err) {
      console.error('Payment error:', err)
      setErrorMessage('An unexpected error occurred')
      toast.error('Payment failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Contact Information */}
      <div>
        <h2 className="mb-6 text-2xl font-black tracking-tight">CONTACT INFORMATION</h2>
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-bold uppercase tracking-wider text-gray-900"
          >
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            className="w-full border-2 border-black bg-white px-4 py-3 focus:border-gray-600 focus:outline-none"
          />
          <p className="mt-2 text-xs text-gray-600">
            Order confirmation will be sent to this email
          </p>
        </div>
      </div>

      {/* Shipping Address */}
      <div>
        <h2 className="mb-6 text-2xl font-black tracking-tight">SHIPPING ADDRESS</h2>
        <AddressElement
          options={{
            mode: 'shipping',
            allowedCountries: ['US', 'CA'],
            fields: {
              phone: 'always',
            },
          }}
        />
      </div>

      {/* Payment Method */}
      <div>
        <h2 className="mb-6 text-2xl font-black tracking-tight">PAYMENT METHOD</h2>
        <PaymentElement
          options={{
            layout: {
              type: 'tabs',
              defaultCollapsed: false,
            },
          }}
        />
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-700">{errorMessage}</p>
        </div>
      )}

      {/* Submit Button */}
      <div className="pt-6">
        <button
          type="submit"
          disabled={!stripe || isProcessing}
          className="w-full bg-black py-5 text-sm font-bold tracking-wider text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {isProcessing ? (
            <span className="flex items-center justify-center">
              <svg
                className="-ml-1 mr-3 h-5 w-5 animate-spin text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              PROCESSING PAYMENT...
            </span>
          ) : (
            `PAY NOW • $${total.toFixed(2)}`
          )}
        </button>

        <p className="mt-4 text-center text-xs text-gray-600">
          By completing your purchase you agree to our{' '}
          <a href="/terms" className="underline hover:text-black">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="/privacy" className="underline hover:text-black">
            Privacy Policy
          </a>
        </p>
      </div>

      {/* Security Badge */}
      <div className="flex items-center justify-center space-x-4 border-t border-gray-200 pt-6">
        <svg
          className="h-5 w-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
        <p className="text-xs text-gray-600">Your payment information is encrypted and secure</p>
      </div>
    </form>
  )
}
