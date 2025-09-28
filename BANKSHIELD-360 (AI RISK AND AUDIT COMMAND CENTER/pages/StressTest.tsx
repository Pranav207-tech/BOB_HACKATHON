
import React, { useState } from 'react';
import { runStressTest } from '../services/geminiService';
import { StressTestResult } from '../types';
import { LightBulbIcon, BeakerIcon } from '@heroicons/react/24/outline';
import { CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/solid';


const RiskScoreIndicator: React.FC<{ score: number }> = ({ score }) => {
    let colorClass = 'bg-success';
    let text = 'Low Risk';
    if (score > 40) {
        colorClass = 'bg-warning';
        text = 'Medium Risk';
    }
    if (score > 70) {
        colorClass = 'bg-danger';
        text = 'High Risk';
    }

    const rotation = (score / 100) * 180 - 90;

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-48 h-24 overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-full border-t-4 border-l-4 border-r-4 border-gray-200 rounded-t-full"></div>
                 <div className={`absolute top-0 left-0 w-full h-full rounded-t-full border-4 ${colorClass.replace('bg-', 'border-')} clip-path-half-circle`}></div>
                 <div style={{ transform: `rotate(${rotation}deg)` }} className="absolute bottom-0 left-1/2 w-1 h-24 bg-gray-700 origin-bottom transition-transform duration-500">
                    <div className="w-3 h-3 bg-gray-800 rounded-full -ml-1"></div>
                 </div>
            </div>
            <div className="text-4xl font-bold mt-2" style={{color: colorClass.replace('bg-', 'text-')}}>{score}</div>
            <div className={`text-lg font-semibold ${colorClass.replace('bg-', 'text-')}`}>{text}</div>
        </div>
    );
};


const StressTest: React.FC = () => {
  const [companyName, setCompanyName] = useState('Apex Innovations Inc.');
  const [loanAmount, setLoanAmount] = useState<number>(5000000);
  const [scenario, setScenario] = useState('A sudden 30% drop in gold prices globally.');
  const [result, setResult] = useState<StressTestResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const apiResult = await runStressTest(companyName, loanAmount, scenario);
      setResult(apiResult);
    } catch (err) {
      setError('Failed to perform stress test. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  const exampleScenarios = [
    'A 20% increase in raw material costs for the tech sector.',
    'The company\'s main competitor launches a disruptive new product.',
    'A new government regulation that impacts import tariffs by 15%.',
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Input Form */}
      <div className="bg-surface p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-on-surface">Stress Test Simulator</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Company Name</label>
            <input type="text" id="companyName" value={companyName} onChange={(e) => setCompanyName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
          </div>
          <div>
            <label htmlFor="loanAmount" className="block text-sm font-medium text-gray-700">Loan Amount ($)</label>
            <input type="number" id="loanAmount" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
          </div>
          <div>
            <label htmlFor="scenario" className="block text-sm font-medium text-gray-700">"What If" Scenario</label>
            <textarea id="scenario" rows={4} value={scenario} onChange={(e) => setScenario(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" placeholder="e.g., If gold prices drop 30%, will this company still repay?"></textarea>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-blue-800 flex items-center"><LightBulbIcon className="h-5 w-5 mr-2"/>Scenario Ideas</h4>
              <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-blue-700">
                  {exampleScenarios.map((s, i) => (
                      <li key={i} className="cursor-pointer hover:underline" onClick={() => setScenario(s)}>{s}</li>
                  ))}
              </ul>
          </div>
          <button type="submit" disabled={loading} className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light disabled:bg-gray-400">
            {loading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <><BeakerIcon className="h-5 w-5 mr-2"/> Run Simulation</>}
          </button>
        </form>
      </div>

      {/* Results */}
      <div className="bg-surface p-8 rounded-lg shadow-md flex flex-col items-center justify-center min-h-[400px]">
        {loading && <div className="text-center"><div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary mx-auto"></div><p className="mt-4 text-lg">Analyzing Scenario...</p></div>}
        {error && <div className="text-center text-danger"><ExclamationCircleIcon className="h-12 w-12 mx-auto mb-2" /><p>{error}</p></div>}
        {result && (
          <div className="text-center w-full animate-fade-in">
            <h3 className="text-2xl font-bold mb-4 text-on-surface">Analysis Complete</h3>
            <RiskScoreIndicator score={result.riskScore} />
            <div className="text-left mt-6">
                <h4 className="font-semibold text-lg mb-2">Summary</h4>
                <p className="text-gray-600 bg-gray-50 p-4 rounded-md border">{result.summary}</p>
                 <h4 className="font-semibold text-lg mt-4 mb-2">Key Risk Factors</h4>
                <ul className="list-none space-y-2">
                    {result.keyFactors.map((factor, index) => (
                        <li key={index} className="flex items-start">
                            <CheckCircleIcon className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                            <span>{factor}</span>
                        </li>
                    ))}
                </ul>
            </div>
          </div>
        )}
        {!loading && !error && !result && (
            <div className="text-center text-gray-500">
                <BeakerIcon className="h-16 w-16 mx-auto mb-4" />
                <h3 className="text-xl font-semibold">Ready to Simulate</h3>
                <p>Fill in the details and run the simulation to see the AI risk assessment.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default StressTest;
