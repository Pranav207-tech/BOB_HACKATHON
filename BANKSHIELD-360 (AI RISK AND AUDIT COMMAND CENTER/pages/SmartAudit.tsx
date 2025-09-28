
import React, { useState } from 'react';
import { mockAuditLogs } from '../constants';
import { AuditLog, SmartAuditReport } from '../types';
import RiskBadge from '../components/RiskBadge';
import { DocumentMagnifyingGlassIcon, LightBulbIcon } from '@heroicons/react/24/outline';
import { generateAuditReport } from '../services/geminiService';
import { CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/solid';

const SmartAudit: React.FC = () => {
    const [report, setReport] = useState<SmartAuditReport | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateReport = async () => {
        setLoading(true);
        setError(null);
        setReport(null);
        try {
            const result = await generateAuditReport(mockAuditLogs.slice(0, 5));
            setReport(result);
        } catch (err) {
            setError('Failed to generate audit report. Please try again.');
        } finally {
            setLoading(false);
        }
    };

  return (
    <div className="space-y-8">
        <div className="bg-surface rounded-lg shadow-md p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-2xl font-semibold">Smart Audit Bot</h2>
                    <p className="text-sm text-gray-500 mt-1">Continuously monitoring transactions for anomalies.</p>
                </div>
                <button 
                    onClick={handleGenerateReport}
                    disabled={loading}
                    className="mt-4 md:mt-0 flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light disabled:bg-gray-400"
                >
                    {loading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <><DocumentMagnifyingGlassIcon className="h-5 w-5 mr-2" />Generate Instant Report</>}
                </button>
            </div>
        </div>

        {/* AI Generated Report Section */}
        {loading && <div className="text-center p-8 bg-surface rounded-lg shadow-md"><div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary mx-auto"></div><p className="mt-4 text-lg">Generating AI Audit Summary...</p></div>}
        {error && <div className="text-center text-danger bg-red-50 p-8 rounded-lg shadow-md"><ExclamationCircleIcon className="h-12 w-12 mx-auto mb-2" /><p>{error}</p></div>}
        {report && (
            <div className="bg-surface rounded-lg shadow-md p-6 animate-fade-in space-y-6">
                 <h3 className="text-xl font-bold text-primary flex items-center"><LightBulbIcon className="h-6 w-6 mr-2 text-secondary" />AI-Generated Audit Summary</h3>
                 <div>
                    <h4 className="font-semibold mb-2">Report Overview</h4>
                    <p className="text-gray-700 bg-gray-50 p-4 rounded-md border">{report.reportSummary}</p>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold mb-2">Critical Risks</h4>
                        <ul className="space-y-2">
                           {report.criticalRisks.map((risk, i) => (
                                <li key={i} className="flex items-start p-3 bg-red-50 rounded-md border border-red-200">
                                    <ExclamationCircleIcon className="h-5 w-5 text-danger mr-2 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-red-900">{risk}</span>
                                </li>
                           ))}
                        </ul>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Recommended Actions</h4>
                        <ul className="space-y-2">
                           {report.recommendedActions.map((action, i) => (
                                <li key={i} className="flex items-start p-3 bg-green-50 rounded-md border border-green-200">
                                    <CheckCircleIcon className="h-5 w-5 text-success mr-2 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-green-900">{action}</span>
                                </li>
                           ))}
                        </ul>
                    </div>
                 </div>
            </div>
        )}

      {/* Audit Log Table */}
      <div className="bg-surface rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b">
          <h3 className="text-xl font-semibold">Anomaly Feed</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Officer</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Anomaly Detected</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Severity</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockAuditLogs.map((log: AuditLog) => (
                <tr key={log.id} className="hover:bg-gray-50 transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{log.timestamp}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{log.officer}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{log.anomaly}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm"><RiskBadge level={log.severity} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SmartAudit;
