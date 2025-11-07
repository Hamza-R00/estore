'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Product {
  id: string;
  name: string;
  price: number;
  sale_price: number | null;
  images: string[];
  stock_quantity: number;
  trending_score?: number;
}

export default function TrendingPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [viewerCounts, setViewerCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    fetchTrendingProducts();
    const interval = setInterval(fetchTrendingProducts, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, [categoryFilter]);

  useEffect(() => {
    if (products.length > 0) {
      fetchViewerCounts();
      const interval = setInterval(fetchViewerCounts, 10000); // Update viewer counts every 10 seconds
      return () => clearInterval(interval);
    }
  }, [products]);

  const fetchTrendingProducts = async () => {
    try {
      const url = categoryFilter
        ? `/api/products/trending?category=${categoryFilter}&limit=20`
        : '/api/products/trending?limit=20';

      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setProducts(data.products || []);
      }
    } catch (error) {
      console.error('Error fetching trending products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchViewerCounts = async () => {
    const counts: Record<string, number> = {};
    await Promise.all(
      products.map(async (product) => {
        try {
          const response = await fetch(`/api/products/${product.id}/viewers`);
          const data = await response.json();
          if (response.ok) {
            counts[product.id] = data.viewers;
          }
        } catch (error) {
          console.error(`Error fetching viewer count for ${product.id}:`, error);
        }
      })
    );
    setViewerCounts(counts);
  };

  const trackProductView = async (productId: string) => {
    try {
      await fetch('/api/products/activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: productId,
          activity_type: 'view',
        }),
      });
    } catch (error) {
      console.error('Error tracking product view:', error);
    }
  };

  const handleProductClick = (productId: string) => {
    trackProductView(productId);
    router.push(`/products/${productId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <svg className="h-8 w-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <h1 className="text-3xl font-bold text-gray-900">Trending Now</h1>
        </div>
        <p className="text-gray-600">
          Discover what's hot! These products are getting the most attention right now.
        </p>
      </div>

      {/* Live Update Indicator */}
      <div className="mb-6 flex items-center gap-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span>Live • Updates every 30 seconds</span>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 rounded-lg h-64 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No trending products</h3>
          <p className="mt-1 text-sm text-gray-500">
            Check back soon to see what's hot!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => {
            const discount = product.sale_price
              ? Math.round(((product.price - product.sale_price) / product.price) * 100)
              : 0;
            const viewerCount = viewerCounts[product.id] || 0;

            return (
              <div
                key={product.id}
                className="group relative bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer"
                onClick={() => handleProductClick(product.id)}
              >
                {/* Trending Badge */}
                <div className="absolute top-2 left-2 z-10 flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg">
                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    #{index + 1} Trending
                  </span>
                  {discount > 0 && (
                    <span className="inline-flex px-2 py-1 rounded-full text-xs font-bold bg-green-500 text-white">
                      {discount}% OFF
                    </span>
                  )}
                </div>

                {/* Product Image */}
                <div className="aspect-square overflow-hidden bg-gray-100">
                  <img
                    src={product.images[0] || '/placeholder.png'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600">
                    {product.name}
                  </h3>

                  <div className="flex items-center justify-between mb-3">
                    <div>
                      {product.sale_price ? (
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-red-600">
                            ${product.sale_price.toFixed(2)}
                          </span>
                          <span className="text-sm text-gray-500 line-through">
                            ${product.price.toFixed(2)}
                          </span>
                        </div>
                      ) : (
                        <span className="text-lg font-bold text-gray-900">
                          ${product.price.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {product.stock_quantity <= 10 && product.stock_quantity > 0 && (
                      <span className="text-xs font-medium text-orange-600">
                        Only {product.stock_quantity} left!
                      </span>
                    )}
                  </div>

                  {/* Social Proof */}
                  {viewerCount > 0 && (
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      <span className="font-medium text-blue-600">{viewerCount}</span>
                      <span>viewing now</span>
                    </div>
                  )}

                  <button className="w-full px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Info Section */}
      <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">What makes a product trending?</h3>
            <p className="text-sm text-gray-600">
              Our algorithm tracks real-time activity including views, cart additions, and purchases.
              Products are ranked based on popularity within the last 7 days, with recent purchases
              weighted more heavily. This page updates every 30 seconds to show you what's hot right now!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
