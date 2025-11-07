'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export function CartIcon() {
  const [itemCount, setItemCount] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  // In a real app, this would come from your cart state management (Zustand, Redux, etc.)
  useEffect(() => {
    // Simulate cart count from localStorage or state
    const count = 0 // Replace with actual cart count
    setItemCount(count)
  }, [])

  const handleCartUpdate = () => {
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 300)
  }

  return (
    <Link
      href="/cart"
      className="relative text-gray-600 hover:text-primary-600 transition-colors p-2 rounded-lg hover:bg-gray-50"
    >
      <svg
        className={`w-6 h-6 ${isAnimating ? 'animate-bounce' : ''}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        />
      </svg>
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-secondary-500 text-white text-xs font-bold rounded-full h-5 min-w-[20px] flex items-center justify-center px-1.5 animate-pulse">
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
    </Link>
  )
}
