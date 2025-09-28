
import { Loan, Alert, AuditLog, RiskLevel } from './types';

export const mockLoans: Loan[] = [
  { id: 'LN001', borrowerName: 'Stark Industries', loanAmount: 50000000, riskLevel: RiskLevel.Low, repaymentProgress: 75, lastActivity: '2024-07-28', sector: 'Technology', officer: 'P. Potts' },
  { id: 'LN002', borrowerName: 'Wayne Enterprises', loanAmount: 75000000, riskLevel: RiskLevel.Low, repaymentProgress: 60, lastActivity: '2024-07-27', sector: 'Conglomerate', officer: 'L. Fox' },
  { id: 'LN003', borrowerName: 'Cyberdyne Systems', loanAmount: 30000000, riskLevel: RiskLevel.High, repaymentProgress: 25, lastActivity: '2024-07-15', sector: 'Defense', officer: 'M. Dyson' },
  { id: 'LN004', borrowerName: 'Ollivanders Wand Shop', loanAmount: 500000, riskLevel: RiskLevel.Medium, repaymentProgress: 50, lastActivity: '2024-07-25', sector: 'Retail', officer: 'G. Ollivander' },
  { id: 'LN005', borrowerName: 'Gekko & Co', loanAmount: 15000000, riskLevel: RiskLevel.Critical, repaymentProgress: 10, lastActivity: '2024-06-30', sector: 'Finance', officer: 'G. Gekko' },
  { id: 'LN006', borrowerName: 'Acme Corporation', loanAmount: 2500000, riskLevel: RiskLevel.Medium, repaymentProgress: 80, lastActivity: '2024-07-29', sector: 'Manufacturing', officer: 'W. Coyote' },
  { id: 'LN007', borrowerName: 'Soylent Corp', loanAmount: 12000000, riskLevel: RiskLevel.High, repaymentProgress: 40, lastActivity: '2024-07-22', sector: 'Food Production', officer: 'W. Simonson' },
  { id: 'LN008', borrowerName: 'Tyrell Corporation', loanAmount: 45000000, riskLevel: RiskLevel.Low, repaymentProgress: 90, lastActivity: '2024-07-30', sector: 'Biotechnology', officer: 'E. Tyrell' },
];

export const mockAlerts: Alert[] = [
  { id: 'AL001', loanId: 'LN005', borrowerName: 'Gekko & Co', message: 'Multiple missed payments. High chance of default.', timestamp: '2024-07-28 10:00 AM', riskLevel: RiskLevel.Critical },
  { id: 'AL002', loanId: 'LN003', borrowerName: 'Cyberdyne Systems', message: 'Unusual spending pattern detected.', timestamp: '2024-07-27 02:30 PM', riskLevel: RiskLevel.High },
  { id: 'AL003', loanId: 'LN007', borrowerName: 'Soylent Corp', message: 'Negative sector trend identified.', timestamp: '2024-07-26 09:15 AM', riskLevel: RiskLevel.High },
  { id: 'AL004', loanId: 'LN004', borrowerName: 'Ollivanders Wand Shop', message: 'Salary credit delayed by 5 days.', timestamp: '2024-07-25 04:00 PM', riskLevel: RiskLevel.Medium },
];

export const mockAuditLogs: AuditLog[] = [
  { id: 'AU001', timestamp: '2024-07-29 02:15 AM', officer: 'M. Dyson', accountId: 'ACC-CS-001', anomaly: 'Loan approved outside of business hours', severity: RiskLevel.High, details: 'Loan LN003 approved at 2:15 AM.' },
  { id: 'AU002', timestamp: '2024-07-28 04:30 PM', officer: 'G. Gekko', accountId: 'ACC-GC-001', anomaly: 'Risk assessment override without justification', severity: RiskLevel.Critical, details: 'Manual risk level reduction from High to Medium for LN005.' },
  { id: 'AU003', timestamp: '2024-07-28 11:00 AM', officer: 'P. Potts', accountId: 'ACC-SI-005', anomaly: 'Large cash withdrawal post-disbursement', severity: RiskLevel.Medium, details: '$5M withdrawn from account linked to LN001.' },
  { id: 'AU004', timestamp: '2024-07-27 09:00 PM', officer: 'M. Dyson', accountId: 'ACC-CS-002', anomaly: 'Multiple small loans to related entities', severity: RiskLevel.High, details: 'Three loans under $1M approved for companies with shared directors.' },
  { id: 'AU005', timestamp: '2024-07-26 03:00 PM', officer: 'L. Fox', accountId: 'ACC-WE-010', anomaly: 'Rapid loan repayment from unknown source', severity: RiskLevel.Medium, details: 'Unexpected $10M payment on LN002.' },
];
