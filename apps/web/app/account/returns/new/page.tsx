'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface Order {
  id: string;
  order_number: string;
  total_amount: number;
  status: string;
  delivered_at: string;
  created_at: string;
  order_items: OrderItem[];
}

interface OrderItem {
  id: string;
  product_id: string;
  product: {
    name: string;
    images: string[];
    price: number;
  };
  quantity: number;
  price: number;
}

const returnReasons = [
  { value: 'wrong_size', label: 'Wrong Size' },
  { value: 'defective', label: 'Defective/Damaged' },
  { value: 'not_as_described', label: 'Not as Described' },
  { value: 'changed_mind', label: 'Changed My Mind' },
  { value: 'ordered_by_mistake', label: 'Ordered by Mistake' },
  { value: 'quality_issue', label: 'Quality Issue' },
  { value: 'other', label: 'Other' },
];

export default function NewReturnPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order');

  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [reason, setReason] = useState('');
  const [comments, setComments] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEligibleOrders();
  }, []);

  useEffect(() => {
    if (orderId && orders.length > 0) {
      const order = orders.find(o => o.id === orderId);
      if (order) setSelectedOrder(order);
    }
  }, [orderId, orders]);

  const fetchEligibleOrders = async () => {
    try {
      // Fetch delivered orders
      const response = await fetch('/api/orders?status=delivered');
      const data = await response.json();

      if (response.ok) {
        // Filter orders that are eligible for returns (delivered within 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const eligible = (data.orders || []).filter((order: Order) => {
          const deliveredDate = new Date(order.delivered_at);
          return deliveredDate >= thirtyDaysAgo;
        });

        setOrders(eligible);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleItemSelection = (itemId: string) => {
    const newSelection = new Set(selectedItems);
    if (newSelection.has(itemId)) {
      newSelection.delete(itemId);
    } else {
      newSelection.add(itemId);
    }
    setSelectedItems(newSelection);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedOrder) {
      setError('Please select an order');
      return;
    }

    if (selectedItems.size === 0) {
      setError('Please select at least one item to return');
      return;
    }

    if (!reason) {
      setError('Please select a reason for return');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/returns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_id: selectedOrder.id,
          reason,
          comments,
          items: Array.from(selectedItems),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Redirect to return details page
        router.push(`/account/returns/${selectedOrder.id}`);
      } else {
        setError(data.error || 'Failed to create return request');
      }
    } catch (error) {
      setError('An error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link
          href="/account/returns"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-4 inline-block"
        >
          ← Back to Returns
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Request a Return</h1>
        <p className="mt-2 text-gray-600">
          Returns must be requested within 30 days of delivery
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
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
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">
            No Eligible Orders
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            You don't have any delivered orders eligible for return.
          </p>
          <div className="mt-6">
            <Link
              href="/account/orders"
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              View All Orders
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {/* Step 1: Select Order */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              1. Select Order
            </h2>
            <div className="space-y-3">
              {orders.map((order) => (
                <label
                  key={order.id}
                  className={`
                    block border-2 rounded-lg p-4 cursor-pointer transition-colors
                    ${selectedOrder?.id === order.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                    }
                  `}
                >
                  <input
                    type="radio"
                    name="order"
                    value={order.id}
                    checked={selectedOrder?.id === order.id}
                    onChange={() => {
                      setSelectedOrder(order);
                      setSelectedItems(new Set());
                    }}
                    className="sr-only"
                  />
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">
                        Order #{order.order_number}
                      </p>
                      <p className="text-sm text-gray-500">
                        Delivered on {new Date(order.delivered_at).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-500">
                        {order.order_items.length} item(s)
                      </p>
                    </div>
                    <p className="font-medium text-gray-900">
                      ${order.total_amount.toFixed(2)}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Step 2: Select Items */}
          {selectedOrder && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                2. Select Items to Return
              </h2>
              <div className="space-y-3">
                {selectedOrder.order_items.map((item) => (
                  <label
                    key={item.id}
                    className={`
                      flex items-center gap-4 border-2 rounded-lg p-4 cursor-pointer transition-colors
                      ${selectedItems.has(item.id)
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <input
                      type="checkbox"
                      checked={selectedItems.has(item.id)}
                      onChange={() => toggleItemSelection(item.id)}
                      className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <img
                      src={item.product.images[0] || '/placeholder.png'}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        {item.product.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium text-gray-900">
                      ${item.price.toFixed(2)}
                    </p>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Reason and Comments */}
          {selectedOrder && selectedItems.size > 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                3. Return Details
              </h2>

              <div className="space-y-4">
                <div>
                  <label htmlFor="reason" className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for Return *
                  </label>
                  <select
                    id="reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select a reason</option>
                    {returnReasons.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="comments" className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Comments (Optional)
                  </label>
                  <textarea
                    id="comments"
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    rows={4}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    placeholder="Please provide any additional details about your return..."
                  />
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          {selectedOrder && selectedItems.size > 0 && reason && (
            <div className="flex justify-end gap-4">
              <Link
                href="/account/returns"
                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : 'Submit Return Request'}
              </button>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
