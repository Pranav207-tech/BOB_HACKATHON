
import React from 'react';
import { RiskLevel } from '../types';

interface RiskBadgeProps {
  level: RiskLevel;
}

const riskColorMap: Record<RiskLevel, string> = {
  [RiskLevel.Low]: 'bg-success/20 text-success border border-success/30',
  [RiskLevel.Medium]: 'bg-warning/20 text-warning border border-warning/30',
  [RiskLevel.High]: 'bg-orange-500/20 text-orange-500 border border-orange-500/30',
  [RiskLevel.Critical]: 'bg-danger/20 text-danger border border-danger/30',
};

const RiskBadge: React.FC<RiskBadgeProps> = ({ level }) => {
  return (
    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${riskColorMap[level]}`}>
      {level}
    </span>
  );
};

export default RiskBadge;
