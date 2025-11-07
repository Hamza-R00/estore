'use client'

import Link from 'next/link'
import { useState } from 'react'

interface MobileMenuProps {
  onClose: () => void
}

const categories = [
  { name: 'Men', href: '/categories/men' },
  { name: 'Women', href: '/categories/women' },
  { name: 'Kids', href: '/categories/kids' },
  { name: 'Accessories', href: '/categories/accessories' },
]

export function MobileMenu({ onClose }: MobileMenuProps) {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false)

  return (
    <div className="lg:hidden border-t border-gray-200 bg-white">
      <div className="container mx-auto px-4 py-4 space-y-2">
        {/* Search Bar */}
        <div className="mb-4">
          <form className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </form>
        </div>

        {/* Categories Accordion */}
        <div className="border-b border-gray-200">
          <button
            onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
            className="w-full flex items-center justify-between py-3 text-gray-900 font-medium"
          >
            <span>Categories</span>
            <svg
              className={`w-5 h-5 transition-transform ${
                isCategoriesOpen ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {isCategoriesOpen && (
            <div className="pb-3 space-y-2">
              {categories.map((category) => (
                <Link
                  key={category.href}
                  href={category.href}
                  onClick={onClose}
                  className="block py-2 pl-4 text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Main Navigation Links */}
        <Link
          href="/products"
          onClick={onClose}
          className="block py-3 text-gray-900 font-medium hover:text-primary-600 transition-colors"
        >
          All Products
        </Link>
        <Link
          href="/deals"
          onClick={onClose}
          className="flex items-center space-x-2 py-3 text-gray-900 font-medium hover:text-primary-600 transition-colors"
        >
          <span>Deals</span>
          <span className="bg-secondary-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            HOT
          </span>
        </Link>
        <Link
          href="/about"
          onClick={onClose}
          className="block py-3 text-gray-900 font-medium hover:text-primary-600 transition-colors"
        >
          About
        </Link>
        <Link
          href="/contact"
          onClick={onClose}
          className="block py-3 text-gray-900 font-medium hover:text-primary-600 transition-colors"
        >
          Contact
        </Link>

        {/* User Actions */}
        <div className="pt-4 space-y-2 border-t border-gray-200">
          <Link
            href="/auth/login"
            onClick={onClose}
            className="block w-full text-center bg-primary-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/auth/signup"
            onClick={onClose}
            className="block w-full text-center border border-primary-600 text-primary-600 px-4 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  )
}
