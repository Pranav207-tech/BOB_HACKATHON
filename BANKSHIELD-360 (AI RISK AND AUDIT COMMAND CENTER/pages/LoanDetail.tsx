
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockLoans, mockAlerts } from '../constants';
import { RiskLevel } from '../types';
import RiskBadge from '../components/RiskBadge';
import { ArrowLeftIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const repaymentHistoryData = [
  { name: 'Jan', payment: 4000 },
  { name: 'Feb', payment: 3000 },
  { name: 'Mar', payment: 5000 },
  { name: 'Apr', payment: 2780 },
  { name: 'May', payment: 1890 },
  { name: 'Jun', payment: 2390 },
  { name: 'Jul', payment: 3490 },
];

const LoanDetail: React.FC = () => {
  const { loanId } = useParams<{ loanId: string }>();
  const loan = mockLoans.find(l => l.id === loanId);
  const alerts = mockAlerts.filter(a => a.loanId === loanId);

  if (!loan) {
    return (
      <div className="text-center p-8">
        <h2 className="text-2xl font-bold">Loan not found</h2>
        <Link to="/npa-monitor" className="text-primary hover:underline mt-4 inline-block">
          Back to NPA Monitor
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/npa-monitor" className="flex items-center text-sm font-medium text-gray-600 hover:text-primary">
        <ArrowLeftIcon className="h-4 w-4 mr-2" />
        Back to NPA Monitor
      </Link>
      
      {/* Header */}
      <div className="bg-surface rounded-lg shadow-md p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-on-surface">{loan.borrowerName}</h1>
            <p className="text-gray-500 mt-1">Loan ID: {loan.id}</p>
          </div>
          <div className="mt-4 md:mt-0">
            <span className="text-sm font-medium text-gray-500 mr-2">Current Risk:</span>
            <RiskBadge level={loan.riskLevel} />
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
            <div className="bg-surface rounded-lg shadow-md p-6">
                <h3 className="font-semibold text-lg mb-4">Key Information</h3>
                <ul className="space-y-3 text-sm">
                    <li className="flex justify-between">
                        <span className="text-gray-500">Loan Amount:</span>
                        <span className="font-medium">${loan.loanAmount.toLocaleString()}</span>
                    </li>
                    <li className="flex justify-between">
                        <span className="text-gray-500">Sector:</span>
                        <span className="font-medium">{loan.sector}</span>
                    </li>
                     <li className="flex justify-between">
                        <span className="text-gray-500">Loan Officer:</span>
                        <span className="font-medium">{loan.officer}</span>
                    </li>
                     <li className="flex justify-between">
                        <span className="text-gray-500">Last Activity:</span>
                        <span className="font-medium">{loan.lastActivity}</span>
                    </li>
                </ul>
            </div>
             <div className="bg-surface rounded-lg shadow-md p-6">
                <h3 className="font-semibold text-lg mb-4">Repayment Progress</h3>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-primary h-4 rounded-full text-center text-white text-xs" style={{ width: `${loan.repaymentProgress}%` }}>
                    {loan.repaymentProgress}%
                  </div>
                </div>
            </div>
        </div>
        <div className="md:col-span-2 bg-surface rounded-lg shadow-md p-6">
            <h3 className="font-semibold text-lg mb-4">Repayment History</h3>
             <ResponsiveContainer width="100%" height={250}>
                <BarChart data={repaymentHistoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="payment" fill="#0D47A1" />
                </BarChart>
              </ResponsiveContainer>
        </div>
      </div>
      
      {/* Alerts */}
      {alerts.length > 0 && (
          <div className="bg-surface rounded-lg shadow-md p-6">
               <h3 className="font-semibold text-lg mb-4 text-danger">Active Alerts</h3>
               <div className="space-y-4">
                {alerts.map(alert => (
                     <div key={alert.id} className="flex items-start p-4 rounded-lg bg-red-50 border border-red-200">
                        <ExclamationTriangleIcon className="h-6 w-6 text-danger mr-4 mt-1" />
                        <div>
                            <p className="font-semibold">{alert.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{alert.timestamp}</p>
                        </div>
                     </div>
                ))}
               </div>
          </div>
      )}

    </div>
  );
};

export default LoanDetail;
