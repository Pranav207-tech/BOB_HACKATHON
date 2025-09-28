
export enum RiskLevel {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
  Critical = 'Critical'
}

export interface User {
  name: string;
  email: string;
  role: string;
}

export interface Loan {
  id: string;
  borrowerName: string;
  loanAmount: number;
  riskLevel: RiskLevel;
  repaymentProgress: number;
  lastActivity: string;
  sector: string;
  officer: string;
}

export interface Alert {
  id: string;
  loanId: string;
  borrowerName: string;
  message: string;
  timestamp: string;
  riskLevel: RiskLevel;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  officer: string;
  accountId: string;
  anomaly: string;
  severity: RiskLevel;
  details: string;
}

export interface StressTestResult {
  riskScore: number;
  summary: string;
  keyFactors: string[];
}

export interface SmartAuditReport {
    reportSummary: string;
    criticalRisks: string[];
    recommendedActions: string[];
}
