'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

interface Review {
  id: string
  rating: number
  title: string
  comment: string
  is_approved: boolean
  is_verified_purchase: boolean
  created_at: string
  user_profiles: {
    full_name: string
    avatar_url: string | null
  }
  products: {
    name: string
    images: string[]
  }
}

export default function ReviewModerationPage() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [filter, setFilter] = useState<'pending' | 'approved' | 'all'>('pending')
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchReviews()
  }, [filter])

  const fetchReviews = async () => {
    try {
      setLoading(true)
      const supabase = createClient()

      let query = supabase
        .from('reviews')
        .select(`
          *,
          user_profiles!inner(full_name, avatar_url),
          products!inner(name, images)
        `)
        .order('created_at', { ascending: false })

      if (filter === 'pending') {
        query = query.eq('is_approved', false)
      } else if (filter === 'approved') {
        query = query.eq('is_approved', true)
      }

      const { data, error } = await query

      if (error) {
        console.error('Error fetching reviews:', error)
        return
      }

      setReviews(data || [])
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (reviewId: string) => {
    try {
      setProcessing(new Set([...processing, reviewId]))
      const supabase = createClient()

      const { error } = await supabase
        .from('reviews')
        .update({ is_approved: true })
        .eq('id', reviewId)

      if (error) {
        console.error('Error approving review:', error)
        return
      }

      // Update local state
      setReviews(
        reviews.map(r => (r.id === reviewId ? { ...r, is_approved: true } : r))
      )
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setProcessing(prev => {
        const next = new Set(prev)
        next.delete(reviewId)
        return next
      })
    }
  }

  const handleReject = async (reviewId: string) => {
    if (!confirm('Are you sure you want to delete this review? This action cannot be undone.')) {
      return
    }

    try {
      setProcessing(new Set([...processing, reviewId]))
      const supabase = createClient()

      const { error } = await supabase.from('reviews').delete().eq('id', reviewId)

      if (error) {
        console.error('Error deleting review:', error)
        return
      }

      // Remove from local state
      setReviews(reviews.filter(r => r.id !== reviewId))
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setProcessing(prev => {
        const next = new Set(prev)
        next.delete(reviewId)
        return next
      })
    }
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map(star => (
          <svg
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    )
  }

  const pendingCount = reviews.filter(r => !r.is_approved).length
  const approvedCount = reviews.filter(r => r.is_approved).length

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900 mb-2">
            Review Moderation
          </h1>
          <p className="text-gray-600">
            Approve or reject customer reviews before they appear on product pages
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setFilter('pending')}
              className={`px-6 py-4 text-sm font-semibold transition-colors ${
                filter === 'pending'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setFilter('approved')}
              className={`px-6 py-4 text-sm font-semibold transition-colors ${
                filter === 'approved'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Approved ({approvedCount})
            </button>
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-4 text-sm font-semibold transition-colors ${
                filter === 'all'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              All ({reviews.length})
            </button>
          </div>
        </div>

        {/* Reviews List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading reviews...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <svg
              className="w-16 h-16 text-gray-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Reviews Found
            </h3>
            <p className="text-gray-600">
              {filter === 'pending'
                ? 'All reviews have been processed'
                : 'No reviews match this filter'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map(review => (
              <div key={review.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex gap-6">
                  {/* Product Image */}
                  <div className="flex-shrink-0">
                    <img
                      src={review.products.images[0] || '/placeholder.png'}
                      alt={review.products.name}
                      className="w-24 h-24 object-cover rounded"
                    />
                  </div>

                  {/* Review Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {review.products.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          {renderStars(review.rating)}
                          <span className="text-sm text-gray-600">
                            by {review.user_profiles.full_name}
                          </span>
                          {review.is_verified_purchase && (
                            <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                              Verified Purchase
                            </span>
                          )}
                        </div>
                      </div>

                      {review.is_approved ? (
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                          APPROVED
                        </span>
                      ) : (
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold">
                          PENDING
                        </span>
                      )}
                    </div>

                    <h4 className="font-semibold text-gray-900 mt-3">
                      {review.title}
                    </h4>

                    <p className="text-gray-700 mt-2 leading-relaxed">
                      {review.comment}
                    </p>

                    <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                      <span>
                        {new Date(review.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  {!review.is_approved && (
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => handleApprove(review.id)}
                        disabled={processing.has(review.id)}
                        className="bg-green-600 text-white px-4 py-2 text-sm font-semibold rounded hover:bg-green-700 transition-colors disabled:bg-gray-400"
                      >
                        {processing.has(review.id) ? 'Processing...' : 'Approve'}
                      </button>
                      <button
                        onClick={() => handleReject(review.id)}
                        disabled={processing.has(review.id)}
                        className="bg-red-600 text-white px-4 py-2 text-sm font-semibold rounded hover:bg-red-700 transition-colors disabled:bg-gray-400"
                      >
                        {processing.has(review.id) ? 'Processing...' : 'Delete'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
