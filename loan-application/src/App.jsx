import React from 'react';
import WizardController from './features/loan-application/WizardController';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 font-sans">
      <header className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h1 className="text-3xl font-extrabold text-primary-blue text-center">
          LendSwift
        </h1>
        <p className="mt-2 text-center text-sm text-gray-600">
          Digital Loan Application Platform
        </p>
      </header>
      
      <main>
        <WizardController />
      </main>
    </div>
  );
}

export default App;
