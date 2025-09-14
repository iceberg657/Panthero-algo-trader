import React from 'react';
import { RISK_REWARD_RATIOS } from '../constants';

interface RiskSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const RiskSelector: React.FC<RiskSelectorProps> = ({ value, onChange }) => {
  return (
    <div>
      <label htmlFor="risk-reward" className="block mb-2 text-sm font-medium text-gray-700 dark:text-green-200">
        Risk to Reward Ratio
      </label>
      <select
        id="risk-reward"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5"
      >
        {RISK_REWARD_RATIOS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default RiskSelector;