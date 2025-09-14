import React from 'react';

// The 'large' prop is kept for interface consistency but is no longer used for styling.
const Loader: React.FC<{ large?: boolean }> = ({ large = false }) => {
  return (
    <div className="flex items-end justify-center h-16 space-x-2">
      <div
        className="w-4 h-8 bg-green-500 rounded-sm animate-pulse-bar"
        style={{ animationDelay: '0s' }}
      ></div>
      <div
        className="w-4 h-16 bg-red-500 rounded-sm animate-pulse-bar"
        style={{ animationDelay: '0.1s' }}
      ></div>
      <div
        className="w-4 h-10 bg-red-500 rounded-sm animate-pulse-bar"
        style={{ animationDelay: '0.2s' }}
      ></div>
      <div
        className="w-4 h-12 bg-green-500 rounded-sm animate-pulse-bar"
        style={{ animationDelay: '0.3s' }}
      ></div>
    </div>
  );
};

export default Loader;