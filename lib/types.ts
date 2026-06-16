// Type definitions for SecureFlow

export type DeploymentStatus =
  | 'pending'
  | 'checking'
  | 'review_pending'
  | 'approved'
  | 'rejected'
  | 'deployed';

export type RiskLevel = 'critical' | 'high' | 'medium' | 'low';

export type Finding = {
  id: string;
  title: string;
  severity: RiskLevel;
  file: string;
  line: number;
  description: string;
  aiConfidence: number; // 0-100, higher = more likely real risk
  isFiltered: boolean;
};

export type SecurityCheck = {
  id: string;
  tool: 'SAST' | 'DAST' | 'Container';
  status: 'pending' | 'completed' | 'failed';
  totalFindings: number;
  filteredFindings: number;
  findings: Finding[];
};

export type Deployment = {
  id: string;
  serviceName: string;
  version: string;
  commit: string;
  branch: string;
  status: DeploymentStatus;
  developerId: string;
  developerName: string;
  createdAt: Date;
  approvedAt?: Date;
  checks: SecurityCheck[];
  riskLevel: RiskLevel;
};

export type ReviewDecision = 'approved' | 'rejected' | 'changes_requested';

export type Review = {
  id: string;
  deploymentId: string;
  reviewerId: string;
  reviewerName: string;
  decision?: ReviewDecision;
  reason?: string;
  createdAt: Date;
  completedAt?: Date;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'developer' | 'security_reviewer' | 'admin';
  team: string;
};
