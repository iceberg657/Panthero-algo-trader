import React from 'react';
import { AnalysisResult } from '../types';
import AnalysisDisplay from './AnalysisDisplay';
import Loader from './Loader';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

interface AnalysisPageProps {
  isLoading: boolean;
  error: string | null;
  analysisResult: AnalysisResult | null;
  handleGoBack: () => void;
}

const AnalysisPage: React.FC<AnalysisPageProps> = ({ isLoading, error, analysisResult, handleGoBack }) => {
  return (
    <div className="w-full max-w-lg mx-auto">
      <header className="text-center mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-green-600 dark:text-green-300">
             Trade Analysis
          </h1>
          <p className="text-green-500 dark:text-green-200 mt-1">
            Here's what the AI found.
          </p>
      </header>
      <main className="bg-white/50 dark:bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-8 border border-black/10 dark:border-white/20 min-h-[400px] flex flex-col justify-between">
        <div className="flex-grow flex items-center justify-center">
            {isLoading && (
            <div className="text-center">
                <Loader large={true} />
                <p className="mt-4 text-green-600 dark:text-green-300 animate-pulse">AI is analyzing the market structure...</p>
                 <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">This can take a moment.</p>
            </div>
            )}
            {error && <p className="text-red-500 dark:text-red-400 text-center">{error}</p>}
            {!isLoading && !error && analysisResult && (
            <AnalysisDisplay result={analysisResult} />
            )}
        </div>

        <button
          onClick={handleGoBack}
          disabled={isLoading}
          className="mt-8 w-full flex items-center justify-center bg-gray-500 hover:bg-gray-600 disabled:bg-gray-400 dark:disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 shadow-lg transform hover:scale-105"
        >
          <ArrowLeftIcon className="w-5 h-5 mr-2" />
          Analyze Another Chart
        </button>
      </main>
    </div>
  );
};

export default AnalysisPage;