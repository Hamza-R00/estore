'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

interface Return {
  id: string;
  order_number: string;
  return_tracking_number: string;
  return_reason: string;
  status: string;
  total_amount: number;
  refund_amount: number | null;
  return_requested_at: string;
  created_at: string;
}

const statusColors: Record<string, string> = {
  return_requested: 'bg-yellow-100 text-yellow-800',
  return_approved: 'bg-blue-100 text-blue-800',
  return_in_transit: 'bg-purple-100 text-purple-800',
  return_completed: 'bg-green-100 text-green-800',
  return_rejected: 'bg-red-100 text-red-800',
};

const statusLabels: Record<string, string> = {
  return_requested: 'Requested',
  return_approved: 'Approved',
  return_in_transit: 'In Transit',
  return_completed: 'Completed',
  return_rejected: 'Rejected',
};

export default function ReturnsPage() {
  const [returns, setReturns] = useState<Return[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    fetchReturns();
  }, [filter]);

  const fetchReturns = async () => {
    try {
      setLoading(true);
      const url = filter === 'all'
        ? '/api/returns'
        : `/api/returns?status=${filter}`;

      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setReturns(data.returns || []);
      }
    } catch (error) {
      console.error('Error fetching returns:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Returns & Refunds</h1>
        <p className="mt-2 text-gray-600">
          Manage your return requests and track refunds
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { key: 'all', label: 'All Returns' },
            { key: 'return_requested', label: 'Requested' },
            { key: 'return_approved', label: 'Approved' },
            { key: 'return_completed', label: 'Completed' },
            { key: 'return_rejected', label: 'Rejected' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`
                whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                ${filter === tab.key
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Returns List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading returns...</p>
        </div>
      ) : returns.length === 0 ? (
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
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No returns found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {filter === 'all'
              ? "You haven't initiated any returns yet."
              : `You don't have any ${statusLabels[filter]?.toLowerCase()} returns.`
            }
          </p>
          <div className="mt-6">
            <Link
              href="/account/orders"
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              View Your Orders
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {returns.map((returnItem) => (
            <div
              key={returnItem.id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Return #{returnItem.return_tracking_number}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        statusColors[returnItem.status]
                      }`}
                    >
                      {statusLabels[returnItem.status]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <p className="text-sm text-gray-500">Original Order</p>
                      <p className="text-sm font-medium text-gray-900">
                        {returnItem.order_number}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Reason</p>
                      <p className="text-sm font-medium text-gray-900">
                        {returnItem.return_reason}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Order Amount</p>
                      <p className="text-sm font-medium text-gray-900">
                        ${returnItem.total_amount.toFixed(2)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Requested Date</p>
                      <p className="text-sm font-medium text-gray-900">
                        {new Date(returnItem.return_requested_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {returnItem.refund_amount && (
                    <div className="mt-4 p-3 bg-green-50 rounded-md">
                      <p className="text-sm font-medium text-green-900">
                        Refund Amount: ${returnItem.refund_amount.toFixed(2)}
                      </p>
                    </div>
                  )}
                </div>

                <div className="ml-4">
                  <Link
                    href={`/account/returns/${returnItem.id}`}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
