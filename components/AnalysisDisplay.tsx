import React from 'react';
import { AnalysisResult } from '../types';

interface AnalysisDisplayProps {
  result: AnalysisResult;
}

const InfoItem: React.FC<{ label: string; value: string | number; className?: string }> = ({ label, value, className = '' }) => (
    <div className="flex justify-between items-baseline">
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <p className={`text-right font-medium text-green-700 dark:text-green-300 ${className}`}>{value}</p>
    </div>
);

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ result }) => {
  const isLong = result.entry < result.takeProfit;
  const entryType = isLong ? "Long (Buy)" : "Short (Sell)";

  return (
    <div className="w-full animate-fade-in space-y-4">
      <div className="text-center mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{result.asset}</h2>
          <p className="text-md text-gray-600 dark:text-gray-300">{result.timeframe}</p>
          <span className="mt-2 inline-block bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">{result.strategy}</span>
      </div>
      
      <div className="bg-gray-100 dark:bg-gray-900/50 rounded-lg p-4 space-y-3">
        <InfoItem label="Entry Type" value={entryType} className={isLong ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"} />
        <InfoItem label="Entry Price" value={result.entry} />
        <InfoItem label="Stop Loss" value={result.stopLoss} className="text-red-600 dark:text-red-400" />
        <InfoItem label="Take Profit" value={result.takeProfit} className="text-green-600 dark:text-green-400" />
      </div>

      <div>
        <h3 className="font-semibold text-gray-800 dark:text-green-200 mb-2">Reasoning</h3>
        <p className="text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900/50 rounded-lg p-3">
            {result.reason}
        </p>
      </div>
    </div>
  );
};

export default AnalysisDisplay;