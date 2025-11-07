'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface ReturnItem {
  id: string;
  product: {
    name: string;
    images: string[];
    price: number;
  };
  quantity: number;
  price: number;
}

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
  return_approved_at: string | null;
  return_shipped_at: string | null;
  return_completed_at: string | null;
  refund_processed_at: string | null;
  return_shipping_tracking: string | null;
  order_items: ReturnItem[];
}

const statusSteps = [
  { key: 'return_requested', label: 'Requested', field: 'return_requested_at' },
  { key: 'return_approved', label: 'Approved', field: 'return_approved_at' },
  { key: 'return_in_transit', label: 'In Transit', field: 'return_shipped_at' },
  { key: 'return_completed', label: 'Completed', field: 'return_completed_at' },
];

export default function ReturnDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [returnData, setReturnData] = useState<ReturnDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReturnDetails();
  }, [params.id]);

  const fetchReturnDetails = async () => {
    try {
      const response = await fetch(`/api/returns/${params.id}`);
      const data = await response.json();

      if (response.ok) {
        setReturnData(data.return);
      } else {
        console.error('Failed to fetch return details');
      }
    } catch (error) {
      console.error('Error fetching return details:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentStepIndex = () => {
    if (!returnData) return 0;

    if (returnData.status === 'return_rejected') return -1;

    const stepIndex = statusSteps.findIndex(step => step.key === returnData.status);
    return stepIndex >= 0 ? stepIndex : 0;
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading return details...</p>
        </div>
      </div>
    );
  }

  if (!returnData) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Return not found</h2>
          <Link href="/account/returns" className="mt-4 text-blue-600 hover:text-blue-700">
            Back to Returns
          </Link>
        </div>
      </div>
    );
  }

  const currentStep = getCurrentStepIndex();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/account/returns"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-4 inline-block"
        >
          ← Back to Returns
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">
          Return #{returnData.return_tracking_number}
        </h1>
        <p className="mt-2 text-gray-600">
          Order #{returnData.order_number}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Status Timeline */}
          {returnData.status !== 'return_rejected' && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Return Status</h2>
              <div className="relative">
                <div className="flex justify-between">
                  {statusSteps.map((step, index) => (
                    <div key={step.key} className="flex flex-col items-center flex-1">
                      <div
                        className={`
                          w-10 h-10 rounded-full flex items-center justify-center font-medium
                          ${index <= currentStep
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-500'
                          }
                        `}
                      >
                        {index < currentStep ? (
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        ) : (
                          index + 1
                        )}
                      </div>
                      <div className="mt-2 text-center">
                        <p className={`text-sm font-medium ${
                          index <= currentStep ? 'text-gray-900' : 'text-gray-500'
                        }`}>
                          {step.label}
                        </p>
                        {returnData[step.field as keyof ReturnDetails] && (
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(returnData[step.field as keyof ReturnDetails] as string).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      {index < statusSteps.length - 1 && (
                        <div
                          className={`absolute top-5 h-0.5 ${
                            index < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                          }`}
                          style={{
                            left: `${(index + 0.5) * (100 / statusSteps.length)}%`,
                            width: `${100 / statusSteps.length}%`,
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Rejected Status */}
          {returnData.status === 'return_rejected' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-center">
                <svg className="h-6 w-6 text-red-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <h3 className="text-lg font-semibold text-red-900">Return Rejected</h3>
              </div>
              <p className="mt-2 text-sm text-red-700">
                Your return request has been rejected. Please contact customer support for more information.
              </p>
            </div>
          )}

          {/* Return Details */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Return Details</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Reason</p>
                <p className="text-sm font-medium text-gray-900">{returnData.return_reason}</p>
              </div>

              {returnData.return_comments && (
                <div>
                  <p className="text-sm text-gray-500">Comments</p>
                  <p className="text-sm text-gray-700">{returnData.return_comments}</p>
                </div>
              )}

              {returnData.return_shipping_tracking && (
                <div>
                  <p className="text-sm text-gray-500">Return Tracking Number</p>
                  <p className="text-sm font-medium text-gray-900">
                    {returnData.return_shipping_tracking}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Items Being Returned */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Items</h2>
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
                    <p className="font-medium text-gray-900">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Refund Information */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Refund Information</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Order Total</span>
                <span className="font-medium">${returnData.total_amount.toFixed(2)}</span>
              </div>

              {returnData.refund_amount ? (
                <div className="pt-3 border-t">
                  <div className="flex justify-between">
                    <span className="text-gray-900 font-semibold">Refund Amount</span>
                    <span className="text-green-600 font-semibold">
                      ${returnData.refund_amount.toFixed(2)}
                    </span>
                  </div>
                  {returnData.refund_processed_at && (
                    <p className="text-xs text-gray-500 mt-2">
                      Processed on {new Date(returnData.refund_processed_at).toLocaleDateString()}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-500 pt-3 border-t">
                  Refund will be processed once the return is completed
                </p>
              )}
            </div>
          </div>

          {/* Help */}
          <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-2">Need Help?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Have questions about your return? Our support team is here to help.
            </p>
            <a
              href="/contact"
              className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
