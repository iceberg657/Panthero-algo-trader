import React, { useState, useCallback, useEffect } from 'react';
import { AnalysisResult } from './types';
import { RISK_REWARD_RATIOS, TRADING_STYLES } from './constants';
import { analyzeChart } from './services/geminiService';
import ThemeToggle from './components/ThemeToggle';
import UploadPage from './components/UploadPage';
import AnalysisPage from './components/AnalysisPage';
import BackgroundAnimation from './components/BackgroundAnimation';

type Page = 'upload' | 'analysis';

const App: React.FC = () => {
  const [riskRewardRatio, setRiskRewardRatio] = useState<string>(RISK_REWARD_RATIOS[0].value);
  const [tradingStyle, setTradingStyle] = useState<string>(TRADING_STYLES[1].value);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [currentPage, setCurrentPage] = useState<Page>('upload');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  };

  const handleFileChange = (file: File | null) => {
    if (file) {
      setSelectedFile(file);
      setAnalysisResult(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setBase64Image(base64String);
      };
      reader.onerror = () => {
        setError("Failed to read the file.");
      };
      reader.readAsDataURL(file);
    } else {
        setSelectedFile(null);
        setBase64Image(null);
    }
  };

  const handleAnalyzeClick = useCallback(async () => {
    if (!base64Image) {
      setError('Please upload a chart image first.');
      return;
    }

    setCurrentPage('analysis');
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeChart(base64Image, riskRewardRatio, tradingStyle);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? `Analysis failed: ${err.message}` : 'An unknown error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  }, [base64Image, riskRewardRatio, tradingStyle]);
  
  const handleGoBack = () => {
    setCurrentPage('upload');
    setSelectedFile(null);
    setBase64Image(null);
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen animated-bg text-gray-800 dark:text-white p-4 sm:p-6 md:p-8 flex items-center justify-center relative overflow-hidden">
      <BackgroundAnimation />
      <div className="w-full max-w-4xl mx-auto relative z-10">
        <div className="absolute top-0 right-0 z-20">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
        
        <div key={currentPage} className="animate-fade-in">
          {currentPage === 'upload' ? (
            <UploadPage 
              onFileChange={handleFileChange}
              selectedFile={selectedFile}
              riskRewardRatio={riskRewardRatio}
              setRiskRewardRatio={setRiskRewardRatio}
              tradingStyle={tradingStyle}
              setTradingStyle={setTradingStyle}
              handleAnalyzeClick={handleAnalyzeClick}
            />
          ) : (
            <AnalysisPage 
              isLoading={isLoading}
              error={error}
              analysisResult={analysisResult}
              handleGoBack={handleGoBack}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;