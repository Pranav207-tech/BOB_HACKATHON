
import React from 'react';
import { Link } from 'react-router-dom';
import { mockLoans, mockAlerts } from '../constants';
import { Alert, RiskLevel } from '../types';
import Card from '../components/Card';
import RiskBadge from '../components/RiskBadge';
import { ArrowTrendingUpIcon, BanknotesIcon, ExclamationTriangleIcon, ShieldExclamationIcon } from '@heroicons/react/24/outline';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS: Record<RiskLevel, string> = {
  [RiskLevel.Low]: '#388E3C',
  [RiskLevel.Medium]: '#FFA000',
  [RiskLevel.High]: '#F57C00',
  [RiskLevel.Critical]: '#D32F2F',
};

const Dashboard: React.FC = () => {
  const totalLoanValue = mockLoans.reduce((acc, loan) => acc + loan.loanAmount, 0);
  const highRiskAccounts = mockLoans.filter(loan => loan.riskLevel === RiskLevel.High || loan.riskLevel === RiskLevel.Critical).length;

  const riskDistribution = mockLoans.reduce((acc, loan) => {
    const level = loan.riskLevel;
    const existing = acc.find(item => item.name === level);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: level, value: 1 });
    }
    return acc;
  }, [] as { name: RiskLevel; value: number }[]);

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Loan Value" value={`$${(totalLoanValue / 1_000_000).toFixed(2)}M`} icon={BanknotesIcon} color="bg-blue-500" />
        <Card title="Portfolio at Risk" value={`${highRiskAccounts}`} icon={ShieldExclamationIcon} color="bg-danger" />
        <Card title="Active Alerts" value={`${mockAlerts.length}`} icon={ExclamationTriangleIcon} color="bg-warning" />
        <Card title="Repayment Rate" value="92.8%" icon={ArrowTrendingUpIcon} color="bg-success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Alerts */}
        <div className="lg:col-span-2 bg-surface rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Recent High-Priority Alerts</h2>
          <div className="space-y-4">
            {mockAlerts.slice(0, 4).map((alert: Alert) => (
              <div key={alert.id} className="flex items-start p-4 rounded-lg bg-red-50 border border-red-200">
                <ExclamationTriangleIcon className="h-6 w-6 text-danger mr-4 mt-1" />
                <div>
                  <div className="flex items-center space-x-2">
                     <p className="font-semibold">{alert.borrowerName}</p>
                     <RiskBadge level={alert.riskLevel}/>
                  </div>
                  <p className="text-sm text-gray-600">{alert.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{alert.timestamp}</p>
                </div>
                 <Link to={`/npa-monitor/${alert.loanId}`} className="ml-auto text-sm font-medium text-primary hover:underline whitespace-nowrap">
                    View Loan
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Distribution Chart */}
        <div className="bg-surface rounded-lg shadow-md p-6 flex flex-col items-center">
            <h2 className="text-xl font-semibold mb-4 text-center">Loan Risk Distribution</h2>
             <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Pie
                        data={riskDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                    >
                        {riskDistribution.map((entry) => (
                            <Cell key={`cell-${entry.name}`} fill={COLORS[entry.name]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
