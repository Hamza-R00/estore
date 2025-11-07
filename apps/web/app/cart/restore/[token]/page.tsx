'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';

export default function CartRestorePage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const discountCode = searchParams.get('code');

  useEffect(() => {
    restoreCart();
  }, []);

  const restoreCart = async () => {
    try {
      // Fetch abandoned cart data
      const response = await fetch(`/api/abandoned-carts/${params.token}`);
      const data = await response.json();

      if (!response.ok || !data.cart) {
        setError(true);
        setMessage('This cart restoration link is invalid or has expired.');
        setLoading(false);
        return;
      }

      // Restore cart items to user's cart
      const cartData = data.cart.cart_data;

      // Store in localStorage (assuming you're using a cart store)
      if (typeof window !== 'undefined') {
        localStorage.setItem('cart', JSON.stringify(cartData));

        // If there's a discount code, store it too
        if (discountCode) {
          localStorage.setItem('discount_code', discountCode);
        }
      }

      setMessage('Your cart has been restored! Redirecting...');
      setError(false);

      // Redirect to cart page after 2 seconds
      setTimeout(() => {
        router.push('/cart');
      }, 2000);
    } catch (error) {
      console.error('Cart restoration error:', error);
      setError(true);
      setMessage('Failed to restore your cart. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        {loading ? (
          <>
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-blue-600 mb-4"></div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Restoring Your Cart
            </h2>
            <p className="text-gray-600">
              Please wait while we restore your items...
            </p>
          </>
        ) : error ? (
          <>
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-4">
              <svg
                className="h-8 w-8 text-red-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Oops!
            </h2>
            <p className="text-gray-600 mb-6">{message}</p>
            <button
              onClick={() => router.push('/')}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              Continue Shopping
            </button>
          </>
        ) : (
          <>
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
              <svg
                className="h-8 w-8 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Cart Restored!
            </h2>
            <p className="text-gray-600 mb-2">{message}</p>

            {discountCode && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm font-medium text-green-900 mb-1">
                  Special Discount Applied!
                </p>
                <p className="text-lg font-bold text-green-700">
                  Code: {discountCode}
                </p>
              </div>
            )}

            <div className="mt-6 space-y-3">
              <button
                onClick={() => router.push('/cart')}
                className="w-full inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                View Cart
              </button>
              <button
                onClick={() => router.push('/')}
                className="w-full inline-flex justify-center items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
