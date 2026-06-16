'use client';

import React, { useState } from 'react';
import { getPendingReviews } from '@/lib/data';
import {
  getStatusIcon,
  getStatusLabel,
  getRiskBadgeColor,
  formatTimeAgo,
  calculateFalsePositiveRate,
  estimateReviewTime,
} from '@/lib/utils';
import { ConfidenceGauge } from '@/components/ConfidenceGauge';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function SecurityQueuePage() {
  const deployments = getPendingReviews();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const stats = {
    total: deployments.length,
    critical: deployments.filter((d) => d.riskLevel === 'critical').length,
    high: deployments.filter((d) => d.riskLevel === 'high').length,
    medium: deployments.filter((d) => d.riskLevel === 'medium').length,
    avgReviewTime: 8,
  };

  const byCritical = deployments.filter((d) => d.riskLevel === 'critical');
  const byHigh = deployments.filter((d) => d.riskLevel === 'high');
  const byMedium = deployments.filter((d) => d.riskLevel === 'medium');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">🛡️ Security Review Queue</h1>
        <p className="text-gray-600 mt-2">
          Hello, Manager Park · Today: <strong>{stats.total}</strong> reviews | Avg time:{' '}
          <strong>{stats.avgReviewTime} min</strong> | ↓ from 15 min last week
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
          <p className="text-xs text-gray-600">Total</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-3xl font-bold text-red-600">{stats.critical}</div>
          <p className="text-xs text-gray-600">Critical</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-3xl font-bold text-amber-600">{stats.high}</div>
          <p className="text-xs text-gray-600">High</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-3xl font-bold text-blue-600">{stats.medium}</div>
          <p className="text-xs text-gray-600">Medium</p>
        </div>
      </div>

      {/* CRITICAL */}
      {byCritical.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-bold text-red-600 mb-4">🚨 CRITICAL ({stats.critical})</h2>
          <div className="space-y-3">
            {byCritical.map((deployment, index) => (
              <div
                key={deployment.id}
                onClick={() => setSelectedId(selectedId === deployment.id ? null : deployment.id)}
                className="bg-white rounded-lg border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {deployment.serviceName} {deployment.version}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatTimeAgo(deployment.createdAt)} by {deployment.developerName}
                    </p>
                  </div>
                  <Badge variant="danger">HIGH RISK</Badge>
                </div>

                {selectedId === deployment.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <ConfidenceGauge
                      confidence={85}
                      label="AI Risk Assessment"
                    />
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-900">
                        ⏰ <strong>1h 22min</strong> remaining - High priority
                      </p>
                    </div>
                    <Link href={`/deployments/${deployment.id}`}>
                      <Button className="mt-4 w-full">Start Review →</Button>
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* HIGH */}
      {byHigh.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-bold text-amber-600 mb-4">📌 HIGH ({stats.high})</h2>
          <div className="space-y-3">
            {byHigh.map((deployment, index) => {
              const totalFindings = deployment.checks.reduce(
                (sum, check) => sum + check.totalFindings,
                0
              );
              const filteredFindings = deployment.checks.reduce(
                (sum, check) => sum + check.filteredFindings,
                0
              );
              const confidence =
                totalFindings > 0
                  ? Math.round(
                      100 -
                        (filteredFindings / totalFindings) * 100
                    )
                  : 50;

              return (
                <div
                  key={deployment.id}
                  onClick={() => setSelectedId(selectedId === deployment.id ? null : deployment.id)}
                  className="bg-white rounded-lg border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {deployment.serviceName} {deployment.version}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatTimeAgo(deployment.createdAt)} by {deployment.developerName}
                      </p>
                    </div>
                    <Badge variant="warning">MEDIUM RISK</Badge>
                  </div>

                  {selectedId === deployment.id && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <ConfidenceGauge confidence={confidence} label="AI Risk Assessment" />
                      <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                        <p className="text-sm text-amber-900">
                          ⏱️ Waiting: <strong>{estimateReviewTime(index + 1)}</strong>
                        </p>
                      </div>
                      <Link href={`/deployments/${deployment.id}`}>
                        <Button className="mt-4 w-full">Start Review →</Button>
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MEDIUM */}
      {byMedium.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-blue-600 mb-4">📋 MEDIUM ({stats.medium})</h2>
          <div className="space-y-3">
            {byMedium.map((deployment, index) => (
              <div
                key={deployment.id}
                onClick={() => setSelectedId(selectedId === deployment.id ? null : deployment.id)}
                className="bg-white rounded-lg border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {deployment.serviceName} {deployment.version}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatTimeAgo(deployment.createdAt)}
                    </p>
                  </div>
                </div>

                {selectedId === deployment.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <ConfidenceGauge confidence={30} label="AI Risk Assessment" />
                    <div className="mt-4">
                      <Link href={`/deployments/${deployment.id}`}>
                        <Button className="w-full">Start Review →</Button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {deployments.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-600 text-lg">🎉 All deployments reviewed!</p>
          <p className="text-gray-500 mt-2">No pending reviews at this time</p>
        </div>
      )}
    </div>
  );
}
