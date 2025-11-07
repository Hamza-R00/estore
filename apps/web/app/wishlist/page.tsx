'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { Heart, ShoppingCart, Trash2, Share2, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface WishlistItem {
  id: string;
  product_id: string;
  created_at: string;
  product: {
    id: string;
    name: string;
    price: number;
    sale_price: number | null;
    stock_quantity: number;
    images: string[];
    is_active: boolean;
  };
}

export default function WishlistPage() {
  const router = useRouter();
  const supabase = createClientComponentClient();
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingItems, setProcessingItems] = useState<Set<string>>(new Set());
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareUrl, setShareUrl] = useState('');

  useEffect(() => {
    checkAuth();
    fetchWishlist();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push('/auth/login?redirect=/wishlist');
    }
  };

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/wishlist');
      if (response.ok) {
        const data = await response.json();
        setWishlistItems(data);
      }
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId: string) => {
    setProcessingItems(prev => new Set(prev).add(productId));
    try {
      const response = await fetch('/api/wishlist', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: productId }),
      });

      if (response.ok) {
        setWishlistItems(items => items.filter(item => item.product_id !== productId));
      } else {
        alert('Failed to remove item from wishlist');
      }
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      alert('An error occurred');
    } finally {
      setProcessingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
      });
    }
  };

  const addToCart = async (item: WishlistItem) => {
    setProcessingItems(prev => new Set(prev).add(item.product_id));
    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: item.product_id,
          quantity: 1,
        }),
      });

      if (response.ok) {
        // Optionally remove from wishlist after adding to cart
        await removeFromWishlist(item.product_id);
        alert('Added to cart!');
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to add to cart');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('An error occurred');
    } finally {
      setProcessingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(item.product_id);
        return newSet;
      });
    }
  };

  const moveAllToCart = async () => {
    const inStockItems = wishlistItems.filter(
      item => item.product.is_active && item.product.stock_quantity > 0
    );

    if (inStockItems.length === 0) {
      alert('No items in stock to add to cart');
      return;
    }

    for (const item of inStockItems) {
      await addToCart(item);
    }
  };

  const shareWishlist = () => {
    const url = window.location.href;
    setShareUrl(url);
    setShowShareModal(true);
  };

  const copyShareUrl = () => {
    navigator.clipboard.writeText(shareUrl);
    alert('Link copied to clipboard!');
    setShowShareModal(false);
  };

  const getDisplayPrice = (item: WishlistItem) => {
    return item.product.sale_price || item.product.price;
  };

  const isDiscounted = (item: WishlistItem) => {
    return item.product.sale_price && item.product.sale_price < item.product.price;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your wishlist...</p>
        </div>
      </div>
    );
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <Heart className="mx-auto h-24 w-24 text-gray-300 mb-6" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Wishlist is Empty</h1>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Start adding items you love to your wishlist. Browse our collection and save your favorites!
            </p>
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Start Shopping
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Heart className="h-8 w-8 text-red-500 fill-current" />
              My Wishlist
            </h1>
            <p className="mt-2 text-gray-600">{wishlistItems.length} items saved</p>
          </div>
          <div className="mt-4 sm:mt-0 flex gap-3">
            <button
              onClick={shareWishlist}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition"
            >
              <Share2 className="mr-2 h-4 w-4" />
              Share Wishlist
            </button>
            <button
              onClick={moveAllToCart}
              className="inline-flex items-center px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Move All to Cart
            </button>
          </div>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition group"
            >
              {/* Product Image */}
              <Link href={`/products/${item.product_id}`} className="block relative aspect-square">
                <Image
                  src={item.product.images[0] || '/placeholder.png'}
                  alt={item.product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
                {!item.product.is_active && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="text-white font-semibold">Unavailable</span>
                  </div>
                )}
                {item.product.stock_quantity === 0 && item.product.is_active && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="text-white font-semibold">Out of Stock</span>
                  </div>
                )}
                {isDiscounted(item) && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    SALE
                  </div>
                )}
              </Link>

              {/* Product Info */}
              <div className="p-4">
                <Link href={`/products/${item.product_id}`}>
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-gray-600">
                    {item.product.name}
                  </h3>
                </Link>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-lg font-bold text-gray-900">
                    ${getDisplayPrice(item).toFixed(2)}
                  </span>
                  {isDiscounted(item) && (
                    <span className="text-sm text-gray-500 line-through">
                      ${item.product.price.toFixed(2)}
                    </span>
                  )}
                </div>

                {/* Stock Status */}
                <div className="mb-3">
                  {item.product.stock_quantity > 0 && item.product.is_active ? (
                    <p className="text-sm text-green-600 font-medium">In Stock</p>
                  ) : (
                    <p className="text-sm text-red-600 font-medium">
                      {!item.product.is_active ? 'Unavailable' : 'Out of Stock'}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => addToCart(item)}
                    disabled={
                      processingItems.has(item.product_id) ||
                      item.product.stock_quantity === 0 ||
                      !item.product.is_active
                    }
                    className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    {processingItems.has(item.product_id) ? (
                      <span className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                    ) : (
                      <>
                        <ShoppingCart className="mr-1 h-4 w-4" />
                        Add to Cart
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => removeFromWishlist(item.product_id)}
                    disabled={processingItems.has(item.product_id)}
                    className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition disabled:opacity-50"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">Share Your Wishlist</h3>
            <p className="text-sm text-gray-600 mb-4">
              Copy this link to share your wishlist with friends and family
            </p>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
              <button
                onClick={copyShareUrl}
                className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
              >
                Copy
              </button>
            </div>
            <button
              onClick={() => setShowShareModal(false)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
