import React from 'react';
import WizardController from './features/loan-application/WizardController';
import './index.css';

function App() {
  return (
    <div className="min-h-screen py-12" style={{ backgroundColor: '#f9fafb' }}>
      <header className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <h1 className="text-3xl font-extrabold" style={{ color: '#1F4E79' }}>
          LendSwift
        </h1>
        <p className="mt-1 text-sm text-gray-500">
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
