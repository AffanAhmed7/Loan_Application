import React from 'react';

const StepNavigation = ({ 
  isFirstStep, 
  isLastStep, 
  onNext, 
  onPrevious, 
  onSaveDraft 
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mt-8 pt-4 border-t border-gray-200 gap-4">
      <div className="w-full sm:w-auto order-2 sm:order-1">
        {!isFirstStep && (
          <button
            type="button"
            onClick={onPrevious}
            className="w-full sm:w-auto px-6 py-2.5 border border-primary-blue text-primary-blue font-medium rounded-md hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue transition-colors"
          >
            Previous
          </button>
        )}
      </div>
      
      <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-4 order-1 sm:order-2">
        <button
          type="button"
          onClick={onSaveDraft}
          className="w-full sm:w-auto px-6 py-2.5 text-gray-600 font-medium hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 transition-colors"
        >
          Save Draft
        </button>
        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto px-6 py-2.5 bg-primary-blue text-white font-medium rounded-md hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors"
        >
          {isLastStep ? 'Submit Application' : 'Next Step'}
        </button>
      </div>
    </div>
  );
};

export default StepNavigation;
