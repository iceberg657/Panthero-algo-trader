import React from 'react';
import { TRADING_STYLES } from '../constants';

interface TradingStyleSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const TradingStyleSelector: React.FC<TradingStyleSelectorProps> = ({ value, onChange }) => {
  return (
    <div>
      <label htmlFor="trading-style" className="block mb-2 text-sm font-medium text-gray-700 dark:text-green-200">
        Trading Style
      </label>
      <select
        id="trading-style"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5"
      >
        {TRADING_STYLES.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TradingStyleSelector;