'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface ReturnDetails {
  id: string;
  order_number: string;
  return_tracking_number: string;
  return_reason: string;
  return_comments: string;
  status: string;
  total_amount: number;
  refund_amount: number | null;
  return_requested_at: string;
  return_admin_notes: string | null;
  return_shipping_tracking: string | null;
  user_id: string;
  user_profiles: {
    full_name: string;
    email: string;
    phone: string;
  };
  order_items: Array<{
    id: string;
    product: {
      name: string;
      images: string[];
    };
    quantity: number;
    price: number;
  }>;
}

export default function AdminReturnDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [returnData, setReturnData] = useState<ReturnDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // Form state
  const [newStatus, setNewStatus] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [refundAmount, setRefundAmount] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchReturnDetails();
  }, [params.id]);

  const fetchReturnDetails = async () => {
    try {
      const response = await fetch(`/api/admin/orders/${params.id}`);
      const data = await response.json();

      if (response.ok) {
        setReturnData(data.order);
        setNewStatus(data.order.status);
        setTrackingNumber(data.order.return_shipping_tracking || '');
        setRefundAmount(data.order.refund_amount?.toString() || data.order.total_amount.toString());
        setAdminNotes(data.order.return_admin_notes || '');
      }
    } catch (error) {
      console.error('Error fetching return details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateReturn = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    setMessage('');

    try {
      const response = await fetch(`/api/returns/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          tracking_number: trackingNumber,
          refund_amount: parseFloat(refundAmount),
          admin_notes: adminNotes,
        }),
      });

      if (response.ok) {
        setMessage('Return updated successfully');
        fetchReturnDetails();
      } else {
        setMessage('Failed to update return');
      }
    } catch (error) {
      setMessage('An error occurred');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading return details...</p>
        </div>
      </div>
    );
  }

  if (!returnData) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Return not found</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <Link href="/returns" className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-4 inline-block">
          ← Back to Returns
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">
          Return #{returnData.return_tracking_number}
        </h1>
        <p className="mt-2 text-gray-600">Order #{returnData.order_number}</p>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-md ${
          message.includes('success') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
        }`}>
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Information */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="text-sm font-medium text-gray-900">{returnData.user_profiles.full_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-900">{returnData.user_profiles.email}</p>
              </div>
              {returnData.user_profiles.phone && (
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-sm font-medium text-gray-900">{returnData.user_profiles.phone}</p>
                </div>
              )}
            </div>
          </div>

          {/* Return Details */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Return Details</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Reason</p>
                <p className="text-sm font-medium text-gray-900">
                  {returnData.return_reason.replace(/_/g, ' ')}
                </p>
              </div>
              {returnData.return_comments && (
                <div>
                  <p className="text-sm text-gray-500">Customer Comments</p>
                  <p className="text-sm text-gray-700">{returnData.return_comments}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-500">Requested Date</p>
                <p className="text-sm font-medium text-gray-900">
                  {new Date(returnData.return_requested_at).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Items Being Returned</h2>
            <div className="space-y-4">
              {returnData.order_items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 py-4 border-b last:border-b-0">
                  <img
                    src={item.product.images[0] || '/placeholder.png'}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                    <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">${item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar - Management Form */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Manage Return</h2>
            <form onSubmit={handleUpdateReturn} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="return_requested">Requested</option>
                  <option value="return_approved">Approved</option>
                  <option value="return_in_transit">In Transit</option>
                  <option value="return_completed">Completed</option>
                  <option value="return_rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Return Shipping Tracking
                </label>
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Tracking number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Refund Amount ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={refundAmount}
                  onChange={(e) => setRefundAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="0.00"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Order total: ${returnData.total_amount.toFixed(2)}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Notes (Internal)
                </label>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Internal notes about this return..."
                />
              </div>

              <button
                type="submit"
                disabled={updating}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {updating ? 'Updating...' : 'Update Return'}
              </button>
            </form>
          </div>

          {/* Quick Actions */}
          <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setNewStatus('return_approved');
                  handleUpdateReturn(new Event('submit') as any);
                }}
                className="w-full px-4 py-2 bg-white border border-blue-300 text-blue-700 rounded-md hover:bg-blue-50 text-sm font-medium"
              >
                Approve Return
              </button>
              <button
                onClick={() => {
                  setNewStatus('return_rejected');
                  handleUpdateReturn(new Event('submit') as any);
                }}
                className="w-full px-4 py-2 bg-white border border-red-300 text-red-700 rounded-md hover:bg-red-50 text-sm font-medium"
              >
                Reject Return
              </button>
              <button
                onClick={() => {
                  setNewStatus('return_completed');
                  handleUpdateReturn(new Event('submit') as any);
                }}
                className="w-full px-4 py-2 bg-white border border-green-300 text-green-700 rounded-md hover:bg-green-50 text-sm font-medium"
              >
                Mark as Completed
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
