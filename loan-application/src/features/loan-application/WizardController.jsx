import React, { useState } from 'react';
import { stepRegistry } from './registry/stepRegistry';
import ProgressBar from '../../components/wizard/ProgressBar';
import StepNavigation from '../../components/wizard/StepNavigation';
import PlaceholderStep from './steps/PlaceholderStep';

const WizardController = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const handleNext = () => {
    if (currentStepIndex < stepRegistry.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleSaveDraft = () => {
    // TODO: Implement save draft logic
    alert('Draft saved (Simulation)');
  };

  const currentStep = stepRegistry[currentStepIndex];

  return (
    <div className="max-w-3xl mx-auto w-full p-4 sm:p-6 lg:p-8">
      <div className="bg-white rounded-xl shadow-lg p-6 sm:p-10">
        <ProgressBar 
          currentStepIndex={currentStepIndex} 
          totalSteps={stepRegistry.length}
          stepTitle={currentStep.title}
        />
        
        <div className="mt-8">
          {/* Currently rendering a placeholder for all steps */}
          <PlaceholderStep title={currentStep.title} />
        </div>

        <StepNavigation 
          isFirstStep={currentStepIndex === 0}
          isLastStep={currentStepIndex === stepRegistry.length - 1}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onSaveDraft={handleSaveDraft}
        />
      </div>
    </div>
  );
};

export default WizardController;
