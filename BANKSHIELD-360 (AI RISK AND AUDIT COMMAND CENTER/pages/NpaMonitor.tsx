
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockLoans } from '../constants';
import { Loan } from '../types';
import RiskBadge from '../components/RiskBadge';
import { ChevronRightIcon } from '@heroicons/react/24/solid';

const NpaMonitor: React.FC = () => {
  const navigate = useNavigate();

  const handleRowClick = (loanId: string) => {
    navigate(`/npa-monitor/${loanId}`);
  };
  
  return (
    <div className="bg-surface rounded-lg shadow-md overflow-hidden">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold">NPA Early Warning Monitor</h2>
        <p className="text-sm text-gray-500 mt-1">Monitoring {mockLoans.length} active corporate loan accounts.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan ID</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Borrower</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan Amount</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Level</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Repayment Progress</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Activity</th>
              <th scope="col" className="relative px-6 py-3"><span className="sr-only">View</span></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {mockLoans.map((loan: Loan) => (
              <tr key={loan.id} onClick={() => handleRowClick(loan.id)} className="hover:bg-gray-50 cursor-pointer transition-colors duration-150">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{loan.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{loan.borrowerName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">${loan.loanAmount.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm"><RiskBadge level={loan.riskLevel} /></td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-primary h-2.5 rounded-full" style={{ width: `${loan.repaymentProgress}%` }}></div>
                    </div>
                    <span className="ml-3 font-medium">{loan.repaymentProgress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{loan.lastActivity}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NpaMonitor;
