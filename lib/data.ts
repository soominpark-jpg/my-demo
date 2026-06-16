// Dummy data for development

import { Deployment, Review, User } from './types';

export const users: User[] = [
  {
    id: 'dev-1',
    name: 'Jun-ho Kim',
    email: 'jun-ho@company.com',
    role: 'developer',
    team: 'Backend',
  },
  {
    id: 'dev-2',
    name: 'Su-jin Lee',
    email: 'su-jin@company.com',
    role: 'developer',
    team: 'Frontend',
  },
  {
    id: 'sec-1',
    name: 'Manager Park',
    email: 'park@company.com',
    role: 'security_reviewer',
    team: 'Security',
  },
  {
    id: 'admin-1',
    name: 'CTO Admin',
    email: 'admin@company.com',
    role: 'admin',
    team: 'Leadership',
  },
];

export const deployments: Deployment[] = [
  {
    id: 'deploy-1',
    serviceName: 'api-backend',
    version: 'v2.1.0',
    commit: 'abc123def456',
    branch: 'main',
    status: 'checking',
    developerId: 'dev-1',
    developerName: 'Jun-ho Kim',
    createdAt: new Date(Date.now() - 2 * 60000), // 2 minutes ago
    checks: [
      {
        id: 'check-1-1',
        tool: 'SAST',
        status: 'completed',
        totalFindings: 45,
        filteredFindings: 42,
        findings: [
          {
            id: 'f-1-1',
            title: 'Hardcoded Password',
            severity: 'low',
            file: 'config/db.js',
            line: 15,
            description: 'Potential hardcoded credential detected',
            aiConfidence: 25,
            isFiltered: true,
          },
          {
            id: 'f-1-2',
            title: 'Weak Encryption',
            severity: 'low',
            file: 'utils/crypto.js',
            line: 32,
            description: 'Using outdated encryption algorithm',
            aiConfidence: 35,
            isFiltered: true,
          },
        ],
      },
      {
        id: 'check-1-2',
        tool: 'DAST',
        status: 'completed',
        totalFindings: 12,
        filteredFindings: 11,
        findings: [
          {
            id: 'f-1-3',
            title: 'Missing Security Header',
            severity: 'low',
            file: 'middleware/headers.js',
            line: 8,
            description: 'X-Frame-Options header not set',
            aiConfidence: 40,
            isFiltered: true,
          },
        ],
      },
      {
        id: 'check-1-3',
        tool: 'Container',
        status: 'pending',
        totalFindings: 0,
        filteredFindings: 0,
        findings: [],
      },
    ],
    riskLevel: 'low',
  },
  {
    id: 'deploy-2',
    serviceName: 'web-frontend',
    version: 'v1.5.2',
    commit: 'def456ghi789',
    branch: 'main',
    status: 'review_pending',
    developerId: 'dev-2',
    developerName: 'Su-jin Lee',
    createdAt: new Date(Date.now() - 45 * 60000), // 45 minutes ago
    checks: [
      {
        id: 'check-2-1',
        tool: 'SAST',
        status: 'completed',
        totalFindings: 28,
        filteredFindings: 23,
        findings: [
          {
            id: 'f-2-1',
            title: 'SQL Injection Risk',
            severity: 'high',
            file: 'services/user-service.js',
            line: 145,
            description: 'User input directly in SQL query',
            aiConfidence: 75,
            isFiltered: false,
          },
          {
            id: 'f-2-2',
            title: 'Hardcoded Credential',
            severity: 'medium',
            file: 'config/secrets.js',
            line: 23,
            description: 'Database password hardcoded in source',
            aiConfidence: 30,
            isFiltered: true,
          },
          {
            id: 'f-2-3',
            title: 'Missing Input Validation',
            severity: 'medium',
            file: 'middlewares/auth.js',
            line: 82,
            description: 'User input not validated before use',
            aiConfidence: 55,
            isFiltered: false,
          },
        ],
      },
      {
        id: 'check-2-2',
        tool: 'DAST',
        status: 'completed',
        totalFindings: 5,
        filteredFindings: 5,
        findings: [],
      },
      {
        id: 'check-2-3',
        tool: 'Container',
        status: 'completed',
        totalFindings: 8,
        filteredFindings: 8,
        findings: [],
      },
    ],
    riskLevel: 'high',
  },
  {
    id: 'deploy-3',
    serviceName: 'payment-service',
    version: 'v1.8.2',
    commit: 'xyz789abc123',
    branch: 'main',
    status: 'review_pending',
    developerId: 'dev-1',
    developerName: 'Jun-ho Kim',
    createdAt: new Date(Date.now() - 120 * 60000), // 2 hours ago
    checks: [
      {
        id: 'check-3-1',
        tool: 'SAST',
        status: 'completed',
        totalFindings: 35,
        filteredFindings: 30,
        findings: [
          {
            id: 'f-3-1',
            title: 'SQL Injection - Payment Handler',
            severity: 'critical',
            file: 'handlers/payment-handler.js',
            line: 234,
            description: 'SQL query built with string concatenation',
            aiConfidence: 85,
            isFiltered: false,
          },
          {
            id: 'f-3-2',
            title: 'Unencrypted Credential Storage',
            severity: 'high',
            file: 'models/payment.js',
            line: 56,
            description: 'API keys stored without encryption',
            aiConfidence: 88,
            isFiltered: false,
          },
        ],
      },
      {
        id: 'check-3-2',
        tool: 'DAST',
        status: 'completed',
        totalFindings: 3,
        filteredFindings: 3,
        findings: [],
      },
      {
        id: 'check-3-3',
        tool: 'Container',
        status: 'completed',
        totalFindings: 2,
        filteredFindings: 2,
        findings: [],
      },
    ],
    riskLevel: 'critical',
  },
  {
    id: 'deploy-4',
    serviceName: 'services-api',
    version: 'v3.2.1',
    commit: 'jkl012mno345',
    branch: 'main',
    status: 'deployed',
    developerId: 'dev-2',
    developerName: 'Su-jin Lee',
    createdAt: new Date(Date.now() - 2 * 3600000), // 2 hours ago
    approvedAt: new Date(Date.now() - 1.5 * 3600000),
    checks: [
      {
        id: 'check-4-1',
        tool: 'SAST',
        status: 'completed',
        totalFindings: 15,
        filteredFindings: 15,
        findings: [],
      },
      {
        id: 'check-4-2',
        tool: 'DAST',
        status: 'completed',
        totalFindings: 2,
        filteredFindings: 2,
        findings: [],
      },
      {
        id: 'check-4-3',
        tool: 'Container',
        status: 'completed',
        totalFindings: 0,
        filteredFindings: 0,
        findings: [],
      },
    ],
    riskLevel: 'low',
  },
  {
    id: 'deploy-5',
    serviceName: 'batch-worker',
    version: 'v1.0.5',
    commit: 'pqr678stu901',
    branch: 'main',
    status: 'deployed',
    developerId: 'dev-1',
    developerName: 'Jun-ho Kim',
    createdAt: new Date(Date.now() - 24 * 3600000), // 1 day ago
    approvedAt: new Date(Date.now() - 23.5 * 3600000),
    checks: [
      {
        id: 'check-5-1',
        tool: 'SAST',
        status: 'completed',
        totalFindings: 8,
        filteredFindings: 8,
        findings: [],
      },
      {
        id: 'check-5-2',
        tool: 'DAST',
        status: 'completed',
        totalFindings: 1,
        filteredFindings: 1,
        findings: [],
      },
      {
        id: 'check-5-3',
        tool: 'Container',
        status: 'completed',
        totalFindings: 0,
        filteredFindings: 0,
        findings: [],
      },
    ],
    riskLevel: 'low',
  },
];

export const reviews: Review[] = [
  {
    id: 'review-2',
    deploymentId: 'deploy-2',
    reviewerId: 'sec-1',
    reviewerName: 'Manager Park',
    decision: undefined,
    createdAt: new Date(Date.now() - 45 * 60000),
  },
  {
    id: 'review-3',
    deploymentId: 'deploy-3',
    reviewerId: 'sec-1',
    reviewerName: 'Manager Park',
    decision: undefined,
    createdAt: new Date(Date.now() - 120 * 60000),
  },
  {
    id: 'review-4',
    deploymentId: 'deploy-4',
    reviewerId: 'sec-1',
    reviewerName: 'Manager Park',
    decision: 'approved',
    reason: 'All checks passed. No critical issues found.',
    createdAt: new Date(Date.now() - 1.5 * 3600000),
    completedAt: new Date(Date.now() - 1.5 * 3600000),
  },
];

// Helper functions
export function getDeploymentById(id: string): Deployment | undefined {
  return deployments.find((d) => d.id === id);
}

export function getReviewByDeploymentId(deploymentId: string): Review | undefined {
  return reviews.find((r) => r.deploymentId === deploymentId);
}

export function getPendingReviews(): Deployment[] {
  return deployments.filter((d) => d.status === 'review_pending');
}

export function getRecentDeployments(limit: number = 10): Deployment[] {
  return [...deployments]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, limit);
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function calculateDeploymentStats() {
  const total = deployments.length;
  const deployed = deployments.filter((d) => d.status === 'deployed').length;
  const pending = deployments.filter((d) => d.status === 'review_pending').length;
  const checking = deployments.filter((d) => d.status === 'checking').length;

  return {
    total,
    deployed,
    pending,
    checking,
  };
}
