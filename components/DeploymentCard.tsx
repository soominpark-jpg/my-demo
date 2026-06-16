'use client';

import Link from 'next/link';
import { Deployment } from '@/lib/types';
import {
  getStatusIcon,
  getStatusLabel,
  getStatusColor,
  getRiskBadgeColor,
  formatTimeAgo,
  calculateFalsePositiveRate,
} from '@/lib/utils';
import { ProgressBar } from './ProgressBar';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import React from 'react';

interface DeploymentCardProps {
  deployment: Deployment;
  compact?: boolean;
}

export function DeploymentCard({ deployment, compact = false }: DeploymentCardProps) {
  const totalFindings = deployment.checks.reduce((sum, check) => sum + check.totalFindings, 0);
  const filteredFindings = deployment.checks.reduce(
    (sum, check) => sum + check.filteredFindings,
    0
  );
  const fpRate = calculateFalsePositiveRate(totalFindings, filteredFindings);

  const statusIcon = getStatusIcon(deployment.status);
  const statusLabel = getStatusLabel(deployment.status);
  const statusColor = getStatusColor(deployment.status);

  if (compact) {
    return (
      <Link href={`/deployments/${deployment.id}`}>
        <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-gray-900">
                {deployment.serviceName} {deployment.version}
              </h3>
              <p className="text-xs text-gray-500">{deployment.commit.slice(0, 7)}</p>
            </div>
            <Badge variant={deployment.riskLevel as any}>{deployment.riskLevel}</Badge>
          </div>

          <div className="text-xs text-gray-600 mb-3">
            {formatTimeAgo(deployment.createdAt)} · {deployment.developerName}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg">{statusIcon}</span>
            <Badge className={statusColor}>{statusLabel}</Badge>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/deployments/${deployment.id}`}>
      <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all cursor-pointer">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">
              {deployment.serviceName} {deployment.version}
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Commit: {deployment.commit} · {formatTimeAgo(deployment.createdAt)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={deployment.riskLevel as any}>{deployment.riskLevel.toUpperCase()}</Badge>
            <Badge className={statusColor}>{statusIcon}</Badge>
          </div>
        </div>

        {deployment.status === 'checking' && (
          <div className="mb-4">
            <ProgressBar
              progress={40}
              label="Security Check"
              variant={deployment.riskLevel === 'low' ? 'success' : 'warning'}
            />
          </div>
        )}

        {deployment.status === 'review_pending' && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>{totalFindings}</strong> warnings found · <strong>{filteredFindings}</strong>{' '}
              filtered ({fpRate}%) · <strong>{totalFindings - filteredFindings}</strong> to review
            </p>
          </div>
        )}

        <div className="flex items-center gap-2 text-sm">
          <span className="text-2xl">{statusIcon}</span>
          <span className="font-medium text-gray-900">{statusLabel}</span>
        </div>
      </div>
    </Link>
  );
}
