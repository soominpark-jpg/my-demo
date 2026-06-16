import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { RiskLevel, DeploymentStatus } from './types';
import { formatDistanceToNow } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getRiskColor(risk: RiskLevel): string {
  switch (risk) {
    case 'critical':
      return 'text-red-600 bg-red-50 border-red-200';
    case 'high':
      return 'text-amber-600 bg-amber-50 border-amber-200';
    case 'medium':
      return 'text-blue-600 bg-blue-50 border-blue-200';
    case 'low':
      return 'text-green-600 bg-green-50 border-green-200';
  }
}

export function getRiskBadgeColor(risk: RiskLevel): string {
  switch (risk) {
    case 'critical':
      return 'bg-red-100 text-red-800';
    case 'high':
      return 'bg-amber-100 text-amber-800';
    case 'medium':
      return 'bg-blue-100 text-blue-800';
    case 'low':
      return 'bg-green-100 text-green-800';
  }
}

export function getStatusColor(status: DeploymentStatus): string {
  switch (status) {
    case 'pending':
      return 'bg-gray-100 text-gray-800';
    case 'checking':
      return 'bg-blue-100 text-blue-800';
    case 'review_pending':
      return 'bg-amber-100 text-amber-800';
    case 'approved':
      return 'bg-green-100 text-green-800';
    case 'rejected':
      return 'bg-red-100 text-red-800';
    case 'deployed':
      return 'bg-green-100 text-green-800';
  }
}

export function getStatusIcon(status: DeploymentStatus): string {
  switch (status) {
    case 'pending':
      return '⏱️';
    case 'checking':
      return '🔄';
    case 'review_pending':
      return '⏳';
    case 'approved':
      return '✅';
    case 'rejected':
      return '❌';
    case 'deployed':
      return '🚀';
  }
}

export function getStatusLabel(status: DeploymentStatus): string {
  switch (status) {
    case 'pending':
      return 'Pending';
    case 'checking':
      return 'Checking';
    case 'review_pending':
      return 'Review Pending';
    case 'approved':
      return 'Approved';
    case 'rejected':
      return 'Rejected';
    case 'deployed':
      return 'Deployed';
  }
}

export function formatTimeAgo(date: Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function calculateFalsePositiveRate(
  totalFindings: number,
  filteredFindings: number
): number {
  if (totalFindings === 0) return 0;
  return Math.round((filteredFindings / totalFindings) * 100);
}

export function getConfidenceColor(confidence: number): string {
  if (confidence >= 70) return 'bg-red-500';
  if (confidence >= 50) return 'bg-amber-500';
  return 'bg-blue-500';
}

export function getConfidenceLabel(confidence: number): string {
  if (confidence >= 70) return 'Likely Real Risk';
  if (confidence >= 50) return 'Uncertain';
  return 'Likely False Positive';
}

export function estimateReviewTime(queuePosition: number): string {
  const minutesPerReview = 10;
  const estimated = queuePosition * minutesPerReview;

  if (estimated < 60) {
    return `${estimated} min`;
  }

  const hours = Math.floor(estimated / 60);
  const mins = estimated % 60;
  return `${hours}h ${mins}m`;
}
