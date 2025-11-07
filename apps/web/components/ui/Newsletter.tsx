'use client'

import { useState } from 'react'
import { Button } from './Button'
import { Input } from './Input'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      if (email && email.includes('@')) {
        setIsSuccess(true)
        setEmail('')
      } else {
        setError('Please enter a valid email address')
      }
      setIsLoading(false)
    }, 1000)
  }

  if (isSuccess) {
    return (
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">You're Subscribed!</h3>
        <p className="text-primary-100 mb-6">
          Welcome to our community. Get ready for exclusive deals and updates!
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="text-white underline hover:text-primary-200 transition-colors"
        >
          Subscribe another email
        </button>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8">
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Icon */}
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-2xl font-bold text-white mb-2">
            Subscribe to Our Newsletter
          </h3>
          <p className="text-primary-100">
            Get exclusive deals, new arrivals, and style tips delivered to your inbox!
          </p>
        </div>

        {/* Form */}
        <div className="w-full md:w-auto md:min-w-[400px]">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <div className="flex-1">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
                error={error}
              />
            </div>
            <Button
              type="submit"
              isLoading={isLoading}
              className="bg-white text-primary-700 hover:bg-primary-50"
            >
              Subscribe
            </Button>
          </form>
          <p className="text-xs text-primary-200 mt-2">
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
        </div>
      </div>
    </div>
  )
}
