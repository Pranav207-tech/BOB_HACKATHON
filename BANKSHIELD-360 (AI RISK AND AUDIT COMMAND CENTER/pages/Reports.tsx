
import React from 'react';
import { DocumentArrowDownIcon, TableCellsIcon, ShieldExclamationIcon } from '@heroicons/react/24/outline';
import { mockLoans, mockAuditLogs } from '../constants';

const Reports: React.FC = () => {

  const convertToCSV = (data: any[]): string => {
    if (data.length === 0) return '';
    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(','), 
      ...data.map(row => 
        headers.map(fieldName => 
          JSON.stringify(row[fieldName], (_, value) => value === null ? '' : value)
        ).join(',')
      )
    ];
    return csvRows.join('\r\n');
  };

  const downloadCSV = (data: any[], filename: string) => {
    const csvString = convertToCSV(data);
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="space-y-8">
        <div className="bg-surface rounded-lg shadow-md p-6">
             <h2 className="text-2xl font-bold text-on-surface">Download Center</h2>
             <p className="mt-1 text-gray-500">Generate and download detailed reports for analysis and compliance.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface rounded-lg shadow-md p-6 flex flex-col items-start">
                <div className="bg-primary/10 text-primary rounded-lg p-3 mb-4">
                    <TableCellsIcon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold">Loan Portfolio Report</h3>
                <p className="text-gray-600 mt-2 mb-4 flex-grow">
                    Export a complete snapshot of all active loan accounts, including borrower details, loan amounts, risk levels, and repayment progress.
                </p>
                <button 
                    onClick={() => downloadCSV(mockLoans, 'loan_portfolio_report.csv')}
                    className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light"
                >
                    <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
                    Download CSV
                </button>
            </div>
            <div className="bg-surface rounded-lg shadow-md p-6 flex flex-col items-start">
                 <div className="bg-danger/10 text-danger rounded-lg p-3 mb-4">
                    <ShieldExclamationIcon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold">Audit Log Anomaly Report</h3>
                <p className="text-gray-600 mt-2 mb-4 flex-grow">
                    Generate a detailed report of all flagged anomalies from the Smart Audit Bot, including timestamps, officers involved, and severity levels.
                </p>
                <button 
                    onClick={() => downloadCSV(mockAuditLogs, 'audit_anomaly_report.csv')}
                    className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light"
                >
                    <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
                    Download CSV
                </button>
            </div>
        </div>
    </div>
  );
};

export default Reports;
