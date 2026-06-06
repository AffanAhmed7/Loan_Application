import React from 'react';

const ProgressBar = ({ currentStepIndex, totalSteps, stepTitle }) => {
  const percentage = Math.round(((currentStepIndex + 1) / totalSteps) * 100);

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-primary-blue">
          Step {currentStepIndex + 1} of {totalSteps}: {stepTitle}
        </span>
        <span className="text-sm font-medium text-gray-500">{percentage}% Completed</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5" role="progressbar" aria-valuenow={percentage} aria-valuemin="0" aria-valuemax="100">
        <div 
          className="bg-accent-green h-2.5 rounded-full transition-all duration-300 ease-in-out" 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
