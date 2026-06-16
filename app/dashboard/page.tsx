'use client';

import React, { useState } from 'react';
import { getRecentDeployments, calculateDeploymentStats } from '@/lib/data';
import { DeploymentCard } from '@/components/DeploymentCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function Dashboard() {
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const deployments = getRecentDeployments();
  const stats = calculateDeploymentStats();
  const filtered = statusFilter
    ? deployments.filter((d) => d.status === statusFilter)
    : deployments;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, Jun-ho Kim 👋</h1>
        <p className="text-gray-600 mt-2">
          This Week: <strong>{deployments.length}</strong> deployments | Avg wait:{' '}
          <strong>2.3h</strong> | 📈 50% faster than last month
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
          <p className="text-sm text-gray-600">Total Deployments</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-3xl font-bold text-green-600">{stats.deployed}</div>
          <p className="text-sm text-gray-600">Deployed</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-3xl font-bold text-amber-600">{stats.pending}</div>
          <p className="text-sm text-gray-600">Pending Review</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-3xl font-bold text-blue-600">{stats.checking}</div>
          <p className="text-sm text-gray-600">Checking</p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        <Button
          variant={statusFilter === null ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setStatusFilter(null)}
        >
          All
        </Button>
        <Button
          variant={statusFilter === 'checking' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setStatusFilter('checking')}
        >
          Checking
        </Button>
        <Button
          variant={statusFilter === 'review_pending' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setStatusFilter('review_pending')}
        >
          Pending Review
        </Button>
        <Button
          variant={statusFilter === 'deployed' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setStatusFilter('deployed')}
        >
          Deployed
        </Button>
      </div>

      {/* Deployments Grid */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Deployments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((deployment) => (
            <DeploymentCard key={deployment.id} deployment={deployment} compact={true} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-600">No deployments found</p>
          </div>
        )}
      </div>
    </div>
  );
}
