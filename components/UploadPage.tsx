import React from 'react';
import FileUpload from './FileUpload';
import RiskSelector from './RiskSelector';
import TradingStyleSelector from './TradingStyleSelector';
import { SparklesIcon } from './icons/SparklesIcon';
import { LogoIcon } from './icons/LogoIcon';

interface UploadPageProps {
  onFileChange: (file: File | null) => void;
  selectedFile: File | null;
  riskRewardRatio: string;
  setRiskRewardRatio: (value: string) => void;
  tradingStyle: string;
  setTradingStyle: (value: string) => void;
  handleAnalyzeClick: () => void;
}

const UploadPage: React.FC<UploadPageProps> = ({
  onFileChange,
  selectedFile,
  riskRewardRatio,
  setRiskRewardRatio,
  tradingStyle,
  setTradingStyle,
  handleAnalyzeClick,
}) => {
  return (
    <>
      <header className="text-center mb-8">
        <LogoIcon className="w-16 h-16 mx-auto mb-4 text-green-500 dark:text-green-400" />
        <h1 className="text-4xl sm:text-5xl font-bold tracking-wider text-green-600 dark:text-green-300">
          <span className="bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent dark:from-green-300 dark:to-cyan-400">Panthero Algo</span> Forex Analyser
        </h1>
        <p className="text-green-500 dark:text-green-200 mt-2 text-lg">
          Upload your chart and let AI find your next trade.
        </p>
      </header>
      <main className="bg-white/50 dark:bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-8 border border-black/10 dark:border-white/20">
        <div className="flex flex-col space-y-4 max-w-md mx-auto">
          <FileUpload onFileChange={onFileChange} selectedFile={selectedFile} />
          {selectedFile && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <RiskSelector
                value={riskRewardRatio}
                onChange={setRiskRewardRatio}
              />
              <TradingStyleSelector
                value={tradingStyle}
                onChange={setTradingStyle}
              />
            </div>
          )}
          <button
            onClick={handleAnalyzeClick}
            disabled={!selectedFile}
            className="w-full flex items-center justify-center bg-green-500 hover:bg-green-600 disabled:bg-gray-400 dark:disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 shadow-lg transform hover:scale-105"
          >
            <SparklesIcon className="w-5 h-5 mr-2" />
            Analyze Chart
          </button>
        </div>
      </main>
    </>
  );
};

export default UploadPage;