'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Return {
  id: string;
  order_number: string;
  return_tracking_number: string;
  return_reason: string;
  status: string;
  total_amount: number;
  return_requested_at: string;
  user_profiles: {
    full_name: string;
    email: string;
  };
}

const statusColors: Record<string, string> = {
  return_requested: 'bg-yellow-100 text-yellow-800',
  return_approved: 'bg-blue-100 text-blue-800',
  return_in_transit: 'bg-purple-100 text-purple-800',
  return_completed: 'bg-green-100 text-green-800',
  return_rejected: 'bg-red-100 text-red-800',
};

export default function AdminReturnsPage() {
  const [returns, setReturns] = useState<Return[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchReturns();
  }, [filter]);

  const fetchReturns = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/orders?status=${filter === 'all' ? 'return_requested,return_approved,return_in_transit,return_completed,return_rejected' : filter}`);
      const data = await response.json();

      if (response.ok) {
        setReturns(data.orders || []);
      }
    } catch (error) {
      console.error('Error fetching returns:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredReturns = returns.filter(ret =>
    ret.return_tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ret.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ret.user_profiles.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ret.user_profiles.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    requested: returns.filter(r => r.status === 'return_requested').length,
    approved: returns.filter(r => r.status === 'return_approved').length,
    in_transit: returns.filter(r => r.status === 'return_in_transit').length,
    completed: returns.filter(r => r.status === 'return_completed').length,
    rejected: returns.filter(r => r.status === 'return_rejected').length,
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Return Management</h1>
        <p className="mt-2 text-gray-600">
          Review and manage customer return requests
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
          <p className="text-sm text-yellow-600 font-medium">Requested</p>
          <p className="text-3xl font-bold text-yellow-900 mt-2">{stats.requested}</p>
        </div>
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <p className="text-sm text-blue-600 font-medium">Approved</p>
          <p className="text-3xl font-bold text-blue-900 mt-2">{stats.approved}</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
          <p className="text-sm text-purple-600 font-medium">In Transit</p>
          <p className="text-3xl font-bold text-purple-900 mt-2">{stats.in_transit}</p>
        </div>
        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <p className="text-sm text-green-600 font-medium">Completed</p>
          <p className="text-3xl font-bold text-green-900 mt-2">{stats.completed}</p>
        </div>
        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
          <p className="text-sm text-red-600 font-medium">Rejected</p>
          <p className="text-3xl font-bold text-red-900 mt-2">{stats.rejected}</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search by return #, order #, customer name, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="return_requested">Requested</option>
            <option value="return_approved">Approved</option>
            <option value="return_in_transit">In Transit</option>
            <option value="return_completed">Completed</option>
            <option value="return_rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Returns Table */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading returns...</p>
        </div>
      ) : filteredReturns.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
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
            {searchTerm ? 'Try adjusting your search' : 'No return requests match your filters'}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Return #
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order #
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reason
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Requested
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredReturns.map((returnItem) => (
                <tr key={returnItem.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                    {returnItem.return_tracking_number}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {returnItem.order_number}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{returnItem.user_profiles.full_name}</div>
                    <div className="text-sm text-gray-500">{returnItem.user_profiles.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {returnItem.return_reason.replace(/_/g, ' ')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[returnItem.status]}`}>
                      {returnItem.status.replace('return_', '').replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${returnItem.total_amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(returnItem.return_requested_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link
                      href={`/returns/${returnItem.id}`}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      Manage
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
