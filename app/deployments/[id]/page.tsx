'use client';

import React from 'react';
import { getDeploymentById, getReviewByDeploymentId } from '@/lib/data';
import {
  getStatusIcon,
  getStatusLabel,
  getRiskBadgeColor,
  getRiskColor,
  formatTimeAgo,
  calculateFalsePositiveRate,
} from '@/lib/utils';
import { ConfidenceGauge } from '@/components/ConfidenceGauge';
import { ProgressBar } from '@/components/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import Link from 'next/link';

interface DeploymentDetailsPageProps {
  params: {
    id: string;
  };
}

export default function DeploymentDetailsPage({ params }: DeploymentDetailsPageProps) {
  const deployment = getDeploymentById(params.id);
  const review = deployment ? getReviewByDeploymentId(deployment.id) : null;

  if (!deployment) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <p className="text-gray-600 text-lg">Deployment not found</p>
          <Link href="/dashboard">
            <Button className="mt-4">← Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  const totalFindings = deployment.checks.reduce((sum, check) => sum + check.totalFindings, 0);
  const filteredFindings = deployment.checks.reduce(
    (sum, check) => sum + check.filteredFindings,
    0
  );
  const fpRate = calculateFalsePositiveRate(totalFindings, filteredFindings);

  const statusIcon = getStatusIcon(deployment.status);
  const statusLabel = getStatusLabel(deployment.status);
  const riskColor = getRiskColor(deployment.riskLevel);
  const riskBadgeColor = getRiskBadgeColor(deployment.riskLevel);

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">📊 Deployment Information</h3>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Commit</span>
                <span className="font-medium text-gray-900">{deployment.commit}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Branch</span>
                <span className="font-medium text-gray-900">{deployment.branch}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Requested by</span>
                <span className="font-medium text-gray-900">{deployment.developerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Submitted at</span>
                <span className="font-medium text-gray-900">{formatTimeAgo(deployment.createdAt)}</span>
              </div>
            </div>
          </div>

          {deployment.status === 'review_pending' && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">⏱️ Review Queue Status</h3>
              <ProgressBar progress={20} label="Queue" variant="warning" />
              <div className="mt-4 space-y-2">
                <p className="text-sm text-gray-600">
                  <strong>4 deployments</strong> ahead of you
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Est. 45 min</strong> (±15 min) remaining
                </p>
              </div>
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'findings',
      label: 'Security Findings',
      content: (
        <div className="space-y-6">
          {deployment.checks.map((check) => (
            <div key={check.id} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {check.tool === 'SAST' ? '🔍 SAST (Static Analysis)' : ''}
                    {check.tool === 'DAST' ? '🌐 DAST (Dynamic Analysis)' : ''}
                    {check.tool === 'Container' ? '📦 Container Scan' : ''}
                  </h3>
                </div>
                {check.findings.length === 0 ? (
                  <Badge variant="success">✅ No issues</Badge>
                ) : (
                  <Badge variant="warning">⚠️ {check.findings.length} to review</Badge>
                )}
              </div>

              <div className="text-sm text-gray-600 mb-4">
                Total: <strong>{check.totalFindings}</strong> warnings · Filtered:{' '}
                <strong>{check.filteredFindings}</strong>
              </div>

              {check.findings.map((finding) => (
                <div
                  key={finding.id}
                  className={`border-l-4 rounded-lg p-4 mb-3 ${
                    finding.severity === 'critical'
                      ? 'border-red-500 bg-red-50'
                      : finding.severity === 'high'
                        ? 'border-amber-500 bg-amber-50'
                        : 'border-blue-500 bg-blue-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{finding.title}</h4>
                    {finding.isFiltered && (
                      <Badge variant="default" className="text-xs">
                        Filtered
                      </Badge>
                    )}
                  </div>

                  <div className="text-xs text-gray-600 mb-3">
                    {finding.file}:{finding.line} · Severity: {finding.severity.toUpperCase()}
                  </div>

                  <p className="text-sm text-gray-700 mb-3">{finding.description}</p>

                  <ConfidenceGauge confidence={finding.aiConfidence} label="AI Confidence" />
                </div>
              ))}
            </div>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm">
            ← Back
          </Button>
        </Link>

        <div className="flex items-start justify-between mt-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {deployment.serviceName} {deployment.version}
            </h1>
            <p className="text-gray-600 mt-2">{deployment.commit.slice(0, 20)}...</p>
          </div>
          <div className="flex gap-2">
            <Badge className={riskBadgeColor}>{deployment.riskLevel.toUpperCase()}</Badge>
            <Badge className="bg-blue-100 text-blue-800">
              {statusIcon} {statusLabel}
            </Badge>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} defaultTab="overview" />

      {/* AI Filtering Impact */}
      <div className="mt-8 bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">📈 AI Filtering Impact</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{totalFindings}</div>
            <p className="text-xs text-gray-600">Original Warnings</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-amber-600">-{filteredFindings}</div>
            <p className="text-xs text-gray-600">AI Filtered ({fpRate}%)</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{totalFindings - filteredFindings}</div>
            <p className="text-xs text-gray-600">Final to Review</p>
          </div>
        </div>
      </div>

      {/* Review Info */}
      {review && (
        <div className="mt-8 bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">👥 Security Team Review</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Assigned to</span>
              <span className="font-medium text-gray-900">{review.reviewerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status</span>
              <span className="font-medium text-gray-900">
                {review.decision ? (
                  <Badge
                    variant={
                      review.decision === 'approved'
                        ? 'success'
                        : review.decision === 'rejected'
                          ? 'danger'
                          : 'warning'
                    }
                  >
                    {review.decision === 'approved' && '✅ Approved'}
                    {review.decision === 'rejected' && '❌ Rejected'}
                    {review.decision === 'changes_requested' && '⏸️ Changes Requested'}
                  </Badge>
                ) : (
                  'Awaiting Review'
                )}
              </span>
            </div>
            {review.reason && (
              <div>
                <span className="text-gray-600 block mb-2">Reason</span>
                <p className="text-gray-900">{review.reason}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Actions */}
      {deployment.status === 'approved' && !deployment.approvedAt && (
        <div className="mt-8 flex gap-4">
          <Button>🚀 Deploy to Production</Button>
          <Button variant="secondary">Cancel</Button>
        </div>
      )}
    </div>
  );
}
